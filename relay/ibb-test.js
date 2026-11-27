const HEDEF = 'https://api.ibb.gov.tr/iett/ibb/ibb360.asmx';
const GOVDE = '<?xml version="1.0" encoding="utf-8"?><soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body><GetIettYolculukHat_json xmlns="http://tempuri.org/"><Tarih>20261125</Tarih></GetIettYolculukHat_json></soap:Body></soap:Envelope>';
(async () => {
  const t0 = Date.now();
  try {
    const ac = new AbortController();
    const tm = setTimeout(() => ac.abort(), 25000);
    const r = await fetch(HEDEF, {
      method: 'POST',
      headers: { 'Content-Type': 'text/xml; charset=utf-8', SOAPAction: '"http://tempuri.org/GetIettYolculukHat_json"' },
      body: GOVDE, signal: ac.signal
    });
    clearTimeout(tm);
    const t = await r.text();
    console.log('status:', r.status, '| sure:', Date.now() - t0, 'ms | boyut:', t.length);
    console.log(t.includes('GetIettYolculukHat_jsonResult') ? 'SONUC: ERISIM VAR' : 'SONUC: ERISIM YOK');
    console.log('ornek:', t.replace(/\s+/g, ' ').slice(0, 200));
  } catch (e) {
    console.log('sure:', Date.now() - t0, 'ms | SONUC: ERISIM YOK (' + e.name + ')');
  }
})();