"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { AddonBadges, ServiceFilterChips } from "@/components/ateliers/service-filter";
import { ButtonMark, Scissors } from "@/components/brand/scissors";
import { PhoneIcon } from "@/components/layout/header";
import { getDict } from "@/lib/dict";
import { localMatches, normalize, type Place } from "@/lib/gazetteer";
import { gsap, useGSAP } from "@/lib/gsap";
import { type Locale, localePath } from "@/lib/i18n";
import { GoogleRating } from "@/components/ateliers/rating";
import { ateliers, directionsHref, fullAddress, nearestAteliers, type ServiceFilter, telOf } from "@/lib/locations";
import { useLenis } from "@/components/motion/smooth-scroll";

function Spinner({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`animate-spin ${className}`} fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

type Status = "idle" | "searching" | "locating" | "error" | "denied" | "empty";

/**
 * Nearest-atelier finder. Type an address anywhere in Romania (autocomplete
 * from /api/geocode + instant local neighbourhoods + VEA ateliers by name), or
 * use the device location. Returns the three closest ateliers with distance.
 * ARIA 1.2 combobox: arrows, Enter, Escape all work; results are announced.
 */
export function Finder({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const f = t.finder;
  const inputId = useId();
  const listId = useId();
  const root = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const warmed = useRef(false);
  const lenis = useLenis();
  const cache = useRef(new Map<string, Place[]>());
  const abort = useRef<AbortController | null>(null);

  const [query, setQuery] = useState("");
  const [options, setOptions] = useState<Place[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [status, setStatus] = useState<Status>("idle");
  const [origin, setOrigin] = useState<Place | null>(null);
  const [filter, setFilter] = useState<ServiceFilter>("all");

  const fmt = useMemo(
    () => new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "en-GB", { maximumFractionDigits: 1, minimumFractionDigits: 1 }),
    [locale],
  );

  /* VEA ateliers are suggestions too ("ozana" -> Atelier VEA Ozana). */
  const atelierMatches = useCallback((q: string): Place[] => {
    const n = normalize(q);
    if (n.length < 2) return [];
    return ateliers
      .filter((a) => normalize(a.name).includes(n) || normalize(a.area).includes(n))
      .slice(0, 2)
      .map((a) => ({ id: `a-${a.slug}`, label: `VEA ${a.name}`, sub: `${a.area}, ${a.sector}`, lat: a.lat, lng: a.lng, source: "local" as const }));
  }, []);

  /* Debounced search: local first (instant), remote merged in when it answers. */
  useEffect(() => {
    const q = query.trim();
    if (origin && q === origin.label) return;
    if (q.length < 2) {
      setOptions([]);
      setOpen(false);
      setStatus("idle");
      return;
    }
    const local = [...atelierMatches(q), ...localMatches(q)];
    setOptions(local);
    setOpen(local.length > 0);
    setActive(-1);
    if (q.length < 3) return;

    const key = normalize(q);
    const cached = cache.current.get(key);
    if (cached) {
      const merged = [...local, ...cached];
      setOptions(merged);
      setOpen(true);
      setStatus(merged.length ? "idle" : "empty");
      return;
    }

    /* Open the list right away with a loading row, so the wait never looks broken. */
    setStatus("searching");
    setOpen(true);
    const timer = window.setTimeout(async () => {
      abort.current?.abort();
      const controller = new AbortController();
      abort.current = controller;
      try {
        const res = await fetch(`/api/geocode?q=${encodeURIComponent(q)}`, { signal: controller.signal });
        const data = (await res.json()) as { results: Place[] };
        cache.current.set(key, data.results);
        const merged = [...local, ...data.results];
        setOptions(merged);
        setOpen(true);
        setStatus(merged.length ? "idle" : "empty");
      } catch (error) {
        if ((error as Error).name !== "AbortError") setStatus(local.length ? "idle" : "error");
      }
    }, 180);
    return () => window.clearTimeout(timer);
  }, [query, origin, atelierMatches]);

  const choose = (place: Place) => {
    abort.current?.abort();
    setOrigin(place);
    setQuery(place.label);
    setOpen(false);
    setActive(-1);
    setStatus("idle");
    /* Drop the phone keyboard so the results have the screen. */
    inputRef.current?.blur();
  };

  /* Bring the results into view. Skipped only when they already sit at the top of the screen. */
  const scrollToResults = useCallback(() => {
    const el = resultsRef.current;
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 96;
    /* Lenis only drives wheel scrolling; on touch it jumps, so phones get native smooth scroll. */
    if (lenis && !window.matchMedia("(pointer: coarse)").matches) lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [lenis]);

  useEffect(() => {
    if (!origin) return;
    const timer = window.setTimeout(() => {
      const el = resultsRef.current;
      if (el && el.getBoundingClientRect().top > 160) scrollToResults();
    }, 320);
    return () => window.clearTimeout(timer);
  }, [origin, scrollToResults]);

  /* First focus: wake the geocode route so the first real search isn't a cold start. */
  const warm = () => {
    if (warmed.current) return;
    warmed.current = true;
    fetch("/api/geocode?q=").catch(() => {});
  };

  const locate = () => {
    if (!("geolocation" in navigator)) {
      setStatus("denied");
      return;
    }
    setStatus("locating");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        choose({ id: "me", label: f.yourLocation, sub: "", lat: pos.coords.latitude, lng: pos.coords.longitude, source: "local" });
      },
      () => setStatus("denied"),
      { enableHighAccuracy: false, timeout: 9000, maximumAge: 300000 },
    );
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(options.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      const pick = options[active >= 0 ? active : 0];
      if (pick) {
        e.preventDefault();
        choose(pick);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const nearest = origin ? nearestAteliers(origin.lat, origin.lng, 3, undefined, filter) : [];

  /* Results arrive: the tape measure runs out, the shears slide to the atelier, cards rise. */
  useGSAP(
    () => {
      if (!origin || !resultsRef.current) return;
      if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
      const tl = gsap.timeline({ defaults: { ease: "silk" } });
      tl.fromTo("[data-tape]", { scaleX: 0 }, { scaleX: 1, duration: 1.1, transformOrigin: "0% 50%" })
        .fromTo("[data-tape-shears]", { left: "0%" }, { left: "100%", duration: 1.1 }, 0)
        .from("[data-result]", { y: 40, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.25)
        .from("[data-result-img]", { scale: 1.25, duration: 1.4 }, 0.25);
    },
    { scope: resultsRef, dependencies: [origin?.id, origin?.lat, filter], revertOnUpdate: true },
  );

  /* "Found" banner pops in the search card: the cue to look down. */
  useGSAP(
    () => {
      if (!origin) return;
      if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
      gsap.from("[data-found]", { y: -10, autoAlpha: 0, scale: 0.97, duration: 0.6, ease: "back.out(1.7)" });
    },
    { scope: root, dependencies: [origin?.id, origin?.lat], revertOnUpdate: true },
  );

  const loading = status === "searching" || status === "locating";

  const statusText =
    status === "searching" ? f.searching : status === "locating" ? f.locating : status === "empty" ? f.noResults : status === "denied" ? f.geoDenied : status === "error" ? f.error : "";

  return (
    <div ref={root} className="relative">
      {/* Search field */}
      <div className="card card-stitch rounded-[1.75rem] p-3 sm:p-4" data-reveal>
        <p className="type-index block px-3 pt-1 pb-3 text-gold-2">{f.filterStep}</p>
        <ServiceFilterChips locale={locale} value={filter} onChange={setFilter} />
        <div className="stitch-h mx-1 my-5 opacity-30" aria-hidden="true" />
        <label htmlFor={inputId} className="type-index block px-3 text-gold-2">
          {f.addressStep}
        </label>
        <div className="relative mt-2">
          {loading ? (
            <Spinner className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-gold-2" />
          ) : (
            <svg viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-gold-2" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
          )}
          <input
            ref={inputRef}
            id={inputId}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="street-address"
            spellCheck={false}
            role="combobox"
            aria-expanded={open}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
            placeholder={f.placeholder}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (origin && e.target.value !== origin.label) setOrigin(null);
            }}
            onKeyDown={onKeyDown}
            onFocus={() => {
              warm();
              if (options.length) setOpen(true);
            }}
            onBlur={() => window.setTimeout(() => setOpen(false), 150)}
            className="h-16 w-full rounded-2xl border border-line bg-ink-0/60 pr-14 pl-12 text-[1.05rem] text-cream placeholder:text-mist/80 focus:border-gold-2 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setOrigin(null);
              }}
              aria-label={f.clear}
              className="absolute top-1/2 right-3 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-champagne/70 hover:text-cream"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          )}

          {open && (options.length > 0 || status === "searching") && (
            <ul
              id={listId}
              role="listbox"
              aria-label={f.suggestionsHint}
              className="absolute inset-x-0 top-[calc(100%+0.5rem)] z-30 max-h-[52vh] overflow-auto rounded-2xl border border-line bg-ink-1/95 p-1.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl"
            >
              {options.map((opt, i) => (
                <li
                  key={opt.id + i}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(opt)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl px-3 py-3 ${i === active ? "bg-gold-2/12" : ""}`}
                >
                  {opt.id.startsWith("a-") ? (
                    <ButtonMark className="mt-0.5 h-5 w-5 shrink-0" />
                  ) : (
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-2" aria-hidden="true" />
                  )}
                  <span className="min-w-0">
                    <span className="block truncate text-[0.98rem] font-semibold text-cream">{opt.label}</span>
                    {opt.sub && <span className="block truncate text-xs text-mist">{opt.sub}</span>}
                  </span>
                </li>
              ))}
              {status === "searching" && (
                <li role="presentation" aria-hidden="true" className="px-3 py-3">
                  <span className="flex items-center gap-3 text-sm text-champagne/80">
                    <Spinner className="h-4 w-4 shrink-0 text-gold-2" />
                    {f.searching}
                  </span>
                  {options.length === 0 && (
                    <span className="mt-4 block space-y-3">
                      {[0, 1].map((i) => (
                        <span key={i} className="block animate-pulse">
                          <span className="block h-3 w-3/5 rounded-full bg-cream/10" />
                          <span className="mt-2 block h-2.5 w-2/5 rounded-full bg-cream/5" />
                        </span>
                      ))}
                    </span>
                  )}
                </li>
              )}
            </ul>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <button type="button" onClick={locate} disabled={status === "locating"} aria-busy={status === "locating"} className="btn btn-ghost !min-h-11 !px-4 !text-sm">
            {status === "locating" ? (
              <Spinner className="h-4 w-4" />
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="12" cy="12" r="3.5" />
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
              </svg>
            )}
            {f.useLocation}
          </button>
          <p className="px-2 text-xs text-mist" role="status" aria-live="polite">
            {statusText}
          </p>
        </div>

        {/* Done: say so, and point down to the results (tap scrolls there). */}
        {origin && (
          <button
            type="button"
            data-found
            onClick={scrollToResults}
            className="mt-4 flex w-full items-center gap-3 rounded-2xl border border-gold-2/40 bg-gold-2/10 px-4 py-3.5 text-left"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink-0" style={{ backgroundImage: "var(--foil)" }} aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-cream">
                {f.found(nearest.length)}
              </span>
              <span className="mt-0.5 block text-xs text-gold-1">{f.seeResults}</span>
            </span>
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 animate-bounce text-gold-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </button>
        )}
      </div>
      <p className="mt-3 px-2 text-xs text-mist/80">{f.privacy}</p>

      {/* Results */}
      {origin && (
        <div ref={resultsRef} className="mt-10 scroll-mt-24" aria-live="polite">
          <p className="type-index text-mist">
            {f.resultsFor} <span className="text-gold-1">{origin.label}</span>
            {filter !== "all" && (
              <>
                {" · "}
                {f.filteredBy}: <span className="text-gold-1">{f.filters[filter]}</span>
              </>
            )}
          </p>

          {/* Tape measure: you ----✂ atelier */}
          <div className="relative mt-6 mb-10 h-10" aria-hidden="true">
            <div className="absolute top-1/2 left-0 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-gold-1 bg-ink-0" />
            <div data-tape className="stitch-h absolute top-1/2 right-6 left-3 -translate-y-1/2" />
            <div className="absolute inset-x-3 top-[calc(50%+10px)] flex justify-between">
              {Array.from({ length: 21 }).map((_, i) => (
                <span key={i} className={`w-px bg-gold-2/50 ${i % 5 === 0 ? "h-2.5" : "h-1.5"}`} />
              ))}
            </div>
            <div data-tape-shears className="absolute top-1/2 left-full w-12 -translate-x-full -translate-y-1/2">
              <Scissors className="h-auto w-full" />
            </div>
          </div>

          <ol className="grid gap-4 md:grid-cols-3">
            {nearest.map(({ atelier, km }, i) => (
              <li key={atelier.slug} data-result className={`card card-stitch overflow-hidden rounded-[1.75rem] ${i === 0 ? "md:col-span-3 md:grid md:grid-cols-2" : ""}`}>
                <div className={`relative overflow-hidden ${i === 0 ? "aspect-[16/10] md:aspect-auto md:min-h-80" : "aspect-[16/9]"}`}>
                  <div data-result-img className="absolute inset-0">
                    <Image src={atelier.image} alt="" fill sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 33vw, 100vw"} className="img-tint object-cover" />
                  </div>
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(7_6_5/0.85))]" />
                  {i === 0 && (
                    <span className="absolute top-4 left-4 rounded-full px-3 py-1.5 text-[0.68rem] font-bold tracking-[0.2em] text-ink-0 uppercase" style={{ backgroundImage: "var(--foil)" }}>
                      {f.nearest}
                    </span>
                  )}
                </div>
                <div className="relative p-6 sm:p-7">
                  <p className="type-index text-mist">
                    {atelier.area} · {atelier.sector}
                  </p>
                  <h3 className={`${i === 0 ? "type-h2" : "type-h3"} mt-2`}>
                    <span className="t-paper">VEA </span>
                    <span className="t-gold italic-payoff">{atelier.name}</span>
                  </h3>
                  <p className="mt-2 text-sm text-champagne/75">{fullAddress(atelier)}</p>
                  <AddonBadges atelier={atelier} locale={locale} className="mt-3" />
                  <GoogleRating value={atelier.rating.value} count={atelier.rating.count} locale={locale} className="mt-3" />
                  <p className="mt-4 flex items-baseline gap-2">
                    <span className="font-display t-gold-sheen text-4xl">{t.common.kmAway(fmt.format(km))}</span>
                    <span className="text-xs text-mist">{t.common.straightLine}</span>
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <Link href={localePath(locale, `/ateliere/${atelier.slug}`)} className={`btn ${i === 0 ? "btn-gold" : "btn-ghost"} !min-h-12 !text-sm`}>
                      {t.common.viewAtelier}
                    </Link>
                    <a href={directionsHref(atelier)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-12 !text-sm">
                      {t.common.directions}
                    </a>
                    {i === 0 && (
                      <a href={telOf(atelier.phone)} className="btn btn-ghost !min-h-12 !text-sm">
                        <PhoneIcon /> {t.common.callUs}
                      </a>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
