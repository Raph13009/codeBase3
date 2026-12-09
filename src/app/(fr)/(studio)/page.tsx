import type { Metadata } from "next";
import { HOME_META } from "@/content/home";
import * as homeEn from "@/content/en/home";
import { localeAlternatesFor } from "@/i18n/alternates";
import { getLocale } from "@/i18n/get-locale";
import StudioHome from "@/views/StudioHome";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const meta = locale === "en" ? homeEn.HOME_META : HOME_META;
  return {
    title: meta.title,
    description: meta.description,
    alternates: localeAlternatesFor("/", locale),
  };
}

export default function Page() {
  return <StudioHome />;
}
