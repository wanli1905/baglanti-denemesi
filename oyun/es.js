// Eşleme: oyunun o anki hâlini kısa bir pakete çevirir, öteki telefonda iki paket arasını doldurur. Çizim yok.
const y3=v=>typeof v==='number'?Math.round(v*1000)/1000:v;
// taşınan alanlar: ilk grup iki paket arasında doldurulur, ikinci grup eski paketten okunur
const AR=[['x','y','vx','vy','zz'],['yon','d','kos','can','sars','indi','kenar','tepe','guc','koru','kac','kut','kilis','celik']];
const ME=[['x','y','vx','vy'],['yon','d','kenar','tepe','yuz','can','ger','atT','nis','yap','isi']];
const DU=[['x','y','vx','hx','hy','hz','egim','ax'],['yon','d','can','zirh','agir','say','bek','sure','faz','isikli','isikT','tur','kol','hd','tir','kutlu','isa','geri','kab']];
const SU=[['x','y','vx'],['yon','d','can','hd','sure','isa','sira','kz','en','cins']];
export const TIP={ar:AR,me:ME,du:DU,su:SU};
export const paketle=(k,[S,D])=>[S.map(n=>y3(k[n]??0)),D.map(n=>y3(k[n]??0)),y3(k.st)];
export function sayilar(p,[S,D]){return Array.isArray(p)&&Array.isArray(p[0])&&Array.isArray(p[1])&&p[0].length===S.length&&p[1].length===D.length&&p[0].every(Number.isFinite)&&Number.isFinite(p[2])}
/* a ile b arasında u (0..1); gs: paketler arası saniye, hiz: oyun hızı */
export function ac(k,a,b,u,[S,D],gs,hiz){const kop=Math.abs(b[0][0]-a[0][0])>3||Math.abs(b[0][1]-a[0][1])>3,ayni=a[1][1]===b[1][1]&&b[2]>=a[2];
 S.forEach((n,i)=>{k[n]=kop?b[0][i]:a[0][i]+(b[0][i]-a[0][i])*u});const q=kop?b:a;D.forEach((n,i)=>{k[n]=q[1][i]});k.st=kop?b[2]:ayni?a[2]+(b[2]-a[2])*u:a[2]+gs*u*hiz}
/* gelen paketleri saatine göre dizer; gecikme dalgalanınca tampon kendiliğinden büyür */
export class Tampon{
 constructor(en=60){this.en=en;this.sil()}
 sil(){this.l=[];this.fark=Infinity;this.pay=this.en;this.no=-1}
 ekle(m,t){if(m.n<=this.no&&this.no-m.n<900)return false;this.no=m.n;const f=t-m.z;if(f<this.fark)this.fark=f;else this.fark+=.02;const d=f-this.fark+38;this.pay+=d>this.pay?(d-this.pay)*.35:(Math.max(this.en,d)-this.pay)*.01;this.pay=Math.min(220,this.pay);this.l.push(m);if(this.l.length>50)this.l.shift();return true}
 saat(t){return t-this.fark-this.pay}
 bul(h){const l=this.l;if(!l.length)return null;let a=l[0],b=l[0];for(let i=l.length-1;i>=0;i--)if(l[i].z<=h){a=l[i];b=l[i+1]||l[i];break}return{a,b,u:b.z>a.z?Math.max(0,Math.min(1,(h-a.z)/(b.z-a.z))):0,gs:(b.z-a.z)/1000,bos:h-l[l.length-1].z}}
}
