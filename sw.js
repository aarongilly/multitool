// @ts-check
// JM Tools — service worker
// Precaches the hub + every standalone tool file so the installed PWA
// works fully offline after the first visit.
//
// MAINTENANCE: whenever a tool file is added to the suite, add its path
// to PRECACHE_URLS below AND bump CACHE_NAME so clients fetch fresh copies.

const CACHE_NAME = 'jm-tools-v1';

const PRECACHE_URLS = [
  './',
  './index.html',
  './case-transform.html',
  './file-metadata.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(
        names
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      ))
      .then(() => self.clients.claim())
  );
});

// Cache-first, falling back to network, and topping up the cache with
// whatever the network returns (so new same-origin files picked up later
// get cached opportunistically even before the next version bump).
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);
    })
  );
});
