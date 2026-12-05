# Recherche et sélection du sujet

## Search Console (Composio)

Outil : `GOOGLE_SEARCH_CONSOLE_SEARCH_ANALYTICS_QUERY`, propriété `sc-domain:boostaiconsulting.com`. Passer par `COMPOSIO_SEARCH_TOOLS` pour obtenir le schéma à jour, puis `COMPOSIO_MULTI_EXECUTE_TOOL`. Quatre appels :

| Fichier | dimensions | période |
| --- | --- | --- |
| `q28.json` | `query` | 28 derniers jours |
| `q90.json` | `query` | 90 derniers jours |
| `p28.json` | `page` | 28 derniers jours |
| `p90.json` | `page` | 90 derniers jours |

Utiliser `rowLimit` 1000. Sauvegarder la réponse brute : `analyze.mjs` retrouve le tableau `rows` seul.

`analyze.mjs gsc` sort : requêtes émergentes (absentes ou faibles à 90 jours, présentes à 28), impressions élevées avec peu de clics, positions 5 à 30 (gains rapides). Si le volume total est inférieur à 200 impressions, le script l'écrit : ne pas sur-interpréter.

## Autres signaux

- `suggest.mjs "<amorce>"` : ce que les internautes tapent vraiment, questions comprises. L'ordre est un indice de popularité, pas un volume.
- Recherche web : actualités du trimestre, nouveaux prix, textes réglementaires, questions « People Also Ask » visibles dans les résultats.
- Concurrents : lire leurs articles les mieux placés sur la requête cible. Chercher ce qu'ils n'ont pas : chiffres sourcés, calcul, cas limite, date de mise à jour. Ne rien copier.
- Google Trends : `SERPAPI_TRENDS_SEARCH` via Composio. Indisponible si le portefeuille est vide. Le signaler dans le rapport.

## Doublons et cannibalisation

Avant de décider, lancer `inventory.mjs`. Si une page existante couvre déjà la requête, améliorer cette page plutôt que d'en créer une. Pour un article, modifier le fichier, mettre à jour `updated:` dans le front matter et le journaliser. `validate.mjs` bloque un `primaryKeyword` déjà pris et des titres trop proches.

## Notation

Dans `candidates.json`, une liste d'objets `{ topic, primaryKeyword, intent, seo, competition, freshness, existing }`, notes de 0 à 5 (`intent` : valeur commerciale pour BoostAI, `seo` : demande et potentiel, `competition` : 5 = très difficile, `existing` : URL si le sujet est déjà couvert). `analyze.mjs score` pondère (intention 3, demande 2, fraîcheur 1,5, facilité 1,5), note sur 100 et classe. Le volume seul ne décide pas : un sujet à faible volume lu par un décideur qui compare des devis vaut mieux qu'un sujet générique.

Sujets prioritaires : IA locale et souveraine, serveurs IA, développement logiciel, agents IA, automatisations, applications métier, transformation numérique.

## Articles existants

`analyze.mjs performance p90.json p28.json` liste, pour chaque article publié depuis plus de `reviewAfterDays` jours, impressions, clics, CTR, position. Pistes d'amélioration à proposer dans le rapport :
- position 5 à 15 : enrichir, ajouter une section ou une FAQ qui répond aux requêtes voisines ;
- impressions sans clics : réécrire titre et description ;
- chiffre devenu faux : mettre à jour avec la nouvelle source ;
- aucun signal après 90 jours : vérifier l'indexation avec `check-index.mjs`, puis le maillage interne.

`history.mjs snapshot p90.json --days 90` enregistre les métriques dans `content/blog/history.json`.
