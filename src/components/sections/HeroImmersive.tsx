import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { hero, serviceHref, services } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";

/** Flat-topped hexagon, the same shape as HEXAGON_CLIP, in a 100 x 100 box. */
const HEX_POINTS = "25,6.7 75,6.7 100,50 75,93.3 25,93.3 0,50";

/**
 * Full-screen hero (alternative layout, under review).
 *
 * Composition, top to bottom:
 * - The navbar floats over it (from SiteShell, unchanged).
 * - An asymmetric headline: two very large lines, the second indented on
 *   desktops and coloured with the brand blues. The tagline, summary and two
 *   buttons sit below, offset to the right on desktops.
 * - A horizontal strip with the five service categories, each linking to its
 *   page. On phones the strip scrolls sideways with snap points.
 * - A small scroll cue linking to the About section.
 *
 * Depth comes from the existing meeting photo (dim, slowly drifting), two
 * soft blue lights and large hexagon outlines (the brand's shape) turning
 * very slowly on the right. All of it is decorative (aria-hidden) and pure
 * CSS: no JavaScript and no animation library. Under "reduce motion" the
 * entrance and background animations are switched off in globals.css.
 *
 * The previous two-column hero is kept in Hero.tsx; switch back in
 * src/app/page.tsx.
 */
export function HeroImmersive() {
  const t = hero.immersive;

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-night text-white"
    >
      {/* Background: photo, shading, light and shapes */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src={hero.image.src}
          alt=""
          fill
          preload
          quality={60}
          sizes="100vw"
          className="animate-drift object-cover object-center opacity-30 saturate-[0.7]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-night/80 via-night/55 to-night" />
        <div className="absolute inset-0 bg-linear-to-r from-night/90 via-night/40 to-transparent" />

        <div className="absolute -top-48 -right-40 size-[44rem] animate-glow rounded-full bg-brand-strong/35 blur-[140px]" />
        <div
          className="absolute -bottom-56 -left-40 size-[36rem] animate-glow rounded-full bg-brand/15 blur-[130px]"
          style={{ animationDelay: "-8s" }}
        />

        <svg
          viewBox="0 0 100 100"
          className="absolute top-1/2 -right-[22rem] size-[52rem] -translate-y-[58%] text-brand-light/15 sm:-right-64 lg:-right-40"
        >
          <g className="origin-center animate-turn">
            <polygon points={HEX_POINTS} fill="none" stroke="currentColor" strokeWidth="0.18" />
            <polygon
              points={HEX_POINTS}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.18"
              transform="translate(50 50) scale(0.72) translate(-50 -50)"
            />
            <polygon
              points={HEX_POINTS}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.3"
              strokeDasharray="0.6 1.6"
              transform="translate(50 50) scale(0.46) translate(-50 -50)"
            />
          </g>
        </svg>
      </div>

      {/* Headline block */}
      <Container className="flex flex-1 items-center pt-28 pb-8 lg:pt-28 lg:pb-10">
        <div className="w-full">
          <h1
            id="hero-title"
            className="animate-rise text-[clamp(2.6rem,7.4vw,6.6rem)] leading-[1.02] font-bold tracking-[-0.03em]"
          >
            <span className="block">{t.titleLines[0]}</span>
            <span className="block bg-linear-to-r from-brand-light via-brand to-brand-strong bg-clip-text pb-[0.08em] text-transparent lg:pl-[14%]">
              {t.titleLines[1]}
            </span>
          </h1>

          <div className="mt-8 max-w-xl animate-rise lg:mt-10 lg:ml-auto lg:mr-[4%]" style={{ animationDelay: "180ms" }}>
            <p className="text-[clamp(1.2rem,2vw,1.6rem)] leading-snug font-semibold text-white">{t.tagline}</p>
            <p className="mt-3 text-[16px] leading-relaxed text-white/75 sm:text-[17px]">{t.summary}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink
                href={hero.primaryCta.href}
                icon={<ArrowRight size={18} />}
                className="rounded-full px-7 transition-[background-color,translate,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-10px_rgb(0_168_232/0.75)]"
              >
                {hero.primaryCta.label}
              </ButtonLink>
              <a
                href={hero.secondaryCta.href}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/30 px-7 py-3.5 text-[15px] font-medium text-white backdrop-blur-sm transition-[background-color,border-color,translate] duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10"
              >
                {hero.secondaryCta.label}
                <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </Container>

      {/* The five categories in a horizontal strip */}
      <nav aria-label={t.stripLabel} className="mx-auto w-full max-w-[1200px] sm:px-8">
        <p className="mb-3 px-5 text-[12px] font-bold tracking-[0.18em] text-brand-light uppercase sm:px-0">
          {t.stripLabel}
        </p>
        <ul className="flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:px-0 lg:grid lg:grid-cols-5 lg:gap-0 lg:overflow-visible lg:border-t lg:border-white/15 [&::-webkit-scrollbar]:hidden">
          {services.map((service, i) => (
            <li
              key={service.id}
              className="w-[68%] shrink-0 last:mr-5 sm:last:mr-0 animate-rise snap-start sm:w-[42%] lg:w-auto"
              style={{ animationDelay: `${420 + i * 90}ms` }}
            >
              <a
                href={serviceHref(service.id)}
                className="group relative flex h-full flex-col gap-4 rounded-xl border border-white/15 bg-white/[0.04] p-4 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.08] lg:rounded-none lg:border-0 lg:border-l lg:border-white/10 lg:bg-transparent lg:px-5 lg:pt-5 lg:pb-6 lg:backdrop-blur-none lg:hover:bg-white/[0.05]"
              >
                {/* Blue line along the top edge that grows on hover (desktop) */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -top-px hidden h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-500 ease-out group-hover:scale-x-100 lg:block"
                />
                <span className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold tracking-[0.14em] text-white/45 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="text-white/40 transition-[color,translate] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-light"
                  />
                </span>
                <span className="flex items-center gap-3">
                  <service.icon size={22} strokeWidth={1.8} aria-hidden="true" className="shrink-0 text-brand" />
                  <span className="text-[15px] leading-snug font-semibold">{service.title}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label={t.scrollAria}
        className="mx-auto mt-3 mb-4 flex animate-rise flex-col items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-white/50 uppercase transition-colors hover:text-white lg:mt-5 lg:mb-5"
        style={{ animationDelay: "900ms" }}
      >
        <span aria-hidden="true" className="flex h-8 w-5 justify-center rounded-full border border-current pt-1.5">
          <span className="size-1 animate-scroll-cue rounded-full bg-current" />
        </span>
        <span aria-hidden="true">{t.scrollLabel}</span>
      </a>
    </section>
  );
}
