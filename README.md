# KaçtaKalkar

İstanbul toplu taşıması için durak, hat, canlı araç, trafik ve duyuru bilgilerini sunan mobil uyumlu PWA ve Flutter uygulaması.

## İçerik

- `public/`: Web/PWA arayüzü, ikonlar, manifest ve service worker
- `flutter_app/`: Android için Flutter WebView uygulaması
- `android-app/`: Android native kabuk kaynakları

Uygulamanın canlı API servisi ve deployment dosyaları bu herkese açık arayüz deposuna dahil değildir.

## Teknolojiler

- JavaScript, HTML5, CSS3
- PWA, Service Worker ve Web App Manifest
- Leaflet haritaları
- Flutter/Dart ve WebView

## Canlı uygulama

[kactakalkar.fth25.workers.dev](https://kactakalkar.fth25.workers.dev)

## Flutter uygulamasını derleme

```bash
cd flutter_app
flutter pub get
flutter build apk --release
```

## Lisans

MIT lisansı ile yayımlanmıştır. KaçtaKalkar, İETT veya İBB'nin resmî uygulaması değildir.
