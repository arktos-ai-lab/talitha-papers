> Machine translation (fr) of "The Influence of Geo-Location Mentions in the Projections of a Music" by Olamide Shogbamu, Olubayo Adekanmibi, Anthony Soronnadi, https://openreview.net/forum?id=X6mr51xlKb, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## L'INFLUENCE DES MENTIONS DE GÉO-LOCALISATION DANS LA PROJECTION D'UNE MUSIQUE

Olamide Shogbamu, Olubayo Adekanmibi, Anthony Soronnadi

**Affiliations**  
Olamide Shogbamu1, Olubayo Adekanmibi2 & Anthony Soronnadi3  
Data Science Nigeria (DSN), Lagos, Nigeria  


## RÉSUMÉ

La musique est un phénomène socio-culturel multifacette caractérisé par divers genres qui se sont développés dans des régions géographiques spécifiques. Cet article explore l'intersection relativement inexplorée de la géographie et de la musique au Nigeria. Bien que les recherches précédentes aient abordé la géographie musicale, en particulier dans le contexte de l'origine, de l'évolution et de la diffusion de la musique, le rôle du langage géographique et des éléments lyriques dans la musique nigériane doit encore être étudié. Cette étude se concentre sur le comblement de cette lacune. En utilisant une approche de sémantique géo-contextuelle, nous avons mené une analyse approfondie du contenu musical nigérian pour étudier l'impact de la géolocalisation sur le succès musical. Notre étude révèle une relation notable, sous réserve d'autres facteurs, entre les mentions de lieux géographiques et le potentiel de succès musical au Nigeria. Cette recherche ne cherche pas à limiter le processus créatif de la création musicale à un cadre rigide. Au lieu de cela, il suggère d'établir un cadre qui peut améliorer la croissance de la musique. L'application stratégique de ce cadre a le potentiel d'éclairer des territoires inexplorés dans le paysage musical nigérian et de favoriser une collaboration sans frontières parmi les artistes, contribuant ainsi à l'enrichissement de l'industrie musicale.

## Mots-clés

Géo-sémantique, Traitement du langage naturel, Musique, Paroles, Mention de localisation

## 1 INTRODUCTION

La singularité d'une société est principalement déterminée par la manière dont elle utilise le langage. Sa création et son expression inventives de proverbes, d'expressions idiomatiques, de jeux de mots, de poésie et de paroles de musique transmettent sa beauté. Les paroles sont une forme essentielle de langage et de communication. Elles constituent une excellente ressource pour apprendre une langue. Elles peuvent vous aider à améliorer votre vocabulaire, votre écoute, votre prononciation et vos compétences en compréhension.

La mention de géolocalisation est un terme utilisé pour capturer la localisation géographique mentionnée dans les paroles d'une chanson. Il s'agit du cas où les paroles d'une chanson font explicitement référence à des lieux géographiques spécifiques. Cela pourrait inclure des mentions de villes, de pays, de points de repère ou d'autres lieux identifiables sur une carte.

Cette étude examine l'influence de la géolocalisation mentionnée dans les paroles de la musique séculaire nigériane. L'ensemble de données est composé de paroles publiées entre 2022 et 2023. Nous avons utilisé GeoNLP comme nouvel outil analytique. C'est une combinaison d'analyse géo-sémantique et de traitement du langage naturel. Nous émettons l'hypothèse que la fréquence et le contenu thématique des références géographiques dans les paroles reflètent les tendances sociétales sous-jacentes et, potentiellement, le succès de la musique. Nous utilisons un corpus de 100 chansons du genre principalement Afrobeat. L'introduction et l'application innovante de la technologie GeoNLP nous permettent d'analyser et de comprendre les dimensions spatiales du contenu lyrique.

Grâce à cette analyse approfondie des paroles, nous cherchons à identifier des modèles, des tendances et des conclusions significatives, en mettant en lumière la dynamique sous-jacente du lien entre la mention de la géolocalisation et le succès musical. Cette étude offre une nouvelle perspective sur la recherche musicale. Elle montre également comment le GeoNLP peut révéler des insights culturels par l'analyse du langage, démontrant ainsi son potentiel interdisciplinaire.

## 2 REVUE DE LA LITTÉRATURE

L'étude des paroles de chansons a été le sujet de nombreuses investigations savantes. Varnum et al. (2021) ont étudié si les paroles de la musique devenaient de plus en plus simples. Il a testé l'hypothèse selon laquelle à mesure que la simplicité lyrique augmente, le nombre de choix de chansons innovantes augmente également. Werth (2021) a décidé de faire une expérience de correspondance musicale en utilisant le traitement du langage naturel. Il voulait reproduire le rythme désynchronisé dans l'application de recommandation musicale. Il a fait cela en utilisant les paroles de chansons.

Leyshon et al. (1998) définissent le sujet comme des études de la musique et de la politique culturelle au milieu de la montée en puissance de la « nouvelle géographie culturelle ». Depuis lors, les chercheurs s'intéressent de plus en plus à la relation entre la géographie et la musique, reconnaissant l'énorme impact que le lieu a sur les goûts musicaux, les inégalités économiques et l'identité politique. Le travail de Johansson & Bell (2009) examine l'ampleur et la diversité des géographies de la musique populaire. Pinch & Bijsterveld (2012) et Sterne (2012) guident la discipline interdisciplinaire encore en développement des études sonores, y compris des sujets tels que le son environnemental, l'art sonore, les données scientifiques, la pollution sonore et la sociologie de la technologie. Revill (2017) a passé en revue de manière approfondie le fil des géographies musicales.

L'œuvre d'Altaweel (2020) 'La géographie de la musique' a confirmé un lien clair entre la géographie et la musique. Il affirme également que de nombreuses formes différentes de musique intègrent fréquemment un lieu ou une géographie dans leurs paroles. Bengier (2020) a publié une liste des 50 meilleures chansons avec un emplacement dans le titre via Bestlife, une plate-forme de nouvelles et de divertissement. Boughanmi & Ansari (2021) ont développé un cadre d'apprentissage automatique qui prédit la popularité des albums de musique en analysant des paramètres acoustiques tels que les niveaux d'énergie, la vivacité et la danse.

Pastukhov (2022) et Merritt et al. (2023) ont travaillé sur la prédiction du succès musical en utilisant l'IA. Un argument a été avancé selon lequel la musique et la localisation géographique sont liées. Les gens ont fait des cas de prédiction du succès de la musique. Cependant, l'analyse de l'emplacement géographique mentionné dans les paroles de la musique doit être améliorée. La probabilité de succès musical basée sur les mentions de géolocalisation reste à implémenter. Cette étude cherche à combler cette lacune en présentant une nouvelle approche GeoNLP pour analyser et comprendre les mentions de localisation géographique dans les paroles de musique. Basée sur les mentions de géolocalisation, elle étudie également si nous pouvons prédire la popularité des chansons.

## 3 MÉTHODOLOGIE

Cette recherche combine des méthodes exploratoires et analytiques pour étudier l'influence des références géospatiales dans les paroles de chansons de 2023 sur le succès musical. En se concentrant uniquement sur les chansons à partir de 2023, le biais temporel est évité, ce qui permet d’explorer les corrélations entre les mentions de localisation et les mesures de succès. La méthodologie inclut l'identification et l'analyse des caractéristiques géospatiales dans les paroles, en utilisant le codage manuel, le traitement automatique du langage naturel (reconnaissance d'entités nommées) et les techniques géospatiales. L'analyse comparative sera effectuée entre les chansons avec et sans mention de lieu, tandis que l'ethnographie peut ajouter de la profondeur aux mentions de lieu.

## 3.1 COLLECTE DES DONNÉES

L'analyse a choisi 163 chansons de Spotify en fonction des tendances sociales de 2023. La date de sortie, la popularité, les contenus explicites et la pertinence régionale figuraient parmi les métriques recueillies. Les paroles ont été obtenues manuellement à partir de AZLyrics, Lyrics (a), et Paroles (b) afin d'assurer la complétude et d'éviter les erreurs d'encodage. Spotify a été choisi comme source de données principale en raison de son statut de service de streaming audio le plus populaire, comptant plus de 602 millions d'utilisateurs, dont 236 millions d'abonnés.

De plus, les comptages vidéo TikTok ont été acquis à partir de SongStats et validés manuellement à partir de TikTok. TikTok a été choisi comme source de données supplémentaire en raison de son efficacité et de sa grande popularité en tant que moyen de diffusion de contenu et de mise en valeur des talents. Avec plus de 4,5 milliards de téléchargements dans le monde et une disponibilité dans plus de 150 marchés, dont le Nigeria, TikTok est devenu l'une des applications les plus populaires au monde, attirant des utilisateurs de tous les groupes d'âge.

Le nettoyage des données a permis d'agréger les informations en un seul jeu de données, de gérer les valeurs NaN et de résoudre les divergences, aboutissant à un jeu de données final équilibré.

## 3.2 EXTRACTION DES CARACTÉRISTIQUES ET INGÉNIERIE DES CARACTÉRISTIQUES

De nouvelles colonnes ont été créées à partir des paroles, en utilisant la reconnaissance d'entités nommées pour détecter les mentions de lieux spécifiques. Une colonne de comptage a été introduite pour surveiller la fréquence des mentions de lieux. En conséquence, une colonne binaire a été ajoutée pour indiquer si des paroles contiennent une mention de lieu (1) ou non (0).

Nous avons utilisé l'ingénierie des caractéristiques pour préparer l'ensemble de données pour l'entraînement du modèle d'apprentissage automatique. La variable cible a été définie comme la moyenne pondérée du pourcentage de popularité et du nombre de vidéos TikTok, qui a ensuite été normalisée à l'aide de la technique de normalisation min-max. La colonne de comptage a également été normalisée en utilisant la même approche.

## 3.3 GEOSPATIAL EDA

## 3.3.1 RÉSOLUTION DES TOPONYMES

Les noms de lieux ont été combinés en une seule liste pour faciliter le géocodage consécutif. Nous avons ensuite utilisé le géocodeur Nominatim d'Open Street Map et la bibliothèque geopy pour déterminer les coordonnées géographiques (latitude et longitude) des lieux dans la liste consolidée. Ensuite, un comptage des noms de lieux uniques a été effectué, et la distribution de fréquence résultante a été analysée et représentée graphiquement. Une approche de jointure spatiale a été utilisée pour représenter cette distribution sur une carte.

## 3.4 ENTRAÎNEMENT ET PRÉDICTION

Cette étude utilise différents modèles d'apprentissage automatique pour prédire le succès des chansons, qui sont classées comme réussies (1) ou moyennes (0). Les modèles utilisés sont Support Vector Machines (SVM), K Nearest Neighbors (KNN), Random Forest (RF) et Extreme Gradient Boosting (XGBoost).

Machine à Vecteurs de Support (SVM) est un modèle d'apprentissage supervisé conçu pour découvrir l'hyperplan optimal pour catégoriser des points de données ou prédire leurs valeurs.

K-Nearest Neighbour (KNN) est une méthode d'apprentissage automatique qui effectue des prédictions en sélectionnant les K points de données les plus proches d'un nouveau point de données et en utilisant leurs étiquettes. Il fonctionne sur la notion que des points de données similaires fournissent des résultats similaires. Nous avons choisi K (le nombre de voisins à considérer) à 3 car notre théorie est que les points de données avec des mentions de localisation peuvent aider à prévoir des valeurs similaires pour des entrées avec des mentions de localisation similaires.

Random Forest (RF) est une approche de classification supervisée qui utilise l'ensachage pour combiner de nombreux arbres de décision et faire la moyenne de leurs prédictions probabilistes, plutôt que de permettre à chaque arbre de voter pour une seule classe. Dans notre cas, nous définissons le caractère aléatoire du fractionnement et de l'échantillonnage (état aléatoire) à 42 et utilisons 50 modèles de décision.

Extreme Gradient Boost (XGBoost) est une technique d'apprentissage automatique qui utilise plusieurs arbres de décision pour faire des prédictions dans les tâches de classification et de régression. Il intègre une variété de stratégies pour améliorer les performances et la vitesse de l'algorithme de renforcement de gradient, telles que la régularisation, la parallélisation, l'élagage des arbres et la gestion des valeurs manquantes.

## 3.5 CARACTÉRISTIQUES ET HYPOTHÈSE

Nous avons introduit une colonne appelée ‘count’ qui montre la fréquence des mentions géographiques dans les paroles des chansons. En outre, nous avons ajouté une fonctionnalité appelée «explicite» que nous avons utilisé pour indiquer si la chanson est tranchée ou luxuriante. Ces variables, combinées à une indication binaire pour la mention de l'emplacement, sont utilisées comme entrées dans nos algorithmes prédictifs.

Notre variable objectif, « moyenne pondérée », est calculée comme la somme de la popularité Spotify et de l'utilisation TikTok, normalisée dans une plage de 0 à 1. Nous avons attribué un poids de 70% à la popularité de Spotify et de 30% à l'utilisation de TikTok. En effet, Spotify fournit des données complètes sur les chansons, y compris des mesures telles que le nombre de lectures et la popularité. Cette profondeur de données permet une analyse plus nuancée et une agrégation temporelle par rapport à TikTok, qui offre principalement des comptes de vues de vidéos et des métriques d'engagement. Nous avons ensuite divisé les chansons en deux catégories : réussies (valeurs de 0,5 à 1,0) et normales/moyennes (valeurs de 0,0 à 0,4999).

p04-01.png

Figure 1: Principales caractéristiques importantes

Une étude de l'importance des caractéristiques a révélé que le nombre de lieux mentionnés était le plus significatif, suivi de la mention explicite et de la mention de lieux.

## 4 DÉCOUVERTE

À partir de l’ensemble de données utilisées dans cette enquête, des idées importantes ont été découvertes qui ont le potentiel d’éclairer les décisions ou de fournir des justifications.

## 4.1 DISTRIBUTION ET FRÉQUENCE DES MENTIONS DE LIEUX

Dans un corpus de 70 chansons avec des références de lieu, 152 mentions proviennent de 30 endroits. Ces références sont largement dispersées à l'échelle mondiale, avec une représentation couvrant toutes les directions cardinales. Fait intéressant, bien que le corpus soit principalement composé de musique nigériane, le Ghana présente la plus haute fréquence de citations de lieux, suivi de Londres et de Lagos. Notamment, ce dernier contient deux références, étiquetées 'Lagos' et 'Eko,' qui font toutes deux référence au même lieu géographique. Consolider ces références placerait Lagos devant le Nigeria mais derrière le Ghana en termes de fréquence. D'autres destinations de premier plan comprennent l'Afrique, Lekki, Las Vegas, et le Colorado, parmi beaucoup d'autres.

p04-02.png

Figure 2 : Top 10 des noms de lieux les plus utilisés

En outre, dans l'importance globale de Lagos en tant que lieu fréquemment mentionné, Lekki reçoit le plus de mentions, suivi de Gbagada. La mention du Nigeria et de Lagos respectivement dans les données ci-dessous est représentée en utilisant la méthode du centroïde.

p04-03.png

Figure 3 : Répartition géographique des dénombrements de localisation à travers Lagos

p05-01.png

Figure 4: Répartition géographique des dénombrements de localisation au Nigéria

## 4.2 COEFFICIENT DE CORRELATION

Une analyse de régression linéaire directe révèle que la majeure partie de la relation entre les variables semble être stochastique, malgré la présence de plusieurs points de données présentant une faible corrélation positive et seulement quelques cas démontrant une faible corrélation négative.

p05-02.png

Figure 5 : Graphique de corrélation sur les valeurs réelles et prédites

En utilisant une carte thermique de corrélation pour visualiser le jeu de données, il a été découvert qu'aucun des facteurs d'entrée n'avait un coefficient de corrélation très élevé avec la variable cible. Spécifiquement, les variables "mention de localisation" et "explicite" montrent une association positive mineure, tandis que la variable "compte" montre une relation légèrement négative.

p05-03.png

Figure 6 : Carte thermique de corrélation

Les coefficients de corrélation de Pearson calculés pour les variables examinées fournissent des informations sur leurs relations [location mention : -0.215029], [explicit : 0.042363], et [count : -0.138480].

## 4.3 ENTRAÎNEMENT

En définissant les paramètres optimaux pour l'entraînement et le test selon un ratio de 80%-20%, les résultats de classification pour toutes les approches d'apprentissage automatique sont présentés dans le tableau ci-dessous.

Tableau 1 : Performance des classifieurs SVM et KNN

p06-01.png

Tableau 2 : Performances de la forêt aléatoire et de XGBoost

p06-02.png

Le tableau 1 montre les performances des modèles SVM et KNN, sur la tâche de classification. Tandis que SVM et KNN ont une exactitude égale (0,65), leurs performances diffèrent à divers égards. SVM surpasse KNN en termes de R-carré, avec un score de 4.72 contre 0.10. Cela suggère une adéquation considérablement meilleure aux données et une capacité explicative plus grande pour SVM. Cependant, les deux modèles présentaient la même erreur absolue moyenne (0,13) et la même erreur quadratique moyenne (0,03), indiquant une exactitude de prédiction moyenne similaire.

Le tableau 2 compare les performances des modèles Random Forest et XGBoost. Les modèles Random Forest et XGBoost ont obtenu de bons résultats dans la tâche de classification, avec des scores de précision de 1,00 et des rappels de 0,80 pour la classe 0, ce qui indique que 80 % des échantillons de la classe 0 ont été correctement identifiés sans aucune erreur de classification des échantillons de la classe 1. Les deux modèles ont obtenu une exactitude de 0,80, catégorisant correctement 80 % des échantillons. De plus, les deux modèles ont obtenu un score AUC modéré de 0,66, démontrant une capacité adéquate à classer les classes. Malgré ces résultats décents, il y a encore beaucoup de potentiel d’amélioration.

L'évaluation des chansons dans l'ensemble de données prédictives produit constamment une valeur de 0, ce qui implique que leurs moyennes pondérées sont inférieures à 0,5. Cela montre un défaut dans le jeu de données d'apprentissage et le modèle de prédiction, contrairement à une devinette aléatoire.

## 5 LIMITES

La limitation majeure de cette étude est la variabilité de l’ensemble de données. L'ensemble de données se compose d'un nombre limité de chansons connues publiées au Nigeria en 2023. Cette petite taille d'échantillon peut restreindre la généralisabilité de nos résultats. L’accent mis exclusivement sur une seule année et un seul pays peut banaliser les variations temporelles et géographiques dans les tendances musicales et les préférences du public. De plus, bien que des efforts aient été faits pour assurer l'exactitude des données, les limitations des méthodologies de collecte de données peuvent impacter le résultat.

Tableau 3 : Résultats de la prédiction des chants

p07-01.png

## 6 CONCLUSION ET TRAVAUX FUTURS

Cette étude a examiné la relation entre le succès musical et l’utilisation de mentions géographiques dans les paroles des chansons. Un nouvel ensemble de données a été créé, qui comprenait des références à des lieux physiques et la fréquence avec laquelle ils ont été mentionnés dans chaque chanson de notre corpus. Pour évaluer le succès d'une chanson, nous avons conçu une formule qui combine le pourcentage de popularité de Spotify avec le nombre de vidéos de TikTok, en utilisant à la fois les métriques de popularité existantes des auditeurs de Spotify et les tendances sociales croissantes.

Nous avons utilisé l'analyse visuelle pour afficher la distribution des mentions géographiques et avons déduit la potentialité de succès musical. Notamment, notre ensemble de données comprend des noms de lieux communs et collectifs tels que « club », « rue », « fête », « école », « extérieur », etc., qui manquent de géoréférencement précis et ont donc été exclus de cette étude. En fin de compte, sur la base des résultats de notre modèle analytique, nous concluons que, bien que le potentiel de succès musical soit prévisible, la simple présence ou fréquence des allusions géographiques est insuffisante pour prévoir à elle seule le succès ou la tendance sociale d'une chanson. Nous considérons cet élément comme substantiel, mais insuffisant en indépendance.

La découverte que la relation entre les mentions de géolocalisation et les paroles de musique ne contribue pas indépendamment à la prédiction du succès de la musique est cohérente avec les attentes, compte tenu de la nature multiforme de la production musicale, qui comprend des variables telles que la composition, l'acoustique, les stratégies promotionnelles, les campagnes de marketing et les vidéos musicales.

Les travaux futurs dans ce domaine pourraient nécessiter l'utilisation d'une plus grande portée temporelle dans l'analyse, permettant l'inclusion d'un plus grand volume de données et d'un éventail plus diversifié de chansons. De plus, les recherches futures pourraient examiner l'impact du sentiment sur les compositions musicales, en particulier les sentiments présents dans les tranchées ou le contenu lyrique luxuriant. En outre, des efforts sont déployés pour construire un corpus de langues africaines à faibles ressources produites à partir de compositions musicales, fournissant aux chercheurs des ensembles de données africains accessibles à des fins innovantes.

## RÉFÉRENCES

Mark Altaweel. The geography of music. 1, 2020. URL https://www.geographyrealm.com/the-geography-of-music/.

AZLyrics. URL https://azlyrics.com.

Chelsea Bengier. The 50 best songs with a location in the title. BestLife, 2020. URL https://bestlifeonline.com/songs-with-a-location-in-the-title/.

Khaled Boughanmi and Asim Ansari. Dynamics of musical success: A machine learning approach for multimedia data fusion. Journal of Marketing Research, 58(6):1034–1057, 2021. doi: 10.1177/00222437211016495. URL https://doi.org/10.1177/00222437211016495.

O. Johansson and T.L. Bell. Sound, society and the geography of popular music. 2009. URL https://books.google.com.ng/books?id=ITicKKM8OMcC.

A. Leyshon, D. Matless, and G. Revill. The place of music. 1998. URL https://books.google.com.ng/books?id=q2Jt4r4pnf4C.

Genius Lyrics. a. URL https://genius.com.

Song Lyrics. b. URL https://songlyrics.com.

Sean H Merritt, Kevin Gaffuri, and Paul J Zak. Accurately predicting hit songs using neurophysiology and machine learning. Front. Artif. Intell., 6:1154663, June 2023.

Dmitry Pastukhov. What does the future hold? 4 music trends expert predictions for 2023 (and beyond). 2022. URL https://soundcharts.com/blog/music-industry-trends.

T. Pinch and K. Bijsterveld. The oxford handbook of sound studies. 2012. URL https://books.google.com.ng/books?id=KuRfLG0IedYC.

George Revill. Geographies of music, sound, and auditory culture. Oxford Bibliographies, 2017. URL https://www.oxfordbibliographies.com/view/document/obo-9780199874002/obo-9780199874002-0130.xml.

SongStats. URL https://songstats.com.

Spotify. URL https://spotify.com.

J. Sterne. The sound studies reader. 2012. URL https://books.google.com.ng/books?id=kbufJrm6c9YC.

TikTok. URL https://tiktok.com.

Michael E.W. Varnum, Jaimie Arona Krems, Colin Morris, Alexandra Wormley, and Igor Grossmann. Why are song lyrics becoming simpler? a time series analysis of lyrical complexity in six decades of american popular music. PloS one, 16(1), January 2021. ISSN 1932-6203. doi: 10.1371/journal.pone.0244576. Publisher Copyright: © 2021 Varnum et al. This is an open access article distributed under the terms of the Creative Commons Attribution License, which permits unrestricted use, distribution, and reproduction in any medium, provided the original author and source are credited.

Ryan Werth. Music matching with natural language processing. 2021. URL https://medium.com/analytics-vidhya/music-matching-with-natural-language-processing-44d5e50c9b9f.
