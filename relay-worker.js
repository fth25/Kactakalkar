// relay-worker.js — İBB360 proxy/relay
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const tip = url.searchParams.get('tip');      // 'arsiv' | 'populer'
    const tarih = url.searchParams.get('tarih');  // '20261127'

    if (!tip || !tarih) {
      return new Response(JSON.stringify({ error: 'tip ve tarih gerekli' }), { status: 400 });
    }

    let method = '';
    if (tip === 'arsiv') method = 'GetIettArsivGorev_json';
    else if (tip === 'populer') method = 'GetIettYolculukHat_json';
    else return new Response(JSON.stringify({ error: 'gecersiz tip' }), { status: 400 });

    const soapEnv = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
 xmlns:xsd="http://www.w3.org/2001/XMLSchema"
 xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
 <soap:Header><AuthHeader xmlns="http://tempuri.org/" /></soap:Header>
 <soap:Body><${method} xmlns="http://tempuri.org/"><Tarih>${tarih}</Tarih></${method}></soap:Body>
</soap:Envelope>`;

    try {
      const res = await fetch('https://api.ibb.gov.tr/iett/ibb/ibb360.asmx', {
        method: 'POST',
        headers: {
          'Content-Type': 'text/xml; charset=utf-8',
          'SOAPAction': `"http://tempuri.org/${method}"`,
          'User-Agent': 'Mozilla/5.0'
        },
        body: soapEnv
      });

      if (!res.ok) {
        return new Response(JSON.stringify({ error: `IBB360 HTTP ${res.status}` }), { status: 502 });
      }

      const xml = await res.text();
      const resultMatch = xml.match(new RegExp(`<${method}Result[^>]*>([\\s\\S]*?)</${method}Result>`, 'i'));
      if (!resultMatch) {
        return new Response(JSON.stringify({ error: 'SOAP sonucu parse edilemedi' }), { status: 502 });
      }

      const innerXml = resultMatch[1]
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');

      let rows = [];
      try {
        rows = JSON.parse(innerXml);
        if (!Array.isArray(rows)) rows = [rows];
      } catch {
        rows = [];
      }

      return new Response(JSON.stringify({ rows }), {
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    } catch (e) {
      return new Response(JSON.stringify({ error: e.message }), { status: 502 });
    }
  }
};