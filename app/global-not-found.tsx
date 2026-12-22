import type { Metadata } from "next";
import "@/styles/globals.css";
import "@/styles/pages.css";
import { cairo, tajawal } from "@/fonts";
import { LogoMark } from "@/components/brand/Logo";
import fr from "@/i18n/fr.json";
import ar from "@/i18n/ar.json";
import en from "@/i18n/en.json";
import { withBase } from "@/config/site";

// One 404 for the whole site, in French, English and Arabic (three root layouts). Exported as out/404.html.
export const metadata: Metadata = {
  title: `${fr.meta.notFound.title} · ${ar.meta.notFound.title}`,
  description: fr.meta.notFound.description,
  robots: { index: false },
  icons: { icon: withBase("/favicon.svg") },
};

export default function GlobalNotFound() {
  return (
    <html lang="fr" className={`${cairo.variable} ${tajawal.variable}`}>
      <body>
        <main className="nf">
          <div>
            <LogoMark id="nf" decorative />
            <h1>{fr.notFound.title}</h1>
            <p>{fr.notFound.text}</p>
            <div lang="en" style={{ marginTop: 20 }}>
              <h2 style={{ fontSize: "1.4rem" }}>{en.notFound.title}</h2>
              <p>{en.notFound.text}</p>
            </div>
            <div lang="ar" dir="rtl" style={{ marginTop: 20 }}>
              <h2 style={{ fontSize: "1.6rem" }}>{ar.notFound.title}</h2>
              <p>{ar.notFound.text}</p>
            </div>
            <div className="btn-row">
              <a className="btn btn-primary" href={withBase("/")}>{fr.notFound.back}</a>
              <a className="btn btn-secondary" href={withBase("/en/")} lang="en">{en.notFound.back}</a>
              <a className="btn btn-secondary" href={withBase("/ar/")} lang="ar">{ar.notFound.back}</a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
