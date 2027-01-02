// Bölüm sonlarına giden yollar: tünel (taş bekçiden önce, bulmaca ağırlıklı) ve göl kıyısı (canavardan önce, en uzun ve en zor).
// Çizim yok; kural.js gibi iki telefonda da okunur. Sürü dalgaları suru.js'in tablosuyla aynı biçimdedir.
import {YERLER,SINIR,gec} from './kural.js';import {GECIT,adim as gecitAdim} from './gecitkural.js';
const sik=(v,a=0,b=1)=>v<a?a:v>b?b:v;
/* yer: ilk üç parça sırayla giriş, orta ve yüksek son düzlük; ara katlar kat.js'te. diken: yerden çıkan mızraklar (x orta, w en, f gecikme); gelgit: kabaran su, yalnız kayaların üstü kuru;
   kopru: yalnız ışıkta duran taşlar; run: ışıkta sırası görünen dikili taşlar, sırayla vurulunca kapı açılır;
   blok: itilen taş, yüksek eşiğe basamak olur; cik: buraya varınca bölüm sonuna girilir */
export const YOLLAR={
 1:{ad:'Tünel',oda:1,x0:700,x1:879.6,bas:[702.6,701.2],cik:877.4,zb:3,isik:1,
  yer:[[697,731,0],[770.2,816,0],[816,837,3.6],[761,765,0],[863,882,3.6]],
  diken:[{x:708.2,w:1.6,f:0},{x:710.6,w:1.6,f:.8},{x:713.0,w:1.6,f:1.6},{x:744.4,w:1.6,f:0,y:-3},{x:748.2,w:1.6,f:.8,y:-3},{x:752,w:1.6,f:1.6,y:-3},{x:799.6,w:1.5,f:0},{x:801.5,w:1.5,f:.6},{x:803.4,w:1.5,f:1.2},{x:805.3,w:1.5,f:1.8},{x:846,w:1.5,f:0,y:.6},{x:849.4,w:1.5,f:.8,y:.6},{x:852.8,w:1.5,f:1.6,y:.6}],dper:2.4,
  kopru:[[766.45,0],[768.8,0]],
  run:{xs:[773.4,775.4,777.4,779.4],kapi:782.4},
  blok:{x:809.6,h:1.5,sol:807.4,sag:816},
  dalga:[
   {x:717.6,al:[715.6,728.6],hak:2,ok:1,g:['eeeo','yee','yeeoo'],yz:'Tünelin bekçileri uyandı.',yzm:'Tünelin bekçileri uyandı. Arkadan vur.'},
   {x:786.4,al:[784.4,797.4],hak:2,ok:2,g:['ggeo','aego'],yz:'Kapının ardında bekliyorlarmış.',yzm:'Kapının ardında bekliyorlarmış. Önce okçular.'},
   {x:820,al:[817.6,833.6],hak:2,ok:2,g:['ygoo','kkge','bygeo'],yz:'Mezar odasının önü tutulmuş. Son sürü!',yzm:'Mezar odasının önü tutulmuş. Başlarındakini vur.'}]},
 2:{ad:'Göl kıyısı',oda:2,x0:450,x1:598.6,bas:[452.6,451.2],cik:596.4,zb:6,isik:2,
  yer:[[447,512,0],[519.2,542,0],[542,601,3.6],[471.7,473.3,1.1],[475.9,477.5,1.1],[480.1,481.7,1.1]],
  gelgit:{x0:470.2,x1:483.2,per:4.4},
  diken:[{x:563.6,w:1.5,f:0,y:3.6},{x:565.5,w:1.5,f:.6,y:3.6},{x:567.4,w:1.5,f:1.2,y:3.6},{x:569.3,w:1.5,f:1.8,y:3.6}],dper:2.2,
  kopru:[[513.5,0],[515.6,0],[517.7,0]],
  run:{xs:[500.4,502.2,504,505.8,507.6],kapi:510.4},
  blok:{x:537.4,h:1.5,sol:535.4,sag:542},
  dalga:[
   {x:456,al:[453.6,468.6],hak:2,ok:2,g:['eeeoo','aeeo','kkeee'],yz:'Kıyı uyanıyor. Göl bunları üstüne salıyor.',yzm:'Kıyı uyanıyor. Okçuları sen sustur.'},
   {x:487,al:[484.6,498.6],hak:2,ok:2,g:['eeeeoo','Beeeo'],yz:'Dev bir sürü başı! Kükremeden düşür.',yzm:'Dev bir sürü başı! Işık okunu ona sakla.'},
   {x:522.6,al:[520.2,535],hak:2,ok:2,g:['kkeeo','aeeoo','beeeeo'],yz:'Kurtlar ve taş erler birlikte geliyor.',yzm:'Kurtlar geliyor. Aragon’un arkasında kal.'},
   {x:546,al:[543.6,561.4],hak:2,ok:3,g:['eeeeoo','akkeo','eeeeooo'],yz:'Yıkık surun bekçileri.',yzm:'Yıkık surun bekçileri. Okçular çok, kubbeni kur.'},
   {x:573.6,al:[571.2,589.4],hak:2,ok:3,g:['kkeeoo','aeeeo','Beeeeoo'],yz:'İskelenin önü. Gölün son bekçileri!',yzm:'İskelenin önü. Gölün son bekçileri!'}]},
 3:GECIT};
/* oynarken değişen yer parçaları: köprü taşı, kapı, itilen taş. Hepsi YERLER içinde durur, yüksekliği ya da yeri değişir */
const DEG={};
for(const n in YOLLAR){const Y=YOLLAR[n];for(const q of Y.yer)YERLER.push(q);
 const d=DEG[n]={kopru:Y.kopru.map(([x])=>[x-.88,x+.88,-99,undefined,2]),kapi:Y.run&&[Y.run.kapi-.45,Y.run.kapi+.45,-99],blok:Y.blok&&[Y.blok.x-.78,Y.blok.x+.78,-99]};YERLER.push(...d.kopru,...[d.kapi,d.blok].filter(Boolean))}   // Karlı geçitte rün, kapı ve itilen taş yok
const SIN0=[SINIR[0],SINIR[1]];
export const DIK={uyar:.55,vur:.62,in:1.15},GEL={uyar:1.5,vur:1.6,in:2.7};
export const ITU=.70;   // taşı iterken aradaki kol boyu
/* çizim için: taş yürüyor ve Aragon arkasındaysa itme yönü (1, -1), değilse 0. Taşın yerinden çıkar, Meri'nin telefonunda da çalışır */
export function iten(S,k,dt){if(!S||!S.n)return 0;const h=S.blok-(S.cb??S.blok);S.cb=S.blok;if(Math.abs(h)>1e-4&&Math.abs(h)<.6){S.cy=h>0?1:-1;S.ct=.25}else S.ct=(S.ct||0)-dt;
 if(!(S.ct>0)||k.d!=='yer')return 0;const x=S.blok-S.cy*.78,u=(x-k.x)*S.cy;if(u<-.1||u>1.1)return 0;k.itX=x;return S.cy}
export const yeni=(n=0)=>{const Y=YOLLAR[n],S={n,t:0,ad:0,coz:0,hata:0,sira:[],blok:0,kapi:0,kopru:[],it:0,ipT:0};
 if(Y){const L=(Y.run?.xs||[]).map((_,i)=>i);for(let i=L.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}S.sira=L;S.blok=Y.blok?.x??0;S.kopru=Y.kopru.map(()=>0)}
 uygula(S);return S};
/* durumu yere işler: hangi taş basılır, kapı kapalı mı, itilen taş nerede; sınırlar */
export function uygula(S){for(const n in DEG){const d=DEG[n],ac=+n===S.n,Y=YOLLAR[n];d.kopru.forEach((q,i)=>{q[2]=ac&&S.kopru[i]>.35?Y.kopru[i][1]:-99});if(d.kapi)d.kapi[2]=ac&&S.kapi<.9?9:-99;if(!d.blok)continue;
  const bx=ac?S.blok:Y.blok.x,tb=Y.yer.find(q=>bx>=q[0]&&bx<q[1])?.[2]??0;d.blok[0]=bx-.78;d.blok[1]=bx+.78;d.blok[2]=ac?tb+Y.blok.h:-99}
 const Y=YOLLAR[S.n];SINIR[0]=Y?Y.x0+.5:SIN0[0];SINIR[1]=Y?Y.x1-.5:SIN0[1]}
/* rünün parlama sırası: ışık yanarken sıradaki taşlar tek tek parlar. Dönen: o an parlayan taşın numarası ya da -1 */
export function parlayan(S,yanik){const Y=YOLLAR[S.n];if(!Y?.run||S.coz||!(yanik>0))return -1;const N=S.sira.length,p=(S.t%(N*.62+1.1))/.62;return p<N&&p%1<.74?S.sira[p|0]:-1}
function yarala(a,y,olay){if(a.koru>0||['dus','kalk','asir','tutun','tirman','uyan'].includes(a.d))return;a.can--;a.itme=y*4.2;a.koru=1;a.vy=Math.max(a.vy||0,3.2);a.y+=.02;if(a.can<=0){a.can=0;gec(a,'dus');olay('dustu',a)}else{gec(a,'yara');olay('yara',a)}}
/* bir adım; yalnız oyunu yürüten telefon çağırır. Dönen: 'cik' (yol bitti) */
export function adim(S,a,m,g,dt,olay,{yanik=0,temiz=true,dalga=false,bit=0}={}){const Y=YOLLAR[S.n];if(!Y)return;const t0=S.t;S.t+=dt;if(S.n===3)gecitAdim(S,a,m,dt,olay,{yanik,temiz,dalga,bit});
 // ışık köprüsü
 Y.kopru.forEach(([x,y],i)=>{const ac=yanik>0&&Math.abs(m.x-x)<11,o=S.kopru[i],v=sik(o+(ac?dt*2.4:-dt*1.1));if(o<=.35&&v>.35)olay('ykopru',{x,y});S.kopru[i]=v});
 // kapı
 if(Y.run){const o=S.kapi;S.kapi=sik(o+(S.coz?dt/1.6:-dt));if(S.coz&&o===0)olay('ykapi',{x:Y.run.kapi,y:0})}
 // itilen taş
 if(Y.blok){const B=Y.blok,sol=S.blok-.78,sag=S.blok+.78,yerde=a.d==='yer'&&Math.abs(a.y-(DEG[S.n].blok[2]-B.h))<.12;let y=0;
  if(yerde&&g.yon>0&&a.x>sol-ITU-.05&&a.x<sol+.02&&sag<B.sag-.001)y=1;else if(yerde&&g.yon<0&&a.x<sag+ITU+.05&&a.x>sag-.02&&sol>B.sol+.001)y=-1;
  // kol boyu geride durur, önce yere basıp yüklenir, sonra taş yürür
  if(y){const hx=(y>0?sol:sag)-y*ITU;a.vx=0;a.yon=y;a.x+=sik(hx-a.x,-dt*3,dt*3);if(Math.abs(hx-a.x)>.06)y=0}
  S.iv=y?Math.min(1,(S.iv||0)+dt*3.5):0;
  if(y){const d=Math.min(dt*1.35*S.iv,y>0?B.sag-sag:sol-B.sol);S.blok+=y*d;a.x+=y*d;S.it+=dt;if(S.it>.32){S.it=0;olay('yblok',{x:S.blok,y:a.y})}if(y>0&&S.blok+.78>=B.sag-.001)olay('yblokdur',{x:S.blok,y:a.y})}else S.it=.3}
 // dikenler
 if(Y.diken)for(const z of Y.diken){const p=(S.t+z.f)%Y.dper,o=(t0+z.f)%Y.dper;if(o<.02&&p>=.02&&Math.abs(a.x-z.x)<9)olay('ydikenh',{x:z.x,y:z.y||0});if(o<DIK.uyar&&p>=DIK.uyar&&Math.abs(a.x-z.x)<11)olay('ydiken',{x:z.x,y:z.y||0});
  if(p>DIK.uyar&&p<DIK.in-.25&&Math.abs(a.x-z.x)<z.w/2+.15&&a.y<(z.y||0)+.45&&a.y>(z.y||0)-.6)yarala(a,a.x<z.x?-1:1,olay)}
 // kabaran su
 if(Y.gelgit){const G=Y.gelgit,p=S.t%G.per,o=t0%G.per,yakin=a.x>G.x0-9&&a.x<G.x1+9;if(o>p&&yakin)olay('ysuh',{x:(G.x0+G.x1)/2,y:0});if(o<GEL.uyar&&p>=GEL.uyar&&yakin)olay('ysu',{x:(G.x0+G.x1)/2,y:0});
  if(p>GEL.vur&&p<GEL.in-.3&&a.x>G.x0+.2&&a.x<G.x1-.2&&a.y<.5)yarala(a,a.x<(G.x0+G.x1)/2?-1:1,olay)}
 uygula(S);
 if(temiz&&a.x>Y.cik&&a.d==='yer')return 'cik'}
/* Aragon kılıcını savurdu: önündeki rün taşına değdiyse sıraya bakılır */
export function vurus(S,a,olay){const Y=YOLLAR[S.n];if(!Y?.run||S.coz)return;let en=-1,u=9;Y.run.xs.forEach((x,i)=>{const d=(x-a.x)*a.yon;if(d>-.45&&d<1.55&&Math.abs(x-a.x)<u&&Math.abs(a.y)<1.5){u=Math.abs(x-a.x);en=i}});if(en<0)return;
 if(S.sira.indexOf(en)<S.ad)return;   // yanmış taşa yeniden vurmak bozmaz
 if(en===S.sira[S.ad]){S.ad++;if(S.ad>=S.sira.length){S.coz=1;olay('yruncoz',{x:Y.run.xs[en],y:0,no:en})}else olay('yrun',{x:Y.run.xs[en],y:0,no:en,faz:S.ad})}
 else{S.ad=0;S.hata++;olay('yrunyok',{x:Y.run.xs[en],y:0,no:en})}}
/* öteki telefona giden ve gelen durum */
export const paket=S=>[S.n,Math.round(S.t*100)/100,S.ad,S.coz,Math.round(S.blok*100)/100,Math.round(S.kapi*100)/100,S.sira.length,...S.sira,...S.kopru.map(v=>Math.round(v*100)/100),...(S.n===3?[S.yv||0,Math.round((S.cig||0)*100)/100,S.isn||0]:[])];
export function ac(S,p){if(p[0]!==S.n)return false;S.t=p[1];S.ad=p[2];S.coz=p[3];S.blok=p[4];S.kapi=p[5];const N=p[6];S.sira=p.slice(7,7+N);const o=7+N+S.kopru.length;S.kopru=p.slice(7+N,o);if(S.n===3){S.yv=p[o]|0;S.cig=p[o+1]||0;S.isn=p[o+2]|0}uygula(S);return true}
