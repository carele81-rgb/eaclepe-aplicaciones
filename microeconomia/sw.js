const CACHE_PREFIX = 'microeconomia-lab-'
const CACHE = `${CACHE_PREFIX}v2`
const SCOPE_URL = self.registration ? self.registration.scope : new URL('./', self.location.href).href
const SHELL = [
  SCOPE_URL,
  new URL('./manifest.webmanifest', SCOPE_URL).href,
  new URL('./icons/microeconomia-192.svg', SCOPE_URL).href,
  new URL('./icons/microeconomia-512.svg', SCOPE_URL).href,
]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  const reqUrl = new URL(event.request.url)
  if (reqUrl.origin !== self.location.origin || !reqUrl.href.startsWith(SCOPE_URL)) return
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone()
          caches.open(CACHE).then((cache) => cache.put(SCOPE_URL, copy))
          return response
        })
        .catch(() => caches.match(SCOPE_URL)),
    )
    return
  }
  event.respondWith(
    caches.match(event.request).then(
      (cached) =>
        cached ||
        fetch(event.request).then((response) => {
          if (response.ok) caches.open(CACHE).then((cache) => cache.put(event.request, response.clone()))
          return response
        }),
    ),
  )
})
