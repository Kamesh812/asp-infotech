import { whatsapp, whatsappHref } from "@/lib/content";
import { FloatingButtonGuard } from "@/components/ui/FloatingButtonGuard";

/** The WhatsApp glyph (Simple Icons, CC0), drawn in white on the green circle. */
const WHATSAPP_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";

/**
 * Floating WhatsApp button, fixed to the bottom-right corner of every page
 * (rendered by SiteShell).
 *
 * - A plain link to WhatsApp's official click-to-chat URL: no widget, no
 *   script and no API key. It opens WhatsApp Web on desktops and the app on
 *   phones, in a new tab, with the page's message pre-filled. Nothing is sent
 *   until the visitor presses Send in WhatsApp.
 * - The tooltip ("Chat with us") appears on hover and on keyboard focus; the
 *   link's accessible name says it is WhatsApp and opens a new tab.
 * - Sits below the header (z-40 vs z-50), so the open mobile menu covers it.
 *   The footer leaves room for it at the very bottom of the page, and on
 *   phones and tablets it fades out while the enquiry form or a main call to
 *   action passes underneath (FloatingButtonGuard), so it never covers them.
 * - The hover scale is a CSS transition, switched off under reduced motion.
 * - Attention cue: a soft green ring spreads out twice, about four seconds
 *   after the page loads, then stops for good (no endless pulsing). Hidden
 *   for visitors who prefer reduced motion.
 */
export function WhatsAppButton({ message }: { message?: string }) {
  return (
    <>
      <a
        id="whatsapp-button"
        href={whatsappHref(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={whatsapp.ariaLabel}
        className="group fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_-6px_rgb(0_0_0/0.45)] ring-1 ring-black/5 transition-[scale,box-shadow,opacity] duration-200 ease-out hover:scale-110 hover:shadow-[0_14px_30px_-6px_rgb(37_211_102/0.55)] focus-visible:scale-110 sm:right-6 sm:bottom-6 print:hidden data-hidden:pointer-events-none data-hidden:scale-75 data-hidden:opacity-0"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-7 fill-current"
        >
          <path d={WHATSAPP_PATH} />
        </svg>
        {/* One-off attention ring, behind the button */}
        <span aria-hidden="true" className="wa-nudge pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#25D366]" />
        {/* Tooltip, to the left of the button */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2 translate-x-1 rounded-md bg-night-raised px-3 py-1.5 text-[13px] font-medium whitespace-nowrap text-ink opacity-0 shadow-lg ring-1 ring-night-line transition-[opacity,translate] duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
        >
          {whatsapp.tooltip}
        </span>
      </a>
      <FloatingButtonGuard targetId="whatsapp-button" />
    </>
  );
}
