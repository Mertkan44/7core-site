"use client";

// Paket seçici (18 Aralık, Ayberk/Salim: "paketler çok karışık duruyor, bir yol haritası yok").
// Adım adım: (stüdyo) → nasıl çalışmak istersin → süre / ders sayısı → tek özet kart + Satın al.
// Yalnız gizli teklif sayfalarında (Mertkan: şube sayfasında eski kartlar kalsın, seçici "tek ekstra linklere iyi olmuş").
import { useEffect, useRef, useState } from "react";
import { OZELLIKLER, tl7, type SubeVeri } from "@/data/yedicore-satis";
import st from "./Satis.module.css";
import s from "./PaketSecici.module.css";

type Props = {
  subeler: SubeVeri[];
  /** gösterilecek paket türleri (Grup.id); yoksa hepsi */
  turler?: string[];
  /** ?paket=pt|app|pub ile gelen öneriyi oku (şube sayfası) */
  oneriOku?: boolean;
};

export function PaketSecici({ subeler, turler, oneriOku }: Props) {
  const [subeI, setSubeI] = useState(0);
  const sb = subeler[subeI];
  const gruplar = sb.gruplar.filter((g) => !turler || turler.includes(g.id));
  const [grupId, setGrupId] = useState(gruplar[0].id);
  const [satirI, setSatirI] = useState(0);
  const [oneri, setOneri] = useState<string | null>(null);
  const [galeri, setGaleri] = useState<number | null>(null);

  const grup = gruplar.find((g) => g.id === grupId) ?? gruplar[0];
  const satir = grup.satirlar[Math.min(satirI, grup.satirlar.length - 1)];

  // "İki soruda öğren" sonucu: önerilen türü seç, işaretle, paketlere kaydır.
  useEffect(() => {
    if (!oneriOku) return;
    const id = new URLSearchParams(window.location.search).get("paket");
    if (!id || !gruplar.some((g) => g.id === id)) return;
    const t = window.setTimeout(() => {
      setGrupId(id);
      setOneri(id);
      document.getElementById("paketler")?.scrollIntoView({ block: "start" });
    }, 0);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [oneriOku]);

  const cokSube = subeler.length > 1;
  const cokTur = gruplar.length > 1;
  let no = 0;
  const adim = () => String(++no);

  const turSec = (id: string) => {
    setGrupId(id);
    setSatirI(0);
  };

  return (
    <div
      className={`${s.secici} ${sb.id === "tower" ? st.temaTower : st.temaRedzone}`}
    >
      <div className={s.adimlar}>
        {cokSube && (
          <fieldset className={s.adim}>
            <legend>
              <span className={s.no}>{adim()}</span> Stüdyonu seç
            </legend>
            <div className={s.studyolar}>
              {subeler.map((x, i) => (
                <label
                  key={x.id}
                  className={`${s.studyo} ${i === subeI ? s.secili : ""}`}
                >
                  <input
                    type="radio"
                    name="sube"
                    checked={i === subeI}
                    onChange={() => setSubeI(i)}
                  />
                  {x.kart && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={x.kart.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <span className={s.studyoMetin}>
                    <strong>{x.ad}</strong>
                    <small>{x.kisa}</small>
                    <em>{x.yer}</em>
                    {/* Mertkan: "mobilde stüdyoların altına daha fazla görsel koy yazalım, basınca pop şeklinde gelsin" */}
                    <button
                      type="button"
                      className={s.dahaGorsel}
                      onClick={(e) => {
                        e.preventDefault();
                        setGaleri(i);
                      }}
                    >
                      Daha fazla görsel
                    </button>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {cokTur && (
          <fieldset className={s.adim}>
            <legend>
              <span className={s.no}>{adim()}</span> Nasıl çalışmak istersin?
            </legend>
            <div className={s.turler}>
              {gruplar.map((g) => (
                <label
                  key={g.id}
                  className={`${s.tur} ${g.id === grup.id ? s.secili : ""}`}
                >
                  <input
                    type="radio"
                    name={`tur-${sb.id}`}
                    checked={g.id === grup.id}
                    onChange={() => turSec(g.id)}
                  />
                  <span>
                    <strong>
                      {g.ad}
                      {oneri === g.id && (
                        <span className={s.oneri}>Sana önerilen</span>
                      )}
                    </strong>
                    <small>{g.kisa}</small>
                  </span>
                  <b>{tl7(g.satirlar[0].fiyat)}’den</b>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <fieldset className={s.adim}>
          <legend>
            <span className={s.no}>{adim()}</span>{" "}
            {grup.pt ? "Kaç ders?" : "Ne kadar süre?"}
          </legend>
          <div className={s.sureler}>
            {grup.satirlar.map((r, i) => (
              <label
                key={r.ad}
                className={`${s.sure} ${r === satir ? s.secili : ""}`}
              >
                <input
                  type="radio"
                  name={`sure-${sb.id}-${grup.id}`}
                  checked={r === satir}
                  onChange={() => setSatirI(i)}
                />
                <strong>{r.ad}</strong>
                <small>{tl7(r.fiyat)}</small>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <aside className={s.ozet} aria-live="polite">
        <p className={s.ozetUst}>
          7CORE {sb.ad} · {grup.ad}
        </p>
        <p className={s.ozetSure}>{satir.ad}</p>
        <p className={s.fiyat}>{tl7(satir.fiyat)}</p>
        {satir.alt && <p className={s.alt}>{satir.alt}</p>}
        <ul className={s.dahil}>
          {/* Mertkan: sunduklarımızın hepsi yazsın; dahil olmayanlar soluk */}
          {/* Mertkan: yalnız bu linkteki paketlerin sundukları; tek paketli linkte (Public, App) eksi satır yok, PT siz linkte Public/App kıyası */}
          {OZELLIKLER.map((o, i) =>
            !gruplar.some((g) => g.dahil[i]) ? null : (
              <li key={o} className={grup.dahil[i] ? "" : s.yok}>
                <span
                  className={grup.dahil[i] ? s.tik : s.tikYok}
                  aria-label={grup.dahil[i] ? "dahil" : "dahil değil"}
                >
                  {grup.dahil[i] ? "✓" : "–"}
                </span>
                {o}
              </li>
            ),
          )}
        </ul>
        {/* Ödeme bağlantısı henüz yok (Mertkan: "orası kalsın şimdilik"). */}
        <button type="button" className={s.satinAl}>
          Satın al <span aria-hidden="true">→</span>
        </button>
        <p className={s.not}>
          Deneme dersimiz ücretli; ücreti şubeye göre değişir.
        </p>
      </aside>
      {galeri !== null && (
        <Galeri sb={subeler[galeri]} kapat={() => setGaleri(null)} />
      )}
    </div>
  );
}

// Stüdyo fotoğrafları: açılır pencere, yana kaydırmalı; dışına basınca, × ile ya da Esc ile kapanır.
function Galeri({ sb, kapat }: { sb: SubeVeri; kapat: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const fotolar = [...sb.kartFotolar, ...sb.kareler].filter(
    (f, i, a): f is NonNullable<typeof f> =>
      !!f && a.findIndex((g) => g?.src === f.src) === i,
  );

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    d.showModal();
    const kok = document.documentElement;
    const eski = kok.style.overflow;
    kok.style.overflow = "hidden";
    return () => {
      kok.style.overflow = eski;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className={s.galeri}
      aria-label={`7CORE ${sb.ad} fotoğrafları`}
      onClose={kapat}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div className={s.galeriUst}>
        <strong>7CORE {sb.ad}</strong>
        <span>{fotolar.length} fotoğraf</span>
        <button
          type="button"
          className={s.galeriKapat}
          aria-label="Kapat"
          onClick={() => ref.current?.close()}
        >
          ×
        </button>
      </div>
      {/* Mertkan: "görseller epey orantısız" → kırpma yok; her fotoğraf kendi oranında, alt alta */}
      <div className={s.galeriListe}>
        {fotolar.map((f) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={f.src} src={f.src} alt={f.alt} decoding="async" />
        ))}
      </div>
    </dialog>
  );
}
