// escenario del menú
const show=new T.Group();S.add(show);const mine=mat(kc[0]);
const hero=mesh(geo(CH),vm,0,0,2,show);hero.scale.setScalar(1.3);
const sk=kart(mine,show);sk.position.set(8,0,-2);sk.rotation.y=-.6;
// isla del menú, en la laguna central
mesh(new T.CylinderGeometry(30,34,2,28),mat('#e9cf8e'),0,-1,-6,show);mesh(box,mat('#a8743f'),0,.05,0,show).scale.set(22,.1,9);
modelo('ship-pirate-large',-19,-1,-48,2.6,1.2,show);modelo('ship-ghost',34,-1,-80,2.6,-1,show);
modelo('tower-complete-large',17,0,-18,1.7,-.4,show);
for(const[n,x,z,s,r]of[['palm-detailed-bend',-26,-6,2.6,0],['palm-straight',-20,-2,2,2],['palm-detailed-straight',23,-8,2.3,1],['chest',-7,2,2,.7],['barrel',13,1,1.8,0],['barrel',14.5,-1.5,1.8,1],['cannon',-12,0,1.8,.9],['flag-pirate-high',9,-9,2.4,0],['rocks-sand-a',-25,-12,2,0],['rocks-sand-b',26,3,1.4,2]])modelo(n,x,0,z,s,r,show);
let ropa='#fafafa';
function dress(){for(const m of[cars[0].m,hero]){m.geometry.dispose();m.geometry=geo(CH,ropa)}[...$('sr').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.c==ropa))}
function paint(col){const rest=colors.filter(c=>c!=col);cars.forEach((c,i)=>{kc[i]=i?rest[i-1]:col;c.km.color.set(kc[i]);if(i){c.m.geometry.dispose();c.m.geometry=geo(CH,kc[i])}});mine.color.set(col);[...$('sw').children].forEach((b,i)=>b.setAttribute('aria-pressed',colors[i]==col))}
['#fafafa',...colors,'#26282c'].forEach((c,i)=>{const b=document.createElement('button');b.style.background=c;b.dataset.c=c;b.setAttribute('aria-label','ropa '+['blanca','roja','rosa','azul','verde','morada','naranja','negra'][i]);b.onclick=()=>{ropa=c;dress()};$('sr').appendChild(b)});dress();
['rojo','rosa','azul','verde','morado','naranja'].forEach((n,i)=>{const b=document.createElement('button');b.style.background=colors[i];b.setAttribute('aria-label',n);b.onclick=()=>paint(colors[i]);$('sw').appendChild(b)});paint(colors[0]);
