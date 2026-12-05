/**
 * All website copy for ASP Information Technologies, in one place.
 *
 * SOURCE OF TRUTH: the content document supplied by the client contact
 * (December 2026). Company facts, service descriptions, the 11 process
 * stages, industries and contact details are taken from that document,
 * word for word or with only spelling and punctuation tidied.
 *
 * Rules for editing this file:
 * - Do not add company statistics, testimonials, certifications, customer
 *   names or an email address unless the client confirms them.
 * - Section headings and button labels are interface text and can be
 *   changed freely; company information cannot.
 * - Components read everything from here, so text changes need no JSX edits.
 */

import {
  Barcode,
  Briefcase,
  Building,
  ClipboardCheck,
  CloudUpload,
  Database,
  DraftingCompass,
  FileOutput,
  FileSearch,
  FileStack,
  FileText,
  FolderCog,
  FolderTree,
  Headset,
  HeartPulse,
  Keyboard,
  Landmark,
  ListChecks,
  Map,
  ReceiptText,
  Scale,
  ScanBarcode,
  ScanLine,
  ScanText,
  Search,
  ShieldCheck,
  Tags,
  Timer,
  TrendingUp,
  Truck,
  Users,
  Wallet,
  Archive,
  Workflow,
  CalendarSearch,
} from "lucide-react";
import type { AdditionalService, ContactDetails, Feature, NavLink, Photo, ProcessStep, Service } from "@/types";

/* ------------------------------------------------------------------ */
/* Photos                                                              */
/* ------------------------------------------------------------------ */

/**
 * Free photos from Unsplash (https://unsplash.com/license), chosen to match
 * each piece of content. They load from images.unsplash.com and are resized
 * and converted by next/image. Credits are listed in the README.
 */
const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=75`;

export const photos = {
  hero: {
    src: unsplash("photo-1594398985750-3b54ec074a0a"),
    alt: "Hands typing on a laptop keyboard in a dark room",
    credit: { name: "Karthik Swarnkar", url: "https://unsplash.com/photos/grayscale-photo-of-person-using-laptop-computer-z5efRi-S138" },
  },
  scanning: {
    src: unsplash("photo-1666101041092-468eb2818c87"),
    alt: "An office worker scanning documents on a large office scanner",
    credit: { name: "Centre for Ageing Better", url: "https://unsplash.com/photos/a-person-holding-a-tablet-q4-N9h6vx8w" },
  },
  businessDocuments: {
    src: unsplash("photo-1583521214690-73421a1829a9"),
    alt: "Tall stacks of paper documents and file folders in an office",
    credit: { name: "Wesley Tingey", url: "https://unsplash.com/photos/stacks-of-paper-documents-and-file-folders-snNHKZ-mGfE" },
  },
  largeFormat: {
    src: unsplash("photo-1542621334-a254cf47733d"),
    alt: "A pencil and ruler on a detailed engineering drawing",
    credit: { name: "Sven Mieke", url: "https://unsplash.com/photos/brown-pencil-on-white-printing-paper-fteR0e2BzKo" },
  },
  medical: {
    src: unsplash("photo-1652787542567-f86c0b4c0269"),
    alt: "A stethoscope resting on handwritten medical notes beside a laptop",
    credit: { name: "Abdulai Sayni", url: "https://unsplash.com/photos/a-notebook-with-a-stethoscope-on-top-of-it-next-to-a-laptop-u2EjDa_hYJI" },
  },
  humanResources: {
    src: unsplash("photo-1569235186275-626cb53b83ce"),
    alt: "An open filing cabinet drawer full of paper record cards",
    credit: { name: "Maksym Kaharlytskyi", url: "https://unsplash.com/photos/file-cabinet-Q9y3LRuuxmg" },
  },
  legal: {
    src: unsplash("photo-1763729805496-b5dbf7f00c79"),
    alt: "A man signing a printed document with a pen",
    credit: { name: "Jakub Żerdzicki", url: "https://unsplash.com/photos/man-signing-a-document-with-a-pen-QI6NLgN5XnM" },
  },
  documentManagement: {
    src: unsplash("photo-1544396821-4dd40b938ad3"),
    alt: "Rows of labelled ring binders organized on office shelves",
    credit: { name: "Viktor Talashuk", url: "https://unsplash.com/photos/colorful-ring-binders-on-office-shelves-05HLFQu8bFw" },
  },
  dataEntry: {
    src: unsplash("photo-1783115259399-3a5a3e0e4592"),
    alt: "Hands typing on a laptop that shows a data spreadsheet",
    credit: { name: "Gorilla ROI Data Connector", url: "https://unsplash.com/photos/hands-typing-on-a-laptop-displaying-a-data-spreadsheet-9fZuqBYlV1w" },
  },
  whyChoose: {
    src: unsplash("photo-1454165804606-c3d57bc86b40"),
    alt: "Two people reviewing paperwork beside a laptop",
    credit: { name: "Scott Graham", url: "https://unsplash.com/photos/person-holding-pencil-near-laptop-computer-5fNmWej4tAA" },
  },
} satisfies Record<string, Photo>;

/* ------------------------------------------------------------------ */
/* 1. Company and navigation                                           */
/* ------------------------------------------------------------------ */

export const company = {
  name: "ASP Information Technologies",
  shortName: "ASP",
  tagline: "Innovative Scanning Endless Possibilities",
  /** Main introduction, also used as the SEO description. */
  description:
    "ASP Information Technologies is a professional document scanning company that delivers modern solutions to businesses with inefficient paper-based processes. The company helps organizations keep records secure, improve data accessibility and reduce document storage costs through document scanning and document management services.",
  /** Production URL, set in Vercel as NEXT_PUBLIC_SITE_URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Process", href: "#process" },
  { label: "Industries", href: "#industries" },
  { label: "Contact Us", href: "#contact" },
];

/** The highlighted navbar button: jumps to the enquiry form. */
export const quoteLink: NavLink = { label: "Request a Quote", href: "#enquiry" };

/* ------------------------------------------------------------------ */
/* 2. Hero                                                             */
/* ------------------------------------------------------------------ */

export const hero = {
  heading: "Transform Your Paper Documents Into Digital Possibilities.",
  description:
    "ASP Information Technologies provides document scanning, indexing and document management solutions to help businesses move towards a digital environment. Keep your records secure, improve data accessibility and reduce document storage costs.",
  primaryCta: { label: "Explore Our Services", href: "#services" },
  secondaryCta: { label: "Contact Us", href: "#contact" },
  /** Dark background photo behind the hero, like the reference design. */
  image: photos.hero,
  /** Floating badges on the hero mockup: the three benefits named in the description. */
  badges: [
    { label: "Secure records", icon: ShieldCheck },
    { label: "Better data accessibility", icon: Search },
    { label: "Lower storage costs", icon: Wallet },
  ],
};

/* ------------------------------------------------------------------ */
/* 3. About Us                                                         */
/* ------------------------------------------------------------------ */

export const about = {
  eyebrow: "About Us",
  heading: company.tagline,
  paragraphs: [
    company.description,
    "ASP is a provider of document scanning services, indexing services and document management services. The company supports organizations moving towards a digital environment and paperless office by helping them digitize, organize and manage their documents.",
  ],
  /** The honeycomb diagram: ASP in the centre, its main service areas around it. */
  honeycomb: [
    { label: "Document Scanning", icon: ScanLine },
    { label: "Indexing", icon: Tags },
    { label: "Document Management", icon: FolderCog },
    { label: "Data Entry", icon: Keyboard },
    { label: "OCR", icon: ScanText },
    { label: "Large Format", icon: Map },
  ],
};

/* ------------------------------------------------------------------ */
/* 4. Services: "What we're offering"                                  */
/* ------------------------------------------------------------------ */

export const servicesSection = {
  eyebrow: "What We're Offering",
  heading: "Our Services",
  /** Heading of the tile listing the additional services (names only). */
  moreHeading: "Also available",
};

/** Services with the descriptions supplied by the company. */
export const services: Service[] = [
  {
    id: "business-documents",
    title: "Business Document Scanning",
    icon: FileText,
    image: photos.businessDocuments,
    description:
      "Reduce your reliance on paper, access your files more efficiently, and reduce costs associated with record management.",
  },
  {
    id: "large-format",
    title: "Large Format Document Scanning",
    icon: Map,
    image: photos.largeFormat,
    description:
      "Create accurate digital reproductions of oversized maps, schematics and blueprints, and easily share them with your entire team.",
  },
  {
    id: "medical-records",
    title: "Medical Records Scanning",
    icon: HeartPulse,
    image: photos.medical,
    description:
      "Maintain regulatory compliance and provide faster access to patient records through digitization.",
  },
  {
    id: "human-resources",
    title: "Human Resources Scanning",
    icon: Users,
    image: photos.humanResources,
    description:
      "Reduce stockpiles of confidential employee information while meeting your legal data retention requirements.",
  },
  {
    id: "legal-documents",
    title: "Legal Document Scanning",
    icon: Scale,
    image: photos.legal,
    description:
      "Enjoy enhanced security, an improved workflow and easier access to confidential client information and records.",
  },
  {
    id: "dms",
    title: "Document Management System (DMS)",
    icon: FolderCog,
    image: photos.documentManagement,
    description:
      "A Document Management System enables organizations to store, manage and retrieve organizational content.",
    list: {
      label: "It supports:",
      items: [
        "Content capture",
        "Business process management",
        "Long-term archival",
        "Document and folder searches",
        "Search by date and index",
        "Full-text searches on images and electronic documents",
        "Record retention, storage and retrieval policies",
      ],
    },
  },
  {
    id: "data-entry",
    title: "Data Entry Services",
    icon: Keyboard,
    image: photos.dataEntry,
    description:
      "Data entry services involve transcribing data from images and physical forms into digital format.",
    list: {
      label: "ASP offers:",
      items: [
        "Online and offline data entry",
        "Data processing",
        "Data conversion",
        "Data mining",
        "Data capture",
        "Catalog processing",
        "OCR and scanning services",
      ],
    },
    closing:
      "These services help businesses improve productivity by outsourcing data entry, data digitization and offshore data entry work.",
  },
];

/** Further services listed by the company (names only; no descriptions were supplied). */
export const additionalServices: AdditionalService[] = [
  { id: "onsite-scanning", title: "Onsite Scanning Services", icon: Building },
  { id: "financial-records", title: "Financial Records Scanning", icon: Landmark },
  { id: "invoice-scanning", title: "Invoice Scanning", icon: ReceiptText },
  { id: "indexing", title: "Indexing Services", icon: Tags },
];

/** Every service name, used for the footer and the form's "Service Required" list. */
export const allServiceNames: string[] = [
  ...services.map((service) => service.title),
  ...additionalServices.map((service) => service.title),
];

/* ------------------------------------------------------------------ */
/* 5. Why choose ASP                                                   */
/* ------------------------------------------------------------------ */

/** The six points listed by the company, used as headings only (no claims added). */
export const whyChoose = {
  eyebrow: "Why Choose Us",
  heading: "Why choose ASP?",
  /** Background photo behind the cards, darkened like the reference design. */
  image: photos.whyChoose,
  reasons: [
    { title: "Better Customer Support", icon: Headset },
    { title: "Better Data Security", icon: ShieldCheck },
    { title: "Business Improvement", icon: TrendingUp },
    { title: "24/7 Online Support", icon: Timer },
    { title: "Cost Effectiveness", icon: Wallet },
    { title: "Timely Execution", icon: ClipboardCheck },
  ] satisfies Feature[],
};

/* ------------------------------------------------------------------ */
/* 6. Document scanning process: all 11 stages, in this exact order     */
/* ------------------------------------------------------------------ */

export const processSection = {
  eyebrow: "Our Process",
  heading: "Our document scanning process",
  /** Photo beside the process introduction: documents being scanned. */
  image: photos.scanning,
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Collection of Documents",
    icon: Truck,
    description:
      "Documents are collected for scanning using the company's transport and staff. Collection is generally done using existing archive boxes or boxes provided for the project. Each box is labelled with a unique job and box number. Labels are kept anonymous for security purposes.",
  },
  {
    number: "02",
    title: "Data Preparation and Barcode Generation",
    icon: ScanBarcode,
    description:
      "Clients may provide a list of files from their document management system. ASP can use this data to generate a barcode for each file. Each barcode is attached to its corresponding file, making it traceable. Each file becomes a unique record in the database. This data is later used for the 100% File Present Verification Process.",
  },
  {
    number: "03",
    title: "Document Preparation",
    icon: FileStack,
    description:
      "Before scanning, staples, paper clips and bindings are removed. Pages are straightened, aligned, rotated and grouped into batches ready for scanning. Barcode insertion may also take place during this stage.",
  },
  {
    number: "04",
    title: "Scanning of Documents",
    icon: ScanLine,
    description:
      "Documents are scanned using document scanners, including Kodak and Fujitsu equipment. Operators monitor the scanning process to check image quality and handle paper jams or multiple feeds.",
  },
  {
    number: "05",
    title: "Barcode Separation",
    icon: Barcode,
    description:
      "The scanning software searches for barcodes. When it identifies a valid barcode, it separates the scanned file and names it using the barcode number, which is generally the unique record ID in the database.",
  },
  {
    number: "06",
    title: "Indexing of Scanned Documents",
    icon: Tags,
    description:
      "The barcode is linked back to the database to identify the corresponding file. Where client data has not been provided in advance, indexing can be performed using information from the scanned document.",
  },
  {
    number: "07",
    title: "Quality Control",
    icon: ClipboardCheck,
    description:
      "Operators monitor the images during scanning. Random statistical quality checks are also carried out on document batches. If a batch fails quality checks, it can be rescanned.",
  },
  {
    number: "08",
    title: "100% File Present Verification Process",
    icon: ListChecks,
    description:
      "Queries are run on the scanned files and compared with the original index information. Any discrepancies are investigated and reported.",
  },
  {
    number: "09",
    title: "OCR: Optical Character Recognition Process",
    icon: ScanText,
    description:
      "OCR processes scanned documents to create searchable PDF files or separate text files. This allows text to be searched or extracted and used in a document management system.",
  },
  {
    number: "10",
    title: "Output to Specified Specification",
    icon: FileOutput,
    description:
      "Each project may have different output requirements. Documents can be returned in a Windows folder structure, with a separate index file such as CSV or Excel. Supported file formats include TIFF, PDF and PDF/A. File naming and index formats are prepared according to client specifications.",
  },
  {
    number: "11",
    title: "Data Uploading",
    icon: CloudUpload,
    description:
      "Scanned images can be delivered on a hard drive or uploaded to a cloud-hosted system or the client's own database or electronic document management system. The document management system also allows documents to be scanned directly into the system from a client's site or office. Digital files may be returned through a password-protected disk, hard drive or securely hosted online.",
  },
];

/* ------------------------------------------------------------------ */
/* 7. Industries and document types                                    */
/* ------------------------------------------------------------------ */

/** Service categories based on the service descriptions, not client partnerships. */
export const industriesSection = {
  eyebrow: "Industries We Serve",
  heading: "Industries and document types",
};

export const industries: Feature[] = [
  { title: "Healthcare", icon: HeartPulse, description: "Medical records and patient documents." },
  { title: "Legal", icon: Scale, description: "Confidential legal documents and client records." },
  { title: "Human Resources", icon: Users, description: "Employee information and records." },
  { title: "Finance", icon: Landmark, description: "Financial records and invoices." },
  {
    title: "Business and Corporate",
    icon: Briefcase,
    description: "General business documents and organizational records.",
  },
  {
    title: "Engineering and Technical",
    icon: DraftingCompass,
    description: "Large-format maps, schematics and blueprints.",
  },
];

/* ------------------------------------------------------------------ */
/* 8. Document management capabilities: what the DMS supports          */
/* ------------------------------------------------------------------ */

export const dmsCapabilities = {
  eyebrow: "Document Management",
  heading: "Document management capabilities",
  intro: "A Document Management System enables organizations to store, manage and retrieve organizational content.",
  items: [
    { title: "Content capture", icon: ScanLine },
    { title: "Business process management", icon: Workflow },
    { title: "Long-term archival", icon: Archive },
    { title: "Document and folder searches", icon: FolderTree },
    { title: "Search by date and index", icon: CalendarSearch },
    { title: "Full-text searches on images and electronic documents", icon: FileSearch },
    { title: "Record retention, storage and retrieval policies", icon: Database },
  ] satisfies Feature[],
};

/* ------------------------------------------------------------------ */
/* 9. Contact                                                          */
/* ------------------------------------------------------------------ */

/** Contact details as supplied. No email address: the client must confirm one first. */
export const contact: ContactDetails = {
  company: "ASP Information Technologies",
  address: ["5/510, 1st Main Road, Annamalai Nagar,", "Hosur, Krishnagiri - 635 126"],
  phone: "+91-9513332366",
  phoneHref: "+919513332366",
};

export const contactSection = {
  eyebrow: "Contact Us",
  heading: "Get in touch",
  formHeading: "Send an enquiry",
  /** Labels for the contact panel (interface text, not company claims). */
  callLabel: "Call Now",
  phoneLabel: "Phone",
  addressLabel: "Address",
  directionsLabel: "Get directions",
  /** Read out by screen readers after the directions link. */
  newTabNote: "(opens Google Maps in a new tab)",
  /** Opens the supplied address in Google Maps. */
  directionsHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${contact.company}, ${contact.address.join(" ")}`,
  )}`,
};

/** Contact form text, as supplied. */
export const enquiryForm = {
  fields: {
    name: "Full Name",
    email: "Email Address",
    phone: "Phone Number",
    service: "Service Required",
    message: "Message",
  },
  submitLabel: "Submit Enquiry",
  sendingLabel: "Sending…",
  servicePlaceholder: "Select a service",
  optionalLabel: "(optional)",
  /** Shown only after the enquiry has actually been delivered. */
  successMessage: "Thank you for contacting ASP Information Technologies. Your enquiry has been received.",
  /**
   * Shown after a valid submit while no delivery service is connected
   * (NEXT_PUBLIC_FORM_ENDPOINT is not set), so the form never claims an
   * enquiry was received when it was not.
   */
  notConnectedMessage: `Online enquiries are not connected yet, so this message has not been sent. Please call us on ${contact.phone}.`,
  /** Shown when a connected delivery service fails. */
  errorMessage: `Sorry, your enquiry could not be sent. Please try again or call us on ${contact.phone}.`,
  /** Validation messages for each field. */
  errors: {
    name: "Please enter your full name.",
    emailMissing: "Please enter your email address.",
    emailInvalid: "Please enter a valid email address, for example name@company.com.",
    phoneInvalid: "Please enter a valid phone number (digits, spaces, + and - only).",
    service: "Please select the service you need.",
    message: "Please enter a message of at least 10 characters.",
  },
  /** Delivery address for the form, e.g. a Formspree URL. Set it in .env.local. */
  endpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
};

/* ------------------------------------------------------------------ */
/* 10. Footer                                                          */
/* ------------------------------------------------------------------ */

export const footer = {
  intro:
    "ASP is a provider of document scanning services, indexing services and document management services.",
  // A fixed year: Cache Components (next.config.ts) does not allow new Date()
  // while pages are prerendered. Update it each January.
  copyright: "© 2026 ASP Information Technologies. All rights reserved.",
  columns: { navigation: "Navigation", services: "Services", contact: "Contact" },
  backToTop: "Back to top",
};

/* ------------------------------------------------------------------ */
/* 11. Interface labels (not company information)                       */
/* ------------------------------------------------------------------ */

/** Small labels used by the layout, mostly read out by screen readers. */
export const ui = {
  skipLink: "Skip to content",
  mainNavLabel: "Main",
  homeLinkLabel: `${company.name}, back to top`,
  openMenu: "Open menu",
  closeMenu: "Close menu",
  /** The two lines of the temporary text logo. */
  logo: { mark: company.shortName, subtitle: "Information Technologies" },
};
