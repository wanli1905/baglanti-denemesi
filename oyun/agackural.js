// Yetenek ağacı: düğüm tablosu, puan, mühür, yuva ve o an geçerli olan hamleler. Çizim ve dövüş yok (dövüş: agacvur.js, ekran: agac.js).
import {kayit} from './kayit.js';import {AG} from './agachal.js';export {AG};
/* kol: c Çelik (Aragon), i Işık (Meri), b Bağ (ikisi). ku: kuşak; birinci 1, ikinci 2 puan. yuva: tuşa konabilir; tek: yalnız tek kişilikte konur */
export const DUGUM=[
 {id:'bitir',kol:'c',ku:1,ad:'Bitirici',ne:'Dördüncü vuruşun güçlenir.',nasil:'Art arda dört kez vur.',m:[['Kaldıran','Düşmanı havaya kaldırır; havadayken yarası büyür.'],['Savuran','Geniş döner, önündekini de arkandakini de savurur.']]},
 {id:'agr',kol:'c',ku:1,ad:'Ağır vuruş',ne:'Zırhı ve kalkanı kıran vuruş.',nasil:'Vur’u basılı tut.',yuva:1,m:[['Yakına','Dibindekine çok sert iner.'],['Uzağa','Yerden giden bir dalga yollar.']]},
 {id:'drb',kol:'c',ku:1,ad:'Kalkan darbesi',ne:'Kalkanınla iter, yer açarsın.',nasil:'Kalkan açıkken Vur’a bas.',yuva:1,m:[['Sersemleten','Vurduğun düşman bir süre kalkamaz.'],['Çarptıran','Savrulan, arkasındakine de çarpar.']]},
 {id:'yavas',kol:'c',ku:2,ad:'Yavaş an',ne:'Tam karşılayınca düşmanlar ağırlaşır.',nasil:'Kılıç parladığı an kalkana bas.',m:[['Uzun','Ağırlık iki kat uzun sürer.'],['Sert','İlk vuruşun iki kat yaralar.']]},
 {id:'arka',kol:'c',ku:2,ad:'Arkaya geçiş',ne:'Kaçınırken düşmanın içinden geçersin.',nasil:'Düşmana doğru Kaçın.',yuva:1,m:[['Sırtı açan','Geçtiğin düşman arkası dönük kalır.'],['Kesen','Geçerken kılıcın da keser.']]},
 {id:'isok',kol:'i',ku:1,ad:'Işık oku',ne:'Meri’nin ışık oku güçlenir.',nasil:'Parlak oku gerip bırak.',tekN:'Işık’a bas: Meri ışık oku atar.',m:[['Delen','Arkadaki iki düşmana da geçer.'],['Patlayan','Değdiği yerde patlar.']]},
 {id:'ucok',kol:'i',ku:1,ad:'Üçlü ok',ne:'Hızlı ok üçe çıkar.',nasil:'Yay tuşuna bas.',tekN:'Meri kendiliğinden atar.',m:[['Yelpaze','Her ok ayrı düşmana gider.'],['Art arda','Üçü de aynı düşmana iner.']]},
 {id:'zincir',kol:'i',ku:2,ad:'Zincir buz',ne:'Dondurma yandakine sıçrar.',nasil:'Kar tanesine bas.',tekN:'Işık’ı basılı tut ya da yuvaya koy.',yuva:1,tek:1,m:[['Uzun','Bir düşmana sıçrar, buz uzun durur.'],['Kalabalık','Üç düşmana birden sıçrar.']]},
 {id:'sifa',kol:'i',ku:2,ad:'Şifa halkası',ne:'İyileştirme yerde ışıklı bir halka bırakır.',nasil:'İyileştir’e bas, halkada kalın.',tekN:'Meri sarınca olur ya da yuvaya koy.',yuva:1,tek:1,m:[['Can veren','İçinde durdukça canın dolar.'],['Ağırlaştıran','İçine giren düşman yavaşlar.']]},
 {id:'kirik',kol:'b',ku:1,ad:'Kırılan buz',ne:'Donmuş düşman güçlü vuruşla parçalanır.',nasil:'Meri dondursun, Aragon güçlü vursun.',tekN:'Işık’ı basılı tut: dondurur. Sonra güçlü vur.',m:[['Geniş','Parçalar uzaktakini de yaralar.'],['Donduran','Çevredekiler de donar.']]},
 {id:'seken',kol:'b',ku:2,ad:'Seken ışık',ne:'Kalkana çarpan ışık oku üçe bölünür.',nasil:'Kalkan açıkken Meri ışık oku atsın.',tekN:'Kalkan açıkken Işık’a bas.',m:[['Üç hedefe','Her parça ayrı düşmana gider.'],['Tek hedefe','Üçü de aynı düşmana iner.']]},
 {id:'mhr',kol:'b',ku:2,ad:'Meher vuruşu',ne:'Işık dolunca ikiniz birlikte vurursunuz.',nasil:'İkili tuşu parlayınca ikiniz de basın.',tekN:'Işık dolunca çıkan İkili tuşuna bas.',m:[['Yıkan','Çevredeki herkesi yaralar.'],['Saran','İkinizin canını da doldurur.']]}];
export const KOL={c:['Çelik','Aragon'],b:['Bağ','ikiniz'],i:['Işık','Meri']},KUSAK2=4,N=DUGUM.length,no=id=>DUGUM.findIndex(d=>d.id===id);
const ANH='mk-agac',A={v:1,a:DUGUM.map(()=>0),m:DUGUM.map(()=>1),y:['','']};   // a: açık mı, m: seçili mühür, y: yuvalar
const BOL=()=>new URLSearchParams(globalThis.location?.search||'').get('acik')==='1';   // deneme: bütün puanlar
const bit=b=>{let n=0;for(;b;b>>=1)n+=b&1;return n};
export const kazanilan=()=>{if(BOL())return 21;const K=kayit();return 2*bit(K.b)+K.p.reduce((t,p)=>t+bit(p),0)};
export const harcanan=(ku=0)=>DUGUM.reduce((t,d,i)=>t+(A.a[i]&&(!ku||d.ku===ku)?d.ku:0),0),kalan=()=>Math.max(0,kazanilan()-harcanan());
export const agac=()=>A,acikMi=i=>!!A.a[i],kusakAcik=()=>harcanan(1)>=KUSAK2;
{let q=null;try{q=JSON.parse(localStorage.getItem(ANH))}catch{}
 if(q&&q.v===1&&Array.isArray(q.a)&&Array.isArray(q.m)){A.a=A.a.map((_,i)=>+!!q.a[i]);A.m=A.m.map((_,i)=>q.m[i]===2?2:1);if(Array.isArray(q.y))A.y=A.y.map((_,j)=>DUGUM.some((d,i)=>d.id===q.y[j]&&d.yuva&&A.a[i])?q.y[j]:'')}
 if(A.y[0]&&A.y[0]===A.y[1])A.y[1]='';
 // kayıt silinmişse puanı yetmeyen düğüm açık kalmasın
 for(let i=N-1;i>=0&&harcanan()>kazanilan();i--)if(DUGUM[i].ku===2)A.a[i]=0;for(let i=N-1;i>=0&&harcanan()>kazanilan();i--)A.a[i]=0;A.y=A.y.map(y=>A.a[no(y)]?y:'')}
let es=null,rol=null,dinle=()=>{};
const yaz=()=>{try{localStorage.setItem(ANH,JSON.stringify(A))}catch{}ayarla();dinle()};
/* neden açılamaz: '' açılır, 'kusak' önce 4 puan, 'puan' yetmez */
export const engel=i=>A.a[i]?'':DUGUM[i].ku===2&&!kusakAcik()?'kusak':kalan()<DUGUM[i].ku?'puan':'';
export function dugumAc(i,m=1){if(A.a[i]||engel(i))return false;A.a[i]=1;A.m[i]=m===2?2:1;const d=DUGUM[i];if(d.yuva&&!A.y.includes(d.id)){const j=A.y.indexOf('');if(j>=0)A.y[j]=d.id}yaz();return true}
/* geri alma bedelsiz; yalnız ikinci kuşak açıkken birinci kuşak 4 puanın altına inemez */
export const geriEngel=i=>!!A.a[i]&&DUGUM[i].ku===1&&harcanan(2)>0&&harcanan(1)-1<KUSAK2;
export function dugumGeri(i){if(!A.a[i]||geriEngel(i))return false;A.a[i]=0;A.y=A.y.map(y=>y===DUGUM[i].id?'':y);yaz();return true}
export function hepsiGeri(){A.a.fill(0);A.y=['',''];yaz()}
export function muhur(i,m){A.m[i]=m===2?2:1;if(A.a[i])yaz()}
/* hamleyi j. yuvaya koyar; öteki yuvadaysa yer değiştirirler, zaten oradaysa çıkar */
export function yuvaKoy(i,j){const id=DUGUM[i].id;if(!A.a[i]||!DUGUM[i].yuva)return;if(A.y[j]===id)A.y[j]='';else{const k=A.y.indexOf(id);if(k>=0)A.y[k]=A.y[j];A.y[j]=id}yaz()}
/* ---- iki telefon ---- */
export const paket=()=>A.a.map((a,i)=>a?A.m[i]:0);
export const gecerli=v=>Array.isArray(v)&&v.length===N&&v.every(q=>q===0||q===1||q===2);
/* r: null tek, 'aragon' ya da 'meri'. Çelik Aragon'un, Işık Meri'nin telefonundan gelir; Bağ'ı biri açsa yeter, ikisi de açtıysa Aragon'un mührü geçer */
export function esAl(v){es=gecerli(v)?v:null;ayarla()}
export function rolAyar(r){rol=r;if(!r)es=null;ayarla()}
function ayarla(){const b=paket(),e=es||b.map(()=>0),[ar,me]=rol==='meri'?[e,b]:[b,e];DUGUM.forEach((d,i)=>{AG[d.id]=!rol?b[i]:d.kol==='c'?ar[i]:d.kol==='i'?me[i]:ar[i]||me[i]})}
export const rolu=()=>rol,esi=i=>es?es[i]:0;
export const yuvalar=()=>A.y.map(y=>{const d=DUGUM[no(y)];return d&&AG[y]&&!(d.tek&&rol)?y:''});
export const degisince=f=>{dinle=f};
ayarla();
