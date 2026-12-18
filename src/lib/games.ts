// The exam games (Dec 2026). Each game is one folder in public/ (public/mandal-rush/ is served at /mandal-rush/) with
// its own game.json (id, exam, title, tagline, languages, minutes per pace) and band.json (the tile's words in each
// language). This reads them at build time, so a new game folder shows on /games/ with no other edit. District
// Dispatch (public/dispatch/) came before the format and is described here by hand.
import fs from 'node:fs';
import path from 'node:path';
import type { Lang } from './content';
import { shown } from './scope';

export interface GameCount { n: number; label: string }
export interface GameBand { pill: string; headline: string; lede: string; counts: GameCount[]; button: string; small: string; posterAlt: string }
export interface Game {
  id: string;
  exam: string;
  /** Short exam name for the tile and page, e.g. "TGPSC Group 1". */
  examName: string;
  langs: string[];
  minutes: { relaxed: number; standard: number; rush: number };
  title: Record<string, string>;
  tagline: Record<string, string>;
  band: Record<string, GameBand>;
  poster: string;
}

/** Our exam ids and how the page names them. */
export const EXAM_NAMES: Record<string, string> = {
  'tspsc-group1': 'TGPSC Group 1',
  'appsc-group1': 'APPSC Group 1',
  'ssc-cgl': 'SSC CGL',
  'ibps-po': 'IBPS PO',
  'sbi-po': 'SBI PO',
  'rrb-ntpc': 'RRB NTPC',
  upsc: 'UPSC',
};

/** Native names of the languages a game can be played in, for "Play in తెలుగు". */
export const LANG_NAMES: Record<string, string> = { en: 'English', hi: 'हिंदी', te: 'తెలుగు' };

/** The order on /games/: the state exams first (closest to launch), then SSC, banks and railways. */
const ORDER = ['tspsc-group1', 'appsc-group1', 'ssc-cgl', 'ibps-po', 'sbi-po', 'rrb-ntpc'];

const DISPATCH: Game = {
  id: 'dispatch',
  exam: 'upsc',
  examName: 'UPSC',
  langs: ['en', 'hi'],
  minutes: { relaxed: 15, standard: 15, rush: 15 },
  title: { en: 'District Dispatch', hi: 'District Dispatch' },
  tagline: { en: 'Five days as a District Magistrate. Every choice has a result.', hi: '5 दिन DM बनकर देखें। हर फ़ैसले का नतीजा है।' },
  band: {
    en: { pill: 'Free game · UPSC', headline: 'District Dispatch', lede: 'Pick IAS or IPS, take the oath, and run Suryapur for five days: water riots, floods, a missing child, a hooch tragedy. Use the right law for a masterstroke, and face the evening interview.',
      counts: [{ n: 2, label: 'services' }, { n: 50, label: 'crises' }, { n: 15, label: 'minutes' }], button: 'Play District Dispatch', small: 'An independent practice game by Aspiran.', posterAlt: 'The District Dispatch map: Suryapur with a crisis pin at Old Town' },
    hi: { pill: 'फ़्री game · UPSC', headline: 'District Dispatch', lede: 'IAS या IPS चुनें, शपथ लें, और 5 दिन सूर्यपुर चलाएँ: पानी पर दंगा, बाढ़, एक लापता बच्चा, ज़हरीली शराब। सही क़ानून लगाकर masterstroke मारें, और शाम का interview face करें।',
      counts: [{ n: 2, label: 'services' }, { n: 50, label: 'मुसीबतें' }, { n: 15, label: 'मिनट' }], button: 'District Dispatch खेलें', small: 'Aspiran का एक स्वतंत्र practice game.', posterAlt: 'डिस्ट्रिक्ट डिस्पैच का नक्शा: सूर्यपुर, पुराने शहर में संकट' },
  },
  poster: '/dispatch/poster.webp',
};

function readGames(): Game[] {
  const pub = path.join(process.cwd(), 'public');
  const out: Game[] = [];
  for (const dir of fs.readdirSync(pub, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    const g = path.join(pub, dir.name, 'game.json'), b = path.join(pub, dir.name, 'band.json');
    if (!fs.existsSync(g) || !fs.existsSync(b)) continue;
    const meta = JSON.parse(fs.readFileSync(g, 'utf8'));
    if (meta.brand !== 'aspiran' || meta.id !== dir.name) continue;
    out.push({ id: meta.id, exam: meta.exam, examName: EXAM_NAMES[meta.exam] ?? meta.exam, langs: meta.langs, minutes: meta.minutes,
      title: meta.title, tagline: meta.tagline, band: JSON.parse(fs.readFileSync(b, 'utf8')), poster: `/${meta.id}/poster.webp` });
  }
  return out.sort((a, b) => ORDER.indexOf(a.exam) - ORDER.indexOf(b.exam));
}

/** Every game, newest exam games first and District Dispatch last. While UPSC_ONLY is on (lib/scope.ts), only UPSC games. */
export const GAMES: Game[] = [...readGames(), DISPATCH].filter((g) => shown(g.exam));

/** The game's address for a page in this language: the game's own copy in that language when it has one. */
export function gameUrl(g: Game, lang: Lang | string): string {
  return lang !== 'en' && g.langs.includes(lang) ? `/${g.id}/?lang=${lang}` : `/${g.id}/`;
}

/** The tile's words for a page language: the game's own Hindi when it has it, else English. */
export const bandFor = (g: Game, lang: Lang | string): GameBand => g.band[lang] ?? g.band.en;
