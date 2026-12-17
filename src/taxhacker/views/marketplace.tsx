"use client";

import { useState } from "react";
import { when } from "@/taxhacker/lib/format";
import { useTaxHacker } from "@/taxhacker/state/store";
import { PageTitle } from "@/taxhacker/components/ui-bits";

export function MarketplaceView() {
  const { data, addUpload } = useTaxHacker();
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function handleFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    try {
      const doc = await addUpload(files[0]);
      setMessage(`${doc.name} is in this session. ${doc.notes}`);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Upload failed");
    }
    setBusy(false);
  }

  return (
    <>
      <PageTitle title="Marketplace">
        File upload is live in the browser session. Accounting, bank, payroll, and Stripe connectors are labelled Demo
        and serve the seed file.
      </PageTitle>
      <label
        className="th-drop"
        data-over={over}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          handleFiles(e.dataTransfer.files);
        }}
      >
        <input
          type="file"
          accept=".csv,.txt,.pdf,.json,.md,.xml"
          hidden
          onChange={(e) => handleFiles(e.target.files)}
        />
        {busy ? "Reading file…" : "Drop a CSV, PDF, or text export — or click to choose"}
        {message && <div style={{ marginTop: 8, color: "var(--th-vellum)" }}>{message}</div>}
      </label>
      <div className="th-grid th-three">
        {data.connectors.map((c) => (
          <article key={c.id} className="th-card">
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <strong>{c.name}</strong>
              <span className={c.status === "connected" ? "th-chip th-chip-ledger" : "th-chip th-chip-amber"}>
                {c.status === "connected" ? "live upload" : "Demo"}
              </span>
            </div>
            <p style={{ color: "var(--th-fog)", marginBottom: 0 }}>{c.description}</p>
            <p className="th-mono" style={{ fontSize: 12, color: "var(--th-fog)" }}>
              {c.lastSync ? `Last sync ${when(c.lastSync)}` : "Not connected"}
            </p>
          </article>
        ))}
      </div>
      <section className="th-card">
        <h2 style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 550 }}>Indexed documents</h2>
        <div className="th-scroll">
        <table className="th-table">
          <thead>
            <tr>
              <th>File</th>
              <th>Source</th>
              <th>Status</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {data.documents.map((d) => (
              <tr key={d.id}>
                <td>
                  {d.name}
                  <div className="th-mono" style={{ color: "var(--th-fog)", fontSize: 12 }}>
                    {when(d.receivedAt)}
                  </div>
                </td>
                <td>{d.source}</td>
                <td>
                  <span className={d.status === "gap" ? "th-chip th-chip-amber" : "th-chip th-chip-ledger"}>
                    {d.status}
                  </span>
                </td>
                <td style={{ color: "var(--th-fog)" }}>{d.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </section>
    </>
  );
}
