"use client";

// Client Component: it tracks scroll position and the mobile menu state.

import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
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
 *   dark hero like the reference design. After 24px of scrolling it becomes
 *   a solid white bar with dark text and a soft shadow.
 * - Below 1024px the links move into a menu that slides down (a CSS grid-rows
 *   transition, no animation library). While it is open the page cannot
 *   scroll, Escape closes it, and it closes itself at desktop width.
 *
 * Performance: everything it shows arrives as props from the page (a Server
 * Component). It deliberately does not import src/lib/content.ts, which
 * would add the whole site's text and icons to the JavaScript phones download.
 */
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

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-300",
        solid ? "bg-white text-ink shadow-[0_6px_24px_-12px_rgb(16_20_24/0.25)]" : "bg-transparent text-white",
      )}
    >
      <Container as="nav" aria-label={labels.mainNavLabel} className="flex h-16 items-center justify-between lg:h-20">
        <a href="#home" aria-label={labels.homeLinkLabel} onClick={close}>
          {logo}
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative py-2 text-[14px] font-medium after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={quote.href}
            className="rounded-[4px] bg-brand-strong px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-brand-deep"
          >
            {quote.label}
          </a>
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
            solid ? "bg-surface hover:bg-line" : "bg-white/10 hover:bg-white/20",
          )}
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </Container>

      {/*
        Mobile menu: always rendered so it can animate both ways. The grid row
        animates from 0fr to 1fr (closed to open height). `inert` removes the
        closed menu from keyboard focus and screen readers.
      */}
      <div
        id={MENU_ID}
        inert={!isOpen}
        className={cn(
          "grid bg-white transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <Container className="border-t border-line pt-4 pb-6">
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={close}
                    className="flex items-center justify-between border-b border-line py-3.5 text-[17px] font-medium text-ink transition-colors hover:text-brand-strong"
                  >
                    {link.label}
                    <ArrowRight size={16} aria-hidden="true" className="text-ink-soft" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={quote.href}
              onClick={close}
              className="mt-5 flex w-full items-center justify-center rounded-[4px] bg-brand-strong py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-brand-deep"
            >
              {quote.label}
            </a>
          </Container>
        </div>
      </div>
      {/* Reading progress: fills as the page scrolls (pure CSS, see .scroll-progress) */}
      <span aria-hidden="true" className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 bg-brand" />
    </header>
  );
}
