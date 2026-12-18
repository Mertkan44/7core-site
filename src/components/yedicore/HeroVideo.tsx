"use client";

import { useEffect, useRef } from "react";
import s from "./Satis.module.css";

// Telefonda dikey video (720×1280), tablet ve bilgisayarda yatay video (1920×1080).
// İkisini birden indirmemek için kaynak ekran genişliğine göre seçilir; ilk boyamada mobil kapak görünür.
const GENIS = "(min-width: 720px)";

export function HeroVideo() {
  const v = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = v.current;
    if (!el) return;
    const mq = window.matchMedia(GENIS);
    const sec = () => {
      const genis = mq.matches;
      const src = genis ? "/gorsel/7core/hero.mp4" : "/gorsel/7core/hero-mobil.mp4";
      if (el.getAttribute("src") === src) return;
      el.poster = genis ? "/gorsel/7core/hero-kapak.jpg" : "/gorsel/7core/hero-mobil-kapak.jpg";
      el.src = src;
      el.play().catch(() => {});
    };
    sec();
    mq.addEventListener("change", sec);
    return () => mq.removeEventListener("change", sec);
  }, []);

  return (
    <video
      ref={v}
      className={s.heroVideo}
      poster="/gorsel/7core/hero-mobil-kapak.jpg"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
    />
  );
}
