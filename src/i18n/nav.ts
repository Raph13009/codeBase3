import { IA_LOCALE_PATH } from "@/content/ia-locale";
import type { MainNavItem, NavLink } from "@/content/nav";
import type { Locale } from "./config";
import { getUi } from "./ui";

export function getMainNav(locale: Locale): MainNavItem[] {
  const n = getUi(locale).nav;
  return [
    { label: n.services, href: "/services", mega: "services" },
    { label: n.iaLocale, href: IA_LOCALE_PATH },
    { label: n.sectors, href: "/secteurs", mega: "secteurs" },
    { label: n.projects, href: "/realisations" },
    { label: n.blog, href: "/blog" },
    { label: n.studio, href: "/about" },
  ];
}

export function getServiceLinks(locale: Locale): NavLink[] {
  if (locale === "en") {
    return [
      { label: "Business software, SaaS and apps", href: "/services/developpement-logiciel", text: "Custom products, from idea to production" },
      { label: "Websites and digital platforms", href: "/services/sites-web", text: "Fast, searchable, built to convert" },
      { label: "AI, agents and automation", href: "/services/intelligence-artificielle", text: "Assistants and workflows on your processes" },
      { label: "Private, on-prem and sovereign AI", href: IA_LOCALE_PATH, text: "AI on your server, on your documents" },
    ];
  }
  return [
    { label: "Logiciels métier, SaaS et applications", href: "/services/developpement-logiciel", text: "Produits sur mesure, de l'idée à la production" },
    { label: "Sites web et plateformes", href: "/services/sites-web", text: "Rapides, référencés, pensés pour convertir" },
    { label: "IA, agents et automatisations", href: "/services/intelligence-artificielle", text: "Assistants et workflows sur vos processus" },
    { label: "IA locale, privée et souveraine", href: IA_LOCALE_PATH, text: "Une IA sur votre serveur, sur vos documents" },
  ];
}

export function getIaLinks(locale: Locale): NavLink[] {
  if (locale === "en") {
    return [
      { label: "On-prem AI installation for business", href: IA_LOCALE_PATH },
      { label: "Sovereign AI", href: `${IA_LOCALE_PATH}/ia-souveraine-entreprise` },
      { label: "NVIDIA AI server", href: `${IA_LOCALE_PATH}/serveur-ia-nvidia-entreprise` },
      { label: "Local LLM deployment", href: `${IA_LOCALE_PATH}/deploiement-llm-local` },
      { label: "Private ChatGPT alternative", href: `${IA_LOCALE_PATH}/alternative-privee-chatgpt` },
      { label: "On-premise AI in France", href: `${IA_LOCALE_PATH}/ia-on-premise-france` },
    ];
  }
  return [
    { label: "Installation d'IA locale en entreprise", href: IA_LOCALE_PATH },
    { label: "IA souveraine", href: `${IA_LOCALE_PATH}/ia-souveraine-entreprise` },
    { label: "Serveur IA NVIDIA", href: `${IA_LOCALE_PATH}/serveur-ia-nvidia-entreprise` },
    { label: "Déploiement d'un LLM local", href: `${IA_LOCALE_PATH}/deploiement-llm-local` },
    { label: "Alternative privée à ChatGPT", href: `${IA_LOCALE_PATH}/alternative-privee-chatgpt` },
    { label: "IA on-premise en France", href: `${IA_LOCALE_PATH}/ia-on-premise-france` },
  ];
}

export function getSectorLinks(locale: Locale): NavLink[] {
  if (locale === "en") {
    return [
      { label: "Law firms", href: "/secteurs/avocats", text: "Professional secrecy and client files" },
      { label: "Notaries", href: "/secteurs/notaires", text: "Deeds, estates, confidentiality" },
      { label: "Accountants", href: "/secteurs/experts-comptables", text: "Records, files, documentation" },
      { label: "Industry", href: "/secteurs/industrie", text: "Technical docs, isolated sites" },
    ];
  }
  return [
    { label: "Avocats", href: "/secteurs/avocats", text: "Secret professionnel et dossiers clients" },
    { label: "Notaires", href: "/secteurs/notaires", text: "Actes, successions, confidentialité" },
    { label: "Experts-comptables", href: "/secteurs/experts-comptables", text: "Pièces, dossiers, documentation" },
    { label: "Industrie", href: "/secteurs/industrie", text: "Documentation technique, sites isolés" },
  ];
}

export function getMenuPages(locale: Locale): NavLink[] {
  if (locale === "en") {
    return [
      { label: "AI commerce", href: "/agentic-commerce" },
      { label: "Convert a PDF", href: "/Convert" },
      { label: "Contact", href: "/contact" },
    ];
  }
  return [
    { label: "Commerce IA", href: "/agentic-commerce" },
    { label: "Convertir un PDF", href: "/Convert" },
    { label: "Contact", href: "/contact" },
  ];
}
