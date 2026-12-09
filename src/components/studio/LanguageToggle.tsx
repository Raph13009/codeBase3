"use client";

import { useLocale } from "@/i18n/locale-context";
import { useLocation, useNavigate } from "@/lib/router-compat";
import type { Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";

/** Compact FR | EN control. Navigates to the same page in the other locale. */
export function LanguageToggle({ className = "" }: { className?: string }) {
  const { locale, switchTo } = useLocale();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const ui = getUi(locale);

  const go = (next: Locale) => {
    if (next === locale) return;
    navigate(switchTo(next, pathname, search, hash));
  };

  return (
    <div className={`st-lang ${className}`.trim()} role="group" aria-label={ui.lang.switchTo}>
      {(["fr", "en"] as Locale[]).map((code) => (
        <button
          key={code}
          type="button"
          className="st-lang-btn"
          aria-pressed={locale === code}
          onClick={() => go(code)}
        >
          {code === "fr" ? ui.lang.fr : ui.lang.en}
        </button>
      ))}
    </div>
  );
}
