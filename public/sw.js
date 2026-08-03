// CHAPI Barber Shop — Service Worker
// Enables PWA installability + offline support.
// Strategy: cache-first for static assets, network-first for HTML, stale-while-revalidate for images.
//
// NOTE: This service worker is ONLY registered in production (NODE_ENV === 'production').
// In dev, it's explicitly unregistered to prevent stale-cache module errors.

const CACHE_VERSION = 'chapi-v3'
const STATIC_CACHE = `${CACHE_VERSION}-static`
const IMAGE_CACHE = `${CACHE_VERSION}-images`

// Precache the app shell on install.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) =>
      cache.addAll([
        '/',
        '/manifest.webmanifest',
        '/icon-192.png',
        '/icon-512.png',
        '/apple-touch-icon.png',
        '/logo.svg',
      ]).catch(() => {})
    )
  )
  self.skipWaiting()
})

// Clean ALL old caches on activate — including any from previous versions
// (chapi-v1, chapi-v2, etc.). This ensures stale JS bundles are purged.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== STATIC_CACHE && k !== IMAGE_CACHE)
          .map((k) => {
            console.log('[SW] Deleting old cache:', k)
            return caches.delete(k)
          })
      )
    )
  )
  self.clients.claim()
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  // Only handle same-origin requests + same-origin static assets.
  if (url.origin !== self.location.origin) return

  // Skip Next.js HMR / dev requests.
  if (url.pathname.startsWith('/_next/webpack-hmr')) return

  // HTML documents — network-first, fall back to cache when offline.
  if (request.mode === 'navigate' || (request.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone()
          caches.open(STATIC_CACHE).then((cache) => cache.put(request, copy)).catch(() => {})
          return response
        })
        .catch(() => caches.match(request).then((c) => c || caches.match('/')))
    )
    return
  }

  // Images — stale-while-revalidate.
  if (request.destination === 'image' || /\.(?:png|jpg|jpeg|gif|webp|svg|avif)$/i.test(url.pathname)) {
    event.respondWith(
      caches.open(IMAGE_CACHE).then((cache) =>
        cache.match(request).then((cached) => {
          const network = fetch(request)
            .then((response) => {
              if (response && response.status === 200) {
                cache.put(request, response.clone()).catch(() => {})
              }
              return response
            })
            .catch(() => cached)
          return cached || network
        })
      )
    )
    return
  }

  // Static assets (_next/static, fonts, etc.) — cache-first.
  if (url.pathname.startsWith('/_next/static') || /\.(?:js|css|woff2?|ttf|otf)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(request).then((cached) => cached || fetch(request).then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone()
          caches.open(STATIC_CACHE).then((cache) => cache.put(request, copy)).catch(() => {})
        }
        return response
      }))
    )
    return
  }
})
