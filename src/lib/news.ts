// Getting the daily current affairs into news apps and feeds (20 Dec 2026, owner: "get our blog posts, daily updates etc
// listed on Google News and similar aggregators"). Google News and Bing News no longer take sign-ups: they pick sites up
// on their own from the signals below, so this file gives every day page what they read.
// - A time of publishing. The day's cards go out on app.aspiran.in at about 07:00 IST and this site rebuilds at 07:15
//   IST (.github/workflows/deploy.yml), so a day page first appears at 07:15 IST on its own date.
// - A picture for previews and Google Discover: 1200×675, drawn from the day's first story (lib/cover.ts).
// - A named author and a page that says how the cards are made, who checks them and how to report a mistake (/about/).
// - Feeds (RSS 2.0) for Flipboard, Feedly, Dailyhunt and the like, and a news sitemap for Google (last 48 hours only).
import { type Lang, type CaDay, caDays, cardIn, dayUrl, longDate } from './content';

export const SITE = 'https://aspiran.in';
export const PUBLICATION = 'Aspiran';
/** When a day page first goes live: the morning build (01:45 UTC). */
export const PUBLISH_TIME = 'T07:15:00+05:30';
export const published = (day: string) => `${day}${PUBLISH_TIME}`;
export const publishedDate = (day: string) => new Date(published(day));
/** The day's picture (1200×675 PNG), shared by the English and Hindi pages. */
export const coverUrl = (day: string) => `/og/ca/${day}.png`;
/** The build's "now". NEWS_NOW (an ISO time) lets scripts/check-news.mjs build the site as of a chosen moment. */
export const buildNow = () => (process.env.NEWS_NOW ? new Date(process.env.NEWS_NOW) : new Date());
export const feedUrl = (lang: Lang) => `${lang === 'hi' ? '/hi' : ''}/current-affairs/feed.xml`;
export const aboutUrl = (lang: Lang) => `${lang === 'hi' ? '/hi' : ''}/about/`;
/** Google's "Add as a preferred source" page for this site (Top Stories, live in India and the US since Aug 2025). */
export const PREFERRED_SOURCE = 'https://www.google.com/preferences/source?q=aspiran.in';

/** The byline on every current-affairs page, and the author in its structured data. */
export const DESK = {
  en: 'Aspiran current affairs desk',
  hi: 'Aspiran करंट अफ़ेयर्स डेस्क',
};
export const deskLd = (lang: Lang) => ({ '@type': 'Organization', name: DESK[lang], url: `${SITE}${aboutUrl(lang)}#how-current-affairs-are-made`,
  parentOrganization: { '@id': `${SITE}/#org` } });

export const dayTitle = (day: string, lang: Lang) => (lang === 'hi' ? `UPSC करंट अफ़ेयर्स, ${longDate(day, lang)}` : `UPSC current affairs, ${longDate(day, lang)}`);
export const timeLabel = (lang: Lang) => (lang === 'hi' ? 'सुबह 7:15 बजे (IST)' : '7:15 am IST');

/** XML text: the five characters that must be escaped, and control characters dropped. */
export const xml = (s: unknown) => String(s ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** Text inside a CDATA block may not contain "]]>". */
const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;

/** The days a feed or a news sitemap may list, newest first. Each language lists only the days that have it. */
export const feedDays = (lang: Lang, n = 30) => caDays(lang).slice(0, n);

/**
 * A day's stories as plain HTML for a feed reader: each headline, its summary, why it matters, the key facts and the
 * practice question (answer included, since a reader can't tap to reveal), then the sources. No scripts or styles.
 */
export function dayHtml(day: CaDay & { english?: number }, lang: Lang): string {
  const hi = lang === 'hi';
  const T = (en: string, h: string) => (hi ? h : en);
  const L = 'ABCD';
  const out: string[] = [`<p><img src="${SITE}${coverUrl(day.day)}" width="1200" height="675" alt="" /></p>`];
  day.cards.forEach((c: any, n) => {
    const v = cardIn(c, lang);
    out.push(`<h2>${n + 1}. ${esc(v.headline)}</h2>`);
    for (const p of String(v.summary ?? '').split(/\n+/).filter(Boolean)) out.push(`<p>${esc(p)}</p>`);
    if (v.why?.length) out.push(`<h3>${T('Why it matters for UPSC', 'UPSC के लिए क्यों ज़रूरी')}</h3><ul>${v.why.map((x: string) => `<li>${esc(x)}</li>`).join('')}</ul>`);
    if (v.facts?.length) out.push(`<h3>${T('Key facts', 'मुख्य तथ्य')}</h3><ul>${v.facts.map((x: string) => `<li>${esc(x)}</li>`).join('')}</ul>`);
    if (v.mcq?.question) {
      const ans = v.mcq.options?.[v.mcq.answerIndex];
      out.push(`<h3>${T('Check yourself', 'ख़ुद को परखें')}</h3><p><b>${esc(v.mcq.question)}</b></p><ol type="A">${(v.mcq.options ?? []).map((o: string) => `<li>${esc(o)}</li>`).join('')}</ol>`
        + `<p>${T('Answer: ', 'उत्तर: ')}${L[v.mcq.answerIndex] ?? ''}${ans ? ` (${esc(ans)})` : ''}${v.mcq.explanation ? `. ${esc(v.mcq.explanation)}` : ''}</p>`);
    }
    const src = (c.sources ?? []).filter((s: any) => s?.name);
    if (src.length) out.push(`<p><small>${T('Source: ', 'स्रोत: ')}${src.map((s: any) => (s.url && /^https?:\/\//.test(s.url) ? `<a href="${esc(s.url)}">${esc(s.name)}</a>` : esc(s.name))).join(', ')}</small></p>`);
  });
  if (hi && day.english) out.push(`<p>${T('', `इस दिन की ${day.english} और ख़बरें अभी सिर्फ़ English में हैं:`)} <a href="${SITE}${dayUrl(day.day, 'en')}">English में पढ़िए</a></p>`);
  out.push(`<p><a href="${SITE}${dayUrl(day.day, lang)}">${T('Practise these on Aspiran', 'ये सवाल Aspiran पर हल कीजिए')}</a></p>`);
  return out.join('\n');
}

/** RSS 2.0 with full text (content:encoded), a picture (media:content and enclosure) and the desk as the creator. */
export function caFeed(lang: Lang, now = buildNow()): string {
  const hi = lang === 'hi';
  const days = feedDays(lang).filter((d) => publishedDate(d.day) <= now);
  const self = `${SITE}${feedUrl(lang)}`;
  const items = days.map((d) => {
    const url = `${SITE}${dayUrl(d.day, lang)}`;
    const heads = d.cards.map((c) => cardIn(c, lang).headline).filter(Boolean);
    return `    <item>
      <title>${xml(dayTitle(d.day, lang))}</title>
      <link>${xml(url)}</link>
      <guid isPermaLink="true">${xml(url)}</guid>
      <pubDate>${publishedDate(d.day).toUTCString()}</pubDate>
      <dc:creator>${xml(DESK[lang])}</dc:creator>
      <category>UPSC</category>
      <description>${xml(heads.join('; '))}</description>
      <content:encoded>${cdata(dayHtml(d, lang))}</content:encoded>
      <media:content url="${xml(SITE + coverUrl(d.day))}" medium="image" type="image/png" width="1200" height="675" />
      <enclosure url="${xml(SITE + coverUrl(d.day))}" type="image/png" length="0" />
    </item>`;
  });
  const built = days[0] ? publishedDate(days[0].day) : now;
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${xml(hi ? 'Aspiran: UPSC करंट अफ़ेयर्स (हिंदी)' : 'Aspiran: UPSC current affairs')}</title>
    <link>${xml(`${SITE}${hi ? '/hi' : ''}/current-affairs/`)}</link>
    <atom:link href="${xml(self)}" rel="self" type="application/rss+xml" />
    <description>${xml(hi ? 'हर सुबह UPSC के लिए ज़रूरी ख़बरें: सिलेबस से जुड़ी, मुख्य तथ्य और एक practice सवाल के साथ। फ़्री।'
      : 'Every morning, the news that matters for UPSC Prelims and Mains: each story tied to the syllabus, with key facts and a practice question. Free.')}</description>
    <language>${hi ? 'hi-in' : 'en-in'}</language>
    <copyright>© ${now.getUTCFullYear()} SnapSkill LLP</copyright>
    <lastBuildDate>${built.toUTCString()}</lastBuildDate>
    <ttl>180</ttl>
    <image>
      <url>${SITE}/logo-512.png</url>
      <title>${xml(hi ? 'Aspiran: UPSC करंट अफ़ेयर्स (हिंदी)' : 'Aspiran: UPSC current affairs')}</title>
      <link>${xml(`${SITE}${hi ? '/hi' : ''}/current-affairs/`)}</link>
    </image>
${items.join('\n')}
  </channel>
</rss>
`;
}

/** Google's news sitemap: only pages first published in the last 48 hours, in both languages. */
export function newsSitemap(now = buildNow()): string {
  const fresh = (d: { day: string }) => { const t = publishedDate(d.day).getTime(); return t <= now.getTime() && now.getTime() - t <= 48 * 3600e3; };
  const rows = (['en', 'hi'] as Lang[]).flatMap((lang) => feedDays(lang, 5).filter(fresh).map((d) => `  <url>
    <loc>${xml(SITE + dayUrl(d.day, lang))}</loc>
    <news:news>
      <news:publication>
        <news:name>${PUBLICATION}</news:name>
        <news:language>${lang}</news:language>
      </news:publication>
      <news:publication_date>${published(d.day)}</news:publication_date>
      <news:title>${xml(dayTitle(d.day, lang))}</news:title>
    </news:news>
    <image:image><image:loc>${xml(SITE + coverUrl(d.day))}</image:loc></image:image>
  </url>`));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${rows.join('\n')}
</urlset>
`;
}
