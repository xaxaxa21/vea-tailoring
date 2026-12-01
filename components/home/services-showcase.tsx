"use client";

import Link from "next/link";
import { useRef } from "react";
import { ButtonMark } from "@/components/brand/scissors";
import { SectionHeading } from "@/components/ui/heading";
import { Shot } from "@/components/ui/shot";
import { getDict } from "@/lib/dict";
import { DESKTOP, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { type Locale, localePath } from "@/lib/i18n";
import { serviceIds, serviceImage } from "@/lib/services";

/**
 * Services. Desktop: the section pins and the garments slide past sideways
 * like a rail in the atelier, images drifting inside their frames.
 * Phones: cards stack on top of each other (sticky), the one underneath sinks
 * back into the shadow as the next arrives. No horizontal swiping to discover.
 */
export function ServicesShowcase({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const track = section.querySelector<HTMLElement>("[data-track]")!;
      const media = gsap.matchMedia();

      media.add(`${DESKTOP} and ${MOTION_OK}`, () => {
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const rail = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-card-img]", section).forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -10 },
            {
              xPercent: 10,
              ease: "none",
              scrollTrigger: { trigger: img, containerAnimation: rail, start: "left right", end: "right left", scrub: true },
            },
          );
        });
        gsap.utils.toArray<HTMLElement>("[data-card]", section).forEach((card) => {
          gsap.from(card, {
            rotate: 4,
            y: 60,
            transformOrigin: "50% 100%",
            ease: "silk",
            scrollTrigger: { trigger: card, containerAnimation: rail, start: "left 95%", end: "left 55%", scrub: true },
          });
        });
      });

      media.add(`(max-width: 1023px) and ${MOTION_OK}`, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]", section);
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card, {
            scale: 0.9,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
          });
          gsap.to(card.querySelector("[data-card-shade]"), {
            opacity: 0.75,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="servicii" className="surface-wool relative overflow-clip py-24 lg:flex lg:h-screen lg:items-center lg:py-0">
      <div className="pattern-frame" />
      <div data-track className="relative flex flex-col gap-6 px-[var(--gutter)] lg:w-max lg:flex-row lg:items-center lg:gap-8">
        <div className="mb-8 lg:mb-0 lg:w-[34vw] lg:shrink-0 lg:pr-8">
          <SectionHeading eyebrow={t.services.eyebrow} titleA={t.services.titleA} titleB={t.services.titleB} lead={t.services.lead} />
          <Link href={localePath(locale, "/servicii")} className="btn btn-ghost mt-8" data-reveal>
            {t.services.cta}
          </Link>
        </div>

        {serviceIds.map((id, i) => {
          const s = t.services.items[id];
          return (
            <article
              key={id}
              data-card
              className="card card-stitch sticky overflow-hidden rounded-[2rem] lg:static lg:w-[min(30rem,36vw)] lg:shrink-0"
              style={{ top: `calc(5.5rem + ${i * 0.9}rem)` }}
            >
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-[4/3]">
                <div data-card-img className="absolute -inset-x-[12%] inset-y-0">
                  <Shot src={serviceImage[id]} alt={s.title} className="h-full w-full" sizes="(min-width: 1024px) 36vw, 100vw" />
                </div>
                <span className="font-display t-gold absolute top-4 left-5 text-5xl italic">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="relative p-6 sm:p-8">
                <h3 className="type-h3">
                  <span className="t-paper">{s.title}</span>
                </h3>
                <p className="t-paper-soft mt-3 text-[0.98rem] leading-relaxed">{s.text}</p>
                <ul className="mt-5 grid grid-cols-1 gap-2 text-sm text-champagne/85 sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5">
                      <ButtonMark className="h-3.5 w-3.5 shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div data-card-shade aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink-0 opacity-0" />
            </article>
          );
        })}
        <div className="hidden w-[8vw] shrink-0 lg:block" />
      </div>
    </section>
  );
}
