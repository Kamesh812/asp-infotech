import type { MetadataRoute } from "next";
import { company } from "@/lib/content";

/**
 * Served as /sitemap.xml. The site is a single page, so it has one entry.
 * No lastModified date: Cache Components does not allow new Date() while
 * pages are prerendered, and a wrong fixed date is worse than none.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: company.url, changeFrequency: "monthly", priority: 1 }];
}
