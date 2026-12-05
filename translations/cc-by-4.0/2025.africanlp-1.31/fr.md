> Machine translation (fr) of "Neural Morphological Tagging for Nguni Languages" by Cael Marquard, Simbarashe Mawere, Francois Meyer, https://aclanthology.org/2025.africanlp-1.31/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Balisage morphologique neuronal pour les langues Nguni

Cael Marquard, Simbarashe Mawere, Francois Meyer

**Affiliations**  
Cael Marquard∗  
Simbarashe Mawere∗  
Francois Meyer  
Department of Computer Science  
University of Cape Town  
, 

## Résumé

L'analyse morphologique est la tâche de décomposer les mots en morphèmes, les plus petites unités de sens dans une langue, et d'étiqueter leurs rôles grammaticaux. C'est une tâche particulièrement difficile pour les langues agglutinantes, telles que les langues Nguni d'Afrique du Sud, qui construisent des mots en concaténant plusieurs morphèmes. Un système d'analyse morphologique peut être encadré comme un pipeline avec deux composants distincts, un segmenteur suivi d'un étiqueteur. Cet article examine l'utilisation de méthodes neuronales pour construire des étiqueteurs morphologiques pour les quatre langues ngounies. Nous comparons deux classes d'approches : l'entraînement de marqueurs de séquence neuronaux (LSTM et CRF neuronaux) à partir de zéro et l'affinement de modèles de langage pré-entraînés. Nous comparons les performances entre ces deux catégories, ainsi qu'avec un analyseur morphologique traditionnel basé sur des règles. Les étiqueteurs neuronaux surpassent confortablement la référence à base de règles et les modèles entraînés à partir de zéro tendent à surpasser les modèles pré-entraînés. Nous comparons également les résultats d'analyse syntaxique entre différents segmenteurs en amont et avec différentes caractéristiques d'entrée linguistique. Nos résultats confirment la viabilité de l'emploi d'étiqueteurs neuronaux basés sur des segmentateurs morphologiques préexistants pour les langues ngounies.

## 1 Introduction

La plus petite unité de signification linguistique en laquelle un mot peut être divisé est connue sous le nom de morphème (Matthews, 1991). L'analyse morphologique est la tâche d'identifier le rôle grammatical de chaque morphème au sein d'un mot (Puttkammer et Du Toit, 2021). Par exemple, « izinhlobo » (signifiant « types » en isiZulu) est segmenté en les morphèmes « i-zin-hlobo », qui est analysé comme « i[NPrePre10] - zin[BPre10] - hlobo[NStem] » (Gaustad et Puttkammer, 2022) (voir Figure 1). Chaque étiquette entre crochets labelise le morphème précédent avec sa fonction grammaticale et sa classe nominale (le cas échéant).

p01-01.png

Figure 1 : Analyse morphologique sous forme de pipeline en deux étapes. Nous nous concentrons sur l'étiquetage, en entraînant nos étiqueteurs sur les sorties de segmenteurs morphologiques préexistants.

Les informations morphologiques sont particulièrement importantes pour les langues Nguni, un groupe de langues apparentées (isiNdebele, isiXhosa, isiZulu et Siswati) parlées en Afrique du Sud par plus de 23 millions de locuteurs natifs (Eberhard et al., 2019). Les langues ngounies sont agglutinantes, ce qui signifie que de nombreux mots sont créés en agrégeant plusieurs morphèmes (Taljard et Bosch, 2006). Ils sont également écrits de manière conjonctive – les morphèmes sont concaténés en un seul mot orthographique (délimité par des espaces) (Taljard et Bosch, 2006). Cela peut produire des formes de mots longues et complexes composées de plusieurs morphèmes, tels que le mot isiXhosa "andikambuzi", qui signifie "je ne leur ai pas encore demandé", composé des morphèmes "a", "ndi", "ka", "m", "buza", et "i".

En raison de cette complexité morphologique, l'analyse morphologique est une tâche difficile mais importante pour les langues Nguni. Malgré cela, peu d'analyseurs morphologiques existent pour les langues Nguni.

De plus, aucun analyseur morphologique existant n'utilise de méthodes neuronales, malgré les gains de performance établis pour les tâches d'annotation linguistique (Min et al., 2023). Dans cet article, nous explorons la viabilité des analyseurs morphologiques neuronaux pour les langues Nguni.

L’analyse morphologique peut être encadrée comme un pipeline en deux étapes (Tsarfaty et al., 2013; Puttkammer et Du Toit, 2021), dans lequel le texte brut est d’abord segmenté en morphèmes, qui sont ensuite étiquetés avec des étiquettes morphologiques. La première partie de ce pipeline est connue sous le nom de segmentation morphologique, tandis que la deuxième partie est connue sous le nom d'étiquetage morphologique. Nous visualisons ce pipeline pour le mot isiZulu « izinhlobo » dans la Figure 1. Dans ce travail, nous nous concentrons sur la deuxième sous-tâche, l'étiquetage morphologique. Au lieu d'entraîner des modèles pour l'ensemble de la tâche, nous utilisons des segmentateurs morphologiques préexistants pour les langues Nguni (Moeng et al., 2021) et entraînons des étiqueteurs neuronaux sur leur sortie.

Nous entraînons deux classes d'étiqueteurs neuronaux – des étiqueteurs de séquences neuronaux entraînés à partir de zéro et des modèles de langage pré-entraînés affinés (PLM). Nos modèles entraînés à partir de zéro sont des bi-LSTMs (Hochreiter et Schmidhuber, 1997) et des champs aléatoires conditionnels (CRFs) (Lafferty et al., 2001) avec des caractéristiques bi-LSTM, utilisant soit des caractéristiques d'entrée au niveau des morphèmes soit au niveau des caractères. Pour les PLMs, nous finement ajustons XLM-R-large (Conneau et al., 2020), Afro-XLMR-large (Alabi et al., 2022), et Nguni-XLMR-large (Meyer et al., 2024), qui représentent respectivement différents niveaux de couverture des langues Nguni.

Nous développons des marqueurs neuronaux basés sur deux types de segmentations morphologiques: les segmentations canoniques et de surface (Cotterell et al., 2016). La segmentation canonique décompose un mot en ses morphèmes constituants, dans leur forme standardisée (précomposée). Par exemple, le mot isiXhosa « zobomi » est segmenté canoniquement en « za-u-(bu)-bomi », où certains des morphèmes subissent des changements d'orthographe lors de la composition du mot (Gaustad and Puttkammer, 2022). La segmentation de surface décompose un mot en ses morphes constituants, qui sont les formes de surface des morphèmes tels qu'ils apparaissent dans le mot composé. Par exemple, "zobomi" est segmenté en surface en "zo-bomi". Comme le montre cet exemple, la segmentation canonique et la segmentation de surface d'un mot peuvent être différentes.

Nous évaluons tous nos modèles dans deux configurations. Dans la première, nous testons nos étiqueteurs sur les segmentations morphologiques disponibles dans notre jeu de données de tâche (Gaustad et Puttkammer, 2022). Cela fournit un cadre idéalisé dans lequel nous évaluons nos modèles sur des segmentations annotées de référence, que nous savons être correctes, isolant ainsi la performance d'étiquetage des erreurs de segmentation. Dans le deuxième scénario, nous testons nos étiqueteurs sur les segmentations produites par les segmenteurs neuronaux de Moeng et al. (2021). Il s'agit de segmentations prédites par le modèle, donc certaines segmentations ne s'aligneront pas avec les limites morphologiques. Cela peut entraîner une propagation des erreurs, dans laquelle les erreurs de segmentation dégradent les performances de balisage. Cependant, il nous fournit également une estimation de la façon dont nos étiqueteurs se comportent dans un contexte réel où l'ensemble du pipeline d'analyse morphologique est prédit par des modèles neuronaux.

Dans l'ensemble, nous évaluons quatre variantes de chaque configuration de modèle – entraîné sur des segmentations canoniques/de surface, et testé respectivement sur des segmentations annotées de référence/prédites par le modèle. Notre étude est une enquête approfondie sur le potentiel des analyseurs neuronaux pour les quatre langues Nguni. Nos principaux résultats peuvent être résumés comme suit :

L'analyse syntaxique neuronale surpasse confortablement notre référence à base de règles, confirmant l'avantage de la segmentation et de l'étiquetage pilotés par les données.

Les étiqueteurs de séquences neuronales entraînés à partir de zéro surpassent les PLMs affinés sur la sous-tâche d'étiquetage morphologique.

Sans accès aux segmentations morphologiques annotées de référence, les segmentations canoniques conduisent systématiquement à de meilleures performances d'analyse syntaxique que les segmentations de surface.

Nous sommes les premiers à utiliser des modèles neuronaux pour entraîner des étiqueteurs morphologiques pour les langues ngounies. Au mieux de nos connaissances, nos résultats d'analyse morphologique représentent des performances de pointe. Nos modèles peuvent être utilisés pour incorporer des informations morphologiques dans les modèles NLP en aval, ce qui a le potentiel d'améliorer les performances pour les langues Nguni morphologiquement complexes.

## 2 Travaux connexes

L'analyse morphologique a été largement étudiée en TALN (Tsarfaty et al., 2013; Klemen et al., 2023). Traditionnellement, elle est réalisée en incorporant des règles grammaticales et morphologiques de la langue dans un transducteur à états finis. Il s'agit d'un processus long durant lequel des linguistes construisent des règles artisanales (Chapin et Norton, 1968). Comme dans d'autres tâches d'annotation linguistique (Min et al., 2023), les modèles neuronaux offrent une approche de solution efficace et basée sur les données pour le parsing morphologique.

Plusieurs travaux ont entraîné un modèle unique pour l’analyse morphologique, modélisant conjointement la segmentation morphologique et le marquage (Seker et Tsarfaty, 2020a; Aleçakır, 2020; Abudouwaili et al., 2023; Yshaayahu Levi et Tsarfaty, 2024). Alternativement, Tsarfaty et al. (2013) proposent une architecture en deux étapes pour l'analyse syntaxique des langues morphologiquement riches en les segmentant d'abord en leurs morphèmes, puis en étiquetant les morphèmes avec des labels. Comme des segmentateurs morphologiques pour les langues Nguni existent déjà (Moeng et al., 2021), nous avons choisi d’adopter cette approche en deux étapes, visualisée à la figure 1. Malgré les inconvénients de la propagation des erreurs, l'entraînement de seuls étiqueteurs neuronaux est plus simple que l'entraînement de modèles de segmentation-étiquetage conjoints. L'approche est également plus modulaire, permettant de substituer de meilleurs segmenteurs au fur et à mesure de leur développement.

Un certain nombre de travaux ont développé des segmentateurs morphologiques, des étiqueteurs et des analyseurs syntaxiques pour les langues ngounies. ZulMorph (Bosch et al., 2008) est un segmentateur et un étiqueteur canonique à base de règles pour l'isiZoulou basé sur des transducteurs à états finis. Puttkammer et Du Toit (2021) développent des segmenteurs et des étiqueteurs canoniques basés sur des données (non neuronaux) pour les quatre langues ngounies. Ils appliquent TiMBL (Daelemans et al.), un paquet d'apprentissage basé sur la mémoire, à l'étape de segmentation, et MarMoT (Björkelund et al., 2013; Mueller et al., 2013), un pipeline de CRF entraînable, à l'étape d'étiquetage. Moeng et al. (2021) ont été les premiers à appliquer des méthodes neuronales à la segmentation, utilisant des CRFs (Lafferty et al., 2001), des LSTMs (Hochreiter et Schmidhuber, 1997), et des Transformeurs (Vaswani et al., 2023) pour entraîner des segmentateurs canoniques et de niveau de surface pour les quatre langues ngounies. Ils ont constaté que les CRFs non neuronaux étaient les meilleurs pour la segmentation de surface, tandis que les Transformeurs surpassaient les autres méthodes dans la segmentation canonique. Malgré les récents développements dans les modèles neuronaux, tels que les modèles de séquence à séquence (Akyürek et al., 2019) et les modèles d'étiquetage de séquence (Ma et Hovy, 2016), il n'existe actuellement aucun étiqueteur morphologique neuronal pour les langues ngounies.

## 3 Modèles de marquage

Nous introduisons maintenant nos étiqueteurs morphologiques neuronaux. Nos modèles sont entraînés sur des séquences de morphèmes pré-segmentés en entrée, et ont pour tâche d'assigner une étiquette morphologique à chaque morphème. En nous concentrant sur la composante de marquage morphologique du pipeline d'analyse morphologique (Figure 1), nous pouvons utiliser des approches établies de marquage de séquence neuronale.

## 3.1 Étiqueteurs neuronaux de séquences

Nous entraînons deux types de modèles neuronaux à partir de zéro : des réseaux de mémoire à long terme bidirectionnels (bi-LSTM) (Hochreiter et Schmidhuber, 1997) et des champs aléatoires conditionnels (CRFs) (Lafferty et al., 2001) avec des caractéristiques bi-LSTM. Les Bi-LSTM ont déjà été appliquées avec succès au marquage POS (Pannach et al., 2022) et à la segmentation morphologique (Moeng et al., 2021) pour les langues Nguni.

Les CRF sont des modèles probabilistes pour l'étiquetage de séquences. Un CRF estime la probabilité d'une séquence de sortie (étiquette) donnée en modélisant l'interdépendance des étiquettes entre elles, ainsi que leur dépendance à la séquence d'entrée. Nous utilisons des CRF à chaîne linéaire en raison de leur complexité computationnelle inférieure (par rapport aux CRF d'ordre supérieur). Traditionnellement, les CRF utilisent un ensemble de caractéristiques conçues à la main pour attribuer des probabilités (Moeng et al., 2021). Cependant, au lieu de concevoir ces caractéristiques à la main, un réseau de neurones peut être utilisé pour apprendre automatiquement les caractéristiques à partir des données (Moeng et al., 2021; Lample et al., 2016; Ma et Hovy, 2016). Nous choisissons un bi-LSTM pour générer ces caractéristiques, car cela s'est avéré précédemment réussi dans l'étiquetage POS (Pannach et al., 2022) et la segmentation morphologique (Moeng et al., 2021) pour les langues nguni.

Nous avons expérimenté plusieurs choix de conception pour nos modèles neuronaux entraînés à partir de zéro, en faisant varier les facteurs suivants :

Niveau de caractéristiques. Les modèles ont été entraînés sur des caractéristiques d'entrée au niveau du morphème ou au niveau du caractère, représentées dans les deux cas par des plongements appris. Pour les caractéristiques au niveau des morphèmes, nous avons remplacé les morphèmes rares (< 2 exemples dans les données d'entraînement) par un jeton inconnu spécial pour aider le modèle à généraliser aux données invisibles. Pour les caractéristiques au niveau des caractères, nous avons additionné les plongements de caractères pour produire des plongements d'entrée au niveau des morphèmes. Les modèles de surface ont également des variantes minuscules de ces caractéristiques.

Niveau de contexte. Les modèles ont été entraînés sur des mots isolés ou sur des phrases entières. Notre objectif était d'étudier si le contexte supplémentaire disponible pour les modèles de séquence au niveau de la phrase améliorerait les performances.

p04-01.png

Tableau 1: Trois exemples de la partie isiXhosa de l’ensemble de données utilisé dans nos expériences (Gaustad et Puttkammer, 2022) Seuls les aspects pertinents sont inclus.

## 3.2 Modèles de langage pré-entraînés

Nous finissons les trois PLM suivants sur notre tâche:

1. XLM-R-large (Conneau et al., 2020) : un PLM massivement multilingue entraîné sur plus de 100 langues, dont l'isiXhosa.

2. Afro-XLMR-large (Alabi et al., 2022) : XLM-R pré-entraîné en plus sur 20 langues africaines, dont l'isiXhosa et l'isiZulu.

3. Nguni-XLMR-large (Meyer et al., 2024): XLM-R adapté pour les quatre langues Nguni.

Les modèles ont été sélectionnés pour représenter des niveaux croissants de couverture de pré-entraînement linguistique Nguni: XLM-R comprend des données Nguni minimales (seulement isiXhosa), Afro-XLMR ajoute isiZulu, tandis que Nguni-XLMR cible spécifiquement les quatre langues Nguni. Nous examinons dans quelle mesure ces différents niveaux d'inclusion de la langue Nguni influencent les performances en aval.

## 4 Configuration expérimentale

## 4.1 Jeu de données

Nous utilisons l'ensemble de données annotées morphologiquement développé par Gaustad et Puttkammer (2022). Il contient des phrases tirées de publications du gouvernement sud-africain, dans lesquelles chaque mot est annoté avec son analyse morphologique (segmentation et balises, comme indiqué dans le tableau 1), son lemme et sa partie du discours. Il contient 1 431 paragraphes parallèles avec environ 50 000 mots par langue. Les données sont pré-divisées en ensembles d'entraînement/test de 90 %/10 %. L'ensemble de données ne contient que des segmentations canoniques étalon-or, de sorte que les segmentations de surface étalon-or ont été obtenues grâce à un script fourni par Moeng et al. (2021). Les segmentations prédites pour les deux formes canoniques et de surface ont été créées en appliquant la méthode de Moeng et al. (Moeng et al., 2021) à la colonne de texte brut du jeu de données.

## 4.2 Configurations de modèle

Tous nos modèles sont entraînés et évalués de manière monolingue sur l'isiNdebele, l'isiXhosa, l'isiZulu ou le Siswati.

Nous évaluons quatre versions de chaque modèle neuronal, en faisant varier l'entrée morphologique de la manière suivante.

Types de segmentation Nous entraînons des modèles pour les deux types de segmentation morphologique, ce qui nous permet d'évaluer leur difficulté respective.

Segmentation canonique : décomposer les mots en morphèmes standardisés (par exemple, "zobomi" → "za-u-(bu)-bomi").

Segmentation de surface : décomposer les mots en morphèmes tels qu'ils apparaissent dans les formes composées (par exemple, "zobomi" → "zo-bomi").

Au cours des tests, nous évaluons les performances à travers des scénarios idéalisés et pratiques.

Segmentations annotées selon la référence : appliquer des étiqueteurs directement aux segmentations morphologiques de référence, annotées linguistiquement, issues du jeu de données de la tâche (Gaustad et Puttkammer, 2022). Cela fournit un cadre idéalisé dans lequel les segmentations morphologiques sont connues pour être correctes, isolant les performances de marquage des erreurs de segmentation.

Segmentations prédites par le modèle : appliquer des étiqueteurs aux segmentations générées par des segmenteurs neuronaux (Moeng et al., 2021). Nous réentraînons leurs CRF à base de traits et leurs transformeurs sur notre ensemble d'entraînement afin de les adapter à notre configuration de données. Cela simule un pipeline du monde réel où la segmentation est prédite, permettant la propagation des erreurs de la segmentation à l'étiquetage.

## 4.3 Évaluation

Nous utilisons le score F<sub>1</sub> pour évaluer nos modèles. Nous évaluons uniquement les performances de marquage morphologique, par opposition à l'analyse morphologique complète (segmentation + marquage). Cependant, l'étiquetage dépend intrinsèquement de la segmentation dans notre configuration, puisque les modèles sont entraînés sur des séquences de morphèmes pré-segmentées.

Dans notre configuration de segmentation prédite par modèle, les erreurs dans les segmentations morphologiques prédites peuvent entraîner un nombre inférieur ou supérieur de morphèmes prédits par rapport aux étiquettes morphologiques. En conséquence, dans certains cas, nous devons calculer un score F<sub>1</sub> pour les séquences de balises prédites et cibles de différentes longueurs. Nous utilisons le score multiensemble aligné F<sub>1</sub> proposé par Seker et Tsarfaty (2020b). Il s'agit d'une adaptation du score F<sub>1</sub> de segment aligné utilisé dans CoNLL18 (Zeman et Hajič, 2018). La principale différence est que le score multi-ensemble aligné F<sub>1</sub> base les comptes de jetons sur l'intersection multi-ensemble entre la séquence cible et la séquence prédite, de sorte que les incohérences de longueur cible-prédiction sont améliorées.

p05-01.png

Tableau 2: Les plages d'hyperparamètres de notre recherche en grille.

Nous rapportons à la fois macro F<sub>1</sub> et micro F<sub>1</sub> dans nos résultats. Micro F<sub>1</sub> est calculé en comptant le nombre de vrais positifs/négatifs et de faux positifs/négatifs pour toutes les classes. Les tags plus communs ont donc un effet plus important sur le score Micro F<sub>1</sub>. Avec une seule balise par élément, elle est équivalente à la précision. La macro F<sub>1</sub> calcule le score F<sub>1</sub> par classe et en fait la moyenne, en pondant toutes les balises de manière égale indépendamment de leur fréquence. Un score macro F<sub>1</sub> élevé indique une bonne performance sur toutes les balises, y compris les types de balises rares. Nous nous sommes concentrés sur la macro F<sub>1</sub> lors de l'ajustement hyperparamétrique et dans la discussion de nos résultats, car nous considérons qu'il est important pour nos modèles de bien performer sur des balises rares. Notre jeu de données d'évaluation (Gaustad et Puttkammer, 2022) est déséquilibré d'un point de vue de balisage, donc la macro F<sub>1</sub> est la métrique plus difficile à optimiser que la micro F<sub>1</sub>.

## 4.4 Hyperparamètres

Le jeu de données annoté morphologiquement (Gaustad et Puttkammer, 2022) est divisé en ensembles d'entraînement et de test, mais ne comprend pas d'ensemble de validation. Pour éviter de sur-ajuster les hyperparamètres à l'ensemble de test, nous avons créé notre propre ensemble de validation à partir de 10% de l'ensemble d'entraînement. Les paramètres de l'hyperparamètre ont été ajustés pour maximiser les scores macro F<sub>1</sub> sur l'ensemble de données de validation.

Pour nos modèles entraînés à partir de zéro, nous avons effectué une recherche en grille sur les plages d'hyperparamètres indiquées dans le tableau 2. Nous avons ajusté nos paramètres d'hyperparamètres uniquement sur l'isiZulu, car l'inclusion d'autres langues conduirait à une recherche en grille computationalement irréalisable. Une fois que les meilleurs paramètres pour l'isiZulu ont été trouvés, ces configurations ont été appliquées aux autres langues. Pour nos PLM, nous avons également effectué une recherche par grille sur les hyperparamètres d'ajustement fin en utilisant la grille présentée dans le Tableau 2.

Après avoir défini nos paramètres finaux d'hyperparamètre en fonction des performances de l'ensemble de validation, nous avons réentraîné les modèles sur l'ensemble d'entraînement complet d'origine (y compris notre nouvel ensemble de validation) et les avons évalués sur l'ensemble de test. Pour chaque configuration de modèle, nous entraînons/affinons cinq modèles avec différentes graines aléatoires et rapportons les métriques d'évaluation moyennes.

## 4.5 Systèmes de référence

Nous comparons nos méthodes neurales à ZulMorph (Bosch et al., 2008), un analyseur syntaxique traditionnel basé sur des règles pour l'isiZulu. ZulMorph repose sur des transducteurs à états finis avec des règles grammaticales, des radicaux et des affixes pour l'isiZulu incorporés manuellement. Nous utilisons la démo de ZulMorph (Pretorius et Bosch, 2018) pour évaluer ses performances sur l'ensemble de test. Puisque ZulMorph segmente et étiquette à la fois les données d'entrée, nous le comparons à nos étiqueteurs entraînés sur des segmentations prédites par le modèle.

## 5 Résultats

Les résultats basés sur les segmentations annotées en or sont présentés au tableau 3, tandis que ceux basés sur les segmentations prédites par le modèle sont présentés au tableau 4.

Dans l'ensemble, nos résultats démontrent l'efficacité des modèles neuronaux sur la tâche difficile du marquage morphologique pour les langues Nguni. Nos modèles les plus performants basés sur des segmentations canoniques annotées en or obtiennent systématiquement des scores micro F<sub>1</sub> supérieurs à 90% et des scores macro F<sub>1</sub> supérieurs à 60%. Même sans accès aux annotations morphologiques en or, avec des modèles testés sur les segmentations canoniques prédites de Moeng et al. (2021), nos meilleurs modèles atteignent systématiquement des scores F1 micro supérieurs à 80 % et des scores F<sub>1</sub> macro supérieurs à 55 %. Cela confirme la faisabilité de baser le pipeline complet d'analyse morphologique sur des modèles neuronaux.

Comparaison avec l'analyse syntaxique basée sur des règles Les modèles neuronaux surpassent confortablement notre référence basée sur des règles, ZulMorph, pour l'étiquetage morphologique de l'isiZulu. ZulMorph (Pretorius et Bosch, 2018) atteint une macro F<sub>1</sub> de 34 % et micro F<sub>1</sub> de 71,8 % sur le test-set. Tous nos modèles isiZulu surpassent cette performance, avec des macro F<sub>1</sub> allant de 43,1 % à 60 % et des micro F<sub>1</sub> de 72,7 % à 85,8 %.

p06-01.png

Tableau 3 : Résultats pour les modèles évalués sur les segmentations de référence annotées manuellement, donnés en pourcentages. Cela fournit un cadre d'entraînement idéalisé dans lequel toutes les segmentations morphologiques sont correctes, ce qui nous permet d'isoler la performance de l'étiquetage morphologique. Les meilleurs modèles pour chaque approche (pré-entraîné ou à partir de zéro) sont en gras, tandis que le meilleur pour chaque type de segmentation (surface ou canonique) est souligné.

Puisque ZulMorph est basé sur des règles et contient des radicaux et des affixes incorporés manuellement, il a probablement du mal à généraliser aux données non vues. Par exemple, ZulMorph n'a pas réussi à segmenter et analyser "wezentuthuko", et a produit à la place "wezentuthuko +?". À l'inverse, les modèles neuronaux n'incorporent explicitement aucune information. Les modèles sont capables de classer du texte même lorsqu'il y a des morphèmes inconnus présents dans le texte, en se basant sur le contexte environnant des morphèmes connus.

Macro vs Micro F<sub>1</sub> La macro F<sub>1</sub> est systématiquement inférieure aux scores micro F<sub>1</sub> correspondants. Cela met en évidence l'une des difficultés de l'étiquetage morphologique pour les langues Nguni. L'ensemble des étiquettes est grand et réparti de manière inégale dans le jeu de données, ce qui rend difficile la modélisation précise des étiquettes rares. Ce déséquilibre expliquerait l'inadéquation entre macro et micro F <sub>1</sub> pour les modèles neuronaux, car ils ne sont pas suffisamment exposés à des balises rares pendant l'entraînement. Cependant, le décalage persiste pour ZulMorph (Bosch et al., 2008) (voir tableau 4), qui est basé sur des règles grammaticalement informées, plutôt que sur des données. Cela pourrait indiquer que certains tags sont intrinsèquement plus difficiles à désambiguïser.

## 5.1 Entraînement d'étiqueteurs neuronaux à partir de zéro

Comme le montrent les tableaux 3 et 4, les modèles de niveau phrase entraînés à partir de zéro ont tendance à surpasser leurs homologues de niveau mot. Les modèles de niveau phrase sont entraînés sur l'ensemble de la phrase en tant que contexte, ce qui peut leur permettre d'utiliser les dépendances grammaticales pour améliorer l'étiquetage. Par exemple, dans la phrase isiXhosa "ipolisa liyahamba", le mot "ipolisa" est dans la classe nominale 5. Le préfixe court-circuité "i" ("ipolisa") est ambigu et apparaît également dans les noms de classe 9, tels que "iteksi". Cependant, en le combinant avec le concordant du sujet de la classe 5 "li" ("liyahamba"), on obtient les informations nécessaires pour désambiguïser et étiqueter correctement "ipolisa" comme appartenant à la classe 5.

p07-01.png

Tableau 4 : Résultats pour les modèles évalués sur des segmentations prédites par modèle, donnés en pourcentages. Ceci évalue l'utilisation combinée de méthodes neuronales pour la segmentation et l'étiquetage, sans accès aux annotations morphologiques. Les meilleurs modèles pour chaque approche (pré-entraîné ou à partir de zéro) sont en gras, tandis que les meilleurs pour chaque type de segmentation (de surface ou canonique) sont soulignés.

Les plongements au niveau des morphèmes ont surpassé les plongements de sommation de caractères. Bien que l'on pourrait s'attendre à ce que la modélisation au niveau des caractères améliore la généralisation à travers les morphèmes, ce n'est pas nécessairement le cas. Les représentations de morphèmes ont précédemment été montrées comme étant hautement efficaces pour les tâches syntaxiques (Üstün et al., 2018). Pour notre tâche, les plongements au niveau des morphèmes permettent au modèle d'être plus sensible aux petits changements dans les morphèmes. Par exemple, les morphèmes "ng" et "nga" diffèrent par un seul caractère, mais peuvent avoir des significations totalement différentes ("ng" peut être un préfixe copulatif et "nga" peut être un préfixe adverbe). Avec des représentations par somme de caractères, les deux morphèmes auront des plongements très similaires. Avec les plongements au niveau des morphèmes, chaque plongement de morphème est appris séparément. Pour les morphèmes rares ou non vus auparavant, le modèle au niveau des morphèmes est contraint de s'appuyer sur des informations grammaticales contextuelles (au sein du mot ou de la phrase environnante), ce qui fournit un signal grammatical plus fiable que le nombre de caractères communs entre les morphèmes.

Nous ne trouvons pas de différences substantielles de performance entre les bi-LSTM et les CRF bi-LSTM. Cela indique que la modélisation explicite de la grammaire par la dépendance des balises présente un avantage limité. Les bi-LSTM sont capables d'encoder de telles dépendances grammaticales, basées sur des modèles de co-occurrence de morphème, dans leurs représentations cachées.

## 5.2 Modèles de langage pré-entraînés

Comme le montrent les tableaux 3 et 4, l'entraînement de modèles à partir de zéro a surpassé le réglage fin des PLM. Cela contraste avec les travaux antérieurs sur les tâches d'annotation linguistique, dans lesquels les solutions pré-entraînées ont surpassé les modèles entraînés à partir de zéro (Min et al., 2023 ; Alabi et al., 2022). Cependant, il s'aligne avec les travaux connexes pour les langues Nguni, qui ont atteint des niveaux de performance élevés avec des modèles neuronaux entraînés à partir de zéro (Moeng et al., 2021; Pannach et al., 2022).

En raison des contraintes computationnelles, nous n'avons pas ajusté finement les PLMs sur des entrées au niveau des phrases. Les représentations contextuelles pré-entraînées des PLM sont bien adaptées pour tirer parti du contexte au niveau de la phrase, il est donc possible que le réglage fin de versions au niveau de la phrase de nos PLM puisse améliorer leurs performances. Nous laissons l'exploration des PLM au niveau de la phrase pour l'étiquetage morphologique de la langue Nguni à des travaux futurs.

Un autre facteur qui pourrait contribuer à la dégradation des performances du PLM est la tokenisation des sous-mots. Alors que nos modèles entraînés à partir de zéro utilisent des représentations au niveau des caractères ou des morphèmes, nos PLMs sont contraints d'affiner les représentations pour les tokens sous-mots produits par leurs tokeniseurs pré-entraînés. Lors du pré-entraînement, le tokeniseur segmente les mots bruts. En réglage fin, le tokeniser segmente les morphèmes pré-segmentés. Ce désalignement pourrait entraver la capacité du modèle à tirer parti des connaissances pré-entraînées pendant le réglage fin, puisque les tokens de sous-mots appris lors du pré-entraînement ne correspondent pas à ceux du réglage fin. Cela conduit également à des tokens de sous-mots irréguliers et morphologiquement incorrects. Par exemple, le tokeniseur SentencePiece de XLM-R (Conneau et al., 2020; Kudo et Richardson, 2018), qui est le tokeniseur pour tous nos PLMs, segmente le morphème isiXhosa « -bandela » en « -ba », « #ndel », « #a », ce qui est dépourvu de sens morphologique. Dans notre configuration de pipeline pour l'analyse morphologique, il n'est pas évident de savoir comment combler le décalage entre la tokénisation en sous-mots du pré-entraînement et celle de la mise au point. Cela doit être considéré comme une limitation des PLM. Avec les modèles neuronaux entraînés à partir de zéro, nous avons la liberté de concevoir nos propres caractéristiques d'entrée morphologiques.

## 5.3 Modèles basés sur des segmentations de surface

Dans les tableaux 3 et 4, la moitié supérieure de chaque tableau rapporte les résultats des modèles entraînés sur des segmentations canoniques (morphèmes), tandis que la moitié inférieure rapporte les résultats des segmentations de niveau de surface (morphes). En général, les scores d'étiquetage fondés sur les segmentations canoniques sont plus élevés que ceux de l'étiquetage au niveau de la surface. L'écart de performance est particulièrement notable et cohérent pour les modèles entraînés sur des segmentations prédites par le modèle. Bien que les scores d'étiquetage canonique et de niveau de surface ne puissent pas être directement comparés (pour certains mots, la séquence d'étiquettes ne sera pas la même), nos résultats montrent clairement que l'entraînement des étiqueteurs à partir de segmenteurs canoniques est plus efficace que de le faire avec des segmenteurs de niveau de surface. Nous attribuons cela à deux facteurs.

Premièrement, la segmentation de surface d'un mot fournit moins d'informations grammaticales aux modèles que la segmentation canonique. Par exemple, le mot « kwicandelo » est segmenté canoniquement comme « ku-i-(li)-candelo » et segmenté superficiellement comme « kw-i-candelo » (Gaustad et Puttkammer, 2022). Critiquement, le morphème « (li) » est perdu, qui fait partie du préfixe nominal de la classe 5. Le seul morphème restant pour le préfixe de nom est donc "i". Cependant, cela en soi est ambigu, et pourrait être le préfixe de nom pour la classe 5 ou la classe 9. Dans ce cas, l'étiqueteur canonique disposerait de plus d'informations pertinentes pour la décision d'étiquetage que l'étiqueteur de surface.

Deuxièmement, il y a souvent un décalage de longueur entre la surface et les morphèmes canoniques dans un mot. Par exemple, "kubomi" est canoniquement segmenté en "ku-u-(bu)-bomi", mais segmenté en surface en "ku-bomi". Nous évaluons notre modèle sur des données annotées selon un standard de référence, qui incluent des étiquettes morphologiques pour chaque mot. Dans un cas comme « kubomi », cela limiterait les performances à 50 % d'exactitude dans le meilleur des cas. En général, cette inadéquation de longueur limite les performances des modèles basés sur des segmentations au niveau de la surface.

## 6 Conclusion

Dans cet article, nous avons exploré la faisabilité des étiqueteurs morphologiques neuronaux pour les langues ngounies. Nous divisons l'analyse morphologique en deux sous-tâches, la segmentation et le marquage, en nous concentrant sur cette dernière. Nous étudions des bi-LSTMs et des CRFs entraînés à partir de zéro, ainsi que des PLMs affinés. Nos modèles neuronaux surpassent confortablement une référence à base de règles, tandis que nos modèles entraînés à partir de zéro surpassent les PLMs. Les modèles basés sur des segmentations canoniques surpassent leurs homologues de niveau de surface.

Nous identifions plusieurs pistes prometteuses pour les recherches futures afin de s'appuyer sur nos résultats. Tout d'abord, nos étiqueteurs PLM pourraient potentiellement être améliorés, soit en affinant sur des entrées au niveau de la phrase, soit en explorant des moyens d'aligner l'inadéquation entre la tokenisation en sous-mots lors du pré-entraînement et celle lors de l'affinage. De plus, nos analyseurs morphologiques peuvent être utilisés pour incorporer des informations morphologiques dans les modèles de tâches en aval (Klemen et al., 2023). Il a été démontré que cela améliore les performances dans des tâches telles que la modélisation linguistique (Nzeyimana et Niyongabo Rubungo, 2022) et la traduction automatique (Nzeyimana, 2024), mais cela n’a pas été exploré pour les langues Nguni.

## Limites

Notre étude est limitée aux langues nguni, de sorte que nos résultats peuvent ne pas se généraliser à d'autres familles de langues ou typologies comme les langues sotho-tswana dont la morphologie est disjonctive. Des expérimentations supplémentaires sont nécessaires pour valider si l'entraînement d'étiqueteurs sur des segmentations morphologiques prédites par un modèle est viable pour des langues ayant des structures morphologiques différentes. Cela étant dit, les performances prometteuses de nos modèles sur les langues Nguni suggèrent que des approches neuronales similaires pourraient être bénéfiques pour d'autres langues morphologiquement complexes et à faibles ressources.

De plus, bien que nos modèles entraînés à partir de zéro aient constamment surpassé les PLM ajustés finement, nous ne concluons pas définitivement que les PLM sont inférieurs pour cette tâche. Comme discuté dans la sous-section 5.2, en raison de contraintes computationnelles, nous n'avons pas testé les PLM au niveau des phrases. L'incorporation du contexte au niveau de la phrase pourrait améliorer les performances des PLM pour les rendre compétitives avec les modèles entraînés à partir de zéro. Nous devrions mener des expériences supplémentaires avec un ajustement fin au niveau de la phrase pour évaluer tout le potentiel des PLMs pour cette tâche.

## Notes

* Contribution égale.

## Références

Gulinigeer Abudouwaili, Kahaerjiang Abiderexiti, Nian Yi, and Aishan Wumaier. 2023. Joint learning model for low-resource agglutinative language morphological tagging. In Proceedings of the 20th SIGMORPHON workshop on Computational Research in Phonetics, Phonology, and Morphology, pages 27–37, Toronto, Canada. Association for Computational Linguistics.

Ekin Akyürek, Erenay Dayanık, and Deniz Yuret. 2019. Morphological analysis using a sequence decoder. Transactions of the Association for Computational Linguistics, 7:567–579.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Hüseyin. Aleçakır. 2020. Joint learning of morphological segmentation, morpheme tagging, part-of-speech tagging, and dependency parsing. Master's thesis, Middle East Technical University.

Anders Björkelund, Özlem Çetinoğlu, Richárd Farkas, Thomas Mueller, and Wolfgang Seeker. 2013. (re) ranking meets morphosyntax: State-of-the-art results from the spmrl 2013 shared task. In Proceedings of the Fourth Workshop on Statistical Parsing of Morphologically-Rich Languages, pages 135–145.

Sonja Bosch, Laurette Pretorius, Kholisa Podile, and Axel Fleisch. 2008. Experimental fast-tracking of morphological analysers for nguni languages. In Proceedings of the Sixth International Conference on Language Resources and Evaluation (LREC'08), Marrakech, Morocco. European Language Resources Association (ELRA).

Paul G Chapin and Lewis M Norton. 1968. A procedure for morphological analysis.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Ryan Cotterell, Tim Vieira, and Hinrich Schütze. 2016. A joint model of orthography and morphological segmentation. In Proceedings of the 2016 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 664–669, San Diego, California. Association for Computational Linguistics.

W. Daelemans, J. Zavrel, K. Sloot, and A. Bosch. Timbl: Tilburg memory-based learner, version 6.4: reference guide.

David M. Eberhard, Gary F. Simons, , and Charles D. Fenning. 2019. Ethnologue: Languages of the World, 22 edition. SIL International.

Tanja Gaustad and Martin J. Puttkammer. 2022. Linguistically annotated dataset for four official south african languages with a conjunctive orthography: Isindebele, isixhosa, isizulu, and siswati. Data in Brief, 41:107994.

Sepp Hochreiter and Jürgen Schmidhuber. 1997. Long Short-Term Memory. Neural Computation, 9(8):1735–1780.

Matej Klemen, Luka Krsnik, and Marko Robnik-Šikonja. 2023. Enhancing deep neural networks with morphological information. Natural Language Engineering, 29(2):360–385.

Taku Kudo and John Richardson. 2018. Sentencepiece: A simple and language independent subword tokenizer and detokenizer for neural text processing. CoRR, abs/1808.06226.

John D. Lafferty, Andrew McCallum, and Fernando C. N. Pereira. 2001. Conditional random fields: Probabilistic models for segmenting and labeling sequence data. In Proceedings of the Eighteenth International Conference on Machine Learning, ICML '01, page 282–289, San Francisco, CA, USA. Morgan Kaufmann Publishers Inc.

Guillaume Lample, Miguel Ballesteros, Sandeep Subramanian, Kazuya Kawakami, and Chris Dyer. 2016. Neural architectures for named entity recognition. In Proceedings of the 2016 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 260–270, San Diego, California. Association for Computational Linguistics.

Xuezhe Ma and Eduard Hovy. 2016. End-to-end sequence labeling via bi-directional LSTM-CNNs-CRF. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1064–1074, Berlin, Germany. Association for Computational Linguistics.

Peter H. Matthews. 1991. Morphology, 2 edition. Cambridge Textbooks in Linguistics. Cambridge University Press, Cambridge, UK.

Francois Meyer, Haiyue Song, Abhisek Chakrabarty, Jan Buys, Raj Dabre, and Hideki Tanaka. 2024. NGLUEni: Benchmarking and adapting pretrained language models for nguni languages. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 12247–12258, Torino, Italia. ELRA and ICCL.

Bonan Min, Hayley Ross, Elior Sulem, Amir Pouran Ben Veyseh, Thien Huu Nguyen, Oscar Sainz, Eneko Agirre, Ilana Heintz, and Dan Roth. 2023. Recent advances in natural language processing via large pre-trained language models: A survey. ACM Comput. Surv., 56(2).

Tumi Moeng, Sheldon Reay, Aaron Daniels, and Jan Buys. 2021. Canonical and surface morphological segmentation for nguni languages. Preprint, arXiv:2104.00767.

Thomas Mueller, Helmut Schmid, and Hinrich Schütze. 2013. Efficient higher-order CRFs for morphological tagging. In Proceedings of the 2013 Conference on Empirical Methods in Natural Language Processing, pages 322–332, Seattle, Washington, USA. Association for Computational Linguistics.

Antoine Nzeyimana. 2024. Low-resource neural machine translation with morphological modeling. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 182–195, Mexico City, Mexico. Association for Computational Linguistics.

Antoine Nzeyimana and Andre Niyongabo Rubungo. 2022. KinyaBERT: a morphology-aware Kinyarwanda language model. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5347–5363, Dublin, Ireland. Association for Computational Linguistics.

Franziska Pannach, Francois Meyer, Edgar Jembere, and Sibonelo Zamokuhle Dlamini. 2022. Nlapost2021 1st shared task on part-of-speech tagging for nguni languages. Journal of the Digital Humanities Association of Southern Africa, 3(01).

L. Pretorius and S. Bosch. 2018. Zulmorph: Finite state morphological analyser for zulu (version 20190103. [Software]. Web demo at.

Martin Puttkammer and Jakobus Du Toit. 2021. Canonical segmentation and syntactic morpheme tagging of four resource-scarce nguni languages. Journal of the Digital Humanities Association of Southern Africa (DHASA), 3.

Amit Seker and Reut Tsarfaty. 2020a. A pointer network architecture for joint morphological segmentation and tagging. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 4368–4378, Online. Association for Computational Linguistics.

Amit Seker and Reut Tsarfaty. 2020b. A pointer network architecture for joint morphological segmentation and tagging. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 4368–4378, Online. Association for Computational Linguistics.

Elsabe Taljard and Sonja Bosch. 2006. A comparison of approaches to word class tagging: Disjunctively vs. conjunctively written bantu languages. Nordic Journal of African Studies, 15.

Reut Tsarfaty, Djamé Seddah, Sandra Kübler, and Joakim Nivre. 2013. Parsing Morphologically Rich Languages: Introduction to the Special Issue. Computational Linguistics, 39(1):15–22.

Ahmet Üstün, Murathan Kurfalı, and Burcu Can. 2018. Characters or morphemes: How to represent words? In Proceedings of the Third Workshop on Representation Learning for NLP, pages 144–153, Melbourne, Australia. Association for Computational Linguistics.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. 2023. Attention is all you need. Preprint, arXiv:1706.03762.

Danit Yshaayahu Levi and Reut Tsarfaty. 2024. A truly joint neural architecture for segmentation and parsing. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1408–1420, St. Julian's, Malta. Association for Computational Linguistics.

Daniel Zeman and Jan Hajič, editors. 2018. Proceedings of the CoNLL 2018 Shared Task: Multilingual Parsing from Raw Text to Universal Dependencies. Association for Computational Linguistics, Brussels, Belgium.
