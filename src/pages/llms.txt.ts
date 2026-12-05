// /llms.txt: the short map of the site for AI answer engines (see lib/llms.ts).
import { llmsTxt } from '../lib/llms';
export const GET = () => new Response(llmsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
