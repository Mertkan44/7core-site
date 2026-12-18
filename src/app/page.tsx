import type { Metadata, Viewport } from "next";
import { SatisAna } from "@/components/yedicore/Satis";

// Eski adım adım tasarım: components/yedicore/YediCore.tsx (kullanılmıyor, silinmedi).
// Gizli satış sayfası: sitede bu adrese bağlantı yok, yalnız Meta reklamları buraya gelir.
// Kaslı Filozof adı başlıkta ve sayfada geçmez; arama motorlarına kapalı.
export const metadata: Metadata = {
  title: { absolute: "7CORE · Paketler · Bursa Balat" },
  description: "Tower ve Redzone: sana uygun stüdyoyu seç, paketleri gör.",
  robots: { index: false, follow: false },
  openGraph: { siteName: "7CORE", title: "7CORE · Paketini seç, bugün başla", locale: "tr_TR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#0e0c0c", colorScheme: "light", viewportFit: "cover" };

export default function YediCorePaketler() {
  return <SatisAna />;
}
