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

/* ---- Route map (1:1 per static page key) ----
   Service pages are deliberately NOT here: they are content-driven and
   their URLs come from each entry's `slug` — see serviceHref() below. */
export const routeKeys = ["home", "work", "about", "contact"] as const;
export type RouteKey = (typeof routeKeys)[number];

export const routes: Record<Locale, Record<RouteKey, string>> = {
  id: {
    home: "/",
    work: "/karya",
    about: "/tentang",
    contact: "/kontak",
  },
  en: {
    home: "/en/",
    work: "/en/work",
    about: "/en/about",
    contact: "/en/contact",
  },
};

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

/** A per-locale URL segment pair, e.g. { id: "acara-korporat", en: "corporate-events" }. */
export type BiUrl = { id: string; en: string };

/**
 * Service-page route from a content URL pair (dynamic).
 * ID → /layanan/<url.id>, EN → /en/services/<url.en>.
 */
export function serviceHref(locale: Locale, url: BiUrl): string {
  return locale === "en" ? `/en/services/${url.en}` : `/layanan/${url.id}`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === "id" ? "en" : "id";
}

/** Cross-locale link for the language switcher (keeps current page). */
export function localizedHref(routeKey: RouteKey, locale: Locale): string {
  return routes[locale][routeKey];
}

/* ---- WhatsApp deep links ---- */

/**
 * v1 form destination. The number is passed in because it is content
 * (Pages CMS → Site copy → Contact) — pass `site.contact.whatsapp.number`.
 */
export function waLink(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/* ---- Shared UI copy ----------------------------------------
   Only what still belongs to the code: the brand wordmark. Everything
   else — footer, header menu, contact details, contact-form copy and
   accessibility labels — is content, edited in Pages CMS via
   src/content/site/site.json.
   ------------------------------------------------------------ */
export interface NavItem {
  label: string;
  href?: string;
  /** Filled at render time from the services collection (header nav). */
  dynamic?: "services";
  children?: { label: string; href: string }[];
}

export type Ui = {
  /** The logo wordmark. Not editable: the logo image spells it. */
  brand: { name: string };
};

export const ui: Record<Locale, Ui> = {
  id: { brand: { name: "diatoer." } },
  en: { brand: { name: "diatoer." } },
};
