import Image from "next/image";
import { cn } from "@/lib/utils";
import { ui } from "@/lib/content";
import logo from "@/assets/brand/asp-logo.png";

/*
 * The official ASP logo. asp-logo.png is the client's artwork
 * (asp-logo.jpg, kept unedited alongside it) with only the white background
 * removed, so the logo sits on whatever is behind it: the dark hero and
 * footer, or the white navbar after scrolling. Its colours are unchanged.
 *
 * Imported as a file, so Next.js knows its size (no layout shift) and serves
 * it at the size it is shown, in AVIF or WebP.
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
  return (
    <Image
      src={logo}
      alt={alt}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={className}
    />
  );
}

/** The logo as used in the navbar and footer. */
export function Logo({ className, eager }: { className?: string; eager?: boolean }) {
  return (
    <LogoImage
      eager={eager}
      sizes="(min-width: 1024px) 135px, 108px"
      className={cn("h-9 w-auto lg:h-[2.8rem]", className)}
    />
  );
}
