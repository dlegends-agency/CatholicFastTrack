# SEO Log — Catholic FastTrack (`https://catholicfasting.com`)

- **2026-12-30 (Setup PR `seo/autopilot`):**
  - Fixed `tsc -b` error in `src/App.tsx` (replaced unimported `Navigate` with `NotFoundPage`) that had blocked Vercel builds on `main` since PR #1 (`2026-12-23`).
  - Added build-time SSR prerendering (`src/entry-server.tsx`, `src/data/routeHead.ts`, `scripts/prerender.mjs`, `src/main.tsx` hydration) so all 14 live routes + `404.html` ship full server HTML, unique `<title>`, `<meta name="description">`, `<meta name="robots">`, `<link rel="canonical">`, `og:*`, `twitter:*`, and JSON-LD.
  - Updated `vercel.json` (`cleanUrls: true`, removed catch-all rewrite) so unknown URLs serve `404.html` with HTTP 404 instead of soft-404 HTTP 200.
  - Fixed `og:image:width`/`height` mismatch (`1024x826` for default `hero-phones.png`, `1536x1024` for blog covers), fixed `AppDataDisclosure.tsx` dead email (`hello@catholicfasttrack.com` -> `CONTACT_EMAIL`), added `public/llms.txt`, updated `public/sitemap.xml`.
  - Shipped free interactive tool `/autophagy-calculator` (`https://catholicfasting.com/autophagy-calculator`) with zero-signup timeline estimator, prayer intention prompt, Better Than Benson copy, medical/Church disclaimers, `WebApplication` + `FAQPage` + `BreadcrumbList` JSON-LD, and 3+ internal links.
  - Shipped pillar guide `/catholic-fasting-rules` (`https://catholicfasting.com/catholic-fasting-rules`) covering Ash Wednesday, Good Friday, Lenten Fridays, USCCB norms, exemptions, and autophagy alignment, with `Article` + `BreadcrumbList` JSON-LD and 3+ internal links.
