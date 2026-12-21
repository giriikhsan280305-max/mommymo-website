import type { APIRoute } from 'astro';
import { fetchLiveProductStock } from '../../lib/stock';

export const prerender = false;

export const GET: APIRoute = async () => {
  const payload = await fetchLiveProductStock();
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=5, s-maxage=15, stale-while-revalidate=30',
    },
  });
};
