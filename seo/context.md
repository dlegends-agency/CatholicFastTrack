# Catholic FastTrack — SEO Context (`https://catholicfasting.com`)

Built 2026-12-30 from `dlegends-agency/CatholicFastTrack` (`origin/main` `6e84bd6`) and live site inspection.

## 1. Product & Brand
- **Brand name:** Catholic FastTrack (`CatholicFastTrack`) (`src/data/site.ts`)
- **Domain:** `https://catholicfasting.com` (`src/data/site.ts`)
- **Contact email:** `team@digitallegendsagency.com` (`src/data/site.ts` — note: `hello@catholicfasttrack.com` in `AppDataDisclosure.tsx` and live Aug 2026 build points to a domain with no MX/A/NS records; fixed in this PR)
- **App stores:**
  - Google Play (`com.digitallegends.catholicautophagy`): `https://play.google.com/store/apps/details?id=com.digitallegends.catholicautophagy` (`src/data/site.ts`)
  - Apple App Store (`id6759359112`): `https://apps.apple.com/ph/app/catholic-fasting-tracker/id6759359112` (`src/data/site.ts` — uses `/ph/` storefront; flagged for geo-neutral review)
- **Social:** `https://www.facebook.com/catholicfasttrack` (`src/data/site.ts`)
- **Pricing / Monetization:** Free download on iOS and Android (`src/data/faqs.ts`). Optional subscriptions/purchases managed via RevenueCat and Apple/Google (`src/components/AppDataDisclosure.tsx`); exact tier prices are inside the app/stores, not listed on the website.

## 2. Target Buyer & Pain
- **Primary audience:** Practicing Catholics (and Catholics returning to fasting) who want to keep Lent, Friday abstinence, and intentional fasts without burning out or breaking promises alone.
- **Secondary audience:** Catholics curious about intermittent fasting and cellular autophagy who feel out of place in secular diet/weight-loss apps.
- **Core differentiator:** Combines liturgical rhythm (Lent, Fridays) and prayer intentions with personalized autophagy timeline estimates (`src/components/WhyUs.tsx`, `src/components/AppFeatures.tsx`).

## 3. Verified App Features (`src/components/AppFeatures.tsx`, `src/components/DayTimeline.tsx`, `src/components/AppDataDisclosure.tsx`)
- **Fasting Tracker:** Track Lent, Fridays, and custom fasting windows with timers and streaks.
- **Autophagy Calculator:** Personalized estimate using profile details (fasting hours, age, weight, height, gender, activity level, fasting experience) + Gemini 2.5 Flash AI tips.
- **Autophagy Timeline (educational estimates):**
  - `0 – 12 h`: Glucose Burn
  - `12 – 16 h`: Ketosis Start
  - `18 – 24 h`: Autophagy Active
  - `36 – 48 h`: Deep Autophagy
- **Spiritual Intention:** Attach each fast to a prayer intention.
- **Schedule Generator:** Plans from `12:12` to `20:4`.
- **Hydration Tracker:** Daily water goals tailored to body and duration.
- **Church Finder & Calendar:** Google Places/Directions church finder (with location permission) and optional device calendar events (`src/components/AppDataDisclosure.tsx`).
- **Backend / Stack:** Own backend on Render (`render.com`), Google/Apple Sign-In, Firebase Cloud Messaging push reminders, Gmail API verification/reset emails, RevenueCat, Google Gemini 2.5 Flash, Meta CAPI & SDK (`src/components/AppDataDisclosure.tsx`).

## 4. Legal, Medical & Church Disclaimers (`src/pages/TermsConditionsPage.tsx`, `src/data/faqs.ts`)
- Autophagy timelines and calculator outputs are **educational estimates, not medical advice**. Users should consult a doctor, especially if pregnant, nursing, managing chronic illness, or fasting beyond normal routines.
- The app is a **personal companion** and does not replace pastoral guidance, diocesan norms, or Catholic Church teaching.
- Cookie consent gate (`index.html` + `src/components/CookieBanner.tsx`): Consent Mode v2 blocks GA4 (`G-3KH0RMRLN4`) and Meta Pixel (`1528433822371641`) until Accept. Cloudflare Web Analytics (`8f7985eaaae248269729839a85b18e58`) runs in `index.html`.

## 5. Competitors (verified 2026-12-30)
- **catholicfasting.app** (`seo/competitors/catholicfasting-app.xml`, 5 URLs): Catholic Church calendar & fasting/abstinence rules; no autophagy timeline/calculator.
- **decreaseapp.com** (404 sitemap): Catholic/Orthodox ascetic fasting categories (food, social media, coffee, etc.); no autophagy focus.
- **livethefast.com** (`seo/competitors/livethefast.xml`, 50+ URLs): Broad Catholic spiritual formation (prayer, reconciliation, liturgical calendar, OCIA articles, `/fasting-tracker`); no autophagy calculator.
- **zerolongevity.com** (`seo/competitors/zerolongevity-pages.xml`): Secular intermittent fasting timer & metabolic zones; no Catholic prayer or liturgical rhythm.
- **Simple / Fastic / BodyFast:** Secular weight-loss & intermittent fasting trackers.

## 6. Baseline Technical Issues Found 2026-12-30
1. **Broken `main` build:** `origin/main` (`6e84bd6`) fails `tsc -b` (`src/App.tsx:23` missing `Navigate`), blocking Vercel deploys since PR #1 (`2026-12-23`). Live `https://catholicfasting.com` still serves the Aug 2026 build (`hello@catholicfasttrack.com`, un-gated GA4/Meta Pixel).
2. **Client-only SPA:** All 11 routes return identical 2,769-byte HTML (`<div id="root"></div>`) with homepage `<title>`, no server body content, no route canonical/OG/JSON-LD, no server `noindex` on `/report-audit`, and HTTP 200 soft-404 on unknown URLs (`vercel.json` catch-all rewrite).
3. **`www` subdomain broken:** `https://www.catholicfasting.com/` returns HTTP `522` (Cloudflare origin timeout; needs Cloudflare redirect rule to apex).
4. **AI bots blocked in live `robots.txt`:** Cloudflare Managed Content prepends `Disallow: /` for `GPTBot`, `ClaudeBot`, `Google-Extended`, `anthropic-ai`, `meta-externalagent`, etc.
5. **Thin blog & missing money/tool pages:** 6 blog posts in `src/data/blogPosts.ts` are ~150–180 words each; no interactive `/autophagy-calculator` or `/catholic-fasting-rules` pillar page exists on the site.
6. **Heavy/mismatched media:** `public/images/catholic-hero-bg.png` is 2.0 MB (`1536x1024`); `hero-phones.png` is `1024x826` while `PageMeta` declared `1200x630`.
