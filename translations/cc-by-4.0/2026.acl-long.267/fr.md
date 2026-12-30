> Machine translation (fr) of "AfriqueLLM: How Data Mixing and Model Architecture Impact Continued Pre-training for African Languages" by Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, David Ifeoluwa Adelani, https://aclanthology.org/2026.acl-long.267/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriqueLLM : Comment le mélange de données et l'architecture du modèle influencent le pré-entraînement continu pour les langues africaines

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, David Ifeoluwa Adelani

**Affiliations**  
Hao Yu1,2, Tianyi Xu1,2, Michael A. Hedderich3,  
Wassim Hamidouche4, Syed Waqas Zamir4, David Ifeoluwa Adelani1,2,5  
1McGill University, Canada, 2Mila-Quebec AI Institute, Canada,  
3LMU Munich & Munich Center for Machine Learning, Germany,  
4Microsoft AI for Good Research Lab, 5Canada CIFAR AI Chair  
Correspondence: , 

## Résumé

Les grands modèles de langage (LLM) deviennent de plus en plus multilingues, pourtant les modèles ouverts continuent de sous-performer par rapport aux systèmes propriétaires, avec un écart particulièrement marqué pour les langues africaines. Le pré-entraînement continu (CPT) offre une voie pratique pour l'adaptation linguistique, mais les améliorations sur des capacités exigeantes comme le raisonnement mathématique restent souvent limitées. Cette limitation est en partie due à la couverture inégale du domaine et au manque de connaissances pertinentes pour les tâches qui caractérisent de nombreux corpus linguistiques à faibles ressources. Nous présentons AfriqueLLM, une suite de LLMs ouverts adaptés à 20 langues africaines via CPT sur 26B de tokens. Nous effectuons une étude empirique complète sur cinq modèles de base couvrant des tailles et des architectures, y compris Llama 3.1, Gemma 3 et Qwen 3, et analysons systématiquement comment la composition des données CPT façonne les performances en aval. En particulier, nous faisons varier des mélanges qui incluent des mathématiques, du code et des données traduites synthétiques, et évaluons les modèles résultants sur une gamme de benchmarks multilingues. Nos résultats identifient la composition des données comme le principal moteur des gains de CPT. L'ajout de mathématiques, de code et de données synthétiques traduites produit des améliorations constantes, y compris sur les évaluations axées sur le raisonnement. Au sein d'une architecture fixe, les modèles plus grands améliorent généralement les performances, mais les choix architecturaux dominent l'échelle lors de la comparaison entre les familles de modèles. De plus, une forte performance multilingue dans le modèle de base ne prédit pas de manière fiable les résultats post-CPT ; des architectures robustes couplées à des données alignées sur la tâche offrent une recette plus fiable. Enfin, nos meilleurs modèles améliorent les performances en contexte long, y compris la traduction au niveau du document. Les modèles ont été publiés sur Huggingface.

## 1 Introduction

Les grands modèles de langage (LLM) deviennent de plus en plus multilingues, avec des modèles propriétaires pré-entraînés sur des centaines de langues (Jaech et al., 2024; Comanici et al., 2025). Les modèles ouverts suivent une tendance similaire, mais l’écart de performance avec les LLM propriétaires est souvent plus important pour les langues à faibles ressources, en particulier les langues africaines (Adelani et al., 2025; Adebara et al., 2025). Cette lacune met en évidence une opportunité de développer des LLM spécifiques à la langue ou à la région pour ces langues.

Depuis l'avènement des modèles de langage pré-entraînés tels que BERT (Devlin et al., 2019), le pré-entraînement continu est devenu une approche standard pour adapter les modèles à de nouveaux domaines et langues (Gururangan et al., 2020a; Chau et Smith, 2021; Alabi et al., 2022a), et a récemment été mis à l'échelle pour les LLMs modernes (Nguyen et al., 2024; Ji et al., 2025a; Buzaaba et al., 2025a). Bien que le CPT donne souvent des améliorations significatives pour les tâches de compréhension du langage naturel (NLU) et de traduction, les gains sur des tâches plus difficiles, telles que le raisonnement mathématique ou le QA basé sur les connaissances (par exemple, MMLU (Hendrycks et al., 2021)), restent limités en raison d'une couverture des connaissances inégale entre les langues, les langues peu dotées couvrant souvent moins de domaines (Buzaaba et al., 2025a).

Pour améliorer davantage les performances en aval, les LLM sont de plus en plus entraînés sur des sources de données hétérogènes telles que les mathématiques, le code et d'autres corpus riches en connaissances. Ces sources sont souvent rares dans les langues à faibles ressources, mais elles peuvent considérablement améliorer les performances dans un large éventail de tâches en aval (Aryabumi et al., 2024; Bakouch et al., 2025; Li et al., 2025b). Des travaux récents montrent également que la capacité multilingue peut être améliorée en s'entraînant sur des données anglaises traduites par machine couvrant divers domaines, obtenant des résultats compétitifs même sans ajouter de données monolingues dans les langues cibles (Wang et al., 2025b). Malgré ces avancées, nous n’avons toujours pas une compréhension empirique complète de la façon dont l’incorporation de sources hétérogènes affecte les résultats du CPT pour les langues à faibles ressources. Dans ce travail, nous répondons à cette lacune en étudiant systématiquement les mélanges de données CPT et en analysant comment l'architecture du modèle de base et la couverture linguistique antérieure influencent les performances en aval après l'adaptation.

Nous présentons AfriqueLLM, une suite de modèles de langage ouverts adaptés à 20 langues africaines via un pré-entraînement continu (CPT) efficace sur 26B de jetons. Nous effectuons un CPT sur plusieurs modèles de base couvrant différentes architectures et échelles, notamment Llama 3.1 8B, Gemma 3 (4B et 12B), et Qwen 3 (4B, 8B et 14B). À travers ces backbones, nous faisons systématiquement varier le mélange de données CPT pour quantifier son impact sur la performance en aval. AfriqueLLM obtient de bons résultats sur les benchmarks multilingues pour les modèles avec moins de 15B de paramètres, tout en préservant largement les performances en anglais.

Notre évaluation mène à quatre constatations principales. (1) Le mélange de données CPT est le déterminant le plus fort des gains. L'ajout de mathématiques, de code et de données synthétiques traduites améliore systématiquement les performances. (2) Dans une architecture fixe, les modèles plus grands fonctionnent généralement mieux. Parmi les architectures, cependant, l'échelle seule n'est pas prédictive; par exemple, Qwen 3 8B adapté à CPT est compétitif avec Gemma 3 12B. (3) Une forte compétence multilingue du modèle de base ne se traduit pas de manière fiable par de meilleurs résultats post-CPT. Au lieu de cela, les choix architecturaux et les données alignées sur les tâches sont plus prédictifs. (4) Nos meilleurs modèles, Qwen 3 (8B et 14B), préservent mieux les performances dans les langues bien dotées après CPT et obtiennent de bons résultats sur les tâches à long contexte telles que la traduction au niveau du document.

Nous espérons que ces résultats permettront une adaptation plus efficace des LLM aux langues à faibles ressources. Pour soutenir les travaux futurs, nous publierons publiquement nos AfriqueLLMs adaptés par le CPT.

## 2 Travaux connexes

Le paysage des LLM a subi un changement de paradigme des architectures centrées sur les modèles aux méthodologies centrées sur les données. Tandis que les premiers travaux de base se sont concentrés sur la mise à l'échelle des paramètres et le calcul (Kaplan et al., 2020; Brown et al., 2020), les progrès récents en 2024 et 2025 ont démontré que la qualité des données, les ratios de mélange et l'apprentissage par curriculum sont les principaux moteurs de la performance (Team, 2024; Yang et al., 2025a; Bakouch et al., 2025; Olmo et al., 2025; NVIDIA et al., 2025). Cette section se concentre sur deux aspects importants du pré-entraînement: (1) le mélange de données et (2) le pré-entraînement continu pour les langues à faibles ressources.

## 2.1 Qualité des données, mélange et donnée synthétique

Qualité et curation des données. Les efforts récents ont porté sur l’amélioration de la qualité des données recueillies sur le Web, comme l’ensemble de données FineWeb (Penedo et coll., 2024) en anglais. Dans les contextes multilingues, FineWeb2 (Penedo et al., 2025) étend ces pipelines pour mettre à l'échelle le traitement des données de pré-entraînement à plus de 1 000 langues. Dans le contexte africain, cet accent sur la qualité a conduit à la création d’ensembles de données spécialisés, tels que WURA (Oladipo et al., 2023) et MADLAD-400 (Kudugunta et al., 2023).

Mélanges de données et ratios L'importance des mélanges de données dynamiques est illustrée par les recettes d'entraînement des modèles récents comme SmolLM2 (allal et al., 2025a) et SmolLM3 (Bakouch et al., 2025), qui utilisent des curricula d'entraînement multi-étapes qui ajustent le ratio entre les données web, code et mathématiques au fil du temps. OLMo2 et OLMo3 OLMo et al. (2025); Olmo et al. (2025) valident davantage cette approche en introduisant des mélanges de données spécialisés (par exemple, Dolmino Mix) pendant la phase de recuit. La rareté de textes naturels de haute qualité pour le raisonnement et les langues à faibles ressources a conduit à l’adoption de données synthétiques. Joshi et al. (2024) et NVIDIA (2024) démontrent que la donnée synthétique peut efficacement combler le fossé dans l'alignement et le pré-entraînement des modèles. Phi-4 (Abdin et al., 2024) s’appuie fortement sur des données synthétiques pour ses capacités de raisonnement. Dans le contexte du pré-entraînement multilingue, Wang et al. (2025a) et Ji et al. (2025b) montrent que les données traduites par machine à partir de langues bien dotées peuvent considérablement améliorer le pré-entraînement multilingue, transférant efficacement les connaissances manquantes aux langues peu dotées.

## 2.2 Pré-entraînement continu

La publication de puissants modèles à poids ouverts a élargi l'accès aux technologies du langage de pointe. Des familles récentes telles que Llama 3.1 (Team, 2024), Qwen 3 (Yang et al., 2025a) et Gemma 3 (Team et al., 2025a) offrent de solides bases pour l'adaptation en aval. Pour les langues et les domaines sous-représentés lors du pré-entraînement initial, CPT reste une approche d'adaptation primaire (Gururangan et al., 2020b). CPT a été utilisé pour construire certains des modèles BERT les plus performants pour les langues africaines, notamment la série AfroXLMR (Alabi et al., 2022b ; Adelani et al., 2024a ; Li et al., 2025a).

Dans le cadre des LLM, des travaux récents ont étudié des stratégies de CPT plus efficaces, telles que le réchauffement du taux d'apprentissage (Gupta et al., 2023a) et les tampons de replay (Ibrahim et al., 2024), afin de réduire l'oubli catastrophique. En s'appuyant sur ces idées, Uemura et al. (2024) et Buzaaba et al. (2025b) adaptent des LLM ouverts aux langues africaines, en publiant AfriInstruct et Lugha-Llama et en montrant que le CPT peut générer des gains substantiels sans entraînement à partir de zéro.

Notre travail s'appuie sur CPT et explore de nouveaux mélanges de données CPT pour développer AfriqueLLM, une suite de modèles adaptés à la diversité linguistique et culturelle de l'Afrique.

## 3 AfriqueLLM : Données & Recette d'Entraînement

## 3.1 Curation des ensembles de données

Des données d'entraînement de haute qualité et diversifiées sont essentielles pour une modélisation de langue efficace. Pour atténuer la rareté des données pour les langues africaines, nous constituons un corpus de 26 milliards de jetons conçu pour un pré-entraînement continu (CPT). Notre corpus combine du texte monolingue avec du code, des mathématiques et des données synthétiques spécifiques au domaine pour mieux couvrir les distributions de connaissances et de compétences nécessaires aux tâches en aval. Nous décrivons le pipeline de données résultant ci-dessous.

Données monolingues africaines Nous recueillons du texte pour les 20 langues africaines les plus riches en ressources en combinant trois sources complémentaires (tableau 1): FineWeb2 (Penedo et al., 2025), WURA (Oladipo et al., 2023) et MADLAD-400 (Kudugunta et al., 2023). FineWeb2 fournit l'ossature de notre corpus grâce à son échelle et son fort filtrage. Nous ajoutons des données au niveau des documents de WURA pour augmenter la diversité contextuelle et la cohérence à plus longue portée, et nous utilisons MADLAD-400 pour améliorer la couverture des langues les moins dotées de notre ensemble. Pour atténuer l’oubli catastrophique pendant le CPT, nous incluons quatre langues riches en ressources, l’anglais, le français, le portugais et l’arabe, limitées à 1B de jetons par langue, suivant Oladipo et al., (2023). Les statistiques détaillées du corpus apparaissent dans le Tableau 8 de l'Appendice A.

Stratégie d'échantillonnage. Les corpus de langues africaines sont fortement déséquilibrés, ce qui peut amener les langues bien dotées à dominer l'entraînement. Pour atténuer cela, nous utilisons l'échantillonnage UniMax (Chung et al., 2023), qui plafonne chaque langue bien dotée à environ 1B tokens et suréchantillonne les langues moins bien dotées jusqu'à cinq époques. Cela produit une distribution d'échantillonnage plus équilibrée et augmente la couverture des langues sous-représentées (voir la colonne UniMax dans le tableau 1).

p03-01.png

Tableau 1 : Distribution des tokens pour les 24 langues pré-entraînées. Les langues bien dotées sont limitées à 1 milliard de tokens. Syn. désigne les données synthétiques.

Code (C) et Mathématiques (M)
Les capacités de raisonnement et logiques sont souvent plus faibles dans les modèles adaptés aux langues peu dotées. Pour renforcer ces compétences, nous incorporons environ 1B jetons de code Python de CornStack (Suresh et al., 2025) et environ 1B jetons de contenu mathématique éducatif de FineMath-4+ (Allal et al., 2025). Nous émettons également l'hypothèse que de telles données structurées agissent comme un ancrage cognitif pendant le CPT. Le maintien d'une fraction substantielle de code et de mathématiques peut aider à préserver la cohérence interne et à réduire la perte de capacités précédemment acquises qui peut survenir lorsque les données d'adaptation sont dominées par du texte web monolingue bruyant (Yang et al., 2025a ; Bakouch et al., 2025 ; allal et al., 2025a).

Donnée synthétique (S) Nous enrichissons notre corpus d'entraînement avec 324M tokens de contenu traduit par machine issu de divers domaines web et de questions de raisonnement mathématique afin d'augmenter la couverture thématique. Suivant le cadre de curation centré sur le domaine de Wettig et al. (2025), nous sélectionnons 10 domaines de Web Organizer (Wettig et al., 2025), qui couvrent 20 sujets. Cette conception sert deux objectifs. Premièrement, elle introduit une couverture lexicale et conceptuelle de haute qualité pour les domaines qui sont rares dans de nombreux corpus de langues africaines. Deuxièmement, elle fonctionne comme une forme de tampon de replay distributionnel (Gupta et al., 2023a) : la traduction de sources anglaises de haute qualité vers les langues cibles aide à préserver des connaissances générales et polyvalentes et stabilise le pré-entraînement continu en maintenant la distribution d'entraînement plus proche de celle du pré-entraînement sur des ressources abondantes.

Nous utilisons GPT-4.1 pour la traduction en raison de sa forte performance sur AfroBench. Nous traduisons les documents sélectionnés en 17 langues africaines, à l'exclusion des dialectes arabes car ils sont déjà bien représentés dans notre corpus. L'ensemble de données traduites qui en résulte couvre les 10 domaines de l'alimentation et de la restauration, de la santé, de l'histoire, de l'industrie, de la politique, de la science et de la technologie, du développement de logiciels, des voyages, de l'éducation et des emplois, et du divertissement. De plus, nous traduisons des questions de raisonnement mathématique, des traces de réflexion et des solutions de OpenMathReasoning (Moshkov et al., 2025) (le split cot) et les incluons comme un onzième domaine.

Données de traduction (P) Pour affiner l'alignement interlingue, nous avons exploré l'intégration de données parallèles du projet NLLB (NLLB Team et al., 2022). Bien que nous ayons initialement recueilli 1B paires bilingues, le contrôle de la qualité était primordial. Nous avons appliqué un seuil de filtrage rigoureux de 0,7 en utilisant SSA-COMET (Li et al., 2025a) – un modèle de régression pour l’estimation de la qualité de la traduction automatique (MT) spécialement optimisé pour les langues africaines. Ce processus a permis d'obtenir un sous-ensemble de haute qualité de 4 millions d'échantillons (environ 456 millions de tokens), garantissant que seules les paires de traduction les plus fiables contribuent aux capacités multilingues du modèle.

Dans l’ensemble, notre processus de curation produit plusieurs mélanges d’ensembles de données, comme CMS et CMSP, totalisant 25,2 milliards et 25,6 milliards de jetons respectivement, avec la distribution détaillée par langue dans les 24 langues d’entraînement présentées dans le tableau 1 et élaborées à l’annexe D.

## 3.2 Configuration de l'entraînement

Les expériences ont été menées en utilisant le framework LLaMA-Factory (Zheng et al., 2024) sur un cluster haute performance (jusqu'à 16 nœuds, 64 GPU NVIDIA H100). Nous avons maximisé le débit d'entraînement et l'efficacité de la mémoire en utilisant l'emballage de séquences, DeepSpeed ZeRO-1 / ZeRO-2 (Rasley et al., 2020), Flash Attention 3 (Shah et al., 2024) et Liger Kernel (Hsu et al., 2025).

Ajustement des hyperparamètres En suivant les stratégies de pré-entraînement continu de Gupta et al. (2023b) et Bakouch et al. (2025), nous avons mené une étude d'ablation approfondie pour adapter les hyperparamètres au contexte des langues africaines. Notre recherche a permis de tirer trois conclusions clés basées sur le gemma-3-4b/12b-pt:

1. Taux d'apprentissage : Un balayage de 1e-6 à 2e-4 a révélé que 5e-5 équilibre de manière optimale la rétention des connaissances antérieures avec l'acquisition de nouvelles caractéristiques linguistiques.

2. Longueur du contexte : En évaluant des tailles de fenêtre de 4k, 16k et 32k tokens, nous avons constaté que la longueur de séquence de 16k offrait les meilleures performances pour les tâches de raisonnement telles que AfriMGSM.

3. Planificateur de taux d'apprentissage : Nous avons ajusté finement le planificateur cosinus, en fixant un rapport de taux d'apprentissage minimum de 0,01 et un rapport de préchauffage de 0,001 pour assurer la stabilité de l'entraînement.

Nous avons maintenu une taille de lot globale de 4M tokens sur toutes les exécutions, en ajustant dynamiquement les étapes d'accumulation de gradient pour s'adapter aux différentes configurations matérielles. Les détails complets de la configuration et les résultats de la recherche sur grille sont disponibles dans l'annexe B.2.

## 4 Configuration d'évaluation

Nous utilisons une suite d'évaluation complète pour évaluer les performances du modèle dans le paysage linguistique diversifié de l'Afrique. Notre benchmark principal est AfroBench (Ojo et al., 2025), qui couvre 64 langues et 15 tâches.

AfroBench-Lite Pour faciliter une évaluation efficace et complète, nous nous concentrons sur le sous-ensemble AfroBench-Lite, qui sélectionne 7 tâches/jeux de données représentatifs couvrant les capacités clés : AfriMGSM (Math), AfriMMLU (Connaissances), AfriXNLI (inférence en langage naturel) (Adelani et al., 2024c), Belebele (Compréhension de lecture) (Bandarkar et al., 2024), Flores (Traduction) (Goyal et al., 2022), Injongo (classification d'intention) (Yu et al., 2025), et SIB (classification de sujets) (Adelani et al., 2024b). Alors que l'AfroBench-Lite original évaluait seulement 14 langues, nous avons élargi la couverture de notre évaluation à toutes les langues africaines couvertes dans chaque jeu de données/tâche.

Métriques Nous nous conformons strictement aux tâches de lm-eval (Gao et al., 2024) établies par AfroBench pour garantir la comparabilité. Comme nos modèles sont des points de contrôle prétraînés sans aucun ajustement par instructions, nous rapportons des résultats few-shot (5-shots) pour toutes les tâches, sauf pour AfriMGSM (où le réglage par défaut est 8-shots). Pour les tâches de traduction (Flores), nous utilisons SSA-COMET (Li et al., 2025a) plutôt que des métriques de chevauchement lexical comme ChrF++ (Popović, 2017) de l'AfroBench officiel, car des études récentes indiquent que SSA-COMET corrèle significativement mieux avec le jugement humain pour les langues africaines, offrant une évaluation plus précise de la qualité sémantique (Li et al., 2025a). Toutes les évaluations utilisent le backend Hugging Face ou vLLM (Kwon et al., 2023) avec "do_sample=False".

Afin d’évaluer l’efficacité de notre mélange de données et de nos lois de mise à l’échelle, nous avons sélectionné plusieurs modèles à poids ouvert de pointe comme références : la série Google Gemma 3 (Team et al., 2025b), la série Meta Llama 3.1 (Team, 2024) et la série Alibaba Qwen 3 (Yang et al., 2025b). Gemma 3 est réputée pour son large support multilingue, tandis que Llama 3.1 représente un prédécesseur hautement optimisé dans le paysage open source. Nous avons inclus la série Qwen 3 en raison de sa forte performance en raisonnement mathématique, malgré son support natif limité pour les langues africaines. Notre pipeline expérimental valide d'abord le mélange de données en utilisant Gemma 3 (4B et 12B) et étend ensuite ces résultats aux modèles de base Llama 3.1 (8B) et Qwen 3 (4B, 8B et 14B).

## 5 Résultats des expériences

## 5.1 Ablation de mélange de données

Pour identifier la recette optimale pour l'adaptation linguistique des langues africaines, nous réalisons une étude d'ablation sur Gemma 3 (4B et 12B), évaluant quatre bancs d'essai : Flores (TA), AfriXNLI (NLI), AfriMGSM (Math), et AfriMMLU (QA). Les résultats sont présentés dans le tableau 2.

En ajoutant uniquement des données monolingues (22B de jetons), on obtient des gains substantiels sur les tâches de non-raisonnement, avec une amélioration de plus de 10% de la MT (Flores) et de la NLI (AfriXNLI) par rapport au modèle de base. Cependant, pour le modèle 12B, les ensembles de données de raisonnement difficiles (AFRIMGSM et AFRIMMLU) diminuent légèrement (p. ex., 24,1 → 23,8 sur AfriMGSM et 48,2 → 46,7 sur AfriMMLU). Nous attribuons cela à l'oubli catastrophique des a priori de raisonnement lorsqu'ils sont exposés à de grands volumes de texte brut du web qui sont moins hétérogènes pour les langues peu dotées.

p05-01.png

Tableau 2 : Ablation du mélange de données CPT. Nous rapportons les résultats pour les langues africaines couvertes dans CPT. C = Code, M = Math, S = synthétique, P = parallèle. Les meilleurs résultats parmi les modèles adaptés sont en gras, et nos configurations finales sont surlignées en vert. Comparaison avec le modèle de base : amélioration avec ↑ et dégradation avec ↓.

Récupération des performances via Code et Mathématiques L'intégration de 2 milliards de jetons supplémentaires de Code et Mathématiques (CM) inverse cette tendance. Pour le modèle 4B, la CM améliore les performances dans toutes les tâches par rapport aux données monolingues uniquement. Pour le modèle 12B, toutes les configurations incluant le code et les mathématiques (CMP, CMS, CMSP) récupèrent de la même manière les performances de raisonnement, ce qui démontre l’importance d’ajouter des ensembles de données avec un raisonnement structuré tel que Code. Cette constatation s’aligne avec les travaux antérieurs montrant que la CM améliore la généralisation à d’autres tâches (allal et al., 2025b; Aryabumi et al., 2025).

À l’échelle de 12B, nous observons une divergence en ce qui concerne les données parallèles (P). Alors que les données parallèles NLLB (CMP) fournissent des gains marginaux pour le modèle 4B, elles deviennent préjudiciables pour le modèle 12B par rapport au CMS. Plus précisément, CMS (monolingue + Code/Math + synthétique) obtient les scores les plus élevés sur MGSM (30,9) et Flores (66,2), tandis que l'ajout de données parallèles (CMSP) entraîne une réduction des performances.

S'inspirant des recettes d'entraînement intermédiaire dans Zheng et al. (2025) ; Bakouch et al. (2025), nous émettons l'hypothèse que les modèles plus grands sont plus sensibles à la qualité des données : les corpus parallèles bruyants comme NLLB, même filtrés, profitent aux petits modèles mais nuisent aux grands. En conséquence, nous adoptons CMS comme notre recette primaire.

p06-01.png

Tableau 3 : Comparaison des performances au niveau des tâches entre les modèles de base et nos modèles de pré-entraînement continu (CPT). Les meilleurs résultats sont en gras, les deuxièmes meilleurs sont soulignés. ∆Abs et ∆Rel montrent les améliorations absolues et relatives par rapport aux modèles de base, le violet mettant en évidence les gains supérieurs de Qwen.

## ▷ Conclusion 1 : La sensibilité qualité-échelle

L'exploitation de données synthétiques et d'ensembles de données avec un raisonnement structuré tel que Math & Code améliore la généralisation CPT. Pour les modèles plus grands (12B+), les données synthétiques de haute qualité constituent un pont plus efficace que les corpus parallèles bruyants.

## 5.2 Impact de la sélection du modèle et de la mise à l'échelle

Le tableau 3 montre le résultat de l'utilisation de la recette CMS dans diverses architectures de modèles et tailles de modèles.

"Zero-to-Hero" Effet dans Qwen 3 La découverte la plus frappante est le bond des performances dans la série Qwen 3, avec des améliorations relatives de 74,4% (4B), 76,5% (8B) et 57,8% (14B) par rapport à leurs modèles de base respectifs, tandis que la série Gemma 3 a enregistré une amélioration relative de 18,8% (4B) et 7,3% (12B). Nous appelons cela l'effet "Zero-to-Hero". Malgré un soutien officiel minimal pour les langues africaines et la performance de référence la plus faible (Qwen 3 8B moyenne : 33,47), AfriqueQwen présente les gains relatifs les plus élevés, surpassant les variantes AfriqueGemma de taille similaire sur toutes les tâches sauf la traduction (Flores), où le pré-entraînement multilingue natif de Gemma offre un avantage attendu. Nous étendons cette analyse à la famille plus large 4B Qwen dans la section 5.5. Fait remarquable, AfriqueQwen-14B (63.58) surpasse Gemma 3 27B (60.71) de +2,87 points au total, avec des avantages significatifs sur AfriMGSM (+9,64) et Flores (+15,36), malgré une taille inférieure de moitié.

Ces résultats suggèrent que les modèles Qwen 3 préservent largement leurs performances sur les langues bien dotées (HRL) lorsqu'ils sont adaptés aux langues peu dotées (LRL) via CPT. Conformément au rapport technique de Qwen 3, Qwen 3 14B surpasse Gemma 3 12B sur les HRL. Nous émettons l'hypothèse que Qwen 3 bénéficie de capacités d'adaptation rapide latente plus fortes qui sont plus efficacement débloquées par le biais de CPT, soulignant que les a priori d'un modèle de base HRL fort sont plus critiques pour l'adaptation interlingue que la familiarité préalable avec la langue.

Comparaison avec d'autres LLMs africains CPT Par rapport à Lugha-Llama-8B-wura (Buzaaba et al., 2025b), adapté en utilisant uniquement les données monolingues WURA (Oladipo et al., 2023) sur la même base Llama 3.1 8B, AfriqueLlama obtient un score proche de celui de Lugha, et le dépasse dans 4 des 7 tâches, en particulier en raisonnement (MGSM : 17,51 contre 9,46) et en traduction (Flores : 63,60 contre 49,90).

Effets marginaux de la taille du modèle Comme prévu, l'amélioration relative de CPT diminue avec la taille du modèle (Gemma 4B : +18,8 % contre 12B : +7,3 %) avec le même mélange de données d'entraînement, cohérent avec les lois d'échelle des travaux antérieurs (Ye et al., 2024 ; He et al., 2024). Cependant, même avec 14 milliards de paramètres, Qwen montre des gains substantiels (+57,8 %), indiquant un potentiel significatif pour l'adaptation linguistique des langues africaines.

p07-01.png

Figure 1 : Comparaison des performances entre les groupes linguistiques : PT riche en ressources (anglais), PT africain, et africain non-PT. Nous rapportons le score moyen pour tous les bancs d'essai à l'exception de Flores. Les barres hachurées représentent les modèles de base, tandis que les barres pleines représentent leurs homologues adaptés à l'Afrique. Les valeurs au-dessus des barres indiquent l'amélioration absolue (∆) après l'adaptation.

p07-02.png

Tableau 4 : Comparaison des performances des modèles de base et des modèles adaptés à l'Afrique pour les langues bien dotées (HRL). Les valeurs en rouge indiquent des baisses de performance, soulignant le compromis lors de l'adaptation des modèles pour les langues africaines. ∆% désigne la différence relative.

## ▷ Conclusion 2 : L'aptitude de base compte

La « capacité forte » d'un modèle de base est un point de départ plus puissant pour la CPT que sa « couverture linguistique ». Les a priori solides de capacité de fondation peuvent être efficacement transposés vers de nouvelles langues avec un mélange de données de haute qualité.

## 5.3 Analyse par langue

Ici, nous analysons l'impact de CPT à travers trois niveaux de ressources linguistiques (Figure 1) : les langues pré-entraînées à ressources élevées (HRL-PT) — l'anglais qui est bien représenté dans le pré-entraînement du modèle de base ; les langues pré-entraînées africaines (Afr-PT) incluses dans notre corpus CPT (par exemple, le swahili, l'amharique) ; et les langues africaines non pré-entraînées (Afr-NPT) absentes à la fois de l'entraînement de base et de l'entraînement CPT (par exemple, l'éwé, le lingala). La Figure 1 révèle trois résultats clés : (1) des gains ciblés sur les langues Afr-PT. Tous les modèles montrent des améliorations substantielles sur les langues africaines couvertes par le CPT, avec Qwen 3 8B atteignant le gain le plus élevé (+24,9 points). (2) Transfert minimal vers des langues non vues. La performance sur les langues Afr-NPT reste largement inchangée pour la plupart des modèles, indiquant que le CPT profite principalement aux langues explicitement couvertes. Fait intéressant, les AfriqueQwens montrent un transfert positif modeste (+4.4, +2.7), suggérant que les modèles CPT tirent parti du transfert interlingue à partir de langues apparentées de la même famille, par exemple, le lingala pourrait bénéficier d'autres langues bantoues (comme le swahili et le kinyarwanda) même lorsqu'elles ne sont pas couvertes. (3) Moins d'oubli catastrophique pour les HRLs Bien que la plupart des modèles présentent un déclin des HRL, Qwen 3 8B maintient une quasi-parité (+0,2), démontrant que, avec une base solide de HRL, le CPT peut améliorer les langues peu dotées sans sacrifier trop de performance sur les langues bien dotées. Ceci est en outre soutenu par le gain de +10,6 d'AfriqueQwen-14B sur les langues Afr-PT avec seulement une perte de -3,2 sur HRL. Globalement, le mélange des capacités antérieures du modèle et de la composition des données CPT permet d'équilibrer les améliorations des LRL tout en contrôlant la dégradation des HRL.

## ▷ Conclusion 3 : Limites de transfert linguistique

"CPT favorise les langues vues dans les mélanges de données." L'inclusion des HRL dans le mélange de données CPT atténue l'oubli catastrophique sur les HRL, mais entraîne un transfert limité vers des langues non vues.

La dégradation des HRL à travers les modèles. Le Tableau 4 quantifie l'oubli catastrophique en anglais et en français. Par rapport aux gains massifs des langues africaines (jusqu'à +76,5% dans le tableau 3), les baisses de performance HRL sont contenues mais notables. Llama 3.1 8B montre le déclin moyen le plus marqué (-10,2 % en relatif), suivi des modèles Gemma 3 (-5,6 % à -6,2 %). En revanche, la série Qwen 3 présente la plus faible dégradation moyenne du HRL (-1,6% pour le 8B, -3,8% pour le 14B), ce qui montre qu'ils sont légèrement meilleurs pour prévenir l'oubli catastrophique.

p08-01.png

Tableau 5 : Amélioration moyenne des performances par langue sur l'ensemble des bancs d'essai pour les langues couvertes par CPT. Les valeurs vertes indiquent les gains après l'adaptation Afrique. Gras et souligné désigne les meilleures et deuxièmes meilleures améliorations par langue.

Analyse granulaire des langues Afr-PT Le tableau 5 présente une ventilation détaillée des 11 langues africaines couvertes par le CPT, selon la moyenne des tâches. Les gains sont cohérents dans toutes les langues et tous les modèles, de nombreuses langues à faibles ressources en bénéficiant le plus: Oromo (orm) et Yoruba (yor) affichent les deltas les plus élevés (par exemple, +16.1 et +17.2 pour AfriqueGemma-4B). En revanche, le swahili (swa) montre des gains plus modestes (+1,7 à +20,8). Pour Qwen 3, les améliorations sont encore plus impressionnantes : AfriqueQwen-8B dépasse +25 points absolus dans 10 des 11 langues, culminant à +37,1 en haoussa. Cela confirme notre hypothèse selon laquelle les langues précédemment sous-représentées bénéficient le plus de notre mélange de données. Les résultats plus détaillés dans toutes les langues et tâches sont présentés à l'annexe D.

## 5.4 Traduction au niveau du document

Pour évaluer si nos modèles avec une longueur de séquence de 16K tokens améliorent la traduction de longs contextes, nous évaluons sur AFRIDOC-MT (Alabi et al., 2025) (domaine de la santé), un corpus parallèle au niveau du document couvrant l'anglais et cinq langues africaines (amharique, haoussa, swahili, yoruba, zoulou). Nous utilisons des pseudo-documents avec k = 10 phrases et rapportons les scores chrF au niveau du document (d-chrF) avec un prompting de 3 shots. Le tableau 6 montre que tous les AfriqueLLMs excellent dans la traduction au niveau du document malgré le fait de n'avoir jamais vu les données d'entraînement d'AFRIDOC-MT pendant le CPT. Nous comparons les performances à la référence Llama 3.1 SFT₁₀ qui a été ajustée finement avec des instructions sur 4 060 documents de santé (812 par paire de langues).

p08-02.png

Tableau 6 : Traduction au niveau du document (d-chrF, k = 10) sur le domaine de la santé AFRIDOC-MT avec un prompt de 3 exemples. Référence : Llama 3.1 8B SFT₁₀—ajustement fin sur 4K documents de AFRIDOC-MT (Alabi et al., 2025).

Pour eng→xx, AfriqueGemma-12B obtient la meilleure moyenne (60,2), dépassant le modèle SFT spécifique à la tâche (47,8) de +12,4 points. AfriqueQwen-14B (59,2) et AfriqueLlama-8B (58,5) dépassent également considérablement la base de référence SFT, démontrant que CPT fournit des capacités robustes de traduction à long contexte.

Pour xx→eng, AfriqueQwen-14B arrive en tête avec 73,5, suivi de près par AfriqueGemma-12B (73,3). Notamment, les deux dépassent le modèle SFT₁₀ spécifique à la tâche (68,0), montrant que l'entraînement général de CPT peut même surpasser l'ajustement fin dans le domaine pour certaines directions de traduction.

p09-01.png

Tableau 7 : Famille Qwen3. Global est la moyenne sur 7 tâches (tous les bancs d'essai du Tableau 3). ∆ et ∆% indiquent les gains absolus et relatifs par rapport au modèle de base correspondant. Les caractères gras indiquent le meilleur résultat parmi les variantes 4B Qwen Afrique. †Par rapport à AfriqueQwen3.5-4B (avec 5B+5B tokens de Code/Math remplaçant les 1B+1B tokens de Code/Math d'origine).

## 5.5 Famille Qwen3 : Du multilinguisme limité au modèle de base multilingue

Pour étudier l'interaction entre la couverture multilingue du modèle de base et la composition du mélange de données à plus petite échelle, les séries Qwen 3 et 3.5 offrent une comparaison idéale, car elles partagent la même architecture mais diffèrent dans la portée du pré-entraînement multilingue. Le tableau 7 compare Qwen 3 4B (couverture multilingue limitée) avec Qwen 3.5 4B (support linguistique élargi).

Le passage de Qwen 3 4B à la base plus multilingue Qwen 3.5 4B augmente considérablement le point de départ (31.49 → 46.01), ce qui se traduit par un score post-CPT absolu plus élevé (AfriqueQwen3.5-4B : 57.12 vs. AfriqueQwen-4B : 54.94) mais un gain relatif plus faible (+24.2% vs. +74.4%). Le prior multilingue plus fort améliore la traduction (Flores : 63.55 vs. 59.82) et les tâches de compréhension linguistique (AfriMMLU : 43.66 vs. 43.04), mais affaiblit légèrement la performance sur la tâche AfriMGSM axée sur les mathématiques (30.47 vs. 33.09). L'augmentation du budget Code et Math de 1B+1B tokens à 5B+5B tokens (EXTENDEDCM) comble largement cet écart sur AfriMGSM (30.47 → 34.17) tout en produisant des gains cohérents sur AfriMMLU (43.66 → 45.26) et AfriXNLI (41.05 → 41.94), portant le score global à 58.26—comparable à AfriqueGemma-12B (58.82) avec un tiers du nombre de paramètres.

Cela confirme que les forts a priori multilingues profitent principalement aux tâches intensives en connaissances linguistiques telles que la traduction – un schéma observé à la fois dans la série Gemma 3 et Qwen 3.5 4B. En parallèle, la baisse du raisonnement mathématique peut être compensée en ajoutant plus de données spécifiques au domaine. Notamment, EXTENDEDCM améliore la plupart des métriques tout en n'entraînant qu'une diminution négligeable sur Flores, démontrant que les données Code et Math restent globalement bénéfiques pour les tâches, conformément aux résultats de notre ablation du mélange de données (Section 5.1).

## 6 Conclusion

Nous présentons AfriqueLLM, une suite de LLM adaptés pour 20 langues africaines via un CPT efficace sur 26B tokens. Nos principales conclusions sont les suivantes : (1) le mélange de données est le plus important – la combinaison de texte monolingue avec du code, des mathématiques et des données synthétiques (CMS) donne des résultats de pointe tout en préservant le raisonnement; (2) la capacité forte du modèle de base l’emporte sur la couverture multilingue – Qwen 3, malgré un support minimal des langues africaines, obtient les meilleures performances après CPT, avec AfriqueQwen-14B (63,58) dépassant Gemma 3 27B (60,71) à moins de la moitié de la taille; et (3) les données synthétiques de haute qualité fournissent un pont évolutif pour les langues à faibles ressources, avec AfriqueQwen-14B dépassant le 54B NLLB-MoE sur la traduction. Nous publierons nos modèles pour faire progresser la recherche sur l'IA pour les langues africaines.

À l'avenir, nous prévoyons de mener une exploration et une analyse plus approfondies pour comprendre pourquoi les modèles de la série Qwen 3 offrent une amélioration aussi significative après CPT, comparativement à des architectures similaires telles que Gemma 3.

## 7 Limites

Limites de portée. Notre étude présente plusieurs limitations en matière de couverture : (1) Couverture linguistique : Nous couvrons 20 langues africaines, laissant des centaines non prises en charge—les langues avec une présence numérique minimale restent un défi. (2) Échelle du modèle : Les contraintes de ressources ont limité les expériences à 14 milliards de paramètres ; les modèles plus grands (plus de 30 milliards) peuvent présenter une dynamique d'adaptation différente et un meilleur rendement potentiel, comme « Qwen3-30B-A3B-Base » et « Gemma 3 27b PT ». (3) Étape d'entraînement : Nous nous concentrons sur le CPT du modèle de base sans ajustement par instructions—la rareté des données d'instruction de haute qualité pour les langues africaines reste un goulot d'étranglement pour le déploiement en aval. (4) Hyperparamètres : La mise à l'échelle à 12B+ empêche une recherche exhaustive; nous nous sommes appuyés sur des heuristiques à partir de modèles plus petits, ce qui peut ne pas être optimal sur toutes les architectures.

Stabilité et efficacité de l'entraînement. Nous avons observé des pics intermittents de la norme des gradients pendant l'entraînement, suggérant des instabilités d'optimisation latentes. Bien que celles-ci n'aient pas provoqué de divergence, les travaux futurs pourraient explorer des optimiseurs matriciels comme Muon (Liu et al., 2025) pour une stabilité améliorée. Notre cadre atteint une utilisation des Model FLOPs de 31–34% (Appendice B.3), compétitive pour les configurations à usage général mais laissant place à l'amélioration via des cadres spécialisés comme Megatron-LM (Shoeybi et al., 2019).

## 8 Remerciements

Cette recherche a été soutenue en partie par le Conseil de recherches en sciences naturelles et en génie du Canada (CRSNG). Ce travail a été partiellement soutenu par des crédits de parrainage Azure accordés par le laboratoire de recherche AI for Good de Microsoft. Nous sommes reconnaissants de l’appui d’IVADO et du Fonds d’excellence en recherche « Le Canada d’abord ».

## Notes

AfriqueLLM Collection https://huggingface.co/collections/McGill-NLP/afriquellm

2 Tous les comptages de tokens rapportés dans cet article sont calculés en utilisant le tokeniseur Gemma 3.

4 Pour l'étude d'ablation de mélange de données, nous utilisons le backend HuggingFace avec lm-eval pour la précision, tandis que tous les autres benchmarks utilisent vLLM pour réduire le coût de calcul. Par conséquent, les tendances relatives sont cohérentes, mais les scores absolus peuvent différer entre le tableau 2 et le tableau 3.

3 Les langues supportées par Qwen 3 https://qwenlm.github.io/blog/qwen3/#key-features

5 Probablement parce qu'il a été pré-entraîné sur 119 langues

## Références

Marah Abdin, Jyoti Aneja, Harkirat Behl, Sébastien Bubeck, Ronen Eldan, Suriya Gunasekar, Michael Harrison, Russell J. Hewett, Mojan Javaheripi, Piero Kauffmann, James R. Lee, Yin Tat Lee, Yuanzhi Li, Weishung Liu, Caio C. T. Mendes, Anh Nguyen, Eric Price, Gustavo de Rosa, Olli Saarikivi, and 8 others. 2024. Phi-4 technical report.

Ife Adebara, Hawau Olamide Toyin, Nahom Tesfu Ghebremichael, AbdelRahim A. Elmadany, and Muhammad Abdul-Mageed. 2025. Where are we? evaluating LLM performance on African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 32704–32731, Vienna, Austria. Association for Computational Linguistics.

David Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba Alabi, Yanke Mao, Haonan Gao, and En-Shiun Lee. 2024a. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba Alabi, Yanke Mao, Haonan Gao, and En-Shiun Lee. 2024b. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Zhuang Yun Jian, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Chukwuneke, Happy Buzaaba, and 1 others. 2024c. Irokobench: A new benchmark for african languages in the age of large language models. ArXiv, abs/2406.03368.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022a. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022b. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Jesujoba O. Alabi, Israel Abebe Azime, Miaoran Zhang, Cristina España-Bonet, Rachel Bawden, Dawei Zhu, David Ifeoluwa Adelani, Clement Oyeleke Odoje, Idris Akinade, Iffat Maab, Davis David, Shamsuddeen Hassan Muhammad, Neo Putini, David O. Ademuyiwa, Andrew Caines, and Dietrich Klakow. 2025. Afridoc-mt: Document-level mt corpus for african languages.

Loubna Ben allal, Anton Lozhkov, Elie Bakouch, Gabriel Martin Blazquez, Guilherme Penedo, Lewis Tunstall, Andrés Marafioti, Agustín Piqueres Lajarín, Hynek Kydlíček, Vaibhav Srivastav, Joshua Lochner, Caleb Fahlgren, Xuan Son NGUYEN, Ben Burtenshaw, Clémentine Fourrier, Haojun Zhao, Hugo Larcher, Mathieu Morlon, Cyril Zakka, and 3 others. 2025a. SmolLM2: When smol goes big - data-centric training of a fully open small language model. In Second Conference on Language Modeling.

Loubna Ben allal, Anton Lozhkov, Elie Bakouch, Gabriel Martin Blazquez, Guilherme Penedo, Lewis Tunstall, Andrés Marafioti, Agustín Piqueres Lajarín, Hynek Kydlíček, Vaibhav Srivastav, Joshua Lochner, Caleb Fahlgren, Xuan Son NGUYEN, Ben Burtenshaw, Clémentine Fourrier, Haojun Zhao, Hugo Larcher, Mathieu Morlon, Cyril Zakka, and 3 others. 2025b. SmolLM2: When smol goes big - data-centric training of a fully open small language model. In Second Conference on Language Modeling.

Loubna Ben Allal, Anton Lozhkov, Elie Bakouch, Gabriel Martín Blázquez, Guilherme Penedo, Lewis Tunstall, Andrés Marafioti, Hynek Kydlíček, Agustín Piqueres Lajarín, Vaibhav Srivastav, Joshua Lochner, Caleb Fahlgren, Xuan-Son Nguyen, Clémentine Fourrier, Ben Burtenshaw, Hugo Larcher, Haojun Zhao, Cyril Zakka, Mathieu Morlon, and 3 others. 2025. Smollm2: When smol goes big - data-centric training of a small language model. Preprint, arXiv:2502.02737.

Viraat Aryabumi, Yixuan Su, Raymond Ma, Adrien Morisot, Ivan Zhang, Acyr Locatelli, Marzieh Fadaee, Ahmet Üstün, and Sara Hooker. 2024. To code, or not to code? exploring impact of code in pre-training. arXiv preprint arXiv:2408.10914.

Viraat Aryabumi, Yixuan Su, Raymond Ma, Adrien Morisot, Ivan Zhang, Acyr Locatelli, Marzieh Fadaee, Ahmet Üstün, and Sara Hooker. 2025. To code or not to code? exploring impact of code in pre-training. In The Thirteenth International Conference on Learning Representations.

Elie Bakouch, Loubna Ben Allal, Anton Lozhkov, Nouamane Tazi, Lewis Tunstall, Carlos Miguel Patiño, Edward Beeching, Aymeric Roucher, Aksel Joonas Reedi, Quentin Gallouédec, Kashif Rasul, Nathan Habib, Clémentine Fourrier, Hynek Kydlicek, Guilherme Penedo, Hugo Larcher, Mathieu Morlon, Vaibhav Srivastav, Joshua Lochner, and 4 others. 2025. SmolLM3: smol, multilingual, long-context reasoner. https://huggingface.co/blog/smollm3.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024. The belebele benchmark: a parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 749–775, Bangkok, Thailand. Association for Computational Linguistics.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss,

Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, and 12 others. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877–1901. Curran Associates, Inc.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025a. Lugha-llama: Adapting large language models for african languages. arXiv preprint arXiv:2504.06536.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025b. Lugha-llama: Adapting large language models for african languages.

Ethan C. Chau and Noah A. Smith. 2021. Specializing multilingual language models: An empirical study. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 51–61, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Hyung Won Chung, Xavier Garcia, Adam Roberts, Yi Tay, Orhan Firat, Sharan Narang, and Noah Constant. 2023. Unimax: Fairer and more effective language sampling for large-scale multilingual pretraining. In The Eleventh International Conference on Learning Representations.

Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, and 1 others. 2025. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. arXiv preprint arXiv:2507.06261.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Leo Gao, Jonathan Tow, Baber Abbasi, Stella Biderman, Sid Black, Anthony DiPofi, Charles Foster, Laurence Golding, Jeffrey Hsu, Alain Le Noac'h, Haonan Li, Kyle McDonell, Niklas Muennighoff, Chris Ociepa, Jason Phang, Laria Reynolds, Hailey Schoelkopf, Aviya Skowron, Lintang Sutawika, and 5 others. 2024. A framework for few-shot language model evaluation.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Kshitij Gupta, Benjamin Thérien, Adam Ibrahim, Mats Leon Richter, Quentin Gregory Anthony, Eugene Belilovsky, Irina Rish, and Timothée Lesort. 2023a. Continual pre-training of large language models: How to re-warm your model? In Workshop on Efficient Systems for Foundation Models @ ICML2023.

Kshitij Gupta, Benjamin Thérien, Adam Ibrahim, Mats Leon Richter, Quentin Gregory Anthony, Eugene Belilovsky, Irina Rish, and Timothée Lesort. 2023b. Continual pre-training of large language models: How to re-warm your model? In Workshop on Efficient Systems for Foundation Models @ ICML2023.

Suchin Gururangan, Ana Marasović, Swabha Swayamdipta, Kyle Lo, Iz Beltagy, Doug Downey, and Noah A. Smith. 2020a. Don't stop pretraining: Adapt language models to domains and tasks. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8342–8360, Online. Association for Computational Linguistics.

Suchin Gururangan, Ana Marasović, Swabha Swayamdipta, Kyle Lo, Iz Beltagy, Doug Downey, and Noah A. Smith. 2020b. Don't stop pretraining: Adapt language models to domains and tasks. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8342–8360, Online. Association for Computational Linguistics.

Yifei He, Alon Benhaim, Barun Patra, Praneetha Vaddamanu, Sanchit Ahuja, Parul Chopra, Vishrav Chaudhary, Han Zhao, and Xia Song. 2024. Scaling laws for multilingual language models.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2021. Measuring massive multitask language understanding. In International Conference on Learning Representations.

Pin-Lun Hsu, Yun Dai, Vignesh Kothapalli, Qingquan Song, Shao Tang, Siyu Zhu, Steven Shimizu, Shivam Sahni, Haowen Ning, Yanning Chen, and Zhipeng Wang. 2025. Liger-kernel: Efficient triton kernels for LLM training. In Championing Open-source DEvelopment in ML Workshop @ ICML25.

Adam Ibrahim, Benjamin Thérien, Kshitij Gupta, Mats L. Richter, Quentin Anthony, Timothée Lesort, Eugene Belilovsky, and Irina Rish. 2024. Simple and scalable strategies to continually pre-train large language models.

Aaron Jaech, Adam Kalai, Adam Lerer, Adam Richardson, Ahmed El-Kishky, Aiden Low, Alec Helyar, Aleksander Madry, Alex Beutel, Alex Carney, and 1 others. 2024. Openai o1 system card. arXiv preprint arXiv:2412.16720.

Shaoxiong Ji, Zihao Li, Jaakko Paavola, Indraneil Paul, Hengyu Luo, and Jörg Tiedemann. 2025a. Massively multilingual adaptation of large language models using bilingual translation data. arXiv preprint arXiv:2506.00469.

Shaoxiong Ji, Zihao Li, Jaakko Paavola, Indraneil Paul, Hengyu Luo, and Jörg Tiedemann. 2025b. Massively multilingual adaptation of large language models using bilingual translation data. arXiv preprint arXiv:2506.00469.

Raviraj Joshi, Kanishk Singla, Anusha Kamath, Raunak Kalani, Rakesh Paul, Utkarsh Vaidya, Sanjay Singh Chauhan, Niranjan Wartikar, and Eileen Long. 2024. Adapting multilingual llms to low-resource languages using continued pre-training and synthetic corpus. arXiv preprint arXiv:2410.14815.

Jared Kaplan, Sam McCandlish, Tom Henighan, Tom B. Brown, Benjamin Chess, Rewon Child, Scott Gray, Alec Radford, Jeffrey Wu, and Dario Amodei. 2020. Scaling laws for neural language models. CoRR, abs/2001.08361.

Sneha Kudugunta, Isaac Caswell, Biao Zhang, Xavier Garcia, Christopher A. Choquette-Choo, Katherine Lee, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. Madlad-400: A multilingual and document-level large audited dataset. Preprint, arXiv:2309.04662.

Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, and Ion Stoica. 2023. Efficient memory management for large language model serving with pagedattention. In Proceedings of the ACM SIGOPS 29th Symposium on Operating Systems Principles.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025a. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 12990–13009, Suzhou, China. Association for Computational Linguistics.

Zihao Li, Shaoxiong Ji, Hengyu Luo, and Jörg Tiedemann. 2025b. Rethinking multilingual continual pre-training: Data mixing for adapting LLMs across languages and resources. In Second Conference on Language Modeling.

Jingyuan Liu, Jianlin Su, Xingcheng Yao, Zhejun Jiang, Guokun Lai, Yulun Du, Yidao Qin, Weixin Xu, Enzhe Lu, Junjie Yan, Yanru Chen, Huabin Zheng, Yibo Liu, Shaowei Liu, Bohong Yin, Weiran He, Han Zhu, Yuzhi Wang, Jianzhou Wang, and 9 others. 2025. Muon is scalable for llm training.

Ivan Moshkov, Darragh Hanley, Ivan Sorokin, Shubham Toshniwal, Christof Henkel, Benedikt Schifferer, Wei Du, and Igor Gitman. 2025. Aimo-2 winning solution: Building state-of-the-art mathematical reasoning models with openmathreasoning dataset. arXiv preprint arXiv:2504.16891.

Xuan-Phi Nguyen, Wenxuan Zhang, Xin Li, Mahani Aljunied, Zhiqiang Hu, Chenhui Shen, Yew Ken Chia, Xingxuan Li, Jianyu Wang, Qingyu Tan, Liying Cheng, Guanzheng Chen, Yue Deng, Sen Yang, Chaoqun Liu, Hang Zhang, and Lidong Bing. 2024. SeaLLMs - large language models for Southeast Asia. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 3: System Demonstrations), pages 294–304, Bangkok, Thailand. Association for Computational Linguistics.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation.

NVIDIA, :, Aaron Blakeman, Aaron Grattafiori, Aarti Basant, Abhibha Gupta, Abhinav Khattar, Adi Renduchintala, Aditya Vavre, Akanksha Shukla, Akhiad Bercovich, Aleksander Ficek, Aleksandr Shaposhnikov, Alex Kondratenko, Alexander Bukharin, Alexandre Milesi, Ali Taghibakhshi, Alisa Liu, Amelia Barton, and 340 others. 2025. Nvidia nemotron 3: Efficient and open intelligence.

NVIDIA. 2024. Nemotron-4 340b technical report. arXiv preprint arXiv:2406.11704.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Owodunni, Odunayo Ogundepo, David Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168, Singapore. Association for Computational Linguistics.

Team Olmo, :, Allyson Ettinger, Amanda Bertsch, Bailey Kuehl, David Graham, David Heineman, Dirk Groeneveld, Faeze Brahman, Finbarr Timbers, Hamish Ivison, Jacob Morrison, Jake Poznanski, Kyle Lo, Luca Soldaini, Matt Jordan, Mayee Chen, Michael Noukhovitch, Nathan Lambert, and 50 others. 2025. Olmo 3.

Team OLMo, Pete Walsh, Luca Soldaini, Dirk Groeneveld, Kyle Lo, Shane Arora, Akshita Bhagia, Yuling Gu, Shengyi Huang, Matt Jordan, Nathan Lambert, Dustin Schwenk, Oyvind Tafjord, Taira Anderson, David Atkinson, Faeze Brahman, Christopher Clark, Pradeep Dasigi, Nouha Dziri, and 24 others. 2025. 2 olmo 2 furious.

Guilherme Penedo, Hynek Kydlíček, Loubna Ben allal, Anton Lozhkov, Margaret Mitchell, Colin Raffel, Leandro Von Werra, and Thomas Wolf. 2024. The fineweb datasets: Decanting the web for the finest text data at scale. In The Thirty-eight Conference on Neural Information Processing Systems Datasets and Benchmarks Track.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, and Thomas Wolf. 2025. Fineweb2: One pipeline to scale them all – adapting pre-training data processing to every language. Preprint, arXiv:2506.20920.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612–618, Copenhagen, Denmark. Association for Computational Linguistics.

Jeff Rasley, Samyam Rajbhandari, Olatunji Ruwase, and Yuxiong He. 2020. Deepspeed: System optimizations enable training deep learning models with over 100 billion parameters. In Proceedings of the 26th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining, KDD '20, page 3505–3506, New York, NY, USA. Association for Computing Machinery.

Jay Shah, Ganesh Bikshandi, Ying Zhang, Vijay Thakkar, Pradeep Ramani, and Tri Dao. 2024. Flashattention-3: fast and accurate attention with asynchrony and low-precision. In Proceedings of the 38th International Conference on Neural Information Processing Systems, NIPS '24, Red Hook, NY, USA. Curran Associates Inc.

Mohammad Shoeybi, Mostofa Patwary, Raul Puri, Patrick LeGresley, Jared Casper, and Bryan Catanzaro. 2019. Megatron-lm: Training multi-billion parameter language models using model parallelism. arXiv preprint arXiv:1909.08053.

Tarun Suresh, Revanth Gangi Reddy, Yifei Xu, Zach Nussbaum, Andriy Mulyar, Brandon Duderstadt, and Heng Ji. 2025. Cornstack: High-quality contrastive data for better code retrieval and reranking. In The Thirteenth International Conference on Learning Representations.

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, and 1 others. 2025a. Gemma 3 technical report. arXiv preprint arXiv:2503.19786.

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, and 1 others. 2025b. Gemma 3 technical report. arXiv preprint arXiv:2503.19786.

Llama3 Team. 2024. The llama 3 herd of models.

Kosei Uemura, Mahe Chen, Alex Pejovic, Chika Maduabuchi, Yifei Sun, and En-Shiun Annie Lee. 2024.

AfriInstruct: Instruction tuning of African languages for diverse tasks. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 13571–13585, Miami, Florida, USA. Association for Computational Linguistics.

Jiayi Wang, Yao Lu, Maurice Weber, Max Ryabinin, David Adelani, Yihong Chen, Raphael Tang, and Pontus Stenetorp. 2025a. Multilingual language model pretraining using machine-translated data.

Jiayi Wang, Yao Lu, Maurice Weber, Max Ryabinin, David Ifeoluwa Adelani, Yihong Chen, Raphael Tang, and Pontus Stenetorp. 2025b. Multilingual language model pretraining using machine-translated data. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 28075–28095, Suzhou, China. Association for Computational Linguistics.

Alexander Wettig, Kyle Lo, Sewon Min, Hannaneh Hajishirzi, Danqi Chen, and Luca Soldaini. 2025. Organize the web: Constructing domains enhances pre-training data curation.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Chenxu Lv, Chujie Zheng, Dayiheng Liu, Fan Zhou, Fei Huang, Feng Hu, Hao Ge, Haoran Wei, Huan Lin, Jialong Tang, and 41 others. 2025a. Qwen3 technical report.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Chenxu Lv, and 1 others. 2025b. Qwen3 technical report. arXiv preprint arXiv:2505.09388.

Jiasheng Ye, Peiju Liu, Tianxiang Sun, Jun Zhan, Yunhua Zhou, and Xipeng Qiu. 2024. Data mixing laws: Optimizing data mixtures by predicting language modeling performance.

Hao Yu, Jesujoba Oluwadara Alabi, Andiswa Bukula, Zhuang Yun Jian, En-Shiun Annie Lee, Tadesse Kebede Guge, Israel Abebe Azime, Happy Buzaaba, Blessing K. Sibanda, Godson Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Bridget Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, and 3 others. 2025. Injongo: A multicultural intent detection and slot-filling dataset for 16 african languages. ArXiv, abs/2502.09814.

Mao Zheng, Zheng Li, Bingxin Qu, Mingyang Song, Yang Du, Mingrui Sun, and Di Wang. 2025. Hunyuan-mt technical report.

Yaowei Zheng, Richong Zhang, Junhao Zhang, Yanhan Ye, Zheyan Luo, Zhangchi Feng, and Yongqiang Ma. 2024. Llamafactory: Unified efficient fine-tuning of 100+ language models. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 3: System Demonstrations), Bangkok, Thailand. Association for Computational Linguistics.

## A Détails des données

## A.1 Sélection des langues et statistiques

Le tableau 8 donne un aperçu complet du processus de sélection des langues et du nombre final de jetons pour chaque langue dans nos sources de données principales : FineWeb2, WURA et MADLAD-400. Nous avons appliqué un seuil de sélection de 90M tokens pour garantir des données suffisantes pour une adaptation linguistique significative.

## A.2 Données synthétiques et prompts de traduction

Le tableau 9 détaille la distribution des données synthétiques à travers 11 domaines. Le processus de traduction a été guidé par les prompts présentés à la section A.2.

p14-01.png

p15-01.png

Tableau 8 : Collecte complète de jeux de données et sélection de langues pour l'entraînement. Ce tableau présente les 60+ langues africaines et langues bien dotées collectées à partir des sources FineWeb2, Wura et Madlad400, ainsi que les critères de sélection appliqués. Les langues avec ≥90M tokens sont incluses dans l'ensemble d'entraînement final (24 langues, 22.8B tokens). La colonne "Rep." indique le facteur de suréchantillonnage appliqué via UniMax pour équilibrer les langues peu dotées. Les lignes grisées indiquent les langues exclues en raison de données insuffisantes.

p16-01.png

Tableau 9 : Répartition des domaines de données synthétiques. Les données mathématiques proviennent de (Moshkov et al., 2025), tandis que les autres domaines proviennent de (Wettig et al., 2025).

## B Détails de l'entraînement

## B.1 Recherche d'hyperparamètres

Nous avons mené une vaste étude d'ablation pour identifier les hyperparamètres optimaux pour un pré-entraînement continu sur les langues africaines.

Taux d'apprentissage Nous avons effectué un balayage du taux d'apprentissage sur le modèle Gemma 3 4B PT avec des taux allant de 1e-6 à 2e-4. Le tableau 10 identifie 5e-5 comme le taux optimal basé sur les scores moyens dans les langues à faibles ressources.

p16-02.png

Tableau 10 : Ablation sur le taux d'apprentissage. Les résultats sont rapportés pour le modèle Gemma 3 4B pré-entraîné avec une longueur de contexte fixe de 16k. Nous rapportons les scores moyens pour AfriMGSM (8-shot CoT), AfriXNLI (Direct), AfriMMLU (Direct), et traduction (SSA-COMET) à l'exclusion de l'anglais et du français.

Taille du contexte En utilisant le taux d'apprentissage optimal (5e-5), nous avons évalué des longueurs de contexte de 4k, 16k et 32k. Le tableau 11 montre qu'une fenêtre de contexte de 16k donne les meilleures performances sur AfriMGSM.

Planificateur cosinus Nous avons exploré l'impact du taux d'apprentissage minimum (min lr) et des étapes d'échauffement. Le tableau 12 présente les résultats obtenus avec le modèle Gemma 3 4B pré-entraîné avec une taille de contexte fixe de 16k.

p16-03.png

Tableau 11 : Ablation sur la longueur du contexte. Les résultats sont rapportés pour le modèle Gemma 3 4B pré-entraîné avec un taux d'apprentissage fixe de 5e-5. Nous rapportons les scores moyens pour AfriMGSM (8-shot CoT), à l'exclusion de l'anglais et du français.

p16-04.png

Tableau 12 : Ablation sur les hyperparamètres du planificateur cosinus. Les résultats sont rapportés pour le modèle Gemma 3 4B pré-entraîné avec une fenêtre de contexte de 16k. Nous rapportons les scores moyens pour AfriMGSM (8-shot CoT), AfriXNLI (Direct), AfriMMLU (Direct), et traduction (SSA-COMET) à l'exclusion de l'anglais et du français.

## B.2 Configuration d'entraînement

La configuration YAML suivante a été utilisée pour le pré-entraînement continu des modèles AfriqueLLM en utilisant le framework LLaMA-Factory.

p16-05.png

p17-01.png

## B.3 Analyse de l'efficacité de l'entraînement

Le tableau 13 résume les métriques de calcul pour notre processus de pré-entraînement continu.

p17-02.png

Tableau 13 : Métriques d'efficacité d'entraînement pour le pré-entraînement continu (CPT) sur des GPU H100. FLOPs indique le nombre total d'opérations en virgule flottante. Loss fait référence à la perte d'entraînement de la dernière étape.

## C Détails de l'évaluation

## C.1 Couverture linguistique du banc d'essai

Le tableau 14 énumère les langues couvertes dans chaque tâche de la suite AfroBench-Lite.

p17-03.png

Tableau 14 : Langues incluses dans chaque tâche de banc d'essai. ∗ : Pré-entraîné à haute ressource (4) †: Pré-entraîné africain (20)

## D Résultats expérimentaux détaillés

p18-01.png

Tableau 15 : Performance de 8-shot sur le banc d'essai AfriMGSM pour les mathématiques scolaires multilingues. (Math)

p18-02.png

Tableau 16 : Performance 5-shot sur le banc d'essai AfriMMLU pour la compréhension massive multilingue du langage. (MMLU)

p18-03.png

Tableau 17 : Performances en 5-shot sur le banc d'essai AfriXNLI pour l'inférence en langage naturel interlingue. (NLI)

p18-04.png

Tableau 18 : Performance 5-shot sur le banc d'essai de compréhension de la lecture Belebele. (RC)

p19-01.png

Tableau 19: Performance de traduction (scores SSA COMET) de l’anglais vers les langues africaines sur le benchmark FLORES-200 (MT eng2xx)

p19-02.png

Tableau 20 : Performance de traduction (score SSA COMET) des langues africaines vers l'anglais sur le banc d'essai FLORES-200. (xx2eng)

p19-03.png

Tableau 21: Performance de traduction (chrF++ score) de l’anglais vers les langues africaines sur le benchmark FLORES-200. (eng2xx)

p19-04.png

Tableau 22 : Performances de traduction (score chrF++) des langues africaines vers l'anglais sur le banc d'essai FLORES-200. (xx2eng)

p20-01.png

Tableau 23 : Performance 5-shot sur le banc d'essai de classification des intentions Injongo. (Intention)

p20-02.png

Tableau 24 : Performance 5-shot sur le banc d'essai de classification de sujets SIB-200. (Sujet)
