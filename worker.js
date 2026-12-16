const SOURCE_URL = "https://raw.githubusercontent.com/raafatayadsa-art/volt-arc-landing-page-template/maxsc-brand-site/index.html";
const CACHE_KEY = new Request("https://maxsc-global-preview-cache.invalid/index.html?rev=97bcdffe");

async function serveSite(request, env, ctx) {
  const url = new URL(request.url);
  if (url.pathname === "/health") {
    return new Response("MAXSC Global Preview · OK", {
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" }
    });
  }
  if (url.pathname !== "/" && url.pathname !== "/index.html") {
    return new Response("Not Found", { status: 404 });
  }

  let cached = await caches.default.match(CACHE_KEY);
  if (!cached) {
    const upstream = await fetch(SOURCE_URL, { headers: { "accept": "text/html" } });
    if (!upstream.ok) {
      return new Response("Preview source is temporarily unavailable.", {
        status: 502,
        headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" }
      });
    }
    const html = await upstream.text();
    cached = new Response(html, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=60",
        "x-content-type-options": "nosniff",
        "referrer-policy": "strict-origin-when-cross-origin"
      }
    });
    ctx.waitUntil(caches.default.put(CACHE_KEY, cached.clone()));
  }
  return new Response(cached.body, cached);
}

addEventListener("fetch", event => {
  event.respondWith(serveSite(event.request, {}, event));
});
