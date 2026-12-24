import { ExternalLink, Quote, Star } from "lucide-react";
import { customerReviews } from "@/lib/content";
import { revealDelay } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Five filled stars. Each one fades and grows in when its revealed parent appears (no looping). */
function Stars({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flex items-center gap-1 text-sun ${className ?? ""}`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} data-star style={{ "--star-delay": `${200 + i * 70}ms` } as React.CSSProperties}>
          <Star className="size-full fill-current" strokeWidth={0} />
        </span>
      ))}
    </span>
  );
}

/**
 * "What Our Customers Say" on the Document Scanning & Digitization page:
 * the Google rating, a few review excerpts and a link to the listing.
 *
 * Everything shown comes from the company's Google Business profile (see
 * `customerReviews` in lib/content.ts). The rating and count were checked by
 * hand and say when; this is not a live widget. Excerpts carry no names,
 * photos or dates, only "Google review" as their source.
 *
 * Animation (shared scroll reveal, CSS only, off for reduced motion): the
 * heading slides up, the rating card fades in from slightly smaller, its
 * stars appear one by one, and the quote cards follow in a short stagger.
 */
export function CustomerReviews() {
  const r = customerReviews;
  return (
    <section aria-labelledby="customer-reviews-title" className="bg-surface py-20 md:py-28">
      <Container>
        <SectionHeading id="customer-reviews-title" heading={r.heading} />
        <p data-reveal="soft" style={revealDelay(80)} className="mx-auto mt-5 max-w-2xl text-center text-[17px] leading-relaxed text-ink-soft">
          {r.text}
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)] lg:items-stretch lg:gap-7">
          {/* Rating summary */}
          <div
            data-reveal="zoom"
            style={revealDelay(120)}
            className="relative isolate flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-night px-8 py-10 text-center text-ink ring-1 ring-night-line"
          >
            <div aria-hidden="true" className="absolute -top-1/2 -right-1/4 -z-10 aspect-square w-[28rem] rounded-full bg-brand-strong/30 blur-[100px]" />
            <p className="text-[13px] font-bold tracking-[0.16em] text-brand-light uppercase">Google rating</p>
            <p className="mt-3 text-[56px] leading-none font-bold tracking-[-0.02em]">
              {r.rating}
              <span className="text-[22px] font-medium text-mist"> / 5</span>
            </p>
            <Stars className="mt-4 [&>span]:size-6" />
            <p className="sr-only">{`Rated ${r.rating} out of 5 on Google.`}</p>
            <p className="mt-4 text-[15px] text-mist">
              Based on <span className="font-medium text-ink">{r.reviewCount} Google reviews</span>
            </p>
            <p className="mt-1 text-[13px] text-mist">{`As shown on Google, ${r.checked}`}</p>
          </div>

          {/* Review excerpts */}
          <ul className="grid gap-6 sm:grid-cols-2 lg:gap-7">
            {r.quotes.map((quote, index) => (
              <li key={quote} data-reveal="soft" style={revealDelay(200 + index * 90)} className="grid">
                <figure className="flex h-full flex-col rounded-xl border border-line bg-white p-6 shadow-[0_10px_30px_-22px_rgb(16_20_24/0.35)] transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_22px_40px_-22px_rgb(0_119_200/0.4)]">
                  <Quote aria-hidden="true" className="size-7 text-brand" strokeWidth={1.75} />
                  <blockquote className="mt-4 flex-1 text-[17px] leading-relaxed font-medium text-ink">
                    <p>&ldquo;{quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-[14px] text-ink-soft">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
                    {r.sourceLabel}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal="soft" style={revealDelay(150)} className="mt-10 text-center">
          <a
            href={r.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-[4px] border border-brand-strong px-5 py-3 text-[15px] font-medium text-brand-strong transition-[background-color,color,translate] duration-200 hover:-translate-y-0.5 hover:bg-brand-strong hover:text-white"
          >
            {r.link.label}
            <ExternalLink size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
