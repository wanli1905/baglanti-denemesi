// Yetenek ağacının dövüşü. Oyunu yürüten telefon çağırır; sonuç olaylarla ötekine gider. Açık hamleler: agachal.js (AG).
import {AG} from './agachal.js';
import {gec,zemin,zirhAc,kalkanDus,onKalkan,gomulu,okVur,yarala,CAN} from './kural.js';
const HAFIF={er:1,okcu:1,kurt:1,yilan:1},dev=q=>q.ad==='bekci'||q.ad==='canavar'||q.ad==='boga'||q.ad==='yok',sik=(v,a=0,b=1)=>v<a?a:v>b?b:v;
export const canli=q=>!['olu','bekle','ulu'].includes(q.d)&&!(q.d==='dog'&&q.st<.45)&&!gomulu(q)&&!dev(q);
export const V={dalga:[]};   // yerden giden dalgalar
export const sil=()=>{V.dalga.length=0};
/* ağır vuruşun yeri: süre, vuruş başı, sonu (kural.js, VS) */
export const AGRV=.60,YDAL=7,YHIZ=10.5,OKPAT=2.6,SIFR=2.2,SIFT=5.2,MHRE=.36,MHRT=.95,UCT=1.0;
const vur=(q,g,yon,olay,{sers=0,itme=0,yik=0,ses='isabet'}={})=>{if(q.d==='olu')return;q.oy=yon;q.izin=0;q.can-=g*(['sersem','don','yik','kork','kukre'].includes(q.d)?1.5:1);q.itme=yon*itme;if(q.can<=0){q.can=0;gec(q,'olu');olay('oldu',q);return}
 if(q.d!=='don'){if(yik&&(q.ad==='er'||q.ad==='okcu'))gec(q,'yik');else if(sers){gec(q,'sersem');q.sure=sers;if(q.ad==='yilan'){q.acik=Math.max(q.acik||0,sers);q.itme=0}}}if(ses)olay(ses,q)};
/* ağır vuruş değdi: kalkan kırılır, zırh açılır, çıplak düşman çok yaralanır */
export function agrVur(k,q,yon,olay){const s=AG.agr;q.oy=yon;if(onKalkan(q,k.x))kalkanDus(q,yon,olay);if(q.zirh>0){zirhAc(q,k.x,olay);if(q.zirh>0)q.zirh=0;if(s!==1)return;yarala(k,q,2,yon,true,olay);return}yarala(k,q,s===1?6:3,yon,true,olay)}
/* kalkan darbesi */
export function drbVur(k,q,yon,olay){const s=AG.drb;if(onKalkan(q,k.x))kalkanDus(q,yon,olay);olay('kalkvur',{x:q.x,y:q.y,yon,oy:yon,ad:q.ad});const ag=q.zirh>0;if(s===2)q.carpT=.55;
 vur(q,ag?0:1,yon,olay,{sers:s===1?ag?1.2:1.9:ag?.6:.9,itme:(q.ad==='asker'||q.ad==='bas'?5.5:s===2?11:7.5),yik:s===2,ses:''})}
/* dördüncü vuruşun mührü (yarala sonunda) */
export function bitirEk(k,q,yon,olay){if(q.d==='olu'||q.d==='don'||onKalkan(q,k.x))return;if(AG.bitir===2){q.itme=yon*(HAFIF[q.ad]?10:7);return}
 if(q.ad==='yilan'||q.zirh>0)return;q.itme=yon*1.1;gec(q,'sersem');q.sure=UCT+.15;q.izin=0;if(!(q.ucT>0))q.ucB=q.y;q.ucT=UCT;olay('kaldirdi',q)}
/* yavaş an: süre ve sertlik (tam karşılamada) */
export function yavasBas(k,olay){if(!AG.yavas||k.ad!=='aragon')return;k.yvs=AG.yavas===1?2.4:1.2;if(AG.yavas===2)k.sert=2.4;olay('yavasan',k)}
/* arkaya geçiş: kaçınırken içinden geçtiği düşman, bir kaçışta bir kez */
function arkaBak(k,E,olay){if(!AG.arka||k.d!=='kacin'){k.arL=null;return}if(!k.arL){k.arL=[];for(const q of E)q.arY=0}for(const q of E){if(!canli(q)||Math.abs(q.y-k.y)>1)continue;const y=q.x>=k.x?1:-1,o=q.arY;q.arY=y;if(!o||o===y||k.arL.includes(q))continue;k.arL.push(q);
  olay('gecti',{x:q.x,y:q.y,yon:k.yon,ad:q.ad});if(AG.arka===2&&!(q.zirh>0))yarala(k,q,2,k.yon,false,olay);else if(AG.arka===2)olay('cinla',q);
  if(q.d!=='olu'&&q.d!=='don'){gec(q,'sersem');q.sure=AG.arka===1?1.5:.7;q.yon=-k.yon;q.izin=0;q.itme=0;if(q.ad==='yilan')q.acik=Math.max(q.acik||0,q.sure)}}}
/* düşman adımından önce ve sonra: havaya kalkanın yüksekliği kuralın dışında tutulur */
export function once(E){for(const q of E)if(q.ucT>0&&q.ucB!==undefined)q.y=q.ucB}
export function sonra(a,E,dt,olay){
 for(const q of E){if(q.ucT>0){q.ucT-=dt;q.ucB=q.y;const u=1-sik(q.ucT/UCT);q.y+=1.25*4*u*(1-u);if(q.ucT<=0||q.d==='olu'&&q.uc){q.ucT=0;q.y=q.ucB}}
  if(q.carpT>0){q.carpT-=dt;if(Math.abs(q.itme)>1.5&&q.d!=='olu')for(const w of E){if(w===q||!canli(w)||w.carpT>0||Math.abs(w.x-q.x)>.95||Math.abs(w.y-q.y)>1||(w.x-q.x)*q.itme<0)continue;const y=Math.sign(q.itme);if(onKalkan(w,q.x))kalkanDus(w,y,olay);olay('carpis',{x:w.x,y:w.y,yon:y,ad:w.ad});w.carpT=.3;if(w.zirh>0){gec(w,'sersem');w.sure=.7}else vur(w,2,y,olay,{sers:1.1,itme:6,yik:1});q.itme*=.5}}}
 // ağır vuruşun indiği an; uzağa mührü dalga yollar
 if(a.d==='agr'){if(a.st>=AGRV&&!a.agI){a.agI=1;olay('agrin',a);if(AG.agr===2){const w={x:a.x+a.yon*.9,y:zemin(a.x+a.yon*.3,a.y+.3),yon:a.yon,u:0,l:[]};V.dalga.push(w);olay('yerdalga',{x:w.x,y:w.y,yon:w.yon,ad:'aragon'})}}}else a.agI=0;
 arkaBak(a,E,olay);
 let j=0;for(const w of V.dalga){const d=YHIZ*dt;w.u+=d;w.x+=w.yon*d;const h=zemin(w.x,w.y+.5);if(w.u>YDAL||h<w.y-.6||h>w.y+.46)continue;w.y=h;
  for(const q of E){if(!canli(q)||w.l.includes(q)||Math.abs(q.x-w.x)>.6||Math.abs(q.y-w.y)>1.3)continue;w.l.push(q);if(onKalkan(q,w.x-w.yon)){kalkanDus(q,w.yon,olay);gec(q,'sersem');q.sure=.9;q.izin=0}else if(q.zirh>0)zirhAc(q,w.x-w.yon,olay);else vur(q,3,w.yon,olay,{sers:.8,itme:4,yik:1})}
  V.dalga[j++]=w}V.dalga.length=j}
/* düşmanın zamanı: yavaş an ve ağırlaştıran halka */
export const zaman=(q,a,sif)=>(a.yvs>0?.38:1)*(sif&&AG.sifa===2&&Math.abs((q.hx&&dev(q)?q.hx:q.x)-sif.x)<SIFR+.3&&Math.abs(q.y-sif.y)<2.4?.45:1);
/* ışık oku: patlayan mühür, değdiği yerin çevresi */
export function okPatla(E,q,olay){const x=q.x,y=q.y;olay('okpatla',{x,y,ad:'isik'});for(const w of E){if(w===q||!canli(w)||Math.abs(w.x-x)>OKPAT||Math.abs(w.y-y)>1.6)continue;const yo=w.x>=x?1:-1;if(onKalkan(w,x))continue;if(w.zirh>0)zirhAc(w,x,olay);else vur(w,3,yo,olay,{sers:.8,itme:4})}}
/* ışık oku: delen mühür, sıradaki düşman (iki telefon da aynı kuralla seçer) */
export function delSira(E,k,x){let en=-1,u=9;const y=k.vx>0?1:-1;E.forEach((q,i)=>{if(!canli(q)||i===k.i||k.dl?.includes(i))return;const m=(q.x-x)*y;if(m>.1&&m<u&&Math.abs(q.y-k.y+1.2)<2){u=m;en=i}});return en}
/* bölünen okların hedefi: tek mühürde hep aynı, ötekinde başka başka */
export function hedefler(E,i,x,y,n,ayri){if(!ayri)return Array(n).fill(i);const L=E.map((q,j)=>[j,Math.abs(q.x-x)]).filter(([j,u])=>j!==i&&canli(E[j])&&u<11.5&&Math.abs(E[j].y-y)<3).sort((p,q)=>p[1]-q[1]).map(p=>p[0]);return Array.from({length:n},(_,k)=>L[k]??(E[i]&&dev(E[i])?i:-1))}
/* zincir buz: donan düşmandan yandakilere */
export function zincirle(E,e,olay){const s=AG.zincir;if(!s)return;e.sure=s===1?4.4:2.9;let b=e;for(let n=s===1?1:3;n>0;n--){let en=null,u=3.6;for(const q of E){if(!canli(q)||q.d==='don'||Math.abs(q.y-b.y)>1.6)continue;const m=Math.abs(q.x-b.x);if(m<u){u=m;en=q}}if(!en)return;gec(en,'don');en.sure=e.sure;en.vurdu=true;en.itme=en.vx=0;en.izin=0;olay('zincir',{x:b.x,y:b.y,hx:en.x,hy:en.y,ad:'isik'});olay('dondu',en);b=en}}
/* Meher vuruşu: ikisi arasındaki noktadan yayılır */
export function meher(E,a,m,olay){const s=AG.mhr,x=(a.x+m.x)/2;olay('meher',{x,y:a.y,faz:s,ad:'isik'});if(s===2)a.can=CAN;const r=s===1?9.5:5.5;for(const q of E){if(!canli(q)||Math.abs(q.x-x)>r||Math.abs(q.y-a.y)>3.5)continue;const y=q.x>=x?1:-1;if(q.cins===1)kalkanDus(q,y,olay);q.zirh=0;vur(q,s===1?9:4,y,olay,{sers:1.6,itme:6,yik:1,ses:'agirisabet'})}}
