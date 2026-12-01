"use client";

import { useEffect, useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Site-wide micro-motion, mounted once in the layout:
 *
 * 1. Fabric skew: photos ([data-skew]) lean slightly with scroll speed and
 *    settle back, like cloth that lags behind the hand. One CSS variable on
 *    <html> drives every photo, so the cost is a single style write per frame.
 * 2. Thread progress: a gold stitch at the very top sews itself as you read.
 * 3. Magnetic buttons (mouse/trackpad only): every .btn leans toward the
 *    cursor (GSAP x/y: GSAP already owns these elements' transforms after
 *    their reveal) and its foil catches the light where the pointer is.
 */
export function FabricFx() {
  const thread = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      const html = document.documentElement;
      const state = { skew: 0 };
      const toSkew = gsap.quickTo(state, "skew", {
        duration: 0.6,
        ease: "power3.out",
        onUpdate: () => html.style.setProperty("--skew", `${state.skew.toFixed(3)}deg`),
      });
      /* Scroll events stop when the scroll stops, so the cloth is told to settle explicitly. */
      const settle = gsap.delayedCall(0.12, () => toSkew(0)).pause();
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          toSkew(gsap.utils.clamp(-3.2, 3.2, self.getVelocity() / -420));
          settle.restart(true);
          if (thread.current) thread.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
        },
      });
      return () => {
        st.kill();
        settle.kill();
        html.style.removeProperty("--skew");
      };
    });
  });

  /* Magnetic buttons via delegation, so buttons on every page get it without wiring. */
  useEffect(() => {
    const fine = window.matchMedia(`(hover: hover) and (pointer: fine) and ${MOTION_OK}`);
    if (!fine.matches) return;
    const movers = new WeakMap<HTMLElement, { x: (v: number) => void; y: (v: number) => void }>();
    const get = (el: HTMLElement) => {
      let m = movers.get(el);
      if (!m) {
        m = {
          x: gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" }),
        };
        movers.set(el, m);
      }
      return m;
    };
    let current: HTMLElement | null = null;

    const onMove = (e: PointerEvent) => {
      const btn = (e.target as Element | null)?.closest?.<HTMLElement>(".btn") ?? null;
      if (current && current !== btn) {
        const m = get(current);
        m.x(0);
        m.y(0);
      }
      current = btn;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const m = get(btn);
      m.x(dx * 0.22);
      m.y(dy * 0.32);
      btn.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      btn.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    const onLeave = () => {
      if (!current) return;
      const m = get(current);
      m.x(0);
      m.y(0);
      current = null;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px]">
      <div ref={thread} className="stitch-h h-full origin-left !opacity-90" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}
