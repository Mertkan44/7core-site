import type { Metadata, Viewport } from "next";
import { SubeSayfa } from "@/components/yedicore/Satis";
import { SUBELER } from "@/data/yedicore-satis";

const sb = SUBELER.redzone;

export const metadata: Metadata = {
  title: { absolute: `7CORE ${sb.ad} · Paketler · Bursa Balat` },
  description: `${sb.kisa} Paketler ve fiyatlar.`,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0e0c0c", colorScheme: "light", viewportFit: "cover" };

export default function Sube() {
  return <SubeSayfa sb={sb} />;
}
