/* ============================================================
   Service page copy — the four sub-brand deep-dives.
   Bilingual side-by-side (ID ⇄ EN); EN reads natively.
   Sources: knowledge_base/SITE_PLAN.md + RESEARCH.md + TARGET_MARKET.md.
   ⚠️ Tone rule: problem-solving & value-maximizing. We help
   clients get the most out of their budget — never fear-based.
   ============================================================ */

import type { IconName } from "../components/common/Icon.astro";
import type { TileTone } from "../components/common/BrandTile.astro";
import type { RouteKey, Locale } from "../i18n/ui";
import type { CaseTag } from "../data/portfolio";

export type Bi<T> = Record<"id" | "en", T>;
type Str = string;

export function pick<T>(pair: Bi<T>, locale: Locale): T {
  return pair[locale];
}

export type ServiceKey =
  | "corporate"
  | "market-entry"
  | "personal"
  | "production";

interface Meta {
  title: string;
  description: string;
}

export interface ServiceContent {
  key: ServiceKey;
  route: RouteKey;
  /** primary case tag used to pull related cases */
  tag: CaseTag;
  /** eventType option value preselected when the page links to /kontak */
  tipe: string;
  brand: Bi<Str>;
  meta: Bi<Meta>;
  hero: {
    badge: Bi<Str>;
    titlePre: Bi<Str>;
    titleMark: Bi<Str>;
    lead: Bi<Str>;
    chips: { icon: IconName; label: Bi<Str> }[];
    cta: Bi<Str>;
    ctaSub: Bi<Str>;
    tileGlyph: Str;
    tileIndex: Str;
    tileIcon: IconName;
    tileTone: TileTone;
    visualAlt: Bi<Str>;
  };
  work: {
    eyebrow: Bi<Str>;
    title: Bi<Str>;
    mark: Bi<Str>;
    lead: Bi<Str>;
    items: { icon: IconName; name: Bi<Str>; text: Bi<Str> }[];
  };
  scope: {
    eyebrow: Bi<Str>;
    title: Bi<Str>;
    mark: Bi<Str>;
    lead: Bi<Str>;
    items: Bi<Str[]>;
  };
  journey: {
    eyebrow: Bi<Str>;
    title: Bi<Str>;
    mark: Bi<Str>;
    steps: { icon: IconName; name: Bi<Str>; text: Bi<Str> }[];
    note: Bi<Str>;
  };
  cases: {
    eyebrow: Bi<Str>;
    title: Bi<Str>;
    mark: Bi<Str>;
    lead: Bi<Str>;
    allLabel: Bi<Str>;
  };
  cta: {
    eyebrow: Bi<Str>;
    title: Bi<Str>;
    mark: Bi<Str>;
    lead: Bi<Str>;
    primary: Bi<Str>;
  };
}

export const services: ServiceContent[] = [
  /* ============================================================
     Diatoer Kerja — corporate events (primary audience)
     ============================================================ */
  {
    key: "corporate",
    route: "corporate",
    tag: "kerja",
    tipe: "corporate",
    brand: { id: "Diatoer Kerja", en: "Diatoer Kerja" },
    meta: {
      id: {
        title: "Acara Korporat — Diatoer Kerja | diatoer.",
        description:
          "Diatoer Kerja: peluncuran produk, summit, townhall, dan roadshow multi-kota. Satu tim akuntabel — strategi pesan, produksi in-house, dan eksekusi hari-H.",
      },
      en: {
        title: "Corporate Events — Diatoer Kerja | diatoer.",
        description:
          "Diatoer Kerja: product launches, summits, townhalls, and multi-city roadshows. One accountable team — message strategy, in-house production, and show-day execution.",
      },
    },
    hero: {
      badge: {
        id: "Acara korporat end-to-end",
        en: "End-to-end corporate events",
      },
      titlePre: {
        id: "Acara korporat yang",
        en: "Corporate events that",
      },
      titleMark: { id: "menghasilkan.", en: "deliver." },
      lead: {
        id: "Peluncuran produk, summit, townhall internal, atau roadshow — satu tim merancang pesan, membangun panggung, dan mengeksekusi hari-H. Anggaran Anda diarahkan penuh pada tujuan bisnis.",
        en: "Product launches, summits, internal townhalls, or roadshows — one team crafts the message, builds the stage, and runs show day. Your budget is aimed fully at the business outcome.",
      },
      chips: [
        {
          icon: "building",
          label: {
            id: "Launch · summit · internal",
            en: "Launches · summits · internal",
          },
        },
        {
          icon: "globe",
          label: {
            id: "Jakarta + seluruh Indonesia",
            en: "Jakarta + nationwide",
          },
        },
        {
          icon: "calendar",
          label: {
            id: "6–12 minggu perencanaan",
            en: "6–12 week planning window",
          },
        },
      ],
      cta: { id: "Rencanakan acara Anda", en: "Plan your event" },
      ctaSub: { id: "Lihat karya terkait", en: "See related work" },
      tileGlyph: "Kerja",
      tileIndex: "03",
      tileIcon: "building",
      tileTone: "blue",
      visualAlt: {
        id: "Panggung peluncuran produk dengan pencahayaan spektakuler di tengah momen.",
        en: "A product-launch stage, lit and alive mid-moment.",
      },
    },
    work: {
      eyebrow: { id: "Kenapa diatoer", en: "Why diatoer" },
      title: { id: "Tiga lapis kemampuan,", en: "Three layers of craft," },
      mark: {
        id: "satu tim.",
        en: "one team.",
      },
      lead: {
        id: "Strategi, produksi, dan eksekusi bekerja sebagai satu entitas — jadi pesan, panggung, dan logistik selalu selaras sejak brief pertama.",
        en: "Strategy, production, and execution work as a single entity — so message, stage, and logistics stay aligned from the first brief.",
      },
      items: [
        {
          icon: "target",
          name: { id: "Strategi pesan", en: "Message strategy" },
          text: {
            id: "Tujuan acara diterjemahkan menjadi konsep, agenda, dan narasi yang bisa diukur.",
            en: "The event goal becomes a concept, agenda, and narrative you can measure.",
          },
        },
        {
          icon: "cube",
          name: { id: "Produksi in-house", en: "In-house production" },
          text: {
            id: "Stage, set, AV, dan lighting dikerjakan tim sendiri — biaya efisien, kualitas terkontrol.",
            en: "Stage, set, AV, and lighting built by our own crew — efficient cost, controlled quality.",
          },
        },
        {
          icon: "users",
          name: { id: "Manajemen acara", en: "Event management" },
          text: {
            id: "Registrasi, tamu VIP, rundown, dan kru hari-H dalam satu rencana yang jelas.",
            en: "Registration, VIP guests, rundown, and show-day crew on one clear plan.",
          },
        },
        {
          icon: "lightbulb",
          name: {
            id: "Framing berkinerja tinggi",
            en: "High-performance framing",
          },
          text: {
            id: "Setiap momen membawa pesan Anda maju — dari sambutan pembuka hingga penutup.",
            en: "Every moment carries your message forward — from the opening line to the close.",
          },
        },
      ],
    },
    scope: {
      eyebrow: { id: "Ruang lingkup", en: "Scope of work" },
      title: { id: "Satu modul atau", en: "One module or" },
      mark: { id: "end-to-end.", en: "end-to-end." },
      lead: {
        id: "Mulai dari konsultasi strategi, atau langsung eksekusi — tim yang sama yang Anda kenal dari sesi pertama.",
        en: "Start with a strategy consultation, or jump straight to execution — the same team you meet in the first session.",
      },
      items: {
        id: [
          "Peluncuran produk & aktivasi brand",
          "Konferensi, summit & townhall",
          "Seminar & acara internal perusahaan",
          "Event hybrid & multi-kota",
          "Perencanaan & manajemen produksi",
          "Desain panggung, AV, sound & lighting",
          "Dokumentasi & konten pasca-acara",
          "Laporan hasil & rekomendasi lanjutan",
        ],
        en: [
          "Product launches & brand activations",
          "Conferences, summits & townhalls",
          "Seminars & internal company events",
          "Hybrid & multi-city events",
          "Planning & production management",
          "Stage design, AV, sound & lighting",
          "Documentation & post-event content",
          "Results report & next-step recommendations",
        ],
      },
    },
    journey: {
      eyebrow: { id: "Proses", en: "Process" },
      title: { id: "Dari brief ke", en: "From brief to" },
      mark: { id: "hari-H.", en: "show day." },
      steps: [
        {
          icon: "eye",
          name: { id: "Discovery & strategi", en: "Discovery & strategy" },
          text: {
            id: "Sesi bersama: tujuan bisnis, audiens, pesan kunci, dan indikator sukses.",
            en: "A shared session: business goal, audience, key messages, and success metrics.",
          },
        },
        {
          icon: "layers",
          name: { id: "Desain & perencanaan", en: "Design & planning" },
          text: {
            id: "Konsep kreatif, rundown, dan kebutuhan produksi disusun dengan estimasi yang transparan.",
            en: "Creative concept, rundown, and production needs come together on a transparent estimate.",
          },
        },
        {
          icon: "cube",
          name: { id: "Produksi & rehearsal", en: "Production & rehearsal" },
          text: {
            id: "Fabrikasi dan teknis dibangun lalu diuji — setiap detail diperiksa sebelum tamu datang.",
            en: "Build and tech are rehearsed and checked — every detail verified before guests arrive.",
          },
        },
        {
          icon: "target",
          name: { id: "Eksekusi & ukur", en: "Show day & measure" },
          text: {
            id: "Hari-H berjalan sesuai rencana; hasil dikumpulkan menjadi laporan untuk langkah berikutnya.",
            en: "Show day runs to plan; results are captured into a report for what comes next.",
          },
        },
      ],
      note: {
        id: "Fase bisa disesuaikan dengan jadwal Anda — timeline dengan milestone yang jelas dikirim setelah sesi pertama.",
        en: "Phases flex around your calendar — a milestone timeline is sent right after the first session.",
      },
    },
    cases: {
      eyebrow: { id: "Karya", en: "Work" },
      title: { id: "Kasus terkait", en: "Related cases" },
      mark: { id: "acara korporat.", en: "in corporate." },
      lead: {
        id: "Sebagian kartu adalah karya nyata, sebagian lagi contoh format kerja. Karya berikutnya bisa milik Anda.",
        en: "Some cards are real work, others are examples of the formats we deliver. The next one could be yours.",
      },
      allLabel: { id: "Semua karya korporat", en: "All corporate work" },
    },
    cta: {
      eyebrow: { id: "Rencanakan", en: "Plan" },
      title: {
        id: "Mari rancang acara yang",
        en: "Let’s design an event that",
      },
      mark: { id: "menghasilkan.", en: "delivers." },
      lead: {
        id: "Balasan pertama datang dalam 1 hari kerja lewat WhatsApp — ringkasan pendekatan, struktur tim, dan estimasi yang transparan.",
        en: "The first reply lands within one business day on WhatsApp — approach summary, team structure, and a transparent estimate.",
      },
      primary: { id: "Rencanakan acara Anda", en: "Plan your event" },
    },
  },

  /* ============================================================
     DPI Strategic — market entry & expansion
     ============================================================ */
  {
    key: "market-entry",
    route: "market-entry",
    tag: "strategic",
    tipe: "market-entry",
    brand: { id: "DPI Strategic", en: "DPI Strategic" },
    meta: {
      id: {
        title: "Market Entry Indonesia — DPI Strategic | diatoer.",
        description:
          "DPI Strategic: masuk pasar Indonesia dengan langkah terukur. Intelijen pasar, akses G2B & stakeholder, manajemen misi, dan event strategis dalam satu jalur terencana.",
      },
      en: {
        title: "Market Entry Indonesia — DPI Strategic | diatoer.",
        description:
          "DPI Strategic: enter Indonesia with measured steps. Market intelligence, G2B & stakeholder access, mission management, and strategic events on one planned route.",
      },
    },
    hero: {
      badge: {
        id: "Layanan ekspansi & market entry",
        en: "Market entry & expansion",
      },
      titlePre: { id: "Masuk pasar Indonesia", en: "Enter Indonesia with" },
      titleMark: { id: "dengan langkah terukur.", en: "measured steps." },
      lead: {
        id: "Intelijen pasar, akses pemerintah & stakeholder, dan event strategis disatukan menjadi satu jalur masuk yang terencana — dari keputusan ekspansi hingga peluncuran pertama Anda.",
        en: "Market intelligence, government & stakeholder access, and strategic events become one planned route in — from your expansion decision to your first launch.",
      },
      chips: [
        {
          icon: "eye",
          label: {
            id: "Intelijen pasar & regulasi",
            en: "Market & regulatory intelligence",
          },
        },
        {
          icon: "globe",
          label: {
            id: "Akses G2B & stakeholder",
            en: "G2B & stakeholder access",
          },
        },
        {
          icon: "shield",
          label: {
            id: "NDA sejak sesi awal",
            en: "NDA from the first session",
          },
        },
      ],
      cta: {
        id: "Konsultasi market entry",
        en: "Talk to the market-entry team",
      },
      ctaSub: { id: "Lihat studi kasus", en: "See the case study" },
      tileGlyph: "Strategic",
      tileIndex: "01",
      tileIcon: "target",
      tileTone: "navy",
      visualAlt: {
        id: "Delegasi perusahaan dalam pertemuan strategis dengan pemangku kepentingan.",
        en: "A company delegation in a strategic stakeholder meeting.",
      },
    },
    work: {
      eyebrow: { id: "Yang kami bawakan", en: "What we bring" },
      title: { id: "Kejelasan di setiap", en: "Clarity at every" },
      mark: { id: "keputusan ekspansi.", en: "expansion decision." },
      lead: {
        id: "Kami bekerja seperti tim internal Anda di Indonesia — mengumpulkan fakta, membuka pintu, dan menjaga momentum sampai Anda siap meluncur.",
        en: "We operate like your in-country team — gathering facts, opening doors, and keeping momentum until you are ready to launch.",
      },
      items: [
        {
          icon: "eye",
          name: { id: "Intelijen pasar", en: "Market intelligence" },
          text: {
            id: "Peta pasar, regulasi, kompetitor, dan kanal distribusi yang relevan untuk keputusan Anda.",
            en: "A map of the market, regulations, competitors, and channels relevant to your decision.",
          },
        },
        {
          icon: "globe",
          name: {
            id: "Akses G2B & stakeholder",
            en: "G2B & stakeholder access",
          },
          text: {
            id: "Relasi pemerintah, asosiasi, dan institusi yang membuka pintu — dijaga dengan etika dan kerahasiaan.",
            en: "Government, association, and institutional relationships that open doors — handled with ethics and confidentiality.",
          },
        },
        {
          icon: "users",
          name: { id: "Manajemen misi", en: "Mission management" },
          text: {
            id: "Agenda kunjungan, brief, dan pertemuan stakeholder dikelola seperti produksi — tepat waktu dan siap materi.",
            en: "Visit agendas, briefings, and stakeholder meetings run like productions — on time and well prepared.",
          },
        },
        {
          icon: "target",
          name: { id: "Desain event strategis", en: "Strategic event design" },
          text: {
            id: "Launch, aktivasi, dan platform dialog dirancang sebagai titik bukti brand Anda di pasar baru.",
            en: "Launches, activations, and dialogue platforms become proof points for your brand in a new market.",
          },
        },
      ],
    },
    scope: {
      eyebrow: { id: "Ruang lingkup", en: "Scope of work" },
      title: { id: "Satu jalur masuk,", en: "One route in," },
      mark: { id: "enam layanan.", en: "six services." },
      lead: {
        id: "Setiap layanan bisa berdiri sendiri atau berjalan berurutan — tersusun sebagai roadmap yang jelas.",
        en: "Each service stands alone or runs in sequence — composed as one clear roadmap.",
      },
      items: {
        id: [
          "Studi kelayakan & riset pasar Indonesia",
          "Peta regulasi, perizinan & kepatuhan",
          "Briefing & engagement pemerintah (G2B)",
          "Pemetaan asosiasi, distributor & mitra",
          "Manajemen misi & kunjungan stakeholder",
          "Event strategis: launch, aktivasi & dialog kebijakan",
          "Sesi strategi ekspansi bersama tim Anda",
          "Rekomendasi struktur & rencana go-to-market",
        ],
        en: [
          "Feasibility study & Indonesia market research",
          "Regulatory, licensing & compliance mapping",
          "Government briefings & engagement (G2B)",
          "Association, distributor & partner mapping",
          "Mission management & stakeholder visits",
          "Strategic events: launch, activation & policy dialogue",
          "Expansion strategy sessions with your team",
          "Structure & go-to-market recommendations",
        ],
      },
    },
    journey: {
      eyebrow: { id: "Jalur masuk", en: "Your route in" },
      title: { id: "Empat fase menuju", en: "Four phases into" },
      mark: { id: "pasar baru.", en: "a new market." },
      steps: [
        {
          icon: "eye",
          name: { id: "Riset & pemetaan", en: "Research & mapping" },
          text: {
            id: "Lanskap pasar, regulasi, dan pesaing dipetakan sebelum keputusan besar diambil.",
            en: "The market, regulatory, and competitive landscape is mapped before major decisions.",
          },
        },
        {
          icon: "layers",
          name: {
            id: "Strategi & peta relasi",
            en: "Strategy & stakeholder map",
          },
          text: {
            id: "Roadmap masuk, target stakeholder, dan kalender engagement disusun bersama tim Anda.",
            en: "Your entry roadmap, target stakeholders, and engagement calendar are built together.",
          },
        },
        {
          icon: "users",
          name: { id: "Engagement & akses", en: "Engagement & access" },
          text: {
            id: "Briefing G2B, pertemuan asosiasi, dan mitra dijalankan dengan materi yang siap presentasi.",
            en: "G2B briefings and association and partner meetings run with presentation-ready material.",
          },
        },
        {
          icon: "spark",
          name: { id: "Launch & aktivasi", en: "Launch & activation" },
          text: {
            id: "Peluncuran menandai kehadiran Anda dan menghasilkan data untuk langkah berikutnya.",
            en: "The launch marks your arrival and produces data for the next step.",
          },
        },
      ],
      note: {
        id: "Kerahasiaan dijaga sejak awal: NDA dan protokol komunikasi disepakati sebelum informasi dibagikan.",
        en: "Confidentiality from day one: NDA and communication protocols are agreed before information is shared.",
      },
    },
    cases: {
      eyebrow: { id: "Bukti", en: "Proof" },
      title: { id: "Satu partner dari", en: "One partner, from" },
      mark: { id: "entry ke showtime.", en: "entry to showtime." },
      lead: {
        id: "Sebuah studi kasus yang menunjukkan jalur masuk: kejelasan regulasi, visibilitas pemerintah, dan peluncuran.",
        en: "A case study that shows the route in: regulatory clarity, government visibility, and a launch.",
      },
      allLabel: { id: "Lihat semua karya", en: "View all work" },
    },
    cta: {
      eyebrow: { id: "Mulai konsultasi", en: "Start the conversation" },
      title: { id: "Bicarakan rencana", en: "Let’s talk about your" },
      mark: { id: "ekspansi Anda.", en: "expansion plan." },
      lead: {
        id: "Sesi pertama berfokus pada pertanyaan Anda — balasan dalam 1 hari kerja lewat WhatsApp.",
        en: "The first session focuses on your questions — a reply lands within one business day on WhatsApp.",
      },
      primary: {
        id: "Konsultasi market entry",
        en: "Talk to the market-entry team",
      },
    },
  },

  /* ============================================================
     Diatoer Personal — weddings & private celebrations
     ============================================================ */
  {
    key: "personal",
    route: "personal",
    tag: "personal",
    tipe: "personal",
    brand: { id: "Diatoer Personal", en: "Diatoer Personal" },
    meta: {
      id: {
        title: "Acara Pribadi & Pernikahan — Diatoer Personal | diatoer.",
        description:
          "Diatoer Personal: pernikahan dan perayaan pribadi dengan disiplin end-to-end. Satu tim merancang, memproduksi, dan menjaga hari Anda berjalan mulus — Anda hadir sebagai tamu.",
      },
      en: {
        title: "Private Events & Weddings — Diatoer Personal | diatoer.",
        description:
          "Diatoer Personal: weddings and private celebrations with end-to-end discipline. One team designs, produces, and keeps your day on track — you arrive as a guest.",
      },
    },
    hero: {
      badge: {
        id: "Pernikahan & perayaan pribadi",
        en: "Weddings & private celebrations",
      },
      titlePre: {
        id: "Momen paling personal,",
        en: "Your most personal moments,",
      },
      titleMark: { id: "satu tim yang utuh.", en: "one complete team." },
      lead: {
        id: "Pernikahan dan perayaan istimewa ditangani dengan disiplin acara korporat — satu tim merancang, memproduksi, dan menjaga hari Anda berjalan mulus, sementara Anda hadir sebagai tamu.",
        en: "Weddings and milestone celebrations handled with corporate-grade discipline — one team designs, produces, and steers the day while you arrive as a guest.",
      },
      chips: [
        {
          icon: "heart",
          label: {
            id: "Pernikahan & anniversary",
            en: "Weddings & anniversaries",
          },
        },
        {
          icon: "users",
          label: { id: "400+ tamu, satu tim", en: "400+ guests, one team" },
        },
        {
          icon: "spark",
          label: { id: "Anda hadir sebagai tamu", en: "You arrive as a guest" },
        },
      ],
      cta: { id: "Wujudkan acara impian", en: "Plan your celebration" },
      ctaSub: { id: "Lihat studi kasus", en: "See the case study" },
      tileGlyph: "Personal",
      tileIndex: "05",
      tileIcon: "heart",
      tileTone: "amber",
      visualAlt: {
        id: "Panggung seremonial pernikahan dalam cahaya keemasan bersama para tamu.",
        en: "A wedding ceremony stage in golden light among the guests.",
      },
    },
    work: {
      eyebrow: { id: "Kenapa diatoer", en: "Why diatoer" },
      title: { id: "Disiplin korporat untuk", en: "Corporate discipline for" },
      mark: { id: "hari paling pribadi.", en: "your most personal day." },
      lead: {
        id: "Kami membawa standar produksi yang sama dari panggung korporat ke perayaan keluarga — jadi Anda bisa hadir penuh di momen yang Anda tunggu-tunggu.",
        en: "We bring the same production standard from corporate stages to family celebrations — so you can be fully present for the moments you waited for.",
      },
      items: [
        {
          icon: "heart",
          name: { id: "Desain emosional", en: "Emotional design" },
          text: {
            id: "Cerita dan nilai yang penting bagi Anda menjadi konsep ruang, alur acara, dan suasana.",
            en: "Your story and values become the spatial concept, the flow, and the atmosphere.",
          },
        },
        {
          icon: "cube",
          name: { id: "Produksi & styling", en: "Production & styling" },
          text: {
            id: "Dekor, panggung, AV, dan detail styling dari satu studio — kohesif dari sketsa hingga hari-H.",
            en: "Decor, stage, AV, and styling details from one studio — cohesive from sketch to show day.",
          },
        },
        {
          icon: "users",
          name: { id: "Manajemen tamu", en: "Guest management" },
          text: {
            id: "Undangan, seating, dan koordinasi keluarga dalam satu rencana yang jelas.",
            en: "Invitations, seating, and family coordination live on one clear plan.",
          },
        },
        {
          icon: "shield",
          name: { id: "Ketepatan hari-H", en: "Show-day precision" },
          text: {
            id: "Rundown dan tim produksi menjaga jalannya acara — Anda menikmati, kami mengurus teknis.",
            en: "The rundown and production crew keep the day on track — you enjoy, we handle the technical.",
          },
        },
      ],
    },
    scope: {
      eyebrow: { id: "Ruang lingkup", en: "Scope of work" },
      title: { id: "Perayaan yang", en: "Celebrations we" },
      mark: { id: "kami wujudkan.", en: "bring to life." },
      lead: {
        id: "Dari perayaan keluarga yang hangat hingga pesta berskala besar — konsep, produksi, dan detail di satu tangan.",
        en: "From warm family gatherings to large-scale celebrations — concept, production, and details in one hand.",
      },
      items: {
        id: [
          "Pernikahan & acara lamaran",
          "Anniversary & ulang tahun istimewa",
          "Baby shower & perayaan keluarga",
          "Konsep, dekor & styling",
          "Produksi panggung & AV",
          "Manajemen vendor & hari-H",
          "Koordinasi keluarga & tamu VIP",
          "Dokumentasi & konten kenangan",
        ],
        en: [
          "Weddings & engagements",
          "Anniversaries & milestone birthdays",
          "Baby showers & family celebrations",
          "Concept, decor & styling",
          "Stage production & AV",
          "Vendor & show-day management",
          "Family & VIP coordination",
          "Documentation & keepsake content",
        ],
      },
    },
    journey: {
      eyebrow: { id: "Proses", en: "Process" },
      title: { id: "Dari cerita ke", en: "From your story to" },
      mark: { id: "hari yang indah.", en: "the beautiful day." },
      steps: [
        {
          icon: "eye",
          name: { id: "Cerita & prioritas", en: "Story & priorities" },
          text: {
            id: "Sesi mendengarkan: visi, nilai, dan momen yang wajib hadir di hari Anda.",
            en: "A listening session: your vision, values, and the moments that must happen.",
          },
        },
        {
          icon: "layers",
          name: { id: "Konsep & anggaran", en: "Concept & budget" },
          text: {
            id: "Desain dan estimasi transparan dengan milestone yang jelas sejak awal.",
            en: "Design and a transparent estimate with clear milestones from the start.",
          },
        },
        {
          icon: "cube",
          name: { id: "Produksi & detail", en: "Production & details" },
          text: {
            id: "Dekor, teknis, dan koordinasi tamu disiapkan dengan teliti di belakang layar.",
            en: "Decor, tech, and guest coordination are prepared meticulously behind the scenes.",
          },
        },
        {
          icon: "spark",
          name: { id: "Hari-H", en: "The big day" },
          text: {
            id: "Anda dan tamu menikmati setiap momen — tim memastikan semuanya berjalan sesuai rencana.",
            en: "You and your guests enjoy every moment — the team makes sure it all runs to plan.",
          },
        },
      ],
      note: {
        id: "Jadwal fleksibel mengikuti persiapan Anda — cukup beri tahu kami sejak awal, sisanya kami rapikan.",
        en: "The schedule flexes around your preparations — tell us early, and we handle the rest.",
      },
    },
    cases: {
      eyebrow: { id: "Karya", en: "Work" },
      title: { id: "Sebuah kisah", en: "A story" },
      mark: { id: "perayaan nyata.", en: "worth telling." },
      lead: {
        id: "Contoh bagaimana satu tim utuh menggantikan koordinasi multi-vendor — dan membuat pasangan hadir penuh.",
        en: "An example of how one complete team replaces multi-vendor juggling — and lets the couple show up fully.",
      },
      allLabel: { id: "Lihat semua karya", en: "View all work" },
    },
    cta: {
      eyebrow: { id: "Mulai cerita", en: "Start your story" },
      title: { id: "Mari wujudkan", en: "Let’s make" },
      mark: { id: "acara impian Anda.", en: "your dream day real." },
      lead: {
        id: "Balasan pertama datang dalam 1 hari kerja lewat WhatsApp — mari diskusikan visi Anda.",
        en: "The first reply lands within one business day on WhatsApp — let’s talk about your vision.",
      },
      primary: { id: "Wujudkan acara impian", en: "Plan your celebration" },
    },
  },

  /* ============================================================
     Diatoer Production — fabrication, AV & creative studio
     ============================================================ */
  {
    key: "production",
    route: "production",
    tag: "production",
    tipe: "production",
    brand: { id: "Diatoer Production", en: "Diatoer Production" },
    meta: {
      id: {
        title: "Produksi, Fabrikasi & Konten — Diatoer Production | diatoer.",
        description:
          "Diatoer Production: fabrikasi struktur, AV & lighting, dan konten kreatif dari studio internal. Anggaran langsung membiayai karya — kualitas terkontrol sejak workshop.",
      },
      en: {
        title:
          "Production, Fabrication & Content — Diatoer Production | diatoer.",
        description:
          "Diatoer Production: structural fabrication, AV & lighting, and creative content from an in-house studio. Your budget funds the work itself — quality controlled from the workshop.",
      },
    },
    hero: {
      badge: {
        id: "Fabrikasi, AV & konten kreatif",
        en: "Fabrication, AV & creative content",
      },
      titlePre: {
        id: "Produksi, fabrikasi, dan konten",
        en: "Production, fabrication & content",
      },
      titleMark: { id: "dari satu studio.", en: "from one studio." },
      lead: {
        id: "Struktur panggung, sistem AV, booth, hingga konten kreatif — dikerjakan tim internal dengan satu standar workshop. Anggaran Anda langsung membiayai karya, bukan rantai perantara.",
        en: "Stage structures, AV systems, booths, and creative content — all built in-house to one workshop standard. Your budget funds the work itself, not a chain of middlemen.",
      },
      chips: [
        {
          icon: "cube",
          label: { id: "Fabrikasi in-house", en: "In-house fabrication" },
        },
        {
          icon: "layers",
          label: { id: "AV, sound & lighting", en: "AV, sound & lighting" },
        },
        {
          icon: "spark",
          label: { id: "Konten & media studio", en: "Content & media studio" },
        },
      ],
      cta: { id: "Minta penawaran produksi", en: "Get a production quote" },
      ctaSub: { id: "Lihat studi kasus", en: "See the case study" },
      tileGlyph: "Production",
      tileIndex: "04",
      tileIcon: "cube",
      tileTone: "sun",
      visualAlt: {
        id: "Workshop fabrikasi in-house — struktur panggung sedang dibangun dan diuji.",
        en: "Inside the in-house fabrication workshop — stage structure under build and test.",
      },
    },
    work: {
      eyebrow: { id: "Kenapa in-house", en: "Why in-house" },
      title: { id: "Biaya lebih efisien,", en: "Better efficiency," },
      mark: { id: "kualitas terkontrol.", en: "controlled quality." },
      lead: {
        id: "Empat kemampuan yang saling terhubung — jadi desain, fabrikasi, teknis, dan konten berangkat dari pemahaman yang sama tentang acara Anda.",
        en: "Four connected capabilities — so design, fabrication, tech, and content all start from the same understanding of your event.",
      },
      items: [
        {
          icon: "cube",
          name: { id: "Fabrikasi struktur", en: "Structural fabrication" },
          text: {
            id: "Panggung, booth, dan instalasi dirancang lalu dibangun di workshop kami — presisi dan kokoh.",
            en: "Stages, booths, and installations are designed and built in our workshop — precise and sturdy.",
          },
        },
        {
          icon: "layers",
          name: { id: "Sistem AV & lighting", en: "AV & lighting systems" },
          text: {
            id: "Sound, visual, dan pencahayaan diintegrasikan sejak desain — teknis di hari-H terasa ringan.",
            en: "Sound, visuals, and lighting integrated from the design phase — so show-day tech feels effortless.",
          },
        },
        {
          icon: "users",
          name: { id: "Kru & manajemen", en: "Crew & management" },
          text: {
            id: "Kru terkurasi dikelola satu tim — koordinasi dan keselamatan lapangan terjaga.",
            en: "Curated crews managed by one team — field coordination and safety in check.",
          },
        },
        {
          icon: "lightbulb",
          name: { id: "Studio kreatif", en: "Creative studio" },
          text: {
            id: "Konten, motion, dan materi visual mendukung acara — dan melanjutkan ceritanya setelah selesai.",
            en: "Content, motion, and visual assets support the event — and carry its story afterward.",
          },
        },
      ],
    },
    scope: {
      eyebrow: { id: "Ruang lingkup", en: "Scope of work" },
      title: { id: "Yang bisa dipesan", en: "What you can" },
      mark: { id: "dari studio kami.", en: "order from the studio." },
      lead: {
        id: "Sebagai modul pendukung event Anda, atau sebagai partner produksi penuh — dari konsep hingga bongkar.",
        en: "As modules inside your event, or as a full production partner — from concept to strike.",
      },
      items: {
        id: [
          "Fabrikasi panggung, booth & set",
          "Rigging, sound, lighting & LED",
          "Workshop craft & quality control",
          "Konten kreatif, motion & media",
          "Kru event terkurasi",
          "Dukungan produksi multi-kota",
          "Desain teknis & engineering drawing",
          "Instalasi, operasional & bongkar",
        ],
        en: [
          "Stage, booth & set fabrication",
          "Rigging, sound, lighting & LED",
          "Workshop craft & quality control",
          "Creative content, motion & media",
          "Curated event crews",
          "Multi-city production support",
          "Technical design & engineering drawings",
          "Installation, operations & strike",
        ],
      },
    },
    journey: {
      eyebrow: { id: "Proses", en: "Process" },
      title: { id: "Dari ide ke", en: "From idea to" },
      mark: { id: "karya jadi.", en: "finished build." },
      steps: [
        {
          icon: "eye",
          name: { id: "Konsultasi teknis", en: "Technical consultation" },
          text: {
            id: "Kebutuhan visual dan teknis didiskusikan — dari gambar jadi hingga sekadar ide awal.",
            en: "Visual and technical needs are discussed — from finished drawings to a first idea.",
          },
        },
        {
          icon: "layers",
          name: { id: "Desain & engineering", en: "Design & engineering" },
          text: {
            id: "Dokumen teknis, material, dan jadwal produksi disusun dengan rapi.",
            en: "Technical drawings, materials, and the production schedule are set out cleanly.",
          },
        },
        {
          icon: "cube",
          name: { id: "Fabrikasi & uji", en: "Fabrication & testing" },
          text: {
            id: "Karya dibangun dan diuji di workshop sebelum dikirim ke lokasi acara.",
            en: "The build is made and tested in the workshop before it ships to your venue.",
          },
        },
        {
          icon: "users",
          name: { id: "Instalasi & hari-H", en: "Installation & show day" },
          text: {
            id: "Instalasi, operasional teknis, dan bongkar ditangani satu kru yang terlatih.",
            en: "Installation, technical operations, and strike are handled by one trained crew.",
          },
        },
      ],
      note: {
        id: "Satu standar mutu untuk semua proyek — baik modul kecil maupun produksi multi-kota.",
        en: "One quality standard for every project — from a small module to a multi-city production.",
      },
    },
    cases: {
      eyebrow: { id: "Bukti", en: "Proof" },
      title: { id: "Satu anggaran tur,", en: "One touring budget," },
      mark: { id: "empat kota.", en: "four cities." },
      lead: {
        id: "Studi kasus yang menunjukkan kekuatan fabrikasi in-house: satu desain booth yang dibangun, dikirim, dan dipasang berulang.",
        en: "A case study that shows in-house fabrication at scale: one booth design built, shipped, and installed again and again.",
      },
      allLabel: { id: "Lihat semua karya", en: "View all work" },
    },
    cta: {
      eyebrow: { id: "Minta penawaran", en: "Request a quote" },
      title: { id: "Ceritakan kebutuhan", en: "Tell us about your" },
      mark: { id: "produksi Anda.", en: "production needs." },
      lead: {
        id: "Balasan pertama datang dalam 1 hari kerja lewat WhatsApp — dengan estimasi yang transparan.",
        en: "The first reply lands within one business day on WhatsApp — with a transparent estimate.",
      },
      primary: { id: "Minta penawaran produksi", en: "Get a production quote" },
    },
  },
];

export const serviceKeys: ServiceKey[] = services.map((s) => s.key);

export function serviceByKey(key: ServiceKey): ServiceContent {
  const found = services.find((s) => s.key === key);
  if (!found) throw new Error(`Unknown service key: ${key}`);
  return found;
}
