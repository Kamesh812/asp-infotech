import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` writes the whole website as plain
  // HTML/CSS/JS files into the `out` folder, ready to upload to cPanel
  // (public_html). The hosting has no Node.js, and this site needs no server:
  // the enquiry form sends straight from the browser to Web3Forms.
  output: "export",
  // Each page is written as a folder with an index.html (our-services/index.html,
  // our-services/data-entry/index.html, ...), which the Apache server serves for
  // /our-services/ without any extra rewrite rules in .htaccess.
  trailingSlash: true,
  images: {
    // No server to resize images in a static export, so a custom loader
    // gives next/image each size: Unsplash resizes its own photos.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Allowed quality levels. 60 is used for the two darkened background
    // photos (hero, Why Choose Us), where the difference cannot be seen.
    qualities: [60, 75],
  },
  experimental: {
    // Off: the stylesheet is a separate file, cached by browsers for a year
    // (see the .htaccess rule for /_next/static/). When on, Next.js puts the
    // 71 KB stylesheet into index.html three times (one <style> block plus two
    // copies in the React data), making the page 522 KB instead of ~310 KB.
    // Set ASP_INLINE_CSS=1 to build with it on, for comparison.
    inlineCss: process.env.ASP_INLINE_CSS === "1",
  },
  // Cache Components and Partial Prefetching are switched off: the Next.js
  // docs state they are not yet supported with `output: "export"`.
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
