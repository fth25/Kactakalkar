'use strict';

const { Hono } = require('hono');
const { outboundFetch } = require('./outbound.js');
const iett = require('./dashboard.js');
const ai = require('./ai/index.js');
const aiBilgi = require('./ai/bilgi.js');

const app = new Hono();

function _isCloudflareWorker(c) {
  return Boolean(c.env && c.env.ASSETS);
}

function _getClientIp(c) {
  if (_isCloudflareWorker(c)) {
    const cfIp = c.req.header('cf-connecting-ip');
    if (cfIp) return cfIp;
  }
  if (process.env.TRUST_PROXY_IP === 'true') {
    const cfIp = c.req.header('cf-connecting-ip');
    if (cfIp) return cfIp;
    const xRealIp = c.req.header('x-real-ip');
    if (xRealIp) return xRealIp;
    const xForwardedFor = c.req.header('x-forwarded-for');
    if (xForwardedFor) {
      const ips = xForwardedFor.split(',').map(ip => ip.trim());
      if (ips.length > 0) return ips[0];
    }
  }
  if (c.env && c.env.incoming && c.env.incoming.socket) {
    return c.env.incoming.socket.remoteAddress || 'unknown';
  }
  return 'unknown';
}

class CookieManager {
  constructor() { this.cookies = new Map(); }
  parseSetCookie(setCookieHeaders) {
    if (!setCookieHeaders) return;
    const headers = Array.isArray(setCookieHeaders) ? setCookieHeaders : [setCookieHeaders];
    for (const h of headers) {
      const parts = h.split(';')[0].split('=');
      if (parts.length >= 2) this.cookies.set(parts[0].trim(), parts.slice(1).join('=').trim());
    }
  }
  getCookieString() { return Array.from(this.cookies.entries()).map(([k, v]) => `${k}=${v}`).join('; '); }
  clear() { this.cookies.clear(); }
}

const iettJar = new CookieManager();

async function fetchIett(url, options = {}) {
  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    'Origin': 'https://arac.iett.gov.tr',
    'Referer': 'https://arac.iett.gov.tr/',
    ...options.headers,
    'Cookie': iettJar.getCookieString()
  };
  const res = await outboundFetch(url, { ...options, headers });
  let setCookie = res.headers.get('set-cookie');
  if (typeof res.headers.getSetCookie === 'function') setCookie = res.headers.getSetCookie();
  if (setCookie) iettJar.parseSetCookie(setCookie);
  return res;
}

const _cache = new Map();
function cacheGet(k) {
  const e = _cache.get(k);
  if (!e) return null;
  if (Date.now() > e.exp) { _cache.delete(k); return null; }
  return e.data;
}
function cacheSet(k, data, ttlMs) { _cache.set(k, { data, exp: Date.now() + ttlMs }); }

// İBB arşiv/popüler cevapları 12 sn'yi aşabildiği için Cloudflare edge cache kullanılır.
const EDGE_CACHE_BASE = 'https://edge-cache.kactakalkar.internal/';
const IBB_AGIR_TIMEOUT_MS = 28_000;

async function edgeCacheGet(k) {
  if (typeof caches === 'undefined' || !caches.default) return null;
  try {
    const res = await caches.default.match(new Request(EDGE_CACHE_BASE + encodeURIComponent(k)));
    if (!res) return null;
    return await res.json();
  } catch { return null; }
}

async function edgeCacheSet(k, data, ttlSeconds) {
  if (typeof caches === 'undefined' || !caches.default) return;
  try {
    await caches.default.put(
      new Request(EDGE_CACHE_BASE + encodeURIComponent(k)),
      new Response(JSON.stringify(data), {
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': `max-age=${ttlSeconds}`
        }
      })
    );
  } catch {}
}

/**
 * İBB'nin ibb360 servisi Cloudflare IP'lerinden erişilemiyor (522).
 * IBB_RELAY_URL tanımlıysa ağır istekler oraya devredilir.
 * Relay sözleşmesi: GET <relay>?tip=arsiv|populer&tarih=YYYYMMDD[&hat=..&arac=..&limit=..]
 * Cevap: /api/arsiv ve /api/populer ile aynı JSON gövdesi.
 */
async function relayJson(env, params) {
  const taban = String((env && env.IBB_RELAY_URL) || '').trim();
  if (!taban) return null;
  let hedef;
  try {
    hedef = new URL(taban);
    for (const [k, v] of Object.entries(params)) {
      if (v !== null && v !== undefined && v !== '') hedef.searchParams.set(k, String(v));
    }
  } catch { return null; }
  const controller = new AbortController();
  const zaman = setTimeout(() => controller.abort(), 25_000);
  try {
    const res = await fetch(hedef.toString(), { signal: controller.signal });
    if (!res.ok) return null;
    const veri = await res.json();
    if (!veri || veri.error) return null;
    return veri;
  } catch {
    return null;
  } finally {
    clearTimeout(zaman);
  }
}

function _rotaAdiniTemizle(value) {
  return String(value || '').replace(/\s+/g, ' ').replace(/\s*[-–—]\s*/g, ' - ').trim();
}

function _rednexieKonumuAl(value) {
  const parts = String(value || '').trim().split(/[;,]/);
  if (parts.length !== 2 || parts.some(part => !part.trim())) return null;
  const [first, second] = parts.map(Number);
  if (!Number.isFinite(first) || !Number.isFinite(second)) return null;
  if (first >= 26 && first <= 45 && second >= 36 && second <= 42) {
    return { lat: second, lng: first, value: `${first},${second}` };
  }
  if (second >= 26 && second <= 45 && first >= 36 && first <= 42) {
    return { lat: first, lng: second, value: `${second},${first}` };
  }
  return null;
}

async function _rednexieVarislarGetir(body) {
  const stopId = Number(body?.stopId);
  if (!Number.isSafeInteger(stopId) || stopId < 1) {
    throw new TypeError('Durak numarası geçersiz.');
  }
  const response = await outboundFetch('https://iett.rednexie.workers.dev/bus-arrivals', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stopId })
  });
  if (!response.ok) throw new Error(`Rednexie varış servisi HTTP ${response.status}`);
  const rows = await response.json();
  if (!Array.isArray(rows) || rows.some(row => !row || typeof row !== 'object')) {
    throw new Error('Rednexie varış servisi beklenmeyen veri döndürdü');
  }
  return rows.map(row => ({
    ...row,
    hatadi: _rotaAdiniTemizle(row.hatadi),
    son_konum: _rednexieKonumuAl(row.son_konum)?.value || null
  }));
}

const _hatYonEtiketBekleyenler = new Map();

async function _hatYonEtiketleri(hk) {
  const key = `hat-yon-etiketleri:${hk}`;
  const cached = cacheGet(key);
  if (cached) return cached;
  if (_hatYonEtiketBekleyenler.has(hk)) return _hatYonEtiketBekleyenler.get(hk);

  const promise = (async () => {
    const labels = {};
    try {
      const directions = await iett.hatIkiYonDuraklar(hk);
      for (const direction of directions) {
        const stops = direction.duraklar || [];
        if (stops.length < 2) continue;
        const first = _rotaAdiniTemizle(stops[0]?.stationName);
        const last = _rotaAdiniTemizle(stops[stops.length - 1]?.stationName);
        if (first && last && direction.yon_kod) labels[direction.yon_kod] = `${first} - ${last}`;
      }
    } catch (error) {
      console.warn(`[HAT] ${hk} yön adları alınamadı:`, error.message);
    }
    if (Object.keys(labels).length) cacheSet(key, labels, 30 * 60 * 1000);
    return labels;
  })();
  _hatYonEtiketBekleyenler.set(hk, promise);
  try {
    return await promise;
  } finally {
    _hatYonEtiketBekleyenler.delete(hk);
  }
}

async function _iettDuyurulariGetir() {
  const cached = cacheGet('iett-announcements');
  if (cached) return cached;

  const response = await outboundFetch('https://iett.istanbul/tr/Announcement', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
      'Referer': 'https://iett.istanbul/announcement/Index',
      'X-Requested-With': 'XMLHttpRequest'
    },
    body: new URLSearchParams({ Page: '0', lngid: '1' }).toString()
  });
  if (!response.ok) throw new Error(`İETT duyuru servisi HTTP ${response.status}`);
  const html = await response.text();
  const rows = [];
  const anchors = html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi);
  for (const match of anchors) {
    if (!/\bmini-news-row\b/i.test(match[1])) continue;
    const href = match[1].match(/\bhref\s*=\s*["']([^"']+)["']/i)?.[1] || '';
    const date = match[2].match(/<div\b[^>]*class=["'][^"']*\bdate\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/i)?.[1] || '';
    const title = match[2].match(/<div\b[^>]*class=["'][^"']*\binfo\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/i)?.[1] || '';
    const clean = value => iett.decodeHtml(String(value).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());
    const mesaj = clean(title);
    if (!mesaj) continue;
    const hat = mesaj.toLocaleUpperCase('tr-TR').match(/\b[A-ZÇĞİÖŞÜ]{1,5}\d{1,4}[A-ZÇĞİÖŞÜ]{0,2}\b/)?.[0] || '';
    rows.push({
      HAT: hat,
      HATKODU: hat,
      TIP: 'Duyuru',
      GUNCELLEME_SAATI: clean(date),
      MESAJ: mesaj,
      URL: href.startsWith('/') ? `https://iett.istanbul${href}` : ''
    });
  }
  cacheSet('iett-announcements', rows, 5 * 60 * 1000);
  return rows;
}

async function _iettDuyuruDetayiGetir(id) {
  const cacheKey = `iett-announcement-detail:${id}`;
  const cached = cacheGet(cacheKey);
  if (cached) return cached;

  const response = await outboundFetch(`https://iett.istanbul/Announcement/Detail/${id}`);
  if (!response.ok) throw new Error(`İETT duyuru ayrıntısı HTTP ${response.status}`);
  const html = await response.text();
  const section = html.match(/<div\b[^>]*class=["']news-detail["'][^>]*>([\s\S]*?)<div\b[^>]*class=["']share-content["']/i)?.[1];
  const content = section?.match(/<div\b[^>]*class=["']news-detail-entry["'][^>]*>([\s\S]*?)<\/div>\s*<div\b[^>]*class=["']row["']/i)?.[1];
  if (!section || !content) throw new Error('İETT duyuru ayrıntısı biçimi tanınmıyor');

  const titleHtml = html.match(/<h1\b[^>]*class=["'][^"']*\bbreadcrumb-title\b[^"']*["'][^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '';
  const dateHtml = section.match(/<div\b[^>]*class=["'][^"']*\bnews-detail-date\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/i)?.[1] || '';
  const metin = value => iett.decodeHtml(String(value)
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(?:p|div|li|h[1-6])\s*>/gi, '\n')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim());
  const result = {
    id,
    baslik: metin(titleHtml),
    tarih: metin(dateHtml),
    icerik: metin(content)
  };
  if (!result.icerik) throw new Error('İETT duyuru ayrıntısı boş geldi');
  cacheSet(cacheKey, result, 60 * 60 * 1000);
  return result;
}

const _durakInfoCache = new Map();
const DURAK_INFO_TTL = 15 * 60 * 1000;

async function _durakBilgiGetir(kod, skipIbb = false) {
  const k = String(kod || '').trim();
  if (!k) return null;
  const c = _durakInfoCache.get(k);
  if (c && Date.now() < c.exp) return c.data;
  let d = null;
  if (!skipIbb) {
    try { d = await iett.getJson(iett.BASE_HAT_DURAK, 'GetDurak_json', { DurakKodu: k }, { quiet: true }); } catch (e) {}
    if (!d) {
      try { d = await iett.getJson(iett.BASE_HAT_DURAK, 'GetDurak_json', { SDURAKKODU: k }, { quiet: true }); } catch (e) {}
    }
  }
  if (!d && !skipIbb) {
    try {
      await aiBilgi.hazirla(iett);
      const found = (aiBilgi.durakAra(k, 5) || []).find(x => String(x.kod) === k);
      if (found) d = [{ SDURAKKODU: found.kod, SDURAKADI: found.ad, ILCEADI: found.ilce || '', SYON: found.yon || '' }];
    } catch (e) {}
  }
  if (!d && skipIbb) {
    const stops = await iett._tumDuraklariYukle(true);
    const found = stops.find(stop => String(stop.SDURAKKODU || '') === k);
    if (found) d = [found];
  }
  _durakInfoCache.set(k, { data: d, exp: Date.now() + DURAK_INFO_TTL });
  return d;
}

async function _rednexieHatAraclari(hk) {
  const cacheKey = `rednexie-filo:${hk}`;
  const cached = cacheGet(cacheKey);
  if (cached) return cached;

  const yonler = await iett.hatIkiYonDuraklar(hk);
  if (!yonler.length) return [];
  const routeStops = { yonler: {} };
  const directionLabels = {};
  for (const yon of yonler) {
    if (yon.duraklar.length >= 2) {
      const first = _rotaAdiniTemizle(yon.duraklar[0]?.stationName);
      const last = _rotaAdiniTemizle(yon.duraklar[yon.duraklar.length - 1]?.stationName);
      if (first && last) directionLabels[yon.yon_kod] = `${first} - ${last}`;
    }
    routeStops.yonler[yon.yon_kod] = {
      duraklar: yon.duraklar.map(stop => ({
        kod: _durakKodCikar(stop),
        ad: String(stop.stationName || '').trim(),
        ilce: String(stop.stationCity || '').trim(),
        lat: stop.lat,
        lng: stop.lng
      }))
    };
  }
  await iett._duraklaraKodEkle(routeStops, true);

  const stopIds = new Set();
  for (const yon of Object.values(routeStops.yonler)) {
    const stops = yon.duraklar.filter(stop => stop.kod);
    const sampleCount = Math.min(6, stops.length);
    for (let i = 0; i < sampleCount; i++) {
      const index = sampleCount === 1 ? 0 : Math.round(i * (stops.length - 1) / (sampleCount - 1));
      stopIds.add(stops[index].kod);
    }
  }
  if (!stopIds.size) throw new Error('Hat durakları için canlı servis kodu bulunamadı');

  const results = await Promise.allSettled([...stopIds].map(async stopId => {
    const response = await outboundFetch('https://iett.rednexie.workers.dev/bus-arrivals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stopId: Number(stopId) })
    });
    if (!response.ok) throw new Error(`Canlı varış servisi HTTP ${response.status}`);
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  }));
  const validResults = results.filter(result => result.status === 'fulfilled');
  if (!validResults.length) throw new Error('Canlı varış kaynağına erişilemedi');

  const vehicles = new Map();
  const capturedAt = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  for (const result of validResults) {
    for (const row of result.value) {
      if (String(row.hatkodu || '').trim().toUpperCase() !== hk) continue;
      const kapi = String(row.kapino || '').trim();
      if (!kapi) continue;
      const gKodu = String(row.guzergah || '').trim().toUpperCase();
      const location = _rednexieKonumuAl(row.son_konum);
      const routeDirection = gKodu.includes('_G_') ? 'G_D0' : gKodu.includes('_D_') ? 'D_D0' : '';
      const vehicle = {
        kapi,
        hat: hk,
        lat: location?.lat ?? null,
        lng: location?.lng ?? null,
        hiz: Number(row.son_hiz) || 0,
        yon: _rotaAdiniTemizle(row.hatadi) || directionLabels[routeDirection] ||
          (routeDirection === 'G_D0' ? 'Gidiş →' : routeDirection === 'D_D0' ? 'Dönüş ←' : ''),
        gKodu,
        saat: capturedAt
      };
      const previous = vehicles.get(kapi);
      if (!previous || Number(row.dakika) < previous.dakika) {
        vehicles.set(kapi, { ...vehicle, dakika: Number(row.dakika) || 0 });
      }
    }
  }
  const data = [...vehicles.values()].map(({ dakika, ...vehicle }) => vehicle);
  cacheSet(cacheKey, data, 20 * 1000);
  return data;
}

function _durakKodCikar(st) {
  if (!st || typeof st !== 'object') return '';
  const oncelikli = ['dcode', 'dCode', 'DCODE', 'd_kod', 'dKod', 'stationCode', 'StationCode', 'STATIONCODE', 'station_code', 'kod', 'Kod', 'KOD', 'code', 'Code', 'CODE', 'SDURAKKODU', 'sDurakKodu', 'durakKodu', 'DurakKodu', 'stopCode', 'StopCode', 'stop_code', 'durak_kodu'];
  for (const f of oncelikli) {
    if (st[f] != null && String(st[f]).trim()) return String(st[f]).trim();
  }
  return '';
}

function _koordAl(st) {
  if (!st || typeof st !== 'object') return null;
  const koordRaw = st.KOORDINAT || st.koordinat || st.Koordinat;
  if (koordRaw) {
    const s = String(koordRaw).trim();
    const wkt = s.match(/POINT\s*\(\s*([-\d.]+)\s+([-\d.]+)\s*\)/i);
    if (wkt) {
      const lng = parseFloat(wkt[1]);
      const lat = parseFloat(wkt[2]);
      if (isFinite(lat) && isFinite(lng)) return [lat, lng];
    }
    const parcalar = s.split(/[,\s;]+/).map(p => parseFloat(p)).filter(isFinite);
    if (parcalar.length >= 2) {
      let a = parcalar[0], b = parcalar[1];
      const aEnlemmi = a >= 36 && a <= 42;
      const bEnlemmi = b >= 36 && b <= 42;
      if (aEnlemmi && !bEnlemmi) return [a, b];
      if (bEnlemmi && !aEnlemmi) return [b, a];
      return [a, b];
    }
  }
  const latKeys = ['ENLEM', 'enlem', 'lat', 'LAT', 'YENLEM', 'YKOORDINAT', 'ykoordinat'];
  const lngKeys = ['BOYLAM', 'boylam', 'lng', 'LNG', 'XENLEM', 'XKOORDINAT', 'xkoordinat'];
  let lat = 0, lng = 0;
  for (const k of latKeys) {
    if (st[k] != null && isFinite(parseFloat(st[k]))) { lat = parseFloat(st[k]); break; }
  }
  for (const k of lngKeys) {
    if (st[k] != null && isFinite(parseFloat(st[k]))) { lng = parseFloat(st[k]); break; }
  }
  if (!lat || !lng) return null;
  return [lat, lng];
}

async function _tumDuraklariYukle(skipIbb = false) { return await iett._tumDuraklariYukle(skipIbb); }
function _duyuruHatiIceriyorMu(duyuru, hk) { return iett._duyuruHatiIceriyorMu(duyuru, hk); }
async function _tumDuyurulariCek() { return await iett._tumDuyurulariCek(); }
async function _duraklaraKodEkle(out, skipIbb = false) { return await iett._duraklaraKodEkle(out, skipIbb); }
async function _duraklariGYYdenCek(hk) { return await iett._duraklariGYYdenCek(hk); }
function _operatorTip(kapi) { return iett._operatorTip(kapi); }
function _saatDk(hhmm) { return iett._saatDk(hhmm); }
async function _tumHatlar(skipIbb = false) { return await iett._tumHatlar(skipIbb); }

const rateLimits = new Map();
const aiRateLimits = new Map();

app.use('/api/*', async (c, next) => {
  const ip = _getClientIp(c);
  const now = Date.now();
  const windowMs = 60_000;
  const max = 120;
  const yol = new URL(c.req.url).pathname;
  const istemci = String(ip).replace(/^(\d+\.\d+\.\d+)\.\d+$/, '$1.x');
  let record = rateLimits.get(ip) || { count: 0, reset: now + windowMs };
  if (now > record.reset) record = { count: 0, reset: now + windowMs };
  record.count++;
  rateLimits.set(ip, record);
  console.info(`[api] client=${istemci} ${c.req.method} ${yol} count=${record.count}`);
  if (record.count > max) {
    console.warn(`[api] limit-block client=${istemci} path=${yol} limit=${max}/dk`);
    return c.json({ error: 'Çok fazla istek, biraz bekleyin.' }, 429);
  }
  await next();
});

app.use('/api/ai*', async (c, next) => {
  const ip = _getClientIp(c);
  const now = Date.now();
  const windowMs = 60_000;
  const max = 10;
  let record = aiRateLimits.get(ip) || { count: 0, reset: now + windowMs };
  if (now > record.reset) record = { count: 0, reset: now + windowMs };
  record.count++;
  aiRateLimits.set(ip, record);
  if (record.count > max) return c.json({ error: 'AI sorguları için dakikada 10 istek limiti. Lütfen biraz bekleyin.' }, 429);
  await next();
});

app.onError((err, c) => {
  console.error(`[API HATA] ${c.req.method} ${c.req.url}:`, err.message);
  return c.json({ error: err.message }, 500);
});

app.get('/api/ping', (c) => c.json({ ok: true, ts: Date.now() }));

app.get('/api/popup', async (c) => {
  try {
    const r = await outboundFetch('https://iett.istanbul/Home/GetPopupByUrl', {
      headers: { 'User-Agent': 'Mozilla/5.0', 'Referer': 'https://iett.istanbul/' }
    });
    return c.json(await r.json());
  } catch (error) {
    return c.json({ error: 'Popup verisi alınamadı' }, 500);
  }
});

app.post('/api/rednexie-arrivals', async (c) => {
  try {
    return c.json(await _rednexieVarislarGetir(await c.req.json()));
  } catch (error) {
    const invalid = error instanceof TypeError;
    console.error('[VARIŞ] Rednexie verisi alınamadı:', error.message);
    return c.json(
      { error: invalid ? 'Durak numarası geçersiz.' : 'Rednexie bağlantı hatası.' },
      invalid ? 400 : 503
    );
  }
});

app.get('/api/hat/:kod', async (c) => {
  const kod = c.req.param('kod');
  const hk = String(kod).toUpperCase();
  const key = `hat:${hk}`;
  const cached = cacheGet(key);
  if (cached) return c.json(cached);
  const isWorker = _isCloudflareWorker(c);
  let d = null;
  if (!isWorker) {
    d = await iett.getJson(iett.BASE_HAT_DURAK, 'GetHat_json', { HatKodu: kod });
  }
  if (!d && isWorker) {
    const catalog = await _tumHatlar(true);
    const route = catalog.find(item => String(item.SHATKODU).toUpperCase() === hk);
    if (route) d = [route];
  }
  if (!d) {
    const routes = await iett.deparListesi(hk);
    const route = Array.isArray(routes) ? routes.find(r => r && typeof r === 'object') : null;
    if (route) {
      d = [{
        SHATKODU: hk,
        SHATADI: String(route.HAT_HAT_ADI || route.GUZERGAH_GUZERGAH_ADI || route.GUZERGAH_ADI || hk).trim(),
        TARIFE: '',
        HAT_UZUNLUGU: null,
        SEFER_SURESI: null
      }];
    }
  }
  if (d) {
    const labels = await _hatYonEtiketleri(hk);
    const routeName = labels.G_D0 || labels.D_D0;
    const rows = Array.isArray(d) ? d : [d];
    const normalized = rows.map(row => ({
      ...row,
      SHATKODU: String(row.SHATKODU || hk),
      SHATADI: routeName || _rotaAdiniTemizle(row.SHATADI) || hk
    }));
    d = Array.isArray(d) ? normalized : normalized[0];
    cacheSet(key, d, 5 * 60 * 1000);
  }
  return c.json(d);
});

app.get('/api/hat/:kod/duraklar', async (c) => {
  const kod = c.req.param('kod');
  const hk = String(kod).toUpperCase();
  const key = `duraklar:${hk}`;
  const cached = cacheGet(key);
  if (cached) return c.json(cached);
  const out = { hat: hk, yonler: {} };
  const gyyYonler = _isCloudflareWorker(c) ? null : await _duraklariGYYdenCek(hk);
  if (gyyYonler && Object.keys(gyyYonler).length) {
    Object.assign(out.yonler, gyyYonler);
    cacheSet(key, out, 30 * 60 * 1000);
    return c.json(out);
  }
  await Promise.all([['G_D0', 'GİDİŞ'], ['D_D0', 'DÖNÜŞ']].map(async ([yk, ya]) => {
    try {
      const kod = `${hk}_${yk}`;
      const d = await iett.istGet('GetRoutePinV2', { q: kod }, hk);
      if (!Array.isArray(d) || !d.length) return;
      const k = d[0];
      if (!k || typeof k !== 'object') return;
      const p = k.stationPlaces || [];
      if (!p.length) return;
      out.yonler[yk] = {
        ad: ya,
        kod,
        duraklar: p.map(st => ({
          ad: String(st.stationName || '').trim(),
          kod: _durakKodCikar(st),
          ilce: String(st.stationCity || '').trim(),
          lat: st.lat ?? null,
          lng: st.lng ?? null,
          sira: st.stationOrder ?? st.order ?? null
        }))
      };
    } catch (e) {}
  }));
  if (!Object.keys(out.yonler).length) {
    try {
      const depList = (await iett.deparListesi(hk)) || [];
      const dep = depList.filter(d => d && typeof d === 'object');
      const g = dep.find(d => String(d.GUZERGAH_GUZERGAH_KODU || '').toUpperCase().includes('_G_'));
      const dn = dep.find(d => String(d.GUZERGAH_GUZERGAH_KODU || '').toUpperCase().includes('_D_'));
      for (const [obj, ya, yk] of [[g, 'GİDİŞ', 'G'], [dn, 'DÖNÜŞ', 'D']]) {
        if (!obj) continue;
        const kod = String(obj.GUZERGAH_GUZERGAH_KODU || '').trim();
        if (!kod) continue;
        const places = await iett.deparDuraklari(kod);
        if (!places || !places.length) continue;
        out.yonler[yk] = {
          ad: ya,
          kod,
          duraklar: places.map(st => ({
            ad: String(st.stationName || '').trim(),
            kod: _durakKodCikar(st),
            ilce: String(st.stationCity || '').trim(),
            lat: st.lat ?? null,
            lng: st.lng ?? null,
            sira: null
          }))
        };
      }
    } catch (e) {}
  }
  await _duraklaraKodEkle(out, _isCloudflareWorker(c));
  cacheSet(key, out, 30 * 60 * 1000);
  return c.json(out);
});

app.get('/api/hat/:kod/seferler', async (c) => {
  const kod = c.req.param('kod');
  const hk = String(kod).toUpperCase();
  const key = `seferler:${hk}`;
  const cached = cacheGet(key);
  if (cached) return c.json(cached);
  const out = { hat: hk, yonler: [], debug: [] };
  try {
    const { yonler, bulundu } = await iett.seferleriCokKaynakliTopla(hk);
    if (!bulundu) out.debug.push('Hiçbir kaynaktan sefer saati bulunamadı');
    else out.yonler = yonler;
  } catch (e) {
    out.debug.push(`hata: ${e.message}`);
  }
  cacheSet(key, out, 30 * 60 * 1000);
  return c.json(out);
});

app.get('/api/hat/:kod/deparlar', async (c) => {
  const kod = c.req.param('kod');
  const hk = String(kod).toUpperCase();
  const key = `deparlar:${hk}`;
  const cached = cacheGet(key);
  if (cached) return c.json(cached);
  let dep = [];
  try { dep = (await iett.deparListesi(hk)) || []; } catch (e) {}
  const rows = (Array.isArray(dep) ? dep : []).filter(d => d && typeof d === 'object');
  const routeLabels = await _hatYonEtiketleri(hk);
  const out = rows.map(d => {
    const kod = String(d.GUZERGAH_GUZERGAH_KODU || '').trim();
    const routeDirection = kod.includes('_G_') ? 'G_D0' : kod.includes('_D_') ? 'D_D0' : '';
    return {
      kod,
      depar_no: String(d.GUZERGAH_DEPAR_NO || '').trim(),
      isaret: iett.isaretTemizle(d.GUZERGAH_GUZERGAH_ISARETI),
      yon: iett.kodYonBul(kod),
      ad: routeLabels[routeDirection] ||
        _rotaAdiniTemizle(d.GUZERGAH_GUZERGAH_ADI || d.GUZERGAH_ADI)
    };
  });
  if (!out.length) {
    for (const [direction, name] of [['G_D0', 'Gidiş'], ['D_D0', 'Dönüş']]) {
      if (!routeLabels[direction]) continue;
      out.push({
        kod: `${hk}_${direction}`,
        depar_no: '',
        isaret: '',
        yon: name,
        ad: routeLabels[direction]
      });
    }
  }
  cacheSet(key, out, 30 * 60 * 1000);
  return c.json(out);
});

app.get('/api/hat/:kod/duyurular', async (c) => {
  const kod = c.req.param('kod');
  const hk = String(kod).trim().toUpperCase();
  const key = `hat-duyuru:${hk}`;
  if (c.req.query('nocache') === '1') _cache.delete(key);
  const cached = cacheGet(key);
  if (cached) return c.json(cached);
  let soapFiltreli = [];
  if (_isCloudflareWorker(c)) {
    soapFiltreli = (await _iettDuyurulariGetir())
      .filter(x => x && _duyuruHatiIceriyorMu(x, hk));
  } else {
    try {
      const soapDuyurular = await _tumDuyurulariCek();
      soapFiltreli = soapDuyurular
        .filter(x => x && _duyuruHatiIceriyorMu(x, hk))
        .map(x => ({
          HAT: String(x.HATKODU || x.HAT || '').trim(),
          HATKODU: String(x.HATKODU || '').trim(),
          HAT_ADI: String(x.HAT || '').trim(),
          TIP: String(x.TIP || '').trim(),
          GUNCELLEME_SAATI: String(x.GUNCELLEME_SAATI || '').trim(),
          MESAJ: String(x.MESAJ || '').trim()
        }))
        .filter(x => x.MESAJ);
    } catch (e) {}
  }
  let htmlDuyurular = [];
  try { htmlDuyurular = await iett.hatDuyurulariHtml(hk); } catch (e) {}
  const tumDuyurular = [...soapFiltreli];
  const mevcutMesajlar = new Set(soapFiltreli.map(d => `${d.HATKODU || ''}|${d.MESAJ.toLowerCase().slice(0, 60)}`));
  for (const d of htmlDuyurular) {
    const anahtar = `${d.HATKODU || ''}|${d.MESAJ.toLowerCase().slice(0, 60)}`;
    if (mevcutMesajlar.has(anahtar)) continue;
    mevcutMesajlar.add(anahtar);
    tumDuyurular.push({
      HAT: hk,
      HATKODU: hk,
      HAT_ADI: '',
      TIP: d.TIP || 'Günlük',
      GUNCELLEME_SAATI: d.GUNCELLEME_SAATI || new Date().toLocaleTimeString('tr-TR'),
      MESAJ: d.MESAJ
    });
  }
  tumDuyurular.sort((a, b) => String(b.GUNCELLEME_SAATI).localeCompare(String(a.GUNCELLEME_SAATI)));
  const yanit = {
    hat: hk,
    toplam: tumDuyurular.length,
    duyurular: tumDuyurular,
    kaynaklar: { soap: _isCloudflareWorker(c) ? 0 : soapFiltreli.length, iett: _isCloudflareWorker(c) ? soapFiltreli.length : 0, html: htmlDuyurular.length }
  };
  cacheSet(key, yanit, 5 * 60 * 1000);
  return c.json(yanit);
});

app.get('/api/hat/:kod/planlanan-seferler', async (c) => {
  const kod = c.req.param('kod');
  const hk = String(kod).trim().toUpperCase();
  const key = `planlanan:${hk}`;
  const cached = cacheGet(key);
  if (cached) return c.json(cached);
  let ham = null;
  if (!_isCloudflareWorker(c)) {
    try { ham = await iett.getJson(iett.BASE_PLANLANAN_SEFER, 'GetPlanlananSeferSaati_json', { HatKodu: hk }, { quiet: true }); } catch (e) {}
  }
  const rows = Array.isArray(ham) ? ham : (ham ? [ham] : []);
  const gruplar = {};
  for (const r of rows) {
    const yon = String(r.SYON || '').trim().toUpperCase();
    const gun = String(r.SGUNTIPI || '').trim().toUpperCase();
    const saat = String(r.DT || '').trim();
    if (!saat) continue;
    const kk = `${yon}|${gun}`;
    if (!gruplar[kk]) gruplar[kk] = { yon, gun, saatler: [] };
    gruplar[kk].saatler.push(saat);
  }
  if (!rows.length) {
    try {
      const schedules = await iett.seferSaatleriAl(hk);
      const dayNames = { workday: 'HAFTAİÇİ', saturday: 'CUMARTESİ', sunday: 'PAZAR' };
      for (const schedule of schedules || []) {
        for (const [day, gun] of Object.entries(dayNames)) {
          const saatler = Array.isArray(schedule[day]) ? schedule[day] : [];
          if (!saatler.length) continue;
          gruplar[`${schedule.direction || ''}|${gun}`] = {
            yon: schedule.direction || '',
            gun,
            saatler: [...saatler]
          };
        }
      }
    } catch (e) {}
  }
  for (const g of Object.values(gruplar)) g.saatler.sort((a, b) => a.localeCompare(b));
  const yanit = {
    hat: hk,
    toplam: Object.values(gruplar).reduce((total, group) => total + group.saatler.length, 0),
    gruplar: Object.values(gruplar)
  };
  cacheSet(key, yanit, 30 * 60 * 1000);
  return c.json(yanit);
});

app.get('/api/hat/:kod/sefer-operator', async (c) => {
  const kod = c.req.param('kod');
  const hk = String(kod).toUpperCase();
  const gunSayisi = Math.min(14, Math.max(1, parseInt(c.req.query('gun') || '7', 10)));
  const toleransDk = Math.min(10, Math.max(0, parseInt(c.req.query('tol') || '3', 10)));
  const cacheKey = `opr:${hk}:${gunSayisi}:${toleransDk}`;
  const cached = cacheGet(cacheKey);
  if (cached) return c.json(cached);
  const tarihler = [];
  const bugun = new Date();
  for (let i = 1; i <= gunSayisi; i++) {
    const d = new Date(bugun);
    d.setDate(d.getDate() - i);
    const p = n => String(n).padStart(2, '0');
    tarihler.push(`${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`);
  }
  // Önce relay'den dene (Cloudflare Workers'ta IBB360 direkt erişilemiyor olabilir, 522)
  let arsivVerileri = [];
  const env = c.env || {};
  const relayVeri = await relayJson(env, { tip: 'arsiv', tarih: tarihler[0], limit: '14' });
  if (relayVeri && Array.isArray(relayVeri.rows)) {
    arsivVerileri = [{ value: relayVeri.rows }];
  } else {
    // Relay yoksa doğrudan IBB360'ye dene (yerel geliştirme / non-Cloudflare ortamı için)
    const arsivSonuc = await Promise.allSettled(
      tarihler.map(t => iett.getJson(iett.BASE_IBB360, 'GetIettArsivGorev_json', { Tarih: t }))
    );
    arsivVerileri = arsivSonuc.filter(result => result.status === 'fulfilled' && result.value != null);
  }
  if (!arsivVerileri.length) {
    // 503 yerine boş veri ile 200 dön, frontend'in çökmesini engelle
    return c.json({ hat: hk, gunSayisi, toleransDk, toplamArsivKayit: 0, eslesmeler: {}, detay: {}, uyarı: 'Geçmiş sefer verisi şu anda kaynaklardan alınamıyor.' });
  }
  const arsivKayitlari = [];
  for (const r of arsivVerileri) {
    const rows = Array.isArray(r.value) ? r.value : [r.value];
    for (const row of rows) {
      if (!row || String(row.SHATKODU || '').trim().toUpperCase() !== hk) continue;
      const saatM = String(row.DTBASLAMAZAMANI || '').match(/(\d{2}):(\d{2})/);
      if (!saatM) continue;
      const kapi = String(row.SKAPINUMARA || '').trim();
      if (!kapi) continue;
      arsivKayitlari.push({ saat: `${saatM[1]}:${saatM[2]}`, kapi });
    }
  }
  const kayitTip = arsivKayitlari.map(a => ({ saatDk: _saatDk(a.saat), tip: _operatorTip(a.kapi) }));
  const parsed = await iett.seferSaatleriAl(hk);
  const eslesmeler = {};
  const detay = {};
  if (parsed) {
    for (const blok of parsed) {
      for (const day of ['workday', 'saturday', 'sunday']) {
        for (const raw of blok[day] || []) {
          const m = String(raw).replace(/^\*/, '').match(/^(\d{1,2}):(\d{2})/);
          if (!m) continue;
          const hhmm = `${m[1]}:${m[2]}`;
          if (eslesmeler[hhmm]) continue;
          const hedefDk = _saatDk(hhmm);
          const yakin = kayitTip.filter(k => Math.abs(k.saatDk - hedefDk) <= toleransDk);
          if (!yakin.length) {
            detay[hhmm] = { garaj: 0, oho: 0, bilinmiyor: 0, gozlem: 0 };
            continue;
          }
          const sayac = { garaj: 0, oho: 0, bilinmiyor: 0 };
          for (const k of yakin) sayac[k.tip]++;
          detay[hhmm] = { ...sayac, gozlem: yakin.length };
          const sorted = Object.entries(sayac).sort((a, b) => b[1] - a[1]);
          const [ilkTip, ilkAdet] = sorted[0];
          const ikinciAdet = sorted[1]?.[1] || 0;
          if (ilkAdet === 0) continue;
          if (ilkAdet >= 2 * Math.max(1, ikinciAdet)) eslesmeler[hhmm] = ilkTip;
          else eslesmeler[hhmm] = 'karisik';
        }
      }
    }
  }
  const yanit = { hat: hk, gunSayisi, toleransDk, toplamArsivKayit: arsivKayitlari.length, eslesmeler, detay };
  cacheSet(cacheKey, yanit, 15 * 60 * 1000);
  return c.json(yanit);
});

// Snapshot'ta iki katman bozulmuş Türkçe harfler (ÃŒ, Åž gibi) için açık eşleme.
const _MOJI_ESLEME = [
  ['Ã…Âž', 'Ş'], ['ÃƒÂ…Ã¢Â€Âž', 'Ş'], ['Åž', 'Ş'], ['Å\u009e', 'Ş'],
  ['ÃŒ', 'Ü'], ['Ãœ', 'Ü'],
  ['Äž', 'Ğ'], ['ÄŸ', 'ğ'], ['Ä°', 'İ'], ['Ä±', 'ı'],
  ['Ã¼', 'ü'], ['Ã§', 'ç'], ['Ã‡', 'Ç'],
  ['Ã¶', 'ö'], ['Ã–', 'Ö'], ['ÅŸ', 'ş']
];

function _hatMetniDuzelt(deger) {
  let s = String(deger == null ? '' : deger);
  for (const [bozuk, dogru] of _MOJI_ESLEME) {
    if (s.includes(bozuk)) s = s.split(bozuk).join(dogru);
  }
  return s.replace(/[\u0080-\u009f\ufffd]/g, '').trim();
}

app.get('/api/hat-ara/:q', async (c) => {
  const q = String(c.req.param('q') || '').trim().toLocaleUpperCase('tr-TR');
  if (q.length < 1) return c.json({ sonuclar: [] });
  let tum = [];
  try { tum = await _tumHatlar(true); } catch {}
  if (!Array.isArray(tum) || !tum.length) {
    try { tum = await _tumHatlar(false); } catch {}
  }
  const skorlu = [];
  for (const h of tum) {
    const hamKod = _hatMetniDuzelt(h.SHATKODU);
    const hamAd = _hatMetniDuzelt(h.SHATADI);
    const kod = hamKod.toLocaleUpperCase('tr-TR').trim();
    const ad = hamAd.toLocaleUpperCase('tr-TR').trim();
    if (!kod && !ad) continue;
    let skor = 0;
    if (kod === q) skor = 1000;
    else if (kod.startsWith(q)) skor = 500;
    else if (ad.startsWith(q)) skor = 400;
    else if (kod.includes(q)) skor = 200;
    else if (ad.includes(q)) skor = 100;
    else continue;
    skorlu.push({ skor, kod: _hatMetniDuzelt(h.SHATKODU), ad: _hatMetniDuzelt(h.SHATADI), tarife: String(h.TARIFE || '').trim() });
  }
  skorlu.sort((a, b) => b.skor - a.skor || a.kod.localeCompare(b.kod, 'tr'));
  let sonuclar = skorlu.slice(0, 10).map(x => ({ kod: x.kod, ad: x.ad, tarife: x.tarife }));
  if (!sonuclar.length) {
    const routes = await iett.deparListesi(q);
    const name = Array.isArray(routes)
      ? routes.map(r => String(r && (r.HAT_HAT_ADI || r.GUZERGAH_GUZERGAH_ADI || r.GUZERGAH_ADI) || '').trim()).find(Boolean)
      : '';
    const routeCode = Array.isArray(routes)
      ? String(routes.map(r => String(r && r.GUZERGAH_GUZERGAH_KODU || '')).find(Boolean) || '').split('_')[0]
      : '';
    if (routeCode && routeCode.toLocaleUpperCase('tr-TR') === q) {
      sonuclar = [{ kod: routeCode, ad: name || routeCode, tarife: '' }];
    }
    if (!sonuclar.length && /^[A-ZÇĞİÖŞÜ]{1,5}\d{1,4}[A-ZÇĞİÖŞÜ]{0,2}$/.test(q)) {
      const labels = await _hatYonEtiketleri(q);
      const routeName = labels.G_D0 || labels.D_D0;
      if (routeName) sonuclar = [{ kod: q, ad: routeName, tarife: '' }];
    }
  }
  return c.json({ sonuclar });
});

app.get('/api/durak-ara/:q', async (c) => {
  const q = String(c.req.param('q') || '').trim();
  if (q.length < 1) return c.json({ sonuclar: [] });
  try { await aiBilgi.hazirla(iett, { skipIbb: _isCloudflareWorker(c) }); } catch (e) {}
  const sonuclar = aiBilgi.durakAra(q, 30);
  return c.json({ sonuclar: sonuclar.map(d => ({ kod: d.kod, ad: d.ad, ilce: d.ilce, yon: d.yon })) });
});

app.get('/api/durak/yakin', async (c) => {
  const lat = parseFloat(c.req.query('lat'));
  const lng = parseFloat(c.req.query('lng'));
  if (!isFinite(lat) || !isFinite(lng)) return c.json({ error: 'lat ve lng gerekli' }, 400);
  const liste = await _tumDuraklariYukle(_isCloudflareWorker(c));
  if (!liste.length) return c.json({ duraklar: [], sebep: 'durak listesi boş' });
  const sonuclar = [];
  const cosLat = Math.cos(lat * Math.PI / 180);
  for (const st of liste) {
    const koord = _koordAl(st);
    if (!koord) continue;
    const [stLat, stLng] = koord;
    const dLat = stLat - lat;
    const dLng = (stLng - lng) * cosLat;
    const distKm = Math.sqrt(dLat * dLat + dLng * dLng) * 111;
    if (distKm <= 0.6) {
      const kod = String(st.SDURAKKODU || st.sDurakKodu || st.DURAKKODU || '').trim();
      const ad = String(st.SDURAKADI || st.sDurakAdi || '').trim();
      if (kod) {
        sonuclar.push({
          kod,
          ad,
          ilce: String(st.ILCEADI || '').trim(),
          yon: String(st.SYON || '').trim(),
          mesafe_m: Math.round(distKm * 1000),
          lat: stLat,
          lng: stLng
        });
      }
    }
  }
  sonuclar.sort((a, b) => a.mesafe_m - b.mesafe_m);
  return c.json({ duraklar: sonuclar });
});

app.get('/api/durak/:kod', async (c) => {
  const d = await _durakBilgiGetir(c.req.param('kod'), _isCloudflareWorker(c));
  return c.json(d);
});

app.get('/api/durak/:kod/hatlar', async (c) => {
  const d = await iett.stationLines(c.req.param('kod'));
  return c.json(d);
});

app.get('/api/durak/:kod/varislar', async (c) => {
  const dk = String(c.req.param('kod') || '').trim();
  const stopId = Number(dk);
  if (!/^\d+$/.test(dk) || !Number.isSafeInteger(stopId) || stopId < 1) {
    return c.json({ error: 'Durak numarası geçersiz.' }, 400);
  }
  const key = `varis:${dk}`;
  const cached = cacheGet(key);
  if (cached) return c.json(cached);
  const stops = await _tumDuraklariYukle(true);
  const stop = stops.find(row => String(row.SDURAKKODU || '') === dk);
  const coordinates = _koordAl(stop);
  try {
    const varislar = await _rednexieVarislarGetir({ stopId });
    const yanit = {
      durak: dk,
      ad: String(stop?.SDURAKADI || ''),
      durakLat: coordinates?.[0] ?? null,
      durakLng: coordinates?.[1] ?? null,
      varislar
    };
    cacheSet(key, yanit, 15 * 1000);
    return c.json(yanit);
  } catch (error) {
    console.error(`[VARIŞ] Durak ${dk} için Rednexie isteği başarısız:`, error.message);
    return c.json({ error: 'Rednexie varış verisi şu anda alınamıyor.' }, 503);
  }
});

app.get('/api/durak/:kod/yaklasan-konum', async (c) => {
  const kod = c.req.param('kod');
  const dk = String(kod).trim();
  const key = `yaklasan-konum:${dk}`;
  const cached = cacheGet(key);
  if (cached) return c.json(cached);
  let durakLat = null, durakLng = null, durakAd = '';
  const info = await _durakBilgiGetir(dk);
  const i = Array.isArray(info) ? info[0] : info;
  if (i) {
    durakAd = String(i.SDURAKADI || '').trim();
    const koord = _koordAl(i);
    if (koord) { durakLat = koord[0]; durakLng = koord[1]; }
  }
  const varislar = await iett.stationArrivalsV2(dk, true);
  const hatSet = [...new Set(varislar.map(v => v.hat).filter(Boolean))];
  const hatKonumlari = {};
  await Promise.all(hatSet.map(async h => {
    try {
      const araclar = await iett.hatAktifAraclarKonumlu(h);
      if (araclar && araclar.length) hatKonumlari[h] = araclar;
    } catch (e) {}
  }));
  const yaklasan = varislar.map(v => {
    const hatAraclar = hatKonumlari[v.hat] || [];
    let eslesen = null;
    if (v.kapi) eslesen = hatAraclar.find(a => a.kapi === v.kapi);
    if (!eslesen && hatAraclar.length) eslesen = hatAraclar[0];
    return {
      ...v,
      lat: eslesen?.lat ?? null,
      lng: eslesen?.lng ?? null,
      hiz: eslesen?.hiz ?? 0,
      kapi: eslesen?.kapi || v.kapi || null
    };
  });
  const yanit = { durak: dk, durakAd, durakLat, durakLng, yaklasan, hatKonumlari };
  cacheSet(key, yanit, 20 * 1000);
  return c.json(yanit);
});

app.get('/api/durak/:kod/duyurular', async (c) => {
  const kod = c.req.param('kod');
  const dk = String(kod);
  const key = `durak-duyuru:${dk}`;
  const cached = cacheGet(key);
  if (cached) return c.json(cached);
  let hatlar = [];
  try {
    const h = await iett.stationLines(dk);
    hatlar = (Array.isArray(h) ? h : []).map(x => String(x.hat || '').trim().toUpperCase()).filter(Boolean);
  } catch (e) {}
  let soapFiltreli = [];
  if (_isCloudflareWorker(c)) {
    soapFiltreli = (await _iettDuyurulariGetir())
      .filter(x => x && hatlar.some(hk => _duyuruHatiIceriyorMu(x, hk)));
  } else {
    try {
      const soapDuyurular = await _tumDuyurulariCek();
      soapFiltreli = soapDuyurular
      .filter(x => x && hatlar.some(hk => _duyuruHatiIceriyorMu(x, hk)))
      .map(x => ({
        HAT: String(x.HATKODU || x.HAT || '').trim(),
        HATKODU: String(x.HATKODU || '').trim(),
        HAT_ADI: String(x.HAT || '').trim(),
        TIP: String(x.TIP || '').trim(),
        GUNCELLEME_SAATI: String(x.GUNCELLEME_SAATI || '').trim(),
        MESAJ: String(x.MESAJ || '').trim()
      }))
      .filter(x => x.MESAJ);
    } catch (e) {}
  }
  let htmlDuyurular = [];
  try {
    const dd = await iett.durakDuyurulariHtml(dk);
    htmlDuyurular = dd.filter(d => hatlar.includes(d.HATKODU)).map(d => ({
      HAT: d.HATKODU,
      HATKODU: d.HATKODU,
      HAT_ADI: '',
      TIP: 'Günlük',
      GUNCELLEME_SAATI: '',
      MESAJ: d.MESAJ
    }));
  } catch (e) {}
  const tumDuyurular = [...soapFiltreli];
  const mevcut = new Set(soapFiltreli.map(d => `${d.HATKODU || ''}|${d.MESAJ.toLowerCase().slice(0, 60)}`));
  for (const d of htmlDuyurular) {
    const anahtar = `${d.HATKODU || ''}|${d.MESAJ.toLowerCase().slice(0, 60)}`;
    if (mevcut.has(anahtar)) continue;
    mevcut.add(anahtar);
    tumDuyurular.push(d);
  }
  tumDuyurular.sort((a, b) => String(b.GUNCELLEME_SAATI).localeCompare(String(a.GUNCELLEME_SAATI)));
  const yanit = {
    durak: dk,
    hatlar: hatlar.sort(),
    toplam: tumDuyurular.length,
    duyurular: tumDuyurular,
    kaynaklar: { soap: _isCloudflareWorker(c) ? 0 : soapFiltreli.length, iett: _isCloudflareWorker(c) ? soapFiltreli.length : 0, html: htmlDuyurular.length }
  };
  cacheSet(key, yanit, 5 * 60 * 1000);
  return c.json(yanit);
});

app.get('/api/duyurular', async (c) => {
  const key = 'duyurular';
  if (c.req.query('nocache') === '1') _cache.delete(key);
  const cached = cacheGet(key);
  if (cached) return c.json(cached);
  const d = _isCloudflareWorker(c) ? await _iettDuyurulariGetir() : await _tumDuyurulariCek();
  cacheSet(key, d, 5 * 60 * 1000);
  return c.json(d);
});

app.get('/api/duyuru/:id', async (c) => {
  const id = String(c.req.param('id') || '');
  if (!/^\d+$/.test(id)) return c.json({ error: 'Duyuru numarası geçersiz.' }, 400);
  try {
    return c.json(await _iettDuyuruDetayiGetir(id));
  } catch (error) {
    console.error(`[DUYURU] ${id} ayrıntısı alınamadı:`, error.message);
    return c.json({ error: 'Duyuru ayrıntısı şu anda alınamıyor.' }, 503);
  }
});

app.get('/api/filo/hat/:kod', async (c) => {
  const hk = c.req.param('kod').trim().toUpperCase();
  if (_isCloudflareWorker(c)) {
    try {
      return c.json(await _rednexieHatAraclari(hk));
    } catch (err) {
      console.error(`[FILO] Hat ${hk} için canlı araç kaynağı başarısız:`, err.message);
      return c.json({ error: 'Aktif araç verisi şu anda alınamıyor.' }, 503);
    }
  }
  try {
    const d = await iett.hatAktifAraclarKonumlu(hk);
    return c.json(d || []);
  } catch (err) {
    return c.json({ error: 'Araç listesi alınamadı.' }, 500);
  }
});

app.get('/api/arac/ara/:q', async (c) => {
  const q = String(c.req.param('q') || '').trim();
  if (!q) return c.json({ sonuclar: [] });
  try {
    const r = await fetchIett('https://arac.iett.gov.tr/Home/GetAllVehicleSelectList', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page: 1, pageSize: 5000, search: q })
    });
    if (!r.ok) return c.json({ sonuclar: [] });
    const data = await r.json();
    if (data && data.data) {
      let sonuclar = data.data.map(item => ({
        kod: item.doorNumber || item.DoorNumber || '',
        plaka: item.plate || item.Plate || '',
        durum: item.status || item.Status || 'AKTİF',
        sifreliId: item.value || item.Value || ''
      }));
      const upperQ = q.toLocaleUpperCase('tr-TR').replace(/[^A-Z0-9]/g, '');
      sonuclar = sonuclar.filter(item => {
        const kod = String(item.kod).toLocaleUpperCase('tr-TR').replace(/[^A-Z0-9]/g, '');
        const plaka = String(item.plaka).toLocaleUpperCase('tr-TR').replace(/[^A-Z0-9]/g, '');
        return kod.includes(upperQ) || plaka.includes(upperQ);
      });
      sonuclar.sort((a, b) => {
        const aKod = String(a.kod).toLocaleUpperCase('tr-TR').replace(/[^A-Z0-9]/g, '');
        const bKod = String(b.kod).toLocaleUpperCase('tr-TR').replace(/[^A-Z0-9]/g, '');
        if (aKod === upperQ) return -1;
        if (bKod === upperQ) return 1;
        return 0;
      });
      return c.json({ sonuclar });
    }
    return c.json({ sonuclar: [] });
  } catch (e) {
    return c.json({ error: 'Araç aranamadı.' }, 500);
  }
});

app.get('/api/arac/captcha', async (c) => {
  try {
    if (!iettJar.getCookieString()) await fetchIett('https://arac.iett.gov.tr/').catch(() => {});
    const r = await fetchIett('https://arac.iett.gov.tr/Home/Captcha', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });
    if (!r.ok) return c.json({ error: 'İETT bot koruması.' }, r.status);
    const data = await r.json();
    if (data && data.captchaImage) return c.json(data);
    return c.json({ error: 'Captcha verisi tanınamadı.' }, 500);
  } catch (e) {
    return c.json({ error: 'İETT sunucusuna ulaşılamadı.' }, 500);
  }
});

app.post('/api/arac/coz', async (c) => {
  const body = await c.req.json();
  const { captchaCode, sifreliId } = body;
  try {
    const ctrl = await fetchIett('https://arac.iett.gov.tr/Home/Control', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ DoorNumber: sifreliId, CaptchaText: captchaCode })
    });
    const ctrlData = await ctrl.json();
    if (!ctrlData || !ctrlData.isSuccess) return c.json({ error: ctrlData?.message || 'Güvenlik kodu yanlış.' }, 400);
    const detail = await fetchIett('https://arac.iett.gov.tr/Home/GetDetail', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ DoorNumber: sifreliId })
    });
    const detailData = await detail.json();
    if (detailData && detailData.isSuccess) return c.json(detailData);
    return c.json({ error: 'İETT detay verisini reddetti.' }, 400);
  } catch (e) {
    return c.json({ error: 'İETT sunucusuna bağlanılamadı.' }, 500);
  }
});

app.get('/api/arac-detay/:kapino', async (c) => {
  const kod = c.req.param('kapino');
  const kapino = String(kod).trim().toLocaleUpperCase('tr-TR');
  try {
    let arac = null;
    const d = await iett.hatAktifAraclarKonumlu(kapino);
    if (d && d.length) arac = d[0];
    if (arac) {
      return c.json({
        isSuccess: true,
        isFallback: true,
        dataVehicle: {
          vehicleDoorCode: kapino,
          numberPlate: String(arac.Plaka || '').trim(),
          operatorType: String(arac.Operator || '').trim(),
          hasWifi: false,
          hasUsbCharger: false,
          isAirConditioned: null,
          accessibility: false,
          hasBicycleRack: false,
          fullCapacity: null,
          latitude: parseFloat(arac.Enlem || 0),
          longitude: parseFloat(arac.Boylam || 0),
          lastLocationDate: new Date().toLocaleDateString('tr-TR'),
          lastLocationTime: String(arac.Saat || '')
        },
        dataTask: []
      });
    }
  } catch (e) {}
  return c.json({ isSuccess: false, error: 'Araç konumu bulunamadı.' }, 404);
});

app.get('/api/arsiv/:tarih', async (c) => {
  const t = String(c.req.param('tarih'));
  if (!/^\d{8}$/.test(t)) return c.json({ error: 'Tarih YYYYMMDD formatında olmalı' }, 400);
  
  const hat = String(c.req.query('hat') || '').trim().toUpperCase();
  const arac = String(c.req.query('arac') || '').trim().toUpperCase();
  
  const key = `arsiv:${t}:${hat}:${arac}`;
  const cached = cacheGet(key);
  if (cached) return c.json(cached);
  const edgeCached = await edgeCacheGet(key);
  if (edgeCached) { cacheSet(key, edgeCached, 10 * 60 * 1000); return c.json(edgeCached); }
  const relayli = await relayJson({ tip: 'arsiv', tarih: t, hat, arac });
  if (relayli) { cacheSet(key, relayli, 10 * 60 * 1000); await edgeCacheSet(key, relayli, 600); return c.json(relayli); }
  const d = await iett.getJson(iett.BASE_IBB360, 'GetIettArsivGorev_json', { Tarih: t }, IBB_AGIR_TIMEOUT_MS);
  if (d == null) return c.json({ error: 'Geçmiş sefer verisi şu anda alınamıyor.' }, 503);
  let yanit;

  const rows = Array.isArray(d) ? d : [d];
  let f = rows;

  if (hat) {
    f = f.filter(r => r && String(r.SHATKODU || '').trim().toUpperCase() === hat);
  }

  if (arac) {
    f = f.filter(r => r && String(r.SKAPINUMARA || '').trim().toUpperCase() === arac);
  }

  const durumSayac = {};
  const hatSayac = {};
  for (const r of f) {
    const dur = String(r.SGOREVDURUM || '?').trim();
    durumSayac[dur] = (durumSayac[dur] || 0) + 1;
    const h = String(r.SHATKODU || '').trim();
    if (h) hatSayac[h] = (hatSayac[h] || 0) + 1;
  }

  yanit = {
    tarih: t,
    hat: hat || null,
    arac: arac || null,
    toplam: f.length,
    durumlar: durumSayac,
    hatlar: hatSayac,
    kayitlar: f.slice(0, 300)
  };
  
  cacheSet(key, yanit, 10 * 60 * 1000);
  await edgeCacheSet(key, yanit, 600);
  return c.json(yanit);
});

app.get('/api/populer/:tarih', async (c) => {
  const t = String(c.req.param('tarih'));
  if (!/^\d{8}$/.test(t)) return c.json({ error: 'Tarih YYYYMMDD olmalı' }, 400);
  const limit = Math.min(100, parseInt(c.req.query('limit') || '30', 10));
  const key = `populer:${t}:${limit}`;
  const cached = cacheGet(key);
  if (cached) return c.json(cached);
  const edgeCached = await edgeCacheGet(key);
  if (edgeCached) { cacheSet(key, edgeCached, 15 * 60 * 1000); return c.json(edgeCached); }
  const env = c.env || {};
  const relayli = await relayJson(env, { tip: 'populer', tarih: t, limit });
  if (relayli) { cacheSet(key, relayli, 15 * 60 * 1000); await edgeCacheSet(key, relayli, 900); return c.json(relayli); }
  const d = await iett.getJson(iett.BASE_IBB360, 'GetIettYolculukHat_json', { Tarih: t }, IBB_AGIR_TIMEOUT_MS);
  if (d == null) {
    return c.json({ tarih: t, toplamYolculuk: 0, hatSayisi: 0, hatlar: [], uyarı: 'Yolcu popülerlik verisi şu anda kaynaklardan alınamıyor.' });
  }
  const rows = Array.isArray(d) ? d : [d];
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
  const hatlar = sirali.map(([h, y], i) => ({ sira: i + 1, hat: h, yolculuk: y, pay: toplam > 0 ? ((y / toplam) * 100).toFixed(2) : '0' }));
  const yanit = { tarih: t, toplamYolculuk: toplam, hatSayisi: Object.keys(map).length, hatlar };
  cacheSet(key, yanit, 15 * 60 * 1000);
  await edgeCacheSet(key, yanit, 900);
  return c.json(yanit);
});

app.post('/api/ai', async (c) => {
  const body = await c.req.json();
  const messages = Array.isArray(body?.messages) ? body.messages : [];
  if (!messages.length) return c.json({ error: 'messages gerekli' }, 400);
  try { await aiBilgi.hazirla(iett); } catch (e) {}
  const gecmis = messages.slice(-10).map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content || '').slice(0, 2000) }));
  const mesaj = await ai.aiCevap(gecmis, iett);
  return c.json({ mesaj, kullanilanAraclar: [] });
});

app.get('/api/ai/durum', async (c) => {
  try { await aiBilgi.hazirla(iett); } catch {}
  const durum = await ai.aiDurum();
  return c.json(durum);
});

app.get('/api/resmi-rota', async (c) => {
  const from = c.req.query('from');
  const to = c.req.query('to');
  const time = c.req.query('time');
  const date = c.req.query('date');
  const isArrival = c.req.query('isArrival');
  const optimizefor = c.req.query('optimizefor');
  if (!from || !to) return c.json({ error: 'from ve to parametreleri gerekli (lat,lng formatında)' }, 400);
  try {
    const iettUrl = new URL('https://nasilgiderim.iett.gov.tr/router');
    iettUrl.searchParams.append('from', from);
    iettUrl.searchParams.append('to', to);
    if (time) iettUrl.searchParams.append('time', time);
    if (date) iettUrl.searchParams.append('date', date);
    if (isArrival) iettUrl.searchParams.append('isArrival', isArrival);
    if (optimizefor) iettUrl.searchParams.append('optimizefor', optimizefor);
    const response = await outboundFetch(iettUrl.toString(), {
      headers: {
        'User-Agent': 'Mozilla/5.0',
        'Accept': 'application/json',
        'Origin': 'https://nasilgiderim.iett.gov.tr',
        'Referer': 'https://nasilgiderim.iett.gov.tr/'
      }
    });
    return c.json(await response.json());
  } catch (error) {
    return c.json({ error: 'İETT rota servisine ulaşılamadı.' }, 500);
  }
});

app.use('/*', async (c, next) => {
  if (c.env && c.env.ASSETS) return c.env.ASSETS.fetch(c.req.raw);
  await next();
});

module.exports = app;