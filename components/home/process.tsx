"use client";

import { useRef } from "react";
import { SectionHeading } from "@/components/ui/heading";
import { Shot } from "@/components/ui/shot";
import { getDict } from "@/lib/dict";
import { DESKTOP, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import type { Locale } from "@/lib/i18n";
import { processImages } from "@/lib/services";

/**
 * How we work, told along a tailor's tape measure. The tape on the left fills
 * with gold as you read; each step's numeral rises when it reaches the middle
 * of the screen. Desktop keeps a sticky photo frame on the right that changes
 * cloth with every step (unrolling from below). Phones get the photo inline.
 */
export function Process({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-tape-fill]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "50% 0%",
            scrollTrigger: { trigger: "[data-steps]", start: "top 60%", end: "bottom 60%", scrub: 0.5 },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-step]", section).forEach((step) => {
          gsap
            .timeline({ scrollTrigger: { trigger: step, start: "top 70%", toggleActions: "play none none reverse" } })
            .from(step.querySelector("[data-step-num]"), { yPercent: 100, autoAlpha: 0, duration: 1, ease: "silk" })
            .from(step.querySelectorAll("[data-step-copy] > *"), { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.08, ease: "silk" }, 0.1);
        });
      });
      media.add(`${DESKTOP} and ${MOTION_OK}`, () => {
        const frames = gsap.utils.toArray<HTMLElement>("[data-frame]", section);
        gsap.set(frames.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.utils.toArray<HTMLElement>("[data-step]", section).forEach((step, i) => {
          if (i === 0) return;
          gsap.to(frames[i], {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: step, start: "top 85%", end: "top 45%", scrub: 0.6 },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="surface-silk relative py-24 md:py-36">
      <div className="wrap">
        <SectionHeading eyebrow={t.process.eyebrow} titleA={t.process.titleA} titleB={t.process.titleB} />
        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div data-steps className="relative pl-12 md:pl-16">
            {/* Tape measure */}
            <div aria-hidden="true" className="absolute top-0 bottom-0 left-0 w-7 rounded-md border border-line bg-[linear-gradient(90deg,#1d1811,#120f0b)]">
              <div className="absolute inset-y-2 left-0 flex w-full flex-col justify-between">
                {Array.from({ length: 41 }).map((_, i) => (
                  <span key={i} className={`h-px bg-gold-2/40 ${i % 5 === 0 ? "w-4" : "w-2"}`} />
                ))}
              </div>
              <div data-tape-fill className="absolute inset-0 rounded-md bg-[linear-gradient(180deg,#f3d896,#a77a32)] opacity-35 mix-blend-screen" />
            </div>
            <ol className="space-y-20 md:space-y-32">
              {t.process.steps.map((step, i) => (
                <li key={step.title} data-step className="lg:min-h-[52vh]">
                  <div className="overflow-hidden">
                    <span data-step-num className="font-display t-gold block text-[clamp(4.5rem,18vw,9rem)] leading-[0.9] italic">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div data-step-copy>
                    <h3 className="type-h3 mt-2">
                      <span className="t-paper">{step.title}</span>
                    </h3>
                    <p className="t-paper-soft mt-3 max-w-md text-lg leading-relaxed">{step.text}</p>
                    <Shot src={processImages[i]} alt={step.title} className="mt-6 aspect-[4/3] rounded-3xl lg:hidden" reveal parallax={0.12} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="hidden lg:block">
            <div className="sticky top-[14vh] h-[72vh] overflow-hidden rounded-[2rem] border border-line">
              {processImages.map((src, i) => (
                <div key={src} data-frame className="absolute inset-0">
                  <Shot src={src} alt={t.process.steps[i].title} className="h-full w-full" sizes="50vw" />
                </div>
              ))}
              <div className="card-stitch pointer-events-none absolute inset-0 rounded-[2rem]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
