import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Small label above the heading, e.g. "About Us". */
  eyebrow?: string;
  heading: string;
  /** id for the heading, so the section can use aria-labelledby. */
  id?: string;
  align?: "center" | "left";
  /** "light" for white text on dark sections. */
  tone?: "dark" | "light";
  className?: string;
};

/**
 * Section heading used across the page: a cyan eyebrow with a short line,
 * then a bold heading in the reference design's style. It fades in on scroll.
 */
export function SectionHeading({
  eyebrow,
  heading,
  id,
  align = "center",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  return (
    <div data-reveal className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && (
        <p
          className={cn(
            "inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.16em] uppercase",
            tone === "dark" ? "text-brand-deep" : "text-brand-light",
          )}
        >
          <span aria-hidden="true" data-draw="x" className="h-0.5 w-8 bg-brand" />
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          eyebrow && "mt-4",
          "text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] font-bold tracking-[-0.01em] text-balance",
          tone === "dark" ? "text-ink" : "text-ink",
        )}
      >
        {heading}
      </h2>
    </div>
  );
}
