import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { DarkGlow } from "@/components/ui/DarkGlow";
import { Item, Stagger } from "@/components/motion/Motion";
import { WordReveal } from "@/components/motion/WordReveal";

type Crumb = { label: string; href?: string };

/**
 * The dark banner at the top of each service page: breadcrumb, eyebrow,
 * page title and an optional introduction. Dark like the homepage hero, so
 * the shared header looks the same (white text until the page scrolls).
 *
 * Entrance: breadcrumb, eyebrow, introduction and button fade up one after
 * another on load (CSS only). The title slides without fading, because it is
 * the largest text on screen and must not delay Largest Contentful Paint.
 */
export function PageBanner({
  crumbs,
  eyebrow,
  title,
  intro,
  action,
  aside,
  motion = false,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  intro?: string;
  /** Optional button under the introduction, e.g. Enquire Now. */
  action?: ReactNode;
  /**
   * Optional illustration beside the text. With it, the banner becomes two
   * columns on desktops (text left, illustration right) and stacks on phones.
   */
  aside?: ReactNode;
  /**
   * Motion entrance (service pages, inside a MotionProvider): breadcrumb,
   * then the title word by word, the introduction and the buttons in turn.
   * Without it (About Us, Our Services) the CSS entrance is used.
   */
  motion?: boolean;
}) {
  const motionText = (
    <Stagger trigger="mount" stagger={0.22} delay={0.15}>
      {eyebrow && (
        <Item>
          <p className="mt-8 inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.16em] text-brand-light uppercase">
            <span aria-hidden="true" className="h-0.5 w-8 bg-brand" />
            {eyebrow}
          </p>
        </Item>
      )}
      <h1
        id="page-title"
        className={`${eyebrow ? "mt-4" : "mt-8"} max-w-3xl text-[clamp(2rem,4vw,3rem)] leading-[1.15] font-bold tracking-[-0.015em] text-balance`}
      >
        <WordReveal lines={[title]} />
      </h1>
      {intro && (
        <Item as="p" className="mt-5 max-w-2xl text-[17px] leading-relaxed text-mist">
          {intro}
        </Item>
      )}
      {action && <Item className="mt-8">{action}</Item>}
    </Stagger>
  );

  const cssText = (
    <>
      {eyebrow && (
        <p
          className="mt-8 inline-flex animate-rise items-center gap-3 text-[13px] font-bold tracking-[0.16em] text-brand-light uppercase"
          style={{ animationDelay: "80ms" }}
        >
          <span aria-hidden="true" className="h-0.5 w-8 bg-brand" />
          {eyebrow}
        </p>
      )}
      <h1
        id="page-title"
        className={`${eyebrow ? "mt-4" : "mt-8"} max-w-3xl animate-rise-soft text-[clamp(2rem,4vw,3rem)] leading-[1.15] font-bold tracking-[-0.015em] text-balance`}
      >
        {title}
      </h1>
      {intro && (
        <p className="mt-5 max-w-2xl animate-rise text-[17px] leading-relaxed text-mist" style={{ animationDelay: "180ms" }}>
          {intro}
        </p>
      )}
      {action && (
        <div className="mt-8 animate-rise" style={{ animationDelay: "260ms" }}>
          {action}
        </div>
      )}
    </>
  );

  const text = motion ? motionText : cssText;

  return (
    <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-night text-ink">
      <DarkGlow position="top-right" grid />
      <Container className="pt-32 pb-16 lg:pt-40 lg:pb-20">
        <BreadcrumbWrap motion={motion}>
        <nav aria-label="Breadcrumb" className={motion ? undefined : "animate-rise"}>
          <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-mist">
            {crumbs.map((crumb, i) => (
              <li key={crumb.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={14} aria-hidden="true" />}
                {crumb.href ? (
                  <a href={crumb.href} className="transition-colors hover:text-brand-light">
                    {crumb.label}
                  </a>
                ) : (
                  <span aria-current="page" className="text-ink">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        </BreadcrumbWrap>
        {aside ? (
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
            <div>{text}</div>
            {motion ? (
              <div>{aside}</div>
            ) : (
              <div className="animate-rise" style={{ animationDelay: "220ms" }}>
                {aside}
              </div>
            )}
          </div>
        ) : (
          text
        )}
      </Container>
    </section>
  );
}

/** Breadcrumb entrance: Motion (fades up on load) or nothing extra (CSS class on the nav). */
function BreadcrumbWrap({ motion, children }: { motion: boolean; children: ReactNode }) {
  return motion ? (
    <Item onMount variant="up">
      {children}
    </Item>
  ) : (
    <>{children}</>
  );
}
