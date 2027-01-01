// Sürünün görünüşü: taş erler, okçular, sürü başı, kırılan taş parçaları, kaya dişleri, ışık taneleri. Kural yok.
import * as THREE from 'three';
import {Beden,sert,kalkanKur,parcali} from './beden.js';import {gravur,U} from './gravur.js';import {M} from './sahne.js';import {Yay} from './yay.js';import {DALGA,ERT,OKT,ERS,OKS} from './suru.js';import {zemin} from './kural.js';
const v3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,ic=(a,b,t)=>a+(b-a)*t,yum=u=>{u=sik(u);return u*u*(3-2*u)};
const MT=new THREE.Matrix4(),M2=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=v3(),W=v3();
/* taş er: bazalt; çatlakları ve göğüs yazısı uyanınca kızarır */
const TASEK=`{vec3 p=vBag;float n=sin(p.x*23.+2.*sin(p.y*17.))*sin(p.y*19.+1.7*sin(p.z*21.))*.5+.5;diffuseColor.rgb*=mix(.80,1.10,n);
 float yo=smoothstep(.25,.9,vDN.y)*smoothstep(.45,.75,sin(p.x*31.+p.z*27.)*.5+.5*n+.25);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.98,.62),yo*.55*uRk);}`;
/* kızaran yerler modelin köşe renginden okunur (r: oyuk, g: göz) */
const KOR={uKor:{value:0}},KORS=`{float ko=uKor*(.75+.25*sin(uZaman*9.+vDP.x*3.));vec3 ates=mix(vec3(.62,.07,.05),vec3(1.,.55,.20),clamp(ko*.8,0.,1.));son=mix(son,ates,clamp(vKor.r*ko+vKor.g*(.55+ko*.45),0.,1.)*mix(.55,1.,uRk));son*=1.-.72*vKor.r*(1.-clamp(ko,0.,1.));}`;
function tasMal(){const m=gravur({karakter:true,koyu:.92,renk:0xc2b79e,ton:[.80,.95,1.10],iki:true,ek:TASEK,son:'',ekU:{uKor:{value:0}}}),eski=m.onBeforeCompile,an=m.customProgramCacheKey();
 m.onBeforeCompile=s=>{eski(s);const g=s.fragmentShader;s.fragmentShader=g.replace('c1=vBag.y+.035*sin(vBag.x*9.)+.22*vBag.x;c2=(vBag.x+vBag.z)*.7-vBag.y*.6;','{vec3 q=floor(N*1.7+.5);float w=q.x*1.3+q.y*2.1+q.z*.7;c1=(vBag.x+vBag.z*.6)*cos(w)+vBag.y*sin(w);c2=vBag.y*cos(w)-(vBag.x+vBag.z*.6)*sin(w);}').replace('clamp((k-.16)*1.05,0.,.78)','clamp((k-.28)*1.,0.,.66)').replace('clamp((k-.52)*1.35,0.,.72)','clamp((k-.66)*1.35,0.,.6)');s.vertexShader=s.vertexShader.replace('varying vec3 vBag;','attribute vec3 kor;varying vec3 vKor;varying vec3 vBag;').replace('vBag=position;','vBag=position;vKor=kor;');
  s.fragmentShader=s.fragmentShader.replace('uniform float uBordo','varying vec3 vKor;uniform float uBordo').replace('vec3 uzak=mix(vec3(.80,.735,.62)',KORS+'\n vec3 uzak=mix(vec3(.80,.735,.62)')};
 m.customProgramCacheKey=()=>an+'tas';return m}
const korVer=g=>{if(!g.attributes.kor){const c=g.attributes.color,n=g.attributes.position.count,a=new Float32Array(n*3);if(c)for(let i=0;i<n;i++){a[i*3]=c.getX(i);a[i*3+1]=c.getY(i);a[i*3+2]=c.getZ(i)}g.setAttribute('kor',new THREE.BufferAttribute(a,3));if(c)g.deleteAttribute('color')}return g};
/* okçu ve sürü başı tek parçadır; kumaş, deri, tunç rengi köşelerden gelir */
const renkli=()=>{const m=gravur({karakter:true,koyu:1.15,ton:[1.04,.98,.92]}),eski=m.onBeforeCompile,an=m.customProgramCacheKey();m.vertexColors=true;
 m.onBeforeCompile=s=>{eski(s);s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','float pr=dot(vColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb*=.12+.92*sqrt(pr);').replace('vec3 uzak=mix(vec3(.80,.735,.62)','{vec3 h=pow(vColor.rgb/max(max(vColor.r,vColor.g),max(vColor.b,.02)),vec3(.32));son*=mix(vec3(1.),h*1.06,.25+.70*uRk);}\n vec3 uzak=mix(vec3(.80,.735,.62)').replace('clamp((k-.16)*1.05,0.,.78)','clamp((k-.26)*1.05,0.,.70)')};
 m.customProgramCacheKey=()=>an+'renkli';return m};
const AD=(a,b)=>M[a]?a:b;
/* kemik grupları: er bu parçalara kırılır */
const PARCA=[['Head','Neck'],['Spine2','Spine1','LeftShoulder','RightShoulder'],['Hips','Spine'],['LeftArm'],['LeftForeArm','LeftHand'],['RightArm'],['RightForeArm','RightHand'],['LeftUpLeg'],['LeftLeg','LeftFoot','LeftToeBase'],['RightUpLeg'],['RightLeg','RightFoot','RightToeBase']];
function kir(govde){const g=govde.geometry,sk=govde.skeleton,ix=g.index.array,P=g.attributes.position,N=g.attributes.normal,K=g.attributes.kor,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,ad=sk.bones.map(b=>b.name.replace(/^mixamorig:?/,'')),gr=ad.map(a=>{let i=PARCA.findIndex(p=>p.includes(a));if(i<0)i=a.startsWith('LeftHand')?4:a.startsWith('RightHand')?6:a.startsWith('Head')?0:1;return i}),L=PARCA.map(()=>[]);
 const bas=i=>{let u=0,w=-1;for(let k=0;k<4;k++){const q=sw.getComponent(i,k);if(q>w){w=q;u=si.getComponent(i,k)}}return gr[u]};
 for(let i=0;i<ix.length;i+=3){const a=bas(ix[i]),b=bas(ix[i+1]),c=bas(ix[i+2]);L[a===b||a===c?a:b].push(ix[i],ix[i+1],ix[i+2])}
 return L.map((l,i)=>{if(l.length<9)return null;const b=ad.indexOf(PARCA[i][0]),I=sk.boneInverses[b],e=new Map(),p=[],n=[],k=[],x=[];MT.copy(govde.bindMatrix).premultiply(I);M2.makeScale(.01,.01,.01).multiply(MT);
  for(const q of l){if(!e.has(q)){e.set(q,e.size);V.fromBufferAttribute(P,q).applyMatrix4(M2);p.push(V.x,V.y,V.z);V.fromBufferAttribute(N,q).transformDirection(M2);n.push(V.x,V.y,V.z);k.push(K?K.getX(q):0,K?K.getY(q):0,0)}x.push(e.get(q))}
  const t=new THREE.BufferGeometry();t.setAttribute('position',new THREE.Float32BufferAttribute(p,3));t.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));t.setAttribute('kor',new THREE.Float32BufferAttribute(k,3));t.setIndex(x);t.computeBoundingSphere();return{g:t,b:PARCA[i][0]}}).filter(Boolean)}
class Yigin{constructor(s,mal,n=33){this.l=Array.from({length:n},()=>{const m=new THREE.Mesh(new THREE.BufferGeometry(),mal);m.visible=false;m.matrixAutoUpdate=false;m.frustumCulled=false;m.castShadow=false;m.userData={t:9};s.add(m);return m});this.i=0}
 sil(){for(const m of this.l)m.visible=false}
 at(beden,parca,yon,guc){beden.dis.updateMatrixWorld(true);for(const{g,b}of parca){const m=this.l[this.i++%this.l.length],u=m.userData;m.geometry=g;u.b0=(u.b0||new THREE.Matrix4()).copy(beden.K[b].matrixWorld).multiply(M2.makeScale(100,100,100));u.c=(u.c||v3()).copy(g.boundingSphere.center).applyMatrix4(u.b0);u.p=(u.p||v3()).copy(u.c);u.r=g.boundingSphere.radius*.42;const r=Math.random;u.v=(u.v||v3()).set(yon*(1.2+r()*2.6)*guc+(r()-.5)*1.4,(r()*3.2+1.0)*guc,(r()-.45)*2.2);u.e=(u.e||v3()).set(r()-.5,r()-.5,r()-.5).normalize();u.w=(r()-.5)*13;u.a=0;u.t=0;u.o=1.25+r()*.7;m.visible=true;this.yaz(m)}}
 yaz(m){const u=m.userData;m.matrix.makeTranslation(u.p.x,u.p.y,u.p.z).multiply(M2.makeRotationAxis(u.e,u.a)).multiply(M2.makeTranslation(-u.c.x,-u.c.y,-u.c.z)).multiply(u.b0);m.matrixWorldNeedsUpdate=true}
 guncelle(dt){for(const m of this.l){if(!m.visible)continue;const u=m.userData;u.t+=dt;if(u.t>u.o+.6){m.visible=false;continue}u.v.y-=13*dt;u.p.addScaledVector(u.v,dt);u.a+=u.w*dt;const h=zemin(u.p.x,u.p.y+.4);if(h>-50&&u.p.y<h+u.r&&u.t<u.o){u.p.y=h+u.r;if(u.v.y<0)u.v.y*=-.30;u.v.x*=.72;u.v.z*=.72;u.w*=.62}if(u.t>u.o){u.v.set(0,-.9,0);u.w=0}this.yaz(m)}}}
/* ---- bedenler ---- */
const DUS=s=>.1+s*2.6;
class SuruBeden extends Beden{
 kur(mal){this.mals=[];for(const n in this.et){const o=this.et[n];if(mal)o.material=mal(n,o.material);this.mals.push(o.material)}this.kizil=0;this.buz=0;this.aci=-Math.PI/2;this.dis.visible=false}
 ortakPoz(e,t){const s=e.st,d=e.d;this.don=0;this.zh=0;this.yy0=0;
  if(d==='yara'){const n=Math.abs(Math.round(e.can*3+e.no))%3;return[['aya1','ya3','aya2'][n],.10+s*[1.5,1.9,2.2][n],30]}
  if(d==='sersem')return['yara',.25+.09*Math.sin(t*5+e.no),14];
  if(d==='yik')return s<1.12?['dusy',Math.min(1.9,DUS(s)),26]:['ykalk',1.2+(s-1.12)*3.4,14];
  return null}
 isik(e,dt,t){const bz=e.d==='don';this.buz+=((bz?1:0)-this.buz)*Math.min(1,dt*12);const p=(e.d==='yara'||e.d==='yik'&&e.st<.2?.35*(1-sik(e.st*4)):0)+.58*this.buz;const kz=(e.kz?.34+.10*Math.sin(t*9+e.no):0)+(e.d==='hazir'&&e.agir?.55+.45*Math.sin(t*26):0);this.kizil+=(Math.min(1,kz)-this.kizil)*Math.min(1,dt*9);for(const m of this.mals){const u=m.userData.u;u.uParla.value=p;u.uPr.value.set(...(this.buz>.3?[.60,.88,1.0]:[1,.955,.86]));u.uBordo.value=this.kizil*(u.uKor?.35:.7)}}
}
class TasEr extends SuruBeden{
 constructor(s,no){super(s,AD('taser','asker'),[-.42,.30,-.16,.46,-.62,.12][no%6]);this.no=no;this.tarz='tas';for(const n in this.et)korVer(this.et[n].geometry);this.mal=null;this.kur((n,m)=>this.mal||=tasMal());this.boy=[.86,.92,.82,.95,.88,.90][no%6];this.dis.scale.setScalar(this.boy);this.a.ydur.time=no*.37}
 guncelle(e,dt,t){const bz=e.d==='don';if(bz)dt=0;const s=e.st,d=e.d;let p=this.ortakPoz(e,t),eg=.10,hz=p?p[2]:16;this.takla=0;
  if(d==='dog'){const u=sik(s/.95);p=['ykalk',ic(.55,2.6,yum(u))];hz=30;this.yy0=-1.45*(1-yum(u*1.25))}
  else if(d==='hazir'){const u=sik(s/ERT.hazir),c=this.no%2;p=c?['ainis',ic(.06,.50,u**.6)]:['adil',ic(.10,.62,u**.6)];eg=-.14*Math.sin(Math.PI*u**.7);hz=18}
  else if(d==='saldir'){const u=sik(s/ERT.vurus),c=this.no%2;p=c?['ainis',ic(.50,.86,u)]:['adil',ic(.62,.95,u)];hz=40;eg=.24}
  else if(d==='dinlen'){const u=sik(s/ERT.dinlen),c=this.no%2;p=c?['ainis',ic(.86,1.5,u)]:['adil',ic(.95,1.7,u)];eg=.18*(1-u)}
  else if(d==='kork')eg=-.18;
  else if(d==='yer')this.don=.10*Math.sin(t*1.7+this.no);
  this.durus(e,dt,t,{klip:p&&p[0],t:p?p[1]:0,hizli:hz,savas:.4,egil:eg});if(!['yik','don','dog'].includes(d))this.bak(e.bak,dt,t,.02,1.4);this.dis.position.y+=this.yy0;this.dis.updateMatrixWorld(true);this.isik(e,dt,t);
  const k=this.mal.userData.u.uKor,h=d==='hazir'?ic(.35,1.5,sik(s/ERT.hazir)):d==='saldir'?1.5:d==='dog'?1.3*(1-sik((s-.5)*2)):e.kz?.9:.12;k.value+=(h-k.value)*Math.min(1,dt*12)}
}
class Okcu extends SuruBeden{
 constructor(s,no){super(s,AD('okcu','asker'),[-.75,-.98,-.58][no%3]);this.no=no;this.tarz='asker';this.kur(M.okcu&&renkli);this.yay=new Yay(s);this.yay.g.traverse(o=>{if(o.isMesh){o.material.color.set(0x6e5338);o.material.userData.u.uTon.value.set(1.05,.9,.72)}});this.nk={ger:0,atT:.6,d:'yer',nis:0,yon:1};this.ekler=[this.yay.g]}
 gizle(){this.yay.g.visible=false;this.yay.v=0}
 guncelle(e,dt,t,oklar){if(e.d==='don')dt=0;const s=e.st,d=e.d;let p=this.ortakPoz(e,t),hz=p?p[2]:16,eg=0;
  if(d==='dog'){this.zh=-2.6*(1-yum(s/.95));}
  this.duz=d==='hazir'||d==='saldir';const g=d==='dog'?{...e,d:'yer',vx:e.yon*2.2*(1-sik(s-.3))}:e;
  this.durus(g,dt,t,{klip:p&&p[0],t:p?p[1]:0,hizli:hz,savas:.5,egil:eg});if(!['yik','don'].includes(d))this.bak(e.bak,dt,t,.03,2.2);this.isik(e,dt,t);
  const n=this.nk;n.yon=e.yon;n.d=['yik','yara','sersem','olu','kork'].includes(d)?'yok':'yer';n.ger=d==='hazir'?Math.min(.985,yum((s-.15)/.55)):0;n.atT=d==='saldir'?s:d==='dinlen'?.12+s:.75;
  const b=e.bak,a=b?Math.atan2(b[1]-.35-e.y-1.34,Math.max(1,Math.abs(b[0]-e.x))):0;n.nis+=((d==='hazir'||d==='saldir'?a:-.25)-n.nis)*Math.min(1,dt*9);if(n.atT>1.2)n.atT=.75;
  this.yay.guncelle(this,n,dt,oklar);for(const q of this.yay.g.children)q.material.userData.u.uParla.value=.04+(d==='hazir'&&s>OKT.hazir-.27?.5:0)}
}
const ASK={dilim:['adil',.12,.62,.92,1.7],ikili:['adil',.12,.62,.92,1.25],iki:['ayat',.36,.68,.96,1.6],yatay:['ayat',.12,.68,.96,1.6],inis:['ainis',.06,.52,.86,1.6],sapla:['sapla',.16,.42,.64,1.15],firil:['afir',.10,.74,1.12,1.95]};
class SuruBasi extends SuruBeden{
 constructor(s){super(s,AD('surubasi','asker'),.02);this.tarz='asker';this.kur(M.surubasi&&renkli);this.no=0;this.boy=1.17;this.dis.scale.setScalar(this.boy);this.yuva=this.elTut('Right');this.kilic=sert('kilic',{renk:0xf0d9a8,ton:[1.22,.98,.60],met:.8});this.kilic.scale.set(1.35,1.18,1.35);this.yuva.add(this.kilic)}
 guncelle(e,dt,t){if(e.d==='don')dt=0;const s=e.st,d=e.d,T=e.T;let p=this.ortakPoz(e,t),hz=p?p[2]:16,eg=0;const k=ASK[e.tur]||ASK.dilim;
  if(d==='hazir'){const u=sik(s/T.hazir);p=[k[0],ic(k[1],k[2],u**.6)];eg=-.10*Math.sin(Math.PI*u**.7)}else if(d==='saldir'){p=[k[0],ic(k[2],k[3],sik(s/T.vurus))];hz=40;eg=.16}else if(d==='dinlen'){const u=sik(s/T.dinlen);p=[k[0],ic(k[3],k[4],u)];eg=.14*(1-u)}
  else if(d==='kukre'){p=['anara',.25+s*1.35];hz=14}else if(d==='geri'){p=['ageri',.12+s*2.2];hz=30}else if(d==='olu'){p=['aol',Math.min(2.23,.1+s*1.5)];hz=22}
  else if(d==='dog')this.zh=-2.8*(1-yum(s/1.1));
  const g=d==='dog'?{...e,d:'yer',vx:e.yon*2*(1-sik(s-.3))}:e;this.durus(g,dt,t,{klip:p&&p[0],t:p?p[1]:0,hizli:hz,savas:.72,egil:eg});if(!['olu','don','yik'].includes(d))this.bak(e.bak,dt,t,.03,2.4);this.kivir();this.dis.updateMatrixWorld(true);this.isik(e,dt,t);this.kilic.children[0].material.userData.u.uBordo.value=e.agir&&d==='hazir'?.8:this.kizil}
}
/* ---- ışık taneleri ---- */
class Taneler{constructor(s,n=90){this.n=n;this.p=[];const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(1,1);g.index=q.index;g.attributes.position=q.attributes.position;this.a=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4).setUsage(THREE.DynamicDrawUsage);this.b=new THREE.InstancedBufferAttribute(new Float32Array(n*3),3).setUsage(THREE.DynamicDrawUsage);g.setAttribute('a',this.a);g.setAttribute('b',this.b);
  this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{rk:U.uRk},vertexShader:'attribute vec4 a;attribute vec3 b;varying vec2 v;varying float o,u;void main(){v=position.xy*2.;o=b.z;u=b.y;vec4 m=viewMatrix*vec4(a.xyz,1.);float c=cos(b.x),s=sin(b.x);vec2 p=vec2(position.x*a.w*b.y,position.y*a.w);m.xy+=vec2(p.x*c-p.y*s,p.x*s+p.y*c);gl_Position=projectionMatrix*m;}',
   fragmentShader:'varying vec2 v;varying float o,u;uniform float rk;void main(){float d=length(vec2(v.x,v.y*1.0));if(d>1.)discard;vec3 alt=mix(vec3(1.,.93,.74),vec3(1.,.80,.34),rk),ic=vec3(1.,.99,.93);float c=smoothstep(.52,.30,d),h=pow(1.-d,1.6);float k=smoothstep(.60,.54,d)-smoothstep(.50,.44,d);vec3 r=mix(alt,ic,c);r=mix(r,vec3(.22,.12,.05),k*.55);gl_FragColor=vec4(r,clamp(c+h*.75,0.,1.)*o);}'}));this.m.frustumCulled=false;this.m.renderOrder=8;s.add(this.m)}
 sil(){this.p.length=0}
 at(x,y,n){for(let i=0;i<n&&this.p.length<this.n;i++){const r=Math.random;this.p.push({x:x+(r()-.5)*.5,y:y+(r()-.5)*.5,z:.2+(r()-.5)*.5,vx:(r()-.5)*3.6,vy:1.6+r()*2.4,t:-r()*.25,b:.17+r()*.09})}}
 guncelle(dt,t,k,al){let j=0;for(const p of this.p){p.t+=dt;if(p.t<.55){p.vx*=1-2.2*dt;p.vy-=5.2*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const h=zemin(p.x,p.y+.5);if(h>-50&&p.y<h+.18){p.y=h+.18;p.vy=Math.abs(p.vy)*.4}}else{const dx=k.x-p.x,dy=k.y+1.1-p.y,u=Math.hypot(dx,dy)||1,hz=Math.min(16,3+(p.t-.55)*16);if(u<.34||p.t>6){al(1);continue}const g=Math.min(1,dt*9);p.vx+=(dx/u*hz-p.vx)*g;p.vy+=(dy/u*hz-p.vy)*g;p.x+=p.vx*dt;p.y+=p.vy*dt}this.p[j++]=p}this.p.length=j;
  for(let i=0;i<this.n;i++){const p=this.p[i];if(p){const h=Math.hypot(p.vx,p.vy);this.a.setXYZW(i,p.x,p.y,p.z,p.b*(1+.15*Math.sin(t*14+i)));this.b.setXYZ(i,Math.atan2(p.vy,p.vx),1+Math.min(1.6,h*.12),sik((p.t+.3)*5))}else this.a.setXYZW(i,0,-99,0,0)}this.a.needsUpdate=this.b.needsUpdate=true}}
/* ---- kaya dişleri: savaş alanının iki ucu ---- */
class Disler{constructor(s){this.g=new THREE.Group();this.g.visible=false;s.add(this.g);const m=gravur({renk:0xbfae8d,ton:[.90,.98,1.06]}),gg=['kaya2','kaya1','kaya2','kaya1'].map(a=>{let g;M[a].scene.traverse(o=>{if(o.isMesh)g=o.geometry});return g});this.l=[];
  for(const y of[-1,1])[[-1.25,.62,1.55,0],[-.35,.50,1.30,1],[.55,.42,.95,2],[1.2,.40,.62,3]].forEach(([z,w,h,i])=>{const o=new THREE.Mesh(gg[i],m);o.castShadow=o.receiveShadow=true;o.scale.set(w,h,w);o.rotation.y=i*1.9+y;o.userData={y,z,i,h};this.g.add(o);this.l.push(o)});this.u=0;this.no=-1}
 guncelle(no,dt){const ac=no>=0;if(ac&&this.no!==no){this.no=no;this.u=0}this.u=sik(this.u+(ac?dt*1.5:-dt*1.2));this.g.visible=this.u>.001&&this.no>=0;if(!ac&&this.u<=0)this.no=-1;if(!this.g.visible)return;const al=((this.T||DALGA)[this.no]||DALGA[0]).al;for(const o of this.l){const q=o.userData,x=al[q.y>0?1:0]+q.y*(.18+.12*(q.i%2)),u=sik(this.u*1.5-q.i*.13),h=zemin(x-q.y*.5,99);o.position.set(x,(h>-50?h:0)-3.4*q.h*.62*(1-u*(2-u))+q.h*.45,q.z);o.rotation.z=q.y*-.10*(q.i%2?1:-.4)}}}
export class SuruCiz{
 constructor(S){const s=S.s;this.er=Array.from({length:ERS},(_,i)=>new TasEr(s,i));this.ok=Array.from({length:OKS},(_,i)=>new Okcu(s,i));this.bas=new SuruBasi(s);const g=Object.values(this.er[0].et)[0];this.parca=g?kir(g):[];this.pm=tasMal();this.yig=new Yigin(s,this.pm);this.tn=new Taneler(s);this.dis=new Disler(s);this.no=-1}
 sil(){this.tn.sil();this.yig.sil();this.no=-1;this.dis.no=-1;this.dis.u=0;this.dis.g.visible=false;for(const b of[...this.er,...this.ok,this.bas])b.dis.visible=false;for(const b of this.ok)b.gizle()}
 tane(k,n){if(n)this.tn.at(k.x,k.y+(k.ad==='kurt'?.6:1),n)}
 kapat(no){this.no=no}ac(){this.no=-1}
 guncelle(E,S,dt,t,{x,oda,kisi,al,oklar}){if(oda){if(this.er.some(b=>b.dis.visible))this.sil();return}
  let i=0,j=0;for(const e of E){const b=e.ad==='er'?this.er[i++]:e.ad==='okcu'?this.ok[j++]:e.ad==='bas'?this.bas:null;if(!b)continue;const uz=Math.abs(e.x-x)>12;let g=!uz&&!(e.d==='olu'&&e.st>(e.ad==='bas'?3.4:e.ad==='okcu'?2.6:0));
   if(e.ad==='er'&&e.d==='olu'&&b.od&&b.od!=='olu'&&!uz){this.yig.at(b,this.parca,e.oy||1,e.uc?1.2:1);g=false}   // kırılma anı
   if(e.uc&&e.ad==='er')g=false;b.od=e.d;if(b.dis.visible!==g){b.dis.visible=g;if(!g&&b.gizle)b.gizle()}
   if(g){if(e.ad==='okcu'&&e.d==='olu'){const f=b.ortakPoz;b.ortakPoz=()=>['aol',Math.min(2.23,.1+e.st*1.9),22];b.guncelle(e,dt,t,oklar);b.ortakPoz=f}else b.guncelle(e,dt,t,oklar);if(e.d==='olu'&&e.ad!=='er')b.dis.position.y-=Math.max(0,e.st-(e.ad==='bas'?2.6:1.9))*1.1}}
  for(const o of S.ok)if(!o.bit&&!o.durdu)oklar.koy(o.x,o.y,-.12,Math.atan2(o.vy,o.vx),o.dost?1.9:1.45,o.dost?.22:.17,o.dost?1:3,Math.min(1,o.t*30+.3));
  this.yig.guncelle(dt);this.tn.guncelle(dt,t,kisi,al);this.dis.T=S.D;this.dis.guncelle(S.no,dt)}
}
