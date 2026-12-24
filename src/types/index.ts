import type { LucideIcon } from "lucide-react";

/** A photo from Unsplash, with alt text and the photographer's credit. */
export type Photo = {
  /** images.unsplash.com URL (allowed in next.config.ts). */
  src: string;
  alt: string;
  credit: {
    name: string;
    /** The photo's page on Unsplash. */
    url: string;
  };
};

/** A link in the header or footer: a page ("/our-services/") or a homepage section ("/#about"). */
export type NavLink = {
  label: string;
  href: string;
};

/** A service with a supplied description. */
export type Service = {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
  /** Optional bullet list, e.g. what the DMS supports or what data entry covers. */
  list?: {
    label: string;
    items: string[];
  };
  /** Optional closing sentence shown after the list. */
  closing?: string;
  /** Photo shown on the service card. */
  image: Photo;
};

/** One of the five main service categories, each with its own page. */
export type ServiceCategory = {
  /** Also the page address: /our-services/<id>/ */
  id: string;
  title: string;
  icon: LucideIcon;
  /** Short summary on the category card. */
  description: string;
  /** Shorter name for the breadcrumb, when the title is long. */
  breadcrumb?: string;
  /** Heading in the banner of the category's own page (defaults to the title). */
  bannerTitle?: string;
  /** Introduction under the heading on the category's own page (defaults to the summary). */
  intro?: string;
  /** Page title for search engines (before " | company name"); defaults to the title. */
  seoTitle?: string;
  /** Meta description for search engines (about 150 characters); defaults to the introduction. */
  seoDescription?: string;
  /** Photo on the category card and the category page. */
  image: Photo;
};

/** A titled item with an icon. The description is optional: only supplied text is shown. */
export type Feature = {
  title: string;
  icon: LucideIcon;
  description?: string;
};

export type ProcessStep = {
  /** Two-digit step number, e.g. "01". */
  number: string;
  title: string;
  icon: LucideIcon;
  description: string;
};

export type ContactDetails = {
  company: string;
  /** Address lines, shown one per line. */
  address: string[];
  phone: string;
  /** Phone number for tel: links, digits and + only. */
  phoneHref: string;
};
