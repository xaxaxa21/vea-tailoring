"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Scissors } from "@/components/brand/scissors";
import { PhoneIcon } from "@/components/layout/header";
import { getDict } from "@/lib/dict";
import { CURTAIN_REVEAL, DESKTOP, gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import { type Locale, localePath } from "@/lib/i18n";
import { site, telHref } from "@/lib/site";

/* The cut runs from 78% down the left edge to 22% down the right edge. */
const CUT_A = 0.78;
const CUT_B = 0.22;
/* The shears rest at the top-right end of the line (empty sky on every screen) and cut right to left. */
const START = 0.9;
const TOP_HALF = `polygon(0% 0%, 100% 0%, 100% ${CUT_B * 100}%, 0% ${CUT_A * 100}%)`;
const BOTTOM_HALF = `polygon(0% ${CUT_A * 100}%, 100% ${CUT_B * 100}%, 100% 100%, 0% 100%)`;

/**
 * The hook. On load: the headline rises in gold, a tacking line sews itself
 * across the fabric and the shears snip awake. On scroll (pinned): the copy
 * lifts away, the shears run the line and cut the fabric in two, the halves
 * fall apart and reveal the silk lining with the house rule:
 * "Măsurăm de două ori. Tăiem o singură dată."
 */
export function Hero({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const scissors = section.querySelector<HTMLElement>("[data-scissors]")!;
      const bladeA = section.querySelector<SVGGElement>("[data-scissors] [data-blade=a]")!;
      const bladeB = section.querySelector<SVGGElement>("[data-scissors] [data-blade=b]")!;

      /* Put the shears on the cut line at progress p (0 = left edge, 1 = right edge), facing left. */
      const place = (p: number, snip = 0) => {
        if (!section.isConnected) return;
        const w = section.clientWidth;
        const h = section.clientHeight;
        const x = -0.04 * w + p * 1.08 * w;
        const y = (CUT_A - (CUT_A - CUT_B) * (x / w)) * h;
        const angle = (Math.atan2(-(CUT_A - CUT_B) * h, w) * 180) / Math.PI;
        /* Plain style writes: called every scrub frame, no tween bookkeeping needed. */
        scissors.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${angle + 180}deg)`;
        bladeA.style.transform = `rotate(${-snip}deg)`;
        bladeB.style.transform = `rotate(${snip}deg)`;
      };
      place(START, 10);

      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        /* ---- intro ---- */
        const titleSplits = gsap.utils.toArray<HTMLElement>("[data-hero-title]", section).map((el) =>
          SplitText.create(el, { type: "chars", charsClass: "sc", mask: "chars" }),
        );
        gsap.utils.toArray<HTMLElement>("[data-hero-title]", section).forEach((el) => el.classList.add("is-split"));
        gsap.set("[data-intro]", { visibility: "visible" });

        const snipState = { open: 16 };
        const intro = gsap.timeline({ defaults: { ease: "silk" }, delay: CURTAIN_REVEAL });
        intro
          .from("[data-hero-bg]", { scale: 1.18, duration: 2.4, ease: "power2.out" }, 0)
          .from("[data-hero-eyebrow]", { autoAlpha: 0, y: 20, duration: 1 }, 0.25)
          .from(titleSplits[0].chars, { yPercent: 120, rotate: 8, transformOrigin: "0% 100%", duration: 1.3, stagger: 0.05 }, 0.3)
          .from(titleSplits[1].chars, { yPercent: 120, rotate: 8, transformOrigin: "0% 100%", duration: 1.3, stagger: 0.035 }, 0.5)
          .fromTo("[data-cut-dots]", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "power2.inOut" }, 0.5)
          .from("[data-scissors-inner]", { autoAlpha: 0, scale: 0.4, duration: 0.8, ease: "back.out(2)" }, 1.1)
          .to(snipState, {
            open: 0,
            duration: 0.25,
            repeat: 3,
            yoyo: true,
            ease: "snip",
            onUpdate: () => place(START, snipState.open),
          }, 1.4)
          .from("[data-hero-lead]", { autoAlpha: 0, y: 24, duration: 1 }, 0.9)
          .from("[data-hero-cta] > *", { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.08 }, 1.05)
          .from("[data-hero-hint]", { autoAlpha: 0, duration: 1 }, 1.6);

        /* ---- the cut (scroll, pinned) ---- */
        const cut = { p: 0 };
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=130%",
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to("[data-hero-content]", { yPercent: -18, autoAlpha: 0, duration: 0.3, ease: "power1.in" }, 0)
          .to("[data-hero-hint]", { autoAlpha: 0, duration: 0.1 }, 0)
          .fromTo("[data-half]", { scale: 1.06 }, { scale: 1, duration: 0.6 }, 0)
          .fromTo(
            cut,
            { p: START },
            {
              p: -0.08,
              duration: 0.5,
              onUpdate: () => place(cut.p, Math.abs(Math.sin(cut.p * 34)) * 18),
            },
            0.12,
          )
          .fromTo("[data-cut-trail]", { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5 }, 0.12)
          .to("[data-cut-svg]", { autoAlpha: 0, duration: 0.08 }, 0.64)
          .to(scissors, { autoAlpha: 0, duration: 0.08 }, 0.62)
          .to("[data-half=top]", { yPercent: -42, xPercent: -8, rotation: -5, duration: 0.38, ease: "power2.in" }, 0.62)
          .to("[data-half=bottom]", { yPercent: 42, xPercent: 8, rotation: 5, duration: 0.38, ease: "power2.in" }, 0.62)
          .fromTo("[data-lining-img]", { scale: 1.25 }, { scale: 1, duration: 0.45 }, 0.55)
          .from("[data-lining-copy] > *", { autoAlpha: 0, y: 40, duration: 0.25, stagger: 0.06, ease: "power2.out" }, 0.75);

        return () => titleSplits.forEach((s) => s.revert());
      });

      /* Depth on desktop: the cloth drifts with the pointer, the copy floats against it. */
      media.add(`${DESKTOP} and (pointer: fine) and ${MOTION_OK}`, () => {
        const bgX = gsap.quickTo("[data-hero-bg]", "x", { duration: 1.2, ease: "power3.out" });
        const bgY = gsap.quickTo("[data-hero-bg]", "y", { duration: 1.2, ease: "power3.out" });
        const cX = gsap.quickTo("[data-hero-content]", "x", { duration: 1.4, ease: "power3.out" });
        const lX = gsap.quickTo("[data-lining-copy]", "x", { duration: 1.4, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          bgX(nx * -28);
          bgY(ny * -18);
          cX(nx * 12);
          lX(nx * 16);
        };
        section.addEventListener("pointermove", onMove);
        return () => section.removeEventListener("pointermove", onMove);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-[100svh] min-h-[560px] overflow-hidden bg-ink-0" aria-labelledby="hero-title">
      {/* Under the fabric: the lining, revealed by the cut. */}
      <div className="absolute inset-0" aria-hidden="true">
        <div data-lining-img className="absolute inset-0">
          <Image src="/images/vea-08.jpg" alt="" fill sizes="100vw" className="img-tint object-cover" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_50%,rgb(13_11_9/0.35),rgb(7_6_5/0.9))]" />
        <div data-lining-copy className="absolute inset-0 grid place-content-center gap-6 px-6 text-center">
          <Scissors className="mx-auto h-8 w-16" />
          <p className="font-display t-gold-sheen text-balance text-[clamp(2.4rem,9vw,6.5rem)] leading-[0.95] italic">
            {t.hero.badge}
          </p>
          <span className="stitch-h mx-auto w-40" />
        </div>
      </div>

      {/* The fabric, in two halves along the cut line. Same image, cached once. */}
      {(["top", "bottom"] as const).map((half) => (
        <div
          key={half}
          data-half={half}
          aria-hidden="true"
          className="absolute inset-0 will-change-transform"
          style={{ clipPath: half === "top" ? TOP_HALF : BOTTOM_HALF }}
        >
          <div data-hero-bg className="absolute inset-0">
            <Image src="/images/vea-11.jpg" alt="" fill priority sizes="100vw" className="img-tint object-cover object-[70%_center]" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(7_6_5/0.55)_0%,rgb(7_6_5/0.15)_35%,rgb(7_6_5/0.55)_65%,rgb(7_6_5/0.95)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_85%_15%,rgb(214_174_94/0.18),transparent_60%)]" />
        </div>
      ))}

      {/* Tacking line + the clean cut that follows the shears. */}
      <svg data-cut-svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line
          data-cut-dots
          x1="0"
          y1={CUT_A * 100}
          x2="100"
          y2={CUT_B * 100}
          stroke="#e7c97f"
          strokeWidth="2"
          strokeDasharray="3 7"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <line
          data-cut-trail
          x1="0"
          y1={CUT_A * 100}
          x2="100"
          y2={CUT_B * 100}
          stroke="#fff6dc"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
          style={{ clipPath: "inset(0% 0% 0% 100%)" }}
        />
      </svg>
      <div data-scissors className="pointer-events-none absolute top-0 left-0 z-[5] w-20 drop-shadow-[0_8px_18px_rgb(0_0_0/0.7)] md:w-28" aria-hidden="true">
        <div data-scissors-inner>
          <Scissors className="h-auto w-full" />
        </div>
      </div>

      {/* Copy */}
      <div data-hero-content className="wrap relative z-10 flex h-full flex-col justify-end pb-[calc(7rem+env(safe-area-inset-bottom))] md:pb-24">
        <p data-intro data-hero-eyebrow className="type-eyebrow">
          {t.hero.eyebrow}
        </p>
        <h1 id="hero-title" className="type-hero mt-5" data-intro>
          <span data-hero-title className="t-paper block">
            {t.hero.titleA}
          </span>
          <span data-hero-title className="t-gold italic-payoff block pl-[0.6em]">
            {t.hero.titleB}
          </span>
        </h1>
        <p data-intro data-hero-lead className="type-lead t-paper-soft mt-6 max-w-xl">
          {t.hero.lead}
        </p>
        <div data-intro data-hero-cta className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={`${localePath(locale, "/")}#finder`} className="btn btn-gold">
            <Scissors className="h-4 w-8" />
            {t.hero.ctaPrimary}
          </Link>
          <a href={telHref} className="btn btn-ghost">
            <PhoneIcon /> {t.hero.ctaSecondary} {site.phoneDisplay}
          </a>
        </div>
      </div>

      <div data-intro data-hero-hint className="absolute right-[var(--gutter)] bottom-8 z-10 hidden items-center gap-3 md:flex" aria-hidden="true">
        <span className="type-index text-champagne/70">{t.common.scroll}</span>
        <span className="stitch-v block h-12 animate-pulse" />
      </div>
    </section>
  );
}
