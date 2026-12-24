import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { company, hero, serviceHref, services } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HEXAGON_CLIP } from "@/lib/utils";
import { HoverPart, Item, ParallaxLayer, SpringHover, Stagger } from "@/components/motion/Motion";
import { FloatingShapes, HeroLayer, MouseSpotlight } from "@/components/motion/HeroScene";
import { WordReveal } from "@/components/motion/WordReveal";

/**
 * Full-screen hero, centred "spotlight" version (alternative B, under review).
 *
 * - Everything is centred: a small company pill, the two-line headline, the
 *   tagline, the summary and the two buttons.
 * - Depth: the meeting photo under a strong vignette, a blue spotlight behind
 *   the headline and a faint perspective grid "floor" that slides slowly.
 * - The five categories sit in one glass bar (a dock) near the bottom; on
 *   phones it becomes a row of chips that scrolls sideways.
 *
 * Animation (Motion, motion/react; see components/motion):
 * - Entrance: the pill, the headline (word by word, rising out of a mask),
 *   the tagline and the buttons follow each other; then the five category
 *   chips. Runs once on load.
 * - Depth: the photo, the blue spotlight and the grid floor move at
 *   different speeds as the page scrolls, and the spotlight and grid drift
 *   gently towards the mouse (desktops). The slow CSS drift, glow breathing
 *   and grid pan continue underneath.
 * - Buttons and chips respond with springs on hover and press.
 * Reduced motion: no movement (Motion's reducedMotion="user" and the CSS
 * rules in globals.css).
 */
export function HeroSpotlight() {
  const t = hero.immersive;

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-night text-ink"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {/* Photo: moves at under half the scroll speed, the deepest layer */}
        <HeroLayer speed={0.45} className="absolute -inset-y-20 inset-x-0">
          {/* Loaded eagerly at high priority, but without a <link rel="preload">.
              A preload can pick a different srcset width than the <img> (seen
              on 1.25x screens: 828 px preloaded, 1080 px used), which Chrome
              reports as an unused preload, and the photo downloads twice.
              React 19 adds that preload by itself for every non-lazy <img>,
              except inside <picture>; this <picture> has no <source>, so it
              only switches that off (no visual or layout effect). */}
          <picture>
          <Image
            src={hero.image.src}
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            quality={60}
            sizes="100vw"
            className="animate-drift object-cover object-center opacity-35"
          />
          </picture>
        </HeroLayer>
        {/* Vignette: dark at the edges, a little lighter in the middle */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgb(182_182_194/0.55)_0%,rgb(182_182_194/0.88)_55%,#b6b6c2_100%)]" />
        {/* Spotlight behind the headline: drifts towards the mouse */}
        <ParallaxLayer pointer={60} className="absolute inset-0">
          <div className="absolute top-[18%] left-1/2 h-[30rem] w-[56rem] max-w-[140vw] -translate-x-1/2 animate-glow rounded-full bg-brand-strong/15 blur-[120px]" />
        </ParallaxLayer>
        {/* Perspective grid floor: moves less, so it reads as further back */}
        <ParallaxLayer pointer={18} className="absolute inset-x-0 bottom-0 h-[42%] [perspective:600px]">
          <div
            className="absolute inset-x-[-50%] bottom-0 h-full origin-bottom animate-grid-pan [transform:rotateX(62deg)] [mask-image:linear-gradient(to_top,black_10%,transparent_85%)]"
            style={{
              backgroundImage:
                "linear-gradient(rgb(11 58 122 / 0.14) 1px, transparent 1px), linear-gradient(90deg, rgb(11 58 122 / 0.14) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </ParallaxLayer>
        {/* Floating hexagon outlines, each on its own scroll layer */}
        <FloatingShapes />
      </div>
      {/* Light that follows the mouse (desktops) */}
      <MouseSpotlight />

      <Container className="flex flex-1 flex-col items-center justify-center pt-28 pb-8 text-center lg:pt-24 lg:pb-6 lg:[@media(max-height:820px)]:pt-20 lg:[@media(max-height:820px)]:pb-4">
        {/* As the hero scrolls away its content drifts down slower than the page, fading and shrinking slightly */}
        <HeroLayer speed={0.3} fadeOut decorative={false} className="w-full">
        <Stagger trigger="mount" stagger={0.28} delay={0.1} className="flex w-full flex-col items-center">
          <Item>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-white/30 px-4 py-1.5 text-[13px] font-medium text-ink/85 backdrop-blur-sm">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand" />
                <span className="relative size-2 rounded-full bg-brand" />
              </span>
              {company.name}
            </p>
          </Item>

          <h1
            id="hero-title"
            className="mt-7 text-[clamp(2.6rem,min(7vw,9.5svh),6.2rem)] lg:mt-5 lg:[@media(max-height:820px)]:mt-3 leading-[1.02] font-bold tracking-[-0.03em]"
          >
            {/* Each sentence on its own line; the second one in the brand blues */}
            <WordReveal lines={t.titleLines} gradientLine={1} />
          </h1>

          <Item className="mt-6 max-w-2xl lg:mt-4 lg:[@media(max-height:820px)]:mt-3">
            <p className="text-[clamp(1.15rem,1.9vw,1.5rem)] leading-snug font-semibold">{t.tagline}</p>
            <p className="mx-auto mt-3 max-w-xl text-[16px] leading-relaxed text-mist sm:text-[17px]">{t.summary}</p>
          </Item>

          <Item className="mt-8 w-full sm:w-auto lg:mt-6 lg:[@media(max-height:820px)]:mt-4">
            <div
              data-float-avoid
              className="flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center"
            >
              <SpringHover className="flex">
                <ButtonLink
                  href={hero.primaryCta.href}
                  icon={<ArrowRight size={18} />}
                  className="w-full rounded-full px-7 transition-[background-color,box-shadow] hover:shadow-[0_14px_30px_-10px_rgb(0_168_232/0.75)] sm:w-auto"
                >
                  {hero.primaryCta.label}
                </ButtonLink>
              </SpringHover>
              <SpringHover className="flex">
                <a
                  href={hero.secondaryCta.href}
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-ink/30 bg-white/25 px-7 py-3.5 text-[15px] font-medium backdrop-blur-sm transition-[background-color,border-color] duration-200 hover:border-ink/60 hover:bg-white/45 sm:w-auto"
                >
                  {hero.secondaryCta.label}
                  <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </SpringHover>
            </div>
          </Item>
        </Stagger>
        </HeroLayer>
      </Container>

      {/* The five categories in one glass bar */}
      <nav aria-label={t.stripLabel} className="mx-auto mb-8 w-full max-w-[1200px] sm:px-8 lg:mb-6 lg:[@media(max-height:820px)]:mb-4">
        <Stagger
          as="ul"
          trigger="mount"
          delay={1.2}
          stagger={0.1}
          className="flex snap-x snap-mandatory scroll-px-5 gap-2.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:px-0 lg:grid lg:grid-cols-5 lg:gap-0 lg:overflow-visible lg:rounded-2xl lg:border lg:border-ink/10 lg:bg-white/30 lg:p-1.5 lg:shadow-[0_30px_60px_-30px_rgb(16_20_24/0.45)] lg:backdrop-blur-md [&::-webkit-scrollbar]:hidden"
        >
          {services.map((service, i) => (
            <Item
              as="li"
              key={service.id}
              variant="card"
              hover={-8}
              onMount
              delay={1.2 + i * 0.1}
              className="w-[72%] shrink-0 snap-start last:mr-5 sm:w-[40%] sm:last:mr-0 lg:w-auto"
            >
              <a
                href={serviceHref(service.id)}
                className="group flex h-full items-center gap-3 rounded-2xl border border-ink/10 bg-white/35 py-2.5 pr-4 pl-2.5 backdrop-blur-sm transition-colors duration-300 hover:bg-white/60 lg:flex-col lg:justify-start lg:gap-2.5 lg:rounded-xl lg:border-0 lg:bg-transparent lg:px-3 lg:py-3 lg:text-center lg:backdrop-blur-none lg:hover:bg-white/50"
              >
                <HoverPart preset="icon" className="block shrink-0">
                  <span
                    aria-hidden="true"
                    style={{ clipPath: HEXAGON_CLIP }}
                    className="grid size-10 place-items-center bg-brand-strong text-white lg:size-12"
                  >
                    <service.icon className="size-[18px] lg:size-[22px]" strokeWidth={1.9} />
                  </span>
                </HoverPart>
                <span className="text-[14px] leading-snug font-semibold lg:text-[15px]">
                  {service.title}
                </span>
              </a>
            </Item>
          ))}
        </Stagger>
      </nav>

    </section>
  );
}
