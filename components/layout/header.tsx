"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Scissors } from "@/components/brand/scissors";
import { useLenis } from "@/components/motion/smooth-scroll";
import { getDict } from "@/lib/dict";
import { CURTAIN_REVEAL, gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { type Locale, localeNames, localePath, locales, stripLocale } from "@/lib/i18n";
import { site, telHref } from "@/lib/site";

export function Header({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const pathname = usePathname();
  const bare = stripLocale(pathname);
  const bar = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lenis = useLenis();

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/ateliere", label: t.nav.ateliers },
    { href: "/servicii", label: t.nav.services },
    { href: "/despre", label: t.nav.about },
  ];
  const isActive = (href: string) => (href === "/" ? bare === "/" : bare.startsWith(href));

  /* Hide on scroll down, return on scroll up; glass once off the top. */
  useGSAP(() => {
    const el = bar.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        setScrolled(self.scroll() > 40);
        if (document.documentElement.dataset.menu === "open") return;
        const hide = self.direction === 1 && self.scroll() > 220;
        gsap.to(el, { yPercent: hide ? -110 : 0, duration: 0.5, ease: "silk", overwrite: "auto" });
      },
    });
    gsap.from(el, { yPercent: -100, autoAlpha: 0, duration: 1, ease: "silk", delay: CURTAIN_REVEAL + 0.2 });
    return () => st.kill();
  });

  /* Menu: curtain drops from the top edge, links rise one by one, scissors snip. */
  const { contextSafe } = useGSAP({ scope: menu });
  const toggle = contextSafe((next: boolean) => {
    setOpen(next);
    document.documentElement.dataset.menu = next ? "open" : "closed";
    document.documentElement.style.overflow = next ? "hidden" : "";
    if (next) lenis?.stop();
    else lenis?.start();
    const panel = menu.current;
    if (!panel) return;
    const reduce = !window.matchMedia(MOTION_OK).matches;
    if (next) {
      gsap.set(panel, { display: "flex" });
      if (reduce) return;
      gsap
        .timeline()
        .fromTo(panel, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "silk" })
        .from("[data-menu-item]", { yPercent: 120, duration: 0.9, ease: "silk", stagger: 0.06 }, 0.2)
        .from("[data-menu-foot]", { autoAlpha: 0, y: 20, duration: 0.6, ease: "silk" }, 0.45)
        .fromTo("[data-blade=a]", { rotate: -18 }, { rotate: 0, duration: 0.35, ease: "snip", repeat: 1, yoyo: true }, 0.3)
        .fromTo("[data-blade=b]", { rotate: 18 }, { rotate: 0, duration: 0.35, ease: "snip", repeat: 1, yoyo: true }, 0.3);
    } else {
      if (reduce) {
        gsap.set(panel, { display: "none" });
        return;
      }
      gsap.to(panel, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.6,
        ease: "silk",
        onComplete: () => {
          gsap.set(panel, { display: "none" });
        },
      });
    }
  });

  useEffect(() => {
    if (open) toggle(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && toggle(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, toggle]);

  return (
    <>
      <a
        href="#main"
        className="fixed top-2 left-2 z-[90] -translate-y-20 rounded-full bg-cream px-4 py-2 text-sm font-bold text-ink-0 focus:translate-y-0"
      >
        {t.nav.skip}
      </a>
      <div ref={bar} className="fixed inset-x-0 top-0 z-50">
        <div
          className={`wrap flex h-16 items-center justify-between gap-4 transition-[background,border-color,backdrop-filter] duration-500 md:h-20 ${
            scrolled ? "border-b border-line bg-ink-0/70 backdrop-blur-xl" : "border-b border-transparent"
          }`}
        >
          <Link href={localePath(locale, "/")} aria-label="VEA Croitorie" className="relative z-10">
            <Logo />
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={localePath(locale, link.href)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`group relative px-4 py-2 text-sm font-semibold tracking-wide transition-colors ${
                      isActive(link.href) ? "text-gold-1" : "text-champagne/80 hover:text-cream"
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`stitch-h absolute inset-x-4 bottom-0.5 origin-left transition-transform duration-500 ${
                        isActive(link.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-2">
            <LangSwitch locale={locale} bare={bare} className="hidden sm:flex" />
            <a href={telHref} className="btn btn-gold !hidden !min-h-11 !px-5 !text-sm md:!inline-flex">
              <PhoneIcon /> {site.phoneDisplay}
            </a>
            <a href={telHref} aria-label={`${t.nav.call}: ${site.phoneDisplay}`} className="btn btn-ghost !min-h-11 !w-11 !p-0 md:!hidden">
              <PhoneIcon />
            </a>
            <button
              type="button"
              onClick={() => toggle(!open)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? t.nav.close : t.nav.menu}
              className="btn btn-ghost !min-h-11 !w-11 !p-0 lg:!hidden"
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-[1.5px] w-full bg-cream transition-all duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[1.5px] w-full bg-cream transition-all duration-500 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={menu}
        id="site-menu"
        className="surface-silk fixed inset-0 z-40 hidden flex-col justify-between px-[var(--gutter)] pt-28 pb-10"
        aria-hidden={!open}
      >
        <div className="pattern-frame" />
        <nav aria-label="Mobil">
          <ul className="space-y-1">
            {links.map((link, i) => (
              <li key={link.href} className="overflow-hidden">
                <Link
                  data-menu-item
                  href={localePath(locale, link.href)}
                  onClick={() => toggle(false)}
                  className="flex items-baseline gap-4 py-1.5"
                >
                  <span className="type-index text-gold-2">0{i + 1}</span>
                  <span className={`font-display text-[clamp(2.6rem,12vw,4rem)] leading-none ${isActive(link.href) ? "t-gold italic" : "t-paper"}`}>
                    {link.label}
                  </span>
                </Link>
              </li>
            ))}
            <li className="overflow-hidden">
              <Link
                data-menu-item
                href={`${localePath(locale, "/")}#finder`}
                onClick={() => toggle(false)}
                className="mt-4 flex items-center gap-3 py-2"
              >
                <Scissors className="h-6 w-12" />
                <span className="t-gold font-display text-2xl italic">{t.nav.finder}</span>
              </Link>
            </li>
          </ul>
        </nav>
        <div data-menu-foot className="space-y-6">
          <div className="stitch-h" />
          <div className="flex items-center justify-between gap-4">
            <LangSwitch locale={locale} bare={bare} />
            <a href={telHref} className="btn btn-gold !min-h-12">
              <PhoneIcon /> {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

function LangSwitch({ locale, bare, className = "" }: { locale: Locale; bare: string; className?: string }) {
  return (
    <div className={`flex items-center rounded-full border border-line p-1 ${className}`} role="group" aria-label="Language">
      {locales.map((l) => (
        <Link
          key={l}
          href={localePath(l, bare)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          title={localeNames[l].name}
          className={`grid h-9 min-w-10 place-items-center rounded-full px-2 text-xs font-bold tracking-widest transition-colors ${
            l === locale ? "bg-[var(--foil-sheen)] text-ink-0" : "text-champagne/70 hover:text-cream"
          }`}
          style={l === locale ? { backgroundImage: "var(--foil)" } : undefined}
        >
          {localeNames[l].short}
        </Link>
      ))}
    </div>
  );
}

export function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" strokeLinejoin="round" />
    </svg>
  );
}
