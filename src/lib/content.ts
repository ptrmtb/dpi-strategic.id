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

/** Every service page (any order). */
export async function getServices() {
  return (await getCollection("services")).map((e) => e.data);
}

/** All service pages in nav order (header dropdown + footer). */
export async function getServiceNav() {
  return (await getCollection("services"))
    .map((e) => e.data)
    .sort((a, b) => a.nav.order - b.nav.order);
}

/** One service page by its `key`, or undefined. */
export async function getServiceByKey(key: string) {
  return (await getCollection("services"))
    .map((e) => e.data)
    .find((s) => s.key === key);
}

/** One service page by its per-locale URL segment, or undefined. */
export async function getServiceByUrl(locale: Lang, segment: string) {
  return (await getCollection("services"))
    .map((e) => e.data)
    .find((s) => s.url[locale] === segment);
}

/** One service page by its `key` (throws when missing). */
export async function getService(key: string) {
  const s = await getServiceByKey(key);
  if (!s) throw new Error(`[content] missing service: ${key}`);
  return s;
}

export type ServiceContent = CollectionEntry<"services">["data"];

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
