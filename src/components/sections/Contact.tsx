import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { allServiceNames, contact, contactSection, enquiryForm, whatsappHref } from "@/lib/content";
import { HEXAGON_CLIP } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DarkGlow } from "@/components/ui/DarkGlow";
import { EnquiryForm } from "./EnquiryForm";
import { Item, SpringHover, Stagger } from "@/components/motion/Motion";

/**
 * The contact panel and enquiry form, the main section of the Contact Us
 * page (/contact/). Only the verified phone number, WhatsApp chat (same
 * number) and address are shown: no email address has been confirmed by the
 * client yet, and enquiries are emailed through Web3Forms.
 *
 * Left: a dark-blue panel with the "Call Now" button, the phone number and
 * the address. Both call links use `tel:`, so on a phone a tap opens the
 * dialler with the number filled in; on a computer it opens the installed
 * calling app, if there is one. A ring pulses around the phone icon to draw
 * the eye (CSS `animate-pulse-ring`, switched off for reduced motion).
 *
 * Right: the enquiry form in a white card, with the id "enquiry" that the
 * site's "Enquire Now" buttons point to (/contact/#enquiry).
 *
 * Motion: the contact panel slides in from the left and its heading, Call
 * Now button and details follow one after another; the form card slides in
 * from the right, then its fields rise one after another. The Call Now
 * button springs on hover; hovering a phone, WhatsApp or address row lights
 * up its icon tile. Field focus styles
 * and the success / error messages are the form's own (EnquiryForm).
 */
export function Contact() {
  const telHref = `tel:${contact.phoneHref}`;

  return (
    // overflow-x-clip: the panel and form slide in from the sides; while they wait off to the side they must not widen the page.
    <section id="contact" aria-labelledby="contact-title" className="overflow-x-clip bg-surface py-20 md:py-28">
      <Container className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
        {/* Contact panel */}
        <Stagger variant="left" stagger={0.14} delay={0.35} className="relative isolate overflow-hidden rounded-2xl bg-night p-8 text-ink ring-1 ring-night-line sm:p-10">
          <DarkGlow position="top-right" />
          <span
            aria-hidden="true"
            style={{ clipPath: HEXAGON_CLIP }}
            className="absolute -right-16 -bottom-16 -z-10 size-64 bg-brand-strong/20"
          />
          <span
            aria-hidden="true"
            style={{ clipPath: HEXAGON_CLIP }}
            className="absolute top-8 -right-8 -z-10 size-20 bg-sun"
          />

          <Item>
            <SectionHeading
              id="contact-title"
              eyebrow={contactSection.eyebrow}
              heading={contactSection.heading}
              align="left"
              tone="light"
            />
          </Item>

          {/* Call Now button */}
          <Item className="mt-8 flex">
            <SpringHover>
            <a
              href={telHref}
              aria-label={`${contactSection.callLabel}: ${contact.phone}`}
              className="group inline-flex items-center gap-4 rounded-full bg-white py-2.5 pr-7 pl-2.5 text-ink shadow-[0_14px_30px_-12px_rgb(0_0_0/0.5)] transition-[translate,background-color] duration-200 hover:-translate-y-0.5 hover:bg-brand-wash"
            >
              <span className="relative grid size-12 place-items-center rounded-full bg-brand-strong text-white">
                <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-full bg-brand" />
                <Phone size={20} aria-hidden="true" className="relative" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[13px] font-medium text-ink-soft">{contactSection.callLabel}</span>
                <span className="text-[18px] font-bold tracking-wide">{contact.phone}</span>
              </span>
            </a>
            </SpringHover>
          </Item>

          <dl className="mt-10 space-y-6 border-t border-night-line pt-8">
            <Item className="group/row flex gap-4">
              <dt className="grid size-11 shrink-0 place-items-center rounded-md bg-night-raised text-brand-light ring-1 ring-night-line transition-[background-color,color,translate] duration-300 ease-out group-hover/row:-translate-y-0.5 group-hover/row:bg-brand-strong group-hover/row:text-white">
                <Phone size={20} aria-hidden="true" />
                <span className="sr-only">{contactSection.phoneLabel}</span>
              </dt>
              <dd>
                <p aria-hidden="true" className="text-[13px] font-bold tracking-[0.12em] text-mist uppercase">
                  {contactSection.phoneLabel}
                </p>
                <a href={telHref} className="mt-1 inline-block text-[17px] font-medium hover:text-brand-light">
                  {contact.phone}
                </a>
              </dd>
            </Item>

            <Item className="group/row flex gap-4">
              <dt className="grid size-11 shrink-0 place-items-center rounded-md bg-night-raised text-brand-light ring-1 ring-night-line transition-[background-color,color,translate] duration-300 ease-out group-hover/row:-translate-y-0.5 group-hover/row:bg-brand-strong group-hover/row:text-white">
                <MessageCircle size={20} aria-hidden="true" />
                <span className="sr-only">{contactSection.whatsappLabel}</span>
              </dt>
              <dd>
                <p aria-hidden="true" className="text-[13px] font-bold tracking-[0.12em] text-mist uppercase">
                  {contactSection.whatsappLabel}
                </p>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-[17px] font-medium hover:text-brand-light"
                >
                  {contactSection.whatsappLinkLabel}
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </Item>

            <Item className="group/row flex gap-4">
              <dt className="grid size-11 shrink-0 place-items-center rounded-md bg-night-raised text-brand-light ring-1 ring-night-line transition-[background-color,color,translate] duration-300 ease-out group-hover/row:-translate-y-0.5 group-hover/row:bg-brand-strong group-hover/row:text-white">
                <MapPin size={20} aria-hidden="true" />
                <span className="sr-only">{contactSection.addressLabel}</span>
              </dt>
              <dd>
                <p aria-hidden="true" className="text-[13px] font-bold tracking-[0.12em] text-mist uppercase">
                  {contactSection.addressLabel}
                </p>
                <address className="mt-1 text-[16px] leading-relaxed not-italic">
                  {contact.company}
                  {contact.address.map((line) => (
                    <span key={line} className="block text-mist">
                      {line}
                    </span>
                  ))}
                </address>
                <a
                  href={contactSection.directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 py-0.5 text-[14px] font-medium text-brand-light underline underline-offset-4 hover:text-ink"
                >
                  {contactSection.directionsLabel}
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="sr-only">{contactSection.newTabNote}</span>
                </a>
              </dd>
            </Item>
          </dl>
        </Stagger>

        {/* Enquiry form */}
        <Stagger
          id="enquiry"
          variant="right"
          stagger={0.14}
          delay={0.35}
          className="rounded-2xl bg-white p-6 shadow-[0_2px_6px_rgb(16_20_24/0.06)] ring-1 ring-line sm:p-10"
        >
          <Item as="span" className="block">
            <h3 className="text-[24px] font-bold text-ink">{contactSection.formHeading}</h3>
          </Item>
          {/* The fields rise one after another (EnquiryForm wraps each in an Item) */}
          <Stagger stagger={0.07} delay={0.55} className="mt-6">
            <EnquiryForm text={enquiryForm} services={allServiceNames} phone={contact.phone} phoneHref={contact.phoneHref} />
          </Stagger>
        </Stagger>
      </Container>
    </section>
  );
}
