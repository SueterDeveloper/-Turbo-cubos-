let state='menu',t=0,clock=0,place=[];
function reset(slots=[4,0,1,2,3]){grav=0;espera=0;clearHaz();lapSet=-1;cars.forEach((c,i)=>{const s=slots[i],idx=N-6-Math.floor(s/2)*5,p=off(idx,s%2?7:-7);Object.assign(c,{safe:0,spin:0,kick:0,y:0,vy:0,x:p.x,z:p.z,h:Math.atan2(D[idx].x,D[idx].z),v:0,idx,prog:idx-N,done:0})});clock=0}
const K={},map={KeyW:'ArrowUp',KeyS:'ArrowDown',KeyA:'ArrowLeft',KeyD:'ArrowRight'};
addEventListener('keydown',e=>{K[map[e.code]||e.code]=1;if(e.code.startsWith('Arrow'))e.preventDefault()});addEventListener('keyup',e=>K[map[e.code]||e.code]=0);addEventListener('blur',()=>{for(const k in K)K[k]=0});
document.querySelectorAll('.t').forEach(b=>{b.onpointerdown=()=>K[b.dataset.k]=1;b.onpointerup=b.onpointercancel=b.onpointerleave=()=>K[b.dataset.k]=0});
$('go').onclick=()=>{if(typeof room=='undefined'||!room)usar(Math.random()*3|0);reset();$('menu').style.display='none';$('go').blur();$('back').hidden=true;state='count';t=3.5};
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
$('back').onclick=()=>{usar(0);reset();$('warn').style.display='none';$('big').textContent='';state='menu';$('back').hidden=true;$('sw').hidden=false;$('go').textContent='Jugar';$('msg').textContent='Elige el color de tu carrito.'};
function step(c,dt){let gas,turn,max=76;const me=cars[0];
if(c.i||c.done){const q=off(c.idx+(pista?8:12),dodge(c)??Math.sin(c.prog*.018+c.i*2)*11);turn=Math.max(-1,Math.min(1,wrap(Math.atan2(q.x-c.x,q.z-c.z)-c.h)*3));gas=1;
max=66+c.i*1.6+Math.sin(clock*.5+c.i*1.7)*4+Math.max(-7,Math.min(9,(me.prog-c.prog)*.08));if(c.done)max=40}
else{gas=K.ArrowDown?-1:K.ArrowUp?1:0;turn=(K.ArrowLeft?1:0)-(K.ArrowRight?1:0)}
if(c.kick>0){c.kick-=dt;turn=0}else if(gas>0)c.v+=(max-c.v)*dt*.8;else c.v=gas<0?Math.max(-18,c.v-55*dt):c.v*(1-dt*.7);
c.safe-=dt;if(c.spin>0){c.spin-=dt;turn=Math.sin(c.spin*14)*1.6}
if(grav>0){c.vy=0;c.y+=(8+Math.sin(clock*4+c.i*2)*2-c.y)*Math.min(1,dt*2.5);
const n=D[c.idx],emp=Math.sin(clock*2.2+c.i*1.7)*13*dt;c.x+=n.z*emp;c.z-=n.x*emp} // flota y se va de lado
else{c.vy-=60*dt;c.y=Math.max(0,c.y+c.vy*dt);if(!c.y)c.vy=0}
if(Math.abs(cerca(c.x,c.z))<24){turn=0;c.kick=0;c.spin=0;const a=Math.atan2(D[c.idx].x,D[c.idx].z),va=Math.cos(c.h-a)<0?a+Math.PI:a;c.h+=wrap(va-c.h)*Math.min(1,dt*8);c.v=Math.max(62,c.v)}
c.h+=turn*dt*1.9*Math.min(1,Math.abs(c.v)/18)*Math.sign(c.v);
c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;
let best=1e9,bi=c.idx;for(let k=-15;k<=15;k++){const p=at(c.idx+k),d=(p.x-c.x)**2+(p.z-c.z)**2;if(d<best){best=d;bi=c.idx+k}}
let dl=bi-c.idx;c.prog+=dl;c.idx=(bi+N)%N;
const d=D[c.idx],p=P[c.idx],lat=(c.x-p.x)*d.z-(c.z-p.z)*d.x,lim=HW-2.8;
if(Math.abs(lat)>lim){const e=lat-Math.sign(lat)*lim;c.x-=d.z*e;c.z+=d.x*e;
let a=Math.atan2(d.x,d.z);if(Math.cos(c.h-a)<0)a+=Math.PI;c.h+=wrap(a-c.h)*Math.min(1,dt*7);c.v*=1-dt*.6}
if(!c.done&&c.prog>=LAPS*N){c.done=clock}
c.m.rotation.z=turn*.1;c.m.position.y=.7+Math.abs(Math.sin(clock*12+c.i))*.12*(c.v>5)}
function bump(){for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){const a=cars[i],b=cars[j];if(a.off||b.off)continue;const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);if(d<5&&d>.01){const k=(5-d)/d/2;a.x-=dx*k;a.z-=dz*k;b.x+=dx*k;b.z+=dz*k}}}
const mx=$('map').getContext('2d');
function hud(){const me=cars[0];
place=cars.filter(c=>!c.off).sort((a,b)=>(a.done||1e9)-(b.done||1e9)||b.prog-a.prog);
$('pos').innerHTML=state=='menu'?'':`${place.indexOf(me)+1}.º de ${place.length}<div id="info">Vuelta ${Math.max(1,Math.min(LAPS,Math.floor(me.prog/N)+1))} de ${LAPS}<br>${clock.toFixed(1)} s · ${Math.round(Math.abs(me.v)*2.5)} km/h</div>`;
mx.clearRect(0,0,260,260);mx.strokeStyle='#fff';mx.lineWidth=9;mx.beginPath();P.forEach(p=>mx.lineTo(130-p.x*.37,130-p.z*.37));mx.closePath();mx.stroke();
mx.fillStyle='#ffd23f';for(const e of haz)for(const b of e.objs){const p=b.o.position;mx.fillRect(126-p.x*.37,126-p.z*.37,8,8)}
for(let i=4;i>=0;i--){const c=cars[i];if(c.off)continue;mx.fillStyle=kc[i];mx.beginPath();mx.arc(130-c.x*.37,130-c.z*.37,i?8:11,0,7);mx.fill()}}
// detecta celular o tableta (o el primer toque en la pantalla)
const tactil=()=>document.body.classList.add('tactil');
if(navigator.maxTouchPoints>0||'ontouchstart'in window)tactil();addEventListener('touchstart',tactil,{passive:true});
document.querySelectorAll('.t').forEach(b=>b.oncontextmenu=e=>e.preventDefault());
// botón de pantalla completa y aviso para girar el celular
{const d=document,el=d.documentElement,pedir=el.requestFullscreen||el.webkitRequestFullscreen,
b=d.createElement('button'),g=d.createElement('div');
b.id='full';b.textContent='⛶ Extender';
if(pedir){d.body.appendChild(b);b.onclick=async()=>{b.blur();try{if(d.fullscreenElement||d.webkitFullscreenElement)await(d.exitFullscreen||d.webkitExitFullscreen).call(d);else{await pedir.call(el);await screen.orientation.lock('landscape')}}catch(e){}};
for(const n of['fullscreenchange','webkitfullscreenchange'])d.addEventListener(n,()=>b.textContent=d.fullscreenElement||d.webkitFullscreenElement?'✕ Salir':'⛶ Extender')}
g.id='girar';g.innerHTML='<p>🔄 Gira tu celular para jugar en horizontal</p><button>Seguir en vertical</button>';d.body.appendChild(g);g.querySelector('button').onclick=()=>g.remove()}
const cam=new T.Vector3();let last;
reset();
function loop(now){requestAnimationFrame(loop);document.body.classList.toggle('corriendo',state=='count'||state=='race');const dt=Math.min(.04,(now-(last||now))/1000);last=now;
if(state=='count'){t-=dt;$('big').textContent=Math.min(3,Math.ceil(t-.5))||'';if(t<=.5){state='race';t=1}}
if(state=='race'||state=='end'){clock+=dt;cars.forEach(c=>c.off||(c.net?follow(c,dt):step(c,dt)));bump();hazards(dt);gravedad(dt);alzar();
if(state=='race'){t-=dt;const me=cars[0];$('big').textContent=t>0?'¡Ya!':'';$('big').style.fontSize=t>0?'90px':'40px';
if(me.done){state='end';hud();const n=place.indexOf(me)+1;$('big').textContent='';$('msg').textContent=(n==1?'¡Ganaste! ':`Llegaste en ${n}.º lugar. `)+`Tu tiempo: ${me.done.toFixed(1)} s. Ganador: ${place[0].n}.`;$('go').textContent='Correr otra vez';if(typeof room!='undefined'&&room){$('go').hidden=!isHost();$('back').textContent='Salir'}$('back').hidden=false;$('sw').hidden=true;$('warn').style.display='none';$('menu').style.display='flex'}}}
for(const c of cars){const fx=Math.sin(c.h)*2,fz=Math.cos(c.h)*2;c.g.position.set(c.x,c.y+suelo(c.x,c.z),c.z);c.g.rotation.order='YXZ';c.g.rotation.set(-Math.atan((suelo(c.x+fx,c.z+fz)-suelo(c.x-fx,c.z-fz))/4),c.h,grav>0?Math.sin(clock*3+c.i)*.25:0)}
const me=cars[0],fx=Math.sin(me.h),fz=Math.cos(me.h),alto=suelo(me.x,me.z),want=new T.Vector3(me.x-fx*19,11+alto+me.y*.7,me.z-fz*19);
if(state=='menu'||state=='count')cam.copy(want);else cam.lerp(want,1-Math.exp(-dt*7));
show.visible=state=='menu';isletas.visible=!show.visible;for(const c of cars)c.g.visible=!show.visible&&!c.off;$('map').style.display=show.visible?'none':'';
C.position.copy(cam);C.lookAt(me.x+fx*10,3+suelo(me.x,me.z)+me.y*.7,me.z+fz*10);C.fov=62+Math.abs(me.v)*.18;if(show.visible){ // encuadra personaje y carrito en el hueco entre el título y los controles
const W=innerWidth,H=innerHeight,arriba=$('menu').firstElementChild.getBoundingClientRect().bottom,abajo=$('menu').lastElementChild.getBoundingClientRect().top,libre=Math.max(.2,(abajo-arriba)/H);
C.fov=50;const dist=Math.max(8.5/libre,16/(W/H))/.933;C.position.set(3.5,3.5+dist*.14,dist);C.lookAt(3.5,3.5,0);C.setViewOffset(W,H,0,H/2-(arriba+abajo)/2,W,H);hero.rotation.y=Math.sin(now/900)*.25}else C.clearViewOffset();C.updateProjectionMatrix();
hud();R.render(S,C)}
requestAnimationFrame(loop);
