import type { MetadataRoute } from "next";
import { localePath } from "@/lib/i18n";
import { ateliers } from "@/lib/locations";
import { site } from "@/lib/site";

/** Every page in both languages, each entry carrying its hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/ateliere", "/servicii", "/despre", ...ateliers.map((a) => `/ateliere/${a.slug}`)];
  const abs = (p: string) => new URL(p, site.url).toString();
  const now = new Date();
  return paths.flatMap((path) =>
    (["ro", "en"] as const).map((locale) => ({
      url: abs(localePath(locale, path)),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path.startsWith("/ateliere/") ? 0.8 : 0.7,
      alternates: { languages: { "ro-RO": abs(localePath("ro", path)), en: abs(localePath("en", path)) } },
    })),
  );
}
