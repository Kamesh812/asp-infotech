/**
 * Image loader for the static export.
 *
 * The site is exported as plain files for cPanel hosting, where there is no
 * Next.js server to resize images. This loader tells next/image where each
 * size of an image can be found instead:
 *
 * - Unsplash photos: Unsplash's own image service resizes them, using the
 *   `w` (width) and `q` (quality) parameters in the URL, and serves AVIF or
 *   WebP thanks to `auto=format`. Phones still download small images.
 * - Local files (the logo): served as they are. A `w` parameter is added
 *   only so each size has its own URL, as next/image expects.
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    return url.toString();
  }
  return `${src}?w=${width}`;
}
