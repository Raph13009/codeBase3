import { IA_LOCALE_PATH } from "./ia-locale";

/** Navigation shared by the header (mega menu), the mobile menu and the footer. */

export type NavLink = { label: string; href: string; text?: string };

export const SERVICE_LINKS: NavLink[] = [
  { label: "Logiciels métier, SaaS et applications", href: "/services/developpement-logiciel", text: "Produits sur mesure, de l'idée à la production" },
  { label: "Sites web et plateformes", href: "/services/sites-web", text: "Rapides, référencés, pensés pour convertir" },
  { label: "IA, agents et automatisations", href: "/services/intelligence-artificielle", text: "Assistants et workflows sur vos processus" },
  { label: "IA locale, privée et souveraine", href: IA_LOCALE_PATH, text: "Une IA sur votre serveur, sur vos documents" },
];

export const IA_LINKS: NavLink[] = [
  { label: "Installation d'IA locale en entreprise", href: IA_LOCALE_PATH },
  { label: "IA souveraine", href: `${IA_LOCALE_PATH}/ia-souveraine-entreprise` },
  { label: "Serveur IA NVIDIA", href: `${IA_LOCALE_PATH}/serveur-ia-nvidia-entreprise` },
  { label: "Déploiement d'un LLM local", href: `${IA_LOCALE_PATH}/deploiement-llm-local` },
  { label: "Alternative privée à ChatGPT", href: `${IA_LOCALE_PATH}/alternative-privee-chatgpt` },
  { label: "IA on-premise en France", href: `${IA_LOCALE_PATH}/ia-on-premise-france` },
];

export const SECTOR_LINKS: NavLink[] = [
  { label: "Avocats", href: "/secteurs/avocats", text: "Secret professionnel et dossiers clients" },
  { label: "Notaires", href: "/secteurs/notaires", text: "Actes, successions, confidentialité" },
  { label: "Experts-comptables", href: "/secteurs/experts-comptables", text: "Pièces, dossiers, documentation" },
  { label: "Industrie", href: "/secteurs/industrie", text: "Documentation technique, sites isolés" },
];

export type MainNavItem =
  | { label: string; href: string; mega?: undefined }
  | { label: string; href: string; mega: "services" | "secteurs" };

export const MAIN_NAV: MainNavItem[] = [
  { label: "Services", href: "/services", mega: "services" },
  { label: "IA locale", href: IA_LOCALE_PATH },
  { label: "Secteurs", href: "/secteurs", mega: "secteurs" },
  { label: "Projets", href: "/realisations" },
  { label: "Blog", href: "/blog" },
  { label: "Studio", href: "/about" },
];

/** Secondary pages (mobile menu, footer). */
export const MENU_PAGES: NavLink[] = [
  { label: "Commerce IA", href: "/fr/agentic-commerce" },
  { label: "Convertir un PDF", href: "/Convert" },
  { label: "Contact", href: "/contact" },
];
