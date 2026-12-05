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
import { IA_STEPS } from "@/content/ia-locale";
import { SECTOR_LINKS } from "@/content/nav";
import { homeSchemas } from "@/content/schema";
import { DIAGNOSTIC_HREF } from "@/content/site";

const work = HOME_WORK.map((w) => findCase(w.type, w.id)).filter((c) => !!c);

/** Homepage: positioning, four expertises, local AI flagship, real work, method, FAQ, contact. */
const StudioHome = () => {
  const ref = useReveal<HTMLElement>(usePageReady());

  return (
    <>
      <PageSeo title={HOME_META.title} description={HOME_META.description} path="/" schemas={homeSchemas()} />
      <GoogleAnalytics />
      <main id="contenu" tabIndex={-1} className="of-page" ref={ref}>
        {/* 1. Positioning */}
        <header className="of-hero">
          <div className="of-wrap">
            <div className="of-hero-grid">
              <div>
                <p className="of-eyebrow">Agence de développement logiciel et d'IA · Paris</p>
                <h1 className="of-h1">
                  Du logiciel sur mesure à l'IA <span className="serif">qui reste chez vous.</span>
                </h1>
                <p className="of-hero-lede">
                  BoostAI Consulting conçoit vos logiciels, vos sites et vos agents IA, et installe des IA locales, privées et
                  souveraines dans votre entreprise.
                </p>
                <div className="of-actions">
                  <StLink href={DIAGNOSTIC_HREF} className="of-btn">
                    Réserver un diagnostic IA gratuit <Icon name="arrow" />
                  </StLink>
                  <StLink href="#contact" className="of-btn of-btn--ghost">
                    Démarrer un projet
                  </StLink>
                </div>
                <p className="of-reassure">Réponse sous 24 h. Sans engagement.</p>
              </div>
              <div className="of-frame">
                <PerimeterDiagram />
              </div>
            </div>
            <div className="of-trust">
              <span>Ils nous ont fait confiance</span>
              <ul>
                {HOME_CLIENTS.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </header>

        {/* 2. Four expertises */}
        <Band id="services" tone="paper">
          <SectionHead
            kicker="Expertises"
            title={
              <>
                Quatre expertises, <span className="serif">une seule équipe.</span>
              </>
            }
            intro="Stratégie, design, code et IA au même endroit : rien ne se perd entre l'idée et la production."
          />
          <ol className="of-pillars">
            {HOME_PILLARS.map((p, i) => (
              <li className="of-pillar" key={p.n} data-reveal style={{ ["--d" as string]: `${i * 0.06}s` }}>
                <StLink href={p.href}>
                  <span className="of-pillar-n">{p.n}</span>
                  <h3>
                    {p.title}
                    {"badge" in p ? <span className="of-badge">{p.badge}</span> : null}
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

        {/* 3. Flagship: local AI */}
        <Band id="ia-locale" tone="ink">
          <div className="of-flagship">
            <div data-reveal>
              <p className="of-kicker of-kicker--num">
                <span>IA locale</span>
              </p>
              <h2>
                Une IA sur vos documents, <span className="serif">sans qu'ils sortent.</span>
              </h2>
              <p className="of-flagship-text">
                Pour les cabinets d'avocats, les notaires, les experts-comptables et les industriels : un assistant installé sur un
                serveur que vous maîtrisez. Nous auditons, dimensionnons le serveur GPU, installons, connectons vos documents,
                formons vos équipes et assurons la maintenance.
              </p>
              <div className="of-actions">
                <StLink href="/services/ia-locale" className="of-btn">
                  Découvrir l'offre IA locale <Icon name="arrow" />
                </StLink>
                <StLink href={DIAGNOSTIC_HREF} className="of-btn of-btn--ghost">
                  Diagnostic gratuit
                </StLink>
              </div>
            </div>
            <ol className="of-mini-steps" data-reveal style={{ ["--d" as string]: "0.1s" }}>
              {IA_STEPS.map((s) => (
                <li key={s.n}>
                  <b>{s.title}</b>
                  <span>{s.deliverable}</span>
                </li>
              ))}
            </ol>
          </div>
          <ul className="of-cards" data-reveal style={{ marginTop: "clamp(48px, 6vw, 88px)" }}>
            {SECTOR_LINKS.map((s) => (
              <li className="of-cell" key={s.href}>
                <StLink href={s.href} className="of-card of-card--has-go">
                  <h3>{s.label}</h3>
                  <p>{s.text}</p>
                  <span className="of-tag">IA privée</span>
                  <Icon name="arrow-up-right" className="of-go" />
                </StLink>
              </li>
            ))}
          </ul>
        </Band>

        {/* 4. Real work */}
        <Band id="realisations" tone="paper">
          <SectionHead
            kicker="Réalisations"
            title={
              <>
                Livré, <span className="serif">pas promis.</span>
              </>
            }
            intro="Des produits en production, conçus et développés de bout en bout par l'équipe."
          />
          <ul className="of-work">
            {work.map((c, i) => (
              <li key={c.href} data-reveal style={{ ["--d" as string]: `${(i % 3) * 0.08}s` }}>
                <StLink href={c.href}>
                  <div className="of-work-img" style={{ ["--work-bg" as string]: c.bg }}>
                    <img src={c.card} alt={`Aperçu du projet ${c.name}`} loading="lazy" decoding="async" style={{ objectPosition: c.cardPos }} />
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
              Toutes les réalisations <Icon name="arrow" />
            </StLink>
          </div>
        </Band>

        {/* 5. Method */}
        <Band id="methode" tone="ink">
          <SectionHead
            kicker="Méthode"
            title={
              <>
                Du brief à la prod, <span className="serif">sans zone grise.</span>
              </>
            }
            intro="À chaque étape, vous savez ce qui est fait, ce qui arrive ensuite et pourquoi."
          />
          <ol className="of-cards" data-reveal>
            {STEPS.map((s, i) => (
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

        {/* 6. Real client voice */}
        <Band id="avis" tone="paper">
          <figure className="of-quote" data-reveal>
            <blockquote>
              «&nbsp;BoostAI a su comprendre notre besoin très rapidement et livrer une solution propre, efficace et parfaitement
              fonctionnelle. Une collaboration fluide du début à la fin.&nbsp;»
            </blockquote>
            <figcaption>
              <img src="/lp/LP-BC/img/camille-160.jpg" alt="" width={52} height={52} loading="lazy" decoding="async" />
              <span>
                <b>Camille</b>
                Fondateur de MyTable
              </span>
            </figcaption>
          </figure>
        </Band>

        {/* 7. FAQ */}
        <Band id="faq" tone="ink">
          <SectionHead kicker="FAQ" title="Questions fréquentes" />
          <FaqList items={HOME_FAQ} />
        </Band>

        {/* 8. Contact */}
        <LeadForm
          id="contact"
          intent="projet"
          title="Parlons de votre projet."
          text="Un logiciel, un site, un agent ou une IA locale : décrivez votre besoin. Nous revenons avec des premières pistes concrètes."
          source="/"
        />
      </main>
    </>
  );
};

export default StudioHome;
