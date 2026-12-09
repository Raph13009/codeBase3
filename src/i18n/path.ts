import { defaultLocale, type Locale } from "./config";

/** Split path and hash/query. */
export function splitPath(href: string): { pathname: string; search: string; hash: string } {
  const hashIdx = href.indexOf("#");
  const searchIdx = href.indexOf("?");
  let pathname = href;
  let search = "";
  let hash = "";
  if (hashIdx >= 0) {
    hash = href.slice(hashIdx);
    pathname = href.slice(0, hashIdx);
  }
  const base = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
  const q = base.indexOf("?");
  if (q >= 0) {
    search = base.slice(q);
    pathname = base.slice(0, q);
  } else if (hashIdx < 0 && searchIdx >= 0) {
    search = href.slice(searchIdx);
    pathname = href.slice(0, searchIdx);
  }
  if (!pathname) pathname = "/";
  return { pathname, search, hash };
}

/** True when the last segment is the English suffix. */
export function pathHasEnSuffix(pathname: string): boolean {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return clean === "/en" || clean.endsWith("/en");
}

/** Canonical FR path (no /en suffix). */
export function stripLocale(pathname: string): string {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/en") return "/";
  if (clean.endsWith("/en")) {
    const base = clean.slice(0, -3);
    return base || "/";
  }
  return clean === "" ? "/" : clean;
}

export function detectLocaleFromPath(pathname: string): Locale {
  return pathHasEnSuffix(pathname) ? "en" : defaultLocale;
}

/**
 * Build a localized href. External URLs, hashes-only and mailto stay unchanged.
 * FR: no suffix. EN: append `/en` (home becomes `/en`).
 */
export function localePath(href: string, locale: Locale): string {
  if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) return href;
  if (href.startsWith("#")) return href;

  const { pathname, search, hash } = splitPath(href);
  if (!pathname.startsWith("/")) return href;

  const base = stripLocale(pathname);
  if (locale === "fr") return `${base}${search}${hash}`;
  if (base === "/") return `/en${search}${hash}`;
  return `${base}/en${search}${hash}`;
}

/** Switch the current path to another locale, keeping search/hash. */
export function switchLocalePath(pathname: string, locale: Locale, search = "", hash = ""): string {
  return localePath(`${stripLocale(pathname)}${search}${hash}`, locale);
}
