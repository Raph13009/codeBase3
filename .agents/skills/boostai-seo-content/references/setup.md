# Configuration, connexions, planification

## Prérequis

- Travailler dans le dépôt **Next.js** de production (`next.config.ts` présent). L'ancien projet Vite n'est plus déployé.
- Node 20 ou plus, dépendances du dépôt installées (`npm i` : `marked`, `yaml`, `sharp`).
- Composio connecté à Google Search Console, avec accès à `sc-domain:boostaiconsulting.com`. Vérifier avec `COMPOSIO_MANAGE_CONNECTIONS`.
- Aucune clé supplémentaire : Wikimedia Commons et l'autocomplete Google sont publics.

## Connexions et alternatives

| Besoin | Outil | Si indisponible |
| --- | --- | --- |
| Search Console | Composio, `GOOGLE_SEARCH_CONSOLE_SEARCH_ANALYTICS_QUERY` | Export CSV manuel, ou continuer sans et l'écrire dans le rapport |
| Tendances | Composio, `SERPAPI_TRENDS_SEARCH` (portefeuille Composio à recharger) | `suggest.mjs`, sans volumes |
| Recherche et lecture de pages | WebSearch et WebFetch | Source alternative, signaler la page non lue |
| Images | `image.mjs` (Wikimedia Commons) | `--url` avec une image dont la licence est vérifiée à la main |

## Réglages (`config.json`)

`mode` (`draft` ou `publish`), `siteUrl`, `gscProperty`, `author`, `competitors`, `minImpressionsForSignal`, `reviewAfterDays`.

## Stockage

- Contenu : `content/blog/<slug>.md`, images : `public/blog/<slug>/cover.webp`.
- Historique minimal : `content/blog/history.json` (sujet, mots clés, sources, dates, URL, score, métriques).
- Affichage : les routes Next `/blog` et `/blog/[slug]` lisent `content/blog` au build (`src/lib/blog-server.ts`). Un `.md` en `status: published` apparaît seul sur le site, dans la catégorie, dans `sitemap-pages.xml` et `llms.txt`.

## Publication

Brouillon : relire dans `npm run dev` (http://localhost:8080/blog/<slug>), corriger, puis `publish.mjs <slug>`.
Automatique : `publish.mjs <slug> --push` valide, passe `status: published`, commit et push. Vercel déploie depuis git ; l'article apparaît sur `/blog`, dans sa catégorie, dans `sitemap.xml` et `llms.txt`. Contrôle après build : `check-index.mjs <slug>`.

## Planification

Un run hebdomadaire suffit. Exemple d'invite à planifier (Cursor Automations ou cron + CLI d'agent) :

> Exécute le skill boostai-seo-content en suivant son workflow. Respecte `config.json` > `mode`. Termine par le rapport au format `references/report.md`.

Garder `mode: draft` tant que les premiers articles n'ont pas été relus. Passer à `publish` seulement ensuite, et garder la relecture humaine pour les sujets juridiques ou chiffrés.

## Économie de jetons

Ne pas relire les articles existants en entier : `inventory.mjs` donne titres, mots clés et chemins. Ne lire que les pages concurrentes utiles. Les scripts compactent les données Search Console en quelques dizaines de lignes.
