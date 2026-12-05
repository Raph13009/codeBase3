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

const CTA_LABEL: Record<LeadIntent, string> = {
  diagnostic: "Réserver un diagnostic gratuit",
  devis: "Demander un devis",
  projet: "Parler de mon projet",
  agents: "Parler de mon projet",
};

/** Second hero button: where a reader who is not ready to write should go next. */
function secondary(page: PageDef): { label: string; href: string } {
  if (page.kind === "landing") return { label: "Voir la méthode", href: "#methode" };
  if (page.kind === "intent" || page.kind === "sector") return { label: "Notre accompagnement IA locale", href: IA_LOCALE_PATH };
  return { label: "Voir nos réalisations", href: "/realisations" };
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

function Hero({ page }: { page: PageDef }) {
  const second = secondary(page);
  const landing = page.kind === "landing";
  return (
    <header className={`of-hero ${landing ? "" : "of-hero--page"}`.trim()}>
      <div className="of-wrap">
        <nav aria-label="Fil d'Ariane" className="of-crumbs">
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
                {CTA_LABEL[page.cta.intent]} <Icon name="arrow" />
              </StLink>
              <StLink href={second.href} className="of-btn of-btn--ghost">
                {second.label}
              </StLink>
            </div>
            <p className="of-reassure">Réponse sous 24 h. Sans engagement.</p>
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

/** Generic template: every page of src/content/pages.ts renders through here. */
export default function ContentPage({ page }: { page: PageDef }) {
  const ref = useReveal<HTMLElement>(usePageReady());
  const bands = tones(page.blocks);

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
        <Hero page={page} />
        {page.blocks.map((block, i) => (
          <BlockView key={`${block.kind}-${i}`} block={block} tone={bands[i]} index={i} />
        ))}
        <LeadForm id="diagnostic" intent={page.cta.intent} title={page.cta.title} text={page.cta.text} source={page.path} />
        <div className="of-updated">
          <p className="of-wrap">
            Dernière mise à jour : {new Date(page.updated).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
      </main>
      {page.kind === "landing" ? <StickyCta label={CTA_LABEL[page.cta.intent]} /> : null}
    </>
  );
}
