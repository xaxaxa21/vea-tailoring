import type { ReactNode } from "react";

/**
 * Section heading in the VEA hierarchy:
 *   eyebrow  (Manrope caps, gold, stitched prefix)
 *   title    (Bodoni, paper gradient)  +  payoff (Bodoni italic, gold foil)
 *   lead     (Manrope, soft paper gradient)
 * Lines rise out of masks via PageMotion (data-split).
 */
export function SectionHeading({
  eyebrow,
  titleA,
  titleB,
  lead,
  as: Tag = "h2",
  align = "left",
  now = false,
  children,
  className = "",
}: {
  eyebrow: string;
  titleA: string;
  titleB: string;
  lead?: string;
  as?: "h1" | "h2";
  align?: "left" | "center";
  now?: boolean;
  children?: ReactNode;
  className?: string;
}) {
  const center = align === "center";
  const split = now ? { "data-split-now": "" } : { "data-split": "" };
  return (
    <header className={`${center ? "mx-auto text-center" : ""} max-w-4xl ${className}`}>
      <p className="type-eyebrow" data-reveal>
        {eyebrow}
      </p>
      <Tag className={`${Tag === "h1" ? "type-hero !text-[clamp(3.2rem,14vw,9.5rem)]" : "type-h2"} mt-5 text-balance`} {...split}>
        <span className="t-paper">{titleA}</span>{" "}
        <span className="t-gold italic-payoff">{titleB}</span>
      </Tag>
      {lead && (
        <p className={`type-lead t-paper-soft mt-6 ${center ? "mx-auto" : ""}`} data-reveal data-reveal-delay="0.15">
          {lead}
        </p>
      )}
      {children}
    </header>
  );
}
