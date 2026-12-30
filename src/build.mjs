// Builds the site's HTML pages from src/pages.mjs. Run: node src/build.mjs
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, EMAIL, social, socialLinks } from './pages.mjs';
import { useCases, offers } from './use-cases.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://forgenbit.com';
// The address changes whenever the file does, so a returning visitor never gets a new page with an old stylesheet.
const asset = f => `/assets/${f}?v=${createHash('sha256').update(readFileSync(join(root, 'assets', f))).digest('hex').slice(0, 8)}`;
const CSS = asset('site.css'), JS = asset('site.js');
const nav = [['/services/', 'Services'], ['/use-cases/', 'Use cases'], ['/portfolio/', 'Portfolio'], ['/ca-firms/', 'For CA firms'], ['/how-we-work/', 'How we work'], ['/pricing/', 'Pricing'], ['/blog/', 'Blog'], ['/about/', 'About']];
const mark = '<svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2 29 9.5v13L16 30 3 22.5v-13z" fill="#ff8fa3"/><path d="M16 9l6 3.5v7L16 23l-6-3.5v-7z" fill="#1a0f1f"/><circle cx="16" cy="16" r="2.6" fill="#ff8fa3"/></svg>';
const links = path => nav.map(([h, t]) => `<a href="${h}"${h === path ? ' aria-current="page"' : ''}>${t}</a>`).join('');

// Facts about the page for search engines (schema.org). Keep them to what the page itself says.
const org = { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Forgenbit', url: `${SITE}/`, logo: `${SITE}/assets/logo.png`, email: EMAIL,
  description: 'Forgenbit designs, builds and runs AI agents and automations for accounting firms and small businesses.',
  address: { '@type': 'PostalAddress', addressCountry: 'IN' }, sameAs: social.map(s => s[1]) };
const facts = ({ path, desc, crumb, parent, service, article }) => {
  const graph = path === '/' ? [org, { '@type': 'WebSite', '@id': `${SITE}/#site`, name: 'Forgenbit', alternateName: ['forgenbit', 'forgenbit.com'], url: `${SITE}/`, publisher: { '@id': org['@id'] } }] : [];
  if (crumb) graph.push({ '@type': 'BreadcrumbList', itemListElement: [['/', 'Home'], ...(parent ? [parent] : []), [path, crumb]].map(([p, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + p })) });
  if (service) graph.push(org, { '@type': 'Service', name: service[0], description: desc, url: SITE + path, provider: { '@id': org['@id'] },
    offers: [['INR', service[1]], ['USD', service[2]]].map(([priceCurrency, price]) => ({ '@type': 'Offer', price, priceCurrency, url: SITE + path })) });
  if (article) graph.push(org, { '@type': 'Article', headline: article[0], datePublished: article[1], description: desc, mainEntityOfPage: SITE + path, image: `${SITE}/assets/share.png`, author: { '@id': org['@id'] }, publisher: { '@id': org['@id'] } });
  return graph.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>\n` : '';
};

// Links to other websites open in a new tab. Links within forgenbit.com open in the same tab.
const newTabs = html => html.replace(/<a (?=[^>]*\bhref="https?:\/\/(?!forgenbit\.com\b))(?![^>]*\btarget=)([^>]*)>/g,
  (_, attrs) => `<a ${attrs} target="_blank"${/\brel=/.test(attrs) ? '' : ' rel="noopener"'}>`);

const layout = p => { const { path, title, desc, body, noindex } = p; return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${path}">`}
<meta property="og:type" content="${p.article ? 'article' : 'website'}">
<meta property="og:site_name" content="Forgenbit">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}/assets/share.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1a0f1f">
<link rel="icon" href="/favicon.png" sizes="192x192" type="image/png">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/favicon.png">
<link rel="preload" href="/assets/fonts/inter-tight.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${CSS}">
${facts(p)}</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
  <a class="logo" href="/">${mark}forgenbit</a>
  <nav aria-label="Main">${links(path)}</nav>
  <a class="btn" href="/contact/">Book a call</a>
  <details><summary>Menu</summary><nav aria-label="Menu">${links(path)}</nav></details>
</div></header>
<main id="main">
${body}
</main>
<footer class="site"><div class="wrap">
  <div class="g">
    <div><a class="logo" href="/">${mark}forgenbit</a><p>AI agents and automations, designed, built and run for accounting firms and small businesses. Based in India, working with clients in India and overseas.</p></div>
    <div><h3>What we do</h3><a href="/services/">Services</a><br><a href="/use-cases/">Use cases</a><br><a href="/portfolio/">Portfolio</a><br><a href="/ca-firms/">CA AI Office</a><br><a href="/pricing/">Pricing</a></div>
    <div><h3>Who we help</h3><a href="/ca-firms/">CA firms</a><br><a href="/interior-designers/">Interior designers</a><br><a href="/distributors/">Distributors</a><br><a href="/whatsapp-ai-assistant/">WhatsApp AI assistant</a><br><a href="/ca-firms/ai-guide/">AI guide for CA firms</a></div>
    <div><h3>Company</h3><a href="/about/">About</a><br><a href="/blog/">Blog</a><br><a href="/how-we-work/">How we work</a><br><a href="/privacy/">Privacy</a></div>
    <div><h3>Contact</h3><a href="mailto:${EMAIL}">${EMAIL}</a><br><a href="/contact/">Send an enquiry</a></div>
  </div>
  <div class="end"><span>© 2026 Forgenbit</span><span>Forge your AI workforce</span>${socialLinks}</div>
</div></footer>
<script src="${JS}"></script>
</body>
</html>
`; };

// Stop the build if a use case is incomplete.
const seen = new Set();
for (const u of useCases) {
  const missing = ['id', 'added', 'who', 'title', 'problem', 'build', 'person'].filter(k => !u[k]);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(u.added)) missing.push('added as YYYY-MM-DD');
  if (u.audience === 'company' ? !offers[u.offer] : u.audience !== 'person' || !u.prompt) missing.push('audience with its offer or prompt');
  if (u.source && !/^https:\/\//.test(u.source[1])) missing.push('https source link');
  if (seen.has(u.id)) missing.push('unique id');
  if (missing.length) throw new Error(`Use case "${u.id}" needs: ${missing.join(', ')}`);
  seen.add(u.id);
}

// The sitemap gives the date each page's own content last changed. Changes to the shared header or footer, or to how links open, don't count.
const main = html => (html.match(/<title>.*?<\/title>|<meta name="description".*?>|<main[\s\S]*<\/main>/g) ?? []).join('\n').replace(/ target="_blank"| rel="noopener"/g, '');
const sitemap = join(root, 'sitemap.xml');
const dates = Object.fromEntries([...(existsSync(sitemap) ? readFileSync(sitemap, 'utf8') : '').matchAll(/<loc>(.*?)<\/loc><lastmod>(.*?)<\/lastmod>/g)].map(m => [m[1], m[2]]));
const today = new Date().toISOString().slice(0, 10);

for (const p of pages) {
  const file = join(root, p.file ?? join(p.path, 'index.html'));
  const html = newTabs(layout(p)), old = existsSync(file) ? readFileSync(file, 'utf8') : '';
  p.changed = main(old) === main(html) && dates[SITE + p.path] || today;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}
const urls = [...pages.filter(p => !p.noindex).map(p => [p.path, p.changed]), ['/demos/site-update/'], ['/demos/lead-follow-up/']];
writeFileSync(sitemap, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([p, d]) => `  <url><loc>${SITE}${p}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(root, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages`);
