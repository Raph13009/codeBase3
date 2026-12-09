import { IA_COMPLIANCE, IA_LOCALE_PATH } from "../ia-locale";
import type { Block, Link, PageDef } from "../types";

/** /secteurs hub and one page per target profession. */

const UPDATED = "2026-12-05";
const HOME = { label: "Home", href: "/" };
const SECTEURS = { label: "Secteurs", href: "/secteurs" };

const others = (exclude: string): Block => ({
  kind: "related",
  title: "Autres ressources",
  links: (
    [
      { label: "On-premises AI installation in companies", href: IA_LOCALE_PATH, text: "Full support, from diagnostic to maintenance." },
      { label: "Serveur IA NVIDIA", href: `${IA_LOCALE_PATH}/serveur-ia-nvidia-entreprise`, text: "Size the hardware." },
      { label: "Private ChatGPT alternative", href: `${IA_LOCALE_PATH}/alternative-privee-chatgpt`, text: "Ce que l'on retrouve et ce que l'on perd." },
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
  title: "Private AI par secteur : avocats, notaires, comptables",
  description:
    "Private on-prem AI for regulated professions and industry: law firms, notaries, accountants, industrials. Use cases and support.",
  h1: "Private AI for professions whose data must not leave",
  eyebrow: "Secteurs",
  intro:
    "Lawyers, notaries, accountants, industrials: organisations where confidentiality is an obligation or a competitive advantage. Here is what on-prem AI brings them.",
  facts: [
    ["Point commun", "Des documents sensibles et un besoin de les exploiter plus vite"],
    ["Solution", "AI that runs on your server, wired to your documents"],
    ["To get started", "Diagnostic gratuit"],
  ],
  breadcrumb: [HOME, SECTEURS],
  updated: UPDATED,
  keywords: ["Private AI for regulated professions", "IA locale cabinet", "IA confidentielle entreprise"],
  blocks: [
    {
      kind: "cards",
      title: "Four professions, neighbouring challenges",
      items: [
        { title: "Cabinets d'avocats", text: "Case files, opinions, consultations: professional secrecy requires control over where data goes.", href: "/secteurs/avocats", tag: "Secret professionnel" },
        { title: "Notaires", text: "Actes, successions, compromis : des documents denses et strictement confidentiels.", href: "/secteurs/notaires", tag: "Confidentiality" },
        { title: "Experts-comptables", text: "Hundreds of client files and heterogeneous documents to work with.", href: "/secteurs/experts-comptables", tag: "Secret professionnel" },
        { title: "Industriels", text: "Plans, processes, quality: know-how to protect, sometimes on isolated sites.", href: "/secteurs/industrie", tag: "Know-how" },
      ],
    },
    {
      kind: "lede",
      title: "Why on-prem AI for these professions",
      paragraphs: [
        "These professions handle documents that cannot be entrusted to a service whose processing chain and jurisdiction you do not control. On-prem AI lets you get the most from them (search, summary, drafting) while keeping documents in-house.",
      ],
    },
    others("/secteurs"),
  ],
  cta: {
    title: "Is your profession not listed?",
    text: "The principles are the same for any organisation that handles sensitive data. Describe your context and we will tell you whether on-prem AI makes sense.",
    intent: "diagnostic",
  },
};

export const sectorPages: PageDef[] = [
  {
    path: "/secteurs/avocats",
    kind: "sector",
    name: "Avocats",
    title: "Private AI pour cabinet d'avocats | BoostAI Consulting",
    description:
      "Private AI for law firms: search case files, summarise exhibits, draft templates, on a firm server. Professional secrecy and GDPR: the framework.",
    h1: "Private AI pour cabinet d'avocats",
    eyebrow: "Secteurs · Avocats",
    intro:
      "Search twenty years of files, summarise exhibits, prepare a first draft: AI that runs inside the firm, without files leaving to a vendor.",
    facts: [
      ["Enjeu", "Professional secrecy and client-file confidentiality"],
      ["Solution", "AI assistant on a firm server, wired to your files"],
      ["Taille type", "Essential or Team offer depending on the number of lawyers"],
      ["Garde-fou", "Relecture humaine de toute production"],
    ],
    breadcrumb: [HOME, SECTEURS, { label: "Avocats", href: "/secteurs/avocats" }],
    updated: UPDATED,
    keywords: ["Private AI cabinet d'avocats", "lawyer AI confidentiality", "IA locale avocats", "secret professionnel IA"],
    serviceType: "Private AI for law firms",
    blocks: [
      {
        kind: "lede",
        title: "In short",
        paragraphs: [
          "Private AI for a law firm is an assistant that runs on a firm server (or a chosen host) and works on case files, opinions, consultations and templates, without sending them externally. It speeds up research and prep; review and decisions stay with the lawyer.",
        ],
      },
      {
        kind: "cards",
        title: "Cas d'usage concrets",
        items: [
          { title: "Recherche dans les dossiers du cabinet", text: "Find a precedent, an argument or a clause in natural language, with a link back to the source document." },
          { title: "Exhibit summary and timeline", text: "Condense bulky exhibits and order the facts, to speed up first reading." },
          { title: "Trames d'actes et de conclusions", text: "Produce a first draft from your own templates, to review and correct." },
          { title: "Revue de contrats", text: "Compare versions and spot unusual or missing clauses." },
          { title: "Veille interne", text: "Interroger la base de connaissances du cabinet (notes, consultations, formations)." },
          { title: "Letters and standard replies", text: "Draft letters consistent with the firm's style." },
        ],
      },
      framing("avocats", "Le secret professionnel s'applique aux dossiers de vos clients."),
      {
        kind: "list",
        tone: "dont",
        title: "What AI does not do for you",
        items: [
          "It can be wrong or invent a reference: every output must be reviewed and verified.",
          "Elle ne remplace pas la recherche juridique sur des sources officielles.",
          "It does not take on your liability for you: the firm's usage policy should say so.",
        ],
      },
      {
        kind: "steps",
        title: "Comment cela se passe",
        items: [
          { title: "Diagnostic gratuit", text: "Firm size, current tools, relevant files, security constraints." },
          { title: "Dimensionnement et installation", text: "A server sized for the number of lawyers, installed and secured at the firm." },
          { title: "Connection to your files", text: "Indexing the DMS or shares, with access rights handled file by file." },
          { title: "Formation et charte d'usage", text: "Onboarding for lawyers and staff, draft usage policy for the firm to approve." },
        ],
      },
      {
        kind: "faq",
        title: "FAQ : IA et cabinet d'avocats",
        items: [
          {
            q: "Peut-on utiliser ChatGPT dans un cabinet d'avocats ?",
            a: "It depends on what you put in and the guarantees of the service used. Professional secrecy calls for great caution with external services. On-prem AI removes that question for case files: they stay in the firm. Validate your policy with your governing bodies.",
          },
          {
            q: "Les dossiers de nos clients sont-ils visibles de tous les collaborateurs ?",
            a: "Not necessarily. Access rights are handled source by source at the audit: the firm can separate sensitive files or limit spaces by team.",
          },
          {
            q: "What hardware for a 10-lawyer firm?",
            a: "Often a server or workstation with one or two professional GPUs, confirmed by a test on your documents. We size it during the diagnostic.",
          },
          {
            q: "L'IA est-elle conforme au RGPD ?",
            a: "It helps limit data exposure, but compliance remains your responsibility: legal basis, register, client notice, retention periods. We document technical measures; we do not give legal advice.",
          },
        ],
      },
      others("/secteurs/avocats"),
    ],
    cta: {
      title: "Diagnostic gratuit pour votre cabinet",
      text: "A few questions about your firm: we come back with a first analysis and a ballpark figure.",
      intent: "diagnostic",
    },
  },
  {
    path: "/secteurs/notaires",
    kind: "sector",
    name: "Notaires",
    title: "Private AI for notaries and offices | BoostAI Consulting",
    description:
      "Private AI for notaries: extract data from exhibits, draft deed templates, search office deeds, on an office server. Framework and limits.",
    h1: "Private AI for notaries and notarial offices",
    eyebrow: "Secteurs · Notaires",
    intro:
      "Dense files, structured deeds and absolute confidentiality: ideal ground for an assistant that stays in the office.",
    facts: [
      ["Enjeu", "Confidentiality des actes et des dossiers"],
      ["Solution", "AI assistant on an office server, wired to your files"],
      ["Taille type", "Essential or Team depending on headcount"],
      ["Garde-fou", "Relecture et validation par le notaire"],
    ],
    breadcrumb: [HOME, SECTEURS, { label: "Notaires", href: "/secteurs/notaires" }],
    updated: UPDATED,
    keywords: ["IA notaire", "Private AI for notarial offices", "IA locale notaires", "deed confidentiality AI"],
    serviceType: "Private AI pour notaires",
    blocks: [
      {
        kind: "lede",
        title: "In short",
        paragraphs: [
          "Private AI for notaries is an assistant installed on an office server that works on its files, deed templates and documentation, without handing them to an external service. It saves time on repetitive reading, extraction and prep, under the notary's control.",
        ],
      },
      {
        kind: "cards",
        title: "Cas d'usage concrets",
        items: [
          { title: "Extracting information from exhibits", text: "Spot civil status, property designation and origin of ownership in file exhibits, to pre-fill and verify." },
          { title: "Trames d'actes", text: "Prepare a draft from the office's templates, to review and finalise." },
          { title: "Search in the office's deeds", text: "Find a clause, a precedent or wording in natural language." },
          { title: "Courriers aux clients", text: "Draft clear reply projects consistent with the office's style." },
          { title: "Suivi de dossiers", text: "Summarise a file's status and list missing exhibits." },
        ],
      },
      framing("notaires", "A notarial office's files contain sensitive personal and estate data."),
      {
        kind: "list",
        tone: "dont",
        title: "What AI does not do for you",
        items: [
          "It does not draft an authentic deed: the notary keeps responsibility for every deed.",
          "It can be wrong or omit information: every extraction is checked against the exhibit.",
          "It does not replace the profession's regulated business tools.",
        ],
      },
      {
        kind: "faq",
        title: "FAQ: AI and notarial offices",
        items: [
          {
            q: "Can AI draft a deed?",
            a: "It can prepare a draft from your templates, but the deed remains the notary's work, who reviews, adapts and takes responsibility for it.",
          },
          {
            q: "Can it connect to our deed-drafting software?",
            a: "Depending on the software, via exports or available interfaces. We assess it at the audit, with no promise before seeing your environment.",
          },
          {
            q: "Where are analysed files stored?",
            a: "On your server. Indexing stays in the office, and the server can be isolated from the internet.",
          },
          {
            q: "What office size is concerned?",
            a: "From a few staff to larger offices: sizing adapts to real usage.",
          },
        ],
      },
      others("/secteurs/notaires"),
    ],
    cta: {
      title: "Free diagnostic for your office",
      text: "Describe your office and tools: we come back with a first analysis.",
      intent: "diagnostic",
    },
  },
  {
    path: "/secteurs/experts-comptables",
    kind: "sector",
    name: "Experts-comptables",
    title: "Private AI pour experts-comptables | BoostAI Consulting",
    description:
      "Private AI for accounting firms: extract documents, internal documentation, case summaries, on a firm server. Framework and limits.",
    h1: "Private AI pour cabinets d'expertise comptable",
    eyebrow: "Secteurs · Experts-comptables",
    intro:
      "Heterogeneous documents, hundreds of files and recurring questions: an assistant that processes your clients' data without handing it to a third party.",
    facts: [
      ["Enjeu", "Client-file confidentiality and document volume"],
      ["Solution", "Assistant IA sur un serveur du cabinet"],
      ["Taille type", "Team for a structured firm"],
      ["Garde-fou", "Human control of figures and entries"],
    ],
    breadcrumb: [HOME, SECTEURS, { label: "Experts-comptables", href: "/secteurs/experts-comptables" }],
    updated: UPDATED,
    keywords: ["IA expert-comptable", "Private AI cabinet comptable", "on-prem AI accounting", "accounting document extraction"],
    serviceType: "Private AI pour experts-comptables",
    blocks: [
      {
        kind: "lede",
        title: "In short",
        paragraphs: [
          "Private AI for an accounting firm is an assistant on a firm server that extracts accounting documents, queries internal documentation and prepares summaries, without client data leaving the firm. Control of the figures stays human.",
        ],
      },
      {
        kind: "cards",
        title: "Cas d'usage concrets",
        items: [
          { title: "Document data extraction", text: "Read invoices, statements and contracts and extract structured data, to be checked." },
          { title: "Interrogation de la documentation interne", text: "Find a procedure, a note or firm guidance in natural language." },
          { title: "Case summaries", text: "Summarise a file, a meeting or a bundle to prepare a client meeting." },
          { title: "Courriers et relances", text: "Draft standard letters adapted to each client." },
          { title: "Aide aux collaborateurs juniors", text: "Give access to firm knowledge without always needing seniors." },
        ],
      },
      framing("experts-comptables", "Your clients' files fall under professional secrecy and contain sensitive financial data."),
      {
        kind: "list",
        tone: "dont",
        title: "What AI does not do for you",
        items: [
          "It can misread a document or get an amount wrong: extractions are checked.",
          "It replaces neither your accounting software nor your controls.",
          "It does not give binding tax advice: responsibility stays with the practitioner.",
        ],
      },
      {
        kind: "faq",
        title: "FAQ : IA et cabinet comptable",
        items: [
          {
            q: "Can AI enter the bookkeeping for me?",
            a: "It can pre-extract information from documents, but posting and control stay your responsibility. We aim to save time on reading, not blind automation.",
          },
          {
            q: "Peut-elle se brancher sur notre logiciel comptable ?",
            a: "Depending on the vendor's interfaces. We assess this at the audit and do not promise integration before seeing your environment.",
          },
          {
            q: "Pourquoi pas un service en ligne ?",
            a: "It is a possible choice, with contractual guarantees. On-prem AI is justified when you want client data not to leave the firm.",
          },
          {
            q: "What firm size is concerned?",
            a: "From a few staff to several dozen. Sizing depends on concurrent users.",
          },
        ],
      },
      others("/secteurs/experts-comptables"),
    ],
    cta: {
      title: "Diagnostic gratuit pour votre cabinet",
      text: "Describe your firm and tools: we come back with a first analysis.",
      intent: "diagnostic",
    },
  },
  {
    path: "/secteurs/industrie",
    kind: "sector",
    name: "Industrie",
    title: "IA locale pour industriels et PME industrielles",
    description:
      "On-prem AI for industry: technical documentation, maintenance, quality, network isolated from the internet. An assistant that keeps plans and processes in the plant.",
    h1: "IA locale pour industriels et PME industrielles",
    eyebrow: "Secteurs · Industrie",
    intro:
      "Plans, processes, manuals, quality history: know-how that must not leave, sometimes on poorly connected or offline sites.",
    facts: [
      ["Enjeu", "Know-how protection, scattered documentation"],
      ["Solution", "AI assistant on a site server, optionally isolated from the internet"],
      ["Taille type", "Team or Organisation depending on the number of sites"],
      ["Garde-fou", "Validation by quality and security teams"],
    ],
    breadcrumb: [HOME, SECTEURS, { label: "Industrie", href: "/secteurs/industrie" }],
    updated: UPDATED,
    keywords: ["IA locale industrie", "IA documentation technique", "IA maintenance industrielle", "air-gapped AI"],
    serviceType: "IA locale pour l'industrie",
    blocks: [
      {
        kind: "lede",
        title: "In short",
        paragraphs: [
          "On-prem AI for industry is an assistant installed on a site or group server that works on technical documentation, maintenance procedures and quality history, without plans, processes or production data leaving the company. It can run on a network isolated from the internet.",
        ],
      },
      {
        kind: "cards",
        title: "Cas d'usage concrets",
        items: [
          { title: "Documentation technique et maintenance", text: "Query manuals, diagrams and procedures in natural language, with a link to the source." },
          { title: "Quality history", text: "Find similar non-conformities and their corrective actions." },
          { title: "Aide aux techniciens sur site", text: "Give access to company knowledge at the machine, even offline." },
          { title: "Technical writing and translation", text: "Produce and translate documents from your reference material." },
          { title: "Agents sur vos processus", text: "Automate administrative or reporting tasks wired to your tools." },
        ],
      },
      {
        kind: "callout",
        title: "Security, regulation and responsibilities",
        paragraphs: [
          "Depending on your activity, frameworks like NIS2 or customer requirements may apply: check with your CISO. On-prem AI alone is not compliance.",
          IA_COMPLIANCE[1],
          "Nous ne revendiquons aucune certification d'infrastructure ; nous documentons l'architecture et les mesures techniques mises en place.",
        ],
      },
      {
        kind: "list",
        tone: "dont",
        title: "What AI does not do for you",
        items: [
          "It does not replace quality or security team validation: a generated procedure is reviewed.",
          "It is not a functional safety system: it does not drive the machine.",
          "It depends on the quality of your documentation: a messy corpus gives poor answers.",
        ],
      },
      {
        kind: "faq",
        title: "FAQ : IA locale et industrie",
        items: [
          {
            q: "L'IA peut-elle fonctionner sur un site sans Internet ?",
            a: "Yes. Once installed, it can run on an isolated network; updates are then done in a controlled way.",
          },
          {
            q: "Peut-on la brancher sur notre GMAO ou notre ERP ?",
            a: "Depending on available interfaces. We assess options at the audit, with no promise before seeing your environment.",
          },
          {
            q: "How to handle several sites?",
            a: "Depending on architecture: one server per site, a central server or a mix. That is what the Organisation offer covers.",
          },
          {
            q: "Our documents are in mixed shape: is that a problem?",
            a: "It is common. A sorting and cleanup phase is part of document integration; source quality determines answer quality.",
          },
        ],
      },
      others("/secteurs/industrie"),
    ],
    cta: {
      title: "Diagnostic gratuit pour votre site industriel",
      text: "Describe your site, documentation and network constraints: we come back with a first analysis.",
      intent: "diagnostic",
    },
  },
];
