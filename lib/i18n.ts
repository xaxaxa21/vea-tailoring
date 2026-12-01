/**
 * Two languages. Romanian is the default and lives at the root (/ateliere);
 * English is prefixed (/en/ateliere). Slugs are shared so the language switch
 * keeps the visitor on the same page. proxy.ts maps the unprefixed URLs to /ro.
 */
export const locales = ["ro", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ro";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const localeNames: Record<Locale, { name: string; short: string }> = {
  ro: { name: "Română", short: "RO" },
  en: { name: "English", short: "EN" },
};

/** BCP 47 for <html lang>, hreflang and JSON-LD inLanguage. */
export const htmlLang: Record<Locale, string> = { ro: "ro-RO", en: "en" };
export const ogLocale: Record<Locale, string> = { ro: "ro_RO", en: "en_US" };

/** Public path of a Romanian path ("/ateliere/titan") in `locale`. */
export function localePath(locale: Locale, path: string): string {
  if (!path.startsWith("/")) return path;
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** "/en/ateliere" -> "/ateliere". */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  if (first && isLocale(first)) return `/${rest.join("/")}`.replace(/\/$/, "") || "/";
  return pathname || "/";
}

/** hreflang map for Next metadata `alternates.languages`. */
export function languageAlternates(path: string) {
  return {
    "ro-RO": localePath("ro", path),
    en: localePath("en", path),
    "x-default": localePath("ro", path),
  };
}
