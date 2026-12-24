# ASP Information Technologies — Website

A one-page business website for **ASP Information Technologies**, a document scanning, indexing and document management company in Hosur, Tamil Nadu.

**Tagline:** Innovative Scanning Endless Possibilities

- **Repository:** _add the GitHub address here_

## Features

- **Pages:**
  - Homepage: Hero (with links to the five services), About ASP Infotechs (with Learn More), Our Services (five category cards with View Details), Why Choose ASP Infotechs?, How We Support Your Requirements, a Request a Quote band, Contact (phone, address and enquiry form)
  - `/about-us/`: company introduction, the company profile from the client document, Why Choose Us and an enquiry band
  - `/our-services/`: overview of the five categories, each linking to its own page
  - `/our-services/document-scanning/` (10 scanning services), `/data-entry/` (10 services), `/it-equipment/` (Desktop & Laptop, Printer & Document Scanner sales and services), `/civil-works/` (9 services), `/manpower-supply/` (7 categories)
- **Header (same on every page):** Home, About Us (the About Us page), Our Services, Contact and a Request a Quote button that opens the enquiry form. The overview lives at `/our-services/` because the server's `.htaccess` still redirects the old SitePad address `/services`.
- **Content in one file:** every piece of text lives in `src/lib/content.ts`, so content can be updated without touching any component
- **Responsive:** designed for phones, tablets and desktops, with a slide-down mobile menu
- **Contact form:** full validation with accessible error messages; enquiries are emailed through [Web3Forms](https://web3forms.com), with a hidden spam trap (see [Environment variables](#environment-variables))
- **Tap-to-call:** every phone number is a `tel:` link that opens the dialler on phones
- **Animations in pure CSS:** scroll reveals, a scanner light, floating documents, card hover effects, a scroll progress bar. No animation library, and everything switches off for visitors who choose reduced motion
- **SEO:** page metadata, Open Graph sharing image, `robots.txt`, `sitemap.xml` and favicon
- **Accessible:** one `h1`, a skip link, labelled navigation and form fields, keyboard-friendly menu, text contrast of at least 4.5:1

## Tech stack

| Tool | Version | Used for |
| --- | --- | --- |
| [Next.js](https://nextjs.org) (App Router) | 16.5 | Framework, image optimisation, metadata, prerendering |
| [React](https://react.dev) | 19.3 | UI |
| [TypeScript](https://www.typescriptlang.org) | 5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | 4.3 | Styling, design tokens and CSS animations |
| [Lucide React](https://lucide.dev) | 1.88 | All icons |

Fonts: Roboto, loaded with `next/font`.

## Getting started

Requirements: [Node.js](https://nodejs.org) 20.9 or newer.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other commands:

```bash
npm run build                  # production build: writes the whole site to the out folder
node scripts/serve-out.mjs     # serve the out folder at http://localhost:4000, like the live server
npm run lint                   # check the code with ESLint
```

The site is a static export (`output: "export"`), so `npm run start` does not apply: test the production build with `scripts/serve-out.mjs` instead. It needs no extra packages and mirrors the cPanel setup (real 404 page, gzip, long caching for `/_next/static/`). To serve another folder or port: `node scripts/serve-out.mjs out-inline 4001`.

> To measure performance with Lighthouse, use the production build (`npm run build`, then `node scripts/serve-out.mjs`) in an Incognito window. The development server is deliberately unoptimised and scores much lower.

### Full check before a release (Windows)

```powershell
powershell -ExecutionPolicy Bypass -File scripts\verify.ps1
```

It runs `npm audit`, `npx tsc --noEmit`, `npm run lint` and two production builds, and writes everything to `deploy\verify-report.txt`:

1. a comparison build with inline CSS on, copied to `out-inline` (not for deployment);
2. the deployment build with inline CSS off, in `out`.

The script reads the Web3Forms key from `.env.local` and stops before building if it is missing. It only sets `NEXT_PUBLIC_SITE_URL=https://aspinfotechs.com` there and leaves every other line as it is. Running it rebuilds `out`, so a deployment package made earlier must be made again afterwards.

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values. `.env.local` is ignored by Git, so the values stay on this computer. Both are read at build time and written into the exported files, so rebuild after changing them.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The live address: `https://aspinfotechs.com` (no trailing slash). Used for the canonical link, sharing tags, `robots.txt` and `sitemap.xml`. Defaults to `http://localhost:3000`. |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Access key from [Web3Forms](https://web3forms.com): enter the email address that should receive enquiries there and the key is emailed to you (no signup). Enquiries then arrive at that address; replying to one answers the visitor. The key is safe to be public. Until it is set, the form checks the fields and then says that online enquiries are not connected yet, with the phone number. It never claims an enquiry was received when it was not. |
| `ASP_INLINE_CSS` | Build-time switch, not for `.env.local`. Leave unset for the normal build, which links the stylesheet as a separate file. Set to `1` only for a comparison build with `experimental.inlineCss` on: that copies the 71 KB stylesheet into `index.html` three times (522 KB instead of about 306 KB). |

## Project structure

```
src/
├── app/
│   ├── layout.tsx            # fonts, metadata, skip link
│   ├── page.tsx              # the page, section by section
│   ├── globals.css           # Tailwind theme: colours, animations, scroll reveal
│   ├── opengraph-image.tsx   # sharing image, generated at build time
│   ├── robots.ts, sitemap.ts # SEO files
│   └── icon.svg, favicon.ico # browser tab icons
├── assets/brand/             # the ASP logo: asp-logo.jpg (client's original, unedited),
│                             # asp-logo.png (transparent; used by the sharing image),
│                             # asp-logo.webp (400 px, shown on the site)
├── components/
│   ├── layout/               # Navbar, Footer
│   ├── sections/             # Hero, About, Services, WhyChoose,
│   │                         # DocumentManagement, Contact (+ parts).
│   │                         # Process, ProcessStep, Industries and ItEquipment
│   │                         # are no longer on the page and can be deleted.
│   └── ui/                   # shared pieces: Container, ButtonLink, SectionHeading,
│                             # Honeycomb, HexIcon, Logo, RevealObserver
├── lib/
│   ├── content.ts            # ALL website text and photo details
│   ├── head-script.ts        # runs before first paint (start at top, enable reveals)
│   ├── image-loader.ts       # image sizes for the static export (no image server)
│   └── utils.ts              # small helpers
└── types/index.ts            # shared TypeScript types

scripts/
├── verify.ps1                # audit, type check, lint and both builds -> deploy/verify-report.txt
└── serve-out.mjs             # serves the out folder locally, like the live server

deploy/
├── htaccess-for-cpanel.txt   # the .htaccess for public_html (not inside the deployment zip)
└── SECURITY-CLEANUP-PLAN.md  # findings and plan for the old files on the server
```

## Editing the content

All text is in **`src/lib/content.ts`**: company details, navigation, the five service categories, contact details, form labels and messages, and footer text. Change it there and every section updates.

Rules followed for this client:

- The content comes from the client's own material. No statistics, testimonials, certifications or client names have been added.
- No email address is shown until the client confirms an official one.
- Our Services shows five categories, each with its own page (`next.config.ts` uses `trailingSlash`, so every page is exported as a folder with an `index.html` and needs no server rewrite rules). The service lists on the Data Entry, IT Equipment, Civil Works and Manpower Supply pages are proposals written for the site and must be approved by the company before publication (see the comments in `src/lib/content.ts`). They make no claims about licences, registrations, brands, warranties, staff numbers or past projects; security staff are not offered. The Our Process and Industries sections were removed from the page in December 2026 (their text is still in `content.ts`).

## How it works

- **Server Components by default.** Only three components run in the browser: the navbar (scroll and menu state), the enquiry form, and a small scroll-reveal observer. They receive their text as props, so the site's content is not added to the JavaScript download.
- **Scroll reveals:** one `IntersectionObserver` adds a `data-revealed` attribute when an element with `data-reveal` scrolls into view, and CSS does the animation. Without JavaScript everything is simply visible.
- **Animations:** CSS keyframes in `globals.css`, moved only with `transform` and `opacity` so the graphics card handles them. The scroll progress bar uses a CSS scroll-driven animation.
- **Performance:**
  - The stylesheet is a separate file that browsers keep for a year. It is not inlined: inlining made `index.html` 522 KB instead of about 306 KB (see `ASP_INLINE_CSS` above).
  - Unsplash photos are resized by Unsplash itself (`src/lib/image-loader.ts`) and served as AVIF/WebP at the right size.
  - The hero photo and the logo are preloaded.
  - The logo is a 400 px WebP (30 KB instead of the 186 KB PNG).
  - One Roboto font file is preloaded.

## Image credits

All photos are from [Unsplash](https://unsplash.com) and used under the [Unsplash License](https://unsplash.com/license).

| Used in | Photographer |
| --- | --- |
| Hero background | [Dylan Gillis](https://images.unsplash.com/photo-1517048676732-d65bc937f952) |
| Document Scanning & Digitization Services | [Centre for Ageing Better](https://unsplash.com/photos/a-person-holding-a-tablet-q4-N9h6vx8w) |
| Data Entry Services | [Gorilla ROI Data Connector](https://unsplash.com/photos/hands-typing-on-a-laptop-displaying-a-data-spreadsheet-9fZuqBYlV1w) |
| IT Equipment | [Qi Li](https://unsplash.com/photos/a-desk-with-a-computer-and-printer-on-it-5Tebpx2JEr4) |
| Civil Works | [Wasif Ali](https://unsplash.com/photos/construction-workers-in-hard-hats-and-safety-vests-on-site-fBtNXtM4o3k) |
| Manpower Supply | [Pop & Zebra](https://unsplash.com/photos/a-rack-filled-with-lots-of-yellow-hard-hats-wp81DxKUd1E) |
| Why Choose Us background | [Scott Graham](https://unsplash.com/photos/person-holding-pencil-near-laptop-computer-5fNmWej4tAA) |

Icons: [Lucide](https://lucide.dev) (ISC License).

## Still to confirm with the client

- [x] **Logo:** the official ASP logo is used (`src/assets/brand`, `src/components/ui/Logo.tsx`)
- [ ] **Email address:** add it to `contact` in `src/lib/content.ts` once confirmed
- [x] **Contact form key:** `NEXT_PUBLIC_WEB3FORMS_KEY` is set in `.env.local`
- [ ] **Contact form delivery:** send one real test enquiry from the live site and confirm it arrives at info@aspinfotechs.com
- [ ] **Copyright year:** fixed in `footer.copyright` in `content.ts` (update each January)

## Deployment

The site is hosted as plain files on cPanel (Apache, no Node.js) at `public_html` for aspinfotechs.com.

1. Make sure `.env.local` has both variables, then build: `npm run build` (or run `scripts\verify.ps1`).
2. Test the build locally: `node scripts/serve-out.mjs`, then open http://localhost:4000.
3. Package the **contents** of `out` as a zip:
   - use forward-slash paths, files 0644 and folders 0755;
   - leave out the unused sample SVGs (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`).

   Windows' built-in "Compress-Archive" writes backslash paths that cPanel does not unpack correctly, so don't use it for this.
4. In cPanel File Manager, upload the zip to `public_html` and extract it there.
5. Upload `deploy/htaccess-for-cpanel.txt` as `public_html/.htaccess`, keeping a copy of the previous one.
6. Check the live site, then the other apps under `public_html` (`/INV/`, `/mailbox/`) and the `at.` subdomain.

Do not delete or overwrite the `atta`, `INV`, `mailbox` or `mail` folders in `public_html`: they belong to other applications.

### Service page photos

The cards on the Data Entry, IT Equipment, Civil Works and Manpower Supply pages use these photos, also free under the Unsplash License (every one is served from images.unsplash.com; paid Unsplash+ photos are not). Each was checked by eye for relevance, and none is used twice.

| Card | Photographer | Source |
| --- | --- | --- |
| Data Entry: Online and Offline Data Entry | Glenn Carstens-Peters | [image](https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d) |
| Data Entry: Document and Form Data Entry | Mika Baumeister | [image](https://images.unsplash.com/photo-1631540702177-d2b28aa09fb0) |
| Data Entry: PDF and Image Data Entry | Markus Winkler | [image](https://images.unsplash.com/photo-1586282023639-dbd68e65a9fe) |
| Data Entry: Handwritten Data Entry | Hannah Olinger | [image](https://images.unsplash.com/photo-1517971071642-34a2d3ecc9cd) |
| Data Entry: Excel and Spreadsheet Data Entry | Rodrigo Rodrigues | WOLF Λ R T | [image](https://images.unsplash.com/photo-1762558978967-709b17a00415) |
| Data Entry: Database Creation and Updating | Taylor Vick | [image](https://images.unsplash.com/photo-1558494949-ef010cbdcc31) |
| Data Entry: Invoice and Financial Data Entry | Kelly Sikkema | [image](https://images.unsplash.com/photo-1772588627373-729b0f47e5bb) |
| Data Entry: Product Catalogue Data Entry | CHUTTERSNAP | [image](https://images.unsplash.com/photo-1587293852726-70cdb56c2866) |
| Data Entry: Survey and Questionnaire Data Entry | Zulfugar Karimov | [image](https://images.unsplash.com/photo-1762340275877-32d64414d8aa) |
| Data Entry: Data Cleaning and Validation | Jakub Żerdzicki | [image](https://images.unsplash.com/photo-1768055105012-4c53791b2877) |
| IT Equipment: Desktop & Laptop Sales and Services | Andrey Matveev | [image](https://images.unsplash.com/photo-1705494833979-9377fbdee229) |
| IT Equipment: Printer & Document Scanner Sales and Services | Stanislav Staritsyn | [image](https://images.unsplash.com/photo-1721830834983-f111ad63dbf4) |
| Civil Works: Building Construction and General Civil Works | Tolu Olubode | [image](https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea) |
| Civil Works: Building Repairs and Maintenance | Sasun Bughdaryan | [image](https://images.unsplash.com/photo-1768839725085-829e6ac7ac26) |
| Civil Works: Renovation and Remodelling | Stefan Lehner | [image](https://images.unsplash.com/photo-1634586648651-f1fb9ec10d90) |
| Civil Works: Plastering and Masonry | Gowtham AGM | [image](https://images.unsplash.com/photo-1704005445445-2747074be8ac) |
| Civil Works: Flooring and Tile Work | Renovations Certified | [image](https://images.unsplash.com/photo-1731168273756-e02cae42265b) |
| Civil Works: Painting and Finishing | Theme Photos | [image](https://images.unsplash.com/photo-1562259949-e8e7689d7828) |
| Civil Works: Waterproofing and Leakage Repairs | Ömer Haktan Bulut | [image](https://images.unsplash.com/photo-1674485169641-bcb2bf6f1df9) |
| Civil Works: Plumbing and Sanitary Works | bhagya laxmi | [image](https://images.unsplash.com/photo-1749532125405-70950966b0e5) |
| Civil Works: Interior Partitions and False Ceilings | iKshana Productions | [image](https://images.unsplash.com/photo-1746439307632-cba0f8effbed) |
| Manpower Supply: Skilled Manpower | Rob Lambert | [image](https://images.unsplash.com/photo-1455165814004-1126a7199f9b) |
| Manpower Supply: Semi-Skilled Manpower | Remy Gieling | [image](https://images.unsplash.com/photo-1589793463357-5fb813435467) |
| Manpower Supply: Unskilled and General Workforce | Shubham Verma | [image](https://images.unsplash.com/photo-1577199001468-44c049e7603f) |
| Manpower Supply: Technical and Maintenance Staff | colsan ltda | [image](https://images.unsplash.com/photo-1615774925655-a0e97fc85c14) |
| Manpower Supply: Office and Administrative Staff | Arlington Research | [image](https://images.unsplash.com/photo-1560264280-88b68371db39) |
| Manpower Supply: Data Entry and Back-Office Staff | Mimi Thian | [image](https://images.unsplash.com/photo-1531493731235-b5c309dca387) |
| Manpower Supply: Housekeeping and Facility Support Staff | Ashwini Chaudhary (Monty) | [image](https://images.unsplash.com/photo-1580256081112-e49377338b7f) |

### Homepage notes (December 2026)

- No email address is shown anywhere: the client has not confirmed one. Add it to `src/lib/content.ts` (contact details) once confirmed.
- Why Choose Us uses four general themes with plain descriptions; the earlier six points (including "24/7 Online Support") were retired.
- The Document Management capabilities section (with its dashboard illustration) is no longer on the homepage; it now sits on the Document Scanning & Digitization page, below the ten service cards. The hero's archive mockup (`HeroMockup.tsx`) is unused and can be deleted.
