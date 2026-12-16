/* Service worker de APROSAM: permite instalar la app como PWA.
   Los archivos estáticos se toman de la red cuando hay conexión y se guardan
   como respaldo; si no hay red, se sirve la última copia cacheada.
   Los datos del inventario siempre se piden a la red. */

const NOMBRE_CACHE = "aprosam-v7";

const ARCHIVOS_BASE = [
  "/",
  "/inventario",
  "/public/manifest.json",
  "/public/assets/css/main.css",
  "/public/assets/css/header.css",
  "/public/assets/css/dark-mode.css",
  "/public/assets/css/inventario/inventario.css",
  "/public/assets/js/main.js",
  "/public/assets/js/header.js",
  "/public/assets/js/jspdf.umd.min.js",
  "/public/assets/js/inventario/inventario.js",
  "/public/assets/icons/icon-192.png",
  "/public/assets/icons/icon-512.png",
  "/public/assets/icons/icon-maskable-512.png",
  "/public/assets/icons/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(NOMBRE_CACHE)
      .then((cache) => cache.addAll(ARCHIVOS_BASE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((claves) =>
        Promise.all(
          claves
            .filter((clave) => clave !== NOMBRE_CACHE)
            .map((clave) => caches.delete(clave))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const solicitud = event.request;

  if (solicitud.method !== "GET") return;

  const url = new URL(solicitud.url);
  if (url.origin !== self.location.origin) return;

  if (solicitud.mode === "navigate") {
    event.respondWith(
      fetch(solicitud).catch(() => caches.match("/inventario"))
    );
    return;
  }

  event.respondWith(
    fetch(solicitud, { cache: "no-cache" })
      .then((respuesta) => {
        if (respuesta.ok && url.pathname.startsWith("/public/")) {
          const copia = respuesta.clone();
          caches.open(NOMBRE_CACHE).then((cache) => cache.put(solicitud, copia));
        }

        return respuesta;
      })
      .catch(() => caches.match(solicitud))
  );
});
