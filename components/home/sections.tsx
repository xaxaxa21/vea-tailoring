import Link from "next/link";
import { Scissors } from "@/components/brand/scissors";
import { PhoneIcon } from "@/components/layout/header";
import { SectionHeading } from "@/components/ui/heading";
import { Shot } from "@/components/ui/shot";
import { getDict } from "@/lib/dict";
import { type Locale, localePath } from "@/lib/i18n";
import { networkRating } from "@/lib/locations";
import { site, telHref } from "@/lib/site";

/** Manifesto: one paragraph, words light up as you read, framed by two drifting photos. */
export function Manifesto({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <section className="surface-silk relative overflow-hidden py-28 md:py-44">
      <div className="pattern-frame" />
      <Shot src="/images/vea-07.jpg" alt="" className="absolute top-16 -right-10 hidden aspect-[3/4] w-[22vw] rounded-[1.5rem] opacity-70 lg:block" parallax={0.3} sizes="22vw" />
      <Shot src="/images/vea-18.jpg" alt="" className="absolute bottom-16 -left-12 hidden aspect-square w-[18vw] rounded-full opacity-60 lg:block" parallax={0.4} sizes="18vw" />
      <div className="wrap relative">
        <p className="type-eyebrow" data-reveal>
          {t.manifesto.eyebrow}
        </p>
        <p data-scrub-words className="t-paper font-display mt-8 max-w-5xl text-[clamp(1.85rem,6.6vw,4.4rem)] leading-[1.08] tracking-[-0.025em]">
          {t.manifesto.text}
        </p>
        <div className="mt-12 flex items-center gap-4" data-reveal>
          <Scissors className="h-6 w-12" />
          <span data-stitch-draw className="stitch-h block h-0.5 w-full max-w-md" />
        </div>
      </div>
    </section>
  );
}

/** Numbers on a ruler: 15+ years · 12 ateliers · Google rating (weighted across every listing). */
export function Numbers({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const fmt = new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "en-GB");
  const items = t.numbers.items.map((n) =>
    n.suffix === "★"
      ? { ...n, value: networkRating.value, label: `${n.label} · ${fmt.format(networkRating.count)} ${locale === "ro" ? "recenzii" : "reviews"}` }
      : n,
  );
  return (
    <section className="surface-wool relative py-20 md:py-28">
      <div className="wrap grid gap-10 md:grid-cols-3">
        {items.map((n) => (
          <div key={n.label} className="relative pt-8" data-reveal>
            <div aria-hidden="true" className="absolute inset-x-0 top-0 flex justify-between">
              {Array.from({ length: 16 }).map((_, i) => (
                <span key={i} className={`w-px bg-gold-2/45 ${i % 5 === 0 ? "h-4" : "h-2"}`} />
              ))}
            </div>
            <p className="font-display t-gold-sheen text-[clamp(5rem,22vw,9.5rem)] leading-[0.9] italic">
              <span data-count={n.value} data-count-locale={locale === "ro" ? "ro-RO" : "en-GB"}>
                {Number.isInteger(n.value) ? n.value : fmt.format(n.value)}
              </span>
              {n.suffix}
            </p>
            <p className="t-paper-soft mt-3 max-w-[16rem] text-base">{n.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Closing CTA on burgundy velvet: one number, all twelve ateliers. */
export function FinalCta({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <section className="surface-velvet relative overflow-hidden py-28 text-center md:py-40">
      <div className="pattern-frame" />
      <div aria-hidden="true" className="absolute inset-6 rounded-[2.5rem] border border-dashed border-gold-2/25 md:inset-10" />
      <div className="wrap relative">
        <SectionHeading eyebrow={t.cta.eyebrow} titleA={t.cta.titleA} titleB={t.cta.titleB} lead={t.cta.lead} align="center" />
        <a href={telHref} className="font-display t-gold-sheen mt-10 inline-block text-[clamp(2.8rem,12vw,7.5rem)] leading-none tracking-[-0.03em]" data-reveal>
          {site.phoneDisplay}
        </a>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row" data-reveal>
          <a href={telHref} className="btn btn-gold">
            <PhoneIcon /> {t.nav.call}
          </a>
          <Link href={`${localePath(locale, "/")}#finder`} className="btn btn-ghost">
            <Scissors className="h-4 w-8" /> {t.cta.find}
          </Link>
        </div>
      </div>
    </section>
  );
}
