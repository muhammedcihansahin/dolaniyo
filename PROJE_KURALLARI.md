# Proje Kuralları (`dolaniyo` / Yılan.io)

Bu dosya, kullanıcının yeni sohbetlerde her şeyi tekrar anlatmak zorunda kalmaması için kalıcı kuralları ve proje standartlarını içerir. Yeni bir kullanıcı kuralı veya tercihi geldiğinde bu dosya güncellenir.

## 1. Kalıcı Hafıza ve MD İş Akışı

- **Talimatların Kalıcılığı:** Kullanıcı tarafından belirtilen tüm kalıcı kurallar, mimari tercihler ve çalışma alışkanlıkları `PROJE_KURALLARI.md` dosyasına işlenir.
- **Her İşlemden Sonra Kayıt:** Yapılan her anlamlı iş birimi tamamlandıktan sonra `ILERLEME.md` ve ilgili `gorevler/*.md` dosyası güncellenir (durum, doğrulama çıktıları, sürüm bilgisi, sonraki adım). Böylece yeni bir sohbette kullanıcı **"haydi devam"** dediğinde yapay zekâ kaldığı yerden doğrudan devam edebilir.
- **Bağlam Tasarrufu (Token ve Okuma Verimliliği):** Yeni bir sohbet açıldığında yapay zekâ tüm projeyi veya eski büyük dokümanları (`CURRENT_PLAN.md` vb.) baştan sona okumaz. Yalnızca şu 3 dosyayı okur:
  1. `PROJE_KURALLARI.md`
  2. `ILERLEME.md`
  3. Sıradaki tek aktif `gorevler/XX-*.md` dosyası

## 2. Görev Parçalama Boyutu

- Görevler `gorevler/` klasöründe dengeli, orta ölçekli `.md` dosyaları hâlinde tutulur.
- Bir buton rengi değiştirmek kadar aşırı küçük parçalara bölünmez; her oturumda projeyi gereksiz yere baştan okutmaz.
- Tek bir dev dosyaya da yığılmaz; her görev dosyası kendi başına derlenebilir, test edilebilir ve yeni bir sürüme (`v1.0`, `v1.1`, `v1.2` ...) karşılık gelen bütünlüklü bir hedef içerir.

## 3. GitHub ve Bulut Sürekliliği

- Proje her zaman GitHub deposu ile senkron tutulur: <https://github.com/muhammedcihansahin/dolaniyo> (`main` dalı).
- Tamamlanan her görev veya sürüm sonrasında değişiklikler commit edilip `origin/main`'e push edilir.
- Gelecekte başlatılacak her yeni proje için de en başta bir GitHub deposu oluşturulur.

## 4. Çıktı Klasörleri ve Sürümleme Standardı

- **Android Projeleri (`apkler/`):**
  - Ana dizindeki `apkler/` klasöründe sürüm numaralı, imzalı ve doğrudan kurulabilir APK dosyaları tutulur: `dolaniyo-v1.0.apk`, `dolaniyo-v1.1.apk`, ...
  - Güncel APK her zaman burada bulundurulur.
- **Windows Projeleri (`exeler/` — gelecekte Windows masaüstü kurulumu istenirse):**
  - Ana dizindeki `exeler/` klasöründe sürüm numaralı çıktılar ve `setup.exe` kurulucusu tutulur.
  - `setup.exe`, kurulum sırasında önceki sürümün kaldırılmasını kullanıcıya sorar.
- **Uygulama İçi Sürüm Gösterimi:**
  - Güncel sürüm (`v1.0`, `v1.1`, ...) uygulamanın arayüzünde görünür şekilde yer alır (ana menüde sağ alt köşede).
  - Tek doğruluk kaynağı [`packages/shared/src/version.ts`](packages/shared/src/version.ts) dosyasıdır (`GAME_VERSION` ve `APP_VERSION_CODE`). APK/EXE dosya adı, Android `versionName`/`versionCode` ve uygulama içi rozet buradan beslenir.

## 5. Teknik Mimari Özeti (Yılan.io Android)

- Oyun çekirdeği (`packages/shared`) ve PixiJS + PeerJS web istemcisi (`packages/client`), hem web sürümünün (GitHub Pages) hem de Android uygulamasının ortak kaynağıdır.
- `android/` klasöründeki yerel Kotlin + Gradle kabuğu, derlenen web paketini (`packages/client/dist` → `android/app/src/main/assets/www`) `WebViewAssetLoader` üzerinden `https://appassets.androidplatform.net/assets/www/index.html` adresinde çalıştırır (ES modülleri, WebGL2, Web Worker ve WebRTC P2P odaları web ile %100 uyumlu çalışır).
- Android'den kurulan/paylaşılan oda bağlantıları her zaman herkese açık adresi (`https://muhammedcihansahin.github.io/dolaniyo/?oda=KOD`) üretir; Android ve web oyuncuları aynı odada oynayabilir.
- Kök `package.json` `"version"` alanı ile workspace referansları `package-lock.json` uyumu için değiştirilmez (`npm ci` uyumlu kalır); oyun/APK sürümü `packages/shared/src/version.ts` üzerinden yönetilir.
