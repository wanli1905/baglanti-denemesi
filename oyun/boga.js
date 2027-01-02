// Teişeba'nın taş boğası: yontulmuş ayrı taşlar, yaylı duruşlar, bacak hesabı, yıkılış. Ayrıca düzlüğün kendisi ve son sahnenin kar duvarları.
import * as THREE from 'three';
import {gravur} from './gravur.js';import {M} from './sahne.js';import {ik} from './beden.js';import {BOGA} from './kural.js';
const v3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,ic=(a,b,t)=>a+(b-a)*t,yum=u=>{u=sik(u);return u*u*(3-2*u)};
const A=v3(),B=v3(),Q1=new THREE.Quaternion(),S=.92,Y=BOGA.y;
// bacak: [üst parça, alt parça, yan, omuz yeri (y, z), üst boy, alt boy, diz yönü]
const BAC=[['L','on',1],['R','on',-1],['L','ar',1],['R','ar',-1]],OM={on:[-.35,.78,.80,.80,1,.43],ar:[-.30,-1.0,.85,.95,-1,.40]};
const PZ=['H','pit','rol','boy','kaf','yan','kuy','ile'];
export class Boga{
 constructor(sahne,z=-.95){this.z=z;this.dis=new THREE.Group();this.kok=new THREE.Group();this.kok.scale.setScalar(S);this.dis.add(this.kok);sahne.add(this.dis);this.par=[];this.K={};this.ayak=[];
  const g=(ad,ust,x,y,z)=>{const q=new THREE.Group();q.position.set(x,y,z);(this.K[ust]||this.kok).add(q);return this.K[ad]=q};
  const tas=(s={})=>{const m=gravur({renk:0xa9a296,koyu:1.12,ton:[.98,.97,.98],...s});m.vertexColors=true;return m};
  this.mal={tas:tas(),boyun:tas(),bas:tas({renk:0xb9b0a0,koyu:1.22,karakter:true,ton:[1.04,.96,.88]}),goz:gravur({renk:0xffffff,bordo:.9})};
  const p=(ad,grup,mal='tas',ayna=1)=>{M[ad].scene.traverse(o=>{if(o.isMesh){const m=new THREE.Mesh(o.geometry,this.mal[mal]);m.scale.x=ayna;m.castShadow=m.receiveShadow=true;m.frustumCulled=false;grup.add(m);this.par.push(m)}})};
  p('bo_govde',g('govde','',0,1.72,0));p('bo_boyun',g('boyun','govde',0,.25,1.05),'boyun');p('bo_kafa',g('kafa','boyun',0,.34,.88),'bas');p('bo_kuyruk',g('kuyruk','govde',0,.35,-1.55));
  for(const[n,t,a]of BAC){const[oy,oz,l1,l2,,ox]=OM[t],ad=t+n;p('bo_'+t+'ust',g(ad,'govde',a*ox,oy,oz),'tas',a);p('bo_'+t+'alt',g(ad+'2',ad,0,-l1,0),'tas',a);g(ad+'3',ad+'2',0,-l2,0)}
  this.gozler=[1,-1].map(a=>{const o=new THREE.Mesh(new THREE.SphereGeometry(.062,14,10),this.mal.goz);o.position.set(a*.335,.13,.52);this.K.kafa.add(o);return o});this.mal.goz.userData.u.uPr.value.set(1,.55,.14);
  this.par.forEach(m=>{m.userData.ev=m.parent;m.userData.ol=m.scale.clone()});
  // üstüne yığılan kar: uyanınca dökülür
  const km=karMal();this.yig=[[-.2,.0,-.9,.1,1.25,2.5,1.5],[1.5,.0,-.5,.5,.8,1.9,1.0],[-2.0,0,-.7,2.6,.9,2.1,1.1]].map(([x,y,z,a,sx,sy,sz])=>{const q=new THREE.Group();M.karyigin.scene.traverse(o=>{if(o.isMesh){const m=new THREE.Mesh(o.geometry,km);m.castShadow=m.receiveShadow=true;q.add(m)}});q.position.set(x,y,z);q.rotation.y=a;q.userData={s:[sx,sy,sz],x};sahne.add(q);return q});
  this.sifirla()}
 sifirla(){this.dagil=null;for(const g of this.gozler)g.visible=true;for(const m of this.par){m.userData.ev.add(m);m.position.set(0,0,0);m.quaternion.identity();m.scale.copy(m.userData.ol)}
  this.p={};for(const k of PZ){this.p[k]=0;this.p['v'+k]=0}this.fz=0;this.ilk=true;this.od='';this.oc=undefined;this.ok=undefined;this.sar=0;this.vaci=0;this.aci=-Math.PI/2+.3;this.kz=0;this.is=0;this.mu=0;this.zz=this.z;this.av=0;this.ta=BAC.map(()=>v3());this.dis.visible=true}
 gizle(){this.dis.visible=false;for(const q of this.yig)q.visible=false;for(const m of this.par)if(m.parent!==m.userData.ev)m.visible=false}
 goster(){this.dis.visible=true;for(const m of this.par)m.visible=true}
 yay(k,h,w,z,dt){const p=this.p,v='v'+k;p[v]+=(w*w*(h-p[k])-2*z*w*p[v])*dt;p[k]+=p[v]*dt}
 guncelle(e,dt,t,a){this.goster();this.yigin(e);if(e.d==='olu'){this.yikil(e,dt);return}const n=dt>.02?3:2;for(let i=0;i<n;i++)this.adimla(e,dt/n,t-dt+dt*(i+1)/n,a)}
 yigin(e){const u=e.d==='bekle'?0:e.d==='uyan'?yum((e.st-.55)/1.3):1;this.yig.forEach((q,i)=>{const w=sik(u*1.25-i*.12);q.visible=w<1;if(!q.visible)return;const[sx,sy,sz]=q.userData.s;q.position.set((e.d==='bekle'?e.x:this.yx??e.x)+q.userData.x+(i-1)*-.5*w,Y-.12-.5*w,[-.9,-.5,-.7][i]+.5*w);q.scale.set(sx*(1+.5*w),sy*(1-.93*w)*(1+(e.d==='bekle'?.02*Math.sin(performance.now()*.0016):0)),sz*(1+.35*w))});if(e.d==='bekle')this.yx=e.x}
 adimla(e,dt,t,a){const K=this.K,p=this.p,d=e.d,s=e.st,yo=e.yon,ax=a?a.x:e.x+yo*4,um=Math.abs(ax-e.x),hv=Math.abs(e.vx),ileri=e.vx*yo>=-.05;
  let H=1.70,pit=0,rol=0,boy=.06,kaf=.10,yan=0,kuy=.0,ile=0,w=8,z=.8,ya=.30,zh=this.z;const T=BAC.map(()=>[0,0]);   // T: ayağın [ileri, yukarı] kayması
  const yur=hv>.25&&!['savur','tepin','sapli'].includes(d),g=sik((hv-3)/5);
  if(d==='bekle'){H=.42;boy=.34;kaf=.20;T[0]=T[1]=[.35,0];T[2]=T[3]=[.35,0]}
  else if(d==='uyan'){const u=yum((s-.6)/1.0),u2=yum((s-.95)/.9),r=sik((s-1.75)/.25)*sik((2.35-s)/.25),b=Math.sin(Math.PI*sik((s-2.05)/.85));H=ic(.42,1.72,u*.55+u2*.45);pit=.34*(u-u2);boy=ic(.34,-.05,u2)-.30*b;kaf=ic(.20,.05,u2)-.45*b;yan=r*.5*Math.sin(s*19);rol=r*.10*Math.sin(s*19+1);T[0]=T[1]=[.35*(1-u2),0];T[2]=T[3]=[.35*(1-u),0];if(s<.6)p.vrol+=Math.sin(t*57)*dt*7;w=9}
  else if(d==='yer'){H+=.022*Math.sin(t*1.5);boy+=.03*Math.sin(t*1.5+.5)+sik(.30-um*.03,0,.2);kaf+=.03*Math.sin(t*1.1);yan=.06*Math.sin(t*.8);kuy=.25*Math.sin(t*1.9)}
  else if(d==='hazir'){const u=yum(s/.5),f=(s/.46)%1,on=(s/.46|0)%2;H=1.58;pit=.12*u;boy=.56*u;kaf=.24*u+.03*Math.sin(t*37);kuy=.5*Math.sin(t*7);T[on]=f<.45?[.10+.42*yum(f/.45),.34*Math.sin(Math.PI*f/.45)]:[.52-.95*yum((f-.45)/.4),.04];zh=-.75;ya=.22}
  else if(d==='kos'){if(e.carpti){boy=-.35;kaf=-.35;pit=-.08;yan=.2}else{boy=.58;kaf=.26;pit=.05}H=1.56;zh=-.42;ya=.10;kuy=-.9;w=14}
  else if(d==='donus'){const u=sik(s/.34);H=1.42;pit=s<.34?.20:-.05;boy=s<.34?.1:.3;rol=.10*Math.sin(Math.PI*u);T[0]=T[1]=[.55*(1-sik((s-.34)/.25)),0];T[2]=[.5*(1-sik((s-.34)/.25)),0];T[3]=[.35,0];zh=-.5;w=11}
  else if(d==='sapli'){const c=Math.sin(t*9)*(Math.sin(t*1.7)>.1?1:.25);H=1.50;pit=.10;boy=.50;kaf=.34+.03*c;yan=.07*c;rol=.02*c;ile=.10+.05*c;T[0]=[.42,0];T[1]=[.18,0];T[2]=[-.28,0];T[3]=[-.05,0];zh=-.42;ya=.10;kuy=.6*Math.sin(t*8);w=15;z=.6}
  else if(d==='cek'){const u=sik(s/.45);H=1.50+.1*u;pit=-.12*u;boy=ic(.45,-.25,u);kaf=ic(.3,-.15,u);yan=s>.4?.3*Math.sin(s*24):0;w=10;z=.6}
  else if(d==='shazir'){const u=yum(s/.5);H=1.50;pit=.14*u;boy=.42*u;kaf=.20;yan=-.85*u*yo;rol=-.08*u*yo;T[1]=[.25,0];zh=-.6}
  else if(d==='savur'){const u=sik(s/.24);H=1.56;boy=ic(.40,-.15,u);kaf=ic(.2,-.35,u);yan=ic(-.6,.95,u)*yo*(s>.5?.4:1);rol=.10*yo*u;zh=-.45;T[0]=[.35,0];w=s<.35?20:8;z=.75}
  else if(d==='thazir'){const u=yum(s/.6);H=1.72+.30*u;pit=-.62*u;boy=-.10;kaf=.42*u;T[0]=[.35*u,1.25*u+.12*Math.sin(t*13)*u];T[1]=[.15*u,1.05*u+.12*Math.sin(t*13+2)*u];T[2]=[.28*u,0];T[3]=[.05*u,0];w=9}
  else if(d==='tepin'){H=1.48;pit=.16;boy=.30;kaf=.15;if(e.faz>1&&s>.22&&s<.55){const u=Math.sin(Math.PI*(s-.22)/.33);H+=.2*u;pit-=.5*u;T[0]=T[1]=[.2,.8*u]}w=s<.2?24:11;z=.55}
  else if(d==='diz'){H=1.08+.02*Math.sin(t*2);pit=.26;boy=.46+.04*Math.sin(t*2+.6);kaf=.28;yan=.10*Math.sin(t*1.1);rol=.05*Math.sin(t*.9);T[0]=[-.42,.02];T[1]=[-.30,.02];T[2]=[.12,0];T[3]=[.30,0];zh=-.5;w=9;z=.6;kuy=-.2}
  else if(d==='kalk'){const u=sik(s/1.1);H=ic(1.1,1.78,yum(u*1.4));pit=.2*(1-u)-.18*Math.sin(Math.PI*u);boy=.3-.65*Math.sin(Math.PI*u);kaf=-.3*Math.sin(Math.PI*u);yan=.3*Math.sin(s*22)*sik((s-.5)/.2)*sik((1.2-s)/.2);w=10}
  // dörtnala: gövde ileri geri yaylanır
  if(yur){this.fz=(this.fz+dt*(g>.1?ic(1.2,2.55,g):.95*sik(hv/1.6,.5,1.5))*(ileri?1:-1)+4)%4;const c=Math.sin(this.fz*6.2832);pit+=g*.11*c;H+=g*.07*Math.cos(this.fz*6.2832)+(1-g)*.02*Math.cos(this.fz*12.57);boy-=g*.08*c;const ba=Math.floor(this.fz*2);if(ba!==this.ba&&this.ba!==undefined&&this.ayakBas)this.ayakBas(e.x+yo*(ba%2?1:-1),g);this.ba=ba}
  if(this.od!==d&&!this.ilk){if(d==='sapli'){p.vH-=1.2;p.vpit+=2.2;p.vkaf+=2.6;this.sar=1.4}else if(d==='tepin'){p.vH-=2.4;p.vkaf+=2.2;this.sar=1.1}else if(d==='diz'){p.vH-=1.6;p.vpit+=1.3;this.sar=1}}
  if(!this.ilk&&this.oc!==undefined&&d!=='bekle'&&(e.can<this.oc-.01||d==='sapli'&&e.kol<this.ok-.01)){p.vkaf-=2.4;p.vyan+=(Math.random()-.5)*4;p.vrol+=(Math.random()-.5)*1.8;this.sar=Math.max(this.sar,.6)}
  this.od=d;this.oc=e.can;this.ok=e.kol;this.sar*=Math.exp(-5*dt);const he={H,pit,rol,boy,kaf,yan,kuy,ile};
  const ha=yo>0?Math.PI/2-ya:-Math.PI/2+ya;
  if(this.ilk){for(const k of PZ){p[k]=he[k];p['v'+k]=0}this.aci=ha;this.vaci=0;this.zz=zh;this.ilk=false}
  else{for(const k of PZ)this.yay(k,he[k],k==='yan'||k==='kaf'?w*1.2:w,z,dt);const wa=d==='donus'?9:6;this.vaci+=(wa*wa*(ha-this.aci)-1.7*wa*this.vaci)*dt;this.aci+=this.vaci*dt;this.zz+=(zh-this.zz)*Math.min(1,dt*6)}
  const sr=this.sar;this.kok.rotation.y=this.aci;this.dis.position.set(e.x,Y,this.zz);
  K.govde.position.set(0,p.H,p.ile);K.govde.rotation.set(p.pit,0,p.rol+sr*.02*Math.sin(t*59));
  const on=sik((ha-this.aci)*.5,-.6,.6);K.boyun.rotation.set(p.boy-p.pit*.6,p.yan*.5+on*.5,0);K.kafa.rotation.set(p.kaf-p.pit*.3+sr*.04*Math.sin(t*51),p.yan*.55+on*.5,p.yan*.15);
  K.kuyruk.rotation.set(.22+Math.max(0,-p.kuy)*.9+g*.3*yur,0,p.kuy*.5);this.dis.updateMatrixWorld(true);this.kok.getWorldQuaternion(Q1);
  const fz=this.fz%1,du=ic(.62,.34,g),ad=yur?sik(hv*du/ic(.95,2.55,g),0,1.15)/S:0;
  BAC.forEach(([n,tr,sg],i)=>{const[oy,oz,l1,l2,yn,ox]=OM[tr],ad2=tr+n;let zk=0,yk=0;
   if(yur){const ofs=ic([0,.5,.75,.25][i],[.12,0,.56,.44][i],g),q=(fz+ofs)%1;if(q<du)zk=ad*(.5-q/du);else{const r=(q-du)/(1-du);zk=ad*(-.5+r*r*(3-2*r));yk=Math.sin(Math.PI*r)*ic(.20,.46,g)}}
   const h=this.ta[i];h.x+=(T[i][0]+zk-h.x)*Math.min(1,dt*(yur?40:13));h.y+=(T[i][1]+yk-h.y)*Math.min(1,dt*(yur?40:16));
   const ust=K[ad2],alt=K[ad2+'2'];ust.quaternion.identity();alt.rotation.set(yn>0?.5:-.5,0,0);ust.updateMatrixWorld(true);
   B.set(sg*(ox+.03),h.y,oz+h.x+(tr==='ar'?-.06:.04)).applyMatrix4(this.kok.matrixWorld);A.set(0,0,yn).applyQuaternion(Q1);ik(ust,alt,K[ad2+'3'],B,1,A.clone())});
  const teh=['hazir','shazir','thazir'].includes(d)?.5+.35*Math.sin(t*22):d==='kos'&&!e.carpti||d==='savur'?.75:0;this.kz+=(teh-this.kz)*Math.min(1,dt*12);this.is+=((e.isikli?.42+.14*Math.sin(t*11):0)-this.is)*Math.min(1,dt*9);this.mu+=((d==='diz'?.40+.25*Math.sin(t*9):0)-this.mu)*Math.min(1,dt*7);
  const ba=this.mal.bas.userData.u,bo=this.mal.boyun.userData.u,go=this.mal.goz.userData.u;ba.uBordo.value=this.kz*.42;ba.uParla.value=this.is;bo.uParla.value=this.mu;go.uParla.value=d==='bekle'?0:.45+this.kz*.5;go.uBordo.value=d==='bekle'?0:1}
 /* boynuz ucu, dünya yerinde */
 uc(o){return this.K.kafa.localToWorld(o.set(0,.75,.95))}
 yikil(e,dt){if(!this.dagil){for(const g of this.gozler)g.visible=false;this.dis.updateMatrixWorld(true);this.dagil=this.par.map(m=>{this.dis.parent.attach(m);const b=new THREE.Box3().setFromObject(m),o=b.getCenter(v3()),r=Math.min(b.max.x-b.min.x,b.max.y-b.min.y)*.40;return{m,of:m.position.clone().sub(o),o,r,g:.15+Math.max(0,o.y-.5)*.18+Math.random()*.3,v:v3((Math.random()-.5)*2.4,Math.random()*1.0,.2+Math.random()*1.0),w:v3((Math.random()-.5)*2.4,(Math.random()-.5)*1.6,(Math.random()-.5)*2.4),dur:0,q0:m.quaternion.clone(),q:new THREE.Quaternion()}})}
  for(const p of this.dagil){if(p.g>0){p.g-=dt;p.m.position.x+=Math.sin(e.st*60+p.r*9)*.004;continue}if(p.dur<1){p.v.y-=13*dt;p.o.addScaledVector(p.v,dt);const h=Y+p.r;if(p.o.y<h){p.o.y=h;if(p.v.y<-2.0&&!p.ses){p.ses=1;this.dustu&&this.dustu(p.o.x)}p.v.y*=-.2;p.v.x*=.6;p.v.z*=.5;p.w.multiplyScalar(.45);if(Math.abs(p.v.y)<.35)p.dur+=dt*3}const a=p.w.length()*dt;if(a>1e-5)p.q.premultiply(Q1.setFromAxisAngle(A.copy(p.w).normalize(),a))}
   p.m.quaternion.copy(p.q).multiply(p.q0);p.m.position.copy(p.of).applyQuaternion(p.q).add(p.o)}}
}
/* kar: kâğıt beyazı, gölgesi mavi; çizgisi seyrek */
export function karMal(s={}){return gravur({renk:0xf4f6fa,koyu:1.25,ton:[.97,1.0,1.08],son:'{vec3 kr=mix(vec3(.50,.61,.79),vec3(1.,.992,.97),smoothstep(.16,.66,t));kr=mix(kr,kr*mix(uGk*1.18,uGs,smoothstep(.15,.55,t)),.45);kr+=vec3(1.,.74,.38)*(sicak*.22+min(ates,1.1)*.30);son=mix(kr,vec3(.30,.36,.50),m*.16);}',...s})}
/* ---- düzlük ---- iki uçta boynuzun saplandığı kayalar, arkada Teişeba'nın dikili taşları, sağda karın kapattığı geçit, uçurumun ötesinde karşı yaka */
export const KARSI={x:1181.0,y:.55,z:-9.4};
export class BogaYer{
 constructor(S0){this.L=[];this.A=[];const K=(...a)=>{const q=S0.koy(...a);this.L.push(q);return q},t=S0.tas2,x0=BOGA.x0,x1=BOGA.x1;this.km=karMal();
  const kar=(x,y,z,s,a=0)=>{const q=new THREE.Group();M.karyigin.scene.traverse(o=>{if(o.isMesh){const m=new THREE.Mesh(o.geometry,this.km);m.castShadow=m.receiveShadow=true;q.add(m)}});q.position.set(x,y,z);q.scale.set(...s);q.rotation.y=a;S0.s.add(q);this.L.push(q);return q};
  const ates=(x,y,z)=>{K('mangal',x,y,z,.95,x,S0.tunc);S0.ates(x,y+1.36,z);const a=S0.alev[S0.alev.length-1];this.A.push(a);a.p0=a.p.clone()};
  // son iki döşeme dardır: ardı uçurum, ötesi karşı yaka
  for(let x=1141;x<1183;x+=6){const d=x>1170?.47:1;K('zemin',x+3,0,0,[1.002,1,d],0,t);K('zemin',x+3,-3.3,-.12,[1.002,1,d],0,S0.koyu)}
  // boynuzun saplandığı iki kaya
  K('kaya3',x0-3.5,-.3,-.9,[.95,1.9,1.3],2.2,t);this.sagk=K('kaya3',x1+3.3,-.3,-.9,[.95,1.7,1.3],.5,t);this.sagy=this.sagk.position.y;K('kaya3',x0-5.5,-.6,-2.6,[1.5,2.9,1.5],1.1,t);
  K('kaya2',x0-1.0,0,1.5,.9,1,t);
  // arka sıra
  K('kaya3',1153,-1.2,-7.8,[1.4,1.7,1.3],.6,t);K('sur',1160.4,-.8,-7.8,[.9,.62,1]);K('kule',1167.6,-1.6,-8.2,[1,.9,1]);
  for(const[x,o,d]of[[1154.4,1.0,.12],[1158.8,.86,-.1],[1165.4,1.0,.08],[1169.6,.82,-.14]])K('stel',x,0,-3.3,o,d);K('sutun',1162.2,0,-4.0,[1.1,.9,1.1],2);K('sutun',1156.6,0,-4.1,[1.05,.45,1.05],3);
  ates(1156.4,0,-2.7);ates(1162.4,0,-2.8);ates(1167.6,0,-2.7);
  kar(1152.4,-.08,-2.6,[.9,1.3,.9],.2);kar(1160.6,-.1,-3.2,[1.2,1.4,1.0],1.1);kar(1171.2,-.1,-2.9,[1.1,1.7,1.1],2.0);
  // geçidin ağzındaki kar duvarı ve ardındaki ışık
  K('kaya3',1188.4,-.8,-3.0,[1.3,2.7,1.2],3.1,t);K('kaya3',1188.2,-1.4,1.2,[.9,1.5,1.0],1.2,t);
  this.duv=[[1180.6,0,-1.0,1.05,2.6,.1],[1179.6,.0,-2.2,.95,3.4,1.4],[1182.4,0,-.4,1.0,4.0,2.6]].map(([x,y,z,sx,sy,a])=>{const q=kar(x,y-.1,z,[sx,sy*1.25,1.5],a);q.userData.y=q.position.y;q.userData.sy=sy*1.25;q.userData.sx=sx;q.userData.sz=1.5;return q});
  this.isi=new THREE.Mesh(new THREE.PlaneGeometry(3.6,5.6),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{a:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float a;void main(){float r=smoothstep(1.,.0,length(v*vec2(1.,.9)));gl_FragColor=vec4(vec3(1.,.86,.60)*r*r*a,1.);}'}));this.isi.position.set(1183.4,2.2,-2.4);this.isi.renderOrder=3;S0.s.add(this.isi);this.L.push(this.isi);
  // karşı yaka
  const Z=KARSI.z;for(let x=KARSI.x-7;x<KARSI.x+9;x+=5.9){const q=K('zemin',x+2.95,KARSI.y,Z,[.99,1,.42],0,t);K('zemin',x+2.95,KARSI.y-3.3,Z-.1,[.99,1,.42],0,S0.koyu);void q}
  K('kaya3',KARSI.x-8.4,-2.6,Z-1.2,[1.1,1.9,1.0],3.1,t);K('kaya3',KARSI.x+5.6,-1.4,Z-3.4,[1.3,2.3,.7],0,t);K('kaya3',KARSI.x-5.0,-2.0,Z-5.6,[1.5,1.5,.8],3.3,t);K('kaya3',KARSI.x+10.2,-1.6,Z-.8,[1.2,2.6,1.1],.1,t);
  this.duv2=[[2.9,-.9,1.0,2.9,.3],[4.3,-1.4,.95,3.8,.1],[1.9,-1.3,.8,1.9,.2]].map(([x,z,sx,sy,a])=>{const q=kar(KARSI.x+x,KARSI.y-.1,Z+z,[sx,sy*1.2,.8],a);q.userData.y=q.position.y;q.userData.sy=sy*1.2;q.userData.sx=sx;q.userData.sz=.8;return q});
  this.goster(false)}
 goster(v){this.acik=v;for(const q of this.L)q.visible=v;for(const a of this.A){a.m.visible=v;a.p.copy(a.p0);if(!v)a.p.x=-9999}if(v)this.ac(0,0)}
 /* u: geçidin karı, u2: karşı yakanın karı; 0 kapalı, 1 açık */
 ac(u,u2){const c=(L,u)=>L.forEach((q,i)=>{const w=yum(u*1.35-i*.15);q.scale.y=q.userData.sy*(1-.9*w);q.position.y=q.userData.y-.25*w;q.scale.x=q.userData.sx*(1+.35*w);q.scale.z=q.userData.sz*(1+.35*w)});c(this.duv,u);{const w=yum(u*1.15);this.sagk.position.y=this.sagy-6.2*w;this.sagk.rotation.z=-.25*w;this.sagk.updateMatrixWorld()}c(this.duv2,u2);this.isi.material.uniforms.a.value=.75*yum(u*1.2-.2)}
}
