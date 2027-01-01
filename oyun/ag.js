// İki telefonu doğrudan bağlar. Oyunu bilmez: sağlam yol (sırayla, kayıpsız) ve hızlı yol (konumlar; kaybolan beklenmez).
// Buluşma için PeerJS'in ücretsiz servisi kullanılır, oyun verisi oradan geçmez.
const YEREL=['localhost','127.0.0.1'].includes(location.hostname);
const ON='iki-yaka-14-',HARF='ABCDEHKMNPRSTUVYZ23456789',simdi=()=>performance.now();
const AYAR={debug:0,config:{iceServers:YEREL?[]:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}]}};
if(YEREL)Object.assign(AYAR,{host:'127.0.0.1',port:+(new URLSearchParams(location.search).get('ps')||9123),path:'/',secure:false});
export const varMi=()=>typeof window.Peer==='function'&&typeof RTCPeerConnection==='function';
export const kodTemiz=k=>String(k||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5);
export const YOKLA=250,SESSIZ=1500,KOPTU=6000;
export class Ag{
 /* olaylar: bagli(ilk), koptu(), mesaj(m), hizli(m), durum(yazi) */
 constructor(o){this.o=o;this.ev=false;this.kod='';this.bagli=false;this.ilk=true;this.kopma=0;this.gec=0;this.deneme=0;this.son=0;this.gecikme=[];this.fark=Infinity;this.kapali=false;
  setInterval(()=>{if(!this.bagli||document.hidden)return;this.yolla({_:'p',z:simdi()},1);if(this.don){if(this.son>this.don)this.don=0;else if(simdi()-this.don>2200){this.don=0;return this.kop()}}if(simdi()-this.son>KOPTU)this.kop()},YOKLA);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)return;this.son=this.don=simdi();this.tazele()})}
 tazele(){const p=this.peer;if(p&&p.disconnected&&!p.destroyed)try{p.reconnect()}catch{}}
 _kur(id){return new Promise((ol,olmaz)=>{const p=this.peer=id?new window.Peer(id,AYAR):new window.Peer(AYAR);const z=setTimeout(()=>olmaz(new Error('zaman')),15000);
   p.on('open',()=>{clearTimeout(z);ol()});
   p.on('error',e=>{if(e.type==='peer-unavailable'){this.yok=true;if(!this.bagli)this.o.durum('Oda bulunamadı. Kodu kontrol et, öteki telefonda oyun açık kalsın. Yeniden deniyorum…');return}clearTimeout(z);olmaz(e)});
   p.on('disconnected',()=>setTimeout(()=>{if(!document.hidden)this.tazele()},1500));
   p.on('connection',h=>{if(this.ev)this._tak(h)})})}
 async odaAc(){this.ev=true;const r=crypto.getRandomValues(new Uint32Array(5));this.kod=[...r].map(x=>HARF[x%HARF.length]).join('');await this._kur(ON+this.kod);return this.kod}
 async katil(kod){this.ev=false;this.kod=kod;await this._kur();this._ara()}
 _ara(){if(this.ev||this.bagli)return;this.deneme++;this.tazele();this.yok=false;let h;try{h=this.peer.connect(ON+this.kod,{reliable:true,serialization:'json'})}catch{}if(h)this._tak(h);
  clearTimeout(this.z);this.z=setTimeout(()=>{if(this.bagli)return;if(h&&h.peerConnection&&h.peerConnection.remoteDescription&&this.ilk)this.o.durum('Telefonlar birbirini buldu ama hatlar doğrudan bağlanmaya izin vermedi. İkiniz de Wi-Fi ile deneyin. Yeniden deniyorum…');try{h&&h.close()}catch{}this._ara()},this.deneme<2?9000:this.yok?3500:15000)}
 _tak(h){h.on('open',()=>{const e=this.hat;this.hat=h;if(e&&e!==h)try{e.close()}catch{}clearTimeout(this.z);
   // öteki telefon koptuğunu bizden önce fark edip yeniden aramış olabilir
   if(this.bagli)this.kopma++;this.bagli=true;this.deneme=0;this.son=simdi();this.fark=Infinity;this.gecikme=[];
   const q=this.hz=h.peerConnection.createDataChannel('konum',{negotiated:true,id:100,ordered:false,maxRetransmits:0});q.onmessage=x=>{let m;try{m=JSON.parse(x.data)}catch{return}this._duy(m,1)};
   const ilk=this.ilk;this.ilk=false;this.o.bagli(ilk)});
  h.on('data',m=>{if(this.hat===h)this._duy(m,0)});for(const n of['close','error'])h.on(n,()=>{if(this.hat===h)this.kop()})}
 kop(){if(!this.bagli)return;this.bagli=false;this.kopma++;const h=this.hat;this.hat=this.hz=null;try{h.close()}catch{}this.o.koptu();if(!this.ev)setTimeout(()=>this._ara(),700)}
 get sessiz(){return !this.bagli||simdi()-this.son>SESSIZ}
 yolla(m,hizli){const T=window.AGTEST;if(T&&hizli&&Math.random()<T.kayip)return;const y=()=>{try{if(hizli){const q=this.hz;if(q&&q.readyState==='open'&&q.bufferedAmount<16000)q.send(JSON.stringify(m))}else if(this.hat&&this.hat.open)this.hat.send(m)}catch{}};
  if(T){if(T.sus)return;let g=T.gecik+Math.random()*T.dalga;if(!hizli){const t=Math.max(simdi()+g,this._sira||0);this._sira=t+.01;g=t-simdi();(this._sr=this._sr||[]).push(y);setTimeout(()=>this._sr.shift()(),g);return}setTimeout(y,g)}else y()}
 _duy(m,hizli){if(!m||typeof m!=='object'||window.AGTEST?.sus)return;const t=simdi();this.son=t;
  if(m._==='p')return this.yolla({_:'q',z:m.z},1);
  if(m._==='q'){const g=t-m.z;if(g>=0){this.gecikme.push(g);if(this.gecikme.length>40)this.gecikme.shift()}return}
  hizli?this.o.hizli(m):this.o.mesaj(m)}
 get orta(){const d=[...this.gecikme].sort((a,b)=>a-b);return d.length?d[d.length>>1]:0}
}
