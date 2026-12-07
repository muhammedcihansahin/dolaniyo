# Görev 02 — Android Mobil Cila, Paylaşım, Derin Bağlantı ve `v1.1`

- **Durum:** ⬜ Bekliyor
- **Hedef Sürüm:** `v1.1` (`APP_VERSION_CODE = 2`)
- **Hedef Çıktı:** `apkler/dolaniyo-v1.1.apk`

## Kapsam

1. **Yerel Android Paylaşım Sayfası (`AndroidBridge.share`):**
   - `MainActivity.kt` içindeki `AndroidBridge`'e `shareRoom(url: String, code: String)` metodu ekle (`Intent.ACTION_SEND`).
   - [`packages/client/src/ui/Menu.ts`](../packages/client/src/ui/Menu.ts) içinde oda bağlantısı paylaşımında Android uygulamasındaysa yerel paylaşım penceresini veya pano kopyalamayı sorunsuz tetikle.
2. **Derin Bağlantı (Deep Link) ile Doğrudan Odaya Giriş:**
   - `AndroidManifest.xml`'e `dolaniyo://oda/<KOD>` ve `https://muhammedcihansahin.github.io/dolaniyo/?oda=<KOD>` intent filtrelerini ekle (`onNewIntent` desteğiyle).
   - Linkle uygulama açıldığında `?oda=` parametresi WebView'e aktarılıp otomatik odaya katılım sağlansın.
3. **Ekran Yönü ve Dokunmatik / Klavye Ergonomisi:**
   - Menü veya uygulama içi ayarlarda Android için ekran yönü seçeneği (Otomatik / Yatay Kilitli) ve `AndroidBridge.setOrientation(mode)`.
   - Ölüm / öldürme / kara delik olaylarında hafif dokunsal titreşim (haptic feedback) tercihi ve arka plana alınınca oda/ses/animasyon yaşam döngüsü cilası.
4. **Sürüm Yükseltme ve APK Çıktısı:**
   - `packages/shared/src/version.ts`: `GAME_VERSION = '1.1'`, `APP_VERSION_CODE = 2`.
   - `npm run android:apk` ile `apkler/dolaniyo-v1.1.apk` üretimi, `typecheck`, `test`, `apksigner verify` doğrulaması.
   - `ILERLEME.md` güncellemesi ve GitHub push.
