# Placeholder Case Studies — v1 Website Content

> ⚠️ **All cases below are FICTIONAL placeholders** created to design and build the site.
> They must NEVER be presented to visitors as real client work.
> Each one is a template slot: swap in a real documented project (photos + metric + quote) before launch.

## Why placeholders?

Real projects exist but are not yet documented with approved photos, numbers, or client quotes (see `RESEARCH.md` Part 1). To keep design work moving, we created 6 fictional cases that exercise the group's full range. They also prove the "events as business instruments" narrative with a measurable outcome per case.

## Case template (fields every real case must eventually fill)

| Field             | Purpose                                                                                              |
| ----------------- | ---------------------------------------------------------------------------------------------------- |
| Case title        | Catchy but professional, e.g. "Meridian Capital Summit 2026"                                         |
| Tags              | Kerja · Strategic · Personal · Production (sub-brand filter)                                         |
| Type              | product launch / conference & summit / internal event / market entry / activation tour / celebration |
| Client + industry | name (industry)                                                                                      |
| Location & date   | city + date/season                                                                                   |
| Objective         | the business outcome the event must produce (ties to SEEK)                                           |
| What we did       | 3–5 bullets grounded in REAL capabilities (in-house fabrication, AV, SEEK, G2B…)                     |
| Result            | one headline metric — placeholder numbers marked `[UPDATE]`                                          |
| Visual needed     | exact photo to shoot/source for the card                                                             |

## The 6 placeholder cases

### 1. Verena — "Nusantara Launch Night"

- **Tags:** Kerja · Production
- **Type:** Flagship product launch
- **Client:** Verena _(fictional)_ — global SaaS brand entering Indonesia's enterprise market
- **Location/date:** Jakarta — `[UPDATE]`
- **Objective:** Turn the launch into a lead engine — 300+ qualified enterprise contacts and tier-1 business-media coverage, not just a show.
- **What we did:** SEEK workshop to lock the business goal first; concept & creative direction; custom stage fabricated in-house; full lighting + AV; invitation & VIP guest journey; lead-capture protocol at every touchpoint; launch film + next-day content package from the in-house creative studio.
- **Result:** `[300+]` guests · `[45]` qualified leads · coverage in `[3]` tier-1 outlets
- **Visual needed:** wide shot, stage + crowd mid-moment.

### 2. "Meridian Capital Summit 2026"

- **Tags:** Kerja · Production
- **Type:** Two-day industry summit
- **Client:** Meridian Capital _(fictional)_ — Indonesian financial group
- **Location/date:** Jakarta — `[UPDATE]`
- **Objective:** Position Meridian as the region's convenor and generate a partnership pipeline.
- **What we did:** Venue & full logistics; two-day production; sponsor village booths fabricated in-house; speaker & breakout-room management; live-stream + hybrid remote rooms; day-two recap film.
- **Result:** `[1,200]` delegates · `[24]` speakers · `[8/10]` sponsors renewed
- **Visual needed:** crowd over two days, sponsor hall, stage lighting.

### 3. "Sinar Group 30th Anniversary Townhall"

- **Tags:** Kerja
- **Type:** Internal / culture event (hybrid)
- **Client:** Sinar Group _(fictional)_ — Indonesian conglomerate
- **Location/date:** HQ + remote — `[UPDATE]`
- **Objective:** Leadership message lands and culture gets a genuine beat — not a boring anniversary.
- **What we did:** Hybrid AV (HQ + remote participation); set & backdrop built in-house; segment and agenda design; internal comms kit; event film.
- **Result:** `[2,500]` employees reached · internal NPS `[+X]` `[UPDATE]`
- **Visual needed:** wide HQ stage shot + remote screen wall.

### 4. "Nordica — Indonesia Entry Program"

- **Tags:** Strategic · Kerja · Production
- **Type:** Market entry + launch activation
- **Client:** Nordica _(fictional)_ — Nordic wellness brand entering Indonesia
- **Location/date:** Jakarta — `[UPDATE]`
- **Objective:** Enter safely and credibly: regulatory clarity, government visibility, a distributor shortlist, and a launch that proves the brand.
- **What we did:** Market intelligence & landscape report (DPI Strategic); government-relations roadmap; stakeholder mapping; mission management (delegations, meetings, sequencing); launch activation delivered end-to-end with in-house production.
- **Result:** `[3]` G2B briefings · `[12]` distributor meetings · 1 launch, `[0]` hiccups
- **Visual needed:** delegation meeting + launch stage. Shows the group's flagship story: one partner from entry to showtime.

### 5. "KILAU — 4-City Pop-up Roadshow"

- **Tags:** Kerja · Production
- **Type:** Multi-city retail activation
- **Client:** KILAU _(fictional)_ — fast-growing local fashion label
- **Location/date:** `[4]` cities — `[UPDATE]`
- **Objective:** National awareness and measurable sales across four cities on one touring budget.
- **What we did:** Modular booth system designed once and fabricated in-house → built 1x, reused 4x; tour production & local crews; sound/AV; city-specific content drops from the creative studio.
- **Result:** `[4]` cities · `[22k]` visitors · `[+X]%` sales uplift `[UPDATE]`
- **Visual needed:** booth build + crowd at each stop; shows the in-house fabrication cost story.

### 6. "Rani & Aga — Garden Wedding, Bandung"

- **Tags:** Personal · Production
- **Type:** Private celebration (wedding)
- **Client:** Rani & Aga _(fictional)_
- **Location/date:** Bandung — `[UPDATE]`
- **Objective:** A flawless, stress-free weekend for the couple and `[400]` guests — one accountable team replacing the usual multi-vendor chaos.
- **What we did:** Single-team coordination end-to-end; concept, styling & decor; stage/structure fabrication; lighting & sound; guest journey; day-of direction.
- **Result:** `[400]` guests · one team (6 vendors → 1) · zero day-of failures
- **Visual needed:** ceremony stage + golden-hour crowd; the emotional proof for Diatoer Personal.

## Real cases (added 2026)

Two real projects now ship with their own media and a detail page. Their **write-up copy is still
pending client approval**, so `copy: "mock"` marks stand-in text in `src/data/portfolio.ts` — swap
the `objective` / `metric` / `detail` fields for the approved copy when it arrives. Photos and video
are real.

| Case | Title | Client | Tags | Assets |
| ---- | ----- | ------ | ---- | ------ |
| `botasupal` | Forum BOTASUPAL Bank Indonesia Kaltara 2026 | Bank Indonesia Kaltara | `kerja` `strategic` `production` | 16 photos + highlight reel (`public/media/cases/botasupal/highlight.mp4`) |
| `afpi-vida` | VIDA × AFPI Lending Day | VIDA × AFPI | `kerja` `production` | 9 photos |

Media lives in `src/media/cases/<slug>/` (zero-padded filenames = gallery order) and is read through
`src/data/caseMedia.ts`. Real cases carry `status: "real"`, get a **Real work** badge, and open a
detail page. The 6 fictional cases below keep `status: "placeholder"` and still link to `/kontak`.

## Portfolio UI rules (v2)

- **Filter tabs:** All · Corporate (Kerja) · Strategic · Personal · Production
- **Card anatomy:** photo · type chip · case title (falls back to client) · one-line objective · one headline metric
- **Status badge:** real cases show a "Real work" badge; placeholders keep the branded `BrandTile` fallback
- **Sort:** real work first, then corporate placeholders — primary audience is corporate event planners
- **Links:** real cases → `/portofolio/<slug>` (+ `/en/portfolio/<slug>`); placeholders → `/contact`?case=…
- **Detail page (real cases):** hero cover · meta (date/industry/location/client) · overview · what we did · result · highlight video · photo gallery with lightbox · contact CTA
- **AOS:** stagger card fade-up on scroll (already installed)
