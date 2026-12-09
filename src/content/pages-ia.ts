import { IA_COMPARE, IA_COMPLIANCE, IA_FAQ, IA_LOCALE_PATH, IA_NOT_FOR, IA_STEPS } from "./ia-locale";
import type { Block, PageDef } from "./types";

/** /services/ia-locale (flagship landing) and its intent pages. */

const UPDATED = "2026-12-05";

const IA = { label: "IA locale", href: IA_LOCALE_PATH };
const HOME = { label: "Accueil", href: "/" };
const SERVICES = { label: "Services", href: "/services" };

const compareTable = (title: string, intro?: string): Block => ({
  kind: "table",
  id: "comparatif",
  title,
  intro,
  head: [...IA_COMPARE.head],
  rows: IA_COMPARE.rows.map((r) => [...r]),
  note: IA_COMPARE.note,
});

const complianceCallout = (): Block => ({
  kind: "callout",
  id: "rgpd",
  title: "IA locale et RGPD : ce que cela change, et ce que cela ne change pas",
  paragraphs: [...IA_COMPLIANCE],
});

const relatedIa = (exclude: string): Block => ({
  kind: "related",
  title: "Pour aller plus loin",
  links: [
    { label: "IA locale pour entreprise", href: IA_LOCALE_PATH, text: "Notre accompagnement complet, du diagnostic à la maintenance." },
    {
      label: "IA souveraine en entreprise",
      href: `${IA_LOCALE_PATH}/ia-souveraine-entreprise`,
      text: "Ce que recouvre vraiment la souveraineté, et ses limites.",
    },
    {
      label: "Serveur IA NVIDIA",
      href: `${IA_LOCALE_PATH}/serveur-ia-nvidia-entreprise`,
      text: "Dimensionner la mémoire vidéo, le GPU et le reste du serveur.",
    },
    {
      label: "Déploiement d'un LLM local",
      href: `${IA_LOCALE_PATH}/deploiement-llm-local`,
      text: "Moteur d'inférence, interface, recherche documentaire, accès.",
    },
    {
      label: "Alternative privée à ChatGPT",
      href: `${IA_LOCALE_PATH}/alternative-privee-chatgpt`,
      text: "Ce que l'on retrouve, ce que l'on perd, ce que l'on gagne.",
    },
    {
      label: "IA on-premise en France",
      href: `${IA_LOCALE_PATH}/ia-on-premise-france`,
      text: "Sur site, en colocation ou chez un hébergeur français.",
    },
    { label: "IA privée pour cabinets d'avocats", href: "/secteurs/avocats", text: "Secret professionnel et dossiers clients." },
  ].filter((l) => l.href !== exclude),
});

export const landingIaLocale: PageDef = {
  path: IA_LOCALE_PATH,
  kind: "landing",
  name: "IA locale",
  title: "IA locale en entreprise : installation | BoostAI Consulting",
  description:
    "Installation d'IA locale et souveraine pour entreprises : audit, serveur GPU NVIDIA, intégration documentaire, formation, maintenance. Diagnostic gratuit.",
  h1: "IA locale en entreprise : installation",
  eyebrow: "IA locale, privée et souveraine",
  intro:
    "Un assistant IA qui travaille sur vos documents sans qu'ils quittent votre entreprise. Nous auditons, dimensionnons le serveur GPU, installons, connectons vos sources, formons vos équipes et assurons la maintenance.",
  facts: [
    ["Pour qui", "Cabinets d'avocats, notaires, experts-comptables, industriels, PME et ETI"],
    ["Où tourne l'IA", "Sur un serveur que vous maîtrisez : vos locaux ou un hébergeur de votre choix"],
    ["Ce que nous faisons", "Audit, dimensionnement GPU, installation, intégration, formation, maintenance"],
    ["Pour commencer", "Un diagnostic gratuit, sans engagement"],
  ],
  breadcrumb: [HOME, SERVICES, IA],
  updated: UPDATED,
  keywords: [
    "installation IA locale entreprise",
    "IA privée entreprise",
    "IA souveraine",
    "serveur IA NVIDIA",
    "LLM local",
    "alternative privée à ChatGPT",
    "IA on-premise France",
  ],
  serviceType: "Installation d'IA locale en entreprise",
  blocks: [
    {
      kind: "lede",
      id: "en-bref",
      title: "Qu'est-ce qu'une IA locale ?",
      paragraphs: [
        "Une IA locale est un assistant d'intelligence artificielle (modèle de langage, chat, recherche dans vos documents) qui tourne sur un serveur que vous maîtrisez plutôt que sur le cloud d'un fournisseur. Vos questions et vos documents ne quittent pas votre périmètre.",
        "BoostAI Consulting, agence de développement logiciel et d'IA basée à Paris, prend en charge l'ensemble du projet : audit, dimensionnement du serveur GPU, installation, intégration documentaire, formation et maintenance. Elle convient surtout aux structures qui traitent des données confidentielles : cabinets d'avocats, notaires, experts-comptables, industriels.",
      ],
    },
    {
      kind: "callout",
      id: "meilleure-ia-locale",
      title: "Quelle est la meilleure IA locale ?",
      paragraphs: [
        "Il n'y en a pas une, valable pour tout le monde. Le bon modèle est celui qui tient sur votre serveur, dont la licence autorise votre usage, et qui répond correctement sur vos documents. Nous comparons des modèles ouverts, dont Mistral, Llama, Qwen et Gemma, sur vos propres questions avant d'en retenir un.",
        "Un poste suffit pour un essai. Une équipe passe ensuite à un serveur GPU dimensionné, avec des comptes et une recherche dans vos documents.",
      ],
    },
    { kind: "steps", id: "methode", title: "De l'audit à la maintenance, en six étapes", intro: "Un accompagnement de bout en bout, avec un livrable à chaque étape.", items: IA_STEPS.map((s) => ({ title: s.title, text: s.text, deliverable: s.deliverable })) },
    {
      kind: "offers",
      id: "offres",
      title: "Des offres adaptées à la taille de votre structure",
      intro: "Trois niveaux de départ, ajustés à votre diagnostic. Les chiffres de matériel et de délais sont indicatifs et confirmés au dimensionnement.",
    },
    {
      kind: "usecases",
      id: "cas-usage",
      title: "Des cas d'usage concrets, par métier",
      intro: "Ce que nos clients cibles peuvent faire dès le premier périmètre, sans exposer leurs dossiers.",
    },
    {
      kind: "quiz",
      id: "autodiagnostic",
      title: "L'IA locale a-t-elle du sens pour vous ?",
      intro: "Six questions pour situer votre besoin et préparer le diagnostic. Le résultat est indicatif : il ne constitue ni un avis juridique ni un avis de conformité.",
    },
    compareTable("IA en ligne ou IA locale : comparatif honnête"),
    {
      kind: "list",
      id: "limites",
      tone: "dont",
      title: "Quand l'IA locale n'est pas le bon choix",
      intro: "Nous préférons vous le dire à l'audit plutôt qu'après l'installation.",
      items: [...IA_NOT_FOR],
    },
    complianceCallout(),
    { kind: "faq", id: "faq", title: "Questions fréquentes sur l'IA locale en entreprise", items: IA_FAQ },
    relatedIa(IA_LOCALE_PATH),
  ],
  cta: {
    title: "Réservez votre diagnostic gratuit",
    text: "Décrivez votre structure et vos usages en deux minutes. Nous vous répondons avec une première analyse : pertinence de l'IA locale pour vous, ordre de grandeur du matériel, prochaines étapes.",
    intent: "diagnostic",
  },
};

export const intentPages: PageDef[] = [
  {
    path: `${IA_LOCALE_PATH}/ia-souveraine-entreprise`,
    kind: "intent",
    name: "IA souveraine",
    title: "IA souveraine pour entreprise : ce que cela implique",
    description:
      "IA souveraine en entreprise : données, infrastructure, modèles et exploitation maîtrisés. Définition, niveaux de souveraineté, limites et mise en œuvre.",
    h1: "IA souveraine en entreprise : ce que cela veut dire, concrètement",
    eyebrow: "IA locale · Souveraineté",
    intro:
      "« Souveraine » est devenu un mot marketing. Voici ce qu'il recouvre quand on installe réellement une IA en entreprise, et où se trouvent ses limites.",
    facts: [
      ["Principe", "Maîtriser données, infrastructure, modèles et exploitation"],
      ["Modèles", "Modèles ouverts, dont l'origine et la licence sont documentées"],
      ["Hébergement", "Vos locaux ou un hébergeur européen de votre choix"],
      ["Limite", "Souveraineté ne veut pas dire absence totale de dépendance"],
    ],
    breadcrumb: [HOME, SERVICES, IA, { label: "IA souveraine", href: `${IA_LOCALE_PATH}/ia-souveraine-entreprise` }],
    updated: UPDATED,
    keywords: ["IA souveraine entreprise", "IA souveraine France", "souveraineté numérique", "IA privée"],
    blocks: [
      {
        kind: "lede",
        title: "En bref",
        paragraphs: [
          "Une IA souveraine est une IA dont l'entreprise maîtrise les données, l'infrastructure, les modèles et l'exploitation, sans dépendre d'un fournisseur soumis à une juridiction étrangère pour les traiter. En pratique : des modèles ouverts, un serveur sous votre contrôle (dans vos locaux ou chez un hébergeur européen) et des données qui ne sortent pas de ce périmètre.",
        ],
      },
      {
        kind: "cards",
        title: "Quatre niveaux de souveraineté à distinguer",
        intro: "Quand un fournisseur parle d'IA souveraine, demandez à quel niveau.",
        items: [
          { title: "Les données", text: "Où elles sont stockées et traitées, qui peut y accéder, et si elles servent à entraîner d'autres modèles." },
          { title: "L'infrastructure", text: "Qui possède et administre le serveur, et sous quelle juridiction se trouve l'opérateur." },
          { title: "Le modèle", text: "Son origine, sa licence, et votre capacité à en changer sans refaire tout le projet (réversibilité)." },
          { title: "L'exploitation", text: "Qui met à jour, supervise et dépanne, avec quels accès distants et quelle traçabilité." },
        ],
      },
      {
        kind: "table",
        title: "Quelles options pour une IA d'entreprise ?",
        head: ["Option", "Contrôle des données", "Effort d'exploitation"],
        rows: [
          ["Service cloud d'un fournisseur non européen", "Encadré par contrat, hors de votre contrôle technique", "Aucun"],
          ["Cloud d'un fournisseur européen", "Meilleur ancrage juridique, infrastructure partagée", "Faible"],
          ["Serveur dédié chez un hébergeur européen", "Machine dédiée, accès contrôlés", "Moyen"],
          ["Serveur dans vos locaux (on-premise)", "Maximal : accès physique et réseau", "Plus élevé, mutualisable via maintenance"],
        ],
        note: "Aucune option n'est universellement meilleure : le bon choix dépend de la sensibilité des données et de votre capacité d'exploitation.",
      },
      {
        kind: "callout",
        title: "Souveraineté n'est pas autarcie",
        paragraphs: [
          "Un serveur NVIDIA est conçu par une entreprise américaine, et les modèles ouverts viennent de France, des États-Unis, de Chine ou d'ailleurs, sous des licences différentes (Apache 2.0, MIT, licences communautaires avec restrictions).",
          "Ce que l'on peut maîtriser : où tournent les modèles, qui y accède, quelles données circulent, et comment changer de modèle ou de matériel. Nous documentons ces choix pour que vous puissiez les expliquer à votre direction, à vos clients ou à votre DPO.",
        ],
      },
      complianceCallout(),
      {
        kind: "faq",
        title: "Questions fréquentes sur l'IA souveraine",
        items: [
          {
            q: "Une IA souveraine doit-elle utiliser un modèle français ?",
            a: "Pas nécessairement. Ce qui compte, c'est que le modèle tourne chez vous et que sa licence autorise votre usage. Des modèles français existent et peuvent être retenus quand ils répondent au besoin ; nous comparons plusieurs modèles sur vos propres documents.",
          },
          {
            q: "Souverain veut-il dire certifié ?",
            a: "Non. Nous ne revendiquons aucune certification d'infrastructure. Lorsque votre secteur en exige une (hébergement de données de santé, qualification SecNumCloud…), elle doit être portée par l'hébergeur ou l'infrastructure retenue.",
          },
          {
            q: "Quelle différence avec une IA hébergée en France ?",
            a: "Une IA hébergée en France reste un service opéré par un tiers. Une IA souveraine au sens strict tourne sur une infrastructure que vous contrôlez, avec des modèles que vous pouvez changer.",
          },
          {
            q: "Quel est le surcoût par rapport à un abonnement cloud ?",
            a: "Il faut investir dans du matériel et dans la mise en place, puis dans la maintenance. L'équation devient favorable avec de nombreux utilisateurs, un usage intensif ou des contraintes de confidentialité qui excluent le cloud.",
          },
        ],
      },
      relatedIa(`${IA_LOCALE_PATH}/ia-souveraine-entreprise`),
    ],
    cta: {
      title: "Parlons de votre contexte",
      text: "Un diagnostic gratuit permet de situer le bon niveau de souveraineté pour vos données, sans surdimensionner.",
      intent: "diagnostic",
    },
  },
  {
    path: `${IA_LOCALE_PATH}/serveur-ia-nvidia-entreprise`,
    kind: "intent",
    name: "Serveur IA NVIDIA",
    title: "Serveur IA NVIDIA pour entreprise : bien le dimensionner",
    description:
      "Quel serveur IA NVIDIA pour votre entreprise ? Mémoire vidéo, GPU (RTX, L40S, H100…), mémoire, stockage, alimentation : méthode de dimensionnement et ordres de grandeur.",
    h1: "Serveur IA NVIDIA pour entreprise : comment le dimensionner",
    eyebrow: "IA locale · Matériel",
    intro:
      "La mémoire vidéo du GPU décide des modèles que vous pourrez faire tourner, et le reste du serveur de la fluidité d'usage. Voici la méthode que nous appliquons.",
    facts: [
      ["Critère n°1", "La mémoire vidéo (VRAM) des GPU"],
      ["Critère n°2", "Le nombre d'utilisateurs simultanés"],
      ["À ne pas oublier", "Alimentation, refroidissement, bruit, onduleur, réseau"],
      ["Approche", "Dimensionner à partir des modèles et des usages, puis comparer 2 à 3 configurations"],
    ],
    breadcrumb: [HOME, SERVICES, IA, { label: "Serveur IA NVIDIA", href: `${IA_LOCALE_PATH}/serveur-ia-nvidia-entreprise` }],
    updated: UPDATED,
    keywords: ["serveur IA NVIDIA entreprise", "serveur GPU LLM", "VRAM LLM", "RTX 4090 LLM", "H100 entreprise"],
    blocks: [
      {
        kind: "lede",
        title: "En bref",
        paragraphs: [
          "Pour faire tourner un modèle de langage en local, le facteur déterminant est la mémoire vidéo des cartes NVIDIA : le modèle doit tenir dedans, avec de la place pour le contexte de chaque utilisateur. Un poste équipé d'une carte à 24 ou 32 Go suffit pour une petite équipe ; au-delà, on passe à des cartes professionnelles de 48 à 96 Go ou à des GPU de data center.",
          "Il n'existe pas de configuration universelle : nous dimensionnons à partir de vos modèles, de vos usages et du nombre d'utilisateurs simultanés.",
        ],
      },
      {
        kind: "table",
        id: "vram",
        title: "Combien de mémoire vidéo pour quel modèle ?",
        intro: "Ordres de grandeur pour des modèles de type « dense », hors contexte long. Les modèles « mixture of experts » ont un comportement différent.",
        head: ["Taille du modèle", "En 4 bits (quantifié)", "En 16 bits (pleine précision)"],
        rows: [
          ["7 milliards de paramètres", "5 à 6 Go", "environ 14 Go"],
          ["14 milliards", "9 à 11 Go", "environ 28 Go"],
          ["32 milliards", "20 à 24 Go", "environ 64 Go"],
          ["70 milliards", "40 à 48 Go", "environ 140 Go"],
        ],
        note: "Règle empirique : environ 0,5 à 0,7 Go par milliard de paramètres en 4 bits, 2 Go en 16 bits, plus une marge pour le cache de contexte, qui croît avec la longueur des documents et le nombre d'utilisateurs simultanés.",
      },
      {
        kind: "table",
        id: "cartes",
        title: "Les familles de cartes NVIDIA que nous comparons",
        intro: "Caractéristiques constructeur à vérifier au moment de l'achat : les gammes et la disponibilité évoluent.",
        head: ["Carte", "Mémoire vidéo", "Positionnement", "Usage typique"],
        rows: [
          ["GeForce RTX 4090", "24 Go", "Grand public haut de gamme", "Poste de test, petite équipe"],
          ["GeForce RTX 5090", "32 Go", "Grand public haut de gamme", "Poste de test, petite équipe"],
          ["RTX 6000 Ada", "48 Go", "Station de travail professionnelle", "Équipe, modèles de taille moyenne à grande"],
          ["RTX PRO 6000 Blackwell", "96 Go", "Station de travail professionnelle", "Gros modèles sur une seule carte"],
          ["L40S", "48 Go", "Serveur de data center", "Serveurs rackables, usage continu"],
          ["H100", "80 Go", "Data center haut débit", "Nombreux utilisateurs, forte charge"],
          ["H200", "141 Go", "Data center haut débit", "Très gros modèles, forte charge"],
        ],
        note: "Les cartes GeForce sont conçues pour le poste de travail : leurs conditions de licence et leur endurance en service continu se vérifient avant un usage serveur en entreprise.",
      },
      {
        kind: "cards",
        title: "Au-delà du GPU : ce qui compte aussi",
        items: [
          { title: "Mémoire et processeur", text: "Une mémoire vive au moins égale à la mémoire vidéo facilite le chargement des modèles et la recherche documentaire." },
          { title: "Stockage", text: "Des disques NVMe rapides pour charger les modèles, plus un volume pour vos documents et leurs index." },
          { title: "Alimentation et refroidissement", text: "Chaque carte consomme plusieurs centaines de watts : électricité, ventilation et bruit sont à prévoir dès le début." },
          { title: "Disponibilité", text: "Onduleur, sauvegardes, éventuellement deuxième machine : le niveau dépend de la criticité de l'outil pour votre activité." },
          { title: "Réseau", text: "Accès depuis les postes, cloisonnement, accès distant éventuel : le serveur doit s'intégrer proprement dans votre réseau." },
          { title: "Évolutivité", text: "Prévoir l'ajout d'une carte ou d'un nœud évite de tout remplacer à la prochaine hausse d'usage." },
        ],
      },
      {
        kind: "steps",
        title: "Comment nous dimensionnons",
        items: [
          { title: "Cas d'usage et documents", text: "Volume, longueur et confidentialité des documents, nombre d'utilisateurs, usages simultanés." },
          { title: "Choix des modèles", text: "Essais sur vos propres documents avec plusieurs modèles ouverts pour fixer la taille nécessaire." },
          { title: "Comparaison de configurations", text: "Deux à trois options chiffrées, du plus compact au plus évolutif." },
          { title: "Achat et mise en service", text: "Vous achetez auprès du revendeur de votre choix ; nous pouvons coordonner la commande et installons la solution." },
        ],
      },
      {
        kind: "faq",
        title: "Questions fréquentes sur le serveur IA NVIDIA",
        items: [
          {
            q: "Quel serveur pour 10 utilisateurs ?",
            a: "Il n'y a pas de réponse unique. Pour un assistant documentaire, un poste à une ou deux cartes de 24 à 48 Go peut suffire, selon le modèle et le nombre de requêtes simultanées. Nous le confirmons par un test sur vos documents.",
          },
          {
            q: "Peut-on utiliser une carte GeForce RTX ?",
            a: "Pour un poste de test ou une petite équipe, c'est souvent une option économique. Pour un usage serveur continu, nous regardons aussi la licence du pilote, l'endurance, le refroidissement et la garantie, et proposons au besoin des cartes professionnelles.",
          },
          {
            q: "Vaut-il mieux acheter ou louer un serveur GPU ?",
            a: "La location (cloud GPU) évite l'investissement, mais les données quittent alors votre périmètre : on perd l'intérêt principal d'une IA locale. L'achat se justifie quand la confidentialité et l'usage régulier priment.",
          },
          {
            q: "Quelle consommation et quel bruit prévoir ?",
            a: "Plusieurs centaines de watts par carte en charge, et un bruit de ventilation non négligeable. Un poste se place dans un local technique ; un serveur de data center se met en baie ou en salle dédiée.",
          },
        ],
      },
      relatedIa(`${IA_LOCALE_PATH}/serveur-ia-nvidia-entreprise`),
    ],
    cta: {
      title: "Faites dimensionner votre serveur",
      text: "Dites-nous vos usages et votre nombre d'utilisateurs : nous revenons vers vous avec un ordre de grandeur matériel.",
      intent: "devis",
    },
  },
  {
    path: `${IA_LOCALE_PATH}/deploiement-llm-local`,
    kind: "intent",
    name: "Déploiement LLM local",
    title: "Déploiement d'un LLM local en entreprise : méthode",
    description:
      "Déployer un LLM en local : choix des modèles, moteur d'inférence, interface, recherche documentaire (RAG), accès et supervision. Méthode et architecture.",
    h1: "Déploiement d'un LLM local en entreprise",
    eyebrow: "IA locale · Architecture",
    intro:
      "Faire tourner un modèle de langage sur votre serveur n'est que la première brique. Voici l'architecture complète qui rend l'outil utile, sûr et maintenable.",
    facts: [
      ["Briques", "Modèle, moteur d'inférence, interface, recherche documentaire, accès, supervision"],
      ["Approche", "Recherche documentaire (RAG) avant tout réentraînement"],
      ["Modèles", "Mistral, Llama, Qwen, Gemma, gpt-oss… selon le besoin et la licence"],
      ["Point de départ", "Tests sur vos propres documents"],
    ],
    breadcrumb: [HOME, SERVICES, IA, { label: "Déploiement LLM local", href: `${IA_LOCALE_PATH}/deploiement-llm-local` }],
    updated: UPDATED,
    keywords: ["déploiement LLM local", "LLM on-premise", "RAG entreprise", "vLLM", "Ollama entreprise"],
    blocks: [
      {
        kind: "lede",
        title: "En bref",
        paragraphs: [
          "Déployer un LLM local, c'est installer sur votre propre serveur un modèle de langage ouvert, un moteur qui l'exécute, une interface de chat et un système de recherche dans vos documents (RAG), le tout derrière une authentification et une supervision. Le modèle seul ne suffit pas : c'est l'intégration à vos documents qui fait la valeur.",
        ],
      },
      {
        kind: "cards",
        title: "Les briques d'un déploiement",
        items: [
          { title: "Le modèle", text: "Un ou plusieurs modèles ouverts choisis après essais sur vos documents. Chaque modèle a sa licence, à vérifier au cas par cas." },
          { title: "Le moteur d'inférence", text: "Le logiciel qui exécute le modèle sur le GPU : choisi selon la charge attendue et la simplicité d'exploitation." },
          { title: "L'interface", text: "Une interface de chat proche de ce que vos équipes connaissent, avec assistants par métier." },
          { title: "La recherche documentaire (RAG)", text: "Vos documents sont découpés, indexés dans une base vectorielle, et retrouvés à chaque question pour fonder la réponse, avec sources citées." },
          { title: "Les accès", text: "Comptes nominatifs, rôles, journalisation, annuaire d'entreprise si disponible." },
          { title: "La supervision", text: "Suivi de la charge, des erreurs, des mises à jour et sauvegardes." },
        ],
      },
      {
        kind: "callout",
        id: "installer-modele",
        title: "Comment installer un modèle d'IA local sur un ordinateur ?",
        paragraphs: [
          "Sur un poste, l'installation la plus simple passe par un moteur comme Ollama ou llama.cpp. On choisit un modèle ouvert dont la taille tient dans la mémoire de la carte, on le télécharge, puis on l'interroge sur la machine. Pour une équipe, ce poste sert de prototype : la mise en production se fait sur le serveur dimensionné, avec des comptes, une journalisation et la recherche dans vos documents.",
        ],
      },
      {
        kind: "callout",
        id: "sans-internet",
        title: "Quelles solutions d'IA locale fonctionnent sans connexion Internet ?",
        paragraphs: [
          "Une fois le modèle installé, l'assistant peut répondre sans connexion : les questions et les documents restent dans le réseau de l'entreprise. Les mises à jour du modèle se font alors par un transfert contrôlé, pas par un appel à un service en ligne.",
        ],
      },
      {
        kind: "table",
        title: "Quel moteur d'inférence pour quel contexte ?",
        head: ["Moteur", "Points forts", "Plutôt pour"],
        rows: [
          ["llama.cpp / Ollama", "Simplicité, installation rapide, bon support des modèles quantifiés", "Postes de test, petites équipes, premiers pilotes"],
          ["vLLM", "Débit élevé avec de nombreuses requêtes simultanées", "Serveurs GPU partagés par beaucoup d'utilisateurs"],
        ],
        note: "Le choix évolue vite : nous le réévaluons à chaque projet plutôt que d'imposer une pile unique.",
      },
      {
        kind: "cards",
        title: "RAG ou réentraînement (fine-tuning) ?",
        items: [
          { title: "RAG : le point de départ", text: "Le modèle reste inchangé et s'appuie sur vos documents à jour, avec sources citées. Une nouvelle pièce est disponible dès qu'elle est indexée." },
          { title: "Fine-tuning : plus rarement", text: "Utile pour imposer un style, un format ou un vocabulaire très spécifiques. Plus coûteux et à refaire à chaque changement de modèle." },
        ],
      },
      {
        kind: "steps",
        title: "Comment avoir une IA locale ?",
        items: [
          { title: "Cadrage et corpus", text: "Sélection des sources, état des droits d'accès, jeu de questions de test." },
          { title: "Prototype", text: "Mise en place rapide sur un poste ou un serveur de test pour comparer modèles et réglages." },
          { title: "Installation cible", text: "Déploiement sur le serveur dimensionné, sécurisation, accès." },
          { title: "Indexation et tests", text: "Indexation complète, mesure de la pertinence sur vos questions, ajustements." },
          { title: "Mise en production", text: "Formation, supervision, plan de maintenance et d'évolution." },
        ],
      },
      {
        kind: "faq",
        title: "Questions fréquentes sur le déploiement d'un LLM local",
        items: [
          {
            q: "Quel modèle choisir ?",
            a: "Cela dépend de la langue, des documents et du matériel. Nous comparons plusieurs modèles ouverts sur vos propres questions, et vérifions la licence de chacun avant retenue.",
          },
          {
            q: "Faut-il réentraîner le modèle sur nos documents ?",
            a: "Rarement. La recherche documentaire (RAG) répond à l'essentiel des besoins, avec des réponses sourcées et des documents à jour. Le réentraînement se justifie pour des besoins très spécifiques de style ou de format.",
          },
          {
            q: "Les réponses sont-elles fiables ?",
            a: "Un modèle peut se tromper ou inventer. La recherche documentaire réduit ce risque en citant les sources, mais une relecture humaine reste indispensable pour tout usage engageant. Nous le rappelons dans la formation et la charte d'usage.",
          },
          {
            q: "Peut-on le faire fonctionner sans connexion Internet ?",
            a: "Oui. Une fois installé, le système peut fonctionner dans un réseau isolé. Les mises à jour se font alors de façon contrôlée, par transfert maîtrisé.",
          },
        ],
      },
      relatedIa(`${IA_LOCALE_PATH}/deploiement-llm-local`),
    ],
    cta: {
      title: "Cadrons votre déploiement",
      text: "Décrivez vos documents et vos usages : nous vous proposons une architecture et un ordre de grandeur de coût.",
      intent: "devis",
    },
  },
  {
    path: `${IA_LOCALE_PATH}/alternative-privee-chatgpt`,
    kind: "intent",
    name: "Alternative privée à ChatGPT",
    title: "Alternative privée à ChatGPT pour entreprise",
    description:
      "Une alternative privée à ChatGPT pour votre entreprise : même confort de conversation, modèles sur votre serveur. Ce qu'on retrouve, ce qu'on perd, ce qu'on gagne.",
    h1: "Une alternative privée à ChatGPT pour votre entreprise",
    eyebrow: "IA locale · Alternative à ChatGPT",
    intro:
      "Vos équipes utilisent déjà des assistants IA, parfois sans cadre. Une alternative privée leur donne le même confort, sur des modèles qui tournent chez vous.",
    facts: [
      ["Interface", "Chat comparable à ce que vos équipes connaissent"],
      ["Données", "Traitées sur votre serveur"],
      ["Atout", "Recherche dans vos propres documents, sources citées"],
      ["Limite", "Modèles ouverts : en retrait sur les tâches de raisonnement les plus complexes"],
    ],
    breadcrumb: [HOME, SERVICES, IA, { label: "Alternative privée à ChatGPT", href: `${IA_LOCALE_PATH}/alternative-privee-chatgpt` }],
    updated: UPDATED,
    keywords: ["alternative privée ChatGPT", "ChatGPT sur serveur privé", "ChatGPT confidentiel entreprise", "IA privée"],
    blocks: [
      {
        kind: "lede",
        title: "IA locale ou ChatGPT",
        paragraphs: [
          "Une alternative privée à ChatGPT est un assistant avec une interface de conversation similaire, mais dont les modèles tournent sur votre infrastructure : les questions et les documents ne partent pas chez un fournisseur. Elle permet en plus d'interroger vos propres documents, avec sources citées.",
        ],
      },
      {
        kind: "cards",
        title: "Ce que vos équipes retrouvent",
        items: [
          { title: "Conversation et rédaction", text: "Reformuler, rédiger, résumer, traduire, dans une interface de chat." },
          { title: "Analyse de fichiers", text: "Poser des questions sur un PDF, un contrat, un tableau." },
          { title: "Recherche dans vos documents", text: "Interroger l'ensemble de votre base documentaire en langage naturel, avec les sources." },
          { title: "Assistants par métier", text: "Des assistants préconfigurés pour un service : consignes, ton, documents de référence." },
        ],
      },
      {
        kind: "list",
        tone: "dont",
        title: "Ce que l'on ne retrouve pas à l'identique",
        items: [
          "Les tout meilleurs modèles de raisonnement du marché, souvent propriétaires.",
          "Les fonctions qui dépendent d'Internet (navigation web, outils externes) : elles restent possibles, mais deviennent un choix de sécurité à décider ensemble.",
          "La mise à jour automatique et immédiate des modèles : elle devient un choix de votre côté.",
        ],
      },
      compareTable("Service cloud ou assistant privé : comparatif"),
      {
        kind: "callout",
        title: "Et les offres ChatGPT entreprise ?",
        paragraphs: [
          "Les offres entreprise des grands fournisseurs apportent des garanties contractuelles (par exemple l'absence d'entraînement sur vos données). Elles restent des services externes : vos données y transitent. Pour certaines structures, ces garanties suffisent ; pour d'autres, le secret professionnel ou la politique de sécurité exige que les données restent chez elles.",
        ],
      },
      {
        kind: "faq",
        title: "Questions fréquentes sur l'alternative privée à ChatGPT",
        items: [
          {
            q: "Mes équipes utilisent déjà ChatGPT : quel risque ?",
            a: "Elles peuvent y copier des documents confidentiels sans cadre. Un assistant privé donne une alternative légitime et permet d'écrire une charte d'usage claire. Le risque réel dépend de vos données et du compte utilisé.",
          },
          {
            q: "Les modèles sont-ils aussi bons que ChatGPT ?",
            a: "Pour la recherche documentaire, la synthèse et la rédaction, les bons modèles ouverts sont très convaincants. Pour le raisonnement très complexe, les meilleurs modèles propriétaires gardent souvent l'avantage. Nous vous le montrons sur vos cas.",
          },
          {
            q: "Faut-il former les équipes ?",
            a: "Oui. Savoir poser une question, relire une réponse et connaître les limites de l'outil fait la différence entre un gadget et un gain réel. La formation fait partie de l'accompagnement.",
          },
          {
            q: "Combien d'utilisateurs peut-on servir ?",
            a: "Cela dépend du matériel. Le dimensionnement part du nombre d'utilisateurs simultanés et de la taille du modèle visé.",
          },
        ],
      },
      relatedIa(`${IA_LOCALE_PATH}/alternative-privee-chatgpt`),
    ],
    cta: {
      title: "Testons sur vos documents",
      text: "Réservez un diagnostic gratuit : nous évaluons si un assistant privé répond à vos usages et ce qu'il faudrait mettre en place.",
      intent: "diagnostic",
    },
  },
  {
    path: `${IA_LOCALE_PATH}/ia-on-premise-france`,
    kind: "intent",
    name: "IA on-premise en France",
    title: "Installer une IA on-premise en France pour une PME",
    description:
      "Installer une IA on-premise pour une PME française : serveur dans vos locaux, en colocation ou chez un hébergeur français. Pré-requis et accompagnement.",
    h1: "Installer une IA on-premise en France pour une PME",
    eyebrow: "IA locale · On-premise",
    intro:
      "On-premise signifie que l'IA tourne sur un serveur que vous hébergez. Voici les options, les pré-requis et le cadre à vérifier.",
    facts: [
      ["Option 1", "Serveur dans vos locaux"],
      ["Option 2", "Baie en colocation, dans un datacenter en France"],
      ["Option 3", "Serveur dédié chez un hébergeur français"],
      ["Intervention", "Paris et Île-de-France en priorité ; ailleurs en France selon le projet"],
    ],
    breadcrumb: [HOME, SERVICES, IA, { label: "IA on-premise en France", href: `${IA_LOCALE_PATH}/ia-on-premise-france` }],
    updated: UPDATED,
    keywords: ["IA on-premise France", "IA sur site", "serveur IA dans nos locaux", "hébergement IA France"],
    blocks: [
      {
        kind: "lede",
        title: "En bref",
        paragraphs: [
          "Une IA on-premise est une IA installée sur un serveur que l'entreprise héberge elle-même : dans ses locaux, dans une baie en colocation ou sur un serveur dédié chez un hébergeur. En France, ce choix répond souvent à des exigences de confidentialité (secret professionnel), de sécurité ou de maîtrise des coûts à l'usage.",
        ],
      },
      {
        kind: "table",
        title: "Trois façons d'héberger votre IA",
        head: ["Option", "Contrôle", "Effort pour vous", "Bon à savoir"],
        rows: [
          ["Dans vos locaux", "Maximal : accès physique et réseau", "Local, électricité, refroidissement, réseau", "Idéal pour un réseau isolé d'Internet"],
          ["Baie en colocation en France", "Très élevé", "Déplacements pour l'intervention physique", "Alimentation et refroidissement professionnels"],
          ["Serveur dédié chez un hébergeur français", "Machine dédiée, administrée à distance", "Faible", "Garanties différentes d'un serveur chez vous : à comparer"],
        ],
      },
      {
        kind: "list",
        tone: "do",
        title: "Pré-requis pour un serveur dans vos locaux",
        items: [
          "Un local fermé et ventilé (un serveur GPU est bruyant et chaud).",
          "Une alimentation électrique adaptée, idéalement avec onduleur.",
          "Un réseau interne cloisonné et un point de raccordement.",
          "Un référent interne (même à temps partiel) pour les décisions d'accès.",
        ],
      },
      {
        kind: "callout",
        title: "Cadre réglementaire : à vérifier selon votre secteur",
        paragraphs: [
          "Selon votre activité, d'autres cadres que le RGPD peuvent s'appliquer (hébergement de données de santé, NIS2, secteur financier…). Vérifiez-les avec votre RSSI ou votre conseil.",
          "Nous ne revendiquons aucune certification d'infrastructure : lorsque votre secteur en exige une, elle doit être portée par l'hébergeur ou l'infrastructure retenue.",
        ],
      },
      {
        kind: "faq",
        title: "Questions fréquentes sur l'IA on-premise en France",
        items: [
          {
            q: "Intervenez-vous partout en France ?",
            a: "Nous intervenons en priorité à Paris et en Île-de-France. Ailleurs en France, nous pouvons accompagner à distance et nous déplacer pour les étapes clés ; précisez votre localisation dans le formulaire.",
          },
          {
            q: "On-premise ou hébergeur français : que choisir ?",
            a: "Le serveur dans vos locaux donne le contrôle le plus direct et permet un réseau isolé. L'hébergeur français évite les contraintes matérielles et reste sous votre contrôle logique. Nous comparons les deux à l'audit.",
          },
          {
            q: "Faut-il une salle serveur ?",
            a: "Pas toujours : un poste GPU peut se loger dans un local technique ventilé. Un serveur rack demande plus de rigueur (baie, alimentation, refroidissement, bruit).",
          },
          {
            q: "Que se passe-t-il en cas de panne ?",
            a: "Cela se prévoit au dimensionnement : sauvegardes, procédure de reprise, éventuellement deuxième machine. Le forfait de maintenance précise délais et périmètre.",
          },
        ],
      },
      relatedIa(`${IA_LOCALE_PATH}/ia-on-premise-france`),
    ],
    cta: {
      title: "Où installer votre IA ?",
      text: "Indiquez votre localisation et votre contexte : nous vous disons quelle option d'hébergement a du sens.",
      intent: "diagnostic",
    },
  },
];
