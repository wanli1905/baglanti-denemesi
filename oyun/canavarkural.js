// Göl canavarının kuralları. Çizim yok. Meri'nin işi göze ışık oku atmak ve suyun altını görmek, Aragon'un işi kaçıp yere düşen başa vurmak.
import {AG} from './agachal.js';import {GOL,BULUS,gec,tamMi,tamOdul,tehlike,siyrik,patla,isaKoy,gectiMi} from './kural.js';
const sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,yum=u=>{u=sik(u);return u*u*(3-2*u)},ic=(a,b,t)=>a+(b-a)*t;
const SURE={hazir:[1.40,1.14,.94],sapli:[1.9,1.45,1.15],bek:[.95,.62,.38],alti:[3.2,2.7,2.2]};
/* aşama ilerledikçe: ardarda çakma, geri dönen süpürme, peş peşe dalga, ikinci dalış */
const ART={cak:[0,.45,.7],tara:[0,.5,.8],dal:[0,0,.5]},sans=(e,a)=>Math.random()<ART[a][e.faz];
const SIRA=[['cak','tara','cak'],['dal','cak','dalga','tara'],['dalga','cak','dal','tara']];
/* ilk iki saldırı öğretir, sonrası sıra tutmaz; aynı saldırı üst üste gelmez */
function secS(e,f){const S=SIRA[f];if(e.say<2){const a=S[e.say++%S.length];e.on2=a;return a}e.say++;let a;do a=S[Math.random()*S.length|0];while(a===e.on2&&Math.random()<.85);e.on2=a;return a}
const ofke=e=>e.can<=e.en*(2-e.faz)/3+e.en*.12;   // aşamanın sonuna yaklaşınca hırçınlaşır
export const YAT=[5.0,4.3,3.7],HIZD=7.2;const Y=GOL.y;
export const canavar=()=>({ad:'canavar',x:213.5,y:Y,vx:0,yon:-1,d:'bekle',st:0,can:132,en:132,zirh:0,faz:0,agir:false,T:{hazir:1,vurus:.2,dinlen:1},say:0,bek:1.2,hx:211,hy:-4,tur:'',ax:206,isikli:false,isikT:0,tir:0,kutlu:0,ikinci:0,itme:0,dalga:[],kaya:[]});
/* savunmasız yer: tahtaya saplanan ya da yere serilen baş */
export const acik=e=>e.d==='sapli'||e.d==='yat'?e.hx:null;
export const yum1=e=>e.d==='yat';
export const isikGerek=e=>['hazir','sapli','asili','tut'].includes(e.d)||e.d==='alti'||e.d==='buz'&&!e.kutlu&&e.tir>.5;
export const yokHedef=e=>['bekle','dalis','alti','olu','kap'].includes(e.d);
export const sert=e=>e.faz>=2&&(e.d!=='kalk'||e.st>.9);                 // iskele kırıldı mı
/* boyun eğrisi: su altındaki dipten başa dört nokta; çizim de tırmanış da bunu kullanır */
export function egri(e,P){const s=-e.yon,p=e.egim??.2,cx=-s*Math.cos(p),cy=-Math.sin(p),H=P||[[0,0,0],[0,0,0],[0,0,0],[0,0,0]];
 const hx=e.hx-cx*.95,hy=e.hy-cy*.95,z=e.hz??-.2;let B=[e.x,-2.4,-4.6],b1=[e.x+s*.9,1.6+.45*Math.max(0,hy),-4.2],b2=[hx-cx*1.9+s*.5,hy-cy*1.9+1.7,z-1.5];
 if(e.d==='firla'||e.d==='asili'){B=[e.ax+s*.5,-5,-1.5];b1=[e.ax+s*1.1,-1,-1.5];b2=[hx-cx*2+s*.5,hy-cy*2,z-.4]}
 if(e.d==='buz'||e.d==='sonvur'){B=[e.x,-1.4,-2.6];b1=[e.x+s*.6,2.0,-2.4];b2=[hx+s*2.2,hy+.7,z-.8]}
 if(e.d==='yat')b2=[hx+s*2.3,1.9,z-1.9];
 H[0].splice(0,3,...B);H[1].splice(0,3,...b1);H[2].splice(0,3,...b2);H[3].splice(0,3,hx,hy,z);return H}
export function egriNokta(H,u){const v=1-u,a=v*v*v,b=3*v*v*u,c=3*v*u*u,d=u*u*u;return[0,1,2].map(i=>a*H[0][i]+b*H[1][i]+c*H[2][i]+d*H[3][i])}
function vurul(k,e,n,it,olay,blok){if(siyrik(k,e,olay))return false;if(k.koru>0||['dus','kalk','tutsak','boyun','sonvur'].includes(k.d)){if(k.d==='kacin'&&!e.siyir){e.siyir=1;olay('siyrildi',k)}return false}
 if(tamMi(k)){tamOdul(k,olay);return true}
 if(blok&&k.d==='kalkan'){if(k.st<.26){k.karsi=1.2;olay('karsila',k)}else olay('kalkan',k);k.itme=it*.55;k.sars=k.st+.28;return true}
 k.can-=n;k.itme=it;k.koru=.9;if(k.can<=0){k.can=0;gec(k,'dus');olay('dustu',k)}else{gec(k,'yara');olay('yara',k)}return true}
const dalgaVur=(d,k)=>Math.abs(d.x-k.x)<.5&&k.y<Y+.6;
const kiyi=x=>sik(x,GOL.x0+.6,GOL.x1-.6),saglam=x=>{for(const[a,b]of GOL.del)if(x>a-.5&&x<b+.5)x=x<(a+b)/2?a-.7:b+.7;return kiyi(x)};
/* kaçmanın tam zamanı: düğme parlar, kaçış da dalganın ve süpüren başın altından geçer */
export function tehlikeBak(e,k){const S=SURE.hazir[e.faz]*(ofke(e)?.9:1),u=e.hx-k.x;
 for(const d of e.dalga)if(!d.v&&(k.x-d.x)*d.yon>-.3&&Math.abs(d.x-k.x)<4)tehlike(k,-d.yon);
 if((e.d==='hazir'&&e.st>S-.40||e.d==='vur')&&Math.abs(e.ax-k.x)<1.5)tehlike(k,0);
 else if(e.d==='thazir'&&e.st>SURE.hazir[e.faz]*.95-.34&&Math.abs(u)<4.6)tehlike(k,Math.sign(u));
 else if(e.d==='tara'){const y=e.geri?-e.yon:e.yon;if(-u*y>-.3&&Math.abs(u)<4.4)tehlike(k,-y)}
 else if((e.d==='alti'&&e.kab&&e.st>SURE.alti[e.faz]-.44||e.d==='firla')&&Math.abs(e.ax-k.x)<1.4)tehlike(k,0)}
/* h: bakılan kişi, k: Aragon (yarası burada sayılır), g: tırmanış girdisi */
export function canavarAdim(e,h,dt,olay,k=h,g={}){
 tehlikeBak(e,k);e.st+=dt;e.irk=Math.max(0,(e.irk||0)-dt);const f=e.faz,s=-e.yon;let tx=e.x-s*2.4,ty=3.7,hizi=2.6,ex=.25,hz=-.2,xh=null;const sal=e.st+(e.say||0)*2.1;
 for(const d of e.dalga){d.t+=dt;d.x+=d.yon*dt*HIZD;if(!d.p&&(k.x-d.x)*d.yon>0&&Math.abs(d.x-k.x)<3.07){d.p=1;olay('parilti',{ad:'dalga',x:d.x,y:Y+1.1,yon:d.yon})}if(!d.v&&dalgaVur(d,k)){d.v=1;e.siyir=0;vurul(k,e,1,d.yon*6.5,olay,true)}}
 e.dalga=e.dalga.filter(d=>d.t<4&&d.x>GOL.x0-4&&d.x<GOL.x1+4);
 if(e.d==='bekle'){ty=-4;if(k.x>203.4){gec(e,'uyan');olay('cuyan',e)}}
 else if(e.d==='uyan'){const u=yum((e.st-.7)/1.6);ty=ic(-4,4.5,u);ex=ic(-.9,e.st>1.9&&e.st<3.2?-.35:.25,u);hizi=6;if(e.st>1.9&&!e.kuk){e.kuk=1;olay('ckukre',e)}if(e.st>3.5){gec(e,'yer');e.bek=.6}}
 else if(e.d==='yer'){if(h.x>GOL.x1-5&&e.yon<0)e.yon=1;else if(h.x<GOL.x0+5&&e.yon>0)e.yon=-1;
  xh=h.x-e.yon*4.6;tx=e.x-s*2.5+.35*Math.sin(sal*1.3);ty=3.7+.28*Math.sin(sal*1.7);{const bk=Math.atan2(e.hy-(h.y+1.0),Math.max(1.2,Math.abs(h.x-e.hx)));ex=sik(bk*.85+.05*Math.sin(sal*2.1),.04,.85);tx+=s*-.5*Math.sin(sal*.6);if(ofke(e)){tx+=.12*Math.sin(sal*13);ty+=.10*Math.sin(sal*11)}}
  if(['dus','kalk'].includes(h.d)){ty=4.7;ex=-.22+.1*Math.sin(sal*3);e.bek=Math.max(e.bek,.8);if(!e.gur){e.gur=1;olay('ckukre',e)}}else e.gur=0;
  e.bek-=dt*(ofke(e)?1.5:1);
  if(e.bek<=0&&Math.abs(h.x-e.x)<9){const a=secS(e,f);e.tur=a;e.sahte=a==='cak'&&f>0&&e.say>2&&Math.random()<.28?1:0;e.siyir=0;e.isikli=false;e.zin=0;gec(e,{cak:'hazir',tara:'thazir',dal:'dalis',dalga:'dhazir'}[a]);olay('chazir',e)}}
 else if(e.d==='hazir'){const S=SURE.hazir[f]*(ofke(e)?.9:1);if(e.st<S*.74)e.ax=kiyi(h.x+(h.vx||0)*.12);tx=e.ax+s*1.5;ty=4.35;ex=.62;hizi=5;xh=e.ax+s*4.4;if(gectiMi(e,dt,S-.18))olay('parilti',e);if(e.sahte&&e.st>S*.58){e.sahte=0;e.tez=1;gec(e,'cek');e.st=.3;olay('csahte',e)}else if(e.st>S)gec(e,'vur')}
 else if(e.d==='sende'){tx=e.ax+s*.9;ty=ic(4.5,2.4,sik((e.st-.35)/.4));ex=-.5+e.st*1.6;hizi=9;if(e.st>.75){e.ax=saglam(e.ax+s*.4);gec(e,'yat');olay('cyat',e)}}
 else if(e.d==='vur'){tx=e.ax;ty=.55;ex=1.05;hizi=26;if(e.st>.16){e.hx=e.ax;e.hy=.55;gec(e,'sapli');olay('cvur',e);if(Math.abs(k.x-e.hx)<1.15&&k.y<Y+1.5)vurul(k,e,k.d==='kalkan'?1:2,(k.x>e.hx?1:-1)*5,olay,false)}}
 else if(e.d==='sapli'){tx=e.ax;ty=.52;ex=.95;hizi=20;if(e.isikli){e.ax=saglam(e.ax);gec(e,'yat');olay('cyat',e)}else if(e.st>SURE.sapli[f]){if(!e.zin&&sans(e,'cak')&&!['dus','kalk'].includes(h.d)){e.zin=1;e.siyir=0;e.sahte=0;gec(e,'hazir');e.st=SURE.hazir[f]*.30;olay('ccek',e);olay('chazir',e)}else{gec(e,'cek');olay('ccek',e)}}}
 else if(e.d==='cek'){tx=e.x-s*2.4;ty=3.6;hizi=4;if(e.st>.7){gec(e,'yer');e.bek=e.tez?.15:SURE.bek[f];e.tez=0}}
 else if(e.d==='yat'){tx=e.ax;ty=.42;ex=.10+.03*Math.sin(e.st*3);hz=.05;hizi=14;xh=e.ax+s*4.6;const es=e.en*(2-f)/3;if(e.can<=es||e.st>YAT[f])kalk(e,k,olay,es)}
 else if(e.d==='kalk'){tx=e.x-s*1.6;ty=4.4;ex=e.st>.3&&e.st<1.5?-.4:.2;hizi=4.4;if(e.st>.9&&e.st-dt<=.9&&e.kir){e.kir=0;olay('ckir',e)}if(e.st>1.9){gec(e,'yer');e.bek=.5}}
 else if(e.d==='thazir'){tx=h.x+s*3.7;ty=1.15;ex=.12;hizi=4.4;xh=h.x+s*6.4;e.ax=tx;if(gectiMi(e,dt,SURE.hazir[f]*.95-.1))olay('parilti',e);if(e.st>SURE.hazir[f]*.95){gec(e,'tara');e.x0=e.hx;e.geri=0;olay('ctara',e)}}
 else if(e.d==='tara'){if(e.geri)e.st-=2*dt;const q=sik(e.st/.72),ty1=e.geri?s:-s;e.hx=e.x0-s*8.2*q;e.hy=.55+.25*q;tx=e.hx;ty=e.hy;ex=.10;xh=e.hx+s*4.4;hizi=30;if(Math.abs(e.hx-k.x)<.95&&k.y<Y+.85)vurul(k,e,1,ty1*5.5,olay,true);if(e.geri?q<=0:q>=1&&!sans(e,'tara')){e.geri=0;gec(e,'cek')}else if(!e.geri&&q>=1){e.geri=1;e.siyir=0;e.st=.72+.38;olay('parilti',e);olay('ctara',e)}}
 else if(e.d==='dalis'){const q=sik(e.st/1.05);tx=e.x-s*(1.2+.6*q);ty=q<.35?4.6:ic(4.6,-5,yum((q-.35)/.65));ex=q<.35?-.2:1.35;hizi=11;hz=-3.4;if(e.st>.85&&e.st-dt<=.85)olay('cdal',e);if(e.st>1.15){gec(e,'alti');e.ax=e.hx=kiyi(e.x);e.hy=-5}}
 else if(e.d==='alti'){const S=SURE.alti[f];tx=e.ax;ty=-5;hz=-.4;ex=-1.35;hizi=30;if(e.st<S-.62){const u=h.x+(h.vx||0)*.1-e.ax;e.ax=kiyi(e.ax+Math.sign(u)*Math.min(Math.abs(u),dt*(3.5+.5*f)))}else if(!e.kab){e.kab=1;e.ax=saglam(e.ax);olay('ckabar',e)}e.x=e.ax+s*.6;if(e.st>S){e.kab=0;gec(e,'firla');e.hx=e.ax;e.siyir=0;olay('cfirla',e)}}
 else if(e.d==='firla'){const q=sik(e.st/.24);e.hx=e.ax;e.hy=ic(-1.5,3.9,q);tx=e.hx;ty=e.hy;ex=-1.32;hizi=30;if(q>.2&&Math.abs(k.x-e.hx)<1.05&&k.y<Y+2.4)vurul(k,e,2,(k.x>e.hx?1:-1)*5,olay,false);if(q>=1)gec(e,'asili')}
 else if(e.d==='asili'){if(e.st>1.2&&!e.isikli&&!e.zin&&f>1){e.zin=1;if(sans(e,'dal')){e.siyir=0;gec(e,'dalis');return}}tx=e.ax-s*.5*sik(e.st);ty=4.1-.3*e.st;ex=ic(-1.2,.2,sik(e.st/1.3));hizi=8;xh=e.ax+s*4;if(e.isikli)gec(e,'sende');else if(e.st>1.7)gec(e,'cek')}
 else if(e.d==='dhazir'){tx=e.x+s*.6;ty=2.6;ex=-.1;hizi=3.6;xh=h.x+s*7.2;if(e.st>SURE.hazir[f]){gec(e,'dalgaat');const x=e.x+s*.5;e.dalga.push({x,yon:-s,t:0});e.ikinci=f>1?1.15:0;e.ard=f>0?.72:0;olay('cdalga',{...e,hx:x})}}
 else if(e.d==='dalgaat'){tx=e.x-s*3.4;ty=1.7;ex=.55;hizi=8;if(e.ard>0){e.ard-=dt;if(e.ard<=0){const x=e.x+s*.5;e.dalga.push({x,yon:-s,t:0});olay('cdalga',{...e,hx:x})}}if(e.ikinci>0){e.ikinci-=dt;if(e.ikinci<=0){const x=s>0?GOL.x0-2.5:GOL.x1+2.5;e.dalga.push({x,yon:s,t:0});olay('cdalga',{...e,hx:x})}}if(e.st>[1.3,1.9,2.4][f])gec(e,'cek')}
 else if(e.d==='kap'){const q=e.st;xh=k.x+s*4.8;if(q<.75){tx=k.x+s*3.0;ty=2.5;ex=-.1;hizi=5}else{tx=k.x+s*.35;ty=k.y+1.25;ex=.12;hizi=20}if(q>.98){gec(e,'tut');e.sik=0;k.can=Math.max(2,k.can);k.vx=k.vy=k.itme=0;gec(k,'tutsak');olay('ctut',e)}}
 else if(e.d==='tut'){tx=e.x-s*2.9+.25*Math.sin(e.st*2.2);ty=3.5+.3*Math.sin(e.st*3.1);ex=-.12+.14*Math.sin(e.st*4.3);hizi=3.6;e.sik+=dt;if(e.sik>3){e.sik=0;if(k.can>1){k.can--;olay('csik',k)}}
  k.d='tutsak';k.yon=s;k.x=e.hx-s*.12;k.y=e.hy-1.18;k.zz=e.hz+.26}
 else if(e.d==='buz'){tx=e.x-s*3.3;ty=2.55;ex=.10;hizi=3;hz=-.1;const H=egri(e);
  if(e.st<.55&&k.d==='tutsak'){k.y=e.hy-1.3-e.st*1.2}else{if(k.d!=='boyun'){gec(k,'boyun');olay('cbin',e)}k.st+=dt;const o0=e.tir;if(e.tir<1){e.tir=Math.min(1,e.tir+dt*.3+(g.bas?.05:0));k.kos=e.tir>o0?1:0;if(e.tir>=1)olay('ctepe',e)}
   const u=.30+.66*e.tir,[x,y,z]=egriNokta(H,u),r=ic(.62,.30,u),[x2,y2]=egriNokta(H,Math.min(1,u+.03));k.yon=-s;k.x=x;k.y=y+r*(e.tir<1?.72:.95);k.zz=z;k.dik=Math.atan2(y2-y,Math.abs(x2-x));
   if(e.tir>=1){k.kos=0;if(e.kutlu&&g.bas&&e.bekv){gec(e,'sonvur');gec(k,'sonvur');k.x0=k.x;k.y0=k.y;olay('csonvur',e)}e.bekv=e.kutlu}}}
 else if(e.d==='sonvur'){tx=e.hx;ty=e.hy;ex=.10;const u=sik(e.st/.62);k.x=ic(k.x0,e.hx-s*.1,u);k.y=ic(k.y0,e.hy+.32,u)+1.45*4*u*(1-u);k.zz=e.hz;k.st+=dt;if(u>=1){e.can=0;gec(e,'olu');olay('colu',e)}}
 else if(e.d==='olu'){const t=e.st;tx=e.x-s*(1.6+.9*Math.sin(t*5)*Math.exp(-t*.5));ty=t<2.4?3.9+.7*Math.sin(t*6):ic(3.9,-7,yum((t-2.4)/2.2));ex=t<2.4?-.6+.5*Math.sin(t*7):.9;hizi=t<.7?1:6;
  if(k.d==='sonvur'||k.d==='boyun'){if(t<.7){k.x=e.hx-s*.1;k.y=e.hy+.32}else{k.x0=k.x;gec(k,'hava');k.vy=3.4;k.vx=0;k.itme=-s*4;k.koru=3;k.zz=0;k.yon=s}}
  if(t>2.9&&t-dt<=2.9)olay('cbat',e)}
 if(e.irk>0&&['yer','hazir','cek','thazir','dhazir','yat'].includes(e.d)){const q=e.irk/.3;ex-=.45*q;ty+=(e.d==='yat'?.18:.5)*q;tx-=s*.35*q}
 const o=Math.min(1,dt*hizi);if(!['firla','tara'].includes(e.d)){e.hx+=(tx-e.hx)*o;e.hy+=(ty-e.hy)*o}e.egim=(e.egim??.2)+(ex-(e.egim??.2))*Math.min(1,dt*Math.max(7,hizi*.8));e.hz=(e.hz??-.2)+(hz-(e.hz??-.2))*Math.min(1,dt*6);
 if(xh!==null){const u=sik(xh,GOL.x0-1,GOL.x1+1)-e.x,hh=sik(u*1.6,-4.2,4.2);e.vx+=(hh-e.vx)*Math.min(1,dt*4)}else e.vx*=Math.exp(-6*dt);if(!['alti','firla','buz','sonvur','tut'].includes(e.d))e.x+=e.vx*dt}
function kalk(e,k,olay,es){const f=e.faz;if(e.can<=es){if(f<2){e.faz++;e.can=es;e.kir=e.faz===2?1:0;e.say=0}else{e.can=0;gec(e,'kap');olay('ckap',e);return}}gec(e,'kalk');olay('ckalk',e);if(Math.abs(k.x-e.hx)<2.6&&k.d!=='dus')k.itme=(k.x>e.hx?1:-1)*5}
/* Meri'nin ışığı: göze gelirse kör eder, tutarken Aragon'u kurtarır, sonda kılıcı kutsar */
export function canavarIsik(e,x,olay){
 if(e.d==='tut')return canavarDon(e,olay);
 if(e.d==='buz'){if(!e.kutlu){e.kutlu=1;olay('ckutlu',e)}return true}
 if(!['hazir','sapli','asili'].includes(e.d)||e.isikli)return false;e.isikli=true;e.isikT=e.st;isaKoy(e,olay);olay('ckor',e);if(e.d==='hazir')gec(e,'sende');return true}
const ERIM={agr:[2.3,.60,.78,4],drb:[1.6,.08,.22,1],vur1:[1.9,.13,.24,1],vur2:[1.9,.1,.22,1],vur3:[2.05,.17,.3,2],vur4:[2.2,.13,.38,3],atil:[1.7,.05,.26,2],karsi:[1.9,.13,.25,1],karsi2:[2.2,.19,.36,4],hvur:[1.9,.1,.26,1],hvur2:[1.9,.08,.24,1],hvur3:[2.1,.16,.34,2]};
export function canavarKilic(k,e,olay){const a=acik(e);if(a===null||k.vurdu?.includes(e))return;let g=0;
 if(k.d==='dalis'){if(!k.indi||k.st>.09||Math.abs(a-k.x)>2.2)return;g=3}else{const v=ERIM[k.d];if(!v||k.st<v[1]||k.st>v[2])return;const m=(a-k.x)*k.yon,cv=k.d==='vur4'||k.d==='karsi2'?-1.7:-.7;if(m<cv||m>v[0]+.75||k.y>e.y+2.2)return;g=v[3]+(k.d==='agr'&&AG.agr===1?2:k.d==='vur4'&&AG.bitir?1:0)}
 (k.vurdu||=[]).push(e);if(k.kilis>0&&e.d==='sapli'&&!e.isikli){k.kilis=0;canavarIsik(e,k.x,olay);return}   // tam zamanında kalkanla dolan kılıç başı yere serer
 if(k.sert>0){g*=2;k.sert=0}if(k.kut>0)g*=1.5;if(e.d==='yat')g+=patla(k,e,false,olay,4);const q={x:k.x+Math.sign(a-k.x||1)*Math.min(1.1,Math.abs(a-k.x)),y:e.y,ad:'canavar',itme:k.yon};
 if(e.d==='sapli'){g*=.35;olay('cpul',q)}else{e.irk=.26;olay('cyara',q)}yara(e,g)}
function yara(e,g){e.can-=g;const es=e.en*(2-e.faz)/3;if(e.can<=es)e.can=e.d==='yat'?es:es+.5}
/* dondurma: hazırlığı uzatır, dalgayı söndürür; Aragon ağızdayken bütün boynu buza çevirir */
export function canavarDon(e,olay){if(e.d==='tut'){gec(e,'buz');e.tir=0;e.kutlu=0;e.bekv=0;olay('cbuz',e);return true}
 if(['bekle','uyan','yat','kalk','kap','buz','sonvur','olu'].includes(e.d))return false;if(e.d.endsWith('hazir')||e.d==='alti')e.st=Math.max(0,e.st-.9);e.dalga=[];olay('cdondu',e);return true}
/* Meri'nin telefonu canavarın vuruşlarını kendi gördüğü yere göre sayar */
export function canavarDarbe(e,k,olay){if(['bekle','olu','kap','tut','buz','sonvur'].includes(e.d))return;tehlikeBak(e,k);if(e.d.endsWith('hazir')||e.d==='alti')e.siyir=0;
 for(const d of e.dalga)if(dalgaVur(d,k))vurul(k,e,1,d.yon*6.5,olay,false);
 if(e.d==='sapli'&&e.st<.1&&Math.abs(k.x-e.hx)<1.15&&k.y<Y+1.5)vurul(k,e,2,(k.x>e.hx?1:-1)*5,olay,false);
 if(e.d==='tara'&&Math.abs(e.hx-k.x)<.95&&k.y<Y+.85)vurul(k,e,1,e.yon*5.5,olay,false);
 if((e.d==='firla'&&e.st>.05||e.d==='asili'&&e.st<.08)&&Math.abs(e.hx-k.x)<1.05&&k.y<Y+2.4)vurul(k,e,2,(k.x>e.hx?1:-1)*5,olay,false)}
export function canavarOk(e,g,x,yon,olay){if(yokHedef(e))return;const q={x:e.hx,y:e.hy+.15,ad:'canavar',itme:yon,oy:yon};
 if(g&&canavarIsik(e,x,olay))return;e.irk=g?.3:.16;if(e.d!=='yat'){olay('oksek',q);return}yara(e,g?4.5:1.6);if(g)isaKoy(e,olay);olay('okisabet',q)}
/* ---- adada buluşma: iki kıyı, araya giren su. faz 0 yürüyüş, 1 su yükselir, 2 bakışma ---- */
export const bulusma=()=>({ad:'yok',x:256,y:0,vx:0,yon:1,d:'olu',st:0,can:0,en:1,zirh:0,faz:0,agir:false,T:{hazir:1},say:0,bek:0,hx:0,hy:0,tur:'',tir:0,kutlu:0,itme:0,dalga:[],kaya:[]});
export const ARA=6.75,SON=19;
export function bulusAdim(e,a,m,dt,olay){e.st+=dt;const u=m.x-a.x;if(u<0||a.x<BULUS.x0-1){e.st=0;return false}e.x+=((a.x+m.x)/2-e.x)*Math.min(1,dt*3);
 if(e.faz===0){if(u<ARA+2.6&&!e.say){e.say=1;olay('bgordu',e)}if(u<ARA){e.faz=1;e.st=0;olay('bsu',e)}}
 else{e.tir=yum(e.st/4.2);if(e.faz===1&&e.st>4.4){e.faz=2;olay('bbak',e)}}
 return e.faz>0&&e.st>SON}
