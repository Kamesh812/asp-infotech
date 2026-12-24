import { homeCta, homeFaqs } from "@/lib/content";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSpotlight } from "@/components/sections/HeroSpotlight";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Approach } from "@/components/sections/Approach";
import { QuoteCta } from "@/components/sections/QuoteCta";
import { FaqSection } from "@/components/sections/FaqSection";
import { HomeReviews } from "@/components/sections/HomeReviews";
import { MotionProvider } from "@/components/motion/Motion";

/**
 * The homepage, section by section. All text comes from src/lib/content.ts.
 * The service categories have their own pages under /our-services/, the
 * company has an About Us page at /about-us/, and the contact details and
 * enquiry form are on the Contact Us page at /contact/.
 *
 * Animation: Motion (motion/react). MotionProvider loads Motion's DOM
 * animation features once (LazyMotion) and turns movement off for visitors
 * who prefer reduced motion. The sections stay Server Components; small
 * Client Components in components/motion animate their markup.
 * The <noscript> rule shows every animated element when JavaScript is off
 * (Motion renders them in their hidden starting state).
 */
export default function HomePage() {
  return (
    <SiteShell>
      <noscript>
        <style>{"[data-motion]{opacity:1!important;transform:none!important;clip-path:none!important}"}</style>
      </noscript>
      <MotionProvider>
        <HeroSpotlight />
        <About />
        <Services />
        <WhyChoose motion />
        <Approach />
        <HomeReviews />
        <FaqSection faqs={homeFaqs} />
        <QuoteCta heading={homeCta.heading} text={homeCta.text} button={homeCta.button} href="/contact/" motion />
      </MotionProvider>
    </SiteShell>
  );
}
