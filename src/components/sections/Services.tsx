import { ArrowRight } from "lucide-react";
import { additionalServices, quoteLink, services, servicesSection } from "@/lib/content";
import { HEXAGON_CLIP, revealDelay } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ServiceCard } from "./ServiceCard";

/**
 * The remaining service names (no descriptions were supplied), as a dark-blue
 * tile that completes the second row of the grid. Each name gets a hexagon
 * bullet; the tile ends with a link to the enquiry form.
 */
function MoreServicesTile() {
  return (
    <aside
      data-reveal
      style={revealDelay(220)}
      aria-labelledby="more-services-title"
      className="relative flex flex-col overflow-hidden rounded-xl bg-navy p-7 text-white"
    >
      {/* Large faint hexagon in the corner, echoing the honeycomb */}
      <span
        aria-hidden="true"
        style={{ clipPath: HEXAGON_CLIP }}
        className="absolute -top-10 -right-12 size-44 bg-brand/25"
      />

      <h3 id="more-services-title" className="relative text-[19px] font-bold">
        {servicesSection.moreHeading}
      </h3>
      <ul className="relative mt-5 space-y-4">
        {additionalServices.map((service) => (
          <li key={service.id} className="flex items-center gap-3.5 text-[15px] font-medium">
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-white/10 text-brand">
              <service.icon size={18} aria-hidden="true" />
            </span>
            {service.title}
          </li>
        ))}
      </ul>

      <div className="relative mt-auto pt-7">
        <ButtonLink variant="white" href={quoteLink.href} icon={<ArrowRight size={17} />}>
          {quoteLink.label}
        </ButtonLink>
      </div>
    </aside>
  );
}

/**
 * Our Services. Two parts:
 * 1. A three-column grid: five photo cards for the services with a short
 *    description, then the "Also available" tile, filling two full rows.
 * 2. Two full-width cards for the services that come with a list
 *    (Document Management System and Data Entry), photos on alternate sides.
 *
 * Which card goes where is decided by the data: a service with a `list` is
 * shown wide, so adding a list to a service in content.ts moves it.
 */
export function Services() {
  const standard = services.filter((service) => !service.list);
  const detailed = services.filter((service) => service.list);

  return (
    <section id="services" aria-labelledby="services-title" className="bg-surface py-20 md:py-28">
      <Container>
        <SectionHeading id="services-title" eyebrow={servicesSection.eyebrow} heading={servicesSection.heading} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-7">
          {standard.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
          <MoreServicesTile />
        </div>

        <div className="mt-6 grid gap-6 lg:mt-7 lg:gap-7">
          {detailed.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={0} layout="wide" reverse={index % 2 === 1} />
          ))}
        </div>
      </Container>
    </section>
  );
}
