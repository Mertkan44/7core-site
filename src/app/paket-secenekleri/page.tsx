import type { Metadata, Viewport } from "next";
import { PaketSecenekleri } from "@/components/yedicore/PaketAlternatif";

// Önizleme: şube sayfası paket bölümü için seçenekler. Sitede bağlantısı yok, aranmaz.
export const metadata: Metadata = {
  title: { absolute: "7CORE · Paket seçenekleri (önizleme)" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#faf8f5", colorScheme: "light" };

export default function Sayfa() {
  return <PaketSecenekleri />;
}
