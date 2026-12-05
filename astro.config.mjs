import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Custom domain on GitHub Pages: site is the domain, base stays "/".
// The sitemap lists every built page, plus the District Dispatch game (a static file in public/), and leaves out
// the 404 page. Pages that change daily carry today's date so search engines come back for them.
const today = new Date().toISOString().slice(0, 10);
const daily = /^https:\/\/aspiran\.in\/(hi\/)?(current-affairs\/)?$/;
export default defineConfig({
  site: 'https://aspiran.in',
  integrations: [sitemap({
    customPages: ['https://aspiran.in/dispatch/'],
    filter: (page) => !/\/404\/?$/.test(page),
    serialize: (item) => {
      const day = item.url.match(/\/current-affairs\/(\d{4}-\d{2}-\d{2})\/$/);
      return day ? { ...item, lastmod: day[1] } : daily.test(item.url) ? { ...item, lastmod: today } : item;
    },
  })],
  build: { assets: 'assets', inlineStylesheets: 'always' },
});
