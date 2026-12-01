"use client";

import { useRef } from "react";
import { Scissors } from "@/components/brand/scissors";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * A ribbon of the craft's words. Loops endlessly; scrolling pushes it faster
 * and flips its direction with the scroll, like fabric pulled through a machine.
 */
export function Marquee({ words }: { words: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const loop = gsap.to("[data-marquee-track]", { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const boost = 1 + Math.min(4, Math.abs(self.getVelocity()) / 600);
            gsap.to(loop, { timeScale: boost * self.direction, duration: 0.4, overwrite: true });
            gsap.to(loop, { timeScale: self.direction, duration: 1.2, delay: 0.4, overwrite: false });
          },
        });
        gsap.fromTo(root.current, { rotate: -2.5 }, { rotate: 1.5, ease: "none", scrollTrigger: { trigger: root.current, scrub: true } });
        return () => st.kill();
      });
    },
    { scope: root },
  );

  const row = (
    <div className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className="font-display t-gold px-6 text-[clamp(2.4rem,9vw,5.5rem)] whitespace-nowrap italic">{w}</span>
          <Scissors className="h-6 w-12 opacity-80" />
        </span>
      ))}
    </div>
  );

  return (
    <div ref={root} aria-hidden="true" className="relative z-10 -mx-4 overflow-hidden border-y border-line bg-[linear-gradient(90deg,#120f0b,#1d1811,#120f0b)] py-5">
      <div className="stitch-h absolute inset-x-0 top-1.5 opacity-40" />
      <div data-marquee-track className="marquee-track">
        {row}
        {row}
      </div>
      <div className="stitch-h absolute inset-x-0 bottom-1.5 opacity-40" />
    </div>
  );
}
