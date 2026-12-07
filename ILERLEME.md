# İlerleme Takibi (`dolaniyo` / Yılan.io)

- **GitHub Deposu:** <https://github.com/muhammedcihansahin/dolaniyo> (`main`)
- **Aktif Sürüm:** `v1.0` (`APP_VERSION_CODE = 1`)
- **Son Üretilen APK:** `apkler/dolaniyo-v1.0.apk` (2.74 MB, imzalı ve doğrulanmış)
- **Web Adresi:** <https://muhammedcihansahin.github.io/dolaniyo/>

## Görev Durumu

| No | Görev Dosyası | Hedef Sürüm | Durum |
|----|---------------|-------------|-------|
| 01 | [01-android-altyapi-ve-v1.0-apk.md](gorevler/01-android-altyapi-ve-v1.0-apk.md) | `v1.0` | ✅ Tamamlandı |
| 02 | [02-android-mobil-cila-ve-v1.1.md](gorevler/02-android-mobil-cila-ve-v1.1.md) | `v1.1` | ⬜ Bekliyor |
| 03 | [03-android-ci-ve-yayin-v1.2.md](gorevler/03-android-ci-ve-yayin-v1.2.md) | `v1.2` | ⬜ Bekliyor |

## Tamamlananlar Özeti

- **Kalıcı MD İş Akışı Kuruldu:** `PROJE_KURALLARI.md`, `CLAUDE.md`, `ILERLEME.md` ve `gorevler/01..03` oluşturuldu.
- **Uygulama İçi Sürüm & Tek Kaynak (`v1.0`):** `packages/shared/src/version.ts` (`GAME_VERSION = '1.0'`, `APP_VERSION_CODE = 1`) eklendi; ana menü sağ alt köşesinde `#app-version` ile `v1.0` gösteriliyor.
- **Android Uygulaması ve İstemci Uyumu:** `packages/client/src/platform/android.ts`, `Fullscreen.ts`, `device.ts`, `Menu.ts` (GitHub Pages oda linki) ve `GameApp.ts` (geri tuşu yönetimi) güncellendi; `android/` altında Kotlin + Gradle 8.8 `WebViewAssetLoader` kabuğu ve `tools/android-build.mjs` oluşturuldu.
- **APK Çıktısı & Doğrulama:** `apkler/dolaniyo-v1.0.apk` üretildi ve `npm ci`, `npm run typecheck`, `npm test` (54/54), `apksigner verify` (v2 imzalı) ve `aapt2 dump badging` (`com.dolaniyo.app`, `versionCode='1'`, `versionName='1.0'`) ile doğrulandı.

## Sıradaki Adım ("haydi devam")

Yeni sohbette **"haydi devam"** dendiğinde açılacak görev:
→ **[gorevler/02-android-mobil-cila-ve-v1.1.md](gorevler/02-android-mobil-cila-ve-v1.1.md)**
