// pista
const ctr=[];for(let i=0;i<24;i++){const a=i/24*Math.PI*2,r=240+50*Math.sin(2*a)+28*Math.cos(3*a);ctr.push(new T.Vector3(Math.cos(a)*r,0,Math.sin(a)*r))}
const curve=new T.CatmullRomCurve3(ctr,true),P=curve.getSpacedPoints(N).slice(0,N);
const at=i=>P[(i%N+N)%N];
const D=P.map((p,i)=>at(i+1).clone().sub(at(i-1)).normalize());
const off=(i,l,y=0)=>{i=(i%N+N)%N;return new T.Vector3(P[i].x+D[i].z*l,y,P[i].z-D[i].x*l)};
function ribbon(a,b,y,c,dash){const v=[];for(let i=0;i<N;i++){if(dash&&i%6>2)continue;const q=[off(i,a,y),off(i,b,y),off(i+1,a,y),off(i+1,b,y)];for(const k of[0,1,2,2,1,3])v.push(q[k].x,y,q[k].z)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(v.filter((_,i)=>i%3!=1).map(a=>a/24),2));g.computeVertexNormals();const m=mat(c);mesh(g,c=='#5b6070'?skin(m,'asfalto'):m)}
// ---- mundo pirata ----
let pista=0;const base=new Set(S.children);
const box=new T.BoxGeometry(1,1,1),o=new T.Object3D(),col=new T.Color();
const pm=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),PG={};
function pg(n){if(!PG[n]){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(KP[n][0],3));g.setAttribute('color',new T.Float32BufferAttribute(KP[n][1],3));g.computeVertexNormals();PG[n]=g}return PG[n]}
// copias sueltas (escala s, giro r)
function modelo(n,x,y,z,s=1,r=0,p=S){const m=mesh(pg(n),pm,x,y,z,p);m.scale.setScalar(s);m.rotation.y=r;return m}
// muchas copias con un solo dibujo (InstancedMesh), para computadoras modestas
const lotes={};const pon=(n,x,y,z,s,r=0)=>(lotes[n]=lotes[n]||[]).push([x,y,z,s,r]);
ribbon(-HW-48,HW+48,-.25,'#e9cf8e');          // playa
ribbon(-HW,HW,0,'#a8743f');                    // muelle de madera
for(const l of[-11,-4,4,11])ribbon(l-.15,l+.15,.04,'#7a5230');
ribbon(-.4,.4,.06,'#f4e6c1',1);ribbon(-HW+.6,-HW+1.8,.06,'#f4e6c1');ribbon(HW-1.8,HW-.6,.06,'#f4e6c1');
// tablones cruzados
const tabla=new T.InstancedMesh(box,mat('#8a5c33'),N/4);S.add(tabla);
for(let k=0;k<N/4;k++){const i=k*4;o.position.copy(off(i,0,.03));o.rotation.set(0,Math.atan2(D[i].x,D[i].z),0);o.scale.set(HW*2,.02,.25);o.updateMatrix();tabla.setMatrixAt(k,o.matrix)}
// muros blancos y rojos (los originales)
const walls=new T.InstancedMesh(box,skin(mat('#ffffff'),'muro'),N*2);S.add(walls);
for(let i=0;i<N;i++)[-1,1].forEach((s,j)=>{const a=off(i,s*(HW+1.5)),b=off(i+1,s*(HW+1.5));o.position.copy(a).add(b).multiplyScalar(.5);o.position.y=.9;o.lookAt(b.x,.9,b.z);o.scale.set(3,1.8,a.distanceTo(b)+.3);o.updateMatrix();walls.setMatrixAt(i*2+j,o.matrix);walls.setColorAt(i*2+j,col.set(i%8<4?'#e8383d':'#ffffff'))});
const giro=i=>Math.atan2(D[(i%N+N)%N].x,D[(i%N+N)%N].z);
const lado=(n,i,l,s,r=0,y=0)=>{const p=off(i,l);pon(n,p.x,y,p.z,s,giro(i)+r)};
// decoración (poca, para evitar lag)
for(let k=0;k<24;k++){const i=k*25,s=k%2?1:-1;lado(['palm-straight','palm-bend','palm-detailed-straight'][k%2*2],i,s*(HW+12+k*7%14),3.5,k)}
for(let k=0;k<6;k++)lado('rocks-c',k*100+50,(k%2?1:-1)*(HW+40),4,k,-1);
for(const i of[75,210,345,480,570])lado('tower-watch',i,HW+14,4.5);
for(let k=0;k<10;k++){const i=k*60+20,s=k%2?1:-1;lado('flag-pirate-high',i,s*(HW+6),3,Math.PI/2);lado(['chest','crate','barrel'][k%3],i+5,s*(HW+7),3.2,k)}
for(let k=0;k<14;k++)lado(k%2?'palm-detailed-bend':'palm-straight',k*43+12,(k%3?1:-1)*(HW+18+k%4*3),3.2,k);
// más vegetación y detalles (todo agrupado para no causar lag)
for(let k=0;k<36;k++)lado(['palm-straight','palm-detailed-bend','palm-detailed-straight'][k%3],k*17+3,(k%2?1:-1)*(HW+14+k*11%26),2.8+k%3*.4,k);
for(let k=0;k<70;k++)lado('grass-plant',k*9+4,(k%2?-1:1)*(HW+6+k*5%12),3.5,k);
for(let k=0;k<12;k++)lado(['rocks-sand-a','rocks-sand-b'][k%2],k*50+25,(k%3?1:-1)*(HW+38),2.5,k,-1);
for(const i of[35,295,505]){lado('structure-platform-dock',i,HW+50,4,Math.PI/2,-2);lado('boat-row-large',i,HW+62,3.5,.5,-1)}
// islitas con palmeras en el lago
const isletas=new T.Group();S.add(isletas);
for(const[x,z,r]of[[0,0,20],[52,30,11],[-48,38,9],[-30,-55,12],[45,-42,8]]){mesh(new T.CylinderGeometry(r,r+4,2,18),mat('#e9cf8e'),x,-.8,z,isletas);
modelo('palm-detailed-bend',x,0,z,r>15?6:3.5,x,isletas);modelo('rocks-c',x+r*.6,-.5,z+r*.3,2.5,z,isletas)}
// potenciador de gravedad cero: una esfera morada por vuelta
let grav=0,espera=0;
const orbe=new T.Group();orbe.position.copy(off(135,0,3.5));S.add(orbe);
mesh(new T.SphereGeometry(2,14,10),new T.MeshBasicMaterial({color:'#b65cff'}),0,0,0,orbe);
const aro=mesh(new T.TorusGeometry(3.2,.35,8,24),new T.MeshBasicMaterial({color:'#7df9ff'}),0,0,0,orbe);
function gravedad(dt){grav-=dt;espera-=dt;orbe.visible=espera<=0;aro.rotation.y+=dt*3;aro.rotation.x+=dt*2;
if(orbe.visible&&cars.some(c=>!c.off&&c.y<3&&Math.hypot(c.x-orbe.position.x,c.z-orbe.position.z)<5)){grav=5;espera=20}
if(grav>0){$('warn').textContent='¡Gravedad cero! Controla tu kart';$('warn').style.display='block'}}
for(const n in lotes){const l=lotes[n],im=new T.InstancedMesh(pg(n),pm,l.length);l.forEach((a,k)=>{o.position.set(a[0],a[1],a[2]);o.scale.setScalar(a[3]);o.rotation.set(0,a[4],0);o.updateMatrix();im.setMatrixAt(k,o.matrix)});S.add(im)}
// barco destruido completo cruzado en la pista: se salta con rampa
const WI=255,RAMPA=8;
{const b=modelo('ship-wreck',P[WI].x,0,P[WI].z,3.4,giro(WI)+Math.PI/2);
const r=new T.Group();r.position.copy(P[WI]);r.rotation.y=giro(WI);S.add(r);
const largo=Math.hypot(14,RAMPA);
for(const[m,an,y]of[[mat('#8a5c33'),HW*2,0],[mat('#f4e6c1'),2,.25]]){const q=mesh(box,m,0,RAMPA/2-.2+y,-31,r);q.scale.set(an,.4,largo);q.rotation.x=-Math.atan(RAMPA/14)}}
// distancia a lo largo de la pista respecto al barco (999 si está lejos)
function cerca(x,z){if(pista)return 999;const dx=x-P[WI].x,dz=z-P[WI].z;return Math.abs(dx*D[WI].z-dz*D[WI].x)>HW+2?999:dx*D[WI].x+dz*D[WI].z}
// altura visual: rampa (-38 a -24) y salto en arco por encima del barco (-24 a 24)
function suelo(x,z){if(pista==2)return loma(x,z);const a=cerca(x,z);if(a<-38||a>24)return 0;if(a<-24)return RAMPA*(a+38)/14;const t=(a+24)/48;return RAMPA*(1-t)+152*t*(1-t)}
const bala=new T.SphereGeometry(1.3,10,8),negro=mat('#1c1c22');
// arco de meta
const arch=new T.Group();arch.position.copy(P[0]);arch.rotation.y=Math.atan2(D[0].x,D[0].z);S.add(arch);
for(const s of[-1,1]){modelo('tower-complete-large',s*(HW+9),0,0,4,0,arch);modelo('flag-pirate-high',s*(HW+9),38,0,3.5,0,arch)}
const cv=document.createElement('canvas');cv.width=1024;cv.height=160;const x=cv.getContext('2d');
x.fillStyle='#5e3b22';x.fillRect(0,0,1024,160);x.strokeStyle='#e8b84a';x.lineWidth=12;x.strokeRect(10,10,1004,140);
x.fillStyle='#f4e6c1';x.font='100px "Pirata One",serif';x.textAlign='center';x.textBaseline='middle';x.fillText('☠  META  ☠',512,86);
const tx=new T.CanvasTexture(cv),sm=new T.MeshBasicMaterial({map:tx});
if(document.fonts)document.fonts.load('100px "Pirata One"').then(()=>{x.fillStyle='#5e3b22';x.fillRect(20,20,984,120);x.fillStyle='#f4e6c1';x.fillText('☠  META  ☠',512,86);tx.needsUpdate=true});
for(const r of[0,Math.PI]){const m=mesh(new T.PlaneGeometry(HW*2+6,7),sm,0,19,r?-.05:.05,arch);m.rotation.y=r}
for(let i=0;i<20;i++)for(let j=0;j<2;j++){const m=mesh(box,mat((i+j)%2?'#111111':'#ffffff'),-HW+HW/20+i*HW/10,.05,j*2-1,arch);m.scale.set(HW/10,.05,2)}

// ---- guarda cada mundo en su grupo ----
const agrupar=antes=>{const g=new T.Group();S.children.filter(m=>!antes.has(m)&&m!==orbe).forEach(m=>g.add(m));S.add(g);return g};
const mundos=[agrupar(base)],trazados=[[P.slice(),D.slice()]];
// ---- pista del bosque ----
{const antes=new Set(S.children);
const pts=[[300,0],[290,130],[200,190],[100,130],[20,200],[30,290],[-90,310],[-200,250],[-150,140],[-250,80],[-310,-40],[-240,-130],[-130,-80],[-40,-150],[-110,-240],[-30,-310],[110,-280],[130,-160],[240,-150],[300,-80]].map(([x,z])=>new T.Vector3(x,0,z));
P.splice(0,N,...new T.CatmullRomCurve3(pts,true).getSpacedPoints(N).slice(0,N));
D.splice(0,N,...P.map((p,i)=>at(i+1).clone().sub(at(i-1)).normalize()));
mesh(new T.PlaneGeometry(1600,1600),mat('#4f8a3c'),0,-.6).rotation.x=-Math.PI/2;
ribbon(-HW-6,HW+6,-.25,'#7b6a3e');ribbon(-HW,HW,0,'#a98557');ribbon(-.4,.4,.06,'#efe3bd',1);
// cerca baja de troncos
const cerco=new T.InstancedMesh(box,mat('#ffffff'),N*2);S.add(cerco);
for(let i=0;i<N;i++)[-1,1].forEach((s,j)=>{const a=off(i,s*(HW+1)),b=off(i+1,s*(HW+1));o.position.copy(a).add(b).multiplyScalar(.5);o.position.y=.6;o.lookAt(b.x,.6,b.z);o.scale.set(1.6,1.2,a.distanceTo(b)+.3);o.updateMatrix();cerco.setMatrixAt(i*2+j,o.matrix);cerco.setColorAt(i*2+j,col.set(i%4<2?'#6e4524':'#8b5a2e'))});
// árboles propios (pinos y redondos), siempre fuera de la pista
let semilla=7;const az=()=>(semilla=semilla*16807%2147483647)/2147483647;
const sitios=[];while(sitios.length<330){const x=az()*820-410,z=az()*820-410;if(P.every(p=>(p.x-x)**2+(p.z-z)**2>(HW+11)**2))sitios.push([x,z,.8+az()*.7])}
const copias=(geo,color,lista,y)=>{const m=new T.InstancedMesh(geo,mat(color),lista.length);lista.forEach(([x,z,s],k)=>{o.position.set(x,y*s,z);o.rotation.set(0,k,0);o.scale.setScalar(s);o.updateMatrix();m.setMatrixAt(k,o.matrix)});S.add(m)};
const pinos=sitios.slice(0,200),redondos=sitios.slice(200,270),arbustos=sitios.slice(270);
copias(new T.CylinderGeometry(1,1.3,6,6),'#6e4524',pinos.concat(redondos),3);
copias(new T.ConeGeometry(6,10,7),'#2f6b33',pinos,10);
copias(new T.ConeGeometry(4.4,8,7),'#3d8440',pinos,15);
copias(new T.IcosahedronGeometry(6,0),'#62a03a',redondos,10);
copias(new T.IcosahedronGeometry(2.4,0),'#3d8440',arbustos,1.4);
// arco de salida de troncos
const g=new T.Group();g.position.copy(P[0]);g.rotation.y=Math.atan2(D[0].x,D[0].z);S.add(g);
for(const s of[-1,1])mesh(new T.CylinderGeometry(1.6,2,20,8),mat('#6e4524'),s*(HW+4),10,0,g);
mesh(box,mat('#8b5a2e'),0,19,0,g).scale.set(HW*2+12,3,2);
mundos.push(agrupar(antes));trazados.push([P.slice(),D.slice()])}
// ---- pista del desierto: rectas largas y muchas lomas ----
const alto=i=>(8+4*Math.sin(i/N*6*Math.PI))*(.5-.5*Math.cos(i/N*20*Math.PI));
function loma(x,z){let m=1e9,i=0;for(let k=0;k<N;k++){const d=(P[k].x-x)**2+(P[k].z-z)**2;if(d<m){m=d;i=k}}
const t=((x-P[i].x)*D[i].x+(z-P[i].z)*D[i].z)/P[i].distanceTo(at(i+1));return alto(i+t)}
{const antes=new Set(S.children);
const pts=[[300,-200],[315,0],[300,200],[220,295],[0,280],[-220,295],[-300,200],[-285,0],[-300,-200],[-220,-295],[0,-280],[220,-295]].map(([x,z])=>new T.Vector3(x,0,z));
P.splice(0,N,...new T.CatmullRomCurve3(pts,true).getSpacedPoints(N).slice(0,N));
D.splice(0,N,...P.map((p,i)=>at(i+1).clone().sub(at(i-1)).normalize()));
mesh(new T.PlaneGeometry(1600,1600),mat('#e3bd6f'),0,-.6).rotation.x=-Math.PI/2;
// franja que sigue las lomas; ka y kb indican si el borde sube (1) o toca el suelo (0)
const franja=(a,b,y,color,ka=1,kb=1)=>{const v=[];for(let i=0;i<N;i++){const q=[off(i,a,y+ka*alto(i)),off(i,b,y+kb*alto(i)),off(i+1,a,y+ka*alto(i+1)),off(i+1,b,y+kb*alto(i+1))];for(const k of[0,1,2,2,1,3])v.push(q[k].x,q[k].y,q[k].z)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=mat(color);m.side=T.DoubleSide;mesh(g,m)};
franja(-HW,HW,0,'#c4894a');franja(-.4,.4,.08,'#fff0c8');
franja(-HW-30,-HW,-.1,'#d9a85c',0,1);franja(HW,HW+30,-.1,'#d9a85c',1,0);
const borde=new T.InstancedMesh(box,mat('#ffffff'),N*2);S.add(borde);
for(let i=0;i<N;i++)[-1,1].forEach((s,j)=>{const a=off(i,s*(HW+1),alto(i)+.7),b=off(i+1,s*(HW+1),alto(i+1)+.7);o.position.copy(a).add(b).multiplyScalar(.5);o.lookAt(b);o.scale.set(1.6,1.4,a.distanceTo(b)+.3);o.updateMatrix();borde.setMatrixAt(i*2+j,o.matrix);borde.setColorAt(i*2+j,col.set(i%8<4?'#a5512b':'#f1d9a0'))});
let semilla=11;const az=()=>(semilla=semilla*16807%2147483647)/2147483647;
const sitios=[];while(sitios.length<120){const x=az()*820-410,z=az()*820-410;if(P.every(p=>(p.x-x)**2+(p.z-z)**2>(HW+34)**2))sitios.push([x,z])}
const copias=(geo,m,lista,y,e)=>{const im=new T.InstancedMesh(geo,m,lista.length);lista.forEach(([x,z],k)=>{const s=e*(.7+az()*.7);o.position.set(x,y*s,z);o.rotation.set(0,az()*6,0);o.scale.setScalar(s);o.updateMatrix();im.setMatrixAt(k,o.matrix)});S.add(im)};
copias(pg('cactus'),pm,sitios.slice(0,90),0,16);
copias(new T.DodecahedronGeometry(1),mat('#a9714a'),sitios.slice(90),1,5);
const g=new T.Group();g.position.copy(P[0]);g.position.y=alto(0);g.rotation.y=Math.atan2(D[0].x,D[0].z);S.add(g);
for(const s of[-1,1])modelo('cactus',s*(HW+6),0,0,24,0,g);
mesh(box,mat('#a5512b'),0,19,0,g).scale.set(HW*2+12,3,2);
mundos.push(agrupar(antes));trazados.push([P.slice(),D.slice()])}
// sube barriles, pelotas, cañones, etc. a la altura de las lomas
function alzar(){for(const e of haz)for(const{o}of e.objs){const u=o.userData;if(o.position.y!==u.puesto)u.base=o.position.y;o.position.y=u.puesto=u.base+suelo(o.position.x,o.position.z)}
orbe.position.y=3.5+suelo(orbe.position.x,orbe.position.z)}
// cambia la pista activa
function usar(k){pista=k;P.splice(0,N,...trazados[k][0]);D.splice(0,N,...trazados[k][1]);mundos.forEach((m,i)=>m.visible=i==k);orbe.position.copy(off(135,0,3.5))}
usar(0);
