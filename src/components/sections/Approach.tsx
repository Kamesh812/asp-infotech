import { approach } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HexIcon } from "@/components/ui/HexIcon";
import { HoverPart, Item } from "@/components/motion/Motion";
import { Timeline } from "@/components/motion/Timeline";

/**
 * How We Support Your Requirements: four short, numbered steps in a row
 * (two per row on tablets, one per row on phones). Not in the navigation.
 *
 * Motion (homepage): a progress rail draws itself as the steps scroll up
 * the screen (above the cards on desktops, with a node per step lighting up
 * as the line reaches it; down the left on phones). The steps rise in one
 * after another, their number and icon spring in, and the cards lift on a
 * spring when hovered, the icon tilting.
 */
export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="bg-white py-20 md:py-28">
      <Container>
        <Item self>
          <SectionHeading id="approach-title" heading={approach.heading} />
        </Item>
        <div className="mt-12 md:mt-14">
          <Timeline steps={approach.steps.length}>
            <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {approach.steps.map((step, index) => (
                <Item as="li" key={step.title} self variant="card" hover={-10} delay={(index % 4) * 0.16} className="grid">
                  <div className="group relative h-full rounded-xl bg-surface p-6 ring-1 ring-line transition-[box-shadow,background-color] duration-300 ease-out hover:bg-white hover:shadow-[0_22px_40px_-24px_rgb(16_20_24/0.35)]">
                    <HoverPart preset="pop" className="absolute top-5 right-5 block">
                      <span aria-hidden="true" className="text-[32px] leading-none font-bold text-brand/25">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </HoverPart>
                    <HoverPart preset="popIcon" className="block w-fit">
                      <HexIcon icon={step.icon} tone="soft" className="group-hover:bg-brand-strong group-hover:text-white" />
                    </HoverPart>
                    <h3 className="mt-4 text-[17px] leading-snug font-bold text-ink">
                      <span className="sr-only">{`Step ${index + 1}: `}</span>
                      {step.title}
                    </h3>
                    {step.description && <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{step.description}</p>}
                  </div>
                </Item>
              ))}
            </ol>
          </Timeline>
        </div>
      </Container>
    </section>
  );
}
