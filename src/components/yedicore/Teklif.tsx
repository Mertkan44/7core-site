// Gizli teklif sayfaları (/teklif/...) · 18 Aralık, Salim (Ayberk'in ses kaydı): satışçı müşteriye yalnız
// bir teklif türünü gönderebilsin; üstte iki stüdyo kısaca, altında yalnız o paketler, sayfadan başka yere gidilmesin.
// Sitede bu sayfalara bağlantı yok, arama motorlarına kapalı. Sayfada dışarı çıkan bağlantı yok (harita hariç).
import { SUBELER, SUBE_SIRASI } from "@/data/yedicore-satis";
import { PaketSecici } from "./PaketSecici";
import { HeroVideo } from "./HeroVideo";
import s from "./Satis.module.css";

export const TEKLIFLER = {
  pt: {
    turler: ["pt"],
    etiket: "PT'Lİ PAKETLER",
    baslik: "Koçunla birebir.",
    metin: "Antrenmanda koçun yanında: formunu düzeltir, programını yazar, her hafta güncel tutar.",
    arka: null,
    ekranlar: [],
  },
  ptsiz: {
    turler: ["pub", "app"],
    etiket: "ÜYELİK PAKETLERİ",
    baslik: "Kendi temponda çalış.",
    metin: "Stüdyoyu kendi programınla kullan ya da koçundan kişiye özel programı Kaslı Filozof uygulamasında al.",
    arka: "/gorsel/7core/redzone-13.webp", // geniş açı salon (tower-5 dikeydi, genişte fazla büyüyordu)
    ekranlar: [], // Mertkan: "kendi temponda çalış olanda telefon ekranı kalksın"
  },
  public: {
    turler: ["pub"],
    etiket: "PUBLIC ÜYELİK",
    baslik: "Gel, kendi programınla çalış.",
    metin: "Stüdyo senin: istediğin gün gel, kendi programınla antrenman yap.",
    arka: "/gorsel/7core/redzone-12.webp",
    ekranlar: [],
  },
  app: {
    turler: ["app"],
    etiket: "PUBLIC + APP",
    baslik: "Programın cebinde.",
    metin: "Stüdyo ve koçundan kişiye özel program, öğün önerileri ve haftalık kontrol: hepsi Kaslı Filozof uygulamasında.",
    arka: "/gorsel/7core/redzone-11.webp",
    ekranlar: ["/gorsel/ekran/02-antrenman.webp", "/gorsel/ekran/07-beslenme.webp"],
  },
} as const;
export type TeklifId = keyof typeof TEKLIFLER;
// Hero (Mertkan: "ptsiz, public ve app için de hero içeriğini özelleştir"): PT'de koçlu video; Public'te boş salon
// ("salon senin"); PT'siz ve App'te salon + uygulamanın gerçek ekranları telefon çerçevesinde. arka: null → video.

export function TeklifSayfa({ id }: { id: TeklifId }) {
  const t = TEKLIFLER[id];
  const subeler = SUBE_SIRASI.map((x) => SUBELER[x]);
  return (
    <div className={`${s.sayfa} ${s.temaRedzone}`}>
      {/* Ana sayfa hero'su ile aynı dil (Mertkan: bölünmüş iki fotoğraf "iğrenç"); stüdyo fotoğrafları seçicide. */}
      <section className={`${s.hero} ${s.heroTeklif} ${t.ekranlar.length ? s.heroUyg : ""} ${t.arka ? s.heroKoyu : ""}`} aria-labelledby="teklif-baslik">
        {t.arka ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={s.heroVideo} src={t.arka} alt="" aria-hidden="true" />
        ) : (
          <HeroVideo />
        )}
        <div className={s.heroGolge} aria-hidden="true" />
        <header className={s.ustSerit}>
          <span className={s.logo}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/gorsel/7core/logo-beyaz.webp" alt="7CORE" width={400} height={143} />
          </span>
        </header>
        <div className={s.heroMetin}>
          <p className={s.teklifEtiket}>{t.etiket}</p>
          <h1 id="teklif-baslik">{t.baslik}</h1>
          <p className={s.teklifMetin}>{t.metin}</p>
          <a href="#paketler" className={s.dugmeKirmizi}>
            Paketini seç
          </a>
        </div>
        {t.ekranlar.length > 0 && (
          <div className={`${s.telefonlar} ${t.ekranlar.length > 1 ? s.telIki : ""}`} aria-label="Kaslı Filozof uygulamasından ekranlar">
            {t.ekranlar.map((e) => (
              <span key={e} className={s.tel}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={s.telEkran} src={e} alt="" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={s.telCerceve} src="/gorsel/telefon/cerceve.webp" alt="" />
              </span>
            ))}
          </div>
        )}
      </section>

      <section id="paketler" className={`${s.bolum} ${s.paketBolum}`} aria-label="Paketini seç">
        <PaketSecici subeler={subeler} turler={[...t.turler]} />
      </section>

      <footer className={s.altbilgi}>
        <span className={s.logo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/gorsel/7core/logo-beyaz.webp" alt="7CORE" width={400} height={143} />
        </span>
        <div className={s.altSubeler}>
          {subeler.map((sb) => (
            <div key={sb.id}>
              <p className={s.altAdDuz}>7CORE {sb.ad}</p>
              <p>{sb.adres}</p>
              <p>{sb.saat}</p>
            </div>
          ))}
        </div>
        <p className={s.altKucuk}>© 2026 7CORE Fitness · Bursa</p>
      </footer>
    </div>
  );
}
