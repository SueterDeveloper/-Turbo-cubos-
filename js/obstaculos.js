// sorpresas
let haz=[],lapSet=-1;const disc=new T.CircleGeometry(5,20),oil=mat('#15131f'),rnd=(a,b)=>a+rand()*(b-a);
// azar con semilla: en línea todos ven las mismas sorpresas
let seed=Math.random()*1e9|0,rand=Math.random;
function seeded(a){return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const trG={back:geo(TR,'#2d2f8f'),boost:geo(TR,'#22d64a')},arrow=new T.CircleGeometry(1.8,3);
function tramp(type,p,i){const g=new T.Group();g.position.copy(p);g.rotation.y=Math.atan2(D[i].x,D[i].z);S.add(g);mesh(trG[type],vm,0,0,0,g);
if(type=='boost')for(const z of[-1.8,1.2]){const a=mesh(arrow,mat('#ffffff'),0,1.93,z,g);a.rotation.set(-Math.PI/2,0,-Math.PI/2)}return g}
const TXT={cannon:'⚠ ¡Cañones adelante! Esquiva las balas',back:'⚠ Trampolín azul: ¡esquívalo!',boost:'★ Trampolín verde: ¡pásale encima!',rock:'⚠ Advertencia: barriles adelante',ball:'⚠ ¡Cuidado, pelota rodante!',oil:'⚠ Aceite en la pista'};
function clearHaz(){haz.forEach(e=>e.objs.forEach(o=>S.remove(o.o)));haz=[]}
function newHaz(lap){clearHaz();lapSet=lap;rand=seeded(seed+lap*997);['rock','ball','oil','back','boost','cannon'].map(t=>[rand(),t]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]).forEach((type,k)=>{const e={type,at:lap*N+[85,165,310,385,460,535][k]+Math.floor(rnd(0,15)),objs:[],on:0,life:0};haz.push(e);if(type=='ball'){e.lat=rnd(-9,9);e.base=rnd(-6,6);return}
if(type=='back'||type=='boost'){const lat=rnd(-11,11),i=e.at%N;e.objs.push({o:tramp(type,off(i,lat),i),lat,idx:e.at,r:4});return}
if(type=='cannon'){for(let j=0;j<2;j++){const s=j?-1:1,idx=e.at+j*14,p=off(idx,s*(HW-2.5)),d=off(idx,0).sub(p);
e.objs.push({o:modelo('cannon',p.x,0,p.z,3,Math.atan2(d.x,d.z)),lat:s*(HW-2.5),idx,r:2});
e.objs.push({o:mesh(bala,negro,p.x,-9,p.z),lat:s*(HW-4),idx,r:1.5,s,j})}return}
const side=rand()<.5?-1:1,n=type=='rock'?4:2;for(let j=0;j<n;j++){const lat=type=='rock'?side*(HW-4-j*5):rnd(-12,12),idx=e.at+(type=='rock'?j%2:j*7),p=off(idx,lat);
const o=type=='rock'?modelo('barrel',p.x,0,p.z,3.8):mesh(disc,oil,p.x,.12,p.z);if(type=='oil')o.rotation.x=-Math.PI/2;else o.rotation.y=j;e.objs.push({o,lat,idx,r:type=='rock'?2.4:4.5})}})}
function hazards(dt){const me=cars[0],lap=Math.max(0,Math.floor(me.prog/N));if(lap!=lapSet&&lap<LAPS)newHaz(lap);let msg='';
for(const e of haz){const gap=e.at-me.prog;
if(!e.on&&gap<65){e.on=1;if(e.type=='ball'){const o=mesh(ballG,vm,0,70,0);o.scale.setScalar(5);e.objs.push({o,r:4.6,idx:e.at,lat:e.lat,base:e.base})}}
if(e.on&&gap>0&&gap<65&&!msg)msg=TXT[e.type];
if(e.type=='ball'&&e.on&&e.objs.length){const b=e.objs[0];e.life+=dt;if(e.life>1){b.idx-=dt*11;b.lat=b.base+Math.sin((e.life-1)*1.8)*8}
const i=Math.floor(b.idx),f=b.idx-i,p=off(i,b.lat).lerp(off(i+1,b.lat),f),y=e.life<1?5+65*(1-e.life*e.life):5+Math.abs(Math.sin(e.life*5))*2/e.life;
b.o.position.set(p.x,y,p.z);if(e.life>1){const d=D[(i%N+N)%N];b.o.rotateOnWorldAxis(new T.Vector3(-d.z,0,d.x),dt*6)}
if(e.life>7)b.o.scale.multiplyScalar(1-dt*4);if(e.life>8||Math.abs(cerca(p.x,p.z))<12){S.remove(b.o);e.objs=[]}}
if(e.type=='cannon')for(const b of e.objs){if(!b.s)continue;const l=(clock*22+b.j*20)%44;b.o.visible=!!e.on&&l>3&&l<34;b.lat=b.s*(HW-4-l);const p=off(b.idx,b.lat);b.o.position.set(p.x,2,p.z)}
for(const b of e.objs)for(const c of cars){if(c.off||!b.o.visible||c.safe>0||c.y>1.5||b.o.position.y>8)continue;const dx=c.x-b.o.position.x,dz=c.z-b.o.position.z,d=Math.hypot(dx,dz);if(d>b.r+2)continue;c.safe=1.2;
if(e.type=='back'){c.v=-42;c.kick=.8;c.vy=20;c.safe=3;continue}
if(e.type=='boost'){c.v=120;c.kick=.7;c.vy=26;continue}
if(e.type=='cannon'){c.v=-30;c.kick=.5;continue}
if(e.type=='oil'){c.spin=.9;c.v*=.7}else{c.v*=e.type=='ball'?.2:.3;const k=(b.r+2.5-d)/(d||1);c.x+=dx*k;c.z+=dz*k}}}
$('warn').textContent=msg;$('warn').style.display=msg&&state=='race'?'block':'none'}
function dodge(c){for(const e of haz)for(const b of e.objs){const g=((b.idx-c.idx)%N+N)%N;if(g<25&&(Math.floor(e.at/90)+c.i)%3)return e.type=='boost'?b.lat:b.lat>0?b.lat-11:b.lat+11}return null}
