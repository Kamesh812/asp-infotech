import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { hero } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroMockup } from "./HeroMockup";

/**
 * Hero, laid out like the reference design:
 * - A dark photo of hands at a keyboard, under a gradient that keeps the
 *   left side dark enough for white text.
 * - Heading, description and two calls to action on the left; the archive
 *   mockup on the right (desktop only, it is decorative).
 * - A white curve along the bottom edge leading into the About section.
 *
 * The heading and paragraph slide up without fading (`animate-rise-soft`):
 * they are the largest element on a phone, and text that starts invisible
 * delays Largest Contentful Paint. The buttons and mockup fade in after them.
 * All entrance animations are CSS, so the text appears
 * without waiting for JavaScript. The photo is preloaded as the main image
 * of the first screen.
 */
export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-night text-white">
      <Image
        src={hero.image.src}
        alt=""
        fill
        preload
        quality={60}
        sizes="100vw"
        className="-z-20 animate-settle object-cover object-[30%_center] opacity-60"
      />
      {/* Darker on the left for the text, a little lighter towards the mockup */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-night via-night/80 to-night/60"
      />

      <Container className="grid items-center gap-12 pt-32 pb-36 lg:min-h-[720px] lg:grid-cols-[1fr_1.05fr] lg:pt-36 lg:pb-44">
        <div>
          <h1
            id="hero-title"
            className="max-w-xl animate-rise-soft text-[clamp(2.25rem,4.4vw,3.4rem)] leading-[1.12] font-bold tracking-[-0.015em] text-balance"
          >
            {hero.heading}
          </h1>
          <p
            className="mt-6 max-w-lg animate-rise-soft text-[17px] leading-relaxed text-white/85"
            style={{ animationDelay: "120ms" }}
          >
            {hero.description}
          </p>

          <div className="mt-9 flex animate-rise flex-wrap items-center gap-x-7 gap-y-3" style={{ animationDelay: "240ms" }}>
            <ButtonLink href={hero.primaryCta.href} icon={<ArrowRight size={18} />}>
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink variant="light-link" href={hero.secondaryCta.href} icon={<Phone size={16} />}>
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>

          {/* On phones and tablets the mockup is hidden; the badges show here instead */}
          <ul className="mt-10 flex animate-rise flex-wrap gap-2.5 lg:hidden" style={{ animationDelay: "360ms" }}>
            {hero.badges.map((badge) => (
              <li
                key={badge.label}
                className="flex items-center gap-2 rounded-md bg-white px-3 py-2 text-[13px] font-medium text-ink"
              >
                <badge.icon size={15} aria-hidden="true" className="text-leaf" />
                {badge.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden animate-rise lg:-mr-[max(2rem,calc((100vw-1200px)/2+2rem))] lg:block" style={{ animationDelay: "200ms" }}>
          <HeroMockup />
        </div>
      </Container>

      {/* White curve along the bottom edge, rising towards the right like the reference */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-px h-[60px] w-full fill-white md:h-[110px]"
      >
        <path d="M0 120 V96 C 360 52 900 20 1440 24 V120 Z" />
      </svg>
    </section>
  );
}
