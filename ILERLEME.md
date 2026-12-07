# İlerleme Takibi (`dolaniyo` / Yılan.io)

- **GitHub Deposu:** <https://github.com/muhammedcihansahin/dolaniyo> (`main`)
- **Aktif Sürüm:** `v1.1` (`APP_VERSION_CODE = 2`)
- **Son Üretilen APK:** `apkler/dolaniyo-v1.1.apk` (2.75 MB, imzalı ve doğrulanmış)
- **Web Adresi:** <https://muhammedcihansahin.github.io/dolaniyo/>

## Görev Durumu

| No | Görev Dosyası | Hedef Sürüm | Durum |
|----|---------------|-------------|-------|
| 01 | [01-android-altyapi-ve-v1.0-apk.md](gorevler/01-android-altyapi-ve-v1.0-apk.md) | `v1.0` | ✅ Tamamlandı |
| 02 | [02-android-mobil-cila-ve-v1.1.md](gorevler/02-android-mobil-cila-ve-v1.1.md) | `v1.1` | ✅ Tamamlandı |
| 03 | [03-android-ci-ve-yayin-v1.2.md](gorevler/03-android-ci-ve-yayin-v1.2.md) | `v1.2` | ⬜ Bekliyor |

## Tamamlananlar Özeti

- **Kalıcı MD İş Akışı Kuruldu:** `PROJE_KURALLARI.md`, `CLAUDE.md`, `ILERLEME.md` ve `gorevler/01..03` oluşturuldu.
- **Görev 01 (`v1.0`):** `packages/shared/src/version.ts` (`GAME_VERSION`, `APP_VERSION_CODE`), ana menü sürüm etiketi (`#app-version`), Kotlin + Gradle 8.8 `WebViewAssetLoader` kabuğu, `tools/android-build.mjs` ve `apkler/dolaniyo-v1.0.apk` oluşturuldu.
- **Görev 02 (`v1.1`):** Yerel Android paylaşım penceresi (`AndroidBridge.shareRoom` + `#room-share`), derin bağlantı ile doğrudan oda açma (`dolaniyo://` + `https://muhammedcihansahin.github.io/dolaniyo` + `onNewIntent`), ekran yönü (`Otomatik`/`Yatay`) ve oyun içi dokunsal titreşim ayarları (`tap`/`kill`/`death`/`blackHole`), klavye `adjustResize` + paylaşım sırasında oda dondurmayan `onStart`/`onStop` yaşam döngüsü cilası eklendi.
- **APK Çıktısı & Doğrulama (`v1.1`):** `apkler/dolaniyo-v1.1.apk` (2.75 MB) üretildi; `npm run typecheck`, `npm test` (54/54), `apksigner verify` (v1.0 ile birebir aynı imza SHA-256) ve `aapt2 dump badging` / `xmltree` (`versionCode='2'`, `versionName='1.1'`, `VIBRATE`, deep link filtreleri) doğrulandı.

## Sıradaki Adım ("haydi devam")

Yeni sohbette **"haydi devam"** dendiğinde açılacak görev:
→ **[gorevler/03-android-ci-ve-yayin-v1.2.md](gorevler/03-android-ci-ve-yayin-v1.2.md)**
