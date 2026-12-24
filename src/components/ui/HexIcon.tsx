import type { LucideIcon } from "lucide-react";
import { cn, HEXAGON_CLIP } from "@/lib/utils";

type HexIconProps = {
  icon: LucideIcon;
  /** "brand": cyan hexagon, white icon. "soft": pale hexagon, blue icon. */
  tone?: "brand" | "soft";
  className?: string;
};

/**
 * An icon inside a small hexagon, the badge shape from the reference design.
 * Shared by the service cards and the Why Choose Us cards so the hexagon
 * motif from the honeycomb runs through the whole page. Decorative only.
 */
export function HexIcon({ icon: Icon, tone = "brand", className }: HexIconProps) {
  return (
    <span
      aria-hidden="true"
      data-hex-icon
      style={{ clipPath: HEXAGON_CLIP }}
      className={cn(
        "grid size-14 shrink-0 place-items-center transition-colors duration-300",
        tone === "brand" ? "bg-brand-strong text-white" : "bg-brand-tint text-brand-strong",
        className,
      )}
    >
      <Icon size={24} strokeWidth={1.9} />
    </span>
  );
}
