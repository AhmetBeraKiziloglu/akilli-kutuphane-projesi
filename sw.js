/* Dijital Düzen service worker: uygulama kabuğunu çevrimdışı kullanım için önbelleğe alır.
 * Firebase istekleri (farklı alan adı) önbelleğe alınmaz. */
const CACHE = "dijital-duzen-v2.3.1";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./yerlesim.js", "./vendor/qrcode.js", "./v1/", "./v1/index.html"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // Ağ öncelikli: güncel sürüm varsa onu al, yoksa önbellekten çalış.
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
