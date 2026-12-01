/**
 * Business facts in one place. Everything the pages, JSON-LD and CTAs say
 * about VEA comes from here, so a change (domain, phone, socials) is one edit.
 */
export const site = {
  name: "VEA Croitorie",
  legalName: "VEA Tailor Shop",
  /* TODO: replace with the production domain before launch (canonical, sitemap, OG). */
  url: "https://croitorievea.ro",
  phone: "+40766645594",
  phoneDisplay: "0766 645 594",
  yearsActive: 15,
  city: "București",
  region: "București-Ilfov",
  country: "RO",
  /* Social profiles go here once they exist (used by Organization JSON-LD sameAs). */
  sameAs: [] as string[],
} as const;

export const telHref = `tel:${site.phone}`;
