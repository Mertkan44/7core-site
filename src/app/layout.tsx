import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const sans = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: { default: "7CORE · Paketler · Bursa Balat", template: "%s · 7CORE" },
  description: "Tower ve Redzone: sana uygun stüdyoyu seç, paketleri gör.",
  // Önizleme: arama motorlarına kapalı. Yayına alınca kaldırılacak.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
