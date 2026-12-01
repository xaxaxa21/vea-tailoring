/**
 * The VEA ateliers. Street addresses and Google Maps listing names come from
 * the business (2026-12-01). Coordinates were geocoded from those addresses
 * (OpenStreetMap); for Piața Delfinului and Piața Vitan the market itself was
 * used, because the house number did not resolve.
 *
 * Every atelier does croitorie & retușuri. Some add services on top
 * (`addons`): curățătorie (dry cleaning), mercerie (haberdashery), broderie
 * (embroidery). The finder filters on these.
 *
 * Phones, ratings and Google place ids come from the Google listings (same
 * date). Gemeni (Vasile Lascăr 111) has no place id yet.
 *
 * Opening hours are unknown (the listings only showed today's closing time), so `hours` stays null and pages ask visitors to
 * call instead of inventing a schedule.
 */
export const addonIds = ["curatatorie", "mercerie", "broderie"] as const;
export type Addon = (typeof addonIds)[number];

export type Atelier = {
  slug: string;
  name: string;
  /** Short label used on pins and chips. */
  short: string;
  /** Exact name of the Google Maps listing (NAP consistency for local SEO). */
  gmapsName: string;
  /** The atelier's own number, as on its Google listing (two numbers are in use across the network). */
  phone: string;
  /** Google rating snapshot (2026-12-01, from the listings). Refresh before launch / periodically. */
  rating: { value: number; count: number };
  /** Google Maps feature id of the listing, so directions open the exact place. Null if unknown. */
  placeFid: string | null;
  area: string;
  sector: string;
  city: string;
  street: string;
  postalCode: string | null;
  lat: number;
  lng: number;
  addons: Addon[];
  hours: string | null;
  image: string;
};

export const ateliers: Atelier[] = [
  { slug: "titan", name: "Galeriile Titan", short: "Titan", gmapsName: "VEA Croitorie & Retusuri - Mercerie", phone: "0766 645 594", rating: { value: 4.4, count: 113 }, placeFid: "0x40b1ffb2b6c8e54f:0x63e9591d908346e", area: "Titan", sector: "Sector 3", city: "București", street: "Galeriile Titan, Str. Liviu Rebreanu 6", postalCode: "031784", lat: 44.42422, lng: 26.15936, addons: ["mercerie"], hours: null, image: "/images/vea-10.jpg" },
  { slug: "iosif-albu", name: "Iosif Albu", short: "Iosif Albu", gmapsName: "VEA Croitorie & Retușuri - Curățătorie", phone: "0760 618 812", rating: { value: 5.0, count: 186 }, placeFid: "0x40b1fdfb1520a1cb:0x925e3d4abda8922b", area: "Titan", sector: "Sector 3", city: "București", street: "Str. Col. Iosif Albu 62B", postalCode: "032531", lat: 44.41722, lng: 26.17749, addons: ["curatatorie"], hours: null, image: "/images/vea-03.jpg" },
  { slug: "domino-plaza", name: "Domino Plaza", short: "Domino", gmapsName: "VEA Croitorie & Retușuri", phone: "0766 645 594", rating: { value: 4.9, count: 85 }, placeFid: "0x40b1f992271de193:0xc1711ff8056f13e0", area: "Tei", sector: "Sector 2", city: "București", street: "Domino Plaza, Str. Maica Domnului 61-63", postalCode: "023722", lat: 44.46109, lng: 26.11925, addons: [], hours: null, image: "/images/vea-16.jpg" },
  { slug: "gura-ialomitei", name: "Gura Ialomiței", short: "Gura Ialomiței", gmapsName: "VEA Croitorie & Retușuri - Curățătorie - Mercerie - Broderie", phone: "0760 618 812", rating: { value: 4.9, count: 214 }, placeFid: "0x40b1fdd8861870f5:0x3735fcf512879b70", area: "Titan", sector: "Sector 3", city: "București", street: "Str. Gura Ialomiței 1", postalCode: "032591", lat: 44.4139, lng: 26.18413, addons: ["curatatorie", "mercerie", "broderie"], hours: null, image: "/images/vea-06.jpg" },
  { slug: "pallady", name: "Pallady", short: "Pallady", gmapsName: "VEA Croitorie & Retusuri", phone: "0766 645 594", rating: { value: 4.6, count: 113 }, placeFid: "0x40b1fd65e347e6ed:0x980f8faeeecc3b69", area: "Theodor Pallady", sector: "Sector 3", city: "București", street: "Str. Victor Brauner 29", postalCode: "032621", lat: 44.40801, lng: 26.19372, addons: [], hours: null, image: "/images/vea-19.jpg" },
  { slug: "piata-delfinului", name: "Piața Delfinului", short: "Delfinului", gmapsName: "VEA Croitorie & Retusuri", phone: "0766 645 594", rating: { value: 4.6, count: 72 }, placeFid: "0x40b1f94aaf2cd6c3:0xffa6bd7091e5d05", area: "Pantelimon", sector: "Sector 2", city: "București", street: "Aleea Dobrina 1-3, Piața Delfinului (exterior)", postalCode: "022251", lat: 44.44501, lng: 26.15875, addons: [], hours: null, image: "/images/vea-01.jpg" },
  { slug: "piata-vitan", name: "Piața Vitan", short: "Vitan", gmapsName: "VEA Croitorie & Retusuri", phone: "0766 645 594", rating: { value: 4.5, count: 59 }, placeFid: "0x40b1ff08fa4cb543:0x35abeefb513e2c58", area: "Vitan", sector: "Sector 3", city: "București", street: "Calea Vitan 7", postalCode: "021412", lat: 44.42343, lng: 26.12297, addons: [], hours: null, image: "/images/vea-13.jpg" },
  /* The business gave postal code 077160 (Popești-Leordeni) for this Bucharest street; left out until confirmed. */
  { slug: "trapezului", name: "Trapezului", short: "Trapezului", gmapsName: "VEA Croitorie - Curățătorie Trapezului", phone: "0766 645 594", rating: { value: 4.9, count: 154 }, placeFid: "0x40b1fd38ae16be51:0xe0a8599201ae08d7", area: "Trapezului", sector: "Sector 3", city: "București", street: "PM23, Str. Prevederii 13", postalCode: null, lat: 44.40892, lng: 26.171, addons: ["curatatorie"], hours: null, image: "/images/vea-17.jpg" },
  { slug: "popesti-leordeni", name: "Popești-Leordeni", short: "Popești", gmapsName: "VEA Croitorie & Retusuri - Curatatorie", phone: "0760 618 812", rating: { value: 4.8, count: 153 }, placeFid: "0x40b1fd7e0c7f1a61:0x3a6dc4e5214af5f2", area: "Popești-Leordeni", sector: "Ilfov", city: "Popești-Leordeni", street: "Str. Oituz 2", postalCode: "077160", lat: 44.36964, lng: 26.14543, addons: ["curatatorie"], hours: null, image: "/images/vea-15.jpg" },
  { slug: "minis", name: "Miniș", short: "Miniș", gmapsName: "VEA Croitorie & Retusuri", phone: "0766 645 594", rating: { value: 4.7, count: 47 }, placeFid: "0x40b1ffecdf474b81:0xba36ec0cb6927fd2", area: "Titan", sector: "Sector 3", city: "București", street: "Str. Miniș 5", postalCode: "032381", lat: 44.41416, lng: 26.1658, addons: [], hours: null, image: "/images/vea-11.jpg" },
  { slug: "ramnicu-valcea", name: "Râmnicu Vâlcea", short: "R. Vâlcea", gmapsName: "VEA Croitorie & Retusuri - Curatatorie", phone: "0766 645 594", rating: { value: 4.5, count: 8 }, placeFid: "0x40b1ffea32cd58cb:0xa8040189fe05690e", area: "Dristor", sector: "Sector 3", city: "București", street: "Str. Râmnicu Vâlcea 16", postalCode: "031808", lat: 44.41497, lng: 26.14089, addons: ["curatatorie"], hours: null, image: "/images/vea-09.jpg" },
  { slug: "piata-gemeni", name: "Piața Gemeni", short: "Gemeni", gmapsName: "VEA Croitorie & Retusuri", phone: "0766 645 594", rating: { value: 4.0, count: 12 }, placeFid: null, area: "Gemeni", sector: "Sector 3", city: "București", street: "Str. Vasile Lascăr 111", postalCode: "030167", lat: 44.4457, lng: 26.11101, addons: [], hours: null, image: "/images/vea-08.jpg" },
];

export const atelierBySlug = (slug: string) => ateliers.find((a) => a.slug === slug);

/* ---------- service filter ---------- */

/**
 * What the visitor needs. Every atelier offers the base service, so "all" is
 * every atelier; the others narrow to ateliers with the add-ons.
 *  all          croitorie & retușuri
 *  curatatorie  croitorie + curățătorie
 *  complet      croitorie + curățătorie + mercerie (the full set)
 */
export const serviceFilters = ["all", "curatatorie", "complet"] as const;
export type ServiceFilter = (typeof serviceFilters)[number];

export function matchesFilter(a: Atelier, filter: ServiceFilter) {
  if (filter === "curatatorie") return a.addons.includes("curatatorie");
  if (filter === "complet") return a.addons.includes("curatatorie") && a.addons.includes("mercerie");
  return true;
}

export const countFor = (filter: ServiceFilter) => ateliers.filter((a) => matchesFilter(a, filter)).length;
export const ateliersWith = (addon: Addon) => ateliers.filter((a) => a.addons.includes(addon));

/* ---------- geometry ---------- */

/** Great-circle distance in km. */
export function distanceKm(aLat: number, aLng: number, bLat: number, bLng: number) {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(bLat - aLat);
  const dLng = toRad(bLng - aLng);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function nearestAteliers(lat: number, lng: number, count = 3, exclude?: string, filter: ServiceFilter = "all") {
  return ateliers
    .filter((a) => a.slug !== exclude && matchesFilter(a, filter))
    .map((a) => ({ atelier: a, km: distanceKm(lat, lng, a.lat, a.lng) }))
    .sort((x, y) => x.km - y.km)
    .slice(0, count);
}

export const fullAddress = (a: Atelier) => `${a.street}, ${a.postalCode ? `${a.postalCode} ` : ""}${a.city}`;

/**
 * Directions to the atelier's exact Google listing (from the visitor's current
 * location). Falls back to a name + address search when the place id is unknown.
 */
export function directionsHref(a: Atelier) {
  const place = `${a.gmapsName}, ${fullAddress(a)}`;
  if (a.placeFid) {
    return `https://www.google.com/maps/dir//${encodeURIComponent(place)}/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s${a.placeFid}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}

/** "0760 618 812" -> "tel:+40760618812". */
export const telOf = (display: string) => `tel:+4${display.replace(/\D/g, "")}`;

/** Network-wide Google rating, weighted by review count. */
export const networkRating = (() => {
  const count = ateliers.reduce((n, a) => n + a.rating.count, 0);
  const value = ateliers.reduce((n, a) => n + a.rating.value * a.rating.count, 0) / count;
  return { value: Math.round(value * 10) / 10, count };
})();

/* Map projection: fit all pins into a 0..1 box with padding. */
const lats = ateliers.map((a) => a.lat);
const lngs = ateliers.map((a) => a.lng);
const bounds = {
  minLat: Math.min(...lats) - 0.012,
  maxLat: Math.max(...lats) + 0.012,
  minLng: Math.min(...lngs) - 0.02,
  maxLng: Math.max(...lngs) + 0.02,
};
export function project(lat: number, lng: number) {
  return {
    x: (lng - bounds.minLng) / (bounds.maxLng - bounds.minLng),
    y: 1 - (lat - bounds.minLat) / (bounds.maxLat - bounds.minLat),
  };
}
