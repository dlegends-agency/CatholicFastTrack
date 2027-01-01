# SEO Log — Catholic FastTrack (`https://catholicfasting.com`)

- **2026-12-30 (Setup PR `seo/autopilot`):**
  - Fixed `tsc -b` error in `src/App.tsx` (replaced unimported `Navigate` with `NotFoundPage`) that had blocked Vercel builds on `main` since PR #1 (`2026-12-23`).
  - Added build-time SSR prerendering (`src/entry-server.tsx`, `src/data/routeHead.ts`, `scripts/prerender.mjs`, `src/main.tsx` hydration) so all 14 live routes + `404.html` ship full server HTML, unique `<title>`, `<meta name="description">`, `<meta name="robots">`, `<link rel="canonical">`, `og:*`, `twitter:*`, and JSON-LD.
  - Updated `vercel.json` (`cleanUrls: true`, removed catch-all rewrite) so unknown URLs serve `404.html` with HTTP 404 instead of soft-404 HTTP 200.
  - Fixed `og:image:width`/`height` mismatch (`1024x826` for default `hero-phones.png`, `1536x1024` for blog covers), fixed `AppDataDisclosure.tsx` dead email (`hello@catholicfasttrack.com` -> `CONTACT_EMAIL`), added `public/llms.txt`, updated `public/sitemap.xml`.
  - Shipped free interactive tool `/autophagy-calculator` (`https://catholicfasting.com/autophagy-calculator`) with zero-signup timeline estimator, prayer intention prompt, Better Than Benson copy, medical/Church disclaimers, `WebApplication` + `FAQPage` + `BreadcrumbList` JSON-LD, and 3+ internal links.
  - Shipped pillar guide `/catholic-fasting-rules` (`https://catholicfasting.com/catholic-fasting-rules`) covering Ash Wednesday, Good Friday, Lenten Fridays, USCCB norms, exemptions, and autophagy alignment, with `Article` + `BreadcrumbList` JSON-LD and 3+ internal links.
- **2026-12-31 (Daily run on PR #3 `seo/autopilot`):**
  - Crawled all 11 live `sitemap.xml` URLs: all still serve the Aug 2026 empty-root SPA (3,132 bytes) pending PR #3 review/merge; `www.catholicfasting.com` returns HTTP 522; Cloudflare Managed `robots.txt` still blocks `GPTBot`/`ClaudeBot`/`Google-Extended`.
  - Shipped fair comparison page `/zero-alternative` (`https://catholicfasting.com/zero-alternative`) comparing Zero (Free + Zero Plus $9.99/mo or $89.99/yr USD, 4.8/5 across 445K iOS ratings as of 2026-12-31), Catholic FastTrack, Decrease, and Catholic Fasting, with Better Than Benson copy, medical/Church disclaimers, `Article` + `FAQPage` + `BreadcrumbList` JSON-LD, sitemap & `llms.txt` updates, 4+ internal links, and `seo/social/zero-alternative.md`.
  - Refactored `src/components/StoreBadges.tsx` to read `PLAY_STORE_URL` and `APP_STORE_URL` from `src/data/site.ts` instead of duplicating URLs.
