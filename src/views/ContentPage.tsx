"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, StLink } from "@/components/studio/motion";
import { BlockView, type Tone } from "@/components/offer/Blocks";
import { LeadForm } from "@/components/offer/LeadForm";
import { PageSeo } from "@/components/offer/PageSeo";
import { PerimeterDiagram } from "@/components/offer/PerimeterDiagram";
import { useReveal } from "@/components/offer/useReveal";
import { usePageReady } from "@/components/studio/PageTransition";
import { IA_LOCALE_PATH } from "@/content/ia-locale";
import { pageSchemas } from "@/content/schema";
import type { Block, LeadIntent, PageDef } from "@/content/types";
import { useLocale } from "@/i18n/locale-context";
import type { Locale } from "@/i18n/config";

const CHROME: Record<
  Locale,
  {
    crumbs: string;
    reassure: string;
    updated: string;
    cta: Record<LeadIntent, string>;
    secondary: { landing: string; ia: string; work: string };
  }
> = {
  fr: {
    crumbs: "Fil d'Ariane",
    reassure: "Réponse sous 24 h. Sans engagement.",
    updated: "Dernière mise à jour",
    cta: {
      diagnostic: "Réserver un diagnostic gratuit",
      devis: "Demander un devis",
      projet: "Parler de mon projet",
      agents: "Parler de mon projet",
    },
    secondary: {
      landing: "Voir la méthode",
      ia: "Notre accompagnement IA locale",
      work: "Voir nos réalisations",
    },
  },
  en: {
    crumbs: "Breadcrumb",
    reassure: "Reply within 24 hours. No commitment.",
    updated: "Last updated",
    cta: {
      diagnostic: "Book a free diagnostic",
      devis: "Request a quote",
      projet: "Talk about my project",
      agents: "Talk about my project",
    },
    secondary: {
      landing: "See the method",
      ia: "Our on-prem AI offer",
      work: "See our work",
    },
  },
};

/** Second hero button: where a reader who is not ready to write should go next. */
function secondary(page: PageDef, locale: Locale): { label: string; href: string } {
  const copy = CHROME[locale].secondary;
  if (page.kind === "landing") return { label: copy.landing, href: "#methode" };
  if (page.kind === "intent" || page.kind === "sector") return { label: copy.ia, href: IA_LOCALE_PATH };
  return { label: copy.work, href: "/realisations" };
}

/** Bands alternate paper and ink; offers and the quiz force paper (white cards). */
function tones(blocks: Block[]): Tone[] {
  const out: Tone[] = [];
  let last: Tone = "ink"; // the hero
  for (const b of blocks) {
    const next: Tone = b.kind === "offers" || b.kind === "quiz" ? "paper" : last === "ink" ? "paper" : "ink";
    out.push(next);
    last = next;
  }
  return out;
}

function Hero({ page, locale }: { page: PageDef; locale: Locale }) {
  const chrome = CHROME[locale];
  const second = secondary(page, locale);
  const landing = page.kind === "landing";
  return (
    <header className={`of-hero ${landing ? "" : "of-hero--page"}`.trim()}>
      <div className="of-wrap">
        <nav aria-label={chrome.crumbs} className="of-crumbs">
          <ol>
            {page.breadcrumb.map((b, i) => (
              <li key={b.href}>
                {i === page.breadcrumb.length - 1 ? (
                  <span aria-current="page">{b.label}</span>
                ) : (
                  <StLink href={b.href}>{b.label}</StLink>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="of-hero-grid">
          <div>
            <p className="of-eyebrow">{page.eyebrow}</p>
            <h1 className="of-h1">{page.h1}</h1>
            <p className="of-hero-lede">{page.intro}</p>
            <div className="of-actions">
              <StLink href="#diagnostic" className="of-btn">
                {chrome.cta[page.cta.intent]} <Icon name="arrow" />
              </StLink>
              <StLink href={second.href} className="of-btn of-btn--ghost">
                {second.label}
              </StLink>
            </div>
            <p className="of-reassure">{chrome.reassure}</p>
          </div>
          {landing ? (
            <div className="of-frame">
              <PerimeterDiagram />
            </div>
          ) : (
            <div className="of-frame">
              <dl className="of-facts">
                {page.facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
        {landing ? (
          <dl className="of-facts of-facts--row">
            {page.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </header>
  );
}

/** Mobile bar that keeps the diagnostic one tap away, until the form itself is on screen. */
function StickyCta({ label }: { label: string }) {
  const [show, setShow] = useState(false);
  const formVisible = useRef(false);

  useEffect(() => {
    const form = document.getElementById("diagnostic");
    const onScroll = () => setShow(window.scrollY > 640 && !formVisible.current);
    const io = new IntersectionObserver(([entry]) => {
      formVisible.current = entry.isIntersecting;
      onScroll();
    });
    if (form) io.observe(form);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="of-sticky" data-show={show} aria-hidden={!show}>
      <StLink href="#diagnostic" className="of-btn">
        {label} <Icon name="arrow" />
      </StLink>
    </div>
  );
}

/** Both languages, so the language button can swap the page without a reload. */
export type ContentPages = { fr?: PageDef; en?: PageDef };

/** Generic template: every page of src/content/pages.ts renders through here. */
export default function ContentPage({ pages }: { pages: ContentPages }) {
  const { locale } = useLocale();
  const page = (locale === "en" ? pages.en : pages.fr) ?? pages.fr ?? pages.en;
  const ref = useReveal<HTMLElement>(usePageReady());
  if (!page) return null;
  const bands = tones(page.blocks);
  const chrome = CHROME[locale];

  return (
    <>
      <PageSeo
        title={page.title}
        description={page.description}
        path={page.path}
        schemas={pageSchemas(page)}
        keywords={page.keywords}
      />
      <main id="contenu" tabIndex={-1} className="of-page" ref={ref}>
        <Hero page={page} locale={locale} />
        {page.blocks.map((block, i) => (
          <BlockView key={`${block.kind}-${i}`} block={block} tone={bands[i]} index={i} />
        ))}
        <LeadForm id="diagnostic" intent={page.cta.intent} title={page.cta.title} text={page.cta.text} source={page.path} />
        <div className="of-updated">
          <p className="of-wrap">
            {chrome.updated}&nbsp;: {new Date(page.updated).toLocaleDateString(locale === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
      </main>
      {page.kind === "landing" ? <StickyCta label={chrome.cta[page.cta.intent]} /> : null}
    </>
  );
}
