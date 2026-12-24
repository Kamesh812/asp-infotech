import type { Metadata } from "next";
import { servicesPage } from "@/lib/content";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/sections/PageBanner";
import { CategoryGrid } from "@/components/sections/CategoryGrid";
import { QuoteCta } from "@/components/sections/QuoteCta";

export const metadata: Metadata = {
  title: servicesPage.heading,
  description: servicesPage.metaDescription,
  alternates: { canonical: "/our-services/" },
  // The shared preview image (app/opengraph-image.tsx) is named again here,
  // because a page that sets its own openGraph replaces the inherited one.
  openGraph: {
    url: "/our-services/",
    title: servicesPage.heading,
    description: servicesPage.metaDescription,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  // X (Twitter) card: its own title and description, matching Open Graph.
  twitter: {
    card: "summary_large_image",
    title: servicesPage.heading,
    description: servicesPage.metaDescription,
  },
};

/** Our Services overview: the five categories, each linking to its own page. */
export default function OurServicesPage() {
  return (
    <SiteShell>
      <PageBanner
        crumbs={[{ label: "Home", href: "/" }, { label: servicesPage.heading }]}
        title={servicesPage.heading}
        intro={servicesPage.intro}
      />
      <section aria-labelledby="service-categories-heading" className="bg-surface py-16 md:py-24">
        <Container>
          {/* Heading for screen readers and search engines only (no visual
              change): keeps the outline H1 (banner) > H2 > H3 (category cards). */}
          <h2 id="service-categories-heading" className="sr-only">
            {servicesPage.gridHeading}
          </h2>
          <CategoryGrid />
        </Container>
      </section>
      <QuoteCta />
    </SiteShell>
  );
}
