// The blog. Each post is a folder in src/blog/ with a post.mjs. Add new posts at the top of `posts`, then run: node src/build.mjs
// A post is published when its pull request is merged. Every post is approved by a person first.
import clientQuestions from './blog/ai-client-questions-mtd-update/post.mjs';
import paymentReminders from './blog/ai-payment-reminders-read-replies/post.mjs';
import cvScreening from './blog/ai-cv-screening-with-proof/post.mjs';
import enquiryToQuotation from './blog/ai-agent-enquiry-to-quotation/post.mjs';

const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const code = (text, label) => `<figure class="code${label === 'Instructions' ? ' wrap-text' : ''}"><figcaption>${label}</figcaption><pre tabindex="0"><code>${escape(text)}</code></pre></figure>`;
const posts = [clientQuestions, paymentReminders, cvScreening, enquiryToQuotation].map(p => p({ code }));

for (const p of posts) {
  const missing = ['slug', 'date', 'topic', 'minutes', 'title', 'desc', 'body'].filter(k => !p[k]);
  if (missing.length) throw new Error(`Blog post "${p.slug}" needs: ${missing.join(', ')}`);
}
const day = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const blogPages = ({ close }) => [
{ path: '/blog/', crumb: 'Blog', title: 'AI agents explained, with steps to build them | Forgenbit', desc: 'Practical posts on AI agents at work: what companies are doing, which tools to use, and how to build a small version yourself.',
  body: `
<section class="band dark phead"><div class="wrap"><h1>AI at work, with the steps to build it</h1><p class="lead">Each post takes one job, looks at how companies use AI for it today, then shows you the tools and the steps.</p></div></section>
<section class="band"><div class="wrap"><ul class="posts">
${posts.map(p => `<li><a href="/blog/${p.slug}/"><p class="who">${p.topic}</p><h2>${p.title}</h2><p>${p.desc}</p><p class="note"><time datetime="${p.date}">${day(p.date)}</time>, ${p.minutes} minute read</p></a></li>`).join('\n')}
</ul></div></section>
${close('Which job should we write about next?', 'Tell us what your team repeats every week. It may become the next post.', 'unsure', 'Suggest a job')}` },
...posts.map(p => ({ path: `/blog/${p.slug}/`, parent: ['/blog/', 'Blog'], crumb: p.title, article: [p.title, p.date], title: `${p.title} | Forgenbit`, desc: p.desc,
  body: `
<section class="band dark phead post"><div class="wrap"><p><a href="/blog/">Blog</a></p><h1>${p.title}</h1><p class="lead">${p.desc}</p><p class="note"><time datetime="${p.date}">${day(p.date)}</time>, ${p.minutes} minute read</p></div></section>
<section class="band"><div class="wrap prose article">${p.body}</div></section>
${close('Have a job like this one?', 'Tell us what your team does by hand today. The first call is free, and you get three written ideas.', 'scan')}` })),
];
