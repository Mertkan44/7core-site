"use client";

// Şube sayfasındaki paketler: yana kaydırılan kartlar (18 Aralık 2026, Mertkan A/B/C arasından "c olsun").
// Her paket türü bir kart: ad + kısa tanım, neler dahil, süre seçimi, Satın al.
import { useEffect, useRef, useState } from "react";
import { OZELLIKLER, tl7, type SubeVeri } from "@/data/yedicore-satis";
import s from "./Paketler.module.css";

const Tik = ({ var: v }: { var: boolean }) => (
  <span className={v ? s.tikVar : s.tikYok} aria-label={v ? "dahil" : "dahil değil"}>
    {v ? "✓" : "–"}
  </span>
);

const SatinAl = ({ genis }: { genis?: boolean }) => (
  // Ödeme bağlantısı henüz yok (Mertkan: "orası kalsın şimdilik").
  <button type="button" className={`${s.satinAl} ${genis ? s.genis : ""}`}>
    Satın al <span aria-hidden="true">→</span>
  </button>
);

function DuzenC({ sb }: { sb: SubeVeri }) {
  const [sec, setSec] = useState<number[]>(sb.gruplar.map(() => 0));
  const [oneri, setOneri] = useState<string | null>(null);
  const serit = useRef<HTMLDivElement>(null);
  // "İki soruda öğren" sonucu ?paket=pt|app|pub ile gelir: o kartı öne getir ve işaretle.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("paket");
    const i = sb.gruplar.findIndex((g) => g.id === id);
    if (i < 0 || !serit.current) return;
    const kart = serit.current.children[i] as HTMLElement | undefined;
    if (kart) serit.current.scrollLeft = kart.offsetLeft - serit.current.offsetLeft - 24;
    document.getElementById("paketler")?.scrollIntoView({ block: "start" });
    const t = window.setTimeout(() => setOneri(id), 0);
    return () => window.clearTimeout(t);
  }, [sb.gruplar]);
  return (
    <div className={s.c}>
      <div className={s.serit} ref={serit}>
        {sb.gruplar.map((g, gi) => (
          <div key={g.id} className={`${s.cKart} ${oneri === g.id ? s.onerilen : ""}`}>
            {oneri === g.id && <span className={s.oneriEtiket}>Sana önerilen</span>}
            <div className={s.aUst}>
              <div>
                <h3 className={s.paketAd}>{g.ad}</h3>
                <p>{g.kisa}</p>
              </div>
            </div>
            <ul className={s.dahil}>
              {OZELLIKLER.map((o, i) => (
                <li key={o} className={g.dahil[i] ? "" : s.soluk}>
                  <Tik var={g.dahil[i]} />
                  {o}
                </li>
              ))}
            </ul>
            <div className={s.cListe}>
              {g.satirlar.map((r, ri) => (
                <label key={r.ad} className={s.cSatir}>
                  <input
                    type="radio"
                    name={`c-${sb.id}-${g.id}`}
                    checked={sec[gi] === ri}
                    onChange={() => setSec(sec.map((v, k) => (k === gi ? ri : v)))}
                  />
                  <span>
                    <strong>{r.ad}</strong>
                    {r.alt && <small>{r.alt}</small>}
                  </span>
                  <b>{tl7(r.fiyat)}</b>
                </label>
              ))}
            </div>
            <SatinAl genis />
          </div>
        ))}
      </div>
      <p className={s.ipucu}>Diğer paketler için yana kaydır →</p>
    </div>
  );
}

export function Paketler({ sb }: { sb: SubeVeri }) {
  return <DuzenC sb={sb} />;
}
