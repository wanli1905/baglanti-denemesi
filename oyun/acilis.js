/* Oyundaki rivayet katmanı: gravür film, altta film altyazısı ve anlatım sesi (1.1.2027).
   Oyundan filme duman ve kor içinden geçilir (film.ac), bitince aynı yoldan oyuna dönülür (film.kapa); sesleri ses/film. "Geç" düğmesi katmanı kapatır, ekrana dokunmak sonraki satıra geçer.
   Açılış: gölün ilk satırı, on iki saniye; ilk girişte menüden önce oynar.
   Bölüm arası: araOyna(n) o aranın satırlarını oynatır (ARA), oyunun ezgisi altında sürer.
   Menüdeki Rivayet: birinci bölümün sonuna kadar (KISA, 42 satır, yaklaşık 9 dakika), müzik satırın muzik alanına göre değişir, kalınan yer hatırlanır.
   Yazı en çok iki satırlık altyazılara bölünür (rivayet.js alt, arac/altyazi.py), her biri kayıtta okunduğu anda gelir.
   Üç satırda anlatımın altına bir ses düşer (rivayet.js EFK): kaydın anına bağlıdır, anlatım kapalıyken de duyulur.
   Yedi gravür canlıdır (rivayet.js CANLI, resim/canli): video anlatımın anına bağlı yürür. Ötekilerde su, kor, kar, toz ve alev ışığı oynar (EFEKT).
   Kayıt satırdan 0,4 sn, filmin ilk satırında geçişle birlikte 1,3 sn sonra başlar; geç yüklenirse satır onu bekler, yüklenemezse yazı tek başına akar. Oyun duraklayınca ya da telefon arka plana geçince satırın saati de durur. */
import {Film, videoOnden} from './film.js';
import {ACILIS, ARA, KISA} from './rivayet.js';
import {sesAc, sesDurdu, rivMuzik, anlatiYukle, anlatiCal, anlatiKis, anlatiSuruyor, filmSes, filmEfekYukle, filmEfek, filmEfekKis} from './ses.js';
const $ = i => document.getElementById(i), ANH = 'mk-rivayet', YER = 'mk-rivayet-yer', SES = 'mk-anlati';
const al = k => { try { return localStorage.getItem(k) } catch { return null } }, koy = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v) } catch {} };
const anlatiAcik = () => al(SES) !== '0';
const yaziMs = q => Math.min(13000, Math.max(5200, q.t.length * 70)), sureMs = q => anlatiAcik() && q.sn ? q.sn * 1000 : yaziMs(q);
const BAS = 400, YAZ = 420, SABIR = 5000, GIR = 900, CIK = 850;   // kayıt ve yazı gecikmesi; kayıt bu kadar geç kalırsa satır sessiz geçer
let film = null, L = ACILIS, sira = -1, oyn = false, bit = null, uza = null, muz = true, tam = false, no = 0, saat = 0, onc = 0;
let gec = 0, sure = 0, ek = 0, soz = 0, alt = -1, sbas = 0, ilkSatir = false, kapaniyor = false, gecis = 0, kayip = 0, duruk = 0, uyan = null, efs = 0;   // soz: 0 kayıt bekleniyor, 1 çalıyor, 2 bitti ya da yok
const durak = () => document.hidden || sesDurdu() || soz === 1 && !anlatiSuruyor();
const gecikti = ms => { kayip += ms; uza && uza(Math.round(kayip)) };
function satir(n) {
  if (!oyn) return; clearTimeout(gecis); gecis = 0; if (n >= L.length) { if (tam) koy(YER, null); kapat(true); return }
  sira = n; const q = L[n]; sure = sureMs(q); gec = ilkSatir ? -GIR : 0; ek = 0; alt = -1; sbas = BAS; efs = 0; ilkSatir = false; soz = anlatiAcik() && q.ses ? 0 : 2; q.s = sure / 1000 + 1.2;
  /* canlı sahne anlatımla yürür: kayıt beklenirken durur, geç başladıysa o kadar geriden gelir; anlatım kapalıyken yazının hızına uyar */
  if (q.canli) { q.hiz = () => anlatiAcik() && q.sn ? 1 : q.sn * 1000 / sure; q.an = () => (gec - (soz === 0 ? Math.max(0, gec - BAS) : sbas - BAS)) / 1000 * q.hiz(); q.bek = () => soz === 0 && gec >= BAS }
  film.goster(q, n === 0 || tam && !$('acM').textContent).catch(() => {}); $('acM').classList.add('gizli');
  if (muz) rivMuzik(q.muzik); if (tam) { koy(YER, n); $('acBas').hidden = n === 0 }
  for (const k of [1, 2]) if (L[n + k]) film.onYukle(L[n + k].r, L[n + k].canli);
  filmEfekYukle(L.slice(n, n + 3).flatMap(s => s.efk || []).map(a => a[0]));
  if (soz === 0) anlatiYukle(L.slice(n, n + 3).map(s => s.ses))
}
function tik() {
  const t = performance.now(), d = t - onc; onc = t; if (!oyn) return;
  if (durak()) { film.kay(d); duruk += d; return }
  if (duruk) { gecikti(duruk); duruk = 0 }
  gec += Math.min(d, 1000); const q = L[sira];
  if (gec >= YAZ) {   // altyazı: kayıt çalıyorsa kayıttaki an, çalmıyorsa aynı oran yazı süresine yayılır
    const A = q.alt, y = (gec - sbas) / 1000 * (anlatiAcik() && q.sn ? 1 : q.sn * 1000 / sure); let i = 0; if (soz !== 0) while (i + 1 < A.length && y >= A[i + 1][0]) i++;
    if (i > alt) { alt = i; $('acM').textContent = A[i][1]; $('acM').classList.remove('gizli') }
    while (soz !== 0 && q.efk && efs < q.efk.length && y >= q.efk[efs][1]) { const [ad, an, v] = q.efk[efs++]; if (y < an + 1.5) filmEfek(ad, v) }
  }
  if (soz === 0 && gec >= BAS && !gecis) {
    const n = sira, r = anlatiCal(q.ses, () => { if (oyn && sira === n && soz === 1) soz = 2 });
    if (r > 0) { soz = 1; sbas = gec; ek = Math.max(0, gec - BAS); if (ek > 150) gecikti(ek) } else if (r < 0 || gec > SABIR) soz = 2
  }
  if (!gecis && soz !== 1 && gec >= sure + ek) satir(sira + 1)
}
function kare() { if (!oyn && !kapaniyor) return; if (kapaniyor || !durak()) film.kare(); requestAnimationFrame(kare) }
/* dokunuş: çalan kayıt 0,15 sn'de kısılır, sonra sıradaki satır gelir */
function ileri() { if (!oyn || gecis) return; film.izin(); filmEfekKis(.4); if (soz === 1) { anlatiKis(.15); soz = 2; gecis = setTimeout(() => satir(sira + 1), 150) } else satir(sira + 1) }
async function ekran(v) { try { if (v && !uyan) { uyan = await navigator.wakeLock.request('screen'); uyan.addEventListener('release', () => { uyan = null }); if (!oyn) uyan.release() } else if (!v && uyan) uyan.release() } catch {} }
function kapat() {
  if (!oyn) return; oyn = false; clearInterval(saat); clearTimeout(gecis); gecis = 0; anlatiKis(.15); filmEfekKis(.7); ekran(false); if (muz) { rivMuzik(''); koy(ANH, '1') }
  const e = $('acilis'), bu = no, B = document.body.classList; kapaniyor = true; film.kapa(CIK); filmSes('filmcik'); $('acM').classList.add('gizli'); e.classList.remove('ac'); e.classList.add('kapan'); B.remove('filmde'); B.add('filmcik');
  setTimeout(() => { if (bu !== no) return; kapaniyor = false; e.hidden = true; e.classList.remove('kapan'); B.remove('filmcik'); film.sil() }, CIK + 60);
  const b = bit; bit = uza = null; b && b()
}
function oynat(liste, bitince, { muzikli = false, butun = false, uzadi = null } = {}) {
  if (oyn) return; sesAc(); film = film || Film($('acT'), 'resim/rivayet/', .8, { perde: '../gecis.webp', genis: true, canli: '../canli/' }); film.izin(); L = liste; bit = bitince; uza = uzadi; muz = muzikli; tam = butun; oyn = true; sira = -1; no++; kayip = duruk = 0;
  const e = $('acilis'), B = document.body.classList; kapaniyor = false; ilkSatir = true; film.sil(); film.ac(950, 150); $('acM').textContent = ''; $('acBas').hidden = true; e.classList.remove('kapan'); e.classList.toggle('duz', !film.gl); e.hidden = false; void e.offsetWidth; e.classList.add('ac'); B.remove('filmcik'); B.add('filmde'); filmSes('filmgir'); ekran(true);
  onc = performance.now(); clearInterval(saat); saat = setInterval(tik, 50); requestAnimationFrame(kare); const y = butun ? +al(YER) | 0 : 0; satir(y > 0 && y < L.length ? y : 0)
}
export const acilisOyna = bitince => oynat(ACILIS, bitince, { muzikli: true });
/* bölüm arası: oyunun kendi ezgisi çalmayı sürdürür. uzadi(ms): geç yüklenen kayıt ya da duraklama yüzünden toplam gecikme */
export const araOyna = (n, bitince, uzadi) => { if (!ARA[n] || oyn) { bitince && bitince(); return } oynat(ARA[n], bitince, { uzadi }) };
/* bekleme payı: öteki telefonda anlatım açık ya da kapalı olabilir, uzun olanı sayılır */
export const araSure = n => (ARA[n] || []).reduce((t, q) => t + Math.max((q.sn || 0) * 1000, yaziMs(q)), 0);
export const araKapat = () => kapat();
/* yaklaşan aranın resmi, hareketli sahnesi ve kaydı önceden iner; film ilk karesinden oynar */
export const araHazir = n => { for (const q of (ARA[n] || []).slice(0, 2)) { for (const u of ['.webp', '-d.webp']) { const i = new Image(); i.src = 'resim/rivayet/' + q.r + u } if (q.canli) videoOnden('resim/rivayet/../canli/' + q.r + '.mp4') } if (ARA[n] && anlatiAcik()) anlatiYukle(ARA[n].slice(0, 2).map(q => q.ses)) };
/* deneme: ekrandaki canlı sahnenin durumu */
export const filmCanli = () => film && film.canli;
/* film bütün ekranı kapladı mı: oyun bu sırada arkada boşuna çizilmez */
export const filmOrter = () => oyn && !!film && film.gl && film.acik && !film.gecis;
export function acilisKur() {
  const gor = () => { try { return !!localStorage.getItem(ANH) } catch { return true } }, ses = $('anlati');
  const yazS = () => { ses.setAttribute('aria-pressed', anlatiAcik()); ses.textContent = 'Anlatım sesi: ' + (anlatiAcik() ? 'Açık' : 'Kapalı') }; yazS();
  ses.onclick = () => { koy(SES, anlatiAcik() ? '0' : '1'); yazS() };
  $('acG').onclick = e => { e.stopPropagation(); kapat() }; /* pointerup: zoom.js dokunuşun varsayılanını kestiği için telefonda click gelmez */ $('acilis').addEventListener('pointerup', e => { if (!e.target.closest('button')) ileri() }); $('rivayet').onclick = () => oynat(KISA, null, { muzikli: true, butun: true });
  $('acBas').onclick = e => { e.stopPropagation(); if (!oyn || gecis) return; anlatiKis(.15); filmEfekKis(.4); soz = 2; gecis = setTimeout(() => satir(0), 150) };
  document.addEventListener('visibilitychange', () => { if (!document.hidden && oyn) ekran(true) });
  /* davet bağlantısıyla gelen ya da rivayeti görmüş olan doğrudan menüye düşer */
  const ac = () => { $('rivayet').hidden = ses.hidden = false };
  if (gor() || navigator.webdriver || window.ELLE || location.search.length > 1 || location.hash.length > 1) { ac(); return }
  const dug = ['basla', 'yolH', 'iki'].map(d => [$(d), $(d).hidden]); for (const [d] of dug) d.hidden = true;
  $('ilk').hidden = false; $('ilk').onclick = () => { $('ilk').hidden = true; acilisOyna(() => { for (const [d, h] of dug) d.hidden = h; ac() }) }
}
