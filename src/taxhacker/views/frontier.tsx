"use client";

import {
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import { eur } from "@/taxhacker/lib/format";
import { useTaxHacker } from "@/taxhacker/state/store";
import { PageTitle, RiskChip, StatusChip } from "@/taxhacker/components/ui-bits";

export function FrontierView() {
  const { data } = useTaxHacker();
  const points = data.opportunities.map((o) => ({
    ...o,
    x: o.frontierX,
    y: Math.max(0, o.impactEur),
    z: Math.round(o.confidence * 100),
  }));

  return (
    <>
      <PageTitle title="Tax Frontier">
        Impact against audit risk. Filing-ready VAT sits low and left. CIR and treaty questions sit further right until
        evidence arrives. The chart is the decision surface, not a leaderboard.
      </PageTitle>
      <section className="th-card" style={{ height: 360 }}>
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 16, right: 16, left: 8, bottom: 8 }}>
            <CartesianGrid stroke="#243044" />
            <XAxis
              type="number"
              dataKey="x"
              name="Audit risk"
              unit=""
              stroke="#8a97ab"
              tickLine={false}
              domain={[0, 100]}
              label={{ value: "Audit risk →", position: "insideBottom", offset: -2, fill: "#8a97ab" }}
            />
            <YAxis
              type="number"
              dataKey="y"
              name="Impact"
              stroke="#8a97ab"
              tickLine={false}
              tickFormatter={(v) => `${Math.round(v / 1000)}k`}
            />
            <ZAxis type="number" dataKey="z" range={[60, 220]} />
            <Tooltip
              cursor={{ strokeDasharray: "3 3" }}
              content={({ payload }) => {
                const p = payload?.[0]?.payload as (typeof points)[0] | undefined;
                if (!p) return null;
                return (
                  <div className="th-card" style={{ maxWidth: 240 }}>
                    <strong>{p.title}</strong>
                    <div className="th-mono">{eur(p.impactEur)}</div>
                    <div style={{ color: "var(--th-fog)", fontSize: 12 }}>{p.legalBasis}</div>
                  </div>
                );
              }}
            />
            <Scatter data={points} fill="#3ddc97" />
          </ScatterChart>
        </ResponsiveContainer>
      </section>
      <section className="th-card">
        <div className="th-scroll">
        <table className="th-table">
          <thead>
            <tr>
              <th>Opportunity</th>
              <th>Euros</th>
              <th>Risk</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.opportunities
              .slice()
              .sort((a, b) => b.impactEur - a.impactEur)
              .map((o) => (
                <tr key={o.id}>
                  <td>
                    {o.title}
                    <div style={{ color: "var(--th-fog)", fontSize: 12 }}>{o.summary}</div>
                  </td>
                  <td className="th-mono">{eur(o.impactEur)}</td>
                  <td>
                    <RiskChip risk={o.risk} />
                  </td>
                  <td>
                    <StatusChip status={o.status} />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
        </div>
      </section>
    </>
  );
}
