const CACHE_NAME = "terrain-pwa-v102";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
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
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(
      (cached) =>
        cached ||
        fetch(event.request)
          .then((response) => {
            if (response && response.ok && event.request.url.startsWith(self.location.origin)) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
            }
            return response;
          })
          .catch(() => caches.match("./index.html"))
    )
  );
});

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || data.type !== "SHOW_TIMER_ALERT") return;
  event.waitUntil(
    self.registration.showNotification(data.title || "Minuteur", {
      body: data.body || "",
      tag: data.tag || "infusion-timer",
      silent: false,
      icon: "./icons/icon-192.png",
      badge: "./icons/icon-192.png"
    })
  );
});
