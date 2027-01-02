// Pages written for one kind of customer or one question people search for.
// Only claim what is true: we are a new company, so say "we can build", never "we did this for a client".
export const landingPages = ({ money, ticks, faq, close, chat }) => [
{ path: '/interior-designers/', crumb: 'For interior designers', title: 'Client updates for interior designers from site voice notes | Forgenbit',
  desc: 'Turn a site supervisor’s Hindi or English voice note into a client update you approve. For interior designers and contractors, ₹7,999 or $199 once. Try the demo.',
  service: ['Site voice note to client update', '7999', '199'],
  body: `
<section class="band dark phead"><div class="wrap"><h1>Site voice notes in, client updates out</h1><p class="lead">For interior designers, architects and contractors. Your supervisor speaks a short note in Hindi or English. AI drafts the client’s message. You check it and send it from your own WhatsApp.</p>
<div class="go"><a class="btn" href="/demos/site-update/">Try the demo</a><a class="btn line" href="/contact/?about=unsure">Ask about your sites</a></div></div></section>
<section class="band"><div class="wrap">
  <figure><img src="/assets/portfolio/site-update.webp" width="1400" height="910" style="display:block;width:100%;height:auto;border-radius:12px;border:1px solid var(--line)" alt="A supervisor’s Hindi site note on the left, the English message to the client in the middle and private checks for the designer on the right."><figcaption>Our demo, with a made-up site and client. It also shows a record of extras, which is quoted separately.</figcaption></figure>
</div></section>
<section class="band tint"><div class="wrap split">
  <div><h2>Clients want to know what happened on site today</h2><p class="lead">The answer is usually in a voice note on somebody’s phone. Turning it into a clear message, for every site, is the part that slips.</p></div>
  <dl class="defs">
    <div><dt>1. The supervisor speaks</dt><dd>A minute on a private page on their phone, in Hindi or English. There is no form to fill in.</dd></div>
    <div><dt>2. AI writes the draft</dt><dd>Work done, what comes next and what the client needs to decide, in plain English.</dd></div>
    <div><dt>3. You approve it</dt><dd>The draft reaches you by email. You correct it and send it yourself. Nothing goes to a client on its own.</dd></div>
  </dl>
</div></section>
<section class="band"><div class="wrap split">
  <div><h2>${money('₹7,999', '$199')}, once</h2><p class="lead">A small first job with written limits, so you can see whether it helps before you spend more.</p><p style="margin-top:14px"><b>Our first five customers pay half:</b> ${money('₹3,999', '$99')}. In return, we measure the result with you and may publish it, using your name only if you agree in writing.</p></div>
  <div><h3>What the price covers</h3><div style="margin:14px 0 30px">${ticks(['One site', 'One voice note a day, turned into one draft client message', 'One round of changes', 'Set up in your own Google account'])}</div>
  <h3>Quoted separately</h3><div style="margin-top:14px">${ticks(['More sites, or a weekly summary for each client', 'A searchable record of extras: the cost, who agreed and when'])}</div>
  <p class="note" style="margin-top:22px">The Care plan is optional: ${money('₹1,499', '$49')} a month, with the first month free. AI usage is included in it. Without it, you pay for AI usage on your own account.</p></div>
</div></section>
<section class="band tint"><div class="wrap split"><h2>Questions designers ask</h2>${faq([
  ['Does it work with photos?', 'No. It works from the spoken or typed note. You can attach photos yourself when you send the message.'],
  ['How well does it understand Hindi on a noisy site?', 'It will make mistakes, more so with noise and with names. We test it on your supervisor’s own notes before you rely on it, and you read every draft before it goes out.'],
  ['We already use a construction app. Do we need this?', 'Perhaps not. If your app already sends client updates your clients like, keep it. This suits firms that run their sites on WhatsApp and want only the daily update sorted out.'],
  ['Have you done this for other designers?', 'We are a new company, so you would be among the first. That is why the first job is small, the price is fixed and there is a demo you can try now.'],
])}</div></section>
${close('Tell us about one of your sites', 'Say how you update clients today. We will tell you whether this would save you time.', 'unsure', 'Send a message')}` },

{ path: '/distributors/', crumb: 'For distributors', title: 'AI quotation replies for electrical and industrial distributors | Forgenbit',
  desc: 'Emailed enquiries and item lists turned into draft quotations from your own price list. For electrical, bearing and industrial distributors. You approve each one.',
  service: ['Quotation replies for distributors', '12999', '399'],
  body: `
<section class="band dark hero"><div class="wrap">
  <div><h1>A long enquiry in, a draft quotation out</h1><p class="lead">For electrical and industrial distributors. AI reads the emailed list, and your own price list sets every price. Your team checks the draft and sends it.</p>
  <div class="go"><a class="btn" href="/contact/?about=unsure">Try it on your old enquiries</a><a class="btn line" href="#price">See the price</a></div></div>
  <figure><div class="panel"><header>Draft quotation <span>3 lines priced, 1 to check</span></header><div class="in"><ul class="track">
<li><span>MCB 32A, three pole, C curve. 12 nos at ₹900</span><b>₹10,800</b></li>
<li><span>Contactor 25A, three pole, 240V coil. 4 nos at ₹1,450</span><b>₹5,800</b></li>
<li><span>Copper armoured cable, 4 core, 4 sq mm. 200 m at ₹265</span><b>₹53,000</b></li>
<li><span>RCCB 40A, 10 nos. Poles and sensitivity are missing</span><b class="w">Ask customer</b></li>
<li><span>Total for 3 lines, with 18% GST of ₹12,528</span><b>₹82,128</b></li>
</ul></div></div><figcaption>Sample with a made-up enquiry and invented prices.</figcaption></figure>
</div></section>
<section class="band"><div class="wrap split">
  <div><h2>Every enquiry has to be read, priced and typed</h2><p class="lead">Every buyer writes an enquiry differently. Somebody who knows the products has to read each line, find the price and type the quotation, usually while the phone is ringing.</p></div>
  <dl class="defs">
    <div><dt>1. An enquiry arrives by email</dt><dd>A typed list of items and quantities, in whatever words the buyer uses.</dd></div>
    <div><dt>2. AI picks out each item</dt><dd>Product, rating, size, make and quantity, line by line.</dd></div>
    <div><dt>3. Your price list sets the price</dt><dd>Fixed rules look up the rate and work out discount and GST. AI never chooses a price.</dd></div>
    <div><dt>4. Unclear lines wait for a person</dt><dd>If a detail is missing, or the item isn’t in your list, the line is marked. It is not guessed.</dd></div>
    <div><dt>5. Your team approves</dt><dd>Nothing goes to the buyer until one of you has checked it.</dd></div>
  </dl>
</div></section>
<section class="band tint"><div class="wrap split even" style="align-items:start">
  <div><h2>What we have tested</h2><p class="lead">We gave it three made-up enquiries, for electrical items, bearings and cables, with made-up price lists. We fixed what the first tries got wrong. In the latest runs it priced 34 of the 54 lines, all correctly, and set the other 20 aside for a person.</p><p style="margin-top:18px;color:var(--mute)">No distributor is using it yet, so the first test for you is on your own old enquiries.</p><p style="margin-top:22px"><a class="more" href="/demos/#quotation">See how the demo is built</a></p></div>
  <div><h2>What it can’t do yet</h2><div style="margin-top:24px"><ul style="margin:0;padding-left:20px;display:grid;gap:12px"><li>Read enquiries sent as a PDF, an Excel file or a photo.</li><li>Work with a price list of more than about 3,000 items. We would start with one brand or category.</li><li>Suggest an equivalent from another brand. That stays with your team.</li></ul></div></div>
</div></section>
<section class="band" id="price"><div class="wrap split">
  <div><h2>${money('₹12,999', '$399')}, once</h2><p class="lead">This is our ready-made agent, set up for quotations.</p><p style="margin-top:14px"><b>Our first five customers pay half:</b> ${money('₹6,499', '$199')}. In return, we measure the result with you and may publish it, using your name only if you agree in writing.</p></div>
  <div><h3>Before you pay</h3><p style="margin:14px 0 30px">Send five old enquiries with the customer names removed, and the prices for those items. We return the five draft quotations within two working days, free, and you compare them with your own.</p>
  <h3>What the price covers</h3><div style="margin:14px 0 0">${ticks(['Set up with your price list, discounts and GST', 'Tested on your own old enquiries', 'A draft for every enquiry, and a person who approves it'])}</div>
  <p class="note" style="margin-top:22px">The Care plan is optional: ${money('₹1,499', '$49')} a month, with the first month free. AI usage is included in it. Without it, you pay for AI usage on your own account.</p></div>
</div></section>
<section class="band tint" id="reorders"><div class="wrap split">
  <div><h2>Also for distributors: know which customers stopped ordering</h2><p class="lead">Every Monday, a short list of regular customers who are late to reorder, worked out from your own sales register. Your salesperson makes the call.</p>
  <p style="margin-top:18px">It learns how often each customer usually buys, so a monthly buyer isn’t called late after three weeks. You need one export from Tally or your sheet, and about 50 repeat customers or more.</p>
  <p style="margin-top:18px">${money('₹7,999', '$199')} once, or ${money('₹3,999', '$99')} for our first five customers.</p><p style="margin-top:22px"><a class="more" href="/contact/?about=unsure">Ask for the sample list</a></p></div>
  <figure><div class="panel"><header>Monday list <span>5 of 30 customers are late</span></header><div class="in"><ul class="track">
<li><span>Customer 08, Indore. Usually orders every 14 days</span><b class="w">25 days</b></li>
<li><span>Customer 03, Surat. Usually orders every 14 days</span><b class="w">35 days</b></li>
<li><span>Customer 19, Nashik. Usually orders every 15 days</span><b class="w">37 days</b></li>
<li><span>Customer 27, Surat. Usually orders every 30 days</span><b class="w">55 days</b></li>
<li><span>Customer 14, Indore. Usually orders every 28 days</span><b class="w">58 days</b></li>
</ul></div></div><figcaption>Sample with invented customers, biggest buyer first. The figure on the right is days since the last order.</figcaption></figure>
</div></section>
<section class="band"><div class="wrap split"><h2>Questions distributors ask</h2>${faq([
  ['Can it quote a wrong price?', 'It can match a line to the wrong item, which is why a person checks each draft. The price itself always comes from your list, never from AI.'],
  ['Do buyers have to fill in a form?', 'No. They keep writing emails the way they do now.'],
  ['We get most enquiries on WhatsApp. Does it work there?', 'A WhatsApp version is built, but it has not yet run on a live business number. Today we would start with email.'],
  ['When is it not worth it?', 'If you get only a few enquiries a week, or every price is negotiated from the start. Some ready-made Gmail tools may also be enough for you.'],
  ['Do you need our customers’ names?', 'Not to try it. Remove them from the old enquiries before you send them.'],
])}</div></section>
${close('Try it on five old enquiries', 'Remove the customer names first. If the drafts don’t save your team time, you have lost nothing.', 'unsure', 'Send us a message')}` },

{ path: '/whatsapp-ai-assistant/', crumb: 'WhatsApp AI Assistant', title: 'WhatsApp AI assistant for small business: cost in India | Forgenbit',
  desc: 'What a WhatsApp AI assistant costs a small business in India: our ₹12,999 set-up, provider plans and Meta’s message fees, and when the free app is enough.',
  service: ['WhatsApp AI Assistant', '12999', '399'],
  body: `
<section class="band dark hero"><div class="wrap">
  <div><h1>A WhatsApp assistant that knows when to ask you</h1><p class="lead">It answers your customers’ usual questions from your own price list and FAQs, at any hour, and passes the rest to your team with the full chat. ${money('₹12,999', '$399')} once, live in 5 days.</p>
  <div class="go"><a class="btn" href="/contact/">Book a free Quick-Scan</a><a class="btn line" href="#cost">See the full cost</a></div></div>
  ${chat}
</div></section>
<section class="band" id="cost"><div class="wrap"><h2>What it costs in all</h2><p class="lead">Our fee is only one part. The other two are paid by you, on your own accounts, so you always see them.</p>
  <table style="margin-top:28px"><thead><tr><th scope="col">Cost</th><th scope="col">What it is</th><th scope="col">Price</th></tr></thead><tbody>
  <tr><th scope="row">Set-up, paid to us</th><td>One WhatsApp Business number, up to 20 FAQs, hand-off to a person and one round of changes</td><td class="p">${money('₹12,999 once', '$399 once')} <small class="half">${money('₹6,499', '$199')} for our first five customers</small></td></tr>
  <tr><th scope="row">WhatsApp provider</th><td>The company that connects your number to WhatsApp’s official Business API. Plans vary a lot, so we compare them with you</td><td class="p">${money('From about ₹999 a month', 'Varies')}</td></tr>
  <tr><th scope="row">Meta’s message fees</th><td>The first 1,000 service messages per number each month are free. In India, each one after that costs ₹0.115, and a marketing message costs ₹0.8631, before tax and provider fees</td><td class="p">Per message</td></tr>
  <tr><th scope="row">Care plan, optional</th><td>Monitoring, fixes, 30 minutes of small changes a month and AI usage up to about 2,000 replies. The first month is free. Without it, you pay for AI usage yourself</td><td class="p">${money('₹1,499 a month', '$49 a month')}</td></tr>
  </tbody></table>
  <p class="note" style="margin-top:18px">Meta’s fees are the rates in force since 1 October 2026, checked on 23 December 2026. Sources: <a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" rel="noopener">Meta</a> and <a href="https://www.business-standard.com/world-news/whatsapp-business-pricing-changes-from-today-what-indian-firms-should-know-126100100165_1.html" rel="noopener">Business Standard</a>.</p>
</div></section>
<section class="band tint"><div class="wrap split even" style="align-items:start">
  <div><h2>When it is worth it</h2><div style="margin-top:24px">${ticks(['The same questions arrive every day: timings, fees, stock, delivery', 'Enquiries come in after you close', 'Someone spends hours a day typing the same answers', 'You can write down the right answers'])}</div></div>
  <div><h2>When the free app is enough</h2><div style="margin-top:24px">${ticks(['You get a handful of messages a day', 'Most chats need your judgement or a negotiation', 'A greeting, an away message and saved quick replies would do'])}</div><p style="margin-top:22px;color:var(--mute)">The free WhatsApp Business app already has those three. Try them first. We would rather tell you now.</p></div>
</div></section>
<section class="band"><div class="wrap split"><h2>Common questions</h2>${faq([
  ['What happens when it doesn’t know the answer?', 'It says it will check and passes the chat to your team. Refunds, complaints and discounts always go to a person.'],
  ['Can it make up an answer?', 'AI can. We limit it to the answers you approve, test it with real and awkward questions before launch, and have it hand over when it isn’t sure.'],
  ['Can it send offers to all my customers?', 'That isn’t part of this service. Marketing messages need the customer’s consent and cost more per message.'],
  ['Do I need anything ready?', 'Your most common questions, the right answers and a phone number to use. We help you set up the provider account in your name.'],
  ['Why did our WhatsApp messages stop after 1 January 2027?', 'Your account may not be billed in rupees. Since that date, Meta says it no longer delivers messages from eligible Indian business accounts billed in another currency. Ask your provider today whether yours has been moved, and don’t delete the account or disconnect the number. The free WhatsApp Business app is not affected.'],
])}</div></section>
${close('Send us your ten most common questions', 'We will tell you whether an assistant could handle them, or whether the free app is enough.', 'unsure', 'Send your questions')}` },

{ path: '/ca-firms/ai-guide/', parent: ['/ca-firms/', 'For CA firms'], crumb: 'AI guide', article: ['How a small CA firm can start using AI safely', '2026-12-23'], title: 'How to use AI in a CA firm: a safe first month | Forgenbit',
  desc: 'A practical guide for small CA firms in India: which work to give AI, which to keep, a data policy you can copy, and a four-week plan to start.',
  body: `
<section class="band dark phead"><div class="wrap"><h1>How a small CA firm can start using AI safely</h1><p class="lead">Which work to hand over, what must stay with a CA, a one-page policy you can copy and a plan for the first four weeks. You can do all of it without us.</p><p class="note" style="margin-top:20px">Written by Forgenbit, 23 December 2026. General information, not legal or professional advice. It has not been reviewed by a CA.</p></div></section>
<section class="band"><div class="wrap prose">
<h2 style="margin-top:0">Start with drafts, not decisions</h2>
<p>AI is good at turning material you already have into a first draft. It is unreliable when asked to recall the law from memory: it can quote a section, a circular or a case that doesn’t exist, and sound certain about it.</p>
<table><thead><tr><th scope="col">Good first jobs</th><th scope="col">Keep with a qualified person</th></tr></thead><tbody>
<tr><td data-l="Good first job">Fee reminders, engagement letters and document request emails</td><td data-l="Keep with a person">Any opinion, certificate or signature</td></tr>
<tr><td data-l="Good first job">Explaining a tax matter to a client in simple English or Hindi, from your notes</td><td data-l="Keep with a person">Deciding the tax position</td></tr>
<tr><td data-l="Good first job">Summarising a long notice and listing the papers it asks for</td><td data-l="Keep with a person">The final reply, and every section or case it cites</td></tr>
<tr><td data-l="Good first job">Turning audit findings you have written into management letter points</td><td data-l="Keep with a person">Audit judgement and conclusions</td></tr>
</tbody></table>
<h2>Client data is the first question, not the last</h2>
<p>The <a href="https://www.advocatekhoj.com/library/bareacts/charteredaccountants/schedule2part1.php" rel="noopener">Chartered Accountants Act</a> treats it as professional misconduct to disclose information from an engagement to anyone other than the client, unless the client consents or the law requires it. Pasting a client’s papers into an AI tool sends them to another company, so settle this before staff begin.</p>
<p>The Digital Personal Data Protection Rules were notified on 14 November 2025 with an <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf" rel="noopener">eighteen-month phased period</a> to comply. Firms that handle clients’ personal data should ask how the Act applies to them.</p>
<p>Before choosing a tool, get answers to four questions:</p>
<ul><li>Does the provider train its AI on what we type? Business plans often differ from free ones, so read the terms for your plan.</li><li>Where is the data processed, and how long is it kept?</li><li>Can we remove a person’s access on the day they leave?</li><li>Do our engagement letters let us use a service like this, or do we need the client’s consent?</li></ul>
<h2>A one-page policy you can copy</h2>
<ol><li>Use only the AI tools on the firm’s approved list, through the firm’s account. Personal accounts are not for client work.</li><li>Never enter PAN, Aadhaar, bank account numbers, passwords or OTPs. Replace client names with a code where the job allows it.</li><li>Share only the pages the job needs, not the whole folder.</li><li>Treat every output as a draft. Check each figure against the source paper.</li><li>Open and read every section, circular or case an AI tool mentions before relying on it. If you can’t find it, delete it.</li><li>A CA reviews anything that goes to a client or a department, and takes responsibility for it.</li><li>If you share something by mistake, tell a partner the same day.</li></ol>
<h2>A plan for four weeks</h2>
<ol><li><b>Week 1: pick one job.</b> Choose something you do every week that has little client data, such as fee reminders. Note how long it takes now.</li><li><b>Week 2: write the instruction once.</b> Give the tool two past examples with names removed, your firm’s tone and the points it must never state. Save the wording where everyone can find it.</li><li><b>Week 3: two people use it.</b> They keep a list of every correction they make.</li><li><b>Week 4: decide.</b> Compare the time, read the corrections, then keep it, fix it or drop it. Only then choose a second job.</li></ol>
<h2>Try this first</h2>
<p>Paste it into the AI tool your firm has approved, with no client details:</p>
<blockquote style="margin:0;padding:16px 18px;border-radius:8px;background:var(--tint)">Write a polite fee reminder from a CA firm to a business client. The invoice is 30 days overdue. Leave [CLIENT], [INVOICE NUMBER], [AMOUNT] and [DUE DATE] as blanks. Keep it under 90 words, in simple English, then give me a Hindi version. Do not mention penalties or legal action.</blockquote>
<h2>What to buy, and what not to</h2>
<p>For GST document chasing, invoice entry and Tally sync, look at products made for that job before you build anything. For drafting, one business account on a general AI tool may be enough to begin with.</p>
<p>If nobody in the firm has time to set this up and keep it going, that is what our <a href="/ca-firms/">CA AI Office</a> service does. The <a href="/ca-firms/#price">prices are here</a>.</p>
</div></section>
${close('Stuck on which job to pick first?', 'Tell us what your team repeats every week. The first call is free, and you get three written ideas.', 'ca', 'Ask us')}` },
];
