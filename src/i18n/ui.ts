/* ============================================================
   i18n scaffolding — locales, route map, shared UI copy
   Copy per locale lives side-by-side (ID ⇄ EN, 1:1) so
   nothing drifts. Route mapping is 1:1 ID ⇄ EN.
   ============================================================ */

export const defaultLocale = "id" as const;
export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale =>
  (locales as readonly string[]).includes(v);

/* ---- Route map (1:1 per page key) ---- */
export const routeKeys = [
  "home",
  "work",
  "about",
  "contact",
  "corporate",
  "market-entry",
  "personal",
  "production",
] as const;
export type RouteKey = (typeof routeKeys)[number];

export const routes: Record<Locale, Record<RouteKey, string>> = {
  id: {
    home: "/",
    work: "/karya",
    about: "/tentang",
    contact: "/kontak",
    corporate: "/layanan/acara-korporat",
    "market-entry": "/layanan/market-entry",
    personal: "/layanan/acara-pribadi",
    production: "/layanan/produksi",
  },
  en: {
    home: "/en/",
    work: "/en/work",
    about: "/en/about",
    contact: "/en/contact",
    corporate: "/en/services/corporate-events",
    "market-entry": "/en/services/market-entry",
    personal: "/en/services/personal-events",
    production: "/en/services/production",
  },
};

/** Service pages in nav order (header dropdown + footer). */
export const serviceKeys: RouteKey[] = [
  "corporate",
  "market-entry",
  "personal",
  "production",
];

export function route(routeKey: RouteKey, locale: Locale): string {
  return routes[locale][routeKey];
}

/**
 * Case-detail route for real portfolio cases (dynamic slug).
 * ID → /karya/<slug>, EN → /en/work/<slug>.
 */
export function caseDetailRoute(locale: Locale, slug: string): string {
  return locale === "en" ? `/en/work/${slug}` : `/karya/${slug}`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === "id" ? "en" : "id";
}

/** Cross-locale link for the language switcher (keeps current page). */
export function localizedHref(routeKey: RouteKey, locale: Locale): string {
  return routes[locale][routeKey];
}

/* ---- Contact constants (real, from SITE_PLAN answers) ---- */
export const contact = {
  email: "bd@dpi-strategic.id",
  waDisplay: "+62 812-1896-6916",
  waIntl: "6281218966916",
  instagram: "@diatoerproject.id",
  instagramUrl: "https://instagram.com/diatoerproject.id",
} as const;

/** WhatsApp deep link builder — v1 form destination. */
export function waLink(message: string): string {
  return `https://wa.me/${contact.waIntl}?text=${encodeURIComponent(message)}`;
}

/* ---- Shared UI copy ---- */
export interface NavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

export type Ui = {
  langLabel: string;
  skipToContent: string;
  openMenu: string;
  closeMenu: string;
  brand: {
    name: string;
    tagline: string;
  };
  nav: NavItem[];
  navCta: string;
  footer: {
    about: string;
    exploreTitle: string;
    servicesTitle: string;
    contactTitle: string;
    subBrands: string;
    copyright: (year: number) => string;
    privacy: string;
  };
  labels: {
    // common form + a11y labels
    all: string;
    readMore: string;
    close: string;
  };
};

export const ui: Record<Locale, Ui> = {
  id: {
    langLabel: "Bahasa",
    skipToContent: "Langsung ke konten",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    brand: {
      name: "diatoer.",
      tagline: "Strategic Event & Market Activation Partner",
    },
    nav: [
      { label: "Beranda", href: "/" },
      { label: "Tentang", href: "/tentang" },
      {
        label: "DPI Strategic & DPI Production",
        children: [
          { label: "Acara Korporat", href: "/layanan/acara-korporat" },
          { label: "Market Entry", href: "/layanan/market-entry" },
          { label: "Acara Pribadi", href: "/layanan/acara-pribadi" },
          { label: "Produksi", href: "/layanan/produksi" },
        ],
      },
      { label: "Karya", href: "/karya" },
      { label: "Kontak", href: "/kontak" },
    ],
    navCta: "Rencanakan acara Anda",
    footer: {
      about:
        "Diatoer Project Indonesia adalah partner strategis untuk event korporat dan market entry — strategi, produksi in-house, dan eksekusi dalam satu tim yang akuntabel.",
      exploreTitle: "Jelajahi",
      servicesTitle: "Layanan",
      contactTitle: "Kontak",
      subBrands: "Sub-brand kami",
      copyright: (year) =>
        `© ${year} Diatoer Project Indonesia. Hak cipta dilindungi.`,
      privacy: "Kebijakan Privasi",
    },
    labels: {
      all: "Semua",
      readMore: "Selengkapnya",
      close: "Tutup",
    },
  },
  en: {
    langLabel: "Language",
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    brand: {
      name: "diatoer.",
      tagline: "Strategic Event & Market Activation Partner",
    },
    nav: [
      { label: "Home", href: "/en/" },
      { label: "About", href: "/en/about" },
      {
        label: "DPI Strategic & DPI Production",
        children: [
          { label: "Corporate events", href: "/en/services/corporate-events" },
          { label: "Market entry", href: "/en/services/market-entry" },
          { label: "Personal events", href: "/en/services/personal-events" },
          { label: "Production", href: "/en/services/production" },
        ],
      },
      { label: "Work", href: "/en/work" },
      { label: "Contact", href: "/en/contact" },
    ],
    navCta: "Let's Connect",
    footer: {
      about:
        "Diatoer Project Indonesia is a strategic partner for corporate events and market entry — strategy, in-house production, and flawless execution under one accountable team.",
      exploreTitle: "Explore",
      servicesTitle: "Services",
      contactTitle: "Contact",
      subBrands: "Our sub-brands",
      copyright: (year) =>
        `© ${year} Diatoer Project Indonesia. All rights reserved.`,
      privacy: "Privacy Policy",
    },
    labels: {
      all: "All",
      readMore: "Learn more",
      close: "Close",
    },
  },
};

/* ---- Contact form (shared by landing + /kontak) ---- */
export const formFields: Record<
  Locale,
  {
    title: string;
    subtitle: string;
    /** greeting used as the opening line of the WhatsApp message */
    intro: string;
    /** greeting when arriving from a specific case card (contains {case}) */
    introCase: string;
    name: string;
    namePh: string;
    org: string;
    orgPh: string;
    eventType: string;
    eventTypeOptions: { value: string; label: string }[];
    budget: string;
    budgetOptions: { value: string; label: string }[];
    date: string;
    datePh: string;
    message: string;
    messagePh: string;
    submit: string;
    hint: string;
    direct: string;
    required: string;
    error: string;
  }
> = {
  id: {
    title: "Mari kita bicarakan acara Anda",
    subtitle:
      "Ceritakan kebutuhan Anda — tim kami merespons lewat WhatsApp dalam 1 hari kerja.",
    intro: "Halo diatoer! Saya ingin mendiskusikan kebutuhan acara.",
    introCase:
      'Halo diatoer! Saya tertarik dengan studi kasus "{case}". Saya ingin mendiskusikan kebutuhan acara serupa.',
    name: "Nama",
    namePh: "Nama Anda",
    org: "Perusahaan / Organisasi",
    orgPh: "Nama perusahaan (opsional)",
    eventType: "Jenis acara",
    eventTypeOptions: [
      { value: "corporate", label: "Acara korporat" },
      { value: "product-launch", label: "Peluncuran produk" },
      { value: "conference", label: "Konferensi / summit" },
      { value: "internal", label: "Acara internal perusahaan" },
      { value: "market-entry", label: "Market entry & aktivasi" },
      { value: "personal", label: "Pernikahan / acara pribadi" },
      { value: "production", label: "Produksi, AV & konten" },
      { value: "other", label: "Lainnya" },
    ],
    budget: "Kisaran anggaran",
    budgetOptions: [
      { value: "below-50", label: "Di bawah Rp50 juta" },
      { value: "50-150", label: "Rp50–150 juta" },
      { value: "150-500", label: "Rp150–500 juta" },
      { value: "500-1b", label: "Rp500 juta – 1 miliar" },
      { value: "above-1b", label: "Di atas Rp1 miliar" },
      { value: "unsure", label: "Belum tahu — butuh rekomendasi" },
    ],
    date: "Tanggal acara (perkiraan)",
    datePh: "cth. April 2026",
    message: "Ceritakan singkat tentang acara Anda",
    messagePh: "Tujuan acara, jumlah tamu, lokasi…",
    submit: "Kirim lewat WhatsApp",
    hint: "Pesan Anda akan terbuka di WhatsApp — tidak perlu akun atau biaya tambahan.",
    direct: "Lebih suka langsung?",
    required: "Lengkapi nama, jenis acara, dan pesan.",
    error: "Ada yang belum lengkap. Mohon periksa kembali.",
  },
  en: {
    title: "Let's talk about your event",
    subtitle:
      "Tell us about your needs — our team replies on WhatsApp within one business day.",
    intro: "Hi diatoer! I would like to discuss an event.",
    introCase:
      'Hi diatoer! I am interested in the "{case}" case study and would like to discuss a similar event.',
    name: "Name",
    namePh: "Your name",
    org: "Company / Organization",
    orgPh: "Company name (optional)",
    eventType: "Event type",
    eventTypeOptions: [
      { value: "corporate", label: "Corporate event" },
      { value: "product-launch", label: "Product launch" },
      { value: "conference", label: "Conference / summit" },
      { value: "internal", label: "Internal company event" },
      { value: "market-entry", label: "Market entry & activation" },
      { value: "personal", label: "Wedding / private celebration" },
      { value: "production", label: "Production, AV & content" },
      { value: "other", label: "Other" },
    ],
    budget: "Budget range",
    budgetOptions: [
      { value: "below-50", label: "Under Rp50 million" },
      { value: "50-150", label: "Rp50–150 million" },
      { value: "150-500", label: "Rp150–500 million" },
      { value: "500-1b", label: "Rp500 million – 1 billion" },
      { value: "above-1b", label: "Above Rp1 billion" },
      { value: "unsure", label: "Not sure yet — I need guidance" },
    ],
    date: "Event date (estimate)",
    datePh: "e.g. April 2026",
    message: "Tell us briefly about your event",
    messagePh: "Event goal, guest count, location…",
    submit: "Send via WhatsApp",
    hint: "Your message opens in WhatsApp — no extra account or fees.",
    direct: "Prefer to reach out directly?",
    required: "Please fill in name, event type, and a short message.",
    error: "Some fields are missing. Please check again.",
  },
};
