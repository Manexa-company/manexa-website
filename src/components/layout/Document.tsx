import type { ReactNode } from "react";
import "@/styles/globals.css";
import "@/styles/home.css";
import "@/styles/mockups.css";
import "@/styles/pages.css";
import { cairo, tajawal } from "@/fonts";
import { site } from "@/config/site";
import type { Locale } from "@/i18n";
import { MotionRoot } from "@/motion/MotionRoot";

/** <html>/<body> shell shared by the French and Arabic root layouts. */
export function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${cairo.variable} ${tajawal.variable}`}>
      <body>
        {children}
        <MotionRoot />
        {site.analytics ? <script defer data-domain={site.analytics.domain} src={site.analytics.src} /> : null}
      </body>
    </html>
  );
}
