import { useId } from "react";

/**
 * VEA's tailor shears, drawn pointing right with the pivot at (60,30). Each half
 * (blade + ring) is its own group (data-blade="a" | "b") so GSAP can open and
 * close them around the pivot for the "snip".
 */
export function Scissors({ className = "", title }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, "");
  const gold = `g-${id}`;
  const edge = `e-${id}`;
  return (
    <svg
      viewBox="0 0 124 60"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      overflow="visible"
    >
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff2c9" />
          <stop offset="0.35" stopColor="#e8c67a" />
          <stop offset="0.6" stopColor="#b48638" />
          <stop offset="1" stopColor="#f1d48f" />
        </linearGradient>
        <linearGradient id={edge} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c9a04f" />
          <stop offset="1" stopColor="#fff6dc" />
        </linearGradient>
      </defs>
      <g data-blade="b" style={{ transformOrigin: "60px 30px", transformBox: "view-box" }}>
        <path d="M60 28.4 L117 32.6 Q121.5 34.4 117 35.4 L58 33.2 Z" fill={`url(#${edge})`} />
        <path d="M60 31 Q46 33 32 39.5" stroke={`url(#${gold})`} strokeWidth="4.2" strokeLinecap="round" fill="none" />
        <circle cx="23.5" cy="43.5" r="9.6" stroke={`url(#${gold})`} strokeWidth="3.8" fill="none" />
      </g>
      <g data-blade="a" style={{ transformOrigin: "60px 30px", transformBox: "view-box" }}>
        <path d="M60 31.6 L117 27.4 Q121.5 25.6 117 24.6 L58 26.8 Z" fill={`url(#${edge})`} />
        <path d="M60 29 Q46 27 32 20.5" stroke={`url(#${gold})`} strokeWidth="4.2" strokeLinecap="round" fill="none" />
        <circle cx="23.5" cy="16.5" r="9.6" stroke={`url(#${gold})`} strokeWidth="3.8" fill="none" />
      </g>
      <circle cx="60" cy="30" r="2.8" fill="#2a1d0a" stroke={`url(#${gold})`} strokeWidth="1.4" />
    </svg>
  );
}

/** The four-hole button from the VEA sign, used as map pins and bullets. */
export function ButtonMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="url(#btn-fill)" stroke="#f3d896" strokeWidth="1" />
      <circle cx="12" cy="12" r="8" fill="none" stroke="#2a1d0a" strokeOpacity="0.45" strokeWidth="0.8" strokeDasharray="1.4 1.6" />
      <circle cx="9.3" cy="9.3" r="1.5" fill="#1a1207" />
      <circle cx="14.7" cy="9.3" r="1.5" fill="#1a1207" />
      <circle cx="9.3" cy="14.7" r="1.5" fill="#1a1207" />
      <circle cx="14.7" cy="14.7" r="1.5" fill="#1a1207" />
      <defs>
        <radialGradient id="btn-fill" cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#fff2c9" />
          <stop offset="0.5" stopColor="#d6ae5e" />
          <stop offset="1" stopColor="#7a5621" />
        </radialGradient>
      </defs>
    </svg>
  );
}
