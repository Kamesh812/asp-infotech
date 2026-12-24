import type { ServicePageContent } from "@/lib/content";
import { HoverPart, Item } from "@/components/motion/Motion";
import { ProgressLines } from "@/components/motion/Timeline";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * A service page's process ("How Document Digitization Works" and the
 * equivalents on the other service pages): five steps, across the page on desktops
 * and as a vertical timeline on phones and tablets. The connecting line draws
 * itself when the steps scroll into view, then each step slides up in turn
 * (shared scroll reveal; everything is visible without JavaScript and under
 * reduced motion).
 */
export function ScanProcess({ process: p }: { process: ServicePageContent["process"] }) {
  return (
    <section aria-labelledby="scan-process-title" className="bg-white py-20 md:py-28">
      <Container>
        <Item self>
          <SectionHeading id="scan-process-title" heading={p.heading} />
        </Item>

        <ProgressLines
          className="relative mx-auto mt-14 max-w-2xl lg:max-w-none"
          horizontal="absolute top-7 right-[10%] left-[10%] hidden h-1 -translate-y-1/2 rounded-full lg:block"
          vertical="absolute top-4 bottom-4 left-[26px] w-1 rounded-full lg:hidden"
        >
          <ol className="relative grid gap-9 lg:grid-cols-5 lg:gap-6">
            {p.steps.map((step, index) => (
              <Item
                as="li"
                key={step.title}
                self
                variant="card"
                hover={-6}
                delay={(index % 5) * 0.12}
                className="group relative flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
              >
                <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-white shadow-[0_10px_24px_-12px_rgb(0_119_200/0.6)] ring-1 ring-line">
                  <HoverPart preset="popIcon" className="grid size-11 place-items-center rounded-full bg-brand-strong text-white">
                    <step.icon size={20} aria-hidden="true" />
                  </HoverPart>
                </span>
                <div className="pt-1 lg:mt-5 lg:pt-0">
                  <HoverPart preset="pop" className="block">
                    <span className="text-[12px] font-bold tracking-[0.16em] text-brand-strong uppercase">
                      {`Step ${String(index + 1).padStart(2, "0")}`}
                    </span>
                  </HoverPart>
                  <h3 className="mt-1.5 text-[18px] leading-snug font-bold text-ink">{step.title}</h3>
                  {step.description && <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{step.description}</p>}
                </div>
              </Item>
            ))}
          </ol>
        </ProgressLines>
      </Container>
    </section>
  );
}
