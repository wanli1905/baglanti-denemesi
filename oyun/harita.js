// Yol haritası: Van Kalesi manzarası üstünde duraklar. Geçilen altın, seçili bordo ve nefes alır, ulaşılmayan sönük. Ölçü 932x430.
import {DURAK,kayit,parcaSay} from './kayit.js';import {agacAc,agacYazi} from './agac.js';
const $=i=>document.getElementById(i);
/* durakların manzaradaki yeri ve aralarındaki yol (önceki durakla arası) */
const YER=[[186,66],[340,186],[453,210],[453,310],[704,322],[817,194],[690,122],[560,66]];
const YOL=['M186 66C250 120 300 150 340 186','M340 186C378 200 420 200 453 210','M453 210C464 236 442 276 453 310','M453 310C540 332 620 330 704 322','M704 322C762 312 796 250 817 194','M817 194C800 150 750 134 690 122','M690 122C640 112 590 98 560 66'];
let git=null,geri=null,sec=0;
const acik=i=>i<=kayit().yer;
function ciz(){const K=kayit();DURAK.forEach((d,i)=>{const b=$('dr'+i),a=acik(i),n=d.kat===undefined?-1:parcaSay(d.kat),alt=!a?'henüz değil':K.b>>i&1?(i===2||i===4||i===7?'yenildi':'geçildi'):i===K.son?'kaldığın yer':'açık';
  b.disabled=!a;b.className='dr'+(i===1||i===7?' ters':'')+(a?' acik':'')+(a&&i===sec?' sec':'');b.setAttribute('aria-pressed',a&&i===sec);b.setAttribute('aria-label',d.ad+', '+alt+(n>=0&&a?`, tablet parçası ${n} bölü 3`:''));
  b.querySelector('em').textContent=alt;const p=b.querySelector('s');if(p){p.hidden=!a;[...p.children].forEach((q,j)=>q.classList.toggle('var',(K.p[d.kat]>>j&1)===1));p.nextSibling.textContent=a?n+'/3':''}
  const y=$('hy'+i);if(y)y.classList.toggle('acik',a)});
 $('hrG').textContent=DURAK[sec].den+' sür';$('hrA').textContent=agacYazi()}
/* ac(git, geri): git(i) seçilen duraktan oyunu başlatır */
export function haritaAc(g,gr){git=g;geri=gr;const K=kayit();sec=acik(K.son)?K.son:0;ciz();const h=$('harita');h.hidden=false;h.classList.remove('gir');void h.offsetWidth;h.classList.add('gir');$('hrG').focus({preventScroll:true})}
export function haritaKapat(){$('harita').hidden=true}
export function haritaKur(){const s=$('hrS');
 s.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 932 430" aria-hidden="true">${YOL.map((d,i)=>`<path id="hy${i+1}" d="${d}"/>`).join('')}</svg>`+DURAK.map((d,i)=>`<button id="dr${i}" class="dr" style="--x:${YER[i][0]};--y:${YER[i][1]};--i:${i}"><i></i><span><b>${d.ad}</b><small><em></em>${d.kat===undefined?'':'<s><u></u><u></u><u></u></s><q></q>'}</small></span></button>`).join(''));
 DURAK.forEach((_,i)=>{$('dr'+i).onclick=()=>{if(acik(i)){sec=i;ciz()}}});
 $('hrA').onclick=()=>agacAc(ciz);$('hrG').onclick=()=>{const f=git,i=sec;haritaKapat();f&&f(i)};$('hrK').onclick=()=>{haritaKapat();geri&&geri()}}
