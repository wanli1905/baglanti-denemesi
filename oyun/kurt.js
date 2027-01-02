// Kurt: yontulmuş beden, ayakları yere basan dört bacak hesabı
import * as THREE from 'three';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import {gravur} from './gravur.js';import {M} from './sahne.js';import {ik,parcali} from './beden.js';
const v3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,ic=(a,b,t)=>a+(b-a)*t;
const X=v3(1,0,0),Q=[0,1,2,3].map(()=>new THREE.Quaternion()),A=v3(),B=v3(),C=v3();
const TUY=`{float a=-vBag.z*.88-vBag.y*.47,b=vBag.y*.88-vBag.z*.47;float r=floor(b/.017);float h=fract(sin(r*91.7+step(0.,vBag.x)*13.)*4375.5);float f=fract(a/.105+h);float w=abs(fract(b/.017+.22*sin(a*31.+h*6.))-.5)*2.;
 float g=smoothstep(.16,.30,vBag.y);float k=smoothstep(.55+.4*f,.30+.4*f,w)*smoothstep(0.,.12,f)*(1.-smoothstep(.75,1.,f))*g*step(vBag.z,.70);diffuseColor.rgb*=1.-.58*k;
 diffuseColor.rgb*=1.-.42*smoothstep(.66,.80,vBag.y+.10*sin(vBag.z*9.)*step(vBag.z,.5))*step(vBag.z,.60);diffuseColor.rgb*=1.-.8*smoothstep(.895,.905,vBag.z);}`;
const AYAK=[['kolL','onkolL','bilekL','elpL',1,1],['kolR','onkolR','bilekR','elpR',1,-1],['butL','baldirL','topukL','ayakL',0,1],['butR','baldirR','topukR','ayakR',0,-1]];
const SIFIR={by:0,pit:0,bel:0,boy:0,kaf:0,cen:0,kuy:0,rol:0,fz:0,fy:0,hz:0,hy:0,ba:0,yan:0};
export class Kurt{
 constructor(sahne,z=0){this.z=z;this.dis=new THREE.Group();this.kok=new THREE.Group();this.dis.add(this.kok);sahne.add(this.dis);this.m=clone(M.kurt.scene);this.kok.add(this.m);this.K={};this.mal={};
  this.m.traverse(o=>{if(o.isBone)this.K[o.name]=o;if(o.isMesh){const n=o.material.name;o.material=this.mal[n]=gravur({karakter:true,koyu:1.1,...({govde:{ton:[.88,.96,1.12],renk:0xbda98a,ek:TUY},cene:{renk:0xc9b696,ek:'if(vBag.y>.775)diffuseColor.rgb*=.4;'},dil:{renk:0xc08080,bordo:1},goz:{renk:0xffe9c8,ton:[1.3,.8,.2],bordo:.1,parla:.35}}[n]||{renk:0xfff8e8})});o.castShadow=n==='govde';o.receiveShadow=true;o.frustumCulled=false}});this.kr=-1;
  this.dis.updateMatrixWorld(true);this.r={};for(const n in this.K){this.r[n]=this.K[n].getWorldPosition(v3());this.K[n].userData.y=this.K[n].position.clone()}
  this.sifirla()}
 sifirla(){this.p={...SIFIR,by:-.33,boy:.5,kaf:.2,fz:.24,hz:.12};this.f=0;this.aci=-Math.PI/2;this.hv=0;this.kizil=0}
 /* 0 avlu kurdu, 1 kar kurdu, 2 ak kurt: aynı beden, kürkü kar rengi; ak kurt iri */
 kar(v){if(this.kr===v)return;this.kr=v;const g=this.mal.govde;g.color.set([0xbda98a,0xd9dde4,0xffffff][v]);g.userData.u.uTon.value.set(...[[.88,.96,1.12],[.98,1.06,1.20],[1.22,1.26,1.34]][v]);g.userData.u.uKoyu.value=[1.1,.82,.62][v];this.kok.scale.setScalar([1,.96,1.30][v]);this.mal.goz.userData.u.uTon.value.set(...(v===2?[.55,1.0,1.5]:[1.3,.8,.2]))}
 dunyaDon(b,aci,q0){b.parent.getWorldQuaternion(Q[1]);Q[2].copy(q0).multiply(Q[3].setFromAxisAngle(X,aci));b.quaternion.copy(Q[1].invert().multiply(Q[2]));b.updateMatrixWorld(true)}
 guncelle(e,dt,t,a){const bz=e.d==='don';this.buz=(this.buz||0)+((bz?1:0)-(this.buz||0))*Math.min(1,dt*12);if(bz){t=this.t0??=t;dt=0}else this.t0=undefined;const K=this.K,r=this.r,d=e.d,s=e.st,p=this.p;let H={...SIFIR},hz=10;const v=e.vx*e.yon,av=Math.abs(e.vx);this.hv+=(v-this.hv)*Math.min(1,dt*12);const h=Math.abs(this.hv),yer=d==='yer'||d==='dinlen'||d==='kork';
  if(d==='bekle'){H={...H,by:-.33,boy:.55,kaf:.25,fz:.24,hz:.12,kuy:.3};}
  else if(d==='ulu'){const u=e.no?0:Math.sin(Math.PI*sik(s/1.25));H={...H,by:.02,boy:-.75*u,kaf:-.75*u,cen:.42*u+.05,pit:-.10*u,kuy:-.2,hz:.05};hz=8}
  else if(d==='hazir'){const u=sik(s/e.T.hazir);H={...H,by:-.15-.04*u,pit:.10,boy:.38,kaf:-.42,cen:.30+.12*Math.sin(t*34)*u,kuy:-.35,fz:.10,hz:.14,bel:-.12};hz=13}
  else if(d==='saldir'){const u=sik(s/e.T.vurus);H={...H,pit:ic(-.42,.34,u),bel:ic(-.18,.20,u),boy:ic(-.10,.0,u),kaf:ic(-.10,-.22,u),cen:u<.62?.95:.12,kuy:-.55,fz:ic(.34,.22,u),fy:ic(.34,.10,u),hz:ic(-.42,.10,u),hy:ic(-.02,.18,u),ba:1};hz=26}
  else if(d==='kac'){H={...H,pit:-.22,boy:.1,kaf:-.1,cen:.4,fz:.12,fy:.2,hz:.1,hy:.06,ba:1,kuy:.3};hz=24}
  else if(d==='dinlen'){H={...H,by:-.12*(1-s/.62),pit:.14*(1-s/.62),boy:.1,cen:.35,kuy:-.1};hz=16}
  else if(d==='yara'){H={...H,by:-.10,pit:-.10,boy:-.2,kaf:.3,cen:.65,rol:-.22*e.yon,kuy:.5,yan:.5};hz=22}
  else if(d==='sersem'){H={...H,by:-.13,pit:.12,boy:.55+.1*Math.sin(t*5),kaf:.3,cen:.25,kuy:.65,yan:.35*Math.sin(t*4.2)};hz=9}
  else if(d==='olu'){H={...H,by:-.50,rol:-1.48*e.yon,pit:0,boy:.15,kaf:-.12,cen:.45,kuy:.15,ba:1,fz:.10,hz:-.06,fy:.03,hy:.04};hz=s<.4?9:14}
  else{const g=sik((h-2.6)/2);H={...H,by:-.03-.03*g,boy:ic(.16,.36,g),kaf:ic(-.18,-.34,g),cen:.12+.1*g,kuy:ic(.12,-.38,g)}}
  if(yer&&h>.15){const g=sik((h-2.6)/1.8);const c=Math.sin(this.f*6.283);H.pit+=g*.13*c;H.bel+=g*.20*c;H.by+=(g*.05*Math.cos(this.f*6.283)+(1-g)*.012*Math.cos(this.f*12.57));hz=30}
  else H.by+=.006*Math.sin(t*2.6+e.no*2);
  for(const n in p)p[n]+=(H[n]-p[n])*Math.min(1,dt*hz);
  const ha=e.yon>0?Math.PI/2-.22:-Math.PI/2+.22;this.aci+=(ha-this.aci)*Math.min(1,dt*12);this.kok.rotation.y=this.aci;this.dis.position.set(e.x,e.y,this.z);
  // gövde
  for(const n in K){K[n].quaternion.identity()}
  const y0=K.kok.userData.y;K.kok.position.set(y0.x,y0.y+p.by,y0.z);K.kok.rotation.set(p.pit,0,p.rol,'ZXY');
  K.govde.rotation.x=p.bel;K.gogus.rotation.x=p.bel*.6;K.bel.rotation.x=-p.bel;K.boyun.rotation.set(p.boy*.5,p.yan*.4,0);K.boyun2.rotation.set(p.boy*.5,p.yan*.4,0);K.kafa.rotation.set(p.kaf+(d==='yer'?.05*Math.sin(t*2.1):0),p.yan*.4,0);K.cene.rotation.x=p.cen;
  const wa=Math.sin(t*(yer?5:2.4)+e.no)*.12;K.kuy1.rotation.set(-p.kuy*.6,wa,0);K.kuy2.rotation.set(-p.kuy*.3+.05*Math.sin(this.f*6.28),wa,0);K.kuy3.rotation.set(-p.kuy*.2,wa*1.3,0);
  this.dis.updateMatrixWorld(true);
  // bacaklar: basan ayak yerde kalır, kalkan ayak öne gider
  const g=sik((h-2.6)/1.8),fr=ic(1.5,2.75,g)*sik(h/1.0,.55,1.2),du=ic(.60,.36,g);if(yer&&h>.15)this.f=(this.f+dt*fr*(h<2.6?sik(h/1.7,.6,1.25):1))%1;const yu=yer?sik((h-.12)/.3):0,ad=sik(h*du/fr,0,.62)*Math.sign(this.hv||1);
  this.kok.getWorldQuaternion(Q[0]);
  AYAK.forEach(([u,o2,b,ay,on,y],i)=>{const R=r[ay],F=[ [0,.5],[.5,.38] ][+(y<0)][0];const ofs=ic([0,.5,.5,0][i],[0,.13,.52,.65][i],g),q=(this.f+ofs)%1;let z=0,yk=0,kiv=0;
   if(q<du)z=ad*(.5-q/du);else{const w=(q-du)/(1-du);z=ad*(-.5+w*w*(3-2*w));yk=Math.sin(Math.PI*w)*ic(.07,.16,g);kiv=Math.sin(Math.PI*w)*(on?1.15:.75)}
   z*=yu;yk*=yu;kiv*=yu;const ff=on?p.fz:p.hz,fy=on?p.fy:p.hy;
   A.set(R.x,R.y+yk+fy,R.z+z+ff);B.copy(A).applyMatrix4(this.kok.matrixWorld);
   if(p.ba>.01){C.copy(A).sub(r.kok).applyMatrix4(K.kok.matrixWorld);B.lerp(C,p.ba)}
   const m0=on?kiv+p.fy*1.4:kiv*.9+Math.max(0,-p.hz)*1.6;   // bilek kıvrımı
   A.copy(r[b]).sub(R);A.applyAxisAngle(X,m0);
   Q[2].copy(Q[0]);if(p.ba>.01){K.kok.getWorldQuaternion(Q[3]);Q[2].slerp(Q[3],p.ba)}const qb=this.qb||(this.qb=new THREE.Quaternion());qb.copy(Q[2]);
   A.applyQuaternion(qb).add(B);C.set(0,0,on?-1:1).applyQuaternion(qb);
   ik(K[u],K[o2],K[b],A,1,C.clone());this.dunyaDon(K[b],m0,qb);this.dunyaDon(K[ay],m0*.6,qb)});
  const kz=d==='hazir'?.55+.45*Math.sin(t*28):0;this.kizil+=(kz-this.kizil)*Math.min(1,dt*18);this.mal.govde.userData.u.uBordo.value=this.kizil*.7;this.mal.govde.userData.u.uPr.value.set(...(this.buz>.3?[.60,.88,1.0]:[1,.955,.86]));this.mal.govde.userData.u.uParla.value=(d==='yara'?.35*(1-sik(s*4)):0)+.55*this.buz;this.mal.goz.userData.u.uParla.value=d==='olu'?0:.5}
}
