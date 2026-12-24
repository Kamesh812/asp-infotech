import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "light-link" | "outline" | "white";

const variants: Record<Variant, string> = {
  // Solid blue button (the reference's cyan, darkened for 4.7:1 contrast)
  primary:
    "rounded-[4px] bg-brand-strong px-6 py-3.5 text-white shadow-[0_8px_20px_-8px_rgb(0_119_200/0.7)] hover:-translate-y-0.5 hover:bg-brand-deep hover:shadow-glow",
  // Underlined text link on dark backgrounds, like "Preuzmi E-book" in the reference
  "light-link": "px-1 py-3 text-ink underline decoration-ink/40 underline-offset-[6px] hover:text-brand-light hover:decoration-brand-light",
  // Outlined button on light backgrounds
  outline: "rounded-[4px] border border-ink/20 px-6 py-3.5 text-ink hover:-translate-y-0.5 hover:border-brand-strong hover:bg-brand-wash hover:text-brand-strong",
  // White button on blue backgrounds
  white: "rounded-[4px] bg-white px-6 py-3.5 text-brand-strong hover:-translate-y-0.5 hover:bg-brand-wash",
};

/** Solid buttons get a light sheen that slides across on hover. */
const sheen: Partial<Record<Variant, string>> = {
  primary: "bg-white/25",
  white: "bg-brand/15",
};

type ButtonLinkProps = ComponentPropsWithoutRef<"a"> & {
  variant?: Variant;
  /** Optional icon after the label; it nudges right on hover. */
  icon?: ReactNode;
};

/**
 * A link styled as a button. Solid and outlined buttons lift slightly on
 * hover (primary buttons also get the hero's blue glow), so every button on
 * the site responds the same way.
 */
export function ButtonLink({ variant = "primary", icon, className, children, ...props }: ButtonLinkProps) {
  return (
    <a
      className={cn(
        "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden text-[15px] font-medium transition-[color,background-color,border-color,text-decoration-color,translate,box-shadow] duration-200",
        variants[variant],
        className,
      )}
      {...props}
    >
      {sheen[variant] && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full -skew-x-12 transition-transform duration-700 ease-out group-hover:translate-x-[400%]",
            sheen[variant],
          )}
        />
      )}
      {children}
      {icon && (
        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </a>
  );
}
