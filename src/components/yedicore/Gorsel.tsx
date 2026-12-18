import type { Foto } from "@/data/yedicore-satis";
import s from "./Satis.module.css";

/** Fotoğraf; null ise çekim gelene kadar sade yer tutucu. */
export function Gorsel({ foto, className }: { foto: Foto; className?: string }) {
  if (!foto) return <div className={`${s.yerTutucu} ${className ?? ""}`}>Fotoğraf gelecek</div>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={foto.src} alt={foto.alt} className={className} loading="lazy" decoding="async" style={foto.konum ? { objectPosition: foto.konum } : undefined} />;
}
