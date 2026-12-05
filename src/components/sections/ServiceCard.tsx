import Image from "next/image";
import { Check } from "lucide-react";
import type { Service } from "@/types";
import { cn, revealDelay } from "@/lib/utils";
import { HexIcon } from "@/components/ui/HexIcon";

type ServiceCardProps = {
  service: Service;
  /** Position in the grid, used to stagger the scroll reveal. */
  index: number;
  /** "wide" lays the photo beside the text, for services with a list. */
  layout?: "standard" | "wide";
  /** Wide cards only: put the photo on the right. */
  reverse?: boolean;
};

/**
 * One service card: photo, hexagon icon, title, the supplied description,
 * and the supplied list when there is one.
 *
 * Hover (pure CSS, via the `group` class): the card lifts, the photo zooms
 * slightly, the hexagon turns from pale to cyan and a cyan bar grows along
 * the bottom edge. Keyboard users see the same through `focus-within`.
 */
export function ServiceCard({ service, index, layout = "standard", reverse = false }: ServiceCardProps) {
  const wide = layout === "wide";

  return (
    // Outer div: scroll reveal. Inner article: hover lift. They are kept apart
    // because each sets its own `transition`, and one would cancel the other.
    <div data-reveal style={revealDelay((index % 3) * 110)}>
      <article
        id={service.id}
        aria-labelledby={`${service.id}-title`}
        className={cn(
          "group relative flex h-full overflow-hidden rounded-xl bg-white shadow-[0_2px_6px_rgb(16_20_24/0.06)] ring-1 ring-line",
          "transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-20px_rgb(16_20_24/0.3)]",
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
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            sizes={
              wide
                ? "(min-width: 1200px) 500px, (min-width: 768px) 42vw, 100vw"
                : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            }
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          {/* Scanner light: one pass down the photo on hover (invisible at rest) */}
          <span aria-hidden="true" className="absolute inset-0 opacity-0 group-hover:animate-sweep">
            <span className="block h-0.5 bg-brand shadow-[0_0_16px_4px_rgb(0_168_232/0.7)]" />
          </span>
        </div>

        <div className={cn("relative flex flex-1 flex-col", wide ? "p-6 md:p-10" : "p-6 pt-0")}>
          <HexIcon
            icon={service.icon}
            tone="soft"
            className={cn(
              "group-hover:bg-brand-strong group-hover:text-white",
              // On standard cards the hexagon sits half over the photo
              !wide && "-mt-7",
            )}
          />

          <h3
            id={`${service.id}-title`}
            className={cn("mt-4 leading-snug font-bold text-ink", wide ? "text-[22px]" : "text-[19px]")}
          >
            {service.title}
          </h3>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">{service.description}</p>

          {service.list && (
            <div className="mt-4">
              <p className="text-sm font-bold text-ink">{service.list.label}</p>
              <ul className="mt-2.5 grid gap-x-5 gap-y-2 sm:grid-cols-2">
                {service.list.items.map((item) => (
                  <li key={item} className="flex gap-2 text-[14px] leading-snug text-ink-soft">
                    <Check size={16} aria-hidden="true" className="mt-px shrink-0 text-leaf" strokeWidth={2.6} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {service.closing && <p className="mt-4 text-[14px] leading-relaxed text-ink-soft">{service.closing}</p>}

          {/* Cyan bar that grows along the bottom edge on hover */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-300 group-focus-within:scale-x-100 group-hover:scale-x-100"
          />
        </div>
      </article>
    </div>
  );
}
