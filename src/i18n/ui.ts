import type { Locale } from "./config";

export type UiDict = {
  skipToContent: string;
  nav: {
    services: string;
    iaLocale: string;
    sectors: string;
    projects: string;
    blog: string;
    studio: string;
  };
  mega: {
    servicesTitle: string;
    sectorsTitle: string;
    iaSideTitle: string;
    sectorsSideTitle: string;
    installIa: string;
    privateChatgpt: string;
    nvidiaServer: string;
    onPremise: string;
  };
  cta: {
    startProject: string;
    freeDiagnostic: string;
    openMenu: string;
    closeMenu: string;
  };
  footer: {
    blurb: string;
    services: string;
    iaLocale: string;
    sectors: string;
    studio: string;
    privacy: string;
    legal: string;
    rights: string;
  };
  curtain: {
    home: string;
    services: string;
    iaLocale: string;
    sectors: string;
    projects: string;
    studio: string;
    blog: string;
    contact: string;
    convert: string;
    privacy: string;
    commerce: string;
  };
  lang: {
    fr: string;
    en: string;
    switchTo: string;
  };
  blog: {
    eyebrow: string;
    title: string;
    titleSerif: string;
    lede: string;
    search: string;
    all: string;
    featured: string;
    latest: string;
    results: string;
    emptyNone: string;
    emptyNoneText: string;
    emptyFilter: string;
    emptyFilterText: string;
    clearFilters: string;
    prev: string;
    next: string;
    ctaKicker: string;
    ctaTitle: string;
    ctaTitleSerif: string;
    ctaText: string;
    diagnostic: string;
    talkProject: string;
    seeServices: string;
    draft: string;
    toc: string;
    faq: string;
    sources: string;
    nextLabel: string;
    realizations: string;
    relatedKicker: string;
    relatedTitle: string;
    frOnlyBanner: string;
    minRead: string;
    updated: string;
  };
  form: {
    // kept minimal; LeadForm has its own copy — we override via ui where needed
  };
};

const fr: UiDict = {
  skipToContent: "Aller au contenu",
  nav: {
    services: "Services",
    iaLocale: "IA locale",
    sectors: "Secteurs",
    projects: "Projets",
    blog: "Blog",
    studio: "Studio",
  },
  mega: {
    servicesTitle: "Nos expertises",
    sectorsTitle: "Par métier",
    iaSideTitle: "IA locale, privée et souveraine",
    sectorsSideTitle: "Pour aller plus loin",
    installIa: "Installation d'IA locale",
    privateChatgpt: "Alternative privée à ChatGPT",
    nvidiaServer: "Serveur IA NVIDIA",
    onPremise: "IA on-premise en France",
  },
  cta: {
    startProject: "Démarrer un projet",
    freeDiagnostic: "Diagnostic gratuit",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
  footer: {
    blurb:
      "Agence de développement logiciel et d'intelligence artificielle à Paris : logiciels, sites, agents IA et IA locale.",
    services: "Services",
    iaLocale: "IA locale",
    sectors: "Secteurs",
    studio: "Studio",
    privacy: "Confidentialité",
    legal: "Mentions légales",
    rights: "Tous droits réservés",
  },
  curtain: {
    home: "Accueil",
    services: "Services",
    iaLocale: "IA locale",
    sectors: "Secteurs",
    projects: "Réalisations",
    studio: "Studio",
    blog: "Blog",
    contact: "Contact",
    convert: "PDF → Excel",
    privacy: "Confidentialité",
    commerce: "Commerce IA",
  },
  lang: { fr: "FR", en: "EN", switchTo: "Changer de langue" },
  blog: {
    eyebrow: "Le blog",
    title: "L'IA et le logiciel,",
    titleSerif: "vus du terrain",
    lede: "Des analyses sourcées sur l'IA locale et souveraine, les serveurs IA, le développement logiciel et l'automatisation. Écrites pour celles et ceux qui décident.",
    search: "Rechercher un article",
    all: "Tous",
    featured: "À la une",
    latest: "Derniers articles",
    results: "Résultats",
    emptyNone: "Les premiers articles arrivent.",
    emptyNoneText: "En attendant, parlez-nous de votre projet : nous répondons sous 24 h.",
    emptyFilter: "Aucun article ne correspond.",
    emptyFilterText: "Essayez un autre mot ou retirez le filtre.",
    clearFilters: "Voir tous les articles",
    prev: "Précédent",
    next: "Suivant",
    ctaKicker: "Passer à l'action",
    ctaTitle: "Un projet d'IA ou de",
    ctaTitleSerif: "logiciel ?",
    ctaText: "Un diagnostic gratuit pour savoir ce qui est réaliste, par où commencer et ce que cela coûte.",
    diagnostic: "Réserver un diagnostic gratuit",
    talkProject: "Parler de mon projet",
    seeServices: "Voir nos services",
    draft: "Brouillon",
    toc: "Sommaire",
    faq: "Questions fréquentes",
    sources: "Sources",
    nextLabel: "Pour aller plus loin",
    realizations: "Nos réalisations",
    relatedKicker: "À lire aussi",
    relatedTitle: "Articles similaires",
    frOnlyBanner: "Cet article est rédigé en français.",
    minRead: "min de lecture",
    updated: "Mis à jour le",
  },
  form: {},
};

const en: UiDict = {
  skipToContent: "Skip to content",
  nav: {
    services: "Services",
    iaLocale: "On-prem AI",
    sectors: "Industries",
    projects: "Work",
    blog: "Blog",
    studio: "Studio",
  },
  mega: {
    servicesTitle: "What we build",
    sectorsTitle: "By industry",
    iaSideTitle: "Private, on-prem and sovereign AI",
    sectorsSideTitle: "Go further",
    installIa: "On-prem AI installation",
    privateChatgpt: "Private ChatGPT alternative",
    nvidiaServer: "NVIDIA AI server",
    onPremise: "On-premise AI in France",
  },
  cta: {
    startProject: "Start a project",
    freeDiagnostic: "Free diagnostic",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  footer: {
    blurb:
      "Software and AI agency in Paris: custom software, websites, AI agents and private on-prem AI.",
    services: "Services",
    iaLocale: "On-prem AI",
    sectors: "Industries",
    studio: "Studio",
    privacy: "Privacy",
    legal: "Legal notice",
    rights: "All rights reserved",
  },
  curtain: {
    home: "Home",
    services: "Services",
    iaLocale: "On-prem AI",
    sectors: "Industries",
    projects: "Work",
    studio: "Studio",
    blog: "Blog",
    contact: "Contact",
    convert: "PDF → Excel",
    privacy: "Privacy",
    commerce: "AI commerce",
  },
  lang: { fr: "FR", en: "EN", switchTo: "Switch language" },
  blog: {
    eyebrow: "Blog",
    title: "AI and software,",
    titleSerif: "from the field",
    lede: "Sourced analysis on private AI, AI servers, software development and automation — written for people who decide.",
    search: "Search articles",
    all: "All",
    featured: "Featured",
    latest: "Latest",
    results: "Results",
    emptyNone: "First articles are on the way.",
    emptyNoneText: "Meanwhile, tell us about your project — we reply within 24 hours.",
    emptyFilter: "No matching articles.",
    emptyFilterText: "Try another word or clear the filter.",
    clearFilters: "View all articles",
    prev: "Previous",
    next: "Next",
    ctaKicker: "Take action",
    ctaTitle: "An AI or",
    ctaTitleSerif: "software project?",
    ctaText: "A free diagnostic to see what is realistic, where to start, and what it costs.",
    diagnostic: "Book a free diagnostic",
    talkProject: "Talk about my project",
    seeServices: "See our services",
    draft: "Draft",
    toc: "Contents",
    faq: "FAQ",
    sources: "Sources",
    nextLabel: "Go further",
    realizations: "Our work",
    relatedKicker: "Keep reading",
    relatedTitle: "Related articles",
    frOnlyBanner: "This article is written in French.",
    minRead: "min read",
    updated: "Updated",
  },
  form: {},
};

const dicts: Record<Locale, UiDict> = { fr, en };

export function getUi(locale: Locale): UiDict {
  return dicts[locale] ?? fr;
}
