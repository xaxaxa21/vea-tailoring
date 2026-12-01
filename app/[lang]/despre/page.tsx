import type { Metadata } from "next";
import { Scissors } from "@/components/brand/scissors";
import { FinalCta, Manifesto, Numbers } from "@/components/home/sections";
import { PageMotion } from "@/components/motion/page-motion";
import { JsonLd } from "@/components/seo/json-ld";
import { PageIntro } from "@/components/ui/page-intro";
import { Shot } from "@/components/ui/shot";
import { getDict } from "@/lib/dict";
import type { Locale } from "@/lib/i18n";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

const chapterImages = ["/images/vea-13.jpg", "/images/vea-15.jpg", "/images/vea-04.jpg"];

export async function generateMetadata({ params }: PageProps<"/[lang]/despre">): Promise<Metadata> {
  const locale = (await params).lang as Locale;
  const t = getDict(locale);
  return pageMetadata({ locale, path: "/despre", title: t.meta.aboutTitle, description: t.meta.aboutDescription, image: "/images/vea-10.jpg" });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/despre">) {
  const locale = (await params).lang as Locale;
  const t = getDict(locale);
  const crumbs = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.about, path: "/despre" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs, locale)} />
      <PageIntro
        locale={locale}
        crumbs={crumbs}
        eyebrow={t.aboutPage.eyebrow}
        titleA={t.aboutPage.titleA}
        titleB={t.aboutPage.titleB}
        lead={t.aboutPage.lead}
        image="/images/vea-10.jpg"
        imageAlt={t.aboutPage.titleB}
      />

      <section className="surface-wool relative py-20 md:py-32">
        <div className="wrap space-y-24 md:space-y-36">
          {t.aboutPage.chapters.map((c, i) => (
            <article key={c.title} className="grid items-center gap-10 md:grid-cols-12">
              <div className={`md:col-span-5 ${i % 2 ? "md:order-2 md:col-start-8" : ""}`}>
                <div className="flex items-center gap-4" data-reveal>
                  <span className="type-index text-gold-2">{locale === "ro" ? "Capitolul" : "Chapter"} 0{i + 1}</span>
                  <span data-stitch-draw className="stitch-h block flex-1" />
                </div>
                <h2 className="type-h2 mt-6" data-split>
                  <span className="t-gold italic-payoff">{c.title}</span>
                </h2>
                <p className="type-lead t-paper-soft mt-6" data-reveal>
                  {c.text}
                </p>
              </div>
              <div className={`md:col-span-6 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}>
                <Shot src={chapterImages[i]} alt={c.title} reveal parallax={0.2} className="aspect-[4/5] rounded-[2rem] md:aspect-[5/6]" />
              </div>
            </article>
          ))}
          <div className="flex items-center justify-center gap-4" data-reveal>
            <Scissors className="h-8 w-16" />
          </div>
        </div>
      </section>

      <Manifesto locale={locale} />
      <Numbers locale={locale} />
      <FinalCta locale={locale} />
      <PageMotion />
    </>
  );
}
