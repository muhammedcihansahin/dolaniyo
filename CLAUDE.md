# Yapay Zekâ Başlangıç Kılavuzu (`dolaniyo`)

Yeni bir sohbete başlandığında veya kullanıcı **"haydi devam"** dediğinde tüm depoyu ya da tarihsel `CURRENT_PLAN.md` dosyasını baştan sona okuma.

Sırasıyla yalnızca şunları oku ve uygula:
1. `PROJE_KURALLARI.md` — kalıcı kullanıcı kuralları, sürümleme, `apkler/` çıktısı ve görev boyutu kuralları.
2. `ILERLEME.md` — mevcut sürüm, tamamlananlar ve sıradaki görev dosyası.
3. `ILERLEME.md` içinde işaret edilen aktif tek görev dosyası (`gorevler/XX-*.md`).

Her görev bittiğinde:
- `packages/shared/src/version.ts` üzerinden sürümü güncelle ve `npm run android:apk` ile `apkler/dolaniyo-vX.Y.apk` üret.
- Doğrulama adımlarını (`npm run typecheck`, `npm test`, `apksigner verify`) çalıştır.
- İlgili `gorevler/XX-*.md` dosyasını ve `ILERLEME.md`'yi güncelle.
- Değişiklikleri `main` dalına commit edip GitHub'a push et.
