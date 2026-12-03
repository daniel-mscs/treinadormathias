// Service worker do app do aluno (Mathias Ziegler). Faz a área do aluno virar app
// instalável e abrir mesmo com internet ruim na academia.
// - Página: internet primeiro; sem internet, abre a última versão salva.
// - Arquivos do build (/assets/, com hash), ícones e capas dos exercícios:
//   guardados depois da primeira vez.
// - Vídeos (.mp4) não passam pelo SW (o iPhone pede em pedaços).
const CACHE = 'motriz-aluno-v1'

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith('motriz-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  const url = new URL(req.url)
  if (req.method !== 'GET' || url.origin !== location.origin) return

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((r) => {
          const copia = r.clone()
          caches.open(CACHE).then((c) => c.put('/', copia))
          return r
        })
        .catch(() => caches.match('/')),
    )
    return
  }

  const guarda =
    url.pathname.startsWith('/assets/') ||
    url.pathname.startsWith('/icon') ||
    (url.pathname.startsWith('/ex/') && url.pathname.endsWith('.webp'))
  if (guarda) {
    e.respondWith(
      caches.match(req).then(
        (salvo) =>
          salvo ||
          fetch(req).then((r) => {
            if (r.ok) {
              const copia = r.clone()
              caches.open(CACHE).then((c) => c.put(req, copia))
            }
            return r
          }),
      ),
    )
  }
})
