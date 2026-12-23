const CACHE_PREFIX = `wardrobe:${self.registration.scope}:`;
const CACHE_NAME = `${CACHE_PREFIX}v1.11.1`;
const APP_URL = new URL("./wardrobe_tracker.html", self.registration.scope).href;
const ENTRY_URLS = new Set([
  self.registration.scope,
  new URL("./index.html", self.registration.scope).href,
  APP_URL
]);
const ASSETS = new Set([
  APP_URL,
  ...["manifest.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png"]
    .map(path => new URL(path, self.registration.scope).href)
]);

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll([...ASSETS].map(url => new Request(url, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (event.request.mode === "navigate") {
    url.search = "";
    if (!ENTRY_URLS.has(url.href)) return;
    event.respondWith((async () => {
      try {
        return await fetch(event.request, { cache: "no-cache" });
      } catch (error) {
        const cached = await (await caches.open(CACHE_NAME)).match(APP_URL);
        if (cached) return cached;
        throw error;
      }
    })());
  } else if (ASSETS.has(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      return (await cache.match(event.request)) || fetch(event.request);
    })());
  }
});
