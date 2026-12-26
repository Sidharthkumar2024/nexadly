import {mark as productMark} from './tours.mjs';
import {escape} from './ui.mjs';

export const PRODUCT_ARTICLES = [
  {
    slug:'lipi-now-phone-to-print-shop',product:'Lipi Now',productSlug:'lipi-now',category:'LOCAL PRINTING',readTime:'4 MIN READ',accent:'#e5eef7',
    title:'From a phone upload to a print-shop pickup.',
    description:'A practical guide to choosing a shop, preparing a document and keeping the counter workflow clear with Lipi Now.',
    sections:[
      ['Start with the counter you will collect from',[
        'A print order begins with the shop. Find a listed outlet by area or PIN code, or scan the QR displayed at its counter. Check the location and available options before uploading a document. The nearest listing is useful only when the outlet can handle the work you need.',
        'Lipi Now brings the customer’s upload and the shop’s order queue into the same journey. Customers can use a phone browser; shop operators use their own portal and supported print devices.'
      ]],
      ['Prepare the file before the order',[
        'Upload a PDF or photo, inspect the page preview and select copies and the options the shop offers. Colour, paper size and duplex depend on the outlet and its equipment. Check page orientation and the selected range before reviewing the quote.',
        'For a document you would rather not retain, review the file-retention choice shown for the order. The current privacy policy explains available retention and deletion options. Keep sensitive documents out of a shared device’s downloads folder after use.'
      ]],
      ['Make the shop setup a real printer test',[
        'On Windows, the Print Agent works with installed printer queues and the capabilities their drivers report. Pair the counter PC and test the exact printer, paper and finishing settings you intend to offer. A device appearing in a list does not prove the physical output is correct.',
        'Android offers a different path: direct USB OTG printing requires compatible PDF/PJL support, while a system print service asks for confirmation on the device. Review the setup guide for the route your shop uses.'
      ]],
      ['Collect against the right order',[
        'Review the quote and the shop’s available payment methods before continuing. Follow the order status and collect when the counter confirms the work is ready. Use the private pickup code from your order page rather than sharing it publicly.',
        'For the shop team, assign responsibility for checking the queue, confirming output and handling an exception. That small operating routine matters as much as the upload screen.'
      ]]
    ],checklist:['Check the selected outlet and available print options.','Preview the document and review the quote.','Test the actual printer before offering new settings.','Collect only after the counter confirms readiness.']
  },
  {
    slug:'nexa-flow-shopify-whatsapp-support',product:'Nexadly WhatsApp Business API',productSlug:'nexa-flow',category:'CUSTOMER CONVERSATIONS',readTime:'4 MIN READ',accent:'#e0eee2',
    title:'Connect your store to a more useful WhatsApp conversation.',
    description:'Plan Shopify and WooCommerce enquiries, campaigns and human handoffs around a customer journey your team can test.',
    sections:[
      ['Choose one customer question first',[
        'Start with something specific: a shopper wants to check an order, understand a product or reach a person. Map the information your team needs and where it comes from. A useful WhatsApp journey helps the customer complete that task without repeating the same details.',
        'Nexadly WhatsApp Business API combines a shared inbox, contact context, templates, campaigns and supported automation. A store connection is one part of the setup; number registration and Meta messaging eligibility are separate requirements.'
      ]],
      ['Keep store context tied to the customer',[
        'Connect the intended Shopify or WooCommerce store and inspect the available permissions and event settings. Before sharing an order update, match the store, order and customer identity. A phone number in a webhook alone is not a reason to disclose a different customer’s order.',
        'Supported Shopify checkout reminders also depend on the store’s required access and a still-open checkout that matches the opted-in recipient. Confirm the available workflow in Integrations and test it on the actual connected store.'
      ]],
      ['Treat labels and consent separately',[
        'Tags such as interested or repeat buyer help organise the audience. They do not record permission by themselves. Keep WhatsApp consent and opt-out choices with the contact, then choose the relevant audience for a campaign.',
        'Prepare an appropriate template and inspect the status returned by the connected Meta account. A library starter is editable content, not a pre-approved message. Check the variables and button destinations before sending.'
      ]],
      ['Give the team a clear handoff',[
        'Decide which requests automation can handle and which should reach an agent. A handoff should carry the question, the information already checked and the next action. Review conversation assignment and number visibility with an account representing the operator’s role.',
        'Run one agreed test journey through sending, delivery and the returning reply. API health and a saved connection are useful checks, but they do not establish that the customer received the message.'
      ]]
    ],checklist:['Confirm number registration and messaging readiness.','Review store permissions and customer matching.','Use recorded consent and an appropriate approved template.','Test delivery, replies and the human handoff.']
  },
  {
    slug:'callvani-first-voice-workflow',product:'CallVani',productSlug:'callvani',category:'VOICE WORKFLOWS',readTime:'4 MIN READ',accent:'#eeeccf',
    title:'Plan a first voice workflow your team can supervise.',
    description:'Define the purpose, information, escalation and review process before introducing a CallVani voice agent.',
    sections:[
      ['Start with a bounded conversation',[
        'A voice workflow is easier to evaluate when its purpose is narrow. For example, your team may need to collect an enquiry, understand a booking request or prepare a sales follow-up. Write down the intended outcome and what the agent should do when the request falls outside it.',
        'CallVani is the Nexadly family’s separate AI voice product. It is different from Nexadly WhatsApp Business API’s eligible incoming human WhatsApp Calling Beta. Choose the product and connection that match the conversation you are designing.'
      ]],
      ['Prepare the information the agent can use',[
        'Provide current business details and clearly scoped instructions. Decide which facts can be stated, which need a lookup and which should be confirmed by a person. Avoid a broad instruction to answer everything about the business.',
        'Prepare examples in the languages your customers actually use. Include interrupted speech, a change of mind and missing information. Test names, dates and service terms with your own representative examples before expanding access.'
      ]],
      ['Define what happens after the call',[
        'A useful summary identifies the customer’s request and the next owner. Decide where lead details or booking needs should go and which connected actions are available in your setup. A summary that nobody reviews can leave a customer waiting.',
        'Give the agent a clear escalation route when it is uncertain or when the customer requests a person. The receiving team should know what was asked and what information was already collected.'
      ]],
      ['Review the result before increasing volume',[
        'Use authorised test conversations to inspect the call outcome, captured information and any configured follow-up. Where recordings and summaries are available, review them through the product’s access controls and your business’s agreed process.',
        'Provider availability, calling configuration and integrations affect what can run. A polished demo does not establish live calling readiness. Check the current product setup and agree an acceptance test with the people who will supervise the workflow.'
      ]]
    ],checklist:['Name one purpose and its boundaries.','Prepare approved business information.','Define escalation and the next owner.','Review representative test calls before expanding.']
  },
  {
    slug:'adgrowly-local-profile-routine',product:'Adgrowly',productSlug:'adgrowly',category:'LOCAL BUSINESS VISIBILITY',readTime:'4 MIN READ',accent:'#e1eddf',
    title:'Build a manageable routine for your business profiles.',
    description:'Organise location details, content and review responses with a clear owner and a repeatable Adgrowly workflow.',
    sections:[
      ['Make the location details dependable',[
        'Customers use a business profile to decide whether to visit, call or ask a question. Start with the basics: business name, address, contact information, opening hours and the services actually offered at that location. Assign someone to review changes.',
        'Adgrowly focuses on Google Business Profile work, content planning and customer-review workflows. Confirm the account and locations available through your connection before planning a wider rollout.'
      ]],
      ['Give each location its own context',[
        'For a multi-location business, separate the details that genuinely differ. An outlet may have different hours, services, photos or appointment arrangements. Repeating a generic description everywhere can make it harder for a customer to find useful information.',
        'Keep an approved source for location facts. When a team member reports a change, record who checks it and who updates the relevant profile and website page. This reduces the chance of one channel showing old information.'
      ]],
      ['Keep the publishing routine sustainable',[
        'Plan content around real questions and current business activity. A small calendar your team can maintain is more useful than a large queue of unreviewed drafts. Check the location, date, image rights and destination link before publication.',
        'AI assistance can help prepare copy, but the business still owns its accuracy. Review drafts against the service and offer you can confirm. Check the recorded publishing outcome rather than assuming a scheduled item has appeared.'
      ]],
      ['Use reviews as feedback',[
        'Read the review before preparing a response. Keep the reply specific, considerate and relevant, and move private customer details to an appropriate support channel. Repeated questions or complaints can point to an operational change rather than a content change.',
        'No profile tool can guarantee a search position. Use the available reporting to understand what is recorded, then compare changes over a meaningful period. Provider access and live location availability remain prerequisites to managing a customer account.'
      ]]
    ],checklist:['Confirm the connected locations.','Assign an owner to business information.','Review content before publishing.','Check publication outcomes and recurring feedback.']
  },
  {
    slug:'swiftupi-order-linked-collections',product:'SwiftUPI',productSlug:'swiftupi',category:'PAYMENT OPERATIONS',readTime:'4 MIN READ',accent:'#def0ed',
    title:'Keep a payment request connected to the order behind it.',
    description:'Organise links, UPI QR requests and collection records so your team can follow the right order in SwiftUPI.',
    sections:[
      ['Begin with a specific order',[
        'A payment request needs a clear purpose. Associate it with the correct customer and order, then check the amount and reference before sharing it. A generic screenshot or an unlabeled transfer can create extra reconciliation work later.',
        'SwiftUPI provides payment links, order-specific UPI QR requests and collection-management workflows. Confirm the payment options and account setup available to your business on the current product site.'
      ]],
      ['Review the customer-facing request',[
        'Inspect the destination, recipient details and order information shown to the customer. Make the next step understandable and provide a support route for a request that looks incorrect. Avoid sending multiple replacement links without explaining which one is current.',
        'Use fictional or approved test information while preparing the flow. Before relying on it for live orders, test the actual configured payment path and check the recorded result in the authorised account.'
      ]],
      ['Keep a claim separate from confirmation',[
        'A customer saying they have paid is a useful support signal. It should lead the operator to check the matching order and payment record. Do not treat an unrelated screenshot or reference as proof that the correct request has settled.',
        'Define who can review exceptions and what evidence they should use. Keep the original reference and recorded history available so the next operator can understand the decision.'
      ]],
      ['Make the team’s next action clear',[
        'Decide how the order moves after payment is confirmed and who handles a pending or disputed result. Check that the workflow preserves the order reference as information moves between people or connected systems.',
        'Product subscription terms and payment-provider requirements are separate. Review current availability, charges and policies in the relevant account instead of assuming a corporate development engagement includes payment services or a settlement guarantee.'
      ]]
    ],checklist:['Bind the request to the intended order.','Review the amount and customer destination.','Check the matching recorded payment outcome.','Give exceptions a named owner and an audit trail.']
  },
  {
    slug:'chairmanage-salon-restaurant-workflows',product:'ChairManage',productSlug:'chair-manage',category:'BUSINESS OPERATIONS',readTime:'4 MIN READ',accent:'#ece4f4',
    title:'Choose the workflow that fits your salon or restaurant.',
    description:'Plan roles, service steps and device checks around the way your business operates with ChairManage.',
    sections:[
      ['Map your business before choosing the screen',[
        'A salon and a restaurant can both need staff access, customer records and reports, but their day-to-day work differs. Start by describing the real sequence of tasks in your business. That makes it easier to select the appropriate ChairManage setup.',
        'ChairManage covers multiple business contexts, including salons, spas, cleaning businesses, restaurants and gyms. Explore the relevant industry configuration and confirm the available modules rather than assuming every workflow is identical.'
      ]],
      ['Keep salon appointments specific',[
        'For a salon or spa, map the service, staff member, time and customer information needed for a booking. Decide who can change the schedule and how a cancellation or reschedule reaches the people affected.',
        'Use representative examples such as a service that requires a particular team member or a booking that changes during the day. Review the actual availability and staff permissions configured for your business.'
      ]],
      ['Treat restaurant operations as their own flow',[
        'For a restaurant or café, follow the order from the counter or table to preparation, service and billing. Identify which person sees each stage and what should happen when an item changes. Kitchen work needs its own clear handoff.',
        'Where printing or device integration is required, test the exact equipment and connection. A browser preview does not verify a physical receipt printer, kitchen printer or offline transaction flow.'
      ]],
      ['Make the first day a controlled rehearsal',[
        'Prepare accounts that represent the roles your team will use and run a small set of normal and exception cases. Check the information visible to each role and who can correct a mistake. Give the outlet a clear support contact.',
        'Agree which reports and end-of-day checks matter for your operation. Review current plans and product support on the official ChairManage website. A separately scoped Nexadly integration or development project does not automatically activate a product subscription.'
      ]]
    ],checklist:['Select the relevant industry workflow.','Check staff and outlet permissions.','Test actual printers and devices where needed.','Rehearse ordinary work and exception handling.']
  }
];

const order=['nexa-flow','adgrowly','chair-manage','callvani','swiftupi','lipi-now'];
export function productJournalCards(){
  const cards=[...PRODUCT_ARTICLES].sort((a,b)=>order.indexOf(a.productSlug)-order.indexOf(b.productSlug));
  return `<div class="nx-journal-grid">${cards.map(a=>`<article class="nx-journal-card"><a href="/resources/${a.slug}/"><div class="nx-journal-art"><img src="/media/films/${a.productSlug}.jpg" width="640" height="360" alt="" loading="lazy"></div><div class="nx-journal-copy"><p class="nx-journal-meta"><strong>${productMark(a.productSlug)}${escape(a.product)}</strong> <span>${a.readTime.toLowerCase()}</span></p><h3>${a.title}</h3><p>${a.description}</p><span class="nx-journal-read">Read the guide <span aria-hidden="true">↗</span></span></div></a></article>`).join('')}</div>`;
}
export function productJournalSection(){
  return `<section class="container section nx-product-journal" id="product-journal"><div class="nx-exp-heading"><h2>Learn before you start</h2><p>One four-minute guide for each product, with the setup steps and the checks worth doing first.</p></div>${productJournalCards()}<div class="nx-exp-actions"><a class="text-link" href="/resources/">Browse all articles & guides ↗</a></div></section>`;
}
