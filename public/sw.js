const CACHE = 'rental-manager-shell-v8-10-safe-assets'
const APP_SHELL = ['/manifest.webmanifest', '/offline.html', '/icon-192.png', '/icon-512.png', '/offline-retry.js', '/brand-refresh/offline.svg', '/brand-refresh/mark.svg']
const IMMUTABLE = /^\/assets\/[^/]+-[A-Za-z0-9_-]{8,}\.(?:js|css|woff2?|png|webp|svg|jpe?g|avif)$/i

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter(k => k.startsWith('rental-manager-shell-') && k !== CACHE).map(k => caches.delete(k)))
    await self.clients.claim()
    const clients = await self.clients.matchAll({ type: 'window' })
    clients.forEach(client => client.postMessage({ type: 'RM_SW_UPDATED' }))
  })())
})

function validAsset(path, response) {
  if (!response?.ok || /no-store|private/i.test(response.headers.get('cache-control') || '')) return false
  const type = response.headers.get('content-type') || ''
  if (/\.js$/i.test(path)) return /javascript|ecmascript/i.test(type)
  if (/\.css$/i.test(path)) return /text\/css/i.test(type)
  if (/\.webmanifest$/i.test(path)) return /json|manifest/i.test(type)
  return /image\/|font\/|application\/(?:font|octet-stream)/i.test(type)
}

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin || url.pathname === '/api' || url.pathname.startsWith('/api/')) return

  // Navigation must use the current application document. Never cache
  // personalized pages or serve a stale HTML shell for a missing JS chunk.
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request, { cache: 'no-store' }).catch(async () => {
      return (await caches.match('/offline.html', { cacheName: CACHE })) || Response.error()
    }))
    return
  }

  const isImmutable = IMMUTABLE.test(url.pathname)
  const isPublicAsset = url.pathname.startsWith('/assets/') || url.pathname.startsWith('/brand-refresh/') || APP_SHELL.includes(url.pathname)
  if (!isPublicAsset) return

  event.respondWith((async () => {
    let cache
    try { cache = await caches.open(CACHE) } catch {}
    if (isImmutable && cache) {
      const hit = await cache.match(request).catch(() => undefined)
      if (validAsset(url.pathname, hit)) return hit
    }
    try {
      const response = await fetch(request)
      // Vercel's SPA rewrite may return HTML for a missing JS/CSS asset.
      // Never cache that response under a static asset URL.
      if (cache && validAsset(url.pathname, response)) {
        try { await cache.put(request, response.clone()) } catch {}
      }
      return response
    } catch {
      const hit = cache ? await cache.match(request).catch(() => undefined) : null
      return validAsset(url.pathname, hit) ? hit : Response.error()
    }
  })())
})
