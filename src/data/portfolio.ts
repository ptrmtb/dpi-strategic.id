/* ============================================================
   Portfolio data — v1 PLACEHOLDER case studies.
   ⚠️ Fictional: never present as real client work (see
   knowledge_base/PORTFOLIO_CASES.md). Each case is a slot to
   swap for a real documented project (photo + metric + quote).
   ============================================================ */

import type { Locale } from "../i18n/ui";
import { routes } from "../i18n/ui";

export type CaseTag = "kerja" | "strategic" | "personal" | "production";

export interface PortfolioCase {
  id: string;
  /** Short word used as the branded fallback tile glyph */
  glyph: string;
  tags: CaseTag[];
  client: string;
  location: { id: string; en: string };
  type: { id: string; en: string };
  objective: { id: string; en: string };
  /** Headline metric(s) shown on the card */
  metric: { id: string; en: string };
  /** Internal note: what real photo to source for this slot */
  visualNeeded: { id: string; en: string };
  /** Real image once approved — otherwise renders the branded tile */
  image?: undefined;
}

export const tagLabel: Record<CaseTag, { id: string; en: string }> = {
  kerja: { id: "Kerja", en: "Corporate" },
  strategic: { id: "Strategic", en: "Strategic" },
  personal: { id: "Personal", en: "Personal" },
  production: { id: "Production", en: "Production" },
};

/** Display order: corporate cases first (primary audience). */
export const cases: PortfolioCase[] = [
  {
    id: "verena",
    glyph: "Verena",
    tags: ["kerja", "production"],
    client: "Verena (SaaS)",
    location: { id: "Jakarta", en: "Jakarta" },
    type: { id: "Peluncuran produk", en: "Product launch" },
    objective: {
      id: "Peluncuran yang menjadi mesin prospek: 300+ kontak enterprise berkualitas.",
      en: "A launch that works as a lead engine: 300+ qualified enterprise contacts.",
    },
    metric: {
      id: "300+ tamu · 45 prospek · liputan 3 media",
      en: "300+ guests · 45 leads · 3 outlets coverage",
    },
    visualNeeded: {
      id: "Wide shot panggung + kerumunan di tengah momen.",
      en: "Wide shot, stage + crowd mid-moment.",
    },
  },
  {
    id: "meridian",
    glyph: "Meridian",
    tags: ["kerja", "production"],
    client: "Meridian Capital",
    location: { id: "Jakarta", en: "Jakarta" },
    type: { id: "Summit 2 hari", en: "2-day summit" },
    objective: {
      id: "Memposisikan Meridian sebagai penyelenggara kawasan dan membangun pipeline kemitraan.",
      en: "Position Meridian as the region’s convenor and build a partnership pipeline.",
    },
    metric: {
      id: "1.200 delegasi · 24 pembicara · 8/10 sponsor",
      en: "1,200 delegates · 24 speakers · 8/10 sponsors renewed",
    },
    visualNeeded: {
      id: "Kerumunan lintas 2 hari, hall sponsor, pencahayaan panggung.",
      en: "Crowd over two days, sponsor hall, stage lighting.",
    },
  },
  {
    id: "sinar",
    glyph: "Sinar",
    tags: ["kerja"],
    client: "Sinar Group",
    location: { id: "Kantor pusat + remote", en: "HQ + remote" },
    type: { id: "Acara internal hybrid", en: "Hybrid internal event" },
    objective: {
      id: "Pesan kepemimpinan sampai ke seluruh karyawan — anniversary yang terasa hidup.",
      en: "The leadership message lands and culture gets a genuine beat.",
    },
    metric: {
      id: "2.500 karyawan terjangkau",
      en: "2,500 employees reached",
    },
    visualNeeded: {
      id: "Wide shot panggung HQ + dinding layar remote.",
      en: "Wide HQ stage shot + remote screen wall.",
    },
  },
  {
    id: "nordica",
    glyph: "Nordica",
    tags: ["strategic", "kerja", "production"],
    client: "Nordica (wellness)",
    location: { id: "Jakarta", en: "Jakarta" },
    type: { id: "Market entry + peluncuran", en: "Market entry + launch" },
    objective: {
      id: "Masuk dengan aman: kejelasan regulasi, visibilitas pemerintah, dan peluncuran yang membuktikan brand.",
      en: "Enter safely and credibly: regulatory clarity, government visibility, and a launch that proves the brand.",
    },
    metric: {
      id: "3 briefing G2B · 12 meeting distributor",
      en: "3 G2B briefings · 12 distributor meetings",
    },
    visualNeeded: {
      id: "Meeting delegasi + panggung peluncuran — dari entry sampai showtime.",
      en: "Delegation meeting + launch stage — one partner from entry to showtime.",
    },
  },
  {
    id: "kilau",
    glyph: "KILAU",
    tags: ["kerja", "production"],
    client: "KILAU (fashion)",
    location: { id: "4 kota", en: "4 cities" },
    type: { id: "Roadshow multi-kota", en: "Multi-city roadshow" },
    objective: {
      id: "Kesadaran nasional dan penjualan terukur di empat kota dengan satu anggaran tur.",
      en: "National awareness and measurable sales across four cities on one touring budget.",
    },
    metric: {
      id: "4 kota · 22 ribu pengunjung",
      en: "4 cities · 22k visitors",
    },
    visualNeeded: {
      id: "Build booth + kerumunan di tiap kota — bukti cerita fabrikasi in-house.",
      en: "Booth build + crowd at each stop — shows the in-house fabrication cost story.",
    },
  },
  {
    id: "rani-aga",
    glyph: "Rani & Aga",
    tags: ["personal", "production"],
    client: "Rani & Aga",
    location: { id: "Bandung", en: "Bandung" },
    type: { id: "Pernikahan", en: "Wedding" },
    objective: {
      id: "Akhir pekan tanpa stres untuk pasangan dan 400 tamu — satu tim menggantikan kekacauan multi-vendor.",
      en: "A flawless, stress-free weekend for the couple and 400 guests — one accountable team.",
    },
    metric: {
      id: "400 tamu · 1 tim (6 vendor → 1)",
      en: "400 guests · one team (6 vendors → 1)",
    },
    visualNeeded: {
      id: "Panggung seremonial + kerumunan golden hour — bukti emosional Diatoer Personal.",
      en: "Ceremony stage + golden-hour crowd — the emotional proof for Diatoer Personal.",
    },
  },
];

export function caseByTag(tag: CaseTag): PortfolioCase[] {
  return cases.filter((c) => c.tags.includes(tag));
}

/**
 * Deep-link from a case card to /kontak with the case pre-filled.
 * The human client name is carried in the query (the contact form
 * interpolates it into its WhatsApp greeting).
 */
export function caseLink(locale: Locale, c: PortfolioCase): string {
  return `${routes[locale].contact}?case=${encodeURIComponent(c.client)}`;
}

export function caseLabels(locale: Locale): { tag: CaseTag; label: string }[] {
  return (Object.keys(tagLabel) as CaseTag[]).map((t) => ({
    tag: t,
    label: tagLabel[t][locale],
  }));
}

/** Landing grid shows all 6 (corporate-first is the file order). */
export function showcaseCases(): PortfolioCase[] {
  return cases;
}
