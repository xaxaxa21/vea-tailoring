"use client";

import { CURTAIN_REVEAL, gsap, MOTION_OK, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

const METAL = ".t-gold, .t-paper, .t-paper-soft";

/**
 * The page's motion director. Server components only declare intent with data
 * attributes; this scans the page once and wires every effect to ScrollTrigger:
 *
 *  data-split            headline lines rise out of a mask when scrolled into view
 *  data-split-now        same, on load (page intros)
 *  data-split-delay="s"  delay for either
 *  data-reveal           block fades and rises
 *  data-reveal-group     its direct children rise in a stagger
 *  data-parallax="0.2"   moves against the scroll (fraction of its height)
 *  data-img-reveal       frame unrolls from the bottom like fabric, image settles from 1.3x
 *  data-stitch-draw      a stitch line sews itself left to right with the scroll
 *  data-count="15"       number counts up once
 *  data-scrub-words      words light up one by one with the scroll (manifesto)
 *
 * Mount once per page (at the end of the page). Reduced motion: nothing runs,
 * everything is already visible.
 */
export function PageMotion() {
  useGSAP(() => {
    const media = gsap.matchMedia();
    const splits: SplitText[] = [];

    media.add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>("[data-split], [data-split-now]").forEach((el) => {
        const now = el.hasAttribute("data-split-now");
        /* Page intros wait for the curtain to open. */
        const delay = parseFloat(el.dataset.splitDelay ?? "0") + (now ? CURTAIN_REVEAL : 0);
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "sl",
          autoSplit: true,
          onSplit(self) {
            if (el.matches(METAL)) el.classList.add("is-split");
            gsap.set(el, { visibility: "visible" });
            return gsap.from(self.lines, {
              yPercent: 115,
              rotate: 3,
              transformOrigin: "0% 100%",
              duration: 1.25,
              ease: "silk",
              stagger: 0.1,
              delay,
              scrollTrigger: now ? undefined : { trigger: el, start: "top 88%", once: true },
            });
          },
        });
        splits.push(split);
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 40,
          autoAlpha: 0,
          duration: 1.1,
          ease: "silk",
          delay: parseFloat(el.dataset.revealDelay ?? "0"),
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        gsap.from(group.children, {
          y: 44,
          autoAlpha: 0,
          duration: 1,
          ease: "silk",
          stagger: 0.08,
          scrollTrigger: { trigger: group, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = parseFloat(el.dataset.parallax || "0.15") * 100;
        gsap.fromTo(
          el,
          { yPercent: -amount / 2 },
          {
            yPercent: amount / 2,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-img-reveal]").forEach((frame) => {
        const img = frame.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 88%", once: true } });
        tl.fromTo(
          frame,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "silk" },
        );
        if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1.8, ease: "silk" }, 0);
      });

      gsap.utils.toArray<HTMLElement>("[data-stitch-draw]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "0% 50%",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 95%", end: "top 55%", scrub: 0.6 },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = parseFloat(el.dataset.count ?? "0");
        const decimals = Number.isInteger(target) ? 0 : 1;
        const fmt = new Intl.NumberFormat(el.dataset.countLocale ?? "ro-RO", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
        const state = { value: 0 };
        el.textContent = fmt.format(0);
        gsap.to(state, {
          value: target,
          duration: target > 5 ? 2 : 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = fmt.format(decimals ? state.value : Math.round(state.value));
          },
        });
      });

      /* Big display marks (footer VEA): letters rise from the baseline with the scroll. */
      gsap.utils.toArray<HTMLElement>("[data-chars-rise]").forEach((el) => {
        const split = SplitText.create(el, { type: "chars", charsClass: "sc", mask: "chars" });
        splits.push(split);
        gsap.from(split.chars, {
          yPercent: 100,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 98%", end: "bottom 85%", scrub: 0.6 },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-scrub-words]").forEach((el) => {
        const split = SplitText.create(el, {
          type: "words",
          wordsClass: "sw",
          autoSplit: true,
          onSplit(self) {
            if (el.matches(METAL)) el.classList.add("is-split");
            return gsap.fromTo(
              self.words,
              { opacity: 0.12 },
              {
                opacity: 1,
                ease: "none",
                stagger: 0.1,
                scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: 0.5 },
              },
            );
          },
        });
        splits.push(split);
      });

      return () => {
        splits.forEach((split) => split.revert());
        document.querySelectorAll(".is-split").forEach((el) => el.classList.remove("is-split"));
      };
    });

    ScrollTrigger.refresh();
  });

  return null;
}
