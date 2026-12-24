# Security cleanup plan — aspinfotechs.com (public_html)

Prepared 8 Dec 2026 from a read-only check of what anyone can download
from https://aspinfotechs.com. Updated the same day (14:30 IST) with what
has been done since. Each open step still needs approval before it is
carried out.

## Status

| Step | Status |
| --- | --- |
| 1. Quarantine three leftover files | **Done** 8 Dec 2026, 14:02 IST; verified 14:06 IST |
| 2. Directory listings | **Ready**: `Options -Indexes` tested on this host and added to `deploy/htaccess-for-cpanel.txt`; takes effect when that file is uploaded at deployment |
| 3. Retire the old SitePad files | **Approved approach**, carried out only at deployment (deployment not yet approved) |
| Other findings (INV files, PHP 5.6) | Reported only; not in scope |

## 1. Three leftover files — done

| File | What it was | Before | After |
| --- | --- | --- | --- |
| `/asp_cpanel_website.zip` | An old upload package (`index.html` and `README.txt`), 6,360 bytes | 200 (downloadable) | 404 |
| `/README.txt` | cPanel upload instructions, 1,066 bytes | 200 | 404 |
| `/phpinfo.php` | An empty PHP file (0 bytes); a well-known attack target name | 200 | 404 |

- All three were **moved** (not deleted) to `/home/aspinfot/quarantine-2026-12-08/`. That folder is outside `public_html` (permissions 0700), and the files keep their sizes and permissions.
- Verified afterwards:
  - the SitePad homepage still loads (200);
  - the `/INV/` login, the `/mailbox/` webmail and the `https://at.aspinfotechs.com/` login still load;
  - `.htaccess`, `.user.ini`, `php.ini` and the PHP version (ea-php56) are unchanged;
  - nothing changed inside `atta`, `INV`, `mailbox` or `mail`.

**Undo:** move the three files from `quarantine-2026-12-08` back to `public_html`.
**Later:** the quarantine folder can be deleted after a week with no issues, with approval.

## 2. Directory listings — ready, applied at deployment

- **Finding:** folders without an index page (`/COPYRIGHT/`, `/audio/`, `/blog/`, `/fonts/`, `/images/`, `/img/`, `/js/`, `/sitepad-data/`, `/videos/`, …) list every file inside.
- **Test (8 Dec 2026, about 14:35 IST):**
  1. A throwaway folder `public_html/zz-options-test-2026-12-08/` with one text file showed "Index of …" (200).
  2. With a one-line `.htaccess` (`Options -Indexes`) in that folder, the listing disappeared and the text file was still served. There was no error 500, so the host allows this line.
  3. The test folder was then moved to the account's trash. `public_html` was back to its original 31 entries, and the homepage, `/INV/`, `/mailbox/` and `/mail/` were checked afterwards (all 200).
- **Fix:** `Options -Indexes` is now in `deploy/htaccess-for-cpanel.txt`. It covers everything under `public_html`, including `atta`, `INV`, `mail` and `mailbox`: a folder with no index page will answer 403 instead of listing its files.

## 3. Retiring the old SitePad website — at deployment

**Correction to the first version of this plan:** the "unknown SitePad export files" timestamped 7 Dec 2026, 8:37–8:43 PM IST (15:07–15:13 UTC) match the time the old site was restored from `old-website-backup-2026-12-07.zip` that evening. They are the old site's own files, not new uploads. `contact.php` (17,437 bytes) is most likely SitePad's contact form handler; it leaves with the rest of SitePad below.

The deployment zip only adds files (it overwrites `index.html` and `sitemap.xml`), so the old pages would otherwise stay online. Approved approach: at deployment, **move** the SitePad files to `/home/aspinfot/sitepad-retired-2026-12-08/` (outside `public_html`), so they can be moved back.

| Move out of `public_html` | Keep in `public_html` |
| --- | --- |
| Files: `about.html`, `blog.html`, `contact.html`, `contact.php`, `feed.html`, `home.html`, `index.php`, `index.html` (old, 17,808 bytes), `LICENSE.txt`, `sitemap.xml` (old) | `.well-known` (SSL certificate renewal) |
| Folders: `aspinfotechs.com` (empty), `audio`, `blog`, `COPYRIGHT`, `css`, `font-awesome`, `fonts`, `images`, `img`, `js`, `sitepad-data`, `videos` | `atta`, `INV`, `mail`, `mailbox`, `.user.ini`, `php.ini`, `error_log` |
| `.htaccess` is replaced by `deploy/htaccess-for-cpanel.txt` (the old one is saved as `/home/aspinfot/htaccess-old-sitepad.txt`) | |

- **Checked (read-only):** the `/INV/` login page, `/mailbox/` and `/mail/` (a second RainLoop webmail) load only their own files. None of them uses the SitePad folders above.
- **Old addresses:** SitePad's `/about/`, `/services/`, `/contact/`, `/blog/` and `/feed/` (and the `.html` pages) get permanent (301) redirects to the matching section of the new one-page site, on the main domain only. The rules are in `deploy/htaccess-for-cpanel.txt`.

**Undo for the whole switch:**
1. Put `htaccess-old-sitepad.txt` back as `public_html/.htaccess`.
2. Move the files from `sitepad-retired-2026-12-08` back to `public_html`.
3. Remove the new site's files: `index.html`, `index.txt`, `404.html`, `_not-found*`, `__next.*`, `_next/`, `favicon.ico`, `icon.svg`, `opengraph-image`, `robots.txt`, `sitemap.xml`.

`/home/aspinfot/old-website-backup-2026-12-07.zip` is a second fallback.

## 4. Other findings (reported only — outside the approved scope)

| Finding | Detail | Suggested follow-up |
| --- | --- | --- |
| Invoice app source code downloadable | `/INV/RTS-INV.zip` (4.9 MB), `/INV/README.md`, `/INV/README.txt`, `/INV/.gitignore`, `/INV/testmarker.txt` all return 200 | Ask whoever maintains the INV app to move the zip and docs out of the web folder. The zip may contain the app's source and default configuration |
| Old PHP version | The account's default PHP is 5.6 (no security updates since 2019) | Upgrade with the hosting provider after testing INV and webmail (not to be changed yet) |
| No account backups | JetBackup is not available to this account and cPanel lists no backups; `atta`, `INV`, `mail` and `mailbox` have no backup copy | Ask HostingRaja whether server-side backups exist, or make a copy before any change that touches those folders |
| Already safe | `.env`, `.git`, `.htaccess`, `.user.ini`, `php.ini`, `error_log`, `mailbox/data`, `INV/config`, `INV/storage`, and both backup zips (stored outside `public_html`) all return 404 | — |
