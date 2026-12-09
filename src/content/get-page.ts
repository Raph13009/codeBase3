import type { Locale } from "@/i18n/config";
import { defaultLocale } from "@/i18n/config";
import { PAGES as PAGES_FR, findPage as findPageFr } from "./pages";
import type { PageDef } from "./types";

import {
  intentPages as intentPagesEn,
  landingIaLocale as landingIaLocaleEn,
} from "./en/pages-ia";
import { sectorPages as sectorPagesEn, sectorsHub as sectorsHubEn } from "./en/pages-sectors";
import { servicePages as servicePagesEn, servicesHub as servicesHubEn } from "./en/pages-services";

/** English commercial PageDef registry (mirrors FR paths). */
export const PAGES_EN: PageDef[] = [
  servicesHubEn,
  ...servicePagesEn,
  landingIaLocaleEn,
  ...intentPagesEn,
  sectorsHubEn,
  ...sectorPagesEn,
];

export function getPages(locale: Locale = defaultLocale): PageDef[] {
  return locale === "en" ? PAGES_EN : PAGES_FR;
}

export function getPage(path: string, locale: Locale = defaultLocale): PageDef | undefined {
  if (locale === "en") return PAGES_EN.find((p) => p.path === path);
  return findPageFr(path);
}

/** @deprecated Prefer getPage(path, locale). Kept for FR-only call sites. */
export { findPageFr as findPage, PAGES_FR as PAGES };
