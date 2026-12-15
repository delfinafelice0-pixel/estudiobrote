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
const CATS_G=['Comida','Casa','Transporte','Materiales','Salidas','Salud','Ropa','Regalos','Otros'];
const CATS_I=['Sueldo','Ventas','Trabajos extra','Otros'];

/* ---------- datos ---------- */
const S={tareas:[],eventos:[],comida:[],plata:[],meses:{},semanas:{},perfil:{},compartido:[]};
const COLLS=['tareas','eventos','comida','plata','meses','semanas'];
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
 if(mode==='db'){clearTimeout(semTimers[k]);semTimers[k]=setTimeout(async()=>{try{await cref('semanas').doc(k).set(obj);$('#aSaved').textContent='Guardado.'}catch(e){fail(e)}},700)}
 else{lsave();$('#aSaved').textContent='Guardado.'}}
async function setPerfil(o){S.perfil=o;if(mode==='db'){try{await base.set(o)}catch(e){fail(e)}}else lsave();renderAll()}
function fail(e){toast(e&&(e.code==='quota_exceeded'||e.code==='resource-exhausted')?'Se llenó el espacio: borrá algunos registros viejos.':'No se pudo guardar. Probá de nuevo.')}
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2600)}

function subscribe(){
 let pending=COLLS.length+3;const timer=setTimeout(()=>{if(pending>0)banner('Todavía no pude traer tus datos. Si recién abriste, esperá un momento.')},10000);
 const done=snap=>{if(!snap.metadata.fromCache&&pending>0){pending--;if(!pending){clearTimeout(timer);banner('')}}};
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
 if(v)return `<button type="button" data-act="foto" data-k="${esc(k)}" aria-label="Cambiar la foto" style="padding:0;background:#fff;border-radius:6px;min-height:56px;width:56px;flex:none;overflow:hidden;box-shadow:0 1px 0 #d7cbb6;transform:rotate(3deg)"><img src="${v}" alt="" style="width:56px;height:56px;object-fit:cover;display:block"></button>`;
 if(v===undefined)return '';
 return `<button type="button" class="x" data-act="foto" data-k="${esc(k)}" style="border:1.5px dashed var(--ink);border-radius:10px;color:var(--ink);flex:none">+ foto</button>`}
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
fIn.addEventListener('change',async()=>{const f=fIn.files&&fIn.files[0];const k=fotoKey;fIn.value='';if(f&&k)await fileToFoto(f,k)});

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
 if(codeMail){$('#loginMsg').textContent='Te mandé un código a '+codeMail+'. Escribilo acá.';show('#mailF',false);show('#codeF',true,'grid')}
 else{$('#loginMsg').textContent='Entrá con tu mail'+(CFG.google?' o con Google':'')+'. Lo que anotes queda guardado solo para vos.';show('#mailF',true,'grid');show('#codeF',false)}}
async function sendCode(m){m=(m||'').trim().toLowerCase();if(!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(m)){toast('Revisá el mail');return}
 const b=$('#mailF button');b.disabled=true;
 try{const {error}=await sb.auth.signInWithOtp({email:m,options:{shouldCreateUser:true}});
  if(error){toast(/rate|seconds|limit/i.test(error.message||'')?'Esperá un minuto y pedí el código de nuevo.':'No pude mandar el código. Probá de nuevo.');return}
  codeMail=m;loginUI();setTimeout(()=>{const i=$('#codeF input');if(i)i.focus()},50)}
 catch(e){toast('Sin conexión: no pude mandar el código.')}finally{b.disabled=false}}
async function checkCode(c){c=(c||'').replace(/\s/g,'');if(!c)return;const b=$('#codeF button');b.disabled=true;
 try{const {error}=await sb.auth.verifyOtp({email:codeMail,token:c,type:'email'});
  if(error)toast('Ese código no anda o se venció. Pedí uno nuevo.');else{codeMail='';$('#codeF input').value=''}}
 catch(e){toast('Sin conexión: no pude revisar el código.')}finally{b.disabled=false}}
async function signInGoogle(){try{const {error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:appUrl(),queryParams:{prompt:'select_account'}}});if(error)toast('No pude abrir el ingreso con Google.')}catch(e){toast('No pude abrir el ingreso con Google.')}}
function storeErr(e,first){toast(first?'No pude traer tus datos. Revisá la conexión.':(e&&/quota|exceed|too large|413/i.test((e.message||'')+(e.code||''))?'Se llenó el espacio: borrá algunos registros viejos.':'No se pudo guardar un cambio. Probá de nuevo.'))}
function onSession(ev,s){authReady=true;session=s||null;
 if(s&&s.user){const u=s.user;
  let pend=null;try{pend=JSON.parse(localStorage.getItem('agenda-cal-pend')||'null')}catch(e){}
  if(pend&&ev==='SIGNED_IN'){localStorage.removeItem('agenda-cal-pend');
   if(pend.u!==u.id){toast('Elegiste otra cuenta de Google. Entrá de nuevo con la tuya.');sb.auth.signOut();return}
   if(s.provider_token){uid=u.id;calTokSet(s.provider_token);calResume=pend.ev||'';if(!calResume)toast('Listo, Google Calendar conectado.')}}
  if(mode!=='db'){uid=u.id;email=(u.email||'').toLowerCase();const md=u.user_metadata||{};meName=(md.full_name||md.name||'').split(' ')[0];
   mode='db';db=AgendaStore(sb,uid,storeErr);base=db.collection('usuarios').doc(uid);subscribe();vapidLoad();pushCheck(true);
   if(pend&&ev==='SIGNED_IN')open('db')}
  if(calResume){const id=calResume;let n=0;const tryIt=()=>{if(S.eventos.some(x=>x.id===id)){calResume='';calSend(id)}else if(++n<20)setTimeout(tryIt,500);else calResume=''};setTimeout(tryIt,300)}}
 else if(mode==='db'){location.reload();return}
 loginUI();renderAll()}
function boot(){
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
 if(!supaOk()){loginUI();renderAll();return}
 sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
 const slow=setTimeout(()=>{if(!authReady)$('#loginMsg').textContent='Está tardando en abrir. Revisá tu conexión.'},10000);
 sb.auth.onAuthStateChange((ev,s)=>{clearTimeout(slow);setTimeout(()=>onSession(ev,s),0)});
 loginUI();renderAll();
}
function open(m){if(m==='local'&&mode!=='db'){mode='local';Object.assign(S,lload());floadLocal();banner('Modo prueba: lo que anotes queda solo en este navegador.')}
 opened=true;$('#cover').classList.add('hide');route();renderAll()}
$('#enter').addEventListener('click',()=>{if(session&&session.user)open('db')});
$('#gIn').addEventListener('click',()=>{if(sb)signInGoogle()});
$('#mailF').addEventListener('submit',e=>{e.preventDefault();if(sb)sendCode(e.target.elements.mail.value)});
$('#codeF').addEventListener('submit',e=>{e.preventDefault();if(sb)checkCode(e.target.elements.code.value)});
$('#otroMail').addEventListener('click',()=>{codeMail='';loginUI()});
$('#demo').addEventListener('click',()=>open('local'));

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
function avisoTag(x){if(!x.aviso||x.hecha||!(+x.aviso>Date.now()))return'';const d=new Date(+x.aviso);
 const dia=ymd(d)===todayS()?'':d.getDate()+'/'+(d.getMonth()+1)+' ';return `<span class="tag av" title="Te aviso ${esc(dia)}a las ${hhmm(+x.aviso)}">aviso ${esc(dia)}${hhmm(+x.aviso)}</span>`}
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
  try{await pushGuardar(s)}catch(e){toast(/agenda_push|relation|schema cache|404/i.test((e&&e.message)||'')?'Falta preparar los avisos en Supabase (mirá la guía).':'No pude guardar este dispositivo. Probá de nuevo.');return}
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
 if(!vapidKey)txt=vapidChecked?'Los avisos todavía no están conectados: falta preparar la parte de Supabase (está en la guía).':'Revisando…';
 else if(!pushApi())txt=isIOS&&!standalone()?'En el iPhone y el iPad los avisos funcionan cuando abrís la agenda desde su ícono en la pantalla de inicio. Abrila desde ahí y activalos.':'Este navegador no puede recibir avisos.';
 else if(!pushChecked)txt='Revisando…';
 else if(pushSub&&Notification.permission==='granted'){txt='Los avisos están activos en este dispositivo. Te llegan aunque la app esté cerrada.';test=true;off=true}
 else if(Notification.permission==='denied')txt='Los avisos están bloqueados para esta app. Se activan desde la configuración del dispositivo, en Notificaciones.';
 else{txt='Cuando le ponés un aviso a una tarea o un evento, te llega una notificación a la hora, aunque la app esté cerrada.'+(isIOS&&!standalone()?' En el iPhone y el iPad, activalos desde la app instalada en la pantalla de inicio.':'');on=!(isIOS&&!standalone())}
 $('#avTxt').textContent=txt;$('#avOn').hidden=!on;$('#avOn').disabled=pushBusy;$('#avOn').textContent=pushBusy?'Activando…':'Activar avisos';$('#avTest').hidden=!test;$('#avOff').hidden=!off}

/* ---------- carga rápida ---------- */
let qD='hoy';
const qDlg=$('#qDlg');
function qOpen(){if(!qDlg)return;const f=qDlg.querySelector('form');f.reset();qD='hoy';qSeg();
 if(!qDlg.open){try{qDlg.showModal()}catch(e){qDlg.setAttribute('open','')}}
 $('#qTexto').focus()}
function qSeg(){$$('#qDia button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===qD))}
$('#qDia').addEventListener('click',ev=>{const b=ev.target.closest('button');if(b){qD=b.dataset.d;qSeg()}});
function qClose(){if(typeof qDlg.close==='function')qDlg.close();else qDlg.removeAttribute('open')}
qDlg.addEventListener('click',ev=>{if(ev.target===qDlg)qClose()});

/* ---------- navegación ---------- */
const VIEWS=['hoy','agenda','comida','plata','meses','ajustes'];
function route(){let h=location.hash.slice(1);if(h==='tareas'||h==='eventos')h='agenda';const v=VIEWS.includes(h)?h:'hoy';
 VIEWS.forEach(x=>$('#v-'+x).classList.toggle('on',x===v));
 $$('#nav a').forEach(a=>{if(a.getAttribute('href')==='#'+v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 window.scrollTo(0,0)}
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
 if(!confirm(inv.length?'Agendo “'+e.titulo+'” en tu Google Calendar y Calendar le manda la invitación a: '+inv.join(', ')+'. ¿Sigo?':'Agendo “'+e.titulo+'” en tu Google Calendar. ¿Sigo?'))return;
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
function tareaLi(t){return `<li class="${t.hecha?'done':''}"><input type="checkbox" class="chk" data-act="tToggle" data-id="${esc(t.id)}" ${t.hecha?'checked':''} aria-label="Marcar hecha"><span class="grow">${esc(t.texto)}</span>${t.fecha?`<span class="tag">${esc(fechaCorta(t.fecha))}</span>`:''}${avisoTag(t)}<button class="x" data-act="del" data-c="tareas" data-id="${esc(t.id)}" aria-label="Borrar">✕</button></li>`}
function eventoLi(e){const sent=e.enviado;return `<li><span class="grow"><strong>${esc(e.titulo)}</strong><br><span class="muted">${esc(fechaCorta(e.fecha))}${e.desde?' · '+esc(e.desde)+(e.hasta?'–'+esc(e.hasta):''):''}${e.lugar?' · '+esc(e.lugar):''}${e.invitados&&e.invitados.length?' · '+e.invitados.length+' invitad'+(e.invitados.length>1?'os':'o'):''}</span></span>${avisoTag(e)}${calBtn(e,'','Pasar a Calendar','Abierto en Calendar')}<button class="x" data-act="del" data-c="eventos" data-id="${esc(e.id)}" aria-label="Borrar">✕</button></li>`}
function sumMes(list,y,m){let i=0,g=0;list.forEach(x=>{const d=parse(x.fecha||todayS());if(d.getFullYear()===y&&d.getMonth()===m){x.tipo==='ingreso'?i+=+x.monto:g+=+x.monto}});return{i,g}}

function renderHoy(){const d=new Date();
 $('#hoyDia').textContent=DIAS[d.getDay()];$('#hoyNum').textContent=d.getDate();$('#hoyMes').textContent=MESES[d.getMonth()]+' '+d.getFullYear();
 const w=isoWeek(d);$('#hoyWk').textContent='Pregunta de la semana '+w;$('#hoyQ').textContent=PREG[(w-1)%PREG.length];$('#hoyT').textContent=TIPS[(w-1)%TIPS.length];$('#hoyFoto').innerHTML=fotoHTML('dia-'+todayS(),'Hoy, '+d.getDate()+' de '+MESES[d.getMonth()]);
 const t=todayS();const ts=S.tareas.filter(x=>!x.hecha&&(x.fecha?x.fecha<=t:(!x.semana||x.semana===ymd(monday(new Date()))))).concat(S.tareas.filter(x=>x.hecha&&x.hechaEl===t));
 $('#hoyTareas').innerHTML=ts.length?ts.map(tareaLi).join(''):'<li class="empty">Nada pendiente para hoy</li>';
 const ev=S.eventos.filter(e=>e.fecha>=t).sort((a,b)=>(a.fecha+(a.desde||'')).localeCompare(b.fecha+(b.desde||''))).slice(0,4);
 $('#hoyEventos').innerHTML=ev.length?ev.map(eventoLi).join(''):'<li class="empty">Sin eventos próximos</li>';
 const all=S.plata.concat(S.compartido.filter(x=>x.autor===uid||mode!=='db'));const s=sumMes(all,d.getFullYear(),d.getMonth());
 $('#hoyPlata').innerHTML=`<div><small>Ingresos</small><strong>${money(s.i)}</strong></div><div><small>Gastos</small><strong>${money(s.g)}</strong></div><div><small>Saldo</small><strong>${money(s.i-s.g)}</strong></div>`}

function dayHTML(d){const sd=ymd(d),t=todayS();
 const ev=S.eventos.filter(e=>e.fecha===sd).sort((a,b)=>(a.desde||'').localeCompare(b.desde||''));
 const ta=S.tareas.filter(x=>x.fecha===sd).sort((a,b)=>(a.hecha-b.hecha));
 const evL=ev.map(e=>`<li><span class="hr">${e.desde?esc(e.desde):'todo el día'}</span><span class="grow"><strong>${esc(e.titulo)}</strong>${e.lugar?`<br><span class="muted">${esc(e.lugar)}</span>`:''}${e.invitados&&e.invitados.length?`<br><span class="muted">${e.invitados.length} invitad${e.invitados.length>1?'os':'o'}</span>`:''}</span>${avisoTag(e)}${calBtn(e,'mini','Pasar a Calendar','En Calendar')}<button class="x" data-act="del" data-c="eventos" data-id="${esc(e.id)}" aria-label="Borrar evento">✕</button></li>`).join('');
 const taL=ta.map(x=>`<li class="${x.hecha?'done':''}"><input type="checkbox" class="chk" data-act="tToggle" data-id="${esc(x.id)}" ${x.hecha?'checked':''} aria-label="Marcar hecha"><span class="grow">${esc(x.texto)}</span>${avisoTag(x)}<button class="x" data-act="del" data-c="tareas" data-id="${esc(x.id)}" aria-label="Borrar tarea">✕</button></li>`).join('');
 return `<div class="day ${sd===t?'today':''}"><div class="dh"><b>${DIAS[d.getDay()].slice(0,3)} <small>${d.getDate()}</small></b><button type="button" data-act="aDay" data-d="${sd}" aria-label="Sumar algo el ${DIAS[d.getDay()]} ${d.getDate()}">+</button></div><ul class="list">${evL}${taL}</ul></div>`}
function weekDays(){return [...Array(7)].map((_,i)=>{const x=new Date(wM);x.setDate(wM.getDate()+i);return x})}
function renderAgenda(){const ds=weekDays(),mon=ymd(wM),sun=ds[6],t=todayS();
 const a=ds[0],b=ds[6];$('#aRango').textContent=a.getMonth()===b.getMonth()?`${a.getDate()} al ${b.getDate()} de ${MESES[a.getMonth()]}`:`${a.getDate()} ${MESES[a.getMonth()].slice(0,3)} al ${b.getDate()} ${MESES[b.getMonth()].slice(0,3)}`;
 const mid=ds[3];$('#aMes').textContent=MESES[mid.getMonth()];
 const n=isoWeek(mid);$('#aPreg').textContent=PREG[(n-1)%PREG.length];
 $('#aIzq').innerHTML=ds.slice(0,3).map(dayHTML).join('');
 $('#aDer').innerHTML=ds.slice(3,5).map(dayHTML).join('')+`<div class="dcol">${dayHTML(ds[5])}${dayHTML(ds[6])}</div>`;
 const pr=S.tareas.filter(x=>x.semana===mon&&!x.fecha).sort((p,q)=>p.hecha-q.hecha);
 $('#aPrio').innerHTML=pr.length?pr.map(tareaLi).join(''):'<li class="empty" style="font-size:19px">Elegí hasta tres cosas que importan esta semana</li>';
 const curMon=ymd(monday(new Date()));
 const pe=S.tareas.filter(x=>!x.hecha&&((!x.fecha&&!x.semana)||(x.fecha&&x.fecha<curMon)||(!x.fecha&&x.semana&&x.semana<curMon))).sort((p,q)=>(p.fecha||p.semana||'9').localeCompare(q.fecha||q.semana||'9'));
 $('#aPend').innerHTML=pe.length?pe.map(tareaLi).join(''):'<li class="empty">Nada pendiente</li>';
 const nt=$('#aNotas');if(document.activeElement!==nt)nt.value=(S.semanas[mon]||{}).notas||'';
 const sel=$('#aDia'),prev=sel.value;
 sel.innerHTML=ds.map(d=>`<option value="${ymd(d)}">${DIAS[d.getDay()]} ${d.getDate()}${ymd(d)===t?' (hoy)':''}</option>`).join('')+`<option value="prio">Sin día: prioridad de la semana</option><option value="">Sin día: pendiente</option><option value="otro">Otro día…</option>`;
 const ok=[...sel.options].some(o=>o.value===prev);sel.value=ok&&sel.dataset.w===mon?prev:(ds.some(d=>ymd(d)===t)?t:mon);sel.dataset.w=mon;
 $('#aOtroL').style.display=sel.value==='otro'?'grid':'none';
 $('#aForm').classList.toggle('ev',aTipo==='evento');$$('#aTipo button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.t===aTipo));
 $('#aTexto').placeholder=aTipo==='evento'?'Ej: taller de encuadernación':'Ej: comprar cartulinas';
 const r=aRec&&S.eventos.find(e=>e.id===aRec);
 $('#aRecien').innerHTML=r?calBtn(r,'','Pasar “'+esc(r.titulo)+'” a Calendar','Abierto en Calendar'):''}

function renderComida(){const f=$('#cFecha').value||todayS();const d=parse(f);
 $('#cTitle').textContent=DIAS[d.getDay()]+' '+d.getDate()+' de '+MESES[d.getMonth()];
 const mon=monday(d);let h='';for(let i=0;i<7;i++){const x=new Date(mon);x.setDate(mon.getDate()+i);const s=ymd(x);const n=S.comida.filter(c=>c.fecha===s).length;
  h+=`<span role="button" tabindex="0" data-act="cDay" data-d="${s}" class="${s===f?'now':''}" style="cursor:pointer;aspect-ratio:auto;padding:8px 0"><small style="font-weight:500">${DIAS[x.getDay()].slice(0,2)}</small>${x.getDate()}<small style="font-weight:500">${n?n+' anot.':''}</small></span>`}
 $('#cWeek').innerHTML=h;
 const ord=['Desayuno','Almuerzo','Merienda','Cena','Colación'];
 const l=S.comida.filter(c=>c.fecha===f).sort((a,b)=>ord.indexOf(a.momento)-ord.indexOf(b.momento));
 $('#listComida').innerHTML=l.length?l.map(c=>`<li><span class="tag">${esc(c.momento)}</span><span class="grow">${esc(c.que)}${c.nota?`<br><span class="muted">${esc(c.nota)}</span>`:''}</span>${fotoMini('comida-'+c.id)}<button class="x" data-act="del" data-c="comida" data-id="${esc(c.id)}" aria-label="Borrar">✕</button></li>`).join(''):'<li class="empty">Nada anotado este día</li>'}

let profCache={};
function who(id){if(id===uid)return'Vos';const it=S.compartido.find(x=>x.autor===id&&x.autorNombre);return (it&&it.autorNombre)||'Otra persona'}
function renderPlata(){const y=pM.getFullYear(),m=pM.getMonth();$('#pMes').textContent=MESES[m]+' '+y;
 const inM=x=>{const d=parse(x.fecha||todayS());return d.getFullYear()===y&&d.getMonth()===m};
 const mine=S.plata.filter(inM).map(x=>({...x,c:'plata'})),comp=S.compartido.filter(inM).map(x=>({...x,c:'compartido'}));
 const all=mine.concat(comp.filter(x=>x.autor===uid||mode!=='db'));const s=sumMes(all,y,m);
 $('#pTot').innerHTML=`<div><small>Ingresos</small><strong>${money(s.i)}</strong></div><div><small>Gastos</small><strong>${money(s.g)}</strong></div><div><small>Saldo</small><strong>${money(s.i-s.g)}</strong></div>`;
 const cats={};all.filter(x=>x.tipo!=='ingreso').forEach(x=>cats[x.cat||'Otros']=(cats[x.cat||'Otros']||0)+(+x.monto));
 const mx=Math.max(1,...Object.values(cats));
 $('#pBars').innerHTML=Object.keys(cats).length?Object.entries(cats).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="r"><span>${esc(k)}</span><span class="t"><i style="width:${(v/mx*100).toFixed(1)}%"></i></span><span class="amt">${money(v)}</span></div>`).join(''):'<p class="empty">Todavía no hay gastos este mes</p>';
 const li=x=>`<li><span class="grow">${esc(x.desc)}<br><span class="muted">${esc(fechaCorta(x.fecha))} · ${esc(x.cat||'')}${x.c==='compartido'?' · compartido':''}</span></span><span class="amt ${x.tipo==='ingreso'?'in':''}">${x.tipo==='ingreso'?'+':'−'}${money(x.monto)}</span><button class="x" data-act="del" data-c="${x.c}" data-id="${esc(x.id)}" aria-label="Borrar">✕</button></li>`;
 const ord=all.sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||''));
 $('#listPlata').innerHTML=ord.length?ord.map(li).join(''):'<li class="empty">Sin movimientos</li>';
 
 const per={};comp.forEach(x=>{const k=x.autor||'';per[k]=(per[k]||0)+(+x.monto)});const pm=Math.max(1,...Object.values(per));
 $('#sPer').innerHTML=Object.entries(per).map(([k,v])=>`<div class="r"><span>${esc(mode==='db'?who(k):'Vos')}</span><span class="t"><i style="width:${(v/pm*100).toFixed(1)}%;background:var(--p6)"></i></span><span class="amt">${money(v)}</span></div>`).join('');
 $('#listComp').innerHTML=comp.length?comp.sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')).map(x=>`<li><span class="grow">${esc(x.desc)}<br><span class="muted">${esc(fechaCorta(x.fecha))} · ${esc(x.cat||'')} · ${esc(mode==='db'?who(x.autor):'Vos')}</span></span><span class="amt">−${money(x.monto)}</span>${x.autor===uid||mode!=='db'?`<button class="x" data-act="del" data-c="compartido" data-id="${esc(x.id)}" aria-label="Borrar">✕</button>`:''}</li>`).join(''):'<li class="empty">No hay gastos compartidos este mes</li>';
 $$('#pTipo button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===pTipo));
 $('#pShareLbl').style.display=pTipo==='gasto'?'flex':'none';{const f=document.querySelector('[data-form=plata]');$('#pConL').style.display=pTipo==='gasto'&&f.elements.compartir.checked&&mode==='db'?'grid':'none';if(document.activeElement!==f.elements.con&&!f.elements.con.value)f.elements.con.value=(S.perfil.compartirCon||[]).join(', ')}
 const cs=pTipo==='gasto'?CATS_G:CATS_I;if($('#pCat').dataset.t!==pTipo){$('#pCat').innerHTML=cs.map(c=>`<option>${c}</option>`).join('');$('#pCat').dataset.t=pTipo}}

function monthKeys(){const out=[];const d=new Date();d.setDate(1);const start=d.getFullYear()<2027?new Date(d):new Date(d.getFullYear(),0,1);
 const end=new Date(Math.max(2027,new Date().getFullYear()),11,1);for(const x=new Date(start);x<=end;x.setMonth(x.getMonth()+1))out.push(x.getFullYear()+'-'+pad(x.getMonth()+1));return out}
function renderMeses(){const keys=monthKeys();const now=new Date();const curK=now.getFullYear()+'-'+pad(now.getMonth()+1);
 if(!mSel)mSel=keys.includes(curK)?curK:keys[0];
 $('#mList').innerHTML=keys.map((k,i)=>{const m=+k.slice(5)-1;return `<button data-act="mSel" data-k="${k}" aria-pressed="${k===mSel}">${MESES[m].slice(0,3)} ${k.slice(2,4)}</button>`}).join('');
 const y=+mSel.slice(0,4),m=+mSel.slice(5)-1;
 $('#mCover').innerHTML=`<span class="ht s">${y}</span><span class="mname">${MESES[m]}</span><p class="mfr">“${esc(FRASES[m])}”</p><span class="ht s" style="margin-top:8px">Foto del mes</span><div class="foto">${fotoHTML('mes-'+mSel,MESES[m]+' '+y)}</div>`;
 $('#mArg').innerHTML=`<span class="scrib">${esc(PH[m][0])}</span><span class="scrib" style="justify-self:end;transform:rotate(3deg)">${esc(PH[m][1])}</span>`;
 const prev=new Date(y,m-1,1);$('#mBalT').textContent='Balance de '+MESES[prev.getMonth()];
 const st=S.meses[mSel]||{};$$('[data-bal]').forEach(el=>{if(document.activeElement!==el)el.value=st[el.dataset.bal]||''});
 skLoad();
 const [dt,cs]=DISP[m];$('#mDispT').textContent=dt;$('#mDisp').innerHTML=cs.map(x=>`<li>${x}</li>`).join('');$('#mHecho').checked=!!st.hecho;
 const ws=[];const last=new Date(y,m+1,0);for(const x=monday(new Date(y,m,1));x<=last;x.setDate(x.getDate()+7))ws.push(new Date(x));
 $('#mWeeks').innerHTML=ws.map(w=>{const n=isoWeek(new Date(w.getTime()+3*864e5));const e=new Date(w);e.setDate(w.getDate()+6);
  return `<div class="wk"><span class="n">sem<br>${n}</span><p><strong>${PREG[(n-1)%PREG.length]}</strong> <span class="muted">${w.getDate()} ${MESES[w.getMonth()].slice(0,3)} – ${e.getDate()} ${MESES[e.getMonth()].slice(0,3)}</span></p><p class="tp">Tip: ${TIPS[(n-1)%TIPS.length]}</p></div>`}).join('')}

function renderCal(){const el=$('#calTxt');if(!el)return;
 if(!calApi()){el.textContent=mode==='db'?'Los eventos se abren en Google Calendar con todo cargado y los guardás ahí.':'En modo prueba los eventos se abren en Google Calendar con un link.';$('#calCon').style.display='none';return}
 const t=calTokGet();el.textContent=t?'Google Calendar está conectado. Los eventos se agendan directo y Calendar manda las invitaciones.':'Google Calendar se conecta la primera vez que pasás un evento. Google pide volver a confirmar más o menos cada hora de uso.';
 $('#calCon').style.display=t?'none':'inline-flex'}
function renderAjustes(){renderCal();renderAvisos();$('#logout').style.display=mode==='db'?'inline-flex':'none';const f=document.querySelector('[data-form=perfil]');['nombre','panelNombre','panelUrl'].forEach(k=>{if(document.activeElement!==f.elements[k])f.elements[k].value=S.perfil[k]||''});
 $('#privTxt').textContent=mode==='db'?'Entraste con '+(email||'tu cuenta')+'. Todo lo que anotás es privado: lo único que ven otras personas son los gastos que compartís con su mail.':'Estás en modo prueba: los datos quedan solo en este navegador y no se sincronizan.'}

function renderAll(){const n=nombre();$('#coverName').textContent=n?'de '+n:'de puño y letra';
 const pu=S.perfil.panelUrl;const pt=$('#panelTop');
 if(pu&&/^https:\/\//i.test(pu)){pt.href=pu;pt.target='_blank';pt.rel='noopener';pt.textContent=(S.perfil.panelNombre||'Mi panel')+' ↗';pt.classList.remove('vacio')}else{pt.href='#ajustes';pt.removeAttribute('target');pt.textContent='Sumar mi panel';pt.classList.add('vacio')}
 renderHoy();renderAgenda();renderComida();renderPlata();renderMeses();renderAjustes()}

/* ---------- acciones ---------- */
const EMAIL=/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/;
document.addEventListener('submit',async ev=>{const f=ev.target;const k=f.dataset.form;if(!k)return;ev.preventDefault();const fd=new FormData(f);fd.delete('foto');const v=Object.fromEntries(fd);
 if(k==='tarea'||k==='tareaHoy'){if(!v.texto.trim())return;await add('tareas',{texto:v.texto.trim(),fecha:k==='tareaHoy'?todayS():(v.fecha||''),hecha:false});f.reset();toast('Tarea anotada')}
 else if(k==='item'){const texto=(v.texto||'').trim();if(!texto)return;let dia=v.dia;if(dia==='otro'){dia=v.otro||'';if(!dia){toast('Elegí la fecha');return}}
  if(aTipo==='tarea'){const o={texto,hecha:false,fecha:dia==='prio'?'':dia};if(dia==='prio')o.semana=ymd(wM);
   const av=avisosOk()?avisoTarea(o.fecha,v.avisoHora):null;if(av!==null){if(av<=Date.now()){toast('Esa hora ya pasó: elegí otra o sacá el aviso');return}o.aviso=av}
   await add('tareas',o);
   f.elements.texto.value='';f.elements.avisoHora.value='';if(o.aviso)avisoGuardado();else toast(dia==='prio'?'Prioridad sumada':'Tarea anotada');if(dia&&dia!=='prio')wM=monday(parse(dia));renderAgenda()}
  else{if(!dia||dia==='prio'){toast('Elegí un día para el evento');return}
   const inv=(v.invitados||'').split(/[,;\s]+/).map(x=>x.trim()).filter(Boolean);const bad=inv.filter(x=>!EMAIL.test(x));
   if(bad.length){toast('Revisá este mail: '+bad[0]);return}
   if(v.desde&&v.hasta&&v.hasta<=v.desde){toast('La hora de fin tiene que ser después del inicio');return}
   const av=avisosOk()?avisoEvento(dia,v.desde,v.avisoAntes):null;if(av!==null&&av<=Date.now()){toast('El momento del aviso ya pasó: elegí otro o sacá el aviso');return}
   const id=newId();const eo={id,titulo:texto,fecha:dia,desde:v.desde||'',hasta:v.hasta||'',lugar:(v.lugar||'').trim(),invitados:inv,notas:(v.notas||'').trim(),enviado:false};if(av!==null)eo.aviso=av;await add('eventos',eo);
   aRec=id;['texto','desde','hasta','lugar','invitados','notas','avisoAntes'].forEach(n=>f.elements[n].value='');wM=monday(parse(dia));renderAgenda();if(av!==null&&!pushSub)avisoGuardado();else toast(calApi()?'Evento guardado. Tocá “Pasar a Calendar” para agendarlo.':'Evento guardado. Pasalo a Calendar para agendarlo.')}}
 else if(k==='rapida'){const texto=(v.texto||'').trim();if(!texto)return;let fecha='';
  if(qD==='hoy')fecha=todayS();else if(qD==='manana'){const d=new Date();d.setDate(d.getDate()+1);fecha=ymd(d)}
  const o={texto,hecha:false,fecha};const av=avisosOk()?avisoTarea(fecha,v.avisoHora):null;
  if(av!==null){if(av<=Date.now()){toast('Esa hora ya pasó: elegí otra o sacá el aviso');return}o.aviso=av}
  await add('tareas',o);qClose();if(o.aviso)avisoGuardado();else toast(fecha===todayS()?'Anotado para hoy':fecha?'Anotado para mañana':'Anotado en pendientes')}
 else if(k==='comida'){const id=newId();const file=f.elements.foto&&f.elements.foto.files&&f.elements.foto.files[0];
  await add('comida',{id,fecha:v.fecha||todayS(),momento:v.momento,que:v.que.trim(),nota:(v.nota||'').trim()});f.elements.que.value='';f.elements.nota.value='';if(f.elements.foto)f.elements.foto.value='';
  if(file)await fileToFoto(file,'comida-'+id);else toast('Anotado')}
 else if(k==='plata'){const monto=Math.abs(parseFloat(v.monto));if(!(monto>0)){toast('Poné un monto');return}
  const o={tipo:pTipo,monto,desc:v.desc.trim(),cat:v.cat,fecha:v.fecha||todayS()};
  if(pTipo==='gasto'&&v.compartir){o.autor=uid||'yo';
   if(mode==='db'){const con=[...new Set((v.con||'').split(/[,;\s]+/).map(x=>x.trim().toLowerCase()).filter(Boolean))];const bad=con.filter(x=>!EMAIL.test(x));
    if(bad.length){toast('Revisá este mail: '+bad[0]);return}if(!con.length){toast('Poné el mail de con quién lo compartís');return}if(con.length>20){toast('Máximo 20 personas');return}
    o.lectores=con.filter(x=>x!==email);o.autorNombre=nombre()||'';if(String(con)!==String(S.perfil.compartirCon||[]))setPerfil({...S.perfil,compartirCon:con})}
   await add('compartido',o)}else await add('plata',o);
  f.elements.monto.value='';f.elements.desc.value='';f.elements.compartir.checked=false;$('#pConL').style.display='none';toast(pTipo==='gasto'?'Gasto guardado':'Ingreso guardado')}
 else if(k==='perfil'){const url=(v.panelUrl||'').trim();if(url&&!/^https:\/\//i.test(url)){toast('El link tiene que empezar con https://');return}
  await setPerfil({...S.perfil,nombre:v.nombre.trim(),panelNombre:v.panelNombre.trim(),panelUrl:url});toast('Guardado')}});
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='tToggle'){const h=b.checked;patch('tareas',b.dataset.id,{hecha:h,hechaEl:h?todayS():''})}
 else if(a==='del'){if(b.dataset.c==='eventos'){const e=S.eventos.find(x=>x.id===b.dataset.id);if(e&&e.calId&&!confirm('Lo borro de tu agenda. En Google Calendar sigue estando: si hace falta cancelarlo, hacelo desde Calendar. ¿Lo borro?'))return}del(b.dataset.c,b.dataset.id);if(b.dataset.c==='comida')delFoto('comida-'+b.dataset.id,true)}
 else if(a==='foto'){fotoKey=b.dataset.k;fIn.click()}
 else if(a==='fotoDel'){delFoto(b.dataset.k)}
 else if(a==='calSend'){calSend(b.dataset.id)}
 else if(a==='calCon'){calConnect()}
 else if(a==='logout'){if(confirm(db&&db.pending()?'Hay cambios que todavía no se subieron y se van a perder. ¿Salir igual?':'¿Salir de tu cuenta en este dispositivo?')){calTokClear();try{localStorage.removeItem('agenda-cache-'+uid);localStorage.removeItem('agenda-outbox-'+uid)}catch(e){}(pushSub?avOff(true):Promise.resolve()).finally(()=>sb.auth.signOut())}}
 else if(a==='gcal'){const e=S.eventos.find(x=>x.id===b.dataset.id);if(e&&!e.enviado)patch('eventos',e.id,{enviado:true})}
 else if(a==='wPrev'){wM.setDate(wM.getDate()-7);renderAgenda()}
 else if(a==='wNext'){wM.setDate(wM.getDate()+7);renderAgenda()}
 else if(a==='wHoy'){wM=monday(new Date());renderAgenda()}
 else if(a==='aDay'){const sel=$('#aDia');sel.value=b.dataset.d;$('#aOtroL').style.display='none';$('#aForm').scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>$('#aTexto').focus({preventScroll:true}),350)}
 else if(a==='pPrev'){pM.setMonth(pM.getMonth()-1);renderPlata()}
 else if(a==='pNext'){pM.setMonth(pM.getMonth()+1);renderPlata()}
 else if(a==='cDay'){$('#cFecha').value=b.dataset.d;renderComida()}
 else if(a==='mSel'){if(skDirty)skSave(true);mSel=b.dataset.k;renderMeses()}
 else if(a==='qOpen'){qOpen()}
 else if(a==='qClose'){qClose()}
 else if(a==='avOn'){avOn()}
 else if(a==='avOff'){avOff()}
 else if(a==='avTest'){avTest()}
 else if(a==='lock'){opened=false;$('#cover').classList.remove('hide')}});
document.addEventListener('keydown',ev=>{const b=ev.target.closest&&ev.target.closest('[data-act=cDay]');if(b&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();b.click()}});
$('#aTipo').addEventListener('click',ev=>{const b=ev.target.closest('button');if(b){aTipo=b.dataset.t;renderAgenda()}});
$('#aDia').addEventListener('change',e=>{$('#aOtroL').style.display=e.target.value==='otro'?'grid':'none'});
$('#aNotas').addEventListener('input',e=>{const k=ymd(wM);$('#aSaved').textContent='Guardando…';setSem(k,{...(S.semanas[k]||{}),notas:e.target.value})});
document.querySelector('[data-form=plata]').elements.compartir.addEventListener('change',()=>renderPlata());
$('#pTipo').addEventListener('click',ev=>{const b=ev.target.closest('button');if(b){pTipo=b.dataset.t;renderPlata()}});
$('#cFecha').addEventListener('change',renderComida);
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
route();renderAll();boot();
}

