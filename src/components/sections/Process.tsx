import Image from "next/image";
import { processSection, processSteps } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessStep } from "./ProcessStep";

/** The four corner brackets of a scanner viewfinder, drawn over the photo. */
function ViewfinderCorners() {
  const corner = "absolute size-8 border-white/90";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-5">
      <span className={`${corner} top-0 left-0 rounded-tl-md border-t-2 border-l-2`} />
      <span className={`${corner} top-0 right-0 rounded-tr-md border-t-2 border-r-2`} />
      <span className={`${corner} bottom-0 left-0 rounded-bl-md border-b-2 border-l-2`} />
      <span className={`${corner} right-0 bottom-0 rounded-br-md border-r-2 border-b-2`} />
    </div>
  );
}

/**
 * Our document scanning process: all 11 stages, in the supplied order.
 *
 * Desktop: the heading and a photo stay pinned on the left (`sticky`) while
 * the timeline scrolls past on the right. The photo is framed like a
 * scanner's viewfinder, with a cyan scan line sweeping over it (CSS
 * `animate-scan`). On smaller screens everything simply stacks.
 */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-white py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="process-title"
            eyebrow={processSection.eyebrow}
            heading={processSection.heading}
            align="left"
          />

          <div data-reveal className="relative mt-10 mr-4 ml-0 sm:mr-6">
            {/* Yellow block behind the photo, as in the reference */}
            <span aria-hidden="true" className="absolute -right-4 -bottom-4 h-2/3 w-2/3 rounded-xl bg-sun sm:-right-6 sm:-bottom-6" />

            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-night lg:aspect-[4/5]">
              <Image
                src={processSection.image.src}
                alt={processSection.image.alt}
                fill
                sizes="(min-width: 1200px) 440px, (min-width: 1024px) 36vw, 100vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-night/45 to-transparent" />
              <ViewfinderCorners />
              <span aria-hidden="true" className="absolute inset-x-5 top-[4%] h-[88%] animate-scan">
                <span className="block h-0.5 bg-brand shadow-[0_0_18px_4px_rgb(0_168_232/0.65)]" />
              </span>
            </div>
          </div>
        </div>

        <ol className="lg:pt-2">
          {processSteps.map((step, index) => (
            <ProcessStep key={step.number} step={step} isLast={index === processSteps.length - 1} />
          ))}
        </ol>
      </Container>
    </section>
  );
}
