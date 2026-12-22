import type { ReactNode } from "react";
import type { Viewport } from "next";
import { Document } from "@/components/layout/Document";

export const viewport: Viewport = { themeColor: "#14254a", width: "device-width", initialScale: 1 };

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return <Document locale="en">{children}</Document>;
}
