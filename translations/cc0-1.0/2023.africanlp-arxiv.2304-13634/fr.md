> Machine translation (fr) of "HausaNLP at SemEval-2023 Task 12: Leveraging African Low Resource TweetData for Sentiment Analysis" by Saheed Abdullahi Salahudeen, Falalu Ibrahim Lawan, Ahmad Mustapha Wali, Amina Abubakar Imam, Aliyu Rabiu Shuaibu, Aliyu Yusuf, Nur Bala Rabiu, Musa Bello, Shamsuddeen Umaru Adamu, Saminu Mohammad Aliyu, Murja Sani Gadanya, Sanah Abdullahi Muaz, Mahmoud Said Ahmad, Abdulkadir Abdullahi, Abdulmalik Yusuf Jamoh, https://arxiv.org/abs/2304.13634, licensed Creative Commons CC0 1.0 Universal (Public Domain Dedication) (https://creativecommons.org/publicdomain/zero/1.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## HausaNLP à SemEval-2023 Tâche 12 : Exploitation des données de tweets africains peu dotés pour l'analyse de sentiments

Saheed Abdullahi Salahudeen, Falalu Ibrahim Lawan, Ahmad Mustapha Wali, Amina Abubakar Imam, Aliyu Rabiu Shuaibu, Aliyu Yusuf, Nur Bala Rabiu, Musa Bello, Shamsuddeen Umaru Adamu, Saminu Mohammad Aliyu, Murja Sani Gadanya, Sanah Abdullahi Muaz, Mahmoud Said Ahmad, Abdulkadir Abdullahi, Abdulmalik Yusuf Jamoh

**Affiliations**  
Saheed Abdullahi Salahudeen1, Falalu Ibrahim Lawan1, Ahmad Mustapha Wali2,  
Amina Abubakar Imam3, Aliyu Rabiu Shuaibu4, Aliyu Yusuf5, Nur Bala Rabiu6,  
Musa Bello1, Shamsuddeen Umaru Adamu1, Saminu Mohammad Aliyu6,  
Murja Sani Gadanya6, Sanah Abdullahi Muaz6, Mahmoud Said Ahmad,  
Abdulkadir Abdullahi7, Abdulmalik Yusuf Jamoh8  
∀HausaNLP, 1Kaduna State University, 2University of Bucharest, 3University of Abuja,  
4Nile University, 5Universiti Teknologi PETRONAS, 6Bayero University Kano,  
7Shehu Shagari College of Education, 8Ahmadu Bello University, Zaria  


## Résumé

Nous présentons les résultats de SemEval-2023 Tâche 12, une tâche partagée sur l'analyse de sentiments pour les langues africaines peu dotées en ressources utilisant un jeu de données Twitter. La tâche comportait trois sous-tâches ; la sous-tâche A est une classification de sentiment monolingue avec 12 pistes qui sont toutes des langues monolingues, la sous-tâche B est une classification de sentiment multilingue utilisant les pistes de la sous-tâche A et la sous-tâche C est une classification de sentiment zero-shot. Nous présentons les résultats de la sous-tâche A, de la sous-tâche B et de la sous-tâche C. Nous publions également le code sur github. Notre objectif est de tirer parti des données de tweet de langues peu dotées en utilisant les modèles préentraînés Afro-xlmr-large, AfriBERTa-Large, Bert-base-arabic-camelbert-da-sentiment (Arabic-camelbert), BERT multilingue (mBERT) et BERT pour l'analyse de sentiments de 14 langues africaines. Les jeux de données pour ces sous-tâches consistent en des jeux de données Twitter multi-classes de référence étiquetées de ces langues. Nos résultats démontrent que le modèle Afro-xlmr-large a mieux performé par rapport aux autres modèles dans la plupart des jeux de données linguistiques. De même, les langues nigérianes : le haoussa, l'igbo et le yoruba ont obtenu de meilleures performances par rapport aux autres langues et cela peut être attribué au volume plus élevé de données présentes dans ces langues.

## 1 Introduction

Les médias sociaux offrent une plateforme d'opinions sur des contenus de données sur de nombreux sujets d'intérêt, tels que les avis sur les produits, les retours sur les achats ou les services, les intérêts politiques, etc., qui sont dynamiquement créés par les utilisateurs dans différentes langues. L'analyse des sentiments dans de nombreuses langues est nécessaire en raison de la nécessité d'une classification efficace de ces contenus. Cependant, la majorité des recherches sur l'analyse de sentiments a été menée dans des langues bien dotées (Jha et al., 2016 ; Vilares et al., 2016 ; Heikal et al., 2018 ; Elhadad et al., 2019 ; Abdullahi et al., 2021 ; Carvalho et Plastino, 2021) tandis que plusieurs langues africaines peu dotées reçoivent peu d'attention dans les applications de traitement automatique des langues (TAL) en raison de l'insuffisance de données publiquement disponibles. Bien que, récemment, certains efforts considérables aient été faits pour le développement de l'analyse des sentiments pour certaines langues africaines à ressources limitées (Devlin et al., 2018; Yimam et al., 2020; Ogueji et al., 2021; Abubakar et al., 2021; Muhammad et al., 2022), néanmoins, l'analyse des sentiments pour les langues africaines à ressources limitées reste un domaine de recherche sous-représenté.

La tâche partagée AfriSenti 12 (Muhammad et al., 2023b) vise à construire une analyse de sentiment pour 14 langues africaines à ressources limitées en utilisant un ensemble de données Twitter qui inclut le haoussa, le yoruba, l'igbo, le pidgin nigérian du Nigeria, l'amharique, le tigrigna et l'oromo d'Éthiopie, le swahili du Kenya et de la Tanzanie, le dialecte arabe algérien d'Algérie, le kinyarwanda du Rwanda, le twi du Ghana, le portugais du Mozambique et l'arabe marocain/darija du Maroc. La tâche comportait les sous-tâches suivantes : Sous-tâche A (Classification de sentiment monolingue) : Étant donné un document d'entraînement, analyser la classification de sentiment de 12 langues africaines individuelles. Sous-tâche B (Classification de sentiment multilingue) : Étant donné un document d'entraînement, analyser la classification de sentiment de plusieurs langues en utilisant les langues de la sous-tâche A. Sous-tâche C (Classification de sentiment zero-shot) : Étant donné uniquement les données d'évaluation, analyser la classification de sentiment de seulement deux langues africaines.

Dans cet article, nous démontrons notre approche pour répondre aux préoccupations soulevées dans la tâche 12 de SemEval ainsi qu'aux obstacles posés par les langues à faibles ressources (Muhammad et al., 2023a). Nous avons utilisé les modèles Bert, AfriBERTa_large et Afro-xlmr-large pour faciliter la classification des tweets en utilisant une approche monolingue, multilingue et zero-shot. Le reste du document est organisé comme suit. La section 2 présente les travaux connexes. La section 3 décrit l'approche proposée. L'expérimentation et l'évaluation sont discutées dans la section 4, tandis que la section 5 tire certaines conclusions et discute de certaines orientations pour les travaux futurs.

## 2 Travaux connexes

L'analyse des sentiments est le processus de génération de sentiments positifs ou négatifs à partir de données en utilisant des techniques informatiques, et dans une certaine mesure, est capable de prédire et de classer des humeurs telles que l'excitation, la colère et la tristesse (Fortin et Chaib-Draa, 2019). Le sentiment et l’émotion sont considérés comme étant liés (Akhtar et al., 2019). Par conséquent, le processus d’attribution de la polarité au texte et à l’émotion, entre autres, est devenu une tâche prédominante en TALN. (Moore et Barnes, 2020). Par conséquent, l'analyse de sentiments consiste à générer des opinions à partir d'une entrée donnée fournie par les utilisateurs (McCann et al., 2018), la tendance actuelle en TAL étant que l'analyse de sentiments est largement adoptée pour l'extraction d'opinions afin de collecter des informations sur les utilisateurs de différents domaines concernant un aspect particulier.

(Abubakar et al., 2021) les auteurs utilisent une approche d'apprentissage automatique pour combiner les caractéristiques de l'anglais et du haoussa afin de mesurer la performance de classification et créer un processus de classification de sentiment plus précis. (Yimam et al., 2020; Ogueji et al., 2021) ont démontré que l'entraînement est réalisable avec moins de 1 Go de texte pour construire un modèle de langage multilingue compétitif. Leurs résultats montrent que la technique "smalldata" qui utilise des langues similaires entre elles peut parfois être plus efficace que l'entraînement combiné sur de grands jeux de données avec des langues à ressources élevées.

Bien que l’analyse des sentiments ait été largement utilisée dans de nombreuses langues à ressources élevées comme l’anglais et le français, pour n’en citer que quelques-unes, peu d’attention est accordée aux langues africaines à faibles ressources. (Muhammad et al., 2022) ont présenté le premier vaste jeu de données de sentiment Twitter annoté par des humains pour les langues hausa, igbo, pidgin nigérian et yoruba — les quatre langues les plus parlées au Nigeria — composé d'environ 30 000 tweets annotés par langue (et 14 000 pour le pidgin nigérian) et d'une part considérable de tweets à code mixte. Pour ces langues à faibles ressources, ils ont suggéré des techniques de collecte, de filtrage, de traitement et d'étiquetage de texte qui nous permettent de construire des ensembles de données. Ils ont utilisé une variété de modèles pré-entraînés et de méthodes de transfert. Ils ont découvert que les méthodes les plus efficaces sont les modèles spécifiques à la langue et l'ajustement fin adaptatif à la langue.

## 3 Description de la tâche partagée

La tâche partagée AfriSenti-SemEval 12 est basée sur une collection d’ensembles de données Twitter dans 14 langues africaines pour la classification des sentiments. Les participants reçoivent un jeu de données d'entraînement et doivent effectuer une prédiction en utilisant une classification de sentiment multiclasse. Il se compose de trois sous-tâches : la classification monolingue des sentiments, la classification multilingue des sentiments et la classification zero-shot des sentiments. Dans cet article, nous nous concentrons sur l'ensemble des trois sous-tâches, avec un total de 14 langues.

## 3.1 Sous-tâche A : Classification monolingue des sentiments

Pour cette sous-tâche, nous avons utilisé une seule langue pour la classification de sentiment. À partir des données d’entraînement dans une langue cible, nous déterminons la polarité d’un tweet dans la langue cible (positive, négative ou neutre). Si un tweet véhicule à la fois un sentiment positif et négatif, le sentiment le plus fort doit être choisi. Cette sous-tâche se compose de 12 langues africaines : haoussa, yoruba, igbo, pidgin nigérian, amharique, arabe algérien, arabe marocain/darija, swahili, kinyarwanda, twi, portugais mozambicain, xitsonga (dialecte du Mozambique). Pour cette sous-tâche, l'ensemble de données est divisé en 70% d'entraînement et 30% de validation. Nous sélectionnons une langue individuelle, ajustons finement les modèles avec les données d'entraînement fournies, et réglons plusieurs hyperparamètres pour obtenir les performances optimales en utilisant uniquement 2 modèles : Afro-xlmr-large et Bert-base-arabic-camelbert-da-sentiment. Afro-xlmr-large est utilisé dans toutes les langues à l'exception du Darija et de l'arabe algérien et cela est dû au fait que le modèle Afro-xlmr-large n'a pas été entraîné en utilisant ces deux langues, donc, nous avons utilisé le Bert-base-arabic-camelbert-da-sentiment pour ces 2 langues.

## 3.2 Sous-tâche B : Classification multilingue des sentiments

Compte tenu des données d'entraînement combinées de la sous-tâche A (pistes 1 à 12), nous déterminons la polarité d'un tweet dans la langue cible (positive, négative ou neutre). Pour cette sous-tâche, l'ensemble de données multilingues est divisé en trois parties: 90% d'entraînement, 5% chacun pour la validation et l'ensemble de test. La division en trois parties permet une évaluation plus robuste du modèle, évite le surapprentissage et produit une meilleure estimation de la performance de généralisation du modèle. Nous n’avons implémenté qu’un seul modèle pour cette sous-tâche: Afroxlmr-large-ner-masakhaner-1.0-2.0 et cela parce que le modèle a été entraîné en utilisant presque toutes les langues africaines.

## 3.3 Sous-tâche C : Classification zero-shot

L'apprentissage zero-shot est un type d'apprentissage automatique qui permet à un modèle d'effectuer une tâche sur un nouveau point de données sans avoir été entraîné sur des points de données de cette classe. Comme indiqué dans la sous-tâche C, travailler avec des langues qui ont des ressources limitées. L'apprentissage zero-shot peut être utilisé pour classer le sentiment d'un texte dans deux langues africaines non étiquetées, le tigrigna et l'oromo. La mise en œuvre de l'apprentissage zero-shot pour l'analyse du sentiment consiste à utiliser un modèle de langage multilingue comme AfroXLM-R, qui a été pré-entraîné sur un large corpus de textes de plusieurs langues africaines. Le modèle linguistique pré-entraîné apprendrait à comprendre les modèles linguistiques sous-jacents dans les différentes langues et utiliserait ces connaissances pour classer le texte dans les 2 nouvelles langues.

Cependant, des limitations telles que la dépendance à la similarité linguistique et l'hypothèse que les représentations apprises peuvent être transférables d'une langue à l'autre pourraient entraîner une sous-performance en raison du fait que la langue cible peut être significativement différente des langues du corpus de pré-entraînement (Wang et Jiang, 2021).

## 3.4 Description de l'ensemble de données

AfriSenti est un ensemble de données Twitter pour l'analyse des sentiments des langues africaines. Le jeu de données utilisé pour la tâche partagée 12 d'AfriSenti-SemEval 2023 comprend 14 langues : haoussa, yoruba, igbo, pidgin nigérian, amharique, arabe algérien, arabe marocain / darija, swahili, kinyarwanda, twi, portugais mozambicain, setswana, isiZulu, tigrigna, xitsonga et oromo. Les jeux de données sont de référence (gold standard) avec des étiquettes multi-classes (positives, négatives et neutres). Chaque tweet est annoté par trois annotateurs suivant les directives d'annotation de (Mohammad, 2016) comme indiqué dans le tableau 1 et la figure 1. Le tableau 1 montre la distribution des ensembles de données de langues, des étiquettes de sentiment et des tailles.

## 4 Approche proposée

Dans cette section, nous décrivons notre approche proposée pour la tâche partagée de SemEval, c'est-à-dire l'exploitation de données de tweets peu dotées en ressources pour l'analyse de sentiments des langues africaines. Notre objectif est d'identifier la classification du sentiment des langues africaines à faibles ressources en utilisant les modèles AfriBERTa-large, BERT-base-multilingual-cased et Afro-xlmr-large. Nous avons également partagé le code sur github.

## 4.1 Description des modèles

## 4.1.1 Afro-xlmr-large

Afro-xlmr-large (Alabi et al., 2022) a été créé par l'adaptation de modélisation de langage masqué (MLM) du modèle XLM-R-large sur 17 langues africaines (afrikaans, amharique, haoussa, igbo, malgache, chichewa, oromo, pidgin nigérian, kinyarwanda, kirundi, shona, somali, sesotho, swahili, isiXhosa, yoruba et isiZulu), couvrant les principales familles de langues africaines et 3 langues à ressources abondantes (arabe, français et anglais). Afro-xlmr-large est utilisé pour faciliter la classification des sentiments des tweets dans les langues africaines à faibles ressources incluses dans la tâche partagée AfriSenti 12. La motivation derrière l'utilisation d'Afro-xlmr-large est qu'il s'agit d'un modèle multilingue adapté pour couvrir un large éventail de langues africaines, y compris celles à faibles ressources. Le modèle multilingue a été créé pour aider à surmonter le défi de l'insuffisance de données dans les langues à faibles ressources. Cependant, une faiblesse potentielle d'Afro-xlmr-large est qu'il peut ne pas fonctionner aussi bien dans les tâches d'analyse de sentiment pour les langues qui ne sont pas incluses dans le modèle et le modèle nécessite généralement de grandes quantités de ressources de calcul, ce qui est un facteur limitant.

## 4.1.2 BERT

Le modèle de langage Bert (Bidirectional Encoder Representations from Transformers) a été introduit par des chercheurs de Google en 2018 et est devenu une approche populaire et efficace dans les tâches de TAL telles que l'analyse de sentiments, la reconnaissance d'entités nommées et les systèmes de questions-réponses (Devlin et al., 2018). Bert a atteint des performances de l'état de l'art dans divers bancs d'essai, et son pré-entraînement sur de grands corpus de texte s'est avéré efficace pour capturer l'information contextuelle des mots. Cependant, une limitation de Bert est son coût computationnel et ses exigences en mémoire. L'architecture du modèle est complexe, et l'entraînement sur de grandes quantités de données peut être coûteux en calcul et prendre beaucoup de temps. Une autre limitation est sa vulnérabilité aux attaques adverses, où de petites perturbations dans le texte d'entrée peuvent entraîner des changements significatifs dans la prédiction de sortie. Bert s'est montré efficace pour saisir les nuances et les complexités de la langue, en particulier dans les langues à morphologie et syntaxe riches. (Inoue et al., 2021) ont utilisé des modèles basés sur Bert entraînés sur des données textuelles en arabe et ont atteint des performances de pointe sur les bancs d'essai d'analyse de sentiments en arabe. De même, Afro-XLMR-large (Alabi et al., 2022) et MasakhaNER-1.0/2.0 (Adelani et al., 2021) ont utilisé des modèles basés sur Bert pour la reconnaissance d'entités nommées et ont obtenu une grande exactitude sur des jeux de données de langues africaines. Nous expérimentons avec plusieurs modèles pré-entraînés basés sur BERT pour sélectionner de manière compétitive les meilleurs à travers les jeux de données :

p04-01.png

Tableau 1 : Distribution des tweets par langues. Montrant la distribution équilibrée de divers tweets à travers les 14 langues pour la Sous-tâche Monolingue A, la Sous-tâche Multilingue B et la Sous-tâche Zero Shot C.

p04-02.png

Figure 1 : Répartition des tweets entre les langues. Nous montrons la comparaison graphique des différents tweets dans les 12 langues pour la sous-tâche monolingue A

Bert-base-arabic-camelbert-da-sentiment : Bert-base-arabic-camelbert-da-sentiment (Inoue et al., 2021) est une collection de modèles BERT pré-entraînés sur des textes arabes avec différentes tailles et variantes. Arabic Sentiment Tweet Dataset (ASTD) (Nabil et al., 2015), un Arabic Speech-Act and Sentiment Corpus of Tweets (ArSAS) (Elmadany et al., 2018) et les jeux de données SemEval sont utilisés pour l'ajustement fin du modèle.

Afroxlmr-large-ner-masakhaner-1.0-2.0 : masakhane/afroxlmr-large-ner-masakhaner-1.0-2.0 (Adelani et al., 2021) est un modèle de reconnaissance d'entités nommées (NER) pour 21 langues africaines. Plus précisément, ce modèle est un modèle Davlan/afro-xlmr-large qui a été affiné sur une agrégation de jeux de données en langue africaine obtenus à partir de deux versions de jeux de données MasakhaNER, à savoir MasakhaNER 1.0 et MasakhaNER 2.0. Un avantage majeur de l'utilisation de ce modèle est qu'il a été entraîné sur une large gamme de langues africaines et a été affiné sur des jeux de données spécifiques à ces langues. Cela signifie qu'il est bien adapté pour analyser le sentiment dans les langues africaines, ce qui peut être difficile pour d'autres modèles car Bert est entraîné sur la langue arabe et Afroxmlr-large ne couvre pas 5 autres langues.

BERT multilingue (mBERT) : mBERT (Devlin et al., 2018) est une version multilingue de BERT pré-entraînée sur les 104 plus grands jeux de données linguistiques de Wikipédia. Il utilise la modélisation de langage masqué (MLM).

AfriBERTa-Large : L’AfriBERTa-Large (Ogueji et al., 2021) est entraîné sur mBERT en utilisant 11 langues africaines, à savoir, Afaan Oromoo (également appelé Oromo), amharique, gahuza (une langue mixte contenant le kinyarwanda et le kirundi), hausa, igbo, pidgin nigérian, somali, swahili, tigrinya et yorùbá. Il surpasse mBERT et XLM-R sur plusieurs langues et est très compétitif dans l'ensemble.

p05-01.png

Tableau 2 : Ensemble d'hyperparamètres des sous-tâches

Le tableau 3 présente les résultats des grands modèles de langage (LLMs) utilisant la métrique Weighted F1. Des expériences approfondies ont été menées avant de sélectionner le meilleur modèle à travers les jeux de données et les sous-tâches. Afro-XLMR-Large A obtenu les meilleures performances dans la plupart des langues. Également remarquable est la performance de Bert-base-arabic-camelbert-da-sentiment dans les ensembles de données basés sur l'arabe.

## 5 Expérimentation et Évaluation

Cette section décrit les paramètres expérimentaux et d'évaluation de notre approche proposée pour la tâche 12 de SemEval-2023.

## 5.1 Paramètres expérimentaux

Les 3 sous-tâches utilisent des tailles d'entraînement et de test différentes. Nous effectuons le réglage fin des modèles avec les données d'entraînement fournies et réglons plusieurs hyperparamètres pour obtenir les performances optimales comme indiqué dans le tableau 2. La sous-tâche C utilise les mêmes hyperparamètres que la sous-tâche A.

Toutes les sous-tâches seront évaluées en utilisant la métrique d'évaluation standard du F1 pondéré.

## 6 Résultats et discussion

Le tableau 3 représente la performance des 14 langues africaines évaluées par la métrique F1 pondérée.

Pour la sous-tâche monolingue, la meilleure performance de l'ensemble de données parmi les modèles pré-entraînés est la langue Hausa avec une moyenne de 74,50%, suivie de l'Igbo et du Yoruba avec 71,32% et 64,55% respectivement. En termes de performance du modèle, chacun des modèles pré-entraînés a obtenu les meilleurs résultats dans au moins un des jeux de données monolingues. Cependant, Afro-xlmr-Large a obtenu le meilleur classement en termes de performances dans 7 jeux de données monolingues, suivi de AfriBERTa-Large et Arabic-Camelbert avec 3 et 2 meilleures performances respectivement. BERT et mBERT ont les moins bonnes performances avec 1 chacune.

p06-01.png

Tableau 3 : Performance de classification de sentiment pour les trois sous-tâches. Sous-tâche A - Monolingue, Sous-tâche B - Multilingue et Sous-tâche C - Zero Shot. *La version Afroxlmr-large-ner-masakhaner-1.0-2.0 d'Afroxlmr est utilisée pour le jeu de données multilingue. **Bert-base-arabic-camelbert-da-sentiment

Il convient de noter que le modèle pré-entraîné Arabic-Camelbert a obtenu les meilleures performances en darija et en arabe marocain en raison du fait qu'il a été initialement entraîné dans des ensembles de données arabes. De même pour Afro-xlmr-Large et AfriBERTa-Large qui ont été largement entraînés sur plusieurs jeux de données afro-centriques.

Pour la sous-tâche multilingue, Afro-xlmr-Large a également obtenu les meilleurs résultats. C'est très attendu puisque l'ensemble de données est composé des 12 langues de la sous-tâche monolingue. La performance impressionnante de 69,50% est également attribuée au grand volume de données. La performance d'AfriBERTa-Large était également impressionnante avec 69,30 %, soit une différence de seulement 0,20 %. Cette performance montre qu'il existe un potentiel pour construire un modèle interlingue pour un système de TAL plus avancé.

Pour la sous-tâche zero-shot, avec deux jeux de données, AfriBERTa-Large et Afro-xlmr-Large se partagent les premières places, chacun arrivant en tête sur 1 des pistes. AfriBERTa-Large a dominé la piste zero-shot du tigrigna avec une performance impressionnante de 62,50%. Alors que Afro-xlmr-Large revendique encore une autre excellente performance sur la piste de jeu de données Oromo avec 46,20% comme le meilleur score.

Enfin, en moyenne des performances sur les trois sous-tâches, Afro-xlmr-Large est arrivé en tête avec un score global de 62,26 %. Il a été suivi par AfriBERTa-Large avec 60,53%. mBERT, Arabic-CamelBERT et BERT viennent loin troisième avec 59.53.00%, quatrième avec 56.35% et cinquième avec 53.12% respectivement.

## 6.1 Étude d'ablation

Nous réalisons en outre une étude d'ablation pour attribuer la raison de la performance à travers les jeux de données et les sous-tâches. Pour les monolingues, la langue Xitsonga a obtenu le moins bon rendement avec un F1 pondéré de 50,3 %. Alors que Hausa a réalisé le meilleur des meilleures performances avec 81,00%.

Comme indiqué dans le tableau 1, la langue Xitsonga a un plus petit volume de données de seulement 804 taille d'entraînement et donc les performances inférieures. Alors que Hausa a 14172 et a obtenu une performance supérieure sur les cinq modèles pré-entraînés. Par conséquent, nous sommes d'avis qu'il existe une corrélation entre la performance et le volume de données pour une langue donnée. Il y a de meilleures performances lorsqu'elles sont implémentées dans des langues avec des ensembles de données plus grands que dans des ensembles de données plus petits.

## 7 Conclusion et travaux futurs

Dans cet article, nous avons présenté notre description de système pour la tâche partagée SemEval sur l'analyse des sentiments pour les langues africaines à ressources limitées en utilisant le jeu de données Twitter. La tâche se compose de trois sous-tâches : monolingue, multilingue et zero-shot. Plusieurs LLM pré-entraînés ont été utilisés pour l'ajustement fin. Afro-xlmr-large a obtenu les meilleures performances relatives dans les trois sous-tâches, arrivant en tête dans 9 cas sur 15. AfriBERTa est arrivé en tête dans 4, tandis que Bert-base-arabic-camelbert-da-sentiment a obtenu les meilleures performances dans les ensembles de données arabes du darija et de l'arabe algérien. BERT et mBERT ont également réussi à remporter 1 tâche chacun. Les résultats expérimentaux ont démontré que les langues nigérianes: Hausa, Igbo et Yoruba ont obtenu de meilleures performances par rapport aux autres langues en raison du volume plus élevé de données présentes dans les langues. Nos résultats indiquent que l'apprentissage profond est efficace dans la classification des sentiments dans la langue africaine avec les bonnes données, le bon modèle et le bon entraînement. Pour les travaux futurs, il est recommandé d'incorporer d'autres sources de données telles que les critiques de films ou les articles de presse pour la généralisation. Nous recommandons également un ajustement fin pour des langues individuelles spécifiques afin d'incorporer des caractéristiques linguistiques propres à chaque langue, telles que des expressions idiomatiques ou des expressions familières.

## Remerciements

Nous tenons à remercier le soutien de HausaNLP Management pour nous avoir fourni la version Google Colab GPU Premium.

## Notes

1 https://github.com/afrisenti-semeval

2 https://github.com/ahmadmwali/SemEval-AfriSenti

## Références

Saheed Salahudeen Abdullahi, Sun Yiming, Shamsuddeen Hassan Muhammad, Abdulrasheed Mustapha, Ahmad Muhammad Aminu, Abdulkadir Abdullahi, Musa Bello, and Saminu Mohammad Aliyu. 2021. Deep sequence models for text classification tasks. In 2021 International Conference on Electrical, Communication, and Computer Engineering (ICECCE), pages 1–6. IEEE.

Amina Imam Abubakar, Abubakar Roko, Aminu Muhammad Bui, and Ibrahim Saidu. 2021. An enhanced feature acquisition for sentiment analysis of english and hausa tweets. International Journal of Advanced Computer Science and Applications, 12(9).

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021. MasakhaNER: Named Entity Recognition for African Languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

Md Shad Akhtar, Dushyant Singh Chauhan, Deepanway Ghosal, Soujanya Poria, Asif Ekbal, and Pushpak Bhattacharyya. 2019. Multi-task learning for multi-modal emotion recognition and sentiment analysis. arXiv preprint arXiv:1905.05812.

Jesujoba O Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to african languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349.

Jonnathan Carvalho and Alexandre Plastino. 2021. On the evaluation and combination of state-of-the-art features in twitter sentiment analysis. Artificial Intelligence Review, 54:1887–1936.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805.

Mohamed K Elhadad, Kin Fun Li, and Fayez Gebali. 2019. Sentiment analysis of arabic and english tweets. In Web, Artificial Intelligence and Network Applications: Proceedings of the Workshops of the 33rd International Conference on Advanced Information Networking and Applications (WAINA-2019) 33, pages 334–348. Springer.

A Elmadany, Hamdy Mubarak, and Walid Magdy. 2018. Arsas: An arabic speech-act and sentiment corpus of tweets. OSACT, 3:20.

Mathieu Pagé Fortin and Brahim Chaib-Draa. 2019. Multimodal sentiment analysis: A multitask learning approach. In ICPRAM, pages 368–376.

Maha Heikal, Marwan Torki, and Nagwa El-Makky. 2018. Sentiment analysis of arabic tweets using deep learning. Procedia Computer Science, 142:114–122.

Go Inoue, Bashar Alhafni, Nurpeiis Baimukan, Houda Bouamor, and Nizar Habash. 2021. The interplay of variant, size, and task type in arabic pre-trained language models. arXiv preprint arXiv:2103.06678.

Vandana Jha, GR Shreedevi, P Deepa Shenoy, and KR Venugopal. 2016. Generating multilingual subjectivity resources using english language. Int. J. Comput. Appl, 152(9):41–47.

Bryan McCann, Nitish Shirish Keskar, Caiming Xiong, and Richard Socher. 2018. The natural language decathlon: Multitask learning as question answering. arXiv preprint arXiv:1806.08730.

Saif Mohammad. 2016. A practical guide to sentiment annotation: Challenges and solutions. In Proceedings of the 7th workshop on computational approaches to subjectivity, sentiment and social media analysis, pages 174–179.

Andrew Moore and Jeremy Barnes. 2020. Multitask learning of negation and speculation for targeted sentiment classification. arXiv preprint arXiv:2010.08318.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Steven Arthur. 2023a. AfriSenti: A Twitter Sentiment Analysis Benchmark for African Languages.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Nedjma Ousidhoum, Abinew Ali Ayele, Saif M. Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023b. SemEval-2023 Task 12: Sentiment Analysis for African Languages (AfriSenti-SemEval). In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023). Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Sebastian Ruder, Ibrahim Sa'id Ahmad, Idris Abdulmumin, Bello Shehu Bello, Monojit Choudhury, Chris Chinenye Emezue, Saheed Salahudeen Abdullahi, Anuoluwapo Aremu, Alípio Jorge, and Pavel Brazdil. 2022. NaijaSenti: A Nigerian Twitter sentiment corpus for multilingual sentiment analysis. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 590–602, Marseille, France. European Language Resources Association.

Mahmoud Nabil, Mohamed Aly, and Amir Atiya. 2015. Astd: Arabic sentiment tweets dataset. In Proceedings of the 2015 conference on empirical methods in natural language processing, pages 2515–2519.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126.

David Vilares, Miguel A Alonso, and Carlos Gómez-Rodríguez. 2016. En-es-cs: An english-spanish code-switching twitter corpus for multilingual sentiment analysis. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 4149–4153.

Jinghua Wang and Jianmin Jiang. 2021. Learning across tasks for zero-shot domain adaptation from a single source domain. IEEE Transactions on Pattern Analysis and Machine Intelligence, 44(10):6264–6279.

Seid Muhie Yimam, Hizkiel Mitiku Alemayehu, Abinew Ayele, and Chris Biemann. 2020. Exploring amharic sentiment analysis from social media texts: Building annotation tools and classification models. In Proceedings of the 28th International Conference on Computational Linguistics, pages 1048–1060.
