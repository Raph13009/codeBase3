---
name: boostai-seo-content
description: Choisit un sujet, rédige et publie un article de blog SEO et GEO sur boostaiconsulting.com. À utiliser dès que l'utilisateur dit « lance un blog », « lance le blog », « écris un article », « publie un article », « fais tourner le workflow éditorial », « analyse les performances du blog », ou toute demande de contenu sur /blog. Suivre le workflow de ce skill de bout en bout, respecter config.json (mode publish = mise en ligne, draft = brouillon), terminer par le rapport.
---

# boostai-seo-content

Un run produit un article réel, validé, en Markdown dans `content/blog/<slug>.md`. Le site Next.js l'affiche seul sur `/blog`, dans sa catégorie, dans `sitemap-pages.xml` et `llms.txt` dès qu'il est `status: published`. Aucun code de page à modifier.

**Important :** exécuter ce skill depuis le dépôt de production (celui qui contient `next.config.ts`). Si le workspace ouvert est encore l'ancien Vite, basculer vers le worktree Next avant de lancer.

Toutes les commandes se lancent depuis n'importe où : `node .agents/skills/boostai-seo-content/scripts/<script>.mjs`.

## Modes

`config.json` > `mode` :
- `draft` (défaut) : l'article est écrit avec `status: draft`, visible seulement en `npm run dev` (badge Brouillon, noindex), absent du build de production. Un humain relit puis lance `publish.mjs`.
- `publish` : après validation réussie, `publish.mjs <slug> --push` publie et déploie.

## Workflow

1. **État des lieux** : `inventory.mjs` (pages, projets, articles) puis `history.mjs list`.
2. **Données** : Search Console via Composio, 28 et 90 jours, requêtes et pages. Sauvegarder les réponses brutes dans `/tmp`, puis `analyze.mjs gsc q28.json q90.json`. Détail et appels exacts : `references/research.md`.
3. **Performance des articles existants** : `analyze.mjs performance pages90.json`. Proposer une amélioration si un article stagne (voir `references/research.md`).
4. **Idées** : `suggest.mjs "mot clé"` (autocomplete Google), recherche web actualités et questions, pages des concurrents (`config.json` > `competitors`).
5. **Choix** : nouvel article ou amélioration d'une page existante (jamais deux pages sur la même requête). Noter 4 critères sur 5 dans un `candidates.json` puis `analyze.mjs score candidates.json`. Priorité à l'intention commerciale et aux décideurs.
6. **Recherche documentaire** : sources primaires (documentation officielle, textes de loi, données publiques). Chaque chiffre porte sa source et sa date. Ne jamais inventer un chiffre, un client, un retour d'expérience.
7. **Rédaction** : `new-post.mjs <slug> --title … --category … --keyword …` puis écrire. Règles de style : `references/writing.md`.
8. **Image** : `image.mjs search "<requête>"` puis `image.mjs fetch <slug> --file "File:…"`. Coller le bloc `image:` imprimé, écrire un alt descriptif en français.
9. **Contrôle** : `validate.mjs <slug> --links`. Corriger jusqu'à zéro erreur.
10. **Historique** : `history.mjs log <slug> --score N --reason "…"`.
11. **Publication** (selon le mode) : `publish.mjs <slug> [--push]`, puis après `npm run build` : `check-index.mjs <slug>`.
12. **Rapport** : format de `references/report.md`.

## Catégories valides

`ia-souveraine`, `developpement-logiciel`, `automatisation`, `infrastructure`, `intelligence-artificielle`. Chaque catégorie fixe le CTA du formulaire et le service mis en avant.

## Règles non négociables

- Aucun tiret comme ponctuation : ni « — », ni « – », ni « - » entouré d'espaces. Écrire « de 5 à 10 ». `validate.mjs` bloque.
- Aucune statistique, référence client ou expérience inventée. Un calcul maison est annoncé « notre calcul » avec ses hypothèses.
- Si une source est inaccessible, passer à une alternative et le dire dans le rapport. Ne pas combler le vide.
- Ne pas modifier `src/` pour publier. Un article, c'est un fichier `.md` et une image.

## Limites connues

Google Trends n'est pas disponible tant que le portefeuille Composio SerpAPI est vide : l'autocomplete Google sert de signal de demande, sans volumes. Les données Search Console du site sont encore faibles : elles confirment mais ne tranchent pas, la décision s'appuie alors sur l'intention commerciale et les lacunes du site. Configuration et planification : `references/setup.md`.
