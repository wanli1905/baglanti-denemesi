// Yetenek ağacının ekranı: solda ağaç, sağda seçili hamle. Yol haritasından ve moladan açılır. Kurallar: agackural.js
import * as KA from './agackural.js';
const $=i=>document.getElementById(i),RES={isok:'isikoku',ucok:'yay'};
export const resim=id=>'resim/tus/'+(RES[id]||'m-'+id)+'.webp';
/* satırlar (üstten): ikinci kuşak 0 ve 1, birinci kuşak 2, 3, 4 */
const YER={arka:[0,0],yavas:[0,1],drb:[0,2],agr:[0,3],bitir:[0,4],mhr:[1,0],seken:[1,1],kirik:[1,2],sifa:[2,0],zincir:[2,1],ucok:[2,2],isok:[2,3]};
let sec=0,geri=null,ses=()=>{};
const PU=n=>n+' puan';
function ciz(){const A=KA.agac(),r=KA.rolu(),d=KA.DUGUM[sec],ac=KA.acikMi(sec),en=KA.engel(sec),k=KA.kalan();
 KA.DUGUM.forEach((q,i)=>{const b=$('ag-'+q.id),a=KA.acikMi(i),e=KA.engel(i),es=!a&&q.kol==='b'&&KA.esi(i)>0;b.className='dg '+(a?'acik':es?'es':e==='kusak'?'kilit':e?'yok':'hazir')+(i===sec?' sec':'');b.setAttribute('aria-pressed',i===sec);
  b.setAttribute('aria-label',q.ad+', '+(a?'açık, mühür: '+q.m[A.m[i]-1][0]:es?'eşin açtı':e==='kusak'?'kapalı, önce birinci kuşağa 4 puan':e?'kapalı, puan yetmiyor':'açılabilir, '+PU(q.ku)))});
 $('agac').classList.toggle('k2',KA.kusakAcik());$('agP').textContent=k;$('agPy').textContent=KA.kazanilan()?'puan':'puan yok';$('agSil').hidden=!KA.harcanan();
 $('agR').src=resim(d.id);$('agA').textContent=d.ad;
 const yab=r==='aragon'&&d.kol==='i'?'İki kişilikte bu kolu Meri kendi telefonunda açar.':r==='meri'&&d.kol==='c'?'İki kişilikte bu kolu Aragon kendi telefonunda açar.':!ac&&d.kol==='b'&&KA.esi(sec)>0?'Eşin açtı, sende de çalışıyor.':'';
 $('agN').textContent=d.ne;$('agS').textContent=yab||(!r&&d.tekN||d.nasil);
 d.m.forEach(([ad,ne],j)=>{const b=$('agM'+(j+1));b.setAttribute('aria-pressed',A.m[sec]===j+1);b.querySelector('b').textContent=ad;b.querySelector('small').textContent=ne});
 const yv=d.yuva&&!(d.tek&&r)&&r!=='meri';$('agY').hidden=!yv||!ac;$('agK').hidden=!$('agY').hidden;if(yv)for(const j of[0,1]){const b=$('agY'+(j+1)),q=A.y[j];b.setAttribute('aria-pressed',q===d.id);b.querySelector('img').hidden=!q;b.querySelector('u').hidden=!!q;if(q)b.querySelector('img').src=resim(q);b.setAttribute('aria-label',(j+1)+'. yuva: '+(q?KA.DUGUM[KA.no(q)].ad:'boş'))}
 $('agK').textContent=ac?d.yuva&&!yv?'Tuş istemez, kendi tuşunla çalışır.':!d.yuva?'Tuş istemez. Açık olunca hep çalışır.':'':en==='kusak'?'İkinci kuşak. Önce birinci kuşağa 4 puan ver.':en==='puan'?'Puan yetmiyor. Bölüm bitir ya da gizli tablet parçası bul.':'Mührünü seç, sonra aç. İstediğin an bedava geri alırsın.';
 const g=$('agG');g.textContent=ac?'Geri al':'Aç: '+PU(d.ku);g.disabled=ac?KA.geriEngel(sec):!!en;g.classList.toggle('ana',!ac);if(ac&&KA.geriEngel(sec))$('agK').hidden=false,$('agY').hidden=true,$('agK').textContent='İkinci kuşak açıkken birinci kuşakta 4 puan kalmalı.'}
export function agacAc(g){geri=g;if(!KA.acikMi(sec)&&KA.engel(sec)){const i=KA.DUGUM.findIndex((_,i)=>!KA.engel(i)&&!KA.acikMi(i));if(i>=0)sec=i}ciz();const b=$('agac');b.hidden=false;b.classList.remove('gir');void b.offsetWidth;b.classList.add('gir')}
export function agacKapat(){if($('agac').hidden)return false;$('agac').hidden=true;geri&&geri();return true}
export const agacYazi=()=>{const k=KA.kalan();return'Yetenek ağacı'+(k?': '+k+' puan':'')};
export function agacTaze(){if(!$('agac').hidden)ciz()}
export function agacKur(sesCal){ses=sesCal;
 // ağacın gövdesi ve dalları: kile çizilmiş yivler. Ölçü 340x342, satır 58
 const yiv=d=>`<path class="g" d="${d}"/><path class="k" d="${d}"/>`;
 const yaprak=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})">${yiv('M0 0C-5 -5 -5 -12 0 -18C5 -12 5 -5 0 0Z')}</g>`;
 $('agac').querySelector('svg').innerHTML=yiv('M166 340C168 326 167 308 167 292M174 340C172 326 173 308 173 292')+yiv('M148 341C157 337 164 333 167 326M192 341C183 337 176 333 173 326')+[[162,314,-74],[178,314,74],[163,300,-44],[177,300,44],[170,290,0]].map(q=>yaprak(...q)).join('');
 $('agT').insertAdjacentHTML('beforeend',KA.DUGUM.map((d,i)=>{const[x,y]=YER[d.id];return`<button id="ag-${d.id}" class="dg" style="--x:${x};--y:${y}"><i><img src="${resim(d.id)}" alt="" draggable="false"></i><span>${d.ad}</span></button>`}).join(''));
 KA.DUGUM.forEach((d,i)=>{$('ag-'+d.id).onclick=()=>{sec=i;ses('tane');ciz()}});
 $('agG').onclick=()=>{if(KA.acikMi(sec)){if(KA.dugumGeri(sec))ses('kapa')}else if(KA.dugumAc(sec,KA.agac().m[sec])){ses('gucdol');const b=$('ag-'+KA.DUGUM[sec].id);b.classList.add('yeni');setTimeout(()=>b.classList.remove('yeni'),900)}ciz()};
 for(const j of[1,2]){$('agM'+j).onclick=()=>{KA.muhur(sec,j);ses('tane');ciz()};$('agY'+j).onclick=()=>{KA.yuvaKoy(sec,j-1);ses('tane');ciz()}}
 $('agSil').onclick=()=>{KA.hepsiGeri();ciz()};$('agX').onclick=()=>agacKapat()}
