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
(()=>{const ay=()=>document.documentElement.style.setProperty('--o',Math.max(.72,Math.min(1,innerHeight/430,innerWidth/932)).toFixed(3));ay();addEventListener('resize',ay);addEventListener('orientationchange',()=>setTimeout(ay,300))})();
