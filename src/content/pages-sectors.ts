import { IA_COMPLIANCE, IA_LOCALE_PATH } from "./ia-locale";
import type { Block, Link, PageDef } from "./types";

/** /secteurs hub and one page per target profession. */

const UPDATED = "2026-12-05";
const HOME = { label: "Accueil", href: "/" };
const SECTEURS = { label: "Secteurs", href: "/secteurs" };

const others = (exclude: string): Block => ({
  kind: "related",
  title: "Autres ressources",
  links: (
    [
      { label: "Installation d'IA locale en entreprise", href: IA_LOCALE_PATH, text: "L'accompagnement complet, du diagnostic à la maintenance." },
      { label: "Serveur IA NVIDIA", href: `${IA_LOCALE_PATH}/serveur-ia-nvidia-entreprise`, text: "Dimensionner le matériel." },
      { label: "Alternative privée à ChatGPT", href: `${IA_LOCALE_PATH}/alternative-privee-chatgpt`, text: "Ce que l'on retrouve et ce que l'on perd." },
      { label: "IA pour cabinets d'avocats", href: "/secteurs/avocats" },
      { label: "IA pour notaires", href: "/secteurs/notaires" },
      { label: "IA pour experts-comptables", href: "/secteurs/experts-comptables" },
      { label: "IA pour industriels", href: "/secteurs/industrie" },
    ] as Link[]
  ).filter((l) => l.href !== exclude),
});

const framing = (profession: string, extra: string): Block => ({
  kind: "callout",
  title: "Cadre professionnel et RGPD",
  paragraphs: [
    `${extra} Une IA locale évite d'exposer ces données à un service externe ; elle ne remplace pas vos obligations propres.`,
    IA_COMPLIANCE[1],
    `Les règles de votre profession (${profession}) priment : nous recommandons de valider la charte d'usage avec vos instances et votre conseil. Nous ne délivrons ni certification ni avis juridique.`,
  ],
});

export const sectorsHub: PageDef = {
  path: "/secteurs",
  kind: "hub",
  name: "Secteurs",
  title: "IA privée par secteur : avocats, notaires, comptables",
  description:
    "IA locale et privée pour les professions réglementées et l'industrie : cabinets d'avocats, notaires, experts-comptables, industriels. Cas d'usage et accompagnement.",
  h1: "Une IA privée pour les métiers dont les données ne sortent pas",
  eyebrow: "Secteurs",
  intro:
    "Avocats, notaires, experts-comptables, industriels : des structures où la confidentialité est une obligation ou un avantage concurrentiel. Voici ce que l'IA locale leur apporte.",
  facts: [
    ["Point commun", "Des documents sensibles et un besoin de les exploiter plus vite"],
    ["Solution", "Une IA qui tourne sur votre serveur, branchée sur vos documents"],
    ["Pour démarrer", "Diagnostic gratuit"],
  ],
  breadcrumb: [HOME, SECTEURS],
  updated: UPDATED,
  keywords: ["IA privée professions réglementées", "IA locale cabinet", "IA confidentielle entreprise"],
  blocks: [
    {
      kind: "cards",
      title: "Quatre métiers, des enjeux voisins",
      items: [
        { title: "Cabinets d'avocats", text: "Dossiers, conclusions, consultations : le secret professionnel impose de maîtriser où vont les données.", href: "/secteurs/avocats", tag: "Secret professionnel" },
        { title: "Notaires", text: "Actes, successions, compromis : des documents denses et strictement confidentiels.", href: "/secteurs/notaires", tag: "Confidentialité" },
        { title: "Experts-comptables", text: "Des centaines de dossiers clients et des pièces hétérogènes à exploiter.", href: "/secteurs/experts-comptables", tag: "Secret professionnel" },
        { title: "Industriels", text: "Plans, procédés, qualité : un savoir-faire à protéger, parfois sur des sites isolés.", href: "/secteurs/industrie", tag: "Savoir-faire" },
      ],
    },
    {
      kind: "lede",
      title: "Pourquoi l'IA locale pour ces métiers",
      paragraphs: [
        "Ces métiers manipulent des documents qu'on ne peut pas confier à un service dont on ne maîtrise ni la chaîne de traitement ni la juridiction. Une IA locale permet d'en tirer le meilleur (recherche, synthèse, rédaction) en gardant les documents chez soi.",
      ],
    },
    others("/secteurs"),
  ],
  cta: {
    title: "Votre métier n'est pas listé ?",
    text: "Les principes sont les mêmes pour toute structure qui traite des données sensibles. Décrivez votre contexte, nous vous dirons si une IA locale a du sens.",
    intent: "diagnostic",
  },
};

export const sectorPages: PageDef[] = [
  {
    path: "/secteurs/avocats",
    kind: "sector",
    name: "Avocats",
    title: "IA privée pour cabinet d'avocats | BoostAI Consulting",
    description:
      "IA privée pour cabinet d'avocats : recherche dans les dossiers, synthèse de pièces, trames d'actes, sur un serveur du cabinet. Secret professionnel et RGPD : le cadre.",
    h1: "IA privée pour cabinet d'avocats",
    eyebrow: "Secteurs · Avocats",
    intro:
      "Rechercher dans vingt ans de dossiers, résumer des pièces, préparer une première trame : une IA qui tourne dans le cabinet, sans que les dossiers ne partent chez un fournisseur.",
    facts: [
      ["Enjeu", "Secret professionnel et confidentialité des dossiers clients"],
      ["Solution", "Assistant IA sur un serveur du cabinet, branché sur vos dossiers"],
      ["Taille type", "Offre Essentiel ou Équipe selon le nombre d'avocats"],
      ["Garde-fou", "Relecture humaine de toute production"],
    ],
    breadcrumb: [HOME, SECTEURS, { label: "Avocats", href: "/secteurs/avocats" }],
    updated: UPDATED,
    keywords: ["IA privée cabinet d'avocats", "IA avocat confidentialité", "IA locale avocats", "secret professionnel IA"],
    serviceType: "IA privée pour cabinets d'avocats",
    blocks: [
      {
        kind: "lede",
        title: "En bref",
        paragraphs: [
          "Une IA privée pour cabinet d'avocats est un assistant qui tourne sur un serveur du cabinet (ou chez un hébergeur choisi) et qui exploite les dossiers, conclusions, consultations et modèles de la structure, sans les envoyer à un service externe. Elle accélère la recherche et la préparation, la relecture et la décision restant à l'avocat.",
        ],
      },
      {
        kind: "cards",
        title: "Cas d'usage concrets",
        items: [
          { title: "Recherche dans les dossiers du cabinet", text: "Retrouver un précédent, une argumentation ou une clause en langage naturel, avec renvoi au document source." },
          { title: "Résumé de pièces et chronologie", text: "Condenser des pièces volumineuses et ordonner les faits, pour gagner la première lecture." },
          { title: "Trames d'actes et de conclusions", text: "Produire un premier jet à partir de vos propres modèles, à relire et corriger." },
          { title: "Revue de contrats", text: "Comparer des versions et repérer les clauses inhabituelles ou manquantes." },
          { title: "Veille interne", text: "Interroger la base de connaissances du cabinet (notes, consultations, formations)." },
          { title: "Courriers et réponses types", text: "Rédiger des projets de courriers cohérents avec le style du cabinet." },
        ],
      },
      framing("avocats", "Le secret professionnel s'applique aux dossiers de vos clients."),
      {
        kind: "list",
        tone: "dont",
        title: "Ce que l'IA ne fait pas à votre place",
        items: [
          "Elle peut se tromper ou inventer une référence : toute production doit être relue et vérifiée.",
          "Elle ne remplace pas la recherche juridique sur des sources officielles.",
          "Elle n'engage pas votre responsabilité à votre place : la charte d'usage du cabinet doit le rappeler.",
        ],
      },
      {
        kind: "steps",
        title: "Comment cela se passe",
        items: [
          { title: "Diagnostic gratuit", text: "Taille du cabinet, outils actuels, dossiers concernés, contraintes de sécurité." },
          { title: "Dimensionnement et installation", text: "Un serveur adapté au nombre d'avocats, installé et sécurisé au cabinet." },
          { title: "Connexion à vos dossiers", text: "Indexation de la GED ou des partages, avec traitement des droits d'accès dossier par dossier." },
          { title: "Formation et charte d'usage", text: "Prise en main par les avocats et collaborateurs, trame de charte à valider par le cabinet." },
        ],
      },
      {
        kind: "faq",
        title: "Questions fréquentes : IA et cabinet d'avocats",
        items: [
          {
            q: "Peut-on utiliser ChatGPT dans un cabinet d'avocats ?",
            a: "Cela dépend de ce que vous y versez et des garanties du service utilisé. Le secret professionnel invite à une grande prudence avec les services externes. Une IA locale évite cette question pour les dossiers : ils restent dans le cabinet. Validez votre politique avec vos instances.",
          },
          {
            q: "Les dossiers de nos clients sont-ils visibles de tous les collaborateurs ?",
            a: "Pas nécessairement. Les droits d'accès se traitent source par source à l'audit : le cabinet peut séparer les dossiers sensibles ou limiter les espaces par équipe.",
          },
          {
            q: "Quel matériel pour un cabinet de 10 avocats ?",
            a: "Souvent un serveur ou poste à une ou deux cartes graphiques professionnelles, confirmé par un test sur vos documents. Nous le dimensionnons pendant le diagnostic.",
          },
          {
            q: "L'IA est-elle conforme au RGPD ?",
            a: "Elle aide à limiter l'exposition des données, mais la conformité reste votre responsabilité : base légale, registre, information des clients, durées de conservation. Nous documentons les mesures techniques ; nous ne délivrons pas d'avis juridique.",
          },
        ],
      },
      others("/secteurs/avocats"),
    ],
    cta: {
      title: "Diagnostic gratuit pour votre cabinet",
      text: "Quelques questions sur votre cabinet : nous revenons avec une première analyse et un ordre de grandeur.",
      intent: "diagnostic",
    },
  },
  {
    path: "/secteurs/notaires",
    kind: "sector",
    name: "Notaires",
    title: "IA privée pour notaires et études | BoostAI Consulting",
    description:
      "IA privée pour notaires : extraction d'informations des pièces, trames d'actes, recherche dans les actes de l'étude, sur un serveur de l'étude. Cadre et limites.",
    h1: "IA privée pour notaires et études notariales",
    eyebrow: "Secteurs · Notaires",
    intro:
      "Des dossiers denses, des actes structurés et une confidentialité absolue : le terrain idéal d'un assistant qui reste dans l'étude.",
    facts: [
      ["Enjeu", "Confidentialité des actes et des dossiers"],
      ["Solution", "Assistant IA sur un serveur de l'étude, branché sur vos dossiers"],
      ["Taille type", "Essentiel ou Équipe selon le nombre de collaborateurs"],
      ["Garde-fou", "Relecture et validation par le notaire"],
    ],
    breadcrumb: [HOME, SECTEURS, { label: "Notaires", href: "/secteurs/notaires" }],
    updated: UPDATED,
    keywords: ["IA notaire", "IA privée étude notariale", "IA locale notaires", "confidentialité actes IA"],
    serviceType: "IA privée pour notaires",
    blocks: [
      {
        kind: "lede",
        title: "En bref",
        paragraphs: [
          "Une IA privée pour notaires est un assistant installé sur un serveur de l'étude qui exploite ses dossiers, ses modèles d'actes et sa documentation, sans les confier à un service externe. Elle gagne du temps sur les tâches répétitives de lecture, d'extraction et de préparation, sous le contrôle du notaire.",
        ],
      },
      {
        kind: "cards",
        title: "Cas d'usage concrets",
        items: [
          { title: "Extraction d'informations des pièces", text: "Repérer état civil, désignation des biens et origine de propriété dans les pièces d'un dossier, pour pré-remplir et vérifier." },
          { title: "Trames d'actes", text: "Préparer un projet à partir des modèles de l'étude, à relire et finaliser." },
          { title: "Recherche dans les actes de l'étude", text: "Retrouver une clause, un précédent ou une rédaction en langage naturel." },
          { title: "Courriers aux clients", text: "Rédiger des projets de réponses clairs et cohérents avec le style de l'étude." },
          { title: "Suivi de dossiers", text: "Résumer l'état d'un dossier et lister les pièces manquantes." },
        ],
      },
      framing("notaires", "Les dossiers d'une étude contiennent des données personnelles et patrimoniales sensibles."),
      {
        kind: "list",
        tone: "dont",
        title: "Ce que l'IA ne fait pas à votre place",
        items: [
          "Elle ne rédige pas d'acte authentique : le notaire garde la responsabilité de chaque acte.",
          "Elle peut se tromper ou omettre une information : toute extraction se vérifie sur la pièce.",
          "Elle ne remplace pas les outils métier réglementaires de la profession.",
        ],
      },
      {
        kind: "faq",
        title: "Questions fréquentes : IA et étude notariale",
        items: [
          {
            q: "L'IA peut-elle rédiger un acte ?",
            a: "Elle peut préparer un projet à partir de vos modèles, mais l'acte reste l'œuvre du notaire, qui le relit, l'adapte et en assume la responsabilité.",
          },
          {
            q: "Peut-elle se connecter à nos logiciels de rédaction d'actes ?",
            a: "Selon le logiciel, via des exports ou des interfaces disponibles. Nous l'évaluons à l'audit, sans promesse avant d'avoir vu votre environnement.",
          },
          {
            q: "Où sont stockés les dossiers analysés ?",
            a: "Sur votre serveur. L'indexation reste dans l'étude, et le serveur peut être isolé d'Internet.",
          },
          {
            q: "Quelle taille d'étude est concernée ?",
            a: "De quelques collaborateurs à des études plus importantes : le dimensionnement s'adapte à l'usage réel.",
          },
        ],
      },
      others("/secteurs/notaires"),
    ],
    cta: {
      title: "Diagnostic gratuit pour votre étude",
      text: "Décrivez votre étude et vos outils : nous revenons avec une première analyse.",
      intent: "diagnostic",
    },
  },
  {
    path: "/secteurs/experts-comptables",
    kind: "sector",
    name: "Experts-comptables",
    title: "IA privée pour experts-comptables | BoostAI Consulting",
    description:
      "IA privée pour cabinets d'expertise comptable : extraction de pièces, documentation interne, synthèses de dossiers, sur un serveur du cabinet. Cadre et limites.",
    h1: "IA privée pour cabinets d'expertise comptable",
    eyebrow: "Secteurs · Experts-comptables",
    intro:
      "Des pièces hétérogènes, des dossiers par centaines et des questions récurrentes : un assistant qui traite les données de vos clients sans les confier à un tiers.",
    facts: [
      ["Enjeu", "Confidentialité des dossiers clients et volume de pièces"],
      ["Solution", "Assistant IA sur un serveur du cabinet"],
      ["Taille type", "Équipe pour un cabinet structuré"],
      ["Garde-fou", "Contrôle humain des chiffres et des écritures"],
    ],
    breadcrumb: [HOME, SECTEURS, { label: "Experts-comptables", href: "/secteurs/experts-comptables" }],
    updated: UPDATED,
    keywords: ["IA expert-comptable", "IA privée cabinet comptable", "IA locale comptabilité", "extraction pièces comptables"],
    serviceType: "IA privée pour experts-comptables",
    blocks: [
      {
        kind: "lede",
        title: "En bref",
        paragraphs: [
          "Une IA privée pour cabinet d'expertise comptable est un assistant installé sur un serveur du cabinet qui extrait des informations de pièces comptables, interroge la documentation interne et prépare des synthèses, sans que les données des clients ne quittent le cabinet. Le contrôle des chiffres reste humain.",
        ],
      },
      {
        kind: "cards",
        title: "Cas d'usage concrets",
        items: [
          { title: "Extraction de données de pièces", text: "Lire factures, relevés et contrats et en tirer des données structurées, à contrôler." },
          { title: "Interrogation de la documentation interne", text: "Retrouver une procédure, une note ou une doctrine du cabinet en langage naturel." },
          { title: "Synthèses de dossiers", text: "Résumer un dossier, une réunion, une liasse pour préparer un rendez-vous client." },
          { title: "Courriers et relances", text: "Rédiger des courriers types adaptés à chaque client." },
          { title: "Aide aux collaborateurs juniors", text: "Donner accès à la connaissance du cabinet sans solliciter systématiquement les seniors." },
        ],
      },
      framing("experts-comptables", "Les dossiers de vos clients relèvent du secret professionnel et contiennent des données financières sensibles."),
      {
        kind: "list",
        tone: "dont",
        title: "Ce que l'IA ne fait pas à votre place",
        items: [
          "Elle peut mal lire une pièce ou se tromper de montant : les extractions se contrôlent.",
          "Elle ne remplace ni votre logiciel comptable ni vos contrôles.",
          "Elle ne donne pas de conseil fiscal opposable : la responsabilité reste celle de l'expert.",
        ],
      },
      {
        kind: "faq",
        title: "Questions fréquentes : IA et cabinet comptable",
        items: [
          {
            q: "L'IA peut-elle saisir les écritures à ma place ?",
            a: "Elle peut pré-extraire des informations de pièces, mais l'enregistrement et le contrôle restent sous votre responsabilité. Nous visons un gain de temps sur la lecture, pas une automatisation aveugle.",
          },
          {
            q: "Peut-elle se brancher sur notre logiciel comptable ?",
            a: "Selon les interfaces proposées par l'éditeur. Nous évaluons ce point à l'audit et ne promettons pas d'intégration avant d'avoir vu votre environnement.",
          },
          {
            q: "Pourquoi pas un service en ligne ?",
            a: "C'est un choix possible, avec des garanties contractuelles. Une IA locale se justifie quand vous voulez que les données clients ne quittent pas le cabinet.",
          },
          {
            q: "Quelle taille de cabinet est concernée ?",
            a: "De quelques collaborateurs à plusieurs dizaines. Le dimensionnement dépend du nombre d'utilisateurs simultanés.",
          },
        ],
      },
      others("/secteurs/experts-comptables"),
    ],
    cta: {
      title: "Diagnostic gratuit pour votre cabinet",
      text: "Décrivez votre cabinet et vos outils : nous revenons avec une première analyse.",
      intent: "diagnostic",
    },
  },
  {
    path: "/secteurs/industrie",
    kind: "sector",
    name: "Industrie",
    title: "IA locale pour industriels et PME industrielles",
    description:
      "IA locale pour industriels : documentation technique, maintenance, qualité, réseau isolé d'Internet. Un assistant qui garde plans et procédés dans l'usine.",
    h1: "IA locale pour industriels et PME industrielles",
    eyebrow: "Secteurs · Industrie",
    intro:
      "Plans, procédés, notices, historique qualité : un savoir-faire qui ne doit pas sortir, parfois sur des sites peu ou pas connectés.",
    facts: [
      ["Enjeu", "Protection du savoir-faire, documentation dispersée"],
      ["Solution", "Assistant IA sur un serveur du site, éventuellement isolé d'Internet"],
      ["Taille type", "Équipe ou Organisation selon le nombre de sites"],
      ["Garde-fou", "Validation par les équipes qualité et sécurité"],
    ],
    breadcrumb: [HOME, SECTEURS, { label: "Industrie", href: "/secteurs/industrie" }],
    updated: UPDATED,
    keywords: ["IA locale industrie", "IA documentation technique", "IA maintenance industrielle", "IA réseau isolé"],
    serviceType: "IA locale pour l'industrie",
    blocks: [
      {
        kind: "lede",
        title: "En bref",
        paragraphs: [
          "Une IA locale pour l'industrie est un assistant installé sur un serveur du site ou du groupe qui exploite la documentation technique, les procédures de maintenance et l'historique qualité, sans que plans, procédés ou données de production ne sortent de l'entreprise. Il peut fonctionner sur un réseau isolé d'Internet.",
        ],
      },
      {
        kind: "cards",
        title: "Cas d'usage concrets",
        items: [
          { title: "Documentation technique et maintenance", text: "Interroger notices, schémas et procédures en langage naturel, avec renvoi à la source." },
          { title: "Historique qualité", text: "Retrouver des non-conformités similaires et leurs actions correctives." },
          { title: "Aide aux techniciens sur site", text: "Donner accès à la connaissance de l'entreprise au pied de la machine, même hors connexion." },
          { title: "Rédaction et traduction technique", text: "Produire et traduire des documents à partir de vos référentiels." },
          { title: "Agents sur vos processus", text: "Automatiser des tâches administratives ou de reporting branchées sur vos outils." },
        ],
      },
      {
        kind: "callout",
        title: "Sécurité, réglementation et responsabilités",
        paragraphs: [
          "Selon votre activité, des cadres comme NIS2 ou des exigences de vos donneurs d'ordres peuvent s'appliquer : à vérifier avec votre RSSI. Une IA locale ne vaut pas conformité à elle seule.",
          IA_COMPLIANCE[1],
          "Nous ne revendiquons aucune certification d'infrastructure ; nous documentons l'architecture et les mesures techniques mises en place.",
        ],
      },
      {
        kind: "list",
        tone: "dont",
        title: "Ce que l'IA ne fait pas à votre place",
        items: [
          "Elle ne remplace pas la validation des équipes qualité ou sécurité : une procédure générée se relit.",
          "Elle n'est pas un système de sécurité fonctionnelle : elle ne pilote pas la machine.",
          "Elle dépend de la qualité de votre documentation : un corpus désorganisé donne des réponses médiocres.",
        ],
      },
      {
        kind: "faq",
        title: "Questions fréquentes : IA locale et industrie",
        items: [
          {
            q: "L'IA peut-elle fonctionner sur un site sans Internet ?",
            a: "Oui. Une fois installée, elle peut fonctionner dans un réseau isolé ; les mises à jour se font alors de façon contrôlée.",
          },
          {
            q: "Peut-on la brancher sur notre GMAO ou notre ERP ?",
            a: "Selon les interfaces disponibles. Nous évaluons les possibilités à l'audit, sans promesse avant d'avoir vu votre environnement.",
          },
          {
            q: "Comment gérer plusieurs sites ?",
            a: "Selon l'architecture : un serveur par site, un serveur central ou un mélange. C'est l'objet de l'offre Organisation.",
          },
          {
            q: "Nos documents sont dans un état variable : est-ce un problème ?",
            a: "C'est fréquent. Une phase de tri et de nettoyage du corpus fait partie de l'intégration documentaire ; la qualité de la source détermine la qualité des réponses.",
          },
        ],
      },
      others("/secteurs/industrie"),
    ],
    cta: {
      title: "Diagnostic gratuit pour votre site industriel",
      text: "Décrivez votre site, votre documentation et vos contraintes réseau : nous revenons avec une première analyse.",
      intent: "diagnostic",
    },
  },
];
