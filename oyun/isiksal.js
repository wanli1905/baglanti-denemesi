// Işık izi: Meri'nin ışığı değen düşmanın arkasında duran ışınlar. İnce yay eksildikçe süre azalır; sönmeden kılıç değerse patlar. Kural yok.
import * as THREE from 'three';import {U} from './gravur.js';
export class Hale{constructor(s,n=4){this.l=Array.from({length:n},()=>{const u={k:{value:1},t:{value:0},o:{value:0},rk:U.uRk},m=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,
   vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 q;uniform float k,t,o,rk;void main(){float r=length(q),a=atan(q.y,q.x)/6.28318+.5;vec3 isk=mix(vec3(1.,.975,.88),vec3(1.,.84,.40),rk),mur=vec3(.11,.07,.05),bor=vec3(.55,.06,.12);
    float R=.80,d=abs(r-R),h=1.-a;                       // ince yay: saat gibi eksilir
    if(d<.020&&h<k){gl_FragColor=vec4(d>.010?mur:mix(bor,isk,step(.30,k)),o);return;}
    float n=26.,w0=(a+t*.010)*n,i=floor(w0),f=abs(fract(w0)-.5)*2.,uz=fract(sin(i*12.9898)*43758.5);
    float ic=.40,dis=.50+.24*uz;if(r<ic||r>dis)discard;float w=.30*(1.-(r-ic)/(dis-ic))+.05;if(f>w)discard;gl_FragColor=vec4(f>w*.62?mur:isk,o*.95);}`}));
   m.visible=false;m.frustumCulled=false;m.renderOrder=1;m.userData=u;s.add(m);return m})}
 /* L: [x,y,z,boy,kalan 0..1] */
 guncelle(L,dt,t,kam){this.l.forEach((m,i)=>{const q=L[i],u=m.userData;u.o.value+=((q?1:0)-u.o.value)*Math.min(1,dt*(q?16:12));m.visible=u.o.value>.03;if(!q||!m.visible)return;const son=q[4]<.27?.78+.22*Math.sin(t*26):1;m.position.set(q[0],q[1],q[2]);m.scale.setScalar(q[3]*(1+.03*Math.sin(t*6)));m.quaternion.copy(kam.quaternion);u.k.value=q[4];u.t.value=t;u.o.value=Math.min(u.o.value,son)})}}
