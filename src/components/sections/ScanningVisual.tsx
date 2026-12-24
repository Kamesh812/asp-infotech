import Image from "next/image";
import type { Photo } from "@/types";
import type { ServicePageContent } from "@/lib/content";
import { Item, ParallaxLayer } from "@/components/motion/Motion";

/**
 * The illustration on the right of a service page banner: the category's
 * photo in a rounded frame and two small floating cards labelled for the
 * service (on the Document Scanning page: a document being scanned and an
 * indexed PDF file, with a slow scanner light passing down the photo).
 *
 * The photo keeps its alt text; the scanner light and the cards are
 * decorative (aria-hidden) and show no figures or claims.
 *
 * Motion (needs a MotionProvider): on load the photo opens out of a rounded
 * clipping mask, then the two cards pop in one after the other; the whole
 * visual drifts slightly against the scroll (parallax). The cards' gentle
 * floating, the scanner light and the shimmer are CSS. Everything stops for
 * reduced motion.
 */
export function ScanningVisual({ image, visual: t }: { image: Photo; visual: ServicePageContent["visual"] }) {
  const Primary = t.primary.icon;
  const Secondary = t.secondary.icon;
  return (
    <ParallaxLayer scroll={40} decorative={false} className="relative mx-auto w-full max-w-[560px] lg:mr-0">
      <Item onMount variant="mask" delay={0.45}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-night-raised shadow-[0_40px_80px_-40px_rgb(16_20_24/0.55)] ring-1 ring-ink/10">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading="eager"
          sizes="(min-width: 1280px) 540px, (min-width: 1024px) 45vw, (min-width: 600px) 560px, 100vw"
          className="object-cover"
        />
        {/* Soft dark fade at the bottom, so the frame sits on the banner */}
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-night/60 via-transparent to-transparent" />
        {/* Scanner light: a thin cyan line travelling slowly down the photo (Document Scanning only) */}
        {t.scanLight && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 animate-scan" style={{ animationDuration: "5s" }}>
            <span className="block h-0.5 bg-brand-light shadow-[0_0_18px_5px_rgb(0_168_232/0.6)]" />
          </span>
        )}
      </div>
      </Item>

      {/* Floating card: a document being scanned (pops in, then floats) */}
      <Item onMount variant="zoom" delay={1.05} className="absolute top-6 -left-3 hidden sm:block lg:-left-8">
      <div
        aria-hidden="true"
        className="flex animate-float items-center gap-3 rounded-xl bg-white/95 py-2.5 pr-4 pl-2.5 text-ink shadow-[0_20px_40px_-18px_rgb(0_0_0/0.7)] ring-1 ring-black/5"
      >
        <span className="grid size-9 place-items-center rounded-lg bg-brand-strong text-white">
          <Primary size={18} />
        </span>
        <span className="flex flex-col gap-1.5">
          <span className="text-[13px] font-bold">{t.primary.label}</span>
          <span className="relative block h-1.5 w-24 overflow-hidden rounded-full bg-brand-tint">
            <span className="absolute inset-y-0 left-0 w-1/2 -translate-x-full animate-shimmer bg-brand" />
          </span>
        </span>
      </div>
      </Item>

      {/* Floating card: the second label (pops in, then floats) */}
      <Item onMount variant="zoom" delay={1.25} className="absolute -right-3 bottom-6 hidden sm:block lg:-right-6">
      <div
        aria-hidden="true"
        className="flex animate-float-slow items-center gap-3 rounded-xl bg-white/95 py-2.5 pr-4 pl-2.5 text-ink shadow-[0_20px_40px_-18px_rgb(0_0_0/0.7)] ring-1 ring-black/5"
        style={{ animationDelay: "1.2s" }}
      >
        <span className="grid size-9 place-items-center rounded-lg bg-brand-tint text-brand-strong">
          <Secondary size={18} />
        </span>
        <span className="flex flex-col gap-1.5">
          <span className="text-[13px] font-bold">{t.secondary.label}</span>
          <span className="flex gap-1.5">
            <span className="block h-1.5 w-12 rounded-full bg-line" />
            <span className="block h-1.5 w-8 rounded-full bg-line" />
          </span>
        </span>
        {t.chip && <span className="rounded-md bg-brand-wash px-2 py-1 text-[11px] font-bold text-brand-strong">{t.chip}</span>}
      </div>
      </Item>
    </ParallaxLayer>
  );
}
