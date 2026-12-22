import { Cairo, Tajawal } from "next/font/google";

// Downloaded from Google Fonts at build time and self-hosted (no request to Google at runtime).
export const cairo = Cairo({
  subsets: ["latin", "arabic"],
  weight: ["700", "800"],
  display: "swap",
  variable: "--font-cairo",
});

export const tajawal = Tajawal({
  subsets: ["latin", "arabic"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-tajawal",
});
