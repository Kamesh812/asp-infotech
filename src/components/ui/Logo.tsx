import Image from "next/image";
import { cn } from "@/lib/utils";
import { ui } from "@/lib/content";
import logo from "@/assets/brand/asp-logo.webp";

/*
 * The official ASP logo (updated 9 Dec 2026). The client's artwork is
 * asp-logo-original.png (kept unedited): a single blue on a transparent
 * background, so it sits on whatever is behind it: the dark hero and footer,
 * or the white navbar after scrolling. The previous logo files are kept in
 * assets/brand/previous/ for reference and are not used.
 *
 * The site shows asp-logo.webp: the logo with its empty margins trimmed, at
 * 360 x 315 px (about 1.14 : 1, nearly square), WebP quality 90, 27 KB.
 * That is several times its largest display size, so it stays sharp on
 * high-density screens. The static export cannot resize local images, so
 * this file is the size every visitor downloads. asp-logo.png (800 px) is
 * used by opengraph-image, whose renderer does not read WebP.
 *
 * Imported as a file, so Next.js knows its size (no layout shift).
 */

type LogoImageProps = {
  className?: string;
  /** How wide the logo is shown, so the browser downloads a matching size. */
  sizes?: string;
  /** Load straight away (for logos on the first screen). */
  eager?: boolean;
  /** Empty when the logo is decorative or already labelled by its link. */
  alt?: string;
};

/** The logo image, for any size or place (honeycomb, mockup). */
export function LogoImage({ className, sizes = "160px", eager, alt = ui.logo.alt }: LogoImageProps) {
  const image = (
    <Image
      src={logo}
      alt={alt}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={className}
    />
  );
  // React 19 adds a <link rel="preload"> for every non-lazy <img>, except
  // inside <picture>. That preload can choose a different srcset width than
  // the <img> (seen at 1024 px on 1.25x screens: 96 px preloaded, 128 px
  // used), which Chrome reports as an unused preload. The eager logo is
  // near the top of the HTML, so it still starts loading straight away.
  // `contents` keeps the <picture> out of the layout; lazy logos need none.
  return eager ? <picture className="contents">{image}</picture> : image;
}

/**
 * The logo as used in the navbar and footer. The logo is nearly square, so it
 * is shown taller than a wide wordmark would be (48 px, 60 px on large
 * screens) to keep the "ASP" letters readable; it fits the 64 px / 80 px
 * navbar.
 */
export function Logo({ className, eager }: { className?: string; eager?: boolean }) {
  return (
    <LogoImage
      eager={eager}
      sizes="(min-width: 1024px) 69px, 55px"
      className={cn("h-12 w-auto lg:h-[3.75rem]", className)}
    />
  );
}
