"use client";

import { useEffect, useRef, useState } from "react";
import type { Foto } from "@/data/yedicore-satis";
import { Gorsel } from "./Gorsel";
import s from "./Satis.module.css";

// Şube sayfasının üstündeki fotoğraflar: 3 sn'de bir kendiliğinden döner, hep aynı yöne (Mertkan: "dönüp dursun").
// Şeridin sonunda ilk fotoğrafın kopyası var; oraya varınca görünmeden başa atlar. Parmakla kaydırılabilir,
// dokunmak dönmeyi durdurmaz: dokunduktan sonraki ilk turu atlar, sonra devam eder.
export function UstDonen({ fotolar, sure = 3000 }: { fotolar: Foto[]; sure?: number }) {
  const serit = useRef<HTMLDivElement>(null);
  const dokundu = useRef(false);
  const [etkin, setEtkin] = useState(0);
  const n = fotolar.length;

  const git = (i: number) => {
    const el = serit.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    if (n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      const el = serit.current;
      if (!el || document.hidden) return;
      if (dokundu.current) {
        dokundu.current = false;
        return;
      }
      let simdi = Math.round(el.scrollLeft / el.clientWidth);
      if (simdi >= n) {
        el.scrollTo({ left: 0, behavior: "instant" });
        simdi = 0;
      }
      git(simdi + 1);
    }, sure);
    return () => clearInterval(t);
  }, [n, sure]);

  const liste = n > 1 ? [...fotolar, fotolar[0]] : fotolar;
  return (
    <>
      <div
        ref={serit}
        className={s.donen}
        onPointerDown={() => (dokundu.current = true)}
        onScroll={(e) => {
          const el = e.currentTarget;
          const i = Math.round(el.scrollLeft / el.clientWidth);
          setEtkin(i % n);
          // kopyaya tam oturunca görünmeden başa dön (aynı fotoğraf olduğu için fark edilmez)
          if (i === n && Math.abs(el.scrollLeft - n * el.clientWidth) < 2) el.scrollTo({ left: 0, behavior: "instant" });
        }}
      >
        {liste.map((f, i) => (
          <div key={i} className={s.donenKare} aria-hidden={i >= n || undefined}>
            <Gorsel foto={f} />
          </div>
        ))}
      </div>
      {n > 1 && (
        <div className={s.noktalar}>
          {fotolar.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${i + 1}. fotoğraf`}
              aria-current={i === etkin}
              onClick={() => {
                dokundu.current = true;
                git(i);
              }}
            >
              <span />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
