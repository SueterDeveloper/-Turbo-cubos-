// salas en línea con Firebase Realtime Database
let db,uid,room,meta,players={},race=0,sent=0;
const msg=t=>$('msg').textContent=t,isHost=()=>meta&&meta.host==uid;
const solo=$('go').onclick,toMenu=$('back').onclick;
const load=n=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=`https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-${n}-compat.js`;s.onload=ok;s.onerror=no;document.body.appendChild(s)});
async function connect(){if(uid)return;if(!FIREBASE_CONFIG.apiKey||!FIREBASE_CONFIG.databaseURL)throw Error('Falta pegar los datos en js/firebase-config.js');
if(!window.firebase){await load('app');await load('auth');await load('database')}
if(!firebase.apps.length)firebase.initializeApp(FIREBASE_CONFIG);
uid=(await firebase.auth().signInAnonymously()).user.uid;db=firebase.database()}
const mine_=()=>({nombre:$('nick').value.trim()||'Jugador',kart:kc[0],ropa});
async function enter(create){try{msg('Conectando…');await connect();
const code=create?Array.from({length:5},()=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.random()*31|0]).join(''):$('code').value.trim().toUpperCase();
if(!code)return msg('Escribe el código de la sala.');
const ref=db.ref('salas/'+code);
if(create){await ref.child('meta').set({host:uid,estado:'espera',carrera:0});ref.child('meta').onDisconnect().remove()}
else{const v=(await ref.get()).val();if(!v||!v.meta)return msg('Esa sala no existe.');if(v.meta.estado!='espera')return msg('La carrera ya empezó.');if(Object.keys(v.jugadores||{}).length>=5)return msg('La sala está llena.')}
room=ref;race=0;const me=ref.child('jugadores/'+uid);await me.set(mine_());me.onDisconnect().remove();
ref.child('jugadores').on('value',s=>{players=s.val()||{};lobby()});
ref.child('meta').on('value',s=>{meta=s.val();if(!meta){leave();return msg('El anfitrión cerró la sala.')}if(meta.estado=='carrera'&&meta.carrera!=race)begin();lobby()});
$('online').hidden=true;$('back').hidden=false;$('back').textContent='Salir'}catch(e){msg('No se pudo conectar: '+e.message)}}
function lobby(){if(!room||!meta||state!='menu')return;$('pista').hidden=!isHost();const l=Object.values(players).map(p=>p.nombre);
msg(`Sala ${room.key} (${l.length} de 5): ${l.join(', ')}`+(isHost()?'':'. Esperando al anfitrión…'));$('go').hidden=!isHost();$('go').textContent='Empezar carrera'}
function begin(){race=meta.carrera;const order=meta.orden||[];if(!order.includes(uid))return;
const ids=[uid,...order.filter(i=>i!=uid)],slots=[0,1,2,3,4];
cars.forEach((c,i)=>{const id=ids[i];c.off=!id;c.net=i&&id?id:null;if(id){slots[i]=order.indexOf(id);const p=players[id]||{};if(i){c.n=p.nombre||'Jugador';kc[i]=p.kart||colors[i];c.km.color.set(kc[i]);c.m.geometry.dispose();c.m.geometry=geo(CH,p.ropa)}}});
seed=meta.semilla;usar(meta.pista||0);reset(slots);$('menu').style.display='none';$('back').hidden=true;$('go').hidden=false;state='count';t=3.5}
// los demás jugadores se suavizan hacia su última posición recibida
function follow(c,dt){const p=players[c.net];if(!p){c.off=true;return}if(p.r!=race)return;const k=Math.min(1,dt*12);
c.x+=(p.x-c.x)*k;c.z+=(p.z-c.z)*k;c.y=p.y;c.h+=wrap(p.h-c.h)*k;c.v=p.v;c.prog=p.p;c.done=p.d;c.idx=((Math.round(p.p)%N)+N)%N}
setInterval(()=>{if(!room||!race||state=='menu')return;const c=cars[0],r=a=>Math.round(a*100)/100;
room.child('jugadores/'+uid).update({r:race,x:r(c.x),z:r(c.z),y:r(c.y),h:r(c.h),v:r(c.v),p:c.prog,d:r(c.done)})},100);
function leave(){if(room){room.child('jugadores').off();room.child('meta').off();room.child('jugadores/'+uid).remove();if(isHost())room.child('meta').remove()}
room=meta=null;race=0;players={};cars.forEach((c,i)=>{c.off=false;c.net=null;c.n=names[i]});seed=Math.random()*1e9|0;paint(kc[0]);
toMenu();$('pista').hidden=true;$('online').hidden=false;$('go').hidden=false;$('back').textContent='Menú'}
$('crear').onclick=()=>enter(true);$('unir').onclick=()=>enter(false);$('back').onclick=leave;
$('go').onclick=()=>{if(!room){seed=Math.random()*1e9|0;$('online').hidden=true;return solo()}
if(isHost())room.child('meta').update({estado:'carrera',carrera:race+1,semilla:Math.random()*1e9|0,pista:$('pista').value==''?Math.random()*3|0:+$('pista').value,orden:Object.keys(players).slice(0,5)})};
