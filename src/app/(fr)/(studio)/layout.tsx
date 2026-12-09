import type { ReactNode } from "react";
import StudioLayout from "@/components/studio/StudioLayout";
import { getLocale } from "@/i18n/get-locale";

/** Header, footer, smooth scroll and cursor shared by the studio pages. */
export default async function StudioGroupLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  return <StudioLayout locale={locale}>{children}</StudioLayout>;
}
