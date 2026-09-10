/* ============================================================
   Secondary page copy — /kontak (contact) and /portofolio.
   Bilingual side-by-side (ID ⇄ EN); EN reads natively.
   ============================================================ */

import type { IconName } from "../components/common/Icon.astro";
import type { Locale } from "../i18n/ui";

export type Bi<T> = Record<"id" | "en", T>;
type Str = string;

export function pick<T>(pair: Bi<T>, locale: Locale): T {
  return pair[locale];
}

/* ------------------------------------------------------------
   /kontak — conversion page
   ------------------------------------------------------------ */
export const contactPage = {
  hero: {
    eyebrow: { id: "Kontak", en: "Contact" },
    titlePre: { id: "Ceritakan kebutuhan", en: "Tell us about" },
    titleMark: { id: "acara Anda.", en: "your event." },
    lead: {
      id: "Formulir di sebelah kanan terbuka langsung di WhatsApp — tidak ada akun, tidak ada antrean. Kami balas dalam 1 hari kerja.",
      en: "The form opens straight into WhatsApp — no accounts, no waiting in line. We reply within one business day.",
    },
  },
  steps: {
    eyebrow: { id: "Setelah Anda mengirim", en: "Right after you send" },
    items: [
      {
        icon: "message",
        name: { id: "Balasan lewat WhatsApp", en: "A WhatsApp reply" },
        text: {
          id: "Dalam 1 hari kerja — dari orang yang akan menangani acara Anda.",
          en: "Within one business day — from the person who will handle your event.",
        },
      },
      {
        icon: "users",
        name: { id: "Sesi klarifikasi singkat", en: "A short discovery chat" },
        text: {
          id: "15–20 menit untuk memahami tujuan, audiens, dan anggaran Anda.",
          en: "15–20 minutes to understand your goal, audience, and budget.",
        },
      },
      {
        icon: "target",
        name: {
          id: "Ringkasan pendekatan & estimasi",
          en: "Approach summary & estimate",
        },
        text: {
          id: "Pendekatan, struktur tim, dan estimasi transparan — tanpa komitmen di awal.",
          en: "Approach, team structure, and a transparent estimate — no early commitment.",
        },
      },
    ] as const,
  },
  channels: {
    title: { id: "Lebih suka langsung?", en: "Prefer to reach out directly?" },
    wa: { id: "WhatsApp", en: "WhatsApp" },
    email: { id: "Email", en: "Email" },
    ig: { id: "Instagram", en: "Instagram" },
    note: {
      id: "Ceritakan kebutuhan singkat Anda — tim kami siap membantu.",
      en: "Tell us briefly what you need — our team is ready to help.",
    },
  },
  seeAlso: {
    eyebrow: { id: "Butuh konteks dulu?", en: "Want context first?" },
    title: { id: "Lihat bagaimana", en: "See how we" },
    mark: { id: "kami bekerja.", en: "work." },
    lead: {
      id: "Jelajahi karya lintas lini layanan atau kenali metodologi SEEK yang kami gunakan di setiap proyek.",
      en: "Browse work across our service lines, or get to know the SEEK methodology behind every project.",
    },
    workCta: { id: "Lihat karya kami", en: "Browse our work" },
    processCta: { id: "Kenali proses SEEK", en: "Explore the SEEK process" },
  },
} as const;

/* ------------------------------------------------------------
   /portofolio — filterable work hub
   ------------------------------------------------------------ */
export const portfolioPage = {
  hero: {
    eyebrow: { id: "Karya", en: "Work" },
    titlePre: { id: "Karya diatoer,", en: "diatoer’s work," },
    titleMark: { id: "satu standar.", en: "one standard." },
    lead: {
      id: "Studi kasus lintas korporat, market entry, personal, dan produksi — filter untuk menemukan yang paling relevan. Setiap kartu membuka percakapan: ceritakan kebutuhan yang serupa.",
      en: "Case studies across corporate, market entry, personal, and production — filter to find what is relevant to you. Every card opens a conversation: tell us about a similar need.",
    },
  },
  filter: {
    all: { id: "Semua", en: "All" },
    label: {
      id: "Filter berdasarkan lini layanan",
      en: "Filter by service line",
    },
  },
  unit: { id: "karya ditampilkan", en: "cases shown" },
  empty: {
    id: "Belum ada karya untuk filter ini — coba kategori lain.",
    en: "No work matches this filter yet — try another category.",
  },
  note: {
    id: "Karya bertanda “Karya nyata” berasal dari proyek yang sudah terdokumentasi. Kartu lain adalah contoh format kerja yang kami tampilkan sampai studi kasus aslinya siap.",
    en: "Cards marked “Real work” come from documented projects. The others are examples of the work formats we deliver, shown until their real case studies are ready.",
  },
} as const;
