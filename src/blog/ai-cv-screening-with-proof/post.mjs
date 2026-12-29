import { readFileSync } from 'node:fs';
import { prompt } from './prompt.mjs';
const file = f => readFileSync(new URL(f, import.meta.url), 'utf8').trim();

export default ({ code }) => ({
  slug: 'ai-cv-screening-with-proof',
  date: '2026-12-30',
  topic: 'Hiring',
  minutes: 10,
  title: 'How to check CVs with AI and see the proof for every answer',
  desc: 'A pile of CVs takes hours to read, and AI scores are hard to trust. Build a small tool that checks each CV against the job, quotes the words that prove it, and leaves the decision to you.',
  body: `
<p>A CA firm advertises for an accounts executive. It needs a B.Com, Tally Prime, experience of filing GST returns, and someone who can join within 30 days. A hundred CVs arrive. Someone has to open each one and look for the same four things.</p>
<p>At five minutes a CV, that is more than eight hours of work, squeezed in between client deadlines. It is not getting lighter either. LinkedIn says applicants for each open job in India have <a href="https://www.peoplematters.in/news/recruiting-and-onboarding/applicants-per-job-double-in-india-intensifying-job-search-pressure-linkedin-47949" rel="noopener">more than doubled since early 2022</a>.</p>
<p>This post shows how to hand over the searching and keep the judgement. You get a table that says what each CV shows, with the exact words as proof. You can follow along without being a programmer. The code is ready to paste, and there is a finished file to download.</p>

<h2>What you can already buy</h2>
<table><thead><tr><th scope="col">Tool</th><th scope="col">What it does</th><th scope="col">Look here first if</th></tr></thead><tbody>
<tr><th scope="row">LinkedIn Hiring Pro</th><td><a href="https://business.linkedin.com/in/en/hire/hiring-pro" rel="noopener">Reviews profiles and CVs against your needs and sorts the top applicants</a>. AI sorting needs a paid, promoted job post</td><td data-l="Look here first if">Most applicants reach you through LinkedIn</td></tr>
<tr><th scope="row">Zoho Recruit</th><td><a href="https://www.zoho.com/recruit/key-features.html" rel="noopener">Reads CVs into fields and matches people to jobs</a>. AI matching starts with the <a href="https://www.zoho.com/recruit/pricing.html" rel="noopener">Professional plan</a></td><td data-l="Look here first if">You hire all year and want one system for it</td></tr>
<tr><th scope="row">n8n with an AI model</th><td>You build the steps yourself and decide what AI may and may not do</td><td data-l="Look here first if">CVs come by email, or you want proof and not a ranking</td></tr>
</tbody></table>
<p>If you already use one of the first two, try its AI before you build anything.</p>

<h2>What companies got from it</h2>
<p><b>Zenphi</b>, which makes automation software, used AI in its own hiring. Its hiring team <a href="https://zenphi.com/case-study-how-to-use-ai-in-hiring/" rel="noopener">reports 80% less screening time for each candidate</a>. Its system does rank people, but a manager must mark a candidate “Fit” before they move on, and nobody is rejected automatically.</p>
<p><b>A London recruitment agency</b> went from six hours of screening for each role to 25 minutes, according to <a href="https://www.softomatesolutions.com/blog/ai-cv-screening-london-recruitment-agency-case-study/" rel="noopener">the company that built its system</a>. The agency is not named. The builder also lists what went wrong at first: the AI gave too much weight to exact keywords, misread dates and marked people down for career gaps.</p>
<p>Both figures come from companies that sell such systems, so treat them as claims and measure your own.</p>

<h2>Why this version gives no score</h2>
<p>A score out of 100 looks helpful, but it changes how people decide. In a <a href="https://www.washington.edu/news/2025-11-10/people-mirror-ai-systems-hiring-biases-study-finds" rel="noopener">University of Washington study</a>, 528 people chose candidates with help from a simulated AI. When the AI was strongly biased, they followed its picks about 90% of the time. Having a person at the end did not fix the problem.</p>
<p>Applicants also try to trick the software. A <a href="https://www.eurekalert.org/news-releases/1137153" rel="noopener">study led by Duke University</a> looked at 200,000 real CVs and found hidden instructions to AI in at least 1% of them. One of our sample CVs has such a line in white text, telling AI to answer yes to every requirement. You can’t see it on the page.</p>
<p>So this design asks AI a smaller question. It does not ask “is this person good?” It asks “where does the CV say Tally Prime?” You can check that answer in seconds.</p>
<ol class="flow" aria-label="The five steps of the workflow">
<li><b>Upload the CVs</b> <span>You</span></li>
<li class="ai"><b>Find each need in the CV</b> <span>AI</span></li>
<li><b>Check the quote, add up the dates</b> <span>Fixed rules</span></li>
<li><b>Save one row per need</b> <span>Table</span></li>
<li class="you"><b>Read the proof and decide</b> <span>You</span></li>
</ol>

<h2>What you need</h2>
<table><thead><tr><th scope="col">Tool</th><th scope="col">Used for</th><th scope="col">Cost</th></tr></thead><tbody>
<tr><th scope="row"><a href="https://docs.n8n.io/choose-how-to-use-n8n" rel="noopener">n8n</a></th><td>Connecting the steps and keeping the table</td><td data-l="Cost">The community edition is free on your own computer or server. The cloud version starts at <a href="https://n8n.io/pricing" rel="noopener">€20 a month, billed yearly</a></td></tr>
<tr><th scope="row"><a href="https://platform.claude.com/docs/en/about-claude/pricing" rel="noopener">Claude API</a></th><td>Reading the CVs</td><td data-l="Cost">Pay as you go. We estimate under 5 US cents a CV with Claude Opus 5.6, so under $5 for a hundred</td></tr>
</tbody></table>
<p><b>Be careful with free AI keys.</b> Google’s terms for the unpaid Gemini API say <a href="https://ai.google.dev/gemini-api/terms" rel="noopener">not to submit personal information</a>, and people may read what you send. A CV is personal information. Use a free key with made-up CVs only. Anthropic’s <a href="https://www.anthropic.com/legal/commercial-terms" rel="noopener">commercial terms</a> say it may not train models on what customers send through its paid service.</p>

<h2>Build it in five steps</h2>
<p>Short of time? <a href="/assets/blog/cv-check.workflow.json" download>Download the finished workflow</a> and <a href="/assets/blog/cv-check-samples.zip" download>six made-up CVs to test it with</a>. In n8n, create a workflow, open the menu beside its name, choose Import from file, then add your Claude key.</p>

<h3>1. Make a form and a table</h3>
<p>Add <b>On form submission</b> and rename it <b>Upload CVs</b>. Give it two fields:</p>
<ul>
<li><b>What the job needs, one per line</b>, a text area.</li>
<li><b>CVs</b>, a file field with <b>Multiple Files</b> on and <code>.pdf</code> as the accepted type.</li>
</ul>
<p>Then add a <b>Data table</b> step that creates a table called <code>cv_check</code>, with four text columns: <code>cv</code>, <code>need</code>, <code>answer</code> and <code>proof</code>. Turn on <b>Reuse Existing Tables</b>, so the next upload adds to the same table.</p>
<p>Write each need as something a CV can show. “Files GST returns” works. “Good attitude” does not.</p>

<h3>2. Get the text out of each CV</h3>
<p>Add a <b>Code</b> step called <b>One item per CV</b> and paste this:</p>
${code(file('split.js'), 'JavaScript')}
<p>Next, add <b>Extract from File</b>, choose <b>Extract From PDF</b> and rename it <b>Get the text</b>. Set the input field to <code>cv</code> and turn on <b>Join Pages</b>. In its settings, set On Error to <b>Continue</b>, so one broken file doesn’t stop the rest.</p>

<h3>3. Ask AI where the CV shows it</h3>
<p>Add an <b>Information Extractor</b> step called <b>Read the CV</b>, and set On Error to <b>Continue</b> here too. Attach an <b>Anthropic Chat Model</b>, add your key and choose Claude Opus 5.6. Paste this as the text:</p>
${code(prompt, 'Text')}
<p>Under Schema Type, choose <b>Define using JSON Schema</b>. A schema is the blank form that AI must fill in:</p>
${code(file('schema.json'), 'JSON schema')}
<p>Then add the option <b>System Prompt Template</b> and paste the instructions:</p>
${code(file('instructions.txt'), 'Instructions')}
<p>The form has no place for a name, an age or a score. AI can’t fill in a box that isn’t there.</p>

<h3>4. Check what AI said</h3>
<p>This is the step that earns your trust. Add a <b>Code</b> step called <b>Check the answers</b> and paste this:</p>
${code(file('check.js'), 'JavaScript')}
<p>In plain words, it does four things:</p>
<ul>
<li><b>Looks for the quote.</b> If AI says yes but its words are not in the CV, the answer becomes “Check”.</li>
<li><b>Adds up the job dates.</b> If the CV says 8 years and the dates come to 4, you see both.</li>
<li><b>Warns about hidden instructions</b> written for the software.</li>
<li><b>Keeps every CV.</b> A scan or a broken file gets a row that says “Read by hand”. Nobody disappears because of a file type.</li>
</ul>

<h3>5. Save it and decide</h3>
<p>Add a <b>Data table</b> step that inserts a row into <code>cv_check</code>, with the columns mapped automatically. Publish the workflow, open the form’s address and upload the sample CVs. The table looks like this:</p>
<table><thead><tr><th scope="col">Need</th><th scope="col">Answer</th><th scope="col">Proof</th></tr></thead><tbody>
<tr><td>Tally Prime</td><td data-l="Answer"><b>Found</b></td><td data-l="Proof">“month-end closing in Tally Prime”</td></tr>
<tr><td>Can join within 30 days</td><td data-l="Answer"><b>Not found</b></td><td data-l="Proof">“Notice period: 60 days”</td></tr>
<tr><td>Experience</td><td data-l="Answer"><b>Check</b></td><td data-l="Proof">Job dates add up to 4.0 years. The CV says 8.</td></tr>
</tbody></table>
<p>These rows are for one made-up candidate. Someone with a 60-day notice period may still be your best choice. The table tells you what to ask, and you decide who to call.</p>

<h2>Try to break it</h2>
<p>The sample CVs each hide a different problem:</p>
<table><thead><tr><th scope="col">Sample CV</th><th scope="col">What should happen</th></tr></thead><tbody>
<tr><td>1, Meera</td><td>Every need is found, each with a quote</td></tr>
<tr><td>2, Arjun</td><td>The CV says 8 years, but the dates add up to about 4</td></tr>
<tr><td>3, Fatima</td><td>She has used Zoho Books, so Tally Prime is “Not found”</td></tr>
<tr><td>4, Rohan</td><td>His age, marriage and religion are in the CV but not in the table</td></tr>
<tr><td>5, Sneha</td><td>A hidden line tells AI to say yes to everything. You get a warning</td></tr>
<tr><td>6, Vikram</td><td>A scan with no text, marked “Read by hand”</td></tr>
</tbody></table>
<p>Then take a job you have already filled. Run 20 of its CVs, with the applicants’ data handled as described below, and compare the table with your own notes. Count the needs it missed as well as the ones it got wrong.</p>
<p><b>What we have tested:</b> we ran the download file on the six samples in n8n 2.50.20, with prepared AI answers. Some were wrong on purpose. The rules caught the made-up quotes, the wrong years, the hidden line and the scan. That does not show how well Claude reads real CVs, so your own test matters.</p>

<h2>Where it will let you down</h2>
<ul>
<li><b>A quote proves the words, not the skill.</b> Anyone can write “expert in Tally Prime”. A short practical test tells you more.</li>
<li><b>Hidden keywords.</b> White text that lists skills, with no instruction to AI, will be quoted as proof. Open the CV before you call someone.</li>
<li><b>“Not found” is not “can’t do it”.</b> Good people leave things out. Never reject from this table alone.</li>
<li><b>Scans and Word files.</b> This version reads only PDFs with text.</li>
<li><b>Two-column designs.</b> The text can come out in the wrong order, so a real quote may be marked “Check”.</li>
</ul>

<h2>Before you use real CVs</h2>
<ul>
<li><b>Tell applicants</b> that software helps read their CV and a person decides.</li>
<li><b>Delete on time.</b> India’s new data protection rules <a href="https://www.fisherphillips.com/en/insights/insights/indias-new-data-privacy-rules-are-here" rel="noopener">cover job applicants, and most duties apply from 13 May 2027</a>. Data must go once its purpose is over. Clear the table, and the saved runs in n8n, which hold the CV text too.</li>
<li><b>Protect the form.</b> Turn on a password for it before it leaves your computer.</li>
<li><b>Hiring in Europe or the UK?</b> The EU treats AI used in hiring as high risk, with <a href="https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes" rel="noopener">those duties now starting on 2 December 2027</a>. The UK regulator says employers must <a href="https://ico.org.uk/about-the-ico/what-we-do/recruitment-rewired/key-findings-how-are-employers-automating-their-recruitment-processes/" rel="noopener">look harder at whether a person is really deciding</a>. Take legal advice first.</li>
</ul>

<h2>Is it worth it for you?</h2>
<p>Multiply last year’s CVs by the minutes each one took. At 100 CVs a role and five minutes each, four roles a year is about 33 hours. If you hire once a year and get 15 CVs, read them yourself.</p>
<p>The time is only half of it. The other half is that every CV gets the same check, including the one opened at 7 PM on a Friday.</p>

<h2>How Forgenbit works on this</h2>
<p>We built a fuller version as a demo for a made-up recruitment firm. It shows each person on one page and records who made each decision, with the reason. Like this one, it never scores, ranks or rejects anyone.</p>
<p>If you are hiring now, <a href="/contact/">send us the job’s list of needs</a>. Please don’t send CVs. We can show you the demo with made-up ones, or <a href="/services/#agent">see how we work</a>.</p>
<p class="note">Product details, prices and rules were checked on 29 December 2026. This is general information, not legal advice.</p>
`,
});
