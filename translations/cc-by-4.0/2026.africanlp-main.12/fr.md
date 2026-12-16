> Machine translation (fr) of "Synthetic Data Generation Pipeline for Low-Resource Swahili Sentiment Analysis: Multi-LLM Judging with Human Validation" by Samuel Gyamfi, Alfred Malengo Kondoro, Yankı Öztürk, Richard Hans Schreiber, Vadim Borisov, https://aclanthology.org/2026.africanlp-main.12/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Pipeline de Génération de Données Synthétiques pour l'Analyse de Sentiment en Swahili à Faibles Ressources : Jugement Multi-LLM avec Validation Humaine

Samuel Gyamfi, Alfred Malengo Kondoro, Yankı Öztürk, Richard Hans Schreiber, Vadim Borisov

**Affiliations**  
Samuel Gyamfi1, Alfred Malengo Kondoro1,2, Yankı Öztürk1  
Richard H. Schreiber1, Vadim Borisov1  
1tabularis.ai  
2Hanyang University  


## Résumé

Malgré qu'il serve plus de 100 millions de locuteurs en tant que lingua franca africaine vitale, le swahili reste gravement sous-doté pour le traitement automatique des langues, ce qui entrave le progrès technologique en Afrique de l'Est. Nous présentons une solution évolutive : un pipeline de génération de données synthétiques contrôlable qui produit du texte swahili ancré culturellement pour l'analyse des sentiments, validé par des juges automatisés LLM. Pour garantir la fiabilité, nous réalisons une évaluation humaine ciblée avec un locuteur natif du swahili sur un échantillon stratifié, obtenant un accord de 80,95 % entre les étiquettes de sentiment générées et la vérité terrain humaine, avec un accord fort sur les évaluations de qualité du juge. Cela démontre que la génération et l'évaluation de la qualité basées sur la LLM peuvent être efficacement transférées vers des langues à faibles ressources. Nous publions un jeu de données et fournissons un pipeline reproductible en parallèle, offrant une connaissance et une matière de travail abondantes pour les chercheurs en TAL dans des contextes sous-équipés. Notre ensemble de données et le pipeline de génération reproductible complet sont accessibles au public dans le référentiel Swahili Sentiment Dataset et le référentiel GitHub.

## 1 Introduction

Les progrès du traitement du langage naturel n’ont pas été répartis uniformément dans les langues du monde, laissant de nombreuses langues «à faibles ressources» sans données suffisantes pour le développement de modèles modernes (Joshi et al., 2020; Nekoto et al., 2020; Hedderich et al., 2021). Le swahili (kiswahili), une langue majeure de communication en Afrique de l'Est et centrale et une langue officielle de l'Union africaine, reste l'une de ces langues sous-desservies malgré ses plus de 100 millions de locuteurs (Orife et al., 2020; Ndimbo et al., 2025). La rareté des données limite le développement d'outils de TALN de haute qualité pour le swahili et risque d'élargir le fossé numérique. La morphologie agglutinante de la langue et le système complexe de classes nominales amplifient encore le défi, car de telles structures linguistiques sont souvent sous-représentées dans les corpus dominés par l'anglais et d'autres langues à ressources élevées (Gutman et Avanzati, 2013; Arnett et Bergen, 2024).

La génération de données synthétiques (parfois données artificielles (Borisov and Schreiber, 2024)) à l'aide de modèles de fondation, en particulier les grands modèles de langage (LLMs) (Bommasani et al., 2022), offre une alternative évolutive à l'annotation manuelle (Liu et al., 2024; Nadas et al., 2025). Cependant, produire un texte synthétique de haute qualité, diversifié et culturellement ancré pour les langues peu dotées exige un contrôle minutieux afin de garantir la fidélité linguistique (Kirk et al., 2024 ; Li et al., 2023).

Ce travail introduit un pipeline de données synthétiques contrôlable pour le swahili qui invite les LLMs à générer du texte ancré culturellement, utilise LLM-as-a-judge (Zheng et al., 2023) pour une évaluation de la qualité multidimensionnelle, et filtre de manière agressive pour ne conserver que les échantillons de haute qualité. Nous validons cette approche grâce à une évaluation humaine rigoureuse, atteignant un accord de 80,95% entre les étiquettes de sentiment générées et la vérité fondamentale du locuteur natif. Sur le benchmark AfriSenti (Muhammad et al., 2023), les modèles affinés avec nos données synthétiques montrent des gains macro-F1 cohérents par rapport aux lignes de base zéro-shot, démontrant que la supervision synthétique jugée peut transférer de manière fiable la capacité de sentiment dans un contexte à faibles ressources.

Nos principales contributions sont les suivantes :

1. Un pipeline de génération contrôlable pour le swahili qui intègre les contraintes de sentiment, de domaine, d'aspect, de ton et de pertinence culturelle.

2. Un mécanisme de jugement automatisé basé sur un LLM, validé par rapport à une vérité terrain humaine.

3. Preuves empiriques selon lesquelles les données synthétiques jugées améliorent les performances de classification de sentiment en swahili sur AfriSenti.

## 2 Travaux connexes

Les travaux antérieurs sur les langues peu dotées traitent la rareté des données par l'apprentissage par transfert, les méthodes interlingues et semi-supervisées, ainsi que l'étiquetage supervisé à distance, sacrifiant souvent la scalabilité au profit du bruit (Hedderich et al., 2021). Les travaux récents favorisent de plus en plus l'augmentation des données, y compris la rétro-traduction et la génération de données synthétiques basées sur LLM, en tant qu'alternatives évolutives à l'annotation manuelle.

Augmentation de données traditionnelle. Les premières approches s'appuyaient sur des transformations basées sur des règles telles que le remplacement par des synonymes et les perturbations au niveau des tokens (Feng et al., 2021), qui sont faciles à mettre en œuvre mais offrent une diversité limitée et peuvent introduire des erreurs grammaticales (Wei et Zou, 2019). Des travaux connexes ont également exploré des techniques d'augmentation plus simples, telles que l'augmentation contextuelle pour la traduction automatique (MT) de l'anglais-Swahili à ressources limitées, donnant des gains modérés (Gitau et Marivate, 2023).

Analyse du sentiment dans les environnements à faibles ressources. L'analyse des sentiments est une tâche de TAL largement étudiée pour modéliser les opinions exprimées dans un texte (Medhat et al., 2014; Wankhade et al., 2022), mais les approches développées pour les langues riches en ressources se transfèrent souvent mal aux LRL (Joshi et al., 2020).

Pour le Swahili, la rareté de grands corpus labellisés de haute qualité comparables à des référentiels anglais, tels que IMDb ou Yelp, reste un goulot d’étranglement primaire (Tunga et David, 2025). Ce défi est aggravé par la morphologie agglutinante de la langue, qui intègre des morphèmes porteurs de sentiments dans des formes verbales complexes et complique la tokenisation standard et l'extraction de caractéristiques (Arnett et Bergen, 2024; Mathayo et Kondoro, 2025), ainsi que par des nuances culturelles exprimées par des expressions idiomatiques, des proverbes et des phrases dépendantes du contexte que les modèles multilingues entraînés sur des données centrées sur l'Occident échouent souvent à capturer (Muhammad et al., 2023). En réponse, des efforts récents ont introduit des benchmarks dédiés tels qu'AfriSenti (Muhammad et al., 2023) et exploré la génération de données synthétiques pour atténuer la pénurie de données étiquetées (Sundarreson et Kumarapathirage, 2024), une direction que ce travail approfondit.

Modèles d'IA générative pour données synthétiques. Des approches génératives antérieures telles que les GAN et les VAE ont été explorées pour la génération de texte (Goodfellow et al., 2014; Kingma et Welling, 2022), mais elles offraient une contrôlabilité limitée pour la synthèse de données spécifiques à la tâche (Liu et al., 2024).

L'émergence des grands modèles de langage a considérablement fait progresser la génération de données synthétiques (Nadas et al., 2025; Davidson et al., 2025; Sundarreson et Kumarapathirage, 2024), permettant une génération automatique de texte fluide et ancrée dans le contexte par amorçage (Brown et al., 2020). Des travaux antérieurs exploitent les LLM pour la création de données synthétiques dans des tâches telles que la classification de textes, le suivi d'instructions, les systèmes de questions-réponses et l'extraction d'information (Li et al., 2023; Tan et al., 2024; IR-LLM Community, 2023), en utilisant des techniques incluant l'invite zéro et few-shot, les pipelines d'auto-instruction (Wang et al., 2023) et la génération à enrichissement contextuel (Lewis et al., 2020). Des études récentes montrent en outre que les LLMs enseignants affinés peuvent générer de grands corpus synthétiques pour l'entraînement de modèles étudiants plus petits, un paradigme qui est particulièrement efficace dans les contextes à ressources limitées (Kaddour et Liu, 2024).

Données synthétiques pour les langues sous-dotées. Bien que des jeux de données annotés par des humains de haute qualité existent pour certaines langues sous-dotées, y compris le swahili (Tunga et David, 2025 ; Zawuya et al., 2025), ils sont souvent limités en échelle, ce qui fait de la génération de données synthétiques une stratégie centrale pour l'expansion des ressources (Doshi et Bhattacharyya, 2024). La rétrotraduction demeure une approche fondamentale dans la traduction automatique neuronale à faibles ressources (Li et al., 2020; Bojar et al., 2016), tandis que des travaux plus récents explorent les LLM pour la génération de données synthétiques. Cependant, les performances des LLM diminuent fréquemment dans les contextes de langues à faibles ressources en raison du déséquilibre des données de pré-entraînement (Wang et al., 2024; Qin et al., 2025), motivant des stratégies d'adaptation telles que l'ajustement fin multilingue (Moskvoretskii et al., 2024), le transfert interlingue (Latouche et al., 2024) et l'incitation spécialisée (Deshpande et al., 2024). Des études connexes examinent également les données synthétiques basées sur la traduction automatique (traductionnisme) pour le pré-entraînement des modèles de langage dans les langues indic (Doshi et al., 2024). Pour le swahili spécifiquement, la génération augmentée par récupération a été appliquée à l'IA conversationnelle, démontrant le potentiel de la combinaison des LLMs avec des sources de connaissances externes dans ce contexte sous-doté (Ndimbo et al., 2025).

Manipulation de la complexité morphologique. Les langues morphologiquement riches et agglutinantes, comme le swahili, posent des défis bien connus pour le TALN en raison de séquences denses de morphèmes d'inflexion et de dérivation. Les méthodes standard de tokenisation sous-mot, comme l'encodage par paires d'octets (BPE), s'alignent fréquemment de manière incorrecte avec les limites des morphèmes de ces langues, introduisant de la rareté et obscurcissant la structure grammaticale (Arnett et Bergen, 2024). Des travaux antérieurs démontrent que les approches de segmentation des sous-mots tenant compte de la morphologie, telles que le déploiement de l'algorithme Prefix-Root-Postfix-Encoding (PRPE) pour la traduction automatique (Chen et Fazio, 2021), peuvent bénéficier considérablement aux contextes peu dotés.

Les études linguistiques et computationnelles du swahili mettent en évidence une morphologie verbale très structurée, à positions multiples, qui contribue aux erreurs de segmentation dans les modèles neuronaux (Wahome et al., 2023; Mathayo et Kondoro, 2025), motivant des approches à base de règles telles que SwaRegex, un transducteur lexical à états finis qui atteint une exactitude élevée dans la segmentation des verbes (Muthee et al., 2022). Des travaux récents montrent en outre que la morphologie swahili est très productive dans des contextes numériques, avec de nouvelles dérivations et des schémas de réduplication émergeant sous l'effet du mélange de codes et de l'utilisation des médias sociaux (Makulilo, 2025; Gabriel et al., 2018). Bien que notre approche n'effectue pas de segmentation morphologique explicite, ces résultats motivent l'évaluation de la plausibilité morphologique du texte swahili généré.

Contrôle de la qualité et évaluation. Un aspect critique de la génération de données synthétiques est l'évaluation de leur qualité et de leur utilité. Les métriques automatisées comme BLEU (Papineni et al., 2002), ROUGE (Lin, 2004), et METEOR (Banerjee et Lavie, 2005) sont largement utilisées mais montrent souvent une corrélation limitée avec le jugement humain (Schmidtová et al., 2024; Pillutla et al., 2021). L’évaluation du rendement des tâches en aval demeure la norme d’excellence (Guo et coll., 2024). Des travaux récents explorent l'utilisation des LLM eux-mêmes en tant qu'évaluateurs ou «juges» (Zheng et al., 2023), similaire à l'approche adoptée dans notre pipeline. Assurer la diversité et éviter le décalage de distribution sont également des préoccupations clés (Nadas et al., 2025). La subjectivité des tâches peut également impacter l'efficacité des données synthétiques (Li et al., 2023).

Notre travail s'appuie sur ces observations en employant une stratégie de prompt conditionnel pour un LLM spécifiquement conçue pour le swahili, intégrant des prompts culturellement pertinents, et utilisant un mécanisme de jugement multi-facettes basé sur un LLM pour le contrôle de la qualité, puis évaluant l'efficacité de ce pipeline sur des tâches de classification de sentiment. Nous contribuons à un ensemble de données à grande échelle généré à l'aide de ce pipeline et évaluons sa qualité sur la base de jugements automatisés, fournissant des informations sur l'efficacité et les défis de cette approche pour le swahili.

## 3 Pipeline de génération de données synthétiques

Dans cette section, nous présentons notre pipeline de génération de données synthétiques, qui se compose de cinq étapes.

## 3.1 Étape 1 : Définition des critères

Pour garantir la diversité sans dépendre d'exemples d'amorçage, nous définissons un ensemble complet de paramètres de génération contrôlables couvrant le sentiment, la structure, la qualité et le contexte sémantique. Le sentiment est modélisé sur une échelle de 5 points avec des valeurs intermédiaires (par exemple, 1,5, 4,5) pour capturer les nuances, avec un poids d'échantillonnage plus élevé attribué au neutre pour refléter les distributions naturelles. La longueur cible varie de micro (10-25 mots) à extensive (250-300 mots), en reconnaissant que les LLMs n'adhèrent pas toujours strictement aux contraintes de nombre de mots. Pour imiter le bruit du monde réel, nous introduisons un paramètre de Qualité Souhaitée allant de déplorable à exceptionnel, en demandant explicitement des imperfections telles que des fautes de frappe. La variation sémantique est contrôlée par des ensembles curatés de Domaines, Aspects et Tons : les domaines couvrent plus de 160 catégories pertinentes pour les expériences numériques d'Afrique de l'Est (par exemple, mobile money, politique, hospitalité, technologie), les aspects s'étendent sur plus de 180 dimensions d'évaluation (par exemple, qualité, service client, pertinence culturelle), et les tons incluent plus de 50 états émotionnels nuancés tels que sarcastique ou déçu mais plein d'espoir. Ce contrôle à grain fin permet la production de données synthétiques très structurées et diversifiées pour un réglage fin robuste en aval; la liste complète des critères est fournie à l'annexe E.

## 3.2 Étape 2 : Construction du prompt

Notre pipeline a utilisé deux modèles de requête distincts : l'un pour générer des échantillons et l'autre pour évaluer ces échantillons. Ceux-ci ont été fournis aux modèles générateurs et aux modèles juges, respectivement, et ont été remplis dynamiquement avec des critères randomisés pendant le processus de génération. Nous avons évalué explicitement l'utilisation d'une requête de générateur écrite dans la langue cible pour promouvoir une adhérence stylistique plus proche. Des détails supplémentaires concernant la conception et la structure des promptes sont fournis à l'annexe B.

## 3.3 Étape 3: Génération de texte synthétique

Pour augmenter la diversité linguistique et stylistique des données générées, nous utilisons deux modèles générateurs distincts : Llama 3 70B (AI@Meta, 2024) et Gemini Flash 2.0 (Google DeepMind). Les modèles sont utilisés de manière entrelacée, permettant aux comportements de génération complémentaires de faire surface à travers les domaines, les tons et les configurations de sentiment. Les deux modèles ont été sélectionnés sur la base de preuves de fortes capacités multilingues et de la probabilité d'exposition à des données swahilies substantielles lors du pré-entraînement, comme le suggèrent l'échelle du modèle, la documentation du fournisseur et les performances multilingues rapportées. Le pipeline lui-même est agnostique par rapport au nombre total d'échantillons générés et peut être mis à l'échelle à des ensembles de données arbitrairement volumineux, dans la mesure où les ressources informatiques le permettent.

p04-01.png

Figure 1 : Le pipeline proposé pour la génération robuste de données synthétiques.

## 3.4 Étape 4 : Jugement automatisé avec un ensemble de modèles multiples

Après avoir généré les 50 000 échantillons synthétiques de swahili à l'aide de nos deux modèles générateurs, nous avons mis en œuvre une stratégie d'évaluation automatisée complète pour évaluer la qualité des échantillons et déterminer le juge le plus fiable pour le filtrage à grande échelle.

Sélection de modèle de juge. Nous avons évalué trois juges LLM distincts pour évaluer les échantillons générés: GPT-4o mini (OpenAI, 2024), Claude 4.5 Haiku (Anthropic, 2025) et Grok 4.1 Fast (xAI, 2025). Ces modèles ont été sélectionnés en fonction de leur performance dans les classements publics, de leur rapport coût-efficacité pour une évaluation à grande échelle et de leurs versions les plus récentes. Chaque juge a évalué les échantillons selon cinq dimensions : Correction linguistique (0-5), Pertinence culturelle (0-5), Alignement du sentiment (0-5), Respect des instructions (0-5) et Qualité globale (0-10).

Évaluation de l'ensemble. Les trois juges ont indépendamment noté l'ensemble complet de 50 000 échantillons générés. Nous avons ensuite mené des expériences d'ensemble, en faisant la moyenne des notes des trois juges et en comparant la performance de l'ensemble à celle des juges individuels. Nous avons observé de fortes corrélations de Pearson entre les juges, en particulier entre GPT-4o mini et la moyenne de l'ensemble.

Étude de validation humaine. Pour valider la fiabilité de nos juges automatisés, nous avons effectué une évaluation humaine ciblée sur un sous-ensemble aléatoire stratifié de 126 échantillons. Un locuteur natif de swahili avec une expertise en linguistique de l'Afrique de l'Est a examiné chaque échantillon, fournissant des étiquettes de sentiment de référence et des jugements de qualité indépendants sur les cinq mêmes dimensions d'évaluation utilisées par les juges automatisés. La comparaison des annotations humaines avec les scores des juges automatisés a révélé un fort accord entre tous les juges, avec des métriques de performance détaillées dans l'annexe C.

Sélection finale des juges. Sur la base de ces résultats de validation, nous avons sélectionné GPT-4o mini (OpenAI, 2024) comme seul juge pour notre pipeline de filtrage final. Cette décision donne la priorité à la rentabilité et à la reproductibilité : en démontrant qu'un modèle unique et abordable peut servir d'évaluateur fiable lorsqu'il est correctement validé, nous fournissons un plan pratique aux chercheurs dans des contextes à faibles ressources qui peuvent ne pas avoir les budgets nécessaires pour des ensembles multimodèles coûteux. La performance de GPT-4o mini était presque identique à celle de l'ensemble complet tout en offrant des coûts d'inférence significativement plus bas, ce qui en fait le choix optimal pour une mise à l'échelle de notre ensemble de données complet.

## 3.5 Étape 5 : Filtrage automatisé et finalisation des ensembles de données

En utilisant GPT-4o mini comme juge sélectionné, nous avons filtré l'ensemble des données de 50 000 échantillons générés en fonction de leurs scores de qualité globale. Nous avons appliqué un seuil de Qualité Globale ≥ 5 (sur 10), supprimant automatiquement tout échantillon qui se situait en dessous de cette norme. Ce seuil a été choisi pour équilibrer l'échelle des ensembles de données avec l'assurance de la qualité, en conservant des échantillons qui répondaient aux normes minimales acceptables tout en supprimant seulement les extrants manifestement médiocres.

Ce processus de filtrage a conservé 47 980 échantillons. En tant qu'étape finale de prétraitement, nous avons nettoyé les échantillons retenus en supprimant tout artefact de formatage (tels que des crochets ou des espaces réservés utilisés pour guider la génération), en veillant à ce que le texte soit prêt pour l'entraînement en aval.

## 4 Analyse des données synthétiques

## 4.1 Qualité intrinsèque et analyse de génération

Sur un ensemble initial de 50 000 échantillons générés, 47 980 ont été retenus après filtrage pour un score de Qualité Globale ≥ 5 (sur 10), tel qu'attribué par le juge GPT-4o mini.

p05-01.png

Figure 2 : Carte thermique de la corrélation de Pearson entre les cinq paramètres de jugement : Exactitude linguistique (EL), Pertinence culturelle (PC), Alignement des sentiments (AS), Respect des instructions (RI), Qualité globale (QG).

Distributions des scores des juges : le juge sélectionné, GPT-4o mini, a attribué des scores selon cinq dimensions. La répartition de ces scores pour les 50 000 échantillons initiaux est présentée dans le tableau 1. La carte thermique de la figure 2 indique des corrélations positives entre toutes les mesures de jugement, la qualité globale étant fortement corrélée avec le suivi des instructions (r = 0,85) et modérément avec l’exactitude linguistique (r = 0,69) et l’alignement des sentiments (r = 0,68).

Comparaison des générateurs : Gemini Flash 2.0 a généralement surpassé Llama3-70B en qualité jugée, obtenant des scores moyens plus élevés dans toutes les dimensions (tableau 1). Notamment, Gemini Flash 2.0 a atteint une qualité globale moyenne de 7,81 contre 6,55 pour Llama3-70B. Ces différences sont cohérentes dans toutes les dimensions d'évaluation.

## 4.2 Vérification humaine et analyse morphologique

Pour valider la fiabilité de notre pipeline de génération et d'évaluation automatisée, nous avons mené une évaluation humaine ciblée sur un sous-ensemble aléatoire stratifié de 126 échantillons générés (décrit dans la section 3.4). Un locuteur natif swahili ayant une expertise en linguistique est-africaine a examiné chaque échantillon, fournissant des labels de sentiment de vérité fondamentale et des jugements de qualité indépendants.

Exactitude du sentiment du générateur : Comme illustré dans la Figure 3a, nous avons observé une exactitude de 80,95 % (Cohen's Kappa de 0,706) entre les étiquettes de sentiment attribuées par nos générateurs LLMs (Llama 3 70B et Gemini Flash 2.0) et le sentiment de vérité terrain humaine. La matrice de confusion montre que la grande majorité des échantillons ont été correctement étiquetés, avec seulement 2 instances faussement négatives et 3 instances faussement positives, confirmant que nos générateurs produisent de manière fiable un texte aligné sur le sentiment.

p05-02.png

p05-03.png

Figure 3 : Résultats de validation humaine montrant un fort accord sur le sentiment et l'impact de la complexité morphologique sur les taux d'erreur. (a) Matrice de confusion : étiquetage du sentiment humain vs. LLM (b) Taux d'erreur par complexité morphologique

Analyse de la complexité morphologique : Le swahili est une langue agglutinante dans laquelle les indices de sentiment sont souvent encodés dans une morphologie verbale complexe (p. ex., si-ta-ku-pend-a; NEG-FUT-2SG-love-FV, « Je ne t'aimerai pas »). Afin d'examiner si la complexité morphologique influence les schémas d'erreur, un Score de Complexité Morphologique (1-5) a été attribué à chaque échantillon en fonction du nombre de positions de suffixes réalisées au sein des verbes (accord du sujet, temps/aspect, négation, marquage de l'objet, extensions verbales). Les scores ont été attribués par inspection manuelle par le locuteur natif suivant des critères cohérents basés sur les positions morphologiques.

p06-01.png

Tableau 1 : Scores moyens jugés et leur écart-type par modèle générateur (Pré-filtrage, N=50 000). Le modèle Gemini montre une performance supérieure sur tous les critères.

Comme l'indique la figure 3b, le taux d'erreur le plus élevé (environ 39 %) s'est produit à des niveaux de complexité modérés (score 2), tandis que les échantillons ayant une morphologie très complexe (score 5) n'ont montré aucune erreur de sentiment dans ce sous-ensemble. L'analyse qualitative indique que les erreurs de classification proviennent moins de la forme morphologique elle-même et plus de facteurs pragmatiques tels que l'atténuation, les marqueurs de politesse et l'ambiguïté évaluative. Les formes verbales hautement fléchies mais structurellement canoniques s'alignent plus étroitement avec les schémas des données d'entraînement, produisant des jugements de sentiment plus stables. Ces résultats suggèrent que la morphologie de niveau conversationnel combinée à la nuance pragmatique pose de plus grands défis que les constructions morphologiquement denses mais structurellement régulières, tout en confirmant la robustesse du pipeline à la richesse morphologique du swahili.

## 5 Validation expérimentale du pipeline de données synthétiques

En plus d'évaluer trois modèles de sentiment multilingues pré-entraînés, nous avons entraîné et évalué un modèle simple DistilBERT base (Sanh et al., 2019) sur nos données générées. Leur performance a été évaluée sur l'ensemble de test en swahili ('swa') du benchmark AfriSenti (Muhammad et al., 2023), comparant leur performance en zero-shot avec celle après un ajustement fin uniquement sur nos données générées. La métrique de choix était la macro F1 comme moyen de mieux gérer les déséquilibres de classe, ainsi que de fournir une évaluation équitable de la performance. L'ajustement fin a utilisé les hyperparamètres suivants : taux d'apprentissage de 5 × 10<sup>−5</sup>, 5 époques, optimiseur AdamW (Loshchilov et Hutter, 2019) avec la bibliothèque HuggingFace Transformers (Wolf et al., 2020), le reste des hyperparamètres étant ceux par défaut du modèle ou du paquet sélectionné.

p06-02.png

Figure 4: Scores macro F1 sur AfriSenti-Swahili: Zero-Shot vs. affiné sur des données synthétiques.

## 5.1 Résultats

L'ajustement fin sur notre ensemble de données synthétiques a considérablement amélioré les performances des trois modèles de classification de sentiment multilingues, ainsi que le modèle distilbert-base-uncased entraîné sur l'ensemble de test AfriSenti-Swahili par rapport à leurs capacités zero-shot (Figure 4, Tableau 2). Tous les modèles ont bénéficié de l'ajustement fin avec nos données synthétiques. Même les modèles plus petits comme notre modèle Tabularis multilingual-sentiment-analysis et le modèle de base distilbert entraîné spécifiquement pour l'analyse de sentiment en swahili montrent des performances compétitives avec des modèles beaucoup plus grands. Des modèles comme nlptown/bert-base-multilingual-uncased-sentiment entraînés sur un corpus massif de données ont encore bénéficié de l'entraînement.

## 6 Discussion et travaux futurs

Notre pipeline de production de données synthétiques démontre une stratégie viable pour augmenter les données pour le Swahili. L'amélioration notable de la performance de l'analyse des sentiments après ajustement fin de ces données générées par LLM souligne sa valeur pour l'adaptation des modèles multilingues existants. Selon les jugements automatisés, Gemini Flash 2.0 était un générateur plus efficace que Llama3-70B pour cette tâche.

p07-01.png

Tableau 2 : Performance du modèle de sentiment (Macro F1) sur l'ensemble de test AfriSenti-Swahili

p07-02.png

Figure 5 : Matrices de confusion pour les modèles affinés avec des données synthétiques, évaluées sur l’ensemble de tests AfriSenti-Swahili.

Un mode de défaillance récurrent dans l'augmentation de données pour les langues peu dotées est la prolifération du « translationese », un texte grammaticalement correct mais culturellement vide. En incitant explicitement le modèle à produire et en évaluant la Pertinence Culturelle, comme l'utilisation de methali (proverbes) et d'entités locales, notre pipeline va au-delà de la simple traduction. Le haut niveau d'accord entre l'évaluateur humain et le juge LLM confirme que les modèles modernes, lorsqu'ils sont correctement sollicités, peuvent distinguer entre une traduction générique et un texte culturellement résonnant. Les gains de performance sur AfriSenti, un benchmark connu pour ses échantillons difficiles et familiers, suggèrent que l'ancrage culturel est un facteur critique dans la réussite de l'apprentissage par transfert pour les langues africaines.

Les limitations incluent les différences inhérentes entre les données synthétiques et les données du monde réel, les contradictions dans les échantillons générés (parfois en demandant des tons et des sentiments contradictoires en raison de l'insertion aléatoire de critères), et les défis intrinsèques du benchmark AfriSenti. De plus, bien que nous ayons validé notre juge automatisé par rapport à une référence humaine, nous avons utilisé les scores de jugement bruts pour le filtrage. Comme le soulignent les récents cadres statistiques pour les évaluations des LLM (Lee et al., 2025), les estimations naïves provenant de juges imparfaits peuvent introduire un biais, potentiellement surestimant les performances à des niveaux d'exactitude faibles ou les sous-estimant à des niveaux élevés. Les itérations futures de ce pipeline bénéficieraient de l'application d'estimateurs ajustés au biais et de la construction d'intervalles de confiance qui tiennent explicitement compte de la sensibilité et de la spécificité du juge.

La signification du terme « langue peu dotée » ne fait pas l'unanimité parmi les chercheurs en technologies linguistiques (Cieri et al., 2016). Les différences dans les informations disponibles et les objectifs de telles recherches mènent inévitablement à une certaine obscurité dans ce qui peut être compris du terme : faible densité, moins couramment enseignée, sous-équipée, moins informatisée, et moins privilégiée sont toutes parmi les connotations possibles (Singh, 2008). Nous interprétons une langue peu dotée en ressources comme une langue qui est incapable de bénéficier directement des méthodes statistiques de pointe en raison de la rareté de ses données structurées.

Bien que peu étudiée dans les tâches de TALN, le swahili bénéficie des privilèges du statut de langue officielle dans plusieurs pays, d'une tradition littéraire écrite et de dialectes bien documentés (Miachina, 1981). Nous reconnaissons que les méthodes décrites dans cet article supposent la capacité des LLMs de pointe à générer facilement du texte dans la langue cible et pourraient ne pas être reproductibles pour la grande majorité des langues du monde.

Les travaux futurs devraient prioriser une évaluation humaine élargie des données synthétiques, en abordant spécifiquement la cohésion sémantique. Notre expert locuteur natif a noté que les instances avec des proverbes générés, bien que linguistiquement précis, étaient incongrues avec le contexte dans lequel ils apparaissaient. Ce désalignement découle probablement de la combinaison stochastique de critères de génération disparates (p. ex., demander un proverbe dans un rapport d'erreur technique). Une investigation plus approfondie est justifiée pour affiner les contraintes de l'invite, garantissant que les marqueurs culturels ne sont appliqués que là où ils sont contextuellement appropriés.

## 7 Conclusion

Ce travail démontre que la génération de données synthétiques soigneusement contrôlées, lorsqu'elle est associée à une évaluation automatique de la qualité basée sur les LLM et à une vérification humaine ciblée, offre une voie viable et évolutive pour faire progresser l'analyse des sentiments dans les langues morphologiquement complexes et peu dotées en ressources, telles que le swahili. En intégrant des contraintes de génération fines avec un jugement multidimensionnel et un filtrage agressif, notre pipeline produit un texte synthétique linguistiquement cohérent et culturellement ancré qui se transfère efficacement aux tâches de classification des sentiments en aval. La validation empirique montre un fort accord entre les juges automatisés et les annotations des locuteurs natifs, soutenant la fiabilité des approches LLM-as-a-judge au-delà des contextes très dotés en ressources. Le réglage fin des modèles multilingues sur l'ensemble de données résultant produit des améliorations macro F1 cohérentes par rapport aux lignes de base zéro-shot sur le benchmark AfriSenti-Swahili, confirmant qu'une supervision synthétique de haute qualité peut combler de manière significative les lacunes de données étiquetées. Au-delà du swahili, nos résultats suggèrent que la combinaison de la génération contrôlable, de l'évaluation automatisée et de la supervision humaine sélective offre un modèle reproductible pour la construction de ressources de TAL dans les langues sous-dotées où l'annotation manuelle est coûteuse ou irréalisable.

## Notes

1 tabularisai/analyse-de-sentiment-multilingue (tabularisai et al., 2025), lxyuan/distilbert-base-multilingual-cased-sentiments-student, et nlptown/bert-base-multilingual-uncased-sentiment

2 distilbert/distilbert-base-cased

## Références

AI@Meta. 2024. Llama 3 model card.

Anthropic. 2025. Claude haiku 4.5. https://www.anthropic.com/news/claude-haiku-4-5. Released: 2025-10-15.

Catherine Arnett and Benjamin K. Bergen. 2024. Why do language models perform worse for morphologically complex languages?

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65-72, Ann Arbor, Michigan. Association for Computational Linguistics.

Ondřej Bojar, Rajen Chatterjee, Christian Federmann, Yvette Graham, Barry Haddow, Matthias Huck, Antonio Jimeno Yepes, Philipp Koehn, Varvara Logacheva, Christof Monz, Matteo Negri, Aurélie N. Névéol, Mariana Neves, Martin Popel, Matt Post, Raphael Rubino, Carolina Scarton, Lucia Specia, Marco Turchi, and 2 others. 2016. Findings of the 2016 conference on machine translation (WMT16). In Proceedings of the First Conference on Machine Translation, Volume 2: Shared Task Papers, pages 131-198, Berlin, Germany. Association for Computational Linguistics.

Rishi Bommasani, Drew A. Hudson, Ehsan Adeli, Russ Altman, Simran Arora, Sydney von Arx, Michael S. Bernstein, Jeannette Bohg, Antoine Bosselut, Emma Brunskill, Erik Brynjolfsson, Shyamal Buch, Dallas Card, Rodrigo Castellon, Niladri Chatterji, Annie Chen, Kathleen Creel, Jared Quincy Davis, Dora Demszky, and 95 others. 2022. On the opportunities and risks of foundation models. Preprint, arXiv:2108.07258.

Vadim Borisov and Richard H Schreiber. 2024. Open artificial knowledge. arXiv preprint arXiv:2407.14371.

Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D. Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel M. Ziegler, Jeffrey Wu, Clemens Winter, and 12 others. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877-1901. Curran Associates, Inc.

William Chen and Brett Fazio. 2021. Morphologicallyguided segmentation for translation of agglutinative low-resource languages. In Proceedings of the 4th Workshop on Technologies for MT of Low Resource Languages (LoResMT2021), pages 20-31, Virtual. Association for Machine Translation in the Americas.

Christopher Cieri, Mike Maxwell, Stephanie Strassel, and Jennifer Tracey. 2016. Selection criteria for low resource language programs. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 4543-4549, Portorož, Slovenia. European Language Resources Association (ELRA).

Tim Davidson, Benoit Seguin, Enrico Bacis, Cesar Magalhaes, and Hamza Harkous. 2025. Orchestrating synthetic data with reasoning. In SynthData @ ICLR2025.

Tejas Deshpande, Nidhi Kowtal, and Raviraj Joshi. 2024. Chain-of-translation prompting (cotr): A novel prompting technique for low resource languages. Preprint, arXiv:2409.04512.

Meet Doshi and Pushpak Bhattacharyya. 2024. Synthetic data for multilingual nlp: A survey. CFILT, IIT Bombay.

Meet Doshi, Raj Dabre, and Pushpak Bhattacharyya. 2024. Pre-training language models using translationese. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 5843-5862, Miami, Florida, USA. Association for Computational Linguistics.

Steven Y Feng, Varun Gangal, Jason Wei, Sarath Chandar, Soroush Vosoughi, Teruko Mitamura, and Eduard Hovy. 2021. A survey of data augmentation approaches for nlp. arXiv preprint arXiv:2105.03075.

B. Gabriel, Bisamaza Emilien, and Ndayishimiye Jean Léonard. 2018. Morphological doubling theory to two bantu languages reduplication: A comparative perspective of kinyarwanda and swahili. International Journal of English and Literature, 3:31-40.

Catherine Gitau and Vukosi Marivate. 2023. Textual augmentation techniques applied to low resource machine translation: Case of swahili.

Ian J. Goodfellow, Jean Pouget-Abadie, Mehdi Mirza, Bing Xu, David Warde-Farley, Sherjil Ozair, Aaron Courville, and Yoshua Bengio. 2014. Generative adversarial networks. Preprint, arXiv:1406.2661.

Google DeepMind. Gemini flash. https://deepmind.google/models/gemini/flash/.

Yue Guo, Tal August, Gondy Leroy, Trevor Cohen, and Lucy Lu Wang. 2024. APPLS: Evaluating evaluation metrics for plain language summarization. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 9194-9211, Miami, Florida, USA. Association for Computational Linguistics.

Alejandro Gutman and Beatriz Avanzati. 2013. Swahili. The Language Gulper.

Michael A. Hedderich, Lukas Lange, Heike Adel, Jannik Strötgen, and Dietrich Klakow. 2021. A survey on recent approaches for natural language processing in low-resource scenarios. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 2545-2568, Online. Association for Computational Linguistics.

IR-LLM Community. 2023. Awesome information retrieval in the age of large language model. GitHub repository.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282-6293, Online. Association for Computational Linguistics.

Jean Kaddour and Qi Liu. 2024. Synthetic data generation in low-resource settings via fine-tuning of large language models. Preprint, arXiv:2310.01119.

Diederik P Kingma and Max Welling. 2022. Auto-encoding variational bayes. Preprint, arXiv:1312.6114.

Hannah Rose Kirk, Jatinder Singh, and Bertie Vidgen. 2024. Transparency in the wild: Navigating transparency in a deployed ai system to broaden need-finding approaches. In Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency (FAccT '24), Rio de Janeiro, Brazil. ACM.

Gaetan Lopez Latouche, Marc-André Carbonneau, and Benjamin Swanson. 2024. Zero-shot cross-lingual transfer for synthetic data generation in grammatical error detection. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 3002-3016, Miami, Florida, USA. Association for Computational Linguistics.

Chungpa Lee, Thomas Zeng, Jongwon Jeong, Jy yong Sohn, and Kangwook Lee. 2025. How to correctly report llm-as-a-judge evaluations. Preprint, arXiv:2511.21140.

Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, and 1 others. 2020. Retrieval-augmented generation for knowledge-intensive NLP tasks. In Advances in Neural Information Processing Systems, volume 33, pages 9459-9474.

Hongliang Li, Yang Gao, Jingbo Zhao, and Philip S. Yu Zhou. 2020. Revisiting back-translation for low-resource machine translation between chinese and vietnamese. IEEE Access, 8:115032-115041.

Zhuoyan Li, Hangxiao Zhu, Zhuoran Lu, and Ming Yin. 2023. Synthetic data generation with large language models for text classification: Potential and limitations. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 10443-10461, Singapore. Association for Computational Linguistics.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74-81, Barcelona, Spain. Association for Computational Linguistics.

Ruibo Liu, Jerry Wei, Fangyu Liu, Chenglei Si, Yanzhe Zhang, Jinmeng Rao, Steven Zheng, Daiyi Peng, Diyi Yang, Denny Zhou, and Andrew M. Dai. 2024. Best practices and lessons learned on synthetic data. Preprint, arXiv:2404.07503.

Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization. In International Conference on Learning Representations.

Prisca Boniphace Makulilo. 2025. Morphological productivity and lexical innovation in swahili: Digital communication and language transformation in social media spaces. Language, Technology, and Social Media.

Irene Masiringi Mathayo and Alfred Malengo Kondoro. 2025. Unveiling swahili verb conjugations: A comprehensive dataset for low-resource nlp. In Proceedings of the 2024 8th International Conference on Natural Language Processing and Information Retrieval, NLPIR '24, page 149-156, New York, NY, USA. Association for Computing Machinery.

Walaa Medhat, Ahmed Hassan, and Hoda Korashy. 2014. Sentiment analysis algorithms and applications: A survey. Ain Shams Engineering Journal, 5(4):1093-1113.

E.N. Miachina. 1981. The swahili language: a descriptive grammar.

Viktor Moskvoretskii, Nazarii Tupitsa, Chris Biemann, Samuel Horváth, Eduard Gorbunov, and Irina Nikishina. 2024. Low-resource machine translation through the lens of personalized federated learning. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 8806-8825, Miami, Florida, USA. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Nedjma Ousidhoum, Abinew Ali Ayele, Saif M. Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023. AfriSenti: A Twitter sentiment analysis benchmark for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968-13981, Singapore. Association for Computational Linguistics.

Mutwiri George Muthee, Mutua Makau, and Omamo Amos. 2022. Swaregex: a lexical transducer for the morphological segmentation of swahili verbs. African Journal of Science, Technology and Social Sciences.

Mihai Nadas, Laura Diosan, and Andreea Tomescu. 2025. Synthetic data generation using large language models: Advances in text and code.

Edmund V. Ndimbo, Qin Luo, Gimo C. Fernando, Xu Yang, and Bang Wang. 2025. Leveraging retrieval-augmented generation for swahili language conversation systems. Applied Sciences, 15(2):524.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, and Laura Martinus. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144-2160, Online. Association for Computational Linguistics.

OpenAI. 2024. Gpt-4o system card. Preprint, arXiv:2410.21276.

Iroro Fred O. Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, and 7 others. 2020. MASAKHANE - machine translation for africa. In Proceedings of the AfricaNLP Workshop 2020 colocated with ICLR 2020.

Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311-318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Krishna Pillutla, Swabha Swayamdipta, Rowan Zellers, John Thickstun, Sean Welleck, Yejin Choi, and Zaid Harchaoui. 2021. MAUVE: Measuring the gap between neural text and human text using divergence frontiers. In Advances in Neural Information Processing Systems, volume 34, pages 25154-25167. Curran Associates, Inc.

Libo Qin, Qiguang Chen, Yuhang Zhou, Zhi Chen, Yinghui Li, Lizi Liao, Min Li, Wanxiang Che, and Philip S. Yu. 2025. A survey of multilingual large language models. Patterns (N Y), 6(1):101118.

Victor Sanh, Lysandre Debut, Julien Chaumond, and Thomas Wolf. 2019. Distilbert, a distilled version of bert: smaller, faster, cheaper and lighter. In NeurIPS EMC2W orkshop.

Patrícia Schmidtová, Saad Mahamood, Simone Balloccu, Ondřej Dušek, Albert Gatt, Dimitra Gkatzia, David M Howcroft, Ondřej Plátek, and Adarsa Sivaprasad. 2024. Automatic metrics in natural language generation: A survey of current evaluation practices. arXiv preprint arXiv:2408.09169.

Anil Kumar Singh. 2008. Natural language processing for less privileged languages: Where do we come from? where are we going? In Proceedings of the IJCNLP-08 Workshop on NLP for Less Privileged Languages.

Pushpika Sundarreson and Sapna Kumarapathirage. 2024. Sentigen: Synthetic data generator for sentiment analysis. Journal of Computing Theories and Applications, 1(4):461-477. tabularisai, Samuel Gyamfi, Vadim Borisov, and Richard H. Schreiber. 2025. multilingual-sentiment-analysis (revision 69afb83). https://huggingface.co/tabularisai/multilingual-sentiment-analysis.

Zhen Tan, Dawei Li, Song Wang, Alimohammad Beigi, Bohan Jiang, Amrita Bhattacharjee, Mansooreh Karami, Jundong Li, Lu Cheng, and Huan Liu. 2024. Large language models for data annotation and synthesis: A survey. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 930-957, Miami, Florida, USA. Association for Computational Linguistics.

Mahadia Tunga and Davis David. 2025. Introducing a swahili social media sentiment analysis dataset for the telecom industry. Language Resources and Evaluation.

Maina Wahome, Agus Subiyanto, and Oktiva Herry Chandra. 2023. An analysis of swahili verbal inflection and derivational morphemes: An item and arrangement approach. Journal of Languages, Linguistics and Literary Studies.

Daniel Wang, Tim Bakkenes, and Anton Johansson. 2024. Fine tuning methods for low-resource language. OpenReview Submission.

Yizhong Wang, Yeganeh Kordi, Swaroop Mishra, Alisa Liu, Noah A. Smith, Daniel Khashabi, and Hannaneh Hajishirzi. 2023. Self-instruct: Aligning language models with self-generated instructions. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 13484-13508, Toronto, Canada. Association for Computational Linguistics.

Mayur Wankhade, Annavarapu Chandra Sekhara Rao, and Chaitanya Kulkarni. 2022. A survey on sentiment analysis methods, applications, and challenges. Artificial Intelligence Review, 55(7):5731-5780.

Jason Wei and Kai Zou. 2019. EDA: Easy data augmentation techniques for boosting performance on text classification tasks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLPIJCNLP), pages 6382-6388, Hong Kong, China. Association for Computational Linguistics.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, and 3 others. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38-45, Online. Association for Computational Linguistics. xAI. 2025. Grok 4.1 fast. https://x.ai/blog/grok-4-1-fast. Released: 2025-11-19.

Chaddy Anthony Zawuya, Alfred Malengo Kondoro, Diana Rwegasira, and Juma H. Lungo. 2025. Maneno yetu: Dynamic corpus construction and pre-training for swahili nlp. In Proceedings of the 34th ACM International Conference on Information and Knowledge Management, CIKM '25, page 6564-6569, New York, NY, USA. Association for Computing Machinery.

Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric P. Xing, Hao Zhang, Joseph E. Gonzalez, and Ion Stoica. 2023. Judging llm-as-a-judge with mt-bench and chatbot arena. Preprint, arXiv:2306.05685.

## Un Raisonnement de Sélection de Modèle de Jugement

La sélection des modèles "Judge" pour les expériences initiales d'ensemble (décrites dans la Section 3.4) était basée sur une combinaison de capacité de performance, de coût et de disponibilité au moment de l'étude.

1. GPT-4o mini : Ce modèle a été choisi principalement en raison de sa disponibilité, de sa rapidité et de son rapport coût-efficacité. En tant que modèle d'OpenAI (OpenAI, 2024), nous avons émis l'hypothèse qu'il avait été formé sur un corpus massif et diversifié de données internet, incluant probablement une quantité non négligeable de texte en swahili, ce qui en faisait un candidat solide pour la validation linguistique. Sa performance dans notre projet pilote initial a montré une forte corrélation avec des modèles plus grands et plus coûteux, ce qui en fait le choix idéal pour mettre à l'échelle le processus de jugement à l'ensemble de données complet.

2. Grok 4.1 Fast: Ce modèle (xAI, 2025) a été inclus dans notre ensemble initial en fonction de son classement élevé sur OpenRouter et de ses prix compétitifs. Nous avons cherché à diversifier le « jury » en incluant un modèle de xAI afin d'atténuer les biais potentiels inhérents à l'utilisation de l'architecture de modèle d'un seul fournisseur.

3. Claude 4.5 Haiku : Choisie comme représentante de la famille de modèles Anthropic (Anthropic, 2025), Claude 4.5 Haiku a été sélectionnée en raison de sa récente sortie en tant que modèle léger de pointe (SOTA). Il offrait un équilibre convaincant entre un suivi d'instructions de haute qualité et des coûts d'inférence inférieurs par rapport aux modèles Opus ou Sonnet de plus grande taille.

## B Prompting

Cette section détaille les modèles de requête utilisés pour générer du texte en swahili avec des caractéristiques spécifiques et pour évaluer ensuite le texte généré. Ces modèles ont été conçus pour guider efficacement les modèles linguistiques.

## B.1 Modèle d'invite de génération

Le modèle suivant a été utilisé pour demander au modèle de langage générateur (par exemple, Llama3-70B, Gemini-Flash) de produire du texte swahili. Les espaces réservés (p. ex., les critères ['sentiment']) sont remplis dynamiquement en fonction des critères spécifiques pour chaque échantillon désiré.

## Modèle de Motif de Génération de Texte Swahili

Tafadhali tengeneza maandishi ya Kiswahili yanayokidhi vigezo vifuatavyo kwa umakini mkubwa:

1. Mwelekeo wa Hisia (Sentiment): {criteria['sentiment']}

2. Kikoa/Mada (Domain): {criteria['domain']}

3. Kipengele Maalum (Aspect): {criteria['aspect']}

4. Mtindo wa Lugha (Tone): {criteria['tone']}

5. Urefu Unaolengwa (Target Length): {criteria['target_length']}

6. Ubora Unaotarajiwa (Desired Quality): {criteria['desired_quality']}

## Maagizo Muhimu Zaidi:

Utamaduni wa Afrika Mashariki: Jumuisha methali, misemo, au marejeleo yanayofahamika katika utamaduni wa Kiswahili/Afrika Mashariki inapowezekana na kwa njia ya asili. Lenga muktadha wa kitamaduni unaoeleweka.

Lugha Bora: Tumia Kiswahili sanifu na sahihi kisarufi. Zingatia matumizi ya visawe na msamiati unaofaa.

Upekee wa Kienyeji: Ongeza maelezo au vidokezo vinavyoonyesha uelewa wa mazingira ya Afrika Mashariki (k.m., majina ya maeneo, bidhaa za kawaida, hali za kijamii).

Fuata Maagizo: Hakikisha maandishi yanayotokana yanaakisi kwa uaminifu vigezo vyote vilivyotolewa (hisia, kikoa, kipengele, mtindo, urefu, ubora).

Muundo wa Majibu: Tafadhali toa maandishi yaliyotengenezwa PEKEE, bila maelezo ya ziada, utangulizi, au hitimisho lako mwenyewe.

Weka maandishi yote ndani ya mabano ya mraba '[ ]'.

## Exemple de format attendu :

[<Weka maandishi yako ya Kiswahili yaliyotengenezwa hapa>]

## B.2 Modèle d'invite de jugement

Pour évaluer le texte swahili généré, le modèle d'invite suivant a été fourni au modèle de jugement. Le marqueur {criteria_str} est remplacé par une chaîne JSON détaillant les critères de génération d'origine, {text} est remplacé par le texte swahili à évaluer, et {criteria['sentiment']} est remplacé par le sentiment cible pour une vérification d'alignement spécifique.

p13-01.png

## C Ensemble Experiments

Dans cette section, nous présentons les résultats quantitatifs de nos expériences inter-juges. Ces visualisations illustrent le niveau d'accord entre les juges LLM sélectionnés et leur performance individuelle vs. collective lorsqu'ils sont comparés à la vérité terrain annotée par des humains.

p15-01.png

Figure 6 : Carte thermique de corrélation des scores de jugement : Cette matrice montre la corrélation de Pearson entre les différentes dimensions d’évaluation à l’échelle de l’ensemble des juges.

p15-02.png

Figure 7 : Métriques de performance des juges : Comparaison des modèles de juges individuels et de l'ensemble final par rapport à la vérité terrain humaine pour la corrélation de Pearson (à gauche) et l'erreur absolue moyenne (à droite).

## D Échantillons générés

Cette section présente des exemples illustratifs de données synthétiques générées au cours de nos expériences. Nous présentons des échantillons ayant reçu de faibles scores de qualité globale, mettant en évidence les modes d'échec courants, suivis d'échantillons jugés de haute qualité, démontrant une génération réussie selon les critères spécifiés.

## D.1 Exemples d'échantillons de faible qualité (qualité_générale < 5)

Les échantillons suivants ont été évalués avec un score Overall_Quality inférieur à 5, indiquant des écarts significatifs par rapport à la sortie souhaitée ou des échecs dans le respect des instructions.

p16-patch01.png

p17-patch01.png

p18-01.png

p18-patch02.png

## D.2 Exemples d'échantillons de haute qualité (Overall_Quality ≥ 5)

En revanche, les échantillons suivants ont obtenu un score Overall_Quality de 5 ou plus, indiquant une adhérence réussie aux critères spécifiés et une bonne qualité de génération. Sur le total des échantillons générés, 47980 ont été classés comme bons (Overall_Quality ≥ 5). Nous présentons ci-dessous cinq exemples représentatifs.

p18-patch01.png

p19-patch02.png

p19-patch01.png

p20-patch03.png

p20-patch02.png

p20-patch01.png

p21-patch01.png

## E Critères de génération complets

Cette section fournit l'ensemble complet des valeurs utilisées pour chaque critère de génération dans notre pipeline de données synthétiques. Au cours de la génération, une valeur de chaque catégorie a été échantillonnée au hasard pour créer des sorties diverses et contrôlées.

## E.1 Valeurs de sentiment

L'échelle de sentiment comprend 8 valeurs avec un échantillonnage pondéré (l'échantillon neutre est prélevé plus fréquemment) :

1 - Extrêmement négatif

1.5 - Très négatif

2 - Négatif

3 - Neutre (2x poids)

4 - Positif

4.5 - Très positive

5 - Extrêmement positif

## E.2 Valeurs de longueur cible

Les spécifications de longueur incluent les comptes de mots approximatifs :

Micro (10-25 mots)

Très court (25-50 mots)

Court (50-100 mots)

Moyen-court (75-125 mots)

Moyen (100-150 mots)

Moyen-long (125-175 mots)

Long (150-200 mots)

Très long (200-250 mots)

Extensif (250-300 mots)

## E.3 Valeurs de qualité souhaitées

Les niveaux de qualité vont de médiocre à exceptionnel, y compris le bruit intentionnel :

Abysmal

Très pauvre

Pauvres

Inférieur à la moyenne

Fair

Moyenne

Au-dessus de la moyenne

Bien

Très bien

Excellent

Exceptionnel

Exceptionnel

Avec typos

Subpar

Médiocre

Décent

Satisfaisant

Émotionnel

## E.4 Valeurs tonales (50+ catégories)

Les tons couvrent des émotions simples à des états affectifs complexes:

Émotionnel

Rationnel

Sarcastique (2x)

Enthusiastic

Formelle

Casual

Humorous

Sérieux

Optimiste

Pessimiste

Analytique

Sympathique

Critique

Appreciative

Indifférent

Passionate

Contemplative

Angry

Joyful

Melancholique

Anxious

Confident

Confused

Curious

Déçu

Ecstatic

Frustré

Grateful

Nostalgic

Objectif

Playful

Reflective

Sceptique

Surprised

Tentative

Whimsical

Persuasive

Déçu mais plein d'espoir

Diplomatique

Tense

Relieved

Motivational

Défensif

Apologetic

Détaché

Autoritaire

Encourageant

Inquisitive

Incertain

Directive

Candid

## E.5 Valeurs de domaine (160+ catégories)

Les domaines couvrent divers contextes d'examen et de rétroaction pertinents pour les utilisateurs d'Afrique de l'Est:

Revue de produit

Avis sur le restaurant

Critique du film

Critique de livre

Expérience de voyage

Évaluation de Tech Gadget

Séjour à l'hôtel

Concert Experience

Critique du jeu vidéo

Évaluation de l'équipement de fitness

Cours en ligne Feedback

Avis sur le service de streaming

Revue de logiciel

Évaluation de podcast

Revue de la plateforme de médias sociaux

E-commerce Feedback

Évaluation d'application mobile

Abonnement Box Review

Avis sur les appareils Smart Home

Revue de produit de mode

Service de santé et de bien-être

Expérience de location de voiture

Évaluation des appareils ménagers

Revue de produit de beauté

Service de livraison de nourriture

Évaluation des services bancaires

Rétroaction sur le service d'assurance

Examen de la plateforme éducative

Avis sur les salles de sport ou les centres de fitness

Revue du lieu de l'événement

Commentaires sur les transports publics

Avis sur Airline Experience

Service hospitalier/médical

Produits de soins personnels

Examen du contenu en streaming

Coaching de carrière Feedback

Outil d'apprentissage des langues

Service de thérapie en ligne

Examen des produits financiers

Crypto Exchange Feedback

Service de télécommunications

Plateforme immobilière

Services caritatifs/à but non lucratif

Produit de soin pour animaux de compagnie - Avis

Revue de meubles

Équipement sportif

Revue du service juridique

Service de livraison de kits repas

Avis sur Dating App

Revue de matériel de jeu

Examen de la plateforme d'investissement

Évaluation des outils d'art numérique

Service de streaming de musique

Service de rénovation domiciliaire

Examen des dispositifs médicaux

Revue de Fitness Wearable

Ride-Hailing Service

Location de scooter électrique

Service de livraison d'épicerie

Réservation de billets d'événements

Avis sur Healthcare App

Service d'entretien de voiture

Évaluation de tuteur privé

Évaluation du service de garde d'enfants

Service de nouvelles par abonnement

Marché de seconde main

Évaluation d'outils faits maison

Commentaires d'entreprises locales

Service de toilettage pour animaux

Avis sur le lieu de mariage

Commentaires des fournisseurs d'énergie

Service d'énergie renouvelable

Service de recyclage Feedback

Service de stockage en nuage

Plateforme de recrutement d'emplois

Freelancer Hiring Feedback

App de gestion du temps

Outil de gestion des mots de passe

Atelier éducatif

Freemium Tool Evaluation

Expérience de voyage de luxe

Équipement d'aventure Feedback

Évaluation de cours de fitness

Contenu original en streaming

Service de préparation des repas

Revue de voiture hybride

Planification urbaine rétroaction

Noise-Cancelling Headphones

Avis sur Budget Hotel

Expérience Spa de Luxe

Parc et aire de loisirs

Agent immobilier

Bijoux sur mesure

Service de costume sur mesure

Feedback du festival local

Revue de l'événement communautaire

Espace de bureau partagé

Plan d'assurance médicale

Service de garantie à domicile

Revue de télévision par satellite

Boîte d'abonnement jardinage

Produit saisonnier

Certification linguistique

Cours de préparation aux tests

Expérience d'achat en ligne

Local Government Service

Révision de l'Utilité Publique

App de soutien en santé mentale

Formateur personnel

Self-Help Book Review

Cours de cuisine Feedback

Revue Art Class

Événement de dégustation de vin

Avis sur Local Coffee Shop

Magasin d'aliments de spécialité

Revue de marque de luxe

Comparaison des produits budgétaires

Plan de données mobiles

Produit d'artisanat artisanal

Service de chauffeur de livraison

Programme de fidélité client

Smartwatch App

UX de la plateforme de streaming

Petites entreprises E-commerce

Bibliothèque publique Feedback

Expérience de musée

Galerie d'art en ligne

App Fitness Challenge

Kit de recette de repas

Service de nettoyage à domicile

Produit de sécurité pour enfants

Accessoire de camping

Équipement d'espace de travail partagé

Évaluation des outils de démarrage

Service d'abonnement alimentaire

Plateforme de Décoration Intérieure

Service de Réparation Technique

Avis sur Budget Airline

Chaîne de restaurants locale

Plateforme de cadeaux personnalisés

Emballage respectueux de l'environnement

Revue des jeux mobiles

Assurance de voyage

Startup Accelerator

Plateforme de collaboration d'équipe

Outil d'automatisation du flux de travail

Twitter

Facebook

Netflix

Amazon

Instagram

Google

OpenAI

Politique

Service de cadeaux personnalisés

Abonnement alimentaire personnalisé pour animaux de compagnie

Monnaie

Stocks

Memes

Général (8x)

## E.6 Valeurs d'aspect (190+ catégories)

Aspects définissent des dimensions d'évaluation spécifiques :

Expérience globale (4x)

Qualité (5x)

Valeur pour l'argent

Service à la clientèle

Atmosphère

Interface utilisateur

Goût et saveur

Plot et Storytelling

Style d'écriture

Performance

Fonctionnalité

Design et esthétique

Confort

Durabilité (2x)

Qualité sonore

Durée de vie de la batterie

Facilité d'utilisation

Caractéristiques

Vitesse

Fiabilité

Emballage

Réputation de la marque

Commodité

Développement durable (2x)

Confidentialité et sécurité

Personnalisation

Soutien à la clientèle

Accessibilité

Réactivité

Évolutivité (3x)

Courbe d'apprentissage

Facilité d'installation

Exigences en matière d'entretien

Sécurité

Retour sur investissement

Transparence des prix (2x)

Propreté

Localisation

Respect des délais

Engagement des utilisateurs

Compatibilité

Innovativité

Impact environnemental

Soutien de la communauté (2x)

Modèle d'abonnement

Disponibilité (2x)

Crédibilité

Satisfaction des utilisateurs (2x)

Efficacité de résolution de problèmes

Confidentialité des données

Efficacité

Trustworthiness

Pertinence du contenu

Professionnalisme

Options de personnalisation

Garantie et support

Vitesse de livraison

Normes éthiques (2x)

Appeal esthétique

Options de mise à niveau

Interactivité

Exactitude

Soutien technique

Facilité d'intégration

Rétention du client

Programmes de fidélité

Transparence (2x)

Documentation utilisateur

Appeal visuel

Gestion des erreurs

Possibilité de mise à niveau

Cohérence

Nouveauté

Pertinence culturelle (2x)

Responsabilité sociale

Collaboration d'équipe

Transfert de connaissances

Polyvalence

Politique de retour

Innovation Pipeline

Adaptabilité du marché

Future-Proofing

Gestion des risques

Efficacité énergétique

Optimisation des ressources

Transparence de la chaîne d'approvisionnement

Engagement communautaire (2x)

Analyse de données

Accessibilité à distance

Soutien multiplateforme

Gestion du temps

Résolution des conflits

Impact émotionnel

Connectivité sociale

Stabilité réseau

Efficacité en termes de coût

Intégration avec des outils tiers

Processus d'intégration

Performance en temps réel

Précision

Automatisation des tâches

Soutien multilingue

Éléments de gamification

Productivité d'équipe

Intégration AI

Intuitiveness

Disponibilité de la base de connaissances

In-App Guidance

Fonctionnalité de recherche

Cloud Synchronisation

Réactivité sur mobile

Politique de remboursement

Gestion de crise (2x)

Opération sans erreur

Profondeur technique

Customer Insights

Disponibilité du support à distance

Pertinence culturelle

Contenu généré par les utilisateurs

Adaptabilité aux besoins des utilisateurs

Applications du monde réel

Cohésion

Complexité opérationnelle

Gestion de la chaleur

Ergonomie physique

Empreinte carbone

Respect de l'environnement

Réparabilité

Niveaux de bruit

Stimulation intellectuelle

Attention aux détails

Immersion narrative

Inclusivité

Sensibilité culturelle

Équité

Analyse prédictive

Real-Time Updates

Latence

Intensité des ressources

Feuille de route des produits

Avis de tiers

Options de localisation

Compatibilité du matériel

Conception modulaire

Gestion des abonnements

Boucle de rétroaction client

Caractéristiques qui attirent l'attention

Hiérarchie visuelle

Taux d'adoption

La preuve sociale

Adaptabilité aux tendances émergentes

Scores de référence

Conformité aux normes industrielles

Protocoles de sécurité

Synchronisation multi-appareils

Continuité visuelle

Exhaustivité

Engagement Metrics

Facilité de réplication

Adaptabilité de crise

Conformité juridique

Utilisabilité à long terme

Ressources de formation

Facilité de dépannage

Profondeur de personnalisation

Avantages de l'accès anticipé

Profondeur de l'analyse

Feedback interactif

Options de support en direct

Des solutions proactives

Soutien des ressources partagées

## E.7 Valeurs de spécificité

La spécificité contrôle le niveau de détail et de focalisation:

Extrêmement vague

Très général

Général

Un peu général

Équilibré

Un peu spécifique

Spécifique

Très spécifique

Hautement détaillé

Complet

Broad

Focused

Narrow

Precise

Résumé

Concrete

Nuanced

Superficial

In-depth

Thorough

Cursory

Elaborate

Succinct

méticuleux

Aperçu

Vue à vol d'oiseau

Microscopique

Holistic

Large mais concentré

Granular

Légèrement ambiguë

Très technique

Contextualized

Situationnel
