// Düşman sürüleri: dalgalar, taş erler, okçular, sürü başı, kalkanın üç işi. Çizim yok; kural.js gibi iki telefonda da okunur.
import {zemin,kurt,gec,gectiMi,hedefSec,dusmanAdim,okVur,askT,T1,CAN,tamMi,tamOdul,gomulu,kalkanDus} from './kural.js';
const sik=(v,a=0,b=1)=>v<a?a:v>b?b:v,ras=(a,b)=>a+Math.random()*(b-a);
/* er: yerden kalkan küçük taş asker; okcu: arkadan atar; bas: sürü başı (askerin dövüşünü yapar, ayrıca kükrer) */
export const TUR={er:1,okcu:1,bas:1,yilan:1};
/* er gövdesinin türleri (cins): 0 taş er, 1 kalkanlı (önden vurulmaz), 2 borucu (çalınca ötekiler hızlanır), 3 gölge er (yalnız ışıkta görünür), 4 kaya yuvarlayan (geride durur, kaya salar).
   yilan: yerin altında gezer, çıkacağı yeri yarar, çıkar, bir süre açıkta kalır, yeniden dalar */
export const KAL=1,BOR=2,GOLGE=3,YUV=4;
/* kaya yuvarlayan er: eğilir, kaldırır, yuvarlar. Kaya SU.ok içinde cins 4 olarak gider, yerde yuvarlanır */
export const YUVT={at:1.05,sur:1.5,ara:4.2},YUVR=.44,YUVH=6.2;
export const ERT={hazir:.60,vurus:.17,dinlen:.80},OKT={hazir:1.05,vurus:.12,dinlen:1.25};
export const YILT={hazir:.90,vurus:.24,dinlen:2.1},BORT={nefes:.95,sur:1.55,kiz:6,ara:9};
/* aynı anda en çok iki düşman saldırır: avlu, yollar, tek ya da iki telefon, sürü başı kızmışken bile */
export const ENCOK=2;
const CANI={er:[4,5],okcu:[6,7],bas:[24,32],yilan:[9,12]},CINSCAN=[0,0,-1,0,1],DOG={er:.95,okcu:1.0,bas:1.15,yilan:.7};
/* yuvalar: her düşmanın gövdesi bellidir; ölen yuva bir sonraki dalgada yeniden kalkar */
/* dalga ilerledikçe: daha dayanıklı, daha sık ve daha çabuk vururlar */
export const zor=S=>(S.no>0?S.no:0)+(S.zb||0);
/* hız için zorluk sınırlıdır: düşman dayanıklılaşır ama savunmaya vakit kalır (iki vuruş arası en az yarım saniye) */
export const zh=S=>Math.min(zor(S),4);
const bos=(ad,no)=>({ad,no,alan:[-9,96],x:0,y:0,vx:0,yon:-1,d:'olu',st:99,can:0,en:1,zirh:0,agir:false,T:ad==='er'?ERT:ad==='okcu'?OKT:ad==='yilan'?YILT:T1,tur:ad==='bas'?'dilim':'er',itme:0,say:0,vurdu:true,bek:1,yan:1,sira:0,kz:0,cins:0});
export const ERS=6,OKS=3,YIS=2;
export const yuvalar=()=>[...Array.from({length:ERS},(_,i)=>bos('er',i)),...Array.from({length:OKS},(_,i)=>bos('okcu',i)),bos('bas',0),...Array.from({length:YIS},(_,i)=>bos('yilan',i))];
/* Dalgalar. al: savaş alanı (kaya dişleri kapatır), x: Aragon buraya gelince başlar, sart: önce bitmesi gereken,
   g: peş peşe gruplar (e er, s kalkanlı, r borucu, g gölge er, y yılan, o okçu, b sürü başı, a zırhlı asker, k kurt), hak: aynı anda vurabilen, ok: aynı anda yay gerebilen */
export const DALGA=[
 {x:5,al:[1.6,17.2],sart:'asker',hak:1,ok:0,g:['eee','eeee']},
 {x:20.4,al:[12.2,26.7],hak:2,ok:1,g:['eeo','seeo']},
 {x:41,al:[39.35,46.65],hak:2,ok:1,g:['eeer','seeo']},
 {x:50.5,al:[47.7,64.2],sart:'kurt',hak:2,ok:1,g:['seoo','aer','bseeo']},
 {x:75.4,al:[72.95,81.7],hak:2,ok:1,g:['sero','kkee','aso']},
 {x:86.6,al:[84.3,96.3],sart:'yazit',bek:1,hak:2,ok:2,g:['seo','erekk','bsreeoo']}];
/* D: dalga tablosu (avlu ya da sonraki yollar), zb: zorluğun başladığı basamak */
export const yeni=(D=DALGA,zb=0)=>({D,zb,no:-1,bit:0,t:0,gr:-1,ara:0,sonS:0,okS:1,okB:0,vurS:0,kiz:0,sin:0,ay:0,ok:[],okNo:0,bekT:0});
const diri=q=>q.d!=='olu',saldiran=q=>q.d==='hazir'||q.d==='kaldir'&&q.st<YUVT.at||q.d==='saldir'||q.d==='dinlen'&&q.tur==='ikili'&&(q.ad==='asker'||q.ad==='bas');
/* şu an saldıran ya da saldırmaya gelen düşman sayısı */
export const vuran=E=>{let n=0;for(const q of E)if(diri(q)&&(saldiran(q)||q.izin))n++;return n};
/* gölge er karanlıkta görünmez; ışık yanarken, üstünde ışık izi varken ya da sarsılmışken görünür */
export const gizli=(e,yanik)=>e.cins===GOLGE&&!(yanik>0)&&!(e.isa>0)&&!['yara','yik','sersem','don','olu'].includes(e.d);
export const canli=S=>S.no>=0;
export const kalan=E=>E.filter(q=>(TUR[q.ad]||q.sr)&&diri(q)).length;
/* savaş alanı kişiyi içeride tutar; dışarıda kalan içeri girebilir ama çıkamaz */
export function sinirla(S,k,taban){const D=S.no>=0?S.D[S.no].al:null;if(!D){const B=S.D[S.bit];k.sol=taban;k.sag=B?Math.max(B.al[1]-.35,k.x):undefined;return false}/* sıradaki sürü atlanamaz */ k.sol=Math.min(D[0]+.35,k.x);k.sag=Math.max(D[1]-.35,k.x);return true}
/* asker ve kurt kendi yuvasından yeniden gelir: arkadan koşarak */
function cagir(S,E,ad,x,rol,olay,cins=0){const q=E.find((q,i)=>(i<3||q.kar)&&q.ad===ad&&q.d==='olu'&&!!q.alfa===(ad==='kurt'&&cins===1));if(!q)return;const D=S.D[S.no],c=(ad==='kurt'?[9,12]:[20,27]).map(v=>Math.round(v*(1+.07*zor(S))*(q.alfa?1.9:q.kar?.72:1)));Object.assign(q,{x:sik(x,D.al[0]+.5,D.al[1]-.5),alan:[D.al[0]+.3,D.al[1]-.3],vx:0,itme:0,can:c[rol?1:0],en:c[rol?1:0],zirh:ad==='asker'?1:0,cat:0,agir:false,vurdu:true,bek:.8,isa:0,isaS:0,pat:0,ust:0,pes:0,sonra:0,hd:undefined,onc:'',kin:0,geriS:0,parS:0,fz:undefined,dag:0,sr:1});q.y=zemin(q.x);q.T=ad==='asker'?T1:q.T;gec(q,ad==='kurt'?'ulu':'meydan');olay(ad==='kurt'?'kgordu2':'gordu',q)}
const HARF={e:['er',0],s:['er',KAL],r:['er',BOR],g:['er',GOLGE],y:['yilan',0],o:['okcu',0],a:['asker',0],k:['kurt',0],K:['kurt',1],v:['er',YUV],b:['bas',0],B:['bas',0]};
const ek=(S,ad)=>ad==='bas'?zor(S)*3:Math.round(zor(S)*.6);
function dogur(S,E,ad,x,rol,olay,cins=0){const q=E.filter(q=>q.ad===ad&&q.d==='olu'&&q.st>(ad==='bas'?0:2.2)).sort((a,b)=>b.st-a.st)[0];if(!q)return false;const D=S.D[S.no];
 Object.assign(q,{x:sik(x,D.al[0]+.5,D.al[1]-.5),alan:[D.al[0]+.3,D.al[1]-.3],vx:0,itme:0,can:CANI[ad][rol?1:0]+CINSCAN[cins]+ek(S,ad),en:CANI[ad][rol?1:0]+CINSCAN[cins]+ek(S,ad),cins,dnT:0,acik:0,geri:0,zirh:0,agir:false,vurdu:true,bek:ras(.3,1.3),isa:0,isaS:0,pat:0,ust:0,say:(Math.random()*3)|0,geriS:0,parS:0,pes:0,sonra:0,hd:undefined,onc:'',kin:0,izin:0,uc:0,vy:0,kS:cins===BOR?1.5:cins===YUV?1.1:3.2,fz:undefined,sure:0});
 q.y=zemin(q.x);q.yan=Math.random()<.5?-1:1;gec(q,'dog');olay(ad==='er'?'erdog':ad==='okcu'?'okcudog':ad==='yilan'?'yilandog':'basdog',q);return true}
/* dalga yöneticisi: yalnız oyunu yürüten telefon çağırır */
export function yonet(S,E,a,m,dt,olay,{rol=false,yazit=false}={}){
 S.t+=dt;S.vurS=Math.max(0,S.vurS-dt);S.sonS=Math.max(0,S.sonS-dt);S.okS=Math.max(0,S.okS-dt);S.kiz=Math.max(0,S.kiz-dt);
 if(S.no<0){const D=S.D[S.bit];if(!D)return;const hz=D.sart==='asker'?E[0].d==='olu'&&E[0].st>1.6:D.sart==='kurt'?E[1].d==='olu'&&E[2].d==='olu'&&Math.min(E[1].st,E[2].st)>1.2:D.sart==='yazit'?yazit:true;
  const iki=a.x>D.al[0]&&a.x<D.al[1]&&m.x>D.al[0]-.6&&m.x<D.al[1]+.6&&a.y-zemin(a.x,a.y)<.1;
  if(hz&&a.x>D.x-(D.sart==='asker'?99:0)&&iki){S.bekT+=dt;if(S.bekT>.35){S.no=S.bit;S.gr=-1;S.ara=1.1;S.bekT=0;S.sin=0;S.kiz=0;S.okS=1.2;olay('surugel',{x:a.x,y:a.y,no:S.no,faz:S.no})}}else S.bekT=0;return}
 const D=S.D[S.no],can=kalan(E);
 if(S.sin>0){S.sin-=dt;if(S.sin<=0)for(const q of E)if(TUR[q.ad]&&diri(q)){gec(q,'olu');q.st=q.ad==='er'?0:9;olay('dagildi',q)}}
 if(S.gr<D.g.length-1){if(can<=(S.gr<0?0:1))S.ara-=dt;if(S.ara<=0&&S.sin<=0){S.gr++;S.ara=.55;let g=D.g[S.gr];if(rol)g+='e';let yn=Math.random()<.5?1:-1,i=0;
   for(const c of g){const[ad,cins]=HARF[c];yn=-yn;let x;
    if(ad==='er'||ad==='yilan'){x=a.x+yn*(2.3+.55*i+ras(0,.9));if(x<D.al[0]+.5||x>D.al[1]-.5)x=a.x-yn*(2.6+.55*i+ras(0,.9))}
    else if(ad==='okcu')x=(S.gr>0&&yn>0)===(a.x-D.al[0]<D.al[1]-a.x)?D.al[1]-.6-ras(0,1):a.x-D.al[0]>4.5&&S.gr>0?D.al[0]+.6+ras(0,1):D.al[1]-.6-ras(0,1);
    else x=D.al[1]-a.x>4?a.x+4.6:a.x-4.6;
    (ad==='asker'||ad==='kurt'?cagir:dogur)(S,E,ad,x,rol,olay,cins);if(ad==='bas'){const q=E.find(q=>q.ad==='bas');q.dev=c==='B'?1:0;if(q.dev&&q.d==='dog')q.can=q.en=Math.round(q.en*2)}i++}}}
 else if(!can&&!(D.bek&&E[3].d!=='olu')){olay('surubit',{x:a.x,y:a.y,no:S.no,faz:S.no});S.no=-1;S.bit++;S.kiz=0;S.sin=0;return}
 duzen(S,E,D,a,m)}
/* kim nerede duracak, sıra kimde: her yanda bir önde, ötekiler arkada bekler; çok olan yandan az olan yana geçilir */
function duzen(S,E,D,a,m){const coklu=kalan(E)>1;for(const q of E){if(q.izin&&q.d!=='yer')q.izin=0;q.geri=(q.cins===BOR||q.cins===YUV)&&coklu?1:0}   // vurulan, donan, düşen hakkını bırakır; borucu yalnız kalınca dövüşür
 const ayakta=E.filter(q=>q.ad==='er'&&q.d==='yer'&&q.h&&!q.geri);
 for(const h of new Set(ayakta.map(q=>q.h))){const L=ayakta.filter(q=>q.h===h),Y={1:[],[-1]:[]};for(const q of L)Y[q.yan].push(q);for(const y of[1,-1])Y[y].sort((a,b)=>(a.x-b.x)*y);
  const f=Y[1].length-Y[-1].length;if(Math.abs(f)>1){const y=f>0?1:-1,i=Y[y].findLastIndex(q=>q.cins!==KAL);if(i>=0){const q=Y[y].splice(i,1)[0];q.yan=-y;Y[-y].push(q)}}
  for(const y of[1,-1]){const uc=y>0?D.al[1]-h.x:h.x-D.al[0];Y[y].forEach((q,i)=>{q.sira=i;if(uc<1.5+.8*i)q.sira=i+4})}}
 // kılıçlı asker, sürü başı ve kurt da aynı haktan yer; bekleyen okçuya sıra açılır
 const hak=Math.min(ENCOK,D.hak);let v=vuran(E);S.ay=0;const ok=S.okB>.8&&E.some(q=>(q.ad==='okcu'||q.cins===YUV)&&diri(q))?1:0;S.okB=Math.max(0,S.okB-.004);
 for(const q of E){const k=q.ad==='kurt';if(!k&&q.ad!=='asker'&&q.ad!=='bas')continue;if(q.d!=='yer'||q.bek>.06)continue;const u=Math.min(Math.abs(a.x-q.x),Math.abs(m.x-q.x));if(u>(k?4:3.4))continue;if(v<hak){v++;S.ay++}else q.bek=.15}
 if(v<hak-ok&&S.sonS<=0){const q=E.filter(q=>(q.ad==='er'&&!q.geri||q.ad==='yilan')&&q.d==='yer'&&q.h&&q.bek<=0&&!q.izin&&!['dus','kalk'].includes(q.h.d)).sort((a,b)=>Math.abs(a.x-a.h.x)-Math.abs(b.x-b.h.x))[0];if(q){q.izin=1;q.izT=0;S.sonS=S.kiz>0?.4:.78-.07*zh(S)}}
 const dolu=vuran(E)+S.ay>=hak;for(const q of E)q.kis=dolu&&!saldiran(q)?1:0}   // kis: sıra doluyken vurulunca karşı saldırıya kalkmaz
/* ortak: itilme, uçurum, zemin */
function yuru(e,hx,dt,olay,ek=9){e.vx+=(hx-e.vx)*Math.min(1,dt*ek);let nx=e.x+(e.vx+e.itme)*dt;const h=zemin(nx,e.y+.1);
 if(h<-50){if(Math.abs(e.itme)>3&&e.d==='yik'){e.uc=1;e.vy=1.5;e.x=nx;e.can=0;e.oy=Math.sign(e.itme);gec(e,'olu');olay('ucurum',e);olay('oldu',e);return}nx=e.x;e.vx=0}
 e.x=e.d==='yik'&&zemin(sik(nx,e.alan[0]-1.6,e.alan[1]+1.6),e.y+.1)<-50?nx:sik(nx,...e.alan);const y=zemin(e.x,e.y+.1);if(y>-50)e.y+=(y-e.y)*Math.min(1,dt*12)}
const govde=(e,h,dt)=>{const u=h.x-e.x;if(!['kacin','asir','yar'].includes(h.d)&&Math.abs(u)<.72&&Math.abs(h.y-e.y)<.9)e.x-=(u>0?1:-1)*Math.min(.72-Math.abs(u),dt*4)};
function ortak(S,e,h,dt,olay,E){e.st+=dt;e.itme*=Math.exp(-(e.d==='yik'?3.6:6)*dt);
 if(e.d==='olu'){if(e.uc){e.vy-=17*dt;e.y+=e.vy*dt;e.x+=e.itme*dt*.6}else yuru(e,0,dt,olay);return true}
 if(e.d==='dog'){e.yon=h.x>e.x?1:-1;e.vx=e.itme=0;if(e.st>DOG[e.ad])gec(e,'yer');return true}
 if(e.d==='yik'){if(Math.abs(e.itme)>3.4)for(const q of E)if(q!==e&&(q.ad==='er'||q.ad==='okcu')&&!['olu','dog','yik'].includes(q.d)&&Math.abs(q.x-e.x)<.75&&Math.abs(q.y-e.y)<.8){gec(q,'yik');q.itme=e.itme*.72;q.can=Math.max(1,q.can-1);olay('devril',q)}
  yuru(e,0,dt,olay);if(e.d==='yik'&&e.st>1.55){gec(e,S.sin>0?'kork':'yer');e.bek=ras(.4,1)}return true}
 if(e.d==='sersem'){yuru(e,0,dt,olay);if(e.st>e.sure){gec(e,S.sin>0?'kork':'yer');e.bek=ras(.3,.8)}return true}
 if(e.d==='yara'){yuru(e,0,dt,olay);if(e.st>.34)gec(e,S.sin>0?'kork':'yer');return true}
 if(e.d==='don'){e.vx=e.itme=0;if(e.st>e.sure){gec(e,'sersem');e.sure=.45;olay('cozuldu',e)}return true}
 if(e.d==='kork'){const y=h.x>e.x?-1:1,uc=y>0?e.alan[1]-e.x:e.x-e.alan[0];e.yon=uc>.3?y:-y;yuru(e,uc>.3?y*(4.4+e.no*.25):0,dt,olay);return true}
 return false}
/* kalkanlının dönmesi bu kadar sürer: arkasına geçen vurur */
export const DONUS=.62;
function erAdim(S,e,h,dt,olay,E){if(ortak(S,e,h,dt,olay,E))return;const m=h.x-e.x,u=Math.abs(m),ayak=!['dus','kalk'].includes(h.d),hz=(S.kiz>0?1.35:1)*(1+.06*zh(S));let hx=0,ek=9;
 if(S.sin>0&&e.d==='yer'){gec(e,'kork');return}
 if(e.cins===KAL){e.yan=m>0?-1:1;if(e.d==='yer'&&(m>0)!==(e.yon>0)){e.dnT+=dt;if(e.dnT>DONUS){e.dnT=0;e.yon=-e.yon;olay('kaldon',e)}}else e.dnT=0}
 if(e.d==='boru'){e.yon=m>0?1:-1;if(gectiMi(e,dt,BORT.nefes)){S.kiz=Math.max(S.kiz,BORT.kiz);olay('borucal',e)}if(e.st>BORT.sur){gec(e,'yer');e.kS=BORT.ara;e.bek=1}yuru(e,0,dt,olay);govde(e,h,dt);return}
 if(e.cins===BOR){e.kS-=dt;if(e.d==='yer'&&e.geri&&e.kS<=0&&S.kiz<=0&&u>1.6){gec(e,'boru');olay('boru',e);return}}
 if(e.d==='kaldir'){if(e.st<YUVT.at-.3)e.yon=m>0?1:-1;if(gectiMi(e,dt,YUVT.at-.27))olay('parilti',e);if(gectiMi(e,dt,YUVT.at)){const o={ad:'eok',cins:YUV,no:S.okNo=(S.okNo+1)%9999,kim:E.indexOf(e),x:e.x+e.yon*.6,y:e.y+1.2,vx:e.yon*YUVH,vy:0,t:0,dost:0};S.ok.push(o);olay('ekaya',o)}if(e.st>YUVT.sur){gec(e,'yer');e.kS=YUVT.ara;e.bek=1}yuru(e,0,dt,olay);govde(e,h,dt);return}
 if(e.cins===YUV){e.kS-=dt*hz;if(e.d==='yer'&&ayak&&e.kS<=0&&S.okS<=0&&u>2.4&&u<9.5&&Math.abs(h.y-e.y)<1.4){if(vuran(E)+S.ay<ENCOK){e.izin=0;S.okS=.7;S.okB=0;gec(e,'kaldir');olay('ekaldir',e);return}S.okB+=dt}}
 if(e.d==='yer'){if(e.cins!==KAL)e.yon=m>0?1:-1;e.bek-=dt*hz;const hed=e.geri?sik(h.x+(m>0?-1:1)*((e.cins===YUV?5.4:3.9)+.3*Math.sin(S.t*1.3)),e.alan[0]+.2,e.alan[1]-.2):h.x+e.yan*(e.izin?1.02:e.sira>3?2.2+.5*(e.sira-4):1.75+.78*e.sira+.18*Math.sin(S.t*1.6+e.no*2.1)),f=hed-e.x,gecis=(e.x-h.x)*e.yan<.3;
  hx=Math.abs(f)>.14?Math.sign(f)*Math.min(gecis?3.6:e.izin?3.5*hz:2.5*hz,Math.abs(f)*4):0;if(!ayak&&u<2.4)hx=-e.yon*1.5;
  if(e.cins===KAL){hx=sik(hx,-2.5,2.5);if((m>0)!==(e.yon>0))hx*=.25}else if(Math.abs(hx)>2.6&&!e.izin)e.yon=hx>0?1:-1;
  if(e.izin){e.izT+=dt;if(!ayak||e.izT>3.5)e.izin=0;else if(u<1.32&&Math.abs(h.y-e.y)<1.2&&S.vurS<=0&&(e.cins!==KAL||(m>0)===(e.yon>0))){S.vurS=.5;e.izin=0;e.yon=m>0?1:-1;gec(e,'hazir');e.vurdu=false;olay('erhazir',e)}}}
 else if(e.d==='hazir'){const hh=dt*.05*zh(S);e.st+=hh;if(gectiMi(e,dt+hh,ERT.hazir-.2))olay('parilti',e);if(e.st>ERT.hazir){gec(e,'saldir');olay('ersavur',e)}}
 else if(e.d==='saldir'){hx=e.yon*4;ek=26;if(e.st>ERT.vurus)gec(e,'dinlen')}
 else if(e.d==='dinlen'){if(e.st>ERT.dinlen*(1-.06*zh(S))){gec(e,'yer');e.bek=ras(.8,1.9)/hz;if(Math.random()<.35)e.yan=-e.yan}}
 else gec(e,'yer');
 yuru(e,hx,dt,olay,ek);if(e.d!=='yer'||Math.abs(hx)<2.6)govde(e,h,dt)}
function okcuAdim(S,e,h,dt,olay,E){if(ortak(S,e,h,dt,olay,E))return;const m=h.x-e.x,u=Math.abs(m),ayak=!['dus','kalk'].includes(h.d),D=S.D[S.no]||S.D[S.D.length-1];let hx=0;
 if(S.sin>0&&e.d==='yer'){gec(e,'kork');return}
 if(e.d==='yer'){e.yon=m>0?1:-1;e.bek-=dt*(S.kiz>0?1.4:1)*(1+.08*zh(S));const y=-e.yon,uc=y>0?e.alan[1]-e.x:e.x-e.alan[0];
  if(u<3.5&&uc>.2)hx=y*2.7;else if(u<1.7&&uc<=.2)e.sik=(e.sik||0)+dt;else if(u>4.9)hx=e.yon*2.6;
  if(e.sik>.7){e.sik=0;e.kac=1.1}if(e.kac>0){e.kac-=dt;hx=e.yon*4.6}   // köşeye sıkışınca yanından kaçar
  if(ayak&&e.bek<=0&&S.okS<=0&&u>2&&u<5.6&&!(e.kac>0)&&Math.abs(h.y-e.y)<2.6&&E.filter(q=>q.ad==='okcu'&&q.d==='hazir').length<Math.max(1,D.ok)){if(vuran(E)+S.ay<ENCOK){gec(e,'hazir');S.okS=.7;S.okB=0;for(const q of E)if(q!==e)q.kis=1;olay('okcuger',e)}else S.okB+=dt}}
 else if(e.d==='hazir'){e.yon=m>0?1:-1;if(gectiMi(e,dt,OKT.hazir-.27))olay('parilti',e);if(e.st>OKT.hazir){gec(e,'saldir');const ty=h.y+(['dus','kalk'].includes(h.d)?.4:1.15),x=e.x+e.yon*.55,y=e.y+1.36,a=Math.atan2(ty-y,Math.max(1,Math.abs(h.x-x)));
   const o={ad:'eok',no:S.okNo=(S.okNo+1)%9999,kim:E.indexOf(e),x,y,vx:e.yon*Math.cos(a)*OKH,vy:Math.sin(a)*OKH,t:0,dost:0};S.ok.push(o);olay('eok',o)}}
 else if(e.d==='saldir'){if(e.st>OKT.vurus)gec(e,'dinlen')}
 else if(e.d==='dinlen'){if(e.st>OKT.dinlen){gec(e,'yer');e.bek=ras(.8,2)}}
 else gec(e,'yer');
 yuru(e,hx,dt,olay);if(!(e.kac>0))govde(e,h,dt)}
function basAdim(S,e,h,dt,olay,E){
 if(['dog','yik','kork'].includes(e.d)||e.d==='olu'&&e.uc){ortak(S,e,h,dt,olay,E);return}
 if(e.d==='kukre'){e.st+=dt;e.vx*=.8;e.itme*=Math.exp(-6*dt);yuru(e,0,dt,olay);if(gectiMi(e,dt,.55)){S.kiz=7;olay('kizdir',e)}if(e.st>1.35){gec(e,'yer');e.bek=.5}return}
 e.kS-=dt;if(e.d==='yer'&&e.kS<=0&&Math.abs(h.x-e.x)>1.5&&E.some(q=>q.ad==='er'&&diri(q))){e.kS=11;gec(e,'kukre');olay('kukre',e);return}
 const vurulan=e.d;dusmanAdim(e,h,dt,olay,E);if(vurulan!=='olu'&&e.d==='meydan')gec(e,'yer')}
/* yer altı yılanı: 'yer' yerin altında (vurulmaz), 'hazir' toprak yarılır, 'saldir' fırlar, 'dinlen' açıkta sallanır, 'gom' dalar */
function yilanAdim(S,e,h,dt,olay,E){const kz=S.kiz>0?1.35:1,m=h.x-e.x,u=Math.abs(m);if(e.d==='olu'){ortak(S,e,h,dt,olay,E);return}
 e.st+=dt;e.itme=e.vx=0;let hx=0;if(['dinlen','yara','sersem'].includes(e.d))e.acik-=dt;
 if(e.d==='dog'){if(e.st>DOG.yilan)gec(e,'yer')}
 else if(e.d==='yer'){if(S.sin>0)return;e.yon=m>0?1:-1;e.bek-=dt*kz;const ayak=!['dus','kalk'].includes(h.d),hed=e.izin?h.x+sik((h.vx||0)*.22,-.7,.7):h.x+e.yan*(2.5+.5*Math.sin(S.t*1.1+e.no*2)),f=sik(hed,...e.alan)-e.x;
  hx=Math.sign(f)*Math.min((e.izin?6.2:3.2)*kz,Math.abs(f)*6);if(e.izin){e.izT+=dt;if(!ayak||e.izT>3)e.izin=0;else if(Math.abs(f)<.3&&h.y-zemin(h.x,h.y+.1)<.9&&S.vurS<=0&&!E.some(q=>q!==e&&q.ad==='yilan'&&saldiran(q)&&Math.abs(q.x-e.x)<1.6)){S.vurS=.5+YILT.hazir-ERT.hazir;e.izin=0;hx=0;gec(e,'hazir');e.vurdu=false;olay('yilanhazir',e)}}}
 else if(e.d==='hazir'){e.st+=dt*.05*zh(S);if(e.st>YILT.hazir){e.yon=m>0?1:-1;gec(e,'saldir');olay('yilancik',e)}}
 else if(e.d==='saldir'){if(e.st>YILT.vurus){gec(e,'dinlen');e.acik=YILT.dinlen*(1-.05*zh(S));e.ust=0}}
 else if(e.d==='dinlen'){if(e.acik<YILT.dinlen-.5)e.yon=m>0?1:-1;if(e.acik<=0||S.sin>0||e.ust>=6){gec(e,'gom');olay('yilangom',e)}}
 else if(e.d==='gom'){if(e.st>.5){gec(e,'yer');e.bek=ras(1.1,2.2);e.ust=0;if(Math.random()<.5)e.yan=-e.yan}}
 else if(e.d==='don'){if(e.st>e.sure){gec(e,'sersem');e.sure=.45;olay('cozuldu',e)}}
 else if(e.d==='sersem'){if(e.st>e.sure)gec(e,'dinlen')}
 else if(e.d==='yara'){if(e.st>.26)gec(e,'dinlen')}
 else if(e.d==='kork'){if(e.st>.5)e.izin=0}
 else gec(e,'yer');
 e.x=sik(e.x+hx*dt,...e.alan);e.vx=hx;const y=zemin(e.x,99);if(y>-50)e.y=y}
/* bir düşmanın adımı; h: kime dönük */
export function adim(S,e,h,dt,olay,E){e.h=h;e.kz=S.kiz>0&&diri(e)?1:0;e.ad==='er'?erAdim(S,e,h,dt,olay,E):e.ad==='yilan'?yilanAdim(S,e,h,dt,olay,E):e.ad==='okcu'?okcuAdim(S,e,h,dt,olay,E):basAdim(S,e,h,dt,olay,E)}
/* sürü başı düştü: kalanlar korkar, kaçar, biraz sonra dağılır */
export function basDustu(S,E,olay){if(!E.some(q=>TUR[q.ad]&&diri(q)))return;S.sin=3.6;S.kiz=0;for(const q of E)if(TUR[q.ad]&&diri(q)&&!['yik','sersem','don','dog'].includes(q.d))gec(q,'kork');olay('sindi',{x:0,y:0,no:S.no})}
/* Karlı geçidin kurtları: üç kar kurdu, bir ak kurt (alfa). E'nin sonuna eklenir; iki telefonda da aynı sırada */
export const karKurtlari=u=>[kurt(u,1),kurt(u,1),kurt(u,0)].map((q,i)=>Object.assign(q,{kar:1,alfa:i===2?1:0,no:i===2?0:1,d:'olu',st:99,can:0}));
/* ak kurt düştü: sürü korkar, kaçar, dağılır */
export function alfaDustu(E,olay){let n=0;for(const q of E)if(q.ad==='kurt'&&q.kar&&!q.alfa&&diri(q)){q.dag=1;q.alan=[q.alan[0]-5,q.alan[1]+5];if(!['don','sersem'].includes(q.d))gec(q,'kork');n++}if(n)olay('surudag',{x:0,y:0})}
/* ---- düşman okları ---- */
export const OKH=12.5,OKTAM=.19;
const onden=(k,o)=>Math.sign(o.vx)===-k.yon,kalkanda=k=>k.d==='kalkan'||k.d==='yar';
/* K: bu telefonun karar verdiği kişi; A: Aragon (kalkanı ötekine de siper). E yalnız oyunu yürüten telefonda verilir. */
export function okAdim(S,K,A,dt,olay,{E=null,kub=null,vur}={}){let j=0;
 for(const o of S.ok){o.t+=dt;o.x+=o.vx*dt;o.y+=o.vy*dt;const ky=o.cins===YUV;let bit=o.t>(ky?2.6:1.5)||o.bit;
  if(ky){const g=zemin(o.x,o.y+.2)+YUVR;if(g<-50)o.vy-=15*dt;else if(o.y>g+.02)o.vy-=15*dt;else if(g>o.y+.5)bit=true;else{o.y=g;o.vy=0}}
  if(!bit&&kub&&!o.dost&&Math.abs(o.x-kub.x)<kub.r){bit=true;olay('okkalkan',{x:o.x,y:o.y-1.1,yon:-Math.sign(o.vx),no:o.no,ad:'kub'})}
  if(!bit&&o.dost&&E){for(const q of E){if(['olu','bekle','dog'].includes(q.d)||gomulu(q)||Math.abs(q.x-o.x)>.6||Math.abs(q.y+1-o.y)>1.1)continue;okVur(q,true,Math.sign(o.vx),olay,q.ad==='bas'||q.ad==='asker'?6:9);bit=true;olay('eokyok',o);break}}
  if(!bit&&!o.dost&&!o.durdu){
   // siper: kalkanın arkasına geçen ok kimseye değmez (karşı telefon kararı az sonra yollar)
   if(K!==A&&kalkanda(A)&&onden(A,o)&&Math.abs(o.x-A.x)<.5&&Math.abs(o.y-A.y-1.05)<1)o.durdu=1;
   else if((ky?Math.abs(o.x-K.x)<.62&&K.y<o.y+.30&&K.y>o.y-1.6:Math.abs(o.x-K.x)<.44&&o.y>K.y+(K.d==='kacin'?-.2:.1)&&o.y<K.y+1.85)&&!o.gecti){
    if(kalkanda(K)&&(onden(K,o)||K.d==='kalkan')){if(K.d==='kalkan'&&K.st<OKTAM&&!K.kacele&&onden(K,o)){o.dost=1;o.t=0;const q=E&&E[o.kim],h=q&&q.d!=='olu'?Math.atan2(q.y+1.1-o.y,Math.max(1,Math.abs(q.x-o.x))):0;o.vx=K.yon*(ky?9:Math.cos(h)*OKH*1.7);o.vy=ky?2.4:Math.sin(h)*OKH*1.7;K.kilis=Math.max(K.kilis||0,1.6);K.sars=K.st+.2;olay('oksektir',o)}
     else{bit=true;if(K.d==='kalkan')K.yon=-Math.sign(o.vx);K.sars=K.st+.24;K.itme=-K.yon*1.1;olay('okkalkan',{x:K.x,y:K.y,yon:K.yon,no:o.no,ad:'aragon'})}}
    else if(K.koru>0||['dus','kalk','asir','tutun','tirman'].includes(K.d)){o.gecti=1;if(K.d==='kacin')olay('siyrildi',K)}
    else{bit=true;K.can--;K.itme=Math.sign(o.vx)*(ky?4.4:2.6);K.koru=.8;olay('eokyok',o);if(K.can<=0){K.can=0;gec(K,'dus');vur('dustu',K)}else{gec(K,'yara');vur('yara',K)}}}}
  if(!bit)S.ok[j++]=o}
 S.ok.length=j}
export const okSil=(S,no)=>{for(const o of S.ok)if(o.no===no)o.bit=1};
/* ---- kalkanla yar geç ---- */
export function yarCarp(k,E,olay){if(k.d!=='yar'||k.st>.44)return;for(const e of E){if(['olu','bekle','dog'].includes(e.d)||gomulu(e)||k.vurdu?.includes(e))continue;const u=(e.x-k.x)*k.yon;if(u<-.25||u>1.25||Math.abs(e.y-k.y)>1.2)continue;(k.vurdu||=[]).push(e);e.oy=k.yon;e.izin=0;if(e.cins===KAL)kalkanDus(e,k.yon,olay);
  if(e.ad==='er'||e.ad==='okcu'){e.can=Math.max(0,e.can-1);e.itme=k.yon*ras(8.5,10.5);if(e.can<=0){gec(e,'olu');olay('oldu',e)}else gec(e,'yik')}
  else if(e.ad==='kurt'){gec(e,'sersem');e.sure=1.1;e.itme=k.yon*6}
  else{gec(e,'sersem');e.sure=e.ad==='bas'?.7:1;e.itme=k.yon*3.4;k.st=Math.max(k.st,.40)}
  olay('yarcarp',e)}}
/* kalkan Meri'yi örter mi: Aragon düşmana dönük, Meri arkasında ve yakında */
export const siper=(a,m,q)=>kalkanda(a)&&(q.x-a.x)*a.yon>0&&(a.x-m.x)*a.yon>-.15&&Math.abs(a.x-m.x)<2.6&&Math.abs(a.y-m.y)<1.2;
export const sirtta=(a,m)=>kalkanda(a)&&(a.x-m.x)*a.yon>-.15&&Math.abs(a.x-m.x)<2.6&&Math.abs(a.y-m.y)<1.2;
/* ödül: düşenden çıkan ışık tanesi sayısı ve tanenin verdiği */
export const TANE={er:3,okcu:4,bas:12,asker:6,kurt:3,yilan:6},TISIK=.018,TCAN=.11;
