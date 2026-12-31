// Dev taş bekçinin bedeni: yontulmuş ayrı taşlar, eklem hesabı, yıkılınca dağılan parçalar
import * as THREE from 'three';
import {gravur} from './gravur.js';import {M} from './sahne.js';import {ik} from './beden.js';import {ODA} from './kural.js';
const v3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,ic=(a,b,t)=>a+(b-a)*t,yum=u=>{u=sik(u);return u*u*(3-2*u)};
const A=v3(),B=v3(),Q1=new THREE.Quaternion(),Q2=new THREE.Quaternion(),X=v3(1,0,0),S=.9;
export class Bekci{
 constructor(sahne,z=-1.0){this.z=z;this.dis=new THREE.Group();this.kok=new THREE.Group();this.kok.scale.setScalar(S);this.dis.add(this.kok);sahne.add(this.dis);this.par=[];this.K={};
  const g=(ad,ust,x,y,z)=>{const q=new THREE.Group();q.position.set(x,y,z);(this.K[ust]||this.kok).add(q);return this.K[ad]=q};
  this.mal={tas:gravur({renk:0xb3a281,koyu:1.05,ton:[1.08,.97,.86]}),bas:gravur({renk:0xc6b594,koyu:1.25,karakter:true,ton:[1.14,.95,.78]}),yaz:gravur({renk:0xaa9a7a,koyu:1.05,ton:[.60,.94,1.24]}),yaz2:gravur({renk:0xaa9a7a,koyu:1.05,ton:[.60,.94,1.24]}),muh:gravur({renk:0xe6d6b4,bordo:.35,ton:[1.28,.96,.42]}),goz:gravur({renk:0xffffff,bordo:.9})};
  const p=(ad,grup,mal='tas',ayna=1)=>{M[ad].scene.traverse(o=>{if(o.isMesh){const m=new THREE.Mesh(o.geometry,this.mal[mal]);m.scale.x=ayna;m.castShadow=m.receiveShadow=true;m.frustumCulled=false;grup.add(m);this.par.push(m)}})};
  p('b_kalca',g('kalca','',0,2.42,0));p('b_govde',g('govde','kalca',0,.25,0));p('b_kafa',g('kafa','govde',0,1.80,.14),'bas');this.K.kafa.scale.setScalar(1.16);p('b_muhur',g('muhur','govde',0,.90,.68),'muh');
  for(const[s,a]of[['L',1],['R',-1]]){p('b_ustkol',g('ustkol'+s,'govde',a*1.0,1.26,0),'tas',a);p('b_onkol',g('onkol'+s,'ustkol'+s,0,-1,0),s==='L'?'yaz':'yaz2',a);p('b_yumruk',g('yumruk'+s,'onkol'+s,0,-1,0),s==='L'?'yaz':'yaz2',a);
   p('b_but',g('but'+s,'kalca',a*.36,-.2,0),'tas',a);p('b_baldir',g('baldir'+s,'but'+s,0,-.98,0),'tas',a);p('b_ayak',g('ayak'+s,'baldir'+s,0,-1,0),'tas',a);
   const o=new THREE.Mesh(new THREE.SphereGeometry(.034,14,10),this.mal.goz);o.position.set(a*.115,.365,.312);this.K.kafa.add(o);(this.gozler||=[]).push(o)}
  this.par.forEach(m=>{m.userData.ev=m.parent;m.userData.ol=m.scale.clone()});this.tl=null;this.taslar=[0,1,2,3,4,5,6,7].map(i=>{const q=new THREE.Group();M['kaya'+(i%2+1)].scene.traverse(o=>{if(o.isMesh){const m=new THREE.Mesh(o.geometry,this.mal.tas);m.castShadow=true;q.add(m)}});q.scale.setScalar(.42);q.visible=false;sahne.add(q);
   const d=new THREE.Mesh(new THREE.CircleGeometry(.85,28).rotateX(-Math.PI/2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{a:{value:0}},vertexShader:'varying vec2 q;void main(){q=position.xz/.85;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform float a;void main(){float r=length(q);float L=step(.45,fract((q.x+q.y)*4.));float k=step(r,a)*(.45+.4*L)+step(.93,r);if(k<.1)discard;gl_FragColor=vec4(.45,.03,.08,min(1.,k)*.85);}'}));d.visible=false;d.renderOrder=3;sahne.add(d);return{q,d}});this.mal.goz.userData.u.uPr.value.set(1,.55,.14);this.sifirla()}
 sifirla(){this.dagil=null;for(const g of this.gozler)g.visible=true;for(const m of this.par){m.userData.ev.add(m);m.position.set(0,0,0);m.quaternion.identity();m.scale.copy(m.userData.ol)}this.aci=-Math.PI/2+.42;this.p={H:1.42,eg:.62,ka:.5,L:v3(),R:v3(),ad:0};this.ilk=true;this.kz=0;this.is=0;this.mu=0;this.dis.visible=true}
 guncelle(e,dt,t,a){this.dis.visible=true;const K=this.K,p=this.p,d=e.d,s=e.st;
  if(d==='olu'){this.yikil(e,dt);return}
  const yk=e.yon<0?'L':'R',uz=yk==='L'?'R':'L',Y=ODA.y,yo=e.yon;let H=2.42,eg=.10,ka=.05,hz=5,hzY=6;const T={L:v3(),R:v3()};
  // duran eller
  for(const k of['L','R'])T[k].set(e.x+yo*(k===yk?.95:.75),Y+1.42+.05*Math.sin(t*1.3+(k==='L'?0:2)),this.z+(k===yk?1.25:-1.0));
  const y=T[yk],o=T[uz];
  if(d==='bekle'){H=1.42;eg=.62;ka=.55;y.set(e.x+yo*1.3,Y+.55,this.z+.95);o.set(e.x+yo*1.2,Y+.55,this.z-.8)}
  else if(d==='uyan'){const u=yum((s-.5)/1.9);H=ic(1.42,2.42,u);eg=ic(.62,-.12*Math.sin(Math.PI*sik((s-1.6)/1.1)),u);ka=ic(.55,-.25*Math.sin(Math.PI*sik((s-1.6)/1.1)),u);if(u<.5){y.set(e.x+yo*1.3,Y+.55,this.z+.95);o.set(e.x+yo*1.2,Y+.55,this.z-.8)}hz=4;hzY=4}
  else if(d==='hazir'){H=2.5;eg=-.26;ka=.18;y.set(e.x-yo*.35,Y+5.1,this.z+1.1);hz=5;hzY=6.5}
  else if(d==='vur'){H=1.62;eg=.86;ka=.3;y.set(e.hx,Y+.52,.1);hz=22;hzY=30}
  else if(d==='sapli'){H=1.60;eg=.84;ka=.3+.05*Math.sin(t*3);y.set(e.hx,Y+.50,.1);if(e.isikli){y.x+=.03*Math.sin(t*47);y.y+=.02*Math.sin(t*39)}hz=14;hzY=26}
  else if(d==='cek'){hz=5;hzY=5}
  else if(d==='shazir'){H=2.05;eg=.30;ka=.1;y.set(e.x-yo*1.7,Y+1.15,this.z+1.35);hz=6;hzY=7}
  else if(d==='supur'){H=1.60;eg=.74;ka=.2;y.set(e.hx,Y+.55,.15);hz=16;hzY=30}
  else if(d==='khazir2'){H=2.52;eg=-.2;ka=-.2;y.set(e.x+yo*.2,Y+4.9,this.z+1.2);o.set(e.x+yo*.1,Y+4.9,this.z-1.1);hz=6;hzY=7}
  else if(d==='tepin'){if(s<.9){H=1.75;eg=.72;ka=.1;y.set(e.x+yo*1.7,Y+.5,this.z+1.0);o.set(e.x+yo*1.6,Y+.5,this.z-.9);hz=18;hzY=24}}
  else if(d==='diz'){H=1.16;eg=.60+.03*Math.sin(t*2.6);ka=.42;y.set(e.x+yo*.7,Y+.5,this.z+1.55);o.set(e.x+yo*1.0,Y+.5,this.z-1.2);hz=7;hzY=9}
  else if(d==='kalk'){const u=sik(s/1.35);H=ic(1.3,2.5,yum(u*1.5));eg=-.22*Math.sin(Math.PI*u);ka=-.35*Math.sin(Math.PI*u);y.set(e.x-yo*.2,Y+ic(1,3.6,Math.sin(Math.PI*u)),this.z+1.9);o.set(e.x-yo*.2,Y+ic(1,3.6,Math.sin(Math.PI*u)),this.z-1.6);hz=8;hzY=8}
  const k=this.ilk?1:Math.min(1,dt*hz),k2=this.ilk?1:Math.min(1,dt*hzY);p.H+=(H-p.H)*k;p.eg+=(eg-p.eg)*k;p.ka+=(ka-p.ka)*k;for(const n of['L','R'])p[n].lerp(T[n],k2);this.ilk=false;
  const ha=yo>0?Math.PI/2-.42:-Math.PI/2+.42;this.aci+=(ha-this.aci)*Math.min(1,dt*3.2);this.kok.rotation.y=this.aci;this.dis.position.set(e.x,Y,this.z);
  p.ad+=e.vx*yo*dt;const ad=p.ad*1.15,yu=sik(Math.abs(e.vx)/.4);
  K.kalca.position.y=p.H+.05*yu*Math.abs(Math.sin(ad*3.1416));K.kalca.position.z=-p.eg*.45+(this.ile||0);K.kalca.rotation.set(p.eg*.25,0,.03*yu*Math.sin(ad*3.1416));K.govde.rotation.set(p.eg*.75,(d==='sapli'||d==='vur'||d==='supur'?.28:d==='hazir'||d==='shazir'?-.30:0)*(yk==='L'?-1:1),0);
  K.kafa.rotation.set(p.ka-p.eg*.8,-yo*.42,0);this.dis.updateMatrixWorld(true);
  {const uz2=['vur','sapli','supur'].includes(d),q=K['ustkol'+yk].getWorldPosition(A).distanceTo(p[yk])-1.74;this.ile=uz2?sik((this.ile||0)+q*Math.min(1,dt*26),0,2.0):(this.ile||0)*Math.exp(-5*dt)}
  this.kok.getWorldQuaternion(Q1);
  for(const[n,sg]of[['L',1],['R',-1]]){
   // kol
   K['ustkol'+n].quaternion.identity();K['onkol'+n].rotation.set(-.35,0,0);K['yumruk'+n].quaternion.identity();K['ustkol'+n].updateMatrixWorld(true);A.set(-yo*.75,.25,sg*yo*-.8);ik(K['ustkol'+n],K['onkol'+n],K['yumruk'+n],p[n],1,A.clone());
   // yumruk aşağı bakar
   const as=['sapli','vur','diz','tepin','bekle'].includes(d);if(as){K['onkol'+n].getWorldQuaternion(Q2);K['yumruk'+n].quaternion.copy(Q2.invert().multiply(Q1))}
   // bacak: sırayla adım atar, basan ayak kaymaz
   const f=((ad+(sg>0?0:.5))%1+1)%1,st=.87,z=f<.5?st*(.25-f)*1:st*(-.25+(f-.5)),yy=f<.5?0:.26*Math.sin((f-.5)*6.2832);
   K['but'+n].quaternion.identity();K['baldir'+n].rotation.set(.35,0,0);K['but'+n].updateMatrixWorld(true);const ge=sik((2.42-p.H)/1.3);B.set(sg*(.44+.18*ge),.26+yy*yu,z*yu+(sg>0?1:-1)*(.12+.42*ge)*(yk==='L'?1:-1)+(ge>.6&&(sg>0)!==(yk==='L')?-.35:0)).applyMatrix4(this.kok.matrixWorld);A.set(0,0,1).applyQuaternion(Q1);ik(K['but'+n],K['baldir'+n],K['ayak'+n],B,1,A.clone());K['baldir'+n].getWorldQuaternion(Q2);K['ayak'+n].quaternion.copy(Q2.invert().multiply(Q1))}
  const teh=['hazir','shazir','khazir2'].includes(d)?.45+.35*Math.sin(t*22):d==='vur'||d==='supur'?.7:0;this.kz+=(teh-this.kz)*Math.min(1,dt*14);this.is+=((e.isikli?.42+.14*Math.sin(t*11):0)-this.is)*Math.min(1,dt*9);this.mu+=((d==='diz'?.45+.3*Math.sin(t*9):0)-this.mu)*Math.min(1,dt*7);
  for(const n of['L','R']){const u=this.mal[n==='L'?'yaz':'yaz2'].userData.u,b=n===yk||d==='khazir2';u.uBordo.value=b?this.kz*.75:0;u.uParla.value=n===yk?this.is:0}this.mal.muh.userData.u.uParla.value=this.mu;this.mal.muh.userData.u.uBordo.value=d==='diz'?1:.35;this.mal.goz.userData.u.uParla.value=d==='bekle'?0:.35+this.kz*.4;this.mal.goz.userData.u.uBordo.value=d==='bekle'?0:1;
  this.kayalar(e,t)}
 kayalar(e,t){this.taslar.forEach(({q,d},i)=>{const r=e.kaya[i];q.visible=!!r&&r.t>r.b;d.visible=!!r;if(!r)return;d.position.set(r.x,ODA.y+.03,.1);d.material.uniforms.a.value=sik(r.t/(r.b+.4));q.position.set(r.x,ODA.y+r.y+.25,.1);q.rotation.set(r.t*3,i,r.t*2)})}
 yikil(e,dt){if(!this.dagil){for(const g of this.gozler)g.visible=false;this.dis.updateMatrixWorld(true);this.dagil=this.par.map(m=>{const c=m.position.clone();this.dis.parent.attach(m);const b=new THREE.Box3().setFromObject(m),o=b.getCenter(v3()),r=Math.min(b.max.x-b.min.x,b.max.y-b.min.y)*.42;return{m,of:m.position.clone().sub(o),o,r,g:.1+Math.max(0,o.y-.6)*.16+Math.random()*.25,v:v3((Math.random()-.5)*2.4,Math.random()*1.2,.4+Math.random()*1.4),w:v3((Math.random()-.5)*3,(Math.random()-.5)*2,(Math.random()-.5)*3),dur:0,q0:m.quaternion.clone(),q:new THREE.Quaternion()}});this.kayalar(e,0)}
  for(const p of this.dagil){if(p.g>0){p.g-=dt;p.m.position.x+=Math.sin(e.st*60+p.r*9)*.004;continue}if(p.dur<1){p.v.y-=13*dt;p.o.addScaledVector(p.v,dt);const h=ODA.y+p.r;if(p.o.y<h){p.o.y=h;if(p.v.y<-2.2&&!p.ses){p.ses=1;this.dustu&&this.dustu(p.o.x)}p.v.y*=-.22;p.v.x*=.6;p.v.z*=.55;p.w.multiplyScalar(.45);if(Math.abs(p.v.y)<.35)p.dur+=dt*3}const a=p.w.length()*dt;if(a>1e-5)p.q.premultiply(Q1.setFromAxisAngle(A.copy(p.w).normalize(),a))}
   p.m.quaternion.copy(p.q).multiply(p.q0);p.m.position.copy(p.of).applyQuaternion(p.q).add(p.o)}}
}
