import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AteliersMap } from "@/components/ateliers/ateliers-map";
import { ButtonMark, Scissors } from "@/components/brand/scissors";
import { FinalCta } from "@/components/home/sections";
import { PhoneIcon } from "@/components/layout/header";
import { PageMotion } from "@/components/motion/page-motion";
import { JsonLd } from "@/components/seo/json-ld";
import { PageIntro } from "@/components/ui/page-intro";
import { Shot } from "@/components/ui/shot";
import { getDict } from "@/lib/dict";
import { type Locale, localePath, locales } from "@/lib/i18n";
import { AddonBadges } from "@/components/ateliers/service-filter";
import { GoogleRating } from "@/components/ateliers/rating";
import { atelierBySlug, ateliers, directionsHref, fullAddress, nearestAteliers, telOf } from "@/lib/locations";
import { atelierLd, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { serviceIds } from "@/lib/services";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => ateliers.map((a) => ({ lang, slug: a.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/ateliere/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = lang as Locale;
  const a = atelierBySlug(slug);
  if (!a) return {};
  const t = getDict(locale);
  return pageMetadata({
    locale,
    path: `/ateliere/${a.slug}`,
    title: t.meta.atelierTitle(a.name),
    description: t.meta.atelierDescription(a.name, a.area),
    image: a.image,
  });
}

export default async function AtelierPage({ params }: PageProps<"/[lang]/ateliere/[slug]">) {
  const { lang, slug } = await params;
  const locale = lang as Locale;
  const a = atelierBySlug(slug);
  if (!a) notFound();
  const t = getDict(locale);
  const fmt = new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "en-GB", { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  const nearby = nearestAteliers(a.lat, a.lng, 3, a.slug);
  const crumbs = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.ateliers, path: "/ateliere" },
    { name: a.name, path: `/ateliere/${a.slug}` },
  ];

  return (
    <>
      <JsonLd data={atelierLd(a, locale, t.meta.atelierDescription(a.name, a.area))} />
      <JsonLd data={breadcrumbLd(crumbs, locale)} />
      <PageIntro
        locale={locale}
        crumbs={crumbs}
        eyebrow={`${t.atelierPage.eyebrow} · ${a.sector}`}
        titleA="VEA"
        titleB={a.name}
        lead={t.atelierPage.lead(a.area)}
        image={a.image}
        imageAlt={`VEA ${a.name}`}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row" data-reveal data-reveal-delay="0.3">
          <a href={telOf(a.phone)} className="btn btn-gold">
            <PhoneIcon /> {a.phone}
          </a>
          <a href={directionsHref(a)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            {t.common.directions}
          </a>
        </div>
      </PageIntro>

      {/* Where + map */}
      <section className="surface-wool relative py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="type-h2" data-split>
              <span className="t-paper">{t.atelierPage.whereTitle}</span>
            </h2>
            <AddonBadges atelier={a} locale={locale} className="mt-6" />
            <GoogleRating value={a.rating.value} count={a.rating.count} locale={locale} className="mt-4" />
            <dl className="mt-10 divide-y divide-line border-y border-line" data-reveal-group>
              {[
                { k: t.atelierPage.labels.address, v: fullAddress(a) },
                { k: t.atelierPage.labels.area, v: `${a.area}, ${a.sector}` },
                { k: t.atelierPage.gmaps, v: a.gmapsName, href: directionsHref(a), external: true },
                { k: t.atelierPage.labels.hours, v: a.hours ?? t.common.hoursUnknown },
                { k: t.atelierPage.labels.phone, v: a.phone, href: telOf(a.phone), big: true },
              ].map((row) => (
                <div key={row.k} className="grid grid-cols-[7rem_1fr] gap-4 py-5">
                  <dt className="type-index pt-1 text-gold-2">{row.k}</dt>
                  <dd className="t-paper-soft text-lg">
                    {row.href ? (
                      <a
                        href={row.href}
                        {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className={row.big ? "font-display t-gold-sheen text-3xl" : "text-gold-1 underline decoration-dashed decoration-gold-2/50 underline-offset-4 hover:text-cream"}
                      >
                        {row.v}
                      </a>
                    ) : (
                      row.v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <a href={telOf(a.phone)} className="btn btn-gold mt-8 w-full sm:w-auto" data-reveal>
              <PhoneIcon /> {t.atelierPage.callThis}
            </a>
          </div>
          <AteliersMap locale={locale} active={a.slug} label={t.atelierPage.mapLabel} />
        </div>
      </section>

      {/* Services here */}
      <section className="surface-silk relative py-20 md:py-28">
        <div className="wrap">
          <p className="type-eyebrow" data-reveal>
            {t.services.eyebrow}
          </p>
          <h2 className="type-h2 mt-5" data-split>
            <span className="t-paper">{t.atelierPage.servicesHere}</span>
          </h2>
          {a.addons.length > 0 && (
            <div className="mt-12">
              <p className="type-index text-gold-2" data-reveal>
                {t.atelierPage.addonsHere}
              </p>
              <ul className="mt-5 grid gap-4 sm:grid-cols-3" data-reveal-group>
                {a.addons.map((addon) => (
                  <li key={addon} className="card card-stitch rounded-[1.5rem] border-gold-2/40 p-6">
                    <span className="type-index text-mist">+</span>
                    <h3 className="font-display t-gold mt-3 text-3xl leading-tight italic">{t.addons[addon].name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-champagne/80">{t.addons[addon].text}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5" data-reveal-group>
            {serviceIds.map((id) => (
              <li key={id} className="card card-stitch rounded-[1.5rem] p-6">
                <ButtonMark className="h-7 w-7" />
                <h3 className="font-display t-paper mt-5 text-2xl leading-tight">{t.services.items[id].title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-champagne/75">{t.services.items[id].text}</p>
              </li>
            ))}
          </ul>
          <Link href={localePath(locale, "/servicii")} className="btn btn-ghost mt-10" data-reveal>
            {t.services.cta}
          </Link>
        </div>
      </section>

      {/* Nearby */}
      <section className="surface-wool relative py-20 md:py-28">
        <div className="wrap">
          <div className="flex items-center gap-4" data-reveal>
            <Scissors className="h-6 w-12" />
            <span data-stitch-draw className="stitch-h block flex-1" />
          </div>
          <h2 className="type-h2 mt-10" data-split>
            <span className="t-paper">{t.atelierPage.nearbyTitle}</span>
          </h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-3" data-reveal-group>
            {nearby.map(({ atelier: n, km }) => (
              <li key={n.slug}>
                <Link href={localePath(locale, `/ateliere/${n.slug}`)} className="group card card-stitch block overflow-hidden rounded-[1.75rem]">
                  <Shot src={n.image} alt={`VEA ${n.name}`} className="aspect-[16/10]" sizes="(min-width: 768px) 33vw, 100vw" />
                  <div className="flex items-end justify-between p-6">
                    <div>
                      <p className="type-index text-mist">{n.area}</p>
                      <h3 className="font-display t-paper mt-2 text-3xl">{n.name}</h3>
                    </div>
                    <span className="font-display t-gold text-2xl italic">{t.common.kmAway(fmt.format(km))}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta locale={locale} />
      <PageMotion />
    </>
  );
}
