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

/** slug → images, sorted by original path (= filename order). */
const bySlug: Record<string, ImageMetadata[]> = {};

for (const [path, mod] of Object.entries(files).sort(([a], [b]) =>
  a.localeCompare(b),
)) {
  const slug = path.split("/").at(-2);
  if (!slug) continue;
  (bySlug[slug] ??= []).push(mod.default);
}

/** All gallery images for a case, in filename order. */
export function getCaseImages(slug: string): ImageMetadata[] {
  return bySlug[slug] ?? [];
}

/** The first image (01-…) doubles as the card cover. */
export function getCaseCover(slug: string): ImageMetadata | undefined {
  return bySlug[slug]?.[0];
}
