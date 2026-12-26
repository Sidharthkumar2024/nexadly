import {mark} from './tours.mjs';
import {arrowUp} from './ui.mjs';

// Every open product goes to its own website. The links beside it go to that product's account pages.
export function launcher(lineup){
 return `<div class="lx" data-launcher>
  <div class="lx-stage" aria-hidden="true"><canvas></canvas></div>
  <ul class="lx-list">${lineup.map((p,i)=>p.domain?`<li data-slug="${p.slug}"${i?'':' data-on'} style="--ink:${p.ink};--pop:${p.pop}"><a class="lx-open" href="${p.domain}">${mark(p.slug)}<span><strong>${p.name}</strong><small>${p.line}</small></span></a><a class="lx-login" href="${p.login}" aria-label="Log in to ${p.name}">Log in</a><span class="lx-arrow" aria-hidden="true">${arrowUp}</span></li>`:`<li class="lx-soon" data-slug="${p.slug}" style="--ink:${p.ink};--pop:${p.pop}">${mark(p.slug)}<span><strong>${p.name}</strong><small>${p.line}</small></span><b>Coming soon</b></li>`).join('')}</ul>
 </div>`;
}

export function loginRows(products){
 return products.map(p=>`<li>${mark(p.slug)}<span><strong>${p.name}</strong><small>${p.line}</small></span><a href="${p.login}" aria-label="Log in to ${p.name}">Log in</a><a href="${p.signup}" aria-label="Create a ${p.name} account">Create account</a></li>`).join('');
}

export function loginPage(products){return {title:'Log in to your product',description:'Log in or create an account for Nexadly WhatsApp, Adgrowly, ChairManage, CallVani, SwiftUPI and Lipi Now.',body:`<section class="page-hero container"><h1>Log in to your product</h1><p class="lead">Each product has its own account. Use the email you signed up with there.</p></section><section class="container lg-section"><ul class="lg-list">${loginRows(products)}</ul><p class="lg-help">Not sure which account you have? <a href="mailto:hello@nexadly.com?subject=Help%20with%20my%20account">Email hello@nexadly.com</a> and we will help you find it.</p></section>`}}
