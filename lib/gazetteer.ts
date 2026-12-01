/**
 * Instant, offline suggestions for the neighbourhoods VEA serves, shown before
 * the remote geocoder answers (and when it is down). Approximate centres.
 */
export type Place = { id: string; label: string; sub: string; lat: number; lng: number; source: "local" | "remote" };

const raw: [string, string, number, number][] = [
  ["Titan", "Sector 3, București", 44.4256, 26.1694],
  ["Pantelimon", "Sector 2, București", 44.444, 26.183],
  ["Vitan", "Sector 3, București", 44.414, 26.135],
  ["Dristor", "Sector 3, București", 44.418, 26.143],
  ["Balta Albă", "Sector 3, București", 44.418, 26.158],
  ["Berceni", "Sector 4, București", 44.383, 26.124],
  ["Tineretului", "Sector 4, București", 44.411, 26.104],
  ["Unirii", "Sector 3, București", 44.427, 26.103],
  ["Iancului", "Sector 2, București", 44.438, 26.144],
  ["Colentina", "Sector 2, București", 44.452, 26.145],
  ["Obor", "Sector 2, București", 44.45, 26.127],
  ["Floreasca", "Sector 1, București", 44.46, 26.1],
  ["Drumul Taberei", "Sector 6, București", 44.42, 26.03],
  ["Militari", "Sector 6, București", 44.435, 26.013],
  ["Rahova", "Sector 5, București", 44.4, 26.06],
  ["Popești-Leordeni", "Ilfov", 44.382, 26.166],
  ["Voluntari", "Ilfov", 44.49, 26.185],
  ["Cernica", "Ilfov", 44.42, 26.28],
  ["Bragadiru", "Ilfov", 44.371, 25.975],
  ["Pipera", "Voluntari, Ilfov", 44.51, 26.13],
];

export const neighbourhoods: Place[] = raw.map(([label, sub, lat, lng]) => ({
  id: `n-${label}`,
  label,
  sub,
  lat,
  lng,
  source: "local",
}));

/** Lowercase, strip diacritics and the usual Romanian street prefixes. */
export function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\b(str|strada|bd|bdul|bulevardul|sos|soseaua|calea|piata|p)\.?\s+/g, "")
    .trim();
}

export function localMatches(query: string, limit = 3) {
  const q = normalize(query);
  if (q.length < 2) return [];
  return neighbourhoods.filter((p) => normalize(p.label).startsWith(q) || normalize(p.label).includes(` ${q}`)).slice(0, limit);
}
