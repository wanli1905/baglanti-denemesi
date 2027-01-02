// Dev taş bekçinin kuralları. Çizim yok. Aragon'un işi yumruktan kaçıp vurmak, Meri'nin işi ışıkla taşı yumuşatmak.
import {AG} from './agachal.js';import {ODA,gec,tamMi,tamOdul,tehlike,siyrik,patla,isaKoy,gectiMi} from './kural.js';
const sik=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const SURE={hazir:[1.08,.92,.78],sapli:[2.3,1.8,1.5],bek:[.9,.6,.36]};
const ART={yumruk:[0,.25,.45],supur:[0,.35,.6]},sans=(e,a)=>Math.random()<ART[a][e.faz];   // ikinci yumruk, geri dönen kol
const SIRA=[['yumruk','yumruk','supur'],['yumruk','kaya','supur','yumruk'],['kaya','yumruk','supur','kaya','yumruk']];
export const DIZ=[5.2,4.5,3.9],KOLCAN=[4,5,6];
export const bekci=()=>({ad:'bekci',x:155.5,y:ODA.y,vx:0,yon:-1,d:'bekle',st:0,can:99,en:99,zirh:0,faz:0,agir:false,T:{hazir:1,vurus:.15,dinlen:1},say:0,bek:1.2,hx:152,kol:KOLCAN[0],isikli:false,itme:0,alan:[144.5,158.5],dalga:[],kaya:[],sars:0});
/* savunmasız yer: saplanan yumruk ya da diz çökünce göğüsteki mühür */
export const acik=e=>e.d==='sapli'?e.hx:e.d==='diz'?e.x+e.yon*1.15:null;
function vurul(k,e,n,it,olay,blok){if(siyrik(k,e,olay))return false;if(k.koru>0||['dus','kalk'].includes(k.d)){if(k.d==='kacin'&&!e.siyir){e.siyir=1;olay('siyrildi',k)}return false}
 if(tamMi(k)){tamOdul(k,olay);return true}
 if(blok&&k.d==='kalkan'){if(k.st<.26){k.karsi=1.2;olay('karsila',k)}else olay('kalkan',k);k.itme=it*.8;k.sars=k.st+.28;return true}
 k.can-=Math.max(1,n-(k.direnc||0));k.itme=it;k.koru=.9+.35*(k.direnc||0);e.mola=.5;if(k.can<=0){k.can=0;gec(k,'dus');olay('dustu',k)}else{gec(k,'yara');olay('yara',k)}return true}
/* kaçmanın tam zamanı: düğme parlar */
export function tehlikeBak(e,k){const S=SURE.hazir[e.faz],u=e.hx-k.x;
 for(const d of e.dalga)if(!d.v&&(k.x-d.x)*d.yon>-.2&&Math.abs(d.x-k.x)<3.9)tehlike(k,-d.yon);
 for(const r of e.kaya)if(!r.v&&r.t>r.b-.15&&Math.abs(r.x-k.x)<.9)tehlike(k,0);
 if((e.d==='hazir'&&e.st>S-.40||e.d==='vur')&&Math.abs(u)<1.4)tehlike(k,0);
 else if(e.d==='shazir'&&e.st>S*.95-.34&&(k.x-e.x)*e.yon>-1&&Math.abs(k.x-e.x)<6)tehlike(k,-e.yon);
 else if(e.d==='supur'){const y=e.geri?-e.yon:e.yon;if(-u*y>-.3&&Math.abs(u)<4.4)tehlike(k,-y)}}
export function bekciAdim(e,h,dt,olay,k=h){
 tehlikeBak(e,k);e.st+=dt;const f=e.faz,m=h.x-e.x,u=Math.abs(m),Y=ODA.y;let hx=0;
 // yerdeki dalgalar
 for(const d of e.dalga){d.t+=dt;d.x+=d.yon*dt*7.2;if(!d.p&&(k.x-d.x)*d.yon>0&&Math.abs(d.x-k.x)<2.87){d.p=1;olay('parilti',{ad:'dalga',x:d.x,y:Y+.5,yon:d.yon})}if(!d.v&&Math.abs(d.x-k.x)<.42&&k.y<Y+.38){d.v=1;e.siyir=0;vurul(k,e,1,d.yon*3.2,olay,true)}}e.dalga=e.dalga.filter(d=>d.t<1.05&&d.x>ODA.x0&&d.x<ODA.x1);
 // tavandan düşen kayalar
 for(const r of e.kaya){r.t+=dt;if(r.t>r.b&&!r.i){const q=(r.t-r.b)/.42;r.y=7.5*(1-q*q);if(q>.72&&!r.v&&Math.abs(r.x-k.x)<.62&&k.y<Y+r.y+.9){r.v=1;e.siyir=0;vurul(k,e,1,(k.x>r.x?1:-1)*2.5,olay,false)}if(q>=1){r.i=1;r.y=0;olay('kayadus',{x:r.x,y:Y})}}}e.kaya=e.kaya.filter(r=>!r.i);
 if(e.d==='bekle'){if(k.x>147.6){gec(e,'uyan');olay('buyan',e)}}
 else if(e.d==='uyan'){if(e.st>2.7){gec(e,'yer');e.bek=.5}}
 else if(e.d==='yer'){if(u>1.2)e.yon=m>0?1:-1;const uz=3.3;if(u>uz+.5)hx=e.yon*(.95+.25*f);else if(u<uz-1.2)hx=-e.yon*.7;e.bek-=dt;
  if(e.bek<=0&&u<6.5){const S=SIRA[f],a=S[e.say++%S.length];e.tur=a;e.siyir=0;e.zin=0;e.geri=0;gec(e,a==='yumruk'?'hazir':a==='supur'?'shazir':'khazir2');olay('bhazir',e)}}
 else if(e.d==='hazir'){const s=SURE.hazir[f];if(e.st<s*.72)e.hx=e.x+e.yon*sik(m*e.yon,1.6,4.6);if(gectiMi(e,dt,s-.19))olay('parilti',e);if(e.st>s){gec(e,'vur')}}
 else if(e.d==='vur'){if(e.st>.15){gec(e,'sapli');e.isikli=false;e.kol=KOLCAN[f];olay('bvur',e);if(k.siyr>0)k.koru=Math.max(k.koru,.55);if(Math.abs(k.x-e.hx)<1.0&&k.y<Y+1.3)vurul(k,e,k.d==='kalkan'?1:2,(k.x>e.hx?1:-1)*5,olay,false);
   for(const y of[1,-1])e.dalga.push({x:e.hx+y*.9,yon:y,t:0});if(f>0)e.ikinci=.8}}
 else if(e.d==='sapli'){if(e.ikinci>0){e.ikinci-=dt;if(e.ikinci<=0&&f>1){for(const y of[1,-1])e.dalga.push({x:e.hx+y*.9,yon:y,t:0});olay('bdalga',e)}}if(e.st>(e.isikli?e.isikT+3.0:SURE.sapli[f])){if(!e.isikli&&!e.zin&&sans(e,'yumruk')&&!['dus','kalk'].includes(h.d)){e.zin=1;e.siyir=0;e.yon=m>0?1:-1;gec(e,'hazir');e.st=SURE.hazir[f]*.25;olay('bhazir',e)}else gec(e,'cek');e.isikli=false}}
 else if(e.d==='cek'){if(e.st>.6){gec(e,'yer');e.bek=SURE.bek[f]+(e.mola||0);e.mola=0}}
 else if(e.d==='shazir'){if(gectiMi(e,dt,SURE.hazir[f]*.95-.1))olay('parilti',e);if(e.st>SURE.hazir[f]*.95){gec(e,'supur');olay('bsupur',e)}}
 else if(e.d==='supur'){if(e.geri)e.st-=2*dt;const q=sik(e.st/.55);e.hx=e.x+e.yon*(-.6+6.0*q);if(Math.abs(e.hx-k.x)<.8&&k.y<Y+.75)vurul(k,e,1,e.yon*(e.geri?-5.5:5.5),olay,true);if(e.geri?q<=0:q>=1&&!sans(e,'supur')){e.geri=0;gec(e,'cek')}else if(!e.geri&&q>=1){e.geri=1;e.siyir=0;e.st=.55+.36;olay('parilti',e);olay('bsupur',e)}}
 else if(e.d==='khazir2'){if(e.st>.85){gec(e,'tepin');olay('btepin',e);const n=2+f,bas=h.x+(h.vx||0)*.25;for(let i=0;i<n;i++)e.kaya.push({x:sik(i===0?bas:bas+(i%2?1:-1)*(1.5*Math.ceil(i/2)+Math.random()*.6),ODA.x0+1,ODA.x1-1),t:0,b:.85+i*.34,y:7.5,tip:i%3})}}
 else if(e.d==='tepin'){if(e.st>1.5){gec(e,'yer');e.bek=SURE.bek[f]*.6}}
 else if(e.d==='diz'){const es=e.en*(2-f)/3;if(e.can<=es||e.st>DIZ[f]){if(e.can<=es&&f<2){e.faz++;e.can=es}gec(e,'kalk');olay('bkalk',e);if(Math.abs(k.x-e.x)<3.4)k.itme=(k.x>e.x?1:-1)*6.5}}
 else if(e.d==='kalk'){if(e.st>1.35){gec(e,'yer');e.bek=.6}}
 e.vx+=(hx-e.vx)*Math.min(1,dt*3);e.x=sik(e.x+e.vx*dt,...e.alan)}
/* Meri'nin ışığı saplanan yumruğun yazısını yakar */
export function bekciIsik(e,x,olay){if(e.d!=='sapli'||e.isikli||Math.abs(e.hx-x)>8)return false;e.isikli=true;e.isikT=e.st;isaKoy(e,olay);olay('bisik',e);return true}
const ERIM={agr:[2.3,.60,.78,4],drb:[1.6,.08,.22,1],vur1:[1.9,.13,.24,1],vur2:[1.9,.1,.22,1],vur3:[2.05,.17,.3,2],vur4:[2.2,.13,.38,3],atil:[1.7,.05,.26,2],karsi:[1.9,.13,.25,1],karsi2:[2.2,.19,.36,4],hvur:[1.9,.1,.26,1],hvur2:[1.9,.08,.24,1],hvur3:[2.1,.16,.34,2]};
export function bekciKilic(k,e,olay){if(e.d==='olu'||e.d==='bekle'||k.vurdu?.includes(e))return;let g=0;const a=acik(e),tx=a??e.x;
 if(k.d==='dalis'){if(!k.indi||k.st>.09||Math.abs(tx-k.x)>2.1)return;g=3}else{const v=ERIM[k.d];if(!v||k.st<v[1]||k.st>v[2])return;const m=(tx-k.x)*k.yon,cv=k.d==='vur4'||k.d==='karsi2'?-1.6:-.5;if(m<cv||m>v[0]+.35||k.y>e.y+2.3)return;g=v[3]+(k.d==='agr'&&AG.agr===1?2:k.d==='vur4'&&AG.bitir?1:0);if(k.sert>0){g*=2;k.sert=0}}
 (k.vurdu||=[]).push(e);if(k.kilis>0&&!(k.kut>0)&&e.d==='sapli'&&!e.isikli)bekciIsik(e,e.hx,olay);if(k.kut>0){g*=1.5;if(e.d==='sapli'&&!e.isikli)bekciIsik(e,e.hx,olay)}const q={x:k.x+Math.sign(tx-k.x||1)*Math.min(1.2,Math.abs(tx-k.x)),y:e.y,ad:'bekci',itme:k.yon};
 if(a===null||e.d==='sapli'&&!e.isikli){k.itme=-k.yon*2.2;olay('btas',q);return}
 g+=patla(k,e,false,olay,4);if(e.d==='sapli'){e.kol-=g;olay('bkol',q);if(e.kol<=0){e.isikli=false;gec(e,'diz');olay('bdiz',e)}return}
 e.can-=g;olay('byara',q);if(e.faz===2&&e.can<=0){e.can=0;gec(e,'olu');e.dalga=[];e.kaya=[];olay('byikil',e)}}
/* Meri'nin dondurması bekçiyi durdurmaz, oyalar: hazırlığı uzar, dalgalar söner, düşen kayalar dağılır, saplı kol biraz daha kalır */
export function bekciDon(e,olay){if(['olu','bekle','uyan','diz','kalk'].includes(e.d))return false;if(['hazir','shazir','khazir2'].includes(e.d))e.st=Math.max(0,e.st-.9);else if(e.d==='sapli'&&!e.isikli)e.st=Math.max(0,e.st-1.2);e.dalga=[];e.kaya=e.kaya.filter(r=>r.t>r.b);olay('bdondu',e);return true}
/* Meri'nin telefonu bekçinin vuruşlarını kendi gördüğü yere göre sayar */
export function bekciDarbe(e,k,olay){const Y=ODA.y;if(['bekle','olu'].includes(e.d))return;tehlikeBak(e,k);
 for(const d of e.dalga)if(Math.abs(d.x-k.x)<.42&&k.y<Y+.38)vurul(k,e,1,d.yon*3.2,olay,false);
 for(const r of e.kaya){const q=(r.t-r.b)/.42;if(q>.72&&q<1.15&&Math.abs(r.x-k.x)<.72)vurul(k,e,1,(k.x>r.x?1:-1)*2.5,olay,false)}
 if(e.d==='sapli'&&e.st<.10&&Math.abs(k.x-e.hx)<1.0&&k.y<Y+1.3)vurul(k,e,2,(k.x>e.hx?1:-1)*5,olay,false);
 if(e.d==='supur'&&Math.abs(e.hx-k.x)<.8&&k.y<Y+.75)vurul(k,e,1,e.yon*5.5,olay,false)}
/* ok bekçiye değince: ışık oku saplanan yumruğu yumuşatır, yumuşak yere her ok işler */
export function bekciOk(e,g,x,yon,olay){if(e.d==='olu'||e.d==='bekle')return;const q={x,y:e.d==='diz'?e.y+1.35:e.d==='sapli'?e.y+.9:e.y+2.3,ad:'bekci',itme:yon,oy:yon};
 if(e.d==='sapli'){if(!e.isikli){if(g)bekciIsik(e,e.hx,olay);else olay('oksek',q);return}e.kol-=g?2.5:.9;olay('okisabet',q);if(e.kol<=0){e.isikli=false;gec(e,'diz');olay('bdiz',e)}return}
 if(e.d!=='diz'){olay('oksek',q);return}
 e.can-=g?4.5:1.6;if(g)isaKoy(e,olay);olay('okisabet',q);if(e.faz===2&&e.can<=0){e.can=0;gec(e,'olu');e.dalga=[];e.kaya=[];olay('byikil',e)}}
