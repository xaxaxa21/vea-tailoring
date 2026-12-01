"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { type Locale, localePath } from "@/lib/i18n";
import { ateliers, project } from "@/lib/locations";

const SIZE = 1000;
/* Label placement for the dense Titan cluster; everything else sits to the right of its pin. */
const LABELS: Record<string, { x: number; y: number; anchor: "start" | "middle" | "end" }> = {
  minis: { x: -30, y: 7, anchor: "end" },
  trapezului: { x: 0, y: 52, anchor: "middle" },
  "iosif-albu": { x: 0, y: -32, anchor: "middle" },
  pallady: { x: 0, y: 52, anchor: "middle" },
};
const RIGHT = { x: 30, y: 7, anchor: "start" as const };

/* Thread order: one loop through the network, north to south and back, so the stitch reads as one seam. */
const ORDER = [
  "domino-plaza",
  "piata-gemeni",
  "piata-vitan",
  "ramnicu-valcea",
  "popesti-leordeni",
  "trapezului",
  "pallady",
  "gura-ialomitei",
  "iosif-albu",
  "minis",
  "titan",
  "piata-delfinului",
];

/**
 * Stylised map of the VEA network: no tiles, no third-party map, a few KB of
 * SVG. Pins are the four-hole buttons from the shop sign, sewn together by one
 * gold thread. Every pin is a link to its atelier page. `active` highlights one
 * atelier (used on atelier pages).
 */
export function AteliersMap({
  locale,
  active,
  highlight,
  matching,
  className = "",
  label,
}: {
  locale: Locale;
  active?: string;
  /** Externally hovered atelier (e.g. from a list next to the map). */
  highlight?: string | null;
  /** Ateliers that match the visitor's service filter; others are dimmed. */
  matching?: Set<string>;
  className?: string;
  label: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [ownHover, setHover] = useState<string | null>(null);
  const hover = ownHover ?? highlight ?? null;

  const points = ORDER.map((slug) => ateliers.find((a) => a.slug === slug)!).map((a) => {
    const p = project(a.lat, a.lng);
    return { a, x: p.x * SIZE, y: p.y * SIZE };
  });
  const thread = points
    .map((p, i) => {
      if (i === 0) return `M ${p.x} ${p.y}`;
      const prev = points[i - 1];
      const mx = (prev.x + p.x) / 2;
      const my = (prev.y + p.y) / 2 - 18;
      return `Q ${mx} ${my} ${p.x} ${p.y}`;
    })
    .join(" ");

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
        tl.fromTo("[data-map-thread]", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 2.2, ease: "power2.inOut" })
          .from("[data-map-pin]", { scale: 0, transformOrigin: "50% 50%", duration: 0.7, ease: "back.out(2.5)", stagger: 0.07 }, 0.2)
          .from("[data-map-label]", { autoAlpha: 0, duration: 0.6, stagger: 0.05 }, 0.8)
          .from("[data-map-ring]", { scale: 0.6, autoAlpha: 0, duration: 1.6, ease: "silk", stagger: 0.15 }, 0);
      });
    },
    { scope: root },
  );

  const centre = project(44.418, 26.168);

  return (
    <div ref={root} className={`card relative overflow-hidden rounded-[2rem] ${className}`}>
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="block h-auto w-full" role="img" aria-label={label}>
        <defs>
          <pattern id="weave" width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M0 22 L22 0" stroke="rgb(233 213 170 / 0.05)" strokeWidth="1" />
          </pattern>
          <radialGradient id="glow" cx="0.6" cy="0.42" r="0.6">
            <stop offset="0" stopColor="rgb(214 174 94 / 0.16)" />
            <stop offset="1" stopColor="rgb(214 174 94 / 0)" />
          </radialGradient>
        </defs>
        <rect width={SIZE} height={SIZE} fill="url(#weave)" />
        <rect width={SIZE} height={SIZE} fill="url(#glow)" />
        {/* Tape-measure rings around the Titan heartland. */}
        {[140, 280, 420].map((r) => (
          <circle
            key={r}
            data-map-ring
            cx={centre.x * SIZE}
            cy={centre.y * SIZE}
            r={r}
            fill="none"
            stroke="rgb(214 174 94 / 0.16)"
            strokeDasharray="2 10"
            strokeWidth="1.5"
          />
        ))}
        <text x="40" y="70" className="fill-[rgb(233_213_170/0.35)] text-[22px] font-bold tracking-[0.3em] uppercase">
          București · Ilfov
        </text>
        <text x="40" y={SIZE - 40} className="fill-[rgb(233_213_170/0.3)] text-[18px] tracking-[0.2em]">
          N ↑
        </text>

        <path data-map-thread d={thread} fill="none" stroke="#d6ae5e" strokeWidth="3" strokeDasharray="3 11" strokeLinecap="round" />

        {points.map(({ a, x, y }) => {
          const on = a.slug === active || a.slug === hover;
          const dim = matching ? !matching.has(a.slug) : false;
          const label = LABELS[a.slug] ?? RIGHT;
          return (
            <Link
              key={a.slug}
              href={localePath(locale, `/ateliere/${a.slug}`)}
              aria-label={`VEA ${a.name}`}
              onMouseEnter={() => setHover(a.slug)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(a.slug)}
              onBlur={() => setHover(null)}
            >
              <g transform={`translate(${x} ${y})`} className="transition-opacity duration-500" opacity={dim ? 0.22 : 1}>
                {a.slug === active && (
                  <circle r="34" fill="none" stroke="#f3d896" strokeWidth="2" className="origin-center animate-ping [animation-duration:2.4s]" />
                )}
                <g data-map-pin style={{ transformBox: "fill-box" }}>
                  <circle r={on ? 21 : 16} fill={on ? "url(#pinOn)" : "url(#pin)"} stroke="#f3d896" strokeWidth="1.5" className="transition-all duration-300" />
                  {[-1, 1].flatMap((dx) => [-1, 1].map((dy) => <circle key={`${dx}${dy}`} cx={dx * 4.5} cy={dy * 4.5} r="2.2" fill="#1a1207" />))}
                </g>
                <text
                  data-map-label
                  x={label.x}
                  y={label.y}
                  textAnchor={label.anchor}
                  className={`text-[24px] font-semibold transition-colors ${on ? "fill-[#fff2c9] text-[30px]" : "fill-[rgb(233_213_170/0.75)] max-md:hidden"}`}
                  style={{ paintOrder: "stroke", stroke: "rgb(7 6 5 / 0.85)", strokeWidth: 6 }}
                >
                  {a.short}
                </text>
              </g>
            </Link>
          );
        })}
        <defs>
          <radialGradient id="pin" cx="0.35" cy="0.3" r="0.9">
            <stop offset="0" stopColor="#fff2c9" />
            <stop offset="0.55" stopColor="#c99a48" />
            <stop offset="1" stopColor="#6d4c1a" />
          </radialGradient>
          <radialGradient id="pinOn" cx="0.35" cy="0.3" r="0.9">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.5" stopColor="#f3d896" />
            <stop offset="1" stopColor="#a77a32" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}
