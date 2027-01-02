# Catholic FastTrack — SEO Backlog

Ordered by expected app downloads per hour of work.

## Shipped / In Progress in Setup PR (2026-12-30)
1. **[SHIPPED IN PR] Fix `main` TypeScript build error + SSR prerendering + real 404 + `llms.txt` + `AppDataDisclosure` email fix**
   - Unblocks Vercel deployments (`src/App.tsx` missing `Navigate`), prerenders static HTML + route-specific `<title>`, `<meta>`, `<link rel="canonical">`, OG tags, JSON-LD, and server `noindex` on `/report-audit` + `404.html` (`vercel.json` `cleanUrls: true`), fixes dead `hello@catholicfasttrack.com` in `AppDataDisclosure.tsx`, fixes `og:image:width`/`height` mismatch (`1024x826`), adds `public/llms.txt`.
2. **[SHIPPED IN PR] Free Interactive Tool: `/autophagy-calculator` ("Catholic Autophagy Fasting Calculator")**
   - Query: `catholic autophagy fasting calculator` / `when does autophagy start`. Works with zero signup, BTB copy + medical/Church disclaimers, linked from Header, Footer, Home (`DayTimeline`/`AppFeatures`), and `/catholic-fasting-rules`.
3. **[SHIPPED IN PR] Pillar Guide: `/catholic-fasting-rules` ("Catholic Fasting Rules for Lent & Fridays")**
   - Query: `catholic fasting rules lent and fridays` / `ash wednesday and good friday fasting rules`. Covers fasting vs abstinence, age limits, exemptions, USCCB Friday note, and how autophagy windows fit alongside Church norms.
4. **[SHIPPED IN PR (2026-12-31)] Comparison Page: `/zero-alternative` ("Catholic Alternative to the Zero Fasting App")**
   - Query: `zero fasting app alternative for catholics`. Fair, sourced, dated (2026-12-31) comparison of Zero vs Catholic FastTrack vs Decrease vs Catholic Fasting, BTB voice, `Article` + `FAQPage` + `BreadcrumbList` JSON-LD, sitemap/llms.txt, 4+ internal links, and social drafts.
5. **[SHIPPED IN PR (2027-01-01)] Expand all 6 thin blog posts (`src/data/blogPosts.ts`) + fix `Footer.tsx` `heading-order`**
   - Expanded all 6 posts (`/blog/autophagy-during-lent`, `/blog/friday-fasting-rhythm`, `/blog/prayer-intention-while-fasting`, `/blog/reading-your-autophagy-timeline`, `/blog/water-rest-during-fast`, `/blog/offering-your-fast`) from ~150–180 words to ~550–700 words each with direct-answer openings, `<h2>` structure, Better Than Benson voice, contextual internal links (`/autophagy-calculator`, `/catholic-fasting-rules`, `/zero-alternative`), medical/Church disclaimers, and `dateModified: 2027-01-01` JSON-LD. Replaced `<h4>` in `Footer.tsx` with `<p className="footer-col-title">` to resolve the `axe-core` `heading-order` warning.

## Next Queue (High Priority)
6. **Comparison Roundup: `/blog/best-catholic-fasting-apps`** — Query: `best catholic fasting app` (Catholic FastTrack vs Catholic Fasting vs Decrease vs LiveTheFast).
7. **Image optimization + true 1200×630 OG image** — Compress `public/images/catholic-hero-bg.png` (2.0 MB -> WebP/compressed < 300 KB), `public/images/blog/*.png` (1.7–2.1 MB each), and `download-devices.png` / `hero-phones.png`; create dedicated `1200x630` share card.

## Blocked on Owner / Infra (Cy / Kevin)
- **Cloudflare `www` -> apex 301 redirect** (`https://www.catholicfasting.com/` returns HTTP 522).
- **Cloudflare AI Crawl Control (`robots.txt`)**: Currently blocks `GPTBot`, `ClaudeBot`, `Google-Extended`, `anthropic-ai`. Review and allow search/AI retrieval crawlers if AI visibility is desired.
- **App Store `/ph/` geo-locale (`src/data/site.ts`)**: Confirm whether to switch `https://apps.apple.com/ph/app/catholic-fasting-tracker/id6759359112` to geo-neutral `/app/...`.
- **Google Search Console access**: Not connected yet; needed to track impressions, clicks, and Page 2 -> Page 1 queries.
