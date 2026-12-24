import Image from "next/image";
import { about, company } from "@/lib/content";
import foundersPhoto from "@/assets/about/asp-founders.webp";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Honeycomb } from "@/components/ui/Honeycomb";
import { LogoImage } from "@/components/ui/Logo";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HoverPart, Item, ParallaxLayer, SpringHover, Stagger } from "@/components/motion/Motion";

/** Small decorative dots and rings around the frame, like the reference's circuit pattern. */
function Decorations() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
      {/* Faint dot grid on each side */}
      <div className="absolute top-1/2 left-0 h-72 w-56 -translate-y-1/4 bg-[radial-gradient(circle,rgb(16_20_24/0.12)_1.5px,transparent_1.6px)] bg-[length:28px_28px]" />
      <div className="absolute top-1/2 right-0 h-72 w-56 -translate-y-1/4 bg-[radial-gradient(circle,rgb(16_20_24/0.12)_1.5px,transparent_1.6px)] bg-[length:28px_28px]" />
      {/* Ringed dots */}
      <span className="absolute top-[62%] left-[6%] size-4 rounded-full border-2 border-ink/15" />
      <span className="absolute top-[78%] left-[9%] size-3 rounded-full bg-ink/10" />
      <span className="absolute top-[64%] right-[7%] size-4 rounded-full border-2 border-ink/15" />
      <span className="absolute top-[80%] right-[5%] size-3 rounded-full bg-ink/10" />
    </div>
  );
}

/**
 * About ASP Information Technologies, laid out like the reference: a centred heading and
 * introduction, then a browser-window frame holding the honeycomb of ASP's
 * service areas. A yellow circle with a dashed orbit sits behind the frame.
 *
 * On the homepage it ends with a Learn More button to the About Us page.
 * On the About Us page (`page`) it adds the company's own profile text instead.
 */
export function About({ page = false }: { page?: boolean }) {
  return page ? <AboutPage /> : <AboutHome />;
}

/**
 * About Us page version: centred heading and introduction, the company's own
 * profile in a light card, then the honeycomb frame.
 *
 * Motion (calm, no parallax or spinning): the heading and introduction rise
 * in turn; the profile card rises and its heading and paragraphs follow; the
 * frame opens out of a rounded mask and lifts slightly on hover. The yellow
 * circle stays still. The honeycomb cells keep their own CSS pop-in.
 */
function AboutPage() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate -mt-px overflow-x-clip bg-white pt-16 pb-20 md:pt-24 md:pb-28">
      <Decorations />
      <Container>
        <Stagger stagger={0.14}>
          <Item>
            <SectionHeading id="about-title" eyebrow={about.pageEyebrow} heading={about.pageHeading} />
          </Item>
          <div className="mx-auto mt-6 max-w-3xl space-y-4 text-center text-[17px] leading-relaxed text-ink-soft">
            {about.paragraphs.map((paragraph, index) => (
              <Item as="p" key={index}>
                {paragraph}
              </Item>
            ))}
          </div>
        </Stagger>

        <Stagger variant="up" stagger={0.12} delay={0.15} className="mx-auto mt-12 max-w-3xl rounded-xl bg-surface p-6 ring-1 ring-line md:p-8">
          <Item variant="rise">
            <h3 className="text-[19px] font-bold text-ink md:text-[22px]">{about.profileHeading}</h3>
          </Item>
          <div className="mt-3 space-y-3 text-[16px] leading-relaxed text-ink-soft">
            {about.profile.map((paragraph, index) => (
              <Item as="p" variant="rise" key={index}>
                {paragraph}
              </Item>
            ))}
          </div>
        </Stagger>

        {/* Browser-window frame */}
        <div className="relative mx-auto mt-14 max-w-[860px] md:mt-16">
          {/* Yellow circle with a dashed orbit, behind the top-right corner (still) */}
          <div aria-hidden="true" className="absolute -top-14 -right-12 -z-10 hidden md:block">
            <span className="absolute -inset-10 rounded-full border border-dashed border-sun/70" />
            <span className="block size-28 rounded-full bg-sun/45" />
            <span className="absolute -top-8 right-6 size-3 rounded-full bg-sun" />
          </div>
          {/* amount 0.05: visibility is measured through the (small) starting mask */}
          <Item self amount={0.05} variant="mask" hover={-6} className="group/frame">
            <Frame />
          </Item>
        </div>
      </Container>
    </section>
  );
}

/** The browser-window frame with the honeycomb (shared by both versions). */
function Frame() {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-[0_30px_70px_-30px_rgb(16_20_24/0.35)] ring-1 ring-line transition-shadow duration-300 ease-out group-hover/frame:shadow-[0_40px_80px_-30px_rgb(0_119_200/0.35)]">
      <div className="flex h-9 items-center gap-1.5 bg-night-raised px-5">
        {[0, 1, 2].map((dot) => (
          <span key={dot} aria-hidden="true" className="size-1.5 rounded-full bg-white" />
        ))}
        <span className="sr-only">{company.name} service areas</span>
      </div>
      <div className="px-6 py-10 md:px-16 md:py-14">
        <Honeycomb center={<LogoImage sizes="90px" className="h-auto w-[56%]" />} cells={about.honeycomb} />
      </div>
    </div>
  );
}

/**
 * Homepage version: two columns on desktops (stacked on phones and tablets).
 * Left, the section's heading and introduction; right, the founders'
 * photograph (the company's own photo, src/assets/about) with a caption.
 *
 * Motion: the heading, paragraphs and Learn More button rise one after
 * another; the photograph opens out of a rounded clipping mask while it
 * settles from a slight zoom, drifts against the scroll, and on hover lifts
 * with a gentle 4% zoom; the yellow circle and its orbit move at their own
 * pace. Below, the honeycomb frame opens the same way and its cells pop in.
 */
function AboutHome() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate -mt-px overflow-x-clip bg-white pt-16 pb-20 md:pt-20 md:pb-28">
      {/* Side decorations on two layers moving at different speeds (desktops) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
        <ParallaxLayer scroll={110} className="absolute inset-y-0 left-0 w-1/4">
          <div className="absolute top-1/2 left-0 h-72 w-56 -translate-y-1/4 bg-[radial-gradient(circle,rgb(16_20_24/0.12)_1.5px,transparent_1.6px)] bg-[length:28px_28px]" />
          <span className="absolute top-[62%] left-[24%] size-4 rounded-full border-2 border-ink/15" />
        </ParallaxLayer>
        <ParallaxLayer scroll={-80} className="absolute inset-y-0 left-0 w-1/4">
          <span className="absolute top-[78%] left-[36%] size-3 rounded-full bg-ink/10" />
        </ParallaxLayer>
        <ParallaxLayer scroll={-110} className="absolute inset-y-0 right-0 w-1/4">
          <div className="absolute top-1/2 right-0 h-72 w-56 -translate-y-1/4 bg-[radial-gradient(circle,rgb(16_20_24/0.12)_1.5px,transparent_1.6px)] bg-[length:28px_28px]" />
          <span className="absolute top-[64%] right-[28%] size-4 rounded-full border-2 border-ink/15" />
        </ParallaxLayer>
        <ParallaxLayer scroll={80} className="absolute inset-y-0 right-0 w-1/4">
          <span className="absolute top-[80%] right-[20%] size-3 rounded-full bg-ink/10" />
        </ParallaxLayer>
      </div>
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left: heading and introduction, revealed one after another */}
          <Stagger stagger={0.15}>
            <Item>
              <SectionHeading id="about-title" eyebrow={about.home.eyebrow} heading={about.home.heading} align="left" />
            </Item>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-ink-soft">
              {about.home.paragraphs.map((paragraph, index) => (
                <Item as="p" key={index}>
                  {paragraph}
                </Item>
              ))}
            </div>
            <Item className="mt-8 flex">
              <SpringHover>
                <ButtonLink variant="outline" href={about.learnMore.href} icon={<ArrowRight size={18} />}>
                  {about.learnMore.label}
                </ButtonLink>
              </SpringHover>
            </Item>
          </Stagger>

          {/* Right: the founders' photograph */}
          <figure className="relative mx-auto w-full max-w-[440px] lg:mr-0">
            {/* Yellow circle with a dashed orbit behind the photo's top-right corner, on its own parallax layer */}
            <ParallaxLayer scroll={-90} className="absolute -top-10 -right-10 -z-10 hidden md:block">
              <span className="absolute -inset-8 animate-turn rounded-full border border-dashed border-sun/70" />
              <span className="block size-24 rounded-full bg-sun/45" />
              <span className="absolute -top-6 right-5 size-3 rounded-full bg-sun" />
            </ParallaxLayer>
            <ParallaxLayer scroll={30} decorative={false} className="relative">
              {/* Blue offset frame behind the photo */}
              <span aria-hidden="true" className="absolute inset-0 -z-10 translate-x-4 translate-y-4 rounded-2xl bg-brand-tint ring-1 ring-brand/20" />
              {/* Opens out of a rounded mask (amount: visibility is measured through the small starting mask) */}
              <Item self amount={0.05} variant="mask" hover={-6}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-surface shadow-[0_30px_70px_-30px_rgb(16_20_24/0.45)] ring-1 ring-line">
                  <HoverPart preset="unzoom" className="absolute inset-0 block">
                    <HoverPart preset="soft" className="absolute inset-0 block">
                      <Image
                        src={foundersPhoto}
                        alt={about.home.founders.alt}
                        fill
                        sizes="(min-width: 1024px) 440px, (min-width: 480px) 440px, 100vw"
                        className="object-cover object-top"
                      />
                    </HoverPart>
                  </HoverPart>
                </div>
              </Item>
            </ParallaxLayer>
            <figcaption className="mt-5">
              <Item self as="span" delay={0.3} className="flex items-center gap-3 text-[14px] font-medium text-ink-soft">
                <span aria-hidden="true" className="h-0.5 w-8 bg-brand" />
                {about.home.founders.caption}
              </Item>
            </figcaption>
          </figure>
        </div>

        {/* The honeycomb of service areas, below */}
        <div className="relative mx-auto mt-20 max-w-[860px] md:mt-24">
          {/* The frame rises 60px against the scroll as the section passes */}
          <ParallaxLayer scroll={60} decorative={false}>
            {/* amount 0.05: visibility is measured through the (small) starting mask */}
            <Item self amount={0.05} variant="mask" hover={-10} className="group/frame">
              {/* Content starts zoomed in and settles while the mask opens */}
              <HoverPart preset="unzoom" className="block">
                <Frame />
              </HoverPart>
            </Item>
          </ParallaxLayer>
        </div>
      </Container>
    </section>
  );
}
