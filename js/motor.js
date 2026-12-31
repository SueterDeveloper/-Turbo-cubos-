const T=THREE,$=i=>document.getElementById(i),N=600,HW=19,LAPS=3;
// texturas: solo cargan desde un servidor web; con doble clic se usan colores lisos
const WEB=location.protocol!=='file:';
function skin(m,n,r=1){if(WEB)new T.TextureLoader().load(`assets/img/${n}.png`,t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(r,r);m.map=t;m.color.set('#ffffff');m.needsUpdate=true});return m}
const R=new T.WebGLRenderer({antialias:false});R.setPixelRatio(Math.min(devicePixelRatio,1));$('gl').appendChild(R.domElement);
const S=new T.Scene();S.background=new T.Color('#9fdcf0');S.fog=new T.Fog('#9fdcf0',220,720);
const C=new T.PerspectiveCamera(65,1,.5,1200);
function size(){R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()}onresize=size;size();
S.add(new T.HemisphereLight(0xffffff,0x8a7a55,.85));const sun=new T.DirectionalLight(0xfff2d0,.55);sun.position.set(1,2,.5);S.add(sun);
const mat=c=>new T.MeshLambertMaterial({color:c,side:T.DoubleSide});
function mesh(g,m,x=0,y=0,z=0,p=S){const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o}
mesh(new T.PlaneGeometry(2000,2000),mat('#1f8fb0'),0,-1.2).rotation.x=-Math.PI/2; // mar
