import type { AuditEvent, Automation, Connector, Settings } from "./types";

export const auditSeed: AuditEvent[] = [
  {
    id: "a1",
    at: "2025-12-02T08:11:12+01:00",
    actor: "system",
    action: "Indexed Pennylane ledger",
    detail: "Jan–Nov 2025 · 4,812 lines · 94% account coverage.",
    refs: ["doc-pnl"],
  },
  {
    id: "a2",
    at: "2025-12-05T18:40:44+01:00",
    actor: "system",
    action: "Indexed PayFit DSN",
    detail: "November 2025 · 38 employees.",
    refs: ["doc-pay"],
  },
  {
    id: "a3",
    at: "2025-12-08T07:31:02+01:00",
    actor: "system",
    action: "Matched Qonto to ledger",
    detail: "97% of payments matched. 11 lines need a category.",
    refs: ["doc-bank"],
  },
  {
    id: "a4",
    at: "2025-12-12T08:00:04+01:00",
    actor: "hacker",
    action: "Completed mock scan",
    detail: "Four findings. CIR left in needs-evidence.",
    refs: ["run-hacker-seed", "opp-cir", "opp-vat-eu"],
  },
  {
    id: "a5",
    at: "2025-12-12T08:02:11+01:00",
    actor: "inspector",
    action: "Cleared VAT recode only",
    detail: "Blocked CIR, W-8, and UK PE. Dismissed JEI.",
    refs: ["run-inspector-seed"],
  },
  {
    id: "a6",
    at: "2025-12-12T08:04:40+01:00",
    actor: "cfo",
    action: "Wrote board memo",
    detail: "Split ready / project / risk. No single savings total.",
    refs: ["run-cfo-seed"],
  },
  {
    id: "a7",
    at: "2025-12-15T08:00:00+01:00",
    actor: "system",
    action: "Scheduled Monday automation",
    detail: "Weekly scan at 08:00 Europe/Paris.",
    refs: ["auto-weekly"],
  },
];

export const connectors: Connector[] = [
  {
    id: "pennylane",
    name: "Pennylane",
    category: "Accounting",
    status: "demo",
    lastSync: "2025-12-02T08:11:00+01:00",
    description: "General ledger, VAT codes, third parties. Demo feed.",
  },
  {
    id: "qonto",
    name: "Qonto",
    category: "Bank",
    status: "demo",
    lastSync: "2025-12-08T07:30:00+01:00",
    description: "Payments and receipts. Demo feed.",
  },
  {
    id: "payfit",
    name: "PayFit",
    category: "Payroll",
    status: "demo",
    lastSync: "2025-12-05T18:40:00+01:00",
    description: "DSN, benefits, contractors. Demo feed.",
  },
  {
    id: "stripe",
    name: "Stripe",
    category: "Revenue",
    status: "demo",
    lastSync: null,
    description: "Invoices and tax IDs. Connector labelled Demo.",
  },
  {
    id: "drive",
    name: "Google Drive",
    category: "Files",
    status: "demo",
    lastSync: null,
    description: "W-8 and CIR folders. Demo.",
  },
  {
    id: "upload",
    name: "File upload",
    category: "Files",
    status: "connected",
    lastSync: null,
    description: "CSV, PDF, or text. Parsed in the browser session only.",
  },
];

export const automations: Automation[] = [
  {
    id: "auto-weekly",
    name: "Monday close scan",
    description:
      "Runs Hacker then Inspector on the indexed file, then emails the CFO a three-line memo.",
    cadence: "Every Monday 08:00",
    timezone: "Europe/Paris",
    nextRun: nextMondayEightParis(),
    enabled: true,
    lastResult: "Last mock run 12 Dec 2025 · VAT cleared, CIR blocked.",
  },
  {
    id: "auto-vat",
    name: "Intra-EU VAT ID check",
    description: "Re-checks VIES on new DE/NL/BE invoices before CA3.",
    cadence: "Daily 07:15",
    timezone: "Europe/Paris",
    nextRun: "2026-12-16T07:15:00+01:00",
    enabled: false,
    lastResult: "Idle · Demo connector.",
  },
  {
    id: "auto-cir",
    name: "CIR evidence reminder",
    description: "If a research sprint has no hours for 14 days, ping the CTO and CFO.",
    cadence: "Weekly Wednesday 09:30",
    timezone: "Europe/Paris",
    nextRun: "2026-12-17T09:30:00+01:00",
    enabled: true,
    lastResult: "Helios and Nimbus still missing H2 hours.",
  },
];

export const settings: Settings = {
  companyDisplay: "Nordlys SAS",
  fiscalYear: "FY2025",
  timezone: "Europe/Paris",
  language: "en",
  demoMode: true,
  llmEnabled: false,
  llmProvider: "none",
  apifyEnabled: false,
  emailDigest: true,
  digestTo: "camille.restrepo@nordlys.example",
};

export function nextMondayEightParis(from = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Paris",
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(from);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const weekday = get("weekday");
  const map: Record<string, number> = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };
  const daysAhead = (7 - (map[weekday] ?? 0)) % 7 || (Number(get("hour")) >= 8 ? 7 : 0);
  const base = new Date(from.getTime() + daysAhead * 86400000);
  const ymd = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(base);
  const month = Number(ymd.slice(5, 7));
  const offset = month >= 4 && month <= 10 ? "+02:00" : "+01:00";
  return `${ymd}T08:00:00${offset}`;
}
