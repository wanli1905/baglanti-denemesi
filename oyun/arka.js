// Üç boyutlu arka sahneler: uzakta Süphan ve karşı kıyı, ortada Van kayası ile hisar, burunlar ve ada, yakında sazlık ve ağaç.
// Dağ gerçek yükseklik verisinden çıkarılıp fırçayla yontuldu (arac/uzak_yontu.py), ötekiler arac/arka_parca.py. Yerleri buradan değişir.
// Sahneler: avlu, yol2 (Göl kıyısı), gol (canavarın iskelesi), ada (buluşma). Dağ tek parçadır, sahneden sahneye taşınır.
import * as THREE from 'three';
import {gravur,U} from './gravur.js';import {M} from './sahne.js';import {SUY} from './gol.js';
let s0=41;const R=()=>(s0=(s0*16807)%2147483647)/2147483647,v3=(...a)=>new THREE.Vector3(...a);
const geo=ad=>{let g;M[ad].scene.traverse(q=>{if(q.isMesh)g=q.geometry});return g};
/* uzaklık sisi bölümünkinden ayrı: derinlikte kaybolmasın diye her kuşağın kendi başı ve boyu var. Karanlığı (fırtına) bölümden gelir */
const SIS=[];
function boya(o,bas,boy,esin=0){const m=gravur(o),v=new THREE.Vector4(bas,boy,0,0);SIS.push(v);m.vertexColors=true;m.userData.u.uSis={value:v};if(esin){const f=m.onBeforeCompile,k=m.customProgramCacheKey();m.customProgramCacheKey=()=>k+'esin'+esin;
  m.onBeforeCompile=s=>{f(s);s.vertexShader='uniform float uZaman;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   {vec3 y0=instanceMatrix[3].xyz;float h=max(0.,position.y),e=sin(uZaman*1.3+y0.x*.55+y0.z*.3)+.45*sin(uZaman*3.1+y0.x*2.1+position.x*3.);transformed.x+=e*h*h*${esin.toFixed(4)};transformed.z+=.5*e*h*h*${esin.toFixed(4)};}`)}}
 return m}
/* dağın yeri: x orta, pay kameranın hızının ne kadarıyla geldiği, y su yüzü, z kıyısı, sis, bul uzak bulanıklığı, x1 bundan önce duvarlar kapatır */
const SAHNE={avlu:{x:40,pay:.80,y:-9,z:-74,sis:[50,125],bul:.34,x1:14},yol2:{x:525,pay:.78,y:SUY,z:-76,sis:[56,120],bul:.34},gol:{x:217,pay:.55,y:SUY,z:-76,sis:[56,120],bul:.34},ada:{x:257,pay:.55,y:SUY,z:-76,sis:[34,92],bul:.45},
 yol3:{x:1005,pay:.84,y:-7.5,z:-66,sis:[40,110],bul:.30},boga:{x:1163,pay:.55,y:-7.5,z:-66,sis:[40,110],bul:.34}};
export class Arka{
 constructor(S,gol){this.S=S;this.g={};for(const k in SAHNE){const g=this.g[k]=new THREE.Group();g.visible=false;S.s.add(g)}this.yer=null;
  const KAR=`{float kn=sin(vBag.x*1.7+sin(vBag.z*1.3)*1.4)*.5+sin(vBag.x*4.3+vBag.z*3.1)*.28+sin(vBag.y*6.+vBag.x*2.2)*.2;float ks=smoothstep(4.6-7.*uKarO,9.5-6.5*uKarO,vBag.y+kn*1.7)*smoothstep(.16-.14*uKarO,.46-.10*uKarO,N.y+kn*.10+smoothstep(9.,17.,vBag.y)*.20);vec3 kk=mix(vec3(.50,.61,.76),vec3(1.,.985,.95),smoothstep(.26,.60,t))*mix(vec3(1.),mix(uGk*1.25,uGs,smoothstep(.2,.55,t)),.55);son=mix(son,mix(kk,mur,m*.42),ks*.94);}`,
   OT=`{float yn=sin(vDP.x*.9+1.5*sin(vDP.z*.7))*sin(vDP.y*1.6+vDP.x*.5)*.5+.5;son=mix(son,son*vec3(.74,.88,.52),smoothstep(.45,.85,N.y)*smoothstep(.25,.6,yn)*.8);float su=smoothstep(.55,.05,vBag.y);son*=mix(1.,.62,su);}`;
  const ekle=(g,ad,mal,x,y,z,o=1,d=0)=>{const m=new THREE.Mesh(geo(ad),mal);m.position.set(x,y,z);m.rotation.y=d;Array.isArray(o)?m.scale.set(...o):m.scale.setScalar(o);m.updateMatrixWorld(true);g.add(m);return m};
  this.dm=boya({renk:0xcbbfae,ton:[.90,.98,1.12],son:KAR},56,120);this.dag=ekle(S.s,'uzak',this.dm,0,0,0);this.dag.frustumCulled=false;this.dag.visible=false;
  const ky=boya({renk:0xd2c4a8,ton:[1.02,.98,.90],son:OT},16,95),hs=boya({renk:0xdcc9a2,ton:[1.10,.95,.76]},16,110);
  const burun=(g,x,y,z,o,d,h)=>{const b=ekle(g,'burun',ky,x,y-.1,z,o,d);if(h)ekle(g,'hisar',hs,x,y-.1,z,o,d);b.userData.y=y;return b};
  // ağaç ve saz: kayanın gerçek yüzeyine oturur, öbekler ayrı çizilir
  const rc=new THREE.Raycaster(),as=v3(0,-1,0),q=new THREE.Object3D(),dik=(g,ad,mal,L)=>{if(!L.length)return;const m=new THREE.InstancedMesh(geo(ad),mal,L.length);L.forEach(([x,y,z,o,d=R()*6.3],i)=>{q.position.set(x,y,z);q.rotation.set(0,d,0);q.scale.set(o*(.85+R()*.3),o*(.85+R()*.35),o*(.85+R()*.3));q.updateMatrix();m.setMatrixAt(i,q.matrix)});m.computeBoundingSphere();g.add(m);return m};
  const yuz=(b,x,z)=>{rc.set(v3(x,40,z),as);const h=rc.intersectObject(b)[0];return h&&h.point.y>b.userData.y+.25&&h.face.normal.y>.12?h.point.y:null};
  const sv=boya({renk:0x93956e,ton:[.74,.98,.66]},16,95,.0016),cl=boya({renk:0xa09c74,ton:[.80,.98,.62]},16,95,.004),sm=boya({renk:0xc9b583,ton:[.96,1.0,.64],iki:true},14,70,.014);
  const orman=(g,A,ek=[])=>{const SV=[...ek],CL=[];for(const[b,x0,x1,z0,z1,n,o]of A)for(let i=0;i<n;i++){const x=x0+(x1-x0)*R(),z=z0+(z1-z0)*R(),y=yuz(b,x,z);if(y!==null)(i%5<2?SV:CL).push([x,y-.12,z,o*(.8+R()*.6)])}dik(g,'servi',sv,SV);dik(g,'cali',cl,CL)};
  const sazlik=(g,A)=>{const ob=new Map();for(const[x0,x1,n,z=-8.7,d=5]of A)for(let i=0;i<n;i++){const s=[x0+(x1-x0)*R(),SUY-.25,z-R()*R()*d,.62+R()*R()*.62],k=Math.floor(s[0]/24);ob.has(k)?ob.get(k).push(s):ob.set(k,[s])}for(const L of ob.values())dik(g,'saz',sm,L)};
  {// Göl kıyısı: Van kayası ve hisar, iki burun, ada, sazlık
   const g=this.g.yol2,a=burun(g,474,SUY,-46,1,-.10,true),b=burun(g,579,SUY,-50,[-1.05,.82,1],.12);burun(g,534,SUY,-66,[.34,.30,.34],.3,true);
   orman(g,[[a,455,496,-43.5,-39.5,60,.62],[a,478,494,-47,-42,26,.58],[b,557,601,-47.5,-44,60,.66],[b,559,574,-51,-46,24,.60]]);
   sazlik(g,[[447,452,7],[456,462,8],[466.5,471,7],[477,488,13],[496,499,4],[507,513,8],[519,523,5],[530,540,12]])}
  {// göl canavarı: kıyıdaki hisar artık solda kalır; eski düz ada kalkar
   const g=this.g.gol;for(const p of[...gol.g.children])if(p.position.z<-30)gol.g.remove(p);
   const a=burun(g,192,SUY,-50,[.92,.80,.9],-.06,true),b=burun(g,252,SUY,-62,[-.72,.50,.8],.16);
   orman(g,[[a,178,212,-47.6,-43.5,56,.58],[a,198,211,-50,-46,24,.54],[b,236,262,-60,-57,40,.56]]);
   sazlik(g,[[186,190.5,9,-4.5,5],[196.6,199.5,5,-5.2,3],[224.6,229,8,-5,4]])}
  {// buluşma adası: şafak sisinde uzak hisar, harabenin arkasında serviler, suya bakan badem ağacı (rivayet 12-1)
   const g=this.g.ada,a=burun(g,226,SUY,-60,[.86,.74,.9],-.05,true),b=burun(g,292,SUY,-58,[-.80,.52,.9],.12);
   orman(g,[[a,212,245,-57.5,-54,50,.58],[b,276,306,-56,-52.5,40,.58]]);
   sazlik(g,[[238,242,6],[247.5,251.5,7],[258.5,263,8],[267,272,6]]);this.badem(g,260.0,0,-5.3,1.4);dik(g,'cali',cl,[[259.5,-.05,-5.0,.30],[261.0,-.06,-5.9,.44],[252.2,-.05,-5.8,.40]]);
   // ortadaki geçit (x 253-259) suya gömülür: üstündeki çakıllar onunla iner. Oraya başka şey koyma, havada kalır
   this.gecit=gol.gecit;this.ck=[];this.cy=0;const mt=new THREE.Matrix4();for(const m of S.ck)for(let i=0;i<m.count;i++){m.getMatrixAt(i,mt);const x=mt.elements[12];if(x>252.9&&x<259.1)this.ck.push([m,i,mt.elements[13]])}}
  {// avlu: uçurumun ötesinde göl, kıyıda hisar; avlunun sonunda inen burun. Eski uzak kale ve boşlukta duran kuleler kalkar
   const g=this.g.avlu,y=-9;for(const p of[...S.s.children])if(p.isGroup&&p.position.z<-24&&p.position.z>-50&&p.position.x>0&&p.position.x<60)S.s.remove(p);
   const a=burun(g,33,y,-52,[.95,1.06,.95],-.08,true),b=burun(g,128,y,-56,[-1.1,.95,1],.10);
   orman(g,[[a,17,53,-49.5,-45.4,60,.66],[a,38,52,-53,-48,26,.62],[b,106,150,-53.5,-49.5,64,.68]],[[48.6,4.6,-11,1.12],[50.4,4.2,-12.2,1.22],[53.9,4.4,-11.4,1.05],[57.6,4.9,-12,1.16]]);
   const gl=S.s.children.find(p=>p.isMesh&&p.geometry.type==='PlaneGeometry'&&p.position.y===-9&&p.position.z===-78);if(gl){gl.material=boya({renk:0xd8c8aa,ton:[.50,1.02,1.10]},22,120);gl.material.vertexColors=false}}
  {// Karlı geçit ve boğanın düzlüğü: aşağıda karlı ova ile göl, karşıda Nemrut; yakında karlı burunlar ve serviler
   const ova=(g,x,w)=>{const X=Math.round(w/5),Z=16,p=new Float32Array((X+1)*(Z+1)*3),ix=[];for(let j=0;j<=Z;j++)for(let i=0;i<=X;i++){const a=(i/X-.5)*w,z=-8.6-(j/Z)**1.5*62,k=Math.sin(a*.11+z*.13)*.8+Math.sin(a*.27-z*.19+2)*.45+Math.sin(a*.06+1)*1.1;p.set([a,(z>-44?1:Math.max(0,1-(-44-z)/6))*(k+1.1)-(z<-46?.9:0)+(j===0?-.6:0),z],(j*(X+1)+i)*3);if(i<X&&j<Z){const q=j*(X+1)+i;ix.push(q,q+1,q+X+1,q+1,q+X+2,q+X+1)}}
    const e=new THREE.BufferGeometry();e.setAttribute('position',new THREE.BufferAttribute(p,3));e.setIndex(ix);e.computeVertexNormals();const m=new THREE.Mesh(e,ovm);m.position.set(x,-7.4,0);g.add(m);const gl=new THREE.Mesh(new THREE.PlaneGeometry(w*1.3,60),glm);gl.rotation.x=-Math.PI/2;gl.position.set(x,-7.6,-76);g.add(gl)};
   const ovm=boya({renk:0xd2c4a8,ton:[.96,.99,1.06]},14,80),glm=boya({renk:0xb9a98a,ton:[.46,.86,1.10]},30,120);ovm.vertexColors=glm.vertexColors=false;ovm.side=THREE.DoubleSide;
   const g=this.g.yol3,y=-7.5;ova(g,1005,330);const a=burun(g,938,y,-44,[1.0,1.05,1],-.08,true),b=burun(g,1014,y,-50,[-.9,.72,1],.14),c=burun(g,1083,y,-43,[1.05,1.15,1],.10);
   orman(g,[[a,918,962,-41.5,-37.5,50,.64],[b,994,1036,-47.5,-44,44,.60],[c,1062,1104,-40.5,-36.5,50,.66]],[[914,-6.3,-16,1.1],[917.4,-6.2,-18,1.25],[966,-6.1,-15.6,1.15],[1009,-6.2,-15,1.2],[1012.6,-6.3,-17,1.0],[1052,-6.2,-16,1.25],[1096,-6.1,-16.5,1.1]]);
   const h=this.g.boga;ova(h,1163,200);const d=burun(h,1136,y,-42,[.95,1.0,.95],-.06),f=burun(h,1196,y,-45,[-.95,.9,1],.12,true);
   orman(h,[[d,1116,1156,-39.5,-35.5,44,.62],[f,1176,1216,-42.5,-38.5,44,.62]],[[1149,-6.2,-15,1.2],[1178,-6.2,-16,1.15]])}
 }
 badem(g,x,y,z,o){const t=new THREE.Group();t.position.set(x,y,z);t.scale.setScalar(o);t.rotation.y=-.35;g.add(t);
  const gv=new THREE.Mesh(geo('bademg'),boya({renk:0xcdb294,ton:[1.06,.94,.84]},16,40));gv.castShadow=gv.receiveShadow=true;t.add(gv);
  // çiçekler ince dalların kendi yüzeyine serpilir
  const p=geo('bademg').attributes.position,N=geo('bademg').attributes.normal,U0=[];for(let i=0;i<p.count;i++)if(p.getY(i)>1.74||p.getY(i)>1.28&&Math.abs(p.getX(i))>1.0)U0.push(i);
  const n=300,m=new THREE.InstancedMesh(geo('cicek'),boya({renk:0xf3ddd2,ton:[1.10,.94,.94],iki:true,son:'{float r=length(vBag);son=mix(son,mix(vec3(.93,.52,.58),vec3(1.,.90,.88),smoothstep(.015,.15,r))*(.62+.46*t),.88);}'},16,40,.0),n),q=new THREE.Object3D();
  for(let i=0;i<n;i++){const k=U0[(R()*U0.length)|0],u=.03+R()*.13;q.position.set(p.getX(k)+N.getX(k)*u,p.getY(k)+N.getY(k)*u+.02,p.getZ(k)+N.getZ(k)*u);q.rotation.set(R()*6.3,R()*6.3,R()*6.3);q.scale.setScalar(.62+R()*.62);q.updateMatrix();m.setMatrixAt(i,q.matrix)}m.castShadow=true;m.computeBoundingSphere();t.add(m)}
 guncelle(yol,oda,kam){const ad=oda===2?'gol':oda===3?'ada':oda===4?'boga':oda||yol===1?null:yol===2?'yol2':yol===3?'yol3':'avlu',S=this.S;
  if(ad!==this.yer){this.yer=ad;for(const k in this.g)this.g[k].visible=k===ad;const A=SAHNE[ad];S.odak.value=A?A.bul:.8;if(A){this.dag.position.set(A.x,A.y-.02,A.z);this.dm.userData.u.uSis.value.set(A.sis[0],A.sis[1],0,0)}}
  if(!ad){this.dag.visible=false;return}
  const A=SAHNE[ad],x=kam.position.x;this.dag.visible=!(x<A.x1);S.dag.visible=!this.dag.visible;this.dag.position.x=A.x+(x-A.x)*A.pay;const z=U.uSis.value.z;for(const v of SIS)v.z=z;
  const y=this.gecit.position.y;if(y!==this.cy){this.cy=y;for(const[m,i,h]of this.ck){m.instanceMatrix.array[i*16+13]=h+y;m.instanceMatrix.needsUpdate=true}}}
}
