> Machine translation (fr) of "Low-Resource Language Modelling of South African Languages" by Stuart Mesham, Luc Hayward, Jared Shapiro, Jan Buys, https://arxiv.org/abs/2104.00772, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Modélisation linguistique à faibles ressources des langues sud-africaines

Stuart Mesham, Luc Hayward, Jared Shapiro, Jan Buys

**Affiliations**  
Stuart Mesham  
Luc Hayward  
Jared Shapiro  
Jan Buys  
Department of Computer Science  
University of Cape Town, South Africa  
,

## Résumé

Les modèles de langage sont la base des modèles actuels basés sur les réseaux de neurones pour la compréhension et la génération du langage naturel. Cependant, les recherches sur les performances intrinsèques des modèles de langage sur les langues africaines ont été extrêmement limitées, ce qui est rendu plus difficile par le manque de grands ensembles de données d'entraînement et d'évaluation standardisés qui existent pour l'anglais et d'autres langues bien dotées en ressources. Dans cet article, nous évaluons les performances des modèles de langage à vocabulaire ouvert sur les langues sud-africaines à faibles ressources, en utilisant le codage par paires d'octets pour gérer la riche morphologie de ces langues. Nous évaluons différentes variantes de modèles n-grammes, de réseaux de neurones artificiels feedforward, de réseaux de neurones artificiels récurrents (RNN) et de transformeurs sur des jeux de données de petite taille. Globalement, les RNN bien régularisés donnent les meilleures performances sur deux jeux de données isiZulu et un jeu de données Sepedi. L'entraînement multilingue améliore encore les performances sur ces ensembles de données. Nous espérons que cette recherche ouvrira de nouvelles voies pour la recherche sur la modélisation multilingue et des langues peu dotées pour les langues africaines.

## 1 Introduction

La modélisation du langage a des applications dans de nombreux domaines du TALN, y compris la traduction automatique, la recherche d'information, la reconnaissance vocale et la réponse aux questions (Wu et al., 2016; Franz et Milch, 2002; Chavula et Suleman, 2016; Ndaba et al., 2016; Kumar et al., 2016). Les améliorations en matière de modélisation du langage ont entraîné une meilleure performance des modèles dans les tâches susmentionnées, faisant de la modélisation du langage un domaine d'étude précieux. Les langues bien dotées en ressources ont bénéficié d'améliorations substantielles en matière de performance de modélisation du langage ces dernières années grâce à de grands modèles neuronaux tels que GPT-2, BERT et XLNet (Radford et al., 2019; Devlin et al., 2019; Yang et al., 2019). Cependant, la plupart des langues africaines sont peu dotées en ressources, et la disponibilité limitée de données d'entraînement de haute qualité rend difficile l'entraînement de grands modèles de langage.

p01-patch01.png

Figure 1 : Exemples de phrases et leurs tokenisations BPE en isiZulu (haut) et Sepedi (bas). Les tokeniseurs utilisent des tailles de vocabulaire BPE de 8000 et 2000 respectivement.

Dans cet article, nous nous concentrons sur les langues sud-africaines du Benue-Congo, qui sont plus dotées de ressources que la plupart des autres langues du Benue-Congo, mais qui restent clairement peu dotées. Les deux groupes de langues sud-africaines comptant le plus grand nombre de locuteurs totaux sont les groupes de langues nguni et sotho-tswana, qui sont étroitement apparentées. En Afrique du Sud, ces langues représentent respectivement 43,3 % et 24,7 % des locuteurs (Africa, 2012). Dans nos sources de données, les langues isiZulu et Sepedi avaient les plus grandes quantités de texte disponibles, respectivement, au sein de ces groupes de langues.

En plus du manque de grandes quantités de données de haute qualité, les langues Bénoué-Congo sont typologiquement très différentes des langues indo-européennes les plus largement étudiées pour la modélisation linguistique. Même dans les grandes études multilingues, les langues africaines sont généralement sous-représentées, si elles sont incluses. Les langues de Benue-Congo sont agglutinantes et morphologiquement riches (Pretorius et Bosch, 2009): la plupart des mots sont constitués par la combinaison d'unités morphologiques plus petites, les relations grammaticales (telles que le sujet ou l'objet) sont indiquées par des changements dans les mots plutôt que la position relative des mots dans la phrase, et tous les noms appartiennent à l'un d'un grand nombre de classes nominales qui régissent le choix de nombreux morphèmes. Cela conduit à un vocabulaire potentiellement très grand et peu dense au niveau des mots, même si les morphèmes ou sous-mots individuels peuvent être plus fréquents dans un corpus (puisqu'ils sont utilisés dans de nombreux mots différents).

Cet article examine l'application des modèles de n-grammes (Chen and Goodman, 1999), des réseaux de neurones artificiels à propagation avant (FFNNs) (Bengio et al., 2003), des réseaux de neurones artificiels récurrents incluant la mémoire à long et court terme (LSTMs; Hochreiter and Schmidhuber, 1997) et des modèles transformeurs (Vaswani et al., 2017) sur l'isiZulu et le sepedi. Nous utilisons l'encodage par paires d'octets (BPE ; Sennrich et al., 2016) pour contrôler la taille du vocabulaire et permettre la modélisation de la langue à vocabulaire ouvert (voir Figure 1), faisant du choix de la taille du vocabulaire un hyperparamètre des modèles.

Nos résultats montrent que la performance relative des différentes classes de modèles est similaire à ce qui a été trouvé dans les travaux précédents sur la modélisation linguistique à petite échelle en anglais et dans d'autres langues. Les RNN bien régulés, l'AWD-LSTM (Merity et al., 2017) et le QRNN (Bradbury et al., 2017), ont la meilleure performance globale, surpassant le Transformer. Les modèles n-gramme, FFNN et LSTM de base ont obtenu de moins bons résultats sur tous les jeux de données. Nous effectuons également une évaluation de l'entraînement multilingue, montrant que l'entraînement sur du texte provenant de plusieurs langues apparentées améliore les performances sans aucune modification de l'architecture du modèle. Les avantages peuvent être observés en utilisant du texte provenant soit du même groupe de langues, soit d'un groupe de langues différent mais apparenté, malgré les différences orthographiques. Le code et les modèles entraînés sont disponibles à l’adresse https://github.com/StuartMesham/low_resource_lm.

## 2 Contexte

Un modèle de langage attribue une probabilité P(W<sub>1</sub><sup>n</sup>) à une séquence de n mots W<sub>1</sub><sup>n</sup> = w<sub>1</sub>, ..., w<sub>n</sub>. La probabilité est généralement décomposée en utilisant la règle de la chaîne pour prédire les mots un à un (de gauche à droite) en attribuant une probabilité à chaque mot pour suivre le contexte donné (Jurafsky et Martin, 2020) :

p02-01.png

## 2.1 Tokenisation sous-mot

Les modèles de langage estiment traditionnellement la probabilité du mot suivant comme une distribution sur un vocabulaire fixe, où le texte d'entrée a été tokenisé en mots, et tous les mots en dehors du vocabulaire remplacés par un jeton spécial inconnu. Les langues Benue-Congo sud-africaines sont fortement agglutinantes, ce qui rend la tokenisation de mots entiers sous-optimale pour la modélisation linguistique en raison de la taille potentiellement importante du vocabulaire et de la rareté des données. En revanche, la tokenisation au niveau des caractères nécessite que le modèle apprenne à modéliser des séquences très longues. Pour mieux représenter la structure des langues, nous utilisons l'encodage par paires d'octets (Gage, 1994; Sennrich et al., 2016) pour décomposer les mots en unités sous-mots en fonction de leur fréquence. La modélisation de langage avec BPE a précédemment été montrée comme performante pour la modélisation de langage à vocabulaire ouvert (Mielke et Eisner, 2019).

L'encodage par paires d'octets est un algorithme de compression qui a été adapté pour la tokenisation de sous-mots. L'algorithme commence avec des jetons au niveau des caractères et trouve des paires de jetons adjacents qui apparaissent le plus fréquemment. Ces paires de jetons sont remplacées par des jetons uniques contenant la concaténation des caractères de chaque jeton. Ce processus est répété jusqu'à ce que la taille de vocabulaire souhaitée soit atteinte (Sennrich et al., 2016). Pour garantir une évaluation équitable du modèle, nous entraînons les tokeniseurs BPE en utilisant uniquement les ensembles d'entraînement. Des exemples de tokenisations BPE en isiZulu et Sepedi sont présentés dans la Figure 1.

## 2.2 Évaluation

La qualité d'un modèle de langage peut être évaluée de manière extrinsèque ou intrinsèque. L'évaluation extrinsèque mesure l'utilité d'un modèle dans une tâche en aval telle que la reconnaissance vocale ou la traduction automatique, tandis que l'évaluation intrinsèque utilise des mesures statistiques pour évaluer la qualité d'un modèle. Dans cet article, nous nous concentrons sur les métriques d'évaluation intrinsèque liées à l'entropie croisée et à la perplexité.

En théorie de l'information, l'entropie représente le nombre moyen d'unités d'information produites par observation (Shannon, 1948). L'entropie croisée d'un modèle de langage sur un échantillon de texte donné W<sub>1</sub><sup>n</sup> est estimée comme

p02-02.png

Les unités d’information étant des bits en raison de la base logarithmique 2 (Jurafsky et Martin, 2020). Plus le modèle se rapproche de la distribution réelle de la langue, plus l'entropie croisée est faible. Les modèles de langage à vocabulaire fixe sont généralement évalués sur la base de la perplexité, qui est calculée comme 2<sup>H(W<sub>1</sub><sup>n</sup>)</sup>. Cependant, les modèles de langage à vocabulaire fermé doivent définir la taille du vocabulaire et traiter tous les autres mots comme inconnus. Par conséquent, la perplexité ne peut pas être comparée directement entre les modèles ayant des vocabulaires différents.

Dans cet article, nous étudions les modèles à vocabulaire ouvert, et nous voulons que le choix de la tokenisation et du vocabulaire soit un choix de modélisation. Cela nécessite une métrique d'évaluation qui est indépendante de la tokenisation.

Comme métrique d'évaluation, nous utilisons les bits par caractère (BPC), une mesure de l'entropie croisée qui est normalisée par la longueur du caractère du texte et est donc indépendante de la tokenisation. La BPC d'un modèle sur un ensemble de test W<sub>1</sub><sup>n</sup> est calculée comme

p03-01.png

où le texte est constitué de c caractères.

## 2.3 Modèles

## 2.3.1 Modèles n-gram

Les modèles de langage n-grammes font l'hypothèse de Markov de restreindre le contexte de prédiction du mot suivant aux n −1 derniers mots (Jurafsky and Martin, 2020). Les n-grammes traditionnels reposent sur diverses méthodes de lissage, parmi lesquelles le lissage de Kneser-Ney modifié s'est avéré offrir les meilleures performances en général (Kneser and Ney, 1995; Chen and Goodman, 1999). La parcimonie augmente à mesure que la taille du n-gramme augmente, ce qui conduit à des limites pratiques sur la taille de n utilisée.

## 2.3.2 Réseaux de neurones artificiels à propagation avant

Les premiers modèles de langage basés sur des réseaux de neurones artificiels reposaient sur des réseaux de neurones à propagation avant (FFNN), qui font également l'hypothèse de Markov et constituent donc en réalité des modèles n-grammes neuralisés (Bengio et al., 2003). L'un des principaux avantages des modèles de langage neuronaux par rapport aux n-grammes est que les embeddings de mots leur permettent de mieux généraliser, car les mots ayant des significations ou des fonctions grammaticales similaires auront des embeddings similaires (Mikolov et al., 2013).

La première couche d'un FFNN prend en entrée la concaténation des embeddings de mots de contexte. La couche de plongement est apprise conjointement avec le reste du modèle et ses poids sont liés à la couche de sortie, conformément à la pratique standard en modélisation de la langue basée sur les RNN. Nous utilisons une unité linéaire rectifiée comme non-linéarité.

## 2.3.3 LSTMs

Les LSTMs (Hochreiter et Schmidhuber, 1997) sont une variante largement utilisée de l'architecture RNN standard permettant de modéliser plus efficacement les dépendances à plus long terme en utilisant un certain nombre de portes ainsi qu'un vecteur mémoire dans la cellule récurrente. Les portes et le vecteur mémoire permettent à l'information de circuler plus efficacement entre les étapes temporelles. Nous utilisons un modèle Basic-LSTM comme base de référence pour les modèles AWD-LSTM et QRNN plus complexes (voir ci-dessous).

Ce modèle est régularisé à l'aide de dropout, qui masque temporairement un sous-ensemble aléatoire de neurones à chaque étape d'entraînement (Srivastava et al., 2014). Cela ajoute du bruit et empêche le modèle de dépendre excessivement de tout neurone particulier. Cependant, l'abandon dans les modèles RNN ne peut pas être appliqué entre les étapes temporelles sur la connexion récurrente car il inhibe la capacité du modèle à conserver les dépendances à long terme, de sorte que l'approche standard consiste à appliquer l'abandon uniquement sur les connexions d'entrée et de sortie (Zaremba et al., 2015). La baseline Basic-LSTM n'utilise pas les techniques de régularisation et d'optimisation plus complexes utilisées par les autres modèles.

## 2.3.4 AWD-LSTM

Le modèle AWD-LSTM (Merity et al., 2018b) est largement utilisé pour la modélisation de langage et constitue la base des modèles de langage de pointe actuels sur de petits jeux de données en anglais sans évaluation dynamique (Takase et al., 2018). Afin de permettre une comparaison équitable entre les modèles, nous n’utilisons pas de pointeur de cache continu (Grave et al., 2017) ou d’évaluation dynamique.

L'AWD-LSTM utilise un certain nombre de techniques d'optimisation et de régularisation améliorées. La régularisation est particulièrement importante dans les contextes à faibles ressources. DropConnect (Wan et al., 2013) est une forme de dropout sur les poids entre états cachés. L’abandon variationnel (Gal et Ghahramani, 2016) génère une fois un masque d’abandon qui est ensuite utilisé sur l’ensemble du passage en avant et en arrière, plutôt que de rééchantillonner à chaque étape temporelle. Le modèle AWD-LSTM utilise une combinaison de DropConnect pour les transitions cachées-cachées au sein du LSTM et de dropout variationnel sur les entrées et les sorties. D'autres techniques utilisées incluent l'utilisation de séquences de rétropropagation de longueur variable, le dropout de mots (masquage de l'intégralité des embeddings de mots), et la régularisation L1 et L2.

## 2.3.5 Réseaux de neurones quasi-récurrents

Les réseaux de neurones quasi-récurrents (QRNNs) (Bradbury et al., 2017) sont une modification des RNN qui paralyse des parties du calcul du RNN et a obtenu des performances similaires ou même légèrement meilleures que l’AWD-LSTM sur certains jeux de données anglais (Merity et al., 2018a). Le QRNN applique des couches convolutionnelles sur l'entrée, suivies d'une fonction de pooling récurrente ressemblant aux portes LSTM. Cela augmente considérablement la vitesse d'entraînement par rapport aux LSTM de tailles similaires.

## 2.3.6 Transformateurs

Le Transformer (Vaswani et al., 2017) présente une autre approche pour accélérer le traitement séquentiel par rapport aux RNN en s'appuyant entièrement sur les mécanismes d'attention (Bahdanau et al., 2015) au lieu des connexions récurrentes pour propager l'information à travers les étapes temporelles. Un mécanisme d'attention peut traiter simultanément toutes les embeddings d'entrée pour une séquence (de longueur fixe) et pondérer sélectivement certaines caractéristiques en fonction d'une fonction apprise.

Le modèle Transformer original a été utilisé pour la traduction et possède une structure encodeur-décodeur (Vaswani et al., 2017). Pour la tâche de modélisation du langage, seule l’architecture du décodeur est utilisée (Liu et al., 2018). Nous suivons l’architecture utilisée par GPT-2 (Radford et al., 2019). Un embedding positionnel appris est ajouté à chaque embedding de token d'entrée. Plusieurs couches, comprenant chacune une sous-couche d'attention et une sous-couche à propagation avant, sont empilées pour créer le modèle plus grand qui peut propager l'information plus efficacement à travers les pas de temps. Dans chaque sous-couche d'attention, plusieurs mécanismes d'attention sont utilisés pour extraire des caractéristiques ; cette stratégie est appelée auto-attention multi-tête (multi-headed self-attention). Enfin, une connexion résiduelle et une normalisation de couche sont appliquées sur chaque sous-couche. Pour régulariser les modèles Transformer nous utilisons un dropout sur tous les poids du modèle.

## 3 Configuration expérimentale

## 3.1 Jeux de données

Nous nous concentrons sur la modélisation linguistique pour l'isiZulu et le Sepedi, mais nous avons traité des données pour les 11 langues officielles sud-africaines non européennes, et nous utilisons les données des autres langues pour l'entraînement multilingue (section 5). Nous utilisons deux sources de jeux de données :

p04-01.png

Tableau 1 : Taille des ensembles de données, en milliers de mots, après prétraitement Les ensembles de validation et de test de chaque corpus sont à peu près de taille égale.

NCHLT: Nous utilisons les corpus du projet de texte du Centre national pour la technologie du langage humain (NCHLT) (Eiselen et Puttkammer, 2014) mis à disposition par le Centre sud-africain pour les ressources linguistiques numériques (SADiLaR). Des corpus de textes monolingues sont disponibles pour les 11 langues officielles de l'Afrique du Sud. Nous avons traité les corpus pour les langues Nguni (isiZulu, Siswati, isiNdebele et isiXhosa) et les langues Sotho-Tswana (Sesotho, Sepedi, Setswana), ainsi que Xitsonga et Tshivenda, les deux autres langues Benue-Congo. Une proportion significative de ces textes ont été extraits de sites web gouvernementaux. Les corpus varient en taille de 1 à 3 millions de tokens. Sepedi et isiZulu ont les plus grands ensembles de données dans leurs groupes linguistiques respectifs.

Les articles de presse du journal isiZulu Isolezwe, l'un des plus grands quotidiens en langue africaine d'Afrique du Sud, ont été extraits et consolidés par l'initiative Newstools. Il s’agit du plus grand corpus de journaux accessible au public parmi les langues que nous considérons et dont nous avons connaissance. L'ensemble de données a une taille similaire au corpus NCHLT isiZulu mais fournit un second domaine d'évaluation.

Nous avons effectué un certain nombre d'étapes de prétraitement et de normalisation des données. Nous avons supprimé les instances de lignes en anglais, HTML et Javascript, ainsi que d'autres données répétitives ou erronées, car celles-ci ne se trouveraient pas naturellement dans le langage général. Chaque jeu de données a été divisé en un ensemble d'entraînement, de validation et de test en utilisant une répartition de 80% / 10% / 10%. Les divisions ont été réalisées en utilisant des blocs séquentiels pour préserver l'ordre des phrases. Le tableau 1 compare les tailles des ensembles de données.

## 3.2 Mise en œuvre et optimisation du modèle

Le prétraitement BPE pour tous les modèles utilise la bibliothèque de tokenizers HuggingFace.

## 3.2.1 Modèles n-gram

Nous utilisons un modèle de langage n-gramme avec un lissage Kneser-Ney (Chen et Goodman, 1999) modifié, tel qu'implémenté dans KenLM. Nous avons ajusté les modèles en testant des tailles de vocabulaire BPE allant de 100 à 10000 et des ordres de n-grammes de 2 à 6. Les modèles isiZulu et Sepedi ont obtenu les meilleurs résultats avec des tailles de vocabulaire BPE de 500 et 2000 respectivement. Pour tous les ensembles de données, un ordre de n-gramme de 6 a donné les meilleures performances.

## 3.2.2 Réseaux de neurones artificiels à propagation avant

Nous avons implémenté un modèle de langage de réseau de neurones feed-forward (FFNN) afin qu'il puisse être entraîné d'une manière similaire aux modèles de langage RNN et Transformer. Les données d'entraînement sont divisées en morceaux de 64 jetons et mises en lots pour permettre le traitement parallèle. Nous suivons la configuration d'optimisation et de régularisation de la baseline FFNN utilisée par Chiu et Rush (2020). Nous utilisons un calendrier de décroissance du taux d'apprentissage où le taux d'apprentissage est multiplié par 0,25 après chaque époque si la perte de validation ne s'améliore pas. Les modèles ont été entraînés pendant 50 époques avec une taille de lot de 32 et une décroissance de poids d'AdamW de 0,01. Les embeddings de mots et les couches cachées avaient une taille de 500.

En utilisant une recherche par grille, nous avons évalué des tailles de vocabulaire BPE de 1000 et de 2000 à 10 000 avec un intervalle de 2000, des ordres de n-gramme {2, 4, 6}, des tailles de plongement lexical et de couche cachée dans la plage {500, 2500} avec un intervalle de 250, des taux d'abandon de {0,3, 0,5} et {2, 4, 6} couches cachées.

Pour NCHLT isiZulu et NCHLT Sepedi, une taille de vocabulaire BPE de 8000 a donné les meilleures performances, et sur Isolezwe 10 000 a donné les meilleures performances. Pour Isolezwe et NCHLT isiZulu, un ordre de n-gramme de 2 a été le meilleur et pour NCHLT Sepedi un ordre de 4. Nous n'avons pas pu trouver une explication pleinement satisfaisante de pourquoi le FFNN n'a pas mieux performé avec des ordres de n-grammes plus élevés.

## 3.2.3 LSTMs

Nous utilisons l'implémentation PyTorch de l'AWD-LSTM (Merity et al., 2018b). Nous avons pris les hyperparamètres de Merity et al. (2018b) sur le jeu de données au niveau des mots WikiText 2 comme point de départ pour l'ajustement de nos modèles, car sa taille est comparable à celle de notre jeu de données. Nous avons effectué une recherche partielle en grille sur la taille de plongement {400,800}, la taille de la couche cachée {1150, 1200, 1550}, le nombre de couches {1, 2, 3, 4}, le taux d'apprentissage {5, 10, 30}, la taille de lot {40, 80}, la taille du vocabulaire {2500, 5000, 7500, 10000} ainsi que le taux de dropout {0 - 0.7} et la chute de poids {0 - 0.5} (tous deux par incréments de 0.1) et les valeurs de régularisation L1/L2 {0, 1, 2}. Le développement du modèle a été principalement fait sur le corpus isiZulu NCHLT. La majeure partie de l'amélioration provenait de l'augmentation de la taille totale du modèle, soit en augmentant le nombre de couches cachées, soit en augmentant la taille du plongement d'entrée. La modification de la taille du vocabulaire BPE n'a pas eu d'effet significatif sur la performance. Le LSTM de base a été ajusté de manière similaire, à l'exclusion des techniques de régularisation qu'il n'implémente pas.

p05-02.png

Figure 2: La perte de validation de la LSTM de base (rose), AWD-LSTM (gris) et QRNN (bleu) lors de l'entraînement sur l'ensemble de données NCHLT isiZulu.

## 3.2.4 QRNN

Le QRNN est également implémenté dans les packages AWD-LSTM. Nous avons ajusté la taille de plongement, la taille du vocabulaire, le nombre de couches cachées et la taille de lot, en utilisant des plages similaires à celles du AWD-LSTM. Les meilleurs QRNN utilisaient une taille de plongement de 800, des tailles de couche cachée de 1550 et 4 couches cachées.

La figure 2 montre comment la perte de validation change alors que les modèles basés sur RNN (Basic LSTM, AWD-LSTM et QRNN) s'entraînent sur le corpus isiZulu du NCHLT. Le graphique montre comment la perte du QRNN diminue plus rapidement que celle de l'AWD-LSTM. Le Basic LSTM s'entraîne initialement plus vite, mais surajuste ensuite de manière drastique.

## 3.2.5 Transformateurs

Nous avons utilisé l'implémentation PyTorch de GPT-2 (Radford et al., 2019) fournie par la bibliothèque open-source HuggingFace transformers. Les données d'entraînement ont été transmises au modèle par blocs de 128 jetons consécutifs avec une taille de lot de 32, créés à l'aide d'une fenêtre glissante sur les données d'entraînement avec une foulée de 16 jetons. L'évaluation du modèle a été effectuée en utilisant une taille de bloc d'entrée de 128 avec un pas de 64.

Pour l'ajustement des hyper-paramètres, les modèles ont été entraînés pendant jusqu'à 200k étapes, avec évaluation sur un ensemble de validation toutes les 5k étapes. L'entraînement a été arrêté prématurément si la perte de validation n'a pas diminué après quatre évaluations successives. Les tailles du modèle et du vocabulaire ont été ajustées en premier avec peu de régularisation pour s'assurer que les modèles avaient suffisamment de capacité pour surajuster les données. Des quantités croissantes de régularisation ont ensuite été appliquées jusqu'à ce que le modèle ne soit plus trop adapté aux données.

Nous avons utilisé 8 couches cachées et 8 têtes d'attention. Les expériences préliminaires ont montré que le modèle était relativement insensible au nombre de couches cachées et au nombre de têtes d'attention. Nous avons utilisé un taux d'apprentissage initial de 10<sup>-4</sup> avec un programme de taux d'apprentissage qui diminue linéairement jusqu'à 0 au cours de l'entraînement. Dans les 3 corpus, les modèles les plus performants avaient une taille de couche cachée de 256, un dropout de 0,3 et une décroissance de poids de 0,2. Les modèles isiZulu et Sepedi ont obtenu les meilleurs résultats avec des tailles de vocabulaire BPE de 8000 et 2000 respectivement.

## 4 Résultats et discussion

## 4.1 Résultats

Tous les résultats de l'ensemble de test sont donnés dans le Tableau 2. Les modèles de langage n-grammes et FFNN ont présenté des performances assez similaires entre eux à travers les jeux de données et les langues, même si les FFNN utilisaient des ordres de n-grammes plus petits. Sur les ensembles de données isiZulu, le FFNN a obtenu des résultats légèrement meilleurs que les modèles n-gram, tandis que sur les ensembles de données Sepedi, le modèle n-gram a obtenu de meilleurs résultats. Sur tous les ensembles de données, nous avons constaté que les modèles n-grammes avaient tendance à mieux performer avec des tailles de vocabulaire BPE plus petites, tandis que les modèles FFNN ont mieux performé avec des tailles de vocabulaire plus grandes.

Les performances des modèles AWD-LSTM et QRNN étaient étroitement assorties (à moins de 0,005 BPC) dans tous les ensembles de données, le QRNN étant légèrement plus performant sur les deux ensembles de données NCHLT et l’AWD-LSTM sur l’ensemble de données Isolezwe. Le LSTM de base a eu des performances nettement inférieures aux autres, avec des résultats proches de, ou même pires que, ceux des modèles n-gram et FFNN.

p06-01.png

Figure 3 : Résultats de l’ensemble de tests, représentés graphiquement pour montrer le rendement relatif des modèles sur chacun des trois ensembles de données (moins c’est mieux). L’AWD-LSTM et le QRNN surpassent constamment les autres modèles, bien qu’ils soient très proches l’un de l’autre. Ils sont suivis par le Transformer, tandis que l’n-gram, le FFNN et le Basic-LSTM obtiennent des résultats nettement moins bons.

Les modèles transformeurs ont atteint des performances compétitives sur tous les jeux de données, mais ont été surpassés par le QRNN et l'AWD-LSTM. Nous émettons l'hypothèse que la raison principale est que ces modèles ont utilisé des techniques de régularisation plus sophistiquées que notre mise en œuvre de Transformer n'a pas utilisé. De plus, les RNN avaient plus de paramètres, mais la performance du Transformer ne s'est pas améliorée avec plus de paramètres dans nos expériences.

## 4.2 Discussion

Les résultats montrent que la performance relative des modèles est similaire aux résultats de modélisation de la langue précédemment rapportés sur les ensembles de données anglais PTB et WikiText2 largement utilisés (Merity et al., 2017), qui sont de taille comparable à nos corpus. En ce qui concerne la performance du Transformer, il a été rapporté qu'une architecture Transformer modifiée avec récurrence au niveau des segments peut obtenir des résultats similaires à ceux de l'AWD-LSTM lorsqu'elle est ajustée finement en utilisant les mêmes techniques de régularisation sophistiquées (Dai et al., 2019), mais d'autres chercheurs ont eu du mal à reproduire ces résultats de manière indépendante.

Nous avons constaté que la performance relative des modèles de langage était similaire sur les trois ensembles de données (Figure 3). Cela étaye l'hypothèse selon laquelle les mêmes modèles auraient probablement de bonnes performances sur toutes les langues des groupes linguistiques Nguni et Sotho-Tswana. Les modèles AWD-LSTM et QRNN ont montré des performances constamment proches, suivis par le modèle transformeur sur tous les jeux de données. Les modèles restants n-gram, FFNN et Basic-LSTM avaient des performances relatives différentes sur les jeux de données, sans schéma cohérent, bien que les modèles n-gram et FFNN soient plus proches l'un de l'autre. La mauvaise performance des modèles n-gram et FFNN représente un compromis entre le temps d'apprentissage et la performance du modèle. Si le temps d'entraînement était un facteur, une performance réduite pourrait être acceptée afin de produire des modèles plus rapidement. Les modèles de n-grammes sont également beaucoup plus rapides lorsqu'ils sont interrogés dans des applications en aval.

p07-01.png

Tableau 2 : Résultats de modélisation de langage sur les corpus isiZulu et Sepedi, rapportés en bits-par-caractère (BPC). La taille du vocabulaire BPE et le nombre de paramètres de chaque modèle sont également rapportés.

## 5 Modèles multilingues

En tant qu'expérience supplémentaire, nous étudions le potentiel de la modélisation linguistique multilingue en concaténant des données d'entraînement de plusieurs langues et en évaluant sur les mêmes langues cibles que précédemment. Pour des raisons pratiques, nous n'entraînons que des modèles Transformer pour cette expérience. Nous utilisons les corpora NCHLT car ils fournissent du texte dans le même domaine dans toutes les langues sud-africaines.

Nous entraînons des modèles dans un certain nombre de configurations différentes. En particulier, nous avons voulu comparer l'effet de l'entraînement sur des langues supplémentaires du même groupe linguistique (isiZulu : toutes les langues Nguni ; Sepedi : toutes les langues Sotho-Tswana) par rapport à l'entraînement sur des langues de l'autre groupe linguistique (isiZulu : langues Sotho-Tswana ; Sepedi : langues Nguni). Enfin, nous avons également évalué un modèle entraîné sur toutes les 9 langues sud-africaines du groupe Benue-Congo du corpus NCHLT. Les hyperparamètres du modèle ont été ajustés séparément dans chaque cas.

Les résultats sont présentés dans la Figure 4. Pour les deux langues cibles, la concaténation de données d'apprentissage provenant d'autres langues du Bénoué-Congo améliore les performances. En général, l'entraînement sur plus de langues améliore les performances, quel que soit le groupe de langues. Dans le cas du Sepedi comme langue cible, la concaténation des autres langues Sotho-Tswana donne une plus grande amélioration des performances que la concaténation des langues Nguni. D'autre part, pour l'isiZulu, les résultats de l'inclusion de données supplémentaires de la même ou de l'autre famille linguistique étaient similaires. Pour les modèles isiZulu et Sepedi, les meilleures performances sont obtenues en concaténant les données de toutes les langues. Nous émettons l'hypothèse que le transfert peut être plus efficace des langues écrites disjonctivement (Sotho-Tswana) aux langues écrites conjonctivement (Nguni) que l'inverse, mais cela doit être étudié plus loin. Nos résultats suggèrent que l'utilisation de données provenant de plusieurs langues est une voie prometteuse pour l'avenir de la modélisation des langues sud-africaines.

p07-02.png

Figure 4 : Résultats de modélisation de langage multilingue, rapportés en bits-par-caractère (BPC), évalués sur les ensembles de test isiZulu et Sepedi. Les modèles ont été entraînés sur la langue cible (Monolingue), et également sur plusieurs langues du même groupe linguistique (Nguni et Sotho-Tswana, respectivement), des langues de l'autre groupe linguistique, ou sur du texte issu de toutes les 9 langues officielles non européennes d'Afrique du Sud.

## 6 Conclusions

Les expériences menées dans cet article ont démontré que les techniques de régularisation améliorées et les architectures de modèles développées sur des jeux de données anglais relativement petits améliorent également les performances de modélisation linguistique lorsqu'elles sont appliquées à des langues africaines telles que l'isiZulu et le Sepedi. Les modèles AWD-LSTM et QRNN ont obtenu des performances nettement supérieures à celles des autres modèles. Comme prévu, les n-grammes et les PFNN, ainsi que le LSTM de base, ont sous-performé les modèles les plus avancés. Cependant, les modèles les plus puissants sont plus coûteux sur le plan informatique. Nos résultats suggèrent que d'autres améliorations dans la modélisation linguistique basée sur RNN et Transformer seraient probablement directement applicables aux langues africaines à faibles ressources. De plus, nous avons montré que BPE est une méthode efficace pour la modélisation de langage à vocabulaire ouvert à travers plusieurs modèles, tenant efficacement compte des grandes tailles de vocabulaire (au niveau des mots) des langues africaines agglutinantes. Enfin, nous avons montré que la modélisation multilingue des langues est une direction prometteuse pour la recherche future, car de nombreuses langues africaines se trouvent dans des groupes de langues étroitement liées qui pourraient bénéficier d'une telle approche.

## Remerciements

Ce travail repose sur des recherches soutenues en partie par la National Research Foundation d'Afrique du Sud (Numéro de subvention : 129850) et le South African Centre for High Performance Computing.

## Notes

1 Les langues bénoué-congolaises constituent une subdivision de la famille de langues nigéro-congolaises. La plupart des langues Bénoué-Congo font partie de ce que les linguistes appellent les sous-familles bantoues ou bantoïdes.

2 La typologie fait référence aux propriétés linguistiques et à la caractérisation d’une langue.

3 Cette méthode est particulièrement utile car elle est appliquée une seule fois aux matrices de poids avant le passage en avant et en arrière, ce qui permet l'utilisation d'implémentations RNN en boîte noire telles que cuDNN LSTM de NVIDIA, qui peuvent être beaucoup plus rapides grâce à des optimisations matérielles (Merity et al., 2018b).

4 Les jeux de données sont disponibles à https://repo.sadilar.org/handle/20.500.12185/7

5 Disponible sur https://github.com/newstools

6 https://github.com/huggingface/tokenizers

7 Disponible sur https://github.com/kpu/kenlm

8 Disponible à l'adresse https://github.com/salesforce/awd-lstm-lm

9 https://huggingface.co/transformers/

10 https://twitter.com/srush_nlp/status/1245825437240102913

## Références

Statistics South Africa. 2012. Census 2011, Census in Brief. Statistics South Africa, Pretoria.

Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. 2015. Neural machine translation by jointly learning to align and translate. In 3rd International Conference on Learning Representations, ICLR 2015.

Yoshua Bengio, Réjean Ducharme, Pascal Vincent, and Christian Jauvin. 2003. A neural probabilistic language model. Journal of machine learning research, 3(Feb):1137–1155.

James Bradbury, Stephen Merity, Caiming Xiong, and Richard Socher. 2017. Quasi-Recurrent Neural Networks. In International Conference on Learning Representations.

Catherine Chavula and Hussein Suleman. 2016. Assessing the impact of vocabulary similarity on multilingual information retrieval for bantu languages. In Proceedings of the 8th Annual Meeting of the Forum on Information Retrieval Evaluation, FIRE '16, page 16–23, New York, NY, USA. Association for Computing Machinery.

Stanley F Chen and Joshua Goodman. 1999. An empirical study of smoothing techniques for language modeling. Computer Speech & Language, 13(4):359–394.

Justin Chiu and Alexander Rush. 2020. Scaling hidden Markov language models. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 1341–1349, Online. Association for Computational Linguistics.

Zihang Dai, Zhilin Yang, Yiming Yang, Jaime Carbonell, Quoc Le, and Ruslan Salakhutdinov. 2019. Transformer-XL: Attentive language models beyond a fixed-length context. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 2978–2988, Florence, Italy. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Roald Eiselen and Martin Puttkammer. 2014. Developing text resources for ten south African languages. In Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC'14), pages 3698–3703, Reykjavik, Iceland. European Language Resources Association (ELRA).

Alexander Franz and Brian Milch. 2002. Searching the web by voice. In Proceedings of the 19th International Conference on Computational Linguistics - Volume 2, COLING '02, page 1–5, USA. Association for Computational Linguistics.

Philip Gage. 1994. A new algorithm for data compression. C Users Journal, 12(2):23–38.

Yarin Gal and Zoubin Ghahramani. 2016. A theoretically grounded application of dropout in recurrent neural networks. In Proceedings of the 30th International Conference on Neural Information Processing Systems, NIPS'16, page 1027–1035, Red Hook, NY, USA. Curran Associates Inc.

Edouard Grave, Armand Joulin, and Nicolas Usunier. 2017. Improving neural language models with a continuous cache. In International Conference on Learning Representations.

Sepp Hochreiter and Jürgen Schmidhuber. 1997. Long short-term memory. Neural computation, 9(8):1735–1780.

Daniel Jurafsky and James H Martin. 2020. N-gram Language Models. In Speech and Language Processing, 3 edition, chapter 3. Online Draft.

Reinhard Kneser and Hermann Ney. 1995. Improved backing-off for M-gram language modeling. In ICASSP, IEEE International Conference on Acoustics, Speech and Signal Processing - Proceedings, volume 1, pages 181–184. IEEE.

Ankit Kumar, Ozan Irsoy, Peter Ondruska, Mohit Iyyer, James Bradbury, Ishaan Gulrajani, Victor Zhong, Romain Paulus, and Richard Socher. 2016. Ask me anything: Dynamic memory networks for natural language processing. In Proceedings of the 33rd International Conference on International Conference on Machine Learning - Volume 48, ICML'16, page 1378–1387. JMLR.org.

Peter J. Liu, Mohammad Saleh, Etienne Pot, Ben Goodrich, Ryan Sepassi, Lukasz Kaiser, and Noam Shazeer. 2018. Generating wikipedia by summarizing long sequences. In International Conference on Learning Representations.

Stephen Merity, Nitish Shirish Keskar, and Richard Socher. 2018a. An Analysis of Neural Language Modeling at Multiple Scales. CoRR.

Stephen Merity, Nitish Shirish Keskar, and Richard Socher. 2018b. Regularizing and optimizing LSTM language models. In International Conference on Learning Representations.

Stephen Merity, Bryan Mccann, and Richard Socher. 2017. Revisiting Activation Regularization for Language RNNs. CoRR.

Sebastian J Mielke and Jason Eisner. 2019. Spell once, summon anywhere: A two-level open-vocabulary language model. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 33, pages 6843–6850.

Tomas Mikolov, Ilya Sutskever, Kai Chen, Greg S Corrado, and Jeff Dean. 2013. Distributed representations of words and phrases and their compositionality. In C. J. C. Burges, L. Bottou, M. Welling, Z. Ghahramani, and K. Q. Weinberger, editors, Advances in Neural Information Processing Systems 26, pages 3111–3119. Curran Associates, Inc.

B. Ndaba, H. Suleman, C. M. Keet, and L. Khumalo. 2016. The effects of a corpus on isizulu spellcheckers based on n-grams. In 2016 IST-Africa Week Conference, pages 1–10.

Laurette Pretorius and Sonja Bosch. 2009. Exploiting cross-linguistic similarities in Zulu and Xhosa computational morphology. In Proceedings of the First Workshop on Language Technologies for African Languages, pages 96–103, Athens, Greece. Association for Computational Linguistics.

Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, and Ilya Sutskever. 2019. Language models are unsupervised multitask learners. Technical report, OpenAI.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016. Neural machine translation of rare words with subword units. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1715–1725, Berlin, Germany. Association for Computational Linguistics.

C. E. Shannon. 1948. A Mathematical Theory of Communication. Bell System Technical Journal, 27(3):379–423.

Nitish Srivastava, Geoffrey Hinton, Alex Krizhevsky, Ilya Sutskever, and Ruslan Salakhutdinov. 2014. Dropout: a simple way to prevent neural networks from overfitting. The journal of machine learning research, 15(1):1929–1958.

Sho Takase, Jun Suzuki, and Masaaki Nagata. 2018. Direct output connection for a high-rank language model. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 4599–4609, Brussels, Belgium. Association for Computational Linguistics.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Ł ukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. In I. Guyon, U. V. Luxburg, S. Bengio, H. Wallach, R. Fergus, S. Vishwanathan, and R. Garnett, editors, Advances in Neural Information Processing Systems 30, pages 5998–6008. Curran Associates, Inc.

Li Wan, Matthew Zeiler, Sixin Zhang, Yann Le Cun, and Rob Fergus. 2013. Regularization of neural networks using dropconnect. In International conference on machine learning, pages 1058–1066.

Yonghui Wu, Mike Schuster, Zhifeng Chen, Quoc V. Le, Mohammad Norouzi, Wolfgang Macherey, Maxim Krikun, Yuan Cao, Qin Gao, Klaus Macherey, Jeff Klingner, Apurva Shah, Melvin Johnson, Xiaobing Liu, Łukasz Kaiser, Stephan Gouws, Yoshikiyo Kato, Taku Kudo, Hideto Kazawa, Keith Stevens, George Kurian, Nishant Patil, Wei Wang, Cliff Young, Jason Smith, Jason Riesa, Alex Rudnick, Oriol Vinyals, Greg Corrado, Macduff Hughes, and Jeffrey Dean. 2016. Google's neural machine translation system: Bridging the gap between human and machine translation. CoRR, abs/1609.08144.

Zhilin Yang, Zihang Dai, Yiming Yang, Jaime Carbonell, Russ R Salakhutdinov, and Quoc V Le. 2019. Xlnet: Generalized autoregressive pretraining for language understanding. In Advances in Neural Information Processing Systems, volume 32, pages 5753–5763. Curran Associates, Inc.

Wojciech Zaremba, Ilya Sutskever, and Oriol Vinyals. 2015. Recurrent Neural Network Regularization. CoRR.
