// Checks in a built site (dist/) that every CSAT question asked about a passage, clues or a table shows it (31 Dec 2026):
//   node scripts/check-passages.mjs          add --show to print one page of each kind as text
// Until then 110 questions of 2016 to 2018 stood on the site without the text they ask about.
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const papers = JSON.parse(readFileSync(new URL('src/data/site-content.json', root), 'utf8')).papers ?? [];
const plain = (h) => h.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const squash = (t) => t.replace(/ \| /g, ' ').replace(/\s+/g, '');
const article = (h) => h.match(/<article class="card pyq[\s\S]*?<\/article>/)?.[0] ?? '';
const fails = [];
let n = 0, texts = 0;
for (const p of papers) {
  const has = new Map((p.passages ?? []).map((x) => [x.id, x.en.text]));
  const slug = `${p.exam}-${p.year}-${p.paper === 'prelims' ? 'gs1' : p.paper}`;
  for (const q of p.questions) {
    if (!q.passage) continue;
    n++;
    const at = `/pyq/${slug}/q${q.n}/`, text = has.get(q.passage);
    if (!text) { fails.push(`${at}: its passage ${q.passage} is not in the feed`); continue; }
    const card = article(readFileSync(new URL(`dist${at}index.html`, root), 'utf8'));
    if (!squash(plain(card)).includes(squash(text))) fails.push(`${at}: the page doesn't show its whole passage`);
    if (!/<details class="pyq-passage" open/.test(card)) fails.push(`${at}: the passage is folded on its own page`);
  }
  if (!has.size) continue;
  // On the whole paper each text is open once, at the first question asked about it.
  const page = readFileSync(new URL(`dist/pyq/${slug}/index.html`, root), 'utf8');
  const open = (page.match(/<details class="pyq-passage" open/g) ?? []).length;
  if (open !== has.size) fails.push(`/pyq/${slug}/: ${open} open passages for ${has.size} texts`);
  texts += has.size;
}
if (fails.length) { console.error(fails.slice(0, 40).map((f) => `✗ ${f}`).join('\n')); console.error(`${fails.length} problems`); process.exit(1); }
console.log(`passages: ok (${n} questions, ${texts} texts)`);
if (process.argv.includes('--show')) for (const u of ['prelims-2017-csat/q76', 'prelims-2018-csat/q74', 'prelims-2016-csat/q21']) {
  try { console.log(`\n--- /pyq/${u}/\n` + plain(article(readFileSync(new URL(`dist/pyq/${u}/index.html`, root), 'utf8'))).replace(/\s+/g, ' ').slice(0, 1500)); } catch { /* not in the feed */ }
}
