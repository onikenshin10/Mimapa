// Mi Mapa: funciona sin internet. Siempre intenta la versión nueva y, si no hay internet, usa la guardada.
const CACHE = "mimapa-v19";
const ARCHIVOS = ["./", "index.html", "manifest.webmanifest", "striker-192.png", "striker-512.png", "striker-maskable-512.png", "letra.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== self.location.origin) return;   // GitHub (sincronizar) va directo
  const req = e.request.mode === "navigate" || u.pathname.endsWith(".html") || u.pathname.endsWith("/") ? new Request(e.request, { cache: "no-cache" }) : e.request;   // la versión nueva llega al instante
  e.respondWith(fetch(req).then(r => {
    if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
});
