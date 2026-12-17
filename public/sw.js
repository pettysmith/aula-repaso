// Offline-Unterstützung für die Webapp-Version (GitHub Pages).
// Beim ersten Öffnen wird die ganze App (eine index.html mit allem drin) plus Icons gespeichert.
// Seite: kurz das Netz fragen (damit Updates ankommen), nach 3 s oder ohne Netz die gespeicherte Fassung.
// Alles andere: gespeicherte Fassung zuerst.
const CACHE = 'repaso-v2'
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png']
const PAGE = new URL('./index.html', self.location).href

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => Promise.all(CORE.map((u) => fetch(new Request(u, { cache: 'reload' })).then((res) => { if (res.ok) return c.put(u, res) }).catch(() => {}))))
    .then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('repaso-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()))
})

function fromNetwork(req) {
  return fetch(req, { cache: 'no-cache' }).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(PAGE, copy)) }
    return res
  })
}

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const cached = await caches.match(PAGE)
      const net = fromNetwork(req)
      if (!cached) return net.catch(() => new Response('Offline – bitte einmal mit Internet öffnen.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }))
      const timeout = new Promise((r) => setTimeout(() => r(cached), 3000))
      return Promise.race([net.then((res) => (res.ok ? res : cached)).catch(() => cached), timeout])
    })())
    return
  }

  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)) }
    return res
  })))
})
