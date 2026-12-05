import { cn } from "@/lib/utils";
import { ui } from "@/lib/content";

/**
 * Temporary text logo: a cyan hexagon mark (echoing the honeycomb in the
 * About section) with the company name. Replace it with the official ASP
 * logo when the client supplies one (see README).
 * Colour follows the surrounding text (`currentColor`), so it works on the
 * dark hero, the white scrolled navbar and the dark footer.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 36" aria-hidden="true" className="h-8 w-auto shrink-0">
        <path d="M16 1 31 9.5v17L16 35 1 26.5v-17z" className="fill-brand" />
        <path d="M16 9.5 23.5 13.75v8.5L16 26.5l-7.5-4.25v-8.5z" fill="white" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[22px] font-bold tracking-tight">{ui.logo.mark}</span>
        <span className="mt-0.5 text-[9.5px] font-medium tracking-[0.14em] uppercase opacity-80">
          {ui.logo.subtitle}
        </span>
      </span>
    </span>
  );
}
