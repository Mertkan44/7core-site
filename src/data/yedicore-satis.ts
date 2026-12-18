// 7CORE satış sayfası (/ ve /tower, /redzone) · 18 Aralık 2026.
// Yapı ve metinler 7core-preview'dan (github.com/ceylanayberk/7core-preview, site/content.json).
// Fiyatlar: ekibin 18 Aralık listesi. Mertkan: "Tower'da PT'siz yok, Public de PT'li."
// Ödeme bağlantısı henüz yok: "Satın al" düğmesi şimdilik bir yere gitmez.

export type SubeId = "tower" | "redzone";

/** [etiket, fiyat TL, alt bilgi] */
export type Satir = { ad: string; fiyat: number; alt?: string };
// Paket adları (Mertkan): "Public kalsın, sonra Public + App, sonra PT'li".
export type Grup = { id: string; ad: string; pt: boolean; satirlar: Satir[]; kisa: string; dahil: boolean[] };

/** "Neler dahil" satırları · TASLAK (ekiple kesinleşecek). Grup.dahil bu sırayla. */
export const OZELLIKLER = [
  "Stüdyoda antrenman",
  "Koçundan kişiye özel program, Kaslı Filozof uygulamasında",
  "Hedefine göre öğün ve tarif önerileri",
  "Her hafta kontrol; programın sana göre güncellenir",
  "Antrenmanda birebir koç",
  "Form takibi ve düzeltme",
];

export type Foto = { src: string; alt: string; konum?: string } | null; // null: çekim gelecek, yer tutucu

export type SubeVeri = {
  id: SubeId;
  ad: string;
  slogan: string;
  kisa: string;
  yer: string;
  adres: string;
  saat: string;
  harita: string;
  koordinat: [number, number];
  kart: Foto;
  /** 7core.com.tr stüdyo kartı: kayan fotoğraflar ve uzun tanıtım */
  kartFotolar: { src: string; alt: string; konum?: string }[];
  tanitim: string;
  ust: Foto[];
  kareler: Foto[];
  olanaklar: { baslik: string; metin: string }[];
  gruplar: Grup[];
};

const tl = (n: number) => "₺" + Math.round(n).toLocaleString("tr-TR");
export { tl as tl7 };

const ay = (n: number) => (n === 12 ? "1 yıl" : `${n} ay`);
const uyelik = (liste: [number, number][]): Satir[] =>
  liste.map(([a, f]) => ({ ad: ay(a), fiyat: f, alt: a > 1 ? `aylık ${tl(f / a)}` : undefined }));
const ders = (liste: [number, number][]): Satir[] =>
  liste.map(([d, f]) => ({ ad: `${d} ders`, fiyat: f, alt: `ders başı ${tl(f / d)}` }));

const T = "/gorsel/7core/";

export const SUBELER: Record<SubeId, SubeVeri> = {
  tower: {
    id: "tower",
    ad: "Tower",
    slogan: "Şehrin zirvesinde çalış",
    kisa: "35. katta, şehre yukarıdan bakan ayrıcalıklı bir stüdyo.",
    yer: "Central Balat, 35. Kat",
    adres: "Central Balat, 35. Kat, Ahmet Yesevi Mah., Nilüfer / Bursa",
    saat: "Her gün 09:00 – 21:00",
    harita:
      "https://www.google.com/maps/search/?api=1&query=Central%20Balat%2C%20Nil%C3%BCfer%2C%20Bursa&query_place_id=ChIJvaABgGQTyhQR87tppJRakh8",
    koordinat: [40.2665734, 28.9470585],
    kart: { src: T + "tower-1.webp", alt: "Salim Meriç, Tower'ın 35. katında şehre bakan camın önünde bir üyeye hareketi anlatıyor." },
    kartFotolar: [
      { src: T + "tower-1.webp", alt: "Salim Meriç, Tower'ın 35. katında şehre bakan camın önünde bir üyeye hareketi anlatıyor." },
      { src: T + "tower-6.webp", alt: "Salim Meriç, Tower'da bir üyeye direnç bandıyla omuz hareketini çalıştırıyor.", konum: "72% 40%" },
      { src: T + "tower-2.webp", alt: "Salim Meriç, Tower'da bir üyeye ağırlık makinesinde eşlik ediyor.", konum: "42% 42%" },
      { src: T + "tower-4.webp", alt: "Salim Meriç, Tower'da bir üyenin omuz duruşunu eliyle düzeltiyor." },
      { src: T + "tower-5.webp", alt: "Tower'da gün ışığı alan dambıl rafı ve ayarlanabilir sehpalar." },
    ],
    tanitim:
      "Central Balat'ın 35. katında, Bursa'ya yukarıdan bakan ayrıcalıklı bir stüdyo. Plaza sakinliğinde, şehir manzarasına karşı; kalabalıktan uzak, sana ayrılmış bir antrenman.",
    ust: [
      { src: T + "tower-1.webp", alt: "Tower'ın 35. katında şehre bakan camın önünde antrenman." },
      { src: T + "tower-6.webp", alt: "Salim Meriç, Tower'da bir üyeye direnç bandıyla omuz hareketini çalıştırıyor.", konum: "76% 40%" },
      { src: T + "tower-2.webp", alt: "Salim Meriç, Tower'da bir üyeye ağırlık makinesinde eşlik ediyor." },
    ],
    kareler: [
      { src: T + "tower-5.webp", alt: "Tower'da gün ışığı alan dambıl rafı ve ayarlanabilir sehpalar." },
      { src: T + "tower-4.webp", alt: "Tower'da koç, üyenin duruşunu düzeltiyor." },
      { src: T + "tower-2.webp", alt: "Tower'da ağırlık makinesinde birebir antrenman." },
    ],
    olanaklar: [
      { baslik: "Koçunla ya da kendi başına", metin: "Birebir PT'de koçun formunu izler, planını her hafta günceller; Public'te stüdyoyu kendi programınla kullanırsın." },
      { baslik: "35. katta şehir manzarası", metin: "Central Balat'ın 35. katında, Bursa'ya yukarıdan bakan bir stüdyo." },
      { baslik: "Plaza sakinliği", metin: "Kalabalıktan uzak, sakin bir plaza katında; şehir manzarasına karşı antrenman." },
      { baslik: "Serbest ağırlık alanı", metin: "Gün ışığı alan dambıl rafı ve ayarlanabilir sehpalar." },
    ],
    gruplar: [
      // Mertkan (18 Aralık): Tower'da da artık Public (PT'siz) var; Public'te yalnız gelip spor yapılır.
      { id: "pub", ad: "Public", pt: false, kisa: "Gel, kendi programınla çalış", dahil: [true, false, false, false, false, false], satirlar: uyelik([[1, 12000], [3, 30000], [6, 54000]]) },
      // Listede "Public + APP: 16.000 TL" süresiz yazıyor; 1 aylık varsayıldı.
      { id: "app", ad: "Public + App", pt: false, kisa: "Stüdyo + Kaslı Filozof uygulaması", dahil: [true, true, true, true, false, false], satirlar: uyelik([[1, 16000], [3, 42000], [6, 75000], [12, 120000]]) },
      { id: "pt", ad: "PT'li", pt: true, kisa: "Koçunla birebir ders paketi", dahil: [true, true, true, true, true, true], satirlar: ders([[12, 48000], [24, 90000], [36, 126000], [48, 156000]]) },
    ],
  },
  redzone: {
    id: "redzone",
    ad: "Redzone",
    slogan: "Sınırlarını özgürce zorla",
    kisa: "Sınırlarını zorlamak isteyenlerin stüdyosu: özel seri aletler, hareketli bir ortam.",
    yer: "Turkuaz Plus Çarşı",
    adres: "Turkuaz Plus Çarşı, Sapanca Sk. No:4/1, Ahmet Yesevi Mah., Nilüfer / Bursa",
    saat: "Her gün 09:00 – 21:00",
    harita:
      "https://www.google.com/maps/search/?api=1&query=Turkuaz%20Plus%20%C3%87ar%C5%9F%C4%B1%2C%20Sapanca%20Sk.%20No%3A4%2F1%2C%20Nil%C3%BCfer%2C%20Bursa",
    koordinat: [40.2657654, 28.9401505],
    // Redzone fotoğrafları: Mertkan'ın Drive klasörü ("mertkan iletilecekler / Yeni klasör", DSCF3065–3101), 18 Aralık. Kart ve üstteki kayan fotoğraflar: Mertkan'ın sohbette gönderdiği 4 geniş kare (redzone-11..14).
    kart: { src: T + "redzone-11.webp", alt: "Redzone salonu: kırmızı ve beyaz ışık çizgili tavanın altında plaka yüklemeli aletler ve dambıl rafları." },
    kartFotolar: [{ src: T + "redzone-11.webp", alt: "Redzone salonu: kırmızı ve beyaz ışık çizgili tavanın altında plaka yüklemeli aletler ve dambıl rafları." }, { src: T + "redzone-12.webp", alt: "Redzone'da iki yanı makine istasyonlarıyla dizili uzun antrenman koridoru." }, { src: T + "redzone-13.webp", alt: "Redzone'da smith makinesi, dambıl rafı, sağlık topları ve kırmızı-siyah özel seri aletler." }, { src: T + "redzone-14.webp", alt: "Redzone'da aynalı duvarın önünde kırmızı-siyah plaka yüklemeli aletler." }],
    tanitim:
      "Kendini zorlamak isteyenlerin yeri. Turkuaz Plus Çarşı'da, hareketli ve özgür bir stüdyo: Redzone alanındaki özel seri aletlerle sınırlarını kendin belirlersin. İster koçunla birebir ister serbest; antrenmandan sonra çarşıdaki kafeler birkaç adım ötede.",
    ust: [{ src: T + "redzone-11.webp", alt: "Redzone salonu: kırmızı ve beyaz ışık çizgili tavanın altında plaka yüklemeli aletler ve dambıl rafları." }, { src: T + "redzone-12.webp", alt: "Redzone'da iki yanı makine istasyonlarıyla dizili uzun antrenman koridoru." }, { src: T + "redzone-13.webp", alt: "Redzone'da smith makinesi, dambıl rafı, sağlık topları ve kırmızı-siyah özel seri aletler." }, { src: T + "redzone-14.webp", alt: "Redzone'da aynalı duvarın önünde kırmızı-siyah plaka yüklemeli aletler." }],
    kareler: [{ src: T + "redzone-13.webp", alt: "Redzone'da smith makinesi, dambıl rafı, sağlık topları ve kırmızı-siyah özel seri aletler." }, { src: T + "redzone-12.webp", alt: "Redzone'da iki yanı makine istasyonlarıyla dizili uzun antrenman koridoru." }, { src: T + "redzone-14.webp", alt: "Redzone'da aynalı duvarın önünde kırmızı-siyah plaka yüklemeli aletler." }], // Mertkan'ın gönderdiği fotoğraflar (19 Ara),
    olanaklar: [
      { baslik: "Koçunla ya da serbest", metin: "Koçunla çalışırsan formunu izler, planını her hafta günceller; serbest çalışırsan stüdyoyu kendi programınla kullanırsın." },
      { baslik: "Özel seri aletler", metin: "Redzone dediğimiz alanda, kendini zorlaman için getirdiğimiz özel seri aletler var." },
      { baslik: "Turkuaz Plus Çarşı'da", metin: "Güzel bir çevrenin içinde, çarşının hemen yanında bir stüdyo." },
      { baslik: "Antrenmandan sonra", metin: "Starbucks, çarşıdaki kafeler ve dinlenme alanları birkaç adım ötede." },
    ],
    gruplar: [
      { id: "pub", ad: "Public", pt: false, kisa: "Gel, kendi programınla çalış", dahil: [true, false, false, false, false, false], satirlar: uyelik([[1, 6000], [3, 16000], [6, 30000], [12, 56000]]) },
      { id: "app", ad: "Public + App", pt: false, kisa: "Stüdyo + Kaslı Filozof uygulaması", dahil: [true, true, true, true, false, false], satirlar: uyelik([[1, 10000], [3, 27000], [6, 50000], [12, 92000]]) },
      { id: "pt", ad: "PT'li", pt: true, kisa: "Koçunla birebir ders paketi", dahil: [true, true, true, true, true, true], satirlar: ders([[12, 36000], [24, 66000], [36, 90000], [48, 108000]]) },
    ],
  },
};

export const SUBE_SIRASI: SubeId[] = ["tower", "redzone"];

/** "İki soruda öğren" · 7core-preview'daki decide bölümü. İki stüdyoda da üç paket var:
 *  1. soru paketi (pt / app / pub), 2. soru stüdyoyu seçer; sonuç o şubede o paketin kartına götürür. */
export const KARAR = {
  sorular: [
    {
      baslik: "Nasıl çalışmak istersin?",
      secenekler: [
        { ad: "Koçumla birebir", metin: "Antrenmanda koçum yanımda olsun, formumu düzeltsin.", paket: "pt" },
        { ad: "Kendi başıma, programım hazır olsun", metin: "Koçum programımı ve öğünlerimi uygulamaya yazsın, ben uygulayayım.", paket: "app" },
        { ad: "Sadece gelip çalışmak", metin: "Programım var; stüdyo yeter.", paket: "pub" },
      ],
    },
    {
      baslik: "Nasıl bir ortam istersin?",
      secenekler: [
        { ad: "Ayrıcalıklı ve sakin", metin: "35. katta, şehir manzarasına karşı, kalabalıktan uzak.", sonuc: "tower" as const },
        { ad: "Özgür ve zorlayıcı", metin: "Özel seri aletler, hareketli bir ortam; sınırlarımı zorlamak istiyorum.", sonuc: "redzone" as const },
      ],
    },
  ],
  sonuclar: {
    tower: { sube: "tower" as SubeId, metin: "Ayrıcalıklı ve sakin bir ortam: Central Balat'ın 35. katında, şehre yukarıdan bakarak çalışırsın." },
    redzone: { sube: "redzone" as SubeId, metin: "Kendini zorlamak isteyenlerin yeri: özel seri aletlerle, hareketli ve özgür bir ortamda çalışırsın." },
  },
};
