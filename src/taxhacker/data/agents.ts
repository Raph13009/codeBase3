import type { AgentDef, AgentFinding, AgentId, AgentRun } from "./types";

export const agentDefs: AgentDef[] = [
  {
    id: "hacker",
    name: "Hacker",
    role: "Legal optimisation scout",
    mandate:
      "Find credits, timing, and classification changes that the current file already supports or almost supports. Stay inside published law.",
    refuses:
      "Will not propose concealment, fake invoices, shell entities, or reconstructed R&D stories.",
    outputSchema: "AgentRun JSON · findings[] with legalBasis, evidence, impact, risk",
  },
  {
    id: "inspector",
    name: "Inspector",
    role: "Audit readiness",
    mandate:
      "Stress-test each finding against missing evidence, PE facts, and filing consistency. Block amounts that cannot be defended.",
    refuses: "Will not clear a credit to make the dashboard look greener.",
    outputSchema: "AgentRun JSON · findings[] with status needs-evidence | ready | dismissed",
  },
  {
    id: "cfo",
    name: "CFO",
    role: "Board translator",
    mandate:
      "Turn cleared and blocked items into cash timing, IS estimate, and a short board memo. No jargon without a euro figure.",
    refuses: "Will not present blocked CIR as cash in bank.",
    outputSchema: "AgentRun JSON · memo + findings[] with cashYear",
  },
];

const notAdvice = true as const;

const hackerFindings: AgentFinding[] = [
  {
    id: "f-cir",
    title: "CIR on five applied-research sprints",
    summary:
      "Projects Helios, Nimbus, and Kepler state technical uncertainties in Notion. Two other sprints look like product delivery and should stay out of CIR or move to CII.",
    legalBasis: "CGI art. 244 quater B",
    estimatedImpactEur: 94200,
    confidence: 0.72,
    risk: "medium",
    status: "needs-evidence",
    evidence: [
      { type: "document", ref: "doc-cir", excerpt: "Hours exist for 3 of 5 research sprints." },
      { type: "knowledge", ref: "k-cir-software", excerpt: "Routine product engineering does not qualify." },
    ],
    nextAction: "Collect H2 timesheets and a scientific supervisor note before any 2069-A-SD draft.",
    notTaxAdvice: notAdvice,
  },
  {
    id: "f-vat",
    title: "Reverse-charge 41 DE/NL B2B invoices",
    summary:
      "Output VAT was charged at 20% to VAT-identified customers. Recode as reverse charge and adjust the next CA3.",
    legalBasis: "CGI art. 283-2",
    estimatedImpactEur: 31200,
    confidence: 0.88,
    risk: "low",
    status: "ready",
    evidence: [
      { type: "document", ref: "doc-inv-de", excerpt: "VAT IDs present on 41 of 46 invoices." },
      { type: "knowledge", ref: "k-vat-b2b", excerpt: "Place of supply follows the B2B customer." },
    ],
    nextAction: "Export the 41 invoice IDs and post a CA3 credit line with VIES printouts.",
    notTaxAdvice: notAdvice,
  },
  {
    id: "f-mhr",
    title: "Lift meal-voucher employer share to the 2025 ceiling",
    summary: "Current employer share is €0.14 below the URSSAF-exempt ceiling.",
    legalBasis: "CGI art. 81-19°",
    estimatedImpactEur: 4800,
    confidence: 0.9,
    risk: "low",
    status: "ready",
    evidence: [
      { type: "document", ref: "doc-pay", excerpt: "PayFit DSN 2025-11 indexed." },
      { type: "knowledge", ref: "k-mhr", excerpt: "Exemption holds between 50% and 60% of face value." },
    ],
    nextAction: "Change the PayFit benefit rule from 1 January 2026 (or now, with a staff note).",
    notTaxAdvice: notAdvice,
  },
  {
    id: "f-cii",
    title: "Split design-system work into CII",
    summary:
      "Design-system unification is closer to innovation than experimental development. Filing it as CIR is the usual MESR fight.",
    legalBasis: "CGI art. 244 quater B-0",
    estimatedImpactEur: 19800,
    confidence: 0.61,
    risk: "medium",
    status: "identified",
    evidence: [
      { type: "knowledge", ref: "k-cir-software", excerpt: "UI polish does not qualify for CIR." },
    ],
    nextAction: "Keep CII as a separate, smaller claim with product-design evidence.",
    notTaxAdvice: notAdvice,
  },
];

const inspectorFindings: AgentFinding[] = [
  {
    id: "f-cir-block",
    title: "CIR amount stays blocked",
    summary:
      "Without H2 hours and a supervisor, a €94k CIR line is not ready. Presenting it as cash is a board error.",
    legalBasis: "MESR CIR dossier practice",
    estimatedImpactEur: 94200,
    confidence: 0.91,
    risk: "medium",
    status: "needs-evidence",
    evidence: [
      { type: "document", ref: "doc-cir", excerpt: "No PhD supervisor sign-off." },
      { type: "knowledge", ref: "k-cir-docs", excerpt: "Reconstructed hours are a common reassessment trigger." },
    ],
    nextAction: "Do not draft 2069-A-SD until the file is complete.",
    notTaxAdvice: notAdvice,
  },
  {
    id: "f-jei-stop",
    title: "JEI exemptions must not appear in 2025",
    summary: "Status ended 31 Dec 2024. A 2025 JEI URSSAF code would be a filing error.",
    legalBasis: "CGI art. 44 sexies-0 A",
    estimatedImpactEur: 0,
    confidence: 0.96,
    risk: "low",
    status: "dismissed",
    evidence: [
      { type: "knowledge", ref: "k-jei", excerpt: "JEI is time-bounded and independent of CIR." },
    ],
    nextAction: "Confirm PayFit has no JEI employer exemption in 2025 DSN.",
    notTaxAdvice: notAdvice,
  },
  {
    id: "f-w8",
    title: "Missing W-8BEN-E for three US customers",
    summary:
      "Withholding at 30% is showing up in cash. Treaty relief is possible only with the form and a characterisation memo.",
    legalBasis: "IRS W-8BEN-E",
    estimatedImpactEur: 18600,
    confidence: 0.64,
    risk: "high",
    status: "needs-evidence",
    evidence: [
      { type: "document", ref: "doc-w8", excerpt: "W-8 folder is empty." },
      { type: "knowledge", ref: "k-w8", excerpt: "Payers default to 30% without the form." },
    ],
    nextAction: "Send the form this week. Do not instruct customers to ignore withholding.",
    notTaxAdvice: notAdvice,
  },
  {
    id: "f-pe",
    title: "UK contractors may look like a dependent agent",
    summary:
      "Closing deals from the UK on Nordlys paper is a PE fact pattern. Flag for counsel. Do not relocate invoices to hide it.",
    legalBasis: "OECD MTC art. 5",
    estimatedImpactEur: 0,
    confidence: 0.55,
    risk: "high",
    status: "needs-evidence",
    evidence: [
      { type: "knowledge", ref: "k-pe", excerpt: "Habitually concluding contracts can create a PE." },
      { type: "document", ref: "doc-pay", excerpt: "Two UK contractors are outside DSN." },
    ],
    nextAction: "Map who signs MSAs. Book a treaty review. No restructuring tips in this product.",
    notTaxAdvice: notAdvice,
  },
  {
    id: "f-vat-ok",
    title: "VAT recode is evidence-ready",
    summary: "VIES IDs are on file for 41 invoices. Inspector clears the CA3 adjustment.",
    legalBasis: "CGI art. 283-2",
    estimatedImpactEur: 31200,
    confidence: 0.9,
    risk: "low",
    status: "ready",
    evidence: [
      { type: "document", ref: "doc-inv-de", excerpt: "41 of 46 invoices carry VAT IDs." },
    ],
    nextAction: "Keep VIES screenshots with the CA3 working papers.",
    notTaxAdvice: notAdvice,
  },
];

const cfoFindings: AgentFinding[] = [
  {
    id: "f-cash-ready",
    title: "Cash actions this quarter",
    summary:
      "€31.2k VAT recode (working-capital, not profit) and €4.8k meal-voucher run-rate. CIR is not cash until 2026 and not before evidence.",
    legalBasis: "Board memo",
    estimatedImpactEur: 36000,
    confidence: 0.86,
    risk: "low",
    status: "ready",
    evidence: [
      { type: "ledger", ref: "opp-vat-eu", excerpt: "Reverse charge cleanup €31,200." },
      { type: "ledger", ref: "opp-mhr", excerpt: "Meal vouchers €4,800." },
    ],
    nextAction: "Put VAT recode on the December close checklist.",
    notTaxAdvice: notAdvice,
  },
  {
    id: "f-is-timing",
    title: "IS timing on November annuals",
    summary:
      "About €22.4k of taxable profit can move to FY2026 if deferred revenue matches the service period.",
    legalBasis: "CGI art. 38-2 bis",
    estimatedImpactEur: 22400,
    confidence: 0.81,
    risk: "low",
    status: "identified",
    evidence: [
      { type: "knowledge", ref: "k-deferral", excerpt: "Prepaid services can be deferred when unperformed." },
    ],
    nextAction: "Ask the accountant to confirm PCG 487 treatment on the November run.",
    notTaxAdvice: notAdvice,
  },
  {
    id: "f-board-risk",
    title: "Do not take CIR or UK PE to the board as settled",
    summary:
      "CIR €94k is a project, not a receivable. UK PE is a downside scenario. Both need counsel, not a press line.",
    legalBasis: "Governance",
    estimatedImpactEur: 0,
    confidence: 0.93,
    risk: "high",
    status: "needs-evidence",
    evidence: [
      { type: "ledger", ref: "opp-cir", excerpt: "Status needs-evidence." },
      { type: "ledger", ref: "opp-pe", excerpt: "Dependent agent question." },
    ],
    nextAction: "Board pack: three lines — ready, blocked, risk. No single 'savings' total.",
    notTaxAdvice: notAdvice,
  },
];

function run(agent: AgentId, findings: AgentFinding[], headline: string, memo?: string): AgentRun {
  return {
    id: `run-${agent}-seed`,
    agent,
    ranAt: "2025-12-12T08:00:00+01:00",
    durationMs: agent === "hacker" ? 1840 : agent === "inspector" ? 1210 : 960,
    mode: "mock",
    headline,
    findings,
    memo,
  };
}

export const seedRuns: Record<AgentId, AgentRun> = {
  hacker: run(
    "hacker",
    hackerFindings,
    "Four legal paths. €150k gross, of which €36k is filing-ready.",
  ),
  inspector: run(
    "inspector",
    inspectorFindings,
    "VAT recode cleared. CIR, W-8, and UK PE stay blocked.",
  ),
  cfo: run(
    "cfo",
    cfoFindings,
    "Tell the board: €36k ready, €94k project, two treaty questions.",
    `Nordlys SAS · FY2025 close note (demo)

Ready now
• Recode 41 intra-EU B2B invoices (reverse charge). Cash effect ~€31k working capital, not IS.
• Lift meal-voucher employer share. ~€4.8k annual, payroll change.

Project, not cash
• CIR ~€94k if H2 timesheets and scientific supervision land. Otherwise zero. Do not forecast it in 2026 cash.

Risks to name
• Three US customers withhold 30% without W-8BEN-E.
• UK contractors may create a PE fact pattern. Counsel, not a workaround.

This memo is generated from sample data. It is not tax advice.`,
  ),
};

export function freshRun(agent: AgentId, mode: "mock" | "llm"): AgentRun {
  const base = seedRuns[agent];
  return {
    ...base,
    id: `run-${agent}-${Date.now()}`,
    ranAt: new Date().toISOString(),
    mode,
    durationMs: 900 + Math.round(Math.random() * 900),
  };
}
