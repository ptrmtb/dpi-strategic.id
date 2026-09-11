/* ============================================================
   Content accessors — one async boundary for the whole site.

   Components/pages call these instead of importing copy modules.
   Shapes are identical to the old src/copy/* modules, so the
   rendering code stays unchanged apart from an `await`.
   ============================================================ */
import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import type { Locale } from "../i18n/ui";

export type Lang = Locale;
export type Bi<T> = Record<"id" | "en", T>;

/** Read one language out of a bilingual pair. */
export function pick<T>(pair: Bi<T>, locale: Lang): T {
  return pair[locale];
}

type PageId = "home" | "contact" | "work" | "editorial";

/** A single page's copy (home · contact · work · editorial). */
export async function getPage(id: PageId) {
  const entry = await getEntry("pages", id);
  if (!entry) throw new Error(`[content] missing page: ${id}`);
  return entry.data;
}

/** All four sub-brand service pages. */
export async function getServices() {
  return (await getCollection("services")).map((e) => e.data);
}

/** One service page by its content id (corporate · market-entry · …). */
export async function getService(id: string) {
  const entry = await getEntry("services", id);
  if (!entry) throw new Error(`[content] missing service: ${id}`);
  return entry.data;
}

export type ServiceContent = CollectionEntry<"services">["data"];
export type ServiceKey =
  | "corporate"
  | "market-entry"
  | "personal"
  | "production";

/** Every portfolio case, in content order. */
export async function getCases() {
  return (await getCollection("cases")).map((e) => e.data);
}

/** Documented, real cases only (those with a detail page). */
export async function getRealCases() {
  return (await getCollection("cases"))
    .filter((e) => e.data.status === "real")
    .map((e) => e.data);
}
