// /news-sitemap.xml: Google's news sitemap, the current-affairs days first published in the last 48 hours (lib/news.ts).
// The site rebuilds every morning, so it always holds today's and yesterday's pages. Named in robots.txt.
import type { APIRoute } from 'astro';
import { newsSitemap } from '../lib/news';
export const GET: APIRoute = () => new Response(newsSitemap(), { headers: { 'content-type': 'application/xml; charset=utf-8' } });
