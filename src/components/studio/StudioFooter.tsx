import { useRef } from "react";
import { gsap, MOTION_OK, StLink, useGSAP } from "@/components/studio/motion";
import { BMark } from "@/components/studio/BMark";
import { CONTACT_EMAIL, LINKEDIN_URL } from "@/components/studio/data";
import { IA_LINKS, SECTOR_LINKS, SERVICE_LINKS, type NavLink } from "@/content/nav";

const STUDIO: NavLink[] = [
  { label: "Réalisations", href: "/realisations" },
  { label: "Blog", href: "/blog" },
  { label: "Studio", href: "/about" },
  { label: "Commerce IA", href: "/fr/agentic-commerce" },
  { label: "Convertir un PDF", href: "/Convert" },
  { label: "Contact", href: "/contact" },
];

const COLUMNS: { title: string; links: NavLink[] }[] = [
  { title: "Services", links: SERVICE_LINKS },
  { title: "IA locale", links: IA_LINKS },
  { title: "Secteurs", links: SECTOR_LINKS },
  { title: "Studio", links: STUDIO },
];

/** Columns, legal line and the giant wordmark rising from the bottom edge. */
export function StudioFooter() {
  const rootRef = useRef<HTMLElement>(null);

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
          <p>Agence de développement logiciel et d'intelligence artificielle à Paris : logiciels, sites, agents IA et IA locale.</p>
          <p className="st-foot-contact">
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <StLink href={LINKEDIN_URL}>LinkedIn</StLink>
          </p>
        </div>
        {COLUMNS.map((col) => (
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
        <nav aria-label="Informations légales">
          <StLink href="/ocr-terms">Confidentialité</StLink>
          <span>Mentions légales</span>
        </nav>
        <span>Tous droits réservés</span>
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
