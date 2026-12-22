/**
 * Site-wide settings. Every value marked TODO must be filled in before going live
 * (the README lists them; `npm run todos` regenerates the list).
 */

export type MetaTechProviderStatus = "none" | "pending" | "approved";

export const site = {
  name: "Manexa",
  /** Public URL, no trailing slash. TODO: real domain (e.g. https://www.manexa.dz). Used for canonical, sitemap, OG. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://manexa.example",

  phone: {
    display: "0699 97 77 28",
    tel: "+213699977728",
  },
  /** WhatsApp number in international format without "+" (wa.me links). */
  whatsapp: "213699977728",
  email: "contact@manexa-tech.com",
  /** City (and wilaya) as displayed in each language. */
  city: { fr: "Sétif", ar: "سطيف", en: "Sétif" },
  country: { fr: "Algérie", ar: "الجزائر", en: "Algeria" },
  wilaya: "Sétif",
  address: "TODO: adresse complète", // TODO: adresse (identique aux documents officiels pour Meta)
  /** Google Maps link for the contact page. TODO */
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=S%C3%A9tif%2C%20Alg%C3%A9rie", // TODO: lien exact une fois l'adresse connue

  social: {
    facebook: "https://www.facebook.com/profile.php?id=61590461465639",
    instagram: "https://www.instagram.com/manexa_software/",
  },

  /** Legal identity: shown identically in the footer and on the legal pages. */
  legal: {
    ownerName: "[PRÉNOM NOM]", // TODO
    autoEntrepreneurNumber: "[NUMÉRO AUTO-ENTREPRENEUR]", // TODO
    nif: "[NIF]", // TODO
    address: "[ADRESSE]", // TODO
    wilaya: "Sétif", // displayed per language through site.city (see fill() in src/i18n/index.ts)
    dataRetention: "TODO: durée de conservation", // TODO: ex. « 12 mois après la fin du contrat »
    deletionDelay: "TODO: délai", // TODO: ex. « 30 jours »
  },

  /** Last update date of each legal page (ISO). */
  legalUpdated: {
    mentions: "2026-11-12",
    privacy: "2026-11-12",
    terms: "2026-11-12",
    deletion: "2026-11-12",
  },

  /**
   * Meta status. "none" (default) hides any mention. "pending" shows
   * « Manexa est en cours de validation comme fournisseur technologique Meta. »
   * Only "approved" may later allow partner wording/logos (not implemented on purpose).
   */
  META_TECH_PROVIDER_STATUS: "none" as MetaTechProviderStatus,

  /**
   * Privacy-friendly analytics hook (no cookies). Leave null for no analytics.
   * Example: { src: "https://plausible.io/js/script.js", domain: "manexa.dz" }
   */
  analytics: null as null | { src: string; domain: string },
} as const;

/** Sub-folder of the site ("" at the root of a domain). Next adds it to <Link> and assets; plain <a> use withBase(). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBase(href: string): string {
  return href.startsWith("/") ? `${BASE_PATH}${href}` : href;
}

export function waLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** "Sétif, Algérie" / "سطيف، الجزائر" / "Sétif, Algeria" */
export function cityLine(locale: "fr" | "ar" | "en"): string {
  return `${site.city[locale]}${locale === "ar" ? "، " : ", "}${site.country[locale]}`;
}

export function isTodo(value: string | null | undefined): boolean {
  return !value || value.includes("TODO");
}
