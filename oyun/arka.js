// Göl kıyısının üç boyutlu arka sahnesi: uzakta Süphan ve karşı kıyı, ortada Van kayası ile hisar, burunlar ve ada, yakında sazlık.
// Dağ gerçek yükseklik verisinden çıkarılıp fırçayla yontuldu (arac/uzak_yontu.py), ötekiler arac/arka_parca.py. Yerleri buradan değişir.
import * as THREE from 'three';
import {gravur,U} from './gravur.js';import {M} from './sahne.js';import {SUY} from './gol.js';
let s0=41;const R=()=>(s0=(s0*16807)%2147483647)/2147483647,v3=(...a)=>new THREE.Vector3(...a);
const geo=ad=>{let g;M[ad].scene.traverse(q=>{if(q.isMesh)g=q.geometry});return g};
/* uzaklık sisi bölümünkinden ayrı: derinlikte kaybolmasın diye her kuşağın kendi başı ve boyu var */
function boya(o,bas,boy,esin=0){const m=gravur(o);m.vertexColors=true;m.userData.u.uSis={value:new THREE.Vector4(bas,boy,0,0)};if(esin){const f=m.onBeforeCompile,k=m.customProgramCacheKey();m.customProgramCacheKey=()=>k+'esin'+esin;
  m.onBeforeCompile=s=>{f(s);s.vertexShader='uniform float uZaman;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   {vec3 y0=instanceMatrix[3].xyz;float h=max(0.,position.y),e=sin(uZaman*1.3+y0.x*.55+y0.z*.3)+.45*sin(uZaman*3.1+y0.x*2.1+position.x*3.);transformed.x+=e*h*h*${esin.toFixed(4)};transformed.z+=.5*e*h*h*${esin.toFixed(4)};}`)}}
 return m}
export const ORTA=525;
export class Arka{
 constructor(S){this.S=S;const g=this.g=new THREE.Group();S.s.add(g);g.visible=false;this.n=0;
  const KAR=`{float kn=sin(vBag.x*1.7+sin(vBag.z*1.3)*1.4)*.5+sin(vBag.x*4.3+vBag.z*3.1)*.28+sin(vBag.y*6.+vBag.x*2.2)*.2;float ks=smoothstep(4.6,9.5,vBag.y+kn*1.7)*smoothstep(.16,.46,N.y+kn*.10+smoothstep(9.,17.,vBag.y)*.20);vec3 kk=mix(vec3(.50,.61,.76),vec3(1.,.985,.95),smoothstep(.26,.60,t));son=mix(son,mix(kk,mur,m*.42),ks*.94);}`,
   OT=`{float yn=sin(vDP.x*.9+1.5*sin(vDP.z*.7))*sin(vDP.y*1.6+vDP.x*.5)*.5+.5;son=mix(son,son*vec3(.74,.88,.52),smoothstep(.45,.85,N.y)*smoothstep(.25,.6,yn)*.8);float su=smoothstep(.55,.05,vBag.y);son*=mix(1.,.62,su);}`;
  const ekle=(ad,mal,x,y,z,o=1,d=0)=>{const m=new THREE.Mesh(geo(ad),mal);m.position.set(x,y,z);m.rotation.y=d;Array.isArray(o)?m.scale.set(...o):m.scale.setScalar(o);m.updateMatrixWorld(true);g.add(m);return m};
  // uzak: dağ kameranın hızının bir bölümüyle gelir, böylece bütün yol boyunca karşıda kalır
  this.dag=ekle('uzak',boya({renk:0xcbbfae,ton:[.90,.98,1.12],son:KAR},56,120),ORTA,SUY-.02,-76);this.dag.frustumCulled=false;
  // orta: Van kayası ve hisar, iki burun, ada
  const ky=boya({renk:0xd2c4a8,ton:[1.02,.98,.90],son:OT},16,95),hs=boya({renk:0xdcc9a2,ton:[1.10,.95,.76]},16,110),kaya=[];
  const burun=(x,z,o,d,h)=>{const b=ekle('burun',ky,x,SUY-.1,z,o,d);kaya.push(b);if(h)ekle('hisar',hs,x,SUY-.1,z,o,d);return b};
  burun(474,-46,1,-.10,true);burun(579,-50,[-1.05,.82,1],.12,false);burun(534,-66,[.34,.30,.34],.3,true);
  // ağaçlar: kayanın gerçek yüzeyine oturur
  const rc=new THREE.Raycaster(),as=v3(0,-1,0),q=new THREE.Object3D(),dik=(ad,mal,L)=>{const m=new THREE.InstancedMesh(geo(ad),mal,L.length);L.forEach(([x,y,z,o,d=R()*6.3],i)=>{q.position.set(x,y,z);q.rotation.set(0,d,0);q.scale.set(o*(.85+R()*.3),o*(.85+R()*.35),o*(.85+R()*.3));q.updateMatrix();m.setMatrixAt(i,q.matrix)});m.computeBoundingSphere();g.add(m);return m};
  const yuz=(b,x,z)=>{rc.set(v3(x,40,z),as);const h=rc.intersectObject(b)[0];return h&&h.point.y>SUY+.25&&h.face.normal.y>.12?h.point.y:null};
  const SV=[],CL=[];for(const[b,x0,x1,z0,z1,n,o]of[[kaya[0],455,496,-43.5,-39.5,60,.62],[kaya[0],478,494,-47,-42,26,.58],[kaya[1],557,601,-47.5,-44,60,.66],[kaya[1],559,574,-51,-46,24,.60]])for(let i=0;i<n;i++){const x=x0+(x1-x0)*R(),z=z0+(z1-z0)*R(),y=yuz(b,x,z);if(y!==null)(i%5<2?SV:CL).push([x,y-.12,z,o*(.8+R()*.6)])}
  this.sv=dik('servi',boya({renk:0x93956e,ton:[.74,.98,.66]},16,95,.0016),SV);this.cl=dik('cali',boya({renk:0xa09c74,ton:[.80,.98,.62]},16,95,.004),CL);
  // yakın: sazlık öbek öbek, kıyı taşının hemen ardında
  const SZ=[];for(const[x0,x1,n]of[[447,452,7],[456,462,8],[466.5,471,7],[477,488,13],[496,499,4],[507,513,8],[519,523,5],[530,540,12]])for(let i=0;i<n;i++)SZ.push([x0+(x1-x0)*R(),SUY-.25,-8.7-R()*R()*5,.62+R()*R()*.62]);
  // 24 metrelik öbekler: görünmeyen çizilmez
  const sm=boya({renk:0xc9b583,ton:[.96,1.0,.64],iki:true},14,70,.014),ob=new Map();for(const s of SZ){const k=Math.floor(s[0]/24);ob.has(k)?ob.get(k).push(s):ob.set(k,[s])}this.sz=[...ob.values()].map(L=>dik('saz',sm,L));
 }
 guncelle(yol,kam){const a=yol===2;if(a!==this.g.visible){this.g.visible=a;this.S.odak&&(this.S.odak.value=a?.34:.8)}if(!a)return;this.S.dag.visible=false;this.dag.position.x=ORTA+(kam.position.x-ORTA)*.78}
}
