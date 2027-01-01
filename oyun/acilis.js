/* Oyundaki rivayet katmanı (seçim 8A). Yalnız yazı ve gravür, seslendirme yok; "Geç" düğmesi var.
   Açılış: göl levhası ve ilk iki cümle, yirmi saniye; ilk girişte menüden önce oynar.
   Bölüm arası: araOyna(n) o aranın satırlarını oynatır (ARA). Menüdeki Rivayet düğmesi kısa rivayetin tamamını (KISA) gösterir.
   Ekrana dokununca sonraki satıra geçer. */
import {Film} from './film.js';
import {ACILIS, ARA, KISA} from './rivayet.js';
import {sesAc, parcaCal} from './ses.js';
const $ = i => document.getElementById(i), ANH = 'mk-rivayet';
const sureMs = q => q.sn ? q.sn * 1000 : Math.min(13000, Math.max(5200, q.t.length * 70));
let film = null, L = ACILIS, sira = -1, zam = 0, oyn = false, bit = null, muz = true, no = 0;
function satir(n) {
  if (!oyn) return; if (n >= L.length) { kapat(); return }
  sira = n; const q = L[n], sure = sureMs(q); q.s = sure / 1000 + 1.2;
  film.goster(q, n === 0).catch(() => {}); const el = $('acM'); el.classList.add('gizli');
  setTimeout(() => { if (oyn && sira === n) { el.textContent = q.t; el.classList.remove('gizli') } }, 420);
  for (const k of [1, 2]) if (L[n + k]) film.onYukle(L[n + k].r);
  clearTimeout(zam); zam = setTimeout(() => satir(n + 1), sure)
}
function kare() { if (!oyn) return; film.kare(); requestAnimationFrame(kare) }
function kapat() {
  if (!oyn) return; oyn = false; clearTimeout(zam); if (muz) { parcaCal('rivayet', 0, 2.2); try { localStorage.setItem(ANH, '1') } catch {} }
  const e = $('acilis'), bu = no; e.style.transition = 'opacity .9s'; e.style.opacity = 0;
  setTimeout(() => { if (bu !== no) return; e.hidden = true; e.style.opacity = ''; e.style.transition = ''; film.sil() }, 900);
  const b = bit; bit = null; b && b()
}
function oynat(liste, bitince, muzikli) {
  if (oyn) return; sesAc(); film = film || Film($('acT'), 'resim/levha/'); L = liste; bit = bitince; muz = muzikli; oyn = true; sira = -1; no++;
  const e = $('acilis'); e.style.opacity = ''; e.style.transition = ''; $('acM').textContent = ''; e.hidden = false;
  if (muz) parcaCal('rivayet', .85, 1.8); requestAnimationFrame(kare); satir(0)
}
export const acilisOyna = bitince => oynat(ACILIS, bitince, true);
/* bölüm arası: oyunun kendi ezgisi çalmayı sürdürür */
export const araOyna = (n, bitince) => { if (!ARA[n] || oyn) { bitince && bitince(); return } oynat(ARA[n], bitince, false) };
export const araSure = n => (ARA[n] || []).reduce((t, q) => t + sureMs(q), 0);
export const araKapat = () => kapat();
export function acilisKur() {
  const gor = () => { try { return !!localStorage.getItem(ANH) } catch { return true } };
  $('acG').onclick = e => { e.stopPropagation(); kapat() }; $('acilis').onclick = () => { if (oyn) satir(sira + 1) }; $('rivayet').onclick = () => oynat(KISA, null, true);
  /* davet bağlantısıyla gelen ya da rivayeti görmüş olan doğrudan menüye düşer */
  if (gor() || navigator.webdriver || window.ELLE || location.search.length > 1 || location.hash.length > 1) { $('rivayet').hidden = false; return }
  const dug = ['basla', 'oda', 'gol', 'iki'].map(d => [$(d), $(d).hidden]); for (const [d] of dug) d.hidden = true;
  $('ilk').hidden = false; $('ilk').onclick = () => { $('ilk').hidden = true; acilisOyna(() => { for (const [d, h] of dug) d.hidden = h; $('rivayet').hidden = false }) }
}
