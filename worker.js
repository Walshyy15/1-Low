/**
 * Cloudflare Worker image proxy for authorized image origins.
 *
 * This worker intentionally does not evade anti-hotlink or anti-bot controls.
 * Configure ALLOWED_ORIGINS with licensed/owned origins that permit proxying.
 */
const DEFAULT_ALLOWED_ORIGINS = [
  'https://licensed.example',
  'https://cdn.licensed.example',
];

function getAllowedOrigins(env) {
  const raw = env.ALLOWED_ORIGINS || DEFAULT_ALLOWED_ORIGINS.join(',');
  return raw.split(',').map((origin) => origin.trim()).filter(Boolean);
}

function corsHeaders(env) {
  return {
    'Access-Control-Allow-Origin': env.ALLOWED_CLIENT_ORIGIN || '*',
    'Access-Control-Allow-Methods': 'GET,HEAD,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

function json(body, status, env) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(env),
    },
  });
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(env) });
    }

    if (!['GET', 'HEAD'].includes(request.method)) {
      return json({ error: 'Method not allowed' }, 405, env);
    }

    const requestUrl = new URL(request.url);
    const encodedUrl = requestUrl.searchParams.get('url');
    if (!encodedUrl) {
      return json({ error: 'Missing required url query parameter' }, 400, env);
    }

    let upstreamUrl;
    try {
      upstreamUrl = new URL(encodedUrl);
    } catch {
      return json({ error: 'Invalid upstream URL' }, 400, env);
    }

    if (!['https:', 'http:'].includes(upstreamUrl.protocol)) {
      return json({ error: 'Unsupported URL protocol' }, 400, env);
    }

    const allowedOrigins = getAllowedOrigins(env);
    if (!allowedOrigins.includes(upstreamUrl.origin)) {
      return json({ error: 'Origin is not allowlisted' }, 403, env);
    }

    const cache = caches.default;
    const cacheKey = new Request(upstreamUrl.toString(), { method: request.method });
    const cached = await cache.match(cacheKey);
    if (cached) {
      const response = new Response(cached.body, cached);
      Object.entries(corsHeaders(env)).forEach(([key, value]) => response.headers.set(key, value));
      response.headers.set('X-Proxy-Cache', 'HIT');
      return response;
    }

    const upstreamRequest = new Request(upstreamUrl.toString(), {
      method: request.method,
      headers: {
        'Accept': request.headers.get('Accept') || 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'User-Agent': env.PROXY_USER_AGENT || 'ZeroCostReaderImageProxy/1.0',
      },
      cf: {
        cacheEverything: true,
        cacheTtl: Number(env.IMAGE_CACHE_TTL_SECONDS || 86400),
      },
    });

    const upstreamResponse = await fetch(upstreamRequest);
    if (!upstreamResponse.ok) {
      return json({ error: 'Upstream fetch failed', status: upstreamResponse.status }, upstreamResponse.status, env);
    }

    const contentType = upstreamResponse.headers.get('Content-Type') || '';
    if (!contentType.startsWith('image/')) {
      return json({ error: 'Upstream response is not an image' }, 415, env);
    }

    const response = new Response(upstreamResponse.body, upstreamResponse);
    response.headers.set('Cache-Control', `public, max-age=${Number(env.IMAGE_CACHE_TTL_SECONDS || 86400)}, immutable`);
    response.headers.set('X-Content-Type-Options', 'nosniff');
    response.headers.set('X-Proxy-Cache', 'MISS');
    Object.entries(corsHeaders(env)).forEach(([key, value]) => response.headers.set(key, value));

    ctx.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  },
};
