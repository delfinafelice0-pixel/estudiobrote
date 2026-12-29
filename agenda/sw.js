/* Service worker de Mi agenda: deja abrir la app sin conexión.
   La app se pide primero a internet (así cada mejora aparece sola) y, si no hay conexión, sale de la copia guardada.
   Los datos van aparte: store.js guarda su propia copia en el dispositivo. */
const V = 'mi-agenda-v16';
// js/ lleva el número de versión en la dirección: así nunca se mezclan una página nueva y un código viejo.
const JS = ['hojas-datos', 'store', 'app'].map(f => 'js/' + f + '.js?v=16');
const CORE = ['./', 'index.html', ...JS, 'config.js', 'manifest.webmanifest', 'vendor/supabase.js',
  'letras/titulo.woff2', 'letras/mano.woff2', 'letras/marcador.woff2', 'letras/cursiva.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
const FONTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(res => {
      if (res.ok && res.type === 'basic') { const cp = res.clone(); caches.open(V).then(c => c.put(req, cp)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })
      .then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
    return;
  }
  if (FONTS.includes(url.hostname)) {
    e.respondWith(caches.open(V).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
});

/* Avisos: llegan desde la función agenda-avisos de Supabase, aunque la app esté cerrada. */
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  const title = d.title || 'Mi agenda';
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || '',
    tag: d.tag || undefined,
    icon: 'icons/icon-192.png',
    badge: 'icons/icon-192.png',
    data: { url: d.url || '#hoy' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || '#hoy', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    const c = cs.find(x => x.url.startsWith(self.registration.scope));
    if (c) return c.focus().then(w => { const t = w || c; return t.navigate ? t.navigate(url).catch(() => t) : t; });
    return self.clients.openWindow(url);
  }));
});
