const CACHE = "leeward-v1";
const ASSETS = ["./", "./index.html", "./manifest.json", "./data/hauraki_gulf_bays_nzgb.geojson"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});
self.addEventListener("fetch", e => {
  if (e.request.url.includes("open-meteo.com") || e.request.url.includes("openstreetmap.org")) {
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
