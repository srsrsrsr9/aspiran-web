// Free study guides (18 Dec 2026): one A4 guide per exam from the marketing job (SSC CGL, TGPSC Group 1, APPSC Group 1,
// Bank PO, RRB NTPC), each in English plus Hindi or Telugu. The web readers (one HTML file per language) live in
// public/free-guides/<id>/ and are open to all. The PDFs are not on the site: as with the workbooks at /books/, a visitor
// asks for the PDF on WhatsApp, which gives us the lead. Landing copy comes from each guide's landing.md
// (src/data/free-guides.json, built by the import).
import data from '../data/free-guides.json';
import { waUrl } from '../i18n';
import { EXAM_NAMES } from './games';

export interface FreeGuideCopy { headline: string; bullets: [string, string][]; inside: string; small?: string }
export interface FreeGuide { id: string; exam: string; langs: string[]; title: Record<string, string>; pages: Record<string, number>; practice?: number;
  pitch: Record<string, string>; alt: Record<string, string>; landing: Record<string, FreeGuideCopy>; targets: string[] }
export const FREE_GUIDES = data as unknown as FreeGuide[];
export const freeGuideUrl = (g: FreeGuide) => `/free-guides/${g.id}/`;
export const readerUrl = (g: FreeGuide, l: string) => `/free-guides/${g.id}/read-${l}.html`;
export const coverUrl = (g: FreeGuide, l: string) => `/free-guides/${g.id}/cover/ebook-${l}.png`;
export const examName = (g: FreeGuide) => (g.exam === 'bank-po' ? 'Bank PO (IBPS PO and SBI PO)' : g.exam === 'tgpsc-group1' ? 'TGPSC Group 1' : EXAM_NAMES[g.exam] ?? g.exam);
export const LANG_NAME: Record<string, string> = { en: 'English', hi: 'हिंदी', te: 'తెలుగు' };
/** The guide's own language first (Hindi or Telugu), then English. */
export const native = (g: FreeGuide) => g.langs.find((l) => l !== 'en') ?? 'en';
export const pdfAsk = (g: FreeGuide, l: string) => waUrl(l === 'hi'
  ? `नमस्ते Aspiran, मुझे "${g.title.hi ?? g.title.en}" की PDF (हिंदी) चाहिए।`
  : l === 'te' ? `నమస్తే Aspiran, నాకు "${g.title.te ?? g.title.en}" PDF (తెలుగు) కావాలి.`
  : `Hi Aspiran, please send me the PDF of "${g.title.en}" (English).`);
