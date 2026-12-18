// Study guides (4 Dec 2026): longer notes for the parts of the syllabus the app's feed doesn't cover yet (essay, GS4
// theory, world and ancient history, IR, GS3 security, CSAT verbal, the Geography and PSIR optionals, the qualifying
// papers, an English–Hindi word list). Source: the content-gaps drafts in project files, published on the owner's word
// ("publish everything", 4 Dec 2026) without a separate fact check. Markdown files live in src/guides/.
// 18 Dec 2026: the marketing job's 21 search articles (UPSC, TGPSC, APPSC, SSC CGL, IBPS PO, SBI PO, RRB NTPC) and 7
// exam-day explainers joined, each in English plus Hindi or Telugu. `kind` is article or explainer, `family` names the
// piece, `twins` maps each language to its page, and `checklist` names the explainer's folder in public/exam-day/.
// The same free/sign-up split as the rest of the site: `free: true` in a file's front matter keeps it open (5 of 22).
import { shown } from './scope';
export interface Guide { slug: string; title: string; exam?: string; description?: string; group: string; free: boolean; order: number; paper: string; lang: string; made: string; words: number; Content: any;
  kind?: 'article' | 'explainer'; family?: string; twins?: Record<string, string>; checklist?: string }
const mods = import.meta.glob<any>('../guides/*.md', { eager: true });
/** Every guide file, shown or not. Only the /guides/<slug>/ route reads this (to redirect the held ones). */
export const ALL_GUIDES: Guide[] = Object.entries(mods).map(([path, m]) => ({
  slug: path.split('/').pop()!.replace(/\.md$/, ''), exam: 'UPSC', ...m.frontmatter,
  words: String(m.rawContent?.() ?? '').split(/\s+/).length, Content: m.Content,
})).sort((a, b) => a.order - b.order);
/** The guides on the site. While UPSC_ONLY is on (lib/scope.ts), other exams' articles and explainers are held back. */
export const GUIDES: Guide[] = ALL_GUIDES.filter((g) => shown(g.exam));
export const GROUP_ORDER = [...new Set(GUIDES.map((g) => g.group))];
export const guideUrl = (g: Guide) => `/guides/${g.slug}/`;
/** Pages shown as their own entry on /guides/: English pages, and older guides that have no twin. */
export const PRIMARY = GUIDES.filter((g) => !g.twins || g.lang === 'en');
export const LANG_LABEL: Record<string, string> = { en: 'English', hi: 'हिंदी', te: 'తెలుగు' };
/** The lang attribute for a guide's text: Hindi and Telugu pages say so; English needs nothing. */
export const langAttr = (g: Guide) => (g.lang === 'hi' || g.lang === 'te' ? g.lang : undefined);
