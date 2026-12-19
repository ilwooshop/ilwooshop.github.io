/* AURA 월페이퍼 — simple offline-first service worker */
const CACHE = "aura-wallpapers-v5";
const ASSETS = [
  "./",
  "index.html",
  "styles.css?v=3",
  "app.js?v=4",
  "manifest.json",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-64.png",
  "img/golden-mountain-lake.jpg",
  "img/golden-mountain-lake-thumb.jpg",
  "img/golden-sunflower.jpg",
  "img/golden-sunflower-thumb.jpg",
  "img/midnight-koi-lotus.jpg",
  "img/midnight-koi-lotus-thumb.jpg",
  "img/titanium-gold-aura.jpg",
  "img/titanium-gold-aura-thumb.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  event.respondWith(
    caches.match(req).then((cached) => {
      const fetchPromise = fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE).then((c) => c.put(req, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
