// The day's picture for link previews, feeds and Google Discover (20 Dec 2026). Discover shows large pictures only from
// images at least 1200 px wide (16:9 here), and asks for a picture of the story, not a logo, with little text on it. So
// it is the line-art motif of the day's first story (the same motif and palette as its cover on the page, lib/visual.ts),
// with the date and three short labels. Drawn as SVG, turned into PNG at build time by src/pages/og/ca/[day].png.ts.
import { ICONS, PALETTES, QUIET, hash, storyMotif } from './visual';
import type { CaDay } from './content';

const W = 1200, H = 675;
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** Fonts every build machine has; the labels are plain Latin so any of them draws them. */
const FONT = "DejaVu Sans, Liberation Sans, Arial, Helvetica, sans-serif";

export function coverSvg(day: CaDay): string {
  const lead: any = day.cards.find((c: any) => !/tragic/i.test(c.tone ?? '')) ?? day.cards[0];
  const quiet = /tragic/i.test(lead?.tone ?? '');
  const seed = String(lead?.id ?? lead?.headline ?? day.day);
  const pal = quiet ? QUIET : PALETTES[hash(seed) % PALETTES.length];
  const icon = ICONS[storyMotif(lead ?? {})] ?? ICONS.chai;
  const h = hash(seed + day.day);
  const rnd = (k: number) => ((Math.imul(h ^ Math.imul(k + 1, 0x9e3779b9), 2654435761) >>> 0) % 1000) / 1000;
  const [y, m, d] = day.day.split('-').map(Number);
  const big = 8.2, bx = W - 48 * big - 70, by = (H - 48 * big) / 2;
  const cx = bx + 24 * big, cy = by + 24 * big;
  // Small echoes of the motif in the free space between the text and the big drawing, clear of the words and labels.
  const echoes = quiet ? [] : [0, 1, 2].map((k) => ({ x: 500 + rnd(k) * 120, y: 60 + k * 190 + rnd(k + 9) * 90, s: 1.1 + rnd(k + 3) * 0.6, r: Math.round(rnd(k + 5) * 40 - 20) }));
  const papers = [...new Set(day.cards.map((c: any) => String(c.gsPaper ?? '').replace(/^(\d)$/, 'GS$1')).filter((p) => /^GS\d$/.test(p)))].slice(0, 3);
  const chips = papers.map((p, i) => `<g transform="translate(${80 + i * 132} 520)"><rect width="116" height="52" rx="26" fill="${pal.ink}"/><text x="58" y="35" text-anchor="middle" fill="${pal.a}" font-family="${FONT}" font-weight="700" font-size="26">${esc(p)}</text></g>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${pal.a}"/><stop offset="1" stop-color="${pal.b}"/></linearGradient>
<pattern id="d" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2" fill="${pal.ink}" opacity=".12"/></pattern>
</defs>
<rect width="${W}" height="${H}" fill="url(#g)"/><rect width="${W}" height="${H}" fill="url(#d)"/>
${quiet ? '' : `<circle cx="${cx}" cy="${cy}" r="${24 * big * 0.92}" fill="${pal.acc}" opacity=".38"/><circle cx="${cx}" cy="${cy}" r="${24 * big * 1.22}" fill="none" stroke="${pal.ink}" stroke-opacity=".16" stroke-width="3" stroke-dasharray="6 14"/>`}
${echoes.map((e) => `<g transform="translate(${e.x} ${e.y}) rotate(${e.r} 24 24) scale(${e.s})" fill="none" stroke="${pal.ink}" stroke-opacity=".14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icon}</g>`).join('')}
<g transform="translate(${bx} ${by}) scale(${big})" fill="none" stroke="${pal.ink}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${icon}</g>
<text x="80" y="128" fill="${pal.ink}" font-family="${FONT}" font-weight="700" font-size="34" letter-spacing="3">UPSC CURRENT AFFAIRS</text>
<text x="76" y="300" fill="${pal.ink}" font-family="${FONT}" font-weight="700" font-size="170">${d}</text>
<text x="80" y="388" fill="${pal.ink}" font-family="${FONT}" font-weight="700" font-size="64" letter-spacing="2">${MONTHS[m - 1]} ${y}</text>
${chips}
<text x="${W - 70}" y="${H - 40}" text-anchor="end" fill="${pal.ink}" font-family="${FONT}" font-weight="700" font-size="30" opacity=".85">aspiran.in</text>
</svg>`;
}
