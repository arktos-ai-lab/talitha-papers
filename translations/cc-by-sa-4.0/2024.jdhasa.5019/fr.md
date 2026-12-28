> Machine translation (fr) of "Uncovering Media Bias in Eviction Reporting: A Comprehensive Analysis Utilising Sentiment Analysis Framework and Social Media Data" by Ronny Mabokela Koena, Mpho Primus, Linda Mahlobo, https://upjournals.up.ac.za/index.php/dhasa/article/view/5019, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Découvrir les biais médiatiques dans les reportages sur les expulsions : une analyse exhaustive utilisant le cadre d’analyse du sentiment et les données des médias sociaux

Ronny Mabokela Koena, Mpho Primus, Linda Mahlobo

**Affiliations**  
Mabokela Koena Ronny  
Applied Information Systems, University of  
Johannesburg  
  
Primus Mpho  
Institute for Intelligent Systems, University of  
Johannesburg  
  
Mahlobo Linda  
Applied Information Systems, University of  
Johannesburg

## Résumé

Cette étude examine la prévalence des expulsions en Afrique du Sud et analyse les éventuelles disparités entre les reportages des médias traditionnels et les discours sur les médias sociaux. En utilisant un cadre d’analyse du sentiment, nous élargissons son application pour comparer la couverture des expulsions dans les articles de journaux (c’est-à-dire les médias conventionnels) et les données Twitter (c’est-à-dire les médias sociaux). Des méthodes statistiques d'apprentissage automatique sont utilisées pour prédire les scores de sentiment pour les deux types de contenu, et un test du chi carré est utilisé pour évaluer le biais entre les articles de presse et les tweets. Les résultats du test révèlent un biais significatif dans la distribution des sentiments, suggérant que les différences observées entre les articles et les tweets ne sont pas simplement fortuites.

## Mots-clés

expulsions, analyse des sentiments, médias sociaux, apprentissage automatique, biais, divergences

## 1 Introduction

L'occurrence d'expulsions en Afrique du Sud est devenue un sujet de préoccupation, car les expulsions tant légales qu'illégales persistent malgré l'exigence constitutionnelle d'ordonnances judiciaires. Bien que l'Afrique du Sud soit reconnue mondialement pour ses lois sur le logement et les expulsions, des cas de déplacements illégaux sont fréquents (Muller 2013; Muller et al., 2019, du Plessis, 2005). Les rapports indiquent que de nombreuses expulsions ne sont pas ordonnées par la cour, ce qui laisse des populations vulnérables, telles que les travailleurs agricoles, sans abri et abandonnés à leur sort.

Dans l'étude de Bosch & Mutsvairo (2017), la manière dont les médias traditionnels couvrent les questions sociales comme les expulsions illégales a été remise en question pour un éventuel biais. Ils ont constaté que pendant le mouvement Fees Must Fall, les médias traditionnels dépeignaient souvent les étudiants comme violents, tandis que les images des étudiants et les données de Twitter montraient une représentation plus positive (Bosch & Mutsvairo, 2017; Beukes, 2017). Cette nouvelle recherche vise à explorer comment les médias traditionnels et les médias sociaux couvrent les expulsions, en soulignant les différences et les biais potentiels dans la couverture de cet important problème social. En outre, Huchzermeyer (2003) a souligné l'influence croissante des sites de microblogage comme Twitter dans la sensibilisation et la mobilisation du public sur les questions sociales. L'étude de Bosch & Mutsvairo sur la campagne Fees Must Fall a également démontré des différences dans les rapports entre les plateformes sociales et les médias traditionnels à travers des images Twitter (Bosch & Mutsvairo, 2017). Dans cette étude, nous visons à étudier et à comparer la couverture des expulsions dans les médias traditionnels et les médias sociaux, en mettant en lumière les divergences et les biais potentiels dans la couverture de ces questions sociales critiques.

De nombreux modèles ont été développés au cours de la dernière décennie pour analyser les médias (Grefenstette et al., 2004). Pourtant, ils doivent couvrir le développement d'un modèle qui analyse les écarts entre les médias sociaux et les médias traditionnels (Grefenstette et al., 2004). Ce qui précède soulève la question suivante: Comment un cadre d'analyse des sentiments existant pour les médias sociaux peut-il être appliqué pour analyser avec précision les écarts de sentiment dans la couverture des problèmes sociaux entre le contenu des médias sociaux et les données d'actualités grand public? Pour répondre à cette question, nous explorons le cadre actuel d'analyse de sentiments pour les médias sociaux proposé par Afia et al. (2018).

Cette étude vise à répondre à la question de recherche en tirant parti du cadre d’analyse des sentiments proposé par Afia et al. (2018) pour l’analyse des médias sociaux. Comme contribution majeure, le cadre est étendu et appliqué pour comparer des ensembles de données de Twitter et des articles de presse en ligne, en se concentrant spécifiquement sur les sentiments liés aux expulsions en Afrique du Sud. En utilisant cette approche, l'étude cherche à atteindre deux objectifs principaux : premièrement, identifier le modèle d'apprentissage automatique le plus efficace pour prédire les sentiments liés aux expulsions, et deuxièmement, révéler toute divergence potentielle qui pourrait exister entre les distributions de sentiments dans les deux jeux de données. En atteignant ces objectifs, cette recherche contribue à une meilleure compréhension de la dynamique des sentiments entourant les expulsions en Afrique du Sud et met en lumière les variations de représentation des sentiments entre les médias traditionnels et les plateformes de médias sociaux.

Cet article est structuré comme suit : Section 2 : fournit une revue de la littérature et des travaux connexes. Dans la section 3, nous décrivons nos stratégies de collecte de données et les méthodes d'apprentissage automatique. La configuration expérimentale est présentée dans la Section 4. La section 5 décrit les analyses des résultats et discute ensuite des résultats. Enfin, nous fournissons des remarques conclusives et des travaux futurs possibles.

## 2 Revue de la littérature

## 2.1 Biais

Selon Hamborg et al. (2019), biais signifie favoriser une opinion dans un article intentionnellement et à plusieurs reprises. La discrimination peut se produire à différentes étapes de la production de nouvelles: lors de la collecte d'informations, de la rédaction et de l'édition. Le biais lors de la collecte d'informations peut inclure le choix des événements à couvrir, la sélection des sources, l'omission ou l'ajout de détails. Lors de la rédaction, le parti pris peut se manifester par l’étiquetage et l’emploi des mots. Lors de la phase d'édition, le biais peut être observé dans la place accordée aux éléments, l'espace qui leur est consacré, les images choisies et la manière dont ces images sont expliquées (Hamborg et al., 2019).

Grefenstette et al. (2004) ont démontré que les journalistes ont tendance à choisir et à façonner les informations qu'ils publient, ce qui entraîne un biais dans leurs articles. Ils utilisent un langage spécifique et choisissent des sources crédibles particulières pour influencer la façon dont les lecteurs perçoivent les nouvelles. Ce biais peut découler de motivations telles que les profits potentiels, la propriété des médias ou les croyances personnelles (University of Michigan, 2014). Des efforts ont été faits pour détecter le biais médiatique, avec des méthodes des sciences sociales comme l'analyse de contenu, les modèles explicatifs et l'analyse de cadre (Hamborg et al., 2019). Cependant, ces méthodes sont manuelles, difficiles à suivre et entravent l'étude du biais médiatique dans les sciences sociales. Les approches manuelles peuvent introduire la subjectivité, comme le montrent Enevoldsen et Hansen (2017) qui ont constaté que la subjectivité des chercheurs utilisant des questionnaires ou des enquêtes influençait les biais.

Dans le domaine des sciences informatiques, l’exploration du biais médiatique est relativement nouvelle par rapport aux sciences sociales, qui l’étudient depuis les années 1960 (Hamborg et al., 2019). Park et coll. (2009) ont créé « NewsCube » pour réduire les effets de discrimination, en offrant de multiples perspectives sur un sujet pour une vision plus équilibrée. Cependant, cette approche suppose un biais dans le texte et ne le détecte pas. Choy et al. (2011) ont amélioré "NewsCube" avec la version 2.0, permettant aux utilisateurs d'estimer le biais dans les articles de presse. Néanmoins, l'inconvénient est que ces utilisateurs peuvent ne pas être experts dans la détection de biais.

Saez-Trumper et al. (2013) ont exploré divers modèles qui utilisent le TAL, l'apprentissage automatique et l'apprentissage profond pour détecter les biais dans les énoncés de manière non supervisée. Ces méthodes montrent des promesses pour être plus rapides, évolutives et plus automatisées par rapport aux méthodes traditionnelles des sciences sociales. Dans le travail de Hamborg (2020), la détection de biais dans le langage est passée des personnes à la linguistique informatique comme le TAL avec des modèles d'apprentissage profond, améliorant le modèle NewsCube pour reconnaître automatiquement les biais dans les articles. Malgré son succès, l'incapacité du modèle à être largement appliqué est due aux déséquilibres de données. Nadeem & Raza (2022) ont utilisé diverses méthodes de TAL pour détecter les biais dans les sources d'information politique. Un réseau neuronal profond avec un sac de mots pour représenter les phrases d'entrée a été utilisé. Ensuite, utilisez la fréquence des termes - la fréquence inverse des documents (TF-IDF) comme facteur de pondération des données d'entrée du DNN. De plus, un algorithme de clustering K-Means non supervisé a été utilisé pour analyser les motifs découverts. L'objectif principal était d'identifier si un article de presse est biaisé ou impartial.

Plusieurs études ont été menées pour comprendre les biais médiatiques dans les sources traditionnelles et les médias sociaux. Wang & Mark (2013) ont interrogé des citoyens chinois pour déterminer leur confiance dans différentes sources d'information, mais n'ont pas trouvé de biais. Diehl et al., (2013) ont suggéré un biais entre les médias sociaux et les données en ligne et ont exploré comment l’interaction entre les journalistes et les personnes sur Twitter affecte les perceptions de biais. Younus et coll. (2012) ont étudié la façon dont les médias sociaux peuvent identifier les biais dans les médias traditionnels, en introduisant le concept de journalisme citoyen et en créant un modèle utilisant l’allocation latente de Dirichlet et la similitude de Jaccard pour mesurer les biais.

Thomsen (2018) a utilisé l'analyse de sentiments pour étudier le biais des médias dans les tweets de journaux et a découvert que si certaines entreprises médiatiques montraient un biais, la plupart n'en avaient pas. L'étude nécessitait une compréhension détaillée pour inclure l'analyse de sentiments. Choy et al. (2011) ont justifié le choix du biais de commission et d'omission pour étudier les différences de reportage des problèmes sociaux entre les médias sociaux et les données des médias traditionnels car cela aide à comprendre comment l'information est manipulée et son impact sur le sentiment public. Les biais de commission et d'omission impliquent l'ajout ou la suppression délibérée d'informations qui peuvent influencer la façon dont les lecteurs perçoivent un événement. Hamborg et al. (2019) expliquent que ce biais peut façonner de manière significative l'histoire racontée au public, affectant leur compréhension et leurs sentiments à l'égard d'un sujet. L'analyse de ce biais est cruciale pour comprendre comment les médias et les plateformes sociales présentent sélectivement des informations afin d'influencer l'opinion publique. Aucune étude n'a exploré comment les médias sociaux et traditionnels perçoivent les expulsions par le biais de l'analyse de sentiments et n'a comparé ces sources pour trouver un biais.

## 2.2 Analyse des sentiments

L'analyse de sentiments, également connue sous le nom de minage d'opinions, consiste à extraire les sentiments d'un texte, qui peuvent être positifs, négatifs ou neutres (Devika, 2016). Elle englobe trois niveaux d'analyse : document, phrase et aspect. L'analyse de sentiments au niveau du document vise à déterminer l'opinion globale d'un texte entier (Mabokela et al, 2023). L'analyse au niveau de la phrase extrait des sentiments de phrases individuelles. Enfin, l’analyse au niveau des aspects plonge dans le niveau le plus granulaire, en examinant les opinions elles-mêmes (Devika, 2016). Les méthodes d'analyse de sentiments peuvent être classées en quatre types principaux : apprentissage automatique, à base de règles, lexicales et méthodes hybrides (Mulvenna, 2015; Al-Shabi, 2020).

La compréhension du texte par les machines nécessite des techniques d'extraction de caractéristiques pour convertir le texte en un format lisible par machine. Diverses méthodes ont été introduites en TAL. Les N-grammes et le TF-IDF sont des techniques notables utilisées dans les tendances actuelles (Barnaghi et al., 2016; Shikomba et al., 2021). Les n-grammes consistent à extraire un nombre spécifié de mots séquentiels simultanément, comme les unigrammes (1 mot) et les bigrammes (2 mots). D'autre part, TF-IDF se concentre sur la sélection des principales caractéristiques en utilisant des méthodes statistiques pour réduire le nombre de caractéristiques (Barnaghi et al., 2016). Cette étude vise à comparer l'efficacité et la supériorité de ces approches dans la détection de sentiments.

Dans le domaine de l'analyse du sentiment, les recherches antérieures ont décrit un processus standard impliquant la collecte de données, la préparation, l'entraînement du modèle et l'évaluation. Ce cadre a conduit les chercheurs à créer des cadres spécialisés adaptés à des problématiques spécifiques (Devika, 2016 ; Hadjidj et al., 2017). Cette étude évalue divers frameworks d'analyse de sentiments afin de choisir celui qui convient le mieux aux objectifs du chercheur. Marques-Lucena et al. (2014) ont introduit un framework pour analyser les avis sur les hôtels afin d'améliorer la prestation de services basée sur les retours des clients. Olugbara & Zvarevashe (2018) ont élargi ce framework en créant un système d'étiquetage automatique pour les jeux de données d'entraînement, réduisant ainsi les efforts et les erreurs d'étiquetage. Cependant, ces frameworks ne conviennent pas à l'étude actuelle car ils ne prennent en compte que les données provenant de sources uniques, telles que les sites web.

Dans leur travail, Karpurapu & Jololian (2017) ont présenté un cadre de données en continu pour l'analyse de sentiments utilisant des données Twitter. Cependant, la limitation du cadre réside dans son incapacité à intégrer différents ensembles de données sans modifications substantielles. De plus, la dépendance exclusive à Naïve Bayes (NB) pour l'analyse de sentiments pourrait entraîner des inefficacités. Des études comparatives, comme Diaz-Martins (2015), ont constamment démontré que NB est surpassé par des modèles tels que les machines à vecteurs de support (SVM) et la forêt d'arbres décisionnels (RF), qui se sont avérés être des choix supérieurs pour l'analyse de sentiments.

Hadjidj et al. (2017) proposent un cadre traitant chaque étape de traitement comme un composant de service web. Le cadre se compose de quatre caractéristiques séquentielles: la collecte de données, l'élimination du bruit, la géolocalisation et l'analyse des sentiments. Chaque élément est faiblement couplé, permettant des modifications dans un composant avec un impact minimal sur les caractéristiques globales du cadre. Il est particulièrement adapté aux scénarios impliquant à la fois des ensembles de données de médias sociaux et des informations de géolocalisation qui ne conviennent pas à notre étude.

Le domaine de l'analyse de sentiments a fait l'objet de nombreuses recherches, mais les cadres d'analyse de sentiments ont reçu une attention limitée (Afia et al., 2018). Afia et al. (2018) comblent cette lacune en présentant un cadre complet qui couvre divers composants essentiels, y compris l'acquisition, le traitement, l'analyse et la visualisation des données (voir Figure 1). Le cadre comprend l'extraction, le stockage et la distribution des données dans l'acquisition de données, le prétraitement, la gestion des plugins dans le traitement des données et l'extraction des émotions et de la polarité dans l'analyse des données. La visualisation des données fournit une plate-forme pour une visualisation rapide des données.

p04-01.png

Figure 1 : Cadre d'analyse de sentiments (Afia et al. 2018)

La couche d'orchestration contient un moteur sémantique à base de règles responsable de l'attribution des ressources optimales pour chaque tâche d'analyse de sentiments (au niveau des composants) (Afia et al., 2018). Contrairement aux autres cadres, qui sont génériques, ce cadre est spécifiquement conçu pour gérer le contenu des médias sociaux. Cependant, il a la flexibilité de gérer également des sources de données supplémentaires.

## 3 Méthodologie

Cette étude vise à appliquer un cadre d’analyse du sentiment existant pour les médias sociaux afin d’analyser les écarts de sentiment entre le contenu des médias sociaux et les données d’actualité concernant les expulsions. Pour ce faire, l’étude sélectionne le cadre développé par Afia et al. (2018) qui facilite toutes les étapes nécessaires à l’analyse des sentiments à l’aide des données des médias sociaux. Cependant, l'état actuel du cadre est insuffisant pour répondre pleinement à la question de la recherche. Par conséquent, nous avons étendu le cadre pour inclure des services d'extraction de données pour les données du site Web ou les articles d'actualités en ligne et la gestion des plugins pour analyser les divergences entre les données des médias sociaux et les articles d'actualités en ligne. Les extensions sont représentées en jaune à la figure 2.

p04-02.png

Figure 2 : Le cadre élargi d'analyse de sentiments

En outre, nous explorons les objectifs de recherche suivants pour répondre finalement à la question de recherche :

Effectuer une analyse comparative des méthodes d'extraction de caractéristiques pour déterminer l'approche la plus efficace et sélectionner le modèle d'apprentissage automatique optimal pour la prédiction du sentiment.

Étendre le cadre existant pour accueillir plusieurs ensembles de données au-delà des données des médias sociaux et appliquer le cadre pour prédire les sentiments concernant les terres et les expulsions de logements en Afrique du Sud.

Utiliser des méthodes statistiques sur les sentiments prédits pour identifier les divergences entre les articles de presse et les tweets sur les mêmes sujets d'expulsion.

## 3.1 Acquisition de données

Le cadre élargi a été proposé pour fonctionner de la manière suivante : d'abord, les articles de presse sont collectés à l'aide du moissonnage de données dynamiques sur les sites web d'actualités. Pour les données Twitter, nous avons utilisé l'API Twitter pour collecter les tweets à l'aide de la fonction de collecte de données basée sur la géolocalisation avec des mots-clés et des hashtags spéciaux (Mabokela & Schlippe, 2022). La plage de dates des articles de presse et des tweets collectés allait de 2014 à 2020. Nous avons également utilisé un processus de détection de la langue pour nous assurer que les données collectées étaient en anglais. Les tweets et les articles ont été divisés selon leurs sujets respectifs (c'est-à-dire les hashtags). Nous utilisons uniquement des hashtags et des mots-clés pour collecter des sujets relatifs aux expulsions de logements et de terres en Afrique du Sud.

## 3.2 Prétraitement des données

Le prétraitement des données est une étape cruciale dans la préparation des données extraites pour les modèles de classification (Afia et al., 2018). Pour la composante du cadre étendu de cette étude, le prétraitement a comporté plusieurs tâches, y compris la conversion du texte en minuscules, la suppression des URLs et des balises HTML, la tokenisation, la correction des mots mal orthographiés à l'aide d'un correcteur orthographique, l'élimination des mots vides et des nombres, la lemmatisation des mots, la suppression des points d'interrogation et des caractères spéciaux (y compris les émoticônes), et le rejet des tweets et articles en double, tout en effectuant également un étiquetage des catégories grammaticales. Nous avons également traduit les langues locales en anglais lorsque cela était nécessaire. La distribution des ensembles de données recueillis est présentée dans le tableau 1.

Tableau 1 : Distributions des jeux de données collectés : tweets vs articles de presse.

p05-01.png

Au total, nous avons collecté 6295 tweets et 116 articles de presse. Ensuite, les données recueillies ont été stockées dans une base de données Microsoft SQL Server pour un accès et une gestion faciles.

## 3.3 Annotation automatique des données

Pour étiqueter automatiquement l’ensemble de données, une combinaison de trois (3) lexiques de sentiments en anglais existants tels que AFFIN, Vader et Senti-Strength a été utilisée (Ribeiro et coll., 2016). Pour déterminer l'étiquette finale de sentiment pour chaque tweet, nous avons appliqué les règles soigneusement examinées suivantes présentées dans le tableau 2. Chaque lexique de sentiment est appliqué aux deux jeux de données pour déterminer les étiquettes de sentiment, puis les règles sont utilisées pour déterminer l'étiquette de sentiment finale pour chaque tweet. Dans les cas où les étiquettes négative et positive sont toutes deux présentes (Négatif + Positif + Neutre), cela indique un sentiment conflictuel. Pour cela, la règle attribue une étiquette neutre puisqu'il n'y a pas de sentiment clairement dominant (Ribeiro et al., 2016).

Tableau 2 : Règles pour déterminer le sentiment final pour les tweets et les articles de presse

p05-02.png

Dans l'ensemble, la justification derrière ces règles vise à fournir des étiquettes de sentiment cohérentes et précises pour les phrases, sur la base des preuves collectives de plusieurs lexiques. Assurant également que l'étiquette de sentiment attribuée s'aligne avec la force du sentiment exprimé.

## 3.4 Modèles d'apprentissage automatique

Par la suite, nous avons utilisé la boîte à outils scikit-learn pour construire nos modèles de classification des sentiments. Les algorithmes employés comprenaient NB RF, la régression logistique (LR) et SVM. NB, un modèle de classification simple enraciné dans le théorème de Bayes, a été réalisé grâce à la formule suivante.

p05-03.png

où 𝑓(𝑥) = [Négatif, Positif, ou Neutre] étant donné un ensemble de caractéristiques d'articles/tweets (x<sub>i</sub>).

SVM crée une frontière de décision linéaire pour les différentes classes (c'est-à-dire négative, positive et neutre) de sentiment (Kirchner & Signorino, 2018). Cette frontière de décision linéaire est conçue pour maximiser la marge des types et de l'hyperplan (Kirchner, A., et Signorino, 2018). La marge garantit que l'objet/élément nouvellement placé est correctement classé. Lorsque les données ne peuvent pas être linéairement séparables, elles sont transformées en une dimension supérieure à l'aide de la technique du noyau.

RF est un modèle de classification et de régression supervisée qui utilise plus d'un arbre de décision pour faire une prédiction (Song et Lu, 2015). Chaque arbre de décision se voit attribuer un échantillon aléatoire de l'ensemble d'entraînement (Mulvenna, 2013). Les arbres de décision du modèle ont des sous-classificateurs supervisés qui contribuent à la décision finale, en utilisant l'approche du vote majoritaire pour les étiquettes catégorielles (voir la figure 3). Le vote majoritaire signifie que lorsqu'il y a dix arbres de décision et que huit des 10 classifient un tweet comme positif, cette classification est prise comme la classification finale.

p06-01.png

Figure 3: Modèle de forêt aléatoire

Pour les arbres de décision, nous appliquons l'indice de Gini (GI) pour mesurer la probabilité qu'un élément (sélectionné aléatoirement) soit mal classé (Zakariah, 2014). Un regroupement (jeu de données) est considéré comme pur si toutes les caractéristiques du groupe appartiennent à la même classe. Puisqu'il s'agit d'une mesure de probabilité, les valeurs vont de 0 à 1. Un ensemble de données avec un indice de Gini égal à zéro signifie que tous les éléments de l’ensemble de données sont de la même classe (purs) et que toutes les parties appartiennent à différentes catégories (impures). LR vise à convertir les variables dépendantes continues (caractéristiques) d'une fonction linéaire en valeurs catégorielles équivalentes (étiquettes de sentiment) basées sur les variables indépendantes (tweets et articles de presse).

## 3.5 Analyse des données

Dans cette étude, nous avons utilisé le test bien établi du chi carré, une méthode statistique avec une base théorique solide, pour déterminer les écarts dans notre ensemble de données. Le test du chi carré a trouvé une application étendue dans divers domaines, y compris les sciences sociales, les études de marché et l'épidémiologie. Sa large acceptation le rend approprié pour détecter le biais entre deux ensembles de données, ce qui le rend précieux pour le test d'hypothèses et la construction d'intervalles de confiance pour les données catégorielles. La statistique du chi carré implique la comparaison des fréquences observées avec les fréquences attendues sous une hypothèse nulle, fournissant des informations précieuses sur les différences et les associations au sein des données. (Franke et coll., 2012). La statistique du chi carré s'applique à cette étude pour les raisons suivantes :

Test d'hypothèse: Le test du chi carré nous permet de tester l'hypothèse nulle, qui ne suppose aucun biais ou association entre les ensembles de données.

En comparant le chi-carré calculé aux valeurs critiques ou en calculant la valeur p associée, nous pouvons prendre une décision éclairée sur le rejet ou l'acceptation de l'hypothèse nulle, déterminant ainsi la présence ou l'absence de biais.

Flexibilité dans les catégories : Le test du chi carré s'applique aux situations où les catégories comparées peuvent avoir plusieurs classes (Franke et coll., 2012). Il permet d'atteindre simultanément des proportions ou des fréquences sur différents types, permettant une analyse complète des biais.

Dans notre cas, nous avons deux ensembles de données avec des étiquettes multi-classes.

## 4 Configuration expérimentale

Après avoir entraîné les algorithmes, nous avons évalué l'exactitude en utilisant le jeu de données de test. Des techniques de pré-traitement ont été appliquées pour assurer la qualité des données, et l'extraction de caractéristiques a utilisé les méthodes de n-grammes et TF-IDF pour capturer les motifs et informations pertinents des textes. Par la suite, les données ont été divisées en jeux de données d'entraînement (70% - 4406 tweets et 81 articles de presse) et de test (30% - 1889 tweets et 35 articles de presse) pour préparer l'application des techniques supervisées. Les modèles sélectionnés ont été évalués en utilisant à la fois des tests standard et une validation croisée stratifiée K-Fold avec un facteur 10 pour évaluer leur performance.

Pour valider les performances des algorithmes (SVM, LR, RF et NB), les critères d'évaluation suivants avec la matrice de confusion :

TP = True Positive (Correct Classification)

FP = False Positive (Incorrect Classification)

TN = True Negative (Correct Classification)

FN = False Negative (Incorrect Classification)

En utilisant les mesures définies ci-dessus, nous mesurons également l'exactitude des modèles de classification comme suit :

p07-01.png

## 5 Résultats et discussion

## 5.1 Résultats

Une combinaison totale de 16 expériences a été réalisée. Les expériences ont été réalisées concernant la mise en œuvre des objectifs suivants : comparer et déterminer la meilleure méthode d'extraction de caractéristiques et de classification de sentiment. Nous avons utilisé les n-grammes (exactitude moyenne de 95 %) pour surpasser le TF-IDF (exactitude moyenne de 73 %) pour les articles de presse et les tweets. Les valeurs aberrantes ont été exclues en utilisant la règle de l'écart interquartile de 1,5 (IQR). Les résultats globaux se trouvent dans le Tableau 3 en Annexe A.

Deuxièmement, nous devions déterminer le meilleur modèle d'apprentissage automatique pour la classification des sentiments. L'expérience ci-dessous montre les résultats des quatre modèles d'apprentissage automatique comparés. SVM est le classifieur le plus performant en termes d'exactitude moyenne stratifiée (96 %), bien que RF ait également obtenu des résultats légèrement meilleurs dans toutes les expériences (voir Figure 4 et Tableau 6).

p07-02.png

Figure 4 : Comparaison des modèles d'apprentissage automatique

Enfin, nous utilisons des méthodes statistiques sur les sentiments prédits pour déterminer s'il existe des divergences entre les articles de presse et les tweets sur les mêmes sujets d'expulsion. Pour mesurer quantitativement le biais entre les deux ensembles (articles de presse et tweets) de sentiments (négatifs, positifs et neutres), le test de la méthode statistique, le test du chi carré, est appliqué pour déterminer s’il existe une différence significative dans les proportions de sentiments entre les deux ensembles de données. Le jeu de données ci-dessous (Tableau 1) est utilisé.

Pour effectuer un test du chi carré pour l'indépendance, nous devons mettre en place l'hypothèse nulle et l'hypothèse alternative:

Hypothèse nulle (H0) : Il n'y a pas de biais concernant la distribution des sentiments entre l'article et les tweets.

Hypothèse alternative (H<sub>1</sub>) : Il existe un biais entre l'article de presse et les tweets concernant les distributions de sentiments.

Pour calculer le test du chi carré, nous suivons les étapes suivantes : Étape 1 : Mettre en place la table de contingence.

Tableau 3 : Valeurs de contingence

p07-03.png

Étape 2 : Nous calculons les fréquences attendues pour chaque cellule. Pour calculer les fréquences attendues, la formule suivante est utilisée : Fréquence attendue = (total_ligne * total_colonne) / grand_total.

Tableau 4 : Fréquences attendues

p07-04.png

Étape 3 : Calculez la statistique du test du chi carré. La statistique du test du chi-carré peut être calculée à l'aide de la formule : Chi-carré = Σ ((Fréquence Observée - Fréquence Attendue) 2 / Fréquence Attendue)

Tableau 5 : Valeurs de la formule du chi carré

p07-05.png

p08-01.png

Ensuite, nous additionnons les valeurs calculées pour chaque catégorie, nous obtenons la valeur du Chi-deux égale à 19,74.

Étape 4: Maintenant, nous déterminons les degrés de liberté (df).

p08-02.png

Étape 5 : Déterminer la valeur de p.

Pour calculer la valeur de p pour le test du chi carré, nous déterminons la probabilité d'obtenir une statistique du test du chi carré aussi extrême ou plus extrême que la valeur calculée selon l'hypothèse nulle. Dans ce cas, la statistique de test du chi carré calculée est de 19,74 et les degrés de liberté sont df = 2.

Pour trouver la valeur de p, nous consultons une table de distribution du chi carré avec les degrés de liberté donnés. La probabilité cumulative associée à la statistique du test du chi carré calculée (19,74) et df = 2 est de 0,99. Par conséquent, la valeur de p est 1 - 0,99 = 0,01.

Puisque la valeur de p (0,01) est inférieure au niveau de signification choisi (0,05), nous rejetons l'hypothèse nulle. Cela indique que les données observées présentent une association statistiquement significative, et nous pouvons conclure que les variables testées ne sont pas indépendantes dans la population.

## 5.2 Discussion

Dans cette section, les résultats sont décrits, analysés et interprétés. Le cadre de sentiment d’Afia et coll. (2018) a été initialement proposé pour gérer les ensembles de données des médias sociaux. Il a été étendu avec succès pour gérer un ensemble de données source supplémentaire: des articles de presse en ligne. En outre, la composante d'analyse des données a effectué 16 modèles d'apprentissage automatique pour prédire les sentiments sur les sujets d'expulsion comme indiqué dans le tableau 6.

Lors de la comparaison des méthodes d'extraction de caractéristiques à travers différentes dimensions (jeux de données et méthodes d'apprentissage automatique), il ne semble pas y avoir un seul modèle qui performe de manière constante. Les résultats, cependant, indiquent clairement que la méthode d'extraction de caractéristiques par n-grammes performe mieux que la méthode TF-IDF. Les résultats suggèrent que l'extraction de caractéristiques par n-grammes a obtenu des performances constantes et satisfaisantes sur les deux jeux de données (articles et tweets), atteignant des exactitudes élevées pour la plupart des modèles d'apprentissage automatique.

Tableau 6 : Résultats des classifications des sentiments avec les N-grammes et le TF-IDF pour les articles de presse et les tweets.

p08-03.png

Pour la représentation par n-grammes, la SVM fonctionne de manière constamment efficace à la fois pour les Articles et les Tweets, atteignant la plus haute exactitude, avec des valeurs de 96-97%. RF et LR suivent de près, avec des exactitudes comprises entre 92-96%. Cependant, NB fonctionne de manière notablement inférieure, atteignant des exactitudes de 39-95%. D'autre part, pour la représentation TF-IDF, les résultats varient. À nouveau, SVM et RF fonctionnent bien pour les deux types de données, atteignant des exactitudes élevées (96-96% pour SVM et 96-96% pour RF), tandis que LR maintient une exactitude modérée (92-92%). NB, d'autre part, fonctionne de manière significativement inférieure, autour de 39% d'exactitude, indépendamment du type de données. La SVM semble offrir des performances constantes à la fois pour les représentations des caractéristiques et les types de données, tandis que LR et RF sont également de solides candidats. Cependant, NB a du mal à atteindre des exactitudes élevées dans la plupart des scénarios. Ces résultats suggèrent que le choix de la représentation des caractéristiques (n-grammes ou TF-IDF) et la sélection du modèle d'apprentissage automatique ont un impact significatif sur l'exactitude de la classification.

De même, lorsque l'on compare les modèles d'apprentissage automatique selon différentes dimensions (jeux de données et méthode d'extraction de caractéristiques), il ne semble pas y avoir un seul modèle qui performe de manière constante ; cependant, d'un point de vue global, le SVM est significativement meilleur que les autres modèles. La performance supérieure du SVM a également été rapportée par Malhar & Guddeti (2014) dans la validation des résultats électoraux et par Al-Sarraj & Lubbad (2018) dans la détection de biais dans les médias occidentaux.

Bien que suffisamment de données aient été collectées pour l’ensemble de données Twitter, l’ensemble de données collecté pour les articles de presse en ligne était insuffisant. Malgré cette limitation, des données adéquates ont été organisées pour l'ensemble de données Twitter, mais les sentiments n'ont pas été distribués uniformément. Les résultats sont cependant toujours acceptables, car les modèles n'ont pas subi de sous-ajustement significatif, c'est-à-dire que le modèle a toujours bien performé dans 10 plis stratifiés. En outre, le cadre de sentiment choisi par Afia et al (2018) peut également gérer des ensembles de données déséquilibrés.

Enfin, le test du chi carré a été appliqué comme méthode statistique pour détecter les écarts entre les articles de presse et les tweets sur les mêmes sujets d’expulsion. L'hypothèse nulle (H<sub>0</sub>) a été rejetée car la valeur p calculée (0,01) était inférieure au seuil de signification de 0,05. Cette valeur p indique un biais entre les articles de presse et les tweets concernant la distribution des sentiments, et ce biais n'est pas dû au hasard. La question de recherche porte sur la façon dont un cadre d’analyse des sentiments existant d’Afia et coll. (2018) peut être appliqué efficacement pour analyser les écarts de sentiment dans la couverture des questions sociales (thèmes d’expulsion) entre les données des médias sociaux et les données des médias traditionnels. Nos objectifs consistent à évaluer diverses méthodes d'extraction de caractéristiques et des modèles d'apprentissage automatique dans les prédictions de sentiment. Les résultats répondent à la question de recherche de la manière suivante : (1) la méthode d'extraction de caractéristiques par n-grammes surpasse de manière constante TF-IDF, affichant une exactitude plus élevée sur les jeux de données. Notamment, (2) le SVM se distingue comme un modèle constamment efficace, confirmant les résultats d'autres études. Malgré les limitations de l'ensemble de données, les modèles fonctionnent bien et le cadre de sentiment choisi peut s'adapter à un ensemble de données déséquilibré. De plus, (3) un test Chi-carré dévoile d’importantes disparités de répartition des sentiments entre les articles de presse et les tweets sur les mêmes sujets d’expulsion, soulignant l’importance de considérer comment différentes sources peuvent affecter le reportage des problèmes sociaux.

Enfin, nous avons efficacement traité la question et les objectifs de la recherche, éclairant les divergences de sentiment dans la couverture des problèmes sociaux et validant l'applicabilité du cadre de sentiment à divers jeux de données. La recherche comble également efficacement le fossé entre l'analyse computationnelle et l'expertise en sciences sociales, produisant une compréhension complète des divergences de sentiment dans la couverture des problèmes sociaux à travers diverses plateformes.

## 6 Conclusion

Cette étude a construit deux jeux de données distincts d'analyse de sentiments à partir de tweets Twitter et d'articles de presse en ligne, en étendant le cadre d'analyse de sentiments sur les médias sociaux proposé par Afia et al. (2018). Le modèle SVM a surpassé les autres méthodes, les N-grammes étant la technique d'extraction de caractéristiques la plus efficace. L'analyse a révélé une divergence significative de la distribution des sentiments entre les tweets et les articles de presse sur les sujets d'expulsion, indiquant la présence de biais. Le cadre a couvert divers aspects de l'acquisition des données, du prétraitement, du traitement et de l'analyse, offrant une plateforme robuste pour les tâches d'analyse de sentiments. À l'avenir, nous pourrions explorer des modèles indépendants de la langue pour relever le défi du contenu multilingue dans l'analyse de sentiments. Comme les modèles de langage pré-entraînés nécessitent des données et des ressources informatiques substantielles, explorer des moyens de tirer parti de leur potentiel tout en optimisant l'utilisation des ressources pourrait conduire à une amélioration de l'exactitude et de l'efficacité de l'analyse de sentiments pour les modèles bien étudiés.

## Remerciements

Nous exprimons notre sincère gratitude à tous ceux qui ont contribué à la réussite de cette recherche. D’abord et avant tout, nous exprimons notre sincère gratitude aux évaluateurs et aux superviseurs pour leurs conseils, leur soutien et leurs connaissances inestimables tout au long du projet de recherche. Enfin, nous reconnaissons le soutien de la NRF BAAP pour le financement de ce projet de recherche.

## Références

Afia, A. E., Chiheb, R., Faizi, R., & Haddaoui, B. E. (2018), "Toward a Sentiment Analysis Framework for Social Media", Association for Computing Machinery, pp.1–5.

Al-Shabi, M. A. (2020), "Evaluating the Performance of the most important lexicons used to sentiment analysis and opinions", International Journal of Computer Science and Network Security, pp. 51-57.

Barnaghi, P., Breslin, J. G., & Ghaffari, P. (2016), Opinion mining and sentiment polarity on Twitter and correlation between events and sentiment. IEEE Second International Conference on Big Data Computing Service and Applications (Big data service), pp.1-6.

Beukes, S. (2017), "An Exploration of the Role of Twitter in the Discourse Around Race in South Africa: Using the #Feesmustfall Movement as a Pivot for Discussion". Mediarep.org, pp.195-210.

Bosch, T. (2016). "Twitter activism and youth in South Africa: the case of #rhodesmustfall". Information, Communication & Society, pp.1-12.

Bosch, T. (2016), "Twitter and Participatory Citizenship: #feesmustfall in South Africa", Digital Activism in the Social Media Era, pp. 159-173.

Bosch, T., & Mutsvairo, B. (2017), "Pictures, Protests and Politics: Mapping Twitter Images during South Africa's Fees Must Fall Campaign", African Journalism Studies, pp.71-89.

Devika, M. D., Sunitha, C., & Ganesh, A. (2016), "Sentiment analysis: a comparative study on different approaches," Procedia Computer Science, Vol. 87, pp. 44-49.

Choy, M., Cheong, M. L., Laik, M. N., & Shung, K. P. (2011). "A sentiment analysis of Singapore Presidential Election 2011 using Twitter data with census correction". Arxiv.org, pp.1-11.

Díaz-Martins, A., Menéndez, H., & Suplet, M. R. (2015). "Using Twitter to Engage with Customers: A Data Mining Approach". Internet Research, pp.416-434.

du Plessis, J. (2005). "The growing problem of forced evictions and the crucial importance of community-based, locally appropriate alternatives", Environment and Urbanisation, pp. 123-133.

Franke, T. and Ho, T. and Christie, C. (2012). "The Chi-Square Test Often Used and More Often Misinterpreted", American Journal of Evaluation, Vol. 33, pp.448-458.

Grefenstette, G., Qu, Y., Shanahan, J. G., & Evans, D. A. (2004), "Coupling niche browsers and affect analysis for an opinion mining application", Proceedings of Recherche d'Information Assistée par Ordinateur (RIAO), pp. 186–194.

Huchzermeyer, M. (2003). "Housing rights in South Africa: Invasions, evictions, the media, and the courts in the cases of Grootboom, Alexandra, and Bredell", In Urban Forum, Vol. 14, No. 1, pp. 80-107.

Hamborg, F., Donnay, K., & Gipp, B. (2019). Automated identification of media bias in news articles: an interdisciplinary literature review. International Journal on Digital Libraries, 20(4), pp. 391-415.

Hamborg, F. (2020). "Media Bias, the Social Sciences, and NLP: Automating Frame Analyses to Identify Bias by Word Choice and Labeling". Annual Meeting of the Association for Computational Linguistics., pp. 79-87

Karpurapu, B. S., & Jololian, L. (2017). "A Framework for Social Network Sentiment Analysis Using Big Data Analytics", Big Data and Visual Analytics, pp. 203-217.

Kirchner, A., and Signorino C. S., (2018), "Using Support Vector Machines for Survey Research." Survey Practice, Vol. 11, No. 1, pp. 1-10 Mabokela K. R., Celik T. and Raborife M, (2023), "Multilingual Sentiment Analysis for Under-Resourced Languages: A Systematic Review of the Landscape", In IEEE Access, vol. 11, pp. 15996-16020

Mabokela, K.R., Schlippe, T. (2022). "AI for Social Good: Sentiment Analysis to Detect Social Challenges in South Africa". In: Pillay, A., Jembere, E., Gerber, A. (eds), Artificial Intelligence Research. SACAIR 2022. Communications in Computer and Information Science, vol.1734. Springer. pp. 309-322.

Malhar, A., & Guddeti, R. M, (2014), "Influence Factor Based Opinion Mining of Twitter Data Using Supervised Learning, Sixth International Conference on Communication Systems and Networks (COMSNETS), pp.1-8.

Marques-Lucena, C., Fonseca, J., Grilo, A., JardimGonçalves, R., & Sarraipa, J. (2014). Framework for Customers' Sentiment Analysis. Intelligent Systems, pp. 849-860.

Muller, G. (2013). "The Legal-Historical Context of Urban. Fundamental, pp. 367-396.

Muller, G., & Alimohammadi, E. (2019). "The illegal eviction of undocumented foreigners from South Africa", African Human Rights Law Journal, pp. 793-818.

Mulvenna, M. D., Baumgarten, M., & Rooney, N. (2013). "Keyword-based classifier sentiment mining using Twitter, International Journal of Ambient Computing and Intelligence, pp.56-69.

Nadeem, M. U., & Raza S. (2021), "Detecting Biasin News Articles using NLP Models", Stanford CS224N Natural Language Processing with Deep Learning, pp. 1-7

Olugbara, O. O., & Zvarevashe, K. (2018). A "Framework for Sentiment Analysis with Opinion Mining of Hotel Reviews", Conference on Information Communications Technology and Society, pp. 1-4.

Park, S., Kang, S., Chung, S., & Song, J. (2009). "NewsCube: delivering multiple aspects of news to mitigate media bias", In Proceedings of the SIGCHI conference on human factors in computing systems, pp. 443-452.

Rawat, S., & Vadivu, G. (2022). "Media Bias Detection Using Sentimental Analysis and Clustering Algorithms", In Proceedings of International Conference on Deep Learning, Computing and Intelligence (ICDCI), pp. 485-494.

Ribeiro, F. N., Araújo, M., Gonçalves, P. et al. (2016). "SentiBench - a benchmark comparison of state-of-the-practice sentiment analysis methods", EPJ Data Science, Vol. 5, No. 23, pp.1-23

Saez-Trumper, D., Castillo, C., & Lalmas, M. (2013). "Social media news communities: gatekeeping, coverage, and statement bias". In Proceedings of the 22nd ACM International Conference on Information & Knowledge Management, (pp. 1679-1684).

Shikomba, M. T., Suresh, N., Hashiyana, V., Nelulu, J., & Sverdlik, W. (2021), "Correlation of Sentiment Analysis between Tweets and Newspaper Headlines Using NLP". In Proceedings of the International Conference on Data Science, Machine Learning and Artificial Intelligence, pp. 13-19.

Song Y. Y. and Lu Y. (2015). "Decision tree methods: applications for classification and prediction", Shanghai Arch Psychiatry", Vol. 27, No. 2, pp.130–135.

Thomsen, T. (2018). Do media companies drive bias? using sentiment analysis to measure media bias in newspaper tweets. Masters Dissertation, Johns Hopkins University.

Wang, Y., & Mark, G. (2013), "Trust in online news: Comparing social media and official media use by Chinese citizens", In Proceedings of the 2013 conference on Computer supported cooperative work, pp. 599-610.

Younus, A., Qureshi, M. A., Kingrani, S. K., Saeed, M., Touheed, N., O'Riordan, C., & Gabriella, P. (2012, April). "Investigating bias in traditional media through social media", In Proceedings of the 21st International Conference on World Wide Web, pp. 643-644.
