import type { Metadata } from "next";
import { AteliersExplorer } from "@/components/ateliers/ateliers-explorer";
import { Finder } from "@/components/finder/finder";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { Process } from "@/components/home/process";
import { FinalCta, Manifesto, Numbers } from "@/components/home/sections";
import { ServicesShowcase } from "@/components/home/services-showcase";
import { PageMotion } from "@/components/motion/page-motion";
import { Seam } from "@/components/motion/seam";
import { JsonLd } from "@/components/seo/json-ld";
import { SectionHeading } from "@/components/ui/heading";
import { getDict } from "@/lib/dict";
import type { Locale } from "@/lib/i18n";
import { ateliersWith } from "@/lib/locations";
import { faqLd, pageMetadata } from "@/lib/seo";
import { serviceIds } from "@/lib/services";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const locale = (await params).lang as Locale;
  const t = getDict(locale);
  return {
    ...pageMetadata({ locale, path: "/", title: t.meta.siteTitle, description: t.meta.siteDescription }),
    title: { absolute: t.meta.siteTitle },
  };
}

/*
 * Homepage narrative (hook -> proof -> action):
 *  1 Hero         the cut: "Croit pe tine." + nearest-atelier CTA
 *  2 Finder       main feature, right after the hook: address -> nearest atelier
 *  3 Manifesto    the story: 12 corners of Bucharest, measure twice cut once
 *  4 Marquee      the craft's vocabulary
 *  5 Services     what we do (rail on desktop, stacked cards on phones)
 *  6 Process      four gestures along the tape measure
 *  7 Map          12 ateliers sewn together, filterable by service
 *  8 Numbers      15+ · 12 · 1
 *  9 FAQ          objections answered (FAQPage schema)
 * 10 Final CTA    call / find
 * A gold seam runs down the margin through sections 2-10.
 */
export default async function Home({ params }: PageProps<"/[lang]">) {
  const locale = (await params).lang as Locale;
  const t = getDict(locale);
  const dryCleaning = ateliersWith("curatatorie").map((a) => a.name);
  const and = locale === "ro" ? " și " : " and ";
  const faqItems = [
    ...t.faq.items,
    { q: t.addons.faqQ, a: t.addons.faqA(`${dryCleaning.slice(0, -1).join(", ")}${and}${dryCleaning.at(-1)}`) },
  ];

  return (
    <>
      <JsonLd data={faqLd(faqItems)} />
      <Hero locale={locale} />
      <Seam>
        <section id="finder" className="surface-wool relative scroll-mt-20 py-24 md:py-36">
          <div className="pattern-frame" />
          <div className="wrap relative">
            <SectionHeading eyebrow={t.finder.eyebrow} titleA={t.finder.titleA} titleB={t.finder.titleB} lead={t.finder.lead} />
            <div className="mt-12 max-w-5xl">
              <Finder locale={locale} />
            </div>
          </div>
        </section>
        <Manifesto locale={locale} />
        <Marquee words={serviceIds.map((id) => t.services.items[id].title)} />
        <ServicesShowcase locale={locale} />
        <Process locale={locale} />
        <section className="surface-wool relative py-24 md:py-36">
          <div className="wrap">
            <SectionHeading eyebrow={t.ateliersSection.eyebrow} titleA={t.ateliersSection.titleA} titleB={t.ateliersSection.titleB} lead={t.ateliersSection.lead} />
            <div className="mt-14">
              <AteliersExplorer locale={locale} mapLabel={t.ateliersSection.titleA} />
            </div>
          </div>
        </section>
        <Numbers locale={locale} />
        <section className="surface-silk relative py-24 md:py-36">
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <SectionHeading eyebrow={t.faq.eyebrow} titleA={t.faq.titleA} titleB={t.faq.titleB} />
            <Faq items={faqItems} />
          </div>
        </section>
        <FinalCta locale={locale} />
      </Seam>
      <PageMotion />
    </>
  );
}
