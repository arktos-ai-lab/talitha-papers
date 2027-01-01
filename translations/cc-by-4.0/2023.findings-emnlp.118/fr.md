> Machine translation (fr) of "TaTA: A Multilingual Table-to-Text Dataset for African Languages" by Sebastian Gehrmann, Sebastian Ruder, Vitaly Nikolaev, Jan Botha, Michael Chavinda, Ankur Parikh, Clara Rivera, https://aclanthology.org/2023.findings-emnlp.118/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## TATA : un ensemble de données multilingues de table à texte pour les langues africaines

Sebastian Gehrmann, Sebastian Ruder, Vitaly Nikolaev, Jan Botha, Michael Chavinda, Ankur Parikh, Clara Rivera

**Affiliations**  
Sebastian Gehrmann†∗  
Sebastian Ruder  
Vitaly Nikolaev  
Jan A. Botha  
Michael Chavinda  
Ankur Parikh  
Clara Rivera  
Google  
†Bloomberg

## Résumé

Les ensembles de données de génération de données-texte existants sont principalement limités à l'anglais. Pour remédier à ce manque de données, nous créons Table-to-Text en langues africaines (TATA), le premier grand ensemble de données multilingues table-to-text axé sur les langues africaines. Nous avons créé TATA en transcrivant les graphiques et le texte d'accompagnement dans les rapports bilingues du Programme des enquêtes démographiques et de santé, suivis d'une traduction professionnelle pour rendre le jeu de données entièrement parallèle. TATA comprend 8 700 exemples en neuf langues, dont quatre langues africaines (Hausa, Igbo, Swahili et Yorùbá) et une langue de test zero-shot (le russe). Nous publions en outre des captures d'écran des figures originales pour de futures recherches sur les approches multilingues multimodales. Grâce à une évaluation humaine approfondie, nous montrons que TATA est un défi pour les modèles actuels et que moins de la moitié des sorties d'un modèle basé sur mT5-XXL sont compréhensibles et attribuables aux données sources. Nous démontrons en outre que les métriques existantes fonctionnent mal pour TATA et introduisons des métriques apprises qui atteignent une forte corrélation avec les jugements humains. Nos résultats soulignent a) la nécessité de valider les métriques ; et b) l'importance des métriques spécifiques au domaine.

## 1 Introduction

La génération de texte à partir de données structurées est un problème classique de génération de langage naturel (NLG) qui pose encore des défis importants aux modèles actuels. Malgré l'augmentation récente des travaux axés sur la création de ressources multilingues et interlingues pour le TAL (Nekoto et al., 2020; Ponti et al., 2020; Ruder et al., 2021), les jeux de données de conversion de données en texte sont principalement limités à l'anglais et à un petit nombre d'autres langues. La génération de données en texte présente d’importantes opportunités dans des contextes multilingues, par exemple l’expansion de sources de connaissances largement utilisées, telles que Wikipédia, vers des langues sous-représentées (Lebret et al., 2016). Les tâches de conversion de données en texte sont également un banc d'essai efficace pour évaluer les capacités de raisonnement des modèles (Suadaa et al., 2021).

p01-01.png

Figure 1 : Un exemple de TATA, qui démontre de nombreux défis de raisonnement qu'il pose.

Cependant, la création de jeux de données de haute qualité et stimulants pour la NLG est difficile. Les jeux de données souffrent souvent de sorties qui ne sont pas attribuables aux entrées ou qui sont peu naturelles, et des tâches trop simples ne permettent pas d'identifier les limites des modèles (Parikh et al., 2020; Thomson et al., 2020; Yuan et al., 2021). Afin de fournir un ensemble de données de haute qualité pour la génération de données-texte multilingues, nous introduisons Table-to-Text in African languages (TATA). TATA contient plusieurs références pour chaque exemple, ce qui nécessite de sélectionner le contenu important, de raisonner sur plusieurs cellules et de le réaliser dans la langue respective (voir Fig. 1). Le jeu de données est parallèle et couvre neuf langues, dont huit sont parlées en Afrique : arabe, anglais, français, haoussa, igbo, portugais, swahili, yorùbá et russe. Nous créons TATA en transcrivant et en traduisant des graphiques et leurs descriptions dans des rapports d'information du programme Demographic and Health Surveys (DHS), qui publie des données sur la population, la santé et la nutrition à travers plus de 400 enquêtes dans plus de 90 pays au format PDF.

Dans une analyse de TATA utilisant des annotateurs professionnels, nous constatons que plus de 75% des phrases collectées nécessitent un raisonnement et une comparaison de plusieurs cellules, ce qui rend l'ensemble de données difficile pour les modèles actuels. Même notre meilleur modèle de référence génère un langage attribuable moins de la moitié du temps, c'est-à-dire que plus de la moitié des résultats du modèle ne sont pas fidèles à la source. De plus, nous démontrons que les métriques automatiques populaires atteignent des corrélations très faibles avec les jugements humains et sont donc peu fiables. Pour atténuer ce problème, nous entraînons nos propres métriques sur des annotations humaines, que nous appelons STATA, et nous les utilisons pour étudier les propriétés de transfert interlingue des modèles entraînés de manière monolingue. Cette configuration identifie le swahili comme la meilleure langue de transfert, alors que les métriques traditionnelles auraient faussement indiqué d'autres langues.

Globalement, nos expériences montrent que a) les métriques doivent toujours être validées dans leur utilisation ; et b) que des métriques spécifiques au domaine peuvent être nécessaires. Par conséquent, comme notre domaine repose de plus en plus sur des métriques entraînées, par exemple des modèles de récompense pour RLHF (Christiano et al., 2017), nous devons nous assurer que les métriques sont appropriées pour la tâche choisie.

## 2 Contexte et travaux connexes

La génération de texte à partir de données La génération de langage naturel ancré dans des données structurées (tabulaires) est un problème de NLG avec une longue histoire (Reiter et Dale, 1997). La configuration a de nombreuses applications allant des assistants virtuels (Arun et al., 2020; Mehri et al., 2022) à la génération d'articles de presse (Washington Post, 2020) ou de bulletins météo (Sripada et al., 2004). Pour étudier le problème dans des contextes académiques, il existe deux tâches couramment étudiées: (1) générer un texte (court) qui utilise toutes et seulement les informations fournies dans l'entrée; (2) générer une description de seulement (mais pas toutes) les informations dans l'entrée. Les corpus ciblant le premier ont généralement des entrées courtes, par exemple des attributs clé-valeur décrivant un restaurant (Novikova et al., 2017) ou des triples sujet-verbe-prédicat (Gardent et al., 2017a,b). Les ensembles de données de la deuxième catégorie comprennent ceux ayant pour objectif de générer des textes Wikipédia (Lebret et al., 2016; Parikh et al., 2020) et des commentaires sportifs (Wiseman et al., 2017; Thomson et al., 2020; Puduppully et Lapata, 2021)

TATA traite de la génération de texte basée sur les informations contenues dans des graphiques, en suivant la configuration de la deuxième tâche. Cette tâche a une longue histoire, commençant par les travaux de Fasciano et Lapalme (1996), Mittal et al. (1998) et Demir et al. (2012), parmi d'autres, qui ont construit des systèmes de légendage de graphiques modulaires. Mais il n’existe qu’un nombre limité d’ensembles de données, principalement en anglais, pour évaluer les modèles actuels. Ceux-ci incluent Chart-to-Text (Obeid et Hoque, 2020; Kantharaj et al., 2022) composé de graphiques de Statista appariés avec des résumés issus du crowdsourcing et SciCap (Hsu et al., 2021), qui contient des figures et des légendes extraites automatiquement d'articles scientifiques.

Travailler avec des données bruitées Bien que la création de jeux de données plus complexes soit nécessaire pour suivre les avancées en modélisation, leur processus de création peut introduire du bruit. Le bruit dans des jeux de données plus simples peut souvent être détecté et filtré par des expressions régulières (Reed et al., 2018), comme l'ont fait Dušek et al. (2019) pour le jeu de données E2E (Novikova et al., 2017). Cependant, l'espace de sortie plus grand dans les ensembles de données complexes nécessite des approches plus impliquées et les chercheurs ont donc conçu des stratégies pour s'assurer que les références sont de qualité suffisante. Par exemple, ToTTo (Parikh et al., 2020) a utilisé un schéma d'annotation dans lequel les annotateurs étaient invités à supprimer les informations non attribuées du texte récupéré. SynthBio (Yuan et al., 2021) a suivi une stratégie similaire, mais a commencé avec du texte généré par un grand modèle de langage (Thoppilan et al., 2022). L’inconvénient d’impliquer des travailleurs collaboratifs dans les étapes de génération de langage est que les résultats peuvent être formulés de manière non naturelle par rapport aux descriptions naturelles; des études sur le translationese dans la traduction automatique (Tirkkonen-Condit, 2002; Bizzoni et al., 2020) soulignent les effets négatifs potentiels sur le modèle final et son évaluation (Graham et al., 2020). Notre approche vise à atténuer ces problèmes en transcrivant des descriptions naturellement présentes.

Génération multilingue À l'heure actuelle, il n'existe que peu de jeux de données de conversion de données en texte qui couvrent des langues autres que l'anglais (Gardent et al., 2017b ; Kanerva et al., 2019 ; Dušek et Jurčíček, 2019). Aucun de ces jeux de données n'offre de données parallèles dans deux langues ou plus. En revanche, TATA prend en charge huit langues entièrement parallèles axées sur les langues africaines, et le russe comme langue zero-shot supplémentaire. Chaque infographie source couvre au moins deux de ces langues; nous fournissons des données pour les langues restantes en utilisant des traductions professionnelles, conduisant à un corpus entièrement parallèle tout en minimisant les inconvénients de ne compter que sur des textes traduits.

Les jeux de données existants disponibles dans les langues africaines se concentrent principalement sur des applications classiques de TAL telles que la traduction automatique (Nekoto et al., 2020) et le résumé automatique (Varab et Schluter, 2021). entre autres. TATA permet la génération de texte à partir de données en tant que nouvelle tâche pour ces langues et—grâce à sa nature parallèle—soutient également le développement de modèles de TA qui se généralisent à de nouveaux domaines et à des contextes multimodaux (Adelani et al., 2022). En outre, en raison de l'accent mis sur les enquêtes dans les pays africains, les sujets et les entités dans TATA sont distinctement centrés sur l'Afrique. Cela contraste avec d’autres ensembles de données sur les langues africaines où les entités centrées sur l’Occident sont surreprésentées (Faisal et al., 2022).

## 3 TATA

## 3.1 Desiderata et aperçu

Notre objectif était de construire un ensemble de données de données-à-texte basé sur des données naturelles i) qui ne sont pas incluses dans les ensembles de données de pré-entraînement et ii) qui contiennent (de préférence plusieurs) références qui peuvent être attribuées à l'entrée.

Pour répondre à ces attentes, TATA combine les deux objectifs communicatifs de la génération de données-texte: i) Il possède des entrées de longueur moyenne avec un grand espace de sortie, ce qui permet d'étudier la sélection de contenu ; et ii) il restreint la génération à une seule phrase à la fois. Les données sont créées à travers les transcriptions d'infographies et de leurs descriptions trouvées dans des fichiers PDF, ce qui garantit des références de haute qualité tout en évitant les problèmes de chevauchement des données d'entraînement. Puisque chaque exemple peut être décrit en plusieurs phrases, nous sélectionnons les exemples avec le plus de phrases comme exemples de test, en supposant qu'ils couvrent une plus grande part de l'espace de sortie potentiel.

p03-patch01.png

Figure 2 : Un exemple du processus de l'infographie à l'entrée linéarisée. Chaque valeur de tableau est encodée en un triplet de (Colonne, Ligne, Valeur). L'objectif du modèle est de générer un texte similaire aux références ci-dessous.

## 3.2 Collecte des données

Nous extrayons des tableaux à partir de graphiques dans 71 rapports PDF publiés entre 1990 et 2021 par le Demographic and Health Surveys Program, un programme financé par l'USAID pour collecter et diffuser des données représentatives au niveau national sur la fécondité, la planification familiale, la santé maternelle et infantile, le genre et la nutrition. Les rapports et les infographies qu'ils contiennent sont publiés en anglais et couramment dans une langue seconde (portugais, français, arabe, yorùbá, igbo, haoussa et swahili). 22 des documents sélectionnés n'étaient disponibles qu'en anglais, tandis que 49 étaient bilingues, et le nombre de graphiques par document variait de deux à 97. Une équipe d'annotateurs rémunérés a transcrit les infographies en tableaux, en plus d'extraire les phrases faisant référence à chaque graphique dans le texte environnant. En raison de ce processus, les données dans TATA ne sont pratiquement jamais vues par les modèles pré-entraînés, comme confirmé dans la section 4.

p04-01.png

Tableau 1 : Aperçu des données d'entraînement TATA, incluant le nombre d'exemples transcrits/traduits, les longueurs d'entrée/sortie basées sur le tokeniseur mT5 (avec intervalle de confiance de 95 %), et la métrique Table F1 (§4.3). Comme chaque langue possède les mêmes tableaux, on peut constater que le tokeniseur favorise l'anglais puisqu'il a les longueurs d'entrée les plus courtes, tout en étant le moins compatible avec l'arabe et le yorùbá.

Au cours de l'annotation, nous avons également recueilli les métadonnées suivantes : ID de la table (ordre d'apparition dans le rapport), numéro de page (dans le PDF), titre de la table, unité de mesure et type de graphique (graphique à barres verticales, graphique à barres horizontales, graphique cartographique, graphique à secteurs, tableau, graphique linéaire, autre). Chaque exemple comprend en outre une capture d'écran de l'infographie originale. Les tables extraites ont ensuite été traduites de l'anglais par des traducteurs professionnels vers les huit langues, en conservant le format des tables. Chaque exemple comprend un marqueur qui indique s'il a été transcrit ou traduit. L’ensemble de données final comprend 8 479 tableaux dans toutes les langues.

Pour maximiser la quantité de données utilisables, nous n'avons pas filtré les exemples qui manquent de phrases associées, et nous avons également inclus des exemples dans lesquels les transcriptions n'incluent aucune valeur dans le tableau (par exemple, à partir de graphiques à barres sans étiquettes de valeur). Ces exemples ont été attribués à l'ensemble d'entraînement et nous explorons dans la section 4 comment les utiliser pendant l'entraînement. La figure 2 donne un exemple des données.

## 3.3 Partitions des données

Le même tableau dans toutes les langues est toujours dans la même division pour éviter les fuites de train-test. En plus de filtrer les exemples sans valeurs de table transcrites, nous nous assurons que chaque exemple des partitions de développement et de test ait au moins 3 références. À partir des exemples qui remplissaient ces critères, nous avons échantillonné 100 tableaux pour le développement et le test pour un total de 800 exemples chacun. Un processus de révision manuelle a exclu quelques tableaux dans chaque ensemble, résultant en un ensemble d'entraînement de 6 962 tableaux, un ensemble de développement de 752 tableaux, et un ensemble de test de 763 tableaux.

Russe zero-shot Nous avons en outre transcrit des documents bilingues anglais/russes (210 tableaux) en suivant la même procédure décrite ci-dessus. Au lieu de traduire, nous traitons le russe comme une langue zero-shot avec un ensemble de test séparé, en sélectionnant 100 tableaux avec au moins une référence.

## 3.4 Linéarisation

Pour appliquer des modèles neuronaux de texte-à-texte à des tâches de données-à-texte, les données d'entrée doivent être représentées sous forme de chaîne. Nan et al. (2021) ont démontré dans leur ensemble de données DART qu'une séquence de représentations de triplets (nom de colonne, nom de ligne, valeur) pour chaque cellule est efficace pour représenter des données tabulaires. Cependant, les tables en TATA ont entre zéro et deux en-têtes de colonne et de ligne alors que DART suppose des tables homogènement formatées avec exactement un en-tête. Nous adoptons donc en outre la stratégie adoptée par ToTTo (Parikh et al., 2020) et concaténons tous les en-têtes pertinents au sein de l'entrée triplet, en introduisant des formats spéciaux pour des exemples sans l'un de ces en-têtes. Semblable à ToTTo, nous ajoutons la représentation du tableau au titre et à l'unité de mesure pour arriver à la représentation finale, dont nous montrons un exemple à la figure 2.

Pour identifier les en-têtes à travers les différents formats de tableaux, nous nous appuyons sur une approche heuristique informée par nos instructions de transcription : nous supposons que les n premières lignes de la colonne la plus à gauche sont vides si les n premières lignes sont des en-têtes de colonne (c'est-à-dire une dans la Figure 2). Nous appliquons le même processus pour identifier les en-têtes de ligne. Si le coin supérieur gauche n'est pas vide, nous supposons que le tableau a un en-tête de ligne mais pas d'en-tête de colonne ; cela se produit fréquemment lorsque l'unité de mesure fournit déjà suffisamment d'informations. Nos données publiées incluent à la fois la représentation non modifiée et la représentation linéarisée, que nous utilisons tout au long de nos expériences.

## 3.5 Analyse des ensembles de données

Le tableau 1 présente une analyse de la répartition de l'entraînement de nos données. Les données dans chaque langue sont composées de transcriptions de 435 diagrammes à barres verticales, 173 diagrammes cartographiques, 137 diagrammes à barres horizontales, 97 diagrammes linéaires, 48 diagrammes circulaires, 5 tableaux et 9 diagrammes marqués « autres ». En moyenne, un tableau comporte 11±16 cellules (sans compter les en-têtes de colonne et de ligne), avec un minimum de une et un maximum de 378 cellules. En raison de la variation de la prise en charge du tokenizer entre les langues, les longueurs de linéarisation des entrées et même les longueurs de sortie ont une très forte variance. Pour s'assurer que les cibles dans le jeu de données n'ont jamais été vues, nous avons mesuré la fraction de phrases de référence TATA qui se chevauchent avec mC4 (Xue et al., 2021) au niveau des 15-grammes à 1,5/1,7 % (dev/test). Cela valide que notre approche de collecte de données a produit des données d'évaluation nouvelles qui sont peu susceptibles d'avoir été mémorisées par les grands modèles de langage (Carlini et al., 2022).

## 4 Expériences

## 4.1 Configuration

Nous étudions des modèles entraînés sur TATA dans trois configurations : monolingue, interlingue et multilingue. Nous entraînons des modèles monolingues sur le sous-ensemble des données pour chaque langue (8 modèles) et évaluons chaque modèle sur l'ensemble de test de la même langue. La configuration interlingue utilise ces modèles et les évalue également sur toutes les autres langues. La configuration multilingue entraîne un seul modèle sur l'ensemble des données d'entraînement. Si un exemple d'entraînement possède plusieurs références, nous traitons chaque référence comme un exemple d'entraînement séparé. Dans la configuration multilingue, nous comparons différentes stratégies pour traiter les données incomplètes :

Références manquantes Pour traiter des exemples avec des références manquantes, c'est-à-dire des exemples pour lesquels aucune verbalisation n'était disponible pour transcrire, nous comparons deux stratégies. Tout d'abord, nous ne nous entraînons tout simplement pas sur ces exemples (SKIP NO REFERENCES). Deuxièmement, nous utilisons une approche de balisage suggérée par Filippova (2020) où nous ajoutons un "0" à l'entrée pour des exemples sans référence et apprenons à prédire une chaîne vide. Pour les exemples avec références, nous ajoutons "1". Nous ajoutons ensuite "1" à toutes les entrées de développement et de test (TAGGED).

Valeurs manquantes dans les tableaux Puisque les entrées de tableaux avec des valeurs manquantes auront nécessairement des sorties non attribuables, nous investiguons deux stratégies d'atténuation. Pour rester compatible avec les résultats de l'expérience ci-dessus, nous basons les deux cas sur la configuration TAGGED. Tout d'abord, nous filtrons tous les exemples où les tables n'ont pas de valeurs (SKIP NO VALUES). Nous adoptons également une approche plus stricte et filtrons les références dont le contenu n'a pas de chevauchement avec le contenu du tableau basé sur notre métrique Table F1 (voir Section 4.3), noté SKIP NO OVERLAP.

## 4.2 Modèles

Nous évaluons les modèles multilingues suivants.

Le modèle multilingue T5 (mT5; Xue et al., 2021) est un modèle texte-à-texte encodeur-décodeur multilingue entraîné sur des données Common Crawl dans 101 langues. Pour évaluer l'impact de l'échelle du modèle, nous l'évaluons à la fois dans ses configurations petite (mT5<sub>small</sub> ; 300M de paramètres) et XXL (mT5<sub>XXL</sub> ; 13B de paramètres).

SSA-mT5 Comme les langues africaines sont sous-représentées dans les données de pré-entraînement de mT5, nous évaluons en outre un modèle qui a été pré-entraîné sur plus de données dans les langues d'Afrique subsaharienne (SSA). Le modèle a été entraîné en utilisant les mêmes hyper-paramètres que mT5, en utilisant mC4 (Xue et al., 2021) et des données supplémentaires extraites automatiquement dans environ 250 langues SSA (Caswell et al., 2020). Nous n'utilisons que la petite configuration (mT5<sub>SSA</sub> ; 300M de paramètres) pour ce modèle.

## 4.3 Évaluation

L'évaluation humaine Les métriques automatiques n'ont pas été testées pour beaucoup de nos langues et le cadre de TATA, et les sorties peuvent encore être correctes sans correspondre aux références (Gehrmann et al., 2022). Notre évaluation principale consiste donc à faire en sorte que des annotateurs humains experts jugent les résultats du modèle dans une configuration d'évaluation directe où ils ont accès à la table d'entrée. Nous évaluons une référence (échantillonnée aléatoirement) et trois sorties de modèle pour chaque exemple de développement et de test. Les sorties des modèles proviennent de modèles entraînés de manière multilingue. Nous rapportons les résultats sur l'ensemble de test, tandis que nous utilisons les annotations de l'ensemble de développement pour créer une métrique automatique. Tous les annotateurs d'évaluation parlent couramment les langues respectives et ont reçu leurs instructions en anglais.

Pour maximiser la couverture de l'annotation, les sorties n'ont été évaluées que par un seul annotateur et nous ne sommes donc pas en mesure de fournir des chiffres de concordance inter-juges. Cependant, toutes les instructions ont été affinées grâce à plusieurs tours de pilotage et de résolution avec les annotateurs pour assurer une haute qualité. En outre, dans une comparaison avec les notes d'or internes créées par les auteurs de l'ensemble de données, les annotateurs atteignent un F1-Score de 0,9 et 0,91 pour les références et les sorties du modèle, suivant ainsi de près les notes "correctes".

Chaque phrase est annotée pour une série de jusqu'à quatre questions qui mettent en œuvre une variante spécifique à la tâche de l'Attribution à des Sources Identifiables (AIS ; Rashkin et al., 2021) et qui portent sur la compréhensibilité, l'attribuabilité, le raisonnement requis et la couverture des cellules (voir l'Appendice D pour plus de détails).

Évaluation automatique Nous étudions plusieurs métriques automatiques et utilisons les annotations humaines pour évaluer si elles sont des indicateurs fiables de la qualité du modèle afin de faire une recommandation finale sur la métrique à utiliser. (1) Basé sur la référence: Nous évaluons les variantes de score {P,R,F} de ROUGE-{1,2,L} (Lin, 2004) en tant que métrique basée sur n-grammes, CHRF (Popović, 2015) avec un ordre n-gramme maximal de 6 et β = 2 en tant que métrique basée sur les caractères, et BLEURT-20 (Sellam et al., 2020; Pu et al., 2021) en tant que métrique apprise. Nous calculons le score entre le candidat et chaque référence et prenons le score maximum pour chaque table. (2) Sans référence (Estimation de la qualité) : Nous définissons TABLE F1, qui compare un candidat et le tableau d'entrée. Nous créons un ensemble de tokens contenus dans l'union de toutes les cellules du tableau, y compris les en-têtes (R), et l'ensemble de tokens dans une sortie candidate (C). À partir de là, nous pouvons calculer la précision au niveau des jetons (R ∩ C/C), le rappel (R ∩ C/R) et le score F1. Cela peut être vu comme une variante très simple, mais indépendante de la langue, du système de correspondance d'informations en anglais par Wiseman et al. (2017). (3) Basé sur la source et les références : Nous utilisons PARENT (Dhingra et al., 2019), qui prend en compte les références et une table d'entrée. Comme il ne suppose qu'un seul niveau de hiérarchie pour les en-têtes de colonne et de ligne, nous concaténons tous les en-têtes disponibles et collectons PARENT-R/P/F.

Pour toutes les métriques nécessitant une tokenisation (ROUGE, TABLE F1, PARENT), nous tokenisons les références, les sorties du modèle et le contenu des tableaux en utilisant le tokeniseur et le vocabulaire de mT5.

p06-01.png

Tableau 2 : Résultats de l'évaluation humaine agrégés sur toutes les langues. À gauche, la distribution des exemples non compréhensibles (nU ; rouge), compréhensibles (U ; gris) et compréhensibles et attribuables (U+A ; vert). À droite, nous montrons la fraction des exemples marqués comme démontrant un raisonnement par rapport à tous les exemples et comme fraction des exemples U+A. La colonne la plus à droite montre combien de cellules ont fait l'objet d'un raisonnement (avec écart-type). Les références et le modèle XXL obtiennent tous deux des taux élevés de U+A de 0,53 et 0,44 respectivement. Notez qu'une seule référence a été évaluée par exemple. De manière surprenante, l'étendue du raisonnement est très similaire entre tous les modèles si nous nous concentrons uniquement sur les bonnes sorties.

STATA À titre de métriques supplémentaires, nous procédons au réglage fin de mT5<sub>XXL</sub> sur les évaluations humaines des sorties de modèle et des références dans l'ensemble de développement. Pour ce faire, nous construisons les données d'entraînement de la métrique en traitant tous les exemples compréhensibles + attribuables comme positifs et tous les autres comme des exemples négatifs. Nous adaptons mT5 en une métrique de régression en appliquant une perte RMSE entre les logits d'un token de classification spécial et l'étiquette qui est soit 0 soit 1. Pendant l'inférence, nous forçons le décodage du token de classification et en extrayons sa probabilité.

Nous appelons cette métrique STATA, « Statistical Assessment of Table-to-Text in African languages ». Nous entraînons trois variantes de STATA qui suivent les configurations des métriques automatiques précédemment introduites : en tant que modèle d'estimation de la qualité qui prédit un score basé sur l'entrée du tableau et la sortie du modèle sans références (QE), avec références (QE-Ref), et en tant que métrique traditionnelle basée sur les références (Ref).

## 5 Résultats

## 5.1 Évaluation humaine

Les résultats de l'évaluation humaine dans le tableau 2 montrent que seulement 44 % des échantillons annotés de mT5<sub>XXL</sub> ont été jugés à la fois compréhensibles et attribuables à l'entrée. Cela signifie que TATA pose encore de grands défis aux modèles, en particulier aux petits modèles, car même le meilleur modèle échoue 56% du temps et les plus petits modèles ne sont la plupart du temps pas compréhensibles. Cette constatation est uniforme dans toutes les langues (voir l'annexe E).

p07-01.png

Tableau 3 : Corrélations de Pearson entre les métriques et les évaluations humaines U+A.

Nos références annotées se comportent mieux dans ces catégories de qualité, échouant le plus souvent au test d'attribution lorsque les phrases transcrites incluent des expressions référentielles peu claires ou des informations supplémentaires non trouvées dans l'infographie (voir références 2 et 3 dans la Figure 2). Cependant, comme seule une des 3+ références a été annotée, la probabilité qu'un exemple ait au moins une référence de haute qualité est élevée. Fait intéressant, parmi les exemples qui ont été évalués comme attribuables, plus de 75% des phrases de tous les modèles nécessitent un raisonnement sur plusieurs cellules, et le nombre de cellules qu'une phrase décrit suit étroitement le nombre des références.

Nous avons également effectué une analyse qualitative de 50 échantillons en anglais pour identifier si une phrase nécessite de consulter le titre ou l'unité de mesure d'un tableau. Alors que 1/3 des références suivent ou utilisent le libellé du titre, et 43% de l'unité de mesure, pour mT5<sub>XXL</sub>, les chiffres sont de 54% et 25% - restant plus proches du titre tout en s'appuyant moins sur l'unité de mesure.

## 5.2 Les métriques existantes sont insuffisantes

Suite à notre hypothèse initiale selon laquelle les métriques existantes n'ont pas été testées et peuvent ne pas convenir à TATA, nous réalisons une analyse de corrélation entre les notes d'évaluation humaine et les scores des métriques. Le tableau 3 montre le résultat de la comparaison avec le principal résultat souhaité : savoir si une phrase est compréhensible et attribuable. Les métriques existantes sont très peu performantes dans cette tâche, avec une corrélation maximale de 0,16 pour chrF. Cela confirme que la comparaison à un ensemble de références ne parvient pas à détecter des sorties non compréhensibles et non attribuables, mais même la métrique TABLE F1, qui est agnostique de référence, est insuffisante.

Cette découverte est intuitive puisque ces métriques n'ont pas été conçues pour évaluer la justesse du raisonnement. Néanmoins, elles sont utilisées pour évaluer les résultats dans les approches récentes de données à texte (par exemple, Mehta et al., 2022 ; Yin and Wan, 2022 ; Anders et al., 2022), bien que la plupart soulignent les limites de ces évaluations automatiques.

Effectuer l'analyse de corrélation en utilisant uniquement la compréhensibilité comme cible, ce qui est une tâche beaucoup plus facile pour une métrique, ne conduit qu'à des résultats légèrement améliorés, BLEURT-20 ayant une corrélation de 0,22, tandis que toutes les métriques restantes sont égales ou inférieures à 0,13. Les résultats pour les questions de raisonnement et de comptage de cellules sont également médiocres, avec des corrélations maximales de 0,09 et 0,18 respectivement.

La métrique spécifique aux ensembles de données STATA se comporte beaucoup mieux. De même, la comparaison des sorties aux références ne contribue pas à une corrélation améliorée et l'estimation de la qualité est la meilleure configuration, atteignant une corrélation de 0,66, ce qui dans ce cas est équivalent à une AUC de 0,91. Cette corrélation est comparable à l'accord entre les évaluateurs et nos annotations de référence internes. Nos expériences ont également montré qu'il était nécessaire de commencer avec un grand modèle pré-entraîné : l'entraînement dans la configuration QE à partir d'un mT5<sub>base</sub> n'a atteint qu'une corrélation de 0,21, ne surpassant que légèrement les métriques existantes.

Suite à ces résultats, nous présentons principalement les résultats obtenus avec STATA dans la section suivante (voir l'Appendice G pour les résultats avec d'autres métriques). Nous considérons chrF comme la métrique existante la plus performante, mais nous recommandons la prudence dans l’interprétation de ses chiffres.

## 5.3 Évaluation automatique

Nous montrons les résultats de l'évaluation automatique dans le tableau 4. Semblable aux résultats de l'évaluation humaine, le modèle pré-entraîné sur des données supplémentaires dans les langues africaines surpasse légèrement le modèle standard mT5<sub>small</sub>, mais ne s'approche pas des performances de mT5<sub>XXL</sub>, démontrant l'impact de l'échelle même pour les langues sous-représentées. De même, tous les modèles entraînés de manière multilingue surpassent l'entraînement monolingue. Les configurations multilingues fonctionnent de manière similaire les unes aux autres, avec SKIP NO REFERENCES et SKIP NO OVERLAP menant aux scores les plus élevés. Bien que chrF classe correctement les modèles XXL au-dessus des autres, mais seulement avec une très faible marge, et il ne parvient pas à distinguer entre les configurations d'entraînement monolingue et multilingue.

p08-01.png

Tableau 4 : Résultats d'évaluation. MONOLINGUAL représente la moyenne des scores des performances dans la langue des modèles monolingues entraînés séparément. Tous les autres sont des modèles entraînés de manière multilingue et nous faisons la moyenne de leurs scores par langue. SKIP NO REFERENCES omet les exemples d'entraînement sans références tandis que TAGGED utilise un indicateur binaire dans l'entrée pour indiquer si une sortie est vide. Les deux dernières variantes s'appuient sur TAGGED pour filtrer en outre les exemples d'entraînement où les valeurs du tableau sont manquantes ou lorsqu'une référence n'a pas de chevauchement avec une valeur dans le tableau. Pour chaque colonne, nous mettons en gras les meilleurs résultats (y compris ceux qui ne sont pas significativement différents d'eux). Selon STATA, les gains les plus importants proviennent du passage à des modèles plus grands et à la fois SKIP NO REFERENCES et SKIP NO OVERLAP surpassent les autres modalités.

Nous présentons et discutons les performances monolingues et interlingues des modèles utilisant STATA QE dans l'Appendice F. Nos principales observations sont : i) l'anglais est loin d'être la meilleure langue source ; ii) le swahili est la meilleure langue source, probablement en raison de ses fortes connexions linguistiques avec les autres langues de nos données ; et iii) les modèles ont des performances similaires pour les langues tonales comme le haoussa et le yorùbá, ce qui peut être dû au fait que les données du rapport gouvernemental utilisent une orthographe romanisée pour le haoussa, qui omet les informations sur le ton et la longueur des voyelles (Schuh et Yalwa, 1993) et peut ainsi faciliter le transfert interlingue. En revanche, si nous avions compté sur les résultats interlingues utilisant les métriques standard dans les Appendices G et H (pour le russe en zero-shot), nous aurions été amenés à des conclusions très différentes. Par exemple, les métriques standard ne parviennent pas à identifier les résultats faibles des modèles plus petits et présentent à tort le haoussa et le yorùbá comme les langues les plus fortes. Cette divergence souligne la nécessité de bonnes métriques.

Cas de défaillance Nous observons une différence qualitative entre les sorties des petits modèles et celles du grand modèle. Les modèles plus petits échouent très souvent à analyser syntaxiquement le tableau et génèrent des résultats insensés comme « However, the majority of women age 30-49 are twice as likely to be fed the first birth. » dans le contexte des âges à la première naissance. En plus de l'échec complet, le modèle génère « majority » et « twice as likely » dans le même contexte, ce qui montre qu'il n'a pas appris les associations correctes requises pour le raisonnement. De plus, bon nombre des exemples incompréhensibles souffrent de répétitions et d'erreurs grammaticales comme dans « However, the majority of women age 30-49 have a typical of births and the lowest percentage of women who have a twice as high as a typical of births. »

En revanche, les grands modèles échouent rarement à un tel niveau fondamental et génèrent parfois des artefacts de jeu de données qui comprennent des généralisations comme « The results show that the earlier start of family formation is very similar to the typical pattern. » Un autre problème qui se pose dans les grands modèles est celui des sorties dans lesquelles le raisonnement est correct, mais énoncé de façon très maladroite, comme dans « Women are least likely to own a home alone or jointly with a partner, as compared with 34% of men ». D'autres exemples peuvent être trouvés dans nos annotations humaines publiées.

## 6 Conclusion

Dans cet article, nous présentons TATA, un ensemble de données de table-à-texte couvrant neuf langues différentes avec un accent sur les langues africaines et les langues parlées en Afrique. TATA est le premier jeu de données multilingue table-à-texte parmi de nombreux jeux de données existants en anglais uniquement, et il est également entièrement parallèle, permettant de mener des recherches sur le transfert interlingue. Nous expérimentons différentes stratégies d'entraînement monolingue et multilingue filtrées et augmentées pour divers modèles. Notre vaste évaluation automatique et humaine identifie de multiples pistes d’améliorations futures en termes de compréhensibilité, d’attribution et de fidélité des modèles de génération neuronale et de leurs métriques. Nous développons la métrique STATA basée sur des données supplémentaires collectées sur l'ensemble de développement et démontrons qu'elle a un accord beaucoup meilleur avec les évaluations humaines que les métriques existantes, que nous considérons comme peu fiables et qui, selon nous, conduisent à des résultats trompeurs lors de l'analyse du transfert entre langues.

## Limites

Tout d'abord, bien que nous ayons transcrit toutes les tables disponibles dans leur langue, la majorité des tables ont été publiées en anglais comme première langue. Nous utilisons des traducteurs professionnels pour traduire les données, ce qui rend plausible l'existence de certains traits de traduction dans les données. De plus, il était inévitable de collecter des phrases de référence qui sont seulement partiellement impliquées par les tables sources, comme le montre le Tableau 2. Puisque nos expériences montrent que le filtrage supplémentaire ne conduit pas à une amélioration des performances, nous publions l'ensemble de données tel quel et encourageons d'autres chercheurs à étudier de meilleures stratégies de filtrage. De plus, nous traitons STATA QE comme la métrique principale pour l'ensemble de données, qui est agnostique aux références et devrait donc être plus robuste au bruit.

Nous notons enfin que le domaine des rapports sur la santé comprend des sujets potentiellement sensibles liés à la reproduction, à la violence, à la maladie et à la mort. Les valeurs négatives perçues pourraient être utilisées pour amplifier les stéréotypes sur les personnes des régions ou des pays respectifs. Nous soulignons donc que l'utilisation académique prévue de cet ensemble de données est de développer et d'évaluer des modèles qui rendent compte neutrement du contenu de ces tableaux, mais ne pas utiliser les résultats pour faire des jugements de valeur.

## Notes

∗ Travail effectué chez Google.

1 Nous publions toutes les données à https://github.com/google-research/url-nlp.

2 Les langues ont été sélectionnées en fonction de la disponibilité de données parallèles publiées par le programme Demographic and Health Surveys (DHS) (https://dhsprogram.com/). L'arabe, le haoussa, l'igbo, le swahili et le yorùbá sont parlés dans les pays où le DHS mène ses enquêtes. Ces enquêtes sont publiées en parallèle avec la langue coloniale parlée dans ces pays : l'anglais, le français et le portugais. Le russe a été choisi comme langue de test jamais vue.

3 Nous utilisons les termes transcrire et transcription comme une abréviation du processus où les images de graphiques et de diagrammes (infographies) et leurs descriptions sont converties manuellement par des annotateurs humains en représentations tabulaires de feuilles de calcul.

4 Une exception est le sous-ensemble RotoWire anglais-allemand créé pour une tâche partagée (Hayashi et al., 2019).

5 https://dhsprogram.com/

6 Chaque annotateur a suivi 2–3 tours de formation au cours desquels les auteurs ont fourni des commentaires sur 558 tableaux transcrits pour en vérifier l'exactitude. Les annotateurs se sont appuyés sur le parallélisme des documents pour extraire du contenu pour les langues qu'ils ne parlent pas (et étaient familiers avec le système orthographique pertinent). Nous publions toutes les instructions d'annotation avec les données.

7 Autres exemples présentés en Annexe A.

8 Nous avons choisi le russe en raison du nombre de PDF disponibles dans le même format. Nous avons également considéré le turc, mais n'avons trouvé que quatre tables utilisables.

9 Bien que les travaux antérieurs (p. ex. Wiseman et coll., 2017) aient utilisé une représentation similaire, l’étude DART était la première étude plus vaste sur la façon de représenter les tables.

10 À titre de comparaison, l'estimation pour les langues pertinentes dans les treebanks Universal Dependencies 2.10 (De Marneffe et al., 2021) largement utilisées avec mC4 est de 45 % (moyennée sur l'arabe, l'anglais, le français, le portugais, le russe et le yorùbá).

11 Pour les hyperparamètres, voir l'annexe B.

12 Ces stratégies peuvent également être appliquées aux configurations monolingues, mais nous omettons de telles expériences par souci de concision et nous concentrons sur la configuration la plus performante (multilingue).

13 Les deux ensembles seront publiés.

14 Les instructions sont disponibles en Annexe J.

15 Plus de détails sont dans l'annexe C.

16 Puisque PARENT rapporte des scores agrégés sur l'ensemble du corpus de test, nous ne pouvons pas calculer la corrélation au niveau des segments, mais nous avons constaté une performance tout aussi médiocre lors de son évaluation au niveau du système.

17 La définition exacte que nous utilisons est "Une description non compréhensible n'est pas intelligible en raison d'une formulation significativement malformée."

## Références

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric NLP for African languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814–3841, Dublin, Ireland. Association for Computational Linguistics.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

Kabir Ahuja, Shanu Kumar, Sandipan Dandapat, and Monojit Choudhury. 2022. Multi task learning for zero shot performance prediction of multilingual models. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5454–5467, Dublin, Ireland. Association for Computational Linguistics.

Jesujoba Alabi, Kwabena Amponsah-Kaakyire, David Adelani, and Cristina España-Bonet. 2020. Massive vs. curated embeddings for low-resourced languages: the case of Yorùbá and Twi. In Proceedings of the 12th Language Resources and Evaluation Conference, pages 2754–2762, Marseille, France. European Language Resources Association.

Tisha Anders, Alexandru Coca, and Bill Byrne. 2022. uFACT: Unfaithful alien-corpora training for semantically consistent data-to-text generation. In Findings of the Association for Computational Linguistics: ACL 2022, pages 2836–2841, Dublin, Ireland. Association for Computational Linguistics.

Ankit Arun, Soumya Batra, Vikas Bhardwaj, Ashwini Challa, Pinar Donmez, Peyman Heidari, Hakan Inan, Shashank Jain, Anuj Kumar, Shawn Mei, Karthik Mohan, and Michael White. 2020. Best practices for data-efficient modeling in NLG:how to train production-ready neural models with less data. In Proceedings of the 28th International Conference on Computational Linguistics: Industry Track, pages 64–77, Online. International Committee on Computational Linguistics.

Yuri Bizzoni, Tom S Juzek, Cristina España-Bonet, Koel Dutta Chowdhury, Josef van Genabith, and Elke Teich. 2020. How human is machine translationese? comparing human and machine translations of text and speech. In Proceedings of the 17th International Conference on Spoken Language Translation, pages 280–290, Online. Association for Computational Linguistics.

Nicholas Carlini, Daphne Ippolito, Matthew Jagielski, Katherine Lee, Florian Tramèr, and Chiyuan Zhang. 2022. Quantifying memorization across neural language models. CoRR, abs/2202.07646.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. 2020. Language ID in the wild: Unexpected challenges on the path to a thousand-language web text corpus. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6588–6608, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Paul F Christiano, Jan Leike, Tom Brown, Miljan Martic, Shane Legg, and Dario Amodei. 2017. Deep reinforcement learning from human preferences. Advances in neural information processing systems, 30.

Marie-Catherine De Marneffe, Christopher D Manning, Joakim Nivre, and Daniel Zeman. 2021. Universal dependencies. Computational linguistics, 47(2):255–308.

Seniz Demir, Sandra Carberry, and Kathleen F. McCoy. 2012. Summarizing information graphics textually. Computational Linguistics, 38(3):527–574.

Bhuwan Dhingra, Manaal Faruqui, Ankur Parikh, Ming-Wei Chang, Dipanjan Das, and William Cohen. 2019. Handling divergent reference texts when evaluating table-to-text generation. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4884–4895, Florence, Italy. Association for Computational Linguistics.

Ondřej Dušek, David M. Howcroft, and Verena Rieser. 2019. Semantic noise matters for neural natural language generation. In Proceedings of the 12th International Conference on Natural Language Generation, pages 421–426, Tokyo, Japan. Association for Computational Linguistics.

Ondřej Dušek and Filip Jurčíček. 2019. Neural generation for czech: Data and baselines. arXiv preprint arXiv:1910.05298.

Fahim Faisal, Yinkai Wang, and Antonios Anastasopoulos. 2022. Dataset geography: Mapping language data to language users. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3381–3411, Dublin, Ireland. Association for Computational Linguistics.

Massimo Fasciano and Guy Lapalme. 1996. PostGraphe: A system for the generation of statistical graphics and text. In Eighth International Natural Language Generation Workshop.

Katja Filippova. 2020. Controlled hallucinations: Learning to generate faithfully from noisy data. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 864–870, Online. Association for Computational Linguistics.

Claire Gardent, Anastasia Shimorina, Shashi Narayan, and Laura Perez-Beltrachini. 2017a. Creating training corpora for NLG micro-planners. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 179–188, Vancouver, Canada. Association for Computational Linguistics.

Claire Gardent, Anastasia Shimorina, Shashi Narayan, and Laura Perez-Beltrachini. 2017b. The WebNLG challenge: Generating text from RDF data. In Proceedings of the 10th International Conference on Natural Language Generation, pages 124–133, Santiago de Compostela, Spain. Association for Computational Linguistics.

Sebastian Gehrmann, Elizabeth Clark, and Thibault Sellam. 2022. Repairing the cracked foundation: A survey of obstacles in evaluation practices for generated text. CoRR, abs/2202.06935.

Yvette Graham, Barry Haddow, and Philipp Koehn. 2020. Statistical power and translationese in machine translation evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 72–81, Online. Association for Computational Linguistics.

Hiroaki Hayashi, Yusuke Oda, Alexandra Birch, Ioannis Konstas, Andrew Finch, Minh-Thang Luong, Graham Neubig, and Katsuhito Sudoh. 2019. Findings of the third workshop on neural generation and translation. In Proceedings of the 3rd Workshop on Neural Generation and Translation, pages 1–14, Hong Kong. Association for Computational Linguistics.

Ting-Yao Hsu, C Lee Giles, and Ting-Hao Huang. 2021. SciCap: Generating captions for scientific figures. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 3258–3264, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Jenna Kanerva, Samuel Rönnqvist, Riina Kekki, Tapio Salakoski, and Filip Ginter. 2019. Template-free data-to-text generation of Finnish sports news. In Proceedings of the 22nd Nordic Conference on Computational Linguistics, pages 242–252, Turku, Finland. Linköping University Electronic Press.

Shankar Kantharaj, Rixie Tiffany Leong, Xiang Lin, Ahmed Masry, Megh Thakkar, Enamul Hoque, and Shafiq Joty. 2022. Chart-to-text: A large-scale benchmark for chart summarization. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 4005–4023, Dublin, Ireland. Association for Computational Linguistics.

Rémi Lebret, David Grangier, and Michael Auli. 2016. Neural text generation from structured data with application to the biography domain. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pages 1203–1213, Austin, Texas. Association for Computational Linguistics.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74–81, Barcelona, Spain. Association for Computational Linguistics.

Shikib Mehri, Jinho Choi, Luis Fernando D'Haro, Jan Deriu, Maxine Eskenazi, Milica Gasic, Kallirroi Georgila, Dilek Hakkani-Tur, Zekang Li, Verena Rieser, Samira Shaikh, David Traum, Yi-Ting Yeh, Zhou Yu, Yizhe Zhang, and Chen Zhang. 2022. Report from the nsf future directions workshop on automatic evaluation of dialog: Research directions and challenges.

Sanket Vaibhav Mehta, Jinfeng Rao, Yi Tay, Mihir Kale, Ankur Parikh, and Emma Strubell. 2022. Improving compositional generalization with self-training for data-to-text generation. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 4205–4219, Dublin, Ireland. Association for Computational Linguistics.

Vibhu O. Mittal, Johanna D. Moore, Giuseppe Carenini, and Steven Roth. 1998. Describing complex charts in natural language: A caption generation system. Computational Linguistics, 24(3):431–467.

Linyong Nan, Dragomir Radev, Rui Zhang, Amrit Rau, Abhinand Sivaprasad, Chiachun Hsieh, Xiangru Tang, Aadit Vyas, Neha Verma, Pranav Krishna, Yangxiaokang Liu, Nadia Irwanto, Jessica Pan, Faiaz Rahman, Ahmad Zaidi, Mutethia Mutuma, Yasin Tarabar, Ankit Gupta, Tao Yu, Yi Chern Tan, Xi Victoria Lin, Caiming Xiong, Richard Socher, and Nazneen Fatema Rajani. 2021. DART: Open-domain structured data record to text generation. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 432–447, Online. Association for Computational Linguistics.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

Jekaterina Novikova, Ondřej Dušek, and Verena Rieser. 2017. The E2E dataset: New challenges for end-to-end generation. In Proceedings of the 18th Annual SIGdial Meeting on Discourse and Dialogue, pages 201–206, Saarbrücken, Germany. Association for Computational Linguistics.

Jason Obeid and Enamul Hoque. 2020. Chart-to-text: Generating natural language descriptions for charts by adapting the transformer model. In Proceedings of the 13th International Conference on Natural Language Generation, pages 138–147, Dublin, Ireland. Association for Computational Linguistics.

Ankur Parikh, Xuezhi Wang, Sebastian Gehrmann, Manaal Faruqui, Bhuwan Dhingra, Diyi Yang, and Dipanjan Das. 2020. ToTTo: A controlled table-to-text generation dataset. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 1173–1186, Online. Association for Computational Linguistics.

Edoardo Maria Ponti, Goran Glavaš, Olga Majewska, Qianchu Liu, Ivan Vulić, and Anna Korhonen. 2020. XCOPA: A multilingual dataset for causal commonsense reasoning. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2362–2376, Online. Association for Computational Linguistics.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Amy Pu, Hyung Won Chung, Ankur Parikh, Sebastian Gehrmann, and Thibault Sellam. 2021. Learning compact metrics for MT. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 751–762, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Ratish Puduppully and Mirella Lapata. 2021. Data-to-text generation with macro planning. Transactions of the Association for Computational Linguistics, 9:510–527.

Hannah Rashkin, Vitaly Nikolaev, Matthew Lamm, Michael Collins, Dipanjan Das, Slav Petrov, Gaurav Singh Tomar, Iulia Turc, and David Reitter. 2021.

Measuring attribution in natural language generation models. CoRR, abs/2112.12870.

Lena Reed, Shereen Oraby, and Marilyn Walker. 2018. Can neural generators for dialogue learn sentence planning and discourse structuring? In Proceedings of the 11th International Conference on Natural Language Generation, pages 284–295, Tilburg University, The Netherlands. Association for Computational Linguistics.

Ehud Reiter and Robert Dale. 1997. Building applied natural language generation systems. Natural Language Engineering, 3(1):57–87.

Sebastian Ruder, Noah Constant, Jan Botha, Aditya Siddhant, Orhan Firat, Jinlan Fu, Pengfei Liu, Junjie Hu, Dan Garrette, Graham Neubig, and Melvin Johnson. 2021. XTREME-R: Towards more challenging and nuanced multilingual evaluation. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 10215–10245, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Russell G Schuh and Lawan D Yalwa. 1993. Hausa. Journal of the International Phonetic Association, 23(2):77–82.

Thibault Sellam, Dipanjan Das, and Ankur Parikh. 2020. BLEURT: Learning robust metrics for text generation. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 7881–7892, Online. Association for Computational Linguistics.

Somayajulu G Sripada, Ehud Reiter, Ian Davy, and Kristian Nilssen. 2004. Lessons from deploying nlg technology for marine weather forecast text generation. WEATHER, 5:7.

Lya Hulliyyatus Suadaa, Hidetaka Kamigaito, Kotaro Funakoshi, Manabu Okumura, and Hiroya Takamura. 2021. Towards table-to-text generation with numerical reasoning. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 1451–1465, Online. Association for Computational Linguistics.

Craig Thomson, Ehud Reiter, and Somayajulu Sripada. 2020. SportSett:basketball - a robust and maintainable data-set for natural language generation. In Proceedings of the Workshop on Intelligent Information Processing and Natural Language Generation, pages 32–40, Santiago de Compostela, Spain. Association for Computational Lingustics.

Romal Thoppilan, Daniel De Freitas, Jamie Hall, Noam Shazeer, Apoorv Kulshreshtha, Heng-Tze Cheng, Alicia Jin, Taylor Bos, Leslie Baker, Yu Du, YaGuang Li, Hongrae Lee, Huaixiu Steven Zheng, Amin Ghafouri, Marcelo Menegali, Yanping Huang, Maxim Krikun, Dmitry Lepikhin, James Qin, Dehao Chen, Yuanzhong Xu, Zhifeng Chen, Adam Roberts, Maarten Bosma, Yanqi Zhou, Chung-Ching Chang, Igor Krivokon, Will Rusch, Marc Pickett, Kathleen S. Meier-Hellstern, Meredith Ringel Morris, Tulsee Doshi, Renelito Delos Santos, Toju Duke, Johnny Soraker, Ben Zevenbergen, Vinodkumar Prabhakaran, Mark Diaz, Ben Hutchinson, Kristen Olson, Alejandra Molina, Erin Hoffman-John, Josh Lee, Lora Aroyo, Ravi Rajakumar, Alena Butryna, Matthew Lamm, Viktoriya Kuzmina, Joe Fenton, Aaron Cohen, Rachel Bernstein, Ray Kurzweil, Blaise Aguera-Arcas, Claire Cui, Marian Croak, Ed H. Chi, and Quoc Le. 2022. Lamda: Language models for dialog applications. CoRR, abs/2201.08239.

Sonja Tirkkonen-Condit. 2002. Translationese—a myth or an empirical fact?: A study into the linguistic identifiability of translated language. Target. International Journal of Translation Studies, 14(2):207–220.

Daniel Varab and Natalie Schluter. 2021. MassiveSumm: a very large-scale, very multilingual, news summarisation dataset. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 10150–10161, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

The Washington Post. 2020. The washington post to debut ai-powered audio updates for 2020 election results. Washington Post.

Sam Wiseman, Stuart Shieber, and Alexander Rush. 2017. Challenges in data-to-document generation. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pages 2253–2263, Copenhagen, Denmark. Association for Computational Linguistics.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Xunjian Yin and Xiaojun Wan. 2022. How do Seq2Seq models perform on end-to-end data-to-text generation? In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 7701–7710, Dublin, Ireland. Association for Computational Linguistics.

Ann Yuan, Daphne Ippolito, Vitaly Nikolaev, Chris Callison-Burch, Andy Coenen, and Sebastian Gehrmann. 2021. Synthbio: A case study in human-ai collaborative curation of text datasets. CoRR, abs/2111.06467.

p13-01.png

Figure 3 : Deux exemples d'infographies et leurs descriptions associées. Les rectangles colorés indiquent où se trouve l'information du texte dans la figure. (A) La première phrase compare tous les chiffres sauf le total et en déduit que les chiffres sont en augmentation. La deuxième phrase ne nécessite aucun raisonnement, mais nécessite l'inférence que 6–59 mois peut être énoncé comme "en dessous de l'âge de 5". (B) Cette phrase nécessite d'identifier la tendance globale et de calculer l'augmentation maximale de la population comme la différence entre le taux de natalité et le taux de mortalité (31,9 − 6,5 = 25,5). En plus des valeurs, les phrases des deux exemples nécessitent d'accéder au titre, à l'unité de mesure ou aux étiquettes des axes.

## A Exemples supplémentaires

La figure 3 présente deux exemples supplémentaires de défis de raisonnement dans TATA.

## B Détails sur l'entraînement du modèle

Nous entraînons tous les modèles avec un taux d'apprentissage constant de 0,001 et un taux de dropout de 0,1 pour toutes les tâches, en suivant les suggestions de Xue et al. (2021). Pendant l'entraînement, nous surveillons la perte de validation toutes les 25 étapes pour un maximum de 5 000 étapes et choisissons le point de contrôle avec la perte minimale. Alors que le modèle XXL converge généralement en 100 à 200 étapes, les modèles plus petits nécessitent souvent plus de 2 000 étapes pour converger.

## C Détails sur STATA

Nous utilisons mT5-XXL (Xue et al., 2021) comme modèle de base que nous peaufinons pour 2500 étapes avec une taille de lot de 32 en utilisant un taux d'apprentissage constant de 1e-4. Les entrées sont tronquées à une longueur maximale de 2048. Nous ajoutons les entrées suivantes en fonction du type de métrique : Si la métrique utilise l'entrée, nous utilisons la représentation linéarisée de l'exemple suivant une balise [source]. Si la métrique utilise les références, nous en échantillonnons trois pour la cohérence, et les ajoutons après les balises [reference]. La sortie suit toujours une balise [candidate].

## D Détails de l'évaluation humaine

Chaque phrase est annotée pour une série de jusqu'à quatre questions. Les deux premières questions demandent si les annotateurs sont d'accord avec des énoncés binaires, mettant en œuvre une variante de "Attribution to Identifiable Sources" (AIS ; Rashkin et al., 2021). La première demande si une phrase est globalement compréhensible par un annotateur, en tolérant les erreurs grammaticales mineures. Si la réponse est non, l'annotation de l'exemple est complète. Sinon, la tâche passe à la question suivante, qui demande si toutes les informations de la phrase sont attribuables au tableau ou à ses méta-informations, c'est-à-dire si chaque partie de la sortie du modèle est fondée sur l'entrée. Une seule erreur (p. ex., un nombre ou une étiquette) signifie que la phrase n'est pas attribuable, la seule exception étant des écarts d'arrondissement mineurs (p. ex., « deux tiers » au lieu de « 65 % »). Si la réponse à la deuxième question est non, la tâche se termine ; sinon, nous posons deux questions finales.

La troisième question demande si le texte généré nécessite un raisonnement ou une comparaison de deux cellules ou plus ("X a le Y le plus élevé", ou "X a plus de Y que Z"), et la dernière question demande aux annotateurs de compter le nombre de cellules que l'on doit regarder pour générer l'information dans une phrase donnée.

p14-01.png

Figure 4 : Performance de transfert interlingue zero-shot de différents modèles monolingues sur toutes les paires de langues en utilisant des métriques standard. Chaque valeur représente une moyenne sur les métriques traditionnelles pour un modèle entraîné sur une langue (lignes) et évalué sur une autre (colonnes). La dernière ligne/colonne représentent une moyenne. Comme prévu, les valeurs les plus élevées se trouvent le long de la diagonale intra-langue, mais nous observons également un comportement curieux pour le haoussa et le yorùbá et, en général, de grandes divergences avec les chiffres présentés dans la Figure 5.

p14-02.png

Figure 5 : Performance de transfert interlingue zero-shot de différents modèles monolingues sur toutes les paires de langues. Chaque valeur représente la métrique STATA QE pour un modèle entraîné sur une langue (lignes) et évalué sur une autre (colonnes). La dernière ligne/colonne représentent une moyenne.

## E Résultats détaillés de l'évaluation humaine

Le tableau 8 présente les résultats détaillés de l'évaluation humaine par langue. On peut observer qu'il existe une certaine variation entre les langues (par exemple, tous les exemples en Yorùbá ont été jugés comme utilisant le raisonnement), ce que nous attribuons à une compréhension différente des instructions pour les annotateurs dans différentes langues. En conséquence, nous suggérons de ne pas comparer les résultats entre les langues mais plutôt de se concentrer sur la comparaison entre les modèles pour une langue donnée.

En se concentrant sur cela, les résultats sont surprenamment cohérents. Les deux plus petits modèles ont des scores extrêmement bas pour les deux premières questions tandis que le modèle de taille XXL suit les références avec une petite marge entre les deux. Il y a place à des améliorations importantes sur la tâche puisque le succès signifierait être proche de 1,0 pour compréhensible et attribuable, ce qu'aucun modèle n'atteint.

Bien que les références ne soient pas parfaites non plus, STATA ne les utilise pas dans la configuration QE, et TATA est donc un banc d'essai approprié pour apprendre à partir d'étiquettes quelque peu bruitées. Nous notons en outre que les résultats pour les références ne représentent qu'une seule référence parmi les 3+ disponibles et qu'il y a donc une forte probabilité que l'ensemble des références donne une image plus précise de l'espace de sortie pour une table.

## F Résultats interlingues avec StATA

Nous présentons la performance monolingue et interlingue de modèles entraînés sur chaque langue individuellement dans la Figure 6. La figure montre le score STATA QE pour chaque langue d'entraînement (lignes) évaluée sur chaque langue cible (colonnes), ainsi que les moyennes.

p15-01.png

Figure 6 : Performance de transfert interlingue zero-shot de différents modèles monolingues sur toutes les paires de langues. Chaque valeur représente la métrique STATA QE pour un modèle XXL entraîné sur une langue (lignes) et évalué sur une autre (colonnes). La dernière ligne/colonne représentent une moyenne.

Nous faisons trois observations clés. Tout d’abord, il est évident que l’anglais est loin d’être la meilleure langue source malgré sa prévalence dans le corpus de pré-entraînement. Cela valide notre choix de conception pour éviter les données centrées sur l'anglais lors de la collecte de TATA, et pointe vers des travaux futurs pour collecter des données spécifiques aux lieux non occidentaux. Deuxièmement, le swahili atteint les performances les plus élevées dans presque tous les scénarios de transfert. Le swahili partage un vocabulaire substantiel avec l'anglais, l'arabe et le portugais, et il est lointainement apparenté à l'igbo et au yorùbá. Ces liens linguistiques forts expliquent probablement cette observation. Cependant, le swahili se transfère même bien au haoussa, qui est à la fois géographiquement et génétiquement éloigné du swahili (tchadique vs. Volta-Congo/Niger pour les autres).

Enfin, dans le transfert interlingue entre les autres langues africaines, nous observons certains effets faibles de leur distribution géographique ou de leur relation génétique, en accord avec les résultats antérieurs selon lesquels la localisation géographique des locuteurs et la similarité linguistique entre deux langues sont indicatives d'un transfert positif (Ahuja et al., 2022). Nous nous attendrions à des effets de transfert positifs entre le haoussa, l'igbo et le yorùbá, en raison de leur distribution géographique proximale en Afrique de l'Ouest, et à des effets encore plus forts entre l'igbo et le yorùbá, qui sont plus proches l'un de l'autre que du haoussa. Mais, nous ne voyons pas de preuve forte de cette relation.

De plus, bien que les langues tonales comme le haoussa et le yorùbá ne soient pas bien représentées dans les données de pré-entraînement et les tokeniseurs (Alabi et al., 2020 ; Adebara et Abdul-Mageed, 2022), les modèles fonctionnent aussi bien que pour les autres langues, avec un léger avantage pour le haoussa. Cet avantage pourrait s'expliquer par le fait que TATA est basé sur des rapports gouvernementaux qui utilisent l'orthographe romanisée pour le haoussa, laquelle omet les informations sur le ton et la longueur des voyelles (Schuh et Yalwa, 1993), et qui peut ainsi faciliter le transfert interlingue.

p15-02.png

Tableau 5 : Résultats de test chrF bruités pour le transfert zero-shot vers le russe pour des modèles entraînés de manière multilingue.

Les chiffres de performance interlingue soulignent également davantage la nécessité de bonnes métriques. Nous présentons une version étendue de la figure en utilisant une moyenne de toutes les métriques existantes et avec STATA dans la section suivante dans les Figures 4 et 5. Si nous avions compté sur les métriques existantes, nous aurions été amenés à des conclusions très différentes.

## G Résultats interlingues avec différentes métriques

Les figures 4 et 5 montrent les résultats interlingues détaillés lorsque l'on s'appuie sur les métriques standards (4) comparées à STATA (5). Pour les métriques standard, nous présentons une moyenne de nos métriques de base pour chaque paire (modèle, langue). Les mesures standard ne parviennent pas à identifier les faibles résultats des modèles plus petits et présentent par erreur le haoussa et le yorùbá comme les langues les plus fortes.

## H Évaluation zero-shot vers le russe

Puisqu'il n'y a pas de données d'entraînement pour STATA en russe, nous laissons l'évaluation approfondie du zero-shot dans une langue éloignée pour des travaux futurs et nous nous concentrons sur les nombres chrF bruités dans le tableau 5. Alors que les différences entre les configurations étaient faibles en utilisant chrF dans le tableau 4, pour le transfert zero-shot vers une nouvelle langue, SKIP NO REFERENCES semble donner les meilleurs résultats avec une marge significative.

## I Instructions de transcription

Voici les instructions qui ont été présentées aux annotateurs lors de la transcription. Notez qu'il existe plusieurs références à des feuilles de calcul qui enregistrent des liens vers les documents externes et vers des endroits où les annotateurs peuvent entrer les transcriptions. Chaque étape des instructions était en outre accompagnée de captures d'écran que nous sommes incapables de partager.

## I.1 Aperçu

Vous allez accéder à deux documents PDF dont le contenu et la structure sont similaires. L'un sera en anglais et l'autre est une version du document dans une langue différente. Vous n'avez pas besoin de connaître l'autre langue pour cette tâche, l'anglais est suffisant. À partir de l'anglais, vous travaillerez dès le début du document et trouverez les graphiques, les convertirez en tableau à l'aide de Google Sheets, extrairez tout texte qui fait référence au graphique, puis répéterez le processus dans l'autre langue. Vous prendrez également une capture d'écran des deux graphiques et les enregistrerez sur Google Drive.

Nous sommes intéressés par le résultat ainsi que par le processus : veuillez nous faire savoir si quelque chose dans ce document n'est pas clair et quels défis vous rencontrez en suivant les étapes ci-dessous. Si vous souhaitez laisser des commentaires spécifiques sur une table particulière (par exemple, des doutes, des questions, quelque chose dont vous n'étiez pas sûr), veuillez les ajouter dans la colonne S "Commentaires" dans l'index de la table.

## I.2 Aide-mémoire

Réclamer l'affectation de votre document à partir de cette liste

Ouvrez les fichiers et les tableaux PDF.

Trouvez le premier graphique dans le document en anglais et transposez-le dans un tableau dans la feuille de calcul en remplissant le modèle dans l'onglet 1.

Faites une capture d'écran du graphique, téléchargez-la dans le dossier et renommez-la pour qu'elle corresponde au nom du tableau.

Ajoutez le texte du tableau.

Répétez les étapes 2 à 5 pour le même graphique dans la langue seconde.

Trouvez le graphique suivant en anglais et répétez les étapes 2 à 6.

Rappelez-vous toujours de:

Vérifiez l'orthographe, surtout lorsque vous transcrivez une langue que vous ne parlez pas.

Vérifiez que le numéro de l'ID de la table correspond au nom de l'onglet.

## I.3 Créer votre première table en anglais

1. Les documents à partir desquels vous allez extraire les données sont au format PDF. Vous travaillerez sur un document à la fois. Revendiquez le document sur lequel vous allez travailler à partir de cet index de documents en ajoutant votre nom d'utilisateur à la cellule « Revendiqué par » de l'une des lignes.

2. Ouvrez maintenant les documents PDF répertoriés dans les colonnes C et E de la même ligne. Il peut y avoir deux PDF différents, un par langue, ou un seul, où le contenu en langue seconde suit le contenu en première langue. Si c'est le cas, vous verrez le même texte dans les colonnes C et E.

3. Maintenant, ouvrez les feuilles de calcul liées à partir des colonnes D et F. C'est là que vous allez créer les tables. Les deux feuilles de calcul ont le même nom alphanumérique avec un code de deux lettres différent à la fin pour différencier l'anglais ("en") et la langue seconde. Les feuilles de calcul ont été préremplies avec des onglets modélisés pour vous permettre de transformer vos conversations. Les onglets sont nommés avec des numéros commençant à 1. Vous transcrirez le premier graphique dans l'onglet 1, le deuxième graphique dans l'onglet 2, le troisième graphique dans l'onglet 3, et ainsi de suite. Pour accéder aux onglets avec des numéros plus élevés, cliquez sur la flèche droite en bas à droite de Spreadsheets (puis sur la flèche gauche pour revenir à la vue d'origine)

4. Les modèles comprennent les champs suivants que vous devez remplir :

ID de la table : fait référence à l'ordre dans lequel le graphique apparaît dans le document : le premier graphique sera 1, le deuxième graphique sera 2 et ainsi de suite. Cela doit correspondre au numéro d'onglet dans la feuille de calcul dans laquelle vous extrayez les informations du graphique.

Numéro de page : il s'agit du numéro de la page où apparaît le graphique. Ne faites pas confiance aux numéros de page écrits à l'intérieur du document. Utilisez le numéro de page affiché dans la visionneuse PDF (voir exemple)

Titre : Il s'agit du titre du graphique tel qu'il apparaît dans le document

Unité de mesure : inclure ici l'unité de mesure du graphique / tableau

Lien de capture d'écran : Vous prendrez une capture d'écran du graphique et entrerez le lien ici (instructions ci-dessous).

Voici comment vous capturez votre écran: [Omis pour la brièveté]

5. Maintenant, il est temps de chercher des graphiques. Commencez à parcourir les PDF à partir du début de votre texte anglais à la recherche de graphiques et de tableaux. Nous sommes intéressés par tous les types de graphiques: graphiques à barres, graphiques circulaires, graphiques cartographiques, etc (voir exemples de graphiques ci-dessous). La seule exception à cette règle concerne les informations liées au VIH : veuillez ignorer tous les graphiques liés au VIH, ceux-ci ne seront pas transcrits. Liste non exclusive d’exemples liés au VIH :

Prévalence du VIH selon le statut marital

Tendances récentes des tests de dépistage du VIH

Prévalence du VIH par province

Tendances de la prévalence du VIH

Les prochaines étapes pour transcrire le graphique nécessitent un peu plus de réflexion : veuillez interpréter à un niveau de base ce sur quoi porte le graphique en anglais et quelles informations il transmet. Le copier-coller à l'aveugle ne donnera pas de bons résultats.

Vous pouvez ensuite commencer à remplir votre tableau. Entrez l'ID du tableau, le numéro de page, le titre du graphique, l'unité de mesure et le lien de la capture d'écran comme expliqué ci-dessus.

Veuillez saisir le tableau sous la ligne START OF TABLE «Enter table contents below», en laissant ce texte inchangé. Notez que vous pourriez avoir besoin d'ajouter des lignes pour inclure toutes les informations du graphique.

Ensuite, identifiez les axes dans le graphique et commencez à remplir le tableau avec des en-têtes de ligne et de colonne: copiez le texte exactement tel qu'il apparaît dans le PDF. Dans la mesure du possible, essayez d'inclure l'élément avec le plus grand nombre d'éléments dans les lignes, afin que le tableau soit plus long (vertical) que large (horizontal). Vous n'avez pas besoin de dupliquer l'unité de mesure dans le tableau s'il y a déjà d'autres en-têtes (voir l'exemple à droite, et 4-5 ci-dessous). Si l'unité de mesure est la même que l'en-tête de colonne (voir les exemples 1-3 ci-dessous), incluez-la comme en-tête de colonne.

Un exemple est montré ici (image ci-dessous, tableau à droite) et pour d'autres graphiques à la dernière page de ce document.

6. Une fois que tout le texte du graphique a été ajouté aux en-têtes de ligne et de colonne, remplissez le tableau avec les valeurs du graphique.

7. Maintenant, regardez dans le texte entourant le graphique pour trouver du texte qui fait référence au graphique. Il peut s'agir de tout ce qui mentionne explicitement les données dans le tableau. Dans le document, vous le trouverez normalement avant ou après le graphique. Nous souhaitons capturer uniquement les phrases qui décrivent ou comparent les données du graphique. Faites donc attention aux phrases non pertinentes qui apparaissent au milieu du paragraphe, comme illustré ici. [Voici un piège courant] Lorsque vous trouvez le texte, vous l'ajouterez au tableau sous la ligne "START OF TEXT «Enter text below. Move this row further down if the table needs more space»". Vous allez ajouter le texte phrase par phrase, une phrase par cellule dans la première colonne seulement, comme le montre l'exemple suivant. Assurez-vous d'inclure la casse de la phrase complète et la ponctuation, comme dans le texte original.

8.Une fois que vous avez ajouté tout le texte, ajoutez votre nouveau tableau à l'index des tableaux à côté de votre capture d'écran (étape 4) : [détails omis par souci de concision]

Félicitations ! Vous avez terminé toutes les étapes pour le premier graphique en anglais. Il est maintenant temps de passer à la langue seconde.

## I.4 CRÉER VOTRE PREMIER TABLEAU DANS LA DEUXIÈME LANGUE

1. Dans le PDF pour la langue seconde (ou la section du document bilingue à partir duquel vous travaillez qui correspond à la langue seconde), trouvez le même graphique que vous venez de transformer en tableau. Les documents sont alignés dans les deux langues, ils devraient donc se trouver à la même page dans les deux documents.

Lorsque vous trouvez le graphique, répétez les étapes 4 à 10 en utilisant le tableau de la deuxième langue dans l'index du document et en remplaçant l'endroit où il est indiqué anglais (EN) par le code à deux lettres de votre deuxième tableau (par exemple "SW" pour le kiswahili). Conseils pour travailler dans une langue seconde :

Les documents sont alignés par langue. Cela signifie que la mise en forme du texte dans une langue reflète celle de la langue seconde. Par conséquent, lorsque vous recherchez le même graphique, allez à la même page dans le deuxième document si vous avez deux documents. Ou trouvez le début de la langue seconde si vous travaillez avec un seul document bilingue, et utilisez les images et les graphiques pour vous guider jusqu'à ce que vous trouviez ce que vous cherchez.

Vérifiez le nombre de phrases dans le paragraphe en identifiant les points. Cela vous aidera à trouver le début de la phrase que vous souhaitez copier-coller.

Les noms géographiques peuvent être similaires ou liés : vous pouvez les utiliser pour confirmer que vous copiez la phrase que vous vouliez copier.

Identifiez les nombres dans la phrase : vous pouvez les utiliser pour confirmer que vous copiez la phrase que vous vouliez copier.

Arabe: L'arabe est une langue avec un système d'écriture de droite à gauche (en anglais, les mots sont écrits de gauche à droite). En parcourant un texte en arabe, rappelez-vous que les phrases commencent à droite et se poursuivent vers la gauche. Notez également que le curseur de votre souris peut se comporter bizarrement lors de la sélection du texte pour le copier-coller. Vous devrez peut-être commencer à sélectionner à partir du côté droit, et faire glisser vers la gauche.

BEAU TRAVAIL ! Vous avez deux tables alignées, une en anglais et une dans une langue différente. Continuez maintenant à ajouter d'autres tables.

## I.5 AJOUTER PLUS D'UN TABLEAU À VOS FEUILLES DE CALCUL

Après avoir complété votre premier tableau en anglais et dans votre deuxième langue, il est temps de continuer à chercher le deuxième graphique dans le document anglais. Lorsque vous trouvez le graphique suivant dans le document, remplissez l'onglet suivant (par exemple, 2) en le sélectionnant en bas de votre écran.

Répétez maintenant les étapes 4 à 10 pour l'anglais, en ajoutant une nouvelle ligne à l'index de tableau, et faites de même pour la langue seconde jusqu'à la fin du PDF. À ce stade, votre tableau devrait avoir autant d'onglets que le nombre de tableaux dans la colonne F de l'index du document.

Si quelque chose dans ces lignes directrices n'est pas clair, veuillez nous le faire savoir. Merci!

## I.6 EXEMPLES DE GRAPHIQUE ET DE TABLEAU

[5 exemples omis ici par souci de concision]

## I.7 PIÈGES COMMUNS

[Note : Chaque piège est accompagné d'une capture d'écran ou d'un exemple.]

Assurez-vous que tout le texte copié est pertinent pour le tableau. Texte non pertinent: Le retard de croissance varie également selon le gouvernorat. Le retard de croissance est inférieur à 25% à Aden, Abyan et Al Mhrah, et est le plus élevé à Reimah, à 63%. Texte pertinent : Selon l’enquête, 47 % des enfants de moins de cinq ans présentent un retard de croissance ou sont trop petits pour leur âge.

→ Veuillez ne copier que les phrases qui sont directement étayées par le graphique, ce qui signifie que les nombres dans le tableau ou ses noms de colonnes/lignes ou son titre sont directement référencés ou comparés. Si une phrase est partiellement soutenue par un tableau, veuillez quand même la copier dans son intégralité.

En arabe, assurez-vous que les phrases entières sont copiées, et que seules les phrases pertinentes sont copiées. Les points sont difficiles à repérer, mais si vous n'êtes pas sûr de l'endroit où la phrase se termine, vous pouvez vérifier en envoyant une phrase copiée via Google Translate :

Assurez-vous de transcrire également les graphiques cartographiques Dans les graphiques cartographiques, chaque région doit être une ligne distincte.

Ne laissez pas de lignes et de colonnes vides pour l'espacement Ici, nous avons deux lignes vides sous le tableau avant le début du texte, surlignées en jaune. Ces lignes doivent être supprimées (cliquez avec le bouton droit de la souris pour accéder rapidement à cette option). Les espaces vides rendent difficile la lecture automatique des tables.

Assurez-vous que le formatage des nombres correspond aux valeurs originales. Lorsque vous entrez des pourcentages (par exemple, 10 %) ou des plages (par exemple, 10-20) dans Google Sheets, ils peuvent être reformattés automatiquement et ne plus correspondre aux valeurs originales. Attention à cela. Correction en ajustant la mise en forme des nombres à l'intérieur de la feuille jusqu'à ce que votre tableau corresponde aux valeurs du document d'origine. Si vous copiez-collez à partir du document, essayez de coller sans mise en forme (Ctrl+Maj+v).

Représentation d'éléments graphiques supplémentaires Certains graphiques sont conçus de telle sorte qu'ils contiennent des éléments supplémentaires. Lorsque vous les représentez, gardez à l'esprit ce qui suit:

Annotations d'échelle secondaire
Ajoutez une colonne à gauche des catégories principales et remplissez les valeurs comme elles correspondent dans le graphique.

Supercatégories Identifiez les supercatégories dans une ligne séparée avec la cellule de valeur laissée vide. Ajoutez toutes les sous-catégories d'une supercatégorie donnée ci-dessous.

Représentation des notes de bas de page Lorsqu'un tableau ou son texte inclut des notes de bas de page, vous n'avez pas besoin d'ajouter les notes de bas de page à la feuille de calcul. Nous vous demandons en outre d'essayer de supprimer le symbole de note de bas de page du texte lui-même.

Utilisez les numéros de page PDF, pas ceux écrits dans le document Veuillez utiliser les numéros de page indiqués par le lecteur PDF et non ceux qui apparaissent à l'intérieur du document.

## J Instructions pour l'évaluation humaine

Les instructions suivantes sont celles qui ont été présentées aux annotateurs dans notre évaluation humaine.

## J.1 Aperçu

Dans cette tâche, vous évaluerez la qualité de descriptions d'une table en une seule phrase. Vous allez évaluer plusieurs phrases pour le même tableau qui sont toutes indépendantes les unes des autres. Chaque phrase descriptive doit avoir du sens et être fondée sur les informations fournies dans le tableau source.

Pour chaque phrase, nous vous demandons d'évaluer selon quatre dimensions :

1. Le texte est compréhensible

2. Toutes les informations fournies sont entièrement attribuables au tableau, à son titre et à son unité de mesure.

3. Combien de cellules le texte couvre-t-il?

4. La génération du texte nécessite le raisonnement ou la comparaison de plusieurs cellules.

Les trois premières dimensions sont des énoncés binaires où nous vous demandons de répondre par « Non » (faux) ou « Oui » (correct) et la dernière vous demande de compter le nombre de cellules qu'une description couvre. Les sections ci-dessous décrivent chacune des dimensions en détail.

## J.2 Notes supplémentaires

Les descriptions peuvent sembler très fluides et bien formées, mais peuvent contenir des inexactitudes qui ne sont pas faciles à discerner au premier abord. Faites très attention à la table. Si vous n'êtes pas sûr d'une réponse particulière, veuillez entrer "-1" dans la cellule correspondante.

(Q1) Le texte est compréhensible. Dans cette étape, vous évaluerez si vous pouvez comprendre les phrases par elles-mêmes. Vous pouvez consulter le tableau pour cette étape au cas où ce contexte serait requis, mais vous devriez ignorer toutes les autres phrases lorsque vous faites votre jugement. Lisez attentivement les phrases une par une et décidez si vous êtes d'accord avec l'affirmation suivante: "Le texte est compréhensible".

Définition: Une description non compréhensible n'est pas compréhensible en raison d'une formulation significativement mal formée.

Le but de Q1 est de filtrer les descriptions que vous ne pouvez pas évaluer selon les autres dimensions parce que vous ne pouvez pas comprendre leur signification. Si la description n'est pas claire, sélectionnez "Non". En d'autres termes, si vous ne pouvez pas comprendre ce qu'une phrase essaie de dire au point que vous ne pourrez pas l'évaluer selon les autres dimensions, marquez-la comme "Non".

Dans le cas où une phrase a des conjonctions qui n'ont pas de sens pour des phrases autonomes (par exemple, commençant par "Cependant", vous pouvez toujours la marquer comme compréhensible si le reste de la phrase a du sens.

Veuillez ne rien marquer comme « Non » qui soit factuellement incorrect, en portant des jugements de valeur. La question ne vise qu'à filtrer les phrases comme « The proportion of women declined by 30% » ou « Women proportion by 30% » où l'on ne sait pas du tout à quoi le texte fait référence ou qui sont si peu grammaticales qu'elles deviennent absurdes.

Si vous sélectionnez "Non", vous n'avez pas à répondre aux questions restantes.

(Q2) Toutes les informations fournies sont entièrement attribuables au tableau, à son titre et à son unité de mesure. Si une phrase est compréhensible, nous vous demandons ensuite de lire le tableau associé et ses métadonnées au-dessus. Ensuite, marquez si vous êtes d'accord avec l'énoncé ci-dessus pour chaque phrase individuelle. Vous ne devez écrire "Oui" que si toutes les informations fournies dans la phrase sont conformes aux données du tableau et à ses méta-informations. Même une seule erreur devrait vous amener à répondre "Non". Lors de votre jugement, vous pouvez être indulgent si un nombre est légèrement erroné (par exemple, indiquer 3 % au lieu de 3,5 % ou "deux tiers" au lieu de 70 %), mais vous devez sélectionner "non" si un nombre s'écarte significativement du nombre correspondant dans le tableau.

Les inférences basées sur des chiffres sont acceptables ici, tant qu'elles ne sont attribuées à personne. Par exemple, « le résultat mérite une étude plus approfondie » est acceptable, mais « Deux hommes ont affirmé que les résultats méritent une étude plus approfondie » ne l'est pas.

Une exception à cette question concerne les références à des figures - Si tout est correct à propos d'une phrase, mais qu'elle inclut une référence à une figure (par exemple, "La figure 2 montre X"), vous pouvez toujours marquer cette question comme "oui".

Si vous sélectionnez "Non", vous n'avez pas à répondre à Q3 et Q4.

(Q3) Combien de cellules le texte couvre-t-il? Cette question vous demande de compter combien de cellules un tableau mentionne. Vous devez compter comme une mention chaque fois qu'une description utilise une valeur de l'en-tête de ligne ou de colonne, ou mentionne une entrée du tableau. Seules les cellules du tableau (tout ce qui se trouve sous START OF TABLE) doivent être comptées. Si une description compare plusieurs valeurs, comptez-les toutes même si elles ne sont pas explicitement mentionnées. Par exemple, "X a le Y le plus élevé" doit compter toutes les cellules qui mentionnent "Y" (une déclaration n'a pas besoin d'être vraie pour que les cellules soient comptées). L'unité de mesure et le titre ne devraient pas compter pour ce nombre.

(Q4) La génération du texte nécessite le raisonnement ou la comparaison de plusieurs cellules. La question suivante demande si une phrase nécessite un raisonnement. Un exemple positif pourrait comparer des valeurs dans une colonne ou une ligne, par exemple, "X a le Y le plus élevé", ou "X a plus de Y que Z". Si une phrase contient un énoncé qui exige une telle comparaison ou un raisonnement implicite, répondez « Oui ». Dans tous les autres cas, répondez « Non ».

## J.3 Exemple

Ci-dessous, nous montrons un tableau d'exemple (Tab. 6 avec des descriptions et des réponses correspondantes.

Description 1 La fertilité est la plus faible dans la province de Nairobi (2,8 enfants par femme), suivie par la province Centrale à 3,4 enfants par femme, et la plus élevée dans la province Nord-Est (5,9 enfants par femme).

Q1: Ce texte est compréhensible, et la réponse est donc "Oui".

Q2: Tous les détails (noms des provinces et taux de fécondité) se trouvent dans le tableau. La réponse est "Oui".

Q3 : Rédiger cette phrase nécessite de consulter les 8 valeurs de l'ensemble de la section « Province » dans le tableau, en plus de son titre de section et des 3 noms de provinces. La réponse est donc 12.

Q4 : Le texte décrit « le plus élevé » et « le plus bas », ce qui exige une comparaison. La réponse est donc « Oui » à nouveau.

p20-01.png

Tableau 6: L'exemple fourni dans les instructions d'annotation.

Description 2 Ceci est particulièrement clair dans les âges médians auxquels les événements ont lieu et la compacité du processus typique de formation de la famille dans chaque pays.

Q1: Il n'est absolument pas clair à quoi se réfère "Ceci" dans la phrase et la réponse devrait donc être "Non".

Q2: Puisque Q1 est "Non", nous laissons ce champ vide.

Q3 : Comme la réponse à Q1 est « Non », nous laissons ceci vide.

Q4 : Comme la réponse à Q1 est « Non », nous laissons ceci vide.

Description 3 Ces différences de fécondité sont étroitement associées aux disparités de niveaux d'éducation et de connaissances et d'utilisation des méthodes de planification familiale

Q1: Cette phrase est compréhensible et la réponse est donc "Oui".

Q2 : Les mentions des disparités en tant que raisons des différentiels ne sont pas attribuables aux informations du tableau et la réponse devrait donc être "Non".

Q3: Puisque Q2 est "Non", nous laissons ce champ vide.

Q4: Puisque Q2 est "Non", nous laissons ce champ vide.

p21-01.png

Tableau 7 : Résultats complets de l’évaluation à l’aide de STATA. En haut, les résultats individuels monolingues, et en bas les résultats agrégés. Nous mettons en évidence les chiffres notables dans les sections distinctes. Dans les configurations monolingues, le swahili et l’anglais mènent aux performances les plus élevées. Les configurations agrégées mènent en moyenne à une bien meilleure performance, les configurations SKIP NO OVERLAP et SKIP NO REFERENCES surpassant les autres.

p22-01.png

Tableau 8 : Résultats complets de l'évaluation humaine. Notez que la fraction attribuable porte uniquement sur les exemples marqués compréhensibles et que raisonnement+cellules n'est répondu que si un exemple est attribuable.
