// Teişeba'nın taş boğası: kurallar. Çizim yok. Boğa eşinir, koşar; son anda kaçılırsa boynuzu kayaya saplanır.
// Meri'nin ışığı saplanan boynuzu yumuşatır, Aragon kırar; boğa diz çökünce ensesindeki mühür açılır.
import {AG} from './agachal.js';import {BOGA,gec,tamMi,tamOdul,tehlike,siyrik,patla,isaKoy,gectiMi} from './kural.js';
const sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,Y=BOGA.y;
export const YARI=2.72;                                   // gövdenin ortasından boynuzun ucuna
const KAYA=[BOGA.x0-.35,BOGA.x1+.35];                     // iki baştaki kaya: boynuz buna saplanır
export const SURE={hazir:[1.40,1.18,1.02],shazir:[.95,.82,.72],thazir:[.95,.85,.75],sapli:[4.7,4.1,3.6],bek:[.85,.6,.35]},HIZ=[10.4,11.4,12.4];
const ART=[0,.28,.42];                                    // kayaya varmadan dönüp yeniden koşma payı
const SIRA=[['kos','kos','tepin'],['kos','savur','tepin','kos'],['tepin','kos','savur','kos','kos']];
export const DIZ=[5.4,4.7,4.1],KOLCAN=[4,5,6];
export const boga=()=>({ad:'boga',x:1167,y:Y,vx:0,yon:-1,d:'bekle',st:0,can:99,en:99,zirh:0,faz:0,agir:false,T:{hazir:1,vurus:.15,dinlen:1},say:0,bek:1.2,hx:1167-YARI,kol:KOLCAN[0],isikli:false,itme:0,alan:[KAYA[0]+YARI,KAYA[1]-YARI],dalga:[],kaya:[],cek:0,geri:0});
/* savunmasız yer: saplanan boynuz ya da diz çökünce ensedeki mühür */
export const acik=e=>e.d==='sapli'?e.hx-e.yon*.55:e.d==='diz'?e.x+e.yon*1.75:null;
function vurul(k,e,n,it,olay,blok){if(siyrik(k,e,olay))return 0;if(k.koru>0||['dus','kalk'].includes(k.d)){if(k.d==='kacin'&&!e.siyir){e.siyir=1;olay('siyrildi',k)}return 0}
 if(tamMi(k)){tamOdul(k,olay);return 0}
 if(blok&&k.d==='kalkan'){if(k.st<.26){k.karsi=1.2;olay('karsila',k)}else olay('kalkan',k);k.itme=it*.8;k.sars=k.st+.28;return 1}
 k.can-=Math.max(1,n-(k.direnc||0));k.itme=it;k.koru=.9+.35*(k.direnc||0);e.mola=.5;if(k.can<=0){k.can=0;gec(k,'dus');olay('dustu',k)}else{gec(k,'yara');olay('yara',k)}return 1}
/* boynuzun önü: koşarken burada duran vurulur */
const onunde=(e,k)=>{const u=(k.x-e.hx)*e.yon;return u>-1.25&&u<.35&&k.y<Y+1.7};
/* kaçmanın tam zamanı: düğme parlar. Kaçış boğanın içinden geçer, önünden değil */
export function tehlikeBak(e,k){
 for(const d of e.dalga)if(!d.v&&(k.x-d.x)*d.yon>-.2&&Math.abs(d.x-k.x)<3.9)tehlike(k,-d.yon);
 for(const r of e.kaya)if(!r.v&&r.t>r.b-.15&&Math.abs(r.x-k.x)<.9)tehlike(k,0);
 const u=(k.x-e.hx)*e.yon;
 if(e.d==='kos'&&!e.carpti&&u>-.9&&u<HIZ[e.faz]*.34)tehlike(k,-e.yon);
 else if(e.d==='shazir'&&e.st>SURE.shazir[e.faz]-.34&&u>-2.4&&u<1.3)tehlike(k,-e.yon);
 else if(e.d==='savur'&&u>-2.4&&u<1.1)tehlike(k,-e.yon)}
const bitir=(e,olay)=>{e.can=0;gec(e,'olu');e.dalga=[];e.kaya=[];e.isikli=false;olay('byikil',e)};
export function bogaAdim(e,h,dt,olay,k=h){
 tehlikeBak(e,k);e.st+=dt;const f=e.faz,m=h.x-e.x,u=Math.abs(m);let hx=0,ek=3;
 for(const d of e.dalga){d.t+=dt;d.x+=d.yon*dt*7.2;if(!d.p&&(k.x-d.x)*d.yon>0&&Math.abs(d.x-k.x)<2.87){d.p=1;olay('parilti',{ad:'dalga',x:d.x,y:Y+.5,yon:d.yon})}if(!d.v&&Math.abs(d.x-k.x)<.42&&k.y<Y+.38){d.v=1;e.siyir=0;vurul(k,e,1,d.yon*3.2,olay,true)}}e.dalga=e.dalga.filter(d=>d.t<1.15&&d.x>BOGA.x0&&d.x<BOGA.x1);
 for(const r of e.kaya){r.t+=dt;if(r.t>r.b&&!r.i){const q=(r.t-r.b)/.42;r.y=7.5*(1-q*q);if(q>.72&&!r.v&&Math.abs(r.x-k.x)<.62&&k.y<Y+r.y+.9){r.v=1;e.siyir=0;vurul(k,e,1,(k.x>r.x?1:-1)*2.5,olay,false)}if(q>=1){r.i=1;r.y=0;olay('kayadus',{x:r.x,y:Y})}}}e.kaya=e.kaya.filter(r=>!r.i);
 const s=e.st,bos=y=>y>0?e.alan[1]-e.x:e.x-e.alan[0];
 if(e.d==='bekle'){if(k.x>e.x-8.4){gec(e,'uyan');olay('buyan',e)}}
 else if(e.d==='uyan'){if(s>2.9){gec(e,'yer');e.bek=.5;e.cek=0}}
 else if(e.d==='yer'){if(u>1.5)e.yon=m>0?1:-1;e.bek-=dt;e.cek+=dt;const S=SIRA[f],a=S[e.say%S.length],ger=bos(-e.yon);
  if(a==='kos')hx=u<8.5&&ger>.3?-e.yon*2.6:0;else if(a==='savur')hx=u>4.2?e.yon*2.2:0;else hx=u>6.5?e.yon*1.4:0;
  if(e.bek<=0){e.siyir=0;e.carpti=0;
   if(a==='kos'&&(u>8.5||ger<=.3||e.cek>1.9)){if(u<4.4){gec(e,'shazir');olay('bhazir',e)}else{e.say++;e.geri=Math.random()<ART[f]?1:0;gec(e,'hazir');olay('bhazir',e)}}
   else if(a==='savur'&&(u<=4.4||e.cek>2)){e.say++;if(u<=5.2){gec(e,'shazir');olay('bhazir',e)}}
   else if(a==='tepin'){e.say++;gec(e,'thazir');olay('bhazir',e)}}}
 // eşinme: boynuz iner, ön ayak karı deşer
 else if(e.d==='hazir'){const z=SURE.hazir[f];if(s<z*.55&&u>1.5)e.yon=m>0?1:-1;if(gectiMi(e,dt,z*.4))olay('besin',e);if(gectiMi(e,dt,z*.72))olay('besin',e);if(s>z){gec(e,'kos');e.carpti=0;e.pr=0;olay('bkos',e)}}
 else if(e.d==='kos'){const L=KAYA[e.yon>0?1:0],son=(L-e.hx)*e.yon;ek=e.carpti?4.5:9;hx=e.carpti?0:e.yon*HIZ[f]*(e.yav>0?.38:1);e.yav=Math.max(0,(e.yav||0)-dt);
  {const q=(k.x-e.hx)*e.yon;if(!e.pr&&!e.carpti&&q>0&&q<HIZ[f]*.27){e.pr=1;olay('parilti',e)}}
  if(!e.carpti&&onunde(e,k)&&vurul(k,e,k.d==='kalkan'?1:2,e.yon*8.5,olay,false)){e.carpti=1;olay('bcarp',e)}
  if(e.carpti){if(Math.abs(e.vx)<1.4||son<.05){gec(e,'cek');e.vx=0}}
  else if(e.geri===1&&son<2.6){e.geri=2;gec(e,'donus');olay('bfren',e)}
  else if(son<=.02){e.x=e.alan[e.yon>0?1:0];e.hx=L;e.vx=hx=0;gec(e,'sapli');e.isikli=false;e.kol=KOLCAN[f];e.geri=0;olay('bvur',e);if(k.siyr>0)k.koru=Math.max(k.koru,.55)}}
 else if(e.d==='donus'){hx=0;ek=5;if(gectiMi(e,dt,.34)){e.yon=m>0?1:-1;olay('bhazir',e)}if(s>.78){e.siyir=0;e.carpti=0;e.pr=0;gec(e,'kos');olay('bkos',e)}}
 else if(e.d==='sapli'){if(s>(e.isikli?e.isikT+3.5:SURE.sapli[f])){gec(e,'cek');e.isikli=false}}
 else if(e.d==='cek'){if(s<.45&&e.carpti!==1)hx=-e.yon*1.6;if(s>.75){gec(e,'yer');e.bek=SURE.bek[f]+(e.mola||0);e.mola=0;e.cek=0}}
 else if(e.d==='shazir'){if(gectiMi(e,dt,SURE.shazir[f]-.2))olay('parilti',e);if(s<SURE.shazir[f]*.5&&u>1.5)e.yon=m>0?1:-1;if(s>SURE.shazir[f]){gec(e,'savur');olay('bsupur',e)}}
 else if(e.d==='savur'){hx=s<.2?e.yon*6:0;ek=12;if(s>.06&&s<.30&&!e.carpti){const q=(k.x-e.hx)*e.yon;if(q>-2.5&&q<1.0&&k.y<Y+1.7&&vurul(k,e,1,e.yon*6.5,olay,true))e.carpti=1}if(s>.95){gec(e,'yer');e.bek=SURE.bek[f]+(e.mola||0);e.mola=0;e.cek=0}}
 else if(e.d==='thazir'){if(s>SURE.thazir[f]){gec(e,'tepin');olay('btepin',e);for(const y of[1,-1])e.dalga.push({x:e.x+e.yon*.9+y*.9,yon:y,t:0});
   if(f>0){const n=2+f,b=h.x+(h.vx||0)*.25;for(let i=0;i<n;i++)e.kaya.push({x:sik(i===0?b:b+(i%2?1:-1)*(1.6*Math.ceil(i/2)+Math.random()*.6),BOGA.x0+1,BOGA.x1-1),t:0,b:.95+i*.34,y:7.5,tip:i%3})}}}
 else if(e.d==='tepin'){if(f>1&&gectiMi(e,dt,.55)){olay('btepin',e);for(const y of[1,-1])e.dalga.push({x:e.x+e.yon*.9+y*.9,yon:y,t:0})}if(s>1.25){gec(e,'yer');e.bek=SURE.bek[f]*.6;e.cek=0}}
 else if(e.d==='diz'){const es=e.en*(2-f)/3;if(e.can<=es||s>DIZ[f]){if(e.can<=es&&f<2){e.faz++;e.can=es}gec(e,'kalk');olay('bkalk',e);if(Math.abs(k.x-e.x)<3.6)k.itme=(k.x>e.x?1:-1)*6.5}}
 else if(e.d==='kalk'){if(s>1.35){gec(e,'yer');e.bek=.5;e.cek=0}}
 e.vx+=(hx-e.vx)*Math.min(1,dt*ek);e.x=sik(e.x+e.vx*dt,...e.alan);if(e.d!=='sapli')e.hx=e.x+e.yon*YARI}
/* Meri'nin ışığı saplanan boynuzu yumuşatır */
export function bogaIsik(e,x,olay){if(e.d!=='sapli'||e.isikli||Math.abs(e.hx-x)>13)return false;e.isikli=true;e.isikT=e.st;isaKoy(e,olay);olay('bisik',e);return true}
const ERIM={agr:[2.3,.60,.78,4],drb:[1.6,.08,.22,1],vur1:[1.9,.13,.24,1],vur2:[1.9,.1,.22,1],vur3:[2.05,.17,.3,2],vur4:[2.2,.13,.38,3],atil:[1.7,.05,.26,2],karsi:[1.9,.13,.25,1],karsi2:[2.2,.19,.36,4],hvur:[1.9,.1,.26,1],hvur2:[1.9,.08,.24,1],hvur3:[2.1,.16,.34,2]};
export function bogaKilic(k,e,olay){if(['olu','bekle','uyan','kos'].includes(e.d)||k.vurdu?.includes(e))return;let g=0;const a=acik(e),ar=e.x-e.yon*1.4,tx=a??sik(k.x+k.yon*.6,Math.min(ar,e.hx),Math.max(ar,e.hx));
 if(k.d==='dalis'){if(!k.indi||k.st>.09||Math.abs(tx-k.x)>2.1)return;g=3}else{const v=ERIM[k.d];if(!v||k.st<v[1]||k.st>v[2])return;const m=(tx-k.x)*k.yon,cv=k.d==='vur4'||k.d==='karsi2'?-1.6:-.5;if(m<cv||m>v[0]+.35||k.y>e.y+2.6)return;g=v[3]+(k.d==='agr'&&AG.agr===1?2:k.d==='vur4'&&AG.bitir?1:0);if(k.sert>0){g*=2;k.sert=0}}
 (k.vurdu||=[]).push(e);if(k.kilis>0&&!(k.kut>0)&&e.d==='sapli'&&!e.isikli)bogaIsik(e,e.hx,olay);if(k.kut>0){g*=1.5;if(e.d==='sapli'&&!e.isikli)bogaIsik(e,e.hx,olay)}const q={x:k.x+Math.sign(tx-k.x||1)*Math.min(1.2,Math.abs(tx-k.x)),y:e.y,ad:'boga',itme:k.yon};
 if(a===null||e.d==='sapli'&&!e.isikli){k.itme=-k.yon*2.2;olay('btas',q);return}
 g+=patla(k,e,false,olay,4);if(e.d==='sapli'){e.kol-=g;olay('bkol',q);if(e.kol<=0){e.isikli=false;gec(e,'diz');olay('bdiz',e)}return}
 e.can-=g;olay('byara',q);if(e.faz===2&&e.can<=0)bitir(e,olay)}
/* dondurmak: eşinme uzar, koşan boğanın altı buz tutar ve yavaşlar, dalgalar söner */
export function bogaDon(e,olay){if(['olu','bekle','uyan','diz','kalk'].includes(e.d))return false;if(['hazir','shazir','thazir'].includes(e.d))e.st=Math.max(0,e.st-.9);else if(e.d==='kos'){e.yav=.9;e.vx*=.4}else if(e.d==='sapli'&&!e.isikli)e.st=Math.max(0,e.st-1.4);e.dalga=[];e.kaya=e.kaya.filter(r=>r.t>r.b);olay('bdondu',e);return true}
/* Meri'nin telefonu boğanın vuruşlarını kendi gördüğü yere göre sayar */
export function bogaDarbe(e,k,olay){if(['bekle','olu'].includes(e.d))return;tehlikeBak(e,k);
 for(const d of e.dalga)if(Math.abs(d.x-k.x)<.42&&k.y<Y+.38)vurul(k,e,1,d.yon*3.2,olay,false);
 for(const r of e.kaya){const q=(r.t-r.b)/.42;if(q>.72&&q<1.15&&Math.abs(r.x-k.x)<.72)vurul(k,e,1,(k.x>r.x?1:-1)*2.5,olay,false)}
 if(e.d==='kos'&&Math.abs(e.vx)>4&&onunde(e,k))vurul(k,e,2,e.yon*8,olay,false);
 if(e.d==='savur'&&e.st>.06&&e.st<.30){const q=(k.x-e.hx)*e.yon;if(q>-2.5&&q<1.0&&k.y<Y+1.7)vurul(k,e,1,e.yon*6,olay,false)}}
export function bogaOk(e,g,x,yon,olay){if(['olu','bekle','uyan'].includes(e.d))return;const q={x,y:e.y+(e.d==='diz'?.9:e.d==='sapli'?1.3:1.7),ad:'boga',itme:yon,oy:yon};
 if(e.d==='sapli'){if(!e.isikli){if(g)bogaIsik(e,e.hx,olay);else olay('oksek',q);return}e.kol-=g?2.5:.9;olay('okisabet',q);if(e.kol<=0){e.isikli=false;gec(e,'diz');olay('bdiz',e)}return}
 if(e.d!=='diz'){olay('oksek',q);return}
 e.can-=g?4.5:1.6;if(g)isaKoy(e,olay);olay('okisabet',q);if(e.faz===2&&e.can<=0)bitir(e,olay)}
