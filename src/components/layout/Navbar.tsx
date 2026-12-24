"use client";

// Client Component: it tracks scroll position and the mobile menu state.

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m, type Variants } from "motion/react";
import { EASE, SPRING } from "@/components/motion/Motion";
import type { NavLink } from "@/types";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type NavbarProps = {
  links: NavLink[];
  quote: NavLink;
  labels: { mainNavLabel: string; homeLinkLabel: string; openMenu: string; closeMenu: string };
  /** The logo, rendered on the server and passed in. */
  logo: ReactNode;
};

const MENU_ID = "mobile-menu";

/**
 * Fixed navbar.
 * - At the top of the page it is transparent with white text, sitting on the
 *   dark hero or page banner. After 24px of scrolling it becomes a dark,
 *   slightly see-through bar (the hero's night colour), so the header looks
 *   the same on every page and at every scroll position.
 * - The link for the current page is shown in the light ASP blue.
 * - Below 1024px the links move into a menu that opens and closes with
 *   Motion (AnimatePresence: height and fade, links sliding in one after
 *   another; the menu / close icons swap with a short turn). While it is
 *   open the page cannot scroll, Escape closes it, and it closes itself at
 *   desktop width.
 * - Desktop links: a Motion underline grows on hover and stays under the
 *   current page's link; the Enquire Now button springs on hover/press.
 * - Motion respects reduced motion (MotionConfig reducedMotion="user").
 *
 * Performance: everything it shows arrives as props from the page (a Server
 * Component). It deliberately does not import src/lib/content.ts, which
 * would add the whole site's text and icons to the JavaScript phones download.
 */
/** Underline under a desktop link: hidden, grown on hover, kept for the current page. */
const underline: Variants = {
  rest: { scaleX: 0, transition: { duration: 0.25, ease: EASE } },
  hover: { scaleX: 1, transition: { duration: 0.3, ease: EASE } },
  active: { scaleX: 1 },
};

/** Mobile menu list: links slide in one after another. */
const menuList: Variants = {
  closed: {},
  open: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } },
};
const menuItem: Variants = {
  closed: { opacity: 0, x: -16 },
  open: { opacity: 1, x: 0, transition: { duration: 0.35, ease: EASE } },
};

export function Navbar({ links, quote, labels, logo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setIsOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setIsOpen(false);

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [isOpen]);

  const solid = scrolled || isOpen;
  const close = () => setIsOpen(false);

  // Current page, for the active link. Section links (with a #) are never "current".
  const pathname = usePathname();
  const trim = (path: string) => path.replace(/\/+$/, "") || "/";
  const isCurrent = (href: string) => {
    if (href.includes("#")) return false;
    const here = trim(pathname ?? "/");
    const target = trim(href);
    return target === "/" ? here === "/" : here === target || here.startsWith(`${target}/`);
  };

  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-300",
        "text-ink",
        solid
          ? "bg-night/[0.97] shadow-[inset_0_-1px_0_rgb(16_20_24/0.08),0_10px_30px_-14px_rgb(16_20_24/0.35)] backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <Container as="nav" aria-label={labels.mainNavLabel} className="flex h-16 items-center justify-between lg:h-20">
        <Link href="/" aria-label={labels.homeLinkLabel} onClick={close}>
          {logo}
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <m.a
                  href={link.href}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                  initial={false}
                  animate={isCurrent(link.href) ? "active" : "rest"}
                  whileHover="hover"
                  whileFocus="hover"
                  className={cn(
                    "relative py-2 text-[14px] font-medium transition-colors hover:text-brand-light",
                    isCurrent(link.href) && "text-brand-light",
                  )}
                >
                  {link.label}
                  <m.span
                    aria-hidden="true"
                    variants={underline}
                    style={{ originX: 0 }}
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-brand"
                  />
                </m.a>
              </li>
            ))}
          </ul>
          <m.a
            href={quote.href}
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING}
            className="rounded-[4px] bg-brand-strong px-5 py-2.5 text-[14px] font-medium text-white transition-[background-color,box-shadow] duration-200 hover:bg-brand-deep hover:shadow-glow"
          >
            {quote.label}
          </m.a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls={MENU_ID}
          aria-label={isOpen ? labels.closeMenu : labels.openMenu}
          className={cn(
            "grid size-11 place-items-center rounded-full transition-colors lg:hidden",
            "bg-ink/10 hover:bg-ink/20",
          )}
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.span
              key={isOpen ? "close" : "open"}
              initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.18, ease: EASE }}
              className="grid place-items-center"
            >
              {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </m.span>
          </AnimatePresence>
        </button>
      </Container>

      {/*
        Mobile menu: mounted only while open. AnimatePresence plays the
        closing animation (height to 0 and fade) before removing it.
      */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <m.div
            id={MENU_ID}
            key="menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1, transition: { duration: 0.35, ease: EASE } }}
            exit={{ height: 0, opacity: 0, transition: { duration: 0.25, ease: EASE } }}
            className="overflow-hidden bg-night-raised lg:hidden"
          >
            <Container className="border-t border-night-line pt-4 pb-6">
              <m.ul variants={menuList} initial="closed" animate="open" className="flex flex-col">
                {links.map((link) => (
                  <m.li key={link.href} variants={menuItem}>
                    <a
                      href={link.href}
                      onClick={close}
                      aria-current={isCurrent(link.href) ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between border-b border-night-line py-3.5 text-[17px] font-medium transition-colors hover:text-brand-light",
                        isCurrent(link.href) ? "text-brand-light" : "text-ink",
                      )}
                    >
                      {link.label}
                      <ArrowRight size={16} aria-hidden="true" className="text-mist" />
                    </a>
                  </m.li>
                ))}
              </m.ul>
              <m.a
                href={quote.href}
                onClick={close}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.35, ease: EASE } }}
                whileTap={{ scale: 0.98 }}
                className="mt-5 flex w-full items-center justify-center rounded-[4px] bg-brand-strong py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-brand-deep"
              >
                {quote.label}
              </m.a>
            </Container>
          </m.div>
        )}
      </AnimatePresence>
      {/* Reading progress: fills as the page scrolls (pure CSS, see .scroll-progress) */}
      <span aria-hidden="true" className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 bg-brand" />
    </header>
    </MotionConfig>
    </LazyMotion>
  );
}
