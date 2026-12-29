/* Mi agenda: hojas (la página del journal de cada semana y las notas de una marca, un día o un objetivo).
   Cada hoja es un documento que se puede cambiar en dos aparatos a la vez: al juntarlos no se pierde nada.
   - tinta: trazos 'id.herramienta.color.ancho.puntos'. Un trazo no cambia nunca: se suma o se saca.
   - items: cosas pegadas, por id. De cada una gana el último cambio (m).
   - mar: lo que se sacó (hora) o volvió con Deshacer (hora en negativo). Gana la hora más nueva.
   - orden, papel, dias: gana el último cambio.
   - txt: lo tipeado. Si los dos aparatos escribieron sin verse, quedan los renglones de los dos.
   juntar(a,b) da lo mismo en cualquier orden y repetido, así todos los aparatos terminan iguales. */
'use strict';
window.AgendaHojas = (() => {
  const DIA = 864e5;
  const sid = s => { const i = String(s).indexOf('.'); return i < 0 ? String(s) : s.slice(0, i); };
  // texto igual para objetos iguales, aunque las claves estén en otro orden
  const can = o => o === null || typeof o !== 'object' ? JSON.stringify(o) ?? 'null'
    : Array.isArray(o) ? '[' + o.map(can).join() + ']'
    : '{' + Object.keys(o).filter(k => o[k] !== undefined).sort().map(k => JSON.stringify(k) + ':' + can(o[k])).join() + '}';
  const ult = (a, b) => !a ? b : !b ? a : a[a.length - 1] !== b[b.length - 1] ? (a[a.length - 1] > b[b.length - 1] ? a : b) : can(a) >= can(b) ? a : b;
  const claves = (a, b) => new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);

  // k dice hasta qué momento de cada aparato conoce ese texto: así se sabe si uno ya incluía al otro o si se escribieron sin verse
  const conoce = (a, b) => Object.keys(b.k || {}).every(d => ((a.k || {})[d] || 0) >= b.k[d]);
  // el mismo renglón aunque cambie el número de la lista, la tilde, la sangría o el formato
  const pelado = l => l.trim().replace(/^(?:[-*•]\s+)?\[[ xX]?\](?:\s+|$)|^[-*•]\s+|^\d{1,4}[.)]\s+|^#{1,3}\s+/, '').replace(/\\(?=[*=])|\*{1,3}|==|\u2060/g, '').trim();
  function texto(a, b) {
    if (!a) return b; if (!b) return a;
    const x = conoce(a, b), y = conoce(b, a);
    if (x && y) return a.t >= b.t ? a : b; if (x) return a; if (y) return b;
    const n = a.ts !== b.ts ? (a.ts > b.ts ? a : b) : a.t >= b.t ? a : b, v = n === a ? b : a, k = { ...a.k };
    for (const d in b.k) k[d] = Math.max(k[d] || 0, b.k[d]);
    const hay = new Set(n.t.split('\n').flatMap(l => [l.trim(), pelado(l)])), mas = v.t.split('\n').filter(l => l.trim() && !hay.has(l.trim()) && !(pelado(l) && hay.has(pelado(l))));
    return { t: mas.length ? (n.t ? n.t.replace(/\n+$/, '') + '\n' : '') + mas.join('\n') : n.t, ts: n.ts, k };
  }
  function juntar(a, b) {
    if (!a || a === b) return b || {}; if (!b) return a;
    const mar = {}, r = { v: 1 };
    for (const k of claves(a.mar, b.mar)) { const x = (a.mar || {})[k] || 0, y = (b.mar || {})[k] || 0; mar[k] = Math.abs(x) > Math.abs(y) || (Math.abs(x) === Math.abs(y) && x > y) ? x : y; }
    const t = new Map(); for (const s of [...(a.tinta || []), ...(b.tinta || [])]) { const i = sid(s); if (!(mar[i] > 0) && !(t.get(i) >= s)) t.set(i, s); }
    if (t.size) r.tinta = [...t.keys()].sort().map(i => t.get(i));
    const it = {}; for (const k of claves(a.items, b.items)) { if (mar[k] > 0) continue; const x = (a.items || {})[k], y = (b.items || {})[k]; it[k] = !x ? y : !y ? x : (x.m || 0) !== (y.m || 0) ? ((x.m || 0) > (y.m || 0) ? x : y) : can(x) >= can(y) ? x : y; }
    if (Object.keys(it).length) r.items = it;
    if (Object.keys(mar).length) r.mar = mar;
    if (a.orden || b.orden) r.orden = ult(a.orden, b.orden);
    if (a.papel || b.papel) r.papel = ult(a.papel, b.papel);
    const d = {}; for (const k of claves(a.dias, b.dias)) d[k] = ult((a.dias || {})[k], (b.dias || {})[k]);
    if (Object.keys(d).length) r.dias = d;
    const x = texto(a.txt, b.txt); if (x) r.txt = x;
    return r;
  }
  const igual = (a, b) => a === b || can(a || {}) === can(b || {});

  // lo que ve la app: {papel, dias, items en orden, tinta, txt}
  const vis = new WeakMap(), VACIA = Object.freeze({ papel: undefined, dias: {}, items: [], tinta: [], txt: undefined });
  function vista(d) {
    if (!d) return VACIA; let v = vis.get(d); if (v) return v;
    const o = (d.orden || [[]])[0], p = new Map(o.map((k, i) => [k, i])), its = Object.values(d.items || {}).sort((x, y) => (p.has(x.i) ? p.get(x.i) : 1e6) - (p.has(y.i) ? p.get(y.i) : 1e6) || (x.m || 0) - (y.m || 0) || (x.i < y.i ? -1 : 1));
    const dias = {}; for (const [k, x] of Object.entries(d.dias || {})) if (x[0]) dias[k] = x[0];
    v = { papel: d.papel && d.papel[0], dias, items: its, tinta: d.tinta || VACIA.tinta, txt: d.txt && d.txt.t }; vis.set(d, v); return v;
  }
  const lim = o => { const { m, ...r } = o; return can(r); };
  // qué cambió entre dos vistas: así Deshacer da vuelta solo lo tuyo y no lo que llegó de otro aparato
  function cambios(a, b) {
    const c = {};
    if (b.tinta && b.tinta !== a.tinta) { const A = new Map(a.tinta.map(s => [sid(s), s])), B = new Set(b.tinta.map(sid)); c.tp = b.tinta.filter(s => !A.has(sid(s))); c.tq = [...A.keys()].filter(k => !B.has(k)); }
    if (b.items && b.items !== a.items) { const A = new Map(a.items.map(o => [o.i, o])), B = new Set(b.items.map(o => o.i)); c.ip = b.items.filter(o => !A.has(o.i) || (A.get(o.i) !== o && lim(A.get(o.i)) !== lim(o))); c.iq = [...A.keys()].filter(k => !B.has(k)); const o = b.items.map(x => x.i); if (o.join() !== a.items.map(x => x.i).join()) c.orden = o; }
    if ('papel' in b && b.papel !== a.papel) c.papel = b.papel || '';
    if (b.dias && b.dias !== a.dias) { c.dias = {}; for (const k of claves(a.dias, b.dias)) if ((a.dias || {})[k] !== b.dias[k]) c.dias[k] = b.dias[k] || ''; }
    if ('txt' in b && b.txt !== undefined && b.txt !== a.txt) c.txt = b.txt;
    return c;
  }
  let reloj = 0, api = null;
  function aplicar(d, c) {
    d = d || {}; const ts = reloj = Math.max(Date.now(), reloj + 1, ((d.txt || {}).ts || 0) + 1), r = { ...d, v: 1 };
    const mar = { ...(d.mar || {}) }; for (const k in mar) if (Math.abs(mar[k]) < ts - 120 * DIA) delete mar[k];
    const sube = k => Math.max(ts, Math.abs(mar[k] || 0) + 1);
    if (c.tp || c.tq) { const q = new Set(c.tq || []), t = new Map((d.tinta || []).filter(s => !q.has(sid(s))).map(s => [sid(s), s])); q.forEach(k => { mar[k] = sube(k); });
      (c.tp || []).forEach(s => { const k = sid(s); if (mar[k]) mar[k] = -sube(k); t.set(k, s); }); r.tinta = [...t.keys()].sort().map(k => t.get(k)); }
    if (c.ip || c.iq) { const it = { ...(d.items || {}) }; (c.iq || []).forEach(k => { delete it[k]; mar[k] = sube(k); }); (c.ip || []).forEach(o => { if (mar[o.i]) mar[o.i] = -sube(o.i); it[o.i] = { ...o, m: Math.max(ts, ((it[o.i] || {}).m || 0) + 1) }; }); r.items = it; }
    if (c.orden) { const s = new Set(c.orden), v = vista(d).items.map(o => o.i).filter(k => !s.has(k) && (r.items || {})[k]); r.orden = [[...c.orden, ...v], ts]; }
    if ('papel' in c) r.papel = [c.papel, ts];
    if (c.dias) { r.dias = { ...(d.dias || {}) }; for (const k in c.dias) r.dias[k] = [c.dias[k], ts]; }
    if ('txt' in c) r.txt = texto(d.txt, { t: c.txt, ts, k: { ...(c.txtk || (d.txt || {}).k), [api.aparato]: ts } });
    if (Object.keys(mar).length) r.mar = mar; else delete r.mar;
    return r;
  }
  api = { juntar, igual, vista, cambios, aplicar, VACIA, aparato: 'x' };
  try { api.aparato = localStorage.getItem('agenda-aparato') || Math.random().toString(36).slice(2, 8); localStorage.setItem('agenda-aparato', api.aparato); } catch (e) { api.aparato = Math.random().toString(36).slice(2, 8); }
  return api;
})();
