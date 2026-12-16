const root = self.registration.scope
const assets = new Set(["assets/index-C24ztanM.css","assets/index-CQO0GP1R.js","assets/nunito-sans-latin-BWQ3gi2K.woff2","audio/01-croce-inserita.wav","audio/02-croce-rimossa.wav","audio/03-impronta-corretta.wav","audio/04-impronta-errata.wav","audio/05-vita-persa.wav","audio/06-vittoria.wav","audio/07-sfondo-sbloccato.wav","audio/A-risveglio.wav","icon-maskable192.png","icon-maskable512.png","icon192.png","icon512.png","index.html","manifest.webmanifest","nunito-sans-OFL.txt"].map(x => new URL(x,root).href))
const prefix = 'pawzzle.dc5a:' + root + ':'
const key = prefix + 'b5083262d2e0b1f50f0a7e88832a37665d5baef943bd0df8badcb7d225282fd7'
self.addEventListener('install', event => {
  event.waitUntil(caches.open(key).then(cache =>
    cache.addAll(Array.from(assets, url => new Request(url, {cache:'reload'})))))
})
self.addEventListener('activate', event => {
  // Default activation waits for tabs of the previous revision to close.
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(k => k.startsWith(prefix) && k !== key && /^[0-9a-f]{64}$/.test(k.slice(prefix.length)))
    .map(k => caches.delete(k)))))
})
self.addEventListener('fetch', event => {
  const url = event.request.url === root ? root + 'index.html' : event.request.url
  if (event.request.method !== 'GET' || !assets.has(url)) return
  event.respondWith(caches.open(key).then(async cache => (await cache.match(url)) || fetch(event.request)))
})
