// The free reading pages: everything comes from src/data/site-content.json (scripts/pull-content.mjs), built into static
// pages at build time. Seven sections, each in English and, where the item's Hindi is approved, in Hindi under /hi/.
import raw from '../data/site-content.json';

export type Lang = 'en' | 'hi';
type Item = { id: string; kind: string; updatedAt: string; hindi: boolean; data: any };
type Card = Record<string, any>;
type Day = { day: string; items: Card[] };
type Node = { id: string; name: string; paper: string; learn: string };

const DATA = raw as unknown as { generatedAt: string; nodes?: Node[]; items: Item[]; briefs: Day[]; papers?: Paper[] };
export const APP = 'https://app.aspiran.in';
export const generatedAt = DATA.generatedAt;
const NODES = new Map((DATA.nodes ?? []).map((n) => [n.id, n]));

/** A text field in either { en, hi } or plain-string form. */
export const tx = (v: any, lang: Lang): string => (typeof v === 'string' ? v : (v?.[lang] ?? (lang === 'hi' ? '' : v?.en) ?? ''));
export const has = (v: any, lang: Lang) => Boolean(tx(v, lang).trim());
export const paras = (s: string) => String(s ?? '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
export const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
export const clip = (s: string, n: number) => { const x = String(s ?? '').replace(/\s+/g, ' ').trim(); if (x.length <= n) return x; const c = x.lastIndexOf(' ', n - 1); return x.slice(0, c > n * 0.6 ? c : n - 1) + '…'; };
const prefix = (lang: Lang) => (lang === 'hi' ? '/hi' : '');

// --- Sections ----------------------------------------------------------------------------------------------------

export type SectionId = 'notes' | 'mains-answer-writing' | 'ethics-case-studies' | 'essay-topics' | 'landmark-judgments' | 'government-schemes' | 'glossary';
export interface Section { id: SectionId; kinds: string[]; name: Record<Lang, string>; title: Record<Lang, string>; blurb: Record<Lang, string>; one: Record<Lang, string> }

export const SECTIONS: Section[] = [
  { id: 'notes', kinds: ['read'],
    name: { en: 'Notes', hi: 'नोट्स' },
    title: { en: 'Free UPSC notes, topic by topic', hi: 'UPSC के फ़्री नोट्स, हर टॉपिक के' },
    blurb: { en: 'Short, clear notes for Prelims and Mains, mapped to the syllabus. Each ends with questions to test yourself.', hi: 'Prelims और Mains के लिए छोटे, साफ़ notes, syllabus के हिसाब से। हर note के आख़िर में ख़ुद को test करने के सवाल।' },
    one: { en: 'note', hi: 'नोट' } },
  { id: 'mains-answer-writing', kinds: ['mains-skeleton'],
    name: { en: 'Mains answer writing', hi: 'मेन्स आंसर राइटिंग' },
    title: { en: 'UPSC Mains answer writing: how to frame real PYQs', hi: 'UPSC मेन्स आंसर राइटिंग: असली PYQ का आंसर कैसे लिखें' },
    blurb: { en: 'Real UPSC Mains questions, each with what the question word wants, an intro, the points, a conclusion and the mistake most people make.', hi: 'UPSC Mains के असली सवाल, हर एक के साथ: सवाल क्या माँग रहा है, intro, points, conclusion और वो ग़लती जो ज़्यादातर लोग करते हैं।' },
    one: { en: 'answer frame', hi: 'आंसर फ़्रेम' } },
  { id: 'ethics-case-studies', kinds: ['gs4-case', 'ethics-dilemma'],
    name: { en: 'Ethics case studies', hi: 'एथिक्स केस स्टडी' },
    title: { en: 'GS4 ethics case studies with worked solutions', hi: 'GS4 एथिक्स केस स्टडी, हल के साथ' },
    blurb: { en: 'GS4 practice cases: who is affected, the options, what each one costs, and a clear choice.', hi: 'GS4 के practice cases: किस पर असर, क्या options, हर option की क़ीमत, और एक साफ़ फ़ैसला।' },
    one: { en: 'case', hi: 'केस' } },
  { id: 'essay-topics', kinds: ['essay'],
    name: { en: 'Essay topics', hi: 'एसे (निबंध) टॉपिक' },
    title: { en: 'UPSC essay topics with outlines and openers', hi: 'UPSC निबंध विषय, रूपरेखा और शुरुआत के साथ' },
    blurb: { en: 'UPSC-style essay topics, each with a stand, an outline, angles to cover, ways to start and traps to avoid.', hi: 'UPSC style के essay topics, हर एक के साथ: आपका पक्ष, outline, कौन-कौन से angle, शुरुआत कैसे करें और किन ग़लतियों से बचें।' },
    one: { en: 'essay topic', hi: 'निबंध विषय' } },
  { id: 'landmark-judgments', kinds: ['landmark-case'],
    name: { en: 'Landmark judgments', hi: 'लैंडमार्क जजमेंट' },
    title: { en: 'Landmark Supreme Court judgments for UPSC', hi: 'UPSC के लिए सुप्रीम कोर्ट के ऐतिहासिक फ़ैसले' },
    blurb: { en: 'The cases that keep coming back in Polity: the question before the court, what it decided, and why the exam cares.', hi: 'Polity के वो cases जो बार-बार आते हैं: court के सामने सवाल क्या था, फ़ैसला क्या हुआ, और Exam के लिए क्यों ज़रूरी।' },
    one: { en: 'judgment', hi: 'फ़ैसला' } },
  { id: 'government-schemes', kinds: ['scheme-snapshot'],
    name: { en: 'Government schemes', hi: 'सरकारी योजनाएँ' },
    title: { en: 'Government schemes for UPSC, one page each', hi: 'UPSC के लिए सरकारी योजनाएँ, हर एक एक पेज में' },
    blurb: { en: 'Each scheme on one page: ministry, aim, who gets it, the one number to remember, and the exam angle.', hi: 'हर scheme एक page में: ministry, मक़सद, किसे मिलती है, याद रखने वाला एक number, और Exam का angle।' },
    one: { en: 'scheme', hi: 'योजना' } },
  { id: 'glossary', kinds: ['terms'],
    name: { en: 'English–Hindi glossary', hi: 'इंग्लिश–हिंदी शब्दकोश' },
    title: { en: 'English–Hindi UPSC glossary, subject by subject', hi: 'UPSC अंग्रेज़ी–हिंदी शब्दावली, विषय दर विषय' },
    blurb: { en: 'The words you meet in every subject, in English and Hindi, with a one-line meaning. For Hindi-medium aspirants reading English books, and the other way round.', hi: 'हर subject के ज़रूरी शब्द, English और हिंदी में, एक line के मतलब के साथ। English किताबें पढ़ने वाले Hindi medium aspirants के लिए, और उल्टा भी।' },
    one: { en: 'list', hi: 'सूची' } },
];
export const sectionById = (id: string) => SECTIONS.find((s) => s.id === id);

// --- Items as pages ----------------------------------------------------------------------------------------------

export interface Page { section: SectionId; kind: string; slug: string; data: any; hindi: boolean; title: Record<Lang, string>; desc: Record<Lang, string>; group: Record<Lang, string>; updatedAt: string; node?: Node }

const PAPER_OF_PREFIX: Record<string, string> = { eco: 'GS3', env: 'GS3', sci: 'GS3', pol: 'GS2', ir: 'GS2', his: 'GS1', anc: 'GS1', art: 'GS1', geo: 'GS1', soc: 'GS1', eth: 'GS4' };
const PAPER_LABEL: Record<string, Record<Lang, string>> = {
  Prelims: { en: 'Prelims', hi: 'प्रीलिम्स' }, CSAT: { en: 'CSAT', hi: 'CSAT' }, GS1: { en: 'GS1: History, Geography, Society', hi: 'GS1: इतिहास, भूगोल, समाज' },
  GS2: { en: 'GS2: Polity, Governance, IR', hi: 'GS2: राजव्यवस्था, शासन, अंतरराष्ट्रीय संबंध' }, GS3: { en: 'GS3: Economy, Environment, Science, Security', hi: 'GS3: अर्थव्यवस्था, पर्यावरण, विज्ञान, सुरक्षा' },
  GS4: { en: 'GS4: Ethics', hi: 'GS4: नीतिशास्त्र' }, Essay: { en: 'Essay', hi: 'निबंध' }, Other: { en: 'More', hi: 'और' },
};
export const PAPER_ORDER = ['Prelims', 'GS1', 'GS2', 'GS3', 'GS4', 'Essay', 'CSAT', 'Other'];
const paperOf = (d: any): string => {
  const n = NODES.get(d.node) ?? (d.nodes ?? []).map((x: string) => NODES.get(x)).find(Boolean);
  if (n) return n.paper;
  if (d.gsPaper) return String(d.gsPaper);
  return PAPER_OF_PREFIX[String(d.node ?? '').split('-')[0]] ?? 'Other';
};
const both = (en: string, hi: string) => ({ en, hi: hi || en });
const SETTINGS: Record<string, Record<Lang, string>> = { district: { en: 'District administration', hi: 'ज़िला प्रशासन' }, police: { en: 'Police', hi: 'पुलिस' }, corporate: { en: 'Workplace', hi: 'कार्यस्थल' }, personal: { en: 'Personal', hi: 'व्यक्तिगत' } };

function toPage(it: Item): Page | null {
  const d = it.data, sec = SECTIONS.find((s) => s.kinds.includes(it.kind));
  if (!sec || !d) return null;
  const hiOk = it.hindi;
  let title = both('', ''), desc = both('', ''), group = both('', ''), slug = '';
  switch (it.kind) {
    case 'read': {
      if (!d.sections?.en?.length) return null;
      title = both(tx(d.title, 'en'), tx(d.title, 'hi'));
      desc = both(clip(tx(d.dek, 'en') || d.sections.en[0].body, 155), clip(tx(d.dek, 'hi'), 155));
      const p = paperOf(d); group = { ...PAPER_LABEL[p] ?? PAPER_LABEL.Other };
      slug = slugify(tx(d.title, 'en'));
      break;
    }
    case 'mains-skeleton': {
      const q = d.asked?.en ?? tx(d.question, 'en');
      if (!q) return null;
      const m = /^csm-(\d{4})-(gs\d|essay)-q(\d+)$/.exec(d.pyqId ?? '');
      const where = m ? `Mains ${m[1]} ${m[2].toUpperCase()} Q${Number(m[3])}` : 'Mains';
      const whereHi = m ? `मेन्स ${m[1]} ${m[2].toUpperCase()} प्रश्न ${Number(m[3])}` : 'मेन्स';
      title = both(`${where}: ${clip(q, 70)}`, d.asked?.hi ? `${whereHi}: ${clip(d.asked.hi, 70)}` : '');
      desc = both(clip(`How to answer UPSC ${where}: ${q}`, 155), d.asked?.hi ? clip(`UPSC ${whereHi} का उत्तर कैसे लिखें: ${d.asked.hi}`, 155) : '');
      group = m ? both(m[2].toUpperCase(), m[2].toUpperCase()) : both('Mains', 'मेन्स');
      slug = m ? `${m[1]}-${m[2]}-q${Number(m[3])}-${slugify(q).slice(0, 50)}` : slugify(q);
      break;
    }
    case 'gs4-case': {
      title = both(tx(d.tension, 'en'), tx(d.tension, 'hi'));
      desc = both(clip(tx(d.case, 'en'), 155), clip(tx(d.case, 'hi'), 155));
      group = SETTINGS[d.setting] ? { ...SETTINGS[d.setting] } : both('Case studies', 'केस स्टडी');
      slug = slugify(tx(d.tension, 'en'));
      break;
    }
    case 'ethics-dilemma': {
      title = both(tx(d.title, 'en'), tx(d.title, 'hi'));
      desc = both(clip(d.en?.scenario ?? '', 155), clip(d.hi?.scenario ?? '', 155));
      group = both('Dilemmas', 'दुविधाएँ');
      slug = slugify(tx(d.title, 'en'));
      break;
    }
    case 'essay': {
      title = both(tx(d.topic, 'en'), tx(d.topic, 'hi'));
      desc = both(clip(`UPSC essay: "${tx(d.topic, 'en')}" ${tx(d.snap1Skeleton, 'en')}`, 155), clip(`UPSC निबंध: "${tx(d.topic, 'hi')}" ${tx(d.snap1Skeleton, 'hi')}`, 155));
      group = d.kind === 'abstract' ? both('Philosophical', 'दार्शनिक') : both('Issue-based', 'मुद्दा-आधारित');
      slug = slugify(tx(d.topic, 'en'));
      break;
    }
    case 'landmark-case': {
      title = both(`${tx(d.case, 'en')} (${d.year})`, tx(d.case, 'hi') ? `${tx(d.case, 'hi')} (${d.year})` : '');
      desc = both(clip(`${d.en?.held ?? ''} ${d.en?.matters ?? ''}`, 155), clip(`${d.hi?.held ?? ''} ${d.hi?.matters ?? ''}`, 155));
      group = both(d.year < 1980 ? 'Before 1980' : d.year < 2000 ? '1980 to 1999' : 'Since 2000', d.year < 1980 ? '1980 से पहले' : d.year < 2000 ? '1980 से 1999' : '2000 के बाद');
      slug = slugify(tx(d.case, 'en'));
      break;
    }
    case 'scheme-snapshot': {
      title = both(d.en?.name ?? tx(d.title, 'en'), d.hi?.name ?? '');
      desc = both(clip(`${d.en?.aim ?? ''} ${d.en?.examAngle ?? ''}`, 155), clip(`${d.hi?.aim ?? ''}`, 155));
      group = both(d.en?.ministry?.split(',')[0] ?? 'Schemes', d.hi?.ministry?.split(',')[0] ?? 'योजनाएँ');
      slug = slugify(tx(d.title, 'en') || d.en?.name || d.id);
      break;
    }
    case 'terms': {
      const subj = String(d.subject ?? d.id).replace(/-/g, ' ');
      const S = subj.charAt(0).toUpperCase() + subj.slice(1);
      title = both(`${S}: English–Hindi terms for UPSC`, `${S}: UPSC के लिए अंग्रेज़ी–हिंदी शब्द`);
      desc = both(clip(`${d.terms?.length ?? 0} ${subj} terms in English and Hindi with one-line meanings: ${(d.terms ?? []).slice(0, 6).map((t: any) => `${t.en} (${t.hi})`).join(', ')}.`, 155),
        clip(`${d.terms?.length ?? 0} शब्द, अंग्रेज़ी और हिंदी में, अर्थ के साथ: ${(d.terms ?? []).slice(0, 6).map((t: any) => `${t.hi} (${t.en})`).join(', ')}।`, 155));
      group = both('Subjects', 'विषय');
      slug = slugify(subj);
      break;
    }
  }
  if (!slug || !title.en) return null;
  const node = NODES.get(d.node) ?? (d.nodes ?? []).map((x: string) => NODES.get(x)).find(Boolean);
  // Hindi only where approved and the title itself is in Hindi.
  const hindi = hiOk && /[ऀ-ॿ]/.test(title.hi);
  return { section: sec.id, kind: it.kind, slug, data: d, hindi, title, desc, group, updatedAt: it.updatedAt, node };
}

const PAGES: Page[] = (() => {
  const out: Page[] = [];
  const seen = new Set<string>();
  for (const it of DATA.items) {
    const p = toPage(it);
    if (!p) continue;
    let s = p.slug, n = 2;
    while (seen.has(`${p.section}/${s}`)) s = `${p.slug}-${n++}`;
    p.slug = s; seen.add(`${p.section}/${s}`);
    out.push(p);
  }
  return out;
})();

export const pagesIn = (section: SectionId, lang: Lang = 'en') => PAGES.filter((p) => p.section === section && (lang === 'en' || p.hindi));
export const allPages = (lang: Lang = 'en') => PAGES.filter((p) => lang === 'en' || p.hindi);
export const pageUrl = (p: Page, lang: Lang) => `${prefix(lang)}/${p.section}/${p.slug}/`;
export const sectionUrl = (id: SectionId | 'current-affairs', lang: Lang) => `${prefix(lang)}/${id}/`;
export const count = (id: SectionId, lang: Lang = 'en') => pagesIn(id, lang).length;

/** Groups pages under their group label, in a sensible order. */
export function grouped(pages: Page[], lang: Lang): [string, Page[]][] {
  const m = new Map<string, Page[]>();
  for (const p of pages) { const g = p.group[lang]; m.set(g, [...(m.get(g) ?? []), p]); }
  const rank = (g: string) => { const i = PAPER_ORDER.findIndex((k) => PAPER_LABEL[k]?.[lang] === g); return i < 0 ? 50 : i; };
  return [...m.entries()].map(([g, ps]) => [g, ps.sort((a, b) => a.title[lang].localeCompare(b.title[lang]))] as [string, Page[]]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[0].localeCompare(b[0]));
}

/** Other pages from the same section and group, for "read next". */
export function related(p: Page, lang: Lang, n = 4): Page[] {
  const same = pagesIn(p.section, lang).filter((x) => x !== p);
  const g = same.filter((x) => x.group.en === p.group.en);
  return [...g, ...same.filter((x) => x.group.en !== p.group.en)].slice(0, n);
}

// --- Current affairs ---------------------------------------------------------------------------------------------

/** Letters no Hindi text has: a Kashmiri vowel sign, and Chinese or Japanese. */
const NOT_HINDI = /[\u093A\u3040-\u30FF\u3400-\u9FFF]/;

/**
 * Automatic Hindi can come out garbled (20 Nov 2026), as one phrase over and over: skip it when a two-word phrase comes
 * twice in a row, or makes up more than about an eighth of the text. Four times alone isn't enough: every longer text
 * says "के लिए" four times, and that kept 66 of 107 good Hindi stories off the site, with none newer than 19 Dec 2026.
 * A letter that Hindi never uses gives it away too: U+093A is in most garbled stories (20 Oct, 16 Nov, 20 Nov, 8 Dec
 * 2026), and a few have a Chinese word left in the middle of a sentence.
 */
export function hindiLooksRight(c: Card): boolean {
  const h = c.hi;
  if (!h?.headline || !h?.summary || !/[ऀ-ॿ]/.test(h.headline)) return false;
  if (NOT_HINDI.test(JSON.stringify(h))) return false;
  const words = [h.summary, ...(h.keyFacts ?? []), ...(h.whyForUpsc ?? [])].join(' ').split(/\s+/).filter(Boolean);
  const seen = new Map<string, number>();
  for (let i = 0; i + 1 < words.length; i++) {
    const k = words[i] + ' ' + words[i + 1], n = (seen.get(k) ?? 0) + 1;
    if (words[i + 2] === words[i] && words[i + 3] === words[i + 1]) return false;
    seen.set(k, n);
    if (n >= 4 && (n * 2) / words.length >= 0.12) return false;
  }
  return true;
}
export interface CaDay { day: string; cards: Card[]; hindi: boolean }
/** Routine notices (bond auctions, liquidity operations) are thin reading for an aspirant: the website leaves them out. */
const ROUTINE = /auction|dated securit|securities worth|VRRR|reverse repo|treasury bill|state development loan|money market operations|weekly statistical|statement of position|underwriting/i;
export const DAYS: CaDay[] = DATA.briefs
  .map((b) => ({ day: b.day, cards: b.items.filter((c) => c.headline && c.summary && !ROUTINE.test(c.headline)).map((c) => ({ ...c, hiOk: hindiLooksRight(c) })) }))
  .filter((b) => b.cards.length)
  .map((b) => ({ ...b, hindi: b.cards.some((c) => c.hiOk) }))
  .sort((a, b) => b.day.localeCompare(a.day));
// Hindi pages show only the cards that are in Hindi (owner, 20 Dec 2026: an English card on a Hindi page read as a bug).
// `english` counts the day's other cards, which the Hindi page points to on the English page.
export const caDays = (lang: Lang): (CaDay & { english?: number })[] => lang === 'en' ? DAYS
  : DAYS.filter((d) => d.hindi).map((d) => { const cards = d.cards.filter((c) => c.hiOk); return { ...d, cards, english: d.cards.length - cards.length }; });
/** A card's subject and exam tags in the page's language. A subject with no Hindi name is left off a Hindi page. */
const TOPIC_HI: Record<string, string> = {
  economy: 'अर्थव्यवस्था', polity: 'राजव्यवस्था', 'polity and governance': 'राजव्यवस्था और शासन', governance: 'शासन', geography: 'भूगोल',
  environment: 'पर्यावरण', ecology: 'पारिस्थितिकी', 'environment and ecology': 'पर्यावरण और पारिस्थितिकी', 'science and technology': 'विज्ञान और प्रौद्योगिकी',
  'art and culture': 'कला और संस्कृति', culture: 'संस्कृति', history: 'इतिहास', 'modern history': 'आधुनिक इतिहास', 'international relations': 'अंतरराष्ट्रीय संबंध',
  'social justice': 'सामाजिक न्याय', society: 'समाज', security: 'आंतरिक सुरक्षा', 'internal security': 'आंतरिक सुरक्षा', ethics: 'नीतिशास्त्र',
  agriculture: 'कृषि', 'disaster management': 'आपदा प्रबंधन', health: 'स्वास्थ्य', education: 'शिक्षा', 'government schemes': 'सरकारी योजनाएँ',
  'current events': 'समसामयिकी', infrastructure: 'इन्फ्रास्ट्रक्चर', energy: 'ऊर्जा', defence: 'रक्षा', space: 'अंतरिक्ष',
};
export const topicIn = (t: string | undefined, lang: Lang) => !t ? '' : lang === 'hi' ? TOPIC_HI[t.trim().toLowerCase()] ?? '' : t;
export const examIn = (x: string | undefined, lang: Lang) => !x ? '' : x === 'both' ? (lang === 'hi' ? 'प्रीलिम्स + मेन्स' : 'Prelims + Mains')
  : x === 'prelims' ? (lang === 'hi' ? 'प्रीलिम्स' : 'Prelims') : x === 'mains' ? (lang === 'hi' ? 'मेन्स' : 'Mains') : lang === 'hi' ? '' : x;
export const dayUrl = (day: string, lang: Lang) => `${prefix(lang)}/current-affairs/${day}/`;
const MONTHS = { en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], hi: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'] };
export const longDate = (day: string, lang: Lang) => { const [y, m, d] = day.split('-').map(Number); return `${d} ${MONTHS[lang][m - 1]} ${y}`; };
export const monthOf = (day: string, lang: Lang) => { const [y, m] = day.split('-').map(Number); return `${MONTHS[lang][m - 1]} ${y}`; };
/** A list's lines without a typed bullet ("* The RBI Bulletin…"): the page draws its own, so the typed one showed as a stray star. */
const lines = (v: unknown): string[] => (Array.isArray(v) ? v : []).map((x) => String(x ?? '').replace(/^\s*(?:[*•·▪‣–—-](?:\s+|$))+/, '').trim()).filter(Boolean);
/** A card in one language: Hindi falls back to nothing (the page shows the English card only when Hindi is not right). */
export function cardIn(c: Card, lang: Lang) {
  if (lang === 'hi' && c.hiOk) {
    const h = c.hi;
    return { headline: h.headline, summary: h.summary, why: lines(h.whyForUpsc), facts: lines(h.keyFacts), mcq: h.mcq ?? null, mains: h.mainsPrompt ?? null, glossary: h.glossary ?? [] };
  }
  const e = c.examCorner ?? {};
  return { headline: c.headline, summary: c.summary, why: lines(c.whyForUpsc), facts: lines(e.keyFacts), mcq: e.mcq ?? null, mains: e.mainsPrompt ?? null, glossary: c.glossary ?? [] };
}

// --- Numbers for the home page -----------------------------------------------------------------------------------
export const totals = {
  notes: count('notes'), frames: count('mains-answer-writing'), cases: count('ethics-case-studies'), essays: count('essay-topics'),
  judgments: count('landmark-judgments'), schemes: count('government-schemes'), glossary: count('glossary'),
  caDays: DAYS.length, caCards: DAYS.reduce((n, d) => n + d.cards.length, 0),
  terms: pagesIn('glossary').reduce((n, p) => n + (p.data.terms?.length ?? 0), 0),
};


// ---------------------------------------------------------------- PYQs (owner, 22 Nov 2026: call them PYQs, keep them here)
export interface PyqQ { n: string; nodes: string[]; marks?: number; words?: number; answer: number | null; en: { q: string; options?: string[] }; hi?: { q: string; options?: string[] };
  explain?: { why: any; wrong: { option: number; en: string; hi?: string }[]; trap?: any };
  /** The id of the text this question is asked about (CSAT), in its paper's `passages`. */
  passage?: string }
export interface Passage { id: string; en: { text: string }; hi?: { text: string } }
export interface Paper { id: string; exam: 'prelims' | 'mains'; year: number; paper: string; title: any; sourceUrl: string;
  key: { status: string; url?: string; dropped?: string[]; provisional?: boolean }; passages?: Passage[]; questions: PyqQ[] }
const P_ORDER = ['prelims', 'csat', 'gs1', 'gs2', 'gs3', 'gs4', 'essay'];
export const PAPERS: Paper[] = (DATA.papers ?? []).slice().sort((a, b) => b.year - a.year || (a.exam === b.exam ? 0 : a.exam === 'prelims' ? -1 : 1) || P_ORDER.indexOf(a.paper) - P_ORDER.indexOf(b.paper));
/** UPSC rebuilt its site on 19 Nov 2026 and its old file addresses stopped opening. It still offers the Prelims papers of 2016 and 2017
 *  (all four opened and read on 31 Dec 2026), but only through a list that shows no address of their own, so those papers link to the list. */
export const UPSC_LIST = 'https://www.upsc.gov.in/previous-exam-details/';
export const onUpscList = (p: Paper) => p.exam === 'prelims' && (p.year === 2016 || p.year === 2017) && !upscHas(p.sourceUrl);
/** False for UPSC's old file addresses: it took those papers and answer keys down, so the page names them without a link (owner, 31 Dec 2026). */
export const upscHas = (url?: string) => !!url && !/upsc\.gov\.in\/(sites\/default\/files|questionpaper)\//.test(url);
const P_NAME: Record<string, Record<Lang, string>> = {
  prelims: { en: 'GS Paper I', hi: 'GS पेपर I' }, csat: { en: 'CSAT', hi: 'CSAT' }, gs1: { en: 'GS1', hi: 'GS1' }, gs2: { en: 'GS2', hi: 'GS2' },
  gs3: { en: 'GS3', hi: 'GS3' }, gs4: { en: 'GS4 (Ethics)', hi: 'GS4 (एथिक्स)' }, essay: { en: 'Essay', hi: 'एसे' } };
export const examName = (p: Paper, lang: Lang) => (p.exam === 'mains' ? (lang === 'hi' ? 'मेन्स' : 'Mains') : (lang === 'hi' ? 'प्रीलिम्स' : 'Prelims'));
export const paperName = (p: Paper, lang: Lang) => `${examName(p, lang)} ${p.year} ${P_NAME[p.paper]?.[lang] ?? p.paper.toUpperCase()}`;
export const paperSlug = (p: Paper) => `${p.exam}-${p.year}-${p.paper === 'prelims' ? 'gs1' : p.paper}`;
export const paperHasHindi = (p: Paper) => p.questions.some((q) => q.hi?.q);
export const papersIn = (lang: Lang) => PAPERS.filter((p) => lang === 'en' || paperHasHindi(p));
export const pyqHome = (lang: Lang) => `${prefix(lang)}/pyq/`;
export const paperUrl = (p: Paper, lang: Lang) => `${prefix(lang)}/pyq/${paperSlug(p)}/`;
export const qUrl = (p: Paper, q: PyqQ, lang: Lang) => `${prefix(lang)}/pyq/${paperSlug(p)}/q${q.n}/`;
export const qIn = (q: PyqQ, lang: Lang) => (lang === 'hi' && q.hi?.q ? { q: q.hi.q, options: q.hi.options?.length ? q.hi.options : q.en.options } : q.en);
/** The passage, clues or table a CSAT question can't be answered without, in the reader's language where it has it. */
export const passageOf = (p: Paper, q: PyqQ, lang: Lang) => {
  const x = q.passage ? p.passages?.find((y) => y.id === q.passage) : undefined;
  return (lang === 'hi' && x?.hi?.text) || x?.en.text;
};
export const pyqCount = PAPERS.reduce((n, p) => n + p.questions.length, 0);
export const pyqYears = [...new Set(PAPERS.map((p) => p.year))].sort((a, b) => b - a);
/** The PYQ years the site holds, from the data (it went back to 2013 in Dec 2026; the copy said 2016–2026 by hand). */
export const PYQ_FROM = pyqYears[pyqYears.length - 1] ?? 2016;
export const PYQ_TO = pyqYears[0] ?? 2026;
/** "2013–2026" (dash) or "2013 to 2026" / "2013 से 2026" (words). */
export const pyqSpan = (lang: Lang, words = false) => (words ? (lang === 'hi' ? `${PYQ_FROM} से ${PYQ_TO}` : `${PYQ_FROM} to ${PYQ_TO}`) : `${PYQ_FROM}–${PYQ_TO}`);
export const nodeName = (id: string) => NODES.get(id);
