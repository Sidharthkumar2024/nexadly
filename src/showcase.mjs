import { mark } from './tours.mjs';

const stories = {
  'nexa-flow': ['Answer with the', 'order in view.', 'Check a Shopify or WooCommerce order while you reply to the shopper in your shared WhatsApp inbox.', 'Order #1842', 'Out for delivery'],
  callvani: ['Remember the', 'right time to call.', 'Listen to a test call and capture when the customer wants to talk, so the next person knows when to follow up.', 'Site visit', 'Friday after 3 pm'],
  'chair-manage': ['A chair for', 'every booking.', 'Check the stylist’s calendar, choose a free slot and put the appointment on the salon schedule.', 'Haircut · Priya', '4 pm booked'],
  adgrowly: ['Give every review', 'a thoughtful reply.', 'Find a new Google review for the right location, draft a response and check it before publishing.', 'Market Street', 'Reply drafted'],
  swiftupi: ['Match payments', 'to orders.', 'Share a UPI payment link and check the payment reference against the original order.', 'Order #391', 'Payment matched'],
  'lipi-now': ['Start printing', 'from your phone.', 'Choose a nearby print shop, send a PDF, pick your print settings and review the quote before collection.', 'Project.pdf', '12 colour pages']
};

export function showcase(products, storefront) {
  const ordered = [...products].sort((a,b)=>Number(b.slug==='nexa-flow')-Number(a.slug==='nexa-flow'));
  const labels = [...ordered.map(p=>p.name), 'Website development'];
  return `<section class="nx-exp-hero nx-stage" aria-roledescription="carousel" aria-label="Explore Nexadly" data-story="${ordered[0].slug}">
    ${ordered.map(({slug,name},i)=>{
      const [title,accent,body,start,finish]=stories[slug];
      const heading=i===0?'h1':'h2';
      return `<div${i===0?'':' hidden'} class="nx-slide" data-story="${slug}" role="group" aria-label="${i+1} of ${labels.length} · ${name}">
        <div class="container nx-exp-hero-grid">
          <div><p class="nx-kicker">${mark(slug)} ${name}</p>
            <${heading}>${title} <em>${accent}</em></${heading}>
            <p class="nx-exp-lead">${body}</p>
            <div class="nx-exp-actions"><a class="button button-dark" href="/products/${slug}/">Explore product ↗</a><a class="button nx-exp-outline" href="/products/${slug}/#tour">Watch tour ▶</a></div>
          </div>
          <div class="nx-portrait" aria-hidden="true">
            <video muted playsinline loop preload="none" poster="/media/shorts/${slug}.jpg" src="/media/shorts/${slug}.mp4"></video>
            <span>${start}</span><span>✓ &nbsp;${finish}</span>
          </div>
        </div></div>`;
    }).join('')}
    <div hidden class="nx-slide" role="group" aria-label="${labels.length} of ${labels.length} · Website development">${storefront}</div>
    <div class="nx-pager" hidden>
      <button type="button" aria-label="Previous slide" data-back>←</button>
      <span class="nx-count">01 / 0${labels.length}</span>
      ${labels.map((name,i)=>`<button type="button" data-index="${i}" title="${name}" aria-label="Show ${name}" aria-current="${!i}"></button>`).join('')}
      <button type="button" aria-label="Next slide" data-next>→</button>
      <button type="button" aria-label="Pause slideshow" data-play>Ⅱ</button>
    </div>
  </section>`;
}

export function shortFilms(products) {
  return `<section class="container section" id="shorts"><div class="nx-exp-heading"><p class="eyebrow">PRODUCT SHORTS / ENGLISH</p><h2>One task in <em>12 seconds.</em></h2></div>
    <div class="nx-clips">${products.map(({name,slug})=>`<div><video controls playsinline preload="none" width="720" height="1280" src="/media/shorts/${slug}.mp4" poster="/media/shorts/${slug}.jpg" aria-label="${name} example. ${stories[slug][2]}"></video><a href="/products/${slug}/">${name} ↗</a></div>`).join('')}</div></section>`;
}
