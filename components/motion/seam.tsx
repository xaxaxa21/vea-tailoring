"use client";

import { Children, type ReactNode, useRef } from "react";
import { Scissors } from "@/components/brand/scissors";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * The thread that ties the homepage together. One gold tacking stitch runs down
 * the page margin, crossing to the other side at every section boundary; the
 * shears sew it as you scroll, opening and closing with your scroll speed.
 *
 * Cheap on phones: the path is revealed with a clip on its own layer (no SVG
 * mask) and the shears are placed with getPointAtLength once per frame.
 * Rebuilt on resize because section heights change with the viewport.
 */
export function Seam({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrap = root.current;
      if (!wrap) return;
      const svg = wrap.querySelector<SVGSVGElement>("[data-seam-svg]")!;
      const path = wrap.querySelector<SVGPathElement>("[data-seam-path]")!;
      const shears = wrap.querySelector<HTMLElement>("[data-seam-shears]")!;
      const bladeA = shears.querySelector("[data-blade=a]");
      const bladeB = shears.querySelector("[data-blade=b]");
      const media = gsap.matchMedia();

      media.add(MOTION_OK, () => {
        let st: ScrollTrigger | undefined;
        let length = 1;
        let height = 1;

        const build = () => {
          const w = wrap.clientWidth;
          height = wrap.scrollHeight;
          const margin = Math.max(14, Math.min(48, w * 0.035));
          const sections = Array.from(wrap.querySelectorAll<HTMLElement>(":scope > [data-seam-section]"));
          let side = 0;
          const x = (s: number) => (s === 0 ? margin : w - margin);
          let d = `M ${x(side)} 0`;
          sections.slice(1).forEach((section) => {
            const b = section.offsetTop;
            const next = 1 - side;
            d += ` L ${x(side)} ${b - 120} C ${x(side)} ${b - 20}, ${x(next)} ${b - 60}, ${x(next)} ${b + 60}`;
            side = next;
          });
          d += ` L ${x(side)} ${height}`;
          svg.setAttribute("viewBox", `0 0 ${w} ${height}`);
          svg.style.height = `${height}px`;
          path.setAttribute("d", d);
          length = path.getTotalLength();
        };

        const draw = (progress: number, velocity: number) => {
          const at = Math.max(0.0001, progress) * length;
          const pt = path.getPointAtLength(at);
          const ahead = path.getPointAtLength(Math.min(length, at + 2));
          const angle = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
          svg.style.clipPath = `inset(0 0 ${Math.max(0, height - pt.y - 4)}px 0)`;
          gsap.set(shears, { x: pt.x, y: pt.y, rotation: angle });
          const open = Math.min(20, Math.abs(velocity) / 90);
          gsap.to(bladeA, { rotation: -open, duration: 0.25, overwrite: true });
          gsap.to(bladeB, { rotation: open, duration: 0.25, overwrite: true });
        };

        build();
        st = ScrollTrigger.create({
          trigger: wrap,
          start: "top 65%",
          end: "bottom 65%",
          scrub: 0.4,
          refreshPriority: -1,
          onRefresh: (self) => {
            build();
            draw(self.progress, 0);
          },
          onUpdate: (self) => draw(self.progress, self.getVelocity()),
        });
        draw(0, 0);
        gsap.set(shears, { autoAlpha: 1 });

        return () => st?.kill();
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      {Children.map(children, (child) => (
        <div data-seam-section>{child}</div>
      ))}
      <svg
        data-seam-svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-20 w-full"
        style={{ clipPath: "inset(0 0 100% 0)" }}
        preserveAspectRatio="none"
      >
        <path data-seam-path fill="none" stroke="#d6ae5e" strokeOpacity="0.75" strokeWidth="2" strokeDasharray="2.5 9" strokeLinecap="round" />
      </svg>
      <div
        data-seam-shears
        aria-hidden="true"
        className="pointer-events-none invisible absolute top-0 left-0 z-20 -mt-[14.5px] -ml-[57px] w-[60px] origin-[57px_14.5px] drop-shadow-[0_6px_12px_rgb(0_0_0/0.8)]"
      >
        <Scissors className="h-auto w-full" />
      </div>
    </div>
  );
}
