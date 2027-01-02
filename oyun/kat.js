// Katlı bölümler: üst yol, alt yol, ışıkla açılan gizli oda ve basamaklar, bölüm başına üç tablet parçası.
// Çizim yok; kural.js gibi iki telefonda da okunur. Yeni bölüm eklemek için KAT tablosuna satır eklenir.
// Katlar sürü alanlarının (dalga al) DIŞINDA durur: düşmanlar tek katlı yerde dövüşür.
// yer girdisi [sol, sağ, üst, kalınlık, bayrak]: kalınlık yoksa dibe kadar dolu; 0 ince taş (alttan geçilir, üstüne konulur, çubuk aşağı inilir);
// artı sayı altı boş döşeme (tavan olur). bayrak 1 tutunulmaz, 2 geçici (düşünce buraya dönülmez)
import {YERLER} from './kural.js';
const sik=(v,a=0,b=1)=>v<a?a:v>b?b:v;
/* kapi: gizli oda ağzı (x, taban, tavan altı); oda: arkasındaki oyuk [sol,sağ]; bas: ışık yandıkça duran basamaklar; parca: [x, ayak yüksekliği] */
export const KAT={
 0:{yer:[[-50,-38,0],[-38,-31,0,.9],[-38,-17,-3],[-29.4,-25.8,.6,0],[-23.5,-19.9,1.4,0],[-26.4,-23.9,4.3,0],[27,28.9,-1.8,0]],
  kapi:[{x:-31,y:-3,t:-.9,oda:[-38,-31]}],bas:[],parca:[[-25.3,4.3],[-36,-3],[28.1,-1.8]],ayrim:-31},
 1:{yer:[[731,737,0,.9],[731,761,-3],[738.8,742.6,.7,0],[745,748.6,1.5,0],[751,754.6,1.5,0],[757,759.6,.7,0],[748.9,750.9,4.4,0],
   [837,863,.6],[839,842.4,4.2,0],[844.8,848.2,5,0],[850.6,854,5,0],[856.4,859.8,4.2,0],[847.4,850.4,9.4,0]],
  kapi:[{x:737,y:-3,t:-.9,oda:[731,737]}],bas:[[854.6,856,6.6],[852.1,853.6,8.1]],parca:[[749.9,4.4],[732.8,-3],[848.6,9.4]],ayrim:737},
 2:{yer:[[450.6,452.3,2.9,0],[514.7,516.7,2.9,0],[589.9,591.9,8.1,0]],
  kapi:[],bas:[[590.4,591.8,5.1],[592.6,594,6.6]],parca:[[451.4,2.9],[515.7,2.9],[590.8,8.1]]},
 // Karlı geçit: yol konağı. Üstte yıkık çatı kirişleri, altta konağın mahzeni; son parça buzlu yokuşun üstünde
 3:{yer:[[969,975,0,.9],[969,993,-3],[976.8,980.4,.8,0],[982.2,985.6,1.7,0],[987.4,990.6,.9,0],[981.8,984.2,4.6,0],[1025.4,1028,5.2,0]],
  kapi:[{x:975,y:-3,t:-.9,oda:[969,975]}],bas:[[1029.4,1031,3.7]],parca:[[983,4.6],[970.8,-3],[1026.4,5.2]],ayrim:975}};
const DEG={};
for(const n in KAT){const Q=KAT[n];for(const q of Q.yer)YERLER.push(q);
 const d=DEG[n]={kapi:Q.kapi.map(k=>[k.x-.4,k.x+.4,k.t,k.t-k.y+1.4,1]),bas:Q.bas.map(([a,b])=>[a,b,-99,0,2])};YERLER.push(...d.kapi,...d.bas)}
/* n: bölüm (0 avlu, 1 tünel, 2 göl kıyısı, -1 yok); k: gizli kapı 0..1; b: basamak 0..1; al: alınan parçalar (bit) */
export const yeni=(n=-1)=>{const Q=KAT[n],S={n:Q?n:-1,k:Q?Q.kapi.map(()=>0):[],b:Q?Q.bas.map(()=>0):[],al:0};uygula(S);return S};
/* durumu yere işler: kapalı kapı geçit vermez, basamak yalnız ışıkta basılır */
export function uygula(S){for(const n in DEG){const ac=+n===S.n,Q=KAT[n],d=DEG[n];d.kapi.forEach((q,i)=>{q[2]=ac&&S.k[i]>.7?-99:Q.kapi[i].t});d.bas.forEach((q,i)=>{q[2]=ac&&S.b[i]>.35?Q.bas[i][2]:-99})}}
const ayakta=k=>!['dus','kalk','uyan'].includes(k.d);
/* bir adım; yalnız oyunu yürüten telefon çağırır. Parçayı ikisinden biri alınca ikisine de yazılır */
export function adim(S,a,m,dt,olay,yanik=0){const Q=KAT[S.n];if(!Q)return;
 Q.kapi.forEach((k,i)=>{const o=S.k[i];if(o>0){S.k[i]=Math.min(1,o+dt/1.5);return}if(yanik>0&&Math.abs(m.x-k.x)<7&&Math.min(Math.abs(a.x-k.x),Math.abs(m.x-k.x))<5&&Math.min(a.y,m.y)<k.y+2){S.k[i]=.001;olay('kkapi',{x:k.x,y:k.y})}});
 Q.bas.forEach(([a0,b0,h],i)=>{const x=(a0+b0)/2,ac=yanik>0&&Math.abs(m.x-x)<9,o=S.b[i],v=sik(o+(ac?dt*2.4:-dt*1.1));if(o<=.35&&v>.35)olay('kbas',{x,y:h});S.b[i]=v});
 uygula(S);
 Q.parca.forEach(([x,y],i)=>{if(S.al>>i&1)return;for(const k of[a,m])if(ayakta(k)&&Math.abs(k.x-x)<.75&&Math.abs(k.y-y)<1){S.al|=1<<i;olay('kparca',{x,y,no:i});return}})}
/* öteki telefona giden ve gelen durum */
const y2=v=>Math.round(v*100)/100;
export const paket=S=>[S.n,S.al,...S.k.map(y2),...S.b.map(y2)];
export function ac(S,p){if(p[0]!==S.n)return false;S.al=p[1]|0;const a=S.k.length;S.k=p.slice(2,2+a);S.b=p.slice(2+a,2+a+S.b.length);uygula(S);return true}
/* x katlı kısımda mı: kamera biraz açılır */
export const katta=(S,x)=>{const Q=KAT[S.n];return !!Q&&Q.yer.some(([a,b,h,t])=>t===0&&x>a-2.5&&x<b+2.5)};
