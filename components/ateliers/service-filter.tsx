"use client";

import { useRef } from "react";
import { getDict } from "@/lib/dict";
import { gsap } from "@/lib/gsap";
import type { Locale } from "@/lib/i18n";
import { type Addon, type Atelier, countFor, type ServiceFilter, serviceFilters } from "@/lib/locations";

/**
 * Step one of the finder: what does the visitor need? Every atelier does
 * croitorie & retușuri; some add curățătorie, mercerie, broderie. Three
 * choices, each with how many ateliers have it. A radio group, so arrows and
 * Space work and screen readers announce the choice.
 */
export function ServiceFilterChips({
  locale,
  value,
  onChange,
  label,
}: {
  locale: Locale;
  value: ServiceFilter;
  onChange: (next: ServiceFilter) => void;
  label?: string;
}) {
  const f = getDict(locale).finder;
  const root = useRef<HTMLDivElement>(null);

  const pick = (next: ServiceFilter, el: HTMLElement) => {
    onChange(next);
    if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      gsap.fromTo(el, { scale: 0.96 }, { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.5)" });
      gsap.fromTo(el.querySelector("[data-chip-stitch]"), { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "silk", transformOrigin: "0% 50%" });
    }
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    const next = (i + step + serviceFilters.length) % serviceFilters.length;
    const btn = root.current?.querySelectorAll<HTMLElement>("[role=radio]")[next];
    btn?.focus();
    if (btn) pick(serviceFilters[next], btn);
  };

  return (
    <div ref={root}>
      <div role="radiogroup" aria-label={label ?? f.filterStep} className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {serviceFilters.map((id, i) => {
          const on = value === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              onClick={(e) => pick(id, e.currentTarget)}
              onKeyDown={(e) => onKey(e, i)}
              className={`relative flex min-h-16 items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3 text-left transition-colors duration-300 ${
                on ? "border-gold-2/80 bg-gold-2/10" : "border-line bg-ink-0/40 hover:border-gold-2/40"
              }`}
            >
              <span
                aria-hidden="true"
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors ${on ? "border-gold-1" : "border-[rgb(233_213_170/0.3)]"}`}
              >
                <span className={`h-2.5 w-2.5 rounded-full transition-transform duration-300 ${on ? "scale-100" : "scale-0"}`} style={{ backgroundImage: "var(--foil)" }} />
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block text-[0.95rem] font-bold ${on ? "text-gold-1" : "text-cream"}`}>{f.filters[id]}</span>
                <span className="block text-xs text-mist">{f.filterSub[id]}</span>
              </span>
              <span className="type-index shrink-0 text-mist">{f.count(countFor(id))}</span>
              <span data-chip-stitch aria-hidden="true" className={`stitch-h absolute inset-x-4 bottom-1.5 ${on ? "" : "opacity-0"}`} />
            </button>
          );
        })}
      </div>
      <p className="mt-3 px-1 text-xs leading-relaxed text-mist">{f.explain}</p>
    </div>
  );
}

const ADDON_DOT: Record<Addon, string> = {
  curatatorie: "bg-[#9fd3e6]",
  mercerie: "bg-gold-1",
  broderie: "bg-[#e29aa6]",
};

/** "Croitorie & retușuri" plus each add-on the atelier has, as small stitched tags. */
export function AddonBadges({ atelier, locale, base = true, className = "" }: { atelier: Atelier; locale: Locale; base?: boolean; className?: string }) {
  const t = getDict(locale).addons;
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label={t.base.name}>
      {base && (
        <li className="rounded-full border border-line px-2.5 py-1 text-[0.68rem] font-semibold text-champagne/80">{t.base.name}</li>
      )}
      {atelier.addons.map((addon) => (
        <li key={addon} className="flex items-center gap-1.5 rounded-full border border-gold-2/40 bg-gold-2/10 px-2.5 py-1 text-[0.68rem] font-bold text-gold-1">
          <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${ADDON_DOT[addon]}`} />
          {t[addon].name}
        </li>
      ))}
    </ul>
  );
}
