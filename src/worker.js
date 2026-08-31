/**
 * WRLD.Tech Design System — Cloudflare Worker
 *
 * Everything under public/ (tokens, fonts, logos, preview cards, ui_kits,
 * templates) is served as-is via the Assets binding. This Worker sits in
 * front of it to:
 *   - add baseline security headers to every response
 *   - expose the manifest at a stable, cache-busted API path
 *   - keep 404s on-brand instead of Cloudflare's default error page
 */

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy": "geolocation=(), microphone=(), camera=()",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/manifest") {
      const asset = await env.ASSETS.fetch(new URL("/_ds_manifest.json", url));
      return withHeaders(asset, {
        ...SECURITY_HEADERS,
        "Cache-Control": "public, max-age=60",
      });
    }

    // html_handling is "none" (below) so every other card path resolves as an
    // exact, non-redirected filename — but that also turns off the implicit
    // "/" -> "/index.html" mapping, so restore it explicitly for the root.
    const assetRequest = url.pathname === "/" ? new Request(new URL("/index.html", url), request) : request;

    const response = await env.ASSETS.fetch(assetRequest);
    return withHeaders(response, SECURITY_HEADERS);
  },
};

function withHeaders(response, headers) {
  const merged = new Headers(response.headers);
  for (const [key, value] of Object.entries(headers)) {
    merged.set(key, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: merged,
  });
}
