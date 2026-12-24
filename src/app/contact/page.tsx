import type { Metadata } from "next";
import { contactPage } from "@/lib/content";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageBanner } from "@/components/sections/PageBanner";
import { Contact } from "@/components/sections/Contact";
import { MotionProvider } from "@/components/motion/Motion";

export const metadata: Metadata = {
  title: contactPage.title,
  description: contactPage.metaDescription,
  alternates: { canonical: "/contact/" },
  // The shared preview image is named again: a page's own openGraph replaces the inherited one.
  openGraph: {
    url: "/contact/",
    title: contactPage.title,
    description: contactPage.metaDescription,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  // X (Twitter) card: its own title and description, matching Open Graph
  // (otherwise the homepage's card text is inherited from the root layout).
  twitter: {
    card: "summary_large_image",
    title: contactPage.title,
    description: contactPage.metaDescription,
  },
};

/**
 * Contact Us (/contact/): the banner, then the contact panel (phone,
 * WhatsApp, address with directions) beside the enquiry form. The header's
 * Contact button and the site's "Enquire Now" buttons (/contact/#enquiry)
 * lead here. Animated with the site's Motion setup; the <noscript> rule
 * shows every animated element when JavaScript is off.
 */
export default function ContactPage() {
  return (
    <SiteShell>
      <noscript>
        <style>{"[data-motion]{opacity:1!important;transform:none!important;clip-path:none!important}"}</style>
      </noscript>
      <MotionProvider>
        <PageBanner
          motion
          crumbs={[{ label: "Home", href: "/" }, { label: contactPage.title }]}
          eyebrow={contactPage.eyebrow}
          title={contactPage.heading}
          intro={contactPage.intro}
        />
        <Contact />
      </MotionProvider>
    </SiteShell>
  );
}
