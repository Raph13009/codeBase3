---
title: "Cahier des charges logiciel : avant le devis"
description: "Avant un devis de logiciel, écrivez qui l'utilise, ce qui est hors périmètre, et qui décide des données. Deux devis deviennent alors comparables."
category: developpement-logiciel
primaryKeyword: "cahier des charges logiciel"
keywords:
  - "cahier des charges logiciel"
  - "cahier des charges informatique"
  - "rédiger un cahier des charges"
  - "devis logiciel métier"
date: 2026-12-13
status: published
author: "Raphaël Levy"
featured: false
image:
  src: /blog/cahier-des-charges-logiciel/cover.webp
  alt: "Un homme en chemise écrit dans un carnet, assis à un bureau devant un ordinateur portable"
  width: 1600
  height: 900
  credit: "JESHOOTS.COM jeshoots, Wikimedia Commons"
  license: "CC0"
  licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Businessman_working_and_writing_notes_in_office_(Unsplash).jpg"
sources:
  - title: "Responsable du traitement, sous-traitants : comment bien identifier son rôle ?"
    url: "https://www.cnil.fr/fr/rgpd-comment-bien-identifier-son-role"
    publisher: "CNIL"
    accessed: 2026-12-13
  - title: "RGESN, critère 1.2 : cibles utilisatrices et besoins métier"
    url: "https://ecoresponsable.numerique.gouv.fr/publications/referentiel-general-ecoconception/critere/1.2/"
    publisher: "Mission interministérielle numérique écoresponsable"
    accessed: 2026-12-13
  - title: "Concevoir un service public numérique de qualité"
    url: "https://design.numerique.gouv.fr/bien-concevoir/"
    publisher: "DesignGouv"
    accessed: 2026-12-13
faq:
  - q: "Faut-il un cahier des charges de plusieurs dizaines de pages ?"
    a: "Non. Pour comparer des devis, il faut les utilisateurs, la tâche, le hors périmètre, le sort des données personnelles, l'hébergement et le sort du code. Une longue liste d'écrans fige une solution avant d'avoir vu qui s'en sert."
  - q: "Le prestataire peut-il rédiger le cahier des charges ?"
    a: "Il peut aider à le formuler. Il ne peut pas décider à votre place des finalités des données ni de ce qui attend une version suivante. La CNIL rappelle que le rôle de chacun se déduit des faits, pas d'une étiquette dans le contrat."
  - q: "Un modèle de cahier des charges suffit-il ?"
    a: "Un modèle liste des chapitres. Il ne dit pas qui ouvre le logiciel chaque semaine, ni ce qui est dehors. Sans ces deux lignes, deux devis ne décrivent pas le même travail."
---

Un long cahier des charges, écran par écran, ne rend pas deux devis comparables. Avant de demander un chiffrage, écrivez six décisions : qui utilise le logiciel, quelle tâche il doit raccourcir, ce que fait la première version, ce qui attend, qui décide des données personnelles, et comment vous reconnaîtrez qu'un devis répond. Les écrans et les technologies se discutent ensuite. C'est ce que nous demandons avant un devis de [logiciel métier](/services/developpement-logiciel).

## Ce que le document sert à comparer

Deux agences peuvent chiffrer le même mot, « plateforme », et ne pas parler du même travail. L'une inclut l'hébergement et la première année de corrections. L'autre s'arrête au développement et suppose que les règles métier sont déjà écrites. Sans ces frontières, le montant le plus bas n'est pas le moins cher. Il a simplement laissé des postes dehors.

Nous ne demandons pas un roman fonctionnel. Nous demandons les décisions que vous êtes seul à pouvoir prendre. Un prestataire peut aider à les formuler. Il ne peut pas inventer qui paie, qui valide, ni quelles données le logiciel a le droit de garder.

## Partir des utilisateurs, pas des écrans

Le [référentiel général d'écoconception](https://ecoresponsable.numerique.gouv.fr/publications/referentiel-general-ecoconception/critere/1.2/), version 2 mise à jour le 24 septembre 2024, pose au critère 1.2 une question directe : le service a-t-il défini ses utilisateurs, les besoins métier et les attentes réelles. Le texte vise les services numériques publics. Le constat vaut pour un logiciel d'entreprise. Sans utilisateurs primaires et secondaires, on extrapole des fonctions au-delà de l'usage réel, ou l'on répond seulement à ce que le commanditaire a demandé. Le référentiel parle d'un mauvais investissement de temps et de ressources, et demande d'éviter toute fonctionnalité non essentielle. Il demande aussi de vérifier qu'un outil déjà en place ne couvre pas le besoin.

[DesignGouv](https://design.numerique.gouv.fr/bien-concevoir/) formule la même priorité pour les services publics : commencer par identifier les besoins, pas les solutions, puis tester une piste avant de la développer. La page ne porte pas de date de publication. Nous l'avons lue le 13 décembre 2026. Nous n'en reprenons pas les pourcentages : ils décrivent les démarches administratives en ligne, pas un logiciel privé.

Une page suffit pour démarrer. Qui ouvre l'outil chaque semaine. Quelle tâche doit devenir plus courte. Ce qui se fait aujourd'hui, à la main ou dans un tableur. [Fast Consulting](/project/7) montre un premier périmètre tenu : un questionnaire, un paiement, des notifications par e-mail. Pas une « plateforme administrative » dont personne n'a écrit les bords.

## Écrire ce qui n'est pas dans la première version

Le hors périmètre est la ligne qui rend deux devis comparables. Écrivez ce que la première version fait, et ce qui attend : un second métier, une application mobile, un connecteur vers un outil que vous n'avez pas encore choisi.

Si un devis inclut la suite et l'autre non, comparer les montants ne veut rien dire. Demandez à chaque prestataire de reprendre votre liste, d'indiquer ce qu'il inclut, et de laisser le reste chiffré à part ou explicitement dehors.

Laissez aussi une place à ce que vous ne savez pas encore. DesignGouv place une phase d'exploration avant les solutions : recueillir ce que les métiers et les utilisateurs savent déjà, puis fixer le problème et les indicateurs de réussite. Un cahier des charges qui fige une liste d'écrans avant cette étape décrit une solution, pas un besoin.

## Qui décide des données personnelles

Dès que le logiciel touche des données de clients, de salariés ou de candidats, le document doit dire qui décide. La [CNIL, dans sa fiche du 6 juin 2025](https://www.cnil.fr/fr/rgpd-comment-bien-identifier-son-role), rappelle que la qualification ne dépend pas d'un choix contractuel. Elle dépend des faits : qui décide du pourquoi et du comment.

Le responsable du traitement décide des moyens essentiels : quelles données, pendant combien de temps, quels destinataires. Les moyens non essentiels, dont le choix d'un logiciel, peuvent être laissés au prestataire. La même fiche donne deux exemples utiles à un projet de développement. Un développeur qui intervient sur des données hébergées sur le serveur de l'application, pour de la maintenance ou de l'infogérance, est en principe sous-traitant. Un développeur qui croise des données issues de plusieurs applications pour proposer de nouveaux services peut être responsable du traitement.

Le contrat écrit est obligatoire. La CNIL demande qu'il ne se contente pas de recopier le RGPD. Il doit dire comment les obligations sont mises en œuvre, notamment le niveau de sécurité attendu. Même face à un prestataire plus gros, le responsable du traitement ne se décharge pas de ses obligations. En cas de contrôle, la CNIL n'est pas liée par l'étiquette du contrat. Elle regarde les faits, et elle peut requalifier les rôles si l'étiquette ne correspond pas.

Dans le cahier des charges, ce point tient en quelques lignes : quelles données, pour quelle finalité, qui en décide, où elles sont hébergées, ce qu'il en advient à la fin de la prestation. Le détail juridique appartient au contrat, pas à une planche de maquettes.

Si le logiciel permet à un consommateur de conclure un contrat à distance, une autre question se pose, celle de l'accessibilité du service. Nous l'avons séparée : [qui est obligé, et qui ne l'est pas](/blog/accessibilite-site-web-obligation). Un logiciel utilisé seulement par vos salariés ne tombe pas dans le même texte.

## Comment lire les devis qui reviennent

Reprenez les six décisions et cochez. Le devis nomme-t-il les utilisateurs et la tâche. Reprend-il ce qui est dehors. Dit-il qui héberge, qui détient le code source, et ce que deviennent les données. Sépare-t-il la première version de ce qui sera chiffré plus tard.

Un devis qui répond à une autre liste n'est pas un devis moins cher. Il répond à un autre travail. Renvoyez-le. Négocier un rabais sur un périmètre flou ne règle rien.

Nous chiffrons à partir de ces décisions. Si elles ne sont pas écrites, le premier travail est de les écrire avec vous. Pas de produire des maquettes d'un logiciel dont les bords n'existent pas.
