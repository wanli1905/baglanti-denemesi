// Karlı geçit: bölüm yeri (YOLLAR 3), rüzgâr, buz, tepeden yuvarlanan kaya, çığ. Çizim yok; iki telefonda da okunur.
// Rüzgâr ve yuvarlanan kayalar yalnız bölümün saatinden (S.t) hesaplanır: iki telefon aynı anda aynı şeyi görür, ayrıca yollanmaz.
import {RAMPA,zemin,gec} from './kural.js';
const sik=(v,a=0,b=1)=>v<a?a:v>b?b:v;
export const GECIT={ad:'Karlı geçit',oda:4,kar:1,x0:900,x1:1109.6,bas:[902.6,901.2],cik:1107.2,zb:8,isik:4,
 // ilk üçü giriş, orta, son düzlük; buzlu yokuş ve çığ inişi rampa
 yer:[[897,941,0],[993,1016,0],[1094,1113,0],[943,969,0],[1040,1062,3.6],[1071,1072.9,3.45],[1084.4,1086.3,1.85]],
 rampa:[[1016,1040,0,3.6],[1062,1067,3.6,3.0],[1069.2,1078,2.8,1.75],[1080.2,1094,1.45,0]],
 dper:2.4,kopru:[],
 // ruz: tipi kuşağı; esinti soldan değil önden gelir. kaya: arkasında durulan taşlar
 ruz:{x0:924,x1:952.4,per:8.2,uyar:1.3,es:3.4,kaya:[929.6,936.2,945.6]},
 // yuvar: yokuşun başındaki er kaya salar; buz: kaygan kuşak
 buz:[1016.6,1039.4],yuvar:{x0:1040.4,x1:1013.4,per:2.7,hiz:5.4,r:.56},
 ates:{x:1003.4},
 cig:{bas:1064.5,son:1096,hiz:3.65},
 dalga:[
  {x:908,al:[905.4,920.6],hak:2,ok:0,g:['kk','Kkk'],yz:'Kar kurtları! Başlarındaki ak kurt düşerse sürü dağılır.',yzm:'Kar kurtları! Ak kurdu vur, sürü dağılsın.'},
  {x:957,al:[954.6,967.6],hak:2,ok:1,g:['ggso','kkeo'],yz:'Tipiden çıkanlar var. Gölgeler ışıkta görünür.',yzm:'Tipiden çıkanlar var. Gölgeleri ışığın gösterir.'},
  {x:1046,al:[1043,1059.6],hak:2,ok:2,g:['vee','vkko','Kkkve'],yz:'Kayaları yuvarlayanlar burada. Üstünden zıpla, dibine gir.',yzm:'Kayaları yuvarlayanlar burada. Oklarını onlara sakla.'}]};
RAMPA.push(...GECIT.rampa);
/* ---- rüzgâr ---- p: 0 durgun, 0..1 kabarma, 1 tam esinti */
export function ruzgar(t){const R=GECIT.ruz,f=t%R.per,b=R.per-R.es-R.uyar;return f<b?0:f<b+R.uyar?.3*(f-b)/R.uyar:f>R.per-.35?(R.per-f)/.35:1}
export const esiyor=t=>ruzgar(t)>.5;
/* korunak: kayanın ardı (solu), ışığın yakını, rüzgâra dönük kalkan */
export function korunak(k,m,yanik){const R=GECIT.ruz;if(yanik>0&&Math.abs(m.x-k.x)<5.5)return 'isik';if(R.kaya.some(x=>k.x<x+.1&&k.x>x-2.3))return 'kaya';if((k.d==='kalkan'||k.d==='yar')&&k.yon>0)return 'kalkan';return ''}
/* kişiye rüzgâr ve buz işler. Her telefon kendi kişisine çağırır; kisiAdim'dan önce */
export function hava(S,k,m,dt,yanik){k.buz=0;k.ruz=0;if(S.n!==3)return;const R=GECIT.ruz;
 if(k.x>R.x0&&k.x<R.x1&&!['dus','kalk','tutun','tirman','uyan'].includes(k.d)){const g=ruzgar(S.t);if(g>0&&!korunak(k,m,yanik)){k.ruz=g;k.itme=Math.min(k.itme,0);k.x+=-g*(k.d==='hava'?2.5:3.3)*dt}}
 const[a,b]=GECIT.buz;if(k.x>a&&k.x<b&&!(yanik>0&&Math.abs(m.x-k.x)<5.5)&&zemin(k.x,k.y+.1)>k.y-.2)k.buz=1}
/* ---- yuvarlanan kayalar ---- S.t'den: kaçıncı kaya nerede. vr: sürü başlayınca keser */
export function kayalar(S){const Y=GECIT.yuvar,L=[];if(S.n!==3||S.yv===0)return L;const om=(Y.x0-Y.x1)/Y.hiz,k0=Math.floor(S.t/Y.per);for(let k=k0;k>=0&&(S.t-k*Y.per)<om;k--){const u=S.t-k*Y.per;L.push({no:k,x:Y.x0-Y.hiz*u,u})}return L}
function carp(a,y,olay,n=1){if(a.koru>0||['dus','kalk','asir','tutun','tirman','uyan'].includes(a.d)){if(a.d==='kacin')return 2;return 0}
 if(a.d==='kalkan'&&a.yon===-y){a.itme=y*4.6;a.sars=a.st+.3;olay('kalkan',a);return 1}
 a.can-=n;a.itme=y*5;a.koru=1;if(a.can<=0){a.can=0;gec(a,'dus');olay('dustu',a)}else{gec(a,'yara');olay('yara',a)}return 1}
/* bölümün kendi adımı; yalnız oyunu yürüten telefon çağırır */
export function adim(S,a,m,dt,olay,{yanik=0,temiz=true,dalga=false,bit=0}={}){const t0=S.t-dt,R=GECIT.ruz,Y=GECIT.yuvar;
 // esintinin başı: iki telefonda da haber
 {const o=ruzgar(t0),p=ruzgar(S.t),yakin=a.x>R.x0-8&&a.x<R.x1+2;if(yakin&&o<=0&&p>0)olay('gruzh',{x:a.x+4,y:0});if(yakin&&o<=.5&&p>.5)olay('gruz',{x:a.x+4,y:0})}
 // yokuştaki kayalar: tepedeki sürü uyanınca biter
 S.yv=bit<2||bit>2||dalga?0:a.x>GECIT.buz[0]-9?1:0;
 for(const q of kayalar(S)){if(q.u<dt*1.5)olay('gkaya',{x:q.x,y:3.6});const h=zemin(q.x,9);if(S.ck!==q.no&&Math.abs(q.x-a.x)<Y.r+.28&&a.y<h+Y.r*1.35&&a.y>h-1){const s=carp(a,-1,olay);if(s){S.ck=q.no;if(s===2)olay('siyrildi',a);else olay('gkayavur',{x:q.x,y:h})}}}
 // ateş başı: ısınınca can ve ışık dolar
 if(!S.isn&&Math.abs(a.x-GECIT.ates.x)<1.3&&a.d==='yer'&&a.y<1){S.isT=(S.isT||0)+dt;if(S.isT>.9){S.isn=1;a.can=6;olay('gates',{x:GECIT.ates.x,y:0})}}
 // çığ
 const C=GECIT.cig;
 if(!S.cig&&temiz&&a.x>C.bas&&a.x<C.son){S.cig=C.bas-12;S.cgt=0;olay('gcig',{x:S.cig,y:3.6})}
 if(S.cig>0){S.cgt+=dt;const ara=a.x-S.cig;const h=S.cgt<1?C.hiz*.5:Math.min(C.hiz+ara*.33,7.8);S.cig+=h*dt;
  if(S.cig>C.son+4){S.cig=-1;olay('gcigson',{x:C.son,y:0})}
  else if(a.x<C.son&&a.x<S.cig+.4&&!['dus','kalk'].includes(a.d)){S.cig=0;a.can=Math.max(1,a.can-1);for(const k of[a]){k.x=C.bas-4;k.y=3.6;k.vx=k.vy=k.itme=0;k.koru=1.6;k.guvenli=k.x;k.gy=3.6;gec(k,'yer')}olay('gyuttu',a)}}
}
