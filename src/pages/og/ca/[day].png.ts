// /og/ca/<yyyy-mm-dd>.png: the day's 1200×675 picture (lib/cover.ts), for link previews, feeds and Google Discover.
// sharp comes with Astro (its image service), so no extra package is needed.
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { caDays } from '../../../lib/content';
import { coverSvg } from '../../../lib/cover';

export const getStaticPaths = () => caDays('en').map((day) => ({ params: { day: day.day }, props: { day } }));

export const GET: APIRoute = async ({ props }) => {
  const png = await sharp(Buffer.from(coverSvg((props as any).day))).png({ compressionLevel: 9 }).toBuffer();
  return new Response(png, { headers: { 'content-type': 'image/png' } });
};
