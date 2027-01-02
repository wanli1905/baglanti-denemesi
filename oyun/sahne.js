// Van Kalesi avlusu: yontulmuş parçaların yerleşimi, gökyüzü, ateş, toz ve ışık huzmeleri
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {gravur,U,EFD,EFG,KAR} from './gravur.js';import {LEVHA,KAPI,KY,zemin,YERLER} from './kural.js';
export const M={};
const v3=(...a)=>new THREE.Vector3(...a);
let s0=11;const R=()=>(s0=(s0*16807)%2147483647)/2147483647;
export async function yukle(ilerle){const L=new GLTFLoader(),A=Object.keys(window.MODEL);let i=0;
 const eski=window.createImageBitmap;window.createImageBitmap=undefined;
 for(const a of A){const b=Uint8Array.from(atob(window.MODEL[a]),c=>c.charCodeAt(0)).buffer;delete window.MODEL[a];M[a]=await new Promise((o,x)=>L.parse(b,'',o,x));ilerle(++i/A.length);await new Promise(r=>setTimeout(r))}
 window.createImageBitmap=eski}
const doku=f=>new Promise((o,x)=>new THREE.TextureLoader().load(f,t=>{t.colorSpace=THREE.NoColorSpace;o(t)},undefined,x));
/* çivi yazısı dokusu: r = çizgi, g = satır sırası */
function yaziDoku(w,h,sat){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,w,h);const H=h/sat;
 const kama=(a,b,L,d)=>{x.save();x.translate(a,b);x.rotate(d);x.beginPath();x.moveTo(-H*.13,0);x.lineTo(H*.13,0);x.lineTo(H*.03,H*.16);x.lineTo(H*.022,L);x.lineTo(-H*.022,L);x.lineTo(-H*.03,H*.16);x.fill();x.restore()};
 for(let r=0;r<sat;r++){x.fillStyle=`rgb(255,${Math.round(255*(r+.5)/sat)},0)`;const y=r*H+H*.16;let a=H*.3;while(a<w-H*.5){const t=R();
   if(t<.3){kama(a,y,H*.62,0);a+=H*.24}else if(t<.5){kama(a,y,H*.62,0);kama(a+H*.2,y,H*.62,0);a+=H*.46}else if(t<.72){kama(a,y+H*.2*(1+(R()*2|0)),H*.5,-Math.PI/2);a+=H*.56}else if(t<.88){kama(a+H*.16,y+H*.1,H*.32,.75);kama(a+H*.16,y+H*.52,H*.26,2.3);a+=H*.36}else{kama(a,y+H*.1,H*.5,-Math.PI/2);kama(a,y+H*.42,H*.5,-Math.PI/2);kama(a+H*.2,y,H*.62,0);a+=H*.58}a+=H*.06}}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;t.anisotropy=4;return t}
/* bölümlerin boyası: gs güneş, gk gölge, a ufuk, u gök, k karanlık, w ıslaklık. 0 avlu ikindisi, 1 mezar, 2 göl, 3 ada şafağı, f fırtına */
export const RENK={0:{gs:[1.10,.98,.78],gk:[.62,.70,1.0],a:[.97,.76,.52],u:[.56,.74,.84],k:[.10,.12,.20],w:.0},1:{gs:[.98,1.0,1.02],gk:[.42,.60,.98],a:[.20,.30,.44],u:[.10,.16,.28],k:[.045,.075,.125],w:1},
 2:{gs:[1.06,1.0,.86],gk:[.56,.78,1.0],a:[.88,.86,.74],u:[.46,.72,.84],k:[.07,.13,.20],w:.35},3:{gs:[1.12,.95,.84],gk:[.72,.68,1.02],a:[.99,.77,.66],u:[.72,.72,.90],k:[.12,.10,.20],w:.45},
 4:{gs:[1.04,1.0,.94],gk:[.60,.74,1.02],a:[.87,.875,.88],u:[.60,.68,.79],k:[.10,.14,.22],w:0},f:{gs:[.86,.96,1.06],gk:[.42,.58,.92],a:[.44,.58,.66],u:[.24,.34,.46],k:[.06,.11,.17],w:1}};
const FRIZ2=`{float y=(vBag.y-2.05)/.74;float a=vBag.x/.74;if(N.z>.55&&y>0.&&y<1.&&uRk>.004){vec2 f=vec2(fract(a)-.5,y-.5);float r=length(f),an=atan(f.y,f.x);float yp=.27+.05*cos(an*8.);
 vec3 c=vec3(.06,.36,.44);if(r<yp)c=vec3(.93,.86,.70);if(r<.13)c=vec3(.62,.12,.12);if(r<.05)c=vec3(.90,.66,.24);float ke=abs(y-.5)*2.;if(ke>.80)c=vec3(.78,.50,.18);if(ke>.90)c=vec3(.56,.12,.12);
 float yp2=sin(vDP.x*3.1+1.7*sin(vDP.y*4.3))*sin(vDP.y*5.7+vDP.x*1.3)*.5+.5;float as=smoothstep(.80,.55,yp2)*.82;c*=mix(uGk,uGs,smoothstep(.1,.7,t))*(.30+.95*t);son=mix(son,mix(c,mur,m*.62),as*uRk);}}`;
export class Sahne{
 constructor(){this.s=new THREE.Scene();const s=this.s;s.background=new THREE.Color(.90,.845,.73);
  s.add(this.hem=new THREE.HemisphereLight(0xffffff,0x9a8a78,.62));
  const g=this.gun=new THREE.DirectionalLight(0xffffff,3.05);g.castShadow=true;g.shadow.mapSize.set(1536,1536);g.shadow.bias=-.0007;g.shadow.normalBias=.035;Object.assign(g.shadow.camera,{left:-11.5,right:11.5,top:9.5,bottom:-8,near:1,far:52});s.add(g,g.target);
  this.tas=gravur({renk:0xd8c8aa});this.tas2=gravur({renk:0xc6b496});this.koyu=gravur({renk:0x8c7a64});this.tunc=gravur({renk:0xa89274,karakter:false,ton:[1.22,.90,.50],met:.6});
  /* taşların boyası: ocre sur ve Urartu duvar boyası, mavimsi bazalt sütun ve dikilitaş, yosunlu kaya */
  const FRIZ=`{float y=(vBag.y-2.62)/.74;float a=vBag.x/.74;if(N.z>.55&&y>0.&&y<1.&&uRk>.004){vec2 f=vec2(fract(a)-.5,y-.5);float r=length(f),an=atan(f.y,f.x);float yp=.27+.05*cos(an*8.);
 vec3 c=vec3(.13,.27,.55);if(r<yp)c=vec3(.93,.86,.70);if(r<.13)c=vec3(.62,.12,.12);if(r<.05)c=vec3(.90,.66,.24);float ke=abs(y-.5)*2.;if(ke>.80)c=vec3(.78,.50,.18);if(ke>.90)c=vec3(.56,.12,.12);
 float yp2=sin(vDP.x*3.1+1.7*sin(vDP.y*4.3))*sin(vDP.y*5.7+vDP.x*1.3)*.5+.5;float as=smoothstep(.80,.55,yp2)*.82;c*=mix(uGk,uGs,smoothstep(.1,.7,t))*(.30+.95*t);son=mix(son,mix(c,mur,m*.62),as*uRk);}}`,YOS=`{float yn=sin(vDP.x*2.1+1.5*sin(vDP.z*1.7))*sin(vDP.z*2.6+vDP.x*.8)*.5+.5+.15*sin(vDP.x*11.+vDP.y*13.);float ys=smoothstep(.30,.85,N.y)*smoothstep(.36,.66,yn)*uRk;son=mix(son,son*vec3(.66,.86,.46),ys*.75*(1.-uKarO));}`;const T=(renk,ton,son='')=>gravur({renk,ton,son});
  this.boya=new Map([[this.tas,{sur:T(0xd8c8aa,[1.07,.96,.83],FRIZ),kule:T(0xd8c8aa,[1.10,.93,.80]),sutun:T(0xd8c8aa,[.86,.98,1.14]),stel:T(0xc8bca4,[.74,.98,1.20]),zemin:T(0xd8c8aa,[1.05,.98,.88]),basamak:T(0xd8c8aa,[1.05,.98,.88]),kapi:T(0xd8c8aa,[1.12,.94,.84]),kaya1:T(0xd8c8aa,[1.0,1.0,.88],YOS),kaya2:T(0xd8c8aa,[1.0,1.0,.88],YOS),kaya3:T(0xd8c8aa,[1.02,.98,.90],YOS)}]]);this.alev=[];this.levha=[];this.toz=[];this.par=[];this.kx=1e9;
 }
 koy(ad,x,y,z,o=1,d=0,mal=this.tas,golge=!['zemin','sur'].includes(ad)){mal=this.boya.get(mal)?.[ad]||mal;const g=new THREE.Group();M[ad].scene.traverse(q=>{if(q.isMesh){const m=new THREE.Mesh(q.geometry,mal);m.castShadow=golge;m.receiveShadow=true;g.add(m)}});g.position.set(x,y,z);g.rotation.y=d;Array.isArray(o)?g.scale.set(...o):g.scale.setScalar(o);this.s.add(g);g.updateMatrixWorld(true);this.par?.push(g);return g}
 /* yalnız yakındaki parçalar çizilir: uzun bölüm yük getirmez. kendi görünürlüğü olanlar (kendi) karışmaz */
 static yakin(L,kx,r=27){for(const g of L)g.visible=Math.abs(g.position.x-kx)<r}
 async kur(){const K=(...a)=>this.koy(...a),PI=Math.PI;
  // döşeme
  for(let i=0;i<4;i++)K('zemin',-6+6*i,0,0,1,0);K('zemin',18,0,0,1,0);K('zemin',24,1.2,0,[1,1,1],0);K('zemin',24,-2.1,-.12,[1,1,1],0,this.koyu);
  for(const x of[42,48]){K('zemin',x,1.2,0,1,0);K('zemin',x,-2.1,-.12,1,0,this.koyu)}
  for(const x of[50,56,62,75.6,81.6,87.6,93.6,99.6]){K('zemin',x,KY,0,1,0);K('zemin',x,KY-3.3,-.12,1,0,this.koyu);K('zemin',x,KY-6.6,-.2,1,0,this.koyu)}
  // kurtların taraçası ve duvarda koşulan sur
  K('kule',45.4,-1.2,-8.1,[1,1.1,1]);K('sur',51.4,KY-.6,-7.9,[.95,.62,1]);K('sur',59,KY-.6,-7.9,[1,.86,1]);K('sutun',49.6,KY,-3.9,[1,.55,1],1);K('sutun',55.2,KY,-4.2,[1.05,1.15,1.05],2);K('sutun',60.8,KY,-3.9,[1,.34,1],3);K('kaya1',57.9,KY,-3.6,.75,2);K('kaya2',52.4,KY+.05,-5.4,.6,3);
  K('sur',82.4,KY-.6,-7.9,[1.0,.95,1]);K('kule',89.0,KY-2.6,-9.4);K('sutun',79.9,KY,-5.2,[1,.8,1],2);
  K('sur',68.8,-1.7,-2.52,[1.16,1.62,1]);K('sur',68.8,-7.5,-2.62,[1.14,1,1],0,this.koyu,false);K('kaya3',46.6,.5,-7.4,[.7,.9,.8],1.3);K('kule',63.4,KY-2.2,-6.2,[.95,.95,.95]);K('kule',74.6,KY-3,-6.6,[1,1,1]);K('kaya3',68.6,-8,-2.2,[1.4,1.6,1.1],.6,this.koyu,false)
  K('zemin',-12,0,0,1,0);
  K('basamak',18.62,0,0,[1.04,1,1],0);K('basamak',18.6,0,-3.35,[1.04,1,1],0);K('basamak',19.22,.4,0,[.52,1,1],0);K('basamak',19.22,.4,-3.35,[.52,1,1],0);
  // surlar ve kuleler
  K('sur',-9,0,-7.9);K('kule',-3.1,0,-8.2);K('sur',3,0,-7.9);K('sur',11,0,-7.9);K('kule',17,0,-8.0);K('sur',23.4,1.2,-8.6,[.86,.72,1]);
  K('kule',2,4,-25,1.35,.3,this.tas,false);K('sur',12,3.5,-26,[1.9,1.5,1.4],0,this.tas,false);K('kule',23,2.5,-27,1.5,-.2,this.tas,false);
  // uçurumun ötesi: kaya üstünde uzak kale
  K('kaya3',36,-9,-40,[4.6,4.2,3.5],.4,this.tas,false);K('kaya3',49,-10,-44,[4.4,4.6,3.6],2.2,this.tas,false);K('kule',37,1.0,-41,1.15,.2,this.tas,false);K('kule',44,.5,-42,1.0,-.1,this.tas,false);K('sur',40.6,.4,-42,[.7,.8,1],0,this.tas,false);
  K('kaya3',28,-6,-15,[1.5,1.7,1.4],1.1,this.tas2,false);K('kaya3',35.5,-7.6,-17,[1.7,1.6,1.4],3.0,this.tas2,false);
  // Meher Kapı kayası
  this.kapi=K('kapi',KAPI,KY,-3.55,[1,1.02,1]);K('kaya3',KAPI+8.9,KY+.8,-6.6,[1.25,1.9,1.3],.5);K('kaya3',41.2,.8,-7.6,[1.0,1.5,1.2],2.4);K('kaya3',KAPI+2.4,KY+5.2,-13,[2.2,1.6,1.3],4.0);K('kaya2',KAPI-4.4,KY+.2,-3.6,.95,1.2);K('kaya1',KAPI+5.6,KY+.1,-2.7,1.0,.3);
  // avlu eşyası
  for(const[x,y,o]of[[.6,0,1.18],[6.6,0,1.25],[12.8,0,1.12]])K('sutun',x,y,-4.1,[1.1,o,1.1],x);
  K('stel',24.9,1.2,-1.75,.92,-.12);K('kaya1',-3.2,.05,-2.4,.8,2);K('kaya2',15.6,.1,-5.2,.7,1);K('kaya1',10.1,0,-5.6,.7,4);
  for(const[x,y,z]of[[3.6,0,-2.35],[14.6,0,-2.5],[KAPI-3.3,KY,-1.7],[KAPI+3.5,KY,-1.7],[53.2,KY,-2.3],[63.2,KY,-1.9],[74.7,KY,-2.3]]){K('mangal',x,y,z,.95,x,this.tunc);this.ates(x,y+1.36,z)}
  // ön plan: koyu siluetler derinlik verir
  this.on=gravur({renk:0x3a3028});K('kaya1',1.6,-1.3,3.7,.9,1,this.on,false);K('kaya2',22.6,-.6,3.6,.8,2,this.on,false);K('sutun',-4.6,-1.2,3.4,[1,1.5,1],0,this.on,false);
  // uçurum duvarları
  K('kaya3',25.6,-5.3,-3.4,[.9,1.2,1.2],.2,this.koyu,false);K('kaya3',40.6,-5.2,-3.6,[.9,1.2,1.2],2,this.koyu,false);
  // göl
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(360,120),gravur({renk:0xe9dcc2,ton:[.50,1.02,1.10]}));gl.rotation.x=-PI/2;gl.position.set(30,-9,-78);this.s.add(gl);
  // gökyüzü ve Süphan
  const[gok,dag,ef]=await Promise.all([doku('resim/gok.webp'),doku('resim/dag.webp'),doku('resim/efekt.webp')]);EFD.value=ef;
  const res=(t,w,h,x,y,z,a,k)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.ShaderMaterial({transparent:a,depthWrite:!a,uniforms:{t:{value:t},k:{value:k},n:{value:0},rk:U.uRk,ua:U.uUzA,uu:U.uUzU,kr:U.uKrn,d:{value:a?1:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D t;uniform float k,n,rk,d;uniform vec3 ua,uu,kr;void main(){vec4 c=texture2D(t,v);if(c.a<.02)discard;vec3 q=mix(c.rgb,vec3(.93,.885,.79),k);q=mix(q,(q-.30)*vec3(.62,.58,.54)+vec3(.19,.165,.14),n);float L=dot(c.rgb,vec3(.3,.59,.11));vec3 bz=d>.5?mix(ua,mix(vec3(.46,.56,.74),vec3(1.02,1.0,.98),smoothstep(.45,.85,L)),1.-k*.8)*(.55+.55*L):mix(ua,uu,smoothstep(.16,.52,v.y))*(.62+.50*L);bz=mix(bz,kr*1.5+bz*.30,n);q=mix(q,bz,rk);gl_FragColor=vec4(q,c.a);}'}));m.position.set(x,y,z);m.renderOrder=-10;this.s.add(m);return m};
  this.gok=res(gok,250,71,30,26,-140,false,.10);this.dag=res(dag,230,35,42,2,-120,true,.42);
  // kapıdaki yazıt: ışık değdikçe satır satır yanar
  this.yazi={value:0};const yt=yaziDoku(512,960,17);
  this.yz=new THREE.Mesh(new THREE.PlaneGeometry(2.24,4.2),gravur({renk:0xd8c8aa,map:yt,ekU:{uYaz:this.yazi},ek:'float cv=hamD.r;float sr=hamD.g;float yn=smoothstep(sr*.92,sr*.92+.07,uYaz*1.06);diffuseColor.rgb=vec3(.72,.63,.49)*(1.-.72*cv*(1.-yn));',son:'son=mix(son,vec3(1.,.97,.88),cv*yn);son+=vec3(1.,.9,.7)*.16*yn;'}));
  const kz=this.kapi.position;this.yz.position.set(KAPI,KY+(.32+2.2)*1.02,kz.z+.25-.80+.03);this.yz.receiveShadow=true;this.s.add(this.yz);
  this.yarik=new THREE.Mesh(new THREE.PlaneGeometry(2.3,4.3),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{a:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float a;void main(){float d=abs(v.x-.5)*2.;float k=smoothstep(a,a*.55-.02,d)*step(.001,a);gl_FragColor=vec4(1.,.97,.89,k);}'}));this.yarik.position.copy(this.yz.position);this.yarik.position.z+=.02;this.s.add(this.yarik);
  // gizli yol
  LEVHA.forEach(([x,y],i)=>{const u={uAc:{value:0}};const m=gravur({renk:0xf0e4c8,ekU:u,ek:`float hs=fract(sin(dot(floor(vDP*13.),vec3(12.98,78.23,37.7)))*43758.5);if(hs>uAc*1.05)discard;`,son:'son=mix(son,vec3(1.,.96,.86),(1.-uAc)*.85+smoothstep(.12,.0,abs(hs-uAc))*.8*step(uAc,.98));'});const g=this.koy('levha',x,y,0,[1,1,1.15],i*.4-.3,m,false);g.userData={u,y,x};this.levha.push(g)});
  // mezar odası: kayaya oyulmuş salon
  this.kaya=gravur({renk:0x7d6e57,ton:[.86,.98,1.16]});this.boya.set(this.kaya,{sur:gravur({renk:0x7d6e57,ton:[.88,.98,1.14],son:FRIZ2}),sutun:gravur({renk:0x8a7a62,ton:[1.02,.96,.92]}),stel:gravur({renk:0x7d6e57,ton:[.62,1.06,1.16]})});for(let i=0;i<5;i++){K('zemin',139+i*6,0,0,1,0,this.kaya);K('zemin',139+i*6,-3.3,-.12,1,0,this.koyu)}
  for(const x of[138.5,150,161.5])K('sur',x,-.3,-6.9,[1.45,1.5,1],0,this.kaya);for(const x of[144.2,155.8])K('kule',x,-1.2,-7.4,[1.15,1.1,1],0,this.kaya);
  for(const[x,o]of[[141.6,1.75],[147.2,1.75],[152.8,1.75],[158.6,1.75]])K('sutun',x,0,-4.6,[1.15,o,1.15],x,this.kaya);
  K('kaya3',137.2,-.4,-2.6,[1,2.2,1.5],.7,this.kaya);K('kaya3',164.2,-.4,-2.8,[1,2.3,1.5],2.6,this.kaya);K('stel',143.6,0,-3.2,.8,.1,this.kaya);K('stel',159.6,0,-3.4,.8,-.1,this.kaya);
  for(const x of[145.4,150.2,156.9]){K('mangal',x,0,-3.0,.95,x,this.tunc);this.ates(x,1.36,-3.0)}
  // Meri'nin ışık yolu: yalnız onun ayağının altında belirir
  this.iz2=Array.from({length:5},(_,i)=>{const x=65.8+i*1.5,u={uAc:{value:0}};const m=gravur({renk:0xf6ecd4,ekU:u,ek:`float hs=fract(sin(dot(floor(vDP*13.),vec3(12.98,78.23,37.7)))*43758.5);if(hs>uAc*1.05)discard;`,son:'son=mix(son,vec3(1.,.97,.88),.35+(1.-uAc)*.6);'});const g=this.koy('levha',x,KY,-.55,[.82,.5,.62],i,m,false);g.userData={u,x};g.visible=false;return g});
  this.huzme();this.tozlar();this.cakil();{const k=new Set([...this.levha,...this.iz2]);this.av=this.par.filter(g=>g.position.z>-14&&!k.has(g));this.par=null}return this}
/* zemini doldur: döşemeye saçılmış irili ufaklı taş kırıkları */
 cakil(){const geo=new THREE.IcosahedronGeometry(1,1),p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.26*Math.sin(x*3.1+y*5.3+z*7.7)+.14*Math.sin(x*9.+z*4.-y*6.);p.setXYZ(i,x*k,y*k*.58,z*k)}
  const yer=[];for(const[a,b,h,t]of YERLER){if(a>190&&a<228||b-a<2||t===0)continue;const n=Math.round((b-a)*2.3);for(let i=0;i<n;i++){const x=a+.3+R()*(b-a-.6),on=R()<.34,z=on?.8+R()*.8:-.95-R()**1.5*5.4,o=R()<.1?.16+R()*.1:.035+R()*.085;yer.push([x,h,z,o])}}
  // 24 metrelik öbekler: kamera görmediğini çizmez
  const q=new THREE.Object3D(),ob=new Map();for(const y of yer){const k=Math.floor(y[0]/24)*2+(y[0]>=130&&y[0]<=170?1:0);ob.has(k)?ob.get(k).push(y):ob.set(k,[y])}
  this.ck=[...ob].map(([k,L])=>{const m=new THREE.InstancedMesh(geo,k%2?this.kaya:this.tas2,L.length);L.forEach(([x,h,z,o],i)=>{q.position.set(x,h+o*.22,z);q.rotation.set(R()*.5-.25,R()*6.3,R()*.5-.25);q.scale.set(o*(.8+R()*.6),o,o*(.8+R()*.6));q.updateMatrix();m.setMatrixAt(i,q.matrix)});
   m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();this.s.add(m);return m})}
 /* grafik düzeyi: 1 yüksek, 0 düşük */
 kalite(v){for(const m of this.ck)m.visible=!!v;this.gun.shadow.mapSize.setScalar(v?1536:1024);if(this.gun.shadow.map){this.gun.shadow.map.dispose();this.gun.shadow.map=null}}
 ates(x,y,z){const m=new THREE.Mesh(new THREE.PlaneGeometry(.95,1.5),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{t:U.uZaman,rk:U.uRk,f:{value:x}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 v;uniform float t,f,rk;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+1.),q.x),q.y);}
  void main(){vec2 p=vec2((v.x-.5)*2.,v.y);float w=n(vec2(p.x*2.2+f,p.y*2.6-t*2.6))*.6+n(vec2(p.x*5.+f,p.y*5.-t*4.6))*.4;p.x+=(w-.5)*.75*p.y;float g=.52*pow(1.-p.y,.75)*smoothstep(-.06,.16,p.y)*1.25;float d=abs(p.x)/max(g,.001)+(w-.45)*.7;
  float a=smoothstep(1.02,.92,d)*step(p.y,.97);if(a<.02)discard;float c=smoothstep(.9,.84,d);float ic=smoothstep(.62,.54,d);float L=abs(fract((v.y*1.6-abs(p.x)*1.1-t*.55)*13.)-.5)*2.;
  vec3 k=mix(vec3(.10,.03,.03),mix(vec3(.62,.09,.12),mix(vec3(.96,.46,.08),vec3(.78,.14,.05),p.y),rk),c);k=mix(k,mix(vec3(1.,.94,.80),mix(vec3(1.,.93,.62),vec3(1.,.72,.22),smoothstep(.1,.6,p.y)),rk),ic);k=mix(k,k*.45,smoothstep(.72,.95,L)*c*.65*(1.-ic*.6));gl_FragColor=vec4(k,a);}`}));
  m.position.set(x,y+.62,z);m.renderOrder=2;this.s.add(m);
  this.alev.push({m,p:v3(x,y+.55,z)})}
 huzme(){const g=new THREE.PlaneGeometry(1,1);this.hm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{t:U.uZaman,rk:U.uRk},vertexShader:'varying vec2 v;varying float f;void main(){v=uv;f=modelMatrix[3].x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 v;varying float f;uniform float t,rk;void main(){float k=abs(v.x-.5)*2.;float a=(1.-k*k)*smoothstep(0.,.25,v.y)*smoothstep(1.,.7,v.y);float s=.6+.4*sin(v.x*26.+f*3.+t*.25)*sin(v.x*61.-t*.18);gl_FragColor=vec4(mix(vec3(1.,.965,.88),f>130.&&f<170.?vec3(.62,.84,1.):vec3(1.,.84,.52),rk),a*s*mix(.30,.34,rk));}'});
  for(const[x,y,z,w,h]of[[1.5,4.4,-5.4,2.2,11],[8.3,4.5,-3.2,1.8,10.5],[10.6,4.5,-5.8,1.3,11],[24,5,-5,2.2,11],[32,3.4,-4,3.2,14],[KAPI-1.4,KY+4,-2.4,2.4,11],[57,KY+4,-3.4,2.2,11],[69.5,KY+2,-.9,2.4,13],[149.6,4.6,-2.2,2.6,11],[155,4.8,-3.4,1.8,11]]){const m=new THREE.Mesh(g,this.hm);m.scale.set(w,h,1);m.position.set(x,y,z);m.rotation.z=-.62;m.renderOrder=3;this.s.add(m)}}
 tozlar(){const n=380,p=new Float32Array(n*3),f=new Float32Array(n);for(let i=0;i<n;i++){p.set([-50+R()*154,R()*9,-6+R()*8],i*3);f[i]=R()}
  // gizli taşların yerinde asılı duran ışık tozu: dikkatli oyuncuya ipucu
  for(let i=0;i<60;i++){const l=LEVHA[i%LEVHA.length];p.set([l[0]+(R()-.5)*1.7,l[1]+(R()-.6)*.35,(R()-.5)*1.4],i*3);f[i]=2+R()}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('f',new THREE.BufferAttribute(f,1));
  const m=new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:U.uZaman,k:{value:1}},vertexShader:'attribute float f;varying float a;uniform float t,k;void main(){vec3 p=position;float q=fract(f)*6.28;float z=f<1.5?1.:.22;p.x+=sin(t*.23+q*3.)*.7*z;p.y+=sin(t*.31+q*5.)*.45*z;p.z+=cos(t*.2+q)*.5*z;a=(.35+.35*sin(t*1.3+q*7.))*(f<1.5?.75:1.25);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=k*(f<1.5?20.:26.)/-m.z;}',fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(1.,.97,.88,a*smoothstep(.5,.2,d));}'}));m.frustumCulled=false;m.renderOrder=4;this.s.add(m);this.tm=m.material}
 /* 0 avlu, 1 mezar odası, 2 göl, 3 ada */
 isikAyar(n){n=+n||0;const oda=n===1;{const P=RENK[n];U.uGs.value.set(...P.gs);U.uGk.value.set(...P.gk);U.uUzA.value.set(...P.a);U.uUzU.value.set(...P.u);U.uKrn.value.set(...P.k);U.uIslak.value=P.w;U.uKarO.value=n===4?1:0}this.yer=n;this.gun.intensity=oda?2.35:3.05;this.hem.intensity=.62;U.uSis.value.set(...(n===1?[14.2,6.5,1,0]:n===2?[15,46,0,0]:n===3?[10.5,7.5,0,0]:n===4?[13,40,0,1]:[11.5,26,0,1]));this.zemin();this.gok.visible=this.dag.visible=!oda;for(const m of[this.gok,this.dag])m.material.uniforms.n.value=0;this.dag.position.y=n>1?6:2}
 zemin(){const n=this.yer||0,r=U.uRk.value,a=n===1?[.10,.078,.062]:[.90,.845,.73],b=RENK[n][n===1?'k':'a'];this.s.background.setRGB(...a.map((v,i)=>v+(b[i]-v)*r))}
 /* f 0..1: gök kararır, ışık kısılır; ada sisle örtülür */
 /* Karlı geçit: f esintinin gücü 0..1 */
 tipi(f){U.uSis.value.set(13-4.5*f,40-25*f,0,1);this.gun.intensity=3.05-.75*f}
 firtina(f,ada){if(!ada){const A=RENK[2],B=RENK.f;for(const[u,q]of[[U.uGs,'gs'],[U.uGk,'gk'],[U.uUzA,'a'],[U.uUzU,'u'],[U.uKrn,'k']])u.value.set(...A[q].map((v,i)=>v+(B[q][i]-v)*f))}this.gun.intensity=3.05-1.15*f;this.hem.intensity=.62-.10*f;U.uSis.value.z=f*.52;for(const m of[this.gok,this.dag])m.material.uniforms.n.value=f;if(ada)this.dag.material.uniforms.k.value=.72;else this.dag.material.uniforms.k.value=.42}
 guncelle(t,kx,ky,kam){U.uZaman.value=t;if(Math.abs(kx-this.kx)>2){this.kx=kx;Sahne.yakin(this.av,kx)}const g=this.gun;const ax=Math.round(kx*4)/4;g.position.set(ax-9.5,ky+13.5,11.5);g.target.position.set(ax+1.5,ky+.6,-3.4);g.target.updateMatrixWorld();
  this.gok.position.x=kam.x+4-.07*(kam.x-(kam.x>1120?1163:kam.x>890?1003:kam.x>400?525:0));this.gok.scale.x=kam.x>890?1.2:1;this.dag.position.x=this.yer>1?kam.x+6:kam.x*.80+9;
  const s=[...this.alev].sort((a,b)=>Math.abs(a.p.x-kx)-Math.abs(b.p.x-kx));for(let i=0;i<3;i++){const a=s[i];U.uLamba.value[i].set(a.p.x,a.p.y,a.p.z+.3,.55+.10*Math.sin(t*11+a.p.x)+.07*Math.sin(t*23.7+a.p.x*2))}
  for(const a of this.alev)a.m.quaternion.copy(kam.quaternion??a.m.quaternion)}
}
/* mürekkep sıçramaları: kan, kıvılcım, toz, zırh parçaları, ışık */
export class Sacilma{constructor(s,n=420){this.n=n;this.p=[];const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(1,1);g.index=q.index;g.attributes.position=q.attributes.position;g.attributes.uv=q.attributes.uv;
  this.a=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4);this.b=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4);g.setAttribute('a',this.a);g.setAttribute('b',this.b);
  this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({...KAR,uniforms:{ed:EFD,hv:U.uUzA,kr:U.uKarO},vertexShader:`attribute vec4 a,b;varying vec2 v;varying float tp,o,no;void main(){v=uv-.5;tp=b.z;o=b.w;no=fract(b.y*7.13);vec4 m=viewMatrix*vec4(a.xyz,1.);float c=cos(b.x),s=sin(b.x);
    vec2 bk=tp<.5?vec2(1.05,1.3):tp<1.5?vec2(3.6,2.):tp<2.5?vec2(1.7):tp<3.5?vec2(.95+.5*no,1.35-.35*no):tp<4.5?vec2(2.):vec2(1.35);
    vec2 p=position.xy*vec2(a.w*(tp>2.5&&tp<3.5?1.:b.y),a.w)*bk;m.xy+=vec2(p.x*c-p.y*s,p.x*s+p.y*c);gl_Position=projectionMatrix*m;}`,
  fragmentShader:EFG+`uniform vec3 hv;uniform float kr;varying vec2 v;varying float tp,o,no;void main(){float d=length(v)*2.;
   if(tp>2.5&&tp<3.5){float r=dk(v+.5,vec2(1.,0.)),m=smoothstep(.12,.24,r)*o;if(m<.02)discard;gl_FragColor=vec4(mix(vec3(.80,.72,.60),vec3(.98,.88,.72),no)*(.20+.95*r)*m,m);return;}
   if(tp>5.5){float al=smoothstep(1.,.7,d)*o;if(al<.01)discard;gl_FragColor=vec4(mix(vec3(.55,.66,.85),vec3(1.),smoothstep(-.5,.25,v.y-v.x*.4))*al,al);return;}   // kar topağı   // taş parçası
   if(tp>1.5&&tp<2.5){float r=dk(v+.5,vec2(0.)),al=r*.85*o;if(al<.004)discard;gl_FragColor=vec4(mix(mix(vec3(.60,.51,.40),vec3(.95,.87,.74),r),mix(vec3(.70,.79,.93),vec3(1.),r),kr)*mix(1.,clamp(dot(hv,vec3(.42)),.25,1.1),.75*(1.-kr))*al,al);return;}         // toz
   if(d>1.)discard;float f=1.-d;
   if(tp<.5){float en=.46*sqrt(clamp((v.x+.5)/.62,.02,1.));d=length(vec2(max(0.,v.x-.06)/.42,v.y/en));float al=smoothstep(1.,.62,d)*smoothstep(-.5,-.28,v.x)*o*.94;if(al<.01)discard;vec3 c=mix(vec3(.20,.0,.01),vec3(.50,.015,.03),smoothstep(-.3,.35,v.y+.2*(1.-d)))+vec3(.9,.35,.3)*smoothstep(.13,.0,length((v-vec2(.16,.13))*vec2(1.,1.5)))*.22;gl_FragColor=vec4(c*al,al);return;}   // kan
   if(tp<1.5){float k=f*f,q=smoothstep(.55,1.,f);gl_FragColor=vec4((mix(vec3(1.,.34,.05),vec3(1.,.74,.30),k)*k*1.5+vec3(1.,.95,.82)*q)*o,min(1.,k*.5+q)*o);return;}                                // kıvılcım
   if(tp<4.5){float k=f*f*f,q=smoothstep(.62,.95,f);gl_FragColor=vec4((vec3(1.,.74,.30)*k*1.2+vec3(1.,.97,.86)*q)*o,(k*.35+q*.8)*o);return;}                                                       // ışık
   float al=(.28+.45*smoothstep(.55,.15,f))*smoothstep(0.,.22,f)*o;float q=smoothstep(.22,.0,length(v-vec2(.12,.15)));gl_FragColor=vec4(mix(vec3(.45,.70,.76),vec3(.86,.97,1.),.5+v.y)*al+vec3(q*.7*o),min(1.,al+q*.5*o));}`}));this.m.frustumCulled=false;this.m.renderOrder=6;s.add(this.m)}
 at(tur,x,y,z,yon,n){const T={kan:[0,4.1,3.2,.054,11,.95],kivil:[1,5,3.6,.035,9,.45],toz:[2,1.3,.9,.34,-.4,.9],zirh:[3,4.2,4.4,.12,12,1.5],isik:[4,1.8,2.2,.10,-.7,1.3],su:[5,2.6,5.4,.052,11.5,1.1],kar:[6,3.6,4.2,.085,11,1.2]}[tur];
  for(let i=0;i<n&&this.p.length<this.n;i++){const r=Math.random;this.p.push({t:T[0],x:x+(r()-.5)*.25,y:y+(r()-.5)*.4,z:z+(r()-.5)*.3,vx:(yon*r()*.9+(r()-.5)*.8)*T[1],vy:(r()*1.1-.15)*T[2],vz:(r()-.4)*1.6,g:T[4],b:T[3]*(.5+r()),o:T[5]*(.6+r()*.6),y0:T[5],a:r()*6,w:(r()-.5)*14,u:T[0]===0?1+r()*3.4:T[0]===1?1+r()*2.4:T[0]===5?1.2+r()*2.6:1})}}
 guncelle(dt,zem){const P=this.p;let j=0;for(const p of P){p.o-=dt;if(p.o<=0)continue;p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.a+=p.w*dt*(p.t===3?1:.1);if(p.t===2||p.t===4){p.vx*=1-2*dt;p.b*=1+dt*(p.t===2?1.1:-.4)}if(p.g>0){const h=zem(p.x,p.y+.3);if(p.y<h+.03&&h>-50){p.y=h+.03;p.vy*=-.32;p.vx*=.5;p.vz*=.5;p.w*=.4}}P[j++]=p}P.length=j;
  for(let i=0;i<this.n;i++){const p=P[i];if(p){const h=p.t<2||p.t===5?Math.atan2(p.vy,p.vx):p.a;this.a.setXYZW(i,p.x,p.y,p.z,p.b);this.b.setXYZW(i,h,p.u,p.t,Math.min(1,p.o*3))}else this.a.setXYZW(i,0,-99,0,0)}this.a.needsUpdate=this.b.needsUpdate=true}}
/* yerde kalan kan lekeleri */
export class Leke{constructor(s,n=70){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');let t=7;const r=()=>(t=t*16807%2147483647)/2147483647;
 g.fillStyle='#4c0410';const top=(x,y,a)=>{g.beginPath();g.arc(x,y,a,0,7);g.fill()};for(let i=0;i<14;i++){const a=r()*6.3,u=r()*20;top(64+Math.cos(a)*u,64+Math.sin(a)*u,9+r()*15)}for(let i=0;i<34;i++){const a=r()*6.3,u=34+r()*27;top(64+Math.cos(a)*u,64+Math.sin(a)*u,1.2+r()*4)}
 const doku=new THREE.CanvasTexture(c),geo=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2);this.i=0;
 this.l=Array.from({length:n},()=>{const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:doku,transparent:true,opacity:.9,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.visible=false;m.renderOrder=2;s.add(m);return m})}
 at(x,y,n){for(let j=0;j<n;j++){const px=x+(Math.random()-.5)*1.5,h=zemin(px,y+.3);if(h<-50)continue;const m=this.l[this.i++%this.l.length];m.position.set(px,h+.014+(this.i%70)*.0002,(Math.random()-.45)*1.3);m.rotation.y=Math.random()*6.3;m.userData={b:.25+Math.random()*(j?.35:.7),t:0};m.scale.setScalar(.05);m.visible=true}}
 sil(){for(const m of this.l)m.visible=false}
 guncelle(dt){for(const m of this.l){const u=m.userData;if(!m.visible||u.t>=1)continue;u.t=Math.min(1,u.t+dt*2.2);const k=u.b*(1-(1-u.t)**3);m.scale.set(k,1,k)}}}
/* kılıç izi: çeliğin arkasında kalan ışık. Uç parlak, sapa ve geriye doğru tel tel dağılır. Yaşı oyun saatinden: duruşta asılı kalır, kare hızından etkilenmez */
const IZO=.22,izK=(a,b,c,d,t,n)=>.5*(2*b[n]+(c[n]-a[n])*t+(2*a[n]-5*b[n]+4*c[n]-d[n])*t*t+(3*b[n]-a[n]-3*c[n]+d[n])*t*t*t);
export class Iz{constructor(s,bordo=false){this.N=44;const g=this.g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(this.N*6),3).setUsage(THREE.DynamicDrawUsage));const u=[],ix=[];for(let i=0;i<this.N;i++){u.push(0,0,0,1);if(i<this.N-1){const a=i*2;ix.push(a,a+1,a+2,a+2,a+1,a+3)}}g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2).setUsage(THREE.DynamicDrawUsage));g.setIndex(ix);
  this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({...KAR,side:THREE.DoubleSide,uniforms:{ed:EFD,b:{value:bordo?1:0},o:{value:1},rn:{value:bordo?new THREE.Vector3(.62,.80,.95):new THREE.Vector3(1,.62,.16)},ra:{value:new THREE.Vector3(1,.11,.08)}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:EFG+`varying vec2 v;uniform float b,o;uniform vec3 rn,ra;void main(){float a=v.x,y=v.y,g=1.-a;if(g<=0.)discard;
    float f=dk(vec2(a*.9,y),vec2(0.,1.)),f2=dk(vec2(.25+a*.7,y*.8+.1),vec2(0.,1.));
    float gv=smoothstep(.0,.9,y)*smoothstep(1.,.93,y),kn=exp(-pow((y-.90)/.045,2.));
    float er=smoothstep(a*.75,a*.75+.45,f*.8+f2*.5+gv*.55);
    float L=(gv*gv*.30*g+pow(f,1.35)*.62+f2*f2*.50)*er*g*(.30+.70*gv)+kn*g*g*(.55+.75*g);L*=o*smoothstep(1.,.96,y);
    vec3 rk=mix(rn,ra,b),c=mix(rk*vec3(.75,.42,.35),rk,smoothstep(.05,.5,L));float be=smoothstep(.70,1.45,L);c=mix(c,vec3(1.,.97,.88),be);
    float al=clamp(L*.95,0.,.92);gl_FragColor=vec4(c*al+rk*L*.30,al);}`}));this.m.frustumCulled=false;this.m.renderOrder=5;this.m.visible=false;s.add(this.m);this.h=[];this.ac=false}
 guncelle(acik,uc,dip){const t=U.uZaman.value,H=this.h;if(acik&&!this.ac)H.length=0;this.ac=acik;if(H.length&&t<H[0].t)H.length=0;
  if(acik){const q=H[0];if(!q||t>q.t)H.unshift({u:[uc.x+(uc.x-dip.x)*.12,uc.y+(uc.y-dip.y)*.12,uc.z],d:[dip.x,dip.y,dip.z],t})}
  while(H.length>2&&t-H[H.length-2].t>IZO)H.pop();const n=H.length;this.m.visible=n>1&&t-H[0].t<IZO;if(!this.m.visible)return;
  const a=this.g.attributes.position,e=this.g.attributes.uv;for(let i=0;i<this.N;i++){const s=i/(this.N-1)*(n-1),j=Math.min(n-2,s|0),f=s-j,A=H[Math.max(0,j-1)],B=H[j],C=H[j+1],E=H[Math.min(n-1,j+2)],y=Math.min(1,(t-(B.t+(C.t-B.t)*f))/IZO);
   a.setXYZ(i*2,izK(A.d,B.d,C.d,E.d,f,0),izK(A.d,B.d,C.d,E.d,f,1),izK(A.d,B.d,C.d,E.d,f,2));a.setXYZ(i*2+1,izK(A.u,B.u,C.u,E.u,f,0),izK(A.u,B.u,C.u,E.u,f,1),izK(A.u,B.u,C.u,E.u,f,2));e.setX(i*2,y);e.setX(i*2+1,y)}a.needsUpdate=e.needsUpdate=true}}
