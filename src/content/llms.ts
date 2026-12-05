import { CASES } from "@/components/studio/work";
import { PAGES } from "./pages";
import { SITE, absoluteUrl } from "./site";
import type { PageDef } from "./types";

/** /llms.txt: a short, readable map of the site for AI assistants. Built from the content registry. */
export function llmsTxt(): string {
  const item = (p: PageDef) => `- [${p.name}](${absoluteUrl(p.path)}): ${p.description}`;
  const byKind = (...kinds: PageDef["kind"][]) =>
    PAGES.filter((p) => kinds.includes(p.kind) && !p.path.startsWith("/secteurs")).map(item).join("\n");
  return `# ${SITE.name}

> ${SITE.description}

Langue du site : français. Basée à ${SITE.city}. Contact : ${SITE.email}.

## Services
${byKind("hub", "service")}

## IA locale, privée et souveraine
${byKind("landing", "intent")}

## Secteurs
${PAGES.filter((p) => p.path.startsWith("/secteurs")).map(item).join("\n")}

## Réalisations
${CASES.map((c) => `- [${c.name}](${absoluteUrl(c.href)}): ${c.category} (${c.stackShort})`).join("\n")}

## Notes
- Aucun prix public : les devis suivent un diagnostic ou un cadrage gratuit.
- L'IA locale réduit l'exposition des données à des tiers ; elle ne rend pas à elle seule un traitement conforme au RGPD.
- BoostAI Consulting ne revendique aucune certification d'infrastructure.
`;
}
