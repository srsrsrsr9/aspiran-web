import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

// Custom domain on GitHub Pages: site is the domain, base stays "/".
// The sitemap lists every built page, plus District Dispatch and the exam games (static files in public/; a game is a
// folder with a game.json for the aspiran brand), and leaves out
// the 404 page. Pages that change daily carry today's date so search engines come back for them.
const today = new Date().toISOString().slice(0, 10);
const games = fs.readdirSync(new URL('./public/', import.meta.url), { withFileTypes: true })
  .filter((d) => d.isDirectory() && fs.existsSync(new URL(`./public/${d.name}/game.json`, import.meta.url)))
  .filter((d) => { try { return JSON.parse(fs.readFileSync(new URL(`./public/${d.name}/game.json`, import.meta.url), 'utf8')).brand === 'aspiran'; } catch { return false; } })
  .map((d) => `https://aspiran.in/${d.name}/`).sort();
const daily = /^https:\/\/aspiran\.in\/(hi\/)?(current-affairs\/)?$/;
export default defineConfig({
  site: 'https://aspiran.in',
  integrations: [sitemap({
    customPages: ['https://aspiran.in/dispatch/', ...games],
    filter: (page) => !/\/404\/?$/.test(page),
    serialize: (item) => {
      const day = item.url.match(/\/current-affairs\/(\d{4}-\d{2}-\d{2})\/$/);
      return day ? { ...item, lastmod: day[1] } : daily.test(item.url) ? { ...item, lastmod: today } : item;
    },
  })],
  build: { assets: 'assets', inlineStylesheets: 'always' },
});
