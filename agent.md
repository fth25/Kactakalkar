# agent.md

> Bu dosya, **kactakalkar** projesi üzerinde çalışacak AI agent'ları (Claude Code, Cursor, Codex, Aider vb.) için hazırlanmıştır. Projeye hızlıca hâkim olmak, doğru dosyayı bulmak ve mevcut mimariyi bozmadan değişiklik yapmak için okuyun.
>
> ⚠️ **Proje Hono + Cloudflare Workers üzerinde çalışır.** Express, Axios, tough-cookie, fs gibi Node.js'e özgü kütüphaneler **kullanılmaz**.

---

## 1. Proje Özeti

**kactakalkar**, İstanbul toplu taşıması için geliştirilmiş, İETT/İBB açık verilerine dayanan **bağımsız, açık kaynak** bir "otobüsüm nerede" benzeri uygulamadır.

- **Resmi İETT/İBB hizmeti değildir** ve doğruluk garantisi vermez.
- Hem **CLI** (terminal) hem **Web (PWA)** arayüzü vardır.
- **Yerel kural tabanlı AI** (harici LLM yok) ile soru-cevap yapabilir.
- **Cloudflare Workers** üzerinde çalışacak şekilde optimize edilmiştir.

### Temel Özellikler

| Özellik | Açıklama |
|---|---|
| Durak Sorgulama | Durak kodu veya ismiyle arama, yaklaşan araçlar |
| Hat Detayı | Hat bilgisi, güzergah, duraklar, sefer saatleri, deparlar |
| Canlı Filo | Hat bazında aktif araçlar, haritada konum |
| Araç Sorgulama | Kapı kodu ile araç takibi (İETT CAPTCHA doğrulamalı) |
| Rota Oluştur | İETT'nin `nasilgiderim` servisini proxy'ler |
| Yakınımdaki Duraklar | Geolocation + 600m yarıçapında durak listesi |
| Sefer Arşivi | Geçmiş günlere ait sefer kayıtları |
| Popüler Hatlar | Günlük yolcu sayısına göre hat sıralaması |
| AI Asistan | Yerel niyet tespiti + veri sorgulama |

---

## 2. Tech Stack (Güncel)

- **Node.js** ≥ 18 (`"type": "commonjs"`)
- **Hono** — HTTP framework (Express yerine geçti, Cloudflare Workers zorunluluğu)
- **Native Fetch API** — tüm dış istekler `fetch` ile (Axios ve tough-cookie tamamen kaldırıldı)
- **Cloudflare Workers** — hedef deploy ortamı
- **Leaflet** + **leaflet-polylinedecorator** — harita (frontend)
- **Vanilla JS** — frontend framework yok, `public/app.js` tek dosya
- **Service Worker** (`public/sw.js`) — offline support, cache-first
- **OpenStreetMap** — tile sunucuları

> ❌ **KESİNLİKLE KULLANMAYIN:** `axios`, `tough-cookie`, `fs`, `chalk`, `cli-table3`, `express`.
> ✅ **TERCİH EDİN:** native `fetch`, Hono'nun `c.json()`, `c.req.query()`, `c.req.param()` yapıları, `_memoryCache` (Map tabanlı RAM cache).

---

## 3. Dosya Yapısı
├── .env.example # ENV şablonu
├── wrangler.toml # Cloudflare Workers yapılandırması
├── package.json # "type": "commonjs", wrangler scriptleri
├── dashboard.js # ⭐ Veri çekme motoru (SOAP, HTML scrape, RAM cache)
├── server.js # ⭐ Hono sunucu (API katmanı, CORS, rate limit)
│
├── ai/
│ ├── index.js # AI cevap üretici (niyet → veri çek → cevap)
│ ├── beyin.js # Niyet tespiti (kural tabanlı NLP)
│ └── bilgi.js # Hat/Durak index yükleme + Türkçe normalizasyon
│
├── public/ # Cloudflare ASSETS tarafından sunulur
│ ├── index.html # ⭐ Web giriş (5'li bottom nav, Yolculuk sekmesi)
│ ├── app.js # ⭐ Frontend tüm UI mantığı
│ ├── style.css # ⭐ Tek stylesheet (dark/light tema + mobil Bento Box)
│ ├── privacy.html # KVKK & GDPR uyumlu gizlilik politikası
│ ├── terms.html # Kullanım koşulları
│ ├── manifest.json
│ └── sw.js
│
└── Baslat.bat # Windows için hızlı başlatma


> **Not:** `server.js` hem Hono app'ini hem de Cloudflare Workers export'unu (`module.exports = app`) barındırır. Yeni endpoint eklerken Hono'nun `c.json()` ve `c.req` yapısını kullanın.

---

## 4. Veri Kaynakları (Kritik!)

Tüm dış servisler **SOAP** (`.asmx`) veya **HTML scrape** şeklindedir. JSON dönen REST API yok denecek kadar azdır.

### 4.1 SOAP endpointleri (`dashboard.js`)

| Sabit | Adres | Kullanım |
|---|---|---|
| `BASE_HAT_DURAK` | `api.ibb.gov.tr/iett/UlasimAnaVeri/HatDurakGuzergah.asmx` | Hat/Durak/Garaj listeleri |
| `BASE_DUYURU` | `api.ibb.gov.tr/iett/UlasimDinamikVeri/Duyurular.asmx` | Duyurular |
| `BASE_FILO` | `api.ibb.gov.tr/iett/FiloDurum/SeferGerceklesme.asmx` | Canlı filo, araç konumu |
| `BASE_IBB` | `api.ibb.gov.tr/iett/ibb/ibb.asmx` | Genel amaçlı |
| `BASE_AKARYAKIT` | `api.ibb.gov.tr/iett/AracAnaVeri/AracOzellik.asmx` | Araç özellikleri |
| `BASE_IBB360` | `api.ibb.gov.tr/iett/ibb/ibb360.asmx` | Arşiv, popüler hatlar |
| `BASE_PLANLANAN_SEFER` | `api.ibb.gov.tr/iett/UlasimAnaVeri/PlanlananSeferSaati.asmx` | Planlanan sefer saatleri |

### 4.2 iett.istanbul (HTML/JSON scrape)

| Sabit | Endpoint | Kullanım |
|---|---|---|
| `IETT_IST_BASE` | `iett.istanbul/tr/RouteStation` | Genel scrape tabanı |
| `IETT_IST_STATION_INFO` | `.../GetStationInfo` | Durağa yaklaşan araç HTML'i |
| `IETT_IST_BY_STATION` | `.../RouteStationAgent/GetRouteByStation` | Duraktan geçen hatlar |
| `IETT_IST_SCHEDULE` | `.../GetScheduledDepartureTimes` | Sefer saatleri (POST form) |
| — | `.../GetRoutePinV2` | Hat durakları |
| — | `.../GetAllRoute` | Depar listesi |

### 4.3 Araç Sorgulama (CAPTCHA Korumalı)

- `arac.iett.gov.tr/Home/GetAllVehicleSelectList` → Araç arama (şifreli ID döner)
- `arac.iett.gov.tr/Home/Captcha` → CAPTCHA resmi
- `arac.iett.gov.tr/Home/Control` → CAPTCHA doğrulama
- `arac.iett.gov.tr/Home/GetDetail` → Araç detayları

### 4.4 Rednexie Proxy (.env.example'da tanımlı)

- `REDNEXIE_BASE` → `https://api.rednexie.workers.dev/api/private/v1/lines`
- `REDNEXIE_TOKEN` → Bearer token
- `DURAK_FALLBACK_AES` → Durak fallback şifreleme anahtarı
- `DURAK_GUEST_COOKIE` → Misafir çerez

> Bu proxy, iett.istanbul'a doğrudan erişilemediğinde fallback olarak kullanılır.

### 4.5 Rota

- `nasilgiderim.iett.gov.tr/` → Yol tarifi (proxy'lenir)

---

## 5. Ana Modüller

### 5.1 `dashboard.js` (Saf Veri Motoru)

- **CLI kodu yoktur.** Sadece veri çeker, parse eder ve döner.
- `callSoap()`: XML envelope oluşturur, native `fetch` ile POST atar.
- `istGet()`: HTML scrape yapar, parse eder.
- `_fetch()`: PROXY_BASE varsa domain whitelist kontrolü + proxy URL'ye yönlendirme yapar. İzinli host'lar:
  - `api.ibb.gov.tr`
  - `iett.istanbul`
  - `iett.rednexie.workers.dev`
  - `nasilgiderim.iett.gov.tr`
- **Cache:** `_memoryCache` (Map) kullanır. Sunucu yeniden başlarsa önbellek sıfırlanır (Workers için ideal).
- **Filo rate limit:** `_filoCallLog` + `FILO_LIMIT_PER_HOUR` ile saatlik filo çağrısı sınırlanır.
- **DotNet date conversion:** `convertDotnetDates()` → `/Date(...)/` formatını `YYYY-MM-DD HH:mm:ss`'e çevirir.
- **Sefer saati parse:** `_htmlSeferParse()` → `130e.html` referansındaki `.line-table` yapısını (workday/saturday/sunday kolonları) ayrıştırır.
- **ETA hesabı:** `stationArrivalsWithDistance()` → İETT saat verisi + canlı filo konumu birleştirir; `hareket` / `mesafe-varsayim` / `iett-metin` / `iett-saat` stratejilerinden birini seçer.

### 5.2 `server.js` (Hono + Fetch)

- **Hono Framework:** Express'teki `app.get(path, handler)` yerine Hono'nun `app.get('/', (c) => ...)` yapısı kullanılır.
- **`fetchIett()`:** Araç sorgulama için özel çerez yöneticisi. `fetch` isteklerine otomatik `Cookie` header'ı ekler.
- **Statik Dosyalar:** `c.env.ASSETS.fetch(c.req.raw)` ile `public/` klasörünü sunar.
- **CORS & Rate Limit:** Middleware seviyesinde.
- **Workers export:** `module.exports = app` (Wrangler için).

### 5.3 `public/app.js` (Frontend)

- **UI Framework yok:** Saf JavaScript (`el()` helper'ı ile, `innerHTML` yerine).
- **Bottom Nav:** 5 öğe (Ana, Yolculuk, Araç, Duyuru, AI).
- **Yolculuk Sekmesi:** Durak, Hat, Rota, Yakın özelliklerini tek çatı altında toplar.
- **Rota Çizimi:** `rotaCiz()` fonksiyonu WKT parse eder, yürüyüş/otobüs/metro ayrımını renklerle gösterir.
- **CAPTCHA Modal:** `_captchaModalAc()` araç sorgulamasında açılır.

### 5.4 `ai/` (Yerel Asistan)

- `beyin.js`: Kural tabanlı niyet tespiti (regex + anahtar kelime).
- `bilgi.js`: Hat/Durak index'i yükler, Türkçe karakter normalizasyonu yapar.
- `index.js`: Niyet → veri çek → cevap üret akışını yönetir.
- **Harici LLM YOK** — tamamen kural tabanlı.

---

## 6. Konvansiyonlar

- **Dil:** Kullanıcıya görünen metinler **Türkçe**. Kod içi yorumlar Türkçe/İngilizce karışık olabilir.
- **Frontend:** `innerHTML` yerine `el()` kullanın.
- **Backend (Hono):** `c.json()`, `c.req.query()`, `c.req.param()`, `c.req.raw` yapılarını kullanın.
- **Cloudflare Uyumluluğu:** `process.env` yerine **`c.env`** kullanın. `fs` (dosya sistemi) **kesinlikle yasak**.
- **Hata yönetimi:** `try/catch` + `null` dönüş; Hono'da `c.json({ ok: false, error: '...' }, 4xx/5xx)` tercih edin.
- **Cache:** `_memoryCache` (Map) kullanın — Workers'ta dosya tabanlı cache yoktur.

---

## 7. Sık Yapılan İşler

### 7.1 Yeni bir Hono endpoint'i ekleme

```javascript
// server.js
app.get('/api/yeni/:param', async (c) => {
  const p = c.req.param('param');
  const q = c.req.query('q');

  if (!q) {
    return c.json({ ok: false, error: 'q parametresi gerekli' }, 400);
  }

  try {
    const data = await baziVeriCekici(p, q);
    return c.json({ ok: true, data });
  } catch (err) {
    return c.json({ ok: false, error: err.message }, 500);
  }
});