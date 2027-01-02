// Aktarma anahtarı: telefonlar doğrudan bağlanamazsa Cloudflare Realtime TURN üzerinden konuşur.
// Yalnız /baglanti adresinde çalışır, kalan her şey durağan dosyadır.
// Gizliler panelde durur, buraya yazılmaz: TURN_KIMLIK (Turn Token ID) ve TURN_ANAHTAR (API Token).
// İkisi yoksa ya da Cloudflare cevap vermezse hata döner; oyun o zaman eskisi gibi doğrudan bağlanır.
const IZIN = ['https://oyun.aragongamesstudio.com'];
const OMUR = 6 * 3600; // saniye; Cloudflare'in üst sınırı 48 saat

const cevap = (veri, durum = 200) => new Response(JSON.stringify(veri), {
  status: durum,
  headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
});

// Panelde ad elle yazılır: küçük harf, noktalı İ, tire ya da boşluk farkı sayılmaz.
const duz = ad => ad.trim().replace(/[İıi]/g, 'I').toUpperCase().replace(/[^A-Z0-9]+/g, '_');
const gizli = (env, ad) => {
  const k = Object.keys(env).find(k => duz(k) === ad && typeof env[k] === 'string');
  return k ? env[k].trim() : '';
};

export default {
  async fetch(istek, env) {
    if (new URL(istek.url).pathname !== '/baglanti') return new Response('Bulunamadı', { status: 404 });
    if (istek.method !== 'POST') return cevap({ hata: 'yontem' }, 405);
    if (!IZIN.includes(istek.headers.get('origin'))) return cevap({ hata: 'kaynak' }, 403);
    // kişi başı ve toplam istek sınırı
    const kim = istek.headers.get('cf-connecting-ip') || 'yok';
    for (const [sinir, ad] of [[env.KISI_SINIR, kim], [env.TOPLAM_SINIR, 'hepsi']]) {
      if (!sinir || !(await sinir.limit({ key: ad })).success) return cevap({ hata: 'cok' }, 429);
    }
    const kimlik = gizli(env, 'TURN_KIMLIK'), anahtar = gizli(env, 'TURN_ANAHTAR');
    // yalnız eksik olanın adı söylenir, değer hiçbir zaman dönmez
    if (!kimlik || !anahtar) return cevap({ hata: 'ayar', eksik: [!kimlik && 'TURN_KIMLIK', !anahtar && 'TURN_ANAHTAR'].filter(Boolean) }, 503);
    try {
      const r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${encodeURIComponent(kimlik)}/credentials/generate-ice-servers`, {
        method: 'POST',
        headers: { authorization: `Bearer ${anahtar}`, 'content-type': 'application/json' },
        body: JSON.stringify({ ttl: OMUR }),
        signal: AbortSignal.timeout(4000),
      });
      if (!r.ok) return cevap({ hata: 'turn', durum: r.status }, 502);
      // yalnız aktarma adresleri; tarayıcılar 53 numaralı kapıyı kapattığı için o adres ayıklanır
      const liste = [].concat((await r.json()).iceServers || [])
        .map(s => ({ ...s, urls: [].concat(s.urls).filter(u => /^turns?:/.test(u) && !/:53(\?|$)/.test(u)) }))
        .filter(s => s.urls.length && s.username && s.credential);
      return liste.length ? cevap({ iceServers: liste, omur: OMUR }) : cevap({ hata: 'bos' }, 502);
    } catch {
      return cevap({ hata: 'turn' }, 502);
    }
  },
};
