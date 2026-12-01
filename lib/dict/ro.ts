/**
 * Romanian copy, the source language. en.ts must match this shape (type Dict).
 * Brand voice: calm, exact, a little proud. Short sentences. Tailor's vocabulary
 * (măsură, croială, cusătură, probă). No invented prices, hours or reviews.
 */
const ro = {
  meta: {
    siteTitle: "VEA Croitorie — croitorie și retușuri premium în București",
    siteDescription:
      "12 ateliere VEA în București și Ilfov. Retușuri, ajustări, costume, rochii de seară și croitorie la comandă, de peste 15 ani. Găsește atelierul cel mai apropiat.",
    keywords: [
      "croitorie București",
      "retușuri haine",
      "croitorie aproape de mine",
      "ajustări haine",
      "tiv pantaloni",
      "croitorie Titan",
      "croitorie Pantelimon",
      "croitorie Dristor",
      "curățătorie Titan",
      "croitorie Popești-Leordeni",
      "croitorie la comandă",
    ],
    atelierTitle: (name: string) => `Croitorie ${name}, București — retușuri și ajustări`,
    atelierDescription: (name: string, area: string) =>
      `Atelierul VEA ${name}${area !== name ? ` (${area})` : ""}: retușuri, ajustări, costume și rochii, făcute de croitori cu peste 15 ani de experiență. Sună la 0766 645 594.`,
    ateliersTitle: "Ateliere VEA în București și Ilfov — toate locațiile",
    ateliersDescription:
      "Toate cele 12 ateliere de croitorie VEA: Titan, Pantelimon, Vitan, Tei, Pallady, Popești-Leordeni și altele. Unele au și curățătorie, mercerie sau broderie. Găsește-l pe cel mai apropiat.",
    servicesTitle: "Servicii de croitorie și retușuri în București",
    servicesDescription:
      "Retușuri, tivuri, ajustări de costume, rochii de seară și mireasă, croitorie la comandă, fermoare și reparații. În 12 ateliere din București, unele cu curățătorie.",
    aboutTitle: "Povestea VEA — 15 ani de croitorie în București",
    aboutDescription:
      "De peste 15 ani, VEA croiește pentru Bucureștiul de zi cu zi. Măsurăm de două ori, tăiem o singură dată.",
  },
  nav: {
    home: "Acasă",
    ateliers: "Ateliere",
    services: "Servicii",
    about: "Povestea",
    finder: "Găsește atelierul",
    call: "Sună acum",
    menu: "Meniu",
    close: "Închide",
    language: "Limba",
    skip: "Sari la conținut",
  },
  common: {
    eyebrowSince: "Croitorie & retușuri · de peste 15 ani",
    callUs: "Sună-ne",
    directions: "Indicații",
    viewAtelier: "Vezi atelierul",
    allAteliers: "Toate atelierele",
    kmAway: (km: string) => `~${km} km`,
    straightLine: "în linie dreaptă",
    approxNote: "Locație aproximativă — sună pentru adresa exactă.",
    hoursUnknown: "Program: sună pentru confirmare",
    scroll: "Derulează",
    backHome: "Înapoi acasă",
  },
  hero: {
    eyebrow: "București · Ilfov · 12 ateliere",
    titleA: "Croit",
    titleB: "pe tine.",
    lead:
      "Retușuri, ajustări și croitorie la comandă, făcute de meșteri cu peste 15 ani de foarfecă în mână. Douăsprezece ateliere, același fir de aur.",
    ctaPrimary: "Găsește atelierul cel mai apropiat",
    ctaSecondary: "Sună",
    badge: "Măsurăm de două ori. Tăiem o singură dată.",
  },
  manifesto: {
    eyebrow: "Manifest",
    text:
      "Nu suntem croitoria de la colț. Suntem douăsprezece colțuri ale Bucureștiului, cu aceleași mâini sigure și același fir de aur. Un tiv drept, un sacou care cade perfect, o rochie care te ține în noaptea ta. Măsurăm de două ori. Tăiem o singură dată.",
  },
  finder: {
    eyebrow: "Atelierul tău",
    titleA: "Cel mai aproape de tine,",
    titleB: "la un fir distanță.",
    lead: "Scrie adresa ta. Îți arătăm atelierul VEA cel mai apropiat, în câteva secunde.",
    label: "Adresa ta",
    placeholder: "Ex.: Str. Jilavei 3, Titan, Popești…",
    useLocation: "Folosește locația mea",
    locating: "Te localizăm…",
    searching: "Căutăm adresa…",
    noResults: "Nicio adresă găsită. Încearcă strada și orașul.",
    geoDenied: "Nu am primit acces la locație. Scrie adresa în câmp.",
    error: "Căutarea nu a mers acum. Încearcă din nou.",
    resultsFor: "Cele mai apropiate de",
    nearest: "Cel mai aproape",
    suggestionsHint: "Sugestii din România",
    clear: "Șterge",
    yourLocation: "Locația ta",
    privacy: "Adresa e folosită doar pentru calculul distanței. Nu o salvăm.",
    filterStep: "1. Ce serviciu cauți?",
    addressStep: "2. Unde ești?",
    filters: { all: "Croitorie & retușuri", curatatorie: "+ Curățătorie", complet: "Toate serviciile" },
    filterSub: { all: "Toate atelierele", curatatorie: "Croitorie + curățătorie", complet: "Croitorie + curățătorie + mercerie" },
    explain: "Toate atelierele VEA fac croitorie și retușuri. Unele au și servicii în plus: curățătorie, mercerie sau broderie.",
    count: (n: number) => (n === 1 ? "1 atelier" : `${n} ateliere`),
    filteredBy: "Filtru",
    found: (n: number) => (n === 1 ? "Gata! Am găsit 1 atelier lângă tine." : `Gata! Am găsit ${n} ateliere lângă tine.`),
    seeResults: "Vezi rezultatele",
  },
  services: {
    eyebrow: "Ce facem",
    titleA: "Meserie veche,",
    titleB: "standard nou.",
    lead: "Fiecare haină trece prin aceleași mâini atente, în oricare dintre cele 12 ateliere.",
    cta: "Toate serviciile",
    items: {
      retusuri: {
        title: "Retușuri & ajustări",
        text: "Tivuri, talie, mâneci, strâmtări. Haina pe care o ai, adusă la măsura ta.",
        points: ["Tiv pantaloni și fuste", "Ajustare talie și șolduri", "Scurtare mâneci", "Strâmtare și lărgire"],
      },
      costume: {
        title: "Costume & sacouri",
        text: "Linia umerilor, lungimea mânecii, căderea pantalonului. Detaliile care fac un costum să arate scump.",
        points: ["Ajustare sacou pe talie", "Mâneci la manșetă", "Pantaloni pe pantof", "Căptușeli refăcute"],
      },
      rochii: {
        title: "Rochii de seară & mireasă",
        text: "Pentru serile care contează. Ajustări fine pe materiale delicate, cu probe până iese perfect.",
        points: ["Ajustări pe corset", "Tiv pe tocuri", "Bretele și decolteu", "Mătase, dantelă, tul"],
      },
      comanda: {
        title: "Croitorie la comandă",
        text: "De la măsuri la piesa finită. Croim pentru tine, nu pentru un tipar.",
        points: ["Măsurători complete", "Alegerea materialului", "Probe intermediare", "Finisaje de mână"],
      },
      reparatii: {
        title: "Fermoare, nasturi & reparații",
        text: "Fermoare noi, nasturi cusuți să țină, rupturi reparate discret. Hainele bune merită a doua viață.",
        points: ["Înlocuire fermoar", "Nasturi și butoniere", "Reparații invizibile", "Petice și întăriri"],
      },
    },
  },
  addons: {
    base: { name: "Croitorie & retușuri", text: "În toate atelierele VEA." },
    curatatorie: { name: "Curățătorie", text: "Curățătorie chimică pentru costume, rochii și paltoane, lângă croitorie." },
    mercerie: { name: "Mercerie", text: "Ațe, nasturi, fermoare și mărunțișuri de croitorie, de luat acasă." },
    broderie: { name: "Broderie", text: "Monograme și broderie pe haine și textile." },
    titleA: "Servicii în plus,",
    titleB: "în anumite ateliere.",
    lead: "Toate atelierele fac croitorie și retușuri. Unele au și extra, ca să rezolvi totul într-un singur drum.",
    availableAt: "Disponibil la",
    faqQ: "Toate atelierele VEA au curățătorie?",
    faqA: (names: string) =>
      `Nu. Toate atelierele fac croitorie și retușuri; curățătoria este disponibilă la ${names}. În căutarea de pe pagina principală alege „+ Curățătorie” și îți arătăm cel mai apropiat.`,
  },
  process: {
    eyebrow: "Cum lucrăm",
    titleA: "Patru gesturi,",
    titleB: "o singură croială.",
    steps: [
      { title: "Măsurăm", text: "Ascultăm ce vrei, apoi măsurăm. De două ori." },
      { title: "Croim", text: "Cretă, tipar, foarfecă. O singură tăietură, sigură." },
      { title: "Coasem", text: "Cusături curate, fir potrivit, finisaje care nu se văd." },
      { title: "Probăm", text: "Încerci, ajustăm. O lăsăm să plece doar când cade perfect." },
    ],
  },
  ateliersSection: {
    eyebrow: "Harta VEA",
    titleA: "12 ateliere.",
    titleB: "Un singur standard.",
    lead: "Estul Bucureștiului e acasă: Titan, Pantelimon, Vitan, Dristor, Pallady, Tei și Popești-Leordeni.",
  },
  numbers: {
    items: [
      { value: 15, suffix: "+", label: "ani de croitorie" },
      { value: 12, suffix: "", label: "ateliere în București și Ilfov" },
      { value: 4.8, suffix: "★", label: "notă medie pe Google" },
    ],
  },
  faq: {
    eyebrow: "Întrebări",
    titleA: "Bine de știut",
    titleB: "înainte de probă.",
    items: [
      {
        q: "Am nevoie de programare pentru un retuș?",
        a: "Pentru retușuri simple poți trece direct pe la oricare atelier VEA. Pentru croitorie la comandă și rochii de ocazie îți recomandăm să suni înainte la 0766 645 594.",
      },
      {
        q: "Cât durează un retuș?",
        a: "Depinde de lucrare și de material. Termenul exact ți-l spunem la predare, înainte să începem.",
      },
      {
        q: "Cât costă?",
        a: "Prețul depinde de lucrare și de material. Îl afli la atelier, înainte să lucrăm, fără surprize.",
      },
      {
        q: "Lucrați și cu rochii de mireasă sau de seară?",
        a: "Da. Facem ajustări fine pe mătase, dantelă și tul, cu probe până când rochia cade perfect.",
      },
      {
        q: "Care e cel mai apropiat atelier VEA de mine?",
        a: "Scrie adresa ta în căutarea de pe pagina principală și îți arătăm imediat cele mai apropiate ateliere, cu distanța și indicații.",
      },
    ],
  },
  cta: {
    eyebrow: "Hai la probă",
    titleA: "Haina ta merită",
    titleB: "o croială bună.",
    lead: "Sună la numărul central sau direct la atelierul tău.",
    find: "Găsește atelierul",
  },
  footer: {
    tagline: "Croitorie & retușuri premium în București și Ilfov, de peste 15 ani.",
    pages: "Pagini",
    ateliers: "Ateliere",
    contact: "Contact",
    rights: "Toate drepturile rezervate.",
  },
  atelierPage: {
    eyebrow: "Atelier VEA",
    lead: (area: string) =>
      `Croitorie și retușuri în zona ${area}. Aceleași mâini sigure și același standard ca în toate atelierele VEA.`,
    whereTitle: "Unde ne găsești",
    servicesHere: "Ce facem aici",
    nearbyTitle: "Alte ateliere aproape",
    callThis: "Sună pentru acest atelier",
    mapLabel: "Poziția atelierului pe harta VEA",
    addonsHere: "În plus, aici",
    gmaps: "Pe Google Maps",
    labels: { area: "Zona", address: "Adresă", hours: "Program", phone: "Telefon" },
  },
  ateliersPage: {
    eyebrow: "Locații",
    titleA: "Toate atelierele",
    titleB: "VEA.",
    lead: "Alege atelierul din cartierul tău sau caută adresa ta ca să-l găsești pe cel mai apropiat.",
  },
  servicesPage: {
    eyebrow: "Servicii",
    titleA: "Tot ce ține de",
    titleB: "croială.",
    lead: "De la un tiv rapid la o piesă croită de la zero. Prețul și termenul le afli la atelier, înainte să începem.",
  },
  aboutPage: {
    eyebrow: "Povestea",
    titleA: "15 ani de",
    titleB: "fir de aur.",
    lead: "Am început cu o mașină de cusut și o promisiune: hainele oamenilor să cadă cum trebuie. Astăzi suntem 12 ateliere.",
    chapters: [
      {
        title: "Mâinile",
        text: "Croitoria e o meserie de răbdare. Oamenii noștri lucrează cu creta, cu acul și cu ochiul format în ani de probe.",
      },
      {
        title: "Cartierele",
        text: "Am crescut aproape de clienți: în piețe, în centre comerciale, pe străzile pe care treci zilnic. Titan, Pantelimon, Vitan, Dristor, Tei, Popești.",
      },
      {
        title: "Standardul",
        text: "Oricare atelier ai alege, primești aceeași grijă. Măsurăm de două ori, tăiem o singură dată, probăm până iese perfect.",
      },
    ],
  },
  notFound: {
    title: "Firul s-a rupt aici.",
    text: "Pagina nu există. Hai înapoi, la ceva croit cum trebuie.",
  },
};

export type Dict = typeof ro;
export default ro;
