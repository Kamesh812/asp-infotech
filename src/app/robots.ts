import type { MetadataRoute } from "next";
import { company } from "@/lib/content";

/** Generated once at build time (required for the static export). */
export const dynamic = "force-static";

/** Served as /robots.txt: lets search engines crawl the site and points them to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${company.url}/sitemap.xml`,
  };
}
