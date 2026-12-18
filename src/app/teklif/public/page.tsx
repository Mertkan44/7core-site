import type { Metadata, Viewport } from "next";
import { TeklifSayfa, TEKLIFLER } from "@/components/yedicore/Teklif";

// Gizli teklif sayfası: sitede bağlantısı yok, yalnız satışçının gönderdiği linkle açılır.
export const metadata: Metadata = {
  title: { absolute: `7CORE · ${TEKLIFLER["public"].baslik}` },
  description: TEKLIFLER["public"].metin,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0e0c0c", colorScheme: "light", viewportFit: "cover" };

export default function Teklif() {
  return <TeklifSayfa id="public" />;
}
