// State Group 1 exams (TGPSC, APPSC), Dec 2026: the public pages read the same practice sets and revision sheets the
// app imports, straight from content/aspiran/<exam>/<pack>/. A set or sheet marked "free" shows in full here; the rest
// show a summary and the free sign-up.
const mocks = import.meta.glob<any>('../data/state-psc/*/aspiran-*-core-2026-12/mock-paper/*.json', { eager: true, import: 'default' });
// The app has no exam choice yet, so it can't show state-exam sets to the right members. Until it can, the website opens
// every set and sheet in full; the items' own "free" marks are kept for the app.
const OPEN_ALL = true;
const reads = import.meta.glob<any>('../data/state-psc/*/aspiran-*-core-2026-12/long-read/*.json', { eager: true, import: 'default' });

export interface StateExam {
  id: 'tspsc-group1' | 'appsc-group1';
  slug: string;
  name: string;
  short: string;
  commission: string;
  state: string;
  facts: [string, string][];
  faq: [string, string][];
}

export const STATE_EXAMS: StateExam[] = [
  {
    id: 'tspsc-group1', slug: 'tgpsc-group-1', name: 'TGPSC Group 1', short: 'TGPSC', state: 'Telangana',
    commission: 'Telangana State Public Service Commission',
    facts: [
      ['Prelims paper', 'General Studies and Mental Ability'],
      ['Questions and marks', '150 questions, 150 marks'],
      ['Time', '2 hours 30 minutes'],
      ['Negative marking', 'None in the scheme we checked'],
      ['What Prelims does', 'Screens candidates for the written Mains'],
    ],
    faq: [
      ['How many questions are in TGPSC Group 1 Prelims?', 'One paper of 150 objective questions for 150 marks, in two and a half hours, according to the commission\'s scheme of examination.'],
      ['Is there negative marking in TGPSC Group 1 Prelims?', 'The scheme of examination we checked does not provide for negative marking. Check the notification for your cycle, because the commission can change the rules.'],
      ['What does the TGPSC Group 1 Prelims syllabus cover?', 'Thirteen areas: current affairs; international relations; general science; environment and disaster management; economic and social development of India; world, Indian and Telangana geography; history and cultural heritage of India; Constitution and polity; governance and public policy; policies of Telangana; society, culture, heritage, arts and literature of Telangana; social exclusion and inclusive policies; and logical reasoning and data interpretation.'],
      ['Are these practice questions from real TGPSC papers?', 'No. Every question and explanation was written for practice on Aspiran, from the standard sources named on each set. They are not official papers.'],
      ['Is this free?', 'Yes. Every practice set, full mock and revision sheet on this page is open to everyone, with no sign-up.'],
      ['Can I practise in Telugu?', 'Five sets have a Telugu version: switch to తెలుగు at the top of the set. The Telugu is a draft translation that a Telugu-speaking editor has not checked yet, so if the two differ, go by the English.'],
    ],
  },
  {
    id: 'appsc-group1', slug: 'appsc-group-1', name: 'APPSC Group 1', short: 'APPSC', state: 'Andhra Pradesh',
    commission: 'Andhra Pradesh Public Service Commission',
    facts: [
      ['Prelims papers', 'Paper I General Studies; Paper II General Aptitude'],
      ['Each paper', '120 questions, 120 marks, 120 minutes'],
      ['Negative marking', 'A third of the question\'s marks off for each wrong answer'],
      ['Source', 'APPSC notification 07/2026'],
    ],
    faq: [
      ['How many papers are in APPSC Group 1 Prelims?', 'Two objective papers: Paper I, General Studies, and Paper II, General Aptitude. Each has 120 questions for 120 marks in 120 minutes (notification 07/2026).'],
      ['Is there negative marking in APPSC Group 1 Prelims?', 'Yes. The notification says each wrong answer is penalised with one third of the marks for that question.'],
      ['What does Paper I cover?', 'Four parts of 30 marks each: history and culture; Constitution, polity, social justice and international relations; Indian and Andhra Pradesh economy and planning; and geography of the world, India and Andhra Pradesh.'],
      ['What does Paper II cover?', 'Mental and psychological abilities for 60 marks (reasoning, arithmetic, data interpretation, emotional and social intelligence), science and technology for 30 marks, and current events for 30 marks.'],
      ['Are these practice questions from real APPSC papers?', 'No. Every question and explanation was written for practice on Aspiran, from the standard sources named on each set. They are not official papers.'],
      ['Is this free?', 'Yes. Every practice set, full mock and revision sheet on this page is open to everyone, with no sign-up.'],
      ['Can I practise in Telugu?', 'Five sets have a Telugu version: switch to తెలుగు at the top of the set. The Telugu is a draft translation that a Telugu-speaking editor has not checked yet, so if the two differ, go by the English.'],
    ],
  },
];

export const LETTERS = ['A', 'B', 'C', 'D'];

export interface StateSet { exam: string; id: string; slug: string; title: string; section: string; paper: string; free: boolean; minutes: number; marking: any; note: string; sources: string; questions: any[]; te: boolean; titleTe: string; noteTe: string }
export interface StateRead { exam: string; id: string; slug: string; title: string; topic: string; free: boolean; minutes: number; en: any; sources: string }

const slugOf = (id: string) => id.replace(/^(tg1|ap1)-core-(read-)?/, '');

export const stateSets = (exam: string): StateSet[] => Object.values(mocks).filter((d) => d.exam === exam)
  .map((d) => ({ exam, id: d.id, slug: 'practice-' + slugOf(d.id), title: d.title.en, section: d.section, paper: d.paper, free: OPEN_ALL || !!d.free,
    minutes: d.minutes, marking: d.marking, note: d.note?.en ?? d.note ?? '', sources: d.sources?.en ?? d.sources ?? '', questions: d.questions,
    te: (d.languages ?? []).includes('te') && d.questions.every((q: any) => q.te), titleTe: d.title?.te ?? '', noteTe: d.note?.te ?? '' }))
  .sort((a, b) => Number(b.free) - Number(a.free) || a.title.localeCompare(b.title));

export const stateReads = (exam: string): StateRead[] => Object.values(reads).filter((d) => d.exam === exam)
  .map((d) => ({ exam, id: d.id, slug: slugOf(d.id), title: d.title.en, topic: d.topic, free: OPEN_ALL || !!d.free, minutes: d.minutes, en: d.en, sources: d.sources?.en ?? '' }))
  .sort((a, b) => Number(b.free) - Number(a.free) || a.title.localeCompare(b.title));

/** The question text as the app shows it: stem, numbered statements, then the ask. */
export const questionLines = (q: any, lang: 'en' | 'te' = 'en'): string[] => { const b = q[lang]; return [b.stem, ...(b.statements ?? []).map((s: string, i: number) => `${i + 1}. ${s}`), b.ask].filter(Boolean); };
