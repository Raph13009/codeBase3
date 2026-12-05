"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Icon, StLink } from "@/components/studio/motion";
import { prefillLead } from "@/components/offer/LeadForm";
import { ReadinessQuiz } from "@/components/offer/ReadinessQuiz";
import { IA_OFFERS, IA_OFFER_NOTE, IA_SECTOR_CASES } from "@/content/ia-locale";
import type { Block, Faq } from "@/content/types";

export type Tone = "ink" | "paper";

type SectionProps = { id?: string; tone: Tone; children: ReactNode; className?: string };

/** One full-width band: ink or paper, content centred in the page grid. */
export function Band({ id, tone, children, className = "" }: SectionProps) {
  return (
    <section className={`of-sec of-sec--${tone} ${className}`.trim()} id={id}>
      <div className="of-wrap">{children}</div>
    </section>
  );
}

/** Numbered kicker, title and intro. */
export function SectionHead({ kicker, title, intro }: { kicker?: string; title: ReactNode; intro?: string }) {
  return (
    <div className="of-head" data-reveal>
      {kicker ? (
        <p className="of-kicker of-kicker--num">
          <span>{kicker}</span>
        </p>
      ) : null}
      <h2 className="of-h2">{title}</h2>
      {intro ? <p className="of-intro">{intro}</p> : null}
    </div>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="of-faq" data-reveal>
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

function Tabs() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + IA_SECTOR_CASES.length) % IA_SECTOR_CASES.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div className="of-tabs" data-reveal>
      <div className="of-tablist" role="tablist" aria-label="Métiers" onKeyDown={onKey}>
        {IA_SECTOR_CASES.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`of-tab-${s.id}`}
            aria-selected={active === i}
            aria-controls={`of-panel-${s.id}`}
            tabIndex={active === i ? 0 : -1}
            className="of-tab"
            onClick={() => setActive(i)}
          >
            {s.label}
          </button>
        ))}
      </div>
      {IA_SECTOR_CASES.map((s, i) => (
        <div
          key={s.id}
          role="tabpanel"
          id={`of-panel-${s.id}`}
          aria-labelledby={`of-tab-${s.id}`}
          className="of-panel"
          hidden={active !== i}
        >
          <div>
            <h3>{s.label}</h3>
            <p className="of-lead">{s.lead}</p>
            <StLink href={s.href} className="of-btn of-btn--ghost">
              Voir la page {s.label.toLowerCase()} <Icon name="arrow" />
            </StLink>
          </div>
          <ul className="of-list">
            {s.cases.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Offers() {
  return (
    <>
      <ul className="of-offers">
        {IA_OFFERS.map((o, i) => (
          <li className="of-offer" key={o.id} data-reveal style={{ ["--d" as string]: `${i * 0.08}s` }}>
            <div className="of-offer-top">
              <p className="of-offer-aud">{o.audience}</p>
              <h3>{o.name}</h3>
              <p className="of-offer-size">{o.size}</p>
            </div>
            <p>{o.summary}</p>
            <dl>
              {o.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <ul>
              {o.includes.map((inc) => (
                <li key={inc}>{inc}</li>
              ))}
            </ul>
            <div className="of-offer-price">
              <b>Sur devis, après diagnostic</b>
              <StLink
                href="#diagnostic"
                className="of-btn"
                onNavigate={() => prefillLead({ intent: "devis", offer: `${o.name} (${o.size})` })}
              >
                Demander un devis <Icon name="arrow" />
              </StLink>
            </div>
          </li>
        ))}
      </ul>
      <p className="of-note">{IA_OFFER_NOTE}</p>
    </>
  );
}

/** Renders one content block inside its band. */
export function BlockView({ block, tone, index }: { block: Block; tone: Tone; index: number }) {
  const id = block.id;
  switch (block.kind) {
    case "lede":
      return (
        <Band id={id} tone={tone}>
          <div className="of-brief" data-reveal>
            <h2 className="of-kicker">
              <span>{block.title}</span>
            </h2>
            <div className="of-brief-text">
              {block.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </Band>
      );

    case "cards":
      return (
        <Band id={id} tone={tone}>
          <SectionHead kicker="En détail" title={block.title} intro={block.intro} />
          <ul className="of-cards" data-reveal>
            {block.items.map((c) => (
              <li className="of-cell" key={c.title}>
                {c.href ? (
                  <StLink href={c.href} className="of-card of-card--has-go">
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                    {c.tag ? <span className="of-tag">{c.tag}</span> : null}
                    <Icon name="arrow-up-right" className="of-go" />
                  </StLink>
                ) : (
                  <div className="of-card">
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                    {c.tag ? <span className="of-tag">{c.tag}</span> : null}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Band>
      );

    case "steps":
      return (
        <Band id={id} tone={tone}>
          <SectionHead kicker="Méthode" title={block.title} intro={block.intro} />
          <ol className="of-steps">
            {block.items.map((s, i) => (
              <li className="of-step" key={s.title} data-reveal>
                <span className="of-step-n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{s.title}</h3>
                <div>
                  <p>{s.text}</p>
                  {s.deliverable ? (
                    <span className="of-deliv">
                      <b>Livrable</b>
                      {s.deliverable}
                    </span>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </Band>
      );

    case "table":
      return (
        <Band id={id} tone={tone}>
          <SectionHead kicker="Comparatif" title={block.title} intro={block.intro} />
          <div className="of-table-wrap" role="region" aria-label={block.title} tabIndex={0} data-reveal>
            <table className="of-table">
              <thead>
                <tr>
                  {block.head.map((h) => (
                    <th scope="col" key={h}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r) => (
                  <tr key={r[0]}>
                    {r.map((c, i) => (i === 0 ? <th scope="row" key={i}>{c}</th> : <td key={i}>{c}</td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note ? <p className="of-note">{block.note}</p> : null}
        </Band>
      );

    case "list":
      return (
        <Band id={id} tone={tone}>
          <SectionHead kicker="Limites" title={block.title} intro={block.intro} />
          <ul className={`of-list of-list--${block.tone === "do" ? "do" : "dont"}`} data-reveal>
            {block.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </Band>
      );

    case "callout":
      return (
        <Band id={id} tone={tone}>
          <div className="of-callout" data-reveal>
            <h2>{block.title}</h2>
            {block.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Band>
      );

    case "offers":
      return (
        <Band id={id} tone="paper">
          <SectionHead kicker="Offres" title={block.title} intro={block.intro} />
          <Offers />
        </Band>
      );

    case "usecases":
      return (
        <Band id={id} tone={tone}>
          <SectionHead kicker="Cas d'usage" title={block.title} intro={block.intro} />
          <Tabs />
        </Band>
      );

    case "quiz":
      return (
        <Band id={id} tone="paper">
          <SectionHead kicker="Autodiagnostic" title={block.title} intro={block.intro} />
          <div data-reveal>
            <ReadinessQuiz />
          </div>
        </Band>
      );

    case "faq":
      return (
        <Band id={id} tone={tone}>
          <SectionHead kicker="FAQ" title={block.title} />
          <FaqList items={block.items} />
        </Band>
      );

    case "related":
      return (
        <Band id={id} tone={tone}>
          <SectionHead kicker="Ressources" title={block.title} />
          <ul className="of-related" data-reveal>
            {block.links.map((l) => (
              <li key={l.href}>
                <StLink href={l.href}>
                  <b>{l.label}</b>
                  {l.text ? <span>{l.text}</span> : null}
                  <Icon name="arrow" />
                </StLink>
              </li>
            ))}
          </ul>
        </Band>
      );
  }
}
