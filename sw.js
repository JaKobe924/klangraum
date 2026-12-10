// Klangraum service worker: keeps the app itself available offline.
// Every request for the app's own files goes to the network first, so a new version
// arrives as soon as the server is reachable; without a network the stored copy answers.
// Music Assistant itself (WebSocket, artwork, also through the add-on proxy) is never cached here.
const CACHE = "klangraum-app";
const FILES = [
  "./",
  "index.html",
  "styles.css",
  "music-assistant.js",
  "media-library.js",
  "live-player.js",
  "app.js",
  "system-media-anchor.mp3",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable.png",
  "icons/apple-touch-icon.png",
];
const NETWORK_TIMEOUT = 3000;

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: "no-cache" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

async function fromNetwork(request) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), NETWORK_TIMEOUT);
  try {
    const response = await fetch(request, { cache: "no-cache", signal: controller.signal });
    if (response.ok) {
      const cache = await caches.open(CACHE);
      // Stored without the ?v= version, so any version of a file is found offline.
      const url = new URL(request.url);
      url.search = "";
      await cache.put(request.mode === "navigate" ? "./" : url.href, response.clone());
    }
    return response;
  } finally {
    clearTimeout(timer);
  }
}

async function fromCache(request) {
  const cache = await caches.open(CACHE);
  return (request.mode === "navigate" ? await cache.match("./") : null) ??
    await cache.match(request, { ignoreSearch: true }) ??
    Response.error();
}

self.addEventListener("fetch", event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  // In the Home Assistant add-on Music Assistant itself is served under "ma/".
  if (url.pathname.startsWith(new URL("ma/", self.registration.scope).pathname)) return;
  event.respondWith(fromNetwork(request).catch(() => fromCache(request)));
});
