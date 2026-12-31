// Os dois marcadores são substituídos por scripts/offline.mjs na compilação.
const prefix = 'memochristus:' + self.registration.scope + ':'
const cacheName = prefix + '__VERSION__'
const urls = new Set(__FILES__.map(path => new URL(path, self.registration.scope).href))
const entry = new URL('index.html', self.registration.scope).href

self.addEventListener('install', event => {
  // addAll só grava se todas as transferências funcionarem. Em uma atualização,
  // a versão anterior continua ativa até que suas janelas sejam fechadas.
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll([...urls].map(url => new Request(url, {cache: 'reload'})))
  ))
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(key => key.startsWith(prefix) && key !== cacheName)
    await Promise.all(old.map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  url.search = ''
  url.hash = ''
  const key = url.href === self.registration.scope ? entry : url.href
  if (!urls.has(key)) return
  event.respondWith(caches.match(key, {cacheName}).then(hit => hit || fetch(request)))
})
