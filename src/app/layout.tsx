import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import { company, ui } from "@/lib/content";
import { headScript } from "@/lib/head-script";
import "./globals.css";

// next/font downloads Roboto at build time and serves it from our own domain:
// no request to Google from the visitor's browser and no layout shift.
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const title = `${company.name} | Document Scanning & Digitization Services`;

// SEO metadata: Next.js turns this into <title>, <meta> and Open Graph tags.
export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: title,
    template: `%s | ${company.name}`,
  },
  description: company.description,
  keywords: [
    "document scanning",
    "document digitization",
    "document indexing",
    "OCR",
    "data entry services",
    "document management system",
    "medical records scanning",
    "large format scanning",
    "Hosur",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: company.name,
    title,
    description: company.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: company.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0f14",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The head script adds a "js" class before React loads, so the class list
    // on <html> can differ from the server HTML on purpose.
    <html lang="en" className={roboto.variable} suppressHydrationWarning>
      <head>
        {/* Before the first paint: enable scroll reveals and start at the top */}
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[4px] focus:bg-brand-strong focus:px-5 focus:py-3 focus:text-white"
        >
          {ui.skipLink}
        </a>
        {children}
      </body>
    </html>
  );
}
