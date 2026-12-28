> Machine translation (fr) of "Generation of segmented isiZulu text" by Sthembiso Mkhwanazi, Laurette Marais, https://upjournals.up.ac.za/index.php/dhasa/article/view/5034, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Génération de texte segmenté en isiZulu

Sthembiso Mkhwanazi, Laurette Marais

**Affiliations**  
Mkhwanazi, Sthembiso  
Voice Computing, CSIR  
  
Marais, Laurette  
Voice Computing, CSIR  


## Résumé

La morphologie complexe, l'orthographe conjonctive et l'occurrence répandue de l'alternance morphophonologique dans les langues Nguni ont donné lieu à plusieurs efforts vers la segmentation morphologique des jetons des langues Nguni. Pour les méthodes supervisées, des données annotées sont nécessaires, qui existent actuellement sous forme de données segmentées canoniquement dans le corpus NCHLT et de données segmentées en surface dans le corpus Ukwabelana. Dans cet article, nous présentons une méthode et une stratégie de segmentation basées sur une grammaire computationnelle pour isiZulu. La grammaire, qui a elle-même certaines limitations en termes de vitesse de traitement et de robustesse face aux entrées inattendues, est utilisée pour créer un nouvel ensemble de segmentations pour les tokens du corpus Ukwabelana.

En entraînant différents modèles avec la même architecture mais sur des ensembles de données différents, nous montrons d'abord que notre approche nous permet d'égaler les performances d'un modèle entraîné sur des données préexistantes. Nous montrons également que notre approche offre la flexibilité de déterminer une stratégie de segmentation appropriée et de générer des données qui reflètent cette stratégie.

## Mots-clés

Langues nguni, langues agglutinantes, segmentation morphologique, modèles de langage

## 1 Introduction

L'isiZulu fait partie de la famille de langues nguni, un groupe de langues bantoues peu dotées appartenant à une plus grande famille de langues nigéro-congolaises, et elles sont largement parlées en Afrique australe (Mesham et al. 2021). En Afrique du Sud, sur les 12 langues officielles qui existent actuellement, quatre sont des langues Nguni (isiXhosa, isiNdebele, isiZulu et Siswati). Ce groupe de langues est agglutinant dans sa morphologie et possède une orthographe conjonctive (Bosch & Pretorius 2002). En tant que langues morphologiquement riches, les mots sont généralement formés en combinant plusieurs petites unités porteuses de sens appelées morphèmes (Bosch & Pretorius 2002).

Puisque les langues nguni sont considérées comme pauvres en ressources, cette situation a entravé les progrès vers le développement d'outils technologiques essentiels à la préservation de la vitalité numérique à long terme de ces langues (Loubser & Puttkammer 2020). Cet effet est particulièrement sévère pour les langues agglutinantes pauvres en ressources, puisque une racine ou un radical donné peut apparaître dans des centaines de séquences de morphèmes différentes. De plus, pour les langues Nguni, ces séquences de morphèmes sont écrites conjonctivement comme des jetons uniques. La conséquence est une tendance vers la rareté des données, où un corpus donné est peu susceptible de contenir suffisamment de formes de toutes les racines et de tous les radicaux. Cela a conduit à des efforts de recherche dans la segmentation morphologique comme une approche efficace de la modélisation du langage pour ces langues.

## 2 Aperçu des caractéristiques linguistiques de l'isiZulu

Dans cette section, nous décrivons brièvement les caractéristiques linguistiques de l'isiZulu (et de ses langues apparentées) qui nécessitent le type de segmentation décrit dans cet article.

Les langues sont généralement regroupées en fonction de leur typologie morphologique, qui se distingue généralement en quatre types, isolant, agglutinant, fusionnel et polysynthétique (Pirkola, 2001). La majorité des langues bantoues sont considérées comme ayant une morphologie agglutinante et peuvent être davantage catégorisées comme ayant une orthographe conjonctive ou disjonctive (Bosch & Pretorius 2002). Sur les neuf langues bantoues du Sud qui existent en Afrique du Sud, cinq sont considérées comme étant écrites de manière disjonctive et les quatre autres (c'est-à-dire les langues nguni) sont considérées comme étant écrites de manière conjonctive.

Une langue est considérée comme écrite de manière disjonctive lorsqu'un seul mot linguistique peut donner lieu à plusieurs mots orthographiques. En revanche, une langue écrite conjonctivement maintient une correspondance un-à-un entre les mots linguistiques et les mots orthographiques. Pour illustrer cette disjonction, prenons l'exemple de la phrase « I will tie them », qui en sesotho du Sud, une langue écrite de manière disjonctive, s'écrit ke tla mo tlama avec quatre mots orthographiques distincts écrits séparément. Cependant, dans une langue écrite conjonctivement comme isiZulu, cette phrase est écrite comme un mot orthographique qui correspond à son mot linguistique, ngizombophela, avec ses morphèmes constitutifs ngi-zo-m-bophel-a. À cet égard, pour décomposer un mot écrit conjonctivement en ses morphèmes respectifs, il faudra procéder à une segmentation morphologique.

Dans les langues agglutinantes comme les langues Nguni, la combinaison et l'ordre des morphèmes sont généralement restreints, sur la base de règles de formation de mots connues sous le nom de morphotactics. Un mécanisme central de la morphotactique dans les langues bantoues repose sur le système de classification des noms, qui catégorise les noms en un certain nombre de classes nominales en fonction des morphèmes préfixaux (préfixes nominaux). Ces préfixes nominaux jouent en outre un rôle pivot dans la liaison des noms à d'autres mots et gouvernent la structure grammaticale des différentes catégories grammaticales Bosch et al. (2008).

La nature agglutinante des langues Nguni, couplée à leur orthographe conjonctive, semble nécessiter une segmentation morphologique aux fins de la modélisation linguistique. L'approche décrite dans cet article permet un contrôle linguistique sur le processus de création de données d'entraînement adaptées pour de tels modèles de segmentation.

## 3 Segmentation morphologique pour les langues nguni

La segmentation morphologique fait référence à la segmentation de mots ou de tokens effectuée en tenant compte de la séquence de morphèmes à l'origine d'une forme de surface. Lorsque la segmentation canonique est en vue, il est tout à fait possible pour isiZulu de déterminer la segmentation "correcte", puisque les formes canoniques des morphèmes de la langue sont bien comprises d'un point de vue linguistique. Cependant, lorsque la segmentation de surface est tentée pour isiZulu, le degré élevé d'alternance morphophonologique rend moins clair ce qu'une segmentation appropriée devrait être. Par exemple, dans le mot ngomuntu, la séquence canonique de morphèmes est nga+u+mu+ntu. Les deux segmentations de surface ng+o+mu+ntu et ngo+mu+ntu pourraient donc être acceptables pour le mot, et la pertinence de l'une ou l'autre peut être argumentée d'un point de vue linguistique.

L'objectif de la segmentation, cependant, est de permettre une meilleure modélisation du langage pour d'autres tâches, et il reste une question ouverte de savoir quelle devrait être la granularité idéale de la segmentation de surface (Meyer & Buys 2022). C’est pourquoi pour une méthode non supervisée comme le Byte-pair Encoding, l’hyperparamètre qui fixe la granularité doit être optimisé (Salesky et al., 2020).

Dans cet article, nous présentons une méthode pour générer des données segmentées en surface selon une stratégie de segmentation spécifique, mais variable. Ces données peuvent ensuite être utilisées pour l'entraînement supervisé d'un modèle de segmentation. Nous décrivons la méthode de génération des données dans la Section 4.1.

## 3.1 Travaux connexes

Malgré plusieurs efforts impliquant diverses techniques, la segmentation morphologique pour les langues Nguni est toujours considérée comme un domaine actif basé sur le théorème no-free-lunch (Wolpert & Macready 1997). Selon ce théorème, il n'existe pas de technique de segmentation morphologique unique capable de gérer parfaitement toutes les langues, tous les types de mots ou toutes les structures linguistiques. À cet égard, différentes approches et techniques doivent être explorées puisqu'elles ont des limitations différentes dans différents contextes. Dans cette section, nous discutons des efforts de recherche en segmentation morphologique avec un accent particulier sur les langues Nguni.

En linguistique informatique, il existe généralement deux approches utilisées pour réaliser la segmentation morphologique, à savoir l'approche à base de règles ou l'apprentissage automatique (Anand Kumar et al. 2010). L'approche basée sur des règles utilise un ensemble prédéfini de règles basées sur les connaissances des experts et la structure morphologique de la langue donnée (Eiselen & Puttkammer 2014). Pretorius & Bosch (2003) ont développé un analyseur morphologique pour l'isiZulu utilisant les règles de la langue ; ceci était basé sur les outils à états finis de Xerox (Beesley & Karttunen 2003). Quelques années plus tard, Bosch et al. (2008) ont étendu ce travail à d'autres langues Nguni.

Le travail d'Eiselen & Puttkammer (2014), communément connu sous le nom de projet NCHLT Text, visait à développer différentes ressources textuelles pour les langues sud-africaines peu dotées, qui comprenaient des décomposeurs/segmentateurs morphologiques. Ces décomposeurs étaient basés sur des règles, et pour les langues écrites agglutinantes et conjonctives, c'est-à-dire les langues Nguni, leurs implémentations étaient basées sur le travail de Bosch et al. (2006) sur un analyseur morphologique. Les données résultantes ont été canoniquement segmentées. De même, le projet Ukwabelana a utilisé un processus semi-automatique qui a mis en œuvre une grammaire isiZulu morphologique partielle basée sur la grammaire des clauses définies pour créer des données isiZulu segmentées en surface (Spiegler et al. 2010).

La plupart des outils basés sur des règles mentionnés ci-dessus ont bien fonctionné dans des contextes à faibles ressources tels que celui des langues Nguni. Pourtant, des défis ont été signalés dans la littérature comme étant associés à ceux-ci. Le défi le plus courant est leur dépendance à l'égard des connaissances d'experts pour l'élaboration, le maintien et l'expansion de leurs règles (du Toit et Puttkammer, 2021). Par conséquent, leur mise au point et, dans certains cas, leur maintenance sont coûteuses et prennent beaucoup de temps. Un autre défi significatif est leur robustesse, à la fois face aux structures linguistiques non couvertes par les règles et face au vocabulaire inconnu.

Contrairement aux approches basées sur des règles, les techniques d’apprentissage automatique apprennent des modèles à partir de grandes données annotées ou de données brutes pour effectuer diverses tâches (Murphy 2012). Ces techniques apprennent à partir d'exemples et de données plutôt que de s'appuyer sur des règles explicitement définies comme dans les systèmes à base de règles. Il existe quatre méthodes d'apprentissage automatique couramment établies : supervisé, non supervisé, semi-supervisé et apprentissage par renforcement (Murphy 2012). Les trois premières sont les plus couramment utilisées dans la tâche de segmentation morphologique.

Dans une approche de segmentation non supervisée, l'algorithme modélise à partir de textes bruts pour produire les segments respectifs. Pour ce type de technique, Mzamo et al. (2019) ainsi que Moeng et al. (2021) ont étudié diverses techniques. Dans le contexte des méthodes supervisées qui tirent des modèles à partir de données étiquetées, Moeng et al. (2021) ont entraîné un segmenteur canonique supervisé en utilisant les données du projet NCHLT, tandis que du Toit & Puttkammer (2021) ont créé de nouveaux ensembles de données annotés linguistiquement et les ont utilisés pour entraîner un segmenteur canonique à utiliser pour les analyseurs morphologiques.

À ce jour, la segmentation de surface supervisée pour l'isiZulu a principalement reposé sur le jeu de données Ukwabelana (Spiegler et al. 2010). Notamment, des chercheurs tels que Quasthoff et al. (2014) et Cotterell et al. (2015) ont tiré parti de cet ensemble de données pour développer des modèles de segmentation de surface. Parmi ceux-ci, Cotterell et al. (2015) se démarquent car ils ont non seulement développé un système appelé CHIPMUNK, mais ont également évalué rigoureusement ses performances. Lors de leur évaluation, ils ont atteint un score F1 impressionnant de 87,80 % pour l'isiZulu, démontrant l'efficacité de leur approche de segmentation.

En comparant diverses approches, y compris l'apprentissage semi-supervisé, Spiegler et al. (2008) ont mené une expérience sur la segmentation morphologique avec différents niveaux de supervision. Cette étude a confirmé que les techniques supervisées sont une méthode de segmentation supérieure et préférable. Bien que ce soit le cas, l'acquisition de données segmentées morphologiquement a été jugée non triviale et souvent coûteuse puisqu'elle nécessite des connaissances d'experts.

## 4 Méthodologie

## 4.1 Jeux de données

La principale contribution de ce travail réside dans la démonstration qu'il est possible de générer des données annotées appropriées pour l'entraînement de modèles de segmentation de surface supervisée. Notre expérience repose sur les tokens segmentés Ukwabelana afin de permettre une comparaison avec le jeu de données existant le plus pertinent.

Le Grammatical Framework isiZulu Resource Grammar (ZRG) est une implémentation de la morphosyntaxe isiZulu utilisant le langage de programmation GF. L'environnement d'exécution GF peut être utilisé pour permettre l'analyse syntaxique du texte afin d'obtenir des arbres syntaxiques, ainsi que la linéarisation des arbres syntaxiques en langage naturel. Les capacités d'ingénierie orthographique du runtime GF permettent une linéarisation personnalisée (Angelov 2015). Une description approfondie de la manière dont la ZRG modélise l'isiZulu à un niveau sous-mot dépasse le cadre de cet article : le lecteur intéressé est invité à se référer à Marais & Pretorius (2023). Ce qui est pertinent pour ce travail est le fait que la ZRG utilise systématiquement un token spécifique pour lier les sous-mots ensemble à l'exécution afin de former des tokens de surface grammaticalement corrects. Il est donc possible d'analyser un jeton isiZulu afin d'obtenir un arbre syntaxique, et d'utiliser une linéarisation personnalisée pour produire sa version segmentée. La figure 1 montre l'arbre d'analyse pour le jeton ngizombophela, où il est clair que la grammaire a analysé le jeton comme étant constitué d'un certain nombre de segments de sous-mots.

Il convient de noter que le ZRG n'a pas été initialement mis en œuvre comme un outil de segmentation de surface, mais comme une grammaire de ressources (Ranta et al. 2020), qui pouvait soit être utilisée comme une bibliothèque logicielle linguistique pour l'ingénierie de grammaires d'application, soit comme un analyseur syntaxique général pour l'isiZulu, bien que quelque peu fragile. Ainsi, les segmentations produites pour cette expérience étaient simplement les segmentations par défaut modélisées implicitement dans la grammaire. Il serait relativement simple d'adapter les opérations de morphologie de base de la grammaire pour refléter une stratégie de segmentation différente, qu'elle soit plus ou moins fine.

p04-01.png

Figure 1: Arbre d'analyse ZRG pour ngizombophela

Afin de comparer notre processus d'annotation avec ce qui est déjà disponible, les jetons segmentés du corpus Ukwabelana ont été re-segmentés en utilisant le ZRG. En raison de la présence de mots non-isiZulu et de mots empruntés qui ne sont pas inclus dans le lexique du ZRG, ainsi que de certaines constructions linguistiques manquantes dans le ZRG, des segmentations pour seulement 7992 des 10040 originaux ont pu être recréées. Pour atténuer ce problème, un processus d'augmentation de données a été suivi, dans lequel le segment de radical de chaque token re-segmenté a été "brouillé" : les premier et dernier caractères ont été conservés, mais tous les caractères intermédiaires ont été remplacés un à un par un caractère choisi aléatoirement, les consonnes étant remplacées par des consonnes et les voyelles par des voyelles.

De cette façon, trois ensembles de données ont été préparés, à savoir le jeu de données segmenté de surface original Ukwabelana, le jeu de données re-segmenté basé sur GF et le jeu de données brouillé basé sur GF. Le jeu de données Ukwabelana original a été divisé en ensembles d'entraînement, de validation et d'évaluation (dans une proportion de 80:10:10), et ceux-ci ont été appariés jeton par jeton avec les annotations re-segmentées basées sur GF, lorsque celles-ci étaient disponibles. Afin d'évaluer notre travail d'une manière appropriée, l'ensemble d'évaluation pour les re-segmentations basées sur GF a été complété manuellement pour être cohérent avec ce que le ZRG aurait dû produire. Le rapport de division résultant pour les données re-segmentées basées sur GF était de 78:10:12, puisque certains tokens ont été exclus des ensembles d'entraînement et de validation, tandis que l'ensemble d'évaluation a conservé sa taille d'origine. Les données brouillées ont été réparties selon un rapport de 90:10 entre un ensemble d'entraînement et un ensemble de validation.

Ces ensembles de données ont servi de base à l’apprentissage de quatre modèles différents utilisant la même architecture, comme le montre le tableau 1.

## 4.2 Entraînement du modèle

Nous avons utilisé un modèle séquence-à-séquence pour entraîner nos segmenteurs, à savoir un modèle Transformer basé sur les travaux de Vaswani et al (2017). Notre transformeur fonctionne au niveau des caractères, prenant un mot en entrée et le transformant en les morphèmes de surface pertinents séparés par un espace.

Configuration de l'entraînement : En termes de mise en œuvre, nous avons adapté une implémentation de Pytorch prête à l'emploi d'un modèle de traduction transformeur, [1]. Pour entraîner les modèles, nous avons divisé l’ensemble de données d’origine en trois parties qui ne se chevauchent pas, à savoir les ensembles d’entraînement, de validation et d’évaluation. Nous avons gardé les paramètres constants pour l'apprentissage du modèle sur les quatre modèles. Les paramètres pertinents étaient le nombre de têtes (8), les époques (30), les couches du décodeur (3), les couches de l'encodeur (3), la taille de lot (128) et la taille du plongement (512).

## 5 Résultats et évaluation

Pour évaluer et comparer les performances de nos modèles, nous avons utilisé deux métriques, à savoir BLEU (Bilingual Evaluation Understudy) et chrF (character n-gram F-score) ; ce sont des métriques couramment utilisées en TAL, principalement pour évaluer les sorties de la traduction automatique. BLEU est une métrique d'évaluation basée sur la précision qui met en œuvre une version modifiée du n-gramme qui mesure le chevauchement des mots entre l'ensemble candidat et l'ensemble de référence(s) (Papineni et al. 2002). De même, le chrF suit la même logique sauf que les n-grammes sont considérés au niveau des caractères (Popović 2015). Ces deux métriques sont fournies par la bibliothèque NLTK pour l'implémentation. Considérant que les scores BLEU ici sont mesurés au niveau des segments, il est probablement plus indicatif de succès aux fins de la modélisation du langage que chrF, puisque ce sont les segments qui seraient utilisés comme éléments de vocabulaire d'un modèle de langage.

En plus de BLEU et chrF, nous avons également intégré le score F1 dans notre cadre d'évaluation. Cette métrique est couramment utilisée dans le contexte de la segmentation morphologique pour fournir une évaluation équilibrée de la précision et du rappel en termes de segmentation. Pourtant, il convient de mentionner que cette métrique n'évalue pas l'ordre des segments produits par un modèle, ce qui est un aspect crucial de la modélisation de sous-mots, en particulier pour les modèles génératifs. Par conséquent, pour cette étude, nous nous appuyons principalement sur BLEU et chrF comme principales métriques d'évaluation, tandis que nous incluons le score F1 dans notre évaluation, pour donner la performance globale des modèles et faciliter les comparaisons avec d'autres segmentateurs disponibles pour des expérimentations ultérieures.

Dans le tableau 2, chaque segmenteur est évalué selon ses propres termes, pour ainsi dire, où l'ensemble d'évaluation reflète la stratégie implicite de segmentation des données elles-mêmes. Ainsi, les résultats montrent simplement dans quelle mesure le modèle transformeur a pu apprendre cette stratégie de segmentation pour chaque jeu de données. Les modèles pour lesquels des données brouillées (synthétiques) ont été utilisées lors de l'entraînement ont été évalués sur les données réelles de l'ensemble gf-eval. Il est clair que, en termes de score chrF, l'ajout des données brouillées aux re-segmentations basées sur GF a permis à gf-scramble-seg de légèrement surpasser le modèle entraîné sur les données originales. En termes de score BLEU, les résultats pour ces modèles sont inversés, et nous pouvons donc dire que notre processus d’annotation des données nous a permis d’égaler les performances obtenues sur l’ensemble de données existant.

Il convient de noter que lors de l'évaluation Ukwabelana, le modèle entraîné sur les données originales (ukwabelana-seg), comme le montre le tableau 2, produit un score F1 significativement meilleur que gf-scramble-seg. Malgré cela, leurs scores BLEU sont comparables et le score chrF de ce dernier est significativement meilleur. Cela semble montrer que, malgré une précision et un rappel plus faibles, gf-scramble-seg semble en avoir suffisamment appris sur l'ordre des segments pour obtenir des résultats comparables à ceux de ukwabelana-seg.

Les résultats pour scramble-segm sont particulièrement intrigants, puisque nous savons que le modèle n'a pu voir aucun des radicaux présents dans les tokens de l'ensemble d'évaluation. Par conséquent, sa performance peut être attribuée à l'apprentissage de la segmentation de surface de l'isiZulu quelque peu indépendamment du vocabulaire du corpus sur lequel il a été entraîné.

Tableau 1: Modèles et ensembles de données

p06-01.png

Tableau 2 : Résultats sur l'ensemble d'évaluation désigné

p06-02.png

Tableau 3 : Résultats sur l'ensemble d'évaluation segmenté manuellement

p06-03.png

Après avoir évalué chaque segmenteur selon ses propres termes, nous avons également évalué les modèles sur un petit ensemble de jetons segmentés manuellement d'un domaine différent, à savoir 100 jetons choisis au hasard parmi les exemples d'utilisation du Wordnet africain isiZulu. La segmentation manuelle a été réalisée pour refléter une stratégie de segmentation spécifique, visant une granularité modérée. Par exemple, les pré-préfixes et les préfixes de base des noms étaient considérés comme des segments simples et les verbes étaient segmentés de telle sorte que la racine et ses extensions verbales formaient un seul segment (en raison de l'effet lexical-sémantique des extensions sur la racine). La stratégie présente une certaine similitude naturelle avec ce que le ZRG produit par défaut, puisque les deux découlent d'une approche linguistiquement orientée vers les sous-mots de l'isiZulu. Toutefois, les détails de la stratégie ne sont pas aussi importants à ce stade que le fait qu’elle ait été choisie consciemment et appliquée de manière cohérente, car décider d’une stratégie différente et la mettre en œuvre nécessiterait, comme mentionné précédemment, une adaptation relativement simple de la ZRG.

Le tableau 3 montre les résultats, et ici il est clair que le gf-scramble-seg a surperformé les autres modèles par rapport au score BLEU. Nous concluons donc qu'il est possible d'utiliser le ZRG pour annoter des données selon une stratégie de segmentation spécifique, qui peut être utilisée pour surpasser les modèles entraînés sur des données annotées existantes et inaltérables.

L'avantage de pouvoir contrôler la stratégie de segmentation du processus d'annotation est, bien sûr, que diverses stratégies pourraient être comparées, éventuellement même pour différentes tâches en aval et domaines. De plus, notre processus n'a pas besoin d'être limité à l'ensemble de données Ukwabelana. En tant que processus automatisé, il est relativement peu coûteux et peut être appliqué à plus d'ensembles de données, ce qui améliorera probablement ses performances.

## 6 Conclusion

Dans cet article, nous avons introduit une méthode et une stratégie de segmentation basées sur une grammaire computationnelle pour l'isiZulu, à savoir la grammaire de ressource du Grammatical Framework pour l'isiZulu, afin de créer un jeu de données morphologiques segmentées en surface. Nous avons évalué cette méthode en termes de sa capacité à générer des données qui peuvent correspondre à ce qui est actuellement disponible en tant que données segmentées de surface, à savoir l'ensemble de données Ukwabelana. De plus, la méthode permet une flexibilité en ce qui concerne les stratégies de segmentation, permettant l'exploration de stratégies optimales basées sur des approches linguistiques de la modélisation des sous-mots en isiZulu.

Dans un environnement où les ressources sont limitées, les données annotées sont particulièrement coûteuses à obtenir, et donc une approche automatisée pour produire de telles données permettrait d'explorer de nouvelles pistes de recherche dans les méthodes supervisées, ce qui contribuerait à faire progresser la recherche sur la modélisation linguistique par sous-mots pour l'isiZulu.

## Notes

[1] https://pytorch.org/tutorials/beginner/translationtransformer.

## Références

Anand Kumar, M., Dhanalakshmi, V., Soman, K. & Rajendran, S. (2010), 'A sequence labeling approach to morphological analyzer for tamil language', International Journal on Computer Science and Engineering 2(06), 1944–1951.

Angelov, K. (2015), Orthography engineering in grammatical framework, in 'Proceedings of the Grammar Engineering Across Frameworks (GEAF) 2015 Workshop', pp. 33–40.

Beesley, K. R. & Karttunen, L. (2003), 'Finite-state morphology: Xerox tools and techniques', CSLI, Stanford pp. 359–375.

Bosch, S. E. & Pretorius, L. (2002), 'The significance of computational morphological for Zulu lexicography', South African Journal of African Languages 22(1), 11–20.

Bosch, S., Jones, J., Pretorius, L. & Anderson, W. (2006), Resource development for South African Bantu languages: computational morphological analysers and machine-readable lexicons, in 'Workshop Organiser (s)', p. 38.

Bosch, S., Pretorius, L. & Fleisch, A. (2008), 'Experimental bootstrapping of morphological analysers for Nguni languages', Nordic Journal of African Studies 17(2), 23–23.

du Toit, J. S. & Puttkammer, M. J. (2021), 'Developing core technologies for resource-scarce Nguni languages', Information 12(12), 520.

Eiselen, R. & Puttkammer, M. (2014), Developing Text Resources for Ten South African Languages, in 'Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC'14)', pp. 3698–3703.

Loubser, M. & Puttkammer, M. J. (2020), 'Viability of neural networks for core technologies for resource-scarce languages', Information 11(1), 41.

Marais, L. & Pretorius, L. (2023), Parsing IsiZulu Text Using Grammatical Framework, in 'International Symposium on Distributed Computing and Artificial Intelligence', Springer, pp. 167-177.

Mesham, S., Hayward, L., Shapiro, J. & Buys, J. (2021), 'Low-resource language modelling of South African languages', arXiv preprint arXiv:2104.00772.

Meyer, F. & Buys, J. (2022), Subword Segmental Language Modelling for Nguni Languages, in 'Findings of the Association for Computational Linguistics: EMNLP 2022', Association for Computational Linguistics, Abu Dhabi, United Arab Emirates, pp. 6636–6649. URL: https://aclanthology.org/2022.findingsemnlp.494

Moeng, T., Reay, S., Daniels, A. & Buys, J. (2021), Canonical and surface morphological segmentation for Nguni languages, in 'Southern African Conference for Artificial Intelligence Research', Springer, pp. 125–139.

Murphy, K. P. (2012), Machine learning: a probabilistic perspective, MIT press.

Mzamo, L., Helberg, A. & Bosch, S. (2019), Towards an unsupervised morphological segmenter for isiXhosa, in '2019 Southern African Universities Power Engineering Conference/Robotics and Mechatronics/Pattern Recognition Association of South Africa (SAUPEC/RobMech/PRASA)', IEEE, pp. 166–170.

Papineni, K., Roukos, S., Ward, T. & Zhu, W.-J. (2002), Bleu: a method for automatic evaluation of machine translation, in 'Proceedings of the 40th annual meeting of the Association for Computational Linguistics', pp. 311–318.

Pirkola, A. (2001), 'Morphological typology of languages for IR', Journal of Documentation 57(3), 330–348.

Popović, M. (2015), chrf: character n-gram F-score for automatic MT evaluation, in 'Proceedings of the tenth workshop on statistical machine translation', pp. 392–395.

Pretorius, L. & Bosch, S. E. (2003), 'Computational aids for Zulu natural language processing', Southern African Linguistics and Applied Language Studies 21(4), 267–282.

Ranta, A., Angelov, K., Gruzitis, N. & Kolachina, P. (2020), 'Abstract syntax as interlingua:: Scaling up the grammatical framework from controlled languages to robust pipelines', Computational Linguistics 46(2), 425–486.

Salesky, E., Runge, A., Coda, A., Niehues, J. & Neubig, G. (2020), 'Optimizing segmentation granularity for neural machine translation', Machine Translation 34, 41–59.

Spiegler, S., Golénia, B., Shalonova, K., Flach, P. & Tucker, R. (2008), Learning the morphology of Zulu with different degrees of supervision, in '2008 IEEE Spoken Language Technology Workshop', IEEE, pp. 9–12.

Spiegler, S., Van Der Spuy, A. & Flach, P. A. (2010), Ukwabelana-an open-source morphological zulu corpus, in 'Proceedings of the 23rd International Conference on Computational Linguistics (Coling 2010)', pp. 1020–1028.

Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, Ł. & Polosukhin, I. (2017), 'Attention is all you need', Advances in neural information processing systems 30.

Wolpert, D. H. & Macready, W. G. (1997), 'No free lunch theorems for optimization', IEEE transactions on evolutionary computation 1(1), 67–82.
