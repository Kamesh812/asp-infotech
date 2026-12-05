import type { ReactNode } from "react";
import { ArrowUp, MapPin, Phone } from "lucide-react";
import { allServiceNames, company, contact, footer, navLinks, quoteLink } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

// py-[3px] makes each link 24px tall, the minimum comfortable touch target;
// the lists use a smaller gap to keep the same visual spacing.
const linkClass = "inline-block py-[3px] text-white/70 transition-colors hover:text-brand";

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-[13px] font-bold tracking-[0.12em] text-white uppercase">{title}</h2>
      <div className="mt-5">{children}</div>
    </div>
  );
}

/**
 * Footer: company name and short introduction, main navigation, every
 * service (linking to the Services section), contact details and copyright.
 * No email address is shown until the client confirms one.
 */
export function Footer() {
  return (
    <footer className="bg-night text-white">
      <Container className="grid gap-12 pt-16 pb-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.4fr_1.2fr] lg:gap-10 lg:pt-20">
        <div>
          <Logo />
          <p className="mt-5 text-[15px] font-medium text-white">{company.name}</p>
          <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-white/70">{footer.intro}</p>
        </div>

        <FooterColumn title={footer.columns.navigation}>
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

        <FooterColumn title={footer.columns.services}>
          <ul className="grid gap-1.5 text-[15px]">
            {allServiceNames.map((name) => (
              <li key={name}>
                <a href="#services" className={linkClass}>
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn title={footer.columns.contact}>
          <ul className="flex flex-col gap-4 text-[15px] text-white/70">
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

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-[14px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <a href="#home" className="inline-flex items-center gap-2 py-1 text-white transition-colors hover:text-brand">
            {footer.backToTop}
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </Container>
      </div>
    </footer>
  );
}
