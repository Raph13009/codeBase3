"use client";

import { useEffect } from "react";
import { getDictionary } from "@/lib/agentic-commerce/i18n/get-dictionary";
import { AgenticLandingPage } from "@/components/agentic-commerce/LandingPage";
import { AgenticCommerceMeta } from "@/components/agentic-commerce/AgenticCommerceMeta";
import { useLocale } from "@/i18n/locale-context";
import "@/styles/agentic-commerce.css";

const AgenticCommerce = () => {
  const { locale } = useLocale();
  const dict = getDictionary(locale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    // Global `overflow-x: hidden` on html/body breaks `position: sticky`
    // (pinned capabilities stage). `clip` hides overflow without creating a scroll container.
    const html = document.documentElement;
    const { body } = document;
    const prev = [html.style.overflowX, body.style.overflowX];
    html.style.overflowX = "clip";
    body.style.overflowX = "clip";
    return () => {
      html.style.overflowX = prev[0];
      body.style.overflowX = prev[1];
    };
  }, []);

  return (
    <div className="agentic-commerce js min-h-screen">
      <AgenticCommerceMeta locale={locale} dict={dict} />
      <AgenticLandingPage key={locale} locale={locale} dict={dict} />
    </div>
  );
};

export default AgenticCommerce;
