'use strict';

const assert = require('node:assert/strict');
const { after, test } = require('node:test');
const app = require('../server.js');
const iett = require('../dashboard.js');

const originalFetch = global.fetch;
after(() => {
  global.fetch = originalFetch;
});

async function sampleStop() {
  const stops = await iett._tumDuraklariYukle(true);
  assert.ok(stops.length > 10_000);
  return stops[0];
}

test('Worker route search uses IETT when the IBB route list is unavailable', async () => {
  const requestedHosts = [];
  global.fetch = async input => {
    const url = new URL(input);
    requestedHosts.push(url.hostname);
    assert.equal(url.hostname, 'iett.istanbul');
    assert.equal(url.pathname, '/tr/RouteStation/GetAllRoute');
    return Response.json([{
      GUZERGAH_GUZERGAH_KODU: 'QX1_G_D1',
      GUZERGAH_GUZERGAH_ADI: 'TEST GİDİŞ'
    }]);
  };

  const response = await app.fetch(
    new Request('https://app.test/api/hat-ara/QX1'),
    { ASSETS: {} }
  );
  const data = await response.json();

  assert.deepEqual(data.sonuclar, [{ kod: 'QX1', ad: 'TEST GİDİŞ', tarife: '' }]);
  assert.deepEqual(requestedHosts, ['iett.istanbul']);
});

test('Worker route search uses the official route snapshot and labels route ends', async () => {
  const search = await app.fetch(
    new Request('https://app.test/api/hat-ara/133'),
    { ASSETS: {} }
  );
  const searchData = await search.json();
  assert.ok(searchData.sonuclar.some(route => route.kod === '133A'));

  global.fetch = async input => {
    const url = new URL(input);
    assert.equal(url.hostname, 'iett.istanbul');
    assert.equal(url.pathname, '/tr/RouteStation/GetRoutePinV2');
    const isOutbound = new URLSearchParams(url.search).get('q').includes('_G_');
    const names = isOutbound
      ? ['AYDINLI İLKOKULU', 'KARTAL']
      : ['KARTAL', 'AYDINLI İLKOKULU'];
    return Response.json([{
      stationPlaces: names.map((stationName, stationOrder) => ({
        stationName,
        stationCity: 'İstanbul',
        stationOrder,
        lat: '41.1',
        lng: '29.1'
      }))
    }]);
  };

  const response = await app.fetch(
    new Request('https://app.test/api/hat/133A'),
    { ASSETS: {} }
  );
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data[0].SHATKODU, '133A');
  assert.equal(data[0].SHATADI, 'AYDINLI İLKOKULU - KARTAL');
});

test('Worker departure list falls back to named IETT route directions', async () => {
  global.fetch = async input => {
    const url = new URL(input);
    assert.equal(url.hostname, 'iett.istanbul');
    if (url.pathname === '/tr/RouteStation/GetAllRoute') return Response.json([]);
    assert.equal(url.pathname, '/tr/RouteStation/GetRoutePinV2');
    const isOutbound = new URLSearchParams(url.search).get('q').includes('_G_');
    const names = isOutbound
      ? ['AYDINLI TOKİ PERONLAR', 'PENDİK KÖPRÜSÜ']
      : ['PENDİK KÖPRÜSÜ', 'AYDINLI TOKİ PERONLAR'];
    return Response.json([{
      stationPlaces: names.map(stationName => ({
        stationName,
        stationCity: 'İstanbul',
        lat: '41.1',
        lng: '29.1'
      }))
    }]);
  };

  const response = await app.fetch(
    new Request('https://app.test/api/hat/KM11/deparlar'),
    { ASSETS: {} }
  );
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.deepEqual(data.map(row => row.ad), [
    'AYDINLI TOKİ PERONLAR - PENDİK KÖPRÜSÜ',
    'PENDİK KÖPRÜSÜ - AYDINLI TOKİ PERONLAR'
  ]);
  assert.deepEqual(data.map(row => row.kod), ['KM11_G_D0', 'KM11_D_D0']);
});

test('Worker nearby-stop search uses the bundled official stop snapshot', async () => {
  const stop = await sampleStop();
  global.fetch = async () => {
    assert.fail('Worker stop searches must not download the full dataset');
  };

  const response = await app.fetch(
    new Request(`https://app.test/api/durak/yakin?lat=${stop.ENLEM}&lng=${stop.BOYLAM}`),
    { ASSETS: {} }
  );
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.ok(data.duraklar.some(result => result.kod === stop.SDURAKKODU));
});

test('Worker route stops use IETT without waiting on IBB', async () => {
  const stop = await sampleStop();
  const requestedHosts = [];
  global.fetch = async input => {
    const url = new URL(input);
    requestedHosts.push(url.hostname);
    assert.equal(url.hostname, 'iett.istanbul');
    assert.equal(url.pathname, '/tr/RouteStation/GetRoutePinV2');
    const direction = new URLSearchParams(url.search).get('q').includes('_G_') ? 'GO' : 'RETURN';
    return Response.json([{
      stationPlaces: [{
        stationName: direction,
        stationCity: 'İstanbul',
        lat: String(stop.ENLEM),
        lng: String(stop.BOYLAM)
      }]
    }]);
  };

  const response = await app.fetch(
    new Request('https://app.test/api/hat/QX2/duraklar'),
    { ASSETS: {} }
  );
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.yonler.G_D0.duraklar[0].ad, 'GO');
  assert.equal(data.yonler.D_D0.duraklar[0].ad, 'RETURN');
  assert.equal(data.yonler.G_D0.duraklar[0].kod, stop.SDURAKKODU);
  assert.equal(requestedHosts.filter(host => host === 'iett.istanbul').length, 2);
  assert.equal(requestedHosts.includes('api.ibb.gov.tr'), false);
  assert.equal(requestedHosts.includes('data.ibb.gov.tr'), false);
});

test('Worker stop arrivals are sourced from Rednexie', async () => {
  const stop = await sampleStop();
  const requestedHosts = [];
  global.fetch = async (input, options) => {
    const url = new URL(input);
    requestedHosts.push(url.hostname);
    assert.equal(url.hostname, 'iett.rednexie.workers.dev');
    assert.equal(url.pathname, '/bus-arrivals');
    assert.deepEqual(JSON.parse(options.body), { stopId: Number(stop.SDURAKKODU) });
    return Response.json([{
      hatkodu: 'QX3',
      hatadi: 'TEST BAŞLANGIÇ - TEST SON',
      kapino: 'C-123',
      dakika: 3,
      son_konum: '29.1;41.1'
    }]);
  };

  const response = await app.fetch(
    new Request(`https://app.test/api/durak/${stop.SDURAKKODU}/varislar`),
    { ASSETS: {} }
  );
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.varislar.length, 1);
  assert.equal(data.varislar[0].hatkodu, 'QX3');
  assert.equal(data.varislar[0].son_konum, '29.1,41.1');
  assert.equal(requestedHosts.includes('api.ibb.gov.tr'), false);
  assert.equal(requestedHosts.includes('iett.istanbul'), false);
  assert.equal(requestedHosts.includes('iett.rednexie.workers.dev'), true);
  assert.equal(requestedHosts.includes('data.ibb.gov.tr'), false);
});

test('Worker fleet lookup samples route stops and returns live vehicle positions', async () => {
  const stop = await sampleStop();
  const requestedHosts = [];
  global.fetch = async (input, options) => {
    const url = new URL(input);
    requestedHosts.push(url.hostname);
    if (url.hostname === 'iett.istanbul') {
      assert.equal(url.pathname, '/tr/RouteStation/GetRoutePinV2');
      return Response.json([{
        stationPlaces: [{
          stationName: 'TEST DURAĞI',
          stationCity: 'İstanbul',
          lat: String(stop.ENLEM),
          lng: String(stop.BOYLAM)
        }]
      }]);
    }
    assert.equal(url.hostname, 'iett.rednexie.workers.dev');
    assert.equal(url.pathname, '/bus-arrivals');
    assert.deepEqual(JSON.parse(options.body), { stopId: Number(stop.SDURAKKODU) });
    return Response.json([{
      hatkodu: 'QX4',
      kapino: 'A-123',
      guzergah: 'QX4_G_D0',
      son_konum: '29.1;41.1',
      son_hiz: '24',
      dakika: '2'
    }]);
  };

  const response = await app.fetch(
    new Request('https://app.test/api/filo/hat/QX4'),
    { ASSETS: {} }
  );
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.length, 1);
  assert.equal(data[0].kapi, 'A-123');
  assert.equal(data[0].lat, 41.1);
  assert.equal(data[0].lng, 29.1);
  assert.equal(data[0].yon, 'Gidiş →');
  assert.equal(requestedHosts.includes('api.ibb.gov.tr'), false);
  assert.equal(requestedHosts.includes('data.ibb.gov.tr'), false);
  assert.equal(requestedHosts.includes('iett.rednexie.workers.dev'), true);
});

test('Worker arrival coordinates accept semicolons and normalize route names', async () => {
  global.fetch = async (input, options) => {
    const url = new URL(input);
    assert.equal(url.hostname, 'iett.rednexie.workers.dev');
    assert.equal(url.pathname, '/bus-arrivals');
    assert.deepEqual(JSON.parse(options.body), { stopId: 209081 });
    return Response.json([{
      hatkodu: 'KM11',
      kapino: 'A-123',
      guzergah: 'KM11_G_D0',
      hatadi: 'AYDINLI TOKİ PERONLAR  -  PENDİK KÖPRÜSÜ',
      son_konum: '29.31867;40.86955',
      son_hiz: '24',
      dakika: '2'
    }]);
  };

  const response = await app.fetch(
    new Request('https://app.test/api/rednexie-arrivals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stopId: 209081 })
    }),
    { ASSETS: {} }
  );
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data[0].son_konum, '29.31867,40.86955');
  assert.equal(data[0].hatadi, 'AYDINLI TOKİ PERONLAR - PENDİK KÖPRÜSÜ');
});

test('Worker fleet lookup returns 503 when all live arrival requests fail', async () => {
  const stop = await sampleStop();
  global.fetch = async input => {
    const url = new URL(input);
    if (url.hostname === 'iett.istanbul') {
      return Response.json([{
        stationPlaces: [{
          stationName: 'TEST DURAĞI',
          stationCity: 'İstanbul',
          lat: String(stop.ENLEM),
          lng: String(stop.BOYLAM)
        }]
      }]);
    }
    assert.equal(url.hostname, 'iett.rednexie.workers.dev');
    return new Response('unavailable', { status: 503 });
  };

  const response = await app.fetch(
    new Request('https://app.test/api/filo/hat/QX5'),
    { ASSETS: {} }
  );
  const data = await response.json();

  assert.equal(response.status, 503);
  assert.equal(data.error, 'Aktif araç verisi şu anda alınamıyor.');
});

test('Worker announcements are parsed from the IETT announcement page', async () => {
  const requested = [];
  global.fetch = async (input, options) => {
    const url = new URL(input);
    requested.push({ host: url.hostname, path: url.pathname, method: options.method });
    return new Response(
      '<a class="mini-news-row" href="/tr/Announcement/Detail/1">' +
      '<div class="date">01.01.2025</div><div class="info">KM11 güzergah duyurusu</div></a>'
    );
  };

  const response = await app.fetch(
    new Request('https://app.test/api/duyurular'),
    { ASSETS: {} }
  );
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data[0].HATKODU, 'KM11');
  assert.equal(data[0].MESAJ, 'KM11 güzergah duyurusu');
  assert.deepEqual(requested, [{
    host: 'iett.istanbul',
    path: '/tr/Announcement',
    method: 'POST'
  }]);
});

test('Worker announcement details return full text from a numeric IETT ID', async () => {
  const requested = [];
  global.fetch = async input => {
    const url = new URL(input);
    requested.push({ host: url.hostname, path: url.pathname });
    return new Response(
      '<h1 class="breadcrumb-title">HT6 güzergâh duyurusu</h1>' +
      '<div class="news-detail">' +
      '<div class="news-detail-date"><time>25 Kasım 2026</time></div>' +
      '<div class="news-detail-entry"><p></p>' +
      '<div>Geçici güzergâh değişikliği.</div>' +
      '<div>Yolcularımıza duyurulur.</div></div>' +
      '<div class="row"></div><div class="share-content"></div></div>'
    );
  };

  const response = await app.fetch(
    new Request('https://app.test/api/duyuru/3357'),
    { ASSETS: {} }
  );
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.baslik, 'HT6 güzergâh duyurusu');
  assert.equal(data.tarih, '25 Kasım 2026');
  assert.match(data.icerik, /Geçici güzergâh değişikliği/);
  assert.match(data.icerik, /Yolcularımıza duyurulur/);
  assert.deepEqual(requested, [{
    host: 'iett.istanbul',
    path: '/Announcement/Detail/3357'
  }]);
});

test('Worker announcement details reject non-numeric IDs', async () => {
  global.fetch = async () => {
    assert.fail('Invalid announcement IDs must not trigger outbound requests');
  };
  const response = await app.fetch(
    new Request('https://app.test/api/duyuru/abc'),
    { ASSETS: {} }
  );
  const data = await response.json();
  assert.equal(response.status, 400);
  assert.equal(data.error, 'Duyuru numarası geçersiz.');
});

test('Worker archive and popular-line endpoints return IBB360 records', async () => {
  const methods = [];
  global.fetch = async (input, options) => {
    const url = new URL(input);
    assert.equal(url.hostname, 'api.ibb.gov.tr');
    assert.equal(url.pathname, '/iett/ibb/ibb360.asmx');
    const method = String(options.body).match(/<soap:Body><([A-Za-z0-9_]+) xmlns=/)?.[1];
    methods.push(method);
    const rows = method === 'GetIettArsivGorev_json'
      ? [{
        SHATKODU: 'KM11',
        SKAPINUMARA: 'C-321',
        SGOREVDURUM: 'T',
        DTBASLAMAZAMANI: '2025-01-01 06:00:00'
      }]
      : [{
        Hat: 'KM11',
        Yolculuk: '1234'
      }];
    return new Response(
      `<${method}Response><${method}Result>${JSON.stringify(rows)}</${method}Result></${method}Response>`
    );
  };

  const archiveResponse = await app.fetch(
    new Request('https://app.test/api/arsiv/20250101?hat=KM11&arac=C-321'),
    { ASSETS: {} }
  );
  const archive = await archiveResponse.json();
  assert.equal(archiveResponse.status, 200);
  assert.equal(archive.toplam, 1);
  assert.equal(archive.kayitlar[0].SKAPINUMARA, 'C-321');

  const popularResponse = await app.fetch(
    new Request('https://app.test/api/populer/20250101?limit=10'),
    { ASSETS: {} }
  );
  const popular = await popularResponse.json();
  assert.equal(popularResponse.status, 200);
  assert.equal(popular.toplamYolculuk, 1234);
  assert.equal(popular.hatlar[0].hat, 'KM11');
  assert.deepEqual(methods, ['GetIettArsivGorev_json', 'GetIettYolculukHat_json']);
});

test('Worker vehicle history includes records returned by IBB360', async () => {
  const requested = [];
  global.fetch = async (input, options) => {
    const url = new URL(input);
    requested.push(`${url.hostname}${url.pathname}`);
    if (url.hostname === 'api.ibb.gov.tr') {
      assert.equal(url.pathname, '/iett/ibb/ibb360.asmx');
      const method = String(options.body).match(/<soap:Body><([A-Za-z0-9_]+) xmlns=/)?.[1];
      assert.equal(method, 'GetIettArsivGorev_json');
      return new Response(
        `<${method}Response><${method}Result>${JSON.stringify([{
          SHATKODU: 'KM11',
          SKAPINUMARA: 'C-321',
          DTBASLAMAZAMANI: '2026-11-25 06:15:00'
        }])}</${method}Result></${method}Response>`
      );
    }
    assert.equal(url.hostname, 'iett.istanbul');
    assert.equal(url.pathname, '/tr/RouteStation/GetScheduledDepartureTimes');
    return new Response('');
  };

  const response = await app.fetch(
    new Request('https://app.test/api/hat/KM11/sefer-operator?gun=1'),
    { ASSETS: {} }
  );
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.toplamArsivKayit, 1);
  assert.deepEqual(requested, [
    'api.ibb.gov.tr/iett/ibb/ibb360.asmx',
    'iett.istanbul/tr/RouteStation/GetScheduledDepartureTimes'
  ]);
});

test('Worker history and popularity return explicit errors when IBB360 fails', async () => {
  global.fetch = async () => {
    throw new Error('upstream unavailable');
  };

  for (const path of ['/api/arsiv/20250101', '/api/populer/20250101']) {
    const response = await app.fetch(
      new Request(`https://app.test${path}`),
      { ASSETS: {} }
    );
    const data = await response.json();

    assert.equal(response.status, 503);
    assert.match(data.error, /verisi şu anda alınamıyor/);
  }
});
