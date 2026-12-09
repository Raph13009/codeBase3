---
title: "Serveur IA local : prix face à l'API"
description: "Une carte NVIDIA de 96 Go coûte environ 16 300 € HT, une API quelques dollars le million de tokens. Nos calculs de rentabilité, prix de décembre 2026."
category: infrastructure
primaryKeyword: "serveur ia local prix"
keywords:
  - "serveur ia local prix"
  - "coût ia locale entreprise"
  - "rentabilité serveur ia"
  - "ia locale ou api"
  - "carte graphique ia entreprise"
  - "rtx pro 6000 prix"
date: 2026-12-05
updated: 2026-12-09
status: published
author: "Raphaël Levy"
featured: false
image:
  src: /blog/serveur-ia-local-prix-rentabilite-api/cover.webp
  alt: "Baies de serveurs noires éclairées par des voyants bleus dans une salle informatique"
  width: 1600
  height: 900
  credit: "NOIRLab/NSF/AURA/T. Slovinský, Wikimedia Commons"
  license: "CC BY 4.0"
  licenseUrl: "https://creativecommons.org/licenses/by/4.0"
  sourceUrl: "https://commons.wikimedia.org/wiki/File:NOIRLab_HQ_Server_Racks_(6V6A0404-CC).jpg"
sources:
  - title: "Pricing, documentation Mistral"
    url: "https://docs.mistral.ai/inference/pricing"
    publisher: "Mistral AI"
    accessed: 2026-12-05
  - title: "Models, modèles dépréciés et retirés"
    url: "https://docs.mistral.ai/models"
    publisher: "Mistral AI"
    accessed: 2026-12-05
  - title: "Model lifecycle policy"
    url: "https://docs.mistral.ai/inference/model-lifecycle"
    publisher: "Mistral AI"
    accessed: 2026-12-05
  - title: "Pricing, plateforme Claude"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    publisher: "Anthropic"
    accessed: 2026-12-05
  - title: "NVIDIA RTX Pro 6000 Blackwell, comparateur de prix"
    url: "https://www.idealo.fr/prix/206328547/nvidia-rtx-pro-6000-blackwell.html"
    publisher: "idealo.fr"
    accessed: 2026-12-05
  - title: "NVIDIA RTX PRO 6000 Blackwell Workstation Retail"
    url: "https://technetia.fr/fr/products/nvidia-rtx-pro-6000-blackwell-works-edition-retail-900-5g144-2500-000"
    publisher: "Technetia"
    accessed: 2026-12-05
  - title: "Personal AI Supercomputers, NVIDIA Marketplace"
    url: "https://marketplace.nvidia.com/en-us/enterprise/personal-ai-supercomputers/"
    publisher: "NVIDIA"
    accessed: 2026-12-05
  - title: "DGX Spark price, historique des prix"
    url: "https://gpuwerk.com/dgx-spark/price/"
    publisher: "GPUwerk"
    accessed: 2026-12-05
  - title: "Electricity prices for non-household consumers (nrg_pc_205)"
    url: "https://ec.europa.eu/eurostat/databrowser/view/nrg_pc_205__custom_22720339/default/table"
    publisher: "Eurostat"
    accessed: 2026-12-05
  - title: "Prix de l'électricité des entreprises selon leur consommation"
    url: "https://e-s-y.fr/chiffres-energie-entreprise/prix-electricite-selon-consommation"
    publisher: "ESY, d'après Eurostat"
    accessed: 2026-12-05
faq:
  - q: "Combien coûte un serveur IA local pour une PME ?"
    a: "En décembre 2026, la carte graphique seule coûte environ 16 300 € HT pour une RTX PRO 6000 Blackwell de 96 Go, et 6 950 dollars pour un DGX Spark de 128 Go. Il faut ajouter le reste du serveur, l'installation et la maintenance. Le total dépend de la configuration, un cadrage permet de le chiffrer."
  - q: "L'IA locale coûte-t-elle moins cher qu'une API ?"
    a: "Rarement pour une PME. D'après nos calculs, une carte à 16 300 € HT ne s'amortit en trois ans qu'à partir de 65 à 130 millions de tokens par mois face à des modèles d'API haut de gamme, et beaucoup plus face à des modèles économiques. Le local se justifie surtout par la confidentialité."
  - q: "Une API hébergée en Europe suffit-elle pour protéger des données sensibles ?"
    a: "Elle répond à la question du lieu de traitement. Les engagements contractuels, le secret professionnel et les sous-traitants du fournisseur se vérifient avec votre juriste ou votre délégué à la protection des données."
---

Pour la plupart des PME, une API d'intelligence artificielle coûte moins cher qu'un serveur IA. Une carte NVIDIA de 96 Go se paie autour de 16 300 € hors taxes chez un revendeur français en décembre 2026, et il faut traiter de 65 millions à plus de 2 milliards de tokens par mois, selon le modèle auquel on se compare, pour qu'elle devienne rentable en trois ans. L'IA locale reste pertinente quand les données ne peuvent pas sortir de chez vous, ou quand le volume est très élevé et régulier.

Voici les chiffres, leurs sources, et la méthode pour décider.

## Ce que coûte le matériel en décembre 2026

Le choix d'un serveur se joue d'abord sur la mémoire vidéo, comme l'explique notre guide sur le [dimensionnement d'un serveur IA NVIDIA en entreprise](/services/ia-locale/serveur-ia-nvidia-entreprise). Ici, on ne regarde que l'argent.

| Matériel | Prix constaté | Source |
| --- | --- | --- |
| RTX PRO 6000 Blackwell, 96 Go, carte seule | de 17 945 à 21 966 € TTC | [idealo.fr](https://www.idealo.fr/prix/206328547/nvidia-rtx-pro-6000-blackwell.html), données du 4 décembre 2026 |
| Même carte chez un revendeur français | 19 575 € TTC, soit 16 312,50 € HT, en rupture de stock | [Technetia](https://technetia.fr/fr/products/nvidia-rtx-pro-6000-blackwell-works-edition-retail-900-5g144-2500-000) |
| DGX Spark, 128 Go de mémoire unifiée | 6 950 dollars | [NVIDIA Marketplace](https://marketplace.nvidia.com/en-us/enterprise/personal-ai-supercomputers/) |

Une entreprise récupère la TVA : pour comparer avec une API, c'est le prix hors taxes qui compte. Nous retenons donc 16 312,50 € HT pour la RTX PRO 6000.

Ces prix bougent. D'après le suivi de [GPUwerk](https://gpuwerk.com/dgx-spark/price/), le DGX Spark est passé de 3 999 dollars à son lancement en octobre 2025 à 4 699 dollars en février 2026, puis à 6 950 dollars en octobre, soit 74 % de plus en un an. La disponibilité est aussi irrégulière, comme le montre la rupture de stock chez Technetia. Acheter du matériel d'IA aujourd'hui, c'est accepter un risque de prix et de délai.

Ce tableau ne contient que la carte. Le reste du serveur, l'installation et la maintenance viennent en plus, et nous ne les chiffrons pas ici parce qu'ils dépendent de la configuration.

## Ce que coûte une API

Une API facture au token, un fragment de mot. Les prix s'expriment par million de tokens, séparément pour ce que vous envoyez au modèle (l'entrée) et ce qu'il écrit (la sortie).

| Modèle | Entrée | Sortie | Coût moyen d'un million de tokens |
| --- | --- | --- | --- |
| Mistral Small 4 | 0,15 $ | 0,60 $ | 0,26 $ |
| Mistral Large 4 | 0,70 $ | 2,10 $ | 1,05 $ |
| Claude Sonnet 5.5 | 2 $ | 10 $ | 4 $ |
| Claude Opus 5.5 | 4 $ | 20 $ | 8 $ |

Prix catalogue en dollars, relevés sur les pages officielles de [Mistral](https://docs.mistral.ai/inference/pricing) et d'[Anthropic](https://platform.claude.com/docs/en/about-claude/pricing). La dernière colonne est notre calcul : une moyenne pondérée à trois tokens d'entrée pour un de sortie, un profil de documents longs et de réponses courtes, sans mise en cache ni traitement par lots.

L'écart entre les modèles est large : un million de tokens coûte environ 30 fois plus avec Claude Opus 5.5 qu'avec Mistral Small 4. Le modèle que vous comparez change donc complètement la conclusion.

## À partir de quel volume le serveur devient rentable

Prenons la RTX PRO 6000 à 16 312,50 € HT, soit environ 18 760 dollars avec l'hypothèse de 1 € pour 1,15 $. Le tableau donne la facture mensuelle d'API selon le volume, puis le volume qu'il faudrait atteindre pour amortir la carte en trente-six mois.

| Modèle d'API | 10 M tokens par mois | 100 M | 1 000 M | Volume pour amortir la carte en 3 ans |
| --- | --- | --- | --- | --- |
| Mistral Small 4 | 2,6 $ | 26 $ | 263 $ | environ 2 milliards par mois |
| Mistral Large 4 | 10,5 $ | 105 $ | 1 050 $ | environ 500 millions par mois |
| Claude Sonnet 5.5 | 40 $ | 400 $ | 4 000 $ | environ 130 millions par mois |
| Claude Opus 5.5 | 80 $ | 800 $ | 8 000 $ | environ 65 millions par mois |

Tous les montants de ce tableau sont le résultat de notre arithmétique à partir des prix publics ci-dessus. Trois réserves s'imposent.

- **La qualité n'est pas équivalente.** Un modèle qui tient sur une seule carte n'est pas le plus gros modèle du catalogue d'un fournisseur. Comparer les prix suppose que le modèle local suffit pour vos tâches, ce qui se vérifie sur vos documents.
- **Le calcul ignore le reste du coût.** Électricité, serveur complet, installation et maintenance repoussent la date de rentabilité.
- **La moyenne cache les pics.** Un serveur se dimensionne pour la charge maximale, pas pour la moyenne mensuelle.

Le volume que vous traitez réellement, vous ne le connaissez probablement pas encore. C'est la première chose à mesurer.

## Les coûts qui s'ajoutent à la carte

**L'électricité.** La RTX PRO 6000 est donnée pour 600 W sur la fiche du [comparateur idealo](https://www.idealo.fr/prix/206328547/nvidia-rtx-pro-6000-blackwell.html). En fonctionnement continu à pleine charge, cela représente 5 256 kWh par an. Pour un petit consommateur professionnel, Eurostat relève 252,7 €/MWh hors TVA au premier semestre 2026 pour les entreprises de moins de 20 MWh par an, soit environ 1 330 € par an pour la carte seule. C'est un plafond : un assistant utilisé aux heures de bureau en consomme bien moins.

**Le reste de la machine.** Processeur, mémoire, stockage rapide, alimentation, refroidissement, onduleur, réseau.

**Le temps d'ingénieur.** Installer, mettre à jour les modèles, superviser, sauvegarder. Ce poste est souvent sous-estimé, parce qu'il ne figure sur aucune facture de matériel.

**Le renouvellement.** Les cartes évoluent vite, et l'écart de prix du DGX Spark en un an montre que le marché de l'occasion et du neuf n'a rien de stable.

## Quand l'IA locale reste le bon choix malgré le prix

Le prix n'est pas le seul critère, et ce n'est souvent pas le premier.

**Des données qui ne doivent pas sortir.** Dossiers clients, pièces comptables, actes, documents techniques : pour un cabinet d'[avocats](/secteurs/avocats) ou une étude de [notaires](/secteurs/notaires), la question n'est pas de savoir si l'API est moins chère, mais si l'on a le droit de lui envoyer le document. Voir notre page sur l'[IA locale en entreprise](/services/ia-locale).

**Un volume élevé et régulier.** Au-delà de quelques centaines de millions de tokens par mois face à un modèle haut de gamme, le calcul s'inverse.

**Un modèle que personne ne retire.** Mistral a déprécié Mistral Large 3 et Mistral Medium 3.5 le 31 octobre 2026, avec un retrait au 30 avril 2027, d'après sa [liste officielle des modèles](https://docs.mistral.ai/models). Selon sa [politique de cycle de vie](https://docs.mistral.ai/inference/model-lifecycle), une requête adressée à un modèle retiré peut être redirigée vers son remplaçant et facturée à son prix. Un modèle ouvert installé chez vous ne change pas sans votre décision.

**Un site isolé ou sans connexion fiable.** Un atelier, un chantier ou un site industriel ne peut pas dépendre d'un service distant pour fonctionner.

Entre les deux, certains fournisseurs proposent un traitement régional : Mistral indique des points d'accès européens pour une partie de ses modèles. Cela règle la question du lieu de traitement, pas celle du contrat ni de l'accès aux données, que votre juriste ou votre délégué à la protection des données doit valider.

## IA locale ou cloud

Le cloud, dans ce calcul, c'est l'API : le modèle tourne chez le fournisseur. L'IA locale tourne sur un serveur que vous hébergez. Le prix se compare dans les sections ci-dessus. Le lieu d'installation se choisit ensuite : [IA on-premise en France](/services/ia-locale/ia-on-premise-france) pour le serveur dans vos locaux, en colocation ou chez un hébergeur français, et [IA souveraine en entreprise](/services/ia-locale/ia-souveraine-entreprise) pour ce que « souveraine » recouvre vraiment.

## Comment décider sans se tromper

1. **Mesurez votre volume réel.** Faites tourner un pilote sur une API pendant quatre semaines et relevez les tokens consommés, pics compris.
2. **Testez un modèle ouvert sur vos documents.** La qualité sur vos cas d'usage compte plus que le prix. Notre méthode de [déploiement d'un LLM local](/services/ia-locale/deploiement-llm-local) décrit comment comparer sans engager d'achat.
3. **Comparez trois scénarios sur trois ans.** Tout en API, serveur acheté, ou solution hybride avec les données sensibles en local et le reste en API.

La solution hybride est souvent la plus raisonnable : elle protège ce qui doit l'être sans immobiliser 16 000 € pour des tâches qu'une API fait très bien. Si vous hésitez, notre [alternative privée à ChatGPT](/services/ia-locale/alternative-privee-chatgpt) montre à quoi ressemble ce compromis en pratique.
