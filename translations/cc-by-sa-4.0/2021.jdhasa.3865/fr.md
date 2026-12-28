> Machine translation (fr) of "NLAPOST2021 1st Shared Task on Part-of-Speech Tagging for Nguni Languages" by Franziska Pannach, Francois Meyer, Edgar Jembere, Sibonelo Zamokuhle Dlamini, https://upjournals.up.ac.za/index.php/dhasa/article/view/3865, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## NLAPOST2021 1ère tâche partagée sur l'étiquetage morpho-syntaxique des langues nguni

Franziska Pannach, Francois Meyer, Edgar Jembere, Sibonelo Zamokuhle Dlamini

**Affiliations**  
Pannach, Franziska*  
Göttingen Centre for Digital Humanities  
  
Meyer, Francois  
University of Cape Town  
  
Jembere, Edgar  
University of KwaZulu-Natal  
  
Dlamini, Sibonelo Zamokuhle  
University of KwaZulu-Natal  


## Résumé

L'étiquetage morpho-syntaxique (étiquetage POS) est un processus consistant à attribuer des étiquettes à chaque mot d'un texte, afin d'indiquer sa catégorie lexicale en fonction du contexte dans lequel il apparaît. Le problème d'étiquetage POS est considéré comme un problème principalement résolu dans les langues avec beaucoup de ressources NLP telles que l'anglais. Cependant, ce problème est encore un problème ouvert pour les langues avec moins de ressources de TALN telles que les langues Nguni. Cela est dû à l'indisponibilité de grandes quantités de données étiquetées pour entraîner des modèles d'étiquetage POS. La structure morphologique riche et la nature agglutinante de ces langues rendent le problème d'étiquetage POS plus difficile par rapport à une langue comme l'anglais. En tenant compte de cela, nous avons organisé un défi pour entraîner des modèles d'étiquetage POS sur une quantité limitée de données pour quatre langues nguni : l'isiZulu, le Siswati, l'isiNdebele et l'isiXhosa.

## Mots-clés

Tâche partagée, Concours, Étiquetage morpho-syntaxique, Langues d'Afrique australe

## 1 Introduction

Dans cet article, nous présentons la tâche partagée et les résultats combinés de NLAPOST2021, Nguni Languages Part-of-Speech Tagging, organisé conjointement par la Digital Humanities Association of Southern Africa Conference (DHASA) [1] et la Southern African Conference for Artificial Intelligence Research (SACAIR) [2].

L'objectif de la tâche partagée était d'inviter les chercheurs, les étudiants et autres parties intéressées à fournir des systèmes capables de prédire de manière fiable les étiquettes de catégorie grammaticale pour l'isiNdebele, l'isiXhosa, l'isiZulu et le Siswati. La motivation derrière l'organisation de cette tâche partagée était triple : tout d'abord, nous souhaitions inviter les jeunes chercheurs et étudiants à participer à une conférence liée aux Humanités Numériques et à l'Intelligence Artificielle, où ils pourraient montrer leur expertise. Deuxièmement, nous voulions utiliser le jeu de données CTexT POS nouvellement publié [3]. Troisièmement, nous espérions que nos participants obtiendraient de bons résultats avec divers systèmes d’apprentissage automatique.

Le présent document est structuré comme suit : la section 2 contient une description des données, la section 3 décrit la tâche partagée et les travaux connexes sont présentés dans la section 4. La soumission de l'équipe gagnante est introduite dans la section 5, et les résultats sont présentés dans la section 6. Le document est conclu par la section 7.

## 2 Données

La première tâche partagée sur l'étiquetage morpho-syntaxique des langues Nguni (NLAPOST) a couvert quatre langues africaines différentes : l'isiNdebele, l'isiXhosa, l'isiZulu et le Siswati.

Les données nous ont été fournies par le Centre for Text Technology à l'Université du Nord-Ouest [4].

Chaque fichier de données séparé par des tabulations contient des tokens textuels, une analyse morphologique, un lemme, une catégorie grammaticale spécifique au corpus arboré (XPOS) et une catégorie grammaticale universelle (UPOS). À ce jour, la publication décrivant les données annotées par partie du discours n’a pas encore été publiée. Par conséquent, les auteurs doivent se référer aux protocoles d’annotation internes qui nous ont été aimablement fournis par CTexT (CTexT 2020, Pienaar 2021).

Le tableau 1 montre le nombre de tokens par fichier linguistique. Un exemple du format de données fourni aux participants est montré dans le tableau 2.

Les données de la tâche partagée consistaient en des colonnes pour le token, l'analyse morphologique et la catégorie grammaticale universelle. L'ensemble de données d'origine a été divisé en ensemble d'entraînement (90 %) et ensemble de test (10 %) par fichier de langue.

## 3 Tâche partagée

Les participants ont été invités à prédire les étiquettes de catégorie grammaticale (UPOS) pour toutes les langues. On leur a fourni une segmentation morphologique, mais pas l'analyse morphologique complète. La tâche partagée NLAPOST2021 a été publiée sur codalab.com et annoncée sur diverses listes de diffusion, canaux de médias sociaux et réseaux de recherche de base, tels que Masakhane [5]. Les participants ont été invités à s'inscrire, après quoi ils ont reçu les informations nécessaires de la part des organisateurs. Après une phase initiale, au cours de laquelle les participants inscrits n'avaient accès qu'à un petit ensemble de développement (deux phrases par langue), les données d'entraînement ont été publiées. Au total, les participants ont eu huit semaines pour utiliser les données d'entraînement afin de développer leurs systèmes. Trois semaines avant la fin de la compétition, les données du test ont été publiées.

Les participants étaient libres d'utiliser la segmentation morphologique, mais n'étaient pas obligés de le faire. De plus, les systèmes unifiés (un système pour toutes les langues) ou les systèmes individuels (un système par langue) étaient acceptés. Les équipes participantes devaient soumettre des fichiers individuels par langue, contenant uniquement le token et l'étiquette UPOS prédite.

Tableau 1 : Taille du jeu de données de la tâche partagée

p02-01.png

Tableau 2: Exemple d'annotation (Siswati)

p02-02.png

Parmi un certain nombre de participants inscrits, malgré la prolongation de la date limite de soumission des systèmes, une seule équipe a soumis des résultats (la soumission présentée dans les sections 5 et 6). Cependant, l'équipe participante a fourni des résultats encourageants pour les quatre langues. Par conséquent, nous avons invité l'équipe à collaborer à cet article [6].

## 4 Travaux connexes

Un certain nombre d'étiqueteurs morphosyntaxiques ont été développés au fil des ans pour les langues agglutinantes peu dotées en ressources. Le premier travail rapporté sur l'étiquetage morphosyntaxique pour les quatre Langues bantoues que nous utilisons pour notre tâche partagée a été réalisé dans le cadre d'un projet de construction de ressources pour dix des langues officielles d'Afrique du Sud (Eiselen & Puttkammer 2014). L'étiqueteur morphosyntaxique open source HunPOS (Halácsy et al. 2007) a été utilisé sur des données pour l'isiZulu, l'isiXhosa, l'isiNdebele, le Siswati et a obtenu une exactitude de 83,83 %, 84,18 %, 82,57 %, et 82,08 % respectivement.

Récemment, l'Igbo, une langue native agglutinante du Nigeria, a fait l'objet d'un effort pour développer un étiqueteur morphosyntaxique efficace pour cette langue (Onyenwe et al. 2019). Un jeu d'étiquettes de 70 tags a été utilisé pour étiqueter un corpus combiné de 303 816 mots. Une large gamme de méthodes d'étiquetage morpho-syntaxique est utilisée comme référence dans cette étude : unigramme, ME, HMM, apprentissage basé sur la transformation et apprentissage basé sur la similarité. Un algorithme basé sur des règles est développé, qui tire parti d'une analyse morphologique relativement précise. Compte tenu de la complexité de la morphosyntaxe d'Igbo, les auteurs ont pu produire des règles spécifiques qui exploitent ces connaissances linguistiques pour produire des résultats supérieurs aux modèles de base développés pour une langue non agglutinante comme l'anglais. Cette approche à base de règles produit des exactitudes allant de 82 à 100 % sur des sous-ensembles du corpus agrégé.

Le bengali est la langue la plus parlée au Bangladesh et la deuxième langue la plus parlée en Inde. Deux modèles ont été développés pour cette langue agglutinante, un modèle de Markov caché (HMM) et un étiqueteur à entropie maximale (ME) (Dandapat et al. 2007). Un jeu de 40 étiquettes a été utilisé pour annoter 3625 phrases, ce qui correspondait à environ 40 000 mots. Les modèles HMM et ME ont également intégré des informations morphologiques dans leur ensemble de caractéristiques, ce qui a significativement amélioré l'exactitude des deux modèles. Dans cette étude, c'est le modèle supervisé HMM qui a le mieux performé, atteignant une exactitude de 88,75%.

Le HMM s’est également bien comporté sur une autre langue indienne, l’assamais (Saharia et al. 2009). Cette langue nationale de l'Inde est parlée par environ 30 millions de personnes. Dans ce cas, un jeu d'étiquettes de 172 tags a été utilisé pour annoter un corpus de 10 000 mots pour l'entraînement et le test du corpus. Bien qu'aucune information morphologique n'ait été utilisée, l'étiqueteur morphosyntaxique a pu atteindre une exactitude de 85,64 %. Ce chiffre est difficile à mettre en contexte<sub>t</sub> car l'article ne rapporte aucun résultat pour d'autres modèles sur le même jeu de données.

Aussi populaires que soient les modèles HMM et ME pour l'étiquetage POS, d'autres techniques ont également été essayées pour cette tâche. Les champs aléatoires conditionnels (CRFs), les machines à vecteurs de support (SVMs) et une approche à base de règles ont été comparés pour l'étiquetage POS du Kokborok (Patra et al. 2012). Le Kokborok est une langue parlée par environ 2,5 millions d'Indiens natifs basés dans la région nord du pays. Un jeu d'étiquettes de 26 tags a été utilisé pour étiqueter un corpus de 42 537 mots. Une analyse morphologique a été utilisée pour décomposer les mots en morphèmes afin que des caractéristiques puissent être développées manuellement pour les approches à base de règles et d'apprentissage automatique. Des trois approches, le modèle SVM a donné les meilleurs résultats, atteignant une exactitude de 84,46 %.

Tableau 3 : Les différents choix de conception que nous avons tentés lors du développement de notre système.Notre soumission à la tâche partagée est indiquée en gras.

p03-01.png

## 5 Méthodes

Notre soumission finale à la tâche partagée était un LSTM bidirectionnel (bi-LSTM) avec une couche de champ aléatoire conditionnel (CRF), utilisant des 2-grammes de caractères comme caractéristiques d'entrée. Nous avons choisi ce système comme notre soumission finale après avoir expérimenté différents choix de conception, comme indiqué dans le tableau 3. Dans cette section, nous présentons une ligne de base que nous avons initialement développée pour comparer nos systèmes ultérieurs. Nous passons ensuite en revue les différentes composantes de notre propre système et expliquons comment nous sommes arrivés à notre système final.

## 5.1 Référence

Notre système de base est un modèle de Markov caché (HMM) (Baum & Petrie 1966) utilisant des mots comme caractéristiques d'entrée. Un HMM est un modèle statistique qui suppose que chaque observation dans une séquence est produite par un état caché non observé. Les états cachés suivent un processus de Markov (la distribution de probabilité de chaque état caché dépend uniquement de l'état caché précédent), et ils produisent à leur tour des observations selon des probabilités d'émission qui ne dépendent que de l'état caché actuel.

Pour notre système de référence d'étiquetage POS, nous modélisons les mots d'une phrase comme la séquence observée x<sub>1</sub>, x<sub>2</sub>, ..., x<sub>n</sub> et leurs catégories grammaticales comme les états cachés z<sub>1</sub>, z<sub>2</sub>, ..., z<sub>n</sub>. L'entraînement d'un HMM nécessite l'apprentissage des probabilités de transition p(z<sub>t</sub>|zt−1) et des probabilités d'émission p(x<sub>t</sub>|zt). Dans notre cas, nous disposons d'un ensemble d'entraînement étiqueté, nous entraînons donc notre modèle en comptant simplement les transitions et les émissions, et en les normalisant pour obtenir des probabilités. Pour prédire les étiquettes POS d'une phrase de test non étiquetée, nous exécutons l'algorithme de Viterbi, qui calcule la séquence cachée la plus probable compte tenu d'une séquence observée. Il s'agit d'un algorithme de programmation dynamique qui calcule les probabilités de séquence d'états cachés dans un passage en avant, et trace la séquence d'états cachés la plus probable dans un passage en arrière.

## 5.2 Composants du système

Dans le développement de notre système, nous avons été confrontés à un certain nombre de décisions, concernant les méthodes à utiliser dans les composants de notre système d'étiquetage POS. Ici, nous discutons des options que nous avons essayées pour le modèle neuronal, les caractéristiques d'entrée et la composition des mots.

## Modèles neuronaux

Les réseaux à mémoire à long terme (LSTMs) (Hochreiter & Schmidhuber 1997) sont des réseaux de neurones artificiels récurrents pour la modélisation de séquences. À chaque étape d'une séquence, ils mettent à jour un vecteur d'état caché interne à travers un certain nombre de portes apprises qui agissent comme des filtres sur l'état caché. Les portes sont calculées à partir du vecteur d'entrée courant x<sub>t</sub> et de l'état caché précédent h<sub>t−1</sub> où f<sub>t</sub>, it, o<sub>t</sub> sont respectivement les portes d'oubli, d'entrée et de sortie, et W, U, b sont des paramètres appris. En utilisant ces portes, l'état caché h<sub>t</sub> est calculé comme

p04-01.png

p04-02.png

où c<sub>t</sub> est appelé l'état de cellule actuel. Un LSTM traite les données séquentiellement dans une seule direction. Un bi-LSTM est essentiellement deux LSTM combinés - l'un traitant la séquence dans le sens direct et l'autre la traitant dans le sens inverse. Les deux sont combinés en concaténant les états cachés des deux LSTMs à chaque étape temporelle, de sorte que le réseau combiné encode des informations des deux directions de la séquence. Les états cachés d'un LSTM sont généralement transmis à d'autres couches neurales, qui produisent des sorties spécifiques à la tâche (probabilités d'étiquetage POS dans notre cas).

Les champs aléatoires conditionnels (CRFs) (Lafferty et al. 2001) sont des modèles graphiques probabilistes non dirigés (PGMs) pour l'étiquetage de séquences. Le principal avantage qu'ils offrent par rapport aux LSTM est qu'ils modélisent explicitement les dépendances entre les sorties prédites (les prédictions LSTM sont conditionnellement indépendantes). Étant donné une séquence d'entrée x et une séquence d'étiquettes y, un CRF modélise la distribution conditionnelle p(y|x). Il le fait en calculant des scores f (x, y<sub>i</sub>, y<sub>i+1</sub>) pour chaque position dans une séquence, où f est une fonction appelée fonction caractéristique. Ces scores sont ensuite normalisés pour obtenir la probabilité p(y|x), en utilisant un algorithme de programmation dynamique pour un calcul efficace. f est souvent une combinaison paramétrée de fonctions conçues manuellement qui codent des règles pour les étiquettes de séquence (par exemple des règles syntaxiques dans le cas des étiquettes POS), mais il est également possible de modéliser f comme une fonction entièrement entraînable (par exemple un modèle statistique, ou un réseau de neurones artificiels). Comme dans le cas des HMM, la séquence d'étiquettes la plus probable étant donné une séquence d'entrée observée est calculée avec l'algorithme de Viterbi.

Nous avons expérimenté avec deux modèles neuronaux pour notre système d'étiquetage POS - un bi-LSTM et un CRF avec un bi-LSTM comme fonction caractéristique. Notre modèle bi-LSTM produit des états cachés concaténés pour tous les mots d'une phrase. Ces états cachés sont ensuite transmis à une couche neuronale entièrement connectée, qui produit des probabilités pour toutes les étiquettes POS possibles. Pour notre modèle CRF, un bi-LSTM produit des scores pour chaque position dans une phrase (c'est-à-dire que nous paramétrons la fonction de caractéristique avec un bi-LSTM). Les scores sont pris comme entrée par un CRF, qui calcule les probabilités pour la phrase étiquetée. Nos deux modèles sont entraînés en maximisant les probabilités de phrases étiquetées dans un ensemble d'entraînement. Pour l'optimisation, nous utilisons l'optimiseur Adam (Kingma & Ba 2015), une variante populaire de descente stochastique en gradient qui adapte les taux d'apprentissage par paramètre.

## Caractéristiques d'entrée

L'une de nos premières découvertes lors du développement de notre système était que les systèmes basés sur les sous-mots surpassaient confortablement les modèles basés sur les mots. Cela est attendu, car toutes les langues de la tâche sont agglutinantes (les mots sont formés en enchaînant des morphèmes), donc les informations sous-mot sont cruciales. De plus, comme les jeux de données de la tâche sont relativement petits (comparés à ceux des langues bien dotées), tout jeu de données mis de côté contiendra de nombreux mots jamais vus auparavant. L'incorporation de caractéristiques de sous-mots permet au système de gérer de nouveaux mots, puisqu'il peut utiliser des informations de sous-mots pour déduire des propriétés au niveau du mot.

Nous avons initialement envisagé d'entraîner un segmenteur morphologique sur les données morphologiquement analysées, mais nous avons décidé de ne pas le faire. Les données de la tâche contiennent des mots segmentés de manière canonique (les mots sont divisés en leurs morphèmes standardisés, par opposition à leurs formes de surface) et la segmentation canonique est une tâche difficile. Moeng et al. (2021) ont appliqué divers modèles à la tâche de segmentation canonique supervisée pour les langues Nguni, et n'ont pas réussi à dépasser 0,75 F1 pour aucune des langues. Par conséquent, nous avons raisonné que l'effort de développement d'un segmenteur canonique supervisé pourrait ne pas valoir le bénéfice potentiel pour le modèle.

Au lieu de cela, nous avons intégré des informations sur les sous-mots par le biais de deux méthodes conceptuellement simples qui étaient faciles à mettre en œuvre et à expérimenter. Notre première méthode segmente simplement les mots en leurs caractères - le mot "kuba" est représenté par la séquence de caractères "k-u-b-a". Notre deuxième méthode représente les mots comme des séquences de n-grammes de caractère. Dans nos expériences, nous avons constaté que les 2-grammes fonctionnaient bien, et n'avons trouvé aucune amélioration en utilisant des n-grammes d'ordre supérieur. Ici, le mot "kuba" est représenté par la séquence de 2-grammes "<k-ku-ub-ba-a>", où < et > sont des symboles spéciaux indiquant le début et la fin des mots.

## Composition des mots

Le dernier composant de notre système concerne la manière dont les représentations des sous-mots sont composées pour former des représentations des mots. Puisque l’étiquetage POS est une tâche au niveau des mots, nous avons besoin d’un moyen de construire des représentations de mots qui peuvent être traitées en entrée par nos réseaux neuronaux. La méthode que nous avons choisie consiste à simplement additionner les représentations vectorielles des sous-mots d'un mot. Cela a été démontré par Zhu et al. (2019) comme étant robuste à travers différentes langues, comparé à d'autres fonctions de composition. Cependant, il écarte les informations séquentielles et positionnelles, modélisant chaque mot comme un « sac de sous-mots ». Nous avons également expérimenté avec une bi-LSTM qui traite un mot comme une séquence d'unités de sous-mots, et produit une représentation vectorielle pour le mot. Ling et al. (2015) ont montré que cela améliorait les performances de l'étiquetage POS, surtout pour les langues morphologiquement riches. Cependant, cela a considérablement augmenté les temps d'entraînement de nos modèles, et nous n'avons observé aucune amélioration des performances par rapport à la composition basée sur la somme. C'est pourquoi nous avons convergé vers la composition basée sur la somme dès le début de nos expériences.

## 5.3 Configuration expérimentale

En plus des composants discutés ci-dessus, nous avons également utilisé diverses stratégies qui aident à l'entraînement des modèles d'apprentissage profond. Nous avons utilisé un calendrier pour le taux d'apprentissage, qui détermine la taille de l'étape de descente du gradient en optimisation. Nous avons à plusieurs reprises diminué le taux d'apprentissage par un certain facteur selon un calendrier spécifié. Cela garantit un taux d'apprentissage élevé au début de l'entraînement et des taux d'apprentissage plus faibles à mesure que l'entraînement progresse (puisque des étapes d'optimisation plus petites sont nécessaires à proximité des maxima). Nous avons entraîné le modèle pour un nombre prédéfini d'itérations (époques) de l'ensemble d'entraînement et traité les données par lots composés d'un nombre prédéfini de phrases.

De plus, nous avons employé deux stratégies de régularisation pour combattre le surapprentissage : le dropout et la décroissance des poids. Nous avons utilisé le dropout dans nos couches de réseau de neurones artificiels, qui supprime aléatoirement (met à zéro) une certaine proportion d'unités dans les représentations vectorielles calculées pendant l'entraînement. La décroissance de poids régularise le modèle en pénalisant les grandes valeurs de paramètre. Nous avons également appliqué l'écrêtage de gradient pendant l'entraînement, qui met à l'échelle les valeurs de gradient si elles dépassent un certain seuil spécifié. Cela empêche les gradients excessivement grands, ce qui peut être un problème pour les LSTM.

Tableau 4 : Les valeurs des hyperparamètres que nous avons utilisées pour l'entraînement de nos modèles.

p06-01.png

Pendant le développement, nous avons utilisé la validation croisée pour évaluer nos systèmes et nos hyperparamètres. Cela impliquait d'entraîner nos systèmes sur 90 % de l'ensemble d'entraînement et de les évaluer sur les 10 % restants (nous n'avions pas accès à l'ensemble de test pendant le développement). Pour nous assurer que nos évaluations ne dépendaient pas excessivement d'une division particulière entre ensemble d'entraînement et ensemble de validation, nous avons effectué plusieurs expériences de validation croisée par système, chaque fois en évaluant les performances sur une division différente de 90 %-10 %. Pour évaluer un système, nous avons calculé les scores F1 macro-moyennés pour toutes les étiquettes POS de l'ensemble de validation (et nous l'avons moyenné sur différents fractionnements de validation). Nous avons ensuite comparé les différents systèmes selon cette métrique, puisqu’il s’agit de la métrique d’évaluation utilisée pour évaluer les soumissions sur la tâche partagée. Nous avons répété cette procédure d'ajustement pour toutes les langues, mais généralement les mêmes valeurs optimales d'hyperparamètres sont apparues. Les valeurs d'hyperparamètres sur lesquelles nous nous sommes arrêtés grâce à ce processus sont listées dans le tableau 4.

## 6 Résultats

Ici, nous présentons les résultats obtenus par nos systèmes sur les jeux de données de test de la tâche partagée, et discutons de nos principales conclusions. Les résultats des systèmes que nous avons expérimentés sont résumés dans le tableau 5, et nous incluons une analyse complète des performances de notre soumission finale (crf, char + sum) en annexe. Globalement, nos systèmes ont bien performé, atteignant de manière constante des exactitudes et des scores F1 supérieurs à 0,85, souvent dépassant 0,9, et atteignant même 0,95 dans le cas de l'isiXhosa.

Tous nos systèmes dépassent confortablement la ligne de base. La combinaison des caractéristiques des sous-mots et des réseaux neuronaux séquentiels s'avère beaucoup plus efficace que le HMM basé sur des mots. Les modèles d'apprentissage profond peuvent parfois mal performer sur de petits jeux de données, mais les résultats confirment que les jeux de données de la tâche partagée sont suffisamment grands pour que les réseaux de neurones artificiels s'entraînent efficacement et apprennent des règles généralisables.

Parmi nos propres systèmes, il y en a deux qui émergent comme les systèmes les plus performants. Il s'agit du CRF avec des caractéristiques de 2-grammes et du bi-LSTM avec des caractéristiques de caractères. Il n'est pas évident de savoir pourquoi ces combinaisons particulières de caractéristiques et de modèles neuronaux fonctionnent bien, mais ce qui est clair, c'est que l'introduction d'informations sur les sous-mots s'avère très efficace. Les niveaux de performance varient selon les langues, tous les modèles (y compris la référence) obtenant leurs meilleurs scores en isiXhosa et leurs scores les plus bas en Siswati. Cela indique l'existence de caractéristiques spécifiques à la langue qui peuvent contribuer à la difficulté relative de la tâche.

## 7 Conclusion

Dans cet article, nous avons présenté la première tâche partagée sur Nguni Languages Part-of-Speech Tagging (NLAPOST). Le jeu de données, qui comprend des étiquettes POS pour quatre langues africaines (isiNdebele, isiXhosa, isiZulu et Siswati), est accessible au public à l'adresse https://repo.sadilar.org/handle/20.500.12185/546.

Nous avons également présenté les résultats de l'équipe soumissionnaire, qui a introduit un classifieur CRF et un système bi-LSTM. Les deux systèmes ont bien performé sur l'ensemble de test, avec les meilleurs résultats pour l'isiXhosa (score F1 de 0,94) et les scores les plus bas pour le Siswati (score F1 de 0,84). Ces résultats sont une contribution encourageante au traitement du langage naturel pour les langues de l'ensemble de données.

Tableau 5 : Les résultats obtenus sur les ensembles de test de la tâche partagée par nos systèmes. Nous rapportons les scores F1 macro-moyennés sur les étiquettes POS, et les exactitudes des ensembles de test.

p07-01.png

Bien que la participation à la tâche partagée ait été relativement faible (malgré un nombre beaucoup plus élevé d'équipes inscrites), nous considérons que la tâche partagée NLAPOST21 a été un succès dans le sens où, premièrement, l'équipe gagnante a présenté des résultats encourageants. Deuxièmement, l'organisation s'est avérée une collaboration fructueuse entre SACAIR et DHASA. Enfin, bien qu'une seule équipe ait soumis des résultats, le jeu de données a été introduit et rendu accessible à de nombreux chercheurs en début de carrière et à des universitaires intéressés, qui, espérons-le, s'engageront davantage avec celui-ci.

## Notes

[1] https://dh2021.digitalhumanities.org.za/

[2] https://2021.sacair.org.za/

[3] https://repo.sadilar.org/handle/20.500.12185/546

[4] http://humanities.nwu.ac.za/CTexT

[5] https://www.masakhane.io/

[6] FP, EJ et SD ont organisé la tâche partagée, FM a livré le système en tant que seule partie participante.

## Remerciements

Nous remercions CTexT, North-West University, particulièrement Martin Puttkammer, de nous avoir fourni le jeu de données et la documentation et de nous avoir permis de l'utiliser dans la tâche partagée NLAPOST21. Le travail de François Meyer a été soutenu financièrement par l'Institut Hasso Plattner pour l'ingénierie numérique, à travers l'école de recherche HPI à l'UCT.

## Références

Baum, L. E. & Petrie, T. (1966), 'Statistical inference for probabilistic functions of finite state markov chains', The annals of mathematical statistics 37(6), 1554–1563.

CTexT (2020), Annotation protocol: Part-of-speech tagging (isiZulu). Unpublished Protocol.

Dandapat, S., Sarkar, S. & Basu, A. (2007), Automatic part-of-speech tagging for bengali: An approach for morphologically rich languages in a poor resource scenario, in 'Proceedings of the 45th Annual Meeting of the Association for Computational Linguistics Companion Volume Proceedings of the Demo and Poster Sessions', pp. 221–224.

Eiselen, R. & Puttkammer, M. (2014), Developing text resources for ten South African languages, in 'Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC'14)', European Language Resources Association (ELRA), Reykjavik, Iceland, pp. 3698–3703. URL: http://www.lrec-conf.org/proceedings/lrec2014/pdf/1151Paper.pdf

Halácsy, P., Kornai, A. & Oravecz, C. (2007), Hunpos: An open source trigram tagger, in 'Proceedings of the 45th Annual Meeting of the ACL on Interactive Poster and Demonstration Sessions', ACL '07, Association for Computational Linguistics, USA, p. 209–212.

Hochreiter, S. & Schmidhuber, J. (1997), 'Long short-term memory', Neural computation 9(8), 1735–1780.

Kingma, D. P. & Ba, J. (2015), Adam: A method for stochastic optimization, in 'International Conference on Learning Representations (ICLR)'.

Lafferty, J. D., McCallum, A. & Pereira, F. C. N. (2001), Conditional random fields: Probabilistic models for segmenting and labeling sequence data, in 'Proceedings of the Eighteenth International Conference on Machine Learning', ICML '01, Morgan Kaufmann Publishers Inc., San Francisco, CA, USA, p. 282–289.

Ling, W., Dyer, C., Black, A. W., Trancoso, I., Fermandez, R., Amir, S., Marujo, L. & Luís, T. (2015), Finding function in form: Compositional character models for open vocabulary word representation, in 'Proceedings of the 2015 Conference on Empirical Methods in Natural Language Processing', Association for Computational Linguistics, Lisbon, Portugal, pp. 1520–1530.

Moeng, T., Reay, S., Daniels, A. & Buys, J. (2021), 'Canonical and surface morphological segmentation for nguni languages'.

Onyenwe, I. E., Hepple, M., Chinedu, U. & Ezeani, I. (2019), 'Toward an effective igbo part-of-speech tagger', ACM Transactions on Asian and LowResource Language Information Processing (TALLIP) 18(4), 1–26.

Patra, B. G., Debbarma, K., Das, D. & Bandyopadhyay, S. (2012), Part of speech (pos) tagger for kokborok, in 'Proceedings of COLING 2012: Posters', pp. 923–932.

Pienaar, W. (2021), Annotation protocol: Morphological analysis (isiZulu). Unpublished Protocol.

Saharia, N., Das, D., Sharma, U. & Kalita, J. (2009), Part of speech tagger for assamese text, in 'Proceedings of the ACL-IJCNLP 2009 Conference Short Papers', pp. 33–36.

Zhu, Y., Vulić, I. & Korhonen, A. (2019), A systematic study of leveraging subword information for learning word representations, in 'Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers)', Association for Computational Linguistics, Minneapolis, Minnesota, pp. 912–932.

## A Résultats complets de la soumission

À la page suivante, nous présentons une analyse détaillée des performances de notre système final sur les données de test. Les résultats sont ventilés par étiquette de catégorie grammaticale, et la colonne la plus à droite (« support ») indique le nombre d'exemples de test par type d'étiquette. Notre système final était un CRF au-dessus d'un bi-LSTM, utilisant des 2-grammes comme caractéristiques d'entrée.

p09-01.png
