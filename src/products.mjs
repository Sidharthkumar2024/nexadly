import {captions,filmData} from './films.mjs';
import { mark, tour } from './tours.mjs';
import {story,uses} from './homeParts.mjs';
import { productCopy } from './seoCopy.mjs';
const arrow = '<span aria-hidden="true">↗</span>';
const icons = {
  voice: '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8"/>',
  phone: '<path d="m5 3 4 4-2 3a15 15 0 0 0 7 7l3-2 4 4-2 3C10 22 2 14 2 5Z"/>',
  nodes: '<rect x="3" y="3" width="6" height="6" rx="2"/><rect x="15" y="15" width="6" height="6" rx="2"/><path d="M9 6h6a3 3 0 0 1 3 3v6M6 9v9h9"/>',
  chart: '<path d="M4 3v17h17M8 15l4-5 4 3 5-8"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 2v6m10-6v6M3 11h18m-13 4h2m4 0h2m-8 3h2"/>',
  team: '<circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M17 4a3 3 0 0 1 0 6m2 11v-3a6 6 0 0 0-3-5"/>',
  sparkle: '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5ZM20 2v4m-2-2h4"/>',
  location: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  message: '<path d="M20 14a4 4 0 0 1-4 4H8l-5 4V6a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4Z"/><path d="M7 7h9m-9 5h6"/>',
  bag: '<rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V6a4 4 0 0 1 8 0v1M8 12h8"/>',
  heart: '<path d="M20 4a5 5 0 0 0-8 1 5 5 0 0 0-8-1C-1 9 12 21 12 21S25 9 20 4Z"/>',
  layers: '<path d="m12 2 10 6-10 6L2 8Zm-9 11 9 6 9-6M3 18l9 5 9-5"/>',
  link: '<path d="m10 13 4-4M8 15l-2 2a3 3 0 0 1-4-4l5-5a3 3 0 0 1 4 0m2 8a3 3 0 0 0 4 0l5-5a3 3 0 0 0-4-4l-2 2"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.sparkle}</svg>`;
const escape = (value) => String(value).replace(/[&<>"']/g, (s) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[s]));
const external = (p, label = `Visit ${p.name}`) => `<a class="button button-dark" href="${p.domain}" target="_blank" rel="noopener noreferrer">${label} ${arrow}</a>`;

// Order chosen by the owner: WhatsApp first, Lipi Now last.
export const products = [
  { ink: '#06473d', pop: '#a0ffca', vivid: '#00a86b', slug: 'nexa-flow', name: 'Nexadly WhatsApp Business API', category: 'Customer conversations & automation', summary: 'A shared inbox, useful customer context and connected WhatsApp workflows for your team.', domain: 'https://whatsapp.nexadly.com', line: 'Team inbox and WhatsApp campaigns', login: 'https://login.nexadly.com/login', signup: 'https://signup.nexadly.com/signup', color: '#dcebd2' },
  { ink: '#672517', pop: '#ffd794', vivid: '#f2542d', slug: 'adgrowly', name: 'Adgrowly', category: 'Local visibility & growth', summary: 'Bring your Google Business Profiles, content and customer reviews into focus.', domain: 'https://adgrowly.ca', line: 'Google profiles, posts and reviews', login: 'https://app.adgrowly.ca/login', signup: 'https://app.adgrowly.ca/signup', color: '#dcf0db' },
  { ink: '#3d2350', pop: '#f7c7fe', vivid: '#9b3fe0', slug: 'chair-manage', name: 'ChairManage', category: 'Business management', summary: 'Business management for salons, spas, cleaning businesses, restaurants and gyms. Explore a setup shaped around your work.', domain: 'https://chairmanage.com', line: 'Restaurant and salon software', login: 'https://chairmanage.com/login', signup: 'https://chairmanage.com/signup', color: '#e6dcf4' },
  { ink: '#1c2762', pop: '#b5ceff', vivid: '#2f5bff', slug: 'callvani', name: 'CallVani', category: 'AI voice & conversations', summary: 'Natural conversations. Thoughtful follow-ups. One connected calling workspace.', domain: 'https://callvani.com', line: 'AI call assistant', login: 'https://callvani.com/login', signup: 'https://callvani.com/signup', color: '#e5ecb5' },
  { ink: '#0b4a5c', pop: '#98f9ed', vivid: '#0097ab', slug: 'swiftupi', name: 'SwiftUPI', category: 'UPI links & collection management', summary: 'Bring payment links, order-specific UPI QR requests and collection records into one organised workflow.', domain: 'https://swiftupi.com', line: 'UPI payments matched to orders', login: 'https://app.swiftupi.com/login', signup: 'https://app.swiftupi.com/signup', color: '#c9e9e7' },
  { ink: '#0d3572', pop: '#a9e4ff', vivid: '#0a7cff', slug: 'lipi-now', name: 'Lipi Now', category: 'Local printing & shop software', summary: 'Send PDFs and photos from your phone to a nearby print shop. Manage the counter with Windows, Android and a shared Shop Portal.', domain: 'https://lipinow.com', line: 'Send a print from your phone', login: 'https://lipinow.com/account', signup: 'https://lipinow.com/account?mode=signup', color: '#e7edf5' },
];

// Launched by the owner on its own website. Its account pages and film are added when they are published there.
export const khata = { slug: 'khata-likho', name: 'Khata Likho', category: 'Digital khata & business records', line: 'Digital khata for every business', summary: 'Write down sales, credit and payments in one digital khata instead of a notebook. Made for shops and businesses of every kind.', domain: 'https://khatalikho.com', ink: '#5a1230', pop: '#ffc3d3', vivid: '#e0245e', feats: [['For every kind of business', 'Shops, wholesalers, service businesses and freelancers can keep their records in the same way.'], ['Credit you can see', 'Know which customer still has to pay and how much, without turning pages.'], ['One place for the day', 'Keep the day’s sales and payments together, ready to check at closing time.']] };
// Everything in the order it is listed.
export const lineup = [...products.slice(0, -1), khata, products.at(-1)];

export const details = {
  "lipi-now": {"headline": "From your phone.\nTo your local print shop.", "description": "Upload a PDF or photo from your phone, choose the print options, see the price and collect the prints from a print shop near you.", "intro": "A simpler way to send a print order.", "introText": "Customers can find a listed shop or scan its counter QR. Print shops manage incoming orders, rates, staff and connected devices through their own Shop Portal. Windows and Android device workflows support compatible printers.", "featureHeading": "For the customer.\nFor the counter.", "features": [["location", "Find a nearby shop", "Search listed shops by area or PIN code, or scan a shop QR to open its upload page.", ["Local shop discovery", "Counter QR"]], ["layers", "Prepare the document", "Upload PDFs or photos, preview pages and choose copies, colour and duplex where the outlet offers them.", ["PDF and photo preview", "Available print settings"]], ["bag", "Review and collect", "Check the shop quote and use its offered payment methods. Collect when the counter confirms your order is ready.", ["Price before checkout", "Private pickup code"]], ["nodes", "Windows Print Agent", "Pair the counter PC, inspect installed printer queues and route approved orders using supported driver capabilities.", ["Windows x64", "USB and network queues"]], ["phone", "Android printing options", "Use USB OTG with printers that understand direct PDF/PJL, or a compatible system print service with on-device confirmation.", ["Android app", "Printer compatibility applies"]], ["team", "Shop Portal and PDF tools", "Manage orders, rates, staff and printed-side usage. Separate free PDF tools process files in the browser.", ["Shop operations", "Browser PDF tools"]]], "workflowTitle": "Scan. Upload.\nCollect.", "workflowText": "The shop confirms availability and readiness. Test your actual printer and settings during shop setup.", "workflow": [["Choose the counter", "Find a listed shop or scan the outlet QR."], ["Prepare your order", "Upload the file, choose available settings and review the quote."], ["Collect your prints", "Follow the order status and show the private pickup code when the order is ready."]], "useTitle": "One workflow for both sides of the counter.", "uses": [["Customers on the go", "Prepare a PDF or photo print order from a phone browser."], ["Neighbourhood print shops", "Organise counter orders, staff and supported print devices."], ["Multi-outlet operators", "Explore outlet management and current plan allowances on Lipi Now."]], "note": "Print options depend on the outlet and compatible hardware. Windows software and Android APK downloads have separate setup guides. Check current versions, signing status, plans and policies on lipinow.com before installation.", "faqs": [["Do I need to install an app to place an order?", "Customers can use the browser to find a shop and prepare an order. Lipi Now also provides an Android app."], ["Will every printer work?", "No universal compatibility is claimed. Windows uses installed driver queues; Android direct printing requires compatible PDF/PJL support or a system print service. Test your exact printer."], ["Where do I manage my shop?", "Use the Shop Portal linked from lipinow.com for account access, outlet settings, current plans and support."], ["Are PDF files kept forever?", "Lipi Now offers retention choices and eligible deletion requests. Check the current privacy policy and the selected order settings."]]},
  "nexa-flow": {"headline": "Every conversation.\nA clearer next step.", "description": "Nexadly WhatsApp Business API connects your team's WhatsApp conversations, customer context, campaigns and supported commerce workflows in one workspace.", "intro": "Bring the customer conversation into focus.", "introText": "Give your team a shared view of enquiries and follow-ups. Connect the systems you use, review each workflow and keep a human handoff available.", "featureHeading": "Useful context.\nThoughtful actions.", "features": [["message", "A shared customer inbox", "Review conversations and assign the right teammate without losing the customer context.", ["Shared inbox", "Team assignment"]], ["nodes", "Customer automation", "Prepare chatbots and follow-ups around your business process and supported triggers.", ["Visual workflows", "Human handoff"]], ["bag", "Connected commerce", "Connect supported stores and help customers with order enquiries and relevant updates.", ["Shopify setup", "WooCommerce setup"]], ["chart", "Campaigns with visibility", "Choose an appropriate audience, review the template and inspect recorded delivery outcomes.", ["Template review", "Attempt history"]], ["team", "Agents, roles and teams", "Decide who can see and answer each conversation, and keep a record of who replied.", ["Roles", "Team assignment"]], ["calendar", "Forms and appointments", "Collect details with WhatsApp forms and offer free appointment times inside the chat.", ["WhatsApp forms", "Appointments"]]], "workflowTitle": "Start small.\nMake the next step clear.", "workflowText": "Connect the intended business account, prepare a useful workflow and verify the customer journey before relying on automation.", "workflow": [["Connect the workspace", "Check the selected WhatsApp account, phone registration and provider eligibility."], ["Prepare the journey", "Choose supported triggers and content, with explicit human review where needed."], ["Test the experience", "Use an agreed test recipient and verify outbound delivery and the returning reply."]], "useTitle": "Built around real customer questions.", "uses": [["E-commerce support", "Bring the connected order context into the conversation."], ["Bookings and enquiries", "Help the team follow a service or appointment request."], ["Customer campaigns", "Send relevant updates to an appropriate, permission-based audience."]], "note": "Provider approvals, number eligibility and connected systems affect availability. The Ads Agent is a concept preview; this page does not claim advertising publication is live.", "faqs": [["Is this the same as CallVani?", "No. Nexadly WhatsApp Business API focuses on customer messaging and supported WhatsApp workflows. CallVani is a separate voice product with its own setup."], ["Does a corporate project include a subscription?", "No. Nexadly services are scoped separately from product plans."], ["Is Meta partner status guaranteed?", "No. Account verification and app permissions are distinct from formal partner designation. Review the current provider status in the product."]]},
  callvani: {
    headline: 'Better conversations.\nSmarter next steps.',
    description: 'CallVani is an AI calling agent that answers enquiries, qualifies leads, books appointments and makes follow-up calls, then hands over to your team.',
    intro: 'AI-powered voice conversations that drive business forward.',
    introText: 'Customers speak naturally. Your team gets useful context. CallVani helps you build inbound and outbound calling workflows around the way your business works.',
    featureHeading: 'From the first hello\nto the next action.',
    features: [
      ['voice', 'Conversations that feel natural', 'Support inbound and outbound conversations with AI voice agents and multilingual voice options.', ['Natural voice conversations', 'Multilingual voice support']],
      ['phone', 'Purposeful sales follow-ups', 'Qualify interest, collect lead requirements and prepare the next conversation for your sales team.', ['Lead qualification', 'Sales follow-ups']],
      ['calendar', 'Appointments, in the flow', 'Capture booking needs and build appointment scheduling into your configured voice workflows.', ['Appointment scheduling', 'Custom AI voice workflows']],
      ['nodes', 'Calling campaigns, organised', 'Manage authorised calling campaigns and customer feedback collection in a dedicated workspace.', ['Campaign management', 'Bulk calling campaigns']],
      ['chart', 'A clearer view of every call', 'Review recordings, call summaries and dashboard insights to understand how conversations progress.', ['Call recordings & summaries', 'Analytics dashboard']],
      ['team', 'Context for your whole team', 'Connect CRM workflows and hand conversations to a human when your customer needs a person.', ['CRM integration', 'Human agent handoff']],
    ],
    workflowTitle: 'Built around your\nconversation.',
    workflowText: 'Define the purpose, prepare the agent and review what happens next. Calling and connected actions depend on your selected setup.',
    workflow: [
      ['Set the context', 'Choose your use case, add business knowledge and define the voice, language and conversation rules.'],
      ['Test the conversation', 'Review the experience with your chosen provider setup, consent process and team handover rules.'],
      ['Keep the next step clear', 'Use call summaries, CRM context and agreed follow-up actions to keep your team informed.'],
    ],
    useTitle: 'A voice for the way you work.',
    uses: [['Sales teams', 'Qualify enquiries and organise follow-ups.'], ['Customer support', 'Capture the question and prepare a helpful handover.'], ['Real estate', 'Understand property enquiries and viewing requests.'], ['Education', 'Collect course enquiries for your admissions team.'], ['Service businesses', 'Discuss appointment requests and service needs.'], ['Feedback campaigns', 'Gather responses through authorised outreach.']],
    note: 'Calling requires applicable consent, telecom and DND compliance. Voice, language and integration availability depend on configuration. Handle call recordings in line with applicable requirements.',
    faqs: [
      ['Is CallVani a traditional IVR?', 'CallVani uses conversational AI so people can respond naturally through speech. You can build workflows for common enquiries, lead qualification and follow-ups.'],
      ['Can CallVani support both inbound and outbound calls?', 'The product specification includes inbound and outbound AI calling. Your chosen calling provider, number configuration and applicable permissions determine the setup available to your business.'],
      ['Can a person take over a conversation?', 'Human agent handoff is included in the product specification. We can discuss the routing and handover requirements for your team during a demo.'],
      ['Where can I see current plans?', 'Visit the official CallVani website for current plans and usage information. Confirm calling, provider and integration requirements before choosing your setup.'],
    ],
  },
  adgrowly: {
    headline: 'Your local presence.\nWorking together.',
    description: 'Manage Google Business Profiles for every location: posts, photos and review replies drafted by AI, with a map grid showing where you appear.',
    intro: 'Smarter Google Business Profile management with AI.',
    introText: 'Make room for a more consistent local presence. Connect your profiles, prepare useful content and keep a clearer view of customer feedback and local ranking insights.',
    featureHeading: 'Everything local.\nOne clearer picture.',
    features: [
      ['location', 'Your profiles, connected', 'Bring Google Business Profiles together and manage the details across your business locations.', ['Google Business Profile connection', 'Multi-location management']],
      ['sparkle', 'A little help with the words', 'Use AI-assisted content creation and generated captions to turn business updates into useful drafts.', ['AI-generated captions', 'AI-assisted content creation']],
      ['calendar', 'A more consistent calendar', 'Plan posts and manage scheduling through an approval-first content workflow.', ['Automated post scheduling', 'Automated workflows']],
      ['message', 'Thoughtful review responses', 'Manage customer reviews and prepare AI reply suggestions for your team to review.', ['Customer review management', 'AI review reply suggestions']],
      ['chart', 'See your local visibility', 'Track keywords and explore local ranking insights to identify areas that need attention.', ['Keyword tracking', 'Local ranking insights']],
      ['layers', 'A shared view of progress', 'Bring business performance and local SEO work into a workspace your team can use together.', ['Business performance dashboard', 'Local SEO tools']],
    ],
    workflowTitle: 'A calmer rhythm\nfor local growth.',
    workflowText: 'Connect your business, prepare your next updates and make informed decisions with profile and ranking information.',
    workflow: [
      ['Connect your profile', 'Connect the Google Business Profile locations you manage and bring the relevant information into your workspace.'],
      ['Prepare, then review', 'Draft posts and review responses with AI assistance. Review content before approving it for publication.'],
      ['Track and improve', 'Use keyword tracking and profile performance insights to decide what deserves your attention next.'],
    ],
    useTitle: 'Made for businesses with a local presence.',
    uses: [['Local businesses', 'Organise your profile and regular business updates.'], ['Marketing agencies', 'Support the locations you manage for clients.'], ['Restaurants', 'Keep reviews and local content on the agenda.'], ['Salons & clinics', 'Help customers find useful business information.'], ['Real estate', 'Manage local profiles and customer feedback.'], ['Multi-location teams', 'Coordinate visibility work across locations.']],
    note: 'Rankings depend on many factors and are not guaranteed. Google connections require the appropriate account access. Review and approve content before publication.',
    faqs: [
      ['What does Adgrowly help me manage?', 'Adgrowly covers Google Business Profile connection, content scheduling, customer reviews, AI-assisted replies, keyword tracking, local ranking insights and business performance dashboards.'],
      ['Can I manage more than one location?', 'Multi-location management is included in the approved product specification. Check the official website or request a demo to confirm the plan and setup that fit your locations.'],
      ['Does AI content publish without review?', 'The current official product website describes approval-first publishing. AI prepares drafts and suggestions; your team reviews content before approving it.'],
      ['Does Adgrowly guarantee a Google Maps position?', 'No. Adgrowly provides tools to manage local visibility and understand ranking signals. A specific Google Maps position or ranking improvement is not guaranteed.'],
    ],
  },
  // Advertised scope checked against https://swiftupi.com/ on 16 October 2026.
  swiftupi: {
    headline: 'Your UPI collections.\nA clearer workflow.',
    description: 'Create UPI payment links and a QR code for each order, and see which order was paid. SwiftUPI is made for businesses in India.',
    intro: 'A more organised home for your UPI collections.',
    introText: 'Customers pay the UPI ID you connect. SwiftUPI brings payment requests, collection records and reconciliation into a shared workspace, with payment verification depending on your configured source.',
    featureHeading: 'From a payment request\nto a clearer record.',
    features: [
      ['bag', 'A QR for each order', 'Create an order-specific UPI QR with the payable amount included. Amount mismatches remain available for review instead of being marked paid.', ['Order-specific UPI QR requests', 'Exact-amount matching']],
      ['link', 'Payment links, without code', 'Share a payment link or create a payment page with your own fields. Use a fixed amount or let the payer choose within a range you set.', ['Shareable payment links', 'Payment pages & custom fields']],
      ['chart', 'Keep collection records in order', 'Compare uploaded bank statements with recorded payments and review unmatched entries. Track full and partial refund records in an audit ledger.', ['Statement reconciliation', 'Refund records & review queues']],
      ['nodes', 'Connect your order workflow', 'Create orders through the REST API and receive signed payment webhooks. Review delivery logs and replay events from the dashboard.', ['Order creation API', 'Signed webhooks & delivery logs']],
      ['layers', 'Try the flow in test mode', 'Use separate sandbox keys, orders and webhooks to check your integration. Test payments stay separate from live revenue and ledger records.', ['Separate test and live modes', 'Sandbox orders & webhooks']],
      ['team', 'Bring your team and updates together', 'Use team roles to manage access. Connect and enable your own messaging channels for receipts, payment confirmations and expiry reminders.', ['Role-based team access', 'Configured WhatsApp & email updates']],
    ],
    workflowTitle: 'Request. Review.\nKeep things connected.',
    workflowText: 'Start in test mode, confirm your collection account and verification source, then connect the workflow your business needs.',
    workflow: [
      ['Prepare your collection setup', 'Connect a UPI account permitted for your business use. Confirm account eligibility and your payment verification source before enabling live payments.'],
      ['Create and share the request', 'Create an order through the API or prepare a payment link in the dashboard. The customer uses their UPI app to pay the connected UPI ID.'],
      ['Review the payment record', 'Use your configured verification source, webhook updates and reconciliation records to follow each order. Review unmatched payments before treating an order as paid.'],
    ],
    useTitle: 'For the way your business collects.',
    uses: [['Online stores', 'Connect order creation and payment updates through the API.'], ['Service businesses', 'Share payment links for a defined amount.'], ['No-code collections', 'Prepare payment pages with fields relevant to your request.'], ['Operations teams', 'Review payment records and reconciliation exceptions.'], ['Growing teams', 'Manage collection work through team access roles.'], ['Developers', 'Check order and webhook flows in a separate sandbox.']],
    note: 'Customers pay your connected UPI ID. Payment verification depends on the configured source. Confirm business account eligibility and applicable requirements with your bank or provider. WhatsApp and email delivery require a connected, enabled channel.',
    faqs: [
      ['Where do customers send their payment?', 'Customers pay the UPI ID you connect using their UPI app. SwiftUPI describes its role as organising payment requests and collection records; customer funds are not collected into a SwiftUPI pooled account.'],
      ['How is an order confirmed as paid?', 'Verification depends on your configured payment source and an exact match to the payable amount. A mismatched payment stays in a review queue rather than automatically completing the order. Confirm your source and verification workflow before going live.'],
      ['Do I need to write code to use SwiftUPI?', 'Payment links and payment pages can be prepared without code. For a connected store or custom workflow, SwiftUPI also advertises an order creation API, signed webhooks, delivery logs and event replay.'],
      ['Can I test the workflow before accepting live payments?', 'Yes. The advertised sandbox provides separate test keys, orders and webhooks. Test payments are kept out of live revenue and ledger records.'],
      ['Where can I confirm plans and account requirements?', 'Visit swiftupi.com for current plans and product details. Confirm that your bank or payment provider permits your chosen account for business collections, and review the verification and integration requirements for your setup.'],
    ],
  },
  'chair-manage': {
    headline: 'Different businesses.\nBetter organised days.',
    description: 'Salon and restaurant software for bookings, billing, staff and customers. ChairManage also suits spas, gyms and cleaning businesses.',
    intro: 'Your business has its own rhythm.',
    introText: 'A salon, a cleaning business and a gym work differently. ChairManage spans five business types, with a product conversation focused on the workflow and setup that fit yours.',
    featureEyebrow: 'A closer look: salon workflow examples',
    featureHeading: 'Explore the details\nof a salon day.',
    featureNote: 'These examples describe salon workflows. Ask about the specific setup and available capabilities for your business type.',
    features: [
      ['calendar', 'Keep the salon day moving', 'Organise appointment bookings and service packages around your customer experience.', ['Appointment booking', 'Service packages']],
      ['heart', 'Know the customer in the chair', 'Manage customer profiles and visit history, then encourage return visits with memberships and loyalty.', ['Customer management & visit history', 'Memberships, rewards & stamp cards']],
      ['team', 'Bring your team together', 'Manage staff, track attendance and keep payroll and performance reporting connected to operations.', ['Staff & attendance management', 'Payroll & staff performance reports']],
      ['bag', 'Make checkout part of the experience', 'Bring POS, billing and inventory management into your daily salon routine.', ['POS & billing', 'Inventory management']],
      ['message', 'Stay connected between visits', 'Plan customer engagement with WhatsApp reminders, marketing automation and coupons.', ['WhatsApp reminders', 'Marketing automation & coupons']],
      ['chart', 'See the bigger business picture', 'Review revenue analytics and coordinate operations across the branches you manage.', ['Revenue analytics', 'Multi-branch management']],
    ],
    workflowTitle: 'A salon example.\nFrom booking to return visit.',
    workflowText: 'See how the salon workflow connects customers, services and the team. For a spa, cleaning business, restaurant or gym, discuss your own operating requirements and confirm the relevant setup.',
    workflow: [
      ['Prepare the day', 'Organise bookings, service packages and staff availability for the appointments ahead.'],
      ['Make every visit personal', 'Refer to customer visit history and manage billing, memberships and loyalty at checkout.'],
      ['Plan the next visit', 'Use reminders and marketing workflows, then review revenue and staff performance reports.'],
    ],
    useTitle: 'Five business types. Your own way of working.',
    uses: [['Salons', 'For salon and beauty businesses. Explore the salon workflow examples on this page.'], ['Spas', 'For spa businesses. Discuss the setup that fits your services and team.'], ['Cleaning businesses', 'For cleaning businesses. Share your operating requirements to explore the right setup.'], ['Restaurants', 'For restaurant businesses. Walk through your requirements with the product team.'], ['Gyms', 'For gym businesses. Discuss your day-to-day work and confirm the relevant product setup.']],
    note: 'Confirm current capabilities, availability and pricing for your business type through ChairManage. The salon examples on this page do not imply identical features across every industry. WhatsApp workflows require customer consent and the applicable platform setup.',
    faqs: [
      ['Who is ChairManage designed for?', 'ChairManage covers five business types: salons, spas, cleaning businesses, restaurants and gyms. Share your industry and operational requirements to discuss the product setup that fits your business.'],
      ['Are the salon examples available for every business type?', 'The features and illustration on this page describe salon workflow examples. Capabilities for a spa, cleaning business, restaurant or gym should be confirmed separately during a product walkthrough.'],
      ['What do the salon examples cover?', 'The salon scope includes appointments, customer profiles and visit history, staff management, attendance, payroll, billing, inventory, engagement tools and reporting. Confirm the capabilities and configuration included in your chosen setup.'],
      ['Which customer engagement tools are shown for salons?', 'The salon specification includes membership plans, loyalty rewards, digital stamp cards, coupons, WhatsApp reminders and marketing automation. These examples do not establish the feature set for other business types.'],
      ['Where can I confirm pricing and availability?', 'Visit the official ChairManage website or request a walkthrough for your business type. Confirm current availability, included capabilities, configuration and pricing before choosing a plan.'],
    ],
  },
};

const waveform = '<span></span>'.repeat(25);
const brandMark = mark;

export function productVisual(slug, compact = false, salonExample = false) {
  const p = products.find((item) => item.slug === slug);
  if (!p) return '';
  let art = '';
  if (slug === 'lipi-now') {
    art = `<div class="lipi-order-preview"><div class="lipi-preview-top"><span>Lipi Now</span><small>Workflow illustration</small></div><div class="lipi-document"><span>PDF</span><strong>Your document</strong><i></i><i></i><i></i></div><div class="lipi-order-options"><span>Preview pages</span><span>Choose copies</span><span>Review quote</span></div><div class="lipi-pickup">Collect at your chosen counter <span>↗</span></div></div>`;
  } else if (slug === 'nexa-flow') {
    art = `<div class="nx-exp-card nx-exp-card-main" style="width:88%;padding:24px"><div class="nx-exp-window"><b>N</b><span>NEXADLY WHATSAPP</span><i>Illustration</i></div><h2>A conversation, connected.</h2><div class="nx-exp-chat">Hi! Can you help with my order?</div><div class="nx-exp-chat nx-exp-reply">Your team has the context.<br>Choose the next action.</div></div>`;
  } else if (slug === 'callvani') {
    art = `<div class="px-orbit px-orbit-one"></div><div class="px-orbit px-orbit-two"></div><div class="px-voice-orb">${icon('voice')}</div><div class="px-floating px-call-state"><span class="px-status-dot"></span><span>Natural conversations</span><small>Hindi · English · more</small></div><div class="px-floating px-wave-panel"><div class="px-panel-label">The conversation, connected</div><div class="px-wave">${waveform}</div><div class="px-mini-row"><span>Listen</span><span>Understand</span><span>Follow up</span></div></div><div class="px-floating px-action-chip">${icon('nodes')} <span>Context for your team</span><b>↗</b></div>`;
  } else if (slug === 'adgrowly') {
    const cells = Array.from({ length: 25 }, (_, i) => `<i class="px-map-dot ${[6, 7, 8, 11, 13, 16, 17, 18].includes(i) ? 'px-map-mid' : ''} ${i === 12 ? 'px-map-center' : ''}">${i === 12 ? icon('location') : ''}</i>`).join('');
    art = `<div class="px-map-lines"></div><div class="px-map-grid">${cells}</div><div class="px-floating px-map-label">${icon('location')} <span>Your local presence</span></div><div class="px-floating px-review-panel"><div class="px-panel-label"><span class="px-status-dot"></span> Review workspace</div><strong>Your next reply, thoughtfully drafted.</strong><div class="px-skeleton"></div><div class="px-skeleton px-short"></div><span class="px-pill">Ready for your review</span></div><div class="px-floating px-post-chip">${icon('calendar')}<span>Plan. Review. Publish.</span></div>`;
  } else if (slug === 'chair-manage' && salonExample) {
    art = `<div class="px-chair-disc"></div><div class="px-salon-window"><div class="px-window-top">${brandMark(slug)}<strong>Salon example</strong><span>Illustration</span></div><div class="px-calendar-heading"><strong>Your appointments</strong>${icon('calendar')}</div><div class="px-calendar-days"><span>M</span><span>T</span><span class="px-day-active">W</span><span>T</span><span>F</span></div><div class="px-appointment"><span class="px-appointment-dot"></span><div><strong>Cut & styling</strong><small>Appointment booking</small></div>${icon('calendar')}</div><div class="px-appointment px-appointment-muted"><span class="px-appointment-dot"></span><div><strong>Care & colour</strong><small>Service packages</small></div>${icon('sparkle')}</div><div class="px-calendar-footer">A little more organised. Every day.</div></div><div class="px-floating px-loyalty-chip">${icon('heart')}<span>Make every visit count</span></div><div class="px-floating px-staff-chip"><span class="px-avatars"><i>A</i><i>B</i><i>C</i></span><span>Your team, in sync</span></div>`;
  } else if (slug === 'chair-manage') {
    art = `<div class="px-chair-disc"></div><div class="px-chair-business-map"><div class="px-chair-hub">${brandMark(slug)}<div><strong>ChairManage</strong><small>Business management</small></div></div><div class="px-chair-industry-grid">${[['sparkle', 'Salons'], ['heart', 'Spas'], ['layers', 'Cleaning businesses'], ['bag', 'Restaurants'], ['team', 'Gyms']].map(([symbol, name]) => `<div class="px-chair-industry">${icon(symbol)}<span>${name}</span></div>`).join('')}</div></div>`;
  } else {
    art = `<div class="px-swift-ring px-swift-ring-one"></div><div class="px-swift-ring px-swift-ring-two"></div><div class="px-swift-ring px-swift-ring-three"></div><div class="px-swift-tile"><span class="px-swift-symbol">s<span>↗</span></span><strong>SwiftUPI</strong><small>UPI collections</small></div><div class="px-floating px-swift-domain">swiftupi.com <span>↗</span></div><div class="px-swift-spark px-swift-spark-one">✦</div><div class="px-swift-spark px-swift-spark-two">✦</div>`;
  }
  const illustrationLabel = slug === 'swiftupi' ? 'Brand illustration' : slug === 'chair-manage' ? (salonExample ? 'Salon workflow example · illustrative interface' : 'Business scope illustration') : 'Illustrative product concept';
  const illustrationDescription = slug === 'chair-manage' && !salonExample ? 'business scope: salons, spas, cleaning businesses, restaurants and gyms' : slug === 'chair-manage' ? 'salon workflow example; illustrative interface, not live product data' : slug === 'swiftupi' ? 'brand illustration' : 'concept illustration; sample interface, not live product data';
  return `<div class="px-visual px-visual-${slug}${compact ? ' px-visual-compact' : ''}" role="img" aria-label="${escape(p.name)} ${illustrationDescription}">${art}<span class="px-illustration-label">${illustrationLabel}</span></div>`;
}



const faqSection = (p, faqs) => `<section class="section px-faq"><div class="container px-faq-inner"><div><p class="eyebrow">A few useful answers</p><h2>Curious about<br> ${p.name}?</h2><p>Let’s make the next step clearer.</p><a class="text-link" href="/contact/?product=${p.slug}">Ask us a question ${arrow}</a></div><div class="px-faq-list">${faqs.map(([q,a]) => `<details><summary>${q}<span aria-hidden="true">+</span></summary><p>${a}</p></details>`).join('')}</div></div></section>`;

const moreProducts = (p) => `<section class="section px-more"><div class="container"><div class="px-section-top"><div><p class="eyebrow">More from Nexadly</p><h2>Good tools. Greater possibilities.</h2></div><a href="/products/" class="text-link">Explore all products ${arrow}</a></div><div class="px-related-grid">${lineup.filter(item => item.slug !== p.slug).map(item => `<a class="px-related-card" href="${item.login?`/products/${item.slug}/`:item.domain}">${brandMark(item.slug)}<h3>${item.name} <span>↗</span></h3><p>${item.summary}</p><span class="px-related-category">${item.category}</span></a>`).join('')}</div></div></section>`;

const ctaSection = (p, title = 'See what’s possible<br> for your business.') => `<section class="px-cta"><div class="container"><div><p class="eyebrow">Your next step starts here</p><h2>${title}</h2><p>Visit the official ${p.name} website for product plans, account access, support and policies. For custom implementation, speak to Nexadly about a separate project scope.</p></div><div class="px-cta-actions">${external(p)}<a class="button px-button-outline" href="/contact/?product=${p.slug}">${p.slug === 'chair-manage' ? 'Discuss your business setup' : 'Request a demo'} ${arrow}</a></div></div></section>`;


import {PRODUCT_ARTICLES} from './productJournal.mjs';
const searchTopics = {
  'nexa-flow': 'Nexadly WhatsApp Business API & Team Inbox',
  'lipi-now': 'Lipi Now Online Printing & Print Shop Software',
  'chair-manage': 'ChairManage Salon & Restaurant Management Software',
  'adgrowly': 'Adgrowly Google Business Profile Management',
  'callvani': 'CallVani AI Calling for Lead Qualification',
  'swiftupi': 'SwiftUPI Payment Links & Order QR Codes',
};
// Starting prices as published on each product's own website on 26 December 2026. Products without a published price are left out.
export const price={
 'nexa-flow':['Free plan. Paid plans from ₹499 a month.','https://whatsapp.nexadly.com/pricing'],
 'adgrowly':['Free plan for one location. Paid plans on the pricing page.','https://adgrowly.ca/pricing'],
 'chair-manage':['Plans from ₹199 a month.','https://chairmanage.com/pricing'],
};
// The same published prices, for search engines.
const offers={
 'nexa-flow':{'@type':'AggregateOffer',lowPrice:0,priceCurrency:'INR'},
 'adgrowly':{'@type':'AggregateOffer',lowPrice:0,priceCurrency:'USD'},
 'chair-manage':{'@type':'AggregateOffer',lowPrice:199,priceCurrency:'INR'},
};
const flowSection=p=>{const [who,before,does,after]=story[p.slug];return `<section class="section pg-flow"><div class="container"><h2>Who it is for</h2><p class="pg-who">${who}.</p><ol class="pt-flow"><li><strong>The problem</strong><p>${before}</p></li><li><strong>What it does</strong><p>${does}</p></li><li><strong>What changes</strong><p>${after}</p></li></ol></div></section>`;};
const featureBento=(p,d)=>`<section class="section pg-feats"><div class="container"><h2>What you can do with ${p.name}</h2><div class="pg-bento">${d.features.map(([symbol,title,text,items])=>`<article><i aria-hidden="true">${icon(symbol)}</i><div><h3>${title}</h3><p>${text}</p></div><ul>${items.map(x=>`<li>${x}</li>`).join('')}</ul></article>`).join('')}</div></div></section>`;
const startSteps=(p,d)=>`<section class="section pg-start"><div class="container"><div class="pg-head"><h2>How to start</h2><p>${d.workflowText}</p></div><ol>${d.workflow.map(([t,x],i)=>`<li><i aria-hidden="true">${i+1}</i><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol></div></section>`;
const useCases=(p,d)=>`<section class="section pg-uses"><div class="container"><div class="pg-head"><h2>Where it helps</h2><p>Example situations, to help you picture your own.</p></div><div class="pg-cases">${uses.filter(([s])=>s===p.slug).map(([,who,what])=>`<article><h3>${who}</h3><p>${what}</p></article>`).join('')}</div><ul class="pg-also">${d.uses.map(([t,x])=>`<li><strong>${t}</strong><span>${x}</span></li>`).join('')}</ul><p class="pg-note">${d.note}</p></div></section>`;
const priceBand=p=>{const x=price[p.slug],host=new URL(p.domain).hostname;return `<section class="section pg-price"><div class="container"><div><h2 data-product-price>${x?x[0]:'See the plans on its website.'}</h2><p>${x?`Published on ${host}, checked 26 December 2026. Tax may be added.`:`Current plans are on ${host}.`} You sign up and pay there. A custom project with Nexadly is quoted separately.</p></div><p><a class="button pg-main" href="${x?x[1]:p.domain}">${x?'See all plans':`Open ${p.name}`}</a><a class="button pg-ghost" href="${p.login}">Log in</a></p></div></section>`;};
export function renderProduct(slug) {
  const p = products.find((item) => item.slug === slug);
  if (!p) return null;
  const d = details[slug];
  return {
    title: searchTopics[slug] || p.name,
    description: d.description,
    seo: {films: filmData([slug]), offer: offers[slug]},
    body: `<div class="px-page px-page-${slug}" style="--ink-p:${p.ink};--pop:${p.pop};--vivid:${p.vivid}"><section class="px-hero"><div class="container"><nav class="px-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/products/">Products</a><span>/</span><span>${p.name}</span></nav><div class="px-hero-grid"><div class="px-hero-copy"><div class="px-product-label">${brandMark(slug)}<span>${p.name}<small>${p.category}</small></span></div><h1>${productCopy[slug]}</h1><p class="lead">${d.description}</p><div class="px-hero-actions">${external(p)}<a class="button px-button-outline" href="/contact/?product=${slug}">${slug === 'chair-manage' ? 'Discuss your business setup' : 'Request a demo'} ${arrow}</a></div>${price[slug]?`<p class="pg-from" data-product-price>${price[slug][0]}</p>`:''}<p class="px-hero-footnote"><a href="${p.login}">Already a customer? Log in</a></p></div><div class="px-hero-film"><video controls playsinline preload="none" poster="/media/films/${slug}.jpg" src="/media/films/${slug}.mp4" aria-label="${p.name} product film"><track kind="captions" srclang="en" label="English" src="${captions(slug)}" default></video></div></div></div></section>${flowSection(p)}${featureBento(p,d)}${tour(p)}${startSteps(p,d)}${useCases(p,d)}${priceBand(p)}${faqSection(p, d.faqs)}${ctaSection(p)}${PRODUCT_ARTICLES.filter(article=>article.productSlug===slug).map(article=>`<aside class="container nx-read-next"><p class="eyebrow">PRODUCT GUIDE</p><a href="/resources/${article.slug}/">${article.title} ↗</a></aside>`).join('')}${moreProducts(p)}</div>`,
  };
}
