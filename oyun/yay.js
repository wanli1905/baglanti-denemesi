// Meri'nin savaşı, görünüm: elindeki yay, uçan ışık okları, ışık kubbesi. Kural yok.
import * as THREE from 'three';
import {sert,ik} from './beden.js';import {U} from './gravur.js';
const v3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,ic=(a,b,t)=>a+(b-a)*t;
const X=v3(),Y=v3(),Z=v3(),H=v3(),P=v3(),T1=v3(),T2=v3(),DR=v3(0,-1,0),MT=new THREE.Matrix4();
/* oklar ve yay ipi: hepsi tek çizimde. tür 0 hızlı ok, 1 ışık oku, 2 ip */
export class Oklar{constructor(s,n=72){this.n=n;this.i=0;const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(1,1);g.index=q.index;g.attributes.position=q.attributes.position;
  this.a=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4);this.b=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4);for(const q of[this.a,this.b])q.setUsage(THREE.DynamicDrawUsage);g.setAttribute('a',this.a);g.setAttribute('b',this.b);
  this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{rk:U.uRk},vertexShader:'attribute vec4 a,b;varying vec2 v;varying float tp,o,L;void main(){v=position.xy+.5;tp=b.z;o=b.w;L=a.w;float c=cos(b.x),s=sin(b.x);vec2 p=vec2((position.x-.5)*a.w,position.y*b.y);gl_Position=projectionMatrix*viewMatrix*vec4(a.x+p.x*c-p.y*s,a.y+p.x*s+p.y*c,a.z,1.);}',
   fragmentShader:`uniform float rk;varying vec2 v;varying float tp,o,L;void main(){float y=abs(v.y-.5)*2.;vec3 mur=vec3(.10,.065,.05),isk=mix(vec3(1.,.975,.88),tp>.5?vec3(1.,.86,.46):vec3(.80,.97,1.),rk);
    if(tp>2.5){float u=v.x,uc=1.-(1.-u)*L/.20,w=uc>0.?(1.-clamp(uc,0.,1.))*.75:.17;if(y<w){vec3 c=uc>0.?mix(vec3(.80,.10,.10),mur,smoothstep(.45,.75,y/w)):mix(vec3(.34,.22,.13),mur,smoothstep(.3,.7,y/w));gl_FragColor=vec4(c,o*smoothstep(0.,.25,u));return;}float iz=(1.-y)*u*u;if(iz<.08)discard;gl_FragColor=vec4(mix(vec3(.30,.05,.05),vec3(.86,.20,.14),rk),iz*.85*o);return;}
    if(tp>1.5){float k=smoothstep(1.,.55,y);gl_FragColor=vec4(mix(mur,isk,step(y,.55)),k*o);return;}
    float g=step(.5,tp),u=v.x,uc=1.-(1.-u)*L/.17;            // uc: ok ucunun içinde 0..1
    float bas=(1.-clamp(uc,0.,1.))*mix(.62,.92,g),in1=step(0.,uc);
    float sap=mix(.15,.20,g),tuy=step(L*(1.-u),L*.98)*step(.62,1.-u)*0.;
    float w=in1>.5?bas:sap;float d=y/w;
    if(d<1.){vec3 c=mix(isk,mur,smoothstep(.62,.74,d));if(in1>.5)c=mix(c,vec3(.62,.07,.13),g*step(d,.40));gl_FragColor=vec4(c,o*smoothstep(0.,.35,u));return;}
    float iz=(1.-y)*u*u*mix(.55,1.,g);float cz=step(.52,fract((v.y*mix(5.,9.,g))+u*1.5));if(iz*cz<.06)discard;gl_FragColor=vec4(isk,min(1.,iz*1.25)*cz*o);}`}));
  this.m.frustumCulled=false;this.m.renderOrder=7;s.add(this.m)}
 bas(){this.i=0}
 koy(x,y,z,aci,boy,en,tur,o){if(this.i>=this.n)return;this.a.setXYZW(this.i,x,y,z,boy);this.b.setXYZW(this.i++,aci,en,tur,o)}
 cizgi(p,q,en,o){this.koy(q.x,q.y,(p.z+q.z)/2,Math.atan2(q.y-p.y,q.x-p.x),Math.hypot(q.x-p.x,q.y-p.y),en,2,o)}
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
  oklar.cizgi(T1,P,.020,this.v);oklar.cizgi(T2,P,.020,this.v);if(ger>.02){H.copy(P).addScaledVector(X,.74);oklar.koy(H.x,H.y,P.z+.03,Math.atan2(X.y,X.x),.80,ger>=1?.15:.10,ger>=1?1:0,1)}
  return this.v}}
/* ışık kubbesi: çizgileri ekrana değil küreye yapışık, içi boş */
export class Kubbe{constructor(s){this.u={o:{value:0},z:{value:0},v:{value:0},rk:U.uRk};this.m=new THREE.Mesh(new THREE.SphereGeometry(1,48,24,0,Math.PI*2,0,Math.PI/2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:this.u,vertexShader:'varying vec3 n,p;void main(){p=position;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec3 n,p;uniform float o,z,v,rk;void main(){float k=1.-abs(n.z),a=atan(p.z,p.x);float c=step(.60,fract(p.y*15.+z*.35)),d=step(.80,fract(a*10.+p.y*2.))*step(.35,fract(p.y*5.-z*.2));float t=max(pow(k,2.4)*1.15,max(c*k*.85,d*.30))+v*.6;if(p.y>o*1.08)discard;float ke=smoothstep(.10,.0,abs(p.y-o))*step(o,.99);vec3 r=mix(mix(vec3(1.,.965,.86),vec3(.62,.95,1.),rk*(1.-ke)),vec3(.14,.09,.07),step(.90,k));gl_FragColor=vec4(r,clamp(t+ke,0.,.92)*min(1.,o*3.));}'}));this.m.frustumCulled=false;this.m.renderOrder=6;this.m.visible=false;s.add(this.m)}
 guncelle(k,dt,R){this.m.visible=!!k;if(!k)return;this.m.position.set(k.x,k.y,-.25);this.m.scale.setScalar(R);this.u.z.value+=dt;this.u.o.value=k.t<.5?k.t*2:Math.min(1.1,(k.s-k.t)*3.4);this.u.v.value=k.v=Math.max(0,(k.v||0)-dt*4)}}
