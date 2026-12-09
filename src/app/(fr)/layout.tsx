import type { ReactNode } from "react";
import type { Viewport } from "next";
import { SiteDocument } from "../document";
import { getLocale } from "@/i18n/get-locale";

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0B1028" };

/** Root layout of the main site (FR by default, EN via /en suffix). */
export default async function FrenchRootLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  return <SiteDocument lang={locale}>{children}</SiteDocument>;
}
