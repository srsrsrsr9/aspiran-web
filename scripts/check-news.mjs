// Checks the news-app pieces in a built site (dist/), added 20 Dec 2026 (src/lib/news.ts):
//   node scripts/check-news.mjs            checks dist/ as built
//   node scripts/check-news.mjs --rebuild  builds twice "as of" a moment from the saved content (NEWS_NOW) and checks
//                                          that the news sitemap keeps only the last 48 hours, then checks dist/.
// What it checks: both RSS feeds parse and carry full text, pictures and dates; the news sitemap's entries are real
// pages with the publication name Google sees; every current-affairs day page has a byline, a time, a 1200×675
// picture and NewsArticle data; robots.txt names the news sitemap; the About pages say how the cards are made.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execSync } from 'node:child_process';

const DIST = new URL('../dist/', import.meta.url);
const read = (p) => readFileSync(new URL(p, DIST), 'utf8');
const fails = [];
const check = (ok, msg) => { if (!ok) fails.push(msg); };
const tags = (x, t) => [...x.matchAll(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`, 'g'))].map((m) => m[1]);
const pngSize = (p) => { const b = readFileSync(new URL(p, DIST)); return b.toString('ascii', 1, 4) === 'PNG' ? [b.readUInt32BE(16), b.readUInt32BE(20)] : null; };
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+05:30$/;

function build(now) {
  execSync('npx astro build', { cwd: new URL('..', import.meta.url), env: { ...process.env, NEWS_NOW: now }, stdio: 'ignore' });
}

/** The news sitemap as of `now` must hold exactly the days first published in the 48 hours before it. */
function windowCheck() {
  const data = JSON.parse(readFileSync(new URL('../src/data/site-content.json', import.meta.url), 'utf8'));
  const days = [...new Set(data.briefs.map((b) => b.day))].sort().reverse();
  if (days.length < 2) return check(false, 'window: the saved content has fewer than two days');
  const [d0] = days;
  const now = `${d0}T12:00:00+05:30`;
  build(now);
  const s = read('news-sitemap.xml');
  const locs = tags(s, 'loc').filter((u) => /current-affairs\//.test(u));
  const want = days.filter((d) => { const t = Date.parse(`${d}T07:15:00+05:30`); return t <= Date.parse(now) && Date.parse(now) - t <= 48 * 3600e3; });
  check(locs.some((u) => u.endsWith(`/current-affairs/${d0}/`)), `window: ${d0} missing from the news sitemap as of ${now}`);
  for (const u of locs) check(want.some((d) => u.endsWith(`/current-affairs/${d}/`)), `window: ${u} is older than 48 hours as of ${now}`);
  // Before the day's 07:15 build, that day is not in the feed or the news sitemap yet.
  build(`${d0}T07:00:00+05:30`);
  check(!read('news-sitemap.xml').includes(`/current-affairs/${d0}/`), `window: ${d0} listed before 07:15 IST`);
  check(!read('current-affairs/feed.xml').includes(`/current-affairs/${d0}/`), `window: ${d0} in the feed before 07:15 IST`);
  console.log(`news sitemap window: ok (${locs.length} pages as of ${now})`);
  build(now);
}

if (process.argv.includes('--rebuild')) windowCheck();

// Feeds
for (const f of ['current-affairs/feed.xml', 'hi/current-affairs/feed.xml']) {
  if (!existsSync(new URL(f, DIST))) { check(false, `${f}: missing`); continue; }
  const x = read(f);
  check(x.startsWith('<?xml') && x.includes('<rss version="2.0"'), `${f}: not RSS 2.0`);
  check(x.includes(`<atom:link href="https://aspiran.in/${f}" rel="self"`), `${f}: no self link`);
  const items = tags(x, 'item');
  check(items.length > 0, `${f}: no items`);
  for (const it of items) {
    const link = tags(it, 'link')[0] ?? '';
    const page = link.replace('https://aspiran.in/', '') + 'index.html';
    check(existsSync(new URL(page, DIST)), `${f}: ${link} is not a page`);
    check(!Number.isNaN(Date.parse(tags(it, 'pubDate')[0])), `${f}: ${link} bad pubDate`);
    check(/<content:encoded><!\[CDATA\[[\s\S]*<h2>/.test(it), `${f}: ${link} has no full text`);
    const pic = it.match(/<media:content url="https:\/\/aspiran\.in\/([^"]+)"/)?.[1];
    check(pic && existsSync(new URL(pic, DIST)), `${f}: ${link} picture missing`);
    check(!/<script|<style/i.test(it), `${f}: ${link} carries a script or style`);
  }
  // Escaping: every & in the feed outside CDATA starts an entity.
  const outside = x.replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, '');
  check(!/&(?!(amp|lt|gt|quot|apos|#\d+);)/.test(outside), `${f}: unescaped &`);
}

// Day pages: no typed bullet left in a list, and a practice question is promised only when the page has one (25 Dec 2026).
let dayPages = 0;
for (const [dir, promise] of [['current-affairs', 'a question to check yourself'], ['hi/current-affairs', 'ख़ुद को परखने वाले सवाल']]) {
  for (const d of readdirSync(new URL(`${dir}/`, DIST)).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x))) {
    const x = read(`${dir}/${d}/index.html`), lede = x.match(/<p class="lede"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '';
    dayPages++;
    check(!/<li[^>]*>\s*[*•·▪‣–—-]\s/.test(x), `${dir}/${d}: a list line starts with a typed bullet`);
    check(lede.includes(promise) === /class="mcq"/.test(x), `${dir}/${d}: the opening line ${lede.includes(promise) ? 'promises a question the page does not have' : 'does not mention its question'}`);
  }
}
check(dayPages > 0, 'no day pages');
console.log(`day pages: ${dayPages} checked`);

// News sitemap
const ns = existsSync(new URL('news-sitemap.xml', DIST)) ? read('news-sitemap.xml') : '';
check(ns.includes('xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"'), 'news-sitemap.xml: missing or no news namespace');
for (const u of tags(ns, 'url')) {
  const loc = tags(u, 'loc')[0];
  check(existsSync(new URL(loc.replace('https://aspiran.in/', '') + 'index.html', DIST)), `news-sitemap: ${loc} is not a page`);
  check(tags(u, 'news:name')[0] === 'Aspiran', `news-sitemap: ${loc} publication name`);
  check(/^(en|hi)$/.test(tags(u, 'news:language')[0]), `news-sitemap: ${loc} language`);
  check(ISO.test(tags(u, 'news:publication_date')[0]), `news-sitemap: ${loc} date`);
}
check(tags(ns, 'url').length <= 1000, 'news-sitemap: over 1000 entries');
check(read('robots.txt').includes('Sitemap: https://aspiran.in/news-sitemap.xml'), 'robots.txt: news sitemap not named');

// Day pages
let pages = 0;
for (const pre of ['', 'hi/']) {
  const dir = new URL(`${pre}current-affairs/`, DIST);
  for (const d of readdirSync(dir).filter((n) => /^\d{4}-\d{2}-\d{2}$/.test(n))) {
    pages++;
    const h = readFileSync(new URL(`${d}/index.html`, dir), 'utf8');
    const where = `${pre}current-affairs/${d}`;
    check(/class="small byline"/.test(h) && /rel="author"/.test(h), `${where}: no byline`);
    check(h.includes(`<time datetime="${d}T07:15:00+05:30"`), `${where}: no time`);
    check(h.includes(`<meta property="og:image" content="https://aspiran.in/og/ca/${d}.png">`), `${where}: og:image`);
    const size = existsSync(new URL(`og/ca/${d}.png`, DIST)) ? pngSize(`og/ca/${d}.png`) : null;
    check(size && size[0] === 1200 && size[1] === 675, `${where}: picture is not 1200×675`);
    const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => JSON.parse(m[1])['@graph'] ?? []);
    const art = ld.find((x) => x['@type'] === 'NewsArticle');
    check(art && ISO.test(art.datePublished) && art.image?.[0]?.width === 1200 && art.author?.name, `${where}: NewsArticle data`);
    check(h.includes('https://www.google.com/preferences/source?q=aspiran.in'), `${where}: no preferred-source link`);
  }
}
check(pages > 0, 'no current-affairs day pages');

// About
for (const p of ['about/index.html', 'hi/about/index.html']) {
  const h = existsSync(new URL(p, DIST)) ? read(p) : '';
  check(h.includes('id="how-current-affairs-are-made"') && h.includes('id="corrections"') && h.includes('hello@aspiran.in'), `${p}: missing or incomplete`);
}
const sm = readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f)).map(read).join('');
check(sm.includes('https://aspiran.in/about/') && sm.includes('https://aspiran.in/hi/about/'), 'sitemap: About pages not listed');
check(!/feed\.xml|\/og\/ca\//.test(sm), 'sitemap: lists a feed or a picture');

if (fails.length) { console.error(`check-news: ${fails.length} problem(s)\n- ${fails.slice(0, 40).join('\n- ')}`); process.exit(1); }
console.log(`check-news: ok (${pages} day pages, 2 feeds, news sitemap, About pages)`);
