// Göl canavarının bedeni: yontulmuş baş ve boyun, eğri boyunca dizilen kemikler, sudan çıkan sırt
import * as THREE from 'three';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import {gravur} from './gravur.js';import {M} from './sahne.js';import {egri,egriNokta} from './canavarkural.js';
const v3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),sik=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const T=v3(),Vn=v3(),Xx=v3(),MT=new THREE.Matrix4(),Q=new THREE.Quaternion(),Q2=new THREE.Quaternion(),ZX=v3(1,0,0),YX=v3(0,1,0);
/* pul, karın plakası ve yüz çizgileri gövdenin kendi yerine göre çizilir */
const DERI=`{float an=atan(vBag.x,-vBag.z),y=vBag.y;float bas=smoothstep(8.05,8.35,y);float R=mix(mix(.80,.30,smoothstep(0.,7.5,y)),.30,bas);
 float b=mix(mix(.17,.085,smoothstep(0.,7.5,y)),.060,bas);vec2 q=vec2(an*R/b,y/b);float k=floor(q.y);vec2 f=vec2(fract(q.x+.5*mod(k,2.))-.5,fract(q.y));float d=length(vec2(f.x*1.05,f.y-.60));
 float s=smoothstep(.46,.60,d)*step(f.y,.60)+smoothstep(.40,.50,abs(f.x))*step(.60,f.y);float kar=smoothstep(2.05,2.35,abs(an));s*=(1.-kar)*mix(1.,.75,bas)*step(y,9.55);
 diffuseColor.rgb*=mix(1.,.46,clamp(s,0.,1.)*.85);diffuseColor.rgb*=mix(1.10-.34*f.y*(1.-kar),1.,kar);
 float pl=abs(fract(y/mix(.26,.15,smoothstep(0.,7.5,y)))-.5)*2.;diffuseColor.rgb*=mix(1.,1.32-.75*smoothstep(.72,.95,pl),kar*(1.-bas));
 diffuseColor.rgb*=1.-.40*smoothstep(1.0,.25,abs(an))*(1.-bas*.6);
 vec2 e=vec2(y-8.70,vBag.z+.108);float r=length(e*vec2(.92,1.12));float hl=abs(fract((r-.10)/.030)-.5)*2.;diffuseColor.rgb*=1.-.62*smoothstep(.45,.85,hl)*smoothstep(.215,.185,r)*step(.105,r)*step(.10,abs(vBag.x));}`;
const GOZ=`{vec2 e=vec2(vBag.y-8.70,vBag.z+.108);float r=length(e);float h=abs(fract(r/.021)-.5)*2.;float p=smoothstep(.036,.030,length(e*vec2(1.6,.75)));vec3 c=vec3(1.30,1.22,1.05)*(1.-.55*smoothstep(.55,.9,h)*step(.04,r));diffuseColor.rgb=mix(c,vec3(.05,.02,.02),p);}`;
const REN=new THREE.Color(),N=17,BX=Array.from({length:N},(_,i)=>-.2+i*8.3/(N-1)),NS=56;
export class Canavar{
 constructor(sahne){this.dis=new THREE.Group();sahne.add(this.dis);this.m=clone(M.canavar.scene);this.dis.add(this.m);this.K={};this.mal={};
  this.m.traverse(o=>{if(o.isBone||/^(b\d+|kafa|cene|yuz[LR]|iskelet)$/.test(o.name))this.K[o.name]=o;if(o.isMesh){const n=o.material.name;o.material=this.mal[n]=gravur({karakter:true,koyu:1.05,...({govde:{ton:[.54,1.08,.94],renk:0xa8967a,ek:DERI},cene:{ton:[.78,1.08,.80],renk:0xb5a386,ek:'{float b=.062;vec2 q=vec2((vBag.x+vBag.z*.6)/b,vBag.y/b);float k=floor(q.y);vec2 f=vec2(fract(q.x+.5*mod(k,2.))-.5,fract(q.y));diffuseColor.rgb*=1.-.40*smoothstep(.44,.58,length(vec2(f.x,f.y-.6)))*step(f.y,.6);}'},goz:{renk:0xffffff,ek:GOZ,koyu:1.5},dil:{renk:0xb07070,bordo:.9}}[n]||{renk:0xfff6e2,koyu:1.5})});o.castShadow=n==='govde';o.receiveShadow=true;o.frustumCulled=false}});
  this.sirt=new THREE.Group();M.c_sirt.scene.traverse(o=>{if(o.isMesh){const q=new THREE.Mesh(o.geometry,this.mal.sirt=gravur({karakter:true,koyu:1.05,ton:[.46,1.02,.94],renk:0xa8967a,ek:`{float b=.17;vec2 q=vec2((vBag.x*.7+vBag.y)/b,vBag.z/b);float k=floor(q.y);vec2 f=vec2(fract(q.x+.5*mod(k,2.))-.5,fract(q.y));diffuseColor.rgb*=1.-.45*smoothstep(.44,.58,length(vec2(f.x,f.y-.6)))*step(f.y,.6);}`}));q.castShadow=q.receiveShadow=true;q.frustumCulled=false;this.sirt.add(q)}});this.dis.add(this.sirt);
  this.H=[0,1,2,3].map(()=>[0,0,0]);this.P=[0,1,2,3].map(()=>[0,0,0]);this.S=Array.from({length:NS+1},()=>v3());this.sifirla()}
 sifirla(){this.ilk=true;this.ag=.1;this.fl=0;this.yo=-1;this.kz=0;this.bz=0;this.ro=0;this.dal=0;this.pr=0;this.pd=''}
 basYeri(o){return o.setFromMatrixPosition(this.K.kafa.matrixWorld)}
 guncelle(e,dt,t,gol){const d=e.d,s=e.st,K=this.K;this.dis.visible=true;const don=d==='buz'||d==='sonvur';if(don){this.t0??=t;t=this.t0}else this.t0=undefined;
  let ag=.10+.05*Math.sin(t*2),fl=.05+.06*Math.sin(t*1.7),ro=0,h=9,pr=0;
  if(d==='uyan'){ag=s>1.8&&s<3.3?.95:.12;fl=s>1.8?.9:0}else if(d==='hazir'){ag=.45+.12*Math.sin(t*30)*sik(s);fl=.75}else if(d==='vur'){ag=.8;h=22}else if(d==='sapli'){ag=.22;fl=.5+.2*Math.sin(t*23)}else if(d==='sende'){ag=.7;fl=-.1;ro=.35*Math.sin(s*9)}
  else if(d==='yat'){ag=.30+.06*Math.sin(t*3.4);fl=-.25;ro=.42;h=6}else if(d==='kalk'){ag=s>.3&&s<1.6?.95:.2;fl=.9}else if(d==='thazir'||d==='tara'){ag=.62;fl=.5}else if(d==='dalis'){ag=.25;fl=-.3}else if(d==='firla'||d==='asili'){ag=d==='firla'?.95:.55;fl=.8}else if(d==='dhazir'){ag=.15;fl=.3}
  else if(d==='kap'){ag=s<.86?1.05:.42;fl=1;h=16}else if(d==='tut'){ag=.40;fl=.7;ro=.22*Math.sin(t*4.1)}else if(don){ag=.52;fl=.5;h=0}else if(d==='olu'){ag=s<2.3?.9:.3;fl=s<2.3?.9:-.3;ro=.5*Math.sin(s*6)*Math.exp(-s*.5)}
  if(d==='yara')pr=.3;const k9=Math.min(1,dt*h);this.ag+=(ag-this.ag)*k9;this.fl+=(fl-this.fl)*k9;this.ro+=(ro-this.ro)*k9;this.yo+=(e.yon-this.yo)*Math.min(1,dt*4);
  // eğri: baş kesin yerinde, boyun yumuşak izler
  const H=egri(e,this.H),P=this.P,snap=this.ilk||(d==='firla'&&this.pd!=='firla');const hz=d==='vur'||d==='kap'?18:d==='firla'?40:d==='tara'?14:7;for(let i=0;i<4;i++)for(let j=0;j<3;j++)P[i][j]=i===3||snap?H[i][j]:P[i][j]+(H[i][j]-P[i][j])*Math.min(1,dt*hz);this.ilk=false;this.pd=d;
  const S=this.S;for(let i=0;i<=NS;i++){const p=egriNokta(P,1-i/NS);S[i].set(p[0],p[1],p[2]);if(!don&&d!=='yat'){const w=Math.sin(i/NS*3.14)*.13;S[i].x+=w*Math.sin(t*1.4-i*.11);S[i].z+=w*Math.cos(t*1.1-i*.09)}}
  // kemikleri baştan geriye doğru uzunluğuna diz
  let j=0,top=0,sg=S[0].distanceTo(S[1]);const son=v3().copy(S[NS]).sub(S[NS-1]).normalize();son.y-=1.2;son.normalize();const yo=sik(this.yo,-1,1),zo=Math.sqrt(Math.max(0,1-yo*yo));
  for(let i=N-1;i>=0;i--){const uz=8.2-BX[i];while(j<NS-1&&top+sg<uz){top+=sg;j++;sg=S[j].distanceTo(S[j+1])}const b=K['b'+i],u=(uz-top)/Math.max(sg,1e-4);
   if(u<=1||j<NS-1){b.position.lerpVectors(S[j],S[j+1],Math.min(u,1));const a=Math.max(0,j-1),c=Math.min(NS,j+2);T.copy(S[a]).sub(S[c]).normalize()}else{b.position.copy(S[NS]).addScaledVector(son,uz-top-sg);T.copy(son).negate()}
   this.yon(b.quaternion,T,yo,zo)}
  const p=e.egim??.2;T.set(yo*Math.cos(p),-Math.sin(p),zo*.6+.10).normalize();const kf=K.kafa;kf.position.set(P[3][0],P[3][1],P[3][2]);this.yon(kf.quaternion,T,yo,zo);if(this.ro)kf.quaternion.multiply(Q.setFromAxisAngle(YX,this.ro));
  for(const[i,g]of[[N-1,.62],[N-2,.30],[N-3,.10]])K['b'+i].quaternion.slerp(kf.quaternion,g);
  K.cene.quaternion.setFromAxisAngle(ZX,this.ag*.62);K.yuzL.quaternion.setFromAxisAngle(YX,0).multiply(Q.setFromAxisAngle(v3(0,0,1),-this.fl*.75));K.yuzR.quaternion.setFromAxisAngle(v3(0,0,1),this.fl*.75);
  // sırt: suda sallanan tümsek
  const altta=['dalis','alti','firla','asili','bekle'].includes(d)||d==='uyan'&&s<.6||d==='olu'&&s>2.4;this.dal+=((altta?1:0)-this.dal)*Math.min(1,dt*2.2);const bx=e.x-e.yon*2.5,sy=gol?gol.yuz(bx,-7.5):-1.1;
  this.sirt.position.set(bx,sy-.05+.10*Math.sin(t*1.2)-3.2*this.dal,-7.4);this.sirt.rotation.set(.05*Math.sin(t*.9),(yo>=0?1:-1)*(Math.PI/2-.35)+.05*Math.sin(t*.6),.05*Math.sin(t*1.1));this.sirt.visible=this.dal<.95;
  // renkler: hazırlıkta kızıl göz, vurulunca parlama, buz
  const kz=d==='hazir'||d==='sapli'&&!e.isikli||d==='asili'?.65+.35*Math.sin(t*18):['thazir','dhazir','tut','kap'].includes(d)?.5:.12;this.kz+=(kz-this.kz)*Math.min(1,dt*12);this.bz+=((don?1:0)-this.bz)*Math.min(1,(don?.016:dt)*(don?7:6));this.pr=Math.max(0,this.pr-dt*4);
  const u=this.mal;u.goz.userData.u.uBordo.value=e.isikli&&d!=='buz'?0:this.kz;u.goz.userData.u.uParla.value=e.isikli&&d==='yat'?.75:this.kz*.35;
  for(const n of['govde','cene','sirt','disust','disalt','dil'])u[n].userData.u.uParla.value=Math.min(.8,this.pr*.4+this.bz*.10+(d==='olu'&&s<.5?(.5-s)*1.2:0));for(const n of['govde','cene','sirt'])this.renk(u[n],this.bz);u.govde.userData.u.uBordo.value=u.cene.userData.u.uBordo.value=d==='hazir'?this.kz*.18:0}
 renk(m,b){m.userData.r0||=m.color.clone();m.color.copy(m.userData.r0).multiplyScalar(1+b*1.25);const g=(m.color.r+m.color.g+m.color.b)/3;m.color.lerp(REN.setScalar(g*1.04),b*.6)}
 vuruldu(){this.pr=1}
 yon(q,T,yo,zo){Vn.set(T.y*yo,-T.x*yo,zo+.12);Vn.addScaledVector(T,-Vn.dot(T));if(Vn.lengthSq()<1e-5)Vn.set(0,0,1);Vn.normalize();Xx.crossVectors(T,Vn).normalize();MT.makeBasis(Xx,T,Vn);q.setFromRotationMatrix(MT)}
}
