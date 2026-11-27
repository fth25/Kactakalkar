'use strict';

const ALLOWED_HOSTS = new Set([
  'api.ibb.gov.tr',
  'data.ibb.gov.tr',
  'iett.istanbul',
  'arac.iett.gov.tr',
  'iett.rednexie.workers.dev',
  'nasilgiderim.iett.gov.tr'
]);

const ALLOWED_PATHS = {
  'api.ibb.gov.tr': new Set([
    '/iett/UlasimAnaVeri/HatDurakGuzergah.asmx',
    '/iett/UlasimDinamikVeri/Duyurular.asmx',
    '/iett/FiloDurum/SeferGerceklesme.asmx',
    '/iett/ibb/ibb.asmx',
    '/iett/AracAnaVeri/AracOzellik.asmx',
    '/iett/ibb/ibb360.asmx',
    '/iett/UlasimAnaVeri/PlanlananSeferSaati.asmx'
  ]),
  'data.ibb.gov.tr': new Set([
    '/dataset/af3c70e8-82d6-44e2-84cf-2e364c242227/resource/4f28ec8d-7c2d-477b-873d-d17ce5b5e3be/download/iett-otobus-duraklar..geojson'
  ]),
  'iett.istanbul': new Set([
    '/Home/GetPopupByUrl',
    '/tr/Announcement',
    '/tr/RouteStation',
    '/tr/RouteStation/GetStationInfo',
    '/tr/RouteStation/GetAllRoute',
    '/tr/RouteStation/GetRoutePinV2',
    '/tr/RouteStationAgent/GetRouteByStation',
    '/tr/RouteStation/GetScheduledDepartureTimes'
  ]),
  'arac.iett.gov.tr': new Set([
    '/',
    '/Home/GetAllVehicleSelectList',
    '/Home/Captcha',
    '/Home/Control',
    '/Home/GetDetail'
  ]),
  'iett.rednexie.workers.dev': new Set(['/bus-arrivals']),
  'nasilgiderim.iett.gov.tr': new Set(['/router'])
};

const HOST_LIMITS_PER_MINUTE = {
  'api.ibb.gov.tr': 1200,
  'data.ibb.gov.tr': 120,
  'iett.istanbul': 600,
  'arac.iett.gov.tr': 120,
  'iett.rednexie.workers.dev': 120,
  'nasilgiderim.iett.gov.tr': 120
};

// Yol bazlı ek limitler: ağır/3. taraf uçların tek başına sömürülmesini engeller.
const PATH_LIMITS_PER_MINUTE = {
  '/iett/ibb/ibb360.asmx': 60,
  '/bus-arrivals': 300,
  '/iett/FiloDurum/SeferGerceklesme.asmx': 240
};

const ALLOWED_HEADERS = new Set([
  'accept',
  'accept-language',
  'content-type',
  'origin',
  'referer',
  'soapaction',
  'user-agent',
  'x-requested-with'
]);
const requestCounts = new Map();
const RATE_WINDOW_MS = 60_000;
const REQUEST_TIMEOUT_MS = 12_000;
const MAX_TIMEOUT_MS = 30_000;
const PROXY_BASE = process.env.PROXY_URL || '';

function validateUrl(input, additionalHosts = []) {
  let url;
  try {
    url = new URL(input);
  } catch {
    throw new Error('Outbound request URL is invalid');
  }

  const host = url.hostname.toLowerCase();
  if (url.protocol !== 'https:' || url.username || url.password || url.port ||
      (!ALLOWED_HOSTS.has(host) && !additionalHosts.includes(host))) {
    throw new Error('Outbound request destination is not allowed');
  }
  const allowedPath = ALLOWED_PATHS[host]?.has(url.pathname) ||
    (host === 'iett.istanbul' && /^\/Announcement\/Detail\/\d+$/.test(url.pathname));
  if (ALLOWED_HOSTS.has(host) && (!allowedPath || url.pathname.includes('%'))) {
    throw new Error('Outbound request path is not allowed');
  }
  return url;
}

function buildHeaders(input, targetHost) {
  const supplied = new Headers(input);
  const headers = new Headers();
  for (const [name, value] of supplied) {
    const normalizedName = name.toLowerCase();
    if (ALLOWED_HEADERS.has(normalizedName) ||
        (normalizedName === 'cookie' && targetHost === 'arac.iett.gov.tr')) {
      headers.set(name, value);
    }
  }
  return headers;
}

function getTransportUrl(targetUrl) {
  if (!PROXY_BASE) return targetUrl;
  let proxyBase;
  try {
    proxyBase = new URL(PROXY_BASE);
  } catch {
    throw new Error('PROXY_URL is invalid');
  }
  if (proxyBase.protocol !== 'https:' || proxyBase.username || proxyBase.password || proxyBase.port) {
    throw new Error('PROXY_URL must be an HTTPS URL without credentials or a custom port');
  }
  proxyBase.searchParams.set('url', targetUrl.href);
  return validateUrl(proxyBase, [proxyBase.hostname.toLowerCase()]);
}

function reserveRequest(host) {
  const now = Date.now();
  let record = requestCounts.get(host);
  if (!record || now >= record.resetAt) {
    record = { count: 0, resetAt: now + RATE_WINDOW_MS };
  }
  record.count++;
  requestCounts.set(host, record);
  for (const [key, value] of requestCounts) {
    if (now >= value.resetAt) requestCounts.delete(key);
  }
  const limit = HOST_LIMITS_PER_MINUTE[host] || 120;
  if (record.count > limit) {
    console.warn(`[egress] blocked rate-limit host=${host} limit=${limit}/min`);
    throw new Error('Outbound request rate limit exceeded');
  }
  return record.count;
}

const pathCounts = new Map();

function reservePathLimit(url) {
  const limit = PATH_LIMITS_PER_MINUTE[url.pathname];
  if (!limit) return;
  const key = url.hostname.toLowerCase() + url.pathname;
  const now = Date.now();
  let record = pathCounts.get(key);
  if (!record || now >= record.resetAt) {
    record = { count: 0, resetAt: now + RATE_WINDOW_MS };
  }
  record.count++;
  pathCounts.set(key, record);
  for (const [k, v] of pathCounts) {
    if (now >= v.resetAt) pathCounts.delete(k);
  }
  if (record.count > limit) {
    console.warn(`[egress] blocked path-rate-limit host=${url.hostname} path=${url.pathname} limit=${limit}/min`);
    throw new Error('Outbound request path rate limit exceeded');
  }
}

async function outboundFetch(input, options = {}) {
  const targetUrl = validateUrl(input);
  const method = String(options.method || 'GET').toUpperCase();
  if (!['GET', 'HEAD', 'POST'].includes(method)) {
    throw new Error('Outbound request method is not allowed');
  }
  const transportUrl = getTransportUrl(targetUrl);
  const count = reserveRequest(targetUrl.hostname.toLowerCase());
  reservePathLimit(targetUrl);
  const timeoutMs = Math.min(
    MAX_TIMEOUT_MS,
    Math.max(1_000, Number(options.timeoutMs) || REQUEST_TIMEOUT_MS)
  );
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  const startedAt = Date.now();

  try {
    const response = await fetch(transportUrl, {
      method,
      headers: buildHeaders(options.headers, targetUrl.hostname.toLowerCase()),
      body: method === 'GET' || method === 'HEAD' ? undefined : options.body,
      signal: controller.signal,
      redirect: 'manual'
    });
    if (response.status === 0 || response.type === 'opaqueredirect' ||
        (response.status >= 300 && response.status < 400)) {
      throw new Error('Outbound redirect blocked');
    }
    const via = transportUrl.host === targetUrl.host ? '' : ` via=${transportUrl.host}`;
    console.info(`[egress] ${method} ${targetUrl.host}${targetUrl.pathname}${via} status=${response.status} ms=${Date.now() - startedAt} count=${count}`);
    return response;
  } catch (error) {
    const via = transportUrl.host === targetUrl.host ? '' : ` via=${transportUrl.host}`;
    const reason = String(error.message || error.name || 'Error')
      .replace(/https?:\/\/\S+/gi, '[url]')
      .slice(0, 120);
    console.warn(`[egress] ${method} ${targetUrl.host}${targetUrl.pathname}${via} failed=${error.name || 'Error'} reason=${reason} ms=${Date.now() - startedAt}`);
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

module.exports = { outboundFetch };
