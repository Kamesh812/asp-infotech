import type React from "react";

/** Joins class names, skipping empty values: cn("a", false && "b", "c") -> "a c". */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Inline style that delays a scroll-reveal animation, used to stagger items:
 * <div data-reveal style={revealDelay(120)}>. The CSS reads --reveal-delay.
 */
export function revealDelay(ms: number) {
  return { "--reveal-delay": `${ms}ms` } as React.CSSProperties;
}

/** Flat-topped hexagon outline for `clip-path`, used by the honeycomb and icon badges. */
export const HEXAGON_CLIP = "polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)";
