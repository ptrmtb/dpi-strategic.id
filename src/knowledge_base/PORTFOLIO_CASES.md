# Portfolio — case data

> **Status:** case data lives in **`src/content/cases/*.json`** and is edited
> through **Pages CMS** (guide: [`docs/pages-cms.md`](../../docs/pages-cms.md)).
> This file only records what the portfolio contains and the shape a new case
> must have.

## What ships today

Four documented, real cases — `status: "real"`, each with photos, a gallery and
a detail page at `/karya/<slug>` (`/en/work/<slug>`):

| File                                    | Title                                           | Client                   | Date       | Tags                                |
| --------------------------------------- | ----------------------------------------------- | ------------------------ | ---------- | ----------------------------------- |
| `src/content/cases/fekdi-ifse-2026.json`| FEKDI × IFSE 2026                                | *to confirm*             | 2026-09-24 | `kerja` `production`                |
| `src/content/cases/bfn-2026.json`       | Bulan Fintech Nasional (BFN) 2026                | *to confirm*             | *unknown*  | `kerja` `production`                |
| `src/content/cases/botasupal.json`      | BOTASUPAL Forum, Bank Indonesia Kaltara 2026     | Bank Indonesia Kaltara   | —          | `kerja` `dpi_strategic_and_production` `production` |
| `src/content/cases/afpi-vida.json`      | VIDA × AFPI Lending Day                          | VIDA × AFPI              | —          | `kerja` `production`                |

All four carry `copy: "mock"` — the write-up is stand-in copy until the client
approves it (photos and video are real).

**Still to confirm on the two new ones**

- Commissioning **client** (`client` field) and, for BFN, the **venue/dates**
  and outcome **metric**.
- BFN's media keys `06`–`09` and `11`–`14` are unnamed because those frames
  could not be reviewed when they were imported — rename the files (and the
  matching `gallery` paths) once someone has looked at them.


## The six fictional cases are gone

The six fictional "format example" cases (Verena, Meridian, Sinar, Nordica,
KILAU, Rani & Aga) were deleted from the CMS. Nothing needed extra cleanup: they
had no photo folders and no code referenced them.

Two consequences to keep in mind:

- `/karya` hides its “work-format examples” section while no `status: "placeholder"`
  case exists — it comes back as soon as one is added.
- The `personal` tag currently matches no case, so the Diatoer Personal page's
  related-work band is hidden.

## Adding a case

Use **Portfolio → Add a case** in the CMS (or add a JSON file under
`src/content/cases/`). Fields a real case needs:

| Field | Purpose |
| ----- | ------- |
| `slug` | URL segment → `/karya/<slug>` · `/en/work/<slug>` (lowercase, hyphens) |
| `media` | Folder under `src/media/cases/` holding the photos |
| `status` | `real` (opens a detail page) or `placeholder` (links to the contact form) |
| `copy` | `mock` until the client approves the text, then `final` |
| `glyph` | Fallback tile text when no photo is available |
| `tags` | Which service pages list it under “related work” |
| `title`, `location`, `type`, `objective`, `metric` | Bilingual card copy |
| `image`, `gallery` | CMS media paths, resolved by `src/data/caseMedia.ts` |
| `detail` | Detail-page copy: date, industry, summary, what we did, highlight |

Media lives in `src/media/cases/<media>/` (zero-padded filenames define gallery
order) and is read through `src/data/caseMedia.ts` (`photo()` / `resolveImage()`).
