"use client";

import { FormEvent, useState } from "react";
import { useTaxHacker } from "@/taxhacker/state/store";
import { PageTitle } from "@/taxhacker/components/ui-bits";

const SUGGESTIONS = [
  "Is CIR compatible with expired JEI?",
  "When does intra-EU SaaS use reverse charge?",
  "What belongs in a CIR supporting file?",
  "Dependent agent PE for UK contractors",
];

export function KnowledgeView() {
  const { data, knowledgeHits, lastQuery, querying, askKnowledge } = useTaxHacker();
  const [q, setQ] = useState(lastQuery || SUGGESTIONS[0]);
  const hits = lastQuery ? knowledgeHits : data.knowledge.slice(0, 3).map((c) => ({ chunk: c, score: 0 }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    await askKnowledge(q);
  }

  return (
    <>
      <PageTitle title="Knowledge explorer">
        Mocked RAG over a small French/EU tax corpus plus the Nordlys file. No vector database. Citations are required
        before an agent can spend a euro figure.
      </PageTitle>
      <form onSubmit={onSubmit} className="th-card" style={{ display: "flex", gap: 8 }}>
        <input
          className="th-input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ask a filing question"
          aria-label="Knowledge query"
        />
        <button className="th-btn th-btn-ledger" type="submit" disabled={querying}>
          {querying ? "Searching…" : "Search"}
        </button>
      </form>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            className="th-btn th-btn-ghost"
            type="button"
            onClick={() => {
              setQ(s);
              askKnowledge(s);
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="th-grid" style={{ gridTemplateColumns: "1fr" }}>
        {lastQuery && !querying && hits.length === 0 && (
          <article className="th-card">No matching chunks for “{lastQuery}”. Try CIR, VAT, JEI, or PE.</article>
        )}
        {hits.map((h) => (
          <article key={h.chunk.id} className="th-card">
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 550 }}>{h.chunk.title}</h2>
              <span className="th-chip th-chip-fog">
                {h.chunk.jurisdiction} · {h.chunk.year}
                {h.score ? ` · score ${h.score}` : ""}
              </span>
            </div>
            <p style={{ color: "var(--th-fog)" }}>{h.chunk.excerpt}</p>
            <p style={{ whiteSpace: "pre-wrap", marginBottom: 0 }}>{h.chunk.body}</p>
            <p style={{ margin: "12px 0 0", fontSize: 12, color: "var(--th-fog)" }}>
              {h.chunk.source} · {h.chunk.tags.join(", ")}
            </p>
          </article>
        ))}
      </div>
    </>
  );
}
