// Markup Editor — Service Worker
// Strategy: cache-first for app shell + Monaco CDN, network-first for everything else

const APP_VERSION = 'markup-v2';
const CACHE_APP = `${APP_VERSION}-app`;
const CACHE_MONACO = `${APP_VERSION}-monaco`;

// App shell — files that make up the core UI
const APP_SHELL = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

// Monaco CDN base — we'll cache these on first fetch
const MONACO_ORIGIN = 'https://cdn.jsdelivr.net';
const FONTS_ORIGIN = 'https://fonts.googleapis.com';
const FONTS_STATIC = 'https://fonts.gstatic.com';

// ── Install: cache app shell ──────────────────────────────────────────
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_APP)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

// ── Activate: clean up old caches ────────────────────────────────────
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k !== CACHE_APP && k !== CACHE_MONACO)
          .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// ── Fetch: serve from cache, fall back to network ────────────────────
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Skip non-GET and chrome-extension requests
  if (event.request.method !== 'GET') return;
  if (url.protocol === 'chrome-extension:') return;

  // Monaco CDN + Google Fonts → cache-first (these rarely change)
  if (
    url.origin === MONACO_ORIGIN ||
    url.origin === FONTS_ORIGIN ||
    url.origin === FONTS_STATIC
  ) {
    event.respondWith(cacheFirst(event.request, CACHE_MONACO));
    return;
  }

  // App shell → cache-first
  if (url.origin === self.location.origin) {
    event.respondWith(cacheFirst(event.request, CACHE_APP));
    return;
  }

  // Everything else → network only (don't cache user content)
});

async function cacheFirst(request, cacheName) {
  const cached = await caches.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(cacheName);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    // Offline and not cached — return a minimal offline page for navigation
    if (request.mode === 'navigate') {
      return caches.match('/index.html');
    }
    return new Response('Offline', { status: 503 });
  }
}
