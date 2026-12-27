# Gezi planı nasıl oluşturulur?

```mermaid
flowchart TD
    A([Uygulamayı aç]) --> B{Firebase ayarlı mı?}
    B -- Evet --> C[Giriş yap veya kayıt ol]
    B -- Hayır --> D[Demo moduyla devam et]
    C --> E[Keşfet ekranından şehir seç]
    D --> E
    E --> F[Durakları ve yemek yerlerini seç]
    F --> G{En az bir seçim var mı?}
    G -- Hayır --> F
    G -- Evet --> H[Başlık, tarih ve gün sayısını gir]
    H --> I{Form geçerli mi?}
    I -- Hayır --> H
    I -- Evet --> J[İlk duraktan başlayarak en yakın durağı seç ve rotayı sırala]
    J --> K[Ziyaret sürelerine göre rotayı günlere böl]
    K --> L[Öğünleri yerleştir ve yol sürelerini ekle]
    L --> M[Sığmayan durakları başka günlerde dene]
    M --> N[Planı ve yerleşmeyen durakları kaydet]
    N --> O{Kayıt başarılı mı?}
    O -- Hayır --> P[Hata mesajını göster]
    P --> H
    O -- Evet --> Q[Saatli planı ve varsa sığmayan yerleri göster]
    Q --> R[Durakları gezildi olarak işaretle veya günlük notu ekle]
    R --> S([Planlarım])
```

Planlama kodu [planner.ts](src/utils/planner.ts) dosyasındadır. [İstanbul örneği](outputs/istanbul.md), beş seçimin tek güne nasıl yerleştirildiğini gösterir.
