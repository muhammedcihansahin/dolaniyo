# Görev 04 — Mobil Mini Harita Konumu ve `v1.3`

- **Durum:** ✅ Tamamlandı
- **Hedef Sürüm:** `v1.3` (`APP_VERSION_CODE = 4`)
- **Hedef Çıktı:** `apkler/dolaniyo-v1.3.apk` (2.75 MB)

## Kullanıcı Geri Bildirimi (`v1.2` Testi)

- Android cihaz testinde sol alttaki mini haritanın sol başparmak joystick kontrolünü zorlaştırdığı bildirildi; haritanın yukarıya alınması istendi.

## Yapılan Değişiklikler

1. **Dokunmatik HUD Yerleşimi ([`packages/client/src/styles/main.css`](../packages/client/src/styles/main.css)):**
   - [x] `body.touch #minimap-box` sol alt köşeden **sol üst köşeye** (menüye dön düğmesinin hemen altına) taşındı; sol alt alan tamamen sanal joystick kontrolüne bırakıldı.
   - [x] Dokunmatik ekran boyutlarında taşmayı önlemek için mobil mini harita boyutları (`mm-size-0/1/2`) dengelendi ve `+ / −` düğmeleri haritanın sağ üst yanına alındı.
   - [x] `body.touch #stats` (FPS, Skor, Sıra, Öldürme) geri düğmesi ile sağ üstteki skor tablosunun arasına kompakt yatay üst şerit olarak yerleştirildi.
   - [x] Masaüstü düzeni (`body:not(.touch)`) değiştirilmeden korundu.
2. **Sürüm Yükseltme ve APK Çıktısı:**
   - [x] [`packages/shared/src/version.ts`](../packages/shared/src/version.ts): `GAME_VERSION = '1.3'`, `APP_VERSION_CODE = 4`.
   - [x] `npm run android:apk` ile `apkler/dolaniyo-v1.3.apk` üretildi.

## Doğrulama Sonuçları

- Prettier, `npm run typecheck` ve `npm test` (54/54) hatasız geçti.
- `apksigner verify --verbose --print-certs apkler/dolaniyo-v1.3.apk` → `Verifies` (SHA-256 `d8808ed9...`, önceki sürümlerle aynı imza).
- `aapt2 dump badging apkler/dolaniyo-v1.3.apk` → `com.dolaniyo.app`, `versionCode='4'`, `versionName='1.3'`.

## Ek Cihaz Geri Bildirimi (`v1.4`, `APP_VERSION_CODE = 5`)

- [x] Dokunmatik hızlandırma tuşu (`body.touch #boost-btn`) sağ alt köşeden biraz daha içe (yukarı ve sola) çekildi (`packages/client/src/styles/main.css`).
- [x] Ana menü logo olasılıkları güncellendi: `Cihan.io` %50, `Dolan.io` %25, `Yılan.io` %25 (`packages/client/src/ui/Menu.ts`).
- [x] `apkler/dolaniyo-v1.4.apk` üretilip `apksigner` (`Verifies`) ve `aapt2` (`versionCode='5'`, `versionName='1.4'`) ile doğrulandı.

## Hızlanmada Arkadan Yem Bırakmama (`v1.5`, `APP_VERSION_CODE = 6`)

- [x] `packages/shared/src/config.ts`: `boostDropRatio: 0` (skor harcaması ve `boostMinScore` sınırı korunur, kuyruktan yem bırakılmaz).
- [x] `packages/shared/src/sim/World.ts`: `boostDropRatio > 0` koruması eklendi.
- [x] `packages/shared/test/world.test.ts`: hızlanma testleri `0` adet `FoodKind.Boost` doğmasını doğrulayacak şekilde güncellendi (54/54 test geçti).
- [x] `apkler/dolaniyo-v1.5.apk` üretilip `apksigner` (`Verifies`) ve `aapt2` (`versionCode='6'`, `versionName='1.5'`) ile doğrulandı.
