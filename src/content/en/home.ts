import type { Faq } from "../types";
import { HOME_CLIENTS, HOME_WORK } from "../home";

export { HOME_CLIENTS, HOME_WORK };

export const HOME_META = {
  title: "BoostAI Consulting | Software development, AI and on-prem AI",
  description:
    "Paris software and AI agency: custom software, websites, AI agents, and private on-prem AI installation for businesses.",
};

export const HOME_PILLARS = [
  {
    n: "01",
    title: "Business software, SaaS and apps",
    text: "Custom products: accounts, payments, back-office, realtime, integrations.",
    tags: ["Business software", "SaaS", "Apps"],
    href: "/services/developpement-logiciel",
  },
  {
    n: "02",
    title: "Websites and digital platforms",
    text: "Fast sites, ranked on Google and readable by AI assistants, built to convert.",
    tags: ["Websites", "SEO", "Platforms"],
    href: "/services/sites-web",
  },
  {
    n: "03",
    title: "AI, agents and automation",
    text: "Agents and workflows that take over repetitive work: documents, reporting, email.",
    tags: ["Agents", "Automation", "Extraction"],
    href: "/services/intelligence-artificielle",
  },
  {
    n: "04",
    title: "Private, on-prem and sovereign AI",
    text: "An assistant installed on your server and wired to your documents, without them leaving the company.",
    tags: ["GPU server", "Documents", "Training"],
    href: "/services/ia-locale",
    badge: "New",
  },
] as const;

export const HOME_FAQ: Faq[] = [
  {
    q: "What does BoostAI Consulting do?",
    a: "BoostAI Consulting is a Paris agency for software development and artificial intelligence. It builds business software, SaaS and apps, websites and platforms, AI agents and automation, and installs private on-prem AI in companies.",
  },
  {
    q: "Do you install on-prem AI for businesses?",
    a: "Yes: audit, GPU server sizing, installation, document integration, training and maintenance. This is especially relevant for organisations that handle confidential data, such as law firms, notaries, accountants and industrial companies.",
  },
  {
    q: "How much does a project cost?",
    a: "It depends on scope. We offer a free intro call, then a scoping phase and a precise quote. For on-prem AI, the quote follows a free diagnostic and separates hardware from services.",
  },
  {
    q: "Who do you work with?",
    a: "SMEs, startups, professional firms and industrial companies. Among our projects: Oenoboost, MyTable, Koacher, Kivaiakids, Avenirea, Musiclinks and Getlazo.",
  },
  {
    q: "How does a project start?",
    a: "With a conversation about your need, then a scoping phase that sets the perimeter and measurable goals. Then come design, development with a staging link, and go-live.",
  },
];
