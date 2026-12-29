/* Mi agenda — guardado en Supabase.
   Le da a la app una forma simple de leer y escribir (colecciones y documentos) sobre dos tablas:
   - docs: todo lo tuyo (perfil, tareas, eventos, comida, plata, meses, semanas, fotos), una fila por documento.
   - compartido: los gastos compartidos, que ven también los mails de "lectores".
   Lo que escribís se ve al instante, se guarda en el dispositivo y se sube apenas hay conexión. */
'use strict';
window.AgendaStore = function (sb, uid, onError) {
  const LS = 'agenda-cache-' + uid, OB = 'agenda-outbox-' + uid;
  const rows = new Map();   // 'col/id' -> data (lo tuyo)
  const comp = new Map();   // id -> datos del gasto compartido (incluye autor y lectores)
  const subs = new Set();
  const fotoAsked = new Set();
  let loaded = false, flushing = false, outbox = [];

  try { const c = JSON.parse(localStorage.getItem(LS) || 'null'); if (c) { c.rows.forEach(([k, v]) => rows.set(k, v)); c.comp.forEach(([k, v]) => comp.set(k, v)); } } catch (e) {}
  try { outbox = JSON.parse(localStorage.getItem(OB) || '[]'); } catch (e) { outbox = []; }

  const clone = o => o === undefined ? undefined : JSON.parse(JSON.stringify(o));
  let nT = null; const notify = () => { clearTimeout(nT); nT = setTimeout(() => subs.forEach(f => f()), 0); };
  let pT = null; const persist = () => { clearTimeout(pT); pT = setTimeout(() => {
    try { localStorage.setItem(LS, JSON.stringify({ rows: [...rows].filter(([k]) => !k.startsWith('fotos/')), comp: [...comp] })); } catch (e) {}
  }, 300); };
  const saveOutbox = () => { try { localStorage.setItem(OB, JSON.stringify(outbox)); } catch (e) {} };
  const pendingKey = k => outbox.some(o => o.k === k);

  // Se saca de la cola el cambio que se subió, no el primero: mientras sube puede entrar otro del mismo documento y moverla.
  function enqueue(op) { outbox = outbox.filter(o => o.k !== op.k); outbox.push(op); saveOutbox(); flush(); }
  async function run(op) {
    if (op.tbl === 'docs') {
      if (op.t === 'del') return sb.from('docs').delete().match({ user_id: uid, col: op.col, id: op.id });
      return sb.from('docs').upsert({ user_id: uid, col: op.col, id: op.id, data: op.data, updated_at: new Date().toISOString() });
    }
    if (op.t === 'del') return sb.from('compartido').delete().match({ id: op.id });
    const d = op.data;
    return sb.from('compartido').upsert({ id: op.id, autor: uid, lectores: d.lectores || [], data: d, updated_at: new Date().toISOString() });
  }
  async function flush() {
    if (flushing || !outbox.length) return; flushing = true;
    try {
      while (outbox.length) {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) break;
        const op = outbox[0]; let r;
        try { r = await run(op); } catch (e) { break; }               // sin conexión: queda en la cola
        if (r && r.error) {
          const net = /fetch|network|Failed to/i.test(r.error.message || '') && !r.error.code;
          if (net) break;
          outbox = outbox.filter(o => o !== op); saveOutbox(); onError && onError(r.error);    // rechazado: se descarta y se avisa
          continue;
        }
        outbox = outbox.filter(o => o !== op); saveOutbox();
      }
    } finally { flushing = false; }
  }

  async function sync() {
    await flush();
    const [a, b] = await Promise.all([
      sb.from('docs').select('col,id,data').eq('user_id', uid).neq('col', 'fotos'),
      sb.from('compartido').select('id,autor,lectores,data')
    ]);
    if (a.error || b.error) { if (!loaded) onError && onError(a.error || b.error, true); return; }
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
    if (r.error) { fotoAsked.delete(id); return; }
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
        if (k.startsWith('fotos/') && !fotoAsked.has(k.slice(6))) return;
        if (p.eventType === 'DELETE') rows.delete(k); else rows.set(k, n.data);
        persist(); notify();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'compartido' }, () => sync())
      .subscribe();
  } catch (e) {}
  if (typeof window !== 'undefined') {
    window.addEventListener('online', () => sync());
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') sync(); });
  }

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
    sync, flush, pending: () => outbox.length
  };
};
