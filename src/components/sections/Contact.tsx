import { ExternalLink, MapPin, Phone } from "lucide-react";
import { allServiceNames, contact, contactSection, enquiryForm } from "@/lib/content";
import { HEXAGON_CLIP, revealDelay } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "./EnquiryForm";

/**
 * Contact Us, the last section before the footer.
 *
 * Left: a dark-blue panel with the "Call Now" button, the phone number and
 * the address. Both call links use `tel:`, so on a phone a tap opens the
 * dialler with the number filled in; on a computer it opens the installed
 * calling app, if there is one. A ring pulses around the phone icon to draw
 * the eye (CSS `animate-pulse-ring`, switched off for reduced motion).
 *
 * Right: the enquiry form in a white card, with the id "enquiry" that the
 * navbar's "Request a Quote" button points to.
 */
export function Contact() {
  const telHref = `tel:${contact.phoneHref}`;

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-surface py-20 md:py-28">
      <Container className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
        {/* Contact panel */}
        <div className="relative isolate overflow-hidden rounded-2xl bg-navy p-8 text-white sm:p-10">
          <span
            aria-hidden="true"
            style={{ clipPath: HEXAGON_CLIP }}
            className="absolute -right-16 -bottom-16 -z-10 size-64 bg-brand/25"
          />
          <span
            aria-hidden="true"
            style={{ clipPath: HEXAGON_CLIP }}
            className="absolute top-8 -right-8 -z-10 size-20 bg-sun/80"
          />

          <SectionHeading
            id="contact-title"
            eyebrow={contactSection.eyebrow}
            heading={contactSection.heading}
            align="left"
            tone="light"
          />

          {/* Call Now button */}
          <div data-reveal style={revealDelay(100)} className="mt-8">
            <a
              href={telHref}
              aria-label={`${contactSection.callLabel}: ${contact.phone}`}
              className="group inline-flex items-center gap-4 rounded-full bg-white py-2.5 pr-7 pl-2.5 text-ink shadow-[0_14px_30px_-12px_rgb(0_0_0/0.5)] transition-[translate,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#f2fafe]"
            >
              <span className="relative grid size-12 place-items-center rounded-full bg-leaf text-white">
                <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-full bg-leaf" />
                <Phone size={20} aria-hidden="true" className="relative" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[13px] font-medium text-ink-soft">{contactSection.callLabel}</span>
                <span className="text-[18px] font-bold tracking-wide">{contact.phone}</span>
              </span>
            </a>
          </div>

          <dl className="mt-10 space-y-6 border-t border-white/15 pt-8">
            <div data-reveal style={revealDelay(160)} className="flex gap-4">
              <dt className="grid size-11 shrink-0 place-items-center rounded-md bg-white/10 text-brand-light">
                <Phone size={20} aria-hidden="true" />
                <span className="sr-only">{contactSection.phoneLabel}</span>
              </dt>
              <dd>
                <p aria-hidden="true" className="text-[13px] font-bold tracking-[0.12em] text-white/75 uppercase">
                  {contactSection.phoneLabel}
                </p>
                <a href={telHref} className="mt-1 inline-block text-[17px] font-medium hover:text-brand-light">
                  {contact.phone}
                </a>
              </dd>
            </div>

            <div data-reveal style={revealDelay(220)} className="flex gap-4">
              <dt className="grid size-11 shrink-0 place-items-center rounded-md bg-white/10 text-brand-light">
                <MapPin size={20} aria-hidden="true" />
                <span className="sr-only">{contactSection.addressLabel}</span>
              </dt>
              <dd>
                <p aria-hidden="true" className="text-[13px] font-bold tracking-[0.12em] text-white/75 uppercase">
                  {contactSection.addressLabel}
                </p>
                <address className="mt-1 text-[16px] leading-relaxed not-italic">
                  {contact.company}
                  {contact.address.map((line) => (
                    <span key={line} className="block text-white/80">
                      {line}
                    </span>
                  ))}
                </address>
                <a
                  href={contactSection.directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 py-0.5 text-[14px] font-medium text-brand-light underline underline-offset-4 hover:text-white"
                >
                  {contactSection.directionsLabel}
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="sr-only">{contactSection.newTabNote}</span>
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {/* Enquiry form */}
        <div
          id="enquiry"
          data-reveal
          style={revealDelay(120)}
          className="rounded-2xl bg-white p-6 shadow-[0_2px_6px_rgb(16_20_24/0.06)] ring-1 ring-line sm:p-10"
        >
          <h3 className="text-[24px] font-bold text-ink">{contactSection.formHeading}</h3>
          <div className="mt-6">
            <EnquiryForm text={enquiryForm} services={allServiceNames} phone={contact.phone} phoneHref={contact.phoneHref} />
          </div>
        </div>
      </Container>
    </section>
  );
}
