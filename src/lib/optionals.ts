// Optionals (5 Dec 2026): all 48 UPSC optional subjects. Every subject has a page with its two papers, where to start,
// standard books and practice questions (src/data/optionals/catalog-*.json). Subjects with written topic notes (the app's
// optional-node items, copied from the app repo's content/brief/aspiran-content/optionals into src/data/optionals/<subject>.json)
// also get one page per topic, in English and Hindi. Published on the owner's word ("complete all optionals and publish them",
// 5 Dec 2026) without a separate fact check, like the study guides. About a fifth of each subject's topics stay open; since
// 20 Dec 2026 the rest are Plus (owner), the same topics the app server locks (aspiran repo, server/src/optional-gate.ts).
import subjects from '../data/optionals/catalog-subjects.json';
import literature from '../data/optionals/catalog-literature.json';

export type L = 'en' | 'hi';
export type Bi = { en: string; hi?: string };
export interface Paper { title: string; units: string[] }
export interface Optional {
  slug: string; name: string; short?: string; hi: string; group: string; papers: Paper[];
  why: string; start: string[]; books: string[]; questions: string[]; content?: string; literature?: boolean; script?: string; landmarks?: string[];
}
export interface Topic { id: string; slug: string; subject: string; paper: number; unit: Bi; title: Bi; free: boolean; data: any }
export interface Outline { paper: number; units: { unit: Bi; nodes: { id: string; title: Bi }[] }[] }

const lit: Optional[] = (literature as any[]).map((x) => ({
  slug: x.slug, name: `${x.lang} literature`, hi: x.hi, group: 'Literature', literature: true, script: x.script, landmarks: x.landmarks,
  papers: x.english
    ? [{ title: 'Paper I: English literature, about 1600 to 1900', units: ['Literary history and movements of the period', 'Shakespeare and the drama', 'Poetry: Donne to the Victorians', 'The novel from its rise to the end of the nineteenth century', 'Prose and criticism', 'Critical reading of the prescribed texts'] },
       { title: 'Paper II: English literature, about 1900 to 1990', units: ['Literary history and movements of the period', 'Modernist and later poetry', 'The twentieth-century novel', 'Drama', 'Indian and post-colonial writing in English', 'Critical reading of the prescribed texts'] }]
    : [{ title: `Paper I: History of the ${x.lang} language and literature`, units: [`Origin and development of ${x.lang}`, 'Its place among Indian languages and its dialects', `Script: ${x.script}`, 'Grammar and structure', 'Periods of the literature and their features', 'Literary movements and forms', 'Major writers and works', 'Folk and oral traditions', 'Modern trends'] },
       { title: 'Paper II: Critical study of prescribed texts', units: ['Close reading of the prescribed poetry', 'Close reading of the prescribed prose: fiction, drama, essays', 'Themes, form and style', 'Writers in their social and historical context', 'Explaining passages with reference to context'] }],
  why: x.english
    ? 'Suits graduates in English literature. Both papers test close reading and literary history, and the reading helps the essay paper.'
    : `Suits candidates who read ${x.lang} literature closely. The syllabus is short and stable, and good writing in the language is rewarded. Answers are normally written in ${x.lang}; check the current notification for the script rules.`,
  start: x.english ? ['Literary history: the Renaissance to the Victorians', 'Shakespeare: one tragedy and one comedy in depth', 'Romantic poetry', 'The modern novel', 'Practise explaining passages with reference to context']
    : [`History of the language: origin and development`, ...x.landmarks.slice(0, 3), 'Read each prescribed text twice and practise passages with reference to context'],
  books: x.english ? ['Edward Albert, History of English Literature', 'David Daiches, A Critical History of English Literature', 'M. H. Abrams, A Glossary of Literary Terms', 'The prescribed texts themselves, in good annotated editions']
    : ['The prescribed texts named in the current UPSC notification', `A standard history of ${x.lang} literature used for MA courses`, `The ${x.lang} language syllabus of a central university as a reading map`, 'Sahitya Akademi monographs on the major writers'],
  questions: x.english ? ['Discuss Shakespeare\'s use of the soliloquy in one tragedy you have studied.', 'How did the Romantic poets change the idea of nature in poetry?', 'Examine the treatment of time in one modernist novel.', 'What makes Indian writing in English Indian? Discuss with two writers.']
    : [`Trace the origin and development of ${x.lang} as a literary language.`, `Discuss the main features of ${x.landmarks[1] ?? 'one major period'}.`, `Examine the contribution of one major modern ${x.lang} writer.`, 'Explain a prescribed passage with reference to its context and comment on its style.'],
}));

export const OPTIONALS: Optional[] = [...(subjects as Optional[]), ...lit];
export const GROUPS = ['Humanities and social sciences', 'Commerce, law and management', 'Sciences', 'Engineering', 'Literature'];
export const GROUP_HI: Record<string, string> = { 'Humanities and social sciences': 'मानविकी और सामाजिक विज्ञान', 'Commerce, law and management': 'वाणिज्य, विधि और प्रबंधन', Sciences: 'विज्ञान', Engineering: 'इंजीनियरिंग', Literature: 'साहित्य' };

// Written topics, per subject.
const files = import.meta.glob<any>('../data/optionals/*.json', { eager: true, import: 'default' });
const BY: Record<string, { outline: Outline[]; topics: Topic[] }> = {};
for (const [path, d] of Object.entries(files)) {
  if (/catalog-/.test(path) || !d?.nodes) continue;
  const titles = new Map<string, { title: Bi; unit: Bi }>();
  for (const p of d.papers) for (const u of p.units) for (const n of u.nodes) titles.set(n.id, { title: n.title, unit: u.unit });
  const written = [...d.nodes].sort((a: any, b: any) => a.paper - b.paper || a.id.localeCompare(b.id));
  const freeN = Math.max(3, Math.ceil(written.length * 0.2));
  // Open: the first topic of each paper, then the highest-priority ones, up to a fifth.
  const free = new Set<string>(d.papers.map((p: any) => written.find((n: any) => n.paper === p.paper)?.id).filter(Boolean));
  for (const id of [...d.priority, ...written.map((n: any) => n.id)]) { if (free.size >= freeN) break; if (written.some((n: any) => n.id === id)) free.add(id); }
  const topics = written.map((n: any) => {
    const t = titles.get(n.id);
    return { id: n.id, slug: n.id, subject: d.optional, paper: n.paper, unit: t?.unit ?? { en: '' }, title: t?.title ?? { en: n.id }, free: free.has(n.id), data: n } as Topic;
  });
  BY[d.optional] = { outline: d.papers, topics };
}

export const optionalBySlug = (s: string) => OPTIONALS.find((o) => o.slug === s);
export const topicsOf = (o: Optional): Topic[] => (o.content ? BY[o.content]?.topics ?? [] : []);
export const outlineOf = (o: Optional): Outline[] => (o.content ? BY[o.content]?.outline ?? [] : []);
export const ALL_TOPICS: Topic[] = OPTIONALS.flatMap((o) => topicsOf(o));
export const optionalUrl = (o: Optional, lang: L = 'en') => `${lang === 'hi' ? '/hi' : ''}/optionals/${o.slug}/`;
export const topicUrl = (o: Optional, t: Topic, lang: L = 'en') => `${optionalUrl(o, lang)}${t.slug}/`;
export const bi = (v: any, lang: L): string => (typeof v === 'string' ? v : v?.[lang] || v?.en || '');
/** Short form of a long syllabus line: the part before the first semicolon. */
export const shortTitle = (t: Bi, lang: L) => { const s = bi(t, lang); const c = s.split(/;\s*/)[0]; return c.length > 90 ? c.slice(0, 88) + '…' : c; };
export const topicCount = ALL_TOPICS.length;
export const unitCount = (o: Optional) => o.papers.reduce((n, p) => n + p.units.length, 0);
/** Guides already on /guides/ for a subject (Geography and PSIR starter modules). */
export const GUIDE_PREFIX: Record<string, string> = { geography: 'geography-optional-', psir: 'psir-optional-' };

// --- The optionals pitch (13 Dec 2026, owner: "I don't think anyone in the market gives optionals ... don't be shy") ---
// Checked 13 Dec 2026: the big coaching apps do sell optionals, but each as its own course, for a handful of popular
// subjects (one app lists 14, another 8), at about ₹7,500 to ₹21,000 per optional, and few literatures. So the claim we
// make is the one that holds: all 48 here (the 23 literatures too), full written notes for the most-chosen ones in
// Hindi and English, in the same app as GS. No "only one in India" claims.
// 19 Dec 2026, owner: don't sell optionals as all free ("why should anyone pay?"). The notes open on a free account
// (about a fifth of each subject's topics with no sign-up); say what Plus adds: every answer checked, no weekly limit.
// 20 Dec 2026, owner: yes to the full optional notes needing Plus, with about a fifth of each subject left open.
/** Topics in a subject's syllabus (only for subjects with written notes). */
export const syllabusCount = (o: Optional) => outlineOf(o).reduce((n, p) => n + p.units.reduce((m, u) => m + u.nodes.length, 0), 0);
/** Written topics that are on the syllabus (a few extras, like a map practice set, don't count). */
export const writtenCount = (o: Optional) => { const ids = new Set(outlineOf(o).flatMap((p) => p.units.flatMap((u) => u.nodes.map((n) => n.id)))); return topicsOf(o).filter((t) => ids.has(t.id)).length; };
/** Subjects whose whole syllabus is written, topic by topic, in English and Hindi. */
export const COMPLETE: Optional[] = OPTIONALS.filter((o) => topicsOf(o).length && writtenCount(o) >= syllabusCount(o));
export const COMPLETE_TOPICS = COMPLETE.reduce((n, o) => n + writtenCount(o), 0);
/** Syllabus topics written across every subject (extras like a map practice set left out, so it matches the rows). */
export const WRITTEN_TOPICS = OPTIONALS.reduce((n, o) => n + writtenCount(o), 0);
export const LIT_COUNT = OPTIONALS.filter((o) => o.literature).length;
/** What one optional course costs elsewhere (big coaching apps' optional pages, read 13 Dec 2026). */
export const ELSEWHERE = { en: '₹7,500 to ₹21,000', hi: '₹7,500 से ₹21,000' };
