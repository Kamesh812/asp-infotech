import { industries, industriesSection } from "@/lib/content";
import { revealDelay } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HexIcon } from "@/components/ui/HexIcon";

/**
 * Industries We Serve: six cards with the supplied one-line descriptions.
 *
 * Each card carries a large, faint copy of its icon in the bottom-right
 * corner. On hover the card lifts, the hexagon turns cyan, the faint icon
 * turns slightly, and a cyan line runs along the top edge.
 *
 * The reveal sits on an outer wrapper and the hover on the card inside,
 * because both set a CSS `transition` and one would cancel the other.
 */
export function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="bg-surface py-20 md:py-28">
      <Container>
        <SectionHeading
          id="industries-title"
          eyebrow={industriesSection.eyebrow}
          heading={industriesSection.heading}
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-7">
          {industries.map((industry, index) => (
            <li key={industry.title} data-reveal style={revealDelay((index % 3) * 110)}>
              <article className="group relative h-full overflow-hidden rounded-xl bg-white p-7 ring-1 ring-line transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-22px_rgb(16_20_24/0.3)]">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100"
                />
                <industry.icon
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className="absolute -right-5 -bottom-5 size-32 text-brand/[0.07] transition-transform duration-500 group-hover:-rotate-12"
                />

                <HexIcon icon={industry.icon} tone="soft" className="group-hover:bg-brand-strong group-hover:text-white" />
                <h3 className="relative mt-5 text-[19px] font-bold text-ink">{industry.title}</h3>
                <p className="relative mt-2 text-[15px] leading-relaxed text-ink-soft">{industry.description}</p>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
