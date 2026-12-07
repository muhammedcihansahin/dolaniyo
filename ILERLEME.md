# İlerleme Takibi (`dolaniyo` / Yılan.io)

- **GitHub Deposu:** <https://github.com/muhammedcihansahin/dolaniyo> (`main`)
- **Aktif Sürüm:** `v1.2` (`APP_VERSION_CODE = 3`)
- **Son Üretilen APK:** `apkler/dolaniyo-v1.2.apk` (2.75 MB, imzalı ve doğrulanmış)
- **Web Adresi:** <https://muhammedcihansahin.github.io/dolaniyo/>

## Görev Durumu

| No | Görev Dosyası | Hedef Sürüm | Durum |
|----|---------------|-------------|-------|
| 01 | [01-android-altyapi-ve-v1.0-apk.md](gorevler/01-android-altyapi-ve-v1.0-apk.md) | `v1.0` | ✅ Tamamlandı |
| 02 | [02-android-mobil-cila-ve-v1.1.md](gorevler/02-android-mobil-cila-ve-v1.1.md) | `v1.1` | ✅ Tamamlandı |
| 03 | [03-android-ci-ve-yayin-v1.2.md](gorevler/03-android-ci-ve-yayin-v1.2.md) | `v1.2` | ✅ Tamamlandı |

## Tamamlananlar Özeti

- **Kalıcı MD İş Akışı Kuruldu:** `PROJE_KURALLARI.md`, `CLAUDE.md`, `ILERLEME.md` ve `gorevler/01..03` oluşturuldu.
- **Görev 01 (`v1.0`):** `packages/shared/src/version.ts` (`GAME_VERSION`, `APP_VERSION_CODE`), ana menü sürüm etiketi (`#app-version`), Kotlin + Gradle 8.8 `WebViewAssetLoader` kabuğu, `tools/android-build.mjs` ve `apkler/dolaniyo-v1.0.apk` oluşturuldu.
- **Görev 02 (`v1.1`):** Yerel Android paylaşım penceresi (`AndroidBridge.shareRoom`), derin bağlantı ile oda açma (`dolaniyo://` + `github.io/dolaniyo`), ekran yönü (`Otomatik`/`Yatay`), dokunsal titreşim, `adjustResize` ve `apkler/dolaniyo-v1.1.apk` üretildi.
- **Görev 03 (`v1.2`):** `.github/workflows/android.yml` (GitHub Actions otomatik APK derleme + artifact + `v1.2` GitHub Release + `TURN_URL`/`ICE_SERVERS` enjeksiyonu), çevrimdışı durum yönetimi (`#offline-note`, oda butonları kilidi, `error.offline`), sürüm uyumsuzluğu bilgilendirmesi (`error.versionAndroid` / `error.version`) ve `apkler/dolaniyo-v1.2.apk` üretilip doğrulandı.

## Sıradaki İsteğe Bağlı Adımlar ("haydi devam")

Planlanan Android görevlerinin tamamı (`01`–`03`) bitti. İsterseniz sonraki sohbetlerde şu yönlerden devam edebiliriz:
1. Gerçek Android cihazda `apkler/dolaniyo-v1.2.apk` testi ve geri bildirimlere göre iyileştirme (yeni görev `gorevler/04-*.md` açılarak `v1.3` üretilir).
2. GitHub depo ayarlarında `TURN_URL` / `ICE_SERVERS` tanımlanıp mobil veri odalarının otomatik aktarıcılı APK ile yayınlanması.
3. Oyunun görsel kimlik ve arayüz yol haritasına (`CURRENT_PLAN.md` Faz 2–3: görsel cila, yeni modallar, skor tablosu) devam edilmesi.
