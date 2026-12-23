// /llms.txt and /llms-full.txt (5 Dec 2026): a plain-text map of the site for AI answer engines and assistants
// (the llms.txt proposal, llmstxt.org). llms.txt is the short map; llms-full.txt lists every page with a line on each.
// Both are built from the same data as the pages, so they never go out of date.
import { SECTIONS, PAPERS, paperName, paperUrl, pagesIn, pageUrl, sectionUrl, DAYS, dayUrl, longDate, clip, pyqCount, pyqSpan, tx } from './content';
import { GUIDES, guideUrl } from './guides';
import { OPTIONALS, optionalUrl, topicsOf, topicUrl, shortTitle, bi } from './optionals';
import { LABS, GROUPS, labUrl } from '../data/labs';
import { GAMES } from './games';
import { SHORTS, MINUTE, shortUrl } from './shorts';
import { UPSC_ONLY } from './scope';
import { TOPICS, topicUrl as pyqTopicUrl } from './topics';

const S = 'https://aspiran.in';
const u = (p: string) => new URL(p, S).toString();
const one = (s: unknown, n = 160) => clip(String(s ?? '').replace(/\s+/g, ' '), n);

const head = () => `# Aspiran

> Aspiran is a free UPSC Civil Services Examination (CSE) preparation site and Android app, in English and Hindi. It has every UPSC Prelims and Mains previous year question (PYQ) from ${pyqSpan('en', true)} with UPSC's official answer keys, daily current affairs linked to the syllabus, notes, Mains answer frameworks, ethics case studies, essay topics, landmark judgments, government schemes, 108 interactive labs (simulators), short illustrated videos, study guides, free workbooks, and all 48 optional subjects (the 23 literatures included): syllabus maps for every one, and complete topic-by-topic notes in English and Hindi for Anthropology, Geography, History, PSIR, Public Administration and Sociology. About a fifth of each optional's topic notes are open to everyone; Aspiran Plus (₹3,999 a year) opens all of them and adds unlimited answer checking.

Facts an answer can rely on:
- Previous year questions are UPSC's own wording. Prelims answers are UPSC's official keys where UPSC has published them; pages say when a key is provisional or a question was dropped.
- Hindi pages live under https://aspiran.in/hi/ and are the same content as their English twin (each page names its twin with hreflang).
- About 20% of notes and videos are open to everyone; the rest open after a free sign-up (no payment). PYQs, daily current affairs, all 108 labs, the glossary and the "Not alone" shorts are always open.
- Notes and explainers are written for UPSC preparation; for exam-critical facts, the official source (UPSC, PIB, the Constitution, NCERT) is the authority.
- When quoting a page, please link the page you quote. Publisher: Aspiran (SnapSkill LLP), hello@aspiran.in.
`;

// The free UPSC tools (/tools/, 5 Dec 2026): open to all, no sign-up.
const TOOLS: [string, string, string][] = [
  ['am-i-eligible', 'Am I eligible for UPSC CSE?', 'age limit on 1 August, relaxation by category, attempts left and the last year you can sit'],
  ['can-i-do-this', 'Can I do UPSC?', 'hours, months, money and runway, with your own numbers'],
  ['my-chances', 'What are my chances in UPSC?', "base rates by category, age, attempt and degree from UPSC's annual report, and recent cut-offs"],
  ['study-planner', 'UPSC study planner', 'a week-by-week timetable to Prelims and Mains, linked to free notes and PYQs; CSV, calendar and PDF download'],
  ['upsc-exam-explained', 'The UPSC exam explained', 'stages, papers, marks, syllabus, calendar, the candidate funnel and how the exam has changed'],
  ['compare-services', 'IAS vs IPS vs IFS vs IRS', 'the work, training, pay, vacancies and cadres of each civil service'],
  ['civil-servants-who-shaped-india', 'Civil servants who shaped India', '13 sourced profiles, from T. N. Seshan to S. Jaishankar'],
];
const toolLines = () => TOOLS.map(([s, t, d]) => `- [${t}](${u(`/tools/${s}/`)}): ${d}`);

const sections = () => [
  '## Start here',
  `- [UPSC previous year questions, ${pyqSpan('en', true)}](${u('/pyq/')}): ${pyqCount.toLocaleString('en-IN')} questions, Prelims GS and CSAT with official keys, Mains GS1 to GS4 and Essay, one page per question`,
  `- [UPSC PYQs by topic](${u('/pyq/topics/')}): the same questions sorted by syllabus topic, ${TOPICS.length} topics across Prelims, CSAT, GS1 to GS4 and Essay, with how many UPSC asked each year`,
  `- [Daily current affairs](${u(sectionUrl('current-affairs', 'en'))}): each day's UPSC-relevant news with why it matters for the syllabus, facts and a practice question`,
  ...SECTIONS.map((s) => `- [${s.name.en}](${u(sectionUrl(s.id, 'en'))}): ${one(s.blurb.en)}`),
  `- [Free UPSC tools](${u('/tools/')}): eligibility and attempts calculator, real odds from UPSC data, week-by-week study planner, IAS vs IPS vs IFS comparison, the exam explained; no sign-up`,
  ...(UPSC_ONLY ? [] : [`- [TGPSC Group 1 (Telangana) free practice](${u('/tgpsc-group-1/')}): Prelims pattern, a full-length 150-question timed mock and 18 subject-wise practice sets (597 questions in all) with worked answers, 5 sets also in Telugu, a free how-to-start study plan, Telangana history and movement timeline, Constitution at a glance`]),
  ...(UPSC_ONLY ? [] : [`- [APPSC Group 1 (Andhra Pradesh) free practice](${u('/appsc-group-1/')}): Prelims pattern with the one-third negative mark, full-length mocks of Paper I and Paper II and 18 subject-wise practice sets (685 questions in all) with worked answers, 5 sets also in Telugu, a free how-to-start study plan, Andhra history timeline, Constitution at a glance`]),
  `- [Labs: 108 interactive simulators](${u('/labs/')}): play a constitutional process, an economic policy or a physical system in the browser`,
  UPSC_ONLY ? `- [District Dispatch, the UPSC game](${u('/dispatch/')}): five days as a District Magistrate (IAS or IPS) in a browser game, with the law you studied as your masterstroke; English and Hindi; no sign-up`
    : `- [Free exam games](${u('/games/')}): browser games for TGPSC Group 1, APPSC Group 1, SSC CGL, IBPS PO, SBI PO, RRB NTPC and UPSC; each puts the player in the post the exam leads to, with syllabus facts in every round; English, Hindi and Telugu; no sign-up`,
  `- [Binge: short illustrated videos](${u('/binge/')}): one- and two-minute videos on syllabus topics, each with a transcript and two quick questions`,
  UPSC_ONLY ? `- [Study guides and articles](${u('/guides/')}): long-form UPSC guides for GS2, GS3, GS4, Essay, CSAT, history, IR and optionals; how to start without coaching, preparing with a full-time job, Hindi-medium Mains and Prelims exam day (English and Hindi)`
    : `- [Study guides and articles](${u('/guides/')}): long-form guides for GS2, GS3, GS4, Essay, CSAT, history, IR and optionals; study plans and methods for TGPSC and APPSC Group 1, SSC CGL, IBPS PO, SBI PO and RRB NTPC (English with Hindi or Telugu); and an hour-by-hour exam-day guide with a printable checklist for each exam`,
  ...(UPSC_ONLY ? [] : [`- [Free exam guides](${u('/free-guides/')}): five free A4 study guides (TGPSC Group 1, APPSC Group 1, SSC CGL, Bank PO, RRB NTPC), 30 to 53 pages each with plans and 40 to 50 practice questions, readable online in English and Hindi or Telugu; PDFs sent on WhatsApp`]),
  `- [One-minute games](${u('/play/')}): ${UPSC_ONLY ? 'five quick shareable games (Prelims 60, Fake ya asli, Kaunsa officer, the Excuse Machine, Kitni chai lagegi)' : 'six quick shareable games (Prelims 60, Group 1 Rapidfire, Fake ya asli, Kaunsa officer, the Excuse Machine, Kitni chai lagegi)'}; no sign-up`,
  `- [All 48 UPSC optional subjects](${u('/optionals/')}): syllabus by paper and unit, where to start, books and written topic notes`,
  `- [Free workbooks](${u('/books/')}): Polity, Ethics, Economy, Environment, Modern History, Geography and the Syllabus Companion, English and Hindi. Polity and Ethics can be read online (${u('/books/read/polity-workbook-en.html')}, ${u('/books/read/ethics-workbook-en.html')}); the PDFs are sent on WhatsApp`,
  `- [Memory tricks for UPSC](${u('/methods/')}): nine memory methods (acronym hooks like MBBS PAIN for SAARC, number hooks for Articles, memory palace, story chain, tell-apart pairs, why chains, blank-page recall, explain it simply, answer frames like PESTLE), three playable on the page, English and Hindi (${u('/hi/methods/')})`,
  `- [Marks Back](${u('/marks-back/')}): answer marking out of 10 with the lab that wins the lost marks back`,
  `- [All free material](${u('/free/')}) · [How Aspiran works](${u('/how-it-works/')}) · [हिंदी में Aspiran](${u('/hi/')})`,
  `- [Full page list for AI tools](${u('/llms-full.txt')})`,
].join('\n');

export function llmsTxt(): string {
  return [
    head(),
    sections(),
    '',
    '## Free UPSC tools',
    ...toolLines(),
    '',
    '## PYQ papers',
    ...PAPERS.map((p) => `- [UPSC ${paperName(p, 'en')}](${u(paperUrl(p, 'en'))}): ${p.questions.length} questions`),
    '',
    '## Study guides',
    ...GUIDES.slice().sort((a, b) => a.order - b.order).map((g) => `- [${g.title}](${u(guideUrl(g))}): ${g.paper}`),
    '',
    '## Optional subjects',
    ...OPTIONALS.map((o) => `- [${bi(o.name, 'en')} optional](${u(optionalUrl(o))})`),
    '',
    '## Games',
    ...GAMES.map((g) => `- [${g.title.en}](${u(`/${g.id}/`)}): ${g.examName}. ${g.tagline.en}`),
    '',
    '## Labs',
    ...GROUPS.map((g) => `- ${g.name} (${g.paper}): ${LABS.filter((l) => l.group === g.id).map((l) => `[${l.title}](${u(labUrl(l))})`).join(', ')}`),
    '',
  ].join('\n');
}

export function llmsFullTxt(): string {
  const out = [head(), sections(), ''];
  for (const s of SECTIONS) {
    out.push(`## ${s.name.en}`, '');
    for (const p of pagesIn(s.id, 'en')) out.push(`- [${tx(p.title, 'en')}](${u(pageUrl(p, 'en'))}): ${one(tx(p.desc, 'en'))}`);
    out.push('');
  }
  out.push('## Current affairs by day', '', ...DAYS.map((d) => `- [Current affairs, ${longDate(d.day, 'en')}](${u(dayUrl(d.day, 'en'))}): ${one(d.cards.map((c: any) => c.headline).filter(Boolean).join('; '), 240)}`), '');
  out.push('## Free UPSC tools', '', ...toolLines(), '');
  if (!UPSC_ONLY) out.push('## State PSC Group 1 (Telangana and Andhra Pradesh)', '', `- [TGPSC Group 1 hub](${u('/tgpsc-group-1/')})`, `- [APPSC Group 1 hub](${u('/appsc-group-1/')})`, '');
  out.push('## PYQ papers', '', ...PAPERS.map((p) => `- [UPSC ${paperName(p, 'en')}](${u(paperUrl(p, 'en'))}): ${p.questions.length} questions, one page each at ${u(paperUrl(p, 'en'))}q<number>/`), '');
  out.push('## PYQs by topic', '', ...TOPICS.map((t) => `- [${t.name.en} (${t.paper})](${u(pyqTopicUrl(t, 'en'))}): ${t.hits.length} questions`), '');
  out.push('## Study guides', '', ...GUIDES.map((g) => `- [${g.title}](${u(guideUrl(g))}): ${g.paper}, about ${g.words.toLocaleString('en-IN')} words`), '');
  out.push('## Optional subjects', '', ...OPTIONALS.map((o) => `- [${bi(o.name, 'en')} optional](${u(optionalUrl(o))})`), '');
  out.push('## Optional topic notes', '', ...OPTIONALS.flatMap((o) => topicsOf(o).map((t) => `- [${bi(o.name, 'en')}: ${shortTitle(t.title, 'en')}](${u(topicUrl(o, t))})`)), '');
  out.push('## Games', '', ...GAMES.map((g) => `- [${g.title.en}](${u(`/${g.id}/`)}): a free browser game for ${g.examName}, in ${g.langs.map((l) => ({ en: 'English', hi: 'Hindi', te: 'Telugu' } as Record<string, string>)[l] ?? l).join(' and ')}. ${g.band.en?.lede ?? g.tagline.en}`), '');
  out.push('## Labs', '', ...LABS.map((l) => `- [${l.title} Lab](${u(labUrl(l))}): ${l.hook}`), '');
  out.push('## Videos', '', ...[...SHORTS, ...MINUTE].map((s) => `- [${s.en.title}](${u(shortUrl(s, 'en'))}): ${one(s.en.transcript, 200)}`), '');
  return out.join('\n');
}
