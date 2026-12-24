import type { ReactNode } from "react";
import { headerButton, navLinks, ui } from "@/lib/content";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Logo } from "@/components/ui/Logo";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

/**
 * The frame of every page: the same header and footer everywhere, the page's
 * own content in <main>, the floating WhatsApp button, and the scroll-reveal
 * watcher (mounted after the content so it starts once the page has been
 * hydrated). `whatsappMessage` pre-fills the chat for this page; without it
 * the general enquiry message is used.
 */
export function SiteShell({ children, whatsappMessage }: { children: ReactNode; whatsappMessage?: string }) {
  return (
    <>
      {/* The header shows "Contact" once, as its button, so the plain Contact link is left out there */}
      <Navbar
        links={navLinks.filter((link) => link.label !== headerButton.label)}
        quote={headerButton}
        labels={ui}
        logo={<Logo eager />}
      />
      <main id="main">{children}</main>
      <Footer />
      <WhatsAppButton message={whatsappMessage} />
      <RevealObserver />
    </>
  );
}
