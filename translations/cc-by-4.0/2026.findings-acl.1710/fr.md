> Machine translation (fr) of "Cross-lingual Matryoshka Representation Learning across Speech and Text" by Yaya SY, Dioula Doucouré, Christophe Cerisara, Irina Illina, https://aclanthology.org/2026.findings-acl.1710/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Apprentissage de représentation Matriochka interlingue entre parole et texte

Yaya SY, Dioula Doucouré, Christophe Cerisara, Irina Illina

**Affiliations**  
Yaya Sy1, Dioula Doucouré2, Christophe Cerisara1, Irina Illina1,  
1LORIA, CNRS, 2Soynade Research,  
Correspondence: 

## Résumé

Les locuteurs de langues sous-représentées font face à la fois à une barrière linguistique, puisque la plupart des connaissances en ligne sont dans quelques langues dominantes, et à une barrière de modalité, puisque l'information est largement basée sur du texte alors que de nombreuses langues sont principalement orales. Nous abordons cela pour le français-wolof en entraînant le premier modèle de plongement bilingue parole-texte Matryoshka, permettant une récupération efficace de texte français à partir de requêtes de parole wolof sans s'appuyer sur des pipelines coûteux de traduction-ASR. Nous présentons des pipelines de curation de données à grande échelle et de nouveaux benchmarks, comparons des stratégies de modélisation et montrons que la fusion de modalités dans un modèle Matryoshka de texte figé est la plus performante. Bien qu'entraîné uniquement pour la récupération, le modèle généralise bien à d'autres tâches, telles que la détection d'intention de parole, indiquant l'apprentissage de représentations sémantiques générales. Enfin, nous analysons les compromis coût-exactitude à travers les dimensions et les rangs de Matryoshka, montrant que l'information est concentrée uniquement dans quelques composants, ce qui suggère un potentiel d'amélioration de l'efficacité. Le code, les modèles et les ensembles de données seront publiés: https://github.com/soynade-research/oolel-embed

## 1 Introduction

## 1.1 Motivation

L'accès à l'information est limité par deux obstacles majeurs. Tout d’abord, une barrière de la langue : la plupart des contenus sont écrits dans quelques langues à ressources élevées. Deuxièmement, une barrière de modalité : les systèmes de recherche d'information supposent des requêtes basées sur du texte, tandis que de nombreuses langues sous-représentées sont principalement orales. Les pipelines traditionnels de traduction ASR en cascade sont coûteux et souffrent de propagation d'erreur. Nous abordons ce problème en entraînant des modèles de représentation Matryoshka interlingues parole-texte, permettant la récupération directe de documents textuels à partir de requêtes orales avec des compromis flexibles précision-coût.

Nous nous concentrons sur le Wolof-Français comme étude de cas représentative et socialement ancrée. Le Wolof est principalement parlé au Sénégal et est surtout oral. En raison de l'histoire coloniale, le contenu administratif, éducatif et informatif pertinent pour les locuteurs wolof est accessible en français, mais de nombreux locuteurs wolof ont une alphabétisation française limitée. Cela crée un déséquilibre critique : l'information destinée aux locuteurs wolof existe sous forme de texte en français, tandis que leur modalité de requête naturelle est la parole wolof, ce qui fait de la récupération interlingue basée sur la parole une solution pratique.

## 1.2 Travaux connexes

Les modèles de langage parlé étendent les LLMs avec la compréhension de la parole en intégrant un encodeur de parole (Wu et al., 2023; Pareras et al., 2025; Lam et al., 2025). Nous ajoutons de manière similaire des capacités de parole aux LLMs de plongement, ce qui reste peu exploré par rapport aux LLMs génératifs.

L'apprentissage de représentations Matryoshka (MRL) (Kusupati et al., 2022) réduit les coûts de déploiement en apprenant des représentations à plusieurs dimensions simultanément, permettant un choix flexible de dimension à l'inférence. Cela a été généralisé aux LLMs vision-langage et audio-visuel (Hu et al., 2024; Cai et al., 2024; Cappellazzo et al., 2025) pour la compression de séquences à différentes granularités. La principale nouveauté de notre travail est que nous étendons cela à la récupération interlingue parole-texte. Nous analysons les compromis performance-coût des matriochkas et de leurs rangs, fournissant des résultats clés sur la façon dont l'information est représentée par les différentes dimensions.

Les modèles de représentation multilingue (Conneau et al., 2019; Devlin et al., 2018; Tang et al., 2020) démontrent un transfert interlingue puissant pour les langues peu dotées mais ne sont généralement pas conçus pour la récupération. Des travaux récents (Schmidt et al., 2024) intègrent un encodeur de traduction automatique massivement multilingue tel que NLLB dans un LLM pour produire des représentations interlingues pour plus de 200 langues. Nous montrons qu'un modèle 10 fois plus petit, augmenté d'une capacité de parole et entraîné principalement sur des données synthétiques bilingues supervisées, prend non seulement en charge la récupération, mais apprend également des représentations robustes qui se transfèrent aux tâches hors récupération.

p02-01.png

Figure 1 : Pipeline de données de parole. Les données brutes sont filtrées via la séparation des sources, la diarisation, la détection de la parole et le filtrage de la qualité. La parole résultante est transcrite, les mauvaises transcriptions (en rouge) sont filtrées, puis utilisées pour générer des documents d'histoires, de dialogues et de billets de blog en français.

Les architectures de type CLIP (Radford et al., 2021) utilisent des encodeurs spécifiques à la modalité avec des objectifs contrastifs. CLAP (Elizalde et al., 2022) étend cela à l'audio-texte. Nous montrons que ces modèles Dual-encoder fonctionnent pour des tâches simples comme la récupération de transcription mais peinent avec la récupération de parole-à-document interlingue exigeante sur le plan sémantique.

## 2 Jeux de données

Pour remédier à la rareté des données de récupération parole wolof-texte français, nous nous appuyons principalement sur des documents synthétiques. Nous décrivons d'abord les pipelines de collecte de données d'entraînement pour les données texte et parole-texte, puis nous présentons les ensembles de données d'évaluation. Dans ce travail, une requête est toute parole ou tout texte utilisé comme requête pour la recherche, qu'il s'agisse d'une question ou non.

## 2.1 Jeux de données d'entraînement

Ensemble de données d'entraînement en texte seul. Nous collectons des données à partir de trois sources: (1) mMARCO français (Bonifacio et al., 2021) avec des requêtes traduites en wolof, (2) des pages web sénégalaises en français, où nous générons synthétiquement des requêtes en français puis les traduisons en wolof. Nous augmentons l'ensemble de données d'entraînement avec (3) ensembles de données de questions-réponses en français, où les questions sont traduites en wolof. Nous ajoutons des paires de traduction wolof-français pour le transfert interlingue. Le jeu de données d'entraînement complet ne contenant que du texte donne 1 176 908 paires de requêtes (Wolof) et de documents (Français), correspondant à 593 284 495 tokens de documents.

Collecte de requêtes vocales en wolof Nous recueillons des données de parole en recherchant manuellement de la parole naturelle et spontanée (podcasts, émissions de radio, etc.) par navigation Web et écoute audio. Nous excluons le contenu lu comme les livres audio. Les données récupérées sur ces sources produisent 1,4 To de parole, mais nécessitent un pré-traitement pour l'entraînement. Nous évaluons plusieurs pipelines de filtrage et en sélectionnons un qui supprime efficacement les longs silences, les backchannels excessifs et les chevauchements inintelligibles. Le pipeline de filtrage est présenté dans la Figure 1. Nous parcourons les 1,4 To d'audio brut et appliquons, dans l'ordre : la séparation des sources pour isoler la parole des autres sons, la diarisation de pyannote (Plaquet et Bredin, 2023 ; Bredin, 2023) pour diviser l'audio par locuteur, et la détection d'activité vocale de Silero-VAD (Team, 2024) pour conserver les segments avec parole. Enfin, nous conservons uniquement les énoncés entre 3 et 30 secondes avec un score de qualité DNSMOS (Reddy et al., 2021) supérieur à 3,2, ce qui donne 860 heures de requêtes vocales en wolof de haute qualité.

Documents français synthétiques. À partir de requêtes vocales en wolof, nous synthétisons des documents en français. Nous transcrivons d'abord la parole wolof à l'aide d'un modèle de langage vocal wolof (Sy et al., 2025), puis nous filtrons les transcriptions en fonction de la perplexité et de la diversité lexicale (rapport mot unique sur mot total), en conservant environ un quart des 860 heures d'origine des paires parole-texte wolof. Les transcriptions wolof filtrées sont traduites en français, et ces traductions sont utilisées pour générer trois types de documents synthétiques avec Gemini-2.5-Flash : des histoires, des dialogues, et des blogposts web.

Jeu de données de suivi d'instructions. Dans les scénarios du monde réel, les bases de données sont hétérogènes : la même entrée peut correspondre à plusieurs documents cibles. Par exemple, pour la même requête de parole wolof, il est possible de récupérer dans la base de données soit la transcription wolof correspondante, soit le document français. Les modèles de plongement de suivi d'instructions (Peng et al., 2024) résolvent ce problème en ajoutant une description de la tâche à la requête. Par conséquent, nous entraînons un modèle de plongement multitâche qui peut être sollicité au moment de l'inférence, plutôt que d'optimiser uniquement la récupération de documents en français. En plus de la récupération de documents, nous incluons la récupération de la traduction de la parole (récupération des traductions françaises de la parole wolof) et la récupération de la transcription (récupération des transcriptions wolof de la parole), ce qui est utile pour des applications telles que la détection de mots-clés. L'annexe A.1 détaille l'ensemble de données pour ces tâches supplémentaires.

## 2.2 Ensembles de données de test

Pour évaluer les modèles, nous introduisons deux bancs d'essai pour la récupération de documents depuis le wolof vers le français. Le premier est dérivé de SIB-Fleurs, un banc d'essai basé sur la partition de test de Fleurs. Le deuxième banc d'essai est basé sur la partition de test de Kallaama (Gauthier et al., 2024). Nous détaillons ensuite les deux benchmarks.

Artefact 1: Jeux de données d'évaluation pour la récupération de documents français à partir de requêtes wolof.

Nous présentons Kallaama-Retrieval-Eval et Fleurs-Retrieval-Eval, deux ensembles de données pour évaluer la récupération de documents français à partir de requêtes texte/parole en wolof.

Fleurs-Retrieval-Eval Parce que la plupart de nos données d'entraînement sont synthétiques, nous évaluons sur un benchmark entièrement naturel. Nous partons de SIB-Fleurs (Schmidt et al., 2025), un ensemble de données multilingue de classification des sujets de parole basé sur la division de test Fleurs (Conneau et al., 2022). En utilisant les traductions françaises de la parole wolof, nous récupérons les documents français les plus pertinents sur le web, et filtrons manuellement les cas où le scraper échoue ou retourne des résultats non pertinents. Les documents récupérés sont utilisés tels quels, sans nettoyage ni raccourcissement, pour refléter l'utilisation dans le monde réel. Le jeu de données Fleurs-Retrieval-Eval qui en résulte contient 166 paires de parole wolof et de documents texte français correspondants.

Kallaama-Retrieval-Eval Après vérification manuelle et écoute de l'audio Fleurs, nous avons constaté que la parole wolofe est peu naturelle, les locuteurs hésitant et parlant doucement. Nous appuierons et expliquerons empiriquement cela plus tard dans la Section 5 de l'analyse. Nous proposons un autre jeu de données d'évaluation qui repose sur la partition test de Kallaama (Gauthier et al., 2024), un jeu de données où des locuteurs natifs wolofs conversent naturellement, et la parole est transcrite par des professionnels. À partir de la partition test, nous sélectionnons les 150 requêtes de parole les plus longues qui ne dépassent pas 30 secondes, garantissant des requêtes riches en informations tout en respectant les contraintes de longueur d'entrée des modèles de parole modernes. Nous traduisons les transcriptions en français et utilisons Gemini-2.5-Pro pour générer synthétiquement trois types de documents : dialogues, billets de blog et histoires. L'ensemble d'évaluation résultant contient 150 requêtes vocales et textuelles en wolof, chacune jumelée à trois documents français correspondants.

## 3 La modélisation

p03-02.png

Figure 2 : Architectures Late-Fusion vs. Dual. Dans l'approche Late-Fusion, la parole est encodée avec HuBERT, puis la séquence est sous-échantillonnée par un CNN (x2), projetée dans le plongement du LLM avec une matrice W, concaténée avec les plongements des tokens de prompt, et l'ensemble est transmis au LLM à plongement Matryoshka. Dans l'architecture Dual, les caractéristiques de HuBERT sont regroupées au niveau de la séquence à l'aide d'un pooler basé sur l'attention, puis projetées avec des matrices W spécifiques à la dimension pour obtenir des plongements Matryoshka. Dans les deux architectures, les documents textuels sont plongés à l'aide du LLM à plongement Matryoshka dédié au texte.

Pour permettre un choix flexible des dimensions au moment de l'inférence, Matryoshka Representation Learning (Kusupati et al., 2022) optimise une perte de récupération conjointe dans différentes dimensions. Étant donné la perte d'entraînement L et les dimensions Matryoshka M = {d<sub>1</sub>, d<sub>2</sub>, · · · , d<sub>m</sub>} où d<sub>1</sub> < d<sub>2</sub> < · · · < d<sub>m</sub>, le modèle optimise cette perte conjointe :

p03-03.png

où Q est la matrice de plongement de requête, D est la matrice de plongement de document, et : m fait référence à l'opérateur de découpage de PyTorch. Nous utilisons InfoNCE (van den Oord et al., 2019) comme perte de récupération, avec des négatifs intra-lot, ce qui signifie que pour chaque paire requête-document, les négatifs sont tous les autres documents du lot. Ensuite, nous détaillons les modèles textuels et multimodaux : Late-Fusion et encodeurs doubles (voir Figure 2).

## 3.1 Plongement de texte uniquement

Nous utilisons Qwen3-0.6-Embedding, un LLM de plongement MRL qui peut représenter du texte dans les dimensions 32, 64, 128, 256, 512 et 1024. Étant donné que l'entraînement de Matryoshka est coûteux lorsqu'il y a trop de dimensions, en raison de la somme des pertes, nous n'utilisons que les dimensions 128, 256, 512 et 1024. Nous commençons par effectuer un réglage fin de Qwen3-0.6-Embedding sur les données textuelles uniquement présentées précédemment, afin que le modèle apprenne des représentations interlingues entre le wolof et le français. Ce modèle est entraîné avec une perte InfoNCE intra-lot. Nous introduisons ensuite et étudions deux approches pour intégrer la modalité parole au sein de ce modèle textuel uniquement.

Artéfact 2 : Modèles de représentation de la parole et du texte interlingues pour le wolof et le français

Nous introduisons une série de modèles de récupération interlingues Matryoshka pour le wolof et le français. Cela inclut à la fois les modèles de représentation texte-seulement et parole-texte.

## 3.2 Fusion tardive de modalité

La Late-Fusion (Liu et al., 2023; Wu et al., 2023) est une approche simple et efficace pour intégrer des capacités de vision ou de parole dans des LLMs pré-entraînés. Dans cette approche, les caractéristiques de la parole issues de l'encodeur de parole et les plongements de tokens textuels issus de la couche de plongement sont produits séparément, puis concaténés avant d'être introduits dans le modèle de langage pré-entraîné. La fusion est tardive car les deux modalités n'interagissent que dans le modèle de langage, contrairement à la fusion précoce, où les modalités sont combinées avant. Pour l'encodeur de parole, nous utilisons un modèle Wolof HuBERT au pré-entraînement poursuivi (Sy et al., 2025). La figure 2 illustre cette approche. La parole de requête en wolof est transmise à travers HuBERT ; au lieu d'utiliser uniquement la couche finale, les caractéristiques des douze couches de HuBERT sont concaténées, passées à travers un CNN pour réduire la longueur de la séquence, et projetées dans l'espace de plongement du LLM en utilisant W. Les plongements de parole résultants sont concaténés au niveau de la séquence avec le plongement de token de l'invite et transmis au LLM. Le document est plongé séparément par le LLM. Le modèle est entraîné de bout en bout sur l'ensemble de données Instruction-Following Speech-Text en utilisant une perte InfoNCE conjointe sur les différentes dimensions Matryoshka. Seuls le CNN et le W sont entraînés, tandis que HuBERT et le LLM restent gelés.

## 3.3 Double modalité

Une alternative est une architecture Dual-encoder, similaire à CLIP (Radford et al., 2021) ou CLAP (Elizalde et al., 2022), illustrée à droite de la Figure 2. Le pipeline est similaire à Late-Fusion, sauf que les caractéristiques vocales ne sont pas transmises au LLM. Dans cette approche, une fonction de pooling est nécessaire pour mapper les vecteurs de séquence de parole en un seul vecteur. Ceci est inutile dans Late-Fusion, qui utilise naturellement le mécanisme de pooling de Qwen3-0.6B-Embedding, à savoir la représentation finale du token. Pour les architectures Dual, nous utilisons un pooling basé sur l'attention avec une requête apprenable. Nous définissons un paramètre de requête de pooling q ∈ R<sup>1×d</sup>, et étant donné les caractéristiques de HuBERT X ∈ R<sup>s×d</sup>, le pooling est défini comme softmax(qX<sup>T</sup>/√d)X

Comparé à l'approche Late-Fusion, cette architecture Dual-encoder présente des limitations notables. Premièrement, elle est intrinsèquement moins expressive, car les requêtes de parole sont représentées sans la profondeur de contextualisation fournie par les couches transformeur du modèle de langage pré-entraîné. Deuxièmement, l'approche Dual est incompatible avec l'invite de tâche, puisque la requête vocale est encodée uniquement par les modules de parole, qui ne peuvent pas traiter les invites de texte. Ainsi, pour fournir plus d'expressivité pendant l'entraînement, nous dégelons le HuBERT, et à la place du simple tranchage, nous introduisons différentes projections linéaires entrainables pour chaque dimension de Matriochka. Nous étudions deux objectifs d'entraînement différents pour les architectures Dual.

Dual - Récupération. Cette première approche entraîne l'architecture Dual avec une perte de récupération InfoNCE intra-lot. Pendant l'entraînement, le LLM de texte est gelé, contrairement aux modules de parole qui sont dégelés.

Dual - Alignement de requête. Nous avons constaté que les approches Dual entraînées sur la récupération de documents ne convergent pas bien, probablement parce que le modèle HuBERT de 90M paramètres est trop petit. Nous étudions une alternative plus simple : aligner les représentations de requêtes vocales wolof avec leurs transcriptions via la distillation. Puisque la récupération de documents français à partir de requêtes textuelles en wolof fonctionne bien, l'alignement des représentations des requêtes de parole avec leurs transcriptions devrait permettre la récupération de documents français à partir de la parole wolof sans entraînement direct de la parole à la récupération de documents. Nous utilisons une perte de distillation composée d'une perte conjointe de similarité cosinus (CosineSimilarity dans PyTorch) et d'une perte l<sub>1</sub> (L1Loss dans PyTorch).

## 4 Expériences

Configuration. En utilisant la bibliothèque Sentence-Transformers, nous mettons en œuvre les quatre modèles : texte seul, fusion tardive, récupération Dual et alignement de requête Dual. Tous les modèles sont entraînés pour 1 époque avec une taille de lot de 16, une longueur maximale de 2048 et un taux d'apprentissage de 3 · 10<sup>−4</sup>. Les modèles texte et Late-Fusion sont entraînés sur leurs ensembles de données d'instructions respectifs. Les modèles Dual-encoder utilisent les mêmes données que Late-Fusion, mais sans invites, car la requête n'est traitée que par l'encodeur vocal qui ne peut pas traiter les textes.

Calcul. Nous avons utilisé DeepSpeed pour l'entraînement distribué sur 8xA100 GPU afin de régler finement le modèle de plongement textuel Qwen3-0.6B, avec un temps d'entraînement de 2 heures. En supposant un coût de location de 1,40 $ l'heure par A100, cela correspond à un coût estimé de 22,4 $ pour cette étape. Les modèles de fusion tardive et dual sont moins chers à entraîner, car le modèle de plongement textuel, qui est la plus grande partie, est figé et seul le petit aligneur de parole (dans l'approche de fusion tardive) ou l'encodeur de parole (dans l'approche dual) est mis à jour. Ces modèles ont été entraînés en utilisant un seul GPU H100 pendant environ 8 heures.

## 4.1 Expérience 1 : Tâches de récupération

Évaluation. Nous évaluons les modèles entraînés sur Kallaama-Retrieval-Eval et Fleurs-Retrieval-Eval en utilisant nDCG, une métrique standard pour évaluer le classement des systèmes de recommandation. nDCG@k mesure la qualité de classement des k premiers documents récupérés en comparant leur pertinence gradée à un classement idéal, avec des scores plus élevés indiquant un meilleur alignement avec la vérité terrain. Nous implémentons le script d'évaluation en utilisant la classe InformationRetrievalEvaluator de Sentence-Transformers.

Référence. Nous comparons nos modèles de récupération parole-texte avec NLLB-LLM2Vec (Schmidt et al., 2024), un encodeur massivement multilingue basé sur le modèle de traduction automatique NLLB et LLaMA3-8B, entraîné par auto-distillation et couvrant plus de 200 langues, dont le wolof. NLLB-LLM2Vec compte plus de 8 milliards de paramètres—environ 10 fois plus que nos modèles, et produit des plongements fixes de 4096 dimensions, tandis que notre approche génère des plongements Matryoshka allant de 128 à 1024 dimensions. Nous incluons également une référence en cascade, où la parole est d'abord transcrite et la transcription est ensuite utilisée comme requête texte avec notre modèle texte seul.

Résultats. Le tableau 1 présente les résultats de la recherche sur l'ensemble de données Kallaama-Retrieval-Eval. Le modèle Late-Fusion surpasse la référence textuelle NLLB-LLM2Vec malgré une taille 10 fois plus petite et l'utilisation de 4 fois moins de dimensions de plongement. Il surpasse également l'approche par pipeline, qui est affectée par la propagation d'erreurs de transcription. Ces résultats indiquent que l'exploitation directe des caractéristiques de la parole par Late-Fusion réduit l'accumulation d'erreurs et permet une récupération plus efficace. L'architecture Dual fonctionne globalement mal, bien que l'entraînement avec un objectif de récupération donne de meilleurs résultats que l'alignement de requête. Le tableau 2 présente également les résultats de l'ensemble de données Fleurs-Retrieval-Eval. Bien que Late-Fusion fonctionne toujours le mieux, l'écart de performance entre les dimensions Matryoshka est plus grand. Comme nous le montrerons plus tard, cela est dû à la qualité inférieure de la parole dans Fleurs, ce qui indique que des dimensions Matryoshka plus élevées sont préférables dans des contextes de parole de faible qualité.

Constatation 1 : Late-Fusion surpasse les architectures Dual pour une adaptation intermodale rapide

Comparé aux architectures Dual, Late-Fusion montre une meilleure généralisation cross-modale tout en ayant moins de paramètres entraînables. Nous concluons que Late-Fusion montre une meilleure généralisation cross-modale.

## 4.2 Expérience 2 : Détection de mots-clés dans la parole

Évaluation. Nous évaluons les modèles sur le repérage de mots-clés de la parole en utilisant la partition test de Urban Bus (DIOP, 2021), un jeu de données de lieux fréquentés dans la ville de Dakar. La tâche consiste à détecter la station ou le lieu fréquenté prononcé par l'utilisateur. C'est exactement la récupération de transcription, et nos modèles ont appris de telles tâches pendant l'entraînement.

Résultats. Le tableau 3 présente les scores de rappel et F1 de détection de mots-clés à travers les dimensions Matryoshka. En ce qui concerne les tâches de récupération, l'approche Late-Fusion surpasse l'architecture Dual à toutes les dimensions. Comparativement aux résultats de récupération des Tableaux 1 et 2, les performances des architectures Dual sont globalement plus élevées, ce qui suggère que pour des tâches moins exigeantes sur le plan sémantique comme la récupération de transcriptions, l'architecture Dual peut être une solution viable. L'entraînement de l'architecture Dual avec l'objectif Query Alignment donne de meilleures performances que l'objectif de récupération.

p06-01.png

Tableau 1 : résultats de récupération de documents nDCG@5 et nDCG@10 sur Kallaama-Retrieval-Eval pour les différentes approches à travers les dimensions. NLLB-LLM2Vec n'est pas Matryoshka et utilise la dimension complète du modèle (4096), tandis que les autres approches utilisent les dimensions Matryoshka. L'approche basée sur la parole la plus performante est colorée et les meilleurs scores sont en gras.

p06-02.png

Tableau 2 : résultats de récupération de documents nDCG@5 et nDCG@10 sur Fleurs-Retrieval-Eval pour les différentes approches à travers les dimensions. NLLB-LLM2Vec utilise la dimension de plongement complète (4096), tandis que les autres approches utilisent des dimensions Matryoshka. L'approche basée sur la parole la plus performante est colorée et les meilleurs scores sont en gras.

Constatation 2 : Les architectures Dual fonctionnent bien sur des tâches qui ne sont pas exigeantes sur le plan sémantique.

Les architectures Dual fonctionnent mal pour la récupération de documents à partir de la parole, mais montrent de bons résultats pour les tâches de récupération de transcriptions, qui ne nécessitent pas de compréhension sémantique approfondie.

## 4.3 Expérience 3 : Tâche inédite

Jusqu'à présent, nous avons évalué les performances sur des tâches vues pendant l'entraînement. Nous évaluons maintenant la généralisation des modèles à une tâche non vue en utilisant une tâche de détection d'intention de parole dans un cadre few-shot.

## 4.3.1 Données

Nous utilisons WolBanking77 (Kandji et al., 2025), un jeu de données de détection d'intention avec des requêtes en parole et en texte, où les requêtes textuelles sont des transcriptions de la parole. La tâche consiste à classer chaque demande vocale dans l'une des 10 intentions.

## 4.3.2 Méthode

Nous évaluons la capacité de généralisation du modèle Late-Fusion dans des configurations zero-shot et few-shot. Dans la configuration zero-shot, le modèle encode les étiquettes d'intention et la demande vocale de l'utilisateur séparément, et classe l'intention de la parole comme l'étiquette avec le score de similarité le plus élevé.

Dans le cadre n-shot, le modèle est ajusté finement sur n exemples par classe dans l'ensemble d'entraînement. Suivant SetFit (Tunstall et al., 2022), l'apprentissage few-shot est réalisé en deux étapes.

Étape 1. Dans cette étape, le modèle apprend de meilleures représentations des instances de chaque étiquette. Le modèle est ajusté finement sur des paires d'exemples positifs et négatifs tirés du jeu de données d'entraînement few-shot. Ceci est réalisé en associant chaque exemple d'une classe (positif) avec tous les autres exemples de différentes classes dans l'ensemble de données (négatifs). Nous effectuons ensuite un entraînement contrastif du modèle Late-Fusion sur les paires positif-négatif, en variant le paramètre n-shot dans {1, 2, 4, 8, 16}.

Étape 2. Cette deuxième étape règle finement une tête de classifieur au-dessus du modèle figé de l'Étape 2, en utilisant une régression logistique multiclasse standard.

## 4.4 Résultats

Performance de la détection de l'intention de la parole à la dimension 1024. Le tableau 4 présente les résultats pour une dimension Matryoshka de 1024. Le score F1 à 0 shot est déjà meilleur que le hasard, qui est d'environ 10%. L'ajout de quelques exemples supplémentaires améliore considérablement les performances globales, atteignant un score F1 de 96,11 avec des exemples d'entraînement de 16-shot.

Performance de la détection d'intention de parole à travers les dimensions. La figure 5 montre l'évolution des performances de détection de l'intention de la parole pour différentes dimensions de Matryoshka à mesure que le nombre d'exemples augmente. Alors que les dimensions supérieures fonctionnent mieux avec moins d'exemples, les dimensions inférieures rattrapent leur retard lorsque le nombre d'exemples augmente. Puisque, comme nous le montrerons, les dimensions plus faibles sont moins coûteuses en inférence, ces résultats suggèrent qu'il est judicieux de payer des coûts d'entraînement plus élevés en échange de coûts d'inférence réduits.

p07-01.png

Tableau 3 : Comparaison des performances de la détection de mots-clés (Urban Bus) selon différentes dimensions de plongement.

Constatation 3 : Les grandes dimensions s’adaptent rapidement aux nouvelles tâches, les plus petites nécessitent plus de données.

Lorsque seuls quelques exemples sont disponibles, les grandes dimensions fonctionnent mieux. Cependant, avec plus d'exemples d'entraînement, les petites dimensions rattrapent leur retard.

## 5 Analyse

Nous fournissons une analyse, des interprétations et des justifications des résultats. Tout d'abord, nous analysons la qualité de la parole de Fleurs et Kallaama, montrant que la qualité inférieure de Fleurs explique la performance plus faible sur le Fleurs-Retrieval-Eval. Deuxièmement, nous analysons comment les dimensions Matryoshka représentent l'information en examinant leur rang. Troisièmement, nous comparons les coûts de déploiement entre les différentes dimensions de Matrioshka. Et enfin, nous analysons les capacités de suivi des instructions du modèle. Toutes les analyses sont effectuées sur le modèle Late-Fusion.

## 5.1 Sur la qualité de parole de Fleurs

Constatation 4 : La parole wolof dans Fleurs n'est pas naturelle.

Le wolof est principalement une langue orale. Les locuteurs n'ont pas l'habitude de le lire, ce qui entraîne plus d'hésitations et un volume plus faible dans la parole lue de Fleurs.

Nous analysons la qualité de la parole des deux ensembles de données et montrons que Fleurs présente une qualité inférieure en raison de sa conception de collecte de données. Les locuteurs wolof ont été invités à lire des textes traduits sur divers sujets tels que l'histoire, la géographie et l'astronomie. Cependant, le wolof est principalement une langue orale, et son système d'écriture standardisé n'est pas enseigné dans les systèmes éducatifs, donc la plupart des locuteurs n'ont pas l'habitude de le lire. Cela se reflète dans le jeu de données Fleurs, où la parole contient des hésitations fréquentes et les locuteurs semblent moins confiants. Nous soutenons cela en comparant Fleurs à Kallaama, qui consiste en de la parole spontanée transcrite plutôt qu'en un texte lu.

p07-04.png

Tableau 4 : Performances de n-shot pour la détection d'intention de parole à la dimension 1024.

Fleurs contient plus d'hésitations. Nous mesurons les caractères par seconde comme un proxy pour l'hésitation. Nous avons constaté que la parole de Fleurs contient 7,51 caractères par seconde, soit plus de 2 fois moins que Kallaama où les locuteurs produisent 16,88 caractères par seconde.

Fleurs a un volume inférieur. Nous avons également observé que les locuteurs de Fleurs sont moins confiants. Cela se reflète dans le fait que la parole est moins forte comparée à Kallaama. Le volume moyen en dB est de −49,01 pour Fleurs, alors qu'il est de −23,81 pour Kallaama

Ces observations expliquent la performance de récupération parole-document sur Fleurs (voir Tableau 2). Les résultats suggèrent également que, pour une qualité de parole inférieure, des dimensions Matryoshka plus élevées sont préférables.

## 5.2 Prompter ou ne pas prompter

Late-Fusion vs Dual sans invite. Nous nous demandons si la meilleure performance de Late-Fusion par rapport à l'approche Dual n'est pas due à l'avantage d'invite du premier. Nous testons cela en entraînant le modèle de Fusion tardive sans invite de tâche. Nous présentons dans le Tableau 5 les résultats sur le Kallaama-Retrieval-Eval pour les approches Late-Fusion et Dual, entraînés sans invite en utilisant la perte de récupération. Comme nous pouvons le voir, le Late-Fusion surpasse considérablement les modèles Dual même sans invite. Nous concluons que la supériorité du Late-Fusion n'est pas seulement due aux capacités d'invite.

p08-01.png

Figure 3 : Pourcentage de dimensions nécessaires pour représenter un rapport énergétique donné.

p08-02.png

Tableau 5 : Late-Fusion vs Dual lorsqu'entraîné sans invite. Évaluation réalisée sur Kallaama-Retrieval-Eval avec dim = 1024.

p08-03.png

Figure 4 : Pourcentage de dimensions nécessaires pour représenter la pleine énergie

p08-04.png

Figure 5 : Comment le rappel s'améliore à travers la dimension Matryoshka en fonction des exemples few-shot.

p08-05.png

Tableau 6 : Performance de suivi des instructions de Late-Fusion (d=1024) sur la récupération de documents et la détection de mots-clés avec différents prompts.

Suivi d'instructions. Le modèle Late-Fusion est multilingue, multimodal et multitâche, car la cible de récupération peut être spécifiée via l'invite au moment de l'inférence. Nous analysons les capacités de suivi d'instructions du modèle en le testant sur les performances de récupération et de repérage de mots clés sous différentes invites. Le tableau 6 montre que la performance est la plus élevée lorsque la description de la tâche et l'objectif de la tâche sont alignés.

## 5.3 Le rang des dimensions de Matryoshka

Nous avons vu dans la section 4.3 que les dimensions plus petites nécessitent plus de temps d'entraînement pour rattraper les dimensions plus élevées. Cependant, pour la récupération, toutes les dimensions sont entraînées sur la même quantité de données, et les résultats des tableaux 1 et 2 montrent que les petites dimensions ont les pires performances. Cela suggère que les petites dimensions échouent à représenter l'information complète. Nous étudions ensuite le rang des dimensions Matryoshka pour mieux donner plus de substance à l’interprétation de ces résultats.

Mesurer le rang Il existe de nombreuses façons d'étudier le rang. Nous analysons le rapport d'énergie cumulative R(k), qui est la proportion de la variance totale expliquée par les premières valeurs propres de la matrice de covariance : R(k) = ∑<sup>k</sup><sub>i=1</sub> λ<sub>i</sub> / ∑<sup>d</sup><sub>j=1</sub> λ<sub>j</sub> pour k ∈ {1, 2, . . . , d}. Où λ<sub>i</sub> sont les valeurs propres de la matrice de covariance, triées par ordre décroissant: λ<sub>1</sub> ≥ λ<sub>2</sub> ≥... ≥ λ<sub>d</sub>. Pour chaque dimension Matryoshka, nous calculons la matrice de covariance sur l'ensemble de données de test complet de Kallaama. Ce ratio nous indique comment l'information est répartie au sein du vecteur Matryoshka. Si le vecteur est de bas rang, alors R atteint 1.0 (100%) plus rapidement, ce qui signifie qu'il n'a besoin que de peu de dimensions pour représenter l'information complète.

Résultat 1 : Rangs des dimensions de Matryoshka. La figure 3 montre la distribution de l'énergie pour différentes dimensions de Matryoshka. Les dimensions plus élevées atteignent 1,0 plus rapidement, ce qui indique qu'elles sont de rang inférieur et ne nécessitent qu'une petite fraction de la dimension complète pour représenter l'information. Cependant, comme le montrent les tableaux 1 et 2, les dimensions inférieures ne parviennent pas à égaler leurs performances. Si les dimensions plus élevées sont de faible rang, pourquoi les dimensions inférieures ne peuvent-elles pas obtenir des résultats similaires ? Cela suggère que l'apprentissage de représentation Matryoshka ne parvient pas à conserver les informations critiques lors de la compression. Il a été suggéré (Zhang et coll., 2025; Wen et coll., 2025) que l'entraînement conjoint et la règle de compression rigide de MRL, qui n'est qu'un découpage, augmentent la variance du gradient pendant l'entraînement et écartent les informations critiques.

Résultat 2 : Rang des requêtes et des documents. Nous comparons également le rang des requêtes de parole et des documents. La figure 4 montre la fraction de dimensions nécessaires pour représenter la pleine énergie. Les documents ont des rangs plus élevés que les requêtes car ils contiennent plus d'informations. Aux dimensions 128 et 256, les vecteurs sont de rang plein, ce qui peut expliquer leurs performances inférieures, car toutes les informations du document peuvent ne pas être entièrement représentées.

Constatation 5 : L'information est inégalement répartie dans les dimensions Matryoshka.

L'analyse des rangs des dimensions Matryoshka montre que la plupart des informations sont concentrées dans quelques dimensions, suggérant que MRL n'atteint pas une compression optimale et laisse place à une compression supplémentaire.

## 5.4 Coûts

p09-02.png

Figure 6 : Coûts à travers les dimensions Matryoshka.

Méthode. Nous analysons les coûts des dimensions Matryoshka en utilisant chromadb, qui est une application open-source pour la recherche et la récupération. Nous plongeons les documents dans les différentes dimensions Matryoshka en précision float16. Nous mesurons le temps en secondes pour l'indexation des documents (docs/s) et l'utilisation finale du disque en MB. Nous mesurons ensuite le temps nécessaire pour interroger le magasin de documents afin d'obtenir un résultat.

Résultats. La figure 6 présente la relation entre la performance et les coûts. Pour l'utilisation du disque, nous observons des rendements décroissants : l'augmentation de la dimension Matryoshka entraîne des gains marginaux en exactitude tout en engendrant des coûts mémoire plus élevés. Des dimensions de plongement plus petites permettent une récupération plus rapide, en particulier à des dimensions plus faibles en raison de la réduction des FLOPs. Cependant, la vitesse d'indexation s'améliore plus lentement. Les compromis dépendent des ressources de calcul de l'utilisateur et de la tâche en aval. Comme le montre la section 4.3, les dimensions plus petites peuvent égaler les performances des dimensions plus grandes avec plus de données d'entraînement.

## 6 Conclusion et travaux futurs

Nous avons présenté les premiers modèles de plongement interlingue parole-texte Matryoshka pour le wolof et le français, permettant la récupération directe de documents en français à partir de la parole en wolof. Nous collectons des données d'entraînement parole-texte à grande échelle et comparons les approches de modélisation, montrant que la fusion tardive des modalités au sein d'un modèle Matryoshka de texte figé surpasse systématiquement les approches Dual. Notre analyse de rang révèle que l'information se concentre dans quelques dimensions, suggérant une compression sous-optimale dans les méthodes d'entraînement Matryoshka actuelles.

## 7 Limites

Ensemble de données synthétique. La majorité des données d'entraînement repose sur des documents synthétiques générés à partir de parole transcrite et traduite. Bien que cela permette une mise à l'échelle dans des contextes peu dotés, les données synthétiques peuvent ne pas capturer pleinement la diversité et le bruit des documents du monde réel, limitant potentiellement la robustesse au moment du déploiement. De plus, cette approche suppose de disposer de systèmes ASR et de traduction fonctionnels, qui ne sont pas toujours disponibles pour de nombreuses langues.

Au-delà des Matryoshkas. Notre analyse de Matryoshka Representation Learning révèle que seules quelques dimensions représentent l'information, ce qui suggère une compression sous-optimale. Il existe de nombreux nouveaux travaux explorant des alternatives à l’apprentissage par représentation Matryoshka (Wen et al., 2025). Nous prévoyons d'explorer la sparsité structurée dynamique, une approche de compression plus granulaire et flexible.

## 8 Considérations éthiques

Nous avons constitué le jeu de données de parole à partir de plusieurs sources, certaines avec des licences restrictives. Cependant, ils peuvent encore être utilisés pour la recherche sous des conditions d'utilisation équitable, donc nous prévoyons de publier à la fois les données et les modèles entraînés sous une licence non commerciale, réservée à la recherche uniquement.

## 9 Remerciements

Ce projet a bénéficié de ressources de calcul HPC et de stockage fournies par le GENCI à l'IDRIS grâce aux subventions 2025-AD011011668R5 et AD011014953 sur la partition A100 du supercalculateur Jean Zay.

## Notes

1 nous avons utilisé https://huggingface.co/seanghay/uvr_models/blob/main/UVR-MDX-NET-Inst_HQ_3.onnx

2 https://huggingface.co/fdschmidt93/NLLB-LLM2Vec-Meta-Llama-31-8B-Instruct-mntp-unsup-simcse

## Références

Luiz Henrique Bonifacio, Israel Campiotti, Roberto Lotufo, and Rodrigo Nogueira. 2021. mMARCO: A multilingual version of MS MARCO passage ranking dataset. arXiv:2108.13897.

Hervé Bredin. 2023. pyannote.audio 2.1 speaker diarization pipeline: principle, benchmark, and recipe. In Proc. INTERSPEECH 2023.

Mu Cai, Jianwei Yang, Jianfeng Gao, and Yong Jae Lee. 2024. Matryoshka multimodal models. Preprint, arXiv:2405.17430.

Umberto Cappellazzo, Minsu Kim, and Stavros Petridis. 2025. Adaptive audio-visual speech recognition via matryoshka-based multimodal llms. Preprint, arXiv:2503.06362.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. 2022. Fleurs: Few-shot learning evaluation of universal representations of speech. arXiv preprint arXiv:2205.12446.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. BERT: pre-training of deep bidirectional transformers for language understanding. CoRR, abs/1810.04805.

Thierno Ibrahima DIOP. 2021. Wolof asr data on urban transport.

Benjamin Elizalde, Soham Deshmukh, Mahmoud Al Ismail, and Huaming Wang. 2022. Clap: Learning audio concepts from natural language supervision. Preprint, arXiv:2206.04769.

Elodie Gauthier, Laurent Besacier, Sylvie Voisin, Michael Melese, and Uriel Pascal Elingui. 2016. Collecting resources in sub-saharan african languages for automatic speech recognition: a case study of wolof. LREC.

Elodie Gauthier, Aminata Ndiaye, and Abdoulaye Guissé. 2024. Kallaama: A transcribed speech dataset about agriculture in the three most widely spoken languages in Senegal. In Proceedings of the Fifth Workshop on Resources for African Indigenous Languages @ LREC-COLING 2024, pages 10–19, Torino, Italia. ELRA and ICCL.

Wenbo Hu, Zi-Yi Dou, Liunian Harold Li, Amita Kamath, Nanyun Peng, and Kai-Wei Chang. 2024. Matryoshka query transformer for large vision-language models. Preprint, arXiv:2405.19315.

Abdou Karim Kandji, Frédéric Precioso, Cheikh Ba, Samba Ndiaye, and Augustin Ndione. 2025. Wolbanking77: Wolof banking speech intent classification dataset. Preprint, arXiv:2509.19271.

Aditya Kusupati, Gantavya Bhatt, Aniket Rege, Matthew Wallingford, Aditya Sinha, Vivek Ramanujan, William Howard-Snyder, Kaifeng Chen, Sham Kakade, Prateek Jain, and Ali Farhadi. 2022. Matryoshka representation learning. In Advances in Neural Information Processing Systems, volume 35, pages 30233–30249. Curran Associates, Inc.

Tsz Kin Lam, Marco Gaido, Sara Papi, Luisa Bentivogli, and Barry Haddow. 2025. Prepending or cross-attention for speech-to-text? an empirical comparison. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2994–3006, Albuquerque, New Mexico. Association for Computational Linguistics.

Haotian Liu, Chunyuan Li, Qingyang Wu, and Yong Jae Lee. 2023. Visual instruction tuning. In Advances in Neural Information Processing Systems, volume 36, pages 34892–34916. Curran Associates, Inc.

Oriol Pareras, Gerard I. Gállego, Federico Costa, Cristina España-Bonet, and Javier Hernando. 2025. Revisiting direct speech-to-text translation with speech llms: Better scaling than cot prompting? Preprint, arXiv:2510.03093.

Letian Peng, Yuwei Zhang, Zilong Wang, Jayanth Srinivasa, Gaowen Liu, Zihan Wang, and Jingbo Shang. 2024. Answer is all you need: Instruction-following text embedding via answering the question. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 459–477, Bangkok, Thailand. Association for Computational Linguistics.

Alexis Plaquet and Hervé Bredin. 2023. Powerset multiclass cross entropy loss for neural speaker diarization. In Proc. INTERSPEECH 2023.

Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, Gretchen Krueger, and Ilya Sutskever. 2021. Learning transferable visual models from natural language supervision. Preprint, arXiv:2103.00020.

Chandan K A Reddy, Vishak Gopal, and Ross Cutler. 2021. Dnsmos: A non-intrusive perceptual objective speech quality metric to evaluate noise suppressors. Preprint, arXiv:2010.15258.

Fabian David Schmidt, Philipp Borchert, Ivan Vulić, and Goran Glavaš. 2024. Self-distillation for model stacking unlocks cross-lingual NLU in 200+ languages. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 6724–6743, Miami, Florida, USA. Association for Computational Linguistics.

Fabian David Schmidt, Ivan Vulić, Goran Glavaš, and David Ifeoluwa Adelani. 2025. Fleurs-slu: A massively multilingual benchmark for spoken language understanding. Preprint, arXiv:2501.06117.

Yaya Sy, Dioula Doucouré, Christophe Cerisara, and Irina Illina. 2025. Speech language models for under-represented languages: Insights from wolof. Preprint, arXiv:2509.15362.

Yuqing Tang, Chau Tran, Xian Li, Peng-Jen Chen, Naman Goyal, Vishrav Chaudhary, Jiatao Gu, and Angela Fan. 2020. Multilingual translation with extensible multilingual pretraining and finetuning.

Silero Team. 2024. Silero vad: pre-trained enterprise-grade voice activity detector (vad), number detector and language classifier. https://github.com/snakers4/silero-vad.

Lewis Tunstall, Nils Reimers, Unso Eun Seo Jo, Luke Bates, Daniel Korat, Moshe Wasserblat, and Oren Pereg. 2022. Efficient few-shot learning without prompts. arXiv preprint.

Aaron van den Oord, Yazhe Li, and Oriol Vinyals. 2019. Representation learning with contrastive predictive coding. Preprint, arXiv:1807.03748.

Tiansheng Wen, Yifei Wang, Zequn Zeng, Zhong Peng, Yudi Su, Xinyang Liu, Bo Chen, Hongwei Liu, Stefanie Jegelka, and Chenyu You. 2025. Beyond matryoshka: Revisiting sparse coding for adaptive representation. Preprint, arXiv:2503.01776.

Jian Wu, Yashesh Gaur, Zhuo Chen, Long Zhou, Yimeng Zhu, Tianrui Wang, Jinyu Li, Shujie Liu, Bo Ren, Linquan Liu, and Yu Wu. 2023. On decoder-only architecture for speech-to-text and large language model integration. Preprint, arXiv:2307.03917.

Biao Zhang, Lixin Chen, Tong Liu, and Bo Zheng. 2025. SMEC:rethinking matryoshka representation learning for retrieval embedding compression. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 26220–26233, Suzhou, China. Association for Computational Linguistics.

## A. Capacités multitâches

## A.1 Au-delà de la récupération de documents à partir de la parole

Nous élargissons l’ensemble de données de synthèse parole-document avec des données ASR naturelles provenant de multiples sources: FLEURS, ALFA (Gauthier et al., 2016), Common Voice (CV), Kallaama (Gauthier et al., 2024), et Urban-Bus (UB) (DIOP, 2021). Nous conservons les répartitions officielles train/test pour FLEURS et créons des répartitions aléatoires pour les autres ensembles de données. Pendant l'entraînement, la parole sert de requête et les transcriptions ou leurs traductions comme cibles de récupération. Le tableau 7 résume la distribution des ensembles de données.

p11-01.png

Tableau 7 : Ensemble de données ASR non synthétiques.
