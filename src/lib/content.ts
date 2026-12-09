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

/** Copy shared by every page (footer, brand, …). */
export type SiteContent = CollectionEntry<"site">["data"];

/**
 * The site-wide copy — the footer today, more chrome later.
 * One file (`src/content/site/site.json`), edited via Pages CMS.
 */
export async function getSite(): Promise<SiteContent> {
  const entry = await getEntry("site", "site");
  if (!entry)
    throw new Error("[content] missing site copy: src/content/site/site.json");
  return entry.data;
}

/** A service page's copy (the entry `data`). */
export type ServiceContent = CollectionEntry<"services">["data"];

/** A service page plus its identity — the content file name. */
export type ServiceEntry = ServiceContent & { id: string };

/** Every service entry, tagged with its file name (`market-entry`, …). */
async function getServiceEntries(): Promise<ServiceEntry[]> {
  return (await getCollection("services")).map((e) => ({ ...e.data, id: e.id }));
}

/** Every service page (any order). */
export async function getServices() {
  return getServiceEntries();
}

/** All service pages in nav order (header dropdown + footer + home cards). */
export async function getServiceNav() {
  return (await getServiceEntries()).sort(
    (a, b) => a.nav.order - b.nav.order,
  );
}

/**
 * Resolve a service reference written in copy (home cards, …) to its entry.
 *
 * Identity is the file name (`entry.id`), which Pages CMS never rewrites —
 * `key` is only the list title an editor may rename. The URL segments are
 * matched too, so a reference keeps working if the file is ever renamed.
 * Case- and whitespace-insensitive.
 */
export function resolveService(
  services: ServiceEntry[],
  ref: string,
): ServiceEntry | undefined {
  const want = ref.trim().toLowerCase();
  return services.find((s) =>
    [s.id, s.key, s.url.id, s.url.en].some((v) => v.toLowerCase() === want),
  );
}

/** One service page by file name, `key`, or URL segment; undefined if none. */
export async function getServiceByKey(ref: string) {
  return resolveService(await getServices(), ref);
}

/** One service page by its per-locale URL segment, or undefined. */
export async function getServiceByUrl(locale: Lang, segment: string) {
  return (await getServices()).find((s) => s.url[locale] === segment);
}

/** One service page by its file name / `key` (throws when missing). */
export async function getService(ref: string) {
  const s = await getServiceByKey(ref);
  if (!s) throw new Error(`[content] missing service: ${ref}`);
  return s;
}

/** Every portfolio case, in content order. */
export async function getCases() {
  return (await getCollection("cases")).map((e) => e.data).sort(byDateDesc);
}

/** Newest first; cases without a `date` keep their content order after them. */
function byDateDesc<T extends { date?: string }>(a: T, b: T) {
  const da = a.date ? Date.parse(a.date) : 0;
  const db = b.date ? Date.parse(b.date) : 0;
  return db - da;
}

/** Documented, real cases only (those with a detail page), newest first. */
export async function getRealCases() {
  return (await getCollection("cases"))
    .filter((e) => e.data.status === "real")
    .map((e) => e.data)
    .sort(byDateDesc);
}
