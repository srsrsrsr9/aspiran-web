// /hi/current-affairs/feed.xml: the Hindi current affairs as an RSS feed, full text (lib/news.ts).
import type { APIRoute } from 'astro';
import { caFeed } from '../../../lib/news';
export const GET: APIRoute = () => new Response(caFeed('hi'), { headers: { 'content-type': 'application/rss+xml; charset=utf-8' } });
