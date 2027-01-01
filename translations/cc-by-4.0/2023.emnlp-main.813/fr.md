> Machine translation (fr) of "XLM-V: Overcoming the Vocabulary Bottleneck in Multilingual Masked Language Models" by Davis Liang, Hila Gonen, Yuning Mao, Rui Hou, Naman Goyal, Marjan Ghazvininejad, Luke Zettlemoyer, Madian Khabsa, https://aclanthology.org/2023.emnlp-main.813/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## XLM-V: Surmonter le goulot d'étranglement du vocabulaire dans les modèles de langage masqué multilingues

Davis Liang, Hila Gonen, Yuning Mao, Rui Hou, Naman Goyal, Marjan Ghazvininejad, Luke Zettlemoyer, Madian Khabsa

**Affiliations**  
Davis Liang  
Hila Gonen  
Yuning Mao  
Rui Hou  
Naman Goyal  
Marjan Ghazvininejad  
Luke Zettlemoyer  
Madian Khabsa  
Meta AI

## Résumé

Les grands modèles de langage multilingues reposent généralement sur un vocabulaire unique partagé entre plus de 100 langues. Au fur et à mesure que ces modèles ont augmenté en nombre de paramètres et en profondeur, la taille du vocabulaire est restée largement inchangée. Ce goulot d'étranglement du vocabulaire limite les capacités de représentation des modèles multilingues comme XLM-R. Dans cet article, nous introduisons une nouvelle approche pour passer à de très grands vocabulaires multilingues en réduisant l'importance du partage de tokens entre langues avec peu de chevauchement lexical et en attribuant une capacité de vocabulaire pour atteindre une couverture suffisante pour chaque langue individuelle. Les tokenisations utilisant notre vocabulaire sont généralement plus sémantiquement significatives et plus courtes par rapport à XLM-R. En nous appuyant sur ce vocabulaire amélioré, nous entraînons XLM-V, un modèle de langage multilingue avec un vocabulaire d'un million de tokens. XLM-V surpasse XLM-R sur chaque tâche que nous avons testée, allant de l'inférence en langage naturel (XNLI), aux systèmes de questions-réponses (MLQA, XQuAD, TyDiQA), jusqu'à la reconnaissance d'entités nommées (WikiAnn). XLM-V est particulièrement efficace sur les tâches en langues peu dotées et surpasse XLM-R de 11,2 % et 5,8 % en valeur absolue sur MasakhaNER et Americas NLI, respectivement.

## 1 Introduction

Bien que les modèles de langage multilingues aient vu leur nombre de paramètres et leur profondeur augmenter au fil du temps, la taille du vocabulaire est largement restée inchangée : mBART (680M paramètres ; Liu et al. 2020), XGLM (7,5 Md paramètres, Lin et al. 2021), XLM-R XXL (10,7 Md paramètres ; Goyal et al. 2021), mT5 XXL (13 Md paramètres ; Xue et al. 2020) et BLOOM (176 Md paramètres ; Scao et al. 2022) partagent tous la même taille de vocabulaire de 250K tokens que XLM-R base (Conneau et al., 2019), un modèle de 250M paramètres.

Pour des modèles comme mT5 et XLM-R, ce vocabulaire de 250K est partagé entre plus de 100 langues. Sans compter les tokens partagés, cela se traduit par une moyenne de 2 500 tokens uniques par langue, remettant en question la capacité du vocabulaire à représenter la sélection diversifiée de langues qu'il était destiné à modéliser. Par exemple, il y a 8 105 caractères dans le tableau des caractères chinois standard généraux et plus de 100 000 caractères uniques au total ; le nombre de mots chinois couramment utilisés (composés de plusieurs caractères) est encore plus grand (Wikipedia, 2023). En fait, des travaux antérieurs ont déjà montré que ce goulot d'étranglement du vocabulaire nuit aux performances des modèles multilingues dans les systèmes de questions-réponses et l'étiquetage de séquences où une compréhension approfondie au niveau des tokens et des séquences est essentielle (Wang et al., 2019).

Dans cet article, nous construisons un grand vocabulaire multilingue en tenant compte de deux principes fondamentaux: (1) les vocabulaires peuvent être améliorés en mettant moins l'accent sur le partage de jetons entre les langues avec peu de chevauchement lexical et (2) une allocation appropriée de la capacité de vocabulaire pour les langues individuelles est cruciale pour s'assurer que les différentes langues sont bien représentées. Ensuite, nous montrons que notre nouveau vocabulaire présente des caractéristiques favorables, y compris la capacité de produire fréquemment des tokenisations sémantiquement significatives tout en réduisant la sur-tokenisation pour les langues à faibles ressources. Enfin, nous présentons XLM-V, le premier modèle de langage multilingue avec un vocabulaire d’un million de jetons entraîné sur 2,5 To de données de Common Crawl (Conneau et al., 2019).

Nos principales contributions sont les suivantes :

Dans la section 3, nous présentons notre méthode de construction de grands vocabulaires multilingues. Plus précisément, nous améliorons l'algorithme de clustering de langues de Chung et al. (2020) en construisant de meilleures représentations vectorielles pour les langues individuelles et nous exploitons Zheng et al. (2021) pour améliorer les affectations de capacité de vocabulaire pour chaque cluster.

Dans la section 5, nous démontrons que XLM-V surpasse les références comparables ayant la même taille de vocabulaire sur XNLI. De plus, XLM-V surpasse XLM-R sur toutes les tâches de compréhension du langage multilingue que nous avons testées (y compris XNLI, WikiAnn, MLQA, XQuAD et TyDiQA) en moyenne de 3,5 points absolus. XLM-V se comporte particulièrement bien sur les jeux de données d'évaluation pour langues peu dotées comme AmericasNLI et MasakhaNER, surpassant XLM-R de 5,8 % d'exactitude absolue et de 11,2 % de F1 absolue, respectivement.

Enfin, dans la section 6, nous fournissons des exemples et des analyses quantitatives pour comparer notre nouveau vocabulaire à diverses références. Plus particulièrement, nous présentons des preuves montrant que l'extension du vocabulaire au-delà de 1M tokens peut dégrader les performances des tâches en aval.

## 2 Contexte

## 2.1 Sentencepiece

Le modèle de langage Unigram (ULM) de Kudo et Richardson (2018) est un algorithme populaire de segmentation de sous-mots utilisé pour construire des vocabulaires. ULM commence avec un vocabulaire initial important qui est progressivement élagué pour maximiser la vraisemblance du corpus d'entraînement (sous un modèle de langage unigramme des tokens) jusqu'à ce que le nombre de tokens tombe en dessous d'un seuil de taille de vocabulaire prédéterminé, |V|. Pendant la tokenisation, ULM décode la segmentation la plus probable d'une séquence par l'algorithme de Viterbi (Viterbi, 1967). Cette méthode est utilisée à la fois par XLM-R et par notre travail.

## 2.2 Clustering

Chung et al. (2020) ont proposé une approche de construction de vocabulaire multilingue qui équilibre le compromis entre l'optimisation du partage de sous-mots interlingues et la nécessité d'une représentation robuste des langues individuelles.

Leur procédure pour construire un vocabulaire multilingue comporte plusieurs étapes. Tout d'abord, les auteurs entraînent des modèles sentencepiece individuels pour chaque langue : pour chaque langue l dans l'ensemble des langues L, un vocabulaire V<sup>l</sup> est généré. Ensuite, ils créent le lexique partagé V<sup>L</sup> en prenant l'union de chaque vocabulaire spécifique à la langue, V<sup>L</sup> = ∪<sub>l∈L</sub>V<sup>l</sup>. Ensuite, pour chaque langue l, ils construisent un vecteur binaire v<sup>l</sup> de dimension |V<sup>L</sup>| qui représente le lexique de l. Chaque composante de v<sup>l</sup> correspond à un sous-mot dans V<sup>L</sup>. En d'autres termes, le vecteur binaire v<sup>l</sup> contient un 1 correspondant à chaque sous-mot présent dans le vocabulaire de l. Une illustration de cette étape est présentée dans la Figure 1. Ensuite, les auteurs regroupent les vecteurs binaires pour regrouper les langues lexicalement similaires. Enfin, ils construisent un vocabulaire pour chaque cluster et combinent les vocabulaires par cluster pour former un vocabulaire multilingue unifié.

## 2.3 Allocation de vocabulaire

Zheng et al. (2021) ont proposé la log-probabilité moyenne (ALP) pour évaluer la capacité d'un vocabulaire à représenter une langue particulière. Spécifiquement, étant donné un corpus monolingue composé de phrases D<sub>i</sub> = {s<sub>1</sub>, ..., s<sub>|Di|</sub>} de la i-ème langue et tokenisé avec un vocabulaire V, la probabilité logarithmique moyenne est définie comme ;

p02-01.png

où s<sup>k</sup><sub>j</sub> est le k-ième sous-mot de la phrase s<sub>j</sub> et p<sub>uni</sub>(·) est la distribution d'unigrammes comptée sur le corpus monolingue D<sub>i</sub>. Les auteurs montrent d'abord que l'ALP est fortement corrélée avec la performance des tâches en aval et proposent ensuite un algorithme glouton pour déterminer la capacité de vocabulaire souhaitée pour les langues individuelles dans le vocabulaire multilingue.

## 3 Méthodologie

## 3.1 Construction du vocabulaire

Dans cette sous-section, nous décrivons notre méthode de construction de vocabulaires multilingues. Dans les grandes lignes, nous (1) entraînons des modèles sentencepiece monolingues individuels (SPM) pour chaque langue de notre jeu de données à l'aide de l'algorithme Unigram Language Model (ULM) (Kudo and Richardson, 2018), (2) utilisons les vocabulaires par langue pour construire des vecteurs de représentation lexicale pour chaque langue, (3) regroupons les vecteurs de représentation lexicale à l'aide de K-Means, attribuons des capacités de vocabulaire pour chaque cluster à l'aide de l'ALP, puis construisons des vocabulaires par cluster à l'aide de l'algorithme ULM, et (4) créons le vocabulaire multilingue final en prenant l'union des vocabulaires pour chaque cluster.

## Entraînement des SPM monolingues

Pour acquérir les données nécessaires à la construction du vocabulaire, nous effectuons un échantillonnage avec une température t = 2 afin d'échantillonner 1 milliard de lignes de texte à partir de CC100 (en suréchantillonnant les langues peu dotées et en sous-échantillonnant les données des langues bien dotées). Ensuite, pour chaque langue dans CC100, nous entraînons un modèle sentencepiece spécifique à la langue avec une taille de vocabulaire de 30 000 (par langue) en utilisant ces données.

p03-01.png

Tableau 1: Résultats du clustering lexical pour XLM-V avec un nombre de clusters k = 8 et une capacité de vocabulaire totale de 1M.

p03-02.png

Figure 1 : Comme Chung et coll. (2020), nous utilisons également les vocabulaires sentencepiece par langue comme « empreinte lexicale » pour le regroupement. Toutefois, au lieu d'utiliser des vecteurs binaires, nous utilisons la log-probabilité de l'unigramme.

## Construire des empreintes lexicales

Nous construisons ensuite une représentation vectorielle de chaque langue en utilisant les vocabulaires de chaque langue comme le montre la figure 1. Contrairement à Chung et al. (2020), où une langue est représentée par un vecteur binaire contenant un 1 correspondant à chaque sous-mot présent dans le vocabulaire de cette langue, nous utilisons plutôt le logarithme négatif de la probabilité que chaque token apparaisse dans le corpus monolingue de la langue respective. Nous émettons l'hypothèse que le fait de pondérer chaque token par sa probabilité d'apparition représente mieux l'empreinte lexicale d'une langue.

## Clustering et allocation de capacité

Ensuite, nous construisons des clusters de langues et entraînons des modèles sentencepiece pour chaque cluster afin de décourager le partage de vocabulaire entre des langues lexicalement différentes. Avant l'entraînement des modèles sentencepiece par cluster, nous devons d'abord décider de la taille du vocabulaire, ou capacité de vocabulaire, à allouer à chaque cluster. Malheureusement, nous avons constaté que la méthode d'attribution des capacités de vocabulaire utilisée par Chung et al. (2020) (c'est-à-dire proportionnellement à l'union ensembliste des vocabulaires par langue dans chaque cluster) a abouti à plusieurs clusters avec une capacité de vocabulaire déficiente. Par exemple, le cluster c<sub>2</sub> dans le Tableau 1 (un cluster plus petit qui contient des langues lexicalement diverses : chinois simplifié, chinois traditionnel et japonais) s'est vu attribuer une capacité de seulement 28 593 tokens.

Nous utilisons plutôt les allocations de capacité de vocabulaire par langue (Zheng et al., 2021) optimisées pour l’ensemble de données CC100. En procédant ainsi, la capacité de vocabulaire attribuée à c<sub>2</sub> a été augmentée à 102 722. Pour chaque langue peu dotée (en queue de distribution) qui n'était pas couverte dans Zheng et al. (2021), nous attribuons un budget de vocabulaire de 2 000 tokens. Plutôt que d'utiliser directement les allocations de vocabulaire, nous prenons leurs valeurs relatives et les redimensionnons pour que leur somme soit égale à la capacité de vocabulaire de notre choix (par exemple 1M, 2M, etc.). Enfin, nous effectuons un clustering K-Means avec k = 8, basé sur des expériences de Chung et al (2020) montrant que k = 8 donne les meilleures performances sur les tâches en aval. Nous nous attendons à ce que le nombre idéal de clusters varie non pas en fonction du nombre de langues, mais plutôt en fonction de l'identité de ces langues et de leurs similitudes respectives.

## Le vocabulaire final

Pour chaque cluster résultant, nous entraînons des modèles sentencepiece par cluster et combinons les vocabulaires de chaque cluster en un seul vocabulaire multilingue. Le vocabulaire final est constitué de 901 629 tokens (les 98 371 tokens restants se chevauchant entre les 8 clusters), ce qui signifie qu'en moyenne plus de 90 % des tokens appris dans chaque cluster sont uniques.

## 3.2 Entraînement du modèle

Pour prétraîner notre modèle, nous suivons la même procédure d'entraînement que XLM-R (Conneau et al., 2019). Plus précisément, nous utilisons le jeu de données CC100 avec une température d'échantillonnage de 0,3 pour augmenter la quantité d'exemples de langues à faible et moyenne ressource vus pendant l'entraînement. Nous utilisons l'optimiseur Adam (Kingma et Ba, 2014) avec les paramètres par défaut (β<sub>1</sub>, β<sub>2</sub>) et ϵ de (0,9, 0,98) et 1e-6, respectivement. Nous utilisons un taux d'apprentissage de 6e-4, un préchauffage de 15 000 étapes, une taille de lot de 8 192 répartie sur 256 GPU A100, et nous entraînons pour un total de 1,5 million d'itérations. Chaque lot se compose d'exemples concaténés jusqu'à la longueur de séquence maximale de 512. Nous préentraînons le modèle en utilisant la tâche de modélisation de langage masqué (MLM) (Devlin et al., 2018) avec le taux de masquage standard de 15 %.

L'augmentation de la taille du vocabulaire peut augmenter considérablement le temps de pré-entraînement en raison de la couche softmax intensive en calcul. Pour remédier à cela, des travaux antérieurs ont utilisé des astuces d'approximation telles que le softmax adaptatif (Baevski et Auli, 2018) et les entrées adaptatives (Joulin et al., 2017). Cependant, nous avons constaté que ces astuces nécessitent des quantités non triviales de réglage et ont entraîné une convergence plus lente et une instabilité d'entraînement accrue. Dans cet article, nous effectuons un pré-entraînement sans aucune astuce d'approximation, notant que cette méthode peut ne pas être réalisable lorsque le vocabulaire est mis à l'échelle au-delà de 2M.

## 4 Configuration expérimentale

## 4.1 Systèmes de référence

Outre l'entraînement de XLM-V, nous construisons également plusieurs références pour comparer notre modèle. Pour construire nos références, nous créons d'abord les vocabulaires respectifs puis nous préentraînons des encodeurs transformeurs (12 couches, équivalent à XLM-R base) en utilisant ces vocabulaires. Pour le reste de l'article, nous utiliserons les noms suivants pour faire référence au vocabulaire et au modèle de manière interchangeable.

## XLM-R (250K)

Le vocabulaire de XLM-R est créé en utilisant la même procédure que (Conneau et al., 2019) en appliquant l'algorithme ULM décrit dans la Section 2 sur un corpus de 1 milliard de lignes de texte échantillonnées à partir de CC100. Le résultat est un vocabulaire multilingue avec 250 002 tokens. Pour nos expériences, nous réutilisons simplement le modèle sentencepiece XLM-R disponible publiquement et le point de contrôle de modèle pré-entraîné de fairseq (Ott et al., 2019).

## XLM-R (1M)

Nous construisons un vocabulaire de 1M tokens en suivant la même approche que XLM-R (250K) avec une capacité de vocabulaire accrue.

## Chung et coll. (2020) (1M)

Nous créons un vocabulaire de jetons de 1M en utilisant l'approche de regroupement lexical de Chung et al., 2020, comme décrit dans la section 2.

## 4.2 Jeux de données

CC100 (Conneau et al., 2019) est un corpus multilingue créé à partir d’un dump Common Crawl pour l’anglais et de douze dumps pour toutes les autres langues. Le corpus résultant contient 2,5 To de données réparties entre 116 langues. Nous utilisons cet ensemble de données exclusivement pour construire des vocabulaires et pré-entraîner nos modèles.

FLoRes-200 (Goyal et al., 2022) est un corpus d’évaluation composé de 3 001 phrases extraites de 842 articles de Wikipédia en anglais et couvrant une variété de sujets et de domaines différents. Ces phrases ont été traduites dans 200 langues par des traducteurs professionnels au moyen d'un processus soigneusement contrôlé.

XNLI (Conneau et al., 2018) demande si une phrase prémisse implique, contredit ou est neutre par rapport à une phrase hypothèse. Des données anglaises issues du crowdsourcing sont traduites en 10 autres langues par des traducteurs humains professionnels et utilisées pour l'évaluation, tandis que les données du Multi-Genre Natural Language Inference Corpus (MultiNLI) (Williams et al., 2018) sont utilisées pour l'entraînement.

MLQA (Lewis et al., 2019) est un jeu de données d'évaluation QA créé en extrayant des phrases en langue cible parallèles à des phrases en anglais de Wikipedia, en réalisant des annotations en anglais par production participative, et en traduisant la question et en alignant les segments de réponse dans une des 6 langues cibles. Il se compose de plus de 12K instances QA en anglais et 5K dans chaque autre langue. L'ensemble d'entraînement de MLQA est SQuAD v1.1 (Rajpurkar et al., 2016).

XQuAD (Artetxe et al., 2019) traduit l'ensemble de développement de SQuAD v1.1 en 10 autres langues grâce à des traducteurs professionnels. L'ensemble de données résultant est utilisé pour l'évaluation. L'ensemble d'entraînement de XQuAD est SQuAD v1.1.

TyDiQA-GoldP (Clark et al., 2020) est un jeu de données de systèmes de questions-réponses couvrant 11 langues typologiquement diverses avec 200K paires QA. Les questions dans TyDiQA sont écrites sans voir les réponses, ce qui conduit à un chevauchement lexical significativement moins important que dans XQuAD ou MLQA. Les langues de TyDiQA sont choisies pour être diverses en ce qui concerne leur typologie. Nous utilisons la version avec passages de référence du jeu de données Typologically Diverse Question Answering.

p05-01.png

Tableau 2 : Résultats globaux sur plusieurs jeux de données multilingues comparant notre modèle aux références XLM et XLM-R. Tous les résultats sont basés sur le transfert interlingue après ajustement fin sur des données en anglais. Nous avons calculé le résultat moyen en utilisant l'exactitude ou la F1 de chaque tâche. « reimpl » est notre ré-implémentation de l'ajustement fin, utilisée à la fois par XLM-R et XLM-V. Veuillez vous référer à l'annexe pour les hyperparamètres spécifiques afin de reproduire chaque résultat. EM signifie correspondance exacte. ANLI fait référence à AmericasNLI et MNER fait référence à MasakhaNER.

NER (Pan et al., 2017) se compose de 48 langues et est basé sur le jeu de données WikiAnn (PAN-X). Les entités nommées ont été automatiquement annotées avec les balises LOC, PER et ORG grâce aux propriétés de la base de connaissances, aux liens interlingues et d'ancrage, à l'autoformation et à la sélection des données. Comme chez (Hu et al., 2020), nous utilisons les partitions dev et test équilibrées de Rahimi et al. (2019).

Americas NLI (Ebrahimi et al., 2021) est une extension de XNLI à 10 langues autochtones des Amériques construite en traduisant un sous-ensemble de XNLI à l'aide de traducteurs humains. Ces langues contiennent des caractéristiques linguistiques intéressantes telles qu'un système riche de suffixes applicatifs (Asháninka), des verbes directionnels (Bribri) et l'incorporation nominale (Wixarika). Actuellement, ces langues sont écrites, parlées et utilisées à titre officiel par des dizaines de milliers à plusieurs millions de personnes en Amérique centrale et du Sud. L'ensemble d'entraînement de Americas NLI est MultiNLI.

MasakhaNER (Adelani et al., 2021) est le premier grand jeu de données, publiquement disponible et de haute qualité, pour la reconnaissance d'entités nommées (NER) dans dix langues africaines, dont l'amharique, le haoussa, l'igbo et d'autres. Les langues couvertes dans ce jeu de données ont des systèmes d'écriture variés et comptent entre 4M et 98M de locuteurs dans des régions d'Afrique de l'Est, de l'Ouest, du Centre et du Nord-Ouest.

## 5 Résultats

## 5.1 Comparaisons utilisant un entraînement partiel

Nous réalisons d'abord une étude pour mesurer l'impact de notre nouveau vocabulaire sur la performance en aval. Plus précisément, nous pré-entraînons un modèle encodeur transformeur de 12 couches en utilisant la modélisation de langage masqué sur le corpus CC100 pour chaque référence ainsi que pour notre méthode proposée. Parce que le pré-entraînement est coûteux, nous limitons la taille de lot à 2 048 et le nombre total d'étapes à 300 000 pour ces expériences. Les résultats de la Figure 2 montrent que notre modèle surpasse toutes les références sur XNLI, y compris XLM-R (1M) de 1,34 % et Chung et al. (2020) de 1,11 % d'exactitude absolue.

p05-02.png

Figure 2 : Nous comparons les performances du même modèle entraîné avec différents vocabulaires sentencepiece. Les modèles sont tous entraînés pour 300K itérations avec une taille de lot de 2 048 sur le corpus CC100.

## 5.2 Modèle entièrement entraîné

Nous évaluons un modèle XLM-V (1M), entraîné sur CC100 pendant 1,5 million d'itérations avec une taille de lot de 8 192, sur plusieurs tâches, y compris l'inférence en langage naturel (XNLI), les systèmes de questions-réponses (MLQA, TyDiQA et XQuAD), la reconnaissance d'entités nommées (WikiAnn) et les tâches de langues peu dotées (AmericasNLI, MasakhaNER). Toutes les tâches tirent parti du transfert interlinguistique du réglage fin en anglais uniquement et sont entraînées à l’aide de la précision float16 avec l’optimiseur AdamW (Loshchilov et Hutter, 2017). Nous utilisons des hyperparamètres sélectionnés en fonction des meilleures performances en anglais sur l'ensemble de développement, et enfin nous évaluons sur l'ensemble de test. Nous compilons tous nos résultats dans le tableau 2 pour XLM-V et XLM-R. Nous incluons également les résultats de XLM (Lample et Conneau, 2019) pour un contexte supplémentaire.

p06-01.png

Tableau 3 : XLM-V surpasse XLM-R en transfert interlingue sur chaque langue de XNLI avec des améliorations particulièrement marquées sur les langues moins dotées en ressources, le swahili et l'ourdou. Nous observons des améliorations similaires sur translate-train-all. Le modèle est entraîné pendant 12 époques (2 époques pour translate-train-all) sur 8 GPU A100 avec une précision float16. Nous utilisons un taux d'apprentissage de 7,5e-6 avec une longueur de séquence maximale de 256, une taille de lot de 16, sans décroissance de poids et sans phase de préchauffage.

p06-02.png

Tableau 4 : Nous présentons les résultats de transfert interlingue zero-shot sur Americas NLI (entraîné sur l'anglais et évalué sur les langues non vues). Notre modèle, XLM-V, surpasse XLM-R avec une large marge et des améliorations considérables sur le quechua et le guarani. Tok. Length (rel.) fait référence à la différence relative dans le nombre moyen de tokens (post-tokenisation) entre XLM-R et XLM-V. XLM-V produit systématiquement des séquences plus courtes post-tokenisation. Le modèle est entraîné pendant 12 époques sur 8 GPU A100 avec une précision float16. Nous utilisons un taux d'apprentissage de 7.5e-6 avec une longueur de séquence maximale de 256, une taille de lot de 16, sans décroissance de poids et sans préchauffage.

Le tableau 2 montre que XLM-V surpasse notre ré-implementation de XLM-R sur tous les jeux de données avec une moyenne de 3,5 points absolus (nous calculons le résultat moyen en utilisant soit l'exactitude soit le F1 de chaque tâche). Dans le tableau 3, nous montrons que XLM-V surpasse XLM-R sur toutes les langues dans le transfert interlingue (entraînement sur l'anglais et évaluation sur d'autres langues) avec des améliorations similaires sur translate-train-all (réglage fin du modèle à la fois sur les ensembles d'entraînement en anglais et traduits). En particulier, nous constatons que XLM-V surpasse systématiquement XLM-R sur les langues peu dotées. Par exemple, dans le tableau 3, nous observons une amélioration de l'exactitude de 4,7 % et 2,9 % sur le swahili (sw) et l'ourdou (ur) sur XNLI. De même, nous montrons un gain moyen de 11,2% F1 sur MasakhaNER, un ensemble de données NER en langue africaine à faibles ressources.

Dans le tableau 4, nous montrons que XLM-V non seulement surpasse systématiquement XLM-R sur l'Americas NLI en transfert croisé zero-shot, mais parvient également à obtenir une amélioration absolue de F1 de 18,2 % sur le quechua (quy) et de 17,2 % sur le guarani (gn). Fait intéressant, le quechua et le guarani sont également les deux langues avec la plus grande baisse relative du nombre moyen de tokens par phrase – suggérant que ces langues sont sur-tokenisées par XLM-R.

## 6 Analyse

## 6.1 Le plafond de Zipf

Nous avons exploré l'entraînement de modèles avec des tailles de vocabulaire supérieures à 1M tokens, mais nous avons constaté que ces modèles ont des performances comparativement moins bonnes sur les tâches en aval. Nous visualisons l'utilité décroissante de l'augmentation de la taille du vocabulaire dans la Figure 3. Plus précisément, nous créons des vocabulaires de 500K, 1M, 1,5M et 2M tokens en utilisant notre méthodologie. Ensuite, nous utilisons ces vocabulaires pour tokeniser le jeu de données FLoRes-200. Pour des tailles de vocabulaire de 500K, 1M et 2M, nous constatons que 99 % du contenu est couvert par seulement 140 337, 197 817 et 243 832 tokens uniques, respectivement.

p07-01.png

Tableau 5 : Nous fournissons des exemples comparant la tokenisation à l'aide du vocabulaire XLM-V par rapport aux références. Nous constatons que notre modèle sentencepiece réduit la sur-tokenisation et peut être étonnamment efficace pour diviser les phrases en segments pseudo-significatifs sans aucun réglage.

p07-02.png

Tableau 6 : Nombre moyen de tokens après tokenisation sur le jeu de données FLoRes-200 pour plusieurs langues bien dotées, moyennement dotées et langues peu dotées. AVG désigne la longueur moyenne tokenisée par phrase à travers toutes les 200 langues dans Flores-200.

p07-03.png

Figure 3 : Nous comparons l'utilisation des tokens de chaque vocabulaire sentencepiece sur le jeu de données FLoRes-200. Nous observons des rendements décroissants lorsque la taille du vocabulaire dépasse 1M tokens.

Nous émettons l’hypothèse que, puisque l’algorithme Unigram LM (Kudo et Richardson, 2018) utilisé pour construire le vocabulaire élague itérativement un grand ensemble initial, comme nous l’avons discuté à la section 2, élargir davantage le vocabulaire équivaut à hériter de jetons de la longue queue d’une distribution zipfienne. Ces plongements de tokens posent problème car ils sont entraînés sur significativement moins de données au cours du pré-entraînement MLM et apprendront des représentations sous-optimales en conséquence. En conséquence, les vocabulaires au-delà d'une certaine taille cesseront d'améliorer les performances du modèle et peuvent potentiellement les dégrader. Un exemple clair de cela est montré dans la Figure 2 où notre modèle avec un vocabulaire de 1M tokens surpasse son homologue de 1,5M tokens entraîné en utilisant une quantité équivalente de données.

## 6.2 Améliorations qualitatives en tokenisation

Le tableau 5 montre quelques exemples tokenisés du chinois (zh), de l'anglais (en), du français (fr), de l'espagnol (es) et de l'allemand (de). Pour les langues dans le même cluster (en, fr, es), notre méthode peut séparer les racines partagées (par exemple narco) du même mot dans différentes langues. Notamment, notre méthode démontre une capacité surprenante à segmenter le chinois sans aucun réglage, en analysant les entités individuelles dans la phrase originale. Par exemple, le tokenizer XLM-V est capable de décomposer de manière significative l'expression 剑桥大学本科生和研究生, traduite par étudiants de premier cycle et étudiants de troisième cycle de l'Université de Cambridge. Plus précisément, la sortie du tokeniseur XLM-V est 剑桥大学(Cambridge University), 本科生(undergraduates), 和(and), et 研究生(postgraduates). Qualitativement, notre tokeniseur effectue fréquemment des tokenisations qui sont sémantiquement significatives, un possible contributeur à l'amélioration des performances en aval.

## 6.3 Sur-tokenisation

Représenter les données d'entrée avec moins de tokens peut accélérer l'inférence, permettre au modèle d'utiliser un contexte plus long, et aider à surmonter la sur-tokenisation pour les langues peu dotées (Rust et al., 2020). Le tableau 6 montre le nombre moyen de tokens résultants (post-tokenisation) pour plusieurs langues dans FLoRes-200. En moyenne, le tokenizer XLM-V renvoie moins de jetons pour les langues à ressources élevées et moyennes tandis que Chung et al. (2020) renvoie le moins de jetons pour les langues à faibles ressources. Dans l'ensemble, XLM-V renvoie 11,5 % de jetons en moins par rapport au tokenizer XLM-R de référence, ce qui signifie que les séquences d'entrée sont en moyenne 11,5 % plus courtes.

p08-01.png

Figure 4 : Nous suivons la vitesse d'entraînement par rapport à la taille du vocabulaire en utilisant une configuration d'entraînement typique sur XNLI : un GPU A100, une taille de lot de 16, une longueur de séquence de 128 et une précision float16. Le texte au-dessus de chaque point indique la taille du vocabulaire.

## 6.4 Vitesse vs. taille

Pour XLM-R, dont la taille du vocabulaire est de 250K tokens, la matrice de plongement du vocabulaire contient 77% des paramètres entraînables du modèle. Pour XLM-V, le vocabulaire de 1 million de tokens représente 93 % des paramètres entraînables du modèle. Bien que la mise à l'échelle du vocabulaire puisse considérablement accroître le nombre de paramètres entraînables d'un modèle, on peut la considérer comme une forme efficace de calcul conditionnel (Bengio et al., 2015) : seule une petite fraction de la matrice de plongement est utilisée pour une entrée donnée. Nous illustrons la relation entre la taille du vocabulaire et la vitesse d'entraînement dans la Figure 4. En augmentant le vocabulaire de 250K à 1M tokens, nous pouvons multiplier par 3,3 le nombre de paramètres entraînables avec une augmentation de seulement 25% du temps d'entraînement.

## 7 Travaux connexes

## 7.1 Modèles sans vocabulaire

Ces dernières années, des modèles sans vocabulaire comme ByT4 (Xue et al., 2022) et CANINE (Clark et al., 2022) ont démontré des performances égales ou supérieures à celles de leurs homologues basés sur la tokenisation de sous-mots. Cependant, un inconvénient constant de ces modèles est une vitesse d'apprentissage et d'inférence plus lente. Par exemple, ByT5 est 6,4 à 9,5 fois plus lent que mT5 (Xue et al., 2020) sur des tâches de classification comme XNLI. CANINE s'en sort mieux, en tirant parti d'optimisations telles que des dimensions de caractères d'entrée inférieures et un sous-échantillonnage important, mais reste encore environ 1,6 fois plus lent qu'une référence BERT comparable. D'autre part, l'utilisation d'un vocabulaire sentencepiece plus grand peut améliorer les performances en aval, augmenter la capacité du modèle et réduire la sur-tokenisation et la couverture des langues peu dotées, le tout avec un impact plus faible sur la latence d'inférence. Nous croyons que les deux directions sont des domaines de recherche utiles et peuvent être explorées simultanément.

## 7.2 Construire de plus grands vocabulaires

Les travaux antérieurs sur l’expansion du vocabulaire (Wang et al., 2019) ont cherché à augmenter le vocabulaire des modèles existants pour résoudre les problèmes hors vocabulaire (OOV) dans les contextes multilingues. Bien que ces résultats puissent être utiles pour améliorer les modèles à sous-mots comme BERT, les modèles sentencepiece rencontrent naturellement beaucoup moins de mots OOV.

Des travaux plus récents sur la construction de vocabulaires plus importants (Chung et al., 2020; Zheng et al., 2021) utilisent des astuces comme le regroupement lexical et des méthodes plus rigoureuses pour l'allocation de vocabulaire ont traité des problèmes liés à la sur-tokenisation et à la couverture du vocabulaire pour les langues peu dotées. Bien que convaincants, ces travaux sont malheureusement limités par les données (les modèles sont entraînés sur Wikipedia, un corpus de pré-entraînement relativement petit) et par l'échelle (le vocabulaire le plus grand exploré était de 500K, seulement deux fois la taille du vocabulaire dans XLM-R). En tant que tels, les modèles résultants sous-performent significativement la référence publique XLM-R. Notre travail vise à combiner et améliorer les méthodes existantes pour la construction de vocabulaires à grande échelle, pré-entraîner avec des jeux de données substantiellement plus grands, et explorer des vocabulaires de 1M tokens et au-delà.

## 8 Conclusion

Dans cet article, nous avons présenté XLM-V, un modèle de langage multilingue avec un vocabulaire de 1M tokens. Nous avons montré que notre modèle surpasse XLM-R, présente des gains importants sur les tâches dans les langues peu dotées, donne des tokenisations sémantiquement significatives, réduit la longueur moyenne des séquences et sert de forme efficace de calcul conditionnel. À l'avenir, nous aimerions étudier davantage le plafond de Zipf discuté dans la Section 6 en augmentant le vocabulaire au-delà de 2M tokens tout en utilisant également plus de données. Une autre direction possible pour les travaux futurs est d'explorer de plus grands vocabulaires multilingues pour les modèles de langage autorégressifs. Enfin, une exploration plus approfondie avec différentes méthodes de clustering telles que le clustering hiérarchique peut s’avérer à la fois intéressante et efficace.

## Limites

Bien que les forces de XLM-V soient évidentes, plusieurs problèmes de scalabilité notables subsistent. Tout d'abord, bien que la mise à l'échelle du vocabulaire soit une forme efficace de calcul conditionnel, elle peut entraîner une augmentation des temps de pré-entraînement en raison de la complexité de calcul du softmax sur l'ensemble du vocabulaire. Nous pensons que ces problèmes peuvent être résolus en adoptant des techniques d'approximation comme la softmax adaptative (Joulin et al., 2017) et les entrées adaptatives (Baevski et Auli, 2018). En outre, la mise à l'échelle du vocabulaire peut également augmenter considérablement l'empreinte mémoire d'un modèle. Cependant, nous pensons que les problèmes liés à la mémoire deviennent moins importants à mesure que nous commençons à travailler avec des modèles plus grands, où le nombre de paramètres hors plongements l'emporte largement sur la taille de la matrice de plongement du vocabulaire.

## Notes

1 Pour un modèle avec une taille de vocabulaire de 1M, chaque itération de pré-entraînement MLM a pris 2,5 fois plus de temps que le même modèle avec un vocabulaire de 250K tokens.

2 Pour les tâches de systèmes de questions-réponses, au lieu de valider les segments sélectionnés après avoir récupéré les n-meilleures réponses, nous proposons de ne récupérer que les segments de réponses n-meilleures qui sont valides (par exemple, les indices de début et de fin du segment font partie du contexte du passage). Cette modification améliore les performances en questions-réponses pour les modèles de référence et XLM-V.

3 Pour les tâches entraînées sur MNLI, nous suivons Conneau et al. (2019) et sélectionnons le point de contrôle avec la meilleure performance moyenne sur toutes les langues.

## Références

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, et al. 2021. Masakhaner: named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

Mikel Artetxe, Sebastian Ruder, and Dani Yogatama. 2019. On the cross-lingual transferability of monolingual representations. arXiv preprint arXiv:1910.11856.

Alexei Baevski and Michael Auli. 2018. Adaptive input representations for neural language modeling. arXiv preprint arXiv:1809.10853.

Emmanuel Bengio, Pierre-Luc Bacon, Joelle Pineau, and Doina Precup. 2015. Conditional computation in neural networks for faster models. arXiv preprint arXiv:1511.06297.

Hyung Won Chung, Dan Garrette, Kiat Chuan Tan, and Jason Riesa. 2020. Improving multilingual models with language-clustered vocabularies. EMNLP.

Jonathan H Clark, Eunsol Choi, Michael Collins, Dan Garrette, Tom Kwiatkowski, Vitaly Nikolaev, and Jennimaria Palomaki. 2020. Tydi qa: A benchmark for information-seeking question answering in typologically diverse languages. Transactions of the Association for Computational Linguistics, 8:454–470.

Jonathan H Clark, Dan Garrette, Iulia Turc, and John Wieting. 2022. Canine: Pre-training an efficient tokenization-free encoder for language representation. Transactions of the Association for Computational Linguistics, 10:73–91.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. arXiv preprint arXiv:1911.02116.

Alexis Conneau, Guillaume Lample, Ruty Rinott, Adina Williams, Samuel R Bowman, Holger Schwenk, and Veselin Stoyanov. 2018. Xnli: Evaluating cross-lingual sentence representations. arXiv preprint arXiv:1809.05053.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805.

Abteen Ebrahimi, Manuel Mager, Arturo Oncevay, Vishrav Chaudhary, Luis Chiruzzo, Angela Fan, John Ortega, Ricardo Ramos, Annette Rios, Ivan Vladimir, et al. 2021. Americasnli: Evaluating zero-shot natural language understanding of pretrained multilingual models in truly low-resource languages. arXiv preprint arXiv:2104.08726.

Naman Goyal, Jingfei Du, Myle Ott, Giri Anantharaman, and Alexis Conneau. 2021. Larger-scale transformers for multilingual masked language modeling. arXiv preprint arXiv:2105.00572.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzman, and Angela Fan. 2022. The flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Junjie Hu, Sebastian Ruder, Aditya Siddhant, Graham Neubig, Orhan Firat, and Melvin Johnson. 2020. Xtreme: A massively multilingual multi-task benchmark for evaluating cross-lingual generalisation. In International Conference on Machine Learning, pages 4411–4421. PMLR.

Armand Joulin, Moustapha Cissé, David Grangier, Hervé Jégou, et al. 2017. Efficient softmax approximation for gpus. In International conference on machine learning, pages 1302–1310. PMLR.

Diederik P Kingma and Jimmy Ba. 2014. Adam: A method for stochastic optimization. arXiv preprint arXiv:1412.6980.

Taku Kudo and John Richardson. 2018. Sentencepiece: A simple and language independent subword tokenizer and detokenizer for neural text processing. arXiv preprint arXiv:1808.06226.

Guillaume Lample and Alexis Conneau. 2019. Crosslingual language model pretraining. arXiv preprint arXiv:1901.07291.

Patrick Lewis, Barlas Oğuz, Ruty Rinott, Sebastian Riedel, and Holger Schwenk. 2019. Mlqa: Evaluating cross-lingual extractive question answering. arXiv preprint arXiv:1910.07475.

Xi Victoria Lin, Todor Mihaylov, Mikel Artetxe, Tianlu Wang, Shuohui Chen, Daniel Simig, Myle Ott, Naman Goyal, Shruti Bhosale, Jingfei Du, et al. 2021. Few-shot learning with multilingual language models. arXiv preprint arXiv:2112.10668.

Yinhan Liu, Jiatao Gu, Naman Goyal, Xian Li, Sergey Edunov, Marjan Ghazvininejad, Mike Lewis, and Luke Zettlemoyer. 2020. Multilingual denoising pretraining for neural machine translation. Transactions of the Association for Computational Linguistics, 8:726–742.

Ilya Loshchilov and Frank Hutter. 2017. Decoupled weight decay regularization. arXiv preprint arXiv:1711.05101.

Myle Ott, Sergey Edunov, Alexei Baevski, Angela Fan, Sam Gross, Nathan Ng, David Grangier, and Michael Auli. 2019. Fairseq: A fast, extensible toolkit for sequence modeling. arXiv preprint arXiv:1904.01038.

Xiaoman Pan, Boliang Zhang, Jonathan May, Joel Nothman, Kevin Knight, and Heng Ji. 2017. Cross-lingual name tagging and linking for 282 languages. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1946–1958.

Afshin Rahimi, Yuan Li, and Trevor Cohn. 2019. Massively multilingual transfer for ner. arXiv preprint arXiv:1902.00193.

Pranav Rajpurkar, Jian Zhang, Konstantin Lopyrev, and Percy Liang. 2016. Squad: 100,000+ questions for machine comprehension of text. arXiv preprint arXiv:1606.05250.

Phillip Rust, Jonas Pfeiffer, Ivan Vulić, Sebastian Ruder, and Iryna Gurevych. 2020. How good is your tokenizer? on the monolingual performance of multilingual language models. arXiv preprint arXiv:2012.15613.

Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, Matthias Gallé, et al. 2022. Bloom: A 176b-parameter open-access multilingual language model. arXiv preprint arXiv:2211.05100.

Andrew Viterbi. 1967. Error bounds for convolutional codes and an asymptotically optimum decoding algorithm. IEEE transactions on Information Theory, 13(2):260–269.

Hai Wang, Dian Yu, Kai Sun, Janshu Chen, and Dong Yu. 2019. Improving pre-trained multilingual models with vocabulary expansion. arXiv preprint arXiv:1909.12440.

Wikipedia. 2023. Table of general standard chinese characters — wikipedia, the free encyclopedia. http://en.wikipedia.org/w/index.php?title=Table%20of%20General%20Standard%20Chinese%20Characters&oldid=1123968033. [Online; accessed 05-January-2023].

Adina Williams, Nikita Nangia, and Samuel R Bowman. 2018. The multi-genre nli corpus.

Linting Xue, Aditya Barua, Noah Constant, Rami Al-Rfou, Sharan Narang, Mihir Kale, Adam Roberts, and Colin Raffel. 2022. Byt5: Towards a token-free future with pre-trained byte-to-byte models. Transactions of the Association for Computational Linguistics, 10:291–306.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2020. mt5: A massively multilingual pre-trained text-to-text transformer. arXiv preprint arXiv:2010.11934.

Bo Zheng, Li Dong, Shaohan Huang, Saksham Singhal, Wanxiang Che, Ting Liu, Xia Song, and Furu Wei. 2021. Allocating large vocabulary capacity for cross-lingual language model pre-training. EMNLP.

## A Annexe

## B Annexe

Nous montrons les résultats par langue pour chaque tâche que nous avons testée. Par souci de reproductibilité, nous fournissons également les hyperparamètres que nous avons utilisés pour affiner le modèle pour chaque tâche.

p11-01.png

Tableau 7 : Résultats MLQA (EM/F1). Le modèle est entraîné pendant 2 époques sur un seul GPU A100 avec une précision float16. Nous utilisons un taux d'apprentissage de 3e-5 avec une longueur de séquence maximale de 512, une taille de lot de 6, pas de décroissance de poids, et pas de préchauffage.

p11-02.png

Tableau 8 : Résultats de TyDiQA-GoldP (EM/F1). Le modèle est entraîné pendant 8 époques sur un seul GPU A100 avec une précision float16. Nous utilisons un taux d'apprentissage de 3e-5 avec une longueur de séquence maximale de 512, une taille de lot de 6, sans décroissance de poids et sans préchauffage.

p11-03.png

Tableau 9 : Résultats XQuAD (EM/F1). Le modèle est entraîné pour 2 époques sur un seul GPU A100 avec une précision float16. Nous utilisons un taux d'apprentissage de 3e-5 avec une longueur de séquence maximale de 512, une taille de lot de 6, pas de décroissance de poids, et pas de préchauffage.

p11-04.png

Tableau 10 : Résultats de NER. Le modèle est entraîné pendant 10 époques sur un seul GPU A100 avec une précision float16. Nous utilisons un taux d'apprentissage de 2e-5 avec une longueur de séquence maximale de 128, une taille de lot de 32, sans décroissance de poids et sans préchauffage.

p11-05.png

Tableau 11 : Nous présentons les résultats de transfert interlingue zero-shot sur MasakhaNER (entraîné sur l'anglais et évalué sur les langues non vues). Le modèle est entraîné pendant 10 époques sur un seul GPU A100 avec une précision float16. Nous utilisons un taux d'apprentissage de 2e-5 avec une longueur de séquence maximale de 128, une taille de lot de 32, sans décroissance de poids et sans préchauffage.
