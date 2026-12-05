import type { LucideIcon } from "lucide-react";
import { HEXAGON_CLIP as HEX, revealDelay } from "@/lib/utils";

type Cell = { label: string; icon: LucideIcon };

/**
 * Where each of the six outer cells sits, as a percentage of the honeycomb
 * box. Flat-topped hexagons tile with neighbours above, below and on the four
 * diagonals. Each cell is 40% of the box wide and a third of it tall, so the
 * box is 2.5 cells wide and 3 cells tall (aspect ratio 2.5 : 2.6).
 * Order: top, top-right, bottom-right, bottom, bottom-left, top-left.
 */
const POSITIONS = [
  { left: "30%", top: "0%" },
  { left: "60%", top: "16.667%" },
  { left: "60%", top: "50%" },
  { left: "30%", top: "66.667%" },
  { left: "0%", top: "50%" },
  { left: "0%", top: "16.667%" },
];

/**
 * The honeycomb diagram from the reference design: a deep-blue centre
 * hexagon with the company mark, surrounded by six white hexagons with an
 * icon and a label. Sizes use container query units (cqw), so the whole
 * diagram scales as one piece on any screen. Cells fade in one after another.
 */
export function Honeycomb({ center, cells }: { center: string; cells: Cell[] }) {
  return (
    <div className="@container mx-auto aspect-[2.5/2.6] w-full max-w-[520px]">
      <div className="relative h-full w-full">
        {cells.slice(0, 6).map((cell, index) => (
          <div
            key={cell.label}
            data-reveal="pop"
            style={{ ...POSITIONS[index], ...revealDelay(120 + index * 90) }}
            className="group absolute h-1/3 w-[40%] p-[1.6cqw] drop-shadow-[0_10px_18px_rgb(16_20_24/0.12)]"
          >
            <div
              style={{ clipPath: HEX }}
              className="flex h-full w-full flex-col items-center justify-center gap-[1.6cqw] bg-white px-[5cqw] text-center transition-colors duration-300 group-hover:bg-[#eef8fd]"
            >
              <cell.icon
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-[7cqw] text-brand-strong transition-transform duration-300 group-hover:-translate-y-0.5"
              />
              <span className="text-[clamp(0.625rem,2.9cqw,0.875rem)] leading-tight font-medium text-ink">
                {cell.label}
              </span>
            </div>
          </div>
        ))}

        {/* Soft hexagon glow spreading out from the centre (starts invisible) */}
        <div aria-hidden="true" className="absolute top-1/3 left-[30%] h-1/3 w-[40%] p-[1.6cqw]">
          <div style={{ clipPath: HEX }} className="h-full w-full animate-hex-pulse bg-brand opacity-0" />
        </div>

        {/* Centre: deep-blue ring with a cyan core, like the reference */}
        <div
          data-reveal="pop"
          className="absolute top-1/3 left-[30%] h-1/3 w-[40%] p-[1.6cqw] drop-shadow-[0_14px_24px_rgb(11_74_156/0.35)]"
        >
          <div style={{ clipPath: HEX }} className="grid h-full w-full place-items-center bg-navy">
            <div
              style={{ clipPath: HEX }}
              className="grid h-[76%] w-[76%] place-items-center bg-brand"
            >
              <span className="text-[clamp(1.25rem,7cqw,2.25rem)] font-bold tracking-tight text-white">
                {center}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
