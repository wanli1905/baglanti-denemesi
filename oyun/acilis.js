/* Oyundaki rivayet katmanı: gravür, yazı ve anlatım sesi (1.1.2027). "Geç" düğmesi katmanı kapatır, ekrana dokunmak sonraki satıra geçer.
   Açılış: gölün ilk satırı, on iki saniye; ilk girişte menüden önce oynar.
   Bölüm arası: araOyna(n) o aranın satırlarını oynatır (ARA), oyunun ezgisi altında sürer.
   Menüdeki Rivayet: bütün hikâye (KISA, 47 satır, yaklaşık 11 dakika), müzik satırın muzik alanına göre değişir, kalınan yer hatırlanır.
   Kayıt satırdan 0,4 sn sonra başlar; geç yüklenirse satır onu bekler, yüklenemezse yazı tek başına akar. Oyun duraklayınca ya da telefon arka plana geçince satırın saati de durur. */
import {Film} from './film.js';
import {ACILIS, ARA, KISA} from './rivayet.js';
import {sesAc, sesDurdu, rivMuzik, anlatiYukle, anlatiCal, anlatiKis, anlatiSuruyor} from './ses.js';
const $ = i => document.getElementById(i), ANH = 'mk-rivayet', YER = 'mk-rivayet-yer', SES = 'mk-anlati';
const al = k => { try { return localStorage.getItem(k) } catch { return null } }, koy = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v) } catch {} };
const anlatiAcik = () => al(SES) !== '0';
const yaziMs = q => Math.min(13000, Math.max(5200, q.t.length * 70)), sureMs = q => anlatiAcik() && q.sn ? q.sn * 1000 : yaziMs(q);
const BAS = 400, YAZ = 420, SABIR = 5000;   // kayıt ve yazı gecikmesi; kayıt bu kadar geç kalırsa satır sessiz geçer
let film = null, L = ACILIS, sira = -1, oyn = false, bit = null, uza = null, muz = true, tam = false, no = 0, saat = 0, onc = 0;
let gec = 0, sure = 0, ek = 0, soz = 0, yazildi = false, gecis = 0, kayip = 0, duruk = 0, uyan = null;   // soz: 0 kayıt bekleniyor, 1 çalıyor, 2 bitti ya da yok
const durak = () => document.hidden || sesDurdu() || soz === 1 && !anlatiSuruyor();
const gecikti = ms => { kayip += ms; uza && uza(Math.round(kayip)) };
function satir(n) {
  if (!oyn) return; clearTimeout(gecis); gecis = 0; if (n >= L.length) { if (tam) koy(YER, null); kapat(true); return }
  sira = n; const q = L[n]; sure = sureMs(q); gec = ek = 0; yazildi = false; soz = anlatiAcik() && q.ses ? 0 : 2; q.s = sure / 1000 + 1.2;
  film.goster(q, n === 0 || tam && !$('acM').textContent).catch(() => {}); $('acM').classList.add('gizli');
  if (muz) rivMuzik(q.muzik); if (tam) { koy(YER, n); $('acBas').hidden = n === 0 }
  for (const k of [1, 2]) if (L[n + k]) film.onYukle(L[n + k].r);
  if (soz === 0) anlatiYukle(L.slice(n, n + 3).map(s => s.ses))
}
function tik() {
  const t = performance.now(), d = t - onc; onc = t; if (!oyn) return;
  if (durak()) { film.kay(d); duruk += d; return }
  if (duruk) { gecikti(duruk); duruk = 0 }
  gec += Math.min(d, 1000); const q = L[sira];
  if (!yazildi && gec >= YAZ) { yazildi = true; $('acM').textContent = q.t; $('acM').classList.remove('gizli') }
  if (soz === 0 && gec >= BAS && !gecis) {
    const n = sira, r = anlatiCal(q.ses, () => { if (oyn && sira === n && soz === 1) soz = 2 });
    if (r > 0) { soz = 1; ek = Math.max(0, gec - BAS); if (ek > 150) gecikti(ek) } else if (r < 0 || gec > SABIR) soz = 2
  }
  if (!gecis && soz !== 1 && gec >= sure + ek) satir(sira + 1)
}
function kare() { if (!oyn) return; if (!durak()) film.kare(); requestAnimationFrame(kare) }
/* dokunuş: çalan kayıt 0,15 sn'de kısılır, sonra sıradaki satır gelir */
function ileri() { if (!oyn || gecis) return; if (soz === 1) { anlatiKis(.15); soz = 2; gecis = setTimeout(() => satir(sira + 1), 150) } else satir(sira + 1) }
async function ekran(v) { try { if (v && !uyan) { uyan = await navigator.wakeLock.request('screen'); uyan.addEventListener('release', () => { uyan = null }); if (!oyn) uyan.release() } else if (!v && uyan) uyan.release() } catch {} }
function kapat() {
  if (!oyn) return; oyn = false; clearInterval(saat); clearTimeout(gecis); gecis = 0; anlatiKis(.15); ekran(false); if (muz) { rivMuzik(''); koy(ANH, '1') }
  const e = $('acilis'), bu = no; e.style.transition = 'opacity .9s'; e.style.opacity = 0;
  setTimeout(() => { if (bu !== no) return; e.hidden = true; e.style.opacity = ''; e.style.transition = ''; film.sil() }, 900);
  const b = bit; bit = uza = null; b && b()
}
function oynat(liste, bitince, { muzikli = false, butun = false, uzadi = null } = {}) {
  if (oyn) return; sesAc(); film = film || Film($('acT'), 'resim/rivayet/', .8); L = liste; bit = bitince; uza = uzadi; muz = muzikli; tam = butun; oyn = true; sira = -1; no++; kayip = duruk = 0;
  const e = $('acilis'); e.style.opacity = ''; e.style.transition = ''; $('acM').textContent = ''; $('acBas').hidden = true; e.hidden = false; ekran(true);
  onc = performance.now(); clearInterval(saat); saat = setInterval(tik, 50); requestAnimationFrame(kare); const y = butun ? +al(YER) | 0 : 0; satir(y > 0 && y < L.length ? y : 0)
}
export const acilisOyna = bitince => oynat(ACILIS, bitince, { muzikli: true });
/* bölüm arası: oyunun kendi ezgisi çalmayı sürdürür. uzadi(ms): geç yüklenen kayıt ya da duraklama yüzünden toplam gecikme */
export const araOyna = (n, bitince, uzadi) => { if (!ARA[n] || oyn) { bitince && bitince(); return } oynat(ARA[n], bitince, { uzadi }) };
/* bekleme payı: öteki telefonda anlatım açık ya da kapalı olabilir, uzun olanı sayılır */
export const araSure = n => (ARA[n] || []).reduce((t, q) => t + Math.max((q.sn || 0) * 1000, yaziMs(q)), 0);
export const araKapat = () => kapat();
export function acilisKur() {
  const gor = () => { try { return !!localStorage.getItem(ANH) } catch { return true } }, ses = $('anlati');
  const yazS = () => { ses.setAttribute('aria-pressed', anlatiAcik()); ses.textContent = 'Anlatım sesi: ' + (anlatiAcik() ? 'Açık' : 'Kapalı') }; yazS();
  ses.onclick = () => { koy(SES, anlatiAcik() ? '0' : '1'); yazS() };
  $('acG').onclick = e => { e.stopPropagation(); kapat() }; /* pointerup: zoom.js dokunuşun varsayılanını kestiği için telefonda click gelmez */ $('acilis').addEventListener('pointerup', e => { if (!e.target.closest('button')) ileri() }); $('rivayet').onclick = () => oynat(KISA, null, { muzikli: true, butun: true });
  $('acBas').onclick = e => { e.stopPropagation(); if (!oyn || gecis) return; anlatiKis(.15); soz = 2; gecis = setTimeout(() => satir(0), 150) };
  document.addEventListener('visibilitychange', () => { if (!document.hidden && oyn) ekran(true) });
  /* davet bağlantısıyla gelen ya da rivayeti görmüş olan doğrudan menüye düşer */
  const ac = () => { $('rivayet').hidden = ses.hidden = false };
  if (gor() || navigator.webdriver || window.ELLE || location.search.length > 1 || location.hash.length > 1) { ac(); return }
  const dug = ['basla', 'oda', 'gol', 'yol1', 'yol2', 'iki'].map(d => [$(d), $(d).hidden]); for (const [d] of dug) d.hidden = true;
  $('ilk').hidden = false; $('ilk').onclick = () => { $('ilk').hidden = true; acilisOyna(() => { for (const [d, h] of dug) d.hidden = h; ac() }) }
}
