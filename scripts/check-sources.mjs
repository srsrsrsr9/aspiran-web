// Checks in a built site (dist/) every past paper's source line, in English and Hindi (31 Dec 2026):
//   node scripts/check-sources.mjs          add --show to print each line that has a source without a link
// UPSC rebuilt its site on 19 Nov 2026 and took its old files down. No page may link to them; every page still names UPSC as the source;
// the Prelims papers of 2016 and 2017 link to UPSC's own list, which is the only way to them.
import { existsSync, readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const papers = JSON.parse(readFileSync(new URL('src/data/site-content.json', root), 'utf8')).papers ?? [];
const LIST = 'https://www.upsc.gov.in/previous-exam-details/';
const DEAD = /upsc\.gov\.in\/(sites\/default\/files|questionpaper)\//;
const fails = [];
let listed = 0, bare = 0;
for (const p of papers) {
  const slug = `${p.exam}-${p.year}-${p.paper === 'prelims' ? 'gs1' : p.paper}`;
  for (const at of [`/pyq/${slug}/`, `/hi/pyq/${slug}/`]) {
    const file = new URL(`dist${at}index.html`, root);
    if (at.startsWith('/hi/') && !existsSync(file)) continue;
    const html = readFileSync(file, 'utf8');
    if (DEAD.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) fails.push(`${at}: links to a file UPSC has taken down`);
    const line = html.match(/<p class="small">(?:Source|स्रोत): [\s\S]*?<\/p>/)?.[0] ?? '';
    const text = line.replace(/<[^>]+>/g, '').replace(/&#39;/g, "'");
    if (p.sourceUrl && !text.includes('UPSC')) fails.push(`${at}: doesn't name UPSC as the source`);
    if (p.key?.url && !/answer key|आंसर-की/.test(text)) fails.push(`${at}: doesn't name UPSC's answer key`);
    const links = [...line.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    if (p.exam === 'prelims' && (p.year === 2016 || p.year === 2017) && DEAD.test(p.sourceUrl)) {
      if (links[0] !== LIST || !text.includes(`Preliminary ${p.year}`)) fails.push(`${at}: doesn't lead to UPSC's list and its ${p.year} exam`);
      listed++;
    }
    const without = 1 + (p.key?.url ? 1 : 0) - links.length;
    if (without > 0) { bare += without; if (process.argv.includes('--show')) console.log(`${at}: ${text} [${links.join(' ') || 'no link'}]`); }
  }
}
if (fails.length) { console.error(fails.join('\n')); process.exit(1); }
console.log(`sources: ok (${papers.length} papers; ${listed} pages lead to UPSC's list; ${bare} sources named without a link)`);
