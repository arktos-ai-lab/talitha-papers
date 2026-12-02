> Machine translation (fr) of "Phoneme Recognition through Fine Tuning of Phonetic Representations: a Case Study on Luhya Language Varieties" by Kathleen Siminyu, Xinjian Li, Antonios Anastasopoulos, David Mortensen, Michael R. Marlo, Graham Neubig, https://arxiv.org/abs/2104.01624, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Reconnaissance phonémique par affinement des représentations phonétiques : une étude de cas sur les variétés linguistiques Luhya

Kathleen Siminyu, Xinjian Li, Antonios Anastasopoulos, David Mortensen, Michael R. Marlo, Graham Neubig

**Affiliations**  
Kathleen Siminyu⋆  
Xinjian Li†  
Antonios Anastasopoulos‡  
David Mortensen†  
Michael R. Marlo#  
Graham Neubig†  
⋆Georgia Institute of Technology  
†Carnegie Mellon University  
‡George Mason University  
#University of Missouri  


## Résumé

Les modèles pré-entraînés sur plusieurs langues ont montré une promesse significative pour améliorer la reconnaissance vocale, en particulier pour les langues à faibles ressources. Dans ce travail, nous nous concentrons sur la reconnaissance phonémique à l'aide d'Allosaurus, une méthode de reconnaissance multilingue basée sur l'annotation phonétique, qui intègre la connaissance phonologique à travers une couche allophone dépendante de la langue qui associe un ensemble phonétique universel étroit aux phonèmes qui apparaissent dans chaque langue. Pour évaluer dans un scénario réel difficile, nous constituons des jeux de données de reconnaissance de phones pour le Bukusu et le Saamia, deux variétés du groupe de langues Luhya de l'ouest du Kenya et de l'est de l'Ouganda. À notre connaissance, ces ensembles de données sont les premiers du genre. Nous réalisons des expériences similaires sur l'ensemble de données d'une langue Tangkhulic en voie de disparition, East Tusom, une variété de langue tibéto-birmane parlée principalement en Inde. Nous explorons à la fois la reconnaissance zero-shot et la reconnaissance few-shot en utilisant des ensembles de données de tailles variables (10 à 1000 énoncés). Nous constatons que l'ajustement fin d'Allosaurus, même avec seulement 100 énoncés, conduit à des améliorations significatives des taux d'erreur de phone.

## Mots-clés

Reconnaissance de la parole multilingue, langues à faibles ressources, phonologie

## 1. Introduction

Bien que la reconnaissance vocale ait fait d'énormes progrès, la reconnaissance automatique de la parole (RAP) sur des langues avec très peu de texte transcrit reste une tâche ardue. L'une des directions les plus prometteuses dans le traitement de la parole à faibles ressources implique des modèles de pré-entraînement, à la fois pour améliorer l'ASR à faibles ressources lui-même et pour utiliser l'ASR comme tâche auxiliaire pour améliorer les résultats dans d'autres paramètres de tâches à faibles ressources. Par exemple, Wiesner et al. [1] explorent le pré-entraînement par rétro-traduction pour l'ASR de bout en bout, tandis que Stoian et al. [2], Bansal et al. [3] utilisent l'ASR comme tâche auxiliaire pour améliorer les résultats de la traduction de la parole en texte avec peu de ressources. Récemment, Baevski et al [4] ont introduit wav2vec 2.0, qui peut être utilisé pour obtenir de bonnes performances ASR en ajustant finement sur aussi peu que 10 minutes d'audio transcrit. De plus, le pré-entraînement a été combiné avec l'apprentissage multilingue ; Wang et al. [5] améliorent l'apprentissage par transfert interlingue pour l'ASR avec la traduction de la parole, tandis que Hsu et al. [6] formulent l'ASR pour différentes langues comme différentes tâches et utilisent un algorithme de méta-apprentissage indépendant du modèle (MAML) pour apprendre les différents paramètres d'initialisation.

Néanmoins, l'apprentissage multilingue efficace des modèles acoustiques et linguistiques est difficile, étant donné les différences sous-jacentes entre les langues dans la prononciation et le lexique respectivement. Pour aider à atténuer les problèmes causés par les différences de prononciation, Li et al. [7] ont récemment proposé un modèle (Allosaurus ; détails dans §2), qui calcule une distribution de phones universelle à toutes les langues à l'aide d'un encodeur ASR standard, puis la convertit en une distribution de phonèmes spécifique à la langue. Les phonèmes sont les sons qui soutiennent les contrastes lexicaux dans une langue particulière; les phones sont les sons qui sont physiquement prononcés (qui sont en grande partie indépendants de la langue); et les allophones sont l'ensemble des phones qui correspondent à un phonème particulier. Cette méthode a montré des promesses à la fois pour la reconnaissance sur les jeux de données sur lesquels le modèle a été pré-entraîné, et également pour l'adaptation zéro-shot à de nouvelles langues, où elle a été testée sur des langues pour lesquelles aucun jeu de données d'entraînement n'était disponible.

Cependant, dans des environnements réalistes à faibles ressources, il est courant d'avoir une petite quantité de données d'entraînement dans la langue à laquelle nous aimerions nous adapter. Notre travail examine la question suivante : « étant donné un modèle acoustique pré-entraîné et un reconnaisseur de phones basé sur des représentations de phones universelles, à quelle vitesse peut-il être adapté pour effectuer une reconnaissance de phones raisonnable dans une nouvelle langue ? » Pour examiner cette question, nous effectuons à la fois la reconnaissance zero-shot et l'ajustement fin en utilisant des jeux de données de tailles variant entre 10 et 1000 énoncés. En tant que deuxième contribution importante, nous constituons des jeux de données de reconnaissance de phones pour le Bukusu et le Saamia, deux variétés de Luhya, un groupe de langues bantoues largement parlées au Kenya et en Ouganda ; à notre connaissance, ce sont les premiers jeux de données de ce type. En utilisant ces ensembles de données, nous effectuons des expériences de réglage fin et trouvons à la fois des résultats de zéro-shot respectables et des améliorations rapides avec de très petites quantités d'adaptation, démontrant l'utilité de réglage fin des représentations phonétiques universelles comme méthode pour construire des modèles ASR à très faible ressources. Nous réalisons également des expériences similaires sur l'ensemble de données d'une langue Tangkhulic en voie de disparition, East Tusom, une variété de langue tibéto-birmane parlée principalement en Inde.

Brièvement résumé, avec ce travail nous:

fournir un banc d'essai de reconnaissance de phonèmes sur le Bukusu et le Saamia, deux variétés de langues Luhya sous-dotées en ressources, ainsi que le East Tusom, une variété de langue Tibeto-Birmane en danger

montrer que l'ajustement fin d'Allosaurus peut conduire à des réductions du taux d'erreur de phones (PER) de plus de 40 %, et

montrer que l'ajustement fin few-shot utilisant seulement 100 énoncés transcrits peut conduire à des réductions de PER allant jusqu'à 59%

## 2. Méthodologie

## 2.1 Couche d'Allosaurus

Allosaurus, (Figure 1; [7]), comprend un encodeur et un prédicteur de phones indépendants de la langue, une couche allophone dépendante de la langue et une fonction de perte associée à chaque langue. Cette combinaison rend Allosaurus approprié pour la reconnaissance multilingue des phonèmes, car elle lui permet de gérer les phonèmes tout en modélisant les phones sous-jacents, contrairement aux autres modèles multilingues traditionnels. L'encodeur produit d'abord la distribution h ∈ R<sup>|Puni|</sup> sur l'inventaire phonique universel P<sub>uni</sub>, puis la couche allophone transforme h en distribution phonémique g<sup>i</sup> ∈ R<sup>|Qi|</sup> de chaque langue. La couche d'allophones utilise une matrice d'allophones entraînable W<sup>i</sup> ∈ R<sup>|Qi|×|Puni|</sup> pour décrire les allophones de manière similaire à la matrice signature S<sup>i</sup> = {0, 1}<sup>|Qi|×|Puni|</sup> qui décrit l'association des phones et des phonèmes dans chaque langue L<sub>i</sub>. La matrice allophone W<sup>i</sup> est d'abord initialisée avec S<sup>i</sup>, et peut être optimisée pendant le processus d'entraînement. Une pénalité L2 est ajoutée pour pénaliser la divergence par rapport à la matrice de signature originale S<sup>i</sup>. La couche allophonique calcule sa distribution de logits g<sup>i</sup> en trouvant la réalisation allophonique la plus probable dans P<sub>uni</sub> par maxpooling.

p02-01.png

Figure 1 : Allosaurus (un modèle multilingue de reconnaissance de phonèmes pré-entraîné) prédit sur un inventaire de phones partagé, puis associe à des phonèmes spécifiques à la langue avec une couche allophone.

p02-02.png

où g<sup>i</sup><sub>j</sub> ∈ R est le logit du j-ème phonème dans g<sup>i</sup> pour la langue L<sub>i</sub>, w<sup>i</sup><sub>j,k</sub> ∈ R est la cellule (j, k) de la matrice des allophones W<sup>i</sup>, h<sub>k</sub> ∈ R est le logit du k-ème phone dans h. Intuitivement, si le j-ème phonème a le k-ème phone comme allophone, w<sup>i</sup><sub>j,k</sub> serait proche de 1, sinon w<sup>i</sup><sub>j,k</sub> serait proche de 0. Par conséquent, le logit phonémique de g<sup>i</sup><sub>j</sub> est déterminé par le plus grand logit allophonique h<sub>k</sub>. La distribution des phonèmes g<sup>i</sup> est ensuite introduite dans la fonction de perte. Cette méthode de prédiction de phonème peut être utilisée avec n'importe quel système ASR multilingue sous-jacent. Ici, les paramètres sont optimisés en minimisant la perte CTC, Graves et al [8], pour toutes les langues d'apprentissage, avec l'ajout d'une régularisation de la couche allophone contrôlée par l'hyperparamètre α.

p02-03.png

## 2.2. Reconnaissance universelle de phones

Non seulement la couche allophone fait abstraction des phonèmes spécifiques à la langue, ce qui contribue à l'amélioration de la modélisation acoustique multilingue, mais le modèle nous donne également la capacité de prédire les phonèmes universels eux-mêmes. En appliquant une stratégie de décodage glouton sur la distribution de phones h, nous pouvons obtenir une séquence de phones dans laquelle tous les phones Puni dans les langues d'entraînement sont candidats. Combiné avec de grands ensembles de langues d'entraînement, l'inventaire universel couvre la plupart des phones étroits communs apparaissant dans la plupart des langues.

De plus, ce protocole peut prendre en compte les inventaires de phones déjà créés pour de nombreuses langues dans le monde par des linguistes. Par exemple, PHOIBLE [9] est une base de données d'inventaires de phones pour plus de 2000 langues et dialectes, permettant à notre modèle d'être appliqué à ces langues avec un certain degré d'exactitude. Si l'inventaire de phones pour la langue L<sub>i</sub> est P<sub>i</sub>, nous pouvons restreindre le décodeur à ne produire que des phones dans P<sub>i</sub> ∩ P<sub>uni</sub> en filtrant les autres phones. Lorsque l'inventaire universel P<sub>uni</sub> couvre les phones les plus fréquents dans le monde, on peut s'attendre à ce que P<sub>i</sub> ≈ P<sub>i</sub> ∩ P<sub>uni</sub>.

## 2.3. Affinement des représentations phonétiques universelles

Dans Li et al. [7], les représentations phonétiques universelles ont été testées dans un cadre de zero-shot, où le modèle a été utilisé tel quel sur des langues n'apparaissant pas dans les données d'entraînement. Cependant, dans de nombreux cas, une petite quantité de données étiquetées existe dans la langue cible que nous souhaitons reconnaître. Dans cet article, nous proposons et démontrons en outre des résultats pour l'ajustement fin de représentations universelles de phones comme moyen efficace et rapide d'utiliser ces données. Selon le type de transcriptions disponibles pour la nouvelle langue (phonétique ou phonémique), nous pouvons effectuer un réglage fin soit en utilisant uniquement la couche de sortie de phones universelle partagée, soit en créant une nouvelle couche d'allophones pour la nouvelle langue et en utilisant une perte spécifique à la langue. Dans ce travail, nous effectuons le réglage fin de l'encodeur qui produit une distribution sur l'inventaire de phones universel.

Nous effectuons un réglage fin avec un petit taux d'apprentissage, 0,01, pour éviter un oubli catastrophique [10] pour un maximum de 250 époques, et choisissons le modèle le plus performant basé sur un petit ensemble de validation. Nous utilisons la descente de gradient stochastique simple comme algorithme d'optimisation.

## 3. Benchmark de reconnaissance des phonèmes pour les variétés linguistiques Luhya

Dans cette section, nous décrivons le contexte et les sources de données de nos benchmarks de reconnaissance des phonèmes Luhya et la source de données pour le benchmark East Tusom.

## 3.1. Contexte

Bukusu et Saamia font partie du groupe Luhya d'environ 25 langues bantoues. Bien que les langues Luhya soient parlées à la fois dans l'ouest du Kenya et dans l'est de l'Ouganda, "Luhya" désigne généralement les ∼19 communautés kényanes qui ont été politiquement unies dans la première moitié du 20e siècle. Luhya est utilisé comme un label à la fois d'ethnicité et de langue pour ce groupe de communautés culturellement, politiquement et linguistiquement hétérogènes.

Ensemble, les communautés luhyas kényanes comptent environ 6,8 millions de personnes et constituent le deuxième plus grand groupe ethnique du Kenya. Bukusu est la plus grande communauté Luhya du Kenya avec plus d'un million de membres; il y a plus de 85 000 membres de la communauté Saamia au Kenya et 279 000 autres en Ouganda.

Marlo et al. [12] fournissent une classification récente des langues luhya, montrant que malgré leur diversité, les variétés linguistiques luhya sont en effet plus étroitement apparentées les unes aux autres qu'à leurs plus proches voisins bantous à l'ouest et au sud. Toutes les études linguistiques modernes telles que Mutonyi [13] et Botne et al. [14] sur le saamia se concentrent sur les langues des sous-communautés individuelles, qui sont chacune reconnues pour avoir leur propre forme de parole distincte. Le fait de savoir si chaque variété linguistique doit être considérée comme un "dialecte" ou une "langue" est un sujet de débat, mais voir Angogo [15] pour une étude de l'intelligibilité mutuelle parmi les variétés luhya kényanes.

Les premières activités missionnaires introduisirent des orthographes concurrentes pour les langues Luhya. Malgré certains efforts de standardisation, il n'existe pas de conventions orthographiques universellement acceptées pour l'écriture de toutes les variétés luhya, qui sont linguistiquement diverses et ont des systèmes sonores différents.

## 3.2. Accès aux données

Un aspect incontournable du travail dans les langues à faibles ressources est l'identification de données appropriées.

Le jeu de données de parole multilingue CMU Wilderness couvre plus de 700 langues, fournissant l'audio, le texte aligné et les prononciations des mots. Saamia, l'une des variétés Luhya, est disponible dans l'ensemble de données CMU Wilderness. En moyenne, chaque langue contient environ 20 heures de transcriptions de phrases. Les données sont extraites de la lecture du Nouveau Testament sur Bible.is.

Le co-auteur Michael Marlo, qui a des projets de documentation en cours sur plusieurs variétés de langues Luhya, a également fourni l'accès à des enregistrements de son dictionnaire non publié de Bukusu. La plupart des enregistrements comprennent deux ou plusieurs prononciations du même mot. De même, l'ensemble de données East Tusom, composé d'audio transcrit à partir d'une liste de mots comparative, a été rendu disponible par le co-auteur David Mortensen grâce à son travail de documentation de la langue.

## 3.3. Préparation des données

Données saamia Le dépôt GitHub CMU Wilderness contient du code pour télécharger des données directement depuis le site web Bible.is, car ils n'ont pas l'autorisation de redistribuer ces données. Il contient 18,2 heures de données Saamia. Les alignements, les courtes formes d'onde ainsi que les transcriptions peuvent ensuite être reconstruits pour chaque langue à partir d'une version compactée contenue dans le dépôt GitHub.

Données Bukusu Les enregistrements du dictionnaire contiennent un mot prononcé plusieurs fois sous diverses formes, par exemple les enregistrements de noms incluent des variations du mot-clé, les formes singulières et plurielles du mot tandis que les verbes incluent des variations du mot-clé, de l'infinitif et du radical. Les enregistrements comprennent également des pronoms, des adjectifs, des adverbes, des numéraux et des conjonctions. Le dictionnaire contient 3,7 heures de données. Le processus de préparation de ces enregistrements comprenait l'utilisation de SoX pour modifier le taux d'échantillonnage et, dans certains cas, l'encodage de l'échantillonnage. Nous avons utilisé l'outil de détection d'activité vocale WebRTC pour diviser les audios sur les silences, et nous avons inspecté manuellement le résultat pour nous assurer que tous les segments et transcriptions correspondaient correctement.

Données East Tusom Ce jeu de données récemment publié, Tusom2021, a été préparé explicitement pour la tâche de reconnaissance de phones et n'a donc pas nécessité de pré-traitement. Il contient 55,3 minutes de données audio.

Mappage orthographique vers phonétique Bien que les transcriptions Bukusu et East Tusom étaient déjà en alphabet phonétique international (API), il était nécessaire de développer un mappage orthographique vers phonétique (API) pour Saamia afin de nous permettre d'obtenir des transcriptions phonétiques de nos données en utilisant Epitran [16]. Ces mappages ont été développés en collaboration avec des linguistes et seront publiés en tant qu'ajouts au transcripteur API d'Epitran [16].

p03-01.png

Figure 2 : Taille des ensembles de données par rapport aux courbes PER à l'époque d'entraînement 40 pour Bukusu, Saamia et East Tusom.

## 4. Expériences

Les fractionnements expérimentaux utilisés pour les ensembles de données étaient les suivants :

Bukusu : 6442 (entraînement), 1001 (développement), 2458 (test)

Saamia : 7254 (entraînement), 1000 (développement), 1500 (test)

East Tusom: 1600 (entraînement), 400 (développement), 392 (test)

## 4.1. Configuration expérimentale

Étant donné un modèle acoustique pré-entraîné et un reconnaisseur de phones basé sur des représentations de phones universelles, nous cherchons à comprendre quelle quantité de données conduit à des améliorations des performances du modèle via un ajustement fin. Nous créons ainsi des ensembles de données de différentes tailles; 10, 25, 50,100,250,500 et 1000. Cette sélection de tailles d'ensembles de données est destinée à être une progression d'environ un doublement. Ces jeux de données sont transcrits avec des phones (sons de la parole), nous évaluons donc en utilisant le taux d'erreur au niveau des phones lors de l'ajustement fin des langues et utilisons le même ensemble de test pour différentes tailles de jeux de données pour chaque langue. Tout ajustement fin est effectué sur un seul modèle, utilisant donc le même encodeur, un LSTM bidirectionnel empilé à 6 couches avec une taille cachée de 1024 dans chaque couche. L'ajustement fin dans chaque cas est réalisé pendant 250 époques, au-delà desquelles nous n'avons noté aucune variation significative.

## 4.2. Résultats expérimentaux

Le tableau 1 montre les résultats PER principaux des inférences dans diverses conditions ; les résultats de l'inférence zero-shot utilisant le modèle Allosaurus pré-entraîné, les résultats lorsque la couche des allophones est contrainte aux phones trouvés dans les langues respectives, les meilleurs résultats après l'ajustement fin utilisant un ensemble de données de taille 100, les meilleurs résultats après l'ajustement fin utilisant un ensemble de données de taille 1000 et les résultats après l'ajustement fin utilisant l'ensemble d'entraînement complet de chaque ensemble de données linguistiques. Nous en déduisons que le réglage fin, même avec seulement 100 énoncés, conduit à des améliorations significatives du PER.

La figure 2 montre la variation des PER dans différentes tailles d'ensembles de données à l'époque d'entraînement 40 pour les 3 langues. Nous notons que, comme prévu, le PER diminue principalement à mesure que la taille de l'ensemble de données augmente, en particulier pour Saamia.

La figure 3 montre l'exactitude sur les époques d'entraînement pour les tailles d'ensemble de données 10,100 et 1000. Dans toutes les variétés (et lorsqu'un nombre suffisant d'instances d'entraînement sont disponibles), le réglage fin améliore rapidement le PER après quelques époques. Nous notons que les jeux de données de réglage fin plus petits, de seulement 10 ou 100 instances en Bukusu et 10 instances en East Tusom, ne nécessitent qu'une poignée d'époques de réglage fin pour atteindre leurs meilleures performances. Dans le cas de Bukusu, la figure 3 (en haut) montre que les PER des ensembles de données de 10 à 100 éléments sont relativement cohérents, et semblent même s’aggraver à mesure que le réglage fin progresse. Cela est probablement dû à la nature des données, où chaque instance d'entraînement est un seul enregistrement de dictionnaire et chaque audio contient un seul mot. Cela signifie que la taille de l'ensemble de données est équivalente au nombre de mots ou d'énoncés dans l'ensemble d'entraînement, de sorte que les tailles d'ensemble de données de 10 à 100 contiennent très peu de données. East Tusom présente un comportement similaire à celui de Bukusu, comme le montre la figure 3 (en bas), probablement en raison du fait que l'ensemble de données est également composé d'énoncés individuels. Nous constatons que les PER pour les jeux de données de taille 10 et 100 dans certaines des époques d'entraînement initiales deviennent légèrement moins bons que les résultats zero-shot avec la référence contrainte par la langue avant de s'améliorer. Dans le cas du jeu de données de taille 10, les améliorations par rapport aux résultats zero-shot avec la référence contrainte par la langue sont négligeables, cependant lorsque les jeux de données deviennent plus grands, nous commençons à voir de meilleures améliorations avec quelques époques d'entraînement avant d'atteindre le point d'arrêt précoce, 45 époques.

Tableau 1 : L'ajustement fin de Allosaurus (même avec seulement 100 énoncés) conduit à des améliorations significatives du PER. Les améliorations du PER (∆) rapportées sont un pourcentage par rapport à la ligne de base contrainte par la langue.

p04-01.png

Une inspection manuelle des différences entre les résultats des ensembles de tests du modèle de référence et des modèles affinés révèle des tendances intéressantes. Les modèles de base de Bukusu et de Saamia sont moins performants sur les voyelles longues, produisant des voyelles courtes; le modèle Bukusu affiné corrige cette erreur dans plus de 400 cas (par exemple, l'erreur i→i: est corrigée 119 fois) et le modèle Saamia dans plus de 600 cas (par exemple, l'erreur a→a: est corrigée 314 fois). Le modèle Saamia est également sous-performant sur les mélanges de consonnes (par exemple, l'erreur d→nd est corrigée 294 fois et l'erreur n→nd est corrigée 233 fois). Le modèle de base Bukusu semble également confondre les liquides (l, R et r), un problème que l'affinage résout largement. D'autre part, le modèle affiné sur-reconnaît les voyelles longues, et il semble légèrement plus susceptible de laisser tomber ou d'insérer des phonèmes de manière fallacieuse.

Dans le cas de East Tusom, le modèle de base semble avoir du mal à différencier les voyelles, de nombreuses corrections apportées par le modèle affiné remplaçant une voyelle par une autre. (ex. o→u, a→o, e→i, a→õ)

## 5. Implications et travaux futurs

Nous montrons que l'ajustement fin du modèle Allosaurus est une approche prometteuse pour la reconnaissance de phones pour des langues non vues et peu dotées en ressources. Les résultats indiquent des améliorations par rapport à la référence contrainte par la langue avec seulement 10 instances d'entraînement (bien sûr, l'utilisation de plus de données d'ajustement fin conduit à des améliorations encore plus importantes).

Les travaux futurs pourraient inclure l'ajustement des paramètres du modèle Allosaurus lui-même, ou des techniques d'entraînement plus sophistiquées telles que l'adaptation couche par couche de l'encodeur ou des couches d'allophone [17] et / ou l'utilisation du méta-apprentissage [6]. En outre, comme certaines paires de langues sont plus étroitement liées que d'autres, il pourrait être intéressant d'expérimenter un ajustement fin supplémentaire sur plusieurs langues d'un groupe linguistique et avec un ajustement fin mixte [18] où nous échantillonnons certaines données à partir des données originales et d'autres à partir de la langue cible. Enfin, comme de nombreuses langues, telles que les langues Luhya que nous avons couvertes ici, sont tonales, il serait intéressant d'inclure les tons dans le pré-entraînement d'Allosaurus et de réaliser une reconnaissance tonale. Enfin, bien que nous nous concentrions ici sur la reconnaissance des phones, il serait très utile d'incorporer des techniques similaires dans des systèmes de reconnaissance vocale complets.

p04-02.png

Figure 3 : Exactitude du Bukusu, du Saamia et du East Tusom au fil des époques d'entraînement pour des jeux de données de tailles 10,100 et 1000. En raison d'un arrêt précoce dans le cas du East Tusom, nous traçons sur 45 époques dans ce cas et sur 250 époques pour les autres.

## Notes

1 Notre code et nos données d'ajustement fin seront publiés lors de la parution de l'article.

2 Voir MacArthur [11] pour une déclaration récente sur l'histoire moderne des Luhya.

3 Détails ici : Recensement du Kenya 2019. Récupéré mars 2020.

4 Détails ici : Recensement ougandais de 2002. Récupéré octobre 2020.

5 Bible.is site web http://www.bible.is/

6 CMU Wilderness dépôt GitHub https://github.com/festvox/datasets-CMU_Wilderness

7 SoX-Sound eXchange http://sox.sourceforge.net/

8 interface python pour le détecteur d'activité vocale WebRTC https://github.com/wiseman/py-webrtcvad

9 East Tusom dépôt Github https://github.com/dmort27/tusom2021/tree/main/data

## 6. Références

[1] M. Wiesner, A. Renduchintala, S. Watanabe, C. Liu, N. Dehak, and S. Khudanpur, "Pretraining by backtranslation for end-to-end asr in low-resource settings," arXiv preprint arXiv:1812.03919, 2018.

[2] M. C. Stoian, S. Bansal, and S. Goldwater, "Analyzing asr pretraining for low-resource speech-to-text translation," in ICASSP 2020-2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP). IEEE, 2020, pp. 7909–7913.

[3] S. Bansal, H. Kamper, K. Livescu, A. Lopez, and S. Goldwater, "Pre-training on high-resource speech recognition improves low-resource speech-to-text translation," arXiv preprint arXiv:1809.01431, 2018.

[4] A. Baevski, H. Zhou, A. Mohamed, and M. Auli, "wav2vec 2.0: A framework for self-supervised learning of speech representations," arXiv preprint arXiv:2006.11477, 2020.

[5] C. Wang, J. Pino, and J. Gu, "Improving cross-lingual transfer learning for end-to-end speech recognition with speech translation," arXiv preprint arXiv:2006.05474, 2020.

[6] J.-Y. Hsu, Y.-J. Chen, and H.-y. Lee, "Meta learning for end-to-end low-resource speech recognition," in ICASSP 2020-2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP). IEEE, 2020, pp. 7844–7848.

[7] X. Li, S. Dalmia, J. Li, M. Lee, P. Littell, J. Yao, A. Anastasopoulos, D. R. Mortensen, G. Neubig, A. W. Black et al., "Universal phone recognition with a multilingual allophone system," in ICASSP 2020-2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP). IEEE, 2020, pp. 8249–8253.

[8] A. Graves, S. Fernández, F. Gomez, and J. Schmidhuber, "Connectionist temporal classification: labelling unsegmented sequence data with recurrent neural networks," in Proceedings of the 23rd international conference on Machine learning, 2006, pp. 369–376.

[9] S. Moran and D. McCloy, "Phoible 2.0," Jena: Max Planck Institute for the Science of Human History, 2019.

[10] R. M. French, "Catastrophic forgetting in connectionist networks," Trends in cognitive sciences, vol. 3, no. 4, pp. 128–135, 1999.

[11] J. MacArthur, Cartography and the Political Imagination: Mapping Community in Colonial Kenya. Ohio University Press, 2016.

[12] M. R. Marlo, R. Grollemund, T. Nguyen, E. Platner, S. Pribe, and A. Thein, "A phylogenetic classification of Luyia language varieties," in Proceedings of the 49th Annual Conference on African Linguistics, G. Sibanda, D. Ngonyani, and J. Choti, Eds. Berlin: Language Science Press, forthcoming.

[13] N. Mutonyi, "Aspects of Bukusu Morphology and Phonology," Ph.D. dissertation, Ohio State University, Columbus, OH, 2000.

[14] R. Botne, H. Ochwada, and M. Marlo, A grammatical sketch of the Lusaamia verb. Köln: Köppe, 2006.

[15] R. M. Angogo Kanyoro, Unity in diversity: A linguistic survey of the Abaluyia in Western Kenya. Vienna: Afro Publications, 1983.

[16] D. R. Mortensen, S. Dalmia, and P. Littell, "Epitran: Precision G2P for many languages," in Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), N. C. C. chair), K. Choukri, C. Cieri, T. Declerck, S. Goggi, K. Hasida, H. Isahara, B. Maegaard, J. Mariani, H. Mazo, A. Moreno, J. Odijk, S. Piperidis, and T. Tokunaga, Eds. Paris, France: European Language Resources Association (ELRA), May 2018.

[17] J. Howard and S. Ruder, "Universal language model fine-tuning for text classification," arXiv preprint arXiv:1801.06146, 2018.

[18] G. Neubig and J. Hu, "Rapid adaptation of neural machine translation to new languages," in Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing. Brussels, Belgium: Association for Computational Linguistics, Oct.-Nov. 2018, pp. 875–880. [Online]. Available: https://www.aclweb.org/anthology/D18-1103
