> Machine translation (fr) of "Active Learning with Non-Uniform Costs for African Natural Language Processing" by Bonaventure F. P. Dossou, Ines Arous, Audrey Durand, Jackie Chi Kit Cheung, https://aclanthology.org/2026.findings-eacl.349/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Apprentissage actif à coûts non uniformes pour le traitement du langage naturel africain

Bonaventure F. P. Dossou, Ines Arous, Audrey Durand, Jackie Chi Kit Cheung

**Affiliations**  
Bonaventure F. P. Dossou1,2 Ines Arous3 Audrey Durand1,4,5 Jackie Chi Kit Cheung1,2,5  
1Mila Québec AI Institute 2McGill University 3York University  
4Université Laval 5Canada CIFAR AI Chair, Mila

## Résumé

L'étiquetage des jeux de données pour les langues africaines pose des défis substantiels en raison de la diversité des contextes dans lesquels les annotations sont collectées, entraînant des coûts d'étiquetage extrêmement variables. Ces coûts varient avec la complexité de la tâche, l'expertise de l'annotateur et la disponibilité des données. Pourtant, la plupart des cadres d'apprentissage actif (AL) supposent des coûts d'annotation uniformes, ce qui limite leur applicabilité dans des scénarios réels, contraints en ressources. Pour remédier à cela, nous introduisons KnapsackBALD, une nouvelle méthode d'apprentissage actif sensible au coût qui intègre la stratégie d'acquisition BatchBALD avec un objectif d'optimisation sac à dos 0-1 pour sélectionner des échantillons informatifs et économes en budget. Nous évaluons KnapsackBALD sur le jeu de données MasakhaNEWS, un référentiel multilingue de classification des nouvelles couvrant 11 langues africaines. Notre méthode surpasse systématiquement sept références solides d'apprentissage actif, y compris BALD, BatchBALD, et des variantes d'échantillonnage stochastique telles que PowerBALD et Softmax-BALD, dans les trois scénarios de coût. L'écart de performance s'élargit à mesure que les déséquilibres de coût d'annotation deviennent plus extrêmes, ce qui démontre la robustesse de KnapsackBALD dans différents contextes de coût. Ces résultats montrent que lorsque les coûts d'annotation sont explicitement hétérogènes, l'acquisition sensible aux coûts est essentielle pour un apprentissage actif efficace, comme démontré dans le TAL des langues africaines et des contextes similaires. Notre base de code est open-source ici.

## 1 Introduction

L'annotation de jeux de données pour les langues africaines est difficile en raison de la grande diversité linguistique du continent, qui conduit à une variété de situations et de contextes d'annotation, compliquée par un manque de standardisation (Eberhard et al., 2019). La rareté des textes annotés et la nature essentiellement orale de nombreuses langues compliquent les efforts d'annotation, ce qui nécessite des approches novatrices. Ce manque de jeux de données annotés bien structurés entrave le développement des systèmes de TAL, rendant difficile l'entraînement de modèles précis (Adelani et al., 2022), perpétuant la fracture numérique et restreignant l'accès à des technologies essentielles pour des millions de locuteurs (Joshi et al., 2020).

Différentes stratégies d'annotation ont été développées pour atténuer ces défis, telles que le crowdsourcing via des plateformes comme Amazon Mechanical Turk, la mise à profit d'initiatives pilotées par la communauté (Nekoto et al., 2020), et l'utilisation de techniques d'apprentissage semi-supervisé (Alabi et al., 2022). Ces stratégies nécessitent une gestion efficace du budget pour collecter des données de haute qualité (Chen et al., 2021; Gan et al., 2017; Kulkarni et al., 2023). Les coûts de l'étiquetage des données sont très variables et importants, selon le scénario. Par exemple, employer des travailleurs sur Amazon Mechanical Turk est généralement moins cher que de se rendre dans les communautés locales. S'engager auprès de groupes démographiques spécifiques, tels que les locuteurs âgés de langues en voie de disparition, nécessite souvent des ressources supplémentaires, y compris des actions de sensibilisation spécialisées. Cependant, malgré des coûts initiaux plus élevés par rapport aux plateformes de crowdsourcing telles qu'Amazon Mechanical Turk, cette approche est préférable sur le plan méthodologique, car elle permet d'accéder à des locuteurs linguistiquement compétents, d'améliorer la qualité de l'annotation et de soutenir une collecte de données plus éthiquement fondée et culturellement appropriée. Les exigences éthiques, telles que la garantie du consentement libre et éclairé et la mise en œuvre de protections de la vie privée robustes, impliquent également des dépenses supplémentaires. Par conséquent, une gestion efficace du budget tout en réduisant la dépendance aux données est d'une importance capitale.

L'apprentissage actif joue un rôle critique dans l'amélioration de l'efficacité des données pour les langues africaines (Dossou et al., 2022; Malhotra et al., 2019; Grießhaber et al., 2020; Ghimire et al., 2023). Cependant, les configurations d'apprentissage actif standard se concentrent principalement sur l'incertitude du modèle, en supposant des coûts d'étiquetage uniformes pour tous les échantillons. Cette hypothèse ne reflète pas les scénarios du monde réel où les coûts d'étiquetage peuvent varier considérablement en fonction de la source et de la nature des données. Bien que plusieurs études antérieures aient examiné l'apprentissage actif sensible aux coûts sous des budgets d'annotation non uniformes (Settles et al.; Donmez et Carbonell, 2008; Gao et Saar-Tsechansky, 2020), elles négligent largement la variabilité au niveau des instances des coûts d'annotation. Nous comblons cette lacune en modélisant explicitement les coûts d'annotation au niveau des instances et en les intégrant dans la stratégie d'acquisition. Notre travail s'appuie sur ces enseignements en se concentrant sur l'hétérogénéité des coûts au niveau des instances et en l'intégrant directement dans une stratégie d'acquisition d'information mutuelle par lots. La prise en compte de ces coûts non uniformes permet une utilisation plus efficace des budgets d'annotation limités, en particulier dans les contextes à ressources limitées tels que le TALN en langue africaine.

Motivé par ces considérations, cet article introduit un nouveau cadre d'apprentissage actif qui permet la définition des coûts d'étiquetage non uniformes, permettant la modélisation adaptative des dépenses d'annotation sous contraintes budgétaires explicites. Cette configuration offre la flexibilité d'intégrer plusieurs facteurs de coût, en veillant à ce que le processus d'apprentissage actif reste efficace et utilise efficacement des ressources d'annotation limitées.

Nous proposons KnapsackBALD pour sélectionner stratégiquement les échantillons les plus informatifs au sein de cette nouvelle configuration. KnapsackBALD intègre BatchBALD (Kirsch et al., 2019) et privilégie l'étiquetage des échantillons les plus susceptibles d'améliorer les performances du modèle. Pour optimiser davantage l'allocation des ressources, nous intégrons la technique d'optimisation sac à dos 0-1 (Kellerer et al., 2004), en veillant à ce que les échantillons sélectionnés fournissent la valeur maximale dans le budget donné. KnapsackBALD priorise donc efficacement les points de données les plus informatifs tout en respectant les contraintes budgétaires, en équilibrant l'amélioration du modèle et la gestion des coûts.

Enfin, nous développons une configuration expérimentale sensible aux coûts qui simule les coûts d'annotation par échantillon en fonction de la fiabilité de l'annotateur et de la difficulté de l'échantillon pour évaluer notre approche. Nous définissons trois scénarios de coûts distincts, reflétant des niveaux croissants de coûts d'annotation, et introduisons deux méthodes de classement pour évaluer l'efficacité des méthodes d'apprentissage actif non uniformes dans des conditions différentes. Nos contributions sont les suivantes :

Nous concevons une nouvelle configuration d'apprentissage actif qui intègre des coûts par échantillon non uniformes.

Nous introduisons KnapsackBALD, qui équilibre l'informativité des échantillons et les contraintes budgétaires pour optimiser la sélection des échantillons.

Nous définissons trois scénarios de coûts distincts qui reflètent des niveaux croissants de coûts d'annotation et développons deux méthodes de classement pour évaluer l'efficacité de notre approche sous différents scénarios.

Sur une tâche de classification de nouvelles impliquant 11 langues africaines, nous montrons que KnapsackBALD obtient des scores F1 plus élevés que les références d'apprentissage actif standard, en particulier sous des variations de coûts extrêmes. Nos résultats démontrent que l'écart de performance augmente constamment avec des coûts d'annotation plus élevés. Cela met en évidence la robustesse de KnapsackBALD dans des conditions d'étiquetage non uniformes et établit une base de référence pour de futures recherches sur l'apprentissage actif des langues africaines.

## 2 Travaux connexes

L'apprentissage actif a été largement étudié comme une stratégie pour réduire l'effort d'étiquetage en sélectionnant de manière itérative des exemples informatifs. Une variété de fonctions d'acquisition a été proposée, y compris des approches basées sur l'incertitude telles que BALD (Gal et al., 2017a), BatchBALD (Kirsch et al., 2019), PowerBALD, SoftmaxBALD et SoftrankBALD (Kirsch et al., 2023).

Bayesian Active Learning by Disagreement (BALD) sélectionne des exemples individuels en fonction de l'information mutuelle entre les prédictions et les paramètres du modèle, tandis que BatchBALD étend cela aux lots en modélisant l'informativité conjointe. D'autres stratégies d'acquisition mettent l'accent sur la diversité et la représentativité : la sélection de coreset (Sener et Savarese, 2018a,b) optimise la couverture géométrique, tandis que BADGE (Ash et al., 2020) combine l'incertitude de gradient avec le regroupement pour sélectionner divers lots. Malheureusement, ces approches sont très coûteuses en calcul (Kirsch et al., 2023). Dans nos expériences, nous comparons avec six références solides d'apprentissage actif, y compris l'échantillonnage aléatoire et plusieurs variantes de BALD.

L'échantillonnage contrastif a également été proposé pour améliorer l'informativité en se concentrant sur des contre-exemples difficiles, mais il peut introduire une instabilité en surinsistant sur des exemples artificiellement difficiles (Margatina et al., 2021). En revanche, BatchBALD s'est constamment révélé comme l'une des stratégies d'acquisition en mode batch les plus robustes et les plus largement utilisées dans les travaux antérieurs (Gal et al., 2017b; Siddhant et Lipton, 2018; Kirsch et al., 2019). Le KnapsackBALD proposé étend BatchBALD en intégrant les coûts d'étiquetage spécifiques à l'instance grâce à une optimisation basée sur le sac à dos. Bien que des variantes plus récentes telles que SoftrankBALD existent, nous nous appuyons sur BatchBALD, compte tenu de son efficacité et de sa tractabilité établies dans l'apprentissage actif budgétisé.

L'apprentissage actif avec des coûts d'annotation réels a été étudié en mesurant et modélisant empiriquement le temps d'annotation sur l'ensemble des tâches et des domaines (Settles et al.; Settles, 2012). Bien que ces travaux démontrent que les coûts d'étiquetage varient sensiblement d'une instance à l'autre, les informations de coût sont utilisées pour analyser l'efficacité de l'apprentissage au niveau de la tâche, plutôt que d'être explicitement intégrées comme une contrainte au niveau de l'instance dans la fonction d'acquisition. Donmez et Carbonell (2008) ; Wang et al. (2017) ; Zhang et Chaudhuri (2015) modélisent les compromis entre coût et exactitude parmi plusieurs annotateurs imparfaits. Des études plus récentes considèrent les compromis multi-objectifs entre l'effort de l'utilisateur et l'utilité du système (Lee et al., 2020; Chakraborty, 2020), ou introduisent des requêtes sensibles au budget avec des étiqueteurs faibles et forts (Gao et Saar-Tsechansky, 2020; Krishnamurthy et al., 2019; Xie et al., 2018). Au-delà des fonctions d'acquisition, d'autres recherches sensibles au budget ont examiné des compromis plus larges en matière de ressources. Chen et al. (2021) explorent s'il faut allouer le budget à l'annotation de nouvelles données ou au nettoyage des étiquettes existantes. Kulkarni et al. (2023) optimisent l’allocation budgétaire dans les tâches d’étiquetage graphique via des stratégies basées sur les bandits, tandis que Gan et al. (2017) proposent des mécanismes d’incitation pour des annotations de haute qualité dans les limites budgétaires. Ces travaux démontrent que l'apprentissage actif sensible aux coûts a été exploré selon de multiples dimensions, y compris les budgets au niveau des tâches, la fiabilité au niveau de l'annotateur et l'allocation plus large des ressources au niveau du système. Cependant, ils n'intègrent généralement pas directement les coûts d'annotation au niveau de l'instance dans la fonction d'acquisition, ni ne considèrent la sélection conjointe de lots sous un budget global d'étiquetage.

Malgré ce volume de travail croissant, la plupart des approches existantes modélisent les coûts d'étiquetage au niveau des tâches, où les coûts reflètent l'effort d'annotation agrégé sur une tâche entière ou un jeu de données plutôt que de guider les décisions individuelles de requête. Cette distinction correspond aux catégorisations antérieures des modèles de coûts dans l'apprentissage actif, qui séparent les coûts au niveau des tâches (effort d'annotation global), les coûts au niveau des annotateurs (variation due à la fiabilité ou à la vitesse des annotateurs) et les coûts au niveau des instances (coûts qui varient selon les exemples individuels et influencent directement les décisions d'acquisition) (Tomanek et Hahn, 2010; Huang et al., 2017; Herde et al., 2021). Des travaux connexes mais complémentaires ont également étudié l’apprentissage actif sensible aux coûts dans les environnements en ligne et en streaming. Par exemple, Heuillet et al. (2024) formulent l'apprentissage actif en ligne comme un problème de surveillance partielle, où un agent arbitre le coût d'acquisition des étiquettes contre le coût des erreurs de prédiction au fil du temps. Ce cadre vise la prise de décision séquentielle sous rétroaction partielle et diffère fondamentalement du cadre basé sur un pool considéré dans cet article, où l'objectif est de sélectionner des lots d'instances non étiquetées pour annotation sous un budget d'étiquetage fixe. Bien que les deux lignes de travail abordent l'apprentissage sensible aux coûts, elles fonctionnent sous des hypothèses et des définitions de coûts distinctes, et sont donc complémentaires.

En revanche, notre méthode introduit une stratégie d'acquisition unifiée qui intègre explicitement la variation des coûts au niveau des instances. Ces variations peuvent être causées par des facteurs tels que la longueur, la difficulté ou la fiabilité de l'annotateur. Nous intégrons cette modélisation des coûts dans la boucle d'apprentissage actif en utilisant une optimisation du sac à dos limitée par le budget. Nous formulons la sélection par lots comme un problème d'optimisation contrainte pour modéliser explicitement le coût d'annotation. Cela nous permet d'équilibrer l'informativité et le coût à chaque étape d'acquisition, étendant ainsi l'apprentissage actif basé sur l'information mutuelle à des scénarios réalistes avec des coûts d'annotation hétérogènes. Cette approche étend les méthodes antérieures sensibles aux coûts à des configurations où les coûts sont fins et doivent être directement équilibrés contre l'informativité à chaque étape d'acquisition.

## 3 Apprentissage actif sensible aux coûts avec des coûts non uniformes

Nous faisons les hypothèses suivantes basées sur les configurations classiques d'apprentissage actif (Gal et al., 2017a; Jain et al., 2022; Kirsch et al., 2019, 2023). Soient X et Y respectivement les espaces échantillon et étiquette. Soit D<sup>0</sup><sub>train</sub> = {(x<sub>i</sub>, y<sub>i</sub>)}<sup>n</sup><sub>i=1</sub> ∈ X × Y, un jeu de données d'entraînement initial disponible de n échantillons, et soit D<sup>0</sup><sub>pool</sub> = {x<sub>i</sub>}<sup>m</sup><sub>i=1</sub> ∈ X, un pool de m échantillons non étiquetés. Soit f<sup>0</sup> un modèle prédictif initial entraîné sur D<sup>0</sup><sub>train</sub>. L'objectif est de tirer parti des échantillons de D<sup>0</sup><sub>pool</sub> pour ajuster finement f<sup>0</sup>.

Le processus d'acquisition est effectué sur plusieurs tours r = 1, 2, . . . , R. Soient D<sup>r−1</sup><sub>train</sub> et D<sup>r−1</sup><sub>pool</sub> respectivement le jeu de données d'entraînement et le pool non étiqueté à partir duquel on tire au début du tour r. À chaque tour d'acquisition r, nous visons à construire un ensemble (lot) B<sup>r</sup> ⊂ D<sup>r−1</sup><sub>pool</sub> d'échantillons à étiqueter. Ces échantillons sont retirés du pool et ajoutés à l'ensemble de données d'entraînement avec leurs étiquettes :

p04-01.png

Le tour r donne un nouveau modèle f<sup>r</sup>, qui est affiné sur l'ensemble de données d'entraînement mis à jour D<sup>r</sup><sub>train</sub>.

Coûts non uniformes : Pour modéliser des coûts d'étiquetage non uniformes qui sont fixes à travers les tours d'apprentissage actif, nous définissons g comme une fonction de modélisation des coûts (CMF) qui fournit le coût simulé pour étiqueter tout échantillon x ∈ X :

p04-02.png

Nous calculons au préalable g(x), ∀x ∈ D<sup>0</sup><sub>pool</sub>.

Budget : Pour simuler un scénario contraint par le budget, nous définissons également un budget global disponible C, qui doit être respecté sur l'ensemble du processus d'acquisition (c'est-à-dire sur tous les tours d'acquisition) :

p04-03.png

Le budget restant C<sup>r</sup> à la fin du tour r peut être calculé comme suit :

p04-04.png

Objectif : Dans l'apprentissage actif sensible aux coûts avec des coûts non uniformes, l'objectif est de construire une séquence de lots (B<sup>r</sup>)<sup>R</sup><sub>r=1</sub> telle que le modèle final f<sup>R</sup> atteigne une performance maximale sous une métrique d'évaluation choisie Perf(f<sup>R</sup>) (par exemple, le score F1), sous réserve d'un budget d'étiquetage. Formellement,

p04-05.png

où g(x) est le coût d'étiquetage de l'élément x et C est le budget total.

## 4 KnapsackBALD

KnapsackBALD, à un haut niveau, combine trois étapes clés: la pré-sélection, le classement et l'optimisation du sac à dos. Tout d'abord, nous présélectionnons un ensemble de candidats prometteurs à partir du pool en estimant leur informativité. Ensuite, nous classons ces candidats pour privilégier les exemples qui offrent le meilleur compromis entre informativité et coût d'étiquetage. Enfin, nous appliquons un solveur de sac à dos pour sélectionner le lot réel B<sup>r</sup>, en veillant à ce que les exemples choisis maximisent leur valeur collective tout en respectant le budget restant. Cette décomposition est motivée à la fois par des considérations pratiques et théoriques : la présélection réduit la charge de calcul, le classement capture le mérite relatif des candidats, et l'étape du sac à dos impose une conscience des coûts.

## 4.1 Description

Nous construisons B<sup>r</sup> en trois étapes :

1. Pré-sélection : Soit b ∈ N<sub>>0</sub> le nombre d'échantillons à acquérir à chaque tour r à partir de D<sup>r−1</sup><sub>pool</sub> en utilisant une fonction d'informativité (d'acquisition) â. La fonction â prend D<sup>r−1</sup><sub>pool</sub> et la taille de requête b comme entrées pour retourner un lot B<sup>r</sup> de b échantillons hautement informatifs. Nous calculons le score d'informativité des échantillons disponibles x ∈ D<sup>r−1</sup><sub>pool</sub>. Nous construisons ainsi un ensemble A pré-sélectionné défini comme suit:

p04-06.png

2. Classement : Nous définissons une fonction de classement ρ pour classer les échantillons acquis et sélectionner les k échantillons les mieux classés. Nous appliquons ρ sur les échantillons pré-sélectionnés pour obtenir l'ensemble A<sup>k</sup> ⊆ A. Cet ensemble est composé des k échantillons les plus pertinents de A, avec leurs scores de coût et d'informativité respectifs donnés par :

p04-07.png

avec x<sub>i</sub> ∈ A pour tout i. Bien que l'optimisation du sac à dos garantisse une solution budgétairement réalisable en utilisant (a(x<sub>i</sub>), g(x<sub>i</sub>)), nous constatons que l'utilisation de l'étape du sac à dos seule conduit à des solutions extrêmes qui sélectionnent très peu d'instances coûteuses mais très informatives, ou inversement beaucoup d'instances peu coûteuses mais faiblement informatives, ce qui entraîne une performance globale moins bonne. Nous constatons empiriquement que l'introduction d'une étape de classement supplémentaire peut atténuer ce problème, comme nous le décrivons ici, plutôt que d'améliorer l'estimation de l'informativité de l'échantillon. L'étape de classement façonne le jeu de candidats avant l'optimisation, en veillant à ce que le sac à dos reflète mieux les préférences d'acquisition. Nous discutons des différentes méthodes de classement dans la section 4.2.

3. B<sup>r</sup> Construction avec sac à dos : Nous définissons une fonction de sac à dos κ qui sélectionne des échantillons dans le budget actuel C<sup>r</sup> tout en maximisant l'informativité. Nous exécutons κ sur A<sup>k</sup> afin d'obtenir B<sup>r</sup> ⊆ A<sup>k</sup> :

p05-01.png

Nous actualisons le budget courant C<sup>r</sup> selon l'équation 3. Une fois B<sup>r</sup> obtenu, nous actualisons D<sup>r</sup><sub>train</sub> et D<sup>r</sup><sub>pool</sub> selon l'équation 1, et obtenons un nouveau modèle prédictif f<sup>r</sup>.

## 4.2 Méthodes de classement

Dans cette section, nous définissons deux variantes de KnapsackBALD qui dépendent du type de classement utilisé dans la deuxième étape de la construction de B<sup>r</sup>.

Méthode de classement 1: High-Scoring BatchBALD-Driven Knapsack (HS-BDK): L'ensemble A<sup>k</sup> est obtenu en sélectionnant les k premiers échantillons les plus informatifs. Ensuite, le problème du sac à dos est résolu en utilisant le budget restant C<sup>r</sup> et A<sup>k</sup>. Ce processus aboutit à un lot B<sup>r</sup> de candidats hautement informatifs qui satisfont les contraintes du sac à dos du scénario.

Méthode de classement 2: Low-Cost BatchBALD-Knapsack Selection (LC-BDK): L'ensemble A<sup>k</sup> est obtenu en sélectionnant les k premiers échantillons les moins chers (selon les coûts simulés g(x) ∀x ∈ A). Ensuite, comme dans HS-BDK, le problème du sac à dos est résolu en utilisant le budget restant C<sup>r</sup> et l'ensemble A<sup>k</sup>. Ce processus aboutit à un lot B<sup>r</sup> qui satisfait les contraintes du sac à dos. Avec HS-BDK, B<sup>r</sup> contient généralement moins d'échantillons mais plus informatifs (et souvent plus coûteux), tandis que LC-BDK tend à produire des lots plus importants composés d'échantillons moins chers qui contribuent néanmoins à l'amélioration du modèle.

## 5 Description du scénario

Nous proposons trois scénarios d'étiquetage de données pour comparer les méthodes d'apprentissage actif sensibles aux coûts sous des coûts non uniformes dans des environnements simulés qui capturent la dynamique du monde réel.

Scénario 1 (coûts variables non uniformes) : La fonction de coût g génère des coûts aléatoires, suivant une distribution uniforme continue. En d'autres termes, pour un échantillon donné x, g(x) = e<sup>t</sup>, t ∼ U<sub>[a,b]</sub> où U<sub>[a,b]</sub> est la distribution de probabilité uniforme dans l'intervalle [a,b]. Nous utilisons principalement a = 1 et b = 5, mais nous menons également des expériences avec différentes valeurs de a et b pour explorer des scénarios plus extrêmes.

Scénario 2 (Fiabilité de l'annotateur) : Contrairement au scénario 1, où les coûts sont purement aléatoires, ici, les coûts sont liés à la fiabilité de l'annotateur. Pour un échantillon x, nous attribuons un score de fiabilité λ<sub>x</sub> tiré d'une distribution uniforme U<sub>[1,5]</sub>, où des valeurs plus grandes correspondent à des annotateurs plus fiables. Ce score n'est pas une probabilité mais plutôt une variable proxy que nous convertissons en coûts via g(x) = e<sup>λ<sub>x</sub></sup>, garantissant que la fiabilité plus élevée est associée à des coûts d'annotation plus élevés. Dans cette configuration, chaque échantillon est associé à un seul coût dérivé de la fiabilité, plutôt qu'à plusieurs annotateurs, de sorte que l'informativité est toujours calculée indépendamment via BatchBALD, tandis que les coûts reflètent la fiabilité de l'annotateur en tant que facteur externe.

Scénario 3 (Difficulté de l'échantillon) : La fonction de coût g génère les coûts en fonction de la difficulté de l'échantillon x. Nous utilisons la perplexité du modèle linguistique comme indicateur de la difficulté. En d'autres termes, pour calculer la difficulté d'un échantillon x, nous calculons sa perplexité β<sub>x</sub> en utilisant un grand modèle de langage qui a été pré-entraîné sur la langue de x. Nous établissons également une corrélation positive entre la difficulté et le coût d'annotation (difficulté accrue → coût d'échantillon plus élevé). Cela signifie explicitement que plus la perplexité est élevée, plus le coût d'annotation est élevé. Dans ce scénario, pour un échantillon d'entrée donné x, nous définissons g(x) = e<sup>β<sub>x</sub></sup>.

Ces trois scénarios représentent des exemples plausibles de configurations d'annotation de données du monde réel (Nguyen et Smeulders, 2004 ; Geva et al., 2019), mais ils ne sont pas exhaustifs. En pratique, de nombreux autres facteurs (par exemple, la disponibilité d'annotateurs multilingues) peuvent influencer les coûts d'annotation. Cependant, comme les coûts d'annotation réels au niveau des instances ne sont pas disponibles, nous les simulons dans ce travail. Ces scénarios simulés sont conçus pour isoler l'effet des coûts hétérogènes au niveau des instances sous un budget de labellisation fixe dans un cadre contrôlé d'apprentissage actif basé sur un pool, plutôt que de modéliser de manière exhaustive tous les processus d'annotation possibles.

## 5.1 Niveaux de coût extrême

Pour évaluer davantage la robustesse de nos méthodes, nous proposons d'évaluer les performances dans des conditions de coût de plus en plus extrêmes. Pour chaque scénario, nous définissons trois niveaux d'intensité :

Niveau 1 (Intensité de référence) : Utilise les plages de coûts par défaut introduites pour chaque scénario, servant de point de référence pour la comparaison. Ces valeurs sont notre choix expérimental pour représenter un niveau de base de variation des coûts. Elles ne sont pas fixes et pourraient être instanciées différemment en fonction du paramétrage expérimental, avec des niveaux plus élevés élargissant progressivement les plages pour simuler des conditions plus extrêmes.

Niveau 2 (Intensité modérée) : Amplifie la variabilité des coûts au sein de chaque scénario. Pour le scénario 1 et le scénario 2, nous augmentons la limite supérieure b pour l'échantillonnage des coûts uniformes et exponentiels de 5 à 10, doublant ainsi le coût maximal potentiel par rapport au niveau 1. Pour le scénario 3, nous multiplions l'exposant de la fonction de coût basée sur la perplexité par un facteur de 5, ce qui élargit de manière similaire l'écart des coûts par rapport au niveau 1. Nous faisons référence à cela comme un niveau d'intensité modéré car il augmente considérablement l'hétérogénéité des coûts tout en maintenant un rapport coût-informativité équilibré ; des niveaux plus élevés poussent ce rapport plus loin, conduisant à des scénarios plus déséquilibrés et extrêmes.

Niveau 3 (intensité élevée) : Représente l'environnement d'annotation le plus extrême. La borne supérieure b dans les Scénarios 1 et 2 est augmentée de 10 à 20, tandis que l'exposant dans le Scénario 3 est multiplié par un facteur de 10, créant des distributions de coûts fortement déséquilibrées. Ce paramétrage reflète des cas réels où l'annotation nécessite une expertise rare ou un effort intensif, comme l'annotation linguistique fine dans les langues peu dotées (Geva et al., 2019), où un petit sous-ensemble d'échantillons peut être disproportionnellement coûteux à obtenir.

Cela nous permet de tester si nos méthodes restent efficaces alors que les coûts d'annotation deviennent plus inégaux entre les points de données.

## 5.2 Définition du coût normalisé et du budget

Les coûts modélisés g(x) sont des nombres réels positifs. Pour assurer la cohérence indépendamment de l'échelle des coûts, nous normalisons les coûts de sorte que (a) le coût moyen est 1, et (b) le coût total est approximativement égal à la taille de l'ensemble de données de pool initial D<sup>0</sup><sub>pool</sub>. ∀x ∈ D<sup>0</sup><sub>pool</sub>, nous re-définissons g(x), la valeur de coût normalisée de x comme :

p06-01.png

Nous définissons le budget global comme un pourcentage p du coût total d'étiquetage du pool initial :

p06-02.png

## 6 Expériences

Nous avons mené nos expériences dans un cadre de classification multilingue avec apprentissage actif sensible au budget. Pour les expériences, nous avons fixé b = 80, k = 60, p = 30, et R = 5.

## 6.1 Ensembles de données et métriques d'évaluation

Nous évaluons nos méthodes sur MasakhaNEWS (Adelani et al., 2023), un banc d'essai de classification de sujets d'actualités multilingue couvrant 17 langues africaines issues de diverses familles (Afro-Asiatique, Langues nigéro-congolaises, Indo-Européenne) et régions d'Afrique de l'Est, de l'Ouest, du Centre et du Sud. Chaque article est étiqueté avec l'un des sept sujets: affaires, divertissement, santé, politique, religion, sport ou technologie. Le jeu de données fournit 2 000 à 12 000 articles par langue provenant de médias internationaux (par exemple, BBC, VOA) et de sources africaines locales (par exemple, Gambuuze, Isolezwe).

MasakhaNEWS est particulièrement adapté à notre étude pour trois raisons : (1) il s'agit du banc d'essai le plus complet publiquement disponible pour la classification des actualités africaines, couvrant divers contextes linguistiques et régionaux ; (2) il offre des étiquettes fiables, annotées par des humains, dans plusieurs domaines, ce qui le rend précieux pour évaluer l'apprentissage actif où les coûts d'annotation sont critiques ; et (3) il reflète des conditions réalistes de faible ressource, avec des données modestes par langue et des coûts d'annotation variables liés à la disponibilité et à l'expertise des annotateurs. Ces propriétés en font un banc d'essai idéal pour explorer l'apprentissage actif sensible au budget en TAL africain.

Nous suivons les divisions officielles d'entraînement, de développement et de test pour toutes les langues. Pour nos expériences d'apprentissage actif, nous divisons en outre l'ensemble d'entraînement officiel en deux moitiés égales : l'une sert de D<sup>0</sup><sub>train</sub>, et l'autre devient le pool non étiqueté D<sup>0</sup><sub>pool</sub>, où nous rejetons complètement les étiquettes de vérité terrain pour imiter un scénario réaliste, non étiqueté et peu doté. Cela garantit que D<sup>0</sup><sub>train</sub> et D<sup>0</sup><sub>pool</sub> proviennent du même domaine et de la même distribution, empêchant le décalage de domaine entre les données étiquetées initiales et le pool non étiqueté, ce qui pourrait influencer les performances en aval du modèle (Adelani et al., 2022). Une telle configuration reflète les flux de travail d'annotation réalistes dans le TAL africain, où un ensemble d'amorçage initial peut être étiqueté, mais la majeure partie du texte disponible reste non étiqueté, nécessitant une requête active sous contraintes budgétaires.

La performance en aval est évaluée sur un ensemble de test après chaque tour r. Nous évaluons l'efficacité principalement en utilisant le score F1. Nous rapportons la performance finale à partir du dernier tour d'acquisition, en faisant la moyenne sur cinq graines aléatoires. Les détails des hyperparamètres sont fournis dans le tableau 6.

p07-01.png

Tableau 1 : Scores macro-F1 de niveau 1 dans les trois scénarios. BatchBALD surpasse systématiquement les autres méthodes de référence d'apprentissage actif, l'échantillonnage aléatoire et les RABS. Les scores en gras indiquent la meilleure performance par langue et par scénario.

p07-02.png

Tableau 2 : Évaluation des Performances pour le Scénario 1 à Différents Niveaux d'Intensité. La dernière colonne montre le gain moyen en pourcentage relatif de chaque méthode par rapport à la référence pour le score F1. Les valeurs en gras indiquent la méthode la plus performante pour chaque langue et niveau.

p07-03.png

Tableau 3 : Évaluation des performances pour le scénario 2 à différents niveaux d'intensité. La dernière colonne indique le gain en pourcentage relatif moyen de chaque méthode par rapport à la référence. Les valeurs en gras indiquent la méthode la plus performante pour chaque langue et niveau.

## 6.2 Modèle

Le modèle de langage pré-entraîné utilisé dans toutes nos expériences est AfroXLMR-Large (Alabi et al., 2022), un transformeur multilingue obtenu par un pré-entraînement MLM continu de XLM-R Large sur 17 langues africaines, y compris l'amharique, le haoussa, l'igbo, l'oromo, le swahili, le yoruba, et d'autres, couvrant les principales familles de langues africaines, ainsi que trois langues bien dotées : l'anglais, le français et l'arabe. Nous avons choisi AfroXLMR-Large car il fournit des représentations linguistiques plus fortes pour les langues africaines par rapport aux modèles multilingues standards, grâce à son adaptation sur de grands corpus de textes africains. Des travaux antérieurs (Alabi et al., 2022) ont démontré qu'AfroXLMR améliore significativement les performances des tâches en aval par rapport aux modèles multilingues pré-entraînés tels que XLM-R dans des contextes africains peu dotés, le rendant particulièrement adapté pour évaluer les méthodes d'apprentissage actif où la rareté des données et les coûts d'annotation sont des défis clés.

p08-01.png

Tableau 4 : Évaluation des Performances pour le Scénario 3 à Différents Niveaux d'Intensité. Les valeurs en gras indiquent la méthode la plus performante pour chaque langue et niveau. La dernière colonne rapporte le gain en pourcentage relatif moyen de chaque méthode par rapport à la référence.

p08-02.png

Figure 1 : Amélioration au niveau de la langue de HS-BDK et LC-BDK par rapport à la référence à travers des niveaux croissants d'intensité de coût d'acquisition, présentée par scénario. Chaque point représente l'amélioration du score F1 pour une langue donnée à un niveau de coût spécifique, et les lignes en pointillé indiquent la droite de meilleur ajustement. Les valeurs de pente indiquent le taux estimé d'amélioration à mesure que l'intensité du coût augmente. Cette visualisation met en évidence la manière dont chaque méthode évolue dans des conditions de coût variables au sein de chaque scénario.

## 6.3 Systèmes de référence

Nous évaluons six fonctions d'acquisition d'apprentissage actif largement connues et utilisées, notamment l'échantillonnage aléatoire, BALD (Gal et al., 2017a), SoftRank-BALD, Softmax-BALD, PowerBALD (Kirsch et al., 2023) et BatchBALD (Kirsch et al., 2019). Toutes les méthodes utilisent la même taille de requête, la même architecture de modèle et la même configuration d'apprentissage.

De plus, nous évaluons une autre ligne de base auto-créée, une sélection budgétisée légère consciente de la redondance (RABS) qui remplace l'information mutuelle conjointe de BatchBALD par un score BALD point par point et une pénalité de diversité par paire sous C<sup>r</sup>. RABS sert de référence en distillant l'intuition de BatchBALD dans une formulation légère sensible à la redondance, nous permettant de tester son efficacité sous des contraintes budgétaires. Étant donné l'ensemble pré-sélectionné A (décrit dans la Section 4.1), nous calculons les similitudes de cosinus par paires sim<sub>i j</sub> ≥0, parmi les éléments de A, et nous construisons B<sup>r</sup> en résolvant

p08-03.png

sous réserve de l'équation 2, où λ ≥ 0 fait un compromis entre l'informativité et la redondance. Nous linéarisons x<sub>i</sub>x<sub>j</sub> via les auxiliaires y<sub>i j</sub> avec y<sub>i j</sub> ≤ x<sub>i</sub>, y<sub>i j</sub> ≤ x<sub>j</sub>, y<sub>i j</sub> ≥ x<sub>i</sub>+x<sub>j</sub>−1, ce qui donne un programme linéaire à entiers mixtes. Les contraintes garantissent y<sub>i j</sub> = 1 si à la fois x<sub>i</sub> et x<sub>j</sub> sont sélectionnés, de sorte que la pénalité ne s'applique qu'aux éléments similaires sélectionnés conjointement. Nous fournissons des détails complets sur le RABS dans l'annexe.

## 7 Résultats et discussion

Dans le contexte à coût uniforme, BatchBALD atteint les meilleures performances dans la plupart des langues, nous l'utilisons donc à la fois comme référence principale et comme fonction d'informativité â dans KnapsackBALD.

Sous des coûts non uniformes, HS-BDK et LC-BDK s'améliorent tous les deux par rapport à la référence, l'ampleur de l'amélioration augmentant à mesure que l'intensité des coûts augmente. Dans nos scénarios, les gains sont modestes à faible intensité et substantiels à haute intensité (environ +12 %), indiquant que l'acquisition sensible aux coûts est particulièrement bénéfique lorsque les coûts sont plus hétérogènes.

Les deux variantes présentent des schémas différents. LC-BDK montre souvent de plus grands gains relatifs à une intensité plus élevée dans les scénarios 1 et 3, tandis que HS-BDK affiche des améliorations plus cohérentes entre les langues et les scénarios, en particulier dans le scénario 2. Ce sont des observations descriptives de nos expériences plutôt que des affirmations sur les mécanismes sous-jacents.

L'analyse de la pente dans la Figure 1 soutient ces tendances : les pentes sont positives pour les deux méthodes à mesure que l'intensité augmente, avec LC-BDK présentant généralement des pentes plus raides dans les Scénarios 1 et 3 et HS-BDK montrant des pentes plus plates mais constamment positives. Dans l'ensemble, les deux méthodes surpassent plus clairement la référence à mesure que l'hétérogénéité des coûts augmente.

En résumé, nos expériences montrent que la sélection de lots sensible aux coûts procure des avantages croissants à mesure que l'intensité des coûts augmente. Entre les deux stratégies, LC-BDK tend à procurer des améliorations plus importantes à une intensité élevée, tandis que HS-BDK offre des gains plus stables dans différents contextes. Nous rapportons ces tendances comme des résultats empiriques spécifiques à nos scénarios et modèles de coûts.

## 8 Conclusion

Cet article présente une nouvelle configuration d'apprentissage actif avec des coûts non uniformes pour optimiser la sélection d'échantillons pour les modèles d'apprentissage automatique dans les langues africaines sous-équipées. Nous avons proposé deux méthodes, HS-BDK et LC-BDK, et les avons évaluées à des niveaux croissants d'intensité des coûts d'acquisition. Nos méthodes ont constamment surperformé les références, l'écart de performance s'élargissant à mesure que l'intensité des coûts augmentait. Dans le cadre des régimes de coûts d'annotation hétérogènes considérés, ces résultats démontrent que la prise en compte explicite de la variabilité des coûts dans la sélection des échantillons peut améliorer considérablement les performances, en particulier dans les contextes de ressources limitées. Les recherches futures pourraient explorer l'extension de ces méthodes à d'autres domaines et configurations de coûts pour améliorer davantage l'adaptabilité et les performances des modèles.

## 9 Limites

Ce travail introduit un nouveau cadre d'apprentissage actif sensible aux coûts, adapté aux contextes sous-équipés, et démontre des améliorations constantes à travers diverses langues africaines et structures de coûts.

Bien que notre approche s'applique de manière générale, nous nous concentrons sur les tâches de classification de textes et les simulations de coûts alignées avec des scénarios réalistes. L'extension de ce cadre à d'autres tâches (par exemple, la traduction automatique ou la parole) et la validation dans des environnements d'annotation réels restent des avenues précieuses pour les travaux futurs. Néanmoins, les méthodes sont applicables à de multiples tâches et offrent des preuves empiriques solides de robustesse et d'adaptabilité sous différentes dynamiques de coûts d'annotation.

## 10 Considérations éthiques et risques

Cette recherche n'implique pas la collecte ou l'annotation de données sensibles. Toutes les expériences sont menées sur des jeux de données accessibles au public, et les méthodes proposées sont agnostiques aux modèles et indépendantes de la tâche. Notre objectif principal est d'améliorer l'efficacité et l'inclusion dans les technologies du langage pour les langues peu dotées, en particulier pour les langues africaines. Bien que nous simulions des conditions de coût, le déploiement dans le monde réel doit garantir que les pratiques d'annotation restent transparentes, participatives et alignées sur les besoins des communautés locales. Cela inclut le respect de la diversité linguistique et l'évitement de la marginalisation des dialectes ou groupes de locuteurs moins représentés.

## Remerciements

Les auteurs remercient NVIDIA pour la fourniture de ressources informatiques. Nous remercions également le soutien financier du programme Canada CIFAR AI Chair. Cette recherche a été réalisée en partie grâce au financement du Connected Minds Canada First Research Excellence Fund pour Ines Arous.

## Notes

1 https://www.mturk.com/

## Références

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, sana al azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Tshinu Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. Masakhanews: News topic classification for african languages. Preprint, arXiv:2304.09972.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Jordan T. Ash, Chicheng Zhang, Akshay Krishnamurthy, John Langford, and Alekh Agarwal. 2020. Deep batch active learning by diverse, uncertain gradient lower bounds. In International Conference on Learning Representations.

Shayok Chakraborty. 2020. Asking the right questions to the right users: Active learning with imperfect oracles. Proceedings of the AAAI Conference on Artificial Intelligence, 34(04):3365–3372.

Derek Chen, Zhou Yu, and Samuel R Bowman. 2021. Clean or annotate: How to spend a limited data collection budget. arXiv preprint arXiv:2110.08355.

Pinar Donmez and Jaime G. Carbonell. 2008. Proactive learning: cost-sensitive active learning with multiple imperfect oracles. In Proceedings of the 17th ACM Conference on Information and Knowledge Management, CIKM '08, page 619–628, New York, NY, USA. Association for Computing Machinery.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. 2022. AfroLM: A self-active learning-based multilingual pretrained language model for 23 African languages. In Proceedings of The Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pages 52–64, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

David Eberhard, Gary Simons, and Chuck Fennig. 2019. Ethnologue: Languages of the World, 22nd Edition.

Yarin Gal, Riashat Islam, and Zoubin Ghahramani. 2017a. Deep bayesian active learning with image data. In Proceedings of the 34th International Conference on Machine Learning - Volume 70, ICML'17, page 1183–1192. JMLR.org.

Yarin Gal, Riashat Islam, and Zoubin Ghahramani. 2017b. Deep Bayesian active learning with image data. In Proceedings of the 34th International Conference on Machine Learning-Volume 70, pages 1183–1192. JMLR. org.

Xiaoying Gan, Xiong Wang, Wenhao Niu, Gai Hang, Xiaohua Tian, Xinbing Wang, and Jun Xu. 2017. Incentivize multi-class crowd labeling under budget constraint. IEEE Journal on Selected Areas in Communications, 35(4):893–905.

Ruijiang Gao and Maytal Saar-Tsechansky. 2020. Costaccuracy aware adaptive labeling for active learning. Proceedings of the AAAI Conference on Artificial Intelligence, 34(03):2569–2576.

Mor Geva, Yoav Goldberg, and Jonathan Berant. 2019. Are we modeling the task or the annotator? an investigation of annotator bias in natural language understanding datasets. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 1161–1166, Hong Kong, China. Association for Computational Linguistics.

Rupak Raj Ghimire, Bal Krishna Bal, and Prakash Poudyal. 2023. Active learning approach for fine-tuning pre-trained ASR model for a low-resourced language: A case study of Nepali. In Proceedings of the 20th International Conference on Natural Language Processing (ICON), pages 82–89, Goa University, Goa, India. NLP Association of India (NLPAI).

Daniel Grießhaber, Johannes Maucher, and Ngoc Thang Vu. 2020. Fine-tuning bert for low-resource natural language understanding via active learning. arXiv preprint arXiv:2012.02462.

Marek Herde, Denis Huseljic, Bernhard Sick, and Adrian Calma. 2021. A survey on cost types, interaction schemes, and annotator performance models in selection algorithms for active learning in classification. IEEE Access, 9:166970–166989.

Maxime Heuillet, Ola Ahmad, and Audrey Durand. 2024. Neural active learning meets the partial monitoring framework. In Proceedings of the Fortieth Conference on Uncertainty in Artificial Intelligence, volume 244 of Proceedings of Machine Learning Research, pages 1621–1639. PMLR.

Sheng-Jun Huang, Jia-Lve Chen, Xin Mu, and Zhi-Hua Zhou. 2017. Cost-effective active learning from diverse labelers. In Proceedings of the Twenty-Sixth International Joint Conference on Artificial Intelligence, IJCAI-17, pages 1879–1885.

Moksh Jain, Emmanuel Bengio, Alex HernandezGarcia, Jarrid Rector-Brooks, Bonaventure F. P. Dossou, Chanakya Ajit Ekbote, Jie Fu, Tianyu Zhang, Michael Kilgour, Dinghuai Zhang, Lena Simine, Payel Das, and Yoshua Bengio. 2022. Biological sequence design with GFlowNets. In Proceedings of the 39th International Conference on Machine Learning, volume 162 of Proceedings of Machine Learning Research, pages 9786–9801. PMLR.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Hans Kellerer, Ulrich Pferschy, David Pisinger, Hans Kellerer, Ulrich Pferschy, and David Pisinger. 2004. Introduction to np-completeness of knapsack problems. Knapsack problems, pages 483–493.

Andreas Kirsch, Joost van Amersfoort, and Yarin Gal. 2019. BatchBALD: efficient and diverse batch acquisition for deep Bayesian active learning. Curran Associates Inc., Red Hook, NY, USA.

Andreas Kirsch, Sebastian Farquhar, Parmida Atighehchian, Andrew Jesson, Frederic BranchaudCharron, and Yarin Gal. 2023. Stochastic batch acquisition: A simple baseline for deep active learning. Preprint, arXiv:2106.12059.

Akshay Krishnamurthy, Alekh Agarwal, Tzu-Kuo Huang, John Langford, and Hal Daumé III. 2019. Active learning for cost-sensitive classification. Journal of Machine Learning Research.

Adithya Kulkarni, Mohna Chakraborty, Sihong Xie, and Qi Li. 2023. Optimal budget allocation for crowdsourcing labels for graphs. In Uncertainty in Artificial Intelligence, pages 1154–1163. PMLR.

Ji-Ung Lee, Christian M. Meyer, and Iryna Gurevych. 2020. Empowering Active Learning to Jointly Optimize System and User Demands. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4233–4247, Online. Association for Computational Linguistics.

Karan Malhotra, Shubham Bansal, and Sriram Ganapathy. 2019. Active learning methods for low resource end-to-end speech recognition. In Interspeech, pages 2215–2219.

Katerina Margatina, Giorgos Vernikos, Loïc Barrault, and Nikolaos Aletras. 2021. Active learning by acquiring contrastive examples. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 650–663, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

Hieu T. Nguyen and Arnold Smeulders. 2004. Active learning using pre-clustering. In Proceedings of the Twenty-First International Conference on Machine Learning, ICML '04, page 79, New York, NY, USA. Association for Computing Machinery.

Ozan Sener and Silvio Savarese. 2018a. Active learning for convolutional neural networks: A core-set approach. In International Conference on Learning Representations.

Ozan Sener and Silvio Savarese. 2018b. Active learning for convolutional neural networks: A core-set approach. In International Conference on Learning Representations.

Burr Settles. 2012. Active learning. Synthesis Lectures on Artificial Intelligence and Machine Learning, 6(1):1–114.

Burr Settles, Mark Craven, and Lewis Friedland. Active learning with real annotation costs.

Aditya Siddhant and Zachary C Lipton. 2018. Deep Bayesian active learning for natural language processing: Results of a large-scale empirical study. arXiv preprint arXiv:1808.05697.

Katrin Tomanek and Udo Hahn. 2010. A comparison of models for cost-sensitive active learning. In Coling 2010: Posters, pages 1247–1255, Beijing, China. Coling 2010 Organizing Committee.

Keze Wang, Dongyu Zhang, Ya Li, Ruimao Zhang, and Liang Lin. 2017. Cost-effective active learning for deep image classification. IEEE Transactions on Circuits and Systems for Video Technology, 27(12):2591–2600.

Kaige Xie, Cheng Chang, Liliang Ren, Lu Chen, and Kai Yu. 2018. Cost-sensitive active learning for dialogue state tracking. In Proceedings of the 19th Annual SIGdial Meeting on Discourse and Dialogue, pages 209–213, Melbourne, Australia. Association for Computational Linguistics.

Chicheng Zhang and Kamalika Chaudhuri. 2015. Active learning from weak and strong labelers. In Advances in Neural Information Processing Systems, volume 28. Curran Associates, Inc.

## A Formulation générale de RABS

Nous considérons un problème de sélection sur un ensemble de n éléments candidats, indexés par i ∈ {1,..., b}. Chaque élément est associé à un score d'informativité a<sub>i</sub> ≥ 0, un coût g(x<sub>i</sub>) ≥ 0, et peut être comparé par paires avec d'autres éléments à travers une mesure de similarité sim<sub>i j</sub> ≥ 0 pour chaque paire distincte (i, j) avec i < j. La variable de décision x<sub>i</sub> ∈ {0, 1} indique si l'élément i est sélectionné.

L'objectif est de sélectionner un sous-ensemble d'éléments qui maximise l'informativité totale tout en pénalisant la redondance, sous réserve du budget total disponible C<sup>r</sup> sur les coûts. La formulation quadratique naturelle du problème est

p12-01.png

Le premier terme de l'Éq. 6 récompense la sélection d'objets informatifs, tandis que le second terme soustrait une pénalité pour la sélection conjointe d'objets similaires, encourageant ainsi la diversité. La contrainte budgétaire de l'équation 7 garantit que le coût total des éléments sélectionnés ne dépasse pas C<sup>r</sup>.

## A.1 Linéarisation

Les termes quadratiques x<sub>i</sub>x<sub>j</sub> rendent le modèle un programme quadratique binaire. Pour obtenir un programme linéaire équivalent, nous introduisons des variables auxiliaires continues y<sub>i j</sub> ∈ [0, 1] pour i < j, chacune représentant le produit x<sub>i</sub>x<sub>j</sub>. Le modèle linéarisé est

p12-04.png

Les contraintes (Eqs. 10-12) garantissent que y<sub>i j</sub> = 1 si et seulement si x<sub>i</sub> et x<sub>j</sub> sont tous deux égaux à 1, ce qui est nécessaire car le terme sim<sub>i j</sub> est soustrait dans la fonction objectif et représente donc une pénalité. Sans la limite inférieure (équation 12), le solveur pourrait définir y<sub>i j</sub> = 0 pour éviter la pénalité même lorsque les deux éléments sont sélectionnés.

## A.2 Formulation à paire unique

Pour une paire spécifique (i, j), définissons a := a<sub>i</sub>, b := a<sub>j</sub>, et c := sim<sub>i j</sub> ≥ 0. Avec des décisions binaires x<sub>i</sub>, x<sub>j</sub> ∈ {0, 1}, la contribution par paire à l'objectif, sous un budget optionnel à deux éléments c<sub>i</sub>x<sub>i</sub> + c<sub>j</sub>x<sub>j</sub> ≤ R, est

p12-10.png

Ici, y est une variable auxiliaire exactement égale à x<sub>i</sub>x<sub>j</sub> dans toute solution binaire optimale, garantissant que la pénalité c n'est appliquée que lorsque les deux éléments sont sélectionnés.

## A.3 Résultats et analyse

Dans les trois scénarios, la pénalité de redondance présente un optimum stable et peu profond : λ = 0,6 donne le Macro-F1 le plus élevé pour presque toutes les langues dans les Scénarios 1 et 2, et pour la plupart des langues dans le Scénario 3 (avec une exception mineure où λ = 0,8 est légèrement meilleur). La performance varie peu sur le balayage λ ∈ {0,5, 1,0}, indiquant que la méthode n'est pas excessivement sensible aux changements modérés de la force de la pénalité. Les valeurs plus grandes de λ tendent à légèrement sous-sélectionner dans les régions denses (scores plus bas à λ = 1,0), tandis que les valeurs plus petites réduisent le bénéfice de la dé-duplication (scores plus bas à λ = 0,5).

p13-01.png

Tableau 5 : Scores de Macro-F1 dans les scénarios 1, 2 et 3 pour différentes valeurs du poids de la diversité λ. Le meilleur résultat par langue (colonne) dans chaque bloc de scénarios est en caractères gras.

Pris ensemble, les résultats soutiennent l'utilisation d'un faible poids de redondance par défaut, λ≈0,6, et éventuellement un réglage dans [0,6, 0,8] si un cycle de développement est disponible.

## B Hyperparamètres expérimentaux

p13-02.png

Tableau 6 : Configuration expérimentale pour l'entraînement des modèles
