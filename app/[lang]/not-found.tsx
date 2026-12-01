import Link from "next/link";
import { Scissors } from "@/components/brand/scissors";
import { getDict } from "@/lib/dict";

/* Rendered inside [lang]/layout; language is not known here, so Romanian with an English hint. */
export default function NotFound() {
  const t = getDict("ro");
  const en = getDict("en");
  return (
    <section className="surface-silk relative grid min-h-[100svh] place-items-center px-6 text-center">
      <div className="pattern-frame" />
      <div className="relative">
        <Scissors className="mx-auto h-10 w-20" />
        <p className="font-display t-gold mt-6 text-[clamp(6rem,30vw,14rem)] leading-none italic">404</p>
        <h1 className="type-h3 t-paper mt-4">{t.notFound.title}</h1>
        <p className="t-paper-soft mx-auto mt-4 max-w-md">{t.notFound.text}</p>
        <p className="mt-2 text-sm text-mist">{en.notFound.title}</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-gold">
            {t.common.backHome}
          </Link>
          <Link href="/en" className="btn btn-ghost">
            {en.common.backHome}
          </Link>
        </div>
      </div>
    </section>
  );
}
