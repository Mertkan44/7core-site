import Link from "next/link";
import { SUBELER, SUBE_SIRASI, type SubeVeri } from "@/data/yedicore-satis";
import { KararTesti } from "./KararTesti";
import { UstDonen } from "./UstDonen";
import { Paketler } from "./Paketler";
import { Gorsel } from "./Gorsel";
import { KartFoto } from "./KartFoto";
import { HeroVideo } from "./HeroVideo";
import s from "./Satis.module.css";

const Ok = () => <span aria-hidden="true">→</span>;

function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className={s.logo} aria-label="7CORE ana sayfa">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/gorsel/7core/logo-beyaz.webp" alt="7CORE" width={400} height={143} />
    </Link>
  );
}

export function Altbilgi() {
  return (
    <footer className={s.altbilgi}>
      <Logo />
      <div className={s.altSubeler}>
        {SUBE_SIRASI.map((id) => {
          const sb = SUBELER[id];
          return (
            <div key={id}>
              <Link href={`/${id}`} className={s.altAd}>
                7CORE {sb.ad} <Ok />
              </Link>
              <p>{sb.adres}</p>
              <p>{sb.saat}</p>
            </div>
          );
        })}
      </div>
      <p className={s.altKucuk}>© 2026 7CORE Fitness · Bursa</p>
    </footer>
  );
}

const NE = ({ c }: { c: string }) => (
  <svg className={c} viewBox="0 0 12 12" aria-hidden="true" focusable="false">
    <path d="M3.5 8.5l5-5M4.5 3.5h4v4" />
  </svg>
);

// 7core.com.tr'deki stüdyo kartının birebir kopyası (18 Aralık 2026'da 393 px'te ölçüldü).
// Fark (Mertkan): düğme "Bize katıl" değil "Paketleri gör". (PT kutusu kalktı: iki stüdyoda da PT'li ve PT'siz var.)
function StudyoKart({ sb }: { sb: SubeVeri }) {
  return (
    <article className={s.kart}>
      <Link href={`/${sb.id}`} className={s.kartFotoLink} aria-label={`${sb.ad} paketleri`}>
        <KartFoto fotolar={sb.kartFotolar} sure={sb.id === "tower" ? 2500 : 3000} /* Mertkan: soldaki 2,5 sn, sağdaki 3 sn */ />
      </Link>
      <h3 className={s.kartBaslik}>
        {sb.slogan}: <span>{sb.ad}</span>
      </h3>
      <p className={s.kartMetin}>{sb.tanitim}</p>
      <div className={s.kartEylem}>
        <Link href={`/${sb.id}`} className={`${s.kartDugme} ${sb.id === "tower" ? s.dugmeTower : s.dugmeRedzone}`}>
          Paketleri gör
          <span className={s.ok}>
            <NE c={s.ne} />
          </span>
        </Link>
        <a href={sb.harita} target="_blank" rel="noopener noreferrer" className={s.haritaLink}>
          Haritada aç <NE c={s.neKucuk} />
        </a>
      </div>
    </article>
  );
}

export function SatisAna() {
  return (
    <div className={s.sayfa}>
      <section className={s.hero} aria-labelledby="hero-baslik">
        <HeroVideo />
        <div className={s.heroGolge} aria-hidden="true" />
        <header className={s.ustSerit}>
          <Logo />
        </header>
        <div className={s.heroMetin}>
          <h1 id="hero-baslik">
            Sana özel
            <br />
            <span className={s.kirmizi}>koç.</span>
          </h1>
          <p>
            Hedefine en uygun antrenman,
            <br />
            ayrıcalıklı programında.
          </p>
          <a href="#studyo" className={s.dugmeKirmizi}>
            Stüdyonu seç
          </a>
        </div>
      </section>

      <section id="studyo" className={s.studyoBolum} aria-labelledby="studyo-baslik">
        <div className={s.studyoUst}>
          <h2 id="studyo-baslik">Sana uygun stüdyoyu seç.</h2>
          <p>İki stüdyo da Balat&apos;ta, birbirine yürüme mesafesinde.</p>
        </div>
        <div className={s.studyoIzgara}>
          {SUBE_SIRASI.map((id) => (
            <StudyoKart key={id} sb={SUBELER[id]} />
          ))}
        </div>
      </section>

      <section className={s.kararBant} aria-label="Hangisi sana uygun">
        <KararTesti />
      </section>

      <Altbilgi />
    </div>
  );
}

export function SubeSayfa({ sb }: { sb: SubeVeri }) {
  const diger = SUBELER[sb.id === "tower" ? "redzone" : "tower"];
  const [enlem, boylam] = sb.koordinat;
  // Mertkan: Tower daha premium (altın vurgu, sakin), Redzone daha özgür ve zorlayıcı (kırmızı vurgu).
  return (
    <div className={`${s.sayfa} ${sb.id === "tower" ? s.temaTower : s.temaRedzone}`}>
      <section className={s.subeUst} aria-labelledby="sube-baslik">
        <UstDonen fotolar={sb.ust} />
        <div className={s.heroGolge} aria-hidden="true" />
        <header className={s.ustSerit}>
          <Logo />
          <Link href="/#studyo" className={s.geri}>
            ← Stüdyolar
          </Link>
        </header>
        <div className={s.subeUstMetin}>
          <p className={s.ustEtiketAcik}>{sb.slogan}</p>
          <h1 id="sube-baslik">7CORE {sb.ad}</h1>
          <p>{sb.yer}</p>
        </div>
      </section>

      <section id="paketler" className={`${s.bolum} ${s.paketBolum}`} aria-labelledby="paket-baslik">
        <p className={s.ustEtiket}>{"PAKETLER · PT'Lİ VE PT'SİZ"}</p>
        <h2 id="paket-baslik" className={s.baslik}>
          Paketini seç, bugün başla.
        </h2>
        <Paketler sb={sb} />
        <p className={s.not}>
          <strong>Deneme dersi:</strong> ücretli deneme dersimiz var; ücreti şubeye göre değişir.
        </p>
      </section>

      <section className={`${s.bolum} ${s.bant}`} aria-labelledby="olanak-baslik">
        <p className={s.ustEtiket}>ŞUBEDE NELER VAR</p>
        <h2 id="olanak-baslik" className={s.baslik}>
          {sb.ad}&apos;da seni neler bekliyor.
        </h2>
        <ol className={s.olanaklar}>
          {sb.olanaklar.map((o, i) => (
            <li key={o.baslik}>
              <span className={s.no}>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{o.baslik}</h3>
                <p>{o.metin}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.bolum} aria-labelledby="kare-baslik">
        <p className={s.ustEtiket}>KARELER</p>
        <h2 id="kare-baslik" className={s.baslik}>
          {sb.ad}&apos;dan kareler.
        </h2>
        <div className={s.kareler}>
          {sb.kareler.map((f, i) => (
            <Gorsel key={i} foto={f} className={s.kare} />
          ))}
        </div>
      </section>

      <section className={`${s.bolum} ${s.bant} ${s.konum}`} aria-labelledby="konum-baslik">
        <p className={s.ustEtiket}>KONUM</p>
        <h2 id="konum-baslik" className={s.baslik}>
          {sb.ad} nerede?
        </h2>
        <iframe
          className={s.harita}
          title={`7CORE ${sb.ad} haritada`}
          src={`https://www.google.com/maps?q=${enlem},${boylam}&z=16&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <p className={s.adres}>{sb.adres}</p>
        <p className={s.saat}>{sb.saat}</p>
        <a href={sb.harita} target="_blank" rel="noopener noreferrer" className={s.dugmeKoyu}>
          Yol tarifi al <span aria-hidden="true">↗</span>
        </a>
        <Link href={`/${diger.id}`} className={s.digerLink}>
          Diğer stüdyomuz: {diger.ad} <Ok />
        </Link>
      </section>

      <Altbilgi />
    </div>
  );
}
