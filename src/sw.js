/* Vite sustituye la versión y la lista de recursos, incluido el inglés. */
const PREFIX = "lorawan-ap-";
const CACHE = PREFIX + "__BUILD__";
const PRECACHE = __PRECACHE__;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then(async (cache) => {
    try {
      // Sin la caché HTTP: GitHub Pages la mantiene diez minutos y podría
      // colar un index.html viejo que apunte a ficheros ya retirados.
      await cache.addAll(PRECACHE.map((url) => new Request(url, { cache: "reload" })));
    } catch (error) {
      // Una instalación incompleta no debe ocupar el lugar de la versión anterior.
      await caches.delete(CACHE);
      throw error;
    }
    await self.skipWaiting();
  }));
});

// Las claves siguen el orden de creación. Conservamos una versión anterior
// para los chunks que aún pueden pedir las pestañas abiertas antes del cambio.
async function olderCaches() {
  return (await caches.keys()).filter((k) => k.startsWith(PREFIX) && k !== CACHE);
}

self.addEventListener("activate", (e) => {
  e.waitUntil(olderCaches().then(async (older) => {
    await Promise.all(older.slice(0, -1).map((k) => caches.delete(k)));
    await self.clients.claim();
  }));
});

async function resource(cache, req) {
  const hit = await cache.match(req);
  if (hit) return hit;
  if (/\.(js|css)$/.test(new URL(req.url).pathname)) {
    const previous = (await olderCaches()).at(-1);
    if (previous) return (await caches.open(previous)).match(req);
  }
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;

  const navigation = req.mode === "navigate";
  const cache = caches.open(CACHE);
  // La navegación revalida con el servidor: el index.html que guarda la caché
  // HTTP puede ser el anterior y acabaría dentro de la caché nueva.
  const net = fetch(req, navigation ? { cache: "no-cache" } : {}).catch(() => null);
  // Clonar antes de entregar la respuesta y mantener vivo el refresco.
  e.waitUntil(net.then((res) => {
    if (!res?.ok || (!navigation && res.type !== "basic")) return;
    const copy = res.clone();
    return cache.then((c) => c.put(req, copy));
  }).catch(() => {}));

  e.respondWith(cache.then(async (c) => {
    if (!navigation) return await resource(c, req) || await net || Response.error();
    const res = await net;
    if (res && res.status < 500) return res;
    return await c.match(req) || await c.match("./index.html") || res || Response.error();
  }));
});
