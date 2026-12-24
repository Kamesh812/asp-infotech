import type { Metadata } from "next";
import { privacyPolicy as pp } from "@/lib/privacy-policy";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageBanner } from "@/components/sections/PageBanner";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: pp.title,
  description: pp.metaDescription,
  alternates: { canonical: "/privacy-policy/" },
  // The shared preview image is named again: a page's own openGraph replaces the inherited one.
  openGraph: {
    url: "/privacy-policy/",
    title: pp.title,
    description: pp.metaDescription,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  // X (Twitter) card: its own title and description, matching Open Graph
  // (otherwise the homepage's card text is inherited from the root layout).
  twitter: {
    card: "summary_large_image",
    title: pp.title,
    description: pp.metaDescription,
  },
};

const linkClass =
  "font-medium text-brand-deep underline decoration-brand-deep/40 underline-offset-4 transition-colors hover:text-brand-strong hover:decoration-brand-strong break-words";

/**
 * Privacy Policy (/privacy-policy/): the client's approved text (see
 * src/lib/privacy-policy.ts) under the standard grey page banner, in a
 * readable single column. Linked from the footer.
 */
export default function PrivacyPolicyPage() {
  return (
    <SiteShell>
      <PageBanner crumbs={[{ label: "Home", href: "/" }, { label: pp.title }]} title={pp.title} />

      <section aria-label={pp.title} className="bg-white py-14 md:py-20">
        <Container>
          <article className="mx-auto max-w-3xl text-[16px] leading-relaxed text-ink-soft md:text-[17px]">
            <p className="font-bold text-ink">{pp.lastUpdated}</p>
            <div className="mt-5 space-y-4">
              {pp.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {pp.sections.map((section) => (
              <section key={section.heading} className="mt-10 border-t border-line pt-8 md:mt-12">
                <h2 className="text-[20px] leading-snug font-bold text-ink md:text-[22px]">{section.heading}</h2>
                <div className="mt-4 space-y-4">
                  {section.blocks.map((block, index) =>
                    block.type === "p" ? (
                      <p key={index}>{block.text}</p>
                    ) : (
                      <ul key={index} className="list-disc space-y-2 pl-6 marker:text-brand-strong">
                        {block.items.map((item) =>
                          typeof item === "string" ? (
                            <li key={item}>{item}</li>
                          ) : (
                            <li key={item.label}>
                              <strong className="font-bold text-ink">{item.label}</strong> {item.text}
                            </li>
                          ),
                        )}
                      </ul>
                    ),
                  )}
                </div>
              </section>
            ))}

            <section className="mt-10 border-t border-line pt-8 md:mt-12">
              <h2 className="text-[20px] leading-snug font-bold text-ink md:text-[22px]">{pp.contact.heading}</h2>
              <p className="mt-4">{pp.contact.text}</p>
              <div className="mt-5 rounded-xl bg-surface p-6 ring-1 ring-line">
                <p className="font-bold text-ink">{pp.contact.company}</p>
                <ul className="mt-3 space-y-2">
                  {pp.contact.lines.map((line) => (
                    <li key={line.label}>
                      {line.label}{" "}
                      <a href={line.href} className={linkClass}>
                        {line.value}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </article>
        </Container>
      </section>
    </SiteShell>
  );
}
