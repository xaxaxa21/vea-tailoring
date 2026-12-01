import Image from "next/image";

/**
 * Image frame. Until the photo arrives the frame shows a wool-and-lamplight
 * gradient, so a slow phone never sees an empty box. `parallax` oversizes the
 * image and lets PageMotion drift it; `reveal` unrolls the frame on scroll.
 */
export function Shot({
  src,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  parallax,
  reveal = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  parallax?: number;
  reveal?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-[radial-gradient(80%_80%_at_30%_20%,#3a2c18,#120e0a)] ${className}`}
      data-img-reveal={reveal || undefined}
      data-skew
    >
      <div
        className={parallax ? "absolute inset-x-0 -inset-y-[12%]" : "absolute inset-0"}
        data-parallax={parallax || undefined}
      >
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="img-tint object-cover" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(7_6_5/0.55))]" />
    </div>
  );
}
