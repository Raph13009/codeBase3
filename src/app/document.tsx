/**
 * The <html> document shared by the two root layouts (French site, English agentic commerce page): what index.html
 * held in the Vite version. The Lovable editor script (cdn.gpteng.co) is not carried over: it only served the Lovable
 * editor, which no longer edits this repository.
 */
import type { ReactNode } from "react";
import Script from "next/script";
import { Providers } from "./providers";
import { LocaleProvider } from "@/i18n/locale-context";
import type { Locale } from "@/i18n/config";
// Same stylesheets, in the same order, as the single CSS file of the Vite build: loaded on every page (the page
// transition curtain, styled in studio-pages.css, is on every page too).
import "@/styles/studio.css";
import "@/styles/agentic-commerce.css";
import "@/styles/studio-pages.css";
import "@/styles/offer.css";
import "@/index.css";

export function SiteDocument({ lang, children }: { lang: string; children: ReactNode }) {
  const locale = (lang === "en" ? "en" : "fr") as Locale;
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <meta name="author" content="Siveva" />
        {/* Favicons: Siveva geometric monogram */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#274DE9" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <meta name="msapplication-TileColor" content="#274DE9" />
        <meta name="theme-color" content="#274DE9" />
      </head>
      <body suppressHydrationWarning>
        <LocaleProvider locale={locale}>
          <Providers>{children}</Providers>
          {/* Google tag (gtag.js) */}
          <Script src="https://www.googletagmanager.com/gtag/js?id=G-8WY18DVJ39" strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-8WY18DVJ39');`}
          </Script>
        </LocaleProvider>
      </body>
    </html>
  );
}
