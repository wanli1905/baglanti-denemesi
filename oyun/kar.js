// Karlı geçidin havası: yağan kar, esinti, ayak izleri, kar yığınları, yuvarlanan kayalar ve çığ. Kurallar gecitkural.js içinde.
import * as THREE from 'three';
import {U,KAR} from './gravur.js';import {M} from './sahne.js';import {zemin} from './kural.js';import {karMal} from './boga.js';import {YOLLAR} from './yolkural.js';import {kayalar,ruzgar,GECIT} from './gecitkural.js';
const sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,v3=(...a)=>new THREE.Vector3(...a),yum=u=>{u=sik(u);return u*u*(3-2*u)};
let s0=31;const R=()=>(s0=(s0*16807)%2147483647)/2147483647;
const dort=n=>{const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(1,1);g.index=q.index;g.setAttribute('position',q.attributes.position);g.instanceCount=n;return g};
const kisi=ad=>{const g=new THREE.Group();M[ad].scene.traverse(o=>{if(o.isMesh)g.userData.geo=o.geometry});return g.userData.geo};
const IZN=90,KUTU=v3(27,15,15);
export class Kar{
 constructor(S){this.S=S;this.dis=new THREE.Group();S.s.add(this.dis);this.hiz=v3(-.9,-1.25,.15);this.yol=v3();this.f=0;
  // tane: kameranın çevresindeki kutuda döner; esintide çizgiye uzar
  {const n=780,g=dort(n),a=new Float32Array(n*4);for(let i=0;i<n*4;i++)a[i]=R();g.setAttribute('a',new THREE.InstancedBufferAttribute(a,4));
   this.tane=new THREE.Mesh(g,new THREE.ShaderMaterial({...KAR,uniforms:{kay:{value:this.yol},hz:{value:this.hiz},c:{value:v3()},ku:{value:KUTU},gu:{value:1}},vertexShader:`attribute vec4 a;uniform vec3 kay,hz,c,ku;uniform float gu;varying vec2 v;varying float o;
    void main(){float hk=.65+.7*a.w;vec3 p=a.xyz*ku+kay*hk;p.x+=.35*sin(kay.y*1.4*hk+a.w*40.);p.z+=.25*cos(kay.y*1.1*hk+a.x*30.);p=mod(p-c+ku*.5,ku)-ku*.5+c;
     vec4 m=viewMatrix*vec4(p,1.);vec3 h=(viewMatrix*vec4(hz,0.)).xyz;vec2 y=normalize(h.xy+1e-4);float b=.020+.030*a.w*a.w+.012*a.x,u=b+length(h.xy)*.0135*smoothstep(2.,8.,length(h.xy));
     vec2 q=position.xy*2.;m.xy+=y*q.x*u+vec2(-y.y,y.x)*q.y*b;v=q;o=gu*smoothstep(-1.6,-3.4,m.z)*(.62+.38*a.y)*step(a.y,.55+.45*gu);gl_Position=projectionMatrix*m;}`,
    fragmentShader:`varying vec2 v;varying float o;void main(){float d=length(v);float al=smoothstep(1.,.45,d)*o;if(al<.01)discard;vec3 c=mix(vec3(.62,.72,.88),vec3(1.),smoothstep(.95,.35,d));gl_FragColor=vec4(c*al,al*.96);}`}));this.tane.frustumCulled=false;this.tane.renderOrder=7;this.dis.add(this.tane)}
  // savrulan kar perdesi: biri önde biri arkada
  this.perde=[[1.7,16],[-2.3,24]].map(([z,w],i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({...KAR,uniforms:{f:{value:0},k:{value:0},o:{value:v3()},bo:{value:new THREE.Vector2(w*1.9,11)},yr:{value:0}},vertexShader:'varying vec2 v;uniform vec2 bo;void main(){v=position.xy*bo;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 v;uniform float f,k,yr;uniform vec3 o;uniform vec2 bo;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+1.),q.x),q.y);}
   void main(){vec2 p=vec2(v.x+o.x,v.y+o.y);float dl=.5*sin(p.x*.35+k*.11)+.25*sin(p.x*.9-k*.2);vec2 q=vec2((p.x+k)*.20,(p.y+dl)*1.5);float a=n(q)*.55+n(q*vec2(2.1,2.3)+7.)*.30+n(q*vec2(5.,5.5)+3.)*.15;float y=p.y-yr;float al=smoothstep(.46,.80,a)*(.42+.58*exp(-max(0.,y)*.55))*smoothstep(-.9,.1,y)*smoothstep(bo.x*.5,bo.x*.32,abs(v.x))*smoothstep(bo.y*.5,bo.y*.3,abs(v.y))*f;if(al<.004)discard;gl_FragColor=vec4(mix(vec3(.74,.82,.94),vec3(1.),a)*al,al);}`}));
   m.position.z=z;m.scale.set(w*1.9,11,1);m.frustumCulled=false;m.renderOrder=i?3:7;m.visible=false;this.dis.add(m);return m});
  // ayak izleri
  {const g=dort(IZN);this.ip=new THREE.InstancedBufferAttribute(new Float32Array(IZN*4).fill(-999),4);this.iq=new THREE.InstancedBufferAttribute(new Float32Array(IZN*4),4);g.setAttribute('p',this.ip);g.setAttribute('q',this.iq);this.in=0;
   this.iz=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{t:{value:0}},vertexShader:'attribute vec4 p,q;uniform float t;varying vec2 v;varying float o;void main(){v=position.xy*2.;float y=t-p.w;o=smoothstep(0.,.12,y)*smoothstep(16.,9.,y);vec3 w=vec3(position.x*q.x,0.,-position.y*q.y);w.y=w.x*q.z;gl_Position=projectionMatrix*viewMatrix*vec4(p.xyz+w,1.);}',
    fragmentShader:'varying vec2 v;varying float o;void main(){float d=length(v);float ic=smoothstep(.72,.45,d),ke=smoothstep(1.,.80,d)*(1.-ic);float isk=smoothstep(-.2,.9,v.y+v.x*.3);vec3 c=mix(mix(vec3(.36,.45,.64),vec3(.62,.71,.87),isk),vec3(1.),ke*.9);float al=(ic*.72+ke*.55)*o;if(al<.01)discard;gl_FragColor=vec4(c,al);}'}));this.iz.frustumCulled=false;this.iz.renderOrder=1;this.dis.add(this.iz)}
  // yolun iki yanındaki yığınlar: 32 metrelik öbekler
  this.km=karMal();{const Y=GECIT,geo=kisi('karyigin'),ob=new Map(),q=new THREE.Object3D(),ko=(x,y,z,sx,sy,sz,a)=>{q.position.set(x,y,z);q.scale.set(sx,sy,sz);q.rotation.set(0,a,0);q.updateMatrix();const k=Math.floor(x/32);ob.has(k)||ob.set(k,[]);ob.get(k).push(q.matrix.clone())};
   for(const[a,b,h]of Y.yer){if(b-a<9)continue;for(let x=a+1.6;x<b-1.2;x+=3.1+R()*2.6){ko(x,h-.07,-2.5-R()*1.5,.55+R()*.6,.7+R()*.9,.6+R()*.5,R()*6)}}
   for(const x of Y.ruz.kaya)ko(x+1.3,-.05,-.9,.5,1.5,.9,.3);   // kayaların rüzgâr yüzüne yığılan
   this.ob=[...ob].map(([k,L])=>{const m=new THREE.InstancedMesh(geo,this.km,L.length);L.forEach((x,i)=>m.setMatrixAt(i,x));m.receiveShadow=true;m.castShadow=false;m.computeBoundingSphere();m.userData.x=(k+.5)*32;this.dis.add(m);return m})}
  // yuvarlanan kayalar (yokuşun saldıkları ve erlerin attıkları)
  this.kayaG=[0,1,2,3,4,5].map(i=>{const geo=kisi(i%2?'kaya2':'kaya1');geo.computeBoundingBox();const b=geo.boundingBox,c=b.getCenter(v3()),s=b.getSize(v3()),m=new THREE.Mesh(geo,S.tas2),g=new THREE.Group();m.position.copy(c).negate();const ic=new THREE.Group();ic.add(m);ic.scale.set(1/s.x,1/s.y,1/s.z).multiplyScalar(2);m.castShadow=m.receiveShadow=true;g.add(ic);g.visible=false;this.dis.add(g);return g});this.kn={};
  // çığ
  this.cigM=karMal({koyu:1.15});this.cig=[[.3,-.8,1.1,1.25],[-1.5,-3.4,1.45,1.6],[-2.2,1.0,.95,.9],[-5.2,-1.4,1.5,1.75],[-9.8,-1.6,1.6,1.8]].map(([x,z,s,h])=>{const g=new THREE.Mesh(kisi('cig'),this.cigM);g.castShadow=g.receiveShadow=true;g.rotation.y=Math.PI/2;g.userData={x,z,s,h};g.visible=false;g.frustumCulled=false;this.dis.add(g);return g});
  this.ac(false)}
 ac(v){this.acik=v;this.dis.visible=v;if(!v){this.f=0;this.kn={};this.ip.array.fill(-999);this.ip.needsUpdate=true;this.ia={}}}
 izAt(x,y,z,w,d,eg,t){const i=this.in=(this.in+1)%IZN;this.ip.setXYZW(i,x,y+.014,z,t);this.iq.setXYZW(i,w,d,eg,0);this.ip.needsUpdate=this.iq.needsUpdate=true}
 adimIzi(k,ad,t,boy=.56,w=.34,d=.17){const q=this.ia[ad]||(this.ia[ad]={x:k.x,s:1});if(Math.abs(k.x-q.x)<boy)return;q.x=k.x;if(!['yer','atil','kacin','kalkan','yar'].includes(k.d)&&k.ad!=='boga'&&k.ad!=='kurt')return;const h=zemin(k.x,k.y+.1);if(h<-50||Math.abs(h-k.y)>.25)return;q.s=-q.s;const e=(zemin(k.x+.2,h+.3)-zemin(k.x-.2,h+.3))/.4;this.izAt(k.x,h,(k.zz||0)+q.s*.13,w,d,Math.abs(e)<1?e:0,t)}
 /* d: {yol,oda,YL,kisi:[a,m],E,ok,kam,sac} ; dönen: esinti gücü */
 guncelle(dt,t,d){const v=d.yol===3||d.oda===4;if(v!==this.acik)this.ac(v);if(!v)return 0;const S=d.YL,x=d.kam.position.x,G=GECIT.ruz;
  const yakin=d.yol===3?sik((x-G.x0+9)/7)*sik((G.x1+7-x)/7):0,hf=d.yol===3?ruzgar(S.t)*yakin:d.oda===4?.10+.10*Math.sin(t*.23):0;this.f+=(hf-this.f)*Math.min(1,dt*(hf>this.f?5:2.2));const f=this.f;
  this.hiz.set(-.9-11.5*f,-1.25-1.3*f,.15+.5*f);this.yol.addScaledVector(this.hiz,dt);const tu=this.tane.material.uniforms;tu.c.value.set(x-1,d.kam.position.y,d.kam.position.z-9);tu.gu.value=.72+.28*Math.max(yakin,d.oda===4?.5:0);
  const yr=zemin(x,d.kam.position.y+1),p0=this.perde;if(yr>-50)this.py=(this.py??yr)+(yr-(this.py??yr))*Math.min(1,dt*3);p0.forEach((m,i)=>{const u=m.material.uniforms;m.visible=f>.03;u.f.value=Math.min(1,f*1.15)*(i?.85:.62);u.k.value=(this.pk=(this.pk||0)+dt*(3+16*f)/2)*(i?.8:1);u.o.value.set(x,d.kam.position.y,0);u.yr.value=this.py??0;m.position.x=x;m.position.y=d.kam.position.y});
  // izler
  this.iz.material.uniforms.t.value=t;d.kisi.forEach((k,i)=>this.adimIzi(k,i,t));for(let i=0;i<d.E.length;i++){const q=d.E[i];if(q.d==='olu'||Math.abs(q.x-x)>12)continue;if(q.ad==='kurt')this.adimIzi(q,'e'+i,t,.42,.15,.11);else if(q.ad==='boga'&&q.d!=='bekle')this.adimIzi({x:q.x+q.yon*.8,y:0,d:'yer',ad:'boga',zz:-.5},'e'+i,t,.75,.42,.34);else if(q.ad==='er'||q.ad==='okcu'||q.ad==='asker'||q.ad==='bas')this.adimIzi(q,'e'+i,t,.5,.24,.14)}
  for(const m of this.ob)m.visible=d.yol===3&&Math.abs(m.userData.x-x)<38;
  // kayalar
  {const L=[];if(d.yol===3)for(const q of kayalar(S)){const h=zemin(q.x,9);if(Math.abs(q.x-x)<16)L.push({a:'y'+q.no,x:q.x,y:h+GECIT.yuvar.r*.92,r:GECIT.yuvar.r,d:q.x/GECIT.yuvar.r})}
   for(const o of d.ok)if(o.cins===4&&!o.bit)L.push({a:'e'+o.no,x:o.x,y:o.y-.02,r:.44,d:-o.x/.44});
   const kn={};this.kayaG.forEach((g,i)=>{const q=L[i];g.visible=!!q;if(!q)return;kn[q.a]=q;g.position.set(q.x,q.y+.05*Math.abs(Math.sin(q.x*1.7)),.1);g.scale.setScalar(q.r);g.rotation.z=q.a[0]==='y'?q.d*-1:q.d;if(Math.random()<dt*22)d.sac.at('toz',q.x+.2,q.y-q.r*.8,.2,.5,1)});
   for(const a in this.kn)if(!kn[a]){const q=this.kn[a];if(Math.abs(q.x-x)<14){d.sac.at('zirh',q.x,q.y,.2,-1,9);d.sac.at('zirh',q.x,q.y,.2,1,5);d.sac.at('toz',q.x,q.y-.2,.2,-1,8);this.kir&&this.kir(q.x)}}this.kn=kn}
  // çığ: önde yuvarlanan kar, ardından gelen gövde
  {const c=d.yol===3?S.cig:0,ac=c>0;if(ac){const h=zemin(c+.4,20);if(h>-50)this.cy=(this.cy??h)+(h-(this.cy??h))*Math.min(1,dt*7);for(const g of this.cig){const u=g.userData,s=1+.05*Math.sin(t*9+u.x*3);g.visible=true;g.position.set(c+u.x-1.7,(this.cy??3.6)-.25+.10*Math.sin(t*13+u.x),u.z);g.scale.set(u.s*s,u.h*(1+.06*Math.sin(t*11+u.x*2)),u.s);g.rotation.y=Math.PI/2+.05*Math.sin(t*7+u.z)}
    this.ct=(this.ct||0)+dt;while(this.ct>.016){this.ct-=.016;const y=(this.cy??3.6);d.sac.at('toz',c+Math.random()*.9,y+Math.random()*2.6,.6-Math.random()*2.4,1,1);if(Math.random()<.35)d.sac.at('kar',c+.4,y+.4+Math.random()*2.4,.3,1.3,1)}}
   else{this.cy=undefined;for(const g of this.cig)g.visible=false}}
  return f}
}

