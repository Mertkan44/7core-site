"use client";

import Link from "next/link";
import { useState } from "react";
import { KARAR, SUBELER, tl7 } from "@/data/yedicore-satis";
import s from "./Satis.module.css";

type Sonuc = keyof typeof KARAR.sonuclar;

// "Hangisi sana uygun, emin değil misin? İki soruda öğren" · 7core-preview'daki /sube-sec, sayfanın içinde açılır.
// Akış (18 Aralık, Mertkan: "mantıklı bir akış"): her seferde tek soru, ilerleme çubuğu, seçince kendiliğinden
// sonraki adım, Geri. Sonuçta stüdyo + önerilen paket ve başlangıç fiyatı; düğme o şubede o paketin kartına götürür.
export function KararTesti() {
  const [acik, setAcik] = useState(false);
  const [adim, setAdim] = useState(0); // 0, 1 = sorular · 2 = sonuç
  const [cevap, setCevap] = useState<(number | null)[]>([null, null]);

  const s1 = cevap[0] !== null ? KARAR.sorular[0].secenekler[cevap[0]] : null;
  const s2 = cevap[1] !== null ? KARAR.sorular[1].secenekler[cevap[1]] : null;
  const sonucId: Sonuc | null = s2 && "sonuc" in s2 ? (s2.sonuc as Sonuc) : null;
  const sonuc = sonucId ? KARAR.sonuclar[sonucId] : null;
  const sube = sonuc ? SUBELER[sonuc.sube] : null;
  const paketId = s1 && "paket" in s1 ? s1.paket : null;
  const paket = sube && paketId ? sube.gruplar.find((g) => g.id === paketId) : null;
  const enUcuz = paket?.satirlar[0];

  const sec = (i: number, j: number) => {
    setCevap(i === 0 ? [j, cevap[1]] : [cevap[0], j]);
    // seçim bir an görünsün, sonra ilerle
    window.setTimeout(() => setAdim(i + 1), 220);
  };
  const bastan = () => {
    setCevap([null, null]);
    setAdim(0);
  };

  const q = adim < 2 ? KARAR.sorular[adim] : null;

  return (
    <div className={s.karar}>
      <button
        type="button"
        className={s.kararAc}
        aria-expanded={acik}
        onClick={() => {
          if (acik) bastan();
          setAcik(!acik);
        }}
      >
        <span>
          <small>Hangisi sana uygun, emin değil misin?</small>
          <strong>Birlikte karar verelim.</strong>
        </span>
        <span className={s.kararGit}>
          {acik ? "Kapat" : "İki soruda öğren"} <span aria-hidden="true">{acik ? "×" : "→"}</span>
        </span>
      </button>

      {acik && (
        <div className={s.kararIc}>
          <div className={s.ilerleme} aria-hidden="true">
            <span style={{ width: `${(adim / 2) * 100}%` }} />
          </div>

          {q && (
            <fieldset key={q.baslik} className={s.soru}>
              <legend>
                <span className={s.no}>{adim + 1} / 2</span>
                {q.baslik}
              </legend>
              {q.secenekler.map((o, j) => (
                <label key={o.ad} className={s.secenek}>
                  <input type="radio" name={`soru${adim}`} checked={cevap[adim] === j} onChange={() => sec(adim, j)} />
                  <span>
                    <strong>{o.ad}</strong>
                    <small>{o.metin}</small>
                  </span>
                </label>
              ))}
            </fieldset>
          )}

          {adim === 2 && sonuc && sube && (
            <div className={s.sonuc} aria-live="polite">
              <p className={s.ustEtiket}>SANA UYGUN STÜDYO</p>
              <h3>7CORE {sube.ad}</h3>
              <p>{sonuc.metin}</p>
              {paket && (
                <div className={s.sonucPaketKutu}>
                  <small>Önerilen paket</small>
                  <strong>{paket.ad}</strong>
                  {enUcuz && (
                    <span>
                      Başlangıç: {enUcuz.ad} · {tl7(enUcuz.fiyat)}
                    </span>
                  )}
                </div>
              )}
              <Link href={`/${sube.id}?paket=${paketId}#paketler`} className={s.dugmeKoyu}>
                {paket ? `${paket.ad} paketini gör` : "Paketleri gör"} <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}

          {adim > 0 && (
            <div className={s.kararAlt}>
              <button type="button" onClick={() => setAdim(adim - 1)}>
                ← Geri
              </button>
              {adim === 2 && (
                <button type="button" onClick={bastan}>
                  Baştan başla
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
