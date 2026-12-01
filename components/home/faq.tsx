"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Accordion that opens like a garment bag: height eases out, a stitch underlines the open question. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  const { contextSafe } = useGSAP({ scope: root });

  const toggle = contextSafe((i: number) => {
    const next = open === i ? null : i;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.current?.querySelectorAll<HTMLElement>("[data-answer]").forEach((el, index) => {
      const show = index === next;
      gsap.to(el, { height: show ? "auto" : 0, duration: reduce ? 0 : 0.7, ease: "silk" });
    });
    setOpen(next);
  });

  return (
    <div ref={root} className="divide-y divide-line border-y border-line" data-reveal-group>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left"
              >
                <span className={`font-display text-[clamp(1.35rem,4.6vw,2rem)] leading-tight ${isOpen ? "t-gold italic" : "t-paper"}`}>{item.q}</span>
                <span
                  aria-hidden="true"
                  className={`mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                    isOpen ? "rotate-45 border-gold-2 text-gold-1" : "border-line text-champagne"
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
            </h3>
            <div id={`faq-${i}`} data-answer role="region" className="overflow-hidden" style={{ height: i === 0 ? "auto" : 0 }}>
              <p className="t-paper-soft max-w-2xl pb-7 text-[1.02rem] leading-relaxed">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
