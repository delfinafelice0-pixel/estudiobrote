/* Mi agenda — guardado en Supabase.
   Le da a la app una forma simple de leer y escribir (colecciones y documentos) sobre dos tablas:
   - docs: todo lo tuyo (perfil, tareas, eventos, comida, plata, meses, semanas, fotos), una fila por documento.
   - compartido: los gastos compartidos, que ven también los mails de "lectores".
   Lo que escribís se ve al instante, se guarda en el dispositivo y se sube apenas hay conexión.
   Las hojas (journal y notas) van aparte: ver más abajo, "hojas". */
'use strict';
window.AgendaStore = function (sb, uid, onError, onCuenta) {
  const LS = 'agenda-cache-' + uid, OB = 'agenda-outbox-' + uid;
  const rows = new Map();   // 'col/id' -> data (lo tuyo)
  const comp = new Map();   // id -> datos del gasto compartido (incluye autor y lectores)
  const subs = new Set();
  const fotoAsked = new Set(), fotoFalta = new Set();
  let loaded = false, flushing = false, outbox = [], cerrado = false;

  try { const c = JSON.parse(localStorage.getItem(LS) || 'null'); if (c) { c.rows.forEach(([k, v]) => rows.set(k, v)); c.comp.forEach(([k, v]) => comp.set(k, v)); } } catch (e) {}
  try { outbox = JSON.parse(localStorage.getItem(OB) || '[]'); } catch (e) { outbox = []; }

  const conCopia = rows.size > 0, vistos = new Set(rows.keys());     // documentos que este dispositivo ya conocía al abrir

  // ----- la cuenta puede faltar un rato (la compu durmió, se venció el permiso y todavía no se renovó) -----
  // Un pedido sin la cuenta no da error: la base contesta "no hay nada". Por eso no sale (ver fetchConCuenta) y acá se trata
  // como estar sin conexión: no se toca lo que se ve, lo escrito queda en la cola y se reintenta solo.
  const sinCuenta = e => !!e && (e.code === 'SIN_CUENTA' || /^PGRST30/.test(e.code || '') || /JWT expired|invalid JWT/i.test(e.message || ''));
  const sinRed = r => !!r && !!r.error && !r.error.code && /fetch|network|Failed to|Load failed/i.test(r.error.message || '');
  // se descarta un cambio solo si la base lo leyó y dijo que no; si está caída, ocupada o sin cuenta, se guarda para después
  const paraDespues = r => sinRed(r) || sinCuenta(r.error) || r.status === 0 || r.status === 401 || r.status === 408 || r.status === 429 || r.status >= 500;
  let falta = false, rT = null, rN = 0;
  const cuenta = ok => { if (falta === !ok) return; falta = !ok; onCuenta && onCuenta(ok, loaded || conCopia); };
  function luego() {
    if (rT || cerrado || (typeof navigator !== 'undefined' && navigator.onLine === false)) return;    // sin internet se espera al aviso 'online'
    rT = setTimeout(() => { rT = null; rN++; vuelve(); }, [3000, 6000, 15000, 30000][rN] || 60000);
    if (rT.unref) rT.unref();
  }
  function vuelve() { return sync().catch(() => luego()).then(() => { if (cerrado) return; hojas.forEach(h => { if (h.subs.size) trae(h); }); subeHojas(); }); }
  const ahora = () => { rN = 0; clearTimeout(rT); rT = null; return vuelve(); };

  const clone = o => o === undefined ? undefined : JSON.parse(JSON.stringify(o));
  let nT = null; const notify = () => { clearTimeout(nT); nT = setTimeout(() => subs.forEach(f => f()), 0); };
  let pT = null; const persist = () => { clearTimeout(pT); pT = setTimeout(() => {
    if (cerrado) return;
    try { localStorage.setItem(LS, JSON.stringify({ rows: [...rows].filter(([k]) => !k.startsWith('fotos/')), comp: [...comp] })); } catch (e) {}
  }, 300); };
  const saveOutbox = () => { if (cerrado) return; try { localStorage.setItem(OB, JSON.stringify(outbox)); } catch (e) {} };
  const pendingKey = k => outbox.some(o => o.k === k);

  // Se saca de la cola el cambio que se subió, no el primero: mientras sube puede entrar otro del mismo documento y moverla.
  function enqueue(op) {
    // sin haber leído la cuenta, un documento que acá no se conocía puede existir allá: al subirlo se junta, no se pisa
    if (op.t === 'up' && op.tbl === 'docs' && !loaded && (!vistos.has(op.k) || outbox.some(o => o.k === op.k && o.junta))) op.junta = true;
    outbox = outbox.filter(o => o.k !== op.k); outbox.push(op); saveOutbox(); flush();
  }
  async function run(op) {
    if (op.tbl === 'docs') {
      if (op.t === 'del') return sb.from('docs').delete().match({ user_id: uid, col: op.col, id: op.id });
      let data = op.data;
      if (op.junta) {
        const r = await sb.from('docs').select('data').match({ user_id: uid, col: op.col, id: op.id }).maybeSingle(); if (r.error) return r;
        if (r.data && r.data.data) data = { ...r.data.data, ...data };
      }
      return sb.from('docs').upsert({ user_id: uid, col: op.col, id: op.id, data, updated_at: new Date().toISOString() });
    }
    if (op.t === 'del') return sb.from('compartido').delete().match({ id: op.id });
    const d = op.data;
    return sb.from('compartido').upsert({ id: op.id, autor: uid, lectores: d.lectores || [], data: d, updated_at: new Date().toISOString() });
  }
  async function flush() {
    if (flushing || !outbox.length) return; flushing = true;
    const saltados = new Set();         // los que la base no pudo tomar ahora: no frenan a los demás
    try {
      for (let op; (op = outbox.find(o => !saltados.has(o)));) {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) break;
        let r;
        try { r = await run(op); } catch (e) { luego(); break; }               // sin conexión: queda en la cola
        if (r && r.error) {
          if (paraDespues(r)) { if (sinCuenta(r.error)) cuenta(false); luego(); if (r.status >= 500) { saltados.add(op); continue; } break; }
          outbox = outbox.filter(o => o !== op); saveOutbox(); onError && onError(r.error);    // rechazado: se descarta y se avisa
          continue;
        }
        outbox = outbox.filter(o => o !== op); saveOutbox();
      }
    } finally { flushing = false; }
  }

  let enSync = null, otroSync = false;
  function sync() {
    if (enSync) { otroSync = true; return enSync; }
    return enSync = (async () => { do { otroSync = false; await traeTodo(); } while (otroSync); })().finally(() => { enSync = null; });
  }
  async function traeTodo() {
    if (cerrado) return;
    await flush();
    const [a, b] = await Promise.all([
      sb.from('docs').select('col,id,data').eq('user_id', uid).neq('col', 'fotos'),
      sb.from('compartido').select('id,autor,lectores,data')
    ]);
    if (a.error || b.error) {
      if (cerrado) return;
      if (sinCuenta(a.error) || sinCuenta(b.error)) cuenta(false); else if (!loaded && !rN) onError && onError(a.error || b.error, true);
      luego(); return;
    }
    if (cerrado) return;
    if (!outbox.length && !pend.size) { rN = 0; clearTimeout(rT); rT = null; }
    cuenta(true); [...fotoFalta].forEach(id => { fotoFalta.delete(id); fotoAsked.add(id); fetchFoto(id); });
    const keep = new Map([...rows].filter(([k]) => k.startsWith('fotos/') || pendingKey(k)));
    rows.clear(); keep.forEach((v, k) => rows.set(k, v));
    a.data.forEach(r => { const k = r.col + '/' + r.id; if (!pendingKey(k)) rows.set(k, r.data); });
    const keepC = new Map([...comp].filter(([id]) => pendingKey('compartido/' + id)));
    comp.clear(); keepC.forEach((v, k) => comp.set(k, v));
    b.data.forEach(r => { if (!pendingKey('compartido/' + r.id)) comp.set(r.id, { ...(r.data || {}), autor: r.autor, lectores: r.lectores || [] }); });
    loaded = true; persist(); notify();
  }
  async function fetchFoto(id) {
    const r = await sb.from('docs').select('data').eq('user_id', uid).eq('col', 'fotos').eq('id', id).maybeSingle();
    if (r.error) { fotoAsked.delete(id); fotoFalta.add(id); return; }
    const k = 'fotos/' + id; if (pendingKey(k)) return;
    if (r.data) rows.set(k, r.data.data); else rows.delete(k);
    notify();
  }

  // tiempo real: cambios hechos en otro dispositivo
  try {
    sb.channel('agenda-' + uid)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'docs', filter: 'user_id=eq.' + uid }, p => {
        const n = p.new && p.new.col ? p.new : null, o = p.old || {};
        const k = (n || o).col + '/' + (n || o).id; if (!(n || o).col || pendingKey(k)) return;
        if (k.startsWith('fotos/hoja-')) { const h = hojas.get(k.slice(11)); if (h && !(n && n.data && n.data.rev === h.rev)) trae(h); return; }
        if (k.startsWith('fotos/') && !fotoAsked.has(k.slice(6))) return;
        if (p.eventType === 'DELETE') rows.delete(k); else rows.set(k, n.data);
        persist(); notify();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'compartido' }, () => sync())
      .subscribe();
  } catch (e) {}
  if (typeof window !== 'undefined') {
    window.addEventListener('online', ahora);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') ahora(); else subeHojas();
    });
  }

  // ----- hojas: la página del journal de cada semana y las notas -----
  // Son más pesadas y se escriben desde varios aparatos, así que no pasan por la cola de arriba:
  // - se guardan en docs con col 'fotos' e id 'hoja-…', que las versiones anteriores de la app no cargan ni pisan;
  // - se piden recién cuando se abren, y queda una copia en el dispositivo (IndexedDB) para verlas y escribir sin conexión;
  // - al subir se lee lo que hay, se junta (hojas-datos.js) y se escribe solo si nadie guardó en el medio (rev). Si guardó, se junta de nuevo.
  const H = typeof window !== 'undefined' && window.AgendaHojas, hojas = new Map(), PK = 'agenda-hojas-pend-' + uid, BD = 'agenda-hojas-' + uid;
  const pend = new Set(); try { JSON.parse(localStorage.getItem(PK) || '[]').forEach(i => pend.add(i)); } catch (e) {}
  const anotaPend = () => { try { localStorage.setItem(PK, JSON.stringify([...pend])); } catch (e) {} };
  let bd = null;
  const abreBD = () => bd || (bd = new Promise(ok => { try { const r = indexedDB.open(BD, 1); r.onupgradeneeded = () => r.result.createObjectStore('hojas'); r.onsuccess = () => { const b = r.result; b.onversionchange = () => { b.close(); bd = null; }; ok(b); }; r.onerror = () => ok(null); r.onblocked = () => ok(null); } catch (e) { ok(null); } }));
  const bdPide = async (modo, f) => { const b = await abreBD(); if (!b) return; return new Promise(ok => { try { const t = b.transaction('hojas', modo), r = f(t.objectStore('hojas')); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => ok(); } catch (e) { ok(); } }); };
  const copia = h => bdPide('readwrite', s => s.put(clone(h.doc), h.id));
  const dehoja = d => { if (!d) return d; const { rev, ...r } = d; return r; };
  const filaHoja = id => ({ user_id: uid, col: 'fotos', id: 'hoja-' + id });
  function hojaDe(id) {
    let h = hojas.get(id); if (h) return h;
    h = { id, doc: undefined, rev: undefined, subs: new Set(), t: null };
    h.lista = bdPide('readonly', s => s.get(id)).then(d => { if (d) { h.doc = H.juntar(h.doc, d); avisa(h); } });
    hojas.set(id, h); return h;
  }
  const avisa = h => h.subs.forEach(f => f(h.doc));
  const lee = id => sb.from('docs').select('data').match(filaHoja(id)).maybeSingle();
  async function trae(h) {
    await h.lista; let r; try { r = await lee(h.id); } catch (e) { return; }
    if (!r || r.error) return;
    const d = r.data ? r.data.data : null, l = dehoja(d); h.rev = d ? d.rev : undefined;
    if (!d && h.doc && !pend.has(h.id)) { h.doc = {}; bdPide('readwrite', s => s.delete(h.id)); return; }     // la borraron desde otro aparato
    const antes = h.doc; h.doc = H.juntar(h.doc, l || {});
    if (!antes || !H.igual(antes, h.doc)) { copia(h); avisa(h); }
    if (!H.igual(h.doc, l || {})) { pend.add(h.id); anotaPend(); subeHojas(); }        // este aparato tenía algo que faltaba allá
  }
  async function subeHoja(id) {
    const h = hojaDe(id); await h.lista;
    for (let n = 0; n < 6; n++) {
      const v = h.doc; if (!v) return true;
      const r = await lee(id); if (r.error) throw r.error;
      const d = r.data ? r.data.data : null, l = dehoja(d), j = H.juntar(v, l || {});
      if (h.doc === v && !H.igual(j, v)) { h.doc = j; copia(h); avisa(h); }
      if (d && H.igual(j, l)) { h.rev = d.rev; return h.doc === v || H.igual(h.doc, l); }
      const rev = Math.random().toString(36).slice(2) + Date.now().toString(36), fila = { data: { ...j, rev }, updated_at: new Date().toISOString() };
      let w;
      if (!d) w = await sb.from('docs').insert({ ...filaHoja(id), ...fila }).select('id');
      else { let q = sb.from('docs').update(fila).match(filaHoja(id)); q = d.rev ? q.eq('data->>rev', d.rev) : q.is('data->>rev', null); w = await q.select('id'); }
      if (w.error) { if (w.error.code === '23505') continue; throw w.error; }
      if (w.data && w.data.length) { h.rev = rev; if (h.doc === j || h.doc === v) return true; }   // si mientras tanto se escribió más, otra vuelta
      else if (n > 1) await new Promise(ok => setTimeout(ok, 150 + Math.random() * 300));             // guardó otro aparato: se lee y se junta de nuevo
    }
    return false;
  }
  let subiendo = false, otra = false;
  async function subeHojas() {
    if (!H) return; if (subiendo) { otra = true; return; } subiendo = true;
    try {
      do {
        otra = false;
        for (const id of [...pend]) {
          if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
          try { if (await subeHoja(id)) { pend.delete(id); anotaPend(); } else otra = true; }
          catch (e) { luego(); if (sinCuenta(e)) cuenta(false); else if (e && e.code && !/fetch|network|Failed to/i.test(e.message || '')) onError && onError(e); return; }   // queda anotada y se reintenta
        }
      } while (otra && pend.size);
    } finally { subiendo = false; }
  }
  const hoja = id => ({
    mira(cb) { const h = hojaDe(id); h.subs.add(cb); if (h.doc) cb(h.doc); h.lista.then(() => trae(h).then(() => { if (!h.doc) { h.doc = {}; } if (h.rev === undefined) cb(h.doc); })); return () => h.subs.delete(cb); },
    guarda(d) {
      const h = hojaDe(id); h.doc = H.juntar(h.doc, d); copia(h); if (!pend.has(id)) { pend.add(id); anotaPend(); }
      clearTimeout(h.t); h.t = setTimeout(subeHojas, 1200);
    },
    async borra() {
      const h = hojas.get(id); if (h) { clearTimeout(h.t); hojas.delete(id); } pend.delete(id); anotaPend(); bdPide('readwrite', s => s.delete(id));
      try { await sb.from('docs').delete().match(filaHoja(id)); } catch (e) {}
    }
  });
  if (H) setTimeout(subeHojas, 1500);
  // al salir de la cuenta no queda copia en este dispositivo
  async function olvida() { cerrado = true; clearTimeout(pT); clearTimeout(rT); try { localStorage.removeItem(PK); } catch (e) {} const b = await abreBD(); if (b) { try { b.transaction('hojas', 'readwrite').objectStore('hojas').clear(); } catch (e) {} b.close(); } try { indexedDB.deleteDatabase(BD); } catch (e) {} }

  // ----- forma de colecciones y documentos que usa la app -----
  const snap = (k, data) => ({ id: k.split('/').pop(), exists: data !== undefined, data: () => clone(data), metadata: { fromCache: !loaded } });
  function docRef(tbl, col, id) {
    const k = tbl === 'docs' ? col + '/' + id : 'compartido/' + id;
    const get = () => tbl === 'docs' ? rows.get(k) : comp.get(id);
    const put = d => { if (tbl === 'docs') rows.set(k, d); else comp.set(id, { ...d, autor: uid }); };
    return {
      collection: c => colRef('docs', c),
      async set(o) { const d = clone(o); put(d); persist(); notify(); enqueue({ k, tbl, col, id, t: 'up', data: d }); },
      async update(p) { const d = { ...(get() || {}), ...clone(p) }; put(d); persist(); notify(); enqueue({ k, tbl, col, id, t: 'up', data: tbl === 'docs' ? d : comp.get(id) }); },
      async delete() { if (tbl === 'docs') rows.delete(k); else comp.delete(id); persist(); notify(); enqueue({ k, tbl, col, id, t: 'del' }); },
      onSnapshot(cb) {
        if (col === 'fotos' && !rows.has(k) && !fotoAsked.has(id)) { fotoAsked.add(id); fetchFoto(id); }
        let last = null; const f = () => { const d = get(); const s = JSON.stringify(d === undefined ? null : d) + loaded; if (s === last) return; last = s; cb(snap(k, d)); };
        if (col !== 'fotos' || rows.has(k) || loaded) f();
        subs.add(f); return () => subs.delete(f);
      }
    };
  }
  function colRef(tbl, col, filters) {
    filters = filters || [];
    return {
      doc: id => docRef(tbl, col, id),
      where: (f, op, v) => colRef(tbl, col, filters.concat([[f, op, v]])),
      onSnapshot(cb) {
        const f = () => {
          let list = tbl === 'docs'
            ? [...rows].filter(([k]) => k.startsWith(col + '/')).map(([k, d]) => [k.slice(col.length + 1), d])
            : [...comp];
          list = list.filter(([, d]) => filters.every(([fl, op, v]) => op === '==' ? d[fl] === v : op === 'array-contains' ? (d[fl] || []).includes(v) : true));
          cb({ docs: list.map(([id, d]) => snap(id, d)), metadata: { fromCache: !loaded } });
        };
        f(); subs.add(f); return () => subs.delete(f);
      }
    };
  }
  sync().catch(() => {});
  return {
    collection: name => name === 'compartido' ? colRef('comp') : { doc: () => docRef('docs', 'perfil', 'perfil') },
    sync, flush, vuelve: ahora, pending: () => outbox.length + pend.size, hoja, olvida
  };
};
// Para createClient: frena los pedidos de datos que saldrían sin la cuenta. Si no puede renovar el permiso, supabase-js los manda igual,
// con la clave pública, y la base contesta "no hay nada" sin dar error. Así, en cambio, se nota y se reintenta.
window.AgendaStore.fetchConCuenta = function (clave, f) {
  return function (que, o) {
    const url = typeof que === 'string' ? que : (que && que.url) || String(que);
    if (/\/rest\/v1\//.test(url)) {
      const a = new Headers((o && o.headers) || (que && que.headers) || {}).get('Authorization') || '';
      if (!a || a === 'Bearer ' + clave) return Promise.resolve(new Response(JSON.stringify({ code: 'SIN_CUENTA', message: 'Falta la cuenta' }), { status: 401, headers: { 'Content-Type': 'application/json' } }));
    }
    return (f || fetch)(que, o);
  };
};
