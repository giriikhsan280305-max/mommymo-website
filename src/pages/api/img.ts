import type { APIRoute } from 'astro';

export const prerender = false;

const VALID_ID = /^[a-zA-Z0-9_-]{10,80}$/;

async function fetchDriveImage(id: string): Promise<{ body: ArrayBuffer; contentType: string } | null> {
  const candidates = [
    `https://drive.google.com/thumbnail?id=${id}&sz=w1200`,
    `https://lh3.googleusercontent.com/d/${id}=w1200`,
  ];

  for (const url of candidates) {
    try {
      const res = await fetch(url, {
        redirect: 'follow',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; MommymoImageProxy/1.0)',
        },
        signal: AbortSignal.timeout(8000),
      });
      const ct = res.headers.get('content-type') || '';
      if (res.ok && ct.startsWith('image/')) {
        const body = await res.arrayBuffer();
        if (body.byteLength > 0) {
          return { body, contentType: ct };
        }
      }
    } catch {
      // Try next candidate
    }
  }

  return null;
}

export const GET: APIRoute = async ({ url }) => {
  const id = url.searchParams.get('id')?.trim() || '';

  if (!VALID_ID.test(id)) {
    return Response.redirect(new URL('/images/hero-mpasi.jpg', url), 302);
  }

  const image = await fetchDriveImage(id);
  if (!image) {
    return Response.redirect(new URL('/images/hero-mpasi.jpg', url), 302);
  }

  return new Response(image.body, {
    status: 200,
    headers: {
      'Content-Type': image.contentType,
      'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
};

