// Mi Mapa: abre al instante con lo guardado, con o sin internet. Cada versión se guarda entera; para publicar una nueva hay que subir el número.
const CACHE = "mimapa-v33";
const ARCHIVOS = ["./", "index.html", "manifest.webmanifest", "striker-192.png", "striker-512.png", "striker-maskable-512.png", "letra.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && !k.startsWith("mimapa-voz-")).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== self.location.origin) return;   // GitHub (sincronizar) va directo
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)).catch(() => e.request.mode === "navigate" ? caches.match("index.html") : Response.error()));
});
self.addEventListener("notificationclick", e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(l => l[0] ? l[0].focus() : self.clients.openWindow("./"))); });
