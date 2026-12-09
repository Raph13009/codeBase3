"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { defaultLocale, LOCALE_COOKIE, type Locale } from "./config";
import { detectLocaleFromPath, localePath as buildLocalePath, stripLocale, switchLocalePath } from "./path";

type LocaleApi = {
  locale: Locale;
  localePath: (href: string) => string;
  switchTo: (next: Locale, pathname: string, search?: string, hash?: string) => string;
  strip: (pathname: string) => string;
  /** Updates the visible language immediately. The URL is updated separately by the language button. */
  setLocale: (next: Locale) => void;
};

const LocaleContext = createContext<LocaleApi>({
  locale: defaultLocale,
  localePath: (href) => buildLocalePath(href, defaultLocale),
  switchTo: (next, pathname, search, hash) => switchLocalePath(pathname, next, search, hash),
  strip: stripLocale,
  setLocale: () => {},
});

function persistLocale(next: Locale) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = next;
  document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}

/**
 * Locale shown on screen. The server passes the locale of the first request; after that the
 * value lives on the client. The root layout does not re-render on client navigations, and the
 * middleware rewrites `/page/en` back to `/page`, so reading the locale only from that prop
 * left the previous language on screen until a full reload.
 */
export function LocaleProvider({ locale: initial, children }: { locale: Locale; children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initial);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    persistLocale(next);
  }, []);

  // Back / forward: the address bar still has the /en suffix (usePathname() does not).
  useEffect(() => {
    const sync = () => {
      const fromPath = detectLocaleFromPath(window.location.pathname);
      setLocaleState(fromPath);
      persistLocale(fromPath);
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const value = useMemo<LocaleApi>(
    () => ({
      locale,
      localePath: (href) => buildLocalePath(href, locale),
      switchTo: (next, pathname, search = "", hash = "") => switchLocalePath(pathname, next, search, hash),
      strip: stripLocale,
      setLocale,
    }),
    [locale, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}
