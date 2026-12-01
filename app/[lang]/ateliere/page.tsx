import type { Metadata } from "next";
import Link from "next/link";
import { AteliersMap } from "@/components/ateliers/ateliers-map";
import { Finder } from "@/components/finder/finder";
import { FinalCta } from "@/components/home/sections";
import { PageMotion } from "@/components/motion/page-motion";
import { JsonLd } from "@/components/seo/json-ld";
import { PageIntro } from "@/components/ui/page-intro";
import { Shot } from "@/components/ui/shot";
import { getDict } from "@/lib/dict";
import { type Locale, localePath } from "@/lib/i18n";
import { GoogleRating } from "@/components/ateliers/rating";
import { AddonBadges } from "@/components/ateliers/service-filter";
import { ateliers } from "@/lib/locations";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/ateliere">): Promise<Metadata> {
  const locale = (await params).lang as Locale;
  const t = getDict(locale);
  return pageMetadata({ locale, path: "/ateliere", title: t.meta.ateliersTitle, description: t.meta.ateliersDescription, image: "/images/vea-19.jpg" });
}

export default async function AteliersPage({ params }: PageProps<"/[lang]/ateliere">) {
  const locale = (await params).lang as Locale;
  const t = getDict(locale);
  const crumbs = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.ateliers, path: "/ateliere" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs, locale)} />
      <PageIntro
        locale={locale}
        crumbs={crumbs}
        eyebrow={t.ateliersPage.eyebrow}
        titleA={t.ateliersPage.titleA}
        titleB={t.ateliersPage.titleB}
        lead={t.ateliersPage.lead}
        image="/images/vea-19.jpg"
        imageAlt={t.ateliersPage.titleA}
      />

      <section id="finder" className="surface-wool relative py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="type-eyebrow" data-reveal>
              {t.finder.eyebrow}
            </p>
            <h2 className="type-h3 mt-4" data-split>
              <span className="t-paper">{t.finder.titleA}</span> <span className="t-gold italic-payoff">{t.finder.titleB}</span>
            </h2>
            <div className="mt-8">
              <Finder locale={locale} />
            </div>
          </div>
          <AteliersMap locale={locale} label={t.ateliersSection.titleA} className="lg:sticky lg:top-28" />
        </div>
      </section>

      <section className="surface-silk relative py-20 md:py-28">
        <div className="wrap">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
            {ateliers.map((a, i) => (
              <li key={a.slug}>
                <Link href={localePath(locale, `/ateliere/${a.slug}`)} className="group card card-stitch block overflow-hidden rounded-[1.75rem]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110">
                      <Shot src={a.image} alt={`VEA ${a.name}`} className="h-full w-full" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                    </div>
                    <span className="font-display t-gold absolute top-4 left-5 text-4xl italic">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="flex items-end justify-between gap-4 p-6">
                    <div>
                      <p className="type-index text-mist">
                        {a.area} · {a.sector}
                      </p>
                      <h2 className="font-display mt-2 text-3xl leading-tight">
                        <span className="t-paper">VEA </span>
                        <span className="t-gold italic">{a.name}</span>
                      </h2>
                      <p className="mt-1 text-sm text-champagne/70">{a.street}</p>
                      <AddonBadges atelier={a} locale={locale} className="mt-3" />
                      <GoogleRating value={a.rating.value} count={a.rating.count} locale={locale} className="mt-3" />
                    </div>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-gold-1 transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-gold-2">
                      →
                    </span>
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
