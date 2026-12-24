import type { Metadata } from "next";
import { about, aboutPage } from "@/lib/content";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageBanner } from "@/components/sections/PageBanner";
import { About } from "@/components/sections/About";
import { CeoProfile } from "@/components/sections/CeoProfile";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { QuoteCta } from "@/components/sections/QuoteCta";
import { MotionProvider } from "@/components/motion/Motion";

export const metadata: Metadata = {
  title: aboutPage.title,
  description: aboutPage.metaDescription,
  alternates: { canonical: "/about-us/" },
  // The shared preview image is named again: a page's own openGraph replaces the inherited one.
  openGraph: {
    url: "/about-us/",
    title: aboutPage.title,
    description: aboutPage.metaDescription,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  // X (Twitter) card: its own title and description, matching Open Graph
  // (otherwise the homepage's card text is inherited from the root layout).
  twitter: {
    card: "summary_large_image",
    title: aboutPage.title,
    description: aboutPage.metaDescription,
  },
};

/** About Us: the company introduction, its profile, the CEO's leadership profile, why choose us and an enquiry band. */
export default function AboutUsPage() {
  return (
    <SiteShell>
      {/* Shows every Motion-animated element when JavaScript is off */}
      <noscript>
        <style>{"[data-motion]{opacity:1!important;transform:none!important;clip-path:none!important}"}</style>
      </noscript>
      <MotionProvider>
        <PageBanner
          motion
          crumbs={[{ label: "Home", href: "/" }, { label: aboutPage.title }]}
          title={about.heading}
        />
        <About page />
        <CeoProfile />
        <WhyChoose motion calm />
        <QuoteCta motion />
      </MotionProvider>
    </SiteShell>
  );
}
