---
title: "Convertir un PDF en Excel avec l'IA : méthode et limites"
description: "PDF natif, scan ou volume : Excel, OCR cloud ou agent sur mesure. Cadre CNIL et méthode pour décider sans envoyer vos pièces au hasard."
category: automatisation
primaryKeyword: "pdf excel ia"
keywords:
  - "pdf excel ia"
  - "ocr pdf excel"
  - "convertir pdf excel"
  - "extraction pdf excel"
  - "ocr facture excel"
  - "ia pdf excel entreprise"
date: 2026-12-12
status: published
author: "Raphaël Levy"
featured: false
related:
  - agent-ia-entreprise-assistant-ou-automatisation
  - serveur-ia-local-prix-rentabilite-api
image:
  src: /blog/convertir-pdf-excel-ia-entreprise/cover.webp
  alt: "Deux personnes devant un ordinateur portable ouvert sur un bureau, avec clavier et souris"
  width: 1600
  height: 900
  credit: "www.Pixel.la Free Stock Photos, Wikimedia Commons"
  license: "CC0"
  licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Hands-desk-office-working_(24326654535).jpg"
sources:
  - title: "Import data from data sources (Power Query)"
    url: "https://support.microsoft.com/en-us/excel/import-data-from-data-sources-power-query"
    publisher: "Microsoft Support"
    accessed: 2026-12-12
  - title: "Power Query PDF connector"
    url: "https://learn.microsoft.com/en-us/power-query/connectors/pdf"
    publisher: "Microsoft Learn"
    accessed: 2026-12-12
  - title: "Les questions-réponses de la CNIL sur l'utilisation d'un système d'IA générative"
    url: "https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative"
    publisher: "CNIL"
    accessed: 2026-12-12
  - title: "Sécurité : Gérer la sous-traitance"
    url: "https://www.cnil.fr/fr/securite-gerer-la-sous-traitance"
    publisher: "CNIL"
    accessed: 2026-12-12
  - title: "Agent OCR intelligent pour conversion PDF vers Excel"
    url: "https://www.boostaiconsulting.com/agent/1"
    publisher: "BoostAI Consulting"
    accessed: 2026-12-12
faq:
  - q: "Excel peut-il convertir un PDF scanné en tableau ?"
    a: "Le connecteur PDF de Power Query lit les tableaux d'un PDF numérique. Sur un scan (image seule), il n'y a en général rien à importer : il faut d'abord un OCR, puis une étape qui range les champs."
  - q: "Quelle différence entre OCR et extraction IA ?"
    a: "L'OCR transforme l'image en texte. L'extraction IA (parfois appelée IDP) comprend le document et remplit des champs : fournisseur, date, montant, lignes. Sans cette deuxième étape, vous obtenez un bloc de texte, pas un Excel propre."
  - q: "Faut-il envoyer des factures dans un outil OCR en ligne ?"
    a: "La CNIL juge généralement plus opportun et plus sécurisé un déploiement sur site quand vous fournissez des données personnelles ou de la documentation sensible. Si vous passez par un cloud, exigez un contrat de sous-traitance et vérifiez où partent les fichiers."
  - q: "Quand un agent sur mesure vaut-il mieux qu'un convertisseur en ligne ?"
    a: "Quand le format se répète, le volume dépasse la saisie manuelle, et que le fichier doit alimenter un logiciel métier avec contrôle humain. Un convertisseur ponctuel suffit pour un PDF isolé."
---

Pour un PDF numérique avec un vrai tableau, commencez par Excel (Données > Obtenir des données > À partir d'un fichier PDF). Pour un scan, une photo ou un flux de factures, il faut un OCR puis une extraction structurée. Si les pièces contiennent des données personnelles ou stratégiques, la CNIL recommande en priorité un déploiement sur site plutôt qu'un service grand public.

## Ce qu'Excel sait déjà faire

Microsoft documente le connecteur PDF de Power Query dans [Import data from data sources](https://support.microsoft.com/en-us/excel/import-data-from-data-sources-power-query) et dans [Power Query PDF connector](https://learn.microsoft.com/en-us/power-query/connectors/pdf) (consultés le 12 décembre 2026). Le chemin côté Excel Windows / Microsoft 365 :

1. Onglet **Données**
2. **Obtenir des données** > **À partir d'un fichier** > **À partir d'un PDF**
3. Choisir les tableaux proposés dans le navigateur, puis **Charger** ou **Transformer**

Le connecteur cherche des tables dans le fichier. Sur un PDF « texte » bien structuré, le résultat est souvent utilisable. Sur un scan, le fichier n'est qu'une image : sans couche OCR, Excel n'a rien à lire.

Limites utiles à connaître avant d'acheter un outil :

- un PDF par import (pour un lot, Microsoft pointe vers un connecteur multi-fichiers type dossier) ;
- les cellules fusionnées et les en-têtes sur plusieurs lignes cassent souvent la grille ;
- aucun modèle métier : Excel ne sait pas que la colonne 3 est une TVA.

Si vous traitez moins d'une poignée de PDF numériques par mois, cette voie reste la plus courte et la plus locale.

## OCR, extraction IA, agent : trois couches distinctes

Les pages marketing mélangent souvent les trois. En pratique :

| Couche | Ce qu'elle produit | Ce qu'elle ne fait pas |
| --- | --- | --- |
| OCR | Du texte à partir d'une image | Ranger « montant TTC » dans la bonne colonne |
| Extraction / IDP | Des champs structurés (JSON, CSV, Excel) | Décider seule si une facture est valide pour votre ERP |
| Agent ou workflow | Enchaîne réception, extraction, contrôles, export | Remplacer un contrôle humain sur les montants critiques |

Un OCR seul vous laisse un paragraphe. Une extraction IA vous laisse des colonnes. Un [agent](/blog/agent-ia-entreprise-assistant-ou-automatisation) ou un workflow ajoute la boîte mail, le score de confiance, la validation humaine et l'envoi vers votre logiciel.

Chez BoostAI, nous avons mis en production un [Agent OCR](/agent/1) qui lit des PDF de format récurrent avec GPT Vision, extrait les tableaux et génère un Excel. Il tourne derrière une API, sans installation client. Ce n'est pas un convertisseur grand public : il est calibré sur des documents qui se ressemblent, avec une sortie prête à analyser.

## Où part le fichier : le point que les convertisseurs oublient

Les outils en ligne (essai gratuit, « PDF to Excel ») envoient le document sur les serveurs de l'éditeur. Pour une brochure publique, ce n'est pas un problème. Pour une facture fournisseur, un relevé ou un contrat, c'en est un.

Dans ses [questions-réponses sur l'IA générative](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) (18 juillet 2024), la CNIL écrit qu'il semble « généralement plus opportun et plus sécurisé de privilégier le déploiement de solutions « sur site » (on premise) » lorsque l'usage fournit des données personnelles ou de la documentation sensible. Elle précise aussi que le cloud reste possible si un contrat de sous-traitance fixe les responsabilités et les accès, et que les transferts hors Union européenne doivent être encadrés.

La fiche CNIL [Sécurité : Gérer la sous-traitance](https://www.cnil.fr/fr/securite-gerer-la-sous-traitance) rappelle le minimum contractuel : finalité, durée, confidentialité, restitution ou destruction des données, notification d'incident, moyens de vérifier les garanties.

Questions à poser à tout éditeur OCR avant le premier lot :

- où sont hébergés les fichiers pendant et après le traitement ;
- les documents entraînent-ils le modèle ;
- existe-t-il un DPA (contrat de sous-traitance) lisible ;
- pouvez-vous supprimer un fichier à la demande, avec preuve.

Un [serveur IA local](/blog/serveur-ia-local-prix-rentabilite-api) ou un traitement sur votre réseau répond à ces questions autrement : le fichier ne quitte pas votre périmètre. Le coût matériel et la maintenance montent. C'est un arbitrage, pas un dogme.

## Comment choisir en quatre questions

1. **Le PDF est-il numérique ou scanné ?** Numérique + tableau stable : Excel. Scanné ou photo : OCR obligatoire.
2. **Combien de fichiers par mois, et se ressemblent-ils ?** Un fichier isolé : convertisseur ou Excel. Des dizaines de factures du même type : extraction répétée ou agent.
3. **Les données sont-elles personnelles ou stratégiques ?** Oui : sur site, ou cloud avec contrat. Non : un service en ligne peut suffire.
4. **Qui valide avant l'ERP ?** Si personne ne regarde les montants, aucune solution n'est sûre. Prévoir un seuil de confiance et une file de relecture.

| Situation | Choix raisonnable | Pourquoi |
| --- | --- | --- |
| Un rapport PDF avec un tableau | Excel Power Query | Local, gratuit si vous avez déjà Excel |
| Quelques scans hétérogènes, peu sensibles | OCR / extracteur en ligne | Mise en route rapide |
| Factures récurrentes, même mise en page | Agent ou workflow sur mesure | Format stable, export vers le SI |
| Données personnelles ou secret d'affaires | Sur site ou cloud contractuel UE | Aligné avec la lecture CNIL |

Nous construisons ces chaînes côté [automatisation et agents IA](/services/intelligence-artificielle) : réception du document, extraction, contrôles, Excel ou API. Le bon niveau n'est pas « le plus d'IA », c'est celui qui réduit la saisie sans perdre le contrôle.

## Ce que nous refusons de promettre

Nous ne publions pas un « taux de précision à 99 % » générique. Ce chiffre dépend de vos scans, de vos polices et de vos mises en page. La méthode honnête commence par un prototype sur vos vrais fichiers, avec un taux d'erreur mesuré champ par champ, puis un seuil de confiance et une validation humaine sur les cas douteux.

Si vous voulez tester cette approche sur un lot réel, [contactez-nous](/contact) avec deux ou trois PDF anonymisés du type que vous traitez chaque semaine.
