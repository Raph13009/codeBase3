# Rédaction, style et format

## Voix

Un consultant technique expérimenté qui parle à un dirigeant ou à un responsable informatique. Phrases courtes à moyennes, vocabulaire précis, « nous » pour BoostAI, jamais de promesse que le site ne tient pas ailleurs. Une idée par paragraphe. La réponse vient en premier : le premier paragraphe donne la conclusion et le chiffre clé.

## Interdits

- Tirets comme ponctuation (« — », « – », « - » entouré d'espaces). Les plages s'écrivent « de X à Y ». Les traits d'union des mots composés sont permis. Les puces Markdown et les filets de tableau sont ignorés par le contrôle.
- Introductions génériques (« À l'ère du numérique », « Dans un monde où »), conclusions de remplissage (« En conclusion », « En résumé »), tournures typiques d'un assistant. La liste vérifiée par `validate.mjs` se trouve dans `AI_TELLS` de `scripts/blog/posts.mjs`.
- Clichés visuels : robots humanoïdes, cerveaux numériques, mains robotiques.
- Chiffres, clients, projets ou témoignages inventés. Les références de projets doivent exister dans `work.ts` ou sur les pages du site.

## Preuves

Chaque chiffre : une source primaire, la date, et si possible un lien dans le texte. Un calcul propre se présente comme « notre calcul », avec ses hypothèses (change, profil de tokens, durée). Une source secondaire ou un prix lu dans un extrait de recherche se signale comme tel. Dire ce que l'on ne sait pas.

## Longueur

Selon le sujet : un guide de décision avec calcul tient en 1 200 à 1 800 mots, une actualité commentée en 600 à 900. Pas de remplissage pour atteindre un seuil.

## Structure

H1 = `title` du front matter (ne pas le répéter dans le corps). Au moins 3 H2, H3 si nécessaire. Un tableau quand on compare des chiffres. Un H2 par question qu'un décideur se pose. Pas de H2 « Introduction » ni « Conclusion ».

## Front matter

```yaml
title: "≤ 60 caractères, mot clé principal en tête"
description: "≤ 155 caractères, chiffre ou bénéfice concret"
category: infrastructure          # ia-souveraine | developpement-logiciel | automatisation | infrastructure | intelligence-artificielle
primaryKeyword: "mot clé unique"  # un par article
keywords: ["…"]
date: 2026-12-05
updated: 2026-12-05               # optionnel, à renseigner pour une mise à jour
status: draft                     # draft | published
author: "Raphaël Levy"
featured: false                   # true pour l'article mis en avant en tête de /blog
related: ["autre-slug"]           # optionnel
image: { src, alt, width, height, credit, license, licenseUrl, sourceUrl }
sources:                          # au moins 2
  - { title, url, publisher, accessed }
faq:                              # au moins 2, réponses directes de 2 à 3 phrases
  - { q, a }
```

## SEO et GEO

- Slug court, sans date, avec le mot clé.
- Au moins 3 liens internes distincts vers des services, secteurs ou projets existants (le contrôle vérifie qu'ils existent). Éviter de lier deux fois la même page.
- Liens externes vers les sources primaires, dans le texte.
- La FAQ sert à la fois les moteurs et les assistants IA : réponses autonomes, chiffrées, sans « comme vu plus haut ».
- Données structurées (BlogPosting, FAQPage, BreadcrumbList), canonical, Open Graph, sitemap et `llms.txt` : générés automatiquement, rien à écrire.
- CTA : généré selon la catégorie (formulaire de contact en bas de l'article). Ajouter un lien vers le diagnostic dans le texte seulement si c'est naturel.

## Image

Seules les licences CC0, domaine public, CC BY et CC BY-SA sont acceptées (usage commercial). Une photo authentique d'infrastructure, de matériel ou d'un lieu de travail. Le crédit et la licence s'affichent sous la photo : ne pas les retirer.
