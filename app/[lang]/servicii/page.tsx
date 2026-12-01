import type { Metadata } from "next";
import Link from "next/link";
import { ButtonMark } from "@/components/brand/scissors";
import { Process } from "@/components/home/process";
import { FinalCta } from "@/components/home/sections";
import { PageMotion } from "@/components/motion/page-motion";
import { JsonLd } from "@/components/seo/json-ld";
import { SectionHeading } from "@/components/ui/heading";
import { PageIntro } from "@/components/ui/page-intro";
import { Shot } from "@/components/ui/shot";
import { getDict } from "@/lib/dict";
import { type Locale, localePath } from "@/lib/i18n";
import { addonIds, ateliersWith } from "@/lib/locations";
import { breadcrumbLd, pageMetadata, servicesLd } from "@/lib/seo";
import { serviceIds, serviceImage } from "@/lib/services";

export async function generateMetadata({ params }: PageProps<"/[lang]/servicii">): Promise<Metadata> {
  const locale = (await params).lang as Locale;
  const t = getDict(locale);
  return pageMetadata({ locale, path: "/servicii", title: t.meta.servicesTitle, description: t.meta.servicesDescription, image: "/images/vea-03.jpg" });
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/servicii">) {
  const locale = (await params).lang as Locale;
  const t = getDict(locale);
  const crumbs = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.services, path: "/servicii" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs, locale)} />
      <JsonLd data={servicesLd(serviceIds.map((id) => t.services.items[id]), locale)} />
      <PageIntro
        locale={locale}
        crumbs={crumbs}
        eyebrow={t.servicesPage.eyebrow}
        titleA={t.servicesPage.titleA}
        titleB={t.servicesPage.titleB}
        lead={t.servicesPage.lead}
        image="/images/vea-17.jpg"
        imageAlt={t.servicesPage.titleA}
      />

      <section className="surface-wool relative py-20 md:py-32">
        <div className="wrap space-y-24 md:space-y-40">
          {serviceIds.map((id, i) => {
            const s = t.services.items[id];
            const flip = i % 2 === 1;
            return (
              <article key={id} id={id} className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <Shot
                  src={serviceImage[id]}
                  alt={s.title}
                  reveal
                  parallax={0.18}
                  className={`aspect-[4/5] rounded-[2rem] sm:aspect-[4/3] ${flip ? "lg:order-2" : ""}`}
                />
                <div>
                  <span className="font-display t-gold block text-[clamp(4rem,14vw,7rem)] leading-none italic" data-reveal>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="type-h2 mt-4" data-split>
                    <span className="t-paper">{s.title}</span>
                  </h2>
                  <p className="type-lead t-paper-soft mt-6" data-reveal>
                    {s.text}
                  </p>
                  <ul className="mt-8 divide-y divide-line border-y border-line" data-reveal-group>
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-4 py-4 text-champagne">
                        <ButtonMark className="h-5 w-5 shrink-0" />
                        <span className="text-lg">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Add-ons: some ateliers do more than tailoring. */}
      <section id="extra" className="surface-silk relative scroll-mt-24 py-20 md:py-32">
        <div className="pattern-frame" />
        <div className="wrap relative">
          <SectionHeading eyebrow={t.addons.base.name} titleA={t.addons.titleA} titleB={t.addons.titleB} lead={t.addons.lead} />
          <ul className="mt-14 grid gap-5 md:grid-cols-3" data-reveal-group>
            {addonIds.map((addon) => (
              <li key={addon} className="card card-stitch flex flex-col rounded-[1.75rem] p-7">
                <span className="type-index text-mist">+ {String(addonIds.indexOf(addon) + 1).padStart(2, "0")}</span>
                <h3 className="font-display t-gold mt-4 text-4xl italic">{t.addons[addon].name}</h3>
                <p className="t-paper-soft mt-3 leading-relaxed">{t.addons[addon].text}</p>
                <p className="type-index mt-6 text-gold-2">{t.addons.availableAt}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {ateliersWith(addon).map((a) => (
                    <li key={a.slug}>
                      <Link
                        href={localePath(locale, `/ateliere/${a.slug}`)}
                        className="inline-flex min-h-10 items-center rounded-full border border-line px-3.5 text-sm text-champagne transition-colors hover:border-gold-2 hover:text-gold-1"
                      >
                        {a.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process locale={locale} />
      <FinalCta locale={locale} />
      <PageMotion />
    </>
  );
}
