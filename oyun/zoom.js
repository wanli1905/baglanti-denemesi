/* telefonda yakınlaşmayı kapatır; Android'de ilk dokunuşta tam ekran ister */
(()=>{const dur=e=>{if(e.cancelable)e.preventDefault()},d=document;
for(const o of['gesturestart','gesturechange','gestureend','dblclick'])d.addEventListener(o,dur,{passive:false});
d.addEventListener('touchmove',dur,{passive:false});
/* oyun düğmeleri pointer olayıyla çalışır: tarayıcının kendi dokunma davranışı kesilebilir */
d.addEventListener('touchstart',e=>{if(e.touches.length>1||!e.target.closest('button,input,a')||e.target.closest('.tus,.guc,#joyalan,#sifre'))if(!e.target.closest('input'))dur(e)},{passive:false});
/* menü düğmelerinde arka arkaya iki dokunuş yakınlaştırmasın, tıklama da kaybolmasın */
let son=0;d.addEventListener('touchend',e=>{const n=Date.now(),b=e.target.closest('button');if(n-son<350&&b&&!b.closest('.tus,.guc,#sifre')){dur(e);b.click()}son=n},{passive:false});
d.addEventListener('click',e=>{const k=d.documentElement;if(e.target.closest('button')&&/Android/i.test(navigator.userAgent)&&!d.fullscreenElement&&k.requestFullscreen)k.requestFullscreen({navigationUI:'hide'}).then(()=>screen.orientation.lock('landscape')).catch(()=>{})},true);
})();
/* düğme boyu ekrana göre: 932x430 (iPhone 14 Pro Max) ölçü alınır */
(()=>{const AZ=.85,COK=1.45,VAR=1.15;let boy=VAR;try{const q=+localStorage.getItem('meher-tus');if(q>=AZ&&q<=COK)boy=q}catch{}
const ay=()=>{const o=Math.max(.72,Math.min(1,innerHeight/430,innerWidth/932)),k=document.documentElement.style;k.setProperty('--o',o.toFixed(3));k.setProperty('--to',(o*boy).toFixed(3))};ay();
window.TUSBOY={AZ,COK,get v(){return boy},sec(v){boy=Math.round(Math.max(AZ,Math.min(COK,v))*100)/100;try{localStorage.setItem('meher-tus',boy)}catch{}ay();return boy}};
addEventListener('resize',ay);addEventListener('orientationchange',()=>setTimeout(ay,300))})();
