/* ============================================================
   Portfolio data.
   • status:"real"        → documented client work (real photos,
                            detail page at /portofolio/<slug>).
   • status:"placeholder" → fictional design template (see
                            knowledge_base/PORTFOLIO_CASES.md);
                            never present as real client work.
   Real cases whose write-up is still pending client approval
   carry copy:"mock" — the on-page text is a stand-in to swap.
   ============================================================ */

import type { ImageMetadata } from "astro";
import type { Locale } from "../i18n/ui";
import { routes, caseDetailRoute } from "../i18n/ui";
import { getCaseCover, getCaseImages } from "./caseMedia";

export type CaseTag = "kerja" | "strategic" | "personal" | "production";
export type CaseStatus = "real" | "placeholder";
/** Copy approval state for a real case ("mock" = stand-in text). */
export type CopyStatus = "mock" | "final";

export interface CaseVideo {
  /** YouTube video ID (unlisted) — rendered via a click-to-load facade. */
  youtubeId?: string;
  /** Direct video URL (alternative host, e.g. Cloudflare R2). */
  src?: string;
  poster?: ImageMetadata | string;
  label: { id: string; en: string };
}

/** Long-form content, rendered on the case-detail page only. */
export interface CaseDetail {
  dateLabel: { id: string; en: string };
  industry: { id: string; en: string };
  summary: { id: string; en: string };
  whatWeDid: { id: string; en: string[] };
  highlight?: { id: string; en: string };
}

export interface PortfolioCase {
  id: string;
  /** Real cases live at /karya/<slug>; placeholders deep-link to /kontak. */
  slug?: string;
  /** Folder name under src/media/cases (real cases only), e.g. "botasupal". */
  media?: string;
  status: CaseStatus;
  /** Real cases only — "mock" until the client approves the final text. */
  copy?: CopyStatus;
  /** Short word used as the branded fallback tile glyph */
  glyph: string;
  tags: CaseTag[];
  /** Catchy/professional case name (falls back to the client name) */
  title?: { id: string; en: string };
  client: string;
  location: { id: string; en: string };
  type: { id: string; en: string };
  objective: { id: string; en: string };
  /** Headline metric(s) shown on the card */
  metric: { id: string; en: string };
  /** Internal note: what real photo to source for this slot */
  visualNeeded?: { id: string; en: string };
  /** Real image once approved — otherwise renders the branded tile */
  image?: ImageMetadata;
  /** Detail-page gallery, in filename order */
  gallery?: ImageMetadata[];
  video?: CaseVideo;
  /** Long-form detail-page content (real cases) */
  detail?: CaseDetail;
}

export const tagLabel: Record<CaseTag, { id: string; en: string }> = {
  kerja: { id: "Kerja", en: "Corporate" },
  strategic: { id: "Strategic", en: "Strategic" },
  personal: { id: "Personal", en: "Personal" },
  production: { id: "Production", en: "Production" },
};

/** Card badge text — distinguishes documented work from design templates. */
export const caseBadge: Record<CaseStatus, { id: string; en: string }> = {
  real: { id: "Karya nyata", en: "Real work" },
  placeholder: { id: "Contoh format", en: "Format example" },
};

/** Display order: real work first, then corporate placeholders. */
export const cases: PortfolioCase[] = [
  /* ----------------------------------------------------------
     REAL CASE — Forum BOTASUPAL · Bank Indonesia Kaltara 2026
     ⚠️ copy:"mock" — the write-up below is stand-in text to be
     swapped for the client-approved copy. Photos + video are real.
     ---------------------------------------------------------- */
  {
    id: "botasupal",
    slug: "forum-botasupal-kaltara-2026",
    media: "botasupal",
    status: "real",
    copy: "mock",
    glyph: "BOTASUPAL",
    tags: ["kerja", "strategic", "production"],
    title: {
      id: "Forum BOTASUPAL Bank Indonesia Kaltara 2026",
      en: "BOTASUPAL Forum, Bank Indonesia Kaltara 2026",
    },
    client: "Bank Indonesia Kaltara",
    location: { id: "Kalimantan Utara", en: "North Kalimantan" },
    type: {
      id: "Forum daerah & penandatanganan kerja sama",
      en: "Regional forum & partnership signing",
    },
    objective: {
      id: "Menghadirkan satu forum bagi pelaku usaha dan pemangku kepentingan daerah, lalu meresmikan kerja sama lewat penandatanganan di panggung utama.",
      en: "Bring regional businesses and stakeholders into one forum, then formalise the partnership with an on-stage signing.",
    },
    metric: {
      id: "2 hari · 300+ peserta · 1 penandatanganan",
      en: "2 days · 300+ delegates · 1 signing",
    },
    image: getCaseCover("botasupal"),
    gallery: getCaseImages("botasupal"),
    video: {
      youtubeId: "pfy7W2l_kfM",
      poster: "/media/cases/botasupal/highlight-poster.jpg",
      label: { id: "Highlight reel acara", en: "Event highlight reel" },
    },
    detail: {
      dateLabel: { id: "Februari 2026", en: "February 2026" },
      industry: {
        id: "Perbankan & sektor publik",
        en: "Banking & public sector",
      },
      summary: {
        id: "Forum dua hari yang menggabungkan sesi pleno, penandatanganan kerja sama, dan penyerahan plakat — dikelola sebagai satu alur acara yang utuh.",
        en: "A two-day forum combining plenary sessions, a partnership signing, and a plaque handover — run as one continuous event flow.",
      },
      whatWeDid: {
        id: [
          "Perencanaan acara dua hari dan run-down, dari MC sampai penutup",
          "Penataan panggung utama untuk penandatanganan dan penyerahan plakat",
          "Koordinasi protokol tamu, MC, dan momen dokumentasi",
          "Dokumentasi foto & video, termasuk highlight reel",
        ],
        en: [
          "Two-day event planning and run-down, from MC to closing",
          "Main-stage build for the signing and the plaque handover",
          "Guest protocol, MC, and documentation-moment coordination",
          "Photo & video coverage, including the highlight reel",
        ],
      },
      highlight: {
        id: "Satu panggung untuk forum, tanda tangan, dan plakat.",
        en: "One stage for the forum, the signing, and the plaque.",
      },
    },
  },

  /* ----------------------------------------------------------
     REAL CASE — VIDA × AFPI Lending Day
     ⚠️ copy:"mock" — stand-in text pending client-approved copy.
     ---------------------------------------------------------- */
  {
    id: "afpi-vida",
    slug: "afpi-vida-lending-day",
    media: "afpi-vida",
    status: "real",
    copy: "mock",
    glyph: "VIDA × AFPI",
    tags: ["kerja", "production"],
    title: { id: "VIDA × AFPI Lending Day", en: "VIDA × AFPI Lending Day" },
    client: "VIDA × AFPI",
    location: { id: "Jakarta", en: "Jakarta" },
    type: { id: "Lending Day & sesi panel", en: "Lending Day & panel session" },
    objective: {
      id: "Menempatkan brand di tengah percakapan industri fintech lending lewat sesi panel, dengan kehadiran yang terjaga dari banner sampai ruang diskusi.",
      en: "Put the brand inside the fintech-lending conversation through a panel session, with a presence that carries from the banner to the discussion room.",
    },
    metric: {
      id: "1 hari · 300+ peserta · 1 sesi panel",
      en: "1 day · 300+ attendees · 1 panel session",
    },
    image: getCaseCover("afpi-vida"),
    gallery: getCaseImages("afpi-vida"),
    detail: {
      dateLabel: { id: "2026", en: "2026" },
      industry: {
        id: "Fintech lending & identitas digital",
        en: "Fintech lending & digital identity",
      },
      summary: {
        id: "Sesi lending day dan talkshow yang mempertemukan pelaku fintech lending dengan mitra strategis, dengan brand tampil sebagai bagian dari percakapan.",
        en: "A lending-day talkshow bringing fintech-lending players together with strategic partners, with the brand positioned as part of the conversation.",
      },
      whatWeDid: {
        id: [
          "Penataan panggung, banner, dan ruang talkshow",
          "Koordinasi moderator dan pembicara",
          "Dokumentasi foto menyeluruh, dari pintu masuk sampai sesi panel",
        ],
        en: [
          "Stage, banner, and talkshow-room setup",
          "Moderator and speaker coordination",
          "Full photo coverage, from the entrance to the panel session",
        ],
      },
      highlight: {
        id: "Bukan sekadar sponsor — bagian dari percakapan.",
        en: "Not just a sponsor — part of the conversation.",
      },
    },
  },

  {
    id: "verena",
    status: "placeholder",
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
    status: "placeholder",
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
    status: "placeholder",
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
    status: "placeholder",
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
    status: "placeholder",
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
    status: "placeholder",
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

/** Cases that have a documented, real media set. */
export function realCases(): PortfolioCase[] {
  return cases.filter((c) => c.status === "real");
}

export function caseByTag(tag: CaseTag): PortfolioCase[] {
  return cases.filter((c) => c.tags.includes(tag));
}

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

/** Landing + portfolio grids: real work first, then corporate-first. */
export function showcaseCases(): PortfolioCase[] {
  return cases;
}
