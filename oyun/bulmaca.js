// İkili bulmaca: Aragon zinciri tutar, Meri yazıtın işaretlerini sırayla yakar. İşaretler çivi yazısından esinle uyduruldu.
import * as THREE from 'three';
import {gravur} from './gravur.js';import {M} from './sahne.js';import {BUL,KY,TASH,D} from './kural.js';
// [x, y, boy, dönüş] kama başları; 0..1 kutu
const I=[[[.5,.06,.88,0],[.08,.5,.84,-1.5708]],[[.2,.1,.8,0],[.5,.1,.8,0],[.8,.1,.8,0]],[[.06,.26,.62,-1.5708],[.06,.66,.62,-1.5708],[.86,.1,.8,0]],[[.62,.08,.56,.85],[.2,.5,.56,-.85],[.85,.1,.8,0]],
 [[.5,.02,.45,0],[.5,.98,.45,3.1416],[.02,.5,.45,-1.5708],[.98,.5,.45,1.5708],[.16,.16,.4,-.785],[.84,.16,.4,.785],[.16,.84,.4,-2.356],[.84,.84,.4,2.356]],[[.1,.08,1.05,-.72],[.9,.08,1.05,.72]]];
export function isaret(x,no,X,Y,B,renk){x.fillStyle=renk;for(const[a,b,L,d]of I[no]){x.save();x.translate(X+a*B,Y+b*B);x.rotate(d);const w=B*.115,l=L*B;x.beginPath();x.moveTo(-w,0);x.lineTo(w,0);x.lineTo(w*.30,w*1.5);x.lineTo(w*.16,l);x.lineTo(-w*.16,l);x.lineTo(-w*.30,w*1.5);x.fill();x.restore()}}
const kar=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const tahta=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;t.anisotropy=4;return{c,x:c.getContext('2d'),t}};
export class Bulmaca{
 constructor(S){this.S=S;const koyu=gravur({renk:0xa08e74});
  this.tas=S.koy('agirlik',BUL.tas,KY,0,1,0,gravur({renk:0xd2c2a4}));this.direk=S.koy('direk',BUL.kol+.86,KY,-.9,1,0,S.tas2);this.aski=S.koy('aski',BUL.tas,KY,-1.25,1,0,S.tas2);
  this.st=S.koy('stel',BUL.stel,KY,-1.55,.94,.06);this.yz=S.koy('stel',BUL.yazit,KY,-1.75,.94,0);
  const lev=(w,h,g,x,y,z)=>{const T=tahta(...g),m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:T.t,transparent:true}));m.position.set(x,y,z);S.s.add(m);T.m=m;return T};
  this.ip=lev(.84,2.02,[210,505],BUL.stel+.015,KY+1.62,-1.55+.245);this.ip.m.rotation.y=.06;this.yt=lev(.84,2.02,[210,505],BUL.yazit,KY+1.62,-1.75+.245);
  let g;M.halka.scene.traverse(o=>{if(o.isMesh)g=o.geometry});this.N=74;this.zin=new THREE.InstancedMesh(g,koyu,this.N);this.zin.castShadow=true;this.zin.frustumCulled=false;S.s.add(this.zin);this.o3=new THREE.Object3D();this.son=-1;this.kay=0;this.kur()}
 kur(){this.sira=kar([0,1,2,3,4,5]).slice(0,4);this.yer=kar([0,1,2,3]);this.adim=0;this.karistir();this.ipucu();this.yazit()}
 karistir(){this.pan=kar([0,1,2,3,4,5])}
 // sıra numarası çentikle yazılı; satırların yeri karışık
 ipucu(){const{x,c,t}=this.ip,W=c.width,H=c.height/4;x.clearRect(0,0,W,c.height);x.fillStyle='#dfd0b1';x.fillRect(0,0,W,c.height);x.strokeStyle='#2a1e16';x.lineWidth=5;x.strokeRect(4,4,W-8,c.height-8);
  this.yer.forEach((n,r)=>{const y=r*H;if(this.gizli){x.lineWidth=2;x.globalAlpha=.55;for(let i=0;i<9;i++){x.beginPath();x.moveTo(24+(i*47%60),y+18+i*11);x.lineTo(W-30-(i*31%70),y+14+i*11.5);x.stroke()}x.globalAlpha=1;return}if(r){x.lineWidth=2.5;x.beginPath();x.moveTo(12,y);x.lineTo(W-12,y);x.stroke()}for(let i=0;i<=n;i++){x.fillStyle='#7e1824';x.fillRect(20+(i%2)*21,y+H*.5-(n>1?27:12)+(i>>1)*30,13,24)}isaret(x,this.sira[n],W*.44,y+H*.13,H*.74,'#1d1510')});t.needsUpdate=true}
 yazit(){const{x,c,t}=this.yt,W=c.width,H=c.height/4;x.clearRect(0,0,W,c.height);x.fillStyle='#cdbc9b';x.fillRect(0,0,W,c.height);x.strokeStyle='#2a1e16';x.lineWidth=5;x.strokeRect(4,4,W-8,c.height-8);
  for(let r=0;r<4;r++){const y=r*H,ac=r<this.adim;x.lineWidth=2.5;x.strokeRect(W*.18,y+12,W*.64,H-24);if(ac){x.fillStyle='#fff8e4';x.fillRect(W*.18,y+12,W*.64,H-24);isaret(x,this.sira[r],W*.29,y+H*.16,H*.68,'#7e1824')}}t.needsUpdate=true}
 bas(i){const n=this.pan[i];if(n===this.sira[this.adim]){this.adim++;this.yazit();return this.adim===4?'coz':'dogru'}this.adim=0;this.yazit();this.karistir();return'yanlis'}
 guncelle(t,cek){const h=D.tas*TASH,sal=D.tas>.02&&D.tas<.98&&!cek?0:0;this.tas.position.y=KY+h+(cek&&D.tas>.95&&!D.coz?.012*Math.sin(t*31):0)+sal;
  if(Math.abs(h-this.son)<.0005)return;this.son=h;
  // zincir: yerdeki uç, eller, iki çark, taşın halkası
  const r=.35,z=.1,a=[BUL.kol+.86,KY+3.42],b=[BUL.tas,KY+6.02],L=.158,yol=[];const ek=(x,y)=>yol.push([x,y]);
  const ax=a[0]-r;ek(ax,KY+.05);ek(ax,a[1]);const dx=b[0]-a[0],dy=b[1]-a[1],u=Math.atan2(dy,dx)+Math.PI/2;
  for(let i=0;i<=7;i++){const q=Math.PI+(u-Math.PI)*i/7;ek(a[0]+r*Math.cos(q),a[1]+r*Math.sin(q))}for(let i=0;i<=9;i++){const q=u-u*i/9;ek(b[0]+r*Math.cos(q),b[1]+r*Math.sin(q))}ek(BUL.tas+.02,KY+h+2.82);
  let i=0,s=0,git=(h%(L*2))+L*.2,k=0;const O=this.o3;for(let n=0;n<this.N;n++){let ok=false;while(i<yol.length-1){const p=yol[i],q=yol[i+1],m=Math.hypot(q[0]-p[0],q[1]-p[1]);if(git<=s+m){const f=(git-s)/m;O.position.set(p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,z);O.rotation.set(0,0,Math.atan2(q[1]-p[1],q[0]-p[0])-Math.PI/2);O.rotateY(k%2?1.35:-.2);O.scale.setScalar(1);ok=true;break}s+=m;i++}
   if(!ok){O.position.set(0,-99,0);O.scale.setScalar(.001)}O.updateMatrix();this.zin.setMatrixAt(n,O.matrix);git+=L;k++}this.zin.instanceMatrix.needsUpdate=true}
}
