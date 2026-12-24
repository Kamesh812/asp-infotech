# Project Context — NOVA Studio & ASP Infotechs

Last updated: **18 December 2026**
Purpose: persistent memory for both projects. Treat this file as the source of truth for status, decisions, configs, known issues and next actions. Update it after each completed phase.

---

## Ground rules

- Inspect the current files before changing anything; work in small phases and run checks after each phase.
- Ask before destructive changes, deployments, or pushing to GitHub.
- Never print, copy or commit `.env.local` contents. The Web3Forms key lives only in `D:\Projects\asp-infotech\.env.local`.
- ASP copy must come from the client. Do not invent statistics, testimonials, certifications, clients, email addresses or claims. Mark drafted copy for client approval.
- Preserve ASP hosting paths and services: `/INV/`, `/mail/`, `/mailbox/`, `/atta/`, `at.aspinfotechs.com`, `.well-known`, DNS, SSL and email.
- ASP is a static export for cPanel. There is no Node.js server in production.

---

## Project 1 — NOVA Studio

| Item | Detail |
| --- | --- |
| Local path | `D:\Projects\nova-agency` |
| Stack | Next.js 16 App Router, TypeScript, Tailwind v4, Framer Motion, Lucide |
| Design | Cream/charcoal/orange editorial style; light mode by default with optional dark toggle |
| Live site | https://nova-agency-mauve.vercel.app |
| Repository | https://github.com/Kamesh812/nova-agency |
| Hosting | Vercel |

### Status: complete and deployed

Built sections: Navbar, Hero, Services, Portfolio (6 projects), About, Contact form with validation and a Server Action, Footer. SEO metadata, dark mode, animations and image optimisation are in place. README links were fixed and Lighthouse image/CSS/JS fixes were applied.

### Pending / known issues

- Local `app/favicon.ico` still exists even though the GitHub copy was deleted. Decide whether to keep or remove it.
- No local `.git` repository. The GitHub connector has read access, but writes return `403 Resource not accessible by integration`. The GitHub copy may be incomplete — only top-level files were last confirmed.
- Do not push to GitHub without approval.

---

## Project 2 — ASP Infotechs

| Item | Detail |
| --- | --- |
| Local path | `D:\Projects\asp-infotech` |
| Stack | Next.js 16 App Router, TypeScript, Tailwind v4, Lucide |
| Output | Static export (`output: "export"`, `trailingSlash: true`) to `out/` |
| Live site | https://aspinfotechs.com |
| Hosting | cPanel / Apache, `public_html` |
| Local Git | None (`D:\Projects\asp-infotech\.git` absent) |
| GitHub | `Kamesh812/asp-infotech` — public but incomplete / out of sync; do not push without approval |

### Live state (verified 18 Dec 2026)

The live site is the **rolled-back 9 December build**, build ID `k4mUkXtonO1S1O1gb1tt3`. It still shows:

- old navigation: Home, About Us, Services, Our Process, Industries, Contact Us, Request a Quote;
- the old 5-photo-card services layout with the “Also available” tile and DMS/Data Entry wide cards;
- the old 3-column footer.

The 15 December deployment was rolled back on 16 December. **None of the later local restructure is live.**

Live `.htaccess` fingerprint: `c2cc5cc5ed6cdeeb`. Seven security headers are present, HSTS is `max-age=31536000`, and CAA records exist for Sectigo and Let's Encrypt. SSL expires **28 December 2026** — renew/verify in cPanel before then.

### Local state

The local source contains the newer redesign:

- five service categories and five detail pages under `/our-services/<slug>/`;
- new navigation: Home, About Us, Our Services, Contact, Request a Quote;
- homepage redesign, About Us page, hero version B (centred spotlight);
- final hero heading: “One Company. Multiple Solutions. Trusted Results.” with “Multiple Solutions.” in blue;
- dark `#0B0F14`, brand blue `#0077C8`, accent `#00A8E8`, white / `#F4F6F8` light surfaces;
- WhatsApp floating button to `https://wa.me/919513332366` (verified number +91-9513332366);
- DMS section on the Document Scanning page; “Back to Our Services” moved to the end of each service page.

Latest local build: **18 December 2026, 14:57** — 15 static pages, homepage 187.2 KB. Verified routes: `/`, `/about-us/`, `/our-services/`, `/our-services/civil-works/`, `/data-entry/`, `/document-scanning/`, `/it-equipment/`, `/manpower-supply/`, `404.html`, `robots.txt`, `sitemap.xml`, `opengraph-image`.

### Decisions

- Deploy as a static export to cPanel `public_html`; no Node server.
- Custom image loader; `inlineCss` disabled by default. `ASP_INLINE_CSS=1` builds the comparison version into `out-inline`.
- Web3Forms key only in `.env.local`; key ends `…6cfc7a`. Never hardcode or print it.
- Security headers, HSTS and CAA configured; `.htaccess` source is `deploy/htaccess-for-cpanel.txt`.
- Final navigation, hero version B, colour theme and WhatsApp number as listed above.
- No email address is shown because the client has not confirmed one.

### Completed

- Initial static build deployed, then iterated through logo, security headers, HSTS, CAA, 11 service cards and an IT Equipment footer column.
- 15 December deployment, then rollback to the 9 December build on 16 December.
- Local five-category restructure; removal of Our Process and Industries; multi-page services; homepage redesign; About Us page; hero A/B then final hero B; colour theme; WhatsApp button; DMS section; service-page back link moved to the end.
- **18 December:** removed the `#enquiry` “Request a Quote” button from the Contact Us panel only, and removed the now-unused `ArrowDown` import. Navbar, mobile menu, hero, Why Choose, footer and form were not touched. `npx tsc --noEmit` and `npm run lint` pass; production build succeeds and `out/` was regenerated.

### Pending

- **Deployment approval.** The newer local redesign is not live. Do not deploy until the user approves.
- **Contact-form delivery is unconfirmed.** The user must send a real “TEST” enquiry to `info@aspinfotechs.com` and confirm it arrives.
- **Client approval** for drafted content: Civil Works and Manpower Supply descriptions, plus several service-page descriptions. Also need the client's confirmed public email address.
- **Backups:** there are no backups of `/INV/`, `/atta/`, `/mail/`, `/mailbox/`; JetBackup is unavailable. Back up before any server-side change.
- **Hero image preload check** with a real phone/number is still pending.
- **SSL renewal** before 28 December 2026.
- Optional cleanup of stale files only with approval: `HeroImmersive.tsx`, `Process.tsx`, `ProcessStep.tsx`, `Industries.tsx`, `ItEquipment.tsx`, and a usage check for `DocumentManagement.tsx` / `DmsMockup.tsx`.

### Known issues / risks

- The 15 December deploy left nine page files at permissions `0444`; these were fixed to `0644` during the rollback. Always package changed files with forward-slash paths and `0644` permissions.
- The `out` folder had been partially overwritten by an interrupted copy; it was rebuilt cleanly on 18 December. Rebuild with `npx next build` before previewing or packaging.
- The GitHub repository is incomplete/out of sync and the local project has no Git history. Do not rely on GitHub as a backup.
- The live site is old; do not judge local changes from the live URL.

### Useful commands (run from `D:\Projects\asp-infotech`)

```powershell
npx tsc --noEmit
npm run lint
npm run build
node scripts\serve-out.mjs out 3000
powershell -ExecutionPolicy Bypass -File scripts\verify.ps1
```

`verify.ps1` checks `.env.local`, runs `npm audit`, TypeScript, lint, builds both inline-CSS variants and writes `deploy\verify-report.txt`.

### Deployment checklist (only after approval)

1. Rebuild and verify `out/`.
2. Back up the current live `public_html` (including `/INV/`, `/atta/`, `/mail/`, `/mailbox/` where accessible).
3. Package only changed files with forward-slash paths and `0644` permissions.
4. Upload to cPanel; keep `.htaccess` security headers, HSTS and CAA intact.
5. Verify the homepage, About, all five service pages, 404, form submission, WhatsApp link, redirects, headers and SSL.
6. Confirm the `/INV/`, `/mail/`, `/mailbox/`, `/atta/` and `at.aspinfotechs.com` paths still work.

---

## Session log

### 18 December 2026

- Reviewed both projects against the copied history.
- Confirmed the Contact panel quote button was still present; applied the requested removal and removed the unused `ArrowDown` import.
- `npx tsc --noEmit` — pass; `npm run lint` — pass; `npm run build` — pass (15 static pages).
- Verified the new `out/index.html`: no `ArrowDown` remains; navbar/mobile/hero/Why Choose/footer quote links remain; WhatsApp `wa.me` link present; five service pages and About page generated.
- No deployment performed.
- User chose **hold — review first**. Local preview started at `http://localhost:3000/` (`node scripts\serve-out.mjs out 3000`); contact panel screenshot reviewed. Deployment still awaits explicit approval.

---

## Immediate next actions

1. Show the rebuilt local result and get deployment approval.
2. After approval, follow the deployment checklist above; never deploy without a backup.
3. Chase client sign-off on drafted service copy and the public email address.
4. Send a real “TEST” enquiry and confirm delivery to `info@aspinfotechs.com`.
5. Renew/verify SSL before 28 December 2026.
6. Decide on NOVA `app/favicon.ico` and whether to repair the GitHub copy.
