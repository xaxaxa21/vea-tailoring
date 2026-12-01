"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { useLenis } from "@/components/motion/smooth-scroll";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * Page transitions, in the house language: leaving a page, two halves of silk
 * close over it and a stitch sews them together; arriving, the shears cut along
 * the stitch and the halves fall away (the hero's cut, in miniature).
 * Also plays on first load, so it doubles as the preloader.
 *
 * Internal link clicks are intercepted (capture phase) so the close can play
 * before the router navigates. Modified clicks, new tabs, downloads, external
 * links and same-page hash links pass straight through.
 * Reduced motion: never rendered visible, links behave natively.
 */
export function PageCurtain() {
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const busy = useRef(false);
  const { contextSafe } = useGSAP({ scope: root });

  const open = contextSafe(() => {
    const el = root.current;
    if (!el) return;
    el.classList.add("curtain-ready");
    if (!window.matchMedia(MOTION_OK).matches) {
      gsap.set(el, { autoAlpha: 0 });
      return;
    }
    busy.current = true;
    gsap
      .timeline({
        defaults: { ease: "silk" },
        onComplete: () => {
          gsap.set(el, { autoAlpha: 0 });
          busy.current = false;
        },
      })
      .set(el, { autoAlpha: 1 })
      .set("[data-c-half=top]", { yPercent: 0 })
      .set("[data-c-half=bottom]", { yPercent: 0 })
      .set("[data-c-stitch]", { scaleX: 1 })
      .fromTo("[data-c-shears]", { left: "-8%" }, { left: "108%", duration: 0.55, ease: "power2.inOut" })
      .fromTo("[data-c-cut]", { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: "power2.inOut", transformOrigin: "0% 50%" }, "<")
      .fromTo("[data-c-blade=a]", { rotate: -16 }, { rotate: 0, duration: 0.09, repeat: 5, yoyo: true, ease: "none" }, "<")
      .fromTo("[data-c-blade=b]", { rotate: 16 }, { rotate: 0, duration: 0.09, repeat: 5, yoyo: true, ease: "none" }, "<")
      .to("[data-c-half=top]", { yPercent: -101, duration: 0.9, ease: "power3.inOut" }, 0.45)
      .to("[data-c-half=bottom]", { yPercent: 101, duration: 0.9, ease: "power3.inOut" }, 0.45)
      .to("[data-c-stitch], [data-c-cut]", { autoAlpha: 0, duration: 0.2 }, 0.45);
  });

  const close = contextSafe((done: () => void) => {
    const el = root.current;
    if (!el) return done();
    busy.current = true;
    lenis?.stop();
    gsap
      .timeline({
        defaults: { ease: "silk" },
        onComplete: () => {
          lenis?.start();
          done();
        },
      })
      .set(el, { autoAlpha: 1 })
      .set("[data-c-stitch], [data-c-cut]", { autoAlpha: 1 })
      .set("[data-c-cut]", { scaleX: 0 })
      .set("[data-c-shears]", { left: "-8%" })
      .fromTo("[data-c-half=top]", { yPercent: -101 }, { yPercent: 0, duration: 0.6, ease: "power3.inOut" }, 0)
      .fromTo("[data-c-half=bottom]", { yPercent: 101 }, { yPercent: 0, duration: 0.6, ease: "power3.inOut" }, 0)
      .fromTo("[data-c-stitch]", { scaleX: 0 }, { scaleX: 1, duration: 0.45, transformOrigin: "0% 50%" }, 0.3);
  });

  /* Every arrival (first load, link, back/forward) opens the curtain. */
  useEffect(() => {
    open();
  }, [pathname, open]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      if (/\.[a-z0-9]+$/i.test(url.pathname) || url.pathname.startsWith("/api")) return;
      if (!window.matchMedia(MOTION_OK).matches) return;
      e.preventDefault();
      e.stopPropagation();
      if (busy.current) return;
      close(() => router.push(url.pathname + url.search + url.hash));
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [close, router]);

  return (
    <div ref={root} className="curtain fixed inset-0 z-[80] overflow-hidden" aria-hidden="true">
      <div data-c-half="top" className="surface-silk absolute inset-x-0 top-0 h-[50.5%] overflow-hidden">
        <div className="pattern-frame" />
        <p className="font-display t-gold absolute inset-x-0 bottom-6 text-center text-5xl leading-none font-semibold md:text-7xl">VEA</p>
      </div>
      <div data-c-half="bottom" className="surface-silk absolute inset-x-0 bottom-0 h-[50.5%] overflow-hidden">
        <div className="pattern-frame" />
        <p className="absolute inset-x-0 top-6 text-center text-[0.65rem] font-bold tracking-[0.5em] text-champagne/80 uppercase">Croitorie</p>
      </div>
      <div data-c-stitch className="stitch-h absolute inset-x-0 top-1/2 -translate-y-1/2" />
      <div data-c-cut className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#fff6dc]" style={{ transform: "scaleX(0)" }} />
      <div data-c-shears className="absolute top-1/2 w-16 -translate-x-1/2 -translate-y-1/2 md:w-20" style={{ left: "-8%" }}>
        <CurtainShears />
      </div>
    </div>
  );
}

/* Shears with their own blade hooks so the curtain snip never touches other scissors on the page. */
function CurtainShears() {
  return (
    <svg viewBox="0 0 124 60" className="block h-auto w-full" overflow="visible">
        <defs>
          <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff2c9" />
            <stop offset="0.5" stopColor="#c99a48" />
            <stop offset="1" stopColor="#f1d48f" />
          </linearGradient>
        </defs>
        <g data-c-blade="b" style={{ transformOrigin: "60px 30px", transformBox: "view-box" }}>
          <path d="M60 28.4 L117 32.6 Q121.5 34.4 117 35.4 L58 33.2 Z" fill="url(#cg)" />
          <path d="M60 31 Q46 33 32 39.5" stroke="url(#cg)" strokeWidth="4.2" strokeLinecap="round" fill="none" />
          <circle cx="23.5" cy="43.5" r="9.6" stroke="url(#cg)" strokeWidth="3.8" fill="none" />
        </g>
        <g data-c-blade="a" style={{ transformOrigin: "60px 30px", transformBox: "view-box" }}>
          <path d="M60 31.6 L117 27.4 Q121.5 25.6 117 24.6 L58 26.8 Z" fill="url(#cg)" />
          <path d="M60 29 Q46 27 32 20.5" stroke="url(#cg)" strokeWidth="4.2" strokeLinecap="round" fill="none" />
          <circle cx="23.5" cy="16.5" r="9.6" stroke="url(#cg)" strokeWidth="3.8" fill="none" />
        </g>
        <circle cx="60" cy="30" r="2.8" fill="#2a1d0a" stroke="url(#cg)" strokeWidth="1.4" />
    </svg>
  );
}
