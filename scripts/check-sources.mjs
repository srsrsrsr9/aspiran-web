// Checks in a built site (dist/) that the Prelims papers of 2016 and 2017 link to UPSC's own list (31 Dec 2026):
//   node scripts/check-sources.mjs          add --show to list every link that still points at UPSC's old file addresses
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const papers = JSON.parse(readFileSync(new URL('src/data/site-content.json', root), 'utf8')).papers ?? [];
const LIST = 'https://www.upsc.gov.in/previous-exam-details/';
const fails = [], old = [];
let n = 0;
for (const p of papers) {
  const slug = `${p.exam}-${p.year}-${p.paper === 'prelims' ? 'gs1' : p.paper}`;
  const line = readFileSync(new URL(`dist/pyq/${slug}/index.html`, root), 'utf8').match(/<p class="small">Source: [\s\S]*?<\/p>/)?.[0] ?? '';
  const links = [...line.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  if (p.exam === 'prelims' && (p.year === 2016 || p.year === 2017)) {
    n++;
    if (links[0] !== LIST && links[0]?.includes('/sites/default/files/')) fails.push(`/pyq/${slug}/: its paper links to ${links[0]}, which no longer opens`);
    if (links[0] === LIST && !line.includes(`Preliminary ${p.year}`)) fails.push(`/pyq/${slug}/: the link to UPSC's list doesn't say which exam to look for`);
  }
  for (const u of links) if (/upsc\.gov\.in\/(sites\/default\/files|questionpaper)\//.test(u)) old.push(`/pyq/${slug}/ ${u}`);
  if (process.argv.includes('--show') && links[0] === LIST) console.log(`/pyq/${slug}/: ${line.replace(/<[^>]+>/g, '')}`);
}
if (process.argv.includes('--show')) console.log(old.join('\n'));
if (fails.length) { console.error(fails.join('\n')); process.exit(1); }
console.log(`sources: ok (${n} papers of 2016 and 2017; ${old.length} links elsewhere still use UPSC's old addresses)`);
