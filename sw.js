// Service worker mínimo: permite instalar la app. No guarda nada en caché,
// así siempre ves la última versión y los datos al día.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
