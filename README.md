# 7CORE · Paket ve satış sitesi

Bursa Balat'taki 7CORE stüdyolarının (Tower ve Redzone) paket ve satış sayfaları. Next.js 16 (App Router), TypeScript, CSS Modules.

## Sayfalar

| Adres | Ne |
|---|---|
| `/` | Ana sayfa: hero videosu → "Sana uygun stüdyoyu seç" (Tower, Redzone) → "İki soruda öğren" testi |
| `/tower`, `/redzone` | Şube sayfası: dönen fotoğraflar → paketler (yana kaydırmalı kartlar) → şubede neler var → konum |
| `/tower?paket=pt` (`app`, `pub`) | Şube sayfası, önerilen paket işaretli açılır |
| `/teklif/pt` | Gizli teklif: yalnız PT'li paketler, iki stüdyo |
| `/teklif/ptsiz` | Gizli teklif: Public ve Public + App |
| `/teklif/public` | Gizli teklif: yalnız Public |
| `/teklif/app` | Gizli teklif: yalnız Public + App |
| `/paket-secenekleri` | Önizleme: paket bölümü için A–E tasarım seçenekleri |

Gizli teklif sayfalarına sitede bağlantı yok, sayfadan dışarı link yok; satışçı müşteriye yalnız ilgili linki gönderir. Bütün sayfalar şimdilik arama motorlarına kapalı (`robots: noindex`).

## Veriler

- Fiyatlar, paketler, "neler dahil" listesi, şube metinleri ve fotoğraf listeleri: `src/data/yedicore-satis.ts`
- "Neler dahil" satırları taslak; ekiple kesinleşecek.
- **"Satın al" düğmesi henüz bir yere bağlı değil** (ödeme bağlantısı gelince eklenecek).

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # üretim derlemesi
```

## Dosyalar

- `src/components/yedicore/Satis.tsx` · ana sayfa ve şube sayfası
- `src/components/yedicore/Paketler.tsx` · şube sayfasındaki paket kartları
- `src/components/yedicore/PaketSecici.tsx` · teklif sayfalarındaki adım adım seçim, stüdyo galerisi
- `src/components/yedicore/Teklif.tsx` · gizli teklif sayfaları
- `src/components/yedicore/PaketAlternatif.tsx` · önizleme sayfası (A–E)
- `public/gorsel/7core/` · fotoğraflar, logo, hero videoları

Fotoğraflar gerçek çekimdir; yapay zekâ görseli kullanılmaz.
