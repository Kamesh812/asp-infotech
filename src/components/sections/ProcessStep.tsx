import type { ProcessStep as Step } from "@/types";
import { HEXAGON_CLIP } from "@/lib/utils";

type ProcessStepProps = {
  step: Step;
  /** The last step has no connecting line below it. */
  isLast: boolean;
};

/**
 * One stage of the scanning process on the vertical timeline.
 *
 * Left column: the step number in a hexagon, and a line running down to the
 * next step. Right column: a card with the icon, title and supplied text.
 *
 * Animation, all CSS: the row fades up when it scrolls into view
 * (`data-reveal`), and once it has, its line draws itself downwards
 * (`data-draw="y"`, see globals.css), so the timeline grows as you read.
 */
export function ProcessStep({ step, isLast }: ProcessStepProps) {
  return (
    <li data-reveal className="grid grid-cols-[3rem_1fr] gap-4 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
      <div aria-hidden="true" className="flex flex-col items-center">
        <span
          data-pop
          style={{ clipPath: HEXAGON_CLIP }}
          className="grid size-12 shrink-0 place-items-center bg-brand-strong text-[15px] font-bold text-white sm:size-14 sm:text-base"
        >
          {step.number}
        </span>
        {!isLast && (
          <span className="mt-2 mb-[-0.5rem] w-0.5 flex-1 bg-linear-to-b from-brand to-brand/25" data-draw="y" />
        )}
      </div>

      <div className={isLast ? "" : "pb-8"}>
        <article className="group rounded-xl bg-white p-5 ring-1 ring-line transition-[box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-20px_rgb(16_20_24/0.35)] hover:ring-brand/50 sm:p-6">
          <h3 className="flex items-start gap-3 text-[18px] leading-snug font-bold text-ink">
            <step.icon
              size={22}
              aria-hidden="true"
              strokeWidth={1.9}
              className="mt-0.5 shrink-0 text-brand-strong transition-transform duration-300 group-hover:scale-110"
            />
            {step.title}
          </h3>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">{step.description}</p>
        </article>
      </div>
    </li>
  );
}
