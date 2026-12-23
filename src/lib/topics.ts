// PYQs by topic (23 Dec 2026): one page per syllabus topic, so "UPSC federalism PYQ" or "polity PYQ topic-wise" has a page
// on aspiran.in, and every question page has a second way in besides its paper. Topics, and which question belongs to
// which, come from the app's own syllabus tags (nodes) in the same feed as the papers. Until now these links went to
// app.aspiran.in/learn, whose question links stay on the app's copies.
import { PAPERS, nodeName, slugify, type Lang, type Paper, type PyqQ } from './content';

export type TopicPaper = 'Prelims' | 'CSAT' | 'GS1' | 'GS2' | 'GS3' | 'GS4' | 'Essay';
export const TOPIC_PAPERS: { id: TopicPaper; name: Record<Lang, string>; short: Record<Lang, string> }[] = [
  { id: 'Prelims', name: { en: 'Prelims GS Paper I, subject by subject', hi: 'Prelims GS Paper I, subject के हिसाब से' }, short: { en: 'UPSC Prelims', hi: 'UPSC Prelims' } },
  { id: 'CSAT', name: { en: 'CSAT (Prelims Paper II)', hi: 'CSAT (Prelims Paper II)' }, short: { en: 'UPSC CSAT', hi: 'UPSC CSAT' } },
  { id: 'GS1', name: { en: 'Mains GS1: history, geography, society', hi: 'Mains GS1: इतिहास, भूगोल, समाज' }, short: { en: 'UPSC Mains GS1', hi: 'UPSC Mains GS1' } },
  { id: 'GS2', name: { en: 'Mains GS2: polity, governance, international relations', hi: 'Mains GS2: राजव्यवस्था, शासन, अंतरराष्ट्रीय संबंध' }, short: { en: 'UPSC Mains GS2', hi: 'UPSC Mains GS2' } },
  { id: 'GS3', name: { en: 'Mains GS3: economy, environment, science, security', hi: 'Mains GS3: अर्थव्यवस्था, पर्यावरण, विज्ञान, सुरक्षा' }, short: { en: 'UPSC Mains GS3', hi: 'UPSC Mains GS3' } },
  { id: 'GS4', name: { en: 'Mains GS4: ethics', hi: 'Mains GS4: नीतिशास्त्र' }, short: { en: 'UPSC Mains GS4', hi: 'UPSC Mains GS4' } },
  { id: 'Essay', name: { en: 'Essay', hi: 'निबंध (Essay)' }, short: { en: 'UPSC Essay', hi: 'UPSC Essay' } },
];
// The syllabus lines are in English only in the feed: these are their Hindi names. A topic missing here gets no Hindi page.
const HI: Record<string, string> = {
  'pre-1': 'राष्ट्रीय और अंतरराष्ट्रीय करंट अफ़ेयर्स', 'pre-2': 'भारत का इतिहास और राष्ट्रीय आंदोलन', 'pre-3': 'भारत और विश्व का भूगोल', 'pre-4': 'भारतीय राजव्यवस्था और शासन',
  'pre-5': 'आर्थिक और सामाजिक विकास', 'pre-6': 'पर्यावरण, जैव विविधता और जलवायु परिवर्तन', 'pre-7': 'सामान्य विज्ञान',
  'csat-1': 'Comprehension (गद्यांश)', 'csat-2': 'तार्किक और विश्लेषणात्मक क्षमता', 'csat-4': 'सामान्य मानसिक योग्यता', 'csat-5': 'संख्यात्मक योग्यता और आँकड़े',
  'gs1-1': 'भारतीय संस्कृति: कला, साहित्य और वास्तुकला', 'gs1-2': 'आधुनिक भारत का इतिहास', 'gs1-3': 'स्वतंत्रता संग्राम', 'gs1-4': 'आज़ादी के बाद का भारत', 'gs1-5': 'विश्व इतिहास',
  'gs1-6': 'भारतीय समाज, महिलाएँ, जनसंख्या और शहरीकरण', 'gs1-7': 'विश्व का भौतिक भूगोल', 'gs1-8': 'संसाधन और उद्योगों की स्थिति', 'gs1-9': 'भूकंप, सुनामी, चक्रवात और दूसरी घटनाएँ',
  'gs2-1': 'संविधान: निर्माण, विशेषताएँ, संशोधन, मूल ढाँचा', 'gs2-2': 'संघवाद और केंद्र-राज्य संबंध', 'gs2-3': 'संसद और राज्य विधानमंडल', 'gs2-4': 'कार्यपालिका और न्यायपालिका',
  'gs2-5': 'चुनाव और जनप्रतिनिधित्व अधिनियम', 'gs2-6': 'संवैधानिक, वैधानिक और नियामक संस्थाएँ', 'gs2-7': 'शासन, पारदर्शिता, e-governance और सिविल सेवा', 'gs2-8': 'कल्याण योजनाएँ, स्वास्थ्य, शिक्षा, ग़रीबी और भूख',
  'gs2-9': 'भारत और उसके पड़ोसी', 'gs2-10': 'अंतरराष्ट्रीय समूह, समझौते और संस्थाएँ', 'gs2-11': 'प्रवासी भारतीय और दूसरे देशों की नीतियाँ',
  'gs3-1': 'अर्थव्यवस्था: विकास, योजना, रोज़गार', 'gs3-2': 'सरकारी बजट और कर', 'gs3-3': 'कृषि: फ़सलें, सिंचाई, MSP, PDS', 'gs3-4': 'उद्योग, उदारीकरण और infrastructure', 'gs3-5': 'विज्ञान और तकनीक: अंतरिक्ष, IT, biotech, IPR',
  'gs3-6': 'संरक्षण, प्रदूषण और पर्यावरण पर असर', 'gs3-7': 'आपदा प्रबंधन', 'gs3-8': 'आंतरिक सुरक्षा: उग्रवाद, सीमाएँ, cyber, money laundering',
  'gs4-1': 'नीतिशास्त्र और मानवीय सह-संबंध', 'gs4-2': 'अभिवृत्ति, अभिरुचि और बुनियादी मूल्य', 'gs4-3': 'भावनात्मक समझ (Emotional intelligence)', 'gs4-4': 'भारत और विश्व के नैतिक विचारक', 'gs4-5': 'लोक सेवा मूल्य, ईमानदारी और जवाबदेही', 'gs4-6': 'केस स्टडी',
  'essay-1': 'निबंध के विषय',
};
// The two names that say nothing on their own as a page title.
const EN: Record<string, string> = { 'gs4-6': 'Ethics case studies', 'essay-1': 'Essay topics UPSC has set' };

export interface Hit { p: Paper; q: PyqQ }
export interface Topic { id: string; paper: TopicPaper; slug: string; name: Record<Lang, string>; hits: Hit[]; hiHits: Hit[]; hindi: boolean }
/** Fewer questions than this and the page would be too thin to be worth opening. */
const MIN = 5;

export const TOPICS: Topic[] = (() => {
  const m = new Map<string, Hit[]>();
  for (const p of PAPERS) for (const q of p.questions) for (const id of new Set(q.nodes ?? [])) m.set(id, [...(m.get(id) ?? []), { p, q }]);
  const order = (id: string) => Number(id.split('-').pop());
  const out: Topic[] = [];
  for (const [id, hits] of m) {
    const n = nodeName(id), at = TOPIC_PAPERS.findIndex((x) => x.id === n?.paper);
    if (!n || at < 0 || hits.length < MIN) continue;
    const paper = TOPIC_PAPERS[at].id, hiHits = hits.filter((h) => h.q.hi?.q);
    const name = { en: EN[id] ?? n.name, hi: HI[id] ?? n.name };
    out.push({ id, paper, slug: `${paper.toLowerCase()}-${slugify(n.name)}`, name, hits, hiHits, hindi: Boolean(HI[id]) && hiHits.length >= MIN });
  }
  const rank = (t: Topic) => TOPIC_PAPERS.findIndex((x) => x.id === t.paper) * 100 + order(t.id);
  return out.sort((a, b) => rank(a) - rank(b));
})();
const BY_ID = new Map(TOPICS.map((t) => [t.id, t]));
export const topicById = (id: string) => BY_ID.get(id);
export const topicsIn = (lang: Lang) => TOPICS.filter((t) => lang === 'en' || t.hindi);
export const topicsHome = (lang: Lang) => `${lang === 'hi' ? '/hi' : ''}/pyq/topics/`;
export const topicUrl = (t: Topic, lang: Lang) => `${lang === 'hi' && t.hindi ? '/hi' : ''}/pyq/topics/${t.slug}/`;
/** Where a syllabus topic is explained: its PYQ page here, or the app's topic page when UPSC has asked too little on it. */
export const topicHref = (id: string, lang: Lang = 'en'): string | undefined => {
  const t = BY_ID.get(id), n = nodeName(id);
  return t ? topicUrl(t, lang) : n ? `https://app.aspiran.in${n.learn}` : undefined;
};

/** What Mains asks you to do with this topic: the instruction words, most used first ("Discuss" 9, "Examine" 4). */
const WORDS = ['Critically examine', 'Critically analyse', 'Critically discuss', 'Critically evaluate', 'Discuss', 'Examine', 'Explain', 'Analyse', 'Evaluate', 'Comment', 'Elucidate', 'Elaborate', 'Illustrate', 'Substantiate', 'Justify', 'Assess', 'Enumerate', 'Describe'];
export function directives(hits: Hit[]): [string, number][] {
  const m = new Map<string, number>();
  for (const { p, q } of hits) {
    if (p.exam !== 'mains') continue;
    let s = q.en.q.replace(/analyze/gi, 'analyse');
    for (const w of WORDS) { const re = new RegExp(`\\b${w}\\b`, 'gi'); if (re.test(s)) { m.set(w, (m.get(w) ?? 0) + 1); s = s.replace(re, ' '); } }
  }
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
