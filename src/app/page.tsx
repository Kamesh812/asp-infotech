import { Navbar } from "@/components/layout/Navbar";
import { Logo } from "@/components/ui/Logo";
import { navLinks, quoteLink, ui } from "@/lib/content";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Process } from "@/components/sections/Process";
import { Industries } from "@/components/sections/Industries";
import { DocumentManagement } from "@/components/sections/DocumentManagement";
import { Contact } from "@/components/sections/Contact";
import { RevealObserver } from "@/components/ui/RevealObserver";

/**
 * The one-page website, section by section. All text comes from
 * src/lib/content.ts. Contact is the last section, just above the footer.
 */
export default function HomePage() {
  return (
    <>
      <Navbar links={navLinks} quote={quoteLink} labels={ui} logo={<Logo eager />} />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <WhyChoose />
        <Process />
        <Industries />
        <DocumentManagement />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
