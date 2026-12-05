import type { Faq } from "./types";

/**
 * Local / private / sovereign AI offer: one source for the landing page,
 * the intent pages and the static prerender.
 *
 * Rules: no prices invented, no certification claimed, GDPR never presented
 * as automatic. Figures marked "indicatif" are to be confirmed at sizing.
 */

export const IA_LOCALE_PATH = "/services/ia-locale";

export const IA_STEPS = [
  {
    n: "01",
    title: "Audit et cadrage",
    text: "Nous identifions les cas d'usage qui valent l'investissement, les données concernées, les contraintes de sécurité et l'existant (réseau, serveurs, logiciels métier).",
    deliverable: "Note de cadrage : cas d'usage priorisés, périmètre de données, architecture cible.",
    time: "Diagnostic gratuit, puis audit selon périmètre",
  },
  {
    n: "02",
    title: "Dimensionnement du serveur GPU",
    text: "Le matériel se choisit à partir des modèles visés, du nombre d'utilisateurs simultanés et de la longueur des documents, pas l'inverse. Nous comparons plusieurs configurations, du poste GPU au serveur professionnel.",
    deliverable: "Dossier de dimensionnement : modèles, VRAM, GPU, mémoire, stockage, alimentation, refroidissement.",
    time: "Quelques jours",
  },
  {
    n: "03",
    title: "Installation et sécurisation",
    text: "Mise en service du serveur, des modèles et de l'interface de chat dans vos locaux (ou chez un hébergeur de votre choix), avec comptes nominatifs, journalisation, sauvegardes et accès réseau maîtrisés.",
    deliverable: "Serveur opérationnel, procédures d'exploitation et de reprise documentées.",
    time: "Selon le matériel et votre réseau",
  },
  {
    n: "04",
    title: "Intégration documentaire",
    text: "Nous connectons vos sources (partages réseau, GED, messagerie, logiciels métier) et indexons vos documents pour que l'assistant réponde à partir de vos contenus, avec les sources citées. Les droits d'accès sont traités source par source.",
    deliverable: "Base documentaire indexée, tests de pertinence sur vos vraies questions.",
    time: "Plusieurs semaines pour un premier périmètre complet",
  },
  {
    n: "05",
    title: "Formation et adoption",
    text: "Sessions par métier, guide des bonnes pratiques et des limites (relecture, hallucinations), trame de charte d'usage interne à faire valider par vos instances.",
    deliverable: "Équipes formées, guide d'utilisation, charte d'usage à adapter.",
    time: "Une à plusieurs demi-journées",
  },
  {
    n: "06",
    title: "Maintenance et évolution",
    text: "Mises à jour du système et des modèles, supervision, ajout de sources, changement de modèle quand de meilleurs apparaissent, support. Sans maintenance, une IA locale vieillit vite.",
    deliverable: "Forfait mensuel, avec point d'amélioration régulier.",
    time: "Récurrent",
  },
] as const;

export const IA_OFFERS = [
  {
    id: "essentiel",
    name: "Essentiel",
    audience: "Cabinets et TPE",
    size: "Jusqu'à 10 utilisateurs environ",
    summary: "Un serveur compact dans vos locaux et un assistant documentaire pour une petite équipe.",
    facts: [
      ["Matériel", "Poste ou serveur à 1 ou 2 GPU (classe 24 à 48 Go de mémoire vidéo)"],
      ["Modèles", "Modèles ouverts de taille moyenne, 7 à 30 milliards de paramètres"],
      ["Délai", "Environ 2 à 4 semaines (indicatif)"],
    ],
    includes: [
      "Diagnostic et dimensionnement",
      "Installation et sécurisation",
      "Interface de chat et recherche dans vos documents",
      "1 à 2 sources documentaires connectées",
      "Formation de l'équipe",
    ],
  },
  {
    id: "equipe",
    name: "Équipe",
    audience: "PME et cabinets structurés",
    size: "10 à 50 utilisateurs environ",
    summary: "Un serveur multi-GPU, plusieurs sources documentaires et des usages par métier.",
    facts: [
      ["Matériel", "Serveur à 2 à 4 GPU professionnels (48 Go de mémoire vidéo et plus par carte)"],
      ["Modèles", "Modèles plus grands et plusieurs modèles selon la tâche"],
      ["Délai", "Environ 4 à 8 semaines (indicatif)"],
    ],
    includes: [
      "Tout Essentiel",
      "Plusieurs sources connectées (GED, partages, messagerie)",
      "Espaces et assistants par service",
      "Authentification centralisée si votre annuaire le permet",
      "Supervision et sauvegardes",
    ],
  },
  {
    id: "organisation",
    name: "Organisation",
    audience: "ETI, industriels, multi-sites",
    size: "50 utilisateurs et plus",
    summary: "Une architecture robuste, intégrée à votre système d'information, avec montée en charge.",
    facts: [
      ["Matériel", "Un ou plusieurs serveurs GPU de classe data center, redondance selon le besoin"],
      ["Modèles", "Modèles de grande taille, agents et automatisations branchés sur vos outils"],
      ["Délai", "Selon périmètre, plusieurs mois en phases"],
    ],
    includes: [
      "Tout Équipe",
      "Intégration à vos logiciels métier et à votre SSO",
      "Agents et automatisations sur vos processus",
      "Environnement isolé du réseau Internet si nécessaire",
      "Plan de maintenance et de reprise sur mesure",
    ],
  },
] as const;

export const IA_OFFER_NOTE =
  "Aucun prix public : le coût dépend du matériel, du périmètre documentaire et de l'intégration. Vous recevez un devis chiffré à l'issue du diagnostic gratuit, matériel et prestations séparés pour que vous puissiez comparer.";

export const IA_SECTOR_CASES = [
  {
    id: "avocats",
    label: "Avocats",
    href: "/secteurs/avocats",
    lead: "Le secret professionnel interdit de verser un dossier dans un outil dont vous ne maîtrisez pas la chaîne de traitement.",
    cases: [
      "Rechercher dans l'ensemble des dossiers, conclusions et consultations du cabinet en langage naturel",
      "Résumer des pièces volumineuses et établir une chronologie des faits",
      "Préparer une première trame d'acte ou de conclusions à partir de vos modèles, à relire",
      "Comparer des versions de contrats et repérer les clauses à risque",
    ],
  },
  {
    id: "notaires",
    label: "Notaires",
    href: "/secteurs/notaires",
    lead: "Actes, successions, compromis : des documents denses, identiques dans leur structure, et strictement confidentiels.",
    cases: [
      "Extraire les informations clés des pièces d'un dossier (état civil, biens, origine de propriété)",
      "Préparer des trames d'actes à partir de la base de modèles de l'étude",
      "Retrouver une clause ou un précédent dans les actes de l'étude",
      "Rédiger des courriers et projets de réponses aux clients, à relire",
    ],
  },
  {
    id: "experts-comptables",
    label: "Experts-comptables",
    href: "/secteurs/experts-comptables",
    lead: "Des centaines de dossiers clients, des pièces hétérogènes et des questions récurrentes sur des textes qui évoluent.",
    cases: [
      "Extraire et classer les données de pièces comptables (factures, relevés, contrats)",
      "Interroger la documentation interne et les notes de doctrine du cabinet",
      "Préparer des synthèses de dossiers et des notes de réunion",
      "Rédiger des courriers de relance et des réponses types, à relire",
    ],
  },
  {
    id: "industrie",
    label: "Industriels",
    href: "/secteurs/industrie",
    lead: "Plans, procédés, retours qualité : un savoir-faire qui ne doit pas sortir, parfois sur des sites peu connectés.",
    cases: [
      "Interroger la documentation technique, les notices et les procédures de maintenance",
      "Retrouver des cas de non-conformité similaires dans l'historique qualité",
      "Aider les techniciens sur site, y compris sur un réseau isolé d'Internet",
      "Rédiger et traduire des documents techniques à partir de vos référentiels",
    ],
  },
] as const;

export const IA_COMPARE = {
  head: ["Critère", "IA en ligne (service cloud)", "IA locale (votre serveur)"],
  rows: [
    [
      "Où passent vos données",
      "Chez le fournisseur du service, selon ses conditions et le contrat souscrit",
      "Sur votre serveur. Peut fonctionner sans accès à Internet",
    ],
    [
      "Qualité des modèles",
      "Modèles propriétaires de pointe, souvent meilleurs en raisonnement complexe",
      "Modèles ouverts : très bons sur la recherche documentaire, la synthèse et la rédaction, en retrait sur les tâches les plus complexes",
    ],
    [
      "Coût",
      "Abonnement par utilisateur ou à l'usage, sans investissement initial",
      "Investissement matériel et mise en place, puis maintenance. Souvent plus rentable avec de nombreux utilisateurs ou un usage intensif",
    ],
    [
      "Dépendance",
      "Tarifs, conditions et modèles décidés par le fournisseur",
      "Vous gardez la main sur les modèles et pouvez en changer",
    ],
    [
      "Mise en place",
      "Immédiate",
      "Quelques semaines, avec dimensionnement, installation et intégration documentaire",
    ],
    [
      "Maintenance",
      "Assurée par le fournisseur",
      "À votre charge ou à celle de votre prestataire (nous proposons un forfait)",
    ],
  ],
  note: "Comparatif volontairement équilibré : l'IA locale n'est pas toujours le bon choix. Nous le disons à l'audit.",
} as const;

export const IA_NOT_FOR = [
  "Vous ne traitez pas de données sensibles et un abonnement entreprise avec engagements contractuels suffit à vos besoins.",
  "Vous avez besoin des tout meilleurs modèles de raisonnement du marché pour des tâches très complexes.",
  "Vous êtes moins de quelques utilisateurs occasionnels : le matériel ne sera pas rentabilisé.",
  "Personne ne peut ni ne veut assurer la maintenance, y compris via un prestataire.",
];

export const IA_COMPLIANCE = [
  "Une IA locale réduit l'exposition de vos données à des tiers : elles ne partent pas vers un service externe. Elle ne rend pas, à elle seule, votre traitement conforme au RGPD.",
  "Base légale, registre des traitements, information des personnes, durées de conservation, gestion des accès, analyse d'impact quand elle est nécessaire : ces obligations restent les vôtres et se traitent avec votre DPO ou votre conseil.",
  "Nous documentons l'architecture et les mesures techniques mises en place pour vous aider à les justifier. Nous ne délivrons ni certification ni avis juridique.",
];

export const IA_FAQ: Faq[] = [
  {
    q: "Qu'est-ce qu'une IA locale en entreprise ?",
    a: "C'est un assistant d'intelligence artificielle (modèle de langage, interface de chat, recherche dans vos documents) qui tourne sur un serveur que vous maîtrisez, dans vos locaux ou chez un hébergeur choisi, plutôt que sur le service d'un fournisseur américain ou chinois. Les questions et les documents ne quittent pas votre périmètre.",
  },
  {
    q: "Mes données quittent-elles l'entreprise ?",
    a: "Pas pour le traitement des questions : les modèles tournent sur votre serveur, qui peut même être isolé d'Internet. Les mises à jour des modèles et des logiciels sont téléchargées de façon contrôlée, et tout accès à distance (télétravail, maintenance) est décidé avec vous.",
  },
  {
    q: "Une IA locale est-elle conforme au RGPD ?",
    a: "Elle aide, mais ne suffit pas. Garder les données chez soi réduit l'exposition à des tiers, sans remplacer la base légale, le registre des traitements, l'information des personnes ou, selon les cas, l'analyse d'impact. Nous documentons les mesures techniques ; la conformité reste de votre responsabilité, avec votre DPO ou votre conseil.",
  },
  {
    q: "Quel matériel faut-il, et combien cela coûte-t-il ?",
    a: "Cela dépend des modèles visés et du nombre d'utilisateurs : d'un poste équipé d'une carte graphique NVIDIA à quelques milliers d'euros jusqu'à des serveurs professionnels multi-GPU à plusieurs dizaines de milliers d'euros. Nous dimensionnons d'abord, puis nous chiffrons matériel et prestations séparément.",
  },
  {
    q: "La qualité est-elle comparable à ChatGPT ?",
    a: "Sur la recherche dans vos documents, la synthèse, la rédaction et l'extraction d'informations, les bons modèles ouverts donnent des résultats très satisfaisants. Sur les tâches de raisonnement les plus complexes, les meilleurs modèles propriétaires gardent souvent l'avantage. Nous testons sur vos propres cas avant de vous engager.",
  },
  {
    q: "Combien de temps faut-il pour installer une IA locale ?",
    a: "Compter de quelques semaines pour une petite structure à plusieurs mois pour une organisation multi-sites. Le délai dépend surtout de la livraison du matériel et de l'intégration documentaire, pas de l'installation logicielle elle-même.",
  },
  {
    q: "Peut-on connecter nos documents et logiciels existants ?",
    a: "Oui : partages réseau, GED, messagerie, bases de données ou logiciels métier via leurs API ou exports. Chaque source est traitée avec ses droits d'accès, ce que nous validons à l'audit.",
  },
  {
    q: "Qui assure la maintenance ?",
    a: "Vous, votre informatique ou nous, via un forfait mensuel : mises à jour, supervision, ajout de sources, changement de modèle, support. Une IA locale non maintenue perd vite en pertinence et en sécurité.",
  },
  {
    q: "Peut-on installer le serveur chez un hébergeur français plutôt que dans nos locaux ?",
    a: "C'est possible : un serveur dédié chez un hébergeur de votre choix reste sous votre contrôle, avec des garanties différentes d'un serveur dans vos murs. Nous comparons les deux options à l'audit.",
  },
];
