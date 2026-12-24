import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A card grid (1 column on phones, 2 on tablets, 3 on desktops) that centres
 * an incomplete last row instead of leaving it on the left.
 *
 * Both breakpoints use twice as many tracks as visible columns, so each card
 * spans two tracks and can be shifted by half a column. Cards in a row share
 * one height (each cell is a grid, so the card inside stretches).
 */
export function BalancedGrid({ items, className }: { items: ReactNode[]; className?: string }) {
  const n = items.length;
  const lastRowDesktop = n % 3; // 1 or 2 cards left over on desktop
  return (
    <div className={cn("grid gap-6 sm:grid-cols-4 lg:grid-cols-6 lg:gap-7", className)}>
      {items.map((item, i) => {
        const isLast = i === n - 1;
        return (
          <div
            key={i}
            className={cn(
              "grid sm:col-span-2",
              // Tablet: an odd last card is centred on its own row...
              isLast && n % 2 === 1 && "sm:col-start-2",
              // ...but desktop has its own rule, so reset it there first.
              isLast && n % 2 === 1 && lastRowDesktop !== 1 && "lg:col-start-auto",
              // Desktop: one card left over sits in the middle column...
              isLast && lastRowDesktop === 1 && "lg:col-start-3",
              // ...two cards left over are centred as a pair.
              i === n - 2 && lastRowDesktop === 2 && "lg:col-start-2",
            )}
          >
            {item}
          </div>
        );
      })}
    </div>
  );
}
