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
   const d=new THREE.Mesh(new THREE.CircleGeometry(.85,28).rotateX(-Math.PI/2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{a:{value:0}},vertexShader:'varying vec2 q;void main(){q=position.xz/.85;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform float a;void main(){float r=length(q);float ic=smoothstep(a+.05,a-.22,r)*(.38+.30*a),ha=exp(-pow((r-.90)/.055,2.)),on=exp(-pow((r-a)/.07,2.))*.55*step(.02,a);float L=(ic+ha+on)*smoothstep(1.,.97,r);if(L<.01)discard;vec3 c=mix(vec3(.72,.03,.05),vec3(1.,.46,.22),smoothstep(.5,1.3,L));gl_FragColor=vec4(c,min(.92,L));}'}));d.visible=false;d.renderOrder=3;sahne.add(d);return{q,d}});this.mal.goz.userData.u.uPr.value.set(1,.55,.14);this.sifirla()}
 sifirla(){this.dagil=null;for(const g of this.gozler)g.visible=true;for(const m of this.par){m.userData.ev.add(m);m.position.set(0,0,0);m.quaternion.identity();m.scale.copy(m.userData.ol)}this.aci=-Math.PI/2+.42;this.p={H:1.42,eg:.62,ka:.5,bur:0,yat:0,vH:0,veg:0,vka:0,vbur:0,vyat:0,L:v3(),R:v3(),vL:v3(),vR:v3(),ad:0};this.ilk=true;this.od='';this.oc=undefined;this.sar=0;this.vaci=0;this.kz=0;this.is=0;this.mu=0;this.dis.visible=true}
 /* Hareket (1.1.2027): duruşlar arası geçiş yaylıdır, sabit hızla kaymaz. Ağır taş yavaş kalkar, hedefi biraz aşar, oturur.
    Vuruştan önce gövde geriye kurulur, öteki kol denge tutar; vuruşta gövde öne döner, çarpınca beden çöker ve sarsılır;
    saplanan kol asılarak çekilir; yürürken ağırlık ayaktan ayağa geçer, kollar sallanır; baş Aragon'u izler ve dönüşte bedenden önce döner;
    darbe yiyince irkilir. Vuruşların anı ve yeri (kurallar) değişmedi: vuran yumruk eskisi gibi tam zamanında iner. */
 yay(k,h,w,z,dt){const p=this.p,v='v'+k;p[v]+=(w*w*(h-p[k])-2*z*w*p[v])*dt;p[k]+=p[v]*dt}
 guncelle(e,dt,t,a){this.dis.visible=true;if(e.d==='olu'){this.yikil(e,dt);return}
  const n=dt>.024?2:1;for(let i=0;i<n;i++)this.adimla(e,dt/n,t-dt+dt*(i+1)/n,a);this.kayalar(e,t)}
 adimla(e,dt,t,a){const K=this.K,p=this.p,d=e.d,s=e.st;
  const yk=e.yon<0?'L':'R',uz=yk==='L'?'R':'L',Y=ODA.y,yo=e.yon,sg0=yk==='L'?-1:1;let H=2.42,eg=.10,ka=.05,bur=0,yat=0,w=5,z=.85,hzY=0,wE=7,zE=.75;const T={L:v3(),R:v3()};
  {const n=Math.floor(p.ad*2.3);if(n!==this.adN){if(this.adN!==undefined&&Math.abs(e.vx)>.2&&this.ayakBas)this.ayakBas(e.x);this.adN=n}}
  const ad=p.ad*1.15,yu=sik(Math.abs(e.vx)/.4),fz=ad*6.2832,ax=a?a.x:e.x+yo*3,um=Math.abs(ax-e.x);
  // duran eller: soluk alır, yürürken bacağın tersine sallanır
  for(const k of['L','R']){const sl=(k==='L'?1:-1)*Math.sin(fz)*.42*yu;T[k].set(e.x+yo*((k===yk?.95:.75)+sl),Y+1.42+.06*Math.sin(t*1.1+(k==='L'?0:2.3))+.10*yu*Math.abs(sl),this.z+(k===yk?1.25:-1.0))}
  const y=T[yk],o=T[uz];
  if(d==='bekle'){H=1.42;eg=.62;ka=.55;y.set(e.x+yo*1.3,Y+.55,this.z+.95);o.set(e.x+yo*1.2,Y+.55,this.z-.8)}
  else if(d==='uyan'){const u=yum((s-.7)/1.8),g=Math.sin(Math.PI*sik((s-1.7)/1.0));H=ic(1.42,2.42,u)+.10*g;eg=ic(.62,-.16*g,u);ka=ic(.55,-.28*g,yum((s-.15)/1.1));bur=.22*Math.sin(Math.PI*sik((s-.5)/1.6));if(u<.55){y.set(e.x+yo*1.3,Y+.55,this.z+.95);o.set(e.x+yo*1.2,Y+.55,this.z-.8)}w=4.5;z=1;wE=5;zE=1;if(s<.7)p.vyat+=Math.sin(t*53)*dt*5}
  else if(d==='yer'){H+=.035*Math.sin(t*1.1)-.09*yu*Math.abs(Math.sin(fz));eg+=.02*Math.sin(t*1.1+.6)+.06*yu;ka=sik(.28-um*.055,-.06,.24);bur=.05*Math.sin(t*.7)-.16*yu*Math.sin(fz);yat=.025*Math.sin(t*.55)+.07*yu*Math.sin(fz)}
  else if(d==='hazir'){const g=yum(s/.75),tit=s>.55?Math.sin(t*41)*.012:0;H=2.42+.12*g;eg=-.10-.22*g+tit;ka=.12+.12*g;bur=-.25-.30*g;yat=-.06*g*sg0;y.set(e.x-yo*(.1+.35*g),Y+3.6+1.6*g,this.z+1.1);o.set(e.x+yo*1.35,Y+1.55+.35*g,this.z-.75);w=6.5;z=.9;wE=8;zE=.85}
  else if(d==='vur'){H=1.62;eg=.86;ka=.3;bur=.55;y.set(e.hx,Y+.52,.1);o.set(e.x-yo*1.0,Y+2.3,this.z-1.35);w=20;z=.7;hzY=30;wE=13;zE=.7}
  else if(d==='sapli'){H=1.60;eg=.84;ka=.3+.05*Math.sin(t*3);bur=.28+.03*Math.sin(t*1.9);y.set(e.hx,Y+.50,.1);o.set(e.x-yo*.55,Y+1.75+.05*Math.sin(t*1.7),this.z-1.25);if(e.isikli){y.x+=.03*Math.sin(t*47);y.y+=.02*Math.sin(t*39)}w=13;z=.42;hzY=26;wE=6;zE=.6}
  else if(d==='cek'){if(s<.26){const g=s/.26;H=1.78+.1*g;eg=.60-.2*g;ka=.1;bur=.1;yat=.05*sg0;y.set(e.hx+.03*Math.sin(t*61),Y+.52+.12*g,.1);o.set(e.x-yo*.9,Y+1.5,this.z-1.2);w=11;z=.8;hzY=26}else{eg=-.04;w=6.5;z=.5;wE=7.5;zE=.5}}
  else if(d==='shazir'){const g=yum(s/.7);H=2.05-.1*g;eg=.30;ka=.1+.1*g;bur=-.22-.38*g;yat=-.05*g*sg0;y.set(e.x-yo*(1.2+.7*g),Y+1.15+.35*g,this.z+1.35);o.set(e.x+yo*1.3,Y+1.2,this.z-.8);w=6;z=.9;wE=8;zE=.85}
  else if(d==='supur'){const g=sik(s/.55);H=1.60;eg=.74;ka=.2;bur=-.45+1.05*g;yat=.08*sg0;y.set(e.hx,Y+.55,.15);o.set(e.x-yo*(.4+.9*g),Y+1.5+.6*g,this.z-1.25);w=16;z=.75;hzY=30;wE=11;zE=.7}
  else if(d==='khazir2'){const g=yum(s/.7),tit=s>.5?Math.sin(t*43)*.012:0;H=2.42+.14*g;eg=-.08-.16*g+tit;ka=-.1-.14*g;y.set(e.x+yo*.2,Y+3.4+1.6*g,this.z+1.2);o.set(e.x+yo*.1,Y+3.4+1.6*g,this.z-1.1);w=6.5;z=.85;wE=8;zE=.85}
  else if(d==='tepin'){if(s<.9){H=1.72;eg=.74;ka=.14;y.set(e.x+yo*1.7,Y+.5,this.z+1.0);o.set(e.x+yo*1.6,Y+.5,this.z-.9);w=18;z=.45;hzY=24}else{w=5.5;z=.75;wE=6;zE=.7}}
  else if(d==='diz'){H=1.16+.025*Math.sin(t*1.7);eg=.60+.04*Math.sin(t*1.7+.5);ka=.46+.05*Math.sin(t*1.7+1.1);yat=.045*Math.sin(t*.85);y.set(e.x+yo*.7,Y+.5,this.z+1.55);o.set(e.x+yo*1.0,Y+.5,this.z-1.2);w=7;z=.5;wE=9;zE=.8}
  else if(d==='kalk'){const u=sik(s/1.35);H=ic(1.3,2.5,yum(u*1.5));eg=-.22*Math.sin(Math.PI*u);ka=-.35*Math.sin(Math.PI*u);y.set(e.x-yo*.2,Y+ic(1,3.6,Math.sin(Math.PI*u)),this.z+1.9);o.set(e.x-yo*.2,Y+ic(1,3.6,Math.sin(Math.PI*u)),this.z-1.6);w=9;z=.8;wE=9;zE=.8}
  // duruş değişince: çarpma, çökme, irkilme
  if(this.od!==d&&!this.ilk){if(d==='sapli'){p.vH-=1.7;p.vka+=3.2;this.sar=1}else if(d==='tepin'){p.vH-=2.2;p.vka+=3.6;this.sar=1.3}else if(d==='diz'){p.vH-=1.6;p.vka+=2.4;p.vyat+=.9*sg0;this.sar=.8}else if(d==='supur')p.vyat+=.7*sg0;else if(d==='cek'&&this.od==='supur')p.vbur-=2.2}
  if(!this.ilk&&this.oc!==undefined&&d!=='bekle'&&(e.can<this.oc-.01||d==='sapli'&&e.kol<this.ok-.01)){p.veg-=1.5;p.vka-=2.6;p.vbur+=(Math.random()-.5)*2.4;p.vyat+=(Math.random()-.5)*1.3;this.sar=Math.max(this.sar||0,.55)}
  this.od=d;this.oc=e.can;this.ok=e.kol;this.sar=(this.sar||0)*Math.exp(-5.5*dt);
  if(this.ilk){Object.assign(p,{H,eg,ka,bur,yat,vH:0,veg:0,vka:0,vbur:0,vyat:0});for(const k of['L','R']){p[k].copy(T[k]);p['v'+k].set(0,0,0)}}
  else{this.yay('H',H,w,z,dt);this.yay('eg',eg,w,z,dt);this.yay('ka',ka,w*1.25,z*.8,dt);this.yay('bur',bur,w,z,dt);this.yay('yat',yat,w*.8,z,dt);
   for(const k of['L','R']){const P=p[k],V=p['v'+k];if(hzY&&k===yk){P.lerp(T[k],Math.min(1,dt*hzY));V.set(0,0,0)}else{V.x+=(wE*wE*(T[k].x-P.x)-2*zE*wE*V.x)*dt;V.y+=(wE*wE*(T[k].y-P.y)-2*zE*wE*V.y)*dt;V.z+=(wE*wE*(T[k].z-P.z)-2*zE*wE*V.z)*dt;P.addScaledVector(V,dt)}}}
  // dönüş: baş önce döner, beden ağır ağır ardından gelir
  const ha=yo>0?Math.PI/2-.42:-Math.PI/2+.42;if(this.ilk){this.aci=ha;this.vaci=0}else{this.vaci=(this.vaci||0)+(4.6*4.6*(ha-this.aci)-2*4.6*this.vaci)*dt;this.aci+=this.vaci*dt}this.ilk=false;
  this.kok.rotation.y=this.aci;this.dis.position.set(e.x,Y,this.z);p.ad+=e.vx*yo*dt;
  const sr=this.sar,on=sik((ha-this.aci)*.55,-.75,.75);
  K.kalca.position.y=p.H;K.kalca.position.z=-p.eg*.45+(this.ile||0);K.kalca.rotation.set(p.eg*.25,-p.bur*.3*sg0,p.yat*.6);K.govde.rotation.set(p.eg*.75,p.bur*sg0,p.yat*.7+sr*.025*Math.sin(t*57));
  K.kafa.rotation.set(p.ka-p.eg*.8+sr*.05*Math.sin(t*49),-yo*.42+on-p.bur*.6*sg0,-p.yat*.9+sr*.04*Math.sin(t*63));this.dis.updateMatrixWorld(true);
  {const uz2=['vur','sapli','supur'].includes(d)||d==='cek'&&s<.26,q=K['ustkol'+yk].getWorldPosition(A).distanceTo(p[yk])-1.74;this.ile=uz2?sik((this.ile||0)+q*Math.min(1,dt*26),0,2.0):(this.ile||0)*Math.exp(-5*dt)}
  this.kok.getWorldQuaternion(Q1);
  for(const[n,sg]of[['L',1],['R',-1]]){
   // kol
   K['ustkol'+n].quaternion.identity();K['onkol'+n].rotation.set(-.35,0,0);K['yumruk'+n].quaternion.identity();K['ustkol'+n].updateMatrixWorld(true);A.set(-yo*.75,.25,sg*yo*-.8);ik(K['ustkol'+n],K['onkol'+n],K['yumruk'+n],p[n],1,A.clone());
   // yumruk aşağı bakar
   const as=['sapli','vur','diz','tepin','bekle'].includes(d)||d==='cek'&&s<.26;if(as){K['onkol'+n].getWorldQuaternion(Q2);K['yumruk'+n].quaternion.copy(Q2.invert().multiply(Q1))}
   // bacak: sırayla adım atar, basan ayak kaymaz
   const f=((ad+(sg>0?0:.5))%1+1)%1,st=.87,zz=f<.5?st*(.25-f)*1:st*(-.25+(f-.5)),yy=f<.5?0:.34*Math.sin((f-.5)*6.2832);
   K['but'+n].quaternion.identity();K['baldir'+n].rotation.set(.35,0,0);K['but'+n].updateMatrixWorld(true);const ge=sik((2.42-p.H)/1.3);B.set(sg*(.44+.18*ge),.26+yy*yu,zz*yu+(sg>0?1:-1)*(.12+.42*ge)*(yk==='L'?1:-1)+(ge>.6&&(sg>0)!==(yk==='L')?-.35:0)).applyMatrix4(this.kok.matrixWorld);A.set(0,0,1).applyQuaternion(Q1);ik(K['but'+n],K['baldir'+n],K['ayak'+n],B,1,A.clone());K['baldir'+n].getWorldQuaternion(Q2);K['ayak'+n].quaternion.copy(Q2.invert().multiply(Q1))}
  const teh=['hazir','shazir','khazir2'].includes(d)?.45+.35*Math.sin(t*22):d==='vur'||d==='supur'?.7:0;this.kz+=(teh-this.kz)*Math.min(1,dt*14);this.is+=((e.isikli?.42+.14*Math.sin(t*11):0)-this.is)*Math.min(1,dt*9);this.mu+=((d==='diz'?.45+.3*Math.sin(t*9):0)-this.mu)*Math.min(1,dt*7);
  for(const n of['L','R']){const u=this.mal[n==='L'?'yaz':'yaz2'].userData.u,b=n===yk||d==='khazir2';u.uBordo.value=b?this.kz*.75:0;u.uParla.value=n===yk?this.is:0}this.mal.muh.userData.u.uParla.value=this.mu;this.mal.muh.userData.u.uBordo.value=d==='diz'?1:.35;this.mal.goz.userData.u.uParla.value=d==='bekle'?0:.35+this.kz*.4;this.mal.goz.userData.u.uBordo.value=d==='bekle'?0:1}
 kayalar(e,t){this.taslar.forEach(({q,d},i)=>{const r=e.kaya[i];q.visible=!!r&&r.t>r.b;d.visible=!!r;if(!r)return;d.position.set(r.x,ODA.y+.03,.1);d.material.uniforms.a.value=sik(r.t/(r.b+.4));q.position.set(r.x,ODA.y+r.y+.25,.1);q.rotation.set(r.t*3,i,r.t*2)})}
 yikil(e,dt){if(!this.dagil){for(const g of this.gozler)g.visible=false;this.dis.updateMatrixWorld(true);this.dagil=this.par.map(m=>{const c=m.position.clone();this.dis.parent.attach(m);const b=new THREE.Box3().setFromObject(m),o=b.getCenter(v3()),r=Math.min(b.max.x-b.min.x,b.max.y-b.min.y)*.42;return{m,of:m.position.clone().sub(o),o,r,g:.1+Math.max(0,o.y-.6)*.16+Math.random()*.25,v:v3((Math.random()-.5)*2.4,Math.random()*1.2,.4+Math.random()*1.4),w:v3((Math.random()-.5)*3,(Math.random()-.5)*2,(Math.random()-.5)*3),dur:0,q0:m.quaternion.clone(),q:new THREE.Quaternion()}});this.kayalar(e,0)}
  for(const p of this.dagil){if(p.g>0){p.g-=dt;p.m.position.x+=Math.sin(e.st*60+p.r*9)*.004;continue}if(p.dur<1){p.v.y-=13*dt;p.o.addScaledVector(p.v,dt);const h=ODA.y+p.r;if(p.o.y<h){p.o.y=h;if(p.v.y<-2.2&&!p.ses){p.ses=1;this.dustu&&this.dustu(p.o.x)}p.v.y*=-.22;p.v.x*=.6;p.v.z*=.55;p.w.multiplyScalar(.45);if(Math.abs(p.v.y)<.35)p.dur+=dt*3}const a=p.w.length()*dt;if(a>1e-5)p.q.premultiply(Q1.setFromAxisAngle(A.copy(p.w).normalize(),a))}
   p.m.quaternion.copy(p.q).multiply(p.q0);p.m.position.copy(p.of).applyQuaternion(p.q).add(p.o)}}
}
