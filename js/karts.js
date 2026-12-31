// modelos del usuario
function geo(d,shirt){const c=d[1].slice();if(shirt){const s=new T.Color(shirt);for(let i=0;i<c.length;i+=3)if(c[i]>.9&&c[i+1]>.9&&c[i+2]>.9)s.toArray(c,i)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(d[0],3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return g}
const vm=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),tyre=new T.CylinderGeometry(.9,.9,.8,12),ballG=geo(BL);
function kart(m,p=S){const g=new T.Group();p.add(g);mesh(box,m,0,1.1,0,g).scale.set(3.6,1,5);mesh(box,m,0,1,3,g).scale.set(2.4,.7,1.4);
for(const a of[-2.1,2.1])for(const b of[-1.7,1.9])mesh(tyre,mat('#222222'),a,.9,b,g).rotation.z=Math.PI/2;return g}
const colors=['#e8383d','#ff6fae','#2f86ff','#2fbf62','#8b4fe0','#ff9a1f'],names=['Tú','Rosita','Azulín','Verdecito','Morado'],kc=colors.slice(0,5);
const cars=names.map((n,i)=>{const km=mat(kc[i]),g=kart(km),m=mesh(geo(CH,i&&kc[i]),vm,0,.7,-.4,g);return{g,m,n,i,km}});
