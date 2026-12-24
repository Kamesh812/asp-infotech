import type { CSSProperties } from "react";
import { Quote, Star } from "lucide-react";

type Props = {
  quotes: string[];
  source: string;
  ratedLabel: string;
};

/** The same quotes in a different order for each column or row, so neighbours differ. */
const rotate = (list: string[], by: number) => list.map((_, i) => list[(i + by) % list.length]);

/**
 * `hidden`: hidden from screen readers (repeat copies).
 * `dup`: the second copy of a track, removed altogether when motion is reduced.
 */
function Card({ quote, source, ratedLabel, hidden, dup }: { quote: string; source: string; ratedLabel: string; hidden?: boolean; dup?: boolean }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className={`review-card group relative shrink-0 rounded-[1.25rem] bg-white p-6 shadow-[0_18px_40px_-28px_rgb(16_20_24/0.5)] ring-1 ring-ink/5 transition-shadow duration-300 hover:shadow-[0_24px_48px_-26px_rgb(0_119_200/0.45)] sm:p-7 ${dup ? "review-dup" : ""}`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="flex items-center gap-1 text-sun">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} aria-hidden="true" className="size-4 fill-current" strokeWidth={0} />
          ))}
          <span className="sr-only">{ratedLabel}</span>
        </span>
        <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-brand-tint text-brand-strong transition-colors duration-300 group-hover:bg-brand-strong group-hover:text-white">
          <Quote size={16} className="fill-current" strokeWidth={0} />
        </span>
      </div>
      <blockquote className="mt-4 text-[17px] leading-relaxed font-medium text-ink">&ldquo;{quote}&rdquo;</blockquote>
      <figcaption className="mt-5 flex items-center gap-2.5 text-[12px] font-bold tracking-[0.14em] text-ink-soft uppercase">
        <span aria-hidden="true" className="h-0.5 w-6 bg-brand" />
        {source}
      </figcaption>
    </figure>
  );
}

/** One moving column or row: the cards twice (the copy hidden from screen readers). */
function Track({
  quotes,
  direction,
  seconds,
  card,
  repeat = false,
}: {
  quotes: string[];
  direction: "up" | "down" | "left" | "right";
  seconds: number;
  card: Omit<Parameters<typeof Card>[0], "quote" | "hidden" | "dup">;
  /** Repeat column or row: every card hidden from screen readers, so each quote is read once. */
  repeat?: boolean;
}) {
  const vertical = direction === "up" || direction === "down";
  return (
    <div
      className={`review-track flex ${vertical ? "flex-col gap-6" : "w-max gap-4"}`}
      style={{ "--review-anim": `review-${direction}`, "--review-dur": `${seconds}s` } as CSSProperties}
    >
      {quotes.map((quote, i) => (
        <div key={`a${i}`} className={vertical ? "" : "w-[280px]"}>
          <Card quote={quote} {...card} hidden={repeat} />
        </div>
      ))}
      {quotes.map((quote, i) => (
        <div key={`b${i}`} className={`review-dup ${vertical ? "" : "w-[280px]"}`}>
          <Card quote={quote} {...card} hidden dup />
        </div>
      ))}
    </div>
  );
}

/**
 * Moving review cards, after the "What people are saying" band of the
 * reference design (dev.weboin.com): on tablets and desktops, columns of
 * cards drift up and down in alternate directions at different speeds,
 * fading out at the top and bottom; on phones, two rows slide left and right.
 *
 * Pure CSS animation (globals.css, "review marquee"): continuous, no jumps,
 * transform only (no layout shift). Hovering or touching the cards pauses
 * them. With reduced motion nothing moves: the columns show each card once
 * and the phone rows can be swiped.
 */
export function ReviewMarquee({ quotes, source, ratedLabel }: Props) {
  const card = { source, ratedLabel };

  return (
    <div className="review-marquee relative">
      {/* Phones: two rows */}
      <div className="review-rows -mx-5 flex flex-col gap-4 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] sm:-mx-8 md:hidden">
        <Track quotes={quotes} direction="left" seconds={34} card={card} />
        <Track quotes={rotate(quotes, 2)} direction="right" seconds={30} card={card} repeat />
      </div>

      {/* Tablets and desktops: two or three columns */}
      <div className="review-cols hidden h-[620px] max-h-[80vh] grid-cols-2 gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] md:grid xl:grid-cols-3">
        <div className="overflow-hidden">
          <Track quotes={quotes} direction="up" seconds={30} card={card} />
        </div>
        <div className="overflow-hidden">
          <Track quotes={rotate(quotes, 2)} direction="down" seconds={24} card={card} repeat />
        </div>
        <div className="hidden overflow-hidden xl:block">
          <Track quotes={rotate(quotes, 1)} direction="up" seconds={27} card={card} repeat />
        </div>
      </div>

    </div>
  );
}
