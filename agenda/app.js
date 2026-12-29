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
const S={tareas:[],eventos:[],comida:[],plata:[],meses:{},semanas:{},perfil:{},compartido:[],objetivos:[],habitos:[],marcas:[],marcasPend:[],plan:[],pasos:[],dias:[]};
const COLLS=['tareas','eventos','comida','plata','meses','semanas','objetivos','habitos','marcas','marcasPend','plan','pasos','dias'];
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
 let pending=COLLS.length+3;const timer=setTimeout(()=>{if(pending>0)banner('Todavía no pude traer tus datos. Si recién abriste, esperá un momento.')},10000);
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
let vbNueva=null;
fIn.addEventListener('change',async()=>{const f=fIn.files&&fIn.files[0];const k=fotoKey;fIn.value='';if(!f||!k)return;
 const ok=await fileToFoto(f,k);if(ok&&vbNueva&&k==='vb-'+vbNueva){const id=vbNueva;vbNueva=null;await vbSet([...vbList(),{id,tipo:'foto',t:''}])}});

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
 else{$('#loginMsg').textContent='Entrá con tu mail'+(CFG.google?' o con Google':'')+'. Lo que anotes queda guardado solo para vos.';show('#mailF',true,'grid');show('#codeF',false)}}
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
function open(m){if(m==='local'&&mode!=='db'){mode='local';Object.assign(S,lload());['objetivos','habitos','marcas','marcasPend','plan','pasos','dias'].forEach(c=>{if(!Array.isArray(S[c]))S[c]=[]});floadLocal();banner('Modo prueba: lo que anotes queda solo en este navegador.')}
 opened=true;$('#cover').classList.add('hide');route();renderAll();atajoAbrir()}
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
 else{txt='Te llegan la pregunta por los gastos y los avisos que les pongas a tareas y eventos aunque la app esté cerrada.'+(isIOS&&!standalone()?' En el iPhone y el iPad, activalos desde la app instalada en la pantalla de inicio.':'');on=!(isIOS&&!standalone())}
 $('#avTxt').textContent=txt;$('#avOn').hidden=!on;$('#avOn').disabled=pushBusy;$('#avOn').textContent=pushBusy?'Activando…':'Activar avisos';$('#avTest').hidden=!test;$('#avOff').hidden=!off;renderRecordar()}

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
function mkLi(i){return `<li class="${i.hecha?'done':''}"><input type="checkbox" class="chk" data-mkt="${esc(i.id)}" ${i.hecha?'checked':''} aria-label="Hecho: ${esc(i.texto)}"><span class="mk-g"><span>${esc(i.texto)}</span><small>${mkWhen(i)}${mkWait(i)}</small></span><button type="button" class="x" data-mkdel="${esc(i.id)}" aria-label="Borrar ${esc(i.texto)}">✕</button></li>`}
function renderMarcas(){const box=$('#mkBody');if(!box)return;
 if(!Array.isArray(S.marcas))S.marcas=[];if(!Array.isArray(S.marcasPend))S.marcasPend=[];
 if(mkExp===null){const saved=mkLoadExp();if(saved)mkExp=saved;else if(S.marcas.length){mkExp={};S.marcas.forEach(b=>{if(mkOpen(b.id).some(mkLate))mkExp[b.id]=true})}}
 const ex=mkExp||{};
 const all=S.marcasPend.filter(i=>!i.hecha&&S.marcas.some(b=>b.id===i.marca));
 const L=all.filter(mkLate).length,H=all.filter(i=>i.fecha===todayS()&&!i.espera).length,W=all.filter(i=>i.espera).length,A=S.marcas.filter(b=>b.estado==='aten').length;
 $('#mkSum').innerHTML=S.marcas.length?`<span${L?' class="hot"':''}><b>${L}</b>vencidos</span><span><b>${H}</b>para hoy</span><span><b>${W}</b>esperando al cliente</span><span><b>${A}</b>marcas que necesitan algo</span>`:'';
 $('#mkTools').hidden=!S.marcas.length;
 const nf=$('#mkNueva');nf.hidden=!(mkNueva||!S.marcas.length);$('#mkNo').hidden=!S.marcas.length;$('#mkAdd').hidden=!nf.hidden;
 if(!S.marcas.length){box.innerHTML='<p class="empty">Todavía no sumaste marcas. Anotá la primera y después le vas cargando lo pendiente.</p>';return}
 const bs=[...S.marcas].sort((a,b)=>(mkOpen(b.id).some(mkLate))-(mkOpen(a.id).some(mkLate))||(MK_RANK[a.estado]??1)-(MK_RANK[b.estado]??1)||String(a.nombre).localeCompare(String(b.nombre),'es'));
 const act=document.activeElement;let keep=null;
 if(act&&act.closest&&act.closest('#mkBody')&&(act.matches('.mk-qadd')||act.matches('.mk-nota'))){const fm=act.closest('form');keep={q:fm?fm.dataset.mkq:null,n:act.dataset.mknota||null,v:act.value,s:act.selectionStart}}
 box.innerHTML=`<div class="mk-cards">${bs.map((b,ix)=>{const a=mkItems(b.id).sort((x,y)=>(x.hecha-y.hecha)||mkByF(x,y)),d=a.filter(i=>i.hecha).length,p=a.length?Math.round(d/a.length*100):0,o=mkOpen(b.id),Lb=o.filter(mkLate).length,nx=mkNext(b.id),open=!!ex[b.id],id=esc(b.id);
  const sel=`<select data-mkst="${id}" class="mk-st-${esc(b.estado||'onb')}" aria-label="Estado de ${esc(b.nombre)}">${MK_ST.map(([k,n])=>`<option value="${k}"${(b.estado||'onb')===k?' selected':''}>${n}</option>`).join('')}</select>`;
  const head=`<header><button type="button" class="mk-tg" data-mkexp="${id}" aria-expanded="${open}"><span class="mk-car" aria-hidden="true">⌄</span><span><h3>${esc(b.nombre)}</h3>${b.rubro?`<span class="mk-rb">${esc(b.rubro)}</span>`:''}</span></button>${sel}</header>`;
  const mini=`<div class="mk-mini">${nx?`${mkWhen(nx)}${mkWait(nx)}<span>${esc(nx.texto)}</span>`:'<span style="color:var(--soft)">Sin pendientes</span>'}<span class="mk-ct">· ${o.length} pendiente${o.length===1?'':'s'}${Lb?` · <em>${Lb} vencido${Lb===1?'':'s'}</em>`:''}</span></div>`;
  const full=`<div class="mk-full"><input class="mk-nota" data-mknota="${id}" value="${esc(b.nota||'')}" maxlength="140" placeholder="Nota rápida (ej: espera la aprobación)" aria-label="Nota de ${esc(b.nombre)}" autocomplete="off">
   <div class="mk-prog"><span>${d} de ${a.length} hechos</span>${Lb?'<span style="color:var(--red)">con vencidos</span>':''}</div><div class="mk-bar" role="img" aria-label="${p}% hecho"><i style="width:${p}%"></i></div>
   <ul class="list mk-l">${a.map(mkLi).join('')}</ul>
   <form class="mk-qf" data-mkq="${id}"><input name="t" class="mk-qadd" maxlength="160" placeholder="+ Anotá un pendiente" aria-label="Pendiente nuevo para ${esc(b.nombre)}" autocomplete="off" enterkeyhint="done"><input name="f" type="date" aria-label="Para cuándo"><label class="mk-esp"><input type="checkbox" name="w" class="chk">Espero al cliente</label><button>Sumar</button></form>
   <div class="mk-foot"><button type="button" class="x" data-mkborrar="${id}">Borrar marca</button></div></div>`;
  return `<article class="mk-ficha${b.estado==='pausa'?' out':''}${open?'':' min'}" style="--bc:${esc(b.color||COLS[ix%COLS.length])};--r:${[-1,1,-.5,.8,-1.2,.5][ix%6]}deg">${head}${open?full:mini}</article>`}).join('')}</div>`;
 if(keep){const n=keep.q?box.querySelector(`form[data-mkq="${CSS.escape(keep.q)}"] .mk-qadd`):keep.n?box.querySelector(`[data-mknota="${CSS.escape(keep.n)}"]`):null;
  if(n){n.value=keep.v;n.focus();try{n.setSelectionRange(keep.s,keep.s)}catch(e){}}}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-mkexp],[data-mkdel],[data-mkborrar],#mkExpAll,#mkColAll,#mkAdd,#mkNo');if(!b)return;ev.stopImmediatePropagation();
 if(b.dataset.mkexp){const k=b.dataset.mkexp;mkExp=mkExp||{};if(mkExp[k])delete mkExp[k];else mkExp[k]=true;mkSaveExp();renderMarcas()}
 else if(b.dataset.mkdel)del('marcasPend',b.dataset.mkdel);
 else if(b.dataset.mkborrar){const m=S.marcas.find(x=>x.id===b.dataset.mkborrar);if(!m)return;const n=mkItems(m.id).length;
  if(!confirm('¿Borro '+m.nombre+(n?' y sus '+n+' pendiente'+(n===1?'':'s'):'')+'?'))return;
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
  f.reset();await add('marcasPend',o);toast('Pendiente anotado');const n=document.querySelector(`form[data-mkq="${CSS.escape(o.marca)}"] .mk-qadd`);if(n)n.focus()}});

/* ---------- navegación ---------- */
const VIEWS=['hoy','agenda','metas','comida','plata','marcas','meses','ajustes'];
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
function objTag(t){const o=objById(t.obj);return o?`<span class="tag ob" title="${esc(o.texto)}">${esc(corto(o.texto))}</span>`:''}
function tareaTxt(t){return `<button type="button" class="grow tlink" data-act="tEdit" data-id="${esc(t.id)}" aria-label="Cambiar o mover: ${esc(t.texto)}">${esc(t.texto)}</button>`}
function tareaLi(t,star){const f=star===true&&!t.hecha,on=t.foco===todayS();
 return `<li class="${t.hecha?'done':''}${f&&on?' foco':''}"><input type="checkbox" class="chk" data-act="tToggle" data-id="${esc(t.id)}" ${t.hecha?'checked':''} aria-label="Marcar hecha">${t.hora?`<span class="hr">${esc(t.hora)}</span>`:''}${tareaTxt(t)}${t.donde?`<span class="tag">${esc(corto(t.donde,24))}</span>`:''}${objTag(t)}${t.fecha&&t.fecha!==todayS()?`<span class="tag">${esc(fechaCorta(t.fecha))}</span>`:''}${avisoTag(t)}${f?`<button type="button" class="x star" data-act="tFoco" data-id="${esc(t.id)}" aria-pressed="${on}" aria-label="${on?'Sacar del foco de hoy':'Marcar como foco de hoy'}">${on?'★':'☆'}</button>`:''}<button class="x" data-act="del" data-c="tareas" data-id="${esc(t.id)}" aria-label="Borrar">✕</button></li>`}
const EV_C=['#9E503E','#B37F57','#959367','#7A8888','#4B2C13'];
function evColor(e){const k=String(e.id||e.titulo||'');let h=0;for(let i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))>>>0;return EV_C[h%EV_C.length]}
const MES3=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
function eventoLi(e){const d=e.fecha?parse(e.fecha):null,hoy=e.fecha===todayS();
 const hora=e.desde?esc(e.desde)+(e.hasta?'–'+esc(e.hasta):''):'todo el día';
 const meta=[e.lugar?esc(e.lugar):'',e.invitados&&e.invitados.length?e.invitados.length+' invitad'+(e.invitados.length>1?'os':'o'):''].filter(Boolean).join(' · ');
 return `<li class="evcard" style="--c:${evColor(e)}"><span class="evc-top"><span class="evc-day">${d?d.getDate()+' '+MES3[d.getMonth()]:''}</span><span class="evc-dow">${hoy?'hoy':d?DIAS[d.getDay()]:''}</span><span class="evc-tag">${hora}</span></span>`+
  `<strong class="evc-t">${esc(e.titulo)}</strong>${meta?`<span class="evc-m">${meta}</span>`:''}`+
  `<span class="evc-a">${avisoTag(e)}${calBtn(e,'','Pasar a Calendar','Abierto en Calendar')}<button class="x" data-act="del" data-c="eventos" data-id="${esc(e.id)}" aria-label="Borrar ${esc(e.titulo)}">✕</button></span></li>`}
function sumMes(list,y,m){let i=0,g=0;list.forEach(x=>{const d=parse(x.fecha||todayS());if(d.getFullYear()===y&&d.getMonth()===m){x.tipo==='ingreso'?i+=+x.monto:g+=+x.monto}});return{i,g}}

function renderHoy(){const d=new Date();
 $('#hoyDia').textContent=DIAS[d.getDay()];$('#hoyNum').textContent=d.getDate();$('#hoyMes').textContent=MESES[d.getMonth()]+' '+d.getFullYear();
 const w=isoWeek(d);$('#hoyWk').textContent='Pregunta de la semana '+w;$('#hoyQ').textContent=PREG[(w-1)%PREG.length];$('#hoyT').textContent=TIPS[(w-1)%TIPS.length];$('#hoyFoto').innerHTML=fotoHTML('dia-'+todayS(),'Hoy, '+d.getDate()+' de '+MESES[d.getMonth()]);
 const t=todayS();const pend=S.tareas.filter(x=>!x.hecha&&(x.fecha?x.fecha<=t:(!x.semana||x.semana===ymd(monday(new Date())))));
 const fz=x=>x.foco===t?0:1;pend.sort((a,b)=>fz(a)-fz(b));
 const ts=pend.concat(S.tareas.filter(x=>x.hecha&&x.hechaEl===t));
 $('#hoyTareas').innerHTML=ts.length?ts.map(x=>tareaLi(x,true)).join(''):'<li class="empty">Nada pendiente para hoy</li>';
 const nf=focoHoy().length;$('#hoyFocoTip').textContent=pend.length?(nf?'Tu foco de hoy: '+nf+' de '+MAXFOCO+'. Tocá una tarea para cambiarla o moverla de día.':'Marcá con ☆ hasta tres tareas que sí o sí querés hacer hoy. Tocá una tarea para cambiarla o moverla de día.'):'';
 renderHoyFoco();renderPaso();
 const ev=S.eventos.filter(e=>e.fecha>=t).sort((a,b)=>(a.fecha+(a.desde||'')).localeCompare(b.fecha+(b.desde||''))).slice(0,4);
 $('#hoyEventos').innerHTML=ev.length?ev.map(eventoLi).join(''):'<li class="empty">Sin eventos próximos</li>';
 const all=S.plata.concat(S.compartido.filter(x=>x.autor===uid||mode!=='db'));const s=sumMesPesos(all,d.getFullYear(),d.getMonth());
 $('#hoyPlata').innerHTML=`<div><small>Ingresos</small><strong>${money(s.i)}</strong></div><div><small>Gastos</small><strong>${money(s.g)}</strong></div><div><small>Saldo</small><strong>${money(s.i-s.g)}</strong></div>`}

function renderHoyFoco(){const box=$('#hoyFoco');if(!box)return;const pal=(S.perfil.palabra||'').trim(),fo=enFoco();
 let h=`<span class="tag o">Tu foco</span>`;
 if(pal)h+=`<span class="v">${esc(pal)}</span>`;
 if(fo.length)h+=`<ul class="olist">${fo.map(o=>{const p=objProg(o);return `<li><span>${esc(o.texto)}${hitoHoy(o)?`<small>${hitoHoy(o).t}: ${esc(hitoHoy(o).v)}</small>`:''}</span>${p.n?`<span class="tag">${p.h}/${p.n}</span>`:''}</li>`}).join('')}</ul>`;
 else h+=`<p class="note" style="color:var(--ink)">${pal?'':'Elegí tu palabra del año y '}hasta tres objetivos para tenerlos a la vista todos los días. <a href="#metas">Ir a Metas</a></p>`;
 const dow=new Date().getDay();if(dow===0||dow===5||dow===6)h+=`<button type="button" class="ghost sm" data-act="irCierre" style="justify-self:start">Cerrar la semana</button>`;
 {const x=anTxt();if(!x.listo)h+=`<button type="button" class="sm" data-act="anOpen" style="justify-self:start">${x.sigue?'Seguir diseñando tu '+ANIO:'Diseñar tu '+ANIO}</button>`;
  else{const n=new Date(),ult=new Date(n.getFullYear(),n.getMonth()+1,0).getDate();if(n.getDate()<=3||n.getDate()>=ult-1)h+=`<p class="note" style="color:var(--ink)">Buen momento para mirar cómo viene: <a href="#meses">balance del mes</a>${[0,3,6,9].includes(n.getMonth())&&n.getDate()<=3||[2,5,8,11].includes(n.getMonth())&&n.getDate()>3?' y <a href="#metas">metas del trimestre</a>':''}.</p>`}}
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
function objCard(o){const p=objProg(o);const pct=p.n?Math.round(p.h/p.n*100):0;
 const meta=[p.n?p.h+' de '+p.n+' tareas hechas':'Sin tareas todavía',p.hab?p.hab+(p.hab>1?' hábitos':' hábito'):''].filter(Boolean).join(' · ');
 if(o.hecho)return `<div class="obj hecho"><div class="oh">${o.area?`<span class="tag">${esc(o.area)}</span>`:''}<b>${esc(o.texto)}</b></div><div class="row" style="gap:6px"><button type="button" class="ghost sm" data-act="oReabrir" data-id="${esc(o.id)}">Volver a activar</button><button type="button" class="x" data-act="del" data-c="objetivos" data-id="${esc(o.id)}" aria-label="Borrar ${esc(o.texto)}">✕</button></div></div>`;
 return `<div class="obj${o.foco?' on':''}"><div class="oh">${o.area?`<span class="tag${o.foco?' o':''}">${esc(o.area)}</span>`:''}<b>${esc(o.texto)}</b></div>${o.porque?`<p class="muted">Por qué: ${esc(o.porque)}</p>`:''}${o.cuando?`<p class="muted">Cuándo y dónde: ${esc(o.cuando)}</p>`:''}${numHTML(o)}${p.n||!(+o.meta>0)?`<div class="prog" role="img" aria-label="${pct}% de las tareas hechas"><i style="width:${pct}%"></i></div><p class="note">${meta}</p>`:p.hab?`<p class="note">${meta}</p>`:''}${hitosForm(o)}${medirForm(o)}`+
  `<div class="row" style="gap:6px"><button type="button" class="ghost sm" data-act="oTarea" data-id="${esc(o.id)}">+ Tarea</button><button type="button" class="ghost sm" data-act="oFoco" data-id="${esc(o.id)}" aria-pressed="${!!o.foco}">${o.foco?'Sacar del foco':'Poner en foco'}</button><button type="button" class="ghost sm" data-act="oHecho" data-id="${esc(o.id)}">Lo logré</button><button type="button" class="x" data-act="del" data-c="objetivos" data-id="${esc(o.id)}" aria-label="Borrar ${esc(o.texto)}">✕</button></div></div>`}
function habCard(x){const dias=semDias(),t=todayS(),n=habCuenta(x,dias),o=objById(x.obj);
 return `<div class="hab"><div class="hh"><b>${esc(x.nombre)}</b><span class="tag${n>=+x.meta?' o':''}">${n}/${esc(x.meta)}</span><button type="button" class="x" data-act="del" data-c="habitos" data-id="${esc(x.id)}" aria-label="Borrar ${esc(x.nombre)}">✕</button></div>${o?`<span class="tag ob">${esc(corto(o.texto,40))}</span>`:''}${habDet(x)?`<p class="note">${esc(habDet(x))}</p>`:''}`+
  `<div class="hdots">${dias.map((s,i)=>{const on=!!(x.hechos&&x.hechos[s]);return `<button type="button" class="hd${s===t?' hoy':''}" data-act="hTog" data-id="${esc(x.id)}" data-d="${s}" aria-pressed="${on}" ${s>t?'disabled':''} aria-label="${DCORTO[i]} ${+s.slice(8)}: ${on?'hecho':'sin hacer'}">${DCORTO[i]}</button>`}).join('')}</div>${esPreg(x)&&Object.keys(x.resp||{}).length?`<details class="agmas"><summary class="note" style="cursor:pointer">Mis respuestas</summary><ul class="list" style="margin-top:8px">${Object.keys(x.resp).sort().reverse().slice(0,14).map(k=>`<li><span class="tag">${esc(fechaCorta(k))}</span><span class="grow">${esc(x.resp[k])}</span></li>`).join('')}</ul></details>`:''}${habForm(x)}</div>`}
/* vision board: fotos y frases del año, guardadas en tu perfil (las fotos van aparte, como las demás) */
const VBC=['var(--pink)','var(--oliveL)','var(--orangeL)','#d9ccf2','#cfd8f3','var(--blush)'];
function vbList(){return Array.isArray(S.perfil.vision)?S.perfil.vision:[]}
function vbSet(l){return setPerfil({...S.perfil,vision:l})}
function vbTile(x,i){const r=[-2,1.5,-1,2,-1.5,1][i%6],del=`<button type="button" class="x" data-act="vbDel" data-id="${esc(x.id)}" aria-label="Sacar del vision board">✕</button>`;
 if(x.tipo==='foto'){const k='vb-'+x.id,v=fotoState(k);
  const img=okSrc(v)?`<img src="${v}" alt="${esc(x.t||'Foto del vision board')}">`:v===undefined?'<span class="vbph">Cargando…</span>':`<button type="button" class="vbph" data-act="foto" data-k="${esc(k)}">+ Elegí la foto</button>`;
  return `<figure class="tile pol" style="--r:${r}deg">${img}${x.t?`<figcaption>${esc(x.t)}</figcaption>`:''}${del}</figure>`}
 return `<div class="tile frase" style="--r:${r}deg;background:${VBC[(+x.bg||0)%VBC.length]}"><p>${esc(x.t)}</p>${del}</div>`}
function vbFoto(){vbNueva=newId();fotoKey='vb-'+vbNueva;fIn.click()}
async function vbDel(id){const x=vbList().find(o=>o.id===id);if(!x)return;
 if(x.tipo==='foto'&&!confirm('¿Saco esta foto del vision board?'))return;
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
let agV='dia';try{const v=localStorage.getItem('agenda-vista');if(v==='dia'||v==='semana'||v==='mes')agV=v}catch(e){}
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
function diaHTML(s){const d=parse(s);
 return `<section class="sheet dia${s===todayS()?' today':''}" data-u="${s}"><header class="dia-h"><span class="dbig">${d.getDate()}</span><div><b>${esc(cap1(DIAS[d.getDay()]))}</b><small>${MESES[d.getMonth()]} ${d.getFullYear()}</small></div></header>`+
  `<div class="dia-g"><div class="dia-c"><span class="ht s">En el calendario</span><ul class="list" data-list="${s}" data-only="e" data-full="1"></ul></div>`+
  `<div class="dia-c"><span class="ht s">Para hacer</span><ul class="list" data-list="${s}" data-only="t" data-full="1"></ul>${addInput(s,'d-'+s,'+ Anotá una tarea')}</div></div></section>`}
function mesHTML(m){const y=m.getFullYear(),mo=m.getMonth(),t=todayS(),last=new Date(y,mo+1,0).getDate();
 const lead=(m.getDay()+6)%7,cells=Math.ceil((lead+last)/7)*7;
 let g=DCORTO.map(x=>`<div class="dn" aria-hidden="true">${x}</div>`).join('');
 for(let i=0;i<cells;i++){const n=i-lead+1;
  if(n<1||n>last)g+='<div class="dc out" aria-hidden="true"></div>';
  else{const s=ymd(new Date(y,mo,n));
   g+=`<div class="dc${s===t?' today':''}" data-d="${s}"><button type="button" class="dnum" data-act="agDia" data-d="${s}" aria-label="Abrir el ${esc(diaLargo(s))}"><span>${n}</span><span class="cnt" data-cnt="${s}"></span></button><ul class="list dl" data-list="${s}"></ul>${addInput(s,'m-'+s,'+')}</div>`}}
 return `<section class="mcal" data-u="${y}-${pad(mo+1)}"><header class="mcal-h"><small>${pad(mo+1)}/${y}</small><h2 class="mname">${MESES[mo]}</h2></header><div class="mgrid">${g}</div></section>`}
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
 return `<section class="swk" data-u="${k}"><header class="swk-h"><span class="ht s">Semana ${n}</span><p class="qhand">${esc(PREG[(n-1)%PREG.length])}</p></header>${hg}<div class="swk-g">${g}</div>`+
  `<div class="swk-x"><div class="swk-p"><span class="ht s">Prioridades de la semana</span><ul class="list" data-prio="${k}"></ul><form class="dadd" data-form="prio" data-w="${k}"><input name="texto" data-k="pr-${k}" placeholder="+ Sumá una prioridad" aria-label="Sumar una prioridad de la semana del ${rango}" autocomplete="off" enterkeyhint="done"></form></div>`+
  `<div class="swk-p"><span class="ht s">Notas de la semana</span><textarea data-notas="${k}" data-k="no-${k}" aria-label="Notas de la semana del ${rango}" style="min-height:110px"></textarea></div>`+
  `<div class="swk-p swk-rev" data-rev-box="${k}"><span class="ht s">Cierre de la semana</span><p class="note" data-rstat="${k}"></p><textarea data-rev="${k}" data-k="rv-${k}" aria-label="Cierre de la semana del ${rango}" placeholder="¿Qué salió bien? ¿Qué no? ¿Qué cambio la semana que viene?" style="min-height:90px"></textarea><button type="button" class="ghost sm" data-act="pasarAtr" style="justify-self:start">Pasar lo atrasado a hoy</button></div></div></section>`}
function agIdx(){const m={};const g=k=>m[k]||(m[k]={t:[],e:[]});
 S.tareas.forEach(x=>{if(x.fecha)g(x.fecha).t.push(x)});S.eventos.forEach(x=>{if(x.fecha)g(x.fecha).e.push(x)});
 Object.values(m).forEach(v=>{v.e.sort((a,b)=>(a.desde||'').localeCompare(b.desde||''));v.t.sort((a,b)=>(a.hecha-b.hecha)||(a.hora||'99').localeCompare(b.hora||'99')||((a.creado||0)-(b.creado||0)))});return m}
function itemsHTML(v,full,only){if(!v)return'';
 const es=only==='t'?[]:only==='nohr'?v.e.filter(e=>!e.desde):v.e,ts=only==='e'?[]:only==='nohr'?v.t.filter(x=>!x.hora):v.t;
 const ev=es.map(e=>[e.desde||'',`<li class="evi" style="--c:${evColor(e)}"><span class="hr">${e.desde?esc(e.desde)+(full&&e.hasta?'–'+esc(e.hasta):''):'todo el día'}</span><span class="grow"><strong>${esc(e.titulo)}</strong>${full&&e.lugar?`<br><span class="muted">${esc(e.lugar)}</span>`:''}</span>${full?avisoTag(e)+calBtn(e,'mini','Pasar a Calendar','En Calendar'):''}<button type="button" class="x" data-act="del" data-c="eventos" data-id="${esc(e.id)}" aria-label="Borrar ${esc(e.titulo)}">✕</button></li>`]);
 const ta=ts.map(x=>[x.hecha?'~':x.hora||'99',`<li class="${x.hecha?'done':''}"><input type="checkbox" class="chk" data-act="tToggle" data-id="${esc(x.id)}" ${x.hecha?'checked':''} aria-label="Marcar hecha: ${esc(x.texto)}">${x.hora?`<span class="hr">${esc(x.hora)}</span>`:''}${tareaTxt(x)}${full?objTag(x)+avisoTag(x):''}<button type="button" class="x" data-act="del" data-c="tareas" data-id="${esc(x.id)}" aria-label="Borrar ${esc(x.texto)}">✕</button></li>`]);
 return ev.concat(ta).map((o,i)=>[o,i]).sort((p,q)=>p[0][0].localeCompare(q[0][0])||p[1]-q[1]).map(o=>o[0][1]).join('')}
const VACIO={e:'Nada agendado este día.',t:'Nada para hacer todavía.'};
const hmin=h=>{const m=/^(\d{1,2}):(\d{2})/.exec(h||'');return m?+m[1]*60+ +m[2]:null};
function hcolHTML(v){if(!v)return'';const it=[];
 v.e.forEach(e=>{const a=hmin(e.desde);if(a===null)return;let b=hmin(e.hasta);if(b===null||b<=a)b=a+60;it.push({a,b,h:`<button type="button" class="hb ev" style="--c:${evColor(e)}" data-act="agDia" data-d="${esc(e.fecha)}" title="${esc(e.titulo)}"><b>${esc(e.desde)}</b> ${esc(e.titulo)}</button>`})});
 v.t.forEach(x=>{const a=hmin(x.hora);if(a===null)return;it.push({a,b:a+30,h:`<button type="button" class="hb ta${x.hecha?' done':''}" data-act="tEdit" data-id="${esc(x.id)}" title="${esc(x.texto)}"><b>${esc(x.hora)}</b> ${esc(x.texto)}</button>`})});
 it.sort((p,q)=>p.a-q.a);const lanes=[];it.forEach(o=>{let i=lanes.findIndex(f=>f<=o.a);if(i<0){i=lanes.length;lanes.push(0)}lanes[i]=o.b;o.l=i});
 const n=Math.max(1,lanes.length),lo=HINI*60,hi=HFIN*60;
 return it.map(o=>{const a=Math.min(Math.max(o.a,lo),hi-30),b=Math.min(Math.max(o.b,a+30),hi);
  return o.h.replace('<button ',`<button style="top:${(a-lo)/60*HPX}px;height:${Math.max(22,(b-a)/60*HPX-2)}px;left:calc(${o.l*100/n}% + 2px);width:calc(${100/n}% - 4px)" `)}).join('')}
function agFill(){const b=$('#agBody');if(!b)return;const idx=agIdx();
 b.querySelectorAll('[data-list]').forEach(ul=>{const o=ul.dataset.only;let h=itemsHTML(idx[ul.dataset.list],ul.dataset.full==='1',o);if(!h&&VACIO[o])h=`<li class="vacio">${VACIO[o]}</li>`;if(ul._h!==h){ul.innerHTML=h;ul._h=h}});
 b.querySelectorAll('[data-hcol]').forEach(el=>{const h=hcolHTML(idx[el.dataset.hcol]);if(el._h!==h){el.innerHTML=h;el._h=h}});
 b.querySelectorAll('[data-cnt]').forEach(el=>{const v=idx[el.dataset.cnt];const n=v?v.e.length+v.t.filter(x=>!x.hecha).length:0;const tx=n?String(n):'';if(el.textContent!==tx)el.textContent=tx});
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
 if(atr)tx+='. Quedaron '+atr+' sin hacer';return tx+'.'+paSemana(k,fin)}
function agBuild(){const b=$('#agBody');delete $('#aFecha').dataset.tocada;agKey=agV+'|'+agCur+'|'+todayS();const d=parse(agCur);
 b.innerHTML=agV==='dia'?diaHTML(agCur):agV==='semana'?semHTML(monday(d)):mesHTML(new Date(d.getFullYear(),d.getMonth(),1));
 b.className='ag-'+agV;$$('#agVista button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===agV));
 $('#agTit').textContent=agTitulo();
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
   El plan y la lista de cada semana se guardan en semanas, con la clave 'comida-' y el lunes (ej. comida-2026-12-14). */
const SENTIR=['Con energía','Bien','Con pesadez','Con hambre todavía'];
const PLAN_M=['Almuerzo','Cena'];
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
 // plan
 const p=planDe(d),plan=p.plan||{},ds=semDias(d),hoy=todayS();
 const lun=parse(ds[0]),dom=parse(ds[6]);$('#cPlanT').textContent='Plan de la semana del '+lun.getDate()+(lun.getMonth()!==dom.getMonth()?' de '+MESES[lun.getMonth()]:'')+' al '+dom.getDate()+' de '+MESES[dom.getMonth()];
 const tb=$('#cPlan');if(tb.dataset.k!==planKey(d)){tb.dataset.k=planKey(d);
  tb.innerHTML=ds.map(x=>{const dd=parse(x);return `<div class="cplan-d${x===hoy?' hoy':''}"><b>${DIAS[dd.getDay()].slice(0,3)} ${dd.getDate()}</b>${PLAN_M.map(m=>`<input data-plan="${x}|${m}" placeholder="${m}" maxlength="80" aria-label="${m} del ${DIAS[dd.getDay()]} ${dd.getDate()}">`).join('')}</div>`}).join('')}
 tb.querySelectorAll('input[data-plan]').forEach(i=>{if(document.activeElement===i)return;const [x,m]=i.dataset.plan.split('|');const v=(plan[x]||{})[m]||'';if(i.value!==v)i.value=v});
 // compras
 const cm=p.compras||[];$('#cCompras').innerHTML=cm.length?cm.map((x,i)=>`<li><input type="checkbox" class="chk" data-act="cCompra" data-i="${i}" ${x.h?'checked':''} aria-label="Ya lo compré: ${esc(x.t)}"><span class="grow" style="${x.h?'text-decoration:line-through;opacity:.55':''}">${esc(x.t)}</span><button type="button" class="x" data-act="cCompraDel" data-i="${i}" aria-label="Sacar ${esc(x.t)}">✕</button></li>`).join(''):'<li class="empty">La lista está vacía</li>';
 $('#cComprasLimpiar').style.display=cm.some(x=>x.h)?'':'none'}
document.addEventListener('click',ev=>{const b=ev.target.closest('#cSentir button,[data-act=cRep],[data-act=cCompra],[data-act=cCompraDel],#cComprasLimpiar');if(!b)return;
 const f=$('#cFecha').value||todayS(),d=parse(f),fm=document.querySelector('[data-form=comida]');
 if(b.closest('#cSentir')){cSentir=cSentir===b.dataset.s?'':b.dataset.s;renderComidaExtra(f);return}
 const a=b.dataset.act;
 if(a==='cRep'){const x=frecuentes()[+b.dataset.i];if(!x)return;fm.elements.que.value=x.que;fm.elements.casera.checked=x.casera*2>=x.n;fm.elements.que.focus();return}
 const cm=[...(planDe(d).compras||[])];
 if(a==='cCompra'){const i=+b.dataset.i;if(!cm[i])return;cm[i]={...cm[i],h:b.checked};setPlan(d,{compras:cm});renderComidaExtra(f)}
 else if(a==='cCompraDel'){cm.splice(+b.dataset.i,1);setPlan(d,{compras:cm});renderComidaExtra(f)}
 else if(b.id==='cComprasLimpiar'){setPlan(d,{compras:cm.filter(x=>!x.h)});renderComidaExtra(f)}});
document.addEventListener('input',ev=>{const i=ev.target;if(!i.matches||!i.matches('input[data-plan]'))return;const f=$('#cFecha').value||todayS(),d=parse(f);
 const [x,m]=i.dataset.plan.split('|');const plan={...(planDe(d).plan||{})};plan[x]={...(plan[x]||{}),[m]:i.value};setPlan(d,{plan})});
document.addEventListener('submit',ev=>{const fm=ev.target;if(fm.dataset.form!=='compra')return;ev.preventDefault();ev.stopImmediatePropagation();
 const f=$('#cFecha').value||todayS(),d=parse(f);const items=String(fm.elements.t.value||'').split(/[,\n]/).map(x=>x.trim()).filter(Boolean).map(x=>({t:x.slice(0,80),h:false}));
 if(!items.length)return;setPlan(d,{compras:[...(planDe(d).compras||[]),...items]});fm.elements.t.value='';renderComidaExtra(f)},true);
function renderComida(){const f=$('#cFecha').value||todayS();const d=parse(f);
 $('#cTitle').textContent=DIAS[d.getDay()]+' '+d.getDate()+' de '+MESES[d.getMonth()];
 const mon=monday(d);let h='';for(let i=0;i<7;i++){const x=new Date(mon);x.setDate(mon.getDate()+i);const s=ymd(x);const n=S.comida.filter(c=>c.fecha===s).length;
  h+=`<span role="button" tabindex="0" data-act="cDay" data-d="${s}" class="${s===f?'now':''}" style="cursor:pointer;aspect-ratio:auto;padding:8px 0"><small style="font-weight:500">${DIAS[x.getDay()].slice(0,2)}</small>${x.getDate()}<small style="font-weight:500">${n?n+' anot.':''}</small></span>`}
 $('#cWeek').innerHTML=h;
 const ord=['Desayuno','Almuerzo','Merienda','Cena','Colación'];
 const l=S.comida.filter(c=>c.fecha===f).sort((a,b)=>ord.indexOf(a.momento)-ord.indexOf(b.momento));
 $('#listComida').innerHTML=l.length?l.map(c=>`<li><span class="tag">${esc(c.momento)}</span><span class="grow">${esc(c.que)}${c.casera?' <span class="tag o" style="font-size:11px;padding:1px 8px">casera</span>':''}${c.sentir||c.nota?`<br><span class="muted">${esc([c.sentir,c.nota].filter(Boolean).join(' · '))}</span>`:''}</span>${fotoMini('comida-'+c.id)}<button class="x" data-act="del" data-c="comida" data-id="${esc(c.id)}" aria-label="Borrar">✕</button></li>`).join(''):'<li class="empty">Nada anotado este día</li>';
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
  return `<div class="r"><span>${esc(k)}</span><span class="t"><i style="width:${(v/mx*100).toFixed(1)}%;${pc>=1?'background:#c4452f':pc>=.8?'background:var(--orange)':''}"></i></span><span class="amt">${money(v)}${tp?`<small class="muted"> de ${money(tp)}</small>`:''}</span></div>`}).join(''):'<p class="empty">Todavía no hay gastos este mes</p>';
 const li=x=>{const o=x.tipo==='ahorro'&&objById(x.obj),amt=esUSD(x)?usd(x.monto):money(x.monto);
  return `<li><span class="grow">${esc(x.desc)}<br><span class="muted">${esc(fechaCorta(x.fecha))} · ${esc(x.tipo==='ahorro'?'Ahorro'+(o?' para '+corto(o.texto,30):''):x.cat||'')}${esc(+x.cuotas>1?' · en '+x.cuotas+' cuotas de '+money(x.monto/x.cuotas):'')}${esUSD(x)?' · '+esc(BILL[billDe(x)].n):''}${x.c==='compartido'?' · compartido':''}</span></span><span class="amt ${x.tipo==='ingreso'?'in':''}">${x.tipo==='ingreso'?'+':x.tipo==='ahorro'?'→ ':'−'}${amt}</span><button class="x" data-act="del" data-c="${x.c}" data-id="${esc(x.id)}" aria-label="Borrar">✕</button></li>`};
 const ord=all.sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||''));
 $('#listPlata').innerHTML=ord.length?ord.map(li).join(''):'<li class="empty">Sin movimientos</li>';
 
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
function renderAjustes(){renderFondo();renderCal();renderAvisos();$('#logout').style.display=mode==='db'?'inline-flex':'none';const f=document.querySelector('[data-form=perfil]');['nombre','panelNombre','panelUrl'].forEach(k=>{if(document.activeElement!==f.elements[k])f.elements[k].value=S.perfil[k]||''});
 $('#privTxt').textContent=mode==='db'?'Entraste con '+(email||'tu cuenta')+'. Todo lo que anotás es privado: lo único que ven otras personas son los gastos que compartís con su mail.':'Estás en modo prueba: los datos quedan solo en este navegador y no se sincronizan.'}

function renderAll(){const n=nombre();$('#coverName').textContent=n?'de '+n:'de puño y letra';
 const pu=S.perfil.panelUrl;const pt=$('#panelTop');
 if(pu&&/^https:\/\//i.test(pu)){pt.href=pu;pt.target='_blank';pt.rel='noopener';pt.textContent=(S.perfil.panelNombre||'Mi panel')+' ↗';pt.classList.remove('vacio')}else{pt.href='#ajustes';pt.removeAttribute('target');pt.textContent='Sumar mi panel';pt.classList.add('vacio')}
 renderHoy();renderHoyMas();renderAgenda();renderMetas();renderComida();renderPlata();renderMarcas();renderMeses();renderAjustes()}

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
  h+=`<span class="ht s">Topes del mes</span><div class="bars">${rows.map(r=>{const p=r.v/r.t;return `<div class="r"><span>${esc(r.k)}</span><span class="t"><i style="width:${Math.min(100,p*100).toFixed(1)}%;${p>=1?'background:#c4452f':p>=.8?'background:var(--orange)':''}"></i></span><span class="amt">${money(r.v)}<small class="muted"> de ${money(r.t)}</small></span></div>`}).join('')}</div>`}
 // metas con número
 const ms=objActivos().filter(o=>+o.meta>0).sort((a,b)=>(b.foco?1:0)-(a.foco?1:0)).slice(0,4);
 if(ms.length&&typeof numVal==='function'){h+=`<span class="ht s">Cómo van tus metas</span><div class="objs">${ms.map(o=>{const v=numVal(o),pct=Math.min(100,Math.round(v/+o.meta*100));
  return `<div><p class="note" style="color:var(--ink);margin-bottom:4px"><b>${esc(corto(o.texto,40))}</b> · ${esc(numFmt(o,v))} de ${esc(numFmt(o,+o.meta))}</p><div class="prog" role="img" aria-label="${pct}%"><i style="width:${pct}%;background:var(--orange)"></i></div></div>`}).join('')}</div>`}
 if(box._h!==h){box.innerHTML=h;box._h=h}}
let qK='tarea';
function qKind(k){qK=['tarea','gasto','ingreso','comida'].includes(k)?k:'tarea';const f=qDlg.querySelector('form');const plata=qK==='gasto'||qK==='ingreso';
 $$('#qKind button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===qK));
 $('#qT').textContent=qK==='gasto'?'Anotar un gasto':qK==='ingreso'?'Anotar un ingreso':qK==='comida'?'Anotar una comida':'Anotar rápido';
 const ph=qK==='gasto'?'Ej: 4500 café':qK==='ingreso'?'Ej: 50000 diseño para Pump':qK==='comida'?'Qué comiste':'Qué tenés que hacer';$('#qTexto').placeholder=ph;$('#qTexto').setAttribute('aria-label',ph);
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
 else{const o={fecha:todayS(),momento:MOMS.includes(f.elements.qMomento.value)?f.elements.qMomento.value:momentoAhora(),que:texto.slice(0,200),nota:''};if(f.elements.qCasera.checked)o.casera=true;
  await add('comida',o);qClose();toast('Comida anotada')}},true);

/* ---------- gasto o ingreso en una línea: "4500 café", "+50000 sueldo" ----------
   Saca el monto del texto y elige la categoría: primero la que usaste antes para lo mismo,
   después la de algo parecido, después por palabras conocidas. Si no sabe, Otros. */
const CAT_KW={Comida:['cafe','super','supermercado','almuerzo','cena','desayuno','merienda','delivery','rappi','pedidosya','verduleria','carniceria','panaderia','kiosco','helado','pizza','sushi','empanadas','comida','dietetica','chino','mercado'],
 Transporte:['uber','taxi','cabify','didi','nafta','sube','colectivo','subte','tren','peaje','estacionamiento','remis','combustible'],
 Casa:['alquiler','expensas','luz','gas','agua','internet','wifi','limpieza','abl','edesur','edenor','metrogas','aysa','telefono','celular'],
 Salud:['farmacia','medico','medica','dentista','psicologa','psicologo','terapia','prepaga','remedio','remedios','osde','analisis','kinesio'],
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
 const ws=palabras(d);if(ws.length){h=prev.find(x=>{const xs=palabras(x.desc);return ws.some(w=>xs.includes(w))});if(h)return h.cat}
 const toks=d.split(/[^a-z0-9]+/);for(const c in KW)if(KW[c].some(k=>toks.includes(k)))return c;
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
const FRENOS=[['inicio','No sé por dónde empezar','Escribí solo lo primero que harían tus manos: abrir, buscar, escribir un renglón.','achicar'],
 ['grande','Es muy grande','Cortalo hasta que entre en 5 minutos.','achicar'],
 ['perfecto','Quiero que salga perfecto','Hacé una versión fea a propósito. Después se corrige.','diez'],
 ['distrae','Me distraigo','Dejá el celular en otro cuarto y poné 10 minutos.','diez'],
 ['energia','Me falta energía','Probá solo 2 minutos. Si después querés cortar, cortás.','dos'],
 ['aburre','Me aburre','Juntalo con algo que te guste: música, un mate, otro lugar.','diez'],
 ['tiempo','Hoy no tengo tiempo','Pasalo a mañana, con hora y lugar.','manana'],
 ['importa','Ya no me importa','Soltarlo también es decidir. No se borra: queda en pendientes, sin día.','soltar']];
const freno=k=>FRENOS.find(f=>f[0]===k);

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
 frena:d=>['¿Qué suele frenarte?',`<p class="note">Tocá todas las que te pasen. Cuando te trabes, la agenda te va a proponer algo para esa.</p><div class="seg chips">${FRENOS.filter(f=>f[0]!=='importa').map(f=>anChip(f[1],'fr',`data-k="${f[0]}"`,(d.frena||[]).includes(f[0]))).join('')}</div>`+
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

/* ---------- un paso a la vez ----------
   Colección pasos: {fecha, texto, tarea (id), hora, donde, estado: ''|'hecho'|'suelto', ini, min, trabas:[{m,t}]}.
   Cada día elegís una cosa, la hacés chiquita, le ponés cuándo y dónde, y arrancás con unos minutos.
   Si te trabás, propone algo según qué lo frena. Si pasaron días, se vuelve a empezar sin arrastrar lo atrasado. */
let pa={m:''},paUndo=null,paTick=null;
const paHoy=()=>S.pasos.filter(p=>p.fecha===todayS()).sort((a,b)=>(a.creado||0)-(b.creado||0));
const paAct=()=>paHoy().find(p=>!p.estado);
const paTarea=p=>p&&p.tarea?S.tareas.find(t=>t.id===p.tarea):null;
function paDias(){const t=todayS();let u='';const v=s=>{if(s&&s<=t&&s>u)u=s};S.tareas.forEach(x=>x.hecha&&v(x.hechaEl));S.habitos.forEach(h=>Object.keys(h.hechos||{}).forEach(v));S.pasos.forEach(p=>p.estado==='hecho'&&v(p.fecha));
 return u?Math.round((parse(t)-parse(u))/864e5):0}
function paCand(){const t=todayS(),out=[],vis=new Set(),lim=new Date();lim.setDate(lim.getDate()-10);const l=ymd(lim);
 const sum=(x,p)=>{const k=x?x.id:'p'+p.id;if(vis.has(k)||out.length>=4)return;vis.add(k);out.push(x?{id:x.id,t:x.texto,p:p?p.texto:'',pid:p?p.id:''}:{t:p.texto,p:p.texto,pid:p.id})};
 S.pasos.filter(p=>!p.estado&&p.fecha<t&&p.fecha>=l).sort((a,b)=>b.fecha.localeCompare(a.fecha)).slice(0,1).forEach(p=>{const x=paTarea(p);if(!x||!x.hecha)sum(x,p)});
 const pend=S.tareas.filter(x=>!x.hecha);pend.filter(x=>x.foco===t).forEach(x=>sum(x));
 const ob=enFoco().map(o=>o.id);ob.forEach(o=>pend.filter(x=>x.obj===o&&(!x.fecha||x.fecha<=t)).sort((a,b)=>(a.fecha||'9').localeCompare(b.fecha||'9')).slice(0,1).forEach(x=>sum(x)));
 pend.filter(x=>x.fecha===t).forEach(x=>sum(x));pend.filter(x=>x.dejo).sort((a,b)=>(a.creado||0)-(b.creado||0)).forEach(x=>sum(x));
 atrasadas().sort((a,b)=>(a.fecha||a.semana).localeCompare(b.fecha||b.semana)).forEach(x=>sum(x));return out}
const paFin=p=>p.ini?+p.ini+(+p.min||10)*60000:0;
const paReloj=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return pad(Math.floor(s/60))+':'+pad(s%60)};
const paB=(t,a,x,c)=>`<button type="button" class="${c||''}" data-pa="${a}" ${x||''}>${esc(t)}</button>`;
function paHTML(){const p=paAct(),hechos=paHoy().filter(x=>x.estado==='hecho'),tag=t=>`<span class="tag o">${t}</span>`;
 if(pa.m==='cerrar'){const x=S.tareas.find(t=>t.id===pa.tarea);if(x&&!x.hecha)return tag('Paso hecho')+(pa.falta?`<span class="v">¿Cuál es el próximo pedacito?</span><input data-pai="prox" value="${esc(pa.prox||'')}" maxlength="140" placeholder="Así mañana ya sabés por dónde seguir" aria-label="Próximo pedacito" autocomplete="off"><div class="row pa-b">${paB('Dejarlo para mañana','prox')}${paB('Ahora no','volver','','ghost')}</div>`:`<span class="v">¿Con eso quedó lista “${esc(corto(x.texto,60))}”?</span><div class="row pa-b">${paB('Sí, lista','lista')}${paB('Todavía falta','falta','','ghost')}</div>`)}
 if(p&&pa.m==='traba'){const f=pa.f&&freno(pa.f),mias=(anDoc().frena||[]),st=(anDoc().siTraba||'').trim();
  if(!f)return tag('Me trabé')+`<span class="v">¿Qué lo está frenando?</span>${st?`<p class="note" style="color:var(--ink)">Tu plan: cuando me trabe, voy a ${esc(st)}</p>`:''}<div class="seg chips">${FRENOS.slice().sort((a,b)=>mias.includes(b[0])-mias.includes(a[0])).map(x=>paB(x[1],'freno',`data-k="${x[0]}"`)).join('')}</div>${paB('Volver al paso','volver','','ghost sm')}`;
  const ach=f[3]==='achicar'||pa.ach;
  return tag(esc(f[1]))+`<span class="v">${esc(f[2])}</span>`+(ach?`<input data-pai="chico" value="${esc(pa.chico||'')}" maxlength="140" placeholder="Más chiquito que: ${esc(corto(p.texto,40))}" aria-label="Un pedacito más chico" autocomplete="off"><div class="row pa-b">${paB('Empezar con eso','achicar')}</div>`:
   `<div class="row pa-b">${f[3]==='diez'?paB('Empezar 10 minutos','ini','data-n="10"'):f[3]==='dos'?paB('Empezar 2 minutos','ini','data-n="2"'):f[3]==='manana'?paB('Pasarlo a mañana','manana'):paB('Soltarlo','soltar')}</div>`)+
   `<div class="seg chips pa-o">${ach?'':paB('Hacerlo más chico','ach')}${f[3]==='manana'?'':paB('Mañana','manana')}${f[3]==='soltar'?'':paB('Soltarlo','soltar')}${paB('Volver','volver')}</div>`}
 if(p){const x=paTarea(p),de=x&&nrm(x.texto)!==nrm(p.texto)?`<p class="note" style="color:var(--ink)">Para: ${esc(x.texto)}</p>`:'';
  if(p.ini){const r=paFin(p)-Date.now();if(r>0)return tag('En marcha')+`<span class="v">${esc(p.texto)}</span><span class="pa-r" id="paR" role="timer">${paReloj(r)}</span>${de}<div class="row pa-b">${paB('Ya está','hecho')}${paB('Me trabé','traba','','ghost')}</div>`;
   return tag('Se cumplió el tiempo')+`<span class="v">Ya arrancaste, que era lo que costaba.</span><p class="note" style="color:var(--ink)">${esc(p.texto)}</p><div class="row pa-b">${paB('Ya está','hecho')}${paB('Sigo 10 más','ini','data-n="10"','ghost')}</div><div class="seg chips pa-o">${paB('Lo sigo después','pausa')}${paB('Me trabé','traba')}</div>`}
  const cu=[p.hora?'A las '+p.hora:'Hoy',p.donde||''].filter(Boolean).join(', ');
  return tag('Tu paso de hoy')+`<p class="note" style="color:var(--ink)"><b>${esc(cu)}</b></p><span class="v">${esc(p.texto)}</span>${de}<div class="row pa-b">${paB('Empezar 10 minutos','ini','data-n="10"')}${paB('Ya está','hecho','','ghost')}</div><div class="seg chips pa-o">${paB('Me trabé','traba')}${paB('Cambiarlo','cambiar')}</div>`}
 if(pa.m==='armar'){const ds=[...new Set(S.pasos.slice().reverse().map(x=>(x.donde||'').trim()).filter(Boolean))].slice(0,3);
  return tag('Hacelo chiquito')+`<p class="note" style="color:var(--ink)">${esc(pa.t)}</p><label>¿Cuál es el primer pedacito? Que entre en 10 minutos<input data-pai="txt" value="${esc(pa.txt||'')}" maxlength="140" placeholder="Ej: abrir el archivo y escribir un renglón" autocomplete="off"></label>
   <div class="seg" role="group" aria-label="Cuándo">${paB('Ahora','cu','data-k="ya" aria-pressed="'+(pa.cu!=='luego')+'"')}${paB('Más tarde','cu','data-k="luego" aria-pressed="'+(pa.cu==='luego')+'"')}</div>
   <div class="row">${pa.cu==='luego'?`<label>¿A qué hora?<input type="time" data-pai="hora" value="${esc(pa.hora||'')}"></label>`:''}<label>¿Dónde?<input data-pai="donde" value="${esc(pa.donde||'')}" maxlength="60" placeholder="Ej: en el escritorio" autocomplete="off"></label></div>
   ${ds.length?`<div class="seg chips pa-o">${ds.map(x=>paB(x,'donde',`data-k="${esc(x)}"`)).join('')}</div>`:''}${pa.cu==='luego'&&avisosOk()?`<label class="pa-av"><input type="checkbox" class="chk" data-pai="avisar" ${pa.avisar?'checked':''}> Avisarme a esa hora</label>`:''}
   <div class="row pa-b">${paB(pa.cu==='luego'?'Listo':'Empezar 10 minutos','guardar')}${paB('Volver','volver','','ghost')}</div>`}
 if(hechos.length&&pa.m!=='elegir')return tag('Paso de hoy hecho')+`<span class="v">${esc(hechos[hechos.length-1].texto)} ✓</span><p class="note" style="color:var(--ink)">${hechos.length>1?'Ya van '+hechos.length+' hoy. ':''}Con esto alcanza. Si te quedan ganas, sumá otro.</p>${paB('Otro pasito','elegir','','ghost sm')}`;
 const c=paCand(),dd=paDias(),na=atrasadas().length,vuelta=dd>=3&&!hechos.length;
 return tag(vuelta?'Volver a empezar':'Un paso a la vez')+`<span class="v">${vuelta?'Hoy arrancás de nuevo, con una sola cosa.':hechos.length?'¿Cuál es el próximo?':'¿Qué querés mover hoy?'}</span>`+
  (c.length?`<div class="an-op pa-c">${c.map((x,i)=>`<button type="button" data-pa="cand" data-i="${i}"><b>${esc(corto(x.t,80))}</b>${x.p&&nrm(x.p)!==nrm(x.t)?`<span>Quedaste en: ${esc(corto(x.p,60))}</span>`:''}</button>`).join('')}</div>`:'')+
  `<div class="an-add"><input data-pai="libre" value="${esc(pa.libre||'')}" maxlength="140" placeholder="${c.length?'Otra cosa':'Una cosa que quieras hacer'}" aria-label="Escribir otra cosa" enterkeyhint="done" autocomplete="off"><button type="button" class="sm" data-pa="libre">Elegir</button></div>`+
  (paUndo?`<p class="note" style="color:var(--ink)">${paUndo.length===1?'Dejé 1 tarea en pendientes, sin día.':'Dejé '+paUndo.length+' tareas en pendientes, sin día.'} <button type="button" class="tlink" style="text-decoration:underline;display:inline" data-pa="undo">Deshacer</button></p>`:na>=(vuelta?1:4)?`${paB(na===1?'Dejar lo atrasado en pendientes':'Dejar las '+na+' atrasadas en pendientes','despejar','','ghost sm')}`:'')}
function renderPaso(fuerza){const box=$('#hoyPaso');if(!box)return;const a=document.activeElement;
 if(!fuerza&&a&&box.contains(a)&&a.matches('input'))return;
 const h=paHTML();if(box._h!==h){box.innerHTML=h;box._h=h}
 clearInterval(paTick);const p=paAct();if(p&&p.ini&&!pa.m&&paFin(p)>Date.now())paTick=setInterval(()=>{const q=paAct(),r=q?paFin(q)-Date.now():0,el=$('#paR');if(el&&r>0)el.textContent=paReloj(r);else{clearInterval(paTick);renderPaso()}},500)}
function paVer(m,o){pa={m:m||'',...(o||{})};renderPaso(true)}
const paTraba=(p,k)=>patch('pasos',p.id,{trabas:[...(p.trabas||[]),{m:k,t:Date.now()}].slice(-20)});
async function paGuardar(){const hoy=todayS(),u=pa,txt=(u.txt||'').trim()||u.t,luego=u.cu==='luego',hora=luego?u.hora||'':'';if(luego&&!hora){toast('Elegí una hora');return}
 let av=null;if(luego&&u.avisar&&avisosOk()){av=avisoTarea(hoy,hora);if(!(av>Date.now())){toast('Esa hora ya pasó: elegí otra');return}}
 pa={m:''};const lugar=focoHoy().length<MAXFOCO;let tid=u.id;const x=tid&&S.tareas.find(t=>t.id===tid);
 if(x){const q={};if(!x.fecha||x.fecha<hoy){q.fecha=hoy;q.semana='';if(x.hora&&!hora)q.hora=''}if(hora&&(q.fecha||x.fecha)===hoy)q.hora=hora;if(x.foco!==hoy&&lugar&&(q.fecha||x.fecha)===hoy)q.foco=hoy;if(av)q.aviso=av;if(Object.keys(q).length)await patch('tareas',x.id,q)}
 else{tid=newId();const o={id:tid,texto:u.t,fecha:hoy,hecha:false};if(hora)o.hora=hora;if(lugar)o.foco=hoy;if(av)o.aviso=av;await add('tareas',o)}
 if(u.pid)await patch('pasos',u.pid,{estado:'suelto'});
 await add('pasos',{fecha:hoy,texto:txt,tarea:tid,hora,donde:(u.donde||'').trim(),estado:'',ini:luego?null:Date.now(),min:10});
 renderPaso(true);toast(luego?'Listo: a las '+hora:'Dale, son 10 minutos')}
async function paClic(a,b){const p=paAct(),mn=manana();
 if(a==='cand'){const c=paCand()[+b.dataset.i];if(c)paVer('armar',{id:c.id,t:c.t,txt:c.p||'',pid:c.pid})}
 else if(a==='libre'){const t=(pa.libre||'').trim();if(!t){$('#hoyPaso [data-pai=libre]').focus();return}paVer('armar',{t})}
 else if(a==='cu'){pa.cu=b.dataset.k;renderPaso(true)}
 else if(a==='donde'){pa.donde=b.dataset.k;renderPaso(true)}
 else if(a==='guardar')await paGuardar();
 else if(a==='elegir')paVer('elegir');
 else if(a==='volver')paVer('');
 else if(a==='lista'){const id=pa.tarea;pa={m:''};await patch('tareas',id,{hecha:true,hechaEl:todayS()});renderPaso(true);toast('¡Bien ahí!')}
 else if(a==='falta'){pa.falta=true;renderPaso(true);const i=$('#hoyPaso [data-pai=prox]');if(i)i.focus()}
 else if(a==='prox'){const t=(pa.prox||'').trim(),id=pa.tarea;if(!t){$('#hoyPaso [data-pai=prox]').focus();return}const x=S.tareas.find(q=>q.id===id);pa={m:''};
  await add('pasos',{fecha:mn,texto:t,tarea:id,hora:'',donde:'',estado:'',ini:null,min:10});if(x&&(!x.fecha||x.fecha<=todayS()))await patch('tareas',id,{fecha:mn,semana:'',foco:'',hora:''});renderPaso(true);toast('Mañana seguís por ahí')}
 else if(a==='despejar'){const ts=atrasadas();paUndo=ts.map(t=>({id:t.id,fecha:t.fecha||'',semana:t.semana||'',hora:t.hora||'',foco:t.foco||''}));for(const t of ts)await patch('tareas',t.id,{fecha:'',semana:'',hora:'',foco:''});renderPaso(true)}
 else if(a==='undo'){const l=paUndo||[];paUndo=null;for(const {id,...o} of l)if(S.tareas.some(t=>t.id===id))await patch('tareas',id,o);renderPaso(true)}
 else if(!p)paVer('');
 else if(a==='ini'){pa={m:''};await patch('pasos',p.id,{ini:Date.now(),min:+b.dataset.n||10});renderPaso(true)}
 else if(a==='pausa'){await patch('pasos',p.id,{ini:null});renderPaso(true)}
 else if(a==='hecho'){pa=p.tarea?{m:'cerrar',tarea:p.tarea}:{m:''};await patch('pasos',p.id,{estado:'hecho'});renderPaso(true)}
 else if(a==='traba')paVer('traba');
 else if(a==='freno'){pa={m:'traba',f:b.dataset.k};await paTraba(p,b.dataset.k);renderPaso(true)}
 else if(a==='ach'){pa.ach=true;renderPaso(true)}
 else if(a==='achicar'){const t=(pa.chico||'').trim();if(!t){$('#hoyPaso [data-pai=chico]').focus();return}pa={m:''};await patch('pasos',p.id,{texto:t,ini:Date.now(),min:5});renderPaso(true)}
 else if(a==='cambiar'){const x=paTarea(p);paVer('armar',{id:x?x.id:'',t:x?x.texto:p.texto,txt:p.texto,pid:p.id,hora:p.hora,donde:p.donde,cu:p.hora?'luego':'ya'})}
 else if(a==='manana'||a==='soltar'){const x=paTarea(p),m=a==='manana';pa={m:''};await patch('pasos',p.id,m?{fecha:mn,ini:null,hora:''}:{estado:'suelto',ini:null});
  if(x&&!x.hecha&&(!x.fecha||x.fecha<=todayS()))await patch('tareas',x.id,{fecha:m?mn:'',semana:'',foco:'',hora:''});renderPaso(true);toast(m?'Pasó a mañana':'Queda en pendientes, sin día')}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-pa]');if(b)paClic(b.dataset.pa,b)});
document.addEventListener('input',ev=>{const t=ev.target,k=t.dataset&&t.dataset.pai;if(k)pa[k]=t.type==='checkbox'?t.checked:t.value});
document.addEventListener('keydown',ev=>{const k=ev.target.dataset&&ev.target.dataset.pai;if(!k||ev.key!=='Enter')return;ev.preventDefault();const a={libre:'libre',txt:'guardar',donde:'guardar',hora:'guardar',chico:'achicar',prox:'prox'}[k];ev.target.blur();if(a)paClic(a,ev.target)});
// para el cierre de la semana: pasos hechos y qué fue lo que más frenó
function paSemana(k,fin){const ps=S.pasos.filter(p=>p.fecha>=k&&p.fecha<=fin),n=ps.filter(p=>p.estado==='hecho').length,c={};ps.forEach(p=>(p.trabas||[]).forEach(t=>c[t.m]=(c[t.m]||0)+1));
 const top=Object.entries(c).sort((a,b)=>b[1]-a[1])[0],f=top&&top[1]>1?freno(top[0]):null;return(n?' Pasos chiquitos: '+n+'.':'')+(f?' Lo que más apareció: “'+f[1]+'”. Para probar: '+f[2]:'')}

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
 h+=S.habitos.slice().sort((a,b)=>(a.creado||0)-(b.creado||0)).map(x=>{const on=!!(x.hechos&&x.hechos[t]),n=habCuenta(x,dias),id=esc(x.id),tag=`<span class="tag${n>=+x.meta?' o':''}">${n}/${esc(x.meta)} esta semana</span>`,
   ay=!on&&habFrio(x)?`<small>Para retomarlo${x.mini?', alcanza con '+esc(x.mini):', hacé la versión más corta'}</small>`:habDet(x)?`<small>${esc(habDet(x))}</small>`:'';
  if(esPreg(x)){const r=(x.resp||{})[t]||'',ed=!on||di.edit===x.id;return `<li class="dq">${diM(on)}<div class="grow"><b>${esc(x.nombre)}</b>${on&&!ed?`<small>${esc(r||'Hecho')}</small>`:ay}${ed?`<div class="an-add"><input data-dii="h:${id}" value="${esc(di['h:'+x.id]??r)}" maxlength="300" placeholder="Escribí tu respuesta" aria-label="${esc(x.nombre)}" autocomplete="off" enterkeyhint="done">${diB('Anotar','resp',`data-id="${id}"`)}</div>`:''}</div>${on&&!ed?diB('Cambiar','edit',`data-id="${id}"`,'ghost sm'):''}</li>`}
  return `<li class="${on?'done':''}"><input type="checkbox" class="chk" data-act="hTog" data-id="${id}" data-d="${t}" ${on?'checked':''} aria-label="Hecho hoy: ${esc(x.nombre)}"><span class="grow">${esc(x.nombre)}${ay}</span>${tag}</li>`}).join('');
 return h}
function diTotal(g){const p=g.filter(x=>!esUSD(x)).reduce((a,x)=>a+(+x.monto||0),0),u=g.filter(esUSD).reduce((a,x)=>a+(+x.monto||0),0);return [p?money(p):'',u?usd(u):''].filter(Boolean).join(' y ')+(g.length>1?' en '+g.length+' gastos':g[0].desc?' · '+g[0].desc:'')}
function renderDiario(fuerza){const box=$('#hoyHabBox');if(!box)return;
 // en la compu va arriba de “Para hoy”; en el celular, después del paso del día
 const ref=esCel()?$('#hoyPaso'):$('#hoyTit');if(box.previousElementSibling!==ref&&!box.contains(document.activeElement))ref.after(box);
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
const FONDOS=[['crema','Crema','#ece6db'],['rosa','Rosa','#f3d5dd'],['lavanda','Lavanda','#e3daf3'],['salvia','Salvia','#dde2cc'],['celeste','Celeste','#d9e2f4'],['oscuro','Oscuro','#2b2724']];
const fondoOk=k=>FONDOS.some(f=>f[0]===k)?k:'crema';
function fondoPoner(k){k=fondoOk(k);document.documentElement.dataset.fondo=k;try{localStorage.setItem('agenda-fondo',k)}catch(e){}}
function renderFondo(){if(mode==='local'||datosListos||S.perfil.fondo)fondoPoner(S.perfil.fondo);const box=$('#fondos');if(!box)return;const a=document.documentElement.dataset.fondo||'crema';
 const h=FONDOS.map(([k,n,c])=>`<button type="button" data-fondo-k="${k}" aria-pressed="${k===a}"><i style="background:${c}"></i>${n}</button>`).join('');if(box._h!==h){box.innerHTML=h;box._h=h}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-fondo-k]');if(!b)return;if(mode==='db'&&!datosListos){toast('Estoy trayendo tus datos. Probá en un momento');return}
 setPerfil({...S.perfil,fondo:fondoOk(b.dataset.fondoK)})});

/* ---------- acciones ---------- */
const EMAIL=/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/;
document.addEventListener('submit',async ev=>{const f=ev.target;const k=f.dataset.form;if(!k)return;ev.preventDefault();const fd=new FormData(f);fd.delete('foto');const v=Object.fromEntries(fd);
 if(k==='tarea'||k==='tareaHoy'){if(!v.texto.trim())return;await add('tareas',{texto:v.texto.trim(),fecha:k==='tareaHoy'?todayS():(v.fecha||''),hecha:false});f.reset();toast('Tarea anotada')}
 else if(k==='item'){const texto=(v.texto||'').trim();if(!texto)return;const dia=v.fecha||'',hora=v.hora||'';
  if(aTipo==='tarea'){if(hora&&!dia){toast('Elegí el día para esa hora');return}
   const o={texto,hecha:false,fecha:dia};if(hora)o.hora=hora;
   const av=avisosOk()?avisoTarea(o.fecha,v.avisoHora):null;if(av!==null){if(av<=Date.now()){toast('Esa hora ya pasó: elegí otra o sacá el aviso');return}o.aviso=av}
   await add('tareas',o);
   ['texto','hora','avisoHora'].forEach(n=>f.elements[n].value='');if(o.aviso)avisoGuardado();else toast(dia?'Tarea anotada':'Tarea anotada en pendientes');renderAgenda()}
  else{if(!dia){toast('Elegí un día para el evento');return}
   const inv=(v.invitados||'').split(/[,;\s]+/).map(x=>x.trim()).filter(Boolean);const bad=inv.filter(x=>!EMAIL.test(x));
   if(bad.length){toast('Revisá este mail: '+bad[0]);return}
   if(hora&&v.hasta&&v.hasta<=hora){toast('La hora de fin tiene que ser después del inicio');return}
   const av=avisosOk()?avisoEvento(dia,hora,v.avisoAntes):null;if(av!==null&&av<=Date.now()){toast('El momento del aviso ya pasó: elegí otro o sacá el aviso');return}
   const id=newId();const eo={id,titulo:texto,fecha:dia,desde:hora,hasta:hora?v.hasta||'':'',lugar:(v.lugar||'').trim(),invitados:inv,notas:(v.notas||'').trim(),enviado:false};if(av!==null)eo.aviso=av;await add('eventos',eo);
   aRec=id;['texto','hora','hasta','lugar','invitados','notas','avisoAntes'].forEach(n=>f.elements[n].value='');renderAgenda();if(av!==null&&!pushSub)avisoGuardado();else toast(calApi()?'Evento guardado. Tocá “Pasar a Calendar” para agendarlo.':'Evento guardado. Pasalo a Calendar para agendarlo.')}}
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
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='tToggle'){const h=b.checked;patch('tareas',b.dataset.id,{hecha:h,hechaEl:h?todayS():''})}
 else if(a==='del'){if(b.dataset.c==='objetivos'&&!confirm('¿Borro este objetivo? Las tareas unidas a él quedan en tu agenda.'))return;
  if(b.dataset.c==='habitos'&&!confirm('¿Borro este hábito y todo lo que marcaste?'))return;
  if(b.dataset.c==='eventos'){const e=S.eventos.find(x=>x.id===b.dataset.id);if(e&&e.calId&&!confirm('Lo borro de tu agenda. En Google Calendar sigue estando: si hace falta cancelarlo, hacelo desde Calendar. ¿Lo borro?'))return}del(b.dataset.c,b.dataset.id);if(b.dataset.c==='comida')delFoto('comida-'+b.dataset.id,true)}
 else if(a==='foto'){fotoKey=b.dataset.k;fIn.click()}
 else if(a==='fotoDel'){delFoto(b.dataset.k)}
 else if(a==='calSend'){calSend(b.dataset.id)}
 else if(a==='calCon'){calConnect()}
 else if(a==='logout'){if(confirm(db&&db.pending()?'Hay cambios que todavía no se subieron y se van a perder. ¿Salir igual?':'¿Salir de tu cuenta en este dispositivo?')){calTokClear();try{localStorage.removeItem('agenda-cache-'+uid);localStorage.removeItem('agenda-outbox-'+uid)}catch(e){}(pushSub?avOff(true):Promise.resolve()).finally(()=>sb.auth.signOut())}}
 else if(a==='gcal'){const e=S.eventos.find(x=>x.id===b.dataset.id);if(e&&!e.enviado)patch('eventos',e.id,{enviado:true})}
 else if(a==='agDia'){agDia(b.dataset.d)}
 else if(a==='agHoy'){agHoy()}
 else if(a==='agNav'){agNav(+b.dataset.n)}
 else if(a==='vbFoto'){vbFoto()}
 else if(a==='vbFrase'){const f=$('#vbForm');f.hidden=!f.hidden;if(!f.hidden)f.elements.t.focus()}
 else if(a==='vbDel'){vbDel(b.dataset.id)}
 else if(a==='pPrev'){pM.setMonth(pM.getMonth()-1);renderPlata()}
 else if(a==='pNext'){pM.setMonth(pM.getMonth()+1);renderPlata()}
 else if(a==='cDay'){$('#cFecha').value=b.dataset.d;renderComida()}
 else if(a==='mSel'){if(skDirty)skSave(true);mSel=b.dataset.k;renderMeses()}
 else if(a==='anOpen'){anOpen()}
 else if(a==='qOpen'){qOpen()}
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
  setTimeout(()=>{const el=$(`#agBody [data-rev-box="${ymd(monday(new Date()))}"]`);if(el&&el.scrollIntoView)el.scrollIntoView({behavior:'smooth',block:'center'})},60)}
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

