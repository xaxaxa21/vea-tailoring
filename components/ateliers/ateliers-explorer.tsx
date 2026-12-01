"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AteliersMap } from "@/components/ateliers/ateliers-map";
import { GoogleRating } from "@/components/ateliers/rating";
import { AddonBadges, ServiceFilterChips } from "@/components/ateliers/service-filter";
import { type Locale, localePath } from "@/lib/i18n";
import { ateliers, matchesFilter, type ServiceFilter } from "@/lib/locations";

/**
 * Map + list of every atelier. Hovering a name lights its pin and vice versa;
 * the service filter dims the ateliers that don't offer what the visitor needs.
 */
export function AteliersExplorer({ locale, mapLabel }: { locale: Locale; mapLabel: string }) {
  const [hover, setHover] = useState<string | null>(null);
  const [filter, setFilter] = useState<ServiceFilter>("all");
  const matching = useMemo(() => new Set(ateliers.filter((a) => matchesFilter(a, filter)).map((a) => a.slug)), [filter]);

  return (
    <div className="space-y-8">
      <div className="max-w-3xl" data-reveal>
        <ServiceFilterChips locale={locale} value={filter} onChange={setFilter} />
      </div>
      <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <AteliersMap locale={locale} highlight={hover} matching={matching} label={mapLabel} />
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2" data-reveal-group>
          {ateliers.map((a, i) => {
            const on = matching.has(a.slug);
            return (
              <li key={a.slug} className={`transition-opacity duration-500 ${on ? "" : "opacity-30"}`}>
                <Link
                  href={localePath(locale, `/ateliere/${a.slug}`)}
                  onMouseEnter={() => setHover(a.slug)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(a.slug)}
                  onBlur={() => setHover(null)}
                  className="group flex min-h-16 items-start gap-4 rounded-2xl border border-line bg-ink-1/50 px-4 py-3 transition-colors hover:border-gold-2/60 hover:bg-ink-2"
                >
                  <span className="type-index w-6 pt-1.5 text-mist">{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1">
                    <span className="font-display t-paper block truncate text-xl leading-tight">{a.name}</span>
                    <span className="block truncate text-xs text-mist">{a.street}</span>
                    <GoogleRating value={a.rating.value} count={a.rating.count} locale={locale} className="mt-1 !text-xs" />
                    {a.addons.length > 0 && <AddonBadges atelier={a} locale={locale} base={false} className="mt-2" />}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
