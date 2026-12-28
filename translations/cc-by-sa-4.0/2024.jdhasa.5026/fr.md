> Machine translation (fr) of "The Role of Social Media in Xenophobic Attack in South Africa" by Mpho Raborife, Blessing Ogbuokiri, Kehinde Aruleba, https://upjournals.up.ac.za/index.php/dhasa/article/view/5026, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Le rôle des médias sociaux dans les attaques xénophobes en Afrique du Sud

Mpho Raborife, Blessing Ogbuokiri, Kehinde Aruleba

**Affiliations**  
Raborife, Mpho∗  
†University of Johannesburg, South Africa.  
  
Ogbuokiri, Blessing∗,†  
York University, Toronto, Canada.  
  
Aruleba, Kehinde†  
University of Leicester, United Kingdom  
  
∗Corresspondence

## Résumé

La xénophobie est un problème urgent en Afrique du Sud, avec de fréquents cas de violence contre les immigrants. Avec la montée des médias sociaux, des plateformes comme Twitter reflètent le sentiment du public sur cette question. Cette étude examine les tweets de 2017 à 2022 sur la xénophobie en Afrique du Sud, utilisant le TAL, l'analyse de sentiments et l'apprentissage automatique pour comprendre les sentiments du public et prédire les incidents xénophobes potentiels. Les résultats visent à aider les décideurs politiques à élaborer des stratégies pour améliorer la cohésion sociale et promouvoir une société plus inclusive.

## Mots-clés

Xénophobie, Attaque xénophobe, Twitter, Apprentissage automatique, Analyse des sentiments

## 1 Introduction

Dans Mogekwu (2005), la xénophobie est définie comme la peur ou la haine des étrangers, exprimée par des attitudes et des comportements discriminatoires, souvent aboutissant à la violence et à d'autres formes de haine. En Afrique du Sud, la violence xénophobe contre les ressortissants étrangers a augmenté depuis 1994, avec des facteurs comme la prestation de services inadéquate et la concurrence pour les ressources aggravant le problème (Gumede 2015, Harris 2001). Notamment, ce phénomène affecte principalement les immigrants d'ascendance africaine, entraînant un changement de terminologie de xénophobie à Afrophobie (Dube 2018), comme le reflètent les médias traditionnels (Tarisayi & Manik 2020a).

Notre étude se concentre sur les attitudes des Sud-Africains sur Twitter et leur lien avec la xénophobie et les attaques xénophobes. Bien que les médias traditionnels restent une source d'information principale, le rôle croissant des médias sociaux dans la consommation de l'information est évident (Chingwete et al. 2018). Twitter sert particulièrement de stimulus pour les récits xénophobes et a été utilisé pour analyser les sentiments sur les questions sociétales (Tarisayi & Manik 2020a). Des recherches ont examiné le discours sur Twitter concernant les attaques xénophobes (van der Vyver 2019, Pontiki et al. 2020). Par exemple, van der Vyver (2019) a analysé 3 784 tweets pendant l'attaque xénophobe de septembre 2019, soulignant le potentiel de Twitter pour révéler des idées, y compris une condamnation généralisée. Dans cette étude, nous avons généré un ensemble de données contenant 19 700 tweets couvrant de janvier 2017 à décembre 2022, discutant de la xénophobie et des attaques xénophobes en Afrique du Sud.

Nous avons étiqueté manuellement ces tweets comme positifs, négatifs ou neutres et avons utilisé des classificateurs traditionnels d’apprentissage automatique pour leur classification, tout en identifiant également les régions urbaines/rurales et le nombre d’attaques. Notamment, nous avons utilisé le modèle Latent Dirichlet Allocation (LDA) pour extraire des sujets intéressants de ces tweets. Ces tweets étiquetés jouent un rôle pivot dans la réalisation de l'analyse de sentiments et de la prédiction, qui sont essentielles pour la gestion des attaques et l'élaboration de politiques. Le reste du manuscrit est structuré comme suit: la section 2 présente le contexte et les travaux connexes, suivie de la section 3 qui détaille notre méthodologie de recherche. La section 4 présente les résultats de la recherche, et la section 5 aborde la discussion. Enfin, la conclusion résume nos principales conclusions et contributions dans la section 6.

## 2 Contexte et travaux connexes

Les médias sociaux sont devenus populaires en Afrique, avec plus de 384 millions d’utilisateurs sur le continent et environ 28 millions d’utilisateurs en Afrique du Sud (statista 2023). C'est un nombre significatif lorsqu'on considère le fossé numérique entre l'Afrique rurale et urbaine et la répartition inégale des technologies *sur le continent (Aruleba & Jere 2022, Okolo et al. 2023). Au fil des ans, les applications de médias sociaux ont été utilisées comme plateforme pour partager des informations et des nouvelles sur les attaques xénophobes en Afrique du Sud. Les utilisateurs de ces applications peuvent facilement partager des images, des vidéos et des nouvelles d'incidents violents, attirant l'attention des communautés locales et internationales sur le problème et augmentant leur sensibilisation. Cette sensibilisation accrue peut aider les autorités à traiter le problème. L'interaction complexe de nombreux facteurs, tels que les questions économiques, politiques et sociales, influence l'influence des applications de médias sociaux sur la xénophobie en Afrique du Sud.

En Afrique du Sud, des mouvements et des protestations tels que #FeesMustFall, #OperationDudula et #RhodesMustFall se sont rapidement répandus dans tout le pays grâce aux technologies de communication modernes telles que Twitter, WhatsApp et Facebook. Le mouvement #ENdSARS contre la brutalité policière en 2020 a vu une large participation aux manifestations en raison de la diffusion d’informations via diverses plateformes de médias sociaux. L'émergence d'un cinquième pouvoir a été discutée par des chercheurs (Newman et al. 2013) en considérant les effets engendrés par les nouvelles technologies de communication. Ce phénomène suggère que le public devient de plus en plus autonome en créant et en diffusant du contenu généré par les utilisateurs, réduisant ainsi leur dépendance aux médias traditionnels, communément appelés le quatrième pouvoir. De même, l'émergence des nouvelles technologies de communication a conduit Internet, et par conséquent les médias sociaux, à former une sphère publique alternative et, dans certains cas, une contre-sphère publique. Cela s'explique par le fait que les utilisateurs s'engagent dans des discussions sur une plateforme moins régulée et expriment des opinions ou des sentiments divergents qui remettent en question les normes ou les autorités établies.

Des recherches récentes ont montré que le discours de haine en ligne a contribué de manière significative à l'augmentation des crimes haineux horribles dans la vie réelle (Mathew et al. 2019). L’utilisation des médias sociaux a permis et créé un environnement propice à la prolifération de la désinformation, des discours de haine et des théories du complot extrémistes. Les plateformes de médias sociaux ont été utilisées pour faciliter la diffusion rapide et étendue de l’information et offrir un cadre discursif étendu au sein duquel les auteurs potentiels d’actions violentes peuvent acquérir de la visibilité, de la résonance et de la légitimité (Williams et al., 2020). La littérature fournit également des preuves que le contenu malveillant a une plus grande portée et se propage plus largement et plus rapidement que les autres types de contenu (Mathew et al. 2019). Selon Mathew et al. (2019), les messages générés par des personnes présentant un comportement haineux présentent un taux de diffusion significativement plus élevé en raison de leurs connexions réseau denses et de leur contribution substantielle à la création de contenu, malgré leur taille de population relativement petite. La diffusion de fausses informations et la promotion de langage haineux sur internet jouent un rôle crucial dans le fait de nourrir le scepticisme et la confusion au sein des sociétés tout en exacerbant les divisions préexistantes basées sur des facteurs nationalistes, ethniques, raciaux et religieux (Wardle & Derakhshan 2017, Fokou et al. 2022).

La violence anti-immigrés a été récurrente en Afrique du Sud (Fokou et al. 2022). Depuis la fin de l'apartheid, les menaces et les actes de violence xénophobe sont devenus monnaie courante dans le pays. Les événements tragiques de 2008 et de 2015 ont fait la une des journaux internationaux, et certains chefs d'État ont exprimé leur préoccupation et leur protestation de manière molle. Cependant, la réponse internationale à la flambée de violence de septembre 2019 a été plus marquée, en particulier dans les pays comptant un grand nombre de citoyens sud-africains. Les dirigeants africains ont condamné avec plus de force ces attaques et ont appelé le gouvernement sud-africain à rétablir la paix et la sécurité. Dans certaines nations africaines, il y a eu des appels au boycott des entreprises sud-africaines, à l'annulation d'un match international amical de football, et à des attaques de représailles (Chenzi 2021). Les manifestations et les actions de plusieurs nations ont démontré le mépris croissant du continent pour l'Afrique du Sud.

En Afrique du Sud, la production et la diffusion d'informations ont fortement influencé l'attitude des gens à l'égard des crimes violents et de la violence anti-immigrés. La couverture de la migration internationale par la presse sud-africaine a été principalement anti-immigrés (Fokou et al. 2022). En créant et en renforçant des idéologies, des discours et des politiques concernant la migration transfrontalière et la vie des migrants, les médias ont contribué aux niveaux élevés de xénophobie en Afrique du Sud (Danso & McDonald 2001). Vingt ans plus tard, cette fonction négative des médias dans l'exacerbation du sentiment anti-immigrés n'a pas changé de manière significative. Même aujourd'hui, les médias sont accusés de mauvaise représentation, de partialité et de reportages déséquilibrés, principalement concernant la violence xénophobe (Mgogo & Osunkunle 2021). Dans la plupart des médias qui ont couvert les agressions de septembre 2019, les ressortissants étrangers ont été décrits comme des criminels liés à la drogue (Tarisayi & Manik 2020b).

Hlatshwayo Hlatshwayo (2023) a présenté les résultats d'un rapport d'actualités vérifié sur Internet et de vidéos YouTube et a soutenu que l'Afrique du Sud est entrée dans une deuxième vague de violence xénophobe visant principalement les immigrants noirs d'autres nations africaines. Ce qui distingue cette vague est l'utilisation de diverses stratégies et tactiques, telles que les médias sociaux, les actions de protestation et les marches pour identifier ou positionner les immigrants comme la cause du chômage, de la pauvreté et de la criminalité en Afrique du Sud par des formations organisées qui sont inlassables dans leurs campagnes contre les immigrants. Chenzi (2021) vise à mettre en lumière l'impact des fausses nouvelles sur le discours xénophobe en Afrique du Sud. Malgré le manque d'attention académique, l'article soutient que les fausses nouvelles diffusées par les plateformes de médias sociaux deviennent un aspect de plus en plus important du défi contemporain de la xénophobie en Afrique du Sud. L'article soutient en outre que les fausses nouvelles en Afrique du Sud ont été principalement alimentées par la prolifération des plateformes de médias sociaux, qui ont récemment remplacé les sources d'information traditionnelles pour un nombre croissant de Sud-Africains malgré leurs défauts évidents.

## 3 Méthodologie

## 3.1 Sélection des mots-clés de recherche

La sélection des mots-clés de recherche pour la collecte de données était basée sur les mots et expressions populaires qui formaient systématiquement les discussions lors des attaques xénophobes. Ces mots et ces phrases sont devenus très populaires parce que les habitants les utilisent régulièrement pour former des slogans et des chants autochtones contre les ressortissants étrangers. Bien sûr, ils forment également les sujets significatifs qui dominent les médias sociaux, tels que Twitter. Les thèmes sont représentés sous forme de hashtags qui sont tweetés, retweetés et aimés par les utilisateurs sur Twitter pendant la Xénophobie. Ces mots-clés incluent foreigners, immigrant, operationDudula, et nhlanhla lux. D'autres sont take back sa, take back south africa, dudula, et jellof.

## 3.2 Collecte des données

Des tweets historiques géolocalisés datés entre janvier 2017 et juillet 2022, avec l'Afrique du Sud comme lieu d'intérêt, ont été collectés à partir de la base de données de Twitter (Udanor et al. 2022, Mgboh et al. 2021). Nous avons créé un jeton d'accès à partir du script Python version 3.6 pour authentifier et établir une connexion à la base de données Twitter. Le script Python a été utilisé pour recueillir les tweets qui contiennent des mots-clés liés à la xénophobie, tels que ceux identifiés dans la section 3.1. La langue préférée du tweet est les onze (11) langues officielles sud-africaines, y compris les tweets écrits dans l'une ou une combinaison des langues suivantes : Afrikaans, Anglais, Xhosa, Zoulou, Sotho du Sud, Sotho du Nord, Tsonga, Tswana, Venda, Swati et Ndebele. Un total de 15 912 tweets ont été collectés. Chaque Tweet contient la plupart des caractéristiques suivantes dans le Tableau 1.

## 3.3 Annotation des données

Les tweets ont été manuellement annotés comme positifs, négatifs ou neutres. Un Tweet est annoté positif s'il ne soutient pas la xénophobie ou l'attaque xénophobe et négatif s'il soutient la xénophobie ou l'attaque xénophobe. Un tweet qui n'est ni en soutien ni contre la xénophobie est annoté neutre. Les districts ou régions d'où provenaient les tweets ont été identifiés et annotés manuellement en deux classes, à savoir urbain et rural. Nous avons également identifié manuellement le nombre d'attaques à partir de l'emplacement des tweets. Cela a été réalisé avec les services de dix annotateurs de données humaines formés localement. Nous avons utilisé des annotateurs humains pour éviter la question de la subjectivité du texte, du contexte du sentiment et de son ton. De plus, la présence d'énoncés sarcastiques ou ironiques, d'emojis, d'expressions idiomatiques ou d'expressions familières locales et de négations, difficiles à étiqueter correctement pour des annotateurs automatiques pré-entraînés comme VADER (Alsharhan et al. 2022) et Textblob (Praveen & Prasanna 2021, Laksono et al. 2019), a été correctement gérée par les annotateurs humains.

Tableau 1 : Caractéristiques de l'ensemble de données sur la xénophobie

p04-01.png

## 3.4 Classification des tweets

Nous avons utilisé cinq classificateurs d’apprentissage automatique, notamment Naive Bayes (NB) (Kewsuwun & Kajornkasirat 2022), Régression logistique (LR) (Gulati et al. 2022, Jaya Hidayat et al. 2022), Machines à vecteurs de support (SVM) (Vasista 2018, Jaya Hidayat et al. 2022), Arbre de décision (DT) (Ritanshi et al. 2022, Obaido et al. 2023) et XGBoost (Bachchu et al. 2022, Obaido et al. 2022). Nous avons également utilisé un algorithme d'apprentissage profond connu sous le nom de Long Short-Term Memory (LSTM) (Luan & Lin 2019, Bai 2018). La raison pour laquelle nous avons choisi ces classifieurs est qu'ils ont été utilisés avec succès pour classer les tweets dans des études similaires, telles que (Ogbuokiri, Ahmadi, Bragazzi, Movahedi Nia, Mellado, Wu, Orbinski, Asgary & Kong 2022, Ogbuokiri, Ahmadi, Nia, Mellado, Wu, Orbinski, Asgary & Kong 2023, Qi 2020) et (Ogbuokiri, Ahmadi, Tripathi, Movahedi, Mellado, Wu, Orbinski, Asgary & Kong 2022).

Les métriques d'évaluation des performances ont été utilisées comme mesure de la capacité des classifieurs à classer les tweets étiquetés à la main selon leurs sentiments. Ils comprennent la précision, la précision, la caractéristique de fonctionnement du récepteur (ROC) et la zone sous la courbe (AUC).

## 3.5 Prétraitement des données

Les tweets bruts sont très peu structurés et contiennent beaucoup d'informations redondantes sur les données qu'ils représentent. Ces informations redondantes peuvent affecter le processus d'analyse des données, ce qui peut à son tour affecter la sortie finale. Pour réaliser une analyse efficace des données, il est nécessaire de nettoyer les tweets des utilisateurs. Nous avons collecté les tweets des utilisateurs, la date de création, l'heure de création et les provinces du jeu de données dans un dataframe en utilisant Pandas version 1.2.4 (Li et al. n.d.). Les tweets ont été préparés pour le traitement automatique des langues (TAL) en supprimant d'abord les URLs, les tweets en double, les tweets avec des informations incomplètes, la ponctuation, les caractères spéciaux et non alphabétiques en utilisant le kit d'outils tweets-preprocessor version 0.6.0 (Ogbuokiri, Ahmadi, Bragazzi, Movahedi Nia, Mellado, Wu, Orbinski, Asgary & Kong 2022), le Natural Language Toolkit (NLTK version 3.6.2) (Ogbuokiri, Ahmadi, Nia, Mellado, Wu, Orbinski, Asgary & Kong 2023), et le kit d'outils Spacy2 (version 3.2) (Honnibal 2017, Ogbuokiri, Ahmadi, Mellado, Wu, Orbinski, Asgary & Kong 2023). Ce processus a réduit le nombre de tweets dans l’ensemble de données à 15 912 tweets propres.

## 3.6 Modélisation thématique

Nous avons utilisé l'allocation de Dirichlet latente (LDA) pour la modélisation des sujets. LDA est une technique de modélisation thématique probabiliste utilisée pour découvrir les sujets sous-jacents dans une collection de documents. LDA suppose que chaque document est un mélange de divers sujets, et que chaque sujet est caractérisé par une distribution de mots. L’algorithme aide à identifier ces sujets et leurs distributions de mots correspondantes, permettant une analyse thématique des données textuelles (Yu & Xiang 2023).

## 3.7 Statistiques de test

La corrélation de Pearson a été calculée à l'aide du package Python. Nous avons utilisé la fonction "pearsonr" du module "scipy.stats" pour analyser la corrélation entre les tweets, les likes et les retweets en relation avec les occurrences d'attaques (Ogbuokiri, Ahmadi, Bragazzi, Movahedi Nia, Mellado, Wu, Orbinski, Asgary & Kong 2022).

## 4 Résultats

Dans cette partie, nous montrons les résultats de notre analyse. Nous commençons par partager les principales conclusions des statistiques résumées des tweets basées sur le temps et le lieu. Ensuite, nous affichons les résultats de la classification des tweets en fonction de leurs sentiments (positifs, négatifs et neutres). Enfin, nous révélons les résultats de notre analyse de modélisation de sujets.

## 4.1 Statistiques récapitulatives

Le tableau 2 présente un résumé des tendances des messages sur la xénophobie et les attaques connexes. Cette information est ensuite visualisée dans la Figure 1. Nous avons également exploré la relation entre l'augmentation du nombre de tweets et le nombre total d'attaques par provinces. Les résultats sont présentés dans la figure 2. Plus précisément, nous nous sommes concentrés sur deux provinces, le Gauteng (Corr=0,73, P=0,03) et le Kwazulu-Natal (Corr=0,81, p=0,02), car leurs résultats ont montré des schémas plus forts et statistiquement significatifs par rapport aux autres provinces, surtout à partir de 2021.

Tableau 2 : Publications annuelles sur la xénophobie avec le nombre d'attaques

p05-01.png

p05-02.png

Figure 1: Tweets, likes, retweets et attaques xénophobes annuels

De plus, nous avons catégorisé les attaques xénophobes en deux types : celles survenant dans les districts ruraux et urbains, et celles se produisant dans différentes provinces. Selon l'année que nous avons choisie, quatre provinces ont fait état d'attaques xénophobes. Les résultats de cette analyse sont présentés dans le tableau 3.

p06-01.png

Figure 2 : Comparaison entre l'augmentation des tweets et le nombre d'attaques

Tableau 3 : Nombre d'attaques par province

p06-02.png

## 4.2 Résultats de la classification des sentiments des tweets sur la xénophobie

Ici, nous avons adapté les données annotées par des humains à des modèles de classification d’apprentissage automatique et à un modèle d’apprentissage profond. Le but était de développer un modèle d'apprentissage automatique capable de classer les tweets xénophobes en trois classes de sentiments. Les résultats de l'entraînement sont résumés dans le Tableau 4. À partir du Tableau 4, on observe que les modèles SVM et RF ont surpassé les autres modèles. Plus de détails sur le mot dominant selon le sentiment et d'autres matrices de performance des modèles peuvent être trouvés dans les Annexes A et B.

La classification des données en positif, négatif et neutre par les modèles est résumée à l'annexe C. Un tweet est classé comme positif s'il est contre les attaques xénophobes, négatif si le tweet est en faveur des attaques xénophobes, et neutre si le tweet n'est ni en faveur ni contre les attaques xénophobes.

Nous résumons les tweets classifiés dans les districts (ruraux ou urbains) en fonction de l'année, comme le montre la Figure 3.

p06-03.png

Figure 3 : Sentiment du district rural et urbain par année.

Pour valider les performances de nos modèles, nous avons utilisé la visualisation de la métrique ROC afin d'évaluer la qualité de la sortie de multi-classification, en conjonction avec la mesure de l'Aire Sous la Courbe (AUC), comme illustré dans l'Appendice D. La courbe ROC présente la relation entre le taux de vrais positifs et le taux de faux positifs. Par conséquent, une courbe qui s'aligne vers le coin supérieur gauche du graphique signifie la capacité supérieure du classifieur à catégoriser avec précision les tweets dans différentes classes de sentiment. Par ailleurs, l'AUC sert d'indicateur de l'étendue dans laquelle le graphique est situé sous la courbe, reflétant les performances globales du classifieur.

Tableau 4 : Performance du modèle

p06-04.png

Nous avons effectué une comparaison des classes de sentiments négatifs, neutres et positifs pour évaluer l'efficacité de la classification de notre modèle. Dans ce contexte, les valeurs numériques 0, 1 et 2 dans certains des graphiques représentent les classes de sentiment négatif, neutre et positif, respectivement. De même, les pourcentages démographiques des sentiments selon la province par rapport à l'année sont affichés en Annexe D.

## 4.3 Génération et analyse de sujets de tweets sur la xénophobie

Nous avons utilisé LDA pour extraire 10 sujets distincts du jeu de données sur la xénophobie. Ces sujets englobent une gamme de discussions : le Sujet 0 explore la perception des étrangers de la xénophobie, le Sujet 1 s'intéresse au discours entourant l'identité sud-africaine, le Sujet 2 se concentre sur les conversations concernant le développement urbain, et le Sujet 3 explore l'impact sociétal de la xénophobie. De plus, le Sujet 4 examine le cadre juridique, le Sujet 5 est centré sur les discussions concernant l'Opération Dudula, le Sujet 6 capture l'opinion publique sur la xénophobie, le Sujet 7 examine les dynamiques raciales, le Sujet 8 se concentre sur la politique d'immigration, et le Sujet 9 aborde les questions de migration. L’objectif principal de cette analyse est de saisir les sentiments des utilisateurs lors d’événements xénophobes et de comprendre le rôle des médias sociaux dans le contexte des troubles xénophobes sud-africains. Le tableau récapitulatif de l'annexe E présente les sujets clés, leurs mots clés associés et le nombre de commentaires respectifs pour chaque sujet. De même, le résumé des mots-clés et leurs probabilités correspondantes pour tous les sujets est présenté à l'annexe F.

Dans la Figure 4, nous avons identifié les commentaires spécifiques qui contribuent à chaque sujet, ainsi que leurs sentiments correspondants. Ces sujets ont ensuite été catégorisés selon leurs sentiments prédominants. Fait intéressant, notre observation a révélé que tous les sujets contiennent principalement des commentaires négatifs.

p07-01.png

Figure 4 : Nombre de sujets groupés par sentiment.

## 5 Discussion

Dans cette section, nous avons fourni une présentation complète et une discussion approfondie des résultats obtenus à partir de notre analyse. Pour commencer, nous nous penchons sur les principales conclusions de notre étude.

## 5.1 Résultats

Nos résultats révèlent une tendance notable : l'année 2022 a connu un volume plus élevé de tweets dédiés à la discussion de la xénophobie par rapport aux autres années. En outre, il y a eu une augmentation marquée du nombre de likes et de retweets pour le contenu lié à la xénophobie en 2022 par rapport aux années précédentes. Parallèlement, l'année 2017 a présenté la fréquence la plus élevée d'attaques, suivie de près par 2022, dépassant les autres années. Ce schéma indique une corrélation notable : Au fil des ans, il y a une augmentation visible du nombre de tweets, de likes et de retweets centrés sur la xénophobie, voir Tableau 2. Cela suggère que les utilisateurs deviennent progressivement plus sensibles à ce problème et utilisent les médias sociaux comme une plate-forme pour exprimer leurs pensées sur la xénophobie, confortablement installés chez eux.

Notre analyse a révélé une corrélation robuste entre l'escalade des tweets et les incidents d'attaques. Plus précisément, la province de Gauteng a montré une association particulièrement prononcée et statistiquement significative (Corr = 0,73, P = 0,03) entre l’augmentation des tweets et les attaques, avec une accentuation notable de 2021 à 2022. De même, la province du Kwazulu-Natal a montré une association convaincante et statistiquement significative (Corr = 0,81, p = 0,02) entre l’augmentation des tweets et les cas d’attaques, voir la figure 2. Cela implique que les récits et les discussions propagés sur les plateformes de médias sociaux pourraient potentiellement exercer une influence sur les événements de la vie réelle, en particulier dans ces provinces.

De plus, parmi les neuf provinces d'Afrique du Sud, seules quatre ont enregistré des cas d'attaques selon nos données. Ces provinces sont Gauteng, KwaZulu-Natal, Limpopo et Mpumalanga. De plus, la majorité de ces attaques ont eu lieu dans les zones urbaines du Gauteng et du KwaZulu-Natal. Cela est évident dans l'ampleur des troubles et des dégâts qui se sont produits à Johannesburg et à Durban lors des flambées de xénophobie. À l'inverse, les provinces du Limpopo et du Mpumalanga ont enregistré une fréquence plus élevée d'attaques dans les zones rurales. De plus, notre analyse a mis en évidence une tendance notable dans le sentiment des tweets liés à la xénophobie provenant des zones rurales au fil du temps. Notamment, au cours de l’année 2022, une prédominance de toutes les catégories de sentiment s’est déplacée vers les régions urbaines, voir le tableau 3. De plus, nos résultats ont révélé une prévalence accrue de sentiments négatifs dans les discussions entourant la xénophobie dans toutes les provinces. En particulier, les provinces du Gauteng, du Limpopo, du KwaZulu-Natal et du Mpumalanga ont présenté une occurrence nettement plus élevée de sentiments négatifs par rapport aux autres provinces, comme le montre la représentation visuelle dans l'annexe C jointe.

Nous avons généré avec succès un ensemble de 10 sujets distincts en utilisant le modèle LDA. Parmi ceux-ci, les sujets 0, 1, 6 et 9 ont attiré un volume plus élevé de commentaires consacrés à la discussion sur la xénophobie par rapport aux autres sujets, comme le souligne l’annexe E. Curieusement, dans tous les sujets, il y avait une prévalence prédominante de sentiments négatifs par rapport aux autres catégories de sentiments, voir la figure 4. Notamment, des provinces comme le Gauteng et le KwaZulu-Natal ont affiché un engagement accru dans les zones urbaines en discutant des thèmes 0, 3, 5, 6, 8 et 9. D’autre part, les thèmes 5, 6 et 9 ont vu une augmentation des commentaires traitant de la xénophobie dans des provinces comme le Limpopo, le Mpumalanga et le Cap-Oriental, en particulier dans le contexte des zones rurales. Nos résultats ont montré que lorsqu'il y a une augmentation du sentiment négatif d'un sujet, il y a une attaque xénophobe. Cela montre le pouvoir des médias sociaux. Il est tout à fait possible que des récits ou des programmes diffusés sur les médias sociaux puissent influencer ou contribuer à accroître les troubles dans la vie réelle.

Nos résultats démontrent clairement une corrélation significative: une recrudescence du sentiment négatif au sein d'un sujet particulier correspond à la survenue d'une attaque xénophobe. Cela souligne sans équivoque l’impact puissant des médias sociaux. Il devient évident que les récits ou les agendas propagés par ces plateformes ont le potentiel d'exercer une influence et même de contribuer à l'escalade des troubles dans le monde réel.

## 5.2 Implications politiques

En analysant les données des médias sociaux, les autorités peuvent obtenir des informations opportunes sur le sentiment public et les discussions liées à la xénophobie. Ces informations peuvent être utilisées pour développer des systèmes d'alerte précoce qui détectent les tensions émergentes et les éventuelles flambées de violence. Les gouvernements et les organismes d’application de la loi peuvent se préparer de manière proactive et allouer des ressources pour prévenir ou atténuer les attaques xénophobes. L'analyse des tendances de sentiment et des sujets peut aider les décideurs politiques à identifier les régions et les communautés présentant des niveaux accrus de sentiment négatif. Des interventions ciblées, des campagnes de sensibilisation et des programmes d’engagement communautaire peuvent être adaptés à ces secteurs pour corriger les idées fausses, promouvoir la compréhension et réduire la probabilité d’incidents xénophobes.

Les conclusions tirées de l’analyse des médias sociaux peuvent éclairer la formulation et la mise en œuvre de politiques visant à lutter contre la xénophobie. Les gouvernements peuvent concevoir des politiques pour contrer les discours négatifs propagés en ligne, promouvoir l’inclusion et favoriser la cohésion sociale. Ces politiques peuvent également être adaptées en fonction des variations géographiques du sentiment et de la nature des discussions. Les informations tirées des données des médias sociaux peuvent être utilisées pour développer des initiatives éducatives qui sensibilisent aux effets néfastes de la xénophobie et démystifient les mythes qui contribuent à sa perpétuation. Les campagnes en ligne, les ateliers et les ressources éducatives peuvent jouer un rôle central dans le changement des perceptions et des attitudes du public. En cas d'attaque xénophobe, l'analyse de sentiments en temps réel peut fournir des informations rapides sur les réactions du public, facilitant des réponses de gestion de crise rapides et appropriées. Les autorités peuvent utiliser ces informations pour communiquer efficacement, dissiper les rumeurs et prévenir la propagation de la désinformation.

De plus, l’analyse des médias sociaux peut révéler les principaux influenceurs et leaders d’opinion qui façonnent les discussions en ligne. S'engager avec ces individus peut aider à promouvoir des récits positifs, encourager le dialogue et contrer les messages divisifs. Les efforts de collaboration entre le gouvernement, la société civile et les plateformes de médias sociaux peuvent favoriser des environnements qui donnent la priorité à l’inclusion et à la compréhension. Le suivi continu du sentiment sur les médias sociaux et de la corrélation entre les discussions en ligne et les incidents xénophobes permet aux décideurs d’évaluer l’efficacité de leurs interventions. Les informations basées sur les données peuvent guider le raffinement des stratégies et des politiques au fil du temps.

Enfin, l’analyse des données des médias sociaux peut fournir des informations sur les discussions transfrontalières sur la xénophobie. La collaboration avec les pays voisins et les organisations internationales peut conduire à des efforts coordonnés pour aborder la question de manière holistique et promouvoir la stabilité régionale. Par conséquent, l’exploitation des données des médias sociaux, l’apprentissage automatique, la modélisation des sujets et l’analyse des corrélations offrent aux décideurs un ensemble d’outils précieux pour lutter contre les attaques xénophobes en Afrique du Sud. Ces approches permettent aux gouvernements de s'attaquer proactivement aux sentiments négatifs, de favoriser la compréhension et de mettre en œuvre des mesures ciblées qui contribuent à une société plus inclusive et harmonieuse.

## 5.3 Limites

Les données Twitter utilisées pour cette recherche ne reflètent que les opinions des utilisateurs de Twitter situés en Afrique du Sud de janvier 2017 à décembre 2022. Il est important de reconnaître que l'Afrique du Sud compte une population d'environ 60 millions de personnes, et les utilisateurs de Twitter peuvent ne pas représenter avec précision la population plus large. Avec seulement environ 15 % des adultes en ligne âgés de 18 à 34 ans utilisant Twitter (Statista 2022), cette recherche peut ne pas capturer pleinement les opinions de tous les Sud-Africains concernant les discussions liées à la xénophobie. Néanmoins, cette recherche fournit des informations et des analyses précieuses à partir des données Twitter pour le groupe d’âge sélectionné afin de soutenir l’élaboration des politiques.

## 5.4 Considérations éthiques

L'étude a suivi les directives éthiques, obtenant l'approbation de Twitter pour accéder aux tweets via leur API académique. Seuls les tweets accessibles au public ont été utilisés. Les informations personnelles ont été soigneusement supprimées pour assurer la confidentialité et l'anonymat de l'utilisateur, conformément aux termes et conditions de la recherche académique de Twitter.

## 6 Conclusion

Nous avons analysé plus de 15 000 tweets de 2017 à 2022 liés à la xénophobie en Afrique du Sud, en les classant par sentiment. Nos résultats révèlent un lien entre le sentiment en ligne, les discussions et les événements xénophobes réels. La recherche met l'accent sur le pouvoir des médias sociaux à influencer les perceptions et la nécessité d'un engagement proactif pour prévenir les troubles potentiels. Ces informations offrent aux décideurs des orientations précieuses pour lutter efficacement contre la xénophobie en Afrique du Sud.

## Références

Alsharhan, A. M., Almansoori, H. R., Salloum, S. & Shaalan, K. (2022), Three mars missions from three countries: Multilingual sentiment analysis using vader, in A. E. Hassanien, R. Y. Rizk, V. Snášel & R. F. Abdel-Kader, eds, 'The 8th International Conference on Advanced Machine Learning and Technologies and Applications (AMLTA2022)', Springer International Publishing, Cham, pp. 371–387.

Aruleba, K. & Jere, N. (2022), 'Exploring digital transforming challenges in rural areas of south africa through a systematic review of empirical studies', Scientific African 16, e01190.

Bachchu, P., Anchita, G., Tanushree, D., Debashri, D. A. & Somnath, B. (2022), 'A comparative study on sentiment analysis influencing word embedding using svm and knn', Cyber Intelligence and Information Retrieval 291,199–211. Lecture Notes in Networks and Systems book series (LNNS,volume 291).

Bai, X. (2018), Text classification based on lstm and attention, in '2018 Thirteenth International Conference on Digital Information Management (ICDIM)', pp. 29–32.

Chenzi, V. (2021), 'Fake news, social media and xenophobia in south africa', African Identities 19(4), 502–521.

Chingwete, A., Dryding, D. & Dessein, V. (2018), 'Afrobarometer round 7 survey in south africa', https://www.afrobarometer.org/wp-content/uploads/migrated/files/publications/Summary%20of%20results/saf_r7_sor_13112018.pdf.

Danso, R. & McDonald, D. A. (2001), 'Writing xenophobia: Immigration and the print media in post-apartheid south africa', Africa today pp. 115-137.

Dube, G. (2018), 'Afrophobia in mzansi? evidence from the 2013 south african social attitudes survey', Journal of Southern African Studies 44.

Fokou, G., Yamo, A., Kone, S., Koffi, A. J. d. & Davids, Y. D. (2022), 'Xenophobic violence in south africa, online disinformation and offline consequences', African Identities pp. 1–20.

Gulati, K., Saravana Kumar, S., Sarath Kumar Boddu, R., Sarvakar, K., Kumar Sharma, D. & Nomani, M. (2022), 'Comparative analysis of machine learning-based classification models using sentiment classification of tweets related to covid-19 pandemic', Materials Today: Proceedings 51, 38–41. CMAE'21.

Gumede, W. (2015), 'South africa must confront the roots of its xenophobic violence', https://tinyurl.com/2p9sj5t2.

Harris, B. (2001), A foreign experience: Violence, crime and xenophobia during south africa's transition.

Hlatshwayo, M. (2023), 'South africa enters the second wave of xenophobic violence: the rise of anti-immigrant organisations in south africa', Politikon 50(1), 1–17.

Honnibal, M. (2017), 'spacy 2: Natural language understanding with bloom embeddings, convolutional neural networks and incremental parsing.', Sentometrics Research 1(1), 2586–2593. URL: https://sentometrics-research.com/publication/72/. [Accessed 2022-09-21]

Jaya Hidayat, T. H., Ruldeviyani, Y., Aditama, A. R., Madya, G. R., Nugraha, A. W. & Adisaputra, M. W. (2022), 'Sentiment analysis of twitter data related to rinca island development using doc2vec and svm and logistic regression as classifier', Procedia Computer Science 197,660–667. Sixth Information Systems International Conference (ISICO 2021).

Kewsuwun, N. & Kajornkasirat, S. (2022), 'A sentiment analysis model of agritech startup on facebook comments using naive bayes classifier', International Journal of Electrical & Computer Engineering 12(3), 2829–2838. Accessed 2022-06-17.

Laksono, R. A., Sungkono, K. R., Sarno, R. & Wahyuni, C. S. (2019), Sentiment analysis of restaurant customer reviews on tripadvisor using naïve bayes, in '2019 12th International Conference on Information Communication Technology and System (ICTS)', pp. 49–54.

Li, F., Van den Bossche, J., Zeitlin, M., Meeseeks, M., PD, T., Hawkins, S. & et al (n.d.), 'What's new in pandas 1.2.4', Available on https://pandas.pydata.org/pandas-docs/stable/whatsnew/v1.2.4.html. [Accessed: 2022-06-01].

Luan, Y. & Lin, S. (2019), Research on text classification based on cnn and lstm, in '2019 IEEE International Conference on Artificial Intelligence and Computer Applications (ICAICA)', pp. 352–355.

Mathew, B., Dutt, R., Goyal, P. & Mukherjee, A. (2019), Spread of hate speech in online social media, in 'Proceedings of the 10th ACM conference on web science', pp. 173–182.

Mgboh, U., Ogbuokiri, B., Obaido, G. & Aruleba, K. (2021), Visual data mining: A comparative analysis of selected datasets, in A. Abraham, V. Piuri, N. Gandhi, P. Siarry, A. Kaklauskas & A. Madureira, eds, 'Intelligent Systems Design and Applications', Springer International Publishing, Cham, pp. 377–391.

Mgogo, Q. & Osunkunle, O. (2021), 'Xenophobia in south africa: An insight into the media representation and textual analysis', Global Media Journal 19(38), 1–8.

Mogekwu, M. (2005), 'African union: Xenophobia as poor intercultural information', Ecquid Novi 26, 5–20.

Newman, N., Dutton, W. & Blank, G. (2013), 'Social media in the changing ecology of news: The fourth and fifth estates in britain', International journal of internet science 7(1).

Obaido, G., Ogbuokiri, B., Mienye, I. D. & Kasongo, S. M. (2023), A voting classifier for mortality prediction post-thoracic surgery, in A. Abraham, S. Pllana, G. Casalino, K. Ma & A. Bajaj, eds, 'Intelligent Systems Design and Applications', Springer Nature Switzerland, Cham, pp. 263–272.

Obaido, G., Ogbuokiri, B., Swart, T. G., Ayawei, N., Kasongo, S. M., Aruleba, K., Mienye, I. D., Aruleba, I., Chukwu, W., Osaye, F., Egbelowo, O. F., Simphiwe, S. & Esenogho, E. (2022), 'An interpretable machine learning approach for hepatitis b diagnosis', Applied Sciences 12(21), 11127.

Ogbuokiri, B., Ahmadi, A., Bragazzi, N. L., Movahedi Nia, Z., Mellado, B., Wu, J., Orbinski, J., Asgary, A. & Kong, J. (2022), 'Public sentiments toward covid-19 vaccines in south african cities: An analysis of twitter posts', Frontiers in public health 10, 987376.

Ogbuokiri, B., Ahmadi, A., Mellado, B., Wu, J., Orbinski, J., Asgary, A. & Kong, J. (2023), Can post-vaccination sentiment affect the acceptance of booster jab?, in A. Abraham, S. Pllana, G. Casalino, K. Ma & A. Bajaj, eds, 'Intelligent Systems Design and Applications', Springer Nature Switzerland, Cham, pp. 200–211.

Ogbuokiri, B., Ahmadi, A., Nia, Z. M., Mellado, B., Wu, J., Orbinski, J., Asgary, A. & Kong, J. (2023), 'Vaccine hesitancy hotspots in africa: An insight from geotagged twitter posts', IEEE Transactions on Computational Social Systems pp. 1–14.

Ogbuokiri, B., Ahmadi, A., Tripathi, N., Movahedi, Z., Mellado, B., Wu, J., Orbinski, J., Asgary, A. & Kong, J. (2022), 'The impact of omicron variant in vaccine uptake in south africa', Research Square. Preprint.

Okolo, C. T., Aruleba, K. & Obaido, G. (2023), 'Responsible ai in africa—challenges and opportunities', Responsible AI in Africa: Challenges and Opportunities pp. 35–64.

Pontiki, M., Gavriilidou, M., Gkoumas, D. & Piperidis, S. (2020), Verbal aggression as an indicator of xenophobic attitudes in greek twitter during and after the financial crisis, in 'Language Resources and Evaluation Conference (LREC 2020)', pp. 19 – 26.

Praveen, G. J. & Prasanna, K. H. R. (2021), 'Sentiment analysis:textblob for decision making', International Journal of Scientific Research Engineering Trends 7(2), 2395–566X.

Qi, Z. (2020), The text classification of theft crime based on tf-idf and xgboost model, in '2020 IEEE International Conference on Artificial Intelligence and Computer Applications (ICAICA)', pp. 1241–1246.

Ritanshi, J., Seema, B. & Seemu, S. (2022), 'Sentiment analysis of covid-19 tweets by machine learning and deep learning classifiers', Advances in Data and Information Sciences 318,329–339. Lecture Notes in Networks and Systems.

Statista (2022), 'Largest cities in south africa in 2021 by number of inhabitants', Available on https://www.statista.com/statistics/1127496/largest-cities-in-south-africa/. [Accessed: 2022-06-01]. statista (2023), 'Social media in africa - statistics facts'.

URL: https://www.statista.com/topics/9922/social-media-in-africa/topicOverview

Tarisayi, K. & Manik, S. (2020a), 'An unabating challenge: Media portrayal of xenophobia in south africa', Cogent Arts Humanities 7, 1859074.

Tarisayi, K. S. & Manik, S. (2020b), 'An unabating challenge: Media portrayal of xenophobia in south africa', Cogent Arts & Humanities 7(1), 1859074.

Udanor, C., Ossai, N., Nweke, E., Ogbuokiri, B., Eneh, A., Ugwuishiwu, C., Aneke, S., Ezuwgu, A., Ugwoke, P. & Christiana, A. (2022), 'An internet of things labelled dataset for aquaponics fish pond water quality monitoring system', Data in Brief 43, 108400. URL: https://tinyurl.com/ypb96d7p van der Vyver, A. (2019), An analyisis of twitter discourse on xenophobia in south africa, in '23rd PATTAYA International Conference on "Advances in Engineering and Technology"'.

Vasista, R. (2018), 'Sentiment analysis using svm'. [Accessed on June 11, 2022]. URL: https://medium.com/@vasista/sentiment-analysis-using-svm-338d418e3ff1

Wardle, C. & Derakhshan, H. (2017), Information disorder: Toward an interdisciplinary framework for research and policymaking, Vol. 27, Council of Europe Strasbourg.

Williams, M. L., Burnap, P., Javed, A., Liu, H. & Ozalp, S. (2020), 'Hate in the machine: Antiblack and anti-muslim social media posts as predictors of offline racially and religiously aggravated crime', The British Journal of Criminology 60(1), 93–117.

Yu, D. & Xiang, B. (2023), 'Discovering topics and trends in the field of artificial intelligence: Using lda topic modeling', Expert Systems with Applications 225, 120114. URL: https://tinyurl.com/25prsh78

## A Nuage de mots des sentiments

p13-01.png

## B Matrice de confusion pour différents modèles.

p13-02.png

## C Nombre de sentiments sur la xénophobie par province d'Afrique du Sud au fil du temps

p14-01.png

## D Courbe ROC-AUC pour différents classifieurs de sentiment.

p14-02.png

## E Les dix principaux mots-clés des 10 sujets générés à partir de l'ensemble de données sur la xénophobie.

p15-01.png

## F Mots-clés représentatifs de sujets et leurs probabilités

p16-01.png
