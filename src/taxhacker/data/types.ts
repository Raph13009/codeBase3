export type RiskLevel = "low" | "medium" | "high";
export type AgentId = "hacker" | "inspector" | "cfo";
export type ConnectorStatus = "connected" | "demo" | "available";
export type FindingStatus = "identified" | "needs-evidence" | "ready" | "dismissed";

export type Company = {
  name: string;
  legalForm: string;
  siren: string;
  vat: string;
  hq: string;
  sector: string;
  employees: number;
  fy: string;
  fyClose: string;
  currency: string;
  timezone: string;
  contact: { name: string; role: string; email: string };
  regime: string;
  jeiUntil: string | null;
};

export type Kpi = {
  id: string;
  label: string;
  value: string;
  hint: string;
  tone: "ledger" | "neutral" | "amber" | "risk";
};

export type MonthlyPoint = {
  month: string;
  revenue: number;
  opex: number;
  payroll: number;
  vatNet: number;
};

export type Opportunity = {
  id: string;
  title: string;
  agent: AgentId;
  impactEur: number;
  cashYear: string;
  confidence: number;
  risk: RiskLevel;
  status: FindingStatus;
  legalBasis: string;
  summary: string;
  frontierX: number;
  frontierY: number;
};

export type DocumentRecord = {
  id: string;
  name: string;
  kind: "ledger" | "payroll" | "invoice" | "timesheet" | "notice" | "upload";
  source: string;
  receivedAt: string;
  pages: number;
  status: "indexed" | "parsing" | "gap";
  notes: string;
};

export type KnowledgeChunk = {
  id: string;
  title: string;
  jurisdiction: string;
  year: string;
  source: string;
  sourceUrl: string;
  tags: string[];
  excerpt: string;
  body: string;
};

export type Evidence = {
  type: "document" | "knowledge" | "ledger";
  ref: string;
  excerpt: string;
};

export type AgentFinding = {
  id: string;
  title: string;
  summary: string;
  legalBasis: string;
  estimatedImpactEur: number;
  confidence: number;
  risk: RiskLevel;
  status: FindingStatus;
  evidence: Evidence[];
  nextAction: string;
  notTaxAdvice: true;
};

export type AgentRun = {
  id: string;
  agent: AgentId;
  ranAt: string;
  durationMs: number;
  mode: "mock" | "llm";
  headline: string;
  findings: AgentFinding[];
  memo?: string;
};

export type AgentDef = {
  id: AgentId;
  name: string;
  role: string;
  mandate: string;
  refuses: string;
  outputSchema: string;
};

export type AuditEvent = {
  id: string;
  at: string;
  actor: "system" | "hacker" | "inspector" | "cfo" | "user";
  action: string;
  detail: string;
  refs: string[];
};

export type Connector = {
  id: string;
  name: string;
  category: string;
  status: ConnectorStatus;
  lastSync: string | null;
  description: string;
};

export type Automation = {
  id: string;
  name: string;
  description: string;
  cadence: string;
  timezone: string;
  nextRun: string;
  enabled: boolean;
  lastResult: string;
};

export type Settings = {
  companyDisplay: string;
  fiscalYear: string;
  timezone: string;
  language: "en";
  demoMode: boolean;
  llmEnabled: boolean;
  llmProvider: string;
  apifyEnabled: boolean;
  emailDigest: boolean;
  digestTo: string;
};

export type Bootstrap = {
  demo: true;
  generatedAt: string;
  company: Company;
  kpis: Kpi[];
  monthly: MonthlyPoint[];
  opportunities: Opportunity[];
  documents: DocumentRecord[];
  knowledge: KnowledgeChunk[];
  agents: AgentDef[];
  lastRuns: Record<AgentId, AgentRun>;
  audit: AuditEvent[];
  connectors: Connector[];
  automations: Automation[];
  settings: Settings;
  capabilities: {
    llm: boolean;
    apify: boolean;
    persistence: "memory";
  };
};
