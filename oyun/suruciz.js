// Sürünün görünüşü: taş erler (kalkanlı, borucu, gölge er), okçular, sürü başı, yer altı yılanı, kırılan taş parçaları, kaya dişleri, ışık taneleri. Kural yok.
import * as THREE from 'three';
import {Beden,sert,kalkanKur,parcali,ik} from './beden.js';import {clone} from 'three/addons/utils/SkeletonUtils.js';import {gravur,U} from './gravur.js';import {M} from './sahne.js';import {Yay} from './yay.js';import {DALGA,ERT,OKT,ERS,OKS,YIS,YILT,BORT,YUV,YUVT,KAL,BOR,GOLGE,gizli} from './suru.js';import {zemin,gomulu} from './kural.js';
const v3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,ic=(a,b,t)=>a+(b-a)*t,yum=u=>{u=sik(u);return u*u*(3-2*u)};
const MT=new THREE.Matrix4(),M2=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=v3(),W=v3();
/* taş er: bazalt; çatlakları ve göğüs yazısı uyanınca kızarır */
const TASEK=`{vec3 p=vBag;float n=sin(p.x*23.+2.*sin(p.y*17.))*sin(p.y*19.+1.7*sin(p.z*21.))*.5+.5;diffuseColor.rgb*=mix(.80,1.10,n);
 float yo=smoothstep(.25,.9,vDN.y)*smoothstep(.45,.75,sin(p.x*31.+p.z*27.)*.5+.5*n+.25);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.98,.62),yo*.55*uRk);}`;
/* kızaran yerler modelin köşe renginden okunur (r: oyuk, g: göz) */
const KOR={uKor:{value:0}},KORS=`{float ko=uKor*(.75+.25*sin(uZaman*9.+vDP.x*3.));vec3 ates=mix(vec3(.62,.07,.05),vec3(1.,.55,.20),clamp(ko*.8,0.,1.));son=mix(son,ates,clamp(vKor.r*ko+vKor.g*(.55+ko*.45),0.,1.)*mix(.55,1.,uRk));son*=1.-.72*vKor.r*(1.-clamp(ko,0.,1.));}`;
/* gölge er: karanlıkta gövdesi tane tane silinir; vurmaya kalkınca yalnız çatlakları ve gözleri kızarır */
const GIZEK=`if(uGiz>.001){float gz=fract(sin(dot(floor(vDP.xy*52.),vec2(12.9898,78.233)))*43758.5453);if(gz<uGiz*1.03&&vKor.g<.4&&uKor*vKor.r*.9<.42)discard;}
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.46,.50,.66),uGol);if(uGol>.5&&vKor.g>.4)diffuseColor.rgb=vec3(1.9,.55,.14);`;
/* yılan: sırtta çapraz pullar, karnı açık, ağzı kızıl */
const YILEK=`{vec3 p=vBag;float a=atan(p.x,-p.z-.05)*.20;float u=(p.y*.5+a)/.040,w=(p.y*.5-a)/.040;float pl=min(abs(fract(u)-.5),abs(fract(w)-.5));float sr=smoothstep(.16,.04,p.z-.10*p.y+.02);
 diffuseColor.rgb*=mix(1.,mix(.52,1.06,smoothstep(.03,.16,pl)),sr*.8*(1.-vKor.g));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.66,.92,.70),sr*.75*uRk);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.10,.09),vKor.b*.85);}`;
function tasMal(yilan){const m=gravur({karakter:true,koyu:.92,renk:yilan?0xcfc39f:0xc2b79e,ton:yilan?[.92,1.0,.86]:[.80,.95,1.10],iki:true,ek:yilan?YILEK:TASEK+GIZEK,son:'',ekU:{uKor:{value:0},uGiz:{value:0},uGol:{value:0}}}),eski=m.onBeforeCompile,an=m.customProgramCacheKey();
 m.onBeforeCompile=s=>{eski(s);const g=s.fragmentShader;s.fragmentShader=g.replace('c1=vBag.y+.035*sin(vBag.x*9.)+.22*vBag.x;c2=(vBag.x+vBag.z)*.7-vBag.y*.6;','{vec3 q=floor(N*1.7+.5);float w=q.x*1.3+q.y*2.1+q.z*.7;c1=(vBag.x+vBag.z*.6)*cos(w)+vBag.y*sin(w);c2=vBag.y*cos(w)-(vBag.x+vBag.z*.6)*sin(w);}').replace('clamp((k-.16)*1.05,0.,.78)','clamp((k-.28)*1.,0.,.66)').replace('clamp((k-.52)*1.35,0.,.72)','clamp((k-.66)*1.35,0.,.6)');s.vertexShader=s.vertexShader.replace('varying vec3 vBag;','attribute vec3 kor;varying vec3 vKor;varying vec3 vBag;').replace('vBag=position;','vBag=position;vKor=kor;');
  s.fragmentShader=s.fragmentShader.replace('uniform float uBordo','varying vec3 vKor;uniform float uBordo').replace('vec3 uzak=mix(vec3(.80,.735,.62)',KORS+'\n vec3 uzak=mix(vec3(.80,.735,.62)')};
 m.customProgramCacheKey=()=>an+(yilan?'yilan':'tas');return m}
const korVer=g=>{if(!g.attributes.kor){const c=g.attributes.color,n=g.attributes.position.count,a=new Float32Array(n*3);if(c)for(let i=0;i<n;i++){a[i*3]=c.getX(i);a[i*3+1]=c.getY(i);a[i*3+2]=c.getZ(i)}g.setAttribute('kor',new THREE.BufferAttribute(a,3));if(c)g.deleteAttribute('color')}return g};
/* okçu ve sürü başı tek parçadır; kumaş, deri, tunç rengi köşelerden gelir */
const renkli=()=>{const m=gravur({karakter:true,koyu:1.15,ton:[1.04,.98,.92]}),eski=m.onBeforeCompile,an=m.customProgramCacheKey();m.vertexColors=true;
 m.onBeforeCompile=s=>{eski(s);s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','float pr=dot(vColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb*=.12+.92*sqrt(pr);').replace('vec3 uzak=mix(vec3(.80,.735,.62)','{vec3 h=pow(vColor.rgb/max(max(vColor.r,vColor.g),max(vColor.b,.02)),vec3(.32));son*=mix(vec3(1.),h*1.06,.25+.70*uRk);}\n vec3 uzak=mix(vec3(.80,.735,.62)').replace('clamp((k-.16)*1.05,0.,.78)','clamp((k-.26)*1.05,0.,.70)')};
 m.customProgramCacheKey=()=>an+'renkli';return m};
const AD=(a,b)=>M[a]?a:b;
/* kemik grupları: er bu parçalara kırılır */
const PARCA=[['Head','Neck'],['Spine2','Spine1','LeftShoulder','RightShoulder'],['Hips','Spine'],['LeftArm'],['LeftForeArm','LeftHand'],['RightArm'],['RightForeArm','RightHand'],['LeftUpLeg'],['LeftLeg','LeftFoot','LeftToeBase'],['RightUpLeg'],['RightLeg','RightFoot','RightToeBase']];
const YPARCA=[['g0','g1'],['g2','g3'],['g4','g5'],['g6','g7'],['kafa'],['cene']];
function kir(govde,PARCA_=PARCA,olc=.01){const g=govde.geometry,sk=govde.skeleton,ix=g.index.array,P=g.attributes.position,N=g.attributes.normal,K=g.attributes.kor,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,ad=sk.bones.map(b=>b.name.replace(/^mixamorig:?/,'')),gr=ad.map(a=>{let i=PARCA_.findIndex(p=>p.includes(a));if(i<0)i=a.startsWith('LeftHand')?4:a.startsWith('RightHand')?6:a.startsWith('Head')?0:1;return i}),L=PARCA_.map(()=>[]);
 const bas=i=>{let u=0,w=-1;for(let k=0;k<4;k++){const q=sw.getComponent(i,k);if(q>w){w=q;u=si.getComponent(i,k)}}return gr[u]};
 for(let i=0;i<ix.length;i+=3){const a=bas(ix[i]),b=bas(ix[i+1]),c=bas(ix[i+2]);L[a===b||a===c?a:b].push(ix[i],ix[i+1],ix[i+2])}
 return L.map((l,i)=>{if(l.length<9)return null;const b=ad.indexOf(PARCA_[i][0]),I=sk.boneInverses[b],e=new Map(),p=[],n=[],k=[],x=[];MT.copy(govde.bindMatrix).premultiply(I);M2.makeScale(olc,olc,olc).multiply(MT);
  for(const q of l){if(!e.has(q)){e.set(q,e.size);V.fromBufferAttribute(P,q).applyMatrix4(M2);p.push(V.x,V.y,V.z);V.fromBufferAttribute(N,q).transformDirection(M2);n.push(V.x,V.y,V.z);k.push(K?K.getX(q):0,K?K.getY(q):0,0)}x.push(e.get(q))}
  const t=new THREE.BufferGeometry();t.setAttribute('position',new THREE.Float32BufferAttribute(p,3));t.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));t.setAttribute('kor',new THREE.Float32BufferAttribute(k,3));t.setIndex(x);t.computeBoundingSphere();return{g:t,b:PARCA_[i][0]}}).filter(Boolean)}
class Yigin{constructor(s,mal,n=36){this.mal=mal;this.l=Array.from({length:n},()=>{const m=new THREE.Mesh(new THREE.BufferGeometry(),mal);m.visible=false;m.matrixAutoUpdate=false;m.frustumCulled=false;m.castShadow=false;m.userData={t:9};s.add(m);return m});this.i=0}
 sil(){for(const m of this.l)m.visible=false}
 at(beden,parca,yon,guc,mal=this.mal){const ol=beden.olc||100;beden.dis.updateMatrixWorld(true);for(const{g,b}of parca){const m=this.l[this.i++%this.l.length],u=m.userData;m.geometry=g;m.material=mal;u.b0=(u.b0||new THREE.Matrix4()).copy(beden.K[b].matrixWorld).multiply(M2.makeScale(ol,ol,ol));u.c=(u.c||v3()).copy(g.boundingSphere.center).applyMatrix4(u.b0);u.p=(u.p||v3()).copy(u.c);u.r=g.boundingSphere.radius*.42;const r=Math.random;u.v=(u.v||v3()).set(yon*(1.2+r()*2.6)*guc+(r()-.5)*1.4,(r()*3.2+1.0)*guc,(r()-.45)*2.2);u.e=(u.e||v3()).set(r()-.5,r()-.5,r()-.5).normalize();u.w=(r()-.5)*13;u.a=0;u.t=0;u.o=1.25+r()*.7;m.visible=true;this.yaz(m)}}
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
const AS=v3(0,-1,0),EU=new THREE.Euler();
/* karanlıkta seçilen kızıl parıltı: gölge erin gözleri, yılanın yarığı */
let PARD;const parilti=(s,en,boy,renk=0xff6a22)=>{if(!PARD){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);PARD=new THREE.CanvasTexture(c)}
 const o=new THREE.Sprite(new THREE.SpriteMaterial({map:PARD,color:renk,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));o.scale.set(en,boy,1);o.visible=false;s.add(o);return o};
class TasEr extends SuruBeden{
 constructor(s,no){super(s,AD('taser','asker'),[-.42,.30,-.16,.46,-.62,.12][no%6]);this.no=no;this.tarz='tas';for(const n in this.et)korVer(this.et[n].geometry);this.mal=null;this.kur((n,m)=>this.mal||=tasMal());this.boy=[.86,.92,.82,.95,.88,.90][no%6];this.dis.scale.setScalar(this.boy);this.a.ydur.time=no*.37;this.s=s;this.giz=0;this.ekler=[];this.bg=0}
 gizle(){if(this.kal)this.kal.visible=false;if(this.boru)this.boru.visible=false;if(this.goz)for(const q of this.goz)q.visible=false;if(this.kaya)this.kaya.visible=false}
 /* kalkanlının kalkanı ve borucunun borusu: gövdeye sonradan takılır */
 takim(e,dt,t){const c=e.cins,K=this.K,I=this.ileri;
  if(c===KAL&&!this.kal){this.kal=sert('askalkan',{renk:0xb9ae95,ton:[.86,.98,1.06],met:.12});this.kal.scale.setScalar(1.16);this.s.add(this.kal);this.ekler.push(this.kal)}
  if(this.kal){const k=this.kal,v=c===KAL&&e.d!=='olu';k.visible=v&&!(e.d==='dog'&&e.st<.35);if(v){const in_=['sersem','yik'].includes(e.d),sal=e.d==='hazir'||e.d==='saldir'||e.d==='dinlen';kalkanKur(this,k,!in_,dt,(sal?.98:1.02)*this.boy,(sal?.30:.38)*this.boy);this.dis.updateMatrixWorld(true);K.LeftHand.getWorldPosition(k.position);k.position.addScaledVector(I,.10);V.copy(I);V.z+=in_?1.6:.42;V.y+=in_?.5:0;V.normalize();Q.setFromUnitVectors(W.set(0,0,1),V);if(this.kY)k.quaternion.slerp(Q,Math.min(1,dt*14));else k.quaternion.copy(Q);this.kY=1}else this.kY=0}
  if(c===BOR&&!this.boru){this.boru=sert('boru',{renk:0xf0d5a0,ton:[1.22,.96,.56],met:.75});this.s.add(this.boru);this.ekler.push(this.boru);this.bq=new THREE.Quaternion();this.bq2=new THREE.Quaternion()}
  if(this.boru){const b=this.boru,v=c===BOR&&e.d!=='olu';b.visible=v&&!(e.d==='dog'&&e.st<.5);if(v){const cal=e.d==='boru',n=cal?yum(Math.min(e.st/.35,(BORT.sur-e.st)/.25)):0;this.bg+=(n-this.bg)*Math.min(1,dt*16);const g=this.bg,bas=W.set(0,0,0);K.Head.getWorldPosition(bas);bas.addScaledVector(I,.15);bas.y+=.03+(cal&&e.st>BORT.nefes-.05?.012*Math.sin(t*60):0);
   if(g>.02){V.copy(bas).addScaledVector(I,.24);V.y-=.05;V.z+=.02;ik(K.RightArm,K.RightForeArm,K.RightHand,V,g,AS);V.addScaledVector(I,.12);V.z+=.05;ik(K.LeftArm,K.LeftForeArm,K.LeftHand,V,g*.9,AS)}this.dis.updateMatrixWorld(true);
   const y=I.x>=0?1:-1;this.bq.setFromEuler(EU.set(-.16,y*1.33,0,'YXZ'));this.bq2.setFromEuler(EU.set(.95,y*1.1,0,'YXZ'));b.quaternion.copy(this.bq2).slerp(this.bq,g);K.RightHand.getWorldPosition(b.position);V.set(0,0,-.26).applyQuaternion(b.quaternion);b.position.add(V);b.position.lerp(bas,g);b.scale.setScalar(1.02);b.children[0].material.userData.u.uParla.value=cal?.25*g+(e.st>BORT.nefes?.35:0):.02}}
  // kaya yuvarlayan: yerden alır, başının üstüne kaldırır, salar
  if(c===YUV&&!this.kaya){const q=sert('kaya2',{renk:0xb9ae95,ton:[.86,.98,1.06]}),m=q.children[0],g=m.geometry;g.computeBoundingBox();const s=g.boundingBox.getSize(v3()),o=g.boundingBox.getCenter(v3());m.scale.set(.86/s.x,.86/s.y,.86/s.z);m.position.copy(o).multiply(m.scale).negate();this.kaya=q;this.s.add(q);this.ekler.push(q)}
  if(this.kaya){const k=this.kaya,v=c===YUV&&e.d==='kaldir'&&e.st<YUVT.at;k.visible=v;if(v){const u=yum((e.st-.18)/.52),f=yum((e.st-YUVT.at+.16)/.16);V.copy(this.dis.position).addScaledVector(I,ic(.62,.02,u)+.55*f);V.y+=ic(.36,2.02*this.boy,u)-.45*f;V.z+=.05;k.position.copy(V);k.rotation.z=-e.st*1.2*(I.x>=0?1:-1);const g=yum(e.st/.16);
   for(const[y,z]of[['Right',.34],['Left',-.34]]){W.copy(V);W.z+=z;W.y-=.12;ik(K[y+'Arm'],K[y+'ForeArm'],K[y+'Hand'],W,g,AS)}this.dis.updateMatrixWorld(true)}}}
 guncelle(e,dt,t){const bz=e.d==='don';if(bz)dt=0;const s=e.st,d=e.d;let p=this.ortakPoz(e,t),eg=.10,hz=p?p[2]:16;this.takla=0;
  if(d==='dog'){const u=sik(s/.95);p=['ykalk',ic(.55,2.6,yum(u))];hz=30;this.yy0=-1.45*(1-yum(u*1.25))}
  else if(d==='hazir'){const u=sik(s/ERT.hazir),c=this.no%2;p=c?['ainis',ic(.06,.50,u**.6)]:['adil',ic(.10,.62,u**.6)];eg=-.14*Math.sin(Math.PI*u**.7);hz=18}
  else if(d==='saldir'){const u=sik(s/ERT.vurus),c=this.no%2;p=c?['ainis',ic(.50,.86,u)]:['adil',ic(.62,.95,u)];hz=40;eg=.24}
  else if(d==='dinlen'){const u=sik(s/ERT.dinlen),c=this.no%2;p=c?['ainis',ic(.86,1.5,u)]:['adil',ic(.95,1.7,u)];eg=.18*(1-u)}
  else if(d==='kork')eg=-.18;
  else if(d==='kaldir'){const u=sik(s/.3),w=yum((s-.25)/.45),f=yum((s-YUVT.at+.18)/.22);eg=.95*yum(u)*(1-w)-.20*w*(1-f)+.45*f*(1-yum((s-YUVT.at-.1)/.3));hz=18}
  else if(d==='boru'){eg=s<BORT.nefes?-.16*yum(s/.5):.10;this.don=-.12*e.yon}
  if(d==='yer')this.don=.10*Math.sin(t*1.7+this.no);else if(d==='kaldir')this.don=0;
  this.durus(e,dt,t,{klip:p&&p[0],t:p?p[1]:0,hizli:hz,savas:.4,egil:eg});if(!['yik','don','dog'].includes(d))this.bak(e.bak,dt,t,.02,1.4);this.dis.position.y+=this.yy0;this.dis.updateMatrixWorld(true);this.isik(e,dt,t);
  const k=this.mal.userData.u.uKor,h=d==='hazir'?ic(.35,1.5,sik(s/ERT.hazir)):d==='saldir'?1.5:d==='dog'?1.3*(1-sik((s-.5)*2)):d==='boru'?ic(.3,1.2,sik(s/BORT.nefes)):e.kz?.9:.12;k.value+=(h-k.value)*Math.min(1,dt*12);
  const u=this.mal.userData.u,go=e.cins===GOLGE,gz=go&&gizli(e,this.yanik)?1:0,o=this.giz;this.giz=go?sik(o+(gz-o)*Math.min(1,dt*(gz?3.2:9))+(gz?dt*.2:-dt*.4)):0;u.uGiz.value=this.giz;u.uGol.value=go?1:0;if(go&&o>.5&&this.giz<=.5)this.acildi=1;if(go&&!this.goz){this.goz=[parilti(this.s,.15,.10),parilti(this.s,.15,.10)];this.ekler.push(...this.goz)}if(this.goz){const v=go&&d!=='olu'&&d!=='dog'&&this.giz>.05;this.K.Head.getWorldPosition(W);for(let i=0;i<2;i++){const q=this.goz[i];q.visible=v;if(v){q.position.copy(W).addScaledVector(this.ileri,.14);q.position.y+=.075;q.position.x+=i?.045:-.045;q.position.z+=.10;q.material.opacity=this.giz*(Math.sin(t*1.3+this.no*2)>.985?.1:.95)}}}this.takim(e,dt,t)}
}
class Okcu extends SuruBeden{
 constructor(s,no){super(s,AD('okcu','asker'),[-.75,-.98,-.58][no%3]);this.no=no;this.tarz='asker';this.kur(M.okcu&&renkli);this.yay=new Yay(s);this.yay.dus=1;this.yay.g.traverse(o=>{if(o.isMesh){o.material.color.set(0x6e5338);o.material.userData.u.uTon.value.set(1.05,.9,.72)}});this.nk={ger:0,atT:.6,d:'yer',nis:0,yon:1};this.ekler=[this.yay.g]}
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
/* ---- yer altı yılanı: yontulmuş tek parça, sekiz gövde kemiği, baş ve çene ---- */
const YARV='varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',YARF=`varying vec2 v;uniform float a,t,k;float h(float n){return fract(sin(n*91.345)*47453.5);}
void main(){float r=length(v),an=atan(v.y,v.x);float s=0.;for(int i=0;i<9;i++){float f=float(i),b=f*.698+h(f)*.55+.20*sin(r*7.+f*2.3);float d=abs(atan(sin(an-b),cos(an-b)))*r;s=max(s,smoothstep(.055*(1.-r*.75),.0,d)*step(r,a*(.62+.38*h(f+4.))));}
 float d2=smoothstep(.34*a,.22*a,r);float kr=max(s,d2);vec3 c=mix(vec3(.10,.07,.05),mix(vec3(.72,.10,.05),vec3(1.,.66,.26),smoothstep(.5,1.,k)*(.7+.3*sin(t*22.))),clamp(k,0.,1.)*max(s*.9,d2*.5));gl_FragColor=vec4(c,kr*smoothstep(1.,.8,r)*.92);}`;
class Yilan{
 constructor(s,no){this.no=no;this.olc=1;this.dis=new THREE.Group();this.m=clone(M.yilan.scene);this.dis.add(this.m);s.add(this.dis);this.dis.visible=false;this.z=[-.10,.16][no%2];this.K={};this.mal=tasMal(true);this.m.traverse(o=>{if(o.isBone){this.K[o.name]=o;o.userData.q=o.quaternion.clone()}if(o.isMesh){korVer(o.geometry);o.material=this.mal;o.castShadow=o.receiveShadow=true;o.frustumCulled=false;this.govde=o}});
  this.y0=this.m.position.y;this.p={cik:0,eg:0,bas:0,cen:.3,sal:0,yan:0};this.aci=-Math.PI/2;this.buz=0;this.tk=0;
  const ge=['kaya1','kaya2'].map(a=>{let g;M[a].scene.traverse(o=>{if(o.isMesh)g=o.geometry});g=g.clone();g.center();g.computeBoundingBox();const q=g.boundingBox.max;g.scale(.5/q.x,.5/q.y,.5/q.z);return g}),m=this.km=gravur({renk:0xb7a682,ton:[.92,.98,1.04]});this.ky=new THREE.Group();this.ky.visible=false;s.add(this.ky);this.tas=Array.from({length:8},(_,i)=>{const o=new THREE.Mesh(ge[i%2],m),a=i/8*6.283+.3;o.castShadow=o.receiveShadow=true;o.userData={a,r:.44+.12*(i%3)/2,b:.15+.05*((i*5)%3)};this.ky.add(o);return o});
  this.sirt=new THREE.Mesh(ge[1],m);this.sirt.castShadow=this.sirt.receiveShadow=true;this.ky.add(this.sirt);
  this.yar=new THREE.Mesh(new THREE.PlaneGeometry(2.7,2.1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{a:{value:0},t:{value:0},k:{value:0}},vertexShader:YARV,fragmentShader:YARF,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6}));this.yar.rotation.x=-Math.PI/2;this.yar.renderOrder=1;this.ky.add(this.yar);this.par=parilti(this.ky,2.0,1.25);this.ac=0;this.top=0}
 gizle(){this.ky.visible=false;this.dis.visible=false;this.ac=this.top=0;this.p.cik=0}
 guncelle(e,dt,t,sac){const bz=e.d==='don';this.buz+=((bz?1:0)-this.buz)*Math.min(1,dt*12);const d=e.d,s=e.st,p=this.p,K=this.K;
  // toprak: gezerken sırtı kabarır, çıkacağı yer yarılır ve taşlar kalkar
  const gz=d==='yer'||d==='dog',hz=d==='hazir',u=hz?sik(s/YILT.hazir):0,acH=hz?ic(.25,1,Math.pow(u,.7)):gz||d==='kork'?0:d==='gom'?1-yum(s/.5):1;this.ac+=(acH-this.ac)*Math.min(1,dt*(hz?14:7));this.top+=((gz?1:hz?1-1.6*u:0)-this.top)*Math.min(1,dt*9);
  this.ky.visible=this.ac>.01||this.top>.01;this.ky.position.set(e.x,e.y,this.z);this.yar.visible=this.ac>.02;this.yar.position.y=.07;const y=this.yar.material.uniforms;y.a.value=.35+.65*this.ac;y.t.value=t;y.k.value+=((hz?.35+.75*u:d==='saldir'?1:.12)-y.k.value)*Math.min(1,dt*12);this.yar.scale.setScalar(.5+.5*this.ac);
  this.par.visible=hz||d==='saldir';this.par.position.set(0,.22,.35);this.par.material.opacity=hz?(.15+.6*u)*(.8+.2*Math.sin(t*24)):.6*(1-sik(s/YILT.vurus));const sr=hz?Math.sin(t*55)*.018*(.4+u):0;for(const o of this.tas){const q=o.userData,k=this.ac;o.visible=k>.05;o.position.set(Math.cos(q.a)*q.r*(.8+.35*k)+sr,-.10+q.b*.75*k,Math.sin(q.a)*q.r*.72);o.scale.set(q.b*1.5,q.b*(1+.9*k),q.b*1.2);o.rotation.set(Math.sin(q.a)*.7*k,q.a*2,-Math.cos(q.a)*.8*k)}
  const hv=Math.abs(e.vx||0),to=this.top;this.sirt.visible=to>.03;this.sirt.scale.set(.95+.07*hv,.44*to*(1+.10*Math.sin(t*17)),.62);this.sirt.position.set(sr*1.5,-.02,0);this.sirt.rotation.y=.4*Math.sin(t*3+this.no);
  if(sac&&dt>0){this.tk-=dt;if(this.tk<=0){if(gz&&hv>.5){sac.at('toz',e.x-Math.sign(e.vx)*.25,e.y+.06,.1+this.z,-Math.sign(e.vx),3);if(Math.random()<.5)sac.at('zirh',e.x,e.y+.1,.15+this.z,0,1);this.tk=.10}else if(hz){sac.at('toz',e.x+(Math.random()-.5)*.8,e.y+.06,.15+this.z,0,3);if(Math.random()<.4+u)sac.at('zirh',e.x+(Math.random()-.5)*.6,e.y+.1,.2+this.z,0,2);this.tk=.07}else this.tk=.1}}
  // gövde
  if(bz)dt=0;let H={cik:0,eg:0,bas:0,cen:.3,sal:0,yan:0},h=12;
  if(d==='saldir'){const v=sik(s/YILT.vurus);H={cik:1.10*Math.sin(Math.min(1,v*1.25)*Math.PI/2),eg:-.10+.30*v,bas:-.75+.75*v,cen:1.15,sal:0,yan:0};h=60}
  else if(d==='dinlen'){const v=sik(s*3);H={cik:1-.05*Math.sin(t*2.2+this.no),eg:.10+.10*Math.sin(t*2.6+this.no*2),bas:.10+.08*Math.sin(t*3.1),cen:ic(.9,.22+.14*Math.max(0,Math.sin(t*5.2)),v),sal:1,yan:.10*Math.sin(t*1.9)};h=11}
  else if(d==='yara'){H={cik:.96,eg:-.34,bas:-.35,cen:1,sal:.3,yan:.25*(Math.round(e.can)%2?1:-1)};h=26}
  else if(d==='sersem'){H={cik:.84,eg:.42+.06*Math.sin(t*5),bas:.55,cen:.75,sal:.4,yan:.30*Math.sin(t*4.1)};h=10}
  else if(d==='don')H={...p};
  else if(d==='gom'||d==='kork'){const v=sik(s/.42);H={cik:1-v*v*1.05,eg:.25*(1-v),bas:.5,cen:.1,sal:0,yan:0};h=30}
  else{H.cik=0;h=40}
  for(const n in p)p[n]+=(H[n]-p[n])*Math.min(1,dt*h);if(d==='hazir'||gz)p.cik=0;
  const gor=p.cik>.03;this.m.visible=gor;const ha=e.yon>0?Math.PI/2-.34:-Math.PI/2+.34;this.aci+=(ha-this.aci)*Math.min(1,dt*9);this.dis.rotation.y=this.aci;this.dis.position.set(e.x,e.y-2.45*(1-p.cik),this.z);
  const k=.55;for(let i=0;i<8;i++){const b=K['g'+i],f=i/7,w=Math.sin(t*3.4-i*.75+this.no)*.055*p.sal*(.3+f);b.quaternion.copy(b.userData.q);EU.set((i<2?0:p.eg*(.10+.20*f))+w*.8,p.yan*.10*i*.4,w*.9+p.yan*.05,'XYZ');b.quaternion.multiply(Q.setFromEuler(EU))}
  {const b=e.bak,dy=b?Math.atan2(b[1]-e.y-1.75,Math.max(.8,Math.abs(b[0]-e.x))):0;K.kafa.quaternion.copy(K.kafa.userData.q).multiply(Q.setFromEuler(EU.set(p.bas-sik(dy,-.5,.3)*.7*(p.sal>.5?1:0),p.yan*.5,0,'XYZ')));K.cene.quaternion.copy(K.cene.userData.q).multiply(Q.setFromEuler(EU.set((p.cen-1)*k,0,0,'XYZ')))}
  this.dis.updateMatrixWorld(true);const U2=this.mal.userData.u;U2.uKor.value+=((d==='saldir'?1.2:d==='sersem'?.3:e.kz?.8:.25)-U2.uKor.value)*Math.min(1,dt*10);U2.uParla.value=(d==='yara'?.35*(1-sik(s*4)):0)+.58*this.buz;U2.uPr.value.set(...(this.buz>.3?[.60,.88,1.0]:[1,.955,.86]))}
}
/* ---- ışık taneleri ---- */
class Taneler{constructor(s,n=90){this.n=n;this.p=[];const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(1,1);g.index=q.index;g.attributes.position=q.attributes.position;this.a=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4).setUsage(THREE.DynamicDrawUsage);this.b=new THREE.InstancedBufferAttribute(new Float32Array(n*3),3).setUsage(THREE.DynamicDrawUsage);g.setAttribute('a',this.a);g.setAttribute('b',this.b);
  this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{rk:U.uRk},vertexShader:'attribute vec4 a;attribute vec3 b;varying vec2 v;varying float o,u;void main(){v=position.xy*2.;o=b.z;u=b.y;vec4 m=viewMatrix*vec4(a.xyz,1.);float c=cos(b.x),s=sin(b.x);vec2 p=vec2(position.x*a.w*b.y,position.y*a.w);m.xy+=vec2(p.x*c-p.y*s,p.x*s+p.y*c);gl_Position=projectionMatrix*m;}',
   fragmentShader:'varying vec2 v;varying float o,u;uniform float rk;void main(){float d=length(vec2(v.x,v.y*1.0));if(d>1.)discard;vec3 alt=mix(vec3(1.,.93,.74),vec3(1.,.80,.34),rk),ic=vec3(1.,.99,.93);float c=smoothstep(.52,.30,d),h=pow(1.-d,1.6);vec3 r=mix(alt,ic,c);gl_FragColor=vec4(r,clamp(c+h*.75,0.,1.)*o);}'}));this.m.frustumCulled=false;this.m.renderOrder=8;s.add(this.m)}
 sil(){this.p.length=0}
 at(x,y,n){for(let i=0;i<n&&this.p.length<this.n;i++){const r=Math.random;this.p.push({x:x+(r()-.5)*.5,y:y+(r()-.5)*.5,z:.2+(r()-.5)*.5,vx:(r()-.5)*3.6,vy:1.6+r()*2.4,t:-r()*.25,b:.17+r()*.09})}}
 guncelle(dt,t,k,al){let j=0;for(const p of this.p){p.t+=dt;if(p.t<.55){p.vx*=1-2.2*dt;p.vy-=5.2*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const h=zemin(p.x,p.y+.5);if(h>-50&&p.y<h+.18){p.y=h+.18;p.vy=Math.abs(p.vy)*.4}}else{const dx=k.x-p.x,dy=k.y+1.1-p.y,u=Math.hypot(dx,dy)||1,hz=Math.min(16,3+(p.t-.55)*16);if(u<.34||p.t>6){al(1);continue}const g=Math.min(1,dt*9);p.vx+=(dx/u*hz-p.vx)*g;p.vy+=(dy/u*hz-p.vy)*g;p.x+=p.vx*dt;p.y+=p.vy*dt}this.p[j++]=p}this.p.length=j;
  for(let i=0;i<this.n;i++){const p=this.p[i];if(p){const h=Math.hypot(p.vx,p.vy);this.a.setXYZW(i,p.x,p.y,p.z,p.b*(1+.15*Math.sin(t*14+i)));this.b.setXYZ(i,Math.atan2(p.vy,p.vx),1+Math.min(1.6,h*.12),sik((p.t+.3)*5))}else this.a.setXYZW(i,0,-99,0,0)}this.a.needsUpdate=this.b.needsUpdate=true}}
/* ---- kaya dişleri: savaş alanının iki ucu ---- */
class Disler{constructor(s){this.g=new THREE.Group();this.g.visible=false;s.add(this.g);const m=gravur({renk:0xbfae8d,ton:[.90,.98,1.06]}),gg=['kaya2','kaya1','kaya2','kaya1'].map(a=>{let g;M[a].scene.traverse(o=>{if(o.isMesh)g=o.geometry});return g});this.l=[];
  for(const y of[-1,1])[[-1.25,.62,1.55,0],[-.35,.50,1.30,1],[.55,.42,.95,2],[1.2,.40,.62,3]].forEach(([z,w,h,i])=>{const o=new THREE.Mesh(gg[i],m);o.castShadow=o.receiveShadow=true;o.scale.set(w,h,w);o.rotation.y=i*1.9+y;o.userData={y,z,i,h};this.g.add(o);this.l.push(o)});this.u=0;this.no=-1}
 guncelle(no,dt){const ac=no>=0;if(ac&&this.no!==no){this.no=no;this.u=0}this.u=sik(this.u+(ac?dt*1.5:-dt*1.2));this.g.visible=this.u>.001&&this.no>=0;if(!ac&&this.u<=0)this.no=-1;if(!this.g.visible)return;const al=((this.T||DALGA)[this.no]||DALGA[0]).al;for(const o of this.l){const q=o.userData,x=al[q.y>0?1:0]+q.y*(.18+.12*(q.i%2)),u=sik(this.u*1.5-q.i*.13),h=zemin(x-q.y*.5,99);o.position.set(x,(h>-50?h:0)-3.4*q.h*.62*(1-u*(2-u))+q.h*.45,q.z);o.rotation.z=q.y*-.10*(q.i%2?1:-.4)}}}
export class SuruCiz{
 constructor(S){const s=S.s;this.er=Array.from({length:ERS},(_,i)=>new TasEr(s,i));this.ok=Array.from({length:OKS},(_,i)=>new Okcu(s,i));this.bas=new SuruBasi(s);this.yl=Array.from({length:YIS},(_,i)=>new Yilan(s,i));this.yparca=kir(this.yl[0].govde,YPARCA,1);this.ypm=tasMal(true);this.ucan=[];this.s=s;const g=Object.values(this.er[0].et)[0];this.parca=g?kir(g):[];this.pm=tasMal();this.yig=new Yigin(s,this.pm);this.tn=new Taneler(s);this.dis=new Disler(s);this.no=-1}
 sil(){this.tn.sil();this.yig.sil();this.no=-1;this.dis.no=-1;this.dis.u=0;this.dis.g.visible=false;for(const b of[...this.er,...this.ok,this.bas])b.dis.visible=false;for(const b of[...this.er,...this.ok,...this.yl]){b.gizle();b.od=null}for(const u of this.ucan)u.o.visible=false}
 /* düşen kalkan: döne döne savrulur, yere çarpar, batar */
 kalkanAt(E,k,yon){let b=null,m=1.2,i=0;for(const e of E)if(e.ad==='er'){const q=this.er[i++],f=Math.abs(e.x-k.x);if(f<m&&q.kal){m=f;b=q}}let u=this.ucan.find(u=>!u.o.visible);if(!u){if(this.ucan.length>2)return;const o=sert('askalkan',{renk:0xb9ae95,ton:[.86,.98,1.06],met:.12});o.scale.setScalar(1.16);this.s.add(o);u={o,v:v3()};this.ucan.push(u)}u.o.visible=true;if(b){u.o.position.copy(b.kal.position);u.o.quaternion.copy(b.kal.quaternion);b.kal.visible=false}else u.o.position.set(k.x,k.y+1,.1);u.v.set(yon*(2.4+Math.random()),3.6,1.1);u.t=0;u.w=yon*-7}
 kalkanUc(dt){for(const u of this.ucan){if(!u.o.visible)continue;u.t+=dt;const p=u.o.position;u.v.y-=13*dt;p.addScaledVector(u.v,dt);u.o.rotateX(u.w*dt);const h=zemin(p.x,p.y+.4);if(h>-50&&p.y<h+.12&&u.t<1.3){p.y=h+.12;u.v.y*=-.32;u.v.x*=.5;u.v.z*=.4;u.w*=.35}if(u.t>1.3){u.v.set(0,-.6,0);u.w=0}if(u.t>2||p.y<-9)u.o.visible=false}}
 tane(k,n){if(n)this.tn.at(k.x,k.y+(k.ad==='kurt'?.6:1),n)}
 kapat(no){this.no=no}ac(){this.no=-1}
 guncelle(E,S,dt,t,{x,oda,kisi,al,oklar,sac,yanik=0,cal}){if(oda){if([...this.er,...this.yl].some(b=>b.dis.visible))this.sil();return}
  let i=0,j=0,l=0;for(const e of E){if(e.ad==='yilan'){const b=this.yl[l++],g=Math.abs(e.x-x)<12&&e.d!=='olu';if(e.d==='olu'&&b.od&&b.od!=='olu'&&b.dis.visible&&b.p.cik>.3)this.yig.at(b,this.yparca,e.oy||1,1,this.ypm);b.od=e.d;if(b.dis.visible!==g){if(g){b.gizle();b.aci=e.yon>0?1.2:-1.2}b.dis.visible=g;if(!g)b.gizle()}if(g)b.guncelle(e,dt,t,sac);continue}
   const b=e.ad==='er'?this.er[i++]:e.ad==='okcu'?this.ok[j++]:e.ad==='bas'?this.bas:null;if(!b)continue;const uz=Math.abs(e.x-x)>12;let g=!uz&&!(e.d==='olu'&&e.st>(e.ad==='bas'?3.4:e.ad==='okcu'?2.6:0));
   if(e.ad==='er'&&e.d==='olu'&&b.od&&b.od!=='olu'&&!uz){this.yig.at(b,this.parca,e.oy||1,e.uc?1.2:1);g=false}   // kırılma anı
   if(e.uc&&e.ad==='er')g=false;b.od=e.d;if(b.dis.visible!==g){b.dis.visible=g;if(!g&&b.gizle)b.gizle()}
   if(g){b.yanik=yanik;if(e.ad==='okcu'&&e.d==='olu'){const f=b.ortakPoz;b.ortakPoz=()=>['aol',Math.min(2.23,.1+e.st*1.9),22];b.guncelle(e,dt,t,oklar);b.ortakPoz=f}else b.guncelle(e,dt,t,oklar);if(b.acildi){b.acildi=0;cal&&cal('golge');sac&&sac.at('isik',e.x,e.y+1,.2,0,14)}else if(b.giz>.6&&sac&&Math.abs(e.vx)>1&&Math.random()<dt*7)sac.at('toz',e.x,e.y+.05,.1,-Math.sign(e.vx),2);if(e.d==='olu'&&e.ad!=='er')b.dis.position.y-=Math.max(0,e.st-(e.ad==='bas'?2.6:1.9))*1.1}}
  for(const o of S.ok)if(!o.bit&&!o.durdu&&o.cins!==YUV)oklar.koy(o.x,o.y,-.12,Math.atan2(o.vy,o.vx),o.dost?1.9:1.45,o.dost?.22:.17,o.dost?1:3,Math.min(1,o.t*30+.3));
  this.kalkanUc(dt);this.yig.guncelle(dt);this.tn.guncelle(dt,t,kisi,al);this.dis.T=S.D;this.dis.guncelle(S.no,dt)}
}
