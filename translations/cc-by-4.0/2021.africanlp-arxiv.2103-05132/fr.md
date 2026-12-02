> Machine translation (fr) of "AfriVEC: Word Embedding Models for African Languages. Case Study of Fon and Nobiin" by Bonaventure F. P. Dossou, Mohammed Sabry, https://arxiv.org/abs/2103.05132, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriVEC : Modèles d'Embedding de Mots pour les Langues Africaines. Étude de Cas du Fon et du Nobiin

Bonaventure F. P. Dossou, Mohammed Sabry

**Affiliations**  
Bonaventure F. P. Dossou  
Jacobs University Bremen  
Mohammed Sabry  
University of Khartoum  
  


## Résumé

De Word2Vec à GloVe, les modèles de plongement lexical ont joué un rôle clé dans les résultats actuels de l'état de l'art obtenus en traitement automatique des langues. Conçus pour donner des représentations vectorielles significatives et uniques de mots et d'entités, ces modèles ont prouvé qu'ils pouvaient extraire efficacement des similarités et établir des relations reflétant le sens sémantique et contextuel entre les mots et les entités. Les langues africaines, représentant plus de 31 % des langues parlées dans le monde, ont récemment fait l'objet de nombreuses recherches. Cependant, à notre connaissance, il existe actuellement très peu, voire aucun, modèle de plongement lexical pour les mots et entités de ces langues, et aucun pour les langues étudiées dans cet article. Après avoir décrit les fonctionnalités Glove, Word2Vec et Poincaré, nous construisons des modèles Word2Vec et Poincaré pour Fon et Nobiin, qui montrent des résultats prometteurs. Nous testons l'applicabilité de l'apprentissage par transfert entre ces modèles comme point de repère pour les langues africaines afin de s'impliquer conjointement dans l'atténuation de la rareté de leurs ressources, et nous tentons de fournir des interprétations linguistiques et sociales de nos résultats. Notre principale contribution est de susciter un intérêt accru pour la création de modèles de plongement lexical propres aux langues africaines, prêts à l'emploi, et qui peuvent améliorer de manière significative les performances des tâches en aval du traitement automatique des langues sur celles-ci. Le dépôt officiel et l’implémentation se trouvent à: https://github.com/bonaventuredossou/afrivec

## 1 Introduction

Les modèles de plongement lexical sont très utiles dans les tâches en aval du traitement automatique des langues et ont vu leur usage modernisé avec des paradigmes d'apprentissage tels que l'apprentissage zero-shot (Xian et al., 2017), abordant les problèmes de représentation des étiquettes dans les tâches de classification d'images et de textes (Norouzi et al., 2014; Sappadla et al., 2016). Cela rend très important de considérer, pour la recherche scientifique sur les langues africaines, leurs ressources de données rares. Tout au long de cet article, notre contribution principale est de fournir des lignes directrices de standardisation et d'évaluation pour toute recherche dans ce domaine, grâce à nos méthodes et expériences.

Fon, et Nobiin sont les deux langues autochtones africaines (AL) choisies pour cette étude. Fon est une langue maternelle de la République du Bénin, parlée en moyenne par plus de 2,2 millions de personnes au Bénin, au Nigeria et au Togo. Nobiin est originaire du nord du Soudan et du sud de l'Egypte, parlé en moyenne par un million de personnes. Les deux langues couvrent une large gamme différentielle de cultures, car les locuteurs sont originaires d'Afrique de l'Ouest et d'Afrique du Nord.

L'alphabet fon est basé sur l'alphabet latin, avec l'ajout des lettres ɔ, ɗ, ɛ, et des digraphes gb, hw, kp, ny, et xw. Il y a 10 phonèmes voyelles en Fon : 6 dits fermés [i, u, ĩ, ũ], et 4 dits ouverts [(ɛ, ɔ, a, ã]. Il y a 22 consonnes (m, b, n, ɗ, p, t, d, c, j, k, g, kp, gb, f, v, s, z, x, h, xw, hw, w).

L'alphabet nobiin est principalement basé sur l'alphabet grec avec quelques caractères méroïtiques, mais dans la plupart des ressources et l'usage moderne de la langue, il utilise le schéma suivant de 28 lettres: il y a 10 voyelles: 5 sont ouvertes: (a, e, i, o, u) et 5 sont fermées: (â, ê, î, ô, û). Il y a 18 consonnes : (b, d, f, g, h, j, k, m, n, r, s, t, w, y, sh, ch, gn, ġ).

La modélisation par Word Embedding (WE) est une approche qui fournit une représentation vectorielle dense des mots et capture quelque chose de leur sens. L'objectif des méthodes d'embedding est d'organiser des objets symboliques (mots, entités, concepts, etc.) de manière à ce que leurs similarités dans l'espace d'embedding reflètent leurs similarités sémantiques ou fonctionnelles. Les modèles WEs sont des améliorations de la modélisation naïve du sac de mots (BOW) qui repose sur des statistiques telles que le nombre de mots et les fréquences pour créer de grands vecteurs épars, décrivant les documents mais pas la signification des mots.

Les WE travaillent en utilisant un algorithme pour entraîner un ensemble de vecteurs denses et à valeur continue de longueur fixe basés sur un grand corpus de texte. Chaque mot est représenté par un point dans l'espace de plongement et ces points sont appris et déplacés en fonction des mots qui entourent le mot cible. Leur utilisation massive dans les représentations de texte est l'une des méthodes clés qui ont conduit à des performances révolutionnaires dans de nombreux domaines du traitement du langage naturel comme la traduction automatique et la reconnaissance d'entités nommées, pour n'en citer que quelques-unes. Les WE les plus célèbres sont GloVe (Pennington et al., 2014), Word2Vec (Mikolov et al., 2013) et Poincaré Embeddings (Nickel et Kiela, 2017).

De plus, nous aimerions également souligner les embeddings BERT (Devlin et al., 2018) issus des Transformers, qui sont omniprésents de nos jours dans le traitement automatique du langage naturel, et ont amélioré les performances des systèmes. Cependant, les architectures basées sur les transformeurs nécessitent beaucoup de puissance de calcul et de données, et à ce titre elles peuvent ne pas convenir aux petits jeux de données (ce qui est le cas dans l'article actuel) ou aux chercheurs qui n'ont pas accès aux GPUs, alors que Word2vec, Poincaré et Glove ne sont pas coûteux en calcul.

## 2 Plongements lexicaux : travaux connexes

## 2.1 GloVe

GloVe, ou Global Vectors for Word Representation, est une approche pour capturer le sens d'un plongement lexical par rapport au corpus (ensemble de documents — un document est une phrase). Le modèle GloVe s'entraîne sur les cooccurrences globales des mots et fait un usage suffisant des statistiques en minimisant l'erreur des moindres carrés. Cela produit un espace vectoriel de mots avec une sous-structure significative, qui préserve suffisamment les similitudes des mots avec la distance vectorielle. La probabilité qu'un mot à un indice t donné se produise dans le contexte d'un mot t est définie comme suit :

p02-01.png

où A est la matrice de co-occurrence des mots. Chaque entrée de A est le nombre de fois où le mot t′ apparaît dans le contexte du mot t. La fonction F, qui encode les informations sur le ratio de co-occurrence entre deux vecteurs, est définie comme :

p02-02.png

où v<sub>t</sub>, vt′ sont des vecteurs de mots avec les indices t et t′ , et v̂k un vecteur de contexte avec l'index k. Les arguments de gauche de F sont des vecteurs et le côté droit est un scalaire. Puisque F pourrait être considéré comme une fonction paramétrée compliquée comme un réseau neuronal par exemple, cela obscurcirait la structure linéaire que nous essayons de capturer. Pour éviter ce problème, nous pouvons d'abord prendre le produit scalaire des arguments, empêchant F de mélanger les dimensions vectorielles de manière indésirable. L'équation (2) devient alors:

p02-03.png

Puisque dans la matrice de co-occurrence mot-mot, la distinction entre les mots de contexte et les mots standards est arbitraire, les rapports de probabilités sont remplacés et l'équation (3) devient :

p02-04.png

Dans l'article original, Pennington et al. (2014) ont établi l'équation (5) et l'ont résolue pour F étant la fonction exponentielle :

p02-05.png

La solution finale de l'équation (5) est :

p02-06.png

où b<sub>t</sub> et b̂k sont les biais respectifs pour v<sub>t</sub> et v̂k, ajoutés pour rétablir la symétrie.

Enfin la fonction de perte à minimiser est donc une fonction de régression linéaire définie comme:

p02-07.png

avec V étant la taille du vocabulaire des WE. f(A<sub>tt</sub>′) est une fonction de pondération prédéfinie, qui doit être continue, non décroissante et relativement petite pour de grandes valeurs de l'argument. Évidemment, il y a une infinité de fonctions qui pourraient être construites pour satisfaire ces critères. Les auteurs Pennington et al. (2014) ont utilisé la fonction f définie comme :

p02-08.png

## 2.2 Word2Vec

Il existe 3 types différents d'apprentissage des paramètres Word2Vec, et tous sont basés sur des modèles de réseau neuronal (Mikolov et al., 2013).

## 2.2.1 Contexte d'un seul mot

Cette approche est connue sous le nom de Continuous Bag-Of-Word (CBOW). L'idée principale est la considération d'un seul mot par contexte, c'est-à-dire que nous devons prédire un mot donné uniquement un mot. L'entrée du réseau de neurones dans ce contexte est un vecteur encodé en one-hot de taille (V,) suivi d'une couche cachée de taille N avec une matrice de poids de couche cachée d'entrée W de taille V×N, et une matrice de poids de couche de sortie W' de taille N×V, avec une fonction d'activation softmax. L'objectif ici est de calculer comme probabilité, la représentation vectorielle du mot avec indice i:

p03-01.png

Soit a notre vecteur d'entrée rempli de zéros, et un seul 1 à la position t. Le vecteur caché h est calculé avec la formule ci-dessous :

p03-02.png

où z est le vecteur de sortie du mot w. Nous pouvons considérer h comme le «vecteur d'entrée» du mot a. A l'étape suivante, on prend le vecteur h et on applique une multiplication matricielle similaire à la précédente:

p03-03.png

où z′ est le vecteur de sortie du mot w<sub>j</sub> avec. Cette multiplication est effectuée pour chaque entrée o avec l'index j. L'activation softmax est définie comme suit :

p03-04.png

## 2.2.2 Contexte multi-mots

Le concept de contexte multi-mots est très similaire au concept de CBOW. La seule différence est que nous voulons capturer la relation entre notre mot cible et les autres mots du corpus. La distribution de probabilité est alors définie comme :

p03-05.png

obtenu en changeant la fonction de couche cachée en:

p03-06.png

La fonction d'optimisation devient alors:

p03-07.png

## 2.2.3 Modèle Skip-Gram

Le concept de modèle Skip-Gram est opposé au modèle multi-mots: la tâche consiste à prédire les mots de contexte c ayant un mot cible en entrée. Le processus de Skip-Gram est la procédure inverse du contexte Multi-Mots (Mikolov et al., 2013). La fonction d'optimisation est alors définie comme suit:

p03-08.png

-c et c sont les limites de la fenêtre de contexte et w<sub>t</sub> est un mot à l'index t. T est le nombre total de mots dans le vocabulaire. Le vecteur caché h est calculé de la même manière que dans le cas de CBOW et du contexte multi-mots. La couche de sortie est calculée avec :

p03-09.png

et la fonction d'activation est définie comme suit :

p03-10.png

## 2.3 Plongements de Poincaré

Le concept des Poincaré Embeddings utilise la géométrie hyperbolique pour capturer les complexités hiérarchiques (Ravasz et Barabási, 2003) et les propriétés des mots qui ne peuvent pas être capturées directement dans l'espace euclidien. Il est nécessaire d'utiliser ce type de géométrie avec la boule de Poincaré pour capturer le fait que la distance de la racine de l'arbre à ses feuilles croît de façon exponentielle avec chaque nouvel enfant, et la géométrie hyperbolique est capable de représenter cette propriété. La géométrie hyperbolique étudie les espaces non euclidiens de courbure négative constante. Ses 2 axiomes et théorèmes principaux sont :

∀ ligne a et ∀ point p ̸∈ a, il existe au moins deux parallèles distinctes passant par p.

Tous les triangles ont des angles dont la somme est inférieure à 180 degrés.

Pour l'espace hyperbolique à 2 dimensions, l'aire s et la longueur l d'un cercle croissent exponentiellement. Ils sont définis avec les formules suivantes:

p03-11.png

où r désigne le rayon. La boule de Poincaré est définie alors comme:

p03-12.png

La mesure de la distance entre 2 WEs t et t′ est définie comme suit:

p03-13.png

Nickel et Kiela (2017) ont soutenu que cette mesure permet non seulement de saisir efficacement la similitude entre les deux WE mais aussi de préserver leur hiérarchie (à travers leur norme).

Travaux pertinents sur les plongements lexicaux dans les langues africaines : À cet égard, très peu d'explorations ont été faites, à notre connaissance. Cependant, il convient de mentionner le travail d'Alabi et al. (2019) qui a introduit des plongements massifs et curatifs pour le yoruba et le twi, deux autres langues africaines peu dotées en ressources. Les plongements lexicaux contextuels obtenus ont été utilisés pour évaluer BERT multilingue sur une tâche de reconnaissance d'entités nommées. Alternativement, van der Westhuizen et Niesler (2017), bien que sur un très petit corpus de texte web anglais monolingue, ont exploré l'utilisation des plongements lexicaux dans la synthèse de bigrammes en alternance codique isiZulu vers l'anglais utilisés pour augmenter les données d'entraînement de modèles de langage parcimonieux.

## 3 Création de notre plongement lexical : étude de cas des langues fon et nobiin

## 3.1 Contextualisation

Une recherche dans le modèle word2vec de Google peut nous permettre de définir la reine comme suit : reine = (roi − homme) + femme. Femme et Homme sont des genres, tandis que reine et roi pourraient être désignés comme des titres. Cependant, cette équation, donne une représentation significative et unique au mot reine, et ses similitudes avec les mots roi, homme et femme.

Dans le contexte des ALs, à notre connaissance, il n'existe pas de tels modèles capables de capturer les relations de haut niveau entre les mots et les entités. Alabi et al. (2019) ont également souligné la difficulté de l'évaluation sur les langues peu dotées en ressources, de plusieurs architectures capables d'apprendre des représentations sémantiques à partir de données non annotées, plus adaptées aux langues bien dotées en ressources, qui disposent d'une multitude de tâches et de jeux de test pour évaluer.

En général, ce manque de recherche est couplé à la rareté des données et à la richesse morphologique des AL. De nombreuses études, dont (Orife, 2018 ; Dossou et Emezue, 2020), concernant la manière de traiter les données textuelles des langues africaines, ont montré l'importance des diacritiques dans la tâche difficile de création de systèmes de traduction automatique neuronale efficaces et robustes, ainsi que d'outils de traitement automatique des langues (TAL) pour les AL. Par conséquent, lors du prétraitement des données utilisées pour cette étude, nous nous sommes assurés de conserver les mots diacritiques, afin de ne perdre aucune information significative.

Nous visons à étudier les possibilités de création de modèles de plongement lexical appropriés pour de meilleures représentations significatives des mots et entités des AL ; des modèles qui pourraient capturer la relation exclusive entre les mots de la même langue. De plus, les résultats de notre travail pourraient être un effort pour créer ou améliorer les modèles de reconnaissance d'entités nommées (NER) pour les AL. Pour chacune des langues sélectionnées (Fon et Nobiin), nous avons essayé ce qui suit :

p04-01.png

Figure 1 : Visualisation de l'espace de plongement Word2Vec Fon

créer un modèle de plongement word2vec, et tester sa capacité à établir des relations ou des similarités entre les mots.

construire un modèle Poincaré WE et l'utiliser pour prédire les types d'entités.

Pour promouvoir la reproductibilité, ainsi que les améliorations et l'utilisation de nos résultats dans les tâches de TAL sur les ALs. Les ensembles de données et le code source des modèles seront ouverts, et les contributions sont les bienvenues.

## 3.2 Modèles de plongement Word2Vec pour le fon et le nobiin

Pour étudier dans quelle mesure une architecture de modèle Word2Vec pouvait fournir des représentations vectorielles des mots de notre jeu de données, ainsi qu'établir la relation entre eux, nous avons créé un modèle de plongement Word2Vec de base en utilisant la bibliothèque gensim. Dans notre contexte, nous avons utilisé le CBOW comme algorithme d'entraînement, qui est un modèle de langage de réseau de neurones feed-forward, où la couche cachée non linéaire est supprimée et la couche de projection est partagée pour tous les mots. Cela garantit que les représentations distribuées en continu des mots dans leurs contextes respectifs sont utilisées.

## 3.2.1 Word2Vec pour Fon

Pour Fon, comme point de départ, nous avons choisi de nous concentrer sur le domaine familial (contexte) où les mots sont papa, maman, sœur, frère, fils, fille. À partir de l’ensemble de données parallèles FFR (Dossou et Emezue, 2020 ; Dossou et al., 2021), nous avons filtré, extrait et nettoyé manuellement les phrases Fon contenant les mots-clés mentionnés ci-dessus. L'ensemble de données résultant contient 739 phrases, avec une moyenne de 8 mots par phrase. Les paramètres suivants ont été utilisés pour créer et entraîner le modèle Word2Vec pour Fon :

p05-01.png

Figure 2 : Visualisation de l'espace de plongement Word2Vec du nobiin

size: le nombre de dimensions du plongement, fixé à 100.

min_count: le nombre minimum de mots à prendre en compte lors de l'entraînement du modèle, fixé à 5.

α : le taux d'apprentissage réglé à 0,5.

window: la distance maximale entre un mot cible et les mots autour du mot cible, définie à 5.

workers: le nombre de threads à utiliser pendant l'entraînement, défini à 3.

sg: l'algorithme d'entraînement; 0 pour CBOW.

Le pipeline de code source a été inspiré du «Chapitre 11: The Word Embedding Model» de (Brownlee, 2017).

Figure 1 montre la visualisation de l'espace de plongement lexical du fon. Nous pouvons voir que des mots comme tɔ (père) se regroupent près de fofó (grand frère). Nous pouvons également voir que le mot fofó (grand frère) se regroupe près de sunnu (garçon, homme), tandis que le mot yɔnnúvi (fille, petite fille) se regroupe près de nɔ (mère). Nous avons utilisé le word2vec fon pour obtenir les mots les plus similaires étant donné des références positives (voir Tableau 1).

Une limitation du Word2Vec est sa restriction au vocabulaire des corpus d'entrée. Cela rend le modèle, dans le cas de très petits corpus, très sensible aux mots hors vocabulaire, car des représentations similaires ne peuvent pas être trouvées ou dérivées.

p05-03.png

Figure 3: Graphique de la hiérarchie de Fon Poincaré avec une courbure négative constante c = 10

p05-04.png

Figure 4: Graphique de la hiérarchie de Fon Poincare avec une courbure négative constante c = 15

Cependant, ces exemples montrent que le modèle est capable de corréler les mots entre eux en tenant compte de leurs contextes. Cela prouve le concept et l'importance de la construction de modèles de plongements de mots pour les mots et entités des ALs, qui pourraient faciliter les tâches de TAL sur ceux-ci.

## 3.2.2 Word2Vec pour Nobiin

Pour le Nobiin, nous nous concentrons sur le contexte du mode de vie quotidien des membres de la famille, ce qui reflète dans une certaine mesure la culture des zones géographiques de cette langue. Notre ensemble de données contient près de 40 phrases, avec 7 à 50 mots par phrase, reflétant les contextes de mode de vie quotidien des Nobiens. Nous utilisons word2Vec avec les hyperparamètres suivants :

p06-01.png

Tableau 1 : Exemples de représentations les plus similaires dans l'espace de plongement word2vec Fon, données en entrée, références positives.

size: le nombre de dimensions du plongement, fixé à 200.

min_count: le nombre minimum de mots à prendre en compte lors de l'entraînement du modèle, fixé à 1.

α : taux d'apprentissage fixé à 0,025.

window: la distance maximale entre un mot cible et les mots autour du mot cible, définie à 15.

workers: le nombre de threads à utiliser pendant l'entraînement, défini à 3.

sg: l'algorithme d'entraînement; 0 pour CBOW.

La figure 2 montre comment le modèle représente les relations entre différents mots ainsi que leurs contextes. Comme nous pouvons le voir, les mots (abô, anên, annenga, annessi) qui sont respectivement définis comme (père, mère, frère, sœur) sont regroupés les uns près des autres avec les mots (Hassan, Umar, Nabra, Munâ) qui sont aussi des noms personnels. Nous constatons également que des mots comme (shây, fatûr) traduits respectivement par (thé, petit-déjeuner) sont très proches les uns des autres, et des mots comme (tâjir, girish, dukkân) désignant (marchand, argent, supermarché) forment également des groupes proches. La même remarque s'applique également à d'autres mots comme (semâ, masha, unatti, winji) signifiant respectivement (ciel, soleil, lune, étoiles).

## 4 Modèles de plongement de Poincaré pour le fon et le nobiin

Nous avons également utilisé genism pour implémenter l'Embedding de Poincaré. Pour évaluer le modèle, nous avons utilisé les critères suivants : le mean_rank (MR), et la Mean Average Precision (MAP). L'évaluation est effectuée à deux niveaux :

reconstruction qui est définie comme la capacité des données observées à se reconstruire à partir de l'embedding. Nickel et Kiela (2017) l'ont défini comme une mesure permettant d'évaluer la capacité de représentation du modèle.

prédiction de lien pour tester les performances de généralisation.

Les modifications suivantes ont également été apportées au code source du modèle :

Le paramètre encoding = "utf-8" a été ajouté comme paramètre à l'objet lecteur csv, utilisé pour la lecture du fichier Link Prediction and Reconstruction, pour les aider à gérer les signes diacritiques (caractères non-ascii).

la fonction find_matching_terms() pour apporter les meilleures possibilités dans le vocabulaire du modèle proche du mot d'entrée, au lieu de considérer uniquement les mots de vocabulaire commençant par le mot d'entrée (comme dans le code source original), ce qui entraîne une erreur KeyError.

Des requêtes de tirage ont été faites sur le dépôt officiel, et un dépôt contenant la nouvelle version a également été créé. Le modèle Poincaré mis à jour est disponible à: https://github.com/bonaventuredossou/poincare_glove/blob/patch-3/gensim/models/poincare.py.

## 4.1 Modèle de plongement de Poincaré pour le fon

Nous implémentons Fon Poincaré Embedding sur un ensemble de données de noms (garçons et filles ou noms mixtes), de villes béninoises, de parties du corps et de composants de date (mois de l'année, jours de la semaine). Les noms mixtes désignent les noms qui pourraient être attribués à la fois aux garçons et aux filles. L’ensemble de données consiste en une seule relation unique entre deux entités différentes sur chaque ligne suivant le format HyperLex (Vulić et al., 2016) et contient 642 échantillons de données. L'ensemble de données a été divisé en train (572 échantillons), validation (25 échantillons) et test (45 échantillons). Le long de l'ensemble de données d'entraînement, nous avons 218 noms de garçons, 192 noms de filles, 67 noms mixtes, 43 villes du Bénin, 12 mois de l'année et 7 jours de la semaine. Toutes les informations et la saisie de données de chaque entité ont été récupérées respectivement à partir de sites Web externes et du crowdsourcing via Google Form Surveys. Pour une meilleure visualisation et interprétation compréhensible, nous avons d'abord entraîné les modèles Fon Poincaré avec une taille d'espace de plongement fixée à 2. Nous pensons que le concept pourrait encore être appliqué à des dimensions plus élevées qui offriraient cependant moins de compréhension et d'interprétabilité. Nous avons également essayé différentes courbures négatives constantes (10, 15). Tous les modèles ont été entraînés sur 2000 époques. Les figures 3 et 4 montrent différents espaces de plongement en fonction de la valeur de la courbure négative constante. Nous pouvons remarquer clairement trois types différents d'entités: boy_name, girl_name et mixed_name. Les composants des entités benin_city et body_part sont tous regroupés et vraiment fermés : les éléments de chaque groupe sont, sur la base des graphes, pratiquement impossibles à distinguer. En considérant les figures 3 et 4, nous pouvons voir qu'il existe des connexions normales entre boy_name et mixed_name, ainsi qu'entre girl_name et mixed_name. Cependant, sur chaque figure, il existe des connexions incorrectes ou non normales entre boy_name et girl_name car les deux ne sont pas censés se lier, sauf en cas de mixed_names. Nous concluons que la constante de courbure négative n'impacte pas la manière dont les groupes s'intersectent ensemble, mais impacte plutôt la distance entre les éléments au sein et à travers les groupes.

p07-01.png

Tableau 2 : Rang moyen et précision moyenne moyenne pour la reconstruction et la prédiction de liens pour Fon

p07-02.png

Tableau 3 : Rang moyen et Précision moyenne moyenne pour la Reconstruction et la Prédiction de Liens pour Nobiin

Nous choisissons le meilleur modèle parmi les deux décrits ci-dessus, qui est celui avec une courbure négative constante c = 15. Nous avons également essayé de nombreuses autres dimensions (5, 10, 15) et les avons évaluées. Les résultats des évaluations peuvent être consultés dans le tableau 2. De ces résultats, nous pouvons conclure que plus la dimension est élevée, meilleures sont les capacités de reproductibilité et de généralisation du modèle.

Nous avons poursuivi les expériences sur Fon en utilisant comme taille de dimension d = 15. Ensuite, nous avons utilisé le modèle pour prédire les types d'entités en utilisant la fonction score_function(), qui calcule le score prédit ; dans quelle mesure un mot a est de type d'entité b. Pour les prédictions, nous avons choisi de nous concentrer sur les entités : boy_name, girl_name, body_part, benin_city. Les entités body_part et benin_city se sont avérées être prédites uniquement soit comme boy_name soit comme girl_name, mais plus comme boy_name que girl_name. Par conséquent, nous avons décidé de les supprimer et de ne considérer que les entités de noms (boy_name et girl_name). Le modèle a atteint une exactitude de 49%. Un examen plus approfondi du rapport de classification (voir le tableau 4) montre que le modèle actuel est meilleur pour prédire les prénoms de garçons que ceux de filles.

p07-03.png

Tableau 4 : Rapport de classification des prédictions du modèle Fon sur l'ensemble de données d'essai Fon

p07-04.png

Tableau 5 : Rapport de classification des prédictions du modèle Nobiin sur l'ensemble de données d'essai Nobiin

p07-05.png

Tableau 6 : Rapport de classification des prédictions du modèle Nobiin sur l'ensemble de données d'essai Fon

La collecte de plus de données sur différents types d'entités, l'entraînement sur plus d'époques, avec une courbure négative constante plus élevée, ou sur des dimensions plus élevées pourraient améliorer les performances et la capacité de prédiction du modèle. Nickel et Kiela (2017) ont également montré que les plongements de Poincaré sont très réussis dans le plongement de grandes taxonomies, en ce qui concerne leur capacité de représentation et leur performance de généralisation.

p07-06.png

Tableau 7 : Rapport de classification des prédictions du modèle Fon sur l’ensemble de données d’essai Nobiin

p08-01.png

Figure 5 : Graph de hiérarchie de Poincaré Nobiin avec une courbure négative constante c = 15

## 4.2 Modèle de plongement de Poincaré pour Nobiin

Pour le nobiin, nous mettons en œuvre un modèle de plongement de Poincaré avec différentes courbures négatives constantes (10, 15, 20, 25, 30) sur un petit jeu de données de noms nobiens (garçons et filles). L’ensemble de données est une relation à un seul niveau entre les entités dans chaque ligne suivant le format HyperLex (Vulić et al., 2016). Il est constitué de 108 échantillons de données (échantillons d'entraînement : 84 et échantillons de test : 24). Tous les modèles ont été entraînés sur 2000 époques.

Nous avons évalué ces modèles en utilisant les critères décrits au début de cette section 4. Nous avons constaté que les meilleures représentations ont été obtenues pour les modèles avec une courbure négative constante 15 et 20 (voir figures 5 et 6). Pour poursuivre les expériences avec Nobiin, nous avons utilisé le modèle à courbure négative constante c = 20.

Le tableau 3 présente les résultats de la prédiction et de la reconstruction des liens pour tous les modèles entraînés. Les meilleurs résultats sont déjà obtenus à partir de la dimension d = 5. Pour toutes les autres expériences avec Nobiin, nous choisissons comme taille de dimension d = 10.

Le Tableau 5 montre le rapport de classification, avec une exactitude globale de 50 % du meilleur modèle construit avec une courbure négative constante c = 20, et une taille de dimension d = 10.

## 4.3 Apprentissage par transfert des modèles de plongement de Poincaré

Encouragés par la performance de l'apprentissage par transfert et sa contribution à l'état de l'art sur un large éventail de tâches de TAL, nous avons testé le modèle de plongement Poincaré fon sur 45 noms nobiens, et le modèle de plongement Poincaré nobiin sur 45 noms fon.

p08-02.png

Figure 6 : Graph de hiérarchie de Poincaré Nobiin avec une courbure négative constante c = 20

En d'autres termes, nous voulons étudier dans quelle mesure les informations apprises par les modèles Poincaré Fon et Nobiin permettraient d'améliorer la prédiction des entités Fon et Nobiin. À cet égard, nous avons évalué le modèle Nobiin Poincaré sur le jeu de données de test Fon : nous avons obtenu 62 % d'exactitude globale : le modèle prédit bien la plupart des boy_name et certains des girl_name (voir Tableau 6).

Ensuite, nous avons évalué le modèle Fon Poincaré sur le jeu de données de test Nobiin. Comme l'indique le tableau 7, le modèle Fon Poincaré a atteint une exactitude globale de 51,11 %. Nous pouvons également voir que le modèle Fon prédit bien le boy_name nobien et un peu de girl_name.

Malgré la très petite taille des ensembles de données, une remarque importante ici est l'amélioration de la précision de classification après l'apprentissage par transfert: la précision de classification du modèle Fon Poincaré s'est améliorée sur l'ensemble de données de test Nobiin, et de même pour le modèle Nobiin Poincaré sur l'ensemble de données Fon. Cependant, il est nécessaire de construire des corpus plus larges et contextualisés, pour vérifier à une échelle plus étendue, la véracité de ces résultats prometteurs, pour les communautés de recherche en TAL des langues africaines et à faibles ressources.

En pensant à la reproductibilité, à l'apprentissage par transfert, et accompagnés de volonté et d'espoir que les résultats de cette étude puissent être étendus à autant de langues africaines que possible, nous pouvons dire que les informations que les modèles ont respectivement et uniquement apprises sur les données Fon et Nobiin, les ont aidés à prédire en moyenne assez bien les boy_name et girl_name dans l'autre langue : les deux modèles ont utilisé les propriétés apprises sur les données sur lesquelles ils ont été entraînés, et les ont étendues à l'autre langue, pour obtenir les types d'entités corrects.

p09-01.png

Figure 7 : Visualisation de Biased dans l'un des modèles de plongement Word2Vec de Nobiin

## 5 Une approche des interprétations linguistiques et sociales

Contrairement à boy_name, nous avons constaté un faible rappel de girl_name dans les modèles de Poincaré. Ces résultats pouvant laisser supposer certaines disparités, nous avons cherché des interprétations linguistiques et sociales. Nous avons trouvé qu'une explication plausible pourrait être que les prénoms féminins autochtones partagent de nombreuses similarités avec les prénoms masculins autochtones (principalement dérivés de ceux-ci), comme les prénoms ahɔví (prince) et ahɔssí (princesse), partageant la même racine.

Les modèles WEs peuvent illustrer les relations sémantiques et syntaxiques entre les mots, mais ils ne sont pas sans défauts. La Figure 7 montre l'un de nos modèles regroupant les mots des activités ménagères : (balayer : tôyi), (laver : shûkki), (ustensiles : dâddi), (cuisiner : okke) près du mot mère (anên). Nous avons atténué ce biais en ajustant la distance maximale entre les mots actuels et prédits au sein d'une phrase, dans le modèle de la section 3.2.2, qui regroupait les mots mère avec père (abô), sœur (annessi), frère (annenga), et les mots des activités ménagères avec le mot maison (nôg).

Bolukbasi et al. (2016), ont également démontré dans leur étude comment les WE renforçaient les stéréotypes de genre à un rythme alarmant. Ils ont testé comment Google traduirait des phrases du turc, qui utilise des pronoms neutres de genre, vers l'anglais. La plupart du temps, lorsqu'une phrase contenait des descripteurs stéréotypés attribués aux femmes (cuisinière, enseignante, infirmière), le pronom turc neutre de genre o a été traduit à elle. Inversement, les phrases avec des termes tels que travail acharné, avocat et ingénieur ont vu le pronom traduit comme lui.

Bolukbasi et al. (2016) et Manzini et al. (2019) (inspirés par (Bolukbasi et al., 2016)), ont proposé des méthodes de débiaisage efficaces (débiaisage dur et débiaisage souple) respectivement pour les classes binaires (par exemple, homme, femme) et pour les paramètres multiclasses (genre, race, religion, etc.).

Nous voulons préciser que notre point n'est pas de blâmer Google mais plutôt de souligner que les algorithmes sont basés sur un corpus de mots humains contenant des milliards de points de données. Ainsi, les WE ne font que refléter les préjugés déjà existants dans les sociétés. À mesure que nos modèles WEs open source africains évoluent, travailler à la réduction des disparités et des inégalités serait une grande voie de travail future.

## 6 Conclusion et travaux futurs

Dans cet article, nous avons montré les possibilités et l'importance de construire des modèles de plongement lexical appropriés pour les mots et les entités des langues africaines. Nous avons créé des modèles Word2Vec et Poincaré Embedding, pour Fon et Nobiin, et avons montré qu'ils peuvent représenter avec succès les similitudes et les relations entre ces mots et entités. Nous avons également présenté les résultats prometteurs de l'apprentissage par transfert, à partir des modèles à travers les langues. Les modèles que nous avons proposés, bien que sur de très petits ensembles de données, peuvent encore être grandement améliorés, car certaines des relations n'ont pas été bien généralisées. Néanmoins, nous croyons que nos résultats sont des points de départ pour développer de meilleurs modèles de plongement de mots, qui pourraient grandement faciliter les tâches et défis en aval de TAL sur les langues africaines.

## 7 Remerciements

Les auteurs aimeraient remercier tous les contributeurs qui ont aidé à rassembler les données nécessaires pour la présente étude, en particulier Fabroni Bill Yoclunon, Ricardo Ahounvlame et Nerry Koukoui.

## Notes

1 https://radimrehurek.com/gensim/models/word2vec.html

2 https://radimrehurek.com/gensim/models/poincare.html

3 https://github.com/alextifrea/poincare_glove/blob/master/gensim/models/poincare.py

## Références

Jesujoba O. Alabi, Kwabena Amponsah-Kaakyire, David I. Adelani, and Cristina España-Bonet. 2019. Massive vs. curated word embeddings for low-resourced languages. the case of yorùbá and twi.

Tolga Bolukbasi, Kai-Wei Chang, James Zou, Venkatesh Saligrama, and Adam Kalai. 2016. Man is to computer programmer as woman is to homemaker? debiasing word embeddings.

Jason Brownlee. 2017. Deep Learning for Natural Language Processing. Machine Learning Mastery.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. Bert: Pre-training of deep bidirectional transformers for language understanding.

Bonaventure F. P. Dossou and Chris C. Emezue. 2020. Ffr v1.1: Fon-french neural machine translation.

Bonaventure F. P. Dossou, Fabroni Yoclounon, Ricardo Ahounvlamè, and Chris Emezue. 2021. Fon french daily dialogues parallel data.

Thomas Manzini, Yao Chong Lim, Yulia Tsvetkov, and Alan W Black. 2019. Black is to criminal as caucasian is to police: Detecting and removing multiclass bias in word embeddings.

Tomas Mikolov, Kai Chen, Greg Corrado, and Jeffrey Dean. 2013. Efficient estimation of word representations in vector space.

Maximilian Nickel and Douwe Kiela. 2017. Poincaré embeddings for learning hierarchical representations.

Mohammad Norouzi, Tomas Mikolov, Samy Bengio, Yoram Singer, Jonathon Shlens, Andrea Frome, Greg S. Corrado, and Jeffrey Dean. 2014. Zero-shot learning by convex combination of semantic embeddings.

Iroro Orife. 2018. Attentive sequence-to-sequence learning for diacritic restoration of yorùbá language text.

Jeffrey Pennington, Richard Socher, and Christopher Manning. 2014. GloVe: Global vectors for word representation. In Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 1532–1543, Doha, Qatar. Association for Computational Linguistics.

Erzsébet Ravasz and Albert-László Barabási. 2003. Hierarchical organization in complex networks. Phys. Rev. E, 67:026112.

Prateek Veeranna Sappadla, Jinseok Nam, Eneldo Loza Mencía, and Johannes Fürnkranz. 2016. Using semantic similarity for multi-label zero-shot classification of text documents. In Proceedings of the 23rd European Symposium on Artificial Neural Networks, Computational Intelligence and Machine Learning (ESANN-16), Bruges, Belgium. d-side publications.

Ivan Vulić, Daniela Gerz, Douwe Kiela, Felix Hill, and Anna Korhonen. 2016. Hyperlex: A large-scale evaluation of graded lexical entailment.

Ewald van der Westhuizen and Thomas Niesler. 2017. Synthesising isizulu-english code-switch bigrams using word embeddings.

Yongqin Xian, Christoph H. Lampert, Bernt Schiele, and Zeynep Akata. 2017. Zero-shot learning – a comprehensive evaluation of the good, the bad and the ugly.
