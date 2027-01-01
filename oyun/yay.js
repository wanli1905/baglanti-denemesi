// Meri'nin savaşı, görünüm: elindeki yay, uçan ışık okları, ışık kubbesi. Kural yok.
import * as THREE from 'three';
import {sert,ik} from './beden.js';import {EFD,EFG,KAR} from './gravur.js';
const v3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,ic=(a,b,t)=>a+(b-a)*t;
const X=v3(),Y=v3(),Z=v3(),H=v3(),P=v3(),T1=v3(),T2=v3(),DR=v3(0,-1,0),MT=new THREE.Matrix4();
/* oklar ve yay ipi: hepsi tek çizimde. tür 0 hızlı ok, 1 ışık oku, 2 ip */
export class Oklar{constructor(s,n=72){this.n=n;this.i=0;const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(1,1);g.index=q.index;g.attributes.position=q.attributes.position;
  this.a=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4);this.b=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4);for(const q of[this.a,this.b])q.setUsage(THREE.DynamicDrawUsage);g.setAttribute('a',this.a);g.setAttribute('b',this.b);
  this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({...KAR,side:THREE.DoubleSide,uniforms:{ed:EFD},vertexShader:'attribute vec4 a,b;varying vec2 v;varying float tp,o,L;void main(){v=position.xy+.5;tp=b.z;o=b.w;L=a.w;float c=cos(b.x),s=sin(b.x);vec2 p=vec2((position.x-.5)*a.w,position.y*b.y*(tp<1.5?2.1:1.));if(tp<1.5)p.x+=(position.x+.5)*.10;gl_Position=projectionMatrix*viewMatrix*vec4(a.x+p.x*c-p.y*s,a.y+p.x*s+p.y*c,a.z,1.);}',
   fragmentShader:EFG+`varying vec2 v;varying float tp,o,L;void main(){float y=abs(v.y-.5)*2.,u=v.x;
    if(tp>3.5){gl_FragColor=vec4(vec3(.34,.27,.20)*o,o);return;}                                      // düşman yayının ipi
    if(tp>2.5){float uc=1.-(1.-u)*L/.20,w=uc>0.?(1.-clamp(uc,0.,1.))*.75:.15;   // düşman oku: gerçek sap ve uç, arkasında kızıl kor
     float f=dk(vec2(1.-u,.72+(v.y-.5)*.55),vec2(0.,1.)),L2=(f*.9+(1.-y)*(1.-y)*.35)*u*u;vec3 iz=mix(vec3(.55,.06,.04),vec3(1.,.42,.16),L2);float al=L2*.8*o;vec4 r=vec4(iz*al,al*.8);
     float m=smoothstep(w,w*.72,y)*smoothstep(0.,.25,u)*o;float g=.55+.45*(v.y-.5)/max(w,.01);vec3 c=uc>0.?mix(vec3(.45,.05,.04),vec3(1.,.38,.20),g):mix(vec3(.16,.09,.05),vec3(.52,.34,.19),g);gl_FragColor=mix(r,vec4(c,1.)*1.,m);return;}
    if(tp>1.5){float k=1.-y*y;gl_FragColor=vec4(vec3(.86,.96,1.)*k*o,k*o*.9);return;}                // yay ipi
    float g=step(.5,tp);vec3 rk=mix(vec3(.30,.74,1.),vec3(1.,.66,.20),g);                            // ışık oku: akkor öz, arkasında akan ışık
    float bas=smoothstep(.16,.0,(1.-u)*L/1.6),w=mix(.10,.12,g)+mix(.10,.16,g)*bas*smoothstep(1.,.86,u);w*=.35+.65*u;float oz=exp(-pow(y/w,2.)*1.6)*smoothstep(0.,.55,u)*smoothstep(1.,.97,u);
    float f=dk(vec2((1.-u)*.95,.74+(v.y-.5)*.62),vec2(0.,1.));float h=pow(max(0.,1.-y),2.2)*u*u*smoothstep(1.,.93,u);float q=oz+(f*.85*(1.-y)+h*.55);
    vec3 c=mix(rk*vec3(.7,.75,.85),rk,smoothstep(.1,.5,q));c=mix(c,vec3(1.,.99,.94),smoothstep(.7,1.3,q));float al=clamp(q*.95,0.,.94)*o;gl_FragColor=vec4(c*al+rk*q*.2*o,al);}`}));
  this.m.frustumCulled=false;this.m.renderOrder=7;s.add(this.m)}
 bas(){this.i=0}
 koy(x,y,z,aci,boy,en,tur,o){if(this.i>=this.n)return;this.a.setXYZW(this.i,x,y,z,boy);this.b.setXYZW(this.i++,aci,en,tur,o)}
 cizgi(p,q,en,o,tur=2){this.koy(q.x,q.y,(p.z+q.z)/2,Math.atan2(q.y-p.y,q.x-p.x),Math.hypot(q.x-p.x,q.y-p.y),en,tur,o)}
 bit(){for(let i=this.i;i<this.n;i++)this.a.setXYZW(i,0,-99,0,0);this.a.needsUpdate=this.b.needsUpdate=true}}
/* yay: atış başlayınca tabletin ışığından belirir, savaş bitince söner */
export class Yay{constructor(s){this.g=sert('yay',{renk:0xf3e2bf});this.g.visible=false;s.add(this.g);this.v=0;this.uc=[v3(-.185,.59),v3(-.185,-.59)]}
 /* m: Meri bedeni, k: durumu. Kolları yaya götürür, ipi çizer. */
 guncelle(m,k,dt,oklar){const ger=k.ger||0,at=k.atT??9,ac=(ger>0||at<1.25)&&['yer','hava'].includes(k.d);this.v+=((ac?1:0)-this.v)*Math.min(1,dt*(ac?22:9));this.g.visible=this.v>.04;if(this.v<.04)return 0;
  const K=m.K,a=k.nis||0,D=m.dis.position,yon=k.yon;X.set(yon*Math.cos(a),Math.sin(a),0);Z.set(0,0,yon);Y.crossVectors(Z,X);
  const tep=at<.18?1-at/.18:0;H.copy(D).addScaledVector(X,.50-.05*tep);H.y+=1.34;H.z+=.02;ik(K.LeftArm,K.LeftForeArm,K.LeftHand,H,this.v,DR);
  P.copy(D).addScaledVector(X,ic(.30,-.10,ger));P.y+=1.34+.05*ger;P.z+=.12;if(ger<=0)P.lerp(T1.copy(D).setY(D.y+1.02).addScaledVector(X,.12),sik((at-.25)*3));ik(K.RightArm,K.RightForeArm,K.RightHand,P,this.v,DR);
  m.dis.updateMatrixWorld(true);K.LeftHand.getWorldPosition(this.g.position);this.g.position.addScaledVector(X,.04);this.g.position.z+=.05;MT.makeBasis(X,Y,Z);this.g.quaternion.setFromRotationMatrix(MT);const e=1+.42*ger-.18*tep,b=.94*ic(.5,1,this.v);this.g.scale.set(b*e,b*(1-.05*ger),b);this.g.updateMatrixWorld(true);
  for(const q of this.g.children)q.material.userData.u.uParla.value=.30+.62*(1-this.v)+.16*ger+.4*tep;
  this.g.localToWorld(T1.copy(this.uc[0]));this.g.localToWorld(T2.copy(this.uc[1]));if(ger>0.02){K.RightHand.getWorldPosition(P);P.addScaledVector(X,.05);P.z=T1.z}else P.addVectors(T1,T2).multiplyScalar(.5).addScaledVector(X,at<.3?Math.sin(at*90)*.05*(1-at/.3):0);
  const ip=this.dus?4:2;oklar.cizgi(T1,P,.020,this.v,ip);oklar.cizgi(T2,P,.020,this.v,ip);if(ger>.02){H.copy(P).addScaledVector(X,.74);oklar.koy(H.x,H.y,P.z+.03,Math.atan2(X.y,X.x),.80,this.dus?.13:ger>=1?.15:.10,this.dus?3:ger>=1?1:0,1)}
  return this.v}}
/* ışık kubbesi: kenarı parlak, yüzünde yavaşça akan ışık, içi boş */
export class Kubbe{constructor(s){this.u={ed:EFD,o:{value:0},z:{value:0},v:{value:0}};this.m=new THREE.Mesh(new THREE.SphereGeometry(1,48,24,0,Math.PI*2,0,Math.PI/2),new THREE.ShaderMaterial({...KAR,uniforms:this.u,vertexShader:'varying vec3 n,p;void main(){p=position;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:EFG+'varying vec3 n,p;uniform float o,z,v;void main(){if(p.y>o*1.08)discard;float k=1.-abs(n.z);float q=dk(vec2(.5+.34*sin(p.x*1.6+z*.21),.5+.34*sin(p.y*2.1-z*.27)),vec2(0.)),q2=dk(vec2(.5+.36*sin(p.x*2.7-z*.17+2.),.5+.36*cos(p.y*3.3+z*.19)),vec2(0.));float ak=smoothstep(.25,.85,q*.7+q2*.6);float ke=exp(-pow((p.y-o)/.06,2.))*step(o,.99),tb=smoothstep(.14,.0,p.y)*.35;float L=pow(k,2.2)*.95+ak*(.07+.30*k)+tb+v*.55*(.4+.6*ak)+ke;vec3 c=mix(vec3(.28,.66,1.),vec3(.95,1.,1.),smoothstep(.35,1.,L));float al=clamp(L*.8,0.,.85)*min(1.,o*3.);gl_FragColor=vec4(c*al+vec3(.25,.55,.9)*L*.15*min(1.,o*3.),al);}'}));this.m.frustumCulled=false;this.m.renderOrder=6;this.m.visible=false;s.add(this.m)}
 guncelle(k,dt,R){this.m.visible=!!k;if(!k)return;this.m.position.set(k.x,k.y,-.25);this.m.scale.setScalar(R);this.u.z.value+=dt;this.u.o.value=k.t<.5?k.t*2:Math.min(1.1,(k.s-k.t)*3.4);this.u.v.value=k.v=Math.max(0,(k.v||0)-dt*4)}}
