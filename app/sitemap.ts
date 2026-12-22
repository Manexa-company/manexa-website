import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { software } from "@/config/software";
import { allPaths, getDict, LOCALES, path, ROUTES, servicePath, softwarePath, type Locale, type RouteKey } from "@/i18n";

export const dynamic = "force-static";

type Entry = { paths: Record<Locale, string>; priority: number };

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: Entry[] = (Object.keys(ROUTES) as RouteKey[]).map((k) => ({
    paths: allPaths((l) => path(l, k)),
    priority: k === "home" ? 1 : /mentions|privacy|terms|deletion/.test(k) ? 0.3 : 0.8,
  }));
  getDict("fr").services.items.forEach((s) => entries.push({ paths: allPaths((l) => servicePath(l, s.id)), priority: 0.7 }));
  software.forEach((s) => entries.push({ paths: allPaths((l) => softwarePath(l, s.slug)), priority: 0.7 }));
  return entries.flatMap((e) =>
    LOCALES.map((l) => ({
      url: `${site.url}${e.paths[l]}`,
      changeFrequency: "monthly" as const,
      priority: e.priority,
      alternates: { languages: Object.fromEntries(LOCALES.map((x) => [x, `${site.url}${e.paths[x]}`])) },
    })),
  );
}
