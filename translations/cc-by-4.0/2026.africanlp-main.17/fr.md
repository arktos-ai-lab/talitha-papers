> Machine translation (fr) of "Morphologically-informed Somali Lemmatization Corpus built with a Web-based Crowdsourcing Platform" by Abdifatah A. Gedi, Shafie A. Mohamed, Yusuf A. Yusuf, Muhidin A. Mohamed, Fuad M. Hassan, Houssein A. Assoweh, https://aclanthology.org/2026.africanlp-main.17/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Corpus de lemmatisation somali morphologiquement informé construit avec une plate-forme de crowdsourcing basée sur le Web

Abdifatah A. Gedi, Shafie A. Mohamed, Yusuf A. Yusuf, Muhidin A. Mohamed, Fuad M. Hassan, Houssein A. Assoweh

**Affiliations**  
Abdifatah A. Gedi1  
Shafie A. Mohamed1  
Yusuf A. Yusuf1  
Muhidin A. Mohamed1,2  
Fuad M. Hassan3  
Houssein A. Assoweh4  
1Jamhuriya University of Science & Technology, Mogadishu, Somalia; 2Aston University, UK  
3Somali National University, Mogadishu, Somalia; 4Université de Djibouti, Djibouti  
Correspondence: 

## Résumé

La lemmatisation, qui réduit les mots à leurs formes de base, joue un rôle clé dans des tâches telles que la recherche d'informations, l'indexation de texte et les modèles de langage basés sur l'apprentissage automatique. Cependant, un défi de recherche clé pour les langues peu dotées en ressources telles que le somali est le manque de jeux de données de lemmatisation annotés par des humains et de vérité terrain fiable pour sous-tendre une analyse morphologique précise et l'entraînement de modèles TAL pertinents. Pour résoudre ce problème, nous avons développé le premier lexique de lemmatisation somali à grande échelle, couplé à une plate-forme de crowdsourcing pour une expansion continue. Le système exploite la morphologie agglutinante et dérivationnelle du somali, comprenant plus de 5 584 mots racines et 78 629 formes dérivées, chacun annoté avec des étiquettes de partie du discours. À des fins de validation des données, nous avons conçu un lemmatiseur pilote basé sur un lexique intégré à une logique basée sur des règles pour traiter les termes hors vocabulaire. L’évaluation d’un corpus de 294 documents couvrant les articles de presse, les publications sur les médias sociaux et les messages courts montre une précision de lemmatisation de 51,27 % pour les articles complets, 44,14 % pour les extraits et 59,51 % pour les textes courts tels que les tweets. Ces résultats démontrent que la combinaison de ressources lexicales, de balisage POS et de stratégies basées sur des règles fournit un cadre robuste et évolutif pour traiter la complexité morphologique en somali et dans d'autres langues à faibles ressources.

## 1 Introduction

La lemmatisation est une étape fondamentale en traitement automatique des langues (TAL) qui prend en charge des tâches telles que la recherche d'information, la classification de textes et la traduction automatique en réduisant les mots à leurs formes canoniques. C'est un processus morphologique qui convertit les mots fléchis en leurs formes de base, également connues sous le nom de lemmes. Pour les noms, cela correspond à la forme singulière; pour les verbes, l'infinitif; et pour les adjectifs ou les adverbes, la forme positive. Essentiellement, la lemmatisation normalise différentes variantes morphologiques d'un mot en les mappant au même lemme sous-jacent, permettant de les analyser comme un seul terme ou concept. En réduisant le nombre de termes distincts, la lemmatisation simplifie le texte et facilite les tâches de traitement en aval. Par exemple, dans les systèmes de recherche d'information, la lemmatisation peut améliorer le rappel, car les requêtes et les documents qui sont normalisés morphologiquement sont plus susceptibles de correspondre (Liu et al., 2012).

Pour de nombreuses langues africaines à faibles ressources, la lemmatisation est particulièrement difficile en raison de la rareté des données annotées et des modèles morphologiques complexes (Adelani, 2025). La recherche récente a fait des progrès grâce à des approches telles que le pré-entraînement multilingue, la segmentation morphologique et les ensembles de données supervisées limitées, mais la performance globale reste incohérente. Cet article examine l'état de la tâche et des ressources de lemmatisation pour la langue somalie.

Les travaux antérieurs sur la lemmatisation somalienne ont été limités, caractérisés par un minimum de données et aucune intégration de l'information sur les parties du discours (POS), malgré son importance pour le traitement de la morphologie complexe du somali (Mohamed et Mohamed, 2023). Dans cet article, nous élargissons le jeu de données, introduisons un outil d'annotation pour simplifier l'étiquetage, et proposons une approche hybride combinant des méthodes basées sur des règles, la dérivation de racines, des stratégies de recherche et l'étiquetage POS. Notre évaluation démontre des améliorations significatives par rapport aux méthodes antérieures, établissant une base plus robuste pour les recherches futures en TAL du somali dans des conditions de ressources limitées.

Dans cette étude, nous abordons le problème de la lemmatisation pour la langue somalienne, dans le but de développer une méthode de normalisation des mots dérivés de la même racine. Notre attention se porte principalement sur le "MAXAA TIRI", - le dialecte écrit principal du somali - qui avait été exploré précédemment dans notre étude initiale (Mohamed et Mohamed, 2023). En nous appuyant sur ce travail, nous avons considérablement élargi les jeux de données en termes de mots racines, de leurs formes dérivées, et de l'ajout d'un outil d'annotation conçu à cet effet pour faciliter la création de ressources linguistiques de haute qualité soutenant le crowdsourcing et les recherches futures liées au TAL. Le lemmatiseur pilote construit sur le jeu de données développé identifie et extrait des formes de racines significatives à partir de variantes fléchies, en utilisant une approche hybride qui intègre la méthode de recherche avec un traitement à base de règles et fournit une base solide pour un traitement informatique ultérieur de la normalisation des mots somaliens.

Les principales contributions de ce travail sont les suivantes :

1. Premièrement, nous avons construit un lexique élargi de lemmatisation somali qui intègre les règles morphologiques somaliennes et couvre un éventail plus large de formes de racines et de leurs flexions.

2. Ensuite, nous avons conçu et mis en œuvre un outil d'annotation pour permettre une collaboration efficace au sein de l'équipe d'annotation.

3. Troisièmement, nous avons créé un algorithme de lemmatisation des mots somalis construit sur le lexique élargi intégré avec une méthode basée sur des règles

4. Quatrièmement, nous avons testé le lemmatiseur sur un corpus somalien de différentes longueurs et domaines pour évaluer ses performances.

## 2 Travaux connexes

La lemmatisation du texte est une tâche fondamentale du TALN, considérée comme un problème de recherche résolu pour les langues bien dotées en ressources telles que l'anglais, le français et le chinois (Bergmanis et Goldwater, 2018 ; Manjavacas et al., 2019). Cependant, il reste un défi de recherche significatif pour les langues sous-dotées comme le somali (Miletić et Siewert, 2023 ; Mohamed et Mohamed, 2023). Bien que des progrès significatifs aient été réalisés pour diverses tâches de TALN avec l'émergence des réseaux de neurones et des modèles basés sur les transformateurs, le développement de jeux de données de lemmatisation annotés manuellement, tels que des paires de mots dérivés de la racine enrichies de balises de partie du discours, reste une approche bien établie et indispensable pour les langues à morphologie complexe et à ressources numériques limitées, comme le somali (Sahala et al., 2023 ; Stanković et al., 2016 ; Gordin et al., 2025).

Lié à ce qui précède, plusieurs études connexes ont contribué au développement des ressources des étapes fondamentales de normalisation de texte en TAL, y compris la lemmatisation des mots. Par exemple, le travail récent de Mathayo et Kondoro (2024) sur le swahili, qui est une langue à faibles ressources, a introduit un vaste ensemble de données de conjugaison de verbes pour traiter sa morphologie agglutinante. Couvrant plus de 319 000 formes verbales, cet ensemble de données facilite les étapes essentielles du pipeline de TALN, y compris la lemmatisation et l’analyse morphologique, ce qui en fait une ressource précieuse pour faire progresser le TALN dans les langues bantoues à faibles ressources. De plus, KinyaBERT (Nzeyimana et Rubungo, 2022) démontre que l'intégration de la structure morphologique explicite dans les modèles transformateurs améliore les performances par rapport aux méthodes basées uniquement sur les sous-mots pour le kinyarwanda. Alors que les études de parsing neuronal multilingue sur le bambara, le wolof et le yoruba (Dione, 2021) montrent que les approches de transfert neuronal reposent encore sur des annotations structurées telles que les lemmes et les caractéristiques morphologiques.

Malgré l'intérêt croissant pour le TAL pour les langues sous-dotées, le somali reste notablement sous-représenté dans la littérature. Peu d'études ont abordé les tâches de base du TALN ou le développement de ressources linguistiques pour la langue. Par exemple, Mohammed (2020) a étudié l'étiquetage en catégories grammaticales (POS) à l'aide de méthodes statistiques et d'apprentissage automatique, atteignant une exactitude de 87,51 % grâce à une validation croisée décuplée. De plus, (Badel et al., 2023) développent un corpus annoté - un ensemble de données constitué de 2 335 documents issus de plateformes en ligne prestigieuses, notamment Hiiraan Online, Dhacdo.net, et des collections de poésie somalie - pour la recherche d'information en langue somalie. En outre, Nimaan et coll. (2006) ont exploré la transcription automatique de la parole pour la langue somalienne, en construisant un corpus audio de 10 heures et en rapportant un taux d'erreur de mot (WER) d'environ 21 %. Récemment, Mohamed et al (2025) ont développé deux ensembles de données somaliennes pour la détection des fausses nouvelles et la classification de la toxicité provenant des médias sociaux et étiquetés par des annotateurs humains. Leur travail a également introduit le premier modèle de langage somali monolingue basé sur BERT, nommé SomBERTa, qui a surpassé les modèles multilingues comparés comme AfriBERTa et AfroXLMR dans la classification des fausses nouvelles et de la toxicité, atteignant l'exactitude moyenne la plus élevée de 87,99 % et soulignant des directions prometteuses pour la recherche en TAL somali. D’autres études de recherche sur les langues à faibles ressources ont utilisé des LLM multilingues couvrant des tâches de TALN somaliennes telles que la traduction automatique (Wang et al., 2024; Adelani et al., 2022) et la classification de textes (Adelani et al., 2023; Alabi et al., 2022).

L'étude actuelle fait suite à notre travail précédent (Mohamed et Mohamed, 2023) qui a été pionnier dans le développement d'une ressource de lemmatisation en somali et qui a spécifiquement abordé la lemmatisation pour la langue somalie. Bien que cette recherche s’appuie sur cette étude initiale (qui a été publiée uniquement sous forme de prépublication non archivée), elle apporte plusieurs extensions importantes, notamment l’expansion de l’ensemble de données de 1247 mots-racine à 5584 mots, l’ajout d’informations morphologiques telles que les balises de partie du discours (POS) et, plus important encore, le développement d’un outil d’annotation de données sur mesure basé sur le Web pour faciliter le crowdsourcing communautaire et le développement ultérieur du corpus.

## 3 Méthodologie

Cette section décrit la méthodologie employée dans le développement de la plate-forme de gestion des données, et la base de données lexicale somalienne complète pour la lemmatisation des mots jumelée avec les balises PoS associées. Le pipeline de réalisation de la recherche comprend six phases clés: développement du système, collecte de données, annotation, construction de la base de données lexicales, validation par crowdsourcing et tests pilotes des données construites sous la forme d'une évaluation de la lemmatisation.

## 3.1 Plateforme de lemmatisation et base de données

Une plate-forme d'annotation Web personnalisée a été développée pour faciliter la collecte de données, l'annotation et l'expansion de l'ensemble de données au-delà de cette recherche via le crowdsourcing communautaire. Techniquement parlant, et en s'inspirant de plateformes similaires et de ressources lexicales (Habash et Dorr, 2003), nous avons mis en œuvre une architecture de base de données relationnelle dans laquelle chaque mot racine sert d'ancre lexicale liée à ses formes dérivées et à leurs étiquettes PoS. Toutes les données ont été stockées à l'aide d'un schéma SQL structuré, permettant une récupération, une expansion et une liaison efficaces entre les variantes morphologiques. Ce système garantit également la qualité des données en imposant la cohérence structurelle, en empêchant les doublons et en standardisant les catégories POS tout en permettant aux annotateurs d'enregistrer systématiquement les variantes dérivationnelles aux côtés de leurs étiquettes PoS, produisant ainsi une ressource lexicale fiable et de haute qualité (Figure 1).

Ce système de lemmatisation collaborative formalise la répartition des tâches parmi les contributeurs, combinant l'expertise linguistique avec des pratiques d'annotation évolutives. En intégrant la validation et la vérification à plusieurs points du pipeline, la ressource résultante atteint un équilibre entre la précision morphologique et la facilité d'utilisation pour les tâches de TAL en aval telles que la lemmatisation, le marquage POS et la traduction automatique.

p03-01.png

Figure 1 : Processus d'annotation des données et d'approbation par un expert

Toutes les données recueillies et annotées, y compris la compilation des mots-racine, les formes dérivées et leurs balises POS ont été vérifiées de manière itérative, avec des experts de la langue somalienne de l'Académie intergouvernementale de la langue somalienne qui ont procédé à des vérifications croisées de la qualité des données, de la logique de dérivation, des affectations POS et de la cohérence globale des données. Des divergences ont été occasionnellement identifiées lors de ces vérifications et résolues, ce qui a renforcé à la fois la fiabilité et la validité linguistique de l'ensemble de données.

## 3.1.1 Fonctionnalités de base de la plateforme

La plateforme développée comprend toutes les fonctionnalités nécessaires, du téléchargement des formes de base des mots et de leur annotation avec leurs formes dérivées et leurs étiquettes de PoS, à la modération de la qualité des données et à la surveillance statistique via un tableau de bord personnalisé. La fonctionnalité de téléchargement de mots racines (figure 7 annexe A) sert de composant central du système et de la base de données, permettant l’insertion, la modification et la suppression de mots racines. Des mécanismes de validation intégrés empêchent les doublons et assurent la conformité aux règles morphologiques somaliennes. Une fois approuvés, les mots racines forment la base de la génération de dérivés et de l'annotation POS, assurant l'exactitude et l'évolutivité de la ressource lexicale.

Les annoteurs commencent ensuite à enrichir les mots-racine approuvés avec des formes dérivées et à leur attribuer la balise de partie du discours (POS) correspondante. Comme le montre la figure 8 de l'annexe B, l'interface affiche uniquement les racines validées, garantissant ainsi un contrôle de qualité. Les utilisateurs spécifient le type de mot, la catégorie POS, le mot racine et tous les dérivés associés. Ce flux de travail structuré maintient la cohérence des annotations, empêche les doublons et lie chaque dérivé à sa racine validée, créant des entrées lexicales linguistiquement robustes qui prennent en charge les tâches de TAL en aval telles que la lemmatisation et l'analyse morphologique.

La plateforme comprend également une interface de recherche accessible au public et prend en charge les requêtes de formes racines et dérivées, le filtrage par étiquettes POS et l'exportation de données pour une analyse externe. Par exemple, elle permet aux utilisateurs d'explorer les données lexicales en entrant des termes complets ou partiels. Le système récupère les formes racine, les balises POS et les formes dérivées, y compris leurs structures morphologiques. Par exemple, une requête de recherche telle que "abuu" renvoie tous les mots qui contiennent cette sous-chaîne, qu'il s'agisse d'un mot racine ou d'un mot dérivé (Figure 9). Cette interface transparente et intuitive facilite l'accès ouvert à la base de données lexicale, permettant aux linguistes, aux chercheurs en TAL, et aux apprenants de langues d'analyser et d'explorer la morphologie somalienne de manière efficace. L'architecture du système a été conçue pour l'évolutivité, permettant l'intégration avec des outils TAL supplémentaires à l'avenir.

Enfin, le système est conçu pour soutenir le crowdsourcing communautaire afin de faciliter l'expansion future de la ressource de lemmatisation développée, améliorer la scalabilité et maintenir la qualité des données (Figure 2). Cela nécessiterait que les nouveaux utilisateurs et annotateurs de données s'inscrivent et subissent une approbation avant de contribuer à l'expansion des données. Et comme pour les données actuelles, toutes les futures soumissions doivent être examinées par des modérateurs experts à travers un processus de vérification croisée afin de garantir la cohérence dans l'étiquetage POS et la logique de dérivation.

p04-01.png

Figure 2: Fonctionnalité/processus de crowdsourcing de la plateforme

## 3.2 Résumé de l'ensemble de données

Au total, nous avons compilé un corpus composé de 5 584 mots-racines à partir desquels un total de 78 629 formes dérivées marquées PoS ont été générées. Comme résumé dans le tableau 1, les noms constituent 56,73% (44 603 mots) du corpus, tandis que les verbes représentent 43,27% (34 026 mots). De plus, le Tableau 2 montre les distributions détaillées des sous-catégories de noms et de verbes.

Tableau 1 : Répartition du jeu de données par principale catégorie grammaticale

p04-02.png

## 4 Évaluation pilote

Dans cette étude, nous étendons l'approche proposée dans Mohamed et Mohamed (2023), qui a introduit un cadre de lemmatisation de la langue somalie en deux étapes (Figure 3). En bref, ce cadre a commencé par la construction d'un lexique en compilant et en associant manuellement des mots-racine et des mots dérivés en fonction de critères linguistiques définis. Dans la seconde étape, des règles morphologiques écrites ont été appliquées pour lemmatiser les mots qui ne se trouvent pas dans le lexique. Cette combinaison de méthodes lexicales et de méthodes fondées sur des règles a été utilisée pour tester et valider l'utilisabilité du corpus de lemmatisation créé dans le présent travail.

p04-03.png

Figure 3 : Lexique et méthode de lemmatisation basée sur des règles

Bien que la présente évaluation se concentre sur les méthodes fondées sur des règles, la ressource développée est conçue pour soutenir les futurs systèmes de TALN somaliens basés sur des neurones et des LLM. Les grands modèles de langage s'appuient généralement sur une tokenisation sous-mot et ont souvent du mal avec les langues morphologiquement riches en l'absence de supervision morphologique explicite. Les paires racine-dérivée et les annotations POS curatées dans ce jeu de données peuvent être utilisées pour générer des données d'entraînement supervisées, construire des benchmarks d'évaluation, guider le post-traitement morphologique et soutenir les pipelines hybrides qui combinent la modélisation neuronale avec des contraintes linguistiques. Ainsi, ce travail fournit une infrastructure linguistique fondamentale qui complète et permet de futures approches axées sur les données.

Tableau 2: Distribution des modèles grammaticaux dans l'ensemble de données lexicales somaliennes

p05-01.png

En particulier, pour évaluer la robustesse du lexique construit, 294 documents texte somaliens de différentes longueurs ont été collectés, qui était un ensemble de données diversifié couvrant plusieurs domaines de discours public à haute fréquence de textes somaliens provenant de diverses plateformes numériques, y compris les publications sur les médias sociaux, BBC-Somali et d’autres organes d’information en ligne réputés. Le corpus a été soigneusement classé en 8 domaines thématiques qui reflètent les domaines les plus importants du discours public dans la société somalienne (tableau 3).

Tableau 3 : Répartition de l'ensemble de données d'essai par domaine

p05-02.png

Au-delà de la diversité thématique, le jeu de données a été classé selon la taille du texte afin de capturer les variations structurelles et contextuelles dans différents contextes de communication. Plus précisément, les textes ont été regroupés en trois catégories: petits, moyens et longs textes (articles de presse complets). Cette stratification est essentielle pour évaluer l'algorithme de lemmatisation, car les textes courts présentent souvent une variabilité lexicale élevée et un contexte limité, tandis que les textes longs présentent des structures de discours plus cohérentes et des formes morphologiques plus riches.

L'analyse quantitative de l'ensemble de données a révélé que les petits textes contenaient en moyenne 86,56 jetons, les textes moyens en contenaient en moyenne 257,17 et les textes longs en contenaient en moyenne 563,79. Cette distinction claire dans la longueur des jetons valide l'efficacité de la catégorisation basée sur la taille et fournit une base solide pour évaluer les performances du modèle sur des types de textes somaliens hétérogènes. En incorporant cette catégorisation basée sur la taille, l'ensemble de données fournit une base solide pour évaluer les performances du modèle sur des types de textes somaliens hétérogènes (Figure 4).

p05-03.png

Figure 4 : Distributions de longueur de jetons de document

Après le prétraitement, le corpus a été normalisé en supprimant la ponctuation, les jetons numériques et les mots vides courants, ne laissant que le contenu textuel nettoyé pour l'analyse. Cette étape était essentielle pour garantir que le traitement morphologique s'opérait exclusivement sur des unités linguistiquement significatives. Le jeu de données nettoyé a ensuite été testé en utilisant notre système de lemmatisation basé sur des règles, qui intègre des ressources lexicales avec des règles morphologiques spécifiques au somali.

Pour contextualiser la performance du cadre de lemmatisation lexique-et-règle proposé, nous le comparons à deux lignes de base simples. La première ligne de base est la recherche uniquement par lexique, où les jetons sont appariés directement à la base de données lexicale sans appliquer de règles morphologiques; les jetons non appariés restent non résolus. La deuxième ligne de base est le mappage d'identité, où chaque jeton est retourné inchangé comme son propre lemme. Ces lignes de base fournissent des références de limite inférieure qui aident à quantifier la contribution des règles morphologiques au-delà de la couverture du dictionnaire.

L'évaluation a révélé que le système a réussi à lemmatiser et à annoter plus de 51 pour cent des jetons, en les réduisant à leurs formes de racines canoniques et en assignant simultanément des balises de partie du discours (POS) appropriées. Ce double résultat est crucial pour les tâches de traitement automatique du langage naturel (TALN) en aval, car il standardise non seulement la variation lexicale, mais fournit également des informations syntaxiques et grammaticales qui peuvent améliorer des applications telles que la classification de texte, la traduction automatique et la recherche d'information.

p06-01.png

Figure 5 : Proportion de jetons lemmatisés avec succès par rapport aux jetons non résolus

De plus, en plus de la variation au niveau du domaine, nous avons examiné comment la taille du texte influençait les résultats de la lemmatisation. Les résultats montrent une relation claire entre la longueur du texte et les performances du système. Les textes courts ont obtenu le taux de résolution le plus élevé, avec environ 60 pour cent des tokens auxquels un lemme et une étiquette POS associée dérivée du lexique ont été attribués. En revanche, les textes de longueur moyenne ont obtenu un taux de résolution de 47 %, tandis que les textes longs ont enregistré la performance la plus faible.

Cette tendance peut s'expliquer par les caractéristiques structurelles des différentes tailles de texte. Les textes courts, tels que les publications sur les médias sociaux et les commentaires des utilisateurs, ont tendance à contenir moins de jetons et des constructions morphologiques plus simples, ce qui les rend plus propices à la lemmatisation basée sur des règles. Les textes de longueur moyenne, bien qu'offrant un contexte plus riche, incluent souvent une plus grande diversité lexicale et des structures dérivationnelles plus complexes, ce qui pose des défis aux systèmes basés sur des règles. Les longs textes, tels que les articles de presse complets et les rapports analytiques, sont particulièrement difficiles en raison de leur fréquence plus élevée de composition, de dérivation et de vocabulaire rare, ce qui augmente le nombre de jetons non résolus.

p06-02.png

Figure 6 : Exactitude de la lemmatisation (pourcentage de jetons réduits avec succès à des formes racinaires) dans les différentes catégories de longueur de texte

Pour évaluer davantage la robustesse du lemmatiseur basé sur des règles, nous avons évalué ses performances à travers différents domaines thématiques du corpus. Les résultats indiquent une variation notable des taux de résolution selon le domaine. Plus précisément, la proportion moyenne de tokens lemmatisés avec succès et auxquels des étiquettes POS ont été attribuées était la plus élevée dans le domaine des Affaires (72,38 pour cent), suivi par l'Éducation (49,38 pour cent) et la Politique (46,14 pour cent), tandis que les catégories de texte restantes ont résolu 45 pour cent.

Cette distribution suggère que les domaines tels que les affaires ont bénéficié d'une plus grande régularité lexicale et d'un plus fort chevauchement avec le lexique organisé, ce qui a entraîné un taux de résolution significativement plus élevé. En revanche, les catégories telles que la technologie, la santé et les sports ont présenté une résolution inférieure.

Tableau 4 : % de mots lemmatisés par domaine textuel

p06-03.png

## 5 Discussion

Cette étude démontre l'application d'une méthodologie informée linguistiquement et fondée empiriquement pour construire une ressource de lemmatisation à grande échelle pour la langue somalie, avec un accent sur le dialecte écrit MAXAA TIRI. Notre cadre de collecte et d'analyse de données a été conçu pour capturer l'authenticité linguistique, la diversité morphologique et la couverture de domaine, qui sont toutes des exigences clés pour évaluer les systèmes de TAL dans des contextes de langues peu dotées.

Nous avons compilé un total de 5 584 mots racines vérifiés linguistiquement, issus de plateformes de corpus réputées et soigneusement validés par des linguistes somalis afin de réduire le bruit et de garantir l'exactitude. Ces mots-racines ont été étendus à 78 629 dérivés marqués POS, créant ainsi une ressource complète. La base lexicale résultante capture les propriétés agglutinantes et dérivationnelles de la langue somalie, ce qui fournit une base solide pour les applications en aval, y compris la lemmatisation, l'étiquetage par POS, la recherche d'informations et la classification.

Pour préserver la cohérence structurelle et l'intégrité des données, l'étude introduit une plateforme d'annotation et de gestion basée sur le web utilisant une architecture de base de données relationnelle avec validation en temps réel pour prévenir la duplication. Le crowdsourcing contrôlé, soumis à une validation par des experts, a assuré la précision linguistique. De telles stratégies d'annotation hybrides reflètent de plus en plus les meilleures pratiques en TAL pour les langues peu dotées, où l'annotation entièrement manuelle est impraticable et les méthodes entièrement automatisées risquent de propager le bruit. Les évaluations empiriques de 294 documents couvrant plusieurs domaines textuels et catégories de longueur ont démontré des modèles de performance clairs. Les textes courts, en particulier le contenu des médias sociaux, ont atteint l'exactitude de lemmatisation la plus élevée (environ 60 %), attribuable à des structures syntaxiques plus simples et à une complexité morphologique réduite. En revanche, les articles de nouvelles plus longs ont démontré une plus faible précision en raison de la variabilité lexicale accrue et des modèles de dérivation complexes.

L'analyse spécifique au domaine a confirmé en outre que les systèmes basés sur des règles dépendent fortement du niveau de structuration du texte. Certains documents commerciaux écrits ont atteint une exactitude de 72,38%, bénéficiant d'une terminologie standardisée et répétitive telle que 'heshiis' (accord), 'maalgashi' (investissement), 'deyn' (prêt), 'dakhliga' (revenu) et 'shirkad' (entreprise), qui correspondent parfaitement au lexique construit. En revanche, des domaines tels que la technologie et la santé ont montré des performances plus faibles, possiblement parce qu'ils contiennent :

Terminologie empruntée, par exemple, 'kombiyuutar' (ordinateur), 'antibaayootik' (antibiotique), etc.

Code-switching, e.g., 'waxaan updategareeyay system-ka' (I updated the system), etc.

Incohérence orthographique, p. ex., « cafimaad/ caafimaad » (santé), etc.

Ces résultats illustrent que la diversité des ensembles de données, non seulement dans la structure linguistique, mais aussi dans le domaine et la longueur du texte, est essentielle pour une évaluation robuste du système. Ces caractéristiques défient les méthodes déterministes en augmentant les taux de mots hors vocabulaire et l'ambiguïté morphologique. De plus, la variation de performance observée souligne davantage les limites des systèmes à base de règles dans la gestion de la variation dialectale, de l'alternance codique et de l'incohérence orthographique.

Dans l'ensemble, l'étude présente un lexique de lemmatisation pionnier et un outil d'annotation web qui a abouti à une ressource TAL somalienne validée linguistiquement, avec son évaluation empirique pilote sur divers jeux de données de test montrant des performances prometteuses. Les résultats de l'étude motivent également l'intégration de ressources lexicales organisées avec des techniques de modélisation statistique et neuronale pour obtenir une plus grande généralisation dans les langues morphologiquement complexes et peu dotées.

## 6 Conclusion

Cette étude a développé une infrastructure évolutive et linguistiquement fondée pour les ressources du TALN somalien, allant au-delà de la preuve de concept pour créer un lexique de lemmatisation réutilisable. Le travail a fourni une grande base de données validée par des experts reliant 5 584 racines à plus de 78 629 dérivés étiquetés POS, soutenue par une plate-forme d'annotation et de crowdsourcing basée sur le Web qui permet une expansion durable des données futures. Des tests empiriques portant sur 294 documents couvrant plusieurs domaines et plusieurs longueurs de texte ont démontré que le dictionnaire et l’approche basée sur des règles reposant sur l’ensemble de données développé peuvent lemmatiser plus de 51% des jetons dans l’ensemble. Plus précisément, les performances ont varié selon les domaines, avec la plus haute exactitude observée dans les textes d'affaires (72 %). Le système a également obtenu de meilleurs résultats sur des contenus plus courts et moins complexes, tels que les commentaires sur les médias sociaux.

Les recherches futures liées à ce travail se concentreront sur les directions suivantes:

Élargissement de la base de données lexicale par le biais du crowdsourcing contrôlé et de l'annotation pilotée par la communauté afin d'accroître la couverture des domaines et la scalabilité.

Aborder la variation dialectale, la morphologie irrégulière, l'incohérence orthographique et la terminologie empruntée à travers des approches linguistiques-neurales hybrides.

Intégration des techniques d'apprentissage automatique et d'apprentissage profond pour compléter le système basé sur des règles afin de permettre une lemmatisation sensible au contexte.

Exploiter l'apprentissage par transfert interlingue pour d'autres langues morphologiquement riches telles que l'amharique et l'arabe.

Dans l'ensemble, cet article établit à la fois un nouveau corpus lexical pour le somali et une méthodologie reproductible pour d'autres langues sous-dotées, démontrant comment l'expertise linguistique, la participation communautaire et les méthodes computationnelles peuvent converger pour construire des écosystèmes de TAL durables pour les langues sous-représentées.

## Disponibilité des données

Les ensembles de données sont mis à la disposition de la communauté de recherche sur cette page GitHub.

## Notes

1 http://annot.just.edu.so/

2 https://github.com/ShafieAbdi/

## Références

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, and 26 others. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053-3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani. 2025. Natural language processing for african languages. arXiv preprint arXiv:2507.00297.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure FP Dossou, Akintunde Oladipo, Doreen Nixdorf, and 1 others. 2023. Masakhanews: News topic classification for african languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144-159.

Jesujoba O Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to african languages via multilingual adaptive fine-tuning. arXiv preprint arXiv:2204.06487.

Abdisalam Badel, Ting Zhong, Wenxin Tai, and Fan Zhou. 2023. Somali information retrieval corpus: Bridging the gap between query translation and dedicated language resources. In Proceedings of the 2023 conference on empirical methods in natural language processing, pages 7463-7469.

Toms Bergmanis and Sharon Goldwater. 2018. Context sensitive neural lemmatization with lematus. In 16th annual conference of the North American chapter of the association for computational linguistics: human language technologies, pages 1391-1400. Association for Computational Linguistics (ACL).

Cheikh Bamba Dione. 2021. Multilingual dependency parsing for low-resource african languages: Case studies on bambara, wolof, and yoruba. Proceedings of the International Conference on Parsing Technologies (IWPT).

Shai Gordin, Aleksi Sahala, Shahar Spencer, and Stav Klein. 2025. Evacun 2025 shared task: Lemmatization and token prediction in akkadian and sumerian using llms. In Proceedings of the Second Workshop on Ancient Language Processing, pages 242-250.

Nizar Habash and Bonnie Dorr. 2003. A categorial variation database for english. Technical report.

Haibin Liu, Tom Christiansen, William A Baumgartner Jr, and Karin Verspoor. 2012. Biolemmatizer: a lemmatization tool for morphological processing of biomedical text. Journal of biomedical semantics, 3(1):3.

Enrique Manjavacas, Ákos Kádár, and Mike Kestemont. 2019. Improving lemmatization of non-standard languages with joint learning. arXiv preprint arXiv:1903.06939.

Irene Masiringi Mathayo and Alfred Malengo Kondoro. 2024. Unveiling swahili verb conjugations: A comprehensive dataset for low-resource nlp. In Proceedings of the 2024 8th International Conference on Natural Language Processing and Information Retrieval, pages 149-156.

Aleksandra Miletić and Janine Siewert. 2023. Lemmatization experiments on two low-resourced languages: Low saxon and occitan. In Tenth Workshop on NLP for Similar Languages, Varieties and Dialects (VarDial 2023), pages 163-173.

Muhidin A Mohamed, Shuab D Ahmed, Yahye A Isse, Hanad M Mohamed, Fuad M Hassan, and Houssein A Assowe. 2025. Detection of somali-written fake news and toxic messages on the social media using transformer-based language models. arXiv preprint arXiv:2503.18117.

Shafie Abdi Mohamed and Muhidin Abdullahi Mohamed. 2023. Lexicon and rule-based word lemmatization approach for the somali language. arXiv preprint arXiv:2308.01785.

Siraj Mohammed. 2020. Using machine learning to build pos tagger for under-resourced language: the case of somali. International Journal of Information Technology, 12(3):717-729.

Abdillahi Nimaan, Pascal Nocéra, and Jean-François Bonastre. 2006. Towards automatic transcription of somali language. In Proceedings of the Fifth International Conference on Language Resources and Evaluation (LREC'06).

Antoine Nzeyimana and Andre Niyongabo Rubungo. 2022. Kinyabert: a morphology-aware kinyarwanda language model. Proceedings of the Association for Computational Linguistics (ACL).

Aleksi Sahala, Tero Alstola, Jonathan Valk, and Krister Lindén. 2023. Lemmatizing and pos-tagging akkadian with babylemmatizer and dictionary-based postcorrection. In CLARIN Annual Conference, pages 111-119. CLARIN ERIC.

Ranka Stanković, Cvetana Krstev, Ivan Obradović, Biljana Lazić, and Aleksandra Trtovac. 2016. Rule-based automatic multi-word term extraction and lemmatization. In LREC, pages 507-514.

Jiayi Wang, David Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, Muhidin Mohamed, Temitayo Olatoye, Tosin Adewumi, Hamam Mokayed, Christine Mwase, Wangui Kimotho, Foutse Yuehgoh, Anuoluwapo Aremu, Jessica Ojo, and 39 others. 2024. AfriMTE and AfriCOMET: Enhancing COMET to embrace under-resourced African languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997-6023, Mexico City, Mexico. Association for Computational Linguistics.

## A Annexe

Annexe A : Téléchargement de mots racine approuvés

## B Annexe

Annexe B : Annotation des mots racines

## C Annexe

Annexe C: Recherche de mots

## D Annexe

Annexe D : Interface de la page d'accueil

p10-01.png

Figure 7 : Téléchargement des mots racines approuvés sur la plateforme

p10-02.png

Figure 8: Annotation des données

p11-01.png

Figure 9: Outil d'annotation: interface de recherche de mots

p11-02.png

Figure 10: Outil d'annotation: Interface de page d'accueil
