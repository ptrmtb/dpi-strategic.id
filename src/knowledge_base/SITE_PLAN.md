# Site Plan — dpi-strategic.id v1

> Status: PLAN ONLY (nothing built yet). Inputs: `RESEARCH.md` (structure, copy, visual), `TARGET_MARKET.md` (market→CTA map), `PORTFOLIO_CASES.md` (portfolio status).
>
> ⚠️ **Partly superseded — trust the code, not this file.** The site shipped and
> then changed: the portfolio hub is **`/karya`** (not `/portofolio`), it lists
> **only documented real cases** (the six fictional placeholders were deleted),
> the “segmented CTA” band and the work-format example list are **not rendered**,
> and all copy now lives in `src/content/` (Pages CMS) rather than in this plan.
> See [`docs/pages-cms.md`](../../docs/pages-cms.md) for the current model.

## Decisions locked

- **Primary audience:** Market C — corporate event planners (Diatoer Kerja). Hero + primary CTA target them.
- **Language:** Bilingual, **Indonesian-primary**. Default routes = Bahasa Indonesia at root; English under `/en/` (for Market A foreign entrants).
- **Visual:** blue + yellow, playful-professional. Palette, type, motion rules in `RESEARCH.md` Part 6. Logos in `/public` (yellow wordmark for dark bg; navy-on-amber for light bg).
- **Proof strategy:** placeholder cases + SEEK process + stat placeholders. Testimonials/Clients reserved, empty.

## Locale / routing model (Astro i18n)

- `astro.config.mjs`: `i18n: { defaultLocale: 'id', locales: ['id', 'en'], routing: { prefixDefaultLocale: false } }` → ID at root, EN at `/en/...`
- Shared layouts + a translations dictionary (`src/i18n/ui.ts` pattern); copy per locale lives side-by-side so nothing drifts.
- Language switcher in header preserves the current page (ID ↔ EN route mapping is 1:1).

## Pages (7 unique templates × 2 locales)

| #   | ID route (root)   | EN route               | Purpose                                                                   | Key sections                                                                                                                                                      |
| --- | ----------------- | ---------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `/`               | `/en/`                 | THE landing page — full narrative for Market C, segmented paths for A/B/D | Hero + stat strip · About · Services (4 pillars) · SEEK process · Why Choose Us · Portfolio grid (6 cases) · Segmented CTA cards · FAQ · Final CTA + contact form |
| 2   | `/acara-korporat` | `/en/corporate-events` | Diatoer Kerja service page (primary market deep-dive)                     | Hero · problem ("5 vendors → 1 team") · scope of work · high-performance framing · SEEK tie-in · relevant cases · CTA "Rencanakan acara Anda"                     |
| 3   | `/market-entry`   | `/en/market-entry`     | DPI Strategic service page (Markets A + B)                                | Hero · 5 features (intelligence, G2B, stakeholder, mission mgmt, strategic event design) · entry journey timeline · Nordica case · CTA "Konsultasi market entry"  |
| 4   | `/acara-pribadi`  | `/en/personal-events`  | Diatoer Personal (Market D)                                               | Hero (emotional tone) · single-team vs multi-vendor · journey · wedding case · CTA "Wujudkan acara impian"                                                        |
| 5   | `/produksi`       | `/en/production`       | Diatoer Production (add-on/capability)                                    | 4 capabilities (fabrication, AV, workshop, creative studio) · "why in-house saves money" · KILAU case · CTA "Minta penawaran produksi"                            |
| 6   | `/portofolio`     | `/en/portfolio`        | Work hub — filterable grid (All/Kerja/Strategic/Personal/Production)      | Grid of 6 placeholder cards, corporate first; cards link to `/kontak` with case prefilled                                                                         |
| 7   | `/kontak`         | `/en/contact`          | Conversion page                                                           | Form (name, org, event type, budget range, date, message) + contact info + segmented expectations ("what happens after you send")                                 |

- **About** stays inside the landing page (no separate `/tentang` in v1) — keeps the site lean.
- Case **detail pages** ship for real cases at `/portofolio/<slug>` (+ `/en/portfolio/<slug>`), built from `status:"real"` entries in `src/data/portfolio.ts`. Placeholder cards still deep-link to `/kontak`.

## Component inventory (shared across pages)

`Header` (nav + lang switcher + CTA) · `Footer` (nav, sub-brands, socials, legal) · `Hero` · `StatStrip` · `ServiceCard`/`ServicePillars` · `SeekTimeline` (4 steps) · `WhyUsGrid` · `PortfolioCard` + `PortfolioGrid` (client-side filter) · `SegmentedCTA` (the 4 audience cards) · `FAQAccordion` · `ContactForm` · `SectionHeading` (eyebrow + title pattern) · `Button` (yellow primary / blue secondary / ghost)

## Build order (suggested phases)

1. **Foundations:** design tokens (colors/type/spacing from Part 6), global CSS, fonts, AOS init, Header/Footer, i18n scaffolding.
2. **Landing page** (all 10 sections) — the core deliverable, ID first then EN.
3. **`/kontak` + form** (works standalone, no backend — mailto/WhatsApp fallback v1).
4. **`/portofolio` hub** (reuses grid + filter).
5. **4 service pages** (one template, four content sets).
6. Polish: SEO/meta per locale, OG images, favicon, performance pass.

## Open questions before build

- Transparent/vector logo (both files are JPG with baked backgrounds) + sub-brand logos — do they exist?
- Contact email / WhatsApp number / socials for footer + form destination. Answer: bd@dpi-strategic.id and 081218966916 for WhatsApp number, the IG is @diatoerproject.id
- ~~Real stat-band numbers~~ — resolved: the "Events delivered" figure was dropped rather than shipped as a `+__` placeholder. The band now carries two stats (1 accountable team · 4 service lines); a real count can be added again via Pages CMS.
- Form backend preference: email-only (mailto/Formspree), WhatsApp deep-link, or proper endpoint later? Answer: WhatsApp deep-link

## IA v2 — media-first rebuild (2026)

The site moved from a single "SaaS-style" landing page to a classic multi-page,
media-first structure: full-screen heroes, parallax photo bands, editorial work
chapters, and a highlighted event film.

| Page                   | ID                        | EN                              |
| ---------------------- | ------------------------- | ------------------------------- |
| Home                   | `/`                       | `/en/`                          |
| Work                   | `/karya`                  | `/en/work`                      |
| Case detail            | `/karya/[slug]`           | `/en/work/[slug]`               |
| Service — Corporate    | `/layanan/acara-korporat` | `/en/services/corporate-events` |
| Service — Market entry | `/layanan/market-entry`   | `/en/services/market-entry`     |
| Service — Personal     | `/layanan/acara-pribadi`  | `/en/services/personal-events`  |
| Service — Production   | `/layanan/produksi`       | `/en/services/production`       |
| About                  | `/tentang`                | `/en/about`                     |
| Contact                | `/kontak`                 | `/en/contact`                   |

- Nav: Home · Services (dropdown → the 4 child pages) · Work · About · Contact.
- Legacy URLs 301-redirect via `public/_redirects`.
- Layout primitives: `shell` (full-bleed, wide max), `band` (tall rhythm),
  `MediaHero`, `ParallaxImage`, `PhotoStrip`, `FilmBand`; overlay header
  (`site-header` turns solid on scroll). Parallax + AOS scripts in `BaseLayout.astro`.
- Event photos are reused across hero, bands, services, work chapters and the
  photo strip; the single reel is showcased on the home page and the case page.

### Video hosting (2026)

The event highlight reel is hosted on **YouTube (unlisted)** and embedded through a
click-to-load `youtube-nocookie.com` facade (`src/components/media/YouTubeLite.astro`),
so no third-party JS or cookies load until the visitor presses play. The local
`highlight.mp4` was removed because Cloudflare's static-asset limit is **25 MiB per file**.
The poster stays local (`public/media/cases/botasupal/highlight-poster.jpg`).
Swap the video by changing `video.youtubeId` in `src/data/portfolio.ts` — no redeploy needed.
