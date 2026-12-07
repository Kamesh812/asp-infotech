import { FileSearch, FileText, FolderTree, Search, Settings, ScanLine, Upload } from "lucide-react";
import { hero } from "@/lib/content";
import { LogoImage } from "@/components/ui/Logo";

/** A grey placeholder bar, standing in for text inside the mockup. */
function Bar({ className }: { className: string }) {
  return <span className={`block h-2 rounded-full bg-[#e6e9ee] ${className}`} />;
}

/** A placeholder bar with a light band passing over it, as if the row were loading. */
function ShimmerBar({ className, delay }: { className: string; delay: string }) {
  return (
    <span className={`relative block h-2 overflow-hidden rounded-full bg-[#e6e9ee] ${className}`}>
      <span
        style={{ animationDelay: delay }}
        className="absolute inset-y-0 left-0 w-1/2 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/80 to-transparent"
      />
    </span>
  );
}


const sidebarIcons = [FolderTree, Search, Upload, FileText];
const rows = ["w-[58%]", "w-[44%]", "w-[66%]", "w-[50%]"];

/**
 * The illustration on the right of the hero, rebuilt from the reference:
 * a yellow card behind a white "document archive" window with a green
 * sidebar, three floating benefit badges joined to a small card by a yellow
 * line, and a document with a cyan scanner light passing over it.
 *
 * Pure HTML and CSS, so it stays sharp at any size and needs no image files.
 * Decorative only (aria-hidden): the same benefits are in the hero text.
 * It contains no invented figures, only placeholder bars and labels.
 */
export function HeroMockup() {
  return (
    <div aria-hidden="true" className="relative h-[460px] w-full select-none">
      {/* Yellow card behind the window */}
      <div className="absolute top-0 left-[26%] h-[150px] w-[44%] rounded-t-2xl bg-sun" />

      {/* Archive window, running off the right edge like the reference */}
      <div className="absolute top-[34px] left-[34%] flex h-[400px] w-[78%] overflow-hidden rounded-l-xl bg-white shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)]">
        <div className="flex w-10 shrink-0 flex-col items-center gap-4 bg-leaf pt-14 text-white/90">
          {sidebarIcons.map((Icon, index) => (
            <Icon key={index} size={14} strokeWidth={2.2} />
          ))}
        </div>

        <div className="min-w-0 flex-1 p-5 text-ink">
          <div className="flex items-baseline gap-4 border-b border-line pb-3">
            <span className="text-[15px] font-bold text-brand-strong">Document Archive</span>
            <span className="text-[11px] text-ink-soft">Search</span>
          </div>

          {/* Filter panel */}
          <div className="mt-4 rounded-md border border-line p-3">
            <span className="flex items-center gap-1.5 text-[11px] font-bold">
              <FileSearch size={12} /> Filter
            </span>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <span className="rounded border border-line px-2 py-1.5 text-[10px] text-ink-soft">Date</span>
              <span className="rounded border border-line px-2 py-1.5 text-[10px] text-ink-soft">Index</span>
              <span className="col-span-2 rounded border border-line px-2 py-1.5 text-[10px] text-ink-soft">
                Document type
              </span>
            </div>
          </div>

          {/* Result rows */}
          <div className="mt-4 space-y-3">
            {rows.map((width, index) => (
              <div key={index} className="flex items-center gap-3 border-b border-line/70 pb-2.5">
                <FileText size={13} className="shrink-0 text-brand" />
                <ShimmerBar className={width} delay={`${index * 0.2}s`} />
                <Bar className="ml-auto w-[14%]" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating benefit badges */}
      <ul className="absolute top-[78px] left-0 flex w-[38%] flex-col gap-3">
        {hero.badges.map((badge, index) => (
          <li
            key={badge.label}
            className="flex animate-float items-center gap-2.5 rounded-md bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink shadow-[0_12px_24px_-10px_rgb(0_0_0/0.5)]"
            style={{ animationDelay: `${index * 0.6}s` }}
          >
            <badge.icon size={16} className="shrink-0 text-leaf" />
            {badge.label}
          </li>
        ))}
      </ul>

      {/* Yellow connector line from the badges down to the small card's tag */}
      <span className="absolute top-[238px] left-[17%] h-[172px] w-[36%] rounded-bl-[22px] border-b-2 border-l-2 border-sun" />

      {/* Small card with a document being scanned */}
      <div className="absolute top-[232px] left-[30%] w-[30%] animate-float-slow rounded-xl bg-white p-4 shadow-[0_24px_40px_-16px_rgb(0_0_0/0.55)]">
        <div className="flex items-center justify-between">
          <Settings size={26} className="text-brand" strokeWidth={2.4} />
          <ScanLine size={16} className="text-ink-soft" />
        </div>

        {/* The document, with a cyan scanner light sweeping down it */}
        <div className="relative mt-3 overflow-hidden rounded border border-line bg-surface px-3 py-3">
          <div className="space-y-2">
            <Bar className="w-[70%] bg-[#d8dde4]" />
            <Bar className="w-[90%]" />
            <Bar className="w-[82%]" />
            <Bar className="w-[60%]" />
            <Bar className="w-[76%]" />
          </div>
          <span className="absolute inset-x-0 top-[4%] h-[88%] animate-scan">
            <span className="block h-0.5 bg-brand shadow-[0_0_12px_3px_rgb(0_168_232/0.6)]" />
          </span>
        </div>

        <div className="mt-3 flex justify-end">
          <span className="rounded-sm border-2 border-sun px-1.5 py-1">
            <LogoImage alt="" sizes="48px" className="h-3.5 w-auto" />
          </span>
        </div>
      </div>
    </div>
  );
}
