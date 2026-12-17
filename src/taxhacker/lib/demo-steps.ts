import { thHref } from "./base";

export type DemoStep = {
  id: string;
  title: string;
  body: string;
  href: string;
};

export const demoSteps: DemoStep[] = [
  {
    id: "ledger",
    title: "Start from the ledger, not a slogan",
    body: "Nordlys SAS, a Paris AI-software shop. The table is the product: legal savings, blocked evidence, open risks.",
    href: thHref("/"),
  },
  {
    id: "hacker",
    title: "Run Hacker",
    body: "Hacker only proposes published-law paths: CIR, reverse charge, meal vouchers, CII split. No concealment.",
    href: thHref("/agents/hacker"),
  },
  {
    id: "inspector",
    title: "Let Inspector block the weak file",
    body: "CIR stays blocked without timesheets. JEI is dismissed. VAT recode is cleared because VIES IDs exist.",
    href: thHref("/agents/inspector"),
  },
  {
    id: "cfo",
    title: "Read the board memo",
    body: "CFO splits ready cash, project CIR, and treaty risk. It refuses a single vanity savings total.",
    href: thHref("/agents/cfo"),
  },
  {
    id: "frontier",
    title: "See risk against euros",
    body: "Tax Frontier plots impact versus audit risk. High-euro, high-risk items do not sit next to filing-ready VAT.",
    href: thHref("/frontier"),
  },
  {
    id: "knowledge",
    title: "Ask the file",
    body: "Try “Is CIR compatible with expired JEI?” The explorer returns mocked BOFiP-style chunks with citations.",
    href: thHref("/knowledge"),
  },
  {
    id: "market",
    title: "Drop a CSV",
    body: "File upload is real in this session. Pennylane, Qonto, Stripe stay labelled Demo.",
    href: thHref("/marketplace"),
  },
  {
    id: "auto",
    title: "Leave it on Monday 08:00 Paris",
    body: "The weekly scan is scheduled in Europe/Paris. Toggle it, then reset the demo from Settings anytime.",
    href: thHref("/automations"),
  },
];
