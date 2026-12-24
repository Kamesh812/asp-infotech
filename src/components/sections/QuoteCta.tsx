import type { ReactNode } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { contact, quoteLink, servicesPage } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DarkGlow } from "@/components/ui/DarkGlow";
import { Item, SpringHover } from "@/components/motion/Motion";

type QuoteCtaProps = {
  heading?: string;
  text?: string;
  button?: string;
  href?: string;
  /** Optional second button (e.g. WhatsApp). When given, it replaces the phone link. */
  secondary?: { label: string; href: string; icon?: ReactNode };
  /** Homepage: Motion reveal (the band opens out from slightly smaller) and a spring on the button. */
  motion?: boolean;
};

/**
 * Blue call-to-action band: enquiry button and phone. Used at the foot of the
 * service pages (default text) and on the homepage (its own text).
 */
export function QuoteCta({ heading, text, button, href, secondary, motion = false }: QuoteCtaProps = {}) {
  const cta = {
    heading: heading ?? servicesPage.cta.heading,
    text: text ?? servicesPage.cta.text,
    button: button ?? servicesPage.cta.button,
  };
  const band = (
    <div
      data-reveal
      className="relative isolate flex flex-col items-start gap-6 overflow-hidden rounded-2xl bg-night p-8 text-ink ring-1 ring-night-line sm:p-10 md:flex-row md:items-center md:justify-between"
    >
      <DarkGlow position="top-right" />
      <div>
        <h2 id="cta-title" className="text-[24px] leading-snug font-bold md:text-[28px]">
          {cta.heading}
        </h2>
        <p className="mt-2 text-[16px] text-mist">{cta.text}</p>
      </div>
      <div data-float-avoid className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {motion ? (
          <SpringHover>
            <ButtonLink href={href ?? quoteLink.href} icon={<ArrowRight size={18} />}>
              {cta.button}
            </ButtonLink>
          </SpringHover>
        ) : (
          <ButtonLink href={href ?? quoteLink.href} icon={<ArrowRight size={18} />}>
            {cta.button}
          </ButtonLink>
        )}
        {secondary ? (
          motion ? (
            <SpringHover>
              <a
                href={secondary.href}
                {...(secondary.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group inline-flex items-center justify-center gap-2.5 rounded-[4px] border border-ink/35 px-6 py-3.5 text-[15px] font-medium text-ink transition-[background-color,border-color,translate] duration-200 hover:-translate-y-0.5 hover:border-ink/70 hover:bg-white/40"
              >
                {secondary.icon && (
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:scale-110">
                    {secondary.icon}
                  </span>
                )}
                {secondary.label}
                {secondary.href.startsWith("http") && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </SpringHover>
          ) : (
            <a
              href={secondary.href}
              {...(secondary.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group inline-flex items-center justify-center gap-2.5 rounded-[4px] border border-ink/35 px-6 py-3.5 text-[15px] font-medium text-ink transition-[background-color,border-color,translate] duration-200 hover:-translate-y-0.5 hover:border-ink/70 hover:bg-white/40"
            >
              {secondary.icon && (
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:scale-110">
                  {secondary.icon}
                </span>
              )}
              {secondary.label}
              {secondary.href.startsWith("http") && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          )
        ) : (
        <a
          href={`tel:${contact.phoneHref}`}
          className="inline-flex items-center gap-2 py-3 text-[15px] font-medium text-ink underline decoration-ink/40 underline-offset-[6px] transition-colors hover:text-brand-light hover:decoration-brand-light"
        >
          <Phone size={16} aria-hidden="true" />
          {contact.phone}
        </a>
        )}
      </div>
    </div>
  );

  return (
    <section aria-labelledby="cta-title" className="bg-white py-16 md:py-20">
      <Container>
        {motion ? <Item self variant="zoom">{band}</Item> : band}
      </Container>
    </section>
  );
}
