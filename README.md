# Aspiran web

The home page for aspiran.in. Astro, static, one page plus a 404.

```
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

- Home page (the long "rooms" page, English for now): `src/pages/index.astro` (copy), `src/styles/home.css` (look),
  `src/scripts/home.ts` (Chotu's walk-along lines and questions, the star map, the quizzes)
- Chotu's free-text replies and saving visitors' details use the app server's `/web/chotu` and `/web/lead`
  (`server/src/web.ts` in the app repo). Without them the page still works; the seat form falls back to WhatsApp.
- Legal pages and 404: `src/layouts/LegalLayout.astro`, `src/styles/global.css`, copy in `src/i18n.ts`
- The old home page's script `src/scripts/site.ts` is no longer used by the home page
- Chotu: `src/components/Chotu.astro`
- Videos and posters: `public/media/`
- Deploys to GitHub Pages from `main` via `.github/workflows/deploy.yml`
- UPSC only for now (18 Dec 2026): `src/data/scope.json` has `upscOnly: true`, so the TGPSC, APPSC, SSC CGL, bank PO and
  RRB NTPC pages, games and guides are not on the site; their addresses redirect to UPSC pages. Every file is still in
  the repo. To bring them all back, set `upscOnly` to `false` (`src/lib/scope.ts` explains what it switches).

- News apps and feeds (20 Dec 2026): `src/lib/news.ts` makes the current-affairs RSS feeds (`/current-affairs/feed.xml`,
  `/hi/current-affairs/feed.xml`), Google's news sitemap (`/news-sitemap.xml`, last 48 hours) and each day page's byline,
  time and NewsArticle data; `src/lib/cover.ts` draws the day's 1200×675 picture (`/og/ca/<day>.png`); `/about/` says how
  the cards are made and checked. Check a build with `node scripts/check-news.mjs` (add `--rebuild` to test the 48-hour window).

To publish it, follow `GO-LIVE.md`.
