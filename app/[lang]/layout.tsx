import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { StickyCta } from "@/components/layout/sticky-cta";
import { FabricFx } from "@/components/motion/fabric-fx";
import { PageCurtain } from "@/components/motion/page-curtain";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { JsonLd } from "@/components/seo/json-ld";
import { getDict } from "@/lib/dict";
import { htmlLang, isLocale, type Locale, languageAlternates, locales, ogLocale } from "@/lib/i18n";
import { organizationLd, websiteLd } from "@/lib/seo";
import { site } from "@/lib/site";

/* Display: Bodoni Moda, the fashion-house serif (italic for payoffs). Text/UI: Manrope. */
const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#0d0b09",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale = (isLocale(lang) ? lang : "ro") as Locale;
  const t = getDict(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.siteTitle, template: `%s | ${site.name}` },
    description: t.meta.siteDescription,
    keywords: t.meta.keywords,
    applicationName: site.name,
    alternates: { canonical: locale === "ro" ? "/" : "/en", languages: languageAlternates("/") },
    openGraph: {
      siteName: site.name,
      locale: ogLocale[locale],
      type: "website",
      title: t.meta.siteTitle,
      description: t.meta.siteDescription,
      images: [{ url: "/images/vea-02.jpg", width: 1280, height: 720, alt: site.name }],
    },
    formatDetection: { telephone: true },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang;
  const t = getDict(locale);

  return (
    <html lang={htmlLang[locale]} className={`${bodoni.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        {/* Hide intro headlines before first paint only when motion will run (no flash, no hidden text otherwise). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-motion')",
          }}
        />
        <JsonLd data={organizationLd(locale, t.meta.siteDescription)} />
        <JsonLd data={websiteLd(locale)} />
      </head>
      <body className="antialiased">
        <SmoothScroll>
          <Header locale={locale} />
          <main id="main">{children}</main>
          <Footer locale={locale} />
          <StickyCta locale={locale} />
          <FabricFx />
          <PageCurtain />
        </SmoothScroll>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
