"use client";

import { when } from "@/taxhacker/lib/format";
import { useTaxHacker } from "@/taxhacker/state/store";
import { PageTitle, Switch } from "@/taxhacker/components/ui-bits";

export function AutomationsView() {
  const { data, toggleAutomation } = useTaxHacker();
  const weekly = data.automations.find((a) => a.id === "auto-weekly");

  return (
    <>
      <PageTitle title="Automations">
        Weekly close scan is Monday 08:00 Europe/Paris. Toggles are session-only. Nothing is sent until a mail provider
        is configured.
      </PageTitle>
      {weekly && (
        <section className="th-card" style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <div>
            <h2 style={{ margin: "0 0 6px", fontSize: 18, fontWeight: 550 }}>{weekly.name}</h2>
            <p style={{ margin: 0, color: "var(--th-fog)" }}>{weekly.description}</p>
            <p className="th-mono" style={{ margin: "10px 0 0" }}>
              {weekly.enabled ? `Next ${when(weekly.nextRun)} · ${weekly.timezone}` : "Paused"}
            </p>
          </div>
          <Switch on={weekly.enabled} onClick={() => toggleAutomation(weekly.id)} label="Monday scan" />
        </section>
      )}
      <div className="th-grid" style={{ gridTemplateColumns: "1fr" }}>
        {data.automations
          .filter((a) => a.id !== "auto-weekly")
          .map((a) => (
            <article key={a.id} className="th-card" style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
              <div>
                <strong>{a.name}</strong>
                <p style={{ margin: "6px 0", color: "var(--th-fog)" }}>{a.description}</p>
                <p className="th-mono" style={{ margin: 0, fontSize: 12, color: "var(--th-fog)" }}>
                  {a.enabled ? `${a.cadence} · ${a.lastResult}` : "Paused"}
                </p>
              </div>
              <Switch on={a.enabled} onClick={() => toggleAutomation(a.id)} label={a.name} />
            </article>
          ))}
      </div>
    </>
  );
}
