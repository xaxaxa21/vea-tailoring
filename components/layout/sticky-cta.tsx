"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { PhoneIcon } from "@/components/layout/header";
import { getDict } from "@/lib/dict";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { type Locale, localePath, stripLocale } from "@/lib/i18n";
import { atelierBySlug, telOf } from "@/lib/locations";
import { telHref } from "@/lib/site";

/**
 * Thumb-zone action bar for phones (the 80%): call + nearest atelier, always
 * one tap away once the visitor has scrolled past the first screen. Hidden on
 * desktop, where the header carries both.
 */
export function StickyCta({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const bar = useRef<HTMLDivElement>(null);
  /* On an atelier page, "call" dials that atelier (two numbers are in use across the network). */
  const slug = stripLocale(usePathname()).match(/^\/ateliere\/([^/]+)/)?.[1];
  const atelier = slug ? atelierBySlug(slug) : undefined;
  const callHref = atelier ? telOf(atelier.phone) : telHref;

  useGSAP(() => {
    const el = bar.current;
    if (!el) return;
    gsap.set(el, { yPercent: 140 });
    const st = ScrollTrigger.create({
      start: () => window.innerHeight * 0.8,
      end: "max",
      onToggle: (self) => gsap.to(el, { yPercent: self.isActive ? 0 : 140, duration: 0.6, ease: "silk" }),
    });
    return () => st.kill();
  });

  return (
    <div
      ref={bar}
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex gap-2 rounded-full border border-line bg-ink-0/80 p-1.5 shadow-[0_20px_50px_-10px_rgb(0_0_0/0.9)] backdrop-blur-xl lg:hidden"
    >
      <a href={callHref} className="btn btn-ghost !min-h-12 flex-1 !px-3 !text-sm">
        <PhoneIcon /> {t.nav.call}
      </a>
      <Link href={`${localePath(locale, "/")}#finder`} className="btn btn-gold !min-h-12 flex-[1.6] !px-3 !text-sm">
        {t.nav.finder}
      </Link>
    </div>
  );
}
