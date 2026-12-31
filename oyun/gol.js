// Göl: yontulmuş iskele, dalgalı su, saldırı dalgası, sudaki gölge, fırtına, buluşma adası
import * as THREE from 'three';
import {gravur,U} from './gravur.js';import {M} from './sahne.js';import {GOL,BULUS} from './kural.js';
const v3=(...a)=>new THREE.Vector3(...a),sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,ic=(a,b,t)=>a+(b-a)*t,yum=u=>{u=sik(u);return u*u*(3-2*u)};
export const SUY=-1.15;
const yuk=(x,z,t,g)=>g*(.52*Math.sin(x*.62+t*1.15+z*.21)+.34*Math.sin(x*1.31-t*1.55+z*.47)+.26*Math.sin(z*.93+t*.9-x*.18)+.14*Math.sin(x*2.7+t*2.3+z*1.3));
export class Gol{
 constructor(S){this.S=S;const g=this.g=new THREE.Group(),b=this.ada=new THREE.Group();S.s.add(g,b);g.visible=b.visible=false;this.f=0;this.su=0;let h=null;const K=(...a)=>{const q=S.koy(...a);h.add(q);return q};
  const tahta=gravur({renk:0xb39a78,ton:[1.20,.92,.66]}),kaya=S.tas2;this.parca=[];h=g;
  for(let i=0;i<14;i++){const x=GOL.p0+.9+i*1.8,q=K('iskele',x,0,0,[1,1,i%3===1?.97:1],i%2?Math.PI:0,tahta);q.userData={x,d:GOL.del.some(([a,c])=>x>a&&x<c),y:0,w:i%2?-1:1,r:q.rotation.y};this.parca.push(q)}
  // kıyı ve göldeki kayalar
  K('kaya3',193.6,-1.0,-2.2,[1.25,1.0,1.5],.8,kaya);K('kaya3',191.4,-.6,1.6,[1.1,.8,1.1],2.6,kaya);K('kaya2',195.6,-.9,-2.6,1.1,1,kaya);K('stel',195.2,-.05,-2.1,.72,.35,S.tas);K('kaya1',224.4,-1.3,-3.4,1.5,.4,kaya);K('kaya3',228.6,-2.2,-9,[1.2,1.5,1.2],1.9,kaya);
  K('kaya3',202.0,-2.6,-17,[1.5,1.2,1.3],2.2,kaya,false);K('kaya2',216.8,-1.8,-13.5,1.9,2.0,kaya,false);
  K('kaya3',196,-3,-38,[5.2,2.3,3.4],.5,S.tas,false);K('kaya3',206,-3.2,-41,[4.6,1.9,3.4],2.8,S.tas,false);K('kule',199.5,.8,-39,[1.0,.9,1.0],.2,S.tas,false);K('sur',204,.6,-40,[.62,.62,1],0,S.tas,false);      // karşıdaki ada
  const on=gravur({renk:0x3a3028});K('kaya1',200.4,-2.0,5.0,1.0,1.4,on,false);K('kaya2',217.4,-1.9,5.2,.95,2.4,on,false);
  // buluşma: iki taş kıyı, ortada suya gömülen geçit
  h=b;const m=BULUS.m;this.gecit=null;for(let i=-4;i<=4;i++){const q=K('zemin',m+i*6,0,0,1,0);if(!i)this.gecit=q;else K('zemin',m+i*6,-3.3,-.12,1,0,S.koyu)}
  K('kule',m-15,-.3,-7.6,[.95,.8,.95],0);K('sutun',m-9.6,0,-3.4,[1.05,.62,1.05],1);K('kaya1',m-7.4,0,-2.7,.85,2);K('kaya3',m-12,-.6,-5.6,[1.0,1.0,1.0],1.3);K('stel',m-5.6,0,-2.3,.80,.16);
  K('sur',m+14.5,-.3,-7.4,[.8,.62,1],0);K('sutun',m+6.4,0,-3.2,[1.05,1.12,1.05],2);K('sutun',m+10.8,0,-3.6,[1.05,.45,1.05],3);K('kaya2',m+8.4,0,-2.6,.8,.4);K('kaya3',m+18,-.5,-4.8,[1.1,1.4,1.1],2.4);
  this.mangal=[];for(const x of[m-4.4,m+4.9]){K('mangal',x,0,-2.0,.9,x,S.tunc);S.ates(x,1.29,-2.0);this.mangal.push(S.alev[S.alev.length-1])}
  // su: yakında dalgalı örgü, uzakta düz
  const X=60,Z=36,dz=i=>ic(7.5,-62,(i/Z)**1.7);this.X=X;this.Z=Z;const p=new Float32Array((X+1)*(Z+1)*3),ix=[];for(let j=0;j<=Z;j++)for(let i=0;i<=X;i++){p.set([(i/X-.5)*(46+j*1.7),0,dz(j)],(j*(X+1)+i)*3);if(i<X&&j<Z){const a=j*(X+1)+i;ix.push(a,a+1,a+X+1,a+1,a+X+2,a+X+1)}}
  const geo=this.geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(p,3));geo.setIndex(ix);geo.computeVertexNormals();
  this.uS={uS0:{value:SUY},uGen:{value:.1},uKop:{value:0}};
  this.smal=gravur({renk:0xbfae8e,ton:[.46,1.06,1.10],ekU:this.uS,ek:`{float kb=(vDP.y-uS0)/max(uGen,.01);float n=sin(vDP.x*3.1+sin(vDP.z*2.3+uZaman)*1.3)*sin(vDP.z*4.7-uZaman*1.1+vDP.x)*.5+.5;float kp=smoothstep(.62,.80,kb*.72+n*.36-.10+uKop*.34);float cu=smoothstep(.2,-.9,kb);diffuseColor.rgb*=mix(1.,.42,cu*.8);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.5,1.44,1.3),kp*smoothstep(-34.,-4.,vDP.z)*smoothstep(.25,.6,abs(fract(vDP.z*2.4+.5*sin(vDP.x*1.7)+.2*sin(vDP.x*5.))-.5)*2.+kp*.25));}`});
  this.sm=new THREE.Mesh(geo,this.smal);this.sm.frustumCulled=false;this.sm.receiveShadow=true;S.s.add(this.sm);
  const uz=this.uz=new THREE.Mesh(new THREE.PlaneGeometry(420,70),gravur({renk:0xcbbb9b,ton:[.50,1.04,1.10]}));uz.rotation.x=-Math.PI/2;uz.position.set(0,SUY-.05,-96.5);S.s.add(uz);this.sm.visible=uz.visible=false;
  // saldırı dalgası
  const dm=gravur({renk:0xd9caa9,ton:[.62,1.06,1.10],iki:true,ek:'{float kp=smoothstep(1.02,1.45,vBag.y+.20*sin(vBag.z*7.+vBag.x*5.)+.10*sin(vBag.z*19.));float ci=smoothstep(.45,.90,abs(fract(vBag.z*4.4+.35*sin(vBag.y*3.)+vBag.x*.3)-.5)*2.);diffuseColor.rgb=mix(diffuseColor.rgb*(.62-.34*ci),vec3(1.30,1.25,1.12)*(1.-.74*ci),kp);}'});
  this.dal=[0,1,2].map(()=>{const q=new THREE.Group();M.c_dalga.scene.traverse(o=>{if(o.isMesh){const w=new THREE.Mesh(o.geometry,dm);w.castShadow=w.receiveShadow=true;w.frustumCulled=false;q.add(w)}});q.visible=false;S.s.add(q);return q});
  // sudaki gölge: tahtaların arasından görünen kıvrım
  this.iz={value:0};this.gm=new THREE.Mesh(new THREE.PlaneGeometry(3.6,3.1).rotateX(-Math.PI/2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{a:this.iz,k:{value:0},t:U.uZaman},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 v;uniform float a,k,t;void main(){float r=length(v),an=atan(v.y,v.x);if(r>1.)discard;float s=fract(an/6.2832+r*1.5-t*.45);float kol=smoothstep(.42,.30,abs(s-.5)*2.*.9+r*.1)*smoothstep(1.,.75,r);float hal=smoothstep(.10,.03,abs(r-.86-.03*sin(an*9.+t*5.)));
   vec3 c=mix(vec3(1.,.97,.88),vec3(.10,.06,.05),kol);c=mix(c,vec3(.62,.06,.12),max(hal,k*(1.-kol)*.8));float al=max(kol*.85,hal)+.30*smoothstep(1.,.2,r);gl_FragColor=vec4(c,al*a);}`}));this.gm.renderOrder=3;this.gm.visible=false;S.s.add(this.gm);
  // yağmur
  {const n=360,q=new Float32Array(n*6),f=new Float32Array(n*2);let s=17;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<n;i++){const x=(r()-.5)*26,y=r()*13,z=-9+r()*13;q.set([x,y,z,x,y,z],i*6);f.set([0,1],i*2)}const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(q,3));ge.setAttribute('u',new THREE.BufferAttribute(f,1));
   this.ym=new THREE.LineSegments(ge,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:U.uZaman,f:{value:0},m:{value:v3()}},vertexShader:'attribute float u;uniform float t,f;uniform vec3 m;varying float a;void main(){vec3 p=position;p.y=mod(p.y-t*15.,13.)-2.5;p.x=mod(p.x-t*3.4-m.x,26.)-13.+m.x;p.x+=u*.13;p.y+=u*.60;a=f*(.25+.45*u);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',fragmentShader:'varying float a;void main(){gl_FragColor=vec4(.10,.075,.06,a);}'}));this.ym.frustumCulled=false;this.ym.renderOrder=6;this.ym.visible=false;S.s.add(this.ym)}
 }
 /* n: 0 kapalı, 2 göl, 3 ada */
 ac(n){this.n=n;this.g.visible=n===2;this.ada.visible=n===3;this.sm.visible=this.uz.visible=n>1;this.f=this.hf=0;this.su=0;this.ym.visible=n===2;this.gm.visible=false;for(const q of this.dal)q.visible=false;for(const q of this.parca){q.position.y=0;q.rotation.set(0,q.userData.r,0);q.visible=true;q.userData.t=0}this.gecit.position.y=0;for(const a of this.mangal)a.m.visible=n===3}
 yuz(x,z){return SUY+this.su+yuk(x,z,this.t||0,this.gen||.1)}
 guncelle(e,dt,t,kx,gor){if(!this.n)return;this.t=t;const S=this.S,f=this.f+=((this.hf||0)-this.f)*Math.min(1,dt*.7);const g=this.gen=(this.n===3?.055+.10*Math.sin(Math.PI*sik(e.tir||0)):.11+.23*f);
  if(this.n===3){this.su=yum(e.tir||0)*.72;this.gecit.position.y=-yum((e.tir||0)*1.15)*1.7}
  this.uS.uS0.value=SUY+this.su;this.uS.uGen.value=g;this.uS.uKop.value=this.n===3?(e.tir>0?Math.sin(Math.PI*sik(e.tir)):0):f*.5;
  const a=this.geo.attributes.position,X=this.X,Z=this.Z,ox=Math.round(kx/.8)*.8;this.sm.position.set(ox,0,0);for(let k=0;k<a.count;k++){const z=a.getZ(k),so=z<-34?1-sik((-34-z)/24):1;a.setY(k,SUY+this.su+yuk(a.getX(k)+ox,z,t,g)*so)}a.needsUpdate=true;this.geo.computeVertexNormals();this.uz.position.x=kx;
  // kırılan tahtalar
  if(this.n===2)for(const q of this.parca){const u=q.userData;if(!u.d)continue;const kr=e.faz>=2&&(e.d!=='kalk'||e.st>.9);if(kr){u.t+=dt;const k=u.t;q.position.y=-Math.min(5,2.2*k*k+.3*k);q.rotation.z=u.w*Math.min(1.1,k*1.5);q.rotation.x=.4*Math.min(1,k);q.visible=k<1.6}}
  // dalga
  this.dal.forEach((q,i)=>{const d=e.dalga&&e.dalga[i];q.visible=!!d&&this.n===2;if(!q.visible)return;const b=sik((d.t??1)*3,.15);q.position.set(d.x-d.yon*.35,-.62+.5*b,-.75);q.rotation.y=d.yon>0?0:Math.PI;q.scale.set(1.0,1.22*b,.78)});
  // gölge
  const al=e.d==='alti'&&this.n===2;this.iz.value+=((al?gor:0)-this.iz.value)*Math.min(1,dt*(al?9:14));this.gm.visible=this.iz.value>.01;if(al)this.gm.position.set(e.ax??e.hx,.035,.15);this.gm.material.uniforms.k.value=al&&(e.st>.001)&&e.kab?1:0;
  this.ym.material.uniforms.f.value=f;this.ym.material.uniforms.m.value.x=kx;this.ym.visible=this.n===2&&f>.02;
  S.firtina(this.n===3?0:f*.8+.10,this.n===3)}
}
