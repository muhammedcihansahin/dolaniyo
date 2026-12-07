# Görev 02 — Android Mobil Cila, Paylaşım, Derin Bağlantı ve `v1.1`

- **Durum:** ✅ Tamamlandı
- **Hedef Sürüm:** `v1.1` (`APP_VERSION_CODE = 2`)
- **Hedef Çıktı:** `apkler/dolaniyo-v1.1.apk` (2.75 MB)

## Kapsam

1. **Yerel Android Paylaşım Sayfası (`AndroidBridge.shareRoom`):**
   - [x] `MainActivity.kt` içindeki `AndroidBridge`'e `shareRoom(url: String, code: String)` metodu eklendi (`Intent.ACTION_SEND`).
   - [x] [`packages/client/src/ui/Menu.ts`](../packages/client/src/ui/Menu.ts) içinde `#room-share` düğmesiyle Android paylaşım penceresi (ve tarayıcıda varsa `navigator.share`) tetikleniyor.
2. **Derin Bağlantı (Deep Link) ile Doğrudan Odaya Giriş:**
   - [x] `AndroidManifest.xml`'e `dolaniyo://` ve `https://muhammedcihansahin.github.io/dolaniyo` intent filtreleri ve `adjustResize` eklendi.
   - [x] Soğuk başlatmada `?oda=<KOD>`, sıcak başlatmada `onNewIntent` → `window.__yilanOpenRoom(code)` ile [`GameApp.ts`](../packages/client/src/app/GameApp.ts) doğrudan odaya katılıyor.
3. **Ekran Yönü ve Dokunmatik / Yaşam Döngüsü Ergonomisi:**
   - [x] Menüde Android için ekran yönü (`Otomatik` / `Yatay`) ve titreşim (`Açık` / `Kapalı`) ayarları (`SharedPreferences` + `localStorage`) eklendi.
   - [x] Ölüm, öldürme, kara delik ve buton dokunuşlarında `VibrationEffect` destekli hafif titreşim eklendi (`VIBRATE` izni).
   - [x] Paylaşım penceresi açılınca kurulu odayı dondurmamak için `webView.onResume()` / `onPause()` yaşam döngüsü `onStart()` / `onStop()`'a taşındı ve `pauseTimers()` kaldırıldı.
4. **Sürüm Yükseltme ve APK Çıktısı:**
   - [x] `packages/shared/src/version.ts`: `GAME_VERSION = '1.1'`, `APP_VERSION_CODE = 2`.
   - [x] `npm run android:apk` ile `apkler/dolaniyo-v1.1.apk` üretimi, `typecheck`, `test`, `apksigner verify` doğrulaması.
   - [x] `ILERLEME.md` güncellemesi ve GitHub push.

## Uygulama Notları ve Sonuçlar

- `npm run typecheck` hatasız geçti; `npm test` 4 dosyada 54/54 test geçti; Prettier biçim kontrolü geçti.
- `npm run android:apk` ile `apkler/dolaniyo-v1.1.apk` (2.75 MB) üretildi (`apkler/dolaniyo-v1.0.apk` korundu).
- `apksigner verify --verbose --print-certs apkler/dolaniyo-v1.1.apk` → `Verifies` (SHA-256 sertifika özeti `d8808ed9...` `v1.0` ile birebir aynı, sorunsuz güncelleme).
- `aapt2 dump badging` / `xmltree` → `versionCode='2'`, `versionName='1.1'`, `VIBRATE`, `adjustResize`, `dolaniyo://` ve `github.io/dolaniyo` filtreleri doğrulandı.
