// What stays free on the site, and what asks for a free sign-up (owner, 4 Dec 2026).
// PYQs and daily current affairs stay fully open. In notes, answer frames, ethics cases, essays, judgments, schemes,
// labs and the Binge shorts, the best ~20% stay open; the rest show a preview and "Join free to open it".
// The glossary and the "Not alone" shorts stay open (reference and campaign).
// "Best" is chosen once, on the English set, so a page is free or locked in both languages:
//   pages: how often UPSC has asked its syllabus line (PYQs, Mains and Prelims), then Hindi available, then depth.
//   labs and shorts: picked by hand for range and openings (see the lists below).
import { type Page, type SectionId, allPages } from './content';
import { pyqPulse } from './visual';
import { SHORTS, MINUTE, type Short } from './shorts';

export const SHARE = 0.2;
export const GATED: SectionId[] = ['notes', 'mains-answer-writing', 'ethics-case-studies', 'essay-topics', 'landmark-judgments', 'government-schemes'];
const nodesOf = (p: Page) => [...new Set([p.data.node, ...(p.data.nodes ?? [])].filter(Boolean))] as string[];
const depth = (p: Page) => JSON.stringify(p.data).length;
const score = (p: Page) => pyqPulse(nodesOf(p)).total * 10 + (p.hindi ? 25 : 0) + Math.min(depth(p) / 400, 30);

const FREE_PAGES = new Set<string>();
for (const sec of GATED) {
  const ps = allPages('en').filter((p) => p.section === sec);
  const n = Math.max(4, Math.ceil(ps.length * SHARE));
  ps.map((p) => ({ p, s: score(p) })).sort((a, b) => b.s - a.s).slice(0, n).forEach(({ p }) => FREE_PAGES.add(`${p.section}/${p.slug}`));
}
export const pageFree = (p: Page) => !GATED.includes(p.section) || FREE_PAGES.has(`${p.section}/${p.slug}`);

// Labs: 22 of 108, every subject, the ones with the strongest "you decide" moment.
export const FREE_LABS = new Set(['floor', 'bill', 'emergency', 'president', 'policy', 'gst', 'msp', 'deficit', 'cpi',
  'monsoon', 'enso', 'cyclone', 'seasons', 'carbon', 'ozone', 'foodchain', 'orbit', 'reactor', 'epidemic', 'ethics', 'direction', 'venn']);
export const labFree = (slug: string) => FREE_LABS.has(slug);

// Binge: the 12 starters plus 8 more across the shelves, and a fifth of the one-minute GS videos.
const MORE_SHORTS = ['ambedkars-three-warnings', 'case-file-the-flood-warning-at-two-a-m', 'mangroves-the-sundarbans-shield', 'msp-myths-and-facts',
  'ajanta-caves-lost-and-found', 'two-sides-one-nation-one-election', 'savitribai-phules-first-school', 'the-lion-capitals-long-journey'];
const STARTER_IDS = ['the-emperor-who-regretted-a-war', 'the-pillar-that-hasnt-rusted', 'gold-on-a-plane', 'the-secret-radio-of-1942', 'monkey-king-bridge',
  'twenty-four-days-to-dandi', 'two-sides-a-uniform-civil-code', 'chicago-1893', 'case-file-the-gift-basket', 'the-village-that-voted-by-pot',
  'over-550-states-one-union', 'i-am-a-harappan-seal'];
const FREE_SHORTS = new Set<string>([...STARTER_IDS, ...MORE_SHORTS].filter((id) => SHORTS.some((s) => s.id === id)));
// Top up to 20% if any listed id has gone from the feed: first of each shelf format not yet in.
for (const s of SHORTS) { if (FREE_SHORTS.size >= Math.ceil(SHORTS.length * SHARE)) break; if (![...FREE_SHORTS].some((id) => SHORTS.find((x) => x.id === id)?.format === s.format)) FREE_SHORTS.add(s.id); }
for (const s of SHORTS) { if (FREE_SHORTS.size >= Math.ceil(SHORTS.length * SHARE)) break; FREE_SHORTS.add(s.id); }
MINUTE.filter((_, i) => i % 5 === 0).forEach((s) => FREE_SHORTS.add(s.id));
export const shortFree = (s: Short) => FREE_SHORTS.has(s.id);
export const freeShortIds = () => [...FREE_SHORTS];
