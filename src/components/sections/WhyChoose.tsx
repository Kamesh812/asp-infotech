import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { quoteLink, whyChoose } from "@/lib/content";
import { revealDelay } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HexIcon } from "@/components/ui/HexIcon";
import { DarkGlow } from "@/components/ui/DarkGlow";
import { HoverPart, Item, ParallaxLayer, SpringHover, Stagger } from "@/components/motion/Motion";

/**
 * Why Choose Us, laid out like the reference's dark band:
 * - A darkened photo fills the background, with a large cyan triangle
 *   cutting in from the bottom-left corner.
 * - The heading and a Enquire Now button on the left; four white cards on
 *   the right, each with a hexagon icon, a title and a short description.
 *
 * The descriptions make no claims about results, support hours, rankings or
 * certifications.
 *
 * `motion` (homepage): Motion animation. The background photo drifts slower
 * than the page; the heading and button reveal in turn; each card reveals
 * as it scrolls in, lifts on a spring when hovered, and its icon springs in
 * and tilts. Without it the shared CSS reveal is used.
 *
 * `calm` (About Us page, with `motion`): the same reveals without the
 * background drift or the turning icons. The cards fade up one after
 * another and lift slightly on hover.
 */
export function WhyChoose({ motion = false, calm = false }: { motion?: boolean; calm?: boolean }) {
  const drift = motion && !calm;
  const photo = (
    <Image
      src={whyChoose.image.src}
      alt=""
      fill
      sizes="100vw"
      quality={60}
      className={drift ? "object-cover opacity-35" : "-z-20 object-cover opacity-35"}
    />
  );
  return (
    <section
      id="why-choose"
      aria-labelledby="why-choose-title"
      className="relative isolate overflow-hidden bg-night py-20 text-ink md:py-28"
    >
      {drift ? (
        <ParallaxLayer scroll={130} className="absolute -inset-y-40 inset-x-0 -z-20">
          {photo}
        </ParallaxLayer>
      ) : (
        photo
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-br from-night/70 via-night/85 to-night" />

      <DarkGlow position="bottom-left" />

      {/* Deep-blue triangle from the bottom-left corner, with a thin outline echo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 -z-10 h-[60%] w-[46%]"
      >
        <polygon points="0,18 82,100 0,100" className="fill-brand-strong/35" />
        <polyline
          points="10,0 100,100"
          fill="none"
          className="stroke-brand/40"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <Container className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {motion ? (
          <Stagger stagger={0.16}>
            <Item>
              <SectionHeading id="why-choose-title" heading={whyChoose.heading} align="left" tone="light" />
            </Item>
            <Item className="mt-8 flex">
              <SpringHover>
                <ButtonLink href={quoteLink.href} icon={<ArrowRight size={16} />}>
                  {quoteLink.label}
                </ButtonLink>
              </SpringHover>
            </Item>
          </Stagger>
        ) : (
          <div>
            <SectionHeading
              id="why-choose-title"
              heading={whyChoose.heading}
              align="left"
              tone="light"
            />
            <div data-reveal style={revealDelay(120)} className="mt-8">
              <ButtonLink href={quoteLink.href} icon={<ArrowRight size={16} />}>
                {quoteLink.label}
              </ButtonLink>
            </div>
          </div>
        )}

        {motion ? (
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {whyChoose.reasons.map((reason, index) => (
              <Item
                as="li"
                key={reason.title}
                self
                variant={calm ? "up" : "card"}
                hover={calm ? -6 : -10}
                delay={calm ? index * 0.1 : (index % 2) * 0.14 + Math.floor(index / 2) * 0.12}
                className="flex"
              >
                <div className="group flex w-full flex-col gap-4 rounded-lg bg-white p-6 text-ink shadow-[0_18px_36px_-18px_rgb(0_0_0/0.7)] ring-1 ring-transparent transition-[box-shadow,background-color] duration-300 ease-out hover:bg-brand-wash hover:shadow-[0_26px_44px_-18px_rgb(0_0_0/0.75)] hover:ring-brand/40">
                  {calm ? (
                    <span className="block w-fit">
                      <HexIcon icon={reason.icon} className="group-hover:bg-brand-deep" />
                    </span>
                  ) : (
                    <HoverPart preset="popIcon" className="block w-fit">
                      <HexIcon icon={reason.icon} className="group-hover:bg-brand-deep" />
                    </HoverPart>
                  )}
                  <div>
                    <h3 className="text-[17px] leading-snug font-bold">{reason.title}</h3>
                    {reason.description && (
                      <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{reason.description}</p>
                    )}
                  </div>
                </div>
              </Item>
            ))}
          </ul>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {whyChoose.reasons.map((reason, index) => (
              <li key={reason.title} data-reveal style={revealDelay(index * 90)}>
                <div className="group flex h-full flex-col gap-4 rounded-lg bg-white p-6 text-ink shadow-[0_18px_36px_-18px_rgb(0_0_0/0.7)] ring-1 ring-transparent transition-[translate,box-shadow,background-color] duration-300 ease-out hover:-translate-y-1 hover:bg-brand-wash hover:shadow-[0_26px_44px_-18px_rgb(0_0_0/0.75)] hover:ring-brand/40">
                  <span data-icon-in className="block w-fit">
                    <HexIcon icon={reason.icon} className="group-hover:bg-brand-deep" />
                  </span>
                  <div>
                    <h3 className="text-[17px] leading-snug font-bold">{reason.title}</h3>
                    {reason.description && (
                      <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{reason.description}</p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
