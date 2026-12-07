# Görev 03 — GitHub Actions APK Otomasyonu, Ağ Cilası ve `v1.2`

- **Durum:** ✅ Tamamlandı
- **Hedef Sürüm:** `v1.2` (`APP_VERSION_CODE = 3`)
- **Hedef Çıktı:** `apkler/dolaniyo-v1.2.apk` (2.75 MB)

## Kapsam

1. **GitHub Actions Android Derleme Hattı (`.github/workflows/android.yml`):**
   - [x] `main`'e push, PR ve `workflow_dispatch` ile tetiklenen Android APK derleme iş akışı eklendi.
   - [x] Depo değişkenlerinden (`TURN_URL`, `ICE_SERVERS`) WebRTC TURN yapılandırması `VITE_TURN_URL` / `VITE_ICE_SERVERS` olarak derlemeye enjekte ediliyor.
   - [x] `android/app/build.gradle.kts` içinde boş CI imza değişkenleri için güvenli yedekleme (`envOr`) ve `gradle.properties` içinde `android.suppressUnsupportedCompileSdk=35` eklendi.
   - [x] Derlenen ve `apksigner` ile doğrulanan APK hem GitHub Actions artifact hem de `main` dalında GitHub Release olarak yayınlanıyor.
2. **Çevrimdışı / Ağ Durumu ve Güncelleme Deneyimi:**
   - [x] Çevrimdışı durumda (`navigator.onLine === false`) menüde oda kur/katıl denetimleri devre dışı bırakılıp `#offline-note` uyarısı gösteriliyor; çevrimdışı bot oyunu her zaman oynanabilir kalıyor.
   - [x] Sürüm uyumsuzluğu hataları (`error.version` / `error.versionAndroid`) aktif sürümü (`v1.2`) gösterecek şekilde güncellendi.
3. **Sürüm Yükseltme ve APK Çıktısı:**
   - [x] `packages/shared/src/version.ts`: `GAME_VERSION = '1.2'`, `APP_VERSION_CODE = 3`.
   - [x] `npm run android:apk` ile `apkler/dolaniyo-v1.2.apk` üretildi ve doğrulandı.
   - [x] `ILERLEME.md` güncellemesi ve GitHub push.

## Uygulama Notları ve Sonuçlar

- Prettier (YAML dahil), `npm run typecheck` ve `npm test` (4 dosyada 54/54) hatasız geçti.
- Boş CI gizli anahtarı ortamı simülasyonuyla (`RELEASE_KEYSTORE_PASSWORD=""` vb.) `npm run android:apk` uyarısız çalıştı ve `apkler/dolaniyo-v1.2.apk` (2.75 MB) üretildi (`v1.0` ve `v1.1` korundu).
- `apksigner verify --verbose --print-certs apkler/dolaniyo-v1.2.apk` → `Verifies` (SHA-256 `d8808ed9...`, `v1.0` ve `v1.1` ile aynı).
- `aapt2 dump badging apkler/dolaniyo-v1.2.apk` → `com.dolaniyo.app`, `versionCode='3'`, `versionName='1.2'`, `application-label:'Yılan.io'`, `assets/www/index.html` doğrulandı.
