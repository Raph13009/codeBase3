import { IA_LOCALE_PATH } from "./ia-locale";
import type { Block, PageDef } from "./types";

/** /services hub and the three build-oriented service pages (the fourth, IA locale, is the landing). */

const UPDATED = "2026-12-05";
const HOME = { label: "Accueil", href: "/" };
const SERVICES = { label: "Services", href: "/services" };

const method: Block = {
  kind: "steps",
  id: "methode",
  title: "Une méthode courte et transparente",
  intro: "À chaque étape, vous savez ce qui est fait, ce qui arrive ensuite et pourquoi.",
  items: [
    { title: "Cadrer", text: "Atelier de lancement, audit de l'existant, objectifs mesurables. On écrit ce qu'on construit, pour qui, et comment on saura que ça marche." },
    { title: "Concevoir", text: "Parcours, maquettes et prototype cliquable : vous validez l'expérience avant la première ligne de code." },
    { title: "Développer", text: "Développement sur mesure, avec un lien de préproduction pour suivre l'avancement." },
    { title: "Déployer", text: "Mise en ligne, suivi des performances et itérations : le produit vit, on mesure, on ajuste." },
  ],
};

const relatedServices = (exclude: string): Block => ({
  kind: "related",
  title: "Nos autres expertises",
  links: [
    { label: "Développement logiciel", href: "/services/developpement-logiciel", text: "Logiciels métier, SaaS et applications sur mesure." },
    { label: "Sites web et plateformes", href: "/services/sites-web", text: "Sites rapides, référencés, pensés pour convertir." },
    { label: "IA, agents et automatisations", href: "/services/intelligence-artificielle", text: "Assistants et workflows qui suppriment les tâches répétitives." },
    { label: "IA locale, privée et souveraine", href: IA_LOCALE_PATH, text: "Une IA qui tourne chez vous, sur vos documents." },
    { label: "Toutes nos réalisations", href: "/realisations" },
  ].filter((l) => l.href !== exclude),
});

export const servicesHub: PageDef = {
  path: "/services",
  kind: "hub",
  name: "Services",
  title: "Services : logiciel, web, IA et IA locale | BoostAI",
  description:
    "Nos quatre expertises : logiciels métier, SaaS et applications ; sites web et plateformes ; IA, agents et automatisations ; installation d'IA locale, privée et souveraine.",
  h1: "Quatre expertises, une seule équipe",
  eyebrow: "Services",
  intro:
    "Du logiciel sur mesure à l'installation d'une IA dans vos locaux : stratégie, design, code et IA dans la même équipe, pour que rien ne se perde entre l'idée et la production.",
  facts: [
    ["Basée à", "Paris"],
    ["Expertises", "Logiciel, web, IA et agents, IA locale"],
    ["Méthode", "Cadrer, concevoir, développer, déployer"],
    ["Pour commencer", "Un échange gratuit sur votre projet"],
  ],
  breadcrumb: [HOME, SERVICES],
  updated: UPDATED,
  keywords: ["agence développement logiciel", "agence IA", "développement sur mesure", "IA locale"],
  blocks: [
    {
      kind: "cards",
      title: "Ce que nous construisons",
      items: [
        { title: "Logiciels métier, SaaS et applications", text: "Outils internes, produits SaaS, plateformes avec comptes, paiements et back-office.", href: "/services/developpement-logiciel", tag: "Développement" },
        { title: "Sites web et plateformes digitales", text: "Sites vitrines et commerciaux rapides, référencés sur Google et lisibles par les IA.", href: "/services/sites-web", tag: "Web" },
        { title: "IA, agents et automatisations", text: "Assistants, extraction documentaire, automatisation de processus.", href: "/services/intelligence-artificielle", tag: "IA" },
        { title: "IA locale, privée et souveraine", text: "Un assistant sur votre serveur, branché sur vos documents, sans qu'ils quittent l'entreprise.", href: IA_LOCALE_PATH, tag: "Nouveau" },
      ],
    },
    method,
    {
      kind: "related",
      title: "Par métier",
      links: [
        { label: "Avocats", href: "/secteurs/avocats", text: "IA privée pour cabinets." },
        { label: "Notaires", href: "/secteurs/notaires", text: "IA privée pour études." },
        { label: "Experts-comptables", href: "/secteurs/experts-comptables", text: "IA privée pour cabinets." },
        { label: "Industrie", href: "/secteurs/industrie", text: "IA locale pour sites industriels." },
      ],
    },
  ],
  cta: {
    title: "Un projet en tête ?",
    text: "Quelques lignes suffisent. Nous revenons avec des premières pistes concrètes.",
    intent: "projet",
  },
};

export const servicePages: PageDef[] = [
  {
    path: "/services/developpement-logiciel",
    kind: "service",
    name: "Développement logiciel",
    title: "Développement de logiciels métier, SaaS et applications",
    description:
      "Agence de développement logiciel à Paris : logiciels métier, SaaS, applications web et mobiles, plateformes avec paiement. Du cadrage à la mise en production.",
    h1: "Développement de logiciels métier, SaaS et applications sur mesure",
    eyebrow: "Services · Développement",
    intro:
      "Des produits conçus et développés de bout en bout : comptes utilisateurs, paiements, back-office, temps réel, intégrations. De l'idée à la mise en ligne, dans une seule équipe.",
    facts: [
      ["Types de projets", "Logiciel métier, SaaS, plateforme, marketplace, application mobile-first"],
      ["Technologies", "TypeScript, React, Next.js, Supabase, Stripe"],
      ["Méthode", "Cadrer, concevoir, développer, déployer"],
      ["Basée à", "Paris"],
    ],
    breadcrumb: [HOME, SERVICES, { label: "Développement logiciel", href: "/services/developpement-logiciel" }],
    updated: UPDATED,
    keywords: ["développement logiciel sur mesure", "agence SaaS", "création d'application", "logiciel métier", "MVP"],
    serviceType: "Développement de logiciels sur mesure",
    blocks: [
      {
        kind: "lede",
        title: "En bref",
        paragraphs: [
          "BoostAI Consulting conçoit et développe des logiciels sur mesure : logiciels métier, produits SaaS, applications web et mobiles, plateformes et marketplaces. Chaque projet démarre par un cadrage qui fixe le périmètre et les objectifs mesurables, puis avance par livraisons visibles sur un lien de préproduction.",
        ],
      },
      {
        kind: "cards",
        title: "Ce que nous développons",
        items: [
          { title: "Logiciels métier", text: "Outils internes, back-offices, suivi de dossiers et de statuts, adaptés à vos processus plutôt que l'inverse." },
          { title: "Produits SaaS", text: "Comptes utilisateurs, abonnements et paiements, espaces clients, tableaux de bord." },
          { title: "Plateformes et marketplaces", text: "Mise en relation, réservation, messagerie, temps réel." },
          { title: "Applications mobile-first", text: "Applications web progressives pensées d'abord pour le téléphone." },
          { title: "Intégrations", text: "Branchement à vos outils et aux API de paiement, d'e-mail ou d'IA." },
          { title: "Reprise de l'existant", text: "Audit, correction et évolution d'un produit déjà en ligne." },
        ],
      },
      {
        kind: "cards",
        title: "Réalisations",
        intro: "Des produits en production, conçus et développés par l'équipe.",
        items: [
          { title: "Oenoboost", text: "Application e-learning avec carte interactive, quiz et abonnement premium.", href: "/project/10", tag: "TypeScript · Supabase · Stripe" },
          { title: "MyTable", text: "Plateforme de réservation avec temps réel et e-mails transactionnels.", href: "/project/9", tag: "Supabase Realtime · Resend" },
          { title: "Getlazo", text: "Marketplace de loyalty tests : plus de 1 000 tests réalisés en 6 mois.", href: "/project/3", tag: "Marketplace" },
          { title: "Musiclinks", text: "Marketplace mobile-first avec messagerie temps réel.", href: "/project/2", tag: "Next.js" },
          { title: "Avenirea", text: "MVP d'orientation intégrant GPT-4 et un déblocage payant.", href: "/project/1", tag: "Next.js · Stripe · GPT-4" },
        ],
      },
      method,
      {
        kind: "faq",
        title: "Questions fréquentes sur le développement sur mesure",
        items: [
          {
            q: "Combien coûte un logiciel sur mesure ?",
            a: "Cela dépend du périmètre : nombre de fonctionnalités, intégrations, niveau de finition. Après un cadrage, nous remettons un devis par lots, qui permet de démarrer par un MVP puis d'itérer. Aucun prix n'a de sens avant d'avoir cadré.",
          },
          {
            q: "Combien de temps prend un projet ?",
            a: "De quelques semaines pour un MVP bien délimité à plusieurs mois pour une plateforme complète. Le cadrage fixe le calendrier et les jalons.",
          },
          {
            q: "À qui appartient le code ?",
            a: "Les conditions de cession sont précisées dans le devis, de façon à ce que vous puissiez faire évoluer le produit avec qui vous voulez.",
          },
          {
            q: "Pouvez-vous reprendre un projet existant ?",
            a: "Oui, après un audit pour en évaluer la qualité, la sécurité et la maintenabilité.",
          },
        ],
      },
      relatedServices("/services/developpement-logiciel"),
    ],
    cta: {
      title: "Parlons de votre logiciel",
      text: "Décrivez votre besoin en quelques lignes : nous répondons avec des premières pistes et une proposition de cadrage.",
      intent: "projet",
    },
  },
  {
    path: "/services/sites-web",
    kind: "service",
    name: "Sites web",
    title: "Création de sites web et plateformes digitales | BoostAI",
    description:
      "Création de sites web sur mesure à Paris : sites vitrines et commerciaux rapides, référencement naturel (SEO) et lisibilité par les assistants IA. Performance et conversion.",
    h1: "Création de sites web et de plateformes digitales",
    eyebrow: "Services · Web",
    intro:
      "Des sites rapides, bien référencés et pensés pour convertir : de la vitrine à la plateforme commerciale, avec les fondations techniques qui comptent pour Google et pour les assistants IA.",
    facts: [
      ["Types de sites", "Vitrines, sites commerciaux, landing pages, plateformes"],
      ["Priorités", "Performance, SEO, accessibilité, conversion"],
      ["Technologies", "React, Next.js, Webflow selon le besoin"],
      ["Basée à", "Paris"],
    ],
    breadcrumb: [HOME, SERVICES, { label: "Sites web", href: "/services/sites-web" }],
    updated: UPDATED,
    keywords: ["création site web sur mesure", "agence web Paris", "refonte de site", "SEO technique", "landing page"],
    serviceType: "Création de sites web",
    blocks: [
      {
        kind: "lede",
        title: "En bref",
        paragraphs: [
          "BoostAI Consulting crée des sites web sur mesure : sites vitrines, sites commerciaux, landing pages et plateformes. Chaque site est pensé pour la vitesse, le référencement naturel et la conversion, avec une structure de contenu lisible par les moteurs de recherche comme par les assistants IA.",
        ],
      },
      {
        kind: "cards",
        title: "Ce que nous livrons",
        items: [
          { title: "Sites vitrines et commerciaux", text: "Une présentation claire de votre offre, avec parcours de contact ou d'achat." },
          { title: "Landing pages", text: "Pages ciblées pour une campagne ou une offre, mesurées et optimisables." },
          { title: "Refonte de site", text: "Nouveau design et nouvelle structure, en préservant votre référencement existant." },
          { title: "SEO technique et contenu", text: "Structure, métadonnées, données structurées, vitesse et architecture de liens." },
          { title: "Lisibilité par les IA", text: "Contenu structuré, réponses directes et pages rendues côté serveur pour être citées par les assistants IA." },
          { title: "Suivi et mesure", text: "Analytics, suivi des conversions et itérations après la mise en ligne." },
        ],
      },
      {
        kind: "cards",
        title: "Réalisations",
        items: [
          { title: "Koacher", text: "Site commercial B2B avec CMS et SEO.", href: "/project/8", tag: "Webflow · CMS · SEO" },
          { title: "Kivaiakids", text: "Plateforme éducative.", href: "/project/6", tag: "Next.js · Supabase" },
          { title: "Blue Garden", text: "Site vitrine associatif.", href: "/project/5", tag: "Site vitrine" },
          { title: "Musiclinks Landing", text: "Landing page connectée.", href: "/project/4", tag: "Landing page" },
        ],
      },
      method,
      {
        kind: "faq",
        title: "Questions fréquentes sur la création de site",
        items: [
          {
            q: "Combien coûte un site web sur mesure ?",
            a: "Le prix dépend du nombre de pages, des fonctionnalités et du niveau de design. Après un échange sur votre besoin, nous proposons un devis précis. Il n'y a pas de tarif unique sérieux sans cadrage.",
          },
          {
            q: "Mon site sera-t-il bien référencé sur Google ?",
            a: "Nous posons les fondations techniques (structure, vitesse, balisage, maillage). Le référencement dépend ensuite aussi de votre contenu et de votre concurrence : personne ne peut honnêtement garantir une position.",
          },
          {
            q: "Mon site sera-t-il cité par ChatGPT ou Perplexity ?",
            a: "Nous structurons le contenu pour faciliter sa compréhension et sa citation (réponses directes, balisage, pages lisibles sans JavaScript), mais aucune citation n'est garantie.",
          },
          {
            q: "Puis-je modifier le contenu moi-même ?",
            a: "Oui, selon l'outil retenu : un CMS peut être mis en place pour que vous gardiez la main.",
          },
        ],
      },
      relatedServices("/services/sites-web"),
    ],
    cta: {
      title: "Parlons de votre site",
      text: "Décrivez votre activité et vos objectifs : nous répondons avec des premières pistes.",
      intent: "projet",
    },
  },
  {
    path: "/services/intelligence-artificielle",
    kind: "service",
    name: "IA, agents et automatisations",
    title: "Agents IA et automatisations pour entreprises | BoostAI",
    description:
      "Agents IA, assistants et automatisations de processus pour entreprises : extraction documentaire, reporting, e-mails, facturation. IA cloud ou locale selon vos données.",
    h1: "Intelligence artificielle, agents et automatisations",
    eyebrow: "Services · IA",
    intro:
      "Assistants, agents et workflows qui prennent en charge les tâches répétitives : lire des documents, produire des rapports, envoyer des messages, alimenter vos outils.",
    facts: [
      ["Types de projets", "Agents, extraction documentaire, automatisation de processus"],
      ["Déploiement", "IA cloud ou IA locale selon la sensibilité des données"],
      ["Approche", "Un processus précis à automatiser, avec des garde-fous"],
      ["Basée à", "Paris"],
    ],
    breadcrumb: [HOME, SERVICES, { label: "IA et agents", href: "/services/intelligence-artificielle" }],
    updated: UPDATED,
    keywords: ["agents IA", "automatisation IA", "agence IA", "extraction de documents OCR", "workflow automatisé"],
    serviceType: "Agents IA et automatisations",
    blocks: [
      {
        kind: "lede",
        title: "En bref",
        paragraphs: [
          "BoostAI Consulting conçoit des agents IA et des automatisations : un processus précis est identifié, automatisé avec des modèles de langage et des outils branchés sur vos systèmes, puis mesuré. Quand les données sont sensibles, nous orientons vers une IA locale installée chez vous plutôt que vers un service cloud.",
        ],
      },
      {
        kind: "cards",
        title: "Ce que nous mettons en place",
        items: [
          { title: "Extraction documentaire", text: "Lire des PDF, factures ou formulaires et en tirer des données structurées, par exemple vers un tableur." },
          { title: "Automatisation de processus", text: "Questionnaires, notifications, suivi de statuts, paiements : un parcours complet sans ressaisie." },
          { title: "Agents et reporting", text: "Des agents qui collectent des informations dans vos outils et produisent des rapports réguliers." },
          { title: "Assistants internes", text: "Un assistant qui répond à partir de vos documents, avec sources citées." },
          { title: "Commerce agentique", text: "Rendre votre catalogue lisible et achetable par les agents IA.", href: "/fr/agentic-commerce" },
          { title: "IA locale et privée", text: "Quand les données ne doivent pas sortir : un assistant sur votre propre serveur.", href: IA_LOCALE_PATH },
        ],
      },
      {
        kind: "cards",
        title: "Réalisations",
        items: [
          { title: "Agent OCR", text: "Conversion de PDF en Excel avec GPT Vision.", href: "/agent/1", tag: "PDF vers Excel" },
          { title: "Reporting Notion", text: "Agent de reporting automatisé.", href: "/agent/2", tag: "Notion" },
          { title: "AutoReach", text: "Envoi d'e-mails instantané.", href: "/agent/3", tag: "E-mail" },
          { title: "Factur-X", text: "Générateur de factures conformes.", href: "/agent/4", tag: "Facturation" },
          { title: "Fast Consulting", text: "Automatisation de démarches administratives, de la saisie au paiement.", href: "/project/7", tag: "Next.js · Supabase · Stripe" },
          { title: "Avenirea", text: "Synthèse personnalisée générée via GPT-4.", href: "/project/1", tag: "GPT-4" },
        ],
      },
      {
        kind: "callout",
        title: "IA dans le cloud ou IA locale ?",
        paragraphs: [
          "Pour des données peu sensibles, un modèle accessible par API est souvent le plus simple et le plus performant. Pour des documents confidentiels (dossiers clients, savoir-faire industriel), une IA locale évite d'exposer ces données à un service externe. Nous vous aidons à choisir, y compris à renoncer à l'IA locale quand elle n'est pas justifiée.",
        ],
      },
      {
        kind: "faq",
        title: "Questions fréquentes sur les agents IA et l'automatisation",
        items: [
          {
            q: "Quels processus peut-on automatiser avec l'IA ?",
            a: "Les tâches répétitives, fondées sur des documents ou des messages, avec des règles claires : extraction de données, tri, réponses types, rapports, relances. Les décisions engageantes gardent un contrôle humain.",
          },
          {
            q: "L'IA fait-elle des erreurs ?",
            a: "Oui. Nous concevons donc des garde-fous : validation humaine aux étapes sensibles, journalisation, mesure de la qualité sur des cas réels.",
          },
          {
            q: "Mes données sont-elles envoyées à OpenAI ou à d'autres ?",
            a: "Selon l'architecture choisie. Nous le décidons avec vous : API de fournisseur avec garanties contractuelles, ou IA locale quand les données doivent rester chez vous.",
          },
          {
            q: "Par où commencer ?",
            a: "Par un processus précis, mesurable et à fort volume. Un premier agent livré rapidement donne des résultats concrets avant d'étendre le périmètre.",
          },
        ],
      },
      relatedServices("/services/intelligence-artificielle"),
    ],
    cta: {
      title: "Quel processus automatiser ?",
      text: "Décrivez-le en quelques lignes : nous évaluons ce qui est automatisable et comment.",
      intent: "agents",
    },
  },
];
