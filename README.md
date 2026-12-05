# ASP Information Technologies — Website

A one-page business website for **ASP Information Technologies**, a document scanning, indexing and document management company in Hosur, Tamil Nadu.

**Tagline:** Innovative Scanning Endless Possibilities

- **Live site:** _add the Vercel address here after deploying_
- **Repository:** _add the GitHub address here_

## Features

- **Nine sections:** Hero, About Us, Our Services, Why Choose Us, Document Scanning Process (all 11 stages), Industries We Serve, Document Management Capabilities, Contact Us and Footer
- **Content in one file:** every piece of text lives in `src/lib/content.ts`, so content can be updated without touching any component
- **Responsive:** designed for phones, tablets and desktops, with a slide-down mobile menu
- **Contact form:** full validation with accessible error messages; ready to send enquiries through a service such as Formspree (see [Environment variables](#environment-variables))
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
npm run build   # production build
npm run start   # run the production build at http://localhost:3000
npm run lint    # check the code with ESLint
```

> To measure performance with Lighthouse, use the production build (`npm run build`, then `npm run start`) in an Incognito window. The development server is deliberately unoptimised and scores much lower.

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values. Both are optional.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The live address, e.g. `https://asp-infotech.vercel.app`. Used for the canonical link, sharing tags, `robots.txt` and `sitemap.xml`. Defaults to `http://localhost:3000`. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Where the contact form sends enquiries, e.g. a [Formspree](https://formspree.io) form URL. Until it is set, the form checks the fields and then says that online enquiries are not connected yet, with the phone number. It never claims an enquiry was received when it was not. |

On Vercel, add these under **Project → Settings → Environment Variables**, then redeploy.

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
├── components/
│   ├── layout/               # Navbar, Footer
│   ├── sections/             # Hero, About, Services, WhyChoose, Process,
│   │                         # Industries, DocumentManagement, Contact (+ parts)
│   └── ui/                   # shared pieces: Container, ButtonLink, SectionHeading,
│                             # Honeycomb, HexIcon, Logo, RevealObserver
├── lib/
│   ├── content.ts            # ALL website text and photo details
│   ├── head-script.ts        # runs before first paint (start at top, enable reveals)
│   └── utils.ts              # small helpers
└── types/index.ts            # shared TypeScript types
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
- **Performance:** the CSS is inlined into the HTML, photos are served as AVIF/WebP at the right size, and the hero photo is preloaded.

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

- [ ] **Logo:** the hexagon mark is a placeholder; replace `src/components/ui/Logo.tsx`, `src/app/icon.svg` and `src/app/favicon.ico` with the official logo
- [ ] **Email address:** add it to `contact` in `src/lib/content.ts` once confirmed
- [ ] **Contact form delivery:** set `NEXT_PUBLIC_FORM_ENDPOINT`
- [ ] **Copyright year:** fixed in `footer.copyright` in `content.ts` (update each January)

## Deployment

Deployed on [Vercel](https://vercel.com): import the GitHub repository, keep the default Next.js settings, add the environment variables above and deploy.
