// Nihongo Studio Service Worker — Offline App Shell & Static Asset Cache
// Prevents Chrome's ERR_INTERNET_DISCONNECTED Dino screen when reloading offline.

const CACHE_NAME = 'nihongo-studio-shell-v2'
const APP_SHELL = ['/', '/index.html', '/logo.svg', '/favicon.ico']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .catch(() => undefined)
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('nihongo-studio-shell-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)

  // Never intercept cross-origin or /api/* requests (TTS has its own Cache API, Supabase needs live network)
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) {
    return
  }

  // 1. Page navigations (F5 / Reload / opening a link): Network-First, fallback to cached index.html
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy))
          }
          return response
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME)
          return (
            (await cache.match('/index.html')) ||
            (await cache.match('/')) ||
            new Response('Offline', { status: 503 })
          )
        }),
    )
    return
  }

  // 2. Same-origin static assets (JS, CSS, SVG, PNG, fonts): Cache-First + Network fallback & populate
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(request)
      if (cached) return cached

      try {
        const response = await fetch(request)
        if (response.ok && response.type === 'basic') {
          cache.put(request, response.clone())
        }
        return response
      } catch {
        return new Response('', { status: 504 })
      }
    }),
  )
})
