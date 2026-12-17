"use client";

import { when } from "@/taxhacker/lib/format";
import { useTaxHacker } from "@/taxhacker/state/store";
import { PageTitle } from "@/taxhacker/components/ui-bits";

export function AuditView() {
  const { data } = useTaxHacker();
  return (
    <>
      <PageTitle title="Audit trail">
        Every index, agent run, query, and upload is appended here. The log lives in session memory for the POC, not in
        a database.
      </PageTitle>
      <section className="th-card th-timeline">
        {data.audit.map((e) => (
          <article key={e.id} className="th-event">
            <time dateTime={e.at}>{when(e.at)}</time>
            <div>
              <div style={{ display: "flex", gap: 8, alignItems: "baseline", flexWrap: "wrap" }}>
                <strong>{e.action}</strong>
                <span className="th-chip th-chip-fog">{e.actor}</span>
              </div>
              <p style={{ margin: "6px 0 0", color: "var(--th-fog)" }}>{e.detail}</p>
              {e.refs.length > 0 && (
                <p className="th-mono" style={{ margin: "8px 0 0", color: "var(--th-fog)", fontSize: 12 }}>
                  {e.refs.join(" · ")}
                </p>
              )}
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
