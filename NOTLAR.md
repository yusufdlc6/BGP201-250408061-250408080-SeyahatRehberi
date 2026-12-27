# Çalıştırma ve test notları

## Hızlı deneme

1. Proje kökünde `npm ci` ve ardından `npx expo start` çalıştırın.
2. Firebase yapılandırması olmadan **Demo moduyla devam et** seçeneğini kullanın.
3. [İstanbul örneğini](outputs/istanbul.md) uygulayın. Planı açıp bir durağı gezildi olarak işaretleyin. **Planlarım** ekranında gezilen durak sayısı artar.

## Kontroller

- On şehrin her biri için tüm duraklar seçilerek 1 ile 10 gün arasında toplam 100 plan üretildi. Her denemede, planlanan ve süreye sığmayan yerlerin kimlikleri birlikte karşılaştırıldığında seçimlerin eksiksiz ve tekrarsız korunduğu doğrulandı.
- Web önizlemesinde 320, 390 ve 430 piksel genişliklerde yer seçimi, plan oluşturma ve gezildi işareti test edildi. [Keşfet](outputs/kesfet.png) ve [yer seçimi](outputs/yer-secimi.png) görüntüleri 390 piksel genişliğindeki önizlemeden alındı.
- TypeScript ve lint kontrolleri geçti. Android ve iOS paketleri oluşturuldu. Son görsel düzenleme fiziksel telefonda doğrulanmadı.

## Sınırlamalar

- Planlayıcı ilk seçilen gezi noktasından başlar ve sıradaki en yakın noktayı seçer. En kısa rotayı garanti etmez. Yol süreleri tahminidir. Canlı trafik ve işletme saatleri hesaba katılmaz.
- Hava tahmini ve uzaktaki fotoğraflar internet gerektirir. Fotoğraf bulunamadığında simge görünür.
- Demo verileri cihazda kalır. Firebase kullanıldığında da fotoğraf dosyaları cihazda saklanır.
