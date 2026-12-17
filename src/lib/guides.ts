// Study guides (4 Dec 2026): longer notes for the parts of the syllabus the app's feed doesn't cover yet (essay, GS4
// theory, world and ancient history, IR, GS3 security, CSAT verbal, the Geography and PSIR optionals, the qualifying
// papers, an English–Hindi word list). Source: the content-gaps drafts in project files, published on the owner's word
// ("publish everything", 4 Dec 2026) without a separate fact check. Markdown files live in src/guides/.
// The same free/sign-up split as the rest of the site: `free: true` in a file's front matter keeps it open (5 of 22).
export interface Guide { slug: string; title: string; exam?: string; description?: string; group: string; free: boolean; order: number; paper: string; lang: string; made: string; words: number; Content: any }
const mods = import.meta.glob<any>('../guides/*.md', { eager: true });
export const GUIDES: Guide[] = Object.entries(mods).map(([path, m]) => ({
  slug: path.split('/').pop()!.replace(/\.md$/, ''), exam: 'UPSC', ...m.frontmatter,
  words: String(m.rawContent?.() ?? '').split(/\s+/).length, Content: m.Content,
})).sort((a, b) => a.order - b.order);
export const GROUP_ORDER = [...new Set(GUIDES.map((g) => g.group))];
export const guideUrl = (g: Guide) => `/guides/${g.slug}/`;
