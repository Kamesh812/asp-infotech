# ASP Information Technologies — Website

A one-page business website for **ASP Information Technologies**, a document scanning, indexing and document management company in Hosur, Tamil Nadu.

**Tagline:** Innovative Scanning Endless Possibilities

- **Live site:** https://aspinfotechs.com (static files on cPanel; see [Deployment](#deployment))
- **Repository:** _add the GitHub address here_

## Features

- **Nine sections:** Hero, About Us, Our Services, Why Choose Us, Document Scanning Process (all 11 stages), Industries We Serve, Document Management Capabilities, Contact Us and Footer
- **Content in one file:** every piece of text lives in `src/lib/content.ts`, so content can be updated without touching any component
- **Responsive:** designed for phones, tablets and desktops, with a slide-down mobile menu
- **Contact form:** full validation with accessible error messages; enquiries are emailed through [Web3Forms](https://web3forms.com), with a hidden spam trap (see [Environment variables](#environment-variables))
- **Tap-to-call:** every phone number is a `tel:` link that opens the dialler on phones
- **Animations in pure CSS:** scroll reveals, a scanner light, floating documents, an animated process timeline, card hover effects, a scroll progress bar. No animation library, and everything switches off for visitors who choose reduced motion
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
│   ├── sections/             # Hero, About, Services, WhyChoose, Process,
│   │                         # Industries, DocumentManagement, Contact (+ parts)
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

All text is in **`src/lib/content.ts`**: company details, navigation, services, the 11 process stages, industries, contact details, form labels and messages, and footer text. Change it there and every section updates.

Rules followed for this client:

- The content comes from the client's own material. No statistics, testimonials, certifications or client names have been added.
- No email address is shown until the client confirms an official one.
- Some services are listed by name only because no descriptions were supplied.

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
| Hero background | [Karthik Swarnkar](https://unsplash.com/photos/grayscale-photo-of-person-using-laptop-computer-z5efRi-S138) |
| Our Process | [Centre for Ageing Better](https://unsplash.com/photos/a-person-holding-a-tablet-q4-N9h6vx8w) |
| Business Document Scanning | [Wesley Tingey](https://unsplash.com/photos/stacks-of-paper-documents-and-file-folders-snNHKZ-mGfE) |
| Large Format Document Scanning | [Sven Mieke](https://unsplash.com/photos/brown-pencil-on-white-printing-paper-fteR0e2BzKo) |
| Medical Records Scanning | [Abdulai Sayni](https://unsplash.com/photos/a-notebook-with-a-stethoscope-on-top-of-it-next-to-a-laptop-u2EjDa_hYJI) |
| Human Resources Scanning | [Maksym Kaharlytskyi](https://unsplash.com/photos/file-cabinet-Q9y3LRuuxmg) |
| Legal Document Scanning | [Jakub Żerdzicki](https://unsplash.com/photos/man-signing-a-document-with-a-pen-QI6NLgN5XnM) |
| Document Management System | [Viktor Talashuk](https://unsplash.com/photos/colorful-ring-binders-on-office-shelves-05HLFQu8bFw) |
| Data Entry Services | [Gorilla ROI Data Connector](https://unsplash.com/photos/hands-typing-on-a-laptop-displaying-a-data-spreadsheet-9fZuqBYlV1w) |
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
