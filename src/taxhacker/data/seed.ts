import { agentDefs, seedRuns } from "./agents";
import { company, kpis, monthly, opportunities } from "./company";
import { documents } from "./documents";
import { knowledge } from "./knowledge";
import { auditSeed, automations, nextMondayEightParis, settings } from "./ops";
import { connectors } from "./ops";
import type { Bootstrap } from "./types";

/** Client-safe sample file. No process.env. */
export function getSeed(): Bootstrap {
  return {
    demo: true,
    generatedAt: "2025-12-15T08:00:00+01:00",
    company,
    kpis,
    monthly,
    opportunities,
    documents: documents.map((d) => ({ ...d })),
    knowledge,
    agents: agentDefs,
    lastRuns: seedRuns,
    audit: auditSeed.map((e) => ({ ...e })),
    connectors: connectors.map((c) => ({ ...c })),
    automations: automations.map((a) =>
      a.id === "auto-weekly" ? { ...a, nextRun: nextMondayEightParis() } : { ...a },
    ),
    settings: { ...settings },
    capabilities: {
      llm: false,
      apify: false,
      persistence: "memory",
    },
  };
}
