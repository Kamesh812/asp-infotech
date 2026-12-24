import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import Script from "next/script";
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

const title = company.seoTitle;

/**
 * Chatling AI chat widget (chatling.ai), on every page through this root
 * layout. The chatbot ID is a public widget identifier, not a secret key.
 * next/script adds each script once per page load, even across client-side
 * navigation (the ids keep them unique), and works in the static export.
 *
 * Note for the live site: its Content-Security-Policy (.htaccess) must also
 * allow chatling.ai, or browsers will block the widget there.
 */
const CHATLING_ID = "9366513279";

// SEO metadata: Next.js turns this into <title>, <meta> and Open Graph tags.
export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: title,
    template: `%s | ${company.name}`,
  },
  description: company.seoDescription,
  keywords: [
    "document scanning",
    "document digitization",
    "document indexing",
    "OCR",
    "data entry services",
    "document management system",
    "medical records scanning",
    "large format scanning",
    "IT equipment sales and services",
    "civil works",
    "manpower supply",
    "Hosur",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: company.name,
    title,
    description: company.seoDescription,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: company.seoDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#b6b6c2",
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
      <body className="min-h-dvh" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[4px] focus:bg-brand-strong focus:px-5 focus:py-3 focus:text-white"
        >
          {ui.skipLink}
        </a>
        {children}
        {/* Chatling: the settings first, then the widget once the page is idle */}
        <Script id="chtl-config" strategy="afterInteractive">
          {`window.chtlConfig = { chatbotId: "${CHATLING_ID}" };`}
        </Script>
        <Script id="chtl-script" data-id={CHATLING_ID} src="https://chatling.ai/js/embed.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
