/**
 * Content model shared by the React pages and the build-time prerender
 * (scripts/seo-prerender-plugin.ts). Keep this folder free of the "@/" alias
 * and of any React import: Node loads these files directly.
 */

export type LeadIntent = "diagnostic" | "devis" | "projet" | "agents";

export type Faq = { q: string; a: string };

export type Link = { label: string; href: string; text?: string };

export type Block =
  /** Answer-first box: "En bref". Quoted first by search engines and AI assistants. */
  | { kind: "lede"; id?: string; title: string; paragraphs: string[] }
  | {
      kind: "cards";
      id?: string;
      title: string;
      intro?: string;
      items: { title: string; text: string; href?: string; tag?: string }[];
    }
  | {
      kind: "steps";
      id?: string;
      title: string;
      intro?: string;
      items: { title: string; text: string; deliverable?: string }[];
    }
  | { kind: "table"; id?: string; title: string; intro?: string; head: string[]; rows: string[][]; note?: string }
  | { kind: "list"; id?: string; title: string; intro?: string; items: string[]; tone?: "do" | "dont" }
  | { kind: "callout"; id?: string; title: string; paragraphs: string[] }
  | { kind: "offers"; id?: string; title: string; intro?: string }
  | { kind: "usecases"; id?: string; title: string; intro?: string }
  | { kind: "quiz"; id?: string; title: string; intro?: string }
  | { kind: "faq"; id?: string; title: string; items: Faq[] }
  | { kind: "related"; id?: string; title: string; links: Link[] };

export type PageKind = "hub" | "service" | "landing" | "intent" | "sector";

export type PageDef = {
  path: string;
  kind: PageKind;
  /** <title> (aim for ≤ 60 characters). */
  title: string;
  /** Meta description (aim for ≤ 160 characters). */
  description: string;
  /** Short name used in menus, breadcrumbs and the page curtain. */
  name: string;
  h1: string;
  /** Mono label above the H1. */
  eyebrow: string;
  intro: string;
  /** Key facts shown as a spec sheet in the hero. */
  facts: [label: string, value: string][];
  breadcrumb: Link[];
  /** ISO date of the last substantive edit (shown on the page, used as lastmod). */
  updated: string;
  keywords: string[];
  blocks: Block[];
  cta: { title: string; text: string; intent: LeadIntent };
  /** schema.org Service name, when the page describes one. */
  serviceType?: string;
};
