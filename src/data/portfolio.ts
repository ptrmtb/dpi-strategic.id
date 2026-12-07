/* ============================================================
   Portfolio helpers.

   The case data itself lives in the `cases` content collection
   (src/content/cases/*.json, edited via Pages CMS). This module
   keeps the shared labels, links and types the UI needs — it no
   longer holds any case data.

   • status:"real"        → documented client work (real photos,
                            detail page at /karya/<slug>)
   • status:"placeholder" → fictional design template (links to the
                            contact form; none ship today — see
                            knowledge_base/PORTFOLIO_CASES.md);
                            never present as real client work.
   Real cases whose write-up is still pending client approval
   carry copy:"mock" — the on-page text is a stand-in to swap.
   ============================================================ */

import type { CollectionEntry } from "astro:content";
import type { Locale } from "../i18n/ui";
import { caseDetailRoute, routes } from "../i18n/ui";

export type CaseTag =
  | "kerja"
  | "dpi_strategic_and_production"
  | "personal"
  | "production";
export type CaseStatus = "real" | "placeholder";
/** Copy approval state for a real case ("mock" = stand-in text). */
export type CopyStatus = "mock" | "final";

/**
 * The shape of one entry in the `cases` collection. `image`/`gallery`
 * are CMS media paths — resolve them with `resolveImage()` from
 * src/data/caseMedia.ts before handing them to <Image>.
 */
export type PortfolioCase = CollectionEntry<"cases">["data"];

export const tagLabel: Record<CaseTag, { id: string; en: string }> = {
  kerja: { id: "Kerja", en: "Corporate" },
  dpi_strategic_and_production: {
    id: "DPI Strategic & DPI Production",
    en: "DPI Strategic & DPI Production",
  },
  personal: { id: "Personal", en: "Personal" },
  production: { id: "Production", en: "Production" },
};

/** Card badge text — distinguishes documented work from design templates. */
export const caseBadge: Record<CaseStatus, { id: string; en: string }> = {
  real: { id: "Karya nyata", en: "Real work" },
  placeholder: { id: "Contoh format", en: "Format example" },
};

/**
 * Deep-link from a placeholder card to /kontak with the case
 * pre-filled. The human client name is carried in the query (the
 * contact form interpolates it into its WhatsApp greeting).
 */
export function caseLink(locale: Locale, c: PortfolioCase): string {
  return `${routes[locale].contact}?case=${encodeURIComponent(c.client)}`;
}

/** Real cases open their detail page; placeholders open a chat. */
export function caseHref(locale: Locale, c: PortfolioCase): string {
  return c.slug ? caseDetailRoute(locale, c.slug) : caseLink(locale, c);
}

export function caseLabels(locale: Locale): { tag: CaseTag; label: string }[] {
  return (Object.keys(tagLabel) as CaseTag[]).map((t) => ({
    tag: t,
    label: tagLabel[t][locale],
  }));
}
