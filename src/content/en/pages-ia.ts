import { IA_COMPARE, IA_COMPLIANCE, IA_FAQ, IA_LOCALE_PATH, IA_NOT_FOR, IA_STEPS } from "../ia-locale";
import type { Block, PageDef } from "../types";

/** /services/ia-locale (flagship landing) and its intent pages. */

const UPDATED = "2026-12-05";

const IA = { label: "IA locale", href: IA_LOCALE_PATH };
const HOME = { label: "Home", href: "/" };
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
  title: "Local AI and the GDPR: What changes, and what doesn't",
  paragraphs: [...IA_COMPLIANCE],
});

const relatedIa = (exclude: string): Block => ({
  kind: "related",
  title: "Going further",
  links: [
    { label: "Local AI for business", href: IA_LOCALE_PATH, text: "Our comprehensive support, from diagnosis to maintenance." },
    {
      label: "Sovereign AI in business",
      href: `${IA_LOCALE_PATH}/ia-souveraine-entreprise`,
      text: "What sovereignty really entails, and its limits.",
    },
    {
      label: "Serveur IA NVIDIA",
      href: `${IA_LOCALE_PATH}/serveur-ia-nvidia-entreprise`,
      text: "Size the video memory, the GPU, and the rest of the server.",
    },
    {
      label: "Local LLM deployment",
      href: `${IA_LOCALE_PATH}/deploiement-llm-local`,
      text: "Inference engine, interface, document search, access.",
    },
    {
      label: "Private ChatGPT alternative",
      href: `${IA_LOCALE_PATH}/alternative-privee-chatgpt`,
      text: "What we find, what we lose, what we gain.",
    },
    {
      label: "On-premise AI in France",
      href: `${IA_LOCALE_PATH}/ia-on-premise-france`,
      text: "On-site, in a colocation facility, or with a French hosting provider.",
    },
    { label: "Private AI for law firms", href: "/secteurs/avocats", text: "Secret professionnel et dossiers clients." },
  ].filter((l) => l.href !== exclude),
});

export const landingIaLocale: PageDef = {
  path: IA_LOCALE_PATH,
  kind: "landing",
  name: "IA locale",
  title: "On-Premise AI Implementation for Businesses | BoostAI Consulting",
  description:
    "Local, private and sovereign AI installation for businesses: audit, NVIDIA GPU server, document integration, training, maintenance. Free diagnostic.",
  h1: "On-premises AI installation in companies",
  eyebrow: "Local, private and sovereign AI",
  intro:
    "An AI assistant that works on your documents without them leaving your company. We audit, size the GPU server, install, connect your sources, train your teams and provide maintenance.",
  facts: [
    ["For whom", "Cabinets d'avocats, notaires, experts-comptables, industriels, PME et ETI"],
    ["Where the AI runs", "On a server that you control: your premises or a hosting provider of your choice"],
    ["What we do", "Audit, GPU sizing, installation, integration, training, maintenance"],
    ["To start", "A free assessment, with no obligation"],
  ],
  breadcrumb: [HOME, SERVICES, IA],
  updated: UPDATED,
  keywords: [
    "installation IA locale entreprise",
    "Enterprise private AI",
    "IA souveraine",
    "serveur IA NVIDIA",
    "LLM local",
    "private alternative to ChatGPT",
    "IA on-premise France",
  ],
  serviceType: "On-premises AI installation in companies",
  blocks: [
    {
      kind: "lede",
      id: "en-bref",
      title: "In short",
      paragraphs: [
        "A local AI is an artificial intelligence assistant (language model, chatbot, search in your documents) that runs on a server you control rather than on a provider's cloud. Your questions and documents do not leave your environment.",
        "BoostAI Consulting, a software and AI development agency based in Paris, handles the entire project: audit, GPU server sizing, installation, document integration, training and maintenance. It is particularly suitable for organizations that handle confidential data: law firms, notaries, chartered accountants, and industrial companies.",
      ],
    },
    { kind: "steps", id: "methode", title: "From audit to maintenance, in six steps", intro: "End-to-end support, with a deliverable at each stage.", items: IA_STEPS.map((s) => ({ title: s.title, text: s.text, deliverable: s.deliverable })) },
    {
      kind: "offers",
      id: "offres",
      title: "Offers tailored to the size of your organization",
      intro: "Three starting levels, tailored to your diagnosis. The figures for equipment and lead times are indicative and will be confirmed during the design phase.",
    },
    {
      kind: "usecases",
      id: "cas-usage",
      title: "Specific use cases, by profession",
      intro: "What our target clients can do from the very first scope, without exposing their files.",
    },
    {
      kind: "quiz",
      id: "autodiagnostic",
      title: "Does local AI make sense to you?",
      intro: "Six questions to identify your needs and prepare the assessment. The result is indicative: it does not constitute legal advice or a compliance opinion.",
    },
    compareTable("Online AI or Local AI: An Honest Comparison"),
    {
      kind: "list",
      id: "limites",
      tone: "dont",
      title: "When local AI is not the right choice",
      intro: "We prefer to tell you during the audit rather than after the installation.",
      items: [...IA_NOT_FOR],
    },
    complianceCallout(),
    { kind: "faq", id: "faq", title: "Frequently Asked Questions About Local AI in Business", items: IA_FAQ },
    relatedIa(IA_LOCALE_PATH),
  ],
  cta: {
    title: "Book your free diagnostic",
    text: "Describe your structure and your uses in two minutes. We will respond with an initial analysis: the relevance of local AI for you, the scale of the hardware required, and the next steps.",
    intent: "diagnostic",
  },
};

export const intentPages: PageDef[] = [
  {
    path: `${IA_LOCALE_PATH}/ia-souveraine-entreprise`,
    kind: "intent",
    name: "IA souveraine",
    title: "Sovereign AI for business: What it entails",
    description:
      "Sovereign AI in business: controlled data, infrastructure, models and operations. Definition, levels of sovereignty, limitations and implementation.",
    h1: "Sovereign AI in business: What it means in practical terms",
    eyebrow: "Local AI · Sovereignty",
    intro:
      "Sovereign has become a marketing term. Here is what it means when you actually implement AI in a company, and where its limits lie.",
    facts: [
      ["Principe", "Mastering data, infrastructure, models and operations"],
      ["Models", "Open models, whose origin and license are documented"],
      ["Hosting", "Your premises or a European hosting provider of your choice"],
      ["Limite", "Sovereignty does not mean total absence of dependence"],
    ],
    breadcrumb: [HOME, SERVICES, IA, { label: "IA souveraine", href: `${IA_LOCALE_PATH}/ia-souveraine-entreprise` }],
    updated: UPDATED,
    keywords: ["IA souveraine entreprise", "IA souveraine France", "digital sovereignty", "Private AI"],
    blocks: [
      {
        kind: "lede",
        title: "In short",
        paragraphs: [
          "Sovereign AI is AI for which the company controls the data, infrastructure, models and operation, without relying on a provider subject to a foreign jurisdiction to process them. In practice: open models, a server under your control (on your premises or with a European hosting provider), and data that does not leave this perimeter.",
        ],
      },
      {
        kind: "cards",
        title: "Four levels of sovereignty to distinguish",
        intro: "When a provider talks about sovereign AI, ask at what level.",
        items: [
          { title: "Data", text: "Where they are stored and processed, who can access them, and whether they are used to train other models." },
          { title: "L'infrastructure", text: "Who owns and administers the server, and under which jurisdiction the operator falls." },
          { title: "The model", text: "Its origin, its license, and your ability to change it without redoing the entire project (reversibility)." },
          { title: "L'exploitation", text: "Who updates, supervises and troubleshoots, with what remote access and what traceability." },
        ],
      },
      {
        kind: "table",
        title: "What are the options for enterprise AI?",
        head: ["Option", "Data control", "Effort d'exploitation"],
        rows: [
          ["Cloud service from a non-European provider", "Governed by contract, outside your technical control", "Aucun"],
          ["Cloud from a European provider", "Stronger legal foundation, shared infrastructure", "Faible"],
          ["Dedicated server with a European hosting provider", "Dedicated machine, controlled access", "Moyen"],
          ["On-premise server", "Maximum: Physical and network access", "Higher, can be shared through maintenance"],
        ],
        note: "There is no universally better option: the right choice depends on the sensitivity of the data and your operational capacity.",
      },
      {
        kind: "callout",
        title: "Sovereignty is not autarky",
        paragraphs: [
          "An NVIDIA server is designed by an American company, and open models come from France, the United States, China or elsewhere, under different licenses (Apache 2.0, MIT, community licenses with restrictions).",
          "What we can control: where the models run, who accesses them, what data flows, and how to change models or hardware. We document these choices so that you can explain them to your management, your customers, or your DPO.",
        ],
      },
      complianceCallout(),
      {
        kind: "faq",
        title: "Frequently Asked Questions About Sovereign AI",
        items: [
          {
            q: "Should a sovereign AI use a French model?",
            a: "Not necessarily. What matters is that the model runs at your location and that its license permits your use. French models exist and can be selected when they meet the need; we compare several models using your own documents.",
          },
          {
            q: "Does sovereign mean certified?",
            a: "No. We do not claim any infrastructure certification. When your sector requires one (hosting of health data, SecNumCloud certification, etc.), it must be provided by the hosting provider or the infrastructure chosen.",
          },
          {
            q: "What is the difference compared to an AI hosted in France?",
            a: "AI hosted in France remains a service operated by a third party. Sovereign AI, in the strict sense, runs on an infrastructure that you control, with models that you can change.",
          },
          {
            q: "What is the additional cost compared to a cloud subscription?",
            a: "It is necessary to invest in hardware and in setup, and then in maintenance. The equation becomes favorable with many users, intensive use, or confidentiality constraints that exclude the cloud.",
          },
        ],
      },
      relatedIa(`${IA_LOCALE_PATH}/ia-souveraine-entreprise`),
    ],
    cta: {
      title: "Let's talk about your context",
      text: "A free assessment helps determine the right level of sovereignty for your data, without over-provisioning.",
      intent: "diagnostic",
    },
  },
  {
    path: `${IA_LOCALE_PATH}/serveur-ia-nvidia-entreprise`,
    kind: "intent",
    name: "Serveur IA NVIDIA",
    title: "NVIDIA AI server for business: getting the size right",
    description:
      "Which NVIDIA AI server is right for your company? Video memory, GPU (RTX, L40S, H100, etc.), memory, storage, power supply: sizing method and orders of magnitude.",
    h1: "NVIDIA Enterprise AI Server: How to Size It",
    eyebrow: "Local AI · Hardware",
    intro:
      "The GPU's video memory determines which models you can run, and the rest of the server determines the smoothness of use. Here is the method we use.",
    facts: [
      ["Criterion #1", "GPU video memory (VRAM)"],
      ["Criterion #2", "Number of Simultaneous Users"],
      ["Don't forget", "Power supply, cooling, noise, UPS, network"],
      ["Approche", "Size based on models and uses, then compare 2 to 3 configurations"],
    ],
    breadcrumb: [HOME, SERVICES, IA, { label: "Serveur IA NVIDIA", href: `${IA_LOCALE_PATH}/serveur-ia-nvidia-entreprise` }],
    updated: UPDATED,
    keywords: ["serveur IA NVIDIA entreprise", "serveur GPU LLM", "VRAM LLM", "RTX 4090 LLM", "H100 entreprise"],
    blocks: [
      {
        kind: "lede",
        title: "In short",
        paragraphs: [
          "To run a language model locally, the determining factor is the video memory of NVIDIA cards: the model must fit within it, with room for each user's context. A workstation equipped with a 24 or 32 GB card is sufficient for a small team; beyond that, we switch to professional cards with 48 to 96 GB or to data center GPUs.",
          "There is no one-size-fits-all configuration: we scale based on your models, your usage, and the number of simultaneous users.",
        ],
      },
      {
        kind: "table",
        id: "vram",
        title: "How much video memory for which model?",
        intro: "Orders of magnitude for dense models, excluding long context. Mixture-of-experts models behave differently.",
        head: ["Model size", "In 4-bit (quantised)", "In 16 bits (full precision)"],
        rows: [
          ["7 billion parameters", "5 or 6", "environ 14 Go"],
          ["14 milliards", "9 to 11 GB", "environ 28 Go"],
          ["32 milliards", "20 to 24 GB", "environ 64 Go"],
          ["70 milliards", "40 to 48", "environ 140 Go"],
        ],
        note: "Rule of thumb: approximately 0.5 to 0.7 GB per billion parameters in 4 bits, 2 GB in 16 bits, plus a margin for the context cache, which increases with the length of the documents and the number of simultaneous users.",
      },
      {
        kind: "table",
        id: "cartes",
        title: "The NVIDIA graphics card families we are comparing",
        intro: "Manufacturer specifications to check at the time of purchase: ranges and availability change.",
        head: ["Carte", "Video memory", "Positionnement", "Usage typique"],
        rows: [
          ["GeForce RTX 4090", "24 Go", "High end consumer brands", "Test position, small team"],
          ["GeForce RTX 5090", "32 Go", "High end consumer brands", "Test position, small team"],
          ["RTX 6000 Ada", "48 Go", "Professional workstation", "Team, medium to large templates"],
          ["RTX PRO 6000 Blackwell", "96 Go", "Professional workstation", "Large models on a single board"],
          ["L40S", "48 Go", "Data center server", "Serveurs rackables, usage continu"],
          ["H100", "80 Go", "High-speed data center", "Nombreux utilisateurs, forte charge"],
          ["H200", "141 Go", "High-speed data center", "Very large models, heavy load"],
        ],
        note: "GeForce cards are designed for workstations: their licensing terms and their durability in continuous operation are verified before use as a server in a business setting.",
      },
      {
        kind: "cards",
        title: "Beyond the GPU: What else matters",
        items: [
          { title: "Memory and CPU", text: "RAM that is at least equal to the video memory makes it easier to load models and search for documents." },
          { title: "Stockage", text: "Fast NVMe drives for loading models, plus a volume for your documents and their indexes." },
          { title: "Alimentation et refroidissement", text: "Each card consumes several hundred watts: electricity, ventilation and noise should be expected from the outset." },
          { title: "Availability", text: "UPS, backups, possibly a second machine: the level depends on how critical the tool is to your business." },
          { title: "Network", text: "Access from workstations, partitioning, possible remote access: the server must integrate seamlessly into your network." },
          { title: "Scalability", text: "Planning for the addition of a card or node avoids having to replace everything the next time usage increases." },
        ],
      },
      {
        kind: "steps",
        title: "How we size",
        items: [
          { title: "Cas d'usage et documents", text: "Volume, length and confidentiality of documents, number of users, simultaneous use." },
          { title: "Model choice", text: "Test on your own documents with several templates open to determine the required size." },
          { title: "Comparison of configurations", text: "Two to three priced options, from the most compact to the most scalable." },
          { title: "Purchase and commissioning", text: "You purchase from the reseller of your choice; we can coordinate the order and install the solution." },
        ],
      },
      {
        kind: "faq",
        title: "Frequently Asked Questions about the NVIDIA AI Server",
        items: [
          {
            q: "Which server for 10 users?",
            a: "There is no single answer. For a document assistant, a workstation with one or two 24–48 GB cards may be sufficient, depending on the model and the number of simultaneous requests. We confirm this by testing your documents.",
          },
          {
            q: "Can we use a GeForce RTX card?",
            a: "For a test workstation or a small team, this is often an economical option. For continuous server use, we also consider the driver license, endurance, cooling, and warranty, and offer professional-grade cards if needed.",
          },
          {
            q: "Is it better to buy or rent a GPU server?",
            a: "Renting (cloud GPU) avoids investment, but the data then leaves your perimeter: the main advantage of local AI is lost. Purchasing is justified when confidentiality and regular use are paramount.",
          },
          {
            q: "What fuel consumption and noise level should I expect?",
            a: "Several hundred watts per card under load, and significant fan noise. A workstation is placed in a technical room; a data center server is placed in a rack or in a dedicated room.",
          },
        ],
      },
      relatedIa(`${IA_LOCALE_PATH}/serveur-ia-nvidia-entreprise`),
    ],
    cta: {
      title: "Have your server sized",
      text: "Tell us about your uses and the number of users: we will get back to you with an estimate of the hardware required.",
      intent: "devis",
    },
  },
  {
    path: `${IA_LOCALE_PATH}/deploiement-llm-local`,
    kind: "intent",
    name: "Local LLM deployment",
    title: "Deployment of an on-premises LLM in a company: method",
    description:
      "Deploying an LLM locally: choice of models, inference engine, interface, document retrieval (RAG), access and supervision. Method and architecture.",
    h1: "Deployment of an on-premises LLM in a company",
    eyebrow: "IA locale · Architecture",
    intro:
      "Running a language model on your server is just the first step. Here is the complete architecture that makes the tool useful, secure and maintainable.",
    facts: [
      ["Briques", "Model, inference engine, interface, document search, access, supervision"],
      ["Approche", "Documentary research (RAG) before any retraining"],
      ["Models", "Mistral, Llama, Qwen, Gemma, gpt-oss… depending on the need and the license"],
      ["Starting point", "Tests on your own documents"],
    ],
    breadcrumb: [HOME, SERVICES, IA, { label: "Local LLM deployment", href: `${IA_LOCALE_PATH}/deploiement-llm-local` }],
    updated: UPDATED,
    keywords: ["Local LLM deployment", "LLM on-premise", "RAG entreprise", "vLLM", "Ollama entreprise"],
    blocks: [
      {
        kind: "lede",
        title: "In short",
        paragraphs: [
          "Deploying a local LLM means installing an open language model on your own server, an engine that runs it, a chat interface and a system for searching your documents (RAG), all behind authentication and supervision. The model alone is not enough: it is the integration with your documents that creates value.",
        ],
      },
      {
        kind: "cards",
        title: "The building blocks of a deployment",
        items: [
          { title: "The model", text: "One or more open templates chosen after testing on your documents. Each template has its own license, which must be checked on a case-by-case basis." },
          { title: "The inference engine", text: "The software that runs the model on the GPU: chosen based on the expected load and ease of operation." },
          { title: "L'interface", text: "A chat interface similar to what your teams are familiar with, with assistants for each profession." },
          { title: "Desk research", text: "Your documents are segmented, indexed in a vector database, and retrieved for each question to form the basis of the answer, with sources cited." },
          { title: "Access", text: "Registered accounts, roles, logging, company directory if available." },
          { title: "Supervision", text: "Monitoring of the load, errors, updates and backups." },
        ],
      },
      {
        kind: "table",
        title: "Which inference engine for which context?",
        head: ["Moteur", "Points forts", "Best for"],
        rows: [
          ["llama.cpp / Ollama", "Simplicity, quick installation, good support for quantified models", "Test positions, small teams, first pilots"],
          ["vLLM", "High throughput with many simultaneous requests", "GPU servers shared by many users"],
        ],
        note: "The choice is changing rapidly: we reassess it for each project rather than imposing a single stack.",
      },
      {
        kind: "cards",
        title: "RAG or fine-tuning?",
        items: [
          { title: "The starting point", text: "The template remains unchanged and is based on your up-to-date documents, with sources cited. A new document is available as soon as it is indexed." },
          { title: "Fine-tuning: less frequently", text: "Useful for imposing a very specific style, format or vocabulary. More expensive and needs to be redone with each template change." },
        ],
      },
      {
        kind: "steps",
        title: "Typical flow",
        items: [
          { title: "Cadrage et corpus", text: "Selection of sources, status of access rights, set of test questions." },
          { title: "Prototype", text: "Quick setup on a test workstation or server to compare models and settings." },
          { title: "Installation cible", text: "Deployment on the sized server, security, access." },
          { title: "Indexation et tests", text: "Full indexing, measurement of relevance to your questions, adjustments." },
          { title: "Deployment", text: "Training, supervision, maintenance and development plan." },
        ],
      },
      {
        kind: "faq",
        title: "Frequently Asked Questions About Deploying a Local LLM",
        items: [
          {
            q: "Which model should you choose?",
            a: "It depends on the language, the documents, and the material. We compare several open-source models based on your own questions, and check the license of each one before selecting it.",
          },
          {
            q: "Do we need to retrain the model on our documents?",
            a: "Rarely. Retrieval-augmented generation (RAG) meets most needs, with sourced answers and up-to-date documents. Retraining is warranted for very specific style or format needs.",
          },
          {
            q: "Are the answers reliable?",
            a: "A model can make mistakes or fabricate information. Documentary research reduces this risk by citing sources, but human proofreading remains essential for any use that involves commitment. We reiterate this in the training and the usage guidelines.",
          },
          {
            q: "Can it work without an internet connection?",
            a: "Yes. Once installed, the system can run on an isolated network. Updates are then done in a controlled way, via a managed transfer.",
          },
        ],
      },
      relatedIa(`${IA_LOCALE_PATH}/deploiement-llm-local`),
    ],
    cta: {
      title: "Let's scope your deployment",
      text: "Describe your documents and use cases: we propose an architecture and a ballpark cost.",
      intent: "devis",
    },
  },
  {
    path: `${IA_LOCALE_PATH}/alternative-privee-chatgpt`,
    kind: "intent",
    name: "Private ChatGPT alternative",
    title: "Private ChatGPT alternative pour entreprise",
    description:
      "A private ChatGPT alternative for your company: the same conversation comfort, models on your server. What you keep, what you lose, what you gain.",
    h1: "Une private alternative to ChatGPT pour votre entreprise",
    eyebrow: "On-prem AI · ChatGPT alternative",
    intro:
      "Your teams already use AI assistants, sometimes without a framework. A private alternative gives them the same comfort, on models that run with you.",
    facts: [
      ["Interface", "Chat comparable to what your teams know"],
      ["Data", "Processed on your server"],
      ["Atout", "Search in your own documents, cited sources"],
      ["Limite", "Open models: behind on the most complex reasoning tasks"],
    ],
    breadcrumb: [HOME, SERVICES, IA, { label: "Private ChatGPT alternative", href: `${IA_LOCALE_PATH}/alternative-privee-chatgpt` }],
    updated: UPDATED,
    keywords: ["private ChatGPT alternative", "ChatGPT on a private server", "ChatGPT confidentiel entreprise", "Private AI"],
    blocks: [
      {
        kind: "lede",
        title: "In short",
        paragraphs: [
          "A private ChatGPT alternative is an assistant with a similar conversation interface, but whose models run on your infrastructure: questions and documents do not go to a vendor. It also lets you query your own documents, with cited sources.",
        ],
      },
      {
        kind: "cards",
        title: "What your teams get back",
        items: [
          { title: "Conversation and writing", text: "Rewrite, draft, summarise, translate, in a chat interface." },
          { title: "Analyse de fichiers", text: "Poser des questions sur un PDF, un contrat, un tableau." },
          { title: "Recherche dans vos documents", text: "Interroger l'ensemble de votre base documentaire en langage naturel, avec les sources." },
          { title: "Industry assistants", text: "Assistants preconfigured for a team: instructions, tone, reference documents." },
        ],
      },
      {
        kind: "list",
        tone: "dont",
        title: "What you do not get identically",
        items: [
          "The absolute best reasoning models on the market, often proprietary.",
          "Features that depend on the internet (web browsing, external tools): still possible, but become a security choice to decide together.",
          "Automatic, immediate model updates: that becomes a choice on your side.",
        ],
      },
      compareTable("Cloud service or private assistant: comparison"),
      {
        kind: "callout",
        title: "Et les offres ChatGPT entreprise ?",
        paragraphs: [
          "Enterprise offers from large vendors bring contractual guarantees (for example no training on your data). They remain external services: your data still goes there. For some organisations those guarantees are enough; for others, professional secrecy or security policy requires that data stay with them.",
        ],
      },
      {
        kind: "faq",
        title: "FAQ sur l'private alternative to ChatGPT",
        items: [
          {
            q: "My teams already use ChatGPT: what is the risk?",
            a: "They may paste confidential documents with no framework. A private assistant gives a legitimate alternative and lets you write a clear usage policy. Real risk depends on your data and the account used.",
          },
          {
            q: "Are the models as good as ChatGPT?",
            a: "For document search, summarisation and writing, good open models are very convincing. For very complex reasoning, the best proprietary models often keep the edge. We show you that on your cases.",
          },
          {
            q: "Do teams need training?",
            a: "Yes. Knowing how to ask a question, review an answer and know the tool's limits is what separates a gadget from a real gain. Training is part of the engagement.",
          },
          {
            q: "Combien d'utilisateurs peut-on servir ?",
            a: "It depends on the hardware. Sizing starts from concurrent users and the target model size.",
          },
        ],
      },
      relatedIa(`${IA_LOCALE_PATH}/alternative-privee-chatgpt`),
    ],
    cta: {
      title: "Let's test on your documents",
      text: "Book a free diagnostic: we assess whether a private assistant fits your use cases and what needs to be put in place.",
      intent: "diagnostic",
    },
  },
  {
    path: `${IA_LOCALE_PATH}/ia-on-premise-france`,
    kind: "intent",
    name: "On-premise AI in France",
    title: "On-premise AI in France : installation en entreprise",
    description:
      "On-premise AI in France: server on your premises, in colocation or with a French host. Prerequisites, hosting options, regulatory framework and support.",
    h1: "On-premise AI in France : installer l'IA dans vos murs",
    eyebrow: "IA locale · On-premise",
    intro:
      "On-premise means the AI runs on a server you host. Here are the options, prerequisites and framework to check.",
    facts: [
      ["Option 1", "Server on your premises"],
      ["Option 2", "Baie en colocation, dans un datacenter en France"],
      ["Option 3", "Dedicated server with a French host"],
      ["Intervention", "Paris and Île-de-France first; elsewhere in France depending on the project"],
    ],
    breadcrumb: [HOME, SERVICES, IA, { label: "On-premise AI in France", href: `${IA_LOCALE_PATH}/ia-on-premise-france` }],
    updated: UPDATED,
    keywords: ["IA on-premise France", "On-site AI", "serveur IA dans nos locaux", "AI hosting France"],
    blocks: [
      {
        kind: "lede",
        title: "In short",
        paragraphs: [
          "On-premise AI is AI installed on a server the company hosts itself: on its premises, in a colocation rack or on a dedicated host server. In France, this choice often answers confidentiality (professional secrecy), security or usage-cost control needs.",
        ],
      },
      {
        kind: "table",
        title: "Three ways to host your AI",
        head: ["Option", "Control", "Effort on your side", "Good to know"],
        rows: [
          ["On your premises", "Maximum: Physical and network access", "Space, power, cooling, network", "Ideal for a network isolated from the internet"],
          ["Baie en colocation en France", "Very high", "Travel for on-site work", "Alimentation et refroidissement professionnels"],
          ["Dedicated server with a French host", "Dedicated machine, administered remotely", "Faible", "Different guarantees from a server on your site: compare carefully"],
        ],
      },
      {
        kind: "list",
        tone: "do",
        title: "Prerequisites for a server on your premises",
        items: [
          "A closed, ventilated room (a GPU server is loud and hot).",
          "Adequate power supply, ideally with a UPS.",
          "A segmented internal network and a connection point.",
          "An internal contact (even part-time) for access decisions.",
        ],
      },
      {
        kind: "callout",
        title: "Regulatory framework: check for your sector",
        paragraphs: [
          "Depending on your activity, frameworks beyond GDPR may apply (health data hosting, NIS2, financial sector…). Check them with your CISO or counsel.",
          "We claim no infrastructure certification: when your sector requires one, it must be carried by the host or chosen infrastructure.",
        ],
      },
      {
        kind: "faq",
        title: "FAQ sur l'On-premise AI in France",
        items: [
          {
            q: "Intervenez-vous partout en France ?",
            a: "We work primarily in Paris and Île-de-France. Elsewhere in France, we can support remotely and travel for key steps; note your location in the form.",
          },
          {
            q: "On-premise or French host: which to choose?",
            a: "A server on your premises gives the most direct control and allows an isolated network. A French host avoids hardware constraints and stays under your logical control. We compare both at the audit.",
          },
          {
            q: "Faut-il une salle serveur ?",
            a: "Not always: a GPU workstation can sit in a ventilated technical room. A rack server needs more discipline (cabinet, power, cooling, noise).",
          },
          {
            q: "Que se passe-t-il en cas de panne ?",
            a: "It is planned at sizing: backups, recovery procedure, optionally a second machine. The maintenance package sets SLAs and scope.",
          },
        ],
      },
      relatedIa(`${IA_LOCALE_PATH}/ia-on-premise-france`),
    ],
    cta: {
      title: "Where should you install your AI?",
      text: "Share your location and context: we tell you which hosting option makes sense.",
      intent: "diagnostic",
    },
  },
];
