'use strict';

/**
 * Kural tabanlı niyet motoru — v2
 * - Türkçe karakter katlama (ç→c, ğ→g, ı→i, ö→o, ş→s, ü→u)
 * - Kök/ek toleransı: kelimeler ilk 5 harfe kadar eşleşir ("seferleri" ≈ "sefer")
 * - Kelime + kalıp puanlaması, hat/durak/araç bağlamı
 */

const NIYETLER = [
  {
    ad: 'hat_sefer',
    anahtar: ['kacta', 'kalkiyor', 'kalkar', 'sefer', 'saat', 'saatleri', 'program',
      'hareket', 'tarife', 'zaman', 'kacta kalkar', 'sefer saatleri', 'gunun saatleri'],
    gerekli: ['hat'],
  },
  {
    ad: 'hat_bilgi',
    anahtar: ['guzergah', 'nereden', 'nereye', 'nerelere', 'gidiyor', 'geciyor', 'hakkinda',
      'bilgi', 'kac km', 'uzunluk', 'sure', 'kac durak', 'nedir', 'nasil bir hat'],
    gerekli: ['hat'],
  },
  {
    ad: 'hat_duraklari',
    anahtar: ['durak', 'duraklar', 'duraklari', 'hangi durak', 'durak listesi', 'ugradigi'],
    gerekli: ['hat'],
  },
  {
    ad: 'hat_filo',
    anahtar: ['arac', 'araclar', 'otobus', 'filo', 'kac arac', 'kac otobus', 'aktif', 'yolda'],
    gerekli: ['hat'],
  },
  {
    ad: 'durak_varis',
    anahtar: ['geliyor', 'gelir', 'yaklasan', 'gelen', 'kac dakika', 'dakika', 'kaldi',
      'siradaki', 'ne zaman gelir', 'varis', 'otobus geliyor'],
    gerekli: ['durak'],
  },
  {
    ad: 'durak_bilgi',
    anahtar: ['durak nerede', 'durak bilgi', 'hangi ilce', 'duragin', 'durak hakkinda', 'durak adi'],
    gerekli: ['durak'],
  },
  {
    ad: 'duyurular',
    anahtar: ['duyuru', 'duyurular', 'anlik', 'iptal', 'degisiklik', 'sorun', 'aksilik',
      'bilgi notu', 'ne var ne yok', 'uyari'],
    gerekli: [],
  },
  {
    ad: 'populer',
    anahtar: ['populer', 'en yogun', 'en cok', 'en kalabalik', 'en fazla', 'yolcu sayisi',
      'top hat', 'en cok kullanilan'],
    gerekli: [],
  },
  {
    ad: 'arac_konum',
    anahtar: ['arac nerede', 'otobus nerede', 'canli konum', 'konum', 'nerede', 'haritada'],
    gerekli: ['arac'],
  },
  {
    ad: 'arac_gorev',
    anahtar: ['gorev', 'gorevleri', 'hangi sefer', 'sefer listesi', 'ne yapacak', 'hangi hatta'],
    gerekli: ['arac'],
  },
  {
    ad: 'rota',
    anahtar: ['nasil giderim', 'nasil gidilir', 'rota', 'rota olustur', 'yol tarifi',
      'nereden nereye gid', 'hangi otobus', 'hangi metro', 'guzergah olustur', 'ulasim'],
    gerekli: [],
  },
  {
    ad: 'ucret',
    anahtar: ['ucret', 'kac para', 'fiyat', 'bilet', 'kart', 'istanbulkart', 'abonman',
      'ne kadar para', 'tarife ucreti', 'ogrenci', 'indirimli', 'aktarma ucreti'],
    gerekli: [],
  },
  {
    ad: 'aktarma',
    anahtar: ['aktarma', 'aktarma yap', 'kac aktarma', 'metrobus aktarma', 'metro aktarma',
      'marmaray aktarma', 'baglanti', 'entegre'],
    gerekli: [],
  },
  {
    ad: 'yardim',
    anahtar: ['yardim', 'ne yapabilirsin', 'nasil kullanilir', 'komut', 'neler yapabilirsin',
      'ne biliyorsun', 'ornek soru'],
    gerekli: [],
  },
];

const KATLA = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'İ': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u' };

function _norm(s) {
  return String(s || '')
    .toLocaleLowerCase('tr-TR')
    .replace(/[çğıİöşüâîû]/g, h => KATLA[h] || h)
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// "seferleri" ≈ "sefer", "kalkıyor" ≈ "kalkı" (ilk 5 harf)
function _kok(kelime) {
  return kelime.length > 5 ? kelime.slice(0, 5) : kelime;
}

function _eslesme(soruKelimeleri, kaliplar) {
  let en = 0;
  for (const kalip of kaliplar) {
    const kKelimeler = _norm(kalip).split(' ').filter(Boolean);
    if (!kKelimeler.length) continue;
    let hit = 0;
    for (const k of kKelimeler) {
      const kok = _kok(k);
      if (soruKelimeleri.has(k) || soruKelimeleri.has(kok)) { hit++; continue; }
      // soru tarafında da ek toleransı
      for (const s of soruKelimeleri) {
        if (_kok(s) === kok) { hit++; break; }
      }
    }
    const oran = hit / kKelimeler.length;
    // kalıp tek kelimeyse daha zor eşleşsin
    const agirlik = kKelimeler.length === 1 ? 0.7 : 1;
    en = Math.max(en, oran * agirlik);
  }
  return en;
}

function _aracKoduBul(metin) {
  const m = String(metin).toUpperCase().match(/\b([A-ZÇĞİÖŞÜ]{1,3}-?\d{1,4})\b/g);
  if (!m) return null;
  for (const aday of m) {
    if (/^[A-ZÇĞİÖŞÜ]-/.test(aday) || /^[A-ZÇĞİÖŞÜ]{1,3}\d{2,4}$/.test(aday)) return aday;
  }
  return null;
}

function _hatKoduBul(metin) {
  const m = String(metin).toUpperCase().match(/\b([A-Z]{0,3}\d{1,4}[A-ZÇĞİÖŞÜ]{0,3}|\d{1,3}[A-ZÇĞİÖŞÜ]{1,3})\b/g);
  if (!m) return null;
  const aday = m.filter(x => /[A-Z]/.test(x) || x.length >= 2);
  return aday[0] || null;
}

function _durakKoduBul(metin) {
  const m = String(metin).match(/\b(\d{4,7})\b/);
  return m ? m[1] : null;
}

function _tarihBul(metin) {
  const s = String(metin).toLowerCase();
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  const ymd = (dt) => `${dt.getFullYear()}${p(dt.getMonth() + 1)}${p(dt.getDate())}`;

  if (/\bbug[üu]n\b/.test(s)) return ymd(d);
  if (/\bd[üu]n\b/.test(s)) { d.setDate(d.getDate() - 1); return ymd(d); }
  if (/\bevvelsi\s*g[üu]n\b/.test(s)) { d.setDate(d.getDate() - 2); return ymd(d); }

  const m = s.match(/\b(\d{4})[-\/]?(\d{2})[-\/]?(\d{2})\b/);
  if (m) return `${m[1]}${m[2]}${m[3]}`;
  const m2 = s.match(/\b(\d{1,2})[.\/](\d{1,2})[.\/](\d{4})\b/);
  if (m2) return `${m2[3]}${p(m2[2])}${p(m2[1])}`;
  return null;
}

function analiz(soru) {
  const metin = String(soru || '');
  let hat = _hatKoduBul(metin);
  const durak = _durakKoduBul(metin);
  const arac = _aracKoduBul(metin);
  // "C-358 nerede" gibi sorularda sayısal kısım hat kodu sanılmasın
  if (arac && hat && /^\d+$/.test(hat)) hat = null;
  const tarih = _tarihBul(metin);
  const kelimeler = new Set(_norm(metin).split(' ').filter(Boolean));

  const skorlar = NIYETLER.map(n => {
    let s = _eslesme(kelimeler, n.anahtar);
    // bağlam cezası / ödülü
    if (n.gerekli.includes('hat')) s = hat ? s + 0.25 : s * 0.45;
    if (n.gerekli.includes('durak')) s = durak ? s + 0.25 : s * 0.45;
    if (n.gerekli.includes('arac')) s = arac ? s + 0.25 : s * 0.45;
    return { niyet: n.ad, skor: s };
  }).sort((a, b) => b.skor - a.skor);

  const enIyi = skorlar[0];
  let niyet = enIyi.skor >= 0.2 ? enIyi.niyet : null;

  if (!niyet) {
    if (arac) niyet = 'arac_konum';
    else if (hat && durak) niyet = 'durak_varis';
    else if (hat) niyet = 'hat_bilgi';
    else if (durak) niyet = 'durak_varis';
    else niyet = 'bilinmiyor';
  }

  return { niyet, skorlar: skorlar.slice(0, 3), hat, durak, arac, tarih };
}

module.exports = { analiz, NIYETLER };
