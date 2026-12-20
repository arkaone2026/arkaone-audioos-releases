const SUPPORTED_BOARDS = new Set([
  'rpi-arm64',
  'rpi5',
  'rpi-zero2w',
  'radxa-cubie-a5e',
  'nanopi-neo3',
  'nanopi-neo3-plus',
  'cubietruck',
  'x86_64-efi',
]);

function corsHeaders(origin, allowedOrigins) {
  const allow = !allowedOrigins.length || (origin && allowedOrigins.includes(origin))
    ? (origin || '*')
    : allowedOrigins[0];
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

function isAllowedSource(request, allowedOrigins) {
  if (!allowedOrigins.length) return true;
  const origin = request.headers.get('Origin');
  const referer = request.headers.get('Referer');
  if (origin && allowedOrigins.some((o) => origin.startsWith(o))) return true;
  if (referer && allowedOrigins.some((o) => referer.startsWith(o))) return true;
  return false;
}

async function fetchLatestRelease(env) {
  const repo = env.GITHUB_REPO || 'arkaone2026/arkaone-audioos-releases';
  const headers = {
    'User-Agent': 'arkaone-audioos-download-gateway',
    Accept: 'application/vnd.github+json',
  };
  if (env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
  }
  const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
    headers,
    cf: { cacheTtl: 120, cacheEverything: true },
  });
  if (!res.ok) {
    throw new Error(`GitHub API returned ${res.status}`);
  }
  return res.json();
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const allowedOrigins = (env.ALLOWED_ORIGINS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const origin = request.headers.get('Origin') || '';

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin, allowedOrigins) });
    }

    if (request.method !== 'GET') {
      return new Response('Method Not Allowed', { status: 405 });
    }

    // Metadata endpoint for website/main.js (never exposes raw GitHub asset URLs)
    if (url.pathname === '/latest') {
      try {
        const release = await fetchLatestRelease(env);
        const assets = Array.isArray(release.assets) ? release.assets : [];
        const boards = [];
        for (const board of SUPPORTED_BOARDS) {
          const match = assets.find((a) => a.name && a.name.includes(board) && a.name.endsWith('.img.xz'));
          if (match) {
            boards.push({ board, name: match.name, size: match.size });
          }
        }
        return new Response(JSON.stringify({ tag: release.tag_name || '', boards }), {
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'public, max-age=120',
            ...corsHeaders(origin, allowedOrigins),
          },
        });
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
          status: 502,
          headers: { 'Content-Type': 'application/json', ...corsHeaders(origin, allowedOrigins) },
        });
      }
    }

    // Download endpoint: /download/<board>
    const dlMatch = url.pathname.match(/^\/download\/([a-z0-9_-]+)$/i);
    if (dlMatch) {
      const board = dlMatch[1];
      if (!SUPPORTED_BOARDS.has(board)) {
        return new Response('Unsupported board target', { status: 400 });
      }
      if (!isAllowedSource(request, allowedOrigins)) {
        return new Response('Downloads must be initiated from the official arkaone-audioOS page.', {
          status: 403,
        });
      }

      try {
        const release = await fetchLatestRelease(env);
        const assets = Array.isArray(release.assets) ? release.assets : [];
        const asset = assets.find((a) => a.name && a.name.includes(board) && a.name.endsWith('.img.xz'));
        if (!asset) {
          return new Response(`No .img.xz asset found for ${board}`, { status: 404 });
        }

        // Log geo + board telemetry to Cloudflare Workers Analytics Engine
        if (env.DOWNLOAD_ANALYTICS) {
          const cf = request.cf || {};
          env.DOWNLOAD_ANALYTICS.writeDataPoint({
            indexes: [board],
            blobs: [
              release.tag_name || 'unknown',
              cf.country || 'XX',
              cf.city || 'unknown',
              cf.region || 'unknown',
              cf.continent || 'XX',
              cf.asOrganization || 'unknown',
              request.headers.get('Referer') || 'direct',
            ],
            doubles: [1, Number(asset.size || 0)],
          });
        }

        // Stream private release asset using GitHub API asset URL + token
        const assetHeaders = {
          'User-Agent': 'arkaone-audioos-download-gateway',
          Accept: 'application/octet-stream',
        };
        if (env.GITHUB_TOKEN) {
          assetHeaders.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
        }
        const upstream = await fetch(asset.url, {
          headers: assetHeaders,
          redirect: 'follow',
        });

        if (!upstream.ok || !upstream.body) {
          return new Response(`Upstream download error (${upstream.status})`, { status: 502 });
        }

        const outHeaders = new Headers();
        outHeaders.set('Content-Type', 'application/x-xz');
        outHeaders.set('Content-Disposition', `attachment; filename="${asset.name}"`);
        if (asset.size) outHeaders.set('Content-Length', String(asset.size));
        outHeaders.set('Cache-Control', 'private, no-store');
        outHeaders.set('X-Robots-Tag', 'noindex');

        return new Response(upstream.body, { status: 200, headers: outHeaders });
      } catch (err) {
        return new Response(`Download gateway error: ${err.message}`, { status: 502 });
      }
    }

    return new Response('Not Found', { status: 404 });
  },
};
