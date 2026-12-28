const CACHE_NAME = "terrain-pwa-v101";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./i18n.json",
  "./i18n.js",
  "./css/app.css",
  "./js/app.js",
  "./data/protocols.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || data.type !== "SHOW_TIMER_ALERT") return;

  const title = String(data.title || "Infirmier Terrain");
  const body = String(data.body || "");
  const tag = String(data.tag || "infusion-timer");

  event.waitUntil(
    self.registration.showNotification(title, {
      body: body,
      tag: tag,
      silent: false,
      icon: "./icons/icon-192.png",
      badge: "./icons/icon-192.png"
    }).catch(() => {})
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
