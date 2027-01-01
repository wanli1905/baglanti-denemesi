// Göl canavarının bedeni: fırçayla yontulmuş, derisi pişirilmiş ıslak hayvan. Boyun kas ipi gibi hesaplanır; baş savrulunca dalga boyun boyunca yürür.
import * as THREE from 'three';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import {U} from './gravur.js';import {M} from './sahne.js';import {egri,egriNokta} from './canavarkural.js';
const v3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,yum=u=>{u=sik(u);return u*u*(3-2*u)},ic=(a,b,t)=>a+(b-a)*t;
const T=v3(),Vn=v3(),Xx=v3(),A1=v3(),MT=new THREE.Matrix4(),Q=new THREE.Quaternion(),ZX=v3(1,0,0),YX=v3(0,1,0),ZZ=v3(0,0,1);
const N=17,BX=Array.from({length:N},(_,i)=>-.2+i*8.3/(N-1)),NS=56;
/* yaylı değer: k sertlik (1/sn), z sönüm; ağırlığı olan her şey bununla gider */
const yay=(o,h,k,z,dt)=>{o.v+=((h-o.x)*k*k-2*z*k*o.v)*dt;o.x+=o.v*dt;return o.x},Y=(x=0)=>({x,v:0});
/* gölün ışığı: altta karanlık su, ufukta parlak şerit, üstte gök ve güneş lekesi */
function cevre(){const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,64);for(const[a,r]of[[0,'#8fb9d2'],[.30,'#b9d3da'],[.46,'#f4ead0'],[.52,'#9cb4ae'],[.58,'#1f5a5c'],[1,'#06191d']])g.addColorStop(a,r);x.fillStyle=g;x.fillRect(0,0,128,64);
 for(const[a,b,r,q]of[[30,14,11,'255,246,214'],[96,20,8,'226,240,255']]){const s=x.createRadialGradient(a,b,0,a,b,r);s.addColorStop(0,`rgba(${q},1)`);s.addColorStop(.35,`rgba(${q},.85)`);s.addColorStop(1,`rgba(${q},0)`);x.fillStyle=s;x.fillRect(0,0,128,64)}
 const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;t.colorSpace=THREE.NoColorSpace;return t}
function deri(kay,goz){const m=new THREE.MeshStandardMaterial({map:kay.map,normalMap:kay.normalMap,roughnessMap:kay.roughnessMap,aoMap:goz?null:kay.aoMap,envMap:deri.c||=cevre(),envMapIntensity:goz?1.5:.95,roughness:goz?.6:.92,metalness:0,color:goz?0xffffff:0xdadada});
 for(const t of[m.map,m.normalMap,m.roughnessMap]){t.colorSpace=THREE.NoColorSpace;t.anisotropy=4;t.needsUpdate=true}
 m.normalScale.set(1.25,1.25);const u=m.userData.u={uParla:{value:0},uBuz:{value:0},uBordo:{value:0},uKapak:{value:0},uSuY:{value:-1.15},uCan:{value:1},uGs:U.uGs,uGk:U.uGk,uZaman:U.uZaman};
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vKendi,vDun;').replace('#include <project_vertex>','#include <project_vertex>\nvKendi=position;vDun=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vKendi,vDun;uniform float uParla,uBuz,uBordo,uKapak,uSuY,uCan,uZaman;uniform vec3 uGs,uGk;
float gr3(vec3 p){return sin(p.x*1.7+1.3*sin(p.y*2.1+p.z))*sin(p.y*1.3+1.1*sin(p.z*2.3))*sin(p.z*1.9+p.x*.7);}`)
   .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
  /* su süzülür: dar parlak yollar aşağı akar, suya yakın yer sırılsıklam */
  float akis=smoothstep(.10,.55,gr3(vec3(vDun.x*6.,vDun.y*1.6+uZaman*1.1,vDun.z*6.)));float islak=max(akis*.75,smoothstep(1.6,-.6,vDun.y-uSuY));roughnessFactor*=mix(1.,.52,islak);diffuseColor.rgb*=mix(1.,.80,islak);`)
   .replace('#include <opaque_fragment>',`{vec3 B=normalize(vViewPosition);float fr=pow(1.-clamp(dot(normal,B),0.,1.),3.2);vec3 Yn=inverseTransformDirection(normal,viewMatrix);
   outgoingLight+=mix(vec3(.05,.16,.17),vec3(.50,.66,.72),smoothstep(-.4,.7,Yn.y))*fr*.62*(.35+.65*uCan);
   float L=dot(outgoingLight,vec3(.3,.59,.11));outgoingLight*=mix(uGk*1.10,uGs,smoothstep(.08,.55,L));
   ${goz?`float kp=smoothstep(uKapak-.012,uKapak+.012,abs(vKendi.z+.106)/.070*.5+.02);outgoingLight=mix(outgoingLight,vec3(.10,.13,.12)*(.5+L),kp*step(uKapak,.499));
   outgoingLight+=mix(vec3(1.,.72,.20)*.10,vec3(1.,.10,.03),uBordo)*diffuseColor.rgb*(.35+2.6*uBordo)*(1.-kp*step(uKapak,.499));`:`outgoingLight+=vec3(.30,.02,.01)*uBordo*smoothstep(.55,.15,length(vec2(vKendi.y-8.74,vKendi.z+.11)));
   float su=smoothstep(.34,.0,abs(vDun.y-uSuY-.10+.10*sin(vDun.x*9.+uZaman*5.)+.06*sin(vDun.x*23.-uZaman*7.)));outgoingLight=mix(outgoingLight,vec3(.80,.90,.88),su*.55*uCan);outgoingLight=mix(outgoingLight,outgoingLight*vec3(.30,.62,.62)+vec3(.0,.05,.055),smoothstep(.0,-.9,vDun.y-uSuY));`}
   /* buz: derinin üstünde kırağı ve mavi cam */
   float kr=.5+.5*gr3(vKendi*9.)+.35*gr3(vKendi*27.);vec3 bz=mix(vec3(.38,.62,.76),vec3(.93,.99,1.03),smoothstep(.35,.85,kr*.55+L*.7+max(Yn.y,0.)*.45))+fr*vec3(.45,.60,.66);outgoingLight=mix(outgoingLight,bz*(.35+L*1.1+.25),uBuz*.86);
   outgoingLight=mix(outgoingLight,vec3(1.,.90,.74)*(.45+L*1.3),uParla*.62);}
#include <opaque_fragment>`).replace('#include <dithering_fragment>','gl_FragColor.a=0.;')};return m}
/* yumuşak ışık lekesi */
function leke(){if(leke.t)return leke.t;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),s=x.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,'rgba(255,255,255,1)');s.addColorStop(.18,'rgba(255,255,255,.55)');s.addColorStop(.5,'rgba(255,255,255,.13)');s.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=s;x.fillRect(0,0,64,64);return leke.t=new THREE.CanvasTexture(c)}
/* duruma göre beden dili: ag ağız, fl solungaç, ro baş yatışı, k boyun sertliği, w kıvranma, gr geri gerilme */
const HAL={bekle:{},yer:{ag:.13,fl:.25,k:7,w:1},hazir:{ag:.62,fl:.95,k:9,w:.35},vur:{ag:1.05,fl:1,k:26,w:0},sapli:{ag:.24,fl:.7,k:15,w:.8},cek:{ag:.42,fl:.4,k:9,w:.6},sende:{ag:.85,fl:-.1,k:9,w:1.5},yat:{ag:.34,fl:-.25,ro:.42,k:8,w:.25},kalk:{ag:.3,fl:.8,k:9,w:.9},thazir:{ag:.55,fl:.7,k:9,w:.3},tara:{ag:.78,fl:.5,k:20,w:.2},dalis:{ag:.2,fl:-.3,k:12,w:.3},alti:{ag:.2,k:12,w:0},firla:{ag:1.12,fl:1,k:40,w:0},asili:{ag:.72,fl:.9,k:9,w:.9},dhazir:{ag:.22,fl:.6,k:6,w:.5},dalgaat:{ag:.5,fl:.8,k:12,w:.5},kap:{ag:1.1,fl:1,k:16,w:.1},tut:{ag:.42,fl:.7,k:9,w:.8},buz:{ag:.52,fl:.5,k:12,w:0},sonvur:{ag:.52,fl:.5,k:12,w:0},olu:{ag:.9,fl:.9,k:10,w:1.9},uyan:{ag:.14,fl:.1,k:8,w:.7}};
/* başın tam yerinde olması gereken anlar: vuruş, kavrama, tırmanış */
const TAM={vur:1,sapli:1,tara:1,firla:1,tut:1,buz:1,sonvur:1,alti:1,bekle:1};
export class Canavar{
 constructor(sahne){this.dis=new THREE.Group();sahne.add(this.dis);this.m=clone(M.canavar.scene);this.dis.add(this.m);this.K={};this.mal={};this.sirt=new THREE.Group();this.dis.add(this.sirt);const AG=[];
  this.m.traverse(o=>{if(o.isBone||/^(b\d+|kafa|cene|yuz[LR]|iskelet)$/.test(o.name))this.K[o.name]=o;if(o.isMesh)AG.push(o)});
  for(const o of AG){const n=o.material.name;o.material=this.mal[n]=deri(o.material,n==='goz');o.castShadow=n!=='goz';o.receiveShadow=true;o.frustumCulled=false;if(n==='sirt'){this.mal.sirt.normalScale.set(1.1,1.1);this.mal.sirt.color.setScalar(.62);this.mal.sirt.envMapIntensity=.6;this.mal.sirt.userData.u.uCan.value=.3;this.sirt.add(o)}}
  for(const a of['L','R'])this.K['yuz'+a].userData.q=this.K['yuz'+a].quaternion.clone();
  this.parilti=[1,-1].map(()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:leke(),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,color:0xff3a14,opacity:0}));s.renderOrder=4;this.dis.add(s);return s});
  // damlalar: çene, gıdı ve boyundan süzülür, savrulunca saçılır
  const nd=this.nd=150,g=new THREE.BufferGeometry();this.dp=new Float32Array(nd*3).fill(-99);this.dh=new Float32Array(nd*3);this.dt_=new Float32Array(nd);this.db=new Float32Array(nd);this.di=0;this.ds=0;g.setAttribute('position',new THREE.BufferAttribute(this.dp,3));g.setAttribute('b',new THREE.BufferAttribute(this.db,1));
  this.dam=new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{p:U.uPx},vertexShader:'attribute float b;uniform float p;varying float a;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;a=b;gl_PointSize=b*p*46./-q.z;}',fragmentShader:'varying float a;void main(){vec2 v=gl_PointCoord*2.-1.;float r=dot(v,v);if(r>1.)discard;float h=smoothstep(.5,.0,length(v-vec2(-.3,-.35)));gl_FragColor=vec4(mix(vec3(.50,.76,.78),vec3(1.),h),(.30+.65*h)*(1.-r*.5));}'}));this.dam.frustumCulled=false;this.dam.renderOrder=5;this.dis.add(this.dam);
  // boynun suya girdiği yerdeki köpük halkası
  this.kop=new THREE.Mesh(new THREE.PlaneGeometry(4.6,3.6).rotateX(-Math.PI/2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:U.uZaman,g:{value:.5}},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 v;uniform float t,g;float n2(vec2 p){return sin(p.x*3.1+sin(p.y*2.7+t))*sin(p.y*3.7-t*1.3+p.x);}void main(){float r=length(v),a=atan(v.y,v.x);float n=.5+.28*n2(v*3.)+.22*n2(v*8.+4.);float h=0.;for(int i=0;i<3;i++){float f=fract(t*.42+float(i)*.333);float w=.34+f*.62;h+=smoothstep(.055,.0,abs(r-w+.05*(n-.5)))*(1.-f)*.8;}float ic=smoothstep(.56,.30,r)*smoothstep(.42,.72,n);float al=(h*(.45+.5*n)+ic*.9)*smoothstep(1.,.8,r)*(.35+.65*g);gl_FragColor=vec4(mix(vec3(.62,.84,.84),vec3(.97,1.,.98),n),al*.85);}`}));this.kop.renderOrder=3;this.dis.add(this.kop);
  this.H=[0,1,2,3].map(()=>[0,0,0]);this.P=this.H.map(()=>[0,0,0]);this.PV=this.H.map(()=>[0,0,0]);this.S=Array.from({length:NS+1},()=>v3());this.d=Array.from({length:NS+1},()=>v3());this.dv=this.d.map(()=>v3());this.sifirla()}
 sifirla(){this.ilk=true;this.ag=Y(.1);this.fl=Y(0);this.ro=Y(0);this.eg=Y(.2);this.sap=Y(0);this.of=[Y(),Y(),Y()];this.yo=-1;this.kz=0;this.bz=0;this.dal=0;this.pr=0;this.pd='';this.ne=0;this.goz=Y(1);this.gk=2;this.yut=-1;this.on=null;this.hiz=v3();this.acc=v3();this.sars=0;this.cek=0;if(this.d)for(let i=0;i<=NS;i++){this.d[i].set(0,0,0);this.dv[i].set(0,0,0)}}
 basYeri(o){return o.setFromMatrixPosition(this.K.kafa.matrixWorld)}
 vuruldu(){this.pr=1;this.ag.v+=9;this.ro.v+=(Math.random()<.5?-1:1)*5;this.eg.v-=3.5;this.it(.9,3.2);this.sac(14,2.2)}
 /* boynun başa yakın yerine darbe verir; dalga kendiliğinden geriye yürür */
 it(u,g){const c=Math.round((1-u)*NS);for(let i=1;i<NS;i++){const w=Math.exp(-(((i-c)/12)**2))*g*.62;this.dv[i].y+=w;this.dv[i].z+=w*(Math.random()-.5)*.8;this.dv[i].x+=w*this.yo*-.5}}
 sac(n,g){this.ds+=n;this.dg=g}
 guncelle(e,dt,t,gol){dt=Math.min(dt,.05);const d=e.d,s=e.st,K=this.K;this.dis.visible=true;const don=d==='buz'||d==='sonvur',yeni=d!==this.pd,f=-e.yon;if(!don)this.ne+=dt*(d==='yat'?1.1:d==='hazir'||d==='tut'?2.4:1.6);
  const h=HAL[d]||HAL.yer,S_=e.faz>=0?[1.45,1.25,1.05][e.faz]||1.05:1.2,nef=Math.sin(this.ne);
  // ---- an: duruma girişte ve içinde verilen darbeler
  if(yeni){if(d==='sapli'){this.ag.v-=16;this.eg.v+=7;this.it(.93,7.5);this.sars=1;this.sac(26,3.4)}else if(d==='yat'){this.it(.9,5);this.ro.v+=6;this.sars=.8;this.sac(22,2.6)}else if(d==='cek'){this.it(.85,-4);this.sac(10,1.6)}else if(d==='firla'){this.sac(70,5.5)}else if(d==='sende'){this.it(.95,6);this.ro.v+=9}else if(d==='kap'){this.it(.8,-3)}else if(d==='tut'){this.ag.v-=12;this.it(.95,4);this.yut=-.6}else if(d==='olu'){this.it(.9,9);this.sac(40,4)}else if(d==='kalk')this.it(.6,5);else if(d==='tara')this.it(.9,-3.5)}
  // ---- hedefler
  let ag=(h.ag||.1)+(d==='yer'?.05*nef+.05*Math.sin(t*.7):0),fl=(h.fl||0)+.16*nef,ro=h.ro||0,o0=0,o1=0,eg=0;
  if(d==='uyan'){const k=yum((s-1.75)/.25)*yum((3.3-s)/.3);ag+=k*(.95+.06*Math.sin(t*37));fl+=k;this.sars=Math.max(this.sars,k*.55)}
  if(d==='kalk'){const k=yum((s-.28)/.2)*yum((1.6-s)/.3);ag+=k*(.85+.06*Math.sin(t*37));this.sars=Math.max(this.sars,k*.5)}
  if(d==='hazir'){const g=yum(s/(S_*.55));o0=f*.42*g;o1=.08*g;eg=-.10*g;ag+=.10*Math.sin(t*26)*g+.25*yum((s-S_*.7)/(S_*.25));ro=.10*Math.sin(t*3.1)*g;this.sars=Math.max(this.sars,g*.13)}        // geriye gerilir, titrer
  if(d==='thazir'){const g=yum(s/(S_*.6));o0=f*.40*g;o1=.10*g;ro=-.16*g}
  if(d==='tara')ro=.34*Math.sin(Math.min(1,s/.72)*3.14);
  if(d==='sende')ro=.45*Math.sin(s*9)*Math.exp(-s*.8);
  if(d==='sapli'&&s>.35){const g=Math.max(0,Math.sin(s*5.2));ro=.30*Math.sin(s*15)*g;this.cek+=dt;if(this.cek>.42){this.cek=0;this.it(.8,(Math.random()<.5?-1:1)*3.4);this.ag.v+=3}}         // saplanan çeneyi sökmeye çalışır
  if(d==='asili'){ag+=.10*Math.sin(t*9);ro=.14*Math.sin(t*2.6)}
  if(d==='kap')ag=s<.86?1.1:.34;
  if(d==='tut'){ro=.26*Math.sin(t*4.1)+.10*Math.sin(t*9.7);ag=.40+.05*Math.sin(t*8)}
  if(d==='olu'){const k=Math.exp(-s*.45);ag=s<2.3?.85+.2*Math.sin(s*11)*k:.32;ro=.65*Math.sin(s*6)*k+(s>2.2?.5:0);fl=s<2.3?1:-.3}
  if(d==='yer'){ro=.07*Math.sin(t*.9)+.05*Math.sin(t*2.3);eg=.05*Math.sin(t*1.3+1);if(this.yut<0&&Math.random()<dt*.22)this.yut=0}
  if(don){ag=.52;fl=.5;ro=0}
  // ---- başın yeri: kuralların noktası + ağırlıklı sapma; vuruş anında tam yerinde
  const H=egri(e,this.H),O=this.of,tam=TAM[d]||(d==='kap'&&s>.72)?1:0;
  if(this.ilk){this.px=e.hx;this.py=e.hy}const vx=(e.hx-this.px)/Math.max(dt,.001),vy=(e.hy-this.py)/Math.max(dt,.001);this.px=e.hx;this.py=e.hy;const sic=this.ilk||Math.abs(vx)>90||Math.abs(vy)>90&&d!=='firla';
  const ax=sic?0:sik(vx-this.hiz.x,-9,9),ay=sic?0:sik(vy-this.hiz.y,-9,9);this.hiz.set(sic?0:vx,sic?0:vy,0);
  if(tam){const q=Math.exp(-dt*(d==='vur'?22:16));for(const o of O){o.x*=q;o.v*=q}}else{O[0].v-=ax*.34;O[1].v-=ay*.34;const n=Math.max(1,Math.ceil(dt/.012));for(let i=0;i<n;i++){const b=dt/n;yay(O[0],o0,8.5,.42,b);yay(O[1],o1,8.5,.42,b);yay(O[2],.07*Math.sin(t*1.1),5,.5,b)}for(const o of O)o.x=sik(o.x,-.75,.75)}
  // ---- ikinci dereceden her şey yaylı
  {const n=Math.max(1,Math.ceil(dt/.012)),b=dt/n;this.goz.t=(this.gk-=dt)<.13?0:d==='yat'?.34:d==='hazir'||d==='vur'?.62:1;if(this.gk<0)this.gk=1.2+Math.random()*4;for(let i=0;i<n;i++){yay(this.ag,ag,don?9:d==='vur'||d==='tara'?30:17,.42,b);yay(this.fl,fl,11,.40,b);yay(this.ro,ro,10,.38,b);yay(this.eg,(e.egim??.2)+eg,tam?34:13,tam?.8:.46,b);yay(this.sap,sik(-vx*.035,-.4,.4),8,.45,b);yay(this.goz,this.goz.t,34,.9,b)}this.ag.x=sik(this.ag.x,0,1.25)}
  this.yo+=(e.yon-this.yo)*Math.min(1,dt*4);const yo=sik(this.yo,-1,1),zo=Math.sqrt(Math.max(0,1-yo*yo));
  // ---- boyun eğrisinin iskeleti: ağır kütle, yayla izler
  const P=this.P,PV=this.PV,snap=this.ilk||(d==='firla'&&yeni)||(d==='alti'&&yeni),kk=h.k||8;H[3][0]+=O[0].x;H[3][1]+=O[1].x;H[3][2]+=O[2].x*(don?0:1);H[2][0]+=O[0].x*.8;H[2][1]+=O[1].x*.8;
  const n=Math.max(1,Math.ceil(dt/.012)),b=dt/n;for(let i=0;i<4;i++)for(let j=0;j<3;j++){if(i===3||snap){P[i][j]=H[i][j];PV[i][j]=0;continue}const k=kk*(i===2?1.15:i===1?.85:.9),z=don?1:.62;for(let q=0;q<n;q++){PV[i][j]+=((H[i][j]-P[i][j])*k*k-2*z*k*PV[i][j])*b;P[i][j]+=PV[i][j]*b}}
  // ---- kas ipi: dalga denklemi. uçlar sabit, başın ivmesi ve kaslar sürer
  const D=this.d,DV=this.dv,son_=don?14:1.9,C2=2600,KS=don?60:9,w=(h.w||0)*(1+.5*e.faz);if(snap)for(let i=0;i<=NS;i++){D[i].set(0,0,0);DV[i].set(0,0,0)}
  {const n=Math.max(1,Math.ceil(dt/.006)),b=dt/n;for(let q=0;q<n;q++){for(let i=1;i<NS;i++){const u=i/NS,zr=Math.sin(u*3.1416),v=DV[i],a=D[i],l=D[i-1],r=D[i+1],fz=t*2.3+u*7.5,fy=t*1.7+u*6.1;
     v.x+=(C2*(l.x-2*a.x+r.x)-KS*a.x-son_*v.x)*b-ax*.055*zr*b*60*.35;v.y+=(C2*(l.y-2*a.y+r.y)-KS*a.y-son_*v.y)*b-ay*.055*zr*b*60*.35;v.z+=(C2*(l.z-2*a.z+r.z)-KS*a.z-son_*v.z)*b;
     if(w){v.x+=w*zr*5.2*Math.sin(fy)*b;v.y+=w*zr*3.2*Math.sin(fz*.8+1)*b;v.z+=w*zr*6.5*Math.sin(fz)*b}}
    for(let i=1;i<NS;i++)D[i].addScaledVector(DV[i],b)}for(let i=1;i<NS;i++){const m=D[i].length();if(m>.95)D[i].multiplyScalar(.95/m)}}
  this.ilk=false;this.pd=d;this.sars=Math.max(0,this.sars-dt*2.4);
  const S=this.S;for(let i=0;i<=NS;i++){const p=egriNokta(P,1-i/NS);S[i].set(p[0]+D[i].x,p[1]+D[i].y,p[2]+D[i].z)}
  // ---- kemikleri baştan geriye doğru uzunluğuna diz; soluk ve yutkunma boynu şişirir
  let boy=0;for(let i=0;i<NS;i++){boy+=S[i].distanceTo(S[i+1]);if(i>12&&S[i+1].y<-2.0)break}const uza=sik(boy/8.0,1,1.7),ince=1/Math.sqrt(uza);let j=0,top=0,sg=S[0].distanceTo(S[1]);const son=v3().copy(S[NS]).sub(S[NS-1]).normalize();son.y-=1.2;son.normalize();if(this.yut>=-.5||this.yut<-.5&&this.yut>-1)this.yut+=dt*1.25;if(this.yut>1.15)this.yut=-1;
  for(let i=N-1;i>=0;i--){const uz=(8.2-BX[i])*(1+(uza-1)*sik((8.2-BX[i])/3));while(j<NS-1&&top+sg<uz){top+=sg;j++;sg=S[j].distanceTo(S[j+1])}const bo=K['b'+i],u=(uz-top)/Math.max(sg,1e-4);
   if(u<=1||j<NS-1){bo.position.lerpVectors(S[j],S[j+1],Math.min(u,1));const a=Math.max(0,j-2),c=Math.min(NS,j+3);T.copy(S[a]).sub(S[c]).normalize()}else{bo.position.copy(S[NS]).addScaledVector(son,uz-top-sg);T.copy(son).negate()}
   this.yon(bo.quaternion,T,yo,zo);if(!don){const l=(8.2-BX[i])/8.4,sf=1+.030*nef*Math.exp(-(((l-.30)/.28)**2))+.022*Math.sin(t*2.1-l*9)+(this.yut>=0?.13*Math.exp(-(((l-this.yut)/.09)**2)):0);const iz=ic(1,Math.max(.86,ince),sik(uz/5));bo.scale.set(sf*iz,1,sf*iz*(1+.02*nef))}}
  // ---- baş
  const p=this.eg.x+this.sars*.05*Math.sin(t*61),ya=don?0:this.sap.x;T.set(yo*Math.cos(p),-Math.sin(p),zo*.6+.10+ya*.4).normalize();const kf=K.kafa;kf.position.set(P[3][0]+this.sars*.022*Math.sin(t*71),P[3][1]+this.sars*.022*Math.sin(t*83),P[3][2]);this.yon(kf.quaternion,T,yo,zo);kf.quaternion.multiply(Q.setFromAxisAngle(YX,this.ro.x+this.sars*.03*Math.sin(t*57)));
  for(const[i,g]of[[N-1,.62],[N-2,.34],[N-3,.14],[N-4,.05]])K['b'+i].quaternion.slerp(kf.quaternion,g);
  K.cene.quaternion.setFromAxisAngle(ZX,this.ag.x*.60);const gz=this.fl.x;K.yuzL.quaternion.copy(K.yuzL.userData.q).multiply(Q.setFromAxisAngle(ZZ,-gz*.16));K.yuzR.quaternion.copy(K.yuzR.userData.q).multiply(Q.setFromAxisAngle(ZZ,gz*.16));{const s2=1+gz*.07;K.yuzL.scale.setScalar(s2);K.yuzR.scale.setScalar(s2)}
  // ---- sırt: suda ağır ağır yüzen tümsek
  const altta=['dalis','alti','firla','asili','bekle'].includes(d)||d==='uyan'&&s<.6||d==='olu'&&s>2.4;this.dal+=((altta?1:0)-this.dal)*Math.min(1,dt*2.2);const bx=e.x-e.yon*2.5+.35*Math.sin(t*.37),sy=gol?gol.yuz(bx,-7.5):-1.1,yuzey=gol?gol.yuz(e.x,-4):-1.1;
  this.sirt.position.set(bx,sy+.12+.16*Math.sin(t*.8)+.05*Math.sin(t*1.9)-3.2*this.dal,-7.4);this.sirt.rotation.set(.07*Math.sin(t*.8+1.2),(yo>=0?1:-1)*(Math.PI/2-.35)+.06*Math.sin(t*.5),.09*Math.sin(t*.9));this.sirt.visible=this.dal<.95;
  // ---- köpük: boynun suyu kestiği yer
  let ki=-1;for(let i=4;i<NS;i++)if(S[i].y>yuzey&&S[i+1].y<=yuzey){ki=i;break}this.kop.visible=ki>0&&!don;if(ki>0){const k=S[ki],hz=Math.hypot(DV[ki].x,DV[ki].z);this.kop.position.set(k.x,yuzey+.05,k.z+.1);this.kop.material.uniforms.g.value+=(sik(.35+hz*.8+Math.abs(e.vx||0)*.2)-this.kop.material.uniforms.g.value)*Math.min(1,dt*5)}
  this.damla(dt,d,S,yuzey,don);
  // ---- renkler: hazırlıkta kızıl göz, vurulunca parlama, buz
  const kz=d==='hazir'||d==='sapli'&&!e.isikli||d==='asili'?.70+.30*Math.sin(t*18):['thazir','dhazir','tut','kap'].includes(d)?.5:.06;this.kz+=(kz-this.kz)*Math.min(1,dt*12);this.bz+=((don?1:0)-this.bz)*Math.min(1,dt*(don?4:6));this.pr=Math.max(0,this.pr-dt*4.5);
  const u=this.mal,pa=Math.min(.8,this.pr*.75+(d==='olu'&&s<.5?(.5-s)*1.2:0));for(const n of['govde','sirt']){const q=u[n].userData.u;q.uParla.value=n==='govde'?pa:pa*.3;q.uBuz.value=this.bz*(n==='sirt'?.55:1);q.uBordo.value=this.kz;q.uSuY.value=n==='sirt'?sy:yuzey}
  {const q=u.goz.userData.u,kor=e.isikli&&d!=='buz';q.uBordo.value=kor?0:this.kz;q.uParla.value=kor&&d==='yat'?.5:0;q.uBuz.value=this.bz*.5;q.uKapak.value=sik(this.goz.x,0,1)*.5*(kor?.35:1);kf.updateWorldMatrix(true,false);this.parilti.forEach((g,i)=>{const sg=i?-1:1;A1.set(sg*.30,.545,-.106).applyMatrix4(kf.matrixWorld);this.dis.worldToLocal(A1);g.position.copy(A1);const k=kor?0:sik((this.kz-.12)*1.1);g.material.opacity=k*.95;g.scale.setScalar(.55+.75*k+.06*Math.sin(t*31))})}}
 /* su damlaları */
 damla(dt,d,S,yz,don){const P=this.dp,H=this.dh,n=this.nd;if(!don&&d!=='alti'&&d!=='bekle')this.ds+=dt*(['uyan','kalk','asili'].includes(d)?34:9);let k=Math.min(40,this.ds|0);this.ds-=k;const g=this.dg||1;
  while(k-->0){const i=this.di=(this.di+1)%n,q=Math.pow(Math.random(),1.6)*.8*NS|0,p=S[q],v=this.dv[Math.min(NS,q)],r=ic(.30,.55,q/NS);if(p.y<yz){this.dt_[i]=0;continue}P[i*3]=p.x+(Math.random()-.5)*r*1.7;P[i*3+1]=p.y-r*(.5+.5*Math.random())+(g>1?r*Math.random():0);P[i*3+2]=p.z+r*(.3+.7*Math.random());const a=Math.random()*6.28,c=g>1?g*(.3+.7*Math.random()):.15;H[i*3]=Math.cos(a)*c+v.x*.6;H[i*3+1]=Math.abs(Math.sin(a))*c*1.1+v.y*.4;H[i*3+2]=Math.sin(a)*c*.4;this.dt_[i]=2;this.db[i]=.05+.085*Math.random()*Math.random()+(g>1?.03:0)}
  if(this.ds<1)this.dg=1;for(let i=0;i<n;i++){if(this.dt_[i]<=0){P[i*3+1]=-99;continue}this.dt_[i]-=dt;H[i*3+1]-=9.8*dt;for(let j=0;j<3;j++)P[i*3+j]+=H[i*3+j]*dt;if(P[i*3+1]<yz)this.dt_[i]=0}
  this.dam.geometry.attributes.position.needsUpdate=this.dam.geometry.attributes.b.needsUpdate=true}
 yon(q,T,yo,zo){Vn.set(T.y*yo,-T.x*yo,zo+.12);Vn.addScaledVector(T,-Vn.dot(T));if(Vn.lengthSq()<1e-5)Vn.set(0,0,1);Vn.normalize();Xx.crossVectors(T,Vn).normalize();MT.makeBasis(Xx,T,Vn);q.setFromRotationMatrix(MT)}
}
