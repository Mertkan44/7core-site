"use client";

// Şube sayfası paketleri için seçenekler (19 Aralık, Mertkan: "main olanda paketlere alternatif çalışalım, bana seçtir").
// Yalnız /paket-secenekleri önizleme sayfasında; şube sayfaları değişmedi (A · yana kaydırmalı kartlar).
import { useState } from "react";
import {
  OZELLIKLER,
  SUBELER,
  tl7,
  type Grup,
  type SubeId,
  type SubeVeri,
} from "@/data/yedicore-satis";
import { Paketler } from "./Paketler";
import { PaketSecici } from "./PaketSecici";
import st from "./Satis.module.css";
import s from "./PaketAlternatif.module.css";

const SatinAl = () => (
  <button type="button" className={s.satinAl}>
    Satın al <span aria-hidden="true">→</span>
  </button>
);

function Sureler({
  g,
  ad,
  sec,
  setSec,
}: {
  g: Grup;
  ad: string;
  sec: number;
  setSec: (i: number) => void;
}) {
  return (
    <div className={s.sureler}>
      {g.satirlar.map((r, i) => (
        <label key={r.ad} className={`${s.sure} ${i === sec ? s.secili : ""}`}>
          <input
            type="radio"
            name={ad}
            checked={i === sec}
            onChange={() => setSec(i)}
          />
          <span>
            <strong>{r.ad}</strong>
            {r.alt && <small>{r.alt}</small>}
          </span>
          <b>{tl7(r.fiyat)}</b>
        </label>
      ))}
    </div>
  );
}

const Liste = ({ g }: { g: Grup }) => (
  <ul className={s.dahil}>
    {OZELLIKLER.map((o, i) => (
      <li key={o} className={g.dahil[i] ? "" : s.yok}>
        <span
          className={g.dahil[i] ? s.tik : s.tire}
          aria-label={g.dahil[i] ? "dahil" : "dahil değil"}
        >
          {g.dahil[i] ? "✓" : "–"}
        </span>
        {o}
      </li>
    ))}
  </ul>
);

/* C · Kıyas tablosu: üç paket yan yana sütun; sütuna dokununca seçilir, altta süre + Satın al */
function KiyasTablosu({ sb }: { sb: SubeVeri }) {
  const [gi, setGi] = useState(0);
  const [sec, setSec] = useState(0);
  const g = sb.gruplar[gi];
  const kisaAd = (x: Grup) => (x.id === "app" ? "+ App" : x.ad);
  return (
    <div className={s.kart}>
      <table className={s.tablo}>
        <thead>
          <tr>
            <th scope="col" className={s.tabloBos}>
              Neler dahil
            </th>
            {sb.gruplar.map((x, i) => (
              <th
                key={x.id}
                scope="col"
                className={i === gi ? s.sutunSecili : ""}
              >
                <button
                  type="button"
                  aria-pressed={i === gi}
                  onClick={() => {
                    setGi(i);
                    setSec(0);
                  }}
                >
                  <strong>{kisaAd(x)}</strong>
                  <small>{tl7(x.satirlar[0].fiyat)}’den</small>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {OZELLIKLER.map((o, oi) => (
            <tr key={o}>
              <th scope="row">{o}</th>
              {sb.gruplar.map((x, i) => (
                <td key={x.id} className={i === gi ? s.sutunSecili : ""}>
                  {x.dahil[oi] ? (
                    <span className={s.tik} aria-label="dahil">
                      ✓
                    </span>
                  ) : (
                    <span className={s.tire} aria-label="dahil değil">
                      –
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className={s.alt}>
        <p className={s.altBaslik}>
          {g.ad} · {g.pt ? "Kaç ders?" : "Ne kadar süre?"}
        </p>
        <Sureler
          g={g}
          ad={`c-${sb.id}`}
          sec={Math.min(sec, g.satirlar.length - 1)}
          setSec={setSec}
        />
        <SatinAl />
      </div>
    </div>
  );
}

/* D · Sekmeli tek kart: üstte Public | Public + App | PT'li; altta tek kart */
function Sekmeli({ sb }: { sb: SubeVeri }) {
  const [gi, setGi] = useState(0);
  const [sec, setSec] = useState(0);
  const g = sb.gruplar[gi];
  return (
    <div>
      <div className={s.sekmeler} role="tablist">
        {sb.gruplar.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={i === gi}
            className={i === gi ? s.sekmeSecili : ""}
            onClick={() => {
              setGi(i);
              setSec(0);
            }}
          >
            {x.ad}
          </button>
        ))}
      </div>
      <div className={s.kart} role="tabpanel">
        <div className={s.kartUst}>
          <h3>{g.ad}</h3>
          <p>{g.kisa}</p>
        </div>
        <Liste g={g} />
        <Sureler
          g={g}
          ad={`d-${sb.id}`}
          sec={Math.min(sec, g.satirlar.length - 1)}
          setSec={setSec}
        />
        <SatinAl />
      </div>
    </div>
  );
}

/* E · Açılır liste: üç satır (ad, kısa tanım, ₺…'den); dokununca açılır */
function Acilir({ sb }: { sb: SubeVeri }) {
  const [acik, setAcik] = useState(0);
  const [sec, setSec] = useState<number[]>(sb.gruplar.map(() => 0));
  return (
    <div className={s.acilirlar}>
      {sb.gruplar.map((g, i) => (
        <div
          key={g.id}
          className={`${s.kart} ${s.acilir} ${i === acik ? s.acik : ""}`}
        >
          <button
            type="button"
            className={s.acilirBas}
            aria-expanded={i === acik}
            onClick={() => setAcik(i === acik ? -1 : i)}
          >
            <span>
              <strong>{g.ad}</strong>
              <small>{g.kisa}</small>
            </span>
            <b>{tl7(g.satirlar[0].fiyat)}’den</b>
            <i aria-hidden="true">{i === acik ? "−" : "+"}</i>
          </button>
          {i === acik && (
            <div className={s.acilirIc}>
              <Liste g={g} />
              <Sureler
                g={g}
                ad={`e-${sb.id}-${g.id}`}
                sec={sec[i]}
                setSec={(v) => setSec(sec.map((x, k) => (k === i ? v : x)))}
              />
              <SatinAl />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const SECENEKLER = [
  {
    harf: "A",
    ad: "Şu anki · yana kaydırmalı kartlar",
    not: "Şube sayfasında yayında olan düzen.",
    C: ({ sb }: { sb: SubeVeri }) => <Paketler sb={sb} />,
  },
  {
    harf: "B",
    ad: "Adım adım seçim",
    not: "Gizli teklif linklerindeki düzen: tür → süre → özet kart.",
    C: ({ sb }: { sb: SubeVeri }) => <PaketSecici subeler={[sb]} />,
  },
  {
    harf: "C",
    ad: "Kıyas tablosu",
    not: "Üç paket yan yana, farklar tek bakışta; sütuna dokununca seçilir.",
    C: KiyasTablosu,
  },
  {
    harf: "D",
    ad: "Sekmeli tek kart",
    not: "Üstte üç sekme, altta tek kart; ekranda hep bir paket.",
    C: Sekmeli,
  },
  {
    harf: "E",
    ad: "Açılır liste",
    not: "Üç kısa satır; dokununca içi açılır.",
    C: Acilir,
  },
];

export function PaketSecenekleri() {
  const [id, setId] = useState<SubeId>("tower");
  const sb = SUBELER[id];
  return (
    <main
      className={`${st.sayfa} ${id === "tower" ? st.temaTower : st.temaRedzone}`}
    >
      <div className={s.ust}>
        <p className={st.ustEtiket}>ÖNİZLEME · YALNIZ SENİN İÇİN</p>
        <h1 className={s.ustBaslik}>Paket bölümü için seçenekler</h1>
        <p className={s.ustNot}>
          Şube sayfasındaki &ldquo;Paketini seç, bugün başla.&rdquo; bölümü.
          Harfini söylemen yeter.
        </p>
        <div className={s.sube} role="group" aria-label="Şube">
          {(["tower", "redzone"] as SubeId[]).map((x) => (
            <button
              key={x}
              type="button"
              aria-pressed={x === id}
              className={x === id ? s.subeSecili : ""}
              onClick={() => setId(x)}
            >
              {SUBELER[x].ad}
            </button>
          ))}
        </div>
      </div>
      {SECENEKLER.map(({ harf, ad, not, C }) => (
        <section
          key={harf + id}
          className={`${st.bolum} ${s.secenek}`}
          aria-labelledby={`s-${harf}`}
        >
          <div className={s.secenekUst}>
            <span className={s.harf}>{harf}</span>
            <div>
              <h2 id={`s-${harf}`}>{ad}</h2>
              <p>{not}</p>
            </div>
          </div>
          <C sb={sb} />
        </section>
      ))}
    </main>
  );
}
