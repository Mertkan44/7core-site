"use client";

import { useEffect, useRef } from "react";
import s from "./Satis.module.css";

// 7core.com.tr'deki stüdyo kartı fotoğrafı: 3 sn'de bir yenisi soldan kayar, döngü hep aynı yöne gider
// (şeridin sonunda ilk fotoğrafın kopyası var, şerit görünmeden başa atlar). Kart ekranda değilse bekler.
export function KartFoto({ fotolar, sure = 3000 }: { fotolar: { src: string; alt: string; konum?: string }[]; sure?: number }) {
  const serit = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = serit.current;
    if (!el || fotolar.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let gorunur = false;
    const basa = () => {
      i = 0;
      el.style.transition = "none";
      el.style.transform = "";
      void el.offsetWidth;
      el.style.transition = "";
    };
    const bitti = (e: TransitionEvent) => {
      if (e.target === el && i >= fotolar.length) basa();
    };
    el.addEventListener("transitionend", bitti);
    const t = setInterval(() => {
      if (!gorunur || document.hidden) return;
      if (i >= fotolar.length) basa();
      i += 1;
      el.style.transform = `translateX(${-100 * i}%)`;
    }, sure);
    const io = new IntersectionObserver(([e]) => {
      gorunur = e.isIntersecting;
      if (gorunur) el.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
    });
    io.observe(el);
    return () => {
      clearInterval(t);
      io.disconnect();
      el.removeEventListener("transitionend", bitti);
    };
  }, [fotolar.length, sure]);

  const liste = fotolar.length > 1 ? [...fotolar, fotolar[0]] : fotolar;
  return (
    <span className={s.kartFoto}>
      <span ref={serit} className={s.kartSerit}>
        {liste.map((f, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            src={f.src}
            alt={i < fotolar.length ? f.alt : ""}
            aria-hidden={i >= fotolar.length || undefined}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
            style={f.konum ? { objectPosition: f.konum } : undefined}
          />
        ))}
      </span>
    </span>
  );
}
