"use client";

import type { ReactNode } from "react";
import type { FindingStatus, RiskLevel } from "@/taxhacker/data/types";

export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="th-page-title">
      <h1>{title}</h1>
      {children ? <p>{children}</p> : null}
    </div>
  );
}

export function RiskChip({ risk }: { risk: RiskLevel }) {
  const cls = risk === "high" ? "th-chip-risk" : risk === "medium" ? "th-chip-amber" : "th-chip-ledger";
  return <span className={`th-chip ${cls}`}>{risk} risk</span>;
}

export function StatusChip({ status }: { status: FindingStatus }) {
  const map: Record<FindingStatus, string> = {
    ready: "th-chip-ledger",
    identified: "th-chip-fog",
    "needs-evidence": "th-chip-amber",
    dismissed: "th-chip-fog",
  };
  const label: Record<FindingStatus, string> = {
    ready: "ready",
    identified: "identified",
    "needs-evidence": "needs evidence",
    dismissed: "dismissed",
  };
  return <span className={`th-chip ${map[status]}`}>{label[status]}</span>;
}

export function JsonPanel({ value }: { value: unknown }) {
  return <pre className="th-pre">{JSON.stringify(value, null, 2)}</pre>;
}

export function Switch({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button className="th-switch" data-on={on} type="button" onClick={onClick} aria-pressed={on} aria-label={label}>
      <i />
    </button>
  );
}
