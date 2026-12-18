// UPSC only (18 Dec 2026). The owner asked that aspiran.in talk only about UPSC for now. While `upscOnly` is true in
// src/data/scope.json:
// - pages for the other exams (TGPSC and APPSC Group 1, SSC CGL, IBPS PO, SBI PO, RRB NTPC) are built as redirects to a
//   UPSC page: the state hubs to /free/, their articles and exam-day explainers to /guides/, the free exam guides to
//   /books/, the games hub to District Dispatch;
// - hubs, menus, the footer, llms.txt and the sitemap leave them out;
// - the static files listed under heldPublic (the six exam games, the Group 1 quiz, the guide readers, the exam-day
//   checklists) are taken out of dist/ after the build and replaced by redirects (astro.config.mjs, upsc-only step).
// Nothing is deleted: every source file stays where it was. To bring it all back, set upscOnly to false and build.
import scope from '../data/scope.json';

export const UPSC_ONLY: boolean = scope.upscOnly === true;

/** True for UPSC content. Pages with no exam named are UPSC pages (the site's default). */
export const isUpsc = (exam?: string | null) => !exam || /^upsc/i.test(exam);

/** Whether content for this exam is shown on the site right now. */
export const shown = (exam?: string | null) => !UPSC_ONLY || isUpsc(exam);

/** Where a held page's address sends visitors while UPSC_ONLY is on. */
export const HELD_TO = { state: '/free/', guide: '/guides/', freeGuide: '/books/', games: '/dispatch/', gamesHi: '/dispatch/?lang=hi', play: '/play/' } as const;
