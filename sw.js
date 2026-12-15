const prefix = 'sprout:' + self.registration.scope + ':'
const version = prefix + 'f8aef4ffaa21f20f'
const assets = ["app.svg","assets/index-Dz5XVHnX.css","assets/index-loDwx7Yh.js","assets/meadow-uWVP0xTH.svg","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","meadow.svg"].map(file => new URL(file, self.registration.scope).href)
self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(c => c.addAll(assets.map(url => new Request(url,{cache:'reload'})))))
})
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith(prefix) && key !== version) await caches.delete(key)
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', event => {
  const {request} = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  url.search = ''
  const key = url.href === self.registration.scope ? url.href + 'index.html' : url.href
  if (assets.includes(key)) event.respondWith(caches.open(version).then(async c => (await c.match(key)) || fetch(request)))
})
