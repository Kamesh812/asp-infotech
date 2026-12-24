import { ArrowRight } from "lucide-react";
import { faqSection, type Faq } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Item } from "@/components/motion/Motion";
import { FaqAccordion } from "./FaqAccordion";

/**
 * "Frequently Asked Questions": heading, supporting text, an accordion of
 * questions and a "Still have questions? Contact Us" link to the contact
 * section. Used on the homepage (general questions) and on each service
 * page (that service's questions). Needs a MotionProvider above it.
 *
 * No FAQ structured data (schema.org FAQPage) is added: Google shows FAQ
 * rich results only for well-known government and health websites, so it
 * would bring no benefit here.
 */
export function FaqSection({ faqs, tone = "surface" }: { faqs: Faq[]; tone?: "surface" | "white" }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className={cn("py-20 md:py-28", tone === "surface" ? "bg-surface" : "bg-white")}>
      {/* Without JavaScript, show every answer */}
      <noscript>
        <style>{"[data-faq-panel]{height:auto!important;opacity:1!important}"}</style>
      </noscript>
      <Container>
        <div className="mx-auto max-w-3xl">
          <Item self>
            <SectionHeading id="faq-title" eyebrow={faqSection.eyebrow} heading={faqSection.heading} />
          </Item>
          <Item self as="p" delay={0.12} className="mx-auto mt-5 max-w-2xl text-center text-[17px] leading-relaxed text-ink-soft">
            {faqSection.text}
          </Item>

          <Item self amount={0.05} delay={0.2} className="mt-10 md:mt-12">
            <FaqAccordion items={faqs} />
          </Item>

          <Item self delay={0.1} as="p" className="mt-10 text-center text-[16px] text-ink-soft">
            {faqSection.stillQuestions}{" "}
            <a
              href={faqSection.contactLink.href}
              className="group inline-flex items-center gap-1.5 font-bold text-brand-strong underline-offset-4 hover:text-brand-deep hover:underline"
            >
              {faqSection.contactLink.label}
              <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </Item>
        </div>
      </Container>
    </section>
  );
}
