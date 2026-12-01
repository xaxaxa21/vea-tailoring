import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { getDict } from "@/lib/dict";
import { type Locale, localePath } from "@/lib/i18n";
import { ateliers } from "@/lib/locations";
import { site, telHref } from "@/lib/site";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const pages = [
    { href: "/", label: t.nav.home },
    { href: "/ateliere", label: t.nav.ateliers },
    { href: "/servicii", label: t.nav.services },
    { href: "/despre", label: t.nav.about },
  ];
  return (
    <footer className="surface-wool relative overflow-hidden pt-20 pb-28 lg:pb-12">
      <div className="stitch-h absolute inset-x-0 top-0" />
      <div className="wrap grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo />
          <p className="t-paper-soft mt-5 max-w-xs text-sm leading-relaxed">{t.footer.tagline}</p>
          <a href={telHref} className="t-gold-sheen font-display mt-6 block text-4xl">
            {site.phoneDisplay}
          </a>
        </div>
        <nav aria-label={t.footer.pages} className="md:col-span-2">
          <p className="type-index text-gold-2">{t.footer.pages}</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={localePath(locale, p.href)} className="text-champagne/80 transition-colors hover:text-gold-1">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footer.ateliers} className="md:col-span-6">
          <p className="type-index text-gold-2">{t.footer.ateliers}</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm sm:grid-cols-3">
            {ateliers.map((a) => (
              <li key={a.slug}>
                <Link href={localePath(locale, `/ateliere/${a.slug}`)} className="text-champagne/80 transition-colors hover:text-gold-1">
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap mt-16">
        <p
          aria-hidden="true"
          data-chars-rise
          className="font-display select-none text-center text-[34vw] leading-[0.75] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgb(214_174_94/0.35)] lg:text-[22vw]"
        >
          VEA
        </p>
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-mist sm:flex-row">
          <span>
            © {new Date().getFullYear()} {site.legalName}. {t.footer.rights}
          </span>
          <span>București · Ilfov</span>
        </div>
      </div>
    </footer>
  );
}
