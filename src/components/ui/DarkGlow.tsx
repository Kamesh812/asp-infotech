import { cn } from "@/lib/utils";

type DarkGlowProps = {
  /** Where the blue light sits. */
  position?: "top" | "top-right" | "bottom-left";
  /** Adds the hero's faint grid, fading out towards the top. */
  grid?: boolean;
  className?: string;
};

const glowPosition = {
  top: "top-[-40%] left-1/2 -translate-x-1/2",
  "top-right": "-top-1/2 -right-1/4",
  "bottom-left": "-bottom-1/2 -left-1/4",
};

/**
 * The approved hero's lighting, for every other dark surface (page banners,
 * the enquiry band, the contact panel, Why Choose): a soft ASP-blue glow and,
 * optionally, the faint blue grid. Place it inside a `relative isolate
 * overflow-hidden` element with a `bg-night` background. Decorative and
 * static, so it adds no animation.
 */
export function DarkGlow({ position = "top-right", grid = false, className }: DarkGlowProps) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 -z-10", className)}>
      <div
        className={cn(
          "absolute aspect-[2/1] w-[60rem] max-w-[160%] rounded-full bg-brand-strong/15 blur-[120px]",
          glowPosition[position],
        )}
      />
      {grid && (
        <div
          className="absolute inset-0 [mask-image:linear-gradient(to_top,black,transparent_75%)]"
          style={{
            backgroundImage:
              "linear-gradient(rgb(11 58 122 / 0.07) 1px, transparent 1px), linear-gradient(90deg, rgb(11 58 122 / 0.07) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      )}
    </div>
  );
}
