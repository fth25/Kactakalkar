'use strict';
/**
 * kactakalkar · İBB ibb360 relay (Node.js)
 *
 * Amaç: ibb360 servisine yalnızca Türkiye'den erişilebiliyor.
 * Bu dosya, İBB'ye ulaşabilen bir sunucuda çalışır; ana Worker veriyi buradan alır.
 *
 * Çalıştırma:  node ibb-relay-node.js
 *              PORT=8080 node ibb-relay-node.js
 *
 * Uçlar (hepsi GET):
 *   /?tip=populer&tarih=20261125&limit=30
 *   /?tip=arsiv&tarih=20261125&hat=KM11&arac=C-358
 *
 * Cevap şeması, Worker'ın /api/populer ve /api/arsiv cevaplarıyla aynıdır.
 */
const http = require('http');
const PORT = Number(process.env.PORT || 8080);
const IBB360 = 'https://api.ibb.gov.tr/iett/ibb/ibb360.asmx';

const GOVDE = (method, tarih) =>
  '<?xml version="1.0" encoding="utf-8"?><soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">'
  + `<soap:Body><${method} xmlns="http://tempuri.org/"><Tarih>${tarih}</Tarih></${method}></soap:Body></soap:Envelope>`;

async function soap(method, tarih) {
  const ac = new AbortController();
  const tm = setTimeout(() => ac.abort(), 30000);
  try {
    const r = await fetch(IBB360, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        SOAPAction: `"http://tempuri.org/${method}"`
      },
      body: GOVDE(method, tarih),
      signal: ac.signal
    });
    if (!r.ok) throw new Error('IBB HTTP ' + r.status);
    const xml = await r.text();
    const re = new RegExp(`<${method}Result[^>]*>([\\s\\S]*?)</${method}Result>`, 'i');
    const m = xml.match(re);
    if (!m) throw new Error('SOAP sonucu bulunamadi');
    const json = m[1]
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
    const veri = JSON.parse(json);
    return Array.isArray(veri) ? veri : [veri];
  } finally {
    clearTimeout(tm);
  }
}

async function populer(tarih, limit) {
  const rows = await soap('GetIettYolculukHat_json', tarih);
  const map = {};
  let toplam = 0;
  for (const r of rows) {
    const h = String(r.Hat || r.HATKODU || r.SHATKODU || '').trim();
    const y = parseInt(r.Yolculuk || r.YOLCU || '0', 10) || 0;
    if (!h) continue;
    map[h] = (map[h] || 0) + y;
    toplam += y;
  }
  const sirali = Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, limit);
  return {
    tarih,
    toplamYolculuk: toplam,
    hatSayisi: Object.keys(map).length,
    hatlar: sirali.map(([h, y], i) => ({
      sira: i + 1, hat: h, yolculuk: y,
      pay: toplam > 0 ? ((y / toplam) * 100).toFixed(2) : '0'
    }))
  };
}

async function arsiv(tarih, hat, arac) {
  let f = await soap('GetIettArsivGorev_json', tarih);
  if (hat) f = f.filter(r => String(r.SHATKODU || '').trim().toUpperCase() === hat);
  if (arac) f = f.filter(r => String(r.SKAPINUMARA || '').trim().toUpperCase() === arac);
  const durumlar = {}, hatlar = {};
  for (const r of f) {
    const d = String(r.SGOREVDURUM || '?').trim();
    durumlar[d] = (durumlar[d] || 0) + 1;
    const h = String(r.SHATKODU || '').trim();
    if (h) hatlar[h] = (hatlar[h] || 0) + 1;
  }
  return {
    tarih, hat: hat || null, arac: arac || null,
    toplam: f.length, durumlar, hatlar, kayitlar: f.slice(0, 300)
  };
}

const sunucu = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const q = url.searchParams;
  const tarih = String(q.get('tarih') || '');
  const tip = String(q.get('tip') || 'populer');
  const gonder = (kod, govde) => {
    res.writeHead(kod, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
    res.end(JSON.stringify(govde));
  };

  if (!/^\d{8}$/.test(tarih)) return gonder(400, { error: 'tarih YYYYMMDD olmali' });
  if (url.pathname !== '/' && url.pathname !== '/relay') return gonder(404, { error: 'yol yok' });

  try {
    if (tip === 'populer') {
      const limit = Math.min(100, parseInt(q.get('limit') || '30', 10) || 30);
      return gonder(200, await populer(tarih, limit));
    }
    if (tip === 'arsiv') {
      const hat = String(q.get('hat') || '').trim().toUpperCase();
      const arac = String(q.get('arac') || '').trim().toUpperCase();
      return gonder(200, await arsiv(tarih, hat, arac));
    }
    return gonder(400, { error: 'bilinmeyen tip' });
  } catch (e) {
    return gonder(503, { error: String(e.message || e) });
  }
});

sunucu.listen(PORT, () => console.log(`ibb relay dinliyor: http://0.0.0.0:${PORT}`));
