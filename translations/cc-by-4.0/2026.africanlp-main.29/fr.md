> Machine translation (fr) of "Using Subword-Embeddings for Bilingual Lexicon Induction in Bantu Languages" by Adrian Breiding, Alan Akbik, https://aclanthology.org/2026.africanlp-main.29/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Utilisation de subword-embeddings pour l'induction de lexique bilingue dans les langues bantoues

Adrian Breiding, Alan Akbik

**Affiliations**  
Adrian Breiding  
Alan Akbik  
  


## Résumé

L'induction lexicale bilingue (BLI) est un outil précieux dans la traduction automatique et l'apprentissage par transfert interlinguistique, mais elle reste difficile pour les langues agglutinantes et à faibles ressources. Dans ce travail, nous étudions l'utilisation d'embeddings de sous-mots pondérés dans le BLI pour les langues agglutinantes. Nous évaluons en outre une approche de BLI basée sur l'appariement de graphes et Procrustes sur deux langues bantoues, évaluant son efficacité dans une famille de langues auparavant peu explorée. Nos résultats pour le swahili avec une moyenne de score P@1 de 51,84 % pour un dictionnaire de 3000 mots démontrent le succès de l'approche pour les langues bantoues. Les embeddings de sous-mots pondérés se comportent de manière compétitive sur le swahili et surpassent les embeddings de mots dans nos expériences avec le zoulou.

## 1 Introduction

L'induction lexicale bilingue (BLI) consiste à générer automatiquement des paires de traduction à partir de corpus monolingues, en utilisant généralement un petit dictionnaire d'amorçage pour aligner deux espaces sémantiques distincts. Pour un exemple de sortie générée, voir la figure 1. Ces lexiques servent de pont critique pour de nombreuses tâches de TAL, telles que la fourniture de traductions pour les mots hors vocabulaire dans la traduction automatique (TA) (Irvine et Callison-Burch, 2017) et la facilitation de l'apprentissage par transfert croisé-linguistique pour les langues sous-représentées (Wang et al., 2022).

Malgré son potentiel, la recherche actuelle sur l'induction lexicale bilingue (BLI) est limitée par un biais important lié aux « ressources et à la parenté ». La plupart des travaux se concentrent sur des paires de langues bien dotées en ressources et étroitement apparentées, où les corpus sous-jacents sont tirés de domaines similaires. De plus, les évaluations prétendant aborder les contextes à faibles ressources le font souvent en sous-échantillonnant des ensembles de données massifs (Marchisio et al., 2022), plutôt que de faire face au bruit et à la rareté des environnements authentiques à faibles ressources. Alors que des efforts récents ont commencé à combler cette lacune (Nakashole, 2019; Bhowmik et Ralescu, 2023), les langues africaines, en particulier la famille des langues bantoues, restent presque absentes de la littérature.

p01-01.png

Figure 1 : Extrait d'un dictionnaire bilingue swahili-anglais généré.

p01-02.png

Figure 2 : Visualisation schématique de l'induction de lexique bilingue à l'aide d'embeddings

Une limitation plus fondamentale, cependant, réside dans les hypothèses architecturales des cadres BLI existants. Presque toutes les approches actuelles sont construites sur des embeddings au niveau des mots, qui traitent les mots comme des unités indivisibles et atomiques. Ce paradigme suppose une correspondance un-à-un approximative entre les mots dans différentes langues. De plus, les approches supposent souvent l'existence d'une projection linéaire entre les espaces d'embedding des deux langues, une prémisse connue sous le nom d'hypothèse d'isomorphisme (Søgaard et al., 2018). Voir la Figure 2 pour un exemple. Bien que cela puisse être valable pour les langues morphologiquement simples ou apparentées (par exemple, l'anglais et l'espagnol), il se décompose lorsqu'il est appliqué à la morphologie agglutinante des langues bantoues.

p02-01.png

Figure 3: Nuances des in- et des suffixes en swahili (Encyclopaedia Britannica Editors, 2025)

Les défis de la morphologie agglutinative. Dans les langues bantoues, une seule racine verbale peut générer plusieurs formes de surface uniques grâce à l'ajout de préfixes de classe nominale, de marqueurs de temps et de suffixes dérivationnels (voir Figure 3). Lorsque le BLI est effectué au niveau du mot, cela entraîne deux échecs critiques :

Fragmentation du vocabulaire : La signification sémantique d'une seule racine est dispersée dans des dizaines d'"atomes" uniques (par exemple, ninauza, utauza, walituuza), chacun apparaissant avec une faible fréquence. Cela empêche le modèle d'apprendre une représentation cohésive pour le concept de base ("vendre"). Voir la Figure 1 pour un exemple.

Désalignement structurel : un seul mot complexe en swahili encode souvent l'équivalent sémantique d'une phrase entière en anglais. Cela crée une divergence géométrique entre les espaces de plongement, rendant les techniques de projection linéaire comme l'approche de Procrustes orthogonale mathématiquement insuffisante.

Dans cet article, nous abordons ces défis en étudiant l'induction lexicale bilingue (BLI) pour deux langues bantoues représentatives : le swahili et le zoulou. Nous tirons parti de la bibliothèque Fundus (Dallabetta et al., 2024) pour construire des corpus spécialisés dans les journaux et générer des dictionnaires d'amorçage via Google Translate. Pour dépasser les limitations des modèles au niveau des mots, nous proposons et évaluons l'utilisation d'embeddings au niveau des sous-mots.

Nous testons en outre une approche hybride qui combine l'appariement de graphes et la cartographie fondée sur Procrustes (Marchisio et al., 2022), fournissant, à notre connaissance, la première évaluation rigoureuse de ce système sur des paires bantoues-anglaises. Enfin, nous analysons le degré d'isomorphie entre ces espaces pour quantifier la difficulté de la tâche BLI bantou-anglais.

Contributions. Nos principales contributions sont :

Identifier et démontrer les modes de défaillance de la BLI au niveau des mots lorsqu'elle est appliquée aux structures agglutinantes de la famille des langues bantoues.

Validant que les plongements de sous-mots atténuent ces échecs en capturant des nuances morphologiques et en améliorant l'alignement avec l'anglais.

Fournir un banc d'essai pour le BLI sur deux langues africaines peu dotées en utilisant des jeux de données authentiques, non simulés.

## 2 Travaux connexes

Harris (1954) théorise que les mots dans des contextes similaires ont souvent des significations similaires. En suivant cette intuition, Mikolov et al. (2013b) ont présenté une méthode, où un réseau de neurones feed-forward à une seule couche est utilisé pour prédire un mot donné son contexte, et les embeddings peuvent être extraits des poids de la couche cachée. Dans leurs expériences, ils ont constaté que ces embeddings capturent certaines informations sémantiques en calculant "Madrid" - "Espagne" + "France" et en extrayant le voisin le plus proche, ce qui donne "Paris".

Les expériences menées avec le coréen et le swahili, deux langues (très) agglutinantes, montrent une meilleure performance lorsque l'on utilise des embeddings sensibles aux syllabes (Shikali et al., 2019; Choi et al., 2017). Dans les deux cas, les chercheurs ont généré des vecteurs de syllabes entraînés en combinaison avec un réseau neuronal convolutif. Puisque ces approches nécessitent plus de ressources, nous nous sommes concentrés sur une alternative : les embeddings Byte-Pair, qui ont l'avantage de nécessiter une quantité moindre de ressources par rapport aux autres approches d'embedding d'unités sous-mot (Sennrich et al., 2016 ; Heinzerling et Strube, 2018). Il est basé sur l'encodage Byte-Pair (Gage, 1994), où un nouveau symbole remplace itérativement la paire de symboles la plus courante. Après encodage, les symboles doivent représenter les chaînes de caractères les plus courantes. L'entraînement des embeddings sur ces symboles permettra de refléter les sous-mots les plus fréquents dans l'espoir de correspondre à des morphèmes sémantiquement significatifs. En faisant varier le nombre d'opérations de fusion, les embeddings résultants peuvent être manipulés pour représenter des séquences de caractères plus courtes ou principalement de nombreux mots fréquemment rencontrés.

## 2.1 L'approche de Procruste

Mikolov et al. (2013a) ont présenté l’idée originale qui a mené plus tard à la méthode Procrustes après la découverte que les embeddings peuvent capturer des régularités linguistiques. Par conséquent, postuler une mise en correspondance de l'espace d'embedding source vers l'espace d'embedding cible semblait raisonnable. Concrètement, étant donné un ensemble de paires de mots et leurs plongements correspondants {x<sub>i</sub>, z<sub>i</sub>}<sub>i=0</sub><sup>n-1</sup> avec x<sub>i</sub>, z<sub>i</sub> ∈ ℝ<sup>d</sup>, le but est de trouver une matrice W ∈ ℝ<sup>d×d</sup> telle que Wx<sub>i</sub> soit une bonne approximation de z<sub>i</sub>. Cela peut être représenté comme le problème d'optimisation suivant:

p03-01.png

Figure 4 : Visualisation de l'approche Procrustes. Adapté de Marchisio et al. (2021)

p03-02.png

Restreindre W ∈ O(d) à être orthogonal et remplacer la norme euclidienne par la norme de Frobenius donne le problème de Procruste orthogonal, qui est exactement résolvable (Conneau et al., 2018). Après avoir trouvé une projection entre les espaces d'embedding, nous pouvons maintenant l'utiliser pour prédire les traductions. Dans l'article original, cela a été fait en extrayant les voisins les plus proches à l'aide de la métrique de similarité cosinus. Dans les espaces de dimension supérieure, on peut observer la formation de ce que l'on appelle des hubs et des anti-hubs. Ces hubs sont les voisins les plus proches de nombreux autres points avec une probabilité élevée, tandis que les anti-hubs ne sont pas les voisins les plus proches de tout autre point (Radovanović et al., 2010). Naturellement, cela cause des problèmes lors de l'extraction de candidats de traduction potentiels en utilisant une mesure standard de voisin le plus proche. Pour produire un appariement plus fiable, Conneau et al. (2018) introduisent la mesure de mise à l'échelle locale de similarité interdomaine, qui combat intuitivement le hubness en pénalisant les points avec des voisinages denses tout en augmentant les valeurs de similarité pour les anti-hubs.

L'hypothèse sous-jacente est que les espaces d'embedding sont « isomorphes », ce qui est compris comme étant « géométriquement similaires » dans ce contexte. Bien qu'il soit raisonnable pour les langues apparentées, des expériences ont montré qu'il est moins sensé dans les cas où la similarité linguistique diminue ou dans les cas de domaines variables des ensembles de données d'entraînement monolingues (Søgaard et al., 2018; Patra et al., 2019).

p03-03.png

Figure 5 : Visualisation de l'approche basée sur les graphes. Adapté de Marchisio et al. (2021)

## 2.2 L'approche basée sur les graphes

Pour tenter la BLI en utilisant l'appariement de graphes (Marchisio et al., 2022), on peut considérer les mots comme des nœuds dans des graphes monolingues, pondérés et non orientés G<sub>X</sub> = (V<sub>X</sub>, E<sub>X</sub>, w<sub>X</sub> ), G<sub>Z</sub> = (V<sub>Z</sub>, E<sub>Z</sub>, w<sub>Z</sub>). Les poids des arêtes sont calculés à l'aide de la métrique de similarité cosinus. L'idée fondamentale est que les relations entre les mots se reflètent dans la similitude des plongements correspondants, et que ces similitudes restent relativement cohérentes dans les différentes langues. Avec cette hypothèse, on peut essayer de trouver la permutation optimale π alignant π(V<sub>Z</sub>) avec V<sub>X</sub>, en minimisant le désaccord des arêtes.

Pour quantifier le désaccord des arêtes des deux graphes, il est intuitif de choisir une métrique similaire à:

p03-04.png

également connu sous le nom de norme de Frobenius. Le problème est NP-difficile, mais des approximations fonctionnelles sont disponibles. Pour une telle approximation, l'optimisation de l'équation 2 peut être tentée en utilisant une instance du problème de transport optimal (OT).

p03-05.png

avec U(r, c) le polytope de transport et une matrice de coût M ∈ ℝ<sup>n×n</sup>. Un algorithme performant pour résoudre le problème OT dans l'appariement de graphes, même dans les grands cas non isométriques, est l'algorithme Graph Matching via OptimAl Transport (GOAT) (Saad-Eldin et al., 2021).

La performance de cette approche et de la méthode de la matrice de traduction augmente avec le nombre de paires de traduction, appelées graines, qui sont transmises à l'algorithme. Des expériences avec différentes langues et un nombre variable d'amorces montrent que l'appariement de graphes surpasse la méthode du plus proche voisin dans la plupart des cas. La performance est encore plus robuste sur des langues dissemblables et une faible supervision (Marchisio et al., 2022).

## 2.3 Travaux antérieurs sur les langues bantoues

Nakashole (2019) tente le BLI pour les langues bantoues en exploitant les similitudes grammaticales. Pour une langue bantoue L<sub>1</sub> avec un petit dictionnaire bilingue, ils modifient le corpus d'une deuxième langue bantoue L<sub>2</sub> et fusionnent le corpus de L<sub>1</sub> avec le corpus modifié de L<sub>2</sub>. Ils essaient ensuite de trouver une matrice de projection qui fait correspondre les plongements anglais aux plongements lexicaux bantous combinés, comme introduit par Mikolov et al. (2013a), tout en ne nécessitant que le dictionnaire d'amorçage pour L<sub>1</sub>. Cette approche obtient des scores de précision à top-k (P@k) de 0,30, 0,56 et 0,58 pour k ∈ {1, 5, 10} respectivement pour L<sub>1</sub> et de 0,10, 0,18 et 0,20 pour L<sub>2</sub>.

## 2.4 Fiabilité de Google Translate

Peu de travaux sont disponibles sur la fiabilité actuelle de Google Translate pour les traductions de l'anglais au swahili et de l'anglais au zoulou. Pour le swahili, Okafor (2025) a signalé un potentiel d'amélioration significatif pour Google Translate dans la traduction de textes dans le domaine médical. Concrètement, AfromT (Iyamu, 2024), un cadre de traduction spécifique au domaine pour les langues africaines, améliore les performances sur les textes scientifiques et médicaux d'environ 19 % par rapport à Google Translate. Cependant, AfromT reste environ 25 % en dessous des performances des modèles comparables entraînés sur des langues à ressources abondantes. Une étude qualitative de Sangili (2024), basée sur un échantillon sélectionné au hasard, rapporte une performance « excellente » sur les lexèmes individuels, mais note une baisse marquée de la qualité de traduction pour les phrases à plusieurs mots et les usages figuratifs ; l'auteur ne rapporte pas une taille d'échantillon formelle pour cette affirmation.

Pour le zoulou, Khoboko et al. (2025) ont évalué Google Translate en utilisant les métriques BLEU (Papineni et al., 2002), G-Eval (Liu et al., 2023) et ChFr++ (Yu et al., 2021). Ils rapportent des scores de 5,93, 55,12 et 95,6 % respectivement. Le faible score pour BLEU, une métrique de chevauchement de n-grammes, indique un faible accord de surface avec les traductions de référence. G-Eval et ChFr++ tentent de capturer la préservation du sens à différentes échelles, suggérant que Google Translate préserve souvent la sémantique.

Pris ensemble, ces résultats suggèrent que Google Translate est suffisant pour générer l'ensemble limité de graines de mots communs requis dans nos expériences.

p04-01.png

Figure 6: Vue d'ensemble des quatre étapes élémentaires dans la création d'un dictionnaire en utilisant BLI.

## 3 Méthodologie

Le processus est divisé en quatre étapes : l'obtention des données, l'entraînement des embeddings, le BLI, et l'évaluation. La figure 6 donne un aperçu.

## 3.1 Acquisition de données

L'un des principaux critères pour une source de données potentielle dans le processus de sélection était sa disponibilité bilingue, puisque l'utilisation de deux corpus de domaines différents pouvait réduire drastiquement les performances (Søgaard et al., 2018). Les journaux d'un éditeur bilingue peuvent satisfaire cette contrainte. En utilisant la bibliothèque Fundus (Dallabetta et al., 2024), nous avons exploré Daily News et Habari Leo pour le swahili - anglais et Eyethu News (uniquement des articles en zoulou), Ilanga News et The Citizen pour le zoulou - anglais. Les textes en clair des articles sont combinés en un seul fichier, convertis en minuscules, débarrassés des caractères non-lettres, et tous les nombres sont remplacés par des zéros.

Ce processus génère un corpus swahili - anglais avec 194 605 et 589 460 phrases respectivement et un corpus zoulou - anglais avec 146 967 chacun. Nous traduisons également le corpus zoulou avec Google Translate, ce qui donne le corpus « traduit ».

Les algorithmes de Procrustes et de correspondance de graphes nécessitent tous deux des traductions initiales en entrée. Les 10 000 mots les plus fréquents de chaque corpus sont compilés sous forme de liste, traduits à l'aide de Google Translate et combinés en un dictionnaire unidirectionnel pour chaque paire de langues. Ce dictionnaire peut être utilisé comme graines d'entrée et pour l'évaluation automatique.

En principe, le recours à Google Translate ne limite pas l’applicabilité de cette approche à d’autres langues à faibles ressources, car elle ne nécessite qu’un petit nombre de graines pour obtenir des résultats compétitifs. Ces quantités peuvent être facilement obtenues auprès d'un seul locuteur natif ou d'un petit dictionnaire existant.

## 3.2 Embeddings

Un choix naturel pour un type de plongements sont les plongements de sous-mots, car intuitivement, ils ont le potentiel de mieux refléter les relations entre des mots comme andika (écrire) et andikia (écrire à) (Mpiranya, 2023). Pour ce travail, nous utilisons les embeddings Byte Pair (Sennrich et al., 2016), qui sont entraînés en utilisant les scripts d'entraînement fournis dans le dépôt GitHub correspondant à la publication (Heinzerling et Strube, 2018). Dans la première étape, le corpus est tokenisé et encodé en utilisant SentencePiece (Kudo et Richardson, 2018). Les embeddings sont ensuite entraînés sur les corpus encodés en utilisant GloVe (Pennington et al., 2014). Dans la dernière étape, les embeddings doivent être réorganisés dans le même ordre que dans le fichier de vocabulaire BPE généré lors de la phase de tokenisation.

Les deux approches nécessitent des plongements lexicaux. Un mot donné est encodé en utilisant le modèle BPE appris. Le plongement correspondant est calculé en calculant la moyenne arithmétique (pondérée) des plongements de sous-mots. Étant donné un mot w<sup>X</sup> avec une tokenisation (t<sub>1</sub>, · · · , t<sub>n</sub>). Soit τ<sub>i</sub> le plongement correspondant au token t<sub>i</sub>, alors les plongements lexicaux moyens sont calculés par :

p05-01.png

Les plongements moyens pondérés sont calculés en utilisant la longueur des tokens |t<sub>i</sub>| comme poids.

p05-02.png

## 3.3 Induction de lexique bilingue

En général, Marchisio et al. (2022) ont montré que les meilleurs résultats sont obtenus en utilisant une combinaison de Procrustes et d'appariement de graphes. Le choix du bon algorithme pour commencer dépend fortement du nombre d'amorces utilisées. Compte tenu de la quantité modérée de graines disponibles, commencer par la correspondance graphique s'est avéré être le meilleur choix, c'est pourquoi l'introduction suivante suivra cet ordre.

p05-03.png

Figure 7 : Aperçu de la configuration expérimentale de la combinaison de systèmes. Adapté de Marchisio et coll. (2022)

D'abord, l'appariement de graphes est effectué dans les directions avant et arrière. Pour chaque direction, une application hypothétique h<sub>i</sub> : {1, n} → {1, n}, i ∈ {f, b} est renvoyée. Les indices f, b représentent l'avant et l'arrière, respectivement. Les ensembles d'hypothèses pour chaque direction peuvent alors être définis comme H<sub>f</sub> = {(a, b)|h<sub>f</sub>(a) = b} et H<sub>b</sub> = {(a, b)|h<sub>b</sub>(b) = a}.

L'intersection H = H<sub>f</sub> ∩ H<sub>b</sub> est utilisée comme entrée pour Procrustes.

De même, le problème de Procrustes est résolu dans les deux sens en utilisant les amorces de référence (gold) et les hypothèses de l'approche d'appariement de graphes. Les hypothèses sont extraites en utilisant les 1 plus proches voisins. Au lieu de la métrique cosinus couramment utilisée, nous utiliserons Cross-Domain Similarity Local Scaling (Conneau et al., 2018) car elle est plus résistante au hubness. Plusieurs itérations de Procruste sont effectuées au total, les intersections des hypothèses avant et arrière de la ronde précédente étant utilisées comme graines supplémentaires. Après cinq itérations, l'intersection de l'hypothèse est transmise à l'algorithme d'appariement de graphes.

Après 20 itérations, H<sub>f</sub> est retourné comme hypothèse finale et peut être utilisé pour générer le dictionnaire.

## 4 Résultats

L'objectif de l'expérience était de créer un dictionnaire pour les 3000 mots les plus fréquents dans les corpus anglais et bantou, en supposant que les occurrences d'un mot et sa traduction sont d'une ampleur similaire. La plupart des paramètres pertinents pour les processus d'appariement de graphes ou de Procrustes ont été utilisés comme dans l'article original. Pour optimiser le dictionnaire final, nous avons effectué une recherche de paramètres sur plusieurs paramètres : (1) les opérations de fusion lors de l'apprentissage des Byte Pair Embeddings (10 000, 20 000, 50 000), (2) le calcul des embeddings de mots en utilisant la moyenne ou la moyenne pondérée, (3) le nombre de graines (50, 75, 100), et (4) la fin avec Procrustes ou l'appariement de graphes.

p06-01.png

Tableau 1 : Nombre de graines disponibles par expérience. Zulu (t) indique le zoulou avec le corpus traduit.

L'expérience a été exécutée 10 fois pour chaque combinaison de paramètres sur une entrée de graine randomisée. Le générateur de nombres pseudo-aléatoires a été ensemencé avec la même valeur pour chaque itération dans toutes les expériences. L'évaluation a été réalisée en utilisant les graines non utilisées. Un aperçu des graines disponibles au total pour les tests et la supervision est disponible dans le Tableau 1. Les implémentations de Marchisio et al. (2022) ont servi de base à nos expériences. Le code peut être trouvé sur GitHub.

## 4.1 BLI pour les langues bantoues

Les tableaux 2 et 3 contiennent les combinaisons de paramètres donnant le score moyen le plus élevé pour chaque type de plongement et chaque expérience avec un petit corpus. On observe que dans notre régime de nombre de graines, les meilleurs résultats sont obtenus avec le nombre de graines le plus élevé et en terminant par Procrustes. Une constatation qui coïncide avec les résultats de Marchisio et al. (2022).

La taille optimale du vocabulaire semble dépendre de la langue, avec 50 000 pour le swahili et 20 000 pour le zoulou. De même, les types de plongement optimaux dépendent de la langue. Bien que les embeddings Byte Pair pondérés surpassent les embeddings Byte Pair moyens, les plongements lexicaux de base fournissent toujours de meilleurs résultats pour le swahili. Enfin, les performances pour le zoulou sont considérablement améliorées en remplaçant le corpus collecté (crawlé) sur le web par le corpus traduit.

## 4.2 Isomorphisme des espaces de plongement

Un autre facteur qui aide à comprendre les différences de performance est le degré d'isomorphisme des deux espaces d'embedding (Marchisio et al., 2022). En utilisant les implémentations de Vulić et al. (2020), nous calculons la distance de Gromov-Hausdorff (GH) et les similitudes de vecteur propre laplacien (EVS) pour des espaces de plongement sélectionnés. Similaires au processus de BLI, les mesures de similarité sont calculées en utilisant les plongements des 3000 mots les plus fréquents de chaque langue, en utilisant la combinaison de paramètres la plus performante pour chaque expérience (voir les tableaux 2 et 3).

p06-02.png

Tableau 4 : Similarités de vecteurs propres et distances de Gromov-Hausdorff (GH) pour des paires de langues sélectionnées

## 5 Discussion

En moyenne, avec 51,84 % pour la meilleure combinaison de paramètres, cette approche est très réussie pour le swahili, donnant de meilleurs résultats que certains résultats pour des paires de langues éloignées dans l'article original de Marchisio et al. (2022). Pourtant, nos scores ne sont pas directement comparables aux leurs en raison du corpus d'apprentissage plus grand et de la taille du dictionnaire créé plus grande dans les expériences originales. Néanmoins, ils fournissent un point de référence adéquat et démontrent une application réussie de cette approche pour une langue africaine.

Les performances sont significativement moins bonnes pour le zoulou, avec une moyenne de 2,37 % pour la meilleure combinaison de paramètres avec le corpus collecté sur le web. La précision peut être améliorée en remplaçant le corpus anglais extrait par le corpus anglais traduit, avec une moyenne de 23,35 %, montrant que le BLI peut également être appliqué avec succès au zoulou. Bien qu'il reste peu clair, pourquoi les performances varient si fortement. Un indice en est les faibles distances GH et EVS pour le swahili, qui sont corrélées avec une performance plus forte en BLI (Marchisio et al., 2022). Par conséquent, on s'attendrait à ce que le corpus extrait pour le zoulou fonctionne mieux que le corpus traduit, ce qui contredit nos observations. Cet écart suggère que les distances de GH et d'EVS seules sont insuffisantes pour expliquer les différences de performance observées, et que des facteurs supplémentaires, tels que la qualité de corpus ou l'inadéquation de domaine, peuvent également être pertinents.

Pour les deux expériences zoulou, un facteur supplémentaire peut être une sensibilité à des domaines variables. Les corpus en swahili ont été extraits d'un éditeur bilingue, publiant principalement des articles similaires en swahili dans Habari Leo et en anglais dans Daily News. En l'absence d'un tel éditeur pour le zoulou, nous avons eu recours à l'exploration des éditeurs connexes, qui ne montrent probablement pas un tel chevauchement. La traduction ultérieure a alors effectivement généré un corpus parallèle, améliorant les performances. Il reste flou pourquoi le corpus traduit pour le zoulou fonctionne également significativement moins bien que le swahili.

p07-01.png

Tableau 2 : BLI pour le swahili, montrant le meilleur score moyen par expérience et type de plongement. Toutes les expériences ont obtenu les meilleurs résultats avec 100 amorces et se terminant par Procrustes.

Il semble également être bénéfique d'utiliser des embeddings sous-mot pour les langues bantoues. Dans le cas du zoulou, il surpasse les embeddings de mots classiques tout en obtenant des résultats compétitifs en swahili. De plus, les expériences semblent confirmer l'intuition selon laquelle les tokens plus longs devraient avoir plus de poids, les embeddings pondérés obtenant systématiquement de meilleurs scores que les embeddings moyens.

## Limites

Les expériences n'ont été réalisées que sur deux représentants de la famille de langues bantoues, qui sont relativement bien dotées en ressources, puisqu'elles disposent de journaux en ligne et sont également prises en charge par Google Translate. Répéter les expériences avec plus de langues peut fournir un aperçu des causes de la performance variable. De plus, les expériences ont été réalisées avec 3000 embeddings, alors que Marchisio et al. (2022) travaillent avec 200 000, et il reste à déterminer comment cette approche se comporte à plus grande échelle dans le contexte bantou.

Les travaux antérieurs suggèrent (voir section 2.4) que la qualité de la traduction est suffisante, surtout pour les mots individuels, mais aucune analyse quantitative de la qualité des graines générées n'a été effectuée, ce qui permettrait d'avoir une plus grande confiance dans les résultats.

Enfin, les bons résultats obtenus pour le zoulou l'ont été à l'aide d'un corpus anglais généré en traduisant le corpus zoulou, ce qui crée de fait un corpus parallèle, une situation qui n'est pas réaliste pour une langue peu dotée arbitraire.

p07-02.png

Tableau 3 : BLI pour le zoulou, montrant le meilleur score moyen par expérience et type de plongement. Toutes les expériences ont obtenu les meilleurs résultats avec 100 amorces et en se terminant par Procrustes.

## Notes

1 https://dailynews.co.tz

2 https://habarileo.co.tz

3 https://eyethunews.co.za

4 https://ilanganews.co.za

5 https://citizen.co.za

6 https://github.com/bheinzerling/bpemb

7 https://github.com/addie9800/bantu-bli

## Références

Kowshik Bhowmik and Anca Ralescu. 2023. Bridging the resource gap in cross-lingual embedding space. In Modelling and Development of Intelligent Systems, pages 122-135, Cham. Springer Nature Switzerland.

Sanghyuk Choi, Taeuk Kim, Jinseok Seol, and Sanggoo Lee. 2017. A syllable-based technique for word embeddings of Korean words. In Proceedings of the First Workshop on Sub-word and Character Level Models in NLP, pages 36-40, Copenhagen, Denmark. Association for Computational Linguistics.

Alexis Conneau, Guillaume Lample, Marc'Aurelio Ranzato, Ludovic Denoyer, and Hervé Jégou. 2018. Word translation without parallel data. Preprint, arXiv:1710.04087.

Max Dallabetta, Conrad Dobberstein, Adrian Breiding, and Alan Akbik. 2024. Fundus: A simple-to-use news scraper optimized for high quality extractions. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 3: System Demonstrations), pages 305-314, Bangkok, Thailand. Association for Computational Linguistics.

Encyclopaedia Britannica Editors. 2025. Swahili language. Accessed 19 December 2025.

Philip Gage. 1994. A new algorithm for data compression. C Users J., 12(2):23-38.

Zellig S. Harris. 1954. Distributional structure. WORD, 10(2-3):146-162.

Benjamin Heinzerling and Michael Strube. 2018. BPEmb: Tokenization-free pre-trained sub-word embeddings in 275 languages. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Ann Irvine and Chris Callison-Burch. 2017. A comprehensive analysis of bilingual lexicon induction. Computational Linguistics, 43(2):273-310.

Raphael Iyamu. 2024. Machine translation and nlp tools: Developing and refining language technologies for african languages. International Journal For Multidisciplinary Research.

Pitso Walter Khoboko, Vukosi Marivate, and Joseph Sefara. 2025. Optimizing translation for low-resource languages: Efficient fine-tuning with custom prompt engineering in large language models. Machine Learning with Applications, 20:100649.

Taku Kudo and John Richardson. 2018. SentencePiece: A simple and language independent sub-word tokenizer and detokenizer for neural text processing. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 66-71, Brussels, Belgium. Association for Computational Linguistics.

Yang Liu, Dan Iter, Yichong Xu, Shuohang Wang, Ruochen Xu, and Chenguang Zhu. 2023. G-eval: NLG evaluation using gpt-4 with better human alignment. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 2511-2522, Singapore. Association for Computational Linguistics.

Kelly Marchisio, Youngser Park, Ali Saad-Eldin, Anton Alyakin, Kevin Duh, Carey Priebe, and Philipp Koehn. 2021. An analysis of Euclidean vs. graph-based framing for bilingual lexicon induction from word embedding spaces. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 738-749, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Kelly Marchisio, Ali Saad-Eldin, Kevin Duh, Carey Priebe, and Philipp Koehn. 2022. Bilingual lexicon induction for low-resource languages using graph matching via optimal transport. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 2545-2561, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Tomas Mikolov, Quoc V. Le, and Ilya Sutskever. 2013a. Exploiting similarities among languages for machine translation. Preprint, arXiv:1309.4168.

Tomas Mikolov, Ilya Sutskever, Kai Chen, Greg Corrado, and Jeffrey Dean. 2013b. Distributed representations of words and phrases and their compositionality. Preprint, arXiv:1310.4546.

Ferdinand Mpiranya. 2023. English-Swahili Swahili-English Immersive Dictionary, 1 edition. Routledge.

Ndapa Nakashole. 2019. Bilingual dictionary induction for bantu languages. Preprint, arXiv:1811.07080.

Ugochi Okafor. 2025. Multilingual NLP for African healthcare: Bias, translation, and explainability challenges. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 221-229, Vienna, Austria. Association for Computational Linguistics.

Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting of the Association for Computational Linguistics, pages 311-318.

Barun Patra, Joel Ruben Antony Moniz, Sarthak Garg, Matthew R Gormley, and Graham Neubig. 2019. BLISS in non-isometric embedding spaces.

Jeffrey Pennington, Richard Socher, and Christopher D. Manning. 2014. Glove: Global vectors for word representation. In Empirical Methods in Natural Language Processing (EMNLP), pages 1532-1543.

Miloš Radovanović, Alexandros Nanopoulos, and Mirjana Ivanović;. 2010. Hubs in space: Popular nearest neighbors in high-dimensional data. Journal of Machine Learning Research, 11(86):2487-2531.

Ali Saad-Eldin, Benjamin D. Pedigo, Carey E. Priebe, and Joshua T. Vogelstein. 2021. Graph matching via optimal transport. Preprint, arXiv:2111.05366.

Nabeta K. N. Sangili. 2024. Digitising kiswahili for translation economy. Journal of Kiswahili and Other African Languages, 2(2):44-51.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016. Neural machine translation of rare words with sub-word units. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1715-1725, Berlin, Germany. Association for Computational Linguistics.

Casper S. Shikali, Zhou Sijie, Liu Qihe, and Refuoe Mokhosi. 2019. Better word representation vectors using syllabic alphabet: A case study of swahili. Applied Sciences, 9(18).

Anders Søgaard, Sebastian Ruder, and Ivan Vulić. 2018. On the limitations of unsupervised bilingual dictionary induction. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 778-788, Melbourne, Australia. Association for Computational Linguistics.

Ivan Vulić, Sebastian Ruder, and Anders Søgaard. 2020. Are all good word vector spaces isomorphic? In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing (EMNLP).

Xinyi Wang, Sebastian Ruder, and Graham Neubig. 2022. Expanding pre-trained models to thousands more languages via lexicon-based adaptation. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 863-877, Dublin, Ireland. Association for Computational Linguistics.

Yue Yu, Simiao Zuo, Haoming Jiang, Wendi Ren, Tuo Zhao, and Chao Zhang. 2021. Fine-tuning pre-trained language model with weak supervision: A contrastive-regularized self-training approach. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 1063-1077.

## A Résultats de la recherche de paramètres

Les tableaux 5, 6 et 7 montrent les résultats de la recherche hyperparamétrique sur tous les paramètres : type de plongement, taille du vocabulaire, nombre d'amorces, terminer ou non par Procrustes (P-End) pour le swahili, le zoulou et le zoulou avec le corpus traduit.

p09-01.png

Tableau 5 : Résultats de la recherche de paramètres à l’aide du corpus swahili

p10-01.png

Tableau 6 : Résultats de la recherche de paramètres utilisant le corpus zoulou collecté

p10-02.png

Tableau 7 : Résultats de la recherche de paramètres utilisant le corpus zoulou traduit
