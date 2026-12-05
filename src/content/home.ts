import type { Faq } from "./types";

/** Homepage content. */

export const HOME_META = {
  title: "BoostAI Consulting | Développement logiciel, IA et IA locale",
  description:
    "Agence de développement logiciel et d'intelligence artificielle à Paris : logiciels sur mesure, sites web, agents IA et installation d'IA locale, privée et souveraine.",
};

export const HOME_PILLARS = [
  {
    n: "01",
    title: "Logiciels métier, SaaS et applications",
    text: "Des produits sur mesure : comptes, paiements, back-office, temps réel, intégrations.",
    tags: ["Logiciel métier", "SaaS", "Applications"],
    href: "/services/developpement-logiciel",
  },
  {
    n: "02",
    title: "Sites web et plateformes digitales",
    text: "Des sites rapides, référencés sur Google et lisibles par les assistants IA, pensés pour convertir.",
    tags: ["Sites", "SEO", "Plateformes"],
    href: "/services/sites-web",
  },
  {
    n: "03",
    title: "IA, agents et automatisations",
    text: "Des agents et workflows qui prennent en charge les tâches répétitives : documents, reporting, e-mails.",
    tags: ["Agents", "Automatisation", "Extraction"],
    href: "/services/intelligence-artificielle",
  },
  {
    n: "04",
    title: "IA locale, privée et souveraine",
    text: "Un assistant installé sur votre serveur et branché sur vos documents, sans qu'ils quittent l'entreprise.",
    tags: ["Serveur GPU", "Documents", "Formation"],
    href: "/services/ia-locale",
    badge: "Nouveau",
  },
] as const;

/** Real work shown on the homepage (ids match work.ts). */
export const HOME_WORK = [
  { type: "web", id: "10" },
  { type: "web", id: "9" },
  { type: "web", id: "1" },
  { type: "web", id: "3" },
  { type: "web", id: "8" },
  { type: "web", id: "7" },
] as const;

/** Names already shown on the previous site. */
export const HOME_CLIENTS = ["Codig", "Avenirea", "Blue Garden", "Autoreach", "Kivaia", "MyTable", "Koacher"];

export const HOME_FAQ: Faq[] = [
  {
    q: "Que fait BoostAI Consulting ?",
    a: "BoostAI Consulting est une agence parisienne de développement logiciel et d'intelligence artificielle. Elle conçoit des logiciels métier, des SaaS et des applications, des sites web et plateformes, des agents et automatisations IA, et installe des IA locales, privées et souveraines en entreprise.",
  },
  {
    q: "Installez-vous des IA locales en entreprise ?",
    a: "Oui : audit, dimensionnement du serveur GPU, installation, intégration documentaire, formation et maintenance. Cela concerne surtout les structures qui traitent des données confidentielles, comme les cabinets d'avocats, les notaires, les experts-comptables et les industriels.",
  },
  {
    q: "Combien coûte un projet ?",
    a: "Cela dépend du périmètre. Nous proposons un échange gratuit, puis un cadrage et un devis précis. Pour l'IA locale, le devis suit un diagnostic gratuit et sépare matériel et prestations.",
  },
  {
    q: "Avec qui travaillez-vous ?",
    a: "Des PME, des startups, des cabinets et des industriels. Parmi nos réalisations : Oenoboost, MyTable, Koacher, Kivaiakids, Avenirea, Musiclinks et Getlazo.",
  },
  {
    q: "Comment démarre un projet ?",
    a: "Par un échange sur votre besoin, puis un cadrage qui fixe le périmètre et les objectifs mesurables. Ensuite viennent la conception, le développement avec un lien de préproduction, et la mise en ligne.",
  },
];
