// Şifa halkası: yerde duran ışıklı halka. Yapraklar halkanın üstünde ağır ağır döner.
import * as THREE from 'three';import {EFD,EFG,KAR} from './gravur.js';
export class SifaHalka{constructor(s){this.u={ed:EFD,z:{value:0},o:{value:0},v:{value:0},m:{value:0}};
  this.a=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({...KAR,side:THREE.DoubleSide,uniforms:this.u,vertexShader:'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:EFG+`varying vec2 q;uniform float z,o,v,m;void main(){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x);vec3 ic=mix(vec3(.10,.62,.26),vec3(.16,.42,.80),m),ak=mix(vec3(.86,1.,.62),vec3(.80,.95,1.),m);
    float n=dk(q*.45+.5,vec2(0.));float h=exp(-pow((r-.90)/.035,2.))+.55*exp(-pow((r-.72)/.018,2.));
    float u=mod(a+z*.35,.5236)-.2618,y=(r-.81)/.085;float yp=smoothstep(.16,.0,abs(u)/max(.02,1.-y*y))*step(abs(y),1.);
    float L=(h*(.7+.6*n)+yp*.9+smoothstep(1.,.1,r)*.16*(.5+n)+v*.5*(1.-r))*o;vec3 c=mix(ic,ak,clamp(L*.9,0.,1.));float al=min(.85,L);gl_FragColor=vec4(c*al*1.15,al*.55);}`}));
  this.a.rotation.x=-Math.PI/2;this.a.frustumCulled=false;this.a.renderOrder=2;this.a.visible=false;s.add(this.a);
  this.b=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,40,1,true),new THREE.ShaderMaterial({...KAR,side:THREE.DoubleSide,uniforms:this.u,vertexShader:'varying vec2 w;void main(){w=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:EFG+`varying vec2 w;uniform float z,o,v,m;void main(){float n=dk(vec2(.5+.4*sin(w.x*18.8+z*.3),.5+.4*cos(w.x*12.6-z*.2)),vec2(0.));float L=pow(1.-w.y,2.6)*(.16+.34*n)*o*(1.+v);vec3 c=mix(vec3(.45,.95,.45),vec3(.45,.80,1.),m);gl_FragColor=vec4(c*L,L*.25);}`}));
  this.b.frustumCulled=false;this.b.renderOrder=6;this.b.visible=false;s.add(this.b)}
 guncelle(k,dt,R,m){this.a.visible=this.b.visible=!!k;if(!k)return;const u=this.u;u.z.value+=dt;u.m.value=m?1:0;u.o.value=Math.min(1,(k.s-k.t)*3)*Math.min(1,k.t*1.6);u.v.value=k.p=Math.max(0,(k.p||0)-dt*1.8);this.a.position.set(k.x,k.y+.06,0);this.a.scale.setScalar(R);this.b.position.set(k.x,k.y+.55,0);this.b.scale.set(R*.9,1.1,R*.9)}}
