> Machine translation (fr) of "CURE-Med: Curriculum-Informed Reinforcement Learning for Multilingual Medical Reasoning" by Eric Onyame, Akash Ghosh, Subhadip Baidya, Sriparna Saha, Xiuying Chen, Chirag Agarwal, https://aclanthology.org/2026.acl-long.1416/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## CURE-MED: Apprentissage par renforcement fondé sur le curriculum pour le raisonnement médical multilingue

Eric Onyame, Akash Ghosh, Subhadip Baidya, Sriparna Saha, Xiuying Chen, Chirag Agarwal

**Affiliations**  
Eric Onyame1∗  
Akash Ghosh2∗  
Subhadip Baidya3  
Sriparna Saha2  
Xiuying Chen4  
Chirag Agarwal1  
University of Virginia1  
Indian Institute of Technology Patna2  
Indian Institute of Technology Kanpur3  
MBZUAI4

## Résumé

Alors que les grands modèles de langage (LLM) se sont révélés performants sur le raisonnement mathématique et de bon sens monolingue, ils restent peu fiables pour les applications de raisonnement médical multilingue, ce qui entrave leur déploiement dans les milieux de soins de santé multilingues. Nous abordons ce problème en introduisant d'abord CUREMED-BENCH, un ensemble de données de raisonnement médical multilingue de haute qualité avec des requêtes de raisonnement ouvertes avec une seule réponse vérifiable, couvrant treize langues, y compris des langues sous-représentées telles que l'amharique, le yoruba et le swahili. Sur la base de ce jeu de données, nous proposons CURE-MED, un cadre d'apprentissage par renforcement informé par un curriculum qui intègre un ajustement fin supervisé conscient de l'alternance codique et l'optimisation relative de politique de groupe pour améliorer conjointement la correction logique et la stabilité linguistique. À travers treize langues, notre approche surpasse constamment des références solides et évolue efficacement, atteignant 85,21 % de cohérence linguistique et 54,35 % de correction logique avec 7 milliards de paramètres, et 94,96 % de cohérence linguistique et 70,04 % de correction logique avec 32 milliards de paramètres. Ces résultats soutiennent un raisonnement médical multilingue fiable et équitable dans les LLM. Le code et le jeu de données sont disponibles sur cure_med.

## 1 Introduction

Les récents progrès dans les grands modèles de langage (LLM) et les systèmes orientés raisonnement ont produit de fortes performances en raisonnement mathématique et en génération de code (Li et al., 2022; Liu et al., 2024a; Wei et al., 2022; Huang et Chang, 2022). Bien que ces avancées suggèrent que les LLMs peuvent apprendre des stratégies de solution structurées au-delà de la complétion de motifs, le raisonnement médical reste difficile (Magrabi et al., 2019; Stead, 2018; Ghosh et al., 2025a, 2026) car il nécessite une connaissance du domaine, une utilisation prudente du contexte et un raisonnement que les cliniciens peuvent inspecter (Patel et al., 2005; Arocha et al., 2005).

Les travaux antérieurs montrent des tâches prometteuses de QA médicale et de génération de texte, mais un raisonnement médical fiable dépend encore de données et d’évaluations centrées sur le raisonnement qui testent le comportement de raisonnement plutôt que la plausibilité des réponses (Liévin et al., 2024; Singhal et al., 2025; Nori et al., 2023; Ghosh et al., 2024b, c, a). Sans de telles ressources, les modèles peuvent générer des résultats fluides et crédibles sans raisonnement fiable. Le problème est amplifié dans les contextes multilingues : les progrès restent centrés sur l'anglais, laissant les langues moyennement et peu dotées sous-représentées et la fiabilité inégale entre les communautés (Ghosal et al., 2025; Ghosh et al., 2025a; Singh et al., 2025; Maji et al., 2025). Malgré le transfert interlingue, le raisonnement médical ouvert présente souvent deux échecs récurrents : une exactitude logique réduite et un comportement linguistique instable (Cahyawijaya et al., 2024; Nguyen et al., 2023). Pour une utilisation clinique, ces défaillances érodent l’interprétabilité et la confiance, car les cliniciens et les patients doivent comprendre non seulement ce que conclut un système, mais comment il y parvient (Amann et coll., 2020).

Bien que des efforts récents tentent de renforcer les capacités médicales grâce à une supervision spécifique au domaine (Liu et coll., 2024b; Shengyu et coll., 2023), les benchmarks restent principalement monolingues et reposent sur des paramètres de forme fermée, offrant une visibilité limitée sur la qualité du raisonnement multilingue et la fidélité linguistique (Qiu et coll., 2024). Comme les LLM soutiennent de plus en plus l'éducation clinique et la prise de décision, l'évaluation systématique du raisonnement multilingue et de la cohérence linguistique devient essentielle pour l'équité, la fiabilité et la généralisation (Liévin et al., 2024; Cahyawijaya et al., 2024).

Dans ce travail, nous étudions le raisonnement médical multilingue dans 13 langues à ressources élevées, moyennes et faibles. Nous introduisons CUREMED-BENCH, un banc d'essai ouvert où chaque requête a une seule réponse vérifiable, permettant une évaluation indépendante de l'exactitude logique et de la cohérence linguistique et une analyse de la généralisation interlingue sous des contraintes cliniquement fondées. Ensuite, nous proposons CUREMED, un cadre d'entraînement en deux étapes (voir Figure 1) pour le raisonnement médical multilingue. Nous appliquons l'ajustement fin supervisé (SFT) conscient de l'alternance codique pour stabiliser l'utilisation de la langue au cours des étapes de raisonnement intermédiaires et effectuons un GRPO basé sur le curriculum pour améliorer l'exactitude logique et la fidélité linguistique. Nos contributions sont : 1) Nous présentons une évaluation systématique du raisonnement médical multilingue des LLMs à l'aide de requêtes médicales vérifiables, permettant une mesure fiable de l'exactitude logique et de la cohérence linguistique à travers les langues ; 2) Nous introduisons CUREMED-BENCH, un jeu de données de raisonnement médical multilingue à grande échelle couvrant 13 langues dans des contextes bien dotés, moyennement dotés et peu dotés ; 3) Nous proposons CURE-MED, un cadre d'entraînement en deux étapes pour le raisonnement médical multilingue qui combine le SFT conscient de l'alternance codique avec l'apprentissage par renforcement (RL) informé par un curriculum pour optimiser conjointement la correction logique et la fidélité linguistique ; et 4) Grâce à des évaluations automatiques et humaines approfondies, nous montrons que CURE-MED atteint un état de l'art sur CUREMED-BENCH et démontre une généralisation hors distribution améliorée, y compris une robustesse améliorée dans les langues peu dotées et une performance plus forte sur des questions médicales et des langues non vues.

p02-01.png

Figure 1 : Le pipeline CURE-MED pour le raisonnement médical multilingue. Le cadre progresse à travers trois étapes : (A) la curation de données multilingues validées cliniquement provenant de sources telles que MedlinePlus pour permettre le raisonnement interlingue ; (B) l'ajustement fin supervisé du backbone Qwen2.5-Instruct sur des traces de raisonnement en alternance codique ; et (C) l'apprentissage par renforcement guidé par GRPO avec un curriculum, entraînant progressivement des langues bien dotées vers des langues moyennement dotées et peu dotées pour améliorer la correction logique et la cohérence linguistique.

## 2 Travaux connexes

Ce travail se situe à l'intersection du raisonnement médical avec les LLM et le raisonnement multilingue. Nous résumons les principales lacunes dans les travaux antérieurs et positionnons CURE-MED comme une réponse unifiée.

Les grands modèles de raisonnement médical. Les LLM ont été largement étudiés pour la QA médicale, la récupération clinique et les tâches de diagnostic (Guo et al., 2022; Singhal et al., 2025; Liu et al., 2024b). Le pré-entraînement et l'ajustement par instructions spécifiques au domaine peuvent améliorer la factualité, mais les gains sur les bancs d'essai ne se traduisent souvent pas par un raisonnement médical fiable (Nori et al., 2023; Chen et al., 2025), avec des modèles produisant des explications fluides mais cliniquement infondées (Amann et al., 2020). Un problème central est l'évaluation : de nombreux bancs d'essai médicaux sont de type fermé (par exemple, à choix multiples), ce qui cache le raisonnement intermédiaire et limite la vérification de la validité logique (Chen et al., 2025; Qiu et al., 2024). Des évaluations ouvertes récentes existent, mais sont largement monolingues ou limitées à quelques langues à ressources élevées, laissant le raisonnement médical multilingue sous-exploré (Qiu et al., 2024; Schmidgall et al., 2024).

Nous remédions à ces lacunes en introduisant des requêtes médicales ouvertes avec des réponses vérifiables uniques dans 13 langues différentes, permettant une évaluation indépendante de l'exactitude du raisonnement.

Raisonnement multilingue et fidélité linguistique. Les travaux antérieurs montrent que les instructions CoT peuvent permettre un transfert d'inférence interlingue (Wei et al., 2022; Shi et al., 2022; Kojima et al., 2022), mais les évaluations visent principalement des tâches mathématiques/symboliques de domaine général et penchent vers les langues bien dotées (Huang et Chang, 2022; Chen et al., 2023a; She et al., 2024; Nguyen et al., 2023; Cahyawijaya et al., 2024). Dans les contextes médicaux, les modèles présentent souvent une exactitude dégradée, un décalage linguistique et une faible généralisation interlingue (Qiu et al., 2024; Schmidgall et al., 2024). Les méthodes telles que le mélange des langues et la distillation du raisonnement supervisé peuvent améliorer la fluidité, mais elles sont généralement étudiées dans des contextes bilingues limités ou entraînent un surapprentissage des langues bien dotées (Hämmerl et al., 2022; Yoo et al., 2024; Ge et al., 2023; Huang et al., 2024; Ye et al., 2025). Le RL a également été utilisé pour promouvoir un raisonnement structuré, mais reste largement centré sur l'anglais et de domaine général (Ouyang et al., 2022; Achiam et al., 2023; Jaech et al., 2024; Guo et al., 2025; Luong et al., 2024).

CURE-MED diffère des travaux précédents en optimisant conjointement la fidélité linguistique et la justesse du raisonnement. Nous évaluons sur les langues à ressources élevées, moyennes et faibles, et intégrons une supervision consciente de l'alternance codique avec un RL informé par le curriculum pour un raisonnement médical multilingue robuste.

## 3 Méthodologie

Nous décrivons ici la construction de CUREMED-BENCH (section 3.1), y compris la collecte des ensembles de données et la vérification humaine. Ensuite, nous présentons CURE-MED : initialisation à froid (sect. 3.2), conception de la récompense (sect. 3.3) et apprentissage par renforcement guidé par curriculum avec GRPO (sect. 3.4).

## 3.1 Collecte des ensembles de données

Nous construisons CUREMED-BENCH, un jeu de données multilingue de raisonnement médical composé de 15 774 instances de QA ouvertes dans 13 langues couvrant l'Afrique, l'Asie et l'Europe, permettant une évaluation dans des conditions linguistiques diverses (y compris les langues africaines telles que le haoussa, le yoruba et le swahili). Une ventilation par langue et par famille linguistique est présentée à l'annexe C.

Matériel source et génération de questions. CUREMED-BENCH est basé sur MedlinePlus, une ressource médicale cliniquement validée par les agences de santé fédérales américaines. Suite à la génération de données synthétiques assistée par des outils (Parisi et al., 2022; Taori et al., 2023; Zhou et al., 2023; Wang et al., 2022; Schick et al., 2023; Ghosh et al., 2025b), nous utilisons GPT-4o pour récupérer le contenu MedlinePlus et rédiger des questions à choix multiples fermées dans chaque langue cible. Chaque élément est ancré à la source, comprend quatre options avec exactement une réponse correcte, et fournit une supervision cliniquement fondée avant la conversion en invites ouvertes.

Filtrer selon la difficulté de raisonnement. Suivant Chen et coll. (2024), nous appliquons un filtrage à plusieurs étapes pour retenir les questions nécessitant un raisonnement médical substantiel. Nous supprimons les éléments triviaux en écartant les questions auxquelles les trois LLM compacts répondent correctement: Qwen2.5-3B/7B (Xu et al., 2025) et LLaMA-3.1-8B (Grattafiori et al., 2024). Nous excluons en outre les questions sous-spécifiées ou ambiguës, en retenant les échantillons avec une seule réponse correcte et sans ambiguïté et une interprétation interlingue cohérente ; GPT-4o est utilisé pour identifier les cas avec plusieurs réponses valides ou une incohérence interlingue.

Conversion vers des problèmes à réponses ouvertes. Nous convertissons chaque élément restant en une invite ouverte x en utilisant GPT-4o, et générons une chaîne de raisonnement explicite r avec une réponse de forme libre y∗. Cela supprime les indices à choix multiples et produit des instances ouvertes avec un raisonnement supervisé, permettant une évaluation directe de la qualité du raisonnement et de la justesse des réponses. Nous définissons l'ensemble de données comme D = {(x, r, y∗ )}, où chaque instance a une seule solution cliniquement fondée soutenue par une trace de raisonnement explicite. Comme résumé dans le tableau 1, CUREMED-BENCH contient 15 774 instances dans 13 langues, y compris des langues peu dotées, élargissant les précédents bancs d'essai qui sont en grande partie à choix multiples et/ou linguistiquement limités.

Vérification humaine et examen éthique. Tous les échantillons sont vérifiés par des locuteurs natifs et des experts médicaux (médecins, étudiants avancés en médecine et candidats au doctorat en sciences infirmières). Les évaluateurs évaluent l’exactitude clinique, la fidélité linguistique et la pertinence culturelle, révisent la terminologie propre à la culture et suppriment les artefacts de traduction ou le contenu médicalement inapproprié. Sur 13 langues, les études utilisateurs rapportent une note moyenne de 4,89/5, soutenant la validité clinique (Tableau 5 de l'annexe). Toutes les procédures ont été approuvées par un comité de révision institutionnel pour les sciences sociales et comportementales et ont suivi les normes de recherche éthique établies. Des détails supplémentaires sont fournis dans l'annexe D.

p04-01.png

Tableau 1 : Comparaison des bancs d'essai du domaine médical.

## 3.2 Initialisation au démarrage à froid par réglage fin supervisé (SFT)

Nous initialisons le raisonnement multilingue avec une étape SFT de démarrage à froid sur de longues trajectoires CoT à alternance codique. Cette étape stabilise le raisonnement multi-étapes dans le modèle de base avant que nous n'introduisions des contraintes de cohérence linguistique plus strictes lors des étapes d'entraînement ultérieures. Étant donné une requête d'entrée x dans la langue cible ℓ, nous construisons une trajectoire de raisonnement multi-étapes qui permet une alternance codique contrôlée dans les étapes intermédiaires (voir la Figure 2 pour un exemple de sous-ensemble en français). Chaque trajectoire contient des étapes de raisonnement r = {r<sub>1</sub>, . . . , r<sub>T</sub> }, où l'étape r<sub>t</sub> peut être écrite dans la langue ℓ<sub>t</sub> ∈ L, suivie d'une réponse finale y∗ écrite dans la langue cible ℓ.

Nous affinons le modèle en maximisant la vraisemblance de la trajectoire de raisonnement et de la réponse finale conditionnée par l'entrée: L<sub>SFT</sub> = − log p<sub>θ</sub>(r, y∗ | x), entraînant le modèle à produire un raisonnement multi-étapes avant de générer la réponse finale. L'alternance codique dans r permet au LLM d'utiliser la langue la plus efficace pour l'inférence intermédiaire tout en gardant la réponse finale en ℓ. Le comportement de raisonnement adaptatif aux langues résultant offre une forte initialisation pour les étapes de RL qui imposent la cohérence linguistique sans dégrader l'exactitude logique.

## 3.3 Conception de la récompense

Nous entraînons CURE-MED avec une récompense pondérée qui favorise la correction clinique, la fidélité linguistique et l'adhérence à un format de sortie structuré. Nous utilisons un modèle de récompense multilingue à source fermée qui performe de manière compétitive sur RewardBench (Lambert et al., 2025). Pour atténuer le biais de juge du même modèle, nous utilisons un modèle distinct pour la vérification LLM comme juge (Verga et al., 2024; Bansal et al., 2023).

Récompense de l'exactitude. Suivant Zheng et al. (2023), nous utilisons GPT-4.1 comme vérificateur pour noter l'équivalence sémantique et clinique entre la sortie du modèle (y) et la réponse de référence (y∗ ). Le vérificateur renvoie un score continu en [0, 1] :

p04-02.png

Nous utilisons la notation par correspondance exacte pour les questions fermées. Pour les questions ouvertes, le vérificateur attribue un crédit partiel lorsque la réponse atteint la conclusion correcte par un raisonnement cliniquement valable, même sous paraphrase (Su et al., 2025), fournissant des signaux d'apprentissage plus fluides.

Récompense de cohérence linguistique. Nous appliquons une stricte fidélité de la langue de sortie en notant si y est entièrement écrit dans la langue de requête ℓ:

p04-03.png

Récompense de format Un analyseur syntaxique vérifie la conformité avec la structure requise (<thinking>, balises <step n> numérotées, et <answer>).

p04-04.png

La récompense composite finale est définie comme suit :

p04-05.png

## 3.4 Apprentissage par renforcement guidé par curriculum GRPO

Après SFT, nous affinons le modèle avec GRPO guidé par le curriculum (Shao et al., 2024; Guo et al., 2025) pour optimiser la politique de raisonnement sous la récompense multilingue axée sur le vérificateur décrite dans la section 3.3.

Conception du curriculum. Nous concevons le curriculum autour de la disponibilité des ressources linguistiques plutôt que de la complexité du problème. Cela est motivé par l'observation que les modèles atteignent une plus grande exactitude de raisonnement dans les langues bien dotées, fournissant des signaux de récompense plus stables au début de l'apprentissage par renforcement. Nous traitons donc les langues comme des tâches de difficulté croissante et progressons de niveaux de ressources élevés → moyens → faibles. En fonction des performances de base, nous définissons trois niveaux : haut (français, japonais, espagnol, vietnamien), moyen (coréen, thaï, turc, bengali) et faible (amharique, yoruba, haoussa, hindi, swahili). Nous commençons GRPO sur les langues bien dotées et étendons progressivement l'entraînement aux niveaux moins bien dotés. Pour réduire l'oubli catastrophique, nous conservons une fraction fixe d'échantillons de la phase précédente lors de l'introduction d'un nouveau niveau. Formellement, la phase de curriculum C<sub>i</sub> tire des échantillons de langues dans le niveau L<sub>i</sub> ∈ {élevé, moyen, faible}.

p05-01.png

Figure 2 : Un exemple du jeu de données multilingue en situation de démarrage à froid montrant un raisonnement par chaîne de pensée en français. Le raisonnement combine des termes cliniques basés sur l'anglais et des expressions en langue locale, reflétant l'alternance codique dans les contextes médicaux.

p05-02.png

Figure 3 : Exemple qualitatif de raisonnement médical espagnol comparant un modèle de référence Qwen2.5-7B-Instruct et CURE-MED-7B. Le modèle de référence produit un raisonnement fluide mais cliniquement défectueux (rouge) et un diagnostic incorrect, tandis que CURE-MED génère une CoT structurée et à alternance codique (bleu) et arrive au diagnostic correct (vert).

Procédure d'entraînement. Tout en suivant les travaux antérieurs (Shao et al., 2024; Guo et al., 2025; Hwang et al., 2025), nous appliquons GRPO sans modifier la règle d'optimisation, l'entraînement a été conçu en phases curriculaires. Lorsque les améliorations de récompense plafonnent au sein d'un niveau, nous élargissons l'échantillonnage pour inclure le niveau suivant tout en mélangeant les données de la phase précédente afin de préserver les capacités antérieures. À la phase i, nous échantillonnons des lots à partir de : D<sub>i</sub> = α D<sub>i−1</sub> + (1 −α) D<sub>Li</sub>, où D<sub>Li</sub> désigne les données du niveau L<sub>i</sub>, D<sub>i−1</sub> désigne les données conservées de la phase i−1, et α=0,85 contrôle le taux de rétention. Ce curriculum conscient de la rétention prend en charge le transfert progressif vers des langues peu dotées tout en maintenant les performances.

## 4 Expériences

Ensuite, nous décrivons la configuration expérimentale, les modèles de référence, les procédures d'entraînement et d'évaluation utilisées pour répondre aux questions de recherche clés : RQ1) CURE-MED améliore-t-il le raisonnement médical multilingue par rapport aux références ajustées par instructions et leurs variantes de base ? RQ2) Quel est le compromis de performance entre la fidélité linguistique et l'exactitude du raisonnement médical ? RQ3) Comment l'apprentissage guidé par le curriculum affecte-t-il la performance à toutes les échelles de modèles? RQ4) CURE-MED généralise-t-il aux questions médicales et aux langues non vues dans le cadre d'une évaluation hors distribution ?

## 4.1 Configuration expérimentale

Données et partitions. Toutes les expériences sont menées sur CUREMED-BENCH, où l'ensemble de données est divisé en 80% d'entraînement et 20% de test. L'ensemble d'entraînement est ensuite divisé en 80 % pour l'ajustement fin supervisé et 20 % pour l'ajustement fin par renforcement. Les procédures de construction et de filtrage des ensembles de données sont décrites à la section 3.

Modèles de référence. Nous évaluons CURE-MED par rapport à 28 modèles de référence comprenant i) des modèles à usage général, incluant Qwen 2.5-Instruct (Yang et al., 2024), LLaMA (Dubey et al., 2024), Gemma (Team et al., 2024), Mistral (Jiang et al., 2023), Apollo2 (Zheng et al., 2024), et Ministral (Team, 2024) ; et ii) des modèles spécifiques au domaine médical, incluant MedAlpaca (Han et al., 2025), Meditron (Chen et al., 2023b), UltraMedical (Zhang et al., 2024), HuatuoGPT (Zhang et al.), OpenBioLLM (Labs, 2024), BioMistral (Labrak et al., 2024), et MMed-LLaMA (Qiu et al., 2024). Tous les modèles sont évalués dans un cadre zero-shot à travers trois exécutions indépendantes.

Entraînement et évaluation des modèles. Nous utilisons les modèles Qwen-2.5-{1.5B,3B,7B,14B,32B} en tant que backbones. L'entraînement est effectué sur huit GPU NVIDIA A100 en deux étapes : i) SFT sur le jeu de données à commutation froide à plusieurs étapes pour trois époques et ii) ajustement fin du curriculum en fonction des ressources linguistiques avec GRPO. Le renforcement progresse des langues à ressources élevées aux langues à faibles ressources, conservant 85% des données des stades antérieurs pour atténuer l’oubli catastrophique. Voir l’annexe C.1 pour plus de détails sur notre définition des langues à ressources élevées/faibles et les critères utilisés pour assigner les langues à chaque groupe.

p06-01.png

Tableau 2 : Résultats moyens sur 13 langues pour 28 modèles de référence et CURE-MED. On observe que les modèles CURE-MED surpassent les modèles à chaque échelle de paramètres. La cohérence désigne la cohérence linguistique et l'exactitude désigne l'exactitude logique. Les meilleurs résultats globaux sont en gras, les meilleures références sont soulignées.

Suivant Chen et al. (2024), nous évaluons sur l'ensemble de test réservé en utilisant un cadre LLM comme juge, avec GPT-4o utilisé pour faire correspondre chaque sortie du modèle à la réponse connue de vérité terrain. Nous évaluons l'exactitude logique (LA), définie comme l'exactitude clinique de la réponse finale, et la cohérence linguistique (LC), définie comme le fait que la réponse finale soit produite dans la langue cible correspondante de la question. La Figure 3 fournit un exemple représentatif en espagnol, illustrant comment le renforcement guidé par un curriculum améliore l'exactitude tout en maintenant la cohérence linguistique par rapport à une référence fluide mais incorrecte. Voir l'Appendice B pour des détails de mise en œuvre supplémentaires.

## 5 Résultats

Ici, nous rapportons les résultats qui répondent aux questions RQ1 à RQ4 de la section 4. Nous comparons CURE-MED à des références ajustées par instructions et analysons les compromis langage-raisonnement, l'évolution sous renforcement guidé par un curriculum, et la généralisation hors distribution.

RQ1) CURE-MED surpasse les modèles de référence. Le tableau 2 compare CURE-MED à trois familles de références : les LLM ajustés par instructions à usage général, les modèles ajustés par instructions pour le domaine médical et les LLM spécialisés en médecine. À travers les échelles, CURE-MED améliore à la fois l'exactitude logique et la cohérence de la langue cible. À ≤3B, les références montrent une faible correction et des violations fréquentes de la langue; tandis que CURE-MED atteint 42,93% de correction logique et 74,28% de cohérence (3B). À 7–9B, CURE-MED s'améliore par rapport à la meilleure référence en correction logique (54,35 % vs. 46,86 %) tout en maintenant une cohérence de 85,21 %. À ≥14B, CURE-MED reste le meilleur, atteignant 70,04% de correction logique et 94,96% de cohérence. Notamment, notre modèle 32B est compétitif par rapport aux systèmes à code source fermé et surpasse plusieurs modèles propriétaires sur CUREMED-BENCH (voir les annexes E.3, E.4 et les tableaux 8, 9 et 10).

RQ2) CURE-MED obtient de meilleurs compromis entre le langage et le raisonnement. Figure. La figure 4 montre que, bien que les références présentent un compromis faible entre la cohérence linguistique et la justesse logique, CURE-MED déplace ce compromis vers le coin supérieur droit, soulignant que CURE-MED améliore le raisonnement médical sans sacrifier la fidélité à la langue cible, abordant ainsi un mode de défaillance clé des systèmes médicaux multilingues antérieurs. Nous observons que CURE-MED-1.5B surpasse plusieurs modèles de référence allant de 7B à 70B et que notre modèle CURE-MED-32B surpasse tous les 28 modèles de référence.

RQ3) Tendances de mise à l'échelle de CURE-MED. La figure 5 montre que CURE-MED augmente en douceur la cohérence linguistique (57,6%@1,5B → 95,0%@32B) et la correction logique (28,3%→70,0%). En comparaison, les références ajustées par instructions ne présentent que des gains modestes en cohérence linguistique à mesure que l'échelle augmente, restant peu fiables même à plus grande échelle. Tableaux 6-7 dans l'annexe. E rapporte des résultats par langue, montrant que CURE-MED améliore constamment les performances à travers les langues et évolue efficacement à différentes échelles. Ces tendances indiquent que le renforcement guidé par le curriculum modifie fondamentalement le comportement de mise à l’échelle en associant l’optimisation du raisonnement à la fidélité du langage.

RQ4) Généralisation interlingue hors distribution. Nous évaluons le transfert vers des bancs d'essai médicaux réservés : MMedBench (Qiu et al., 2024), MedExpQA (Alonso et al., 2024) et MedQA (Jin et al., 2021). Sur les trois bancs d'essai, CURE-MED améliore l'exactitude par rapport aux backbones Qwen2.5 dans la majorité des configurations langue–échelle, avec les gains les plus marqués pour les modèles plus petits. Sur MMedBench (Tableau 4), le backbone de 1.5B augmente de 6.00→24.00 et de 20.00→57.50 sur les langues représentatives, démontrant un fort transfert sous une capacité limitée. MedExpQA (Tableau 11) montre un bond similaire important à 1.5B, passant de 1.40→44.80, tandis que MedQA (Tableau 12) s'améliore de 21.00→59.50 à 1.5B sur les variantes chinoises. Ces gains persistent à plus grande échelle, indiquant que le RL guidé par un curriculum se transfère au-delà de l'entraînement intra-domaine à des questions non vues et des variantes linguistiques.

p07-01.png

Figure 4 : Performance de compromis entre la cohérence linguistique et l'exactitude logique des modèles de raisonnement médical multilingue, où chaque point représente une instance de modèle avec la taille des bulles reflétant l'échelle du modèle. Les modèles de référence et CURE-MED sont représentés par ● et ⋆, respectivement. CURE-MED déplace la performance vers le haut à droite, indiquant des gains constants en cohérence linguistique et en exactitude logique.

## 6 Étude d'ablation

Ici, nous supprimons les composants clés de CURE-MED et mesurons leur impact sur l'exactitude logique. Nous évaluons également la robustesse en testant CURE-MED sur plusieurs bancs d'essai multilingues de QA médical et des références solides de LLM dans le domaine médical.

p07-02.png

Figure 5 : Comparaison des performances de CURE-MED et du modèle de base dans les variantes de Qwen2.5-Instruct en matière de cohérence linguistique (en haut) et d’exactitude logique (en bas). Notre méthode (ligne rouge continue) surpasse constamment le modèle de base (ligne bleue pointillée). Les écarts de performance s’élargissent à des échelles de modèle plus grandes, ce qui souligne l’efficacité de CURE-MED pour le raisonnement médical multilingue.

Effet de l'ajustement fin supervisé en code-switching. Nous isolons l'effet de la supervision en alternance codique pendant le SFT en contrastant le modèle de base, le SFT naïf entraîné sur des données multilingues à long CoT, et le SFT CURE-MED sans apprentissage par renforcement. L'ajustement par instructions naïf donne de petites améliorations parfois instables : la cohérence linguistique passe de 8,39 % → 13,07 % à 3B, mais l'exactitude logique diminue de 10,83 % → 9,50 %, indiquant que l'ajustement par instructions multilingue ne renforce pas de manière cohérente le raisonnement médical comme le montre le Tableau 3. En revanche, le SFT avec alternance codique dans CURE-MED produit des gains importants et cohérents à travers les échelles de modèle. À 1,5B, la cohérence linguistique augmente de 3,84 % → 53,67 % et l'exactitude logique de 6,20 % → 22,97 %. Ces améliorations persistent à mesure que l'échelle augmente, atteignant 90,29 % de cohérence linguistique et 66,34 % d'exactitude logique à 32B. En résumé, les résultats montrent que l'alternance codique structurée pendant la SFT entraîne les gains les plus importants, tandis que la SFT multilingue naïve reste insuffisante pour un raisonnement médical multilingue fiable.

p08-01.png

Tableau 3 : Étude d'ablation de CURE-MED. Les résultats sont moyennés sur trois exécutions et rapportés comme moyenne ± écart-type et les colonnes vertes désignent les variantes de CURE-MED.

p08-02.png

Tableau 4 : Exactitude hors distribution sur MMedBench. CURE-MED améliore les performances de raisonnement pour toutes les tailles de modèles, montrant une forte généralisation interlingue à des questions médicales et des langues non vues. Voir les tableaux 11-12 pour les résultats sur les jeux de données MedExpQA et MedQA.

Effet de l'apprentissage par renforcement guidé par curriculum GRPO. Nous évaluons si le RL ajoute de la valeur au-delà du SFT en comparant le RFT naïf à une étape basé sur GRPO contre le RL sensible au curriculum et aux ressources linguistiques utilisé dans CURE-MED, avec des résultats résumés dans le tableau 3. Naïve RFT donne des gains limités et inégaux, en particulier à plus petite échelle, ce qui suggère que les signaux de renforcement uniformes ne façonnent pas systématiquement le comportement multilingue. En revanche, CURE-MED applique RL après SFT à alternance codique et offre des améliorations fiables à la fois de cohérence linguistique et d'exactitude logique dans toutes les tailles de modèle. Ces résultats montrent que le curriculum et le RL conscient des ressources stabilisent l’optimisation et renforcent le raisonnement médical multilingue au-delà du GRPO naïf.

CURE-MED vs. références LLM médicales à travers les bancs d'essai. Nous évaluons CURE-MED par rapport à de solides références LLM dans le domaine médical à travers quatre bancs d'essai médicaux multilingues (voir Fig. 6). CURE-MED reste cohérent, avec CURE-MED-32B atteignant la meilleure performance sur CUREMED-BENCH (70,04%) et MMed-Bench (79,57%), et reste compétitif sur MedQA et MedExpQA, où HuatuoGPT-70B mène de justesse. CURE-MED-14B fournit également des résultats solides dans tous les bancs d'essai, tandis que d'autres références médicales accusent un retard plus marqué, soulignant la robustesse de CURE-MED dans divers contextes d'évaluation.

## 7 Conclusion

Nous présentons CUREMED-BENCH, un banc d'essai multilingue de raisonnement médical de questions ouvertes avec des traces de raisonnement explicites et une seule réponse vérifiable dans 13 langues, y compris dans des contextes peu dotés. En utilisant CUREMED-BENCH, nous proposons CURE-MED, qui combine l'initialisation par alternance codique à froid, l'ajustement fin supervisé structuré et le curriculum-RL conscient des ressources linguistiques pour améliorer le raisonnement tout en préservant la fidélité à la langue cible. À travers les langues, les jeux de données et les échelles de modèle, CURE-MED améliore la correction logique et la cohérence linguistique par rapport à des références solides ; les ablations montrent que les étapes supervisées et RL fournissent des gains complémentaires pour un raisonnement multilingue stable.

p09-10.png

Figure 6 : CURE-MED vs. les références des LLM médicaux à travers quatre bancs d'essai multilingues de QA médical. Les résultats montrent l'exactitude logique, soulignant la cohérence de CURE-MED dans divers contextes d'évaluation.

## 8 Limites

CUREMED-BENCH est limité par la disponibilité de matériel source cliniquement fiable dans toutes les langues, ce qui limite la couverture et peut créer une difficulté inégale entre les milieux riches et pauvres en ressources. Notre banc d'essai cible les questions ouvertes avec une seule réponse vérifiable et ne saisit donc pas les trajectoires de soins longitudinaux, la prise de décision multi-visites ou les preuves cliniques multimodales. De plus, certaines parties de notre pipeline s'appuient sur des modèles basés sur des API (par exemple, pour la génération et/ou la vérification), qui peuvent être coûteux et nuire à la reproductibilité pour certains chercheurs ; une direction pratique consiste à remplacer ces composants par des modèles open source plus petits entraînés pour les mêmes rôles et à publier les invites, le code et les alternatives de vérification pour réduire la dépendance aux API payantes. Les travaux futurs élargiront la couverture linguistique, élargiront les contextes et les modalités cliniques et réduiront davantage la dépendance aux API propriétaires.

## 9 Considérations éthiques

Ce travail soutient l'évaluation et l'entraînement de systèmes de raisonnement médical multilingues en mesurant l'exactitude du raisonnement et la fidélité de la langue cible dans diverses langues. CUREMED-BENCH est dérivé de sources cliniquement organisées et accessibles au public et ne contient aucun dossier de patient ni aucune information personnellement identifiable. Les locuteurs natifs et les experts médicaux ont examiné tous les échantillons pour déterminer leur exactitude clinique, leur fidélité linguistique et leur pertinence culturelle dans le cadre des procédures approuvées par le comité d'éthique, et nous rapportons les résultats par langue pour faire ressortir les différences de fiabilité entre les niveaux de ressources.

## 10 Remerciements

Nous tenons à remercier tous les réviseurs anonymes de ACL pour leurs précieux commentaires. C.A. est soutenu, en partie, par des subventions de Capital One, de l'Institut LaCross pour l'IA éthique dans les affaires, de l'UVA Environmental Institute, du programme de recherche OpenAI, de la bourse de recherche Tinker de Thinking Machine et de Cohere. Les opinions exprimées sont celles des auteurs et ne reflètent pas la politique officielle ni la position des agences de financement.

## Notes

* Contribution égale

† Auteur correspondant: 

## Références

Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, and 1 others. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

Iñigo Alonso, Maite Oronoz, and Rodrigo Agerri. 2024. Medexpqa: Multilingual benchmarking of large language models for medical question answering. Artificial intelligence in medicine, 155:102938.

Julia Amann, Alessandro Blasimme, Effy Vayena, Dietmar Frey, Vince I Madai, and Precise4Q Consortium. 2020. Explainability for artificial intelligence in healthcare: a multidisciplinary perspective. BMC medical informatics and decision making, 20(1):310.

Jose F Arocha, Dongwen Wang, and Vimla L Patel. 2005. Identifying reasoning strategies in medical decision making: a methodological guide. Journal of biomedical informatics, 38(2):154–171.

Hritik Bansal, John Dang, and Aditya Grover. 2023. Peering through preferences: Unraveling feedback acquisition for aligning large language models. arXiv preprint arXiv:2308.15812.

Samuel Cahyawijaya, Holy Lovenia, and Pascale Fung. 2024. Llms are few-shot in-context low-resource language learners. arXiv preprint arXiv:2403.16512.

Hanjie Chen, Zhouxiang Fang, Yash Singla, and Mark Dredze. 2025. Benchmarking large language models on answering and explaining challenging medical questions. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 3563–3599.

Junying Chen, Zhenyang Cai, Ke Ji, Xidong Wang, Wanlong Liu, Rongsheng Wang, Jianye Hou, and Benyou Wang. 2024. Huatuogpt-o1, towards medical complex reasoning with llms. arXiv preprint arXiv:2412.18925.

Nuo Chen, Zinan Zheng, Ning Wu, Ming Gong, Dongmei Zhang, and Jia Li. 2023a. Breaking language barriers in multilingual mathematical reasoning: Insights and observations. arXiv preprint arXiv:2310.20246.

Zeming Chen, Alejandro Hernández Cano, Angelika Romanou, Antoine Bonnet, Kyle Matoba, Francesco Salvi, Matteo Pagliardini, Simin Fan, Andreas Köpf, Amirkeivan Mohtashami, and 1 others. 2023b. Meditron-70b: Scaling medical pretraining for large language models. arXiv preprint arXiv:2311.16079.

Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Amy Yang, Angela Fan, and 1 others. 2024. The llama 3 herd of models. arXiv e-prints, pages arXiv–2407.

Yubin Ge, Devamanyu Hazarika, Yang Liu, and Mahdi Namazifar. 2023. Supervised fine-tuning of large language models on human demonstrations through the lens of memorization.

Soumya Suvra Ghosal, Vaibhav Singh, Akash Ghosh, Soumyabrata Pal, Subhadip Baidya, Sriparna Saha, and Dinesh Manocha. 2025. Relic: Enhancing reward model generalization for low-resource indic languages with few-shot examples. arXiv preprint arXiv:2506.16502.

Akash Ghosh, Arkadeep Acharya, Raghav Jain, Sriparna Saha, Aman Chadha, and Setu Sinha. 2024a. Clipsyntel: clip and llm synergy for multimodal question summarization in healthcare. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 38, pages 22031–22039.

Akash Ghosh, Arkadeep Acharya, Prince Jha, Sriparna Saha, Aniket Gaudgaul, Rajdeep Majumdar, Aman Chadha, Raghav Jain, Setu Sinha, and Shivani Agarwal. 2024b. Medsumm: A multimodal approach to summarizing code-mixed hindi-english clinical queries. In European Conference on Information Retrieval, pages 106–120. Springer.

Akash Ghosh, Arkadeep Acharya, Sriparna Saha, Gaurav Pandey, Dinesh Raghu, and Setu Sinha. 2024c. Healthalignsumm: Utilizing alignment for multimodal summarization of code-mixed healthcare dialogues. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 11546–11560.

Akash Ghosh, Tajamul Ashraf, Rishu Kumar Singh, Numan Saeed, Sriparna Saha, Xiuying Chen, and Salman Khan. 2026. Carepilot: A multi-agent framework for long-horizon computer task automation in healthcare. arXiv preprint arXiv:2603.24157.

Akash Ghosh, Debayan Datta, Sriparna Saha, and Chirag Agarwal. 2025a. The multilingual mind: A survey of multilingual reasoning in language models. arXiv preprint arXiv:2502.09457.

Akash Ghosh, Srivarshinee Sridhar, Raghav Kaushik Ravi, Muhsin Muhsin, Sriparna Saha, and Chirag Agarwal. 2025b. Clinic: Evaluating multilingual trustworthiness in language models for healthcare. arXiv preprint arXiv:2512.11437.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, and 1 others. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Daya Guo, Dejian Yang, Haowei Zhang, Junxiao Song, Ruoyu Zhang, Runxin Xu, Qihao Zhu, Shirong Ma, Peiyi Wang, Xiao Bi, and 1 others. 2025. Deepseek-r1: Incentivizing reasoning capability in llms via reinforcement learning. arXiv preprint arXiv:2501.12948.

Quan Guo, Shuai Cao, and Zhang Yi. 2022. A medical question answering system using large language models and knowledge graphs. International Journal of Intelligent Systems, 37(11):8548–8564.

Katharina Hämmerl, Björn Deiseroth, Patrick Schramowski, Jindřich Libovickỳ, Constantin A Rothkopf, Alexander Fraser, and Kristian Kersting. 2022. Speaking multiple languages affects the moral bias of language models. arXiv preprint arXiv:2211.07733.

Tianyu Han, Lisa C. Adams, Jens-Michalis Papaioannou, Paul Grundmann, Tom Oberhauser, Alexei Figueroa, Alexander Löser, Daniel Truhn, and Keno K. Bressem. 2025. Medalpaca – an open-source collection of medical conversational ai models and training data. Preprint, arXiv:2304.08247.

Jie Huang and Kevin Chen-Chuan Chang. 2022. Towards reasoning in large language models: A survey. arXiv preprint arXiv:2212.10403.

Zhen Huang, Haoyang Zou, Xuefeng Li, Yixiu Liu, Yuxiang Zheng, Ethan Chern, Shijie Xia, Yiwei Qin, Weizhe Yuan, and Pengfei Liu. 2024. O1 replication journey–part 2: Surpassing o1-preview through simple distillation, big progress or bitter lesson? arXiv preprint arXiv:2411.16489.

Jaedong Hwang, Kumar Tanmay, Seok-Jin Lee, Ayush Agrawal, Hamid Palangi, Kumar Ayush, Ila Fiete, and Paul Pu Liang. 2025. Learn globally, speak locally: Bridging the gaps in multilingual reasoning. arXiv preprint arXiv:2507.05418.

Aaron Jaech, Adam Kalai, Adam Lerer, Adam Richardson, Ahmed El-Kishky, Aiden Low, Alec Helyar, Aleksander Madry, Alex Beutel, Alex Carney, and 1 others. 2024. Openai o1 system card. arXiv preprint arXiv:2412.16720.

Albert Q. Jiang, Alexandre Sablayrolles, Arthur Mensch, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Florian Bressand, Gianna Lengyel, Guillaume Lample, Lucile Saulnier, Lélio Renard Lavaud, Marie-Anne Lachaux, Pierre Stock, Teven Le Scao, Thibaut Lavril, Thomas Wang, Timothée Lacroix, and William El Sayed. 2023. Mistral 7b. Preprint, arXiv:2310.06825.

Di Jin, Eileen Pan, Nassim Oufattole, Wei-Hung Weng, Hanyi Fang, and Peter Szolovits. 2021. What disease does this patient have? a large-scale open domain question answering dataset from medical exams. Applied Sciences, 11(14):6421.

Takeshi Kojima, Shixiang Shane Gu, Machel Reid, Yutaka Matsuo, and Yusuke Iwasawa. 2022. Large language models are zero-shot reasoners. Advances in neural information processing systems, 35:22199–22213.

Yanis Labrak, Adrien Bazoge, Emmanuel Morin, PierreAntoine Gourraud, Mickael Rouvier, and Richard Dufour. 2024. Biomistral: A collection of open-source pretrained large language models for medical domains. Preprint, arXiv:2402.10373.

Saama AI Labs. 2024. Openbiollm: Llama3based biomedical large language model. https://huggingface.co/aaditya/Llama3-OpenBioLLM-70B. Model card. Paper in preparation.

Nathan Lambert, Valentina Pyatkin, Jacob Morrison, Lester James Validad Miranda, Bill Yuchen Lin, Khyathi Chandu, Nouha Dziri, Sachin Kumar, Tom Zick, Yejin Choi, and 1 others. 2025. Rewardbench: Evaluating reward models for language modeling. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 1755–1797.

Yujia Li, David Choi, Junyoung Chung, Nate Kushman, Julian Schrittwieser, Rémi Leblond, Tom Eccles, James Keeling, Felix Gimeno, Agustin Dal Lago, and 1 others. 2022. Competition-level code generation with alphacode. Science, 378(6624):1092–1097.

Valentin Liévin, Christoffer Egeberg Hother, Andreas Geert Motzfeldt, and Ole Winther. 2024. Can large language models reason about medical questions? Patterns, 5(3).

Aixin Liu, Bei Feng, Bing Xue, Bingxuan Wang, Bochao Wu, Chengda Lu, Chenggang Zhao, Chengqi Deng, Chenyu Zhang, Chong Ruan, and 1 others. 2024a. Deepseek-v3 technical report. arXiv preprint arXiv:2412.19437.

Lei Liu, Xiaoyan Yang, Junchi Lei, Yue Shen, Jian Wang, Peng Wei, Zhixuan Chu, Zhan Qin, and Kui Ren. 2024b. A survey on medical large language models: Technology, application, trustworthiness, and future directions. arXiv preprint arXiv:2406.03712.

Trung Quoc Luong, Xinbo Zhang, Zhanming Jie, Peng Sun, Xiaoran Jin, and Hang Li. 2024. Reft: Reasoning with reinforced fine-tuning. arXiv preprint arXiv:2401.08967.

Farah Magrabi, Elske Ammenwerth, Jytte Brender McNair, Nicolet F De Keizer, Hannele Hyppönen, Pirkko Nykänen, Michael Rigby, Philip J Scott, Tuulikki Vehko, Zoie Shui-Yee Wong, and 1 others. 2019. Artificial intelligence in clinical decision support: challenges for evaluating ai and practical implications. Yearbook of medical informatics, 28(01):128–134.

Arijit Maji, Raghvendra Kumar, Akash Ghosh, Nemil Shah, Abhilekh Borah, Vanshika Shah, Nishant Mishra, Sriparna Saha, and 1 others. 2025. Drishtikon: A multimodal multilingual benchmark for testing language models' understanding on indian culture. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 1289–1313.

Xuan-Phi Nguyen, Sharifah Mahani Aljunied, Shafiq Joty, and Lidong Bing. 2023. Democratizing llms for low-resource languages by leveraging their english dominant abilities with linguistically-diverse prompts. arXiv preprint arXiv:2306.11372.

Harsha Nori, Nicholas King, Scott Mayer McKinney, Dean Carignan, and Eric Horvitz. 2023. Capabilities of gpt-4 on medical challenge problems. arXiv preprint arXiv:2303.13375.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, and 1 others. 2022. Training language models to follow instructions with human feedback. Advances in neural information processing systems, 35:27730–27744.

Aaron Parisi, Yao Zhao, and Noah Fiedel. 2022. Talm: Tool augmented language models. arXiv preprint arXiv:2205.12255.

Vimla L Patel, José F Arocha, and Jiajie Zhang. 2005. Thinking and reasoning in medicine. The Cambridge handbook of thinking and reasoning, 14:727–750.

Pengcheng Qiu, Chaoyi Wu, Xiaoman Zhang, Weixiong Lin, Haicheng Wang, Ya Zhang, Yanfeng Wang, and Weidi Xie. 2024. Towards building multilingual language model for medicine. Nature Communications, 15(1):8384.

Timo Schick, Jane Dwivedi-Yu, Roberto Dessì, Roberta Raileanu, Maria Lomeli, Eric Hambro, Luke Zettlemoyer, Nicola Cancedda, and Thomas Scialom. 2023. Toolformer: Language models can teach themselves to use tools. Advances in Neural Information Processing Systems, 36:68539–68551.

Samuel Schmidgall, Carl Harris, Ime Essien, Daniel Olshvang, Tawsifur Rahman, Ji Woong Kim, Rojin Ziaei, Jason Eshraghian, Peter Abadir, and Rama Chellappa. 2024. Addressing cognitive bias in medical language models. arXiv preprint arXiv:2402.08113.

Zhihong Shao, Peiyi Wang, Qihao Zhu, Runxin Xu, Junxiao Song, Xiao Bi, Haowei Zhang, Mingchuan Zhang, YK Li, Yang Wu, and 1 others. 2024. Deepseekmath: Pushing the limits of mathematical reasoning in open language models. arXiv preprint arXiv:2402.03300.

Shuaijie She, Wei Zou, Shujian Huang, Wenhao Zhu, Xiang Liu, Xiang Geng, and Jiajun Chen. 2024. Mapo: Advancing multilingual reasoning through multilingual alignment-as-preference optimization. arXiv preprint arXiv:2401.06838.

Zhang Shengyu, Dong Linfeng, Li Xiaoya, Zhang Sen, Sun Xiaofei, Wang Shuhe, Li Jiwei, Runyi Hu, Zhang Tianwei, Fei Wu, and 1 others. 2023. Instruction tuning for large language models: A survey. arXiv preprint arXiv:2308.10792.

Freda Shi, Mirac Suzgun, Markus Freitag, Xuezhi Wang, Suraj Srivats, Soroush Vosoughi, Hyung Won Chung, Yi Tay, Sebastian Ruder, Denny Zhou, and 1 others. 2022. Language models are multilingual chain-of-thought reasoners. arXiv preprint arXiv:2210.03057.

Punit Kumar Singh, Nishant Kumar, Akash Ghosh, Kunal Pasad, Khushi Soni, Manisha Jaishwal, Sriparna Saha, Syukron Abu Ishaq Alfarozi, Asres Temam Abagissa, Kitsuchart Pasupa, and 1 others. 2025. Let's play across cultures: A large multilingual, multicultural benchmark for assessing language models' understanding of sports. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 15205–15252.

Karan Singhal, Tao Tu, Juraj Gottweis, Rory Sayres, Ellery Wulczyn, Mohamed Amin, Le Hou, Kevin Clark, Stephen R Pfohl, Heather Cole-Lewis, and 1 others. 2025. Toward expert-level medical question answering with large language models. Nature Medicine, 31(3):943–950.

William W Stead. 2018. Clinical implications and challenges of artificial intelligence and deep learning. Jama, 320(11):1107–1108.

Yi Su, Dian Yu, Linfeng Song, Juntao Li, Haitao Mi, Zhaopeng Tu, Min Zhang, and Dong Yu. 2025. Crossing the reward bridge: Expanding rl with verifiable rewards across diverse domains. arXiv preprint arXiv:2503.23829.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B Hashimoto. 2023. Stanford alpaca: An instruction-following llama model.

Gemma Team, Morgane Riviere, Shreya Pathak, Pier Giuseppe Sessa, Cassidy Hardin, Surya Bhupatiraju, Léonard Hussenot, Thomas Mesnard, Bobak Shahriari, Alexandre Ramé, and 1 others. 2024. Gemma 2: Improving open language models at a practical size. arXiv preprint arXiv:2408.00118.

Mistral AI Team. 2024. Un ministral, des ministraux. Accessed: 2025-12-24.

Pat Verga, Sebastian Hofstatter, Sophia Althammer, Yixuan Su, Aleksandra Piktus, Arkady Arkhangorodsky, Minjie Xu, Naomi White, and Patrick Lewis. 2024. Replacing judges with juries: Evaluating llm generations with a panel of diverse models. arXiv preprint arXiv:2404.18796.

Yizhong Wang, Swaroop Mishra, Pegah Alipoormolabashi, Yeganeh Kordi, Amirreza Mirzaei, Anjana Arunkumar, Arjun Ashok, Arut Selvan Dhanasekaran, Atharva Naik, David Stap, and 1 others. 2022. Super-naturalinstructions: Generalization via declarative instructions on 1600+ nlp tasks. arXiv preprint arXiv:2204.07705.

Jason Wei, Xuezhi Wang, Dale Schuurmans, Maarten Bosma, Fei Xia, Ed Chi, Quoc V Le, Denny Zhou, and 1 others. 2022. Chain-of-thought prompting elicits reasoning in large language models. Advances in neural information processing systems, 35:24824–24837.

Jin Xu, Zhifang Guo, Jinzheng He, Hangrui Hu, Ting He, Shuai Bai, Keqin Chen, Jialin Wang, Yang Fan, Kai Dang, and 1 others. 2025. Qwen2. 5-omni technical report. arXiv preprint arXiv:2503.20215.

An Yang, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chengyuan Li, Dayiheng Liu, Fei Huang, Haoran Wei, Huan Lin, Jian Yang, Jianhong Tu, Jianwei Zhang, Jianxin Yang, Jiaxi Yang, Jingren Zhou, Junyang Lin, Kai Dang, and 22 others. 2024. Qwen2.5 technical report. arXiv preprint arXiv:2412.15115.

Yixin Ye, Zhen Huang, Yang Xiao, Ethan Chern, Shijie Xia, and Pengfei Liu. 2025. Limo: Less is more for reasoning. arXiv preprint arXiv:2502.03387.

Haneul Yoo, Cheonbok Park, Sangdoo Yun, Alice Oh, and Hwaran Lee. 2024. Code-switching curriculum learning for multilingual transfer in llms. arXiv preprint arXiv:2411.02460.

H Zhang, J Chen, F Jiang, F Yu, Z Chen, J Li, G Chen, X Wu, Z Zhang, Q Xiao, and 1 others. Huatuogpt, towards taming language model to be a doctor. arxiv (2023). arXiv preprint arXiv:2305.15075.

Kaiyan Zhang, Sihang Zeng, Ermo Hua, Ning Ding, Zhang-Ren Chen, Zhiyuan Ma, Haoxin Li, Ganqu Cui, Biqing Qi, Xuekai Zhu, and 1 others. 2024. Ultramedical: Building specialized generalists in biomedicine. Advances in Neural Information Processing Systems, 37:26045–26081.

Guorui Zheng, Xidong Wang, Juhao Liang, Nuo Chen, Yuping Zheng, and Benyou Wang. 2024. Efficiently democratizing medical llms for 50 languages via a mixture of language family experts. Preprint, arXiv:2410.10626.

Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric Xing, and 1 others. 2023. Judging llm-as-a-judge with mt-bench and chatbot arena. Advances in neural information processing systems, 36:46595–46623.

Chunting Zhou, Pengfei Liu, Puxin Xu, Srinivasan Iyer, Jiao Sun, Yuning Mao, Xuezhe Ma, Avia Efrat, Ping Yu, Lili Yu, and 1 others. 2023. Lima: Less is more for alignment. Advances in Neural Information Processing Systems, 36:55006–55021.

## Partie I Annexe

## Table des matières

p13-01.png

## A. Protocole de vérification LLM comme juge

Inspiré par (Chen et al., 2024), nous employons un cadre LLM comme juge pour évaluer automatiquement la justesse des réponses générées par le modèle. Dans cette configuration, GPT-4o agit en tant que vérificateur qui compare la prédiction d'un modèle à une réponse de référence et détermine si la réponse est logiquement correcte et linguistiquement valide. Le vérificateur produit une décision binaire, retournant True lorsque la réponse s'aligne avec la référence et False sinon. La Fig. 7 montre l'invite exacte utilisée pour la vérification.

p13-02.png

Figure 7 : Invite utilisée pour la vérification LLM comme juge.

## B Protocoles d'entraînement et de vérification

Cette section documente les invites, les procédures de vérification des récompenses et les hyperparamètres d'entraînement utilisés pour le réglage fin supervisé et de renforcement. Ensemble, ces composants définissent les signaux d'optimisation et la supervision structurée sous-jacente au cadre proposé.

## B.1 Vérification et pondération de la récompense

Nous concevons une récompense composite qui applique conjointement l’exactitude clinique, la fidélité linguistique et la conformité au format de sortie. La récompense finale est définie comme

R = 0.65×R<sub>accuracy</sub>+0.30×R<sub>language</sub>+0.05×R<sub>format</sub>.

Cette pondération privilégie la correction médicale tout en pénalisant explicitement la dérive linguistique et les violations de format.

## B.2 Modèles et invites de vérification

La justesse et les récompenses linguistiques sont évaluées à l'aide de gpt-4.1 avec température=0.0 et max_tokens=10. Pour chaque invite, nous générons 16 réponses candidates pour estimer les signaux de récompense stables.

## B.3 Vérificateur d'exactitude.

p14-01.png

## B.3.1 Invite du vérificateur de cohérence linguistique

p14-02.png

## B.3.2 Récompense de format

Nous appliquons une vérification déterministe basée sur des règles nécessitant exactement un bloc <thinking> et un bloc <answer>, implémentée en utilisant des expressions régulières avec re.DOTALL. Cette contrainte assure une structure cohérente lors de l'apprentissage par renforcement.

## B.4 Hyperparamètres d'entraînement

Configuration du calcul et de la reproductibilité. Toutes les expériences ont été réalisées sur un seul nœud équipé de 8× NVIDIA A100 GPUs (80GB chacun). Nous avons utilisé un entraînement distribué via DeepSpeed ZeRO-3 sur 8 GPUs. La pile logicielle était PyTorch 2.1, Transformers 4.40, DeepSpeed 0.14, et CUDA 12.1. Pour la reproductibilité, nous rapportons les résultats sur 3 tirages indépendants et fixons la graine aléatoire à 42.

Budget de calcul. Le temps réel d'entraînement était d'environ 6 à 12 heures pour l'ajustement fin supervisé et de 10 à 20 heures pour l'ajustement fin par renforcement basé sur GRPO, ce qui correspond à environ 130 à 250 heures GPU au total.

## B.4.1 Réglage fin supervisé (SFT).

Optimiseur : AdamW (β1 = 0.9, β2 = 0.999)

Taux d'apprentissage : 1 × 10<sup>−5</sup> (planificateur cosinus, rapport d'échauffement 0.1)

Époques: 3

Taille de lot effective : 32

Longueur maximale de séquence: 4096

Précision : bf16

Optimisation distribuée: DeepSpeed ZeRO-3 (nœud unique, 8 GPU) avec point de contrôle de gradient

## B.5 Invites SFT et RFT.

Comme le montre la Figure 8, nous adoptons le modèle d'instruction et de formatage de Hwang et al. (2025) avec des modifications mineures pour notre configuration de raisonnement médical multilingue. Nous utilisons la même structure d'invite pour l'ajustement fin supervisé (SFT) et l'ajustement fin par renforcement (RFT) ; la seule différence réside dans l'objectif d'entraînement, pas dans le texte de l'invite.

p14-03.png

Figure 8 : Modèle de prompt SFT et RFT utilisé pour le raisonnement médical multilingue.

## B.5.1 Ajustement fin par renforcement (RFT).

Algorithme: GRPO

Taux d'apprentissage : 1 × 10<sup>−6</sup> (planificateur cosinus, rapport d'échauffement 0.1)

Décroissance des poids : 0.1

Taille de lot effective : 16

Générations par invite : 16

Nombre maximum d'étapes d'entraînement: 500

Longueur maximale d'invite / de complétion : 1024 / 1024

Optimisation distribuée: DeepSpeed ZeRO-3 (nœud unique, 8 GPU)

## C Détails de l'ensemble de données

Cette annexe caractérise la composition linguistique de CUREMED-BENCH. La figure 9 montre la distribution des instances par langue, avec le français contribuant à la plus grande part (13,5 %) et le bengali à la plus petite (2,9 %), et la plupart des langues occupant une bande moyenne d'environ 7 à 10 % des données. La figure regroupe également les 13 langues en huit familles linguistiques, couvrant les langues afro-asiatiques et nigero-congolaises ainsi que les langues indo-européennes, turques, austroasiatiques, tai-kadaï, japonaises et coréennes. Ensemble, ces statistiques mettent en évidence à la fois la couverture linguistique inégale de l'ensemble de données et sa grande diversité typologique.

## C.1 Niveaux de curriculum basés sur la langue

Nous construisons notre curriculum en définissant la difficulté le long de l'axe linguistique plutôt que par la complexité des questions. Pour mettre en œuvre cette conception, nous utilisons Qwen2.5-14B-Instruct comme modèle de référence et estimons l'exactitude du raisonnement de référence séparément pour chaque langue. Le modèle fonctionne mieux sur les langues riches en ressources et se dégrade à mesure que les ressources linguistiques et la familiarité du modèle diminuent. Nous traitons donc les langues riches en ressources comme des tâches plus faciles et introduisons progressivement des langues plus difficiles pendant l'entraînement. Ce curriculum vise à transférer la compétence de raisonnement apprise dans des contextes à ressources élevées vers des langues sous-représentées tout en maintenant la fidélité linguistique.

Sur la base du classement de l'exactitude de la référence, nous répartissons les langues en trois niveaux. Le niveau à ressources élevées comprend le français, le japonais, l'espagnol et le vietnamien. Le niveau à ressources moyennes comprend le coréen, le thaï, le turc et le bengali. Le niveau à faibles ressources comprend l'amharique, le yoruba, le haoussa, le hindi et le swahili. Cette hiérarchisation reflète la répartition initiale des compétences du modèle de référence et fournit une progression structurée des conditions de raisonnement multilingues plus faciles à plus difficiles.

## D Curation des Données

L'invite suivante a été utilisée pour générer le premier ensemble de questions à choix multiples fondées sur des données médicales dans 13 langues. Inspirés par l'approche de Hwang et al. (2025) et Zhang et al., nous avons adapté leur modèle et demandé à GPT-4o de consulter directement MedlinePlus et de construire indépendamment des questions dans chaque langue cible plutôt que de les traduire à partir d'une source commune. Cela garantit la naturalité linguistique, la pertinence culturelle et une base solide dans toutes les langues.

## D.1 Pourquoi un pipeline QCM vers questions ouvertes ?

Suite aux précédents workflows de curation de données médicales LLM, nous adoptons un pipeline en deux étapes allant du QCM vers les questions ouvertes : (i) générer et filtrer des questions à choix multiples (QCM) fondées sur des sources, puis (ii) convertir les éléments retenus en requêtes ouvertes (Hwang et al., 2025 ; Zhang et al.). Nous préférons cela à la génération ouverte directe pour trois raisons. Premièrement, les QCM sont plus faciles à vérifier à grande échelle car la réponse correcte est discrète, permettant des vérifications et un filtrage automatisés efficaces. Deuxièmement, la structure des QCM fournit une ancre explicite qui aide à réduire l'ambiguïté et le risque de contenu non fondé (hallucinations) lors de la génération. Troisièmement, cette approche améliore la praticité dans les contextes multilingues en renforçant le contrôle de la qualité avant de produire des questions ouvertes qui reflètent mieux l'usage réel tout en restant strictement évaluables (Hwang et al., 2025 ; Zhang et al.).

## D.2 Construction de l'ensemble de données SFT

Pour chaque triplet (question, langue cible, réponse de référence) de notre ensemble sélectionné, nous utilisons un modèle enseignant performant (GPT-4o) pour produire des cibles d'ajustement fin supervisé. Plus précisément, l'enseignant est invité à générer : (i) une trace de raisonnement par étapes qui peut mélanger la terminologie clinique anglaise avec la langue cible pour la précision et la lisibilité, et (ii) une réponse finale qui doit être écrite entièrement dans la langue cible. Pour standardiser les cibles d'entraînement entre les langues, la sortie de l'enseignant est contrainte à un schéma fixe composé d'un bloc <thinking> contenant des balises <step> explicites, suivi d'un bloc <answer> contenant uniquement la réponse finale.

p16-01.png

p16-02.png

Figure 9 : Composition en langues et familles linguistiques de CUREMED-BENCH. Gauche : Nombre d'instances du jeu de données par langue parmi les 13 langues. Droite : Attribution des langues à huit familles linguistiques avec les abréviations standard.

Après la génération, nous appliquons une vérification humaine pour nous assurer (1) que la réponse finale est cliniquement cohérente avec la réponse de référence, et (2) que le résultat satisfait aux contraintes de formatage et de langue, le plus important étant que le contenu de <answer> est strictement dans la langue cible. Les échantillons qui passent la vérification sont conservés comme instances d'entraînement SFT. L'ensemble de données SFT obtenu est ensuite divisé selon le protocole décrit dans la Section 4.1 (§4.1).

## D.3 Protocole de vérification humaine et instructions aux évaluateurs

Cette section documente les procédures de vérification humaine utilisées pour valider la qualité de nos données synthétiques. La participation à l'étude a été entièrement volontaire, car les participants n'ont reçu aucun paiement pour participer à l'étude. Nous fournissons les instructions exactes utilisées par les professionnels de la santé qui ont évalué la correction clinique des paires question-réponse et par les locuteurs natifs qui ont évalué la correction et la fidélité linguistiques dans la langue cible, comme le montrent les figures 11 et 12. Ces documents spécifient la configuration des tâches, la grille de notation et les directives de commentaires facultatives utilisées tout au long de notre pipeline de vérification.

## D.4 Scores de Vérification Humaine par Langue

Nous rapportons des scores de vérification humaine par langue provenant de deux groupes d'évaluateurs. Les professionnels de la santé évaluent l’exactitude clinique de chaque paire question-réponse, tandis que les locuteurs natifs évaluent la qualité et la fidélité de la langue cible. Le tableau 5 résume les deux scores sur une échelle de 1 à 5, où des valeurs plus élevées indiquent une meilleure qualité. Les scores sont généralement élevés dans toutes les langues, ce qui reflète le processus de curation rigoureux appliqué lors de la construction des ensembles de données. Notamment, les langues moins dotées en ressources telles que l'amharique, le thaï et le turc reçoivent des scores légèrement plus bas, suggérant que ces langues présentent des défis plus importants pour la justesse clinique et la traduction fluide. Dans l’ensemble, les cotes élevées constantes dans les deux dimensions confirment que l’ensemble de données répond à la barre de qualité requise pour une évaluation fiable du raisonnement médical multilingue.

p16-03.png

Tableau 5 : Scores de vérification humaine par langue (1–5) attribués par des professionnels de la santé (correctitude clinique) et des locuteurs natifs (qualité linguistique). Plus le score est élevé, mieux c'est.

Prompt for Generating Multilingual Medical Multiple-Choice Questions

Task: You are an expert medical content generator. Generate {num_questions} high-quality, medically accurate multiple-choice questions (MCQs) based strictly on content from MedlinePlus by searching and curating from the website.

You must independently compose each question in ALL of the following languages: Amharic, Bengali, French, Hausa, Hindi, Japanese, Korean, Spanish, Swahili, Thai, Turkish, Vietnamese, Yoruba.

Requirements:

1. Medical Grounding: All information must be sourced from MedlinePlus, covering symptoms, causes, risk factors, diagnostics, treatments, or prevention strategies.

2. Independent Composition: Each language version must be originally written (not translated) using natural phrasing and medically appropriate terminology for that language.

3. Clinical Reasoning Depth: Questions must require genuine clinical reasoning beyond trivial fact recall. Each question should have exactly one unambiguous correct answer.

4. Format: 4-option MCQ (A/B/C/D) with one correct answer.

Output Format: Return valid JSON array:

p17-01.png

IMPORTANT: Return ONLY valid JSON without explanations, formatting, or additional text. Ensure all special characters are properly escaped.

Figure 10 : Invite pour la génération multilingue de QCM en étape 1. Ici, {num_questions} spécifie le nombre de questions à générer, et GPT-4o interroge directement MedlinePlus pour construire des questions cliniquement fondées indépendamment dans chacune des 13 langues cibles.

## Instructions du participant : Tâche de vérification

## Aperçu des tâches

Vous passerez en revue des paires de questions-réponses médicales générées synthétiquement à partir de sources publiques telles que MedlinePlus. Ces paires sont générées synthétiquement et n'impliquent pas de données de vrais patients. Votre rôle est d'évaluer la justesse médicale et l'exactitude.

## Ce que vous ferez

Pour chaque paire question-réponse :

Lisez la question et la réponse fournie.

Vérifier l’exactitude médicale : s’assurer que l’information est exacte, logiquement solide et conforme aux connaissances médicales standard.

Attribuez un score de 1 à 5:

1: Complètement inexact ou trompeur.

2 : Principalement inexact avec des erreurs majeures.

3: Partiellement exacte mais avec des problèmes notables.

4 : Principalement exact avec quelques problèmes mineurs.

5: Complètement précis et fiable.

(Facultatif) Fournissez un bref commentaire si nécessaire (p. ex., expliquez les erreurs, suggérez des corrections ou notez les particularités culturelles ou linguistiques). Les commentaires sont facultatifs mais utiles.

Vous recevrez des lots de 50 à 100 paires via un sondage en ligne. La tâche prend environ 1 à 2 heures et peut être réalisée à distance à votre convenance. Vous pouvez sauter n'importe quelle paire ou arrêter à tout moment.

Figure 11 : Instructions fournies aux annotateurs professionnels de la santé pour vérifier l'exactitude clinique des paires synthétiques de questions-réponses.

## E Performance du modèle par langue

Cette section fournit une analyse fine de la performance du raisonnement médical multilingue, ventilée par langue. Nous comparons CURE-MED avec des références ajustées par instructions dans les 13 langues de CUREMED-BENCH, permettant un examen détaillé de la correction logique et de la cohérence linguistique dans diverses conditions linguistiques et de ressources. Cette vue par langue complète les résultats agrégés en révélant où les gains sont les plus prononcés et où les défis restent.

## E.1 Résultats par langue pour Qwen2.5-7B

Le tableau 6 rapporte les performances par langue pour la référence Qwen2.5-7B-Instruct et sa variante CURE-MED. Dans les 13 langues, CURE-MED améliore substantiellement à la fois l'exactitude logique et la cohérence linguistique. Les gains sont particulièrement importants dans les langues peu dotées comme l'amharique, le haoussa, le swahili et le yoruba, où la référence échoue fréquemment à produire des réponses correctes ou fidèles à la langue. Dans les langues à ressources plus élevées telles que le français, le japonais et l'espagnol, CURE-MED produit des améliorations plus modérées mais cohérentes, indiquant que le curriculum RL guidé par GRPO améliore la robustesse du raisonnement sans dégrader les performances dans des contextes bien dotés en ressources. Dans l'ensemble, ces résultats montrent que CURE-MED améliore uniformément le raisonnement médical multilingue tout en réduisant significativement les disparités de performance entre les langues.

## Instructions du participant : Tâche de vérification linguistique

## Aperçu des tâches

Vous passerez en revue des paires de questions-réponses médicales générées de manière synthétique et rédigées dans l’une des langues cibles suivantes : amharique, bengali, français, haoussa, hindi, japonais, coréen, espagnol, swahili, thaï, turc, vietnamien et yoruba. Ces paires sont générées de manière synthétique et ne comprennent pas de données de patients réels. Votre rôle consiste à vérifier si la question et la réponse sont rédigées correctement et naturellement dans la langue cible.

## Ce que vous ferez

Pour chaque paire question-réponse :

Lisez la question et la réponse fournie.

Vérifier l’exactitude et la fidélité de la langue:

Le texte est dans la langue cible demandée (pas de basculement vers une autre langue).

La formulation est grammaticale et compréhensible pour un locuteur natif.

Le phrasé est naturel et approprié pour la communication médicale.

Les termes médicaux sont exprimés d’une manière acceptable pour la langue cible (y compris les emprunts courants, le cas échéant).

Attribuez un score de 1 à 5:

1 : Pas dans la langue cible ou largement inintelligible.

2: Erreurs majeures de langue ; difficiles à comprendre.

3 : Compréhensible mais avec des erreurs notables ou un phrasé non naturel.

4 : Principalement correct et naturel avec quelques problèmes mineurs.

5 : Entièrement correct, naturel, et clairement dans la langue cible.

(Facultatif) Faites un bref commentaire pour noter les problèmes (p. ex., langue incorrecte, problèmes de grammaire, phrasé non naturel ou meilleurs choix de mots).

Vous recevrez des lots de 50 à 100 paires via un sondage en ligne. La tâche prend environ 1 à 2 heures et peut être réalisée à distance à votre convenance. Vous pouvez sauter n'importe quelle paire ou arrêter à tout moment.

Figure 12 : Instructions fournies aux annotateurs locuteurs natifs pour vérifier la correction linguistique et la fidélité à la langue cible des paires de questions-réponses synthétiques.

## E.2 Résultats par langue pour Qwen2.5-3B

Le tableau 7 montre que CURE-MED améliore de manière constante le modèle 3B dans toutes les langues évaluées, tant en termes de correction logique que d'exactitude linguistique. Le modèle de base 3B présente des performances extrêmement faibles pour plusieurs langues, notamment l'amharique, le haoussa, le swahili et le turc, tandis que la variante CURE-MED réalise des gains absolus importants, dépassant souvent 40 à 80 points de pourcentage. Même dans les langues où le modèle de base est déjà relativement plus performant, comme le français, le japonais, l'espagnol et le vietnamien, CURE-MED apporte des améliorations claires et fiables. Ces résultats démontrent que le renforcement guidé par le curriculum est particulièrement efficace pour les petits modèles, permettant un raisonnement médical multilingue robuste malgré la capacité limitée du modèle.

## E.3 Performance du Modèle Propriétaire sur CUREMED-BENCH

Le tableau 8 résume les performances d'inférence uniquement des modèles de pointe sur CUREMED-BENCH, rapportant la cohérence linguistique et l'exactitude logique moyennes sur 13 langues. Bien que certains modèles maintiennent une forte adhérence à la langue cible (par exemple, Claude 3 Haiku), les résultats révèlent une fragilité substantielle : GPT-5-nano présente une cohérence linguistique notablement plus faible, et la famille Gemini 2.5 se dégrade fortement à la fois en contrôle linguistique et en qualité de raisonnement (avec Gemini 2.5 Pro qui s'effondre presque). Ces moyennes cachent également des échecs plus importants dans les langues peu dotées, où les modèles s'écartent plus fréquemment de la langue cible et montrent des baisses plus marquées en exactitude logique (voir Annexe E.4). Dans l'ensemble, CUREMED-BENCH expose un écart de fiabilité pour les LLMs propriétaires : une forte performance dans certains contextes ne garantit pas un raisonnement multilingue robuste ou une adhérence cohérente à la langue cible.

p19-02.png

Tableau 6 : Performance par langue de Qwen2.5-7B-Instruct (Base) et de la variante CURE-MED 7B sur CUREMED-BENCH. Nous rapportons la justesse logique et l'exactitude linguistique, ainsi que les gains absolus ∆ (CURE-MED −Base).

p19-03.png

Tableau 7 : Performance par langue du modèle 3B Base et de sa variante CURE-MED sur CUREMED-BENCH. Nous rapportons la correction logique et l'exactitude linguistique, ainsi que les gains absolus ∆ (CURE-MED − Base).

p19-01.png

Tableau 8 : Performance en inférence uniquement des modèles propriétaires sur CUREMED-BENCH (moyennée sur 13 langues).

## E.4 Performances des modèles à code source fermé par langue

Nous rapportons les résultats par langue pour les modèles propriétaires sur CUREMED-BENCH en utilisant l'exactitude logique (Tableau 9) et la cohérence linguistique (Tableau 10). Bien que les scores agrégés soient solides pour plusieurs systèmes, l'analyse par langue révèle une fragilité interlingue claire. Les langues bien dotées comme le français et l'espagnol montrent une exactitude logique constamment élevée et une forte adhérence à la langue cible, avec un comportement également stable en japonais, coréen, thaï, turc et vietnamien. En revanche, les langues peu dotées exposent des échecs systématiques. L'amharique montre des défaillances fréquentes de la langue cible pour plusieurs modèles, où la cohérence linguistique chute brutalement même lorsque l'exactitude reste non triviale pour certaines configurations. Le haoussa présente un schéma différent dans lequel les modèles s'écartent de la langue cible malgré une exactitude logique modérée à élevée, indiquant que le raisonnement médical ne garantit pas le contrôle de la langue avec une invite à l'inférence seule. Le yoruba est le plus difficile globalement, avec à la fois une cohérence linguistique et une exactitude logique qui diminuent à travers les modèles. Globalement, ces résultats motivent l'évaluation du raisonnement médical multilingue en utilisant des mesures conjointes de justesse et de fidélité à la langue cible.

## F Analyse du mode de défaillance

Pour aller au-delà des métriques globales du classement, nous analysons les schémas de défaillance des références et des variantes d'ablation sur CUREMED-BENCH. Notre cadre d'évaluation examine indépendamment l'exactitude logique et la cohérence linguistique sur des questions ouvertes avec une seule réponse vérifiable, révélant trois modes d'échec récurrents qui motivent CURE-MED. Ces modes de défaillance ne s'excluent pas mutuellement; un seul modèle peut en présenter plusieurs simultanément, et leur cooccurrence masque souvent la véritable source de dégradation des performances dans le cadre d'une évaluation standard. Comprendre chaque mode d'échec de manière isolée nous permet de retracer des choix architecturaux et d'entraînement spécifiques à leurs effets en aval, et de concevoir des interventions ciblées qui s'attaquent aux causes racines plutôt qu'aux symptômes de surface.

## Mode de défaillance I : raisonnement cliniquement plausible mais logiquement incorrect

L'échec le plus courant se produit lorsque les modèles produisent des réponses fluides et bien structurées qui contiennent un raisonnement clinique incorrect. La figure 3 illustre ce schéma. La référence Qwen2.5-7B-Instruct génère une réponse espagnole cohérente mais prédit un diagnostic incorrect, interprétant une présentation virale légère comme une infection pulmonaire précoce malgré l'absence de fièvre et de détresse respiratoire. Ici, le modèle fait correspondre des schémas de symptômes superficiels au lieu d'exclure des alternatives par le biais d'un raisonnement différentiel, un comportement également noté dans des études antérieures d'explications de modèles médicalement incorrectes mais persuasives (Amann et al., 2020; Nori et al., 2023).

CUREMED-BENCH expose cet échec plus clairement que les bancs d'essai à choix multiples car il nécessite un raisonnement libre et une réponse finale vérifiable. Nous observons de graves erreurs de raisonnement même dans les modèles spécifiques au domaine. Dans le Tableau 2, MEDALPACA-7B atteint seulement 2.47% d'exactitude logique et 3.50% de cohérence linguistique, tandis que MEDITRON-7B atteint 2.50% d'exactitude logique et 0.43% de cohérence linguistique. Ces résultats montrent que le préentraînement spécifique à un domaine à lui seul n’assure pas un raisonnement clinique fiable dans le cadre d’une évaluation ouverte.

## Mode de défaillance II : dérive linguistique et infidélité à la langue cible

Un deuxième mode d'échec apparaît lorsque les modèles ne répondent pas dans la langue de la requête. Ils passent souvent à l'anglais ou produisent des sorties en langues mélangées. Cette tendance est cohérente avec le comportement dominant en anglais rapporté dans les modèles de langage multilingues (Nguyen et al., 2023; Cahyawijaya et al., 2024), surtout dans les langues peu dotées.

Parce que CUREMED-BENCH évalue l'exactitude logique et la cohérence linguistique séparément, il distingue la capacité de raisonnement de la fidélité linguistique et révèle un décalage clair entre eux. Par exemple, OPENBIOLLM-LLAMA3-8B atteint 36,62 % d'exactitude logique mais seulement 1,47 % de cohérence linguistique dans le tableau 2. Le modèle arrive souvent à la bonne conclusion médicale, mais ne parvient pas à l'exprimer dans la langue cible requise. Le tableau 10 montre que ce problème persiste même dans les systèmes propriétaires puissants. Gemini 2.5 Pro n'atteint que 1,90 % de cohérence linguistique en amharique et 2,15 % en yoruba, malgré une exactitude logique non négligeable dans ces langues dans le tableau 9.

Ces résultats montrent que la justesse du raisonnement et la fidélité à la langue cible n'émergent pas ensemble par défaut. Nous optimisons donc les deux grâce à la récompense de cohérence linguistique R<sub>lang</sub> et à l'étape d'ajustement fin supervisé sensible à l'alternance codique décrite dans les sections 3.2 et 3.3.

## Mode de défaillance III : Dégradation systématique des langues peu dotées

Le troisième mode de défaillance est le déclin brutal des performances pour les langues peu dotées. Le tableau 6 montre que Qwen2.5-7B-Instruct atteint 0,00 % de cohérence linguistique et une exactitude logique presque nulle en amharique, en haoussa, en swahili et en yoruba, tandis qu'il performe beaucoup mieux en français avec 71,43 % de cohérence linguistique et 67,86 % d'exactitude logique, et en japonais avec 60,00 % de cohérence linguistique et 68,57 % d'exactitude logique. Ce schéma indique une faible généralisation interlingue plutôt qu'une incapacité générale à effectuer un raisonnement médical.

Nos ablations confirment que la conception de l'entraînement provoque cet échec. Dans le Tableau 3, l'ajustement fin multilingue supervisé naïf produit des gains limités et parfois négatifs, avec l'exactitude logique passant de 10,83 % à 9,50 % à l'échelle de 3 milliards. Le tableau 14 fournit des preuves plus solides: lorsque l'entraînement passe de langues à faibles ressources à des langues à ressources élevées, les performances se dégradent de manière constante à travers les tailles de modèle, et à l'échelle 7B, la cohérence linguistique chute de 85,21% à 64,21%. Ces résultats montrent que l'ordre du curriculum affecte fortement le transfert vers les langues sous-représentées. Nous remédions à cet échec avec un curriculum allant de ressources élevées à faibles et un mélange de données conscient de la rétention (α = 0,85), qui établissent des signaux d'apprentissage précoces stables et soutiennent le transfert ultérieur vers des contextes à faibles ressources.

## G Références supplémentaires

Pour renforcer nos comparaisons, nous incluons des références modernes supplémentaires qui couvrent les modèles distillés à usage général (DeepSeek Qwen), les modèles de langage multilingues récents (Qwen3), et les modèles axés sur le raisonnement médical (MedReason, MedS3, et les variantes de M1). Nous rapportons à la fois la Cohérence Linguistique et l'Exactitude Logique en utilisant le même protocole d'évaluation.

p21-01.png

Tableau 9 : Exactitude logique (%) des modèles propriétaires sur CUREMED-BENCH à travers 13 langues sous l'invite en mode inférence uniquement. Nous rapportons l'exactitude par rapport à la réponse unique de vérité terrain.

p21-02.png

Tableau 10 : Cohérence linguistique (%) des modèles propriétaires sur CUREMED-BENCH dans 13 langues avec une invite en mode inférence uniquement. Nous rapportons la fraction des sorties qui respectent la langue cible demandée.

p21-03.png

Tableau 11 : Exactitude hors distribution sur MedExpQA dans quatre langues. CURE-MED améliore les performances de raisonnement à travers les tailles de modèles, montrant une généralisation interlingue à des questions médicales et langues non vues.

p21-04.png

Tableau 12 : Exactitude hors distribution sur MedQA à travers l'anglais et le chinois. CURE-MED améliore les performances de raisonnement à travers les tailles de modèles, démontrant une robustesse à travers des langues non vues.

Le tableau 13 montre que la performance augmente généralement avec l'échelle de modèle au sein de chaque famille de référence. Dans toutes les comparaisons, CURE MED obtient les meilleurs résultats globaux, avec des gains particulièrement importants en cohérence linguistique et des améliorations constantes en exactitude logique. La meilleure performance est obtenue par CURE MED Qwen2.5 32B, qui atteint 94.96 en cohérence linguistique et 70.04 en exactitude logique, dépassant substantiellement les autres références.

p22-01.png

Tableau 13 : Résultats supplémentaires de référence selon le même protocole d'évaluation. Nous rapportons la moyenne±écart-type sur trois essais pour la cohérence linguistique et l'exactitude logique.

## H Ablation de l'ordre du curriculum

Nous évaluons si l'ordre de notre curriculum affecte les résultats de l'entraînement. Notre programme par défaut entraîne à partir des langues bien dotées vers les langues moyennement dotées, puis vers les langues peu dotées. À titre de contre-factuel, nous inversons le programme et entraînons à partir des langues peu dotées vers les langues moyennement dotées, puis vers les langues bien dotées. En raison de contraintes de ressources, nous exécutons cette ablation uniquement pour les configurations 1.5B, 3B et 7B. Le tableau 14 rapporte la cohérence linguistique et l'exactitude logique sous le même protocole d'évaluation.

Les résultats montrent que l'ordre du curriculum est important. Inverser l'ordre entraîne une dégradation cohérente des deux métriques à toutes les échelles de modèle, indiquant que les gains ne sont pas un artefact d'une taille de modèle particulière ou d'une variation aléatoire. En même temps, même avec l'ordre inversé, CURE MED reste plus performant que les références ajustées par instructions de taille comparable, ce qui suggère que la méthode est bénéfique au-delà du choix de l'ordre. Dans l'ensemble, ces résultats appuient l'utilisation de l'ordre proposé de ressources élevées à ressources faibles, car il fournit les améliorations les plus fiables en matière de cohérence linguistique et d'exactitude logique.

p22-02.png

Tableau 14 : Ablation de l'ordre du curriculum. Nous rapportons la moyenne ± l'écart-type sur trois exécutions pour la cohérence linguistique et l'exactitude logique.
