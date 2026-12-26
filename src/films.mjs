import {readFileSync} from 'node:fs';
// The release only carries pages, styles, scripts and media, so captions are written into the page.
export const captions=slug=>'data:text/vtt;charset=utf-8,'+encodeURIComponent(readFileSync(new URL(`../content/captions/${slug}.vtt`,import.meta.url),'utf8')).replace(/'/g,'%27');
// Narrated product films. Each has English speech and captions.
export const films = [
 {
  "slug": "nexa-flow",
  "name": "Nexadly WhatsApp Business API",
  "title": "One inbox for the whole team"
 },
 {
  "slug": "adgrowly",
  "name": "Adgrowly",
  "title": "Reviews and posts for every location"
 },
 {
  "slug": "chair-manage",
  "name": "ChairManage",
  "title": "From booking to bill"
 },
 {
  "slug": "callvani",
  "name": "CallVani",
  "title": "An AI agent on the phone"
 },
 {
  "slug": "swiftupi",
  "name": "SwiftUPI",
  "title": "Know which order was paid"
 },
 {
  "slug": "lipi-now",
  "name": "Lipi Now",
  "title": "Phone to print shop"
 }
];
// Spoken words come from the captions and lengths from the files, so search data matches what plays.
const seconds={'nexa-flow':39,adgrowly:39,'chair-manage':40,callvani:35,swiftupi:36,'lipi-now':38};
export const filmData=slugs=>films.filter(f=>slugs.includes(f.slug)).map(f=>({...f,seconds:seconds[f.slug],text:readFileSync(new URL(`../content/captions/${f.slug}.vtt`,import.meta.url),'utf8').split(/\r?\n/).filter(l=>l&&l!=='WEBVTT'&&!l.includes('-->')).join(' ')}));
const path=slug=>'/media/films/'+slug;
export function filmSection(products){
 const by=Object.fromEntries(products.map(p=>[p.slug,p]));const [first]=films;
 return `<section class="container section fx" id="watch" data-stop="Videos" data-films><h2>Watch each product work</h2>
 <div class="fx-grid"><div class="fx-player"><video controls playsinline preload="none" poster="${path(first.slug)}.jpg" src="${path(first.slug)}.mp4" aria-label="${first.name}: ${first.title}"><track kind="captions" srclang="en" label="English" src="${captions(first.slug)}" default></video><div class="fx-now"><p><strong data-film-name>${first.name}</strong> <span data-film-title>${first.title}</span></p><a class="button button-dark" data-film-link href="${by[first.slug].domain}">Open ${first.name}</a></div></div>
 <ol class="fx-list">${films.map((f,i)=>`<li><button type="button" data-film="${f.slug}" data-captions="${captions(f.slug)}" data-name="${f.name}" data-title="${f.title}" data-link="${by[f.slug].domain}" aria-pressed="${!i}"><img src="${path(f.slug)}.jpg" width="128" height="72" alt="" loading="lazy"><span><strong>${f.name}</strong><small>${f.title}</small></span></button></li>`).join('')}</ol></div></section>`;
}
