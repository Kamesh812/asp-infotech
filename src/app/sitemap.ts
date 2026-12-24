import type { MetadataRoute } from "next";
import { company, serviceHref, services } from "@/lib/content";

/** Generated once at build time (required for the static export). */
export const dynamic = "force-static";

/**
 * Served as /sitemap.xml: the homepage, About Us, the Our Services overview, Contact Us, Privacy Policy and one
 * page per service category. No lastModified date: it would only record when
 * the site was last built.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = company.url.replace(/\/$/, "");
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/about-us/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/our-services/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/privacy-policy/`, changeFrequency: "yearly", priority: 0.3 },
    ...services.map((service) => ({
      url: `${base}${serviceHref(service.id)}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
