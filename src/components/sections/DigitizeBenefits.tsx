import type { ServicePageContent } from "@/lib/content";
import { cn } from "@/lib/utils";
import { HoverPart, Item, ParallaxLayer } from "@/components/motion/Motion";
import { Container } from "@/components/ui/Container";
import { DarkGlow } from "@/components/ui/DarkGlow";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * "Why Digitize Your Documents?": four benefit cards on the dark brand
 * background (like Why Choose Us). Motion: the background light drifts on
 * its own layer; the heading rises in; the cards rise one after another,
 * their icons spring in, and they lift on a spring when hovered.
 * The wording makes no promises about savings, compliance or security.
 */
export function DigitizeBenefits({ benefits: b }: { benefits: ServicePageContent["benefits"] }) {
  // Four cards: 2 x 2, then one row of four. Five: 2 + 2 + 1 (centred), then one row of five.
  const five = b.items.length === 5;
  const columns = five ? 5 : 4;
  return (
    <section aria-labelledby="digitize-benefits-title" className="relative isolate overflow-hidden bg-night py-20 text-ink md:py-28">
      {/* Background light on its own slow layer */}
      <ParallaxLayer scroll={90} className="absolute -inset-y-24 inset-x-0 -z-10">
        <DarkGlow position="bottom-left" grid />
      </ParallaxLayer>
      <Container>
        <Item self>
          <SectionHeading id="digitize-benefits-title" heading={b.heading} tone="light" />
        </Item>
        <ul className={cn("mt-12 grid gap-6 sm:grid-cols-2", five ? "lg:grid-cols-5 lg:gap-5" : "lg:grid-cols-4")}>
          {b.items.map((item, index) => (
            <Item
              as="li"
              key={item.title}
              self
              variant="card"
              hover={-8}
              delay={(index % columns) * 0.12}
              className={cn("flex", five && "sm:last:col-span-2 sm:last:mx-auto sm:last:w-1/2 lg:last:col-span-1 lg:last:mx-0 lg:last:w-auto")}
            >
              <div className="group flex w-full flex-col rounded-xl bg-white/40 p-6 ring-1 ring-ink/10 transition-[background-color,box-shadow] duration-300 ease-out hover:bg-white/60 hover:shadow-[0_24px_44px_-24px_rgb(0_168_232/0.55)] hover:ring-brand/40">
                <HoverPart preset="popIcon" className="grid size-12 place-items-center rounded-lg bg-brand-strong text-white transition-colors duration-300 group-hover:bg-brand">
                  <item.icon size={22} aria-hidden="true" />
                </HoverPart>
                <h3 className="mt-5 text-[19px] leading-snug font-bold">{item.title}</h3>
                {item.description && <p className="mt-2 text-[15px] leading-relaxed text-mist">{item.description}</p>}
              </div>
            </Item>
          ))}
        </ul>
      </Container>
    </section>
  );
}
