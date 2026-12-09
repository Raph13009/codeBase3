"use client";

import { createContext, useContext, type ReactNode } from "react";
import { defaultLocale, type Locale } from "./config";
import { localePath as buildLocalePath, stripLocale, switchLocalePath } from "./path";

type LocaleApi = {
  locale: Locale;
  localePath: (href: string) => string;
  switchTo: (next: Locale, pathname: string, search?: string, hash?: string) => string;
  strip: (pathname: string) => string;
};

const LocaleContext = createContext<LocaleApi>({
  locale: defaultLocale,
  localePath: (href) => buildLocalePath(href, defaultLocale),
  switchTo: (next, pathname, search, hash) => switchLocalePath(pathname, next, search, hash),
  strip: stripLocale,
});

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value: LocaleApi = {
    locale,
    localePath: (href) => buildLocalePath(href, locale),
    switchTo: (next, pathname, search = "", hash = "") => switchLocalePath(pathname, next, search, hash),
    strip: stripLocale,
  };
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}
