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

import type { LucideIcon } from "lucide-react";
import {
  Globe,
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
  HardHat,
  HeartPulse,
  Keyboard,
  Landmark,
  ListChecks,
  Laptop,
  Map,
  MonitorCog,
  Printer,
  ReceiptText,
  Scale,
  ScanBarcode,
  ScanLine,
  ScanText,
  Search,
  ShieldCheck,
  Tags,
  Truck,
  Users,
  Wallet,
  Archive,
  BrickWall,
  Building2,
  ClipboardList,
  Droplets,
  Factory,
  FileImage,
  Hammer,
  LayoutGrid,
  Monitor,
  Package,
  PackageOpen,
  PaintRoller,
  PanelsTopLeft,
  PenLine,
  SearchCheck,
  Settings,
  Sheet,
  ShowerHead,
  SprayCan,
  Wrench,
  Zap,
  Handshake,
  Layers,
  MessageSquare,
  ClipboardPen,
  Compass,
  FileSignature,
  ArrowRightLeft,
  Workflow,
  CalendarSearch,
} from "lucide-react";
import type { ContactDetails, Feature, NavLink, Photo, ProcessStep, Service, ServiceCategory } from "@/types";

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
  /** Homepage hero background (December 2026): a business meeting around a table. */
  hero: {
    src: unsplash("photo-1517048676732-d65bc937f952"),
    alt: "People in a business meeting around a table with documents and notebooks",
    credit: { name: "Dylan Gillis", url: "https://images.unsplash.com/photo-1517048676732-d65bc937f952" },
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
  onsiteScanning: {
    src: unsplash("photo-1775163035702-06e47ba88857"),
    alt: "A person feeding documents into a multifunction scanner in an office",
    credit: { name: "Olena Kholina", url: "https://unsplash.com/photos/woman-placing-tablet-into-scanner-document-feeder-CHisgnotgwk" },
  },
  financialRecords: {
    src: unsplash("photo-1762427355235-dd22e5cb010c"),
    alt: "A desk with a calculator, ring binders, a notebook and glasses",
    credit: { name: "Cht Gsml", url: "https://unsplash.com/photos/desk-with-calculator-binders-notebook-and-glasses--6LEDthF1AI" },
  },
  invoices: {
    src: unsplash("photo-1649209979970-f01d950cc5ed"),
    alt: "A calculator and pen on paperwork on a wooden desk",
    credit: { name: "FIN", url: "https://unsplash.com/photos/a-calculator-sitting-on-top-of-a-wooden-table-0rHxkbcvQAE" },
  },
  indexing: {
    src: unsplash("photo-1733878860275-d1692966ccf4"),
    alt: "A stack of colour-coded file folders",
    credit: { name: "Dollar Gill", url: "https://unsplash.com/photos/a-stack-of-different-colored-folders-on-a-white-background--2D4tjno5fY" },
  },
  itEquipment: {
    src: unsplash("photo-1648949300454-143ad1f9d6c2"),
    alt: "A desktop computer, monitor, keyboard and multifunction printer on an office desk",
    credit: { name: "Qi Li", url: "https://unsplash.com/photos/a-desk-with-a-computer-and-printer-on-it-5Tebpx2JEr4" },
  },
  civilWorks: {
    src: unsplash("photo-1768926968986-a88590ce5025"),
    alt: "Two workers in hard hats and safety vests tying steel reinforcement on a construction site",
    credit: { name: "Wasif Ali", url: "https://unsplash.com/photos/construction-workers-in-hard-hats-and-safety-vests-on-site-fBtNXtM4o3k" },
  },
  manpower: {
    src: unsplash("photo-1552879890-3a06dd3a06c2"),
    alt: "Racks filled with rows of yellow and white safety helmets",
    credit: { name: "Pop & Zebra", url: "https://unsplash.com/photos/a-rack-filled-with-lots-of-yellow-hard-hats-wp81DxKUd1E" },
  },
  /*
   * Photos on the Data Entry, IT Equipment, Civil Works and Manpower Supply
   * pages (December 2026). All are free under the Unsplash License: each is
   * served from images.unsplash.com (paid Unsplash+ photos are not). The
   * credit link is the image itself; each photo was checked by eye.
   */
  deOnlineOffline: {
    src: unsplash("photo-1486312338219-ce68d2c6f44d"),
    alt: "Hands typing on a laptop keyboard",
    credit: { name: "Glenn Carstens-Peters", url: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d" },
  },
  deForms: {
    src: unsplash("photo-1631540702177-d2b28aa09fb0"),
    alt: "A person filling in a printed form with a pen",
    credit: { name: "Mika Baumeister", url: "https://images.unsplash.com/photo-1631540702177-d2b28aa09fb0" },
  },
  dePdfImage: {
    src: unsplash("photo-1586282023639-dbd68e65a9fe"),
    alt: "A printed document on a clipboard beside an open laptop",
    credit: { name: "Markus Winkler", url: "https://images.unsplash.com/photo-1586282023639-dbd68e65a9fe" },
  },
  deHandwritten: {
    src: unsplash("photo-1517971071642-34a2d3ecc9cd"),
    alt: "A hand writing notes on paper with a pen",
    credit: { name: "Hannah Olinger", url: "https://images.unsplash.com/photo-1517971071642-34a2d3ecc9cd" },
  },
  deSpreadsheet: {
    src: unsplash("photo-1762558978967-709b17a00415"),
    alt: "A person working on a laptop that shows spreadsheet data",
    credit: { name: "Rodrigo Rodrigues | WOLF Λ R T", url: "https://images.unsplash.com/photo-1762558978967-709b17a00415" },
  },
  deDatabase: {
    src: unsplash("photo-1558494949-ef010cbdcc31"),
    alt: "Network cables connected to server racks in a data room",
    credit: { name: "Taylor Vick", url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31" },
  },
  deFinancial: {
    src: unsplash("photo-1772588627373-729b0f47e5bb"),
    alt: "A person reviewing financial documents with a calculator and laptop",
    credit: { name: "Kelly Sikkema", url: "https://images.unsplash.com/photo-1772588627373-729b0f47e5bb" },
  },
  deCatalogue: {
    src: unsplash("photo-1587293852726-70cdb56c2866"),
    alt: "Cardboard boxes of stock stored on warehouse racks",
    credit: { name: "CHUTTERSNAP", url: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866" },
  },
  deSurvey: {
    src: unsplash("photo-1762340275877-32d64414d8aa"),
    alt: "An online survey question with answer options on a screen",
    credit: { name: "Zulfugar Karimov", url: "https://images.unsplash.com/photo-1762340275877-32d64414d8aa" },
  },
  deValidation: {
    src: unsplash("photo-1768055105012-4c53791b2877"),
    alt: "A hand checking off items on a printed list",
    credit: { name: "Jakub Żerdzicki", url: "https://images.unsplash.com/photo-1768055105012-4c53791b2877" },
  },
  itComputers: {
    src: unsplash("photo-1705494833979-9377fbdee229"),
    alt: "An opened laptop showing its motherboard during a repair",
    credit: { name: "Andrey Matveev", url: "https://images.unsplash.com/photo-1705494833979-9377fbdee229" },
  },
  itPrinters: {
    src: unsplash("photo-1721830834983-f111ad63dbf4"),
    alt: "A hand pressing the control panel of an office multifunction printer",
    credit: { name: "Stanislav Staritsyn", url: "https://images.unsplash.com/photo-1721830834983-f111ad63dbf4" },
  },
  cwConstruction: {
    src: unsplash("photo-1508450859948-4e04fabaa4ea"),
    alt: "A concrete building frame under construction",
    credit: { name: "Tolu Olubode", url: "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea" },
  },
  cwRepairs: {
    src: unsplash("photo-1768839725085-829e6ac7ac26"),
    alt: "Hands patching a wall with plaster using trowels",
    credit: { name: "Sasun Bughdaryan", url: "https://images.unsplash.com/photo-1768839725085-829e6ac7ac26" },
  },
  cwRenovation: {
    src: unsplash("photo-1634586648651-f1fb9ec10d90"),
    alt: "A room being renovated, with support props and tools",
    credit: { name: "Stefan Lehner", url: "https://images.unsplash.com/photo-1634586648651-f1fb9ec10d90" },
  },
  cwMasonry: {
    src: unsplash("photo-1704005445445-2747074be8ac"),
    alt: "A trowel spreading cement mortar on a brick wall",
    credit: { name: "Gowtham AGM", url: "https://images.unsplash.com/photo-1704005445445-2747074be8ac" },
  },
  cwFlooring: {
    src: unsplash("photo-1731168273756-e02cae42265b"),
    alt: "A worker cutting a floor tile with an angle grinder",
    credit: { name: "Renovations Certified", url: "https://images.unsplash.com/photo-1731168273756-e02cae42265b" },
  },
  cwPainting: {
    src: unsplash("photo-1562259949-e8e7689d7828"),
    alt: "A paint roller applying blue paint to a white wall",
    credit: { name: "Theme Photos", url: "https://images.unsplash.com/photo-1562259949-e8e7689d7828" },
  },
  cwWaterproofing: {
    src: unsplash("photo-1674485169641-bcb2bf6f1df9"),
    alt: "A worker spraying a protective coating on a flat roof",
    credit: { name: "Ömer Haktan Bulut", url: "https://images.unsplash.com/photo-1674485169641-bcb2bf6f1df9" },
  },
  cwPlumbing: {
    src: unsplash("photo-1749532125405-70950966b0e5"),
    alt: "A plumber repairing pipe fittings in a bathroom",
    credit: { name: "bhagya laxmi", url: "https://images.unsplash.com/photo-1749532125405-70950966b0e5" },
  },
  cwCeilings: {
    src: unsplash("photo-1746439307632-cba0f8effbed"),
    alt: "A room with a finished false ceiling and recessed lights",
    credit: { name: "iKshana Productions", url: "https://images.unsplash.com/photo-1746439307632-cba0f8effbed" },
  },
  mpSkilled: {
    src: unsplash("photo-1455165814004-1126a7199f9b"),
    alt: "A welder in a protective helmet working on metal",
    credit: { name: "Rob Lambert", url: "https://images.unsplash.com/photo-1455165814004-1126a7199f9b" },
  },
  mpSemiSkilled: {
    src: unsplash("photo-1589793463357-5fb813435467"),
    alt: "Workers at an assembly line in a factory",
    credit: { name: "Remy Gieling", url: "https://images.unsplash.com/photo-1589793463357-5fb813435467" },
  },
  mpGeneral: {
    src: unsplash("photo-1577199001468-44c049e7603f"),
    alt: "Workers in reflective vests and safety helmets on a site",
    credit: { name: "Shubham Verma", url: "https://images.unsplash.com/photo-1577199001468-44c049e7603f" },
  },
  mpTechnical: {
    src: unsplash("photo-1615774925655-a0e97fc85c14"),
    alt: "An electrician in a safety helmet testing an electrical panel",
    credit: { name: "colsan ltda", url: "https://images.unsplash.com/photo-1615774925655-a0e97fc85c14" },
  },
  mpOffice: {
    src: unsplash("photo-1560264280-88b68371db39"),
    alt: "People working at desks in an open-plan office",
    credit: { name: "Arlington Research", url: "https://images.unsplash.com/photo-1560264280-88b68371db39" },
  },
  mpBackOffice: {
    src: unsplash("photo-1531493731235-b5c309dca387"),
    alt: "A person working at a computer and a laptop at an office desk",
    credit: { name: "Mimi Thian", url: "https://images.unsplash.com/photo-1531493731235-b5c309dca387" },
  },
  mpHousekeeping: {
    src: unsplash("photo-1580256081112-e49377338b7f"),
    alt: "A housekeeping trolley and vacuum cleaner in a hotel corridor",
    credit: { name: "Ashwini Chaudhary (Monty)", url: "https://images.unsplash.com/photo-1580256081112-e49377338b7f" },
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
  tagline: "Building Trust. Delivering Excellence. Creating Opportunities.",
  /** Main introduction, also used as the SEO description. */
  description:
    "ASP Information Technologies is a professional document scanning company that delivers modern solutions to businesses with inefficient paper-based processes. The company helps organizations keep records secure, improve data accessibility and reduce document storage costs through document scanning and document management services.",
  /**
   * Homepage title and description for search engines and link previews,
   * covering all five service categories (December 2026).
   */
  seoTitle: "ASP Information Technologies | Document Scanning, Data Entry, IT Equipment & Business Services",
  seoDescription:
    "ASP Information Technologies offers Document Digitization, Data Entry, IT Equipment, Civil Works and Manpower Supply for businesses. Enquire now.",
  /** Production URL, set in Vercel as NEXT_PUBLIC_SITE_URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

/**
 * The header navigation, the same on every page. Links to homepage sections
 * start with "/" so they also work from the service pages. "Our Services" is
 * the only services link: it opens the overview page, which links to each
 * category's own page. (The overview lives at /our-services/ because the
 * server's .htaccess still redirects the old SitePad address /services.)
 */
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Our Services", href: "/our-services/" },
  { label: "Contact", href: "/contact/" },
];

/** The enquiry button on the pages: goes straight to the enquiry form on the Contact Us page. */
export const quoteLink: NavLink = { label: "Enquire Now", href: "/contact/#enquiry" };

/**
 * The highlighted button in the header (desktop and mobile menu): labelled
 * "Contact", leading to the Contact Us page. Because of it, the
 * header leaves the plain "Contact" text link out (the footer keeps it).
 */
export const headerButton: NavLink = { label: "Contact", href: "/contact/" };

/* ------------------------------------------------------------------ */
/* 2. Hero                                                             */
/* ------------------------------------------------------------------ */

export const hero = {
  heading: "Your Trusted Partner for Business Solutions",
  description:
    "Across Document Digitization, Data Entry, IT Equipment, Civil Works and Manpower Supply, ASP Information Technologies supports businesses with practical services tailored to their operational needs.",
  primaryCta: { label: "Explore Our Services", href: "/our-services/" },
  secondaryCta: { label: "Enquire Now", href: "/contact/#enquiry" },
  /** Heading of the panel beside the hero text listing the five categories. */
  servicesPanelTitle: "What we offer",
  /**
   * Text for the full-screen hero (HeroImmersive.tsx, an alternative layout
   * under review). The title lines are shown one above the other.
   */
  immersive: {
    titleLines: ["One Company.", "Multiple Solutions.", "Trusted Results."],
    tagline: "Everything You Need to Move Forward.",
    summary: "Document Digitization, Data Entry, IT Equipment, Civil Works and Manpower Supply.",
    stripLabel: "Our services",
    scrollLabel: "Scroll",
    scrollAria: "Scroll to the About section",
  },
  /** Dark background photo behind the hero, like the reference design. */
  image: photos.hero,
  /** Floating badges on the hero mockup: the three benefits named in the description. */
  badges: [
    { label: "Secure data records", icon: ShieldCheck },
    { label: "Better data accessibility", icon: Search },
    { label: "Reduce storage costs", icon: Wallet },
  ],
};

/* ------------------------------------------------------------------ */
/* 3. About Us                                                         */
/* ------------------------------------------------------------------ */

export const about = {
  eyebrow: "About Us",
  heading: "About ASP Information Technologies",
  /** Short introduction on the homepage and at the top of the About Us page. */
  paragraphs: [
    "ASP Information Technologies provides business support services across Document Digitization, Data Entry, IT Equipment, Civil Works and Manpower Supply. We aim to help organisations manage their operational requirements through accessible and practical service solutions.",
  ],
  learnMore: { label: "Learn More", href: "/about-us/" },
  /**
   * Homepage About section (December 2026): its own heading and text, beside
   * the founder's photograph. The About Us page keeps `heading` and
   * `paragraphs` above. Name and designation as supplied by the client
   * (18 December 2026).
   */
  home: {
    eyebrow: "About ASP Information Technologies",
    heading: "Supporting Businesses Through Reliable Solutions",
    paragraphs: [
      "ASP Information Technologies is committed to providing practical and dependable business solutions to organisations across different industries. With services spanning Document Digitization, Data Entry, IT Equipment, Civil Works and Manpower Supply, we aim to support businesses with their diverse operational requirements.",
      "Driven by our founders' vision and commitment, we focus on understanding customer needs, building lasting relationships and delivering solutions that support business operations.",
    ],
    founders: {
      alt: "Mr. Arunkumar P, Founder of ASP Information Technologies",
      caption: "Mr. Arunkumar P – Chief Executive Officer (CEO), ASP Information Technologies",
    },
  },
  /** Section label and heading on the About Us page, where the banner already says "About ASP Information Technologies". */
  pageEyebrow: "Who We Are",
  pageHeading: "Our business focus",
  /**
   * The company's own description from the client document (document
   * scanning, its original field), shown on the About Us page only.
   */
  profileHeading: "Document scanning and digitization",
  profile: [
    company.description,
    "ASP is a provider of document scanning services, indexing services and document management services. The company supports organizations moving towards a digital environment and paperless office by helping them digitize, organize and manage their documents.",
  ],
  /** The honeycomb diagram: ASP in the centre, its service areas around it. */
  honeycomb: [
    { label: "Document Scanning", icon: ScanLine },
    { label: "Data Entry", icon: Keyboard },
    { label: "IT Equipment", icon: MonitorCog },
    { label: "Civil Works", icon: HardHat },
    { label: "Manpower Supply", icon: Users },
    { label: "Document Management", icon: FolderCog },
  ],
};

/** About Us page (interface text and SEO). */
export const aboutPage = {
  title: "About Us",
  metaDescription:
    "About ASP Information Technologies: business support services across Document Digitization, Data Entry, IT Equipment, Civil Works and Manpower Supply, based in Hosur.",
};

/**
 * CEO leadership profile on the About Us page. All text as supplied by the
 * client (19 December 2026); nothing added. The profile uses "CEO" as his
 * designation throughout.
 */
export const ceoProfile = {
  eyebrow: "Meet Our CEO",
  name: "Arunkumar",
  designation: "Chief Executive Officer (CEO) | Entrepreneur | Business Leader",
  experience: "9+ Years of Professional Experience",
  company: "ASP Information Technologies",
  headline: "Building Ideas. Creating Possibilities.",
  photoAlt: "Arunkumar, Chief Executive Officer of ASP Information Technologies",
  introduction: [
    "I am Arunkumar, an entrepreneur and business leader with over nine years of professional experience. As Chief Executive Officer of ASP Information Technologies, I focus on business development, operational excellence, client relationships and delivering reliable business solutions.",
    "My professional journey is driven by innovation, commitment, leadership and a vision to create sustainable business opportunities.",
  ],
  aboutMeHeading: "About Me",
  aboutMe: [
    "I am a business professional with a Bachelor of Engineering (B.E.) qualification and over nine years of experience.",
    "Throughout my professional journey, I have developed a strong interest in business management, technology services, project coordination and organizational development.",
    "As an entrepreneur, I believe in identifying opportunities, building strong teams and delivering solutions that create meaningful value for customers.",
  ],
  highlightsHeading: "Professional Highlights",
  highlights: [
    "9+ Years of Professional Experience",
    "Chief Executive Officer – ASP Information Technologies",
    "Entrepreneurial Leadership",
    "Business Development & Operations",
    "Client Relationship Management",
    "Project Coordination",
  ],
  leadershipHeading: "My Leadership",
  leadership: [
    {
      title: "Strategic Business Development",
      text: "Identifying business opportunities, developing strategies and building long-term business relationships.",
    },
    {
      title: "Operational Management",
      text: "Coordinating business operations, improving workflows and focusing on efficient service delivery.",
    },
    {
      title: "Client Relationship Management",
      text: "Understanding customer requirements and maintaining professional relationships through commitment and communication.",
    },
    { title: "Team Leadership", text: "Encouraging teamwork, responsibility and professional development." },
  ],
  companyHeading: "About ASP Information Technologies",
  companyText: [
    "ASP Information Technologies is a service-oriented business focused on delivering technology-enabled and operational support solutions.",
    "Our objective is to provide dependable services that help organizations manage their business requirements effectively.",
  ],
  servicesHeading: "Our Services",
  /** Service ids, in the order the client gave; titles come from `services`. */
  serviceIds: ["document-scanning", "data-entry", "manpower-supply", "civil-works", "it-equipment"],
  tagline: "Building Trust. Delivering Excellence. Creating Opportunities.",
  website: { label: "www.aspinfotechs.com", href: "https://www.aspinfotechs.com" },
  visionHeading: "Professional Vision",
  vision:
    "To build a progressive business organization recognized for reliability, innovation, quality service and long-term customer relationships.",
  missionHeading: "Mission",
  mission: [
    "Deliver dependable and quality-focused services.",
    "Build lasting relationships with customers and business partners.",
    "Encourage innovation and continuous improvement.",
    "Develop professional teams and efficient operations.",
    "Explore new business opportunities and sustainable growth.",
  ],
  contactHeading: "Connect With Arunkumar",
  contact: {
    name: "Arunkumar",
    role: "Chief Executive Officer",
    company: "ASP Information Technologies",
    email: { label: "arun@aspinfotechs.com", href: "mailto:arun@aspinfotechs.com" },
    phone: { label: "+91 89404 83217", href: "tel:+918940483217" },
  },
  closing: "Building Trust. Delivering Excellence. Creating Opportunities.",
};

/* ------------------------------------------------------------------ */
/* 4. Services: "What we're offering"                                  */
/* ------------------------------------------------------------------ */

export const servicesSection = {
  eyebrow: "What We're Offering",
  heading: "Our Services",
  intro:
    "Explore our range of business services designed to support your organisation's document, technology and operational requirements.",
};

/**
 * The five main service categories. They appear, in this order, on the
 * homepage, on the Our Services overview page, in the footer and in the
 * enquiry form; each card links to the category's own page.
 *
 * Wording sources:
 * - Document Scanning & Digitization: the summary repeats the benefits named
 *   in the company's own description (secure records, better data
 *   accessibility, lower storage costs).
 * - Data Entry: the company's own description.
 * - IT Equipment: the category and its two offerings as supplied by the
 *   company (December 2026).
 * - Civil Works and Manpower Supply: names supplied by the company; the
 *   summaries were written for the site (December 2026) and NEED COMPANY
 *   APPROVAL before publication, like the service lists on their pages.
 */
export const services: ServiceCategory[] = [
  {
    id: "document-scanning",
    title: "Document Scanning & Digitization Services",
    breadcrumb: "Document Scanning & Digitization",
    icon: ScanLine,
    image: photos.scanning,
    description:
      "Convert physical documents into organised digital records through scanning, digitization and document management solutions.",
    bannerTitle: "Transform Your Paper Documents Into Digital Possibilities.",
    intro:
      "ASP Information Technologies provides document scanning, indexing and document management solutions to help businesses move towards a digital environment. Keep your records secure, improve data accessibility and reduce document storage costs.",
  },
  {
    id: "data-entry",
    title: "Data Entry Services",
    icon: Keyboard,
    image: photos.dataEntry,
    description:
      "Support business data processing through document entry, spreadsheet preparation, database updates and data validation.",
    bannerTitle: "Accurate Data Entry Solutions for Smarter Business Operations.",
    intro:
      "ASP Information Technologies provides reliable data entry and data processing services to help businesses organise, manage and maintain their information efficiently. From document-based data entry to spreadsheet management, we help transform information into structured, accessible and usable digital data.",
    seoTitle: "Data Entry Services",
    seoDescription:
      "Data entry and data processing services from ASP Information Technologies, Hosur: online and offline data entry, document, PDF and spreadsheet entry, and data cleaning.",
  },
  {
    id: "it-equipment",
    title: "IT Equipment",
    icon: MonitorCog,
    image: photos.itEquipment,
    description: "Desktop, laptop, printer and document scanner sales and services for business and office requirements.",
    bannerTitle: "Reliable IT Equipment for Your Business Needs.",
    intro:
      "ASP Information Technologies provides IT equipment solutions to support businesses with their everyday technology requirements. From desktop and laptop sales and services to printer and document scanner sales, we help businesses find suitable equipment for their workplace operations.",
    seoTitle: "IT Equipment Sales and Services",
    seoDescription:
      "Desktop and laptop sales and services, and printer and document scanner sales, from ASP Information Technologies in Hosur for business and office requirements.",
  },
  {
    id: "civil-works",
    title: "Civil Works",
    icon: HardHat,
    image: photos.civilWorks,
    description: "Civil construction, maintenance, repair and related property improvement services.",
    bannerTitle: "Building Better Spaces Through Reliable Civil Work Solutions.",
    intro:
      "ASP Information Technologies provides civil work solutions to support building, infrastructure and workplace requirements. From construction and renovation to repair and maintenance work, we aim to deliver practical solutions based on project requirements.",
    seoTitle: "Civil Works Services",
    seoDescription:
      "Civil work services from ASP Information Technologies, Hosur: building construction, renovation, masonry, flooring, painting, waterproofing, plumbing and false ceilings.",
  },
  {
    id: "manpower-supply",
    title: "Manpower Supply",
    icon: Users,
    image: photos.manpower,
    description: "Workforce support for administrative, technical, operational and facility-related requirements.",
    bannerTitle: "The Right Workforce to Support Your Business Operations.",
    intro:
      "ASP Information Technologies provides manpower supply solutions to help businesses meet their workforce requirements. We support organisations in identifying suitable personnel for different operational and workplace needs, helping them manage staffing requirements efficiently.",
    seoTitle: "Manpower Supply Services",
    seoDescription:
      "Manpower supply from ASP Information Technologies, Hosur: skilled, semi-skilled and general workforce, technical, office, back-office and facility support staff.",
  },
];

/** The address of a category's own page, e.g. /our-services/data-entry/. */
export const serviceHref = (id: string) => `/our-services/${id}/`;

/** Text for the Our Services overview page (interface text). */
export const servicesPage = {
  eyebrow: "What We're Offering",
  heading: "Our Services",
  /** Hidden H2 above the category cards (screen readers and search engines). */
  gridHeading: "Our Service Categories",
  intro: "Choose a service to see what it includes.",
  metaDescription: `The services offered by ${company.name}: Document Digitization, Data Entry, IT Equipment, Civil Works and Manpower Supply.`,
  cardLink: "View Details",
  backLink: "Back to Our Services",
  otherServicesLabel: "Other services",
  /** The call to action at the foot of the service pages. */
  cta: {
    heading: "Interested in our services?",
    text: "Send us an enquiry and our team will get back to you.",
    button: "Enquire Now",
  },
  /** The enquiry button on each service card of the category pages. */
  cardEnquiry: "Enquire Now",
};

/**
 * Document Scanning & Digitization page: the ten scanning services the site
 * already offered, each with its photo. Descriptions 1-6 were supplied by the
 * company; 7-10 were written for the site and approved by the client.
 */
export const documentScanningServices: Service[] = [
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
    id: "onsite-scanning",
    title: "Onsite Scanning Services",
    icon: Building,
    image: photos.onsiteScanning,
    description:
      "Get your documents scanned at your own premises, so confidential records stay on site while they are digitized.",
  },
  {
    id: "financial-records",
    title: "Financial Records Scanning",
    icon: Landmark,
    image: photos.financialRecords,
    description:
      "Convert ledgers, statements and account records into secure digital files that are easy to search, share and retain.",
  },
  {
    id: "invoice-scanning",
    title: "Invoice Scanning",
    icon: ReceiptText,
    image: photos.invoices,
    description:
      "Digitize supplier invoices and bills so they can be found, checked and processed quickly instead of being filed on paper.",
  },
  {
    id: "indexing",
    title: "Indexing Services",
    icon: Tags,
    image: photos.indexing,
    description:
      "Tag each scanned document with the right index fields, so files can be retrieved quickly by name, date, number or category.",
  },
];

/*
 * The four service pages below (Data Entry, IT Equipment, Civil Works,
 * Manpower Supply). Card titles and descriptions were supplied with the page
 * brief in December 2026 as PROPOSED website content. They make no claims
 * about licences, registrations, brands, prices, warranties, staff numbers
 * or past projects. EVERY ITEM NEEDS COMPANY APPROVAL BEFORE PUBLICATION.
 */

/** Data Entry Services page (proposed, needs company approval). */
export const dataEntryServices: Service[] = [
  {
    id: "online-data-entry",
    title: "Online Data Entry",
    icon: Globe,
    image: photos.deOnlineOffline,
    description: "Entering and updating information through web-based platforms, portals and online systems.",
  },
  {
    id: "offline-data-entry",
    title: "Offline Data Entry",
    icon: Keyboard,
    image: photos.deHandwritten,
    description: "Converting information from physical documents and source files into organised digital formats.",
  },
  {
    id: "document-form-data-entry",
    title: "Document and Form Data Entry",
    icon: ClipboardList,
    image: photos.deForms,
    description: "Extracting and entering information from applications, forms, reports and business documents.",
  },
  {
    id: "pdf-image-data-entry",
    title: "PDF and Image Data Entry",
    icon: FileImage,
    image: photos.dePdfImage,
    description: "Transferring information from PDF files, scanned documents and images into editable digital formats.",
  },
  {
    id: "spreadsheet-data-entry",
    title: "Excel and Spreadsheet Data Entry",
    icon: Sheet,
    image: photos.deSpreadsheet,
    description: "Creating, updating and organising spreadsheets for business records, reports and data management.",
  },
  {
    id: "database-data-entry",
    title: "Database Data Entry",
    icon: Database,
    image: photos.deDatabase,
    description: "Entering, updating and maintaining structured information in business databases and management systems.",
  },
  {
    id: "invoice-financial-data-entry",
    title: "Invoice and Financial Data Entry",
    icon: ReceiptText,
    image: photos.deFinancial,
    description: "Organising invoice details, transaction records and other business-related financial information.",
  },
  {
    id: "product-catalogue-data-entry",
    title: "Product Catalogue Data Entry",
    icon: Package,
    image: photos.deCatalogue,
    description: "Entering and organising product names, descriptions, specifications, prices and catalogue information.",
  },
  {
    id: "survey-questionnaire-data-entry",
    title: "Survey and Questionnaire Data Entry",
    icon: ListChecks,
    image: photos.deSurvey,
    description: "Converting survey responses and questionnaire information into structured digital records.",
  },
  {
    id: "data-cleaning-validation",
    title: "Data Cleaning and Validation",
    icon: SearchCheck,
    image: photos.deValidation,
    description:
      "Reviewing data to identify duplicate, incomplete or inconsistent entries and organising records for better usability.",
  },
];

/** IT Equipment page: the two agreed offerings (descriptions and lists need company approval). */
export const itEquipmentServices: Service[] = [
  {
    id: "desktop-laptop",
    title: "Desktop & Laptop Sales and Services",
    icon: Laptop,
    image: photos.itComputers,
    description:
      "We provide desktop computers and laptops to meet different business and professional requirements. Our services support customers in selecting suitable systems and getting assistance with their IT equipment needs.",
    list: {
      label: "Includes:",
      items: ["Desktop Computer Sales", "Laptop Sales", "IT Equipment Servicing", "Business and Office Computing Solutions"],
    },
  },
  {
    id: "printer-document-scanner",
    title: "Printer & Document Scanner Sales and Services",
    icon: Printer,
    image: photos.itPrinters,
    description:
      "We offer printers and document scanners to support everyday office printing and document handling requirements. Find suitable equipment for your workplace and business operations.",
    list: {
      label: "Includes:",
      items: ["Printer Sales", "Document Scanner Sales", "Office Printing Equipment", "Document Scanning Equipment"],
    },
  },
];

/** Civil Works page (proposed, needs company approval). */
export const civilWorksServices: Service[] = [
  {
    id: "building-construction",
    title: "Building Construction",
    icon: Building2,
    image: photos.cwConstruction,
    description: "Construction work for residential, commercial and business spaces based on project requirements.",
  },
  {
    id: "renovation-remodelling",
    title: "Building Renovation and Remodelling",
    icon: Hammer,
    image: photos.cwRenovation,
    description: "Renovation and modification work to improve existing buildings and workplace spaces.",
  },
  {
    id: "plastering-masonry",
    title: "Masonry and Plastering Works",
    icon: BrickWall,
    image: photos.cwMasonry,
    description: "Brickwork, blockwork and plastering activities for building construction and improvement.",
  },
  {
    id: "flooring-tile-work",
    title: "Flooring and Tiling Works",
    icon: LayoutGrid,
    image: photos.cwFlooring,
    description: "Flooring installation and tile work to support functional and presentable building interiors.",
  },
  {
    id: "painting-finishing",
    title: "Painting and Finishing Works",
    icon: PaintRoller,
    image: photos.cwPainting,
    description: "Interior and exterior painting and finishing work for residential and commercial properties.",
  },
  {
    id: "waterproofing-works",
    title: "Waterproofing Works",
    icon: Droplets,
    image: photos.cwWaterproofing,
    description:
      "Waterproofing solutions for selected building areas to help address water leakage and moisture concerns.",
  },
  {
    id: "plumbing-sanitary-works",
    title: "Plumbing and Sanitary Works",
    icon: ShowerHead,
    image: photos.cwPlumbing,
    description: "Plumbing installations and sanitary-related work for building and facility requirements.",
  },
  {
    id: "partitions-false-ceilings",
    title: "False Ceiling and Partition Works",
    icon: PanelsTopLeft,
    image: photos.cwCeilings,
    description: "Interior partitions and false ceiling installations to support practical workplace layouts.",
  },
];

/**
 * Manpower Supply page (proposed, needs company approval). Security staff
 * are deliberately not listed: offering them needs the company to confirm
 * that it holds the required authorisations.
 */
export const manpowerServices: Service[] = [
  {
    id: "skilled-manpower",
    title: "Skilled Manpower Supply",
    icon: Zap,
    image: photos.mpSkilled,
    description:
      "Personnel with relevant skills and experience to support specialised operational and technical activities.",
  },
  {
    id: "semi-skilled-manpower",
    title: "Semi-Skilled Manpower Supply",
    icon: Factory,
    image: photos.mpSemiSkilled,
    description: "Workforce support for roles requiring practical knowledge, basic training and operational skills.",
  },
  {
    id: "unskilled-general-workforce",
    title: "Unskilled and General Manpower Supply",
    icon: PackageOpen,
    image: photos.mpGeneral,
    description: "General workforce support for routine workplace, operational and assistance-related activities.",
  },
  {
    id: "technical-maintenance-staff",
    title: "Technical and Maintenance Staff",
    icon: Settings,
    image: photos.mpTechnical,
    description:
      "Personnel to support technical operations, equipment maintenance and related workplace requirements.",
  },
  {
    id: "office-administrative-staff",
    title: "Office and Administrative Staff",
    icon: Briefcase,
    image: photos.mpOffice,
    description:
      "Administrative personnel to assist with everyday office activities, coordination and business operations.",
  },
  {
    id: "data-entry-back-office-staff",
    title: "Data Entry and Back-Office Staff",
    icon: Monitor,
    image: photos.mpBackOffice,
    description: "Personnel to support data entry, documentation, record management and back-office activities.",
  },
  {
    id: "housekeeping-facility-staff",
    title: "Housekeeping and Facility Support Staff",
    icon: SprayCan,
    image: photos.mpHousekeeping,
    description:
      "Workforce support for housekeeping, workplace cleanliness and general facility-related activities.",
  },
];

/** Every service name, used for the footer and the form's "Service Required" list. */
export const allServiceNames: string[] = services.map((service) => service.title);

/* ------------------------------------------------------------------ */
/* 5. Why choose ASP                                                   */
/* ------------------------------------------------------------------ */

/**
 * Why Choose Us (December 2026): four general themes, with plain
 * descriptions and no claims about results, support hours, rankings or
 * certifications.
 */
export const whyChoose = {
  eyebrow: "Why Choose Us",
  heading: "Why Choose ASP Information Technologies?",
  /** Background photo behind the cards, darkened like the reference design. */
  image: photos.whyChoose,
  reasons: [
    {
      title: "Multiple Business Service Categories",
      icon: Layers,
      description: "Document Digitization, Data Entry, IT Equipment, Civil Works and Manpower Supply from one point of contact.",
    },
    {
      title: "Practical Service Solutions",
      icon: Compass,
      description: "Services planned around your actual requirements and the scope of work you need.",
    },
    {
      title: "Support for Business Requirements",
      icon: Handshake,
      description: "Help with the document, technology, property and workforce needs of your organisation.",
    },
    {
      title: "Enquiry-Based Customer Assistance",
      icon: MessageSquare,
      description: "Tell us what you need through the enquiry form or by phone, and our team will get back to you.",
    },
  ] satisfies Feature[],
};

/** How We Support Your Requirements: a short, customer-focused outline (not the old process section). */
export const approach = {
  eyebrow: "Our Approach",
  heading: "How We Support Your Requirements",
  steps: [
    { title: "Understand Your Requirements", icon: ClipboardPen, description: "Share your needs through the enquiry form or a phone call." },
    { title: "Discuss the Suitable Service", icon: MessageSquare, description: "We talk through which of our services fits your requirement." },
    { title: "Share a Service Proposal", icon: FileSignature, description: "You receive a proposal that sets out the scope of the work." },
    { title: "Coordinate the Next Steps", icon: ArrowRightLeft, description: "Once you agree, we coordinate the next steps with you." },
  ] satisfies Feature[],
};

/** The call-to-action band on the homepage. */
export const homeCta = {
  heading: "Looking for the Right Business Service?",
  text: "Tell us what your organisation needs. Our team can discuss the relevant services and help you with your enquiry.",
  button: "Enquire Now",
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
/* Document Scanning & Digitization page                              */
/* ------------------------------------------------------------------ */

/**
 * Sections of the Document Scanning & Digitization page that the other
 * category pages do not have. The banner heading and introduction are on the
 * category itself (`services`, id "document-scanning").
 *
 * The five process steps are a shortened summary of the company's own
 * 11-stage process (`processSteps` above): no new capabilities are added.
 * The benefit wording was supplied with the page brief (December 2026).
 */
export const documentScanningPage = {
  exploreButton: { label: "Explore Services", href: "#scanning-services" },
  visual: {
    primary: { label: "Scanning", icon: ScanLine },
    secondary: { label: "Indexed file", icon: FileText },
    chip: "PDF",
    scanLight: true,
  },
  services: {
    heading: "Our Document Scanning Services",
    text: "Explore our document scanning and digitization solutions designed to help businesses manage, organise and access their records more efficiently.",
  },
  process: {
    heading: "How Document Digitization Works",
    steps: [
      {
        title: "Document Preparation",
        icon: FileStack,
        description:
          "Staples, clips and bindings are removed, and pages are straightened and grouped into batches ready for scanning.",
      },
      {
        title: "Scanning",
        icon: ScanLine,
        description: "Documents are scanned on document scanners while operators monitor image quality.",
      },
      {
        title: "Indexing",
        icon: Tags,
        description:
          "Scanned files are linked to your index data, or indexed using information from the documents themselves.",
      },
      {
        title: "Quality Checking",
        icon: ClipboardCheck,
        description: "Batches are checked for quality, and any batch that fails the check can be rescanned.",
      },
      {
        title: "Digital Delivery",
        icon: CloudUpload,
        description:
          "Files are delivered in the agreed format, such as PDF or TIFF, on a hard drive or uploaded to your system.",
      },
    ],
  },
  benefits: {
    heading: "Why Digitize Your Documents?",
    items: [
      { title: "Better Accessibility", icon: FileSearch, description: "Make digital records easier to access when needed." },
      { title: "Reduced Physical Storage", icon: Archive, description: "Reduce the need to store large volumes of paper documents." },
      { title: "Easier Retrieval", icon: Search, description: "Organise records to support faster searching and retrieval." },
      { title: "Improved Organisation", icon: FolderTree, description: "Keep business documents organised in a digital format." },
    ],
  },
  cta: {
    heading: "Ready to Digitize Your Documents?",
    text: "Get in touch with ASP Information Technologies to discuss your document scanning and digitization requirements.",
    button: "Enquire Now",
    whatsappLabel: "WhatsApp Enquiry",
  },
};

/* ------------------------------------------------------------------ */
/* The other four service pages                                       */
/* ------------------------------------------------------------------ */

/** Shape of a service page's extra sections (the same as documentScanningPage). */
export type ServicePageContent = {
  exploreButton: { label: string; href: string };
  visual: {
    primary: { label: string; icon: LucideIcon };
    secondary: { label: string; icon: LucideIcon };
    chip?: string;
    scanLight?: boolean;
  };
  services: { heading: string; text?: string };
  process: { heading: string; steps: { title: string; icon: LucideIcon; description?: string }[] };
  benefits: { heading: string; items: { title: string; icon: LucideIcon; description?: string }[] };
  cta: { heading: string; text: string; button: string; whatsappLabel: string };
};

/*
 * Page text for Data Entry, IT Equipment, Civil Works and Manpower Supply,
 * supplied with the page brief (December 2026) as PROPOSED content.
 * The headings, step names and "why choose" points are as supplied. The
 * one-line descriptions under the process steps were written for the site
 * in neutral terms and add no capabilities. ALL OF IT NEEDS COMPANY
 * APPROVAL BEFORE PUBLICATION.
 */
const cta = { button: "Enquire Now", whatsappLabel: "WhatsApp Enquiry" };
const explore = { label: "Explore Services", href: "#service-list" };

export const servicePageContent: Record<string, ServicePageContent> = {
  "document-scanning": documentScanningPage,

  "data-entry": {
    exploreButton: explore,
    visual: {
      primary: { label: "Data Entry", icon: Keyboard },
      secondary: { label: "Structured records", icon: Sheet },
    },
    services: { heading: "Comprehensive Data Entry Solutions" },
    process: {
      heading: "How Our Data Entry Process Works",
      steps: [
        { title: "Requirement Analysis", icon: ClipboardList, description: "We discuss the information to be entered, the source material and the output you need." },
        { title: "Data Collection", icon: FileStack, description: "Source documents, files or system access are gathered and organised for the work." },
        { title: "Data Entry", icon: Keyboard, description: "Information is entered in the agreed format, such as a spreadsheet, database or online system." },
        { title: "Quality Checking", icon: ClipboardCheck, description: "Entries are reviewed for errors, missing values and inconsistencies." },
        { title: "Final Delivery", icon: FileOutput, description: "The completed data is delivered in the agreed format." },
      ],
    },
    benefits: {
      heading: "Reliable Support for Your Data Management Needs",
      items: [
        { title: "Organised data management", icon: FolderTree },
        { title: "Attention to data accuracy", icon: SearchCheck },
        { title: "Flexible project requirements", icon: Layers },
        { title: "Structured digital records", icon: Database },
        { title: "Professional business support", icon: Briefcase },
      ],
    },
    cta: {
      ...cta,
      heading: "Looking for Reliable Data Entry Support?",
      text: "Let ASP Information Technologies help you organise your business information with structured data entry and processing solutions. Contact us to discuss your requirements and receive a suitable quotation.",
    },
  },

  "it-equipment": {
    exploreButton: explore,
    visual: {
      primary: { label: "Desktops & laptops", icon: Laptop },
      secondary: { label: "Printers & scanners", icon: Printer },
    },
    services: { heading: "Complete IT Equipment Solutions" },
    process: {
      heading: "Our Approach",
      steps: [
        { title: "Understand Your Requirements", icon: MessageSquare, description: "We discuss how the equipment will be used and what your workplace needs." },
        { title: "Product Selection", icon: Laptop, description: "We help you shortlist suitable desktops, laptops, printers or document scanners." },
        { title: "Quotation", icon: ReceiptText, description: "You receive a quotation for the selected equipment." },
        { title: "Order Confirmation", icon: PenLine, description: "Once you approve the quotation, the order is confirmed." },
        { title: "Service Support", icon: Wrench, description: "We assist with your IT equipment service requirements." },
      ],
    },
    benefits: {
      heading: "Technology Solutions to Support Your Workplace",
      items: [
        { title: "Business-focused IT equipment solutions", icon: Briefcase },
        { title: "Equipment options for different workplace requirements", icon: LayoutGrid },
        { title: "Support for desktop and laptop needs", icon: Monitor },
        { title: "Printing and document scanning equipment", icon: Printer },
        { title: "Assistance in selecting suitable products", icon: Compass },
      ],
    },
    cta: {
      ...cta,
      heading: "Looking for the Right IT Equipment for Your Business?",
      text: "Whether you need desktop computers, laptops, printers or document scanners, ASP Information Technologies is here to help you explore suitable equipment solutions. Contact us to discuss your requirements and request a quotation.",
    },
  },

  "civil-works": {
    exploreButton: explore,
    visual: {
      primary: { label: "Site work", icon: HardHat },
      secondary: { label: "Planning", icon: DraftingCompass },
    },
    services: { heading: "Comprehensive Civil Work Solutions" },
    process: {
      heading: "How We Handle Civil Work Projects",
      steps: [
        { title: "Requirement Discussion", icon: MessageSquare, description: "We discuss the work you need and your expectations for the space." },
        { title: "Site Assessment", icon: Map, description: "The site is visited to understand its condition and the scope of work." },
        { title: "Planning and Quotation", icon: DraftingCompass, description: "The work is planned and you receive a quotation." },
        { title: "Work Execution", icon: HardHat, description: "The work is carried out as agreed in the plan." },
        { title: "Final Inspection", icon: SearchCheck, description: "The completed work is reviewed with you before handover." },
      ],
    },
    benefits: {
      heading: "Practical Solutions for Your Infrastructure Needs",
      items: [
        { title: "Solutions based on project requirements", icon: ClipboardList },
        { title: "Support for construction and renovation needs", icon: Building2 },
        { title: "Structured project coordination", icon: Workflow },
        { title: "Focus on work quality", icon: ListChecks },
        { title: "Flexible service requirements", icon: Settings },
      ],
    },
    cta: {
      ...cta,
      heading: "Planning a Construction or Renovation Project?",
      text: "Let ASP Information Technologies understand your civil work requirements and help you explore suitable solutions for your building and infrastructure needs. Contact us to discuss your project and request a quotation.",
    },
  },

  "manpower-supply": {
    exploreButton: explore,
    visual: {
      primary: { label: "Workforce support", icon: Users },
      secondary: { label: "Role-based selection", icon: ClipboardPen },
    },
    services: { heading: "Workforce Solutions for Different Business Needs" },
    process: {
      heading: "How Our Manpower Supply Works",
      steps: [
        { title: "Understand Requirements", icon: MessageSquare, description: "We discuss your workforce needs, the roles and the duration." },
        { title: "Role Identification", icon: ClipboardPen, description: "The roles, skills and number of personnel are defined with you." },
        { title: "Candidate Selection", icon: Users, description: "Suitable personnel are identified for each role." },
        { title: "Deployment Coordination", icon: CalendarSearch, description: "Start dates and deployment are coordinated with you." },
        { title: "Ongoing Support", icon: Handshake, description: "We stay in touch to coordinate any changes in your requirements." },
      ],
    },
    benefits: {
      heading: "Workforce Support That Fits Your Business",
      items: [
        { title: "Flexible workforce requirements", icon: Settings },
        { title: "Support across different job categories", icon: LayoutGrid },
        { title: "Role-based personnel selection", icon: ClipboardPen },
        { title: "Business-focused staffing solutions", icon: Briefcase },
        { title: "Workforce coordination support", icon: Workflow },
      ],
    },
    cta: {
      ...cta,
      heading: "Looking for the Right Workforce for Your Business?",
      text: "Whether you need skilled personnel, administrative staff or general workforce support, ASP Information Technologies can discuss your staffing requirements and help identify suitable manpower solutions.",
    },
  },
};

/* ------------------------------------------------------------------ */
/* Frequently asked questions                                         */
/* ------------------------------------------------------------------ */

export type Faq = { question: string; answer: string };

/** Interface text of the FAQ sections (homepage and service pages). */
export const faqSection = {
  eyebrow: "Frequently Asked Questions",
  heading: "Frequently Asked Questions",
  text: "Find answers to common questions about our services and how to get started.",
  stillQuestions: "Still have questions?",
  contactLink: { label: "Contact Us", href: "/contact/" },
};

/** Homepage FAQs: questions and answers as supplied (December 2026). */
export const homeFaqs: Faq[] = [
  {
    question: "What services does ASP Information Technologies provide?",
    answer:
      "ASP Information Technologies offers business support solutions across Document Digitization, Data Entry, IT Equipment, Civil Works and Manpower Supply.",
  },
  {
    question: "Does ASP Information Technologies provide multiple business services?",
    answer:
      "Yes. ASP Information Technologies brings together multiple business service categories to support different organisational requirements.",
  },
  {
    question: "How can I enquire about a service?",
    answer: "You can visit the Contact section, complete the enquiry form or contact the company through WhatsApp.",
  },
  {
    question: "Can I enquire about more than one service?",
    answer: "Yes. Mention all your requirements in the enquiry form so the team can understand your needs.",
  },
  {
    question: "How can I get information about pricing?",
    answer:
      "Pricing depends on the service, scope and specific requirements. Submit an enquiry to discuss your requirements and request a quotation.",
  },
  {
    question: "Where does ASP Information Technologies provide its services?",
    answer: "Please contact ASP Information Technologies to confirm service availability for your location.",
  },
];

/*
 * Service-page FAQs. Every answer restates what the page itself already says
 * (service cards, process steps) and makes no new claims: no prices,
 * timelines, locations, brands, guarantees or certifications. Anything not
 * covered points visitors to the Contact section. The service-page content
 * they draw on is itself awaiting company approval, so these need approval
 * too.
 */
export const serviceFaqs: Record<string, Faq[]> = {
  "document-scanning": [
    {
      question: "What types of documents can you scan?",
      answer:
        "Our scanning services cover business documents, large format documents such as maps, schematics and blueprints, medical records, human resources files, legal documents, financial records and invoices. Contact us to discuss the documents you have.",
    },
    {
      question: "Can documents be scanned at our premises?",
      answer:
        "Yes. Our Onsite Scanning Services let your documents be scanned at your own premises, so confidential records stay on site while they are digitized.",
    },
    {
      question: "In which formats can the scanned files be delivered?",
      answer:
        "Output requirements are agreed for each project. Files can be provided in formats such as TIFF, PDF and PDF/A, with a separate index file such as CSV or Excel, following your specifications.",
    },
    {
      question: "Do you provide indexing and OCR?",
      answer:
        "Yes. Scanned documents can be indexed so files can be retrieved by fields such as name, date, number or category, and OCR can create searchable PDF files or separate text files.",
    },
    {
      question: "Can you help us manage the digitized documents?",
      answer:
        "We offer a Document Management System (DMS) that supports content capture, document and folder searches, search by date and index, full-text searches, and record retention, storage and retrieval policies.",
    },
    {
      question: "How long does a project take and what does it cost?",
      answer:
        "Both depend on the volume and type of documents and the output you need. Send us an enquiry with your requirements to discuss your project and request a quotation.",
    },
  ],
  "data-entry": [
    {
      question: "What kinds of data entry do you handle?",
      answer:
        "Our services include online and offline data entry, document and form data entry, PDF and image data entry, Excel and spreadsheet work, database data entry, invoice and financial data entry, product catalogue entry, survey and questionnaire entry, and data cleaning and validation.",
    },
    {
      question: "Can you enter data from scanned documents, PDFs and images?",
      answer:
        "Yes. PDF and Image Data Entry covers transferring information from PDF files, scanned documents and images into editable digital formats.",
    },
    {
      question: "In what format will we receive the data?",
      answer:
        "The output format is agreed with you at the start, for example a spreadsheet, a database or an online system.",
    },
    {
      question: "Do you check the data for errors?",
      answer:
        "Quality checking is part of our process: entries are reviewed for errors, missing values and inconsistencies. We also offer Data Cleaning and Validation for existing records.",
    },
    {
      question: "How is a data entry project priced?",
      answer:
        "Pricing depends on the volume, the source material and the output you need. Contact us with your requirements to receive a suitable quotation.",
    },
  ],
  "it-equipment": [
    {
      question: "What IT equipment do you offer?",
      answer:
        "We offer desktop computers and laptops, and printers and document scanners, for business and office requirements.",
    },
    {
      question: "Can you help us choose suitable equipment?",
      answer:
        "Yes. We discuss how the equipment will be used and help you shortlist suitable desktops, laptops, printers or document scanners for your workplace.",
    },
    {
      question: "Do you provide servicing for IT equipment?",
      answer:
        "Our desktop and laptop services include IT equipment servicing. Please contact us with details of your equipment and requirements to discuss the support available.",
    },
    {
      question: "Which brands and models do you supply, and at what prices?",
      answer:
        "Product options and prices depend on your requirements. Send us an enquiry and we will share a quotation for the selected equipment.",
    },
  ],
  "civil-works": [
    {
      question: "What types of civil work do you undertake?",
      answer:
        "Our civil work services include building construction, renovation and remodelling, masonry and plastering, flooring and tiling, painting and finishing, waterproofing, plumbing and sanitary works, and false ceiling and partition works.",
    },
    {
      question: "Do you work on existing buildings as well as new construction?",
      answer:
        "Yes. Alongside construction, we carry out renovation and modification work to improve existing buildings and workplace spaces.",
    },
    {
      question: "Will the site be assessed before work starts?",
      answer:
        "Yes. After discussing your requirements, the site is assessed to understand its condition and the scope of work before the work is planned and quoted.",
    },
    {
      question: "How is the cost of a civil work project decided?",
      answer:
        "The cost depends on the scope of work and the site. After the requirement discussion and site assessment, you receive a quotation for the planned work.",
    },
  ],
  "manpower-supply": [
    {
      question: "What kinds of manpower do you supply?",
      answer:
        "We supply skilled, semi-skilled and unskilled or general manpower, as well as technical and maintenance staff, office and administrative staff, data entry and back-office staff, and housekeeping and facility support staff.",
    },
    {
      question: "How does the manpower supply process work?",
      answer:
        "We start by understanding your requirements, then define the roles, select suitable personnel and coordinate their deployment with you, staying in touch as your requirements change.",
    },
    {
      question: "Can you provide staff for short-term or long-term needs?",
      answer:
        "Please contact us with the roles, the number of personnel and the duration you need, and we will discuss your requirements.",
    },
    {
      question: "How do we request manpower?",
      answer:
        "Send an enquiry through the Contact section or WhatsApp with details of the roles and your workplace, and our team will get in touch.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Customer reviews (Document Scanning page)                          */
/* ------------------------------------------------------------------ */

/**
 * Customer reviews on the Document Scanning & Digitization page.
 *
 * Source: the company's Google Business profile, "ASP Information
 * Technologies - Document scanning services" (Hosur). Checked by hand on
 * 18 December 2026: rated 5.0 from 32 reviews. These figures are typed in
 * here, NOT live: re-check the listing and update `rating`, `reviewCount`
 * and `checked` before each deployment, or remove the count if it changes.
 *
 * Quotes are copied word for word from Google reviews on that listing (text
 * only; reviewer names and dates are deliberately not shown). Do not edit
 * their wording and do not add quotes that are not on the listing.
 */
export const customerReviews = {
  heading: "What Our Customers Say",
  text: "Our customers' feedback reflects their experience with our document scanning services.",
  rating: "5.0",
  reviewCount: 32,
  checked: "December 2026",
  sourceLabel: "Google review",
  link: {
    label: "Read all reviews on Google",
    href: "https://share.google/bEbHgFouVU4V53A7N",
  },
  quotes: [
    "Good response and quick service too good job",
    "Good & Quick Response & Perfect scanning.",
    "One of the best document scanning company.",
    "Good, Particularly QC Process.",
  ],
};

/**
 * Homepage "What Our Customers Say" band (moving review cards). It reuses
 * the verified Google excerpts, rating and link in `customerReviews` above;
 * only the interface labels live here.
 */
export const homeReviews = {
  ratedLabel: "Rated 5 out of 5",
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

/**
 * WhatsApp click-to-chat (floating button on every page).
 * The number was confirmed by the company (December 2026): the same as the
 * phone number, in international format with no "+", spaces or punctuation.
 * Each message only pre-fills the chat; the visitor still presses Send.
 */
export const whatsapp = {
  number: "919513332366",
  tooltip: "Chat with us",
  ariaLabel: "Chat with ASP Information Technologies on WhatsApp (opens in a new tab)",
  /** Message for the homepage and any page without its own. */
  defaultMessage: "Hello ASP Information Technologies, I would like to know more about your business services.",
  /** Messages for the service pages, keyed by service id (the page's URL slug). */
  serviceMessages: {
    "document-scanning": "Hello ASP Information Technologies, I am interested in your Document Scanning and Digitization Services.",
    "data-entry": "Hello ASP Information Technologies, I would like to enquire about your Data Entry Services.",
    "it-equipment":
      "Hello ASP Information Technologies, I am interested in Desktop, Laptop, Printer and Document Scanner sales and services.",
    "civil-works": "Hello ASP Information Technologies, I would like to enquire about your Civil Works services.",
    "manpower-supply": "Hello ASP Information Technologies, I would like to know more about your Manpower Supply services.",
  } as Record<string, string>,
};

/** Official click-to-chat link (works with WhatsApp Web on desktops and the app on phones). */
export function whatsappHref(message: string = whatsapp.defaultMessage) {
  return `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** Contact Us page (/contact/): banner text. */
export const contactPage = {
  title: "Contact Us",
  metaDescription:
    "Contact ASP Information Technologies in Hosur: call, send an enquiry or message us on WhatsApp about Document Digitization, Data Entry, IT Equipment, Civil Works and Manpower Supply.",
  eyebrow: "Get in touch",
  heading: "Let's Discuss Your Requirements",
  intro:
    "Have a business requirement or need more information about our services? Get in touch with ASP Information Technologies. Our team will be happy to understand your requirements.",
};

export const contactSection = {
  eyebrow: "Contact Information",
  heading: "Reach us directly",
  formHeading: "Send an enquiry",
  /** Button in the contact panel that jumps to the enquiry form. */
  quoteButton: "Enquire Now",
  /** Labels for the contact panel (interface text, not company claims). */
  callLabel: "Call Now",
  phoneLabel: "Phone",
  whatsappLabel: "WhatsApp",
  whatsappLinkLabel: "Chat with us on WhatsApp",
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
  // Field order here is the order focus moves through on a failed submit.
  fields: {
    name: "Full Name",
    company: "Company Name",
    phone: "Phone Number",
    email: "Email Address",
    service: "Service Required",
    location: "Location",
    message: "Requirement Details",
  },
  submitLabel: "Submit Enquiry",
  sendingLabel: "Sending…",
  servicePlaceholder: "Select a service",
  optionalLabel: "(optional)",
  /** Shown only after the enquiry has actually been delivered. */
  successMessage: "Thank you for contacting ASP Information Technologies. Your enquiry has been received.",
  /**
   * Shown after a valid submit while no delivery service is connected
   * (NEXT_PUBLIC_WEB3FORMS_KEY is not set), so the form never claims an
   * enquiry was received when it was not.
   */
  notConnectedMessage: `Online enquiries are not connected yet, so this message has not been sent. Please call us on ${contact.phone}.`,
  /** Shown when a connected delivery service fails. */
  errorMessage: `Sorry, your enquiry could not be sent. Please try again or call us on ${contact.phone}.`,
  /** Validation messages for each field. */
  errors: {
    name: "Please enter your full name.",
    emailMissing: "Please enter your email address.",
    emailInvalid: "Please enter a valid email address.",
    phoneInvalid: "Please enter a valid phone number (digits, spaces, + and - only).",
    service: "Please select the service you need.",
    message: "Please describe your requirement in at least 10 characters.",
    /** Shown when a field is longer than its limit; {max} becomes the number. */
    tooLong: "Please keep this to {max} characters or fewer.",
  },
  /** Subject line of the enquiry emails; the chosen service is added after it. */
  emailSubject: "New website enquiry",
  /** Sender name shown in the enquiry emails. */
  emailFromName: "ASP Information Technologies website",
  /**
   * Web3Forms access key (https://web3forms.com). Enquiries are emailed to
   * the address the key was created with, so no email address is stored in
   * this code. Web3Forms states the key is safe to be public. Set it in
   * .env.local and on Vercel as NEXT_PUBLIC_WEB3FORMS_KEY.
   */
  accessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
};

/* ------------------------------------------------------------------ */
/* 10. Footer                                                          */
/* ------------------------------------------------------------------ */

export const footer = {
  intro:
    "ASP Information Technologies provides business support services across Document Scanning and Digitization Services, Data Entry, IT Equipment, Civil Works and Manpower Supply.",
  // A fixed year: the site is exported as static files, so a year worked out
  // at build time would only change when the site is rebuilt. Update it each January.
  copyright: "© 2026 ASP Information Technologies. All rights reserved.",
  columns: { navigation: "Navigation", services: "Services", contact: "Contact" },
  backToTop: "Back to top",
  privacy: { label: "Privacy Policy", href: "/privacy-policy/" },
};

/* ------------------------------------------------------------------ */
/* 11. Interface labels (not company information)                       */
/* ------------------------------------------------------------------ */

/** Small labels used by the layout, mostly read out by screen readers. */
export const ui = {
  skipLink: "Skip to content",
  mainNavLabel: "Main",
  homeLinkLabel: `${company.name}, home`,
  openMenu: "Open menu",
  closeMenu: "Close menu",
  /** Alternative text of the logo image (src/assets/brand/asp-logo.png). */
  logo: { alt: company.name },
};
