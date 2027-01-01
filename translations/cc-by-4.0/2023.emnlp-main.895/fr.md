> Machine translation (fr) of "LIMIT: Language Identification, Misidentification, and Translation using Hierarchical Models in 350+ Languages" by Milind Agarwal, Md Mahfuz Ibn Alam, Antonios Anastasopoulos, https://aclanthology.org/2023.emnlp-main.895/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## LIMIT : Identification de la langue, identification erronée et traduction à l'aide de modèles hiérarchiques dans plus de 350 langues

Milind Agarwal, Md Mahfuz Ibn Alam, Antonios Anastasopoulos

**Affiliations**  
Milind Agarwal  
Md Mahfuz Ibn Alam  
Antonios Anastasopoulos  
Department of Computer Science, George Mason University  


## Résumé

Connaître la langue d'un texte/audio d'entrée est une première étape nécessaire pour utiliser presque tous les outils de TAL tels que les étiqueteurs, les analyseurs syntaxiques ou les systèmes de traduction. L'identification de la langue est un problème bien étudié, parfois même considéré comme résolu; en réalité, en raison du manque de données et de défis informatiques, les systèmes actuels ne peuvent pas identifier avec précision la plupart des 7000 langues du monde. Pour surmonter ce goulot d'étranglement, nous compilons d'abord un corpus, MCS-350, de 50K histoires pour enfants multilingues et parallèles dans 350+ langues. Le MCS-350 peut servir de référence pour l'identification linguistique des textes courts et pour plus de 1400 nouvelles directions de traduction dans les langues indiennes et africaines à faibles ressources. Deuxièmement, nous proposons un nouveau modèle hiérarchique de résolution des erreurs de prédiction, LIMIT, pour l'identification de la langue qui réduit l'erreur de 55% (de 0,71 à 0,32) sur notre ensemble de données d'histoires pour enfants compilées et de 40% (de 0,23 à 0,14) sur le benchmark FLORES-200. Notre méthode peut étendre la couverture de l'identification de la langue aux langues peu dotées en s'appuyant uniquement sur des schémas d'erreurs de prédiction systémiques, contournant ainsi la nécessité de réentraîner de grands modèles à partir de zéro.

## 1 Introduction

La construction d'outils de traitement automatique des langues (TAL) comme la traduction automatique, l'identification de la langue, les étiqueteurs de catégorie grammaticale (POS), etc. nécessite de plus en plus de données et de ressources informatiques. Pour obtenir de bonnes performances sur un grand nombre de langues, la complexité du modèle et la quantité de données doivent être augmentées. Cependant, pour une majorité des 7000 langues du monde, de grandes quantités de données sont souvent indisponibles, ce qui crée une barrière d'entrée élevée (Blasi et al., 2022; Joshi et al., 2020; Khanuja et al., 2023). L'augmentation de la complexité des modèles pour les modèles à grande échelle nécessite également une quantité disproportionnée de ressources informatiques, ce qui dissuade davantage les chercheurs de travailler à l'inclusion de ces langues dans les systèmes modernes de TAL.

p01-01.png

Figure 1 : La plupart des langues de notre ensemble de données proviennent du sous-continent indien et de l’Afrique subsaharienne, avec d’importantes minorités d’Europe (principalement dans le rôle de traduction parallèle de langues riches en ressources disponibles pour chaque histoire).La couleur indique grosso modo le continent ou la région (Amérique du Nord, Amérique du Sud, Afrique, Europe, Asie, Océanie) et la taille indique le nombre de langues par pays dans notre ensemble de données.

Une approche populaire de collecte de données est l'exploration de données Web à grande échelle (Tiedemann et Nygaard, 2004; Bañón et al., 2020; Schwenk et al., 2021b), où de grandes parties d'Internet sont parcourues pour trouver des données d'entraînement pour les algorithmes de TAL avides de données. Lorsqu'ils sont confrontés à une phrase ou une expression, ces algorithmes doivent savoir comment trier ce texte de manière fiable dans le compartiment de langue approprié. Comme le web regorge de contenu dans une variété de langues, un modèle doit reconnaître le texte dans un nombre suffisamment grand de ces langues avec une exactitude élevée. L’identification du bitexte parallèle est encore plus exigeante car un système de traduction automatique doit également être disponible pour identifier et aligner correctement les données parallèles (Vegi et al., 2022; Kunchukuttan et al., 2018). Ce paradigme de collecte de données devient inaccessible pour les langues à faibles ressources car les modèles de traduction de haute qualité nécessitent généralement des quantités substantielles de données parallèles pour l'entraînement, qui sont souvent indisponibles. Sans système d'identification de la langue et de traduction de haute qualité, il devient pratiquement impossible de miner Internet pour trouver du texte pertinent lors de tels efforts de collecte. De plus, les erreurs de prédiction des algorithmes d'identification de la langue et de collecte de données peuvent augmenter le bruit inter-classes, réduisant la qualité des données extraites et nuisant aux performances des tâches en aval sans métriques d'évaluation de qualité solides (Kocyigit et al., 2022).

Comment pouvons-nous relever ces défis et construire une identification et une traduction de haute qualité pour les langues à faibles ressources?

Soulignant la nécessité de la création de ressources dans les langues à faibles ressources, nous partageons d'abord un nouvel ensemble de données parallèles sur les contes pour enfants, MCS-350, créé à l'aide de deux ressources: l'African Storybooks Initiative et le référentiel numérique Storyweaver de l'éditeur indien à but non lucratif Pratham Books (disponible sous licences Creative Commons permissives). Le jeu de données combiné comprend des contes parallèles originaux et traduits par des humains dans plus de 350 langues (visualisés dans la Figure 1) et nous le fusionnons, le pré-traitions et le structurons afin qu'il soit facilement utilisable par les chercheurs en TAL pour l'entraînement et le benchmarking (§2).

Traduction automatique.

Armés de récits parallèles dans de nombreuses langues africaines et indiennes peu dotées, nous abordons ensuite la traduction automatique dans des situations de contraintes de ressources. Si nous visons à collecter des données parallèles dans des langues à faibles ressources, l'identification de la langue elle-même est insuffisante et nous avons également besoin de modèles de traduction de haute qualité. Nous utilisons un modèle de traduction multilingue pré-entraîné (Alam et Anastasopoulos, 2022) et explorons l'entraînement avec des unités d'adaptation hiérarchiques au niveau des langues et au niveau des familles de langues pour traduire des histoires pour enfants au niveau de la page (§3).

Identification de la langue Enfin, nous abordons le plus gros goulot d'étranglement dans les efforts de collecte de données pour les langues peu dotées - l'identification de la langue. Nous proposons LIMIT - une approche de modélisation hiérarchique basée sur l'identification erronée pour l'identification de la langue, qui utilise efficacement les données et les ressources informatiques et montre une généralisation inter-domaines. L'approche proposée est passionnante car, contrairement aux modèles d'identification de la langue publiés précédemment comme AfroLID (Adebara et al., 2022), CLD3 (Salcianu et al., 2020) et Franc, LIMIT évite d'entraîner de grands modèles multilingues pour un nouvel ensemble de langues et surpasse néanmoins les systèmes existants. Les grands modèles multilingues nécessitent souvent des milliers de phrases pour l'entraînement, ex. AfroLID (Adebara et al., 2022) collecte plus de 4000 phrases par langue et s'entraîne dessus. D'autre part, pour de nombreuses langues à faibles ressources en Inde et en Afrique, nous pourrions même ne pas être en mesure de recueillir 1000 phrases au début 2. De plus, contrairement à d'autres travaux récents sur l'identification hiérarchique de la langue (Goutte et al., 2014; Lui et al., 2014; Bestgen, 2017; Jauhiainen et al., 2019), notre travail se distingue car il tient compte des erreurs de prédiction faites par les modèles entraînés existants. Contrairement à d'autres travaux, il ne prédit pas d'abord un groupe/famille de langues, mais apprend plutôt directement les relations de confusion entre les paires de langues (qui peuvent ne pas appartenir à la même famille de langues). En tirant parti d'unités organisées de manière hiérarchique au-dessus d'un modèle racine, nous évitons un réentraînement complet, économisant les ressources informatiques, tout en augmentant la couverture de nombreuses nouvelles langues et paires de langues sous-étudiées (surtout celles entre deux langues peu dotées) (§4).

p02-01.png

Tableau 1 : Notre jeu de données compilé MCS-350 contient des histoires issues d'un ensemble diversifié de familles de langues, provenant majoritairement d'Afrique et d'Inde. Familles de langues importantes avec 20K+ phrases au total pour l'ensemble des langues présentées.

Pour résumer, nos principales contributions sont :

1. Nous compilons MCS-350, un jeu de données de 50K+ histoires parallèles pour enfants issues de l'African Storybooks Initiative et de Storyweaver dans 350+ langues (§2).

2. Nous partageons un banc d'essai de traduction automatique permettant l'évaluation de la traduction dans plus de 1400 nouvelles directions de traduction (§3).

3. Nous proposons LIMIT, un modèle hiérarchique basé sur les identifications erronées, qui peut utiliser des données limitées pour mieux identifier les langues peu dotées (§4).

p03-01.png

Tableau 2 : MCS-350 permet l'évaluation en TA entre plus de 1 400 nouvelles paires par rapport aux bancs d'essai existants.

## 2 Curation des données MCS-350

Nous identifions deux dépôts parallèles à grande échelle - African Storybooks Initiative et Pratham Books' Storyweaver, tous deux sous licence Creative Commons permissive, avec leurs livres de contes disponibles pour un usage non commercial et de recherche. African Storybooks Initiative héberge des histoires pour enfants traduites en parallèle et vérifiées par des humains dans plus de 200 langues africaines. Pratham Books est un éditeur indien à but non lucratif qui vise à augmenter la littératie des enfants et des adultes dans les langues indiennes. Leur dépôt numérique, Storyweaver, publie des histoires traduites en parallèle dans 300+ langues. Cela inclut non seulement les langues indiennes, mais aussi les langues africaines, européennes, et les langues autochtones des Amériques.

## 2.1 Ensemble de données parallèles

Nous collectons des histoires grâce à un mélange de moissonnage de données et d'API publiques, nous les prétraitons pour éliminer le texte mal apparié/incorrect, nous extrayons le texte monolingue pour l'identification de la langue et le texte parallèle pour la traduction automatique. Nous maintenons des métadonnées sur les auteurs, les traducteurs, les illustrateurs, le niveau de lecture, les traductions parallèles et les droits d'auteur pour chaque histoire. Nous supprimons les histoires qui sont vides ou celles de langues autres que l'anglais qui ont plus de 50% de pages contenant majoritairement du texte anglais avec une confiance de 90% en utilisant langdetect (Nakatani, 2010). Cela nous laisse avec ∼52K histoires. Notez que l'African Storybooks Initiative et Pratham Storyweaver vérifient manuellement les histoires et la langue. Cependant, il existe plusieurs projets de traduction abandonnés et des histoires terminées mais non vérifiées qui nécessitent une vérification automatisée. Par conséquent, notre prétraitement est destiné aux histoires non vérifiées et peut introduire du bruit dans les données collectées. En améliorant les filtres de prétraitement, nous pouvons probablement améliorer encore la qualité des histoires non vérifiées dans le corpus. Les histoires collectées au stade de pré-fusion sont disponibles avec leurs métadonnées associées dans le dépôt.

p03-02.png

Tableau 3: Notre jeu de données contient des histoires dans de nombreux systèmes d'écriture autres que le latin, en particulier ceux du sous-continent indien. Les principaux systèmes d'écriture non latins dans MCS-350 sont indiqués ci-dessus.

## 2.2 Documents multilingues

MCS-350 contient des histoires multilingues avec des identificateurs de langue désignés par L<sub>1</sub>_L<sub>2</sub> pour une histoire multilingue en L<sub>1</sub> et L<sub>2</sub>. De telles histoires incluent du texte dans plusieurs langues au sein de la même page. Le texte peut être en mélange codique ou présenté consécutivement. Pour extraire autant de phrases parallèles que possible afin de soutenir les langues vulnérables et également créer de nouvelles directions de traduction, nous employons une correspondance basée sur la similarité de chaînes pour identifier les segments correspondant à la langue bien dotée dans la paire, et donc générer automatiquement des phrases parallèles à partir de 10K pages à travers 52 langues. Par exemple, grâce à ce processus, nous avons extrait 1000+ phrases en Kui (0 phrases pré-extraction), une langue dravidienne minoritaire avec environ 900K locuteurs natifs. Nous avons vérifié manuellement tous les textes monolingues extraits après avoir utilisé la correspondance de chaînes sur des histoires multilingues.

## 2.3 Variétés/Lectes linguistiques

Nous essayons de séparer les variétés linguistiques/lects en classes de prédiction uniques s'il y a suffisamment de données d'entraînement pour elles (≥ 1000 phrases). Si un code ISO est indisponible pour le lecte, nous attribuons un nom de classe avec le code ISO et la subdivision spécifiée comme suit : ISO_SUBDIVISION. Par exemple, nous avons séparé le lecte South Bastar du Gondi (GON_BASTAR, 4000+ phrases) du code de langue générique pour le Gondi (GON). Pour une évaluation et une comparaison équitables, nous fournissons des mappages manuels pour tout identifiant non standard issu de l'espace de sortie de divers outils d'identification de la langue. Les lectes avec trop peu de données sont fusionnés dans leur langue mère, par exemple, « Bangla (Bangladesh) » fusionné dans « Bengali ».

## 2.4 Aperçu des données

MCS-350 couvre plus de 350 langues issues d'un large éventail de familles de langues. Dans le tableau 1, nous partageons le nombre de langues et le nombre de phrases dans chaque famille de langues dans l'ensemble de données. Les données sont à peu près équitablement réparties entre les histoires des grandes familles de langues nigero-congolaises et indo-européennes, avec une minorité importante dans d'autres familles de langues comme nilo-saharienne, sino-tibétaine, austronésienne, dravidienne, créole, etc. Environ 70 % des langues de l'ensemble de données utilisent l'alphabet latin ou ses variantes étendues avec des signes diacritiques. Cependant, les données sont encore assez riches typographiquement, et les histoires avec des écritures non latines sont en abondance, énumérées dans le tableau 3.

p04-01.png

Tableau 4 : spBLEU sur 176 directions de traduction impliquant des langues africaines, nous constatons que l'inclusion d'informations phylogénétiques aide à la traduction, le modèle F-Fine basé sur la famille montrant la meilleure performance, en moyenne. Avg AFRI→AFRI désigne la moyenne globale du spBLEU de la traduction entre deux langues africaines. Avg X/Y→ENG/FRA et Avg ENG/FRA→X/Y désignent la traduction vers et depuis l'anglais/le français respectivement. Les parenthèses sous les moyennes représentent les écarts-types. Référence fait référence à un modèle DeltaLM finement ajusté sur 26 langues sans adaptateurs. On peut voir qu'il est plus difficile de traduire depuis l'anglais que vers l'anglais.

p04-02.png

Tableau 5 : Malgré les domaines largement différents de MCS-350 et FLORES-200, plusieurs directions de traduction voient des améliorations inter-domaines. ∆ indique des améliorations de spBLEU dans le modèle F-Fine par rapport à la référence.

Comparé à des benchmarks de traduction hautement multilingues comme NTREX (données parallèles de 128 langues; Federmann et al., 2022), FLORES-200 (n-way, 200 langues; NLLB Team et al., 2022), ou OPUS-100 (données parallèles pour 99 langues vers/depuis l’anglais; Aharoni et al., 2019), notre benchmark introduit jusqu’à 82 nouvelles langues menant à plus de 1400 nouvelles paires de langues (voir Tableau 2).

## 3 Benchmark de traduction automatique

Bien qu'il soit vrai que la création de ressources dans les langues peu dotées nécessite une identification de la langue fine et de haute qualité, la collecte de données parallèles nécessite en outre une traduction automatique (TA) de haute qualité (§1). Dans cette section, nous explorons les unités adaptatrices hiérarchiques basées sur la phylogénie pour améliorer la qualité de traduction entre deux langues africaines, et entre les langues africaines et l'anglais/le français.

## 3.1 Données

Nous exploitons la nature parallèle des contes pour enfants dans MCS-350 et nous veillons à ce que tous les contes d'entraînement soient distincts des contes de l'ensemble de test (1000 pages). Ceci est fait pour obtenir une estimation plus réaliste de la qualité de traduction sur les nouvelles histoires. Pour les langues comptant < 1000 pages au total, nous utilisons des ensembles de test de 500 pages.

## 3.2 Paramètres expérimentaux

En tant que référence, nous avons utilisé le modèle de Alam et Anastasopoulos (2022), qui est le modèle publiquement disponible le plus performant de la tâche partagée WMT sur l'évaluation à grande échelle pour les langues africaines (Adelani et al., 2022). Ils ont d’abord affiné le modèle DeltaLM (Ma et al., 2021) dans 26 langues. Après cela, ils ont ajouté des couches d'adaptateurs légers spécifiques à la langue (Pfeiffer et al., 2022) et ont effectué un réglage fin uniquement sur les adaptateurs dans ces 26 langues. Nous pouvons soit utiliser un seul adaptateur par langue (L-Fine) soit organiser les adaptateurs dans une hiérarchie informée par la phylogenèse (F-Fine) de sorte que les langues similaires partagent des adaptateurs de famille de langues et de niveau de genre (Faisal et Anastasopoulos, 2022). Nous effectuons des expériences L-Fine et F-Fine en utilisant le code disponible publiquement et partageons également une base de référence supplémentaire en affinant le modèle DeltaLM sans adaptateurs. Les détails sur les arbres phylogénétiques et la reproductibilité se trouvent dans l'annexe §A.3.

p05-01.png

Tableau 6 : Ce tableau présente différents systèmes populaires d'identification de la langue, leurs scores F<sub>1</sub> sur MCS-350, les langues prises en charge, les langues courantes et la couverture totale avec LIMIT. Franc, entraîné sur les données de la UDHR, surpasse les autres systèmes à la fois en termes de performance et de couverture, et servira de modèle de base pour nos expériences. Le score F<sub>1</sub> macro est calculé sur toutes les 355+ langues pour identifier un système avec la meilleure couverture et exactitude globale.

## 3.3 Évaluation

Dans le tableau 4, nous présentons les performances de nos modèles L-Fine et F-Fine comparées à la référence sur notre ensemble de test. Nous évaluons en utilisant trois métriques de TA bien connues : BLEU (Papineni et al., 2002), CHRF++ (Popović, 2017), et spBLEU (NLLB Team et al., 2022). Pour spBLEU, nous utilisons le modèle FLORES200 SPM pour créer des sous-mots.

Sur la base des trois mesures, notre modèle L-Fine surpasse le modèle de base de manière constante de 4,0 à 11,5 points spBLEU en affinant simplement les adaptateurs spécifiques à la langue. Notre modèle F-Fine surpasse le modèle L-Fine de 5,0 à 7,5 points spBLEU en ajustant finement uniquement certains paramètres partagés entre les langues et les adaptateurs spécifiques à la langue. Nous testons également nos modèles sur un banc d'essai public, FLORES200 (Appendice §B), et observons que, en raison du décalage de domaine, les modèles L-Fine et F-Fine sous-performent par rapport à la référence.

Malgré ce changement de domaine, plusieurs paires de langues à faibles ressources bénéficient du réglage fin de l'adaptateur entre les domaines. Nous rapportons ces paires de langues et leurs gains respectifs en spBLEU pour le modèle F-Fine dans le Tableau 5. Nous obtenons les gains les plus élevés pour l'anglais-xhosa (20,1 points) et l'anglais-haoussa (18,8 points) à travers les domaines, dont les performances étaient médiocres avec le modèle de référence avec des scores spBLEU de 3,5 et 4,5, respectivement. Nous constatons également une amélioration inter-domaines dans certaines directions de traduction impliquant deux langues africaines telles que Ganda-Kinyarwanda (2,9 points) et sotho du Nord-ganda (3,0 points). Les résultats exhaustifs pour les autres paires de langues peuvent être trouvés dans l'Appendice §B.

## 4 Banc d'essai d'identification (erronée) des langues

L'identification de la langue (LID) affecte gravement les efforts de création de ressources pour les langues peu dotées (Jauhiainen et al., 2019; Schwenk et al., 2021a) car pour collecter des données, nous avons besoin d'identifiants de langue précis qui eux-mêmes nécessitent des données de haute qualité pour s'entraîner (Burchell et al., 2023), créant un cercle vicieux. Les systèmes de faible qualité font souvent des erreurs de prédiction, ce qui augmente le bruit inter-classes et réduit la qualité des données extraites (Kocyigit et al., 2022; Burchell et al., 2023) à la fois pour la langue prédite et la langue réelle. Pour corriger les erreurs de prédiction et améliorer l'exactitude dans les langues prises en charge avec des données limitées, nous proposons une approche de modélisation hiérarchique.

La modélisation hiérarchique est un choix extrêmement populaire pour une grande variété de tâches algorithmiques et elle a également été explorée pour l'identification de la langue (Goutte et al., 2014; Lui et al., 2014; Bestgen, 2017; Jauhiainen et al., 2019). Cependant, les travaux antérieurs se sont concentrés sur la prédiction du groupe/famille de langues en premier, suivie de prédictions plus fines avec un ensemble plus petit de classes. Notre travail s'écarte de ce paradigme à deux égards — premièrement, nous mettons l'accent sur l'expansion de la couverture de l'identification de la langue dans les systèmes pré-entraînés ou prêts à l'emploi sans réentraînement, et deuxièmement, nous prédisons une langue a priori et a posteriori en nous fondant directement sur les schémas de confusion et de mauvaise prédiction du modèle (sans prédire d'abord la famille ou le groupe de langues).

Dans le cadre de notre technique, nous choisissons d'abord un modèle racine performant avec une couverture élevée qui nous fournit la prédiction de base / préalable. De telles prédictions de base sont obtenues pour un échantillon de l'ensemble d'entraînement de MCS-350, ce qui nous permet d'identifier les schémas de confusion systémiques intégrés dans le modèle à l'aide d'une matrice de confusion. Sur la base des schémas d'erreurs de prédiction identifiés (qui peuvent ou non se situer entre des langues de la même famille), nous entraînons des sous-unités légères de résolution de confusion qui peuvent être attachées au modèle racine pour effectuer la prédiction a posteriori. Nos résultats montrent qu'avec cette architecture, un petit échantillon de données est suffisant pour étudier des modèles commerciaux pré-entraînés, prêts à l'emploi ou en boîte noire et identifier des schémas d'erreurs de prédiction systémiques dans tous les domaines.

p06-01.png

Figure 2 : Sous-ensemble de la matrice de confusion du modèle racine multilingue (6 langues). À l'aide de la matrice de confusion, des groupes de langues fortement confondues sont identifiés et des unités de résolution de confusion sont entraînées selon l'arbre représenté à droite. L'arbre, à des fins de démonstration, est un sous-ensemble de l'arbre complet qui comporte 9 unités de résolution de confusion.

## 4.1 Paramètres expérimentaux

Modèle racine à large couverture Pour choisir un modèle racine approprié afin de tester notre approche hiérarchique basée sur la mauvaise identification, nous comparons plusieurs modèles pré-entraînés de l'état de l'art (§4.2) et sélectionnons le système obtenant le score macro-F<sub>1</sub> le plus élevé, en accordant une importance égale à toutes les langues de MCS-350.

Les modèles hiérarchiques classiques de type group-first prédisent d'abord la famille/groupe de langues, puis la langue spécifique (Goutte et al., 2014; Lui et al., 2014; Bestgen, 2017; Jauhiainen et al., 2019). Ces groupes ont souvent un fondement phylogénétique et ne sont pas appris à travers la distribution de sortie du modèle racine. Pour l'analyse comparative, nous entraînons également ce modèle de groupe hiérarchique traditionnel (tableau 7).

Modèle multilingue multi N-Way pour mettre en contraste notre travail avec la modélisation multilingue typique de grande taille où il n'y a pas de hiérarchie de classe architecturale, nous entraînons un grand modèle multilingue fastText avec toutes les 350+ langues (multi). Avec un grand nombre de classes, nous savons que les langues à faibles ressources souffrent d'un déséquilibre de classe, même avec un suréchantillonnage. Toutefois, nous incluons toujours les résultats de performance de l’approche multi dans le tableau 7 pour les comparer aux deux approches hiérarchiques.

Les unités de résolution de confusion de LIMIT Nous utilisons fastText (Joulin et al., 2017) pour entraîner de petits modèles qui se spécialiseront dans la distinction entre 2-3 langues très confondues chacune. Jusqu'à 1000 phrases/langue sont utilisées pour l'entraînement, et 100 phrases sélectionnées au hasard dans les histoires sont réservées comme ensemble de test final. Nous entraînons nos propres plongements car les plongements multilingues existants (Devlin et al., 2019) ne sont pas entraînés sur des données suffisamment larges de langues peu dotées.

Métrique d'évaluation Pour sélectionner un modèle racine, la performance est comparée en fonction des scores macro-F1 agrégés entre les langues (Tableau 6). Pour comparer la performance du modèle racine et de LIMIT (notre approche proposée) sur MCS-350, notre jeu de données de référence, et le banc d'essai existant FLORES-200, nous rapportons les scores F<sub>1</sub> au niveau de la langue (Tableau 7).

p07-01.png

Tableau 7 : LIMIT améliore les scores F<sub>1</sub> par rapport aux modèles racine, multi et group sur notre jeu de données d'histoires pour enfants ainsi que sur le jeu de données hors domaine FLORES-200. L'approche hiérarchique traditionnelle group sous-performe le modèle multilingue multi sur MCS-350 et FLORES-200. Les entrées vides indiquent les langues non prises en charge et les entrées en gras indiquent des différences notables dans les scores F<sub>1</sub>. Les langues imbriquées sont mal identifiées comme la langue parente dans le modèle racine. Notez que pour FLORES-200, le modèle racine obtient un score F<sub>1</sub> de 0 sur ASM et YUE, mais les deux langues sont couvertes par le jeu de données.

## 4.2 Modèles racine pré-entraînés

Dans le tableau 6, nous présentons les scores macro-F<sub>1</sub> pour toutes les 350+ langues pour des systèmes d'identification populaires pré-entraînés comme Google's CLD3, Langid.py, Franc, fastText (Joulin et al., 2017), et HeLI-OTS (Jauhiainen et al., 2022a). Franc, construit à l'aide des données de la Déclaration Universelle des Droits de l'Homme (DUDH), obtient le meilleur macro-F<sub>1</sub>, couvrant 30% de nos langues (105/356 langues). Il est dérivé de guess-language qui utilise un mélange de détection de système d'écriture et de trigrammes au niveau des caractères. Par conséquent, nous utilisons Franc comme système racine pour nos expériences de modélisation hiérarchique basées sur des prédictions erronées. Les scores globalement faibles sur les phrases écrites par des humains dans MCS-350 (tous les systèmes atteignent un score F<sub>1</sub> < 0,20) valent la peine d'être notés, et indiquent que les systèmes prêts à l'emploi ont finalement tendance à ne fonctionner vraiment bien que sur certaines langues, malgré le fait qu'ils supportent officiellement des centaines de langues.

## 4.3 Identification (erronée) des langues

Ensuite, nous examinons la matrice de confusion du modèle racine le plus performant sur l'ensemble d'entraînement de MCS-350 (un exemple représentatif est présenté à la figure 2) pour comprendre et identifier les schémas d'erreurs de prédiction. Pour chaque langue de test, nous divisons les prédictions du modèle racine par le nombre total d'exemples testés, ce qui nous donne un taux de réussite pour chaque paire. Par exemple, (Gujarati, Kutchi) représenterait la proportion de phrases en kutchi qui ont été identifiées à tort comme étant en gujarati. Lors de l'inspection de la matrice de confusion, nous avons identifié les 9 clusters suivants avec un ratio de confusion élevé (> 0,7). Selon notre approche expérimentale décrite dans la section §4.1, nous entraînons un classifieur fastText léger pour chacun de ces clusters, qui se spécialisera dans la différenciation entre ces langues très confondues :

1. Gujarati, Kutchi, Bhilori

2. Amharique, Tigrigna, Silt'e

3. Koda, Bengali, Assamais

4. Mandarin, chinois Yue

5. Konda, Telugu

6. Kodava, Kannada

7. Tsonga, Tswa

8. Dagaare, Mumuye

9. Bats, géorgien

## 4.4 Couverture linguistique élargie

Nous rapportons les scores F<sub>1</sub> pour les langues de chacun des 9 groupes très confus (Tableau 7) et observons que les langues de chaque groupe partagent des systèmes d'écriture et sont souvent phylogénétiquement liées. Notre modèle basé sur la mauvaise identification, LIMIT, réussit à améliorer les scores F<sub>1</sub> sur notre ensemble de données MCS-350 nouvellement collectées ainsi que sur le benchmark public, FLORES-200. Sur MCS-350, LIMIT améliore les scores F<sub>1</sub> de 0,29 à 0,68, soit une réduction des erreurs de 55 %. Parmi les données multidomaines disponibles dans FLORES-200 (11/21 langues), LIMIT améliore F<sub>1</sub> de 0,77 à 0,86, soit une réduction des erreurs de 40 %, démontrant que l'utilité de notre méthode n'est pas limitée au domaine des données d'entraînement.

Notez que la modélisation hiérarchique pourrait être considérée comme compliquant davantage un modèle racine simple, mais nous soutenons que cela est utile lorsque le réentraînement n'est pas une option en raison d'un manque de données, d'un code source fermé, etc. (Section 5). Cette extension simple nous permet d'étendre un modèle racine à haute couverture à de nouvelles langues ou domaines qui ont de petites quantités de données d'entraînement, tout en maintenant des prédictions de haute qualité. De plus, notre méthode hiérarchique LIMIT surpasse également un système multi qui est entraîné sur toutes les langues de l'ensemble de test.

## 4.5 Longueur et domaine des phrases

Pour plusieurs langues comme le Gujarati, l'Amharique, le Bengali et le Mandarin, les scores F<sub>1</sub> bas pour MCS-350 comparés aux scores F<sub>1</sub> élevés sur FLORES-200 indiquent que les textes plus courts dans le domaine des contes pour enfants sont beaucoup plus difficiles à identifier. Cela est attendu en raison des signaux de caractéristiques limités dans les textes plus courts, mais il convient de noter que c'est le contraire de nos résultats dans la tâche de traduction automatique (§3.3), où la traduction de textes plus courts dans MCS-350 s'est avérée plus facile que la traduction des données FLORES-200. Notre hiérarchie basée sur les erreurs de prédiction n'est pas seulement plus facile à entraîner avec des données limitées, mais apporte également des améliorations précieuses en identification de la langue inter-domaines.

## 5 Travaux connexes

## 5.1 Ensembles de données parallèles

Les modèles d'identification de la langue ont tendance à utiliser des jeux de données d'entraînement populaires comme UDHR (Vatanen et al., 2010), Blodgett et al. (2017) pour les réseaux sociaux, King et Abney (2013) (exploration du Web dans 30 langues), FLORES-200, JW-300 (Agić et Vulić, 2019) (articles multilingues du site web des Témoins de Jéhovah), etc.

Un jeu de données récemment publié, BLOOM (Leong et al., 2022), exploite le texte et l'audio dans des histoires pour enfants provenant de sources similaires (African Storybooks, The Asia Foundation, Little Zebra Books etc.) pour créer des bancs d'essai pour la génération de légendes d'images et la reconnaissance automatique de la parole. Cependant, leurs données sont monolingues, non alignées et ne peuvent pas être utilisées pour la traduction automatique. Nous avons tiré parti de la nature hautement parallèle des livres de contes collectés, cinq fois le nombre d'histoires dans BLOOM, et créé des ensembles de test et des références pour les directions de traduction sous-étudiées.

Il est également important pour nous d'éviter le blanchiment de représentation (Caswell et al., 2020) et nous mettons clairement en évidence les sources de bruit provenant des histoires non vérifiées dans notre jeu de données fusionné. Avec des filtres de prétraitement plus stricts appliqués au stade de pré-fusion, un ensemble de données «plus propre» pourrait être produit, comme dans Burchell et al. (2023). Nous fournissons l'accès à nos données à tous ces moments dans le pipeline de prétraitement afin que les chercheurs ne soient pas tenus d'utiliser l'ensemble de données final, mais puissent utiliser une version brute antérieure et la prétraiter eux-mêmes en fonction de leurs besoins.

## 5.2 Traduction automatique

Des milliers de langues sont parlées dans le monde, donc les représenter avec des modèles bilingues nécessiterait des milliers de modèles. Ni la scalabilité ni l'adaptabilité ne font de cette solution une solution idéale. Grâce à diverses méthodes d'entraînement (Aharoni et al., 2019; Wang et al., 2020), structures de modèles (Wang et al., 2018; Zhang et al., 2021), et augmentation de données (Tan et al., 2019; Pan et al., 2021), diverses recherches ont tenté d'améliorer les modèles de traduction multilingues. Les unités d'adaptation ont été initialement proposées pour une adaptation de domaine légère (Vilar, 2018) puis également pour étendre de grands modèles pré-entraînés à une tâche en aval et utiliser des adaptateurs bilingues (Houlsby et al., 2019; Bapna et Firat, 2019).

## 5.3 Identification de la langue

L'identification de la langue basée sur le texte est généralement modélisée comme une tâche de classification. En augmentant le nombre de langues qu'un classifieur doit prédire, l'exactitude moyenne a généralement tendance à diminuer (Jauhiainen et al., 2017), un problème que nous proposons de résoudre en utilisant une approche hiérarchique basée sur les erreurs de prédiction. Pour distinguer les langues étroitement apparentées, de nombreuses recherches passionnantes ont été publiées dans diverses éditions de VarDial - The Workshop on NLP for Similar Languages, Varieties and Dialects (Aepli et al., 2022; Scherrer et al., 2022; Chakravarthi et al., 2021; Zampieri et al., 2020, 2014).

Au cours des 3 dernières itérations de VarDial de 2019 à 2022, de nombreux nouveaux jeux de données et techniques pour identifier les langues romanes (Jauhiainen et al., 2022b; Zaharia et al., 2021), les langues nordiques (Haas et Derczynski, 2021), les langues ouraliennes (Jauhiainen et al., 2020), les variétés de l'allemand (Mihaela et al., 2021; Siewert et al., 2020) et le continuum des langues slaves (Popović et al., 2020; Abdullah et al., 2020) ont été publiés. En revanche, nous ne voyons qu'une poignée d'articles et de tâches sur les langues indiennes à cet atelier, dont 2 se concentrent sur les langues indo-aryennes et 2 se concentrent sur les langues dravidiennes (Nath et al., 2022 ; Bhatia et al., 2021 ; Jauhiainen et al., 2021 ; Chakravarthi et al., 2020), et aucun article ou tâche, à notre connaissance, sur les langues africaines. En dehors de l'événement, des modèles récemment publiés comme AfroLID (Adebara et al., 2022) pour l'identification de la langue et IndicTrans2 (AI4Bharat et al., 2023) pour la traduction des langues indiennes sont de grands efforts à grande échelle dans l'espace des langues peu dotées.

Brown (2014), une technique notable, entraîne des plongements plus riches avec des mappages non linéaires et réalise des améliorations substantielles dans l'identification de la langue en aval sur 1400+ langues. Cependant, nous ne comparons pas avec cette technique parce que l'article ne contient pas d'expériences dans des configurations d'entraînement à faibles ressources. Les données d'entraînement sont d'environ 2,5 millions d'octets/langue, alors que nous travaillons avec <50K octets/langue. Par conséquent, l'exploration des mappages de plongement non linéaires en contexte peu doté (Brown, 2014) est laissée pour les travaux futurs.

## 5.4 Modélisation hiérarchique

Les approches hiérarchiques se sont avérées efficaces dans la résolution d'une myriade de problèmes de calcul, et se sont révélées utiles dans l'identification de la langue auparavant. L'approche largement utilisée prédit d'abord un groupe/famille de langues préliminaire, puis une autre prédiction affinée à partir d'un ensemble plus petit de classes de sortie contenues dans le groupe/famille de langues (Goutte et al., 2014; Lui et al., 2014; Bestgen, 2017; Jauhiainen et al., 2019). En revanche, notre travail étend l'architecture pour tenir compte des erreurs de prédiction faites par les modèles entraînés existants, et ne prédit pas d'abord un groupe/famille de langues, mais apprend plutôt directement les relations de confusion entre paires de langues. Ensuite, de manière similaire à Bestgen (2017); Goutte et al. (2014), nous entraînons de plus petits classifieurs pour une prédiction postérieure affinée. Cependant, notre approche s'écarte de leur paradigme en ce sens que nos classificateurs peuvent également distinguer entre des langues très confuses qui appartiennent à des familles linguistiques différentes.

## 6 Conclusion

Dans ce travail, nous nous attaquons au manque de ressources pour de nombreuses langues du monde et publions un vaste ensemble de données massivement parallèles d'histoires pour enfants, MCS-350, couvrant des langues de diverses familles linguistiques, systèmes d'écriture et niveaux de lecture. Puisque la traduction est cruciale pour la création de ressources parallèles, nous explorons des réseaux basés sur des adaptateurs affinés sur une architecture phylogénétique, et utilisons MCS-350 pour créer de nouveaux bancs d'essai de traduction pour les langues vulnérables et les langues peu dotées. Nous démontrons de grandes améliorations dans le domaine des histoires pour enfants et une amélioration inter-domaines pour plusieurs paires de langues (sur l'ensemble de données de référence FLORES). Sur le plan algorithmique, nous introduisons LIMIT, une approche hiérarchique basée sur les erreurs de prédiction pour contrer les inexactitudes des systèmes d'identification de la langue pré-entraînés. Notre méthode augmente la couverture des langues et l'exactitude de la prédiction en évitant un réentraînement complet, et montre une généralisation inter-domaines malgré un entraînement sur notre jeu de données MCS-350.

À l'avenir, nous espérons étudier plus en profondeur l'identification hiérarchique de la langue basée sur les erreurs de prédiction sur davantage de jeux de données, avec plus de configurations et des extensions telles que la ramification probabiliste, les constructions automatisées, etc. Comme prochaine étape naturelle, nous utiliserons LIMIT dans une exploration du Web pour trouver et collecter plus de données de langues peu dotées.

## Limites

Notre jeu de données couvre 350+ langues basées sur du texte. Cependant, parmi les 7000 langues du monde, beaucoup sont principalement des langues parlées et n'ont pas de présence sous forme d'articles, de manuels, de récits, etc. Par conséquent, l'identification de la langue pour la parole est cruciale et nous prévoyons d'étendre notre travail basé sur le texte à la parole dans les travaux futurs.

Bien que notre méthode proposée LIMIT montre des améliorations inter-domaines, nous reconnaissons que notre système, comme d'autres systèmes d'identification de la langue, n'est pas parfait et peut encore faire des erreurs de classification sur de nouveaux domaines, longueurs de texte ou orthographes. Nous encourageons les chercheurs à garder cela à l'esprit lorsqu'ils appliquent notre méthode proposée à leurs travaux.

## Déclaration éthique

Les données utilisées, compilées et pré-traitées dans ce projet sont librement disponibles en ligne sous les licences Creative Commons (CC BY 4.0). Les histoires de l'African Storybooks Initiative (ASI) sont sous licence ouverte, peuvent être utilisées sans demander la permission et sans payer de frais. Nous remercions les écrivains, auteurs, traducteurs et illustrateurs de chacun des livres ainsi que l'équipe de l'ASI pour avoir créé un dépôt si précieux de livres d'histoires parallèles en langues africaines. Les histoires du portail Storyweaver de Pratham Storybooks sont également disponibles sous licence ouverte, et nous conservons les métadonnées de l'auteur, de l'illustrateur, du traducteur (le cas échéant), de l'éditeur, des informations de droit d'auteur et du donateur/financeur pour chaque livre, conformément aux directives de Storyweaver. Étant donné que les histoires hébergées sur African Storybooks Initiative et Storyweaver de Pratham Books sont destinées aux enfants et que la plupart d'entre elles sont approuvées ou vérifiées par des humains, nous ne vérifions pas explicitement le contenu offensant.

Nos modèles d'identification de la langue, par conception, sont destinés à fournir une alternative à l'entraînement de modèles multilingues de grande envergure, gourmands en ressources, qui nécessitent beaucoup de données d'entraînement. De tels modèles sont inaccessibles à de nombreux chercheurs puisqu'ils nécessitent un accès à du matériel informatique spécialisé. Nos modèles sont conçus avec la durabilité et l'équité à l'esprit, et peuvent être entraînés en quelques minutes sur CPU sur des ordinateurs portables standards.

## Remerciements

Ce travail a été généreusement soutenu par le National Endowment for the Humanities sous l'attribution PR-276810-21, par la National Science Foundation sous l'attribution IIS-2125466, et par une bourse de recherche parrainée de Meta. Les ressources informatiques pour les expériences ont été fournies par l'Office of Research Computing de l'Université George Mason (URL : https://orc.gmu.edu) et financées en partie par des subventions de la National Science Foundation (subventions numéros 1625039 et 2018631).

## Notes

1 Les données, le code et les modèles sont accessibles au public sur GitHub sous licence permissive. Dépôt : https://github.com/magarw/limit

2 https://www.africanstorybook.org/

3 https://storyweaver.org.in/

4 https://github.com/wooorm/franc/

6 Classé troisième dans la tâche partagée. Les deux systèmes les mieux classés étaient des soumissions industrielles qui ne sont pas disponibles publiquement.

7 https://aka.ms/deltalm

8 https://github.com/mahfuzibnalam/large-scale_MT_African_languages

9 embedding dim= 100, taux d'apprentissage= 0.5, perte= échantillonnage négatif. Nous avons exploré plusieurs taux d'apprentissage de départ et nous nous sommes fixés sur lr = 0,5 en raison de la performance optimale sur un petit ensemble de développement échantillonné. Le paramètre lrUpdate de FastText, par défaut, réduit le taux d'apprentissage initial progressivement au fil des époques. Nous n'optimisons pas la dimension des plongements et utilisons la valeur par défaut de fastText, 100, pour l'entraînement supervisé.

10 https://github.com/kent37/guess-language

## Références

Badr M. Abdullah, Jacek Kudera, Tania Avgustinova, Bernd Möbius, and Dietrich Klakow. 2020. Rediscovering the Slavic continuum in representations emerging from neural models of spoken language identification. In Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects, pages 128–139, Barcelona, Spain (Online). International Committee on Computational Linguistics (ICCL).

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Inciarte. 2022. AfroLID: A neural language identification tool for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 1958–1981, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Adelani, Md Mahfuz Ibn Alam, Antonios Anastasopoulos, Akshita Bhagia, Marta R. Costa-jussá, Jesse Dodge, Fahim Faisal, Christian Federmann, Natalia Fedorova, Francisco Guzmán, Sergey Koshelev, Jean Maillard, Vukosi Marivate, Jonathan Mbuya, Alexandre Mourachko, Safiyyah Saleem, Holger Schwenk, and Guillaume Wenzek. 2022. Findings of the wmt'22 shared task on large-scale machine translation evaluation for african languages. In Proceedings of the Seventh Conference on Machine Translation, pages 773–800, Abu Dhabi. Association for Computational Linguistics.

Noëmi Aepli, Antonios Anastasopoulos, Adrian-Gabriel Chifu, William Domingues, Fahim Faisal, Mihaela Gaman, Radu Tudor Ionescu, and Yves Scherrer. 2022. Findings of the VarDial evaluation campaign 2022. In Proceedings of the Ninth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 1–13, Gyeongju, Republic of Korea. Association for Computational Linguistics.

Željko Agić and Ivan Vulić. 2019. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Roee Aharoni, Melvin Johnson, and Orhan Firat. 2019. Massively multilingual neural machine translation. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 3874–3884, Minneapolis, Minnesota. Association for Computational Linguistics.

AI4Bharat, Jay Gala, Pranjal A. Chitale, Raghavan AK, Sumanth Doddapaneni, Varun Gumma, Aswanth Kumar, Janki Nawale, Anupama Sujatha, Ratish Puduppully, Vivek Raghavan, Pratyush Kumar, Mitesh M. Khapra, Raj Dabre, and Anoop Kunchukuttan. 2023. Indictrans2: Towards high-quality and accessible machine translation models for all 22 scheduled indian languages.

Md Mahfuz Ibn Alam and Antonios Anastasopoulos. 2022. Language adapters for large-scale mt: The gmu system for the wmt 2022 large-scale machine translation evaluation for african languages shared task. In Proceedings of the Seventh Conference on Machine Translation, pages 1015–1033, Abu Dhabi. Association for Computational Linguistics.

Marta Bañón, Pinzhen Chen, Barry Haddow, Kenneth Heafield, Hieu Hoang, Miquel Esplà-Gomis, Mikel L. Forcada, Amir Kamran, Faheem Kirefu, Philipp Koehn, Sergio Ortiz Rojas, Leopoldo Pla Sempere, Gema Ramírez-Sánchez, Elsa Sarrías, Marek Strelec, Brian Thompson, William Waites, Dion Wiggins, and Jaume Zaragoza. 2020. ParaCrawl: Web-scale acquisition of parallel corpora. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4555–4567, Online. Association for Computational Linguistics.

Ankur Bapna and Orhan Firat. 2019. Simple, scalable adaptation for neural machine translation. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 1538–1548, Hong Kong, China. Association for Computational Linguistics.

Yves Bestgen. 2017. Improving the character ngram model for the DSL task with BM25 weighting and less frequently used feature sets. In Proceedings of the Fourth Workshop on NLP for Similar Languages, Varieties and Dialects (VarDial), pages 115–123, Valencia, Spain. Association for Computational Linguistics.

Kushagra Bhatia, Divyanshu Aggarwal, and Ashwini Vaidya. 2021. Fine-tuning distributional semantic models for closely-related languages. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 60–66, Kiyv, Ukraine. Association for Computational Linguistics.

Damian Blasi, Antonios Anastasopoulos, and Graham Neubig. 2022. Systematic inequalities in language technology performance across the world's languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5486–5505, Dublin, Ireland. Association for Computational Linguistics.

Su Lin Blodgett, Johnny Wei, and Brendan O'Connor. 2017. A dataset and classifier for recognizing social media English. In Proceedings of the 3rd Workshop on Noisy User-generated Text, pages 56–61, Copenhagen, Denmark. Association for Computational Linguistics.

Ralf Brown. 2014. Non-linear mapping for improved identification of 1300+ languages. In Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 627–632, Doha, Qatar. Association for Computational Linguistics.

Laurie Burchell, Alexandra Birch, Nikolay Bogoychev, and Kenneth Heafield. 2023. An open dataset and model for language identification. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 865–879, Toronto, Canada. Association for Computational Linguistics.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. 2020. Language ID in the wild: Unexpected challenges on the path to a thousand-language web text corpus. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6588–6608, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Bharathi Raja Chakravarthi, Gaman Mihaela, Radu Tudor Ionescu, Heidi Jauhiainen, Tommi Jauhiainen, Krister Lindén, Nikola Ljubešić, Niko Partanen, Ruba Priyadharshini, Christoph Purschke, Eswari Rajagopal, Yves Scherrer, and Marcos Zampieri. 2021. Findings of the VarDial evaluation campaign 2021. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 1–11, Kiyv, Ukraine. Association for Computational Linguistics.

Bharathi Raja Chakravarthi, Navaneethan Rajasekaran, Mihael Arcan, Kevin McGuinness, Noel E. O'Connor, and John P. McCrae. 2020. Bilingual lexicon induction across orthographically-distinct under-resourced Dravidian languages. In Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects, pages 57–69, Barcelona, Spain (Online). International Committee on Computational Linguistics (ICCL).

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Fahim Faisal and Antonios Anastasopoulos. 2022. Phylogeny-inspired adaptation of multilingual models to new languages. In Proceedings of the 2nd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 12th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 434–452, Online only. Association for Computational Linguistics.

Christian Federmann, Tom Kocmi, and Ying Xin. 2022. NTREX-128 – news test references for MT evaluation of 128 languages. In Proceedings of the First Workshop on Scaling Up Multilingual Evaluation, pages 21–24, Online. Association for Computational Linguistics.

Cyril Goutte, Serge Léger, and Marine Carpuat. 2014. The NRC system for discriminating similar languages. In Proceedings of the First Workshop on Applying NLP Tools to Similar Languages, Varieties and Dialects, pages 139–145, Dublin, Ireland. Association for Computational Linguistics and Dublin City University.

René Haas and Leon Derczynski. 2021. Discriminating between similar Nordic languages. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 67–75, Kiyv, Ukraine. Association for Computational Linguistics.

Neil Houlsby, Andrei Giurgiu, Stanislaw Jastrzebski, Bruna Morrone, Quentin De Laroussilhe, Andrea Gesmundo, Mona Attariyan, and Sylvain Gelly. 2019. Parameter-efficient transfer learning for NLP. In Proceedings of the 36th International Conference on Machine Learning, volume 97 of Proceedings of Machine Learning Research, pages 2790–2799. PMLR.

Tommi Jauhiainen, Heidi Jauhiainen, and Krister Lindén. 2022a. HeLI-OTS, off-the-shelf language identifier for text. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 3912–3922, Marseille, France. European Language Resources Association.

Tommi Jauhiainen, Heidi Jauhiainen, and Krister Lindén. 2022b. Italian language and dialect identification and regional French variety detection using adaptive naive Bayes. In Proceedings of the Ninth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 119–129, Gyeongju, Republic of Korea. Association for Computational Linguistics.

Tommi Jauhiainen, Heidi Jauhiainen, Niko Partanen, and Krister Lindén. 2020. Uralic language identification (ULI) 2020 shared task dataset and the wanca 2017 corpora. In Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects, pages 173–185, Barcelona, Spain (Online). International Committee on Computational Linguistics (ICCL).

Tommi Jauhiainen, Krister Lindén, and Heidi Jauhiainen. 2017. Evaluation of language identification methods using 285 languages. In Proceedings of the 21st Nordic Conference on Computational Linguistics, pages 183–191, Gothenburg, Sweden. Association for Computational Linguistics.

Tommi Jauhiainen, Marco Lui, Marcos Zampieri, Timothy Baldwin, and Krister Lindén. 2019. Automatic language identification in texts: A survey. J. Artif. Int. Res., 65(1):675–682.

Tommi Jauhiainen, Tharindu Ranasinghe, and Marcos Zampieri. 2021. Comparing approaches to Dravidian language identification. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 120–127, Kiyv, Ukraine. Association for Computational Linguistics.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of tricks for efficient text classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427–431, Valencia, Spain. Association for Computational Linguistics.

Simran Khanuja, Sebastian Ruder, and Partha Talukdar. 2023. Evaluating the diversity, equity, and inclusion of NLP technology: A case study for Indian languages. In Findings of the Association for Computational Linguistics: EACL 2023, pages 1763–1777, Dubrovnik, Croatia. Association for Computational Linguistics.

Ben King and Steven Abney. 2013. Labeling the languages of words in mixed-language documents using weakly supervised methods. In Proceedings of the 2013 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 1110–1119, Atlanta, Georgia. Association for Computational Linguistics.

Muhammed Kocyigit, Jiho Lee, and Derry Wijaya. 2022. Better quality estimation for low resource corpus mining. In Findings of the Association for Computational Linguistics: ACL 2022, pages 533–543, Dublin, Ireland. Association for Computational Linguistics.

Anoop Kunchukuttan, Pratik Mehta, and Pushpak Bhattacharyya. 2018. The IIT Bombay English-Hindi parallel corpus. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Colin Leong, Joshua Nemecek, Jacob Mansdorfer, Anna Filighera, Abraham Owodunni, and Daniel Whitenack. 2022. Bloom library: Multimodal datasets in 300+ languages for a variety of downstream tasks. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 8608–8621, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Marco Lui and Timothy Baldwin. 2012. langid.py: An off-the-shelf language identification tool. In Proceedings of the ACL 2012 System Demonstrations, pages 25–30, Jeju Island, Korea. Association for Computational Linguistics.

Marco Lui, Ned Letcher, Oliver Adams, Long Duong, Paul Cook, and Timothy Baldwin. 2014. Exploring methods and resources for discriminating similar languages. In Proceedings of the First Workshop on Applying NLP Tools to Similar Languages, Varieties and Dialects, pages 129–138, Dublin, Ireland. Association for Computational Linguistics and Dublin City University.

Shuming Ma, Li Dong, Shaohan Huang, Dongdong Zhang, Alexandre Muzio, Saksham Singhal, Hany Hassan Awadalla, Xia Song, and Furu Wei. 2021. Deltalm: Encoder-decoder pre-training for language generation and translation by augmenting pretrained multilingual encoders. CoRR, abs/2106.13736.

Gaman Mihaela, Sebastian Cojocariu, and Radu Tudor Ionescu. 2021. UnibucKernel: Geolocating Swiss German jodels using ensemble learning. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 84–95, Kiyv, Ukraine. Association for Computational Linguistics.

Shuyo Nakatani. 2010. Language detection library for java. GitHub repository. Last accessed: 2023-06-23.

Abhijnan Nath, Rahul Ghosh, and Nikhil Krishnaswamy. 2022. Phonetic, semantic, and articulatory features in Assamese-Bengali cognate detection. In Proceedings of the Ninth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 41–53, Gyeongju, Republic of Korea. Association for Computational Linguistics.

NLLB Team, Marta R. Costa-jussá, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

Xiao Pan, Mingxuan Wang, Liwei Wu, and Lei Li. 2021. Contrastive learning for many-to-many multilingual neural machine translation. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 244–258, Online. Association for Computational Linguistics.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311–318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Jonas Pfeiffer, Naman Goyal, Xi Lin, Xian Li, James Cross, Sebastian Riedel, and Mikel Artetxe. 2022. Lifting the curse of multilinguality by pre-training modular transformers. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3479–3495, Seattle, United States. Association for Computational Linguistics.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612–618, Copenhagen, Denmark. Association for Computational Linguistics.

Maja Popović, Alberto Poncelas, Marija Brkic, and Andy Way. 2020. Neural machine translation for translating into Croatian and Serbian. In Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects, pages 102–113, Barcelona, Spain (Online). International Committee on Computational Linguistics (ICCL).

Alex Salcianu, Andy Golding, Anton Bakalov, Chris Alberti, Daniel Andor, David Weiss, Emily Pitler, Greg Coppola, Jason Riesa, Kuzman Ganchev, Michael Ringgaard, Nan Hua, Ryan McDonald, Slav Petrov, Stefan Istrate, and Terry Koo. 2020. Compact language detector v3 (cld3). Last accessed: 2023-06-23.

Yves Scherrer, Tommi Jauhiainen, Nikola Ljubešić, Preslav Nakov, Jörg Tiedemann, and Marcos Zampieri, editors. 2022. Proceedings of the Ninth Workshop on NLP for Similar Languages, Varieties and Dialects. Association for Computational Linguistics, Gyeongju, Republic of Korea.

Holger Schwenk, Vishrav Chaudhary, Shuo Sun, Hongyu Gong, and Francisco Guzmán. 2021a. WikiMatrix: Mining 135M parallel sentences in 1620 language pairs from Wikipedia. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 1351–1361, Online. Association for Computational Linguistics.

Holger Schwenk, Guillaume Wenzek, Sergey Edunov, Edouard Grave, Armand Joulin, and Angela Fan. 2021b. CCMatrix: Mining billions of high-quality parallel sentences on the web. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 6490–6500, Online. Association for Computational Linguistics.

Janine Siewert, Yves Scherrer, Martijn Wieling, and Jörg Tiedemann. 2020. LSDC - a comprehensive dataset for Low Saxon dialect classification. In Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects, pages 25–35, Barcelona, Spain (Online). International Committee on Computational Linguistics (ICCL).

Xu Tan, Yi Ren, Di He, Tao Qin, Zhou Zhao, and Tie-Yan Liu. 2019. Multilingual neural machine translation with knowledge distillation. In 7th International Conference on Learning Representations, ICLR 2019, New Orleans, LA, USA, May 6-9, 2019. OpenReview.net.

Jörg Tiedemann and Lars Nygaard. 2004. The OPUS corpus - parallel and free: http://logos.uio.no/opus. In Proceedings of the Fourth International Conference on Language Resources and Evaluation (LREC'04), Lisbon, Portugal. European Language Resources Association (ELRA).

Tommi Vatanen, Jaakko J. Väyrynen, and Sami Virpioja. 2010. Language identification of short text segments with n-gram models. In Proceedings of the Seventh International Conference on Language Resources and Evaluation (LREC'10), Valletta, Malta. European Language Resources Association (ELRA).

Pavanpankaj Vegi, Sivabhavani J, Biswajit Paul, Abhinav Mishra, Prashant Banjare, Prasanna Kumar K R, and Chitra Viswanathan. 2022. Webcrawl african : A multilingual parallel corpora for african languages. In Proceedings of the Seventh Conference on Machine Translation, pages 1076–1089, Abu Dhabi. Association for Computational Linguistics.

David Vilar. 2018. Learning hidden unit contribution for adapting neural machine translation models. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), pages 500–505, New Orleans, Louisiana. Association for Computational Linguistics.

Xinyi Wang, Yulia Tsvetkov, and Graham Neubig. 2020. Balancing training for multilingual neural machine translation. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8526–8537, Online. Association for Computational Linguistics.

Yining Wang, Jiajun Zhang, Feifei Zhai, Jingfang Xu, and Chengqing Zong. 2018. Three strategies to improve one-to-many multilingual translation. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 2955- 2960, Brussels, Belgium. Association for Computational Linguistics.

George-Eduard Zaharia, Andrei-Marius Avram, Dumitru-Clementin Cercel, and Traian Rebedea. 2021. Dialect identification through adversarial learning and knowledge distillation on Romanian BERT. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 113–119, Kiyv, Ukraine. Association for Computational Linguistics.

Marcos Zampieri, Preslav Nakov, Nikola Ljubešić, Jörg Tiedemann, and Yves Scherrer, editors. 2020. Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects. International Committee on Computational Linguistics (ICCL), Barcelona, Spain (Online).

Marcos Zampieri, Liling Tan, Nikola Ljubešić, and Jörg Tiedemann, editors. 2014. Proceedings of the First Workshop on Applying NLP Tools to Similar Languages, Varieties and Dialects. Association for Computational Linguistics and Dublin City University, Dublin, Ireland.

Biao Zhang, Ankur Bapna, Rico Sennrich, and Orhan Firat. 2021. Share or not? learning to schedule language-specific capacity for multilingual translation. In 9th International Conference on Learning Representations, ICLR 2021, Virtual Event, Austria, May 3-7, 2021. OpenReview.net.

## A Reproductibilité

Dans cette section, nous décrivons comment reproduire les différents aspects de notre travail. La collecte de données, le prétraitement des données, les expériences de traduction automatique et l'évaluation, ainsi que les expériences d'identification de la langue ont été réalisées de manière entièrement reproductible.

## A.1 Curation des données

Toutes les données peuvent être répliquées et reproduites grâce à code/data-collection. Les étapes de prétraitement intermédiaires peuvent être appliquées via code/preprocessing, fusionnées via code/merging, et des statistiques sommaires peuvent être produites via code/summary-stats. Les chemins de données sont configurés de sorte que toute donnée récupérée, prétraitée, fusionnée se trouve dans data/.

## A.2 Identification de la langue

code/language-id/ contient les scripts pertinents pour reproduire toutes les expériences d'identification de langue, l'entraînement, l'architecture du modèle et les résultats. Les données pertinentes d'identification de la langue sont découplées du répertoire de code et se trouvent dans data/language-id.

## A.3 Traduction automatique

Nos expériences de traduction automatique sont effectuées en utilisant le code disponible publiquement sur https://github.com/mahfuzibnalam/large-scale_MT_African_languages. Pour produire des résultats concernant de nouvelles directions de traduction rendues possibles par nos données, veuillez vous référer à code/new_lang_pairs. Le tableau A.1 montre la configuration phylogénique que nous utilisons pour affiner le système de MT.

## B Benchmarks supplémentaires de traduction automatique

Sur les pages suivantes, nous rapportons les résultats d'évaluation agrégés de nos modèles de MT sur le devtest FLORES200 de 176 langues (BLEU, CHRF++, spBLEU). Nous rapportons également BLEU, CHRF++ et spBLEU pour les scores de base, de langue et de famille pour toutes les paires de langues pour lesquelles nous effectuons des expériences de traduction automatique (langues africaines ciblées des tâches WMT)

p15-01.png

Tableau A.1 : Ce tableau met en évidence la structure arborescente en trois niveaux, informée par la phylogénie, que nous utilisons pour les modèles L-Fine et F-Fine. À l'exception des langues bien dotées que sont l'anglais, l'afrikaans et le français, toutes les autres langues évaluées sont africaines et couvrent 5 familles linguistiques différentes.

p16-01.png

Tableau B.1 : Résultats d'évaluation sur notre ensemble de test de 176 directions de langues. Avg X→ENG désigne la note moyenne des directions entre les autres langues et l'anglais. Avg ENG→X désigne la note moyenne des directions entre l'anglais et les autres langues. Avg AFRICAN→AFRICAN désigne la note moyenne des directions entre les langues africaines et les autres langues africaines. Avg Y→FRA désigne la note moyenne des directions entre les autres langues et le français. Avg FRA→Y désigne la note moyenne des directions entre le français et les autres langues. Avg<sub>ALL</sub> désigne le résultat moyen de toutes les directions de traduction.

p16-02.png

Tableau B.2 : Résultats d'évaluation sur FLORES200 devtest de 176 directions de langues. Avg X→ENG désigne la note moyenne des directions entre les autres langues et l'anglais. Avg ENG→X désigne la note moyenne des directions entre l'anglais et les autres langues. Avg AFRICAN→AFRICAN désigne la note moyenne des directions entre les langues africaines et les autres langues africaines. Avg Y→FRA désigne la note moyenne des directions entre les autres langues et le français. Avg FRA→Y désigne la note moyenne des directions entre le français et les autres langues. Avg<sub>ALL</sub> désigne le résultat moyen de toutes les directions de traduction.

p17-01.png

p18-01.png

p19-01.png

p20-01.png

Tableau B.3 : Résultats de toutes les paires de langues sur notre ensemble de tests

p21-01.png

Tableau B.4 : Résultats de toutes les paires de langues sur notre ensemble de tests

p22-01.png

p23-01.png

p24-01.png

Tableau B.5 : Résultats de toutes les paires de langues sur FLORES200 devtest
