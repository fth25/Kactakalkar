/**
 * kactakalkar · İBB ibb360 relay (Google Apps Script)
 *
 * NEDEN: api.ibb.gov.tr/iett/ibb/ibb360.asmx, Cloudflare IP'lerinden erişilemiyor (522).
 * Bu script İBB'ye Google sunucularından gider, veriyi toparlar ve küçük JSON döner.
 *
 * KURULUM (3 dakika):
 * 1) https://script.google.com → Yeni proje
 * 2) Bu dosyanın tamamını Code.gs içine yapıştır
 * 3) Sağ üst: Dağıt → Yeni dağıtım → Tür: "Web uygulaması"
 *    - Şu kullanıcı olarak çalıştır: Ben
 *    - Erişim: Herkes
 * 4) Dağıt → çıkan "Web uygulaması URL'sini" kopyala
 *    Örnek: https://script.google.com/macros/s/AKfy.../exec
 * 5) Test: tarayıcıda  <URL>?tip=populer&tarih=20251125   (tarih: YYYYMMDD)
 *
 * Worker tarafında: wrangler.toml → [vars] IBB_RELAY_URL = "<URL>"
 */

var IBB360 = 'https://api.ibb.gov.tr/iett/ibb/ibb360.asmx';

function doGet(e) {
  var p = (e && e.parameter) ? e.parameter : {};
  var tip = String(p.tip || 'populer');
  var tarih = String(p.tarih || '');
  var hat = String(p.hat || '').trim().toUpperCase();
  var arac = String(p.arac || '').trim().toUpperCase();
  var limit = Math.min(100, parseInt(p.limit || '30', 10) || 30);

  if (!/^\d{8}$/.test(tarih)) return _json({ error: 'tarih YYYYMMDD olmali' });

  try {
    if (tip === 'populer') return _json(_populer(tarih, limit));
    if (tip === 'arsiv') return _json(_arsiv(tarih, hat, arac));
    return _json({ error: 'bilinmeyen tip' });
  } catch (err) {
    return _json({ error: String((err && err.message) || err) });
  }
}

function _populer(tarih, limit) {
  var rows = _soap('GetIettYolculukHat_json', tarih);
  var map = {};
  var toplam = 0;
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i] || {};
    var h = String(r.Hat || r.HATKODU || r.SHATKODU || '').trim();
    var y = parseInt(r.Yolculuk || r.YOLCU || '0', 10) || 0;
    if (!h) continue;
    map[h] = (map[h] || 0) + y;
    toplam += y;
  }
  var sirali = Object.keys(map).map(function (h) { return [h, map[h]]; })
    .sort(function (a, b) { return b[1] - a[1]; })
    .slice(0, limit);
  return {
    tarih: tarih,
    toplamYolculuk: toplam,
    hatSayisi: Object.keys(map).length,
    hatlar: sirali.map(function (x, i) {
      return { sira: i + 1, hat: x[0], yolculuk: x[1],
        pay: toplam > 0 ? ((x[1] / toplam) * 100).toFixed(2) : '0' };
    })
  };
}

function _arsiv(tarih, hat, arac) {
  var rows = _soap('GetIettArsivGorev_json', tarih);
  var f = rows;
  if (hat) f = f.filter(function (r) { return r && String(r.SHATKODU || '').trim().toUpperCase() === hat; });
  if (arac) f = f.filter(function (r) { return r && String(r.SKAPINUMARA || '').trim().toUpperCase() === arac; });

  var durumSayac = {}, hatSayac = {};
  for (var i = 0; i < f.length; i++) {
    var r = f[i] || {};
    var dur = String(r.SGOREVDURUM || '?').trim();
    durumSayac[dur] = (durumSayac[dur] || 0) + 1;
    var h = String(r.SHATKODU || '').trim();
    if (h) hatSayac[h] = (hatSayac[h] || 0) + 1;
  }
  return {
    tarih: tarih,
    hat: hat || null,
    arac: arac || null,
    toplam: f.length,
    durumlar: durumSayac,
    hatlar: hatSayac,
    kayitlar: f.slice(0, 300)
  };
}

function _soap(method, tarih) {
  var govde = '<?xml version="1.0" encoding="utf-8"?>'
    + '<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">'
    + '<soap:Body><' + method + ' xmlns="http://tempuri.org/">'
    + '<Tarih>' + tarih + '</Tarih>'
    + '</' + method + '></soap:Body></soap:Envelope>';

  var yanit = UrlFetchApp.fetch(IBB360, {
    method: 'post',
    contentType: 'text/xml; charset=utf-8',
    headers: { SOAPAction: '"http://tempuri.org/' + method + '"' },
    payload: govde,
    muteHttpExceptions: true
  });

  var kod = yanit.getResponseCode();
  if (kod !== 200) throw new Error('IBB HTTP ' + kod);
  var xml = yanit.getContentText();
  var m = xml.match(new RegExp('<' + method + 'Result[^>]*>([\\s\\S]*?)</' + method + 'Result>', 'i'));
  if (!m) throw new Error('SOAP sonucu bulunamadi');
  var metin = m[1]
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
  var veri = JSON.parse(metin);
  return Array.isArray(veri) ? veri : [veri];
}

function _json(o) {
  return ContentService.createTextOutput(JSON.stringify(o))
    .setMimeType(ContentService.MimeType.JSON);
}
