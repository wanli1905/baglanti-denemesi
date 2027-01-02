// Katlı bölümlerin görünüşü: ince taş köprüler, alt dehliz, ışıkla dağılan gizli oda duvarı, ışık basamakları, tablet parçaları ve dış avlu.
// Kurallar kat.js içinde.
import * as THREE from 'three';
import {gravur} from './gravur.js';import {Sahne} from './sahne.js';import {KAT} from './kat.js';import {zemin} from './kural.js';
const sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,yum=u=>{u=sik(u);return u*u*(3-2*u)};
/* ışıkta beliren taş ve ışıkta dağılan duvar aynı gölgelendiriciyle: uAc 1 tam taş, 0 yok */
const dagil=(renk,ton)=>{const u={uAc:{value:0}};return{u,m:gravur({renk,...(ton?{ton}:{}),ekU:u,ek:`float hs=fract(sin(dot(floor(vDP*13.),vec3(12.98,78.23,37.7)))*43758.5);if(hs>uAc*1.05)discard;`,son:'son=mix(son,vec3(1.,.96,.86),(1.-uAc)*.85+smoothstep(.12,.0,abs(hs-uAc))*.8*step(uAc,.98));'})}};
function parlaDoku(dik){const c=document.createElement('canvas');c.width=dik?32:128;c.height=128;const x=c.getContext('2d');
 if(dik){for(let i=0;i<32;i++){const k=1-Math.abs(i-15.5)/16,g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(255,214,130,0)');g.addColorStop(.75,`rgba(255,214,130,${.5*k*k})`);g.addColorStop(1,`rgba(255,240,200,${.8*k*k})`);x.fillStyle=g;x.fillRect(i,0,1,128)}}
 else{const g=x.createRadialGradient(64,64,3,64,64,62);g.addColorStop(0,'rgba(255,244,210,.95)');g.addColorStop(.3,'rgba(255,200,104,.5)');g.addColorStop(1,'rgba(255,160,50,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;return t}
export class KatCiz{
 constructor(S){this.S=S;this.yd=parlaDoku(0);this.dd=parlaDoku(1);this.b={};for(const n in KAT)this.b[n]=this.kur(+n,KAT[n]);this.ac(-1)}
 kur(n,Q){const S=this.S,L=[],A=[],tas=n===1?S.kaya:n===2?S.tas2:S.tas;
  const K=(...a)=>{const q=S.koy(...a);L.push(q);return q},ates=(x,y,z)=>{K('mangal',x,y,z,.95,x,S.tunc);S.ates(x,y+1.36,z);const a=S.alev[S.alev.length-1];A.push(a);a.p0=a.p.clone()};
  const isil=(x,y,z,w,h,map,o)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:o}));m.position.set(x,y,z);m.renderOrder=6;S.s.add(m);return m};
  for(const[a,b,h,t]of Q.yer){const w=b-a,x0=(a+b)/2;
   if(t===0){ // ince taş: kısa döşeme, altında sütun ya da dipten yükselen kaya
    K('zemin',x0,h,.1,[w/6,.13,.38],0,tas);const g=zemin(x0,h-1.2);
    if(g>-50){const o=(h-.42-g)/3.76;for(const d of w>3?[-w*.3,w*.3]:[0])K('sutun',x0+d,g,-1.75,[.62,o,.62],x0+d,tas)}else if(n===2)K('sutun',x0,-2.8,-1.75,[.72,(h+2.4)/3.76,.72],x0,tas);else K('kaya3',x0,h-2.6,-1.5,[w*.15,.75,.5],x0,S.koyu);continue}
   const c=Math.ceil(w/6),k=w/c;for(let i=0;i<c;i++){const x=a+k*(i+.5);K('zemin',x,h,0,[k/6+.002,t?t/3.43:1,1],0,tas);if(!t)K('zemin',x,h-3.3,-.12,[k/6+.002,1,1],0,S.koyu)}}
  // gizli oda: kapalıyken ağzı ve önü düz kaya gibi durur, ışıkla dağılır
  const kapi=Q.kapi.map(k=>{const[a,b]=k.oda,w=b-a+.3,c=Math.ceil(w/6),h=k.t-k.y,{u,m}=dagil(n===1?0x7d6e57:0xd8c8aa,n===1?[.86,.98,1.16]:[1.05,.98,.88]);u.uAc.value=1;const P=[];
   for(let i=0;i<c;i++){const q=S.koy('zemin',a+w/c*(i+.5),k.t+.6,-.04,[w/c/6,(h+.65)/3.43,1],0,m,false);P.push(q)}
   K('sur',(a+b)/2-.6,k.y-.2,-5.4,[w/8*1.5,.46,1],0,S.koyu,false);ates(a+2.2,k.y,-2.6);
   return{k,u,P,i:isil(k.x+.5,k.y+1.05,1.82,1.5,2.5,this.yd,.3)}});
  const bas=Q.bas.map(([a,b,h],i)=>{const{u,m}=dagil(0xf0e4c8),g=S.koy('levha',(a+b)/2,h,0,[(b-a)/1.8,.8,1],i*.4-.2,m,false);return{g,u,h,x:(a+b)/2}});
  // tablet parçası: yarım tablet, ışığı ve yerini ele veren ince huzmesi
  const pm=gravur({renk:0xe2d2b2,ton:[1.22,.92,.62],parla:.35}),parca=Q.parca.map(([x,y],i)=>{const t=S.koy('tablet',x,y+1,.05,[2.5,1.5,3],0,pm);return{x,y,t,i:isil(x,y+1,-.1,1.9,1.9,this.yd,.8),h:isil(x,y+2.1,-.25,1.1,4.2,this.dd,.5),v:1}});
  if(n===0)this.avlu(K,ates,S);
  return{L,A,kapi,bas,parca}}
 /* dış avlu: yıkık surun içi, altında kuru sarnıç */
 avlu(K,ates,S){
  K('zemin',-16,0,0,[1/3,1,1],0);K('zemin',-16,-3.3,-.12,[1/3,1,1],0,S.koyu);K('zemin',-53,0,0,1,0);
  K('kaya3',-51.6,-.4,-1.7,[1.1,2.2,1.5],.8);K('kule',-52.4,-.5,-7.6,[1.1,1,1]);K('sur',-46,0,-7.9);K('kule',-39.6,-.6,-8.2);K('sur',-33.6,0,-7.9,[.9,.86,1]);K('kule',-28.6,-3.6,-8.4,[1,1.05,1]);K('sur',-22.9,-3.2,-7.9,[1,1.36,1]);K('kule',-16.6,-.8,-8.2);K('sur',-12.6,0,-8.1,[.5,.8,1]);
  for(const[x,y,o]of[[-46.6,0,1.16],[-42.2,0,.52],[-34.2,0,1.2],[-29.6,-3,1.6],[-25.8,-3,.7],[-21.2,-3,1.7],[-13.6,0,.9]])K('sutun',x,y,-4.3,[1.1,o,1.1],x);
  K('sur',-17.2,-3.6,-7,[.62,.58,1],0,S.koyu);K('sur',-31,-3.6,-7.1,[.6,.5,1],0,S.koyu);K('stel',-40.4,0,-2.6,.86,.15);K('stel',-18.6,-3,-2.9,.8,-.2);K('kaya1',-44.4,.05,-5.4,.8,2);K('kaya2',-31.9,.05,-4.6,.6,1);K('kaya1',-27.4,-2.95,-3.2,.75,4);K('kaya2',-23.4,-2.95,-5,.8,2.4);K('kaya1',-15.2,.05,-2.7,.7,3);
  for(const[x,y,z]of[[-43.2,0,-2.35],[-36.4,0,-2.4],[-22.4,-3,-2.5],[-12,0,-2.4]])ates(x,y,z);
  const on=gravur({renk:0x3a3028});K('kaya2',-41,-1.6,4.7,1,1.3,on,false);K('kaya1',-24.6,-4.4,4.7,1,2.1,on,false)}
 ac(n){this.n=n;this.kx=1e9;for(const k in this.b){const B=this.b[k],g=+k===n;for(const q of B.L)q.visible=g;for(const a of B.A){a.m.visible=g;a.p.copy(a.p0);if(!g)a.p.x=-9999}
   for(const q of B.kapi){q.i.visible=g;for(const p of q.P)p.visible=g}for(const q of B.bas)q.g.visible=false;for(const q of B.parca)q.t.visible=q.i.visible=q.h.visible=g}}
 /* eski: bu telefonda daha önce bulunmuş parçalar (bit), sönük durur */
 guncelle(S,dt,t,kx,sac,eski=0){if(S.n!==this.n)this.ac(S.n);const B=this.b[S.n];if(!B)return;const yakin=x=>Math.abs(x-kx)<12;
  if(Math.abs(kx-this.kx)>2){this.kx=kx;Sahne.yakin(B.L,kx);for(const a of B.A)a.m.visible=Math.abs(a.p.x-kx)<27}
  B.kapi.forEach((q,i)=>{const o=S.k[i];q.u.uAc.value=1-yum(o);for(const p of q.P)p.visible=o<.98;q.i.material.opacity=o>0?Math.max(0,.9*(1-o)):.26+.14*Math.sin(t*2.3);q.i.visible=o<1;
   if(yakin(q.k.x)){if(o<=0&&Math.random()<dt*7)sac.at('isik',q.k.x+.5,q.k.y+.4+Math.random()*1.3,1.2,1,1);else if(o>0&&o<1&&Math.random()<dt*50)sac.at('isik',q.k.oda[0]+(q.k.oda[1]-q.k.oda[0])*Math.random(),q.k.y+Math.random()*2,1.6,0,2)}});
  B.bas.forEach((q,i)=>{const v=S.b[i];q.g.visible=v>.01;q.u.uAc.value=v;q.g.position.y=q.h-(1-yum(v*1.6))*.35;if(v<.05&&yakin(q.x)&&Math.random()<dt*5)sac.at('isik',q.x,q.h,0,0,1)});
  B.parca.forEach((q,i)=>{const al=S.al>>i&1;q.v+=((al?0:1)-q.v)*Math.min(1,dt*6);const g=q.v>.02&&Math.abs(q.x-kx)<20;q.t.visible=q.i.visible=q.h.visible=g;if(!g)return;const s=eski>>i&1?.3:1;
   q.t.position.y=q.y+1+.09*Math.sin(t*1.9+i)+(1-q.v)*1.2;q.t.rotation.y=t*1.1+i;q.t.scale.set(2.5*q.v,1.5*q.v,3*q.v);q.i.position.y=q.t.position.y;q.i.material.opacity=(.6+.16*Math.sin(t*2.6+i))*q.v*s;q.h.material.opacity=.42*q.v*s})}
}
