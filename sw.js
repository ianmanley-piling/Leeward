const CACHE = "leeward-v3";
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
  const u = e.request.url;
  if (u.includes("open-meteo.com") || u.includes("openstreetmap.org") || u.includes("arcgisonline.com") || u.includes("emodnet-bathymetry.eu")) {
    return;
  }
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
