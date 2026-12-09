"use client";

import { useLocale } from "@/i18n/locale-context";
import { switchLocalePath } from "@/i18n/path";
import type { Locale } from "@/i18n/config";
import { useNavigate } from "@/lib/router-compat";

/** Label and accessible name of the control that switches to the other language. */
export function languageSwitchCopy(locale: Locale): { label: string; labelLong: string } {
  if (locale === "fr") {
    return { label: "English", labelLong: "Afficher cette page en anglais" };
  }
  return { label: "Français", labelLong: "Show this page in French" };
}

/**
 * Switches the page language in place.
 * Reads `window.location` rather than `usePathname()`: the middleware rewrite hides the `/en` suffix from Next's router,
 * so the hook still reports the French path after the address bar has changed.
 */
export function useLanguageSwitch() {
  const { locale, setLocale } = useLocale();
  const navigate = useNavigate();

  const switchLanguage = (next: Locale = locale === "fr" ? "en" : "fr") => {
    if (next === locale) return;
    const href = switchLocalePath(window.location.pathname, next, window.location.search, window.location.hash);
    setLocale(next);
    navigate(href);
  };

  return { locale, switchLanguage };
}

/** One button that switches to the other language. The label is the language you get. */
export function LanguageSwitch({ className = "" }: { className?: string }) {
  const { locale, switchLanguage } = useLanguageSwitch();
  const copy = languageSwitchCopy(locale);

  return (
    <button
      type="button"
      className={`st-lang-switch ${className}`.trim()}
      onClick={() => switchLanguage()}
      aria-label={copy.labelLong}
      lang={locale === "fr" ? "en" : "fr"}
    >
      {copy.label}
    </button>
  );
}
