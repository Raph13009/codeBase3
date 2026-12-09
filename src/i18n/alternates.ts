import type { Metadata } from "next";
import { absoluteUrl } from "@/content/site";
import { localePath, stripLocale } from "./path";

/** Next.js Metadata.alternates for FR/EN (+ x-default → FR). */
export function localeAlternates(path: string): NonNullable<Metadata["alternates"]> {
  const base = stripLocale(path);
  const fr = localePath(base, "fr");
  const en = localePath(base, "en");
  return {
    canonical: absoluteUrl(fr), // overridden by callers for current locale when needed
    languages: {
      fr: absoluteUrl(fr),
      en: absoluteUrl(en),
      "x-default": absoluteUrl(fr),
    },
  };
}

export function localeAlternatesFor(path: string, locale: "fr" | "en"): NonNullable<Metadata["alternates"]> {
  const base = stripLocale(path);
  const current = localePath(base, locale);
  const fr = localePath(base, "fr");
  const en = localePath(base, "en");
  return {
    canonical: absoluteUrl(current),
    languages: {
      fr: absoluteUrl(fr),
      en: absoluteUrl(en),
      "x-default": absoluteUrl(fr),
    },
  };
}
