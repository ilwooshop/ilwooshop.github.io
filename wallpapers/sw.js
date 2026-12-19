/* AURA 월페이퍼 — simple offline-first service worker */
const CACHE = "aura-wallpapers-v6";
const ASSETS = [
  "./",
  "index.html",
  "styles.css?v=3",
  "app.js?v=5",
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
  "img/titanium-gold-aura-thumb.jpg",
  "img/white-moon-jar.jpg",
  "img/white-moon-jar-thumb.jpg",
  "img/gold-bamboo-moonlight.jpg",
  "img/gold-bamboo-moonlight-thumb.jpg",
  "img/gold-lion-rock-sunrise.jpg",
  "img/gold-lion-rock-sunrise-thumb.jpg",
  "img/midnight-black-tiger.jpg",
  "img/midnight-black-tiger-thumb.jpg",
  "img/golden-pine-cranes.jpg",
  "img/golden-pine-cranes-thumb.jpg",
  "img/emerald-jade-gold-vein.jpg",
  "img/emerald-jade-gold-vein-thumb.jpg",
  "img/full-moon-gold-waves.jpg",
  "img/full-moon-gold-waves-thumb.jpg",
  "img/champagne-gold-mandala.jpg",
  "img/champagne-gold-mandala-thumb.jpg"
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
