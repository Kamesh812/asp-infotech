import type { ReactNode } from "react";
import { ArrowUp, MapPin, Phone } from "lucide-react";
import { company, contact, footer, navLinks, quoteLink, serviceHref, services } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { revealDelay } from "@/lib/utils";

// py-[3px] makes each link 24px tall, the minimum comfortable touch target;
// the lists use a smaller gap to keep the same visual spacing.
// Hover: colour change plus a 2px nudge to the right (transform only, no layout shift).
const linkClass =
  "inline-block py-[3px] text-mist transition-[color,translate] duration-200 hover:translate-x-0.5 hover:text-brand-light";

function FooterColumn({ title, children, delay }: { title: string; children: ReactNode; delay: number }) {
  return (
    <div data-reveal style={revealDelay(delay)}>
      <h2 className="text-[13px] font-bold tracking-[0.12em] text-ink uppercase">{title}</h2>
      <div className="mt-5">{children}</div>
    </div>
  );
}

/**
 * Footer: company name and short introduction, main navigation, every
 * service category (each linking to its own page), contact details and
 * copyright, with the Privacy Policy link.
 * No email address is shown until the client confirms one.
 * The four columns fade up gently, one after another, when the footer
 * scrolls into view (shared scroll reveal; always visible without JavaScript).
 */
export function Footer() {
  return (
    <footer className="bg-night text-ink">
      <Container className="grid gap-12 pt-16 pb-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.4fr_1.2fr] lg:gap-10 lg:pt-20">
        <div data-reveal>
          <Logo />
          <p className="mt-5 text-[15px] font-medium text-ink">{company.name}</p>
          <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-mist">{footer.intro}</p>
        </div>

        <FooterColumn title={footer.columns.navigation} delay={80}>
          <ul className="flex flex-col gap-1.5 text-[15px]">
            {[...navLinks, quoteLink].map((link) => (
              <li key={link.label}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn title={footer.columns.services} delay={160}>
          <ul className="grid gap-1.5 text-[15px]">
            {services.map((service) => (
              <li key={service.id}>
                <a href={serviceHref(service.id)} className={linkClass}>
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn title={footer.columns.contact} delay={240}>
          <ul className="flex flex-col gap-4 text-[15px] text-mist">
            <li className="flex gap-3">
              <MapPin size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
              <address className="not-italic">
                {contact.company}
                {contact.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </li>
            <li className="flex gap-3">
              <Phone size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
              <a href={`tel:${contact.phoneHref}`} className={linkClass}>
                {contact.phone}
              </a>
            </li>
          </ul>
        </FooterColumn>
      </Container>

      <div className="border-t border-night-line">
        <Container className="flex flex-col gap-3 pt-6 pb-24 text-[14px] sm:pb-6 sm:pr-24 xl:pr-8 text-mist sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
            <p>{footer.copyright}</p>
            <a href={footer.privacy.href} className="py-1 text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-brand-light hover:decoration-brand-light">
              {footer.privacy.label}
            </a>
          </div>
          <a href="#" className="group inline-flex items-center gap-2 py-1 text-ink transition-colors hover:text-brand-light">
            {footer.backToTop}
            <ArrowUp size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5" />
          </a>
        </Container>
      </div>
    </footer>
  );
}
