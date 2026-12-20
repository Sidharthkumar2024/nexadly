const chapters = {
  "callvani": [
    "Set the purpose",
    "Start a test call",
    "Capture a preference",
    "Review call notes"
  ],
  "nexa-flow": [
    "Receive an enquiry",
    "Match the order",
    "Check the shipment",
    "Reply in the inbox"
  ],
  "adgrowly": [
    "Choose a location",
    "Read a review",
    "Prepare a response",
    "Check the draft"
  ],
  "swiftupi": [
    "Enter order details",
    "Prepare a request",
    "Match the reference",
    "Check the record"
  ],
  "chair-manage": [
    "Choose an outlet",
    "Select a service",
    "Assign a stylist",
    "Confirm the slot"
  ],
  "lipi-now": [
    "Scan the shop QR",
    "Select a document",
    "Choose print options",
    "Check the quote"
  ]
};

export function mark(slug) {
  const extension = ['nexa-flow', 'adgrowly'].includes(slug) ? 'webp' : slug === 'lipi-now' ? 'png' : 'svg';
  return `<img class="nx-real-mark" width="38" height="38" alt="" src="/media/marks/${slug}.${extension}">`;
}
export function tour(p) {
  const path = '/media/tours/' + p.slug;
  return `<section class="nx-guide container section" id="tour">
    <div><p class="eyebrow">PRODUCT TOUR / 16 SECONDS</p><h2>${p.name} in action</h2>
    <p>Choose a step to play a short, silent example.</p>
    <div class="nx-guide-chapters">${chapters[p.slug].map((title,i)=>`<button type="button" data-seek="${i*4}"><span>00:${String(4*i).padStart(2,'0')}</span>${title}</button>`).join('')}</div></div>
    <video aria-label="${p.name} walkthrough with example data" controls playsinline muted preload="none" poster="${path}.jpg" src="${path}.mp4"></video>
  </section>`;
}
