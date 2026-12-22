import published from "./downloads.json";

/**
 * Trial downloads.
 *
 * Installers live in the PUBLIC repo `Manexa-company/downloads` (installers only, no source code):
 * one GitHub release per software (tag = `release` below), always with the same file names.
 * Each software's own build uploads its new installer there when a version tag (v1.2.3) is pushed.
 *
 * `npm run downloads` (run by the GitHub Pages build) reads those releases and writes downloads.json:
 * version, size and link of every file that really exists. A software with no published file shows
 * « Demander la version d'essai » (WhatsApp) instead, so the site never links to a missing file.
 */
export const DOWNLOADS_REPO = "Manexa-company/downloads";

export type Platform = "windows" | "android";

export type Software = {
  slug: "atelier" | "pos" | "payments" | "tasmim3d";
  name: string;
  /** Tag of the software's release in the downloads repo. */
  release: string;
  /** Files of that release, one per platform (same name at every version). */
  files: { platform: Platform; name: string }[];
  /** Accent colour of the card's left border and demo. */
  color: string;
  /**
   * Real screenshot (optional). Put a WebP/AVIF file in public/software/ (e.g. "/software/pos.webp", ~1200 px wide)
   * and set its size: it then replaces the animated HTML mockup. null = animated mockup.
   */
  screenshot: { src: string; width: number; height: number } | null;
};

// TODO: confirmer les fonctionnalités de chaque logiciel (textes dans src/i18n/fr.json, ar.json et en.json → software.items).
export const software: Software[] = [
  {
    slug: "atelier", name: "Manexa Atelier", release: "atelier",
    files: [{ platform: "windows", name: "Manexa-Atelier-Setup.exe" }],
    color: "#4d79bf", screenshot: null,
  },
  {
    slug: "pos", name: "Manexa POS", release: "pos",
    files: [{ platform: "windows", name: "Manexa-POS-Setup.exe" }],
    color: "#4cc2df", screenshot: null,
  },
  {
    slug: "payments", name: "Manexa Payments", release: "facilite",
    files: [{ platform: "windows", name: "Manexa-Payments-Setup.exe" }],
    color: "#2a8fa8", screenshot: null,
  },
  {
    slug: "tasmim3d", name: "Manexa Tasmim 3D", release: "tasmim-3d",
    files: [
      { platform: "windows", name: "Manexa-Tasmim-3D-Setup.exe" },
      { platform: "android", name: "Manexa-Tasmim-3D.apk" },
    ],
    color: "#7b61c9", screenshot: null,
  },
];

type Published = Record<string, { version: string; assets: Record<string, { url: string; size: number }> }>;

export type Download = { platform: Platform; url: string; size: number };

/** The files of this software that are really published, in the order of `files`. */
export function downloadsOf(sw: Software): Download[] {
  const release = (published as Published)[sw.release];
  if (!release) return [];
  return sw.files.flatMap((f) => {
    const asset = release.assets[f.name];
    return asset ? [{ platform: f.platform, url: asset.url, size: asset.size }] : [];
  });
}

export function versionOf(sw: Software): string | null {
  return downloadsOf(sw).length ? ((published as Published)[sw.release]?.version ?? null) : null;
}

export function hasDownload(sw: Software): boolean {
  return downloadsOf(sw).length > 0;
}

/** 48 Mo / 48 MB / 48 م.ب */
export function sizeText(bytes: number, unit: string): string {
  return `${Math.max(1, Math.round(bytes / 1_000_000))} ${unit}`;
}
