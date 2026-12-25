const CACHE = "leeward-v2";
const ASSETS = ["./", "./index.html", "./manifest.json", "./data/hauraki_gulf_bays_nzgb.geojson"];
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.url.includes("open-meteo.com") || e.request.url.includes("openstreetmap.org") || e.request.url.includes("arcgisonline.com")) {
    return;
  }
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
