import { dmsCapabilities } from "@/lib/content";
import { revealDelay } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DmsMockup } from "./DmsMockup";

/**
 * Document Management Capabilities: the supplied introduction and the seven
 * things the DMS supports, beside a dashboard illustration (the "modules"
 * section of the reference design). Shown on the Document Scanning &
 * Digitization page, below the ten service cards.
 */
export function DocumentManagement() {
  return (
    <section id="document-management" aria-labelledby="document-management-title" className="overflow-x-clip bg-white py-20 md:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <SectionHeading id="document-management-title" eyebrow={dmsCapabilities.eyebrow} heading={dmsCapabilities.heading} align="left" />
          <p data-reveal style={revealDelay(100)} className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink-soft">
            {dmsCapabilities.intro}
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {dmsCapabilities.items.map((item, index) => (
              <li key={item.title} data-reveal style={revealDelay(150 + index * 60)} className="sm:last:odd:col-span-2">
                <div className="group flex h-full items-center gap-3 rounded-lg border border-line px-4 py-3 transition-colors duration-300 hover:border-brand/60 hover:bg-brand-wash">
                  <span className="grid size-9 shrink-0 place-items-center rounded-md bg-brand-tint text-brand-strong transition-colors duration-300 group-hover:bg-brand-strong group-hover:text-white">
                    <item.icon size={18} aria-hidden="true" />
                  </span>
                  <span className="text-[15px] leading-snug font-medium text-ink">{item.title}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal style={revealDelay(150)}>
          <DmsMockup />
        </div>
      </Container>
    </section>
  );
}
