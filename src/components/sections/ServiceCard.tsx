import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import type { Service } from "@/types";
import { cn, revealDelay } from "@/lib/utils";
import { HexIcon } from "@/components/ui/HexIcon";
import { HoverPart, Item } from "@/components/motion/Motion";

type ServiceCardProps = {
  service: Service;
  /** Position in the grid, used to stagger the scroll reveal. */
  index: number;
  /** "wide" lays the photo beside the text, for services with a list. */
  layout?: "standard" | "wide";
  /** Wide cards only: put the photo on the right. */
  reverse?: boolean;
  /** Makes the whole card a link to this page (used for the category cards). */
  href?: string;
  /** Text of the link line at the foot of a linked card, e.g. "View details". */
  linkLabel?: string;
  /** Optional button at the foot of the card, e.g. "Enquire Now" to the enquiry form. */
  cta?: { label: string; href: string };
  /**
   * Homepage only: Motion animation instead of the CSS reveal and hover.
   * The card reveals when scrolled into view, lifts on a spring when hovered,
   * and its photo, hexagon icon and arrow react through Motion variants.
   * Needs a MotionProvider above it (the homepage has one).
   */
  motion?: boolean;
  /** Show the card's list open instead of folded (cards with few, important items). */
  listOpen?: boolean;
};

/**
 * Reveal wrapper of a card: Motion (Item: reveal + spring hover) on the
 * homepage, the shared CSS scroll reveal everywhere else.
 */
function CardOuter({ motion, index, children }: { motion: boolean; index: number; children: ReactNode }) {
  return motion ? (
    <Item self variant="card" hover={-10} delay={(index % 3) * 0.14} className="flex h-full">
      {children}
    </Item>
  ) : (
    <div data-reveal style={revealDelay((index % 3) * 110)}>
      {children}
    </div>
  );
}

/** A part of a card that reacts to hover through Motion (homepage); unchanged elsewhere. */
function CardPart({
  motion,
  preset,
  className,
  children,
}: {
  motion: boolean;
  preset: "zoom" | "icon" | "nudge";
  className?: string;
  children: ReactNode;
}) {
  return motion ? (
    <HoverPart preset={preset} className={className}>
      {children}
    </HoverPart>
  ) : (
    <>{children}</>
  );
}

/**
 * One service card: photo, hexagon icon, title, the supplied description,
 * and the supplied list when there is one.
 *
 * Hover (pure CSS, via the `group` class): the card lifts, the photo zooms
 * slightly, the hexagon turns from pale to cyan and a cyan bar grows along
 * the bottom edge. Keyboard users see the same through `focus-within`.
 */
export function ServiceCard({
  service,
  index,
  layout = "standard",
  reverse = false,
  href,
  linkLabel,
  cta,
  motion = false,
  listOpen = false,
}: ServiceCardProps) {
  const wide = layout === "wide";


  return (
    // Outer div: scroll reveal. Inner article: hover lift. They are kept apart
    // because each sets its own `transition`, and one would cancel the other.
    <CardOuter motion={motion} index={index}>
      <article
        id={service.id}
        aria-labelledby={`${service.id}-title`}
        className={cn(
          "group relative flex h-full overflow-hidden rounded-xl bg-white shadow-[0_2px_6px_rgb(16_20_24/0.06)] ring-1 ring-line",
          motion
            ? "w-full transition-shadow duration-300 ease-out hover:shadow-[0_24px_44px_-20px_rgb(16_20_24/0.3)]"
            : "transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-20px_rgb(16_20_24/0.3)]",
          "focus-within:-translate-y-1.5",
          wide ? (reverse ? "flex-col md:flex-row-reverse" : "flex-col md:flex-row") : "flex-col",
        )}
      >
        <div
          className={cn(
            "relative shrink-0 overflow-hidden bg-surface",
            wide ? "aspect-[16/10] md:aspect-auto md:w-[42%]" : "aspect-[16/10]",
          )}
        >
          <CardPart motion={motion} preset="zoom" className="absolute inset-0 block">
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            sizes={
              wide
                ? "(min-width: 1200px) 500px, (min-width: 768px) 42vw, 100vw"
                : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            }
            className={cn("object-cover", !motion && "transition-transform duration-500 ease-out group-hover:scale-105")}
          />
          </CardPart>
          {/* Scanner light: one pass down the photo on hover (invisible at rest) */}
          <span aria-hidden="true" className="absolute inset-0 opacity-0 group-hover:animate-sweep">
            <span className="block h-0.5 bg-brand shadow-[0_0_16px_4px_rgb(0_168_232/0.7)]" />
          </span>
        </div>

        <div className={cn("relative flex flex-1 flex-col", wide ? "p-6 md:p-10" : "p-6 pt-0")}>
          <CardPart motion={motion} preset="icon" className={cn("block w-fit", !wide && "-mt-7")}>
            <HexIcon
              icon={service.icon}
              tone="soft"
              className={cn(
                "group-hover:bg-brand-strong group-hover:text-white",
                // On standard cards the hexagon sits half over the photo
                !wide && !motion && "-mt-7",
              )}
            />
          </CardPart>

          <h3
            id={`${service.id}-title`}
            className={cn("mt-4 leading-snug font-bold text-ink", wide ? "text-[22px]" : "text-[19px]")}
          >
            {href ? (
              // The link covers the whole card (after:inset-0), so the card is one large target.
              <a href={href} className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none">
                {service.title}
              </a>
            ) : (
              service.title
            )}
          </h3>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">{service.description}</p>

          {service.list &&
            (wide || listOpen ? (
              <div className="mt-4">
                <p className="text-sm font-bold text-ink">{service.list.label}</p>
                <ServiceList items={service.list.items} wide />
              </div>
            ) : (
              // Standard cards keep the list folded (native <details>, no JavaScript)
              // so every card in the grid stays close to the same height.
              <details className="group/list mt-4">
                <summary className="flex cursor-pointer list-none items-center gap-1.5 text-sm font-bold text-brand-strong hover:text-ink [&::-webkit-details-marker]:hidden">
                  {service.list.label.replace(/:$/, "")} ({service.list.items.length})
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-open/list:rotate-180"
                  />
                </summary>
                <ServiceList items={service.list.items} />
                {service.closing && <p className="mt-4 text-[14px] leading-relaxed text-ink-soft">{service.closing}</p>}
              </details>
            ))}

          {wide && service.closing && <p className="mt-4 text-[14px] leading-relaxed text-ink-soft">{service.closing}</p>}

          {href && linkLabel && (
            // Looks like a button; the real link is the card-wide link on the title.
            <div aria-hidden="true" className="mt-auto pt-5">
              <span className="inline-flex items-center gap-2 rounded-[4px] border border-brand-strong px-4 py-2 text-sm font-medium text-brand-strong transition-colors group-hover:bg-brand-strong group-hover:text-white">
                {linkLabel}
                <CardPart motion={motion} preset="nudge" className="inline-flex">
                  <ArrowRight size={16} className={cn(!motion && "transition-transform duration-200 group-hover:translate-x-0.5")} />
                </CardPart>
              </span>
            </div>
          )}

          {cta && (
            <div className="mt-auto pt-5">
              <a
                href={cta.href}
                aria-label={`${cta.label}: ${service.title}`}
                className="inline-flex items-center gap-2 rounded-[4px] bg-brand-strong px-4 py-2.5 text-sm font-medium text-white transition-[background-color,box-shadow] duration-200 hover:bg-brand-deep hover:shadow-glow"
              >
                {cta.label}
                <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>
          )}

          {/* Cyan bar that grows along the bottom edge on hover */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-300 group-focus-within:scale-x-100 group-hover:scale-x-100"
          />
        </div>
      </article>
    </CardOuter>
  );
}

/** The checklist inside a service card. Two columns on wide cards from the sm breakpoint. */
function ServiceList({ items, wide = false }: { items: string[]; wide?: boolean }) {
  return (
    <ul className={cn("mt-2.5 grid gap-x-5 gap-y-2", wide && "sm:grid-cols-2")}>
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-[14px] leading-snug text-ink-soft">
          <Check size={16} aria-hidden="true" className="mt-px shrink-0 text-brand-strong" strokeWidth={2.6} />
          {item}
        </li>
      ))}
    </ul>
  );
}
