> Machine translation (fr) of "AfriMTEB and AfriE5: Benchmarking and Adapting Text Embedding Models for African Languages" by Kosei Uemura, Miaoran Zhang, David Ifeoluwa Adelani, https://aclanthology.org/2026.eacl-long.171/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriMTEB et AfriE5 : évaluation et adaptation des modèles de plongement de texte pour les langues africaines

Kosei Uemura, Miaoran Zhang, David Ifeoluwa Adelani

**Affiliations**  
Kosei Uemura1*  
Miaoran Zhang3  
David Ifeoluwa Adelani2,4  
1University of Toronto  
2Mila - Quebec AI Institute, McGill University  
3Saarland University, Saarland Informatic Campus  
4Canada CIFAR AI Chair  
  
  


## Résumé

Les plongements de texte sont des composants de construction essentiels de nombreuses tâches de TAL telles que la récupération et le regroupement. Malgré la publication récente du Massive Multilingual Text Embedding Benchmark (MMTEB), les langues africaines restent nettement sous-représentées. Dans ce travail, nous présentons AfriMTEB, une extension régionale de MMTEB couvrant 59 langues, 14 tâches et 38 ensembles de données. Contrairement au MMTEB, où de nombreuses tâches incluent peu ou pas de langues africaines, AfriMTEB étend considérablement la couverture, avec des tâches couvrant entre 2 et 56 langues africaines. Pour remédier à la couverture inégale des langues selon les tâches et permettre une évaluation équitable, nous présentons AfriMTEB-Lite, un sous-ensemble équilibré qui couvre uniformément neuf langues africaines dans toutes les tâches. En complément du banc d'essai, nous présentons AfriE5, une adaptation du modèle mE5 ajusté par instructions aux langues africaines par apprentissage contrastif interlingue. Nos résultats expérimentaux montrent qu'AfriE5 atteint la meilleure macro-moyenne globale parmi les modèles de plongement à poids ouverts sur AfriMTEB, avec des gains statistiquement significatifs sur plusieurs familles de tâches, et est compétitif avec des modèles propriétaires tels que Gemini Embedding-001.

## 1 Introduction

Les plongements de texte sont des éléments de base essentiels pour les systèmes de TAL en recherche d'information, regroupement, similarité sémantique et classification (Gao et al., 2022; Feng et al., 2022). Toutefois, les évaluations portant sur diverses tâches sont souvent limitées à quelques langues riches en ressources comme l’anglais (Muennighoff et al., 2023) ou le chinois (Xiao et al., 2024). De nombreuses langues sous-représentées sont exclues en raison d'un manque de jeux de données ou de la non-découvrabilité de bancs d'essai créés par la communauté (Ojo et al., 2025).

p01-01.png

Figure 1 : Taille du modèle vs. performance moyenne sur AfriMTEB. Le nombre de paramètres (milliards, échelle logarithmique) est indiqué sur l'axe des abscisses, et les scores moyens sur les tâches AfriMTEB-Full sur l'axe des ordonnées. AfriE5-large-instruct obtient la meilleure performance globale (64,6) malgré le fait d'avoir beaucoup moins de paramètres que de nombreux modèles.

Bien que les bancs d'essai récents de plongements textuels aient amélioré la couverture des langues ces dernières années, comme MMTEB (Enevoldsen et al., 2025), les langues africaines restent sous-représentées, où de nombreuses tâches couvertes sont soit basées sur une évaluation massive de jeux de données de traduction (NLLB-Team et al., 2022; Federmann et al., 2022), soit les tâches dérivées ou réutilisées à partir de bancs d'essai de traduction tels que Belebele (Bandarkar et al., 2024a) et SIB-200 (Adelani et al., 2024). Par conséquent, la qualité des plongements textuels pour les langues de la région africaine reste inconnue, car la région dispose de peu d'outils standardisés pour comparer les modèles entre les tâches et les langues (Alabi et al., 2025).

Dans cet article, nous introduisons AfriMTEB, un banc d'essai standardisé conçu pour évaluer les plongements de texte pour les langues africaines à travers diverses tâches et configurations d'application. AfriMTEB s’attaque au manque d’évaluations diverses et systématiquement comparables pour cette région en consolidant et en étendant les ressources existantes dans un référentiel unifié. Comme le montre la figure 2, la suite complète (c'est-à-dire AfriMTEB-Full) couvre 59 langues et 38 jeux de données couvrant l'extraction de bitextes, la classification (étiquette unique, paire et multi-étiquette), la similarité sémantique du texte, la récupération, le clustering et le reclassement.

p02-01.png

Figure 2 : Aperçu d'AfriMTEB et d'AfriMTEB-Lite. La suite complète couvre 59 langues et 38 jeux de données répartis en 7 familles ; la suite Lite offre une couverture uniforme pour 9 langues et 13 jeux de données.

Pour permettre une évaluation contrôlée, équitable et efficace sur le plan informatique, nous introduisons également AfriMTEB-Lite, une suite compacte couvrant neuf langues africaines géographiquement et typologiquement diverses (amharique, oromo, igbo, yoruba, haoussa, swahili, kinyarwanda, xhosa et zoulou). AfriMTEB-Lite est construit en sélectionnant, au sein de chaque famille de tâches, des ensembles de données avec un chevauchement linguistique maximal, garantissant que presque chaque tâche inclut les neuf langues. Cette conception atténue la couverture inégale tâche-langue présente dans les grands benchmarks multilingues et prend en charge une comparaison, une ablation et une analyse statistique fiables. De manière cruciale, AfriMTEB-Lite permet une analyse fine à travers les langues et les tâches, nous permettant d'examiner où les modèles réussissent ou échouent par langue, niveau de ressource et famille de tâches—des analyses qui sont difficiles à mener de manière fiable sous la couverture inégale des bancs d'essai multilingues existants.

En plus du benchmarking, nous développons AfriE5-Large-Instruct, en adaptant des modèles de plongement puissants aux langues africaines. En partant du modèle mE5-Large-Instruct ajusté par instructions (Wang et al., 2024a,c), nous utilisons l'apprentissage contrastif interlingue avec distillation des connaissances. Nous construisons un ensemble de données d’apprentissage contrastif en traduisant des ensembles de données MNLI et SNLI (Williams et al., 2018; Bowman et al., 2015) en langues africaines avec NLLB-200 (3.3B) (NLLB-Team et al., 2022), suivi d’un filtrage automatique par SSA-COMET (Li et al., 2025), une mesure d’estimation de la qualité (QE) basée sur COMET. Chaque exemple est étendu à plusieurs directions sources ou cibles pour encourager l'alignement interlingue. En outre, nous utilisons BGE Reranker v2 m3 (Chen et al., 2024) pour extraire les scores du modèle enseignant pour la distillation des connaissances.

Nous évaluons des modèles de plongement textuel populaires, tels que BGE-M3 (Chen et al., 2024), mE5 (Wang et al., 2024c), les plongements Qwen (Zhang et al., 2025), Gemini embedding-001 (Lee et al., 2025), et Embedding Gemma (Vera et al., 2025). Sur AfriMTEB-Lite, notre modèle adapté AfriE5-Large-Instruct, entraîné uniquement sur neuf langues africaines, obtient un score moyen de 63,7, dépassant mE5-large-instruct (62,0) et Gemini embedding-001 (63,1). Remarquablement, malgré un ajustement avec des données et des langues alignées sur AfriMTEB-Lite, notre modèle a exploité le transfert interlingue pour généraliser au banc d'essai complet AfriMTEB couvrant 59 langues et 38 jeux de données, où il offre également la meilleure performance avec une note moyenne de 62,4, devant mE5-large-instruct (61,3) et Gemini embedding-001 (60,6) comme le montre la Figure 1. Ces résultats soulignent que l'adaptation interlingue ciblée sur un sous-ensemble soigneusement sélectionné de langues peut se transférer efficacement à un ensemble beaucoup plus large, produisant des améliorations cohérentes à travers les familles de tâches tout en préservant l'utilité générale du squelette.

## 2 Banc d'essai AfriMTEB

AfriMTEB est un banc d'essai spécifique à une région conçu pour évaluer les plongements de texte pour les langues africaines à travers une large gamme de tâches. Bien que les bancs d'essai multilingues existants tels que MMTEB fournissent une couverture mondiale précieuse, la représentation des langues africaines y est rare et très inégale. Plusieurs familles de tâches centrales à l'utilisation des plongements dans le monde réel—telles que la détection de discours de haine, la classification d'intention et l'analyse multi-étiquettes des émotions—n'incluent aucune langue africaine dans MMTEB, tandis que les bancs d'essai de classification fondamentaux couvrent souvent seulement une à trois langues africaines (par exemple, XNLI). En revanche, AfriMTEB consolide et étend les ressources existantes en une suite d'évaluation standardisée couvrant 59 langues, 14 tâches et 38 jeux de données, y compris six nouveaux jeux de données introduits qui comblent des lacunes critiques en termes de couverture des tâches et des langues.

p03-01.png

Tableau 1 : Tâches, familles de tâches et jeux de données inclus dans AfriMTEB-Full. Les familles de tâches sont l'Extraction de Bitextes (Btxt), la Classification de Paires (Pr Clf), la Classification (Clf), la Similarité Textuelle Sémantique (STS), la Classification Multi-étiquettes (Multi. Clf), la Recherche d'Information (Rtrvl), le Regroupement (Clust) et le Reclassement (Rrnk). Nous introduisons en outre les six jeux de données mis en évidence en gras. Chaque jeu de données est introduit dans l'annexe A.2.

AfriMTEB suit la taxonomie de MTEB (Muennighoff et al., 2023) et regroupe les tâches en huit familles. Le tableau 1 répertorie les tâches, les familles de tâches et les ensembles de données inclus dans la suite complète. Chaque jeu de données appartient à l'une des huit familles de tâches : (1) Extraction de bitextes (Btxt), (2) Classification de paires (Pr Clf), (3) Similarité textuelle sémantique (STS), (4) Regroupement (Clust), (5) Classification (Clf), (6) Classification multi-étiquettes (Multi. Clf), (7) Récupération (Rtrvl), (8) Reclassement (Rrnk). Les quatre premières familles de tâches effectuent une tâche basée sur une paire de phrases, telles que l'identification des paires de traduction, la reconnaissance de l'implication textuelle, ou la mesure de la parenté sémantique. Les deux familles de tâches suivantes (5–6) se concentrent sur la classification d'une phrase ou d'un document en une ou plusieurs catégories. Enfin, les deux dernières familles de tâches (7–8) sont des tâches de recherche d'information, soit la récupération d'éléments pertinents basés sur une requête, soit le reclassement des résultats récupérés. Nous fournissons une description complète dans l'annexe A.1.

## 2.1 Ensembles de données MMTEB existants

AfriMTEB s'appuie sur le MMTEB en sélectionnant des tâches qui incluent les langues africaines. Du benchmark original, nous héritons des ensembles de données couvrant l'exploration de bitexte (par exemple, Flores, NTREX, Tatoeba), la classification par paires (XNLI), la classification par sujet et sentiment (SIB-200, AfriSenti, MasakhaNEWS), la similarité textuelle sémantique (SemRel24STS), la récupération (MIRACL, XQuAD, XM3600), le clustering (SIB-200, MasakhaNEWS) et le reclassement (MIRACL).

Cependant, la couverture linguistique dans ces ensembles de données est inégale: certaines tâches ne comprennent que quelques langues africaines, tandis que d’autres couvrent des contextes multilingues plus larges. Pour assurer l'équité, dans l'évaluation, nous calculons les macro-moyennes sur les langues au sein de chaque tâche, puis la moyenne entre les tâches et les familles pour obtenir le score global AfriMTEB. Cela empêche qu'une seule tâche ou une seule langue ne domine le banc d'essai.

## 2.2 Nouveaux ensembles de données dans AfriMTEB

Dans AfriMTEB, nous introduisons six nouveaux ensembles de données pour élargir la couverture des tâches, augmenter la difficulté et améliorer la couverture linguistique. Les détails de ces ensembles de données supplémentaires sont fournis ci-dessous.

AfriXNLI est une extension africaine du banc d'essai XNLI qui fournit des données d'inférence en langage naturel pour 15 langues africaines (Adelani et al., 2025). En incluant AfriXNLI, nous élargissons la couverture linguistique de la famille de classification des paires au-delà d'une seule langue africaine (swahili), assurant une représentation plus large des langues africaines dans les tâches de type implication.

EmotionAnalysisPlus Un ensemble de données multi-étiquettes sur les émotions qui couvre 32 langues, dont 14 langues africaines (Belay et al., 2025; Muhammad et al., 2025b). Chaque phrase peut se voir attribuer plusieurs étiquettes d'émotion telles que JOY, ANGER, SADNESS ou FEAR. En incluant ce jeu de données, AfriMTEB introduit la première tâche de classification multi-étiquettes pour les langues africaines, élargissant ainsi la taxonomie au-delà des configurations mono-étiquette.

AfriHate Un ensemble de données multilingues de classification des discours de haine couvrant 14 langues africaines (Muhammad et al., 2025a). Chaque instance est étiquetée comme HATE, ABUSIVE, ou NEUTRAL, fournissant un banc d'essai standardisé pour la détection de contenu toxique à travers diverses langues et registres. Cet ensemble de données étend l'évaluation aux applications de sécurité socialement pertinentes.

InjongoIntent un jeu de données multilingue pour la détection d'intentions couvrant 16 langues africaines (Yu et al., 2025). Il se compose d'énoncés courts et conversationnels annotés avec 40 catégories d'intention quotidiennes, par exemple, des demandes telles que "geler le compte" ou "écouter de la musique". En se concentrant sur la classification de type dialogue, Injongo complète les benchmarks existants comme MASSIVE (FitzGerald et al., 2023), mais offre une couverture linguistique africaine plus large.

KinNews un jeu de données de classification de sujets d'actualités en Kinyarwanda avec des étiquettes couvrant des domaines tels que la politique, les affaires et le sport (Niyongabo et al., 2020). Nous incluons cet ensemble de données car MasakhaNEWS ne couvre pas le Kinyarwanda. L'ajout de KinNews nous permet de couvrir le Kinyarwanda dans l'AfriMTEB-Lite, puisque la version Lite nécessite des tâches maximisant le chevauchement, ce qui est expliqué dans la section suivante.

SIB200_14Classes Une variante plus difficile de l'ensemble de données SIB-200, où les étiquettes sont regroupées en 14 catégories. Cette version inclut toujours 56 langues africaines mais ne se limite pas à elles (Adelani et al., 2024). En fusionnant des sujets fins en classes plus larges, la diversité intra-classe augmente, ce qui accroît la difficulté de la tâche. L'inclusion de ce jeu de données renforce non seulement l'évaluation des langues africaines, mais augmente également la difficulté pour les autres langues couvertes dans SIB-200, conduisant à une évaluation interlingue plus robuste.

## 2.3 Construction d'AfriMTEB-Lite

La suite Lite est introduite pour remédier à une limitation fondamentale à la fois de MMTEB et d'AfriMTEB-Full : une couverture inégale des tâches–langues. Dans les grands bancs d'essai multilingues, différentes tâches incluent souvent des ensembles de langues extrêmement différents, rendant les comparaisons macro-moyennées sensibles aux paires langue–tâche manquantes et augmentant la variance. AfriMTEB-Lite résout explicitement ce problème en imposant une couverture uniforme des mêmes neuf langues africaines à travers toutes les tâches, permettant des comparaisons contrôlées, des intervalles de confiance plus serrés et des études d'ablation reproductibles. La suite Lite se concentre sur neuf langues africaines géographiquement et typologiquement diverses, amharique, oromo, igbo, yoruba, haoussa, swahili, kinyarwanda, xhosa et zoulou. Nous ne conservons que les ensembles de données pour lesquels les neuf langues sont disponibles, ce qui donne un benchmark compact mais représentatif de 13 ensembles de données couvrant la classification, la récupération, l'exploration de bitextes, le clustering, la classification par paires et la classification multi-étiquettes. Plus précisément, il comprend AfriHate, AfriSenti, AfriXNLI, Belebele retrieval, EmotionAnalysisPlus, Flores bitext mining, NTREX bitext mining, InjongoIntent, MasakhaNEWS (pour sept langues) et KinNews (pour le kinyarwanda) pour la classification de l'actualité, SIB200Classification, SIB200_14Classes, et SIB200ClusteringFast.

## 3 Adaptation des modèles de plongement aux langues africaines

Bien qu'AfriMTEB fournisse un cadre d'évaluation standardisé et diversifié en termes de tâches pour les langues africaines, il révèle également des écarts de performance clairs dans les modèles de plongement multilingues existants. Pour montrer comment de tels écarts peuvent être comblés de manière efficace en termes de données, nous présentons ensuite AfriE5-Large-Instruct, un modèle de plongement adapté à l'aide de la distillation contrastive interlingue et évalué systématiquement sous AfriMTEB.

p05-01.png

Tableau 2 : Résultats d'AfriMTEB-Full. Performance moyenne des modèles de plongement à travers les langues regroupées par famille de tâches. La dernière colonne rapporte la moyenne macro non pondérée à travers les familles de tâches. Les meilleurs scores de chaque colonne sont mis en évidence en gras. Les différences entre AfriE5 et mE5 qui sont statistiquement significatives sous le test de bootstrap apparié sont rapportées dans l'Appendice A.6.

## 3.1 Méthode

Notre approche combine l'apprentissage contrastif avec la distillation des connaissances dans un objectif unifié. Étant donné un lot de B requêtes, chacune associée à un groupe de G passages, la perte totale est :

p05-02.png

Apprentissage contrastif Le terme d'apprentissage contrastif est calculé comme suit:

p05-03.png

Ici, s<sub>i,j</sub> = cos(q<sub>i</sub>, p<sub>j</sub>) est la similarité entre le plongement de la requête q<sub>i</sub> et le plongement du passage p<sub>j</sub>, et τ est un hyperparamètre de température. Le numérateur contient la similitude entre la requête q<sub>i</sub> et son passage positif correspondant p<sub>pos</sub>. Le dénominateur regroupe les similitudes entre q<sub>i</sub> et tous les passages du lot, couvrant à la fois les négatifs durs pré-extraits (dérivés d'exemples de contradiction NLI et d'extraction de négatifs durs) et les négatifs en lot (passages associés à d'autres requêtes dans le même lot d'entraînement).

Distillation des connaissances Le terme distillation aligne la distribution prédite de l'élève avec les scores de l'enseignant en utilisant l'entropie croisée :

p05-04.png

où P<sup>(i,j)</sup><sub>teacher</sub> et P<sup>(i,j)</sup><sub>student</sub> sont des scores softmax normalisés pour la requête i et le j-ème passage, produits par le reclasseur enseignant et l'encodeur élève, respectivement. Les scores de l'enseignant sont obtenus lors de la construction des données d'entraînement, où chaque exemple est annoté avec à la fois des étiquettes positives/négatives et le score de l'enseignant. Nous détaillons ce processus de création de données dans la section suivante.

## 3.2 Construction de données d'entraînement interlingues

Nous avons construit des données d'entraînement interlingues en exploitant de grands corpus d'inférence en langage naturel, un signal de supervision qui s'est avéré efficace pour l'apprentissage de plongements de phrases (Gao et al., 2022; Reimers et Gurevych, 2019). Plus précisément, nous avons utilisé MultiNLI et SNLI (Williams et al., 2018; Bowman et al., 2015) comme ensembles de données sources en anglais. Chaque paire de phrases a été traduite dans les neuf langues cibles africaines en utilisant NLLB-200 (3.3B) (NLLB-Team et al., 2022). Nous avons ensuite estimé la qualité de traduction à l'aide de SSA-COMET-MTL (Li et al., 2025), une variante de COMET (Rei et al., 2020) qui couvre les langues africaines cibles, et filtré les paires en dessous d'un seuil de 0,75 pour garantir la qualité des données. Nous choisissons SSA-COMET car il présente actuellement la plus forte corrélation avec les jugements humains pour les paires de langues africaines parmi les métriques disponibles d'estimation de la qualité de TA.

p06-01.png

Tableau 3 : Résultats d'AfriMTEB-Lite. Performance moyenne des modèles de plongement à travers neuf langues africaines (AMH, GAZ, HAU, IBO, KIN, SWA, XHO, YOR, ZUL) sur 12 tâches. La dernière colonne donne la moyenne macro non pondérée à travers les tâches. Les meilleurs scores par colonne sont mis en évidence en gras. Les différences entre AfriE5 et mE5 qui sont statistiquement significatives sous un test de bootstrap apparié sont rapportées dans l'Appendice A.6.

Pour encourager l'alignement interlingue, chaque exemple a été développé en plusieurs configurations : (i) prémisse dans la langue cible et hypothèse dans la langue source, (ii) prémisse dans la langue source et hypothèse dans la langue cible, (iii) les deux dans la langue cible, et (iv) les deux dans la langue source (c'est-à-dire l'anglais). Pour MultiNLI, nous avons reformulé les exemples en paires requête–positive/négative (implication comme pos, contradiction comme neg). Pour SNLI, nous avons suivi la même stratégie, mais nous avons inclus toutes les annotations bidirectionnelles (positives et négatives). Nous employons l'extraction de négatifs durs en utilisant mE5-Large-Instruct (Wang et al., 2024c) pour identifier les exemples négatifs difficiles. Pour chaque requête, nous encodons tous les passages du corpus et effectuons une recherche de plus proches voisins basée sur FAISS pour récupérer les k passages les plus similaires. Nous échantillonnons 15 négatifs durs à partir d'une fenêtre de classement (rangs 2-200), à l'exclusion des positifs et de la requête elle-même. Les négatifs durs sont sémantiquement similaires à la requête mais non pertinents, ce qui oblige le modèle à apprendre la discrimination fine.

## 3.3 Configuration expérimentale

Nous avons effectué un réglage fin du modèle mE5-Large-Instruct (Wang et al., 2024c) sur nos données d'entraînement interlingues soigneusement sélectionnées en utilisant le dépôt d'entraînement open-source FlagEmbedding. Nous avons suivi la mise en œuvre par défaut de l'apprentissage contrastif avec des négatifs inter-appareils et activé la distillation des connaissances avec les scores du modèle enseignant fournis par BGE Reranker v2 m3 (Chen et al., 2024). Tous les échantillons d'un lot ont été prélevés à partir du même ensemble de données afin de maintenir une supervision uniforme. L'entraînement a été effectué sur un seul GPU et les hyperparamètres clés sont résumés dans le Tableau 5. Nous avons entraîné le modèle pour une époque avec une journalisation toutes les 100 étapes et une sauvegarde de point de contrôle toutes les 100 étapes. Le modèle résultant est appelé AfriE5-Large-Instruct. Nous fournissons de brèves descriptions des modèles de référence dans l'Appendice A.3.

## 4 Résultats

## 4.1 Résultats AfriMTEB

Les variantes de petite taille de E5 ont des performances comparables à celles de Gemini Embedding. Comme le montre le Tableau 2, malgré leur petite taille (< 1B), la famille mE5 égalise ou dépasse le modèle propriétaire, gemini embedding 001, surtout en matière d'extraction de bitextes (c'est-à-dire Btxt). AfriE5-Large-Instruct obtient la meilleure moyenne macro à 62,4, devançant Gemini embedding (60,6) et mE5-Large-Instruct (61,3). Cela indique qu’une forte couverture multilingue et une adaptation ciblée peuvent l’emporter sur la taille du modèle ou l’accès à des données d’entraînement propriétaires. Les tests de bootstrap appariés dans l'Appendice A.6 montrent que l'amélioration globale de la moyenne macro de AfriE5-Large-Instruct par rapport à mE5-Large-Instruct est statistiquement significative sur AfriMTEB-Full.

AfriE5 et mE5 excellent dans l'extraction de bitextes et le clustering. En matière d'extraction de bitextes, mE5-Large-Instruct et AfriE5-Large-Instruct ont des performances comparables de 85 points, tous deux sont largement devant les autres modèles ouverts et la référence API (plongement Gemini à 72,2). Pour le regroupement en clusters, AfriE5-Large-Instruct est en tête avec 62,9 et mE5-Large-Instruct suit (61,9), tandis que les modèles plus grands et les plongements Gemini sont à la traîne. Ces familles récompensent les modèles qui apprennent des espaces sémantiques indépendants de la langue avec un alignement interlingue robuste, ce qui semble être une force particulière de la lignée E5.

AfriE5 améliore le reclassement avec un jeu de données d'entraînement interlingue et la distillation des connaissances. Bien que le modèle de base mE5-Large-Instruct enregistre un score de reclassement de 61,9, AfriE5-Large-Instruct l'améliore à 64,0. Il surpasse également Gemini embedding 001 (63,4) sur la même tâche (tableau 2). Cette amélioration peut être attribuée à la recette d'entraînement, où AfriE5-Large-Instruct tire parti de la distillation des connaissances du cross-encodeur BGE-M3 en plus de la supervision contrastive. Le résultat suggère que l'incorporation d'étiquettes souples dérivées du reclasseur améliore l'alignement interlingue pour les objectifs de type classement.

Gemini Embedding excelle dans les tâches de classification par rapport aux variantes E5. Bien que les variantes E5 mènent globalement, Gemini embedding 001 est le plus fort sur la plupart des familles de type classification : classification à étiquette unique (50,0 vs 49,8 pour mE5-Large-Instruct et 49,7 pour AfriE5-Large-Instruct), classification multi-étiquettes (32,7 vs 28,6/29,8) et classification par paires (71,6 vs 63,8/67,9). Il se classe également en tête pour la récupération (77,5) et la similarité textuelle sémantique (65,0). Ces points forts suggèrent que le mélange d'instructions et de données de Gemini est particulièrement bénéfique pour les tâches de jugement discriminant et le scoring de similarité au niveau des phrases.

La couverture linguistique est plus cruciale que les tailles des modèles de plongement textuel. Les grands encodeurs 7B et 8B ne se traduisent pas par des scores AfriMTEB plus élevés. Tous les scores des modèles 7B/8B se regroupent dans la fourchette basse–moyenne des 50, par exemple, gte-Qwen2-7B-instruct à 50,9, GritLM-7B à 51,8, Qwen3-Embedding-8B à 50,5. Ils sont clairement en dessous des variantes E5 plus petites, d'environ 61,3 points. Cet écart souligne que la couverture linguistique large et équilibrée et la diversité des tâches comptent plus que le nombre de paramètres seul.

AfriE5 se généralise à 59 langues malgré un entraînement sur seulement 9. Bien que AfriE5-Large-Instruct soit adapté en utilisant une supervision centrée sur seulement neuf langues africaines, il atteint la moyenne macro la plus élevée (62,4) dans 59 langues. Par rapport à mE5-Large-Instruct, AfriE5-Large-Instruct montre des gains constants au niveau de la famille sur la classification des paires (+4,1), le reclassement (+2,1), la récupération (+1,3), le regroupement (+1,0) et la classification multi-étiquettes (+1,2), avec de petits compromis sur l'extraction bitextuelle (–0,3), la classification mono-étiquette (–0,1) et STS (–1,1). Notamment, une analyse par bootstrap appariée sur les cellules tâche-langue montre que les améliorations en classification par paires, reclassement, récupération et classification multi-étiquettes sont statistiquement significatives, tandis que les changements dans les autres familles ne le sont pas (Appendice A.6). Cette tendance indique que la distillation interlingue ciblée produit des gains transférables au-delà des langues d'entraînement, en particulier pour les tâches de type récupération et sensibles à l'alignement.

## 4.2 Résultats d’AfriMTEB-Lite

Nous présentons ici les résultats globaux agrégés par ensemble de données et par langue dans le tableau 10 et la figure 3. Les résultats complets se trouvent dans l'Appendice A.5.

AfriE5 obtient la meilleure performance globale sur AfriMTEB-Lite. Sur la suite Lite de neuf langues africaines et douze tâches, AfriE5-Large-Instruct obtient la moyenne macro globale la plus élevée avec un score de 63,7, comparativement à 62,0 pour mE5-Large-Instruct et 63,1 pour Gemini embedding (tableau 10). Bien que les différences de performance varient selon les familles de tâches, les tests bootstrap appariés sur les langues montrent des améliorations statistiquement significatives pour AfriE5-Large-Instruct sur 9 des 12 tâches, y compris AfriXNLI, les variantes SIB200, le regroupement et la récupération, ainsi que pour les moyennes macro et micro globales (annexe A.6). En outre, les expériences à plusieurs graines aléatoires confirment que ces gains sont stables, avec un écart-type contenu dans ± 0,1 sur le score macro Lite (annexe A.7). Ces résultats démontrent que la distillation contrastive interlingue améliore l'efficacité pour les langues africaines même lorsque l'entraînement est restreint à un ensemble compact de neuf langues.

p08-01.png

Figure 3 : Performance sur AfriMTEB-Lite à travers neuf langues cibles. Les barres montrent les scores moyens pour quatre modèles de plongement représentatifs. AfriE5-large-instruct obtient systématiquement les scores les plus élevés ou presque les plus élevés.

AfriE5 atteint les moyennes macro les plus élevées sur 6 langues 9. La figure 3 résume les moyennes macro au niveau des langues pour toutes les tâches Lite, avec les valeurs exactes rapportées dans le tableau 10. AfriE5 atteint la performance moyenne la plus élevée sur six des neuf langues – swahili, amharique, xhosa, igbo, yoruba et oromo; surpassant constamment mE5-Large-Instruct et Gemini embedding 001. Les gains sont particulièrement marqués pour les langues moins dotées en ressources telles que l'oromo et le xhosa, où AfriE5 montre des marges claires par rapport à toutes les références.

Notre adaptation booste les tâches de classification, en particulier SIB200_14Classes. Par rapport à mE5-Large-Instruct, AfriE5-Large-Instruct montre des améliorations claires sur plusieurs benchmarks de classification. Il obtient des scores plus élevés sur AfriSenti (+3.7), AfriXNLI (+4.5), et SIB200clustering (+1.8). Le gain le plus important apparaît sur SIB200_14Classes (+4.4; 26.2 vs. 21.8), une configuration de tâche qui nécessite de regrouper des textes sémantiquement divers dans des catégories thématiques larges. Ces améliorations indiquent que l'apprentissage contrastif de type NLI interlingue utilisé dans AfriE5 renforce l'alignement sémantique entre les langues, conduisant à un transfert interlingue plus efficace pour les tâches de classification et de regroupement.

## 5 Ablation

Nous menons des expériences contrôlées où tous les paramètres d'entraînement sont maintenus fixes (architecture de base, perte, distillation des connaissances du reclasseur BGE, tailles de lot et de groupe, nombre de pas, et échantillonnage) tout en faisant varier un seul facteur à la fois. Les résultats sont présentés dans le tableau 4.

Impact de l'expansion interlingue des jeux de données Comme décrit dans la section §3.2, nous comparons des configurations d'entraînement qui diffèrent uniquement par l'application ou non de l'expansion interlingue des jeux de données. Sans expansion interlingue du jeu de données (×), chaque exemple de NLI est utilisé dans une seule langue à la fois ; seules des paires de phrases cible–cible (par exemple, swahili–swahili) sont construites. Avec expansion interlingue du jeu de données (✓), chaque exemple est étendu en quatre configurations : cible–cible, anglais–anglais, cible–anglais et anglais–cible. En comparant la ligne 3 (×, 0.75) et la ligne 5 (✓, 0.75), la moyenne augmente de 62.3 à 63.2. L'expansion interlingue du jeu de données expose le modèle à des contrastes interlingues plus riches: Premièrement, des scores plus élevés sur des tâches de minage de bitextes montrent que l'expansion améliore la capacité du modèle à aligner des phrases sémantiquement équivalentes entre les langues, produisant un espace de plongement multilingue plus cohérent. Deuxièmement, des tâches de classification telles que SIB200-14 bénéficient de cet alignement plus fort, car le modèle apprend à abstraire sur divers domaines thématiques sans s'appuyer sur des indices spécifiques à la langue.

Seuil de qualité de traduction automatique (QE) avec l'expansion activée (lignes 1–4), le meilleur score global est obtenu après filtrage en utilisant une variante de COMET, SSA-COMET-MTL QE=0.75 (63.2), comparé à 62.5 à 0.67 et une chute brutale à 58.3 à 0.80. Un seuil bas (0.67) conserve de nombreuses traductions bruitées (environ 433K échantillons d'entraînement), ce qui nuit légèrement aux tâches nécessitant beaucoup de raisonnement. En revanche, un seuil élevé (0.80) filtre trop de données (ne laissant que 7500 échantillons), réduisant la diversité linguistique et sémantique et entraînant un transfert plus faible, surtout en classification. Le juste milieu (0.75) équilibre la qualité de traduction avec la couverture avec environ 60K échantillons, donnant les améliorations les plus fiables sur les tâches. Nous indiquons le nombre d'échantillons conservés par SSA-COMET-MTL à l'annexe A.4.

p09-01.png

Tableau 4 : Étude d'ablation de AfriE5-large-instruct sur AfriMTEB-Lite. Nous faisons varier l'utilisation de l'expansion interlingue du jeu de données et le seuil de qualité de traduction lors du filtrage. Les meilleurs scores par colonne sont mis en évidence en gras. Notez que la récupération de Belebele n'est pas couverte dans cette étude d'ablation.

## 6 Travaux connexes

Les bancs d'essai de plongements de texte multilingues. Le Massive Text Embedding Benchmark (MTEB) a introduit une taxonomie commune et un classement pour les plongements de phrase (Muennighoff et al., 2023). Depuis lors, plusieurs variantes spécifiques à une langue ou à une région ont émergé, notamment MMTEB (avec les pistes Europe et Indic), SEA-BED pour l'Asie du Sud-Est, PL-MTEB pour le polonais, et MTEB-French (Ponwitayarat et al., 2025; Poświata et al., 2024; Ciancone et al., 2024). Des efforts supplémentaires ciblent des familles de langues ou des régions spécifiques : C-MTEB (chinois), des suites axées sur l'allemand, JMTEB (japonais), des suites axées sur le coréen, ruMTEB (russe), FaMTEB (persan/farsi), et VN-MTEB (vietnamien) (Xiao et al., 2024; Wehrli et al., 2024; Li et al., 2024; Snegirev et al., 2025; Zinvandi et al., 2025; Pham et al., 2025). Notre travail suit cette tendance en construisant une extension centrée sur l'Afrique avec une large couverture de tâches.

Les modèles de plongement de texte multilingues Les modèles commerciaux/API largement utilisés dans la pratique incluent la série text-embedding-3 d'OpenAI, le gemini-embedding-001 de Google et l'Embed v3 de Cohere (Neelakantan et al., 2022; Lee et al., 2025). Les modèles à poids ouverts sont un domaine de recherche actif : me5, e5 et e5-mistral-7b-instruct fournissent des références générales et ajustées par instructions solides (Wang et al., 2024c,a) ; Qwen3-Embedding et Embedding Gemma offrent des options multilingues légères (Zhang et al., 2025; Vera et al., 2025) ; GTE propose des plongements efficaces et généraux (Li et al., 2023a) ; et les encodeurs multilingues classiques LaBSE restent des références solides (Feng et al., 2022). Le modèle récent BGE-M3 intègre un entraînement multilingue et multifonction et est une référence ouverte compétitive (Chen et al., 2024). Malgré les progrès, la couverture et les performances sur de nombreuses langues africaines restent inégales, motivant une évaluation spécifique à la région et une adaptation ciblée.

## 7 Conclusion

Nous avons présenté AfriMTEB, un banc d'essai à grande échelle pour les langues africaines couvrant 59 langues et 14 tâches, et AfriE5, une adaptation de mE5-large-instruct via la distillation contrastive interlingue. AfriE5 obtient la meilleure moyenne macro globale parmi les modèles de plongement à poids ouverts sur AfriMTEB-Full et AfriMTEB-Lite, avec des gains statistiquement significatifs sur plusieurs familles de tâches, tout en restant compétitif avec les références propriétaires telles que Gemini Embedding-001. Nos ablations montrent que l'expansion interlingue du jeu de données et le filtrage équilibré des traductions sont cruciaux pour ces gains. Ensemble, AfriMTEB et AfriE5 fournissent un cadre d'évaluation standardisé et un point de référence pratique pour faire progresser la recherche sur les plongements textuels pour les langues africaines.

## Limites

AfriMTEB étend sa couverture à 59 langues, mais de nombreuses langues africaines, dialectes, orthographes et registres avec alternance codique restent sous-représentés. Plusieurs jeux de données héritent du bruit ou de l'hétérogénéité des annotations participatives, des tâches réutilisées et du prétraitement. De plus, nos données d'adaptation reposent sur la traduction automatique via NLLB-200 et l'estimation automatique de la qualité à l'aide de SSA-COMET, dont la fiabilité varie selon les paires de langues et les domaines. La distillation à partir d'un seul enseignant (BGE Reranker v2 m3) peut également transférer ses biais, avantageant potentiellement les langues et les styles qui s'alignent sur le pipeline TA/QE et les préférences de l'enseignant.

Notre évaluation est limitée aux plongements de phrases et de paragraphes uniquement textuels et rapporte des moyennes macro à travers les tâches et les langues ; des pondérations alternatives (par exemple, par population ou criticité de l'application) et des métriques supplémentaires (calibration, robustesse, équité) pourraient conduire à des conclusions différentes. La qualité globale de RAG, la récupération multimodale et les plongements de documents à très long contexte sont hors de portée, et la couverture des domaines est biaisée en faveur des textes formels/journalistiques par rapport aux domaines familiers ou spécialisés. Une véritable parité avec les références à poids fermés (par exemple, mélanges de données, architectures, paramètres d'inférence) est irréalisable ; les évaluations API répétées peuvent être affectées par le non-déterminisme, et certains modèles ouverts peuvent être sensibles aux formats de requête ou aux poolers que nous n'avons pas réglés de manière exhaustive.

Alors qu'AfriE5 entraîné sur neuf langues se généralise bien à 59 dans nos tests, le transfert peut se dégrader pour les langues typologiquement distantes ou extrêmement peu dotées en ressources; des jeux de données communautaires plus larges et un entraînement multi-enseignants / multi-signaux sont des pistes prometteuses pour atténuer ces limitations.

## Remerciements

Cette recherche a été soutenue en partie par le Conseil de recherches en sciences naturelles et en génie du Canada (CRSNG). David Adelani reconnaît le financement d’IVADO et du Fonds d’excellence en recherche « Le Canada d’abord ». Nous reconnaissons l'utilisation d'outils d'IA générative pour la vérification de la grammaire, et aucun contenu scientifique n'a été généré par les outils.

## Notes

* Travail effectué pendant le stage à Mila

1 Le code est disponible publiquement à https://github.com/LLMforLRL/FlagEmbedding-AfriE5.

2 Le zoulou n'est pas couvert dans la classification des nouvelles.

3 Nous avons utilisé la similarité cosinus de plongement pour l'encodeur élève et les logits de la requête et du passage concaténés pour le reclasseur enseignant.

4 Nous analysons l'effet de différents seuils de qualité sur la taille de l'échantillon résultant dans l'annexe A.4.

5 https://github.com/FlagOpen/FlagEmbedding

6 La récupération de Belebele a été ajoutée à AfriMTEB-Lite après que l'étude d'ablation ait été finalisée; par conséquent, les résultats sur Belebele ne sont pas rapportés dans le tableau 4.

## Références

ExploreAI Academy and Joanne M. 2022. South african language identification. https://kaggle.com/competitions/south-african-language-identification. Kaggle.

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba O. Alabi, Yanke Mao, Haonan Gao, and Annie En-Shiun Lee. 2024. Sib-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. Preprint, arXiv:2309.07445.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, and et. al. 2023. Masakhanews: News topic classification for african languages. Preprint, arXiv:2304.09972.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Jesujoba O Alabi, Michael A Hedderich, David Ifeoluwa Adelani, and Dietrich Klakow. 2025. Charting the landscape of african nlp: Mapping progress and shaping the road ahead. arXiv preprint arXiv:2505.21315.

Mikel Artetxe, Sebastian Ruder, and Dani Yogatama. 2020. On the cross-lingual transferability of monolingual representations. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, page 4623–4637. Association for Computational Linguistics.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024a. The belebele benchmark: a parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 749–775, Bangkok, Thailand. Association for Computational Linguistics.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024b. The belebele benchmark: a parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), page 749–775. Association for Computational Linguistics.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Samuel R. Bowman, Gabor Angeli, Christopher Potts, and Christopher D. Manning. 2015. A large annotated corpus for learning natural language inference. Preprint, arXiv:1508.05326.

Jianlv Chen, Shitao Xiao, Peitian Zhang, Kun Luo, Defu Lian, and Zheng Liu. 2024. Bge m3-embedding: Multi-lingual, multi-functionality, multi-granularity text embeddings through self-knowledge distillation. Preprint, arXiv:2402.03216.

Mathieu Ciancone, Imene Kerboua, Marion Schaeffer, and Wissam Siblini. 2024. Mteb-french: Resources for french sentence embedding evaluation and analysis. Preprint, arXiv:2405.20468.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. Preprint, arXiv:1911.02116.

Alexis Conneau, Guillaume Lample, Ruty Rinott, Adina Williams, Samuel R. Bowman, Holger Schwenk, and Veselin Stoyanov. 2018. Xnli: Evaluating cross-lingual sentence representations. Preprint, arXiv:1809.05053.

Kenneth Enevoldsen, Isaac Chung, Imene Kerboua, Márton Kardos, Ashwin Mathur, David Stap, Jay Gala, Wissam Siblini, Dominik Krzemiński, Genta Indra Winata, Saba Sturua, Saiteja Utpala, Mathieu Ciancone, Marion Schaeffer, Diganta Misra, Shreeya Dhakal, Jonathan Rystrøm, Roman Solomatin, Ömer Veysel Çağatan, and 63 others. 2025. MMTEB: Massive multilingual text embedding benchmark. In The Thirteenth International Conference on Learning Representations.

Christian Federmann, Tom Kocmi, and Ying Xin. 2022. NTREX-128 – news test references for MT evaluation of 128 languages. In Proceedings of the First Workshop on Scaling Up Multilingual Evaluation, pages 21–24, Online. Association for Computational Linguistics.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2022. Language-agnostic bert sentence embedding. Preprint, arXiv:2007.01852.

Jack FitzGerald, Christopher Hench, Charith Peris, Scott Mackie, Kay Rottmann, Ana Sanchez, Aaron Nash, Liam Urbach, Vishesh Kakarala, Richa Singh, Swetha Ranganath, Laurie Crist, Misha Britan, Wouter Leeuwis, Gokhan Tur, and Prem Natarajan. 2023. MASSIVE: A 1M-example multilingual natural language understanding dataset with 51 typologically-diverse languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 4277–4302, Toronto, Canada. Association for Computational Linguistics.

Tianyu Gao, Xingcheng Yao, and Danqi Chen. 2022. Simcse: Simple contrastive learning of sentence embeddings. Preprint, arXiv:2104.08821.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Xinshuo Hu, Zifei Shan, Xinping Zhao, Zetian Sun, Zhenyu Liu, Dongfang Li, Shaolin Ye, Xinyuan Wei, Qian Chen, Baotian Hu, and 1 others. 2025. Kalm-embedding: Superior training data brings a stronger embedding model. arXiv preprint arXiv:2501.01028.

Amanda Kann. 2024. Massively multilingual token-based typology using the parallel Bible corpus. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 11070–11079, Torino, Italia. ELRA and ICCL.

Junseong Kim, Seolhwa Lee, Jihoon Kwon, Sangmo Gu, Yejin Kim, Minkyung Cho, Jy yong Sohn, and Chanyeol Choi. 2024. Linq-embed-mistral:elevating text retrieval with improved gpt data through task-specific control and quality refinement. Linq AI Research Blog.

Jinhyuk Lee, Feiyang Chen, Sahil Dua, Daniel Cer, Madhuri Shanbhogue, Iftekhar Naim, Gustavo Hernández Ábrego, Zhe Li, Kaifeng Chen, Henrique Schechter Vera, Xiaoqi Ren, Shanfeng Zhang, Daniel Salz, Michael Boratko, Jay Han, Blair Chen, Shuo Huang, Vikram Rao, Paul Suganthan, and 28 others. 2025. Gemini embedding: Generalizable embeddings from gemini. Preprint, arXiv:2503.07891.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. Ssa-comet: Do llms outperform learned metrics in evaluating mt for under-resourced african languages? Preprint, arXiv:2506.04557.

Shengzhe Li, Masaya Ohagi, and Ryokan Ri. 2024. JMTEB: Japanese Massive Text Embedding Benchmark. https://huggingface.co/datasets/sbintuitions/JMTEB.

Zehan Li, Xin Zhang, Yanzhao Zhang, Dingkun Long, Pengjun Xie, and Meishan Zhang. 2023a. Towards general text embeddings with multi-stage contrastive learning. Preprint, arXiv:2308.03281.

Zehan Li, Xin Zhang, Yanzhao Zhang, Dingkun Long, Pengjun Xie, and Meishan Zhang. 2023b. Towards general text embeddings with multi-stage contrastive learning. arXiv preprint arXiv:2308.03281.

Andani Madodonga, Vukosi Marivate, and Matthew Adendorff. 2023. Izindaba-tindzaba: Machine learning news categorisation for long and short text for isizulu and siswati. Preprint, arXiv:2306.07426.

Marc Marone, Orion Weller, William Fleshman, Eugene Yang, Dawn Lawrie, and Benjamin Van Durme. 2025. mmbert: A modern multilingual encoder with annealed language learning. Preprint, arXiv:2509.06888.

Rui Meng, Ye Liu, Shafiq Rayhan Joty, Caiming Xiong, Yingbo Zhou, and Semih Yavuz. 2024. Sfrembedding-mistral:enhance text retrieval with transfer learning. Salesforce AI Research Blog.

Niklas Muennighoff, Hongjin Su, Liang Wang, Nan Yang, Furu Wei, Tao Yu, Amanpreet Singh, and Douwe Kiela. 2024. Generative representational instruction tuning. Preprint, arXiv:2402.09906.

Niklas Muennighoff, Nouamane Tazi, Loic Magne, and Nils Reimers. 2023. MTEB: Massive text embedding benchmark. In Proceedings of the 17th Conference of the European Chapter of the Association for Computational Linguistics, pages 2014–2037, Dubrovnik, Croatia. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Saminu Mohammad Aliyu, Nelson Odhiambo Onyango, Lilian D. A. Wanzare, Samuel Rutunda, Lukman Jibril Aliyu, Esubalew Alemneh, Oumaima Hourrane, Hagos Tesfahun Gebremichael, Elyas Abdi Ismail, Meriem Beloucif, Ebrahim Chekol Jibril, Andiswa Bukula, Rooweither Mabuya, Salomey Osei, and 8 others. 2025a. Afrihate: A multilingual collection of hate speech and abusive language datasets for african languages. Preprint, arXiv:2501.08284.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, and 7 others. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages. Preprint, arXiv:2302.08956.

Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Sebastian Ruder, Ibrahim Said Ahmad, Idris Abdulmumin, Bello Shehu Bello, Monojit Choudhury, Chris Chinenye Emezue, Saheed Salahudeen Abdullahi, Anuoluwapo Aremu, Alipio Jeorge, and Pavel Brazdil. 2022. Naijasenti: A nigerian twitter sentiment corpus for multilingual sentiment analysis. Preprint, arXiv:2201.08277.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, and 29 others. 2025b. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, and 2 others. 2025c. Semeval-2025 task 11: Bridging the gap in text-based emotion detection. Preprint, arXiv:2503.07269.

Arvind Neelakantan, Tao Xu, Raul Puri, Alec Radford, Jesse Michael Han, Jerry Tworek, Qiming Yuan, Nikolas Tezak, Jong Wook Kim, Chris Hallacy, Johannes Heidecke, Pranav Shyam, Boris Power, Tyna Eloundou Nekoul, Girish Sastry, Gretchen Krueger, David Schnurr, Felipe Petroski Such, Kenny Hsu, and 6 others. 2022. Text and code embeddings by contrastive pre-training. Preprint, arXiv:2201.10005.

Rubungo Andre Niyongabo, Hong Qu, Julia Kreutzer, and Li Huang. 2020. Kinnews and kirnews: Benchmarking cross-lingual text classification for kinyarwanda and kirundi. Preprint, arXiv:2010.12174.

NLLB-Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. Afrobench: How good are large language models on african languages? Preprint, arXiv:2311.07978.

Nedjma Ousidhoum, Shamsuddeen Hassan Muhammad, Mohamed Abdalla, Idris Abdulmumin, Ibrahim Said Ahmad, Sanchit Ahuja, Alham Fikri Aji, Vladimir Araujo, Abinew Ali Ayele, Pavan Baswani, Meriem Beloucif, Chris Biemann, Sofia Bourhim, Christine De Kock, Genet Shanko Dekebo, Oumaima Hourrane, Gopichand Kanumolu, Lokesh Madasu, Samuel Rutunda, and 8 others. 2024. Semrel2024: A collection of semantic textual relatedness datasets for 13 languages. Preprint, arXiv:2402.08638.

Loc Pham, Tung Luu, Thu Vo, Minh Nguyen, and Viet Hoang. 2025. Vn-mteb: Vietnamese massive text embedding benchmark. Preprint, arXiv:2507.21500.

Wuttikorn Ponwitayarat, Raymond Ng, Jann Railey Montalan, Thura Aung, Jian Gang Ngui, Yosephine Susanto, William Tjhi, Panuthep Tasawong, Erik Cambria, Ekapol Chuangsuwanich, Sarana Nutanong, and Peerat Limkonchotiwat. 2025. Seabed: Southeast asia embedding benchmark. Preprint, arXiv:2508.12243.

Rafał Poświata, Sławomir Dadas, and Michał Perełkiewicz. 2024. Pl-mteb: Polish massive text embedding benchmark. Preprint, arXiv:2405.10138.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685–2702, Online. Association for Computational Linguistics.

Nils Reimers and Iryna Gurevych. 2019. Sentence-bert: Sentence embeddings using siamese bert-networks. Preprint, arXiv:1908.10084.

Iyanuoluwa Shode, David Ifeoluwa Adelani, Jing Peng, and Anna Feldman. 2023. Nollysenti: Leveraging transfer learning and machine translation for nigerian movie sentiment classification. Preprint, arXiv:2305.10971.

Artem Snegirev, Maria Tikhonova, Anna Maksimova, Alena Fenogenova, and Alexander Abramov. 2025. The russian-focused embedders' exploration: rumteb benchmark and russian embedding model design. Preprint, arXiv:2408.12503.

Ashish V. Thapliyal, Jordi Pont-Tuset, Xi Chen, and Radu Soricut. 2022. Crossmodal-3600: A massively multilingual multimodal evaluation dataset. Preprint, arXiv:2205.12522.

Jörg Tiedemann. 2020. The tatoeba translation challenge - realistic data sets for low resource and multilingual mt. Preprint, arXiv:2010.06354.

Henrique Schechter Vera, Sahil Dua, Biao Zhang, Daniel Salz, and et. al. 2025. Embeddinggemma: Powerful and lightweight text representations. Preprint, arXiv:2509.20354.

Liang Wang, Nan Yang, Xiaolong Huang, Binxing Jiao, Linjun Yang, Daxin Jiang, Rangan Majumder, and Furu Wei. 2024a. Text embeddings by weakly-supervised contrastive pre-training. Preprint, arXiv:2212.03533.

Liang Wang, Nan Yang, Xiaolong Huang, Linjun Yang, Rangan Majumder, and Furu Wei. 2024b. Improving text embeddings with large language models. Preprint, arXiv:2401.00368.

Liang Wang, Nan Yang, Xiaolong Huang, Linjun Yang, Rangan Majumder, and Furu Wei. 2024c. Multilingual e5 text embeddings: A technical report. Preprint, arXiv:2402.05672.

Benjamin Warner, Antoine Chaffin, Benjamin Clavié, Orion Weller, Oskar Hallström, Said Taghadouini, Alexis Gallagher, Raja Biswas, Faisal Ladhak, Tom Aarsen, Griffin Thomas Adams, Jeremy Howard, and Iacopo Poli. 2025. Smarter, better, faster, longer: A modern bidirectional encoder for fast, memory efficient, and long context finetuning and inference. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2526–2547, Vienna, Austria. Association for Computational Linguistics.

Silvan Wehrli, Bert Arnrich, and Christopher Irrgang. 2024. German text embedding clustering benchmark. Preprint, arXiv:2401.02709.

Adina Williams, Nikita Nangia, and Samuel R. Bowman. 2018. A broad-coverage challenge corpus for sentence understanding through inference. Preprint, arXiv:1704.05426.

Shitao Xiao, Zheng Liu, Peitian Zhang, Niklas Muennighoff, Defu Lian, and Jian-Yun Nie. 2024. C-pack: Packed resources for general chinese embeddings. Preprint, arXiv:2309.07597.

Hao Yu, Jesujoba O. Alabi, Andiswa Bukula, Jian Yun Zhuang, En-Shiun Annie Lee, Tadesse Kebede Guge, Israel Abebe Azime, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson K. Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, and 3 others. 2025. Injongo: A multicultural intent detection and slot-filling dataset for 16 african languages. Preprint, arXiv:2502.09814.

Xinyu Zhang, Xueguang Ma, Peng Shi, and Jimmy Lin. 2021. Mr. tydi: A multi-lingual benchmark for dense retrieval. Preprint, arXiv:2108.08787.

Xinyu Zhang, Nandan Thakur, Odunayo Ogundepo, Ehsan Kamalloo, David Alfonso-Hermelo, Xiaoguang Li, Qun Liu, Mehdi Rezagholizadeh, and Jimmy Lin. 2023. Miracl: A multilingual retrieval dataset covering 18 diverse languages. Transactions of the Association for Computational Linguistics, 11:1114–1131.

Yanzhao Zhang, Mingxin Li, Dingkun Long, Xin Zhang, Huan Lin, Baosong Yang, Pengjun Xie, An Yang, Dayiheng Liu, Junyang Lin, Fei Huang, and Jingren Zhou. 2025. Qwen3 embedding: Advancing text embedding and reranking through foundation models. Preprint, arXiv:2506.05176.

Erfan Zinvandi, Morteza Alikhani, Mehran Sarmadi, Zahra Pourbahman, Sepehr Arvin, Reza Kazemi, and Arash Amini. 2025. Famteb: Massive text embedding benchmark in persian language. Preprint, arXiv:2502.11571.

## A Annexe

## A.1 Catégories de tâches

AfriMTEB suit la taxonomie de MTEB et regroupe les tâches en huit familles. Le tableau 1 énumère les familles et les ensembles de données inclus dans la suite complète.

Extraction de bitextes. Étant donné deux ensembles de phrases issues de langues différentes, la tâche consiste à identifier des paires de traductions. Les plongements sont utilisés pour calculer des similarités et trouver la meilleure correspondance pour chaque phrase.

Classification des paires. Cette tâche implique une paire de phrases d'entrée avec une étiquette de relation binaire ou catégorielle (par exemple, implication vs. contradiction). Les prédictions sont basées sur la similarité de plongement.

Classification. Classification de texte unique où chaque entrée est mise en correspondance avec une étiquette parmi plusieurs catégories (par exemple, sujet, sentiment, discours de haine ou identification de la langue). Un classifieur linéaire est entraîné à partir de plongements.

Classification multi-étiquettes. Les textes peuvent se voir attribuer plusieurs étiquettes simultanément (p. ex., émotions). Un classifieur multi-étiquettes est appliqué sur des plongements pour gérer les catégories chevauchantes.

Clustering. Étant donné une collection de textes, la tâche consiste à les regrouper en clusters qui correspondent à des catégories de référence. Les plongements sont regroupés avec des algorithmes tels que k-means.

Similarité sémantique de texte. Cette tâche mesure le degré de similarité sémantique entre des paires de phrases, soit au sein d'une même langue, soit entre langues, en se basant sur la similarité des plongements.

Récupération. Étant donnée une requête, la tâche consiste à extraire des documents pertinents d'un grand corpus. Les requêtes et les documents sont tous deux encodés en plongements, et les scores de similarité déterminent le classement.

Reclassement. Étant donné une requête et un ensemble de documents candidats, l'objectif est de classer les candidats par pertinence en utilisant des plongements. Cette tâche se concentre sur la qualité fine du classement.

## A.2 Descriptions des ensembles de données

## A.2.1 Jeux de données d'extraction de bitextes

Flores (Goyal et coll., 2022). FLORES est un corpus parallèle multilingue largement utilisé, conçu pour soutenir l'évaluation du transfert interlingue. Il se compose de traductions alignées sur les phrases dans un grand nombre de langues, y compris de nombreuses langues africaines. Dans AfriMTEB, FLORES est utilisé comme une tâche d'extraction de bitextes : étant donnée une phrase dans une langue, le modèle doit retrouver sa traduction correcte parmi un ensemble de phrases candidates dans une autre langue en utilisant la similarité de plongement. Cette tâche évalue la capacité des plongements à aligner un contenu sémantiquement équivalent à travers les langues.

NTREX (Federmann et coll., 2022). NTREX est un ensemble de données parallèles multilingues dérivé de contenu traduit professionnellement, couvrant un large éventail de langues. Similaire à FLORES, il est présenté comme une tâche d'extraction de bitextes dans AfriMTEB, où les plongements sont utilisés pour récupérer des traductions alignées. NTREX complète FLORES en fournissant différents domaines et caractéristiques de traduction, permettant l'évaluation de la robustesse à travers les styles de traduction.

BibleNLP (Kann, 2024). BibleNLP se compose de traductions bibliques alignées par verset dans de nombreuses langues, y compris les langues africaines à faibles ressources. Bien que le domaine soit celui des textes religieux, l'alignement strict des versets le rend particulièrement adapté à l'évaluation de l'alignement sémantique interlingue. Dans AfriMTEB, la tâche consiste à retrouver la traduction correcte du verset étant donné un verset source, testant si les plongements capturent la signification de manière cohérente à travers les langues malgré la spécificité du domaine.

NollySenti (Shode et coll., 2023). NollySenti est à l'origine un jeu de données d'analyse de sentiments pour les langues nigérianes, mais est en outre réutilisé dans AfriMTEB comme une tâche d'extraction de bitextes en tirant parti d'un contenu aligné ou parallèle. Ce jeu de données évalue si les plongements entraînés principalement pour la similarité sémantique peuvent également retrouver du texte aligné à travers les langues dans un domaine plus informel, axé sur les médias sociaux.

Tatoeba (Tiedemann, 2020). L'ensemble de données Tatoeba contient des traductions alignées par phrases créées par une communauté de contributeurs et couvre un large éventail de langues. Dans AfriMTEB, Tatoeba est utilisé pour l'extraction de bitextes, où les modèles doivent identifier des paires de traductions en fonction de la similarité des plongements. Le jeu de données est plus bruité que les corpus organisés par des professionnels.

## A.2.2 Ensembles de données de classification par paires

XNLI (Conneau et coll., 2018). XNLI est un benchmark d'inférence en langage naturel multilingue dérivé de MultiNLI. Chaque exemple est constitué d'une paire de phrases de prémisse-hypothèse étiquetée comme implication, contradiction ou neutre. Dans AfriMTEB, XNLI est traité comme une tâche de classification de paires, où les plongements des deux phrases sont combinés pour prédire l'étiquette de relation, évaluant si les plongements préservent des relations sémantiques fines.

AfriXNLI (Adelani et al., 2025). AfriXNLI étend le cadre XNLI à des langues africaines supplémentaires. Il suit la même structure prémisse-hypothèse et le même espace d'étiquetage que XNLI, mais se concentre sur des langues qui sont largement absentes des bancs d'essai NLI existants. Ce jeu de données permet à AfriMTEB d'évaluer si les plongements multilingues généralisent le raisonnement de type NLI aux langues africaines.

## A.2.3 Ensembles de données de classification

SIB200Classification (Adelani et al., 2024). SIB200Classification est dérivé du référentiel SIB-200 et formule la classification des sujets avec un ensemble réduit de catégories grossières. Chaque document se voit attribuer exactement une étiquette de sujet. Dans AfriMTEB, il est utilisé pour évaluer la classification générale des sujets dans un grand nombre de langues avec des distributions d'étiquettes équilibrées.

SIB200_14Classes (Adelani et coll., 2024). SIB200_14Classes est une variante plus fine de la classification thématique de SIB-200, où les textes sont affectés à l'une des quatorze catégories thématiques. Ce jeu de données est plus difficile en raison de l'espace d'étiquette plus grand et du chevauchement sémantique entre les sujets. Il est inclus dans AfriMTEB pour évaluer la capacité des plongements à séparer les catégories de sujets étroitement liées à travers les langues.

MasakhaNEWS (Adelani et al., 2023). MasakhaNEWS est un référentiel multilingue de classification de l’actualité africaine couvrant plusieurs langues africaines. Chaque article de presse est étiqueté avec un sujet tel que la politique, le sport ou les affaires. Dans AfriMTEB, il sert d’ensemble de données de base pour la classification des sujets d’actualité et reflète un texte réaliste et spécifique au domaine rencontré dans les médias africains.

TswanaNews, SiswatiNews (Madodonga et al., 2023), SwahiliNews, IsiZuluNews (Madodonga et al., 2023), KinNews (Niyongabo et al., 2020). Ces jeux de données sont des bancs d'essai de classification de nouvelles spécifiques à la langue pour le setswana, le siswati, le swahili, le zoulou et le kinyarwanda respectivement. Chaque ensemble de données suit la même formulation que MasakhaNEWS, avec des articles étiquetés par sujet. KinNews est nouvellement intégré dans AfriMTEB pour étendre la couverture de la classification des nouvelles au Kinyarwanda, assurant une représentation géographique plus large.

NaijaSenti (Muhammad et al., 2022). NaijaSenti est un ensemble de données d'analyse de sentiment pour les langues nigérianes, principalement axé sur le texte informel et le style des médias sociaux. Chaque exemple est étiqueté avec la polarité de sentiment (par exemple, positif, négatif, neutre). Dans AfriMTEB, il évalue si les plongements capturent le sens affectif dans les variétés de langues informelles.

AfriSenti (Muhammad et al., 2023). AfriSenti est un ensemble de données africain sur le sentiment couvrant plusieurs langues et domaines. Comparé à NaijaSenti, il comprend une portée linguistique plus large et des sources de texte plus diverses. Il est utilisé pour évaluer la performance de la classification de sentiment interlingue.

MultilingualSentiment (Muennighoff et al., 2023). Cet ensemble de données est un référentiel de sentiment général multilingue inclus pour fournir une couverture supplémentaire au-delà des ensembles de données spécifiques à l'Afrique. Il permet de comparer les performances en langue africaine et les contextes d'étude du sentiment multilingue plus largement étudiés.

AfriHate (Muhammad et al., 2025a). AfriHate est un jeu de données de classification de discours de haine et de langage offensant conçu spécifiquement pour les langues africaines. Chaque texte est étiqueté selon qu'il contient ou non du contenu haineux ou abusif. Son inclusion comble une lacune dans les bancs d'essai précédents, où les langues africaines étaient largement absentes de l'évaluation du discours de haine.

LanguageClassification, SouthAfricanLangClassification (Academy et M, 2022), AfriSentiLangClassification (Muhammad et al., 2023). Ces ensembles de données sont utilisés pour l'identification de la langue (LID). La tâche consiste à prédire la langue d'un texte donné. SouthAfricanLangClassification se concentre sur des langues sud-africaines étroitement apparentées, tandis que AfriSentiLangClassification est dérivé de données d'opinion et teste le LID dans des conditions de texte informel.

MassiveIntent (Ousidhoum et al., 2024). MassiveIntent provient de l'ensemble de données MASSIVE et se compose de courts énoncés utilisateur étiquetés avec des catégories d'intention (par exemple, demande, commande). Il évalue si les plongements encodent la sémantique au niveau de l'intention à travers les langues.

InjongoIntent (Yu et al., 2025). InjongoIntent est un ensemble de données de classification des intentions ciblant les langues africaines. Il reflète la structure de MassiveIntent mais se concentre sur les langues sous-représentées et les intentions localement pertinentes, offrant une évaluation plus réaliste pour les systèmes conversationnels africains.

MassiveScenario (Ousidhoum et al., 2024). MassiveScenario est un autre sous-ensemble de l'ensemble de données MASSIVE, où les énoncés sont étiquetés par scénario ou domaine (par exemple, voyage, finance). Dans AfriMTEB, il est traité comme une tâche de classification standard à étiquette unique.

## A.2.4 Jeux de données de classification multi-étiquettes

EmotionAnalysisPlus (Muhammad et coll., 2025c). EmotionAnalysisPlus est un jeu de données de classification d'émotions multi-étiquettes où chaque texte peut exprimer simultanément plusieurs émotions (par exemple, joie, colère, tristesse). Contrairement à l'analyse de sentiments, cette tâche nécessite de modéliser des états affectifs qui se chevauchent. Il est inclus dans AfriMTEB pour évaluer les capacités de prédiction multi-étiquettes dans les langues africaines.

## A.2.5 Jeux de données de similarité sémantique textuelle

SemRel24STS (Ousidhoum et al., 2024). SemRel24STS est un ensemble de données de similarité textuelle sémantique où les paires de phrases sont annotées avec des scores de similarité gradués. Les modèles sont évalués en corrélant la similarité basée sur les plongements avec les jugements humains. Ce jeu de données teste une sensibilité sémantique fine plutôt que des décisions par catégories.

## A.2.6 Ensembles de données de récupération

Belebele (Bandarkar et al., 2024b). Belebele est un benchmark de récupération multilingue dérivé des données de compréhension en lecture. Compte tenu d'une requête (souvent une question), la tâche consiste à récupérer le passage le plus pertinent d'un ensemble de candidats. Il évalue la performance de récupération interlingue dans des conditions réalistes de style QA.

MIRACL et MIRACLRetrievalHardNegatives (Zhang et al., 2023). MIRACL est un référentiel de recherche d'information multilingue à grande échelle couvrant de nombreuses langues. Les requêtes sont associées à de grandes collections de documents, et les modèles doivent récupérer les passages pertinents. La variante Hard Negatives augmente la tâche avec des passages non pertinents difficiles, rendant le classement plus difficile et discriminant.

MrTidy (Zhang et coll., 2021), XQuAD (Artetxe et coll., 2020), XM3600T2I (Thapliyal et coll., 2022). Ces ensembles de données étendent l'évaluation de la récupération à différents domaines et modalités. MrTidy et XQuAD se concentrent sur la récupération basée sur le texte, tandis que XM3600T2I évalue la récupération interlingue texte-image. Ensemble, ils élargissent l'évaluation de la récupération au-delà de la recherche de documents standard.

## A.2.7 Ensembles de données de clustering

SIB200ClusteringFast (Adelani et coll., 2024). Cet ensemble de données est dérivé du SIB-200 et évalue le regroupement des sujets. Les textes doivent être regroupés en clusters correspondant aux étiquettes de sujets de référence, en utilisant uniquement la similarité de plongement et des algorithmes de regroupement tels que k-means.

MasakhaNEWSClusteringP2P et MasakhaNEWSClusteringS2S (Adelani et al., 2023). Ces ensembles de données formulent des tâches de clustering à partir d'articles MasakhaNEWS en utilisant différents protocoles de clustering. Ils évaluent si les plongements induisent une structure thématique significative dans le texte des actualités africaines.

## A.2.8 Ensembles de données de reclassement

MIRACLReranking (Zhang et al., 2023). MIRACLReranking est une tâche de classement fine construite sur MIRACL. Étant donné une requête et un petit ensemble de passages candidats, l'objectif est de les reclasser par pertinence. Cette tâche se concentre sur un ordre précis plutôt que sur une récupération grossière, testant la puissance discriminative des plongements.

p16-02.png

Tableau 5 : Configurations clés d'entraînement utilisées pour l'ajustement fin.

## A.3 Descriptions des modèles de référence

mmBERT-base (Marone et al., 2025) est un encodeur multilingue moderne entraîné sur plus de 3T tokens couvrant >1 800 langues, étendant ModernBERT (Warner et al., 2025) (encodeur rapide avec long contexte) au régime multilingue. La recette d'entraînement introduit un apprentissage de langues recuit de style curriculum, un masquage inverse et un échantillonnage basé sur la température pour mettre l'accent sur les langues peu dotées tout en conservant de fortes performances sur les langues bien dotées. Les résultats rapportés montrent que mmBERT-base dépasse les encodeurs multilingues antérieurs tels que XLM-R sur les bancs d'essai standard de NLU et de récupération, s'approchant de ModernBERT uniquement en anglais sur GLUE malgré le fait d'être entraîné principalement sur des données non anglaises. L'inférence suit l'utilisation standard de l'encodeur (pooling moyen sur les derniers états cachés et normalisation L2).

KaLM-Embedding (Hu et al., 2025) est une famille de plongements multilingue qui privilégie la qualité des données d'entraînement plutôt que la simple échelle, combinant (i) des exemples synthétiques basés sur des personas distillés à partir de LLM, (ii) un filtrage de cohérence de classement, et (iii) un regroupement de tâches semi-homogène pour un apprentissage contrastif efficace. De nombreux points de contrôle publics sont construits sur des backbones Qwen2 compacts (par exemple, ∼0,5B) et des variantes ajustées par instructions pour la récupération et la similarité sémantique en aval. Les rapports techniques décrivent les mises à jour v1.5/v2 avec une curation des données et une stratégie d'apprentissage améliorées, offrant de solides performances MTEB pour leur taille.

Qwen3-Embedding (0.6B / 4B / 8B) (Zhang et al., 2025) est une série d'encodeurs denses conçue pour les plongements de texte et le reclassement, proposée en tailles 0.6B/4B/8B avec une fenêtre de contexte de 32k tokens et une couverture de 100+ langues. Les modèles sont sensibles aux instructions et prennent en charge des dimensions de sortie flexibles (via une troncature de préfixe de style MRL), avec des tailles de plongement maximales typiques de 1 024 (0.6B), 2 560 (4B) et 4 096 (8B) ; des modèles reclasseurs correspondants sont disponibles à chaque taille. L'entraînement utilise les LLMs Qwen3 à la fois comme squelettes et comme synthétiseurs de données à travers les domaines et les langues, améliorant la robustesse pour les tâches de récupération et de reclassement. L'inférence utilise le pooling moyen et la normalisation L2; les piles de déploiement communes exposent une dimensionnalité de sortie sélectionnable par l'utilisateur pour les compromis entre stockage et latence.

BGE-M3 (Chen et al., 2024) est un modèle de plongement polyvalent unifiant trois capacités dans un seul encodeur : Multi-Fonctionnalité (recherche dense, multi-vecteurs et creuse), Multilingue (100+ langues), et Multi-Granularité (robuste des courtes requêtes aux longs documents, jusqu'à ∼8 192 tokens). Le pipeline d'entraînement utilise l'auto-distillation de connaissances à travers les fonctions de recherche pour aligner les représentations et permet une recherche hybride sans changer de modèle. Il est largement utilisé comme base de référence multilingue pour la récupération, le regroupement et la classification.

mE5-Large et mE5-Large-Instruct (Wang et al., 2024c) sont des membres multilingues de la famille E5 construits sur XLM-RoBERTa-large (Conneau et al., 2020), entraînés avec une recette en deux étapes qui effectue d'abord un pré-entraînement contrastif faiblement supervisé sur environ un milliard de paires de textes multilingues, puis un ajustement fin supervisé sur des tâches de plongement soigneusement sélectionnées ; la variante instruction formate en outre la supervision avec des instructions de tâche concises pour spécialiser les représentations pour la récupération et les tâches connexes. Les deux utilisent un encodeur à 24 couches qui produit des vecteurs à 1 024 dimensions et héritent d'une large couverture (en 100 langues) de la dorsale XLM-RoBERTa. Au moment de l'inférence, ils suivent les conventions de l'invite E5 (par exemple, les entrées de style requête/passage), appliquent un pooling moyen sur les derniers états cachés et normalisent L2 la sortie, donnant des performances solides sur les bancs d'essai de récupération, de similarité sémantique, de regroupement et de classification dans des contextes monolingues et interlingues.

gte-Qwen2-7B-instruct (Li et al., 2023b) est un modèle de plongement textuel général ajusté par instructions de 7 milliards de paramètres, construit sur Qwen2-7B, visant à obtenir des plongements multilingues de haute qualité avec une fenêtre de contexte de 32k. À sa sortie, il a rapporté les meilleurs scores sur les sous-ensembles anglais/chinois de MTEB, reflétant un mélange d'entraînement qui combine des objectifs contrastifs de style instructionnel et des négatifs soigneusement sélectionnés. Il est utilisé comme référence solide parmi les grands modèles pour la récupération, le reclassement et la similarité sémantique.

GritLM-7B (Muennighoff et al., 2024) unifie la génération et les plongements dans un seul modèle via l'ajustement par instructions qui est génératif et représentationnel (GRIT). Un composant de modélisation personnalisé ajoute des chemins d'attention bidirectionnelle afin que le même squelette puisse fonctionner comme un encodeur puissant pour les plongements sans sacrifier la performance générative (Muennighoff et al., 2024). L’article rapporte les résultats MTEB de niveau SOTA pour les modèles ouverts de classe 7B aux côtés de benchmarks génératifs solides, démontrant qu’un seul modèle peut exceller dans les deux modalités (Muennighoff et al., 2024).

Linq-Embed-Mistral (Kim et al., 2024) est un modèle de plongement basé sur Mistral-7B développé avec une création, un filtrage et une extraction de négatifs difficiles adaptés à la tâche pour améliorer la qualité de la récupération. Le rapport technique et la fiche modèle documentent les scores de récupération MTEB de premier plan à la sortie (par exemple, une moyenne d'environ 68,2 sur 56 jeux de données ; score de récupération d'environ 60,2), obtenus grâce à un ordre homogène des tâches et des stratégies d'ajustement fin de tâches mixtes. Il est fréquemment utilisé comme baseline d'encodeur 7B compétitif pour la récupération dense.

SFR-Embedding-Mistral (Meng et al., 2024) applique l'apprentissage par transfert sur E5-mistral-7b-instruct et Mistral-7B-v0.1, avec un entraînement multitâche supplémentaire et un échantillonnage négatif optimisé visant les tâches de récupération. Les documents publics le positionnent comme un modèle de plongement de 7B performant pour les charges de travail de recherche, de regroupement et de classification.

E5 Mistral 7B Instruct (Wang et al., 2024b) initialise la recette d'ajustement par instructions E5 à partir de Mistral-7B-v0.1, produisant un encodeur de 7B spécialisé pour les plongements sensibles aux instructions. Comme pour les autres variantes E5, l'inférence bénéficie des instructions de tâche ainsi que des préfixes "query:/passage:", et le pooling moyen avec normalisation L2 est utilisé pour les vecteurs finaux. Il sert à la fois de référence compétitive et de base pour un apprentissage par transfert ultérieur (par exemple, SFR-Embedding-Mistral).

Gemini Embedding-001 (Lee et al., 2025) est le modèle de plongement de texte multilingue de Google disponible via l'API Gemini et Vertex AI, entraîné avec Matryoshka Representation Learning (MRL) de sorte que les préfixes vectoriels principaux restent utiles à des dimensions plus petites. La sortie par défaut est de 3 072 dimensions, mais les API permettent de définir la dimensionnalité de sortie (par exemple, 1 536 ou 768) avec une perte de qualité minimale, permettant des compromis de stockage / latence flexibles. Le modèle prend en charge plus de 100 langues et a obtenu des résultats solides sur le MTEB multilingue depuis ses premières versions.

## A.4 Statistiques détaillées de la qualité de traduction automatique

Pour évaluer la qualité des données de traduction automatique utilisées dans AfriMTEB, nous nous appuyons sur l'évaluation automatique avec SSA-COMET (Li et al., 2025). SSA-COMET est une métrique récemment publiée, entraînée sur SSA-MTE, un vaste jeu de données d'évaluation annoté par des humains couvrant 13 paires de langues africaines avec plus de 63 000 jugements au niveau des phrases. Comparé aux métriques précédentes axées sur l'Afrique comme AfriCOMET, SSA-COMET offre une meilleure corrélation avec les notations humaines et une robustesse accrue dans les contextes peu dotés.

p18-01.png

Tableau 6 : Nombre de paires de traduction conservées après filtrage avec SSA-COMET à trois seuils. Des seuils plus bas donnent plus de données, tandis que des seuils plus stricts conservent moins d'exemples mais de meilleure qualité.

À partir du tableau 6, nous observons un compromis clair entre la taille et la qualité des ensembles de données. À un seuil assoupli de 0,67, plus de 430 000 paires de phrases sont conservées, assurant une large couverture dans les neuf langues cibles. L'augmentation du seuil à 0,75 réduit le pool à environ 60 000 exemples, ce qui permet de trouver un équilibre entre le filtrage du bruit et la préservation de données d'entraînement suffisantes. Au seuil le plus strict de 0,80, seulement 7,5k paires restent, indiquant que les traductions de haute qualité sont relativement rares. Des différences au niveau des langues sont également évidentes : le swahili, l'oromo et le kinyarwanda contribuent systématiquement au plus grand nombre de paires, tandis que l'igbo et l'amharique subissent les réductions les plus marquées sous un filtrage plus strict, reflétant la variation de la qualité de la TA entre les langues.

p18-02.png

Tableau 7 : Nombres actualisés de paires de traduction retenues après filtrage avec SSA-COMET à trois seuils.

## A.5 Résultats détaillés d'AfriMTEB-Lite

Le tableau 11 montre les résultats complets de tous les ensembles de données et langues évalués dans AfriMTEB-Lite.

## A.6 Signification statistique

Pour quantifier la robustesse des améliorations observées de AfriE5 par rapport à mE5, nous effectuons une analyse de signification bootstrap appariée sur AfriMTEB-Lite et AfriMTEB-Full.

Pour AfriMTEB-Lite, nous traitons chaque langue dans une tâche comme une observation et calculons les différences appariées ∆ = AfriE5 − mE5 par cellule tâche-langue. Nous effectuons ensuite 10 000 rééchantillonnages bootstrap appariés sur les langues et rapportons (i) la différence moyenne ∆ (en points absolus), (ii) les intervalles de confiance à 95 % obtenus par la méthode des percentiles, et (iii) les valeurs p unilatérales pour l'hypothèse nulle H<sub>0</sub> : ∆ ≤ 0. Les résultats détaillés sont présentés au tableau 8.

Tableau 8 : Signification statistique des tâches AfriMTEB-Lite. Différence moyenne de performance ∆ = AfriE5 − mE5 (en %), intervalles de confiance à 95 % (IC), et valeurs p unilatérales (H<sub>0</sub> : ∆ ≤ 0) estimées via bootstrap apparié sur les langues.

p19-01.png

Sur AfriMTEB-Lite, 9 tâches sur 12 montrent des améliorations statistiquement significatives à p < 0,05, et les moyennes macro et micro sont significatives. Les gains les plus importants apparaissent sur AfriXNLI, SIB-200 (14 classes), le clustering SIB-200, AfriSenti, et la récupération Belebele, tandis que Flores bitext mining montre une petite régression.

Pour AfriMTEB-Full, nous regroupons les cellules tâche-langue en huit catégories rapportées dans l'article principal (extraction de bitextes, classification, regroupement, classification multi-étiquettes, classification de paires, reclassement, récupération et STS). Dans chaque catégorie, nous calculons à nouveau les différences appariées par cellule et appliquons la même procédure de bootstrap appariée de 10 000 rééchantillonnages. Le tableau 9 rapporte la différence moyenne, les intervalles de confiance à 95 %, les valeurs p unilatérales et le nombre de cellules par catégorie.

AfriE5 surpasse significativement mE5 dans quatre des huit catégories (classification multi-étiquettes, classification par paires, reclassement, récupération), tandis que l'extraction de bitextes et STS montrent de petites régressions non significatives. La moyenne macro globale est significativement positive, tandis que la moyenne micro ne l'est pas, en grande partie parce que la grande catégorie de classification ne montre que de petits gains non significatifs.

Tableau 9 : Signification statistique par catégorie (AfriMTEB-Full). Différence moyenne de performance ∆ = AfriE5 − mE5 moyennée sur toutes les tâches/langues au sein de chaque catégorie. Les valeurs p sont calculées via un bootstrap apparié.

p19-02.png

## A.7 Entraînement avec plusieurs graines aléatoires

Pour évaluer la stabilité d'AfriE5 sous notre recette d'entraînement à GPU unique, nous entraînons en outre trois instances d'AfriE5 avec différentes graines aléatoires (42, 123, 456), en gardant tous les autres hyperparamètres et données fixes. Le tableau 10 présente les résultats d'AfriMTEB-Lite pour mE5, l'exécution principale d'AfriE5 rapportée dans l'article principal, et les trois exécutions avec d'autres graines aléatoires.

Parmi les trois graines aléatoires supplémentaires, la moyenne macro globale AfriMTEB-Lite ne varie que de 63,5 à 63,6 (contre 63,7 pour la campagne principale AfriE5). Les scores par tâche sont également très cohérents, avec des différences généralement bien inférieures à un point absolu et aucun renversement systématique de la tendance de performance par rapport à mE5. Cela confirme que notre procédure d'adaptation est stable par rapport à l'initialisation aléatoire et à l'ordre des données, même sous un budget de calcul modeste (une seule A100, une époque sur l'ensemble d'entraînement filtré).

p20-01.png

Tableau 10 : Résultats d'AfriMTEB-Lite. Performance moyenne des modèles de plongement à travers neuf langues africaines (AMH, GAZ, HAU, IBO, KIN, SWA, XHO, YOR, ZUL) sur 12 tâches. Les colonnes rapportent les moyennes au niveau des tâches, et la dernière colonne donne la moyenne macro non pondérée à travers les tâches. Les meilleurs scores par colonne sont mis en évidence en gras.

p21-01.png

Tableau 11 : Performance par tâche et par langue. Comparaison des modèles sélectionnés pour toutes les langues africaines pour chaque tâche.
