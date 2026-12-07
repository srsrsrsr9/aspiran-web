// The Google Play listing (Dec 2026). ONE SWITCH: set LIVE to true once the listing opens in a signed-out browser, and
// false to take everything down again. Off, no page mentions or links to it. (PLAY_LIVE=1 or 0 in the shell overrides it
// for one build, for checking.)
// Who sees what (a class on <html>, set before paint by BaseLayout): Android phones get a Play button next to Join free;
// computers keep Join free first, with a QR code and a small link; iPhones and anything without JavaScript get the web
// app only. Join free is never replaced.
import type { Lang } from './content';
const LIVE = true;
const env = process.env.PLAY_LIVE;
export const PLAY_LIVE: boolean = env === '1' ? true : env === '0' ? false : LIVE;

export const PLAY_STORE = 'https://play.google.com/store/apps/details?id=in.aspiran.app';
/**
 * A Play link that says where on the site it was. Play hands the referrer to the app on first open, and the app keeps
 * source, medium and campaign, so the app's reports read "play:aspiran-hero". Codes only (the app drops anything else).
 */
export const playUrl = (where: string, lang: Lang) => {
  const at = where.replace(/[^\w.-]/g, '-').slice(0, 30);
  const ref = new URLSearchParams({ utm_source: 'aspiran', utm_medium: at, utm_campaign: 'play-link', utm_content: `${at}-${lang}` });
  return `${PLAY_STORE}${lang === 'hi' ? '&hl=hi' : ''}&referrer=${encodeURIComponent(ref.toString())}`;
};

/** FAQ answer, swapped with the switch. */
export const PHONE_FAQ: Record<Lang, string> = {
  en: PLAY_LIVE
    ? 'Yes. On Android, get the app from Google Play or use it in the browser. On iPhone and laptop, it runs in the browser, nothing to install. One account works everywhere.'
    : 'Yes. It runs in the browser on any phone or laptop, nothing to install. An Android app is coming to the Play Store soon.',
  hi: PLAY_LIVE
    ? 'हाँ। Android पर Google Play से ऐप लीजिए, या ब्राउज़र में चलाइए। iPhone और लैपटॉप पर ब्राउज़र में चलता है, कुछ इंस्टॉल नहीं करना। एक ही अकाउंट सब जगह चलता है।'
    : 'हाँ। किसी भी फ़ोन या लैपटॉप के ब्राउज़र में चलता है, कुछ इंस्टॉल नहीं करना। Android ऐप भी जल्द Play Store पर।',
};

/** For search engines, on the home pages only. No rating: we have none to state. */
export const playLd = (lang: Lang) => ({
  '@type': 'MobileApplication', name: 'Aspiran', operatingSystem: 'Android', applicationCategory: 'EducationalApplication',
  url: PLAY_STORE, installUrl: PLAY_STORE, inLanguage: ['en-IN', 'hi-IN'], description: lang === 'hi'
    ? 'UPSC की तैयारी का ऐप: रोज़ का रिवीज़न, PYQ, आंसर राइटिंग और करंट अफ़ेयर्स।' : 'UPSC prep app: daily revision, PYQs, answer writing and current affairs.',
  publisher: { '@id': 'https://aspiran.in/#org' }, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
});

/** Google's brand rules ask for this line wherever Google Play is named. */
export const PLAY_TM = 'Google Play is a trademark of Google LLC.';

export const PLAY_CSS = `
.pl-and, .pl-desk, .pl-other { display: none !important; }
html.on-android a.pl-and { display: inline-flex !important; }
html.on-android div.pl-and { display: block !important; }
html.on-desk .pl-desk { display: block !important; }
html.on-desk a.pl-desk { display: inline-block !important; }
html:not(.on-android):not(.on-desk) .pl-other { display: block !important; }
.btn.play { background: var(--ink); color: var(--paper); border-color: transparent; }
.btn.play:hover { opacity: .88; color: var(--paper); }
.appbox .btn.play, .night .btn.play, .slide .btn.play { background: #F3ECE0; color: #1E1A16; }
.sh-btn.play { background: #EEF0FF; color: #10132A !important; }
html.on-android .dock .dock-tour { display: none; }
html.on-android .dock-acts { gap: 8px; }
html.on-android .dock-acts .btn { padding: 8px 12px; }
.pl-text { font-size: 15px; font-weight: 600; color: var(--chai-2); }
.getapp { display: grid; grid-template-columns: 1fr auto; gap: 40px; align-items: center; }
html:not(.on-desk) .getapp { grid-template-columns: 1fr; }
@media (max-width: 600px) { .getapp { grid-template-columns: 1fr; } .getapp figure { display: none !important; } }
.getapp figure { margin: 0; text-align: center; max-width: 200px; }
.getapp figure svg { display: block; width: 184px; height: 184px; background: #fff; border-radius: 12px; border: 1px solid var(--line-2); margin: 0 auto 8px; }
`;
/** Runs in <head> before anything is painted. An iPad says it is a Mac, but a Mac has no touch screen. */
export const PLAY_JS = `(function(n,c){var u=n.userAgent;if(/Android/i.test(u))c.add('on-android');else if(!/iPhone|iPad|iPod|Mobile/i.test(u)&&!(/Macintosh/.test(u)&&n.maxTouchPoints>1))c.add('on-desk')})(navigator,document.documentElement.classList)`;
