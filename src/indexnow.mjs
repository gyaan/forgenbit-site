// Tells Bing and the other IndexNow search engines (not Google) which pages changed in the last two days.
// Runs by itself after each publish: .github/workflows/indexnow.yml. The key is public by design and must match /<key>.txt.
import { readFileSync } from 'node:fs';

const key = '4a6988be8570419c4287989369cccf65', host = 'forgenbit.com';
const since = new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10);
const sitemap = readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8');
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc><lastmod>(.*?)<\/lastmod>/g)].filter(m => m[2] >= since).map(m => m[1]);
if (process.argv.includes('--dry-run') || !urlList.length) {
  console.log(urlList.length ? urlList.join('\n') : 'No pages changed in the last two days');
} else {
  const res = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host, key, urlList }) });
  console.log(`IndexNow answered ${res.status} for ${urlList.length} pages`);
  if (!res.ok) process.exit(1);
}
