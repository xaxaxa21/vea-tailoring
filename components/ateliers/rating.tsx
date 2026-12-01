import type { Locale } from "@/lib/i18n";

/** Google rating as on the listing: "4,9 ★★★★★ (214)". Five stars filled to the exact value. */
export function GoogleRating({
  value,
  count,
  locale,
  className = "",
}: {
  value: number;
  count: number;
  locale: Locale;
  className?: string;
}) {
  const fmt = new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const label =
    locale === "ro" ? `Notă Google ${fmt.format(value)} din 5, ${count} recenzii` : `Google rating ${fmt.format(value)} out of 5, ${count} reviews`;
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm ${className}`} role="img" aria-label={label}>
      <span className="font-bold text-gold-1">{fmt.format(value)}</span>
      <span aria-hidden="true" className="relative inline-block text-[0.8rem] leading-none tracking-[0.08em]">
        <span className="text-gold-2/25">★★★★★</span>
        <span className="absolute inset-0 overflow-hidden whitespace-nowrap text-gold-1" style={{ width: `${(value / 5) * 100}%` }}>
          ★★★★★
        </span>
      </span>
      <span className="text-mist">({count})</span>
    </span>
  );
}
