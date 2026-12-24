import { ArrowRight } from "lucide-react";
import { servicesPage, servicesSection } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CategoryGrid } from "./CategoryGrid";
import { Item, SpringHover, Stagger } from "@/components/motion/Motion";

/**
 * Our Services on the homepage: the five category cards, each linking to its
 * own page, and a link to the Our Services overview page.
 *
 * Motion: heading and introduction reveal in turn; each card reveals as it
 * scrolls into view (100ms apart across a row), lifts on a spring when
 * hovered, and its photo zooms, icon tilts and arrow moves (ServiceCard
 * `motion`). The overview button springs on hover.
 */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-surface py-20 md:py-28">
      <Container>
        <Stagger stagger={0.12}>
          <Item>
            <SectionHeading id="services-title" heading={servicesSection.heading} />
          </Item>
          <Item as="p" className="mx-auto mt-5 max-w-2xl text-center text-[17px] leading-relaxed text-ink-soft">
            {servicesSection.intro}
          </Item>
        </Stagger>
        <CategoryGrid className="mt-12 md:mt-14" motion />
        <Item self className="mt-12 flex justify-center">
          <SpringHover>
            <ButtonLink variant="outline" href="/our-services/" icon={<ArrowRight size={18} />}>
              {servicesPage.heading}
            </ButtonLink>
          </SpringHover>
        </Item>
      </Container>
    </section>
  );
}
