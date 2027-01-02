// Avlunun haritası ve kuralları. Çizim yok; ileride iki telefonda aynı sonucu verebilsin diye ayrı durur.
export const CAN=6,HIZ=4.3,YER=17,SICRA=6.7,ISIK_SURE=7,ISIK_SOGU=1.1;
// [sol, sağ, üst, kalınlık, bayrak] metre (kalınlık ve bayrak: kat.js)
export const YERLER=[[-17,17.4,0],[17.4,18.6,.4],[18.6,19.8,.8],[19.8,27,1.2],[39,47,1.2],[47,65,4],[72.6,102.6,4],[138,164,0],[196.4,203.6,0],[203.6,205.4,0],[205.4,212.6,0],[212.6,214.4,0],[214.4,221.6,0],[228,284,0],[1144,1182,0]];
/* eğimli yerler [sol, sağ, soldaki üst, sağdaki üst]; bölüm dosyası doldurur */
export const RAMPA=[],BOGA={x0:1150,x1:1176,y:0};
const rampa=x=>{for(const[a,b,p,q]of RAMPA)if(x>=a&&x<b)return p+(q-p)*(x-a)/(b-a);return -99};
export const GOL={x0:198.2,x1:219.8,y:0,p0:196.4,del:[[203.6,205.4],[212.6,214.4]]},BULUS={x0:243.4,x1:268.6,y:0,m:256};   // göl iskelesi, buluşma adası
export const iskeleKir=v=>{for(const q of YERLER)if(q[0]===203.6||q[0]===212.6)q[2]=v?-99:0};
export const ODA={x0:140.6,x1:160.4,y:0};                      // mezar odası
export const LEVHA=[[29.6,1.2],[33,1.65],[36.4,1.45]],LG=.88;      // ışıkla beliren taşlar
export const BUL={stel:76.3,kol:78.7,tas:83,yazit:86.2},TASH=2.5;   // zincirle kalkan taş ve yazıt
export const KAPI=92.6,KY=4,SINIR=[-47.5,96.6],DUVAR=[64.3,73.2],UCUR=[65,72.6],DSURE=1.02,TSURE=.62,ASILI=1.92;   // duvarda koşma, tutunma
let kim='';
const sik=(v,a=0,b=1)=>v<a?a:v>b?b:v;
export const D={levha:[0,0,0],tas:0,coz:false};                                  // 0 görünmez, 1 basılabilir
export function zemin(x,y=1e9){let u=-99;if(kim==='meri'&&x>=UCUR[0]-.1&&x<=UCUR[1]+.1&&4<=y+.45)return 4;   // Meri'nin yolu yalnız onu taşır
 for(const[a,b,h,t]of YERLER)if(x>=a&&x<b&&(t===0?y<90&&h<=y+.3:h<=y+.45))u=Math.max(u,h);
 if(x>1e3){const h=rampa(x);if(h<=y+.45)u=Math.max(u,h)}
 LEVHA.forEach(([m,h],i)=>{if(D.levha[i]>.35&&Math.abs(x-m)<LG&&h<=y+.25)u=Math.max(u,h)});return u}
export const kisi=(ad,x)=>({ad,x,y:zemin(x),vx:0,vy:0,yon:1,d:'yer',st:0,can:CAN,koru:0,itme:0,coyote:0,sars:0,sogu:0,kSogu:0,guvenli:x,vurdu:null,sira:0});
export const YARALI=.3,GUCLU2=.6;
const kat=(k,a,b,c,d)=>k.ad!=='aragon'?1:(k.celik??1)<YARALI?a:k.celik<GUCLU2?b:k.celik<1?c:d;
import {AG} from './agachal.js';import {agrVur,drbVur,bitirEk,yavasBas,zincirle} from './agacvur.js';
export const gec=(k,d)=>{k.d=d;k.st=0};
export const gectiMi=(e,dt,x)=>e.st>x&&e.st-dt<=x;
/* tam zamanında kalkan: kalkan kalktıktan sonraki kısacık an. Art arda basan bu anı kaçırır. */
export const TAM=.13,KILIS=2.8;
export const tamMi=k=>k.d==='kalkan'&&k.st<TAM&&!k.kacele;
export function tamOdul(k,olay){k.karsi=1.5;k.kilis=KILIS;k.ktS=0;k.itme=0;k.koru=Math.max(k.koru,.4);k.sars=k.st+.2;olay('karsila',k);olay('tamzaman',k);yavasBas(k,olay)}
/* ışık izi: Meri'nin ışığı değen düşman kısa süre parlar, kılıç o sırada değerse patlar */
export const ISA=3,BUZKIR=6;
export function isaKoy(e,olay){if(e.d==='olu'||e.isaS>0)return;e.isa=ISA;e.isaS=2.2;olay('isaret',e)}
/* kılıcın ek yarası: buz kırılması, iz patlaması ya da ışık dolu kılıç */
export function patla(k,e,guclu,olay,ek=6){if(e.d==='olu')return 0;if(e.d==='don'&&guclu){e.isa=0;e.pat=1;gec(e,'sersem');e.sure=1;olay('buzkir',e);if(!AG.kirik||e.ad==='bekci'||e.ad==='boga'||e.ad==='canavar')return BUZKIR;e.pat=2;olay('parcala',e);return['er','okcu','kurt','yilan'].includes(e.ad)?99:10}
 if(e.isa>0||k.kilis>0){e.isa=0;k.kilis=0;e.pat=1;olay('patlama',e);return ek}return 0}
/* izlerin süresi ve patlamanın çevreye yayılması; yalnız oyunu yürüten telefon çağırır */
export function sinerjiAdim(E,dt,olay){for(const e of E){e.isa=Math.max(0,(e.isa||0)-dt);e.isaS=Math.max(0,(e.isaS||0)-dt);if(e.d==='olu')e.isa=0;if(!e.pat)continue;const kr=e.pat===2?AG.kirik:0,pr=kr===1?4.8:2.8,py=kr===1?5:3;e.pat=0;
  for(const q of E){if(q===e||q.d==='olu'||q.d==='bekle'||gomulu(q)||Math.abs(q.x-e.x)>pr||Math.abs(q.y-e.y)>1.6)continue;const y=q.x>e.x?1:-1;if(q.zirh>0){zirhAc(q,e.x,olay);continue}q.can-=py;q.oy=y;q.itme=y*4.5;if(q.can<=0){q.can=0;gec(q,'olu');olay('oldu',q)}else if(kr===2){gec(q,'don');q.sure=1.9;q.itme=q.vx=0;q.vurdu=true;olay('dondu',q)}else{gec(q,'sersem');q.sure=.9;olay('isabet',q)}}}}
const VS={vur1:[.44,.13,.24,1],vur2:[.46,.10,.22,1],vur3:[.62,.17,.30,2],hvur:[.5,.10,.26,1],hvur2:[.46,.08,.24,1],hvur3:[.6,.16,.34,2],vur4:[.66,.13,.38,3],atil:[.46,.05,.26,2],karsi:[.36,.13,.25,1],karsi2:[.64,.19,.36,4],agr:[.98,.60,.78,6],drb:[.50,.08,.22,1]};
const HV={hvur:1,hvur2:1,hvur3:1},HSON={hvur:'hvur2',hvur2:'hvur3'};
const kalkanAc=(k,g,olay)=>{gec(k,'kalkan');k.sars=0;k.kacele=k.ktS>0;k.ktS=.6;if(!g.yon)hedefeDon(k,g);olay('kalkanac',k)};
const SONRA={vur1:'vur2',vur2:'vur3',vur3:'vur4',karsi:'karsi2'},ILERI={vur4:3.2,karsi:3,karsi2:6.5,agr:2.4,drb:6},GUCLU={vur4:1,atil:1,karsi2:1,agr:1};
export const ASIR=.68;                         // askerin üstünden aşma süresi   // süre, vuruş başı, sonu, yara
const hedefeDon=(k,g)=>{if(g.yon)k.yon=g.yon;else if(g.hedef&&Math.abs(g.hedef.u)<2.8)k.yon=g.hedef.u>0?1:-1};
export const kimlik=a=>{kim=a};
export function kisiAdim(k,g,dt,olay){kim=k.ad;kisiAdim2(k,g,dt,olay);kim=''}
/* ağırlık taşı: zincir tutulurken kalkar, bırakılınca iner, şifre çözülünce yukarıda kalır */
export function tasAdim(dt,cek,kis,olay){const o=D.tas;D.tas=sik(o+(D.coz||cek?dt/1.35:-dt/1.5));if(o>0&&D.tas===0)olay('tasindi',{x:BUL.tas,y:KY});if(o<1&&D.tas===1)olay('taskalkti',{x:BUL.tas,y:KY});
 tasIt(kis,dt)}
export function tasIt(kis,dt){if(D.tas<.76)for(const k of kis){const u=k.x-BUL.tas;if(k.y>3&&Math.abs(u)<1.1){k.x+=(u<0?-1:1)*Math.min(1.1-Math.abs(u),dt*7);k.vx=0}}}
/* k'nin bastığı ince taş ya da geçici taş */
const bastigi=k=>YERLER.find(([a,b,u])=>k.x>=a&&k.x<b&&Math.abs(u-k.y)<.02);
export const ince=k=>bastigi(k)?.[3]===0;
/* düşen kişi son sağlam bastığı kata döner; yer yoksa en yakın dolu zemine */
function donus(k){k.x=k.guvenli;let h=zemin(k.x,(k.gy??1e6)+.1);if(h<-50)h=zemin(k.x);if(h<-50){let en=1e9,gx=k.x;for(const[a,b,u,t]of YERLER)if(t===undefined&&b-a>2&&u>-50){const x=sik(k.x,a+.5,b-.5),m=Math.abs(x-k.x);if(m<en){en=m;h=u;gx=x}}k.x=gx}k.y=h}
function kisiAdim2(k,g,dt,olay){
 if(k.d==='uyan'){k.st+=dt*((g.yon||g.zip||g.vur)&&k.st>.7?1.9:1);k.vx=k.vy=k.itme=0;k.koru=1;if(k.st>3.2){gec(k,'yer');olay('uyandi',k)}return}
 if(k.d==='tutsak'||k.d==='boyun'||k.d==='sonvur'){k.vx=k.vy=k.itme=0;k.koru=1;if(k.d==='tutsak')k.st+=dt;return}
 if(k.ad==='aragon'){k.yorgun=Math.max(0,(k.yorgun||0)-dt);if(k.d!=='cek')k.guc=Math.min(1,(k.guc??1)+dt/3.5);
  if(k.d==='cek'){k.st+=dt;k.vx=k.itme=0;k.yon=1;k.x+=(BUL.kol-k.x)*Math.min(1,dt*10);k.koru=Math.max(k.koru,.1);k.guc=Math.max(0,k.guc-dt/30);if(!g.tut||D.coz||k.guc<=0){if(k.guc<=0){k.yorgun=1.8;olay('yoruldu',k)}gec(k,'yer')}return}
  if(g.tut&&k.d==='yer'&&!D.coz&&k.yorgun<=0&&Math.abs(k.x-BUL.kol)<1.1&&k.y>3){gec(k,'cek');olay('cek',k);return}}
 k.karsi=Math.max(0,(k.karsi||0)-dt);k.kilis=Math.max(0,(k.kilis||0)-dt);k.ktS=Math.max(0,(k.ktS||0)-dt);k.aSogu=Math.max(0,(k.aSogu||0)-dt);for(const n of['agS','drS','arS','yvs','sert'])k[n]=Math.max(0,(k[n]||0)-dt);
 if(k.d==='asir'){k.st+=dt;const u=sik(k.st/ASIR),x=k.x0+(k.x1-k.x0)*u,h=Math.max(zemin(k.x1),k.y0*0);k.vx=(k.x1-k.x0)/ASIR;k.x=x;k.y=k.y0+(h-k.y0)*u+1.75*4*u*(1-u);k.koru=Math.max(k.koru,.2);
  if(u>.5&&!k.gecti){k.gecti=1;olay('ustunde',k)}
  if(g.vur&&u>.3){k.dal=1}if(k.dal&&u>.62){k.yon=-k.yon;k.vx*=.3;dal(k,olay);return}
  if(u>=1){k.y=h;k.yon=-k.yon;k.vx*=.25;gec(k,'yer');olay('asti',k)}return}
 k.tSogu=Math.max(0,(k.tSogu||0)-dt);k.dSogu=Math.max(0,(k.dSogu||0)-dt);
 if(k.d==='tutun'){k.st+=dt;k.vx=k.vy=k.itme=0;k.koru=Math.max(k.koru,.1);const D2=g.yon===k.yon;k.it=D2?(k.it||0)+dt:0;k.ter=g.yon===-k.yon?(k.ter||0)+dt:0;
  if(k.st>.14&&(g.zip||g.yuk||k.it>.2)){k.y0=k.y;k.x0=k.x;gec(k,'tirman');olay('tirman',k)}else if(g.kacin||g.asa||k.ter>.28){k.tSogu=.5;k.ter=0;gec(k,'hava');k.itme=-k.yon*1.5}return}
 if(k.d==='tirman'){k.st+=dt;const u=sik(k.st/TSURE),a=sik(u/.68),b=sik((u-.30)/.62);k.y=k.y0+ASILI*(a*a*(3-2*a));k.x=k.x0+k.yon*.62*b*b*(3-2*b);k.koru=Math.max(k.koru,.1);k.vx=0;if(u>=1){k.y=k.tepe;gec(k,'yer');k.guvenli=k.x+k.yon*.5;k.gy=k.y}return}
 if(k.d==='duvar'){k.st+=dt;const u=sik(k.st/DSURE);k.vx=k.yon*6.3;k.x+=k.vx*dt;const y0=k.y;k.y=k.dy0+.95*Math.sin(Math.PI*.80*u)-.10*u;k.vy=(k.y-y0)/dt;k.koru=Math.max(k.koru,.1);
  const bit=k.x<DUVAR[0]||k.x>DUVAR[1];if(g.zip&&k.st>.18){k.vy=5.6;k.dSogu=.7;gec(k,'hava');olay('duvarzip',k)}else if(u>=1||bit){k.vy=Math.max(-.6,Math.min(k.vy,1.5));k.dSogu=.7;gec(k,'hava')}return}
 k.st+=dt;k.koru=Math.max(0,k.koru-dt);k.sogu=Math.max(0,k.sogu-dt);k.kSogu=Math.max(0,k.kSogu-dt);k.siyr=Math.max(0,(k.siyr||0)-dt);k.artK=Math.max(0,(k.artK||0)-dt);k.tehT=Math.max(0,(k.tehT||0)-dt);k.itme*=Math.exp(-7*dt);
 const yer=zemin(k.x,k.y),yerde=k.y<=yer+.001&&k.vy<=0;k.coyote=yerde?.1:Math.max(0,k.coyote-dt);let hx=0;
 if(g.asa&&yerde&&k.d==='yer'&&bastigi(k)?.[3]===0){k.y-=.33;k.vy=-1.2;k.coyote=0;k.tSogu=.45;gec(k,'hava')}   // çubuk aşağı: ince taştan iner
 const vs=VS[k.d];
 if(k.d==='yer'||k.d==='hava'){hx=g.yon*HIZ*(k.hiz||1)*(k.d==='yer'?kat(k,.80,1.05,1.13,1.19):1);if(g.yon)k.yon=g.yon}
 if(yerde)k.hk=k.hvN=0;k.sonT=Math.max(0,(k.sonT||0)-dt);
 if(k.d==='hkac'){hx=k.yon*9.6;k.vy=.0001;if(k.st>.21){k.vy=0;gec(k,'hava')}}
 k.yS=Math.max(0,(k.yS||0)-dt);k.krS=Math.max(0,(k.krS||0)-dt);if(k.d==='kalkan'){hx=0;if(g.yon&&g.yon!==k.yon){k.yon=g.yon;k.iT=0}k.iT=g.yon&&g.kalkan&&g.yar?(k.iT||0)+dt:0;if(k.iT>.15&&k.st>.24&&k.yS<=0&&yerde){gec(k,'yar');k.iT=0;k.yS=1.7;k.vurdu=null;olay('yar',k)}else if(!g.kalkan&&k.st>.26)gec(k,'yer')}
 else if(k.d==='yar'){hx=k.st<.42?k.yon*9.4:k.yon*1.5;if(zemin(k.x+k.yon*.55,k.y)<-50){hx=0;k.vx*=.5}if(k.st>.52){if(g.kalkan){gec(k,'kalkan');k.st=.3;k.kacele=1}else gec(k,'yer')}}
 if(k.d==='kacin'){hx=k.yon*(k.st<.26?8.6:4.4)*(k.arV||1);if(k.st>.42)gec(k,'yer');else if(g.zip&&k.st>.16&&k.coyote>0){k.vy=SICRA;k.coyote=0;k.y+=.002;gec(k,'hava');olay('zipla',k)}}
 if(vs){const on=g.hedef?g.hedef.u*k.yon:9;hx=HV[k.d]?g.yon*HIZ*.8:k.d==='atil'?k.yon*(k.st<.22?11:.8):k.yon*(k.st>vs[1]-.05&&k.st<vs[2]?ILERI[k.d]||2.6:.25);if(!HV[k.d]&&on>0&&on<1.15)hx=k.yon*.3;
  k.st+=dt*(kat(k,-.06,.05,.12,.18)+(k.st<vs[1]?.9:0));if(g.vur&&k.st>.12)k.sira=1;const bitti=!HV[k.d]&&k.st>vs[2]+.05&&!k.sira;
  if(bitti&&g.zip&&k.coyote>0){k.vy=SICRA;k.coyote=0;k.y+=.002;gec(k,'hava');olay('zipla',k)}
  else if(bitti&&g.yon){k.son=SONRA[k.d];k.sonT=.42;gec(k,'yer')}
  else if(k.d!=='agr'&&k.d!=='drb'&&!HV[k.d]&&k.st>vs[1]&&(g.agr||g.drb||g.arka)&&hamle(k,{...g,vur:0},yerde,olay));
  else if(g.kb&&yerde&&!HV[k.d]){kalkanAc(k,g,olay)}
  else if(g.kacin&&k.st>.05&&!HV[k.d]&&k.kSogu<=0){kacis(k,g,olay)}
  else if(HV[k.d]){if(yerde)gec(k,'yer');else if(k.sira&&k.st>vs[2]+.03&&HSON[k.d]){const s=HSON[k.d];k.sira=0;k.vurdu=null;hedefeDon(k,g);gec(k,s);if(!k.hvN)k.vy=Math.max(k.vy,s==='hvur3'?4.4:3.4);olay(s==='hvur3'?'savurb':'savur',k)}else if(k.st>vs[0]){k.hvN=1;gec(k,'hava')}}
  else if(k.st>vs[0]*(k.sira?.62:1)){const s=k.sira&&SONRA[k.d];k.sira=0;if(s){hedefeDon(k,g);gec(k,s);k.vurdu=null;olay(GUCLU[s]?'savurb':'savur',k)}else gec(k,'yer')}}
 if(k.d==='kacin'&&g.vur&&k.st>.07){k.kay=1;gec(k,'atil');k.vurdu=null;k.sira=0;k.koru=Math.max(k.koru,.22);olay('savurb',k)}
 if(k.d==='dalis'){k.koru=Math.max(k.koru,.15);hx=0;if(k.indi&&k.st>.4)gec(k,'yer')}
 if(k.d==='yara'&&k.st>(k.ad==='aragon'?kat(k,.30,.27,.24,.20):.38))gec(k,'yer');
 if(k.d==='isik'&&k.st>.6)gec(k,'yer');
 if(k.d==='dus'&&k.st>(k.bekler||1.5)){if(k.bekler)k.yarim=1;gec(k,'kalk')}if(k.d==='kalk'&&k.st>1.05){gec(k,'yer');k.can=k.yarim?4:CAN;k.koru=k.yarim?2.6:1.6;k.yarim=0;olay('kalkti',k)}
 if(k.d==='yer'||k.d==='kalkan'&&k.st>.12||k.d==='hava'){
  if((g.agr||g.drb||g.arka||g.vur&&k.d==='kalkan')&&hamle(k,g,yerde,olay));
  else if(g.kacin&&k.kSogu<=0&&k.d!=='hava')kacis(k,g,olay);
  else if(g.kacin&&k.d==='hava'&&k.ad==='aragon'&&k.celik>=GUCLU2&&!k.hk&&k.st>.05){k.hk=1;if(g.yon)k.yon=g.yon;gec(k,'hkac');k.koru=Math.max(k.koru,.24);olay('hkac',k)}
  else if(g.vur){k.vurdu=null;k.sira=0;const on=g.hedef?Math.abs(g.hedef.u):99;hedefeDon(k,g);
   if(yerde&&k.karsi>0){k.karsi=0;gec(k,'karsi');k.sira=1;k.koru=Math.max(k.koru,1);olay('karsi',k)}
   else if(yerde&&Math.abs(k.vx)>3.3&&on>1.9&&on<3.8){k.kay=0;gec(k,'atil');olay('savurb',k)}
   else if(!yerde&&k.vy<1.5&&on<2.6&&k.y-zemin(k.x,k.y)>.7)dal(k,olay);
   else{const s=yerde&&k.sonT>0&&k.son||'vur1';k.sonT=0;gec(k,yerde?s:'hvur');if(!yerde&&!k.hvN)k.vy=Math.max(k.vy,2.4);olay(GUCLU[s]&&yerde?'savurb':'savur',k)}}
  else if(g.zip&&k.coyote>0&&g.hedef&&!g.hedef.dev&&k.aSogu<=0&&g.hedef.u*(g.yon||k.yon)>.2&&g.hedef.u*(g.yon||k.yon)<2.1){const y=g.yon||k.yon;k.yon=y;k.x0=k.x;k.y0=k.y;k.x1=sik(k.x+g.hedef.u+y*1.35,SINIR[0],SINIR[1]);k.gecti=0;k.dal=0;k.aSogu=1.5;k.itme=0;gec(k,'asir');olay('asir',k);return}
  else if(g.kalkan&&yerde&&k.d==='yer'){gec(k,'kalkan');k.sars=0;k.kacele=k.ktS>0;k.ktS=.6;if(!g.yon)hedefeDon(k,g);olay('kalkanac',k)}
  else if(g.yuk&&yerde&&k.d==='yer'&&g.yon&&(k.x*g.yon>(g.yon>0?UCUR[0]-.75:-UCUR[1]-.75)&&k.x*g.yon<(g.yon>0?UCUR[0]:-UCUR[1])||duvarVar(k,g.yon))){k.yon=g.yon;k.vx=g.yon*Math.max(HIZ,Math.abs(k.vx));k.vy=SICRA;k.coyote=0;k.y+=.002;gec(k,'hava');olay('zipla',k)}
  else if(g.zip&&k.coyote>0&&k.d!=='kalkan'){k.vy=SICRA;k.coyote=0;k.y+=.002;gec(k,'hava');olay('zipla',k)}}
 const iv=k.d==='hava'||HV[k.d]?16:k.buz&&k.d==='yer'?6.5:34;k.vx+=sik(hx-k.vx,-iv*dt,iv*dt);if(k.d==='kacin'||k.d==='hkac'||k.d==='yar'||vs)k.vx+=(hx-k.vx)*Math.min(1,dt*22);
 let nx=k.x+(k.vx+k.itme)*dt;nx=sik(nx,k.sol??SINIR[0],k.sag??SINIR[1]);
 if(k.y>3&&D.tas<.76){const L=BUL.tas-1.1,R=BUL.tas+1.1;if(k.x<=L+.001&&nx>L){nx=L;k.vx=0;k.itme=0}else if(k.x>=R-.001&&nx<R){nx=R;k.vx=0;k.itme=0}}
 const h=zemin(nx,k.y);                       // önünde duvar gibi yüksek taş varsa dur
 let duv=-99,tt=true,ic=-99;for(const[a,b,u,t,f]of YERLER){if(nx<a||nx>=b||u<-50)continue;
  if(t===undefined||t>0&&k.y+1.7>u-t){if(u>duv){duv=u;tt=!(f&1)}}
  else if(k.d==='hava'&&g.yuk&&(k.x<a||k.x>=b)&&u>k.y+1.1&&u<k.y+(k.vy>0?3.4:2.12))ic=Math.max(ic,u)}   // üst kat: çubuk yukarıdayken kenarına tutunulur, yoksa altından geçilir
 if(nx>1e3){const u=rampa(nx);if(u>duv){duv=u;tt=rampa(k.x)<-50}}
 if(duv<=k.y+.46&&ic>-50)duv=ic;
 if(duv>k.y+.46){const y=nx>k.x?1:-1;
  if(tt&&k.d==='hava'&&k.tSogu<=0&&k.vy<3.6&&(g.yon===y||k.vx*y>.5)&&k.y+2.12>=duv&&k.y+1.1<=duv){let kn=nx;for(const[a,b,u]of YERLER)if(nx>=a&&nx<b&&u===duv)kn=y>0?a:b;k.yon=y;k.tepe=duv;k.kenar=kn;k.x=kn-y*.32;k.y=duv-ASILI;k.vx=k.vy=k.itme=0;k.it=0;k.ter=0;gec(k,'tutun');olay('tutun',k);return}
  nx=k.x;k.vx=0;k.itme=0}
 k.x=nx;
 if(g.yuk&&k.d==='hava'&&k.dSogu<=0&&k.st>.1&&k.x>DUVAR[0]&&k.x<DUVAR[1]&&Math.abs(k.vx)>2&&k.vy<4.6&&k.vy>-4&&zemin(k.x)<-50&&k.y>3.2&&zemin(k.x+k.yon*1.2)<-50){k.dy0=k.y;gec(k,'duvar');olay('duvar',k);return}
 if(g.birak&&k.vy>5&&k.d==='hava')k.vy=5;   // kısa basış kısa zıplar
 if(k.d==='dalis'&&!k.indi){if(k.st<.13)k.vy=.0001;else k.vy=Math.min(k.vy,-14);if(k.y<=h+.02&&k.st>=.13){k.y=h;k.vy=0;k.indi=1;k.st=0;olay('carp',k)}}
 if(k.vy<=0&&k.y>h&&k.y<h+.3&&k.d!=='hava'&&k.d!=='dalis'&&!HV[k.d]&&rampa(nx)===h)k.y=h;   // yokuş aşağı ayak yerden kesilmez
 if(k.y>h+.001||k.vy>0){k.vy-=YER*dt*(k.vy<0?1.15:1);k.y+=k.vy*dt;if(k.vy>0)for(const[a,b,u,t]of YERLER)if(t>0&&k.x>=a&&k.x<b&&k.y<u-t&&k.y+1.8>u-t){k.y=Math.max(h,u-t-1.8);k.vy=0}if(k.d==='yer'&&k.y>h+.05&&k.vy<-1.2)gec(k,'hava');
  if(k.y<=h&&k.vy<=0){k.y=h;if(k.vy<-3)olay('in',k);k.vy=0;if(k.d==='hava')gec(k,'yer')}}
 else{if(h>-50){k.y+=Math.min(h-k.y,dt*4.5);if(h-k.y<.01)k.y=h}k.vy=0;if(k.d==='hava')gec(k,'yer')}
 if(k.y<=h+.001&&!(k.x>UCUR[0]&&k.x<UCUR[1])&&!LEVHA.some(([m])=>Math.abs(k.x-m)<1)&&h>-50&&!(bastigi(k)?.[4]&2)&&zemin(k.x-.7,k.y)>-50&&zemin(k.x+.7,k.y)>-50){k.guvenli=k.x;k.gy=k.y}
 if(k.y<(k.x>190&&k.x<690?-2.7:-5.5)){olay('uctu',k);donus(k);k.vx=k.vy=k.itme=0;k.koru=1.2;if(k.ad==='aragon'&&--k.can<=0){k.can=1}gec(k,'yer')}
}
/* önünde tutunulacak yükseklikte duvar var mı */
function duvarVar(k,y){const x=k.x+y*.75;for(const[a,b,u,t,f]of YERLER)if(x>=a&&x<b&&u>k.y+1.4&&u<k.y+3.4&&!(f&1)&&(t===undefined||t>0&&k.y+1.7>u-t||k.x<a||k.x>=b))return true;return false}
function dal(k,olay){gec(k,'dalis');k.indi=0;k.vurdu=null;k.dal=0;olay('savurb',k)}
/* siyr: kaçıştan sonra bölüm sonu saldırılarının değmediği süre; art arda basınca kısalır.
   Üstüne gelen dalga ya da süpürme varsa kaçış onun altından geçer (teh: geldiği yön). */
export const SIYR=.5;
export const tehlike=(k,y)=>{k.teh=y;k.tehT=.07};
const yolVar=(k,y)=>zemin(k.x+y*1.4,k.y)>-50&&zemin(k.x+y*2.9,k.y)>-50;
function kacis(k,g,olay){if(g.yon)k.yon=g.yon;if(k.tehT>0){if(k.teh&&yolVar(k,k.teh))k.yon=k.teh;else if(!yolVar(k,k.yon)&&yolVar(k,-k.yon))k.yon=-k.yon}
 gec(k,'kacin');k.koru=Math.max(k.koru,.42);k.siyr=k.artK>0?.4:SIYR;k.artK=.9;k.kSogu=.62;k.arV=1;k.arL=null;olay('kacin',k)}
/* yetenek ağacının tuşla başlayan hamleleri: ağır vuruş, kalkan darbesi, arkaya geçiş. Başladıysa true */
function hamle(k,g,yerde,olay){if(!yerde||k.ad!=='aragon')return false;
 if(g.agr&&AG.agr&&!(k.agS>0)){hedefeDon(k,g);gec(k,'agr');k.agS=1.1;k.vurdu=null;k.sira=0;olay('agrac',k);return true}
 if((g.drb||g.vur&&k.d==='kalkan'&&!(k.karsi>0))&&AG.drb&&!(k.drS>0)){hedefeDon(k,g);gec(k,'drb');k.drS=1.1;k.vurdu=null;k.sira=0;k.koru=Math.max(k.koru,.26);olay('drbac',k);return true}
 if(g.arka&&AG.arka&&!(k.arS>0)){const u=g.hedef&&!g.hedef.dev&&Math.abs(g.hedef.u)<4.8?g.hedef.u:0;k.kSogu=0;kacis(k,u?{yon:Math.sign(u)}:g,olay);k.arS=1.4;if(u)k.arV=Math.max(.8,Math.min(1.9,(Math.abs(u)+1.35)/2.9));return true}return false}
export function siyrik(k,e,olay){if(!(k.siyr>0)||['dus','kalk','yara'].includes(k.d))return false;k.koru=Math.max(k.koru,.45);if(!e.siyir){e.siyir=1;olay('siyrildi',k)}return true}
export const T1={hazir:.66,vurus:.17,dinlen:.62},T2={hazir:.95,vurus:.16,dinlen:.95};
/* askerin saldırıları: her üçüncüsü kızıl (kalkan yetmez). ikili: ardından bir kesik daha gelir. sapla: uzaktan atılır */
const AT={dilim:T1,yatay:T1,ikili:{hazir:.60,vurus:.17,dinlen:.26},iki:{hazir:.44,vurus:.17,dinlen:.70},sapla:{hazir:.62,vurus:.20,dinlen:.74},inis:T2,firil:{hazir:.88,vurus:.26,dinlen:.98}},ASIRA=['dilim','ikili','inis','sapla','ikili','firil'];
export const askT=e=>AT[e.tur]&&!!e.agir===(e.tur==='inis'||e.tur==='firil')?AT[e.tur]:e.agir?T2:T1;
function askSec(e,u){if(e.ad==='kurt')return;const t=e.sonra||ASIRA[e.say%6];e.sonra=0;e.say++;e.tur=t==='sapla'&&u<1.35?'yatay':t;e.agir=t==='inis'||t==='firil';e.T=askT(e)}
export const dusman=x=>({alan:[4.6,17],ad:'asker',x,y:zemin(x),vx:0,yon:-1,d:'bekle',st:0,can:24,en:24,zirh:1,agir:false,T:T1,itme:0,say:0,vurdu:false,bek:.6});
/* Kurt: çömelir, atılır, ısırır, geri sıçrar. Sürüden aynı anda biri saldırır. */
export const KT={hazir:.52,vurus:.50,dinlen:.62};
export const kurt=(x,no)=>({ad:'kurt',alan:[48,64.2],no,x,y:zemin(x),vx:0,yon:-1,d:'bekle',st:0,can:9,en:9,zirh:0,agir:false,T:KT,itme:0,say:0,vurdu:false,bek:.7+no*.9,ust:0,tur:1});
function kurtAdim(e,h,dt,olay,E){
 e.st+=dt;e.itme*=Math.exp(-6*dt);let hx=0;const m=h.x-e.x,u=Math.abs(m),yk=Math.abs(h.y-zemin(e.x))<2.6,ayak=!['dus','kalk'].includes(h.d)&&yk,sira=E.some(q=>q!==e&&q.ad==='kurt'&&['hazir','saldir'].includes(q.d));let y=zemin(e.x);
 if(e.d==='bekle'){if(yk&&h.y>3.5&&u<8.2){gec(e,'ulu');olay(e.no?'kgordu2':'kgordu',e)}}
 else if(e.d==='ulu'){e.yon=m>0?1:-1;if(e.st>(e.no?.5:1.25))gec(e,'yer')}
 else if(e.d==='yer'){if(ayak)e.yon=m>0?1:-1;e.bek-=dt*(sira?(e.kar&&!e.alfa&&E.some(q=>q.alfa&&q.d!=='olu')?.6:.35):1);const uz=(sira?4.2:2.9)+(e.alfa?.5:0);if(e.dag)gec(e,'kork');
  if(!ayak)hx=u<4?-e.yon*1.4:0;else if(u>uz+.5)hx=e.yon*(u>5?5.6:2.4);else if(u<uz-.6)hx=-e.yon*2.2;
  if(e.d==='yer'&&ayak&&!sira&&u<(e.alfa?4.9:3.7)&&u>1.3&&e.bek<=0){gec(e,'hazir');e.vurdu=false;olay('khazir',e)}}
 else if(e.d==='hazir'){e.yon=m>0?1:-1;if(gectiMi(e,dt,KT.hazir-.1))olay('parilti',e);if(e.st>KT.hazir){gec(e,'saldir');e.hiz=sik((u+.9)/KT.vurus,4,e.alfa?11.5:9.5);olay('katil',e)}}
 else if(e.d==='saldir'){hx=e.yon*e.hiz;const v=e.st/KT.vurus;y+=.85*4*v*(1-v);if(v>=1){gec(e,'dinlen');olay('kin',e)}}
 else if(e.d==='dinlen'){hx=e.yon*1.2*(1-e.st/KT.dinlen);if(e.st>KT.dinlen){gec(e,'yer');e.bek=.7+Math.random()*.9}}
 else if(e.d==='kac'){hx=-e.yon*6.2;const v=e.st/.36;y+=.35*4*v*(1-v);if(v>=1){gec(e,'yer');e.bek=.35+Math.random()*.6}}
 else if(e.d==='yara'){if(e.st>.34)gec(e,'yer')}
 else if(e.d==='sersem'){if(e.st>e.sure){gec(e,'yer');e.bek=.6}}
 else if(e.d==='kork'){const q=m>0?-1:1,uc=q>0?e.alan[1]-e.x:e.x-e.alan[0];e.yon=q;hx=uc>.2?q*7.4:0;if(e.st>1.5||uc<=.2){gec(e,'olu');e.st=9;olay('dagildi',e)}}
 else if(e.d==='don'){coz(e,olay);e.vx=e.itme=0;y=e.y}
 e.vx+=(hx-e.vx)*Math.min(1,dt*(e.d==='saldir'||e.d==='kac'?30:9));
 if(!['olu','saldir','kac'].includes(e.d)&&h.d!=='kacin'&&u<.95&&Math.abs(h.y-e.y)<.9)e.x-=(m>0?1:-1)*Math.min(.95-u,dt*4);
 for(const q of E)if(q!==e&&q.ad==='kurt'&&q.d!=='olu'&&e.d!=='olu'&&Math.abs(q.x-e.x)<1.1)e.x+=(e.x>=q.x?1:-1)*dt*1.4;
 e.x=sik(e.x+(e.vx+e.itme)*dt,...e.alan);if(e.d==='olu'||e.d==='yara'||e.d==='sersem'){e.y+=(zemin(e.x)-e.y)*Math.min(1,dt*9)}else e.y=y}
const SAV={vur1:1,vur2:1,vur3:1,vur4:1,atil:1};
export function dusmanAdim(e,h,dt,olay,E=[]){if(e.ad==='kurt')return kurtAdim(e,h,dt,olay,E);
 e.st+=dt;e.itme*=Math.exp(-6*dt);let hx=0;const m=h.x-e.x,u=Math.abs(m),ayak=!['dus','kalk'].includes(h.d);
 e.geriS=Math.max(0,(e.geriS||0)-dt);e.parS=Math.max(0,(e.parS||0)-dt);if(e.d==='bekle'){if(u<7.2){gec(e,'meydan');olay('gordu',e)}}
 else if(e.d==='meydan'){e.yon=m>0?1:-1;if(e.st>1.5||u<1.9&&e.st>.3)gec(e,'yer')}
 else if(e.d==='blok'){if(e.st>.34){gec(e,'yer');e.bek=.12}}
 else if(e.d==='geri'){hx=-e.yon*6.4*(1-e.st/.42);if(e.st>.38){gec(e,'yer');e.bek=.22;e.sonra='sapla'}}
 else if(e.d==='yer'){if(ayak)e.yon=m>0?1:-1;e.bek-=dt;{e.fz=(e.fz??e.x)+dt;const uz=1.72+.42*Math.sin(e.fz*1.9)+.20*Math.sin(e.fz*4.3);if(!ayak)hx=u<3?-e.yon*.9:0;else if(u>3)hx=e.yon*2.7;else hx=e.yon*sik((u-uz)*2.6,-1.5,1.6)}
  if(e.zirh<=0&&ayak&&e.geriS<=0&&u<2.3&&SAV[h.d]&&h.st<.07){if(Math.random()<.42){gec(e,'geri');e.geriS=3.4;olay('askkac',e)}else e.geriS=.55}
  if(e.d==='yer')
  if(ayak&&u<((e.sonra||ASIRA[e.say%6])==='sapla'?3.1:2.15)&&e.bek<=0&&Math.abs(h.y-e.y)<1.2){askSec(e,u);gec(e,'hazir');e.vurdu=false;olay(e.agir?'agirhazir':'hazir',e)}}
 else if(e.d==='hazir'){if(gectiMi(e,dt,e.T.hazir-.27))olay('parilti',e);if(e.st>e.T.hazir){gec(e,'saldir');olay('dsavur',e)}}
 else if(e.d==='saldir'){hx=e.yon*(e.tur==='sapla'?7.2:e.agir?3.4:4.2);if(e.st>e.T.vurus)gec(e,'dinlen')}
 else if(e.d==='dinlen'){if(e.st>e.T.dinlen&&e.tur==='ikili'&&ayak&&u<2.7){e.tur='iki';e.T=askT(e);gec(e,'hazir');e.vurdu=false;e.yon=m>0?1:-1;olay('hazir',e)}else if(e.st>e.T.dinlen){gec(e,'yer');e.bek=e.zirh>0?.75+Math.random()*.5:.35+Math.random()*.4}}
 else if(e.d==='yara'){if(e.st>.3&&!e.pes&&e.can<e.en*.4){e.pes=1;gec(e,'geri');e.geriS=2.4;olay('askkac',e)}else if(e.st>.32){gec(e,'yer');e.bek=Math.min(e.bek,.35)}}
 else if(e.d==='sersem'){if(e.st>e.sure){gec(e,'yer');e.bek=.5}}
 else if(e.d==='don'){coz(e,olay);e.vx=e.itme=0}
 if(e.d==='olu')hx=0;e.vx+=(hx-e.vx)*Math.min(1,dt*(e.d==='saldir'?26:9));
 if(e.d!=='olu'&&h.d!=='kacin'&&u<.95&&Math.abs(h.y-e.y)<.9)e.x-=(m>0?1:-1)*Math.min(.95-u,dt*5);   // iç içe girmesinler
 e.x=sik(e.x+(e.vx+e.itme)*dt,...e.alan);e.y=zemin(e.x,e.y)}
/* yerin altındaki yılana hiçbir şey değmez */
export const gomulu=e=>e.ad==='yilan'&&(e.d==='yer'||e.d==='hazir'||e.d==='dog'||e.d==='gom'&&e.st>.26||e.d==='kork'&&e.st>.26);
/* kalkanlı taş er (cins 1): x yönünden gelen vuruş kalkana çarpar. Sersemlemişken ve yerdeyken kalkan iner */
export const onKalkan=(e,x)=>e.cins===1&&!['sersem','yik','olu','dog'].includes(e.d)&&(x-e.x)*e.yon>=0;
export function kalkanDus(e,yon,olay){e.cins=0;e.oy=yon;olay('kalkandus',e)}
/* Aragon'un kılıcı askere değdi mi */
export function kilic(k,e,olay){if(e.d==='geri'&&e.st<.24||e.d==='dog'&&e.st<.45||gomulu(e))return;
 if(k.d==='dalis'){if(!k.indi||k.st>.09||e.d==='olu'||k.vurdu?.includes(e))return;(k.vurdu||=[]).push(e);const u=e.x-k.x;if(Math.abs(u)<2.2&&Math.abs(e.y-k.y)<1.5)yarala(k,e,3,u>=0?1:-1,true,olay);return}
 const v=VS[k.d];if(!v||k.vurdu?.includes(e)||k.st<v[1]||k.st>v[2]||e.d==='olu')return;
 const m=(e.x-k.x)*k.yon,cevre=k.d==='vur4'||k.d==='karsi2',sv=k.d==='vur4'&&AG.bitir===2;if(m<(sv?-3.1:cevre?-1.8:-.35)||m>(sv?3.7:cevre?2.2:k.d==='agr'?2.3:k.d==='vur3'?2.05:k.d==='atil'?1.6:1.9)||Math.abs(e.y-k.y)>1.5)return;(k.vurdu||=[]).push(e);
 if(e.ad==='asker'&&e.zirh<=0&&e.d==='yer'&&!GUCLU[k.d]&&!(k.kilis>0||k.kut>0||e.isa>0)&&e.parS<=0&&Math.random()<.2){gec(e,'blok');e.parS=3.6;k.itme=-k.yon*2.2;olay('askblok',e);return}
 const yn=m<0?-k.yon:k.yon;if(k.d==='agr'){agrVur(k,e,yn,olay);return}if(k.d==='drb'){drbVur(k,e,yn,olay);return}yarala(k,e,v[3]+(k.d==='vur4'&&AG.bitir?1:0),yn,!!GUCLU[k.d],olay);if(k.d==='vur4'&&AG.bitir)bitirEk(k,e,yn,olay)}
const u0=(k,e)=>Math.abs(k.x-e.x);
export function yarala(k,e,yara,yon,guclu,olay){e.oy=0;const kut=k.kut>0;
 if(onKalkan(e,k.x)){if(kut||k.kilis>0){k.kilis=0;kalkanDus(e,yon,olay);gec(e,'sersem');e.sure=1.2;e.izin=0;return}olay('kalkanvur',e);if(k.d==='dalis'){gec(e,'sersem');e.sure=.9;e.izin=0}else{k.itme=-k.yon*2.3;e.itme=yon*(guclu?3.4:.9)}return}
if(kut){yara*=1.7;if(e.zirh>0){zirhAc(e,k.x,olay);return}}if(e.zirh>0&&k.kilis>0){k.kilis=0;zirhAc(e,k.x,olay);return}const pb=e.zirh>0?0:patla(k,e,guclu,olay);
 if(e.zirh>0){olay('cinla',e);if(e.d==='don'){k.itme=-k.yon*1.6}else if(guclu||k.d==='karsi'){gec(e,'sersem');e.sure=.6;e.itme=yon*3}else{k.itme=-k.yon*2.6;e.itme=yon*.8;e.bek=Math.min(e.bek,.35)}return}
 if(k.sert>0){yara*=2;k.sert=0;guclu=true}const g=yara*(['sersem','don','yik','kork','kukre'].includes(e.d)?1.5:1)+pb;e.can-=g;e.itme=yon*(k.d==='vur4'||k.d==='karsi2'?6.5:k.d==='karsi'?1.2:k.d==='vur3'||guclu?3.6:1.8);
 if(e.can<=0){e.can=0;gec(e,'olu');olay('oldu',e);return}
 if(e.d==='don'){e.itme=0;olay(guclu?'agirisabet':'isabet',e);return}
 if(e.ad==='kurt'){e.ust++;olay(guclu?'agirisabet':'isabet',e);olay('kyara',e);if(e.d==='saldir'){gec(e,'sersem');e.sure=.9;e.itme=yon*4;olay('havada',e)}else if(guclu||k.d==='vur3'){gec(e,'yara');e.ust=0}else if(e.ust>=3&&e.d!=='sersem'){e.ust=0;gec(e,'kac')}else if(e.d!=='sersem')gec(e,'yara');return}
 if(e.ad==='yilan'){e.ust++;if(guclu||k.d==='vur3'||k.d==='karsi'){if(e.d!=='sersem'){gec(e,'sersem');e.sure=.7;e.acik=Math.max(e.acik,.9)}}else if(e.d!=='sersem'&&e.d!=='saldir')gec(e,'yara');e.itme=0;olay(guclu?'agirisabet':'isabet',e);return}
 if(e.ad==='er'||e.ad==='okcu'){gec(e,guclu||k.d==='vur3'||k.d==='karsi'?'yik':'yara');e.izin=0;if(e.d==='yik')e.itme*=1.5;olay(guclu?'agirisabet':'isabet',e);return}
 e.ust=(e.ust||0)+1;const s=e.d==='sersem'&&!guclu&&k.d!=='vur3'&&k.d!=='karsi';
 if(k.d==='karsi'){gec(e,'sersem');e.sure=.8}
 else if(e.ust>=5&&!guclu&&e.d!=='sersem'&&!e.kis&&!(k.krS>0)){k.krS=.5;e.ust=0;askSec(e,u0(k,e));gec(e,'hazir');e.vurdu=false;olay(e.agir?'agirhazir':'hazir',e)}
 else if(guclu||!(e.d==='hazir'&&e.agir)&&e.d!=='saldir'&&!s){gec(e,'yara');if(guclu)e.ust=3}
 olay(guclu?'agirisabet':'isabet',e)}
/* askerin vuruşu Aragon'a değdi mi */
/* yılan alttan fırlar: üstünde ya da dibinde duran yaralanır, sıçrayan ve kaçınan kurtulur, kalkan karşılar */
function firla(e,k,olay){if(e.d!=='saldir'||e.vurdu||e.st<.03)return;const m=k.x-e.x,y=Math.abs(m)>.05?Math.sign(m):-k.yon;if(Math.abs(m)>.86||k.y-e.y>1.25||k.y-e.y<-.6)return;
 if(k.koru>0||['dus','kalk','asir','tutun','tirman'].includes(k.d)){if(k.d==='kacin'){e.vurdu=true;olay('siyrildi',k)}return}e.vurdu=true;
 if(tamMi(k)){tamOdul(k,olay);gec(e,'sersem');e.sure=2;e.acik=2.6;return}
 if(k.d==='kalkan'||k.d==='yar'){if(k.st<.26){k.karsi=1.2;olay('karsila',k);gec(e,'sersem');e.sure=1.4;e.acik=2.2}else{olay('kalkan',k);k.itme=y*2.6;k.sars=k.st+.28}return}
 k.can--;k.itme=y*4;k.koru=.8;if(k.can<=0){k.can=0;gec(k,'dus');olay('dustu',k)}else{gec(k,'yara');olay('yara',k)}}
export function darbe(e,k,olay){if(e.ad==='kurt')return isir(e,k,olay);if(e.ad==='yilan')return firla(e,k,olay);if(e.d!=='saldir'||e.vurdu||e.st<e.T.vurus*.45)return;const m=(k.x-e.x)*e.yon;if(m<-.3||m>(e.tur==='firil'?2.05:e.ad==='er'?1.5:1.85)||k.y-e.y>1.1)return;
 if(k.koru>0||['dus','kalk'].includes(k.d)){if(k.d==='kacin'){e.vurdu=true;olay('siyrildi',k)}return}if(k.d==='asir')return;e.vurdu=true;if(k.d==='yar'&&k.yon===-e.yon)return;
 if(k.yon===-e.yon&&tamMi(k)){tamOdul(k,olay);gec(e,'sersem');e.sure=2.2;e.itme=e.yon*-3;return}
 if(k.d==='kalkan'&&!e.agir){if(k.yon===-e.yon&&k.st<.24){k.karsi=1.3;olay('karsila',k);gec(e,'sersem');e.sure=1.5;e.itme=e.yon*-2.2}else{k.yon=-e.yon;olay('kalkan',k);k.itme=e.yon*2.4;k.sars=k.st+.28;gec(e,'dinlen');e.st=.15}return}
 k.can-=e.agir?2:1;k.itme=e.yon*(e.agir?5:3.2);k.koru=.8;if(k.can<=0){k.can=0;gec(k,'dus');olay('dustu',k)}else{gec(k,'yara');olay('yara',k)}}
function isir(e,k,olay){if(e.d!=='saldir'||e.vurdu||e.st<.1)return;const m=(k.x-e.x)*e.yon;if(m<-.2||m>1.05||Math.abs(k.y-e.y)>1.35)return;
 if(k.koru>0||['dus','kalk','asir','tutun','tirman'].includes(k.d)){if(k.d==='kacin'){e.vurdu=true;olay('siyrildi',k)}return}e.vurdu=true;if(k.d==='yar'&&k.yon===-e.yon)return;
 if(k.yon===-e.yon&&tamMi(k)){tamOdul(k,olay);gec(e,'sersem');e.sure=2;e.itme=e.yon*-6;return}
 if(k.d==='kalkan'){if(k.yon===-e.yon&&k.st<.26){k.karsi=1.2;olay('karsila',k);gec(e,'sersem');e.sure=1.4;e.itme=e.yon*-5}else{k.yon=-e.yon;olay('kalkan',k);k.itme=e.yon*2.2;k.sars=k.st+.28;gec(e,'kac')}return}
 k.can--;k.itme=e.yon*3;k.koru=.8;if(k.can<=0){k.can=0;gec(k,'dus');olay('dustu',k)}else{gec(k,'yara');olay('yara',k)}}
/* Meri'nin dondurması: uyanık en yakın düşman olduğu yerde kalır, donukken yarası büyük olur */
export const DON_SURE=2.6,DON_SOGU=4,DON_ERIM=8.5,IYI_CAN=2,IYI_SOGU=3,IYI_ERIM=3.2,KALDIR_ERIM=2.1,KALDIR_SURE=1.1;
export const donHedef=(E,x,y)=>{let en=null,u=DON_ERIM;for(const e of E){if(['olu','bekle','ulu','don','dog'].includes(e.d)||gomulu(e)||e.ad==='bekci'||e.ad==='boga'||Math.abs(e.y-y)>3.2)continue;const m=Math.abs(e.x-x);if(m<u){u=m;en=e}}return en};
export function dondur(E,x,y,olay){const e=donHedef(E,x,y);if(!e)return false;gec(e,'don');e.sure=DON_SURE;e.vurdu=true;e.itme=e.vx=0;olay('dondu',e);zincirle(E,e,olay);return true}
function coz(e,olay){if(e.st>e.sure){gec(e,'sersem');e.sure=.45;olay('cozuldu',e)}}
export function zirhAc(e,x,olay){if(e.d==='olu'||e.d==='bekle'||e.d==='dog'||gomulu(e)||onKalkan(e,x)||Math.abs(e.x-x)>8)return false;if(e.zirh>0){e.zirh=0;if(e.d!=='don'){gec(e,'sersem');e.sure=2.1}olay('zirhac',e);return true}
 if(e.d!=='saldir'&&e.d!=='don'){gec(e,'sersem');e.sure=e.ad==='kurt'?1.7:e.cins===3?1.5:.9;return true}return false}
/* ---- Meri'nin savaşı ---- */
/* yara: hızlı ok, ışık oku; catlat: zırhı kaç hızlı ok kırar */
/* tek ışık çubuğu (0..1): ışık oku, iyileştirme, dondurma ve büyüler aynı ışıktan harcar. Hızlı ok bedava, vurdukça doldurur.
   taban: ışık bitince kendiliğinden yalnız buraya kadar dolar, bir ışık okuna yeter (dev düşmanda iki); bulmaca ve canavar kilitlenmesin */
export const BED={isikok:.16,don:.25,iyi:.35,kut:.55,kub:.6,yag:.7},BUYEN=.55,TABAN=.2,BASLA=.5;
export const isikDol=(v,dt,savas,dev)=>v<(dev?.34:TABAN)?Math.min(dev?.34:TABAN,v+dt*(savas?dev?.13:.09:.25)):!savas&&v<BASLA?Math.min(BASLA,v+dt*.05):v;
export const OK={yara:2,gyara:6,catlat:5,ger:.2,sogu:.28,hiz:24,erim:11.5},BUYU={yag:2.4,kub:5.5,kut:9},KUBR=2.7;
/* ışık oku zırhı açar, hızlı ok yalnız yaralar; hızlı ok düşmanı duraksatmaz ki kılıç da işe yarasın */
export function okVur(e,g,yon,olay,yara=g?OK.gyara:OK.yara){if(e.d==='olu'||e.d==='dog'&&e.st<.45||gomulu(e))return;if(onKalkan(e,e.x-yon)){e.oy=yon;e.kin=Math.min(.4,(e.kin||0)+.12);olay('kalkanok',e);return}e.oy=yon;e.kin=Math.min(.4,(e.kin||0)+(g?.2:.08));
 if(e.d==='bekle'||e.d==='ulu'){const b=e.d==='bekle';gec(e,'yer');e.bek=.6;if(b)olay(e.ad==='kurt'?'kgordu':'gordu',e)}
 if(e.zirh>0){if(!g){e.cat=(e.cat||0)+1;if(e.cat<OK.catlat){olay('oksek',e);return}}e.cat=0;zirhAc(e,e.x,olay);if(!g)return;yara*=.5}
 e.can-=yara*(e.d==='sersem'||e.d==='don'?1.5:1);if(e.can<=0){e.can=0;gec(e,'olu');olay('oldu',e);return}
 if(e.d!=='don'){if(e.ad==='kurt'&&e.d==='saldir'){gec(e,'sersem');e.sure=.9;e.itme=yon*3.5;olay('havada',e)}else if(g){if(!(e.d==='hazir'&&e.agir)&&e.d!=='saldir')gec(e,e.ad==='er'?'yik':'yara');e.itme=yon*(e.ad==='er'?5:2.6)}else e.itme=yon*.5}
 if(g)isaKoy(e,olay);olay('okisabet',e)}
/* ok yağmuru: alanın içindekilere küçük küçük iner, ilk damla zırhı söker */
export function yagmurVur(E,x,olay){for(const e of E)if(e.d!=='olu'&&e.d!=='bekle'&&Math.abs(e.x-x)<3.3){if(e.zirh>0)zirhAc(e,e.x,olay);else okVur(e,false,e.cins===1?e.yon:e.x<x?-1:1,olay,2)}}
/* kubbe: düşmanı dışarı iter */
export function kubbeIt(E,k,dt){for(const e of E){if(e.d==='olu'||e.d==='bekle'||e.ad==='yilan'&&!gomulu(e)||e.ad==='bekci'||e.ad==='boga')continue;const u=e.x-k.x,s=KUBR+.25-Math.abs(u);if(s>0&&Math.abs(e.y-k.y)<2){e.x+=(u<0?-1:1)*Math.min(s,dt*7);if(e.d==='saldir'){gec(e,'sersem');e.sure=.5}}}}
/* düşman kime dönsün: her yeni hamlede yeniden seçer */
export function hedefSec(e,a,m,E){const dus=k=>['dus','kalk'].includes(k.d);if(e.d==='yer'&&e.onc!=='yer'||e.hd===undefined){const da=Math.abs(a.x-e.x),dm=Math.abs(m.x-e.x);let p=.34+(e.kin||0)+(dm<da-1?.2:0);
  if(E.some(q=>q!==e&&q.hd==='m'&&!['olu','bekle'].includes(q.d)))p*=.35;if(dm>9||Math.abs(m.y-e.y)>2.4)p=0;else if(da>9)p=1;e.hd=Math.random()<p?'m':'a';e.kin=(e.kin||0)*.4}
 e.onc=e.d;if(e.hd==='m'&&dus(m)&&!dus(a))e.hd='a';else if(e.hd==='a'&&dus(a)&&!dus(m)&&Math.abs(m.x-e.x)<9)e.hd='m';return e.hd==='m'?m:a}
