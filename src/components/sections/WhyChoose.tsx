import Image from "next/image";
import { Phone } from "lucide-react";
import { hero, whyChoose } from "@/lib/content";
import { revealDelay } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HexIcon } from "@/components/ui/HexIcon";

/**
 * Why Choose Us, laid out like the reference's dark band:
 * - A darkened photo fills the background, with a large cyan triangle
 *   cutting in from the bottom-left corner.
 * - The heading and a contact link on the left; six white cards on the right,
 *   each with a hexagon icon and the reason's title.
 *
 * Only the six titles supplied by the company are shown; no explanations or
 * figures have been added to them.
 */
export function WhyChoose() {
  return (
    <section
      id="why-choose"
      aria-labelledby="why-choose-title"
      className="relative isolate overflow-hidden bg-night py-20 text-white md:py-28"
    >
      <Image
        src={whyChoose.image.src}
        alt=""
        fill
        sizes="100vw"
        quality={60}
        className="-z-20 object-cover opacity-35"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-br from-night/70 via-night/85 to-night" />

      {/* Cyan triangle from the bottom-left corner, with a thin outline echo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 -z-10 h-[60%] w-[46%]"
      >
        <polygon points="0,18 82,100 0,100" className="fill-brand/90" />
        <polyline
          points="10,0 100,100"
          fill="none"
          className="stroke-brand/60"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <Container className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            id="why-choose-title"
            eyebrow={whyChoose.eyebrow}
            heading={whyChoose.heading}
            align="left"
            tone="light"
          />
          <div data-reveal style={revealDelay(120)} className="mt-8">
            <ButtonLink variant="white" href={hero.secondaryCta.href} icon={<Phone size={16} />}>
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {whyChoose.reasons.map((reason, index) => (
            <li key={reason.title} data-reveal style={revealDelay(index * 90)}>
              <div className="group flex h-full items-center gap-4 rounded-lg bg-white p-4 pr-5 text-ink shadow-[0_18px_36px_-18px_rgb(0_0_0/0.7)] transition-[translate] duration-300 hover:-translate-y-1">
                <HexIcon icon={reason.icon} className="group-hover:bg-brand-deep" />
                <span className="text-[16px] leading-snug font-bold">{reason.title}</span>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
