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

/** A link in the navbar or footer. `href` is a section anchor such as "#services". */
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

/** A service named by the company without a description. */
export type AdditionalService = {
  id: string;
  title: string;
  icon: LucideIcon;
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
