> Machine translation (fr) of "Using ordinal logistic regression to analyse self-reported usage of, and attitudes towards swearwords" by Roald Eiselen, Gerhard B Van Huyssteen, https://upjournals.up.ac.za/index.php/dhasa/article/view/3861, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Utilisation de la régression logistique ordinale pour analyser l'utilisation auto-déclarée des gros mots et les attitudes à leur égard

Roald Eiselen, Gerhard B Van Huyssteen

**Affiliations**  
Eiselen, Roald, and Van Huyssteen, Gerhard B  
Centre for Text Technology (CTexT), North-West  
University, Potchefstroom, South Africa  


## Résumé

Les données de type Likert sont couramment utilisées dans de nombreux domaines de recherche en sciences humaines: de l'évaluation de la convivialité de différentes conceptions d'interface utilisateur, à la détermination de la probabilité que les utilisateurs votent pour un parti politique particulier, à l'évaluation du matériel de cours - pour ne citer que quelques exemples. Malgré sa prévalence, il existe encore quelques désaccords au sein de la communauté statistique sur le fait de savoir si les échelles de type Likert sont de véritables variables ordinales, et par implication si les tests paramétriques sont légitimes à utiliser dans de tels cas (Endresen & Janda 2017).

Dans cet article, nous explorons un test statistique paramétrique, à savoir la régression logistique ordinale des cotes cumulatives (OLR), en tant que méthode d'analyse des données autodéclarées dans les sciences humaines. À titre d'illustration, notre attention se porte spécifiquement sur les données des utilisateurs auto-déclarées concernant leur utilisation des gros mots et leurs attitudes à leur égard, dans le but d'identifier les attributs démographiques qui sont prédictifs de leur utilisation et/ou de leurs attitudes.

Après une brève description des données que nous utilisons, y compris la manière dont les données sont collectées, nous donnons une vue d'ensemble pour non-spécialiste de l'OLR. Puisqu'un de nos objectifs est de démontrer l'utilisabilité de l'OLR, nous appliquons notre discussion de manière pratique à une procédure étape par étape (basée sur Laerd Statistics 2015) qui pourrait être suivie facilement. Nous démontrons l'utilité des résultats dans les rapports sur l'utilisation et l'attitude envers deux jurons afrikaans quasi synonymes. Nous montrons, entre autres, que les rapports de cotes qui sont générés dans le cadre de la procédure de modélisation peuvent être utilisés pour tirer des conclusions directes sur des groupes démographiques spécifiques.

## Mots-clés

Échelle de Likert, linguistique, offensivité, régression logistique ordinale, modélisation statistique

## 1 Introduction

Au cours des dernières décennies, l’utilisation de méthodes statistiques dans les enquêtes linguistiques est devenue de plus en plus courante, voire la norme dans de nombreux sous-domaines de la linguistique (Gries 2015). Décider de la méthode statistique à utiliser peut être une tâche quelque peu décourageante, car la nature du test, ainsi que les hypothèses associées au test statistique, peuvent limiter les types de tests disponibles pour un chercheur. Ces facteurs, bien sûr, ont également un impact direct sur les types d'analyse et d'interprétation des résultats qui peuvent être effectués.

Plusieurs types d’analyse sont couramment utilisés dans l’analyse linguistique, y compris l’utilisation de statistiques descriptives, de tests de qualité d’ajustement, de plans monofactoriels et de modélisation linéaire (voir, entre autres, Baayen 2019; Eddington 2015; Gries 2013). Cependant, l'utilisation de la modélisation logistique généralisée (c'est-à-dire à effets mixtes), qui prend en compte plusieurs variables prédictives (c'est-à-dire indépendantes) pour prédire la valeur d'une variable de résultat (c'est-à-dire dépendante), a été moins répandue. Étant donné que des aspects de la production du langage (parler/écrire) et de la perception (entendre/lire), ainsi que des attitudes telles que l'offensivité d'un mot, la prominence perçue d'un mot, etc., peuvent être le résultat d'une combinaison de facteurs, il est attendu que l'utilisation de modèles généralisés puisse être un outil statistique précieux pour l'analyse et l'interprétation des phénomènes linguistiques (Baayen & Linke 2020 ; Gries 2021). Cela ne serait cependant pas applicable uniquement à la linguistique, mais aussi plus largement dans d'autres domaines des humanités numériques. Dans cet esprit, nous étudions l'utilisation d'un type particulier de modèle logistique généralisé, à savoir la régression logistique ordinale cumulative (OLR).

L'OLR est un test statistique paramétrique qui décrit la relation entre une variable de résultat ordinale (c'est-à-dire des données catégorielles ordonnées) et une ou plusieurs variables prédictives ordinales, catégorielles ou continues. OLR vous permet de déterminer lesquelles de vos variables prédictives ont un effet statistiquement significatif sur une variable de résultat, ainsi que de déterminer dans quelle mesure le modèle OLR prédit la variable de résultat, étant donné un ensemble de variables prédictives. En plus de déterminer l'interaction des variables et la prédiction, l'OLR peut facilement être interprété comme un rapport de cotes, ce qui offre une possibilité supplémentaire d'interprétation pour appliquer les résultats des modèles OLR dans des contextes réels (Friendly et al. 2015; Harrel 2015).

Pour étudier l'applicabilité de l'OLR à la recherche linguistique, nous utilisons les données recueillies à partir de What The Swearword?! (WTS) [1]. L'un des objectifs de ce projet est de déterminer les notes d'offensivité des jurons en afrikaans (c'est-à-dire tout mot ou expression pouvant être offensant pour certains utilisateurs dans certains contextes), ce qui pourrait être pertinent pour les développeurs de contenu, tels que les auteurs, les éditeurs, les producteurs de films, etc.

L'objectif de cet article est de démontrer l'utilité de l'OLR pour ce type d'enquête. Pour cette étude exploratoire et à des fins d'illustration, nous déterminons, pour seulement deux jurons quasi-synonymes, à savoir feeks et helleveeg ('vieille sorcière, mégère, harpie'), la relation entre les informations démographiques, et les évaluations de l'usage et des attitudes auto-déclarées. Nous voulons spécifiquement répondre aux questions suivantes :

Peut-on utiliser OLR pour prédire l'utilisation et les attitudes à l'égard des jurons?

Quelles variables prédictives ont un effet statistiquement significatif sur l'utilisation et les attitudes à l'égard de ces deux jurons?

Les variables prédictives ayant un effet statistiquement significatif sur une variable de résultat particulière sont-elles les mêmes pour les synonymes proches?

L’interprétation des ratios de cotes peut-elle être utilisée pour fournir des conseils pratiques aux développeurs de contenu concernant les jurons?

Pour répondre à ces questions, nous commençons par un bref aperçu des données que nous utilisons aux fins du présent document, y compris des discussions sur nos procédures d'échantillonnage et de collecte. La section 3 donne un aperçu des quatre hypothèses de l'OLR, ainsi que de la procédure à suivre pour la modélisation de l'OLR. Cette procédure est ensuite illustrée en détail dans la section 4.1, avant que nous ne présentions également des moyens plus concis de présenter les résultats dans la section 4.2. Nous concluons par une brève discussion de nos conclusions, ainsi que des idées pour les travaux futurs.

## 2 Données sur les jurons

Le site web du projet WTS (vloek.co.za) a été conçu et développé dans le but principal de collecter des données auprès des utilisateurs, tout en expérimentant une variété d'enquêtes, de sondages, de questionnaires et d'autres outils de collecte de données. Les répondants volontaires, recrutés par échantillonnage opportuniste et boule de neige (c.-à-d. via les médias sociaux), doivent s'inscrire en tant qu'utilisateurs pour participer en tant que répondants (auto-sélectionnés). Au 21 août 2021, il y a 2 088 utilisateurs enregistrés sur le site web, qui sont tous éligibles pour participer aux enquêtes.

## 2.1 Démographie

Au cours du processus d'inscription, les participants fournissent des informations démographiques, ainsi que des informations autodéclarées sur leur religion, leur politique et leur vision du monde. La sélection de ces questions et de leurs catégories est basée sur des études psychosociolinguistiques similaires (par exemple Beers Fägersten 2007 ; Dewaele 2016 ; Janschewitz 2008 ; Jay 2000, 2020 ; Van Sterkenburg 2001 ; Vingerhoets et al. 2013) où des relations statistiques entre un ou plusieurs de ces facteurs ont été corrélées avec l'utilisation et les attitudes envers les grossièretés. Les informations suivantes, entre autres, sont disponibles pour tous les participants à l'étude (avec des options pour "autre" ou "ne veulent pas répondre" dans certains cas):

Groupe d'âge (trois catégories ; ordinal)

Sexe (quatre catégories; nominal)

Genre (trois catégories ; nominal) [2]

Race (cinq catégories; nominale)

Groupe de taille (huit catégories ; ordinal)

Niveau de qualification le plus élevé (12 catégories, nominal)

Groupe de revenu (huit catégories; ordinal)

Point de vue religieux (échelle de cinq points, de Pas du tout religieux à Très religieux)

Opinion politique (échelle de cinq points, de Très libéral à Très conservateur)

Vision du monde (concernant les questions morales et sociales; échelle de cinq points, de très libéral, à très conservateur)

En raison de notre méthode et de notre mode d'échantillonnage (médias sociaux et un site web), nous avons supposé a priori que notre population échantillonnée ne sera pas représentative de la population générale afrikaans, puisque certaines hypothèses inhérentes existent à propos de cette population. Cela inclut le fait qu'ils:

ont un accès régulier à un ordinateur/appareil mobile et à une connexion Internet ;

sont technologiquement avertis (p. ex., ils utilisent des plateformes de médias sociaux);

ont un intérêt pour la langue, et plus particulièrement pour les jurons ou autres tabous ;

sont donc probablement moins facilement offensés par de tels mots et tabous (même s'ils n'utilisent pas et/ou n'approuvent pas de tels mots) ; et

ainsi se perçoivent comme plutôt éclairés/libéraux.

Ces hypothèses sont confirmées lorsque nous examinons les statistiques descriptives des groupes ayant répondu aux questionnaires pour les deux mots en question (pour feeks n=133 ; pour helleveeg n=90). Seule une petite proportion des répondants a 60 ans ou plus (21,1 % pour feeks et 18,9 % pour helleveeg) ; pour les deux questions, l'ensemble de la population est blanche, et il y a plus d'hommes que de femmes (contrairement à la population afrikaans générale [3]) ; et la population est très éduquée (64,7 % des répondants pour feeks et 73,3 % pour helleveeg ont un diplôme universitaire). Bien que l'ensemble de la population pour les deux questions soit majoritairement religieuse à quelque degré, seulement 7,5 % (feeks) et 8,8 % (helleveeg) des répondants s'identifient comme conservateurs ou très conservateurs.

Lors de l'interprétation de l'un quelconque des résultats de ce projet, il faut donc être conscient du fait que la population de l'échantillon n'est pas représentative de la communauté afrikaans. De tels résultats doivent donc être préférablement considérés comme des éléments individuels de preuve empirique qui doivent être corroborés par d'autres preuves, afin d'obtenir une vision d'ensemble d'un puzzle plus grand.

## 2.2 Collecte de données autodéclarées

L'un des principaux types de sondages courts du projet est le sondage à mot unique (SWS), où un seul juron par sondage est présenté aux participants inscrits. L'objectif des SWS est de les garder aussi courts que possible, afin de prévenir la fatigue des répondants - "un phénomène bien documenté qui se produit lorsque les participants à une enquête deviennent fatigués de la tâche de l'enquête et que la qualité des données qu'ils fournissent commence à se détériorer" (Lavrakas 2008). L'hypothèse est que l'on couvrirait plus de mots sur une période de temps, que si l'on devait présenter le même nombre de mots aux participants en une seule session.

Les participants ne sont donc pas tenus de compléter des questionnaires sur tous les mots, mais uniquement ceux auxquels ils souhaitent participer, et/ou pour lesquels ils ont le temps. L'implication de cette façon d'échantillonner est que nous ne pouvons pas supposer que (a) les données par mot sont indépendantes (parce que certains des répondants pourraient avoir répondu à tous les SWS); ou (b) les réponses proviennent du même groupe d'échantillonnage (parce que certains des répondants pourraient ne pas avoir répondu à tous les SWS). Évaluer les avantages et les inconvénients de cette méthode d'échantillonnage n'est cependant pas le focus de cet article, mais sera abordé dans de futures recherches.

Pour faciliter le plus possible la tâche des participants, ceux-ci doivent déclarer leur utilisation d’un mot donné et leurs attitudes à l’égard de ce mot sur des échelles de type Likert, qui sont habituellement utilisées pour recueillir des données qualitatives d’une manière qui fournit des valeurs quantitatives, rendant ainsi possible l’analyse statistique des données (Dubois 2013). Pour cette étude, une échelle de 9 points a été utilisée, où seuls les scores aux deux extrémités sont classés de manière descriptive; cela renforce la notion qu’il existe des distances égales entre chaque point de l’échelle (Endresen & Janda 2017). Les répondants sont priés de rendre compte de leur jugement sur chacune des huit questions suivantes :

1. Combien de fois dites-vous ou écrivez-vous le mot? (Jamais … Très souvent)

2. À quelle fréquence entendez-vous ou lisez-vous ce mot? (Jamais … Très souvent)

3. À quel point trouvez-vous le mot offensant personnellement ? (Pas du tout … Très)

4. À quel point le mot est-il tabou ou socialement inacceptable pour les gens en général ? (Pas du tout … Très)

5. Dans quelle mesure le mot est-il chargé émotionnellement pour vous? (Très négatif...Très positif)

6. À quel point le mot est-il présent? (Pas du tout … Très)

7. À quel point connaissez-vous la signification du mot ? (Pas du tout… Très bien)

8. Le mot utilisé concerne-t-il les hommes seulement, les hommes et les femmes, ou les femmes seulement ? (Hommes seulement … Femmes seulement)

Les réponses à chacune de ces questions sont considérées comme les variables de résultat, tandis que les données démographiques sont considérées comme les variables prédictives. L'hypothèse est qu'un ou plusieurs facteurs démographiques (tels que l'âge, ou la vision politique) auront un effet statistique sur l'utilisation ou les attitudes envers les grossièretés (voir Beers Fägersten 2007; Dewaele 2016; Janschewitz 2008; Jay 2000, 2020; Van Sterkenburg 2001; Vingerhoets et al. 2013).

## 3 Modélisation OLR

La modélisation OLR est un test statistique paramétrique pour déterminer si une ou plusieurs variables prédictives ont un effet statistiquement significatif sur une variable de résultat, et dans quelle mesure le modèle peut prédire la valeur de la variable de résultat, étant donné un ensemble de variables prédictives (Friendly et al. 2015; Harrel 2015; Laerd Statistics 2015). L'OLR a quatre hypothèses qui doivent être prises en compte afin de déterminer si elle est une approche statistique valide pour une étude particulière.

Les deux premières hypothèses sont liées à la conception de l'étude et aux mesures prises. La première hypothèse exige que vous ayez une seule variable de résultat ordinale. L'hypothèse deux stipule que vous devez avoir une ou plusieurs variable(s) prédictrice(s) qui sont continues, catégorielles ou ordinales. Il convient de noter que les variables prédictives ordinales sont traitées comme catégorielles (c.-à-d. qu'elles perdent toute distinction d'ordre interne dans le cadre de la procédure de modélisation).

Les deux dernières hypothèses se rapportent à la façon dont les données correspondent au modèle OLR pour fournir des résultats d'essai valides. L'hypothèse trois stipule qu'il ne doit pas y avoir de multicollinéarité entre deux ou plusieurs variables prédictives continues. Cela signifie que si deux variables prédictives continues sont fortement corrélées, les résultats ne peuvent pas être interprétés avec précision, car il ne sera pas possible de déterminer laquelle des deux variables prédictives contribue à l'explication de la variable de résultat. L'hypothèse quatre, qui est l'hypothèse fondamentale de l'OLR, stipule que vous devez avoir des chances proportionnelles, ce qui signifie que chaque variable prédictive a un effet identique à chaque division cumulative dans la variable de résultat ordinale.

Inspirée par la procédure suggérée par Laerd Statistics (2015), la première étape de la procédure de modélisation OLR consiste à s'assurer que les données respectent les hypothèses du test. La première hypothèse nécessite une variable de résultat qui soit ordinale. Bien que des tests paramétriques, tels que l'OLR, aient été appliqués largement aux données de type Likert dans diverses autres études (par exemple, Zhou et al. 2009), il existe certaines divergences au sein de la communauté quant à savoir si les échelles de type Likert sont de véritables variables ordinales, et par implication si les tests paramétriques tels que l'OLR sont légitimes à utiliser dans de tels cas (Endresen & Janda 2017). Cependant, Endresen & Janda (2017) montrent que pour les données de type Likert, les résultats des tests paramétriques et non paramétriques ont des résultats comparables. Dans cet esprit, nous supposons que les données de type Likert sont en effet ordinales, et que ce type d'analyse paramétrique est valide. Le respect des deuxième et troisième hypothèses est plus facilement confirmé, puisque toutes les variables prédictives (c'est-à-dire, les informations démographiques) sont ordinales ou catégorielles.

La vérification du respect de la quatrième hypothèse est relativement facile à tester dans un logiciel statistique tel que SPSS en utilisant « Test for parallel lines ». Ce test (également connu sous le nom de test du rapport de vraisemblance complet) compare l'ajustement du modèle de cotes proportionnelles à un modèle de cotes cumulatives sans l'hypothèse de cotes proportionnelles. Si l'hypothèse est satisfaite, la valeur de Chi-carré du modèle sera petite et non statistiquement significative (p > 0,05). Toutes les variables qui violent cette hypothèse doivent être exclues d'un modèle OLR.

Après avoir supprimé toutes les variables prédictives qui violent l'une des hypothèses, l'OLR est exécuté, en utilisant un paquet statistique approprié (SPSS dans notre cas). Le test OLR produit trois résultats importants qui devraient être examinés avant d’étudier l’ensemble des estimations des paramètres du modèle :

1. un test de déviance d'ajustement, qui indique si le modèle convient bien aux données, où des valeurs plus grandes sont plus indicatives d'un bon ajustement;

2. un test omnibus (le test du rapport de vraisemblance [4]), qui indique si le modèle prédit la variable de résultat de manière statistiquement significative mieux qu'un modèle ne contenant que la constante (ordonnée à l'origine) (c'est-à-dire un modèle qui ne prend pas en compte les variables prédictives) ; et

3. les effets des différentes variables prédictives, en examinant la statistique de test χ 2 de Wald et la signification statistique associée (où p < 0,05).

Ensuite, en fonction de la signification statistique de l'ajustement du modèle, et de l'effet des différentes variables prédictives dans le modèle, des variables prédictives supplémentaires qui n'ont clairement pas d'effet sur la variable de résultat, pourraient être supprimées – à la fois pour simplifier le modèle, et pour améliorer l'ajustement du modèle. Par conséquent, étant donné les résultats, on peut soit rapporter le modèle tel quel, soit essayer d'améliorer le modèle en sélectionnant uniquement un sous-ensemble des variables prédictives pour voir s'il y a une amélioration de l'ajustement global du modèle. Toutefois, il faut faire preuve de prudence, car il y a souvent des effets intervariables, ce qui pourrait signifier qu'une combinaison de variables prédictives (par exemple, le sexe plus l'âge) pourrait créer un meilleur ajustement du modèle, même si l'une de ces variables prédictives n'a pas d'effet statistiquement significatif sur la variable de résultat.

La dernière étape de la procédure consiste à interpréter les estimations des paramètres de la variable prédictive pour chaque catégorie des variables prédictives, ainsi que leur signification. Cette interprétation devrait fournir un aperçu de l'effet spécifique de chaque catégorie de cette variable prédictive sur la variable de résultat.

## 4 Exemples

## 4.1 Exemple détaillé de la procédure OLR

À titre d'illustration de la procédure décrite dans la section précédente, nous choisissons l'un des mots, feeks, et une variable de résultat, Tabooness ("Dans quelle mesure le mot est-il tabou ou socialement inacceptable pour les gens en général ?"), comme exemple d'application pour la procédure complète. Des exemples supplémentaires, plus concis, de résultats sont présentés dans la section 4.2.

Tableau 1 : Test des effets du modèle : Caractère tabou de « feeks »

p05-01.png

## Étape 1 : Déterminer si les données respectent les hypothèses du test OLR

Étant donné que la variable de résultat est ordinale (c'est-à-dire des données sur une échelle de Likert à 9 points), et que toutes les variables prédictives sont catégorielles, les trois premières hypothèses de la régression logistique ordinale (OLR) sont respectées. Pour la quatrième hypothèse, toutes les variables prédictives sont testées pour la violation de l'hypothèse des cotes proportionnelles. Pour le mot feeks et la variable de résultat Tabooness, quatre des variables prédictives violent l'hypothèse des cotes proportionnelles, à savoir. Qualification, revenu, vision religieuse et vision du monde. Cinq variables ne violent pas cette hypothèse et resteront donc dans le modèle OLR initial.

## Étape 2 : Exécuter OLR et passer en revue les résultats

Pour la variable de résultat « caractère tabou » et cinq variables prédictives, le test de qualité d'ajustement de la déviance a indiqué un bon ajustement des données observées χ 2 (748)=408.662, p=.546, et le test du rapport de vraisemblance prédit statistiquement de manière significative la variable de résultat au-delà du modèle ne contenant que la constante (ordonnée à l'origine), χ 2 (20)=39.284, p=.006. Les effets du modèle produits par OLR, présentés dans le Tableau 1, montrent que trois des variables ont un effet statistiquement significatif sur la variable de résultat, Genre (p=.001), Longueur (p=.042) et Opinion politique (p=.025). Âge (p=.188) et Pays (p=.060) ne montrent pas d'effet statistiquement significatif sur la variable de résultat, bien que le Pays représente la plus grande partie des données.

Étape 3 (facultative) : Exclure les variables prédictives non corrélées pour simplifier le modèle et améliorer son ajustement. Dans le cas du caractère tabou des feeks, nous avons retiré les variables qui ne montrent pas d'effet statistiquement significatif (Âge et Pays), mais cela a diminué l'ajustement du modèle (p = .010). Par conséquent, le maintien des cinq variables a produit l'ajustement statistiquement le plus significatif pour les données observées. Cela est très probablement dû au fait qu'il existe des interactions entre les groupes de variables prédictives, par exemple l'inclusion à la fois de l'Âge et du Genre, qui contribuent à l'ajustement global du modèle.

Tableau 2 : Tableau des estimations de paramètres (condensé) : Caractère tabou de « feeks »

p06-01.png

Étape 4 : Interpréter les résultats en examinant les estimations des paramètres et en déterminant les rapports de cotes pour les valeurs de variables prédictives spécifiques

Le tableau 2 présente une vue condensée des renseignements les plus importants du tableau des estimations des paramètres pour deux groupes de variables, à savoir : Genre et vision politique. Le tableau comprend les valeurs de bêta, de χ de Wald, de signification et de rapport de cotes (Exp(B)).

Puisque nous avons établi que le modèle OLR pour le caractère tabou des feeks s'ajuste aux données observées, nous pouvons maintenant interpréter les informations figurant dans le tableau des estimations de paramètres concernant les effets entre des groupes spécifiques de répondants et la variable de résultat.

Gardez à l'esprit que l'OLR exprime les estimations de paramètres en termes d'un groupe de référence (c'est-à-dire l'une des catégories sous une variable). Pour chaque variable prédictive, une catégorie est sélectionnée comme groupe de référence, et aucun beta ou valeur de signification n'est calculé pour une telle catégorie sélectionnée ; dans le Tableau 2, il s'agit de Genre : Femme, et Politique : Libéral. La valeur Exp(B) représente le rapport de cotes, c'est-à-dire la probabilité que ce groupe attribue un score plus élevé (valeurs supérieures à 1) ou un score plus faible (valeurs inférieures à 1). À titre d'exemple : pour le mot feeks, la cote qu'un homme attribue un score Likert inférieur à celui d'une femme est 3.34 (1/.299) fois plus élevée, ce qui constitue un effet statistiquement significatif, χ (1)=11.191, p=.001. En d'autres termes, nous pourrions nous attendre à ce que les femmes soient plus susceptibles d'attribuer au mot feeks une note de tabou plus élevée que les hommes.

Un autre exemple : Les chances que les personnes qui sont très libérales attribuent un score Likert plus bas que les personnes qui sont libérales sont de 3,85 fois, ce qui est également un effet statistiquement significatif, χ (1) = 8,769, p = 0,003. En revanche, les répondants politiquement conservateurs sont 1,56 fois plus susceptibles d'attribuer un score plus élevé que les répondants libéraux, mais cet effet n'est pas statistiquement significatif (p = 0,523).

Dans la section suivante, nous appliquons la même procédure à deux variables de résultat pour feeks et helleveeg, afin de montrer comment les résultats peuvent être rapportés de manière plus concise. Nous illustrons également d'autres interprétations des résultats.

## 4.2 Exemples concis de résultats

Étant donnés deux mots, feeks et helleveeg, et huit variables de résultat, un total de 16 modèles OLR sont possibles. Puisque l'objectif de cet article est de démontrer l'applicabilité des modèles OLR à ce type d'enquête, et par souci de brièveté, nous présentons les tests et les procédures OLR pour seulement deux variables de résultat, à savoir:

À quelle fréquence entendez-vous ou lisez-vous le mot? (Écouter/Lire)

À quel point le mot est-il saillant ? (Prominence)

Comme discuté dans la section précédente, les trois premières hypothèses de l'OLR ne sont pas violées, puisque les variables de résultat sont toutes des données de type Likert, et toutes les variables prédictives sont de nature catégorielle. Pour la quatrième hypothèse, toutes les variables sont testées pour la violation de l'hypothèse des cotes proportionnelles. Pour les deux variables de résultat, dans les deux mots, beaucoup de variables ont violé l'hypothèse de cotes proportionnelles, et ne peuvent donc pas être incluses dans le reste de la procédure. Un résumé des variables prédictives restantes pour chaque variable de résultat pour les deux mots est fourni dans le tableau 3.

Tableau 3 : Variables prédictives restantes après le test pour l'hypothèse de cotes proportionnelles

p07-01.png

La première chose à noter dans ce tableau est qu'il n'y a pas d'ensemble global de variables prédictives qui adhèrent à l'hypothèse des cotes proportionnelles pour les deux mots dans les deux variables de résultat. Des modèles et une sélection de variables distincts sont donc nécessaires pour chaque mot grossier, et pour chaque variable de résultat.

Notez également que toutes les variables prédictives pour helleveeg violent l'hypothèse des cotes proportionnelles pour la variable de résultat Écouter/Lire. Cela provient du fait que la distribution des scores attribués est très asymétrique, et 74,4 % ont attribué soit un 1, soit un 2 sur l'échelle, indiquant qu'ils ne lisent ou n'entendent jamais ou très rarement le mot. [5] Pour feeks, en revanche, il y a une distribution beaucoup plus égale entre les différents scores de l'échelle, avec entre 9 % et 15,3 % des réponses pour 7 des 9 scores de l'échelle. Bien qu'il n'y ait pas d'hypothèse inhérente concernant la distribution des données pour OLR, dans les cas où la distribution est fortement asymétrique sur la variable de résultat, il est probable que soit toutes les variables prédictives violeront l'hypothèse des probabilités proportionnelles, soit que le modèle résultant ne sera pas significativement meilleur qu'un modèle ne contenant que la constante (ordonnée à l'origine).

Compte tenu de ces variables prédictives restantes, nous créons d'abord des modèles OLR qui incluent toutes les variables prédictives qui sont valides pour le test OLR. Nous passons ensuite en revue les trois premiers tests statistiques pour déterminer (a) l'ajustement ; (b) si le modèle fonctionne statistiquement de manière significativement meilleure qu'un modèle ne contenant que la constante (ordonnée à l'origine) ; et (c) quels sont les effets des différentes variables prédictives sur les variables de résultat.

Les sous-sections suivantes présentent les résultats pour les mots feeks et helleveeg pour les deux variables de résultat, où seul le meilleur modèle pour chaque variable de résultat est décrit et interprété. L'objectif est d'illustrer que l'ensemble de la procédure statistique peut être exprimé de manière beaucoup plus succincte pour chaque ensemble de variables de résultat et de prédicteurs.

## Feeks

Une régression logistique ordinale (OLR) a été exécutée pour déterminer l'effet de la taille, de la qualification, de la vision religieuse et de la vision politique sur la fréquence à laquelle les participants entendent/lisent le mot feeks. Il y avait des chances proportionnelles, évaluées par un test complet du rapport de vraisemblance comparant le modèle avec des paramètres de localisation variables, χ 2 (154)=175.326, p=.115. Bien que le test d'adéquation de la déviance ait indiqué que le modèle était un bon ajustement des données observées, χ 2 (866)=478.641, p=1.00, le modèle final n'a pas prédit de manière statistiquement significative la variable de résultat au-delà du modèle ne contenant que la constante (ordonnée à l'origine), probablement en raison du taux élevé de cellules vides pour les combinaisons de variables prédictives (> 50 %) [6]. Divers modèles avec moins de variables, qui diminuent le taux de cellules vides, n'ont pas non plus amélioré significativement l'ajustement du modèle global.

Pour la Prominence de feeks, une régression logistique ordonnée (OLR) a été réalisée pour déterminer les effets de la vision religieuse [7]. Le test complet du rapport de vraisemblance a indiqué qu'il y avait des chances proportionnelles, χ 2 (28)=17.670, p=.934, tandis que le test de qualité d'ajustement de la déviance a également indiqué que le modèle était un bon ajustement des données observées, χ 2 (28)=18.601, p=.664. Le modèle global a prédit de manière statistiquement significative la variable de résultat au-delà du modèle ne contenant que la constante (ordonnée à l'origine), χ 2 (4)=18.049, p=.001. Les chances que les répondants notent la Prominence inférieure à celle des répondants Religieux sont statistiquement significatives pour deux catégories : Religieux moyen, 2,81 fois, (p=.030), et Pas du tout religieux, 4,30 fois (p=.001). Les chances que les participants Très religieux évaluent feeks plus haut sur l'échelle de Likert sont de 1,41 fois, mais cela n'est pas statistiquement significatif (p=.425). Les résultats de ce modèle indiquent que les personnes plus religieuses sont plus susceptibles de trouver le mot feeks proéminent par rapport aux personnes moins religieuses.

## Helleveeg

Étant donné qu'aucune variable ne respectait l'hypothèse de cotes proportionnelles pour la variable Hear/Read, un OLR n'a été exécuté que pour Prominence afin de déterminer les effets des variables énumérées dans le tableau 3. Le premier modèle, qui incluait les six variables, n'a pas prédit la variable de résultat de manière statistiquement significative au-delà du modèle ne contenant que la constante (ordonnée à l'origine), χ 2 (26)=38.909 et p=.05. En retirant la variable prédictive ayant l'effet le plus faible, Genre, le modèle s'est amélioré, χ 2 (25)=38.895, p=.038, et a prédit la variable de résultat de manière statistiquement significative au-delà du modèle ne contenant que la constante (ordonnée à l'origine). Parmi les variables prédictives, l'âge a expliqué la plus grande proportion des données : les répondants âgés de 40 à 59 ans étaient 4.54 fois plus susceptibles de trouver helleveeg proéminent que les personnes de plus de 60 ans, un effet statistiquement significatif (p=.019). Bien que les chances pour les personnes de moins de 40 ans soient 1,47 fois plus élevées de trouver le mot plus prominent, cet effet n'est pas statistiquement significatif (p=.539).

## 5 Conclusion

Dans cet article, nous avons démontré que l'OLR est capable de générer des modèles qui, dans certains cas, prédisent de manière statistiquement significative la variable de résultat au-delà d'un modèle ne contenant que la constante (ordonnée à l'origine). En utilisant les données de trois questions pour deux mots, OLR a été en mesure d'identifier les variables démographiques qui ont un effet statistiquement significatif sur l'échelle de Likert pour les trois questions. Cependant, les variables démographiques ayant un effet statistiquement significatif varient à la fois pour les différentes questions et les différents mots. Cela est dû en partie au fait que différentes variables prédictives violent l'hypothèse principale des cotes proportionnelles et ne peuvent donc pas être incluses dans le modèle OLR. Nous avons conclu qu'il est essentiel de faire des tests rigoureux du respect des quatre hypothèses d'OLR pour toutes les variables prédictives, afin de s'assurer que le modèle d'OLR est valide.

Au-delà des différences dans les variables prédictives pour les différentes questions et mots, nous avons également constaté que différents nombres de variables sont nécessaires pour trouver la meilleure adéquation aux données. Dans certains cas, comme la proéminence de feeks, une seule variable prédictive a créé le meilleur modèle, alors que cinq variables étaient nécessaires pour le modèle de tabou de feeks.

Étant donné que les mêmes variables n'ont pas d'effets significatifs pour les différents mots, nous avons conclu que notre type de données et nos méthodes d'échantillonnage ne permettent pas de comparer directement les résultats ou les modèles OLR des différents mots – du moins à ce stade de notre recherche. Cela pourrait éventuellement être dû à deux aspects :

1. Les données pour les deux mots ont été recueillies auprès de deux groupes d'échantillonnage différents, mais susceptibles de se chevaucher. Nous nous attendons intuitivement à ce qu'il y ait des chevauchements plus importants des variables prédictives (par exemple, nous pourrions nous attendre à ce que des personnes très religieuses classent la plupart des gros mots comme plus offensants que des personnes qui sont peut-être moins religieuses).

2. Les champs sémantiques des différents jurons pourraient aussi jouer un rôle. Les jurons presque synonymes proviennent du même domaine sémantique (par exemple, RELIGION) et nous pouvons nous attendre à ce que leurs cotes de tabou dépendent toutes de variables prédictives similaires.

Puisque nous n'avons pas observé ces attentes dans les résultats ci-dessus, nous devrons étudier comment traiter ces anomalies dans les études futures. D'autres tests statistiques ou des tests supplémentaires seront probablement nécessaires pour permettre des comparaisons directes entre les variables de résultat pour différents mots (voir Van Huyssteen & Eiselen, 2021).

Sur la base des modèles OLR qui ont été créés pour les questions et les mots respectifs, nous avons montré que les rapports de cotes qui ont été générés dans le cadre de la procédure de modélisation, peuvent être utilisés pour tirer des conclusions directes sur des groupes démographiques spécifiques. Par exemple, quelles sont les chances que les femmes évaluent feeks comme plus Tabou que les hommes, ou que les personnes de moins de 60 ans trouvent helleveeg plus saillant que les répondants plus âgés.

Bien que ces résultats soient encourageants pour l'utilisation de l'OLR afin d'étudier l'utilisation des gros mots et les attitudes à leur égard, plusieurs problèmes en suspens doivent être résolus pour déterminer dans quelle mesure ce type de modélisation fonctionne pour ce type de données. En plus des points déjà mentionnés ci-dessus, ceux-ci incluent :

l'applicabilité de la modélisation OLR à d'autres grossièretés utilisées plus fréquemment et plus connues ;

comment la taille de l'échantillon et la distribution démographique affectent la qualité descriptive du modèle ;

comment la distribution des données affecte la capacité des modèles à identifier les effets des variables;

des visualisations de modèles qui rendent les données et les résultats plus accessibles aux éditeurs et aux rédacteurs; et

si les modèles seront des indicateurs plus ou moins utiles de l'effet des variables sur des échelles de Likert plus petites, telles qu'une échelle à 3 ou 5 points.

## Notes

[1] Un aperçu complet de ce projet est fourni dans un autre document (soumis pour présentation) à cette conférence. Voir Van Huyssteen, 2021.

[2] La question est : « Vous identifiez-vous à un ou plusieurs groupes de genre spécifiques ? », avec les options Oui, Non, Ne souhaite pas répondre. Si un répondant choisit Oui, il peut préciser quel(s) groupe(s).

[3] Le ratio homme:femme pour les deux mots était de 57:43. Pour la population sud-africaine générale, le ratio lors du recensement de 2011 était de 49:51. Sur la base des données du Centre for Risk Analysis (2020), nous pouvons calculer que, de la population blanche totale en Afrique du Sud, 29,8 % des hommes et 31,5 % des femmes considèrent l'afrikaans comme leur langue maternelle.

[4] Deux tests de vraisemblance distincts sont effectués dans le cadre de la procédure OLR, et ils ne doivent pas être confondus l'un avec l'autre. Le premier, appelé test du rapport de vraisemblance complet, est un test d'hypothèse pour les chances proportionnelles ; le second détermine l'ajustement du modèle complet.

[5] Ceci est corroboré par les données de tous les corpus sur VivA-KPO (2021) : la distribution feeks:helleveeg est de 93:7 pour cent exemples.

[6] Dans ce contexte, les cellules vides désignent une combinaison de variables prédictives sans répondant, par exemple une personne mesurant plus de 199 cm (taille), ayant un doctorat (qualification), étant très conservatrice (religieuse) et très libérale (opinion politique). Des taux élevés de ces cellules vides, au sujet desquelles aucune information statistique n'est disponible, peuvent être préjudiciables à la qualité du modèle et se produisent habituellement si le groupe de l'échantillon est relativement petit, et un grand nombre de variables, avec un grand nombre de catégories sont incluses dans le modèle.

[7] Les catégories pour le point de vue religieux sont : Pas du tout religieux; Pas particulièrement religieux; Moyennement religieux; Religieux; Très religieux. Les répondants avaient également la possibilité de préciser autre chose, ou de choisir de ne pas répondre à la question.

## Remerciements

Cette recherche est en partie financée par la SuidAfrikaans Akademie vir Wetenskap en Kuns, et en partie rendue possible grâce à des accords de troc avec BlueTek Computers, Afrikaans.com, et WatKykJy.co.za.

L'autorisation éthique pour le projet de recherche a été obtenue par l'entremise du Comité d'éthique de Language Matters de l'Université du Nord-Ouest (numéro d'éthique : NWU-00632-19-A7).

Le deuxième auteur est directeur de la société à but non lucratif Viridevert NPC (numéro d'enregistrement CIPC : 2016/411799/08), qui possède et gère le site web vloek.co.za. Ce site web a été développé spécifiquement pour ce projet, et ce conflit d'intérêts a été approuvé par l'Université du Nord-Ouest.

Nous aimerions remercier Jaco du Toit (NWU) pour son aide dans le traitement des données. Merci aussi à Adam Lund (Laerd Statistics) pour avoir suggéré OLR pour notre type de données.

Aucun des résultats et/ou opinions contenus dans ce document ne peut être attribué à l’une des personnes ou organisations mentionnées ci-dessus.

## Références

Baayen, RH 2008, Analyzing linguistic data: A practical introduction to statistics using R, Cambridge University Press, Cambridge

Baayen, RH & Linke, M 2020, 'Generalized Additive Mixed Models', in Paquot, M & Gries, ST (eds.) A Practical Handbook of Corpus Linguistics, Springer Nature, Cham, pp. 563-591.

Beers Fägersten, K 2007, A sociolinguistic analysis of swearword offensiveness, Universität des Saarlands, Saarbrücken, view 16 August 2021, <https://www.researchgate.net/publication/265009714_A_sociolinguistic_analysis_of_swearwor d_offensiveness>.

Centre for Risk Analysis 2020, Socio-Economic Survey of South Africa, Melville, view 16 August 2021, <https://cra-sa.com/products/socio-economic-survey/2020>.

Dewaele, J-M 2016, 'Self-reported frequency of swearing in English: do situational, psychological and sociobiographical variables have similar effects on first and foreign language users?', Journal of Multilingual and Multicultural Development, vol. 38, no. 4, pp. 330-345.

Dubois, D 2013, 'Statistical reasoning with setvalued information: Ontic vs. epistemic views', in Borgelt, C, Gil, MA, Sousa, JMC, & Verleysen, M (eds.) Towards Advanced Data Analysis by Combining Soft Computing and Statistics, Springer, Berlin, pp. 119–136.

Eddington, D 2015, Statistics for linguists: a step-by-step guide for novices, Cambridge Scholars Publishing, Newcastle upon Tyne.

Endresen, A & Janda, LA 2017, 'Five statistical models for Likert-type experimental data on acceptability judgments', Journal of Research Design and Statistics in Linguistics and Communication Science, vol. 3, no. 2, pp. 217–250. https://doi.org/10.1558/jrds.30822.

Friendly, M, Meyer, D & Zeileis, A 2015, Discrete Data Analysis with R: Visualization and Modeling Techniques for Categorical and Count Data, 1st edn, Chapman and Hall, Boca Raton.

Gries, ST 2013, Statistics for Linguistics with R: A Practical Introduction, 2nd edn, De Gruyter, Berlin.

Gries, ST 2015, 'Quantitative linguistics', in Wright, J. (ed.), International Encyclopedia of the Social and Behavioral Sciences, 2nd edn, Vol. 19, Elsevier, Oxford, pp. 725–732.

Gries, ST 2021, '(Generalized Linear) Mixed-Effects Modeling: A Learner Corpus Example', Language Learning, vol. 71, no. 3, pp. 757-798.

Harrel, FE 2015, Regression modeling strategies: with applications to linear models, logistic and ordinal regression and survival analysis, 2nd edn, Springer, Heidelberg.

Janschewitz, K 2008, 'Taboo, emotionally valenced, and emotionally neutral word norms', Behavior Research Methods, vol. 40, no. 4, pp. 1065-74.

Jay, T 2000, Why we curse: A neuro-psycho-social theory of speech, John Benjamins, Amsterdam.

Jay, T 2020, 'Ten issues facing taboo word scholars', in Nassenstein, N and Storch, A (eds.) Swearing and Cursing, De Gruyter Mouton, Berlin, pp. 37-52.

Laerd Statistics 2015, 'Ordinal logistic regression using SPSS Statistics', Statistical tutorials and software guides, view 16 August 2021, <https://statistics.laerd.com/>.

Lavrakas, PJ 2008, Encyclopedia of survey research methods (Vols. 1-0), Sage Publications, Thousand Oaks, doi: 10.4135/9781412963947.

Van Sterkenburg, PGJ 2001, Vloeken. Een cultuurbepaalde reactie op woede, irritatie en frustratie, 2nd edn, Sdu Uitgevers, The Hague.

Vingerhoets, AJJM, Bylsma, LM & De Vlam, C 2013, 'Swearing: A Biopsychosocial Perspective', Psychological Topics, vol. 22, no. 2, pp. 287-304.

VivA-KPO 2021, Virtual Institute for Afrikaans: Corpus Portal Comprehensive, view 19 August 2021, <http://viva-afrikaans.org>.

Van Huyssteen, GB 2021, 'Swearing in South Africa: Multidisciplinary research and scientific communication on language taboos', , 29 November to 3 December, DHASA, South Africa.

Van Huyssteen, GB, Eiselen, ER 2021, (In print), 'Oor feekse en helleveë [On shrews and harridans]', Tydskrif vir Geesteswetenskappe.

Zhou, F, Wu, D, Yang, X & Jiao, J 2008, 'Ordinal logistic regression for affective product design', IEEE International Conference on Industrial Engineering and Engineering Management, IEEE, pp. 1986-1990.
