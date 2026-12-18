import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

// Custom domain on GitHub Pages: site is the domain, base stays "/".
// The sitemap lists every built page, plus District Dispatch and the exam games (static files in public/; a game is a
// folder with a game.json for the aspiran brand), and leaves out
// the 404 page. Pages that change daily carry today's date so search engines come back for them.
const today = new Date().toISOString().slice(0, 10);
// UPSC only for now (18 Dec 2026, src/lib/scope.ts): while scope.json says upscOnly, other exams' pages are built as
// redirects and the static folders in heldPublic leave dist/; neither goes in the sitemap.
const scope = JSON.parse(fs.readFileSync(new URL('./src/data/scope.json', import.meta.url), 'utf8'));
const UPSC_ONLY = scope.upscOnly === true;
const heldPublic = UPSC_ONLY ? scope.heldPublic : [];
const isHeldPublic = (rel) => heldPublic.some((h) => rel === h.path || rel.startsWith(`${h.path}/`));
const heldGuides = UPSC_ONLY ? fs.readdirSync(new URL('./src/guides/', import.meta.url)).filter((f) => f.endsWith('.md')).filter((f) => {
  const exam = (fs.readFileSync(new URL(`./src/guides/${f}`, import.meta.url), 'utf8').match(/^exam:\s*"?([^"\n]*)"?\s*$/m) ?? [])[1];
  return exam && !/^upsc/i.test(exam);
}).map((f) => f.replace(/\.md$/, '')) : [];
const heldPage = (url) => UPSC_ONLY && (/^https:\/\/aspiran\.in\/(hi\/)?(tgpsc-group-1|appsc-group-1|free-guides|games)\//.test(url)
  || heldGuides.some((s) => url === `https://aspiran.in/guides/${s}/`) || isHeldPublic(url.replace('https://aspiran.in/', '').replace(/\/$/, '')));
// The held static folders come out of dist/ after the build. Each HTML file becomes a small redirect page, and a game's
// service worker becomes one that removes its offline copy, so a returning visitor is not shown the old game.
const stub = (to) => `<!doctype html><title>Redirecting to: ${to}</title><meta http-equiv="refresh" content="0;url=${to}"><meta name="robots" content="noindex"><link rel="canonical" href="https://aspiran.in${to}"><body><a href="${to}">Redirecting to: ${to}</a></body>`;
const killSw = (id) => `// ${id} is off aspiran.in for now: remove its offline copy and reload open tabs from the live site.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('${id}-')) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
})()));
`;
const upscOnly = {
  name: 'upsc-only',
  hooks: {
    'astro:build:done': ({ dir }) => {
      for (const h of heldPublic) {
        const root = new URL(`./${h.path}/`, dir);
        if (!fs.existsSync(root)) continue;
        const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(new URL(`${e.name}/`, d)) : [new URL(e.name, d)]);
        for (const f of walk(root)) {
          const name = f.pathname.split('/').pop();
          if (name.endsWith('.html')) fs.writeFileSync(f, stub(h.to));
          else if (name === 'sw.js') fs.writeFileSync(f, killSw(h.path.split('/').pop()));
          else fs.rmSync(f);
        }
      }
    },
  },
};
const games = fs.readdirSync(new URL('./public/', import.meta.url), { withFileTypes: true })
  .filter((d) => d.isDirectory() && fs.existsSync(new URL(`./public/${d.name}/game.json`, import.meta.url)))
  .filter((d) => { try { return JSON.parse(fs.readFileSync(new URL(`./public/${d.name}/game.json`, import.meta.url), 'utf8')).brand === 'aspiran'; } catch { return false; } })
  .filter((d) => !isHeldPublic(d.name))
  .map((d) => `https://aspiran.in/${d.name}/`).sort();
// 18 Dec 2026: the one-minute games (public/play/<id>/) and the free guides' web readers (public/free-guides/<id>/read-*.html).
const play = fs.readdirSync(new URL('./public/play/', import.meta.url), { withFileTypes: true })
  .filter((d) => d.isDirectory() && !isHeldPublic(`play/${d.name}`)).map((d) => `https://aspiran.in/play/${d.name}/`).sort();
const readers = fs.readdirSync(new URL('./public/free-guides/', import.meta.url), { withFileTypes: true }).filter((d) => d.isDirectory() && !isHeldPublic(`free-guides/${d.name}`))
  .flatMap((d) => fs.readdirSync(new URL(`./public/free-guides/${d.name}/`, import.meta.url)).filter((f) => /^read-[a-z]+\.html$/.test(f))
    .map((f) => `https://aspiran.in/free-guides/${d.name}/${f}`)).sort();
const daily = /^https:\/\/aspiran\.in\/(hi\/)?(current-affairs\/)?$/;
export default defineConfig({
  site: 'https://aspiran.in',
  integrations: [upscOnly, sitemap({
    customPages: ['https://aspiran.in/dispatch/', ...games, ...play, ...readers],
    filter: (page) => !/\/404\/?$/.test(page) && !heldPage(page),
    serialize: (item) => {
      const day = item.url.match(/\/current-affairs\/(\d{4}-\d{2}-\d{2})\/$/);
      return day ? { ...item, lastmod: day[1] } : daily.test(item.url) ? { ...item, lastmod: today } : item;
    },
  })],
  build: { assets: 'assets', inlineStylesheets: 'always' },
});
