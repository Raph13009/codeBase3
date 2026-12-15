"use client";

import Link from "next/link";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { thHref } from "@/taxhacker/lib/base";
import { eur, pct } from "@/taxhacker/lib/format";
import { useTaxHacker } from "@/taxhacker/state/store";
import { PageTitle, RiskChip, StatusChip } from "@/taxhacker/components/ui-bits";

export function OverviewView() {
  const { data } = useTaxHacker();
  const ready = data.opportunities.filter((o) => o.status === "ready").reduce((s, o) => s + Math.max(0, o.impactEur), 0);

  return (
    <>
      <PageTitle title="Close file, Nordlys SAS">
        Sample company, FY2025. Figures are mocked. This is not tax advice. Ready-to-file items: {eur(ready)}.
      </PageTitle>
      <div className="th-banner">
        Demo mode · no API keys required · persistence is this browser session only
      </div>
      <div className="th-grid th-kpis">
        {data.kpis.map((k) => (
          <article key={k.id} className="th-card th-kpi" data-tone={k.tone}>
            <div className="label">{k.label}</div>
            <div className="value">{k.value}</div>
            <div className="hint">{k.hint}</div>
          </article>
        ))}
      </div>
      <div className="th-grid th-two">
        <section className="th-card">
          <h2 style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 550 }}>Opportunity ledger</h2>
          <div className="th-scroll">
          <table className="th-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Impact</th>
                <th>Status</th>
                <th>Agent</th>
              </tr>
            </thead>
            <tbody>
              {data.opportunities.map((o) => (
                <tr key={o.id}>
                  <td>
                    <div>{o.title}</div>
                    <div style={{ color: "var(--th-fog)", fontSize: 12, marginTop: 4 }}>{o.legalBasis}</div>
                  </td>
                  <td className="th-mono">{eur(o.impactEur)}</td>
                  <td>
                    <StatusChip status={o.status} />
                  </td>
                  <td>
                    <Link href={thHref(`/agents/${o.agent}`)} style={{ color: "var(--th-fog)" }}>
                      {o.agent}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </section>
        <section className="th-card">
          <h2 style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 550 }}>Revenue vs payroll</h2>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.monthly} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#243044" vertical={false} />
                <XAxis dataKey="month" stroke="#8a97ab" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis
                  stroke="#8a97ab"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  contentStyle={{ background: "#101826", border: "1px solid #243044", borderRadius: 8 }}
                  formatter={(v: number) => eur(v)}
                />
                <Area type="monotone" dataKey="revenue" stroke="#3ddc97" fill="rgba(61,220,151,0.16)" />
                <Area type="monotone" dataKey="payroll" stroke="#8a97ab" fill="rgba(138,151,171,0.12)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <p style={{ color: "var(--th-fog)", fontSize: 13, margin: "10px 0 0" }}>
            Agents last ran {pct(0.94)} ledger coverage. December is still open.
          </p>
        </section>
      </div>
    </>
  );
}
