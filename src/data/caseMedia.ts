/* ============================================================
   Case media manifest — real event photography.

   Files live in src/media/cases/<slug>/ and Astro's asset
   pipeline reads them here as ImageMetadata, so <Image> emits
   responsive, optimized output. Gallery order = filename order
   (zero-padded: 01-, 02-, …). Add/remove a file and this stays
   in sync automatically.
   ============================================================ */

import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>(
  "../media/cases/**/*.{jpg,jpeg,png,webp}",
  { eager: true },
);

const entries = Object.entries(files)
  .map(([path, mod]) => ({ path, meta: mod.default }))
  .sort((a, b) => a.path.localeCompare(b.path));

/** slug → images, in filename order. */
const bySlug: Record<string, ImageMetadata[]> = {};
/** slug → short key → image (key = filename minus "NN-" prefix/extension).
 *  Lookups strip the prefix, so "04-talkshow-wide" also matches. */
const keyBySlug: Record<string, Record<string, ImageMetadata>> = {};
/** CMS media path ("/media/cases/…") → image, for collection-driven cases. */
const byPath: Record<string, ImageMetadata> = {};

for (const { path, meta } of entries) {
  const parts = path.split("/");
  const slug = parts.at(-2);
  const file = parts.at(-1) ?? "";
  if (!slug) continue;
  (bySlug[slug] ??= []).push(meta);
  const key = file.replace(/\.[^.]+$/, "").replace(/^\d+-/, "");
  (keyBySlug[slug] ??= {})[key] = meta;
  // "../media/cases/<slug>/<file>" → "/media/cases/<slug>/<file>"
  byPath[path.replace(/^\.\.\//, "/")] = meta;
}

/**
 * Resolve a CMS media path (e.g. "/media/cases/botasupal/01-cover.jpg")
 * to its optimized ImageMetadata — the `output` path Pages CMS writes
 * into the content files, mapped back to the file under src/media.
 */
export function resolveImage(publicPath?: string): ImageMetadata | undefined {
  if (!publicPath) return undefined;
  const key = publicPath.startsWith("/") ? publicPath : `/${publicPath}`;
  return byPath[key];
}

/** All gallery images for a case, in filename order. */
export function getCaseImages(slug: string): ImageMetadata[] {
  return bySlug[slug] ?? [];
}

/** The first image (01-…) doubles as the card cover. */
export function getCaseCover(slug: string): ImageMetadata | undefined {
  return bySlug[slug]?.[0];
}

/**
 * One photo by short key, e.g. getCaseImage("afpi-vida", "talkshow-wide").
 * The zero-padded gallery-order prefix is optional — "04-talkshow-wide"
 * resolves to the same file — so a prefixed key can never silently fall
 * through to the case cover. A miss is reported in dev instead.
 */
export function getCaseImage(
  slug: string,
  key: string,
): ImageMetadata | undefined {
  const hit = keyBySlug[slug]?.[key.replace(/^\d+-/, "")];
  if (!hit && import.meta.env.DEV) {
    console.warn(
      `[caseMedia] no photo "${key}" in "${slug}" — check the key or the filename.`,
    );
  }
  return hit;
}

/** Every case photo, in case then filename order (strips / collage). */
export function allCaseImages(): ImageMetadata[] {
  return entries.map((e) => e.meta);
}

/** A CMS photo slot — pick a case (folder) and optionally a photo key. */
export type PhotoSlot = { slug?: string; key?: string };

/**
 * Resolve an editor-picked slot: case + photo key → that photo, key empty →
 * the case cover, nothing picked → undefined (the caller falls back to the
 * newest case, so a section is never empty).
 */
export function slotPhoto(slot?: PhotoSlot): ImageMetadata | undefined {
  if (!slot?.slug) return undefined;
  return photo(slot.slug, slot.key ?? "");
}

/** Photo by key, falling back to the case cover so a slot is never empty. */
export function photo(
  slug: string,
  key: string,
): ImageMetadata | undefined {
  return getCaseImage(slug, key) ?? getCaseCover(slug);
}
