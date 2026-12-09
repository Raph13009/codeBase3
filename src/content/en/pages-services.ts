import { IA_LOCALE_PATH } from "../ia-locale";
import type { Block, PageDef } from "../types";

/** /services hub and the three build-oriented service pages (the fourth, IA locale, is the landing). */

const UPDATED = "2026-12-05";
const HOME = { label: "Home", href: "/" };
const SERVICES = { label: "Services", href: "/services" };

const method: Block = {
  kind: "steps",
  id: "methode",
  title: "A short, transparent method",
  intro: "At every step you know what is done, what comes next, and why.",
  items: [
    { title: "Cadrer", text: "Kickoff workshop, audit of what exists, measurable goals. We write what we build, for whom, and how we will know it works." },
    { title: "Concevoir", text: "Flows, mockups and a clickable prototype: you validate the experience before the first line of code." },
    { title: "Build", text: "Custom development, with a staging link so you can follow progress." },
    { title: "Ship", text: "Go-live, performance tracking and iterations: the product lives, we measure, we adjust." },
  ],
};

const relatedServices = (exclude: string): Block => ({
  kind: "related",
  title: "Nos autres expertises",
  links: [
    { label: "Software development", href: "/services/developpement-logiciel", text: "Custom business software, SaaS and applications." },
    { label: "Sites web et plateformes", href: "/services/sites-web", text: "Fast, searchable sites built to convert." },
    { label: "IA, agents et automatisations", href: "/services/intelligence-artificielle", text: "Assistants and workflows that remove repetitive work." },
    { label: "Local, private and sovereign AI", href: IA_LOCALE_PATH, text: "Une IA qui tourne chez vous, sur vos documents." },
    { label: "All our work", href: "/realisations" },
  ].filter((l) => l.href !== exclude),
});

export const servicesHub: PageDef = {
  path: "/services",
  kind: "hub",
  name: "Services",
  title: "Services : logiciel, web, IA et IA locale | BoostAI",
  description:
    "Our four expertise areas: business software, SaaS and apps; websites and platforms; AI, agents and automation; private on-prem AI installation.",
  h1: "Four expertise areas, one team",
  eyebrow: "Services",
  intro:
    "From custom software to installing AI on your premises: strategy, design, code and AI in one team, so nothing is lost between idea and production.",
  facts: [
    ["Based in", "Paris"],
    ["Expertises", "Logiciel, web, IA et agents, IA locale"],
    ["Method", "Scope, design, build, ship"],
    ["To start", "A free conversation about your project"],
  ],
  breadcrumb: [HOME, SERVICES],
  updated: UPDATED,
  keywords: ["custom software agency", "agence IA", "custom development", "IA locale"],
  blocks: [
    {
      kind: "cards",
      title: "Ce que nous construisons",
      items: [
        { title: "Business software, SaaS and apps", text: "Outils internes, produits SaaS, plateformes avec comptes, paiements et back-office.", href: "/services/developpement-logiciel", tag: "Development" },
        { title: "Sites web et plateformes digitales", text: "Fast brochure and commercial sites, ranked on Google and readable by AI.", href: "/services/sites-web", tag: "Web" },
        { title: "IA, agents et automatisations", text: "Assistants, extraction documentaire, automatisation de processus.", href: "/services/intelligence-artificielle", tag: "IA" },
        { title: "Local, private and sovereign AI", text: "An assistant on your server, wired to your documents, without them leaving the company.", href: IA_LOCALE_PATH, tag: "New" },
      ],
    },
    method,
    {
      kind: "related",
      title: "By industry",
      links: [
        { label: "Avocats", href: "/secteurs/avocats", text: "Private AI pour cabinets." },
        { label: "Notaires", href: "/secteurs/notaires", text: "Private AI for notary offices." },
        { label: "Experts-comptables", href: "/secteurs/experts-comptables", text: "Private AI pour cabinets." },
        { label: "Industrie", href: "/secteurs/industrie", text: "IA locale pour sites industriels." },
      ],
    },
  ],
  cta: {
    title: "A project in mind?",
    text: "A few lines are enough. We come back with concrete first options.",
    intent: "projet",
  },
};

export const servicePages: PageDef[] = [
  {
    path: "/services/developpement-logiciel",
    kind: "service",
    name: "Software development",
    title: "Business software, SaaS and application development",
    description:
      "Software development agency in Paris: business software, SaaS, web and mobile apps, platforms with payments. From scoping to production.",
    h1: "Custom business software, SaaS and application development",
    eyebrow: "Services · Development",
    intro:
      "Products designed and built end to end: user accounts, payments, back-office, realtime, integrations. From idea to launch, in one team.",
    facts: [
      ["Types de projets", "Business software, SaaS, platform, marketplace, mobile-first app"],
      ["Technologies", "TypeScript, React, Next.js, Supabase, Stripe"],
      ["Method", "Scope, design, build, ship"],
      ["Based in", "Paris"],
    ],
    breadcrumb: [HOME, SERVICES, { label: "Software development", href: "/services/developpement-logiciel" }],
    updated: UPDATED,
    keywords: ["custom software development", "agence SaaS", "app creation", "business software", "MVP"],
    serviceType: "Custom software development",
    blocks: [
      {
        kind: "lede",
        title: "In short",
        paragraphs: [
          "BoostAI Consulting designs and builds custom software: business software, SaaS products, web and mobile apps, platforms and marketplaces. Every project starts with scoping that sets perimeter and measurable goals, then moves through visible deliveries on a staging link.",
        ],
      },
      {
        kind: "cards",
        title: "What we develop",
        items: [
          { title: "Business software", text: "Internal tools, back-offices, case and status tracking, shaped around your processes rather than the other way around." },
          { title: "Produits SaaS", text: "Comptes utilisateurs, abonnements et paiements, espaces clients, tableaux de bord." },
          { title: "Plateformes et marketplaces", text: "Matching, booking, messaging, realtime." },
          { title: "Applications mobile-first", text: "Progressive web apps designed phone-first." },
          { title: "Integrations", text: "Wiring to your tools and to payment, email or AI APIs." },
          { title: "Reprise de l'existant", text: "Audit, fixes and evolution of a product already live." },
        ],
      },
      {
        kind: "cards",
        title: "Work",
        intro: "Products in production, designed and built by the team.",
        items: [
          { title: "Oenoboost", text: "Application e-learning avec carte interactive, quiz et abonnement premium.", href: "/project/10", tag: "TypeScript · Supabase · Stripe" },
          { title: "MyTable", text: "Booking platform with realtime and transactional email.", href: "/project/9", tag: "Supabase Realtime · Resend" },
          { title: "Getlazo", text: "Loyalty-test marketplace: more than 1,000 tests completed in 6 months.", href: "/project/3", tag: "Marketplace" },
          { title: "Musiclinks", text: "Mobile-first marketplace with realtime messaging.", href: "/project/2", tag: "Next.js" },
          { title: "Avenirea", text: "Orientation MVP with GPT-4 and paid unlock.", href: "/project/1", tag: "Next.js · Stripe · GPT-4" },
        ],
      },
      method,
      {
        kind: "faq",
        title: "FAQ sur le custom development",
        items: [
          {
            q: "How much does custom software cost?",
            a: "It depends on scope: number of features, integrations, level of finish. After scoping, we deliver a quote by batches so you can start with an MVP then iterate. No price is meaningful before scoping.",
          },
          {
            q: "Combien de temps prend un projet ?",
            a: "From a few weeks for a well-scoped MVP to several months for a full platform. Scoping sets the calendar and milestones.",
          },
          {
            q: "Who owns the code?",
            a: "Assignment terms are set in the quote so you can evolve the product with whomever you choose.",
          },
          {
            q: "Pouvez-vous reprendre un projet existant ?",
            a: "Yes, after an audit of quality, security and maintainability.",
          },
        ],
      },
      relatedServices("/services/developpement-logiciel"),
    ],
    cta: {
      title: "Parlons de votre logiciel",
      text: "Describe your need in a few lines: we reply with first options and a scoping proposal.",
      intent: "projet",
    },
  },
  {
    path: "/services/sites-web",
    kind: "service",
    name: "Sites web",
    title: "Website and digital platform creation | BoostAI",
    description:
      "Custom websites in Paris: fast brochure and commercial sites, SEO and readability for AI assistants. Performance and conversion.",
    h1: "Website and digital platform creation",
    eyebrow: "Services · Web",
    intro:
      "Fast, well-ranked sites built to convert: from brochure sites to commercial platforms, with the technical foundations that matter for Google and AI assistants.",
    facts: [
      ["Types de sites", "Vitrines, sites commerciaux, landing pages, plateformes"],
      ["Priorities", "Performance, SEO, accessibility, conversion"],
      ["Technologies", "React, Next.js, Webflow selon le besoin"],
      ["Based in", "Paris"],
    ],
    breadcrumb: [HOME, SERVICES, { label: "Sites web", href: "/services/sites-web" }],
    updated: UPDATED,
    keywords: ["custom website creation", "agence web Paris", "refonte de site", "SEO technique", "landing page"],
    serviceType: "Website creation",
    blocks: [
      {
        kind: "lede",
        title: "In short",
        paragraphs: [
          "BoostAI Consulting builds custom websites: brochure sites, commercial sites, landing pages and platforms. Each site is designed for speed, SEO and conversion, with content structure readable by search engines and AI assistants.",
        ],
      },
      {
        kind: "cards",
        title: "Ce que nous livrons",
        items: [
          { title: "Sites vitrines et commerciaux", text: "A clear presentation of your offer, with contact or purchase flows." },
          { title: "Landing pages", text: "Targeted pages for a campaign or offer, measured and improvable." },
          { title: "Refonte de site", text: "New design and structure while preserving your existing rankings." },
          { title: "SEO technique et contenu", text: "Structure, metadata, structured data, speed and link architecture." },
          { title: "AI readability", text: "Structured content, direct answers and server-rendered pages so AI assistants can cite them." },
          { title: "Suivi et mesure", text: "Analytics, conversion tracking and iterations after launch." },
        ],
      },
      {
        kind: "cards",
        title: "Work",
        items: [
          { title: "Koacher", text: "Site commercial B2B avec CMS et SEO.", href: "/project/8", tag: "Webflow · CMS · SEO" },
          { title: "Kivaiakids", text: "Education platform.", href: "/project/6", tag: "Next.js · Supabase" },
          { title: "Blue Garden", text: "Site vitrine associatif.", href: "/project/5", tag: "Site vitrine" },
          { title: "Musiclinks Landing", text: "Connected landing page.", href: "/project/4", tag: "Landing page" },
        ],
      },
      method,
      {
        kind: "faq",
        title: "FAQ on website creation",
        items: [
          {
            q: "How much does a custom website cost?",
            a: "Price depends on page count, features and design level. After a conversation about your need, we propose a precise quote. There is no serious one-size price without scoping.",
          },
          {
            q: "Will my site rank well on Google?",
            a: "We put the technical foundations in place (structure, speed, markup, internal links). Rankings then also depend on your content and competition: nobody can honestly guarantee a position.",
          },
          {
            q: "Will my site be cited by ChatGPT or Perplexity?",
            a: "We structure content to make it easier to understand and cite (direct answers, markup, pages readable without JavaScript), but no citation is guaranteed.",
          },
          {
            q: "Can I edit the content myself?",
            a: "Yes, depending on the tool chosen: a CMS can be set up so you keep control.",
          },
        ],
      },
      relatedServices("/services/sites-web"),
    ],
    cta: {
      title: "Parlons de votre site",
      text: "Describe your activity and goals: we reply with first options.",
      intent: "projet",
    },
  },
  {
    path: "/services/intelligence-artificielle",
    kind: "service",
    name: "IA, agents et automatisations",
    title: "Agents IA et automatisations pour entreprises | BoostAI",
    description:
      "AI agents, assistants and process automation for businesses: document extraction, reporting, email, invoicing. Cloud or on-prem AI depending on your data.",
    h1: "Intelligence artificielle, agents et automatisations",
    eyebrow: "Services · IA",
    intro:
      "Assistants, agents and workflows that take over repetitive work: reading documents, producing reports, sending messages, feeding your tools.",
    facts: [
      ["Types de projets", "Agents, extraction documentaire, automatisation de processus"],
      ["Deployment", "Cloud or on-prem AI depending on data sensitivity"],
      ["Approche", "One precise process to automate, with guardrails"],
      ["Based in", "Paris"],
    ],
    breadcrumb: [HOME, SERVICES, { label: "IA et agents", href: "/services/intelligence-artificielle" }],
    updated: UPDATED,
    keywords: ["agents IA", "automatisation IA", "agence IA", "extraction de documents OCR", "automated workflow"],
    serviceType: "Agents IA et automatisations",
    blocks: [
      {
        kind: "lede",
        title: "In short",
        paragraphs: [
          "BoostAI Consulting designs AI agents and automation: one precise process is identified, automated with language models and tools wired to your systems, then measured. When data is sensitive, we steer toward on-prem AI installed at your site rather than a cloud service.",
        ],
      },
      {
        kind: "cards",
        title: "Ce que nous mettons en place",
        items: [
          { title: "Extraction documentaire", text: "Read PDFs, invoices or forms and extract structured data, for example into a spreadsheet." },
          { title: "Automatisation de processus", text: "Questionnaires, notifications, suivi de statuts, paiements : un parcours complet sans ressaisie." },
          { title: "Agents et reporting", text: "Agents that collect information from your tools and produce regular reports." },
          { title: "Assistants internes", text: "An assistant that answers from your documents, with cited sources." },
          { title: "Commerce agentique", text: "Rendre votre catalogue lisible et achetable par les agents IA.", href: "/fr/agentic-commerce" },
          { title: "Private on-prem AI", text: "When data must not leave: an assistant on your own server.", href: IA_LOCALE_PATH },
        ],
      },
      {
        kind: "cards",
        title: "Work",
        items: [
          { title: "Agent OCR", text: "Conversion de PDF en Excel avec GPT Vision.", href: "/agent/1", tag: "PDF vers Excel" },
          { title: "Reporting Notion", text: "Automated reporting agent.", href: "/agent/2", tag: "Notion" },
          { title: "AutoReach", text: "Instant email sending.", href: "/agent/3", tag: "E-mail" },
          { title: "Factur-X", text: "Compliant invoice generator.", href: "/agent/4", tag: "Facturation" },
          { title: "Fast Consulting", text: "Automation of administrative steps, from entry to payment.", href: "/project/7", tag: "Next.js · Supabase · Stripe" },
          { title: "Avenirea", text: "Personalised summary generated via GPT-4.", href: "/project/1", tag: "GPT-4" },
        ],
      },
      {
        kind: "callout",
        title: "IA dans le cloud ou IA locale ?",
        paragraphs: [
          "For low-sensitivity data, an API model is often the simplest and strongest option. For confidential documents (client files, industrial know-how), on-prem AI avoids exposing that data to an external service. We help you choose, including saying no to on-prem AI when it is not justified.",
        ],
      },
      {
        kind: "faq",
        title: "FAQ sur les agents IA et l'automatisation",
        items: [
          {
            q: "Quels processus peut-on automatiser avec l'IA ?",
            a: "Repetitive tasks based on documents or messages, with clear rules: data extraction, sorting, template replies, reports, follow-ups. High-stakes decisions keep human control.",
          },
          {
            q: "L'IA fait-elle des erreurs ?",
            a: "Yes. So we design guardrails: human validation on sensitive steps, logging, quality measurement on real cases.",
          },
          {
            q: "Is my data sent to OpenAI or others?",
            a: "It depends on the architecture. We decide with you: a vendor API with contractual guarantees, or on-prem AI when data must stay with you.",
          },
          {
            q: "Where should we start?",
            a: "With one precise, measurable, high-volume process. A first agent delivered quickly gives concrete results before expanding scope.",
          },
        ],
      },
      relatedServices("/services/intelligence-artificielle"),
    ],
    cta: {
      title: "Quel processus automatiser ?",
      text: "Describe it in a few lines: we assess what can be automated and how.",
      intent: "agents",
    },
  },
];
