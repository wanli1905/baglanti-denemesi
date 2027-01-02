import {Arka} from './arka.js';import {AG} from './agachal.js';import * as KA from './agackural.js';import * as AV from './agacvur.js';import {SifaHalka} from './agacciz.js';import {agacKur,agacAc,agacKapat,agacYazi,agacTaze,resim} from './agac.js';
import * as THREE from 'three';import {Canli} from './canli.js';let canli;
import {Baski,U} from './gravur.js';import {yukle,M,Sahne,Sacilma,Iz,Leke} from './sahne.js';
import {hazirla,Aragon,Asker,Meri,ayar} from './beden.js';import {Kurt} from './kurt.js';import {Bekci} from './bekci.js';import * as BK from './bekcikural.js';import {Bulmaca,isaret} from './bulmaca.js';import {Golge,Etki} from './etki.js';import * as D from './kural.js';import {Ag,varMi,kodTemiz} from './ag.js';import * as ES from './es.js';import {Oklar,Yay,Kubbe} from './yay.js';import * as CK from './canavarkural.js';import {Canavar} from './canavar.js';import {Gol} from './gol.js';import {Hale} from './isiksal.js';import * as SR from './suru.js';import {SuruCiz} from './suruciz.js';
import * as YK from './yolkural.js';import * as GK from './gecitkural.js';import * as BGK from './bogakural.js';import {Boga,BogaYer,KARSI} from './boga.js';import {Kar} from './kar.js';import {YolCiz} from './yol.js';import * as KT from './kat.js';import {KatCiz} from './katciz.js';import * as KY from './kayit.js';import {haritaKur,haritaAc} from './harita.js';
import {yel,sesAc,sesKis,muzikKis,sesDur,sesDurdu,cal,muzik,ruh,ortam,sahneMuzik,sesDurum,donguDik} from './ses.js';import {acilisKur,araOyna,araSure,araKapat,araHazir,filmOrter} from './acilis.js';
const $=i=>document.getElementById(i),sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,yum=u=>{u=sik(u);return u*u*(3-2*u)},ic=(a,b,t)=>a+(b-a)*t;
const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance'});R.outputColorSpace=THREE.LinearSRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;
const kam=new THREE.PerspectiveCamera(30,2,.5,190),B=new Baski(R);
let W=932,H=430,tavan=2;
function boyut(){W=innerWidth;H=innerHeight;const d=Math.min(devicePixelRatio||1,tavan);R.setPixelRatio(d);R.setSize(W,H,false);const w=Math.round(W*d),h=Math.round(H*d);B.boyut(w,h,Math.max(1,h/800));U.uPx.value=Math.max(2.5,h/215);kam.aspect=W/H;kam.updateProjectionMatrix();if(S)S.tm.uniforms.k.value=h/430}
addEventListener('resize',boyut);
/* ---- düğmeler ---- */
const TAMP={kalkan:.4,kacin:.3,isik:.6,mIs:.5,mYak:.6,mKac:.4,mDon:.5,mIyi:.5,mBu:.3,mB1:.5,mB2:.5,mB3:.5,yv1:.35,yv2:.35,ikili:.3,mIk:.3};
const bas={},bir={},DG=['zip','vur','kacin','kalkan','isik','mOk','mIs','mYak','mKac','mDon','mIyi','mBu','mB1','mB2','mB3','yv1','yv2','ikili','mIk'];
const AZH=matchMedia('(prefers-reduced-motion:reduce)'),izYay=b=>{const z=b.querySelector('.iz');if(z&&z.animate&&!AZH.matches)z.animate([{opacity:.95,transform:'scale(.78)'},{opacity:0,transform:'scale(1.4)'}],{duration:450,easing:'ease-out'})};
for(const id of DG){const b=$(id),ac=e=>{e.preventDefault();izYay(b);try{b.setPointerCapture(e.pointerId)}catch{}if(!bas[id])bir[id]=TAMP[id]||.15;bas[id]=true;b.classList.add('bas')},kap=()=>{bas[id]=false;b.classList.remove('bas')};
 b.addEventListener('pointerdown',ac);for(const o of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(o,kap);b.addEventListener('contextmenu',e=>e.preventDefault())}
/* yürüme çubuğu: yeri sabit; yukarı itince tırmanır ve duvara koşar */
const joy={x:0,y:0,id:null},JR=33,jA=$('joyalan'),jT=$('joy'),jU=jT.firstElementChild;
function joyBirak(){joy.id=null;joy.x=joy.y=0;jU.style.transform='';jT.classList.remove('bas')}
function joyCek(ev){const r=jT.getBoundingClientRect(),dx=ev.clientX-r.left-r.width/2,dy=ev.clientY-r.top-r.height/2,jr=JR*(r.width/104||1),k=Math.min(1,jr/(Math.hypot(dx,dy)||1));joy.x=dx*k/jr;joy.y=dy*k/jr;jU.style.transform=`translate(${(dx*k).toFixed(1)}px,${(dy*k).toFixed(1)}px)`}
jA.addEventListener('pointerdown',ev=>{ev.preventDefault();joy.id=ev.pointerId;try{jA.setPointerCapture(ev.pointerId)}catch{}jT.classList.add('bas');joyCek(ev)});
jA.addEventListener('pointermove',ev=>{if(ev.pointerId===joy.id)joyCek(ev)});
for(const q of['pointerup','pointercancel','lostpointercapture'])jA.addEventListener(q,ev=>{if(ev.pointerId===joy.id)joyBirak()});
jA.addEventListener('contextmenu',ev=>ev.preventDefault());
const TUS={ArrowLeft:'sol',a:'sol',ArrowRight:'sag',d:'sag',ArrowUp:'zip',w:'zip',' ':'zip',j:'vur',x:'vur',k:'kacin',Shift:'kacin',l:'kalkan',c:'kalkan',e:'isik',i:'isik',q:'don',f:'yak',ArrowDown:'asa',s:'asa',u:'yv1',y:'yv2',m:'ikili'},TUSM={ikili:'mIk',vur:'mOk',kacin:'mKac',kalkan:'mIyi',isik:'mBu',don:'mDon',yak:'mYak'},tusAd=e=>{const a=TUS[e.key]||TUS[e.key.toLowerCase()];return M2()&&TUSM[a]||(a==='yak'?'isik':a)};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const a=tusAd(e);if(o.oyunda&&P.acik&&e.key>='1'&&e.key<='6')isaretBas(+e.key-1);if(a&&o.oyunda){e.preventDefault();if(!bas[a])bir[a]=TAMP[a]||.15;bas[a]=true}});addEventListener('keyup',e=>{const a=tusAd(e);if(a)bas[a]=false});
/* parmak kalktığı halde bırakma olayı gelmezse çubuğu yine de sıfırla */
for(const q of['pointerup','pointercancel'])addEventListener(q,ev=>{if(ev.pointerId===joy.id)joyBirak()},true);
for(const q of['touchend','touchcancel'])addEventListener(q,ev=>{if(joy.id!==null&&![...ev.touches].some(t=>jA.contains(t.target)))joyBirak()},{capture:true,passive:true});
addEventListener('visibilitychange',joyBirak);addEventListener('orientationchange',joyBirak);
addEventListener('blur',()=>{for(const k in bas)bas[k]=false;document.querySelectorAll('.tus').forEach(b=>b.classList.remove('bas'));joyBirak()});
/* ---- durum ---- */
const o=window.o={oyunda:false,dur:false,t:0,yavas:0,sine:0,yanik:0,kapi:-1,bitti:false,oda:false,rol:null,kop:false};
/* rol: null tek kişilik, 'aragon' oyunu yürüten telefon, 'meri' ona bağlanan telefon */
const M2=()=>o.rol==='meri';
/* dev düşmanların ortak yüzü: taş bekçi ile göl canavarı aynı yerden sorulur */
const BB={bekci:{acik:BK.acik,isik:BK.bekciIsik,don:BK.bekciDon,darbe:BK.bekciDarbe,tehlike:BK.tehlikeBak,ok:BK.bekciOk,yum:q=>q.d==='diz'||q.d==='sapli'&&q.isikli,gerek:q=>q.d==='sapli'&&!q.isikli,donMu:q=>!['olu','bekle','uyan','diz','kalk'].includes(q.d),yok:q=>q.d==='bekle'},
 canavar:{acik:CK.acik,isik:CK.canavarIsik,don:CK.canavarDon,darbe:CK.canavarDarbe,tehlike:CK.tehlikeBak,ok:CK.canavarOk,yum:CK.yum1,gerek:CK.isikGerek,donMu:q=>!['bekle','uyan','yat','kalk','kap','buz','sonvur','olu'].includes(q.d),yok:CK.yokHedef},
 boga:{acik:BGK.acik,isik:BGK.bogaIsik,don:BGK.bogaDon,darbe:BGK.bogaDarbe,tehlike:BGK.tehlikeBak,ok:BGK.bogaOk,yum:q=>q.d==='diz'||q.d==='sapli'&&q.isikli,gerek:q=>q.d==='sapli'&&!q.isikli,donMu:q=>!['olu','bekle','uyan','diz','kalk'].includes(q.d),yok:q=>q.d==='bekle'},
 yok:{acik:()=>null,isik(){},don(){},darbe(){},ok(){},yum:()=>false,gerek:()=>false,donMu:()=>false,yok:()=>true}},BS=q=>BB[(q||e).ad]||BB.yok,dev=q=>q.ad==='bekci'||q.ad==='canavar'||q.ad==='boga',AL=()=>o.oda===4?D.BOGA:o.oda===2?D.GOL:o.oda===3?D.BULUS:D.ODA;
let arkaC,can,gol2,SU=SR.yeni(),suC,YL=YK.yeni(0),yolC,KS=KT.yeni(0),katC;const BAS0=window.BAS0??-44;const SUT=q=>q.ad==='er'||q.ad==='okcu'||q.ad==='yilan'?ES.TIP.su:ES.TIP.du,tasMi=q=>q.ad==='er'||q.ad==='yilan',gizli=q=>SR.gizli(q,o.yanik);
let boga,bogaYer,kar,BSN={};const KUE=i=>i<2?E[i+1]:E[14+i];let E=[],Ku=[],bul,bek,S,A,Me,As,leke,gol,etk,sac,iz1,iz2,K,e,kd={x:0,y:0,uz:10.4,sars:0,kan:0,parla:0,yak:0,hz:0},YZ={},yaziZ,sonGec=0;
const yazi=(m,sn)=>{if(!M2())yaz(m,sn)};
function yaz(m,sn=3){if(m&&(AR.f||EZ.n>=0)){AR.y=m;return}clearTimeout(yaziZ);const q=$('yazi');if(m){q.textContent=m;q.classList.add('ac');yaziZ=setTimeout(()=>q.classList.remove('ac'),sn*1000)}else q.classList.remove('ac')}
const birKez=(a,m,sn)=>{if(!YZ[a]){YZ[a]=1;yazi(m,sn);return true}},birKezM=(a,m,sn)=>{if(!YZ['m'+a]){YZ['m'+a]=1;yaz(m,sn);return true}};
/* bakılan düşman: uyanık olanların en yakını */
const uyanik=q=>q.d!=='olu'&&q.d!=='bekle'&&!(q.d==='dog'&&q.st<.5)&&!D.gomulu(q);
function hedefSec(){const a=K.a;let en=null,u=1e9;for(const q of E){if(!uyanik(q))continue;const m=Math.abs(q.x-a.x)+(q===e?-.5:0)+(Math.sign(q.x-a.x)===a.yon?0:.6)+(gizli(q)?.8:0);if(m<u){u=m;en=q}}if(en)e=en;else if(e.d==='olu'){const q=E.find(q=>q.d==='bekle'&&Math.abs(q.x-a.x)<14);if(q)e=q}}
let titAc=true;const titreT=n=>{try{titAc&&navigator.vibrate&&navigator.vibrate(n)}catch{}},titre=n=>{if(!M2())titreT(n)};
function kur(){o.oda=0;o.yol=0;YL=YK.yeni(0);S.isikAyar(0);gol2.ac(0);delete document.body.dataset.bulus;can.dis.visible=false;D.iskeleKir(0);bek.sifirla();bek.dis.visible=false;bogaAc(false);KS=KT.yeni(0);K={a:D.kisi('aragon',BAS0),m:D.kisi('meri',BAS0-1.7)};if(o.rol)K.a.bekler=6;Object.assign(K.m,{sg:{don:0,iyi:0},kal:0,ger:0,gt:0,gk:0,atT:9,nis:0,okS:0,yap:0});K.a.kut=0;K.a.celik=0;K.a.can=3;D.gec(K.a,'uyan');o.uyT=0;o.kub=o.yag=null;o.guc=K.m.isi=D.BASLA;secim(false);okl.length=0;agacSil();mKal=0;tm.sil();tg.sil();kuy.length=0;D.D.tas=0;D.D.coz=false;bul.kur();panel(false);{const w=D.dusman(90.4);w.alan=[87.4,95.8];E=[D.dusman(13.2),D.kurt(56.5,0),D.kurt(60.2,1),w];if(o.rol)zorla();E.push(...SR.yuvalar())}SU=SR.yeni();suC.sil();e=E[0];for(const q of Ku){q.sifirla();q.kar(0)}o.yanik=0;o.kapi=-1;o.bitti=false;D.D.levha.fill(0);YZ={};S.yazi.value=0;S.yarik.material.uniforms.a.value=0;for(const n in As.et)As.et[n].material.opacity=1;As.dis.visible=true;As.sil=0;leke.sil();sac.p.length=0;gol.sil();etk.sil();o.sine=0;kd.yak=0;yazi('')}
/* taş boğanın odasını açar, kapatır */
function bogaAc(v){BSN={};document.body.classList.remove('sahnede');boga.sifirla();v?boga.goster():boga.gizle();bogaYer.goster(v);if(!v)S.tipi(0)}
/* boğa yıkılınca: Aragon kapanan geçidi açar, karşı yakadaki gerçek Meri'nin yolu da açılır. Saat e.st: iki telefonda da aynı akar */
const BSD={yer:1174.9,vur:3.4,ac:4.1,kar:6.7,sur:7.3,gel:8.9,son:17.2};
function bogaSon(dt){const a=K.a,t0=e.st;if(t0<BSD.vur||a.x>BSD.yer-.3&&a.d!=='hava'||(BSN.b=(BSN.b||0)+dt)>9)e.st+=dt;if(t0<BSD.vur&&e.st>=BSD.vur){a.vx=0;a.yon=1;D.gec(a,'agr')}
 if(t0<BSD.ac&&e.st>=BSD.ac)olay('gyol',{x:1179.6,y:0,no:0});if(t0<BSD.kar&&e.st>=BSD.kar)olay('gyol',{x:KARSI.x+3,y:KARSI.y,no:1});if(t0<BSD.gel+.6&&e.st>=BSD.gel+.6)olay('bgordu',{x:KARSI.x,y:KARSI.y})
 if(e.st>BSD.son&&!o.bitti){if(!e.film){e.film=1;araAc(8)}if(o.ara)return;o.bitti=true;KY.bitti();$('sonuc').hidden=false;$('tuslar').hidden=$('hud').hidden=true}}
function bogaCiz(dt,t){const sh=o.oda===4&&e.d==='olu'&&e.st>BSD.vur-1.2&&!o.bitti;if(sh!==!!BSN.sh){BSN.sh=sh;document.body.classList.toggle('sahnede',sh)}if(o.oda!==4)return;boga.guncelle(e,dt,t,K.a);bek.kayalar(e,t);if(e.d!=='olu')return;
 bogaYer.ac(sik((e.st-BSD.ac)/1.9),sik((e.st-BSD.kar)/1.9));}
/* son sahnede Meri'nin bedeni: önce sureti söner, sonra karşı yakada kendisi görünür */
const bogaMeri=()=>{if(o.oda!==4||e.d!=='olu'||e.st<BSD.gel)return K.m;const u=e.st-BSD.gel,x=KARSI.x+Math.max(0,2.5-u*1.15),yr=u<2.25;return BSN.m=Object.assign(BSN.m||{ad:'meri',can:6,kenar:0,tepe:0,atT:9,ger:0,nis:0,yap:0},{x,y:KARSI.y+.02,vx:yr?-1.15:0,vy:0,yon:-1,d:yr?'yer':'isik',st:u-2.25,bak:[K.a.x,1.5]})};
/* Meri ile güçlenme: hiç düşmez */
function celikArt(v){if(M2())return;const a=K.a,c=a.celik,n=Math.min(1,c+v);a.celik=n;for(const s of[D.YARALI,D.GUCLU2,1])if(c<s&&n>=s){olay('celik',{...a,ad:'aragon',faz:s===1?3:s===D.GUCLU2?2:1});break}}
/* tek kişilikte Meri yayını kendi çeker: küçük yara verir, zırh sökmez */
function meriOkSolo(dt){const m=K.m;m.atT=Math.min(9,(m.atT??9)+dt);m.nis*=m.atT>.5?Math.exp(-6*dt):1;okAdim(dt);if(o.oda===3||o.kapi>=0)return;m.okB=(m.okB??2.4)-dt;const i=E.indexOf(e);if(m.okB>0||m.d!=='yer'||m.yuz||i<0||!uyanik(e)||gizli(e)||D.onKalkan(e,m.x)||e.d==='don'||o.oda===2&&CK.yokHedef(e)||m.isikVer||m.iyVer)return;
 const tx=govX(e),ty=e.y+govde(e),u=tx-m.x;if(Math.abs(u)<1.5||Math.abs(u)>9||Math.abs(e.y-m.y)>2.4)return;m.okB=2.0+Math.random()*1.1;m.yon=u>0?1:-1;m.vx=0;m.atT=0;m.nis=Math.max(-.5,Math.min(.85,Math.atan2(ty-m.y-1.36,Math.max(.5,Math.abs(u)-.5))));
 const c=Math.cos(m.nis),ac=m.yon>0?m.nis:Math.PI-m.nis;okl.push({x:m.x+m.yon*c*.75,y:m.y+1.36+Math.sin(m.nis)*.75,vx:Math.cos(ac)*D.OK.hiz,vy:Math.sin(ac)*D.OK.hiz,i,g:0,t:0,uz:0});cal('okat');ucOk(i,m.x+m.yon*c*.75,m.y+1.36+Math.sin(m.nis)*.75,ac)}
/* herkesin baktığı yer */
function bakAyar(){const a=K.a,m=K.m,uy=e.d!=='olu'&&e.d!=='bekle'&&Math.abs(govX(e)-a.x)<13,h=uy?[govX(e),o.oda===2?e.hy+.2:o.oda===1?e.y+2.9:o.oda===4?e.y+1.7:e.y+(e.ad==='kurt'?.7:1.5)]:null;a.bak=h||(o.oda===3?[m.x,1.5]:null);m.bak=h&&Math.abs(m.x-a.x)<5&&(o.t%7)<4.6?h:[a.x,a.y+(a.d==='dus'?.4:1.5)];for(const q of E)if(q.d!=='olu'&&(q.ad==='asker'||SR.TUR[q.ad])){const b=q.hd==='m'?m:a;q.bak=[b.x,b.y+(b.d==='dus'?.3:1.5)]}}
/* dev düşmanda düştükçe tabletin ışığı sarar: iki düşüşte bir darbe hafifler */
function dusSay(){if(!o.oda||o.oda===3)return;o.dusme=(o.dusme||0)+1;const b=M2()?K.m:K.a,v=Math.min(2,o.dusme>>1);if(v>(b.direnc||0)){b.direnc=v;setTimeout(()=>yazi('Tabletin ışığı seni sarıyor: darbeler hafifledi.',3),2400)}}
const CART={iyilesti:.16,patlama:.06,buzkir:.06,tamzaman:.045,kutsa:.09};
function olay(ad,k){if(o.rol==='aragon')olayYolla(ad,k);olayIc(ad,k);if(o.yol&&k===K.a&&(ad==='savur'||ad==='savurb'))YK.vurus(YL,k,olay);if(ad==='iyilesti'&&AG.sifa)olay('sifah',{x:k.x,y:k.y,ad:'isik'});if(CART[ad]&&K.a)celikArt(ad==='iyilesti'&&K.a.celik<D.YARALI?.36:CART[ad])}
const CYAZ=['','Meri’nin ışığı yarana değdi. Doğruldun.','Onunla güçleniyorsun. Havada kaçınabilirsin!','Çelikleştin. Artık seni kimse durduramaz.'],CYAZM=['','Işığın yarasına değdi. Aragon doğruldu.','Aragon seninle güçleniyor!','Aragon çelikleşti. Bu senin ışığın.'];
function olayIc(ad,k){cal(ad);if(YOLAY[ad])YOLAY[ad](k);if(ad==='isaret'&&!M2())cal('isikisabet');
 if(ad==='uyandi'){if(M2())yaz('Aragon yaralı. Yaklaş, İyileştir’e bas.',4.4);else yazi(o.rol?'Yaralısın. Meri’nin ışığı seni toparlar.':'Yaralısın. Ama yalnız değilsin.',3.4)}
 if(ad==='celik'){const n=k.faz;cal(n>1?'gucdol':'toplan');A.gucG=n>1?1:0;for(let i=0;i<n;i++)etk.at('halka',k.x,k.y+.05+i*.5,.1,1.6+n*.7,.6+i*.12,{b:n===3?1:0});sac.at('isik',k.x,k.y+1.1,.2,0,24+n*22);kd.parla=Math.max(kd.parla,.10+.10*n);titreT([20,40,30*n]);if(M2())yaz(CYAZM[n],3.2);else yazi(CYAZ[n],3.2)}
 if(ad==='csahte')birKez('sh','Sahte hamle! Gözü parlamadan kaçma.',2.6);
 if(ad==='hkac'){sac.at('isik',k.x-k.yon*.3,k.y+1,.1,-k.yon,14);cal('kacin')}
 if(ad==='askblok'){cal('cinla');etk.at('kalkan',k.x+k.yon*.55,k.y+1.3,.55,1.1,.22,{b:1});sac.at('kivil',k.x+k.yon*.55,k.y+1.3,.3,k.yon,14);kd.sars=Math.max(kd.sars,2.5);birKez('ab','Asker vuruşunu karşıladı. Üst üste vur ya da çevresinden dolan.',3)}
 if((ad==='yara'||ad==='dustu')&&k.ad!=='meri')Me.irk=.55;if(o.oda===2||o.oda===3||ad==='bbak'||ad==='bsu')olayGol(ad,k);const yil=(x,y,b,g=1)=>etk.at('yildiz',x,y,.55,g,.2,{b});
 if(ad==='savurb'){const a=K.a;if(a.d==='vur4'||a.d==='karsi2')etk.at('hilal',a.x,a.y+1.12,.1,a.d==='vur4'&&AG.bitir===2?3.3:2.15,.46,{b:a.d==='karsi2'?1:0,yon:-a.yon,egim:.32,s:a.yon>0?2.6:.5});if(a.d==='atil'){sac.at('toz',a.x,a.y+.1,.1,-a.yon,12);kd.hz=.8}}
 if(ad==='asir'){sac.at('toz',k.x,k.y+.05,.1,-k.yon,12);kd.yak=Math.max(kd.yak,.5)}
 if(ad==='ustunde'&&e.d!=='olu'){if(e.ad!=='kurt'||e.d!=='saldir'){D.gec(e,'sersem');e.sure=.95}o.sine=.16}
 if(ad==='asti'){sac.at('toz',k.x,k.y+.05,.1,k.yon,10);cal('in');birKez('as','Arkasındasın. Vur!',1.8)}
 if(ad==='carp'){etk.at('halka',k.x,k.y+.05,.1,2.7,.55,{b:0});sac.at('toz',k.x,k.y+.08,.1,1,16);sac.at('toz',k.x,k.y+.08,.1,-1,16);kd.sars=10;kd.yak=Math.max(kd.yak,.6);titre([50,20,30])}
 suruOlay(ad,k);if(ad==='karsi'){o.sine=SR.canli(SU)?.2:.5;kd.yak=1;kd.hz=1}
 if(ad==='agirisabet'){const y=Math.sign(k.itme)||1;const bo=k.ad==='kurt'?.62:1.25;etk.at('nur',k.x-y*.15,k.y+bo,.4,2.5,.34);yil(k.x-y*.15,k.y+bo,1,1.05);sac.at(tasMi(k)?'zirh':'kan',k.x,k.y+bo,.15,y,tasMi(k)?22:64);if(k.ad!=='kurt')sac.at('kivil',k.x,k.y+bo,.3,y,14);if(!tasMi(k))leke.at(k.x+y*.8,k.y,5);const son=K.a.d==='karsi2';o.yavas=son?.12:SR.TUR[k.ad]?.045:.08;if(son)o.sine=SR.canli(SU)?.18:.45;kd.sars=son?11:7;kd.yak=Math.max(kd.yak,son?1:.45);kd.hz=Math.max(kd.hz,son?1:.6);titre([30,20,40])}
 if(ad==='oldu'){suC.tane(k,SR.TANE[k.ad]||0);if(k.ad==='bas'&&!M2())SR.basDustu(SU,E,olay);if(k.alfa&&!M2())SR.alfaDustu(E,olay)}
 if(ad==='oldu'&&(k.ad==='er'||k.ad==='okcu'||k.ad==='yilan')){yil(k.x,k.y+1,1,1.0);kd.yak=Math.max(kd.yak,.16)}else if(ad==='oldu'){yil(k.x,k.y+(k.ad==='kurt'?.6:1.25),1,1.35);const son=!E.some(q=>uyanik(q)||q.d!=='olu'&&D.gomulu(q));o.sine=son?.95:.4;kd.yak=son?1.25:.6;kd.hz=1;if(k.ad==='kurt'){cal('kyara');if(!o.yol&&!E.some(q=>q.d!=='olu'))setTimeout(()=>birKez('dv','Uçuruma koşarken çubuğu yukarı it, duvarda koş.',3.6),1600)}}
 if(ad==='buyan'){kd.sars=5;titre([80,60,160]);birKez('b0',o.oda===4?'Karın altından taş bir boğa doğruldu.':'Taş bekçi uyandı.',2.6)}
 if(ad==='bhazir'){titre(16);if(o.oda===4)birKez('g'+k.d,{hazir:'Eşiniyor: koşacak! Son anda içinden geç, boynuzu kayaya saplansın.',shazir:'Boynuzunu savuracak: kaçın!',thazir:'Ayağını vuracak: dalganın üstünden zıpla.'}[k.d],3.4);else birKez('b'+k.tur,{yumruk:'Yumruk iniyor: kaçın, sonra dalganın üstünden zıpla.',supur:'Kolunu savuracak: üstünden zıpla.',kaya:'Tavandan kaya düşüyor. Kızıl halkalardan uzak dur.'}[k.tur],3.2)}
 if(ad==='bvur'){kd.sars=13;titre([70,20,40]);etk.at('halka',k.hx,.06,.1,3.4,.6);sac.at('zirh',k.hx,.2,.3,1,14);sac.at('zirh',k.hx,.2,.3,-1,14);for(const q of[1,-1])sac.at('toz',k.hx,.1,.2,q,16);setTimeout(()=>{if(dev(e)&&e.d==='sapli'&&!e.isikli)birKez('b1',e.ad==='boga'?(o.rol?'Boynuzu kayaya saplandı! Işık iste.':'Boynuzu kayaya saplandı! Işık’a bas.'):'Yumruğu saplandı! Işık iste.',2.6)},350)}
 if(ad==='bdalga'){kd.sars=7;etk.at('halka',k.hx,.06,.1,2.6,.5)}
 if(ad==='bsupur')kd.sars=4;
 if(ad==='btepin'){kd.sars=12;titre([60,30,60]);for(const q of[1,-1])sac.at('toz',k.x+k.yon*1.6,.1,.2,q,18);etk.at('halka',k.x+k.yon*1.6,.06,0,3,.6)}
 if(ad==='kayadus'){kd.sars=Math.max(kd.sars,5);sac.at('zirh',k.x,.2,.2,1,9);sac.at('zirh',k.x,.2,.2,-1,9);sac.at('toz',k.x,.1,.2,1,8)}
 if(ad==='btas'){sac.at('kivil',k.x,K.a.y+1.25,.3,-K.a.yon,18);kd.sars=2.6;o.yavas=.04;birKez('b2',o.oda===4?'Taş kılıç tutmuyor. Boynuzu saplanınca ışık iste.':'Taş kılıç tutmuyor. Yumruk yere saplanınca ışık iste.',3.4)}
 if(ad==='bisik'){sac.at('isik',k.hx,1.2,.4,0,40);kd.parla=Math.max(kd.parla,.35);o.yavas=.1;titre([20,30,50]);yazi(o.oda===4?'Taş yumuşadı. Boynuza vur!':'Yazı yandı, taş yumuşadı. Kola vur!',2.2);$('isik').classList.remove('cagir')}
 if(ad==='bkol'){etk.at('nur',k.x,K.a.y+1.1,.5,2,.28);yil(k.x,K.a.y+1.1,0,1);sac.at('zirh',k.x,K.a.y+1.1,.3,-K.a.yon,18);kd.sars=5;o.yavas=.06;titre(22)}
 if(ad==='bdiz'){kd.sars=12;o.sine=.8;kd.yak=.7;kd.hz=1;titre([60,40,120]);for(const q of[1,-1])sac.at('toz',k.x,.1,.3,q,20);yazi(o.oda===4?'Diz çöktü! Ensesindeki mühre vur!':'Diz çöktü! Göğsündeki mühre vur!',2.4)}
 if(ad==='byara'){etk.at('nur',k.x,K.a.y+1.35,.5,2.5,.32);yil(k.x,K.a.y+1.35,1,1.1);sac.at('zirh',k.x,K.a.y+1.35,.3,-K.a.yon,12);sac.at('isik',k.x,K.a.y+1.35,.4,0,8);kd.sars=5;o.yavas=.06;kd.yak=Math.max(kd.yak,.3);titre(20)}
 if(ad==='bkalk'&&k.faz&&hs.kf!==k.faz){hs.kf=k.faz;const b=M2()?K.m:K.a;if(!['dus','kalk'].includes(b.d)&&b.can<D.CAN){b.can=Math.min(D.CAN,b.can+2);sac.at('isik',b.x,b.y+1.1,.1,0,26);etk.at('halka',b.x,b.y+.05,.1,1.5,.5)}}
 if(ad==='dustu'&&!M2())dusSay();if(ad==='askkac')sac.at('toz',k.x,k.y+.06,.1,k.yon,9);
 if(ad==='bkalk'){kd.sars=9;for(const q of[1,-1])sac.at('toz',k.x+q,.1,.3,q,20);etk.at('halka',k.x,.06,-.4,4.2,.7);if(k.faz&&k.st<.1&&hs.fz!==k.faz){hs.fz=k.faz;yazi(k.faz===1?(o.oda===4?'Mühür çatladı. Boğa hızlanıyor, dönüp yeniden koşabilir.':'Mühür çatladı. Bekçi hızlanıyor.'):'Son mühür. Dayan!',2.4)}}
 if(ad==='byikil'){o.sine=1.6;kd.yak=1.1;kd.hz=1;kd.sars=14;kd.parla=.5;titre([120,60,240]);sac.at('isik',k.x+k.yon,2,.5,0,60);yazi('');setTimeout(()=>yazi(o.oda===4?'':'Taş bekçi yıkıldı.',4),2200)}
 if(ad==='cek'){kd.sars=2;titre(20);birKez('ck','Bırakma! Meri taşın altından geçiyor.',2.6)}
 if(ad==='tasindi'){kd.sars=8;titre(60);for(const q of[-1,1])sac.at('toz',k.x+q*.7,k.y+.08,.5,q,14)}
 if(ad==='taskalkti')kd.sars=2;
 if(ad==='yoruldu')yazi('Aragon’un gücü bitti. Soluklansın, yeniden tut.',2.6);
 if(ad==='kgordu'){kd.sars=2;titre(60);birKez('kg','Kurtlar atılmadan önce çömelir.',3.2)}
 if(ad==='khazir')birKez('kh','Atılınca kaçın ya da havada vur!',2.6);
 if(ad==='katil')sac.at('toz',k.x,k.y+.08,.1,-k.yon,9);if(ad==='kin')sac.at('toz',k.x,k.y+.08,.1,k.yon,7);
 if(ad==='havada'){o.sine=.3;kd.yak=Math.max(kd.yak,.6);birKez('hv','Havada yakaladın!',1.6)}
 if(ad==='tutun'){sac.at('toz',k.kenar,k.tepe,.1,-k.yon,6);if(k.ad==='aragon')titre(14)}
 if(ad==='duvar'){kd.hz=.5;sac.at('toz',k.x,k.y,-1.1,-k.yon,10)}
 if(ad==='duvarzip')sac.at('toz',k.x,k.y,-1.1,-k.yon,10);
 if(ad==='isabet'){const y=k.y+(k.ad==='kurt'?.62:1.3);yil(k.x-K.a.yon*.1,y,0,1.15);sac.at('kivil',k.x,y,.3,K.a.yon,9)}
 if(ad==='karsila'){yil(k.x+k.yon*.55,k.y+1.3,0,1.2);etk.at('halka',k.x+k.yon*.4,k.y+.05,.1,1.7,.4);o.sine=.35;kd.yak=.7;birKez('krs','Şimdi vur: karşı saldırı!',1.8)}
 if(ad==='hazir'&&e.zirh<=0&&YZ.hz)birKez('atl','Zıpla: askerin üstünden aşarsın.',3);
 if(ad==='yara'){sac.at('kan',k.x,k.y+1.2,.2,Math.sign(k.itme)||1,40);etk.at('yildiz',k.x,k.y+1.2,.55,1.25,.22,{b:1});leke.at(k.x+(Math.sign(k.itme)||1)*.35,k.y,3);kd.sars=7;kd.kan=1;titre(45);if(e.agir)birKez('ag','Kızıl kılıç kalkanı deler. Kaçın ya da tam parlayınca kalkana bas.',3.2)}
 if(ad==='dustu'){kd.sars=9;kd.kan=1.2;titre([70,50,120]);cal('kalp');yazi(o.rol?'Düştün. Meri seni kaldırabilir.':'Meri seni kaldırıyor…',2.6)}
 if(ad==='dondu'){cal('don');const y=k.ad==='kurt'?.6:1.2;sac.at('isik',k.x,k.y+y,.3,0,34);etk.at('halka',k.x,k.y+.05,.1,1.8,.5);kd.parla=Math.max(kd.parla,.2);birKez('dn','Meri dondurdu. Vur, yarası büyük olur!',2.4)}
 if(ad==='cozuldu'){cal('cozul');sac.at('zirh',k.x,k.y+(k.ad==='kurt'?.6:1.2),.2,1,7);sac.at('toz',k.x,k.y+.3,.2,-1,6)}
 if(ad==='bdondu'){cal('don');sac.at('isik',k.x+k.yon*1.2,2.4,.5,0,46);kd.parla=Math.max(kd.parla,.2);birKez('bdn',o.oda===4?'Meri boğayı yavaşlattı.':'Meri bekçiyi oyaladı.',2.2)}
 if(ad==='iyilesti'){cal('toplan');sac.at('isik',k.x,k.y+1,.2,0,34);kd.parla=Math.max(kd.parla,.16);titre(24);yazi('Meri yaranı sardı.',1.8)}
 if(ad==='parilti'){let x=k.x+(k.yon||1)*.35,y=k.y+2;if(k.ad==='asker'&&As.dis.visible){As.uc(p3);x=p3.x;y=p3.y}else if(k.ad==='kurt'){x=k.x+k.yon*.7;y=k.y+.75}else if(k.ad==='canavar'){x=k.hx;y=k.hy+.2}else if(k.ad==='bekci'){x=k.x+k.yon*1.1;y=k.y+3.3}else if(k.ad==='boga'){x=k.hx;y=k.y+1.5}else if(k.ad==='dalga')y=k.y;
  etk.at('yildiz',x,y,.6,dev(k)?.8:.46,.26,{b:k.agir?1:0});sac.at('isik',x,y,.5,0,3)}
 if(ad==='isaret'){sac.at('isik',govX(k),k.ad==='canavar'?k.hy:k.y+1.1,.2,0,16);birKez('iz',o.rol?'Meri’nin ışığı düşmanda. Sönmeden kılıçla vur!':'Işık düşmanda kaldı. Sönmeden kılıçla vur!',3)}
 if(ad==='patlama'||ad==='buzkir'){const bz=ad==='buzkir',x=govX(k),y=k.ad==='canavar'?k.hy+.2:k.y+(k.ad==='kurt'?.65:1.25),b=dev(k);yil(x,y,0,b?2.5:2.1);yil(x,y,1,1.3);etk.at('halka',x,k.ad==='canavar'?.06:k.y+.05,.1,3.2,.6,{b:1});sac.at('isik',x,y,.3,0,56);sac.at(bz?'zirh':'kivil',x,y,.35,1,bz?26:20);sac.at(bz?'zirh':'kivil',x,y,.35,-1,bz?26:20);
  kd.parla=Math.max(kd.parla,.34);kd.sars=12;kd.hz=1;kd.yak=Math.max(kd.yak,.8);o.yavas=.09;o.sine=.5;titre([30,20,70]);birKez(bz?'bzk':'ptl',bz?'Buzu kılıç kırdı!':'Işık ve kılıç birleşti!',2.2)}
 if(ad==='tamzaman'){yil(k.x+k.yon*.6,k.y+1.35,0,1.9);etk.at('kalkan',k.x+k.yon*.5,k.y+1.25,.5,2.3,.32,{b:0});etk.at('halka',k.x+k.yon*.3,k.y+.05,.1,2.9,.55,{b:0});sac.at('isik',k.x+k.yon*.5,k.y+1.3,.3,k.yon,34);kd.parla=Math.max(kd.parla,.32);kd.sars=6;o.yavas=.12;o.sine=.55;kd.yak=1;titre([15,25,70]);if(!birKez('tz','Tam zamanında! Kılıcın ışık doldu, vur!',2.6))yazi('Tam zamanında!',1.1)}
 if(!o.rol&&SG[ad]&&!(ad==='oldu'&&SR.TUR[k.ad]))gucEkle(SG[ad]);
 olayMeri(ad,k);
 if(ad==='kalkti'){sac.at('isik',k.x,k.y+1,0,1,26)}
 if((ad==='isabet'||ad==='oldu')&&tasMi(k)){const yo=k.oy||K.a.yon,w=ad==='oldu';etk.at('nur',k.x-yo*.15,k.y+.95,.4,w?2.1:1.4,w?.32:.22);sac.at('zirh',k.x,k.y+.9,.2,yo,w?20:7);sac.at('toz',k.x,k.y+.7,.15,yo,w?12:4);if(w)sac.at('isik',k.x,k.y+.9,.3,0,6);o.yavas=w?.05:.04;kd.sars=Math.max(kd.sars,w?4.5:2.4);titre(w?22:10)}
 else if(ad==='isabet'||ad==='oldu'){const yo=k.oy||K.a.yon,by=k.ad==='kurt'?.6:1.25;etk.at('nur',k.x-yo*.15,k.y+by,.4,ad==='oldu'?3:1.7,ad==='oldu'?.42:.26);sac.at('isik',k.x,k.y+by,.3,0,ad==='oldu'?14:5);sac.at('kan',k.x,k.y+by,.15,yo,ad==='oldu'?90:36);sac.at('kan',k.x,k.y+by+.1,.25,-yo,ad==='oldu'?22:7);leke.at(k.x+yo*(ad==='oldu'?.3:.6),k.y,ad==='oldu'?9:3);o.yavas=ad==='oldu'?(k.ad==='okcu'?.06:.22):.055;kd.sars=ad==='oldu'?7:3.4;titre(ad==='oldu'?40:14)}
 if(ad==='surubit'&&k.no===1&&!o.yol){setTimeout(()=>birKez('yol','Yol taşların ötesinde. Uçuruma yürü.',3.4),1500)}
 if(ad==='cinla'){sac.at('kivil',k.x-K.a.yon*.35,k.y+1.25,.3,-K.a.yon,18);kd.sars=2.6;o.yavas=.04;birKez('zr','Zırh kılıç tutmuyor. '+(o.rol?'Meri ışık oku atsın.':'Meri’nin ışığını iste.'),3.6);$('isik').classList.add('cagir')}
 if(ad==='zirhac'){sac.at('zirh',k.x,k.y+1.2,.2,K.a.yon,34);sac.at('isik',k.x,k.y+1.2,.3,0,22);kd.sars=6;kd.parla=.5;o.yavas=.16;titre([20,30,60]);yazi('Zırh açıldı. Şimdi vur!',2.2);$('isik').classList.remove('cagir')}
 if(ad==='karsila'){sac.at('kivil',k.x+k.yon*.5,k.y+1.3,.3,k.yon,26);kd.sars=4;o.yavas=.13;kd.parla=.25;titre(30)}
 if(ad==='kalkan'){sac.at('kivil',k.x+k.yon*.5,k.y+1.2,.3,k.yon,10);etk.at('kalkan',k.x+k.yon*.5,k.y+1.2,.55,1.25,.24,{b:2});kd.sars=3;titre(18)}
 if(ad==='siyrildi'){o.yavas=.12}
 if(ad==='agirhazir')birKez('kr','Kızıl kılıç: kaçın!',1.8);else if(ad==='hazir')birKez('hz','Kılıcı parlayınca kalkana bas. Tam denk gelirse kılıcın ışık dolar.',3);
 if(ad==='kacin'||ad==='in')sac.at('toz',k.x,k.y+.08,.1,-k.yon*(ad==='kacin'?1:0),ad==='kacin'?9:7);
 if(ad==='zipla')sac.at('toz',k.x,k.y+.05,.1,0,4);
 if(ad==='uctu'){if(k.ad==='aragon'){kd.kan=.9;titre(60);if(!o.yanik&&k.guvenli>20&&k.guvenli<40)birKez('uc','Boşlukta taş tozu asılı. Işık iste.',3.4)}sac.at('isik',k.guvenli,D.zemin(k.guvenli)+1,0,0,18)}
}
/* ---- sürü: etkiler ve yazılar ---- */
const SUY=['Yer uyanıyor: taş erler! Kılıcın hepsine birden değer.','Okçular geldi. Oka karşı kalkanını kaldır.','Dar yer. Kalkanla ileri it: onları uçuruma savur.','Başlarında biri var. Kükremeden onu düşür.','Taş erler yazıtı koruyor.','Kapının bekçileri. Son sürü!'],SUYM=['Yer uyanıyor: taş erler! Arkadan vur.','Okçular geldi. Önce onları vur.','Dar yer. Aragon’un arkasında kal.','Başlarında biri var. Önce onu vur.','Taş erler yazıtı koruyor.','Kapının bekçileri. Son sürü!'];
function suruOlay(ad,k){
 if(ad==='surugel'){kd.sars=9;titreT([60,40,120]);cal('tas');yaz(o.yol?SU.D[k.no]?.[M2()?'yzm':'yz']||'':(M2()?SUYM:SUY)[k.no]||'',3.4);suC.kapat(k.no)}
 if(ad==='surubit'){o.sine=.7;kd.yak=.7;kd.hz=.6;cal('coz');titreT([20,40,60]);yaz(!o.yol&&k.no===5?'Kapının önü boş. Yazıt ışık bekliyor.':'Sürü dağıldı.',2.2);suC.ac();const b=M2()?K.m:K.a;if(!['dus','kalk'].includes(b.d)&&b.can<D.CAN){b.can++;sac.at('isik',b.x,b.y+1.1,.1,0,18)}}
 if(ad==='erdog'){for(const q of[-1,1]){sac.at('toz',k.x+q*.2,k.y+.08,.15,q,7);sac.at('zirh',k.x,k.y+.1,.2,q,5)}etk.at('halka',k.x,k.y+.04,0,1.2,.6);kd.sars=Math.max(kd.sars,2.5);
  const c=k.cins;if(c===1)M2()?birKezM('ck1','Kalkanlı taş er! Oku önden geçmez. Aragon’a dönünce sırtından vur.',4):birKez('ck1','Kalkanlı taş er! Önden vurulmaz. Kalkanınla çarp ya da üstünden atla.',4);
  if(c===2)M2()?birKezM('ck2','Borucu! Borusunu çalmadan onu vur.',3.6):birKez('ck2','Borucu arkada. Çalarsa ötekiler hızlanır, çalmadan düşür!',3.8);
  if(c===3)M2()?birKezM('ck3','Gölge erler! Yalnız ışıkta görünürler. Işık’a bas.',4):birKez('ck3',o.rol?'Gölge erler! Yalnız Meri’nin ışığında görünürler.':'Gölge erler! Yalnız ışıkta görünürler. Işık’a bas.',4)}
 if(ad==='kalkanvur'){const y=Math.sign(k.x-K.a.x)||1;etk.at('kalkan',k.x-y*.42,k.y+1.05,.55,1.15,.22,{b:1});sac.at('kivil',k.x-y*.42,k.y+1.05,.3,-y,16);kd.sars=Math.max(kd.sars,2.6);titre(14);birKez('kv','Kalkanı tutuyor. Kalkan açıkken ileri bas: kalkanını düşür!',3.4)}
 if(ad==='kalkanok'){const y=k.oy||1;cal('oksek');etk.at('kalkan',k.x-y*.42,k.y+1.1,.55,.9,.2,{b:2});sac.at('kivil',k.x-y*.42,k.y+1.1,.3,-y,7)}
 if(ad==='kalkandus'){const y=k.oy||1;etk.at('halka',k.x,k.y+.9,.2,2.2,.4);sac.at('zirh',k.x,k.y+1,.3,y,26);kd.sars=Math.max(kd.sars,7);o.yavas=Math.max(o.yavas,.1);titre([20,20,50]);suC.kalkanAt(E,k,y);if(!birKez('kd','Kalkanı düştü. Şimdi vur!',2))yazi('Kalkanı düştü!',.9)}
 if(ad==='boru'){if(M2())birKezM('br','Boruyu kaldırdı. Çabuk, onu vur!',2.4);else birKez('br','Boruyu kaldırdı: çalmadan vur!',2.4)}
 if(ad==='borucal'){kd.sars=Math.max(kd.sars,7);titreT([50,30,90]);for(let i=0;i<3;i++)setTimeout(()=>etk.at('halka',k.x,k.y+1.1,.1,3.5+i*1.5,.7,{b:1}),i*130);kd.kan=Math.max(kd.kan,.18);if(!birKez('bc','Boru çaldı: ötekiler hızlandı!',2.2))yazi('Boru çaldı!',.9)}
 if(ad==='yilandog'){sac.at('toz',k.x,k.y+.05,.1,0,10);kd.sars=Math.max(kd.sars,2.5);M2()?birKezM('yl','Yer altında bir şey geziyor. Toprağı izle.',3.4):birKez('yl','Yer altında bir şey geziyor. Toprak yarılınca oradan çekil!',3.8)}
 if(ad==='yilanhazir'){kd.sars=Math.max(kd.sars,3);titreT([14,30,14,30,20])}
 if(ad==='yilancik'){kd.sars=Math.max(kd.sars,8);titreT(40);for(const q of[-1,1]){sac.at('toz',k.x+q*.3,k.y+.1,.2,q,16);sac.at('zirh',k.x+q*.15,k.y+.15,.25,q,9)}etk.at('halka',k.x,k.y+.05,0,2.4,.5);birKez('yc2','Yılan dışarıda: dalmadan vur!',2.4)}
 if(ad==='yilangom'){sac.at('toz',k.x,k.y+.1,.15,0,14);kd.sars=Math.max(kd.sars,2)}
 if(ad==='okcudog')sac.at('toz',k.x,k.y+.1,-.6,0,8);
 if(ad==='basdog'){if(k.dev)cal('devdog');kd.sars=8;for(const q of[-1,1])sac.at('toz',k.x+q*.4,k.y+.1,.1,q,14);etk.at('halka',k.x,k.y+.05,0,2.6,.7)}
 if(ad==='erhazir')birKez('eh','Kolunu kaldıran vuracak. Kalkan ya da kaçın.',2.4);
 if(ad==='okcuger')birKez('og','Ok parlayınca kalkana bas: geri seker!',3);
 if(ad==='eok'){if(M2())SU.ok.push({ad:'eok',no:k.no,kim:k.kim,x:k.x,y:k.y,vx:k.vx,vy:k.vy,t:0,dost:0})}
 if(ad==='eokyok'){if(M2()&&k.ad==='eok')SR.okSil(SU,k.no);sac.at('kivil',k.x,k.y,.2,0,3)}
 if(ad==='okkalkan'){if(M2())SR.okSil(SU,k.no);cal('oksek');etk.at('kalkan',k.x+(k.yon||1)*.5,k.y+1.15,.55,1.0,.2,{b:2});sac.at('kivil',k.x+(k.yon||1)*.5,k.y+1.15,.3,k.yon||1,8);kd.sars=Math.max(kd.sars,2);if(k.ad==='aragon')titre(14)}
 if(ad==='oksektir'){if(M2()){const q=SU.ok.find(q=>q.no===k.no);if(q)Object.assign(q,{x:k.x,y:k.y,vx:k.vx,vy:k.vy,dost:1,t:0,durdu:0})}cal('tamzaman');const y=Math.sign(k.vx)||1;etk.at('yildiz',k.x,k.y,.5,1.5,.26,{b:0});etk.at('halka',k.x,k.y-1.1,.1,2.0,.45,{b:0});sac.at('isik',k.x,k.y,.3,y,20);kd.parla=Math.max(kd.parla,.2);o.yavas=.07;kd.sars=Math.max(kd.sars,4);titreT([12,20,40]);if(!o.rol||M2())gucEkle(.08);if(!birKez('osk','Oku geri sektirdin!',1.8))yazi('Sektirdin!',.9)}
 if(ad==='yar'){cal('asir');sac.at('toz',k.x,k.y+.08,.1,-k.yon,14);kd.hz=Math.max(kd.hz,.7)}
 if(ad==='yarcarp'){cal('carp');etk.at('yildiz',k.x-(k.oy||1)*.3,k.y+1,.5,1.1,.2,{b:0});sac.at(tasMi(k)?'zirh':'kivil',k.x,k.y+1,.2,k.oy||1,10);sac.at('toz',k.x,k.y+.3,.1,k.oy||1,8);kd.sars=Math.max(kd.sars,7);o.yavas=Math.max(o.yavas,.05);titre(28);birKez('yc','Kalkanla yardın! Sıkışınca yolunu böyle aç.',2.4)}
 if(ad==='devril'){cal('tasvur');sac.at('toz',k.x,k.y+.4,.1,Math.sign(k.itme)||1,5)}
 if(ad==='siper'){cal('kalkan');etk.at('kalkan',k.x+k.yon*.5,k.y+1.2,.55,1.7,.28,{b:2});sac.at('kivil',k.x+k.yon*.5,k.y+1.2,.3,k.yon,12);etk.at('halka',k.x-k.yon*.6,k.y+.05,0,2.0,.4);titreT(16);if(!birKez('sip','Kalkanın Meri’yi korudu.',2)&&M2())birKezM('sip','Aragon’un kalkanı seni korudu. Arkasındayken yayın hızlanır.',3)}
 if(ad==='kukre'){cal('kukres');kd.sars=5;birKez('kk','Sürü başı kükrüyor: vur, yarası büyük olur!',2.6)}
 if(ad==='kizdir'){kd.sars=11;titreT([40,20,90]);etk.at('halka',k.x,k.y+.05,0,5.5,.8,{b:1});kd.kan=Math.max(kd.kan,.25)}
 if(ad==='sindi'){cal('kalp');yaz('Başları düştü. Kalanlar kaçıyor!',2.4)}
 if(ad==='dagildi'){sac.at('toz',k.x,k.y+.5,.1,0,14);if(tasMi(k))sac.at('zirh',k.x,k.y+.6,.1,0,14)}
 if(ad==='ucurum'){cal('uctu');birKez('ucr','Uçuruma savurdun!',1.6)}}
/* taneler yerel oyuncuya akar: ışık ve azar azar can */
function taneAl(n){const b=M2()?K.m:K.a;if(!o.rol||M2())gucEkle(SR.TISIK*n);cal('tane');if(['dus','kalk'].includes(b.d)||b.can>=D.CAN)return;b.tn=(b.tn||0)+SR.TCAN*n;if(b.tn>=1){b.tn-=1;b.can=Math.min(D.CAN,b.can+1);sac.at('isik',b.x,b.y+1.1,.2,0,14);etk.at('halka',b.x,b.y+.05,.1,1.3,.45)}}
/* ---- ikili bulmaca ---- */
const kapiHazir=()=>!o.yol&&SU.bit>=SR.DALGA.length;
const P={acik:false},BL=D.BUL,kolDa=()=>{const a=K.a;return !D.D.coz&&!SR.canli(SU)&&(SU.bit>4||!!o.oda)&&o.kapi<0&&a.y>3&&Math.abs(a.x-BL.kol)<1.05&&['yer','cek'].includes(a.d)};
function panelCiz(){[...$('sifre').children].forEach((b,i)=>{const c=b.firstElementChild,x=c.getContext('2d');x.clearRect(0,0,96,96);isaret(x,bul.pan[i],14,12,68,'#1d1510')})}
function panel(v){if(P.acik===v)return;P.acik=v;$('sifre').hidden=!v;$('joyalan').hidden=v;if(v){joyBirak();panelCiz()}}
const GS={acik:false};
function gosterCiz(){[...$('goster').children].forEach((b,i)=>{const x=b.firstElementChild.getContext('2d'),n=bul.yer[i];x.clearRect(0,0,150,96);x.fillStyle='#7e1824';for(let k=0;k<=n;k++)x.fillRect(12+(k%2)*19,48-(n>1?25:11)+(k>>1)*28,12,22);isaret(x,bul.sira[n],62,10,76,'#1d1510')})}
function gosterBak(){const a=K&&K.a,v=!!(o.rol==='aragon'&&o.oyunda&&!o.oda&&a&&a.d==='cek'&&D.D.tas>.9&&!D.D.coz&&bul.adim<4);if(GS.acik===v)return;GS.acik=v;$('goster').hidden=!v;$('joyalan').hidden=v;if(v){joyBirak();gosterCiz();birKez('gs','Çentik sayısı sırayı söyler. İşaretlere sırayla dokun; Meri’nin tabletinde yanar.',5.5)}}
function gosterBas(i){if(!GS.acik||o.kop||o.dur)return;const b=$('goster').children[i];ag.yolla({t:'gs',v:bul.sira[bul.yer[i]]});cal('parilti');titreT(12);b.classList.add('dogru');setTimeout(()=>b.classList.remove('dogru'),320)}
let gelT=0;function gelenGoster(no){const g=$('gelen'),x=g.firstElementChild.getContext('2d');x.clearRect(0,0,96,96);isaret(x,no,14,12,68,'#7e1824');g.hidden=false;g.classList.remove('yan');void g.offsetWidth;g.classList.add('yan');cal('parilti');titreT(18);clearTimeout(gelT);gelT=setTimeout(()=>{g.hidden=true},4200)}
function isaretBas(i){if(!P.acik||o.kop||o.dur)return;const no=bul.pan[i],r=bul.bas(i),m=K.m,b=$('sifre').children[i];if(M2())ag.yolla({t:'y',k:'im',v:no});if(r==='yanlis'){cal('yanlis');K.a.guc=Math.max(.06,K.a.guc-.16);kd.sars=6;titre([40,30,40]);$('sifre').classList.remove('salla');void $('sifre').offsetWidth;$('sifre').classList.add('salla');panelCiz();yaz('Sıra bozuldu. Baştan başla.',2);return}
 titreT(14);sac.at('isik',BL.yazit,m.y+2.6-bul.adim*.42,-1.3,0,12);b.classList.add('dogru');setTimeout(()=>b.classList.remove('dogru'),260);
 if(r==='coz'){cal('coz');D.D.coz=true;panel(false);kd.parla=Math.max(kd.parla,.45);kd.sars=4;titre([30,40,80]);sac.at('isik',BL.tas,m.y+3,.6,0,40);yaz('Yazıt çözüldü. Taş artık düşmez.',3)}else cal('dogru'+bul.adim)}
/* ---- Meri: ışık ve yol arkadaşlığı ---- */
/* tek kişilikte ışık kılıçla dolar (iki kişilikte Meri'nin telefonunda sayılır) */
const SG={isabet:.03,agirisabet:.06,oldu:.12,zirhac:.08,ckor:.12,bisik:.10,bkol:.04,byara:.03,cyara:.03,karsila:.05,siyrildi:.04,tamzaman:.17,patlama:.12,buzkir:.12};
let azT=0;function azIsik(){if(sim()<azT)return;azT=sim()+900;cal('azisik');titreT(12);const q=$('lam');q.classList.remove('az');void q.offsetWidth;q.classList.add('az')}
/* tek kişilikte Meri, ışığı bolsa yaralı Aragon'u kendiliğinden sarar */
function meriSar(dt){const m=K.m,a=K.a;m.sg.iyi=Math.max(0,m.sg.iyi-dt);if(m.iyVer){if(m.d!=='isik')m.iyVer=0;else if(m.st>.1){m.iyVer=0;m.sg.iyi=9;if(!['dus','kalk'].includes(a.d)){if(a.celik>=D.YARALI)o.guc=sik(o.guc-D.BED.iyi);a.can=Math.min(D.CAN,a.can+D.IYI_CAN);olay('iyilesti',a)}}return}
 if(o.oda!==3&&o.kapi<0&&(a.can<=2&&o.guc>=D.BED.iyi+D.BED.isikok||a.celik<D.YARALI&&(o.uyT+=dt)>1.5&&!uyanik(e))&&m.sg.iyi<=0&&m.d==='yer'&&!m.yuz&&!['dus','kalk','tutsak','boyun','sonvur'].includes(a.d)&&Math.abs(a.x-m.x)<4.5&&Math.abs(a.y-m.y)<2.2){m.yon=a.x>m.x?1:-1;m.vx=0;D.gec(m,'isik');m.iyVer=1;cal('toplan')}}
function isikIste(){const m=K.m;if(m.d!=='yer'||m.sogu>0)return false;if(o.guc<D.BED.isikok){azIsik();yazi('Meri’nin ışığı az. Vurdukça dolar.',1.4);return true}o.guc-=D.BED.isikok;m.sogu=D.ISIK_SOGU+.9;D.gec(m,'isik');const h=o.oda?(BS().acik(e)??(o.oda===2?e.hx:e.x)):o.kapi<0&&K.a.x>D.KAPI-3.6&&kapiHazir()?D.KAPI:e.d!=='olu'&&e.d!=='bekle'?e.x:K.a.x+K.a.yon;m.yon=h>m.x?1:-1;m.vx=0;cal('isik');
 m.isikVer=true;return true}
function isikYak(){const m=K.m;m.isikVer=false;if(o.rol){o.yanik=D.ISIK_SURE;if(!o.oda&&o.kapi<0&&K.a.x>D.KAPI-3&&m.x>D.KAPI-4.6&&kapiHazir()){o.kapi=0;cal('tas')}return}o.yanik=D.ISIK_SURE;kd.parla=Math.max(kd.parla,.28);sac.at('isik',m.x+m.yon*.3,m.y+1.75,-.4,0,20);isikOkSolo();if(o.oda){BS().isik(e,m.x,olay);return}for(const q of E)if(D.zirhAc(q,m.x,olay))D.isaKoy(q,olay);if(o.kapi<0&&K.a.x>D.KAPI-3&&m.x>D.KAPI-4.6&&kapiHazir()){o.kapi=0;cal('tas')}}
function meriOda(){const m=K.m,a=K.a,g={yon:0};if(o.oda===3){m.yuz=false;m.hiz=.36;if(m.x>m.sol+.05)g.yon=-1;else m.yon=-1;return g}if(o.oda===2&&(m.d==='hava'||m.d==='tutun')){g.yon=m.yon;return g}if(m.d!=='yer')return g;if(e.d!=='olu'&&e.d!=='bekle'){BS().tehlike(e,m);if(m.tehT>0&&m.kSogu<=0){g.kacin=true;return g}}m.yuz=false;const y=(o.oda===2?e.hx:e.x)>a.x?-1:1;let hx=Math.max(AL().x0+.5,Math.min(AL().x1-.5,(['tutsak','boyun','sonvur'].includes(a.d)?m.x:a.x)+y*(['tutsak','boyun','sonvur'].includes(a.d)?0:2.5)));if(o.oda===2){for(const[p,q]of D.GOL.del)if(hx>p-.6&&hx<q+.6)hx=hx<(p+q)/2?p-.8:q+.8;const w=Math.sign(hx-m.x);if(Math.abs(hx-m.x)>.7&&D.zemin(m.x+w*.45,m.y)<-50)g.zip=true}if(e.d==='bekle'||e.d==='olu')hx=a.x-a.yon*1.4;const u=hx-m.x;m.hiz=Math.abs(u)>2.5?1.1:Math.abs(u)>1?.85:.5;if(Math.abs(u)>(m.gid?.15:.7)){g.yon=u>0?1:-1;m.gid=1}else m.gid=0;if(!g.yon)m.yon=(o.oda===2?e.hx:e.x)>m.x?1:-1;return g}
function meriDusun(dt){if(o.oda)return meriOda();const m=K.m,a=K.a,g={yon:0};if(o.yol||a.x<-4||m.x<-4){const ay=Math.abs(a.y-m.y)>1.3||Math.abs(a.x-m.x)>7.5;m.ayT=ay&&a.d==='yer'&&m.d!=='dus'?(m.ayT||0)+dt:0;if(m.ayT>1.4){m.ayT=0;m.x=a.x-a.yon*.7;if(D.zemin(m.x,a.y+.4)<a.y-.3)m.x=a.x;m.y=a.y;m.vx=m.vy=0;m.guvenli=m.x;D.gec(m,'yer');sac.at('isik',m.x,m.y+1,-.4,0,18)}}if(m.d!=='yer'&&m.d!=='hava'&&m.d!=='tutun')return g;
 if(m.d==='tutun'){g.yon=m.yon;return g}
 const savas=uyanik(e);let hx;
 if(o.kapi>=0)hx=D.KAPI-1.5;
 else if(savas)hx=e.x>a.x?Math.min(a.x-2.3,e.x-3.1):Math.max(a.x+2.3,e.x+3.1);
 else hx=a.x-a.yon*1.35;
 if(a.x<39&&m.x<27.3)hx=Math.min(hx,26.1);
 if(a.x>=39.4&&m.x<39){hx=40.6;if(o.yanik<1.2&&a.d!=='hava'){o.yanik=Math.max(o.yanik,3)}}
 if(a.x<27&&m.x>39)hx=39.8;
 m.yuz=false;if(!D.D.coz&&a.x>72.8&&m.x>72.6){if(m.x>BL.tas||a.d==='cek'&&D.D.tas>.8)hx=BL.yazit;else hx=a.d==='cek'?BL.tas-1.75:Math.min(hx,BL.tas-1.6);if(Math.abs(m.x-BL.yazit)<.35){m.yuz=true;hx=BL.yazit}}
 if(a.x>47&&m.x<47)hx=48.2;else if(a.x<46.9&&m.x<47)hx=Math.min(hx,46.2);
 if(a.x<70&&m.x<65.2)hx=Math.min(hx,64.3);if(a.x>71.5&&m.x<72.6&&m.x>47)hx=Math.max(hx,73.4);if(savas&&e.ad==='kurt'&&m.x>47)hx=Math.min(Math.max(hx,47.9),64.2);
 const u=hx-m.x;m.hiz=Math.abs(u)>3?1.12:Math.abs(u)>1?.92:.5;
 if(Math.abs(u)>(m.gid?.12:.55)){g.yon=u>0?1:-1;m.gid=1}else m.gid=0;
 D.kimlik('meri');const on=D.zemin(m.x+g.yon*.32,m.y);D.kimlik('');if(m.d==='yer'&&g.yon>0&&m.x>46.1&&m.x<47)g.zip=true;if(m.d==='yer'&&g.yon&&on<-50){if(D.zemin(m.x+g.yon*1.75,m.y+.7)>-50||D.zemin(m.x+g.yon*2.3,m.y+.7)>-50||!o.yol&&m.x+g.yon*2.3>39)g.zip=true;else g.yon=0}
 if(m.d==='hava'&&(m.x>26.9&&m.x<39.1||m.x>46&&m.x<47))g.yon=u>0?1:-1;
 if(!g.yon&&m.d==='yer'&&!m.yuz)m.yon=savas?(e.x>m.x?1:-1):(Math.abs(a.x-m.x)>.3?(a.x>m.x?1:-1):a.yon);
 if(Math.abs(a.x-m.x)>13&&a.d==='yer'){m.x=a.x-a.yon*1.4;m.y=Math.max(D.zemin(m.x),0);m.vx=m.vy=0;D.gec(m,'yer');sac.at('isik',m.x,m.y+1,-.4,0,18)}
 return g}
/* ---- mezar odası ---- */
/* bölüm arası rivayet */
const AR={ben:1,es:1,z:0,g:0,ek:0,ek2:0,f:0,y:'',git:null};
/* eşik: n süren durak, t saati, r renk (0 gravür, 1 boya), gor görülen duraklar; cik: oyundan filme geçiş */
const EZ={n:-1,t:0,r:0,hiz:1,son:0,cik:0,ct:0,z:0,rz:0,gor:{}},ESIK=[['Uç kalesi · düştüğü gece','Kale düşmüştü. Asur’un artçıları ise daha gitmemişti.'],['Kayaların altı · kralların mezar yolu','Bu yola giren çoktur. Çıkanı sayan olmamıştır.'],['Mezar odası','Taş, yüzyıllardır ilk kez soluk aldı.'],['Göl kıyısı','Aragon gölü yıllar sonra ilk kez gördü. Göl de onu gördü.'],['İskele','Geri dönülecek kıyı kalmamıştı.'],['Ada','Yürümekten başka yapacak bir şey kalmamıştı.'],['Nemrut’un eteği','Kar yolu örtmüştü. Kurtlar ise yolu biliyordu.'],['Geçidin başı','Fırtına tanrısı gitmiş, boğası kalmıştı.']];
const filmsiz=()=>(navigator.webdriver||window.ELLE)&&!window.ARATEST,durakNo=()=>o.oda?[0,2,4,5,7][o.oda]:[0,1,3,6][o.yol|0],rkAyar=u=>{U.uRk.value=rnk*yum(u);if(S)S.zemin()},tekKare=()=>{try{ciz(.0002,.016)}catch(x){console.error(x)}};
function girdiSil(){joyBirak();for(const k in bir)bir[k]=0;for(const k in bas)bas[k]=false}
function esikAc(n,uzak,bek=0){if(!ESIK[n]||filmsiz()||!o.oyunda||o.bitti||o.ara)return;const y=$('yazi'),B=document.body.classList;if(y.classList.contains('ac'))AR.y=y.textContent;yaz();clearTimeout(EZ.rz);Object.assign(EZ,{n,t:-bek,r:0,hiz:1,son:0});EZ.gor[n]=1;if(n!==7)kd.parla=0;rkAyar(0);girdiSil();
 $('esikY').textContent=ESIK[n][0];$('esikC').textContent=ESIK[n][1];$('esik').hidden=false;B.remove('esikcik');B.add('esikte');if(o.rol==='aragon'&&!uzak)ag.yolla({t:'esik',n,o:+o.oda,y:+o.yol,b:bek})}
const esikIlk=()=>{const n=durakNo();if(!EZ.gor[n])esikAc(n)};
function esikKare(h){EZ.t+=h;if(EZ.t>0)EZ.r=Math.min(1,EZ.r+h*EZ.hiz/2.5);rkAyar(EZ.r);const t=EZ.t,B=document.body.classList;if(t>.2&&t<3.5&&!EZ.son)$('esik').classList.add('ac');if(t>=3.5&&!EZ.son){EZ.son=1;$('esik').classList.remove('ac');B.remove('esikte');B.add('esikcik')}if(t>=4)esikBit()}
/* dokunuş eşiği geçer: yazı söner, renk hızla gelir */
function esikGec(uzak){if(EZ.n<0||EZ.son||!uzak&&EZ.t<.3)return;EZ.t=3.5;EZ.hiz=6;if(o.rol&&!uzak)ag.yolla({t:'esikg'})}
function esikBit(sus){if(EZ.n<0)return;const n=EZ.n,B=document.body.classList;EZ.n=-1;rkAyar(1);$('esik').classList.remove('ac');$('esik').hidden=true;B.remove('esikte');setTimeout(()=>{if(EZ.n<0)B.remove('esikcik')},300);girdiSil();if(sus)return;araYazi();if(n===0)yuru(2500)}
/* film bitti ama eşik açılmadı (bölüm sonu, kopan hat): renk yine de döner */
const renkDon=()=>{clearTimeout(EZ.rz);EZ.rz=setTimeout(()=>{if(EZ.n<0&&!o.ara)rkAyar(1)},700)};
let yuZ=0;const yuru=ms=>{clearTimeout(yuZ);yuZ=setTimeout(()=>{if(!o.oyunda||o.oda||o.yol||K.a.x>=BAS0+6)return;if(o.ara||o.dur||EZ.n>=0)return yuru(2000);birKez('yu','Sağa yürü. Meri’nin ışığı seninle.',3.2)},ms)};
/* Meri'nin telefonu: Aragon'un geçtiği yere geçer, yoldaki eski durumları atar */
function yerAc(od,yo){if(od?od===+o.oda:!yo||yo===(o.yol|0)&&!o.oda)return;od?odayaGir(od):yolaGir(yo);tg.sil();kd.parla=0}
/* oyundan filme: düğmeler çekilir, renk yarım saniyede gider, yarım saniye durur. Işığa açılan kapıda renk beklenmez, beyaz korunur */
function cikKare(h){EZ.ct+=h;if(o.kapi>=0)kd.parla=.96;rkAyar(1-Math.min(1,EZ.ct/.5));if(EZ.ct>=1.05)cikBit()}
function cikBit(){if(!EZ.cik)return;clearTimeout(EZ.z);EZ.cik=0;document.body.classList.remove('esikte');const n=o.ara,g=AR.git;AR.git=null;if(!n)return;if(g){g();kd.parla=0;if(o.rol==='aragon')ag.yolla({t:'yer',o:+o.oda,y:+o.yol})}rkAyar(0);
 araOyna(n,()=>{AR.ben=1;AR.f=0;if(!o.ara)return;if(n===8)rkAyar(1);tekKare();if(o.rol)ag.yolla({t:'arab'});if(o.rol==='meri')yaz('Aragon rivayeti okuyor…',3);else araSur()},ms=>{AR.ek=ms;if(o.rol==='meri')ag.yolla({t:'arau',ms})})}
const gecisSil=()=>{clearTimeout(EZ.z);EZ.cik=0;AR.git=null;AR.f=0;document.body.classList.remove('esikte')};
function araAc(n,uzak,git){if(o.ara)return;if(filmsiz()||!o.oyunda||o.bitti){git&&git();return}esikBit(1);clearTimeout(EZ.rz);const dog=n===6||uzak===2;o.ara=n;AR.git=git||null;AR.y=dog&&$('yazi').classList.contains('ac')?$('yazi').textContent:'';yaz();AR.f=1;AR.ben=0;AR.es=o.rol?0:1;joyBirak();o.otoDur=0;o.dur=true;$('molaE').hidden=true;
 if(o.rol&&!uzak)ag.yolla({t:'ara',n});clearTimeout(AR.z);AR.g=AR.ek=AR.ek2=0;if(o.rol==='aragon'){let t0=performance.now();AR.z=setInterval(()=>{const t=performance.now();if(!document.hidden&&!sesDurdu())AR.g+=Math.min(1e3,t-t0);t0=t;if(AR.g<araSure(n)+6000+Math.max(AR.ek,AR.ek2))return;clearInterval(AR.z);AR.es=1;if(!AR.ben)araKapat();else araSur()},250)}
 EZ.cik=1;EZ.ct=0;if(dog)cikBit();else{document.body.classList.add('esikte');/* kare gelmezse de film açılır */clearTimeout(EZ.z);EZ.z=setTimeout(cikBit,2600)}}
function araSur(){if(!o.ara)return;if(!AR.ben||!AR.es){if(AR.ben)yaz('Meri rivayeti okuyor…',3);return}clearTimeout(AR.z);const n=o.ara;o.ara=0;dur(false);if(n===8)renkDon();else{araYazi();esikAc(durakNo(),0,.5)}}
function araYazi(){const y=AR.y;AR.y='';if(y)yaz(y,4.5)}
/* yeni yola gir: 1 tünel, 2 göl kıyısı. Avlunun kurallarıyla yürür, sürü tablosu ve bulmacaları kendinindir */
function yolaGir(n){const Y=YK.YOLLAR[n];tm.sil();o.oda=0;o.yol=n;o.kapi=-1;o.yanik=0;o.sine=o.yavas=0;YL=YK.yeni(n);KS=KT.yeni(n);KY.vardi([0,1,3,6][n]);S.isikAyar(Y.isik);bogaAc(false);gol2.ac(n===2?2:0);can.dis.visible=false;bek.dis.visible=false;D.iskeleKir(0);D.D.tas=1;D.D.coz=true;panel(false);delete document.body.dataset.bulus;
 {const u=Y.x0-60;E=[D.dusman(u),D.kurt(u,0),D.kurt(u-1,1),D.dusman(u)];for(const q of E){D.gec(q,'olu');q.st=99;q.can=0;q.zirh=0}if(o.rol)zorla();E.push(...SR.yuvalar());if(n===3){E.push(...SR.karKurtlari(u));for(const q of E)if(q.ad==='kurt')q.kar=1}Ku.forEach((q,i)=>q.kar(n===3?(i===4?2:1):0))}e=E[0];
 SU=SR.yeni(Y.dalga,Y.zb);suC.sil();Object.assign(K.m,{gt:0,ger:0,yap:0});o.kub=o.yag=null;okl.length=0;agacSil();
 for(const[k,x]of[[K.a,Y.bas[0]],[K.m,Y.bas[1]]]){k.x=x;k.y=0;k.vx=k.vy=k.itme=0;k.yon=1;k.sol=k.sag=undefined;k.guvenli=x;k.hiz=1;k.yuz=false;if(k.d!=='dus')D.gec(k,'yer')}
 K.a.can=Math.max(K.a.can,D.CAN-1);K.a.celik=Math.max(K.a.celik||0,n===1?.6:n===2?.85:1);K.a.guc=1;o.guc=Math.max(o.guc,D.BASLA);
 As.dis.visible=As.kal.visible=false;for(const q of Ku)q.dis.visible=false;leke.sil();sac.p.length=0;kd.x=(M2()?K.m:K.a).x+2;kd.y=0;kd.parla=1;A.pel.ilk=Me.ortu.ilk=true;
 if(M2())yaz(n===3?'Karlı geçit. Işığın yanarken rüzgâr ikinize de dokunmaz.':n===1?'Tünel. Rünlerin sırası senin ışığında görünür.':'Göl kıyısı. Su kabarınca yalnız kayaların üstü kuru.',4)}
function yolIpucu(a){const Y=YK.YOLLAR[o.yol],R=Y.run,x=a.x;
 if(o.yol===3){if(x>Y.ruz.x0-3&&x<Y.ruz.x0+4)birKez('gr',o.rol?'Tipi dalga dalga gelir. Kayanın ardına geç, kalkanı rüzgâra tut ya da Meri’nin ışığında yürü.':'Tipi dalga dalga gelir. Kayanın ardına geç, kalkanı rüzgâra tut ya da Işık’a bas.',5.5);
  if(x>Y.buz[0]-4&&x<Y.buz[0]+3&&SU.bit>=2)birKez('gb','Yokuş buz tutmuş, ayağın kayar. Tepeden yuvarlanan kayaların üstünden zıpla.',5);
  if(x>Y.cik-5&&SU.bit>=SU.D.length)birKez('yc3','Geçidin ağzı. Karın altında bir şey soluyor.',3.4);return}
 if(x>R.xs[0]-3&&x<R.kapi&&!YL.coz)birKez('yr'+o.yol,o.rol?'Dikili taşların sırası Meri’nin ışığında görünür. O sırayla vur.':'Işık’a bas: dikili taşlar sırayla parlar. O sırayla vur.',5);
 if(x>Y.kopru[0][0]-5&&x<Y.kopru[0][0]&&YL.kopru[0]<.3)birKez('yk'+o.yol,o.rol?'Boşlukta taş tozu asılı. Meri ışık yakınca taşlar belirir.':'Boşlukta taş tozu asılı. Işık’a bas, taşlar belirsin.',4);
 if(Math.abs(x-YL.blok)<3&&YL.blok<Y.blok.sag-1)birKez('yb'+o.yol,'Eşik yüksek. Taşı duvara kadar it, üstüne çık, tırman.',4);
 if(x>Y.cik-5&&SU.bit>=SU.D.length)birKez('yc'+o.yol,o.yol===1?'Mezar odasının kapısı. İçeride taş nefes alıyor.':'İskele göründü. Su sessiz, fazla sessiz.',3.4)}
function katIpucu(k){const Q=KT.KAT[KS.n];if(!Q||o.kapi>=0||SR.canli(SU))return false;const M=M2();let c=false;const de=(ad,a,r,m,sn)=>M?birKezM(ad,m,sn):birKez(ad,o.rol?r:a,sn);
 if(Q.ayrim!==undefined&&Math.abs(k.x-Q.ayrim+1.2)<1.6&&k.y>-.5){const y=KS.n?'Yol ikiye ayrılıyor: üstte kırık taşlar, altta eski dehliz.':'Yol ikiye ayrılıyor: üstte kırık taşlar, altta kuru sarnıç.';de('ky'+KS.n,y,y,y,3.6)}
 Q.kapi.forEach((p,i)=>{if(!KS.k[i]&&k.x>p.x-.3&&k.x<p.x+4.6&&k.y<p.y+1.6){c=true;de('kk','Duvarın ardından ışık sızıyor. Işık’a bas.','Duvarın ardından ışık sızıyor. Meri’nin ışığını iste.','Bu duvar ışığını tanıyor. Işık’a bas.',4)}});
 if(Q.bas.length&&!(KS.al>>2&1)&&KS.b[0]<.3&&Math.abs(k.x-(Q.bas[0][0]+Q.bas[0][1])/2)<3.2&&Math.abs(k.y-Q.bas[0][2]+1.5)<1){c=true;de('kb','Havada taş tozu asılı. Işık’a bas, basamaklar belirsin.','Havada taş tozu asılı. Meri ışık yakınca basamaklar belirir.','Havada taş tozu asılı. Işık’a bas, basamaklar belirsin.',4)}
 if(k.d==='yer'&&D.ince(k))de('ki','Üst kattasın. Çubuğu aşağı itersen alta inersin.','Üst kattasın. Çubuğu aşağı itersen alta inersin.','Üst kattasın. Çubuğu aşağı itersen alta inersin.',3);
 return c}
/* ---- yetenek ağacı: tuşlar, iki telefonun eşlenmesi, etkiler. Kurallar agacvur.js, tablo agackural.js ---- */
const AGC={vt:0,vg:0,agT:0,it:0,ig:0,bek:[],mb:0,me:0,yv:0,yd:[],hn:0,sn:0};let sifaG;
function agacSil(){AV.sil();AGC.bek.length=AGC.yd.length=0;AGC.mb=AGC.me=AGC.yv=AGC.agT=AGC.sn=0;o.sif=null;if(K&&K.a)K.a.yvs=K.a.sert=0}
const agacYolla=()=>{if(o.rol&&ag.bagli)ag.yolla({t:'ag',v:KA.paket()})},KLK=a=>a.d==='kalkan'||a.d==='yar';
/* basılı tutulan Vur ağır vuruşa, tek kişilikte basılı tutulan Işık dondurmaya döner; yuva tuşları */
function agacGirdi(dt,g,a,kolda,son){if(son||o.oda===3||a.d==='boyun'||a.d==='tutsak')return;const rt=dt*2/hizi;
 if(AG.agr&&bas.vur&&!kolda&&!mYakin()){AGC.vt+=rt;if(AGC.vt>.3&&!AGC.vg){AGC.vg=1;AGC.agT=.6}}else AGC.vt=AGC.vg=0;
 AGC.agT=Math.max(0,AGC.agT-rt);if(AGC.agT>0)g.agr=1;
 if(!o.rol&&(AG.zincir||AG.kirik)&&bas.isik){AGC.it+=rt;if(AGC.it>.38&&!AGC.ig){AGC.ig=1;soloDon(K.m.d==='isik'?D.BED.isikok:0)}}else AGC.it=AGC.ig=0;
 KA.yuvalar().forEach((id,j)=>{const b='yv'+(j+1);if(!id||!(bir[b]>0))return;if(id==='zincir'||id==='sifa'){bir[b]=0;id==='sifa'?soloSifa():soloDon(0)}else g[id]=1})}
/* tek kişilikte Meri'nin iki hamlesi */
const soloAz=()=>{azIsik();yazi('Meri’nin ışığı az. Vurdukça dolar.',1.4)};
function soloDon(iade){const m=K.m,a=K.a;if(m.sg.don>0){azIsik();yazi('Buz dinleniyor.',1);return}if(o.guc+iade<D.BED.don)return soloAz();
 const q=o.oda?(BS().donMu(e)?e:null):D.donHedef(E,a.x,a.y);if(!q){yazi('Yakında dondurulacak düşman yok.',1.4);return}
 o.guc=sik(o.guc+iade-D.BED.don);m.sg.don=D.DON_SOGU;if(m.d==='yer'){m.yon=q.x>m.x?1:-1;m.vx=0;D.gec(m,'isik')}sac.at('isik',m.x+m.yon*.3,m.y+1.75,-.4,0,20);o.oda?BS().don(e,olay):D.dondur(E,a.x,a.y,olay)}
function soloSifa(){const m=K.m,a=K.a;if(m.sg.iyi>0){azIsik();yazi('Şifa dinleniyor.',1);return}if(o.guc<D.BED.iyi)return soloAz();if(['dus','kalk'].includes(a.d))return;
 o.guc=sik(o.guc-D.BED.iyi);m.sg.iyi=9;if(m.d==='yer'){m.yon=a.x>m.x?1:-1;m.vx=0;D.gec(m,'isik')}a.can=Math.min(D.CAN,a.can+D.IYI_CAN);olay('iyilesti',a)}
function isikOkSolo(){const m=K.m,i=E.indexOf(e);if(!AG.isok&&!(AG.seken&&KLK(K.a))||i<0||!uyanik(e)||gizli(e)||o.oda&&!BS().yum(e)||Math.abs(govX(e)-m.x)>12||Math.abs(e.y-m.y)>3.5)return;
 const u=govX(e)-m.x;m.yon=u>0?1:-1;m.atT=0;m.nis=Math.max(-.6,Math.min(.85,Math.atan2(e.y+govde(e)-m.y-1.36,Math.max(.5,Math.abs(u)-.5))));const c=Math.cos(m.nis);okAt(m.x+m.yon*c*.75,m.y+1.36+Math.sin(m.nis)*.75,m.yon>0?m.nis:Math.PI-m.nis,i,1);cal('isikok')}
/* ek oklar. h: yarım ok, s: bölünmüş ok (yeniden delmez, patlamaz, bölünmez) */
const yv3=v=>Math.round(v*1e3)/1e3;
function okAt(x,y,ac,i,g,h=0,s=0){if(okl.length>40)return;okl.push({x,y,vx:Math.cos(ac)*D.OK.hiz,vy:Math.sin(ac)*D.OK.hiz,i,g,t:0,uz:0,h,s});if(o.rol)ag.yolla({t:'y',k:'at',x:yv3(x),y:yv3(y),a:yv3(ac),i,g,h,s})}
const okH=(i,x,y,n,ayri)=>AV.hedefler(E,i,x,y,n,ayri).map(h=>h>=0&&gizli(E[h])?-1:h);
function ucOk(i,x,y,ac){if(AG.ucok===1)okH(i,x,y,2,true).forEach((h,j)=>okAt(x,y,ac+(j?-.17:.17),h,0,1));else if(AG.ucok===2)AGC.bek.push({t:.09,i},{t:.18,i})}
function okGeldi(q,g,h,s,x,y){if(dev(q)){if(h&&(AGC.hn=(AGC.hn+1)%3))return;BS(q).ok(q,g,x,y,olay);return}if(h&&!g&&q.zirh>0)q.cat=(q.cat||0)-.5;D.okVur(q,g,y,olay,g?(o.rol?D.OK.gyara:4)*(h?.5:1):(o.rol?D.OK.yara:1)*(h?.35:1));if(g&&!s&&AG.isok===2)AV.okPatla(E,q,olay)}
/* kalkana çarpan ışık oku: iki telefon da görür, ek okları atan telefon yollar */
function sekenBak(k){const a=K.a,p=k.px??k.x;k.px=k.x;if(!KLK(a)||Math.abs(k.y-a.y-1.25)>1.6||!((p-a.x)*(k.x-a.x)<=0||Math.abs(k.x-a.x)<.45||!o.rol&&k.t>.08&&Math.abs(k.x-a.x)<3))return;k.sk=1;const x=a.x+a.yon*.6,y=a.y+1.25;
 cal('tamzaman');etk.at('kalkan',x,y,.5,1.7,.3,{b:2});etk.at('nur',x,y,.5,1.6,.3,{b:1});sac.at('isik',x,y,.3,a.yon,26);kd.parla=Math.max(kd.parla,.2);titreT([14,20,30]);if(k.uz)return;
 const ac=k.vx>0?0:Math.PI;okH(k.i,x,y,2,AG.seken===1).forEach((h,j)=>okAt(x,y,ac+(j?-.32:.32),h,1,+(AG.seken===2),1))}
/* İkili: ışık doluyken ikisi birden basar (tek kişilikte yalnız Aragon) */
const KOT=['dus','kalk','tutsak','boyun','sonvur','uyan'],ikiliHazir=()=>!!AG.mhr&&o.oyunda&&!o.bitti&&o.kapi<0&&o.oda!==3&&!(AGC.sn>0)&&(K.m.isi||0)>=(hs.ikl?.9:.95)&&!KOT.includes(K.a.d)&&!KOT.includes(K.m.d)&&!(o.oda&&BS().yok(e))&&Math.abs(K.a.x-K.m.x)<14;
function ikiliBas(){if(!o.rol){ikiliVur();return}AGC.mb=1.5;cal('hazir');titreT(20);ag.yolla(M2()?{t:'y',k:'mh'}:{t:'mh'});if(!M2()&&AGC.me>0)ikiliVur();else yaz(M2()?'Hazırsın. Aragon da bassın!':'Hazırsın. Meri de bassın!',1.5)}
function ikiliVur(){const a=K.a,m=K.m,B=BS();AGC.mb=AGC.me=0;if(!o.rol)o.guc=.1;m.isi=.1;AV.meher(E,a,m,olay);if(!o.oda)return;e.dalga=[];if(B.yum(e))for(let i=0;i<3;i++)B.ok(e,true,B.acik(e)??e.x,e.x>a.x?1:-1,olay);else{B.isik(e,m.x,olay);if(B.donMu(e))B.don(e,olay)}}
/* iki telefonda da her adımda: halkanın canı, sıradaki oklar, İkili */
function agacAdim(dt){const m=K.m,a=K.a,M=M2(),rt=dt*2/hizi;if(!o.rol)m.sg.don=Math.max(0,(m.sg.don||0)-dt);AGC.yv=Math.max(0,AGC.yv-dt);AGC.sn=Math.max(0,AGC.sn-rt);AGC.mb=Math.max(0,AGC.mb-rt);AGC.me=Math.max(0,AGC.me-rt);
 const s=o.sif;if(s){s.t-=dt;s.v-=dt;if(s.v<=0){s.v=2;const k=M?m:a;if(AG.sifa===1&&Math.abs(k.x-s.x)<AV.SIFR&&Math.abs(k.y-s.y)<1.6&&k.can<D.CAN&&!['dus','kalk'].includes(k.d)){k.can++;s.p=1;cal('toplan');titreT(14);sac.at('isik',k.x,k.y+.9,.2,0,18)}}if(s.t<=0)o.sif=null}
 for(const q of AGC.bek){q.t-=dt;if(q.t<=0&&E[q.i]&&E[q.i].d!=='olu'){const c=Math.cos(m.nis);okAt(m.x+m.yon*c*.75,m.y+1.36+Math.sin(m.nis)*.75,m.yon>0?m.nis:Math.PI-m.nis,q.i,0,1);cal('okat')}}AGC.bek=AGC.bek.filter(q=>q.t>0);
 const b=M?'mIk':'ikili';if(bir[b]>0){bir[b]=0;if(ikiliHazir())ikiliBas()}}
/* çizim: halka, yerden giden dalga, ağırlaşan düşmanlar */
function agacCiz(dt){sifaG.guncelle(o.sif,dt,AV.SIFR,AG.sifa===2);if(o.sif&&Math.random()<dt*16)sac.at('isik',o.sif.x+(Math.random()-.5)*AV.SIFR*1.7,o.sif.y+.15,(Math.random()-.5)*1.2,0,1);
 for(const w of AGC.yd){const d=AV.YHIZ*dt;w.u+=d;w.x+=w.yon*d;const h=D.zemin(w.x,w.y+.5);if(h<w.y-.6||h>w.y+.46){w.u=99;continue}w.y=h;w.k-=d;if(w.k<=0){w.k=.42;sac.at('zirh',w.x,w.y+.05,.2,w.yon,3);sac.at('kivil',w.x,w.y+.1,.3,w.yon,4);sac.at('toz',w.x,w.y+.06,.1,w.yon,3);etk.at('nur',w.x,w.y+.3,.3,.95,.26)}}AGC.yd=AGC.yd.filter(w=>w.u<AV.YDAL);
 if(AGC.yv>0)for(const q of E)if(uyanik(q)&&Math.abs(q.x-K.a.x)<11&&!gizli(q)&&Math.random()<dt*9)sac.at('isik',q.x+(Math.random()-.5)*.7,q.y+Math.random()*1.5,.35,0,1)}
function yuvaCiz(){const M=M2(),y=M||o.oda===3?['','']:KA.yuvalar(),a=K.a,m=K.m;y.forEach((id,j)=>{const b=$('yv'+(j+1)),n='yv'+j;if(hs[n]!==id){hs[n]=id;b.hidden=!id;if(id){b.querySelector('img').src=resim(id);b.setAttribute('aria-label',KA.DUGUM[KA.no(id)].ad)}}if(!id)return;
  const v=id==='agr'?(a.agS||0)/1.1:id==='drb'?(a.drS||0)/1.1:id==='arka'?(a.arS||0)/1.4:id==='zincir'?Math.max(1-o.guc/D.BED.don,(m.sg.don||0)/D.DON_SOGU):Math.max(1-o.guc/D.BED.iyi,m.sg.iyi/9),d=Math.round((1-sik(v))*360);if(hs[n+'s']!==d){hs[n+'s']=d;b.style.setProperty('--s',d+'deg');b.classList.toggle('dolu',d>=360)}});
 const h=ikiliHazir(),b=$(M?'mIk':'ikili');if(hs.ikl!==h){hs.ikl=h;$('ikili').hidden=$('mIk').hidden=true;b.hidden=!h;b.classList.toggle('ikih',h);if(h){cal('gucdol');titreT([20,40,20]);M?birKezM('ikl','Işık doldu. İkili’ye Aragon’la birlikte bas.',3.2):birKez('ikl',o.rol?'Işık doldu. İkili’ye Meri’yle birlikte bas.':'Işık doldu. İkili’ye bas: Meher vuruşu.',3.2)}}
 const c=h&&AGC.me>0;if(hs.ikc!==c){hs.ikc=c;b.classList.toggle('cagir',c)}}
const YOLAY={agrac(k){sac.at('toz',k.x,k.y+.05,.1,-k.yon,6);cal('hazir')},
 agrin(k){const x=k.x+k.yon*1.2;cal('agirisabet');cal('carp');kd.sars=Math.max(kd.sars,9);kd.yak=Math.max(kd.yak,.4);titre([40,20,60]);etk.at('halka',x,k.y+.05,.1,2.7,.5,{b:0});etk.at('yildiz',x,k.y+.5,.5,1.5,.24,{b:1});for(const q of[-1,1]){sac.at('zirh',x,k.y+.1,.25,q,9);sac.at('toz',x,k.y+.06,.1,q,8)}},
 yerdalga(k){AGC.yd.push({x:k.x,y:k.y,yon:k.yon,u:0,k:0});cal('asir')},
 drbac(k){cal('asir');sac.at('toz',k.x,k.y+.05,.1,-k.yon,7)},
 kalkvur(k){const y=k.yon;cal('kalkan');cal('carp');etk.at('kalkan',k.x-y*.5,k.y+1.1,.55,1.7,.28,{b:0});etk.at('yildiz',k.x-y*.3,k.y+1.1,.55,1.25,.2,{b:0});sac.at('kivil',k.x-y*.3,k.y+1.1,.35,y,20);kd.sars=Math.max(kd.sars,7);o.yavas=Math.max(o.yavas,.08);titre([26,14,30])},
 kaldirdi(k){etk.at('hilal',k.x,k.y+.9,.2,1.5,.34,{b:1,egim:1.2});sac.at('toz',k.x,k.y+.06,.1,0,12);o.sine=Math.max(o.sine,.22);birKez('kld','Havada! Yere inmeden bir daha vur.',1.8)},
 carpis(k){cal('tasvur');etk.at('yildiz',k.x-k.yon*.4,k.y+1,.5,1.3,.22,{b:0});sac.at('toz',k.x,k.y+.6,.1,k.yon,8);kd.sars=Math.max(kd.sars,5)},
 yavasan(k){AGC.yv=AG.yavas===1?2.4:1.2;etk.at('halka',k.x,k.y+.05,0,6.5,.9,{b:2});kd.parla=Math.max(kd.parla,.22);M2()?birKezM('yvs','Düşmanlar ağırlaştı. Ok yağdır!',2):birKez('yvs','Düşmanlar ağırlaştı. Şimdi vur!',2)},
 gecti(k){const y=k.yon;cal('savurb');etk.at('hilal',k.x,k.y+1,.2,1.7,.34,{b:AG.arka===2?1:0,yon:-y,egim:.3,s:y>0?2.6:.5});sac.at('isik',k.x,k.y+1,.2,y,14);kd.hz=Math.max(kd.hz,.7);o.yavas=Math.max(o.yavas,.07);titre(22);birKez('gct','Arkasına geçtin. Vur!',1.6)},
 okpatla(k){cal('isikisabet');etk.at('nur',k.x,k.y+1,.4,3.1,.36,{b:1});etk.at('halka',k.x,k.y+.05,.1,2.8,.5,{b:2});etk.at('yildiz',k.x,k.y+1,.5,1.8,.28,{b:2});for(const q of[-1,1])sac.at('isik',k.x,k.y+1,.2,q,16);kd.sars=Math.max(kd.sars,5)},
 zincir(k){cal('don');const n=12;for(let i=0;i<=n;i++){const u=i/n;sac.at('isik',k.x+(k.hx-k.x)*u,k.y+1.1+(k.hy-k.y)*u+Math.sin(u*Math.PI)*.35,.2,0,2)}etk.at('halka',k.hx,k.hy+.05,.1,1.8,.5,{b:2})},
 parcala(k){const g=AG.kirik===1;etk.at('halka',k.x,k.y+.05,.1,g?4.9:2.9,.6,{b:2});etk.at('nur',k.x,k.y+1,.4,g?3.6:2.6,.34,{b:1});for(const q of[-1,1])sac.at('zirh',k.x,k.y+1,.3,q,g?30:18)},
 sifah(k){o.sif={x:k.x,y:k.y,t:AV.SIFT,s:AV.SIFT,v:2};cal('parilti');etk.at('halka',k.x,k.y+.05,.1,AV.SIFR*1.15,.6,{b:2});M2()?birKezM('sfh','Şifa halkası: içinde kalın.',2.4):birKez('sfh',AG.sifa===2?'Şifa halkası: içine giren düşman ağırlaşır.':'Şifa halkası: içinde dur, canın dolsun.',2.6)},
 meher(k){const g=k.faz===1;AGC.sn=1;AGC.mb=AGC.me=0;cal('kukres');cal('gucdol');cal('isikisabet');kd.parla=Math.max(kd.parla,.8);kd.sars=16;kd.hz=1;kd.yak=1;o.yavas=.14;o.sine=.9;titreT([40,20,60,20,140]);for(let i=0;i<4;i++)setTimeout(()=>etk.at('halka',k.x,k.y+.05,.1,(g?4:2.6)+i*(g?2.1:1.1),.75,{b:g?i%2:2}),i*85);etk.at('nur',k.x,k.y+1.6,-.4,6,.6,{b:1});
  for(const q of[K.a,K.m]){etk.at('yildiz',q.x,q.y+1.2,.5,2.6,.4,{b:2});for(const y of[-1,1])sac.at('isik',q.x,q.y+1,.2,y,40)}if(M2()){o.guc=.1;K.m.koru=Math.max(K.m.koru,1.1);if(k.faz===2)K.m.can=D.CAN}yaz(g?'Meher vuruşu!':'Meher vuruşu: ikiniz de sarıldınız!',2)},
 kalkanac(k){if(AG.drb&&!M2()&&o.oyunda&&SR.canli(SU))birKez('drb','Kalkan açıkken Vur’a bas: kalkan darbesi.',2.6)},kkapi(k){kd.sars=5;titreT([40,30,80]);kd.parla=Math.max(kd.parla,.22);etk.at('halka',k.x,k.y+.05,.1,2.6,.6,{b:1});sac.at('isik',k.x,k.y+1,.8,0,40);sac.at('toz',k.x,k.y+.2,.6,0,14);yaz('Duvar ışıkta dağıldı. Gizli bir oda!',2.8)},
 kbas(k){sac.at('isik',k.x,k.y,0,0,14)},
 kparca(k){const q=KS.n;if(q<0)return;KY.parcaYaz(q,k.no);const n=KY.parcaSay(q);etk.at('halka',k.x,k.y+1,.1,2.4,.6,{b:1});etk.at('yildiz',k.x,k.y+1.1,.5,1.7,.34,{b:0});sac.at('isik',k.x,k.y+1.1,.2,0,54);kd.parla=Math.max(kd.parla,.26);titreT([20,30,60]);yaz(n>=3?'Tablet parçası: 3/3. 1 puan daha! Ağaç molada.':'Tablet parçası bulundu: '+n+'/3. 1 puan! Ağaç molada.',3.2)},
 ydikenh(k){sac.at('toz',k.x,(k.y||0)+.05,.2,0,4)},
 ydiken(k){sac.at('kivil',k.x,(k.y||0)+.3,.3,1,8);sac.at('kivil',k.x,(k.y||0)+.3,.3,-1,8);if(Math.abs(k.x-(M2()?K.m:K.a).x)<4)kd.sars=Math.max(kd.sars,2.2);birKez('ydk','Dikenler! Çekilince koş ya da üstünden zıpla.',3.2)},
 ysuh(){if(!birKez('ysu','Su kabarıyor! Kayaların üstüne çık.',3.2))birKezM('ysu','Su kabarıyor. Aragon kayaların üstüne çıkmalı.',3.2)},
 ysu(k){kd.sars=Math.max(kd.sars,3);for(let i=0;i<8;i++)sac.at('su',k.x-6+i*1.7,.3,.4,0,6)},
 ykopru(k){sac.at('isik',k.x,k.y,0,0,12)},
 gruzh(){if(!M2())birKez('grh','Rüzgâr kabarıyor…',1.6);else birKezM('grh','Tipi geliyor. Işığın yanarsa rüzgâr dokunmaz.',3)},
 gruz(){kd.sars=Math.max(kd.sars,2);titreT([20,40,20])},
 gkaya(k){if(Math.abs(k.x-(M2()?K.m:K.a).x)<26)kd.sars=Math.max(kd.sars,1.2)},
 gkayavur(k){kd.sars=8;titre([40,20,60]);sac.at('zirh',k.x,k.y+.5,.2,-1,14);sac.at('toz',k.x,k.y+.3,.2,1,12)},
 gates(k){etk.at('halka',k.x,.05,.1,2.6,.7,{b:1});sac.at('isik',k.x,1,-.5,0,40);kd.parla=Math.max(kd.parla,.16);if(M2())K.m.can=D.CAN;gucEkle(.4);yaz('Ocak hâlâ sıcak. Isındınız: can ve ışık doldu.',3)},
 gcig(){kd.sars=10;kd.hz=.8;titreT([80,40,80,40,200]);yaz('Çığ! Koş!',2.4)},
 gyuttu(k){kd.sars=12;kd.parla=Math.max(kd.parla,.9);titreT([120,60,160]);if(!o.rol||M2()){const m=K.m;Object.assign(m,{x:k.x-1.2,y:3.6,vx:0,vy:0,itme:0,koru:1.6,guvenli:k.x-1.2,gy:3.6});if(!['dus','kalk'].includes(m.d))D.gec(m,'yer')}yaz('Kar sizi yuttu, ışık çıkardı. Bu kez durma!',3)},
 gcigson(k){kd.sars=9;for(let i=0;i<5;i++)sac.at('toz',k.x-i*.8,.3,.3-i*.3,i%2?1:-1,12);yaz('Çığ dindi. Geçidin ağzı açık.',3)},
 ekaldir(){M2()?birKezM('ekd','Kayayı kaldırdı. Salmadan vur!',2.4):birKez('ekd','Kayayı kaldıran salacak: üstünden zıpla ya da kalkanla karşıla.',3.4)},
 ekaya(k){if(M2())SU.ok.push({ad:'eok',cins:SR.YUV,no:k.no,kim:k.kim,x:k.x,y:k.y,vx:k.vx,vy:k.vy,t:0,dost:0});sac.at('toz',k.x,k.y-.6,.2,Math.sign(k.vx)||1,8);kd.sars=Math.max(kd.sars,2.5)},
 surudag(){cal('kyara');yaz('Ak kurt düştü. Sürü dağılıyor!',2.6);o.sine=Math.max(o.sine,.5)},
 besin(k){kd.sars=Math.max(kd.sars,2.5);titre(14);for(let i=0;i<3;i++)sac.at('toz',k.x+k.yon*1.2,.15,-.6+i*.5,-k.yon,7);sac.at('kar',k.x+k.yon*1.2,.1,-.2,-k.yon,14)},
 bkos(k){kd.sars=Math.max(kd.sars,5);titre([40,20,40]);sac.at('kar',k.x-k.yon,.1,-.3,-k.yon,22)},
 bfren(k){kd.sars=Math.max(kd.sars,5);for(let i=0;i<4;i++)sac.at('kar',k.x+k.yon*(1+i*.4),.1,-.5+i*.3,k.yon,12)},
 bcarp(k){kd.sars=12;titre([60,20,80]);etk.at('yildiz',k.hx,1.2,.5,2,.28,{b:1})},
 gyol(k){const u=k.no?0:1;kd.sars=Math.max(kd.sars,u?13:5);titreT(u?[90,40,160]:[40,30,60]);if(u)for(let i=0;i<7;i++){sac.at('toz',k.x+(Math.random()-.4)*2.4,Math.random()*3.4,-.4,i%2?1:-1,8);sac.at('kar',k.x-.5,Math.random()*3,0,-1,10)}},ykapi(){kd.sars=6;titre([60,40,120])},
 yrun(k){etk.at('nur',k.x,1.1,-.6,1.6,.3,{b:1});sac.at('isik',k.x,1.1,-.8,0,14);titre(16)},
 yrunyok(k){kd.sars=6;sac.at('toz',k.x,.8,-.8,0,10);titre([40,30,40]);yaz(M2()?'Yanlış taş. Işığını yeniden yak, sırayı göster.':o.rol?'Yanlış taş. Meri ışık yakınca sırayı yeniden izle.':'Yanlış taş. Işıkta sırayı yeniden izle.',2.6)},
 yruncoz(k){etk.at('halka',k.x,.05,.1,3.4,.7,{b:1});sac.at('isik',k.x,1.1,-.8,0,40);kd.parla=Math.max(kd.parla,.4);titre([30,40,80]);yaz('Rünler yandı. Kapı açılıyor.',3)},
 yblok(k){sac.at('toz',k.x,k.y+.05,.6,0,3)},yblokdur(k){kd.sars=4;sac.at('toz',k.x+.8,k.y+.1,.5,0,10);yaz('Taş yerine oturdu. Üstüne çık, eşiğe tırman.',3)}};
function baslaYol(n){sessizB=1;KY.basladi([0,1,3,6][n]);basla();sessizB=0;clearTimeout(yaziZ);YZ.yu=1;hs.cf=0;yolaGir(n);baslaYolla();esikIlk()}
function odayaGir(n=1){n=+n||1;tm.sil();o.yol=0;YL=YK.yeni(0);KS=KT.yeni(-1);KY.vardi([0,2,4,5,7][n]);o.oda=n;o.kapi=-1;o.yanik=0;o.sine=o.yavas=0;S.isikAyar(n);gol2.ac(n);can.sifirla();can.dis.visible=n===2;bek.dis.visible=n===1;bogaAc(n===4);D.iskeleKir(0);D.D.tas=0;hs.bc=-1;hs.sh=0;bulY=-1;delete document.body.dataset.bulus;$('boss').firstElementChild.textContent=n===4?'Taş boğa':n===2?'Göl canavarı':'Taş bekçi';E=[n===4?BGK.boga():n===2?CK.canavar():n===3?CK.bulusma():BK.bekci()];e=E[0];if(o.rol){zorla();e.can=e.en=n===1||n===4?126:n===2?170:e.en;e.hd='a'}Object.assign(K.m,{gt:0,ger:0,yap:0});o.kub=o.yag=null;okl.length=0;agacSil();bek.sifirla();hs.fz=hs.kf=0;K.a.direnc=K.m.direnc=0;o.dusme=0;for(const[k,x]of[[K.a,[0,142.4,200.6,244.6,1153.2][n]],[K.m,[0,141,199.2,267.4,1151.6][n]]]){k.x=x;k.zz=0;k.y=AL().y;k.vx=k.vy=k.itme=0;k.yon=1;k.sol=AL().x0;k.sag=AL().x1;k.guvenli=x;k.hiz=1;k.yuz=false;D.gec(k,'yer')}K.a.can=D.CAN;K.a.celik=Math.max(K.a.celik||0,[0,.6,.85,1,1][n]);K.a.guc=1;o.guc=Math.max(o.guc,D.BASLA);K.a.kilis=0;As.dis.visible=As.kal.visible=false;for(const q of Ku)q.dis.visible=false;SU=SR.yeni();suC.sil();leke.sil();sac.p.length=0;panel(false);kd.x=n===1?144:(M2()?K.m:K.a).x;kd.y=0;kd.parla=1;A.pel.ilk=Me.ortu.ilk=true;if(n===3){K.a.sag=D.BULUS.m-3.3;K.m.sol=D.BULUS.m+3.3;K.m.yon=-1;K.m.can=D.CAN;if(M2())yaz('Tabletin ışığı söndü. Bu kez gerçekten buradasın. Yürü.',5)}}
/* ---- bir adım ---- */
function adim(dt){o.t+=dt;const a=K.a,son=o.kapi>=0,kolda=kolDa(),kaldir=!!o.rol&&meriKaldir(dt);
 const g=kaldir?{yon:0}:son?{yon:a.x<D.KAPI-.62?1:a.x>D.KAPI-.45?-1:0}:{yon:(bas.sag?1:0)-(bas.sol?1:0)||(Math.abs(joy.x)>.22?Math.sign(joy.x):0),yuk:joy.y<-.42||!!bas.zip,asa:joy.y>.75||!!bas.asa,tut:kolda&&!!bas.vur,zip:bir.zip>0,birak:!bas.zip&&joy.y>-.42,vur:!kolda&&!mYakin()&&bir.vur>0,kacin:bir.kacin>0,yar:!o.oda,kalkan:bas.kalkan||bir.kalkan>0,kb:bir.kalkan>0,hedef:e.d!=='olu'&&e.d!=='bekle'&&!D.gomulu(e)&&Math.abs(e.y-a.y)<2.6?dev(e)?{u:(BS().acik(e)??(o.oda===2?e.hx:e.x))-a.x,dev:1}:{u:e.x-a.x}:null};a.sureA=D.ASIR;agacGirdi(dt,g,a,kolda,son);
 if(son){a.hiz=.42;if(!g.yon)a.yon=1}else a.hiz=bas.sag||bas.sol||Math.abs(joy.x)<=.2?1:ic(.42,1,sik((Math.abs(joy.x)-.2)/.55));
 const tg2={it:!!g.yon||!!bas.zip||joy.y<-.3,bas:bir.vur>0||bir.zip>0};if(o.oda===3){for(const q in g)if(q!=='yon')g[q]=q==='hedef'?null:false;bosT=g.yon||bosT<0?0:bosT+dt;const git=e.faz===0&&a.x<a.sag-.05&&(g.yon>0||bosT>1.6);if(g.yon)bosT=.01;g.yon=git?1:0;a.hiz=.36}if(a.d==='boyun'&&tg2.bas)bir.vur=bir.zip=0;
 if(o.yol===3)GK.hava(YL,a,K.m,dt,o.yanik);if(o.oda===4&&e.d==='olu'&&e.st>2.4){const u=BSD.yer-a.x;for(const q in g)if(q!=='yon')g[q]=q==='hedef'?null:false;g.yon=e.st<BSD.vur+.2&&u>.05?1:0;a.hiz=u>3?1:.5;if(!g.yon)a.yon=1;a.koru=1}
 const od=a.d;D.kisiAdim(a,g,dt,olay);if(a.d==='kalkan'&&od!=='kalkan')bir.kalkan=0;if(o.oda===2&&e.d!=='olu'||o.oda===2)D.iskeleKir(CK.sert(e));
 if(a.d!==od||a.sira){for(const q of['zip','vur','kacin'])if(g[q])bir[q]=0;if(a.d!==od){if(a.d==='agr')AGC.agT=0;if(['agr','drb','kacin'].includes(a.d))bir.yv1=bir.yv2=0}}
 if(bir.isik>0&&!son&&(o.rol?cagir():isikIste()))bir.isik=0;{const kil=a.d==='yara'||a.d==='kalk'&&a.st>.7;for(const q in bir)if(!(kil&&bir[q]>0&&(q==='vur'||q==='kacin'||q==='kalkan'||q==='zip')))bir[q]-=dt}
 if(o.rol)uzakMeri();else{if(K.m.isikVer&&K.m.st>.1)isikYak();meriSar(dt);meriOkSolo(dt);o.guc=K.m.isi=D.isikDol(o.guc,dt,E.some(uyanik),o.oda===1||o.oda===2||o.oda===4);if(o.yol===3)GK.hava(YL,K.m,K.m,dt,1);const mg=meriDusun(dt);D.kisiAdim(K.m,mg,dt,(x,k)=>{if(x==='uctu')olay(x,k)})}
 D.tasAdim(dt,a.d==='cek',o.rol?[a]:[a,K.m],olay);a.tas=D.D.tas;a.zx=BL.kol+.51;{const ac=!son&&a.d==='cek'&&D.D.tas>.9&&!!K.m.yuz&&!D.D.coz;panel(ac&&!o.rol);if(ac&&o.rol)birKez('sf2','Meri yazıtın başında. Dikili taştaki çentik sırasını ona anlat.',5)}if(P.acik)birKez('sf','Dikili taştaki çentik sırasıyla işaretlere dokun.',4);if(!son&&a.x>74&&a.x<78&&!D.D.coz)birKez('zn','Zincirin yanında Tut’a bas ve bırakma.',3.4);
 {if(o.oda){if(o.oda===3){if(CK.bulusAdim(e,a,K.m,dt,olay)&&!o.bitti){araAc(5,0,()=>yolaGir(3));return}if(e.faz>1)o.yanik=2.5}else if(o.oda===2){CK.canavarAdim(e,o.rol?bekHedef():a,dt*(e.d==='buz'||e.d==='sonvur'?1:AV.zaman(e,a,o.sif)**.6),olay,a,tg2);CK.canavarKilic(a,e,olay)}else if(o.oda===4){if(e.d==='olu'){bogaSon(dt);if(o.bitti)return}else{BGK.bogaAdim(e,o.rol?bekHedef():a,dt*AV.zaman(e,a,o.sif)**.6,olay,a);e.kab=e.carpti||0;BGK.bogaKilic(a,e,olay)}}else if(e.d==='olu')e.st+=dt;else{BK.bekciAdim(e,o.rol?bekHedef():a,dt*AV.zaman(e,a,o.sif)**.6,olay,a);BK.bekciKilic(a,e,olay)}for(const w of e.dalga)if((w.k=(w.k||0)-dt)<=0){w.k=.035;if(o.oda===2)dalgaSu(w);else{sac.at('zirh',w.x,.08,.2,w.yon,2);sac.at('toz',w.x,.06,.15,w.yon,1)}}$('isik').classList.toggle('cagir',!!BS().gerek(e));if(e.d==='olu'&&(o.oda===1&&e.st>5.4||o.oda===2&&e.st>6.4)){const n=o.oda+1;araAc(n,0,()=>n===2?yolaGir(2):odayaGir(n));return}}else if(!son){KT.adim(KS,a,K.m,dt,olay,o.yanik);SR.yonet(SU,E,a,K.m,dt,olay,{rol:!!o.rol,yazit:D.D.coz});SR.sinirla(SU,a);if(!o.rol)SR.sinirla(SU,K.m);if(o.yol){yolIpucu(a);if(YK.adim(YL,a,K.m,g,dt,olay,{yanik:o.yanik,temiz:SU.bit>=SU.D.length,dalga:SR.canli(SU),bit:SU.bit})==='cik'){const n=YK.YOLLAR[o.yol].oda;if(n<4)araAc(n===2?4:7,0,()=>odayaGir(n));else{odayaGir(n);esikAc(7)}return}}AV.once(E);for(const q of E){const h=o.rol?D.hedefSec(q,a,K.m,E):a,zt=dt*AV.zaman(q,a,o.sif);if(SR.TUR[q.ad])SR.adim(SU,q,h,zt,olay,E);else D.dusmanAdim(q,h,zt,olay,E);D.kilic(a,q,olay);if(h===a)D.darbe(q,a,olay)}SR.yarCarp(a,E,olay);SR.okAdim(SU,a,a,a.yvs>0?dt*.38:dt,olay,{E,kub:o.kub&&{x:o.kub.x,r:D.KUBR},vur:olay});hedefSec()}else for(const q of E)q.st+=dt}
 if(!son){AV.sonra(a,E,dt,olay);agacAdim(dt)}kacCag(a,'kacin');if(!son)D.sinerjiAdim(E,dt,olay);if(o.rol){a.kut=Math.max(0,a.kut-dt);buyuAdim(dt);okAdim(dt)}
 // ışığın süresi ve gizli taşlar
 const oy=o.yanik;o.yanik=Math.max(0,o.yanik-dt);
 D.LEVHA.forEach(([x],i)=>{const mes=Math.abs(x-K.m.x),ac=o.yanik>0&&K.m.x>22&&(D.ISIK_SURE-o.yanik>mes*.045||o.yanik<3);let v=D.D.levha[i];const ov=v;v=sik(v+(ac?dt*2.4:-dt*2.2));if(ov<=.35&&v>.35){sac.at('isik',x,D.LEVHA[i][1],0,0,10);cal('tas');birKez('ts','Taşlar yalnız ışıkta durur. Çabuk ol.',3)}D.D.levha[i]=v});
 // yol yazıları
 if(!son&&!o.oda){if(a.x>25.4&&a.x<28)birKez('uz',o.yanik>0?'':'Boşlukta taş tozu asılı. Meri’nin ışığını iste.',3.4);if(a.x>26&&o.yanik<=0&&a.x<39)$('isik').classList.add('cagir');else if(e.zirh<=0||!uyanik(e))if(!(a.x>D.KAPI-3.6))$('isik').classList.remove('cagir');
  if(a.x>42&&a.x<46)birKez('tr','Çubuğu yukarı it: zıpla, tutun, tırman.',3.4);if(a.x>D.KAPI-3&&kapiHazir()){birKez('kp','Yazıt ışığı bekliyor.',3.4);$('isik').classList.add('cagir')}if(katIpucu(a)&&o.yanik<=0)$('isik').classList.add('cagir')}
 if(son)kapiAdim(dt)
}
function kapiAdim(dt){const t=o.kapi+=dt;S.yazi.value=sik((t-.5)/4.2);o.yanik=Math.max(o.yanik,1.5);if(t>1&&t-dt<=1)yazi('Yazıt satır satır uyanıyor.',3);if(t>4.8&&t-dt<=4.8){cal('kapi');titre([80,40,160])}if(t>4.8&&t<8)kd.sars=Math.max(kd.sars,1.6);S.yarik.material.uniforms.a.value=yum((t-5)/3.2);kd.parla=Math.max(kd.parla,yum((t-7)/2.4)*.96);if(t>9.6&&!M2())araAc(1,0,()=>yolaGir(1))}
/* ==== iki telefon ====
   Aragon'un telefonu oyunu yürütür, saniyede 30 kez durumu yollar. Meri'nin telefonu yalnız Meri'yi hareket ettirir, gerisini gelen durumdan çizer. */
let tur=0,sessizB=0,pNo=0,sonG=0,yanikT=0,cagT=0,geri=0,adT=0;const tg=new ES.Tampon(55),tm=new ES.Tampon(45),kuy=[],sim=()=>performance.now();
const ag=new Ag({durum:m=>{$('ikiY').textContent=m},bagli:ilk=>{agacYolla();if(o.rol==='aragon'){if(o.oyunda)baslaYolla();else lobi()}else{$('ikiY').textContent='Bağlandınız. Aragon oyunu başlatınca açılacak.';$('katilK').hidden=true}ekranAcik()},koptu(){if(!o.oyunda){$('ikiY').textContent='Bağlantı koptu. Yeniden bağlanıyor…';$('ikiB').hidden=true}},mesaj,hizli});
let kilit;async function ekranAcik(){try{kilit=await navigator.wakeLock.request('screen')}catch{}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&o.rol&&ag.bagli)ekranAcik()});
const say=v=>typeof v==='number'&&Number.isFinite(v);
/* gelen hızlı paketler */
function hizli(m){if(m.e!==tur||!say(m.z)||!say(m.n))return;const t=sim();
 if(M2()){if(!ES.sayilar(m.a,ES.TIP.ar)||!Array.isArray(m.d)||!m.d.every((q,i)=>q===0||ES.sayilar(q,m.o?ES.TIP.du:SUT(E[i]||{})))||!Array.isArray(m.g)||!m.g.every(say)||m.y&&!(Array.isArray(m.y)&&m.y.length<40&&m.y.every(say))||m.kt&&!(Array.isArray(m.kt)&&m.kt.length<16&&m.kt.every(say)))return;tg.ekle(m,t)}
 else if(m.o===+o.oda&&ES.sayilar(m.k,ES.TIP.me))tm.ekle(m,t)}
/* gelen sağlam mesajlar */
function mesaj(m){
 if(m.t==='ag'){KA.esAl(m.v);agacTaze();return}
 if(m.t==='ara'){if(M2()&&o.oyunda&&[1,2,3,4,5,6,7,8].includes(m.n))araAc(m.n,1);return}
 if(m.t==='esik'){if(M2()&&o.oyunda&&!o.bitti){yerAc(m.o|0,m.y|0);esikAc(m.n|0,1,m.b>0?.5:0)}return}
 if(m.t==='esikg'){esikGec(1);return}
 if(m.t==='yer'){if(M2()&&o.oyunda&&o.ara){const o1=m.o|0,y1=m.y|0;if(EZ.cik){AR.git=()=>yerAc(o1,y1);cikBit()}else{yerAc(o1,y1);if(AR.ben)tekKare()}}return}
 if(m.t==='arau'){if(!M2()&&o.ara&&m.ms>0)AR.ek2=Math.min(6e5,+m.ms);return}
 if(m.t==='arab'){if(!M2()&&o.ara){AR.es=1;araSur()}return}
 if(m.t==='dur'){if(o.oyunda&&!o.bitti){if(!m.v&&document.hidden){o.otoDur=1;ag.yolla({t:'dur',v:2})}else dur(!!m.v,m.v===2?2:1)}return}
 if(M2()){
  if(m.t==='basla'){if(!m.b||!Array.isArray(m.b.s)||m.b.s.length!==4)return;const yeni=m.e!==tur||!o.oyunda;tur=m.e;if(yeni){basla();if(Number.isInteger(m.s)&&KY.DURAK[m.s])KY.basladi(m.s);if(m.o)odayaGir(m.o);if(m.o!==3)yaz(m.o===4?'Geçidin ağzı. Boynuz saplanınca ışık oku at.':m.o===2?'Göl iskelesi. Canavarın gözü kızarınca ışık oku at.':m.o?'Mezar odası. Yumruk saplanınca ışık oku at.':'Tabletin seni ışık olup Aragon’un yanına taşıdı. Güneş: ışık yakar. Parlak ok: basılı tut, bırak, zırh söker.',5.8)}
   bul.sira=m.b.s.map(Number);bul.yer=m.b.y.map(Number);bul.adim=+m.b.a||0;bul.ipucu();bul.yazit();if([1,2,3,4,5,6,7,8].includes(m.r)){if(!o.ara)araAc(m.r,2);else if(AR.ben)ag.yolla({t:'arab'})}dur(!!m.d,1);return}
  if(m.t==='o'&&say(m.z)&&typeof m.a==='string'&&m.q&&typeof m.q==='object'){kuy.push(m);if(kuy.length>120)kuy.shift();return}
  if(m.t==='gs'){if(say(m.v)&&m.v>=0&&m.v<6)gelenGoster(m.v|0);return}
  if(m.t==='mh'){AGC.me=1.5;cal('hazir');titreT([20,30,20]);yaz('Aragon hazır. İkili’ye bas!',1.5);return}
  if(m.t==='mk'){const q=K.m;if(q.d==='dus'){q.yarim=0;D.gec(q,'kalk');cal('kalk');titreT(40)}return}
  if(m.t==='cag'){cal('hazir');titreT([30,40,30]);$('mYak').classList.add('cagir');cagT=3;yaz('Aragon ışık istiyor.',1.8)}
  return}
 if(m.t!=='y'||!o.oyunda||o.bitti||o.kapi>=0)return;const a=K.a;
 if(m.k==='yan'){isikYak();if(m.y){const q=K.m;cal('isik');kd.parla=Math.max(kd.parla,.28);sac.at('isik',q.x+q.yon*.3,q.y+1.75,-.4,0,20)}}
 else if(m.k==='at'){if([m.x,m.y,m.a,m.i].every(say)&&okl.length<30)okl.push({x:m.x,y:m.y,vx:Math.cos(m.a)*D.OK.hiz,vy:Math.sin(m.a)*D.OK.hiz,i:m.i,g:+!!m.g,t:0,uz:1,h:+!!m.h,s:+!!m.s})}
 else if(m.k==='ok'){const q=E[m.i],y=m.y>0?1:-1;if(q&&say(m.x))okGeldi(q,!!m.g,!!m.h,!!m.s,m.x,y)}
 else if(m.k==='mh'){AGC.me=1.5;if(AGC.mb>0)ikiliVur();else{cal('hazir');titreT([20,30,20]);yaz('Meri hazır. İkili’ye bas!',1.5)}}
 else if(m.k==='ol'){if(['myara','mdustu','msiyril','mkalkti'].includes(m.a))olayIc(m.a,K.m)}
 else if(m.k==='eb'){if(say(m.i))SR.okSil(SU,m.i)}
 else if(m.k==='sip'){olay('siper',{x:K.a.x,y:K.a.y,yon:K.a.yon,ad:'aragon'})}
 else if(m.k==='yag'){if(say(m.x))olay('yagmur',{x:m.x,y:K.m.y,ad:'isik'})}
 else if(m.k==='kub')olay('kubbe',{x:K.m.x,y:K.m.y,ad:'isik'});
 else if(m.k==='kut'){a.kut=D.BUYU.kut;olay('kutsa',a);if(o.oda===2&&e.d==='buz')CK.canavarIsik(e,K.m.x,olay)}
 else if(m.k==='don')o.oda?BS().don(e,olay):D.dondur(E,K.m.x,K.m.y,olay);
 else if(m.k==='iyi'){if(m.v&&!['dus','kalk'].includes(a.d)){a.can=Math.min(D.CAN,a.can+D.IYI_CAN);olay('iyilesti',a)}else if(AG.sifa)olay('sifah',{x:K.m.x,y:K.m.y,ad:'isik'})}
 else if(m.k==='kaldir'){if(a.d==='dus'){a.yarim=0;D.gec(a,'kalk');cal('kalk');sac.at('isik',a.x,a.y+.6,.2,0,30)}}
 else if(m.k==='im'){const i=bul.pan.indexOf(m.v);if(i<0||D.D.coz)return;const r=bul.bas(i);if(r==='yanlis'){cal('yanlis');a.guc=Math.max(.06,a.guc-.16);kd.sars=6;titre([40,30,40]);yazi('Yanlış işaret. Sırayı baştan göster.',2.4)}else{sac.at('isik',BL.yazit,K.m.y+2.6-bul.adim*.42,-1.3,0,12);if(r==='coz'){cal('coz');D.D.coz=true;kd.parla=Math.max(kd.parla,.45);kd.sars=4;titre([30,40,80]);yazi('Yazıt çözüldü. Taş artık düşmez.',3)}else cal('dogru'+bul.adim)}}}
function baslaYolla(){if(o.rol!=='aragon')return;tm.sil();ag.yolla({t:'basla',e:tur,o:+o.oda,d:+o.dur,r:+(o.ara||0),s:KY.durakSimdi(),b:{s:bul.sira,y:bul.yer,a:bul.adim}})}
const OA=['cins','ad','x','y','vx','vy','no','kim','kz','hx','yon','itme','st','tur','faz','agir','kenar','tepe','guvenli','oy','hy','ax','celik'];
function olayYolla(ad,k){if(k===K.m)return;const q={},r=k===K.a?'a':E.indexOf(k);for(const n of OA)if(k[n]!==undefined)q[n]=typeof k[n]==='number'?Math.round(k[n]*1e3)/1e3:k[n];ag.yolla({t:'o',z:sim(),a:ad,r,q})}
function meriIsik(){const m=K.m;if(m.isikVer&&m.st>.1){m.isikVer=false;o.yanik=D.ISIK_SURE;yanikT=sim()+500;cagT=0;kd.parla=Math.max(kd.parla,.28);sac.at('isik',m.x+m.yon*.3,m.y+1.75,-.4,0,20);titreT(18);ag.yolla({t:'y',k:'yan',y:1})}
 if(!(bir.mYak>0)||m.d!=='yer'||m.yap||m.ger>0||m.sogu>0)return;bir.mYak=0;if(o.guc<D.BED.isikok){azIsik();yaz('Işığın az. Ok vurdukça dolar.',1.4);return}
 o.guc-=D.BED.isikok;m.sogu=D.ISIK_SOGU+.9;m.gt=0;m.vx=0;const h=o.oda?(BS().acik(e)??(o.oda===2?e.hx:e.x)):o.kapi<0&&K.a.x>D.KAPI-3.6&&kapiHazir()?D.KAPI:e.d!=='olu'&&e.d!=='bekle'?e.x:m.x+m.yon;m.yon=h>m.x?1:-1;D.gec(m,'isik');cal('isik');m.isikVer=true}
function cagir(){if(cagT>sim())return true;cagT=sim()+1200;ag.yolla({t:'cag'});cal('hazir');yazi('Meri’den ışık istedin.',1.2);return true}
function gonder(n){if(!ag.bagli||n-sonG<30)return;sonG=n;const z=Math.round(sim()*10)/10,y=v=>Math.round(v*1e3)/1e3;
 if(M2()){ag.yolla({n:pNo++,z,e:tur,o:+o.oda,k:ES.paketle(K.m,ES.TIP.me)},1);return}
 const b=E[0];ag.yolla({n:pNo++,z,e:tur,o:+o.oda,h:hizi,a:ES.paketle(K.a,ES.TIP.ar),d:E.map(q=>q.d==='olu'&&q.st>(o.oda?60:4)?0:ES.paketle(q,SUT(q))),i:E.indexOf(e),g:[y(o.yanik),y(o.kapi),y(D.D.tas),+D.D.coz,...D.D.levha.map(y),+o.bitti,bul.adim,SU.no,SU.bit,y(SU.kiz)],
  y:o.yol?YK.paket(YL):0,kt:o.oda?0:KT.paket(KS),w:o.oda?[b.dalga.map(q=>[y(q.x),q.yon]),b.kaya.map(q=>[y(q.x),y(q.t),y(q.b),q.tip])]:0},1)}
/* öteki telefondan gelen Meri */
function uzakMeri(){const r=tm.bul(tm.saat(sim()));if(!r)return;ES.ac(K.m,r.a.k,r.b.k,r.u,ES.TIP.me,r.gs,hizi/2);if(r.bos>120)K.m.vx=0}
/* Meri'nin telefonu: gelen durumu şimdiki ana yerleştirir */
function dunyaAc(){const h=tg.saat(sim());
 while(kuy.length&&kuy[0].z<=h){const m=kuy.shift();if(h-m.z>1200)continue;const t=m.r==='a'?K.a:E[m.r],k=Object.assign(Object.create(t||{}),m.q);const kan=kd.kan,yak=kd.yak,sar=kd.sars;if(!YEREL_OLAY[m.a])try{olayIc(m.a,k)}catch(x){console.error(x)}o.yavas=o.sine=0;kd.kan=m.a==='dustu'?.8:kan;kd.yak=yak;kd.hz*=.4;kd.sars=Math.max(sar,kd.sars*(o.oda?.7:.4));meriOlay(m.a,k)}
 const r=tg.bul(h);if(!r)return;let{a,b,u,gs}=r;if(a.o!==b.o||a.d.length!==b.d.length){b=a;u=0}if(a.o&&a.o!==+o.oda){odayaGir(a.o);tm.sil()}{const yn=a.o?0:a.y?a.y[0]|0:0;if(yn&&yn!==(o.yol|0)&&YK.YOLLAR[yn]){yolaGir(yn);tm.sil()}if(a.y&&o.yol){YK.ac(YL,a.y);if(o.yol===3&&b.y&&b.y[0]===3){YL.t=ic(a.y[1],b.y[1],u);const N=a.y.length-2;if(a.y[N]>0&&b.y[N]>0)YL.cig=ic(a.y[N],b.y[N],u)}}if(a.kt)KT.ac(KS,a.kt)}
 if(say(a.h)&&[1,1.25,1.5,1.75,2].includes(a.h))hizi=a.h;ES.ac(K.a,a.a,b.a,u,ES.TIP.ar,gs,hizi/2);
 E.forEach((q,i)=>{if(!a.d[i]){if(SR.TUR[q.ad]||a.d[i]===0){q.d='olu';q.st=99}return}ES.ac(q,a.d[i],b.d[i]||a.d[i],u,SUT(q),gs,hizi/2);if(q.ad==='asker'||q.ad==='bas')q.T=D.askT(q)});if(!a.o&&say(a.g[9])){SU.no=a.g[9]|0;SU.bit=a.g[10]|0;SU.kiz=a.g[11]}if(E[a.i])e=E[a.i];
 const g=a.g;if(sim()>yanikT)o.yanik=g[0];if(g[1]>=0&&o.kapi<0)o.kapi=g[1];D.D.tas=g[2]+(b.g[2]-g[2])*u;D.D.coz=!!g[3];for(let i=0;i<3;i++){const v=g[4+i],ov=D.D.levha[i];if(ov<=.35&&v>.35){sac.at('isik',D.LEVHA[i][0],D.LEVHA[i][1],0,0,10);cal('tas');birKezM('ts','Taşlar ışık sönünce kaybolur. Çabuk olun.',3)}D.D.levha[i]=v}
 if(o.oda&&a.w&&E[0]){const gec=gs*u*hizi/2,y=Math.max(0,(h-a.z)/1000)*hizi/2,B=E[0],W=b.w||a.w;B.dalga=a.w[0].map(([x,yon])=>({x:x+yon*7.2*Math.min(y,.12),yon}));B.kaya=a.w[1].map(([x,t,bb,tip])=>{t+=Math.min(y,.12);const q=(t-bb)/.42;return{x,t,b:bb,tip,y:Math.max(0,t>bb?7.5*(1-q*q):7.5)}})}
 // kaybolan bir işaret basışı kalırsa yazıt öteki telefona uyar
 if(g[8]===bul.adim)adT=sim();else if(sim()-adT>1500){bul.adim=g[8]|0;bul.yazit();adT=sim()}
 if(g[7]&&!o.bitti){o.bitti=true;KY.bitti();$('sonuc').hidden=false;$('sonucY').hidden=false;$('yeniden').hidden=$('sonucH').hidden=true;$('tuslar').hidden=$('hud').hidden=true}}
/* ---- Meri'nin savaşı ----
   Okun değdiğini ve Meri'nin yaralandığını Meri'nin telefonu görür, düşmanın canını Aragon'un telefonu düşer. Böylece ikisi de gecikme hissetmez. */
const okl=[];let oklar,yayG,kubG,hale,mKal=0,bSec=0;const YEREL_OLAY={okisabet:1,oksek:1,yagmur:1,kubbe:1};
/* iki kişiye karşı düşman daha dayanıklı */
function zorla(){for(const q of E)q.can=q.en=Math.round(q.en*1.3/3)*3}
const askerSec=()=>E[3]&&E[3].ad==='asker'&&(E[3].d!=='bekle'||E[0].d==='olu')&&(E[0].d==='olu'||E[0].x<84)&&(M2()?K.m:K.a).x>84?E[3]:E[0],uyanan=m=>E.some(q=>uyanik(q)&&q.hd==='m'&&Math.abs(q.x-m.x)<4);
const mYakin=()=>!!o.rol&&!M2()&&K.m.d==='dus'&&K.a.d==='yer'&&Math.abs(K.m.x-K.a.x)<D.KALDIR_ERIM&&Math.abs(K.m.y-K.a.y)<1.5;
/* Aragon düşen Meri'yi kaldırır */
function meriKaldir(dt){if(!mYakin()||!bas.vur){mKal=0;return false}mKal+=dt/D.KALDIR_SURE;K.a.yon=K.m.x>K.a.x?1:-1;if(mKal>=1){mKal=-9;ag.yolla({t:'mk'});titre(40);sac.at('isik',K.m.x,K.m.y+.6,-.4,0,30);bir.vur=0}return true}
function bekHedef(){if(e.d==='yer'&&bSec!=='yer')e.hd=!['dus','kalk'].includes(K.m.d)&&Math.random()<.36?'m':'a';bSec=e.d;if(e.hd==='a'&&['dus','kalk'].includes(K.a.d)&&K.m.d!=='dus')e.hd='m';return e.hd==='m'?K.m:K.a}
/* iki telefonda da oynayan etkiler */
function olayMeri(ad,k){
 if(ad==='yagmur'){if(!o.yag)o.yag={x:k.x,y:k.y,t:D.BUYU.yag,v:.35,g:0};kd.parla=Math.max(kd.parla,.25);birKez('yg','Meri ok yağdırıyor!',2)}
 if(ad==='kubbe'){if(!o.kub)o.kub={x:k.x,y:k.y,t:D.BUYU.kub,s:D.BUYU.kub};etk.at('halka',k.x,k.y+.05,-.2,D.KUBR*1.1,.7);kd.parla=Math.max(kd.parla,.25);birKez('kb','Işık kubbesi: içindeyken yara almazsın.',3)}
 if(ad==='kutsa'){sac.at('isik',k.x,k.y+1.2,.2,0,46);etk.at('halka',k.x,k.y+.05,.1,1.9,.6);kd.parla=Math.max(kd.parla,.28);titre([20,30,60]);yazi('Kılıcın ışıkla yanıyor. Zırh da dayanmaz!',3)}
 if(ad==='okisabet'){const y=k.ad==='kurt'?.6:dev(k)?0:1.2,yo=k.oy||1;etk.at('nur',k.x-yo*.1,k.y+y,.5,1.3,.22,{b:1});etk.at('yildiz',k.x-yo*.1,k.y+y,.5,.55,.18,{b:0});if(k.ad==='bekci'||k.ad==='boga')sac.at('zirh',k.x,k.y,.4,-yo,8);else if(tasMi(k)){sac.at('zirh',k.x,k.y+1,.2,yo,8);sac.at('toz',k.x,k.y+.8,.1,yo,3)}else{sac.at('kan',k.x,k.y+y,.15,yo,16);if(Math.random()<.5)leke.at(k.x+yo*.4,k.y,1)}}
 if(ad==='oksek'){const y=dev(k)?0:1.25;sac.at('kivil',k.x-(k.oy||1)*.3,k.y+y,.4,-(k.oy||1),9)}
 if(ad==='myara'||ad==='mdustu'){sac.at('kan',k.x,k.y+1.1,-.35,Math.sign(k.itme)||1,30);leke.at(k.x,k.y,2);if(!M2()){kd.sars=3;if(ad==='mdustu'){yaz('Meri düştü! Yanına git, Kaldır’a basılı tut.',3.6);titreT([70,120,70,300,70,120,70])}else birKez('my','Düşman Meri’ye döndü. Onu koru!',2.4)}}
 if(ad==='mkalkti'){sac.at('isik',k.x,k.y+1,-.4,0,26);if(!M2())yaz('Meri ayakta.',1.6)}}
/* Meri'nin kendi başına gelenler: burada yaşanır, öteki telefona haber gider */
function mOlay(ad,k){ag.yolla({t:'y',k:'ol',a:ad});cal(ad);olayMeri(ad,k)}
function meriVur(ad,k){const m=K.m;if(ad!=='yara'&&ad!=='dustu')return;if(m.isT&&m.gt>0&&ad==='yara')bir.mIs=.9;m.gt=m.ger=0;m.yap=0;gucEkle(.06);kd.sars=8;kd.kan=ad==='dustu'?1.2:1;titreT(ad==='dustu'?[70,50,120]:45);mOlay(ad==='yara'?'myara':'mdustu',k);if(ad==='dustu')dusSay();if(ad==='dustu')yaz('Düştün. Aragon seni kaldırabilir.',2.8);else birKezM('kc','Sana da saldırıyorlar. Kaçın ya da dondur.',2.8)}
/* kaçmanın tam anında düğme parlar */
const kcS={};function kacCag(k,id){const v=!!o.oda&&k.tehT>0&&!(k.siyr>0)&&!(k.koru>0)&&k.d!=='hava';if(kcS[id]!==v){kcS[id]=v;$(id).classList.toggle('simdi',v)}}
function meriTehlike(){const m=K.m;if(o.kub&&Math.abs(m.x-o.kub.x)<D.KUBR)m.koru=Math.max(m.koru,.15);if(o.kapi>=0)return;
 const f=(ad,k)=>{if(ad==='siyrildi'){cal('siyrildi');mOlay('msiyril',k);return}meriVur(ad,k)};
 if(o.oda){if(e.d.endsWith('hazir'))e.siyir=0;BS().darbe(e,m,f);kacCag(m,'mKac')}else for(const q of E){if(q.d==='hazir')q.vurdu=false;if(q.hd==='m'){if(SR.siper(K.a,m,q)){if(q.d==='saldir'&&!q.vurdu&&Math.abs(q.x-m.x)<2.1){q.vurdu=true;ag.yolla({t:'y',k:'sip'});gucEkle(.03)}}else D.darbe(q,m,f)}}}
/* ---- yay ---- */
const govde=q=>q.ad==='kurt'?.55:q.ad==='canavar'?q.hy+.1:q.ad==='bekci'?(q.d==='sapli'?.9:q.d==='diz'?1.4:2.3):q.ad==='boga'?(q.d==='diz'?.9:q.d==='sapli'?1.3:1.7):q.ad==='kurt'&&q.alfa?.75:1.2,govX=q=>q.ad==='canavar'?q.hx:q.ad==='bekci'?(BK.acik(q)??q.x):q.ad==='boga'?(BGK.acik(q)??q.x+q.yon*.9):q.x;
function nisan(){const m=K.m,yn=(bas.sag?1:0)-(bas.sol?1:0)||(Math.abs(joy.x)>.3?Math.sign(joy.x):0)||m.yon;let en=-1,u=1e9;E.forEach((q,i)=>{if(q.d==='olu'||D.gomulu(q)||gizli(q)||dev(q)&&BS(q).yok(q))return;const dx=govX(q)-m.x,uz=Math.abs(dx);if(uz>D.OK.erim||Math.abs(q.y-m.y)>4.2||q.d==='bekle'&&dx*yn<0)return;const p=uz+(dx*yn<0?2.2:0)+(q.d==='bekle'?5:0)-(q.hd==='m'?.8:0)+(D.onKalkan(q,m.x)?4:q.cins===1?-2:q.d==='boru'?-3:0);if(p<u){u=p;en=i}});return en}
function okTut(dt){const m=K.m;m.atT=Math.min(9,m.atT+dt);m.okS=Math.max(0,m.okS-dt);if(!bas.mIs)m.gk=0;
 if(!['yer','hava'].includes(m.d)||m.yap){if(m.isT&&m.gt>0&&!m.yap)bir.mIs=.8;m.gt=m.ger=0;return}
 if((bir.mIs>0||bas.mIs&&!m.gk||bir.mOk>0||bas.mOk)&&m.gt<=0&&m.okS<=.06){m.isT=bir.mIs>0||bas.mIs&&!m.gk;if(m.isT&&o.guc<D.BED.isikok){bir.mIs=0;m.gk=1;azIsik();if(!birKezM('az','Işığın bitti. Hızlı ok vurdukça dolar.',2.6))yaz('Işığın az. Ok vurdukça dolar.',1.2);if(!(bir.mOk>0||bas.mOk))return;m.isT=false}bir.mIs=bir.mOk=0;m.gt=1e-4;if(m.atT>1.25)cal('yaykur')}
 if(m.gt<=0)return;const i=nisan(),q=E[i];
 if(m.isT){const og=m.ger;if(m.gt<=.14&&m.gt+dt>.14)cal('ger');m.gt+=dt;m.ger=sik((m.gt-.14)/D.OK.ger);if(o.guc<D.BED.isikok){m.gt=m.ger=0;m.gk=1;azIsik();return}if(m.ger>=1&&og<1){cal('gerdi');titreT(16);sac.at('isik',m.x+m.yon*.45,m.y+1.4,-.4,0,10)}}
 // nişan hep en uygun düşmana döner; düşman yoksa düz
 const kapi=!q&&!o.oda&&K.a.x>D.KAPI-3.6&&kapiHazir();if(q||kapi){const tx=q?govX(q):D.KAPI,ty=q?q.y+govde(q):D.KY+2.2;m.yon=tx>m.x?1:-1;const h=Math.max(-.85,Math.min(.85,Math.atan2(ty-m.y-1.36,Math.max(.5,Math.abs(tx-m.x)-.5))));m.nis+=(h-m.nis)*Math.min(1,dt*(m.ger>0?16:60))}else m.nis*=Math.exp(-12*dt);
 if(m.isT&&m.ger<1)return;
 const g=m.isT&&m.ger>=1;if(g){o.guc=sik(o.guc-D.BED.isikok);m.gk=1}m.gt=m.ger=0;m.atT=0;m.okS=(g?.42:D.OK.sogu*(AG.ucok?1.2:1))*(SR.sirtta(K.a,m)?.6:1);const c=Math.cos(m.nis),x=m.x+m.yon*c*.75,y=m.y+1.36+Math.sin(m.nis)*.75,ac=m.yon>0?m.nis:Math.PI-m.nis,r=v=>Math.round(v*1e3)/1e3;
 okl.push({x,y,vx:Math.cos(ac)*D.OK.hiz,vy:Math.sin(ac)*D.OK.hiz,i,g:+g,t:0,uz:0});ag.yolla({t:'y',k:'at',x:r(x),y:r(y),a:r(ac),i,g:+g});if(!g)ucOk(i,x,y,ac);cal(g?'isikok':'okat');titreT(g?22:8);
 if(g){m.vx-=m.yon*1.2;kd.sars=Math.max(kd.sars,2.4);kd.parla=Math.max(kd.parla,.22);sac.at('isik',x,y,-.4,m.yon,14);o.yanik=D.ISIK_SURE;yanikT=sim()+500;ag.yolla({t:'y',k:'yan'});$('mYak').classList.remove('cagir');cagT=0}}
/* okların uçuşu: iki telefonda da çizilir, değdiğini yalnız Meri'ninki bildirir */
function okAdim(dt){let j=0;for(const k of okl){k.t+=dt;if(k.g&&!k.s&&!k.sk&&AG.seken)sekenBak(k);const q=E[k.i];let bit=k.t>.75;if(q&&q.d!=='olu'&&!D.gomulu(q)){const dx=govX(q)-k.x,dy=q.y+govde(q)-k.y,u=Math.hypot(dx,dy);if(u<Math.max(.5,D.OK.hiz*dt*1.05)){bit=true;if(!k.uz)okDegdi(k,q);if(k.g&&!k.s&&AG.isok===1&&(k.dn|0)<2){(k.dl||=[]).push(k.i);const s=AV.delSira(E,k,govX(q));if(s>=0){k.dn=(k.dn|0)+1;k.i=s;k.t=0;bit=false;sac.at('isik',k.x,k.y,-.1,k.vx>0?1:-1,8)}}}else{const h=Math.min(1,dt*22);k.vx+=(dx/u*D.OK.hiz-k.vx)*h;k.vy+=(dy/u*D.OK.hiz-k.vy)*h}}k.x+=k.vx*dt;k.y+=k.vy*dt;if(!bit)okl[j++]=k}okl.length=j}
function okDegdi(k,q){if(!o.rol){const y=k.vx>0?1:-1;if(q.zirh>0&&!k.g&&!dev(q))olay('oksek',q);else okGeldi(q,!!k.g,!!k.h,!!k.s,k.x,y);return}const y=k.vx>0?1:-1,bk=dev(q),onk=D.onKalkan(q,q.x-y),yum=bk?BS(q).yum(q):!(q.zirh>0)&&!onk;ag.yolla({t:'y',k:'ok',i:k.i,g:k.g,h:k.h|0,s:k.s|0,y,x:Math.round(govX(q)*100)/100});const w={ad:q.ad,x:bk?govX(q)-y*.4:q.x,y:bk?k.y:q.y,oy:y};
 if(yum){cal(k.g?'isikisabet':'okisabet');olayMeri('okisabet',w);gucEkle(k.h||k.s?.015:.05);titreT(k.g?26:10);if(k.g){kd.sars=Math.max(kd.sars,4);etk.at('yildiz',w.x-y*.1,k.y,.6,1,.22,{b:1})}}
 else if(onk){cal('oksek');sac.at('kivil',w.x-y*.3,w.y+1.2,.4,-y,8);etk.at('kalkan',w.x-y*.4,w.y+1.15,.5,.9,.2,{b:2});birKezM('kln','Kalkanı önde, ok geçmiyor. Aragon onu kendine çevirsin, sırtından vur!',3.6)}
 else if(!k.g){cal('oksek');olayMeri('oksek',w);if(!bk)sac.at('zirh',w.x-y*.25,w.y+1.25,.4,-y,5);gucEkle((bk?.025:.012)*(k.h?.4:1));birKezM(q.ad==='canavar'?'pul':bk?'tso':'zro',q.ad==='canavar'?'Pullar ok tutmuyor. Gözü kızarınca ışık oku at.':bk?'Taş ok tutmuyor. Yumruk saplanınca ışık oku at.':'Zırh çatlıyor, vurmaya devam! Işık oku tek vuruşta söker.',3.4)}}
/* ---- büyüler ---- */
function gucEkle(v){const e0=o.guc;o.guc=sik(o.guc+v);if(!M2())return;if(o.guc>=D.BUYEN&&e0<D.BUYEN){cal('gucdol');titreT([20,40,20]);birKezM('bd','Işığın büyüye yetiyor. Büyü’ye bas, birini seç.',3.4)}}
let secZ;function secim(v){clearTimeout(secZ);$('tuslar').classList.toggle('secim',v);for(const q of['mB1','mB2','mB3','mDon','mKac','mIyi']){bas[q]=false;bir[q]=0;$(q).classList.remove('bas')}if(v)secZ=setTimeout(()=>secim(false),4200)}
function buyuAdim(dt){const a=K.a,h=!M2();
 if(o.yag){const y=o.yag;y.t-=dt;y.v-=dt;if(h&&y.v<=0&&y.t>0){y.v=.26;if(o.oda){if(BS().yum(e))BS().ok(e,false,BS().acik(e),y.x>e.x?-1:1,olay)}else D.yagmurVur(E,y.x,olay)}if(y.t<=0)o.yag=null}
 if(o.kub){const k=o.kub;k.t-=dt;if(h&&Math.abs(a.x-k.x)<D.KUBR&&Math.abs(a.y-k.y)<2.4)a.koru=Math.max(a.koru,.15);if(h)D.kubbeIt(E,k,dt);if(o.oda&&h){const n=e.dalga.length;e.dalga=e.dalga.filter(d=>Math.abs(d.x-k.x)>D.KUBR);if(e.dalga.length<n)k.v=.5}if(k.t<=0)o.kub=null}}
function savasCiz(dt,t){for(const k of okl)oklar.koy(k.x,k.y,k.g?-.30:-.34,Math.atan2(k.vy,k.vx),k.g?2.1:1.35,k.g?.24:.13,k.g,Math.min(1,k.t*30+.3));
 if(o.yag){const y=o.yag;for(let i=0;i<22;i++){const f=((D.BUYU.yag-y.t)*1.9+i*.6180)%1,no=Math.floor((D.BUYU.yag-y.t)*1.9+i*.6180),r=Math.abs(Math.sin((i*12.9+no*7.7))*43758.5)%1,x=y.x+(r-.5)*6.2,z=((r*7.3)%1-.5)*1.6,zm=D.zemin(x),yy=(zm>-50?zm:y.y)+7.5*(1-f);if((D.BUYU.yag-y.t)*1.9+i*.6180<.6180*i+.05)continue;oklar.koy(x+(1-f)*1.1,yy,z,-Math.PI/2-.146,1.7,.17,1,sik(y.t*4));if(f>.93&&Math.random()<dt*24)sac.at('isik',x,yy+.15,z,0,3)}}
 kubG.guncelle(o.kub,dt,D.KUBR);agacCiz(dt);}
function kilicIsi(dt,t){const kt=Math.max(K.a.kut>0?Math.min(1,K.a.kut*2):0,K.a.kilis>0?Math.min(1,K.a.kilis*2.5):0);A.kilic.children[0].material.userData.u.uParla.value=kt*(.78+.16*Math.sin(t*19));if(kt&&A.kilic.visible&&Math.random()<dt*60){A.uc(p1,.25+Math.random()*.65);sac.at('isik',p1.x,p1.y,p1.z-.1,0,1)}}
/* Meri'ye düşen yazılar ve titreşimler */
function meriOlay(ad,k){const I=$('mIs').classList;
 if(ad==='gordu')birKezM('gr','Asker! Zırhını ışık oku söker: basılı tut, bırak.',3.4);
 if(ad==='cinla'){I.add('cagir');birKezM('zr','Zırh kılıç tutmuyor. Işık okunu bırak.',3)}
 if(ad==='zirhac'){I.remove('cagir');yaz('Zırhını açtın!',1.8);titreT([20,30,40]);gucEkle(.06)}
 if(ad==='isabet')gucEkle(.018);if(ad==='agirisabet')gucEkle(.05);if(ad==='oldu'&&!SR.TUR[k.ad])gucEkle(.12);if(ad==='bkol'||ad==='byara')gucEkle(.03);
 if(ad==='dondu')titreT(20);
 if(ad==='isaret')birKezM('iz','Işığın düşmanda kaldı. Aragon sönmeden vurursa patlar!',3);
 if(ad==='patlama'||ad==='buzkir'){gucEkle(.12);titreT([30,20,70]);yaz(ad==='buzkir'?'Buzunu kılıç kırdı!':'Işık ve kılıç birleşti!',1.6)}
 if(ad==='tamzaman'){gucEkle(.17);titreT(24);if(!birKezM('tz','Aragon tam zamanında karşıladı. Işığın arttı!',2.4))yaz('Tam zamanında!',1.1)}if(ad==='karsila')gucEkle(.05);
 if(ad==='yara'&&K.a.can<=4)birKezM('iy','Aragon yaralandı. Yaklaş, İyileştir’e bas.',3.2);
 if(ad==='dustu'){yaz('Aragon düştü! Yanına git, Kaldır’a basılı tut.',3.6);titreT([70,120,70,300,70,120,70])}
 if(ad==='kalkti')yaz('Aragon ayakta.',1.6);
 if(ad==='iyilesti')titreT(18);
 if(ad==='kgordu')birKezM('kg','Kurtlar! Atıldıklarında vurursan havada düşerler.',3.2);
 if(ad==='havada'&&k.oy)yaz('Havada vurdun!',1.5);
 if(ad==='cek')birKezM('ck','Aragon taşı kaldırıyor. Altından geç.',3);
 if(ad==='yoruldu')yaz('Aragon’un gücü bitti. Biraz bekle.',2.4);
 if(ad==='buyan'){titreT([80,60,160]);yaz(o.oda===4?'Taş boğa uyandı. Boynuzu saplanınca ışık oku at.':'Taş bekçi uyandı. Yumruğu saplanınca ışık oku at.',3.8)}
 if(ad==='bvur')birKezM('bv',o.oda===4?'Boynuzu saplandı. Işık oku!':'Yumruk saplandı. Işık oku!',2.4);
 if(ad==='bisik'){titreT([20,30,50]);yaz('Taş yumuşadı. Şimdi her ok işler!',2.2);gucEkle(.06)}
 if(ad==='bdiz')yaz(o.oda===4?'Diz çöktü! Ensesine ok yağdır!':'Diz çöktü! Göğsüne ok yağdır!',2.2);
 if(ad==='byikil'){titreT([120,60,240]);if(o.oda!==4)yaz('Taş bekçi yıkıldı. Tünelin ucunda göl var.',4)}
 if(ad==='ckukre'){titreT([120,40,200]);yaz('Gözü kızarınca ışık oku at: kör olur, yere düşer.',4.2)}
 if(ad==='chazir'){if(k.tur==='cak'){titreT([20,30,20]);birKezM('cc','Şimdi! Işık oku!',2.6)}if(k.tur==='dal')yaz('Daldı. Gölgeyi yalnız sen görüyorsun. Aragon’u uyar!',3)}
 if(ad==='ckor'){titreT([20,30,40]);yaz('Tam gözünden!',1.6);gucEkle(.12)}
 if(ad==='cyat')yaz('Yere serildi! Ok yağdır!',2.2);if(ad==='cyara')gucEkle(.03);
 if(ad==='cfirla')birKezM('cf','Havadayken gözü açık: ışık oku!',2.4);
 if(ad==='cdalga')birKezM('cg','Dalga! Kaçın ya da kubbe kur.',2.6);
 if(ad==='ckalk'&&k.faz===2)yaz('Fırtına! İskele kırılıyor.',2.8);
 if(ad==='ctut'){titreT([160,60,160]);yaz('Aragon ağzında! Dondur ya da ışık oku at!',5)}
 if(ad==='cbuz')yaz('Dondurdun! Aragon boynuna tırmanıyor.',3);
 if(ad==='ctepe'&&!k.kutlu)yaz('Kılıcını kutsa: ışık oku at!',4.5);
 if(ad==='ckutlu')yaz('Kılıcı senin ışığınla yanıyor.',2.6);
 if(ad==='cbat')yaz('Canavar göle gömüldü.',3)}
/* dondurma, iyileştirme ve büyük büyüler aynı duruşu kullanır */
const BUY={mB1:'yag',mB2:'kub',mB3:'kut'};
function gucKullan(ad){const m=K.m,a=K.a;if(m.sg[ad]>0){if(m.sg[ad]<=.45)return false;azIsik();yaz((ad==='don'?'Dondur':ad==='iyi'?'İyileştir':'Büyü')+' dinleniyor.',1);return true}if(m.d!=='yer'||m.yap)return false;let h=m.x+m.yon;if(o.guc<D.BED[ad]&&!(ad==='don'&&e.d==='tut')){azIsik();yaz('Işığın yetmiyor. Ok vurdukça dolar.',1.5);return true}
 if(ad==='don'){const q=o.oda?(BS().donMu(e)?e:null):D.donHedef(E,m.x,m.y);if(!q){yaz('Yakında dondurulacak düşman yok.',1.6);return true}h=o.oda===2?e.hx:q.x}
 if(ad==='iyi'){const yk=Math.abs(a.x-m.x)<=D.IYI_ERIM&&Math.abs(a.y-m.y)<=2.2;m.iyV=+(yk&&a.can<D.CAN);if(!m.iyV&&m.can>=D.CAN){yaz(a.can<D.CAN?'Aragon’a yaklaş.':'İkinizin de canı tam.',1.4);return true}if(m.iyV)h=a.x}
 if(ad==='yag'){if(o.oda&&!BS().yum(e)){yaz(o.oda===2?'Canavar yere serilince yağdır.':o.oda===4?'Taş ok tutmaz. Boynuz yumuşayınca ya da diz çökünce yağdır.':'Taş ok tutmaz. Yumruk yumuşayınca ya da diz çökünce yağdır.',2.6);return true}const i=nisan();m.yagX=i>=0?govX(E[i]):m.x+m.yon*4;h=m.yagX}
 m.yon=h>m.x?1:-1;m.vx=0;m.yap=ad;D.gec(m,'isik');cal(ad==='don'?'don':ad==='iyi'?'toplan':'isik');return true}
function gucAdim(dt){const m=K.m,a=K.a;for(const n in m.sg)m.sg[n]=Math.max(0,m.sg[n]-dt);
 // düşen Aragon'u kaldırma: basılı tutulur
 if(a.d==='dus'){if(bas.mIyi&&Math.abs(a.x-m.x)<D.KALDIR_ERIM&&Math.abs(a.y-m.y)<1.5&&['yer','isik'].includes(m.d)){m.vx=0;m.yon=a.x>m.x?1:-1;if(m.d!=='isik')D.gec(m,'isik');m.st=.4;m.yap='kaldir';m.kal+=dt/D.KALDIR_SURE;if(m.kal>=1&&!m.kalG){m.kalG=1;ag.yolla({t:'y',k:'kaldir'});titreT(40);cal('kalk')}}
   else{if(bir.mIyi>0&&Math.abs(a.x-m.x)>=D.KALDIR_ERIM){yaz('Aragon’un yanına git.',1.4);bir.mIyi=0}m.kal=0;if(m.yap==='kaldir'){m.yap=0;if(m.d==='isik')D.gec(m,'yer')}}}
 else{m.kal=0;m.kalG=0;if(m.yap==='kaldir'){m.yap=0;if(m.d==='isik')D.gec(m,'yer');bir.mIyi=0}
  if(bir.mBu>0){bir.mBu=0;if(o.guc>=D.BUYEN)secim(!$('tuslar').classList.contains('secim'));else {azIsik();yaz('Büyü için ışık az. Ok vurdukça dolar.',1.5)}}
  if(o.guc>=D.BUYEN)for(const b in BUY)if(bir[b]>0&&gucKullan(BUY[b])){bir[b]=0;if(m.yap)secim(false)}
  for(const[d,n]of[['mDon','don'],['mIyi','iyi']])if(bir[d]>0&&gucKullan(n))bir[d]=0}
 if(m.yap&&m.yap!=='kaldir'){if(m.d!=='isik')m.yap=0;else if(m.st>.05&&!m.ver){m.ver=1;const n=m.yap,R=v=>Math.round(v*100)/100;sac.at('isik',m.x+m.yon*.3,m.y+1.75,-.4,0,20);kd.parla=Math.max(kd.parla,.2);o.guc=sik(o.guc-D.BED[n]);
   if(n==='don'){m.sg.don=D.DON_SOGU;ag.yolla({t:'y',k:n});kd.parla=Math.max(kd.parla,.3);titreT(22);etk.at('halka',m.x+m.yon*1.6,m.y+.05,.1,2.4,.45)}
   else if(n==='iyi'){m.sg.iyi=D.IYI_SOGU;m.can=Math.min(D.CAN,m.can+D.IYI_CAN);ag.yolla({t:'y',k:n,v:m.iyV});titreT(18);sac.at('isik',m.iyV?a.x:m.x,m.y+1,.2,0,26)}
   else{titreT([30,30,60]);const q=n==='yag'?{x:m.yagX,y:m.y}:n==='kub'?{x:m.x,y:m.y}:a;ag.yolla({t:'y',k:n,x:R(q.x)});if(n!=='kut'){olayMeri(n==='yag'?'yagmur':'kubbe',q);cal(n==='yag'?'yagmur':'kubbe')}else yaz('Aragon’un kılıcını kutsadın.',2)}}
  else if(m.st>.46){m.yap=0;D.gec(m,'yer')}}if(!m.yap)m.ver=0}
function adimM(dt){o.t+=dt;const m=K.m,a=K.a,son=o.kapi>=0&&!o.oda;let g={yon:0};m.yuz=false;m.hiz=1;if(o.oda===2)D.iskeleKir(CK.sert(e));
 if(o.oda===3){const y=(bas.sag?1:0)-(bas.sol?1:0)||(Math.abs(joy.x)>.22?Math.sign(joy.x):0);bosT=y?.01:bosT+dt;g.yon=e.faz===0&&m.x>m.sol+.05&&(y<0||bosT>1.6)?-1:0;m.hiz=.36;if(!g.yon)m.yon=-1;D.kisiAdim(m,g,dt,()=>{});for(const q in bir)bir[q]=0;return}
 if(son){const u=D.KAPI-1.5-m.x;m.hiz=Math.abs(u)>1?.92:.5;if(Math.abs(u)>.15)g.yon=u>0?1:-1;else m.yon=1}
 else{g={yon:(bas.sag?1:0)-(bas.sol?1:0)||(Math.abs(joy.x)>.22?Math.sign(joy.x):0),yuk:joy.y<-.42||!!bas.zip,asa:joy.y>.75||!!bas.asa,zip:bir.zip>0,birak:!bas.zip&&joy.y>-.42};g.kacin=bir.mKac>0;m.hiz=(bas.sag||bas.sol||Math.abs(joy.x)<=.2?1:ic(.42,1,sik((Math.abs(joy.x)-.2)/.55)))*(m.ger>0?.5:1.05);
  if(!o.oda&&g.yon>0&&m.x>a.x+11){g.yon=0;birKezM('bk','Çok uzaklaştın. Aragon’u bekle.',2)}meriIsik();gucAdim(dt)}
 const yz=!son&&!o.oda&&a.d==='cek'&&D.D.tas>.9&&!D.D.coz&&bul.adim<4&&m.x>BL.tas+1.15&&Math.abs(m.x-BL.yazit)<1.7&&m.d==='yer'&&!uyanan(m);if(yz){g={yon:0};m.vx=0;m.gt=m.ger=0;m.x+=(BL.yazit-m.x)*Math.min(1,dt*7);m.yuz=true;birKezM('sf','Sırayı yalnız Aragon görüyor. O gösterdikçe yanan işareti bul, ona dokun.',5.5)}panel(yz);
 const od=m.d;m.bekler=a.d==='dus'?3:6;const nYon=m.yon;if(o.yol===3)GK.hava(YL,m,m,dt,o.yanik);if(o.oda===4&&e.d==='olu'&&e.st>2.4){const q=BSD.yer-1.6-m.x;g={yon:Math.abs(q)>.3&&e.st<BSD.sur?Math.sign(q):0};m.ger=m.gt=0;m.koru=1;if(!g.yon)m.yon=1}D.kisiAdim(m,g,dt,(x,k)=>{if(['zipla','tutun','tirman','in','kacin'].includes(x)){cal(x);if(x==='kacin'){bir.mKac=0;sac.at('toz',k.x,k.y+.08,.1,-k.yon,9)}}if(x==='kalkti')mOlay('mkalkti',k);if(x==='uctu'){cal('uctu');titreT(50);sac.at('isik',k.guvenli,D.zemin(k.guvenli)+1,0,0,18);yaz('Boşluğa düştün. Işık seni geri getirdi.',2)}});if(m.d!==od&&g.zip)bir.zip=0;if((m.ger>0||m.atT<.28)&&['yer','hava'].includes(m.d))m.yon=nYon;if(!son&&!yz&&!(o.oda===4&&e.d==='olu'))okTut(dt);o.guc=m.isi=D.isikDol(o.guc,dt,E.some(uyanik),o.oda===1||o.oda===2||o.oda===4);buyuAdim(dt);okAdim(dt);if(!son)agacAdim(dt);meriTehlike();if(!o.oda){SR.sinirla(SU,m);if(o.yol&&YK.YOLLAR[o.yol].run&&!YL.coz&&Math.abs(m.x-YK.YOLLAR[o.yol].run.xs[0])<7)birKezM('yr'+o.yol,'Dikili taşlara yaklaş, Işık’a bas: sıra senin ışığında görünür. Aragon o sırayla vuracak.',5.5);SR.okAdim(SU,m,a,AGC.yv>0?dt*.38:dt,(ad,k)=>{if(ad==='eokyok'){ag.yolla({t:'y',k:'eb',i:k.no});olayIc(ad,k)}else if(ad==='siyrildi'){cal('siyrildi')}},{vur:(ad,k)=>meriVur(ad,k)})}D.tasIt([m],dt);for(const q in bir)bir[q]-=dt;if(son)kapiAdim(dt);
 // çok geride kalırsa Aragon'un yanına döner
 if(!o.oda&&!son&&a.x-m.x>16&&a.d==='yer'&&m.d!=='dus'){geri+=dt;if(geri>1.6){geri=0;m.x=a.x-1.4;m.y=Math.max(D.zemin(m.x),0);if(D.zemin(m.x)<-50){m.x=a.x;m.y=a.y}m.vx=m.vy=0;m.guvenli=m.x;D.gec(m,'yer');sac.at('isik',m.x,m.y+1,-.4,0,24);yaz('Işığın seni Aragon’un yanına getirdi.',2)}}else geri=0;
 // kendi yazıları ve düğme çağrıları
 cagT=Math.max(0,cagT-dt);let c=false,ci=cagT>0;if(o.oda)c=!!BS().gerek(e);else if(!son){if(e.zirh>0&&uyanik(e)&&(YZ.mzr||e.hd==='m'))c=true;if((a.x>25.4&&a.x<39||m.x>24.5&&m.x<39&&a.x>=39)&&o.yanik<=0){ci=true;birKezM('uz','Boşlukta taş tozu asılı. Işık’a bas.',3.6)}if(a.x>D.KAPI-3.4&&m.x>D.KAPI-6&&kapiHazir()){ci=true;birKezM('kp','Yazıt ışık bekliyor. Işık’a bas.',3)}
  if(m.x>42&&m.x<46)birKezM('tr','Çubuğu yukarı it: zıpla, tutun, tırman.',3.2);if(m.x>61.5&&m.x<65)birKezM('ko','Uçurumda ışıktan bir yolun var. Yürü.',3.2);if(!D.D.coz&&m.x>74&&m.x<82&&a.d!=='cek')birKezM('zn','Aragon zinciri çekince bu taş kalkacak.',3.2);if(m.x>84&&!D.D.coz&&a.d==='cek')birKezM('yt','Yazıtın başında dur.',2)}
 if(!o.oda&&!son&&katIpucu(m)&&o.yanik<=0)ci=true;
 $('mIs').classList.toggle('cagir',c&&!(m.ger>0));$('mYak').classList.toggle('cagir',ci&&!m.isikVer);
 if(o.oda)for(const w of e.dalga){if(o.oda===2){dalgaSu(w);continue}sac.at('toz',w.x,.06,.15,w.yon,1);if(Math.random()<.4)sac.at('zirh',w.x,.08,.2,w.yon,1)}}
/* ---- göl: etkiler ve yazılar ---- */
let bosT=0,bulY=-1;
const su=(x,y,n,yon=0,z=.2)=>{for(let i=0;i<3;i++)sac.at('su',x+(Math.random()-.5)*1.2,y,z+(Math.random()-.5)*1.4,yon||(i-1),n/3|0)};
function dalgaSu(w){sac.at('su',w.x-w.yon*.3,.62,.4,w.yon,2);sac.at('su',w.x,.25,.5,-w.yon,2);sac.at('toz',w.x-w.yon*.6,.1,.4,-w.yon,1)}
function olayGol(ad,k){const x=k.hx??k.x,y=k.hy??1;
 if(ad==='cuyan'){kd.sars=5;titre([80,60,160]);su(k.x,-.8,30,0,-3);yazi('Suyun altında bir şey dönüyor.',2.4)}
 if(ad==='ckukre'){kd.sars=11;kd.hz=.8;titre([120,40,200]);gol2.hf=Math.max(gol2.hf,.15);setTimeout(()=>birKez('c0',o.rol?'Göl canavarı! Gözü kızarınca Meri ışık oku atsın.':'Göl canavarı! Gözü kızarınca ışık iste.',3.8),900)}
 if(ad==='chazir'){titre(16);birKez('c'+k.tur,{cak:'Başını kaldırdı: çakacak. Düğme parlayınca kaçın!',tara:'Boynuyla süpürecek: üstünden zıpla.',dal:o.rol?'Daldı! Nereden çıkacağını yalnız Meri görür. Sor!':'Daldı! Işık iste, gölgesini gör.',dalga:'Dalga geliyor: üstünden zıpla ya da düğme parlayınca kaçın.'}[k.tur],3.4)}
 if(ad==='cvur'){kd.sars=13;titre([70,20,40]);etk.at('halka',x,.06,.1,3.0,.55);for(const q of[1,-1]){sac.at('zirh',x,.2,.3,q,13);sac.at('toz',x,.1,.2,q,12)}su(x,-.2,14)}
 if(ad==='ccek')su(x,.1,8);
 if(ad==='ckor'){sac.at('isik',x,y+.1,.3,0,44);kd.parla=Math.max(kd.parla,.4);o.sine=.35;titre([20,30,50]);kd.yak=Math.max(kd.yak,.4);$('isik').classList.remove('cagir')}
 if(ad==='cyat'){kd.sars=12;etk.at('halka',x,.06,.1,3.2,.6);for(const q of[1,-1])sac.at('toz',x,.1,.3,q,18);su(x,-.1,16);titre([60,40,120]);yazi('Baş yere serildi! Birlikte vurun!',2.2)}
 if(ad==='ckalk'){kd.sars=9;titre([90,40,120]);kd.hz=.6;su(k.x,-.8,24,0,-3);const f=k.faz;if(f&&hs.cf!==f){hs.cf=f;gol2.hf=f===1?.35:1;setTimeout(()=>yazi(f===1?'Canavar yaralandı. Artık dalacak.':'Fırtına! İskele dayanmıyor.',2.8),700)}}
 if(ad==='ckir'){kd.sars=16;titre([140,40,140]);kd.parla=Math.max(kd.parla,.55);cal('gokgur');for(const[p,q]of D.GOL.del){const m=(p+q)/2;sac.at('zirh',m,.2,.3,1,22);sac.at('zirh',m,.2,.3,-1,22);su(m,-.4,30)}setTimeout(()=>birKez('ckr','Tahtalar koptu. Boşlukların üstünden zıpla.',3),2600)}
 if(ad==='ctara')kd.sars=4;
 if(ad==='cdal'){su(x,-.6,60,0,-3);kd.sars=6;etk.at('halka',x,-.9,-3,3.4,.8)}
 if(ad==='ckabar'){titre([30,20,30,20,30]);for(const q of[1,-1])sac.at('toz',k.ax,.08,.2,q,10);su(k.ax,-.1,12)}
 if(ad==='cfirla'){kd.sars=15;titre([120,30,60]);su(k.ax,.1,90);su(k.ax,.6,40);sac.at('zirh',k.ax,.3,.3,1,16);sac.at('zirh',k.ax,.3,.3,-1,16);etk.at('halka',k.ax,.07,.1,3.4,.6)}
 if(ad==='cdalga'){kd.sars=5;su(x,-.2,40);if(!M2()&&k.faz>1)birKez('cd2','İkinci dalga arkandan gelir.',2.4)}
 if(ad==='cyara'){etk.at('nur',k.x,K.a.y+1.05,.6,2.5,.32);etk.at('yildiz',k.x,K.a.y+1.05,.55,1.05,.2,{b:1});sac.at('kan',k.x,K.a.y+.9,.3,-K.a.yon,34);sac.at('kan',k.x,K.a.y+1,.3,K.a.yon,14);leke.at(k.x,0,3);kd.sars=5;o.yavas=.06;kd.yak=Math.max(kd.yak,.3);titre(20);can.vuruldu()}
 if(ad==='cpul'){sac.at('kivil',k.x,K.a.y+1,.3,-K.a.yon,14);kd.sars=2.4;o.yavas=.03;birKez('cp',o.rol?'Pullar sert. Meri gözünü kör etsin.':'Pullar sert. Işık iste, gözü kör olsun.',2.8)}
 if(ad==='okisabet')can.vuruldu();
 if(ad==='cdondu'){cal('don');sac.at('isik',x,y,.4,0,34);kd.parla=Math.max(kd.parla,.18)}
 if(ad==='ckap'){kd.sars=8;titre([60,30,60]);yazi('Son kez saldırıyor…',1.6)}
 if(ad==='ctut'){kd.sars=13;kd.kan=.9;o.sine=.5;titre([160,60,160]);sac.at('kan',K.a.x,K.a.y+1.1,.3,1,30);cal('kalp');setTimeout(()=>yazi(o.rol?'Canavar seni yakaladı! Meri dondursun!':'Canavar seni yakaladı! Işık iste!',4),350)}
 if(ad==='csik'){kd.sars=7;kd.kan=.8;titre([70,30,70]);sac.at('kan',k.x,k.y+1.1,.3,1,20);cal('kalp')}
 if(ad==='cbuz'){kd.parla=.75;kd.sars=6;o.sine=.8;titre([20,30,20,30,90]);sac.at('isik',x,y,.3,0,70);sac.at('isik',k.x,1.2,-3,0,50);yazi('Canavar buz kesti!',2)}
 if(ad==='cbin')setTimeout(()=>{if(e.d==='buz')yazi('Boynuna tırmanıyorsun. Tepeye varınca vur!',4)},900);
 if(ad==='ctepe'){titre(40);yazi(k.kutlu?'Kılıcın yanıyor. VUR!':o.rol?'Tepedesin. Meri kılıcını kutsasın!':'Tepedesin. Son bir ışık iste!',4)}
 if(ad==='ckutlu'){K.a.kut=30;sac.at('isik',K.a.x,K.a.y+1.2,.2,0,50);etk.at('halka',K.a.x,K.a.y+.05,.1,1.9,.6);kd.parla=Math.max(kd.parla,.35);titre([20,30,60]);yazi(k.tir>=1?'Kılıcın yanıyor. VUR!':'Kılıcın yanıyor. Tırman!',3)}
 if(ad==='csonvur'){o.sine=1.1;kd.yak=1.2;kd.hz=1;$('yazi').classList.remove('ac')}
 if(ad==='colu'){K.a.kut=0;o.yavas=.2;o.sine=1.3;kd.sars=16;kd.parla=.9;kd.hz=1;titre([120,60,240]);etk.at('yildiz',x,y+.3,.5,2.2,.3,{b:1});sac.at('zirh',x,y,.3,1,40);sac.at('zirh',x,y,.3,-1,40);sac.at('kan',x,y+.2,.3,1,60);sac.at('kan',x,y+.2,.3,-1,60)}
 if(ad==='cbat'){su(k.x,-.4,110,0,-2.5);kd.sars=11;titre([90,60,160]);gol2.hf=0;yazi('Canavar göle gömüldü.',3)}
 if(ad==='uctu')su(k.x,-.7,30);
 if(ad==='bsu'){kd.sars=5;titre([40,60,40,60,120])}
 if(ad==='bbak'){titre([20,60,20]);cal('kalp')}}
/* fırtınada şimşek, buluşmada yazılar ve araya giren ışık */
let sims=6;const RVY=[[1,.8,'Rivayet odur ki göl o gece iki kişinin arasına girdi.'],[2,5.2,'Yıllar sonra ilk kez birbirlerini gördüler.'],[2,9.4,'Bir nefes kadar yakın, bir göl kadar uzak.'],[2,13.4,'Ama artık ikisi de biliyordu: öteki gerçekti.']];
function golCiz(dt,t,ham){
 if(o.oda===2){can.guncelle(e,dt,t,gol2);if(gol2.f>.6){sims-=ham;if(sims<0){sims=4+Math.random()*6;kd.parla=Math.max(kd.parla,.42);setTimeout(()=>cal('gokgur'),350+Math.random()*700)}}
  if(['yer','cek','kalk'].includes(e.d)&&Math.random()<dt*7)sac.at('su',e.hx+(Math.random()-.5),e.hy-.2,e.hz??0,0,1)}else can.dis.visible=false;
 gol2.guncelle(e,dt,t,kd.x,M2()||o.yanik>0?1:e.kab?.7:0);
 if(o.oda===3&&o.oyunda){let i=-1;RVY.forEach(([f,s],j)=>{if(e.faz>f||e.faz===f&&e.st>=s)i=j});const sh=e.faz>0?2:1;if(hs.sh!==sh){hs.sh=sh;document.body.dataset.bulus=sh}if(i>bulY){bulY=i;yaz(RVY[i][2],3.7)}
  if(e.faz>1&&!o.bitti&&Math.random()<dt*26){const u=Math.random(),p=K.a,q=K.m;sac.at('isik',ic(q.x-.4,p.x+.4,u),1.15+1.3*4*u*(1-u)*.5,.1,0,1)}
  if(e.faz>1)kd.parla=Math.max(kd.parla,yum((e.st-(CK.SON-2.4))/2.4)*.93)}
 if(e.d==='olu'&&(o.oda===1||o.oda===2)&&o.oyunda){const u=yum((e.st-(o.oda===1?4.3:5.3))/1);if(u>0)kd.parla=Math.max(kd.parla,u*.97)}
 // Meri: adaya kadar ışık sureti, canavar ölünce ayaklarından yukarı söner
 const son=o.oda===2&&e.d==='olu'?yum((e.st-3.3)/1.9):o.oda===4&&e.d==='olu'&&e.st<BSD.gel?yum((e.st-BSD.sur)/1.5):0,yr=Math.max(K.m.y,D.zemin(K.m.x,K.m.y)>-50?K.m.y:K.m.y);Me.suretAyar(o.oda===3||o.oda===4&&e.d==='olu'&&e.st>=BSD.gel?0:1,yr+son*2.3,t);if(son>0&&son<1&&Math.random()<dt*60)sac.at('isik',K.m.x,yr+son*1.8,-.4,0,2);else if(o.oda!==3&&!(o.oda===4&&e.d==='olu'&&e.st>=BSD.gel)&&Math.random()<dt*2.2)sac.at('isik',K.m.x,yr+.2+Math.random()*1.3,-.4,0,1)}
/* bağlantı sustuysa oyun durur, ses gelince sürer */
function kopBak(){const v=o.oyunda&&!o.bitti&&ag.sessiz;if(v!==o.kop){o.kop=v;if(!v&&(!o.dur||o.ara))sesDur(false);if(v)sesDur(true);$('kopuk').hidden=!v}if(v){const y=ag.bagli?'Öteki telefon bekleniyor…':'Bağlantı koptu. Yeniden bağlanıyor…';if($('kopukY').textContent!==y)$('kopukY').textContent=y}}
const es1=new THREE.Vector3();let hdT=0;
function hudIki(){const m=K.m,a=K.a,M=M2(),q=M?a:m,x=$('es');es1.set(q.x,q.y+1.2,0).project(kam);const dis=o.oyunda&&!o.bitti&&Math.abs(es1.x)>1.03;if(hs.es!==dis){hs.es=dis;x.style.opacity=dis?1:0}if(dis){const sg=es1.x>0;if(hs.esY!==sg){hs.esY=sg;x.classList.toggle('sag',sg)}}
 if(hs.c2!==q.can){hs.c2=q.can;[...$('es2').lastElementChild.children].forEach((w,i)=>w.classList.toggle('bos',i>=q.can))}
 if(M){const h=(id,v)=>{const d=Math.round((1-sik(v))*360);if(hs[id]!==d){hs[id]=d;$(id).style.setProperty('--s',d+'deg');$(id).classList.toggle('dolu',d>=360)}};const ds=a.d==='dus';if(hs.ds!==ds){hs.ds=ds;$('mIyi').classList.toggle('kaldir',ds);$('mIyi').lastElementChild.textContent=ds?'Kaldır':'İyileştir';$('mIyi').setAttribute('aria-label',ds?'Aragon’u kaldır':'İyileştir')}
  const cek=m.gt>.14;h('mIs',cek&&m.isT?1-m.ger:1-o.guc/D.BED.isikok);h('mYak',Math.max(1-o.guc/D.BED.isikok,m.sogu/(D.ISIK_SOGU+.9)));const dg=m.ger>=1;if(hs.dg!==dg){hs.dg=dg;$('mIs').classList.toggle('dolugun',dg)}
  const bd=n=>1-o.guc/D.BED[n];h('mDon',e.d==='tut'?0:Math.max(bd('don'),m.sg.don/D.DON_SOGU));h('mIyi',ds?1-m.kal:Math.max(bd('iyi'),m.sg.iyi/D.IYI_SOGU));h('mBu',1-o.guc/D.BUYEN);h('mB1',bd('yag'));h('mB2',bd('kub'));h('mB3',bd('kut'));const hz=o.guc>=D.BUYEN;if(hs.bh!==hz){hs.bh=hz;$('mBu').classList.toggle('hazir',hz);if(!hz)secim(false)}
  const yr=!ds&&m.sg.iyi<=0&&o.guc>=D.BED.iyi&&(m.can<=3||a.can<=3&&Math.abs(a.x-m.x)<6);if(hs.yr!==yr){hs.yr=yr;$('mIyi').classList.toggle('cagir',yr)}}
 if(sim()>hdT){hdT=sim()+1000;const g=Math.round(ag.orta);$('hat').textContent=g>220?'Bağlantı zayıf':'';}}
setInterval(()=>{if(!o.rol||$('molaE').hidden)return;const y=ag.bagli?`Gecikme ${Math.round(ag.orta)} ms, ${ag.yol?ag.yol+', ':''}kopma ${ag.kopma}`:`Bağlantı yok, kopma ${ag.kopma}`;if($('molaG').textContent!==y)$('molaG').textContent=y},500);
/* oda kurma ve katılma */
function rolAl(r){o.rol=r;KA.rolAyar(r);agacYolla();document.body.dataset.rol=r;bul.gizli=r==='meri';bul.ipucu();$('isik').lastElementChild.textContent=r==='aragon'?'Işık iste':'Işık';$('molaG').hidden=false}
function lobi(){$('ikiY').textContent='Meri geldi. Başlayabilirsin.';$('odaK').hidden=true;$('ikiB').hidden=false}
function ikiAc(){$('ana').hidden=true;$('ikiE').hidden=false}
const hataY='Buluşma servisine ulaşılamadı. İnterneti kontrol edip yeniden dene.';
$('iki').onclick=ikiAc;$('ikiGeri').onclick=()=>{history.replaceState(null,'',location.pathname+location.search);location.reload()};
$('odaAc').onclick=async()=>{sesAc();$('ikiS').hidden=true;$('ikiY').textContent='Oda açılıyor…';rolAl('aragon');try{const k=await ag.odaAc();$('kod').textContent=k;$('odaK').hidden=false;$('ikiY').textContent='Bağlantıyı gönder, sonra bu sayfaya dön ve açık tut.'}catch{$('ikiY').textContent=hataY}};
$('gonder').onclick=async()=>{const url=location.href.split('#')[0]+'#'+ag.kod;if(navigator.share)try{await navigator.share({title:'Meher Kapı: İki Yaka',text:'Oda kodu: '+ag.kod,url});return}catch(x){if(x.name==='AbortError')return}try{await navigator.clipboard.writeText(url);$('ikiY').textContent='Bağlantı kopyalandı. Meri bekleniyor…'}catch{$('ikiY').textContent='Kodu elle gönder: '+ag.kod}};
$('katilA').onclick=()=>{$('ikiS').hidden=true;$('katilK').hidden=false;$('ikiY').textContent='Aragon’un gönderdiği kodu yaz.';$('kodgir').focus()};
$('katil').onclick=async()=>{const k=kodTemiz($('kodgir').value);if(k.length!==5){$('ikiY').textContent='Kod 5 harf ya da rakam olmalı.';return}sesAc();$('kodgir').blur();$('katil').disabled=true;$('ikiY').textContent='Bağlanıyor…';rolAl('meri');try{await ag.katil(k)}catch{$('ikiY').textContent=hataY;$('katil').disabled=false}};
$('kodgir').addEventListener('keydown',x=>{if(x.key==='Enter')$('katil').click()});
$('basla2').onclick=()=>basla();$('kopukC').onclick=()=>$('ikiGeri').onclick();
function davetBak(){const h=kodTemiz(location.hash.slice(1));if(h.length===5&&varMi()){ikiAc();$('ikiS').hidden=true;$('katilK').hidden=false;$('kodgir').value=h;$('ikiY').textContent='Kod hazır. Katıl’a bas, Meri sensin.'}}
/* ---- görünüm ---- */
const v=()=>new THREE.Vector3(),p1=v(),p2=v(),p3=v(),p4=v(),ls=v();let gir=1;
function ciz(dt,ham){const t=o.t,a=K.a,b=M2()?K.m:a,savas=e.d!=='olu'&&e.d!=='bekle'&&Math.abs(e.x-b.x)<(o.oda?14:8);
 a.iten=o.yol&&YL?YK.iten(YL,a,dt):0;bakAyar();A.guncelle(a,dt,t,D.zemin(a.x,a.y)>-50?Math.min(a.y,D.zemin(a.x,a.y)):-20,()=>cal('adim'),o.oda===2?1.0+gol2.f*1.6:o.yol===3?.7+2.4*kar.f:o.oda?.45:.7+(a.x>26&&a.x<40||a.x>63?.6:0),savas?1:0);
 oklar.bas();const mc=bogaMeri();Me.z=mc===K.m?BSN.mz??(BSN.mz=Me.z):KARSI.z;if(mc!==K.m&&!BSN.g){BSN.g=1;Me.ortu.ilk=true}Me.guncelle(mc,dt,t,mc!==K.m?KARSI.y:K.m.x>65&&K.m.x<72.6?4:D.zemin(K.m.x,K.m.y)>-50?Math.min(K.m.y,D.zemin(K.m.x,K.m.y)):-20,o.yanik>0,(b,k,h)=>yayG.guncelle(b,k,h,oklar));
 golCiz(dt,t,ham);bogaCiz(dt,t);{const f=kar.guncelle(dt,t,{yol:o.yol,oda:+o.oda,YL,kisi:[a,K.m],E,ok:SU.ok,kam,sac});if(o.yol===3||o.oda===4)S.tipi(f);yel(f);if(YL.cig>0&&o.yol===3&&o.oyunda)kd.sars=Math.max(kd.sars,Math.max(0,5.5-.35*Math.abs(b.x-YL.cig)))}canli.guncelle(dt,t,kd.x,o.yol===3||o.oda===4?1:o.oda,o.oda===2?gol2.f:0,grf);{const q=Math.round((K.a.celik||0)*50)/50;if(hs.ck!==q){hs.ck=q;document.body.style.setProperty('--ck',q)}}if(o.oda)o.oda===1&&bek.guncelle(e,dt,t,a);else{const q=askerSec();if(q.d==='olu'&&q.st>3.2||Math.abs(q.x-b.x)>30||q.d==='bekle'&&Math.abs(q.x-b.x)>13){As.dis.visible=false;As.kal.visible=false}else{As.dis.visible=true;As.guncelle(q,dt,t)}}if(!o.oda)Ku.forEach((q,i)=>{const w=KUE(i);if(!w||w.ad!=='kurt'){q.dis.visible=false;return}q.dis.visible=Math.abs(w.x-kd.x)<13&&!(w.d==='olu'&&w.st>7);if(q.dis.visible)q.guncelle(w,dt,t,a)});yolC.guncelle(YL,dt,t,o.yanik,kd.x);katC.guncelle(KS,dt,t,kd.x,sac,KY.kayit().p[KS.n]);suC.guncelle(E,SU,dt,t,{x:kd.x,oda:+o.oda,kisi:M2()?K.m:K.a,al:taneAl,oklar,sac,yanik:o.yanik,cal});
 bul.guncelle(t,a.d==='cek');
 S.iz2.forEach(l=>{const m=K.m,ac=m.x>64.6&&m.x<73&&Math.abs(l.userData.x-m.x-m.yon*.5)<1.5,u=l.userData.u.uAc;u.value=sik(u.value+(ac?dt*5:-dt*1.8));l.visible=u.value>.01});
 const vk=(['vur1','vur2','vur3','hvur','hvur2','hvur3'].includes(a.d)&&a.st>.05&&a.st<.36||['vur4','atil','karsi2'].includes(a.d)&&a.st>.02&&a.st<.42||a.d==='agr'&&a.st>.5&&a.st<.8||a.d==='dalis'&&(!a.indi||a.st<.08));iz1.m.material.uniforms.b.value=['vur4','atil','karsi2','dalis','agr'].includes(a.d)?1:0;gol.guncelle(dt,['kacin','atil','asir','duvar','drb'].includes(a.d)||a.d==='agr'&&a.st>.45&&a.st<.72||a.d==='karsi2'&&a.st<.3||a.d==='dalis'&&!a.indi,U.uPx.value*1.15);etk.guncelle(dt,kam,ham);A.dis.updateMatrixWorld(true);iz1.guncelle(vk,A.uc(p1),A.uc(p2,.30));if(!o.oda)As.dis.updateMatrixWorld(true);const q0=askerSec(),ev=!o.oda&&(q0.d==='saldir'||q0.d==='dinlen'&&q0.st<.08);iz2.m.material.uniforms.b.value=q0.agir?1:0;iz2.guncelle(ev,As.uc(p3),As.kilic.localToWorld(p4.set(0,.3,0)));
 // Meri'nin ışığı
 const tb=Me.tablet.position,gu=o.yanik>0?Math.min(1,o.yanik/1.1)*(o.yanik<1.6?.72+.28*Math.sin(t*22):1):0;ls.copy(tb);ls.y+=.25;ls.z+=.35;const w=U.uIsik.value;w.x=ls.x;w.y=ls.y;w.z=ls.z;w.w+=((K.m.d==='isik'||K.m.ger>.5?gu*1.15+.35:gu*.72+.08)-w.w)*Math.min(1,dt*8+.001);
 S.levha.forEach((l,i)=>{const q=D.D.levha[i];l.visible=q>.01;l.userData.u.uAc.value=q;l.position.y=l.userData.y-(1-yum(q*1.6))*.35+Math.sin(t*1.4+i*2)*.0});
 savasCiz(dt,t);oklar.bit();kilicIsi(dt,t);{const L=[];if(o.oyunda)for(const q of E)if(q.isa>0&&q.d!=='olu')L.push([govX(q),q.ad==='canavar'?q.hy+.15:q.y+(q.ad==='kurt'?.6:(q.ad==='bekci'||q.ad==='boga')&&q.d==='sapli'?.8:1.25),q.ad==='canavar'?.3:-.55,q.ad==='kurt'?1.0:dev(q)?1.75:1.3,q.isa/D.ISA]);hale.guncelle(L,ham||dt,t,kam)}
 sac.guncelle(dt,D.zemin);leke.guncelle(dt);
 // kamera
 const son=o.kapi>=0,ged=gir>.02?yum(gir):0;let hx=b.x+b.yon*1.1+(savas?(e.x-b.x)*.32-b.yon*.6:0),hy=b.y,uz=savas?7.7:8.7;if(b.d==='asir'||b.d==='dalis'){const z=Math.max(D.zemin(b.x),-1);hy=z+(b.y-z)*.5;uz=9}
 if(SR.canli(SU)&&!o.oda){const al=SU.D[SU.no].al,c=(al[0]+al[1])/2;hx=b.x+sik(c-b.x,-3,3)*.42+b.yon*.5;uz=9.5}
 if(KT.katta(KS,b.x)&&!savas)uz=10;if(b.x>24&&b.x<39.5&&!savas){hx=b.x+1.7;uz=10.4;hy=b.y<.4&&D.zemin(b.x,b.y)>-50?b.y:.95}if(b.x>43.6&&b.x<47.6&&b.y<4&&!savas){hx=b.x+1.4;hy=Math.max(b.y,1.9);uz=9.6}if(b.x>63&&b.x<73.5&&!savas){hx=b.x+b.yon*1.6;uz=10.2;hy=Math.max(3.2,Math.min(b.y,4.3))}if(!M2()&&!savas&&K.m.x>64.6&&K.m.x<73&&b.x>72&&b.x<78){hx=b.x*.45+K.m.x*.55;uz=10.4}if(!D.D.coz&&b.x>73.8&&b.x<82.5&&!savas){const en=Math.max(1,2.16/kam.aspect);if(a.d==='cek'){hx=81.4;uz=11.7*en;hy=D.KY-.72}else{hx=b.x+1.7;uz=10.6;hy=D.KY-.2}}if(o.oda){const en=Math.max(1,2.16/kam.aspect),yk2=e.d!=='olu'?e.x:e.x+.5;hx=b.x*.52+yk2*.48;if(e.d==='bekle')hx=b.x+3.2;hx=o.oda===4?Math.max(1154.4,Math.min(1171.6,hx)):Math.max(145.6,Math.min(154.8,hx));uz=(e.d==='diz'?10.6:12.2)*Math.min(1.25,en);hy=e.d==='diz'?.35:.95;if(o.oda===4){hy=e.d==='diz'?.2:e.d==='bekle'?.1:.55;if(e.d==='bekle')uz=10.4;if(e.d==='olu'&&e.st>BSD.vur-1){const w=yum((e.st-BSD.kar+.5)/1.6);hx=ic(1175.4,1176.5,w);uz=ic(8.4,7.9,w);hy=ic(.15,.35,w)}}}if(o.oda===2){const en=Math.min(1.25,Math.max(1,2.16/kam.aspect)),G=D.GOL;hx=b.x*.56+(e.d==='bekle'?b.x+3:e.d==='olu'?b.x:e.hx*.7+e.x*.3)*.44;hx=Math.max(G.x0+4.6,Math.min(G.x1-4.6,hx));uz=(e.d==='yat'?11.6:13.4)*en;hy=e.d==='yat'?.6:e.d==='bekle'?.35:1.25;if(['tut','buz','sonvur'].includes(e.d)){hx=e.hx*.6+e.x*.4+e.yon*1.0;uz=12*en;hy=1.7}if(!['yat','bekle'].includes(e.d)&&b.x<e.hx-9)hx=b.x+3}
 if(o.oda===3){const u=K.m.x-a.x,w=yum(1-(u-CK.ARA)/8),en=Math.max(1,2.0/kam.aspect);hx=ic(b.x+(M2()?-1.7:1.7),(a.x+K.m.x)/2,w);uz=ic(8.2,10.4*en,w)+(e.faz>0?yum(e.st/14)*1.9:0);hy=.15+(e.faz>0?yum(e.st/14)*.35:0);U.uSis.value.x=kd.uz+2.2;U.uSis.value.y=ic(5.5,11,w)}
 if(son){hx=D.KAPI-.25;uz=ic(8.8,7.4,yum(o.kapi/7));hy=D.KY+.3}if(M2()&&!D.D.coz&&b.x>=82.5&&b.x<89&&!savas){hx=82.6;uz=11.7*Math.max(1,2.16/kam.aspect);hy=D.KY-.72}
 if(o.yol===3&&!savas){if(YL.cig>0&&b.x<GK.GECIT.cig.son+3){hx=b.x-.9;uz=11.4}else if(b.x>1014&&b.x<1041){hx=b.x+2.4;uz=9.9;hy=b.y+.25}}
 if(!o.oyunda){hx=2.9+Math.sin(t*.15)*.35;uz=9.0}
 const kk=Math.min(1,ham*(o.oyunda?3.1:6));kd.x+=(hx-kd.x)*kk;const ta=o.oda?-1:D.zemin(b.x,b.y);kd.y+=(Math.max(hy,ta>-50&&ta<-1?ta:-1)-kd.y)*Math.min(1,ham*3.4);kd.uz+=(uz-kd.uz)*Math.min(1,ham*1.9);kd.sars*=Math.exp(-7*ham);kd.kan*=Math.exp(-3*ham);if(o.sine<=0)kd.yak*=Math.exp(-3.2*ham);kd.hz*=Math.exp(-(o.sine>0?2.2:6)*ham);kd.yy=(kd.yy||0)+(Math.min(1.25,kd.yak)-(kd.yy||0))*Math.min(1,ham*11);if(!son)kd.parla*=Math.exp(-4.5*ham);
 const sx=Math.sin(ham?performance.now()*.041:0)*kd.sars*.0065,sy=Math.cos(performance.now()*.053)*kd.sars*.0065;
 {const y=kd.yy;kam.position.set(kd.x-.55+sx-y*.9,kd.y+1.95+sy-y*.55,kd.uz-y*2.1);kam.lookAt(kd.x+.12+sx,kd.y+1.36+sy-y*.1,0);kam.rotateZ(-y*.045)}kam.updateMatrixWorld();U.uKam.value.copy(kam.position);
 S.guncelle(t,kd.x,kd.y,{x:kam.position.x,quaternion:kam.quaternion});arkaC.guncelle(o.yol,o.oda,kam);
 const bu=B.m.uniforms;bu.kan.value=sik(kd.kan);bu.parla.value=sik(kd.parla);bu.hz.value=kd.hz<.05?0:kd.hz;bu.to.value=(performance.now()/70|0)%97;bu.od.value=kam.position.z;B.ciz(S.s,kam);hud(savas);ortam(o.bitti?'':o.yol===1?'tunel':o.yol===2||o.oda===2?'kiyi':'');sahneMuzik(sahneAd(savas),o.oda===1||o.yol===3||o.oda===4?'bekci':o.oda===2?'canavar':o.oda||o.yol?'':'avlu');{const h=!o.oyunda||o.dur?AR.h:o.yol===1?7:o.yol===2?4:o.oda===3?5:o.oda===4?8:o.oda&&e.can<e.en/2?o.oda+1:!o.oda&&!o.yol&&K.a.x>88?1:0;if(h!==AR.h){AR.h=h;if(h)araHazir(h)}}ruh(savas,sik(1-Math.abs(K.m.x-a.x)/6),ham||.001)}
/* sahnenin müziği: patron uyanınca girer, bekçi yıkılınca ya da canavar batınca çıkar */
/* Avlu dövüşü: düşman 0,5 sn uyanık kalınca girer, sonuncusu düştükten 4 sn sonra çıkar */
const AVM={b:0,s:0,ac:false};
const sahneAd=savas=>{if(!o.oyunda||o.bitti){AVM.ac=false;AVM.b=0;return''}const q=E[0];if(!o.oda&&!o.yol){const t=performance.now();if(savas){AVM.s=t;if(!AVM.b)AVM.b=t;if(t-AVM.b>500)AVM.ac=true}else{AVM.b=0;if(t-AVM.s>4000)AVM.ac=false}return AVM.ac?'avlu':''}AVM.ac=false;if(o.oda===1||o.oda===4)return q&&dev(q)&&q.d!=='bekle'&&q.d!=='olu'?'bekci':'';if(o.oda===2)return q&&q.ad==='canavar'&&q.d==='bekle'?'kiyi':q&&q.ad==='canavar'&&!(q.d==='olu'&&q.st>2.9)?'canavar':'';return o.yol===1?'tunel':o.yol===2?'kiyi':''};
const hs={};function hud(savas){gosterBak();yuvaCiz();{const v=o.rol==='aragon'?K.m.isi??0:o.guc,w=Math.round(v*200);if(hs.lam!==w){hs.lam=w;$('lam').firstElementChild.style.width=w/2+'%';const y=v>=D.BUYEN;if(hs.lamD!==y){hs.lamD=y;$('lam').classList.toggle('dolu',y)}}}if(o.rol)hudIki();{const k=!o.oyunda||M2()?0:K.a.d==='boyun'&&o.oda===2?(e.tir<1?3:e.kutlu?4:0):mYakin()?2:kolDa()?1:0;if(hs.k!==k){hs.k=k;$('vur').classList.toggle('tut',!!k);if(k)$('vur').lastElementChild.textContent=k===4?'Vur!':k===3?'Tırman':k===2?'Kaldır':'Tut'}const a=K.a,c=a.guc??1,v=o.oyunda&&c<.995&&a.x>74;const G=$('guc');G.style.opacity=v?1:0;if(v){p1.set(a.x-.1,a.y+2.25,0).project(kam);G.style.transform=`translate(${((p1.x+1)/2*W).toFixed(1)}px,${((1-p1.y)/2*H).toFixed(1)}px) translate(-50%,-100%)`;G.firstElementChild.style.width=c*100+'%'}}
 {const c=(M2()?K.m:K.a).can;if(hs.c!==c){hs.c=c;[...$('can').children].forEach((q,i)=>q.classList.toggle('bos',i>=c))}}
 const s=o.yanik/D.ISIK_SURE,sv=(s*360|0);if(hs.s!==sv){hs.s=sv;for(const q of['isik','mYak'])$(q).style.setProperty('--y',sv+'deg')}if(!M2()){const w=o.rol?K.m.isi??0:o.guc,d=Math.round((1-sik(Math.max(1-w/D.BED.isikok,o.rol?0:K.m.sogu/(D.ISIK_SOGU+.9))))*360);if(hs.is!==d){hs.is=d;$('isik').style.setProperty('--s',d+'deg');$('isik').classList.toggle('dolu',d>=360)}}
 const bo=!!o.oda&&o.oda!==3&&o.oyunda&&!o.bitti&&e.d!=='bekle'&&e.can>0;if(hs.bo!==bo){hs.bo=bo;$('boss').style.opacity=bo?1:0}if(bo&&hs.bc!==e.can){hs.bc=e.can;$('boss').lastElementChild.firstElementChild.style.width=e.can/e.en*100+'%'}
 const d=$('dusman'),g=!o.oda&&savas&&o.oyunda&&!o.bitti&&!gizli(e)&&!D.gomulu(e);d.style.opacity=g?1:0;if(g){p1.set(e.x,e.y+(e.ad==='kurt'?(e.alfa?1.7:1.3):e.ad==='yilan'?2.15:tasMi(e)?1.62:e.ad==='okcu'?1.9:e.ad==='bas'?2.4:2.35),0).project(kam);d.style.transform=`translate(${((p1.x+1)/2*W).toFixed(1)}px,${((1-p1.y)/2*H).toFixed(1)}px) translate(-50%,-100%)`;const y=e.zirh>0?1:e.can/e.en;if(hs.e!==y||hs.z!==e.zirh){hs.e=y;hs.z=e.zirh;$('dc').style.width=y*100+'%';d.classList.toggle('zirh',e.zirh>0)}}}
let hizi=1.75;try{const q=+localStorage.getItem('avlu-hiz');if([1.5,1.75,2].includes(q))hizi=q;else if(q===1||q===1.25)hizi=1.5}catch{}
function hizSec(v){hizi=v;for(const b of document.querySelectorAll('#hiz button'))b.setAttribute('aria-pressed',+b.dataset.h===v);try{localStorage.setItem('avlu-hiz',v)}catch{}}
for(const b of document.querySelectorAll('#hiz button'))b.onclick=()=>hizSec(+b.dataset.h);hizSec(hizi);
let rnk=1;try{if(localStorage.getItem('meher-renk')==='0')rnk=0}catch{}
function rnkSec(v){rnk=v;U.uRk.value=v;document.body.dataset.renk=v;if(S)S.zemin();for(const b of document.querySelectorAll('#rnk button'))b.setAttribute('aria-pressed',+b.dataset.r===v);try{localStorage.setItem('meher-renk',v)}catch{}}
for(const b of document.querySelectorAll('#rnk button'))b.onclick=()=>rnkSec(+b.dataset.r);rnkSec(rnk);
const tusCiz=()=>{const t=window.TUSBOY;$('tusV').textContent='%'+Math.round(t.v*100);$('tusAz').disabled=t.v<=t.AZ;$('tusCok').disabled=t.v>=t.COK};$('tusAz').onclick=()=>{window.TUSBOY.sec(window.TUSBOY.v-.1);tusCiz()};$('tusCok').onclick=()=>{window.TUSBOY.sec(window.TUSBOY.v+.1);tusCiz()};tusCiz();
let grf=1;try{if(localStorage.getItem('meher-grafik')==='0')grf=0}catch{}
function grfSec(v){grf=v;U.uKal.value=v;B.m.uniforms.kl.value=v;if(S)S.kalite(v);for(const b of document.querySelectorAll('#grf button'))b.setAttribute('aria-pressed',+b.dataset.g===v);try{localStorage.setItem('meher-grafik',v)}catch{}}
for(const b of document.querySelectorAll('#grf button'))b.onclick=()=>grfSec(+b.dataset.g);grfSec(grf);
let onc=0,yuk=0,yn=0,kare=0;
function dongu(n){requestAnimationFrame(dongu);kareAt(n)}
function kareAt(n,cizim=true){let ham=(n-onc)/1000;onc=n;if(ham<=0||document.hidden)return;const h2=ham;ham=Math.min(.05,ham);
 if(o.oyunda&&!o.dur&&++kare>60&&h2<.25){yuk+=h2;if(++yn>=60){const or=yuk/yn;yuk=yn=0;if(or>.026&&tavan>1){tavan=Math.max(1,Math.min(devicePixelRatio||1,tavan)-.3);ayar.az=Math.min(2,ayar.az+1);if(tavan<1.35&&S.gun.shadow.mapSize.x>1024){S.gun.shadow.mapSize.set(1024,1024);S.gun.shadow.map?.dispose();S.gun.shadow.map=null}boyut()}}}
 if(o.rol)kopBak();if(EZ.cik&&!o.kop){cikKare(Math.min(.25,h2));if(EZ.cik&&cizim)ciz(.0002,ham);return}if(o.dur||o.kop)return;if(EZ.n>=0){if(!o.oyunda)esikBit(1);else{esikKare(Math.min(.25,h2));if(M2())dunyaAc();o.t+=ham;if(cizim)ciz(ham,ham);if(o.rol)gonder(n);return}}let sd=o.oyunda?ham*hizi/2:ham;if(o.yavas>0){o.yavas-=ham*2.6;sd*=.55}else if(o.oyunda&&o.sine>0){o.sine-=ham*2;sd*=.6}
 if(o.oyunda&&M2()){dunyaAc();let k=ham*hizi/2;while(k>1e-6){const q=Math.min(k,1/60);adimM(q);k-=q}sd=ham*hizi/2}else if(o.oyunda){let k=sd;while(k>1e-6){const q=Math.min(k,1/60);adim(q);k-=q}}else o.t+=ham;if(cizim&&!filmOrter())ciz(Math.max(sd,.0002),ham);if(o.rol&&o.oyunda)gonder(n)}
/* ---- menü ---- */
function canliKur(){canli=new Canli(S,{at:(...q)=>sac.at(...q)})}
function basla(){if(o.rol==='aragon')tur=(tur+1)%1e6;if(!sessizB)KY.basladi(0);joyBirak();sesAc();muzik(o.rol);gecisSil();if(o.ara){o.ara=0;clearTimeout(AR.z);araKapat()}esikBit(1);AR.y='';rkAyar(1);kur();o.oyunda=true;o.dur=false;$('giris').hidden=$('sonuc').hidden=$('molaE').hidden=true;$('tuslar').hidden=$('hud').hidden=false;kd.parla=0;kd.x=(M2()?K.m:K.a).x+1.2;kd.y=0;yuru(6000);if(!sessizB){baslaYolla();if(!M2()&&!AR.ilk&&(!window.ARATEST||window.ARATEST===2)){AR.ilk=1;araAc(6)}if(!M2()&&!o.ara)esikIlk()}}
function baslaOda(n=1){sessizB=1;KY.basladi([0,2,4,5,7][n]);basla();sessizB=0;clearTimeout(yaziZ);YZ.yu=1;hs.cf=0;odayaGir(n);baslaYolla();esikIlk()}
/* yol haritasındaki durak: 0 avlu, 1 tünel, 2 taş bekçi, 3 göl kıyısı, 4 göl canavarı, 5 ada */
const durakta=i=>[()=>basla(),()=>baslaYol(1),()=>baslaOda(1),()=>baslaYol(2),()=>baslaOda(2),()=>baslaOda(3),()=>baslaYol(3),()=>baslaOda(4)][i]();
agacKur(cal);KA.degisince(()=>{agacYolla();$('agacM').textContent=agacYazi()});$('agacM').onclick=()=>agacAc(()=>{$('agacM').textContent=agacYazi()});
haritaKur();$('yolH').onclick=()=>{$('giris').hidden=true;haritaAc(durakta,()=>{$('giris').hidden=false})};$('yolH2').onclick=$('yolH').onclick;$('sonucH').onclick=()=>haritaAc(durakta,()=>{});
$('esik').addEventListener('pointerdown',ev=>{ev.preventDefault();esikGec()});addEventListener('keydown',ev=>{if(EZ.n>=0&&!ev.repeat)esikGec()});
$('basla').onclick=basla;$('yeniden').onclick=basla;$('bas2').onclick=()=>{$('molaE').hidden=true;sesDur(false);o.oda?baslaOda(o.oda===3?2:o.oda):o.yol?baslaYol(o.yol):basla()};
/* aç kapa satırları telefonda saklanır; anlatım menüdekiyle aynı ayardır */
const AY=(id,anh,uy)=>{const b=$(id);let v=true;try{v=localStorage.getItem(anh)!=='0'}catch{}const c=()=>{b.setAttribute('aria-pressed',v);b.lastElementChild.textContent=v?'açık':'kapalı'};b.onclick=()=>{v=!v;try{localStorage.setItem(anh,v?'1':'0')}catch{}c();uy(v)};c();uy(v,1)};
AY('ses','mk-ses',v=>{sesKis(v)});AY('muz','mk-muzik',muzikKis);AY('tit','mk-titresim',(v,ilk)=>{titAc=v;if(v&&!ilk)titreT(25)});
if(!navigator.vibrate){$('tit').disabled=true;$('tit').lastElementChild.textContent='yok'}
{const a=$('anlati'),b=$('anl2'),c=()=>{const v=a.getAttribute('aria-pressed')!=='false';b.setAttribute('aria-pressed',v);b.lastElementChild.textContent=v?'açık':'kapalı'};b.onclick=()=>{a.onclick();c()};new MutationObserver(c).observe(a,{attributes:true});c()}
$('cik').onclick=()=>$('ikiGeri').onclick();
function dur(v,uzak){if(!v&&o.ara){o.ara=0;clearTimeout(AR.z);gecisSil();araKapat();araYazi();renkDon()}o.dur=v;if(!o.ara)sesDur(v);$('molaE').hidden=!v||!!o.ara;if(v)$('agacM').textContent=agacYazi();else agacKapat();$('molaY').textContent=uzak===2?'Öteki telefonda oyun arkada kaldı.':uzak?'Molayı öteki telefon verdi.':'';if(!uzak&&o.rol)ag.yolla({t:'dur',v:v?(document.hidden?2:1):0})}
new Image().src='resim/kitap-kil.webp';$('mola').addEventListener('pointerdown',()=>izYay($('mola')));$('mola').onclick=()=>{o.otoDur=0;dur(true)};$('devam').onclick=()=>dur(false);
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(o.oyunda&&!o.bitti&&!o.dur){$('mola').click();o.otoDur=1}else{sesDur(true);if(o.rol&&o.oyunda&&!o.bitti&&$('molaY').textContent.startsWith('Öteki telefonda'))o.otoDur=1}}else if(!o.dur||o.ara&&!o.kop)sesDur(false);else if(o.otoDur&&o.rol)setTimeout(()=>{if(o.otoDur&&o.dur&&!document.hidden){o.otoDur=0;dur(false)}},900)});
for(let i=0;i<6;i++){const b=document.createElement('button');b.setAttribute('aria-label','İşaret '+(i+1));b.innerHTML='<canvas width="96" height="96"></canvas>';b.addEventListener('pointerdown',ev=>{ev.preventDefault();isaretBas(i)});$('sifre').append(b)}
for(let i=0;i<4;i++){const b=document.createElement('button');b.setAttribute('aria-label','Satır '+(i+1)+' işaretini göster');b.innerHTML='<canvas width="150" height="96"></canvas>';b.addEventListener('pointerdown',ev=>{ev.preventDefault();gosterBas(i)});$('goster').append(b)}
$('can').innerHTML=$('es2').lastElementChild.innerHTML='<i></i>'.repeat(D.CAN);
(async()=>{try{await yukle(u=>{const d=$('dolu');if(d)d.style.width=u*100+'%'});hazirla(Object.fromEntries(Object.entries(M)));S=await new Sahne().kur();S.kalite(grf);A=new Aragon(S.s);Me=new Meri(S.s);As=new Asker(S.s);suC=new SuruCiz(S);yolC=new YolCiz(S);katC=new KatCiz(S);Ku=[new Kurt(S.s,-.1),new Kurt(S.s,.25),new Kurt(S.s,-.35),new Kurt(S.s,.1),new Kurt(S.s,-.15)];for(const q of Ku)q.kar(0);boga=new Boga(S.s);boga.dustu=x=>{sac.at('toz',x,.1,.2,Math.random()<.5?-1:1,14);sac.at('kar',x,.2,.2,0,16);kd.sars=Math.max(kd.sars,7);cal('kayadus')};boga.ayakBas=(x,g)=>{cal('badim');sac.at('toz',x,.08,-.4,0,g>.5?5:2);kd.sars=Math.max(kd.sars,g>.5?3.2:1.2)};bogaYer=new BogaYer(S);kar=new Kar(S);kar.kir=()=>cal('kayadus');sac=new Sacilma(S.s,900);leke=new Leke(S.s);bul=new Bulmaca(S);bek=new Bekci(S.s);bek.dustu=x=>{sac.at('toz',x,.1,.3,Math.random()<.5?-1:1,12);kd.sars=Math.max(kd.sars,6);cal('kayadus')};bek.ayakBas=()=>{cal('badim');kd.sars=Math.max(kd.sars,1.4)};bek.dis.visible=false;can=new Canavar(S.s);gol2=new Gol(S);S.odak=B.m.uniforms.uzb;arkaC=new Arka(S,gol2);canliKur();gol=new Golge(S.s,A);etk=new Etki(S.s);oklar=new Oklar(S.s,110);yayG=new Yay(S.s);kubG=new Kubbe(S.s);sifaG=new SifaHalka(S.s);hale=new Hale(S.s);iz1=new Iz(S.s);iz2=new Iz(S.s,true);boyut();kur();kd.x=2.9;kd.uz=9;
 ciz(.016,.016);$('bekle').hidden=true;$('basla').hidden=$('yolH').hidden=false;$('iki').hidden=!varMi();acilisKur();window.hazir=true;davetBak();requestAnimationFrame(n=>{onc=n;if(!window.ELLE)dongu(n+16)})
}catch(x){$('bekle').textContent='Açılamadı: '+x.message;console.error(x)}})();
window.test={EZ,esikAc,esikGec,cikBit,rnkSec,U,get boga(){return boga},get bogaYer(){return bogaYer},get kar(){return kar},GK,BGK,BSD,get BSN(){return BSN},AG,KA,AV,AGC,agacAc,agacKapat,ikiliHazir,soloDon,soloSifa,okAt,mesaj,rolAl,KT,get KS(){return KS},get katC(){return katC},KY,durakta,sesDurum,get sac(){return sac},get kam(){return kam},donguDik,get etk(){return etk},YK,get YL(){return YL},yolaGir,baslaYol,get yolC(){return yolC},SR,get SU(){return SU},get suC(){return suC},taneAl,araAc,AR,gosterBas,gelenGoster,GS,o,D,bas,bir,adim,ciz,basla,kd,get K(){return K},get e(){return e},set e(q){e=q},R,get S(){return S},get A(){return A},get E(){return E},get Ku(){return Ku},get bul(){return bul},P,isaretBas,joy,baslaOda,odayaGir,get bek(){return bek},get ag(){return ag},tg,tm,isikYak,gonder,dunyaAc,adimM,kopBak,YZ:()=>YZ,get can(){return can},get gol2(){return gol2},CK,kareAt,okl,nisan,secim,get Me(){return Me},get oklar(){return oklar},olay,gucEkle,zorla};
