// Yeni yolların görünüşü: tünel ve göl kıyısı. Hazır yontu parçalarıyla kurulur; kapı, rün taşları, ışık köprüsü,
// itilen taş, dikenler ve kabaran su burada çizilir. Kurallar yolkural.js içinde.
import * as THREE from 'three';
import {gravur} from './gravur.js';import {M,Sahne} from './sahne.js';import {KAT} from './kat.js';import {YOLLAR,DIK,GEL,parlayan} from './yolkural.js';import {isaret} from './bulmaca.js';
const sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,yum=u=>{u=sik(u);return u*u*(3-2*u)};
let s0=77;const R=()=>(s0=(s0*16807)%2147483647)/2147483647;
const KUTU={};
function kutu(ad){if(KUTU[ad])return KUTU[ad];const b=new THREE.Box3().setFromObject(M[ad].scene);return KUTU[ad]={b,s:b.getSize(new THREE.Vector3()),c:b.getCenter(new THREE.Vector3())}}
function isikDoku(i){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(255,240,200,.95)');g.addColorStop(.35,'rgba(255,190,90,.55)');g.addColorStop(1,'rgba(255,150,40,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
 try{isaret(x,i%6,26,26,76,'#fff6dc')}catch{}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;return t}
export class YolCiz{
 constructor(S){this.S=S;this.b={};for(const n in YOLLAR)this.b[n]=this.kur(+n,YOLLAR[n]);this.ac(0)}
 kur(n,Y){const S=this.S,L=[],A=[],tun=n===1,kar=!!Y.kar,zm=tun?S.kaya:S.tas2,ky=tun?S.kaya:S.tas2;
  const K=(...a)=>{const q=S.koy(...a);L.push(q);return q};
  const sig=(ad,x,y,z,[w,h,d],mal,golge)=>{const k=kutu(ad),o=[w/k.s.x,h/k.s.y,d/k.s.z];return K(ad,x-k.c.x*o[0],y-k.b.min.y*o[1],z-k.c.z*o[2],o,0,mal,golge)};
  const ates=(x,y,z)=>{K('mangal',x,y,z,.95,x,S.tunc);S.ates(x,y+1.36,z);const a=S.alev[S.alev.length-1];A.push(a);a.p0=a.p.clone()};
  // döşeme: her düz parça, altı dolu
  for(const[a,b,h]of Y.yer){if(b-a<2){sig('kaya2',(a+b)/2,h-1.25,-.2,[b-a+.3,1.32,2.6],ky);continue}const c=Math.ceil((b-a)/6),w=(b-a)/c;for(let i=0;i<c;i++){const x=a+w*(i+.5);K('zemin',x,h,0,[w/6+.002,1,1],0,zm);K('zemin',x,h-3.3,-.12,[w/6+.002,1,1],0,S.koyu);if(h>2)K('zemin',x,h-6.6,-.2,[w/6+.002,1,1],0,S.koyu)}}
  const alt=KAT[n].yer.filter(q=>q[3]!==0),H=x=>{let u=-99;for(const[a,b,h]of[...Y.yer,...alt])if(b-a>2&&x>=a&&x<b)u=Math.max(u,h);return u},bos=x=>H(x)<-50||H(x-1.2)!==H(x+1.2)||!!Y.run&&(Math.abs(x-Y.run.kapi)<2||Y.run.xs.some(q=>Math.abs(q-x)<1.1));
  if(tun){ // kayaya oyulmuş dehliz: arka duvar, sütunlar, mangallar
   for(let x=Y.x0-2;x<Y.x1+6;x+=11.4){const h=Math.min(...[-5,0,5].map(d=>H(x+2+d)).filter(v=>v>-50),9),k=h===9?0:h;K('sur',x,k-.3,-6.9,[1.45,1.5+(k<0?.3:0),1],0,S.kaya);K('kule',x+5.7,k-1.2,-7.4,[1.15,1.1+(k<0?.25:0),1],0,S.kaya)}
   for(let x=Y.x0+3.6;x<Y.x1-1;x+=6.7){if(bos(x))continue;const h=H(x);K('sutun',x,h,-4.6,[1.15,h>2?1.4:1.75,1.15],x,S.kaya)}
   for(let x=Y.x0+5.6,i=0;x<Y.x1-2;x+=12.6,i++){if(bos(x))x+=2.4;if(bos(x))continue;ates(x,H(x),-3.0);if(i%2)K(i%4===1?'stel':'kaya1',x+4.2,Math.max(0,H(x+4.2)),-3.3,.8,i,S.kaya)}
   K('kaya3',296.4,-.4,-2.6,[1,2.2,1.5],.7,S.kaya);for(const[x]of Y.kopru.slice(0,1))K('kaya3',x+1.2,-6.2,-2.4,[1.3,1.5,1.2],2.1,S.koyu,false);
   this.kapiT=K('kapi',Y.x1+1.2,3.6,-3.55,[1,1.02,1],0,S.kaya);   // mezar odasının kapısı
   K('kaya3',Y.x1+5.4,3.2,-1.2,[1.1,2.4,1.6],1.4,S.kaya)}
  else if(kar)this.karli(Y,{K,sig,ates,H,bos,ky,S});
  else{ // göl kıyısı: yıkık sur, kayalar, dikili taşlar; ardında göl
   for(let x=Y.x0-4;x<Y.x1+8;x+=15.2){const h=Math.max(0,H(x)),r=R();if(r<.42)K('kaya3',x,h-.5,-6.2-R()*2,[1.1+R()*.5,1.1+R()*.9,1.3],R()*6,ky);else if(r<.74)K('sur',x,h-.4-R()*1.2,-7.6,[.8+R()*.3,.5+R()*.35,1],0);else K('kule',x,h-.6-R()*2,-8,[.95,.7+R()*.3,.95],0);
    if(!bos(x+7))K(R()<.5?'kaya1':'kaya2',x+7,H(x+7),-2.9-R()*1.4,.7+R()*.35,R()*6,ky);if(R()<.6&&!bos(x+10.4))K('sutun',x+10.4,H(x+10.4),-3.6,[1.05,.4+R()*.8,1.05],R()*6)}
   for(let x=Y.x0+6,i=0;x<Y.x1-2;x+=16.4,i++){if(bos(x))x+=2.6;if(bos(x))continue;ates(x,H(x),-2.4);if(!bos(x+5.2))K('stel',x+5.2,H(x+5.2),-2.7,.72+R()*.2,R()-.5)}
   K('kaya3',Y.kopru[1][0],-6.4,-2.6,[1.5,1.5,1.2],.9,S.koyu,false);K('kaya3',Y.x0-5.4,-.5,-1.4,[1.1,2.0,1.6],2.2,ky);K('kaya3',Y.x1+4.6,3.1,-1.4,[1.2,2.2,1.6],.4,ky);
   const on=gravur({renk:0x3a3028});for(let x=Y.x0+16,i=0;x<Y.x1;x+=37,i++)K(i%2?'kaya2':'kaya1',x,(H(x)>2?1.9:-1.6),4.7,1.0,i*1.3,on,false)}
  // kapı: iki sütun arasında yere gömülen taş
  let kapi=null,run=[],blok=null;if(Y.run){const kx=Y.run.kapi;K('sutun',kx,0,-1.45,[.8,1.05,.8],1,ky);K('sutun',kx,0,1.5,[.8,1.05,.8],2,ky);kapi=sig('stel',kx,0,0,[1.0,3.5,2.3],ky);kapi.userData.y=kapi.position.y}
  // rün taşları
  if(Y.run)run=Y.run.xs.map((x,i)=>{const t=sig('stel',x,0,-1.15,[.78,1.75,.5],ky);const m=new THREE.Mesh(new THREE.PlaneGeometry(1.05,1.05),new THREE.MeshBasicMaterial({map:isikDoku(i),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));m.position.set(x,1.08,-.86);m.renderOrder=6;S.s.add(m);L.push(m);return{t,m,v:0}});
  // itilen taş
  if(Y.blok){blok=sig('agirlik',0,0,0,[1.56,Y.blok.h,1.9],S.tas);blok.userData.x=blok.position.x;blok.userData.y0=blok.position.y}
  // ışık köprüsü
  const kopru=Y.kopru.map(([x,y],i)=>{const u={uAc:{value:0}},m=gravur({renk:0xf0e4c8,ekU:u,ek:`float hs=fract(sin(dot(floor(vDP*13.),vec3(12.98,78.23,37.7)))*43758.5);if(hs>uAc*1.05)discard;`,son:'son=mix(son,vec3(1.,.96,.86),(1.-uAc)*.85+smoothstep(.12,.0,abs(hs-uAc))*.8*step(uAc,.98));'});const g=K('levha',x,y,0,[1,1,1.15],i*.4-.3,m,false);g.userData={u,y};return g});
  // dikenler
  const dg=new THREE.ConeGeometry(.085,1.05,6),diken=(Y.diken||[]).map(z=>{const g=new THREE.Group();for(let i=0;i<5;i++)for(let j=0;j<3;j++){const m=new THREE.Mesh(dg,S.tunc);m.position.set((i-2)*z.w/5.4+(j%2)*.1,.5,(j-1)*.5);m.castShadow=true;g.add(m)}g.position.set(z.x,(z.y||0)-1.1,0);S.s.add(g);L.push(g);
   const p=new THREE.Mesh(new THREE.PlaneGeometry(z.w,1.7),new THREE.MeshBasicMaterial({color:0x1a0d0a,transparent:true,opacity:.5,depthWrite:false}));p.rotation.x=-Math.PI/2;p.position.set(z.x,(z.y||0)+.012,0);S.s.add(p);L.push(p);return{g,z}});
  // kabaran su
  let su=null;if(Y.gelgit){const G=Y.gelgit;su=new THREE.Mesh(new THREE.PlaneGeometry(G.x1-G.x0,9,24,1),new THREE.MeshBasicMaterial({color:0xcfe6ee,transparent:true,opacity:0,depthWrite:false}));su.rotation.x=-Math.PI/2;su.position.set((G.x0+G.x1)/2,-.2,-.8);su.renderOrder=4;S.s.add(su);L.push(su)}
  // çıkış: ışık sızan eşik
  const cik=new THREE.Mesh(new THREE.PlaneGeometry(2.2,4.4),new THREE.MeshBasicMaterial({color:tun?0xffe9b8:0xdff2ff,transparent:true,opacity:.0,depthWrite:false,blending:THREE.AdditiveBlending}));cik.position.set(Y.cik+1.6,Y.yer[2][2]+2.1,-.6);S.s.add(cik);L.push(cik);
  const ken=new Set([...kopru,su]);return{L,G:L.filter(q=>!ken.has(q)),A,kapi,run,blok,kopru,diken,su,cik,Y}}
 /* Karlı geçit: etekte yıkık sur ve dikili taşlar, tipide ardına sığınılan kayalar, yıkık yol konağı, buzlu yokuş, çığın indiği dar boğaz */
 karli(Y,{K,sig,ates,H,bos,ky,S}){const PI=Math.PI;
  const buz=gravur({renk:0xc9d8dc,ton:[.66,.94,1.16],son:`{float ys=smoothstep(.5,.9,N.y);vec3 yv=reflect(-B,normalize(N+vec3(.05*sin(vDP.x*9.+vDP.z*3.),0.,.05*sin(vDP.z*11.))));float ct=smoothstep(.86,.97,abs(sin(vDP.x*1.7+1.9*sin(vDP.z*1.3)+.6*sin(vDP.x*5.))));vec3 bz=mix(vec3(.36,.56,.72),vec3(.86,.96,1.0),.25+.75*pow(1.-ndv,1.5))+vec3(1.)*pow(max(0.,yv.y),22.)*.35;son=mix(son,mix(bz,vec3(.95,.98,1.),ct*.55),ys*.80);}`});
  for(const[a,b,h0,h1]of Y.rampa){const e=Math.atan2(h1-h0,b-a),L=Math.hypot(b-a,h1-h0),c=Math.ceil(L/6),w=L/c;for(let i=0;i<c;i++){const u=(i+.5)/c,x=a+(b-a)*u,y=h0+(h1-h0)*u,bz=x>Y.buz[0]&&x<Y.buz[1],q=K('zemin',x,y,0,[w/6+.012,1,1],0,bz?buz:S.tas2);q.rotation.z=e;q.updateMatrixWorld(true);const q2=K('zemin',x,y-3.25,-.12,[w/6+.03,1,1],0,S.koyu);q2.rotation.z=e;q2.updateMatrixWorld(true);if(y>2)K('zemin',x,y-6.5,-.2,[w/6+.05,1,1],0,S.koyu)}}
  // arkadaki yamaç ve kalıntılar
  const yam=(x,y,o,d,z=-6.4)=>K('kaya3',x,y,z,o,d,ky);
  yam(895.4,-.4,[1.1,2.1,1.6],2.2,-1.5);yam(903,-1.2,[1.4,1.5,1.3],.6,-8.4);K('sur',913,-.7,-7.8,[.9,.66,1]);K('kule',920.6,-1.8,-8.2,[.95,.86,.95]);K('stel',907,0,-2.7,.84,.2);K('stel',917.8,0,-2.8,.74,-.24);K('sutun',911.6,0,-3.9,[1.05,.5,1.05],2);K('kaya1',922.6,0,-3.0,.9,1.2,ky);ates(904.6,0,-2.4);ates(915.2,0,-2.5);
  yam(930,-1.4,[1.3,1.3,1.2],1.5,-8.2);yam(940.4,-2.4,[1.5,1.9,1.3],3.1,-8.0);yam(951,-1.5,[1.4,1.5,1.2],4.4,-8.3);
  for(const x of Y.ruz.kaya){K('kaya3',x+.35,.15,-1.75,[.34,.74,.55],x,ky);K('kaya2',x+.55,.1,1.35,[.52,.50,.5],x*2,ky)}
  K('stel',926.4,0,-2.9,.8,.1);K('stel',949.6,0,-2.9,.9,-.2);
  K('sur',957.4,-.8,-7.7,[.8,.55,1]);K('sutun',961.4,0,-3.8,[1.05,.72,1.05],1);K('sutun',965.2,0,-3.9,[1.05,.38,1.05],4);ates(955.8,0,-2.6);ates(966.8,0,-2.5);
  // yol konağı
  K('kule',970.4,-3.4,-7.7,[1.05,1.0,1]);K('sur',977.4,-3.4,-7.2,[1.02,1.02,1]);K('sur',985.6,-3.4,-7.2,[1.02,.86,1]);K('kule',991.8,-3.5,-7.6,[1.05,.84,1]);
  for(const[x,o]of[[978.6,1.7],[984,2.05],[989,1.55]])K('sutun',x,-3,-4.2,[1.05,o,1.05],x);K('stel',986.6,-3,-2.8,.8,.16);K('kaya1',980.9,-2.95,-3.2,.8,2,ky);ates(977.4,-3,-2.7);ates(990.6,-3,-2.6);
  yam(998,-1,[1.2,1.2,1.2],.4,-7.6);K('sur',1005.4,-.6,-7.6,[.95,.62,1]);K('sutun',1000.6,0,-3.4,[1.05,1.1,1.05],3);K('sutun',1006.2,0,-3.4,[1.05,.6,1.05],2);K('kaya1',1001.6,.02,-1.9,.5,1,ky);K('kaya1',1005.4,.02,-1.9,.55,3,ky);ates(Y.ates.x,0,-1.35);ates(1011.8,0,-2.5);yam(1012.8,-.8,[1.2,1.6,1.2],5,-7.4);
  // yokuş ve sırt
  for(const[x,o,d]of[[1019,[1.2,1.5,1.2],1],[1026.6,[1.3,1.9,1.3],2.6],[1034.4,[1.3,2.0,1.2],.3]])yam(x,H(x)-1.2,o,d,-7.6);K('stel',1030.4,H(1030.4)-.1,-3.0,.74,.2);ates(1022.4,H(1022.4),-2.9);ates(1038.6,H(1038.6)-.05,-2.9);
  K('kule',1044.6,1.8,-8,[1,.86,1]);K('sur',1051.4,2.9,-7.8,[.9,.6,1]);yam(1059.6,2.2,[1.3,1.6,1.2],1.8,-7.6);K('sutun',1048.4,3.6,-3.9,[1.05,.6,1.05],2);K('kaya2',1055,3.6,-3.2,.9,2.5,ky);ates(1045.6,3.6,-2.6);ates(1057.4,3.6,-2.6);
  // boğaz: iki yanı kaya
  for(let x=1066,i=0;x<1094;x+=6.1,i++)yam(x,Math.max(-1,H(x)>-50?H(x)-.8:.8),[1.25+.2*(i%2),1.9+.35*(i%3),1.25],i*1.7,-6.9);
  for(const[x,y,o,d]of[[1068.1,-5,[.7,1.1,.9],2],[1079.1,-5.4,[.7,1.1,.9],.4],[942,-5,[.7,1.3,1],1]])K('kaya3',x,y,-2.5,o,d,S.koyu,false);
  K('kule',1099.6,-1.4,-8,[1,.9,1]);K('stel',1097.6,0,-2.8,.9,.1);K('stel',1103.6,0,-2.8,.9,-.1);ates(1100.6,0,-2.5);K('kaya3',1114.6,-.3,-1.4,[1.1,2.1,1.6],.5,ky);yam(1107,-1,[1.3,1.7,1.2],3.8,-7.4);
  const on=gravur({renk:0x3a3028});for(const[x,y,i]of[[919,-1.7,0],[957,-1.7,1],[996,-1.7,2],[1049,1.8,3],[1101,-1.7,4]])K(i%2?'kaya2':'kaya1',x,y,4.7,1.0,i*1.3,on,false)}
 ac(n){this.n=n;this.kx=1e9;for(const k in this.b){const B=this.b[k],g=+k===n;for(const q of B.L)q.visible=g;for(const a of B.A){a.m.visible=g;a.p.copy(a.p0);if(!g)a.p.x=-9999}}}
 guncelle(S,dt,t,yanik,kx){if(S.n!==this.n)this.ac(S.n);const B=this.b[S.n];if(!B)return;const Y=B.Y;if(Math.abs(kx-this.kx)>2){this.kx=kx;Sahne.yakin(B.G,kx);for(const a of B.A)a.m.visible=Math.abs(a.p.x-kx)<27}
  if(B.kapi)B.kapi.position.y=B.kapi.userData.y-4.2*yum(S.kapi)+(S.kapi>0&&S.kapi<1?Math.sin(t*70)*.012:0);
  const p=parlayan(S,yanik);B.run.forEach((r,i)=>{const yandi=S.coz||S.sira.indexOf(i)<S.ad,h=yandi?.85+.12*Math.sin(t*3+i):p===i?1:0;r.v+=(h-r.v)*Math.min(1,dt*(h>r.v?16:7));r.m.material.opacity=r.v;r.m.material.color.setRGB(yandi?1:.75,yandi?.82:.9,yandi?.55:1);r.m.scale.setScalar(.9+.25*r.v)});
  if(B.blok)B.blok.position.x=B.blok.userData.x+S.blok;if(B.blok)B.blok.position.y=B.blok.userData.y0+(Y.yer.find(q=>S.blok>=q[0]&&S.blok<q[1])?.[2]??0);
  B.kopru.forEach((l,i)=>{const q=S.kopru[i];l.visible=q>.01;l.userData.u.uAc.value=q;l.position.y=l.userData.y-(1-yum(q*1.6))*.35});
  for(const d of B.diken){const f=(S.t+d.z.f)%Y.dper,u=f<DIK.uyar?.16*yum(f/DIK.uyar)+.02*Math.sin(t*60)*(f>.1?1:0):f<DIK.vur?.16+.84*yum((f-DIK.uyar)/(DIK.vur-DIK.uyar)):f<DIK.in-.3?1:f<DIK.in?yum((DIK.in-f)/.3):0;d.g.position.y=(d.z.y||0)-1.1+1.12*u}
  if(B.su){const G=Y.gelgit,f=S.t%G.per,u=f<GEL.uyar?.25*yum(f/GEL.uyar):f<GEL.vur?.25+.75*yum((f-GEL.uyar)/(GEL.vur-GEL.uyar)):f<GEL.in-.4?1:f<GEL.in?yum((GEL.in-f)/.4):0;B.su.position.y=-.25+.72*u;B.su.material.opacity=.12+.5*u;B.su.visible=u>.01;
   const a=B.su.geometry.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,.07*Math.sin(a.getX(i)*2.1+t*5+a.getY(i))*u);a.needsUpdate=true}
  B.cik.material.opacity=.32+.1*Math.sin(t*2.2)}
}
