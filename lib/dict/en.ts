import type { Dict } from "./ro";

/** English copy for expats and visitors in Bucharest. Same shape as ro.ts. */
const en: Dict = {
  meta: {
    siteTitle: "VEA Tailors — premium tailoring & alterations in Bucharest",
    siteDescription:
      "12 VEA tailor shops across Bucharest and Ilfov. Alterations, suits, evening and bridal wear, made-to-measure, for over 15 years. Find your nearest tailor.",
    keywords: [
      "tailor Bucharest",
      "clothing alterations Bucharest",
      "tailor near me Bucharest",
      "suit alterations Bucharest",
      "trouser hemming Bucharest",
      "bridal alterations Bucharest",
      "made to measure Bucharest",
      "English speaking tailor Bucharest",
      "dry cleaning Bucharest Titan",
    ],
    atelierTitle: (name: string) => `Tailor at ${name}, Bucharest — alterations & tailoring`,
    atelierDescription: (name: string, area: string) =>
      `VEA tailor shop at ${name}${area !== name ? ` (${area})` : ""}: alterations, suits and dresses by tailors with 15+ years of experience. Call +40 766 645 594.`,
    ateliersTitle: "VEA tailor shops in Bucharest & Ilfov — all locations",
    ateliersDescription:
      "All 12 VEA tailor shops: Titan, Pantelimon, Vitan, Tei, Pallady, Popești-Leordeni and more. Some add dry cleaning, haberdashery or embroidery. Find the one closest to you.",
    servicesTitle: "Tailoring & alteration services in Bucharest",
    servicesDescription:
      "Alterations, hemming, suit adjustments, evening and bridal wear, made-to-measure, zips and repairs. In 12 shops across Bucharest, some with dry cleaning.",
    aboutTitle: "The VEA story — 15 years of tailoring in Bucharest",
    aboutDescription: "For over 15 years VEA has tailored for everyday Bucharest. We measure twice. We cut once.",
  },
  nav: {
    home: "Home",
    ateliers: "Locations",
    services: "Services",
    about: "Our story",
    finder: "Find a tailor",
    call: "Call now",
    menu: "Menu",
    close: "Close",
    language: "Language",
    skip: "Skip to content",
  },
  common: {
    eyebrowSince: "Tailoring & alterations · 15+ years",
    callUs: "Call us",
    directions: "Directions",
    viewAtelier: "View shop",
    allAteliers: "All locations",
    kmAway: (km: string) => `~${km} km`,
    straightLine: "as the crow flies",
    approxNote: "Approximate location — call for the exact address.",
    hoursUnknown: "Hours: call to confirm",
    scroll: "Scroll",
    backHome: "Back home",
  },
  hero: {
    eyebrow: "Bucharest · Ilfov · 12 shops",
    titleA: "Cut",
    titleB: "for you.",
    lead:
      "Alterations, adjustments and made-to-measure by tailors with over 15 years of scissors in hand. Twelve shops, one golden thread.",
    ctaPrimary: "Find your nearest tailor",
    ctaSecondary: "Call",
    badge: "We measure twice. We cut once.",
  },
  manifesto: {
    eyebrow: "Manifesto",
    text:
      "We are not the tailor around the corner. We are twelve corners of Bucharest, with the same steady hands and the same golden thread. A straight hem, a jacket that falls just right, a dress that holds you through your night. We measure twice. We cut once.",
  },
  finder: {
    eyebrow: "Your tailor",
    titleA: "Closest to you,",
    titleB: "one thread away.",
    lead: "Type your address. We'll show you the nearest VEA tailor in seconds.",
    label: "Your address",
    placeholder: "E.g. Str. Jilavei 3, Titan, Popești…",
    useLocation: "Use my location",
    locating: "Locating you…",
    searching: "Searching…",
    noResults: "No address found. Try the street and the city.",
    geoDenied: "Location access was not granted. Type your address instead.",
    error: "Search failed just now. Please try again.",
    resultsFor: "Closest to",
    nearest: "Closest",
    suggestionsHint: "Suggestions in Romania",
    clear: "Clear",
    yourLocation: "Your location",
    privacy: "Your address is only used to work out the distance. We don't store it.",
    filterStep: "1. What do you need?",
    addressStep: "2. Where are you?",
    filters: { all: "Tailoring & alterations", curatatorie: "+ Dry cleaning", complet: "Every service" },
    filterSub: { all: "Every shop", curatatorie: "Tailoring + dry cleaning", complet: "Tailoring + dry cleaning + haberdashery" },
    explain: "Every VEA shop does tailoring and alterations. Some add extra services: dry cleaning, haberdashery or embroidery.",
    count: (n: number) => (n === 1 ? "1 shop" : `${n} shops`),
    filteredBy: "Filter",
    found: (n: number) => (n === 1 ? "Done! We found 1 shop near you." : `Done! We found ${n} shops near you.`),
    seeResults: "See results",
  },
  services: {
    eyebrow: "What we do",
    titleA: "An old craft,",
    titleB: "a new standard.",
    lead: "Every garment goes through the same careful hands, in any of our 12 shops.",
    cta: "All services",
    items: {
      retusuri: {
        title: "Alterations & adjustments",
        text: "Hems, waists, sleeves, taking in. The clothes you own, brought to your measure.",
        points: ["Trouser and skirt hems", "Waist and hip adjustments", "Sleeve shortening", "Taking in and letting out"],
      },
      costume: {
        title: "Suits & jackets",
        text: "The shoulder line, the sleeve length, the trouser break. The details that make a suit look expensive.",
        points: ["Jacket waist suppression", "Sleeves to the cuff", "Trousers to the shoe", "Relined jackets"],
      },
      rochii: {
        title: "Evening & bridal",
        text: "For the nights that matter. Fine adjustments on delicate fabrics, with fittings until it's perfect.",
        points: ["Bodice adjustments", "Hems for your heels", "Straps and necklines", "Silk, lace, tulle"],
      },
      comanda: {
        title: "Made to measure",
        text: "From measurements to the finished piece. Cut for you, not for a pattern.",
        points: ["Full measurements", "Fabric selection", "Interim fittings", "Hand finishing"],
      },
      reparatii: {
        title: "Zips, buttons & repairs",
        text: "New zips, buttons sewn to last, tears mended discreetly. Good clothes deserve a second life.",
        points: ["Zip replacement", "Buttons and buttonholes", "Invisible mending", "Patches and reinforcement"],
      },
    },
  },
  addons: {
    base: { name: "Tailoring & alterations", text: "In every VEA shop." },
    curatatorie: { name: "Dry cleaning", text: "Dry cleaning for suits, dresses and coats, next to the tailor." },
    mercerie: { name: "Haberdashery", text: "Thread, buttons, zips and sewing essentials to take home." },
    broderie: { name: "Embroidery", text: "Monograms and embroidery on clothes and textiles." },
    titleA: "Extra services,",
    titleB: "in selected shops.",
    lead: "Every shop does tailoring and alterations. Some add extras, so one trip sorts everything.",
    availableAt: "Available at",
    faqQ: "Do all VEA shops offer dry cleaning?",
    faqA: (names: string) =>
      `No. Every shop does tailoring and alterations; dry cleaning is available at ${names}. In the search on the home page choose "+ Dry cleaning" and we'll show you the closest one.`,
  },
  process: {
    eyebrow: "How we work",
    titleA: "Four gestures,",
    titleB: "one perfect cut.",
    steps: [
      { title: "Measure", text: "We listen to what you want, then we measure. Twice." },
      { title: "Cut", text: "Chalk, pattern, shears. One cut, a sure one." },
      { title: "Sew", text: "Clean seams, the right thread, finishes you won't see." },
      { title: "Fit", text: "You try it on, we adjust. It only leaves when it falls just right." },
    ],
  },
  ateliersSection: {
    eyebrow: "The VEA map",
    titleA: "12 shops.",
    titleB: "One standard.",
    lead: "East Bucharest is home: Titan, Pantelimon, Vitan, Dristor, Pallady, Tei and Popești-Leordeni.",
  },
  numbers: {
    items: [
      { value: 15, suffix: "+", label: "years of tailoring" },
      { value: 12, suffix: "", label: "shops in Bucharest & Ilfov" },
      { value: 4.8, suffix: "★", label: "average Google rating" },
    ],
  },
  faq: {
    eyebrow: "Questions",
    titleA: "Good to know",
    titleB: "before your fitting.",
    items: [
      {
        q: "Do I need an appointment for an alteration?",
        a: "For simple alterations you can walk into any VEA shop. For made-to-measure and occasion dresses we recommend calling ahead on +40 766 645 594.",
      },
      {
        q: "How long does an alteration take?",
        a: "It depends on the job and the fabric. We give you the exact date when you drop it off, before we start.",
      },
      {
        q: "How much does it cost?",
        a: "The price depends on the job and the fabric. You get it at the shop before we start, with no surprises.",
      },
      {
        q: "Do you work on bridal and evening dresses?",
        a: "Yes. We make fine adjustments on silk, lace and tulle, with fittings until the dress falls perfectly.",
      },
      {
        q: "Which VEA tailor is closest to me?",
        a: "Type your address into the search on the home page and we'll instantly show the closest shops, with distance and directions.",
      },
    ],
  },
  cta: {
    eyebrow: "Come for a fitting",
    titleA: "Your clothes deserve",
    titleB: "a proper cut.",
    lead: "Call the main number or your shop directly.",
    find: "Find a tailor",
  },
  footer: {
    tagline: "Premium tailoring & alterations in Bucharest and Ilfov, for over 15 years.",
    pages: "Pages",
    ateliers: "Locations",
    contact: "Contact",
    rights: "All rights reserved.",
  },
  atelierPage: {
    eyebrow: "VEA tailor shop",
    lead: (area: string) =>
      `Tailoring and alterations in ${area}. The same steady hands and the same standard as every VEA shop.`,
    whereTitle: "Where to find us",
    servicesHere: "What we do here",
    nearbyTitle: "Other shops nearby",
    callThis: "Call about this shop",
    mapLabel: "This shop's position on the VEA map",
    addonsHere: "Also here",
    gmaps: "On Google Maps",
    labels: { area: "Area", address: "Address", hours: "Hours", phone: "Phone" },
  },
  ateliersPage: {
    eyebrow: "Locations",
    titleA: "Every VEA",
    titleB: "tailor shop.",
    lead: "Pick the shop in your neighbourhood, or search your address to find the closest one.",
  },
  servicesPage: {
    eyebrow: "Services",
    titleA: "Everything about",
    titleB: "the cut.",
    lead: "From a quick hem to a piece cut from scratch. You get the price and the date at the shop, before we start.",
  },
  aboutPage: {
    eyebrow: "Our story",
    titleA: "15 years of",
    titleB: "golden thread.",
    lead: "We started with one sewing machine and one promise: people's clothes should fall the way they should. Today we are 12 shops.",
    chapters: [
      {
        title: "The hands",
        text: "Tailoring is a craft of patience. Our people work with chalk, needle and an eye trained by years of fittings.",
      },
      {
        title: "The neighbourhoods",
        text: "We grew close to our clients: in markets, in shopping centres, on the streets you walk every day. Titan, Pantelimon, Vitan, Dristor, Tei, Popești.",
      },
      {
        title: "The standard",
        text: "Whichever shop you choose, you get the same care. We measure twice, cut once, and fit until it's perfect.",
      },
    ],
  },
  notFound: {
    title: "The thread snapped here.",
    text: "This page doesn't exist. Let's head back to something cut properly.",
  },
};

export default en;
