/* ============================================================
   Landing page copy — bilingual, side-by-side (ID ⇄ EN).
   Sources: knowledge_base/RESEARCH.md (Part 4 structure,
   Part 5 copy) + TARGET_MARKET.md + PORTFOLIO_CASES.md.
   EN reads natively; it is never a word-by-word translation.
   ============================================================ */

import type { IconName } from "../components/common/Icon.astro";
import type { RouteKey } from "../i18n/ui";
import type { CaseTag } from "../data/portfolio";

export type LangPair = { id: string; en: string };

/* Helper types so both languages are always filled in */
type Bi<T> = Record<"id" | "en", T>;
type Str = string;

export interface HomeCopy {
  hero: {
    eyebrow: Str;
    titlePre: Bi<Str>;
    titleMark: Bi<Str>;
    lead: Bi<Str>;
    ctaPrimary: Bi<Str>;
    ctaSecondary: Bi<Str>;
    chipTitle: Bi<Str>;
    chipSub: Bi<Str>;
    visualAlt: Bi<Str>;
  };
  trust: {
    stats: { value: Bi<Str>; label: Bi<Str> }[];
  };
  about: {
    eyebrow: Bi<Str>;
    title: Bi<Str>;
    mark: Bi<Str>;
    lead: Bi<Str>;
    steps: { icon: IconName; name: Bi<Str>; text: Bi<Str> }[];
    visualAlt: Bi<Str>;
  };
  services: {
    eyebrow: Bi<Str>;
    title: Bi<Str>;
    mark: Bi<Str>;
    lead: Bi<Str>;
    cards: {
      icon: IconName;
      name: Bi<Str>;
      badge?: Bi<Str>;
      promise: Bi<Str>;
      features: Bi<Str[]>;
      linkLabel: Bi<Str>;
      route: RouteKey;
    }[];
  };
  seek: {
    eyebrow: Bi<Str>;
    title: Bi<Str>;
    mark: Bi<Str>;
    lead: Bi<Str>;
    steps: { icon: IconName; name: Bi<Str>; desc: Bi<Str> }[];
    note: Bi<Str>;
  };
  why: {
    eyebrow: Bi<Str>;
    title: Bi<Str>;
    mark: Bi<Str>;
    lead: Bi<Str>;
    items: { icon: IconName; name: Bi<Str>; text: Bi<Str> }[];
    cta: Bi<Str>;
    visualAlt: Bi<Str>;
  };
  portfolio: {
    eyebrow: Bi<Str>;
    title: Bi<Str>;
    mark: Bi<Str>;
    lead: Bi<Str>;
    allLabel: Bi<Str>;
    metricKicker: Bi<Str>;
  };
  segmented: {
    eyebrow: Bi<Str>;
    title: Bi<Str>;
    lead: Bi<Str>;
    cards: {
      icon: IconName;
      eyebrow: Bi<Str>;
      title: Bi<Str>;
      lead: Bi<Str>;
      cta: Bi<Str>;
      route: RouteKey;
    }[];
  };
  faq: {
    eyebrow: Bi<Str>;
    title: Bi<Str>;
    mark: Bi<Str>;
    items: { q: Bi<Str>; a: Bi<Str> }[];
    stillTitle: Bi<Str>;
    stillText: Bi<Str>;
    stillCta: Bi<Str>;
  };
  final: {
    eyebrow: Bi<Str>;
    title: Bi<Str>;
    mark: Bi<Str>;
    lead: Bi<Str>;
    expectTitle: Bi<Str>;
    expect: { id: string; en: string }[];
  };
}

/** Case tag → slot icon (stable mapping, shown on cards/tiles) */
export const tagIcon: Record<CaseTag, IconName> = {
  kerja: "building",
  strategic: "target",
  personal: "heart",
  production: "cube",
};

export const home: HomeCopy = {
  hero: {
    eyebrow: "Strategic Event & Market Activation Partner",
    titlePre: {
      id: "Dari ide pertama hingga",
      en: "From first idea to",
    },
    titleMark: {
      id: "tepuk tangan terakhir.",
      en: "final applause.",
    },
    lead: {
      id: "Satu partner untuk semuanya — strategi, produksi in-house, dan eksekusi hari-H. Satu tim akuntabel yang menjaga anggaran dan tujuan Anda tetap selaras — dari brief pertama hingga tepuk tangan terakhir.",
      en: "One partner end to end — strategy, in-house production, and day-of delivery. One accountable team that keeps your budget and goals aligned, from first brief to final applause.",
    },
    ctaPrimary: { id: "Rencanakan acara Anda", en: "Plan your event" },
    ctaSecondary: { id: "Lihat karya kami", en: "See our work" },
    chipTitle: {
      id: "Satu tim akuntabel",
      en: "One accountable team",
    },
    chipSub: {
      id: "dari strategi ke showtime",
      en: "from strategy to showtime",
    },
    visualAlt: {
      id: "Suasana acara korporat diatoer — panggung, pencahayaan, dan audiens.",
      en: "A diatoer corporate event — stage, lighting, and audience.",
    },
  },
  trust: {
    stats: [
      {
        value: { id: "1", en: "1" },
        label: {
          id: "Tim akuntabel — strategi hingga hari-H",
          en: "Accountable team — strategy to showtime",
        },
      },
      {
        value: { id: "+__", en: "+__" },
        label: {
          id: "Acara telah diselenggarakan",
          en: "Events delivered",
        },
      },
      {
        value: { id: "4", en: "4" },
        label: {
          id: "Lini layanan, satu partner",
          en: "Service lines, one partner",
        },
      },
    ],
  },
  about: {
    eyebrow: { id: "Tentang", en: "About" },
    title: {
      id: "Satu grup, tiga kemampuan,",
      en: "One group, three capabilities,",
    },
    mark: { id: "satu standar.", en: "one standard." },
    lead: {
      id: "Diatoer Project Indonesia menyatukan advisory, eksekusi event, dan produksi kreatif dalam satu organisasi. Hasilnya: strategi dan eksekusi mengalir dalam satu alur yang utuh — setiap orang tahu perannya, dan satu tim bertanggung jawab atas hasilnya.",
      en: "Diatoer Project Indonesia brings advisory, event execution, and creative production together in one organization. The result: strategy and execution flow as one thread — everyone knows their role, and one team owns the outcome.",
    },
    steps: [
      {
        icon: "target",
        name: { id: "Strategi", en: "Strategy" },
        text: {
          id: "Intelijen pasar, relasi G2B, dan desain aktivasi melalui DPI Strategic.",
          en: "Market intelligence, G2B relations, and activation design via DPI Strategic.",
        },
      },
      {
        icon: "building",
        name: { id: "Eksekusi", en: "Execution" },
        text: {
          id: "Event korporat dan perayaan pribadi dijalankan end-to-end oleh satu tim.",
          en: "Corporate events and private celebrations delivered end-to-end by one team.",
        },
      },
      {
        icon: "cube",
        name: { id: "Produksi", en: "Production" },
        text: {
          id: "Fabrikasi, AV, dan konten kreatif in-house — kontrol kualitas terakhir.",
          en: "In-house fabrication, AV, and creative content — the final quality layer.",
        },
      },
    ],
    visualAlt: {
      id: "Kolase diatoer: panggung, workshop fabrikasi, dan momen tamu.",
      en: "A diatoer collage: stage, fabrication workshop, and guest moments.",
    },
  },
  services: {
    eyebrow: { id: "Layanan", en: "Services" },
    title: { id: "Empat lini,", en: "Four service lines," },
    mark: { id: "satu akuntabilitas.", en: "one point of accountability." },
    lead: {
      id: "Setiap lini berdiri sendiri — atau bekerja bersama lewat satu kontrak, satu tim, satu standar kualitas.",
      en: "Each line stands alone — or works together under one contract, one team, one quality standard.",
    },
    cards: [
      {
        icon: "target",
        name: { id: "DPI Strategic", en: "DPI Strategic" },
        badge: { id: "Market entry & advisory", en: "Market entry & advisory" },
        promise: {
          id: "Masuk pasar Indonesia dengan peta yang jelas — intelijen, relasi, dan langkah terukur.",
          en: "Enter the Indonesian market with a clear map — intelligence, relationships, and measured steps.",
        },
        features: {
          id: [
            "Intelijen pasar & lanskap kompetitif",
            "Government relations (G2B)",
            "Pemetaan & manajemen stakeholder",
            "Desain event strategis untuk pertumbuhan",
          ],
          en: [
            "Market intelligence & landscape reports",
            "Government relations (G2B)",
            "Stakeholder mapping & management",
            "Strategic event design for growth",
          ],
        },
        linkLabel: {
          id: "Jelajahi DPI Strategic",
          en: "Explore DPI Strategic",
        },
        route: "market-entry",
      },
      {
        icon: "building",
        name: { id: "Diatoer Kerja", en: "Diatoer Kerja" },
        badge: { id: "Event korporat", en: "Corporate events" },
        promise: {
          id: "Eksekusi end-to-end — dari konsep hingga hari-H yang mulus.",
          en: "End-to-end execution — from concept to a flawless show day.",
        },
        features: {
          id: [
            "Peluncuran produk & aktivasi brand",
            "Konferensi, summit & townhall",
            "Acara hybrid & multi-kota",
            "Framing berkinerja tinggi: dari momen menjadi hasil",
          ],
          en: [
            "Product launches & brand activations",
            "Conferences, summits & townhalls",
            "Hybrid & multi-city events",
            "High-performance framing: from occasion to outcome",
          ],
        },
        linkLabel: {
          id: "Jelajahi Diatoer Kerja",
          en: "Explore Diatoer Kerja",
        },
        route: "corporate",
      },
      {
        icon: "heart",
        name: { id: "Diatoer Personal", en: "Diatoer Personal" },
        badge: { id: "Pernikahan & perayaan", en: "Weddings & celebrations" },
        promise: {
          id: "Disiplin korporat untuk momen paling personal Anda.",
          en: "Corporate discipline for your most personal moments.",
        },
        features: {
          id: [
            "Pernikahan & perayaan end-to-end",
            "Satu tim terpadu",
            "Konsep, styling, dan produksi",
            "Anda hadir sebagai tamu — kami yang mengurus sisanya",
          ],
          en: [
            "End-to-end weddings & milestones",
            "One integrated team",
            "Concept, styling & production",
            "You arrive as a guest — we handle the rest",
          ],
        },
        linkLabel: {
          id: "Jelajahi Diatoer Personal",
          en: "Explore Diatoer Personal",
        },
        route: "personal",
      },
      {
        icon: "cube",
        name: { id: "Diatoer Production", en: "Diatoer Production" },
        badge: { id: "Produksi & konten", en: "Production & content" },
        promise: {
          id: "Kemampuan produksi in-house — kendali biaya dan kualitas.",
          en: "In-house production muscle — cost and quality under control.",
        },
        features: {
          id: [
            "Fabrikasi struktur, panggung & booth",
            "Sistem AV, sound & lighting",
            "Workshop craft & kualitas",
            "Creative media studio",
          ],
          en: [
            "Structural fabrication — stages & booths",
            "AV, sound & lighting systems",
            "Workshop craft & quality control",
            "Creative media studio",
          ],
        },
        linkLabel: {
          id: "Jelajahi Diatoer Production",
          en: "Explore Diatoer Production",
        },
        route: "production",
      },
    ],
  },
  seek: {
    eyebrow: { id: "Proses", en: "Process" },
    title: { id: "SEEK — Anda selalu tahu", en: "SEEK — you always know" },
    mark: { id: "langkah berikutnya.", en: "the next step." },
    lead: {
      id: "Metodologi bersama di semua lini kami. Setiap langkah terlihat dan setiap tahap terencana sejak pertemuan pertama — itulah cara Anda selalu tahu ke mana acara Anda berjalan.",
      en: "One methodology across everything we do. Every step is visible and every stage is planned from the very first meeting — that is how you always know where your event is heading.",
    },
    steps: [
      {
        icon: "eye",
        name: { id: "See", en: "See" },
        desc: {
          id: "Memahami tujuan bisnis dan konteks acara Anda.",
          en: "We see your business goal and event context clearly.",
        },
      },
      {
        icon: "users",
        name: { id: "Empathize", en: "Empathize" },
        desc: {
          id: "Masuk ke sudut pandang audiens dan pemangku kepentingan Anda.",
          en: "We step into your audience and stakeholders’ shoes.",
        },
      },
      {
        icon: "layers",
        name: { id: "Elevate", en: "Elevate" },
        desc: {
          id: "Merancang dan memproduksi pengalaman yang melebihi ekspektasi.",
          en: "We design and craft an experience beyond expectations.",
        },
      },
      {
        icon: "spark",
        name: { id: "Katalyze", en: "Katalyze" },
        desc: {
          id: "Mengubah momen menjadi hasil bisnis yang terukur.",
          en: "We turn the moment into measurable business results.",
        },
      },
    ],
    note: {
      id: "Satu metodologi dari advisory sampai eksekusi — itulah benang merah yang membuat setiap acara menghasilkan nilai bisnis yang terukur.",
      en: "The same methodology from advisory to execution — the thread that turns every event into measurable business value.",
    },
  },
  why: {
    eyebrow: { id: "Kenapa diatoer?", en: "Why diatoer?" },
    title: { id: "Perbedaan yang terasa", en: "A difference you feel" },
    mark: { id: "di hari-H.", en: "on show day." },
    lead: {
      id: "Empat pilihan yang kami rancang agar anggaran Anda bekerja maksimal — dan hasil Anda lebih terukur.",
      en: "Four choices we make so your budget works harder — and your outcomes are measurable.",
    },
    items: [
      {
        icon: "shield",
        name: {
          id: "Satu titik akuntabilitas",
          en: "One point of accountability",
        },
        text: {
          id: "Dari konsep hingga beres-beres, satu tim yang jelas bertanggung jawab atas setiap detail.",
          en: "From concept to cleanup, one team clearly accountable for every detail.",
        },
      },
      {
        icon: "cube",
        name: { id: "Produksi in-house", en: "In-house production" },
        text: {
          id: "Fabrikasi, AV, dan studio kreatif milik sendiri — biaya lebih efisien, kualitas lebih terkontrol.",
          en: "Owned fabrication, AV, and creative studio — better efficiency, tighter quality control.",
        },
      },
      {
        icon: "globe",
        name: { id: "Akses institusional", en: "Institutional access" },
        text: {
          id: "Relasi G2B dan stakeholder yang mempersingkat jalan masuk pasar Indonesia.",
          en: "G2B relations and stakeholder access that shorten the road into Indonesia.",
        },
      },
      {
        icon: "target",
        name: { id: "Strategi + eksekusi", en: "Strategy + execution" },
        text: {
          id: "SEEK memastikan setiap acara diarahkan pada hasil bisnis sejak pertemuan pertama.",
          en: "SEEK keeps every event aimed at a business outcome from the first meeting.",
        },
      },
    ],
    cta: { id: "Diskusikan kebutuhan Anda", en: "Discuss your needs" },
    visualAlt: {
      id: "Workshop fabrikasi in-house diatoer — struktur panggung sedang dibangun.",
      en: "Inside the diatoer fabrication workshop — stage structure under construction.",
    },
  },
  portfolio: {
    eyebrow: { id: "Karya", en: "Work" },
    title: {
      id: "Dari peluncuran hingga pernikahan —",
      en: "From launches to weddings —",
    },
    mark: { id: "bukti kerja kami.", en: "proof of our work." },
    lead: {
      id: "Karya nyata berdampingan dengan contoh format kerja kami — lintas korporat, market entry, personal, dan produksi.",
      en: "Real work alongside examples of the formats we deliver — across corporate, market entry, personal, and production.",
    },
    allLabel: { id: "Lihat semua karya", en: "View all work" },
    metricKicker: { id: "Hasil", en: "Result" },
  },
  segmented: {
    eyebrow: { id: "Butuh hal lain?", en: "Something else?" },
    title: {
      id: "Bukan event korporat?",
      en: "Not planning a corporate event?",
    },
    lead: {
      id: "Diatoer menaungi lebih dari satu cara bekerja. Pilih jalur yang paling sesuai dengan kebutuhan Anda.",
      en: "diatoer covers more than one way of working. Pick the path that fits your need.",
    },
    cards: [
      {
        icon: "target",
        eyebrow: { id: "DPI Strategic", en: "DPI Strategic" },
        title: {
          id: "Masuk pasar Indonesia dengan langkah terukur.",
          en: "Enter Indonesia with measured, confident steps.",
        },
        lead: {
          id: "Perusahaan asing: kejelasan regulasi, G2B, dan stakeholder. Startup lokal: event yang dirancang di sekitar tujuan bisnis.",
          en: "Foreign entrants: regulatory clarity, G2B, and stakeholders. Local startups: events engineered around a business objective.",
        },
        cta: {
          id: "Konsultasi market entry",
          en: "Talk to the market-entry team",
        },
        route: "market-entry",
      },
      {
        icon: "heart",
        eyebrow: { id: "Diatoer Personal", en: "Diatoer Personal" },
        title: {
          id: "Merayakan momen paling personal Anda.",
          en: "Celebrating your most personal moments.",
        },
        lead: {
          id: "Disiplin end-to-end yang sama untuk pernikahan dan perayaan Anda — satu tim yang mengurus semuanya.",
          en: "The same end-to-end discipline for your wedding and celebrations — one team taking care of everything.",
        },
        cta: { id: "Wujudkan acara impian", en: "Plan your celebration" },
        route: "personal",
      },
      {
        icon: "cube",
        eyebrow: { id: "Diatoer Production", en: "Diatoer Production" },
        title: {
          id: "Butuh produksi, AV, atau konten saja?",
          en: "Need production, AV, or content only?",
        },
        lead: {
          id: "Fabrikasi, sistem teknis, dan konten kreatif langsung dari studio internal kami — efisien dan terkontrol penuh.",
          en: "Fabrication, technical systems, and creative content straight from our in-house studio — efficient and fully in our control.",
        },
        cta: { id: "Minta penawaran produksi", en: "Get a production quote" },
        route: "production",
      },
    ],
  },
  faq: {
    eyebrow: { id: "FAQ", en: "FAQ" },
    title: { id: "Pertanyaan yang sering", en: "Questions we hear" },
    mark: { id: "diajukan.", en: "often." },
    items: [
      {
        q: {
          id: "Berapa biaya untuk menyelenggarakan event korporat?",
          en: "How much does a corporate event cost?",
        },
        a: {
          id: "Tergantung skala, tujuan, dan lokasi. Karena produksi kami in-house, anggaran Anda bekerja penuh untuk acaranya — tanpa rantai perantara. Kirim brief singkat, kami balas dengan estimasi yang transparan.",
          en: "It depends on scale, goals, and location. Because our production is in-house, your budget goes fully into the event — no middle layers. Send a short brief and we will reply with a transparent estimate.",
        },
      },
      {
        q: {
          id: "Kenapa tidak menyewa vendor terpisah saja?",
          en: "Why not just hire separate vendors?",
        },
        a: {
          id: "Tentu bisa — banyak klien memulai seperti itu. Justru dari pengalaman itulah kami membangun tim in-house: koordinasi lebih cepat, jadwal lebih pasti, dan biaya lebih efisien.",
          en: "You can — many clients start that way. That experience is exactly why we built an in-house team: faster coordination, firmer schedules, and better cost efficiency.",
        },
      },
      {
        q: {
          id: "Berapa lama waktu perencanaannya?",
          en: "How far ahead do we need to plan?",
        },
        a: {
          id: "Umumnya 6–12 minggu untuk peluncuran atau summit korporat; format yang lebih sederhana bisa lebih cepat. Setelah sesi pertama, Anda menerima timeline dan milestone yang jelas.",
          en: "Typically 6–12 weeks for a corporate launch or summit; simpler formats can move faster. After the first session you get a clear timeline and milestones.",
        },
      },
      {
        q: {
          id: "Apakah bisa untuk acara di luar Jakarta atau acara hybrid?",
          en: "Can you handle events outside Jakarta or hybrid formats?",
        },
        a: {
          id: "Bisa. Kami menangani acara hybrid dengan AV terpadu dan roadshow multi-kota di seluruh Indonesia bersama kru lokal terkurasi.",
          en: "Yes. We run hybrid events with integrated AV and multi-city roadshows across Indonesia with curated local crews.",
        },
      },
      {
        q: {
          id: "Apakah ada anggaran minimum?",
          en: "Is there a minimum budget?",
        },
        a: {
          id: "Tidak ada angka kaku. Kami mendesain berdasarkan tujuan, bukan sebaliknya — dari townhall internal hingga summit berskala besar. Formulir kami menyediakan opsi anggaran agar diskusi pertama langsung efektif.",
          en: "No fixed number. We design around the goal, not the other way around — from internal townhalls to large-scale summits. Our form includes budget options so the first conversation is immediately useful.",
        },
      },
      {
        q: {
          id: "Bagaimana kerahasiaan untuk proyek market entry?",
          en: "How is confidentiality handled for market-entry projects?",
        },
        a: {
          id: "Kami bekerja dengan perjanjian kerahasiaan (NDA) dan protokol komunikasi yang disepakati. Informasi bisnis dan relasi yang sensitif dijaga dengan standar ketat.",
          en: "We work under non-disclosure agreements and agreed communication protocols. Sensitive business and relationship information is handled to a strict standard.",
        },
      },
      {
        q: {
          id: "Acara kami kecil atau internal — tetap bisa dibantu?",
          en: "Our event is small or internal — can you still help?",
        },
        a: {
          id: "Sangat bisa — justru di situlah nilai kami terasa. Karyawan Anda menikmati momennya, sementara kami mengurus agenda, AV, dan pesan kepemimpinannya.",
          en: "Absolutely — that is exactly where we add value. Your people enjoy the moment, while we handle agenda, AV, and the leadership message.",
        },
      },
      {
        q: {
          id: "Apa yang terjadi setelah saya mengirim formulir?",
          en: "What happens after I send the form?",
        },
        a: {
          id: "Dalam 1 hari kerja Anda dihubungi lewat WhatsApp. Kami mengajukan klarifikasi singkat, lalu mengirim ringkasan pendekatan, struktur tim, dan estimasi — tanpa komitmen di awal.",
          en: "Within one business day we reach out on WhatsApp, ask a few clarifying questions, and send an approach summary, team structure, and estimate — no early commitment.",
        },
      },
    ],
    stillTitle: { id: "Masih ada pertanyaan?", en: "Still have questions?" },
    stillText: {
      id: "Tim kami siap menjawab — tanpa jargon, tanpa pressure.",
      en: "Our team is happy to answer — no jargon, no pressure.",
    },
    stillCta: { id: "Hubungi kami", en: "Get in touch" },
  },
  final: {
    eyebrow: { id: "Kontak", en: "Contact" },
    title: { id: "Mari kita wujudkan", en: "Let’s make it" },
    mark: { id: "acara Anda.", en: "happen." },
    lead: {
      id: "Ceritakan kebutuhan Anda — balasan pertama datang dalam 1 hari kerja, lewat WhatsApp.",
      en: "Tell us about your event — the first reply lands within one business day, on WhatsApp.",
    },
    expectTitle: {
      id: "Setelah Anda mengirim pesan:",
      en: "Right after you send:",
    },
    expect: [
      {
        id: "Balasan via WhatsApp ≤ 1 hari kerja",
        en: "A WhatsApp reply within one business day",
      },
      {
        id: "Sesi klarifikasi singkat & ringkasan pendekatan",
        en: "A short discovery chat & approach summary",
      },
      {
        id: "Estimasi transparan — tanpa komitmen di awal",
        en: "A transparent estimate — no early commitment",
      },
    ],
  },
};

export function pick<T>(pair: Bi<T>, locale: "id" | "en"): T {
  return pair[locale];
}

/** FAQ keeps raw pairs for the accordion component */
export function faqItems(locale: "id" | "en") {
  return home.faq.items.map((i) => ({ q: i.q[locale], a: i.a[locale] }));
}
