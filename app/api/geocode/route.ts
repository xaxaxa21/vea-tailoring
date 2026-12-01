import { type NextRequest, NextResponse } from "next/server";

/**
 * Address autocomplete for the atelier finder, limited to Romania and biased
 * to Bucharest. Server-side proxy to Photon (OpenStreetMap data, no API key):
 * the visitor's browser never talks to a third party directly, results are
 * cached, and the provider can be swapped (e.g. Google Places with a key in
 * GEOCODER_PROVIDER / GOOGLE_PLACES_KEY later) without touching the UI.
 *
 * Nothing is stored. The query is only forwarded to the geocoder.
 */
type PhotonFeature = {
  geometry: { coordinates: [number, number] };
  properties: {
    osm_id?: number;
    osm_type?: string;
    name?: string;
    street?: string;
    housenumber?: string;
    district?: string;
    locality?: string;
    city?: string;
    county?: string;
    state?: string;
    postcode?: string;
    countrycode?: string;
    type?: string;
  };
};

const RO_BBOX = "20.2,43.6,29.8,48.3";

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") ?? "").trim();
  if (q.length < 3 || q.length > 140) return NextResponse.json({ results: [] });

  /*
   * Romanian street-type words ("str", "bd", "nr"...) confuse the geocoder's
   * matching ("str jilau 3" -> Ateneul Român). Stripped, "jilau 3" finds the
   * street. The visible label still shows the full official street name.
   */
  const stripped = q
    .replace(/(^|[\s,])(str|strada|bd|bdul|blvd|bulevardul|sos|șos|soseaua|șoseaua|calea|aleea|al|intr|intrarea|nr|numarul|numărul|bl|sc|ap)\.?(?=[\s,]|$)/gi, " ")
    .replace(/[\s,]+/g, " ")
    .trim();
  const query = stripped.length >= 3 ? stripped : q;

  const url = new URL("https://photon.komoot.io/api/");
  url.searchParams.set("q", query);
  for (const layer of ["house", "street", "locality", "district", "city"]) url.searchParams.append("layer", layer);
  url.searchParams.set("limit", "8");
  url.searchParams.set("lat", "44.43");
  url.searchParams.set("lon", "26.1");
  url.searchParams.set("bbox", RO_BBOX);

  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "VEA-Croitorie-Website/1.0 (atelier finder)" },
      next: { revalidate: 60 * 60 * 24 },
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) return NextResponse.json({ results: [], error: "upstream" }, { status: 502 });
    const data = (await res.json()) as { features?: PhotonFeature[] };

    const seen = new Set<string>();
    const results = (data.features ?? [])
      .filter((f) => (f.properties.countrycode ?? "").toUpperCase() === "RO")
      .map((f) => {
        const p = f.properties;
        const streetLine = p.street ? `${p.street}${p.housenumber ? ` ${p.housenumber}` : ""}` : null;
        const label = streetLine && p.name && p.name !== p.street ? `${p.name}, ${streetLine}` : streetLine ?? p.name ?? "";
        const town = p.city ?? p.locality ?? p.district;
        const sub = [p.district && p.district !== town ? p.district : null, town, p.county ?? p.state]
          .filter((v, i, all): v is string => Boolean(v) && all.indexOf(v) === i)
          .join(", ");
        return {
          id: `${p.osm_type ?? "x"}${p.osm_id ?? label}`,
          label,
          sub,
          lat: f.geometry.coordinates[1],
          lng: f.geometry.coordinates[0],
          source: "remote" as const,
        };
      })
      .filter((r) => {
        const key = `${r.label}|${r.sub}`;
        if (!r.label || seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .slice(0, 6);

    return NextResponse.json({ results }, { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } });
  } catch {
    return NextResponse.json({ results: [], error: "timeout" }, { status: 504 });
  }
}
