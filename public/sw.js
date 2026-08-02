// Minimal offline app-shell cache for the PWA (plan section 4: "PWA בסיסי").
// Deliberately hand-written instead of a Workbox/vite-plugin-pwa dependency —
// this is the whole MVP requirement (installable + basic offline shell), so
// pulling in a build-time SW toolchain isn't justified yet.
const CACHE_NAME = "amara-shell-v1";
const APP_SHELL = ["/", "/manifest.json", "/icon.svg", "/favicon.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached ?? fetch(event.request)),
  );
});
