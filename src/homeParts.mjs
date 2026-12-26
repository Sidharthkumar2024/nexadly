import {lineup,details} from './products.mjs';
import {mark} from './tours.mjs';

// Before the product, what it does, and what changes. Written as plain situations, not customer quotes.
const story={
 'nexa-flow':['Teams that sell or support on WhatsApp','Chats sit on one phone. Nobody knows who replied, and the same questions come in all day.','Puts every chat in one team inbox. A chatbot answers the common questions and campaigns go to people who agreed.','Each chat has an owner, and customers wait less.'],
 'adgrowly':['Businesses with one or many locations on Google','Opening hours are old, reviews have no reply and nobody has posted for months.','Shows all your Google Business Profiles in one place, with posts, photos and reviews to reply to.','People who search nearby see a business that looks open and cared for.'],
 'chair-manage':['Restaurants, salons, spas, gyms and cleaning companies','Bookings are in a diary, bills are in a drawer and staff timings are in a chat.','Keeps bookings or tables, billing, stock and staff in one system set up for your kind of business.','The counter and the owner see the same day.'],
 'callvani':['Sales and support teams that work by phone','Calls are missed during busy hours, and new leads wait until tomorrow.','An AI call assistant answers or calls, asks your questions, books a time and writes the notes.','Your team starts with the details instead of a missed call.'],
 'swiftupi':['Businesses that collect by UPI','Money arrives, but matching it to the right order takes a screenshot and a phone call.','Makes a payment link or QR for each order and keeps the payment record beside it.','You can see which order was paid.'],
 'khata-likho':['Shops and businesses of every kind','Sales, credit and payments are spread across notebooks and memory.','Gives you a digital khata to write down sales, credit and payments.','You know who has paid and who still owes you.'],
 'lipi-now':['People who need a print, and the shops that print','Customers queue with pen drives, and files arrive on the owner’s personal chat.','Customers send a file from their phone. The shop sees the order, prints it and marks it ready.','The customer comes in to collect, not to wait.'],
};
export const productTabs=()=>`<section class="pt section" data-stop="What each does" id="products"><div class="container"><div class="pt-head"><h2>What each product does</h2><p>Pick a product. You will see the problem, what the product does about it and what changes.</p></div>
<div data-tabs><div class="pt-tabs" role="tablist" aria-label="Products">${lineup.map((p,i)=>`<button type="button" role="tab" id="tab-${p.slug}" aria-controls="product-${p.slug}" aria-selected="${!i}"${i?' tabindex="-1"':''} style="--vivid:${p.vivid}">${mark(p.slug)}<span>${p.name}</span></button>`).join('')}</div>
${lineup.map((p,i)=>{const [who,before,does,after]=story[p.slug];const feats=p.feats||details[p.slug].features.slice(0,6).map(([,t,d])=>[t,d]);return `<article class="pt-panel" role="tabpanel" id="product-${p.slug}" aria-labelledby="tab-${p.slug}"${i?' hidden':''} style="--vivid:${p.vivid};--ink-p:${p.ink}">
<header><div><h3>${p.line}</h3><p>For: ${who}</p></div><p class="pt-links"><a class="button pt-main" href="${p.domain}">Open ${p.name}</a>${p.login?`<a class="button pt-ghost" href="${p.login}" aria-label="Log in to ${p.name}">Log in</a>`:''}</p></header>
<ol class="pt-flow"><li><strong>The problem</strong><p>${before}</p></li><li><strong>What it does</strong><p>${does}</p></li><li><strong>What changes</strong><p>${after}</p></li></ol>
<div class="pt-more"><ul>${feats.map(([t,d])=>`<li><strong>${t}</strong><span>${d}</span></li>`).join('')}</ul>${p.login?`<div class="pt-shot"><img src="/media/films/${p.slug}.jpg" width="640" height="360" alt="${p.name} on screen" loading="lazy"><a class="pt-all" href="/products/${p.slug}/" aria-label="${p.name}: all features and questions">All features and questions</a></div>`:''}</div></article>`}).join('')}</div></div></section>`;

// Choose a kind of project, then walk through its four steps.
const kinds=['Website or store','Mobile or web app','AI and automation'];
const stages=[
 ['Tell us the problem','A short call or email about your customers, your current tools and your deadline.','You get: a clear next step',[
  ['What we ask you',['Who should the site bring in?','Which pages or products matter most?','What do you have already: domain, photos, text?']],
  ['What we ask you',['Who will use the app, and for which one task?','Does it need logins, payments or maps?','Which systems should it talk to?']],
  ['What we ask you',['Which task repeats every day?','Where does the information live now?','When must a person take over?']]]],
 ['Agree it in writing','The proposal lists the scope, the milestones, the price and who does what.','You get: one written scope',[
  ['In your proposal',['Page list and languages','Who writes and approves the text','Hosting, domain and app costs shown separately']],
  ['In your proposal',['Screens and user roles for the first version','Android, iOS or web','App store accounts in your name']],
  ['In your proposal',['Each workflow, from trigger to result','What the AI may answer and what it may not','Usage costs shown separately']]]],
 ['See it as we build','We share working versions along the way, so changes happen early.','You get: regular previews',[
  ['What you will see',['A private link to the home page first','Then product or service pages on phone and computer','Forms tested with your own email']],
  ['What you will see',['Clickable screens before any code','A test version on your own phone','A list of open points we both use']],
  ['What you will see',['A trial with sample messages or calls','Wrong answers found and corrected','The handover to your team tested']]]],
 ['Launch and hand over','We put it live, train your team and agree how support will work.','You get: access, training and notes',[
  ['On launch day',['Domain connected and old links redirected','Search Console and analytics in your account','A short session on editing pages']],
  ['On launch day',['Release sent to the app stores','Error reports switched on','Code and accounts handed to you']],
  ['On launch day',['Started with a small group first','A person can stop it at any time','Logs your team can read']]]],
];
export const projectSteps=()=>`<section class="ps section" data-stop="How it goes"><div class="container" data-project>
<div class="ps-head"><h2>How a project goes</h2><div><p id="ps-kind">What do you want to build?</p><div class="ps-kinds" role="group" aria-labelledby="ps-kind">${kinds.map((k,i)=>`<button type="button" data-kind="${i}" aria-pressed="${!i}">${k}</button>`).join('')}</div></div></div>
<div class="ps-track"><i class="ps-line" aria-hidden="true"><b></b></i><div role="tablist" aria-label="Project steps">${stages.map(([t],i)=>`<button type="button" role="tab" id="ps-tab-${i}" aria-controls="ps-step-${i}" aria-selected="${!i}"${i?' tabindex="-1"':''}><i aria-hidden="true">${i+1}</i><span>${t}</span></button>`).join('')}</div></div>
${stages.map(([t,d,g,lists],i)=>`<div class="ps-panel" role="tabpanel" id="ps-step-${i}" aria-labelledby="ps-tab-${i}"${i?' hidden':''}><div class="ps-copy"><h3>${t}</h3><p>${d}</p><p class="ps-get">${g}</p></div>${lists.map(([h,items],k)=>`<div class="ps-card" data-for="${k}"${k?' hidden':''}><strong>${h}</strong><ul>${items.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>`).join('')}
<div class="ps-nav"><button type="button" class="button button-outline" data-move="-1" disabled>Back</button><button type="button" class="button button-dark" data-move="1">Next step</button><a class="button button-dark" href="/contact/" data-end hidden>Start your project</a></div></div></section>`;

// Real customer words only. Add an entry after the customer has agreed to be quoted:
// {quote:'', name:'', role:'', business:'', product:'nexa-flow'}
export const testimonials=[];
const quotes=()=>testimonials.length?`<section class="qt section"><div class="container"><h2>What customers say</h2><div class="qt-row" tabindex="0" role="group" aria-label="Customer quotes">${testimonials.map(t=>`<figure class="qt-card"><blockquote>${t.quote}</blockquote><figcaption>${mark(t.product)}<span><strong>${t.name}</strong><small>${t.role}, ${t.business}</small></span></figcaption></figure>`).join('')}</div></div></section>`:'';

// Example situations, labelled as examples. They are not customer reviews.
const uses=[
 ['nexa-flow','A clothing store','Answers “Do you have this in large?” from one inbox, with the photo and price ready.'],
 ['adgrowly','A dental clinic with two branches','Updates holiday hours once and checks both Google profiles in the same screen.'],
 ['chair-manage','A family restaurant','Takes a table order on the floor and prints the bill at the counter.'],
 ['callvani','A property dealer','Calls each new lead back, asks budget and area, and books the site visit.'],
 ['swiftupi','A home bakery','Sends a payment link for each cake and packs only the orders that are paid.'],
 ['khata-likho','A grocery shop','Writes down credit for regular families and sees the total due at month end.'],
 ['lipi-now','A college student','Uploads the assignment from the hostel and collects it before class.'],
 ['nexa-flow','A coaching centre','Lets a chatbot share fees and timings, then passes admissions to a counsellor.'],
 ['adgrowly','A car service garage','Replies to every review and posts a photo of the week’s work.'],
 ['chair-manage','A salon with six stylists','Shows each stylist’s bookings for the day, so nobody is booked twice.'],
 ['callvani','A diagnostic lab','Answers timing and report questions while the front desk helps people in the room.'],
 ['swiftupi','A tuition teacher','Shares one QR for each student’s fee and checks who has paid.'],
 ['khata-likho','A hardware wholesaler','Records part payments from dealers without carrying three notebooks.'],
 ['lipi-now','A print shop near a court','Receives files before the client arrives and prices them by page.'],
 ['nexa-flow','A travel agency','Sends the itinerary to travellers who agreed, and keeps their replies together.'],
 ['adgrowly','A chain of cafes','Plans posts for every branch and sees which profile needs photos.'],
 ['chair-manage','A gym','Checks memberships that end this week and the trainer for each slot.'],
 ['callvani','A furniture showroom','Reminds customers about delivery time and notes any change.'],
 ['swiftupi','An online saree seller','Matches each UPI payment to its order before dispatch.'],
 ['khata-likho','A dairy','Adds each home’s daily litres and payments in the same khata.'],
 ['lipi-now','A small office','Sends contracts to the nearby shop and asks for two sets, stapled.'],
];
const useCard=([slug,who,what])=>`<li style="--vivid:${lineup.find(p=>p.slug===slug).vivid}">${mark(slug)}<strong>${who}</strong><p>${what}</p></li>`;
const useRow=(list,back)=>`<div class="us-row${back?' us-back':''}"><div><ul>${list.map(useCard).join('')}</ul><ul aria-hidden="true">${list.map(useCard).join('')}</ul></div></div>`;
export const stories=()=>`${quotes()}<section class="us section" data-stop="Examples"><div class="container us-head"><h2>21 ways to use them</h2><p>Example situations, to help you picture your own. Rest the pointer on a row to stop it.</p></div>${useRow(uses.slice(0,11))}${useRow(uses.slice(11),1)}</section>`;

// Company facts supplied by the owner. Client names go in only when the owner sends them.
export const companyFacts=()=>`<section class="cf section" data-stop="The company"><div class="container"><h2>Nexadly is short for Next Generation Advertisement Group.</h2><p class="cf-lead">A team of 15 in India makes the software, websites and campaigns, and most of our client work is for businesses outside India.</p>
<dl><div><dt>people in the team</dt><dd data-count="15">15</dd></div><div><dt>clients we have worked with</dt><dd data-count="100" data-plus>100+</dd></div><div><dt>products of our own</dt><dd data-count="7">7</dd></div><div class="cf-world"><dt>Based in New Delhi</dt><dd>Most client work is outside India</dd></div></dl></div></section>`;
