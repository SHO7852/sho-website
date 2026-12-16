// Service Worker for SHO Website
// Cache-first strategy for static assets

const CACHE_NAME = 'sho-v1';
const STATIC_ASSETS = [
  '/',
  '/services',
  '/contact',
  '/news',
  '/404',
  '/favicon.svg',
  '/favicon.ico',
  '/apple-touch-icon.png',
  '/manifest.json',
  '/feed.xml',
  '/sitemap.xml',
  '/robots.txt',
  '/og-home.svg',
  '/og-services.svg',
  '/og-contact.svg',
  '/og-news.svg',
  '/og-default.svg'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// Fetch event - cache-first strategy for static assets, network-first for HTML
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Only handle same-origin requests
  if (url.origin !== location.origin) {
    return;
  }

  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }

  // Determine if this is a static asset or HTML page
  const isStaticAsset = request.destination === 'image' ||
    request.destination === 'style' ||
    request.destination === 'script' ||
    request.destination === 'font' ||
    request.destination === 'manifest' ||
    url.pathname.match(/\.(svg|ico|png|jpg|jpeg|webp|css|js|woff|woff2|json|xml|txt)$/);

  if (isStaticAsset) {
    // Cache-first for static assets
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(request).then((networkResponse) => {
          // Cache the response for future use
          if (networkResponse.ok) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseClone);
            });
          }
          return networkResponse;
        });
      })
    );
  } else {
    // Network-first for HTML pages (with cache fallback)
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          // Cache the response for offline use
          if (networkResponse.ok) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseClone);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          // Fallback to cache if network fails
          return caches.match(request).then((cachedResponse) => {
            if (cachedResponse) {
              return cachedResponse;
            }
            // Fallback to offline page (home page) if nothing cached
            return caches.match('/');
          });
        })
    );
  }
});