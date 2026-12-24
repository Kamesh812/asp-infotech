import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import {
  civilWorksServices,
  dataEntryServices,
  documentScanningServices,
  itEquipmentServices,
  manpowerServices,
  quoteLink,
  serviceHref,
  services,
  serviceFaqs,
  servicePageContent,
  servicesPage,
  whatsapp,
  whatsappHref,
} from "@/lib/content";
import type { Service, ServiceCategory } from "@/types";
import { cn } from "@/lib/utils";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageBanner } from "@/components/sections/PageBanner";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { BalancedGrid } from "@/components/sections/BalancedGrid";
import { QuoteCta } from "@/components/sections/QuoteCta";
import { DocumentManagement } from "@/components/sections/DocumentManagement";
import { CustomerReviews } from "@/components/sections/CustomerReviews";
import { ScanningVisual } from "@/components/sections/ScanningVisual";
import { ScanProcess } from "@/components/sections/ScanProcess";
import { DigitizeBenefits } from "@/components/sections/DigitizeBenefits";
import { FaqSection } from "@/components/sections/FaqSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Item, MotionProvider, SpringHover } from "@/components/motion/Motion";

/** One page per category, all written at build time (static export). */
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.id }));
}

const findCategory = (slug: string) => services.find((service) => service.id === slug);

export async function generateMetadata({ params }: PageProps<"/our-services/[slug]">): Promise<Metadata> {
  const category = findCategory((await params).slug);
  if (!category) return {};
  const url = serviceHref(category.id);
  return {
    title: category.seoTitle ?? category.title,
    description: category.seoDescription ?? category.intro ?? category.description,
    alternates: { canonical: url },
    // The shared preview image is named again: a page's own openGraph replaces the inherited one.
    openGraph: {
      url,
      title: category.seoTitle ?? category.title,
      description: category.description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    // X (Twitter) card: its own title and description, matching Open Graph.
    twitter: {
      card: "summary_large_image",
      title: category.seoTitle ?? category.title,
      description: category.description,
    },
  };
}

export default async function ServiceCategoryPage({ params }: PageProps<"/our-services/[slug]">) {
  const category = findCategory((await params).slug);
  if (!category) notFound();
  // Each category page's sections (lib/content.ts: servicePageContent).
  // Document Scanning also has the DMS capabilities section and Google reviews.
  const isScanning = category.id === "document-scanning";
  const page = servicePageContent[category.id];
  const listId = page.exploreButton.href.slice(1);
  const others = services.filter((s) => s.id !== category.id);

  return (
    <SiteShell whatsappMessage={whatsapp.serviceMessages[category.id]}>
      {/* Motion renders animated elements hidden until they reveal: shown at once without JavaScript */}
      <noscript>
        <style>{"[data-motion]{opacity:1!important;transform:none!important;clip-path:none!important}"}</style>
      </noscript>
      <MotionProvider>
      <PageBanner
        motion
        crumbs={[
          { label: "Home", href: "/" },
          { label: servicesPage.heading, href: "/our-services/" },
          { label: category.breadcrumb ?? category.title },
        ]}
        title={category.bannerTitle ?? category.title}
        intro={category.intro ?? category.description}
        action={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <SpringHover className="flex">
              <ButtonLink href={quoteLink.href} icon={<ArrowRight size={18} />} className="w-full sm:w-auto">
                {quoteLink.label}
              </ButtonLink>
            </SpringHover>
            <SpringHover className="flex">
            <a
              href={page.exploreButton.href}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-[4px] border border-white/35 px-6 py-3.5 text-[15px] font-medium text-white transition-[background-color,border-color] duration-200 hover:border-white/70 hover:bg-white/10 sm:w-auto"
            >
              {page.exploreButton.label}
              <ArrowRight size={16} aria-hidden="true" className="rotate-90 transition-transform duration-200 group-hover:translate-y-1" />
            </a>
            </SpringHover>
          </div>
        }
        aside={<ScanningVisual image={category.image} visual={page.visual} />}
      />

      <section id={listId} aria-labelledby="services-list-title" className="bg-surface py-16 md:py-24">
        <Container>
          <div className="mb-12">
            <Item self>
              <SectionHeading id="services-list-title" heading={page.services.heading} />
            </Item>
            {page.services.text && (
              <Item self delay={0.12} as="p" className="mx-auto mt-5 max-w-2xl text-center text-[17px] leading-relaxed text-ink-soft">
                {page.services.text}
              </Item>
            )}
          </div>
          <CategoryBody category={category} />
        </Container>
      </section>

      <ScanProcess process={page.process} />
      <DigitizeBenefits benefits={page.benefits} />

      {/* Document Scanning page only: the DMS capabilities section and Google reviews */}
      {isScanning && (
        <>
          <DocumentManagement />
          <CustomerReviews />
        </>
      )}

      {/* Questions about this service (white after the Document Scanning reviews, light grey elsewhere) */}
      <FaqSection faqs={serviceFaqs[category.id] ?? []} tone={isScanning ? "white" : "surface"} />

      <QuoteCta
        motion
        heading={page.cta.heading}
        text={page.cta.text}
        button={page.cta.button}
        secondary={{
          label: page.cta.whatsappLabel,
          href: whatsappHref(whatsapp.serviceMessages[category.id]),
          icon: <MessageCircle size={18} />,
        }}
      />

      {/* Back link at the very end of the page, just above the footer */}
      <div className="relative -mt-6 bg-white pb-14 md:-mt-10 md:pb-16">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <Link
              href="/our-services/"
              className="inline-flex items-center gap-2 text-[15px] font-medium text-brand-strong hover:text-ink"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              {servicesPage.backLink}
            </Link>
            {/* Links to the other service categories */}
            <nav aria-label={servicesPage.otherServicesLabel}>
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
                <li className="font-medium text-ink-soft">{servicesPage.otherServicesLabel}:</li>
                {others.map((other) => (
                  <li key={other.id}>
                    <Link href={serviceHref(other.id)} className="text-brand-strong underline-offset-4 hover:text-ink hover:underline">
                      {other.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Container>
      </div>
      </MotionProvider>
    </SiteShell>
  );
}

/** What each category page shows below its banner. */
function CategoryBody({ category }: { category: ServiceCategory }) {
  switch (category.id) {
    // The ten scanning services, as photo cards (1, 2 or 3 per row). On
    // desktops the tenth card sits alone on the last row, so it is centred.
    case "document-scanning":
      return (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {documentScanningServices.map((service, index) => (
            <div
              key={service.id}
              className={cn(
                // grid: lets the card stretch, so cards in a row share one height.
                "grid",
                index === documentScanningServices.length - 1 &&
                  documentScanningServices.length % 3 === 1 &&
                  "lg:col-start-2",
              )}
            >
              <ServiceCard
                service={service}
                index={index}
                motion
                cta={{ label: servicesPage.cardEnquiry, href: quoteLink.href }}
              />
            </div>
          ))}
        </div>
      );

    // The two IT offerings, side by side, each with an enquiry button.
    case "it-equipment":
      return (
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:gap-7">
          {cardsWithEnquiry(itEquipmentServices, true).map((card, i) => (
            <div key={i} className="grid">
              {card}
            </div>
          ))}
        </div>
      );

    // Data Entry, Civil Works and Manpower Supply: photo cards with an enquiry button each.
    default:
      return <BalancedGrid items={cardsWithEnquiry(listFor(category.id))} />;
  }
}

function listFor(id: string): Service[] {
  if (id === "data-entry") return dataEntryServices;
  if (id === "civil-works") return civilWorksServices;
  if (id === "manpower-supply") return manpowerServices;
  return [];
}

function cardsWithEnquiry(list: Service[], listOpen = false) {
  return list.map((service, index) => (
    <ServiceCard
      key={service.id}
      service={service}
      index={index}
      listOpen={listOpen}
      motion
      cta={{ label: servicesPage.cardEnquiry, href: quoteLink.href }}
    />
  ));
}
