# Görev 01 — Android Altyapısı, Sürüm Gösterimi ve `v1.0` APK

- **Durum:** ✅ Tamamlandı
- **Hedef Sürüm:** `v1.0` (`APP_VERSION_CODE = 1`)
- **Hedef Çıktı:** `apkler/dolaniyo-v1.0.apk` (2.74 MB)

## Kapsam

1. **Kalıcı MD İş Akışı:**
   - [x] `PROJE_KURALLARI.md`, `CLAUDE.md`, `ILERLEME.md` ve `gorevler/` klasörünün oluşturulması.
2. **Sürüm Tek Kaynağı ve Uygulama İçi Gösterim:**
   - [x] [`packages/shared/src/version.ts`](../packages/shared/src/version.ts): `GAME_VERSION = '1.0'`, `APP_VERSION_CODE = 1`.
   - [x] [`packages/client/index.html`](../packages/client/index.html), [`Menu.ts`](../packages/client/src/ui/Menu.ts), [`main.css`](../packages/client/src/styles/main.css): ana menü sağ alt köşesinde `v1.0` sürüm etiketi.
3. **İstemci Android Platform Uyumluluğu:**
   - [x] [`packages/client/src/platform/android.ts`](../packages/client/src/platform/android.ts): `isAndroidApp()`, `registerAndroidBackHandler()`.
   - [x] [`Fullscreen.ts`](../packages/client/src/ui/Fullscreen.ts): Android uygulamasında web tam ekran düğmesini gizle (uygulama zaten tam ekran).
   - [x] [`device.ts`](../packages/client/src/input/device.ts): Android WebView'de dokunmatik modu (`touch`) başlangıçta aktif et.
   - [x] [`Menu.ts`](../packages/client/src/ui/Menu.ts): `appassets.androidplatform.net` ve Android WebView'de oda paylaşım linkini GitHub Pages genel URL'sine yönlendir.
   - [x] [`GameApp.ts`](../packages/client/src/app/GameApp.ts): oyun sırasında Android geri tuşuyla menüye dönüş.
4. **Yerel Android Kabuğu (`android/`) ve Derleme Otomasyonu:**
   - [x] Kotlin + Gradle (`compileSdk = 35`, `minSdk = 24`, `targetSdk = 35`), `WebViewAssetLoader` ile HTTPS güvenli köken (`https://appassets.androidplatform.net/assets/www/index.html`).
   - [x] Çift geri basma çıkış koruması, ekranı açık tutma (`FLAG_KEEP_SCREEN_ON`), yatay/dikey döndürmede oyun ve oda oturumunu koruyan `configChanges`.
   - [x] Sideload imza deposu (`android/sideload.keystore`) + adaptive/legacy uygulama simgeleri.
   - [x] [`tools/android-build.mjs`](../tools/android-build.mjs) + `package.json` içinde `npm run android:sync` ve `npm run android:apk`.
5. **Doğrulama:**
   - [x] `npm ci`, `npm run typecheck`, `npm test`, `npm run android:apk`
   - [x] `apksigner verify --verbose apkler/dolaniyo-v1.0.apk`
   - [x] `aapt2 dump badging apkler/dolaniyo-v1.0.apk`

## Uygulama Notları ve Sonuçlar

- `npm ci` temiz kuruldu; `npm run typecheck` hatasız geçti; `npm test` 4 dosyada 54/54 test geçti.
- `npm run android:apk` ile `apkler/dolaniyo-v1.0.apk` (2.74 MB) üretildi.
- `apksigner verify --verbose apkler/dolaniyo-v1.0.apk` → `Verifies` (APK Signature Scheme v2, 1 signer).
- `aapt2 dump badging apkler/dolaniyo-v1.0.apk` → `package: name='com.dolaniyo.app' versionCode='1' versionName='1.0' ... application-label:'Yılan.io'`.
- `unzip -l apkler/dolaniyo-v1.0.apk` → `assets/www/index.html` ve derlenmiş Vite JS/CSS varlıkları doğrulandı.
