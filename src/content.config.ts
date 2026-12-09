/* ============================================================
   Astro Content Collections — the single source of truth for
   every piece of copy + case data that Pages CMS edits.

   Storage: JSON files under src/content/<collection>/. Every
   bilingual string is a `{ id, en }` object (see `bi`) so the
   two languages travel together and never drift.

   Pages CMS maps these files 1:1 via ./.pages.yml.
   ============================================================ */
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

/* ---- Shared validators ------------------------------------- */

/** A bilingual string, e.g. { id: "Halo", en: "Hello" }. */
const bi = z.object({ id: z.string(), en: z.string() });

/** A bilingual list, e.g. { id: ["a"], en: ["b"] }. */
const biList = z.object({
  id: z.array(z.string()),
  en: z.array(z.string()),
});

/** Mirrors IconName in src/components/common/Icon.astro. */
const icon = z.enum([
  "arrow-left",
  "arrow-right",
  "arrow-up-right",
  "check",
  "chevron-down",
  "chevron-right",
  "close",
  "menu",
  "eye",
  "mail",
  "phone",
  "map-pin",
  "calendar",
  "building",
  "users",
  "spark",
  "target",
  "layers",
  "cube",
  "lightbulb",
  "heart",
  "globe",
  "message",
  "play",
  "pause",
  "send",
  "shield",
  "instagram",
]);

/** Mirrors CaseTag in src/data/portfolio.ts. */
const tag = z.enum([
  "kerja",
  "dpi_strategic_and_production",
  "personal",
  "production",
]);

const stat = z.object({ value: bi, label: bi });
const iconItem = z.object({ icon, name: bi, text: bi });

/* ---- pages ------------------------------------------------
   home · contact · work · editorial. Each file has its own shape,
   so the schema is intentionally loose (the shape varies per page).
   ------------------------------------------------------------ */
const pages = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/pages" }),
  schema: z.any(),
});

/* ---- site --------------------------------------------------
   The copy that appears on every page (footer, header, contact
   details, form labels) and therefore belongs to no single page.
   One file: src/content/site/site.json, edited via Pages CMS →
   “Site copy”. Typed strictly on purpose: this renders on every
   route, so a missing section must fail the build rather than
   quietly render blank.
   ------------------------------------------------------------ */
const footerShape = z.object({
  about: bi,
  exploreTitle: bi,
  servicesTitle: bi,
  contactTitle: bi,
  /** Template — `{year}` is replaced with the build year. */
  copyright: bi,
});

const site = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/site" }),
  schema: z.object({
    /** Brand copy. `name` stays in code: it is the logo wordmark. */
    brand: z.object({ tagline: bi }),
    footer: footerShape,
    /**
     * Header menu. Only the label + order are editorial; the *link* is a
     * route key resolved through src/i18n/ui.ts, so a menu edit can never
     * point at a URL that does not exist. `services` is the dropdown and is
     * filled from the services collection at render time.
     */
    nav: z.object({
      items: z.array(
        z.object({
          route: z.enum(["home", "about", "services", "work", "contact"]),
          label: bi,
        }),
      ),
      cta: bi,
    }),
    /**
     * Real contact details. Not bilingual (an address is an address), so the
     * values sit next to the labels they feed and a change is a single edit.
     * `whatsapp.number` is the international form used to build wa.me links —
     * validated in .pages.yml because a typo there silently kills every lead.
     */
    contact: z.object({
      email: z.string(),
      whatsapp: z.object({ display: z.string(), number: z.string() }),
      instagram: z.object({ handle: z.string(), url: z.string() }),
      /** Opening line of the WhatsApp message, per language. */
      waGreeting: bi,
    }),
    /**
     * Contact-form copy (`ContactForm.astro` + the contact page heading).
     * Option `value`s are internal: a service page deep-links
     * `/kontak?tipe=<value>` to pre-select a type, so labels are free text
     * but values are slugs. `messageLabels` are the prefixes put in front of
     * each line of the WhatsApp message the form composes.
     */
    form: z.object({
      title: bi,
      subtitle: bi,
      intro: bi,
      introCase: bi,
      name: bi,
      namePh: bi,
      org: bi,
      orgPh: bi,
      eventType: bi,
      eventTypeOptions: z.array(z.object({ value: z.string(), label: bi })),
      budget: bi,
      budgetOptions: z.array(z.object({ value: z.string(), label: bi })),
      date: bi,
      datePh: bi,
      message: bi,
      messagePh: bi,
      submit: bi,
      hint: bi,
      direct: bi,
      error: bi,
      messageLabels: z.object({
        org: bi,
        eventType: bi,
        budget: bi,
        date: bi,
        message: bi,
      }),
    }),
    /**
     * Screen-reader labels. `skipToContent` / `openMenu` / `closeMenu` /
     * `langLabel` drive the site shell; the rest are the accessible names of
     * the carousel, the gallery lightbox and the video buttons.
     */
    a11y: z.object({
      langLabel: bi,
      skipToContent: bi,
      openMenu: bi,
      closeMenu: bi,
      heroRegion: bi,
      heroPause: bi,
      heroPlay: bi,
      heroGoto: bi,
      galleryView: bi,
      galleryPrev: bi,
      galleryNext: bi,
      galleryClose: bi,
      playVideo: bi,
    }),
  }),
});

/* ---- services ---------------------------------------------
   One file per sub-brand page. Add a file (via Pages CMS) and the
   page — plus its header/footer nav entry — appears in both locales.
   `key` = file name (write-once), `slug` = per-locale URL segment.
   ------------------------------------------------------------ */
const metaShape = z.object({
  title: z.string(),
  description: z.string(),
});

const services = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/services" }),
  schema: z.object({
    /** Title shown in the Pages CMS list. Identity comes from the file
     *  name (`entry.id`) — see `resolveService()` in src/lib/content.ts. */
    key: z.string(),
    /** Per-locale URL segment: /layanan/<id> · /en/services/<en>.
     *  (Not `slug`: Astro's glob loader reserves that key for entry ids.) */
    url: z.object({ id: z.string(), en: z.string() }),
    /** Header dropdown + footer entry, sorted by `order`. */
    nav: z.object({ label: bi, order: z.number() }),
    /** Related-cases filter. Optional — a new service may match no tag. */
    tag: tag.optional(),
    tipe: z.string(),
    brand: bi,
    /** The two photo slots this page renders (CMS-picked, no code change). */
    media: z.object({
      hero: z.object({ slug: z.string(), key: z.string() }),
      break: z.object({ slug: z.string(), key: z.string() }),
    }),
    meta: z.object({ id: metaShape, en: metaShape }),
    hero: z.object({
      badge: bi,
      titlePre: bi,
      titleMark: bi,
      lead: bi,
      chips: z.array(z.object({ icon, label: bi })),
      cta: bi,
      visualAlt: bi,
    }),
    work: z.object({
      eyebrow: bi,
      title: bi,
      mark: bi,
      lead: bi,
      items: z.array(iconItem),
    }),
    scope: z.object({
      eyebrow: bi,
      title: bi,
      mark: bi,
      lead: bi,
      items: biList,
    }),
    journey: z.object({
      eyebrow: bi,
      title: bi,
      mark: bi,
      steps: z.array(iconItem),
      note: bi,
    }),
    cases: z.object({
      eyebrow: bi,
      title: bi,
      mark: bi,
      lead: bi,
      allLabel: bi,
    }),
    cta: z.object({
      eyebrow: bi,
      title: bi,
      mark: bi,
      lead: bi,
      primary: bi,
    }),
  }),
});

/* ---- cases -------------------------------------------------
   One file per portfolio entry. `image`/`gallery` hold the media
   path the CMS writes (e.g. /media/cases/<slug>/01-cover.jpg);
   src/data/caseMedia.ts resolves those to ImageMetadata.
   ------------------------------------------------------------ */
const cases = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/cases" }),
  schema: z.object({
    /** Real cases open /karya/<slug>; placeholders deep-link to /kontak. */
    slug: z.string().optional(),
    /** Folder name under src/media/cases (real cases only). */
    media: z.string().optional(),
    /** Event date, ISO (YYYY-MM-DD) — drives “newest first” ordering.
     *  Omit when unknown; undated cases sort after dated ones. */
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD")
      .optional(),
    status: z.enum(["real", "placeholder"]),
    /** Real cases only — "mock" until the client approves the copy. */
    copy: z.enum(["mock", "final"]).optional(),
    glyph: z.string(),
    tags: z.array(tag),
    title: bi.optional(),
    client: z.string(),
    location: bi,
    type: bi,
    objective: bi,
    metric: bi,
    visualNeeded: bi.optional(),
    image: z.string().optional(),
    gallery: z.array(z.string()).optional(),
    video: z
      .object({
        youtubeId: z.string().optional(),
        src: z.string().optional(),
        poster: z.string().optional(),
        label: bi,
      })
      .optional(),
    detail: z
      .object({
        dateLabel: bi,
        industry: bi,
        summary: bi,
        whatWeDid: biList,
        highlight: bi.optional(),
      })
      .optional(),
  }),
});

export const collections = { pages, services, cases, site };
