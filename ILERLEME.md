# İlerleme Takibi (`dolaniyo` / Yılan.io)

- **GitHub Deposu:** <https://github.com/muhammedcihansahin/dolaniyo> (`main`)
- **Aktif Sürüm:** `v1.5` (`APP_VERSION_CODE = 6`)
- **Son Üretilen APK:** `apkler/dolaniyo-v1.5.apk` (2.75 MB, imzalı ve doğrulanmış)
- **Web Adresi:** <https://muhammedcihansahin.github.io/dolaniyo/>

## Görev Durumu

| No | Görev Dosyası | Hedef Sürüm | Durum |
|----|---------------|-------------|-------|
| 01 | [01-android-altyapi-ve-v1.0-apk.md](gorevler/01-android-altyapi-ve-v1.0-apk.md) | `v1.0` | ✅ Tamamlandı |
| 02 | [02-android-mobil-cila-ve-v1.1.md](gorevler/02-android-mobil-cila-ve-v1.1.md) | `v1.1` | ✅ Tamamlandı |
| 03 | [03-android-ci-ve-yayin-v1.2.md](gorevler/03-android-ci-ve-yayin-v1.2.md) | `v1.2` | ✅ Tamamlandı |
| 04 | [04-mobil-harita-konumu-ve-v1.3.md](gorevler/04-mobil-harita-konumu-ve-v1.3.md) | `v1.3`–`v1.5` | ✅ Tamamlandı |

## Tamamlananlar Özeti

- **Kalıcı MD İş Akışı Kuruldu:** `PROJE_KURALLARI.md`, `CLAUDE.md`, `ILERLEME.md` ve `gorevler/` oluşturuldu.
- **Görev 01–03 (`v1.0`–`v1.2`):** Android `WebViewAssetLoader` kabuğu, uygulama içi sürüm gösterimi, yerel paylaşım penceresi, derin bağlantı, ekran yönü & titreşim ayarları, çevrimdışı/ağ durumu cilası ve GitHub Actions otomatik Release hattı eklendi.
- **Görev 04 (`v1.3`–`v1.5`):** Dokunmatik modda mini harita sol üste taşındı, istatistikler üst şeride alındı, hızlandırma tuşu hafif üste ve sola çekildi, girişte `Cihan.io` logosu çıkma ihtimali %50'ye yükseltildi, hızlanmaya basınca arkadan yem bırakma kapatıldı ve `apkler/dolaniyo-v1.5.apk` (`versionCode='6'`) üretilip doğrulandı.

## Sıradaki İsteğe Bağlı Adımlar ("haydi devam")

Planlanan ve geri bildirimle açılan tüm görevler (`01`–`04`) tamamlandı. İsterseniz sonraki adımlarda:
1. `apkler/dolaniyo-v1.3.apk` ile cihaz testine devam edip yeni geri bildirimlere göre `v1.4` açabiliriz.
2. GitHub depo ayarlarında `TURN_URL` / `ICE_SERVERS` tanımlayıp mobil veri odalarını güçlendirebiliriz.
3. Oyunun görsel kimlik ve arayüz fazlarına (`CURRENT_PLAN.md` Faz 2–3) devam edebiliriz.
