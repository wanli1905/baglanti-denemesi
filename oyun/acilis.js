/* Oyunun açılışı: kısa rivayet (seçim 8B). Yalnız yazı ve gravür, seslendirme yok; "Geç" düğmesi var.
   İlk girişte menüden önce oynar, sonra menüdeki Rivayet düğmesiyle yeniden izlenir. Ekrana dokununca sonraki satıra geçer. */
import {Film} from './film.js';
import {ACILIS} from './rivayet.js';
import {sesAc, parcaCal} from './ses.js';
const $ = i => document.getElementById(i), ANH = 'mk-rivayet';
let film = null, sira = -1, zam = 0, oyn = false, bit = null;
function satir(n) {
  if (!oyn) return; if (n >= ACILIS.length) { kapat(); return }
  sira = n; const q = ACILIS[n], sure = Math.min(13000, Math.max(5200, q.t.length * 70)); q.s = sure / 1000 + 1.2;
  film.goster(q, n === 0).catch(() => {}); const el = $('acM'); el.classList.add('gizli');
  setTimeout(() => { if (sira === n) { el.textContent = q.t; el.classList.remove('gizli') } }, 420);
  for (const k of [1, 2]) if (ACILIS[n + k]) film.onYukle(ACILIS[n + k].r);
  clearTimeout(zam); zam = setTimeout(() => satir(n + 1), sure)
}
function kare() { if (!oyn) return; film.kare(); requestAnimationFrame(kare) }
function kapat() {
  if (!oyn) return; oyn = false; clearTimeout(zam); parcaCal('rivayet', 0, 2.2);
  const e = $('acilis'); e.style.transition = 'opacity .9s'; e.style.opacity = 0; setTimeout(() => { e.hidden = true; e.style.opacity = ''; e.style.transition = ''; film.sil() }, 900);
  try { localStorage.setItem(ANH, '1') } catch {} const b = bit; bit = null; b && b()
}
export function acilisOyna(bitince) {
  if (oyn) return; sesAc(); film = film || Film($('acT'), 'resim/levha/'); bit = bitince; oyn = true; sira = -1;
  $('acM').textContent = ''; $('acilis').hidden = false; parcaCal('rivayet', .85, 1.8); requestAnimationFrame(kare); satir(0)
}
export function acilisKur() {
  const gor = () => { try { return !!localStorage.getItem(ANH) } catch { return true } };
  $('acG').onclick = e => { e.stopPropagation(); kapat() }; $('acilis').onclick = () => { if (oyn) satir(sira + 1) }; $('rivayet').onclick = () => acilisOyna();
  /* davet bağlantısıyla gelen ya da rivayeti görmüş olan doğrudan menüye düşer */
  if (gor() || navigator.webdriver || window.ELLE || location.search.length > 1 || location.hash.length > 1) { $('rivayet').hidden = false; return }
  const dug = ['basla', 'oda', 'gol', 'iki'].map(d => [$(d), $(d).hidden]); for (const [d] of dug) d.hidden = true;
  $('ilk').hidden = false; $('ilk').onclick = () => { $('ilk').hidden = true; acilisOyna(() => { for (const [d, h] of dug) d.hidden = h; $('rivayet').hidden = false }) }
}
