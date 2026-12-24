import { serviceHref, services, servicesPage } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ServiceCard } from "./ServiceCard";

/**
 * The five service categories as equal-size photo cards, each linking to its
 * own page. Used on the homepage and on the Our Services overview page.
 *
 * Layout, kept balanced at every width:
 * - phones: one column;
 * - tablets: two columns, with the fifth card centred on its own row;
 * - desktops: three cards on the first row and two centred on the second.
 * Both grids use twice as many tracks as visible columns, so each card spans
 * two tracks and can be shifted by half a column to centre it. On tablets and
 * desktops every row has the same height, so all five cards share one size.
 */
export function CategoryGrid({ className, motion = false }: { className?: string; /** Homepage: Motion cards (see ServiceCard). */ motion?: boolean }) {
  return (
    <div className={cn("grid gap-6 sm:auto-rows-fr sm:grid-cols-4 lg:grid-cols-6 lg:gap-7", className)}>
      {services.map((service, index) => (
        <div
          key={service.id}
          className={cn(
            // grid: lets the card inside stretch, so cards in a row share one height.
            "grid sm:col-span-2",
            // Tablet: centre the last card when it sits alone on its row.
            index === services.length - 1 && services.length % 2 === 1 && "sm:col-start-2 lg:col-start-auto",
            // Desktop: centre the two cards on the second row (cards 4 and 5).
            index === 3 && services.length === 5 && "lg:col-start-2",
          )}
        >
          <ServiceCard service={service} index={index} href={serviceHref(service.id)} linkLabel={servicesPage.cardLink} motion={motion} />
        </div>
      ))}
    </div>
  );
}
