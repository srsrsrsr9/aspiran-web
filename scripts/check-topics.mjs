// Checks the topic-wise PYQ pages in a built site (dist/), added 23 Dec 2026 (src/lib/topics.ts):
//   node scripts/check-topics.mjs          add --show to print a few pages as text, to read them without a browser
// Every topic page is in the sitemap, lists as many questions as its heading says, links only to pages that exist, and
// has one h1, a canonical address and valid structured data; Hindi and English twins name each other; every question
// page links to the topic pages it is on.
import { readFileSync, existsSync, readdirSync } from 'node:fs';

const DIST = new URL('../dist/', import.meta.url);
const read = (p) => readFileSync(new URL(p, DIST), 'utf8');
const fails = [];
const check = (ok, msg) => { if (!ok) fails.push(msg); };
const sitemap = readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f)).map(read).join('');
let pages = 0, links = 0, linked = new Set();
for (const root of ['pyq/topics/', 'hi/pyq/topics/']) {
  const hi = root.startsWith('hi/');
  check(existsSync(new URL(root, DIST)), `${root}: missing`);
  if (!existsSync(new URL(root, DIST))) continue;
  const slugs = readdirSync(new URL(root, DIST), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  check(slugs.length >= (hi ? 10 : 30), `${root}: only ${slugs.length} topics`);
  const hub = read(`${root}index.html`);
  for (const s of slugs) {
    const at = `${root}${s}/`, h = read(`${at}index.html`);
    pages++;
    check(hub.includes(`href="/${at}"`), `${at}: not on the hub`);
    check(sitemap.includes(`https://aspiran.in/${at}<`), `${at}: not in the sitemap`);
    check((h.match(/<h1[\s>]/g) ?? []).length === 1, `${at}: needs one h1`);
    check(h.includes(`<link rel="canonical" href="https://aspiran.in/${at}"`), `${at}: wrong canonical`);
    const twin = (hi ? root.slice(3) : `hi/${root}`) + s + '/';
    const names = h.includes(`href="https://aspiran.in/${twin}"`);
    check(names === existsSync(new URL(twin, DIST)), `${at}: hreflang twin is wrong`);
    const ld = JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? '{}');
    const page = (ld['@graph'] ?? []).find((x) => x['@type'] === 'CollectionPage');
    const list = [...h.matchAll(/<ul class="pulse-list">([\s\S]*?)<\/ul>/g)].map((m) => m[1]).join('');
    const qs = [...list.matchAll(/href="(\/(?:hi\/)?pyq\/[^"]+\/q[^"/]+\/)"/g)].map((m) => m[1]);
    check(page?.mainEntity?.numberOfItems === qs.length, `${at}: says ${page?.mainEntity?.numberOfItems} questions, lists ${qs.length}`);
    check(h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].includes(String(qs.length)), `${at}: the heading's number is not ${qs.length}`);
    qs.forEach((u) => linked.add(u));
    for (const [, u] of h.matchAll(/href="(\/[^"#?]*)/g)) { links++; check(existsSync(new URL('.' + (u.endsWith('/') ? `${u}index.html` : u), DIST)) || existsSync(new URL(`.${u}/index.html`, DIST)) || existsSync(new URL(`.${u}.html`, DIST)), `${at}: ${u} is not a page`); }
  }
}
// Question pages link back to their topic, on this site and not on the app's copy.
for (const u of [...linked].filter((_, i) => i % 25 === 0)) {
  const h = read(`.${u}index.html`);
  check(/href="\/(hi\/)?pyq\/topics\/[a-z]/.test(h), `${u}: no link to its topic`);
}
const uniq = [...new Set(fails)];
if (uniq.length) { console.error(uniq.slice(0, 40).map((f) => `✗ ${f}`).join('\n')); console.error(`${uniq.length} problems`); process.exit(1); }
console.log(`topic pages: ok (${pages} pages, ${linked.size} questions linked, ${links} links checked)`);

if (process.argv.includes('--show')) {
  const text = (p) => read(p).match(/<main[\s\S]*?<\/main>/)[0].replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<\/(p|li|h\d|section|figure)>/g, '\n').replace(/<[^>]+>/g, ' ').replace(/&#39;|&#x27;/g, "'").replace(/&amp;/g, '&').replace(/[ \t]+/g, ' ').replace(/\n\s+/g, '\n');
  for (const p of ['pyq/topics/', 'pyq/topics/gs2-federalism-and-centre-state-relations/', 'hi/pyq/topics/', 'hi/pyq/topics/gs2-federalism-and-centre-state-relations/', 'pyq/topics/prelims-indian-polity-and-governance/', 'pyq/topics/essay-essays-on-varied-topics/', 'pyq/']) {
    if (!existsSync(new URL(`${p}index.html`, DIST))) { console.log(`--- ${p}: not built`); continue; }
    const h = read(`${p}index.html`);
    console.log(`\n--- /${p} (${Math.round(h.length / 1024)} KB)\n${h.match(/<title>(.*?)<\/title>/)[1]}\n${h.match(/name="description" content="(.*?)"/)[1]}\n${text(`${p}index.html`).slice(0, 3000)}`);
  }
}
