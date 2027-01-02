// Karakter bedenleri: iskelet, hareket karışımı, kumaş, silah tutuşu
import * as THREE from 'three';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import {gravur} from './gravur.js';import {malzeme} from './kisiler.js';
const v3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),V=Array.from({length:12},()=>v3()),Q=Array.from({length:6},()=>new THREE.Quaternion());
const Y=v3(0,1,0),sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,ic=(a,b,t)=>a+(b-a)*t;
export const parcali=(t,...n)=>{for(let i=2;i<n.length;i+=2)if(t<=n[i])return ic(n[i-1],n[i+1],sik((t-n[i-2])/(n[i]-n[i-2])));return n[n.length-1]};
const kisa=n=>n.replace(/^mixamorig:?/,'');
const kemikler=k=>{const o={};k.traverse(b=>{if(b.isBone)o[kisa(b.name)]=b});return o};
/* yürüyüş takımları: hangi durumda hangi klip */
const HZ={},TZ={duz:{dur:'dur',savas:'sav2',yuru:'yuru',kos:'kos'},yarali:{dur:'ydur',savas:'ydur',yuru:'yyuru',kos:'ykos'},guclu:{dur:'dur',savas:'sav2',yuru:'yuru',kos:'kos2'},asker:{dur:'adur',savas:'adur',yuru:'ayur',kos:'kos2',geri:'ager'},bitik:{dur:'ydur',savas:'ydur',yuru:'ayur',kos:'kos2',geri:'ager'},meri:{dur:'dur',savas:'dur',yuru:'yuru',kos:'mkos'},tas:{dur:'adur',savas:'adur',yuru:'ayur',kos:'kos2',geri:'ager'}},DON=new Set(['dur','yuru','kos','savas','blok','yyuru','ykos','ydur','kos2','sav2','adur','ayur','ager','mkos','mdur']);
let M,klip={},kosHiz=3,yuruHiz=1.1,kalca=1;
export function hazirla(modeller){M=modeller;const A=M.aragon;
 for(const c of A.animations){c.tracks=c.tracks.filter(t=>!t.name.endsWith('.scale'));klip[c.name]=c}
 const m=A.scene,k=kemikler(m),mx=new THREE.AnimationMixer(m),p=v3(),q=v3();kalca=k.Hips.position.length();
 const hiz=(ad,n=48)=>{const a=mx.clipAction(klip[ad]);a.play();let top=0,on=null;const s=klip[ad].duration;
  for(let i=0;i<=n;i++){mx.setTime(s*i/n*.999);m.updateMatrixWorld(true);k.LeftFoot.getWorldPosition(p);k.RightFoot.getWorldPosition(q);const su=[p.clone(),q.clone()];
   if(on){const j=su[0].y<su[1].y?0:1;top+=Math.max(0,on[j].z-su[j].z)}on=su}
  a.stop();return top/s};
 yuruHiz=hiz('yuru');kosHiz=Math.max(2.2,hiz('kos'));HZ.yuru=yuruHiz;HZ.kos=kosHiz;for(const n of['yyuru','ykos','kos2','ayur','ager','mkos'])HZ[n]=Math.max(.8,hiz(n));
 const iz=ad=>klip[ad].tracks.find(t=>/Hips\.position$/.test(t.name));
 {const t=iz('vur');for(let i=0;i<t.times.length;i++){t.values[i*3+1]=t.values[1];t.values[i*3]=t.values[0]}}
 {const t=iz('zipla'),a=mx.clipAction(klip.zipla);a.play();const kald=[];
  for(const s of t.times){mx.setTime(Math.min(s,klip.zipla.duration*.999));m.updateMatrixWorld(true);k.LeftFoot.getWorldPosition(p);k.RightFoot.getWorldPosition(q);kald.push(Math.min(p.y,q.y)-.12)}
  kald.forEach((h,i)=>{t.values[i*3+2]+=h*100;t.values[i*3+1]=t.values[1]});a.stop()}
}
export const KL=()=>klip;const KLP={};function klipler(oran){const a=oran.toFixed(3);return KLP[a]||=klipler0(oran)}
function klipler0(oran){const o={};for(const n in klip){const c=klip[n].clone();if(oran!==1)for(const t of c.tracks)if(t.name.endsWith('.position'))for(let i=0;i<t.values.length;i++)t.values[i]*=oran;o[n]=c}return o}
/* ---- kemik yardımcıları ---- */
function dondurD(b,q){b.parent.getWorldQuaternion(Q[0]);Q[1].copy(Q[0]).invert().multiply(q).multiply(Q[0]);b.quaternion.premultiply(Q[1]);b.updateMatrixWorld(true)}
function eksenDon(b,eksen,aci){dondurD(b,Q[2].setFromAxisAngle(eksen,aci))}
export function ik(ust,alt,uc,hedef,guc=1,dirsek){
 if(guc<=.001)return;const u0=Q[3].copy(ust.quaternion),a0=Q[4].copy(alt.quaternion);
 const[a,b,c,x,y,n]=V;ust.getWorldPosition(a);alt.getWorldPosition(b);uc.getWorldPosition(c);
 const L1=a.distanceTo(b),L2=b.distanceTo(c),d=sik(a.distanceTo(hedef),.05,(L1+L2)*.995);
 x.copy(a).sub(b).normalize();y.copy(c).sub(b).normalize();const su=Math.acos(sik(x.dot(y),-1,1)),is=Math.acos(sik((L1*L1+L2*L2-d*d)/(2*L1*L2),-1,1));
 n.crossVectors(x,y);if(n.lengthSq()<1e-4)n.copy(dirsek||v3(0,0,1));n.normalize();eksenDon(alt,n,is-su);
 uc.getWorldPosition(c);x.copy(c).sub(a).normalize();y.copy(hedef).sub(a).normalize();dondurD(ust,Q[2].setFromUnitVectors(x,y));
 if(dirsek){alt.getWorldPosition(b);x.copy(hedef).sub(a).normalize();const o=V[6].copy(b).sub(a);o.addScaledVector(x,-o.dot(x)).normalize();const w=V[7].copy(dirsek);w.addScaledVector(x,-w.dot(x)).normalize();
  if(o.lengthSq()>.5&&w.lengthSq()>.5){const s=Math.atan2(V[8].crossVectors(o,w).dot(x),o.dot(w));eksenDon(ust,x,s)}}
 if(guc<1){Q[5].copy(ust.quaternion);ust.quaternion.copy(u0).slerp(Q[5],guc);Q[5].copy(alt.quaternion);alt.quaternion.copy(a0).slerp(Q[5],guc);ust.updateMatrixWorld(true)}
}
/* ---- kumaş ---- */
export const ayar={az:0};   // telefon yetişemezse kumaş hesabı azalır
class Kumas{
 constructor(sahne,{SX,SY,boy,ust,genis,arka,kemik,noktalar,kapsul,mal,tur=3,yatik=0}){
  Object.assign(this,{SX,SY,N:(SX+1)*(SY+1),kemik,kapsul,tur});this.tut=noktalar;this.P=[];this.Po=[];this.bag=[];const id=(i,j)=>j*(SX+1)+i;
  for(let j=0;j<=SY;j++){const t=j/SY,g=ust+(genis-ust)*t;for(let i=0;i<=SX;i++){const u=i/SX*2-1,p=v3(u*g/2,-boy*t,-arka*t-.02*Math.cos(u*9)*t-yatik);this.P.push(p);this.Po.push(p.clone())}}
  const ekle=(a,b,s)=>this.bag.push([a,b,this.P[a].distanceTo(this.P[b]),s]);
  for(let j=0;j<=SY;j++)for(let i=0;i<=SX;i++){if(i<SX)ekle(id(i,j),id(i+1,j),1);if(j<SY)ekle(id(i,j),id(i,j+1),1);if(i<SX&&j<SY){ekle(id(i,j),id(i+1,j+1),.5);ekle(id(i+1,j),id(i,j+1),.5)}if(i<SX-1)ekle(id(i,j),id(i+2,j),.15);if(j<SY-1)ekle(id(i,j),id(i,j+2),.15)}
  const g=this.g=new THREE.BufferGeometry(),uv=new Float32Array(this.N*2),ind=[];
  for(let j=0;j<=SY;j++)for(let i=0;i<=SX;i++){uv.set([i/SX,1-j/SY],id(i,j)*2);if(i<SX&&j<SY){const a=id(i,j),b=id(i,j+1);ind.push(a,b,a+1,a+1,b,b+1)}}
  g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(this.N*3),3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(ind);
  this.ag=new THREE.Mesh(g,mal);this.ag.frustumCulled=false;this.ag.castShadow=true;sahne.add(this.ag);
  this.ka=kapsul.map(()=>[v3(),v3()]);this.ilk=true;this.kok=v3()}
 adim(dt,zaman,ileri,es0,yer,K,hava){
  const{SX,SY,N,P,Po,ka,kapsul}=this,m=this.kemik.matrixWorld,[,,,,,,,,,g1,g2,g3]=V;
  this.kemik.getWorldPosition(g3);
  if(this.ilk){this.R0||=P.map(q=>q.clone());for(let k=0;k<N;k++){P[k].copy(this.R0[k]).applyAxisAngle(Y,Math.atan2(ileri.x,ileri.z)).add(g3);Po[k].copy(P[k])}this.ilk=false}
  else if(this.kok.distanceToSquared(g3)>.6){g1.copy(g3).sub(this.kok);for(let k=0;k<N;k++){P[k].add(g1);Po[k].add(g1)}}
  else{g1.copy(g3).sub(this.kok);g1.y*=.8;g1.x*=.3;g1.z=0;for(let k=SX+1;k<N;k++){P[k].add(g1);Po[k].add(g1)}}  // beden sıçrarken kumaş geride savrulmasın
  const yc=hava?17:11;this.kok.copy(g3);
  kapsul.forEach(([a,b],i)=>{K[a].getWorldPosition(ka[i][0]);K[b].getWorldPosition(ka[i][1])});
  const n=Math.max(1,this.tur-ayar.az),h=dt/n;
  for(let alt=0;alt<n;alt++){
   for(let k=SX+1;k<N;k++){const p=P[k],o=Po[k];g1.copy(p).sub(o).multiplyScalar(.982);if(g1.lengthSq()>.04)g1.setLength(.2);o.copy(p);p.add(g1);const j=Math.floor(k/(SX+1))/SY;
    const es=es0+.55*Math.sin(zaman*1.7+j*4)+.35*Math.sin(zaman*4.1+k*.31);p.addScaledVector(ileri,-es*j*3.2*h*h);p.y-=yc*h*h;p.z+=Math.sin(zaman*2.6+k*.17)*.5*j*h*h}
   for(let i=0;i<=SX;i++){P[i].copy(this.tut[i]).applyMatrix4(m);Po[i].copy(P[i])}
   for(let it=0;it<4;it++){
    for(const[a,b,L,s]of this.bag){const pa=P[a],pb=P[b];g1.copy(pb).sub(pa);const d=g1.length()||1e-6,f=(d-L)/d*s,wa=a<=SX?0:1,wb=b<=SX?0:1;if(!wa&&!wb)continue;const t=1/(wa+wb);if(wa)pa.addScaledVector(g1,f*t);if(wb)pb.addScaledVector(g1,-f*t)}
    for(let k=SX+1;k<N;k++){const p=P[k];for(let c=0;c<kapsul.length;c++){const[a,b]=ka[c],rad=kapsul[c][2];g1.copy(b).sub(a);let t=g2.copy(p).sub(a).dot(g1)/g1.lengthSq();t=t<0?0:t>1?1:t;g2.copy(a).addScaledVector(g1,t);g1.copy(p).sub(g2);const d=g1.length();if(d<rad){g1.addScaledVector(ileri,-(rad-d)*2.5).setLength(rad);p.copy(g2).add(g1)}}
     if(p.y<yer+.02)p.y=yer+.02}}}
  const a=this.g.attributes.position;for(let k=0;k<N;k++)a.setXYZ(k,P[k].x,P[k].y,P[k].z);a.needsUpdate=true;this.g.computeVertexNormals()}
}

const GOVDE=[['LeftArm','RightArm',.145],['Hips','Spine1',.155],['Spine1','Spine2',.15],['Spine2','Neck',.125],['LeftUpLeg','LeftLeg',.125],['RightUpLeg','RightLeg',.125],['LeftLeg','LeftFoot',.085],['RightLeg','RightFoot',.085]];
export const sert=(ad,op)=>{const g=new THREE.Group();M[ad].scene.traverse(o=>{if(o.isMesh){const m=new THREE.Mesh(o.geometry,gravur({karakter:true,...op}));m.castShadow=true;g.add(m)}});return g};

export class Beden{
 constructor(sahne,ad,z=0){
  this.sahne=sahne;this.dis=new THREE.Group();this.kok=new THREE.Group();this.dis.add(this.kok);sahne.add(this.dis);this.z=z;this.dis.position.z=z;
  this.m=clone(M[ad].scene);this.kok.add(this.m);this.K=kemikler(this.m);this.et={};
  this.m.traverse(o=>{if(o.isMesh){const pn=o.material.name;this.et[ad==='aragon'?'govde':pn]=o;o.material=ad==='aragon'?gravur({map:o.material.map,karakter:true,koyu:1.25,ton:[1.02,.98,.90],met:.62}):malzeme(pn,ad);if(o.material.map)o.material.map.anisotropy=8;o.castShadow=o.receiveShadow=true;o.frustumCulled=false}});
  const kl=klipler(this.K.Hips.position.length()/kalca);this.mx=new THREE.AnimationMixer(this.m);this.a={};this.w={};
  for(const n in kl){const a=this.a[n]=this.mx.clipAction(kl[n]);a.play();a.setEffectiveWeight(n==='dur'?1:0);this.w[n]=n==='dur'?1:0;if(!DON.has(n))a.timeScale=0}
  this.a.dur.time=Math.random()*4;this.aci=Math.PI/2-.3;this.adimS=0;this.ileri=v3(0,0,1);this.hv=0;this.eksen=v3();this.egil=0;this.g=0}
 // k:{x,y,yon,vx,vy,d}, ad:{klip,t}: elle sürülen hareket
 durus(k,dt,t,{klip:ek=null,t:et=0,hizli=20,adim=null,savas=0,egil=0}={}){
  const yon=k.yon,h=Math.abs(k.vx||0);this.hv+=(h-this.hv)*Math.min(1,dt*14);const hiz=this.hv,W=this.w,H={};
  const tz=TZ[this.tarz||'duz'],hv2=this.ziplar||'zipla',arka=(k.vx||0)*yon<-.1,ar=(n,v)=>H[n]=(H[n]||0)+v;
  if(ek)H[ek]=1;else if(k.d==='hava'||k.d==='hkac')H[hv2]=1;else{const g=sik(hiz/.9),r=arka&&tz.geri?0:sik((hiz-HZ[tz.yuru]*1.25)/1.3);ar(tz.dur,(1-g)*(1-savas));ar(tz.savas,(1-g)*savas);ar(arka&&tz.geri||tz.yuru,g*(1-r));ar(tz.kos,g*r)}
  const o=Math.min(1,dt*(ek||k.d==='hava'?hizli:11));let top=0;for(const n in W){W[n]+=((H[n]||0)-W[n])*o;if(W[n]<.004)W[n]=0;top+=W[n]}
  for(const n in W){this.a[n].setEffectiveWeight(W[n]/top);this.a[n].enabled=W[n]>0||n==='dur'}
  const ge=arka?-1:1;this.a[tz.yuru].timeScale=ge*Math.max(.6,hiz/HZ[tz.yuru]);this.a[tz.kos].timeScale=ge*Math.max(.75,hiz/HZ[tz.kos]);if(tz.geri)this.a[tz.geri].timeScale=Math.max(.6,hiz/HZ[tz.geri]);
  if(ek)this.a[ek].time=Math.min(et,this.a[ek].getClip().duration-.001);
  if(k.d==='hava'&&!ek)this.a[hv2].time=hv2==='zipla'?parcali(-(k.vy||0),-6.4,.14,0,.33,6.4,.56):hv2==='sic'?parcali(-(k.vy||0),-6.7,.12,-3,.26,0,.42,4,.60,7.2,.78):parcali(-(k.vy||0),-6.7,.06,0,.30,6.6,.52);
  this.ham=this.ham||Object.values(this.K).map(b=>[b,b.quaternion.clone()]);for(const[b,q]of this.ham)b.quaternion.copy(q);   // karıştırıcı değişmeyen kemiği yazmaz, ek dönüşler birikmesin
  this.mx.update(dt);for(const[b,q]of this.ham)q.copy(b.quaternion);
  const sp=this.duz?0:.3,ha=k.yuz?Math.PI:yon>0?Math.PI/2-sp:-Math.PI/2+sp;this.aci+=(ha-this.aci)*Math.min(1,dt*(ek?22:13));this.kok.rotation.y=this.aci+(this.don||0);{const q=this.takla||0;this.m.rotation.x=q;this.m.position.set(0,.95-.95*Math.cos(q),-.95*Math.sin(q))}
  this.zk=(this.zk||0)+((this.zh||0)-(this.zk||0))*Math.min(1,dt*13);this.yk=(this.yk||0)+((this.yat||0)-(this.yk||0))*Math.min(1,dt*13);this.dis.rotation.x=this.yk;this.dis.position.set(k.x,k.y,this.z+this.zk);this.dis.updateMatrixWorld(true);this.ileri.set(0,0,1).applyQuaternion(this.kok.quaternion);this.eksen.crossVectors(Y,this.ileri).normalize();
  if(this.topla>.01)for(const b of['Left','Right']){eksenDon(this.K[b+'UpLeg'],this.eksen,-1.5*this.topla);eksenDon(this.K[b+'Leg'],this.eksen,1.9*this.topla)}
  this.egil+=(egil-this.egil)*Math.min(1,dt*14);if(Math.abs(this.egil)>.01)eksenDon(this.K.Spine,this.eksen,this.egil);
  if(k.d==='yer'&&hiz>1){const q=this.a[tz.kos],f=(q.time/q.getClip().duration*2)|0;if(f!==this.adimS){this.adimS=f;adim&&adim()}}
 }
 /* baş hedefe döner, göğüs nefes alır */
 bak(h,dt,t,nef=.018,hizi=1.9){const K=this.K,b=K.Head;let y=0,p=0;if(h){b.getWorldPosition(V[0]);const s=this.ileri.x>=0?1:-1,dx=(h[0]-V[0].x)*s;p=sik(Math.atan2(h[1]-V[0].y,Math.max(.7,Math.abs(dx))),-.5,.62);y=dx<-.35?-1.05*s:-.10*s}
  this.by=(this.by||0)+(y-(this.by||0))*Math.min(1,dt*7);this.bp=(this.bp||0)+(p-(this.bp||0))*Math.min(1,dt*8);eksenDon(K.Spine2,this.eksen,nef*Math.sin(t*hizi));
  if(Math.abs(this.by)>.01){dondurD(K.Neck,Q[2].setFromAxisAngle(Y,this.by*.4));dondurD(b,Q[2].setFromAxisAngle(Y,this.by*.6))}if(Math.abs(this.bp)>.01){eksenDon(K.Neck,this.eksen,-this.bp*.35);eksenDon(b,this.eksen,-this.bp*.55)}this.dis.updateMatrixWorld(true)}
 /* kısa ara hareket: dönüş, duruş, iniş, güçlenme. kes: yürüyünce biter */
 ara(klip,a,b,sure,kes=0){this.ov={klip,a,b,sure,kes,t:0}}
 araAl(k,dt){const v=this.ov;if(!v)return null;v.t+=dt;if(v.t>=v.sure||k.d!=='yer'||v.kes&&Math.abs(k.vx||0)>1.4&&v.t>.05){this.ov=null;return null}return[v.klip,ic(v.a,v.b,v.t/v.sure)]}
 elTut(b){const K=this.K,el=K[b+'Hand'],i=K[b+'HandIndex1'].position.clone().normalize(),bas=K[b+'HandThumb1'].position.clone();bas.addScaledVector(i,-bas.dot(i)).normalize();
  const y=new THREE.Group();y.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(i.clone().cross(bas).multiplyScalar(-1).normalize().negate(),bas,i.clone().negate()));
  y.position.copy(i).multiplyScalar(K[b+'HandIndex1'].position.length()*.95);y.scale.setScalar(100);el.add(y);this.kivrik=this.kivrik||[];this.kivrik.push([b,bas.clone()]);return y}
 kivir(a=1.05){if(this.kivrik)for(const[b,e]of this.kivrik)for(const n of['HandIndex1','HandIndex2','HandIndex3']){const k=this.K[b+n];k.quaternion.multiply(Q[2].setFromAxisAngle(e,a*(b==='Right'?1:-1)))}}
 kaldir(){this.dis.removeFromParent();for(const o of this.ekler||[])o.removeFromParent()}
}
export const VUR1=st=>parcali(st,0,.14,.13,.33,.19,.44,.25,.54,.44,.86),VUR2=st=>parcali(st,0,.30,.10,.48,.16,.60,.23,.74,.46,1.10);
const VUR3=st=>parcali(st,0,.42,.16,.68,.24,.84,.31,.98,.62,1.35),HVUR=st=>parcali(st,0,.22,.12,.56,.24,.84,.5,1.0);
const FIRIL=st=>parcali(st,0,.42,.13,.86,.26,1.14,.39,1.28,.66,1.68),ATIL=st=>parcali(st,0,.26,.05,.40,.15,.58,.27,.74,.46,1.08),KAY=st=>parcali(st,0,.14,.10,.42,.28,.86,.46,1.35),TEKME=st=>parcali(st,0,.30,.13,.50,.25,.64,.36,.86),YATAY=st=>parcali(st,0,.12,.14,.22,.26,.44,.64,.8),DAL0=st=>parcali(st,0,.34,.13,.52,.2,.66),AGR=st=>parcali(st,0,.10,.30,.30,.52,.42,.64,.68,.72,.82,.98,1.15),DAL1=st=>parcali(st,0,.80,.4,1.25);
const yumu=u=>{u=sik(u);return u*u*(3-2*u)};
/* kenara tutunma ve yukarı çekilme: Aragon ve Meri ortak */
function kenarPoz(b,k,s){b.duz=k.d==='tutun'||k.d==='tirman';b.elG=0;if(k.d==='tutun'){b.elG=Math.min(1,s*9);return['asi',.5]}if(k.d==='tirman'){b.elG=1-yumu((s/.62-.42)/.3);return['tirman',.12+Math.min(1,s/.62)*.52]}return null}
function kenarEl(b,k){if(!(b.elG>.01))return;for(const[e,z]of[['Left',-.2],['Right',.2]]){const h=V[11].set(k.kenar+k.yon*.07,k.tepe+.03,b.z+z*k.yon);ik(b.K[e+'Arm'],b.K[e+'ForeArm'],b.K[e+'Hand'],h,b.elG,v3(0,-.4,z))}b.dis.updateMatrixWorld(true)}
/* kalkanı kola ya da sırta oturtur */
export function kalkanKur(b,kal,on,dt,yuk=1.12,ile=.36){const K=b.K,I=b.ileri;b.kg=(b.kg||0)+((on?1:0)-(b.kg||0))*Math.min(1,dt*18);const g=b.kg,h=V[11];
 if(g>.02){h.copy(I).multiplyScalar(ile).add(b.dis.position);h.y+=yuk;h.z+=.05;ik(K.LeftArm,K.LeftForeArm,K.LeftHand,h,g,v3(0,-1,0))}
 return g}
/* taşı iter: avuçlar taşta, gövde öne yüklü; basan ayak yerinde kalır, topuğu kalka kalka geriye iter, öteki öne atılır. Adım, taşın gittiği yoldan hesaplanır: ayak kaymaz */
const ITC=1.1,ITB=.62,ITQ=[0,0,0,0].map(()=>new THREE.Quaternion()),ITM=new THREE.Matrix4();
function itPoz(b,k,t){const g=b.itG;if(!(g>.01))return;const y=b.itY,K=b.K,E=b.eksen,X=b.itX,yol=y*X,f2=Math.sin(yol/ITC*12.566),ey=[];
 ['Left','Right'].forEach((e,i)=>{K[e+'Foot'].getWorldQuaternion(ITQ[i]);K[e+'Foot'].getWorldPosition(V[11]);ey[i]=V[11].y-k.y});
 b.dis.position.x-=y*.10*g;b.m.position.y-=(.095+.018*f2)*g;b.dis.updateMatrixWorld(true);
 eksenDon(K.Hips,E,(.64+.03*f2)*g);eksenDon(K.Spine1,E,(.12-.04*f2)*g);eksenDon(K.Neck,E,-.22*g);eksenDon(K.Head,E,-.20*g);
 const kx=b.dis.position.x;
 ['Left','Right'].forEach((e,i)=>{const z=i?1:-1,p=(((yol/ITC+i*.5)%1)+1)%1;let fx,yk,eg;
  if(p<ITB){const u=p/ITB,r=yumu((u-.5)/.5);fx=.14-.68*u;yk=.12*r;eg=.85*r}else{const u=(p-ITB)/(1-ITB),r=1-u;fx=-.54+.68*yumu(u);yk=.12*r+.11*Math.sin(Math.PI*u);eg=.85*r-.22*Math.sin(Math.PI*u)}
  const h=V[11].set(kx+y*fx,k.y+ey[i]+yk,b.z+z*.12*y);ik(K[e+'UpLeg'],K[e+'Leg'],K[e+'Foot'],h,g,v3(y,.15,z*.08*y));
  const F=K[e+'Foot'];F.getWorldQuaternion(ITQ[2]);ITQ[3].setFromAxisAngle(E,eg).multiply(ITQ[i]);ITQ[2].slerp(ITQ[3],g);F.parent.getWorldQuaternion(ITQ[3]).invert();F.quaternion.copy(ITQ[3].multiply(ITQ[2]));F.updateMatrixWorld(true);
  // avuç taşa dayanır: parmaklar yukarı, başparmak içeri
  const el=V[11].set(X-y*.055,k.y+1.06+(i?.06:-.04),b.z+z*.23*y);ik(K[e+'Arm'],K[e+'ForeArm'],K[e+'Hand'],el,g,v3(-y*.2,-1,z*y*.7));
  const H=K[e+'Hand'],a=K[e+'HandIndex1'].position.clone().normalize(),c=K[e+'HandThumb1'].position.clone();c.addScaledVector(a,-c.dot(a)).normalize();
  ITM.makeBasis(a,c,a.clone().cross(c));ITQ[2].setFromRotationMatrix(ITM).invert();const A=v3(y*.16,1,0).normalize(),C=v3(0,0,-z*y);ITM.makeBasis(A,C,A.clone().cross(C));ITQ[3].setFromRotationMatrix(ITM).multiply(ITQ[2]);H.getWorldQuaternion(ITQ[2]).slerp(ITQ[3],g);H.parent.getWorldQuaternion(ITQ[3]).invert();H.quaternion.copy(ITQ[3].multiply(ITQ[2]));H.updateMatrixWorld(true)});
 b.dis.updateMatrixWorld(true)}
export class Aragon extends Beden{
 constructor(sahne){super(sahne,'aragon',.1);this.yuva=this.elTut('Right');this.kilic=sert('kilic',{renk:0xfff2da,ton:[.94,1.0,1.08],met:.7});this.kilic.scale.set(1.25,1.12,1.25);this.yuva.add(this.kilic);
  this.kin=sert('kilic',{renk:0xfff2da,ton:[.94,1.0,1.08],met:.7});{const q=new THREE.Group();q.scale.setScalar(100);q.position.set(17,2,3);q.rotation.set(2.75,0,.25);q.add(this.kin);this.kin.position.y=-.12;this.K.Hips.add(q)}this.kin.visible=false;
  this.kal=sert('kalkan',{renk:0xd9c9ab,ton:[1.26,.94,.50],met:.7});sahne.add(this.kal);
  this.kok.rotation.y=0;this.dis.position.set(0,0,0);this.dis.updateMatrixWorld(true);
  const ters=this.K.Spine2.matrixWorld.clone().invert(),tut=[];for(let i=0;i<=14;i++){const u=i/14*2-1;tut.push(v3(u*.165,1.49-.05*u*u,-.165+.03*u*u).applyMatrix4(ters))}
  this.pel=new Kumas(sahne,{SX:14,SY:18,boy:1.22,ust:.34,genis:1.06,arka:.14,kemik:this.K.Spine2,noktalar:tut,kapsul:GOVDE,mal:gravur({renk:0xd8a8a0,bordo:1,iki:true,karakter:true,kumas:true})});
  this.q=new THREE.Quaternion();this.p=v3();this.ekler=[this.kal,this.pel.ag];this.sk=0}
 guncelle(k,dt,t,yer,adim,ruz=.95,savas=0){let ek=null,et=0,hz=20,eg=0;const d=k.d,s=k.st,ck=k.celik??1,yr=ck<.3,gc=ck>=.6;this.tarz=yr?'yarali':gc?'guclu':'duz';this.ziplar=yr?'ysic':'sic';this.takla=0;
  {const u=this.et.govde.material.userData.u;this.ck=(this.ck??ck)+(ck-(this.ck??ck))*Math.min(1,dt*1.6);const c=this.ck,q=sik(c/.3),r=sik((c-.3)/.7);u.uMet.value=ic(.10,.62,q)+.34*r;u.uTon.value.set(ic(.86,1.02,q)+.04*r,ic(.72,.98,q)+.05*r,ic(.62,.90,q)+.16*r);u.uBordo.value=.16*(1-q)}
  if(d==='yer'){const vh=Math.abs(k.vx||0);
   if(this.d0==='hava'||this.d0==='hkac'){const v=this.vy0||0;if(vh>2.2){if(!yr)v<-8.2?this.ara('yuv',.08,1.02,.42):v<-5.5&&this.ara('inkos',.02,.46,.22)}else if(v<-5)this.ara(yr||v<-8?'agirin':'inkos',.04,yr||v<-8?1.35:.62,yr||v<-8?.6:.34,1)}
   else if(this.y0&&this.y0!==k.yon&&this.hv>3.1&&!yr)this.ara('don180',.16,.65,.30);
   else if(vh<1.2&&this.hv>2.7&&!yr&&!this.ov)this.ara('durk',.06,.84,.50,1);
   if(this.gucG&&vh<.5){this.gucG=0;this.ara('guc',.15,2.1,1.25,1)}
   this.bos=vh<.2&&savas<.5&&!this.ov?(this.bos||0)+dt:0;if(this.bos>(yr?3.2:6.5)){this.bos=0;if(yr)this.ara('yaci',.1,5.8,3.4,1);else{const b=this.bN=!this.bN;this.ara(b?'bos1':'bos2',.1,b?7.3:8.5,b?4.6:5.2,1)}}
  }else this.bos=0;
  if(d==='hava')this.vy0=k.vy||0;this.d0=d;this.y0=k.yon;this.don=0;this.topla=0;this.zh=0;this.yat=0;const ke=kenarPoz(this,k,s);
  if(ke){[ek,et]=ke;hz=26;if(d==='tutun'){this.topla=.04+.05*Math.sin(t*2.4);eg=-.06}}else if(d==='cek'){ek='savas';et=.3;hz=12;eg=-.34-.05*Math.sin(t*3)*(k.tas||0);this.duz=1}
  else if(d==='duvar'){const u=Math.min(1,s*7);this.zh=-1.62*u;this.yat=.72*u;eg=.12}
  else if(d==='vur4'){ek='v4';et=FIRIL(s);hz=30}else if(d==='atil'){ek=k.kay?'kay':'at';et=k.kay?KAY(s):ATIL(s);hz=34}else if(d==='karsi'){ek='kar';et=TEKME(s);hz=34}
  else if(d==='agr'){ek='dal';et=AGR(s);hz=32;eg=s<.55?-.22*Math.sin(Math.PI*sik(s/.55)):.34*(1-sik((s-.7)/.28));this.zh=s<.6?.22*Math.sin(Math.PI*sik((s-.2)/.42)):0}
  else if(d==='drb'){ek='bl';et=.3;hz=36;eg=.52*Math.sin(Math.PI*sik(s/.42))}
  else if(d==='karsi2'){ek='yatayd';et=YATAY(s);hz=30;this.don=-Math.PI*2*yumu(s/.26)*k.yon}
  else if(d==='uyan'){ek='ykalk';et=.25+s*1.32;hz=40}
  else if(d==='hkac'){ek='sic';et=.40+s*.5;hz=34;eg=.62;this.topla=.35}
  else if(d==='dalis'){ek='dal';et=k.indi?DAL1(s):DAL0(s);hz=34;eg=k.indi?.3*(1-s/.4):.2}
  else if(d==='asir'){const u=sik(s/k.sureA);this.takla=Math.PI*2*yumu((u-.08)/.8);this.topla=Math.sin(Math.PI*sik((u-.06)/.86));ek='zipla';et=.33;hz=30}
  else if(d==='tutsak'){ek='yara';et=.30+.05*Math.sin(t*7);this.topla=.16+.12*Math.sin(t*5.3);hz=16;eg=-.25;this.zh=(k.zz||0)-.1;this.duz=1}
  else if(d==='boyun'){this.zh=(k.zz||0)-.1;if(k.kos){ek='tirman';et=.16+.40*Math.abs(((t*1.9)%2)-1);hz=18;eg=.25;this.duz=1}}
  else if(d==='sonvur'){ek='dal';et=DAL0(s*.36);hz=30;eg=.15;this.zh=(k.zz||0)-.1}
  if(ek);else if(d==='vur1'){ek='v1';et=VUR1(s);hz=28}else if(d==='vur2'){ek='v2';et=VUR2(s);hz=28}else if(d==='vur3'){ek='v3';et=VUR3(s);hz=28}else if(d==='hvur'){ek='dal';et=HVUR(s);hz=30}else if(d==='hvur2'){ek='hv2';et=s*1.85;hz=32}else if(d==='hvur3'){ek='hv3';et=s*2.55;hz=32}
  else if(d==='kacin'){ek=yr?'mkac':'yuv';et=yr?.05+s*1.7:.06+s*2.35;hz=34}else if(d==='kalkan'){if(s<.01+k.sars){ek='blv';et=.42-(k.sars-s)}else{ek='bl';et=t%1.3}hz=30}else if(d==='yara'){const n=Math.round(k.can||0)%3;ek=['ya1','ya2','ya3'][n];et=[.08,.10,.16][n]+s*[1.3,1.5,2.0][n];hz=30}else if(d==='dus'){ek='dusy';et=Math.min(3.85,.1+s*2.3)}else if(d==='kalk'){ek='ykalk';et=1.0+s*2.9;hz=12}
  if(!ek){const q=this.araAl(k,dt);if(q){[ek,et]=q;hz=24}}else this.ov=null;
  const it=k.iten||0;if(it){this.itY=it;this.itX=k.itX;ek=null;this.ov=null}this.itG=(this.itG||0)+((it?1:0)-(this.itG||0))*Math.min(1,dt*(it?9:12));if(d!=='yer')this.itG=0;const iG=this.itG;if(iG>.02){this.duz=1;savas*=1-iG;const n=Math.floor(this.itX*this.itY/ITC*2);if(it&&n!==this.itN){this.itN=n;adim&&adim()}}
  this.durus(k,dt,t,{klip:ek,t:et,hizli:hz,adim,savas:savas*.92,egil:eg+(d==='yar'?.42:0)+(d==='yer'&&this.hv>3&&!yr?.05:0)});if(!['dus','kalk','uyan','kacin','hkac','asir','duvar','tutsak'].includes(d))this.bak(k.bak,dt,t,yr?.06:savas?.030:.018,yr?3.4:savas?3:1.8);kenarEl(this,k);itPoz(this,k,t);if(d==='cek'){const w=Math.min(1,s*6),cx=k.zx,tt=k.tas>=1?t*26:s*6.6,ge=k.tas>=1?.006:.20;['Left','Right'].forEach((e,i)=>{const f=k.tas>=1?Math.sin(tt+i):1-2*((tt/6.283+i*.5)%1),h=V[11].set(cx-.03,k.y+(i?1.42:1.16)+ge*f,.1+(i?.03:-.03));ik(this.K[e+'Arm'],this.K[e+'ForeArm'],this.K[e+'Hand'],h,w,v3(-.4,-1,i?.5:-.5))});this.dis.updateMatrixWorld(true)}this.kivir(1.05-.85*iG);{const g=!!ke||d==='cek'||iG>.35;this.kilic.visible=!g;this.kin.visible=g}
  this.dis.updateMatrixWorld(true);const on=d==='kalkan'||d==='yar'||d==='drb',g=kalkanKur(this,this.kal,on,dt,d==='yar'||d==='drb'?1.24:1.12,d==='drb'?.40+.42*Math.sin(Math.PI*sik(s/.34)):d==='yar'?.46:.36),K=this.K;
  // sırttaki yer ile koldaki yer arasında
  K.Spine2.getWorldPosition(V[0]);V[0].addScaledVector(this.ileri,-.25);V[0].y+=.06;K.LeftHand.getWorldPosition(V[1]);V[1].addScaledVector(this.ileri,.07);
  this.p.lerpVectors(V[0],V[1],g);this.kal.position.copy(this.p);V[2].copy(this.ileri).multiplyScalar(g>.5?-1:1);V[2].z-=g>.5?.75:0;V[2].y+=g>.5?0:.12;V[2].normalize();
  Q[2].setFromUnitVectors(V[3].set(0,0,1),V[2].negate());this.kal.quaternion.slerp(Q[2],Math.min(1,dt*20));
  this.pel.adim(Math.min(dt,.033),t,this.ileri,ruz+this.hv*.13,yer,K,d==='hava'||d==='hkac'||d==='asir'||d==='tutun'||d==='dalis'&&!k.indi)}
 uc(o,b=.86){return this.kilic.localToWorld(o.set(0,b,0))}
}
/* saldırı türü → klip ve hazırlık, vuruş, toparlanma anları */
const ASK={dilim:['adil',.12,.62,.92,1.7],ikili:['adil',.12,.62,.92,1.25],iki:['ayat',.36,.68,.96,1.6],yatay:['ayat',.12,.68,.96,1.6],inis:['ainis',.06,.52,.86,1.6],sapla:['sapla',.16,.42,.64,1.15],firil:['afir',.10,.74,1.12,1.95]};
export class Asker extends Beden{
 constructor(sahne){super(sahne,'asker',.0);this.yuva=this.elTut('Right');this.kilic=sert('kilic',{renk:0xe9d9bb,ton:[.92,1.0,1.10],met:.7});this.kilic.scale.setScalar(.95);this.yuva.add(this.kilic);this.kal=sert('askalkan',{renk:0xcbb798,ton:[.58,.98,.98],met:.35});sahne.add(this.kal);this.ekler=[this.kal];
  this.kizil=0;this.eri={value:0};for(const n in this.et){const m=this.et[n].material;m.userData.r=m.color.clone()}
  this.et.gomlek.visible=true}
 guncelle(e,dt,t){const bz=e.d==='don';this.buz=(this.buz||0)+((bz?1:0)-(this.buz||0))*Math.min(1,dt*12);if(bz)dt=0;let ek=null,et=0,hz=16,eg=0;this.don=0;this.zh=0;const s=e.st,d=e.d,T=e.T||{};
  const kl=ASK[e.tur]&&!!e.agir===(e.tur==='inis'||e.tur==='firil')?ASK[e.tur]:e.agir?ASK.inis:ASK.dilim;
  if(d==='hazir'){ek=kl[0];const u=sik(s/T.hazir);et=ic(kl[1],kl[2],u**.6);eg=-.10*Math.sin(Math.PI*u**.7)}
  else if(d==='saldir'){ek=kl[0];et=ic(kl[2],kl[3],sik(s/T.vurus));hz=40;eg=.16}
  else if(d==='dinlen'){ek=kl[0];const u=sik(s/T.dinlen);et=ic(kl[3],kl[4],u);eg=.14*(1-u)}
  else if(d==='geri'){ek='ageri';et=.12+s*2.2;hz=30}
  else if(d==='blok'){ek='blv';et=.04+s*1.5;hz=40}
  else if(d==='meydan'){const g=(e.x*7|0)%2;ek=g?'agog':'anara';et=.25+s*1.55;hz=12}
  else if(d==='yer'){const v=(e.vx||0)*e.yon;eg=.02*Math.sin(t*2.5)+.05*sik(v/2,-1,1);this.don=.16*Math.sin(t*1.7)*e.yon;this.zh=.13*Math.sin(t*1.15)}
  else if(d==='yara'){const n=Math.abs(Math.round(e.can))%3;ek=['aya1','ya3','aya2'][n];et=.10+s*[1.5,1.9,2.2][n];hz=30;this.don=(Math.round(e.can)%2?.5:-.35)*(1-sik(s*3))}else if(d==='sersem'){ek='yara';et=.25+.09*Math.sin(t*5);hz=14}else if(d==='olu'){const g=(e.x*3|0)%2;ek=g?'aol2':'aol';et=Math.min(g?2.93:2.23,.1+s*(g?1.9:1.6));hz=22}
  this.tarz=e.zirh<=0&&e.can<e.en*.4?'bitik':'asker';this.durus(e,dt,t,{klip:ek,t:et,hizli:hz,savas:.72,egil:eg});if(!['olu','don'].includes(d))this.bak(e.bak,dt,t,.03,this.tarz==='bitik'?3.6:2.2);this.kivir();
  this.dis.updateMatrixWorld(true);const kv=e.zirh>0||e.d==='olu',on=e.zirh>0&&['yer','bekle'].includes(d),g=kalkanKur(this,this.kal,on,dt,1.14,.34);
  this.kal.visible=e.zirh>0;const K=this.K;K.LeftHand.getWorldPosition(this.kal.position);this.kal.position.addScaledVector(this.ileri,.08);
  V[2].copy(this.ileri);V[2].z+=.8;V[2].normalize().negate();Q[2].setFromUnitVectors(V[3].set(0,0,1),V[2].negate());this.kal.quaternion.slerp(Q[2],Math.min(1,dt*16));
  this.et.zirh.visible=e.zirh>0;this.et.kemer.visible=true;
  const p=(d==='yara'?.35:0)*(1-sik(s*4))+.58*this.buz;const bk=d==='hazir'&&e.agir?.55+.45*Math.sin(t*26):0;this.kizil+=(bk-this.kizil)*Math.min(1,dt*18);if(bz)this.kizil=0;
  for(const n in this.et){const u=this.et[n].material.userData.u;u.uParla.value=p;u.uPr.value.set(...(this.buz>.3?[.60,.88,1.0]:[1,.955,.86]));u.uBordo.value=n==='ten'||n==='goz'?0:this.kizil*.8}
  this.kilic.children[0].material.userData.u.uBordo.value=this.kizil}
 uc(o){return this.kilic.localToWorld(o.set(0,.8,0))}
}
/* Meri adaya kadar tabletten yansıyan ışık suretidir: 1 suret, 0 gerçek */
export const SURET={value:1};
const SRT=`if(uSuret>.001){float fr=pow(1.-ndv,1.7);float tr=smoothstep(.55,1.,sin(vDP.y*34.-uZaman*2.6+sin(vDP.x*3.)));float al=dot(son,vec3(.3,.59,.11));vec3 isk=mix(vec3(.80,.70,.52),vec3(1.,.972,.89),clamp(al*1.25+fr*.6,0.,1.));son=mix(son,isk,uSuret*(.30+.50*fr+.16*tr));float ayak=smoothstep(uYer-.05,uYer+.75,vDP.y);diffuseColor.a=mix(1.,(.62+.36*fr+.08*tr)*mix(.12,1.,ayak),uSuret);}`;
export const YERM={value:0};
export function suretYap(m){const eski=m.onBeforeCompile,a=m.customProgramCacheKey();m.transparent=true;m.userData.sr=1;m.onBeforeCompile=q=>{eski(q);q.uniforms.uSuret=SURET;q.uniforms.uYer=YERM;q.fragmentShader=q.fragmentShader.replace('uniform float uBordo','uniform float uSuret,uYer;uniform float uBordo').replace('vec3 uzak=mix(vec3(.80,.735,.62)',SRT+'\n vec3 uzak=mix(vec3(.80,.735,.62)')};m.customProgramCacheKey=()=>a+'suret';m.needsUpdate=true;return m}
export class Meri extends Beden{
 constructor(sahne){super(sahne,'meri',-.55);this.tablet=sert('tablet',{renk:0xe2d2b2,ton:[1.22,.92,.62]});sahne.add(this.tablet);
  this.kok.rotation.y=0;this.dis.position.set(0,0,0);this.dis.updateMatrixWorld(true);const K=this.K,ters=K.Head.matrixWorld.clone().invert(),tut=[];
  for(let i=0;i<=10;i++){const a=(i/10*2-1)*1.25;tut.push(v3(Math.sin(a)*.112,1.652-.012*Math.abs(Math.sin(a)),.045-Math.cos(a)*.125).applyMatrix4(ters))}
  this.ortu=new Kumas(sahne,{SX:10,SY:15,boy:1.22,ust:.26,genis:.74,arka:.26,kemik:K.Head,noktalar:tut,kapsul:[['Neck','Head',.135],['LeftArm','RightArm',.13],['Spine1','Neck',.205],['Hips','Spine1',.19]],mal:gravur({renk:0xfdf6e6,iki:true,karakter:true,kumas:true}),tur:2});
  this.kal=0;this.isik=0;this.yy=0;this.ekler=[this.tablet,this.ortu.ag];this.gl=[];this.dis.traverse(o=>{if(o.isMesh){suretYap(o.material);this.gl.push(o)}});suretYap(this.ortu.ag.material);this.gl.push(this.ortu.ag);
  this.hale=new THREE.Mesh(new THREE.PlaneGeometry(2.5,3.1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{a:SURET,t:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float a,t;void main(){float r=length(v*vec2(1.,.92));float an=atan(v.x,v.y);float is=.5+.5*sin(an*18.+t*.7)*sin(an*7.-t*.4);float k=smoothstep(1.,.15,r)*(.62+.38*is*smoothstep(.2,.9,r));gl_FragColor=vec4(1.,.965,.86,k*.50*a);}'}));this.hale.renderOrder=-1;sahne.add(this.hale)}
 /* suret: 1 ışık, 0 gerçek */
 suretAyar(v,yer,t){SURET.value=v;YERM.value=yer;for(const o of this.gl)o.castShadow=v<.5;this.hale.visible=v>.02;this.hale.material.uniforms.t.value=t;this.hale.position.set(this.dis.position.x,this.dis.position.y+1.02,this.dis.position.z-.45)}
 guncelle(k,dt,t,yer,yanik,yay){const y=k.d==='isik',d=k.d,duser=['dus','kalk','yara','kacin'].includes(d),nisan=!!yay&&(k.ger>0||k.atT<.9)&&(d==='yer'||d==='hava');this.kal+=((y?1:0)-this.kal)*Math.min(1,dt*9);
  let ek=null,et=0;const ke=kenarPoz(this,k,k.st);this.topla=k.d==='tutun'?.16:0;let hz=20,eg=0;if(ke)[ek,et]=ke;else if(d==='dus'){ek='dusy';et=Math.min(3.85,.1+k.st*2.3)}else if(d==='kalk'){ek='ykalk';et=1.0+k.st*2.9;hz=12}else if(d==='yara'){ek='mya';et=.10+k.st*1.6;hz=28}else if(d==='kacin'){ek='mkac';et=.05+k.st*1.9;hz=32}
  const by=y&&['yag','kub','kut'].includes(k.yap);if(by){ek='mbuyu';et=.55+k.st*1.75;hz=16}this.irk=Math.max(0,(this.irk||0)-dt);if(!ek&&this.irk>0&&d==='yer'&&this.hv<.8){ek='mya';et=.12+(.55-this.irk)*1.7;hz=16}this.tarz='meri';if(nisan)this.duz=1;
  this.durus(k,dt,t,{klip:ek,t:et,hizli:hz,egil:eg});if(!['dus','kalk','kacin'].includes(d)&&!ke)this.bak(k.yuz?null:k.bak,dt,t,.015,1.6);const tu=!!ke||duser||by;const K=this.K,I=this.ileri,D=this.dis.position,h=V[11];
  this.isik+=((yanik?1:0)-this.isik)*Math.min(1,dt*6);
  const yk=ic(yanik?1.17:1.02,1.62,this.kal),il=ic(.24,.30,this.kal);
  if(ke)kenarEl(this,k);const yv=yay?yay(this,k,dt):0;this.yy=yv;if(!tu&&yv<.5)for(const[b,z]of[['Right',.085],['Left',-.085]]){h.copy(I).multiplyScalar(il).add(D);h.y+=yk-.08;h.addScaledVector(this.eksen,b==='Right'?-.085:.085);ik(K[b+'Arm'],K[b+'ForeArm'],K[b+'Hand'],h,k.d==='yer'||y?1:.75,v3(0,-1,0))}
  this.tablet.visible=!tu&&yv<.5;K.RightHand.getWorldPosition(this.tablet.position);K.LeftHand.getWorldPosition(h);this.tablet.position.add(h).multiplyScalar(.5).addScaledVector(I,.05);this.tablet.position.y+=.09;
  this.tablet.quaternion.copy(this.kok.quaternion);this.tablet.rotateX(ic(-.45,.12,this.kal));this.tablet.children[0].material.userData.u.uParla.value=this.isik*.85;
  this.dis.updateMatrixWorld(true);this.ortu.adim(Math.min(dt,.033),t,I,1.0+this.hv*.14,yer,K,k.d==='hava'||d==='dus'||d==='kalk')}
}
