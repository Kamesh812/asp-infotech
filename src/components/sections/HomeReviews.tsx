import { ExternalLink, Star } from "lucide-react";
import { customerReviews, homeReviews } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DarkGlow } from "@/components/ui/DarkGlow";
import { Item, Stagger } from "@/components/motion/Motion";
import { ReviewMarquee } from "./ReviewMarquee";

/**
 * Homepage "What Our Customers Say": a grey band with the heading, Google
 * rating and listing link on the left and moving review cards on the right
 * (stacked on phones and tablets).
 *
 * Content: only the verified Google excerpts, rating and count already used
 * on the Document Scanning page (`customerReviews`), with no names or
 * invented details. The rating and count were checked by hand and say when.
 */
export function HomeReviews() {
  const r = customerReviews;
  return (
    <section aria-labelledby="home-reviews-title" className="relative isolate overflow-hidden bg-night py-20 text-ink md:py-28">
      <DarkGlow position="top-right" />
      <Container className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:gap-14 xl:grid-cols-[minmax(0,0.32fr)_minmax(0,0.68fr)]">
        <Stagger stagger={0.12} className="text-center lg:text-left">
          <Item>
            <SectionHeading id="home-reviews-title" heading={r.heading} align="left" tone="light" className="mx-auto lg:mx-0" />
          </Item>
          <Item as="p" className="mx-auto mt-5 max-w-md text-[17px] leading-relaxed text-mist lg:mx-0">
            {r.text}
          </Item>
          <Item className="mt-8 inline-flex flex-col items-center gap-2 rounded-2xl bg-white/50 px-6 py-5 ring-1 ring-ink/10 lg:items-start">
            <div className="flex items-center gap-3">
              <span className="text-[40px] leading-none font-bold">{r.rating}</span>
              <span aria-hidden="true" className="flex items-center gap-1 text-sun">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="size-5 fill-current" strokeWidth={0} />
                ))}
              </span>
            </div>
            <p className="text-[15px] text-mist">
              Based on <span className="font-medium text-ink">{r.reviewCount} Google reviews</span>
            </p>
            <p className="text-[13px] text-mist">{`As shown on Google, ${r.checked}`}</p>
          </Item>
          <Item className="mt-6">
            <a
              href={r.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-[4px] border border-brand-light px-5 py-3 text-[15px] font-medium text-brand-light transition-[background-color,color,translate] duration-200 hover:-translate-y-0.5 hover:bg-brand-light hover:text-white"
            >
              {r.link.label}
              <ExternalLink size={16} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Item>
        </Stagger>

        <Item self variant="fade" className="relative min-w-0">
          <ReviewMarquee
            quotes={r.quotes}
            source={r.sourceLabel}
            ratedLabel={homeReviews.ratedLabel}
          />
        </Item>
      </Container>
    </section>
  );
}
