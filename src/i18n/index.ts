import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import fr from "./fr.json";
import ar from "./ar.json";
import en from "./en.json";
import { site, withBase } from "@/config/site";

export type Locale = "fr" | "ar" | "en";
export type Dict = typeof fr;

export const LOCALES: Locale[] = ["fr", "ar", "en"];
/** Native name of each language (language switch) and a short label for small screens. */
export const LANG_NAMES: Record<Locale, { name: string; short: string }> = {
  fr: { name: "Français", short: "FR" },
  ar: { name: "العربية", short: "ع" },
  en: { name: "English", short: "EN" },
};

// ar.json and en.json must have exactly the same shape as fr.json (checked by TypeScript here).
const arDict: Dict = ar;
const enDict: Dict = en;
const dicts: Record<Locale, Dict> = { fr, ar: arDict, en: enDict };

export function getDict(locale: Locale): Dict {
  return dicts[locale];
}

export const ROUTES = {
  home: "/",
  software: "/logiciels/",
  assistant: "/assistant-ia/",
  contact: "/contact/",
  mentions: "/mentions-legales/",
  privacy: "/confidentialite/",
  terms: "/conditions/",
  deletion: "/suppression-des-donnees/",
} as const;
export type RouteKey = keyof typeof ROUTES;

/** French at the root, Arabic under /ar/, English under /en/ (same slugs in every language). */
export function prefix(locale: Locale): string {
  return locale === "fr" ? "" : `/${locale}`;
}

export function path(locale: Locale, route: RouteKey, hash?: string): string {
  const base = `${prefix(locale)}${ROUTES[route]}`;
  return hash ? `${base}#${hash}` : base;
}

export function otherLocales(locale: Locale): Locale[] {
  return LOCALES.filter((l) => l !== locale);
}

/** The same page in every language. */
export function allPaths(fn: (l: Locale) => string): Record<Locale, string> {
  return { fr: fn("fr"), ar: fn("ar"), en: fn("en") };
}

/** Replace {variables} with values from site.ts (and extra values). */
export function fill(text: string, locale: Locale, extra: Record<string, string> = {}): string {
  const d = getDict(locale);
  // In Arabic text, isolate LTR values so "0699 97 77 28" is not reordered by the bidi algorithm.
  const ltr = (v: string) => (locale === "ar" ? `⁦${v}⁩` : v);
  const base: Record<string, string> = {
    phone: ltr(site.phone.display),
    email: ltr(site.email),
    ...site.legal,
    wilaya: site.city[locale], // Sétif / سطيف
    ...extra,
  };
  const legalLine = d.footer.legalLine.replace(/\{(\w+)\}/g, (_, k) => base[k] ?? `{${k}}`);
  const values: Record<string, string> = { ...base, legalLine };
  return text.replace(/\{(\w+)\}/g, (_, k) => values[k] ?? `{${k}}`);
}

/** Detail pages: one per service and one per software (same slug in every language). */
export function servicePath(locale: Locale, slug: string): string {
  return `${prefix(locale)}/services/${slug}/`;
}
export function softwarePath(locale: Locale, slug: string): string {
  return `${prefix(locale)}/logiciels/${slug}/`;
}

const OG_LOCALE: Record<Locale, string> = { fr: "fr_DZ", ar: "ar_DZ", en: "en_US" };

/** Share image of a page; falls back to the French one if the image for this language was not generated yet. */
function ogImage(locale: Locale, key: string): string {
  const file = `/og/${locale}-${key}.png`;
  return existsSync(join(process.cwd(), "public", file)) ? file : `/og/fr-${key}.png`;
}

/** Metadata from explicit paths: title, description, canonical, hreflang alternates, Open Graph. */
export function metaFor(locale: Locale, paths: Record<Locale, string>, title: string, description: string, ogKey: string): Metadata {
  const og = ogImage(locale, ogKey);
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: {
      canonical: paths[locale],
      languages: { fr: paths.fr, ar: paths.ar, en: paths.en, "x-default": paths.fr },
    },
    openGraph: {
      type: "website",
      siteName: "Manexa",
      title,
      description,
      url: paths[locale],
      locale: OG_LOCALE[locale],
      images: [{ url: og, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [og] },
    icons: { icon: withBase("/favicon.svg") },
  };
}

/** Metadata of a fixed page (home, contact, legal…). */
export function pageMetadata(locale: Locale, route: RouteKey, metaKey: keyof Dict["meta"]): Metadata {
  const m = getDict(locale).meta[metaKey] as { title: string; description: string };
  return metaFor(locale, allPaths((l) => path(l, route)), m.title, m.description, route);
}

const DATE_LOCALE: Record<Locale, string> = { fr: "fr-DZ", ar: "ar-DZ", en: "en-GB" };

export function formatDate(iso: string, locale: Locale): string {
  return new Date(iso + "T12:00:00Z").toLocaleDateString(DATE_LOCALE[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    numberingSystem: "latn",
  } as Intl.DateTimeFormatOptions);
}
