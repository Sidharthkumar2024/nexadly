import {launcher} from './launcher.mjs';
import {filmSection} from './films.mjs';
import {productJournalSection} from './productJournal.mjs';
import {lineup,details} from './products.mjs';
import {industries,services} from './pages.mjs';
import {mark} from './tours.mjs';
import {arrow,icon} from './ui.mjs';

const chooser=[
 ['Customers message us on WhatsApp all day','One inbox for the team, chatbots for repeat questions and campaigns to people who agreed to hear from you.','nexa-flow'],
 ['People search for us on Google and choose someone else','Keep every Google Business Profile current, post regularly and answer each review.','adgrowly'],
 ['Bookings, billing and staff live in different notebooks','One calendar and counter for salons, spas, restaurants, gyms and cleaning businesses.','chair-manage'],
 ['We miss calls, or never call leads back','An AI voice agent answers, asks your questions and leaves notes for your team.','callvani'],
 ['We cannot tell which UPI payment is for which order','A payment link or QR for each order, with the record kept beside it.','swiftupi'],
 ['Customers queue at our print counter with pen drives','They upload from their phone and collect when it is ready.','lipi-now'],
];
const serviceText={
 'website-development':'Business websites with clear pages, enquiry forms and content your team can edit.',
 'shopify-development':'Theme design, collections, apps and a handover your team can run.',
 'ecommerce-development':'WooCommerce and custom stores: catalog, checkout, hosting and integrations.',
 'mobile-app-development':'Android, iOS and cross-platform apps with the backend they need.',
 'custom-software-development':'Internal tools and dashboards built around the way you already work.',
 'saas-development':'Subscription products, from the first version to billing and support.',
 'crm-erp-development':'Customers, stock, approvals and reports in one system.',
 'ai-development-automation':'AI assistants and automations connected to your own data and tools.',
 'ai-calling-solutions':'Voice agents for enquiries, qualification and follow-up calls.',
 'whatsapp-business-solutions':'WhatsApp setup, templates, chatbots and store connections.',
 'api-integrations':'Make your store, CRM, payments and accounts share the same records.',
 'cloud-server-management':'Deployment, monitoring and backups for your sites and apps.',
 'google-ads-management':'Search and shopping campaigns with conversion tracking.',
 'meta-ads-management':'Facebook and Instagram campaigns, creative and audiences.',
 'search-engine-optimization':'Technical fixes, page structure and content people search for.',
 'social-media-marketing':'A content plan, posts and replies for the channels you use.',
 'digital-marketing':'Channels, landing pages and measurement planned together.',
 'branding-creative-design':'Logo, identity and graphics for screens and print.',
 'ui-ux-design':'User flows, screens and design systems before development starts.',
};
const groups=[['Build',['website-development','shopify-development','ecommerce-development','mobile-app-development','custom-software-development','saas-development','crm-erp-development']],['Automate and run',['ai-development-automation','ai-calling-solutions','whatsapp-business-solutions','api-integrations','cloud-server-management','ui-ux-design']],['Get found',['google-ads-management','meta-ads-management','search-engine-optimization','social-media-marketing','digital-marketing','branding-creative-design']]];
// Line figures that follow the pointer (vendor/hairline.js).
const figure={'Build':'laptop','Automate and run':'slow','Get found':'terrain'};
const names=Object.fromEntries(services.map(s=>[s.slug,s.name]));
const steps=[
 ['Tell us the problem','A short call or email. We ask about your customers, your current tools and your deadline.','You get: a clear next step'],
 ['Agree it in writing','The proposal lists the scope, the milestones, the price and who does what.','You get: one written scope'],
 ['See it as we build','We share working versions along the way, so changes happen early.','You get: regular previews'],
 ['Launch and hand over','We put it live, train your team and agree how support will work.','You get: access, training and notes'],
];
const questions=[
 ['Do I need a separate account for each product?','Yes. Each product has its own website, account, plan and support, so you only pay for what you use. The Log in menu at the top takes you to the right one.'],
 ['Where do I see product prices?','On each product’s own website. Press the product name anywhere on this page to open it.'],
 ['How do you price websites, apps and other projects?','We write a proposal for your scope, quoted in US dollars. It lists the deliverables, milestones and any outside costs such as hosting or apps before you pay.'],
 ['Can you connect a product to the systems we already use?','Often, yes. It depends on what your current system allows. We check its connections first, then agree the work as a separate project.'],
 ['Who do I contact when something is not working?','For a product, use the support link on that product’s website. For a project we built, or if you are not sure, write to hello@nexadly.com.'],
 ['Where is Nexadly based?','Our registered office is in New Delhi, India. The company is Nexadly Technologies Private Limited.'],
];
const bySlug=Object.fromEntries(lineup.map(p=>[p.slug,p]));

const panel=p=>p.domain?`<article class="pp" id="product-${p.slug}" style="--ink:${p.ink};--pop:${p.pop}">
  <div class="pp-copy"><p class="pp-name">${mark(p.slug)}${p.name}</p><h3>${p.line}</h3><p class="pp-sum">${p.summary}</p>
   <ul class="pp-feats">${details[p.slug].features.slice(0,6).map(([,t,d])=>`<li><strong>${t}</strong><span>${d}</span></li>`).join('')}</ul>
   <p class="pp-links"><a class="button pp-main" href="${p.domain}">Open ${p.name}</a><a class="button pp-ghost" href="${p.login}" aria-label="Log in to ${p.name}">Log in</a><a class="pp-more" href="/products/${p.slug}/" aria-label="${p.name}: all features and questions">All features and questions</a></p></div>
  <div class="pp-film" aria-hidden="true"><video data-loop muted playsinline loop preload="none" poster="/media/shorts/${p.slug}.jpg" src="/media/shorts/${p.slug}.mp4"></video></div></article>`
 :`<article class="pp pp-soon" id="product-${p.slug}" style="--ink:${p.ink};--pop:${p.pop}"><div class="pp-copy"><p class="pp-name">${mark(p.slug)}${p.name}</p><h3>${p.line}</h3><p class="pp-sum">${p.summary}</p><p class="pp-links"><a class="button pp-main" href="${p.contact}">Tell me when it opens</a></p></div><p class="pp-stamp" aria-hidden="true">Coming soon</p></article>`;

export function homeExperience({products}){
return `<section class="hx" data-stop="Products"><div class="container">
 <div class="hx-head"><h1>${'Software for the way your business runs.'.split(' ').map((w,i)=>`<span style="--i:${i}">${w}</span>`).join(' ')}</h1><div><p>Products for WhatsApp, calls, bookings, reviews, payments and printing. And a team in India that builds the website, app or automation you can’t buy ready-made.</p><div class="hx-actions"><a class="button button-lime" href="/login/">Log in</a><a class="button hx-ghost" href="/contact/">Start a project</a></div></div></div>
 ${launcher(lineup)}
</div></section>
${filmSection(products)}
<section class="cx section" data-stop="What to fix first"><div class="container"><h2>What do you want to fix first?</h2><ul class="cx-list">${chooser.map(([q,a,slug])=>{const p=bySlug[slug];return `<li><h3>${q}</h3><p>${a}</p><a href="${p.domain}">${mark(slug)}<span>${p.name}</span>${arrow}</a></li>`}).join('')}</ul></div></section>
<section class="pp-section section" data-stop="What each does" id="products"><div class="container"><div class="pp-head"><h2>What each product does</h2><p>Each one has its own website, account, plans and support. You can start with one.</p></div>${lineup.map(panel).join('')}</div></section>
<section class="wx section" data-stop="Services"><div class="container"><div class="wx-head"><h2>We also build what you can’t buy ready-made.</h2><div><p>Websites, stores, apps, automation and marketing from one team, with one written scope.</p><a class="button button-dark" href="/services/">See all services</a></div></div>
 <div class="wx-grid">${groups.map(([name,slugs])=>`<div class="wx-col"><div class="wx-fig" data-figure="${figure[name]}" aria-hidden="true"></div><h3>${name}</h3><ul>${slugs.map(slug=>`<li><a href="/services/${slug}/"><strong>${names[slug]}${arrow}</strong><span>${serviceText[slug]}</span></a></li>`).join('')}</ul></div>`).join('')}</div></div></section>
<section class="ex section" data-stop="Stores"><div class="container ex-grid"><div class="ex-chat" role="img" aria-label="Example: a shopper asks where an order is and gets the delivery status on WhatsApp"><p class="ex-in">Hi, where is my order #1842?</p><p class="ex-card"><strong>Order #1842</strong><span>Linen shirt, size M</span><span>Out for delivery</span></p><p class="ex-out">It is out for delivery and should reach you by 6 pm today.</p><p class="ex-in">Great, thank you!</p></div>
 <div><h2>A store that keeps selling after the click.</h2><p>We design the storefront, then connect it to the inbox where customers ask about their order.</p><ul class="ex-list"><li><a href="/services/shopify-development/"><strong>Shopify</strong><span>Theme development, product discovery, reusable sections and merchant handover.</span></a></li><li><a href="/services/ecommerce-development/"><strong>WooCommerce</strong><span>Catalog, checkout, hosting and integration requirements agreed before we build.</span></a></li><li><a href="https://whatsapp.nexadly.com/whatsapp-for-ecommerce"><strong>WhatsApp for stores</strong><span>Shared inbox, order enquiries and campaigns to people who opted in. Store permissions and Meta eligibility apply.</span></a></li></ul></div></div></section>
<section class="ix section" data-stop="Industries"><div class="container"><h2>Your kind of business</h2><p>See the problems we hear most in each industry, and what helps.</p><ul>${industries.map(x=>`<li><a href="/industries/${x.slug}/"><strong>${x.name}</strong><span>${x.intro}</span></a></li>`).join('')}</ul></div></section>
<section class="tx section" data-stop="How it goes"><div class="container"><div class="tx-head"><h2>How a project goes</h2><div class="tx-fig" data-figure="branches" aria-hidden="true"></div></div><ol>${steps.map(([t,d,g])=>`<li><h3>${t}</h3><p>${d}</p><p class="tx-get">${g}</p></li>`).join('')}</ol></div></section>
<section class="rx section" data-stop="Lessons"><div class="container rx-grid"><div><h2>Two short lessons in Hindi</h2><p>Made for shop owners and teams who are new to WhatsApp automation. Both use sample chats and have captions.</p></div>${[['pdf-qa','Answer questions from your own documents','Add your PDFs and FAQs, then check the answers before you switch the assistant on.','ai-agents'],['tags-segments','Choose the right people for a campaign','Group contacts with tags. You still need their consent and an approved template before sending.','campaigns']].map(([id,title,text,slug])=>`<article><video controls playsinline preload="none" poster="/media/${id}.jpg" aria-label="${title}"><source src="/media/${id}.mp4" type="video/mp4"></video><h3>${title}</h3><p>${text}</p><a class="text-link" href="https://whatsapp.nexadly.com/features/${slug}">See this feature ${arrow}</a></article>`).join('')}</div></section>
${productJournalSection()}
<section class="qx section" data-stop="Questions"><div class="container qx-grid"><h2>Questions people ask us</h2><div>${questions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
`;
}
