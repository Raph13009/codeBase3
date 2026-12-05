import { intentPages, landingIaLocale } from "./pages-ia";
import { sectorPages, sectorsHub } from "./pages-sectors";
import { servicePages, servicesHub } from "./pages-services";
import type { PageDef } from "./types";

/**
 * Registry of every content page. Adding a page here is enough to get its
 * route, its sitemap entry, its prerendered HTML and its structured data.
 */
export const PAGES: PageDef[] = [
  servicesHub,
  ...servicePages,
  landingIaLocale,
  ...intentPages,
  sectorsHub,
  ...sectorPages,
];

export const findPage = (path: string) => PAGES.find((p) => p.path === path);
