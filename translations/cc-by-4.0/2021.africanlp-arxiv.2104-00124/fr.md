> Machine translation (fr) of "Misinformation detection in Luganda-English code-mixed social media text" by Peter Nabende, David Kabiito, Claire Babirye, Hewitt Tusiime, Joyce Nakatumba-Nabende, https://arxiv.org/abs/2104.00124, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Détection de la désinformation dans le texte des médias sociaux en code mixte Luganda-anglais

Peter Nabende, David Kabiito, Claire Babirye, Hewitt Tusiime, Joyce Nakatumba-Nabende

**Affiliations**  
Peter Nabende 1, David Kabiito 2, Claire Babirye 2, Hewitt Tusiime 2,  
Joyce Nakatumba-Nabende3  
1Makerere University, Department of Information Systems,  
2Makerere University, Artificial Intelligence Lab,  
3Makerere University, Department of Computer Science.

## Résumé

L'occurrence croissante, les formes et les effets négatifs des fausses informations sur les plateformes de médias sociaux ont nécessité davantage d'outils de détection des fausses informations. Actuellement, des travaux sont en cours pour traiter les fausses informations sur le COVID-19, cependant, il n'existe aucun outil de détection des fausses informations pour aucune des 40 langues indigènes distinctes de l'Ouganda. Cet article comble cette lacune en présentant des ressources linguistiques de base et un jeu de données de détection de désinformation basé sur des messages en code mixte luganda-anglais provenant des plateformes de média social Facebook et Twitter. Plusieurs méthodes d'apprentissage automatique sont appliquées sur le jeu de données de détection des fausses informations pour développer des modèles de classification permettant de détecter si un message en code mixte luganda-anglais contient des fausses informations ou non. Une évaluation par validation croisée à 10 plis des méthodes de classification dans une tâche expérimentale de détection de désinformation montre qu'une méthode Discriminative Multinomial Naïve Bayes (DMNB) atteint l'exactitude et la mesure F les plus élevées, soit 78,19 % et 77,90 % respectivement. En outre, les modèles de classification Support Vector Machine et Ensachage d'ensembles obtiennent des résultats comparables. Ces résultats sont prometteurs puisque les modèles d'apprentissage automatique sont basés sur des caractéristiques de n-gramme provenant uniquement de l'ensemble de données de détection de désinformation.

## 1 Introduction

L'Internet et le World Wide Web ont fourni un terrain fertile pour générer d'énormes quantités d'informations grâce aux divers avantages et commodités qui leur sont associés. Depuis les premiers sites de blogging en 1999 où les gens ont commencé à créer leurs propres weblogs et à partager des commentaires (Siles, 2012), les plateformes de médias sociaux basées sur le Web et les mobiles sont devenues populaires, largement adoptées, et ont dépassé les médias traditionnels dans la facilitation de diverses interactions et aspects sociaux. En conséquence, de nombreuses plateformes de médias sociaux génèrent d'énormes quantités de données et d'informations. Diverses formes de contenu des médias sociaux se sont avérées utiles dans des applications de soutien à la décision dans plusieurs domaines tels que les affaires, la santé et d'autres services. Cependant, en raison de la tentation de publier rapidement des informations et du manque de modération (Jain et al., 2016), de plus en plus de formes de contenu des médias sociaux se sont révélées invalides, inexactes, potentiellement nuisibles et, dans certains cas, intentionnellement nuisibles (Shu et al., 2017) aux individus, aux groupes, aux sociétés et aux autres entités directement et indirectement touchées. Il existe maintenant plusieurs études qui ont cherché et continuent de rechercher des solutions pour détecter les formes d'information négatives, erronées ou indésirables dans les publications des médias sociaux. Les travaux les plus récents se sont concentrés sur la lutte contre la désinformation concernant la maladie à coronavirus 2019 (COVID-19) (Brennen et al., 2020; Pennycook et al., 2020; Serrano et al., 2020).

Cependant, comme c'est le cas pour plusieurs applications de traitement automatique du langage naturel (TALN), il y a peu de langues à ressources limitées impliquées dans la détection de la désinformation, surtout à l'ère actuelle de la COVID-19. Une limitation majeure pour le manque d’implication des langues à faibles ressources est le peu ou l’absence de ressources linguistiques telles que le texte étiqueté des médias sociaux, les lexiques respectifs et d’autres ressources de TALN de base pour développer des modèles de détection de la désinformation. En Afrique de l'Est et en Ouganda en particulier, les principaux efforts pour détecter la désinformation se sont concentrés sur l'analyse des données de parole extraites des radios communautaires (WHO, 2020; Pulse, 2020) pour détecter diverses formes d'informations intéressantes, y compris la désinformation. Jusqu'à présent, ce sont surtout des données de parole en anglais et en « anglais ougandais » qui sont analysées. Il en va de même pour un autre effort récent sur la classification des sentiments des avis Twitter sur les entreprises de télécommunications ougandaises (Kabiito et Nakatumba-Nabende, 2020) où seuls l'anglais et l'« anglais ougandais » ont été analysés.

Au mieux de notre connaissance, il n'existe pas de ressources et de modèles de détection de la désinformation impliquant l'ensemble des plus de 40 langues autochtones distinctes de l'Ouganda. Dans cet article, nous présentons les premières ressources linguistiques, y compris des textes de médias sociaux annotés et des ressources de prétraitement telles qu'un lexique de polarité et d'autres ressources NLP de base, pour une utilisation dans la détection de la désinformation sur la COVID-19 impliquant la langue indigène la plus courante de l'Ouganda appelée Luganda. Le Luganda est également encore une langue très peu dotée en ressources en termes de NLP, bien qu'elle ait une présence considérablement plus grande sur les plateformes de médias sociaux telles que Twitter et Facebook par rapport à toutes les autres langues indigènes ougandaises. Nous utilisons les ressources linguistiques de Luganda pour évaluer diverses méthodes de classification de texte pour la détection de la désinformation.

## 2 Travaux connexes

Depuis le début de la pandémie de COVID-19, plusieurs études ont été menées autour de la création d’ensembles de données de désinformation sur la COVID-19. Fourati et al. (2020) créent un jeu de données d'analyse des sentiments en Arabizi tunisien. Elhadad et al. (2020) fournissent un jeu de données bilingue annoté arabe-anglais sur la COVID-19 basé sur des données Twitter. Cet ensemble de données est utile pour détecter la désinformation autour du COVID-19 et est également similaire au travail d’Al-Zaman et al (2020) où ils développent un ensemble de données de fausses nouvelles sur les médias sociaux pour l’Inde. Memon et Carley (2020) fournissent un ensemble de données Twitter COVID-19 en anglais qui est classé en groupes informés, mal informés et non pertinents. Cui et Lee (2020) créent un ensemble de données de désinformation sur les soins de santé COVID-19 qui comprend de fausses nouvelles sur différents sites Web et sites de médias sociaux.

Afin de détecter la désinformation sur le COVID-19 sur les données des médias sociaux, plusieurs techniques ont été utilisées, notamment l’utilisation du crowdsourcing pour vérifier la désinformation (Kim et Walker, 2020), la détection à l’aide de modèles de probabilité de persuasion élaborés à partir de publications sur les médias sociaux (Janze et Risius, 2017) ou la construction de modèles d’apprentissage automatique pour la détection de la désinformation sur le COVID-19 (Monti et al., 2019). Patwa et al. (2020) organisent un jeu de données annotées de publications sur les médias sociaux et d'articles de nouvelles à la fois réelles et fausses sur la COVID-19 et construisent également quatre modèles d'apprentissage automatique (arbre de décision, régression logistique, gradient boost et machine à vecteurs de support), SVM offrant les meilleures performances de modèle. De même, Cui et Lee (2020) présentent un modèle d'apprentissage automatique entraîné sur un ensemble de données de désinformation sur la COVID-19 qui est en anglais.

Les études mentionnées ci-dessus soulignent le potentiel de développer des ressources et des solutions pour identifier la désinformation des médias sociaux. Jusqu’à présent, il n’existe pratiquement aucun travail impliquant les langues d’Afrique de l’Est dans la détection de la désinformation sur les médias sociaux. En tant qu'efforts pour combler cette lacune, cette étude développe un jeu de données préliminaire de détection de la désinformation impliquant le luganda (une langue d'Afrique de l'Est très peu dotée en ressources), et explore l'application de plusieurs méthodes d'apprentissage automatique sur le jeu de données.

## 3 La langue luganda

Le luganda est une langue bantoue et est la langue autochtone la plus parlée en Ouganda. Il est principalement parlé dans la région du sud-est du Buganda le long des rives du lac Victoria et au nord vers les rives du lac Kyoga (Nakayiza, 2013; Fagbolu et Wasike, 2019). Selon un recensement linguistique de 2014 (Lewis et al., 2013), le luganda compte plus de sept millions de locuteurs de langue maternelle et de langue seconde. Typologiquement, il s’agit d’une langue tonale fortement agglutinante avec un ordre des mots sujet-verbe-objet et un alignement morphosyntaxique nominatif-accusatif (Fagbolu et Wasike, 2019).

Bien que le luganda soit la langue autochtone la plus parlée en Ouganda, il est considéré comme une langue peu dotée en raison de la disponibilité limitée des ressources de TAL en luganda (Nandutu et Mwebaze, 2020). L'accès accru aux abonnements Internet et aux téléphones connectés à Internet dans plusieurs parties de l'Ouganda a conduit à une augmentation du nombre d'utilisateurs du World Wide Web (Commission, 2020). Un nombre croissant de ces utilisateurs utilisent les plateformes de médias sociaux et publient généralement des messages en luganda et en code mixte luganda-anglais (Ssentumbwe et al., 2020). Le contenu toujours croissant en luganda sur les sites de médias sociaux basés sur le Web tels que Twitter et Facebook ouvre des possibilités d’approvisionnement en texte luganda très nécessaire pour diverses applications de TALN liées au texte (Nannyonga et al., 2020).

## 4 Données de médias sociaux en code mixte luganda-anglais

Initialement, il était prévu de recueillir uniquement des textes en luganda sur les sites Web des médias sociaux; toutefois, une analyse manuelle d’un nombre raisonnable de messages provenant des sources Web a révélé de nombreux changements de code entre le luganda et l’anglais. Cette observation peut s'expliquer par l'utilisation de l'anglais comme principale langue officielle et principal mode de communication dans l'ensemble du système éducatif et du Gouvernement ougandais. Les locuteurs ont tendance à pratiquer l'alternance codique entre leurs langues autochtones et l'anglais dans les communications informelles telles que les messages postés sur les sites de médias sociaux. L'ensemble de données utilisé dans cet article comprenait également du texte anglais-luganda à code commuté, ce qui nous a également permis d'augmenter considérablement la taille de l'ensemble de données. De plus, il est maintenant établi que la commutation de code est très courante et acceptable dans les communautés multilingues (Begum et al., 2016). Les données de désinformation utilisées dans cette étude proviennent de deux sources de médias sociaux couramment utilisées, à savoir Twitter et Facebook. Au cours de l'exercice de collecte de données, des déclarations toxiques ou offensantes qui n'étaient pas liées à la COVID-19 ont été abandonnées. Cependant, les déclarations toxiques/offensantes qui discutaient de la COVID-19 n'ont pas été abandonnées et ont été annotées en conséquence selon qu'elles étaient vraies ou fausses. Par exemple, il y avait des publications qui rejetaient l'existence de la COVID-19 en Ouganda et la qualifiaient de projet lucratif pour les responsables gouvernementaux. De tels messages sont importants parce qu’ils contiennent de la désinformation sur l’existence du COVID-19; par conséquent, nous avons inclus de tels messages et les avons étiquetés comme ayant de la désinformation.

## 4.1 Données Twitter

En utilisant l'API Twitter, nous avons saisi des mots-clés associés aux chaînes de diffusion en luganda, à des personnalités politiques (par exemple cpmayiga (le Premier ministre du royaume du Buganda)), et à des messages grand public (par exemple ceux avec le hashtag StaySafeUG) pour récupérer des tweets en luganda et des tweets mixtes luganda-anglais. Nous avons collecté 12 049 tweets bruts qui avaient été publiés de mars 2020 à juillet 2020. La collection brute a été pré-traitée en convertissant tous les tweets en minuscules et en supprimant ce qui suit : toutes les mentions (compte Twitter), les abréviations non pertinentes (comme rt pour retweet), en supprimant les symboles inutiles (comme le symbole ampersand (&)) et tous les caractères non-ASCII. Le pré-traitement à ce stade a abouti à un total de 7 136 tweets non étiquetés.

## 4.2 Données Facebook

En utilisant l'API de Facebook, nous avons extrait 430 075 publications entre mars 2020 et juillet 2020 à partir des pages Facebook appartenant à des entreprises de diffusion télévisuelle et radiophonique qui communiquent principalement en luganda ; celles-ci incluent : Bukedde TV, CBS, Spark TV et Radio Simba. Le ministère ougandais de la Santé avait pour mandat principal de fournir des informations et des conseils fiables concernant le virus COVID-19. Nous avons donc également extrait des messages Facebook de la page Facebook du ministère ougandais de la Santé (qui est principalement en anglais) dans le but de vérifier l'exactitude de certaines informations dans les messages obtenus à partir des pages Facebook des sociétés de radiodiffusion basées en luganda.

## 4.3 Modélisation thématique

Pour mieux comprendre les termes de commutation de code Luganda et Luganda-Anglais utilisés dans les jeux de données Facebook et Twitter, nous avons utilisé l'Allocation de Dirichlet Latente (LDA) (Blei et al., 2003) pour modéliser les sujets à partir des jeux de données non étiquetés. LDA est un algorithme de modélisation de sujet bien établi qui sert à identifier les sujets qui peuvent être utiles pour les tâches impliquant la classification de texte. Le jeu de données a été prétraité pour supprimer les mots vides, la ponctuation, les URLs et toute adresse électronique. Un développement majeur qui est survenu à ce stade a été la création d'une liste de mots vides en Luganda ; cette liste n'existait pas auparavant. Cette recherche a maintenant développé une liste de mots vides en Luganda qui ont été utilisés pour le prétraitement du jeu de données. Les jeux de données ont été ensuite convertis en minuscules avant de créer des bi-grammes et des tri-grammes utilisés pour entraîner le modèle non supervisé LDA. En utilisant la bibliothèque Gensim, nous avons entraîné le modèle LDA avec l'ensemble suivant d'hyper-paramètres; num topics:10, random state:100, chunksize:100, passes:10, alpha:'auto', per word topics:True.

Nous exécutons les modèles LDA sur les données Twitter et Facebook séparément. En raison de la forte variation des sujets sur les données Facebook, nous avons obtenu un score de perplexité de 11,08 alors que celui des données Twitter était de 9,01. Ces scores ont été obtenus pour 10 sujets. Lorsque les données Facebook et Twitter ont été combinées et que la modélisation du sujet LDA a été effectuée, un score de perplexité de 13,66 a été obtenu avec 10 sujets. L'augmentation du score de perplexité s'explique par l'augmentation de la variation des sujets introduite par la combinaison des deux sources de données. Avec la variation accrue des sujets, le modèle trouve plus complexe de placer les mots sous chaque sujet. Les sujets étaient centrés sur le nombre de cas de COVID-19 signalés, la réponse du gouvernement à COVID-19, les discussions sur les recommandations de COVID-19 de personnes éminentes comme le Kabaka "Roi" de Buganda et Katikiro "Premier ministre", l'origine de COVID-19, le discours présidentiel sur COVID-19, comment la police faisait respecter le couvre-feu, le pincement du confinement. En raison de la variation de sujet élevée sur les données Facebook, nous avons obtenu un score de perplexité de 11,08 tandis que les données Twitter ont donné un score de perplexité de 9,01.

Les nuages de mots ont été déterminés pour les données Twitter et Facebook afin de fournir une représentation visuelle du texte de chacune des plates-formes. Un ensemble de synonymes utilisés pour faire référence à COVID-19 sur Facebook et Twitter a également été obtenu. Les figures 1 et 2 montrent les nuages de mots associés aux ensembles de données Facebook et Twitter respectivement. Comme le montrent les nuages de mots, COVID-19 et corona sont les mots les plus courants. Il est important de noter que COVID-19 dans les ensembles de données est synonyme de corona, virus, obulwadde, ekilwadde, coronavirus, covid19, kolona, covid et ssenyiga.

p04-01.png

Figure 1: Nuage de mots Facebook.

p04-02.png

Figure 2: Nuage de mots Twitter.

## 4.4 Étiquetage de l’ensemble de données de désinformation sur la COVID-19 à code mixte

Des directives d'annotation ont été utilisées pour extraire des tweets et des publications liés au COVID-19 écrits en luganda. L'annotation a été réalisée par deux annotateurs qui devaient étiqueter chaque tweet ou publication comme "désinformation" ou "non-désinformation". Les annotateurs ont reçu le même jeu de données à annoter pendant le processus de formation. En cas d'égalité, la différence d'annotation a été discutée avec le formateur et par la suite tous les tweets ou messages similaires sont annotés en fonction de ce qui a été convenu lors de la discussion. Après l'exercice d'entraînement, les annotateurs ont reçu différents ensembles de données à annoter. Chaque publication ou tweet devait être exclusivement en luganda ou contenir un mélange de code de luganda et d'anglais. Nous avons filtré tous les messages et commentaires qui étaient entièrement en anglais. Après l'étiquetage, nous avions un total de 1 045 publications et tweets sur le COVID-19 avec les deux étiquettes de classe. 719 messages étaient entièrement en luganda, tandis que 316 messages présentaient une alternance codique entre le luganda et l'anglais. Comme le montre le tableau 1, 286 entrées étiquetées provenaient de Twitter, tandis que 759 provenaient de Facebook. 613 messages ont été étiquetés comme « désinformation » tandis que 432 messages ont été étiquetés comme « non-désinformation ». 76 % des publications Facebook ont été étiquetées comme "désinformation" alors que seulement 12 % des tweets ont été étiquetés comme "désinformation". Cependant, lors de l'annotation des données, nous n'avons pas indiqué d'étiquette pour montrer si les commentaires et les publications étaient soit en luganda soit en mélange de code anglais-luganda. La plupart des messages de « désinformation » portaient sur la non-existence du COVID-19 en Ouganda. Le deuxième ensemble le plus populaire de messages de désinformation indiquait que les Ougandais ne peuvent pas attraper le virus COVID-19.

## 5 Méthodes de classification

Étant donné le jeu de données en code mixte luganda-anglais, nous avons utilisé les catégories de méthodes suivantes pour apprendre les modèles de classification de la désinformation : méthodes bayésiennes, fonctions linéaires et non linéaires, classifieurs paresseux, méthodes basées sur les arbres de décision et méthodes méta (ou d'ensemble).

p05-01.png

Tableau 1: Statistiques sur l'ensemble de données.

## 5.1 Méthodes bayésiennes

Naïve Bayes (John et Langley, 2013), Bayesian Logistic Regression (Genkin et al., 2007) et le classificateur multinomiel discriminatoire Naïve Bayes (Su et al., 2008). La méthode de Bayes naïve sert habituellement de méthode de base dans de nombreuses études de classification de textes. Elle utilise une forte hypothèse d'indépendance qui peut limiter la représentation des relations entre les caractéristiques dans un ensemble de données. Des formes plus étendues des réseaux bayésiens relâchent l'hypothèse forte de Naïve Bayes mais nécessitent plus de ressources computationnelles pour être appliquées sur des cas avec de nombreuses caractéristiques. La régression logistique bayésienne étend la régression logistique classique en permettant l'utilisation d'informations a priori (ou croyances) pour générer des distributions a posteriori. La méthode Discriminative Multinomial Naïve Bayes utilise une méthode simple et efficace d'apprentissage des paramètres discriminatifs pour le réseau Naïve Bayes multinomial.

## 5.2 Fonctions non linéaires

L'ensemble de données de désinformation à code mixte Luganda-anglais est non linéaire. Nous utilisons donc principalement des Support Vector Machines (SVM) qui sont plus rapides à mettre en œuvre et conduisent généralement à des modèles de classification compétitifs et performants. La méthode des SVMs utilise les fonctions du noyau (telles que les bases polynomiales, sigmoïdes et radiales) pour transformer un ensemble de données d'un domaine non linéaire à un domaine linéairement séparable. Nous explorons divers types de SVMs dans les bibliothèques Liblinear (Fan et al., 2008) et LibSVM (Chang et Lin, 2011), dans l'algorithme Sequential Minimal Optimization de John Platt (Platt, 1998), et dans la variante stochastique de la méthode Pegasos (Primal Estimated sub-GrAdient SOlver for SVMs) (Shalev-Shwartz et al., 2011).

## 5.3 Méthodes de classification paresseuses

Contrairement aux méthodes précédentes qui estiment un modèle de classification basé sur des données d'apprentissage, les méthodes de classification paresseuses conservent les données d'apprentissage et ne commencent à les utiliser que lorsqu'elles voient un nouvel exemple pour lequel elles doivent estimer une similitude avec les exemples dans les données d'apprentissage. Les méthodes de classification paresseuse explorées ici comprennent : k-proche voisin (Aha et al., 1991), k-étoile (Cleary et Trigg, 1995) et apprentissage pondéré localement (Atkeson et al., 1997).

## 5.4 Méthodes de classification des arbres

Les classificateurs à base d'arbres reposent sur la notion d'arbre de décision où la prise de décision considère différentes branches ou chemins menant à une décision finale dans les feuilles. En faisant varier les caractéristiques des branches et des feuilles, nous obtenons différents types d'arbres. Dans cet article, nous explorons les méthodes suivantes couramment utilisées : l'algorithme C4.5 (Quinlan, 2014) et ses variations (C4.5 Consolidated (Ibarguren et al., 2015) et C4.5 graft (Webb, 1999), les arbres de modèles logistiques (Landwehr et al., 2005), et les forêts aléatoires (Breiman, 2001).

## 6 Configuration expérimentale de détection de la désinformation

## 6.1 Génération de caractéristiques, configuration de validation croisée et métriques d'évaluation

Étant donné que la taille de l’ensemble de données de détection de la désinformation (1 045 cas) est considérablement petite, nous avons utilisé une validation croisée stratifiée en 10 fois pour évaluer l’application des différents types de méthodes d’apprentissage automatique. La performance des modèles de classification a été mesurée à l'aide de l'exactitude, de l'aire sous la courbe de caractéristiques de fonctionnement du récepteur (AUROC) et de la f-mesure. L'exactitude est le pourcentage d'instances correctement classées sur le nombre total d'instances de l'ensemble de test. L'AUROC est une mesure de la capacité discriminative d'un classificateur. La mesure f est la moyenne harmonique de la précision et du rappel.

## 6.2 Caractéristiques des n-grammes de mots

Nous avons utilisé le filtre TweetToSparseFeatureVector (Kiritchenko et al., 2014) pour calculer des caractéristiques éparses basées sur des n-grammes de mots (unigrammes, bigrammes et trigrammes). Le tokenizer TweetNLP de CMU a été utilisé pour mapper le texte d'entrée dans un vecteur de caractéristiques éparses basé uniquement sur le texte dans l'ensemble de données de désinformation. Le tableau 2 montre le nombre total de caractéristiques pour chaque paramétrage de n-grammes.

p06-01.png

Tableau 2 : Tailles des caractéristiques de n-grammes de mots.

## 7 Résultats et discussion

Le Tableau 3 et le Tableau 4 montrent les résultats pour les configurations de caractéristiques uni-gramme et bi-gramme respectivement dans la tâche expérimentale de détection de fausses informations en code mixte Luganda-Anglais. Seuls les résultats du modèle le mieux performant par méthode sont présentés.

Le meilleur modèle Liblinear a utilisé un modèle de régression logistique régularisé L2 (dual) pour obtenir des scores significativement plus élevés par rapport à l'utilisation des autres types de SVM. Le meilleur modèle LibSVM a utilisé un paramètre de régularisation γ avec la valeur 0,4, un noyau sigmoïde (équation 1), et un degré de 5 pour le noyau.

p06-02.png

Le meilleur algorithme d'optimisation par minimisation séquentielle utilise un modèle de régression multinomiale logistique avec un estimateur de crête comme calibrateur et un noyau polynomial (équation 2).

p06-03.png

Le meilleur modèle SPegasos a utilisé une fonction de log-loss qui conduit à de meilleurs scores d'évaluation que la fonction de perte de charnière. Le paramétrage pour le meilleur modèle Random forest incluait une profondeur maximale infinie, et 500 itérations. Pour les méthodes d'ensemble (boosting (AdaBoostM1) et bagging), nous avons utilisé le classificateur DMNBtext comme classificateur de base puisqu'il avait les valeurs les plus élevées pour les différentes métriques de performance de classification. Nous avons trouvé que les performances de classification diminuent avec une augmentation du nombre d'itérations.

La méthode la mieux performante dans les deux cas est le classificateur DMNBtext. Les méthodes des arbres de décision ont pris plus de temps à s'entraîner et pourtant elles n'atteignent aucune amélioration par rapport aux méthodes bayésiennes et SVM mieux performantes. Nous n'avons donc pas considéré les méthodes des arbres de décision pour les deux configurations bi-gramme et tri-gramme.

Nous ne constatons aucune différence significative entre les résultats de détection de la désinformation selon les configurations de caractéristiques uni-gramme (tableau 3) et bi-gramme (tableau 4).

Il en a été de même pour les configurations de caractéristiques tri-grammes, où l'on a observé une légère baisse de performance dans tous les modèles.

## 7.1 Conclusion

Ce document vise à présenter deux principales contributions pour combler le manque de ressources linguistiques et des solutions pour détecter la désinformation impliquant les langues autochtones ougandaises. Tout d’abord, l’article a présenté le premier ensemble de données de désinformation soigneusement étiqueté impliquant le luganda, une langue autochtone ougandaise très pauvre en ressources. Deuxièmement, l'ensemble de données a été utilisé pour évaluer plusieurs méthodes d'apprentissage automatique dans une tâche expérimentale de détection de désinformation en code mixte Luganda-anglais. Les résultats d'évaluation ont montré les performances de classification les plus élevées et les plus prometteuses des modèles Discriminative Multinomial Naïve Bayes, Support Vector Machine de la bibliothèque liblinear, et des modèles d'ensemble de la méthode de bagging utilisant les modèles DMNB et SVM comme classificateurs de base. À l'avenir, nous continuerons à ajouter plus de contenu et de ressources linguistiques à l'ensemble de données de désinformation en luganda, et à étudier l'application de plus de méthodes d'apprentissage automatique.

## Remerciements

La recherche est financée par une bourse de recherche DSA 2020 attribuée à l'Université Makerere.

## Notes

1 https://twitter.com

2 https://facebook.com

3 Directive d'annotation : https://github.com/AI-Lab-Makerere/Luganda_misinformation/blob/master/data/annotation_guidelines.md

4 Jeu de données : https://github.com/AI-Lab-Makerere/Luganda_misinformation/blob/master/data/covid_facebook_twitter_Luganda.json

p07-01.png

Tableau 3 : Résultats de détection de désinformation basés sur des caractéristiques de uni-grammes.

p07-02.png

Tableau 4 : Résultats de détection de désinformation basés sur les caractéristiques bi-grammes.

## Références

David W Aha, Dennis Kibler, and Marc K Albert. 1991. Instance-based learning algorithms. Machine learning, 6(1):37–66.

Md Al-Zaman et al. 2020. Covid-19-related fake news in social media. COVID-19-Related Fake News in Social Media (June 30, 2020).

Christopher G Atkeson, Andrew W Moore, and Stefan Schaal. 1997. Locally weighted learning. In Lazy learning, pages 11–73. Springer.

Rafiya Begum, Kalika Bali, Monojit Choudhury, Koustav Rudra, and Niloy Ganguly. 2016. Functions of code-switching in tweets: An annotation framework and some initial experiments. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 1644–1650.

David M Blei, Andrew Y Ng, and Michael I Jordan. 2003. Latent dirichlet allocation. Journal of machine Learning research, 3(Jan):993–1022.

Leo Breiman. 2001. Random forests. Machine learning, 45(1):5–32.

J Scott Brennen, Felix Simon, Philip N Howard, and Rasmus Kleis Nielsen. 2020. Types, sources, and claims of covid-19 misinformation. Reuters Institute, 7:3–1.

Chih-Chung Chang and Chih-Jen Lin. 2011. Libsvm: A library for support vector machines. ACM transactions on intelligent systems and technology (TIST), 2(3):1–27.

John G Cleary and Leonard E Trigg. 1995. K*: An instance-based learner using an entropic distance measure. In Machine Learning Proceedings 1995, pages 108–114. Elsevier.

Uganda Communications Commission. 2020. Uganda communications commission market performance report q1 2020. https://www.ucc.co.ug/wp-content/uploads/2020/08/UCC-Market-Performance-1Q20-Report-FINAL.pdf.

Limeng Cui and Dongwon Lee. 2020. Coaid: Covid-19 healthcare misinformation dataset. arXiv preprint arXiv:2006.00885.

Mohamed K Elhadad, Kin Fun Li, and Fayez Gebali. 2020. Covid-19-fakes: a twitter (arabic/english) dataset for detecting misleading information on covid-19. In International Conference on Intelligent Networking and Collaborative Systems, pages 256–268. Springer.

Olutola Olaideα Fagbolu and Azizi Wasike. 2019. Model for translation of english language noun phrases to luganda. London Journal of Research in Computer Science and Technology.

Rong-En Fan, Kai-Wei Chang, Cho-Jui Hsieh, Xiang-Rui Wang, and Chih-Jen Lin. 2008. Liblinear-a library for large linear classification.(2008). The Weka classifier works with version, 1.

Chayma Fourati, Abir Messaoudi, and Hatem Haddad. 2020. Tunizi: a tunisian arabizi sentiment analysis dataset. arXiv preprint arXiv:2004.14303.

Alexander Genkin, David D Lewis, and David Madigan. 2007. Large-scale bayesian logistic regression for text categorization. Technometrics, 49(3):291–304.

Igor Ibarguren, Jesús M Pérez, Javier Muguerza, Ibai Gurrutxaga, and Olatz Arbelaitz. 2015. Coverage-based resampling: Building robust consolidated decision trees. Knowledge-Based Systems, 79:51–67.

S. Jain, V. Sharma, and R. Kaushal. 2016. Towards automated real-time detection of misinformation on twitter. In 2016 International Conference on Advances in Computing, Communications and Informatics (ICACCI), pages 2015–2020.

Christian Janze and Marten Risius. 2017. Automatic detection of fake news on social media platforms. Pacis, 261.

George H John and Pat Langley. 2013. Estimating continuous distributions in bayesian classifiers. arXiv preprint arXiv:1302.4964.

David Kabiito and Joyce Nakatumba-Nabende. 2020. Sentitel: Tabsa for twitter reviews on uganda telecoms. In Proceedings of the The Fourth Widening Natural Language Processing Workshop, pages 55–57.

Hyunuk Kim and Dylan Walker. 2020. Leveraging volunteer fact checking to identify misinformation about covid-19 in social media. Harvard Kennedy School Misinformation Review, 1(3).

Svetlana Kiritchenko, Xiaodan Zhu, and Saif M Mohammad. 2014. Sentiment analysis of short informal texts. Journal of Artificial Intelligence Research, 50:723–762.

Niels Landwehr, Mark Hall, and Eibe Frank. 2005. Logistic model trees. Machine learning, 59(1-2):161–205.

Paul Lewis, Gary Simons, and Charles Fennig. 2013. Ethnologue: Languages of the world, seventeeth edition. SIL International.

Shahan Ali Memon and Kathleen M Carley. 2020. Characterizing covid-19 misinformation communities using a novel twitter dataset. arXiv preprint arXiv:2008.00791.

Federico Monti, Fabrizio Frasca, Davide Eynard, Damon Mannion, and Michael M Bronstein. 2019. Fake news detection on social media using geometric deep learning. arXiv preprint arXiv:1902.06673.

Judith Nakayiza. 2013. The sociolinguistics of multilingualism in Uganda: A case study of the official and non-official language policy, planning and management of Luruuri-Lunyara and Luganda. Ph.D. thesis, SOAS, University of London.

Irene Nandutu and Ernest Mwebaze. 2020. Luganda text-to-speech machine. arXiv preprint arXiv:2005.05447.

Betty Nannyonga, Rhoda Wanyenze, Pontiano Kaleebu, John Ssenkusu, Freddie Sengooba, Tom Lutalo, Willford Kirungi, Fredrick Edward Makumbi, Henry Kyobe Bosa, Vincent Ssembatya, Henry Mwebesa, Diana Atwine, Jane Ruth Aceng, and Yonas Tegegn Woldermariam. 2020. Infodemic: How an epidemic of misinformation could lead to a high number of the novel corona virus disease cases in uganda.

Parth Patwa, Shivam Sharma, Srinivas PYKL, Vineeth Guptha, Gitanjali Kumari, Md Shad Akhtar, Asif Ekbal, Amitava Das, and Tanmoy Chakraborty. 2020. Fighting an infodemic: Covid-19 fake news dataset. arXiv preprint arXiv:2011.03327.

Gordon Pennycook, Jonathon McPhetres, Yunhao Zhang, Jackson G Lu, and David G Rand. 2020. Fighting covid-19 misinformation on social media: Experimental evidence for a scalable accuracy-nudge intervention. Psychological science, 31(7):770–780.

John Platt. 1998. Sequential minimal optimization: A fast algorithm for training support vector machines.

UN Global Pulse. 2020. When old technology meets new: How un global pulse is using radio and ai to leave no voice behind.

John Quinlan. 2014. C4. 5: programs for machine learning. Elsevier.

J.C.M. Serrano, O. PAPAKYRIAKOPOULOS, and S. Hegelich. 2020. Nlp-based feature extraction for the detection of covid-19 misinformation videos on youtube. In Proceedings of the ACL 2020 Workshop on Natural Language Processing for COVID-19 (NLP-COVID), Seattle, CA. Association for Computational Linguistics.

Shai Shalev-Shwartz, Yoram Singer, Nathan Srebro, and Andrew Cotter. 2011. Pegasos: Primal estimated sub-gradient solver for svm. Mathematical programming, 127(1):3–30.

Kai Shu, Amy Sliva, Suhang Wang, Jiliang Tang, and Huan Liu. 2017. Fake news detection on social media: A data mining perspective. SIGKDD Explor. Newsl., 19(1):22–36.

Ignacio Siles. 2012. The rise of blogging: Articulation as a dynamic of technological stabilization. New Media & Society, 14(5):781–797.

Abdul Male Ssentumbwe, YuChul Jung, Hyunah Lee, and Byeong Man Kim. 2020. Low-resource youtube comment encoding for luganda sentiment classification performance. Journal of Digital Contents Society, 21(5):951–958.

Jiang Su, Harry Zhang, Charles X Ling, and Stan Matwin. 2008. Discriminative parameter learning for bayesian networks. In Proceedings of the 25th international conference on Machine learning, pages 1016–1023.

Geoffrey I Webb. 1999. Decision tree grafting from the all-tests-but-one partition. In Ijcai, volume 2, pages 702–707.

WHO. 2020. Immunizing the public against misinformation.
