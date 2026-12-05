// /llms-full.txt: every page with a line on each, for AI answer engines (see lib/llms.ts).
import { llmsFullTxt } from '../lib/llms';
export const GET = () => new Response(llmsFullTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
