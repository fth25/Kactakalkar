# 🚌 KaçtaKalkar

### İstanbul’da yolculuğunu daha kolay planla.

KaçtaKalkar; durak, hat, canlı araç, trafik ve duyuru bilgilerini tek bir mobil uyumlu arayüzde birleştiren bağımsız bir ulaşım projesidir. Web/PWA deneyiminin yanında Flutter tabanlı Android uygulaması da bulunur.

<p align="center">
  <a href="https://kactakalkar.fth25.workers.dev">🌐 Canlı uygulamayı aç</a>
  ·
  <a href="https://github.com/fth25/Kactakalkar/issues">💬 Öneri veya hata bildir</a>
</p>

## ✨ Neler sunuyor?

- 🚏 Durak kodu veya adıyla durak arama
- 🚌 Hat güzergâhı, durakları ve sefer saatleri
- 📍 Yakındaki durakları konuma göre listeleme
- 🚍 Canlı araç ve filo görüntüleme
- 📢 Güncel güzergâh ve sefer duyuruları
- 📊 Anadolu ve Avrupa yakası trafik yoğunluğu
- 📱 Kurulabilir PWA ve Flutter Android uygulaması
- 🌙 Karanlık/açık tema ve mobil uyumlu tasarım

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

## ⚠️ Yasal ve veri kullanımı uyarısı

- KaçtaKalkar, **İETT veya İBB'nin resmî uygulaması değildir** ve bu kurumlarla herhangi bir resmî bağlılık iddiasında bulunmaz.
- Gösterilen ulaşım, trafik, sefer ve araç bilgileri üçüncü taraf açık veri servislerinden alınır. Veriler gecikebilir, eksik olabilir veya geçici olarak kullanılamayabilir.
- Uygulama, servis verilerinin doğruluğu, sürekliliği veya belirli bir seferin gerçekleşeceği konusunda garanti vermez. Yolculuk kararlarında resmî İETT/İBB kanallarını da kontrol edin.
- Harita ve konum özellikleri cihaz konum izni gerektirebilir. Konum izni verilmediğinde yakındaki durak özelliği çalışmayabilir.
- İETT, İBB ve diğer kurum adları, logoları ve markaları ilgili sahiplerinin mülkiyetindedir. Bu proje bağımsız ve topluluk amaçlıdır.
- Servislerden alınan veriler, ilgili kurumların kullanım koşulları ve lisanslarına uygun kullanılmalıdır. Verileri izinsiz çoğaltmayın, yeniden satmayın veya kurumların resmî hizmeti gibi sunmayın.
- Uygulamayı kullanmanız, bu sınırlamaları kabul ettiğiniz anlamına gelir.

## 📄 Lisans

Bu proje MIT lisansı ile yayımlanmıştır. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakabilirsiniz.
