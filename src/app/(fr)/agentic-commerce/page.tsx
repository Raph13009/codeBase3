import type { Metadata } from "next";
import AgenticCommerce from "@/views/AgenticCommerce";
import { getLocale } from "@/i18n/get-locale";
import { localeAlternatesFor } from "@/i18n/alternates";
import { getDictionary } from "@/lib/agentic-commerce/i18n/get-dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: localeAlternatesFor("/agentic-commerce", locale),
  };
}

export default function Page() {
  return <AgenticCommerce />;
}
