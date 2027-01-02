// Yol kaydı: nereye ulaşıldı, hangi bölümde hangi tablet parçası bulundu. Telefonda durur; iki kişilik oyunda iki telefon da kendi kaydını tutar.
/* duraklar harita sırasıyla; kat: kat.js'teki bölüm numarası (tablet parçası olan duraklar) */
export const DURAK=[{ad:'Avlu',den:'Avludan',kat:0},{ad:'Tünel',den:'Tünelden',kat:1},{ad:'Taş bekçi',den:'Taş bekçiden'},{ad:'Göl kıyısı',den:'Göl kıyısından',kat:2},{ad:'Göl canavarı',den:'Göl canavarından'},{ad:'Ada',den:'Adadan'},{ad:'Karlı geçit',den:'Karlı geçitten',kat:3},{ad:'Taş boğa',den:'Taş boğadan'}];
const ANH='mk-kayit',SON=DURAK.length-1,al=k=>{try{return localStorage.getItem(k)}catch{return null}};
const tam=(v,en)=>Number.isInteger(v)&&v>=0&&v<=en?v:0;
/* yer: ulaşılan en uzak durak, son: en son oynanan, b: biten duraklar (bit), p: bölümlerin parçaları (bit) */
const K={v:1,yer:0,son:0,b:0,p:[0,0,0,0]};
{let q=null;try{q=JSON.parse(al(ANH))}catch{}
 if(q&&q.v===1){K.yer=tam(q.yer,SON);K.son=Math.min(tam(q.son,SON),K.yer);K.b=tam(q.b,255);if(Array.isArray(q.p))K.p=K.p.map((_,i)=>tam(q.p[i],7))}
 // harita gelmeden önce oynayanlar her bölümü açık görüyordu; onlardan geri alınmaz. ?acik=1 deneme içindir
 else if(al('mk-rivayet')||al('avlu-hiz'))K.yer=5;
 if(K.b>>5&1&&K.yer<6)K.yer=6;   // Ada'yı Karlı geçit gelmeden önce bitirenlere yolun devamı açılır
 if(new URLSearchParams(location.search).get('acik')==='1')K.yer=SON}
const yaz=()=>{try{localStorage.setItem(ANH,JSON.stringify(K))}catch{}};yaz();   // hemen yazılır: hız ayarı da ilk girişte kaydolur, yeni oyuncu eskiye karışmasın
let simdi=0;
export const kayit=()=>K,durakSimdi=()=>simdi;
/* oyun bu duraktan başlıyor: öncekiler bitmiş sayılmaz */
export function basladi(i){simdi=i;K.son=i;if(i>K.yer)K.yer=i;yaz()}
/* oynarken bir sonraki durağa varıldı */
export function vardi(i){if(i===simdi)return;if(i===simdi+1)K.b|=1<<simdi;simdi=i;K.son=i;if(i>K.yer)K.yer=i;yaz()}
export function bitti(){K.b|=1<<simdi;if(simdi<SON&&simdi+1>K.yer)K.yer=simdi+1;yaz()}
export function parcaYaz(kat,i){if(K.p[kat]===undefined||K.p[kat]>>i&1)return;K.p[kat]|=1<<i;yaz()}
export const parcaSay=kat=>{let n=0;for(let b=K.p[kat]||0;b;b>>=1)n+=b&1;return n};
