import type { Category } from "./blog-seo";

/** Keep in sync with scripts/blog/posts.mjs CATEGORIES. */
export const CATEGORIES: Category[] = [
  {
    id: "ia-souveraine",
    label: "IA souveraine",
    intent: "diagnostic",
    service: { label: "IA locale, privée et souveraine", href: "/services/ia-locale" },
  },
  {
    id: "developpement-logiciel",
    label: "Développement logiciel",
    intent: "projet",
    service: { label: "Logiciels métier, SaaS et applications", href: "/services/developpement-logiciel" },
  },
  {
    id: "automatisation",
    label: "Automatisation",
    intent: "agents",
    service: { label: "IA, agents et automatisations", href: "/services/intelligence-artificielle" },
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    intent: "diagnostic",
    service: { label: "Serveur IA NVIDIA en entreprise", href: "/services/ia-locale/serveur-ia-nvidia-entreprise" },
  },
  {
    id: "intelligence-artificielle",
    label: "Intelligence artificielle",
    intent: "agents",
    service: { label: "IA, agents et automatisations", href: "/services/intelligence-artificielle" },
  },
];
