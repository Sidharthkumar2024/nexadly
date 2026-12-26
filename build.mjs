import {mkdir,writeFile,cp,rm,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {shell} from './src/shell.mjs';
import {home,productIndex} from './src/home.mjs';
import {products,renderProduct} from './src/products.mjs';
import {loginPage} from './src/launcher.mjs';
import {pages} from './src/pages.mjs';
import {films,filmData} from './src/films.mjs';
import {legalPages,reviewLegalPages} from './src/legal.mjs';
import {createSiteConfig,renderSitemap,renderRobots,DEFAULT_SOCIAL_IMAGE,ORGANIZATION_LOGO} from './src/seo.mjs';
const review=process.argv.includes('--legal-review');
if(process.argv.slice(2).some(arg=>arg!=='--legal-review'))throw new Error('Unknown build argument.');
if(review&&process.env.SITE_INDEXING==='public')throw new Error('Legal review drafts cannot be built with public indexing.');
// Read image dimensions from the source assets, so social previews and structured
// image data stay accurate when approved brand artwork is replaced.
const images={};
for(const path of [DEFAULT_SOCIAL_IMAGE,ORGANIZATION_LOGO]){
  const bytes=await readFile(`public${path}`);
  if(bytes.length<24||bytes.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')throw new Error(`Expected a PNG brand asset: ${path}`);
  images[path]={width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20)};
}
const config={...createSiteConfig(),images};
// All styles travel in one file, in this order, so a page waits for a single request.
const sheets=['styles.css', 'products.css', 'pages.css', 'legal.css', 'enhancements.css', 'platforms.css', 'brand.css', 'corporate.css', 'footer.css', 'experience.css', 'redesign.css'];
const css=(await Promise.all(sheets.map(f=>readFile('public/'+f,'utf8')))).join('\n').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\n\s*/g,'\n').replace(/\n+/g,'\n');
const revisions=new Map();
revisions.set('/site.css',createHash('sha256').update(css).digest('hex').slice(0,12));
for(const asset of ['/experience.js','/app.js','/intro.js','/media/nexadly-product-film-poster.jpg']){
 revisions.set(asset,createHash('sha256').update(await readFile('public'+asset)).digest('hex').slice(0,12));
}
const policy=new Set(Object.keys(legalPages));
function renderPage(path,page,config){
 // Page headings stand on their own: no small label above them and one style within each heading.
 if(!policy.has(path))page={...page,body:page.body.replace(/<p class="eyebrow[^"]*">[\s\S]*?<\/p>/g,'').replace(/<h([12])([^>]*)>([\s\S]*?)<\/h\1>/g,(m,n,at,t)=>`<h${n}${at}>${t.replace(/<\/?em>/g,'')}</h${n}>`)};
 let html=shell(path,page,config);
 for(const [asset,revision] of revisions)html=html.replaceAll('"'+asset+'"','"'+asset+'?v='+revision+'"');
 // Text and layout come first: pictures below the header wait until they are near the screen.
 const at=html.indexOf('</header>');if(at<0)return html;const head=html.slice(0,at),rest=[html.slice(at+9)];
 return head+'</header>'+rest.join('</header>').replace(/<img (?![^>]*loading=)/g,'<img loading="lazy" ').replace(/<video([^>]*?) poster="/g,'<video$1 data-poster="');
}
const output=review?'review-dist':'dist';
const routes={'/':{title:'Websites, Apps & Business Software Company | Nexadly',seo:{films:filmData(films.map(f=>f.slug))},description:'Business products for WhatsApp, calling, bookings, reviews, UPI and printing, plus website, app and store development by a team in New Delhi.',body:home()},'/products/':{...productIndex(),seo:{items:products.map(p=>[p.name,`/products/${p.slug}/`])}},'/login/':loginPage(products),...Object.fromEntries(products.map(p=>[`/products/${p.slug}/`,renderProduct(p.slug)])),...pages,...(review?reviewLegalPages:legalPages)};
await rm(output,{recursive:true,force:true});await mkdir(output,{recursive:true});await cp('public',output,{recursive:true});
for(const f of sheets)await rm(`${output}/${f}`);await writeFile(output+'/site.css',css);for(const f of ['nexadly-hero.png','nexadly-ribbon-header.png','nexadly-ribbon-logo.png'])await rm(output+'/assets/'+f);// source artwork, not used on a page
for(const [path,page] of Object.entries(routes)){const dir=output+path;await mkdir(dir,{recursive:true});await writeFile(dir+'index.html',renderPage(path,page,config));}
await writeFile(output+'/404.html',renderPage('/404/',{title:'Page not found',description:'Find your way back to Nexadly.',body:'<section class="page-hero container"><p class="eyebrow">404 / A DIFFERENT DIRECTION</p><h1>Let’s get you<br>back on track.</h1><p class="lead">The page you are looking for is not here.</p><a class="button button-dark" href="/">Back to Nexadly →</a></section>'},config));
await writeFile(output+'/sitemap.xml',renderSitemap(routes,config));
await writeFile(output+'/robots.txt',renderRobots(config));
console.log(`Built ${Object.keys(routes).length} pages in ${output}/ (${review?'LOCAL LEGAL REVIEW ONLY; noindex':config.publicIndexing?'public indexing enabled':'private preview; noindex'})`);
