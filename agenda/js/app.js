/* Mi agenda 2027 — app (PWA). Login y datos: Supabase (store.js). Eventos: Google Calendar API. */
'use strict';
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const todayS=()=>ymd(new Date());
const MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const DIAS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const COLS=['var(--p2)','var(--p3)','var(--p4)','var(--p5)','var(--p1)','var(--p6)'];
const money=n=>'$'+Number(n||0).toLocaleString('es-AR',{maximumFractionDigits:2});
const isoWeek=d=>{const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);const y0=new Date(Date.UTC(t.getUTCFullYear(),0,1));return Math.ceil(((t-y0)/864e5+1)/7)};
const monday=d=>{const x=new Date(d);const k=(x.getDay()+6)%7;x.setDate(x.getDate()-k);return x};

const FRASES=['Empezar chiquito también es empezar.','Lo que hacés con las manos te ordena la cabeza.','Hacé lugar para lo que te entusiasma.','No hace falta que salga perfecto: hace falta que salga.','Tu ritmo también es un plan.','Mitad de año: mirá todo lo que ya hiciste.','El frío es la excusa perfecta para quedarse creando.','Probá algo nuevo, aunque te salga torcido.','Florecer lleva su tiempo, y está bien.','Juntá ideas como quien junta papelitos lindos.','Cerrá lo que ya no suma y abrí espacio.','Celebrá todo lo que hiciste, incluso lo que no salió.'];
const DISP=[
 ['Collage de intenciones',['Recortá revistas y armá un collage con lo que querés para este año.','Elegí una palabra guía y dibujala en letras gigantes.','Sumale texturas: telas, papel madera, cintas.']],
 ['Diario de colores',['Cada día pintá un cuadradito del color de tu ánimo.','A fin de mes armá una paleta con esos colores.','Usá esa paleta para un dibujo libre.']],
 ['Sellos caseros',['Tallá un sello en una goma de borrar o una papa.','Estampá una página entera con patrones.','Hacé tarjetas o etiquetas con tus sellos.']],
 ['Mapa de mis lugares',['Dibujá el mapa de tu barrio con tus lugares favoritos.','Sumá un recuerdo chiquito en cada punto.','Decoralo con stickers y flechas.']],
 ['Fanzine en una hoja',['Doblá una hoja en ocho y armá un mini libro.','Tema libre: algo que te encante.','Regaláselo a alguien.']],
 ['Papeles con historia',['Guardá tickets, etiquetas y envoltorios.','Armá una doble página con ellos.','Escribí qué recuerdo trae cada uno.']],
 ['Bordado simple',['Bordá una palabra en un retazo de tela.','Probá tres puntadas distintas.','Cosé el resultado en una bolsa o remera.']],
 ['Retratos de un minuto',['Dibujá a alguien en un minuto, sin borrar.','Repetí con cinco personas.','Elegí el que más te guste y pintalo.']],
 ['Herbario',['Juntá hojas y flores en tus caminatas.','Prensalas entre libros una semana.','Armá una página con nombres y fechas.']],
 ['Letras a mano',['Copiá una frase que te guste en tres estilos.','Inventá tu propio alfabeto decorado.','Hacé un cartel para tu escritorio.']],
 ['Caja de ideas',['Decorá una caja chiquita.','Anotá ideas en papelitos y guardalas ahí.','Sacá una por semana y hacela.']],
 ['Tarjetas de fin de año',['Diseñá tarjetas para tres personas.','Escribí qué te dejó cada una este año.','Entregalas en mano.']]];
const PREG=['¿Qué te dio energía esta semana?','¿Qué podés soltar?','¿A quién querés agradecerle algo?','¿Qué te gustaría aprender este mes?','¿Cuándo te sentiste más vos?','¿Qué tarea venís posponiendo, y por qué?','¿Qué te hizo reír últimamente?','¿Qué harías si nadie te mirara?','¿Qué hábito chiquito podés probar siete días?','¿Qué te llevó más tiempo del que querías?','¿Qué cosa linda viste hoy?','¿Qué decisión te está costando?','¿Qué le dirías a tu yo de enero?','¿Qué rincón de tu casa te inspira?','¿Qué te quita la calma?','¿Con quién te gustaría pasar más tiempo?','¿Qué logro chiquito no celebraste?','¿A qué vas a decir que no esta semana?','¿Qué te despertó curiosidad?','¿Cómo descansaste?','¿Qué parte de tu rutina te gusta de verdad?','¿Qué proyecto te da ganas de arrancar?','¿Qué aprendiste de un error reciente?','¿Qué te gustaría hacer más simple?','¿Qué te hace sentir en casa?','¿Qué querés recordar de esta semana?'];
const TIPS=['Tené siempre una birome y un papelito a mano.','Usá washi tape para marcar lo importante.','Poné un temporizador de 15 minutos y creá sin pensar.','Guardá papeles lindos en un sobre para tus collages.','Probá dibujar con la mano que no usás.','Limitá tu paleta a tres colores.','Copiá algo que admires para entender cómo está hecho.','Hacé un fondo con acuarela y escribí encima cuando seque.','Sacale fotos a texturas que veas en la calle.','Despejá el escritorio antes de empezar.','Usá stickers como premio por tareas hechas.','Escribí la fecha con letra decorada cada día.','Hacé una lista de diez ideas: la mejor suele aparecer al final.','Mezclá recortes de revistas distintas.','Armá sellos con goma eva.','Dejá una página en blanco a propósito.','Un origami simple también es craft.','Usá marcadores al agua para hacer degradés.','Pegá un sobrecito en una página para guardar cosas.','Dibujá lo que almorzaste.','Sacá una paleta de colores de una foto que te guste.','Rotá tus materiales: guardá un mes los que no usás.','Escribí una carta a mano.','Hacé un mini zine con una sola hoja.','Calcá formas de objetos de tu casa.','Cerrá la semana anotando tres cosas lindas.'];
const PH=[['ARRANCÁ','DE A POQUITO'],['MANOS','A LA OBRA'],['TIEMPO','PARA VOS'],['CREÁ','SIN PERMISO'],['UN DÍA','A LA VEZ'],['MIRÁ','CUÁNTO HICISTE'],['TÉ, PAPEL','Y TIJERA'],['PROBÁ','ALGO NUEVO'],['QUE','FLOREZCA'],['JUNTÁ','IDEAS'],['SOLTÁ','LO QUE PESA'],['GRACIAS','POR ESTE AÑO']];
const CATS_G=['Comida','Casa','Transporte','Materiales','Salidas','Salud','Deporte','Ropa','Regalos','Otros'];
const CATS_I=['Sueldo','Ventas','Trabajos extra','Otros'];

const IC={"contenido": "<rect x='3' y='6' width='13' height='12' rx='2.5'/><path d='M16 10.5l5-3v9l-5-3'/>", "hoy": "<circle cx='12' cy='12' r='4'/><path d='M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'/>", "agenda": "<rect x='3' y='5' width='18' height='16' rx='2'/><path d='M3 10h18M8 3v4M16 3v4'/>", "metas": "<path d='M5 21V4M5 4h13l-2.5 4.5L18 13H5'/>", "comida": "<path d='M3 12h18a9 9 0 0 1-18 0z'/><path d='M8.5 8.5c0-2 2-2 2-4M13.5 8.5c0-2 2-2 2-4'/>", "plata": "<path d='M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z'/><path d='M4 7a2 2 0 0 1 2-3h10v3M15.5 13.5h4.5'/>", "marcas": "<path d='M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z'/><circle cx='8' cy='8' r='1.5'/>", "meses": "<rect x='3' y='3' width='7.5' height='7.5' rx='1.5'/><rect x='13.5' y='3' width='7.5' height='7.5' rx='1.5'/><rect x='3' y='13.5' width='7.5' height='7.5' rx='1.5'/><rect x='13.5' y='13.5' width='7.5' height='7.5' rx='1.5'/>", "ajustes": "<path d='M4 7h9M19 7h1M4 17h1M11 17h9'/><circle cx='16' cy='7' r='2.6'/><circle cx='8' cy='17' r='2.6'/>", "mas": "<path d='M12 5v14M5 12h14'/>", "menu": "<path d='M4 7h16M4 12h16M4 17h16'/>", "izq": "<path d='M12 6l-6 6 6 6M19 6l-6 6 6 6'/>", "car": "<path d='M9 6l6 6-6 6'/>", "dia": "<rect x='4' y='4' width='16' height='16' rx='2'/><path d='M8 9h8M8 13h5'/>", "semana": "<rect x='3' y='4' width='18' height='16' rx='2'/><path d='M9 4v16M15 4v16'/>", "tabla": "<rect x='3' y='4' width='18' height='16' rx='2'/><path d='M3 10h18M10 10v10'/>", "tablero": "<rect x='3' y='4' width='5' height='16' rx='1.4'/><rect x='9.6' y='4' width='5' height='11' rx='1.4'/><rect x='16.2' y='4' width='5' height='7' rx='1.4'/>", "lista": "<path d='M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01'/>", "barras": "<path d='M4 6h15M4 12h10M4 18h6'/>", "hoja": "<path d='M6 3h9l4 4v14H6z'/><path d='M14 3v5h5M9 13h7M9 17h5'/>", "journal": "<path d='M12 6c-2-1.6-5-2-9-2v14c4 0 7 .4 9 2 2-1.6 5-2 9-2V4c-4 0-7 .4-9 2zM12 6v14'/><path d='M16 9.5l2.5-.4'/>", "foto": "<rect x='3' y='5' width='18' height='15' rx='2'/><circle cx='8.5' cy='10' r='1.6'/><path d='M4 18l5-5 3.5 3.5L16 12l5 5'/>", "carita": "<path d='M20 13V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7z'/><path d='M20 13h-5a2 2 0 0 0-2 2v5M9 9h.01M15 9h.01M9 13c.8.8 1.6 1.1 2.6 1.1'/>", "letra": "<path d='M5 19L11 5h2l6 14M7.5 14h9'/>", "cinta": "<path d='M3 8l2 1.5L3 11l2 1.5L3 14l2 2h14l2-1.5-2-1.5 2-1.5-2-1.5L21 8z'/>", "lapiz": "<path d='M4 20l1-4L16.5 4.5l3 3L8 19z'/><path d='M14 7l3 3'/>", "resalta": "<path d='M9 14l-3 3 1.5 1.5L10 18l9-9-4-4-9 9zM4 21h12'/>", "undo": "<path d='M8 5L4 9l4 4M4 9h10a5.5 5.5 0 0 1 0 11h-3'/>", "ok": "<path d='M5 12.5l4.5 4.5L19 7'/>", "marco": "<rect x='4' y='3' width='16' height='18' rx='1.5'/><path d='M7.500 6.500h9v9h-9z'/>", "menos": "<path d='M5 12h14'/>", "girar": "<path d='M19 5v5h-5'/><path d='M19 10a7.500 7.500 0 1 0 .5 4.500'/>", "girari": "<path d='M5 5v5h5'/><path d='M5 10a7.500 7.500 0 1 1-.5 4.500'/>", "arriba": "<rect x='9' y='4' width='11' height='11' rx='1.500'/><path d='M6 9H4v11h11v-2'/>", "abajo": "<rect x='4' y='9' width='11' height='11' rx='1.500'/><path d='M9 6V4h11v11h-2'/>", "dup": "<rect x='8' y='8' width='12' height='12' rx='2'/><path d='M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2M14 11.500v5M11.500 14h5'/>", "tacho": "<path d='M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5'/>", "redo": "<path d='M16 5l4 4-4 4M20 9H10a5.5 5.5 0 0 0 0 11h3'/>", "goma": "<path d='M9 19l-5-5a1.5 1.5 0 0 1 0-2l8-8a1.5 1.5 0 0 1 2 0l5 5a1.5 1.5 0 0 1 0 2l-8 8zM8.500 7.500l7 7M9 19h11'/>", "lazo": "<path d='M7 16c-2.500-1-4-3-4-5.500C3 6.500 7 4 12 4s9 2.500 9 6.500S17 17 12 17c-1.500 0-3-.2-4-.6' stroke-dasharray='3 2.500'/><path d='M7 16a1.800 1.800 0 1 0 1 1.600c0 1.500-.8 2.700-2.500 3.400'/>", "grande": "<path d='M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7'/>", "cel": "<rect x='7' y='3' width='10' height='18' rx='2.500'/><path d='M11 18h2'/>", "vin": "<path d='M10 6.500h10M10 12h10M10 17.500h10'/><circle cx='5' cy='6.500' r='1.300' fill='currentColor' stroke='none'/><circle cx='5' cy='12' r='1.300' fill='currentColor' stroke='none'/><circle cx='5' cy='17.500' r='1.300' fill='currentColor' stroke='none'/>", "num": "<path d='M11 6.500h9M11 12h9M11 17.500h9M4.200 5.200L5.800 4.300v5M4 14.500c.3-1.500 2.700-1.400 2.600.1-.1 1-1.400 1.600-2.600 3h2.800'/>", "tic": "<rect x='4' y='4' width='16' height='16' rx='4'/><path d='M8 12.200l2.800 2.800L16 9.300'/>", "raya": "<path d='M4 12h16'/>", "sang": "<path d='M4 5h16M12 10h8M12 14.500h8M4 19.500h16M4 9.700l3.200 2.600L4 14.900'/>", "desang": "<path d='M4 5h16M12 10h8M12 14.500h8M4 19.500h16M7.200 9.700L4 12.300l3.200 2.600'/>"};
/* ---------- datos ---------- */
const S={tareas:[],eventos:[],comida:[],plata:[],meses:{},semanas:{},perfil:{},compartido:[],objetivos:[],habitos:[],marcas:[],marcasPend:[],plan:[],dias:[],avisos:[],contenido:[]};
const COLLS=['tareas','eventos','comida','plata','meses','semanas','objetivos','habitos','marcas','marcasPend','plan','dias','avisos','contenido'];
let mode='none',db=null,sb=null,session=null,uid=null,base=null,meName='',email='';
const CFG=window.AGENDA_CONFIG||{};
const supaOk=()=>!!(CFG.supabaseUrl&&CFG.supabaseKey&&window.supabase&&window.AgendaStore);
const LKEY='mi-agenda-prueba-v1';
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const lsave=()=>{try{localStorage.setItem(LKEY,JSON.stringify(S))}catch(e){}};
const lload=()=>{try{return JSON.parse(localStorage.getItem(LKEY)||'{}')}catch(e){return{}}};
const cref=c=>c==='compartido'?db.collection('compartido'):base.collection(c);
const clean=o=>{const r={...o};delete r.id;return r};
async function add(c,o){o.id=o.id||newId();o.creado=Date.now();
 if(mode==='db'){try{await cref(c).doc(o.id).set(clean(o))}catch(e){fail(e)}}
 else{S[c].push(o);lsave();renderAll()}}
async function patch(c,id,p){
 if(mode==='db'){try{await cref(c).doc(id).update(p)}catch(e){fail(e)}}
 else{const it=S[c].find(x=>x.id===id);if(it)Object.assign(it,p);lsave();renderAll()}}
async function del(c,id){
 if(mode==='db'){try{await cref(c).doc(id).delete()}catch(e){fail(e)}}
 else{S[c]=S[c].filter(x=>x.id!==id);lsave();renderAll()}}
const mesTimers={};
function setMes(k,obj){S.meses[k]=obj;
 if(mode==='db'){clearTimeout(mesTimers[k]);mesTimers[k]=setTimeout(async()=>{try{await cref('meses').doc(k).set(obj);$('#mSaved').textContent='Guardado.'}catch(e){fail(e)}},700)}
 else{lsave();$('#mSaved').textContent='Guardado.'}}
const semTimers={};
function setSem(k,obj){S.semanas[k]=obj;
 if(mode==='db'){clearTimeout(semTimers[k]);semTimers[k]=setTimeout(async()=>{try{await cref('semanas').doc(k).set(obj)}catch(e){fail(e)}},700)}
 else lsave()}
async function setPerfil(o){S.perfil=o;if(mode==='db'){try{await base.set(o)}catch(e){fail(e)}}else lsave();renderAll()}
function fail(e){toast(e&&(e.code==='quota_exceeded'||e.code==='resource-exhausted')?'Se llenó el espacio: borrá algunos registros viejos.':'No se pudo guardar. Probá de nuevo.')}
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2600)}

function subscribe(){
 let pending=COLLS.length+3;const timer=setTimeout(()=>{if(pending>0&&!cuentaMal)banner('Todavía no pude traer tus datos. Si recién abriste, esperá un momento.')},10000);
 const done=snap=>{if(!snap.metadata.fromCache)datosListos=true;if(!snap.metadata.fromCache&&pending>0){pending--;if(!pending){clearTimeout(timer);banner('')}}};
 COLLS.forEach(c=>cref(c).onSnapshot(s=>{
   if(c==='meses'||c==='semanas'){const m={};s.docs.forEach(d=>m[d.id]=d.data());S[c]=m}
   else S[c]=s.docs.map(d=>({...d.data(),id:d.id}));
   done(s);renderAll()},e=>{pending=0;clearTimeout(timer);banner('No pude conectar con tus datos guardados.')}));
 base.onSnapshot(s=>{S.perfil=s.exists?{...s.data()}:{};done(s);renderAll()},()=>{});
 const cm={mine:[],shared:[]};const merge=()=>{const m=new Map();cm.mine.concat(cm.shared).forEach(x=>m.set(x.id,x));S.compartido=[...m.values()]};
 db.collection('compartido').where('autor','==',uid).onSnapshot(s=>{cm.mine=s.docs.map(d=>({...d.data(),id:d.id}));merge();done(s);renderAll()},()=>{pending--});
 if(email)db.collection('compartido').where('lectores','array-contains',email).onSnapshot(s=>{cm.shared=s.docs.map(d=>({...d.data(),id:d.id}));merge();done(s);renderAll()},()=>{pending--});
 else pending--;
}
function banner(t){const b=$('#modeBanner');b.textContent=t;b.style.display=t?'block':'none'}
// sin la cuenta por un rato se sigue viendo lo guardado; si hay que entrar de nuevo, se dice y se deja elegir cuándo
let cuentaMal='',cuentaT=null;
function cuentaAviso(q,hay){clearTimeout(cuentaT);if(cuentaMal==='salio'&&q==='espera')return;cuentaMal=q;const b=$('#cuentaBanner');
 const pon=()=>{if(q)banner('');b.style.display=q?'flex':'none';$('#cuentaIr').style.display=q==='salio'?'':'none';
  $('#cuentaTxt').textContent=q==='salio'?'Se cerró tu sesión en este dispositivo. Lo que ves sigue guardado, y lo que anotes se sube cuando entres de nuevo.':q?(hay?'No pude conectarme con tu cuenta. Ves lo último guardado en este dispositivo, y lo que anotes se sube solo cuando vuelva.':'No pude conectarme con tu cuenta, por eso no ves tus datos. Siguen guardados: vuelvo a probar solo.'):''};
 if(q==='espera')cuentaT=setTimeout(pon,hay?15000:3000);else pon()}
const sesionVieja=()=>{try{const s=JSON.parse(localStorage.getItem(sb.auth.storageKey)||'null');return s&&s.user&&s.user.id&&s.refresh_token?s:null}catch(e){return null}};
const conCopia=u=>{try{return Object.keys(localStorage).some(k=>k.startsWith('agenda-cache-'+(u||'')))}catch(e){return false}};


/* ---------- fotos ---------- */
const FOT={},fWatch={};const FLKEY='mi-agenda-prueba-fotos-v1';
const okSrc=s=>typeof s==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(s);
function floadLocal(){try{Object.assign(FOT,JSON.parse(localStorage.getItem(FLKEY)||'{}'))}catch(e){}}
function fsaveLocal(){const o={};Object.keys(FOT).forEach(k=>{if(okSrc(FOT[k]))o[k]=FOT[k]});try{localStorage.setItem(FLKEY,JSON.stringify(o));return true}catch(e){return false}}
function fotoWatch(k){if(mode!=='db'||!base||fWatch[k])return;
 fWatch[k]=base.collection('fotos').doc(k).onSnapshot(s=>{const v=s.exists?(s.data()||{}).src:null;const nv=okSrc(v)?v:null;if(FOT[k]!==nv){FOT[k]=nv;fRe()}},()=>{FOT[k]=null;fRe()})}
let fT=null;const fRe=()=>{clearTimeout(fT);fT=setTimeout(renderAll,40)};
function fotoState(k){fotoWatch(k);if(k in FOT)return FOT[k];return mode==='db'?undefined:null}
function fotoHTML(k,cap){const v=fotoState(k);
 if(v===undefined)return '<p class="note">Buscando la foto…</p>';
 if(v)return `<figure class="polaroid"><img src="${v}" alt="${esc(cap)}"><figcaption>${esc(cap)}</figcaption></figure><div class="row" style="gap:8px"><button type="button" class="ghost" data-act="foto" data-k="${esc(k)}" style="flex:none">Cambiar foto</button><button type="button" class="x" data-act="fotoDel" data-k="${esc(k)}" style="flex:none">Quitar</button></div>`;
 return `<button type="button" class="addfoto" data-act="foto" data-k="${esc(k)}">+ Sumar una foto</button>`}
function fotoMini(k){const v=fotoState(k);
 if(v)return `<button type="button" class="fmini" data-act="foto" data-k="${esc(k)}" aria-label="Cambiar la foto"><img src="${v}" alt=""></button>`;
 if(v===undefined)return '';
 return `<button type="button" class="fmas" data-act="foto" data-k="${esc(k)}">+ foto</button>`}
function toJpeg(file){return new Promise((res,rej)=>{const url=URL.createObjectURL(file);const im=new Image();
 im.onload=()=>{URL.revokeObjectURL(url);let out=null;
  for(const max of [1000,800,600,450]){const sc=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*sc));c.height=Math.max(1,Math.round(im.naturalHeight*sc));
   const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
   for(let q=.82;q>=.4;q-=.14){const u=c.toDataURL('image/jpeg',q);if(u.length<=190000){out=u;break}}if(out)break}
  out?res(out):rej(new Error('big'))};
 im.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('read'))};im.src=url})}
async function setFoto(k,src){FOT[k]=src;
 if(mode==='db'){try{await base.collection('fotos').doc(k).set({src,fecha:Date.now()})}catch(e){delete FOT[k];fail(e);renderAll();return false}}
 else if(!fsaveLocal()){delete FOT[k];toast('No entra otra foto en este navegador. En tu cuenta no pasa.');renderAll();return false}
 renderAll();return true}
async function delFoto(k,quiet){const had=okSrc(FOT[k]);FOT[k]=null;
 if(mode==='db'){if(had||!quiet){try{await base.collection('fotos').doc(k).delete()}catch(e){if(!quiet)fail(e)}}}else fsaveLocal();
 if(!quiet){renderAll();toast('Foto quitada')}}
async function fileToFoto(file,k){if(!file)return false;toast('Preparando la foto…');
 try{const src=await toJpeg(file);const ok=await setFoto(k,src);if(ok)toast('Foto guardada');return ok}
 catch(e){toast(e&&e.message==='big'?'Esa foto es demasiado pesada. Probá con otra.':'No pude leer esa foto. Probá con otra (JPG o PNG).');return false}}
let fotoKey=null;const fIn=$('#fotoIn');
let vbNueva=null;
fIn.addEventListener('change',async()=>{const f=fIn.files&&fIn.files[0];const k=fotoKey;fIn.value='';if(!f||!k)return;
 const ok=await fileToFoto(f,k);if(ok&&k.startsWith('deco-')){jrFotoLista(k.slice(5));return}if(ok&&vbNueva&&k==='vb-'+vbNueva){const id=vbNueva;vbNueva=null;await vbSet([...vbList(),{id,tipo:'foto',t:''}])}});

/* ---------- ingreso ---------- */
let opened=false,authReady=false,codeMail='',calResume='';
const appUrl=()=>location.origin+location.pathname;
const show=(sel,on,d)=>{const el=$(sel);if(el)el.style.display=on?(d||'block'):'none'};
function loginUI(){const u=session&&session.user;
 if(!supaOk()){$('#loginMsg').textContent='Falta conectar la base de datos (ver LEEME). Mientras, podés probarla: lo que anotes queda solo en este navegador.';
  ['#enter','#gIn','#mailF','#codeF'].forEach(x=>show(x,false));show('#demo',true);return}
 show('#demo',false);
 if(!authReady){$('#loginMsg').textContent='Abriendo…';['#enter','#gIn','#mailF','#codeF'].forEach(x=>show(x,false));return}
 if(u){$('#loginMsg').textContent='Hola'+(meName?', '+meName:'')+'. Tu agenda es privada y se sincroniza en todos tus dispositivos.';
  $('#enter').disabled=false;$('#enter').textContent='Abrir mi agenda';show('#enter',true);['#gIn','#mailF','#codeF'].forEach(x=>show(x,false));return}
 show('#enter',false);show('#gIn',!!CFG.google);
 if(codeMail){$('#loginMsg').textContent=codeLimited?'Si te llegó un código a '+codeMail+', escribilo acá. Si no llegó, se puede pedir otro en una hora.':'Te mandé un código a '+codeMail+'. Escribilo acá.';show('#mailF',false);show('#codeF',true,'grid')}
 else{$('#loginMsg').textContent=(conCopia()?'Se cerró tu sesión. Entrá de nuevo con tu mail'+(CFG.google?' o con Google':'')+': lo que tenías sigue guardado.':'Entrá con tu mail'+(CFG.google?' o con Google':'')+'. Lo que anotes queda guardado solo para vos.');show('#mailF',true,'grid');show('#codeF',false)}}
let codeT=null,codeLimited=false;
function codeWait(s){const b=$('#mailF button');const end=Date.now()+s*1000;clearInterval(codeT);
 const tick=()=>{const r=Math.ceil((end-Date.now())/1000);if(r<=0){clearInterval(codeT);b.disabled=false;b.textContent='Mandarme un código';return}
  b.disabled=true;b.textContent=r>90?'Probá de nuevo en '+Math.ceil(r/60)+' min':'Probá de nuevo en '+r+' s'};tick();codeT=setInterval(tick,1000)}
async function sendCode(m){m=(m||'').trim().toLowerCase();if(!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(m)){toast('Revisá el mail');return}
 const b=$('#mailF button');b.disabled=true;
 try{const {error}=await sb.auth.signInWithOtp({email:m,options:{shouldCreateUser:true}});
  if(error){const msg=String(error.message||''),sec=+((msg.match(/(\d+)\s*seconds?/)||[])[1]||0);
   if(sec){codeWait(sec);toast('Ya te mandé un código hace poco. Esperá '+sec+' segundos y pedilo de nuevo.')}
   else if(error.status===429||/rate|limit/i.test(msg+(error.code||''))){codeWait(3600);codeMail=m;codeLimited=true;loginUI();toast('Se pidieron muchos códigos en la última hora. Si ya te llegó uno, escribilo acá.')}
   else toast('No pude mandar el código. Probá de nuevo.');return}
  codeMail=m;codeLimited=false;loginUI();setTimeout(()=>{const i=$('#codeF input');if(i)i.focus()},50)}
 catch(e){toast('Sin conexión: no pude mandar el código.')}finally{if(!codeT||b.textContent==='Mandarme un código')b.disabled=false}}
async function checkCode(c){c=(c||'').replace(/\s/g,'');if(!c)return;const b=$('#codeF button');b.disabled=true;
 try{const {error}=await sb.auth.verifyOtp({email:codeMail,token:c,type:'email'});
  if(error)toast('Ese código no anda o se venció. Pedí uno nuevo.');else{codeMail='';$('#codeF input').value=''}}
 catch(e){toast('Sin conexión: no pude revisar el código.')}finally{b.disabled=false}}
async function signInGoogle(){try{const {error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:appUrl(),queryParams:{prompt:'select_account'}}});if(error)toast('No pude abrir el ingreso con Google.')}catch(e){toast('No pude abrir el ingreso con Google.')}}
function storeErr(e,first){toast(first?'No pude traer tus datos. Revisá la conexión.':(e&&/quota|exceed|too large|413/i.test((e.message||'')+(e.code||''))?'Se llenó el espacio: borrá algunos registros viejos.':'No se pudo guardar un cambio. Probá de nuevo.'))}
function onSession(ev,s){authReady=true;
 if(!s&&ev!=='SIGNED_OUT')s=sesionVieja();          // no se pudo renovar ahora, pero la sesión sigue: se abre con lo guardado
 if(!s&&mode==='db'){if(conCopia(uid)){cuentaAviso('salio');return}location.reload();return}
 session=s||null;
 if(s&&s.user){const u=s.user;
  let pend=null;try{pend=JSON.parse(localStorage.getItem('agenda-cal-pend')||'null')}catch(e){}
  if(pend&&ev==='SIGNED_IN'){localStorage.removeItem('agenda-cal-pend');
   if(pend.u!==u.id){toast('Elegiste otra cuenta de Google. Entrá de nuevo con la tuya.');sb.auth.signOut();return}
   if(s.provider_token){uid=u.id;calTokSet(s.provider_token);calResume=pend.ev||'';if(!calResume)toast('Listo, Google Calendar conectado.')}}
  if(mode==='db'&&uid!==u.id){location.reload();return}
  if(mode==='db'){const mal=cuentaMal;if(mal==='salio')cuentaAviso('');if(mal||ev==='TOKEN_REFRESHED')db.vuelve()}
  if(mode!=='db'){uid=u.id;email=(u.email||'').toLowerCase();const md=u.user_metadata||{};meName=(md.full_name||md.name||'').split(' ')[0];
   mode='db';db=AgendaStore(sb,uid,storeErr,(ok,hay)=>cuentaAviso(ok?'':'espera',hay));base=db.collection('usuarios').doc(uid);subscribe();avSube();vapidLoad();pushCheck(true);
   if(pend&&ev==='SIGNED_IN')open('db')}
  if(calResume){const id=calResume;let n=0;const tryIt=()=>{if(S.eventos.some(x=>x.id===id)){calResume='';calSend(id)}else if(++n<20)setTimeout(tryIt,500);else calResume=''};setTimeout(tryIt,300)}}
 loginUI();renderAll()}
function boot(){
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
 if(!supaOk()){loginUI();renderAll();return}
 sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'},global:{fetch:AgendaStore.fetchConCuenta(CFG.supabaseKey)}});
 const slow=setTimeout(()=>{if(!authReady)$('#loginMsg').textContent='Está tardando en abrir. Revisá tu conexión.'},10000);
 sb.auth.onAuthStateChange((ev,s)=>{clearTimeout(slow);setTimeout(()=>onSession(ev,s),0)});
 loginUI();renderAll();
}
function open(m){if(m==='local'&&mode!=='db'){mode='local';Object.assign(S,lload());['objetivos','habitos','marcas','marcasPend','plan','dias','avisos','contenido'].forEach(c=>{if(!Array.isArray(S[c]))S[c]=[]});floadLocal();banner('Modo prueba: lo que anotes queda solo en este navegador.')}
 opened=true;$('#cover').classList.add('hide');route();renderAll();atajoAbrir()}
$('#enter').addEventListener('click',()=>{if(session&&session.user)open('db')});
$('#gIn').addEventListener('click',()=>{if(sb)signInGoogle()});
$('#mailF').addEventListener('submit',e=>{e.preventDefault();if(sb)sendCode(e.target.elements.mail.value)});
$('#codeF').addEventListener('submit',e=>{e.preventDefault();if(sb)checkCode(e.target.elements.code.value)});
$('#otroMail').addEventListener('click',()=>{codeMail='';loginUI()});
$('#demo').addEventListener('click',()=>open('local'));
$('#cuentaIr').addEventListener('click',()=>location.reload());

/* ---------- avisos (notificaciones push) ---------- */
// La app guarda en cada tarea o evento el momento del aviso (aviso: milisegundos).
// Una función de Supabase (agenda-avisos) revisa cada minuto qué avisos tocan y los manda a los dispositivos activados.
// La misma función da la clave pública para activar los avisos: si todavía no existe, la app no muestra los campos de aviso.
const VKEY='agenda-vapid';let vapidKey='';try{vapidKey=localStorage.getItem(VKEY)||''}catch(e){}
let vapidChecked=false;
const avisosOk=()=>!!vapidKey&&mode==='db';
async function vapidLoad(){if(!CFG.supabaseUrl)return;
 try{const r=await fetch(CFG.supabaseUrl.replace(/\/$/,'')+'/functions/v1/agenda-avisos',{cache:'no-store'});
  if(r.ok){const j=await r.json();if(j&&typeof j.publica==='string'&&/^[A-Za-z0-9_-]{80,100}$/.test(j.publica)){vapidKey=j.publica;try{localStorage.setItem(VKEY,vapidKey)}catch(e){}}}
  else if(r.status===404){vapidKey='';try{localStorage.removeItem(VKEY)}catch(e){}}}catch(e){}
 vapidChecked=true;renderAll()}
const isIOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const standalone=()=>(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
const pushApi=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
let pushSub=null,pushChecked=false,pushBusy=false;
const hhmm=ms=>{const d=new Date(ms);return pad(d.getHours())+':'+pad(d.getMinutes())};
// Tarea: la hora elegida el día de la tarea. Sin día: la próxima vez que llegue esa hora (hoy o mañana).
function avisoTarea(fecha,hora){if(!hora)return null;const [h,m]=hora.split(':').map(Number);
 if(fecha){const d=parse(fecha);d.setHours(h,m,0,0);return d.getTime()}
 const d=new Date();d.setHours(h,m,0,0);if(d.getTime()<=Date.now())d.setDate(d.getDate()+1);return d.getTime()}
// Evento: minutos antes de la hora de inicio. Sin hora de inicio, se toma las 9.
function avisoEvento(fecha,desde,antes){if(antes===''||antes==null)return null;const [h,m]=(desde||'09:00').split(':').map(Number);
 const d=parse(fecha);d.setHours(h,m,0,0);return d.getTime()-(+antes)*60000}
function avisoGuardado(){if(!pushSub)toast(isIOS&&!standalone()?'Anotado. El aviso te llega en el celular si activás los avisos desde la app instalada.':'Anotado. Para que te llegue el aviso, activalo en Ajustes.');else toast('Anotado. Te aviso a esa hora.')}
function b64u(s){const p='='.repeat((4-s.length%4)%4);const r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(r,c=>c.charCodeAt(0))}
function dispNombre(){const u=navigator.userAgent;return /iPad/.test(u)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)?'iPad':/iPhone/.test(u)?'iPhone':/Android/.test(u)?'Android':/Mac/.test(u)?'Mac':/Windows/.test(u)?'Windows':'Otro'}
async function pushGuardar(s){const j=s.toJSON();let zona='';try{zona=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
 const {error}=await sb.from('agenda_push').upsert({endpoint:j.endpoint,user_id:uid,p256dh:j.keys.p256dh,auth:j.keys.auth,dispositivo:dispNombre(),zona},{onConflict:'endpoint'});
 if(error)throw error}
async function pushCheck(guardar){if(!pushApi()){pushChecked=true;renderAvisos();return}
 try{const r=await navigator.serviceWorker.getRegistration();pushSub=r?await r.pushManager.getSubscription():null}catch(e){pushSub=null}
 pushChecked=true;renderAvisos();
 if(guardar&&pushSub&&mode==='db'&&Notification.permission==='granted'){try{await pushGuardar(pushSub)}catch(e){}}}
async function avOn(){if(pushBusy)return;pushBusy=true;renderAvisos();
 try{const p=await Notification.requestPermission();
  if(p!=='granted'){toast(p==='denied'?'Bloqueaste los avisos. Se activan desde la configuración del dispositivo.':'Sin permiso no puedo mandarte avisos.');return}
  const r=await navigator.serviceWorker.ready;const key=b64u(vapidKey);let s=await r.pushManager.getSubscription();
  try{if(!s)s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key})}
  catch(e){if(s)await s.unsubscribe();s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key})}
  try{await pushGuardar(s)}catch(e){toast(/agenda_push|relation|schema cache|404/i.test((e&&e.message)||'')?'Los avisos todavía no están conectados.':'No pude guardar este dispositivo. Probá de nuevo.');return}
  pushSub=s;toast('Listo: los avisos llegan a este dispositivo.')}
 catch(e){toast('No pude activar los avisos en este dispositivo.')}
 finally{pushBusy=false;renderAvisos()}}
async function avOff(quiet){const s=pushSub;if(!s)return;
 try{if(sb&&uid)await sb.from('agenda_push').delete().eq('endpoint',s.endpoint)}catch(e){}
 try{await s.unsubscribe()}catch(e){}
 pushSub=null;renderAvisos();if(!quiet)toast('Avisos desactivados en este dispositivo.')}
async function avTest(){if(!pushSub)return;await add('avisoPrueba',{id:'prueba',texto:'Aviso de prueba',aviso:Date.now()+60000});
 toast('En uno o dos minutos te llega un aviso de prueba. Podés cerrar la app.')}
function renderAvisos(){const box=$('#avBox');if(!box)return;
 document.documentElement.classList.toggle('avisos',avisosOk());
 box.hidden=mode!=='db';if(box.hidden)return;
 let txt='',on=false,test=false,off=false;
 if(!vapidKey)txt=vapidChecked?'Los avisos todavía no están conectados: cuando lo estén, vas a poder activarlos acá.':'Revisando…';
 else if(!pushApi())txt=isIOS&&!standalone()?'En el iPhone y el iPad los avisos funcionan cuando abrís la agenda desde su ícono en la pantalla de inicio. Abrila desde ahí y activalos.':'Este navegador no puede recibir avisos.';
 else if(!pushChecked)txt='Revisando…';
 else if(pushSub&&Notification.permission==='granted'){txt='Los avisos están activos en este dispositivo. Te llegan aunque la app esté cerrada.';test=true;off=true}
 else if(Notification.permission==='denied')txt='Los avisos están bloqueados para esta app. Se activan desde la configuración del dispositivo, en Notificaciones.';
 else{txt='Te llegan la pregunta por los gastos y los avisos de tus tareas y eventos aunque la app esté cerrada.'+(isIOS&&!standalone()?' En el iPhone y el iPad, activalos desde la app instalada en la pantalla de inicio.':'');on=!(isIOS&&!standalone())}
 $('#avTxt').textContent=txt;$('#avOn').hidden=!on;$('#avOn').disabled=pushBusy;$('#avOn').textContent=pushBusy?'Activando…':'Activar avisos';$('#avTest').hidden=!test;$('#avOff').hidden=!off;renderRecordar()}

/* ---------- avisos que insisten ----------
   Todo lo agendado con día y hora avisa antes y se repite hasta que se toca "Listo, no recordar más".
   Los horarios los calcula Supabase (agenda_avisos_tocan); acá se repite la misma cuenta para mostrarlos.
   - Ajuste: perfil.avisos = {antes, cada} en minutos. cada 0 = una sola vez.
   - insistir:false en una tarea o evento lo apaga para esa cosa.
   - "Listo" queda en la colección avisos, id '<colección>.<id>', {listo:'AAAA-MM-DDTHH:MM'}: si cambia el día o la hora, vuelve a avisar. */
const avNum=(v,d)=>/^\d{1,3}$/.test(String(v??''))?+v:d;
const avCfg=()=>{const a=S.perfil.avisos||{},c=avNum(a.cada,15);return{antes:avNum(a.antes,60),cada:c?Math.max(5,c):0}};
const avIni=(c,x)=>{const h=String((c==='eventos'?x.desde:x.hora)||'');return /^\d{4}-\d{2}-\d{2}$/.test(x.fecha||'')&&/^\d{2}:\d{2}/.test(h)?x.fecha+'T'+h.slice(0,5):''};
const avMs=h=>{const d=parse(h.slice(0,10));d.setHours(+h.slice(11,13),+h.slice(14,16),0,0);return d.getTime()};
const avDeNoche=t=>{const h=new Date(t).getHours();return h<8||h>22};
function avPasos(ms){const {antes,cada}=avCfg(),p=[ms-antes*6e4];if(cada){for(let t=p[0]+cada*6e4;t<ms;t+=cada*6e4)p.push(t);if(antes)p.push(ms)}
 return p.filter(t=>t>=ms-36e5||!avDeNoche(t)||avDeNoche(ms))}
const avYa=new Map();   // lo que se tocó recién, mientras llega a la base
const avCallado=(c,i,h)=>{const k=c+'.'+i;const v=S.avisos.find(v=>v.id===k);if(v&&v.listo===avYa.get(k))avYa.delete(k);return avYa.has(k)?avYa.get(k)===h:!!v&&v.listo===h};
// null si no hay nada que avisar; si no, {ms, callado, sig: el próximo aviso, ahora: ya empezó a avisar}
function avEst(c,x){if(!avisosOk()||x.hecha)return null;const h=avIni(c,x);if(!h)return null;const ms=avMs(h),n=Date.now();if(ms<=n)return null;
 const no=x.insistir===false,l=(no?[]:avPasos(ms)).concat(x.aviso?[+x.aviso]:[]).sort((a,b)=>a-b),sig=l.find(t=>t>n)||0;
 return{h,ms,sig,callado:avCallado(c,x.id,h)||(no&&!sig),ahora:!no&&l.length>0&&l[0]<=n&&!!sig}}
const avActivos=()=>avisosOk()?[['eventos',S.eventos],['tareas',S.tareas]].flatMap(([c,l])=>l.map(x=>({c,x,e:avEst(c,x)}))).filter(o=>o.e&&o.e.ahora&&!o.e.callado).sort((a,b)=>a.e.ms-b.e.ms):[];
const avFalta=ms=>{const m=Math.max(0,Math.round((ms-Date.now())/6e4)),h=Math.floor(m/60),r=m%60;return m<1?'Es ahora':m===1?'Falta 1 minuto':m<60?'Faltan '+m+' minutos':(h===1?'Falta 1 hora':'Faltan '+h+' horas')+(r?' y '+r+' min':'')};
const avCuando=ms=>{const s=ymd(new Date(ms));return(s===todayS()?'':s===manana()?'mañana ':fechaCorta(s)+' ')+'a las '+hhmm(ms)};
const avB=(a,c,i,t,cl,x)=>`<button type="button" class="${cl}" data-av="${a}" data-c="${c}" data-id="${esc(i)}"${x||''}>${t}</button>`;
function avisoTag(x,c='tareas'){const e=avEst(c,x);
 if(!e){if(!x.aviso||x.hecha||!(+x.aviso>Date.now()))return'';return `<span class="tag av" title="Te aviso ${esc(avCuando(+x.aviso))}">aviso ${esc(avCuando(+x.aviso).replace('a las ',''))}</span>`}
 if(e.callado)return avB('ver',c,x.id,'sin avisos','tag av avb',' aria-label="Sin avisos. Tocá para volver a activarlos"');
 if(e.ahora)return avB('listo',c,x.id,'Listo, no recordar más','sm avl');
 return e.sig?avB('ver',c,x.id,'aviso '+esc(avCuando(e.sig).replace('a las ','')),'tag av avb',` aria-label="Te aviso ${esc(avCuando(e.sig))}. Tocá para cambiarlo"`):''}
// lo que está avisando ahora, arriba de todo en Hoy
function renderAvAhora(){const box=$('#avAhora');if(!box)return;const h=avActivos().map(({c,x,e})=>`<div class="ava"><div><b>${esc(x.titulo||x.texto)}</b><small>${avFalta(e.ms)}, es a las ${hhmm(e.ms)}</small></div>${avB('listo',c,x.id,'Listo, no recordar más','')}</div>`).join('');
 if(box._h!==h){box.innerHTML=h;box._h=h}box.hidden=!h}
let avK='';setInterval(()=>{const k=avActivos().map(o=>o.c+o.x.id+avFalta(o.e.ms)).join();if(k!==avK){avK=k;renderAll()}else renderAvDlg()},20000);

// "Listo": se guarda en la cola de siempre (no se pierde sin conexión) y, si vino de una notificación, también va directo al servidor,
// así alcanza con un toque aunque la agenda no haya terminado de abrir.
const AVPEND='agenda-listos',avFn=()=>CFG.supabaseUrl.replace(/\/$/,'')+'/functions/v1/agenda-avisos';
const avPend=()=>{try{const l=JSON.parse(localStorage.getItem(AVPEND)||'[]');return Array.isArray(l)?l:[]}catch(e){return[]}};
const avPendSet=l=>{try{l.length?localStorage.setItem(AVPEND,JSON.stringify(l)):localStorage.removeItem(AVPEND)}catch(e){}};
const avSaca=k=>avPendSet(avPend().filter(p=>p.c+'.'+p.i!==k));
let avMandando=Promise.resolve();
async function avManda(p){try{const r=await fetch(avFn(),{method:'POST',keepalive:true,headers:{'Content-Type':'text/plain'},body:JSON.stringify({listo:{c:p.c,i:p.i,h:p.h,t:p.t}})});return r.ok&&(await r.json()).listo===true}catch(e){return false}}
function avSube(){const l=avPend();if(!l.length)return;
 if(mode==='db'&&db){l.forEach(p=>add('avisos',{id:p.c+'.'+p.i,listo:p.h}));avPendSet([])}
 else avMandando=Promise.all(l.filter(p=>p.t).map(async p=>{if(await avManda(p))avSaca(p.c+'.'+p.i)}))}
function avListo(p){const k=p.c+'.'+p.i;avYa.set(k,p.h);
 if(p.t){avPendSet(avPend().filter(q=>q.c+'.'+q.i!==k).concat({c:p.c,i:p.i,h:p.h,t:p.t}));avMandando=avManda(p).then(ok=>{if(ok)avSaca(k)})}
 if(mode==='db'&&db){avSaca(k);add('avisos',{id:k,listo:p.h})}
 avCierraNotis(k);renderAll()}
async function avVolver(p){const k=p.c+'.'+p.i;avYa.delete(k);avSaca(k);S.avisos=S.avisos.filter(v=>v.id!==k);const x=S[p.c].find(y=>y.id===p.i);
 await Promise.race([avMandando,new Promise(r=>setTimeout(r,4000))]);await del('avisos',k);if(x&&x.insistir===false)await patch(p.c,p.i,{insistir:true});renderAll()}
async function avCierraNotis(k){try{const r=await navigator.serviceWorker.getRegistration();(await r.getNotifications()).forEach(n=>{if(n.data&&n.data.cosa===k)n.close()})}catch(e){}}

// La pantalla que se abre al tocar la notificación (o el aviso de una tarea o evento). Va por encima de la entrada: no espera a que carguen los datos.
const avDlg=$('#avDlg');let avP=null;
function avVer(p){avP={...p};renderAvDlg();dlgOpen(avDlg)}
function renderAvDlg(){if(!avP)return;const p=avP,x=S[p.c].find(y=>y.id===p.i);
 if(x){const h=avIni(p.c,x);if(h&&h!==p.h){p.h=h;delete p.t}p.n=x.titulo||x.texto}
 const fue=datosListos&&!x,ms=p.h?avMs(p.h):0,paso=ms<=Date.now(),e=x&&avEst(p.c,x),call=avCallado(p.c,p.i,p.h)||!!(e&&e.callado),hecha=!!(x&&x.hecha);
 const prox=(x&&e?e.sig:avPasos(ms).find(t=>t>Date.now()))||0,act=!fue&&!paso&&!call&&!hecha;
 $('#avT').textContent=p.n||'Tu recordatorio de las '+p.h.slice(11);
 $('#avCuando').textContent=fue?'Ya no está en tu agenda':cap1(avCuando(ms))+(paso?'':'. '+avFalta(ms));
 $('#avNota').textContent=fue?'No te lo recuerdo más.':hecha?'Ya está hecha, así que no te la recuerdo.':paso?'Ya no quedan avisos de esto.':call?'Listo, no te lo recuerdo más.':prox?'El próximo aviso es '+avCuando(prox)+'.':'Ya no quedan avisos de esto.';
 $('#avSi').hidden=!act;$('#avOtra').hidden=!(call&&!paso&&!fue&&!hecha&&mode==='db');$('#avX').textContent=act?'Seguí recordándomelo':'Cerrar'}
const avCerrar=()=>{avP=null;dlgClose(avDlg)};avDlg.addEventListener('close',()=>{avP=null});avDlg.addEventListener('click',ev=>{if(ev.target===avDlg)avCerrar()});
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-av]');if(!b)return;const a=b.dataset.av,c=b.dataset.c,i=b.dataset.id;
 if(a==='cerrar'){avCerrar();return}
 if(a==='si'){if(avP){avListo(avP);renderAvDlg();toast('Listo, no te lo recuerdo más')}return}
 if(a==='otra'){if(avP){const p=avP;avVolver(p).then(renderAvDlg);avCerrar();toast('Te lo vuelvo a recordar')}return}
 const x=S[c].find(y=>y.id===i);if(!x)return;const p={c,i,h:avIni(c,x)};
 if(a==='listo'){avListo(p);toast('Listo, no te lo recuerdo más')}else avVer(p)});
const avBien=q=>q&&(q.c==='eventos'||q.c==='tareas')&&typeof q.i==='string'&&q.i&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(q.h||'')?{c:q.c,i:q.i,h:q.h,t:/^[\w-]{32}$/.test(q.t||'')?q.t:'',n:typeof q.n==='string'?q.n.slice(0,120):''}:null;
// Por si el iPhone abre la agenda sin la dirección del aviso: sw.js deja anotado qué se tocó.
async function avToque(){try{const r=await caches.match('toque-aviso');if(!r)return;const q=await r.json();for(const k of await caches.keys())await (await caches.open(k)).delete('toque-aviso');
  const p=avBien(q);if(!p||!(Date.now()-q.cuando<3e5))return;if(avP&&avP.i===p.i){avP.n=avP.n||p.n;renderAvDlg()}else avVer(p)}catch(e){}}
// Se llama al final de todo, cuando ya está cargado lo que usa la pantalla.
function avArranca(){
try{const q=new URLSearchParams(location.search);if(q.get('listo')!==null){const p=avBien({c:q.get('listo'),i:q.get('i'),h:q.get('h'),t:q.get('t')});history.replaceState(null,'',location.pathname+(location.hash||'#hoy'));if(p)avVer(p)}}catch(e){}
if('serviceWorker' in navigator&&navigator.serviceWorker.addEventListener)navigator.serviceWorker.addEventListener('message',ev=>{const p=ev.data&&ev.data.agenda==='aviso'&&avBien(ev.data.toque);if(!p)return;if(ev.ports&&ev.ports[0])ev.ports[0].postMessage('ok');avVer(p);avToque()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){avToque();avSube();renderAll()}});window.addEventListener('online',avSube);
avToque();avSube()}

// Al agendar: qué decir de los avisos
function avTexto(c,o){const h=avIni(c,o);if(!avisosOk()||!h||o.insistir===false)return'';const s=avPasos(avMs(h)).find(t=>t>Date.now());return s?' Te aviso '+avCuando(s)+(avCfg().cada&&s<avMs(h)?' y cada '+avCfg().cada+' minutos.':'.'):''}
// Ajustes
function renderAvCfg(){const f=document.querySelector('[data-form=avcfg]');if(!f)return;f.closest('.aj').hidden=mode!=='db';const a=avCfg();
 ['antes','cada'].forEach(k=>{const s=f.elements[k];if(document.activeElement===s)return;if(![...s.options].some(o=>+o.value===a[k]))s.add(new Option(a[k]+' minutos',a[k]));s.value=String(a[k])})}
document.addEventListener('change',ev=>{const f=ev.target.form;if(!f||f.dataset.form!=='avcfg')return;if(!datosListos){toast('Estoy trayendo tus datos. Probá en un momento');renderAvCfg();return}
 setPerfil({...S.perfil,avisos:{antes:+f.elements.antes.value,cada:+f.elements.cada.value}});toast('Guardado')});

/* ---------- carga rápida ---------- */
let qD='hoy';
const qDlg=$('#qDlg');
function dlgOpen(d){if(!d.open){try{d.showModal()}catch(e){d.setAttribute('open','')}}}
function dlgClose(d){if(typeof d.close==='function'&&d.open)d.close();else d.removeAttribute('open')}
function qOpen(objId){if(!qDlg)return;const f=qDlg.querySelector('form');f.reset();if(f.elements.qCat)delete f.elements.qCat.dataset.mano;qD='hoy';qSeg();if(typeof qKind==='function')qKind('tarea');
 const act=objActivos();$('#qObj').innerHTML=objOptions(objId||'');$('#qObj').value=objId||'';$('#qObjL').hidden=!act.length;
 dlgOpen(qDlg);$('#qTexto').focus()}
function qSeg(){$$('#qDia button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===qD))}
$('#qDia').addEventListener('click',ev=>{const b=ev.target.closest('button');if(b){qD=b.dataset.d;qSeg()}});
function qClose(){dlgClose(qDlg)}
qDlg.addEventListener('click',ev=>{if(ev.target===qDlg)qClose()});

/* ---------- objetivos, hábitos y foco del día ---------- */
// Objetivos (colección objetivos): {texto, area, porque, foco, hecho}. Hasta 3 en foco a la vez.
// Hábitos (colección habitos): {nombre, meta (veces por semana), obj, hechos:{'AAAA-MM-DD':true}}.
// Una tarea se une a un objetivo con obj (id) y se marca como foco de hoy con foco ('AAAA-MM-DD').
// Todo vive en la misma tabla de siempre (docs), así que no hace falta tocar nada en Supabase.
const AREAS=['Trabajo','Mi negocio','Marca personal','Proyectos','Bienestar','Vínculos','Personal'];
const MAXFOCO=3;
const objById=id=>id?S.objetivos.find(o=>o.id===id):null;
const objActivos=()=>S.objetivos.filter(o=>!o.hecho).sort((a,b)=>(!!b.foco-!!a.foco)||((a.creado||0)-(b.creado||0)));
const enFoco=()=>S.objetivos.filter(o=>o.foco&&!o.hecho);
const corto=(t,n)=>{t=String(t||'');n=n||22;return t.length>n?t.slice(0,n-1).trimEnd()+'…':t};
function objOptions(sel){const list=objActivos();const cur=objById(sel);if(cur&&cur.hecho)list.push(cur);
 return '<option value="">Ninguno</option>'+list.map(o=>`<option value="${esc(o.id)}"${o.id===sel?' selected':''}>${esc(corto(o.texto,40))}</option>`).join('')}
const semDias=d=>{const m=monday(d||new Date());return [...Array(7)].map((_,i)=>{const x=new Date(m);x.setDate(m.getDate()+i);return ymd(x)})};
const habCuenta=(h,dias)=>dias.filter(s=>h.hechos&&h.hechos[s]).length;
function objProg(o){const ts=S.tareas.filter(t=>t.obj===o.id);const hab=S.habitos.filter(h=>h.obj===o.id);return{h:ts.filter(t=>t.hecha).length,n:ts.length,hab:hab.length}}
const focoHoy=()=>S.tareas.filter(t=>t.foco===todayS()&&!t.hecha);
function habToggle(id,d){const h=S.habitos.find(x=>x.id===id);if(!h||d>todayS())return;const hechos={...(h.hechos||{})};
 if(hechos[d])delete hechos[d];else hechos[d]=true;
 const lim=new Date();lim.setDate(lim.getDate()-400);const ls=ymd(lim);Object.keys(hechos).forEach(k=>{if(k<ls)delete hechos[k]});
 patch('habitos',id,{hechos});if(hechos[d]&&d===todayS()){const n=habCuenta({hechos},semDias());if(n===+h.meta)toast('¡Cumpliste “'+corto(h.nombre,30)+'” esta semana!')}}
function tFocoToggle(id){const t=S.tareas.find(x=>x.id===id);if(!t)return;const hoy=todayS();
 if(t.foco===hoy){patch('tareas',id,{foco:''});return}
 if(focoHoy().length>=MAXFOCO){toast('Ya tenés tres en foco hoy. Sacale la estrella a una.');return}
 const p={foco:hoy};if(t.fecha&&t.fecha>hoy)p.fecha=hoy;patch('tareas',id,p);toast('Al foco de hoy')}

// Cambiar una tarea: texto, día, objetivo. Sirve también para mover tareas atrasadas.
const tDlg=$('#tDlg');let tId=null;
const manana=()=>{const d=new Date();d.setDate(d.getDate()+1);return ymd(d)};
const proxLunes=()=>{const d=monday(new Date());d.setDate(d.getDate()+7);return ymd(d)};
const tDiaVal=k=>k==='hoy'?todayS():k==='manana'?manana():k==='lunes'?proxLunes():'';
function tSeg(){const v=$('#tFecha').value;$$('#tDia button').forEach(b=>b.setAttribute('aria-pressed',tDiaVal(b.dataset.d)===v))}
function tEdit(id){const t=S.tareas.find(x=>x.id===id);if(!t||!tDlg)return;tId=id;const f=tDlg.querySelector('form');
 f.elements.texto.value=t.texto||'';f.elements.fecha.value=t.fecha||'';f.elements.hora.value=t.hora||'';$('#tObj').innerHTML=objOptions(t.obj||'');$('#tObj').value=t.obj||'';
 $('#tNota').textContent=!t.fecha&&t.semana?'Es una prioridad de la semana. Si le ponés un día, pasa a ese día.':'';
 tSeg();dlgOpen(tDlg)}
$('#tDia').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;$('#tFecha').value=tDiaVal(b.dataset.d);tSeg()});
$('#tFecha').addEventListener('input',tSeg);
tDlg.addEventListener('click',ev=>{if(ev.target===tDlg)dlgClose(tDlg)});
async function tGuardar(v){const t=S.tareas.find(x=>x.id===tId);dlgClose(tDlg);if(!t)return;
 const texto=(v.texto||'').trim();if(!texto)return;const fecha=v.fecha||'';const p={texto,fecha,obj:v.obj||'',hora:fecha?v.hora||'':''};let aviso='';
 if(fecha)p.semana='';
 if(t.foco&&fecha!==todayS())p.foco='';
 if(fecha!==(t.fecha||'')&&t.aviso&&fecha&&!t.hecha){const o=new Date(+t.aviso),n=parse(fecha);n.setHours(o.getHours(),o.getMinutes(),0,0);
  if(n.getTime()>Date.now()){p.aviso=n.getTime();aviso=' El aviso pasó al '+n.getDate()+'/'+(n.getMonth()+1)+' a las '+hhmm(p.aviso)+'.'}else{p.aviso=null;aviso=' Saqué el aviso porque esa hora ya pasó.'}}
 await patch('tareas',t.id,p);
 toast((fecha&&fecha!==(t.fecha||'')?(fecha===todayS()?'Pasada a hoy.':'Pasada al '+fechaCorta(fecha)+'.'):'Guardado.')+aviso)}
const atrasadas=()=>{const hoy=todayS(),lun=ymd(monday(new Date()));return S.tareas.filter(x=>!x.hecha&&((x.fecha&&x.fecha<hoy)||(!x.fecha&&x.semana&&x.semana<lun)))};
function pasarAtrasadas(){const hoy=todayS();const ts=atrasadas();
 if(!ts.length){toast('No hay tareas atrasadas');return}
 ts.forEach(x=>patch('tareas',x.id,{fecha:hoy,semana:''}));toast(ts.length===1?'Pasé 1 tarea a hoy':'Pasé '+ts.length+' tareas a hoy')}

/* ---------- marcas: una ficha por marca con su estado y lo pendiente, que se minimiza y se expande ---------- */
const MK_ST=[['aten','Necesita algo'],['onb','Arrancando'],['ok','Al día'],['pausa','En pausa']];
const MK_RANK={aten:0,onb:1,ok:2,pausa:3};
const MK_DD=['dom','lun','mar','mié','jue','vie','sáb'];
const MK_LKEY='mi-agenda-marcas-abiertas';
let mkExp=null,mkNueva=false;
const mkLoadExp=()=>{try{const v=JSON.parse(localStorage.getItem(MK_LKEY)||'null');return v&&typeof v==='object'?v:null}catch(e){return null}};
const mkSaveExp=()=>{try{localStorage.setItem(MK_LKEY,JSON.stringify(mkExp||{}))}catch(e){}};
const mkSt=k=>(MK_ST.find(s=>s[0]===k)||MK_ST[1])[1];
const mkItems=k=>S.marcasPend.filter(i=>i.marca===k);
const mkOpen=k=>mkItems(k).filter(i=>!i.hecha);
const mkLate=i=>!i.hecha&&!i.espera&&i.fecha&&i.fecha<todayS();
const mkByF=(a,b)=>(a.fecha||'9999').localeCompare(b.fecha||'9999')||(a.creado||0)-(b.creado||0);
const mkNext=k=>mkOpen(k).filter(i=>!i.espera).sort(mkByF)[0]||mkOpen(k).sort(mkByF)[0];
function mkWhen(i){if(!i.fecha)return '';const d=parse(i.fecha),t0=parse(todayS()),n=Math.round((d-t0)/864e5);
 const t=n===0?'hoy':n===1?'mañana':n===-1?'ayer':n<0?'hace '+(-n)+' días':n<7?MK_DD[d.getDay()]+' '+d.getDate():d.getDate()+'/'+(d.getMonth()+1);
 return `<span class="mk-when${n<0&&!i.espera&&!i.hecha?' late':n===0&&!i.hecha?' today':''}">${t}</span>`}
const mkWait=i=>i.espera&&!i.hecha?'<span class="mk-wait">espera al cliente</span>':'';
// la fecha de un pendiente: se toca para ponerla, cambiarla o sacarla
const mkFe=i=>i.hecha?mkWhen(i):`<button type="button" class="mk-fe" data-mped="${esc(i.id)}" data-foco="fecha" aria-label="${i.fecha?'Cambiar la fecha de':'Poner fecha a'}: ${esc(i.texto)}">${mkWhen(i)||'+ Fecha'}</button>`;
// un pendiente con fecha, visto desde Agenda y Journal: es el mismo registro de la marca, no una copia
const mkDe=i=>S.marcas.find(b=>b.id===i.marca);
const mkDia=(i,hoy)=>`<li class="mp${i.hecha?' done':''}"><input type="checkbox" class="chk" data-mkt="${esc(i.id)}" ${i.hecha?'checked':''} aria-label="Hecho: ${esc(i.texto)}"><button type="button" class="grow tlink" data-mped="${esc(i.id)}" title="${esc(i.texto)}" aria-label="Cambiar: ${esc(i.texto)}, de ${esc(mkDe(i).nombre)}"><span>${esc(i.texto)}</span><small>${esc(mkDe(i).nombre)}</small>${i.espera&&!i.hecha?'<small class="esp">espera al cliente</small>':''}${hoy&&i.fecha!==todayS()?`<small class="fe">${esc(fechaCorta(i.fecha))}</small>`:''}</button></li>`;
// lo que toca hoy: lo de hoy y lo que quedó sin hacer de días anteriores, como las tareas
const mkHoy=()=>S.marcasPend.filter(i=>!i.hecha&&i.fecha&&i.fecha<=todayS()&&mkDe(i)).sort(mkByF);
let mpId=null;
function mpSeg(){const v=$('#mpFecha').value;$$('#mpDia button').forEach(b=>b.setAttribute('aria-pressed',tDiaVal(b.dataset.d)===v))}
function mpEdit(id,foco){const i=S.marcasPend.find(x=>x.id===id),b=i&&mkDe(i);if(!b)return;mpId=id;const f=$('#mpForm');
 $('#mpT').textContent=b.nombre;f.elements.texto.value=i.texto||'';f.elements.fecha.value=i.fecha||'';f.elements.espera.checked=!!i.espera;mpSeg();dlgOpen($('#mpDlg'));if(foco)$('#mpFecha').focus()}
const mkVes=f=>'Lo ves en Agenda y Journal, el '+fechaCorta(f);
$('#mpDia').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;$('#mpFecha').value=tDiaVal(b.dataset.d);mpSeg()});
$('#mpFecha').addEventListener('input',mpSeg);
$('#mpDlg').addEventListener('click',ev=>{const D=$('#mpDlg');if(ev.target===D||ev.target.closest('[data-px]'))dlgClose(D);else if(ev.target.closest('[data-pmarca]')){const i=S.marcasPend.find(x=>x.id===mpId);dlgClose(D);if(i)verMarca(i.marca)}});
$('#mpForm').addEventListener('submit',async ev=>{ev.preventDefault();ev.stopPropagation();const f=ev.target,i=S.marcasPend.find(x=>x.id===mpId),texto=f.elements.texto.value.trim(),fecha=f.elements.fecha.value||'';if(!texto){f.elements.texto.focus();return}
 dlgClose($('#mpDlg'));if(!i)return;const va=fecha&&fecha!==i.fecha,saca=!fecha&&i.fecha;await patch('marcasPend',i.id,{texto,fecha,espera:f.elements.espera.checked});toast(va?mkVes(fecha):saca?'Le saqué la fecha':'Guardado')});
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-mped]');if(b){ev.stopImmediatePropagation();mpEdit(b.dataset.mped,b.dataset.foco)}});
function mkLi(i){return `<li class="${i.hecha?'done':''}"><input type="checkbox" class="chk" data-mkt="${esc(i.id)}" ${i.hecha?'checked':''} aria-label="Hecho: ${esc(i.texto)}"><span class="mk-g"><button type="button" class="tlink mk-tx" data-mped="${esc(i.id)}" aria-label="Cambiar: ${esc(i.texto)}">${esc(i.texto)}</button><small>${mkFe(i)}${mkWait(i)}</small></span><button type="button" class="x" data-mkdel="${esc(i.id)}" aria-label="Borrar ${esc(i.texto)}">✕</button></li>`}
function renderMarcas(){const box=$('#mkBody');if(!box)return;const mkV=mkVi();
 if(!Array.isArray(S.marcas))S.marcas=[];if(!Array.isArray(S.marcasPend))S.marcasPend=[];
 if(mkExp===null){const saved=mkLoadExp();if(saved)mkExp=saved;else if(S.marcas.length){mkExp={};S.marcas.forEach(b=>{if(mkOpen(b.id).some(mkLate))mkExp[b.id]=true})}}
 const ex=mkExp||{};
 const all=S.marcasPend.filter(i=>!i.hecha&&S.marcas.some(b=>b.id===i.marca));
 const L=all.filter(mkLate).length,H=all.filter(i=>i.fecha===todayS()&&!i.espera).length,W=all.filter(i=>i.espera).length,A=S.marcas.filter(b=>b.estado==='aten').length;
 $('#mkSum').innerHTML=S.marcas.length?`<span${L?' class="hot"':''}><b>${L}</b>${L===1?'vencido':'vencidos'}</span><span><b>${H}</b>para hoy</span><span><b>${W}</b>esperando al cliente</span><span><b>${A}</b>${A===1?'marca que necesita algo':'marcas que necesitan algo'}</span>`:'';
 $$('#mkVista button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mkv===mkV));$('#mkVista').hidden=!S.marcas.length;
 $('#mkTools').hidden=!S.marcas.length||mkV!=='lista';
 const nf=$('#mkNueva');nf.hidden=!(mkNueva||!S.marcas.length);$('#mkNo').hidden=!S.marcas.length;$('#mkAdd').hidden=!nf.hidden;
 const pag=mkPag&&S.marcas.find(b=>b.id===mkPag);if(mkPag&&!pag)mkPag=null;if(mkPeek&&!S.marcas.some(b=>b.id===mkPeek))mkPeek=null;
 const act=document.activeElement;let keep=null;
 if(act&&act.matches&&(act.matches('.mk-qadd')||act.matches('.mk-nota'))){const c=act.closest('#mkBody,#mkPeek,#mkPag'),fm=act.closest('form');if(c)keep={c:'#'+c.id,q:fm?fm.dataset.mkq:null,n:act.dataset.mknota||null,v:act.value,s:act.selectionStart}}
 const bs=mkOrden();
 $('#mkBase').hidden=!!pag;const pb=$('#mkPag');pb.hidden=!pag;const pon=(z,h)=>{if(z._h!==h||!h){z.innerHTML=h;z._h=h}};pon(pb,pag?`<button type="button" class="volver" data-ir="marcas">‹ Todas las marcas</button>`+mkHoja(pag,'pag'):'');
 const pk=$('#mkPeek'),pv=!pag&&vista==='marcas'&&mkPeek&&S.marcas.find(b=>b.id===mkPeek);const y=pk.scrollTop;pk.hidden=!pv;pon(pk,pv?`<div class="peekb"><button type="button" data-mkcierra aria-label="Cerrar la marca">${ic('izq').replace('<svg','<svg style="transform:scaleX(-1)"')}Cerrar</button><button type="button" data-mkpag="${esc(pv.id)}">Abrir como página</button></div>`+mkHoja(pv,'peek'):'');pk.scrollTop=y;
 document.documentElement.classList.toggle('peek',!!pv);
 box.innerHTML=!S.marcas.length?'<p class="empty">Todavía no sumaste marcas. Anotá la primera y después le vas cargando lo pendiente.</p>':mkV==='tabla'?mkTabla(bs):mkV==='lista'?mkLista(bs,ex):mkTablero(bs);
 renderLado();crumb();hojas();
 if(keep){const z=$(keep.c),n=z&&(keep.q?z.querySelector(`form[data-mkq="${CSS.escape(keep.q)}"] .mk-qadd`):keep.n?z.querySelector(`[data-mknota="${CSS.escape(keep.n)}"]`):null);
  if(n){n.value=keep.v;n.focus({preventScroll:true});try{n.setSelectionRange(keep.s,keep.s)}catch(e){}}}}
document.addEventListener('click',async ev=>{const b=ev.target.closest('[data-mkexp],[data-mkdel],[data-mkborrar],#mkExpAll,#mkColAll,#mkAdd,#mkNo');if(!b)return;ev.stopImmediatePropagation();
 if(b.dataset.mkexp){const k=b.dataset.mkexp;mkExp=mkExp||{};if(mkExp[k])delete mkExp[k];else mkExp[k]=true;mkSaveExp();renderMarcas()}
 else if(b.dataset.mkdel)del('marcasPend',b.dataset.mkdel);
 else if(b.dataset.mkborrar){const m=S.marcas.find(x=>x.id===b.dataset.mkborrar);if(!m)return;const n=mkItems(m.id).length;
  if(!await preguntar('¿Borro '+m.nombre+(n?' con sus '+n+' pendiente'+(n===1?'':'s')+' y sus notas':' y sus notas')+'?'))return;hoBorra('m-'+m.id);
  mkItems(m.id).forEach(i=>del('marcasPend',i.id));del('marcas',m.id);if(mkExp){delete mkExp[m.id];mkSaveExp()}toast('Marca borrada')}
 else if(b.id==='mkExpAll'){mkExp={};S.marcas.forEach(m=>mkExp[m.id]=true);mkSaveExp();renderMarcas()}
 else if(b.id==='mkColAll'){mkExp={};mkSaveExp();renderMarcas()}
 else if(b.id==='mkAdd'){mkNueva=true;renderMarcas();$('#mkNueva').elements.nombre.focus()}
 else if(b.id==='mkNo'){mkNueva=false;$('#mkNueva').reset();renderMarcas()}});
document.addEventListener('change',ev=>{const t=ev.target;if(!t.dataset)return;
 if(t.dataset.mkst){patch('marcas',t.dataset.mkst,{estado:t.value});toast('Estado: '+mkSt(t.value))}
 else if(t.dataset.mkt){const h=t.checked;patch('marcasPend',t.dataset.mkt,{hecha:h,hechaEl:h?todayS():''});if(h)toast('¡Hecho!')}
 else if(t.dataset.mknota){const m=S.marcas.find(x=>x.id===t.dataset.mknota);const v=t.value.trim();if(m&&(m.nota||'')!==v){patch('marcas',m.id,{nota:v});toast('Nota guardada')}}});
document.addEventListener('submit',async ev=>{const f=ev.target;if(f.id!=='mkNueva'&&!f.dataset.mkq)return;ev.preventDefault();ev.stopImmediatePropagation();
 if(f.id==='mkNueva'){const nombre=f.elements.nombre.value.trim();if(!nombre){f.elements.nombre.focus();return}
  const o={id:newId(),nombre,rubro:f.elements.rubro.value.trim(),estado:f.elements.estado.value||'onb',nota:'',color:COLS[S.marcas.length%COLS.length]};
  mkExp=mkExp||{};mkExp[o.id]=true;mkSaveExp();mkNueva=false;f.reset();await add('marcas',o);toast('Marca sumada')}
 else{const texto=f.elements.t.value.trim();if(!texto){f.elements.t.focus();return}
  const o={marca:f.dataset.mkq,texto,fecha:f.elements.f.value||'',espera:f.elements.w.checked,hecha:false};
  f.reset();await add('marcasPend',o);toast(o.fecha?mkVes(o.fecha):'Pendiente anotado');const n=document.querySelector(`form[data-mkq="${CSS.escape(o.marca)}"] .mk-qadd`);if(n)n.focus()}});

/* ---------- dibujos y letras pintadas: hechos para esta agenda ---------- */
const giro=(n,f,a0)=>[...Array(n)].map((_,i)=>f((a0||0)+i*360/n,i)).join('');
const P=(d,f,x)=>`<path d="${d}" fill="${f}" ${x||''}/>`;
const T=(d,c,w,x)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w||3}" stroke-linecap="round" stroke-linejoin="round" ${x||''}/>`;
const O=(x,y,rx,ry,f,e)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e||''}/>`;
const G=(t,c)=>`<g transform="${t}">${c}</g>`;
const COR='M60 104 C24 78 10 58 12 38 C14 18 42 12 60 36 C76 10 106 18 108 38 C110 58 94 80 60 104Z';
const HOJA=(c,o)=>P('M0 0 C-16 -14 -18 -40 0 -58 C18 -40 16 -14 0 0Z',c)+T('M0 -2 L0 -48 M0 -16 L-8 -26 M0 -16 L8 -26 M0 -30 L-7 -39 M0 -30 L7 -39',o,1.8);
const DIB={
sol:['Sol','dib',giro(12,(a,i)=>G(`rotate(${a} 60 60)`,i%2?P('M53 22 C52 12 62 10 60 2 C70 10 66 16 67 22Z','#ef9a2c'):P('M50 24 L60 3 L70 24Z','#f8c23c')))+O(60,60,36,36,'#fbd04f')+T('M34 46 C40 30 58 26 72 30','#fde48d',5)+T('M86 66 C82 84 66 92 52 88','#f0a93a',5)+O(43,68,6,4,'#f29a6a')+O(78,68,6,4,'#f29a6a')+T('M41 56 C44 60 50 60 53 56 M68 56 C71 60 77 60 80 56','#6b3a16',2.6)+T('M60 56 C57 62 56 66 61 67','#c9791f',2.4)+T('M52 75 C56 80 65 80 69 75','#b8412f',3)],
luna:['Luna','dib',P('M74 14 C40 14 20 40 26 68 C32 98 64 112 92 96 C64 92 50 72 54 50 C56 34 64 22 74 14Z','#f6dc8c')+T('M36 48 C32 66 40 84 56 94','#fdf0bd',4)+T('M44 56 C47 59 50 59 52 56','#6b5a24',2.4)+T('M44 72 C48 76 52 76 55 74','#b8703a',2.4)+G('translate(92 34) scale(.9)',P('M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14Z','#f3b63f'))+G('translate(84 66) scale(.5)',P('M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14Z','#f3b63f'))],
ojo:['Ojo','dib',P('M6 66 C26 34 92 32 114 64 C92 96 28 96 6 66Z','#fffdf6')+O(60,64,24,24,'#2f6fb5')+O(60,64,24,24,'none','stroke="#1d3f78" stroke-width="3"')+giro(10,a=>G(`rotate(${a} 60 64)`,T('M60 44 L60 50','#8fc1ea',2.4)))+O(60,64,11,11,'#17203a')+O(66,57,4,4,'#fff')+T('M6 66 C26 34 92 32 114 64','#1f2b4d',4)+T('M8 67 C30 96 92 96 113 65','#1f2b4d',2.6)+T('M22 46 L14 34 M38 38 L33 24 M58 34 L58 19 M78 37 L84 23 M95 45 L104 33','#1f2b4d',3.4)],
corazon:['Corazón','dib',P(COR,'#d63a3f')+T('M24 38 C26 26 40 26 48 36','#f08a80',5)+T('M96 46 C96 60 82 78 64 92','#b1272f',4)+T('M34 58 C40 70 50 80 58 86','#e2595a',3)],
corazonr:['Corazón rosa','dib',G('rotate(-8 60 60)',P(COR,'#f48fb1')+T('M24 40 C26 28 38 27 46 35','#fdd0de',5)+T('M97 44 C96 60 80 80 62 93','#e0688f',4))],
lirio:['Lirio','dib',T('M62 74 C62 92 56 104 48 114','#5e8a57',5)+G('translate(52 106) rotate(-62) scale(.62)',HOJA('#6f9b62','#48703f'))+[[-100,1],[-58,1.04],[-20,1.1],[20,1.1],[60,1.04],[102,1]].map(([a,s],i)=>G(`translate(61 68) rotate(${a}) scale(${s})`,P('M0 4 C-17 -10 -17 -36 -3 -58 C10 -38 17 -12 0 4Z',i%2?'#f07ba0':'#f79bb7')+T('M-1 -2 C-3 -18 -3 -34 -3 -46','#d4497a',2)+O(-5,-14,1.4,1.6,'#c33a6a')+O(3,-19,1.4,1.6,'#c33a6a')+O(-6,-24,1.3,1.5,'#c33a6a'))).join('')+[-30,-10,12,32].map(a=>G(`translate(61 66) rotate(${a})`,T('M0 0 C2 -12 0 -20 1 -28','#a7c27a',2)+O(1,-30,4,2,'#b8622b'))).join('')],
flor:['Flor','dib',giro(5,a=>G(`rotate(${a} 60 58)`,P('M60 58 C36 44 40 10 60 10 C80 10 84 44 60 58Z','#6fa8c9')+T('M60 46 L60 26','#4c83a6',2.4)+T('M50 24 C50 18 54 15 58 14','#a7d0e4',3)))+O(60,58,12,12,'#f4c04a')+giro(8,a=>G(`rotate(${a} 60 58)`,O(60,51,1.5,1.5,'#b9772a')))],
margarita:['Margarita','dib',giro(11,a=>G(`rotate(${a} 60 60)`,P('M60 56 C50 40 50 14 60 10 C70 14 70 40 60 56Z','#fffaf0','stroke="#e6d9bf" stroke-width="1.6"')))+O(60,60,15,15,'#f3b53c')+T('M51 57 C53 50 60 48 65 50','#fbd777',3)],
hojas:['Ramita','dib',T('M58 112 C60 80 58 50 66 12','#47694a',4)+[[59,96,-58,.62],[60,92,60,.66],[59,72,-54,.7],[61,68,56,.7],[60,48,-50,.62],[63,46,50,.6],[66,24,-24,.42],[66,26,26,.42]].map(([x,y,a,s],i)=>G(`translate(${x} ${y}) rotate(${a}) scale(${s})`,HOJA(i%3?'#5f8a63':'#7fa678','#3d6245'))).join('')],
mariposa:['Mariposa','dib',P('M58 58 C40 14 8 14 10 40 C11 58 34 66 58 62Z','#3f7fc4')+P('M62 58 C80 14 112 14 110 40 C109 58 86 66 62 62Z','#3f7fc4')+P('M58 62 C34 64 22 80 32 94 C44 104 56 84 58 66Z','#6aa6dc')+P('M62 62 C86 64 98 80 88 94 C76 104 64 84 62 66Z','#6aa6dc')+T('M50 52 C40 36 26 30 20 38 M70 52 C80 36 94 30 100 38','#1f4a80',2.6)+O(26,46,4,4,'#fff')+O(94,46,4,4,'#fff')+O(40,84,4,4,'#fff')+O(80,84,4,4,'#fff')+T('M60 42 L60 88','#22304f',6)+T('M59 42 C54 32 50 28 45 27 M61 42 C66 32 70 28 75 27','#22304f',2.2)],
estrella:['Estrella','dib',P('M60 10 L73 44 L110 46 L81 69 L91 105 L60 84 L29 105 L39 69 L10 46 L47 44Z','#f6bf45','stroke="#f6bf45" stroke-width="8" stroke-linejoin="round"')+T('M44 50 L30 51 M60 24 L53 42','#fce19a',4)+T('M85 96 L62 80','#dd9a24',4)],
brillos:['Brillos','dib',[[46,62,2.6,'#eaa92f'],[88,34,1.5,'#f3c457'],[86,88,1.2,'#eaa92f'],[24,26,1,'#f3c457']].map(([x,y,s,c])=>G(`translate(${x} ${y}) scale(${s})`,P('M0 -16 C2 -4 4 -2 14 0 C4 2 2 4 0 16 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -16Z',c))).join('')],
arcoiris:['Arcoíris','dib',T('M16 88 C16 26 104 26 104 88','#e5695f',11)+T('M27 88 C27 42 93 42 93 88','#f4b04a',11)+T('M38 88 C38 57 82 57 82 88','#8bb77c',11)+T('M49 88 C49 71 71 71 71 88','#5f9fd0',11)+[[24,90],[96,90]].map(([x,y])=>O(x-9,y,10,9,'#fff')+O(x+8,y,11,9,'#fff')+O(x,y-6,11,10,'#fff')+T(`M${x-16} ${y+6} L${x+16} ${y+6}`,'#dbe6ee',3)).join('')],
gato:['Gato','dib',P('M30 52 L28 18 L48 32 C56 29 66 29 74 32 L94 18 L92 52 C98 82 84 102 61 102 C38 102 24 82 30 52Z','#e79a4f')+P('M34 28 L35 40 L43 35Z','#f6c7b0')+P('M88 28 L87 40 L79 35Z','#f6c7b0')+T('M61 32 L61 44 M50 34 L52 44 M72 34 L70 44 M29 62 L38 63 M93 62 L84 63 M31 74 L39 73 M91 74 L83 73','#b9682a',3.4)+O(47,60,4,5,'#2d2320')+O(75,60,4,5,'#2d2320')+P('M57 70 L65 70 L61 75Z','#c9545a')+T('M61 75 C60 82 52 82 50 78 M61 75 C62 82 70 82 72 78','#5b2e1a',2.4)],
mate:['Mate','com',P('M36 48 C26 70 30 104 58 106 C86 104 92 70 82 48Z','#8a5230')+T('M40 62 C36 78 42 94 52 99','#b87b4c',5)+T('M80 62 C82 80 76 96 64 101','#6b3b20',4)+O(59,47,25,9,'#c9cdd1')+O(59,46,20,6.5,'#6f8f3f')+T('M48 45 L54 47 M60 44 L66 47 M56 49 L62 49','#93b05a',2.2)+T('M66 46 L90 10','#c9cdd1',5)+T('M88 12 L98 8','#e8c25a',6)+T('M40 78 C50 84 70 84 82 77','#e9b66b',3)+T('M46 84 L50 80 L54 85 L58 81 L62 85 L66 81 L70 84','#e9b66b',2.2)],
cafe:['Café','com',P('M36 30 L88 30 L80 106 C78 111 46 111 44 106Z','#f3ead9')+P('M38 50 L86 50 L82 84 L42 84Z','#c98a5b')+P('M32 22 C32 17 92 17 92 22 L91 33 L33 33Z','#4f8a78')+T('M40 25 L84 25','#8cbcab',3)+O(62,67,9,12,'#6b3f24','transform="rotate(24 62 67)"')+T('M66 57 C58 64 66 70 58 77','#c98a5b',2.6)+T('M43 92 L46 104','#fff',4)],
palta:['Tostada con palta','com',P('M22 46 C14 24 48 16 60 24 C74 14 108 22 100 46 L98 92 C98 100 26 100 24 92Z','#c98544')+P('M30 48 C24 32 50 26 60 32 C72 25 98 32 92 48 L91 86 C90 91 32 91 31 86Z','#f0cf95')+P('M34 52 C32 38 52 34 62 40 C76 34 92 42 87 56 C92 74 84 84 64 82 C40 86 32 74 34 52Z','#a9c25e')+T('M42 50 C48 44 56 46 60 48','#cbdc8b',5)+O(62,62,17,14,'#fffaf0')+O(63,61,8,7.5,'#f3a93a')+O(60,58,2.6,2,'#fcdc93')+O(40,68,1.6,1.6,'#c9403a')+O(82,52,1.6,1.6,'#c9403a')+O(78,75,1.6,1.6,'#c9403a')+O(46,42,1.5,1.5,'#4d6b2e')],
medialuna:['Medialuna','com',P('M12 76 C10 40 36 22 60 22 C84 22 110 40 108 76 C106 90 92 88 88 76 C84 62 74 56 60 56 C46 56 36 62 32 76 C28 88 14 90 12 76Z','#d8893c')+T('M24 52 C32 58 36 66 34 74 M42 32 C48 40 50 48 49 57 M78 32 C72 40 70 48 71 57 M96 52 C88 58 84 66 86 74','#a75d20',3.4)+T('M34 38 C30 42 26 46 24 50 M56 28 C62 27 68 28 72 30','#f3bd74',4.5)],
fideos:['Bowl de fideos','com',O(60,54,48,16,'#e9d2a4')+T('M20 52 C36 38 50 66 64 48 C78 34 92 60 102 50 M28 60 C44 48 58 70 74 56 C84 50 92 58 96 60','#d8a34c',4)+O(44,46,13,9,'#fffaf0')+O(45,46,6,5,'#f3a93a')+T('M70 40 L86 34 M72 48 L88 42','#5f8a4a',4)+P('M10 54 C12 92 38 104 60 104 C82 104 108 92 110 54 C92 72 28 72 10 54Z','#3f73b0')+T('M24 78 C40 90 80 90 96 78','#8fb8de',3)+T('M96 8 L74 46 M106 14 L84 48','#a8693a',3.6)],
helado:['Helado','com',P('M38 56 L82 56 L62 112 C61 114 59 114 58 112Z','#d99b54')+T('M46 62 L66 98 M58 58 L72 84 M74 62 L54 98 M62 58 L48 84','#b0722f',2)+O(44,46,17,16,'#f7a8bf')+O(76,46,17,16,'#a8d3c0')+O(60,28,19,18,'#fbe7c6')+T('M50 20 C53 15 60 14 64 15','#fff',4)+O(66,10,6,6,'#cf3a44')+T('M36 40 C38 35 42 33 46 34','#fdd6e0',3)],
limon:['Limón','com',O(60,60,44,44,'#f1c033')+O(60,60,37,37,'#fff8dc')+giro(8,a=>G(`rotate(${a} 60 60)`,P('M60 57 C52 46 49 36 51 28 C56 24 64 24 69 28 C71 36 68 46 60 57Z','#f8d95c')+T('M56 32 L58 44','#fceaa0',2))) ],
cerezas:['Cerezas','com',T('M40 76 C44 48 60 28 84 14 M82 80 C84 54 86 34 84 14','#5e7d3e',3.6)+G('translate(84 16) rotate(-74) scale(.7)',HOJA('#6f9b55','#47693a'))+O(38,86,20,19,'#c22c3a')+O(82,90,20,19,'#d63a45')+T('M27 80 C29 74 34 72 38 72 M71 84 C73 78 78 76 82 76','#f3a0a0',4.5)],
sandia:['Sandía','com',P('M12 40 C18 84 40 104 60 104 C80 104 102 84 108 40Z','#4e8f58')+P('M20 40 C26 78 44 95 60 95 C76 95 94 78 100 40Z','#f1efd3')+P('M25 40 C31 74 46 89 60 89 C74 89 89 74 95 40Z','#ec5f62')+[[44,54],[60,60],[76,54],[52,70],[68,71]].map(([x,y])=>O(x,y,2.4,4,'#4a2323')).join('')+T('M32 47 C34 56 38 64 42 70','#f7a3a0',4)],
vela:['Vela','cos',P('M34 50 L86 50 L84 104 C82 110 38 110 36 104Z','#f3c1cd')+O(60,50,26,7,'#fbe0e6')+P('M42 66 L78 66 L77 92 L43 92Z','#fffaf0')+T('M50 76 L70 76 M53 83 L67 83','#c98a99',2.4)+T('M60 50 L60 40','#4c3a34',2.6)+P('M60 12 C72 26 70 40 60 41 C50 40 48 28 60 12Z','#f6a83a')+P('M60 24 C66 31 65 38 60 39 C55 38 55 32 60 24Z','#fde39a')+T('M41 60 L42 98','#fbe0e6',4)],
libros:['Libros','cos',P('M20 84 L98 84 L98 102 L20 102Z','#4f7f86')+P('M28 66 L104 66 L104 84 L28 84Z','#d9735f')+P('M18 49 L88 49 L88 66 L18 66Z','#e7b24e')+P('M34 34 L94 32 L95 48 L35 50Z','#8f7bb0')+T('M28 93 L48 93 M38 75 L70 75 M26 58 L40 58 M46 42 L74 41','#fff3dd',3)+T('M88 88 L98 88 M88 93 L98 93 M88 98 L98 98','#e9ddc6',2)+T('M58 32 C54 22 58 16 64 14 C68 20 66 26 62 32','#5f8a63',3.4)],
camara:['Cámara','cos',P('M16 40 C16 34 20 32 24 32 L40 32 L47 21 L73 21 L80 32 L96 32 C101 32 104 35 104 40 L104 88 C104 94 101 96 96 96 L24 96 C19 96 16 94 16 88Z','#4a4f5c')+P('M16 50 L104 50 L104 78 L16 78Z','#d98b77')+O(60,63,24,24,'#2b2f3a')+O(60,63,17,17,'#6fa3c4')+O(60,63,9,9,'#28405c')+T('M50 56 C52 51 57 49 61 49','#d9ecf7',3.4)+O(92,41,4,4,'#f6d06a')+T('M24 39 L36 39','#9aa0ae',4)],
auris:['Auriculares','cos',T('M22 74 C16 10 104 10 98 74','#5d5a8c',9)+T('M30 48 C36 28 56 22 70 26','#9592c4',3)+P('M14 68 C14 60 34 58 36 66 L38 94 C38 102 20 104 17 96Z','#f0a35e')+P('M106 68 C106 60 86 58 84 66 L82 94 C82 102 100 104 103 96Z','#f0a35e')+T('M22 72 L24 90 M98 72 L96 90','#fbd3a8',4)],
compu:['Compu','cos',P('M26 24 L94 24 C97 24 98 26 98 29 L98 78 L22 78 L22 29 C22 26 23 24 26 24Z','#565b69')+P('M29 31 L91 31 L91 72 L29 72Z','#dfe9ef')+P('M8 80 L112 80 C112 90 106 94 98 94 L22 94 C14 94 8 90 8 80Z','#b9bfca')+T('M50 84 L70 84','#8d95a3',3)+P('M38 40 L58 40 L58 62 L38 62Z','#f4b7c5')+T('M64 43 L83 43 M64 51 L80 51 M64 59 L84 59','#7f93a5',3)],
sobre:['Sobre','cos',P('M14 34 L106 30 L108 90 L16 94Z','#f7ecd6','stroke="#e3d0ac" stroke-width="2"')+T('M15 35 L62 68 L106 31 M16 93 L48 60 M108 89 L76 59','#d2b98c',3)+G('translate(61 66) scale(.24) translate(-60 -60)',P(COR,'#cf3a44'))],
casa:['Casa','cos',P('M26 56 L94 56 L94 104 L26 104Z','#f7e3c4')+P('M12 60 L60 18 L108 60 L98 66 L60 34 L22 66Z','#c95f4d')+P('M50 74 C50 66 70 66 70 74 L70 104 L50 104Z','#4f8a86')+P('M32 66 L45 66 L45 82 L32 82Z','#9cc6dd')+P('M76 66 L89 66 L89 82 L76 82Z','#9cc6dd')+T('M38 66 L38 82 M82 66 L82 82','#fff',2.4)+P('M80 24 L90 24 L90 44 L80 35Z','#a3483a')+O(66,89,1.8,1.8,'#f6d06a')],
bici:['Bici','cos',O(30,80,21,21,'none','stroke="#3d4657" stroke-width="5"')+O(91,80,21,21,'none','stroke="#3d4657" stroke-width="5"')+T('M30 80 L46 46 L80 46 L58 80 L30 80 M46 46 L58 80 M91 80 L76 32 L88 30','#e0705c',5)+T('M38 42 L54 42','#3d4657',6)+O(58,80,5,5,'#3d4657')+P('M80 34 L100 34 L97 50 L82 50Z','#d9b071')+O(86,30,5,5,'#f48fb1')+O(95,29,5,5,'#fbd04f')],
avion:['Avión de papel','cos',P('M8 62 L112 16 L78 100 L54 74Z','#cfe3f0')+P('M112 16 L54 74 L52 104Z','#8fb4cf')+P('M8 62 L112 16 L54 74Z','#eef6fb')+T('M4 100 C14 90 20 104 30 94 C36 88 40 92 44 90','#7a8ba0',2.6,'stroke-dasharray="5 6"')],
mono:['Moño','cos',P('M58 50 C40 22 12 24 12 46 C12 66 42 66 58 56Z','#ec7f97')+P('M62 50 C80 22 108 24 108 46 C108 66 78 66 62 56Z','#ec7f97')+T('M56 58 C50 78 38 92 24 102 M64 58 C70 78 82 92 96 102','#ec7f97',9)+T('M24 44 C32 38 44 42 54 50 M96 44 C88 38 76 42 66 50','#c4526e',3)+P('M52 46 C56 42 64 42 68 46 L67 60 C63 63 57 63 53 60Z','#d9637e')],
flecha:['Flecha','mar',T('M16 96 C8 62 34 44 48 60 C60 76 34 90 32 68 C30 40 64 30 98 34','#2d2a28',4.4)+T('M80 18 L100 34 L82 52','#2d2a28',4.4)],
circulo:['Círculo a mano','mar',T('M72 26 C36 16 8 38 10 62 C12 92 74 102 100 78 C122 54 92 22 50 28','#d8433f',4)],
subrayado:['Subrayado','mar',T('M8 52 C40 44 78 46 112 48 C80 54 44 58 22 66 C52 62 76 64 98 68','#e8a02f',5)],
tilde:['Tilde','mar',T('M18 62 C28 70 36 80 44 94 C58 60 78 36 106 18','#d8433f',10)],
chinche:['Chinche','mar',T('M56 72 L48 110','#9aa3ad',4)+O(60,66,22,9,'#a82a33')+P('M48 34 L76 38 L72 66 L48 63Z','#d63a45')+O(64,30,23,13,'#e5535a')+T('M50 25 C54 21 60 20 66 21','#f9b0ad',4)],
clip:['Clip','mar',T('M46 30 L46 84 C46 104 78 104 78 84 L78 26 C78 8 34 8 34 28 L34 78','#5c8fc0',6)+T('M46 32 L46 60','#a9cbe8',2)]};
/* carteles: etiquetas escritas, en dos colores */
const CART=[['hoy','HOY','#f9c6cf','#7c2437'],['importante','IMPORTANTE','#f6d06a','#6b430c'],['comidas','COMIDAS','#d9d0ee','#40306e'],['salidas','SALIDAS','#bfe0d2','#1f4f3a'],['descanso','DESCANSO','#cfe0f4','#26477a'],['listo','¡LISTO!','#f4a78f','#6d2313'],['ideas','IDEAS','#dbe4b0','#46541f'],['gracias','GRACIAS','#f5c9e0','#752a57']];
CART.forEach(([k,t,c,i],n)=>{const w=t.length*17+44;DIB['c_'+k]=[t[0]+t.slice(1).toLowerCase(),'car',P(`M7 ${10+n%3} C${w*.3} 4 ${w*.7} 8 ${w-6} ${5+n%4} C${w-2} 20 ${w-7} 34 ${w-4} ${49-n%3} C${w*.6} 54 ${w*.3} 49 5 52 C9 38 3 24 7 ${10+n%3}Z`,c)+`<text x="${w/2}" y="39" text-anchor="middle" font-family="Titulo,walter-turncoat-400,cursive" font-size="28" fill="${i}">${t}</text>`,`0 0 ${w} 58`]});
const vb=k=>(DIB[k]&&DIB[k][3])||'0 0 120 120';
/* borde blanco de calcomanía: la misma forma, más ancha y en blanco, por debajo */
function calco(k,plano){const d=DIB[k];if(!d)return'';let c=d[2];if(!plano&&d[1]!=='mar'&&d[1]!=='car'){const w=c.replace(/<text[\s\S]*?<\/text>/g,'').replace(/fill="(?!none)[^"]*"/g,'').replace(/ stroke="[^"]*"/g,'').replace(/stroke-width="([\d.]+)"/g,(m,n)=>`stroke-width="${+n+9}"`).replace(/ stroke-dasharray="[^"]*"/g,'');c=`<g fill="#fff" stroke="#fff" stroke-width="9" stroke-linejoin="round">${w}</g>`+c}
 const b=vb(k).split(' ').map(Number),m=d[1]==='car'||plano?0:6;return `<svg class="dib" viewBox="${b[0]-m} ${b[1]-m} ${b[2]+2*m} ${b[3]+2*m}" aria-hidden="true">${c}</svg>`}

/* letras de trazo: cada letra son líneas sobre una caja de 100 de alto */
const LET={H:[66,'M9 5 C7 36 8 66 9 96','M57 5 C59 36 58 66 57 97','M9 52 C25 48 41 49 57 51'],A:[70,'M5 97 C16 66 26 34 35 5 C46 36 55 66 65 97','M17 66 C30 63 42 63 54 65'],B:[60,'M9 5 C7 36 8 66 9 96','M9 7 C62 -4 62 48 12 48 C74 44 70 104 9 95'],C:[62,'M57 19 C42 -4 6 4 7 50 C7 98 44 106 59 78'],D:[64,'M9 5 C7 36 8 66 9 96','M9 6 C76 2 78 98 9 95'],E:[54,'M49 6 C36 5 22 5 9 7 C8 36 8 66 9 95 C24 96 38 95 51 93','M10 50 C22 48 32 48 42 49'],F:[52,'M48 6 C36 5 22 5 9 7 C8 36 8 66 9 97','M10 51 C22 49 32 49 42 50'],G:[68,'M59 20 C44 -5 6 4 7 50 C8 100 62 108 61 58 C54 57 46 57 38 58'],I:[18,'M9 5 C8 36 10 66 9 96'],J:[48,'M41 5 C42 28 41 50 40 70 C38 102 6 101 7 72'],L:[50,'M9 5 C8 36 8 66 9 95 C22 96 34 95 47 93'],M:[84,'M7 97 C9 66 12 36 15 6 C24 26 33 44 42 60 C51 44 60 26 69 6 C72 36 75 66 77 97'],N:[68,'M9 97 C8 66 8 36 9 6 C25 36 42 66 58 95 C60 66 59 36 59 5'],O:[74,'M37 5 C-3 5 -3 97 37 96 C77 95 77 4 37 5Z'],P:[58,'M9 5 C7 36 8 66 9 97','M9 7 C70 -4 68 58 10 55'],R:[62,'M9 5 C7 36 8 66 9 97','M9 7 C68 -4 66 56 11 54 C28 66 42 82 56 96'],S:[56,'M50 19 C40 -3 7 2 9 28 C11 50 51 46 50 73 C48 104 9 102 5 80'],T:[64,'M4 7 C22 5 42 5 60 6','M32 7 C31 36 32 66 32 97'],U:[66,'M8 5 C7 28 7 46 8 62 C10 107 57 107 58 62 C59 46 59 28 58 5'],V:[66,'M5 5 C14 36 24 66 34 96 C43 66 52 36 61 5'],Y:[62,'M5 5 C13 24 22 40 31 52 C40 40 48 24 57 5','M31 52 C31 68 31 82 32 97'],Z:[60,'M7 7 C22 5 38 5 53 6 C38 36 22 66 7 95 C24 94 40 94 56 93']};
const azar=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
/* líneas de texto pintado, centradas en x, con su grosor, colores y temblor */
function pintar(lineas,o){let n=0;return lineas.map((t,i)=>{const g=o.w||18,esp=(o.esp??10)+g,an=[...t].map(c=>LET[c][0]),W=an.reduce((a,b)=>a+b+esp,-esp),s=Math.min((o.alto||100)/100,(o.ancho||240)/(W+g)),y=o.y+i*((o.alto||100)+(o.sep??22)*1);let x=o.x-W*s/2;
 return [...t].map((c,j)=>{n++;const r=(azar(n+(o.s||0))-.5)*(o.mov??10),dy=(azar(n*3+(o.s||0))-.5)*(o.mov??10)*.8,col=o.c[(n-1)%o.c.length],ps=LET[c].slice(1),L=(w,cc,e)=>ps.map(d=>T(d,cc,w,e)).join('');
  const out=G(`translate(${(x).toFixed(1)} ${(y+dy+((o.alto||100)-100*s)/2).toFixed(1)}) scale(${s.toFixed(3)}) rotate(${r.toFixed(1)} ${an[j]/2} 50)`,o.hueco?L(g+7,o.hueco)+L(g-1,col):L(g,col,o.op?`opacity="${o.op}"`:'')+(o.luz?G(`translate(${-g*.2} ${-g*.16})`,L(Math.max(1.6,g*.1),o.luz,'opacity=".75" stroke-dasharray="46 14 90 22"')):''));x+=(an[j]+esp)*s;return out}).join('')}).join('')}
/* bordes de las tapas, 300 x 400 */
const BOR={
 onda:(c,w,m=16)=>{let d='';const lx=300-2*m,ly=400-2*m,p=(x,y)=>d+=(d?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);for(let i=0;i<=60;i++)p(m+lx*i/60,m+6*Math.sin(i/60*Math.PI*8));for(let i=1;i<=80;i++)p(300-m+6*Math.sin(i/80*Math.PI*10),m+ly*i/80);for(let i=1;i<=60;i++)p(300-m-lx*i/60,400-m+6*Math.sin(i/60*Math.PI*8));for(let i=1;i<80;i++)p(m+6*Math.sin(i/80*Math.PI*10),400-m-ly*i/80);return T(d+'Z',c,w)},
 rulos:(c,w)=>{let d='';const paso=(x0,y0,x1,y1,n,nx,ny)=>{for(let i=0;i<n;i++)for(let k=0;k<12;k++){const t=(i+k/12)/n,a=k/12*2*Math.PI,px=x0+(x1-x0)*t,py=y0+(y1-y0)*t,ux=(x1-x0)/Math.hypot(x1-x0,y1-y0),uy=(y1-y0)/Math.hypot(x1-x0,y1-y0);const X=px+ux*8*Math.sin(a)+nx*7*(1-Math.cos(a)),Y=py+uy*8*Math.sin(a)+ny*7*(1-Math.cos(a));d+=(d?'L':'M')+X.toFixed(1)+' '+Y.toFixed(1)}};paso(20,14,280,14,16,0,1);paso(286,20,286,380,22,-1,0);paso(280,386,20,386,16,0,-1);paso(14,380,14,20,22,1,0);return T(d+'Z',c,w)},
 rayas:(c,w,n)=>[...Array(n)].map((_,i)=>{const x=(i+.5)*300/n,a=azar(i)*6-3;return T(`M${x+a} -8 C${x-4} 130 ${x+5} 260 ${x-a} 408`,c,w)}).join(''),
 festón:(c,r)=>[...Array(Math.round(300/r/1.5)+1)].map((_,i)=>O(i*r*1.5,0,r,r,c)+O(i*r*1.5,400,r,r,c)).join('')+[...Array(Math.round(400/r/1.5)+1)].map((_,i)=>O(0,i*r*1.5,r,r,c)+O(300,i*r*1.5,r,r,c)).join(''),
 cuadros:(c,w,p)=>[...Array(Math.ceil(300/p))].map((_,i)=>T(`M${i*p+12} -5 C${i*p+16} 130 ${i*p+8} 270 ${i*p+13} 405`,c,w)).join('')+[...Array(Math.ceil(400/p))].map((_,i)=>T(`M-5 ${i*p+20} C100 ${i*p+15} 200 ${i*p+26} 305 ${i*p+19}`,c,w)).join(''),
 puntos:(c,r,n)=>[...Array(n)].map((_,i)=>O((azar(i+3)*300).toFixed(0),(azar(i*7+1)*400).toFixed(0),r,r*1.15,c)).join(''),
 rayitas:(c,w)=>[...Array(26)].map((_,i)=>T(`M${8+i*11.5} 9 l${azar(i)*3-1} 13 M${8+i*11.5} 379 l${azar(i+9)*3-1} 13`,c,w)).join('')+[...Array(32)].map((_,i)=>T(`M9 ${28+i*11.2} l13 ${azar(i+4)*3-1} M279 ${28+i*11.2} l13 ${azar(i+7)*3-1}`,c,w)).join(''),
 olas:(c,w)=>[...Array(4)].map((_,i)=>T(`M-10 ${300+i*28} ${[...Array(8)].map((_,j)=>`q20 ${j%2?14:-14} 40 0`).join(' ')}`,c,w)).join('')};
const poner=(k,x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s}) translate(-60 -60)">${DIB[k][2]}</g>`;
/* los doce meses, pensados para el año de acá: verano en enero, frío en julio */
const TAPAS=[
 ()=>['#fdf0cf',BOR.olas('#58b5bd',9)+poner('sol',232,72,.95,8)+pintar(['ENE','RO'],{x:128,y:92,alto:92,sep:20,ancho:200,w:21,c:['#e8604c','#f08a4b'],luz:'#ffd9b8',s:4})],
 ()=>['#ffe1cf',BOR.puntos('#f0a53c',5,26)+[...Array(18)].map((_,i)=>O((azar(i*5+2)*290+5).toFixed(0),(azar(i*3+8)*390+5).toFixed(0),4,6,i%2?'#58b5bd':'#e0688f',`transform="rotate(${i*37} ${(azar(i*5+2)*290+5).toFixed(0)} ${(azar(i*3+8)*390+5).toFixed(0)})"`)).join('')+pintar(['FEB','RE','RO'],{x:140,y:46,alto:84,sep:20,ancho:200,w:19,c:['#c73f58','#e0705c','#a83246'],luz:'#ffc9b8',s:9,mov:11})+poner('sandia',238,320,.92,-14)],
 ()=>['#f3e3c8',BOR.rayas('#e9cfa0',15,7)+pintar(['MAR','ZO'],{x:150,y:92,alto:98,sep:18,ancho:230,w:23,c:['#8a4b2f','#b8622b','#a33e2c'],luz:'#e9b98a',s:2})+poner('hojas',250,340,.8,24)+poner('hojas',44,340,.62,-30)],
 ()=>['#cfe0ea',BOR.puntos('#7fa6bf',4,40)+pintar(['ABRIL'],{x:150,y:120,alto:130,ancho:262,w:17,c:['#2f5f86'],luz:'#a8cbe0',s:12,mov:12})+poner('arcoiris',150,316,1.1,0)],
 ()=>['#dfe6c4',BOR.onda('#7c9150',7)+pintar(['MAYO'],{x:150,y:96,alto:120,ancho:236,w:20,c:['#4e6b36','#6f8f3f'],luz:'#c6d79a',s:7})+poner('mate',150,298,1.12,-6)],
 ()=>['#2c3a63',BOR.puntos('#8c9bd0',2.4,54)+pintar(['JU','NIO'],{x:150,y:78,alto:104,sep:18,ancho:214,w:21,c:['#f6dc8c','#f3c1cd','#b9cdf2'],s:5,op:.96})+poner('luna',246,338,.8,8)+poner('brillos',54,340,.7,0)],
 ()=>['#f7ece4',BOR.rayas('#e8b8b0',8,13)+pintar(['JU','LIO'],{x:150,y:80,alto:106,sep:18,ancho:210,w:22,c:['#a83246'],hueco:'#fff9f2',s:15})+poner('cafe',244,336,.86,10)],
 ()=>['#cbe6e4',BOR.cuadros('#a5cfcd',2.4,50)+pintar(['AGOS','TO'],{x:150,y:92,alto:92,sep:18,ancho:246,w:19,c:['#e0705c','#e9a23b','#3f7f8c','#7a6bb0'],luz:'#fff',s:3})+poner('avion',214,346,.82,-4)],
 ()=>['#fff7ea',poner('margarita',46,52,.6,0)+poner('flor',252,56,.62,12)+poner('margarita',258,350,.66,0)+poner('flor',48,352,.6,-10)+pintar(['SEP','TIEM','BRE'],{x:150,y:92,alto:64,sep:16,ancho:216,w:20,c:['#e0688f','#5f9fd0','#8bb35a','#f0a53c','#8f7bb0'],luz:'#fff',s:21,mov:14})],
 ()=>['#f9d877',BOR.festón('#fff3c9',17)+pintar(['OC','TU','BRE'],{x:150,y:62,alto:76,sep:18,ancho:190,w:22,c:['#fffaf0'],hueco:'#df8a24',s:8,mov:9})+poner('limon',250,336,.62,0)],
 ()=>['#e3d6f2',BOR.rulos('#a88bd2',2.6)+pintar(['NO','VIEM','BRE'],{x:150,y:66,alto:76,sep:16,ancho:226,w:17,c:['#6a4aa0','#8a63bd'],op:.9,esp:0,s:11})+poner('cerezas',150,338,.6,6)],
 ()=>['#b5383e',BOR.puntos('#f3d9c4',3,44)+poner('hojas',74,78,.86,-52)+poner('hojas',226,78,.86,52)+poner('estrella',150,84,.92,-6)+pintar(['DICIEM','BRE'],{x:150,y:176,alto:80,sep:20,ancho:246,w:15,c:['#fff3de'],s:6,mov:7})]];
const tapaMes=m=>{const [f,c]=TAPAS[m]();return `<svg class="tapam" viewBox="0 0 300 400" aria-hidden="true"><rect width="300" height="400" fill="${f}"/>${c}</svg>`};
/* ---------- estilo páginas: barra lateral, migas, vistas de marcas y de plata, preguntas propias ---------- */
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
const NOMV={hoy:'Hoy',agenda:'Agenda',journal:'Mi journal',metas:'Metas',comida:'Comida',plata:'Plata',marcas:'Marcas',meses:'Meses',contenido:'Calendario de contenido',ajustes:'Ajustes'};
const AREA_C={'Trabajo':'azul','Mi negocio':'azul','Marca personal':'rosa','Proyectos':'lila','Bienestar':'agua','Vínculos':'blu','Personal':'nar'};
const MOM_C={Desayuno:'nar',Almuerzo:'agua',Merienda:'rosa',Cena:'lila','Colación':''};
const CAT_C={Comida:'nar',Casa:'oliva',Transporte:'azul',Materiales:'lila',Salidas:'rosa',Salud:'agua',Deporte:'azul',Ropa:'blu',Regalos:'rosa',Ahorro:'lila',Sueldo:'agua',Ventas:'agua','Trabajos extra':'agua'};
let vista='hoy',mkPag=null,mkPeek=null,mkIr=false,mkV='tablero';
try{const v=localStorage.getItem('agenda-mk-vista');if(['tablero','tabla','lista'].includes(v))mkV=v;}catch(e){}
const mkVi=()=>mkV==='tabla'&&!document.documentElement.classList.contains('ver-marcas')?'tablero':mkV;
const guarda=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const mkOrden=()=>[...S.marcas].sort((a,b)=>(mkOpen(b.id).some(mkLate))-(mkOpen(a.id).some(mkLate))||(MK_RANK[a.estado]??1)-(MK_RANK[b.estado]??1)||String(a.nombre).localeCompare(String(b.nombre),'es'));
const mkSel=b=>{const e=b.estado||'onb';return `<select data-mkst="${esc(b.id)}" class="est est-${esc(e)}" aria-label="Estado de ${esc(b.nombre)}">${MK_ST.map(([k,n])=>`<option value="${k}"${e===k?' selected':''}>${n}</option>`).join('')}</select>`};
const mkAv=b=>{const a=mkItems(b.id),d=a.filter(i=>i.hecha).length;return{d,n:a.length,p:a.length?Math.round(d/a.length*100):0}};
const mkBar=v=>`<div class="prog" role="img" aria-label="${v.p}% hecho"><i style="width:${v.p}%"></i></div>`;
function mkPend(b){const a=mkItems(b.id).sort((x,y)=>(x.hecha-y.hecha)||mkByF(x,y)),id=esc(b.id);
 return `<ul class="list">${a.length?a.map(mkLi).join(''):'<li class="empty">Sin pendientes</li>'}</ul><form class="mk-qf" data-mkq="${id}"><input name="t" class="mk-qadd" maxlength="160" placeholder="+ Anotá un pendiente" aria-label="Pendiente nuevo para ${esc(b.nombre)}" autocomplete="off" enterkeyhint="done"><input name="f" type="date" aria-label="Para cuándo"><label class="mk-esp"><input type="checkbox" name="w" class="chk"> Espero al cliente</label><button class="sm">Sumar</button></form>`}
const mkBorrar=b=>`<details class="mk-op"><summary aria-label="Más opciones de ${esc(b.nombre)}">⋯</summary><button type="button" class="ghost sm" data-mkborrar="${esc(b.id)}">Borrar marca</button></details>`;
function mkHoja(b,modo){const v=mkAv(b),nx=mkNext(b.id);
 return `<header class="ph mk-h"><span class="pi l">${esc((b.nombre||'?')[0].toUpperCase())}</span><h1>${esc(b.nombre)}</h1>${mkBorrar(b)}</header><div class="props"><div class="prop"><span>Estado</span><div>${mkSel(b)}</div></div>${b.rubro?`<div class="prop"><span>Qué hago</span><div>${esc(b.rubro)}</div></div>`:''}<div class="prop"><span>Lo próximo</span><div>${nx?`${esc(nx.texto)} ${mkWhen(nx)} ${mkWait(nx)}`:'Sin pendientes'}</div></div><div class="prop"><span>Hecho</span><div style="padding-top:5px">${v.d} de ${v.n}</div></div></div><section class="sec"><div class="sh"><h2>Pendientes</h2></div>${mkPend(b)}</section><div data-hoja="m-${esc(b.id)}" data-tit="Notas" data-def="${esc(b.nota||'')}"></div>`}
function mkTablero(bs){return `<div class="tablero">${MK_ST.map(([k,n])=>{const l=bs.filter(b=>(b.estado||'onb')===k);
 return `<section class="mcol" data-mkcol="${k}" aria-label="${n}"><header><span class="tag est-${k}">${n}</span>${l.length}<button type="button" class="x" data-mknew="${k}" aria-label="Sumar una marca en ${n}">+</button></header>${l.map(b=>{const o=mkOpen(b.id),nx=mkNext(b.id),lt=o.filter(mkLate).length;
  return `<button type="button" class="mcard${mkPeek===b.id?' abierta':''}" draggable="true" data-mkabre="${esc(b.id)}"><b>${esc(b.nombre)}</b>${b.rubro?`<small>${esc(b.rubro)}</small>`:''}${nx?`<span>${esc(nx.texto)}</span>`:''}<span class="f">${nx?mkWhen(nx)+mkWait(nx):''}<span>${o.length?o.length+' pendiente'+(o.length===1?'':'s'):'Sin pendientes'}</span></span></button>`}).join('')}</section>`}).join('')}</div>`}
function mkTabla(bs){return `<div class="scroll"><table><thead><tr><th>Marca</th><th>Estado</th><th>Qué hago</th><th>Lo próximo</th><th>Para cuándo</th><th>Hecho</th></tr></thead><tbody>${bs.map(b=>{const v=mkAv(b),nx=mkNext(b.id);
 return `<tr><td><button type="button" class="ab" data-mkabre="${esc(b.id)}">${esc(b.nombre)}</button></td><td>${mkSel(b)}</td><td>${esc(b.rubro||'')}</td><td style="min-width:170px">${nx?esc(nx.texto):'<span class="muted">Sin pendientes</span>'}</td><td>${nx?mkWhen(nx)+' '+mkWait(nx):''}</td><td style="white-space:nowrap">${v.d} de ${v.n}${mkBar(v)}</td></tr>`}).join('')}</tbody></table></div>`}
function mkLista(bs,ex){return `<div class="mlista">${bs.map(b=>{const o=mkOpen(b.id),nx=mkNext(b.id),ab=!!ex[b.id],id=esc(b.id),lt=o.filter(mkLate).length,v=mkAv(b);
 return `<article class="mli"><header><button type="button" class="mk-tg" data-mkexp="${id}" aria-expanded="${ab}">${ic('car')}${esc(b.nombre)}</button><span class="res">${ab?esc(b.rubro||''):(nx?`${esc(nx.texto)} ${mkWhen(nx)}${mkWait(nx)}`:'Sin pendientes')}</span>${mkSel(b)}<button type="button" class="x" data-mkabre="${id}" aria-label="Abrir ${esc(b.nombre)}">Abrir</button></header>${ab?`<div class="mk-full"><div style="display:grid;gap:6px;max-width:320px"><span class="note">${v.d} de ${v.n} hechos${lt?` · ${lt} ${lt===1?'vencido':'vencidos'}`:''}</span>${mkBar(v)}</div><div>${mkPend(b)}</div><div class="row"><button type="button" class="ghost sm" data-hnota="m-${id}">Notas</button>${mkBorrar(b)}</div></div>`:''}</article>`}).join('')}</div>`}
function verMarca(id){mkPeek=null;mkPag=id;mkIr=true;if(location.hash!=='#marcas')location.hash='#marcas';else route()}
function abreMarca(id){if(window.matchMedia&&matchMedia('(min-width:1001px)').matches){mkPeek=mkPeek===id?null:id;renderMarcas()}else verMarca(id)}
function renderLado(){const t=todayS(),n=S.tareas.filter(x=>!x.hecha&&x.fecha&&x.fecha<=t).length,l=S.marcasPend.filter(i=>mkLate(i)&&S.marcas.some(b=>b.id===i.marca)).length;
 $('#nHoy').textContent=n+mkHoy().length+ctFalta(ctHoy())||'';const m=$('#nMar');m.textContent=l||'';m.className='n'+(l?' hot':'');m.title=l?(l===1?'1 vencido':l+' vencidos'):'';
 const s=$('#subMar'),h=mkOrden().map(b=>`<button type="button" data-mkpag="${esc(b.id)}"><span class="punto ${esc(b.estado||'onb')}"></span>${esc(b.nombre)}</button>`).join('');if(s._h!==h){s.innerHTML=h;s._h=h}
 riel()}
/* meses al costado: en Agenda y en Journal te llevan a ese mes; en lo demás abren la página del mes */
function riel(){const r=$('#riel'),ks=monthKeys(),n=new Date(),hoy=ymd(n).slice(0,7),k=vista==='agenda'?agCur.slice(0,7):vista==='journal'&&jrMes?jrMes:vista==='meses'&&mSel?mSel:hoy;
 const h=ks.map(q=>`<button type="button" data-rm="${q}" aria-pressed="${q===k}" aria-label="${cap1(MESES[+q.slice(5)-1])} ${q.slice(0,4)}" style="--mc:${MESC[+q.slice(5)-1]}">${MES3[+q.slice(5)-1]}${q===ks[0]||q.slice(5)==='01'?`<small>${q.slice(2,4)}</small>`:''}</button>`).join('');if(r._h!==h){r.innerHTML=h;r._h=h}}
const MESC=['#8fd0d4','#f7b58f','#e3b777','#9cc3dc','#b9cc86','#8c9bd0','#e8a7a0','#8fcbc7','#f2a9c0','#f3c14f','#b99adf','#d9757a'];
function crumb(){const c=$('#crumb'),b=vista==='marcas'&&mkPag&&S.marcas.find(x=>x.id===mkPag),h=b?'Marcas, '+b.nombre:NOMV[vista];if(c.textContent!==h)c.textContent=h}
document.addEventListener('click',ev=>{const t=ev.target,q=s=>t.closest(s);let b;
 if(b=q('[data-rm]')){const k=b.dataset.rm,[y,m]=k.split('-').map(Number);if(vista==='agenda'){agSetV('mes');agCur=k===todayS().slice(0,7)?todayS():k+'-01';agBuild();renderAgenda()}else if(vista==='journal')jrIr(k===todayS().slice(0,7)?new Date():new Date(y,m-1,1));else{if(skDirty)skSave(true);mSel=k;if(vista==='meses')renderMeses();else{renderMeses();location.hash='#meses'}}riel()}
 else if(q('#masX'))dlgClose($('#masDlg'));
 else if(b=q('[data-ir]')){mkPag=null;if(location.hash!=='#'+b.dataset.ir)location.hash='#'+b.dataset.ir;else route()}
 else if(q('#masBtn'))dlgOpen($('#masDlg'));
 else if(t.id==='masDlg')dlgClose(t);
 else if(b=q('#nav a,#tabs a,#masDlg a,#arriba a[href^="#"]')){if(b.getAttribute('href')===location.hash||(!location.hash&&b.getAttribute('href')==='#hoy')){ev.preventDefault();route()}}
 else if(b=q('[data-pv]')){$$('#pVista button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-pp]').forEach(x=>x.hidden=x.dataset.pp!==b.dataset.pv)}
 else if(b=q('[data-mkv]')){mkV=b.dataset.mkv;guarda('agenda-mk-vista',mkV);renderMarcas()}
 else if(b=q('[data-mkpag]'))verMarca(b.dataset.mkpag);
 else if(b=q('[data-mkabre]'))abreMarca(b.dataset.mkabre);
 else if(q('[data-mkcierra]')){mkPeek=null;renderMarcas()}
 else if(b=q('[data-mknew]')){mkNueva=true;renderMarcas();const f=$('#mkNueva');f.elements.estado.value=b.dataset.mknew;f.elements.nombre.focus();f.scrollIntoView({block:'nearest'})}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&mkPeek&&!document.querySelector('dialog[open]')){mkPeek=null;renderMarcas()}});
/* arrastrar una marca de una columna a otra */
let mkDrag=null;
document.addEventListener('dragstart',ev=>{const c=ev.target.closest&&ev.target.closest('.mcard');if(!c)return;mkDrag=c.dataset.mkabre;ev.dataTransfer.effectAllowed='move';ev.dataTransfer.setData('text/plain',c.querySelector('b').textContent)});
document.addEventListener('dragover',ev=>{const c=mkDrag&&ev.target.closest&&ev.target.closest('.mcol');$$('.mcol.sobre').forEach(x=>x!==c&&x.classList.remove('sobre'));if(c){ev.preventDefault();c.classList.add('sobre')}});
document.addEventListener('drop',ev=>{const c=mkDrag&&ev.target.closest&&ev.target.closest('.mcol');if(!c)return;ev.preventDefault();const id=mkDrag;mkDrag=null;const b=S.marcas.find(x=>x.id===id);if(b&&(b.estado||'onb')!==c.dataset.mkcol){patch('marcas',id,{estado:c.dataset.mkcol});toast(b.nombre+': '+mkSt(c.dataset.mkcol))}else c.classList.remove('sobre')});
document.addEventListener('dragend',()=>{mkDrag=null;$$('.mcol.sobre').forEach(x=>x.classList.remove('sobre'))});
/* preguntar antes de borrar, con una ventana propia */
let askR=null;const cDlg=$('#cDlg');
function preguntar(t,ok){if(askR)askR(false);$('#cTxt').textContent=t;$('#cOk').textContent=ok||'Borrar';dlgOpen(cDlg);return new Promise(r=>askR=r)}
const askFin=v=>{const r=askR;askR=null;dlgClose(cDlg);if(r)r(v)};
$('#cOk').addEventListener('click',()=>askFin(true));$('#cNo').addEventListener('click',()=>askFin(false));cDlg.addEventListener('close',()=>askFin(false));

/* ---------- tinta: escribir y dibujar a mano ----------
   Cada trazo es un texto corto: 'id.herramienta.color.ancho.puntos'. Los puntos van de a diferencias (el ancho, en décimos), en cuartos de unidad de la hoja (600 x 820),
   con la presión de 0 a 15 cuando es lapicera. Guardarlo así ocupa 10 veces menos que una lista de números, y el id deja juntar trazos de dos aparatos. */
const TCOL=['#2d2a28','#c73f58','#e0705c','#d98a1f','#5b7f45','#2f6fb5','#6a4aa0','#e0688f','#ffffff'],TRES=['#f8dc7e','#f9a8bb','#bfe08c','#9fd6ea','#cdb6f0','#f9b98a'];
const TNOM=['Negro','Rojo','Coral','Naranja','Verde','Azul','Violeta','Rosa','Blanco'],TRNOM=['Amarillo','Rosa','Verde','Celeste','Lila','Naranja'];
const T64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',T64I=Object.fromEntries([...T64].map((c,i)=>[c,i]));
const tNum=n=>{let v=n<0?-n*2-1:n*2,s='';do{const r=v%32;v=(v-r)/32;s+=T64[v?r+32:r]}while(v);return s};
let tzU=0;const tzId=()=>{tzU=Math.max(Date.now(),tzU+1);return tzU.toString(36)+Math.random().toString(36).slice(2,5).padEnd(3,'0')};
/* puntos: [x,y,p] con p de 0 a 1 */
function tJunta(t,c,g,P,id){let a=0,b=0,z=0,s='';for(const q of P){const x=Math.round(q[0]*4),y=Math.round(q[1]*4);s+=tNum(x-a)+tNum(y-b);a=x;b=y;if(t==='l'){const p=Math.round(Math.min(1,Math.max(0,q[2]))*15);s+=tNum(p-z);z=p}}return [id||tzId(),t,c,Math.round(g*10),s].join('.')}
const tCache=new Map();
function tAbre(s){let r=tCache.get(s);if(r)return r;const [id,t,c,g,d='']=String(s).split('.'),P=[];let i=0,a=0,b=0,z=9;const n=()=>{let v=0,m=1,k;do{k=T64I[d[i++]];if(k===undefined)return 0;v+=(k&31)*m;m*=32}while(k&32);return v%2?-(v+1)/2:v/2};if(t==='l')z=0;
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;while(i<d.length){a+=n();b+=n();if(t==='l')z+=n();const x=a/4,y=b/4;P.push([x,y,z/15]);if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 r={id,t,c:(t==='r'?TRES:TCOL)[+c]||TCOL[0],ci:+c||0,g:(+g||30)/10,P,x0,y0,x1,y1};if(tCache.size>4000)tCache.clear();tCache.set(s,r);return r}
const tAncho=(g,p)=>g*(.32+1.12*p);
/* curva suave que pasa por el medio de cada par de puntos; el ancho sigue la presión */
function tDibuja(x,o){const P=o.P,n=P.length;if(!n)return;x.save();x.lineCap=x.lineJoin='round';x.strokeStyle=x.fillStyle=o.c;
 if(o.t==='r'){x.globalAlpha=.5;x.globalCompositeOperation='multiply';x.lineWidth=o.g;x.beginPath();x.moveTo(P[0][0],P[0][1]);if(n===1)x.lineTo(P[0][0]+.1,P[0][1]);for(let i=1;i<n-1;i++)x.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);if(n>1)x.lineTo(P[n-1][0],P[n-1][1]);x.stroke();x.restore();return}
 if(n===1){x.beginPath();x.arc(P[0][0],P[0][1],Math.max(.6,tAncho(o.g,P[0][2])/2),0,7);x.fill();x.restore();return}
 let ax=P[0][0],ay=P[0][1],aw=tAncho(o.g,P[0][2]);
 for(let i=1;i<=n;i++){const u=P[Math.min(i,n-1)],v=P[Math.min(i+1,n-1)],fin=i>=n-1,bx=fin?u[0]:(u[0]+v[0])/2,by=fin?u[1]:(u[1]+v[1])/2,bw=tAncho(o.g,fin?u[2]:(u[2]+v[2])/2),k=Math.min(5,Math.max(1,Math.ceil(Math.abs(bw-aw)/.35)));
  if(k===1){x.lineWidth=(aw+bw)/2;x.beginPath();x.moveTo(ax,ay);x.quadraticCurveTo(u[0],u[1],bx,by);x.stroke()}
  else{let px=ax,py=ay;for(let j=1;j<=k;j++){const t=j/k,r=1-t,qx=r*r*ax+2*r*t*u[0]+t*t*bx,qy=r*r*ay+2*r*t*u[1]+t*t*by;x.lineWidth=aw+(bw-aw)*(t-.5/k);x.beginPath();x.moveTo(px,py);x.lineTo(qx,qy);x.stroke();px=qx;py=qy}}
  ax=bx;ay=by;aw=bw;if(fin)break}
 x.restore()}
const tzSeg=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy,t=l?Math.min(1,Math.max(0,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l)):0;return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
const tToca=(o,p,r)=>{const m=r+o.g/2;if(p[0]<o.x0-m||p[0]>o.x1+m||p[1]<o.y0-m||p[1]>o.y1+m)return false;return o.P.length===1?Math.hypot(p[0]-o.P[0][0],p[1]-o.P[0][1])<m:o.P.some((q,i)=>i&&tzSeg(p,o.P[i-1],q)<m)};
/* goma: entera saca el trazo; de a poco lo corta donde pasó */
function tBorra(l,p,r,todo){let cambio=false;const s=[];for(const t of l){const o=tAbre(t);if(!tToca(o,p,r)){s.push(t);continue}cambio=true;if(todo)continue;
  const D=[];o.P.forEach((q,i)=>{if(i){const a=o.P[i-1],k=Math.ceil(Math.hypot(q[0]-a[0],q[1]-a[1])/1.5);for(let j=1;j<k;j++)D.push([a[0]+(q[0]-a[0])*j/k,a[1]+(q[1]-a[1])*j/k,a[2]+(q[2]-a[2])*j/k])}D.push(q)});
  let g=[];const sale=()=>{if(g.length>1){const f=[g[0]];g.forEach((q,i)=>{const u=f[f.length-1];if(i&&(Math.hypot(q[0]-u[0],q[1]-u[1])>=1.7||i===g.length-1))f.push(q)});s.push(tJunta(o.t,o.ci,o.g,f))}g=[]};
  D.forEach(q=>{if(Math.hypot(q[0]-p[0],q[1]-p[1])<r+o.g*.3)sale();else g.push(q)});sale()}
 return cambio?s:l}
const tAdentro=(p,z)=>{let d=false;for(let i=0,j=z.length-1;i<z.length;j=i++){const a=z[i],b=z[j];if(a[1]>p[1]!==b[1]>p[1]&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])d=!d}return d};
/* lo que rodeaste pasa a ser una cosa pegada: se mueve, se gira y se agranda como un sticker */
function tLazo(l,z){const van=[],quedan=[];l.forEach(t=>{const o=tAbre(t);(o.P.filter(p=>tAdentro(p,z)).length>=o.P.length*.55?van:quedan).push(t)});if(!van.length)return null;const O=van.map(tAbre),m=8;
 const x0=Math.min(...O.map(o=>o.x0-o.g/2))-m,y0=Math.min(...O.map(o=>o.y0-o.g/2))-m,w=Math.max(...O.map(o=>o.x1+o.g/2))+m-x0,h=Math.max(...O.map(o=>o.y1+o.g/2))+m-y0;
 return{quedan,it:{t:'tr',x:+(x0+w/2).toFixed(1),y:+(y0+h/2).toFixed(1),w:+w.toFixed(1),w0:+w.toFixed(1),h0:+h.toFixed(1),r:0,tz:O.map(o=>tJunta(o.t,o.ci,o.g,o.P.map(q=>[q[0]-x0,q[1]-y0,q[2]]),o.id))}}}
/* lienzos */
const tDpr=()=>Math.min(2.5,window.devicePixelRatio||1);
function tLienzo(c,w,h){const k=Math.min(tDpr(),Math.sqrt(14e6/Math.max(1,w*h))),W=Math.round(w*k),H=Math.round(h*k);if(c.width!==W||c.height!==H){c.width=W;c.height=H;c._t=null}return c.getContext('2d')}
function tPinta(c,l,ancho,alto,W){if(!ancho)return;alto=alto||JH;W=W||JW;const x=tLienzo(c,ancho,ancho*alto/W),k=c.width/W,v=c._t;if(v===l)return;x.setTransform(k,0,0,k,0,0);
 if(v&&l.length===v.length+1&&(!v.length||v[v.length-1]===l[l.length-2]))tDibuja(x,tAbre(l[l.length-1]));else{x.clearRect(0,0,W,alto);l.forEach(t=>tDibuja(x,tAbre(t)))}c._t=l}
/* escribir con lápiz, dedo o mouse sobre un papel. Lo usan la página del journal y las hojas de notas.
   o: pg papel, cv y vivo lienzos, alto() en unidades, lee() trazos, pone(nuevos,antes), pinta(), barra(), mov(bool), lazo(r) si se puede rodear */
function tMano(o){const pg=o.pg,U=o.w||JW,cy=new Map(),cx=new Map();let g=null,penT=0,ult='';
 const pos=e=>{const r=pg.getBoundingClientRect(),k=r.width/U;return[(e.clientX-r.left)/k,(e.clientY-r.top)/k]},H=()=>o.alto?o.alto():JH;
 const lienzo=()=>{const w=pg.clientWidth,x=tLienzo(o.vivo,w,w*H()/U),k=o.vivo.width/U;x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,U,H());return x};
 const herr=()=>o.lazo||jrM.h!=='lazo'?jrM.h:'lap',fuerza=e=>.12+.88*Math.pow(e.pressure,.75);
 const suma=e=>{const p=pos(e),P=g.P,u=P[P.length-1],pen=g.tipo==='pen';g.punta=p;const s=pen?.68:.5,q=[u[0]+(p[0]-u[0])*s,u[1]+(p[1]-u[1])*s],d=Math.hypot(q[0]-u[0],q[1]-u[1]);if(d<1.8||P.length>4000)return;
  let pr;if(pen&&e.pressure>0)pr=fuerza(e);else{const dt=Math.max(1,e.timeStamp-g.t0);pr=.68-Math.min(.3,d/dt*.22)}g.t0=e.timeStamp;P.push([q[0],q[1],u[2]+(pr-u[2])*.4])};
 const trazo=()=>({t:g.h==='res'?'r':'l',c:(g.h==='res'?TRES:TCOL)[jrM[g.h].c],g:jrM[g.h].g,P:g.punta?[...g.P,[g.punta[0],g.punta[1],g.P[g.P.length-1][2]]]:g.P});
 const goma=p=>{const r=jrM.goma.g,u=g.u||p,n=Math.max(1,Math.ceil(Math.hypot(p[0]-u[0],p[1]-u[1])/(r*.6)));for(let i=1;i<=n;i++)g.l=tBorra(g.l,[u[0]+(p[0]-u[0])*i/n,u[1]+(p[1]-u[1])*i/n],r,jrM.goma.todo);g.u=p;tPinta(o.cv,g.l,pg.clientWidth,H(),U);const x=lienzo();x.lineWidth=1.2;x.strokeStyle='#6e665c';x.beginPath();x.arc(p[0],p[1],r,0,7);x.stroke()};
 const lazo=()=>{const x=lienzo();x.lineWidth=2;x.setLineDash([7,6]);x.strokeStyle='#3a56d4';x.beginPath();g.P.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke();x.setLineDash([])};
 const suelta=()=>{g=null;o.mov(false)},corta=()=>{if(g&&g.m==='tinta'){const h=g.h;suelta();lienzo();if(h==='goma')o.pinta()}else suelta()};
 const medio=(c=cy)=>{const l=[...c.values()];return l.reduce((a,b)=>a+b,0)/(l.length||1)};
 /* en Safari el lápiz también corre la hoja: se frena acá, y la palma apoyada mientras se escribe tampoco la mueve */
 const frena=e=>{if(!o.on()||!e.cancelable)return;const st=[...(e.changedTouches||[])].some(t=>t.touchType==='stylus');if(st||ult==='pen'&&Date.now()-penT<600||g&&g.tipo==='pen')e.preventDefault()};
 pg.addEventListener('touchstart',frena,{passive:false});pg.addEventListener('touchmove',frena,{passive:false});
 return{pos,ocupada:()=>!!g,
  baja(e){const p=pos(e),pen=e.pointerType==='pen',dedo=e.pointerType==='touch';ult=e.pointerType;if(dedo){cy.set(e.pointerId,e.clientY);cx.set(e.pointerId,e.clientX)}
   if(pen){penT=Date.now();if(!jrM.lapiz){jrM.lapiz=true;jrM.dedo=false;jrMG();corta();cy.clear();cx.clear();o.pinta();o.barra();toast('Vi tu lápiz: ahora escribe solo el lápiz y con el dedo movés la hoja')}else if(g&&g.tipo!=='pen')corta()}
   if(dedo&&(!jrM.dedo||g&&g.tipo==='pen'||Date.now()-penT<600)){cy.delete(e.pointerId);cx.delete(e.pointerId);return}
   if(dedo&&cy.size>1){corta();g={m:'corre',y:medio(),x:medio(cx)};return}
   if(g)return;e.preventDefault();try{pg.setPointerCapture(e.pointerId)}catch(_){}
   const h=e.buttons&32?'goma':herr();g={m:'tinta',h,tipo:e.pointerType,id:e.pointerId,t0:e.timeStamp,P:[[p[0],p[1],pen&&e.pressure>0?fuerza(e):.6]]};o.mov(true);
   if(h==='goma'){g.antes=g.l=o.lee();goma(p)}else if(h==='lazo')lazo();else tDibuja(lienzo(),trazo())},
  mueve(e){if(!g)return false;if(g.m==='corre'){if(!cy.has(e.pointerId))return true;cy.set(e.pointerId,e.clientY);cx.set(e.pointerId,e.clientX);const y=medio(),x=medio(cx);if(!o.quieto){window.scrollBy(0,g.y-y);if(o.w)pg.parentElement.scrollLeft+=g.x-x}g.y=y;g.x=x;return true}
   if(e.pointerId!==g.id)return true;if(e.pointerType==='pen')penT=Date.now();const l=e.getCoalescedEvents?e.getCoalescedEvents():[],E=l.length?l:[e];
   if(g.h==='goma')E.forEach(x=>goma(pos(x)));else if(g.h==='lazo'){g.P.push(pos(e));lazo()}else{E.forEach(suma);tDibuja(lienzo(),trazo())}return true},
  sube(e){cy.delete(e.pointerId);cx.delete(e.pointerId);if(e.pointerType==='pen')penT=Date.now();if(!g)return false;if(g.m==='corre'){if(!cy.size)suelta();else{g.y=medio();g.x=medio(cx)}return true}if(e.pointerId!==g.id)return true;
   const h=g,t=h.h==='lap'||h.h==='res'?trazo():null;suelta();lienzo();
   if(h.h==='goma'){if(h.l!==h.antes)o.pone(h.l,h.antes);else o.pinta();return true}
   if(e.type==='pointercancel'&&h.tipo==='touch'){o.pinta();return true}
   if(h.h==='lazo'){const r=h.P.length>5&&tLazo(o.lee(),h.P);if(r)o.lazo(r);else{o.pinta();toast('Rodeá con una vuelta algo que hayas escrito')}return true}
   if(h.P.length===1&&h.punta&&Math.hypot(h.punta[0]-h.P[0][0],h.punta[1]-h.P[0][1])<1.5)t.P=h.P;
   const l=o.lee();o.pone([...l,tJunta(t.t,jrM[h.h].c,t.g,t.P)],l);return true}}}
/* ---------- notas: escribir como en un documento ----------
   Se guardan como texto común, un renglón por bloque, con marcas que también se leen bien sin formato:
   '# título', '- lista', '1. lista', '[ ] para hacer', '[x] hecho', '---', **negrita**, *cursiva*, ==resaltado==.
   Así una versión anterior de la app muestra y guarda el mismo texto sin perder nada, y al juntar dos aparatos se compara renglón por renglón.
   Un bloque es {t:tipo, n:sangría, x:tildado, k:número, s:texto, m:[marcas de cada letra]}. Marcas: 1 negrita, 2 cursiva, 4 resaltado. */
const NT=(()=>{
 const ZW=/[\u200b\ufeff]/g,WJ='\u2060',LET=/[\p{L}\p{N}]/u;
 const BQ=/^(\s*)(?:([-*•])[ \t]+(?:\[( |x|X)?\][ \t]+)?|(\d{1,4})[.)][ \t]+|\[( |x|X)?\](?:[ \t]+|$)|(#{1,3})[ \t]+|(-{3,})[ \t]*$)/;
 const LIS={ul:1,ol:1,ck:1};
 // letras y marcas de un renglón
 function lee(r){const T=[],n=r.length;let i=0;
  while(i<n){const c=r[i];
   if(c==='\\'&&(r[i+1]==='*'||r[i+1]==='=')){T.push({c:r[i+1]});i+=2;continue}
   if(c==='*'||c==='='){let j=i;while(r[j]===c)j++;const l=j-i;
    if(c==='*'?l<=3:l===2){const a=r[i-1],z=r[j],ab=z!==undefined&&!/\s/.test(z),ci=a!==undefined&&!/\s/.test(a),la=a!==undefined&&LET.test(a),lz=z!==undefined&&LET.test(z);
     T.push({q:c,l,ab,ci,ai:ab&&!la,cc:ci&&!lz,u:0});i=j;continue}
    while(i<j){T.push({c});i++}continue}
   if(c===WJ&&(r[i+1]==='*'||r[i-1]==='*')){T.push({w:1});i++;continue}
   T.push({c});i++}
  const M=T.map(()=>0);
  for(const [b,si,ab,ci] of [[1,t=>t.q==='*'&&t.l>=2,'ab','ci'],[2,t=>t.q==='*'&&t.l!==2,'ai','cc'],[4,t=>t.q==='=','ab','ci']]){let o=-1;
   for(let k=0;k<T.length;k++){const t=T[k];if(!t.q||!si(t))continue;
    if(o>=0&&t[ci]&&k>o+1){for(let y=o+1;y<k;y++)M[y]|=b;T[o].u|=b;t.u|=b;o=-1}else if(t[ab])o=k}}
  let s='';const m=[];
  T.forEach((t,k)=>{if(t.w)return;if(!t.q){s+=t.c;for(let y=0;y<t.c.length;y++)m.push(M[k]);return}
   const sobra=t.l-(t.u&1?2:0)-(t.u&2?1:0)-(t.u&4?2:0);for(let y=0;y<sobra;y++){s+=t.q;m.push(M[k])}});
  return{s,m}}
 // sin marcas en los espacios de los bordes: así quedan pegadas a las palabras
 function prolija(s,m){m=m.slice(0,s.length);while(m.length<s.length)m.push(0);
  for(const b of [1,2,4])for(let i=0;i<s.length;){if(!(m[i]&b)){i++;continue}let j=i;while(j<s.length&&m[j]&b)j++;let a=i,z=j;while(a<z&&/\s/.test(s[a]))m[a++]&=~b;while(z>a&&/\s/.test(s[z-1]))m[--z]&=~b;i=j}
  return m}
 const mismo=(a,s,m)=>a.s===s&&a.m.join()===m.join();
 function escribe(s,m){m=prolija(s,m);if(!m.some(x=>x)){if(lee(s).m.every(x=>!x)&&lee(s).s===s)return s}
  const arma=esc=>{let r='';for(let i=0;i<=s.length;i++){const d=(m[i-1]||0)^(m[i]||0);
    if(d){const q=(d&1?'**':'')+(d&2?'*':'');let h=d&4?'==':'';const abre=(m[i]||0)&4,wj=d&2;
     const a=s[i-1],z=s[i];let e=q;if(wj&&a!==undefined&&LET.test(a)&&(m[i]||0)&2&&!(h&&!abre))e=WJ+e;if(wj&&z!==undefined&&LET.test(z)&&!((m[i]||0)&2)&&!(h&&abre))e=e+WJ;
     r+=h?(abre?e+h:h+e):e}
    if(i<s.length){const c=s[i];r+=esc&&(c==='*'||c==='=')?'\\'+c:c}}return r};
  let r=arma(false);if(mismo(lee(r),s,m))return r;r=arma(true);if(mismo(lee(r),s,m))return r;
  // un caso muy rebuscado: antes de guardar algo distinto de lo que se ve, se deja sin marcas
  const e=s.replace(/[*=]/g,'\\$&');return mismo(lee(e),s,m.map(()=>0))?e:s}
 function linea(raw){const g=/^\\+/.exec(raw);if(g&&BQ.test(raw.slice(g[0].length)))return con({t:'p',...lee(raw.slice(1))},raw);
  const q=BQ.exec(raw);if(!q)return con({t:'p',...lee(raw)},raw);
  const n=Math.min(6,Math.ceil(q[1].replace(/\t/g,'  ').length/2)),R=lee(raw.slice(q[0].length).replace(/^\u200b/,''));
  if(q[7])return con({t:'hr',s:'',m:[]},raw);if(q[6])return con({t:'h'+q[6].length,...R},raw);
  if(q[2]&&!/\[/.test(q[0]))return con({t:'ul',n,...R},raw);if(q[4])return con({t:'ol',n,k:+q[4],...R},raw);
  return con({t:'ck',n,x:/x/i.test(q[3]||q[5]||''),...R},raw)}
 function sola(b){if(b.t==='hr')return'---';const r=escribe(b.s,b.m),n='  '.repeat(b.n||0);
  if(b.t==='ul')return n+'- '+(/^\s*\[( |x|X)?\]([ \t]|$)/.test(r)?'\u200b'+r:r);if(b.t==='ol')return n+(b.k||1)+'. '+r;if(b.t==='ck')return n+(b.x?'[x] ':'[ ] ')+r;
  if(b.t[0]==='h')return'#'.repeat(+b.t[1])+' '+r;const g=/^\\*/.exec(r)[0].length;return BQ.test(r.slice(g))?'\\'+r:r}
 // un renglón que nadie tocó se guarda igual a como estaba
 function con(b,raw){b.raw=raw;b.can=sola(b);return b}
 // los números siguen solos; g es lo que se saltea si ya venía escrito así (1, 2, 5)
 function numera(B,ini){const q=[];for(const b of B){if(!LIS[b.t]){q.length=0;continue}const n=b.n||0;q.length=n+1;if(b.t==='ol'){if(q[n]===undefined)b.k=b.k||1;else{if(ini)b.g=Math.max(0,b.k-q[n]-1);b.k=q[n]+1+(b.g||0)}q[n]=b.k}else q[n]=undefined}return B}
 const abre=t=>numera(String(t||'').replace(/\r\n?/g,'\n').split('\n').map(linea),true);
 const cierra=B=>numera(B).map(b=>{const c=sola(b);return b.can===c&&b.raw!==undefined?b.raw:c}).join('\n');
 const vac=(o)=>({t:'p',s:'',m:[],...o});

 // ---- dibujar y leer de la pantalla
 const H=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 function html(b){if(b.t==='hr')return'<div class="bl" data-t="hr" contenteditable="false"><hr></div>';let h='';
  for(let i=0;i<b.s.length;){let j=i;while(j<b.s.length&&(b.m[j]||0)===(b.m[i]||0))j++;let x=H(b.s.slice(i,j)),k=b.m[i]||0;if(k&2)x='<i>'+x+'</i>';if(k&1)x='<b>'+x+'</b>';if(k&4)x='<mark>'+x+'</mark>';h+=x;i=j}
  return`<div class="bl" data-t="${b.t}"${LIS[b.t]?` data-n="${b.n||0}"`:''}${b.t==='ol'?` data-k="${b.k||1}"${b.g?` data-g="${b.g}"`:''}`:''}${b.t==='ck'?` data-x="${b.x?1:0}"`:''}>${h||'<br>'}</div>`}
 function pinta(ed,B){numera(B);if(!B.length)B.push(vac());const nue=B.map(html),v=[...ed.childNodes],ig=(n,h)=>n.nodeType===1&&n.outerHTML===h;let a=0,z=0;
  while(a<v.length&&a<nue.length&&ig(v[a],nue[a]))a++;while(z<v.length-a&&z<nue.length-a&&ig(v[v.length-1-z],nue[nue.length-1-z]))z++;
  v.slice(a,v.length-z).forEach(n=>n.remove());const t=document.createElement('template');t.innerHTML=nue.slice(a,nue.length-z).join('');ed.insertBefore(t.content,ed.childNodes[a]||null);
  [...ed.children].forEach((e,i)=>{e._r=B[i].raw===undefined?null:[B[i].can,B[i].raw]});ed.classList.toggle('vacio',B.length===1&&B[0].t==='p'&&!B[0].s)}
 const marca=n=>/^(B|STRONG)$/.test(n.nodeName)?1:/^(I|EM)$/.test(n.nodeName)?2:n.nodeName==='MARK'?4:0;
 const sigue=y=>{for(;y&&!(y.classList&&y.classList.contains('bl'));y=y.parentNode)for(let w=y.nextSibling;w;w=w.nextSibling)if(w.textContent.replace(ZW,'')||w.nodeName==='BR')return true;return false};
 function leeEd(ed){const B=[];let suelto=null;
  const de=e=>{const t=e.dataset.t||'p',b=vac({t});if(LIS[t])b.n=+e.dataset.n||0;if(t==='ol'){b.k=+e.dataset.k||1;b.g=+e.dataset.g||0}if(t==='ck')b.x=e.dataset.x==='1';if(e._r)[b.can,b.raw]=e._r;return b};
  const mete=(b,n,k)=>{let q=b;for(const c of n.childNodes){if(c.nodeType===3){const s=c.data.replace(ZW,'').replace(/\u00a0/g,' ').replace(/\n/g,' ');q.s+=s;for(let i=0;i<s.length;i++)q.m.push(k)}
    else if(c.nodeType!==1)continue;else if(c.nodeName==='BR'){if(sigue(c)){q=vac();B.push(q)}}
    else if(/^(DIV|P|LI|UL|OL|H[1-6])$/.test(c.nodeName)){if(q.s){q=vac();B.push(q)}q=mete(q,c,0)}else q=mete(q,c,k|marca(c))}return q};
  for(const c of ed.childNodes){if(c.nodeType===1&&/^(DIV|P|UL|OL|LI|H[1-6])$/.test(c.nodeName)){suelto=null;const b=de(c);B.push(b);if(b.t!=='hr')mete(b,c,0)}
   else if(c.nodeType===1||(c.nodeType===3&&c.data.replace(ZW,''))){if(c.nodeName==='BR')continue;if(!suelto){suelto=vac();B.push(suelto)}const f=document.createElement('span');f.append(c.cloneNode(true));mete(suelto,f,0)}}
  if(!B.length)B.push(vac());return B}
 // ¿el navegador dejó algo fuera de lugar?
 const sano=ed=>!!ed.firstChild&&[...ed.childNodes].every(c=>c.nodeType===1&&c.classList.contains('bl')&&c.dataset.t&&(c.dataset.t==='hr'||(c.firstChild&&!c.querySelector('div,p,ul,ol,li,span,font,img,a,h1,h2,h3,style')&&(c.textContent.replace(ZW,'')?true:!!c.querySelector('br')||/\u200b/.test(c.textContent)))));

 // ---- dónde está el cursor: [bloque, letra]
 function punto(ed,nodo,off){let bl=nodo,h=ed.children;if(nodo===ed){if(!h.length)return[0,0];if(off>=h.length)return[h.length-1,1e9];return[[...h].indexOf(ed.childNodes[off]),0]}
  while(bl&&bl.parentNode!==ed)bl=bl.parentNode;if(!bl)return null;const r=document.createRange();r.selectNodeContents(bl);try{r.setEnd(nodo,off)}catch(e){return null}return[Math.max(0,[...h].indexOf(bl)),r.toString().replace(ZW,'').length]}
 function sel(ed){const s=getSelection();if(!s||!s.rangeCount||!ed.contains(s.anchorNode)||!ed.contains(s.focusNode))return null;const a=punto(ed,s.anchorNode,s.anchorOffset),f=punto(ed,s.focusNode,s.focusOffset);if(!a||!f)return null;
  const L=i=>{const e=ed.children[i];return e?e.textContent.replace(ZW,'').length:0};a[1]=Math.min(a[1],L(a[0]));f[1]=Math.min(f[1],L(f[0]));const at=f[0]<a[0]||(f[0]===a[0]&&f[1]<a[1]);return{a:at?f:a,z:at?a:f,at}}
 function lugar(ed,[i,o],zw){const e=ed.children[Math.max(0,Math.min(i,ed.children.length-1))];if(!e)return[ed,0];if(e.dataset.t==='hr')return[ed,[...ed.childNodes].indexOf(e)];
  const w=document.createTreeWalker(e,4);let n,ult=null;while(n=w.nextNode()){if(zw){const y=n.data.indexOf('\u200b');if(y>=0)return[n,y+1]}const l=n.data.replace(ZW,'').length;if(!zw&&o<=l){let x=0,c=0;while(c<o){if(!/[\u200b\ufeff]/.test(n.data[x]))c++;x++}return[n,x]}if(!zw)o-=l;ult=n}
  return ult?[ult,ult.data.length]:[e,0]}
 function pon(ed,s,zw){const g=getSelection();if(!g)return;const a=lugar(ed,s.a,zw),z=s.z&&(s.z[0]!==s.a[0]||s.z[1]!==s.a[1])?lugar(ed,s.z):a;try{const[p,q]=s.at?[z,a]:[a,z];g.setBaseAndExtent(p[0],p[1],q[0],q[1])}catch(e){}}

 // ---- cambios sobre los bloques: reciben los bloques y la selección, y devuelven dónde queda el cursor
 const corta=(b,i,j)=>({s:b.s.slice(i,j),m:b.m.slice(i,j)}),une=(b,c)=>{b.s+=c.s;b.m=b.m.concat(c.m)};
 const uno=(i,o)=>({a:[i,o],z:[i,o]}),hay=s=>s.a[0]!==s.z[0]||s.a[1]!==s.z[1];
 function borra(B,s){if(!hay(s))return uno(...s.a);const[i,o]=s.a,[j,p]=s.z,b=B[i],c=B[j];
  if(b.t==='hr'){Object.assign(b,{t:'p',s:'',m:[]});delete b.raw}const cola=c.t==='hr'?{s:'',m:[]}:corta(c,p);b.s=b.s.slice(0,o);b.m=b.m.slice(0,o);une(b,cola);B.splice(i+1,j-i);return uno(i,o)}
 function enter(B,s){s=borra(B,s);const[i,o]=s.a,b=B[i];if(b.t==='hr'){B.splice(i+1,0,vac());return uno(i+1,0)}
  if(LIS[b.t]&&!b.s){if(b.n>0)b.n--;else{b.t='p';delete b.n}return uno(i,0)}
  if(b.t==='p'&&/^(-{3,}|—-|\*{3})$/.test(b.s)&&o===b.s.length){B[i]=vac({t:'hr'});B.splice(i+1,0,vac());return uno(i+1,0)}
  if(o===0&&b.s){B.splice(i,0,vac(LIS[b.t]?{t:b.t,n:b.n,k:b.k,x:false}:{}));if(b.t==='ol')B[i+1].k=undefined;return uno(i+1,0)}
  const c=vac(LIS[b.t]?{t:b.t,n:b.n,x:false}:{});une(c,corta(b,o));b.s=b.s.slice(0,o);b.m=b.m.slice(0,o);B.splice(i+1,0,c);return uno(i+1,0)}
 function atras(B,s){const[i]=s.a,b=B[i];if(b.t!=='p'){if(LIS[b.t]&&b.n>0){b.n--;return uno(i,0)}B[i]=vac({s:b.s,m:b.m});return uno(i,0)}
  if(!i)return uno(0,0);const p=B[i-1];if(p.t==='hr'){B.splice(i-1,1);return uno(i-1,0)}const o=p.s.length;if(!p.s&&p.t==='p'){B.splice(i-1,1);return uno(i-1,0)}une(p,b);B.splice(i,1);return uno(i-1,o)}
 function adelante(B,s){const[i,o]=s.a,b=B[i],c=B[i+1];if(!c)return uno(i,o);if(c.t!=='hr'){if(!b.s&&b.t==='p'){B.splice(i,1);return uno(i,0)}une(b,c)}B.splice(i+1,1);return uno(i,o)}
 function tipo(B,s,t){const L=B.slice(s.a[0],s.z[0]+1).filter(b=>b.t!=='hr');if(!L.length)return s;const ya=L.every(b=>b.t===t);
  L.forEach((b,i)=>{const n=b.n||0;b.t=ya?'p':t;delete b.k;delete b.g;if(LIS[b.t])b.n=LIS[t]?n:0;else delete b.n;if(b.t==='ck')b.x=!!b.x;else delete b.x});if(!ya&&t==='ol')L[0].k=undefined;return s}
 function raya(B,s){const i=s.z[0],b=B[i];if(b.t==='p'&&!b.s){B[i]=vac({t:'hr'});B.splice(i+1,0,vac());return uno(i+1,0)}B.splice(i+1,0,vac({t:'hr'}));if(!B[i+2])B.push(vac());return uno(i+2,0)}
 function sangra(B,s,d){for(let i=s.a[0];i<=s.z[0];i++){const b=B[i],p=B[i-1];if(!LIS[b.t])continue;const mx=p&&LIS[p.t]?(p.n||0)+1:0;b.n=d>0?Math.min(6,Math.max(b.n||0,Math.min((b.n||0)+1,mx))):Math.max(0,(b.n||0)-1);if(b.t==='ol')b.k=undefined}return s}
 function pinceles(B,s,k){const Z=[];for(let i=s.a[0];i<=s.z[0];i++){const b=B[i],a=i===s.a[0]?s.a[1]:0,z=i===s.z[0]?s.z[1]:b.s.length;for(let j=a;j<z;j++)if(b.s[j].trim())Z.push([b,j])}const ya=Z.length&&Z.every(([b,j])=>b.m[j]&k);
  for(let i=s.a[0];i<=s.z[0];i++){const b=B[i],a=i===s.a[0]?s.a[1]:0,z=i===s.z[0]?s.z[1]:b.s.length;for(let j=a;j<z;j++)b.m[j]=ya?(b.m[j]||0)&~k:(b.m[j]||0)|k}return s}
 function pega(B,s,L){if(!L.length)return s;s=borra(B,s);const[i,o]=s.a,b=B[i];if(b.t==='hr'){B.splice(i+1,0,vac());return pega(B,uno(i+1,0),L)}
  L=L.map(x=>({...x,m:x.m.slice()}));const cola=corta(b,o),p=L[0];
  if(L.length===1&&(p.t==='p'||b.s)&&p.t!=='hr'){b.s=b.s.slice(0,o)+p.s+cola.s;b.m=b.m.slice(0,o).concat(p.m,cola.m);return uno(i,o+p.s.length)}
  b.s=b.s.slice(0,o);b.m=b.m.slice(0,o);let N;if(!b.s&&(b.t==='p'||p.t!=='p'))N=L;else if(p.t==='p'||(LIS[b.t]&&b.t===p.t)){une(b,p);N=[b,...L.slice(1)]}else N=[b,...L];
  let u=N[N.length-1];if(u.t==='hr'){u=vac();N.push(u)}const q=u.s.length;une(u,cola);B.splice(i,1,...N);return uno(i+N.length-1,q)}
 // lo que se formatea solo mientras se escribe
 function solo(B,s){const[i,o]=s.a,b=B[i];if(hay(s)||b.t==='hr')return null;const a=b.s.slice(0,o);let q;
  if(b.t==='p'&&/^(---|—-)$/.test(b.s)){B[i]=vac({t:'hr'});B.splice(i+1,0,vac());return uno(i+1,0)}
  if((b.t==='p'&&(q=/^(?:([-*•])|(\d{1,3})[.)]|(#{1,3})|-?\[( |x|X)?\]) $/.exec(a)))||(b.t==='ul'&&(q=/^\[( |x|X)?\] $/.exec(a)))){
   const t=b.t==='ul'?'ck':q[1]?'ul':q[2]?'ol':q[3]?'h'+q[3].length:'ck';b.s=b.s.slice(o);b.m=b.m.slice(o);b.t=t;delete b.raw;if(LIS[t])b.n=b.n||0;if(t==='ol')b.k=+q[2];if(t==='ck')b.x=/x/i.test(a);return uno(i,0)}
  if(q=/(^|[^*=\\])(\*\*|==|\*)([^\s*=](?:[^*=]*[^\s*=])?)\2$/.exec(a)){const l=q[2].length,k=q[2]==='**'?1:q[2]==='=='?4:2,z=o-l,p=z-q[3].length-l;if(k===2&&/[\p{L}\p{N}]/u.test(q[1]))return null;
   for(let j=p+l;j<z;j++)b.m[j]=(b.m[j]||0)|k;const X=(y,n)=>{b.s=b.s.slice(0,y)+b.s.slice(y+n);b.m.splice(y,n)};X(z,l);X(p,l);const r=uno(i,z-l);r.fin=k;return r}
  return null}

 // ---- lo que se copia y se pega: solo textos, títulos, listas y marcas. Nada de estilos, imágenes ni código de afuera
 function deHTML(h){let d;try{d=new DOMParser().parseFromString(h,'text/html')}catch(e){return[]}const B=[];let c=null,esp=false;
  const NO=/^(SCRIPT|STYLE|HEAD|TITLE|META|LINK|NOSCRIPT|TEMPLATE|IFRAME|OBJECT|EMBED|SVG|CANVAS|VIDEO|AUDIO|IMG|PICTURE|BUTTON|SELECT|TEXTAREA|MATH)$/,BL=/^(P|DIV|SECTION|ARTICLE|HEADER|FOOTER|MAIN|ASIDE|NAV|BLOCKQUOTE|PRE|H[1-6]|UL|OL|LI|TABLE|TBODY|THEAD|TFOOT|TR|DL|DT|DD|FIGURE|FIGCAPTION|ADDRESS|FORM|FIELDSET|DETAILS|SUMMARY)$/;
  const cie=()=>{if(c){while(/\s$/.test(c.s)){c.s=c.s.slice(0,-1);c.m.pop()}if(c.s||c.fijo)B.push(c)}c=null;esp=false};
  const nu=o=>{cie();c=vac(o)};
  const tx=(s,k,pre)=>{s=s.replace(ZW,'').replace(/\u2060/g,'').replace(/\u00a0/g,' ');for(const ch of s){if(!pre&&/[ \t\n\r\f]/.test(ch)){if(c&&c.s)esp=true;continue}if(pre&&ch==='\n'){nu({});continue}if(ch==='\r')continue;if(!c)c=vac();if(esp){c.s+=' ';c.m.push(c.m[c.m.length-1]&k);esp=false}c.s+=ch;for(let i=0;i<ch.length;i++)c.m.push(c.t[0]==='h'?k&~1:k)}};
  const vivo=v=>{const q=/rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(v||''),x=q?[+q[1],+q[2],+q[3]]:/^#([\da-f]{6})/i.test(v||'')?[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)):/^(yellow|lime|aqua|cyan|pink|gold)/i.test(v||'')?[255,255,0]:null;return!!x&&Math.max(...x)>170&&Math.max(...x)-Math.min(...x)>45};
  const an=(n,k,li,pre)=>{for(const e of n.childNodes){if(e.nodeType===3){tx(e.data,k,pre);continue}if(e.nodeType!==1)continue;const T=e.nodeName.toUpperCase(),st=e.getAttribute('style')||'';
    if(NO.test(T)||/mso-list:\s*ignore/i.test(st)||/display:\s*none/i.test(st))continue;if(T==='INPUT'){if(/checkbox/i.test(e.type)&&c&&c.li){c.t='ck';c.x=e.hasAttribute('checked');delete c.k}continue}
    if(T==='BR'){if(c&&c.s)nu({});else{cie();B.push(vac())}continue}if(T==='HR'){cie();B.push(vac({t:'hr'}));continue}
    let q=k;const fw=/font-weight:\s*(\w+)/i.exec(st),fs=/font-style:\s*(\w+)/i.exec(st),bg=/background(?:-color)?:\s*([^;]+)/i.exec(st);
    if(T==='B'||T==='STRONG')q|=1;if(T==='I'||T==='EM'||T==='CITE')q|=2;if(T==='MARK')q|=4;if(fw)q=/bold|[6-9]00/.test(fw[1])?q|1:/normal|[1-4]00/.test(fw[1])?q&~1:q;if(fs)q=/italic|oblique/.test(fs[1])?q|2:/normal/.test(fs[1])?q&~2:q;if(bg&&/^(SPAN|FONT|A|B|I|EM|STRONG|U)$/.test(T)&&vivo(bg[1]))q|=4;
    const pr=pre||T==='PRE'||/white-space:\s*pre/i.test(st);
    if(T==='TABLE'){cie();e.querySelectorAll('tr').forEach(r=>{const cs=[...r.children].map(x=>x.textContent.replace(/\s+/g,' ').trim()).filter(Boolean);if(cs.length){const s=cs.join(' | ');B.push(vac({s,m:s.split('').map(()=>0)}))}});continue}
    if(!BL.test(T)){an(e,q,li,pr);continue}
    const mso=/mso-list:\s*\S+\s+level(\d)/i.exec(st);
    if(T==='UL'||T==='OL'){const d=li?li.n+1:0;an(e,k,{t:T==='UL'?'ul':'ol',n:Math.min(6,d),k:+e.getAttribute('start')||1,pri:true},pr);cie();continue}
    if(T==='LI'||mso){let o;if(mso){const ig=[...e.querySelectorAll('[style]')].find(x=>/mso-list:\s*ignore/i.test(x.getAttribute('style')));const mk=ig?ig.textContent.trim():'';o={t:/^\(?[\da-z]{1,3}[.)]/i.test(mk)?'ol':'ul',n:Math.min(6,+mso[1]-1)}}
     else{const L=li||{t:'ul',n:0};o={t:L.t,n:L.n};if(L.t==='ol'&&L.pri){o.k=L.k;L.pri=false}const ac=e.getAttribute('aria-checked');if(ac!==null||/checkbox/.test(e.getAttribute('role')||'')){o.t='ck';o.x=ac==='true';delete o.k}}
     nu(o);c.li=true;an(e,q,li||{t:'ul',n:0},pr);cie();continue}
    if(/^H[1-6]$/.test(T)||/MsoTitle/.test(e.className)){nu({t:/MsoTitle/.test(e.className)?'h1':'h'+Math.min(3,+T[1])});an(e,k&~1,null,pr);cie();continue}
    // un párrafo dentro de un ítem de lista sigue siendo ese ítem
    if(c&&c.li&&!c.s){an(e,q,li,pr);continue}cie();const l=B.length;an(e,q,li,pr);cie();if(T==='P'&&B.length===l&&!e.querySelector('br'))B.push(vac())}};
  an(d.body||d,0,null,false);cie();
  const R=[];for(const b of B){delete b.li;delete b.fijo;{const q=b.t==='ul'&&/^\[( |x|X)?\] +/.exec(b.s);if(q){b.t='ck';b.x=/x/i.test(q[0]);b.s=b.s.slice(q[0].length);b.m=b.m.slice(q[0].length)}}if(!b.s&&b.t==='p'&&(!R.length||(!R[R.length-1].s&&R[R.length-1].t==='p')))continue;if(LIS[b.t]&&!b.s)continue;R.push(b)}
  while(R.length&&R[R.length-1].t==='p'&&!R[R.length-1].s)R.pop();return R}
 const deTexto=t=>{const B=abre(t.replace(ZW,''));while(B.length>1&&!B[B.length-1].s&&B[B.length-1].t==='p')B.pop();B.forEach(b=>{delete b.raw;delete b.can});return B};
 const recorte=(B,s)=>{const R=[];for(let i=s.a[0];i<=s.z[0];i++){const b=B[i],a=i===s.a[0]?s.a[1]:0,z=i===s.z[0]?s.z[1]:b.s.length;const parte=i===s.a[0]&&a>0;R.push(parte?vac(corta(b,a,z)):{...b,...corta(b,a,z)})}return numera(R)};
 const plano=B=>B.map(b=>b.t==='hr'?'---':'  '.repeat(b.n||0)+(b.t==='ul'?'- ':b.t==='ol'?(b.k||1)+'. ':b.t==='ck'?(b.x?'[x] ':'[ ] '):'')+b.s).join('\n');
 function aHTML(B){const I=b=>html({...b,t:'p'}).replace(/^<div[^>]*>|<\/div>$/g,'');let h='',p=[];const baja=n=>{while(p.length>n)h+='</li></'+p.pop()+'>'};
  for(const b of B){if(!LIS[b.t]){baja(0);h+=b.t==='hr'?'<hr>':b.t==='p'?'<p>'+I(b)+'</p>':'<'+b.t+'>'+I(b)+'</'+b.t+'>';continue}
   const n=(b.n||0)+1,T=b.t==='ol'?'ol':'ul';baja(n);if(p.length===n&&p[n-1]!==T)baja(n-1);if(p.length===n)h+='</li>';while(p.length<n){h+='<'+T+(T==='ol'&&b.k>1?` start="${b.k}"`:'')+'>';p.push(T);if(p.length<n)h+='<li>'}h+='<li>'+(b.t==='ck'?`<input type="checkbox"${b.x?' checked':''}> `:'')+I(b)}
  baja(0);return h}
 return{lee,escribe,abre,cierra,html,pinta,leeEd,sano,sel,pon,uno,hay,borra,enter,atras,adelante,tipo,raya,sangra,pinceles,pega,solo,deHTML,deTexto,recorte,plano,aHTML,vac,LIS,ZW,numera}
})();

/* el lugar para escribir: ntEditor(al cambiar) da {el, barra, pone(texto), texto(), foco(), sel} */
const NT_B=[['h1','<b class="g1">T</b>','Título'],['h2','<b class="g2">T</b>','Subtítulo'],0,['neg','<b>N</b>','Negrita'],['cur','<i>C</i>','Cursiva'],['res','ic:resalta','Resaltar'],0,['ul','ic:vin','Lista'],['ol','ic:num','Lista con números'],['ck','ic:tic','Casilleros para tildar'],['men','ic:desang','Menos sangría'],['mas','ic:sang','Más sangría'],['hr','ic:raya','Línea'],0,['des','ic:undo','Deshacer'],['reh','ic:redo','Rehacer']];
function ntEditor(avisa){
 const ed=document.createElement('div'),bar=document.createElement('div');ed.className='ed';ed.contentEditable='true';ed.tabIndex=0;ed.spellcheck=true;ed.setAttribute('role','textbox');ed.setAttribute('aria-multiline','true');ed.setAttribute('aria-label','Notas');ed.setAttribute('autocapitalize','sentences');
 bar.className='ed-b';bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Formato');bar.innerHTML=NT_B.map(b=>b?`<button type="button" data-ed="${b[0]}" title="${b[2]}" aria-label="${b[2]}">${b[1].startsWith('ic:')?ic(b[1].slice(3)):b[1]}</button>`:'<i class="sep"></i>').join('');
 let cur='',U=[],D=[],hora=0,clase='',comp=false,s0=null;const E={el:ed,barra:bar,foco:false};
 const lee=()=>NT.leeEd(ed),foto=()=>({t:cur,s:NT.sel(ed)||s0||NT.uno(0,0)});
 // un paso de Deshacer por tanda de escritura, y uno por cada cambio de formato
 const antes=c=>{const a=Date.now();if(c==='tipea'&&clase===c&&a-hora<1200){hora=a;return}hora=a;clase=c;const f=foto();if(U.length&&U[U.length-1].t===f.t)U[U.length-1]=f;else U.push(f);if(U.length>120)U.shift();D=[]};
 const listo=()=>{const t=NT.cierra(lee());ed.classList.toggle('vacio',!t&&ed.children.length===1&&ed.firstElementChild.dataset.t==='p');if(t!==cur){cur=t;avisa()}boton()};
 const largo=B=>B.reduce((a,b)=>a+b.s.length+4,0);
 const cambia=(f,c)=>{const s=NT.sel(ed)||s0;if(!s)return;antes(c||'forma');const B=lee(),r=f(B,s)||s;if(largo(B)>60000){U.pop();toast('Es demasiado largo para una sola nota.');return}NT.pinta(ed,B);NT.pon(ed,r);s0=r;listo();ver()};
 const ver=()=>{const s=NT.sel(ed),e=s&&ed.children[(s.at?s.a:s.z)[0]];if(e&&e.scrollIntoView)e.scrollIntoView({block:'nearest'})};
 const vuelve=(de,a)=>{if(de===U&&U.length&&U[U.length-1].t===cur)U.pop();const f=de.pop();if(!f)return;a.push(foto());clase='';NT.pinta(ed,NT.abre(f.t));NT.pon(ed,f.s);s0=f.s;listo();ver()};
 const marcasEn=()=>{const g=getSelection();let n=g&&g.focusNode,k=0;while(n&&n!==ed){k|=/^(B|STRONG)$/.test(n.nodeName)?1:/^(I|EM)$/.test(n.nodeName)?2:n.nodeName==='MARK'?4:0;n=n.parentNode}return k};
 function pincel(k){const s=NT.sel(ed)||s0;if(!s)return;if(NT.hay(s)){cambia((B,s)=>NT.pinceles(B,s,k));return}
  // sin nada elegido: lo próximo que se escriba sale con esa marca
  const B=lee(),[i,o]=s.a,b=B[i];if(b.t==='hr')return;const m=marcasEn()^k;b.s=b.s.slice(0,o)+'\u200b'+b.s.slice(o);b.m.splice(o,0,m);NT.pinta(ed,B);NT.pon(ed,s,true);ed.classList.remove('vacio');boton()}
 function boton(){const s=NT.sel(ed),e=s&&ed.children[s.a[0]],t=e&&e.dataset.t,k=s?marcasEn():0;bar.querySelectorAll('[data-ed]').forEach(b=>{const a=b.dataset.ed,p=a==='neg'?!!(k&1):a==='cur'?!!(k&2):a==='res'?!!(k&4):/^(h1|h2|ul|ol|ck)$/.test(a)?t===a:null;if(p!==null)b.setAttribute('aria-pressed',p);if(a==='des')b.disabled=!U.length;if(a==='reh')b.disabled=!D.length})}
 const hace=a=>{if(!ed.contains(document.activeElement)){ed.focus({preventScroll:true});NT.pon(ed,s0||fin())}
  if(a==='neg'||a==='cur'||a==='res')pincel(a==='neg'?1:a==='cur'?2:4);else if(a==='des')vuelve(U,D);else if(a==='reh')vuelve(D,U);else if(a==='hr')cambia(NT.raya);else if(a==='mas'||a==='men')cambia((B,s)=>{if(a==='mas')for(let i=s.a[0];i<=s.z[0];i++)if(B[i].t==='p'&&s.a[0]===s.z[0]&&!B[i].s)return NT.tipo(B,s,'ul');return NT.sangra(B,s,a==='mas'?1:-1)});else cambia((B,s)=>NT.tipo(B,s,a))};
 const fin=()=>{const i=ed.children.length-1,e=ed.children[i];return NT.uno(Math.max(0,i),e?e.textContent.replace(NT.ZW,'').length:0)};
 ed.addEventListener('beforeinput',e=>{if(comp||e.isComposing)return;const t=e.inputType,s=NT.sel(ed),no=()=>{if(e.cancelable)e.preventDefault()};
  if(t==='historyUndo'){no();return vuelve(U,D)}if(t==='historyRedo'){no();return vuelve(D,U)}
  if(t==='insertParagraph'||t==='insertLineBreak'){no();return cambia(NT.enter)}
  if(t==='formatBold'||t==='formatItalic'){no();return pincel(t==='formatBold'?1:2)}
  if(/^format|^insert(OrderedList|UnorderedList|HorizontalRule|Link)|^insertFrom(Paste|Drop|Yank)|^deleteBy(Cut|Drag)/.test(t)){no();return}
  if(!s)return;const v=NT.hay(s),L=ed.children[s.a[0]]?ed.children[s.a[0]].textContent.replace(NT.ZW,'').length:0;
  if(/^delete/.test(t)){if(v&&s.a[0]!==s.z[0]){no();return cambia(NT.borra)}
   if(!v&&s.a[1]===0&&/Backward$/.test(t)){no();const i=s.a[0];if(i||(ed.children[0]&&ed.children[0].dataset.t!=='p'))cambia(NT.atras);return}
   if(!v&&s.a[1]>=L&&/Forward$/.test(t)){no();return cambia(NT.adelante)}antes('borra'+(v?Date.now():''));return}
  if(/^insert/.test(t)){const hr=ed.children[s.a[0]]&&ed.children[s.a[0]].dataset.t==='hr';if((s.a[0]!==s.z[0]||hr)&&e.cancelable&&typeof e.data==='string'){no();const d=e.data;return cambia((B,q)=>NT.pega(B,q,[NT.vac({s:d,m:[...Array(d.length)].fill(0)})]))}antes('tipea')}});
 ed.addEventListener('input',e=>{if(comp||e.isComposing)return;tras(e.data)});
 function tras(d){if(!NT.sano(ed)){const s=NT.sel(ed),B=lee();NT.pinta(ed,B);if(s)NT.pon(ed,s)}
  if(d&&/[ *=\-\]—]$/.test(d)){const s=NT.sel(ed);if(s){const B=lee(),r=NT.solo(B,s);if(r){listo();U.push({t:cur,s});clase='';D=[];NT.pinta(ed,B);NT.pon(ed,r);s0=r;if(r.fin&&(marcasEn()&r.fin))pincel(r.fin)}}}listo()}
 ed.addEventListener('compositionstart',()=>{const s=NT.sel(ed);antes('tipea');comp=true;if(s&&s.a[0]!==s.z[0]){const B=lee(),r=NT.borra(B,s);NT.pinta(ed,B);NT.pon(ed,r)}ed.classList.remove('vacio')});
 ed.addEventListener('compositionend',e=>{comp=false;setTimeout(()=>tras(e.data),0)});
 ed.addEventListener('keydown',e=>{if(e.isComposing||comp)return;const c=e.metaKey||e.ctrlKey,k=e.key.toLowerCase();let a='';
  if(c&&!e.altKey){if(k==='z')a=e.shiftKey?'reh':'des';else if(k==='y')a='reh';else if(k==='b')a='neg';else if(k==='i')a='cur';else if(e.shiftKey&&k==='h')a='res';else if(e.shiftKey&&(k==='7'||e.code==='Digit7'))a='ol';else if(e.shiftKey&&(k==='8'||e.code==='Digit8'))a='ul';else if(e.shiftKey&&(k==='9'||e.code==='Digit9'))a='ck';
   else if(k==='enter'){e.preventDefault();const s=NT.sel(ed);if(s&&ed.children[s.a[0]].dataset.t==='ck')tilda(s.a[0]);return}}
  else if(k==='tab'&&!e.altKey){const s=NT.sel(ed);if(!s)return;const l=[...ed.children].slice(s.a[0],s.z[0]+1).some(x=>NT.LIS[x.dataset.t]);if(l){e.preventDefault();cambia((B,q)=>NT.sangra(B,q,e.shiftKey?-1:1))}else if(!e.shiftKey&&s.a[1]>0){e.preventDefault();cambia((B,q)=>NT.pega(B,q,[NT.vac({s:'\t',m:[0]})]))}return}
  else if(k==='escape'){e.stopPropagation();ed.blur();return}
  if(a){e.preventDefault();hace(a)}});
 const tilda=i=>{const g=NT.sel(ed);antes('forma');const B=lee();if(!B[i]||B[i].t!=='ck')return;B[i].x=!B[i].x;NT.pinta(ed,B);if(g&&E.foco)NT.pon(ed,g);listo()};
 // tocar el casillero: tilda sin abrir el teclado
 const casillero=(x,y,t)=>{const b=t&&t.closest&&t.closest('.bl[data-t=ck]');if(!b||!ed.contains(b))return-1;const r=b.getBoundingClientRect(),p=parseFloat(getComputedStyle(b).paddingLeft)||30;return x<r.left+p&&x>r.left+p-44?[...ed.children].indexOf(b):-1};
 let tq=null;
 ed.addEventListener('touchstart',e=>{const t=e.changedTouches[0],i=casillero(t.clientX,t.clientY,e.target);tq=i<0?null:[i,t.clientX,t.clientY]},{passive:true});
 ed.addEventListener('touchend',e=>{if(!tq)return;const t=e.changedTouches[0],[i,x,y]=tq;tq=null;if(Math.hypot(t.clientX-x,t.clientY-y)<12){e.preventDefault();tilda(i)}});
 ed.addEventListener('mousedown',e=>{if(e.button)return;const i=casillero(e.clientX,e.clientY,e.target);if(i>=0){e.preventDefault();tilda(i)}});
 const alPorta=e=>{const s=NT.sel(ed);if(!s||!NT.hay(s)||!e.clipboardData)return false;const R=NT.recorte(lee(),s);e.clipboardData.setData('text/plain',NT.plano(R));e.clipboardData.setData('text/html',NT.aHTML(R));e.preventDefault();return true};
 ed.addEventListener('copy',alPorta);ed.addEventListener('cut',e=>{if(alPorta(e))cambia(NT.borra)});
 const entra=d=>{if(!d)return;const h=d.getData('text/html'),t=d.getData('text/plain');let L=h?NT.deHTML(h.slice(0,3e6)):[];if(!L.length&&t)L=NT.deTexto(t);if(!L.length){if([...(d.files||[])].length)toast('Acá van textos. Las fotos se pegan en Journal.');return}cambia((B,s)=>NT.pega(B,s,L))};
 ed.addEventListener('paste',e=>{e.preventDefault();entra(e.clipboardData)});
 ed.addEventListener('drop',e=>{e.preventDefault();ed.focus();const p=document.caretRangeFromPoint&&document.caretRangeFromPoint(e.clientX,e.clientY);if(p&&ed.contains(p.startContainer)){const g=getSelection();g.removeAllRanges();g.addRange(p)}entra(e.dataTransfer)});
 ed.addEventListener('dragstart',e=>e.preventDefault());
 // los botones no sacan el cursor del texto
 bar.addEventListener('mousedown',e=>e.preventDefault());bar.addEventListener('click',e=>{const b=e.target.closest('[data-ed]');if(b&&!b.disabled)hace(b.dataset.ed)});
 const mira=()=>{const s=NT.sel(ed);if(s){s0=s;boton()}};
 ed.addEventListener('focus',()=>{E.foco=true;ed.classList.add('con');document.addEventListener('selectionchange',mira);ntBarra()});
 ed.addEventListener('blur',()=>{document.removeEventListener('selectionchange',mira);ed.classList.remove('con');if(E.alSalir)E.alSalir();ntBarra()});
 E.texto=()=>cur;E.vacio=()=>!cur;
 // texto que llega de afuera (otro aparato): se redibuja y el cursor queda donde estaba
 E.pone=t=>{if(t===cur&&ed.firstChild)return;const f=document.activeElement===ed,s=f&&NT.sel(ed);cur=t;U=[];D=[];clase='';NT.pinta(ed,NT.abre(t));if(f)NT.pon(ed,s||fin());boton()};
 E.enfoca=al=>{ed.focus({preventScroll:true});NT.pon(ed,al==='fin'?fin():s0||fin())};
 E.pone('');return E}
/* en el celular la barra va pegada arriba del teclado */
const ntCel=()=>!!(window.matchMedia&&matchMedia('(max-width:760px)').matches);
function ntBarra(){const v=window.visualViewport;$$('.ed-b').forEach(b=>{const e=b.parentNode&&b.parentNode.querySelector('.ed'),on=ntCel()&&e&&document.activeElement===e;b.classList.toggle('fija',!!on);b.style.top=on&&v?Math.round(v.offsetTop+v.height-b.offsetHeight)+'px':''})}
if(window.visualViewport)['resize','scroll'].forEach(e=>window.visualViewport.addEventListener(e,ntBarra));
/* ---------- hojas: leer y guardar ----------
   HO tiene las hojas abiertas. En la cuenta se piden recién cuando se ven (store.js, hoja()); sin cuenta quedan en este navegador. */
const HO={},hoMira={},hoPide={};let hoT=null;
const hoGuarda=()=>{clearTimeout(hoT);hoT=setTimeout(lsave,400)};
function hoDoc(k){if(k in HO)return HO[k];if(mode==='none')return undefined;
 if(mode==='db'&&db&&db.hoja){if(!hoMira[k]){hoPide[k]=Date.now();hoMira[k]=db.hoja(k).mira(d=>{HO[k]=AgendaHojas.juntar(HO[k],d||{});hoLlego(k)});setTimeout(()=>{if(!(k in HO))hoLlego(k)},4200)}return HO[k]}
 if(!S.hojas)S.hojas={};return HO[k]=S.hojas[k]}
/* sin conexión no se espera para siempre: lo que se escriba se junta con lo guardado cuando vuelve internet */
const hoListo=k=>{hoDoc(k);return mode==='local'||mode==='db'&&(k in HO||Date.now()-(hoPide[k]||0)>4000)};
const hoVista=k=>AgendaHojas.vista(hoDoc(k));
function hoPone(k,c){if(mode==='none'||!Object.keys(c).length)return;const d=HO[k]=AgendaHojas.aplicar(hoDoc(k),c);
 if(mode==='db'){if(db&&db.hoja)db.hoja(k).guarda(d)}else{S.hojas[k]=d;hoGuarda()}}
function hoBorra(k){delete HO[k];if(mode==='db'){if(db&&db.hoja)db.hoja(k).borra()}else if(S.hojas){delete S.hojas[k];hoGuarda()}hlN.delete(k)}
function hoLlego(k){if(/^(sem|deco|anio)-/.test(k))jrLlego(k);const n=hlN.get(k);if(n&&n.el.isConnected)n.pinta()}

/* ---------- hojas de notas ----------
   Un lugar para escribir al final de una marca, de un día o de un objetivo: se escribe arriba como en un documento (nota.js) y a mano debajo, en el mismo papel rayado.
   Donde haya un <div data-hoja="clave"> aparece la hoja; se arma una sola vez y se muda de lugar, así no se pierde lo que se está escribiendo. */
const hlN=new Map();
function hlNodo(k){let n=hlN.get(k);if(n)return n;
 const el=document.createElement('section');el.className='hl';el.dataset.hk=k;
 el.innerHTML=`<div class="hl-b"><h2></h2><div class="seg jmod" role="group" aria-label="Cómo escribir"><button type="button" data-hl="txt" aria-pressed="true">${ic('letra')}Tipear</button><button type="button" data-hl="mano" aria-pressed="false">${ic('lapiz')}A mano</button></div></div>`+
  `<div class="hl-h" hidden><div class="jbar" role="toolbar" aria-label="Escribir a mano"></div><div class="jcaja tira"></div></div>`+
  `<div class="hl-p"><div class="hl-t"><canvas class="jcv" aria-hidden="true"></canvas><canvas class="jcv" aria-hidden="true"></canvas></div></div>`;
 const q=s=>el.querySelector(s),ta=ntEditor(()=>{clearTimeout(n.t);n.t=setTimeout(n.guardaTxt,700)}),pg=q('.hl-t'),[cv,vivo]=el.querySelectorAll('canvas');
 q('.hl-p').prepend(ta.el);el.insertBefore(ta.barra,q('.hl-p'));
 n={k,el,ed:ta,mano:false,def:'',un:[],re:[],base:{},t:null};let mov=false;
 const alto=()=>{const t=hoVista(k).tinta;let y=0;t.forEach(s=>{const o=tAbre(s);if(o.y1>y)y=o.y1});return Math.min(5000,Math.max(n.mano?300:t.length?60:0,y+(n.mano?150:24)))};
 n.alto=alto;
 n.pinta=()=>{if(mov)return;const d=hoDoc(k),v=AgendaHojas.vista(d),tx=v.txt===undefined?n.def:v.txt;
  if(!n.t){n.base=d&&d.txt?d.txt.k:{};ta.pone(tx)}
  ta.el.dataset.ph=hoListo(k)?'Escribí lo que quieras':'Buscando tus notas…';
  const a=alto(),w=pg.clientWidth;pg.style.height=a&&w?Math.round(a*w/JW)+'px':'';pg.className='hl-t'+(n.mano?' mano h-'+(jrM.h==='lazo'?'lap':jrM.h)+(jrM.dedo?' dedo':''):'');if(a&&w)tPinta(cv,v.tinta,w,a)};
 n.guardaTxt=()=>{if(!n.t)return;clearTimeout(n.t);n.t=null;hoPone(k,{txt:ta.texto(),txtk:n.base});n.pinta()};
 n.vuelta=(de,a,ida)=>{const u=de.pop();if(!u)return;a.push(u);hoPone(k,ida?AgendaHojas.cambios(u.a,u.b):AgendaHojas.cambios(u.b,u.a));n.pinta();n.barra()};
 n.modo=m=>{if(n.mano===m)return;n.mano=m;if(m)ta.el.blur();n.barra();n.pinta();if(!m)ta.enfoca('fin')};
 n.barra=()=>{el.querySelectorAll('[data-hl]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.hl==='mano')===n.mano));q('.hl-h').hidden=!n.mano;ta.barra.hidden=n.mano;if(!n.mano)return;
  const h=manoHerr(false)+`<button type="button" data-hlu="1" ${n.un.length?'':'disabled'}>${ic('undo')}<span>Deshacer</span></button><button type="button" data-hlu="2" ${n.re.length?'':'disabled'}>${ic('redo')}<span>Rehacer</span></button>`,b=q('.jbar'),c=q('.jcaja'),p=manoPaleta(hoVista(k).tinta.length,false);if(b._h!==h){b.innerHTML=h;b._h=h}if(c._h!==p){c.innerHTML=p;c._h=p}};
 const M=tMano({pg,cv,vivo,alto,lee:()=>hoVista(k).tinta,on:()=>n.mano,pinta:n.pinta,barra:()=>{n.barra();jrBarra()},mov:v=>{mov=v},
  pone:(b,a)=>{const v=hoVista(k),A={...v,tinta:a},B={...v,tinta:b};n.un.push({a:A,b:B});if(n.un.length>60)n.un.shift();n.re=[];hoPone(k,AgendaHojas.cambios(A,B));n.pinta();n.barra()}});
 pg.addEventListener('pointerdown',e=>{if(e.button>0&&e.button!==5)return;if(!n.mano){if(e.pointerType!=='pen'){n.toque=e.clientY;return}n.modo(true)}M.baja(e)});
 pg.addEventListener('pointermove',e=>{M.mueve(e)});
 const fin=e=>{if(M.sube(e))return;if(!n.mano&&e.type==='pointerup'&&Math.abs(e.clientY-(n.toque??1e6))<9)ta.enfoca('fin')};
 pg.addEventListener('pointerup',fin);pg.addEventListener('pointercancel',fin);
 ta.alSalir=()=>{n.guardaTxt();setTimeout(()=>{if(el.isConnected)ta.foco=document.activeElement===ta.el},0)};
 if(window.ResizeObserver)new ResizeObserver(()=>n.pinta()).observe(q('.hl-p'));
 hlN.set(k,n);return n}
function hojas(){const Z=new Map();$$('.view.on [data-hoja],#mkPeek:not([hidden]) [data-hoja],dialog[open] [data-hoja]').forEach(z=>{Z.set(z.dataset.hoja==='hoy'?'dia-'+todayS():z.dataset.hoja,z)});
 Z.forEach((z,k)=>{if(z.firstElementChild&&z.firstElementChild.dataset.hk===k){const n=hlN.get(k);n.pinta();return}
  const n=hlNodo(k);n.def=z.dataset.def||'';n.el.querySelector('h2').textContent=z.dataset.tit||'Notas';const f=n.ed.foco;z.replaceChildren(n.el);n.pinta();n.barra();if(f)n.ed.enfoca()})}
const hlBarras=()=>hlN.forEach(n=>{if(n.mano&&n.el.isConnected){n.barra();n.pinta()}});
const hlYa=()=>hlN.forEach(n=>n.guardaTxt());
/* la misma hoja en una ventana, para un objetivo o para una marca desde la lista */
function hlVentana(k,tit,def){const z=$('#hojaIn');z.dataset.hoja=k;z.dataset.tit='Notas';z.dataset.def=def||'';$('#hojaTit').textContent=tit;dlgOpen($('#hojaDlg'));hojas()}
document.addEventListener('click',ev=>{const t=ev.target;if(!t.closest)return;let b;const de=()=>hlN.get(b.closest('.hl').dataset.hk);
 if(b=t.closest('[data-hl]')){const n=de();n.modo(b.dataset.hl==='mano')}
 else if(b=t.closest('[data-hlu]')){const n=de();b.dataset.hlu==='1'?n.vuelta(n.un,n.re,false):n.vuelta(n.re,n.un,true)}
 else if(b=t.closest('[data-hnota]')){const k=b.dataset.hnota,id=k.slice(2),x=(k[0]==='m'?S.marcas:S.objetivos).find(o=>o.id===id);if(x)hlVentana(k,x.nombre||x.texto,k[0]==='m'?x.nota:'')}
 else if(t.closest('[data-hojax]')||t.id==='hojaDlg'){hlYa();dlgClose($('#hojaDlg'));hojas()}});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')hlYa()});
window.addEventListener('pagehide',hlYa);
/* ---------- journal: el mes entero, una hoja por semana ----------
   Bajando se ven todas las semanas del mes. Cada hoja se llena sola con la agenda (días, prioridades, pendientes, hábitos) y encima se puede escribir a mano o decorar.
   Lo que se escribe o se pega va en una hoja de hojas-datos.js con la clave 'sem-' y el lunes; txt es "Lo mejor de la semana". Las medidas son de 1000 x 1270.
   Las páginas libres de antes ('deco-' y el lunes, 600 x 820) siguen ahí: aparecen debajo de su semana si tienen algo.
   Cada cosa pegada: i id, t tipo (st sticker, fo foto, tx texto, ci cinta, tj tarjeta, tr algo escrito que se hizo movible), x y centro, w ancho, r giro. Las fotos van aparte, con la clave 'deco-' y su id. */
const JW=600,JH=820;
const JDIM=k=>k.startsWith('sem-')?[1000,1270]:k.startsWith('anio-')?[1600,1290]:[JW,JH],jrS=new Map(),jrFija=new Set();
let jrMes='',jrHK='',jrSel=null,jrCaja='',jrUndo=[],jrRedo=[],jrMano=false,jrTab='dib',jrArr=null,jrMov=false,jrBasura=new Set();
/* jrHK es la hoja que se está decorando; vacía, todas se usan como agenda */
const jrK=()=>jrHK,jrDoc=()=>jrHK?jrVe(jrHK):AgendaHojas.VACIA,jrItems=()=>jrDoc().items,jrIt=i=>jrItems().find(o=>o.i===i),jrTin=()=>jrDoc().tinta;
/* herramientas de mano: se recuerdan en este aparato. lapiz queda en true apenas se usa uno: desde ahí el dedo mueve la hoja y la palma no escribe */
let jrM={h:'lap',lap:{c:0,g:2.4},res:{c:0,g:20},goma:{g:12,todo:false},dedo:true,lapiz:false};try{Object.assign(jrM,JSON.parse(localStorage.getItem('agenda-mano')||'{}'))}catch(e){}
const jrMG=()=>{try{localStorage.setItem('agenda-mano',JSON.stringify(jrM))}catch(e){}};
const JFONT={mano:'Manuscrita',tinta:'Lapicera',titulo:'Títulos',marcador:'Marcador',cursiva:'Cursiva'};
const JCOL=['#2d2a28','#c73f58','#e0705c','#d98a1f','#5b7f45','#2f6fb5','#6a4aa0','#e0688f'],JRES=['','#f9c6cf','#f8dc7e','#cfe3a8','#bfe0ea','#dccdf2','#f7c39c'];
const JCIN={rayas:'Rayas',lunares:'Lunares',vichy:'Cuadritos',lisa:'Lisa rosa',verde:'Lisa verde',kraft:'Papel'};
const JPAP={cuadri:'Cuadriculada',rayas:'Rayada',puntos:'Punteada',lisa:'Lisa',rosa:'Rosa',kraft:'Papel madera'};
const JMAR={polaroid:'Polaroid',cinta:'Con cinta',clip:'Con clip',redonda:'Redonda',roto:'Papel roto',limpia:'Sin fondo blanco'};
/* tarjetas: título, campos (o cuántos renglones), color y ancho al sumarla */
const TJ={nota:['Nota',0,2,220],lista:['Lista',0,3,240],reunion:['Reunión',['Con','Hora','Dónde'],1,300],menu:['Menú de hoy',['Almuerzo','Cena'],2,290],mover:['Movimiento',['Qué hice','Minutos'],0,280],etiqueta:['Etiqueta',0,5,130]};
const TJC=['#f3c1cd','#bfd3ec','#f6e29f','#cddab6','#ecc6ac','#d9cdee','#ebe5d9'],TJN=['Rosa','Celeste','Amarillo','Verde','Durazno','Lila','Arena'];
function jrSet(p,fin,base){if(!jrHK)return;const a={...jrDoc(),...(base||{})},b={...a,...p};[a,b].forEach(jrGuarda);if((p.items||p.tinta)&&!fin){jrUndo.push({a,b});if(jrUndo.length>60)jrUndo.shift();jrRedo=[]}hoPone(jrHK,AgendaHojas.cambios(a,b));jrPinta();jrBarra()}
const jrCambia=(i,p,fin)=>jrSet({items:jrItems().map(o=>o.i===i?{...o,...p}:o)},fin);
const jrR=()=>Math.round((Math.random()-.5)*14);
/* lo nuevo cae en el medio de lo que se está viendo de la hoja */
function jrCentro(){const s=jrS.get(jrHK);if(!s)return[300,330];const r=s.el.getBoundingClientRect(),k=r.width/s.W;if(!k)return[s.W/2,s.H*.4];
 return[(Math.min(innerWidth,r.right)+Math.max(0,r.left))/2-r.left,(Math.min(innerHeight,r.bottom)+Math.max(120,r.top))/2-r.top].map((v,i)=>Math.min((i?s.H:s.W)-60,Math.max(60,v/k)))}
function jrSuma(o,x,y){if(!jrHK)return;const n=jrItems().length,c=x===undefined||y===undefined?jrCentro():[];o={i:newId(),x:x??Math.round(c[0]+((n*37)%90)-45),y:y??Math.round(c[1]+((n*53)%120)-60),r:0,...o};jrSel=o.i;if(o.t!=='tx')jrCaja=jrCaja==='stickers'&&!esCel()?jrCaja:'';jrSet({items:[...jrItems(),o]});return o}
const JTAM={dib:120,com:130,cos:130,mar:110,car:170};
const jrSticker=(k,x,y)=>jrSuma({t:'st',k,w:JTAM[DIB[k][1]],r:DIB[k][1]==='mar'?0:jrR()},x,y);
const JNOM=o=>o.t==='st'?'Sticker '+(DIB[o.k]?DIB[o.k][0]:''):o.t==='fo'?'Foto'+(o.txt?': '+o.txt:''):o.t==='tx'?'Texto: '+o.txt:o.t==='tj'?(TJ[o.k]||TJ.nota)[0]+': '+(o.v||[]).join(', '):o.t==='ci'?'Cinta':'Algo que escribiste';
function tjHTML(o,W){const T=TJ[o.k]?o.k:'nota',[t,c]=TJ[T],v=o.v||[],col=TJC[o.c]||TJC[0],L=String(v[0]||'').split('\n'),f={nota:.1,lista:.09,etiqueta:1/(Math.max(3,L[0].length)*.56+1.7)}[T]||.066;
 return `<div class="tj tj-${T}" style="--c:${col};font-size:${(o.w/W*100*f).toFixed(3)}cqw">${T==='nota'?`<p>${esc(v[0]||'')}</p>`:T==='etiqueta'?esc(L[0]):T==='lista'?`<b>${t}</b><ul>${L.filter(x=>x.trim()).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:`<b>${t}</b><div>${c.map((n,i)=>`<span><small>${n}</small>${esc(v[i]||'')}</span>`).join('')}</div>`}</div>`}
function jrDentro(o,W){
 if(o.t==='st')return calco(o.k);
 if(o.t==='ci')return `<div class="ci ci-${esc(o.k)}"></div>`;
 if(o.t==='tr')return `<canvas class="tr" data-tz="${esc(o.i)}" style="aspect-ratio:${+o.w0||1}/${+o.h0||1}"></canvas>`;
 if(o.t==='tx')return `<div class="jt f-${esc(o.f||'mano')}" style="font-size:${(o.s/W*100).toFixed(2)}cqw;color:${esc(o.c||JCOL[0])}"><span${o.res?` style="background:${esc(o.res)}"`:''}>${esc(o.txt)}</span></div>`;
 if(o.t==='tj')return tjHTML(o,W);
 const v=fotoState('deco-'+o.k),m=o.m||'polaroid',cua=m==='polaroid'||m==='redonda';
 return `<figure class="jf m-${esc(m)}">${okSrc(v)?`<img src="${v}" alt="${esc(o.txt||'Foto')}" draggable="false" style="aspect-ratio:${cua?1:+o.p||1}">`:`<span class="sinfoto" style="aspect-ratio:${cua?1:+o.p||1}">${v===undefined?'Buscando…':ic('foto')+'Tu foto'}</span>`}${m==='polaroid'?`<figcaption>${esc(o.txt||'')}</figcaption>`:''}</figure>`}
const jrEst=(o,W,H)=>`left:${(o.x/W*100).toFixed(2)}%;top:${(o.y/H*100).toFixed(2)}%;width:${(o.w/W*100).toFixed(2)}%;transform:translate(-50%,-50%) rotate(${+o.r||0}deg)`;
/* en el celular la hoja se lee como una lista; con jrFija o decorando se ve entera, tal como quedó */
/* la del año es al revés: se ve entera, y mes por mes si lo pide */
const jrLista=k=>!k.startsWith('deco-')&&esCel()&&k!==jrHK&&jrFija.has(k)===k.startsWith('anio-');
function jrPinta(k){k=k||jrHK;const s=jrS.get(k);if(!s)return;const on=k===jrHK;if(on&&jrMov)return;if(s.anio&&s.lis!==jrLista(k))yrLlena(s);const d=jrVe(k),l=d.items,t=d.tinta;if(on&&jrSel&&!jrIt(jrSel))jrSel=null;
 const p=s.el,z=s.z,act=document.activeElement,foco=act&&z.contains(act)&&act.dataset.ji,hay=!!(l.length||t.length),sem=s.sem;
 p.className='pag '+(s.anio?'hs ha':sem?'hs':'libre p-'+(JPAP[d.papel]?d.papel:'cuadri'))+(jrLista(k)?'':' fija')+(hay?' con':'')+(on?' edita'+(jrSel?' tocando':'')+(jrMano?' mano h-'+jrM.h+(jrM.dedo?' dedo':''):''):'');
 const h=l.map(o=>{const x=on&&o.i===jrSel;return `<div class="it t-${o.t}${x?' sel':''}" ${on?`role="button" tabindex="${jrMano?-1:0}" aria-pressed="${x}"`:'role="img"'} data-ji="${esc(o.i)}" aria-label="${esc(JNOM(o))}" style="${jrEst(o,s.W,s.H)}">${jrDentro(o,s.W)}${x?'<i class="mango" data-mango aria-hidden="true"></i>':''}</div>`}).join('');
 if(s.vz){s.box.classList.toggle('lis',jrLista(k));yrPant();s.vz.mide()}
 if(z._h!==h){z.innerHTML=h;z._h=h;if(foco){const n=z.querySelector(`[data-ji="${CSS.escape(foco)}"]`);if(n)n.focus({preventScroll:true})}}
 jrTinta(s)}
/* la tinta se dibuja en un lienzo del tamaño exacto de la pantalla, para que salga nítida en el iPad; las hojas sin tinta no gastan memoria */
function jrTinta(s){const w=s.el.clientWidth,d=jrVe(s.k),t=d.tinta;if(!w||jrLista(s.k))return;
 if(t.length||s.k===jrHK)tPinta(s.cv,t,w,s.H,s.W);else if(s.cv.width>1){s.cv.width=s.cv.height=1;s.cv._t=null}
 if(s.k!==jrHK&&s.vivo.width>1)s.vivo.width=s.vivo.height=1;
 s.el.querySelectorAll('canvas[data-tz]').forEach(c=>{const o=d.items.find(x=>x.i===c.dataset.tz);if(!o)return;const cw=o.w/s.W*w,k=cw+'|'+tDpr();if(c._k===k)return;const x=tLienzo(c,cw,cw*o.h0/o.w0),e=c.width/o.w0;x.setTransform(e,0,0,e,0,0);x.clearRect(0,0,o.w0,o.h0);(o.tz||[]).forEach(t=>tDibuja(x,tAbre(t)));c._k=k})}

/* ---------- la semana, desde la agenda ---------- */
/* semana 1 es la que tiene el 1 de enero */
function jrNum(lun){const f=new Date(lun);f.setDate(f.getDate()+6);return 1+Math.round((lun-monday(new Date(f.getFullYear(),0,1)))/6048e5)}
const jrLun=m=>{const [y,n]=m.split('-').map(Number),l=[],f=new Date(y,n,0);for(const x=monday(new Date(y,n-1,1));x<=f;x.setDate(x.getDate()+7))l.push(ymd(x));return l};
function jrBase(k,mes,idx,md){const ex=[],lun=k.slice(4),d=parse(lun),ds=semDias(d),t=todayS(),esta=ds.includes(t),d0=hoVista('deco-'+lun).dias||{},[y,m]=mes.split('-').map(Number);
 const chk=x=>`<input type="checkbox" class="chk" data-act="tToggle" data-id="${esc(x.id)}" ${x.hecha?'checked':''} aria-label="Marcar hecha: ${esc(x.texto)}">`,ta=x=>`<li class="${x.hecha?'done':''}">${chk(x)}${x.hora?`<span class="hr">${esc(x.hora)}</span>`:''}${tareaTxt(x)}</li>`;
 const dia=(s,i)=>{const v=idx[s]||{e:[],t:[],p:[],c:[]},q=parse(s),st=d0[s],li=v.e.map(e=>[e.desde||'',`<li class="jev" style="--c:${evColor(e)}"><button type="button" class="tlink" data-act="agDiaIr" data-d="${s}">${e.desde?`<i>${esc(e.desde)}</i>`:''}<span>${esc(e.titulo)}</span></button></li>`]).concat(v.t.map(x=>[x.hecha?'zz':x.hora||'99',ta(x)]),v.p.map(x=>[x.hecha?'zz':'99',mkDia(x)]),v.c.map(x=>['zzz',ctVista(x)])).sort((a,b)=>a[0].localeCompare(b[0])).map(x=>x[1]),e=+Math.max((li.length-3)*36.4,md.min[i]).toFixed(1);ex.push(e);
  return `<section ${e?`style="--e:${e}" `:''}class="hdia${s===t?' hoy':''}${q.getMonth()!==m-1?' otro':''}"><button type="button" class="hn" data-act="agDiaIr" data-d="${s}" aria-label="Abrir el ${esc(diaLargo(s))}"><b>${q.getDate()}</b><span>${DIAS[q.getDay()].slice(0,3)}</span></button><div class="hren"><ul class="list">${li.join('')}</ul>${addInput(s,'j-'+s,'+')}</div>${st&&DIB[st]?`<span class="hst" aria-hidden="true">${calco(st)}</span>`:''}</section>`};
 const pr=S.tareas.filter(x=>x.semana===lun&&!x.fecha).sort((a,b)=>(a.hecha-b.hecha)||(a.creado||0)-(b.creado||0));
 const pe=esta?S.tareas.filter(x=>!x.fecha&&!x.semana&&(!x.hecha||x.hechaEl===t)).sort((a,b)=>(a.hecha-b.hecha)||(a.creado||0)-(b.creado||0)):[],hs=S.habitos.slice().sort((a,b)=>(a.creado||0)-(b.creado||0)),dh=ds.map(dia).join('');
 {const z=new Date(y,m,0),fs=Math.round((monday(z)-monday(new Date(y,m-1,1)))/6048e5)+2;md.dias=ex;md.lado=18+22+33*(pr.length+1)+(esta?42+33*(pe.length+1):0)+(hs.length?42+27*(hs.length+1):0)+42+29*fs+20+90-1057}
 return `<header class="hh"><small>${cap1(MESES[m-1])} ${y}</small><h2>Semana ${pad(jrNum(d))}</h2><p>del ${esc(rangoSem(d))}</p></header><div class="hdias">${dh}</div>`+
  `<div class="hlado"><section><h3>Prioridades</h3><ol class="hpr">${pr.map(ta).join('')}</ol><form class="dadd" data-form="prio" data-w="${lun}"><input name="texto" data-k="jp-${lun}" placeholder="+" aria-label="Sumar una prioridad de la semana" autocomplete="off" enterkeyhint="done"></form></section>`+
  (esta?`<section><h3>Pendientes</h3><ul class="list">${pe.map(ta).join('')}</ul><form class="dadd" data-form="tarea"><input name="texto" data-k="jt-${lun}" placeholder="+" aria-label="Anotar un pendiente sin día" autocomplete="off" enterkeyhint="done"></form></section>`:'')+
  (hs.length?`<section class="hhab"><h3>Hábitos</h3><div class="hf" aria-hidden="true"><span></span>${['L','M','M','J','V','S','D'].map(x=>`<i>${x}</i>`).join('')}</div>${hs.map(h=>`<div class="hf"><span title="${esc(h.nombre)}">${esc(h.nombre)}</span>${ds.map((s,i)=>{const on=!!(h.hechos&&h.hechos[s]);return `<button type="button" data-act="hTog" data-id="${esc(h.id)}" data-d="${s}" aria-pressed="${on}" ${s>t?'disabled':''} aria-label="${esc(h.nombre)}, ${DCORTO[i]} ${+s.slice(8)}: ${on?'hecho':'sin hacer'}"></button>`}).join('')}</div>`).join('')}</section>`:'')+
  `<section class="hcal"><h3>${cap1(MESES[m-1])}</h3>${mesito(y,m-1,{sem:lun})}</section><label class="hmejor"><span>Lo mejor de la semana</span><textarea data-mejor="${k}" data-k="jm-${lun}" maxlength="600"></textarea></label></div>`}
/* Un día con más de tres cosas crece, y la hoja con él: siempre queda un renglón libre.
   Lo pegado y lo escrito a mano se guarda en las medidas de la hoja sin crecer (1000 x 1270) y se corre al mostrarlo, junto con su día.
   Así no se mueve de lugar, y si el día se achica vuelve solo. Lo que se pone en la parte crecida de un día se guarda con y = 10000 x (número de día) + distancia al comienzo del día.
   La columna de la derecha y el encabezado no se corren. s.tp: dónde empieza cada día; vacío si nada creció. */
const JD0=178,JD=151,JDF=1235,JDX=645;
/* lo que tiene que crecer cada día para que entre lo que se puso en su parte crecida */
function jrPide(k){const v=hoVista(k),ex=[0,0,0,0,0,0,0],toca=y=>{if(y<1e4)return;const i=Math.min(6,Math.floor(y/1e4)-1);ex[i]=Math.max(ex[i],Math.ceil(y%1e4-JD+1))};v.items.forEach(o=>toca(+o.y||0));v.tinta.forEach(t=>{const o=tAbre(t);toca((o.y0+o.y1)/2)});return ex}
function jrCrece(s,md){const ex=md.dias,suma=ex.reduce((a,b)=>a+b,0),mas=Math.max(0,suma,md.lado),H=Math.round(1270+mas);let y=JD0;const tp=mas>0?ex.map(e=>{const z=y;y+=JD+e;return z}):null,f=tp?tp.join()+'|'+H:'';s.H=H;s.tp=tp;
 if(s.forma!==f){s.forma=f;s.mv=null;s.cv._t=null;s.el.style.setProperty('--alto',H)}}
/* cuánto se corre algo que está guardado en x, y; y al revés, lo que está a la vista en x, y */
const jrBaja=(s,x,y)=>{if(y>=1e4){const i=Math.min(6,Math.floor(y/1e4)-1);return s.tp[i]+y%1e4-y}if(x>=JDX||y<JD0)return 0;if(y>=JDF)return s.H-1270;const i=Math.floor((y-JD0)/JD);return s.tp[i]-JD0-JD*i};
const jrSube=(s,x,y)=>{if(x>=JDX||y<JD0)return 0;if(y>=s.H-1270+JDF)return 1270-s.H;let i=6;while(i&&s.tp[i]>y)i--;const d=y-s.tp[i];return(d<JD?JD0+JD*i:1e4*(i+1))+d-y};
const jrCorreT=(s,t,q)=>{const o=tAbre(t),d=Math.round(q(s,(o.x0+o.x1)/2,(o.y0+o.y1)/2)*4)/4;return d?tJunta(o.t,o.ci,o.g,o.P.map(p=>[p[0],p[1]+d,p[2]]),o.id):t},jrCorreI=(s,o,q)=>{const d=q(s,+o.x||0,+o.y||0);return d?{...o,y:+(o.y+d).toFixed(1)}:o};
/* la hoja como se ve, y de vuelta como se guarda: lo que no se tocó vuelve idéntico */
function jrVe(k){const v=hoVista(k),s=jrS.get(k);if(!s||!s.tp)return v;if(s.mv&&s.mv.v===v)return s.mv.o;const de=new Map(),pasa=(l,f)=>l.map(x=>{const n=f(s,x,jrBaja);if(n!==x)de.set(n,x);return n}),o={...v,items:pasa(v.items,jrCorreI),tinta:pasa(v.tinta,jrCorreT)};s.mv={v,o,de};return o}
function jrGuarda(d){const s=jrS.get(jrHK);if(!s||!s.tp)return;const m=s.mv&&s.mv.de||new Map(),pasa=(l,f)=>l.map(x=>m.get(x)||f(s,x,jrSube));if(d.items)d.items=pasa(d.items,jrCorreI);if(d.tinta)d.tinta=pasa(d.tinta,jrCorreT)}
/* cambia la agenda de una hoja sin perder lo que se está escribiendo */
function jrLlena(s,idx){if(!s.sem)return;if(s.anio){yrLlena(s,idx);return}const b=s.b,md={min:jrPide(s.k)},h=jrBase(s.k,jrMes,idx||agIdx(),md);jrCrece(s,md);
 if(b._h!==h){const a=document.activeElement,k=a&&b.contains(a)&&a.dataset?a.dataset.k:'',v=k?[a.value,a.selectionStart]:0;b.innerHTML=h;b._h=h;if(k){const n=b.querySelector(`[data-k="${k}"]`);if(n){n.value=v[0];n.focus({preventScroll:true});try{n.setSelectionRange(v[1],v[1])}catch(e){}}}}
 const x=b.querySelector('textarea'),t=hoVista(s.k).txt||'';if(!s.t&&x.value!==t)x.value=t}
function jrMejor(s){if(!s.t)return;clearTimeout(s.t);s.t=null;hoPone(s.k,{txt:s.b.querySelector('textarea').value,txtk:s.base})}
document.addEventListener('input',ev=>{const k=ev.target.dataset&&ev.target.dataset.mejor,s=k&&jrS.get(k);if(!s)return;if(!s.t){const d=hoDoc(k);s.base=d&&d.txt?d.txt.k:{}}clearTimeout(s.t);s.t=setTimeout(()=>jrMejor(s),700)});
document.addEventListener('focusout',ev=>{const k=ev.target.dataset&&ev.target.dataset.mejor;if(k&&jrS.has(k))jrMejor(jrS.get(k))});
const jrYa=()=>jrS.forEach(jrMejor);window.addEventListener('pagehide',jrYa);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')jrYa()});

/* ---------- el año entero en una hoja ----------
   Un papel con los doce meses, del 1 al 31. Clave 'anio-2027', 1600 x 1290, y se guarda como las demás hojas (cosas pegadas y tinta incluidas).
   Solos aparecen los eventos (tinta negra), los pendientes de marcas con fecha (azul) y la fecha límite de los objetivos (roja); las tareas no, porque taparían el año.
   Lo que se escribe acá va en dias, con la clave 'n-' y un id, como texto JSON: así dos aparatos que anotan a la vez no se pisan.
   {a:desde, b:hasta o '', t:texto, c:color o -1, f:forma ('' la de siempre), k:tinta}. Los colores 0 a 6 son los de la primera versión: no cambiar el orden. */
let jrAno='';
const YC=['#ecb9b6','#b5d0d8','#e2d24a','#8d9543','#dca184','#b9a9cf','#cdc7a3','#935c33','#6c1a2c'],YN=['Rosa','Celeste','Amarillo','Oliva','Durazno','Lila','Arena','Marrón','Bordó'],YO=[8,7,3,2,0,1,6],YT=['#282420','#b4313b','#2c4d9d'],YTN=['negra','roja','azul'];
const YF={b:'Bloque',q:'Cuadrado',o:'Círculo',r:'Rayado',m:'Rodear',v:'Barra'},yrFs=b=>b?['v','b','r']:['b','q','o','r','m'],yrF=o=>yrFs(o.b).includes(o.f)?o.f:o.b?'v':o.c>=0?'b':'';
const yrK=()=>'anio-'+jrAno,yrUlt=()=>Math.max(2027,new Date().getFullYear());
function yrNotas(k){const l=[];for(const [i,v] of Object.entries(hoVista(k).dias))if(i.startsWith('n-'))try{const o=JSON.parse(v);if(/^\d{4}-\d\d-\d\d$/.test(o.a))l.push({i:i.slice(2),a:o.a,b:o.b>o.a?o.b:'',t:String(o.t||''),c:YC[o.c]?o.c:-1,f:String(o.f||''),k:YT[o.k]?o.k:0})}catch(e){}
 return l.sort((x,y)=>x.a<y.a?-1:x.a>y.a?1:x.i<y.i?-1:1)}
/* qué hay en cada día: lo escrito acá, eventos, objetivos y pendientes de marcas */
function yrDias(k,idx){const y=k.slice(5),m={},g=d=>m[d]||(m[d]={n:[],r:[],x:[]}),l=yrNotas(k);
 l.forEach(o=>{if(!o.b){g(o.a).n.push(o);return}for(const f=parse(o.a<y+'-01-01'?y+'-01-01':o.a),z=o.b>y+'-12-31'?y+'-12-31':o.b;ymd(f)<=z;f.setDate(f.getDate()+1))g(ymd(f)).r.push(o)});
 for(const d in idx)if(d.startsWith(y)){const v=idx[d];v.e.slice().sort((a,b)=>(a.desde||'').localeCompare(b.desde||'')).forEach(e=>g(d).x.push({k:'e',t:e.titulo,h:e.desde||''}));v.p.forEach(p=>g(d).x.push({k:'p',t:p.texto,de:mkDe(p).nombre,ya:!!p.hecha}))}
 S.objetivos.forEach(o=>{if(!o.hecho&&o.limite&&o.limite.startsWith(y))g(o.limite).x.push({k:'o',t:o.texto})});
 for(const d in m)m[d].x.sort((a,b)=>'eop'.indexOf(a.k)-'eop'.indexOf(b.k)||!!a.ya-!!b.ya);return m}
const YXT={e:0,o:1,p:2};
const yrX=x=>`<span class="ax x${x.k}${x.ya?' ya':''}"><i></i><span>${x.h?esc(x.h)+' ':''}${esc(x.t)}${x.de?` <small>${esc(x.de)}</small>`:''}</span></span>`;
const yrMia=(o,m)=>`<i style="background:${YC[o.c]||YT[o.k]}"></i><span>${esc(o.t||(o.b?'Período':'Color'))}${m?` <small>${m}</small>`:''}</span>`;
const yrDice=(d,v)=>diaLargo(d)+(v?[...v.r,...v.n,...v.x].map(o=>', '+(o.t||'pintado')).join(''):'');
/* los períodos que se cruzan van en carriles: el primero contra el borde derecho */
function yrCarril(l){const f=[],r={};l.filter(o=>o.b&&yrF(o)==='v').forEach(o=>{let n=f.findIndex(z=>z<o.a);if(n<0)n=f.length;f[n]=o.b;r[o.i]=n});return r}
/* nombres de los meses: letras propias, de trazo grueso, sobre una caja de 16 de alto */
const YL={A:[10,'M1.3 16L4.3 1.6H5.7L8.7 16M2.6 11H7.4'],B:[10,'M1.7 0V16M1.7 1.7H6Q8.1 1.7 8.1 3.8V5.6Q8.1 7.7 6 7.7H1.7M5.8 7.7H6.1Q8.4 7.7 8.4 10V12Q8.4 14.3 6.1 14.3H1.7'],C:[10,'M8.3 5.8V4.1Q8.3 1.7 5.9 1.7H4.1Q1.7 1.7 1.7 4.1V11.9Q1.7 14.3 4.1 14.3H5.9Q8.3 14.3 8.3 11.9V10.2'],D:[10,'M1.7 1.7H5.7Q8.3 1.7 8.3 4.3V11.7Q8.3 14.3 5.7 14.3H1.7Z'],E:[9.4,'M9 1.7H1.7V14.3H9M1.7 7.9H8.2'],F:[9.2,'M8.8 1.7H1.7V16M1.7 8.2H8'],G:[10,'M8.3 5.4V4.1Q8.3 1.7 5.9 1.7H4.1Q1.7 1.7 1.7 4.1V11.9Q1.7 14.3 4.1 14.3H5.9Q8.3 14.3 8.3 11.9V8.7H4.9'],I:[3.4,'M1.7 0V16'],J:[9.6,'M7.9 0V11.9Q7.9 14.3 5.5 14.3H4.1Q1.7 14.3 1.7 11.9V10'],L:[9,'M1.7 0V14.3H8.8'],M:[12.4,'M1.7 16V1.7L6.2 11L10.7 1.7V16'],N:[10.2,'M1.7 16V1.7L8.5 14.3V0'],O:[10,'M4.1 1.7H5.9Q8.3 1.7 8.3 4.1V11.9Q8.3 14.3 5.9 14.3H4.1Q1.7 14.3 1.7 11.9V4.1Q1.7 1.7 4.1 1.7Z'],P:[9.8,'M1.7 16V1.7H5.8Q8.1 1.7 8.1 4V6.9Q8.1 9.2 5.8 9.2H1.7'],R:[10,'M1.7 16V1.7H5.8Q8.1 1.7 8.1 4V6.4Q8.1 8.7 5.8 8.7H1.7M5.2 8.7L8.2 16'],S:[10,'M8.3 5.2V4.1Q8.3 1.7 5.9 1.7H4.1Q1.7 1.7 1.7 4.1V5.1Q1.7 7 3.6 7.5L6.4 8.4Q8.3 8.9 8.3 10.8V11.9Q8.3 14.3 5.9 14.3H4.1Q1.7 14.3 1.7 11.9V10.7'],T:[9.6,'M0 1.7H9.6M4.8 1.7V16'],U:[10,'M1.7 0V11.9Q1.7 14.3 4.1 14.3H5.9Q8.3 14.3 8.3 11.9V0'],V:[10,'M1.4 0L4.4 14.6H5.6L8.6 0'],Y:[10,'M1.2 0L5 8.6L8.8 0M5 8.2V16']};
const yrLetras=w=>{let x=0;const h=[...w.toUpperCase()].map(c=>{const [a,d]=YL[c],g=`<path d="${d}"${x?` transform="translate(${x.toFixed(1)} 0)"`:''}/>`;x+=a+1.7;return g}).join('');x-=1.7;return `<svg viewBox="0 0 ${x.toFixed(1)} 16" style="width:calc(${(x*2.62).toFixed(1)}*var(--u));height:calc(41.9*var(--u))" aria-hidden="true">${h}</svg>`};
/* lo escrito se inclina apenas y cambia de tamaño según lo largo, como a mano. La letra ocupa .42 de su alto */
const yrGiro=s=>{let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return ((h%50)/10-3.4).toFixed(1)};
function yrTx(t,k,w,uno,cl){const n=Math.max(3,t.length);let s=Math.min(uno?25:17,w/(n*.45)),dos=false,cor=false;if(s<(uno?18.5:13)){if(uno){dos=true;s=Math.max(12.5,Math.min(18,w*1.7/(n*.45)))}else{s=13;cor=true}}
 return `<span class="yt k${k}${dos?' dos':''}${cor?' cor':''}${cl||''}" style="font-size:calc(${s.toFixed(1)}*var(--u));--r:${dos||!uno?-1.2:yrGiro(t)}deg">${esc(t)}</span>`}
const yrVert=(o,n)=>!!o.t&&n>2;
function yrHoja(k,idx){const y=+k.slice(5),D=yrDias(k,idx),t=todayS(),C=yrCarril(yrNotas(k));
 return `<span class="ytop" aria-hidden="true">${y}</span><div class="agr">${MES3.map((q,m)=>{const n=new Date(y,m+1,0).getDate(),F=i=>y+'-'+pad(m+1)+'-'+pad(i),per=new Map(),lug=[];let c='';
  for(let i=1;i<=n;i++){const v=D[F(i)];if(v)v.r.forEach(o=>{const p=per.get(o.i);if(p)p.z=i;else per.set(o.i,{o,a:i,z:i,f:yrF(o)})})}
  /* lugar que ocupa cada barra desde el borde derecho, contando el texto que va al costado */
  [...per.values()].filter(p=>p.f==='v').sort((a,b)=>C[a.o.i]-C[b.o.i]).forEach(p=>{p.d=0;per.forEach(x=>{if(x!==p&&x.d!==undefined&&x.a<=p.z&&x.z>=p.a)p.d=Math.max(p.d,x.d+x.w)});p.vt=yrVert(p.o,p.z-p.a+1);p.w=p.vt?42:16;for(let i=p.a;i<=p.z;i++)lug[i]=Math.max(lug[i]||0,p.d+p.w)});
  for(let i=1;i<=n;i++){const d=F(i),v=D[d];let li=[],fo='';
   if(v){const p=v.r.map(o=>per.get(o.i)).filter(p=>p.a===i&&p.o.t&&!p.vt).map(p=>p.o),u=v.n.find(o=>yrF(o)),f=u?yrF(u):'',ci=f==='o'&&u.t,todo=[...p,...v.n.filter(o=>o.t&&!(ci&&o===u)),...v.x.map(x=>({t:x.t+(x.h&&x.t.length<10?' @'+x.h.replace(/^0/,'').replace(':00',''):''),k:YXT[x.k],ya:x.ya}))],w=100-Math.min(70,lug[i]||0)-(f==='q'?36:0),osc=u&&f==='b'&&u.c>6;
    if(u)fo=f==='m'?`<svg class="yf fm" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true"><path d="M14 9Q48 -2 84 6Q99 11 97 20Q92 34 48 34Q4 34 2 20Q2 7 40 4Q66 2 90 9" style="stroke:${YT[u.k]}"/></svg>`:`<i class="yf f${f}" style="--c:${YC[u.c]||YT[u.k]}">${ci?yrTx(u.t,u.c>6?3:u.k,56,true,' cen'):''}</i>`;
    const uno=todo.length===1;li=(uno?todo:todo.length>2?todo.slice(0,1):todo).map(o=>yrTx(o.t,osc?3:o.k||0,w,uno,o.ya?' ya':''));if(todo.length>2)li.push(`<span class="yt mas">y ${todo.length-1} más</span>`);
   }
   c+=`<button type="button" data-ad="${d}" tabindex="${i===1?0:-1}" class="ad${d===t?' hoy':''}" title="${v?esc(yrDice(d,v)):''}" aria-label="${esc(yrDice(d,v))}">${fo}<b class="an">${i}</b><span class="at"${lug[i]||v&&v.n.some(o=>yrF(o)==='q')?` style="padding-right:calc(${Math.min(72,(lug[i]||0)+(v&&v.n.some(o=>yrF(o)==='q')?36:0))}*var(--u))"`:''}>${li.join('')}</span></button>`}
  const b=[...per.values()].map(p=>{const L=(p.z-p.a+1)*35.6,T=(p.a-1)*35.6,K=YC[p.o.c]||YT[p.o.k];if(p.f!=='v')return `<i class="yb f${p.f}" style="--c:${K};top:calc(${(48+T).toFixed(1)}*var(--u));height:calc(${L.toFixed(1)}*var(--u))"></i>`;if(p.d>70)return'';
   const s=Math.max(14,Math.min(27,L*.94/(p.o.t.length*.425||1)));
   return `<i class="abar" style="--c:${K};--l:${p.d};top:calc(${(48+T).toFixed(1)}*var(--u));height:calc(${L.toFixed(1)}*var(--u))"></i>`+(p.vt?`<span class="yv k${p.o.k}" style="top:calc(${(48+T+L).toFixed(1)}*var(--u));right:calc(${(p.d+16).toFixed(1)}*var(--u));width:calc(${L.toFixed(1)}*var(--u));font-size:calc(${s.toFixed(1)}*var(--u))">${esc(p.o.t)}</span>`:'')}).join('');
  return `<section class="am"><button type="button" class="amn" data-jrm="${y}-${pad(m+1)}" aria-label="Abrir ${MESES[m]} en el journal">${yrLetras(q)}</button>${b}${c}</section>`}).join('')}</div>`}
/* la misma información, mes por mes, para leer en el celular */
function yrMeses(k,idx){const y=+k.slice(5),D=yrDias(k,idx),t=todayS();
 return `<header class="hh"><h2>${y}</h2></header>`+MES3.map((_,m)=>{const pr=new Date(y,m,1),n=new Date(y,m+1,0).getDate(),F=i=>y+'-'+pad(m+1)+'-'+pad(i);let c='',l='';
  for(let i=1;i<=n;i++){const d=F(i),v=D[d],w=(pr.getDay()+5+i)%7,p=v&&v.r[0],u=v&&v.n.find(o=>o.c>=0);
   c+=`<button type="button" data-ad="${d}" class="${w>4?'fin':''}${d===t?' hoy':''}${p?' per'+(p.a===d?' ini':'')+(p.b===d?' ult':''):''}${u?' pin'+(u.c>6?' osc':''):''}" style="${i===1?`grid-column:${w+1};`:''}${p?`--p:${YC[p.c]||'#ded8cc'};`:''}${u?`--c:${YC[u.c]}`:''}" aria-label="${esc(yrDice(d,v))}"><b>${i}</b>${v&&(v.x.length||v.n.some(o=>o.t))?'<i></i>':''}</button>`;
   const fi=v?v.r.filter(o=>o.a===d||i===1).map(o=>`<span class="ax xr">${yrMia(o,'hasta el '+esc(fechaCorta(o.b)))}</span>`).concat(v.n.filter(o=>o.t).map(o=>`<span class="ax xn">${yrMia(o)}</span>`),v.x.map(yrX)):[];
   if(fi.length)l+=`<li><button type="button" data-ad="${d}" aria-label="${esc(yrDice(d,v))}"><b>${i}<small>${DIAS[(pr.getDay()+i-1)%7].slice(0,3)}</small></b><span>${fi.join('')}</span></button></li>`}
  return `<section class="ames" data-am="${pad(m+1)}"><button type="button" class="amh" data-jrm="${y}-${pad(m+1)}" aria-label="Abrir ${MESES[m]} en el journal"><b>${MESES[m]}</b><span>Ver el mes ›</span></button><div class="amg"><i>L</i><i>M</i><i>M</i><i>J</i><i>V</i><i>S</i><i>D</i>${c}</div>${l?`<ul>${l}</ul>`:''}</section>`}).join('')}
function yrLlena(s,idx){const li=jrLista(s.k),h=(li?yrMeses:yrHoja)(s.k,idx||agIdx()),b=s.b;s.lis=li;if(b._h===h)return;
 const a=document.activeElement,d=a&&b.contains(a)&&a.dataset.ad;b.innerHTML=h;b._h=h;if(d){const n=b.querySelector(`[data-ad="${d}"]`);if(n)n.focus({preventScroll:true})}}
function yrAbre(y){jrCierra();jrYa();jrAno=y||String(Math.min(yrUlt(),Math.max(2027,+jrMes.slice(0,4))));renderJournal();riel();yrEntra()}
function yrEntra(){const s=jrS.get(yrK()),t=todayS(),n=s&&jrLista(s.k)&&t.slice(0,4)===jrAno&&+t.slice(5,7)>1&&s.b.querySelector(`[data-am="${t.slice(5,7)}"]`);if(n)n.scrollIntoView({block:'start'});else window.scrollTo(0,0);if(s&&s.vz)s.vz.mide()}
function yrSale(){jrCierra();jrAno='';renderJournal();riel();window.scrollTo(0,0)}
/* en el celular y en el iPad la hoja ocupa toda la pantalla, sin menús */
const yrLleno=()=>!!(document.documentElement.dataset.marco||window.matchMedia&&matchMedia('(max-width:760px),(pointer:coarse)').matches);
function yrPant(){document.documentElement.classList.toggle('yrll',vista==='journal'&&!!jrAno&&yrLleno()&&!jrLista(yrK()))}
/* mirar la hoja: moverla y acercarla con los dedos, el mouse, la rueda o los botones. w es el ancho en pantalla; x e y, dónde empieza */
function yrVisor(s){const v=s.box.querySelector('.hrueda'),p=s.el,H=s.H/s.W,Z={w:0,x:0,y:0},pts=new Map();let g=null,cw=0,b0=0,cal=0,an=0,vel=[0,0],ut=0;
 const on=()=>!jrLista(s.k),ed=()=>jrHK===s.k,base=()=>{const f=yrLleno(),a=v.clientWidth;return f?Math.min(a-16,(v.clientHeight-16)/H):a};
 const tope=()=>{const f=yrLleno(),a=v.clientWidth,h=f?v.clientHeight:b0*H,mx=f?24:0,my=f?(ed()?h*.42:24):0;Z.w=Math.min(Math.max(b0*4,2400),Math.max(b0,Z.w));const W=Z.w,A=W*H;
  Z.x=W<=a?(a-W)/2:Math.min(mx,Math.max(a-W-mx,Z.x));Z.y=A<=h&&!(f&&ed()&&W>b0+1)?(h-A)/2:Math.min(f&&!ed()?24:mx,Math.max(h-A-my,Z.y))};
 const pone=fin=>{tope();if(fin&&Math.abs(cw-Z.w)>.5){cw=Z.w;p.style.width=cw.toFixed(1)+'px'}const e=cw?Z.w/cw:1;p.style.transform=`translate(${Z.x.toFixed(1)}px,${Z.y.toFixed(1)}px)${Math.abs(e-1)>.0005?` scale(${e.toFixed(4)})`:''}`;s.box.classList.toggle('lejos',Z.w<b0+2)};
 const cerca=(w,x,y)=>{const k=w/Z.w;Z.x=x-(x-Z.x)*k;Z.y=y-(y-Z.y)*k;Z.w=w};
 const para=()=>{cancelAnimationFrame(an);an=0};
 const anima=(w,x,y)=>{para();w=Math.min(Math.max(b0*4,2400),Math.max(b0,w));const w0=Z.w,t0=performance.now(),paso=t=>{const q=Math.min(1,(t-t0)/260),e=1-Math.pow(1-q,3);cerca(w0+(w-w0)*e,x,y);pone(q===1);an=q<1?requestAnimationFrame(paso):0};if(!b0)return;an=requestAnimationFrame(paso)};
 const loc=e=>{const r=v.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},medio=()=>{const l=[...pts.values()];return[l.reduce((a,q)=>a+q[0],0)/l.length,l.reduce((a,q)=>a+q[1],0)/l.length]},dist=()=>{const [a,b]=[...pts.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])||1};
 const mano=e=>e.pointerType==='touch'||e.pointerType==='mouse'&&yrLleno()&&!e.button;
 /* un dedo dibuja o mueve un sticker si la hoja está abierta para eso; si no, corre el papel */
 const usa=e=>ed()&&(jrMano?jrM.dedo||e.pointerType==='mouse':!!e.target.closest('.it'));
 v.addEventListener('pointerdown',e=>{if(!on()||!mano(e))return;para();pts.set(e.pointerId,loc(e));const [x,y]=medio();
  if(pts.size===2&&!(ed()&&!jrMano&&jrSel))g={m:'dos',d:dist(),x,y,mov:false};else if(pts.size===1&&!usa(e))g={m:'uno',x,y,mov:false};else g=null;vel=[0,0];ut=e.timeStamp});
 v.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;if(e.pointerType==='mouse'&&!e.buttons){pts.clear();g=null;return}pts.set(e.pointerId,loc(e));if(!g)return;const [x,y]=medio();
  if(!g.mov){if(g.m==='uno'&&Math.hypot(x-g.x,y-g.y)<7)return;g.mov=true;g.x=x;g.y=y;if(e.pointerType==='mouse')try{v.setPointerCapture(e.pointerId)}catch(_){}}
  const dt=Math.max(1,e.timeStamp-ut);ut=e.timeStamp;vel=[vel[0]*.6+(x-g.x)/dt*.4,vel[1]*.6+(y-g.y)/dt*.4];Z.x+=x-g.x;Z.y+=y-g.y;g.x=x;g.y=y;
  if(g.m==='dos'&&pts.size>1){const d=dist();cerca(Math.min(Math.max(b0*4,2400),Math.max(b0,Z.w*d/g.d)),x,y);g.d=d}pone(false)});
 const fin=e=>{if(!pts.delete(e.pointerId)||!g)return;const h=g;if(h.mov)cal=Date.now();
  if(pts.size){const [x,y]=medio();g=pts.size===1?{m:'uno',x,y,mov:true}:null;if(ed())g=null;pone(true);return}g=null;if(!h.mov)return;pone(true);
  if(h.m==='uno'&&e.timeStamp-ut<60&&Math.hypot(...vel)>.25){let t=performance.now();const paso=n=>{const dt=Math.min(40,n-t);t=n;Z.x+=vel[0]*dt;Z.y+=vel[1]*dt;vel=vel.map(q=>q*Math.pow(.994,dt));pone(false);an=Math.hypot(...vel)>.03?requestAnimationFrame(paso):0};an=requestAnimationFrame(paso)}};
 v.addEventListener('pointerup',fin);v.addEventListener('pointercancel',fin);
 v.addEventListener('wheel',e=>{if(!on())return;const [x,y]=loc(e);if(e.ctrlKey){e.preventDefault();para();cerca(Math.min(Math.max(b0*4,2400),Math.max(b0,Z.w*Math.exp(-e.deltaY*.01))),x,y);pone(false);clearTimeout(s.rz);s.rz=setTimeout(()=>pone(true),120);return}
  if(Z.w<b0+2&&!yrLleno())return;const a=Z.x,b=Z.y;Z.x-=e.deltaX;Z.y-=e.deltaY;pone(false);if(yrLleno()||Z.x!==a||Z.y!==b)e.preventDefault()},{passive:false});
 /* en Safari de la Mac, acercar con el trackpad llega como gesto */
 let gw=0;v.addEventListener('gesturestart',e=>{e.preventDefault();gw=Z.w});v.addEventListener('gesturechange',e=>{e.preventDefault();if(pts.size||!on())return;const [x,y]=loc(e);cerca(Math.min(Math.max(b0*4,2400),Math.max(b0,gw*e.scale)),x,y);pone(false)});v.addEventListener('gestureend',e=>{e.preventDefault();pone(true)});
 /* después de correr la hoja no se abre nada; y de lejos, tocar un lugar lo acerca */
 v.addEventListener('click',e=>{if(!on())return;if(Date.now()-cal<350){e.stopPropagation();e.preventDefault();return}
  if(yrLleno()&&!ed()&&e.detail!==0&&Z.w*.079<66&&b0){e.stopPropagation();e.preventDefault();const [x,y]=loc(e);z.acerca(x,y)}},true);
 const z={Z,mide(){const li=!on();v.classList.toggle('yrv',!li);if(li){p.style.width=p.style.transform='';v.style.height='';cw=b0=0;return}const c=v.clientWidth;if(!c)return;const n=base(),lejos=!b0||Z.w<b0+2;if(!yrLleno())v.style.height=Math.ceil(n*H)+'px';else v.style.height='';b0=n;if(lejos)Z.w=n;pone(true)},
  acerca(x,y){const w=Math.max(1560,b0*1.6);anima(w,x??v.clientWidth/2,y??v.clientHeight/2)},pasa(k){anima(Z.w*k,v.clientWidth/2,Math.min(v.clientHeight,innerHeight)/2)},entera(){anima(b0,v.clientWidth/2,v.clientHeight/2)},lejos:()=>!!b0&&Z.w*.079<66,
  a(m){const c=(40+1520*(m+.5)/12)/s.W;if(!b0)return;const w=Math.max(1560,b0*1.6);para();Z.w=w;Z.x=v.clientWidth/2-w*c;Z.y=0;pone(true)}};
 if(window.ResizeObserver)new ResizeObserver(()=>z.mide()).observe(v);
 return z}
/* la ventana de un día */
let ayId='',ayDia='',ayC=-1,ayF='',ayK=0;
function ayCol(){const f=$('#ayForm').elements,b=!!f.hasta.value&&f.hasta.value!==f.dia.value,o={b,c:ayC,f:ayF},F=yrF(o),l=ayC>=0&&!YO.includes(ayC)?[...YO,ayC]:YO;
 $('#ayCol').innerHTML=[-1,...l].map(i=>`<button type="button" class="jcol${i<0?' no':''}" data-ayc="${i}" aria-pressed="${ayC===i}" aria-label="${i<0?'Sin color':YN[i]}" style="background:${i<0?'transparent':YC[i]}"></button>`).join('');
 $('#ayTin').innerHTML=YT.map((c,i)=>`<button type="button" class="jcol" data-ayk="${i}" aria-pressed="${ayK===i}" aria-label="Tinta ${YTN[i]}" style="background:${c}"></button>`).join('');
 $('#ayFor').innerHTML=yrFs(b).map(x=>`<button type="button" data-ayf="${x}" aria-pressed="${F===x}"><i class="i${x}" style="--c:${x!=='m'&&YC[ayC]||YT[ayK]}"></i>${YF[x]}</button>`).join('');
 const t=$('#ayTexto');t.style.color=YT[ayK]}
function ayAbre(d,h,id){const k=yrK(),v=yrDias(k,agIdx())[d]||{n:[],r:[],x:[]},mias=[...v.n,...v.r],o=id===undefined?h?null:v.n[0]:mias.find(q=>q.i===id),f=$('#ayForm').elements;
 ayDia=d;ayId=o?o.i:'';ayC=o?o.c:-1;ayF=o?o.f:'';if(o)ayK=o.k;$('#ayT').textContent=diaLargo(d);f.texto.value=o?o.t:'';f.dia.value=o?o.a:d;f.hasta.value=o?o.b:h||'';
 f.dia.min=jrAno+'-01-01';f.dia.max=jrAno+'-12-31';
 $('#ayYa').innerHTML=mias.filter(q=>q!==o).map(q=>`<button type="button" class="ax ${q.b?'xr':'xn'}" data-ayo="${esc(q.i)}">${yrMia(q,q.b?'del '+esc(fechaCorta(q.a))+' al '+esc(fechaCorta(q.b)):'')}</button>`).join('')+v.x.map(yrX).join('')+(o?`<button type="button" class="ayotra" data-ayo="">+ Otra cosa este día</button>`:'');
 $('#ayBorra').hidden=!o;$('#ayIr').dataset.d=d;ayCol();dlgOpen($('#ayDlg'));if(!yrLleno())f.texto.focus()}
$('#ayDlg').addEventListener('click',async ev=>{const D=$('#ayDlg'),q=s=>ev.target.closest(s);let b;
 if(ev.target===D||q('[data-ayx]')||q('#ayIr'))dlgClose(D);
 else if(b=q('[data-ayc]')){ayC=+b.dataset.ayc;if(ayC<0&&(ayF==='q'||ayF==='o'||ayF==='b'))ayF='';ayCol()}
 else if(b=q('[data-ayk]')){ayK=+b.dataset.ayk;ayCol()}
 else if(b=q('[data-ayf]')){const f=b.dataset.ayf;ayF=ayF===f&&f!=='v'?'':f;if('bqov'.includes(ayF)&&ayF&&ayC<0)ayC=2;ayCol()}
 else if(b=q('[data-ayo]'))ayAbre(ayDia,'',b.dataset.ayo);
 else if(q('#ayBorra')){const i=ayId,k=yrK(),o=yrNotas(k).find(x=>x.i===i);dlgClose(D);if(o&&await preguntar(o.t?'¿Borro "'+o.t+'" del año?':'¿Le saco la marca a ese día?',o.t?'Borrar':'Sacar')){hoPone(k,{dias:{['n-'+i]:''}});yrVe(k)}}});
$('#ayForm').addEventListener('input',ev=>{if(ev.target.name==='hasta'||ev.target.name==='dia')ayCol()});
$('#ayForm').addEventListener('submit',ev=>{ev.preventDefault();ev.stopPropagation();const f=ev.target.elements,t=f.texto.value.trim().slice(0,120);let a=f.dia.value||ayDia,b=f.hasta.value;if(b&&b<a)[a,b]=[b,a];if(b===a)b='';if(a.slice(0,4)!==jrAno){toast('Esta hoja es de '+jrAno);return}
 if(!t&&ayC<0&&!b&&!yrF({b:'',c:-1,f:ayF})){f.texto.focus();toast('Escribí algo o elegí un color');return}
 if(b&&ayC<0&&ayF!=='r'&&!ayId)ayC=YO[(ayK+2)%YO.length];const k=yrK();dlgClose($('#ayDlg'));hoPone(k,{dias:{['n-'+(ayId||newId())]:JSON.stringify({a,b,t,c:ayC,f:ayF,k:ayK})}});yrVe(k);toast('Listo')});
function yrVe(k){const s=jrS.get(k);if(s){yrLlena(s);jrPinta(k)}}
document.addEventListener('click',ev=>{const t=ev.target;if(!t.closest)return;const b=t.closest('[data-ad]'),q=t.closest('[data-yr]'),s=jrAno&&jrS.get(yrK());
 if(b){if(jrHK||yrArr&&yrArr.fue)return;if(t.closest('.an')&&!yrLleno()){agSetV('dia');agCur=b.dataset.ad;agBuild();location.hash='#agenda'}else ayAbre(b.dataset.ad)}
 else if(q&&s){const a=q.dataset.yr;if(a==='sale')yrSale();else if(a==='lista'){jrFija[jrFija.has(s.k)?'delete':'add'](s.k);jrPinta(s.k);yrPant();yrEntra()}else if(a==='mas')s.vz.pasa(1.5);else if(a==='menos')s.vz.pasa(1/1.5);else s.vz.entera()}
 else if(t.closest('[data-jrano]')){if(jrAno)yrSale();else yrAbre()}});
/* con el mouse, en la compu, arrastrar de un día a otro marca un período */
let yrArr=null;
document.addEventListener('pointerdown',ev=>{yrArr=null;const b=ev.pointerType==='mouse'&&!ev.button&&!jrHK&&!yrLleno()&&ev.target.closest&&ev.target.closest('.ad');if(b)yrArr={a:b.dataset.ad,b:b.dataset.ad,fue:false}});
document.addEventListener('pointerover',ev=>{const b=yrArr&&!yrArr.ok&&ev.target.closest&&ev.target.closest('.ad');if(!b)return;if(!ev.buttons){yrArr=null;return}if(b.dataset.ad!==yrArr.a)yrArr.fue=true;yrArr.b=b.dataset.ad;const [x,y]=[yrArr.a,yrArr.b].sort();$$('.ad').forEach(q=>q.classList.toggle('va',yrArr.fue&&q.dataset.ad>=x&&q.dataset.ad<=y))});
document.addEventListener('pointerup',()=>{if(!yrArr||!yrArr.fue||yrArr.ok)return;$$('.ad.va').forEach(q=>q.classList.remove('va'));const [x,y]=[yrArr.a,yrArr.b].sort();yrArr.ok=true;if(x!==y)setTimeout(()=>ayAbre(x,y),0)});
/* flechas para ir de día en día y de mes en mes */
document.addEventListener('keydown',ev=>{const b=ev.target.classList&&ev.target.classList.contains('ad')&&ev.target,m=b&&{ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[ev.key];if(!m)return;ev.preventDefault();const [y,mm,dd]=b.dataset.ad.split('-').map(Number),q=new Date(y,mm-1+m[0]+1,0).getDate(),d=m[0]?new Date(y,mm-1+m[0],Math.min(dd,q)):new Date(y,mm-1,dd+m[1]),n=b.closest('.agr').querySelector(`[data-ad="${ymd(d)}"]`);if(n){b.tabIndex=-1;n.tabIndex=0;n.focus()}});

/* una hoja: la agenda de abajo, las cosas pegadas, la tinta, y mover, girar y agrandar con el mouse, el dedo o dos dedos */
function jrMonta(k){const [W,H]=JDIM(k),anio=k.startsWith('anio-'),sem=anio||k.startsWith('sem-'),box=document.createElement('article');box.className='hbox'+(sem?anio?' danio':'':' suelta');box.dataset.hoja2=k;
 box.innerHTML=`<div class="hherr">${sem?'':'<span>Tu página libre</span>'}${anio?`<button type="button" class="ghost sm yrs" data-yr="sale">‹ Volver</button><button type="button" class="ghost sm yrw" data-yr="menos" aria-label="Alejar">−</button><button type="button" class="ghost sm yrw" data-yr="mas" aria-label="Acercar">+</button>`:sem?`<button type="button" class="ghost sm hver" data-jrver="${k}">${ic('hoja')}<span>Ver la hoja</span></button>`:''}<button type="button" class="ghost sm" data-jred="${k}">${ic('carita')}<span>Decorar</span></button><button type="button" class="ghost sm" data-jred="${k}" data-m="1">${ic('lapiz')}<span>A mano</span></button></div><div class="hrueda"><div class="pag">${sem?'<div class="hb"></div>':''}<div class="jcosas"></div><canvas class="jcv" aria-hidden="true"></canvas><canvas class="jcv" aria-hidden="true"></canvas></div></div>${anio?'<div class="yrp"><span>Tocá un mes para acercarlo</span><button type="button" data-yr="entera">Ver entera</button><button type="button" data-yr="lista" class="yrl"><b>Mes por mes</b><b>Ver la hoja</b></button></div>':''}`;
 const pg=box.querySelector('.pag'),[cv,vivo]=box.querySelectorAll('canvas'),s={k,W,H,sem,anio,box,el:pg,b:box.querySelector('.hb'),z:box.querySelector('.jcosas'),cv,vivo,t:null,base:{}},pts=new Map();let g=null;
 const esc6=()=>pg.getBoundingClientRect().width/W,el=i=>pg.querySelector(`[data-ji="${CSS.escape(i)}"]`),on=()=>jrHK===k;
 const pos=e=>{const r=pg.getBoundingClientRect(),q=r.width/W;return[(e.clientX-r.left)/q,(e.clientY-r.top)/q]};
 const ve=o=>{const n=el(o.i);if(!n)return;n.style.cssText=jrEst(o,W,s.H);const j=n.querySelector('.jt,.tj');if(j&&o.t==='tx')j.style.fontSize=(o.s/W*100).toFixed(2)+'cqw';else if(j)j.style.fontSize=/font-size:([^"]+)"/.exec(tjHTML(o,W))[1]};
 const dos=()=>{const [a,b]=[...pts.values()];return{d:Math.hypot(a[0]-b[0],a[1]-b[1]),a:Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI}};
 const M=tMano({pg,cv,vivo,w:W,quieto:anio,alto:()=>s.H,lee:()=>jrVe(k).tinta,on:()=>jrMano&&on(),pinta:()=>jrPinta(k),barra:jrBarra,mov:v=>{jrMov=v},pone:(n,a)=>jrSet({tinta:n},false,{tinta:a}),
  lazo:r=>{const id=newId();jrMano=false;jrSel=id;jrSet({items:[...jrItems(),{i:id,...r.it}],tinta:r.quedan});toast('Listo: ahora lo movés como un sticker')}});
 if(window.ResizeObserver)new ResizeObserver(()=>{if(!jrMov)jrTinta(s)}).observe(pg);
 pg.addEventListener('pointerdown',e=>{if(e.button>0&&e.button!==5)return;
  /* con el lápiz se escribe directo sobre cualquier hoja, salvo que toque un botón, una tilde o un campo */
  if(!on()){if(e.pointerType!=='pen'||jrLista(k)||e.target.closest('button:not(.ad),input,textarea,label,a'))return;jrAbre(k,true)}
  if(jrMano){M.baja(e);return}const p=pos(e);pts.set(e.pointerId,p);const o=jrSel&&jrIt(jrSel);
  if(pts.size===2&&o){const z=dos();g={m:'pinza',o:{...o},n:{...o},z,mov:true};jrMov=true;return}
  const it=e.target.closest('.it'),id=it&&it.dataset.ji;
  if(o&&e.target.closest('[data-mango]')){e.preventDefault();try{pg.setPointerCapture(e.pointerId)}catch(_){}g={m:'giro',id:e.pointerId,o:{...o},n:{...o},d:Math.hypot(p[0]-o.x,p[1]-o.y)||1,a:Math.atan2(p[1]-o.y,p[0]-o.x)*180/Math.PI};jrMov=true;return}
  if(!id){g={m:'nada',id:e.pointerId,p};return}
  if(e.pointerType==='touch'&&id!==jrSel){g={m:'toque',id:e.pointerId,p,i:id};return}
  e.preventDefault();if(id!==jrSel){jrSel=id;jrCaja='';jrPinta();jrBarra()}const q=jrIt(id);if(!q)return;const n=el(id);if(n)n.focus({preventScroll:true});try{pg.setPointerCapture(e.pointerId)}catch(_){}g={m:'mover',id:e.pointerId,o:{...q},n:{...q},p};jrMov=true});
 pg.addEventListener('pointermove',e=>{if(!on())return;if(M.mueve(e))return;if(!pts.has(e.pointerId)||!g)return;const p=pos(e);pts.set(e.pointerId,p);
  if(g.m==='toque'||g.m==='nada'){if(Math.hypot(p[0]-g.p[0],p[1]-g.p[1])*esc6()>9)g.lejos=true;return}
  if(g.m==='pinza'){if(pts.size<2)return;const z=dos();Object.assign(g.n,jrEsc(g.o,z.d/(g.z.d||1)),{r:Math.round((+g.o.r||0)+z.a-g.z.a)});ve(g.n);return}
  if(e.pointerId!==g.id)return;g.mov=true;
  if(g.m==='mover'){g.n.x=+Math.min(W,Math.max(0,g.o.x+p[0]-g.p[0])).toFixed(1);g.n.y=+Math.min(s.H,Math.max(0,g.o.y+p[1]-g.p[1])).toFixed(1)}
  else{let r=Math.round((+g.o.r||0)+Math.atan2(p[1]-g.o.y,p[0]-g.o.x)*180/Math.PI-g.a);r=((r+540)%360)-180;if(Math.abs(r)<4)r=0;Object.assign(g.n,jrEsc(g.o,Math.hypot(p[0]-g.o.x,p[1]-g.o.y)/g.d),{r})}
  ve(g.n)});
 const fin=e=>{if(M.sube(e)){pts.clear();return}const estaba=pts.delete(e.pointerId);if(!g||!estaba)return;const h=g;
  if(h.m==='pinza'){if(pts.size)return}else if(h.id!==e.pointerId)return;g=null;jrMov=false;if(!on())return;
  if(h.m==='toque'){if(!h.lejos&&e.type==='pointerup'){jrSel=h.i;jrCaja='';jrPinta();jrBarra()}return}
  if(h.m==='nada'){if(!h.lejos&&e.type==='pointerup'&&(jrSel||jrCaja)){jrSel=null;jrCaja='';jrPinta();jrBarra()}return}
  if(h.mov){const {x,y,w,r,s}=h.n;jrCambia(h.o.i,{x,y,w,r,...(s?{s}:{})})}else jrPinta()};
 pg.addEventListener('pointerup',fin);pg.addEventListener('pointercancel',fin);
 pg.addEventListener('dblclick',e=>{const o=on()&&jrSel&&jrIt(jrSel);if(o&&e.target.closest('.it'))jrEdita(o)});
 pg.addEventListener('keydown',e=>{const i=on()&&e.target.dataset&&e.target.dataset.ji,o=i&&jrIt(i);if(!o)return;const q=e.key,d=e.shiftKey?20:5;
  if(q==='Enter'||q===' '){e.preventDefault();if(jrSel===i)jrEdita(o);else{jrSel=i;jrPinta();jrBarra()}return}
  if(jrSel!==i)return;const m={ArrowLeft:[-d,0],ArrowRight:[d,0],ArrowUp:[0,-d],ArrowDown:[0,d]}[q];
  if(m){e.preventDefault();jrCambia(i,{x:Math.min(W,Math.max(0,o.x+m[0])),y:Math.min(s.H,Math.max(0,o.y+m[1]))})}
  else if(q==='Delete'||q==='Backspace'){e.preventDefault();jrBorra(i)}
  else if(q==='+'||q==='-'){e.preventDefault();jrTam(o,q==='+'?1.1:1/1.1)}
  else if(q==='Escape'){e.stopPropagation();jrHace('listo')}});
 pg.addEventListener('dragover',e=>{if(jrArr||[...(e.dataTransfer&&e.dataTransfer.types||[])].includes('Files'))e.preventDefault()});
 pg.addEventListener('drop',e=>{const f=e.dataTransfer.files&&e.dataTransfer.files[0];if(!jrArr&&!f)return;e.preventDefault();if(!on())jrAbre(k,false);const p=pos(e);if(jrArr){jrSticker(jrArr,p[0],p[1]);jrArr=null}else jrArchivo(f,p[0],p[1])});
 if(anio)s.vz=yrVisor(s);jrS.set(k,s);return s}
const jrTiene=k=>{const d=hoVista(k);return!!(d.items.length||d.tinta.length)};
/* la página libre de antes aparece debajo de su semana solo si tiene algo */
function jrSuelta(lun){const k='deco-'+lun,hay=jrTiene(k)||jrHK===k,s=jrS.get(k),a=jrS.get('sem-'+lun);if(!a)return;if(hay&&!s){a.box.after(jrMonta(k).box);jrPinta(k)}else if(!hay&&s){s.box.remove();jrS.delete(k)}else if(s)jrPinta(k)}
function jrLlego(k){if(k.startsWith('anio-')){if(vista==='journal'&&jrS.has(k)){yrVe(k);if(k===jrHK)jrBarra()}return}const lun=k.slice(k.indexOf('-')+1),s=jrS.get('sem-'+lun);if(!s||vista!=='journal')return;jrLlena(s);if(k==='sem-'+lun)jrPinta(k);else jrSuelta(lun);if(k===jrHK)jrBarra()}
function renderJournal(){const z=$('#jrTira');yrPant();if(!z||vista!=='journal')return;if(!jrMes)jrMes=ymd(new Date()).slice(0,7);const ks=monthKeys(),n=ks.indexOf(jrMes),[y,m]=jrMes.split('-').map(Number),ls=jrLun(jrMes);
 $$('[data-jrano]').forEach(a=>a.setAttribute('aria-pressed',!!jrAno));{$('#v-journal').classList.toggle('enanio',!!jrAno);$$('[data-jrn]').forEach(b=>{b.hidden=!!jrAno&&b.dataset.jrn!=='0'&&(+b.dataset.jrn>0?+jrAno>=yrUlt():+jrAno<=2027)})}
 $('#jrTit').textContent=jrAno?'El año':cap1(MESES[m-1])+' '+y;
 if(jrAno){const k=yrK();if(z._k!==k){jrYa();z._k=k;jrS.clear();z.replaceChildren(jrMonta(k).box)}jrLlena(jrS.get(k));jrPinta(k)}else{
 if(z._k!==jrMes){jrYa();z._k=jrMes;jrS.clear();z.replaceChildren(...ls.map(l=>jrMonta('sem-'+l).box))}
 const idx=agIdx();ls.forEach(l=>{jrLlena(jrS.get('sem-'+l),idx);jrPinta('sem-'+l);jrSuelta(l)})}
 const nb=(q,f)=>q?`<button type="button" class="ghost" data-jrm="${q}">${f<0?'‹ ':''}${cap1(MESES[+q.slice(5)-1])}${f>0?' ›':''}</button>`:'<span></span>',fh=jrAno?'':nb(ks[n-1],-1)+nb(ks[n+1],1),fe=$('#jrFin');if(fe._h!==fh){fe.innerHTML=fh;fe._h=fh}
 const r=$('#jrMeses'),hm=`<button type="button" class="jano" data-jrano aria-pressed="${!!jrAno}">${ic('agenda')}Año</button>`+ks.map(q=>`<button type="button" data-jrm="${q}" aria-pressed="${!jrAno&&q===jrMes}" aria-label="${cap1(MESES[+q.slice(5)-1])} ${q.slice(0,4)}" style="--mc:${JMC[+q.slice(5)-1]}">${MES3[+q.slice(5)-1]}</button>`).join('');if(r._h!==hm){r.innerHTML=hm;r._h=hm}
 jrBarra()}
const JMC=['#c3d3e8','#efc8c8','#c9d6b8','#ecdfc4','#e3b195','#f0d0b6','#b8c9e0','#d6cbe8','#dcd6c3','#dfb497','#bccbb2','#9fb0cf'];

/* barra: aparece al decorar o escribir. Sin nada elegido suma cosas; con algo elegido, lo acomoda */
const jb=(a,i,t,x)=>`<button type="button" data-jr="${a}" ${x||''}>${ic(i)}<span>${t}</span></button>`;
const jrModos=()=>`<div class="seg jmod" role="group" aria-label="Qué estás haciendo"><button type="button" data-jr="modmover" aria-pressed="${!jrMano}">${ic('carita')}Decorar</button><button type="button" data-jr="modmano" aria-pressed="${jrMano}">${ic('lapiz')}A mano</button></div>`;
const jrVuelta=()=>jb('undo','undo','Deshacer',jrUndo.length?'':'disabled')+jb('redo','redo','Rehacer',jrRedo.length?'':'disabled');
/* colores y grosores de la herramienta elegida */
function manoPaleta(hay,rodea){const h=!rodea&&jrM.h==='lazo'?'lap':jrM.h,M=jrM[h],gros=(l,n)=>`<div class="jgr">${l.map((g,i)=>`<button type="button" data-jrmg="${g}" aria-pressed="${M.g===g}" aria-label="${n[i]}"><i style="width:${[6,11,18][i]}px;height:${[6,11,18][i]}px"></i></button>`).join('')}</div>`;let q;
 if(h==='lap'||h==='res')q=`<div class="jcolores">${(h==='lap'?TCOL:TRES).map((x,i)=>`<button type="button" class="jcol" data-jrmc="${i}" aria-pressed="${M.c===i}" aria-label="${(h==='lap'?TNOM:TRNOM)[i]}" style="background:${x}"></button>`).join('')}</div>`+gros(h==='lap'?[1.5,2.4,5]:[12,20,32],['Fino','Medio','Grueso']);
 else if(h==='goma')q=`<div class="seg"><button type="button" data-jrmt="" aria-pressed="${!M.todo}">Por donde paso</button><button type="button" data-jrmt="1" aria-pressed="${M.todo}">Trazo entero</button></div>`+gros([6,12,24],['Chica','Mediana','Grande'])+(rodea?`<button type="button" class="ghost sm" data-jr="tintasin" ${hay?'':'disabled'}>Borrar todo lo escrito</button>`:'');
 else q='<p class="note">Rodeá lo que escribiste para moverlo, girarlo o agrandarlo.</p>';
 return q+(jrTactil()?`<label class="jdedo"><input type="checkbox" class="chk" data-jrdedo ${jrM.dedo?'checked':''}>Escribir con el dedo</label>`:'')}
const manoHerr=rodea=>[['lap','lapiz','Lapicera'],['res','resalta','Resaltador'],['goma','goma','Goma'],...(rodea?[['lazo','lazo','Rodear']]:[])].map(([k,i,n])=>jb('h-'+k,i,n,`aria-pressed="${jrM.h===k||(!rodea&&k==='lap'&&jrM.h==='lazo')}"`)).join('');
const jrCab=t=>`<div class="sh"><h3>${t}</h3><button type="button" class="x" data-jr="cerrar" aria-label="Cerrar">✕</button></div>`;
function jrBarra(){hlBarras();const b=$('#jrBar');if(!b)return;const v=vista==='journal'&&!!jrHK,H=document.documentElement.classList;$('#jrHerr').hidden=!v;H.toggle('jcon',v);H.toggle('jmano',v&&jrMano);if(!v)return;const o=jrSel&&jrIt(jrSel),sem=!jrHK.startsWith('deco-');let h;const fin=jb('fin','ok','Terminar','class="fuerte"');
 if(jrMano)h=jrModos()+manoHerr(true)+jrVuelta()+fin;
 else if(o)h=jb('listo','ok','Listo','class="fuerte"')+(o.t==='tx'||o.t==='tj'?jb('editar','letra','Editar'):o.t==='fo'?jb('foto','foto','Cambiar')+jb('marco','marco','Marco'):o.t==='ci'?jb('cinta','cinta','Dibujo'):'')+jb('mas','mas','Agrandar')+jb('menos','menos','Achicar')+jb('gder','girar','Girar')+jb('gizq','girari','Al revés')+jb('arriba','arriba','Adelante')+jb('abajo','abajo','Atrás')+jb('dup','dup','Duplicar')+jb('borrar','tacho','Borrar')+jrVuelta();
 else h=jrModos()+jb('fotonueva','foto','Foto')+jb('stickers','carita','Stickers',`aria-expanded="${jrCaja==='stickers'}"`)+(sem?jb('tarjetas','hoja','Tarjetas',`aria-expanded="${jrCaja==='tarjetas'}"`):'')+jb('texto','letra','Texto')+jb('cinta','cinta','Cinta',`aria-expanded="${jrCaja==='cinta'}"`)+(sem?'':jb('papel','hoja','Papel',`aria-expanded="${jrCaja==='papel'}"`))+jrVuelta()+fin;
 if(b._h!==h){b.innerHTML=h;b._h=h}
 const c=$('#jrCaja');let q='';
 if(jrMano)q=manoPaleta(jrTin().length,true);
 else if(jrCaja==='stickers')q=jrCab('Stickers')+`<div class="seg">${[['dib','Dibujos'],['com','Comidas'],['cos','Cosas'],['mar','Marcas'],['car','Carteles']].map(([k,n])=>`<button type="button" data-jrt="${k}" aria-pressed="${jrTab===k}">${n}</button>`).join('')}</div><div class="jst${jrTab==='car'?' anchos':''}">${Object.keys(DIB).filter(k=>DIB[k][1]===jrTab).map(k=>`<button type="button" draggable="true" data-jrst="${k}" aria-label="${esc(DIB[k][0])}">${calco(k)}</button>`).join('')}</div>`;
 else if(jrCaja==='tarjetas')q=jrCab('Tarjetas')+`<div class="jop jtj">${Object.entries(TJ).map(([k,[n,,c]])=>`<button type="button" data-jrtj="${k}"><i style="--c:${TJC[c]}" class="${k}"></i>${n}</button>`).join('')}</div>`;
 else if(jrCaja==='cinta')q=jrCab('Cintas')+`<div class="jop">${Object.entries(JCIN).map(([k,n])=>`<button type="button" data-jrci="${k}"><span class="ci ci-${k}"></span>${n}</button>`).join('')}</div>`;
 else if(jrCaja==='papel')q=jrCab('Papel de esta página')+`<div class="jop">${Object.entries(JPAP).map(([k,n])=>`<button type="button" data-jrpa="${k}" aria-pressed="${(jrDoc().papel||'cuadri')===k}"><span class="pag p-${k}"></span>${n}</button>`).join('')}</div>`;
 else if(jrCaja==='marco'&&o&&o.t==='fo')q=jrCab('Marco de la foto')+`<div class="seg">${Object.entries(JMAR).map(([k,n])=>`<button type="button" data-jrma="${k}" aria-pressed="${(o.m||'polaroid')===k}">${n}</button>`).join('')}</div>${(o.m||'polaroid')==='polaroid'?`<label>Lo que dice abajo<input id="jrPie" maxlength="40" value="${esc(o.txt||'')}" placeholder="Ej: domingo en el parque" autocomplete="off"></label>`:''}`;
 c.hidden=!q;c.className='jcaja'+(jrMano?' tira':'');if(c._h!==q&&!(c.contains(document.activeElement)&&document.activeElement.id==='jrPie')){const s=c.scrollTop;c.innerHTML=q;c._h=q;c.scrollTop=s}}
const jrTactil=()=>(navigator.maxTouchPoints||0)>0;
function jrModo(m){jrMano=m;jrSel=null;jrCaja='';jrPinta();jrBarra()}
/* abrir una hoja para decorar o escribir, y terminar */
function jrAbre(k,mano){if(!jrS.has(k))return;if(jrHK!==k){jrCierra();jrHK=k}jrModo(!!mano);const s=jrS.get(k),r=s.el.getBoundingClientRect();if(s.anio)return;if(esCel()||r.top>innerHeight*.7||r.bottom<innerHeight*.3)s.box.scrollIntoView({block:'start'})}
function jrCierra(){const k=jrHK;if(!k)return;jrLimpia();jrHK='';jrSel=null;jrCaja='';jrUndo=[];jrRedo=[];jrMano=false;jrMov=false;jrPinta(k);if(k.startsWith('deco-')&&vista==='journal')jrSuelta(k.slice(5));jrBarra()}
function jrIr(d){const m=ymd(d).slice(0,7),ks=monthKeys();jrCierra();jrAno='';jrMes=ks.includes(m)?m:m<ks[0]?ks[0]:ks[ks.length-1];renderJournal();riel();jrEntra(ymd(monday(d)))}
/* al entrar se ve la semana de hoy; si es la primera del mes, el mes desde arriba */
function jrEntra(l){if(vista!=='journal')return;l=l||ymd(monday(new Date()));const s=jrS.get('sem-'+l);if(s&&jrLun(jrMes)[0]!==l)s.box.scrollIntoView({block:'start'});else window.scrollTo(0,0)}
/* la hoja que más se está viendo: ahí va lo que se pega con Ctrl+V */
function jrVis(){if(jrHK)return jrHK;let m='',d=1e9;jrS.forEach((s,k)=>{const r=s.el.getBoundingClientRect(),x=r.top<=innerHeight/2&&r.bottom>=innerHeight/2?0:Math.min(Math.abs(r.top-innerHeight/2),Math.abs(r.bottom-innerHeight/2));if(x<d){d=x;m=k}});return m}
/* fotos que se borraron de la hoja: se van del todo al terminar, así Deshacer las puede recuperar */
function jrLimpia(){jrBasura.forEach(k=>{const usa=jrItems().some(o=>o.t==='fo'&&o.k===k);if(!usa)delFoto('deco-'+k,true)});jrBasura.clear()}
function jrBorra(i){const o=jrIt(i);if(!o)return;if(o.t==='fo')jrBasura.add(o.k);jrSel=null;jrCaja='';jrSet({items:jrItems().filter(x=>x.i!==i)});toast('Borrado. Con Deshacer vuelve.')}
const jrProp=k=>new Promise(r=>{const im=new Image();im.onload=()=>r(im.naturalWidth/im.naturalHeight||1);im.onerror=()=>r(1);im.src=FOT['deco-'+k]||''});
async function jrFotoLista(k){const p=await Promise.race([jrProp(k),new Promise(r=>setTimeout(()=>r(1),1500))]);if(!jrHK){const v=jrVis();if(!v)return;jrAbre(v,false)}const o=jrItems().find(x=>x.t==='fo'&&x.k===k);if(o)jrCambia(o.i,{p});else jrSuma({t:'fo',k,m:'polaroid',p,w:230,r:jrR(),txt:''},jrPos&&jrPos[0]||undefined,jrPos&&jrPos[1]||undefined);jrPos=null}
let jrPos=null;
async function jrArchivo(f,x,y){if(!f||!/^image\//.test(f.type))return;const k=newId();jrPos=x===undefined?null:[x,y];if(await fileToFoto(f,'deco-'+k))jrFotoLista(k)}
const jrEdita=o=>o.t==='tx'?jrTexto(o):o.t==='tj'?tjAbre(o.k,o):0;
function jrTexto(o){const f=$('#jtDlg').querySelector('form');f.dataset.i=o?o.i:'';$('#jtTit').textContent=o?'Cambiar el texto':'Escribir';f.elements.txt.value=o?o.txt:'';jrTx={f:o?o.f:'mano',c:o?o.c:JCOL[0],res:o?o.res||'':''};jrTxP();dlgOpen($('#jtDlg'));f.elements.txt.focus()}
let jrTx={f:'mano',c:JCOL[0],res:''};
function jrTxP(){$('#jtF').innerHTML=Object.entries(JFONT).map(([k,n])=>`<button type="button" class="f-${k}" data-jtf="${k}" aria-pressed="${jrTx.f===k}">${n}</button>`).join('');
 $('#jtC').innerHTML=JCOL.map(c=>`<button type="button" class="jcol" data-jtc="${c}" aria-pressed="${jrTx.c===c}" aria-label="Color de letra" style="background:${c}"></button>`).join('');
 $('#jtR').innerHTML=JRES.map(c=>`<button type="button" class="jcol${c?'':' no'}" data-jtr="${c}" aria-pressed="${jrTx.res===c}" aria-label="${c?'Resaltado':'Sin resaltar'}" style="background:${c||'transparent'}"></button>`).join('');
 const a=$('#jtTxt');a.className='f-'+jrTx.f;a.style.color=jrTx.c;a.style.backgroundColor=jrTx.res||'#fffdf8'}
const jrAncho=(t,s,f)=>Math.min(540,Math.max(90,Math.max(...t.split('\n').map(l=>l.length))*s*({titulo:.68,mano:.52,cursiva:.48,tinta:.44}[f]||.5)+s));
/* tarjetas: se completan en una ventana */
let tjE={k:'nota',i:'',c:2};
function tjAbre(k,o){const [n,c,col]=TJ[k],v=o?o.v||[]:[];tjE={k,i:o?o.i:'',c:o?+o.c||0:col};$('#tjTit').textContent=n;
 $('#tjCampos').innerHTML=c?c.map((q,i)=>`<label>${q}<input name="v${i}" maxlength="60" value="${esc(v[i]||'')}" autocomplete="off"></label>`).join(''):k==='etiqueta'?`<label>Qué dice<input name="v0" maxlength="24" value="${esc(v[0]||'')}" placeholder="Ej: importante" autocomplete="off"></label>`:`<label>${k==='lista'?'Un renglón por cosa':'Qué dice'}<textarea name="v0" maxlength="300" rows="5">${esc(v[0]||'')}</textarea></label>`;
 tjCol();dlgOpen($('#tjDlg'));const f=$('#tjCampos').querySelector('input,textarea');if(f)f.focus()}
function tjCol(){$('#tjCol').innerHTML=TJC.map((c,i)=>`<button type="button" class="jcol" data-tjc="${i}" aria-pressed="${tjE.c===i}" aria-label="${TJN[i]}" style="background:${c}"></button>`).join('')}
function jrHace(a){if(!jrHK)return;const o=jrSel&&jrIt(jrSel),l=jrItems(),n=l.findIndex(x=>x.i===jrSel);
 const mov=j=>{if(j<0||j>=l.length)return toast(j<0?'Ya está detrás de todo':'Ya está adelante de todo');const q=[...l];q.splice(n,1);q.splice(j,0,o);jrSet({items:q})};
 if(a==='fotonueva'){fotoKey='deco-'+newId();fIn.click()}
 else if(['stickers','papel','cinta','marco','tarjetas'].includes(a)){jrCaja=jrCaja===a?'':a;jrBarra()}
 else if(a==='cerrar'){jrCaja='';jrBarra()}
 else if(a==='fin')jrCierra();
 else if(a==='texto')jrTexto();
 else if(a==='modmano'||a==='modmover')jrModo(a==='modmano');
 else if(a.startsWith('h-')){jrM.h=a.slice(2);jrMG();jrPinta();jrBarra()}
 else if(a==='tintasin'){if(jrTin().length){jrSet({tinta:[]});toast('Borrado. Con Deshacer vuelve.')}}
 else if(a==='undo'||a==='redo'){const de=a==='undo'?jrUndo:jrRedo,u=de.pop();if(u){(a==='undo'?jrRedo:jrUndo).push(u);jrSel=null;hoPone(jrHK,a==='undo'?AgendaHojas.cambios(u.b,u.a):AgendaHojas.cambios(u.a,u.b));jrPinta();jrBarra()}}
 else if(a==='listo'){jrSel=null;jrCaja='';jrPinta();jrBarra()}
 else if(!o)return;
 else if(a==='editar')jrEdita(o);
 else if(a==='foto'){fotoKey='deco-'+o.k;fIn.click()}
 else if(a==='mas'||a==='menos')jrTam(o,a==='mas'?1.15:1/1.15);
 else if(a==='gder'||a==='gizq')jrCambia(o.i,{r:((+o.r||0)+(a==='gder'?8:-8))%360});
 else if(a==='arriba')mov(n+1);else if(a==='abajo')mov(n-1);
 else if(a==='dup'){const {W,H}=jrS.get(jrHK);jrSuma({...o,i:newId()},Math.min(W-20,o.x+34),Math.min(H-20,o.y+34))}
 else if(a==='borrar')jrBorra(o.i)}
const jrEsc=(o,f)=>{const w=Math.min(900,Math.max(28,o.w*f)),q=w/o.w;return o.t==='tx'?{w:+w.toFixed(1),s:+(o.s*q).toFixed(1)}:{w:+w.toFixed(1)}};
const jrTam=(o,f)=>jrCambia(o.i,jrEsc(o,f));
document.addEventListener('click',ev=>{const t=ev.target;if(!t.closest)return;const q=s=>t.closest(s);let b;
 if(b=q('[data-jr]'))jrHace(b.dataset.jr);
 else if(b=q('[data-jred]')){jrAbre(b.dataset.jred,!!b.dataset.m);const s=jrS.get(b.dataset.jred);if(s&&s.vz&&yrLleno()&&s.vz.lejos())s.vz.acerca()}
 else if(b=q('[data-jrver]')){const k=b.dataset.jrver;jrFija[jrFija.has(k)?'delete':'add'](k);b.lastElementChild.textContent=jrFija.has(k)?'Ver como lista':'Ver la hoja';jrPinta(k)}
 else if(b=q('[data-jrst]'))jrSticker(b.dataset.jrst);
 else if(b=q('[data-jrt]')){jrTab=b.dataset.jrt;jrBarra()}
 else if(b=q('[data-jrtj]')){jrCaja='';jrBarra();tjAbre(b.dataset.jrtj)}
 else if(b=q('[data-tjc]')){tjE.c=+b.dataset.tjc;tjCol()}
 else if(b=q('[data-jrci]')){const o=jrSel&&jrIt(jrSel);if(o&&o.t==='ci'){jrCaja='';jrCambia(o.i,{k:b.dataset.jrci})}else{jrCaja='';jrSuma({t:'ci',k:b.dataset.jrci,w:170,r:jrR()})}}
 else if(b=q('[data-jrpa]'))jrSet({papel:b.dataset.jrpa});
 else if(b=q('[data-jrma]')){if(jrSel)jrCambia(jrSel,{m:b.dataset.jrma})}
 else if(b=q('[data-jrmc]')){jrM[jrM.h].c=+b.dataset.jrmc;jrMG();jrBarra()}
 else if(b=q('[data-jrmg]')){jrM[jrM.h].g=+b.dataset.jrmg;jrMG();jrBarra()}
 else if(b=q('[data-jrmt]')){jrM.goma.todo=!!b.dataset.jrmt;jrMG();jrBarra()}
 else if((b=q('#jrMeses [data-jrm]'))&&jrAno&&jrLista(yrK())&&b.dataset.jrm.startsWith(jrAno))$(`[data-am="${b.dataset.jrm.slice(5)}"]`).scrollIntoView({block:'start'});
 else if(b=q('[data-jrm]')){const [y,m]=b.dataset.jrm.split('-').map(Number);jrIr(b.dataset.jrm===todayS().slice(0,7)?new Date():new Date(y,m-1,1))}
 else if((b=q('[data-jrn]'))&&jrAno&&+b.dataset.jrn)yrAbre(String(+jrAno+ +b.dataset.jrn));
 else if(b=q('[data-jrn]')){const [y,m]=jrMes.split('-').map(Number);jrIr(+b.dataset.jrn?new Date(y,m-1+ +b.dataset.jrn,1):new Date())}
 else if(b=q('[data-act=agDiaIr]')){agSetV('dia');agCur=b.dataset.d;agBuild();location.hash='#agenda'}
 else if(b=q('[data-jtf],[data-jtc],[data-jtr]')){const d=b.dataset;if('jtf' in d)jrTx.f=d.jtf;if('jtc' in d)jrTx.c=d.jtc;if('jtr' in d)jrTx.res=d.jtr;jrTxP()}
 else if(q('[data-jtx]')||t.id==='jtDlg')dlgClose($('#jtDlg'));
 else if(q('[data-tjx]')||t.id==='tjDlg')dlgClose($('#tjDlg'))});
document.addEventListener('change',ev=>{if(ev.target.matches&&ev.target.matches('[data-jrdedo]')){jrM.dedo=ev.target.checked;jrMG();jrPinta();jrBarra()}if(ev.target.id==='jrPie'&&jrSel){ev.target.blur();jrCambia(jrSel,{txt:ev.target.value.trim().slice(0,40)})}});
document.addEventListener('submit',ev=>{const f=ev.target,q=f.dataset.form;if(q!=='jtexto'&&q!=='tarjeta')return;ev.preventDefault();ev.stopImmediatePropagation();
 if(q==='tarjeta'){const c=TJ[tjE.k][1],n=c?c.length:1,v=[...Array(n)].map((_,i)=>f.elements['v'+i].value.trim().slice(0,300));dlgClose($('#tjDlg'));if(!v.some(Boolean))return;const o=tjE.i&&jrIt(tjE.i),w=tjE.k==='etiqueta'?Math.round(Math.min(420,(Math.max(3,v[0].length)*.56+1.7)*22)):TJ[tjE.k][3];
  if(o)jrCambia(o.i,{v,c:tjE.c,...(tjE.k==='etiqueta'&&v[0].length!==String(o.v[0]).length?{w}:{})});else jrSuma({t:'tj',k:tjE.k,v,c:tjE.c,w,r:tjE.k==='etiqueta'?0:Math.round(jrR()/3)});return}
 const t=f.elements.txt.value.trim().slice(0,400);dlgClose($('#jtDlg'));if(!t)return;const o=f.dataset.i&&jrIt(f.dataset.i);
 if(o)jrCambia(o.i,{txt:t,...jrTx,w:jrAncho(t,o.s,jrTx.f)});else jrSuma({t:'tx',txt:t,...jrTx,s:32,w:jrAncho(t,32,jrTx.f)})},true);
document.addEventListener('dragstart',e=>{const b=e.target.closest&&e.target.closest('[data-jrst]');if(!b)return;jrArr=b.dataset.jrst;e.dataTransfer.setData('text/plain',DIB[jrArr][0])});
document.addEventListener('dragend',()=>{jrArr=null});
document.addEventListener('keydown',e=>{if(vista!=='journal'||!jrHK||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||document.querySelector('dialog[open]'))return;
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){const a=e.shiftKey?'redo':'undo';if((e.shiftKey?jrRedo:jrUndo).length){e.preventDefault();jrHace(a)}}else if(e.key==='Escape')jrCierra()});
document.addEventListener('paste',e=>{if(vista!=='journal'||/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;const f=[...(e.clipboardData&&e.clipboardData.files||[])][0];if(f){e.preventDefault();const k=jrVis();if(k&&!jrHK)jrAbre(k,false);jrArchivo(f)}});
let jrAn=esCel2();function esCel2(){return !!(window.matchMedia&&matchMedia('(max-width:760px)').matches)}
window.addEventListener('resize',()=>{const c=esCel2();if(c!==jrAn){jrAn=c;if(vista==='journal')jrS.forEach((s,k)=>jrPinta(k))}else jrS.forEach(s=>s.vz&&s.vz.mide())});
/* dibujos de cada sección */
const SECD={hoy:['sol','margarita','hojas','flor'],agenda:['ojo','estrella','lirio','brillos'],journal:['lirio','camara','corazonr','mono'],comida:['palta','limon','cerezas','cafe'],plata:['sobre','casa','bici','estrella'],marcas:['libros','compu','cafe','hojas'],metas:['avion','luna','brillos','arcoiris'],meses:['mariposa','flor','sandia','margarita'],contenido:['camara','estrella','auris','compu'],ajustes:['gato','auris','vela','mate']};
/* palabra pintada para el título de cada sección */
const PINT={hoy:['#e0688f','#f08a4b','#d9a21f'],agenda:['#7a5bb8','#9a7ad0'],journal:['#c73f58','#e0705c','#d98a1f','#5b7f45','#2f7f8a','#3f63b5','#8a4fa8'],comida:['#d9702a','#e5952f'],plata:['#3a56d4','#5b7fd6'],marcas:['#2f7f64','#58a07f'],metas:['#5f7a35','#86a04a'],meses:['#c75a63','#e0878c'],contenido:['#9e503e','#b37f57'],ajustes:['#7a6f61','#9a8c78']};
function pintada(t,c){t=t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();const L=[...t].filter(x=>LET[x]),w=L.reduce((a,x)=>a+LET[x][0]+30,0);return `<svg viewBox="0 0 ${w+14} 128" preserveAspectRatio="xMinYMid meet" style="--pr:${((w+14)/128).toFixed(3)}" aria-hidden="true">${pintar([L.join('')],{x:w/2+7,y:14,alto:100,ancho:w+99,w:20,c,luz:'rgba(255,255,255,.55)',s:L.length*3,mov:9})}</svg>`}
function decorar(){Object.entries(SECD).forEach(([v,[a,...r]])=>{const s=$('#v-'+v),h=s.querySelector('.ph'),p=h.querySelector('.pi');if(p)p.innerHTML=calco(a);const d=document.createElement('div');d.className='cdib';d.innerHTML=r.map(k=>calco(k)).join('');h.append(d);const q=s.querySelector('[data-pinta]');if(q)q.innerHTML=pintada(q.dataset.pinta,PINT[v])});
 $$('[data-dib]').forEach(e=>e.innerHTML=calco(e.dataset.dib))}
/* ---------- navegación ---------- */
const VIEWS=['hoy','agenda','journal','metas','comida','plata','marcas','meses','contenido','ajustes'];
function route(){let h=location.hash.slice(1);if(h==='tareas'||h==='eventos')h='agenda';const v=VIEWS.includes(h)?h:'hoy';vista=v;
 if(!mkIr)mkPag=null;mkIr=false;
 VIEWS.forEach(x=>$('#v-'+x).classList.toggle('on',x===v));
 $$('#nav a,#tabs a,#masDlg a,#arriba .ajus').forEach(a=>{if(a.getAttribute('href')==='#'+v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 const m=$('#masBtn');if(['hoy','agenda','journal','plata','marcas'].includes(v))m.removeAttribute('aria-current');else m.setAttribute('aria-current','page');
 dlgClose($('#masDlg'));if(v!=='journal'){jrCierra();jrYa()}renderMarcas();renderContenido();renderJournal();document.documentElement.dataset.vista=v;if(v==='comida')renderPlan();{const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(document.documentElement).backgroundColor}riel();hojas();if(v==='journal'){if(jrAno)yrEntra();else if(jrMes===todayS().slice(0,7))jrEntra();else window.scrollTo(0,0)}else window.scrollTo(0,0)}
window.addEventListener('hashchange',route);

/* ---------- vistas ---------- */
let wM=monday(new Date()),aTipo='tarea',aRec=null,pM=new Date(),pTipo='gasto',mSel=null;
pM.setDate(1);
const nombre=()=>S.perfil.nombre||meName||'';
function gcalUrl(e){
 const d=e.fecha.replace(/-/g,'');let dates;
 if(e.desde){const h1=e.desde.replace(':','')+'00';let h2=(e.hasta||'').replace(':','')+'00';let d2=d;
  if(!e.hasta){const t=new Date(parse(e.fecha));const [hh,mm]=e.desde.split(':').map(Number);t.setHours(hh+1,mm);d2=ymd(t).replace(/-/g,'');h2=pad(t.getHours())+pad(t.getMinutes())+'00'}
  dates=d+'T'+h1+'/'+d2+'T'+h2}
 else{const t=parse(e.fecha);t.setDate(t.getDate()+1);dates=d+'/'+ymd(t).replace(/-/g,'')}
 const p=new URLSearchParams({action:'TEMPLATE',text:e.titulo||'',dates,ctz:'America/Argentina/Buenos_Aires'});
 if(e.notas)p.set('details',e.notas);if(e.lugar)p.set('location',e.lugar);
 if(e.invitados&&e.invitados.length)p.set('add',e.invitados.join(','));
 return 'https://calendar.google.com/calendar/render?'+p.toString()}
const CAL_TZ='America/Argentina/Buenos_Aires',CAL_KEY='agenda-cal';
const calApi=()=>mode==='db'&&CFG.calendario==='api'&&!!CFG.google;
const okCalLink=u=>typeof u==='string'&&/^https:\/\/(www\.google\.com\/calendar\/|calendar\.google\.com\/)/.test(u);
function calTokGet(){try{const o=JSON.parse(localStorage.getItem(CAL_KEY)||'null');if(o&&o.u===uid&&o.exp>Date.now()+60000)return o.t}catch(e){}return null}
function calTokSet(t){try{localStorage.setItem(CAL_KEY,JSON.stringify({t,u:uid,exp:Date.now()+50*60000}))}catch(e){}if(opened)renderAjustes()}
function calTokClear(){try{localStorage.removeItem(CAL_KEY)}catch(e){}}
async function calConnect(evId){if(!sb||!session)return false;
 try{localStorage.setItem('agenda-cal-pend',JSON.stringify({u:uid,ev:evId||''}))}catch(e){}
 try{const {error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:appUrl(),scopes:'https://www.googleapis.com/auth/calendar.events',queryParams:{login_hint:email,access_type:'online',prompt:'consent'}}});
  if(error)throw error}
 catch(e){localStorage.removeItem('agenda-cal-pend');toast('No pude conectar Google Calendar. Probá de nuevo.')}
 return false}
function calBody(e){const b={summary:e.titulo||'Evento',reminders:{useDefault:true}};if(e.lugar)b.location=e.lugar;if(e.notas)b.description=e.notas;
 if(e.desde){let h=e.hasta,d2=e.fecha;if(!h){const t=parse(e.fecha);const [hh,mm]=e.desde.split(':').map(Number);t.setHours(hh+1,mm);d2=ymd(t);h=pad(t.getHours())+':'+pad(t.getMinutes())}
  b.start={dateTime:e.fecha+'T'+e.desde+':00',timeZone:CAL_TZ};b.end={dateTime:d2+'T'+h+':00',timeZone:CAL_TZ}}
 else{const t=parse(e.fecha);t.setDate(t.getDate()+1);b.start={date:e.fecha};b.end={date:ymd(t)}}
 if(e.invitados&&e.invitados.length)b.attendees=e.invitados.map(x=>({email:x}));
 return b}
const calBusy={};
async function calSend(id){const e=S.eventos.find(x=>x.id===id);if(!e||e.calId||calBusy[id])return;
 const inv=e.invitados||[];
 let t=calTokGet();if(!t){toast('Te llevo a Google para conectar tu Calendar…');await calConnect(id);return}
 if(!await preguntar(inv.length?'Agendo “'+e.titulo+'” en tu Google Calendar y Calendar le manda la invitación a: '+inv.join(', ')+'. ¿Sigo?':'Agendo “'+e.titulo+'” en tu Google Calendar. ¿Sigo?','Agendar'))return;
 calBusy[id]=true;renderAll();
 try{const res=await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events?sendUpdates='+(inv.length?'all':'none'),
   {method:'POST',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify(calBody(e))});
  if(res.status===401){calTokClear();toast('Se venció la conexión con Calendar. Tocá “Pasar a Calendar” de nuevo.');return}
  if(!res.ok){let reason='';try{const j=await res.json();reason=(j.error&&j.error.errors&&j.error.errors[0]&&j.error.errors[0].reason)||(j.error&&j.error.status)||''}catch(_){}
   if(/accessNotConfigured|SERVICE_DISABLED/i.test(reason))toast('Falta activar la API de Google Calendar en tu proyecto (paso 4 del LEEME).');
   else if(res.status===403){calTokClear();toast('Google no dio permiso para tu Calendar. Al conectar, dejá tildado el permiso de Calendar.')}
   else toast('Calendar no lo aceptó. Revisá fecha y mails y probá de nuevo.');return}
  const j=await res.json();await patch('eventos',id,{calId:j.id||'',calLink:okCalLink(j.htmlLink)?j.htmlLink:'',enviado:true});
  toast(inv.length?'Agendado. Calendar mandó las invitaciones.':'Agendado en tu Google Calendar.')}
 catch(err){toast('Sin conexión: no pude pasarlo a Calendar. Probá cuando tengas internet.')}
 finally{delete calBusy[id];renderAll()}}
function calBtn(e,cls,txtNo,txtSiLink){
 if(calApi()){if(e.calId){const l=okCalLink(e.calLink)?e.calLink:'https://calendar.google.com/calendar/r';return `<a class="gcal sent ${cls}" href="${esc(l)}" target="_blank" rel="noopener">En Calendar ✓</a>`}
  return `<button type="button" class="gcal ${cls}" data-act="calSend" data-id="${esc(e.id)}" ${calBusy[e.id]?'disabled':''}>${calBusy[e.id]?'Agendando…':txtNo}</button>`}
 return `<a class="gcal ${cls} ${e.enviado?'sent':''}" href="${esc(gcalUrl(e))}" target="_blank" rel="noopener" data-act="gcal" data-id="${esc(e.id)}">${e.enviado?txtSiLink:txtNo}</a>`}
function fechaCorta(s){if(!s)return'';const d=parse(s);return DIAS[d.getDay()].slice(0,3)+' '+d.getDate()+' '+MESES[d.getMonth()].slice(0,3)}
function objTag(t){const o=objById(t.obj);return o?`<span class="tag ob" title="${esc(o.texto)}">${esc(corto(o.texto))}</span>`:''}
function tareaTxt(t){return `<button type="button" class="grow tlink" data-act="tEdit" data-id="${esc(t.id)}" aria-label="Cambiar o mover: ${esc(t.texto)}">${esc(t.texto)}</button>`}
function tareaLi(t,star){const f=star===true&&!t.hecha,on=t.foco===todayS();
 return `<li class="${t.hecha?'done':''}${f&&on?' foco':''}"><input type="checkbox" class="chk" data-act="tToggle" data-id="${esc(t.id)}" ${t.hecha?'checked':''} aria-label="Marcar hecha">${t.hora?`<span class="hr">${esc(t.hora)}</span>`:''}${tareaTxt(t)}${t.donde?`<span class="tag">${esc(corto(t.donde,24))}</span>`:''}${objTag(t)}${t.fecha&&t.fecha!==todayS()?`<span class="tag">${esc(fechaCorta(t.fecha))}</span>`:''}${avisoTag(t)}${f?`<button type="button" class="x star" data-act="tFoco" data-id="${esc(t.id)}" aria-pressed="${on}" aria-label="${on?'Sacar del foco de hoy':'Marcar como foco de hoy'}">${on?'★':'☆'}</button>`:''}<button class="x" data-act="del" data-c="tareas" data-id="${esc(t.id)}" aria-label="Borrar">✕</button></li>`}
const EV_C=['lila','agua','nar','azul','rosa','oliva'];
function evColor(e){const k=String(e.id||e.titulo||'');let h=0;for(let i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))>>>0;const c=EV_C[h%EV_C.length];return `var(--${c});--ci:var(--${c}I)`}
const MES3=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
function eventoLi(e){const d=e.fecha?parse(e.fecha):null,hoy=e.fecha===todayS();
 const hora=e.desde?esc(e.desde)+(e.hasta?' a '+esc(e.hasta):''):'todo el día';
 const meta=[(hoy?'Hoy':d?cap1(DIAS[d.getDay()]):'')+', '+hora,e.lugar?esc(e.lugar):'',e.invitados&&e.invitados.length?e.invitados.length+' invitad'+(e.invitados.length>1?'os':'o'):''].filter(Boolean).join(' · ');
 return `<li class="ev" style="--c:${evColor(e)}"><span class="evf" aria-hidden="true"><b>${d?d.getDate():''}</b><small>${d?MES3[d.getMonth()]:''}</small></span><span class="grow"><strong>${esc(e.titulo)}</strong><small>${meta}</small></span>${avisoTag(e,'eventos')}${calBtn(e,'','Pasar a Calendar','Abierto en Calendar')}<button class="x" data-act="del" data-c="eventos" data-id="${esc(e.id)}" aria-label="Borrar ${esc(e.titulo)}">✕</button></li>`}
function sumMes(list,y,m){let i=0,g=0;list.forEach(x=>{const d=parse(x.fecha||todayS());if(d.getFullYear()===y&&d.getMonth()===m){x.tipo==='ingreso'?i+=+x.monto:g+=+x.monto}});return{i,g}}

function renderHoy(){const d=new Date();
 $('#hoyTitulo').textContent=cap1(DIAS[d.getDay()])+' '+d.getDate()+' de '+MESES[d.getMonth()];
 const w=isoWeek(d);$('#hoyWk').textContent='Pregunta de la semana '+w;$('#hoyQ').textContent=PREG[(w-1)%PREG.length];$('#hoyT').textContent=TIPS[(w-1)%TIPS.length];$('#hoyFoto').innerHTML=fotoHTML('dia-'+todayS(),'Hoy, '+d.getDate()+' de '+MESES[d.getMonth()]);
 const t=todayS();const pend=S.tareas.filter(x=>!x.hecha&&(x.fecha?x.fecha<=t:(!x.semana||x.semana===ymd(monday(new Date())))));
 const fz=x=>x.foco===t?0:1;pend.sort((a,b)=>fz(a)-fz(b));
 const ts=pend.concat(S.tareas.filter(x=>x.hecha&&x.hechaEl===t));
 const mp=mkHoy(),mh=S.marcasPend.filter(i=>i.hecha&&i.hechaEl===t&&i.fecha&&i.fecha<=t&&mkDe(i)),hl=pend.map(x=>tareaLi(x,true)).concat(mp.map(i=>mkDia(i,true)),ts.slice(pend.length).map(x=>tareaLi(x,true)),mh.map(i=>mkDia(i,true)),ctHoy().map(ctVista));
 $('#hoyTareas').innerHTML=hl.join('')||'<li class="empty">Nada pendiente para hoy</li>';
 const nf=focoHoy().length;$('#hoyFocoTip').textContent=pend.length?(nf?'Tu foco de hoy: '+nf+' de '+MAXFOCO+'. Tocá una tarea para cambiarla o moverla de día.':'Marcá con ☆ hasta tres tareas que sí o sí querés hacer hoy. Tocá una tarea para cambiarla o moverla de día.'):'';
 renderHoyFoco();{const b=$('#sMes'),h=`<div class="sh"><h2>${cap1(MESES[d.getMonth()])}</h2></div>${mesito(d.getFullYear(),d.getMonth())}`;if(b._h!==h){b.innerHTML=h;b._h=h}}
 const ev=S.eventos.filter(e=>e.fecha>=t).sort((a,b)=>(a.fecha+(a.desde||'')).localeCompare(b.fecha+(b.desde||''))).slice(0,4);
 $('#hoyEventos').innerHTML=ev.length?ev.map(eventoLi).join(''):'<li class="empty">Sin eventos próximos</li>';
 const all=S.plata.concat(S.compartido.filter(x=>x.autor===uid||mode!=='db'));const s=sumMesPesos(all,d.getFullYear(),d.getMonth());
 $('#hoyPlata').innerHTML=`<div><small>Ingresos</small><strong>${money(s.i)}</strong></div><div><small>Gastos</small><strong>${money(s.g)}</strong></div><div><small>Saldo</small><strong>${money(s.i-s.g)}</strong></div>`}

function renderHoyFoco(){const box=$('#hoyFoco');if(!box)return;const pal=(S.perfil.palabra||'').trim(),fo=enFoco(),pr=(a,b)=>`<div class="prop"><span>${a}</span><div>${b}</div></div>`;
 let h=pr('Mi palabra',pal?`<span class="tag rosa">${esc(pal)}</span>`:'<a href="#metas">Elegir</a>');
 h+=pr('En foco',fo.length?`<ol class="olist">${fo.map(o=>{const p=objProg(o),x=hitoHoy(o);return `<li><span>${esc(o.texto)}${x?`<small>${x.t}: ${esc(x.v)}</small>`:''}</span>${p.n?`<span class="tag">${p.h}/${p.n}</span>`:''}</li>`}).join('')}</ol>`:'<a href="#metas">Elegir hasta tres objetivos</a>');
 const dow=new Date().getDay();if(dow===0||dow===5||dow===6)h+=pr('Semana','<button type="button" class="ghost sm" data-act="irCierre">Cerrar la semana</button>');
 {const x=anTxt();if(!x.listo)h+=pr('Tu '+ANIO,`<button type="button" class="ghost sm" data-act="anOpen">${x.sigue?'Seguir diseñando tu '+ANIO:'Diseñar tu '+ANIO}</button>`);
  const n=new Date(),ult=new Date(n.getFullYear(),n.getMonth()+1,0).getDate();if(n.getDate()<=3||n.getDate()>=ult-2)h+=pr('Fin de mes',`<a href="#meses">Balance del mes</a>${[0,3,6,9].includes(n.getMonth())&&n.getDate()<=3||[2,5,8,11].includes(n.getMonth())&&n.getDate()>3?' y <a href="#metas">metas del trimestre</a>':''}`)}
 if(box._h!==h){box.innerHTML=h;box._h=h}
 renderDiario()}

/* ---------- metas con número: cuánto, para cuándo, de dónde sale, y cuándo y dónde lo hago ----------
   Un objetivo puede tener meta (número), unidad ('USD', '$' o un texto), fuente ('manual', 'ahorro' o 'caseras'),
   actual (si lo cargás vos), limite (fecha) y cuando (cuándo y dónde). El avance de 'ahorro' y 'caseras' se calcula solo. */
const FUENTES={manual:'Lo cargo yo',ahorro:'Sale de lo que ahorro en Plata',caseras:'Cuento mis comidas caseras'};
const objDesde=o=>o.desde||(o.creado?ymd(new Date(o.creado)):todayS());
function numVal(o){const f=FUENTES[o.fuente]?o.fuente:'manual';
 if(f==='ahorro'){const enUSD=o.unidad==='USD';return S.plata.filter(x=>x.tipo==='ahorro'&&x.obj===o.id&&(/^usd/.test(x.billetera||'')===enUSD)).reduce((a,x)=>a+(+x.monto||0),0)}
 if(f==='caseras'){const d=objDesde(o);return S.comida.filter(c=>c.casera&&c.fecha>=d).length}
 return +o.actual||0}
const numFmt=(o,n)=>o.unidad==='USD'?'US$ '+Number(n).toLocaleString('es-AR',{maximumFractionDigits:2}):o.unidad==='$'?money(n):Number(n).toLocaleString('es-AR',{maximumFractionDigits:2})+(o.unidad?' '+o.unidad:'');
function ritmo(o){if(!o.limite)return null;const a=parse(objDesde(o)).getTime(),b=parse(o.limite).getTime(),h=parse(todayS()).getTime();if(!(b>a))return null;
 return Math.min(1,Math.max(0,(h-a)/(b-a)))}
function numHTML(o){if(!(+o.meta>0))return '';const meta=+o.meta,v=numVal(o),pct=Math.min(100,Math.round(v/meta*100)),r=ritmo(o);
 let txt=numFmt(o,v)+' de '+numFmt(o,meta);if(o.limite)txt+=' · para el '+fechaCorta(o.limite);
 let paso='';if(r!==null&&!o.hecho){const esp=meta*r;paso=v>=meta?'¡Llegaste a la meta!':r>=1?'Pasó la fecha: podés moverla o seguir igual.':v>=esp*.95?'Vas al día.':'Para ir al día, hoy tocaría '+numFmt(o,Math.ceil(esp))+'.'}
 return `<div class="prog" role="img" aria-label="${pct}% de la meta${r!==null?', y el tiempo va por el '+Math.round(r*100)+'%':''}" style="position:relative"><i style="width:${pct}%;background:var(--orange)"></i>${r!==null&&r>0&&r<1?`<b class="ritmo" style="left:${(r*100).toFixed(1)}%"></b>`:''}</div>`+
  `<p class="note">${esc(txt)}${o.fuente==='ahorro'?' · sale de Plata':o.fuente==='caseras'?' · desde el '+esc(fechaCorta(objDesde(o))):''}${paso?'<br><span style="color:var(--ink)">'+esc(paso)+'</span>':''}</p>`+
  (!o.hecho&&(o.fuente||'manual')==='manual'?`<form class="row" data-form="oNum" data-id="${esc(o.id)}" style="gap:6px"><label class="grow">Cuánto llevás<input name="n" type="number" inputmode="decimal" step="any" value="${esc(+o.actual||0)}"></label><button class="sm" style="flex:none">Anotar</button></form>`:'')}
function medirForm(o){const f=FUENTES[o.fuente]?o.fuente:'manual';
 return `<details class="agmas"><summary class="note" style="cursor:pointer">${+o.meta>0||o.cuando?'Cambiar número, fecha o cuándo y dónde':'Medirlo con un número o ponerle cuándo y dónde'}</summary>
 <form data-form="oMedir" data-id="${esc(o.id)}" style="display:grid;gap:8px;margin-top:8px">
  <div class="row"><label>Meta<input name="meta" type="number" inputmode="decimal" min="0" step="any" value="${+o.meta>0?esc(o.meta):''}" placeholder="Ej: 1000"></label>
   <label>En<select name="unidad">${['','USD','$'].map(u=>`<option value="${u}" ${(o.unidad||'')===u?'selected':''}>${u===''?'Veces o cantidad':u==='USD'?'Dólares':'Pesos'}</option>`).join('')}</select></label></div>
  <div class="row"><label>De dónde sale el avance<select name="fuente">${Object.entries(FUENTES).map(([k,t])=>`<option value="${k}" ${f===k?'selected':''}>${t}</option>`).join('')}</select></label>
   <label>Para cuándo<input name="limite" type="date" value="${esc(o.limite||'')}"></label></div>
  <label>Cuándo y dónde lo hago<input name="cuando" maxlength="120" value="${esc(o.cuando||'')}" placeholder="Ej: los lunes a las 9, en el escritorio"></label>
  <button class="sm" style="justify-self:start">Guardar</button>
 </form></details>`}
document.addEventListener('submit',ev=>{const fm=ev.target;const k=fm.dataset.form;if(k!=='oNum'&&k!=='oMedir')return;ev.preventDefault();ev.stopImmediatePropagation();
 const o=objById(fm.dataset.id);if(!o)return;const num=x=>{const n=parseFloat(String(x||'').replace(',','.'));return isFinite(n)?n:null};
 if(k==='oNum'){const n=num(fm.elements.n.value);if(n===null||n<0){toast('Poné un número');return}patch('objetivos',o.id,{actual:n});toast(+o.meta>0&&n>=+o.meta?'¡Llegaste a la meta!':'Anotado')}
 else{const e=fm.elements,meta=num(e.meta.value),p={meta:meta&&meta>0?meta:null,unidad:['USD','$'].includes(e.unidad.value)?e.unidad.value:'',
   fuente:FUENTES[e.fuente.value]?e.fuente.value:'manual',limite:/^\d{4}-\d{2}-\d{2}$/.test(e.limite.value)?e.limite.value:'',cuando:String(e.cuando.value||'').trim().slice(0,120)};
  if(p.fuente!==o.fuente||!o.desde)p.desde=o.desde&&p.fuente===o.fuente?o.desde:todayS();
  patch('objetivos',o.id,p);toast('Guardado')}},true);
const obAb=new Set();document.addEventListener('toggle',ev=>{const k=ev.target.dataset&&ev.target.dataset.ob;if(k&&ev.target.isConnected)obAb[ev.target.open?'add':'delete'](k)},true);
function objCard(o){const p=objProg(o);const pct=p.n?Math.round(p.h/p.n*100):0,pr=(a,b)=>`<div class="prop"><span>${a}</span><span>${esc(b)}</span></div>`;
 const meta=[p.n?p.h+' de '+p.n+' tareas hechas':'Sin tareas todavía',p.hab?p.hab+(p.hab>1?' hábitos':' hábito'):''].filter(Boolean).join(' · ');
 const del=`<button type="button" class="x" data-act="del" data-c="objetivos" data-id="${esc(o.id)}" aria-label="Borrar ${esc(o.texto)}">✕</button>`,ar=o.area?`<span class="tag ${AREA_C[o.area]||''}">${esc(o.area)}</span>`:'';
 if(o.hecho)return `<div class="obj hecho"><div class="oh"><b>${esc(o.texto)}</b>${ar}</div><div class="row acc"><button type="button" class="ghost sm" data-act="oReabrir" data-id="${esc(o.id)}">Volver a activar</button>${del}</div></div>`;
 const av=+o.meta>0?Math.min(100,Math.round(numVal(o)/+o.meta*100)):p.n?pct:null;
 return `<details class="obj" data-ob="${esc(o.id)}"${obAb.has(o.id)?' open':''}><summary class="oh"><b>${esc(o.texto)}</b>${ar}${av===null?'':`<span class="oav" aria-label="${av}% hecho"><span class="prog"><i style="width:${av}%"></i></span>${av}%</span>`}</summary>${o.porque?pr('Por qué',o.porque):''}${o.cuando?pr('Cuándo',o.cuando):''}${numHTML(o)}${p.n||!(+o.meta>0)?`<div class="prog" role="img" aria-label="${pct}% de las tareas hechas"><i style="width:${pct}%"></i></div><p class="note">${meta}</p>`:p.hab?`<p class="note">${meta}</p>`:''}${hitosForm(o)}${medirForm(o)}`+
  `<div class="row acc"><button type="button" class="ghost sm" data-act="oTarea" data-id="${esc(o.id)}">+ Tarea</button><button type="button" class="ghost sm" data-act="oFoco" data-id="${esc(o.id)}" aria-pressed="${!!o.foco}">${o.foco?'Sacar del foco':'Poner en foco'}</button><button type="button" class="ghost sm" data-hnota="o-${esc(o.id)}">Notas</button><button type="button" class="ghost sm" data-act="oHecho" data-id="${esc(o.id)}">Lo logré</button>${del}</div></details>`}
function habCard(x){const dias=semDias(),t=todayS(),n=habCuenta(x,dias),o=objById(x.obj);
 return `<div class="hab"><div class="hn"><b>${esc(x.nombre)}</b>${habDet(x)?`<small>${esc(habDet(x))}</small>`:''}${o?`<small>Para: ${esc(corto(o.texto,40))}</small>`:''}</div>`+
  `<div class="hdots">${dias.map((s,i)=>{const on=!!(x.hechos&&x.hechos[s]);return `<button type="button" class="hd${s===t?' hoy':''}" data-act="hTog" data-id="${esc(x.id)}" data-d="${s}" aria-pressed="${on}" ${s>t?'disabled':''} aria-label="${DCORTO[i]} ${+s.slice(8)}: ${on?'hecho':'sin hacer'}">${DCORTO[i]}</button>`}).join('')}</div><span class="tag${n>=+x.meta?' o':''}">${n} de ${esc(x.meta)}</span><button type="button" class="x" data-act="del" data-c="habitos" data-id="${esc(x.id)}" aria-label="Borrar ${esc(x.nombre)}">✕</button>${esPreg(x)&&Object.keys(x.resp||{}).length?`<details><summary class="note">Mis respuestas</summary><ul class="list">${Object.keys(x.resp).sort().reverse().slice(0,14).map(k=>`<li><span class="tag">${esc(fechaCorta(k))}</span><span class="grow">${esc(x.resp[k])}</span></li>`).join('')}</ul></details>`:''}${habForm(x)}</div>`}
/* vision board: fotos y frases del año, guardadas en tu perfil (las fotos van aparte, como las demás) */
const VBC=['var(--pink)','var(--oliveL)','var(--orangeL)','var(--lila)','var(--azul)','var(--blush)'];
function vbList(){return Array.isArray(S.perfil.vision)?S.perfil.vision:[]}
function vbSet(l){return setPerfil({...S.perfil,vision:l})}
function vbTile(x,i){const r=[-2,1.5,-1,2,-1.5,1][i%6],del=`<button type="button" class="x" data-act="vbDel" data-id="${esc(x.id)}" aria-label="Sacar del vision board">✕</button>`;
 if(x.tipo==='foto'){const k='vb-'+x.id,v=fotoState(k);
  const img=okSrc(v)?`<img src="${v}" alt="${esc(x.t||'Foto del vision board')}">`:v===undefined?'<span class="vbph">Cargando…</span>':`<button type="button" class="vbph" data-act="foto" data-k="${esc(k)}">+ Elegí la foto</button>`;
  return `<figure class="tile pol" style="--r:${r}deg">${img}${x.t?`<figcaption>${esc(x.t)}</figcaption>`:''}${del}</figure>`}
 return `<div class="tile frase" style="--r:${r}deg;background:${VBC[(+x.bg||0)%VBC.length]}"><p>${esc(x.t)}</p>${del}</div>`}
function vbFoto(){vbNueva=newId();fotoKey='vb-'+vbNueva;fIn.click()}
async function vbDel(id){const x=vbList().find(o=>o.id===id);if(!x)return;
 if(x.tipo==='foto'&&!await preguntar('¿Saco esta foto del vision board?','Sacar'))return;
 await vbSet(vbList().filter(o=>o.id!==id));if(x.tipo==='foto')delFoto('vb-'+id,true)}
function renderMetas(){if(!$('#v-metas'))return;renderAnio();const pi=$('#mPalabra');if(document.activeElement!==pi)pi.value=S.perfil.palabra||'';
 const act=objActivos(),fo=act.filter(o=>o.foco),ot=act.filter(o=>!o.foco),lo=S.objetivos.filter(o=>o.hecho).sort((a,b)=>(b.hechoEl||'').localeCompare(a.hechoEl||''));
 const set=(sel,h)=>{const el=$(sel);if(el._h!==h){el.innerHTML=h;el._h=h}};
 set('#mFoco',fo.length?fo.map(objCard).join(''):'<p class="empty">Todavía nada en foco</p>');
 set('#mOtros',ot.length?ot.map(objCard).join(''):'<p class="note">Acá quedan los objetivos que no están en foco, para más adelante.</p>');
 set('#mLog',lo.map(objCard).join(''));$('#mLogBox').hidden=!lo.length;$('#mLogN').textContent=lo.length;
 set('#mHab',S.habitos.length?S.habitos.slice().sort((a,b)=>(a.creado||0)-(b.creado||0)).map(habCard).join(''):'<p class="empty">Sin hábitos todavía</p>');
 set('#vbList',vbList().map(vbTile).join(''));$('#vbVacio').hidden=!!vbList().length;
 const hs=$('#hObj');if(document.activeElement!==hs){const v=hs.value;hs.innerHTML=objOptions(v);hs.value=objById(v)?v:''}}

/* ---------- agenda: día, semana y mes ---------- */
// Agenda: una vista a la vez (día, semana o mes), como una agenda de papel.
// La vista se arma una vez; cuando cambian los datos solo se rellenan las listas,
// así no se pierde lo que estás escribiendo en un día.
let agV=matchMedia('(max-width:760px)').matches?'semana':'mes';try{const v=localStorage.getItem('agenda-vista');if(v==='dia'||v==='semana'||v==='mes')agV=v}catch(e){}
let agCur=todayS(),agKey='';
const DCORTO=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
const HINI=8,HFIN=22,HPX=44;
const esCel=()=>!!(window.matchMedia&&matchMedia('(max-width:760px)').matches);
const cap1=s=>s?s[0].toUpperCase()+s.slice(1):s;
function diaLargo(s){const d=parse(s);return cap1(DIAS[d.getDay()])+' '+d.getDate()+' de '+MESES[d.getMonth()]}
function agSetV(v){agV=v;try{localStorage.setItem('agenda-vista',v)}catch(e){}}
function rangoSem(w){const e=new Date(w);e.setDate(w.getDate()+6);
 return w.getMonth()===e.getMonth()?`${w.getDate()} al ${e.getDate()} de ${MESES[w.getMonth()]}`:`${w.getDate()} de ${MESES[w.getMonth()]} al ${e.getDate()} de ${MESES[e.getMonth()]}`}
function agPer(){const d=parse(agCur);if(agV==='dia')return[agCur,agCur];
 if(agV==='semana'){const m=monday(d),e=new Date(m);e.setDate(m.getDate()+6);return[ymd(m),ymd(e)]}
 return[ymd(new Date(d.getFullYear(),d.getMonth(),1)),ymd(new Date(d.getFullYear(),d.getMonth()+1,0))]}
function agTitulo(){const d=parse(agCur);
 if(agV==='dia')return diaLargo(agCur)+(agCur===todayS()?' · hoy':'');
 if(agV==='semana')return cap1(rangoSem(monday(d)));
 return cap1(MESES[d.getMonth()])+' '+d.getFullYear()}
function addInput(d,k,ph){return `<form class="dadd" data-form="dia" data-d="${d}"><input name="texto" data-k="${k}" placeholder="${ph}" aria-label="Anotar una tarea el ${esc(diaLargo(d))}" autocomplete="off" enterkeyhint="done"></form>`}
function diaHTML(s){return `<section class="dia${s===todayS()?' today':''}" data-u="${s}"><div class="dia-g"><div class="dia-c"><h3>En el calendario</h3><ul class="list" data-list="${s}" data-only="e" data-full="1"></ul></div>`+
  `<div class="dia-c"><h3>Para hacer</h3><ul class="list" data-list="${s}" data-only="t" data-full="1"></ul>${addInput(s,'d-'+s,'+ Anotá una tarea')}</div></div><div data-hoja="dia-${s}" data-tit="Notas del día"></div></section>`}
function mesHTML(m){const y=m.getFullYear(),mo=m.getMonth(),t=todayS(),last=new Date(y,mo+1,0).getDate();
 const lead=(m.getDay()+6)%7,cells=Math.ceil((lead+last)/7)*7;
 let g=DCORTO.map(x=>`<div class="dn" aria-hidden="true">${x}</div>`).join('');
 for(let i=0;i<cells;i++){const n=i-lead+1;
  if(n<1||n>last)g+='<div class="dc out" aria-hidden="true"></div>';
  else{const s=ymd(new Date(y,mo,n));
   g+=`<div class="dc${s===t?' today':''}${(lead+n-1)%7>4?' fin':''}" data-d="${s}"><button type="button" class="dnum" data-act="agDia" data-d="${s}" aria-label="Abrir el ${esc(diaLargo(s))}"><span>${n}</span><span class="cnt" data-cnt="${s}"></span></button><ul class="list dl" data-list="${s}"></ul>${addInput(s,'m-'+s,'+')}</div>`}}
 return `<section class="mcal" data-u="${y}-${pad(mo+1)}"><div class="mgrid">${g}</div></section>`}
function semHTML(w){const k=ymd(w),t=todayS(),rango=rangoSem(w);
 const n=isoWeek(new Date(w.getTime()+3*864e5));
 const ds=[...Array(7)].map((_,i)=>{const d=new Date(w);d.setDate(w.getDate()+i);return d});
 let g='';ds.forEach(d=>{const s=ymd(d);
  g+=`<div class="sd${s===t?' today':''}" data-d="${s}"><div class="dh"><button type="button" class="dlink" data-act="agDia" data-d="${s}" aria-label="Abrir el ${esc(diaLargo(s))}"><b>${DIAS[d.getDay()].slice(0,3)} <small>${d.getDate()}</small></b></button></div><ul class="list" data-list="${s}" data-full="1"></ul>${addInput(s,'s-'+s,'+ Anotá una tarea')}</div>`});
 let hl='';for(let h=HINI;h<=HFIN;h++)hl+=`<span style="top:${(h-HINI)*HPX}px">${h}</span>`;
 const hg=`<div class="hgrid" style="--hpx:${HPX}px;--hh:${(HFIN-HINI)*HPX}px"><div class="hg-c"></div>`+
  ds.map((d,i)=>{const s=ymd(d);return `<button type="button" class="hg-d${s===t?' today':''}" data-act="agDia" data-d="${s}" aria-label="Abrir el ${esc(diaLargo(s))}"><small>${DCORTO[i]}</small><b>${d.getDate()}</b></button>`}).join('')+
  `<div class="hg-l">Sin hora</div>`+ds.map(d=>{const s=ymd(d);return `<div class="hg-n${s===t?' today':''}"><ul class="list" data-list="${s}" data-only="nohr"></ul>${addInput(s,'g-'+s,'+')}</div>`}).join('')+
  `<div class="hg-h">${hl}</div>`+ds.map(d=>{const s=ymd(d);return `<div class="hg-col${s===t?' today':''}" data-hcol="${s}"></div>`}).join('')+`</div>`;
 return `<section class="swk" data-u="${k}"><header class="swk-h"><span class="ht s">Semana ${n}</span></header>${hg}<div class="swk-g">${g}</div>`+
  `<div class="swk-x"><div class="swk-p"><span class="ht s">Prioridades de la semana</span><ul class="list" data-prio="${k}"></ul><form class="dadd" data-form="prio" data-w="${k}"><input name="texto" data-k="pr-${k}" placeholder="+ Sumá una prioridad" aria-label="Sumar una prioridad de la semana del ${rango}" autocomplete="off" enterkeyhint="done"></form></div>`+
  `<details class="agmas"><summary>Notas y cierre de la semana</summary><div class="swk-p"><span class="ht s">Notas de la semana</span><textarea data-notas="${k}" data-k="no-${k}" aria-label="Notas de la semana del ${rango}" style="min-height:110px"></textarea></div>`+
  `<div class="swk-p swk-rev" data-rev-box="${k}"><span class="ht s">Cierre de la semana</span><p class="note" data-rstat="${k}"></p><textarea data-rev="${k}" data-k="rv-${k}" aria-label="Cierre de la semana del ${rango}" placeholder="¿Qué salió bien? ¿Qué no? ¿Qué cambio la semana que viene?" style="min-height:90px"></textarea><button type="button" class="ghost sm" data-act="pasarAtr" style="justify-self:start">Pasar lo atrasado a hoy</button></div></details></div></section>`}
function agIdx(){const m={};const g=k=>m[k]||(m[k]={t:[],e:[],p:[],c:[]});
 S.tareas.forEach(x=>{if(x.fecha)g(x.fecha).t.push(x)});S.eventos.forEach(x=>{if(x.fecha)g(x.fecha).e.push(x)});(S.marcasPend||[]).forEach(x=>{if(x.fecha&&mkDe(x))g(x.fecha).p.push(x)});if(ctVe())S.contenido.forEach(x=>{if(x.fecha)g(x.fecha).c.push(x)});
 Object.values(m).forEach(v=>{v.e.sort((a,b)=>(a.desde||'').localeCompare(b.desde||''));v.t.sort((a,b)=>(a.hecha-b.hecha)||(a.hora||'99').localeCompare(b.hora||'99')||((a.creado||0)-(b.creado||0)));v.p.sort((a,b)=>(a.hecha-b.hecha)||((a.creado||0)-(b.creado||0)));v.c.sort(ctPorF)});return m}
function itemsHTML(v,full,only){if(!v)return'';
 const es=only==='t'?[]:only==='nohr'?v.e.filter(e=>!e.desde):v.e,ts=only==='e'?[]:only==='nohr'?v.t.filter(x=>!x.hora):v.t;
 const ev=es.map(e=>[e.desde||'',`<li class="evi" style="--c:${evColor(e)}"><span class="hr${e.desde?'':' td'}">${e.desde?esc(e.desde)+(full&&e.hasta?'–'+esc(e.hasta):''):'todo el día'}</span><span class="grow"><strong>${esc(e.titulo)}</strong>${full&&e.lugar?`<br><span class="muted">${esc(e.lugar)}</span>`:''}</span>${full?avisoTag(e,'eventos')+calBtn(e,'mini','Pasar a Calendar','En Calendar'):''}<button type="button" class="x" data-act="del" data-c="eventos" data-id="${esc(e.id)}" aria-label="Borrar ${esc(e.titulo)}">✕</button></li>`]);
 const ta=ts.map(x=>[x.hecha?'zz':x.hora||'99',`<li class="${x.hecha?'done':''}"><input type="checkbox" class="chk" data-act="tToggle" data-id="${esc(x.id)}" ${x.hecha?'checked':''} aria-label="Marcar hecha: ${esc(x.texto)}">${x.hora?`<span class="hr">${esc(x.hora)}</span>`:''}${tareaTxt(x)}${full?objTag(x)+avisoTag(x):''}<button type="button" class="x" data-act="del" data-c="tareas" data-id="${esc(x.id)}" aria-label="Borrar ${esc(x.texto)}">✕</button></li>`]);
 const pm=only==='e'?[]:v.p.map(x=>[x.hecha?'zz':'99',mkDia(x)]);
 const co=only==='e'?[]:v.c.map(x=>['zzz',ctVista(x)]);
 return ev.concat(ta,pm,co).map((o,i)=>[o,i]).sort((p,q)=>p[0][0].localeCompare(q[0][0])||p[1]-q[1]).map(o=>o[0][1]).join('')}
const VACIO={e:'Nada agendado este día.',t:'Nada para hacer todavía.'};
const hmin=h=>{const m=/^(\d{1,2}):(\d{2})/.exec(h||'');return m?+m[1]*60+ +m[2]:null};
function hcolHTML(v){if(!v)return'';const it=[];
 v.e.forEach(e=>{const a=hmin(e.desde);if(a===null)return;let b=hmin(e.hasta);if(b===null||b<=a)b=a+60;it.push({a,b,c:`--c:${evColor(e)};`,h:`<button type="button" class="hb ev" data-act="agDia" data-d="${esc(e.fecha)}" title="${esc(e.titulo)}"><b>${esc(e.desde)}</b> ${esc(e.titulo)}</button>`})});
 v.t.forEach(x=>{const a=hmin(x.hora);if(a===null)return;it.push({a,b:a+30,h:`<button type="button" class="hb ta${x.hecha?' done':''}" data-act="tEdit" data-id="${esc(x.id)}" title="${esc(x.texto)}"><b>${esc(x.hora)}</b> ${esc(x.texto)}</button>`})});
 it.sort((p,q)=>p.a-q.a);const lanes=[];it.forEach(o=>{let i=lanes.findIndex(f=>f<=o.a);if(i<0){i=lanes.length;lanes.push(0)}lanes[i]=o.b;o.l=i});
 const n=Math.max(1,lanes.length),lo=HINI*60,hi=HFIN*60;
 return it.map(o=>{const a=Math.min(Math.max(o.a,lo),hi-30),b=Math.min(Math.max(o.b,a+30),hi);
  return o.h.replace('<button ',`<button style="${o.c||''}top:${(a-lo)/60*HPX}px;height:${Math.max(22,(b-a)/60*HPX-2)}px;left:calc(${o.l*100/n}% + 2px);width:calc(${100/n}% - 4px)" `)}).join('')}
function agFill(){const b=$('#agBody');if(!b)return;const idx=agIdx();
 b.querySelectorAll('[data-list]').forEach(ul=>{const o=ul.dataset.only;let h=itemsHTML(idx[ul.dataset.list],ul.dataset.full==='1',o);if(!h&&VACIO[o])h=`<li class="vacio">${VACIO[o]}</li>`;if(ul._h!==h){ul.innerHTML=h;ul._h=h}});
 b.querySelectorAll('[data-hcol]').forEach(el=>{const h=hcolHTML(idx[el.dataset.hcol]);if(el._h!==h){el.innerHTML=h;el._h=h}});
 b.querySelectorAll('[data-cnt]').forEach(el=>{const v=idx[el.dataset.cnt];const n=v?v.e.length+v.t.concat(v.p).filter(x=>!x.hecha).length+ctFalta(v.c):0;const tx=n?String(n):'';if(el.textContent!==tx)el.textContent=tx});
 b.querySelectorAll('[data-prio]').forEach(ul=>{const k=ul.dataset.prio;const h=S.tareas.filter(x=>x.semana===k&&!x.fecha).sort((p,q)=>p.hecha-q.hecha).map(x=>tareaLi(x)).join('');if(ul._h!==h){ul.innerHTML=h;ul._h=h}});
 b.querySelectorAll('textarea[data-notas]').forEach(t=>{if(document.activeElement!==t){const v=(S.semanas[t.dataset.notas]||{}).notas||'';if(t.value!==v)t.value=v}});
 b.querySelectorAll('textarea[data-rev]').forEach(t=>{if(document.activeElement!==t){const v=(S.semanas[t.dataset.rev]||{}).rev||'';if(t.value!==v)t.value=v}});
 b.querySelectorAll('[data-rstat]').forEach(el=>{const tx=semStats(el.dataset.rstat);if(el.textContent!==tx)el.textContent=tx})}
function semStats(k){const lun=ymd(monday(new Date()));if(k>lun)return'Esta semana todavía no empezó.';
 const dias=semDias(parse(k)),fin=dias[6];const hechas=S.tareas.filter(x=>x.hecha&&x.hechaEl&&x.hechaEl>=k&&x.hechaEl<=fin);
 const deObj=hechas.filter(x=>objById(x.obj)).length;
 const atr=S.tareas.filter(x=>!x.hecha&&((x.fecha&&x.fecha>=k&&x.fecha<=fin&&x.fecha<todayS())||(!x.fecha&&x.semana===k&&k<lun))).length;
 let tx=(hechas.length===1?'Hiciste 1 tarea':'Hiciste '+hechas.length+' tareas')+(deObj?' ('+deObj+' de tus objetivos)':'');
 if(S.habitos.length){let c=0,m=0;S.habitos.forEach(h=>{c+=Math.min(habCuenta(h,dias),+h.meta||7);m+=+h.meta||7});tx+='. Hábitos: '+c+' de '+m}
 if(atr)tx+='. Quedaron '+atr+' sin hacer';return tx+'.'}
function agBuild(){const b=$('#agBody');delete $('#aFecha').dataset.tocada;agKey=agV+'|'+agCur+'|'+todayS();const d=parse(agCur);
 b.innerHTML=agV==='dia'?diaHTML(agCur):agV==='semana'?semHTML(monday(d)):mesHTML(new Date(d.getFullYear(),d.getMonth(),1));
 b.className='ag-'+agV;$$('#agVista button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===agV));
 {const m=agV==='mes',t=agTitulo(),z=$('#agTit');if(z._t!==t+m){z._t=t+m;const d=parse(agCur);z.innerHTML=m?`<span class="vh">${esc(t)}</span><span class="pinta" aria-hidden="true">${pintada(MESES[d.getMonth()],PINT.agenda)}</span><i aria-hidden="true">${d.getFullYear()}</i>`:esc(t)}hojas()}
 const pr=$('#agAnt'),nx=$('#agSig'),u=agV==='dia'?'día':agV==='semana'?'semana':'mes',f=agV==='semana'?'a':'o';
 pr.setAttribute('aria-label',(f==='a'?'La ':'El ')+u+' anterior');nx.setAttribute('aria-label',(f==='a'?'La ':'El ')+u+' siguiente');
 agFill()}
function agNav(n){const d=parse(agCur);if(agV==='dia')d.setDate(d.getDate()+n);else if(agV==='semana')d.setDate(d.getDate()+7*n);else{d.setDate(1);d.setMonth(d.getMonth()+n)}
 agCur=ymd(d);agBuild();renderAgenda()}
function agHoy(){agCur=todayS();agBuild();renderAgenda()}
function agDia(s){agSetV('dia');agCur=s;agBuild();renderAgenda();const t=$('#v-agenda');if(t&&t.scrollIntoView)t.scrollIntoView({block:'start'})}
$('#agVista').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||b.dataset.v===agV)return;agSetV(b.dataset.v);agBuild();renderAgenda()});
$('#agBody').addEventListener('input',ev=>{const t=ev.target;if(t.matches&&t.matches('textarea[data-notas]')){const k=t.dataset.notas;setSem(k,{...(S.semanas[k]||{}),notas:t.value})}
 else if(t.matches&&t.matches('textarea[data-rev]')){const k=t.dataset.rev;setSem(k,{...(S.semanas[k]||{}),rev:t.value})}});
function renderAgenda(){wM=monday(new Date());const mon=ymd(wM),t=todayS();
 if(agKey!==agV+'|'+agCur+'|'+t)agBuild();else agFill();
 const curMon=mon;
 const pe=S.tareas.filter(x=>!x.hecha&&((!x.fecha&&!x.semana)||(x.fecha&&x.fecha<curMon)||(!x.fecha&&x.semana&&x.semana<curMon))).sort((p,q)=>(p.fecha||p.semana||'9').localeCompare(q.fecha||q.semana||'9'));
 const ph=pe.map(x=>tareaLi(x)).join('');const ap=$('#aPend');if(ap._h!==ph){ap.innerHTML=ph;ap._h=ph}$('#aPendBox').hidden=!pe.length;
 {const na=atrasadas().length;const pb=$('#aPendHoy');pb.hidden=!na;pb.textContent=na===1?'Pasar la atrasada a hoy':'Pasar las '+na+' atrasadas a hoy'}
 const fe=$('#aFecha');if(document.activeElement!==fe&&!fe.dataset.tocada){const[a,z]=agPer();fe.value=agV==='dia'?agCur:(t>=a&&t<=z?t:a)}
 $('#aForm').classList.toggle('ev',aTipo==='evento');$$('#aTipo button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.t===aTipo));
 $('#aTexto').placeholder=aTipo==='evento'?'Ej: taller de encuadernación':'Ej: comprar cartulinas';
 $('#aHint').textContent=aTipo==='evento'?'El evento necesita un día. Lugar, invitados y avisos están en “Más opciones”.':'Sin día queda en pendientes. Con hora aparece en la grilla de la semana.';
 const r=aRec&&S.eventos.find(e=>e.id===aRec);
 $('#aRecien').innerHTML=r?calBtn(r,'','Pasar “'+esc(r.titulo)+'” a Calendar','Abierto en Calendar'):''}

/* ---------- comida: casera, cómo me sentí, repetir, plan de la semana y lista de compras ----------
   El plan y la lista de cada semana se guardan en semanas, con la clave 'comida-' y el lunes (ej. comida-2026-12-14):
   plan   {fecha:{Almuerzo,Cena}}, lo elegido o escrito. Un almuerzo vacío es lo que se cocinó la noche anterior.
   compras [{t,h}], lo que se suma a mano.
   ops    {fecha:[{n,p,t,a,i}]}, propuestas para la cena: nombre, página del recetario, una aclaración, cómo se llama al otro día ('' si no sobra) y qué lleva.
   base   lo que se compra igual, se elija lo que se elija. fijos {Desayuno,Merienda}. nota, abajo de la lista.
   hay    {clave:cantidad}, lo que ya está comprado de lo que sale de las propuestas.
   Cada cosa que lleva: [nombre, cantidad, unidad, dónde se compra, 1 si es aproximado]. */
const SENTIR=['Con energía','Bien','Con pesadez','Con hambre todavía'];
const PLAN_M=['Almuerzo','Cena'],PLAN_F=['Desayuno','Merienda'],CO_G=['Verdulería','Carnicería','Pescadería','Heladera','Almacén'];
let cSentir='';
const planKey=d=>'comida-'+ymd(monday(d));
const planDe=d=>S.semanas[planKey(d)]||{};
function setPlan(d,p){const k=planKey(d);setSem(k,{...(S.semanas[k]||{}),...p})}
function caserasSemana(d){const ds=semDias(d);const l=S.comida.filter(c=>ds.includes(c.fecha));return{c:l.filter(c=>c.casera).length,t:l.length}}
function frecuentes(){const lim=new Date();lim.setDate(lim.getDate()-60);const desde=ymd(lim);const m={};
 S.comida.filter(c=>c.fecha>=desde&&c.que).forEach(c=>{const k=c.que.trim().toLowerCase();if(!m[k])m[k]={que:c.que.trim(),n:0,casera:0,momento:c.momento};m[k].n++;if(c.casera)m[k].casera++});
 return Object.values(m).filter(x=>x.n>1).sort((a,b)=>b.n-a.n).slice(0,6)}
function renderComidaExtra(f){const d=parse(f);
 const cs=caserasSemana(d);$('#cCaseras').innerHTML=cs.t?`<small>Esta semana</small><strong>${cs.c} de ${cs.t} comidas caseras</strong>`:`<small>Esta semana</small><strong>Todavía nada anotado</strong>`;
 $$('#cSentir button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===cSentir));
 const fr=frecuentes();$('#cRepBox').style.display=fr.length?'grid':'none';
 $('#cRep').innerHTML=fr.map((x,i)=>`<button type="button" data-act="cRep" data-i="${i}" aria-pressed="false">${esc(corto(x.que,28))}</button>`).join('');
 renderPlan()}
/* semana que se mira: la que se eligió con las flechas, o la del día del registro. Si esa no tiene nada y la que viene sí, se abre la que viene */
let cSem='',cAlm='';
const planCon=d=>{const p=planDe(d);return !!(p.ops||(p.compras||[]).length||Object.values(p.plan||{}).some(x=>x&&(x.Almuerzo||x.Cena)))};
const masDias=(s,n)=>{const x=parse(s);x.setDate(x.getDate()+n);return ymd(x)};
function planD(){if(cSem)return parse(cSem);const f=$('#cFecha').value||todayS(),q=masDias(f,7);return f===todayS()&&!planCon(parse(f))&&planCon(parse(q))?parse(q):parse(f)}
const opsDe=x=>(planDe(parse(x)).ops||{})[x]||[],cenaDe=x=>(((planDe(parse(x)).plan||{})[x]||{}).Cena||'').trim();
/* lo que se almuerza si no se escribió otra cosa: lo de la noche anterior */
function sobra(x){const y=masDias(x,-1),c=cenaDe(y),l=opsDe(y),o=l.find(q=>q.n===c);if(o)return{t:o.a===undefined?o.n:o.a,si:true};if(c)return{t:c,si:true};
 return{t:l.length?'Lo que cocinen el '+DIAS[parse(y).getDay()]:'',si:false}}
/* lo que hay que comprar según lo elegido. En una noche sin elegir cuenta la primera propuesta */
const cClave=i=>i[0]+'|'+(i[2]||'');
function aComprar(d){const p=planDe(d),m=new Map(),pon=l=>(l||[]).forEach(i=>{const k=cClave(i),v=m.get(k)||{k,n:i[0],c:0,u:i[2]||'',g:i[3]||'Otras cosas',ap:false};v.c+=+i[1]||0;if(i[4])v.ap=true;m.set(k,v)});
 pon(p.base);semDias(d).forEach(x=>{const l=(p.ops||{})[x]||[],c=cenaDe(x),o=c?l.find(q=>q.n===c):l[0];if(o)pon(o.i)});return[...m.values()]}
const cNum=n=>{const e=Math.floor(n+.001),f=Math.round((n-e)*4);if(f===4)return String(e+1);const q=['','¼','½','¾'][f];return q?(e?e+' ':'')+q:String(e)};
const cCant=(c,u)=>!c?'':u==='g'||u==='ml'?(c>=1000?String(Math.round(c/100)/10).replace('.',',')+(u==='g'?' kg':' litros'):Math.round(c)+' '+u):cNum(c)+(u?' '+u:'');
const cAlto=e=>{e.style.height='auto';if(e.scrollHeight)e.style.height=e.scrollHeight+2+'px'};
function renderPlan(){const d=planD(),p=planDe(d),plan=p.plan||{},ops=p.ops||{},ds=semDias(d),hoy=todayS(),con=Object.keys(ops).length>0;
 const lun=parse(ds[0]),dom=parse(ds[6]);$('#cPlanT').textContent='Semana del '+lun.getDate()+(lun.getMonth()!==dom.getMonth()?' de '+MESES[lun.getMonth()]:'')+' al '+dom.getDate()+' de '+MESES[dom.getMonth()];
 const tb=$('#cPlan'),k=planKey(d)+(con?JSON.stringify(ops):'')+hoy;
 if(tb._k!==k){tb._k=k;cAlm='';tb.classList.toggle('con',con);
  tb.innerHTML=(con?PLAN_F.map(m=>`<label class="cplan-f"><span>${m}</span><textarea rows="1" data-fijo="${m}" maxlength="200" placeholder="Todos los días"></textarea></label>`).join(''):'')+ds.map(x=>{const dd=parse(x),n=DIAS[dd.getDay()],b=`<b>${con?n:n.slice(0,3)} ${dd.getDate()}</b>`,ar=m=>`aria-label="${m} del ${n} ${dd.getDate()}"`;
   if(!con)return `<div class="cplan-d${x===hoy?' hoy':''}">${b}${PLAN_M.map(m=>`<input data-plan="${x}|${m}" placeholder="${m}" maxlength="80" ${ar(m)}>`).join('')}</div>`;
   const l=ops[x]||[];
   return `<div class="cplan-o${x===hoy?' hoy':''}">${b}<div class="co-f"><span>Almuerzo</span><div><button type="button" class="co-s" data-calm="${x}"></button><textarea rows="1" data-plan="${x}|Almuerzo" placeholder="Qué almuerzan" maxlength="80" ${ar('Almuerzo')}></textarea></div></div>
<div class="co-f"><span>Cena</span><div role="group" ${ar('Propuestas para la cena')}>${l.map((o,i)=>`<button type="button" class="co-b" data-cop="${x}|${i}" aria-pressed="false"><i aria-hidden="true"></i><span>${esc(o.n)}${o.p||o.t?`<small>${esc([o.p?'Recetario, pág. '+o.p:'',o.t].filter(Boolean).join('. '))}</small>`:''}</span></button>`).join('')}<textarea rows="1" data-plan="${x}|Cena" placeholder="${l.length?'Otra cosa':'Qué cenan'}" maxlength="80" ${ar('Otra cosa para la cena')}></textarea></div></div></div>`}).join('')}
 // se actualiza en el lugar, sin tocar el renglón que se está escribiendo
 const pone=(e,v)=>{if(document.activeElement!==e&&e.value!==v)e.value=v;if(e.tagName==='TEXTAREA')cAlto(e)};
 tb.querySelectorAll('[data-cop]').forEach(b=>{const [x,i]=b.dataset.cop.split('|'),o=(ops[x]||[])[+i];b.setAttribute('aria-pressed',!!o&&cenaDe(x)===o.n)});
 tb.querySelectorAll('[data-calm]').forEach(b=>{const x=b.dataset.calm,v=(plan[x]||{}).Almuerzo||'',q=sobra(x),e=b.nextElementSibling,esc1=!!v||cAlm===x||document.activeElement===e||!q.t;b.hidden=esc1;e.hidden=!esc1;
  const h=q.si?`${esc(q.t)}<small>Lo de la noche anterior</small>`:`<em>${esc(q.t)}</em>`;if(b._h!==h){b.innerHTML=h;b._h=h}b.setAttribute('aria-label','Almuerzo del '+diaLargo(x)+': '+q.t+'. Tocá para cambiarlo')});
 tb.querySelectorAll('[data-plan]').forEach(e=>{const [x,m]=e.dataset.plan.split('|'),v=(plan[x]||{})[m]||'';if(e.tagName==='INPUT'){if(m==='Almuerzo')e.placeholder=sobra(x).t||m;pone(e,v)}else pone(e,m==='Cena'&&(ops[x]||[]).some(o=>o.n===v.trim())?'':v)});
 tb.querySelectorAll('[data-fijo]').forEach(e=>pone(e,(p.fijos||{})[e.dataset.fijo]||''));
 $('#cPlanN').textContent=con?'Tocá la que van a cocinar: el almuerzo del otro día y las compras se acomodan solos.':'Se guarda solo mientras escribís.';
 // compras: arriba lo que sale de las propuestas, por lugar; abajo lo sumado a mano
 const ac=aComprar(d),hay=p.hay||{},gs=[...new Set([...CO_G,...ac.map(x=>x.g)])].filter(g=>ac.some(x=>x.g===g)),cm=p.compras||[];
 const h=gs.map(g=>`<li class="co-g"><h3>${esc(g)}</h3></li>`+ac.filter(x=>x.g===g).map(x=>{const t=+hay[x.k]||0,si=x.k in hay&&t>=x.c-.001,q=cCant(x.c,x.u);return `<li><label class="co-c${si?' si':''}"><input type="checkbox" class="chk" data-chay="${esc(x.k)}" ${si?'checked':''}><span>${esc(x.n)}</span>${q?`<small>${x.ap?'aprox. ':''}${esc(q)}${t&&!si?' (ya tenés '+esc(cCant(t,x.u))+')':''}</small>`:''}</label></li>`}).join('')).join('')
  +(ac.length&&cm.length?'<li class="co-g"><h3>Lo que sumaste</h3></li>':'')+(cm.length?cm.map((x,i)=>`<li><input type="checkbox" class="chk" data-act="cCompra" data-i="${i}" ${x.h?'checked':''} aria-label="Ya lo compré: ${esc(x.t)}"><span class="grow" style="${x.h?'text-decoration:line-through;opacity:.55':''}">${esc(x.t)}</span><button type="button" class="x" data-act="cCompraDel" data-i="${i}" aria-label="Sacar ${esc(x.t)}">✕</button></li>`).join(''):ac.length?'':'<li class="empty">La lista está vacía</li>');
 const cl=$('#cCompras');if(cl._h!==h){const f=document.activeElement,fk=f&&cl.contains(f)&&f.dataset.chay;cl.innerHTML=h;cl._h=h;if(fk){const e=[...cl.querySelectorAll('[data-chay]')].find(e=>e.dataset.chay===fk);if(e)e.focus()}}
 $('#cComprasN').textContent=p.nota||'';$('#cComprasN').hidden=!p.nota;
 $('#cComprasLimpiar').style.display=cm.some(x=>x.h)?'':'none'}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-cop],[data-calm],[data-csem],[data-ccomp]');if(!b)return;const d=planD();
 if('ccomp' in b.dataset){$('#cComprasT').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});return}
 if(b.dataset.csem){const l=parse(semDias(d)[0]);l.setDate(l.getDate()+7*b.dataset.csem);cSem=ymd(l);renderPlan();return}
 if(b.dataset.calm){cAlm=b.dataset.calm;renderPlan();b.nextElementSibling.focus();return}
 const [x,i]=b.dataset.cop.split('|'),o=opsDe(x)[+i];if(!o)return;const plan={...(planDe(d).plan||{})};plan[x]={...(plan[x]||{}),Cena:cenaDe(x)===o.n?'':o.n};setPlan(d,{plan});renderPlan()});
document.addEventListener('change',ev=>{const k=ev.target.dataset&&ev.target.dataset.chay;if(k===undefined)return;const d=planD(),hay={...(planDe(d).hay||{})},v=aComprar(d).find(x=>x.k===k);if(ev.target.checked&&v)hay[k]=v.c;else delete hay[k];setPlan(d,{hay});renderPlan()});
document.addEventListener('focusout',ev=>{if(!ev.target.closest||!ev.target.closest('#cPlan'))return;if(ev.target.dataset.plan)cAlm='';setTimeout(renderPlan,0)});
document.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.tagName==='TEXTAREA'&&ev.target.closest('#cPlan')){ev.preventDefault();ev.target.blur()}});
document.addEventListener('click',ev=>{const b=ev.target.closest('#cSentir button,[data-act=cRep],[data-act=cCompra],[data-act=cCompraDel],#cComprasLimpiar');if(!b)return;
 const f=$('#cFecha').value||todayS(),d=parse(f),fm=document.querySelector('[data-form=comida]');
 if(b.closest('#cSentir')){cSentir=cSentir===b.dataset.s?'':b.dataset.s;renderComidaExtra(f);return}
 const a=b.dataset.act;
 if(a==='cRep'){const x=frecuentes()[+b.dataset.i];if(!x)return;fm.elements.que.value=x.que;fm.elements.casera.checked=x.casera*2>=x.n;fm.elements.que.focus();return}
 const w=planD(),cm=[...(planDe(w).compras||[])];
 if(a==='cCompra'){const i=+b.dataset.i;if(!cm[i])return;cm[i]={...cm[i],h:b.checked};setPlan(w,{compras:cm});renderPlan()}
 else if(a==='cCompraDel'){cm.splice(+b.dataset.i,1);setPlan(w,{compras:cm});renderPlan()}
 else if(b.id==='cComprasLimpiar'){setPlan(w,{compras:cm.filter(x=>!x.h)});renderPlan()}});
document.addEventListener('input',ev=>{const i=ev.target;if(!i.matches||!i.matches('[data-plan],[data-fijo]'))return;const d=planD();if(i.tagName==='TEXTAREA'){if(/\n/.test(i.value))i.value=i.value.replace(/\s*\n\s*/g,' ');cAlto(i)}
 if(i.dataset.fijo){setPlan(d,{fijos:{...(planDe(d).fijos||{}),[i.dataset.fijo]:i.value}});return}
 const [x,m]=i.dataset.plan.split('|');const plan={...(planDe(d).plan||{})};plan[x]={...(plan[x]||{}),[m]:i.value};setPlan(d,{plan});if(i.tagName==='TEXTAREA')renderPlan()});
document.addEventListener('submit',ev=>{const fm=ev.target;if(fm.dataset.form!=='compra')return;ev.preventDefault();ev.stopImmediatePropagation();
 const d=planD();const items=String(fm.elements.t.value||'').split(/[,\n]/).map(x=>x.trim()).filter(Boolean).map(x=>({t:x.slice(0,80),h:false}));
 if(!items.length)return;setPlan(d,{compras:[...(planDe(d).compras||[]),...items]});fm.elements.t.value='';renderPlan()},true);
function renderComida(){const f=$('#cFecha').value||todayS();const d=parse(f);
 $('#cTitle').textContent=cap1(DIAS[d.getDay()])+' '+d.getDate()+' de '+MESES[d.getMonth()];
 const mon=monday(d);let h='';for(let i=0;i<7;i++){const x=new Date(mon);x.setDate(mon.getDate()+i);const s=ymd(x);const n=S.comida.filter(c=>c.fecha===s).length;
  h+=`<span role="button" tabindex="0" data-act="cDay" data-d="${s}" class="${s===f?'now':''}" aria-label="${esc(diaLargo(s))}: ${n} anotadas"><small>${DCORTO[i]}</small>${x.getDate()}<small>${n?n+'<i class="nc">'+(n>1?' comidas':' comida')+'</i>':''}</small></span>`}
 $('#cWeek').innerHTML=h;
 const ord=['Desayuno','Almuerzo','Merienda','Cena','Colación'];
 const l=S.comida.filter(c=>c.fecha===f).sort((a,b)=>ord.indexOf(a.momento)-ord.indexOf(b.momento));
 $('#listComida').innerHTML=l.length?'<li class="cm th" aria-hidden="true"><span>Momento</span><span>Qué comí</span><span>Casera</span><span>Cómo me sentí</span><span>Foto</span><span></span></li>'+l.map(c=>`<li class="cm"><span class="tag ${MOM_C[c.momento]||''}">${esc(c.momento)}</span><span class="q">${esc(c.que)}${c.nota?`<small>${esc(c.nota)}</small>`:''}</span>${c.casera?'<span class="tag oliva">casera</span>':'<i></i>'}${c.sentir?`<span class="tag">${esc(c.sentir)}</span>`:'<i></i>'}<span class="fc">${fotoMini('comida-'+c.id)}</span><button class="x" data-act="del" data-c="comida" data-id="${esc(c.id)}" aria-label="Borrar ${esc(c.que)}">✕</button></li>`).join(''):'<li class="empty">Nada anotado este día</li>';
 renderComidaExtra(f)}

let profCache={};
function who(id){if(id===uid)return'Vos';const it=S.compartido.find(x=>x.autor===id&&x.autorNombre);return (it&&it.autorNombre)||'Otra persona'}
/* ---------- plata: billeteras, dólar, cuotas, topes y ahorro con destino ----------
   Cada movimiento puede tener billetera ('pesos', 'usdEf', 'usdCta'), cuotas (n) y, si es ahorro, obj (un objetivo).
   Lo que tenés hoy y los topes viven en perfil.plata. Todo en la tabla docs de siempre: no hace falta tocar Supabase. */
const BILL={pesos:{n:'Pesos',usd:false},usdEf:{n:'Dólares en efectivo',usd:true},usdCta:{n:'Dólares en cuenta',usd:true}};
const billDe=x=>BILL[x&&x.billetera]?x.billetera:'pesos';
const esUSD=x=>BILL[billDe(x)].usd;
const usd=n=>'US$ '+Number(n||0).toLocaleString('es-AR',{maximumFractionDigits:2});
const plataCfg=()=>S.perfil.plata||{};
// cuánto pesa un movimiento en un mes: las compras en cuotas se reparten mes a mes
function enMes(x,y,m){const d=parse(x.fecha||todayS());const n=Math.max(1,+x.cuotas||1);const k=(y-d.getFullYear())*12+(m-d.getMonth());return k>=0&&k<n?(+x.monto||0)/n:0}
// suma del mes en pesos: deja afuera los dólares y el ahorro, y cuenta cada cuota en su mes
function sumMesPesos(list,y,m){let i=0,g=0;list.forEach(x=>{if(esUSD(x)||x.tipo==='ahorro')return;const v=enMes(x,y,m);if(!v)return;x.tipo==='ingreso'?i+=v:g+=v});return{i,g}}
let dolar=null;try{dolar=JSON.parse(localStorage.getItem('agenda-dolar')||'null')}catch(e){}
let dolarPidiendo=false;
async function dolarLoad(){if(dolarPidiendo||(dolar&&Date.now()-dolar.t<3*3600e3))return;dolarPidiendo=true;
 try{const r=await fetch('https://dolarapi.com/v1/dolares');if(!r.ok)return;const j=await r.json();if(!Array.isArray(j))return;
  const g=c=>{const x=j.find(d=>d&&d.casa===c);const v=x&&+x.venta;return v>0?v:null};
  const n={t:Date.now(),mep:g('bolsa'),blue:g('blue'),oficial:g('oficial')};if(!n.mep&&!n.blue&&!n.oficial)return;
  dolar=n;try{localStorage.setItem('agenda-dolar',JSON.stringify(dolar))}catch(e){}if(opened)renderPlata()}
 catch(e){}finally{dolarPidiendo=false}}
const DOLAR={mep:'MEP',blue:'Blue',oficial:'Oficial'};
const dolarK=()=>DOLAR[plataCfg().dolar]?plataCfg().dolar:'mep';
const cotiz=()=>(dolar&&dolar[dolarK()])||(+plataCfg().dolarManual>0?+plataCfg().dolarManual:null);
// lo que tenés en cada billetera: lo que anotaste en “Cuánto tengo hoy” más lo que pasó después
function saldos(){const c=plataCfg(),base=c.saldo||{},desde=+c.saldoT||0,hoy=new Date(),out={};
 Object.keys(BILL).forEach(k=>out[k]=+base[k]||0);
 const mios=S.plata.concat(S.compartido.filter(x=>x.autor===uid||mode!=='db'));
 mios.forEach(x=>{if(x.tipo==='ahorro')return;const t=x.creado||parse(x.fecha||todayS()).getTime();if(t<=desde)return;const k=billDe(x);
  if(x.tipo==='ingreso'){out[k]+=+x.monto||0;return}
  const d=parse(x.fecha||todayS()),n=Math.max(1,+x.cuotas||1);const pas=(hoy.getFullYear()-d.getFullYear())*12+(hoy.getMonth()-d.getMonth())+1;
  out[k]-=(+x.monto||0)*Math.max(0,Math.min(n,pas))/n});
 return out}
function renderPlataExtra(){const box=$('#pBill');if(!box)return;dolarLoad();
 const sd=saldos(),cz=cotiz(),c=plataCfg(),hay=!!c.saldo;
 const tot=sd.pesos+(cz?(sd.usdEf+sd.usdCta)*cz:0);
 box.innerHTML=`<div><small>Pesos</small><strong>${money(sd.pesos)}</strong></div><div><small>Dólares en efectivo</small><strong>${usd(sd.usdEf)}</strong></div><div><small>Dólares en cuenta</small><strong>${usd(sd.usdCta)}</strong></div>`;
 $('#pTotal').innerHTML=hay?`<small>Todo junto, en pesos</small><strong>${money(tot)}</strong>${cz?'':'<span class="note">Falta la cotización del dólar: cargala abajo.</span>'}`:`<span class="note" style="color:var(--ink)">Anotá en “Cuánto tengo hoy” lo que tenés en cada billetera, y desde ahí la app lo va llevando sola.</span>`;
 $$('#pDolar button').forEach(b=>{const k=b.dataset.k;b.setAttribute('aria-pressed',k===dolarK());b.textContent=DOLAR[k]+(dolar&&dolar[k]?' '+money(dolar[k]):'')});
 $('#pDolarNota').textContent=dolar&&dolar[dolarK()]?'Cotización de venta, actualizada '+new Date(dolar.t).toLocaleString('es-AR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'No pude traer la cotización. Escribila a mano en “Cuánto tengo hoy”.';
 const fs=document.querySelector('[data-form=saldos]');if(fs&&!fs.contains(document.activeElement)){['pesos','usdEf','usdCta'].forEach(k=>fs.elements[k].value=c.saldo&&c.saldo[k]!=null?c.saldo[k]:'');fs.elements.dolarManual.value=c.dolarManual||''}
 // cuotas que vienen
 const cu=S.plata.filter(x=>x.tipo==='gasto'&&+x.cuotas>1&&!esUSD(x));const t0=new Date();t0.setDate(1);
 const meses=[...Array(6)].map((_,i)=>{const d=new Date(t0);d.setMonth(t0.getMonth()+i);return{l:MESES[d.getMonth()].slice(0,3),v:cu.reduce((a,x)=>a+enMes(x,d.getFullYear(),d.getMonth()),0)}});
 const mx=Math.max(1,...meses.map(x=>x.v));$('#pCuotasBox').style.display=cu.length?'grid':'none';
 $('#pCuotas').innerHTML=meses.map(x=>`<div class="r"><span>${x.l}</span><span class="t"><i style="width:${(x.v/mx*100).toFixed(1)}%;background:var(--orange)"></i></span><span class="amt">${money(x.v)}</span></div>`).join('');
 // ahorro con destino
 const ah=S.plata.filter(x=>x.tipo==='ahorro');const gr={};
 ah.forEach(x=>{const k=objById(x.obj)?x.obj:'';(gr[k]=gr[k]||{u:0,p:0});if(esUSD(x))gr[k].u+=+x.monto||0;else gr[k].p+=+x.monto||0});
 $('#pAhorroBox').style.display=ah.length?'grid':'none';
 $('#pAhorro').innerHTML=Object.entries(gr).map(([k,v])=>{const o=objById(k);const meta=o&&+o.meta>0?+o.meta:0,enUSD=o&&o.unidad==='USD';
  const val=enUSD?v.u+(cz?v.p/cz:0):v.p+(cz?v.u*cz:0);const pct=meta?Math.min(100,Math.round(val/meta*100)):0;
  return `<div class="obj"><div class="oh"><b>${esc(o?o.texto:'Sin destino')}</b></div><p class="note" style="color:var(--ink)">${[v.u?usd(v.u):'',v.p?money(v.p):''].filter(Boolean).join(' y ')}${meta?' de '+(enUSD?usd(meta):money(meta)):''}</p>${meta?`<div class="prog" role="img" aria-label="${pct}%"><i style="width:${pct}%"></i></div>`:''}</div>`}).join('');
 // topes
 const tp=c.topes||{};$('#pTopes').innerHTML=Object.keys(tp).length?Object.entries(tp).map(([k,v])=>`<li><span class="grow">${esc(k)}</span><span class="amt">${money(v)}</span><button type="button" class="x" data-act="topeDel" data-k="${esc(k)}" aria-label="Sacar el tope de ${esc(k)}">✕</button></li>`).join(''):'<li class="empty">Sin topes todavía</li>';
 const tc=$('#pTopeCat');if(tc&&!tc.options.length)tc.innerHTML=CATS_G.map(x=>`<option>${x}</option>`).join('')}
function setPlata(p){return setPerfil({...S.perfil,plata:{...plataCfg(),...p}})}
document.addEventListener('click',ev=>{const b=ev.target.closest('#pDolar button,[data-act=topeDel]');if(!b)return;
 if(b.dataset.k&&b.closest('#pDolar')){setPlata({dolar:b.dataset.k});return}
 if(b.dataset.act==='topeDel'){const tp={...(plataCfg().topes||{})};delete tp[b.dataset.k];setPlata({topes:tp})}});
document.addEventListener('submit',ev=>{const f=ev.target;const k=f.dataset.form;if(k!=='saldos'&&k!=='tope')return;ev.preventDefault();ev.stopImmediatePropagation();
 const num=v=>{v=String(v||'').replace(/\s/g,'');if(!v)return null;const n=parseFloat(v);return isFinite(n)?n:null};
 if(k==='saldos'){const saldo={};['pesos','usdEf','usdCta'].forEach(x=>saldo[x]=num(f.elements[x].value)||0);const dm=num(f.elements.dolarManual.value);
  setPlata({saldo,saldoT:Date.now(),dolarManual:dm&&dm>0?dm:null});toast('Listo: desde ahora la app lleva tus saldos');f.closest('details').open=false}
 else{const m=num(f.elements.monto.value);const cat=f.elements.cat.value;if(!cat)return;const tp={...(plataCfg().topes||{})};
  if(m&&m>0)tp[cat]=m;else delete tp[cat];setPlata({topes:tp});f.elements.monto.value='';toast(m>0?'Tope guardado':'Tope sacado')}},true);
function renderPlata(){const y=pM.getFullYear(),m=pM.getMonth();$('#pMes').textContent=MESES[m]+' '+y;
 const inM=x=>{const d=parse(x.fecha||todayS());return d.getFullYear()===y&&d.getMonth()===m};
 const mine=S.plata.filter(inM).map(x=>({...x,c:'plata'})),comp=S.compartido.filter(inM).map(x=>({...x,c:'compartido'}));
 const all=mine.concat(comp.filter(x=>x.autor===uid||mode!=='db'));const allM=S.plata.concat(S.compartido.filter(x=>x.autor===uid||mode!=='db'));const s=sumMesPesos(allM,y,m);
 $('#pTot').innerHTML=`<div><small>Ingresos</small><strong>${money(s.i)}</strong></div><div><small>Gastos</small><strong>${money(s.g)}</strong></div><div><small>Saldo</small><strong>${money(s.i-s.g)}</strong></div>`;
 const cats={};allM.filter(x=>x.tipo==='gasto'&&!esUSD(x)).forEach(x=>{const v=enMes(x,y,m);if(v)cats[x.cat||'Otros']=(cats[x.cat||'Otros']||0)+v});
 const topes=plataCfg().topes||{};Object.keys(topes).forEach(k=>{if(!(k in cats))cats[k]=0});
 const mx=Math.max(1,...Object.entries(cats).map(([k,v])=>Math.max(v,+topes[k]||0)));
 $('#pBars').innerHTML=Object.keys(cats).length?Object.entries(cats).sort((a,b)=>b[1]-a[1]).map(([k,v])=>{const tp=+topes[k]||0,pc=tp?v/tp:0;
  return `<div class="r"><span>${esc(k)}</span><span class="t"><i style="width:${(v/mx*100).toFixed(1)}%;${pc>=1?'background:var(--red)':pc>=.8?'background:var(--orange)':''}"></i></span><span class="amt">${money(v)}${tp?`<small class="muted"> de ${money(tp)}</small>`:''}</span></div>`}).join(''):'<p class="empty">Todavía no hay gastos este mes</p>';
 const li=x=>{const o=x.tipo==='ahorro'&&objById(x.obj),amt=esUSD(x)?usd(x.monto):money(x.monto),cat=x.tipo==='ahorro'?'Ahorro':x.cat||'Otros';
  const mas=[o?'Para '+corto(o.texto,34):'',+x.cuotas>1?'En '+x.cuotas+' cuotas de '+money(x.monto/x.cuotas):'',esUSD(x)?BILL[billDe(x)].n:'',x.c==='compartido'?'Compartido':''].filter(Boolean).join(' · ');
  return `<li class="mv"><span class="q">${esc(x.desc)}${mas?`<small>${esc(mas)}</small>`:''}</span><span class="ct"><span class="tag ${CAT_C[cat]||''}">${esc(cat)}</span></span><span class="fe muted">${esc(fechaCorta(x.fecha))}</span><span class="amt ${x.tipo==='ingreso'?'in':''}">${x.tipo==='ingreso'?'+':x.tipo==='ahorro'?'→ ':'−'}${amt}</span><button class="x" data-act="del" data-c="${x.c}" data-id="${esc(x.id)}" aria-label="Borrar ${esc(x.desc)}">✕</button></li>`};
 const ord=all.sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||''));
 $('#listPlata').innerHTML=ord.length?'<li class="mv th" aria-hidden="true"><span>Detalle</span><span>Categoría</span><span>Fecha</span><span>Monto</span><span></span></li>'+ord.map(li).join(''):'<li class="empty">Sin movimientos</li>';
 
 const per={};comp.forEach(x=>{const k=x.autor||'';per[k]=(per[k]||0)+(+x.monto)});const pm=Math.max(1,...Object.values(per));
 $('#sPer').innerHTML=Object.entries(per).map(([k,v])=>`<div class="r"><span>${esc(mode==='db'?who(k):'Vos')}</span><span class="t"><i style="width:${(v/pm*100).toFixed(1)}%;background:var(--p6)"></i></span><span class="amt">${money(v)}</span></div>`).join('');
 $('#listComp').innerHTML=comp.length?comp.sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')).map(x=>`<li><span class="grow">${esc(x.desc)}<br><span class="muted">${esc(fechaCorta(x.fecha))} · ${esc(x.cat||'')} · ${esc(mode==='db'?who(x.autor):'Vos')}</span></span><span class="amt">−${money(x.monto)}</span>${x.autor===uid||mode!=='db'?`<button class="x" data-act="del" data-c="compartido" data-id="${esc(x.id)}" aria-label="Borrar">✕</button>`:''}</li>`).join(''):'<li class="empty">No hay gastos compartidos este mes</li>';
 $$('#pTipo button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===pTipo));
 {const f=document.querySelector('[data-form=plata]'),pes=(f.elements.billetera.value||'pesos')==='pesos';
  $('#pShareLbl').style.display=pTipo==='gasto'&&pes?'flex':'none';$('#pCuotasL').style.display=pTipo==='gasto'&&pes?'grid':'none';
  $('#pCatL').style.display=pTipo==='ahorro'?'none':'grid';$('#pObjL').style.display=pTipo==='ahorro'?'grid':'none';
  $('#pMontoL').firstChild.textContent=pes?'Monto ($)':'Monto (US$)';f.elements.desc.placeholder=pTipo==='ahorro'?'Ej: para el viaje de julio':pTipo==='ingreso'?'Ej: venta de láminas':'Ej: materiales de librería';
  const po=$('#pObj');if(document.activeElement!==po){const v=po.value;po.innerHTML=objOptions(v);po.value=objById(v)?v:''}
  $('#pConL').style.display=pTipo==='gasto'&&pes&&f.elements.compartir.checked&&mode==='db'?'grid':'none';if(document.activeElement!==f.elements.con&&!f.elements.con.value)f.elements.con.value=(S.perfil.compartirCon||[]).join(', ')}
 const cs=pTipo==='ingreso'?CATS_I:CATS_G;if($('#pCat').dataset.t!==pTipo){$('#pCat').innerHTML=cs.map(c=>`<option>${c}</option>`).join('');$('#pCat').dataset.t=pTipo}
 renderPlataExtra();renderPlataCal();renderRecordar()}

function monthKeys(){const out=[];const d=new Date();d.setDate(1);const start=d.getFullYear()<2027?new Date(d):new Date(d.getFullYear(),0,1);
 const end=new Date(Math.max(2027,new Date().getFullYear()),11,1);for(const x=new Date(start);x<=end;x.setMonth(x.getMonth()+1))out.push(x.getFullYear()+'-'+pad(x.getMonth()+1));return out}
function renderMeses(){const keys=monthKeys();const now=new Date();const curK=now.getFullYear()+'-'+pad(now.getMonth()+1);
 if(!mSel)mSel=keys.includes(curK)?curK:keys[0];
 $('#mList').innerHTML=keys.map((k,i)=>{const m=+k.slice(5)-1;return `<button type="button" data-act="mSel" data-k="${k}" aria-pressed="${k===mSel}" aria-label="${cap1(MESES[m])} ${k.slice(0,4)}">${tapaMes(m)}<span>${k.slice(0,4)}</span></button>`}).join('');
 const y=+mSel.slice(0,4),m=+mSel.slice(5)-1;
 $('#mTit').textContent=cap1(MESES[m])+' '+y;$('#mTapa').innerHTML=tapaMes(m);$('#mPinta').innerHTML=pintada(MESES[m],PINT.meses);riel();$('#mFrase').textContent=FRASES[m];$('#mCover').innerHTML=fotoHTML('mes-'+mSel,cap1(MESES[m])+' '+y);
 $('#mArg').textContent=cap1((PH[m][0]+' '+PH[m][1]).toLowerCase());
 const prev=new Date(y,m-1,1);$('#mBalT').textContent='Balance de '+MESES[prev.getMonth()];
 const st=S.meses[mSel]||{};$$('[data-bal]').forEach(el=>{if(document.activeElement!==el)el.value=st[el.dataset.bal]||''});
 skLoad();
 const [dt,cs]=DISP[m];$('#mDispT').textContent=dt;$('#mDisp').innerHTML=cs.map(x=>`<li>${x}</li>`).join('');$('#mHecho').checked=!!st.hecho;
 const ws=[];const last=new Date(y,m+1,0);for(const x=monday(new Date(y,m,1));x<=last;x.setDate(x.getDate()+7))ws.push(new Date(x));
 $('#mWeeks').innerHTML=ws.map(w=>{const n=isoWeek(new Date(w.getTime()+3*864e5));const e=new Date(w);e.setDate(w.getDate()+6);
  return `<li class="wk${ymd(w)===ymd(monday(new Date()))?' hoy':''}"><span class="tag">Sem ${n}</span><span class="muted">${w.getDate()} ${MES3[w.getMonth()]} al ${e.getDate()} ${MES3[e.getMonth()]}</span><span class="q">${PREG[(n-1)%PREG.length]}</span><span class="tp muted">${TIPS[(n-1)%TIPS.length]}</span></li>`}).join('')}

function renderCal(){const el=$('#calTxt');if(!el)return;
 if(!calApi()){el.textContent=mode==='db'?'Los eventos se abren en Google Calendar con todo cargado y los guardás ahí.':'En modo prueba los eventos se abren en Google Calendar con un link.';$('#calCon').style.display='none';return}
 const t=calTokGet();el.textContent=t?'Google Calendar está conectado. Los eventos se agendan directo y Calendar manda las invitaciones.':'Google Calendar se conecta la primera vez que pasás un evento. Google pide volver a confirmar más o menos cada hora de uso.';
 $('#calCon').style.display=t?'none':'inline-flex'}
function renderAjustes(){renderFondo();renderVer();renderCal();renderAvisos();renderAvCfg();$('#logout').style.display=mode==='db'?'inline-flex':'none';const f=document.querySelector('[data-form=perfil]');['nombre','panelNombre','panelUrl'].forEach(k=>{if(document.activeElement!==f.elements[k])f.elements[k].value=S.perfil[k]||''});
 $('#privTxt').textContent=mode==='db'?'Entraste con '+(email||'tu cuenta')+'. Todo lo que anotás es privado: lo único que ven otras personas son los gastos que compartís con su mail.':'Estás en modo prueba: los datos quedan solo en este navegador y no se sincronizan.'}

function renderAll(){const n=nombre();$('#coverName').textContent=n?'de '+n:'';
 const pu=S.perfil.panelUrl;const pt=$('#panelTop');
 if(pu&&/^https:\/\//i.test(pu)){pt.href=pu;pt.target='_blank';pt.rel='noopener';pt.textContent=(S.perfil.panelNombre||'Mi panel')+' ↗';pt.classList.remove('vacio')}else{pt.href='#ajustes';pt.removeAttribute('target');pt.textContent='Sumar mi panel';pt.classList.add('vacio')}
 renderVer();renderLado();renderAvAhora();renderAvDlg();renderHoy();renderHoyMas();renderAgenda();renderMetas();renderComida();renderPlata();renderMarcas();renderContenido();renderJournal();renderMeses();renderAjustes();hojas()}

/* ---------- hoy: todo junto (comidas, topes del mes y metas) y el + rápido para tarea, gasto o comida ----------
   Usa lo que sumaron los cambios de Plata, Comida y Metas cuando están; si alguno no está, esa parte se adapta o no aparece. */
const MOMS=['Desayuno','Almuerzo','Merienda','Cena','Colación'];
const momentoAhora=()=>{const h=new Date().getHours();return h<11?'Desayuno':h<15?'Almuerzo':h<19?'Merienda':'Cena'};
function gastoDelMes(x,y,m){if(/^usd/.test(x.billetera||'')||x.tipo!=='gasto')return 0;if(typeof enMes==='function')return enMes(x,y,m);const d=parse(x.fecha||todayS());return d.getFullYear()===y&&d.getMonth()===m?+x.monto||0:0}
function renderHoyMas(){const box=$('#hoyMas');if(!box)return;const t=todayS(),d=new Date(),y=d.getFullYear(),m=d.getMonth();
 const com=S.comida.filter(c=>c.fecha===t).sort((a,b)=>MOMS.indexOf(a.momento)-MOMS.indexOf(b.momento));
 let h=`<div class="row" style="align-items:center"><span class="ht s" style="flex:1 1 auto">Comidas de hoy</span><button type="button" class="ghost sm" data-act="qComida" style="flex:none">+ Comida</button></div>`;
 h+=`<ul class="list">${com.length?com.map(c=>`<li><span class="tag">${esc(c.momento)}</span><span class="grow">${esc(c.que)}${c.casera?' <span class="tag o" style="font-size:11px;padding:1px 8px">casera</span>':''}</span></li>`).join(''):'<li class="empty">Nada anotado todavía</li>'}</ul>`;
 // topes del mes
 const tp=(S.perfil.plata&&S.perfil.plata.topes)||{};const ks=Object.keys(tp).filter(k=>+tp[k]>0);
 if(ks.length){const all=S.plata.concat(S.compartido.filter(x=>x.autor===uid||mode!=='db'));const g={};
  all.forEach(x=>{const v=gastoDelMes(x,y,m);if(v)g[x.cat||'Otros']=(g[x.cat||'Otros']||0)+v});
  const rows=ks.map(k=>({k,v:g[k]||0,t:+tp[k]})).sort((a,b)=>b.v/b.t-a.v/a.t).slice(0,4);
  h+=`<span class="ht s">Topes del mes</span><div class="bars">${rows.map(r=>{const p=r.v/r.t;return `<div class="r"><span>${esc(r.k)}</span><span class="t"><i style="width:${Math.min(100,p*100).toFixed(1)}%;${p>=1?'background:var(--red)':p>=.8?'background:var(--orange)':''}"></i></span><span class="amt">${money(r.v)}<small class="muted"> de ${money(r.t)}</small></span></div>`}).join('')}</div>`}
 // metas con número
 const ms=objActivos().filter(o=>+o.meta>0).sort((a,b)=>(b.foco?1:0)-(a.foco?1:0)).slice(0,4);
 if(ms.length&&typeof numVal==='function'){h+=`<span class="ht s">Cómo van tus metas</span><div class="objs">${ms.map(o=>{const v=numVal(o),pct=Math.min(100,Math.round(v/+o.meta*100));
  return `<div><p class="note" style="color:var(--ink);margin-bottom:4px"><b>${esc(corto(o.texto,40))}</b> · ${esc(numFmt(o,v))} de ${esc(numFmt(o,+o.meta))}</p><div class="prog" role="img" aria-label="${pct}%"><i style="width:${pct}%;background:var(--orange)"></i></div></div>`}).join('')}</div>`}
 if(box._h!==h){box.innerHTML=h;box._h=h}}
let qK='tarea';
function qKind(k){qK=['tarea','gasto','ingreso','comida','idea'].includes(k)?k:'tarea';const f=qDlg.querySelector('form');const plata=qK==='gasto'||qK==='ingreso';
 $$('#qKind button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===qK));
 $('#qT').textContent=qK==='gasto'?'Anotar un gasto':qK==='ingreso'?'Anotar un ingreso':qK==='comida'?'Anotar una comida':qK==='idea'?'Una idea para grabar':'Anotar rápido';
 const ph=qK==='gasto'?'Ej: 4500 café':qK==='ingreso'?'Ej: 50000 diseño para Casa Olmo':qK==='comida'?'Qué comiste':qK==='idea'?'Ej: cómo ordeno mi semana':'Qué tenés que hacer';$('#qTexto').placeholder=ph;$('#qTexto').setAttribute('aria-label',ph);
 $('#qDia').style.display=qK==='tarea'?'':'none';f.querySelector('.avx').style.display=qK==='tarea'?'':'none';
 if(qK!=='tarea')$('#qObjL').hidden=true;else $('#qObjL').hidden=!objActivos().length;
 $('#qGasto').style.display=plata?'':'none';$('#qComida').style.display=qK==='comida'?'':'none';
 f.elements.qMonto.required=false;
 if(plata&&f.elements.qCat.dataset.t!==qK){f.elements.qCat.innerHTML=(qK==='ingreso'?CATS_I:CATS_G).map(c=>`<option>${c}</option>`).join('');f.elements.qCat.dataset.t=qK;delete f.elements.qCat.dataset.mano}
 if(qK==='comida')f.elements.qMomento.value=momentoAhora()}
$('#qKind').addEventListener('click',ev=>{const b=ev.target.closest('button');if(b){qKind(b.dataset.k);$('#qTexto').focus()}});
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act=qComida]');if(!b)return;qOpen();qKind('comida')});
document.addEventListener('submit',async ev=>{const f=ev.target;if(f.dataset.form!=='rapida'||qK==='tarea')return;ev.preventDefault();ev.stopImmediatePropagation();
 const texto=String(f.elements.texto.value||'').trim();if(!texto)return;
 if(qK==='gasto'||qK==='ingreso'){let monto=Math.abs(parseFloat(f.elements.qMonto.value)),desc=texto;
  if(!(monto>0)){const l=parseLinea(texto);if(l){monto=l.monto;desc=l.desc}}
  if(!(monto>0)){toast(qK==='ingreso'?'Poné un monto, por ejemplo: 50000 sueldo':'Poné un monto, por ejemplo: 4500 café');return}
  const CS=qK==='ingreso'?CATS_I:CATS_G,cat=CS.includes(f.elements.qCat.value)?f.elements.qCat.value:'Otros';
  await add('plata',{tipo:qK,monto,desc:desc.slice(0,120),cat,fecha:todayS()});qClose();toast((qK==='ingreso'?'Ingreso guardado: ':'Gasto guardado: ')+money(monto)+' en '+cat)}
 else if(qK==='idea'){await ctSuma(texto,'');qClose();toast('Idea anotada en Calendario de contenido')}
 else{const o={fecha:todayS(),momento:MOMS.includes(f.elements.qMomento.value)?f.elements.qMomento.value:momentoAhora(),que:texto.slice(0,200),nota:''};if(f.elements.qCasera.checked)o.casera=true;
  await add('comida',o);qClose();toast('Comida anotada')}},true);

/* ---------- gasto o ingreso en una línea: "4500 café", "+50000 sueldo" ----------
   Saca el monto del texto y elige la categoría: primero la que usaste antes para lo mismo,
   después la de algo parecido, después por palabras conocidas. Si no sabe, Otros.
   El pádel va siempre a Deporte, aunque se parezca a otra cosa. */
const CAT_KW={Comida:['cafe','super','supermercado','almuerzo','cena','desayuno','merienda','delivery','rappi','pedidosya','verduleria','carniceria','panaderia','kiosco','helado','pizza','sushi','empanadas','comida','dietetica','chino','mercado'],
 Transporte:['uber','taxi','cabify','didi','nafta','sube','colectivo','subte','tren','peaje','estacionamiento','remis','combustible'],
 Casa:['alquiler','expensas','luz','gas','agua','internet','wifi','limpieza','abl','edesur','edenor','metrogas','aysa','telefono','celular'],
 Salud:['farmacia','medico','medica','dentista','psicologa','psicologo','terapia','prepaga','remedio','remedios','osde','analisis','kinesio'],
 Deporte:['padel','paddle'],
 Salidas:['bar','cine','teatro','salida','recital','boliche','entrada','entradas','birra','cerveza','vino','tragos'],
 Ropa:['ropa','zapatillas','remera','jean','zapatos','campera','vestido','malla'],
 Regalos:['regalo','cumple'],
 Materiales:['libreria','arcilla','pintura','materiales','papel','ceramica','esmalte','pinceles','lapices']};
const CAT_KW_I={Sueldo:['sueldo','salario','aguinaldo','recibo'],Ventas:['venta','ventas','vendi','tienda','pedido'],
 'Trabajos extra':['cliente','proyecto','freelance','factura','honorarios','diseno','pauta','campana','asesoria','consultoria']};
const nrm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
const STOP=new Set(['para','con','del','las','los','una','unos','unas','que','por']);
const palabras=t=>nrm(t).split(/[^a-z0-9]+/).filter(w=>w.length>=4&&!STOP.has(w));
const ING_RE=/^(ingreso|ingresos|cobre|cobro|cobré|entro|entró)\s+/i;
function parseLinea(t){t=String(t||'').trim();let tipo='gasto';
 if(ING_RE.test(t)){tipo='ingreso';t=t.replace(ING_RE,'')}
 const m=t.match(/(^|\s)(\+)?\s?\$?\s?(\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?|\d+(?:[.,]\d{1,2})?)\s?(k|mil)?(?=\s|$)/i);if(!m)return null;
 if(m[2])tipo='ingreso';
 let n=m[3];n=/^\d{1,3}(\.\d{3})+/.test(n)?n.replace(/\./g,'').replace(',','.'):n.replace(',','.');
 let monto=parseFloat(n);if(m[4])monto*=1000;if(!(monto>0))return null;
 const desc=(t.slice(0,m.index)+' '+t.slice(m.index+m[0].length)).replace(/\s+/g,' ').replace(/^(en|de)\s+/i,'').trim();
 if(!desc)return null;return {tipo,monto:Math.round(monto*100)/100,desc}}
function guessCat(desc,tipo){const ing=tipo==='ingreso',CS=ing?CATS_I:CATS_G,KW=ing?CAT_KW_I:CAT_KW;const d=nrm(desc);if(!d)return 'Otros';
 const prev=S.plata.concat(S.compartido.filter(x=>x.autor===uid||mode!=='db')).filter(x=>x.tipo===(ing?'ingreso':'gasto')&&x.desc&&CS.includes(x.cat)).sort((a,b)=>String(b.fecha||'').localeCompare(String(a.fecha||'')));
 let h=prev.find(x=>nrm(x.desc)===d);if(h)return h.cat;
 const toks=d.split(/[^a-z0-9]+/);if(!ing&&CAT_KW.Deporte.some(k=>toks.includes(k)))return 'Deporte';
 const ws=palabras(d);if(ws.length){h=prev.find(x=>{const xs=palabras(x.desc);return ws.some(w=>xs.includes(w))});if(h)return h.cat}
 for(const c in KW)if(KW[c].some(k=>toks.includes(k)))return c;
 return 'Otros'}
const LINEA_AYUDA='Monto y en qué, en cualquier orden. Con + adelante es un ingreso. La categoría sale sola.';
function lineaNota(){const f=document.querySelector('[data-form=linea]');if(!f)return;const l=parseLinea(f.elements.linea.value);
 $('#pLineaNota').textContent=l?(l.tipo==='ingreso'?'Ingreso · ':'Gasto · ')+money(l.monto)+' · '+l.desc+' · va a '+guessCat(l.desc,l.tipo):LINEA_AYUDA}
document.addEventListener('input',ev=>{const t=ev.target;
 if(t.name==='linea'&&t.form&&t.form.dataset.form==='linea')lineaNota();
 else if(t.id==='qTexto'&&(qK==='gasto'||qK==='ingreso')){const l=parseLinea(t.value);const f=qDlg.querySelector('form');
  f.elements.qMonto.placeholder=l?String(l.monto):'';
  if(!f.elements.qCat.dataset.mano&&f.elements.qCat.options.length)f.elements.qCat.value=guessCat(l?l.desc:t.value,qK)}});
document.addEventListener('change',ev=>{const t=ev.target;
 if(t.name==='qCat')t.dataset.mano='1';
 else if(t.id==='pCat')t.dataset.mano='1';
 else if(t.name==='desc'&&t.form&&t.form.dataset.form==='plata'&&(pTipo==='gasto'||pTipo==='ingreso')){const sel=$('#pCat');if(!sel.dataset.mano&&t.value.trim())sel.value=guessCat(t.value,pTipo)}});
document.addEventListener('submit',async ev=>{const f=ev.target;if(f.dataset.form!=='linea')return;ev.preventDefault();ev.stopImmediatePropagation();
 const l=parseLinea(f.elements.linea.value);if(!l){toast('Escribí el monto y en qué, por ejemplo: 4500 café');return}
 const cat=guessCat(l.desc,l.tipo);await add('plata',{tipo:l.tipo,monto:l.monto,desc:l.desc.slice(0,120),cat,fecha:todayS()});
 f.reset();lineaNota();toast((l.tipo==='ingreso'?'Ingreso guardado: ':'Gasto guardado: ')+money(l.monto)+' en '+cat)},true);
document.addEventListener('submit',ev=>{if(ev.target.dataset.form==='plata')setTimeout(()=>{delete $('#pCat').dataset.mano},0)});
/* atajo del celu: abre la agenda con ?gasto=4500%20café o ?ingreso=50000%20sueldo y deja todo listo para tocar Anotar */
let atajoURL=null;try{const q=new URLSearchParams(location.search);const g=q.get('gasto'),i=q.get('ingreso');
 if(g!==null||i!==null){atajoURL={k:i!==null&&g===null?'ingreso':'gasto',t:i!==null&&g===null?i:g};history.replaceState(null,'',location.pathname+(location.hash||'#plata'))}}catch(e){}
function atajoAbrir(){if(!atajoURL)return;const {k,t}=atajoURL;atajoURL=null;
 qOpen();qKind(k);$('#qTexto').value=String(t||'').slice(0,140);$('#qTexto').dispatchEvent(new Event('input',{bubbles:true}))}

/* ---------- Plata: el mes día por día ---------- */
let pDia='';
const plataMias=()=>S.plata.concat(S.compartido.filter(x=>x.autor===uid||mode!=='db'));
const montoCorto=n=>n>=1e6?'$'+(Math.round(n/1e5)/10).toLocaleString('es-AR')+'M':n>=1e4?'$'+Math.round(n/1e3)+'k':n>=1e3?'$'+(Math.round(n/100)/10).toLocaleString('es-AR')+'k':'$'+Math.round(n);
function renderPlataCal(fuerza){const box=$('#pCal');if(!box)return;const y=pM.getFullYear(),m=pM.getMonth();
 const pre=y+'-'+String(m+1).padStart(2,'0')+'-';if(pDia&&!pDia.startsWith(pre))pDia='';
 const por={};plataMias().forEach(x=>{const f=x.fecha||'';if(!f.startsWith(pre))return;const o=por[f]||(por[f]={g:0,n:0,i:0});o.n++;
  if(x.tipo==='gasto'&&!esUSD(x))o.g+=+x.monto||0;else if(x.tipo==='ingreso'&&!esUSD(x))o.i+=+x.monto||0});
 const dias=new Date(y,m+1,0).getDate(),hoy=todayS(),mx=Math.max(0,...Object.values(por).map(o=>o.g));
 const off=(new Date(y,m,1).getDay()+6)%7;let h=['L','M','M','J','V','S','D'].map(d=>`<b>${d}</b>`).join('')+'<i></i>'.repeat(off);
 let conDato=0,pasados=0;
 for(let d=1;d<=dias;d++){const k=pre+String(d).padStart(2,'0'),o=por[k],fut=k>hoy,cero=!o&&sinGasto(k);if(!fut)pasados++;if(o||cero)conDato++;
  const lv=o&&o.g>0&&mx>0?Math.min(3,1+Math.floor(o.g/mx*2.999)):0;
  const cls=['pc-d',fut?'fut':'',k===hoy?'hoy':'',o||cero?'reg':'vac',lv?'g'+lv:'',o&&!o.g&&o.i?'solo-i':'',k===pDia?'sel':''].filter(Boolean).join(' ');
  const lbl=d+' de '+MESES[m]+': '+(o?(o.g?'gastaste '+money(o.g):'sin gastos')+(o.i?', ingresó '+money(o.i):''):cero?'no gastaste':fut?'todavía no llegó':'nada anotado');
  h+=`<button type="button" class="${cls}" data-pdia="${k}" aria-label="${esc(lbl)}" aria-pressed="${k===pDia}"><span>${d}</span><small>${o&&o.g?montoCorto(o.g):cero?'$0':o?'·':''}</small></button>`}
 box.innerHTML=h;
 const esMes=hoy.startsWith(pre);$('#pCalNota').textContent=(esMes||hoy>pre)?'Anotaste algo '+conDato+' de '+pasados+' días'+(esMes?' hasta hoy':'')+'. Más oscuro, más gasto. En blanco, días sin nada anotado: tocá uno para completarlo.':'Este mes todavía no empezó.';
 const dl=$('#pCalDia');if(!fuerza&&dl.dataset.f===pDia&&dl.contains(document.activeElement)&&document.activeElement.matches('input'))return;dl.dataset.f=pDia;if(!pDia){dl.innerHTML='';dl.hidden=true;return}
 const items=plataMias().filter(x=>x.fecha===pDia).sort((a,b)=>(a.tipo>b.tipo?1:-1));const dd=parse(pDia);
 dl.hidden=false;dl.innerHTML=`<p class="note" style="color:var(--ink)"><b>${esc(DIAS[dd.getDay()]+' '+dd.getDate())}</b>${items.length?'':sinGasto(pDia)?' · no gastaste':pDia>hoy?'':' · todavía sin anotar'}</p>`+(pDia<=hoy?gastoCampo(pDia)+(items.some(x=>x.tipo==='gasto')?'':sinGasto(pDia)?diB('Sacar “no gasté”','nocero',`data-f="${pDia}"`,'ghost sm'):diB('No gasté','cero',`data-f="${pDia}"`,'ghost sm')):'')+
  (items.length?'<ul class="list">'+items.map(x=>`<li><span class="grow">${esc(x.desc||'')}<br><span class="muted">${esc(x.tipo==='ahorro'?'Ahorro':x.cat||'')}${x.cuotas>1?' · '+x.cuotas+' cuotas':''}</span></span><span class="amt">${x.tipo==='ingreso'?'+':x.tipo==='gasto'?'−':''}${esUSD(x)?usd(x.monto):money(x.monto)}</span></li>`).join('')+'</ul>':'')}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-pdia]');if(!b)return;pDia=pDia===b.dataset.pdia?'':b.dataset.pdia;renderPlataCal()});

/* ---------- aviso diario si no anotaste gastos ----------
   Se guarda en el perfil (plata.recordar). Lo manda la función agenda-avisos de Supabase a la hora elegida,
   solo si ese día no hay ningún gasto anotado. */
// cada: 6 = a las 9, 15 y 21; 0 = una vez por día a la hora elegida. Mientras no se elige, cada 6 horas (igual que en la función).
const recCfg=()=>{const r=plataCfg().recordar;return r&&'cada' in r?r:{on:true,cada:6,hora:r&&r.hora}};
function renderRecordar(){const box=$('#pRec');if(!box)return;const r=recCfg(),f=box.querySelector('form');
 if(document.activeElement!==f.elements.hora)f.elements.hora.value=r.hora||'21:00';f.elements.on.checked=!!r.on;if(document.activeElement!==f.elements.cada)f.elements.cada.value=r.cada===6?'6':'0';f.elements.hora.hidden=r.cada===6;
 let txt;if(mode!=='db')txt='Funciona en tu cuenta, no en el modo prueba.';
 else if(!avisosOk())txt='Los avisos todavía no están conectados. Cuando lo estén, se activan desde acá en tu celular.';
 else if(!pushSub)txt=isIOS&&!standalone()?'En el iPhone, abrí la agenda desde su ícono en la pantalla de inicio y activá los avisos desde ahí.':'Para que te llegue a este dispositivo, tocá Activar avisos.';
 else if(r.cada===6)txt=r.on?'Te pregunta a las 9, a las 15 y a las 21 si tuviste algún gasto. El día que marcás “Hoy no gasté”, no insiste.':'Está apagado. Prendido, pregunta a las 9, a las 15 y a las 21.';
 else txt=r.on?'Si a las '+(r.hora||'21:00')+' no anotaste ningún gasto, te llega un aviso.':'Te llega un aviso a esa hora solo los días sin gastos anotados.';
 $('#pRecNota').textContent=txt;$('#pRecOn').hidden=!(avisosOk()&&!pushSub&&pushApi()&&!(isIOS&&!standalone())&&Notification.permission!=='denied')}
document.addEventListener('change',ev=>{const f=ev.target.form;if(!f||f.dataset.form!=='recordar')return;
 const hora=/^\d{2}:\d{2}$/.test(f.elements.hora.value)?f.elements.hora.value:'21:00',on=f.elements.on.checked,cada=f.elements.cada.value==='6'?6:0;
 setPlata({recordar:{on,hora,cada}});toast(on&&cada?'Listo: a las 9, 15 y 21':on?'Listo: te aviso a las '+hora+' si no anotaste gastos':'Aviso de gastos apagado')});
document.addEventListener('submit',ev=>{if(ev.target.dataset.form==='recordar'){ev.preventDefault();ev.stopImmediatePropagation()}},true);

/* ---------- mi año: las preguntas para diseñar 2027 ----------
   Colección plan, documento '2027': guarda las respuestas y en qué pregunta quedaste.
   Es un borrador: a la palabra del año, los objetivos, los hábitos y las tareas pasa solo lo que confirmás en la última pantalla,
   y lo que ya tenías guardado no se toca si no lo marcás ahí. */
const ANIO='2027';
const TRIM=[['t1','Enero a marzo','fin de marzo'],['t2','Abril a junio','fin de junio'],['t3','Julio a septiembre','fin de septiembre'],['t4','Octubre a diciembre','fin de año']];
const trimHoy=()=>{const d=new Date(),y=d.getFullYear();return y<+ANIO?0:y>+ANIO?3:Math.floor(d.getMonth()/3)};
const RUEDA=['Salud','Familia','Amigos','Pareja','Trabajo','Plata','Aprender y crear','Descanso'];
const PALABRAS=['Constancia','Calma','Animarme','Foco','Disfrutar','Crecer','Orden','Simple'];
// Ideas para arrancar: se tocan para sumarlas al borrador y después se cambian o se borran. h: ideas para cada trimestre. p: primer pasito.
const IDEAS={
 marca:{t:'Que crezca mi marca personal y se sepa lo que hago',a:'Marca personal',h:['Publicar tres veces por semana','Hablarle a cámara una vez por mes','Dejar contenido listo antes de irme de viaje','Que me escriban por lo que publico'],p:'Anotar tres ideas de posteos'},
 clientes:{t:'Conseguir clientes con mi propia pauta',a:'Mi negocio',h:['Ajustar la pauta hasta la primera buena consulta','Repetir lo que trajo consultas','Mirar cómo fue medio año y ajustar','Cerrar el año y pensar el que viene'],p:'Abrir la última campaña y anotar qué cambiaría'},
 viaje:{t:'Hacer un viaje largo',a:'Personal',h:['Elegir destino y fecha','Tener pasajes y alojamiento','Viajar y disfrutarlo','Guardar las fotos y lo que me quedó'],p:'Anotar tres destinos posibles'},
 mover:{t:'Mover el cuerpo todas las semanas',a:'Bienestar',h:['Encontrar algo que me guste','Que ya sea parte de la semana','Sostenerlo aunque cambie la rutina','Seguir porque me hace bien'],p:'Dejar la ropa lista para mañana'},
 crear:{t:'Hacerle lugar a algo creativo',a:'Bienestar',h:['Un rato fijo por semana','Terminar una pieza','Probar algo nuevo','Regalar algo hecho por mí'],p:'Elegir qué día es mi rato creativo'},
 ahorro:{t:'Ahorrar todos los meses',a:'Personal',h:['Saber en qué se me va la plata','Separar un monto fijo por mes','Sostenerlo','Llegar a fin de año con ese ahorro'],p:'Mirar los gastos del último mes'},
 familia:{t:'Compartir más con mi familia',a:'Vínculos',h:['Elegir un momento fijo','Sostenerlo','Hacer un plan juntos','Festejar el año juntos'],p:'Escribirles para proponer un día'},
 amigos:{t:'Ver más a mis amigos',a:'Vínculos',h:['Un plan por mes','Un plan por mes','Una escapada','Un cierre de año'],p:'Escribirle a alguien que extraño'},
 pareja:{t:'Tener más tiempo de a dos',a:'Vínculos',h:['Una salida por semana','Una escapada','Hacer algo nuevo','Repetir lo que más nos gustó'],p:'Elegir qué noche es la nuestra'},
 extra:{h:['Probar una idea sin comprar nada','Decidir sí o no antes del 30 de junio','Poner plata solo si la respuesta fue sí','Mirar números y pensar 2028'],p:'Anotar mis ideas y cuál puedo probar sin gastar'}};
const IDEAS_M=['marca','clientes','viaje','mover','crear','ahorro'],IDEAS_V=['familia','amigos','pareja'];
const AREA_K={'Marca personal':'marca','Mi negocio':'clientes'};
const EXTRA={eval:['Evaluarlo hasta junio','Probás sin gastar y decidís sí o no antes del 30 de junio.','Decidir si sumo un ingreso extra','2027-06-30'],
 ppal:['Que sea una meta principal desde enero','Va a pedirte horas todas las semanas.','Arrancar con un ingreso extra','2027-12-31'],
 luego:['Dejarlo para 2028','Queda anotado y este año no te pide nada.'],no:['Este año no','Una cosa menos en la cabeza.']};
const IDEAS_H=[{n:'Preparar lo de mañana',tras:'cenar',mini:'anotar una sola cosa',meta:5},{n:'Caminar',tras:'almorzar',mini:'dar una vuelta manzana',meta:3},{n:'Leer',tras:'acostarme',mini:'una página',meta:4},
 {n:'Empezar el día sin celular',tras:'despertarme',mini:'los primeros 10 minutos',meta:5,vez:'mirar el celular en la cama'},{n:'Crear contenido',tras:'desayunar',mini:'escribir una idea',meta:3}];
const FRENOS=[['inicio','No sé por dónde empezar'],['grande','Es muy grande'],['perfecto','Quiero que salga perfecto'],['distrae','Me distraigo'],['energia','Me falta energía'],['aburre','Me aburre'],['tiempo','Hoy no tengo tiempo'],['importa','Ya no me importa']];

let datosListos=false,anPend=null,anT=null,anK='',anVolver='';
const anDlg=$('#anDlg');
const anBase=()=>S.plan.find(x=>x.id===ANIO);
const anDoc=()=>({...(anBase()||{}),...(anPend||{})});
function anSet(p){anPend={...(anPend||{}),...p};const m=$('#anMsg');if(m)m.textContent='Guardando…';clearTimeout(anT);anT=setTimeout(anFlush,600)}
async function anFlush(){clearTimeout(anT);if(!anPend)return;const p=anPend,ya=!!anBase();anPend=null;
 if(mode==='db'){if(ya)Object.assign(anBase(),p);else S.plan.push({id:ANIO,...p})}
 if(ya)await patch('plan',ANIO,p);else await add('plan',{id:ANIO,...p});
 const m=$('#anMsg');if(m)m.textContent='Guardado. Podés cerrar y seguir después.'}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')anFlush()});
window.addEventListener('pagehide',anFlush);

// objetivos que ya están en la agenda + los del borrador que todavía no pasaron
const anMetas=d=>objActivos().map(o=>({id:o.id,texto:o.texto,area:o.area,porque:o.porque,hitos:o.hitos,ya:true})).concat((d.metas||[]).filter(m=>(m.texto||'').trim()&&!objById(m.id)));
const anFoco=d=>{const ids=new Set(anMetas(d).map(m=>m.id));return(Array.isArray(d.foco)?d.foco:enFoco().map(o=>o.id)).filter(i=>ids.has(i)).slice(0,MAXFOCO)};
const anIdea=m=>IDEAS[m.k]||(m.id==='extra-'+ANIO?IDEAS.extra:IDEAS[AREA_K[m.area]])||null;
const anPasos=d=>['bien','peso','rueda','palabra','metas','gente','extra','foco'].concat(...anFoco(d).map(i=>['m:'+i,'p:'+i]),['habitos','dejo','frena','final']);
const anParte=k=>['bien','peso','rueda','palabra'].includes(k)?0:['habitos','dejo','frena','final'].includes(k)?2:1;
const anSugerida=()=>new Date()<new Date(+ANIO,0,4)?ANIO+'-01-04':manana();
const anTA=(n,l,v,ph)=>`<label>${l}<textarea data-an="${n}" maxlength="600" placeholder="${esc(ph||'')}">${esc(v||'')}</textarea></label>`;
const anChip=(t,act,x,on)=>`<button type="button" data-ana="${act}" ${x||''} aria-pressed="${!!on}">${esc(t)}</button>`;
function anListaMetas(d,ks,gente){const list=(d.metas||[]).filter(m=>!objById(m.id)&&(m.area==='Vínculos')===gente&&m.id!=='extra-'+ANIO);const ya=objActivos().filter(o=>(o.area==='Vínculos')===gente);
 const usadas=new Set((d.metas||[]).map(m=>m.k));const libres=ks.filter(k=>!usadas.has(k)&&!ya.some(o=>nrm(o.texto)===nrm(IDEAS[k].t)));
 return (ya.length?`<div class="an-ya"><span class="note">Ya están en tu agenda</span><ul>${ya.map(o=>`<li>${esc(o.texto)}</li>`).join('')}</ul></div>`:'')+
  list.map(m=>`<div class="an-it"><input data-anm="${esc(m.id)}" data-f="texto" value="${esc(m.texto)}" maxlength="120" aria-label="Meta"><button type="button" class="x" data-ana="mDel" data-id="${esc(m.id)}" aria-label="Sacar ${esc(m.texto)}">✕</button>${gente?'':`<select data-anm="${esc(m.id)}" data-f="area" aria-label="Área de ${esc(m.texto)}"><option value="">Sin área</option>${AREAS.filter(a=>a!=='Vínculos').map(a=>`<option ${a===m.area?'selected':''}>${a}</option>`).join('')}</select>`}</div>`).join('')+
  (libres.length?`<div class="an-ideas"><span class="note">Ideas para arrancar. Tocá las que te sirvan, después las cambiás.</span><div class="seg chips">${libres.map(k=>anChip('+ '+IDEAS[k].t,'mIdea',`data-k="${k}"`)).join('')}</div></div>`:'')+
  `<div class="an-add"><input data-annew="${gente?'gente':'meta'}" maxlength="120" placeholder="Escribí la tuya" aria-label="Sumar una meta" enterkeyhint="done" autocomplete="off"><button type="button" class="sm" data-ana="mAdd" data-g="${gente?1:''}">Sumar</button></div>`}
const AN={
 bien:d=>['Mirar para atrás',anTA('bien','¿Qué salió bien en 2026?',d.bien,'Lo grande y lo chiquito')+anTA('aprendi','¿Qué aprendiste?',d.aprendi,'De vos, del trabajo, de tu gente')],
 peso:d=>['Hacer lugar',anTA('saco','¿Qué te sacó tiempo, plata o energía?',d.saco,'Lo primero que se te venga')+anTA('suelto','¿Qué querés dejar en 2026?',d.suelto,'Algo que no va con vos en 2027')],
 rueda:d=>['¿Cómo está cada parte hoy?',`<p class="note">1 es “quiero que cambie” y 5 es “así estoy bien”.</p>`+RUEDA.map(a=>{const v=+((d.rueda||{})[a])||0;return `<div class="an-ru"><span>${a}</span><div class="an-n" role="group" aria-label="${a}">${[1,2,3,4,5].map(n=>`<button type="button" data-ana="ru" data-a="${a}" data-n="${n}" aria-pressed="${v===n}">${n}</button>`).join('')}</div></div>`}).join('')],
 palabra:d=>{const v=d.palabra||S.perfil.palabra||'';return['Una palabra para tu año',`<label>¿Qué palabra querés tener cerca todo el año?<input data-an="palabra" id="anPal" maxlength="40" value="${esc(v)}" autocomplete="off" placeholder="La que te salga"></label><div class="seg chips">${PALABRAS.map(p=>anChip(p,'pal',`data-p="${p}"`,nrm(p)===nrm(v))).join('')}</div>`]},
 metas:d=>{const r=d.rueda||{},b=RUEDA.filter(a=>+r[a]>0&&+r[a]<=2);return['¿Qué querés lograr en 2027?',(b.length?`<p class="note">Marcaste que querés cambiar: <b>${esc(b.join(', '))}</b>.</p>`:'')+anListaMetas(d,IDEAS_M,false)]},
 gente:d=>['¿Y con tu gente?',`<p class="note">Familia, amigos, pareja: lo que quieras cuidar este año.</p>`+anListaMetas(d,IDEAS_V,true)],
 extra:d=>['Un ingreso extra',objById('extra-'+ANIO)?`<p class="note">Ya está en tus metas: “${esc(objById('extra-'+ANIO).texto)}”. Si querés cambiarlo, hacelo desde Metas.</p>`:`<p class="note">¿Qué lugar tiene este año la idea de sumar otro ingreso?</p><div class="an-op">${Object.entries(EXTRA).map(([k,x])=>`<button type="button" data-ana="extra" data-k="${k}" aria-pressed="${d.extra===k}"><b>${x[0]}</b><span>${x[1]}</span></button>`).join('')}</div>`],
 foco:d=>{const l=anMetas(d),f=anFoco(d);return['Elegí hasta tres',l.length?`<p class="note">Son las que vas a ver todos los días. Las demás te esperan en “Otros objetivos”.</p><div class="an-op">${l.map(m=>`<button type="button" data-ana="foco" data-id="${esc(m.id)}" aria-pressed="${f.includes(m.id)}"><b>${esc(m.texto)}</b>${m.area?`<span>${esc(m.area)}</span>`:''}</button>`).join('')}</div>`:'<p class="empty">Todavía no anotaste metas. Volvé una pantalla y sumá una.</p>']},
 habitos:d=>{const ya=S.habitos,l=(d.habitos||[]).filter(h=>!S.habitos.some(x=>x.id===h.id)),us=new Set(l.concat(ya.map(h=>({nombre:h.nombre}))).map(h=>nrm(h.nombre)));const lib=IDEAS_H.filter(h=>!us.has(nrm(h.n)));
  return['¿Qué hábito chiquito te acerca?',`<p class="note">Con uno o dos alcanza para empezar. Engancharlo a algo que ya hacés ayuda a acordarte.</p>`+(ya.length?`<div class="an-ya"><span class="note">Ya los tenés</span><ul>${ya.map(h=>`<li>${esc(h.nombre)}</li>`).join('')}</ul></div>`:'')+
   l.map(h=>{const id=esc(h.id);return `<div class="an-h"><div class="an-it"><input data-anh="${id}" data-f="nombre" value="${esc(h.nombre)}" maxlength="80" aria-label="Hábito"><button type="button" class="x" data-ana="hDel" data-id="${id}" aria-label="Sacar ${esc(h.nombre)}">✕</button></div><div class="row"><label>Después de<input data-anh="${id}" data-f="tras" value="${esc(h.tras)}" maxlength="60" placeholder="Ej: desayunar"></label><label>Veces por semana<select data-anh="${id}" data-f="meta">${[1,2,3,4,5,6,7].map(n=>`<option ${n===+h.meta?'selected':''}>${n}</option>`).join('')}</select></label></div><label>En un día difícil, alcanza con<input data-anh="${id}" data-f="mini" value="${esc(h.mini)}" maxlength="60" placeholder="La versión de 2 minutos"></label><label>En vez de (si reemplaza a otro hábito)<input data-anh="${id}" data-f="vez" value="${esc(h.vez)}" maxlength="60" placeholder="Ej: mirar el celular en la cama"></label></div>`}).join('')+
   (lib.length?`<div class="an-ideas"><span class="note">Ideas para arrancar</span><div class="seg chips">${lib.map(h=>anChip('+ '+h.n,'hIdea',`data-k="${esc(h.n)}"`)).join('')}</div></div>`:'')+`<div class="an-add"><input data-annew="hab" maxlength="80" placeholder="Escribí el tuyo" aria-label="Sumar un hábito" enterkeyhint="done" autocomplete="off"><button type="button" class="sm" data-ana="hAdd">Sumar</button></div>`]},
 dejo:d=>['¿Qué venís dejando para después?',`<p class="note">Sacalo de la cabeza: una cosa por renglón, sin ordenar. Después elegís de a una.</p>`+(d.dejo||[]).map(x=>`<div class="an-it"><input data-and="${esc(x.id)}" value="${esc(x.texto)}" maxlength="140" aria-label="Pendiente"><button type="button" class="x" data-ana="dDel" data-id="${esc(x.id)}" aria-label="Sacar ${esc(x.texto)}">✕</button></div>`).join('')+
  `<div class="an-add"><input data-annew="dejo" maxlength="140" placeholder="Ej: pedir el turno" aria-label="Sumar un pendiente" enterkeyhint="done" autocomplete="off"><button type="button" class="sm" data-ana="dAdd">Sumar</button></div>`],
 frena:d=>['¿Qué suele frenarte?',`<p class="note">Tocá todas las que te pasen.</p><div class="seg chips">${FRENOS.filter(f=>f[0]!=='importa').map(f=>anChip(f[1],'fr',`data-k="${f[0]}"`,(d.frena||[]).includes(f[0]))).join('')}</div>`+
  `<label>Cuando me trabe, voy a…<input data-an="siTraba" maxlength="140" value="${esc(d.siTraba||'')}" placeholder="Ej: hacer solo 2 minutos" autocomplete="off"></label>`],
 final:d=>{const c=anCambios(d),f=d.fuera||{};return['Así queda tu 2027',c.length?`<p class="note">Esto pasa a tu agenda. Destildá lo que no quieras. Lo que ya tenías guardado queda igual, salvo lo que ves acá.</p><ul class="list an-fin">${c.map(x=>`<li><input type="checkbox" class="chk" data-anf="${esc(x.k)}" ${f[x.k]?'':'checked'} aria-label="${esc(x.t+': '+x.v)}"><span class="grow"><small>${esc(x.t)}</small>${esc(x.v)}${x.n?`<em>${esc(x.n)}</em>`:''}</span></li>`).join('')}</ul>`:`<p class="note">${d.listo?'Todo lo que respondiste ya está en tu agenda.':'Todavía no hay nada para pasar. Podés volver y completar lo que quieras.'}</p>`]}
};
function anMeta(d,id){const m=anMetas(d).find(x=>x.id===id)||{},h={...(m.hitos||{}),...((d.hitos||{})[id]||{})},i=anIdea(m),pq=(d.pq||{})[id]??m.porque??'';
 const c=(n)=>`<label>Para ${TRIM[n][2]}, quiero…<input data-anhi="${esc(id)}" data-t="${TRIM[n][0]}" maxlength="140" value="${esc(h[TRIM[n][0]]||'')}" placeholder="${i?'Ej: '+esc(i.h[n].toLowerCase()):'Algo que puedas ver hecho'}" autocomplete="off"></label>`;
 const q=trimHoy();return[m.texto||'',`<label>¿Por qué te importa?<input data-anpq="${esc(id)}" maxlength="200" value="${esc(pq)}" placeholder="Lo que te va a hacer seguir cuando cueste" autocomplete="off"></label>${c(q)}`+
  (i?`<button type="button" class="ghost sm" data-ana="hiIdea" data-id="${esc(id)}" style="justify-self:start">Completar los trimestres con ideas</button>`:'')+(q<3?`<details class="agmas"${TRIM.some((t,n)=>n>q&&h[t[0]])?' open':''}><summary class="note">El resto del año (opcional)</summary><div style="display:grid;gap:12px;margin-top:10px">${TRIM.map((t,n)=>n>q?c(n):'').join('')}</div></details>`:'')]}
function anPrimero(d,id){const m=anMetas(d).find(x=>x.id===id)||{},p=(d.primero||{})[id]||{},i=anIdea(m),e=esc(id);
 return['El primer pasito',`<p class="note">Para “${esc(m.texto||'')}”. Que se pueda hacer en 10 minutos.</p><label>¿Qué es lo primero que harías?<input data-anp="${e}" data-f="texto" maxlength="140" value="${esc(p.texto||'')}" placeholder="${i?'Ej: '+esc(i.p.toLowerCase()):'Ej: abrir un documento y anotar tres ideas'}" autocomplete="off"></label>`+
  (i&&!p.texto?`<div class="seg chips">${anChip('+ '+i.p,'pIdea',`data-id="${e}"`)}</div>`:'')+
  `<div class="row"><label>¿Qué día?<input type="date" data-anp="${e}" data-f="fecha" value="${esc(p.fecha||anSugerida())}"></label><label>¿A qué hora? (opcional)<input type="time" data-anp="${e}" data-f="hora" value="${esc(p.hora||'')}"></label></div><label>¿Dónde?<input data-anp="${e}" data-f="donde" maxlength="60" value="${esc(p.donde||'')}" placeholder="Ej: en el escritorio" autocomplete="off"></label>`]}
// lo que cambiaría en la agenda, comparado con lo que hay guardado ahora
function anCambios(d){const out=[],f=anFoco(d),pal=(d.palabra||'').trim(),act=(S.perfil.palabra||'').trim();
 if(pal&&pal!==act)out.push({k:'pal',t:'Palabra del año',v:pal,n:act?'Ahora tenés “'+act+'”':'',run:()=>setPerfil({...S.perfil,palabra:pal})});
 anMetas(d).forEach(m=>{const en=f.includes(m.id),hi={};Object.entries((d.hitos||{})[m.id]||{}).forEach(([k,v])=>{v=String(v||'').trim();if(v!==((m.hitos||{})[k]||''))hi[k]=v});const pq=(d.pq||{})[m.id];
  if(!m.ya)out.push({k:'m:'+m.id,t:en?'Meta nueva, en foco':'Meta nueva',v:m.texto.trim(),n:Object.values(hi).filter(Boolean).length?'Con lo que querés por trimestre':'',run:()=>add('objetivos',{id:m.id,texto:m.texto.trim().slice(0,120),area:AREAS.includes(m.area)?m.area:'',porque:String(pq||'').trim().slice(0,200),foco:en&&enFoco().length<MAXFOCO,hecho:false,desde:todayS(),hitos:hi,...(m.limite?{limite:m.limite}:{})})});
  else{const o=objById(m.id);
   if(Array.isArray(d.foco)&&!!o.foco!==en)out.push({k:'f:'+m.id,t:en?'Pasa a estar en foco':'Sale del foco',v:m.texto,ord:en?1:0,run:()=>en&&enFoco().length>=MAXFOCO?null:patch('objetivos',m.id,{foco:en})});
   if(Object.keys(hi).length)out.push({k:'h:'+m.id,t:'Trimestres de tu meta',v:m.texto,n:Object.values(hi).filter(Boolean).join(' · '),run:()=>patch('objetivos',m.id,{hitos:{...(objById(m.id).hitos||{}),...hi}})});
   if(pq!==undefined&&String(pq).trim()!==(m.porque||''))out.push({k:'q:'+m.id,t:'Por qué te importa',v:String(pq).trim()||'(vacío)',n:m.texto,run:()=>patch('objetivos',m.id,{porque:String(pq).trim().slice(0,200)})})}
  const p=(d.primero||{})[m.id];if(p&&(p.texto||'').trim()){const fe=/^\d{4}-\d{2}-\d{2}$/.test(p.fecha||'')?p.fecha:anSugerida();out.push({k:'p:'+m.id,ord:3,t:'Primer pasito, el '+fechaCorta(fe)+(p.hora?' a las '+p.hora:''),v:p.texto.trim(),n:[(p.donde||'').trim(),m.texto].filter(Boolean).join(' · '),
   run:()=>add('tareas',{texto:p.texto.trim(),fecha:fe,hora:p.hora||'',donde:(p.donde||'').trim(),obj:objById(m.id)?m.id:'',hecha:false})})}});
 (d.habitos||[]).filter(h=>(h.nombre||'').trim()&&!S.habitos.some(x=>x.id===h.id)).forEach(h=>out.push({k:'a:'+h.id,ord:4,t:'Hábito, '+(+h.meta||3)+(+h.meta===1?' vez':' veces')+' por semana',v:h.nombre.trim(),n:habDet(h),run:()=>add('habitos',{id:h.id,nombre:h.nombre.trim().slice(0,80),meta:Math.min(7,Math.max(1,+h.meta||3)),obj:'',hechos:{},tras:(h.tras||'').trim(),mini:(h.mini||'').trim(),vez:(h.vez||'').trim()})}));
 (d.dejo||[]).filter(x=>(x.texto||'').trim()).forEach(x=>out.push({k:'d:'+x.id,ord:5,t:'A pendientes, sin día',v:x.texto.trim(),run:()=>add('tareas',{id:x.id,texto:x.texto.trim(),fecha:'',hecha:false,dejo:true})}));
 return out.map((x,i)=>({...x,i,ord:x.ord===undefined?0:x.ord})).sort((a,b)=>a.ord-b.ord||a.i-b.i)}
let anBusy=false;
async function anAplicar(){if(anBusy)return;anBusy=true;try{await anFlush();const d=anDoc(),f=d.fuera||{},c=anCambios(d),si=c.filter(x=>!f[x.k]);
 for(const x of si){await x.run();if(mode==='db')await new Promise(r=>setTimeout(r,15))}
 // lo destildado sigue en el borrador; lo que pasó sale de ahí para no volver a proponerlo
 const ok=k=>si.some(x=>x.k===k),sin=(o,pre)=>Object.fromEntries(Object.entries(o||{}).filter(([id])=>!ok(pre+id)&&!ok('m:'+id)));
 const metas=(d.metas||[]).filter(m=>!ok('m:'+m.id));
 anSet({metas,habitos:(d.habitos||[]).filter(h=>!ok('a:'+h.id)),dejo:(d.dejo||[]).filter(x=>!ok('d:'+x.id)),primero:Object.fromEntries(Object.entries(d.primero||{}).filter(([id])=>!ok('p:'+id))),
  hitos:sin(d.hitos,'h:'),pq:sin(d.pq,'q:'),palabra:ok('pal')?'':d.palabra||'',foco:metas.length?anFoco(d):null,fuera:Object.fromEntries(Object.entries(f).filter(([k])=>!ok(k))),listo:todayS(),paso:'final'});
 await anFlush();dlgClose(anDlg);location.hash='#hoy';toast(si.length?'Tu 2027 ya está en la agenda':'Guardado')}finally{anBusy=false}}
function anRender(foco){const d=anDoc(),ks=anPasos(d);if(!ks.includes(anK))anK=ks.includes(d.paso)?d.paso:anK.startsWith('p:')||anK.startsWith('m:')?'foco':ks[0];
 const i=ks.indexOf(anK),r=anK.startsWith('m:')?anMeta(d,anK.slice(2)):anK.startsWith('p:')?anPrimero(d,anK.slice(2)):AN[anK](d),pt=anParte(anK),fin=anK==='final',hay=fin&&anCambios(d).length;
 $('#anBox').innerHTML=`<header class="an-top"><div class="seg an-pt">${['Claridad','Orden','Acción'].map((t,n)=>`<button type="button" data-ana="parte" data-n="${n}" aria-pressed="${n===pt}">${t}</button>`).join('')}</div><button type="button" class="x" data-ana="cerrar" aria-label="Cerrar y seguir después">✕</button></header>
  <div class="prog" role="img" aria-label="Pantalla ${i+1} de ${ks.length}"><i style="width:${Math.round((i+1)/ks.length*100)}%"></i></div>
  <div class="an-cu"><h2 class="ht" id="anT" tabindex="-1">${esc(r[0])}</h2>${r[1]}</div>
  <footer class="an-pie"><p class="note" id="anMsg">Se guarda solo. Podés cerrar y seguir después.</p><div class="row">${i?'<button type="button" class="ghost" data-ana="ant">Volver</button>':''}${fin?(hay?'<button type="button" data-ana="aplicar">Pasar a mi agenda</button>':'<button type="button" data-ana="cerrar">Cerrar</button>'):'<button type="button" data-ana="sig">Seguir</button>'}</div></footer>`;
 const cu=anDlg.querySelector('.an-cu');if(foco==='paso'){cu.scrollTop=0;$('#anT').focus({preventScroll:true})}else if(foco){const el=anDlg.querySelector(foco);if(el)el.focus()}}
function anIr(k){anK=k;anSet({paso:k});anRender('paso')}
function anOpen(){if(mode==='db'&&!datosListos){toast(navigator.onLine===false?'Para abrir tus preguntas necesito conexión':'Estoy trayendo tus datos. Probá en un momento');return}
 const d=anDoc();anK=d.paso||'bien';dlgOpen(anDlg);anRender('paso')}
const anQ=(k,id,p)=>{const d=anDoc();anSet({[k]:(d[k]||[]).map(x=>x.id===id?{...x,...p}:x)})};
const anM=(k,id,p)=>{const d=anDoc();anSet({[k]:{...(d[k]||{}),[id]:p}})};
const anNuevo=n=>{const i=anDlg.querySelector(`[data-annew="${n}"]`),t=i?i.value.trim():'';if(!t&&i)i.focus();return t};
// si quedó algo escrito en “Sumar” sin tocar el botón, se suma igual al pasar de pantalla
function anSueltos(){['meta','gente','hab','dejo'].forEach(n=>{const i=anDlg.querySelector(`[data-annew="${n}"]`);if(i&&i.value.trim())anSumar(n,i.value.trim())})}
function anSumar(n,t){const d=anDoc();if(n==='meta'||n==='gente')anSet({metas:[...(d.metas||[]),{id:newId(),texto:t,area:n==='gente'?'Vínculos':''}]});
 else if(n==='hab')anSet({habitos:[...(d.habitos||[]),{id:newId(),nombre:t,tras:'',mini:'',vez:'',meta:3}]});
 else anSet({dejo:[...(d.dejo||[]),{id:newId(),texto:t}]})}
anDlg.addEventListener('click',ev=>{const b=ev.target.closest('[data-ana]');if(!b)return;const a=b.dataset.ana,id=b.dataset.id,d=anDoc(),ks=anPasos(d);
 if(a==='sig'||a==='ant'||a==='parte'){anSueltos();const kk=anPasos(anDoc());let j=kk.indexOf(anK)+(a==='sig'?1:-1);if(a==='parte')j=kk.findIndex(k=>anParte(k)===+b.dataset.n);anIr(kk[Math.min(kk.length-1,Math.max(0,j))])}
 else if(a==='cerrar'){anSueltos();dlgClose(anDlg)}
 else if(a==='aplicar')anAplicar();
 else if(a==='ru'){const n=+b.dataset.n;anSet({rueda:{...(d.rueda||{}),[b.dataset.a]:(d.rueda||{})[b.dataset.a]===n?0:n}});b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b&&b.getAttribute('aria-pressed')!=='true'))}
 else if(a==='pal'){anSet({palabra:b.dataset.p});anRender()}
 else if(a==='mIdea'){const x=IDEAS[b.dataset.k];anSueltos();anSet({metas:[...(anDoc().metas||[]),{id:newId(),texto:x.t,area:x.a,k:b.dataset.k}]});anRender()}
 else if(a==='mAdd'){const n=b.dataset.g?'gente':'meta',t=anNuevo(n);if(t){anSumar(n,t);anRender(`[data-annew="${n}"]`)}}
 else if(a==='mDel'){anSet({metas:(d.metas||[]).filter(m=>m.id!==id)});anRender()}
 else if(a==='extra'){const k=b.dataset.k,x=EXTRA[k],eid='extra-'+ANIO,otras=(d.metas||[]).filter(m=>m.id!==eid);anSet({extra:k,metas:x[2]?[...otras,{id:eid,texto:x[2],area:'Proyectos',k:'extra',limite:x[3]}]:otras});anRender()}
 else if(a==='foco'){const f=anFoco(d);if(f.includes(id))anSet({foco:f.filter(i=>i!==id)});else if(f.length>=MAXFOCO){toast('Ya elegiste tres. Tocá una para sacarla.');return}else anSet({foco:[...f,id]});anRender()}
 else if(a==='hiIdea'){const m=anMetas(d).find(x=>x.id===id),i=anIdea(m),h={...(m.hitos||{}),...((d.hitos||{})[id]||{})};const n={...((d.hitos||{})[id]||{})};TRIM.forEach(([k],q)=>{if(q>=trimHoy()&&!(h[k]||'').trim())n[k]=i.h[q]});anM('hitos',id,n);anRender()}
 else if(a==='pIdea'){const m=anMetas(d).find(x=>x.id===id);anM('primero',id,{...((d.primero||{})[id]||{}),texto:anIdea(m).p});anRender()}
 else if(a==='hAdd'||a==='dAdd'){const n=a==='hAdd'?'hab':'dejo',t=anNuevo(n);if(t){anSumar(n,t);anRender(`[data-annew="${n}"]`)}}
 else if(a==='hIdea'){const h=IDEAS_H.find(x=>x.n===b.dataset.k);anSueltos();anSet({habitos:[...(anDoc().habitos||[]),{id:newId(),nombre:h.n,tras:h.tras,mini:h.mini,meta:h.meta,vez:h.vez||''}]});anRender()}
 else if(a==='hDel'){anSet({habitos:(d.habitos||[]).filter(h=>h.id!==id)});anRender()}
 else if(a==='dDel'){anSet({dejo:(d.dejo||[]).filter(h=>h.id!==id)});anRender()}
 else if(a==='fr'){const f=d.frena||[],k=b.dataset.k;anSet({frena:f.includes(k)?f.filter(x=>x!==k):[...f,k]});b.setAttribute('aria-pressed',!f.includes(k))}});
anDlg.addEventListener('input',ev=>{const t=ev.target,D=t.dataset,d=anDoc();
 if(D.an)anSet({[D.an]:t.value});
 else if(D.anm)anQ('metas',D.anm,{[D.f]:t.value});
 else if(D.anh)anQ('habitos',D.anh,{[D.f]:D.f==='meta'?+t.value:t.value});
 else if(D.and)anQ('dejo',D.and,{texto:t.value});
 else if(D.anhi)anM('hitos',D.anhi,{...((d.hitos||{})[D.anhi]||{}),[D.t]:t.value});
 else if(D.anpq)anM('pq',D.anpq,t.value);
 else if(D.anp)anM('primero',D.anp,{...((d.primero||{})[D.anp]||{}),[D.f]:t.value});
 else if(D.anf)anSet({fuera:{...(d.fuera||{}),[D.anf]:!t.checked}})});
anDlg.addEventListener('keydown',ev=>{const n=ev.target.dataset&&ev.target.dataset.annew;if(n&&ev.key==='Enter'){ev.preventDefault();const t=ev.target.value.trim();if(t){anSumar(n,t);anRender(`[data-annew="${n}"]`)}}});
anDlg.addEventListener('close',()=>{anFlush();renderHoy();renderMetas()});
anDlg.addEventListener('cancel',anSueltos);
function anTxt(){const d=anDoc();if(!anBase()&&!anPend)return{b:'Empezar',t:'Unas preguntas cortas para ordenar tu año: qué querés, por dónde empezar y qué te frena. Se guarda solo y podés seguir otro día.'};
 const ks=anPasos(d),i=Math.max(0,ks.indexOf(d.paso)),c=anCambios(d).length;
 if(d.listo&&!c)return{listo:true,b:'Ver o cambiar mis respuestas',t:'Tu año ya está en la agenda. Podés volver a las preguntas cuando quieras.'};
 return{sigue:true,b:'Seguir donde quedé',t:'Vas por la pantalla '+(i+1)+' de '+ks.length+'.'}}
function renderAnio(){const el=$('#anCard');if(!el)return;const x=anTxt(),h=`<div class="vbh"><h2 class="ht">Diseñá tu ${ANIO}</h2><button type="button" class="${x.listo?'ghost sm':''}" data-act="anOpen">${x.b}</button></div><p class="note" style="color:var(--ink)">${x.t}</p>`;if(el._h!==h){el.innerHTML=h;el._h=h}}
// lo que querés para este trimestre, en cada objetivo
function hitoHoy(o){const t=TRIM[trimHoy()],v=((o.hitos||{})[t[0]]||'').trim();return v?{t:'Para '+t[2],v}:null}
function hitosForm(o){const h=o.hitos||{},x=hitoHoy(o);return `${x?`<p class="muted">${x.t}: <span style="color:var(--ink)">${esc(x.v)}</span></p>`:''}<details class="agmas"><summary class="note" style="cursor:pointer">${Object.values(h).some(Boolean)?'Ver mi año por trimestres':'Repartirlo en trimestres'}</summary><form data-form="oHitos" data-id="${esc(o.id)}">${TRIM.map(t=>`<label>${t[1]}<input name="${t[0]}" maxlength="140" value="${esc(h[t[0]]||'')}" autocomplete="off"></label>`).join('')}<button class="sm" style="justify-self:start">Guardar</button></form></details>`}
function habDet(h){return [h.tras?'Después de '+h.tras:'',h.vez?'En vez de '+h.vez:'',h.mini?'Mínimo: '+h.mini:''].filter(Boolean).join(' · ')}
const habFrio=h=>{const ks=Object.keys(h.hechos||{});if(!ks.length)return false;const l=new Date();l.setDate(l.getDate()-6);return !ks.some(k=>k>=ymd(l))};
function habForm(h){return `<details class="agmas"><summary class="note" style="cursor:pointer">${habDet(h)?'Cambiar':'Hacerlo más fácil de sostener'}</summary><form data-form="hAjuste" data-id="${esc(h.id)}"><label>Después de<input name="tras" maxlength="60" value="${esc(h.tras||'')}" placeholder="Algo que ya hacés, ej: desayunar" autocomplete="off"></label><label>En un día difícil, alcanza con<input name="mini" maxlength="60" value="${esc(h.mini||'')}" placeholder="La versión de 2 minutos" autocomplete="off"></label><label>En vez de<input name="vez" maxlength="60" value="${esc(h.vez||'')}" placeholder="El hábito que querés dejar (opcional)" autocomplete="off"></label><button class="sm" style="justify-self:start">Guardar</button></form></details>`}
document.addEventListener('submit',ev=>{const f=ev.target,k=f.dataset.form;if(k!=='oHitos'&&k!=='hAjuste')return;ev.preventDefault();ev.stopImmediatePropagation();const v=n=>f.elements[n].value.trim();
 if(k==='oHitos'){const o=objById(f.dataset.id);if(o)patch('objetivos',o.id,{hitos:Object.fromEntries(TRIM.map(t=>[t[0],v(t[0])]))})}
 else patch('habitos',f.dataset.id,{tras:v('tras'),mini:v('mini'),vez:v('vez')});toast('Guardado')},true);

/* ---------- todos los días: preguntas y hábitos para completar en Hoy ----------
   “¿Qué comiste?” guarda en Comida y “¿Cuánto gastaste?” en Plata. El resto son tus hábitos de siempre (colección habitos):
   si el nombre es una pregunta, se contesta con un renglón y la respuesta queda en resp:{'AAAA-MM-DD':texto}.
   Un día sin gastos se guarda en la colección dias: {id:'AAAA-MM-DD', sinGasto:true}. */
let di={};
const sinGasto=f=>S.dias.some(x=>x.id===f&&x.sinGasto);
const gastosDe=f=>plataMias().filter(x=>x.fecha===f&&x.tipo==='gasto');
const esPreg=h=>/\?\s*$/.test(h.nombre||'');
function gastosTxt(t){t=String(t||'').trim();if(!t)return null;
 const uno=x=>{x=x.trim();return parseLinea(/^\$?\s?[\d.,]+\s?(k|mil)?$/i.test(x)?x+' Gasto':x)};
 const ps=t.split(/;|\n|,\s+/).filter(x=>x.trim()).map(uno);if(ps.length>1&&ps.every(Boolean))return ps;const u=uno(t);return u?[u]:null}
// días de los últimos 31 sin nada anotado, del más nuevo al más viejo. Arranca en tu primer registro o donde elegiste empezar.
function diasVacios(){const hoy=todayS(),l=plataMias();if(!l.length)return[];const con=new Set(l.map(x=>x.fecha)),pri=l.reduce((a,x)=>x.fecha&&x.fecha<a?x.fecha:a,hoy),des=plataCfg().alDia||'',out=[];
 for(let i=1;i<=31;i++){const d=new Date();d.setDate(d.getDate()-i);const f=ymd(d);if(f<pri||f<des)break;if(!con.has(f)&&!sinGasto(f))out.push(f)}return out}
const diB=(t,a,x,c)=>`<button type="button" class="${c||'sm'}" data-di="${a}" ${x||''}>${t}</button>`;
const diM=ok=>`<span class="dqm${ok?' ok':''}" aria-hidden="true">${ok?'✓':''}</span>`;
function gastoCampo(f,ph){return `<div class="an-add"><input data-dii="g:${f}" value="${esc(di['g:'+f]||'')}" maxlength="200" placeholder="${ph||'Ej: 4500 café'}" aria-label="Cuánto gastaste el ${esc(diaLargo(f))}" autocomplete="off" enterkeyhint="done">${diB('Anotar','g',`data-f="${f}"`)}</div>`}
function diarioHTML(){const t=todayS(),com=S.comida.filter(c=>c.fecha===t).sort((a,b)=>MOMS.indexOf(a.momento)-MOMS.indexOf(b.momento)),g=gastosDe(t),sg=!g.length&&sinGasto(t),mom=di.mom||momentoAhora();
 let h=`<li class="dq">${diM(com.length)}<div class="grow"><b>¿Qué comiste?</b>${com.length?`<small>${esc(com.map(c=>c.momento+': '+c.que).join(' · '))}</small>`:''}`+
  (!com.length||di.otraC?`<div class="an-add dqc"><select data-dii="mom" aria-label="Momento">${MOMS.map(m=>`<option ${m===mom?'selected':''}>${m}</option>`).join('')}</select><input data-dii="com" value="${esc(di.com||'')}" maxlength="200" placeholder="Ej: tarta y ensalada" aria-label="Qué comiste" autocomplete="off" enterkeyhint="done">${diB('Anotar','com')}</div>`:'')+
  `</div>${com.length&&!di.otraC?diB('+ Otra','otraC','','ghost sm'):''}</li>`;
 const vac=diasVacios(),ver=di.todos?vac:vac.slice(0,8);
 h+=`<li class="dq">${diM(g.length||sg)}<div class="grow"><b>¿Cuánto gastaste?</b>${g.length?`<small>${esc(diTotal(g))}</small>`:sg?'<small>Hoy no gastaste</small>':''}`+
  ((!g.length&&!sg)||di.otraG?gastoCampo(t,'Ej: 4500 café, 12000 súper'):'')+(!g.length&&!sg?diB('Hoy no gasté','cero',`data-f="${t}"`,'ghost sm'):'')+
  (vac.length?(di.atras?`<div class="dqp"><p class="note">Completá los que te acuerdes, aunque sea aproximado. Los demás los podés dejar.</p>${ver.map(f=>`<div class="dqd"><b>${esc(cap1(fechaCorta(f)))}</b>${gastoCampo(f,'Ej: 8000 súper')}${diB('No gasté','cero',`data-f="${f}"`,'ghost sm')}</div>`).join('')}<div class="row pa-b">${vac.length>ver.length?diB('Ver '+(vac.length-ver.length)+' más','todos','','ghost sm'):''}${diB('Empezar desde hoy','desde','','ghost sm')}${diB('Cerrar','atras','','ghost sm')}</div></div>`:
   `<button type="button" class="tlink dql" data-di="atras">Completar días anteriores (${vac.length})</button>`):'')+
  `</div>${di.atras?'':(g.length&&!di.otraG)?diB('+ Otro','otraG','','ghost sm'):sg?diB('Cambiar','nocero',`data-f="${t}"`,'ghost sm'):''}</li>`;
 const dias=semDias();
 h+=S.habitos.slice().sort((a,b)=>(a.creado||0)-(b.creado||0)).map(x=>{const on=!!(x.hechos&&x.hechos[t]),n=habCuenta(x,dias),id=esc(x.id),tag=`<span class="tag${n>=+x.meta?' o':''}" title="Esta semana">${n}/${esc(x.meta)}</span>`,
   ay=!on&&habFrio(x)?`<small>Para retomarlo${x.mini?', alcanza con '+esc(x.mini):', hacé la versión más corta'}</small>`:habDet(x)?`<small>${esc(habDet(x))}</small>`:'';
  if(esPreg(x)){const r=(x.resp||{})[t]||'',ed=!on||di.edit===x.id;return `<li class="dq">${diM(on)}<div class="grow"><b>${esc(x.nombre)}</b>${on&&!ed?`<small>${esc(r||'Hecho')}</small>`:ay}${ed?`<div class="an-add"><input data-dii="h:${id}" value="${esc(di['h:'+x.id]??r)}" maxlength="300" placeholder="Escribí tu respuesta" aria-label="${esc(x.nombre)}" autocomplete="off" enterkeyhint="done">${diB('Anotar','resp',`data-id="${id}"`)}</div>`:''}</div>${on&&!ed?diB('Cambiar','edit',`data-id="${id}"`,'ghost sm'):''}</li>`}
  return `<li class="${on?'done':''}"><input type="checkbox" class="chk" data-act="hTog" data-id="${id}" data-d="${t}" ${on?'checked':''} aria-label="Hecho hoy: ${esc(x.nombre)}"><span class="grow">${esc(x.nombre)}${ay}</span>${tag}</li>`}).join('');
 return h}
function diTotal(g){const p=g.filter(x=>!esUSD(x)).reduce((a,x)=>a+(+x.monto||0),0),u=g.filter(esUSD).reduce((a,x)=>a+(+x.monto||0),0);return [p?money(p):'',u?usd(u):''].filter(Boolean).join(' y ')+(g.length>1?' en '+g.length+' gastos':g[0].desc?' · '+g[0].desc:'')}
function renderDiario(fuerza){const box=$('#hoyHabBox');if(!box)return;
 const a=document.activeElement;if(!fuerza&&a&&box.contains(a)&&a.matches('input:not(.chk),select'))return;
 const h=diarioHTML(),l=$('#hoyHab');if(l._h!==h){l.innerHTML=h;l._h=h}
 const t=todayS(),hechos=S.habitos.filter(x=>x.hechos&&x.hechos[t]).length+(S.comida.some(c=>c.fecha===t)?1:0)+(gastosDe(t).length||sinGasto(t)?1:0);$('#hoyDiaN').textContent=hechos+' de '+(S.habitos.length+2)}
async function diGasto(f,t){const l=gastosTxt(t);if(!l){toast('Poné un monto, por ejemplo: 4500 café');return false}
 for(const x of l)await add('plata',{tipo:x.tipo,monto:x.monto,desc:x.desc.slice(0,120),cat:guessCat(x.desc,x.tipo),fecha:f});
 if(sinGasto(f)&&l.some(x=>x.tipo==='gasto'))await del('dias',f);toast(l.length>1?l.length+' anotados':(l[0].tipo==='ingreso'?'Ingreso guardado: ':'Gasto guardado: ')+money(l[0].monto));return true}
async function diClic(a,b){const f=b.dataset.f,id=b.dataset.id,caja=b.closest('#pCalDia'),pasado=f&&f!==todayS();const listo=sig=>{if(document.activeElement)document.activeElement.blur();setTimeout(()=>{if(caja)renderPlataCal(true);else{renderDiario(true);if(sig){const n=$('#hoyHab .dqd input');if(n)n.focus()}}},30)};
 if(a==='com'){const q=(di.com||'').trim();if(!q){$('#hoyHab [data-dii=com]').focus();return}const m=MOMS.includes(di.mom)?di.mom:momentoAhora();di.com='';di.mom='';di.otraC=false;await add('comida',{fecha:todayS(),momento:m,que:q,nota:''});toast('Comida anotada');listo()}
 else if(a==='g'){const k='g:'+f,t=(di[k]||'').trim();if(!t){const i=(caja||$('#hoyHab')).querySelector(`[data-dii="${k}"]`);if(i)i.focus();return}if(await diGasto(f,t)){delete di[k];if(!pasado)di.otraG=false;listo(pasado&&!caja)}}
 else if(a==='cero'){delete di['g:'+f];if(!sinGasto(f))await add('dias',{id:f,sinGasto:true});listo(false)}
 else if(a==='nocero'){await del('dias',f);listo()}
 else if(a==='resp'){const h=S.habitos.find(x=>x.id===id),k='h:'+id,v=String(di[k]??((h&&h.resp||{})[todayS()]||'')).trim();if(!h)return;if(!v){$('#hoyHab [data-dii="'+k+'"]').focus();return}
  const t=todayS(),lim=new Date();lim.setDate(lim.getDate()-400);const ls=ymd(lim),r={...(h.resp||{}),[t]:v.slice(0,300)};Object.keys(r).forEach(q=>{if(q<ls)delete r[q]});delete di[k];di.edit='';await patch('habitos',id,{resp:r,hechos:{...(h.hechos||{}),[t]:true}});toast('Anotado');listo()}
 else if(a==='desde'){di.atras=false;await setPlata({alDia:todayS()});toast('Listo, desde hoy');listo()}
 else{if(a==='otraC')di.otraC=true;else if(a==='otraG')di.otraG=true;else if(a==='atras'){di.atras=!di.atras;di.todos=false}else if(a==='todos')di.todos=true;else if(a==='edit')di.edit=id;
  renderDiario(true);const i=a==='otraC'?'[data-dii=com]':a==='otraG'?`[data-dii="g:${todayS()}"]`:a==='edit'?`[data-dii="h:${id}"]`:'';if(i){const e=$('#hoyHab '+i);if(e)e.focus()}}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-di]');if(b)diClic(b.dataset.di,b)});
document.addEventListener('input',ev=>{const k=ev.target.dataset&&ev.target.dataset.dii;if(k)di[k]=ev.target.value});
document.addEventListener('keydown',ev=>{const k=ev.target.dataset&&ev.target.dataset.dii;if(!k||k==='mom'||ev.key!=='Enter')return;ev.preventDefault();const b=ev.target.parentNode.querySelector('button[data-di]');if(b)b.click()});
document.addEventListener('submit',async ev=>{const f=ev.target;if(f.dataset.form!=='diaria')return;ev.preventDefault();ev.stopImmediatePropagation();const n=f.elements.nombre.value.trim();if(!n)return;f.reset();
 await add('habitos',{nombre:n.slice(0,80),meta:7,obj:'',hechos:{}});toast('Sumado a todos los días')},true);

/* ---------- color de fondo ----------
   Se guarda en el perfil (fondo) para que sea igual en todos tus dispositivos, y una copia en el navegador para que no parpadee al abrir. */
const FONDOS=[['papel','Verde calmo','#dfe5d2'],['color','Un color por sección','linear-gradient(120deg,#f1b7cb 25%,#d3c4f0 25% 50%,#f6c193 50% 75%,#bccaf2 75%)'],['blanco','Blanco','#ffffff'],['crema','Crema','#f0e8d8'],['rosa','Rosa','#f7dbe4'],['lavanda','Lavanda','#e3daf3'],['celeste','Celeste','#d9e2f4'],['oscuro','Oscuro','#1b1a19']];
const fondoOk=k=>k==='salvia'?'papel':FONDOS.some(f=>f[0]===k)?k:'papel';
function fondoPoner(k){k=fondoOk(k);document.documentElement.dataset.fondo=k;try{localStorage.setItem('agenda-fondo',k)}catch(e){}}
function renderFondo(){if(mode==='local'||datosListos||S.perfil.fondo)fondoPoner(S.perfil.fondo);const box=$('#fondos');if(!box)return;const a=document.documentElement.dataset.fondo||'papel';
 const h=FONDOS.map(([k,n,c])=>`<button type="button" data-fondo-k="${k}" aria-pressed="${k===a}"><i style="background:${c}"></i>${n}</button>`).join('');if(box._h!==h){box.innerHTML=h;box._h=h}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-fondo-k]');if(!b)return;if(mode==='db'&&!datosListos){toast('Estoy trayendo tus datos. Probá en un momento');return}
 setPerfil({...S.perfil,fondo:fondoOk(b.dataset.fondoK)})});

/* ---------- qué se ve ----------
   La agenda arranca con pocas cosas. Lo demás no se borró: cada bloque con data-mas="x" aparece cuando S.perfil.ver.x está prendido (clase ver-x). */
const VER=[['comida','Comida','La sección con el plan de la semana, las compras y el registro'],['meses','Meses','La sección con el balance, la foto y el boceto de cada mes'],['foco','Mi palabra y mis objetivos en foco','Arriba de todo en Hoy, con las estrellas de cada tarea'],['plata','Este mes en plata','En Hoy: ingresos, gastos y saldo'],['resumen','Resumen del día','En Hoy: comidas, topes y cómo van tus metas'],['marcas','Más en Marcas','Contadores, un botón por marca y la vista de tabla'],['vision','Vision board','En Metas, con tus fotos y frases'],['dibujos','Títulos pintados y dibujos','Los que decoran cada sección'],['contenido','Calendario de contenido','La última sección, para planear lo que grabás y publicás. Lo que tiene día también se ve en Agenda, Journal y Hoy',1]];
// los que terminan en 1 vienen prendidos: se guarda false al apagarlos, y la clase ver-x<nombre> los esconde
const verSi=k=>{const H=document.documentElement.classList;return VER.some(x=>x[0]===k&&x[3])?!H.contains('ver-x'+k):H.contains('ver-'+k)};
function renderVer(){const v=S.perfil.ver||{},R=document.documentElement.classList;if(mode==='local'||datosListos){const l=VER.map(([k,,,si])=>[si?'x'+k:k,si?v[k]===false:!!v[k]]);l.forEach(([k,on])=>R.toggle('ver-'+k,on));guarda('agenda-ver',l.filter(x=>x[1]).map(x=>x[0]).join(' '))}
 const b=$('#verl'),h=VER.map(([k,n,d])=>`<label class="lbl"><input type="checkbox" class="chk" data-ver="${k}" ${verSi(k)?'checked':''}><span>${n}<small>${d}</small></span></label>`).join('');if(b&&b._h!==h){b.innerHTML=h;b._h=h}}
document.addEventListener('change',ev=>{const k=ev.target.dataset&&ev.target.dataset.ver;if(!k)return;if(mode==='db'&&!datosListos){ev.target.checked=!ev.target.checked;toast('Estoy trayendo tus datos. Probá en un momento');return}
 const v={...(S.perfil.ver||{})};const si=VER.some(x=>x[0]===k&&x[3]);if(ev.target.checked===si)delete v[k];else v[k]=!si;$('#verl')._h='';setPerfil({...S.perfil,ver:v})});
/* mes chiquito: en Hoy lleva al día; en el journal marca la semana */
function mesito(y,m,o){const t=todayS(),idx=agIdx(),a=monday(new Date(y,m,1)),z=new Date(y,m+1,0);let f='';
 for(const x=new Date(a);x<=z;x.setDate(x.getDate()+7)){const s=ymd(x);f+=`<div class="ms${o&&o.sem===s?' esta':''}">${[...Array(7)].map((_,i)=>{const q=new Date(x);q.setDate(x.getDate()+i);const k=ymd(q),v=idx[k],n=v?v.e.length+v.t.concat(v.p).filter(u=>!u.hecha).length+ctFalta(v.c):0,fu=q.getMonth()!==m;return fu&&!(o&&o.sem)?'<span></span>':`<button type="button" class="md${fu?' fu':''}${k===t?' hoy':''}${n?' con':''}" data-act="agDiaIr" data-d="${k}" aria-label="${esc(diaLargo(k))}${n?', '+n+(n===1?' cosa':' cosas'):''}">${q.getDate()}</button>`}).join('')}</div>`}
 return `<div class="mesito"><div class="ms mh" aria-hidden="true">${['L','M','M','J','V','S','D'].map(x=>`<span>${x}</span>`).join('')}</div>${f}</div>`}

/* ---------- calendario de contenido ----------
   Lo que quiero grabar: una fila por posteo en 'contenido', de la idea a publicado.
   {titulo, fecha:'' o AAAA-MM-DD, estado:'idea'|'grabado'|'publicado', formato, tema, cara, gancho, grabar, cuando, caption, visual, tiktok}.
   Los textos se guardan solos mientras se escriben. Con día, también se ve en Agenda, Journal y Hoy: es el mismo posteo, no una copia. */
const CT_ST=[['idea','Por grabar'],['grabado','Grabado'],['publicado','Publicado']];
const CT_FO=['Reel','Carrusel','Historia','Foto','Video largo'],CT_CA=['Sin cara','Solo manos','Voz en off','Aparecés sin hablar','Hablás a cámara'];
const CT_COL=['#7a8888','#9e503e','#b37f57','#959367','#6d5a86','#c19a3e','#4f7a78'];
let ctMes='',ctFil='',ctTem='',ctSel='',ctPara='',ctTodo=false,ctId=null,ctSucio={},ctT=null,ctDrag=null;
const ctSt=o=>CT_ST.some(x=>x[0]===o.estado)?o.estado:'idea',ctNom=k=>CT_ST.find(x=>x[0]===k)[1];
const ctPorF=(a,b)=>(a.fecha||'9999').localeCompare(b.fecha||'9999')||(a.creado||0)-(b.creado||0);
/* un posteo visto desde Agenda, Journal y Hoy: al tocarlo se abre. Va al final del día. Si la sección está apagada, no se ve.
   En Hoy van solo los de hoy: los que pasaron quedan en su día y en "Quedaron de antes", y no se juntan ahí */
const ctVe=()=>(S.perfil.ver||{}).contenido!==false,ctFalta=l=>l.filter(o=>ctSt(o)!=='publicado').length;
const ctHoy=()=>{const t=todayS();return ctVe()?S.contenido.filter(o=>o.fecha===t).sort(ctPorF):[]};
const ctVista=o=>{const e=ctSt(o),n=o.titulo||'Sin título';return `<li class="mp cv${e==='publicado'?' done':''}"><i aria-hidden="true">${ic('contenido')}</i><button type="button" class="grow tlink" data-ctv="${esc(o.id)}" title="${esc(n)}" aria-label="Abrir el posteo: ${esc(n)}, ${ctNom(e).toLowerCase()}"><span>${esc(n)}</span><small>${e==='idea'?'Posteo':ctNom(e)}</small></button></li>`};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-ctv]');if(b){ev.stopImmediatePropagation();ctAbre(b.dataset.ctv)}});
/* un color por tema, en el orden en que aparecieron */
function ctTemas(){const m=new Map();[...S.contenido].sort((a,b)=>(a.creado||0)-(b.creado||0)).forEach(o=>{const t=(o.tema||'').trim();if(t&&!m.has(t))m.set(t,CT_COL[m.size%CT_COL.length])});return m}
async function ctSuma(titulo,fecha){const o={titulo:titulo.trim().slice(0,160),fecha:fecha||'',estado:'idea'};await add('contenido',o);return o.id}
function ctFila(o,T){const e=ctSt(o),d=[o.fecha?fechaCorta(o.fecha):'',o.formato,o.cara].filter(Boolean).map(esc).join(' · ');
 return `<li><button type="button" class="ctr e-${e}" draggable="true" data-ct="${esc(o.id)}" style="--c:${T.get((o.tema||'').trim())||'var(--line2)'}"><span><b>${esc(o.titulo||'Sin título')}</b>${d?`<small>${d}</small>`:''}${o.cuando&&e==='idea'?`<small>${esc(corto(o.cuando,70))}</small>`:''}</span>${e==='idea'?'':`<em>${ctNom(e)}</em>`}</button></li>`}
function ctMesHTML(l,T){const [y,m]=ctMes.split('-').map(Number),t=todayS(),z=new Date(y,m,0),por={};l.forEach(o=>{if(o.fecha)(por[o.fecha]=por[o.fecha]||[]).push(o)});let h='';
 for(const x=monday(new Date(y,m-1,1));x<=z;){for(let i=0;i<7;i++){const k=ymd(x),v=por[k]||[],otro=x.getMonth()!==m-1;
  h+=`<div class="ctd${otro?' otro':''}${k===t?' hoy':''}${k===ctSel?' sel':''}" data-ctd="${k}"><button type="button" class="ctn" data-ctdia="${k}" aria-label="${esc(diaLargo(k))}${v.length?', '+v.length+(v.length===1?' posteo':' posteos'):', planear algo'}">${x.getDate()}</button>${v.map(o=>`<button type="button" class="ctc e-${ctSt(o)}" draggable="true" data-ct="${esc(o.id)}" style="--c:${T.get((o.tema||'').trim())||'var(--line2)'}"><b>${esc(o.titulo||'Sin título')}</b><small>${[ctSt(o)==='idea'?'':ctNom(ctSt(o)),o.formato].filter(Boolean).map(esc).join(' · ')}</small></button>`).join('')}</div>`;x.setDate(x.getDate()+1)}}
 return `<div class="cth" aria-hidden="true">${DCORTO.map(q=>`<span>${q}</span>`).join('')}</div><div class="ctm">${h}</div>`}
const ctPon=(s,h)=>{const e=$(s);if(e._h!==h){e.innerHTML=h;e._h=h}};
function renderContenido(){ctLlena();if(vista!=='contenido')return;if(!ctMes)ctMes=todayS().slice(0,7);const t=todayS(),T=ctTemas(),n=k=>S.contenido.filter(o=>(!ctTem||(o.tema||'').trim()===ctTem)&&(!k||ctSt(o)===k)).length;
 if(ctTem&&!T.has(ctTem))ctTem='';
 const l=S.contenido.filter(o=>(!ctFil||ctSt(o)===ctFil)&&(!ctTem||(o.tema||'').trim()===ctTem)).sort(ctPorF);
 ctPon('#ctFil',[['','Todo'],...CT_ST].map(([k,a])=>`<button type="button" data-ctf="${k}" aria-pressed="${ctFil===k}">${a} <i>${n(k)}</i></button>`).join(''));
 $('#ctTem').hidden=T.size<2;ctPon('#ctTem',[...T].map(([k,c])=>`<button type="button" data-ctt="${esc(k)}" aria-pressed="${ctTem===k}" style="--c:${c}">${esc(k)}</button>`).join(''));
 const [y,m]=ctMes.split('-').map(Number);$('#ctMes').textContent=cap1(MESES[m-1])+' '+y;ctPon('#ctCal',ctMesHTML(l,T));
 $('#ctPara').hidden=!ctPara;if(ctPara)$('#ctParaT').textContent='Para el '+diaLargo(ctPara).toLowerCase();
 const s=ctSel?l.filter(o=>o.fecha===ctSel):[];$('#ctDia').hidden=!ctSel;ctPon('#ctDia',ctSel?`<div class="sh"><h2>${esc(diaLargo(ctSel))}</h2><button type="button" class="ghost sm" data-ctmas="${ctSel}">+ Planear algo</button></div>${s.length?`<ul class="ctl">${s.map(o=>ctFila(o,T)).join('')}</ul>`:'<p class="note">Todavía no hay nada para este día.</p>'}`:'');
 const pe=l.filter(o=>ctSt(o)!=='publicado'),vi=pe.filter(o=>o.fecha>=t&&o.fecha),an=pe.filter(o=>o.fecha&&o.fecha<t),id=pe.filter(o=>!o.fecha),pu=l.filter(o=>ctSt(o)==='publicado').reverse(),ve=ctTodo?vi:vi.slice(0,5);
 const g=(a,q,x)=>`<section class="sec"><div class="sh"><h2>${a}</h2>${x||''}</div>${q}</section>`,ul=q=>`<ul class="ctl">${q.map(o=>ctFila(o,T)).join('')}</ul>`;let h='';
 if(!S.contenido.length)h=g('Ideas sin día','<p class="note">Anotá arriba lo primero que quieras grabar. Después lo tocás para ponerle día, qué grabar y el caption.</p>');
 else{if(vi.length)h+=g('Lo que viene',ul(ve)+(vi.length>5?`<button type="button" class="ghost sm" data-cttodo>${ctTodo?'Ver menos':'Ver los '+vi.length}</button>`:''));
  if(!ctFil||ctFil==='idea'||id.length)h+=g('Ideas sin día',id.length?ul(id):'<p class="note">Lo que anotes sin día queda acá.</p>');
  if(an.length)h+=g('Quedaron de antes','<p class="note">Si ya salió, marcalo como publicado. Si no, cambiale el día.</p>'+ul(an));
  if(pu.length)h+=ctFil==='publicado'?g('Publicado',ul(pu)):`<details class="agmas"${$('#ctLis details[open]')?' open':''}><summary>Publicado (${pu.length})</summary>${ul(pu)}</details>`;
  if(!h)h='<p class="note">No hay nada acá.</p>'}
 ctPon('#ctLis',h)}
/* ventana de un posteo */
const ctDlg=$('#ctDlg'),ctF=$('#ctForm'),CT_TX=['titulo','gancho','grabar','cuando','caption','visual','tiktok','tema'];
const ctAlto=e=>{if(e.tagName!=='TEXTAREA')return;e.style.height='auto';if(e.scrollHeight)e.style.height=e.scrollHeight+2+'px'};
const ctOps=(s,l,v,n)=>{const h=`<option value="">${n}</option>`+(v&&!l.includes(v)?[...l,v]:l).map(x=>`<option>${esc(x)}</option>`).join('');if(s._h!==h){s.innerHTML=h;s._h=h}s.value=v};
/* lo que llega de otro aparato se ve, menos en el renglón que se está escribiendo */
function ctLlena(todo){if(!ctId)return;const o=S.contenido.find(x=>x.id===ctId);if(!o){ctId=null;ctSucio={};dlgClose(ctDlg);return}
 const E=ctF.elements,e=ctSt({...o,...ctSucio});CT_TX.concat('fecha').forEach(k=>{const v=String(o[k]||'');if(!(k in ctSucio)&&(todo||document.activeElement!==E[k])&&E[k].value!==v){E[k].value=v;ctAlto(E[k])}});
 if(!('formato' in ctSucio))ctOps(E.formato,CT_FO,o.formato||'','Sin elegir');if(!('cara' in ctSucio))ctOps(E.cara,CT_CA,o.cara||'','Sin elegir');
 $$('#ctEst button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cte===e));$('#ctCop').hidden=!E.caption.value.trim();
 const d=$('#ctTemas'),h=[...ctTemas().keys()].map(k=>`<option value="${esc(k)}"></option>`).join('');if(d._h!==h){d.innerHTML=h;d._h=h}}
function ctYa(){clearTimeout(ctT);const p=ctSucio;ctSucio={};if('titulo' in p&&!p.titulo.trim())delete p.titulo;if(ctId&&Object.keys(p).length)patch('contenido',ctId,p)}
function ctAbre(id){if(!S.contenido.some(o=>o.id===id))return;ctYa();ctId=id;ctF.reset();if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();dlgOpen(ctDlg);ctLlena(true);[...ctF.elements].forEach(ctAlto);ctDlg.scrollTop=0;$('#ctCop').textContent='Copiar caption'}
function ctCierra(){ctYa();ctId=null;dlgClose(ctDlg)}
ctF.addEventListener('input',ev=>{const e=ev.target,k=e.name;if(!k)return;ctSucio[k]=e.value;ctAlto(e);if(k==='caption')$('#ctCop').hidden=!e.value.trim();clearTimeout(ctT);ctT=setTimeout(ctYa,700)});
ctF.addEventListener('change',ctYa);
ctF.addEventListener('submit',ev=>{ev.preventDefault();ev.stopPropagation();ctCierra()});
ctDlg.addEventListener('close',()=>{if(ctId){ctYa();ctId=null}});
window.addEventListener('pagehide',ctYa);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')ctYa()});
async function ctCopia(){const b=$('#ctCop'),t=ctF.elements.caption.value;let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){const c=ctF.elements.caption;c.focus();c.select();try{ok=document.execCommand('copy')}catch(_){}}
 b.textContent=ok?'Copiado':'Mantené apretado el texto para copiarlo';clearTimeout(ctCopia.t);ctCopia.t=setTimeout(()=>b.textContent='Copiar caption',2500)}
const ctPlanea=k=>{ctPara=k;renderContenido();const i=$('#ctNueva').elements.titulo;i.focus();i.scrollIntoView({block:'center'})};
$('#ctNueva').addEventListener('submit',async ev=>{ev.preventDefault();ev.stopPropagation();const i=ev.target.elements.titulo,t=i.value.trim();if(!t)return;const f=ctPara;i.value='';ctPara='';if(ctFil&&ctFil!=='idea')ctFil='';ctTem='';if(f)ctMes=f.slice(0,7);await ctSuma(t,f);renderContenido();toast(f?'Anotada para el '+fechaCorta(f):'Idea anotada')});

$('#v-contenido').addEventListener('click',ev=>{const q=s=>ev.target.closest(s);let b;
 if(b=q('[data-ctf]')){ctFil=b.dataset.ctf;renderContenido()}
 else if(b=q('[data-ctt]')){ctTem=ctTem===b.dataset.ctt?'':b.dataset.ctt;renderContenido()}
 else if(b=q('[data-ctm]')){const n=+b.dataset.ctm,[y,m]=ctMes.split('-').map(Number);ctMes=n?ymd(new Date(y,m-1+n,1)).slice(0,7):todayS().slice(0,7);ctSel='';renderContenido()}
 else if(q('[data-cttodo]')){ctTodo=!ctTodo;renderContenido()}
 else if(q('#ctParaX')){ctPara='';renderContenido()}
 else if(b=q('[data-ctmas]'))ctPlanea(b.dataset.ctmas);
 else if((b=q('[data-ctd]'))&&esCel()){ctSel=ctSel===b.dataset.ctd?'':b.dataset.ctd;renderContenido()}
 else if(b=q('[data-ct]'))ctAbre(b.dataset.ct);
 else if(b=q('[data-ctd]'))ctPlanea(b.dataset.ctd)});
ctDlg.addEventListener('click',async ev=>{const q=s=>ev.target.closest(s);let b;
 if(ev.target===ctDlg||q('[data-ctx]'))ctCierra();
 else if(b=q('[data-cte]')){const e=b.dataset.cte;if(ctId){ctSucio.estado=e;ctYa();ctLlena();toast(e==='publicado'?'Publicado. ¡Bien ahí!':e==='grabado'?'Quedó como grabado':'Vuelve a por grabar')}}
 else if(q('#ctCop'))ctCopia();
 else if(q('#ctBorra')){const id=ctId,o=S.contenido.find(x=>x.id===id);if(o&&await preguntar('¿Borro “'+corto(o.titulo||'Sin título',50)+'” con todo lo que tiene escrito?')){ctSucio={};ctId=null;dlgClose(ctDlg);del('contenido',id);toast('Borrado')}}});
/* en la compu, arrastrar un posteo a otro día */
document.addEventListener('dragstart',ev=>{const c=ev.target.closest&&ev.target.closest('#v-contenido [data-ct]');if(!c)return;ctDrag=c.dataset.ct;ev.dataTransfer.effectAllowed='move';ev.dataTransfer.setData('text/plain',c.querySelector('b').textContent)});
document.addEventListener('dragover',ev=>{const c=ctDrag&&ev.target.closest&&ev.target.closest('.ctd');$$('.ctd.sobre').forEach(x=>x!==c&&x.classList.remove('sobre'));if(c){ev.preventDefault();c.classList.add('sobre')}});
document.addEventListener('drop',ev=>{const c=ctDrag&&ev.target.closest&&ev.target.closest('.ctd');if(!c)return;ev.preventDefault();const o=S.contenido.find(x=>x.id===ctDrag),f=c.dataset.ctd;ctDrag=null;c.classList.remove('sobre');if(o&&o.fecha!==f){patch('contenido',o.id,{fecha:f});toast('Pasado al '+fechaCorta(f))}});
document.addEventListener('dragend',()=>{ctDrag=null;$$('.ctd.sobre').forEach(x=>x.classList.remove('sobre'))});

/* ---------- acciones ---------- */
const EMAIL=/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/;
document.addEventListener('submit',async ev=>{const f=ev.target;const k=f.dataset.form;if(!k)return;ev.preventDefault();const fd=new FormData(f);fd.delete('foto');const v=Object.fromEntries(fd);
 if(k==='tarea'||k==='tareaHoy'){if(!v.texto.trim())return;await add('tareas',{texto:v.texto.trim(),fecha:k==='tareaHoy'?todayS():(v.fecha||''),hecha:false});f.reset();toast('Tarea anotada')}
 else if(k==='item'){const texto=(v.texto||'').trim();if(!texto)return;const dia=v.fecha||'',hora=v.hora||'';
  if(aTipo==='tarea'){if(hora&&!dia){toast('Elegí el día para esa hora');return}
   const o={texto,hecha:false,fecha:dia};if(hora){o.hora=hora;if(!v.insistir)o.insistir=false}
   const av=avisosOk()?avisoTarea(o.fecha,v.avisoHora):null;if(av!==null){if(av<=Date.now()){toast('Esa hora ya pasó: elegí otra o sacá el aviso');return}o.aviso=av}
   await add('tareas',o);
   ['texto','hora','avisoHora'].forEach(n=>f.elements[n].value='');f.elements.insistir.checked=true;const at=avTexto('tareas',o);if(o.aviso&&!at)avisoGuardado();else toast((dia?'Tarea anotada':'Tarea anotada en pendientes')+(at?'.'+at:''));renderAgenda()}
  else{if(!dia){toast('Elegí un día para el evento');return}
   const inv=(v.invitados||'').split(/[,;\s]+/).map(x=>x.trim()).filter(Boolean);const bad=inv.filter(x=>!EMAIL.test(x));
   if(bad.length){toast('Revisá este mail: '+bad[0]);return}
   if(hora&&v.hasta&&v.hasta<=hora){toast('La hora de fin tiene que ser después del inicio');return}
   const av=avisosOk()?avisoEvento(dia,hora,v.avisoAntes):null;if(av!==null&&av<=Date.now()){toast('El momento del aviso ya pasó: elegí otro o sacá el aviso');return}
   const id=newId();const eo={id,titulo:texto,fecha:dia,desde:hora,hasta:hora?v.hasta||'':'',lugar:(v.lugar||'').trim(),invitados:inv,notas:(v.notas||'').trim(),enviado:false};if(av!==null)eo.aviso=av;if(hora&&!v.insistir)eo.insistir=false;await add('eventos',eo);
   aRec=id;['texto','hora','hasta','lugar','invitados','notas','avisoAntes'].forEach(n=>f.elements[n].value='');f.elements.insistir.checked=true;renderAgenda();const at=avTexto('eventos',eo);if(av!==null&&!pushSub)avisoGuardado();else toast(at?'Evento guardado.'+at:calApi()?'Evento guardado. Tocá “Pasar a Calendar” para agendarlo.':'Evento guardado. Pasalo a Calendar para agendarlo.')}}
 else if(k==='vbFrase'){const t=(v.t||'').trim().slice(0,90);if(!t)return;const l=vbList();await vbSet([...l,{id:newId(),tipo:'frase',t,bg:l.length%VBC.length}]);f.reset();f.hidden=true;toast('Frase sumada')}
 else if(k==='dia'||k==='prio'){const inp=f.elements.texto;const texto=(inp.value||'').trim();if(!texto)return;inp.value='';
  const o=k==='dia'?{texto,hecha:false,fecha:f.dataset.d}:{texto,hecha:false,fecha:'',semana:f.dataset.w};await add('tareas',o)}
 else if(k==='rapida'){const texto=(v.texto||'').trim();if(!texto)return;let fecha='';
  if(qD==='hoy')fecha=todayS();else if(qD==='manana'){const d=new Date();d.setDate(d.getDate()+1);fecha=ymd(d)}
  const o={texto,hecha:false,fecha};const av=avisosOk()?avisoTarea(fecha,v.avisoHora):null;
  if(av!==null){if(av<=Date.now()){toast('Esa hora ya pasó: elegí otra o sacá el aviso');return}o.aviso=av}
  if(v.obj&&objById(v.obj))o.obj=v.obj;
  await add('tareas',o);qClose();if(o.aviso)avisoGuardado();else toast(fecha===todayS()?'Anotado para hoy':fecha?'Anotado para mañana':'Anotado en pendientes')}
 else if(k==='editar'){await tGuardar(v)}
 else if(k==='palabra'){await setPerfil({...S.perfil,palabra:(v.palabra||'').trim().slice(0,40)});toast('Guardado')}
 else if(k==='objetivo'){const texto=(v.texto||'').trim();if(!texto)return;const foco=enFoco().length<MAXFOCO;
  const on={texto:texto.slice(0,120),area:AREAS.includes(v.area)?v.area:'',porque:(v.porque||'').trim().slice(0,200),foco,hecho:false,desde:todayS()};
  const mt=parseFloat(String(v.meta||'').replace(',','.'));if(mt>0){on.meta=mt;on.unidad=['USD','$'].includes(v.unidad)?v.unidad:'';on.fuente=FUENTES[v.fuente]?v.fuente:'manual';if(/^\d{4}-\d{2}-\d{2}$/.test(v.limite||''))on.limite=v.limite}
  if((v.cuando||'').trim())on.cuando=v.cuando.trim().slice(0,120);
  await add('objetivos',on);
  f.reset();toast(foco?'Objetivo sumado y en foco':'Objetivo sumado. Ya tenés tres en foco: este quedó en “Otros”.')}
 else if(k==='habito'){const nombre=(v.nombre||'').trim();if(!nombre)return;const meta=Math.min(7,Math.max(1,parseInt(v.meta,10)||7));
  await add('habitos',{nombre:nombre.slice(0,80),meta,obj:objById(v.obj)?v.obj:'',hechos:{},tras:(v.tras||'').trim(),mini:(v.mini||'').trim(),vez:(v.vez||'').trim()});f.reset();toast('Hábito sumado')}
 else if(k==='comida'){const id=newId();const file=f.elements.foto&&f.elements.foto.files&&f.elements.foto.files[0];
  const co={id,fecha:v.fecha||todayS(),momento:v.momento,que:v.que.trim(),nota:(v.nota||'').trim()};if(v.casera)co.casera=true;if(SENTIR.includes(cSentir))co.sentir=cSentir;
  await add('comida',co);f.elements.que.value='';f.elements.nota.value='';f.elements.casera.checked=false;cSentir='';if(f.elements.foto)f.elements.foto.value='';
  if(file)await fileToFoto(file,'comida-'+id);else toast('Anotado')}
 else if(k==='plata'){const monto=Math.abs(parseFloat(v.monto));if(!(monto>0)){toast('Poné un monto');return}
  const o={tipo:pTipo,monto,desc:v.desc.trim(),cat:pTipo==='ahorro'?'Ahorro':v.cat,fecha:v.fecha||todayS()};
  const bi=BILL[v.billetera]?v.billetera:'pesos';if(bi!=='pesos')o.billetera=bi;
  const nc=parseInt(v.cuotas,10);if(pTipo==='gasto'&&bi==='pesos'&&nc>1)o.cuotas=Math.min(48,nc);
  if(pTipo==='ahorro'&&objById(v.obj))o.obj=v.obj;
  if(pTipo==='gasto'&&bi==='pesos'&&v.compartir){o.autor=uid||'yo';
   if(mode==='db'){const con=[...new Set((v.con||'').split(/[,;\s]+/).map(x=>x.trim().toLowerCase()).filter(Boolean))];const bad=con.filter(x=>!EMAIL.test(x));
    if(bad.length){toast('Revisá este mail: '+bad[0]);return}if(!con.length){toast('Poné el mail de con quién lo compartís');return}if(con.length>20){toast('Máximo 20 personas');return}
    o.lectores=con.filter(x=>x!==email);o.autorNombre=nombre()||'';if(String(con)!==String(S.perfil.compartirCon||[]))setPerfil({...S.perfil,compartirCon:con})}
   await add('compartido',o)}else await add('plata',o);
  f.elements.monto.value='';f.elements.desc.value='';f.elements.compartir.checked=false;f.elements.cuotas.value='1';$('#pConL').style.display='none';
  toast(pTipo==='ahorro'?'Ahorro guardado':pTipo==='gasto'?(o.cuotas?'Gasto guardado en '+o.cuotas+' cuotas':'Gasto guardado'):'Ingreso guardado')}
 else if(k==='perfil'){const url=(v.panelUrl||'').trim();if(url&&!/^https:\/\//i.test(url)){toast('El link tiene que empezar con https://');return}
  await setPerfil({...S.perfil,nombre:v.nombre.trim(),panelNombre:v.panelNombre.trim(),panelUrl:url});toast('Guardado')}});
document.addEventListener('click',async ev=>{const b=ev.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='tToggle'){const h=b.checked;patch('tareas',b.dataset.id,{hecha:h,hechaEl:h?todayS():''})}
 else if(a==='del'){if(b.dataset.c==='objetivos'&&!await preguntar('¿Borro este objetivo? Las tareas unidas a él quedan en tu agenda.'))return;
  if(b.dataset.c==='habitos'&&!await preguntar('¿Borro este hábito y todo lo que marcaste?'))return;
  if(b.dataset.c==='eventos'){const e=S.eventos.find(x=>x.id===b.dataset.id);if(e&&e.calId&&!await preguntar('Lo borro de tu agenda. En Google Calendar sigue estando: si hace falta cancelarlo, hacelo desde Calendar. ¿Lo borro?'))return}del(b.dataset.c,b.dataset.id);if(b.dataset.c==='comida')delFoto('comida-'+b.dataset.id,true)}
 else if(a==='foto'){fotoKey=b.dataset.k;fIn.click()}
 else if(a==='fotoDel'){delFoto(b.dataset.k)}
 else if(a==='calSend'){calSend(b.dataset.id)}
 else if(a==='calCon'){calConnect()}
 else if(a==='logout'){if(await preguntar(db&&db.pending()?'Hay cambios que todavía no se subieron y se van a perder. ¿Salir igual?':'¿Salir de tu cuenta en este dispositivo?','Salir')){calTokClear();try{localStorage.removeItem('agenda-cache-'+uid);localStorage.removeItem('agenda-outbox-'+uid);if(db&&db.olvida)db.olvida()}catch(e){}(pushSub?avOff(true):Promise.resolve()).finally(()=>sb.auth.signOut().then(r=>{if(r&&r.error&&sesionVieja())location.reload()}))}}
 else if(a==='gcal'){const e=S.eventos.find(x=>x.id===b.dataset.id);if(e&&!e.enviado)patch('eventos',e.id,{enviado:true})}
 else if(a==='agDia'){agDia(b.dataset.d)}
 else if(a==='agHoy'){agHoy()}
 else if(a==='agNav'){agNav(+b.dataset.n)}
 else if(a==='vbFoto'){vbFoto()}
 else if(a==='vbFrase'){const f=$('#vbForm');f.hidden=!f.hidden;if(!f.hidden)f.elements.t.focus()}
 else if(a==='vbDel'){vbDel(b.dataset.id)}
 else if(a==='pPrev'){pM.setMonth(pM.getMonth()-1);renderPlata()}
 else if(a==='pNext'){pM.setMonth(pM.getMonth()+1);renderPlata()}
 else if(a==='cDay'){$('#cFecha').value=b.dataset.d;cSem='';renderComida()}
 else if(a==='mSel'){if(skDirty)skSave(true);mSel=b.dataset.k;renderMeses()}
 else if(a==='anOpen'){anOpen()}
 else if(a==='qOpen'){qOpen();if(vista==='contenido')qKind('idea')}
 else if(a==='tEdit'){tEdit(b.dataset.id)}
 else if(a==='tClose'){dlgClose(tDlg)}
 else if(a==='tBorrar'){if(tId){del('tareas',tId);dlgClose(tDlg);toast('Tarea borrada')}}
 else if(a==='tFoco'){tFocoToggle(b.dataset.id)}
 else if(a==='hTog'){habToggle(b.dataset.id,b.dataset.d)}
 else if(a==='oTarea'){qOpen(b.dataset.id)}
 else if(a==='oFoco'){const o=objById(b.dataset.id);if(!o)return;if(!o.foco&&enFoco().length>=MAXFOCO){toast('Ya hay tres en foco. Sacá uno primero.');return}patch('objetivos',o.id,{foco:!o.foco})}
 else if(a==='oHecho'){const o=objById(b.dataset.id);if(o){patch('objetivos',o.id,{hecho:true,foco:false,hechoEl:todayS()});toast('¡Bien ahí! Lo pasé a logrados.')}}
 else if(a==='oReabrir'){const o=objById(b.dataset.id);if(o)patch('objetivos',o.id,{hecho:false,hechoEl:''})}
 else if(a==='pasarAtr'){pasarAtrasadas()}
 else if(a==='irCierre'){agSetV('semana');agCur=todayS();agBuild();location.hash='#agenda';
  setTimeout(()=>{const el=$(`#agBody [data-rev-box="${ymd(monday(new Date()))}"]`);if(el){const p=el.closest('details');if(p)p.open=true;if(el.scrollIntoView)el.scrollIntoView({behavior:'smooth',block:'center'})}},60)}
 else if(a==='qClose'){qClose()}
 else if(a==='avOn'){avOn()}
 else if(a==='avOff'){avOff()}
 else if(a==='avTest'){avTest()}
 else if(a==='lock'){opened=false;$('#cover').classList.remove('hide')}});
document.addEventListener('keydown',ev=>{const b=ev.target.closest&&ev.target.closest('[data-act=cDay]');if(b&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();b.click()}});
$('#aTipo').addEventListener('click',ev=>{const b=ev.target.closest('button');if(b){aTipo=b.dataset.t;renderAgenda()}});
$('#aFecha').addEventListener('input',e=>{e.target.dataset.tocada='1'});
$('#aTexto').addEventListener('focus',()=>$('#aForm').classList.add('open'));
document.querySelector('[data-form=plata]').elements.compartir.addEventListener('change',()=>renderPlata());
$('#pTipo').addEventListener('click',ev=>{const b=ev.target.closest('button');if(b){pTipo=b.dataset.t;renderPlata()}});
document.querySelector('[data-form=plata]').elements.billetera.addEventListener('change',()=>renderPlata());
$('#cFecha').addEventListener('change',()=>{cSem='';renderComida()});
$$('[data-bal]').forEach(el=>el.addEventListener('input',()=>{const st={...(S.meses[mSel]||{})};st[el.dataset.bal]=el.value;$('#mSaved').textContent='Guardando…';setMes(mSel,st)}));
$('#mHecho').addEventListener('change',e=>{const st={...(S.meses[mSel]||{})};st.hecho=e.target.checked;setMes(mSel,st);if(e.target.checked)toast('¡Bien ahí!')});

/* ---------- boceto ---------- */
const sk=$('#sk'),ctx=sk.getContext('2d');
let skKey=null,skSrc=null,skDirty=false,skVar='#1f1c1c',skW=4,skErase=false,skPen=false,drawing=null,skT=null;
const cssv=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim()||'#24211f';
const skDims=()=>({w:sk.clientWidth,h:sk.clientHeight});
function skFill(){const {w,h}=skDims();ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h)}
function skImg(src){const im=new Image();im.onload=()=>{if(skDirty)return;skFill();const {w,h}=skDims();ctx.drawImage(im,0,0,w,h)};im.src=src}
function skSize(){const w=sk.clientWidth;if(!w)return;const h=Math.round(w*0.62),r=Math.min(2,window.devicePixelRatio||1);
 if(sk.width===Math.round(w*r)&&sk.height===Math.round(h*r))return;
 let keep=null;if(skDirty&&sk.width){keep=document.createElement('canvas');keep.width=sk.width;keep.height=sk.height;keep.getContext('2d').drawImage(sk,0,0)}
 sk.style.height=h+'px';sk.width=Math.round(w*r);sk.height=Math.round(h*r);ctx.setTransform(r,0,0,r,0,0);skFill();
 if(keep)ctx.drawImage(keep,0,0,w,h);else if(skSrc)skImg(skSrc)}
const skRO=new ResizeObserver(skSize);skRO.observe(sk);
function skLoad(){const src=(S.meses[mSel]||{}).boceto||null;
 if(skKey!==mSel){skKey=mSel;skDirty=false;skSrc=src;if(sk.clientWidth){skFill();if(src)skImg(src)}}
 else if(!skDirty&&src!==skSrc){skSrc=src;if(sk.clientWidth){skFill();if(src)skImg(src)}}}
function skSave(now){clearTimeout(skT);$('#skMsg').textContent='Guardando…';const k=skKey;
 const go=()=>{const {w,h}=skDims();if(!w)return;const sc=Math.min(1,1000/w),o=document.createElement('canvas');o.width=Math.round(w*sc);o.height=Math.round(h*sc);
  const oc=o.getContext('2d');oc.fillStyle='#fff';oc.fillRect(0,0,o.width,o.height);oc.drawImage(sk,0,0,o.width,o.height);
  let q=.85,u=o.toDataURL('image/jpeg',q);while(u.length>200000&&q>.35){q-=.15;u=o.toDataURL('image/jpeg',q)}
  if(u.length>230000){$('#skMsg').textContent='El boceto quedó muy pesado para guardarlo';return}
  skSrc=u;skDirty=false;setMes(k,{...(S.meses[k]||{}),boceto:u});$('#skMsg').textContent='Guardado'};
 if(now)go();else skT=setTimeout(go,1200)}
const pt=e=>{const r=sk.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
const sw=e=>{const pr=e.pointerType==='pen'?(e.pressure||.5):.5;return skErase?skW*5:skW*(.35+pr*1.3)};
function skDot(p,e){ctx.fillStyle=skErase?'#fff':skVar;ctx.beginPath();ctx.arc(p.x,p.y,sw(e)/2,0,7);ctx.fill()}
function skLine(a,b,e){ctx.strokeStyle=skErase?'#fff':skVar;ctx.lineWidth=sw(e);ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
sk.addEventListener('pointerdown',e=>{if(skPen&&e.pointerType!=='pen')return;e.preventDefault();clearTimeout(skT);skDirty=true;try{sk.setPointerCapture(e.pointerId)}catch(_){}const p=pt(e);drawing={...p,id:e.pointerId};skDot(p,e)});
sk.addEventListener('pointermove',e=>{if(!drawing||e.pointerId!==drawing.id)return;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];for(const ev of (evs.length?evs:[e])){const p=pt(ev);skLine(drawing,p,ev);drawing.x=p.x;drawing.y=p.y}});
const skEnd=e=>{if(!drawing||e.pointerId!==drawing.id)return;drawing=null;skSave()};
sk.addEventListener('pointerup',skEnd);sk.addEventListener('pointercancel',skEnd);
$('#skTools').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.sk;
 if(t==='col'){skVar=b.dataset.v;skErase=false;$$('[data-sk=col]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('[data-sk=erase]').setAttribute('aria-pressed','false')}
 else if(t==='w'){skW=+b.dataset.v;$$('[data-sk=w]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
 else if(t==='erase'){skErase=!skErase;b.setAttribute('aria-pressed',skErase)}
 else if(t==='pen'){skPen=!skPen;b.setAttribute('aria-pressed',skPen);toast(skPen?'Ahora solo dibuja el lápiz':'Ahora también dibujan los dedos')}
 else if(t==='clear'){skFill();skDirty=true;skSave(true)}});

$('#cFecha').value=todayS();$('#pFecha').value=todayS();
decorar();route();renderAll();avArranca();boot();
}

