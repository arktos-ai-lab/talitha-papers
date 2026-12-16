> Machine translation (fr) of "Sample-Size Scaling of the African Languages NLI Evaluation" by Anuj Tiwari, Oluwapelumi Ogunremu, Terry Oko-odion, Jesujuwon Egbewale, Hannah Sopuruchi Nwokocha, https://aclanthology.org/2026.africanlp-main.22/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Mise à l'échelle de la taille de l'échantillon de l'évaluation NLI des langues africaines

Anuj Tiwari, Oluwapelumi Ogunremu, Terry Oko-odion, Jesujuwon Egbewale, Hannah Sopuruchi Nwokocha

**Affiliations**  
Anuj Tiwari1, Oluwapelumi Ogunremu2, Terry Oko-odion3, Jesujuwon Egbewale4,  
Hannah Nwokocha5  
Noida Institute of Engineering and Technology1, ML Collective1,2,3,4,5  
, , ,  
, 

## Résumé

Les langues africaines disposent de très peu de données étiquetées, et il n'est pas clair si l'augmentation de la quantité de données d'annotation améliore de manière fiable les performances en aval. L'étude est une étude systématique de mise à l'échelle de l'inférence en langage naturel (NLI) sur 16 langues africaines basée sur le benchmark AfriXNLI. Dans des conditions contrôlées, deux modèles de transformateurs multilingues avec des paramètres d'environ 0,6B XLM-R Large affiné sur XNLI et AfroXLM-R Large sont testés sur des tailles d'échantillon comprises entre 50 et 500 exemples étiquetés et leurs résultats sont moyennés sur des sous-échantillonnages aléatoires. Contrairement à la croyance habituelle d'une augmentation monotone avec l'augmentation des données, nous constatons un comportement de mise à l'échelle fortement sensible à la langue et souvent non monotone. Certaines langues montrent une saturation précoce ou une diminution de la performance avec la taille de l'échantillon ainsi qu'une variance élevée dans les régimes à faibles ressources. Ces résultats indiquent que le volume de données n'est pas suffisant pour garantir des gains stables aux NLI africains, créant la nécessité de créer des jeux de données sensibles à la langue et de renforcer les stratégies de modélisation multilingue.

## 1 Introduction

Les dernières avancées en TAL ont été alimentées par un pré-entraînement massif et un accès à de grandes quantités de données étiquetées. Les avancées ont cependant davantage bénéficié aux langues à ressources élevées de manière injuste et de nombreuses langues africaines sont encore peu examinées dans les normes d'entraînement et d'évaluation. Par conséquent, le problème clé du TALN multilingue et à faibles ressources est d'apprendre les performances des modèles par rapport à la quantité de données étiquetées disponibles. L'une des hypothèses les plus largement utilisées en apprentissage automatique est que plus les données sont étiquetées, meilleure sera la performance en aval. Bien que cette hypothèse soit généralement vraie dans les environnements à ressources élevées, elle n'a pas encore été étudiée avec soin dans le cas des langues à faibles ressources, en particulier les langues africaines ayant diverses caractéristiques typologiques et morphologiques. En pratique, l'annotation est coûteuse, et l'expansion de l'ensemble de données sans une indication claire de l'avantage peut être inefficace ou même contre-productive.

Cet article fournit une analyse du comportement de l'inférence en langage naturel (NLI) par rapport à la quantité de données étiquetées dans les modèles de langues africaines en utilisant le benchmark AfriXNLI. Plutôt que de proposer de nouveaux modèles ou ensembles de données, notre objectif est de caractériser empiriquement le comportement à l'échelle, la stabilité des performances et la variance entre les langues et les modèles dans des conditions expérimentales contrôlées. En particulier, nous répondons aux questions de recherche suivantes:

RQ1: Les données étiquetées de plus grande taille affectent-elles positivement les performances de NLI lors de l'utilisation de langues africaines dans AfriXNLI?

RQ2 : Comment le comportement de mise à l'échelle varie-t-il selon les langues et les modèles ?

RQ3: Dans quelle mesure les tendances observées sont-elles stables sous sous-échantillonnage aléatoire?

En répondant à ces questions, nous espérons offrir des recommandations empiriques pour la construction d’ensembles de données et la pratique d’évaluation dans le TALN africain, ainsi que des exigences sur les attentes de mise à l’échelle des données dans les problèmes de raisonnement sémantique à faibles ressources.

## 2 Travaux connexes

Références et évaluations multilingues et africaines pour le TALN La recherche actuelle a contribué au développement du TALN pour les langues africaines en étendant les normes actuelles et en développant de nouveaux outils d'évaluation. AfriXNLI est une version traduite par l'humain du benchmark XNLI de diverses langues africaines, permettant d'évaluer l'inférence en langage naturel dans des conditions de faibles ressources (Community, 2024) de manière unifiée.

MasakhaNER offre un système de reconnaissance d'entités nommées à grande échelle sur dix langues africaines, et ce projet prouve que la construction d'ensembles pilotés par la communauté est efficace en TAL africain (Adelani et al., 2021). AfroLID présente un outil de reconnaissance de langues neurales, couvrant 517 langues en Afrique, et augmente considérablement la couverture des langues par rapport aux systèmes multilingues précédents (Adebara et al., 2022). Ces efforts combinés indiquent un développement à long terme visant à déterminer les matériaux d'évaluation des langues africaines dans le contexte du TAL multilingue.

Loi d'échelle des données et efficacité Dans les contextes à ressources abondantes, les modèles de langage présentent un comportement d'échelle prévisible. (Kaplan et al., 2020) démontrent que la perte de modélisation du langage réduit en fonction des dépendances de la loi de puissance à la fois sur la taille du modèle et la taille de l'ensemble de données. (Hoffmann et al., 2022) montrent également que l’entraînement optimal pour le calcul dépend proportionnellement de plus de données, car le modèle de Chinchilla peut surpasser les modèles beaucoup plus grands entraînés sur des données plus petites. (Muennighoff et al., 2023) établissent cependant que les améliorations de performance diminuent rapidement dans les environnements contraints par les données, et que plus de calculs ou de données répétées ne produisent que de petites augmentations de performance. Ces résultats jettent un doute sur le fait que les lois d'échelle classiques peuvent être directement appliquées aux contextes peu dotés et multilingues.

Data Scaling in Low-Resource NLP (Eiselen et Gaustad, 2023) examine l'impact de la taille des données d'entraînement sur les performances dans les langues africaines, avec une attention particulière portée aux langues morphologiquement diverses d'Afrique du Sud. Ils démontrent que bien que de petits ensembles de données puissent être utilisés pour obtenir des modèles utiles, les langues ayant une morphologie conjonctive complexe ont besoin de beaucoup plus de données pour obtenir des performances similaires. L'importance de la structure linguistique en relation avec l'efficacité des données est mise en évidence dans ce travail. Néanmoins, ils n'ont testé que des modèles basés sur des embeddings et des problèmes comme l'étiquetage des parties du discours et ils posent la question ouverte du comportement avec l'échelle des données dans les problèmes de raisonnement sémantique et les modèles de langage pré-entraînés et affinés contemporains.

African Languages: Scarcity of Data and Benchmarking Systemic under-representation (Hussen et al., 2025) rapportent que, aujourd'hui, seule une infime part des 2000+ langues d'Afrique a été entraînée sur des grands modèles de langage modernes, et que le domaine des langues africaines a été largement sous-représenté 15 par rapport à sa représentation dans le monde. (Adebara et Abdul-Mageed, 2022) attribuent une telle rareté au fait que les langues africaines ne sont pas structurellement soutenues par le développement actuel des grands modèles de langage, et qu'elles sont significativement sous-représentées par rapport à leur distribution mondiale. Les derniers projets de référence comme AfroBench (Ojo et al., 2025) et IrokoBench (Adelani et al., 2025) étendent l'évaluation aux langues africaines et aux catégories de tâches, comme le raisonnement et la compréhension du langage naturel. Même avec cette couverture étendue, il est évident que ces benchmarks indiquent toujours des différences de performance significatives entre les langues africaines et les langues à ressources élevées, et qu'il existe encore des problèmes persistants en matière de modélisation et d'évaluation.

Modèles de représentation multilingues Les encodeurs multilingues tels que mBERT (Devlin et al., 2019) et XLM-R (Conneau et al., 2020), dont l'entraînement est basé sur un pré-entraînement sur plusieurs langues, sont couramment utilisés comme références pour le TAL multilingue. (Conneau et al., 2020) démontrent que le pré-entraînement multilingue améliore significativement le test interlinguistique de XLM-R, en particulier sur les langues à faibles ressources. Bien que ces modèles puissent être montrés efficaces dans le transfert zéro-shot, leur réponse à une échelle incrémentale de données d'une seule langue africaine n'a pas été explorée à fond. Notre étude complète cette littérature en donnant un examen empirique de l'action de mise à l'échelle de la taille de l'échantillon de NLI en langues africaines.

## 3 Configuration expérimentale

## 3.1 Jeu de données

Nous utilisons le benchmark AfriXNLI, qui consiste en des paires de phrases de NLI traduites en différentes langues africaines. Nous utilisons 16 langues dans nos expériences qui adoptent une variété de familles de langues, de scripts et de propriétés typologiques représentées dans AfriXNLI. Tous les tests sont effectués sur les partitions de test. En simulant les différents régimes de données étiquetées, nous ajustons le nombre d'exemples de test à évaluer par sous-échantillonnage aléatoire, mais nous n'ajustons pas les paramètres du modèle.

## 3.2 Modèles

Pour nous permettre de comparer les stratégies de pré-entraînement, nous évaluons deux modèles de transformateurs multilingues d'architectures similaires avec environ 0,6 milliard de paramètres. Le premier modèle, XLM-R Large fine-tuned on XNLI (Davison, 2020) est une base de référence multilingue puissante alignée sur les tâches construite sur le modèle XLM-R (Conneau et al., 2020). Le deuxième modèle, AfroXLM-R Large (Alabi et al., 2022) est une forme africaine de XLM-R entraînée en mettant davantage l’accent sur les données basées sur les langues africaines.

Avec le choix d'un modèle de même échelle et d'une même architecture, nous éliminons l'influence de la composition des données de pré-entraînement et de la couverture linguistique et réduisons l'impact de la taille du modèle.

## 3.3 Évaluation

Pour chaque paire modèle-langue, nous évaluons les performances pour des tailles d'échantillons allant de 50 à 500 exemples. Pour contrôler la variance due à la sélection des données, nous effectuons plusieurs exécutions de sous-échantillonnage aléatoire afin de calculer la moyenne et l'écart-type entre les exécutions d'une taille d'échantillon donnée.

La métrique la plus courante que nous rapportons est l'exactitude, cependant, nous rapportons également la précision et le score F1. Un tel plan d'évaluation nous permet de faire la différence entre les effets d'échelle systématiques et ceux causés par l'échantillonnage.

## 4 Résultats

## 4.1 Variance d'évaluation entre les tailles d'échantillon

Nous analysons d'abord les tendances de la variance d'évaluation avec le changement de taille de l'échantillon. L'écart type de l'exactitude est indiqué à la figure 1 sous forme agrégée sur l'ensemble des langues et des modèles. La variance maximale se trouve dans les échantillons de petite taille (50 à 100 exemples) et diminue fortement avec l'augmentation de la taille de l'échantillon, pour se stabiliser autour de 300 échantillons en moyenne, après quoi la variance est constante.

Cette tendance montre que de petits ensembles d'évaluation produisent des estimations de performance très instables qui dépendent fortement des ensembles spécifiques d'échantillons que l'on analyse. Avec une augmentation de la taille de l'échantillon, la variance diminue, ce qui implique que plus les ensembles d'évaluation sont grands, plus la performance réelle du modèle est susceptible d'avoir été estimée.

La figure 2 modifie également davantage cet effet par modèle. XLM-R Large et AfroXLM-R Large présentent tous deux la tendance qualitative suivante : une grande variance au début de la taille de l'échantillon, suivie d'une augmentation brutale de la valeur de la taille de l'échantillon. Bien que les niveaux absolus des différentes variances soient légèrement différents, la tendance générale est maintenue dans tous les modèles, ce qui implique que l'instabilité de l'évaluation n'est pas particulière à une stratégie de pré-entraînement donnée.

p03-01.png

Figure 1 : Variance d'évaluation (écart-type de la précision) en fonction de la taille de l'échantillon, agrégée sur toutes les langues et tous les modèles. La variance diminue très rapidement avec la taille de l'échantillon, ce qui signifie que les régimes d'évaluation à faibles ressources sont instables.

p03-02.png

Figure 2 : Comparaison de la variance d'évaluation avec la taille de l'échantillon, séparément pour XLM-R Large et AfroXLM-R Large. Les deux modèles présentent une variance élevée dans les régimes peu dotés et se stabilisent avec des ensembles d'évaluation plus importants.

## 4.2 Tendances de la mise à l'échelle globale selon les langues et les modèles

À mesure que la taille de l'échantillon augmente, la variance diminue, cependant, la précision peut ne pas nécessairement augmenter de manière monotone. La figure 3 fournit une carte thermique des pentes de mise à l'échelle de chaque paire de modèles linguistiques, indiquant si les performances s'améliorent, restent constantes ou diminuent avec l'augmentation de la taille de l'échantillon.

La carte thermique indique qu'il y a une hétérogénéité significative dans les langues. Il existe certaines pentes presque nulles ou légèrement positives, c'est-à-dire des gains faibles ou une saturation précoce, ainsi que des pentes négatives, c'est-à-dire une dégradation systématique des performances avec l'augmentation des ensembles d'évaluation devenant plus grands et plus représentatifs. De tels schémas existent dans les deux modèles, indiquant que le comportement de mise à l'échelle est fortement spécifique à la langue, plutôt que d'être piloté par le modèle.

p04-01.png

Figure 3 : Carte thermique de la pente d'échelle de l'exactitude entre les paires de modèles de langage. Les pentes positives signifient que la performance s'améliore à mesure que la taille de l'échantillon augmente et les pentes négatives signifient que la performance se détériore.

## 4.3 Comportement de mise à l'échelle dépendant de la langue: Yoruba vs Kinyarwanda

Pour illustrer concrètement ces tendances, nous analysons le comportement de mise à l'échelle pour le yoruba et le kinyarwanda sous chaque modèle. La figure 4 montre les résultats pour XLM-R Large. Le yoruba présente un optimisme marqué sur les petits échantillons, avec une précision relativement élevée à 50 exemples, suivi d'un déclin constant à mesure que la taille de l'échantillon augmente. Cette dégradation monotone suggère que les petits sous-ensembles d'évaluation surestiment les performances, masquant les erreurs systématiques qui émergent avec une couverture plus large.

p04-02.png

Figure 4 : Comportement d'évaluation à l'échelle de Yoruba et Kinyarwanda avec XLM-R Large. Yoruba subit une détérioration monotone à mesure que la taille de l'échantillon augmente et Kinyarwanda connaît une amélioration initiale suivie d'une saturation.

p04-03.png

Figure 5 : Comportement d'évaluation à l'échelle du modèle AfroXLM-R Large pour le Yoruba et le Kinyarwanda. Les tendances non monotones spécifiques à la langue persistent au sein des modèles.

Inversement, il y a une légère augmentation des performances du Kinyarwanda jusqu'à environ 150 exemples, après quoi elles commencent à diminuer et à se stabiliser. À des tailles d'échantillon plus grandes, la variance s'effondre, ce qui signifie que les sous-ensembles plus petits ne peuvent plus capturer son niveau de performance réel.

La même comparaison est faite dans la figure 5 sur AfroXLM-R Large. Les tendances qualitatives sont similaires : le Yoruba démontre à nouveau une précision décroissante avec l'augmentation de la taille de l'échantillon, tandis que le Kinyarwanda démontre des gains initiaux puis une stabilité. Le fait que de telles tendances soient maintenues dans les modèles soutient la conclusion que le comportement de mise à l'échelle est plus spécifique à la langue qu'aux modèles.

## 5 Discussion

Nos résultats contestent l'idée largement répandue selon laquelle des données augmentées de manière plus uniforme sont toujours préférables lors de l'application de l'inférence en langage naturel en langue africaine. Dans les langues, on observe un comportement de mise à l'échelle non monotone dans la précision de l'évaluation, où des informations autres que la quantité de données l'influencent, par exemple la distribution des étiquettes, l'ambiguïté dans les traductions et la représentativité des sous-ensembles d'évaluation contribuent de manière significative.

Notamment, nous aboutissons à des conclusions sur AfriXNLI uniquement, et celles-ci ne doivent pas être généralisées comme étant applicables à toutes les langues africaines. Cependant, la similarité des tendances observées lors de sous-échantillonnages aléatoires et entre deux modèles multilingues différents indique qu'elle est systématique et non accidentelle.

Biais d'évaluation et optimisme des petits échantillons Parmi les principales conclusions de cette recherche, il y a le fait que l'évaluation sur de petits échantillons est systématiquement biaisée en surestimant la performance des modèles. La figure ci-dessous (figures 1 et 2) indique qu'à des tailles d'échantillon inférieures à 200, la variance d'évaluation est élevée, ce qui entraîne des estimations d'exactitude instables et affectées d'un biais optimiste. Avec l'augmentation de la taille de l'échantillon, à la fois la variance et la précision diminuent, et cela n'est pas dû à une diminution de la qualité du modèle, mais plutôt à des instances plus difficiles, des cas neutres et des ambiguïtés de traduction affichées par des ensembles d'évaluation plus grands qui sont sous-représentés dans les petits échantillons. Ce point est crucial: nous examinons la fiabilité de l'évaluation et non les courbes d'apprentissage, et le déclin apparent des performances indique le biais d'estimation plus faible et non les modifications du comportement du modèle.

Mise à l'échelle non monotone spécifique à la langue La figure 3, la carte thermique de la pente de mise à l'échelle, indique qu'il y a beaucoup d'hétérogénéité entre les langues. Bien que dans certaines langues, les pentes soient faiblement positives ou proches de zéro, dans d'autres, les pentes sont négatives, ce qui signifie que la performance d'une langue se dégrade à mesure que les ensembles d'évaluations augmentent. Ces schémas sont présents dans les deux modèles et il est révélé que le comportement de mise à l'échelle dépend davantage de la langue que du modèle. Les différences entre les études de cas Yoruba et Kinyarwanda, Figures 4 et 5, illustrent assez bien ce contraste: Yoruba a un optimisme élevé sur un petit échantillon et diminue de manière monotone, tandis que Kinyarwanda a de petits gains au début et stagne. Ces variations indiquent qu'une taille d'évaluation unique et fixe pourrait fournir des résultats inexacts lorsqu'elle est utilisée de manière cohérente à travers différentes langues.

Stratégies de pré-entraînement Effets du modèle Même si AfroXLM-R Large peut atteindre une exactitude significativement meilleure et une variance réduite à des tailles d'échantillons très petites par rapport à XLM-R Large ajusté finement sur XNLI, les deux modèles ont des comportements de mise à l'échelle qualitativement similaires à travers les langues. Le pré-entraînement centré sur l'Afrique améliore la stabilité initiale mais n'élimine pas la mise à l'échelle non monotone ou le biais d'évaluation spécifique à la langue. Cela implique que le pré-entraînement sur la composition des données n'est pas suffisant pour prendre en compte l'hétérogénéité de l'évaluation des NLI en langues africaines et que le choix du modèle peut influencer non seulement la stabilité de l'évaluation, mais aussi la performance absolue.

Implications pour l'évaluation comparative et l'évaluation Ces résultats ont des implications méthodologiques directes. Des scores uniques d'exactitude sur de petits ensembles de test peuvent exagérer considérablement la capacité des modèles à fonctionner dans des conditions de faibles ressources. Les ensembles d'évaluation plus grands diminuent la variance et le biais mais peuvent indiquer une performance réelle plus faible et donc rendent la comparaison des études plus difficile. Nous suggérons également que les benchmarks de langues africaines devraient rapporter la variance entre sous-échantillons, ne pas trop s'appuyer sur de petits ensembles de test mis de côté, et prendre en compte des tailles d'évaluation spécifiques à la langue au lieu d'ensembles de test de taille fixe.

Dans l’ensemble, nous constatons que la quantité de données n’est pas suffisante pour garantir une évaluation crédible de la part de la NLI africaine. Au contraire, un benchmarking significatif dans un environnement multilingue à faibles ressources nécessite un échantillonnage représentatif, une construction méticuleuse des ensembles de données et une analyse de stabilité pour y contribuer.

Stabilité et saturation de l'évaluation Afin de mesurer la stabilité de l'évaluation, nous approximons une valeur de saturation de chaque combinaison modèle-langue, qui est la taille minimale de l'évaluation où l'exactitude moyenne varie de ±0,5 % au maximum. La plus petite taille d'échantillon à laquelle des incréments supplémentaires de données d'évaluation ne produisent pas de variations de performance significatives est appelée le n∗.

p05-01.png

Dans le cas où il n'y a pas de n ≤ 500, nous déclarons le point de saturation comme > 500. Nous ne faisons pas d'entraînement, mais seulement des tests. Ici, la saturation fait référence à la quantité de données d'évaluation dont on a seulement besoin pour parvenir à la stabilisation de la performance estimée.

Tableau 1 : Les points de saturation sont estimés à une taille d'échantillon de ">500" à laquelle l'erreur moyenne se stabilise à ±0,5 % entre les langues et les modèles.

p06-01.png

Le tableau 1 fournit un résumé de ces points de saturation dans toutes les langues et tous les modèles. Nous trouvons une très grande disparité de langue à langue. Dans certaines langues (par exemple, Shona, Yoruba, Xhosa), 200 ou 250 échantillons d'évaluation peuvent donner les estimations de performance stables requises, tandis que dans d'autres (par exemple, Swahili, Kinyarwanda, Oromo), il peut en falloir 400 ou 450. Il convient de noter que les performances sont sous-estimées pour le wolof même avec 500 échantillons de XLM-R Large, ce qui implique que l'estimation des performances reste instable pour le wolof.

Ces variations sont à peu près les mêmes entre les modèles, ce qui indique que les facteurs spécifiques au langage et aux ensembles de données sont les principales causes du comportement de saturation, par opposition à l'architecture du modèle elle-même. Dans l'ensemble, ces résultats indiquent que la performance des modèles peut être significativement mal estimée en utilisant des benchmarks d'évaluation de taille fixe dans le cas des langues africaines, et que le volume requis de données d'évaluation pour faire des estimations fiables peut différer significativement d'une langue à l'autre.

## 6 Limites

Les limitations de notre étude sont les suivantes :

Toutes les expériences sont menées sur AfriXNLI; par conséquent, les tendances observées peuvent refléter des propriétés spécifiques à l'ensemble de données, telles que les artefacts de traduction ou les biais de distribution des étiquettes.

Évaluation vs apprentissage Nous obtenons le comportement d'évaluation par opposition à la dynamique d'apprentissage. Les modèles n'optimisent pas sur des ensembles d'apprentissage de plus en plus grands, donc les résultats reflètent la stabilité et le biais des estimations de performance, et non l'amélioration de la performance avec plus de données d'apprentissage.

L’échelle du modèle L’échelle des expériences est limitée à 2 modèles multilingues de taille 0.6b. Les relations entre la mise à l'échelle des données et les échelles des modèles ne sont pas étudiées.

Indépendamment de ces contraintes, le fait que les tendances étaient similaires entre les langues, les modèles et les sous-échantillonnages aléatoires implique que nous avons été en mesure de capturer des éléments systématiques de la fiabilité de l'évaluation des NLI africains.

## 7 Travaux futurs

Cette analyse peut être développée de plusieurs manières dans les travaux futurs :

Des tâches et des jeux de données plus larges La généralisabilité du comportement d'échelle évalué trouvé de l'étude devrait être testée en étendant l'étude à d'autres tâches de référence de traitement automatique du langage naturel africain, comme l'analyse de sentiment ou la reconnaissance d'entités nommées.

Effets linguistiques et de jeu de données L'ajout de métadonnées linguistiques, de distributions d'étiquettes et de statistiques de tokenisation peut être utile pour expliquer les spécificités comportementales linguistiques de la saturation et de la mise à l'échelle non monotone.

Dynamique d'apprentissage Comportement d'échelle d'apprentissage : L'ajustement fin, mais pas l'évaluation, aiderait à éclairer l'effet de l'ajout de données étiquetées sur l'apprentissage réel du modèle avec les langues africaines.

## 8 Conclusion

Nous fournissons ici une étude détaillée du comportement de l'échelle en termes de taille d'échantillon sur le benchmark AfriXNLI en utilisant les langues africaines. Nos résultats, basés sur une évaluation contrôlée dans 16 langues, deux modèles multilingues et une série de sous-échantillonnages aléatoires, démontrent que l'augmentation des données d'évaluation ne procure pas des avantages uniformes ou monotones. Au contraire, le comportement de mise à l'échelle est très spécifique à la langue, généralement non monotone, et énormément influencé par la variation d'évaluation sous de faibles limitations de ressources.

Nous montrons que les estimations de performance de petits sous-ensembles d'évaluation sont souvent biaisées de manière optimiste, tandis que les estimations de plus grands sous-ensembles sont indicatives de la difficulté latente et leurs estimations sont plus stables. Cela démontre la différence entre la fiabilité de l'évaluation et l'apprentissage du modèle comme l'une des principales questions du TALN africain.

Sur nos résultats, nous suggérons: (i) ne pas utiliser l'évaluation ponctuelle sur des ensembles de test très petits et rapporter la moyenne ± l'écart-type sur plus d'un sous-échantillon, (ii) compléter les mesures agrégées par des mesures par classe et (iii) utiliser au moins 300 échantillons d'évaluation sauf indication contraire, et considérer les résultats en dessous de cette échelle comme des mesures à bruit élevé. Dans un sens plus large, notre article met en garde contre les croyances naïves concernant la fiabilité de l'augmentation de l'information comme moyen d'obtenir une évaluation fiable et la nécessité d'avoir des pratiques conscientes de l'évaluation dans le benchmarking des langues africaines.

## Références

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric NLP for African languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814-3841. Association for Computational Linguistics.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Inciarte. 2022. AfroLID: A neural language identification tool for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 1958-1981. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, and 1 others. 2021. MasakhaNER: Named entity recognition for African languages. Transactions of the Association for Computational Linguistics, pages 1116-1131.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, and 1 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732-2757. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and 1 others. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning". In Proceedings of the 29th International Conference on Computational Linguistics. International Committee on Computational Linguistics.

Masakhane NLP Community. 2024. Afrixnli: Dataset.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, and 1 others. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440-8451.

Joe Davison. 2020. Xlm-roberta large fine-tuned on xnli. Hugging Face model.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171-4186. Association for Computational Linguistics.

Roald Eiselen and Tanja Gaustad. 2023. Deep learning and low-resource languages: How much data is enough? a case study of three linguistically distinct south african languages. In Proceedings of the Fourth Workshop on Resources for African Indigenous Languages (RAIL 2023), pages 42-53. Association for Computational Linguistics.

Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch, and 1 others. 2022. Training compute-optimal large language models. In Proceedings of NeurIPS.

Kedir Yassin Hussen, Walelign Tewabe Sewunetie, Abinew Ali Ayele, Sukairaj Hafiz Imam, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. The state of large language models for african languages: Progress and challenges. ArXiv, abs/2506.02280.

Jared Kaplan, Sam McCandlish, T. J. Henighan, and 1 others. 2020. Scaling laws for neural language models. ArXiv, abs/2001.08361.

Niklas Muennighoff, Sébastien Candido, Jonathan Vamalké, and 1 others. 2023. Scaling data-constrained language models. https://sl1nk.com/wyS64.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, and 1 others. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048-19095. Association for Computational Linguistics.

## Annexe A - Résultats complets pour les modèles

Tableau 2 : Évaluation du swahili avec xlm-roberta-large-xnli. Les mesures sont fournies de moyennes ± écart-type.

p08-01.png

Tableau 3 : Évaluation du Lingala avec xlm-roberta-large-xnli. Les mesures sont fournies de moyennes ± écart-type.

p08-02.png

Tableau 4: Évaluation de Igbo avec xlm-roberta-large-xnli. Les mesures sont fournies de moyennes ± écart-type.

p08-03.png

Tableau 5 : Évaluation de la langue haoussa avec xlm-roberta-large-xnli. Les mesures sont fournies en moyennes ± écart-type.

p08-04.png

Tableau 6 : Évaluation du yoruba avec xlm-roberta-large-xnli. Les mesures sont fournies de moyennes ± écart-type.

p08-05.png

Tableau 7 : Évaluation du kinyarwanda avec xlm-roberta-large-xnli. Les mesures sont fournies en moyennes ± écart-type.

p08-06.png

Tableau 8 : Évaluation de Zulu avec xlm-roberta-large-xnli. Les mesures sont fournies en moyennes ± écart-type.

p08-07.png

Tableau 9 : Évaluation de l'amharique avec xlm-roberta-large-xnli. Les mesures sont fournies de moyennes ± écart-type.

p08-08.png

Tableau 10 : Évaluation du sotho du Sud avec xlm-roberta-large-xnli. Les mesures sont fournies en moyennes ± écart-type.

p09-01.png

Tableau 11: Évaluation de Oromo avec xlm-roberta-large-xnli. Les mesures sont fournies de moyennes ± écart-type.

p09-02.png

Tableau 12 : Évaluation de Twi avec xlm-roberta-large-xnli. Les mesures sont fournies en moyennes ± écart-type.

p09-03.png

Tableau 13 : Évaluation de Shona avec xlm-roberta-large-xnli. Les mesures sont fournies de moyennes ± écart-type.

p09-04.png

Tableau 14 : Évaluation du xhosa avec xlm-roberta-large-xnli. Les mesures sont fournies de moyennes ± écart-type.

p09-05.png

Tableau 15 : Évaluation du wolof avec xlm-roberta-large-xnli. Les mesures sont fournies sous forme de moyennes ± écart type.

p09-06.png

Tableau 16: Évaluation de Luganda avec xlm-roberta-large-xnli. Les mesures sont fournies de moyennes ± écart-type.

p09-07.png

Tableau 17 : Évaluation de Ewe avec xlm-roberta-large-xnli. Les mesures sont fournies de moyennes ± écart-type.

p09-08.png

Tableau 18 : Évaluation du swahili avec afro-xlmr-large. Les mesures sont fournies en moyennes ± écart-type.

p10-01.png

Tableau 19: Évaluation de Lingala avec afro-xlmr-large. Les mesures sont fournies de moyennes ± écart-type.

p10-02.png

Tableau 20 : Évaluation de l'Igbo avec afro-xlmr-large. Les mesures sont fournies en moyennes ± écart-type.

p10-03.png

Tableau 21 : Évaluation du hausa avec afro-xlmr-large. Les mesures sont fournies de moyennes ± écart-type.

p10-04.png

Tableau 22 : Évaluation de Zulu avec afro-xlmr-large. Les mesures sont fournies en moyennes ± écart-type.

p10-05.png

Tableau 23: Évaluation de Yoruba avec afro-xlmr-large. Les mesures sont fournies de moyennes ± écart-type.

p10-06.png

Tableau 24 : Évaluation du kinyarwanda avec afro-xlmr-large. Les mesures sont fournies en moyennes ± écart-type.

p10-07.png

Tableau 25 : Évaluation de l'amharique avec afro-xlmr-large. Les mesures sont fournies de moyennes ± écart-type.

p10-08.png

Tableau 26 : Évaluation du sotho du Sud avec afro-xlmr-large. Les mesures sont fournies en moyennes ± écart-type.

p11-01.png

Tableau 27 : Évaluation de l'Oromo avec afro-xlmr-large. Les mesures sont fournies de moyennes ± écart-type.

p11-02.png

Tableau 28 : Évaluation de Twi avec afro-xlmr-large. Les mesures sont fournies en moyennes ± écart-type.

p11-03.png

Tableau 29: Évaluation de Shona avec afro-xlmr-large. Les mesures sont fournies de moyennes ± écart-type.

p11-04.png

Tableau 30: Évaluation de Xhosa avec afro-xlmr-large. Les mesures sont fournies de moyennes ± écart-type.

p11-05.png

Tableau 31 : Évaluation du wolof avec afro-xlmr-large. Les mesures sont fournies en moyennes ± écart-type.

p11-06.png

Tableau 32: Évaluation de Luganda avec afro-xlmr-large. Les mesures sont fournies de moyennes ± écart-type.

p11-07.png

Tableau 33 : Évaluation de Ewe avec afro-xlmr-large. Les mesures sont fournies de moyennes ± écart-type.

p11-08.png
