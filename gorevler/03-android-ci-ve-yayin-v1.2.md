# Görev 03 — GitHub Actions APK Otomasyonu, Ağ Cilası ve `v1.2`

- **Durum:** ⬜ Bekliyor
- **Hedef Sürüm:** `v1.2` (`APP_VERSION_CODE = 3`)
- **Hedef Çıktı:** `apkler/dolaniyo-v1.2.apk`

## Kapsam

1. **GitHub Actions Android Derleme Hattı (`.github/workflows/android.yml`):**
   - `main`'e push ve `workflow_dispatch` ile tetiklenen Android APK derleme iş akışı.
   - Depo değişkenlerinden (`TURN_URL`, `ICE_SERVERS`) WebRTC TURN yapılandırmasını derlemeye enjekte etme (mobil veri / katı NAT ağlarında arkadaş odalarının güvenilir bağlanması için).
   - Derlenen imzalı APK'yı GitHub Actions artifact ve etiketli/otomatik GitHub Release olarak yayınlama.
2. **Çevrimdışı / Ağ Durumu ve Güncelleme Deneyimi:**
   - Çevrimdışı modda (`navigator.onLine === false`) oda kur/katıl düğmeleri için net bilgilendirme; çevrimdışı bot oyununun internetsiz pürüzsüz çalışmasının doğrulanması.
   - Uygulama içi sürüm bilgisinin (`v1.2`) ağ protokolü/uyumsuz sürüm hata mesajlarıyla uyumlu gösterimi.
3. **Sürüm Yükseltme ve APK Çıktısı:**
   - `packages/shared/src/version.ts`: `GAME_VERSION = '1.2'`, `APP_VERSION_CODE = 3`.
   - `npm run android:apk` ile `apkler/dolaniyo-v1.2.apk` üretimi, `typecheck`, `test`, `apksigner verify` doğrulaması.
   - `ILERLEME.md` güncellemesi ve GitHub push.
