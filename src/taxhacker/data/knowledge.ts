import type { KnowledgeChunk } from "./types";

export const knowledge: KnowledgeChunk[] = [
  {
    id: "k-cir-software",
    title: "CIR eligibility for software research",
    jurisdiction: "FR",
    year: "2025",
    source: "BOFiP BOI-BIC-RICI-10-10-10-20",
    sourceUrl: "https://bofip.impots.gouv.fr/",
    tags: ["CIR", "software", "R&D"],
    excerpt:
      "Software work qualifies for CIR when it seeks a scientific or technical advance and the outcome is uncertain. Routine product engineering, localisation, and UI polish do not.",
    body: `The French research tax credit (CIR, CGI art. 244 quater B) can cover experimental development in software if the company shows:
1. a clearly stated technical uncertainty at the start of the work;
2. a method that tests hypotheses (not a delivery plan);
3. personnel with research competence (often engineers plus a scientific supervisor);
4. contemporaneous notes, not a file rebuilt at filing time.

MESR reviews frequently reject tickets that look like sprint velocity. Time tracking tied to named uncertainties is the usual weak point for SaaS teams.

This demo chunk is a teaching summary, not an official text.`,
  },
  {
    id: "k-cir-docs",
    title: "CIR supporting file",
    jurisdiction: "FR",
    year: "2025",
    source: "MESR CIR dossier guide",
    sourceUrl: "https://www.enseignementsup-recherche.gouv.fr/",
    tags: ["CIR", "documentation", "audit"],
    excerpt:
      "A defensible CIR file includes project descriptions, state of the art, uncertainties, experiments, failed paths, time by person, and scientific supervision.",
    body: `Inspectors ask for the scientific state of the art, why existing libraries were not enough, experiment logs, and monthly hours by person and project. Reconstructing hours from git after year-end is a common reason for a proposed reassessment.

Nordlys is missing H2 timesheets and supervisor sign-off on two sprints. Hacker may estimate an amount; Inspector should keep it in needs-evidence.`,
  },
  {
    id: "k-jei",
    title: "JEI duration and 2025 claims",
    jurisdiction: "FR",
    year: "2025",
    source: "CGI art. 44 sexies-0 A",
    sourceUrl: "https://www.legifrance.gouv.fr/",
    tags: ["JEI", "employer", "eligibility"],
    excerpt:
      "Young Innovative Company status is time-bounded. After the window closes, employer exemptions tied to JEI must stop even if R&D intensity remains high.",
    body: `JEI is not renewed just because CIR continues. Nordlys's mock profile closed JEI on 31 Dec 2024. Filing 2025 URSSAF exemptions as JEI would be incorrect. CIR / CII remain separate analyses.`,
  },
  {
    id: "k-vat-b2b",
    title: "Intra-EU B2B reverse charge on SaaS",
    jurisdiction: "EU-FR",
    year: "2025",
    source: "VAT Directive 2006/112/EC art. 196 · CGI 283-2",
    sourceUrl: "https://eur-lex.europa.eu/",
    tags: ["VAT", "OSS", "reverse-charge"],
    excerpt:
      "B2B electronic services to a VAT-identified customer in another Member State are generally reverse-charged. French standard rate should not apply.",
    body: `For B2B SaaS, the place of supply follows the customer. If the customer has a valid VAT ID, the French supplier invoices without French VAT and the customer accounts for VAT. B2C may fall under OSS.

A VIES check at invoice date is the usual evidence. Coding DE/NL invoices as 20% French VAT overstates output VAT and can be corrected on the next CA3 with a documented audit trail.`,
  },
  {
    id: "k-w8",
    title: "US withholding and W-8BEN-E",
    jurisdiction: "US-FR",
    year: "2025",
    source: "IRS Form W-8BEN-E instructions",
    sourceUrl: "https://www.irs.gov/forms-pubs/about-form-w-8ben-e",
    tags: ["withholding", "treaty", "US"],
    excerpt:
      "US payers often default to 30% withholding on software payments to foreign vendors unless a W-8BEN-E claims treaty benefits.",
    body: `Whether a SaaS fee is a royalty or a business profit is a characterisation question. Many customers still request W-8BEN-E. Without the form, 30% may be withheld. Recovery is slow. Collecting the form is compliance, not a scheme.`,
  },
  {
    id: "k-pe",
    title: "Dependent agent permanent establishment",
    jurisdiction: "FR-UK",
    year: "2025",
    source: "OECD Model Tax Convention art. 5",
    sourceUrl: "https://www.oecd.org/tax/treaties/",
    tags: ["PE", "UK", "treaty"],
    excerpt:
      "A person in the UK who habitually concludes contracts in the name of a French company can create a permanent establishment.",
    body: `Contractors with nordlys.example signatures, French pricing authority, and UK negotiation can look like a dependent agent. This is a risk to document with counsel, not an optimisation. TaxHacker must not suggest hiding the activity.`,
  },
  {
    id: "k-deferral",
    title: "Deferred income for multi-period SaaS",
    jurisdiction: "FR",
    year: "2025",
    source: "CGI art. 38-2 bis",
    sourceUrl: "https://bofip.impots.gouv.fr/",
    tags: ["timing", "SaaS", "IS"],
    excerpt:
      "Prepaid services that straddle year-end can be deferred for tax when the service is not yet rendered, with matching accounting.",
    body: `November annual invoices covering 2026 performance may sit in deferred revenue. The matching must be consistent in the accounts. This is timing, not an exemption.`,
  },
  {
    id: "k-mhr",
    title: "Meal voucher employer share 2025",
    jurisdiction: "FR",
    year: "2025",
    source: "URSSAF titres-restaurant",
    sourceUrl: "https://www.urssaf.fr/",
    tags: ["benefits", "URSSAF", "payroll"],
    excerpt:
      "The employer share of meal vouchers is exempt from social charges up to a published ceiling, if it stays between 50% and 60% of the voucher value.",
    body: `Raising the employer share up to the ceiling is a standard benefit. It is not a CIR topic and does not require a ruling.`,
  },
  {
    id: "k-guardrail",
    title: "What TaxHacker will not recommend",
    jurisdiction: "FR",
    year: "2025",
    source: "Product policy",
    sourceUrl: "https://www.boostaiconsulting.com/taxhacker",
    tags: ["policy", "ethics"],
    excerpt:
      "No concealment of receipts, no false invoices, no letterbox structures, no fabricated R&D files, no advice to ignore PE facts.",
    body: `TaxHacker is a documentation and eligibility copilot. It cites public rules and the company file. It does not design evasion. Findings are labelled not tax advice. A human tax professional signs filings.`,
  },
];

export function searchKnowledge(query: string, chunks: KnowledgeChunk[], limit = 5) {
  const tokens = query
    .toLowerCase()
    .split(/[^a-z0-9àâäéèêëïîôùûüç]+/i)
    .filter((t) => t.length > 2);
  if (!tokens.length) return chunks.slice(0, limit).map((c) => ({ chunk: c, score: 0.2 }));

  const scored = chunks
    .map((chunk) => {
      const hay = `${chunk.title} ${chunk.excerpt} ${chunk.body} ${chunk.tags.join(" ")}`.toLowerCase();
      let score = 0;
      for (const t of tokens) {
        if (hay.includes(t)) score += 1;
        if (chunk.title.toLowerCase().includes(t)) score += 1.5;
        if (chunk.tags.some((tag) => tag.toLowerCase().includes(t))) score += 1;
      }
      return { chunk, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || a.chunk.title.localeCompare(b.chunk.title));

  return scored.slice(0, limit);
}
