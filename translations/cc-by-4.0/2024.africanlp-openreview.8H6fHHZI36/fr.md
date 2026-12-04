> Machine translation (fr) of "Beyond English: Offensive Language Detection in Low-Resource Nigerian Languages" by Saminu Mohammad Aliyu, Gregory Maksha Wajiga, Murtala Muhammad, Lukman Jibril Aliyu, https://openreview.net/forum?id=8H6fHHZI36, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AU-DELÀ DE L'ANGLAIS : DÉTECTION DE LANGAGE OFFENSANT DANS LES LANGUES NIGÉRIANES SOUS-DOTÉES

Saminu Mohammad Aliyu, Gregory Maksha Wajiga, Murtala Muhammad, Lukman Jibril Aliyu

**Affiliations**  
Saminu Mohammad Aliyu  
Department of Computer Science  
Bayero University Kano  
  
Gregory Maksha Wajiga & Murtala Muhammad  
Department of Computer Science  
Modibbo Adama University, Yola  
Adamawa, Nigeria  
  
Lukman Jibril Aliyu  
HausaNLP Research Community  
Kaduna state  


## RÉSUMÉ

La prolifération du langage offensant en ligne nécessite le développement de mécanismes de détection efficaces, en particulier dans les contextes multilingues. Cette étude relève ce défi en développant et en introduisant de nouveaux jeux de données pour la détection des discours de haine dans trois grandes langues nigérianes : le haoussa, le yoruba et l'igbo. Nous avons collecté des données à partir de Twitter et les avons annotées manuellement pour créer des ensembles de données pour chacune des trois langues, en utilisant des locuteurs natifs. Nous avons utilisé des modèles de langage pré-entraînés pour évaluer leur efficacité dans la détection du langage offensant dans nos jeux de données. Le modèle le plus performant a atteint une exactitude de 90 %. Pour appuyer davantage la recherche sur la détection du langage offensant, nous prévoyons rendre l’ensemble de données et nos modèles accessibles au public.

## 1 INTRODUCTION

Les sites de réseaux sociaux sont devenus l'un des médias les plus puissants pour obtenir des informations, exprimer des opinions et des sentiments ainsi que publier des contenus multimédias. Les gens communiquent librement et anonymement les uns avec les autres à travers ces plateformes, indépendamment des lieux géographiques (Alsafari et al., 2020). Cependant, le partage de contenus haineux et le harcèlement en ligne deviennent un fléau dans ces communautés en ligne. Par conséquent, ces sites de réseaux sociaux ont développé certaines réglementations qui interdisent la publication de contenus offensants et haineux, mais le manque de distinction claire entre la liberté d'expression et les propos offensants ou haineux a rendu ces réglementations peu efficaces (Chetty & Alathur, 2018; Alkiviadou, 2019). En outre, ces plateformes utilisent certaines approches automatiques et semi-automatiques utilisant l’intelligence artificielle pour envoyer des avertissements aux utilisateurs contre la publication de contenus offensants et haineux, en plus de détecter et de supprimer les publications et les commentaires offensants et haineux Schneider & Rizoiu (2023).

L'énorme quantité de données générées par ces sites de réseautage social a rendu la méthode traditionnelle d'identification et de suppression manuelle des contenus offensants et haineux presque impraticable. Par conséquent, les approches automatiques utilisant le traitement du langage naturel (NLP) et l’intelligence artificielle sont utilisées pour développer des modèles qui peuvent être utilisés non seulement pour détecter mais aussi pour supprimer les contenus offensants et haineux des messages et des commentaires des utilisateurs sur les médias sociaux.

Selon Husain & Uzuner (2021), ce qui constitue un langage offensant dépend du sens contextuel et de l'intention de l'auteur ainsi que de la société. Le langage offensant a été défini comme tout langage qui rabaisse, attaque, dénigre, ridiculise ou insulte un individu ou un groupe de personnes (Díaz-Torres et al., 2020 ; Fieri & Suhartono, 2023). Le langage offensant peut s'exprimer sous forme de discours de haine, de cyberharcèlement, de sexisme, de langage abusif et de nombreuses autres formes, le discours de haine étant l'un des plus étudiés en parallèle du langage offensant (Caselli et al., 2020; Davidson et al., 2017; Dorris et al., 2020).

Le discours de haine n’a pas de définition universellement acceptée. Différents auteurs ont exprimé des opinions similaires sur ce qui constitue un discours de haine (MacAvaney et al., 2019). Parmi les définitions les plus courantes du discours de haine, il s’agit de toute forme de communication, verbale ou écrite, qui attaque des individus ou des groupes en fonction de caractéristiques telles que la race, la religion, le sexe, l’appartenance ethnique, la nationalité, le handicap, les affiliations politiques, etc. (Aliyu et al., 2022; Patil et al., 2023; Fortuna & Nunes, 2018; Alkomah & Ma, 2022). Il a été rapporté que le discours de haine affecte négativement la psychologie de la victime et s'est traduit par des crises physiques dans certains cas (Saha et al., 2019; Bilewicz & Soral, 2020).

Le Nigeria est un pays multiculturel situé en Afrique de l'Ouest. Il y a plus de 522 langues parlées dans le pays avec le haoussa, le yoruba et l'igbo comme les plus dominantes. Le haoussa est principalement parlé dans le Nord, le yoruba dans l'Ouest et l'igbo dans la partie orientale du pays (Orekan, 2010; Burns, 2023). La langue officielle du pays est l'anglais, mais ces trois langues, ainsi que le pidgin nigérian, ont dominé les conversations, en particulier sur les sites de réseaux sociaux. Le pays a enregistré un certain nombre de crises communautaires, tribales et religieuses qui seraient alimentées par la propagation de discours de haine sur les médias sociaux (Pate & Ibrahim, 2020). Twitter est l'un des sites de réseaux sociaux les plus utilisés par les Nigérians. Selon un rapport de Statista de 2023, il y a plus de 4,9 millions d'utilisateurs de Twitter au Nigeria. La plupart des Nigérians communiquent sur Twitter dans des langues natives. Ces communications sont pleines de commentaires haineux et offensants qui sont préjudiciables à la santé de la victime et peuvent également conduire à des confrontations physiques.

Les études existantes sur la détection automatique des discours offensants et haineux sont principalement réalisées dans des langues bien dotées en ressources (Davidson et al., 2017; Mollas et al., 2022; Mathew et al., 2021; De Gibert et al., 2018), avec peu d'études couvrant les langues peu dotées en ressources, notamment les langues africaines (Demilie & Salau, 2022). À notre connaissance, il n'existe aucune étude sur la détection des discours offensants et haineux dans les trois principales langues nigérianes. Par conséquent, nous avons l'intention de créer un nouveau jeu de données pouvant aider à la détection automatique des contenus haineux et offensants dans les tweets écrits en haoussa, en yoruba et en igbo.

Les principales contributions de l’étude sont les suivantes :

Nous avons créé les premières données annotées manuellement pour la détection de la haine et de la parole offensante dans les langues haoussa, yoruba et igbo.

Nous avons mené une expérience de référence pour la détection de la haine et du langage offensant dans les textes de médias sociaux en haoussa, yoruba et igbo.

## 2 REVUE DE LA LITTÉRATURE

La croissance exponentielle des données générées par les utilisateurs sur les médias sociaux a rendu l’approche manuelle de la modération de contenu inefficace. Le partage de contenu haineux et au caractère offensant est en hausse sur les médias sociaux en partie en raison de l'absence de définition claire de ce qui constitue de la haine ou un caractère offensant et de l'anonymat de l'utilisateur. Ces sites de réseaux sociaux (SNS) comme Facebook, YouTube et X (Twitter) ont tracé une ligne entre la parole offensante et la liberté d’expression ainsi que l’utilisation de différentes approches pour détecter et supprimer les contenus offensants et haineux. Cependant, ces mesures des SNS ne sont pas adéquates, surtout pour les langues peu dotées. Par conséquent, il existe un nombre remarquable d’études dans le milieu universitaire qui ont proposé des solutions pour la détection automatique de la haine dans les contenus des médias sociaux (Poletto et al., 2021; Fortuna & Nunes, 2018). La plupart de ces recherches portent sur des langues à ressources élevées, l’anglais prenant les devants (Swamy et al., 2019; Waseem & Hovy, 2016; Davidson et al., 2017). Récemment, il y a eu une augmentation significative de la recherche sur la détection du discours offensant et haineux dans les langues à faibles ressources comme l’arabe (Husain & Uzuner, 2021), l’Indonésie (Ibrohim & Budi, 2018) et l’Inde (Bohra et al., 2018). Certains auteurs ont traité le problème comme une tâche de classification binaire Risch et al. (2020); Pelicon et al. (2021); Mozafari et al. (2022), multi-classe Djandji et al. (2020); Plaza-del Arco et al. (2022) et multi-label Ibrohim & Budi (2019); Omar et al. (2021); Azzi & Zribi (2023). En termes d'approche, beaucoup ont expérimenté avec des algorithmes classiques d'apprentissage automatique (Pitenis et al., 2020; HaCohen-Kerner & Uzan, 2021; De Souza & Da Costa-Abreu, 2020; Swain et al., 2022), des modèles d'apprentissage profond (Wei et al., 2021; Roy et al., 2022; Mahibha et al., 2021) et les modèles de pointe transformeurs (Molero et al., 2023; Elmadany et al., 2020; Ranasinghe & Zampieri, 2021; Subramanian et al., 2022).

Ali et coll. (2021) ont utilisé une combinaison de mots-clés et de lexiques pour recueillir des tweets en ourdou. Les tweets ont été pré-traités et un corpus final de 16 000 tweets a été obtenu. Ils ont utilisé Support Vector Machine (SVM) et Multinomial Naive Bayes (MNB) pour classer les tweets comme offensifs ou non offensifs. Essefar et al. (2023) ont utilisé des algorithmes d’apprentissage automatique et d’apprentissage profond pour classer les commentaires des médias sociaux écrits en dialecte arabe marocain comme offensants ou non. Ils ont observé que les emojis sont principalement utilisés pour exprimer l'offense. Dans une étude connexe, Pookpanich & Siriborvornratanakul (2024) ont exploré la performance de cinq modèles de transformeur différents dans la tâche de détecter le langage offensant dans les commentaires sportifs thaïlandais. Les auteurs ont observé que les performances des modèles sont presque similaires avec XLM-ROBERTa surpassant le reste. Mazari & Kheddar (2023) ont développé un ensemble de données de 14150 commentaires en arabe algérien provenant de diverses plateformes de médias sociaux en ligne. Ils ont exploré les embeddings word2vec et FastText avec certains modèles classiques et d'apprentissage profond pour détecter les commentaires offensants, haineux et de cyberharcèlement et ont obtenu les meilleures performances avec une moyenne de plus de 75 % de score F1. Aliyu et al. (2022) ont créé un jeu de données en anglais, en haoussa et en pidgin nigérian pour la détection des discours de haine contre les bergers peuls au Nigeria. Le jeu de données comprend environ 6 000 tweets annotés manuellement. Ils ont utilisé les modèles pré-entraînés mBERT, XLM-T et AfriBERTa pour créer des modèles de référence et XLM-T a obtenu les meilleurs résultats avec un score F1 de 99,3 %. Une étude connexe a été menée par Ndabula et al. (2023), où ils ont recueilli des tweets en alternance codique en anglais, en haoussa, en yoruba, en igbo et en pidgin postés lors de la manifestation EndSARS et des élections générales de 2023. Ils ont utilisé des caractéristiques de sacs de mots et de tf-idf avec une machine à vecteurs de support (SVM) et une forêt d'arbres décisionnels (RF) pour classer les tweets comme positifs (haineux) ou négatifs (non haineux). Le SVM a obtenu le meilleur score F1 de 93,57 %.

## 3 MÉTHODOLOGIE

Cette section discute de la méthode de collecte, d'annotation et d'analyses exploratoires des données des tweets.

## 3.1 SOURCE DES DONNÉES

Différents auteurs ont utilisé différentes sources de données pour la collecte de données. Une étude de Jahan & Oussalah (2023) a montré que Twitter est la source de données la plus utilisée pour les tâches de détection de discours offensants et haineux. Cela a été attribué à la grande quantité de données publiques disponibles sur Twitter et à son accès gratuit. Au Nigeria, Twitter est devenu l'une des plateformes de médias sociaux les plus utilisées où les personnes de différentes cultures, religions et affiliations politiques interagissent. D'où notre choix de Twitter comme source de données.

## 3.2 STRATÉGIE DE RECHERCHE

Nous avons utilisé l'approche par mots-clés pour rechercher des tweets dans les trois langues. Les mots-clés offensifs et haineux ont été collectés par crowdsourcing et validés par des experts linguistiques. Les requêtes ont été développées à l'aide des mots-clés et l'API académique Twitter a été utilisée pour collecter 20 000 tweets par langue. Les approches par mots-clés sont utilisées pour augmenter les chances de collecter des tweets offensants et haineux (Warner & Hirschberg, 2012 ; Davidson et al., 2017). Tous les tweets collectés étaient dans les langues originales, c'est-à-dire que nous avons collecté des tweets écrits en haoussa, yoruba et igbo.

## 3.3 PRÉTRAITEMENT ET ANNOTATION

Les tweets ont été pré-traités en supprimant les doublons et les tweets qui sont écrits dans d'autres langues ou inintelligibles. Nous avons remplacé toutes les mentions de noms d'utilisateur par "@USER", les emails par "@email" et les urls par "@URL". Trois locuteurs natifs par langue ont été employés et formés pour la tâche d'annotation. Nous avons rédigé une ligne directrice d’annotation similaire à celle de Sigurbergsson & Derczynski (2019) avec quelques modifications. La tâche d'annotation consiste en deux niveaux différents :

Niveau 1 : Catégorie de tweet À ce niveau, chaque tweet est étiqueté comme offensant, haineux, indéterminé ou normal. Un tweet est offensant s'il contient une forme quelconque de mauvais langage envers un individu ou un groupe. Un tweet est étiqueté comme haineux s'il est offensant et basé sur des caractéristiques comme la religion, la race, etc. Un tweet est considéré comme indéterminé s'il est entièrement dans une autre langue ou s'il est inintelligible. Un tweet est étiqueté normal s'il est intelligible et n'utilise aucun mauvais langage.

Niveau 2 : Identification de la cible de la haine Les tweets marqués comme haineux sont annotés pour identifier la cible de la haine. Ces cibles comprennent : religion, appartenance ethnique, sexe, handicap, politique, autres. Si un annoteur sélectionne la catégorie "autres", il/elle sera invité(e) à écrire la catégorie dans une boîte de saisie.

Après le premier tour de l'entraînement, les annotateurs se sont vu attribuer un ensemble de 100 tweets chacun à annoter et l'accord inter-annotateurs (IAA) a été calculé en utilisant le kappa de Fleiss (Fleiss, 1971). Nous avons accepté un IAA de 60% et plus. Lorsque le score IAA est inférieur à notre seuil, les annoteurs ont été réentraînés et ont reçu un autre ensemble d'échantillons d'entraînement à annoter. Ce processus a été répété jusqu'à ce que les annoteurs obtiennent un IAA supérieur à 60.

Une analyse rapide des échantillons annotés manuellement montre que la plupart des tweets ont été étiquetés comme normaux dans toutes les langues. Nous avons donc effectué une autre sélection de pré-annotation où nous avons échantillonné quelques tweets potentiellement nuisibles avant l'annotation principale. Cela a été fait pour augmenter la possibilité d'avoir plus de classes offensives et haineuses. Nos jeux de données finaux, après avoir supprimé les tweets étiquetés comme 'Indéterminé', contenaient un total de 6476, 4926 et 2974 tweets pour les langues haoussa, yoruba et igbo respectivement. Chacun de ces ensembles de données a été expérimenté indépendamment. Le tableau 1 montre la répartition des classes d'ensembles de données par langue.

## 3.4 MÉTHODES

## 3.4.1 PRÉPARATION DES DONNÉES ET RÉPARTITION ENTRAÎNEMENT/TEST

Dans notre étude, nous nous sommes concentrés sur l'analyse des jeux de données de tweets dans trois grandes langues nigérianes : haoussa, igbo et yoruba. Nous avons adopté une approche systématique pour gérer ces ensembles de données spécifiques à la langue. Une classe d'ensemble de données personnalisée a été développée, adaptée aux caractéristiques uniques du texte de chaque langue. Cette classe gérait les exigences spécifiques de prétraitement, telles que la normalisation du texte et la manipulation de constructions de langage uniques, assurant une extraction de caractéristiques et un plongement efficaces.

Pour chaque ensemble de données linguistiques, nous avons mis en œuvre une répartition entraînement/test de 80/20. Cela signifie que 80 % des tweets ont été utilisés pour l'entraînement de nos modèles, tandis que les 20 % restants ont constitué les ensembles de test. Cette division a permis une évaluation complète des performances des modèles sur des données non vues, reflétant leur applicabilité dans le monde réel.

## 3.4.2 MODÈLES ET EXTRACTION DE CARACTÉRISTIQUES

Nous avons entraîné quatre modèles distincts, chacun obtenu à partir du dépôt de modèles Huggingface, Huggingface model repository : connu pour sa vaste collection de modèles avancés de TAL. Les modèles utilisés étaient :

1. XLM-Roberta-Base : A servi de référence pour la comparaison. Il a fourni une large compréhension du contexte multilingue.

2. BERT-Base-Multilingual-Cased : Choisi pour ses capacités améliorées de compréhension du contexte linguistique, offrant une compréhension plus nuancée des nuances multilingues.

3. Morit/XLM-T-Full-XNLI : Sélectionné pour son contexte linguistique élargi, ayant été entraîné pour la détection de discours de haine en dehors de nos langues cibles.

4. Davlan/Naija-Twitter-Sentiment-Afriberta-Large : Originellement entraîné sur le sentiment des tweets nigérians, nous avons affiné ce modèle pour qu'il se concentre spécifiquement sur la classification des paroles offensantes dans nos langues cibles.

Chaque modèle, principalement basé sur un encodeur et semblable à l'architecture BERT, a subi un processus de réglage fin sur nos ensembles de données spécifiques. Cela impliquait d'adapter les connaissances préexistantes de ces modèles pré-entraînés aux contextes linguistiques des tweets en haoussa, en igbo et en yoruba.

Le processus d'extraction des caractéristiques a été considérablement amélioré par l'utilisation des classes AutoModel et AutoTokenizer de Huggingface. AutoModel s'adaptait dynamiquement à l'architecture de chaque modèle choisi, tandis qu'AutoTokenizer assurait une tokenisation et un encodage précis et cohérents des données de texte multilingues. Cela a été particulièrement crucial compte tenu des particularités linguistiques de nos langues cibles.

Tableau 1: Répartition des étiquettes des ensembles de données

p05-01.png

Tableau 2 : Résultats des modèles avec scores d'exactitude

p05-02.png

## 3.4.3 ÉVALUATION ET ANALYSE

La performance de chaque modèle a été évaluée sur les ensembles de test séparés pour les tweets en haoussa, igbo et yoruba. La métrique principale pour l'évaluation était l'exactitude du modèle, qui a fourni des informations cruciales sur l'efficacité de chaque modèle à classer correctement les tweets spécifiques à la langue. Cette évaluation exhaustive nous a permis de déterminer les forces relatives et les domaines d’amélioration de notre approche de classification multilingue. Le tableau 2 montre les modèles et l'exactitude obtenue sur les ensembles de test. Le modèle morit/XLM-T-full-xnli a obtenu le résultat le plus élevé de 0,85 et 0,90 pour les langues yoruba et igbo. Le modèle Devlan/Naija-Twitter-Sentiment-Afriberta-Large a obtenu des résultats compétitifs avec 0,85 pour le haoussa, le yoruba et 0,88 pour la langue igbo. En moyenne, ce modèle donne la meilleure exactitude sur les trois jeux de données. Cela peut être dû au fait que notre source de données est également Twitter. Les deux autres modèles ont également obtenu des scores d'exactitude raisonnables. Cela montre l'adaptabilité de ces modèles pour détecter les commentaires offensants dans les langues africaines.

## 4 CONCLUSIONS ET TRAVAUX FUTURS

Cet article présente des ensembles de données pour la détection de langage offensant dans les trois principales langues nigérianes. Nous avons utilisé une approche de crowd-sourcing pour recueillir des mots-clés qui ont été utilisés pour recueillir des tweets dans ces langues. Nous avons élaboré des lignes directrices qui ont été utilisées pour annoter manuellement ces données en quatre classes : offensif, haine, normal et indéterminé. La classe indéterminée a été abandonnée et les ensembles de données finaux contiennent trois classes. En utilisant des modèles de langage pré-entraînés, nous avons développé des références pour chacune des langues évaluées et leurs performances en utilisant des scores d'exactitude. Certains de ces modèles ont obtenu de très bons résultats sur les trois langues tandis que d'autres ont mieux performé sur une seule langue. Ceux-ci ont montré l'importance de la prise en compte de la diversité linguistique dans la création et l'évaluation de modèles multilingues. En tant que travail futur, nous avons l'intention d'annoter plus de commentaires de YouTube et Instagram pour avoir des ensembles de données plus importants et également pour détecter les catégories et les cibles de tweets offensants et haineux.

## REMERCIEMENTS

Nous exprimons notre profonde gratitude à Data Science Africa (DSA) pour leur aide financière significative au cours de cette recherche. Leur dévouement à la promotion de la science des données, surtout en Afrique, a grandement amélioré les réalisations de nos efforts. Nous avons hâte de collaborer davantage avec DSA pour continuer à explorer plus de solutions à nos problèmes locaux.

## Notes

1 https://www.statista.com/statistics/1325514/number-of-potential-twitter-advertising-audience-in-nigeria/

## RÉFÉRENCES

Muhammad Z Ali, Sahar Rauf, Kashif Javed, Sarmad Hussain, et al. Improving hate speech detection of urdu tweets using sentiment analysis. IEEE Access, 9:84296–84305, 2021.

Saminu Mohammad Aliyu, Gregory Maksha Wajiga, Muhammad Murtala, Shamsuddeen Hassan Muhammad, Idris Abdulmumin, and Ibrahim Said Ahmad. Herdphobia: A dataset for hate speech against fulani in nigeria. arXiv preprint arXiv:2211.15262, 2022.

Natalie Alkiviadou. Hate speech on social media networks: towards a regulatory framework? Information & Communications Technology Law, 28(1):19–35, 2019.

Fatimah Alkomah and Xiaogang Ma. A literature review of textual hate speech detection methods and datasets. Information, 13(6):273, 2022.

Safa Alsafari, Samira Sadaoui, and Malek Mouhoub. Hate and offensive speech detection on arabic social media. Online Social Networks and Media, 19:100096, 2020.

Salma Abid Azzi and Chiraz Ben Othmane Zribi. A new classifier chain method of bert models for multi-label classification of arabic abusive language on social media. Procedia Computer Science, 225:476–485, 2023.

Francesco Barbieri, Luis Espinosa Anke, and Jose Camacho-Collados. Xlm-t: Multilingual language models in twitter for sentiment analysis and beyond. arXiv preprint arXiv:2104.12250, 2021.

Michał Bilewicz and Wiktor Soral. Hate speech epidemic. the dynamic effects of derogatory language on intergroup relations and political radicalization. Political Psychology, 41:3–33, 2020.

Aditya Bohra, Deepanshu Vijay, Vinay Singh, Syed Sarfaraz Akhtar, and Manish Shrivastava. A dataset of hindi-english code-mixed social media text for hate speech detection. In Proceedings of the second workshop on computational modeling of people's opinions, personality, and emotions in social media, pp. 36–41, 2018.

Alan Burns. History of Nigeria, volume 30. Taylor & Francis, 2023.

Tommaso Caselli, Valerio Basile, Jelena Mitrović, and Michael Granitzer. Hatebert: Retraining bert for abusive language detection in english. arXiv preprint arXiv:2010.12472, 2020.

Naganna Chetty and Sreejith Alathur. Hate speech review in the context of online social networks. Aggression and violent behavior, 40:108–118, 2018.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. Unsupervised cross-lingual representation learning at scale. arXiv preprint arXiv:1911.02116, 2019.

Thomas Davidson, Dana Warmsley, Michael Macy, and Ingmar Weber. Automated hate speech detection and the problem of offensive language. In Proceedings of the international AAAI conference on web and social media, volume 11, pp. 512–515, 2017.

Ona De Gibert, Naiara Perez, Aitor García-Pablos, and Montse Cuadros. Hate speech dataset from a white supremacy forum. arXiv preprint arXiv:1809.04444, 2018.

Gabriel Araújo De Souza and Márjory Da Costa-Abreu. Automatic offensive language detection from twitter data using machine learning and feature selection of metadata. In 2020 international joint conference on neural networks (IJCNN), pp. 1–6. IEEE, 2020.

Wubetu Barud Demilie and Ayodeji Olalekan Salau. Detection of fake news and hate speech for ethiopian languages: a systematic review of the approaches. Journal of big Data, 9(1):66, 2022.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805, 2018.

María José Díaz-Torres, Paulina Alejandra Morán-Méndez, Luis Villasenor-Pineda, Manuel Montes, Juan Aguilera, and Luis Meneses-Lerín. Automatic detection of offensive language in social media: Defining linguistic criteria to build a mexican spanish dataset. In Proceedings of the Second Workshop on Trolling, Aggression and Cyberbullying, pp. 132–136, 2020.

Marc Djandji, Fady Baly, Wissam Antoun, and Hazem Hajj. Multi-task learning using arabert for offensive language detection. In Proceedings of the 4th Workshop on Open-Source Arabic Corpora and Processing Tools, with a Shared Task on Offensive Language Detection, pp. 97–101, 2020.

Wyatt Dorris, Ruijia Hu, Nishant Vishwamitra, Feng Luo, and Matthew Costello. Towards automatic detection and explanation of hate speech and offensive language. In Proceedings of the sixth international workshop on security and privacy analytics, pp. 23–29, 2020.

AbdelRahim Elmadany, Chiyu Zhang, Muhammad Abdul-Mageed, and Azadeh Hashemi. Leveraging affective bidirectional transformers for offensive language detection. arXiv preprint arXiv:2006.01266, 2020.

Kabil Essefar, Hassan Ait Baha, Abdelkader El Mahdaouy, Abdellah El Mekki, and Ismail Berrada. Omcd: Offensive moroccan comments dataset. Language Resources and Evaluation, pp. 1–21, 2023.

Brillian Fieri and Derwin Suhartono. Offensive language detection using soft voting ensemble model. In MENDEL, volume 29, pp. 1–6, 2023.

Joseph L Fleiss. Measuring nominal scale agreement among many raters. Psychological bulletin, 76(5):378, 1971.

Paula Fortuna and Sérgio Nunes. A survey on automatic detection of hate speech in text. ACM Computing Surveys (CSUR), 51(4):1–30, 2018.

Yaakov HaCohen-Kerner and Moshe Uzan. Detecting offensive language in english, hindi, and marathi using classical supervised machine learning methods and word/char n-grams. In Forum for Information Retrieval Evaluation (Working Notes)(FIRE), CEUR-WS. org, 2021.

Fatemah Husain and Ozlem Uzuner. A survey of offensive language detection for the arabic language. ACM Transactions on Asian and Low-Resource Language Information Processing (TALLIP), 20(1):1–44, 2021.

Muhammad Okky Ibrohim and Indra Budi. A dataset and preliminaries study for abusive language detection in indonesian social media. Procedia Computer Science, 135:222–229, 2018.

Muhammad Okky Ibrohim and Indra Budi. Multi-label hate speech and abusive language detection in indonesian twitter. In Proceedings of the third workshop on abusive language online, pp. 46–57, 2019.

Md Saroar Jahan and Mourad Oussalah. A systematic review of hate speech automatic detection using natural language processing. Neurocomputing, pp. 126232, 2023.

Sean MacAvaney, Hao-Ren Yao, Eugene Yang, Katina Russell, Nazli Goharian, and Ophir Frieder. Hate speech detection: Challenges and solutions. PloS one, 14(8):e0221152, 2019.

C Jerin Mahibha, Sampath Kayalvizhi, Durairaj Thenmozhi, and Sundar Arunima. Offensive language identification using machine learning and deep learning techniques. 2021.

Binny Mathew, Punyajoy Saha, Seid Muhie Yimam, Chris Biemann, Pawan Goyal, and Animesh Mukherjee. Hatexplain: A benchmark dataset for explainable hate speech detection. In Proceedings of the AAAI conference on artificial intelligence, volume 35, pp. 14867–14875, 2021.

Ahmed Cherif Mazari and Hamza Kheddar. Deep learning-based analysis of algerian dialect dataset targeted hate speech, offensive language and cyberbullying. International Journal of Computing and Digital Systems, 2023.

José María Molero, Jorge Pérez-Martín, Alvaro Rodrigo, and Anselmo Peñas. Offensive language detection in spanish social media: Testing from bag-of-words to transformers models. IEEE Access, 2023.

Ioannis Mollas, Zoe Chrysopoulou, Stamatis Karlos, and Grigorios Tsoumakas. Ethos: a multi-label hate speech detection dataset. Complex & Intelligent Systems, 8(6):4663–4678, 2022.

Marzieh Mozafari, Reza Farahbakhsh, and Noel Crespi. Cross-lingual few-shot hate speech and offensive language detection using meta learning. IEEE Access, 10:14880–14896, 2022.

Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Idris Abdulmumin, Bello Shehu Bello, Monojit Choudhury, Chris Chinenye Emezue, Anuoluwapo Aremu, Saheed Abdul, and Pavel Brazdil. Naijasenti: A nigerian twitter sentiment corpus for multilingual sentiment analysis. arXiv preprint arXiv:2201.08277, 2022.

Joseph Nda Ndabula, Oyenike Mary Olanrewaju, and Faith O Echobu. Detection of hate speech code mix involving english and other nigerian languages. Journal of Information Systems and Informatics, 5(4):1416–1431, 2023.

Ahmed Omar, Tarek M Mahmoud, Tarek Abd-El-Hafeez, and Ahmed Mahfouz. Multi-label arabic text classification in online social networks. Information Systems, 100:101785, 2021.

George Orekan. Language policy and educational development in africa: The case of nigeria. Scottish Languages Review, 21:17–26, 2010.

Umaru A Pate and Adamkolo Mohammed Ibrahim. Fake news, hate speech and nigeria's struggle for democratic consolidation: A conceptual review. Handbook of research on politics in the computer age, pp. 89–112, 2020.

Prachi Patil, Sakshi Raul, Dhanisha Raut, and Tatwadashi Nagarhalli. Hate speech detection using deep learning and text analysis. In 2023 7th International Conference on Intelligent Computing and Control Systems (ICICCS), pp. 322–330. IEEE, 2023.

Andraž Pelicon, Ravi Shekhar, Blaž Škrlj, Matthew Purver, and Senja Pollak. Investigating cross-lingual training for offensive language detection. PeerJ Computer Science, 7:e559, 2021.

Zeses Pitenis, Marcos Zampieri, and Tharindu Ranasinghe. Offensive language identification in greek. arXiv preprint arXiv:2003.07459, 2020.

Flor Miriam Plaza-del Arco, M Dolores Molina-González, L Alfonso Ureña-López, and María-Teresa Martín-Valdivia. Integrating implicit and explicit linguistic phenomena via multi-task learning for offensive language detection. Knowledge-Based Systems, 258:109965, 2022.

Fabio Poletto, Valerio Basile, Manuela Sanguinetti, Cristina Bosco, and Viviana Patti. Resources and benchmark corpora for hate speech detection: a systematic review. Language Resources and Evaluation, 55:477–523, 2021.

Peerat Pookpanich and Thitirat Siriborvornratanakul. Offensive language and hate speech detection using deep learning in football news live streaming chat on youtube in thailand. Social Network Analysis and Mining, 14(1):18, 2024.

Tharindu Ranasinghe and Marcos Zampieri. An evaluation of multilingual offensive language identification methods for the languages of india. Information, 12(8):306, 2021.

Julian Risch, Robin Ruff, and Ralf Krestel. Offensive language detection explained. In Proceedings of the second workshop on trolling, aggression and cyberbullying, pp. 137–143, 2020.

Pradeep Kumar Roy, Snehaan Bhawal, and Chinnaudayar Navaneethakrishnan Subalalitha. Hate speech and offensive language detection in dravidian languages using deep ensemble framework. Computer Speech & Language, 75:101386, 2022.

Koustuv Saha, Eshwar Chandrasekharan, and Munmun De Choudhury. Prevalence and psychological effects of hateful speech in online college communities. In Proceedings of the 10th ACM conference on web science, pp. 255–264, 2019.

Philipp J Schneider and Marian-Andrei Rizoiu. The effectiveness of moderating harmful online content. Proceedings of the National Academy of Sciences, 120(34):e2307360120, 2023.

Gudbjartur Ingi Sigurbergsson and Leon Derczynski. Offensive language and hate speech detection for danish. arXiv preprint arXiv:1908.04531, 2019.

Malliga Subramanian, Rahul Ponnusamy, Sean Benhur, Kogilavani Shanmugavadivel, Adhithiya Ganesan, Deepti Ravi, Gowtham Krishnan Shanmugasundaram, Ruba Priyadharshini, and Bharathi Raja Chakravarthi. Offensive language detection in tamil youtube comments by adapters and cross-domain knowledge transfer. Computer Speech & Language, 76:101404, 2022.

Manswini Swain, Manish Biswal, Priya Raj, Abhinav Kumar, and Debahuti Mishra. Hate and offensive language identification from social media: A machine learning approach. In Electronic Systems and Intelligent Computing: Proceedings of ESIC 2021, pp. 335–342. Springer, 2022.

Steve Durairaj Swamy, Anupam Jamatia, and Björn Gambäck. Studying generalisability across abusive language detection datasets. In Proceedings of the 23rd conference on computational natural language learning (CoNLL), pp. 940–950, 2019.

William Warner and Julia Hirschberg. Detecting hate speech on the world wide web. In Proceedings of the second workshop on language in social media, pp. 19–26, 2012.

Zeerak Waseem and Dirk Hovy. Hateful symbols or hateful people? predictive features for hate speech detection on twitter. In Proceedings of the NAACL student research workshop, pp. 88–93, 2016.

Bencheng Wei, Jason Li, Ajay Gupta, Hafiza Umair, Atsu Vovor, and Natalie Durzynski. Offensive language and hate speech detection with deep learning and transfer learning. arXiv preprint arXiv:2108.03305, 2021.
