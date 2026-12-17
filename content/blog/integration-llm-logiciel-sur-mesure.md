---
title: "Intégrer un LLM dans un logiciel sur mesure"
description: "gpt-6-luna coûte 0,10 dollar le million de tokens en entrée. Voici comment brancher un LLM dans un logiciel métier."
category: developpement-logiciel
primaryKeyword: "intégration llm logiciel sur mesure"
keywords:
  - "intégration llm logiciel sur mesure"
  - "LLM logiciel métier"
  - "API modèle de langage"
date: 2026-12-17
status: published
author: "Raphaël Levy"
featured: false
related:
  - agent-ia-entreprise-assistant-ou-automatisation
  - serveur-ia-local-prix-rentabilite-api
image:
  src: /blog/integration-llm-logiciel-sur-mesure/cover.webp
  alt: "Salle serveurs du Nouveau palais provincial à Brno, baies et câblage visibles"
  width: 1600
  height: 900
  credit: "Martin Strachoň, Wikimedia Commons"
  license: "CC BY-SA 3.0"
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0"
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Nov%C3%BD_zemsk%C3%BD_d%C5%AFm_-_servrovna.jpg"
sources:
  - title: "Pricing, OpenAI API"
    url: "https://developers.openai.com/api/docs/pricing"
    publisher: "OpenAI"
    accessed: 2026-12-17
  - title: "Les questions-réponses de la CNIL sur l'utilisation d'un système d'IA générative"
    url: "https://cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative"
    publisher: "CNIL"
    accessed: 2026-12-17
faq:
  - q: "Faut-il un modèle local pour intégrer un LLM dans un logiciel métier ?"
    a: "Non, pas par défaut. Une API suffit quand les textes envoyés ne sont ni des données personnelles ni des documents stratégiques. La CNIL indique qu'un déploiement sur site limite mieux le risque d'extraction dès que le logiciel transmet des données de clients, de salariés ou une base documentaire sensible."
  - q: "Combien coûte l'appel à un LLM depuis un logiciel sur mesure ?"
    a: "Le tarif se compte au token, pas à l'utilisateur. Au tarif Standard d'OpenAI consulté le 17 décembre 2026, gpt-6-luna est à 0,10 dollar le million de tokens en entrée et 0,50 dollar en sortie. Notre calcul, avec 50 000 appels par mois, 2 000 tokens en entrée et 400 en sortie, aboutit à 20 dollars par mois, hors cache et hors option de résidence des données."
  - q: "Qui est responsable des réponses affichées dans le logiciel ?"
    a: "L'entreprise qui déploie le logiciel. La CNIL rappelle que l'usage d'un outil d'IA avec des données personnelles place l'organisme en responsable de traitement, et que les sorties doivent rester sous contrôle humain. Le modèle ne signe pas le devis, le bon de commande ou le message client."
---

Un LLM dans un logiciel sur mesure sert à une tâche bornée : classer, extraire, rédiger un brouillon, répondre à partir de vos données. Au tarif Standard publié par OpenAI et consulté le 17 décembre 2026, [gpt-6-luna](https://developers.openai.com/api/docs/pricing) coûte 0,10 dollar le million de tokens en entrée et 0,50 dollar le million en sortie. Le choix qui compte n'est pas le nom du modèle. C'est ce que le logiciel a le droit d'envoyer.

## À quoi sert vraiment l'intégration

Brancher un modèle de langage dans un [logiciel métier](/services/developpement-logiciel) ne remplace pas l'écran, la base, ni les règles de gestion. Le modèle reçoit un texte et en renvoie un autre. Le logiciel décide quoi lui demander, avec quelles pièces, et ce qu'il fait de la réponse.

Trois usages tiennent en production sans surprise :

- extraire des champs d'un document déjà dans le dossier (un montant, une date, une référence) ;
- classer une demande entrante vers la bonne file ;
- rédiger un premier jet que quelqu'un relit avant envoi.

Dès que la sortie déclenche un paiement, une suppression ou un message au client sans relecture, le sujet n'est plus l'intégration. C'est un [agent](/blog/agent-ia-entreprise-assistant-ou-automatisation) qui agit. Ce n'est pas le même périmètre, ni le même niveau de contrôle.

## Trois façons de brancher le modèle

Le même écran peut appeler le modèle de trois manières. Elles ne protègent pas les données de la même façon.

| Mode | Qui exécute le modèle | Ce que le logiciel envoie | Quand c'est adapté |
| --- | --- | --- | --- |
| API du fournisseur | Le fournisseur, sur son infrastructure | Le prompt et les extraits joints | Textes non confidentiels, volume variable |
| Hébergement distant encadré | Un hébergeur, sous contrat | Les mêmes textes, avec un contrat de sous-traitance | Données d'entreprise, si le transfert est cadré |
| Sur site | Votre infrastructure | Rien ne sort du réseau que vous opérez | Données personnelles, documents stratégiques, RAG interne |

La [CNIL](https://cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative), dans ses questions-réponses sur l'IA générative, distingue ces modes. Pour un usage non confidentiel, un service distant peut convenir, à condition d'éviter les comptes personnels et, quand c'est possible, de refuser la réutilisation des données d'usage. Pour des données de clients, de salariés, ou une documentation stratégique (elle cite le cas du RAG), elle estime en général plus sûr un déploiement sur site, parce qu'il limite l'extraction par un tiers.

Elle ajoute qu'un système fourni seulement par API laisse la maîtrise au fournisseur. Il faut alors être particulièrement attentif aux textes soumis, éviter autant que possible les données personnelles, et lire les clauses de transfert hors de l'Union européenne. Si l'hébergement est hors UE ou opéré par un fournisseur non européen, le transfert doit être encadré en plus du contrat.

Un [déploiement local](/services/ia-locale) a un coût d'installation et d'exploitation que l'API n'a pas. La CNIL le dit aussi : ce coût pousse souvent vers une infrastructure distante. Dans ce cas, le contrat avec l'hébergeur et, s'il est distinct, avec le fournisseur du modèle doit fixer les responsabilités et les accès aux données. Nous comparons ce coût d'infrastructure à la facture d'API dans l'article sur le [prix d'un serveur IA local](/blog/serveur-ia-local-prix-rentabilite-api).

## Combien coûte l'API, notre calcul

Le tarif public ne se lit pas « par utilisateur ». Il se lit en tokens, des morceaux de texte en entrée et en sortie.

Chiffres lus le 17 décembre 2026 sur la [page de tarifs de l'API OpenAI](https://developers.openai.com/api/docs/pricing), colonne Standard, prix pour un million de tokens :

| Modèle | Entrée | Sortie | Entrée en cache |
| --- | --- | --- | --- |
| gpt-6.3-astra | 8,00 $ | 40,00 $ | 0,40 $ |
| gpt-6.2-sol | 2,00 $ | 10,00 $ | 0,10 $ |
| gpt-6.1-terra | 1,00 $ | 5,00 $ | 0,05 $ |
| gpt-6-luna | 0,10 $ | 0,50 $ | 0,01 $ |

La même page indique que le traitement régional (résidence des données) ajoute 10 % pour les modèles sortis le 5 mars 2026 ou après. Ce supplément ne figure pas dans le calcul ci-dessous.

Notre calcul, hypothèses affichées : 50 000 appels par mois, 2 000 tokens en entrée et 400 tokens en sortie à chaque appel, modèle gpt-6-luna, tarif Standard, sans cache.

- Entrée : 50 000 fois 2 000, soit 100 millions de tokens. 100 fois 0,10 dollar, soit 10 dollars.
- Sortie : 50 000 fois 400, soit 20 millions de tokens. 20 fois 0,50 dollar, soit 10 dollars.
- Total : 20 dollars par mois.

Ce n'est pas un devis. Si chaque appel embarque un dossier de 20 000 tokens, la facture d'entrée est multipliée par dix, et passe à 100 dollars pour la même série d'appels. Le cache, quand le même contexte revient, est facturé à part (0,01 dollar le million de tokens en entrée mise en cache pour gpt-6-luna). Nous ne l'avons pas compté, faute de connaître le taux de répétition de vos prompts.

Le prix du modèle est rarement le poste qui décide. Le poste qui décide est le temps de développement : files d'attente, reprises quand l'API expire, journal de ce qui a été envoyé, écran de relecture, tests sur vos vrais documents.

## Quelles données le logiciel peut envoyer

Avant le premier appel, listez les champs qui partent. Un nom de client, un numéro de contrat, un extrait de bulletin ou un e-mail sont des données personnelles. Dans ses questions-réponses, la CNIL demande d'éviter autant que possible ces données dans un système fourni par API. L'entreprise qui déploie l'outil reste responsable du traitement et des décisions prises à partir du résultat.

Dans le logiciel, cela se traduit par des règles simples :

1. Le prompt par défaut ne contient que l'identifiant interne et le texte utile à la tâche.
2. Les pièces jointes passent par une liste blanche de types de documents.
3. L'historique envoyé au fournisseur est coupé au plus court. On ne repasse pas tout le dossier à chaque appel.
4. Un journal interne enregistre l'heure, l'utilisateur, le type de tâche et un hash du contenu, pas le contenu en clair dans un outil tiers.

Si la tâche exige le document complet (un contrat, une liasse, une base interne), revenez au tableau du début : hébergement encadré ou [installation sur site](/services/ia-locale/deploiement-llm-local), pas une clé d'API collée dans le code.

## Ce que le logiciel doit prévoir autour du modèle

L'appel HTTP n'est pas l'intégration. Quatre pièces manquent presque toujours au premier prototype.

**Un contrat de forme.** Le modèle doit rendre du JSON dont les champs sont ceux de votre écran. S'il raconte à côté, le logiciel rejette la réponse et n'écrit rien en base.

**Un plafond.** Nombre d'appels par dossier, par utilisateur, par jour. Sans plafond, un écran qui « régénère » en boucle fait la facture.

**Une reprise.** L'API expire, change de modèle, ou renvoie une erreur. La tâche reste dans une file, visible, avec le dernier état. L'utilisateur ne perd pas le document.

**Une relecture.** La sortie s'affiche comme brouillon. La personne qui connaît le dossier valide, corrige, ou jette. C'est le point que la CNIL place en dernier maillon : l'humain reste responsable.

Ces quatre pièces se spécifient dans le [cahier des charges](/blog/cahier-des-charges-logiciel) au même titre qu'un paiement ou un export. Les traiter après la mise en ligne coûte plus cher que les prévoir.

Si le besoin est un écran métier avec un modèle derrière, nous le traitons comme un [développement de logiciel](/services/developpement-logiciel), avec le choix d'API ou de modèle local tranché avant le devis. Si le besoin est surtout d'enchaîner des actions sans nouvel écran, la page [agents et automatisations](/services/intelligence-artificielle) décrit l'autre bord du spectre.
