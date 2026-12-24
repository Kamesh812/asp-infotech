import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";
import { hero, serviceHref, services } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HexIcon } from "@/components/ui/HexIcon";

/**
 * Hero, laid out like the reference design:
 * - A dark photo of a business meeting, under a gradient that keeps the left
 *   side dark enough for white text.
 * - Heading, description and two calls to action on the left; on the right,
 *   a panel listing the five service categories, each linking to its page
 *   (on phones and tablets the same links show as compact chips).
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
            <ButtonLink variant="light-link" href={hero.secondaryCta.href} icon={<ArrowRight size={16} />}>
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>

          {/* On phones and tablets the panel is hidden; the categories show here as chips instead */}
          <ul className="mt-10 flex animate-rise flex-wrap gap-2.5 lg:hidden" style={{ animationDelay: "360ms" }}>
            {services.map((service) => (
              <li key={service.id}>
                <a
                  href={serviceHref(service.id)}
                  className="flex items-center gap-2 rounded-md bg-white px-3 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-brand-wash"
                >
                  <service.icon size={15} aria-hidden="true" className="text-brand-strong" />
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop: the five categories in a frosted panel */}
        <nav
          aria-label={hero.servicesPanelTitle}
          className="hidden animate-rise rounded-2xl bg-white/10 p-6 ring-1 ring-white/20 backdrop-blur-md lg:block"
          style={{ animationDelay: "200ms" }}
        >
          <p className="px-2 text-[13px] font-bold tracking-[0.16em] text-brand-light uppercase">{hero.servicesPanelTitle}</p>
          <ul className="mt-4 space-y-2.5">
            {services.map((service) => (
              <li key={service.id}>
                <a
                  href={serviceHref(service.id)}
                  className="group flex items-center gap-4 rounded-xl bg-white p-3 pr-4 text-ink shadow-[0_18px_36px_-22px_rgb(0_0_0/0.8)] transition-[translate,background-color] duration-200 hover:-translate-x-1 hover:bg-brand-wash"
                >
                  <HexIcon icon={service.icon} tone="soft" className="group-hover:bg-brand-strong group-hover:text-white" />
                  <span className="flex-1 text-[15px] leading-snug font-bold">{service.title}</span>
                  <ChevronRight size={18} aria-hidden="true" className="text-ink-soft transition-transform group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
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
