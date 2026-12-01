import type { Metadata } from "next";
import { type Locale, languageAlternates, localePath, ogLocale } from "@/lib/i18n";
import { type Atelier, ateliers } from "@/lib/locations";
import { site } from "@/lib/site";

/** Per-page metadata: localized title/description, canonical, hreflang, Open Graph. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  image = "/images/vea-02.jpg",
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const url = localePath(locale, path);
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: site.name,
      locale: ogLocale[locale],
      alternateLocale: [ogLocale[locale === "ro" ? "en" : "ro"]],
      images: [{ url: image, width: 1280, height: 720, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const abs = (path: string) => new URL(path, site.url).toString();

/** Organization: the brand that owns all ateliers. */
export function organizationLd(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": abs("/#org"),
    name: site.name,
    alternateName: site.legalName,
    url: abs(localePath(locale, "/")),
    telephone: site.phone,
    description,
    areaServed: [{ "@type": "City", name: "București" }, { "@type": "AdministrativeArea", name: "Ilfov" }],
    sameAs: site.sameAs,
    subOrganization: ateliers.map((a) => ({ "@id": abs(`/ateliere/${a.slug}#shop`) })),
  };
}

export function websiteLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": abs("/#website"),
    name: site.name,
    url: abs(localePath(locale, "/")),
    inLanguage: locale === "ro" ? "ro-RO" : "en",
    publisher: { "@id": abs("/#org") },
  };
}

/** LocalBusiness per atelier. Address is area-level until streets are confirmed. */
export function atelierLd(a: Atelier, locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    /* DryCleaningOrLaundry is a LocalBusiness subtype: lets search show the add-on. */
    "@type": a.addons.includes("curatatorie") ? ["LocalBusiness", "DryCleaningOrLaundry"] : "LocalBusiness",
    "@id": abs(`/ateliere/${a.slug}#shop`),
    /* Same name as the Google Maps listing (consistent name/address/phone across the web). */
    name: a.gmapsName,
    alternateName: `VEA Croitorie ${a.name}`,
    description,
    url: abs(localePath(locale, `/ateliere/${a.slug}`)),
    image: abs(a.image),
    telephone: `+4${a.phone.replace(/\D/g, "")}`,
    parentOrganization: { "@id": abs("/#org") },
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street,
      ...(a.postalCode ? { postalCode: a.postalCode } : {}),
      addressLocality: a.city,
      addressRegion: a.sector === "Ilfov" ? "Ilfov" : "București",
      addressCountry: "RO",
    },
    geo: { "@type": "GeoCoordinates", latitude: a.lat, longitude: a.lng },
    ...(a.hours ? { openingHours: a.hours } : {}),
    knowsAbout: [
      "croitorie",
      "retușuri",
      "ajustări haine",
      "tailoring",
      "alterations",
      ...(a.addons.includes("curatatorie") ? ["curățătorie", "dry cleaning"] : []),
      ...(a.addons.includes("mercerie") ? ["mercerie", "haberdashery"] : []),
      ...(a.addons.includes("broderie") ? ["broderie", "embroidery"] : []),
    ],
  };
}

export function breadcrumbLd(items: { name: string; path: string }[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(localePath(locale, item.path)),
    })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function servicesLd(items: { title: string; text: string }[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.title,
        description: s.text,
        provider: { "@id": abs("/#org") },
        areaServed: "București",
        inLanguage: locale === "ro" ? "ro-RO" : "en",
      },
    })),
  };
}
