# 🚌 KaçtaKalkar

### İstanbul’da yolculuğunu daha kolay planla.

KaçtaKalkar; durak, hat, canlı araç, trafik ve duyuru bilgilerini tek bir mobil uyumlu arayüzde birleştiren bağımsız bir ulaşım projesidir. Web/PWA deneyiminin yanında Flutter tabanlı Android uygulaması da bulunur.

<p align="center">
  <a href="https://kactakalkar.fth25.workers.dev">🌐 Canlı uygulamayı aç</a>
  ·
  <a href="https://github.com/fth25/Kactakalkar/issues">💬 Öneri veya hata bildir</a>
</p>

## ✨ Özellikler / Features

- 🚏 Durak kodu veya adıyla durak arama
- 🚌 Hat güzergâhı, durakları ve sefer saatleri
- 📍 Yakındaki durakları konuma göre listeleme
- 🚇 Metro, Marmaray, tramvay ve Metrobüs hatları, rotaları ve favoriler
- 🗺️ Metrobüs haritasından durak seçerek canlı varışları görüntüleme; hat sorgulama
- 🚍 Canlı araç ve filo görüntüleme
- 📢 Güncel güzergâh ve sefer duyuruları
- 📊 Anadolu ve Avrupa yakası trafik yoğunluğu
- 📱 Kurulabilir PWA ve Flutter Android uygulaması
- 🌙 Karanlık/açık tema ve mobil uyumlu tasarım

### English

- 🚏 Search for stops by name or stop code
- 🚌 View route paths, stops, and service schedules
- 📍 Find nearby stops using device location
- 🚇 Explore Metro, Marmaray, tram, and Metrobüs routes, lines, and favorites
- 🗺️ Select a Metrobüs stop on the map to see live arrivals; search Metrobüs lines
- 🚍 View live vehicles and fleet information
- 📢 Read route and service announcements
- 📊 Check traffic conditions on both sides of Istanbul
- 📱 Installable PWA and Flutter Android app
- 🌙 Dark/light themes and responsive design

## 🧰 Teknolojiler

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=111)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=fff)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=fff)
![Flutter](https://img.shields.io/badge/Flutter-02569B?logo=flutter&logoColor=fff)
![PWA](https://img.shields.io/badge/PWA-installable-6d5dfc)

- Vanilla JavaScript, HTML5 ve CSS3
- PWA manifesti ve Service Worker
- Leaflet haritaları
- Flutter/Dart ve WebView

## 📁 Depo içeriği

- `public/` — Web/PWA arayüzü, ikonlar, manifest ve Service Worker
- `flutter_app/` — Flutter Android uygulaması
- `android-app/` — Android native kabuk kaynakları
- `public/KactaKalkar-Flutter.apk` — hazır APK dosyası

Canlı API sunucusu, servis anahtarları ve backend dosyaları bu herkese açık arayüz deposunda bulunmaz.

## 🚀 Flutter ile APK oluşturma

```bash
cd flutter_app
flutter pub get
flutter build apk --release
```

Oluşan dosya genellikle `build/app/outputs/flutter-apk/app-release.apk` konumunda bulunur.

## ⚠️ Yasal ve veri kullanımı uyarısı / Legal and Data-Use Disclaimer

- KaçtaKalkar, **İETT veya İBB'nin resmî uygulaması değildir** ve bu kurumlarla herhangi bir resmî bağlılık iddiasında bulunmaz.
- Gösterilen ulaşım, trafik, sefer ve araç bilgileri üçüncü taraf açık veri servislerinden alınır. Veriler gecikebilir, eksik olabilir veya geçici olarak kullanılamayabilir.
- Uygulama, servis verilerinin doğruluğu, sürekliliği veya belirli bir seferin gerçekleşeceği konusunda garanti vermez. Yolculuk kararlarında resmî İETT/İBB kanallarını da kontrol edin.
- Metro rota süreleri tarihsel İBB GTFS verileri ve tahminlere dayanır; bekleme süreleri dahil değildir. Çalışma saatleri canlı veri değildir.
- M12'nin durakları [Metro İstanbul proje bilgisine](https://www.metro.istanbul/Hatlarimiz/ProjeHalindekiHatlar?projeInsaat=0&q=7) dayanır; hat yalnızca bilgi amaçlı gösterilir ve rota hesaplamasına dahil edilmez. Duyurulan açılış tarihi 19 Aralık 2026'dır.
- Metro hesaplaması çevrimdışı kullanılabilir; harita döşemeleri ve canlı API verileri internet bağlantısı gerektirir.
- Harita ve konum özellikleri cihaz konum izni gerektirebilir. Konum izni verilmediğinde yakındaki durak özelliği çalışmayabilir.
- İETT, İBB ve diğer kurum adları, logoları ve markaları ilgili sahiplerinin mülkiyetindedir. Bu proje bağımsız ve topluluk amaçlıdır.
- Servislerden alınan veriler, ilgili kurumların kullanım koşulları ve lisanslarına uygun kullanılmalıdır. Verileri izinsiz çoğaltmayın, yeniden satmayın veya kurumların resmî hizmeti gibi sunmayın.
- Uygulamayı kullanmanız, bu sınırlamaları kabul ettiğiniz anlamına gelir.

### English

- KaçtaKalkar is **not an official İETT or İBB application** and does not claim affiliation with either organization.
- Transit, traffic, service, and vehicle information is provided by third-party open-data services. It may be delayed, incomplete, or temporarily unavailable.
- No guarantee is made as to the accuracy or availability of service data, or whether a particular service will operate. Check official İETT/İBB channels when making travel decisions.
- Metro route durations are based on historical İBB GTFS data and estimates; waiting time is excluded. Operating hours are not live data.
- M12 stop information is based on [Metro İstanbul project information](https://www.metro.istanbul/Hatlarimiz/ProjeHalindekiHatlar?projeInsaat=0&q=7). The line is informational only and is not included in route calculations. Its announced opening date is December 19, 2026.
- Metro calculations can be used offline; map tiles and live API data require an internet connection.
- Map and location features may require device location permission. Nearby-stop features may not work if permission is denied.
- İETT, İBB, and other organization names, logos, and trademarks belong to their respective owners. This is an independent, community project.
- Data from services must be used according to the relevant organizations' terms and licenses. Do not reproduce or resell it without permission, or present it as an official service.
- By using the application, you acknowledge these limitations.

## 🆕 Güncellemeler / Updates

### Türkçe

- Metrobüs bölümünden ayrı **Durak Sorgulama** ekranı kaldırıldı. Canlı varışları görmek için haritadan veya durak listesinden bir durak seçin; hat sorgulama ayrı ekran olarak kullanılabilir.

### English

- Removed the separate **Stop Search** screen from Metrobüs. Select a stop on the map or in the stop list to see live arrivals; line search remains a separate screen.

## 📄 Lisans

Bu proje MIT lisansı ile yayımlanmıştır. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakabilirsiniz.
