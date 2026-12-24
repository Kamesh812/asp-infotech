import { Archive, FileSearch, FileText, Folder, FolderOpen, Lock, Search } from "lucide-react";

/** A grey placeholder bar, standing in for text inside the mockup. */
function Bar({ className }: { className: string }) {
  return <span className={`block h-2 rounded-full bg-[#e6e9ee] ${className}`} />;
}

const folders = [
  { open: true, width: "w-16" },
  { open: false, width: "w-12", child: true },
  { open: false, width: "w-14", child: true },
  { open: false, width: "w-10" },
  { open: false, width: "w-16" },
];

const files = [
  { name: "w-[46%]", status: "bg-leaf" },
  { name: "w-[38%]", status: "bg-brand" },
  { name: "w-[52%]", status: "bg-leaf" },
  { name: "w-[34%]", status: "bg-sun" },
  { name: "w-[44%]", status: "bg-leaf" },
];

/**
 * The document-management dashboard illustration beside the capabilities
 * list, the "modules" mockup from the reference rebuilt for a DMS:
 * a folder tree, a search bar with Date and Index filters, a file list,
 * a floating full-text-search card with a highlighted line, and a small
 * locked-archive card.
 *
 * Animated with CSS only: the search text "types" itself with a blinking
 * cursor, the status dots pulse one after another, and the OCR highlight
 * is drawn across the found line.
 *
 * Pure HTML and CSS, decorative only (aria-hidden): every capability it
 * hints at is listed in text next to it. No invented figures.
 */
export function DmsMockup() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[560px] select-none pt-6 pb-14 sm:pr-6 sm:pl-10">
      {/* Cyan block and dot grid behind the window */}
      <span className="absolute top-0 right-0 h-3/5 w-3/5 rounded-2xl bg-brand" />
      <span className="absolute bottom-4 left-0 h-32 w-40 bg-[radial-gradient(circle,rgb(16_20_24/0.16)_1.5px,transparent_1.6px)] bg-[length:18px_18px]" />

      {/* Window */}
      <div className="relative overflow-hidden rounded-xl bg-white shadow-[0_30px_60px_-24px_rgb(16_20_24/0.45)] ring-1 ring-line">
        <div className="flex h-8 items-center gap-1.5 bg-night-raised px-4">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-1.5 rounded-full bg-white" />
          ))}
        </div>

        <div className="flex min-h-[300px]">
          {/* Folder tree */}
          <div className="hidden w-[34%] shrink-0 border-r border-line bg-surface px-4 py-5 sm:block">
            <Bar className="w-16 bg-[#d5dbe3]" />
            <ul className="mt-5 space-y-3.5">
              {folders.map((folder, index) => (
                <li key={index} className={`flex items-center gap-2 ${folder.child ? "pl-5" : ""}`}>
                  {folder.open ? (
                    <FolderOpen size={14} className="shrink-0 text-brand-strong" />
                  ) : (
                    <Folder size={14} className="shrink-0 text-ink-soft/70" />
                  )}
                  <Bar className={folder.width} />
                </li>
              ))}
            </ul>
          </div>

          {/* Search and file list */}
          <div className="min-w-0 flex-1 p-5">
            <div className="flex items-center gap-2 rounded-md border border-line px-3 py-2">
              <Search size={14} className="text-brand-strong" />
              {/*
                Search text being "typed": a white cover, carrying the blinking
                cursor on its left edge, slides off the text and back. At rest
                (and with reduced motion) the cover sits clear of the text.
              */}
              <span className="relative flex h-3.5 w-[40%] items-center">
                <span className="block h-2 w-full rounded-full bg-[#d5dbe3]" />
                <span className="absolute inset-0 translate-x-full animate-typing bg-white">
                  <span className="absolute inset-y-0 left-0 w-px animate-blink bg-brand-strong" />
                </span>
              </span>
            </div>
            <div className="mt-3 flex gap-2">
              <span className="rounded-full bg-brand-tint px-3 py-1 text-[11px] font-medium text-brand-deep">Date</span>
              <span className="rounded-full bg-brand-tint px-3 py-1 text-[11px] font-medium text-brand-deep">Index</span>
            </div>

            <ul className="mt-5 space-y-3">
              {files.map((file, index) => (
                <li key={index} className="flex items-center gap-3 border-b border-line/70 pb-3 last:border-0">
                  <FileText size={15} className="shrink-0 text-brand" />
                  <Bar className={file.name} />
                  <span
                    className={`ml-auto size-2 shrink-0 animate-blip rounded-full ${file.status}`}
                    style={{ animationDelay: `${index * 0.45}s` }}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Floating card: full-text search, with a found line highlighted */}
      <div className="absolute bottom-0 left-0 w-[46%] animate-float rounded-xl bg-white p-4 shadow-[0_24px_40px_-16px_rgb(16_20_24/0.45)] ring-1 ring-line sm:-left-2">
        <div className="flex items-center gap-2 text-[11px] font-bold text-ink">
          <FileSearch size={15} className="text-brand-strong" />
          OCR
        </div>
        <div className="mt-3 space-y-2">
          <Bar className="w-[90%]" />
          <span className="block h-2.5 w-[70%] origin-left animate-highlight rounded-sm bg-sun/80" />
          <Bar className="w-[80%]" />
          <Bar className="w-[56%]" />
        </div>
      </div>

      {/* Floating card: locked long-term archive */}
      <div className="absolute top-0 right-2 flex animate-float-slow items-center gap-2 rounded-lg bg-white px-3 py-2.5 shadow-[0_16px_30px_-14px_rgb(16_20_24/0.5)] sm:-right-2">
        <Archive size={16} className="text-brand-strong" />
        <Lock size={13} className="text-leaf" />
      </div>
    </div>
  );
}
