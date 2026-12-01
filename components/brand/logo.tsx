/**
 * VEA wordmark: the gold Bodoni "VEA" from the shop sign, with "croitorie"
 * set small and tracked on a stitched baseline. Pure type, no image request.
 */
export function Logo({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="font-display t-gold text-[1.9rem] leading-none font-semibold tracking-[-0.02em]">VEA</span>
      {!compact && (
        <span className="flex flex-col gap-1 pt-1">
          <span className="text-[0.6rem] font-bold uppercase tracking-[0.42em] text-champagne/90">Croitorie</span>
          <span className="stitch-h block h-px w-full opacity-60" />
        </span>
      )}
    </span>
  );
}
