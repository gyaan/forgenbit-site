import { useCases, offers } from './use-cases.mjs';
import { demos as automations } from './demos.mjs';
import { landingPages } from './landing-pages.mjs';
import { blogPages } from './blog.mjs';

export const EMAIL = 'hello@forgenbit.com';

// Social accounts, shown in the footer and on the contact page. Add only confirmed addresses.
export const social = [
  ['LinkedIn', 'https://www.linkedin.com/company/forgenbit/', '<path d="M5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3.3 9h3.4v11.5H3.3zM9 9h3.2v1.6c.6-1.1 1.8-1.9 3.6-1.9 3.4 0 4.7 2 4.7 5.300v6.500h-3.400v-6c0-1.700-.5-2.700-1.900-2.700-1.800 0-2.700 1.200-2.700 3v5.700H9z" fill="currentColor"/>'],
  ['Instagram', 'https://www.instagram.com/forgenbit/', '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.200"/></g><circle cx="17.200" cy="6.800" r="1.300" fill="currentColor"/>'],
  ['Facebook', 'https://www.facebook.com/forgenbit', '<path d="M13.6 21.500v-8.200h2.800l.5-3.300h-3.300V7.900c0-1 .4-1.700 1.800-1.700H17V3.300c-.4-.1-1.300-.2-2.300-.2-2.600 0-4.300 1.500-4.300 4.300V10H7.500v3.300h2.900v8.200z" fill="currentColor"/>'],
  ['X', 'https://x.com/forgenbit', '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="currentColor"/>'],
];
export const socialLinks = `<ul class="social" aria-label="Social media">${social.map(([name, url, icon]) => `<li><a href="${url}" rel="me noopener"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>${name}</a></li>`).join('')}</ul>`;

const money = (inr, usd) => `<span class="inr">${inr}</span><span class="usd">${usd}</span>`;
const first = (inr, usd) => `${money(inr, usd)} for our first five customers`;
const launchOffer = '<b>Our first five customers pay half the set-up price.</b> In return, we measure the result with you and may publish it. We use your name only if you agree in writing.';
const ticks = a => `<ul class="ticks">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const faq = a => `<div class="faq">${a.map(([q, t]) => `<details><summary>${q}</summary><p>${t}</p></details>`).join('')}</div>`;
const curSwitch = `<div class="cur" role="group" aria-label="Currency"><button type="button" data-c="inr" aria-pressed="true">₹ India</button><button type="button" data-c="usd" aria-pressed="false">$ Overseas</button></div>`;
const close = (h, p, about = 'scan', label = 'Book a free Quick-Scan') => `<section class="band dark close"><div class="wrap"><div><h2>${h}</h2><p class="lead">${p}</p></div><div class="go"><a class="btn" href="/contact/?about=${about}">${label}</a></div></div></section>`;

/* ---------- sample work ---------- */
const desk = `<figure>
<div class="desk">
  <div class="bar"><b>Quotation agent</b><span class="state">Waiting for your approval</span></div>
  <div class="body">
    <div class="sheet">
      <p><b>Quotation: 40 office chairs, delivered to Pune</b></p>
      <p>Dear Ms Mehta,</p>
      <p>Thank you for your enquiry. We can supply 40 mesh-back office chairs at <mark>₹4,250 each</mark>, a total of ₹1,70,000 plus GST.</p>
      <p>Delivery takes <mark>7 working days</mark> from your order. Payment is due within 30 days of the invoice.</p>
      <p>Freight to Pune: <mark>to be confirmed</mark></p>
    </div>
    <ul class="notes">
      <li><b>Price checked</b>From your current price list, for 25 chairs or more.</li>
      <li><b>Terms matched</b>Same payment terms as this customer's last order.</li>
      <li class="ask"><b>Please confirm</b>Pune isn't on the freight rate card. What should we charge?</li>
    </ul>
  </div>
  <div class="foot" aria-hidden="true"><span>Approve and send</span><span>Send back with a note</span></div>
</div>
<figcaption class="under">Sample with a made-up customer. The agent drafts, shows its sources and asks. You decide.</figcaption>
</figure>`;

const monthly = `<figure><div class="panel"><header>Your firm this month <span>CA AI Office update</span></header><div class="in"><ul class="track">
<li><span>Tip for staff: writing clear client letters with AI</span><b>Sent</b></li>
<li><span>Built for you: fee reminder list from the billing sheet</span><b>Live</b></li>
<li><span>Templates updated for the new Income Tax Act</span><b>Done</b></li>
<li><span>Staff question: can client PAN details go into the AI tool?</span><b>Answered</b></li>
<li><span>Next month's hour of automation</span><b class="w">You choose</b></li>
</ul></div></div><figcaption>Sample monthly update for a made-up firm.</figcaption></figure>`;

const chat = `<figure><div class="panel"><header>WhatsApp assistant <span>Coaching institute</span></header><div class="in chat">
<p>Hi, is there a weekend batch for class 11 physics?</p>
<p class="us">Yes. Saturday and Sunday, 10 am to 12 noon, starting 9 January. Would you like a free demo class first?</p>
<p>Yes please. Also can I pay the fees in 3 parts?</p>
<p class="us">I've noted you down for a demo on Saturday at 10 am. For the fee plan, I'm asking our office to message you here.</p>
<p class="sys">Handed to the office: fee instalments need a person's approval</p>
</div></div><figcaption>Sample conversation. The assistant answers what it knows and passes on what it shouldn't decide.</figcaption></figure>`;

const report = `<figure><div class="panel"><header>Monday summary <span>Sent to the owner at 8:30 am</span></header><div class="in">
<div class="kpis"><div><b>42</b><span>new leads</span></div><div><b>₹3.1 lakh</b><span>collected</span></div><div><b>₹86,000</b><span>overdue</span></div></div>
<div class="bars" role="img" aria-label="Leads by source: website 18, IndiaMART 14, referrals 10">
<div><span>Website</span><i style="width:100%"></i><span>18</span></div><div><span>IndiaMART</span><i style="width:78%"></i><span>14</span></div><div><span>Referrals</span><i style="width:56%"></i><span>10</span></div></div>
<p class="say">Two invoices make up most of the overdue amount. Both are more than 30 days late, so they may need a call from you this week.</p>
</div></div><figcaption>Sample report with made-up figures.</figcaption></figure>`;

const leads = `<figure><div class="panel"><header>Lead log <span>Property agency</span></header><div class="in"><ul class="track">
<li><span>11:02 Enquiry arrives from IndiaMART</span><b>Logged</b></li>
<li><span>11:03 First reply with two matching flats</span><b>Sent</b></li>
<li><span>Next day: follow-up, no answer yet</span><b>Sent</b></li>
<li><span>Day 3: asks for a site visit on Sunday</span><b>Booked</b></li>
<li><span>Asks for a lower price</span><b class="w">With sales team</b></li>
</ul></div></div><figcaption>Sample log. Every step is recorded in your own sheet or CRM.</figcaption></figure>`;

const onboard = `<figure><div class="panel"><header>New client checklist <span>Consulting firm</span></header><div class="in"><ul class="track">
<li><span>Intake form</span><b>Complete</b></li><li><span>PAN and address proof</span><b>Received</b></li><li><span>GST certificate</span><b class="w">Still missing</b></li><li><span>Welcome letter</span><b class="w">Waits for signature</b></li>
</ul></div></div><figcaption>Sample checklist for a new client.</figcaption></figure>`;

const agent = `<figure><div class="panel"><header>Staff assistant <span>Internal questions</span></header><div class="in chat" style="background:#fff">
<p class="us">A customer wants to return a chair after 20 days. Is that allowed?</p>
<p style="background:var(--tint)">Not under the standard policy, which allows 14 days. Page 3 says a manager can make an exception for a fault. Is the chair faulty?</p>
<p class="sys">Source: Returns policy, page 3. The exception goes to a manager to approve.</p>
</div></div><figcaption>Sample exchange with a made-up policy.</figcaption></figure>`;

/* ---------- services ---------- */
const services = [
  { id: 'whatsapp', name: 'WhatsApp AI Assistant', short: 'Answers questions and captures leads on WhatsApp, then hands tricky chats to a person.', inr: '₹12,999', usd: '$399', scope: '1 WhatsApp number, up to 20 FAQs, 1 revision', time: 'Live in 5 days',
    long: 'Your customers already message you on WhatsApp. The assistant replies from your own FAQs and price list at any hour, notes down who is interested, and passes anything sensitive to your team with the full conversation.',
    list: ['Built on the official WhatsApp Business API', 'Answers up to 20 of your real customer questions', 'Calendar or CRM links can be quoted as an extra', 'Suits coaching, real estate, D2C and local services'], more: ['/whatsapp-ai-assistant/', 'See the full cost, including WhatsApp’s own fees'], fig: chat },
  { id: 'leads', name: 'Lead Follow&#8209;up Automation', short: 'Collects enquiries from one source, replies within minutes and follows up twice.', inr: '₹9,999', usd: '$249', scope: '1 lead source into a Google Sheet or your existing Zoho CRM or HubSpot, instant reply, 2 follow-ups, 1 revision', time: 'Agreed before you pay',
    long: 'Pick the place most of your enquiries come from: your website form, ads, IndiaMART or JustDial. Each one lands in a Google Sheet, or in the Zoho CRM or HubSpot you already use, gets a quick first reply and up to two polite follow-ups, and goes to a person when it needs one.',
    list: ['Every lead from that source in one place', 'First reply in minutes, day or night', 'Follow-ups stop as soon as someone answers', 'CRM set-up, custom fields, data clean-up and moving data are quoted separately', 'Suits real estate, education and B2B sellers'], fig: leads },
  { id: 'onboarding', name: 'Client Onboarding Automation', short: 'An intake form, a document checklist and a welcome letter, sent and tracked for you.', inr: '₹9,999', usd: '$249', scope: '1 intake form, 1 checklist, 1 welcome letter, 1 revision', time: 'Agreed before you pay',
    long: 'A new client should not mean a week of emails. The automation sends the intake form, lists the documents you need, prepares the welcome letter and shows you in a sheet what is still missing.',
    list: ['One sheet shows where each client stands', 'Welcome letter based on your own template', 'Files saved in your own Drive or folder', 'Suits professional firms and agencies'], fig: onboard },
  { id: 'reports', name: 'Reports on Autopilot', short: 'Turns one data source into a daily or weekly report with a short written summary.', inr: '₹7,999', usd: '$199', scope: '1 report from 1 data source, 1 revision', time: 'Agreed before you pay',
    long: 'The report you mean to make every Monday, made every Monday. It reads one source, such as your sales sheet, and says in two sentences what needs your attention.',
    list: ['Delivered on WhatsApp or email', 'The same definitions every time, agreed with you', 'Links back to the source figures', 'More sources can be quoted as an extra'], fig: report },
  { id: 'agent', name: 'Custom AI Agent', short: 'A purpose-built agent for one internal job, such as support triage or staff questions.', inr: 'From ₹24,999', usd: 'From $999', scope: 'A scope written with you and quoted before work starts', time: 'Agreed in the quote',
    long: 'When the job needs judgement across several steps, we build an agent for it. It works from your documents, follows limits you set and logs what it did, so you can check it like you would a new colleague.',
    list: ['Success measures agreed before we build', 'Clear rules on what needs approval', 'Training for the people who will use it', 'First month of the Care plan is free', 'Quotation replies, payment reminders and supplier bills come as ready-made agents at a lower fixed price'], more: ['/pricing/#starters', 'See the ready-made agent price'], fig: agent },
];

const phases = [
  ['Find', 'We map the process as it really happens, collect examples and agree how success will be measured.', 'Process map and written measures'],
  ['Outline', 'We design the agent: which tools it uses, what it may do alone, and where it must stop and ask.', 'Solution design for your approval'],
  ['Realise', 'We build it in a test environment, away from live customers and live data.', 'Working system and a set of test cases'],
  ['Guard', 'We test it on your real examples (at least 30 for quoted projects), plus awkward cases and attempts to trick it. You test it too.', 'Test report and your sign-off'],
  ['Evolve', 'It starts in draft mode, with a person approving each action. On a Care plan, we then monitor it, fix it and make small changes.', 'A working system, with care if you want it'],
];

const sections = [['80C', '123', 'Deduction for investments and payments'], ['80D', '126', 'Health insurance premiums'], ['139', '263', 'Return of income'], ['142', '268', 'Inquiry before assessment'], ['143', '270', 'Processing of return and assessment'], ['154', '287', 'Rectification of mistake'], ['44AB', '63', 'Tax audit'], ['44AD', '58', 'Presumptive taxation']];

/* ---------- use cases ---------- */
const forCompanies = useCases.filter(u => u.audience === 'company');
const forPeople = useCases.filter(u => u.audience === 'person');
const newest = new Date(useCases.map(u => u.added).sort().at(-1)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const useCase = u => {
  const o = offers[u.offer];
  return `<article class="uc" id="${u.id}">
  <div><p class="who">${u.who}</p><h3>${u.title}</h3></div>
  <div class="what"><p>${u.problem}${u.source ? ` <a class="src" href="${u.source[1]}" rel="noopener">Source: ${u.source[0]}</a>` : ''}</p>
  <p><b>What we can build</b>${u.build}</p><p><b>What stays with you</b>${u.person}</p>
  ${o ? `<p class="fit"><a href="${o.href}">${o.name}</a> <span>${money(o.inr, o.usd)}</span></p>` : `<details><summary>Try it yourself first</summary><p>Paste this into the AI assistant you already use:</p><blockquote>${u.prompt}</blockquote></details>`}</div>
</article>`;
};

/* ---------- portfolio ---------- */
// Demos and samples we made ourselves. `href` is optional: leave it out when the demo is shown on calls only.
const demos = [
  { id: 'site-update', who: 'Interior designers and contractors', name: 'Site Update Writer', img: 'site-update.webp', w: 1400, h: 910,
    alt: 'A supervisor’s Hindi site note on the left, the English message to the client in the middle and private checks for the designer on the right.',
    text: 'A supervisor’s spoken note, in Hindi or English, becomes a message for the client. Every extra goes into a record with its cost, who agreed to it and the words they used.',
    list: ['Keeps internal matters, such as payment disputes, out of the client’s message', 'Asks before quoting a price the client has not approved', 'The designer approves every message'], href: '/demos/site-update/', cta: 'Try the demo',
    note: 'The ₹7,999 ($199) starter covers the daily client message for one site. The record of extras is quoted separately.' },
  { id: 'lead-follow-up', who: 'Small businesses that get enquiries online', name: 'Lead Follow-up', img: 'lead-follow-up.webp', w: 1400, h: 972,
    alt: 'A website enquiry form on the left, the instant reply to the customer in the middle and a list of what happened on the right.',
    text: 'A website enquiry is saved, gets a reply straight away and up to two follow-ups, which stop when the person answers.',
    list: ['One record per person, even if they ask twice', 'If the CRM is offline, the team gets the enquiry by email', 'Someone who replies STOP gets no more messages'], href: '/demos/lead-follow-up/', cta: 'Try the demo',
    note: 'The page acts out the steps and sends no email. The ₹9,999 ($249) starter saves leads in a Google Sheet, or in the Zoho CRM or HubSpot you already use, with its standard fields. CRM set-up, custom fields, data clean-up and moving data are quoted separately.' },
  { id: 'client-report', who: 'Accounting firms and their clients', name: 'Monthly client report', img: 'client-report.webp', w: 1588, h: 1050, kind: 'Sample report',
    alt: 'Page one of a sample monthly report: sales and profit are up, cash is down, with a short explanation of each.',
    text: 'A client’s trial balance becomes a two-page report the business owner can understand: what changed, where the cash went, who owes money and what to ask next.',
    list: ['Carries the accounting firm’s own logo', 'Every figure is calculated from the trial balance and closing stock', 'A CA would check each report before it goes out'], href: '/assets/portfolio/sample-client-report.pdf', cta: 'Open the sample (PDF)',
    note: 'This shows the finished report. It is not a tool you can sign up for yet.' },
  { id: 'notice-reply', who: 'CA firms', name: 'Notice Reply Drafter', img: 'notice-reply.webp', w: 1400, h: 1030,
    alt: 'A sample tax notice on the left, the drafted reply in the middle and open questions for the partner on the right.',
    text: 'It reads a tax notice and the client’s papers, then drafts a reply. Each figure links back to the paper it came from, and open questions are listed for the partner.',
    list: ['Checks that each amount and date appears in the client’s file', 'Marks gaps instead of guessing', 'A partner reviews and signs every reply'], href: '/contact/?about=ca', cta: 'See it on a call',
    note: 'The sample draft has not been reviewed by a CA. It shows how the tool works and is not tax advice.' },
];
// Real client projects, added only with the client's written permission: { client, problem, built, result, quote }.
const caseStudies = [];

/* ---------- automation demos ---------- */
const stepKind = { AI: ' class="ai"', 'A person': ' class="you"' };
const automation = (d, i) => `<article class="auto" id="${d.id}">
<div class="split"><div><p class="who">${d.who}</p><h2>${d.title}</h2>
<figure><a href="/assets/demos/${d.id}.webp"><img src="/assets/demos/${d.id}.webp" width="${d.w}" height="${d.h}" alt="The workflow behind “${d.short}”, drawn as connected steps."${i ? ' loading="lazy"' : ''}></a><figcaption>The full workflow, built in n8n. Open it for a closer look.</figcaption></figure></div>
<div class="what"><p><b>The everyday problem</b> ${d.problem}</p><p><b>What the automation does</b> ${d.build}</p><p><b>What a person still decides</b> ${d.person}</p>${d.href ? `<div class="go" style="margin-top:8px"><a class="btn" href="${d.href}">Try this demo</a></div>` : ''}</div></div>
<ol class="flow" aria-label="The steps of “${d.short}”">${d.steps.map(([t, by]) => `<li${stepKind[by] ?? ''}><b>${t}</b> <span>${by}</span></li>`).join('')}</ol>
</article>`;

/* ---------- pages ---------- */
export const pages = [
{ path: '/', title: 'Forgenbit: AI agents and automation for small businesses',
  desc: 'Forgenbit designs, builds and runs AI agents for CA firms and small businesses in India and overseas. Fixed prices, tested on your real work, with your people in control.',
  body: `
<section class="band dark hero"><div class="wrap">
  <div><h1>Forge your AI workforce</h1>
  <p class="lead">Forgenbit designs, builds and runs AI agents that take drafting, follow-ups and reporting off your team. Your people check the work and make the decisions.</p>
  <div class="go"><a class="btn" href="/contact/?about=scan">Book a free Quick-Scan</a><a class="btn line" href="/services/">See our services</a></div></div>
  ${desk}
</div></section>

<section class="band tint" style="padding-block:clamp(36px,4vw,56px)"><div class="wrap"><ul class="facts">
  <li><b>Fixed price in writing</b>You know the cost and the scope before any work starts.</li>
  <li><b>Tested on your real work</b>We try it on your own examples before anything goes live.</li>
  <li><b>A person approves</b>Agents don't pay, delete or message customers without your say.</li>
  <li><b>Yours to keep</b>Automations run on your accounts and are documented, so there is no lock-in.</li>
</ul></div></section>

<section class="band"><div class="wrap split">
  <div><h2>Start with one small job, from <span class="nb">${money('₹7,999', '$199')}</span></h2><p class="lead">Each starter is one small job with a fixed price and written limits. If you need more, we quote it before any work starts.</p><p style="margin-top:18px">${launchOffer}</p><p style="margin-top:22px"><a class="more" href="/pricing/">See all prices</a></p></div>
  <ul class="index">${services.map(s => `<li><a href="/services/#${s.id}"><h3>${s.name}</h3><p>${s.short} <b class="scope">${s.scope}.</b></p><span class="cost">${money(s.inr, s.usd)}</span></a></li>`).join('')}</ul>
</div></section>

<section class="band tint"><div class="wrap split">
  <div><h2>Where AI can take work off you</h2><p class="lead">Real problems for companies and for individuals, with what we can build for each. We keep adding to the list.</p><p style="margin-top:22px"><a class="more" href="/use-cases/">See all ${useCases.length} use cases</a></p><p style="margin-top:14px">Made for one trade: <a href="/interior-designers/">interior designers</a>, <a href="/distributors/">distributors</a> and <a href="/ca-firms/">CA firms</a>.</p></div>
  <ul class="index uclinks">${[...forCompanies.slice(0, 3), ...forPeople.slice(0, 3)].map(u => `<li><a href="/use-cases/#${u.id}"><h3>${u.title}</h3><p>${u.who}</p></a></li>`).join('')}</ul>
</div></section>

<section class="band dark"><div class="wrap split">
  <div><h2>CA AI Office: your firm's AI, set up and run for you</h2>
  <p class="lead">There are plenty of AI tools for CA firms. The hard part is choosing them, setting them up and getting staff to use them well. We do that for firms with 2 to 20 staff, and keep building every month.</p>
  <div class="go"><a class="btn" href="/ca-firms/">See CA AI Office</a></div></div>
  <dl class="defs">
    <div><dt>Setup and staff training</dt><dd>Your AI tools set up in about a week, with an hour of hands-on training and written rules for client data.</dd></div>
    <div><dt>An hour of custom automation every month</dt><dd>You choose a repetitive job. We build the automation and connect it to the tools you use.</dd></div>
    <div><dt>Monthly tips and updates</dt><dd>Short, practical tips for your staff, and templates kept current as the law and the tools change.</dd></div>
    <div><dt>Ongoing support</dt><dd>Someone to ask when a tool misbehaves or a new one looks tempting.</dd></div>
  </dl>
</div></section>

<section class="band"><div class="wrap">
  <h2>What the work looks like</h2><p class="lead">Two samples of what lands with your customers and on your desk.</p>
  <div class="split even" style="margin-top:44px;align-items:start">${chat}${report}</div>
  <p style="margin-top:36px"><a class="more" href="/portfolio/">Try a working demo in our portfolio</a><br><a class="more" href="/demos/">See ten everyday jobs, automated</a></p>
</div></section>

<section class="band tint"><div class="wrap">
  <h2>From first call to a working agent</h2>
  <ol class="path">
    <li><span class="when">2 days, free</span><h3>Quick-Scan</h3><p>A 20-minute call, then three written ideas for your business.</p></li>
    <li><span class="when">Optional, ${money('₹2,999', '$99')}</span><h3>AI Plan</h3><p>A 45-minute call and a two-page plan of your top five ideas. The price comes off your first starter.</p></li>
    <li><span class="when">Starters from 3 days</span><h3>Build and test</h3><p>One small job at a fixed price, tested on your own examples.</p></li>
    <li><span class="when">Every month</span><h3>Run and improve</h3><p>We monitor it, fix it and make small changes, for ${money('₹1,499', '$49')} a month. The first month is free.</p></li>
  </ol>
  <p style="margin-top:36px"><a class="more" href="/how-we-work/">How we build, test and protect your data</a></p>
</div></section>

<section class="band"><div class="wrap split">
  <h2>You work with the founder, directly</h2>
  <div><p class="lead" style="margin-top:0">Forgenbit is founder-led. The person on your first call is the person responsible for your project. We run our own research, drafting and reporting on AI agents too, with a person approving what goes out, so we use the same approach we recommend.</p>
  <p style="margin-top:22px"><a class="more" href="/about/">About Forgenbit</a></p></div>
</div></section>
${close('Bring us one job your team is tired of doing', 'We will tell you whether AI is a good fit, what it would cost and what to try first. If it isn’t a fit, we will say so.')}` },

{ path: '/services/', crumb: 'Services', title: 'AI automation services at fixed prices | Forgenbit', desc: 'WhatsApp assistants, lead follow-up, client onboarding, automatic reports and custom AI agents, with fixed prices and clear timelines.',
  body: `
<section class="band dark phead"><div class="wrap"><h1>Services built around one job at a time</h1><p class="lead">Each service takes on one repetitive job, works with tools you already use and shows its price and limits before we talk.</p>${curSwitch}</div></section>
<div class="svcs" style="padding:0 max(5vw,20px)"><div class="wrap">
${services.map(s => `<section class="svc split even" id="${s.id}"><div><h2>${s.name}</h2><p class="d">${s.long}</p>${ticks(s.list)}${s.more ? `<p style="margin-top:20px"><a class="more" href="${s.more[0]}">${s.more[1]}</a></p>` : ''}<div class="terms"><div>Price<b>${money(s.inr, s.usd)}</b></div><div>Delivery<b>${s.time}</b></div><div class="lim">What the price covers<b>${s.scope}</b></div></div></div>${s.fig}</section>`).join('\n')}
</div></div>
<section class="band tint"><div class="wrap"><h2>Support around the build</h2><div class="cols">
  <div><h3>AI Plan</h3><p>A 45-minute call and a two-page plan of your top five automation ideas, with rough savings. ${money('₹2,999', '$99')}, and the price comes off any starter.</p></div>
  <div><h3>Care plan</h3><p>Monitoring, fixes and up to 30 minutes of small changes a month. ${money('₹1,499', '$49')} a month for each automation or assistant. The first month is free.</p></div>
  <div><h3>AI Workshop</h3><p>A two-hour online session for up to 15 staff on using ChatGPT and Claude at work, including what is safe to share. ${money('₹14,999', '$399')}.</p></div>
</div></div></section>
${close('Not sure which one you need?', 'A Quick-Scan is a free 20-minute call. You get three written ideas within two days.')}` },

{ path: '/use-cases/', crumb: 'Use cases', title: 'AI use cases for companies and individuals | Forgenbit', desc: 'Everyday problems AI can help with, from late invoices and machine breakdowns to rejected insurance claims and job searches, and what Forgenbit can build for each.',
  body: `
<section class="band dark phead"><div class="wrap"><h1>Problems AI can take off your hands</h1><p class="lead">Each one starts with a real problem and says what we can build, and what a person still decides. These are ideas we can build for you. We are a new company, so they are not past client projects.</p>
<div class="go"><a class="btn" href="#companies">For companies</a><a class="btn line" href="#individuals">For individuals</a></div>
<p class="note" style="margin-top:24px">${useCases.length} use cases. Last added on ${newest}.</p></div></section>
<section class="band" id="companies"><div class="wrap"><div class="uchead"><div><h2>For companies</h2><p class="lead">Each links to the service it falls under. The price shown is for a small first version with written limits. Anything bigger is quoted first.</p></div>${curSwitch}</div>
${forCompanies.map(useCase).join('\n')}
</div></section>
<section class="band tint" id="individuals"><div class="wrap"><h2>For individuals</h2><p class="lead">Each comes with something to try yourself, free. If you would like it set up for you, a personal set-up is one session of up to two hours for ${money('₹4,999', '$149')}, with no monthly plan. If your idea needs more, we will tell you the price before any work starts.</p>
<p class="note" style="margin-top:14px">Remove names, account numbers and ID numbers before you paste a document into an AI tool.</p>
${forPeople.map(useCase).join('\n')}
<div class="go"><a class="btn" href="/contact/?about=personal">Ask about a personal set-up</a></div>
</div></section>
${close('Is your problem missing from the list?', 'Tell us what takes up your time. We will say whether AI can help, and it may become the next use case here.', 'unsure', 'Tell us the problem')}` },

{ path: '/portfolio/', crumb: 'Portfolio', title: 'AI automation demos and samples | Forgenbit', desc: 'Demos and samples of the AI tools Forgenbit builds: a site update writer for interior designers, lead follow-up for small businesses, a tax notice reply drafter for CA firms and a monthly client report.',
  body: `
<section class="band dark phead"><div class="wrap"><h1>See the work before you hire us</h1><p class="lead">Three demos and a sample report, made by us with made-up clients and figures. They show what you would get, and where the work stops and asks a person.</p></div></section>
<div class="svcs" style="padding:0 max(5vw,20px)"><div class="wrap">
${demos.map(d => `<section class="demo" id="${d.id}"><figure><img src="/assets/portfolio/${d.img}" width="${d.w}" height="${d.h}" alt="${d.alt}"${d === demos[0] ? '' : ' loading="lazy"'}><figcaption>${d.kind || 'Demo'} with made-up details.${d.note ? ' ' + d.note : ''}</figcaption></figure>
<div class="split"><div><p class="who">${d.who}</p><h2>${d.name}</h2></div><div><p class="d">${d.text}</p>${ticks(d.list)}<div class="go"><a class="btn" href="${d.href}">${d.cta}</a></div></div></div></section>`).join('\n')}
</div></div>
<section class="band"><div class="wrap split"><h2>Ten everyday jobs, automated</h2><div><p class="lead" style="margin-top:0">Quotations, late invoices, clinic appointments, CVs, reviews and more. See the problem, the steps and what a person still decides.</p><div class="go"><a class="btn" href="/demos/">See the automation demos</a></div></div></div></section>
<section class="band tint"><div class="wrap split"><div><h2>Client projects</h2></div>
${caseStudies.length ? `<div>${caseStudies.map(c => `<article><h3>${c.client}</h3><p>${c.problem}</p><p>${c.built}</p><p>${c.result}</p></article>`).join('')}</div>` : `<div><p class="lead" style="margin-top:0">We are a new company, so there are none here yet. Yours could be the first.</p><p style="margin-top:18px;color:var(--mute)">Start with one small job, from ${money('₹7,999', '$199')}. ${launchOffer} The first month of care is free.</p><div class="go"><a class="btn" href="/contact/?about=first">Ask about being a first client</a></div></div>`}
</div></section>
${close('Want to see this with your own work?', 'Send us one example of the job you want help with. We will show you what a tool like this would do with it.', 'unsure', 'Send an example')}` },

{ path: '/demos/', crumb: 'Automation demos', parent: ['/portfolio/', 'Portfolio'], title: 'Ten AI automation demos for small businesses | Forgenbit', desc: 'Ten automations for everyday jobs, from quotations and late invoices to clinic appointments and CVs. See the problem, what each one does and what a person still decides.',
  body: `
<section class="band dark phead"><div class="wrap"><h1>Ten everyday jobs, automated</h1><p class="lead">For each one: the problem, what the automation does and what a person still decides.</p>
<p class="note" style="margin-top:24px;max-width:68ch">These are demos we built ourselves, not client projects. The companies, people and figures in them are made up. We have tried all ten ourselves, but not yet in a real business. The pictures show how each one is built, not AI results.</p></div></section>
<section class="band" style="padding-bottom:0"><div class="wrap"><h2>Find the one that sounds like your day</h2><ul class="autolist">${automations.map(d => `<li><a href="#${d.id}"><b>${d.short}</b><span>${d.who}</span></a></li>`).join('')}</ul>
<p class="key"><span class="ai">AI</span> reads or writes. <span class="you">A person</span> decides. The label on every step says who does it.</p></div></section>
<div style="padding:0 max(5vw,20px)"><div class="wrap">
${automations.map(automation).join('\n')}
</div></div>
<section class="band tint"><div class="wrap split"><div><h2>From demo to your business</h2></div><div><p class="lead" style="margin-top:0">A demo is a starting point. For you, we would connect your own email, records and rules, then test it on your real examples before anyone relies on it.</p><p style="margin-top:18px;color:var(--mute)">We agree the price and what it covers before any work starts.</p><p style="margin-top:22px"><a class="more" href="/pricing/">See our prices</a></p></div></div></section>
${close('Does one of these sound familiar?', 'Tell us how you do the job today. We will say whether AI is a good fit and what to try first.', 'unsure', 'Tell us about it')}` },

{ path: '/ca-firms/', crumb: 'For CA firms', title: 'AI for CA firms, set up and run for you | Forgenbit', desc: 'A done-for-you AI service for CA firms with 2 to 20 staff: setup, staff training, an hour of custom automation every month and ongoing support. ₹3,999 a month with AI included, cancel any time.',
  body: `
<section class="band dark hero"><div class="wrap">
  <div><h1>Your firm's AI, set up and run for you</h1><p class="lead">CA AI Office is a done-for-you service for CA firms with 2 to 20 staff. We set up the tools, train your people and build something new for your firm every month. <span class="inr">₹3,999 a month with the AI included.</span><span class="usd">$149 a month with the AI included.</span></p>
  <div class="go"><a class="btn" href="/contact/?about=ca">Book a demo</a><a class="btn line" href="#price">See the price</a></div></div>
  ${monthly}
</div></section>

<section class="band"><div class="wrap split">
  <div><h2>What we do for your firm</h2><p class="lead">Good AI tools for CAs are easy to buy. Getting a busy firm to use them safely, every day, takes someone's time. We make it our job.</p><p style="margin-top:22px"><a class="more" href="/ca-firms/ai-guide/">Prefer to do it yourself? Read our free guide</a></p></div>
  <dl class="defs">
    <div><dt>Setup and training</dt><dd>A private AI workspace with a login for up to five staff, ready in about a week. No separate AI account is needed. Your staff get an hour of hands-on training with your own kind of work.</dd></div>
    <div><dt>An hour of custom automation, every month</dt><dd>Pick a job your team repeats, such as a fee reminder list or a report that is copied together by hand. We build it and connect it to the tools you use.</dd></div>
    <div><dt>Monthly tips and updates</dt><dd>Short, practical tips your staff can use the same day. We update your templates as the law and the tools change.</dd></div>
    <div><dt>Ongoing support</dt><dd>We keep everything working, fix what breaks and tell you plainly when a new tool is worth your money.</dd></div>
    <div><dt>Written data rules</dt><dd>One clear page on what staff may and may not put into AI tools, with the DPDP Act and your confidentiality duties in mind.</dd></div>
  </dl>
</div></section>

<section class="band tint"><div class="wrap">
  <h2>What a month looks like</h2><p class="lead">A sample plan. Yours depends on where your team loses the most time.</p>
  <ol class="path">
    <li><span class="when">Week 1</span><h3>Choose</h3><p>You pick the job to automate. We agree what a good result is.</p></li>
    <li><span class="when">Week 2</span><h3>Build</h3><p>We build it, connect it to your tools and test it on your examples.</p></li>
    <li><span class="when">Week 3</span><h3>Put to use</h3><p>We show your staff, then fix whatever gets in their way.</p></li>
    <li><span class="when">Week 4</span><h3>Review</h3><p>Tips for your staff, template updates and a short summary.</p></li>
  </ol>
</div></section>

<section class="band"><div class="wrap split">
  <div><h2>Four assistants are included</h2><p class="lead">We set them up with your firm's formats and templates. Every output is a draft that a qualified person reviews, changes and signs.</p></div>
  <dl class="defs">
    <div><dt>Client letters</dt><dd>Engagement letters, fee reminders and plain explanations of tax matters, in your firm's style, in English or Hindi.</dd></div>
    <div><dt>Audit and report drafting</dt><dd>Checklists, working-paper drafts, management letter points and project report narratives from the firm's own data.</dd></div>
    <div><dt>New Income Tax Act lookups</dt><dd>Finds where a section of the 1961 Act sits in the new Act in force since 1 April 2026, and explains what changed.</dd></div>
    <div><dt>Notice replies</dt><dd>First drafts in your firm's format, showing where each figure came from and what the client still has to confirm.</dd></div>
  </dl>
</div></section>

<section class="band tint"><div class="wrap split even">
  <div><h2>Try a small one: old section to new</h2><p class="lead">This table covers eight common sections. The assistant we set up also explains the change and drafts the note to your client.</p>
  <p class="note" style="margin-top:18px">For reference only. Always check the text of the Act. Earlier years, up to AY 2026-27, stay under the 1961 Act.</p></div>
  <div class="panel"><header>Section finder <span>Income Tax Act</span></header><div class="in look">
    <label for="old-section">Section in the 1961 Act<select id="old-section">${sections.map(([o, n, t], i) => `<option value="${o}" data-n="${n}"${i === 4 ? ' selected' : ''}>${o}: ${t}</option>`).join('')}</select></label>
    <div class="res" aria-live="polite"><div><span>1961 Act</span><b id="sec-old">143</b></div><svg width="34" height="16" viewBox="0 0 34 16" aria-hidden="true"><path d="M0 8h30M24 2l7 6-7 6" fill="none" stroke="#a8274a" stroke-width="2.5"/></svg><div><span>2025 Act</span><b id="sec-new">270</b></div></div>
  </div></div>
</div></section>

<section class="band"><div class="wrap split">
  <h2>We don't rebuild what you can buy cheaply</h2>
  <div><p class="lead" style="margin-top:0">Good low-cost products already handle GST document chasing, invoice entry and Tally sync, including CAflow, Turia and Tally's own tools. Others draft notice replies.</p>
  <p style="margin-top:18px;color:var(--mute)">If one of them is all you need, we will tell you. If you use several, we help you choose, connect them and train your staff, so you pay us for the work around the tools and not for copies of them.</p></div>
</div></section>

<section class="band" id="price" style="padding-top:0"><div class="wrap">
<h2>One monthly price, with the AI included</h2><p class="lead">${money('₹4,999', '$199')} once for setup, on either option. No minimum term: cancel any time with 30 days' notice. The first month is free for our first five customers, and they pay half the setup: ${money('₹2,499', '$99')}. In return, we measure the result with you and may publish it, using your name only if you agree in writing.</p>
<div class="opts">
  <div class="opt best"><h3>AI included <span class="state">Recommended</span></h3>
    <p class="big">${money('₹3,999', '$149')} <small>a month</small></p>
    ${ticks(['Logins for up to five staff in a private workspace we run for you', 'No separate ChatGPT or Claude account to buy', 'Up to 25 long drafting jobs and 500 quick questions a month', '<span class="inr">Need more? ₹999 for each extra 25 long jobs</span><span class="usd">Need more? We agree the price with you first</span>'])}
    <a class="btn" href="/contact/?about=ca">Ask about a founding place</a></div>
  <div class="opt"><h3>Bring your own AI</h3>
    <p class="big">${money('₹2,999', '$99')} <small>a month, plus your AI accounts</small></p>
    <p class="cost"><span class="inr"><b>About ₹9,000 a month in total.</b> Your own AI accounts add about ₹6,000: Claude Team, for example, needs at least two seats at about ₹2,999 each.</span><span class="usd"><b>Your total will be higher.</b> You pay for your firm's Claude or ChatGPT accounts yourself, on top of our fee.</span></p>
    ${ticks(['Set up on Claude or ChatGPT accounts your firm owns', 'Makes sense if you already pay for team accounts'])}</div>
</div>
<p style="margin-top:28px"><b>Your data:</b> a CA in your firm reviews every draft before it is used, and we handle your data under a signed data processing agreement.</p>
<p class="note" style="margin-top:12px"><span class="inr">Prices are plus GST where it applies. </span>Both options include the training, the four assistants, the monthly hour of automation and support. Work beyond the monthly hour is ${money('₹1,499', '$25')} an hour, or quoted before we start.</p>
<p style="margin-top:20px"><b>Practice outside India?</b> Practice AI Office is the same service adapted to your country's rules, for practices with 1 to 15 staff. Setup is $199, then $149 a month with the AI included, or $99 a month on your own AI accounts.</p>
</div></section>

<section class="band tint"><div class="wrap split"><h2>Questions partners ask</h2>${faq([
  ['Can the assistants file or send anything on their own?', 'No. They produce drafts for a person in your firm to review. Nothing is filed or sent to a client or the department by an assistant.'],
  ['Where does our client data go?', 'With the AI included, your staff work in a private workspace that we run. Each person has their own login, and other firms can’t see your assistants or files. The AI behind it is Claude, made by Anthropic, used under its business terms, which don’t allow training on your data without permission. AI processing may take place outside India, and our data processing agreement says so. We keep logs for 30 days. With your own AI accounts, the data stays in those accounts, under the terms you have with that provider.'],
  ['Should we upload PAN and Aadhaar numbers?', 'Leave them out wherever you can. Most drafts don’t need them. We cover this in the training and in your firm’s written data rules.'],
  ['Couldn’t we just use ChatGPT?', 'You can, and some staff probably do. What firms usually lack is time: to set it up around their own formats, agree data rules, train everyone and keep it current. That is the part we do.'],
  ['We already pay for a CA tool with AI. Is this still useful?', 'It can be. We work with the tools you have, connect them where possible and use the monthly hour for jobs they don’t cover. If your tool already does everything you need, we will say so on the first call.'],
  ['What if a draft is wrong?', 'Some will be. That is why each draft shows its sources and flags what it isn’t sure of, and why a qualified person signs off. We use the mistakes you report to improve the assistants.'],
])}</div></section>
${close('See what we would set up for your firm', 'In a 30-minute demo we show the workspace on a made-up client file and talk through what to automate first.', 'ca', 'Book a demo')}` },

{ path: '/how-we-work/', crumb: 'How we work', title: 'How we build and test AI agents | Forgenbit', desc: 'How Forgenbit designs, builds, tests and runs AI agents: five phases, a written quality check before launch and clear rules for your data.',
  body: `
<section class="band dark phead"><div class="wrap"><h1>Careful before launch, accountable after it</h1><p class="lead">An AI agent acts in your name. This is how we decide what it may do, test that it does it and keep an eye on it once it is live.</p></div></section>
<section class="band"><div class="wrap split">
  <div><h2>The FORGE method</h2><p class="lead">Five phases. Each ends with something you can read, check and approve.</p></div>
  <table><thead><tr><th scope="col">Phase</th><th scope="col">What happens</th><th scope="col">What you get</th></tr></thead><tbody>${phases.map(([n, d, o]) => `<tr><th scope="row">${n}</th><td>${d}</td><td data-l="You get">${o}</td></tr>`).join('')}</tbody></table>
</div></section>
<section class="band dark"><div class="wrap split">
  <div><h2>Nothing goes live until it passes</h2><p class="lead">We run this full check on every quoted project and share the results with you. Starters get a shorter version, tested on your own examples.</p></div>
  ${ticks(['Tested on at least 30 real examples from your business', 'Target of 90% or better for drafts, and 98% or better for anything sent automatically', 'Hands over to a person when it isn’t confident', 'Ignores instructions hidden in the emails and documents it reads', 'Cannot pay, delete or message customers unless you have signed off that action', 'Keeps a log of every run and alerts someone when it fails', 'Comes with a short guide on how to pause it and who to call'])}
</div></section>
<section class="band"><div class="wrap"><h2>Your data stays yours</h2><div class="cols">
  <div><h3>Your own accounts</h3><p>We build inside your Google Workspace, WhatsApp, Zoho or other tools. If we stop working together, everything stays with you. The one exception is CA AI Office with the AI included, which runs in a private workspace we host for your firm.</p></div>
  <div><h3>The least access needed</h3><p>You invite us as a user and can remove us at any time. We never ask for personal passwords.</p></div>
  <div><h3>Terms in writing</h3><p>When personal data is involved, we sign a data processing agreement before work begins.</p></div>
  <div><h3>Not used for training</h3><p>We don't use your data to train AI models or show it to other clients.</p></div>
  <div><h3>Keys kept safe</h3><p>Passwords and access keys live in a credential store, never in prompts or documents.</p></div>
  <div><h3>A clean exit</h3><p>If you leave, we hand over the workflows, prompts and documents and give up our access within five working days.</p></div>
</div></div></section>
<section class="band tint"><div class="wrap split"><h2>What we need from you</h2>${faq([
  ['How much of our time will it take?', 'For a starter, one short call, a few real examples and a named person to check the drafts. A quoted project needs a longer kickoff and 10 to 20 examples to begin with.'],
  ['Do we need technical staff?', 'No. We handle the setup and show you how to use it.'],
  ['What happens if the scope changes?', 'We quote the change in writing before doing it. You decide whether it is worth it.'],
  ['What if AI isn’t right for our process?', 'We will tell you. Sometimes a simple form, a cheaper product or a small change in how the work is done is the better answer.'],
])}</div></section>
${close('Show us the process, we will show you the plan', 'Start with a free 20-minute call.')}` },

{ path: '/pricing/', crumb: 'Pricing', title: 'AI automation prices from ₹7,999 or $199 | Forgenbit', desc: 'Small AI automations at fixed prices from ₹7,999 or $199, with the limits of each job written next to its price.',
  body: `
<section class="band dark phead"><div class="wrap"><h1>Small jobs at fixed prices</h1><p class="lead">Try us on one job from ${money('₹7,999', '$199')}. Every price shows exactly what it covers.</p>${curSwitch}</div></section>
<section class="band"><div class="wrap">
  <div class="lead-offer"><div><h2><span class="inr">CA AI Office</span><span class="usd">Practice AI Office</span></h2><p class="lead"><span class="inr">A done-for-you AI service for CA firms: setup, staff training, an hour of custom automation every month, updates and support. Four assistants are included.</span><span class="usd">A done-for-you AI service for bookkeeping and accounting practices, adapted to your country: setup, staff training, an hour of custom automation every month, updates and support. Four assistants are included.</span></p><div class="go"><a class="btn" href="/ca-firms/">See what's included</a></div></div>
  <div><p class="big">${money('₹3,999', '$149')} <small>a month, AI included</small></p><p style="margin-top:14px">Plus ${money('₹4,999', '$199')} once for setup. Fair-use limits apply. Cancel any time with 30 days' notice.</p><p style="margin-top:14px"><span class="inr">Or ₹2,999 a month if you bring your own AI accounts, which makes about ₹9,000 a month in total.</span><span class="usd">Or $99 a month if you bring and pay for your own AI accounts.</span></p><p style="margin-top:14px"><b>Our first five customers</b> pay half the setup, ${money('₹2,499', '$99')}, and get the first month free.</p></div></div>

  <h2 id="starters" style="margin-top:clamp(56px,7vw,96px)">Starters: one small job, one fixed price</h2><p class="lead">You pay once. Each covers exactly what is listed, with one round of changes, so there are no surprises. If you need more, we quote it first.</p><p style="margin-top:18px">${launchOffer}</p>
  <table style="margin-top:28px"><thead><tr><th scope="col">Starter</th><th scope="col">What the price covers</th><th scope="col">Time</th><th scope="col">Price</th></tr></thead><tbody>
  <tr><th scope="row">Quick Automation</th><td>1 workflow between 2 apps you already use, such as a form that fills a sheet and sends you an alert</td><td data-l="Time">Live in 3 days</td><td class="p">${money('₹7,999', '$199')} <small class="half">${first('₹3,999', '$99')}</small></td></tr>
  <tr><th scope="row">Reports on Autopilot</th><td>1 daily or weekly report from 1 data source, with a short AI summary, by email or WhatsApp</td><td data-l="Time">Agreed before you pay</td><td class="p">${money('₹7,999', '$199')} <small class="half">${first('₹3,999', '$99')}</small></td></tr>
  <tr><th scope="row">Lead Follow-up</th><td>Leads from 1 source into a Google Sheet or your existing Zoho CRM or HubSpot (standard fields), an instant reply and 2 automatic follow-ups</td><td data-l="Time">Agreed before you pay</td><td class="p">${money('₹9,999', '$249')} <small class="half">${first('₹4,999', '$125')}</small></td></tr>
  <tr><th scope="row">Client Onboarding</th><td>1 intake form, a document checklist and a welcome email or letter, tracked in a sheet</td><td data-l="Time">Agreed before you pay</td><td class="p">${money('₹9,999', '$249')} <small class="half">${first('₹4,999', '$125')}</small></td></tr>
  <tr><th scope="row">WhatsApp AI Assistant</th><td>AI answers on 1 WhatsApp Business number, up to 20 FAQs, with hand-off to a person</td><td data-l="Time">Live in 5 days</td><td class="p">${money('₹12,999', '$399')} <small class="half">${first('₹6,499', '$199')}</small></td></tr>
  <tr><th scope="row">Ready-made agent</th><td>One of three agents set up on your own examples: quotation replies, payment reminders or supplier bills. It drafts and a person approves</td><td data-l="Time">Agreed before you pay</td><td class="p">${money('₹12,999', '$399')} <small class="half">${first('₹6,499', '$199')}</small></td></tr>
  <tr><th scope="row">Personal set-up</th><td>For individuals. 1 AI assistant or tracker set up with you, such as a job-search or family-papers workspace, in up to two hours</td><td data-l="Time">1 session</td><td class="p">${money('₹4,999', '$149')}</td></tr>
  </tbody></table>

  <h2 style="margin-top:clamp(56px,7vw,96px)">Before and beyond a starter</h2>
  <table style="margin-top:28px"><thead><tr><th scope="col">Service</th><th scope="col">What the price covers</th><th scope="col">Time</th><th scope="col">Price</th></tr></thead><tbody>
  <tr><th scope="row">Quick-Scan</th><td>A 20-minute call and three written ideas</td><td data-l="Time">2 days</td><td class="p">Free</td></tr>
  <tr><th scope="row">AI Plan</th><td>A 45-minute call and a two-page plan of your top five automation ideas, with rough savings. The price comes off any starter</td><td data-l="Time">Agreed before you pay</td><td class="p">${money('₹2,999', '$99')}</td></tr>
  <tr><th scope="row">AI Workshop</th><td>An online session for up to 15 staff: ChatGPT and Claude at work, writing good prompts and a safe-use policy</td><td data-l="Time">2 hours</td><td class="p">${money('₹14,999', '$399')}</td></tr>
  <tr><th scope="row">Bigger custom work</th><td>Automations with several steps or apps, and custom AI agents. You approve a written scope before work starts</td><td data-l="Time">Agreed in the quote</td><td class="p">${money('From ₹24,999', 'From $999')}</td></tr>
  </tbody></table>
</div></section>
<section class="band tint"><div class="wrap split">
  <div><h2>Care plan</h2><p class="lead">We keep your automation running after launch. There is no minimum term: cancel any time with 30 days' notice.</p></div>
  <div><p class="big">${money('₹1,499', '$49')} <small>a month for each automation or assistant</small></p><p style="margin:14px 0 18px"><b>The first month is free.</b></p>${ticks(['Monitoring and fixes', 'Up to 30 minutes of small changes a month', 'AI usage included, up to about 2,000 replies a month'])}<p class="note" style="margin-top:18px">Extra changes cost ${money('₹1,499', '$25')} an hour, agreed with you first.</p></div>
</div></section>
<section class="band"><div class="wrap split"><h2>The small print, in plain words</h2>${faq([
  ['When do we pay?', 'Starters and the AI Plan are paid in full before we begin. Quoted work is half to start and half when it goes live. Monthly plans are billed in advance.'],
  ['Why do the first five customers pay half?', 'We are a new company and need results we can show. The first five customers pay half the set-up price, and in return we measure the result with them and may publish it, using their name only if they agree in writing. The offer covers starters and the CA AI Office setup. It does not cover the personal set-up, monthly plans, the AI Plan, the workshop or quoted work.'],
  ['What isn’t included?', 'WhatsApp provider and message fees, and your own software subscriptions. You pay for those on your own accounts, so you always see the real cost. The Care plan includes AI usage up to about 2,000 replies a month. Without it, you pay for AI usage yourself. We estimate all of this before you decide.'],
  ['Is GST extra?', 'Rupee prices are shown before GST, which is added once we are registered for it. Dollar prices are for clients outside India.'],
  ['Do you guarantee savings?', 'No. We agree on what to measure before we build and report on it honestly. The result depends on your process, and we won’t promise a number we can’t control.'],
])}</div></section>
${close('Get a fixed price for your idea', 'Tell us the job. We reply within two working days.', 'unsure', 'Send an enquiry')}` },

{ path: '/about/', crumb: 'About', title: 'About Forgenbit, an AI automation company in India', desc: 'Forgenbit is a founder-led AI agency based in India, helping accounting firms and small businesses put AI agents to work.',
  body: `
<section class="band dark phead"><div class="wrap"><h1>A small company, built the way we think work is going</h1><p class="lead">Forgenbit is founder-led and based in India. We help accounting firms and small businesses put AI agents to work, carefully and at a price that makes sense.</p></div></section>
<section class="band"><div class="wrap split"><h2>Why we started</h2><div class="prose">
  <p>Small firms hear about AI every day, but the options are hard to use. A freelancer may build something and move on. A do-it-yourself tool needs time nobody has. A large IT company won't take a small job.</p>
  <p>We think there is room for a partner in between: one that picks a single job worth fixing, builds it for a fixed price, tests it properly and stays to keep it running.</p>
  <p>We are a new company and we say so. We won't show you logos we haven't earned. Instead, you can see our prices, our method and samples of the work, and judge us on a small first project.</p>
</div></div></section>
<section class="band tint"><div class="wrap split">
  <div><h2>One person responsible for your work</h2></div>
  <div><p class="lead" style="margin-top:0">Our founder leads every client relationship: the first call, the scope, the approval of each launch and the monthly review. You won't be passed to an account manager.</p>
  <p style="margin-top:20px;color:var(--mute)">Behind the founder is a set of AI agents that help with research, drafting, building and checking. They work to the same rule we set for clients: agents prepare the work, and a person approves what goes out.</p></div>
</div></section>
<section class="band"><div class="wrap"><h2>What we hold ourselves to</h2><div class="cols">
  <div><h3>Say what AI can't do</h3><p>If a process isn't a good fit, we tell you before you spend money.</p></div>
  <div><h3>Don't rebuild what exists</h3><p>When a cheaper product already does the job, we recommend it and help you connect it.</p></div>
  <div><h3>Keep people in charge</h3><p>Actions that matter need a person's approval until you decide otherwise.</p></div>
  <div><h3>Show the numbers</h3><p>Prices are public, and each project has a measure we agreed with you.</p></div>
  <div><h3>Start small</h3><p>One useful automation in a week teaches you more than a long strategy document.</p></div>
  <div><h3>Leave you able to leave</h3><p>Your accounts, your data, your documentation. You stay because it works.</p></div>
</div></div></section>
${close('Talk to us', 'Twenty minutes, no slides. Bring the job you would most like to stop doing.')}` },

{ path: '/contact/', crumb: 'Contact', title: 'Contact us for a free AI Quick-Scan | Forgenbit', desc: 'Tell Forgenbit about one job you want off your plate. Get a free 20-minute call, three written ideas and a price. We reply within two working days.',
  body: `
<section class="band tint" style="padding-top:clamp(48px,6vw,88px)"><div class="wrap split">
  <div><h1 style="font-size:clamp(36px,4.4vw,54px)">Tell us what you want off your plate</h1><p class="lead">A sentence or two is enough. We reply within two working days.</p>
    <h3 style="margin:40px 0 16px">What happens next</h3>${ticks(['We read it and reply by email with a time for a call', 'We talk for 20 minutes about how the work is done today', 'You get three written ideas and what each would cost'])}
    <h3 style="margin:36px 0 4px">Prefer email?</h3><a href="mailto:${EMAIL}">${EMAIL}</a>
    <h3 style="margin:32px 0 4px">Follow us</h3>${socialLinks}</div>
  <div class="panel"><div class="in" style="padding:clamp(20px,3vw,36px)"><form id="enquiry" data-to="${EMAIL}" novalidate>
    <div class="two"><label for="name">Your name<input id="name" name="name" autocomplete="name" required></label><label for="email">Email<input id="email" name="email" type="email" autocomplete="email" required></label></div>
    <div class="two"><label for="company">Company<input id="company" name="company" autocomplete="organization"></label><label for="size">Team size<select id="size" name="size"><option>1 to 10</option><option>11 to 50</option><option>51 to 250</option><option>More than 250</option></select></label></div>
    <label for="interest">Interested in<select id="interest" name="interest"><option data-k="scan">Free AI Quick-Scan</option><option data-k="ca">CA AI Office or Practice AI Office</option>${services.map(s => `<option>${s.name}</option>`).join('')}<option>Quick Automation</option><option>AI Plan</option><option>Care plan</option><option>AI Workshop</option><option data-k="first">Being a first client</option><option data-k="personal">Something for myself, not a company</option><option data-k="unsure">Something else</option></select></label>
    <label for="message">What would you like help with?<textarea id="message" name="message"></textarea></label>
    <button class="btn" type="submit" style="justify-self:start">Write the email</button>
    <p class="note">This opens your email app with your message filled in, so you can check it before sending.</p>
    <p id="form-note" class="msg" role="status" hidden></p>
  </form></div></div>
</div></section>` },

{ path: '/privacy/', crumb: 'Privacy', title: 'Privacy | Forgenbit', desc: 'What this website collects and how Forgenbit handles enquiries.',
  body: `
<section class="band"><div class="wrap prose"><h1 style="font-size:clamp(34px,4vw,48px)">Privacy</h1><p class="note">Last updated 22 December 2026</p>
<h2>This website</h2><p>We don't use advertising trackers, analytics or cookies on this website. If you choose a currency, your browser remembers it on your own device. The site is hosted by GitHub Pages, which may log technical details such as IP addresses to keep the service secure.</p>
<h2>The Site notes page</h2><p>Customers of our site notes service use a private page here to record notes. A recording stays on the phone until it is sent, then goes straight to the customer's own Google account and from there to Google's Gemini AI to be written up. This website doesn't receive or store it.</p>
<h2>When you contact us</h2><p>The contact form doesn't store anything. It prepares an email in your own email app, and we receive what you choose to send. We use it to reply to you and to discuss the work you asked about. We don't sell it or add you to a mailing list.</p>
<h2>Client projects</h2><p>Data used in client work is covered by a separate written agreement with each client.</p>
<h2>Your choices</h2><p>Write to <a href="mailto:${EMAIL}">${EMAIL}</a> to ask what we hold about you, to correct it or to have it deleted.</p></div></section>` },

...landingPages({ money, ticks, faq, close, chat }),
...blogPages({ close }),

{ path: '/404.html', file: '404.html', noindex: true, title: 'Page not found | Forgenbit', desc: 'This page does not exist.',
  body: `<section class="band dark phead"><div class="wrap"><h1>We can't find that page</h1><p class="lead">It may have moved. The home page is a good place to start.</p><div class="go"><a class="btn" href="/">Go to the home page</a></div></div></section>` },
];
