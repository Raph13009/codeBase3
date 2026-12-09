"use client";

import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import { Band, FaqList, SectionHead } from "@/components/offer/Blocks";
import { LeadForm } from "@/components/offer/LeadForm";
import { PageSeo } from "@/components/offer/PageSeo";
import { PerimeterDiagram } from "@/components/offer/PerimeterDiagram";
import { useReveal } from "@/components/offer/useReveal";
import { Icon, StLink } from "@/components/studio/motion";
import { usePageReady } from "@/components/studio/PageTransition";
import { STEPS } from "@/components/studio/data";
import { findCase } from "@/components/studio/work";
import { HOME_CLIENTS, HOME_FAQ, HOME_META, HOME_PILLARS, HOME_WORK } from "@/content/home";
import * as homeEn from "@/content/en/home";
import { IA_STEPS } from "@/content/ia-locale";
import { homeSchemas } from "@/content/schema";
import { DIAGNOSTIC_HREF } from "@/content/site";
import { useLocale } from "@/i18n/locale-context";
import { getSectorLinks } from "@/i18n/nav";
import { getHomeChrome, IA_STEPS_EN, STEPS_EN } from "@/i18n/studio-copy";

/** Homepage: positioning, four expertises, local AI flagship, real work, method, FAQ, contact. */
const StudioHome = () => {
  const ref = useReveal<HTMLElement>(usePageReady());
  const { locale } = useLocale();
  const chrome = getHomeChrome(locale);
  const meta = locale === "en" ? homeEn.HOME_META : HOME_META;
  const pillars = locale === "en" ? homeEn.HOME_PILLARS : HOME_PILLARS;
  const faq = locale === "en" ? homeEn.HOME_FAQ : HOME_FAQ;
  const sectorLinks = getSectorLinks(locale);
  const steps = locale === "en" ? STEPS_EN : STEPS;
  const iaSteps = locale === "en" ? IA_STEPS_EN : IA_STEPS;
  const work = HOME_WORK.map((w) => findCase(w.type, w.id)).filter((c) => !!c);

  return (
    <>
      <PageSeo title={meta.title} description={meta.description} path="/" schemas={homeSchemas()} />
      <GoogleAnalytics />
      <main id="contenu" tabIndex={-1} className="of-page" ref={ref}>
        <header className="of-hero">
          <div className="of-wrap">
            <div className="of-hero-grid">
              <div>
                <p className="of-eyebrow">{chrome.eyebrow}</p>
                <h1 className="of-h1">
                  {chrome.h1Before}
                  <span className="serif">{chrome.h1Serif}</span>
                </h1>
                <p className="of-hero-lede">{chrome.lede}</p>
                <div className="of-actions">
                  <StLink href={DIAGNOSTIC_HREF} className="of-btn">
                    {chrome.ctaDiagnostic} <Icon name="arrow" />
                  </StLink>
                  <StLink href="#contact" className="of-btn of-btn--ghost">
                    {chrome.ctaProject}
                  </StLink>
                </div>
                <p className="of-reassure">{chrome.reassure}</p>
              </div>
              <div className="of-frame">
                <PerimeterDiagram />
              </div>
            </div>
            <div className="of-trust">
              <span>{chrome.trust}</span>
              <ul>
                {HOME_CLIENTS.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </header>

        <Band id="services" tone="paper">
          <SectionHead
            kicker={chrome.pillarsKicker}
            title={
              <>
                {chrome.pillarsTitle}
                <span className="serif">{chrome.pillarsTitleSerif}</span>
              </>
            }
            intro={chrome.pillarsIntro}
          />
          <ol className="of-pillars">
            {pillars.map((p, i) => (
              <li className="of-pillar" key={p.n} data-reveal style={{ ["--d" as string]: `${i * 0.06}s` }}>
                <StLink href={p.href}>
                  <span className="of-pillar-n">{p.n}</span>
                  <h3>
                    {p.title}
                    {"badge" in p && p.badge ? <span className="of-badge">{p.badge}</span> : null}
                  </h3>
                  <div>
                    <p>{p.text}</p>
                    <div className="of-pillar-tags">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <Icon name="arrow" />
                </StLink>
              </li>
            ))}
          </ol>
        </Band>

        <Band id="ia-locale" tone="ink">
          <div className="of-flagship">
            <div data-reveal>
              <p className="of-kicker of-kicker--num">
                <span>{chrome.iaKicker}</span>
              </p>
              <h2>
                {chrome.iaTitle}
                <span className="serif">{chrome.iaTitleSerif}</span>
              </h2>
              <p className="of-flagship-text">{chrome.iaText}</p>
              <div className="of-actions">
                <StLink href="/services/ia-locale" className="of-btn">
                  {chrome.iaCta} <Icon name="arrow" />
                </StLink>
                <StLink href={DIAGNOSTIC_HREF} className="of-btn of-btn--ghost">
                  {chrome.ctaDiagnostic.includes("diagnostic") || chrome.ctaDiagnostic.includes("Diagnostic")
                    ? locale === "en"
                      ? "Free diagnostic"
                      : "Diagnostic gratuit"
                    : chrome.ctaDiagnostic}
                </StLink>
              </div>
            </div>
            <ol className="of-mini-steps" data-reveal style={{ ["--d" as string]: "0.1s" }}>
              {iaSteps.map((s) => (
                <li key={s.n}>
                  <b>{s.title}</b>
                  <span>{s.deliverable}</span>
                </li>
              ))}
            </ol>
          </div>
          <ul className="of-cards" data-reveal style={{ marginTop: "clamp(48px, 6vw, 88px)" }}>
            {sectorLinks.map((s) => (
              <li className="of-cell" key={s.href}>
                <StLink href={s.href} className="of-card of-card--has-go">
                  <h3>{s.label}</h3>
                  <p>{s.text}</p>
                  <span className="of-tag">{chrome.iaTag}</span>
                  <Icon name="arrow-up-right" className="of-go" />
                </StLink>
              </li>
            ))}
          </ul>
        </Band>

        <Band id="realisations" tone="paper">
          <SectionHead
            kicker={chrome.workKicker}
            title={
              <>
                {chrome.workTitle}
                <span className="serif">{chrome.workTitleSerif}</span>
              </>
            }
            intro={chrome.workIntro}
          />
          <ul className="of-work">
            {work.map((c, i) => (
              <li key={c.href} data-reveal style={{ ["--d" as string]: `${(i % 3) * 0.08}s` }}>
                <StLink href={c.href}>
                  <div className="of-work-img" style={{ ["--work-bg" as string]: c.bg }}>
                    <img
                      src={c.card}
                      alt={`${locale === "en" ? "Preview of" : "Aperçu du projet"} ${c.name}`}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: c.cardPos }}
                    />
                  </div>
                  <div>
                    <h3>{c.name}</h3>
                    <p>
                      {c.category} · {c.stackShort}
                    </p>
                  </div>
                </StLink>
              </li>
            ))}
          </ul>
          <div className="of-actions" style={{ marginTop: 48 }}>
            <StLink href="/realisations" className="of-btn">
              {chrome.workAll} <Icon name="arrow" />
            </StLink>
          </div>
        </Band>

        <Band id="methode" tone="ink">
          <SectionHead
            kicker={chrome.methodKicker}
            title={
              <>
                {chrome.methodTitle}
                <span className="serif">{chrome.methodTitleSerif}</span>
              </>
            }
            intro={chrome.methodIntro}
          />
          <ol className="of-cards" data-reveal>
            {steps.map((s, i) => (
              <li className="of-cell" key={s.word}>
                <div className="of-card">
                  <span className="of-tag" style={{ margin: 0, padding: 0 }}>
                    0{i + 1} · {s.label}
                  </span>
                  <h3>{s.word}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Band>

        <Band id="avis" tone="paper">
          <figure className="of-quote" data-reveal>
            <blockquote>«&nbsp;{chrome.quote}&nbsp;»</blockquote>
            <figcaption>
              <img src="/lp/LP-BC/img/camille-160.jpg" alt="" width={52} height={52} loading="lazy" decoding="async" />
              <span>
                <b>Camille</b>
                {chrome.quoteRole}
              </span>
            </figcaption>
          </figure>
        </Band>

        <Band id="faq" tone="ink">
          <SectionHead kicker="FAQ" title={chrome.faqTitle} />
          <FaqList items={faq} />
        </Band>

        <LeadForm id="contact" intent="projet" title={chrome.contactTitle} text={chrome.contactText} source="/" />
      </main>
    </>
  );
};

export default StudioHome;
