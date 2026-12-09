"use client";

import { useContext, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useLocation } from "@/lib/router-compat";
import { useLocale } from "@/i18n/locale-context";
import { getUi } from "@/i18n/ui";
import { getIaLinks, getMainNav, getMenuPages, getSectorLinks, getServiceLinks } from "@/i18n/nav";
import { LenisContext, StLink } from "@/components/studio/motion";
import { BMark } from "@/components/studio/BMark";
import { LanguageSwitch } from "@/components/studio/LanguageSwitch";
import type { NavLink } from "@/content/nav";
import { stripLocale } from "@/i18n/path";

type Mega = "services" | "secteurs";

function currentHref(pathname: string, mainHrefs: string[]) {
  const path = stripLocale(pathname);
  if (/^\/(project|agent)\//.test(path)) return "/realisations";
  return mainHrefs
    .filter((h) => path === h || path.startsWith(`${h}/`))
    .sort((a, b) => b.length - a.length)[0];
}

function cta(pathname: string, labels: { start: string; diagnostic: string }) {
  const path = stripLocale(pathname);
  if (path === "/") return { href: "#contact", label: labels.start };
  if (path === "/contact") return { href: "#formulaire", label: labels.start };
  if (path.startsWith("/services") || path.startsWith("/secteurs")) {
    const ia = path.startsWith("/services/ia-locale") || path.startsWith("/secteurs");
    return { href: "#diagnostic", label: ia ? labels.diagnostic : labels.start };
  }
  return { href: "/contact", label: labels.start };
}

/** Fixed header in difference blend, with a paper mega menu for Services and Secteurs. */
export function StudioHeader() {
  const { pathname } = useLocation();
  const { locale } = useLocale();
  const ui = getUi(locale);
  const mainNav = getMainNav(locale);
  const serviceLinks = getServiceLinks(locale);
  const sectorLinks = getSectorLinks(locale);
  const iaLinks = getIaLinks(locale);
  const menuPages = getMenuPages(locale);

  const megaCopy: Record<Mega, { title: string; main: NavLink[]; sideTitle: string; side: NavLink[] }> = {
    services: {
      title: ui.mega.servicesTitle,
      main: serviceLinks,
      sideTitle: ui.mega.iaSideTitle,
      side: iaLinks,
    },
    secteurs: {
      title: ui.mega.sectorsTitle,
      main: sectorLinks,
      sideTitle: ui.mega.sectorsSideTitle,
      side: [
        { label: ui.mega.installIa, href: "/services/ia-locale" },
        { label: ui.mega.privateChatgpt, href: "/services/ia-locale/alternative-privee-chatgpt" },
        { label: ui.mega.nvidiaServer, href: "/services/ia-locale/serveur-ia-nvidia-entreprise" },
        { label: ui.mega.onPremise, href: "/services/ia-locale/ia-on-premise-france" },
      ],
    },
  };

  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<Mega | null>(null);
  const lastMega = useRef<Mega>("services");
  const closeTimer = useRef<number | undefined>(undefined);
  const lenis = useContext(LenisContext);
  const firstRun = useRef(true);

  if (mega) lastMega.current = mega;

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (open) lenis.current?.stop();
    else lenis.current?.start();
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  useEffect(() => {
    setOpen(false);
    setMega(null);
  }, [pathname]);

  useEffect(
    () => () => {
      document.body.style.overflow = "";
      window.clearTimeout(closeTimer.current);
    },
    [],
  );

  const close = () => setOpen(false);
  const openMega = (m: Mega) => {
    window.clearTimeout(closeTimer.current);
    setMega(m);
  };
  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(null), 180);
  };
  const onEscape = (e: KeyboardEvent) => {
    if (e.key === "Escape") setMega(null);
  };

  const here = currentHref(
    pathname,
    mainNav.map((i) => i.href),
  );
  const action = cta(pathname, { start: ui.cta.startProject, diagnostic: ui.cta.freeDiagnostic });
  const panel = megaCopy[mega ?? lastMega.current];
  const megaCta =
    locale === "en"
      ? "Can your documents stay on your premises? A free diagnostic to find out."
      : "Vos documents peuvent-ils rester chez vous&nbsp;? Un diagnostic gratuit pour le savoir.";

  return (
    <>
      <header className="st-header" onMouseLeave={scheduleClose} onKeyDown={onEscape}>
        <StLink href="/" className="st-logo" aria-label="BoostAI Consulting" onNavigate={close}>
          <BMark />
          <span>
            Boost<em>AI</em>
          </span>
        </StLink>

        <nav className="st-nav" aria-label={locale === "en" ? "Main navigation" : "Navigation principale"}>
          {mainNav.map((item) =>
            item.mega ? (
              <button
                key={item.href}
                type="button"
                aria-expanded={mega === item.mega}
                aria-controls="of-mega"
                aria-current={here === item.href ? "page" : undefined}
                onMouseEnter={() => openMega(item.mega)}
                onClick={() => (mega === item.mega ? setMega(null) : openMega(item.mega))}
              >
                {item.label}
              </button>
            ) : (
              <StLink
                key={item.href}
                href={item.href}
                aria-current={here === item.href ? "page" : undefined}
                onNavigate={() => setMega(null)}
              >
                {item.label}
              </StLink>
            ),
          )}
        </nav>

        <div className="st-header-end">
          <LanguageSwitch />
          <StLink href={action.href} className="st-pill">
            {action.label}
          </StLink>
        </div>

        <button
          type="button"
          className="st-burger"
          aria-expanded={open}
          aria-controls="st-menu"
          aria-label={open ? ui.cta.closeMenu : ui.cta.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </header>

      <div
        className="of-mega"
        id="of-mega"
        data-open={!!mega}
        aria-hidden={!mega}
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
        onKeyDown={onEscape}
      >
        <div className="of-mega-grid">
          <div className="of-mega-main">
            <h3>{panel.title}</h3>
            <ul>
              {panel.main.map((l) => (
                <li key={l.href}>
                  <StLink href={l.href} onNavigate={() => setMega(null)}>
                    <b>{l.label}</b>
                    {l.text ? <span>{l.text}</span> : null}
                  </StLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="of-mega-side">
            <h3>{panel.sideTitle}</h3>
            <ul>
              {panel.side.map((l) => (
                <li key={l.href}>
                  <StLink href={l.href} onNavigate={() => setMega(null)}>
                    {l.label}
                  </StLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="of-mega-cta">
          <p dangerouslySetInnerHTML={{ __html: megaCta }} />
          <StLink href="/services/ia-locale#diagnostic" className="of-btn" onNavigate={() => setMega(null)}>
            {ui.cta.freeDiagnostic}
          </StLink>
        </div>
      </div>

      <div className="st-menu" id="st-menu" data-open={open} aria-hidden={!open} data-lenis-prevent>
        <nav className="st-menu-main" aria-label="Menu">
          {mainNav.map((item) => (
            <StLink
              key={item.href}
              href={item.href}
              onNavigate={close}
              aria-current={here === item.href ? "page" : undefined}
            >
              {item.label}
            </StLink>
          ))}
        </nav>
        <div>
          <div className="st-menu-lang">
            <LanguageSwitch />
          </div>
          <StLink href={action.href} className="st-pill st-pill--light" onNavigate={close}>
            {action.label}
          </StLink>
          <div className="of-menu-groups">
            <section>
              <h3>{ui.nav.services}</h3>
              <div>
                {serviceLinks.map((link) => (
                  <StLink key={link.href} href={link.href} onNavigate={close}>
                    {link.label}
                  </StLink>
                ))}
              </div>
            </section>
            <section>
              <h3>{ui.nav.sectors}</h3>
              <div>
                {sectorLinks.map((link) => (
                  <StLink key={link.href} href={link.href} onNavigate={close}>
                    {link.label}
                  </StLink>
                ))}
              </div>
            </section>
            <section>
              <h3>{locale === "en" ? "Other pages" : "Autres pages"}</h3>
              <div>
                {menuPages.map((link) => (
                  <StLink key={link.href} href={link.href} onNavigate={close}>
                    {link.label}
                  </StLink>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
