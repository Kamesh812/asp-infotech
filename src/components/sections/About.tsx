import { about, company } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Honeycomb } from "@/components/ui/Honeycomb";
import { LogoImage } from "@/components/ui/Logo";
import { revealDelay } from "@/lib/utils";

/** Small decorative dots and rings around the frame, like the reference's circuit pattern. */
function Decorations() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
      {/* Faint dot grid on each side */}
      <div className="absolute top-1/2 left-0 h-72 w-56 -translate-y-1/4 bg-[radial-gradient(circle,rgb(16_20_24/0.12)_1.5px,transparent_1.6px)] bg-[length:28px_28px]" />
      <div className="absolute top-1/2 right-0 h-72 w-56 -translate-y-1/4 bg-[radial-gradient(circle,rgb(16_20_24/0.12)_1.5px,transparent_1.6px)] bg-[length:28px_28px]" />
      {/* Ringed dots */}
      <span className="absolute top-[62%] left-[6%] size-4 rounded-full border-2 border-ink/15" />
      <span className="absolute top-[78%] left-[9%] size-3 rounded-full bg-ink/10" />
      <span className="absolute top-[64%] right-[7%] size-4 rounded-full border-2 border-ink/15" />
      <span className="absolute top-[80%] right-[5%] size-3 rounded-full bg-ink/10" />
    </div>
  );
}

/**
 * About Us, laid out like the reference: a centred heading and introduction,
 * then a browser-window frame holding the honeycomb of ASP's service areas.
 * A yellow circle with a dashed orbit sits behind the frame's top-right corner.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate -mt-px overflow-x-clip bg-white pt-16 pb-20 md:pt-20 md:pb-28">
      <Decorations />
      <Container>
        <SectionHeading id="about-title" eyebrow={about.eyebrow} heading={about.heading} />

        <div className="mx-auto mt-6 max-w-3xl space-y-4 text-center text-[17px] leading-relaxed text-ink-soft">
          {about.paragraphs.map((paragraph, index) => (
            <p key={index} data-reveal style={revealDelay(100 + index * 100)}>
              {paragraph}
            </p>
          ))}
        </div>

        {/* Browser-window frame */}
        <div data-reveal className="relative mx-auto mt-14 max-w-[860px] md:mt-16">
          {/* Yellow circle with a dashed orbit, behind the top-right corner */}
          <div aria-hidden="true" className="absolute -top-14 -right-12 -z-10 hidden md:block">
            <span className="absolute -inset-10 rounded-full border border-dashed border-sun/70" />
            <span className="block size-28 rounded-full bg-sun/45" />
            <span className="absolute -top-8 right-6 size-3 rounded-full bg-sun" />
          </div>

          <div className="overflow-hidden rounded-xl bg-white shadow-[0_30px_70px_-30px_rgb(16_20_24/0.35)] ring-1 ring-line">
            <div className="flex h-9 items-center gap-1.5 bg-[#2b2e33] px-5">
              {[0, 1, 2].map((dot) => (
                <span key={dot} aria-hidden="true" className="size-1.5 rounded-full bg-white" />
              ))}
              <span className="sr-only">{company.name} service areas</span>
            </div>
            <div className="px-6 py-10 md:px-16 md:py-14">
              <Honeycomb center={<LogoImage sizes="200px" className="h-auto w-full" />} cells={about.honeycomb} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
