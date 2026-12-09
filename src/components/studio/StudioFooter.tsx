"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, StLink, useGSAP } from "@/components/studio/motion";
import { BMark } from "@/components/studio/BMark";
import { CONTACT_EMAIL, LINKEDIN_URL } from "@/components/studio/data";
import { useLocale } from "@/i18n/locale-context";
import { getUi } from "@/i18n/ui";
import { getIaLinks, getMenuPages, getSectorLinks, getServiceLinks } from "@/i18n/nav";
import type { NavLink } from "@/content/nav";

/** Columns, legal line and the giant wordmark rising from the bottom edge. */
export function StudioFooter() {
  const rootRef = useRef<HTMLElement>(null);
  const { locale } = useLocale();
  const ui = getUi(locale);

  const studio: NavLink[] = [
    { label: ui.nav.projects, href: "/realisations" },
    { label: ui.nav.blog, href: "/blog" },
    { label: ui.nav.studio, href: "/about" },
    ...getMenuPages(locale),
  ];

  const columns: { title: string; links: NavLink[] }[] = [
    { title: ui.footer.services, links: getServiceLinks(locale) },
    { title: ui.footer.iaLocale, links: getIaLinks(locale) },
    { title: ui.footer.sectors, links: getSectorLinks(locale) },
    { title: ui.footer.studio, links: studio },
  ];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".st-wordmark > *",
          { yPercent: 70 },
          {
            yPercent: 0,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: { trigger: ".st-wordmark", start: "top bottom", end: "bottom bottom", scrub: true },
          },
        );
      });
    },
    { scope: rootRef },
  );

  return (
    <footer className="st-footer" ref={rootRef}>
      <div className="st-foot-grid">
        <div className="st-foot-brand">
          <BMark />
          <p>{ui.footer.blurb}</p>
          <p className="st-foot-contact">
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <StLink href={LINKEDIN_URL}>LinkedIn</StLink>
          </p>
        </div>
        {columns.map((col) => (
          <nav className="st-foot-col" aria-label={col.title} key={col.title}>
            <h3>{col.title}</h3>
            <ul>
              {col.links.map((link) => (
                <li key={link.href}>
                  <StLink href={link.href}>{link.label}</StLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="st-foot-legal">
        <span>© 2026 BoostAI Consulting</span>
        <nav aria-label={locale === "en" ? "Legal" : "Informations légales"}>
          <StLink href="/ocr-terms">{ui.footer.privacy}</StLink>
          <span>{ui.footer.legal}</span>
        </nav>
        <span>{ui.footer.rights}</span>
      </div>

      <div className="st-wordmark" aria-hidden="true">
        <BMark />
        <span className="w">
          Boost<em>AI</em>
        </span>
      </div>
    </footer>
  );
}
