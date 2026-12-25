# Masjid Al Madinah — Upper Darby Islamic Center

A complete, fast, accessible website for **Masjid Al Madinah (Upper Darby Islamic Center)**, 201 S 69th Street, Upper Darby, PA 19082 — rebuilt from every page of [masjidalmadinah.org](https://masjidalmadinah.org/).

- **Live site:** https://masjid-al-madinah.vercel.app
- **Repo:** https://github.com/nemesiseditzx/masjid-al-madinah
- **Design:** Starloom design system (`sage-ivory` palette, emerald → gold spectrum), Inter + Amiri self-hosted.
- **Stack:** zero-dependency Node static generator → plain HTML/CSS/JS. No npm dependencies, no trackers.
- **Motion:** GSAP 3.13 + ScrollTrigger + Lenis, self-hosted in `assets/vendor/` — preloader, word-split headline, scroll progress bar, pinned horizontal photo film, count-up stats, tilt/spotlight cards, magnetic buttons, hero parallax, cross-page View Transitions. Fully disabled under `prefers-reduced-motion`.

## Pages (17 + 404)

| Route | What it covers |
|---|---|
| `/` | Hero, live prayer widget, 9 masjid activities, 6 services, donate band, events, Qur’an playlists, gallery, map |
| `/prayer-times/` | Live daily timetable (calculated in the browser), Jumu’ah & iqamah schedule, method notes, FAQ |
| `/about/` | Full history, milestones timeline, founding brothers, 2018 committee, objectives, president’s message |
| `/services/` | Daily prayers, classes, marriage/Nikah, youth & family, funeral services, improvement project |
| `/education/` | Sunday School, After School Maktab, online adult Qur’an class, weekly classes |
| `/programs/` | Hub for all programmes |
| `/dawah/` | Dawah & outreach objectives, purposes, projects, tours, playlists, recommended videos |
| `/new-muslims/` | WhyIslam, Embrace Reverts, local organiser, conversion & marriage certificate downloads |
| `/share-with-ummah/` | Certificates, pamphlets, prayer guide, Google Drive folder, secured documents |
| `/community/` | Youth programme, Bangladesh embassy forms, voter registration, archives |
| `/events/` | Event history (2018–2022) and upcoming-sessions notice |
| `/ramadan/` | Ramadan calendar, fidya & kaffara guidance, charities, archived iftar/sahoor provider table |
| `/articles/` | Article of the Month index |
| `/articles/last-sermon/` | The Last Sermon — full text |
| `/articles/shaban/` | Sha’ban: Merits, Do’s and Don’ts — Mufti Taqi Usmani, full text |
| `/donate/` | PayPal ($50–$5000 / any amount), check or money order, Qur’an & hadith on giving |
| `/contact/` | Address, phone, email, WhatsApp, Facebook, map, quick answers |

## Features

- **Live prayer times** — calculated client-side with ISNA (Fajr 15°, Isha 15°) + Hanafi Asr and the masjid’s precaution offsets (+1 Fajr, +6 Zuhr, +1 Asr, +3 Maghrib, +1 Isha). Reproduces the masjid’s published table for 25 Dec 2026 **exactly** (Fajr 6:00 / Sunrise 7:21 / Zuhr 12:07 / Asr 3:02 / Maghrib 4:44 / Isha 6:03) — see `tests/site.test.mjs`.
- **Next-iqamah countdown**, Gregorian + Hijri date (tabular Islamic calendar, matching the masjid), updates every second.
- **Light / dark theme** toggle (remembers choice, respects `prefers-color-scheme`).
- **Gallery lightbox** using native `<dialog>`.
- **SEO** — per-page title/description, canonical, Open Graph, `Mosque` JSON-LD, sitemap.xml, robots.txt, web manifest.
- **Accessibility** — skip link, landmarks, single `<h1>`, keyboard-operable disclosures and lightbox, visible focus rings, WCAG AA contrast, reduced-motion support. axe-core (WCAG 2.1 A/AA + best practice) reports **0 violations**.
- **Performance** — self-hosted subset fonts, local optimised images (2.9 MB total), lazy loading, zero npm dependencies (GSAP/ScrollTrigger/Lenis are vendored locally).
- **Motion layer** — `assets/css/motion.css` + `assets/js/motion.js`; every animation is progressive enhancement (`html.mm-motion`), nothing is hidden if JS fails.

## Structure

```
build.mjs              generator: pages → dist/
server.mjs             zero-dependency preview server (port 4173)
lib/prayer-times.mjs   prayer-time + Hijri calculator (Node + browser)
data/content.mjs       all site copy and facts (from masjidalmadinah.org)
data/articles.mjs      article body text
src/layout.mjs         <head>, header, footer, JSON-LD, lightbox shell
src/ui.mjs             icons, logo mark, buttons, section heads
src/components.mjs     prayer widget, PayPal amounts, quote blocks, FAQ
src/pages/*.mjs        one module per page
assets/css/starloom.css  Starloom base stylesheet (house style)
assets/css/site.css    mosque design layer (.mm-* classes)
assets/js/site.js      theme toggle, mobile nav, prayer widget + dial, lightbox
assets/js/motion.js    GSAP + ScrollTrigger + Lenis motion layer
assets/css/motion.css  motion styles: hero v2, marquee, film, loader, transitions
assets/vendor/         gsap.min.js, ScrollTrigger.min.js, lenis.min.js (local)
assets/img|fonts       optimised images, Inter + Amiri woff2
tests/site.test.mjs    build + content + link + prayer-math tests
```

## Commands

```bash
npm run build     # build dist/
npm run dev       # preview http://127.0.0.1:4173
npm test          # 10 tests: build, head/structure, links, prayer math, sitemap, articles
SITE_URL=https://example.org npm run build   # set canonical / OG origin
```

## Deploy

Vercel project settings are in `vercel.json` (`buildCommand: node build.mjs`, `outputDirectory: dist`). Any static host works — the `dist/` folder is self-contained.

```bash
npx vercel deploy --prod --yes
```

## Content & credits

- All text, addresses, dates, names, PDF/form links and photos come from [masjidalmadinah.org](https://masjidalmadinah.org/) (captured 25 December 2026). Nothing about the masjid was invented.
- Prayer time calculation matches the masjid’s published table; the “how it is calculated” section on `/prayer-times/` explains the method openly.
- Some links point to documents that stay on the masjid’s original site (secured documents, PDFs, the Google Drive folder) — the original files are linked rather than copied where they are dynamic.
- Site design & build: **Badhon EditzX**.


## Editing the site without a developer — `/admin/`

Sign in at **https://masjid-al-madinah.vercel.app/admin/** (password set on first delivery; change it from the panel).

- **Alerts & announcements** — banner under the header on every page (`info` / `important` / `urgent`, optional link + end date, Show switch)
- **Prayer calculation** — ihtiyat minutes added to Fajr / Sunrise / Zuhr / Asr / Maghrib / Isha
- **Iqamah times** — Fajr, Zuhr, Asr, Isha + “Maghrib — minutes after adhan”
- **Jumu’ah** — Bayan and Arabic Khutbah times

How it works: the panel saves through `POST /api/admin/content`, which validates the input,
commits `data/site.json` to the GitHub repo with a fine-grained token stored only in Vercel env vars,
and the public `GET /api/content` endpoint serves the sanitised copy (the admin hash never leaves the server).
`assets/js/site.js` applies it on every page load: prayer calculations, iqamah times, Jumu’ah text and alert banners.
A rebuild is optional — `node build.mjs` also bakes `data/site.json` in so the static HTML matches.

Security: scrypt password hash (stored in `data/site.json › _admin`, stripped from every API response),
HMAC-signed HttpOnly + Secure + SameSite=Strict session cookie (8 h), login rate limit (6 tries / 10 min),
custom-header CSRF guard + same-origin check, strict input validation + length limits, no HTML in user text,
CSP and security headers in `vercel.json`, `noindex` on `/admin`.

Env vars (Vercel → Project → Settings → Environment Variables): `GITHUB_TOKEN` (contents:write on the repo),
`SESSION_SECRET` (64-char random), optional `GITHUB_REPO` / `GITHUB_BRANCH` / `VERCEL_DEPLOY_HOOK`.
