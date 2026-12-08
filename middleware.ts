import { AI_AGENTS, BOT_AGENTS } from './supabase/functions/seo-prerender/crawlerAgents.ts';

const PRERENDER_URL = 'https://iycukvmyvphufsdhlzmj.supabase.co/functions/v1/seo-prerender';

export default async function middleware(request: Request) {
  const userAgent = request.headers.get('user-agent') || '';
  const url = new URL(request.url);
  const pathname = url.pathname;
  const isAI = AI_AGENTS.test(userAgent);
  const unavailable = () => new Response('Page content temporarily unavailable. Please retry.', {
    status: 503, headers: { 'retry-after': '60', 'cache-control': 'no-store' },
  });

  // Skip static assets
  if (
    pathname.startsWith('/assets') ||
    pathname.match(/\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2|ttf|mp4|webp|json|xml|txt)$/)
  ) {
    return;
  }

  // Only proxy bot traffic
  if (BOT_AGENTS.test(userAgent)) {
    const prerenderUrl = new URL(PRERENDER_URL);
    prerenderUrl.searchParams.set('path', pathname);
    // Forward language query param so prerender can build language-specific canonical/meta
    const lang = url.searchParams.get('lang');
    if (lang) prerenderUrl.searchParams.set('lang', lang);
    // Force prerender bypass — Vercel edge fetch may strip UA, which would
    // make the function think the request is from a human and 302-redirect
    // back to the site, creating an infinite loop and an empty HTML response.
    prerenderUrl.searchParams.set('_prerender', '1');

    let response: Response;
    try {
      response = await fetch(prerenderUrl.toString(), {
        headers: {
          'user-agent': userAgent,
          'accept': 'text/html',
        },
        redirect: 'manual',
        cache: isAI ? 'no-store' : 'default',
        signal: AbortSignal.timeout(8000),
      });
    } catch {
      // AI must retry rather than index a blank shell; preserve the existing Google fallback.
      return isAI ? unavailable() : undefined;
    }
    // Redirects or server errors from the prerender function: fall through to
    // the SPA shell so Googlebot never sees a 5xx caused by the prerenderer.
    if (response.status >= 300 && response.status !== 404) {
      return isAI ? unavailable() : undefined;
    }
    return new Response(response.body, {
      status: response.status,
      headers: {
        'content-type': response.headers.get('content-type') || 'text/html; charset=utf-8',
        'cache-control': isAI ? 'no-store' : 'public, max-age=3600',
        'vary': 'User-Agent',
        'x-prerendered': '1',
      },
    });
  }
}

export const config = {
  matcher: ['/((?!_vercel|assets|favicon.ico).*)'],
};
