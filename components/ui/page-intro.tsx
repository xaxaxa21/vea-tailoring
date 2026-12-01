import Link from "next/link";
import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/heading";
import { Shot } from "@/components/ui/shot";
import { type Locale, localePath } from "@/lib/i18n";

/**
 * Opening of every secondary page: breadcrumbs, H1 rising in gold on load,
 * lead, optional actions, and a wide photo that drifts with the scroll.
 */
export function PageIntro({
  locale,
  crumbs,
  eyebrow,
  titleA,
  titleB,
  lead,
  image,
  imageAlt,
  children,
}: {
  locale: Locale;
  crumbs: { name: string; path: string }[];
  eyebrow: string;
  titleA: string;
  titleB: string;
  lead: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
}) {
  return (
    <section className="surface-silk relative overflow-hidden pt-28 md:pt-40">
      <div className="pattern-frame" />
      <div className="wrap relative">
        <nav aria-label="Breadcrumb" data-reveal>
          <ol className="flex flex-wrap items-center gap-2 text-xs text-mist">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                {i > 0 && <span className="stitch-h block w-4 opacity-60" aria-hidden="true" />}
                {i < crumbs.length - 1 ? (
                  <Link href={localePath(locale, c.path)} className="hover:text-gold-1">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-champagne">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <SectionHeading as="h1" now eyebrow={eyebrow} titleA={titleA} titleB={titleB} lead={lead} className="mt-10">
          {children}
        </SectionHeading>
      </div>
      <div className="wrap relative mt-14 md:mt-20">
        <Shot src={image} alt={imageAlt} priority className="aspect-[4/3] rounded-t-[2rem] md:aspect-[21/9]" parallax={0.25} sizes="100vw" />
      </div>
    </section>
  );
}
