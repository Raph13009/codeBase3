"use client";

import { useContext, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useLocation } from "@/lib/router-compat";
import { LenisContext, StLink } from "@/components/studio/motion";
import { BMark } from "@/components/studio/BMark";
import { IA_LINKS, MAIN_NAV, MENU_PAGES, SECTOR_LINKS, SERVICE_LINKS, type NavLink } from "@/content/nav";

type Mega = "services" | "secteurs";

/** Main-nav entry the current path belongs to (case studies count as "Projets"). */
function currentHref(pathname: string) {
  if (/^\/(project|agent)\//.test(pathname)) return "/realisations";
  return MAIN_NAV.map((i) => i.href)
    .filter((h) => pathname === h || pathname.startsWith(`${h}/`))
    .sort((a, b) => b.length - a.length)[0];
}

/** Where the header button leads: the form of the page when there is one. */
function cta(pathname: string): { href: string; label: string } {
  if (pathname === "/") return { href: "#contact", label: "Démarrer un projet" };
  if (pathname === "/contact") return { href: "#formulaire", label: "Démarrer un projet" };
  if (pathname.startsWith("/services") || pathname.startsWith("/secteurs")) {
    const ia = pathname.startsWith("/services/ia-locale") || pathname.startsWith("/secteurs");
    return { href: "#diagnostic", label: ia ? "Diagnostic gratuit" : "Démarrer un projet" };
  }
  return { href: "/contact", label: "Démarrer un projet" };
}

const MEGA: Record<Mega, { title: string; main: NavLink[]; sideTitle: string; side: NavLink[] }> = {
  services: {
    title: "Nos expertises",
    main: SERVICE_LINKS,
    sideTitle: "IA locale, privée et souveraine",
    side: IA_LINKS,
  },
  secteurs: {
    title: "Par métier",
    main: SECTOR_LINKS,
    sideTitle: "Pour aller plus loin",
    side: [
      { label: "Installation d'IA locale", href: "/services/ia-locale" },
      { label: "Alternative privée à ChatGPT", href: "/services/ia-locale/alternative-privee-chatgpt" },
      { label: "Serveur IA NVIDIA", href: "/services/ia-locale/serveur-ia-nvidia-entreprise" },
      { label: "IA on-premise en France", href: "/services/ia-locale/ia-on-premise-france" },
    ],
  },
};

/** Fixed header in difference blend, with a paper mega menu for Services and Secteurs. */
export function StudioHeader() {
  const { pathname } = useLocation();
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

  // The header outlives pages: close the menus whenever the page changes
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

  const here = currentHref(pathname);
  const action = cta(pathname);
  const panel = MEGA[mega ?? lastMega.current];

  return (
    <>
      <header className="st-header" onMouseLeave={scheduleClose} onKeyDown={onEscape}>
        <StLink href="/" className="st-logo" aria-label="BoostAI Consulting, accueil" onNavigate={close}>
          <BMark />
          <span>
            Boost<em>AI</em>
          </span>
        </StLink>

        <nav className="st-nav" aria-label="Navigation principale">
          {MAIN_NAV.map((item) =>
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

        <StLink href={action.href} className="st-pill">
          {action.label}
        </StLink>

        <button
          type="button"
          className="st-burger"
          aria-expanded={open}
          aria-controls="st-menu"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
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
          <p>Vos documents peuvent-ils rester chez vous&nbsp;? Un diagnostic gratuit pour le savoir.</p>
          <StLink href="/services/ia-locale#diagnostic" className="of-btn" onNavigate={() => setMega(null)}>
            Diagnostic gratuit
          </StLink>
        </div>
      </div>

      <div className="st-menu" id="st-menu" data-open={open} aria-hidden={!open} data-lenis-prevent>
        <nav className="st-menu-main" aria-label="Menu">
          {MAIN_NAV.map((item) => (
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
          <StLink href={action.href} className="st-pill st-pill--light" onNavigate={close}>
            {action.label}
          </StLink>
          <div className="of-menu-groups">
            <section>
              <h3>Services</h3>
              <div>
                {SERVICE_LINKS.map((link) => (
                  <StLink key={link.href} href={link.href} onNavigate={close}>
                    {link.label}
                  </StLink>
                ))}
              </div>
            </section>
            <section>
              <h3>Secteurs</h3>
              <div>
                {SECTOR_LINKS.map((link) => (
                  <StLink key={link.href} href={link.href} onNavigate={close}>
                    {link.label}
                  </StLink>
                ))}
              </div>
            </section>
            <section>
              <h3>Autres pages</h3>
              <div>
                {MENU_PAGES.map((link) => (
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
