/* Service worker de Mi agenda: deja abrir la app sin conexión.
   La app se pide primero a internet (así cada mejora aparece sola) y, si no hay conexión o tarda más de 3 segundos, sale de la copia guardada.
   Los datos van aparte: store.js guarda su propia copia en el dispositivo. */
const V = 'mi-agenda-v26';
// js/ lleva el número de versión en la dirección: así nunca se mezclan una página nueva y un código viejo.
const JS = ['hojas-datos', 'store', 'app'].map(f => 'js/' + f + '.js?v=26');
const CORE = ['./', 'index.html', ...JS, 'config.js', 'manifest.webmanifest', 'vendor/supabase.js',
  'letras/titulo.woff2', 'letras/mano.woff2', 'letras/marcador.woff2', 'letras/cursiva.woff2', 'letras/tinta.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
const FONTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
const deInternet = req => fetch(req).then(res => {
  // las páginas se guardan sin lo que venga después del "?" (un aviso, un gasto)
  if (res.ok && res.type === 'basic') { const cp = res.clone(), k = req.mode === 'navigate' ? new URL(req.url).pathname : req; caches.open(V).then(c => c.put(k, cp)); }
  return res;
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // el código lleva la versión en la dirección: si ya está guardado, es ese
    if (/^\?v=\d+$/.test(url.search)) { e.respondWith(caches.match(req).then(r => r || deInternet(req))); return; }
    const guardada = () => caches.match(req, { ignoreSearch: true }).then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : undefined));
    const red = deInternet(req);
    e.waitUntil(red.catch(() => {}));
    e.respondWith(Promise.race([red, new Promise((ok, no) => setTimeout(no, 3000))])
      .catch(() => guardada().then(r => r || red)).catch(() => Response.error()));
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
const FN = 'https://jjssvobtwsyfglfknayf.supabase.co/functions/v1/agenda-avisos';
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  const title = d.title || 'Mi agenda';
  const o = {
    body: d.body || '',
    tag: d.tag || undefined,
    icon: 'icons/icon-192.png',
    badge: 'icons/icon-192.png',
    data: { url: d.url || '#hoy', cosa: d.cosa || '', listo: d.listo || null, titulo: title }
  };
  // El iPhone no muestra botones en los avisos: ahí se toca el aviso y se abre la pantalla con "Listo".
  if (d.listo) o.actions = [{ action: 'listo', title: 'Listo, no recordar más' }];
  e.waitUntil(self.registration.showNotification(title, o).then(() => d.cosa ? cierra(d.cosa, d.tag) : null));
});
// los avisos anteriores de la misma cosa se sacan, así queda uno solo a la vista
const cierra = (cosa, menos) => self.registration.getNotifications()
  .then(ns => ns.forEach(n => { if (n.data && n.data.cosa === cosa && n.tag !== menos) n.close(); })).catch(() => {});

async function abrir(url, toque) {
  const anotado = toque ? caches.open(V).then(c => c.put('toque-aviso', new Response(JSON.stringify(toque)))).catch(() => {}) : null;
  const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  const c = cs.find(x => x.url.startsWith(self.registration.scope));
  if (!c) { const w = await self.clients.openWindow(url); await anotado; return w; }
  const t = await c.focus().catch(() => c) || c;
  // si la agenda ya está abierta se le avisa, sin recargarla; si no contesta (una versión anterior), se recarga
  if (toque && await new Promise(ok => {
    const m = new MessageChannel(); m.port1.onmessage = () => ok(true); setTimeout(() => ok(false), 1500);
    t.postMessage({ agenda: 'aviso', toque }, [m.port2]);
  })) return t;
  return t.navigate ? t.navigate(url).catch(() => t) : t;
}
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const d = e.notification.data || {}, url = new URL(d.url || '#hoy', self.registration.scope).href;
  const toque = d.listo ? { ...d.listo, n: d.titulo, cuando: Date.now() } : null;
  if (e.action === 'listo' && d.listo) {
    e.waitUntil(fetch(FN, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ listo: d.listo }) })
      .then(r => { if (!r.ok) throw r; return cierra(d.cosa); }).catch(() => abrir(url, toque)));
    return;
  }
  e.waitUntil(abrir(url, toque));
});
