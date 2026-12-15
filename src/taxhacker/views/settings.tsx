"use client";

import { useState } from "react";
import { useTaxHacker } from "@/taxhacker/state/store";
import { PageTitle, Switch } from "@/taxhacker/components/ui-bits";

export function SettingsView() {
  const { data, patchSettings, reset } = useTaxHacker();
  const [note, setNote] = useState("");
  const s = data.settings;

  return (
    <>
      <PageTitle title="Settings">
        Demo company and capability flags. LLM and Apify stay off unless the matching environment variable is present on
        the server.
      </PageTitle>
      <section className="th-card th-grid" style={{ gap: 16 }}>
        <label>
          Display name
          <input
            className="th-input"
            style={{ marginTop: 6 }}
            value={s.companyDisplay}
            onChange={(e) => patchSettings({ companyDisplay: e.target.value })}
          />
        </label>
        <label>
          Digest to
          <input
            className="th-input"
            style={{ marginTop: 6 }}
            value={s.digestTo}
            onChange={(e) => patchSettings({ digestTo: e.target.value })}
          />
        </label>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <strong>Email digest</strong>
            <p style={{ margin: "4px 0 0", color: "var(--th-fog)", fontSize: 13 }}>Mock toggle. No mail is sent.</p>
          </div>
          <Switch on={s.emailDigest} onClick={() => patchSettings({ emailDigest: !s.emailDigest })} label="Email digest" />
        </div>
      </section>
      <section className="th-card">
        <h2 style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 550 }}>Capabilities</h2>
        <div className="th-scroll">
        <table className="th-table">
          <tbody>
            <tr>
              <td>Demo mode</td>
              <td className="th-mono">{s.demoMode ? "on" : "off"}</td>
            </tr>
            <tr>
              <td>Persistence</td>
              <td className="th-mono">{data.capabilities.persistence} (sessionStorage)</td>
            </tr>
            <tr>
              <td>LLM</td>
              <td className="th-mono">
                {data.capabilities.llm ? `available (${s.llmProvider})` : "mock · set OPENAI_API_KEY or ANTHROPIC_API_KEY"}
              </td>
            </tr>
            <tr>
              <td>Apify</td>
              <td className="th-mono">
                {data.capabilities.apify ? "token present" : "mock · set APIFY_TOKEN to scrape public sources later"}
              </td>
            </tr>
            <tr>
              <td>Timezone</td>
              <td className="th-mono">{s.timezone}</td>
            </tr>
          </tbody>
        </table>
        </div>
        <button
          className="th-btn"
          type="button"
          style={{ marginTop: 16 }}
          onClick={() => {
            reset();
            setNote("Sample file restored. Session uploads and toggles were cleared.");
          }}
        >
          Reset sample file
        </button>
        {note && <p style={{ color: "var(--th-ledger)", margin: "10px 0 0" }}>{note}</p>}
      </section>
    </>
  );
}
