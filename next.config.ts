import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Photos are loaded from Unsplash (see `photos` in src/lib/content.ts).
    // Only this host and its /photo-* paths are allowed through next/image.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-**" }],
    // Serve AVIF (smallest) to browsers that support it, WebP to the rest
    formats: ["image/avif", "image/webp"],
    // Allowed quality levels. 60 is used for the two darkened background
    // photos (hero, Why Choose Us), where the difference cannot be seen.
    qualities: [60, 75],
  },
  experimental: {
    // Put the site's CSS inside the HTML instead of a separate file the
    // browser must download before it can draw anything (faster first paint).
    inlineCss: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
