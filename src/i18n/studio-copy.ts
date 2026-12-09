import type { Locale } from "./config";

export const STEPS_EN = [
  {
    word: "Scope",
    label: "Diagnostic",
    text: "Kickoff workshop, audit of what exists and measurable goals. We write in black and white what we build, for whom, and how we will know it works.",
    tags: ["Workshop", "Audit", "Brief"],
  },
  {
    word: "Design",
    label: "Design",
    text: "Flows, mockups and a clickable prototype. You validate the experience before the first line of code.",
    tags: ["UX", "UI", "Prototype"],
  },
  {
    word: "Build",
    label: "Production",
    text: "Front, back, payments and AI integrations, built custom. You follow progress on a staging link.",
    tags: ["React", "Supabase", "AI"],
  },
  {
    word: "Ship",
    label: "Launch",
    text: "Go-live, performance tracking and iterations. The product lives: we measure, adjust and evolve it.",
    tags: ["Go-live", "Analytics", "Iterations"],
  },
] as const;

export const IA_STEPS_EN = [
  {
    n: "01",
    title: "Audit and scoping",
    deliverable: "Scoping note: prioritised use cases, data perimeter, target architecture.",
  },
  {
    n: "02",
    title: "GPU server sizing",
    deliverable: "Sizing pack: models, VRAM, GPU, memory, storage, power, cooling.",
  },
  {
    n: "03",
    title: "Install and secure",
    deliverable: "Operational server, documented ops and recovery procedures.",
  },
  {
    n: "04",
    title: "Document integration",
    deliverable: "Indexed document base, relevance tests on your real questions.",
  },
  {
    n: "05",
    title: "Training and adoption",
    deliverable: "Trained teams, user guide, usage policy draft to adapt.",
  },
  {
    n: "06",
    title: "Maintenance and evolution",
    deliverable: "Monthly package, with a regular improvement review.",
  },
] as const;

export const PROJECT_TYPES_EN = ["Website", "MVP / SaaS", "AI agent", "Agentic commerce", "Other"];
export const BUDGETS_EN = ["< €5k", "€5 – 15k", "€15 – 40k", "€40k+", "To define"];

export type HomeChrome = {
  eyebrow: string;
  h1Before: string;
  h1Serif: string;
  lede: string;
  ctaDiagnostic: string;
  ctaProject: string;
  reassure: string;
  trust: string;
  pillarsKicker: string;
  pillarsTitle: string;
  pillarsTitleSerif: string;
  pillarsIntro: string;
  iaKicker: string;
  iaTitle: string;
  iaTitleSerif: string;
  iaText: string;
  iaCta: string;
  iaTag: string;
  workKicker: string;
  workTitle: string;
  workTitleSerif: string;
  workIntro: string;
  workAll: string;
  methodKicker: string;
  methodTitle: string;
  methodTitleSerif: string;
  methodIntro: string;
  quote: string;
  quoteRole: string;
  faqTitle: string;
  contactTitle: string;
  contactText: string;
  playbookRelated: string;
};

const homeFr: HomeChrome = {
  eyebrow: "Agence de développement logiciel et d'IA · Paris",
  h1Before: "Du logiciel sur mesure à l'IA ",
  h1Serif: "qui reste chez vous.",
  lede: "BoostAI Consulting conçoit vos logiciels, vos sites et vos agents IA, et installe des IA locales, privées et souveraines dans votre entreprise.",
  ctaDiagnostic: "Réserver un diagnostic IA gratuit",
  ctaProject: "Démarrer un projet",
  reassure: "Réponse sous 24 h. Sans engagement.",
  trust: "Ils nous ont fait confiance",
  pillarsKicker: "Expertises",
  pillarsTitle: "Quatre expertises, ",
  pillarsTitleSerif: "une seule équipe.",
  pillarsIntro: "Stratégie, design, code et IA au même endroit : rien ne se perd entre l'idée et la production.",
  iaKicker: "IA locale",
  iaTitle: "Une IA sur vos documents, ",
  iaTitleSerif: "sans qu'ils sortent.",
  iaText:
    "Pour les cabinets d'avocats, les notaires, les experts-comptables et les industriels : un assistant installé sur un serveur que vous maîtrisez. Nous auditons, dimensionnons le serveur GPU, installons, connectons vos documents, formons vos équipes et assurons la maintenance.",
  iaCta: "Découvrir l'offre IA locale",
  iaTag: "IA privée",
  workKicker: "Réalisations",
  workTitle: "Livré, ",
  workTitleSerif: "pas promis.",
  workIntro: "Des produits en production, conçus et développés de bout en bout par l'équipe.",
  workAll: "Toutes les réalisations",
  methodKicker: "Méthode",
  methodTitle: "Du brief à la prod, ",
  methodTitleSerif: "sans zone grise.",
  methodIntro: "À chaque étape, vous savez ce qui est fait, ce qui arrive ensuite et pourquoi.",
  quote:
    "BoostAI a su comprendre notre besoin très rapidement et livrer une solution propre, efficace et parfaitement fonctionnelle. Une collaboration fluide du début à la fin.",
  quoteRole: "Fondateur de MyTable",
  faqTitle: "Questions fréquentes",
  contactTitle: "Parlons de votre projet.",
  contactText:
    "Un logiciel, un site, un agent ou une IA locale : décrivez votre besoin. Nous revenons avec des premières pistes concrètes.",
  playbookRelated: "Nos prestations en détail",
};

const homeEn: HomeChrome = {
  eyebrow: "Software development and AI agency · Paris",
  h1Before: "From custom software to AI ",
  h1Serif: "that stays with you.",
  lede: "BoostAI Consulting designs your software, sites and AI agents, and installs private, on-prem and sovereign AI in your company.",
  ctaDiagnostic: "Book a free AI diagnostic",
  ctaProject: "Start a project",
  reassure: "Reply within 24 hours. No commitment.",
  trust: "Trusted by",
  pillarsKicker: "Expertise",
  pillarsTitle: "Four expertise areas, ",
  pillarsTitleSerif: "one team.",
  pillarsIntro: "Strategy, design, code and AI in one place: nothing is lost between idea and production.",
  iaKicker: "On-prem AI",
  iaTitle: "AI on your documents, ",
  iaTitleSerif: "without them leaving.",
  iaText:
    "For law firms, notaries, accountants and industrials: an assistant installed on a server you control. We audit, size the GPU server, install, connect your documents, train your teams and handle maintenance.",
  iaCta: "Discover the on-prem AI offer",
  iaTag: "Private AI",
  workKicker: "Work",
  workTitle: "Shipped, ",
  workTitleSerif: "not promised.",
  workIntro: "Products in production, designed and built end to end by the team.",
  workAll: "All our work",
  methodKicker: "Method",
  methodTitle: "From brief to prod, ",
  methodTitleSerif: "no grey area.",
  methodIntro: "At every step you know what is done, what comes next, and why.",
  quote:
    "BoostAI understood our need very quickly and delivered a clean, effective, fully working solution. A smooth collaboration from start to finish.",
  quoteRole: "Founder of MyTable",
  faqTitle: "FAQ",
  contactTitle: "Let's talk about your project.",
  contactText:
    "Software, a site, an agent or on-prem AI: describe your need. We come back with concrete first options.",
  playbookRelated: "Our services in detail",
};

export function getHomeChrome(locale: Locale): HomeChrome {
  return locale === "en" ? homeEn : homeFr;
}

export const aboutCopy = {
  fr: {
    metaTitle: "À propos | BoostAI Consulting",
    metaDesc: "Raphaël et un réseau de développeurs passionnés : BoostAI est un studio tech & IA pour PME et startups.",
    label: "(Le studio)",
    line1: "Humain",
    line2: "avant tout.",
    title: "BoostAI, c'est avant tout une histoire humaine",
    foot: "Studio tech & IA · Fondé par Raphaël L.",
    hero:
      "Derrière BoostAI, Raphaël et un réseau de développeurs passionnés. Une petite équipe, un seul interlocuteur, et une obsession : des produits qui ressemblent à leurs clients.",
    photoAria: "Raphaël au travail",
    photoAlt: "Raphaël, fondateur de BoostAI, à son bureau devant son code",
    photoCap: "Raphaël L., fondateur",
    photoRole: "Expert web & IA",
    storySide: "(Comment tout a commencé)",
    storyTitle: "Comment tout a commencé",
    storyLead:
      "J'ai commencé à coder en 2019, après avoir passé cinq jours à galérer sur le site d'assurance Ameli, qui buggait sans arrêt. Perdre autant de temps juste pour déposer un PDF m'a tellement énervé que je me suis dit : « je vais le refaire et leur envoyer ».",
    storyP1:
      "Depuis ce jour, je n'ai jamais lâché. Quand j'ai découvert les outils no-code et vibe code, j'ai compris qu'on pouvait créer vite, bien et sans se perdre dans la complexité.",
    storyP2:
      "Aujourd'hui, je construis BoostAI pour aider les entreprises à avancer sans perdre de temps. Ce qui me motive ? L'automatisation, l'IA, et cette idée simple : chaque projet que je livre doit vraiment ressembler à son client.",
    principlesLabel: "Ce qui nous guide",
    principlesTitle: "Quatre",
    principlesSerif: "principes",
    principles: [
      { word: "Vite", text: "Créer vite, bien, sans se perdre dans la complexité. Le MVP d'Avenirea a été livré en quatre jours, paiement compris." },
      { word: "Sur mesure", text: "Chaque projet doit vraiment ressembler à son client : pas de modèle plaqué, un produit pensé pour votre métier." },
      { word: "Un seul interlocuteur", text: "Du premier appel à la mise en ligne, vous savez toujours qui fait quoi. Rien ne se perd entre la maquette et la production." },
      { word: "Mesurable", text: "Des objectifs écrits noir sur blanc, puis un produit qu'on mesure, qu'on ajuste et qu'on fait évoluer après le lancement." },
    ],
    stats: [
      { value: "1", text: "interlocuteur, du premier appel à la mise en ligne" },
      { value: "3", text: "expertises reliées : web, produit et IA" },
      { value: "4", text: "jours pour livrer le MVP complet d'Avenirea" },
    ],
    netTitle1: "Un réseau,",
    netTitle2: "pas une usine.",
    netText:
      "Raphaël travaille avec un réseau de développeurs passionnés, toujours à la pointe et ouverts aux nouvelles idées. Chaque projet mobilise les bons profils (design, développement, IA) sans couche intermédiaire entre vous et ceux qui construisent.",
    methodLink: "Notre méthode",
    workLink: "Nos réalisations",
    cta1: "On en",
    cta2: "parle ?",
  },
  en: {
    metaTitle: "About | BoostAI Consulting",
    metaDesc: "Raphaël and a network of passionate developers: BoostAI is a tech & AI studio for SMEs and startups.",
    label: "(The studio)",
    line1: "Human",
    line2: "first.",
    title: "BoostAI is, above all, a human story",
    foot: "Tech & AI studio · Founded by Raphaël L.",
    hero:
      "Behind BoostAI, Raphaël and a network of passionate developers. A small team, one point of contact, and one obsession: products that look like their clients.",
    photoAria: "Raphaël at work",
    photoAlt: "Raphaël, founder of BoostAI, at his desk in front of his code",
    photoCap: "Raphaël L., founder",
    photoRole: "Web & AI expert",
    storySide: "(How it started)",
    storyTitle: "How it started",
    storyLead:
      "I started coding in 2019 after spending five days fighting with the Ameli insurance site, which kept breaking. Losing that much time just to upload a PDF annoyed me so much I thought: “I'll rebuild it and send it to them.”",
    storyP1:
      "From that day I never stopped. When I discovered no-code and vibe-coding tools, I realised you could create fast, well, without getting lost in complexity.",
    storyP2:
      "Today I build BoostAI to help companies move forward without wasting time. What drives me? Automation, AI, and a simple idea: every project I ship must truly look like its client.",
    principlesLabel: "What guides us",
    principlesTitle: "Four",
    principlesSerif: "principles",
    principles: [
      { word: "Fast", text: "Build fast, well, without drowning in complexity. Avenirea's MVP shipped in four days, payments included." },
      { word: "Bespoke", text: "Every project must truly look like its client: no pasted template, a product shaped for your craft." },
      { word: "One contact", text: "From the first call to go-live, you always know who does what. Nothing is lost between mockup and production." },
      { word: "Measurable", text: "Goals written in black and white, then a product we measure, adjust and evolve after launch." },
    ],
    stats: [
      { value: "1", text: "point of contact, from first call to go-live" },
      { value: "3", text: "linked expertise areas: web, product and AI" },
      { value: "4", text: "days to ship Avenirea's full MVP" },
    ],
    netTitle1: "A network,",
    netTitle2: "not a factory.",
    netText:
      "Raphaël works with a network of passionate developers, always current and open to new ideas. Each project brings the right profiles (design, development, AI) with no middle layer between you and the builders.",
    methodLink: "Our method",
    workLink: "Our work",
    cta1: "Shall we",
    cta2: "talk?",
  },
} as const;

export const contactCopy = {
  fr: {
    metaTitle: "Contactez-Nous | BoostAI Consulting - Consultation Gratuite IA",
    metaDesc:
      "Un site, un MVP, un agent IA ? Décrivez votre projet en quelques lignes : réponse sous 24 h avec des premières pistes concrètes.",
    keywords: "contact, consultation gratuite, développement web, MVP, agent IA, BoostAI Consulting",
    label: "(Contact)",
    line1: "Parlons",
    line2: "de votre projet.",
    title: "Contact : parlons de votre projet",
    badge: "Réponse sous 24 h",
    hero: "Un site, un MVP, un agent IA ? Quelques lignes suffisent : on vous répond sous 24 h avec des premières pistes concrètes.",
  },
  en: {
    metaTitle: "Contact us | BoostAI Consulting - Free AI consultation",
    metaDesc:
      "A site, an MVP, an AI agent? Describe your project in a few lines: reply within 24 hours with concrete first options.",
    keywords: "contact, free consultation, web development, MVP, AI agent, BoostAI Consulting",
    label: "(Contact)",
    line1: "Let's talk",
    line2: "about your project.",
    title: "Contact: let's talk about your project",
    badge: "Reply within 24 hours",
    hero: "A site, an MVP, an AI agent? A few lines are enough: we reply within 24 hours with concrete first options.",
  },
} as const;

export const realisationsCopy = {
  fr: {
    metaTitle: "Réalisations | BoostAI Consulting",
    metaDesc: "Sites, produits SaaS et agents IA livrés en production par BoostAI Consulting.",
    label: "(Réalisations)",
    line1: "Livré,",
    line2: "pas promis.",
    title: "Nos réalisations",
    filters: { tout: "Tout", web: "Produits web", agents: "Agents IA" },
    previewOf: "Aperçu de",
  },
  en: {
    metaTitle: "Work | BoostAI Consulting",
    metaDesc: "Websites, SaaS products and AI agents shipped to production by BoostAI Consulting.",
    label: "(Work)",
    line1: "Shipped,",
    line2: "not promised.",
    title: "Our work",
    filters: { tout: "All", web: "Web products", agents: "AI agents" },
    previewOf: "Preview of",
  },
} as const;

export const formCopy = {
  fr: {
    titles: ["Qui êtes-vous ?", "Votre projet", "En quelques mots"],
    nameErr: "Indiquez votre nom.",
    emailErr: "Cette adresse email ne semble pas valide.",
    typeErr: "Choisissez le type de projet.",
    nextSteps: [
      { title: "Réponse sous 24 h", text: "avec des premières pistes concrètes." },
      { title: "Un premier échange gratuit", text: "pour cadrer le besoin : objectifs, délais, budget." },
      { title: "Une proposition claire", text: "avec le périmètre, le planning et le budget." },
    ],
    name: "Nom",
    email: "Email",
    type: "Type de projet",
    budget: "Budget",
    message: "Message",
    next: "Continuer",
    back: "Retour",
    send: "Envoyer",
    sending: "Envoi…",
    done: "Message envoyé. Nous revenons vers vous sous 24 h.",
    error: "L'envoi a échoué. Réessayez ou écrivez-nous directement.",
    budgetUnset: "Non précisé",
  },
  en: {
    titles: ["Who are you?", "Your project", "In a few words"],
    nameErr: "Please enter your name.",
    emailErr: "This email address does not look valid.",
    typeErr: "Choose a project type.",
    nextSteps: [
      { title: "Reply within 24 hours", text: "with concrete first options." },
      { title: "A free first conversation", text: "to scope the need: goals, timeline, budget." },
      { title: "A clear proposal", text: "with perimeter, plan and budget." },
    ],
    name: "Name",
    email: "Email",
    type: "Project type",
    budget: "Budget",
    message: "Message",
    next: "Continue",
    back: "Back",
    send: "Send",
    sending: "Sending…",
    done: "Message sent. We will get back to you within 24 hours.",
    error: "Sending failed. Try again or email us directly.",
    budgetUnset: "Not specified",
  },
} as const;
