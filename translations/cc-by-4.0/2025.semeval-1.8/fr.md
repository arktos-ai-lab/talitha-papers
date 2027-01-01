> Machine translation (fr) of "Domain_adaptation at SemEval-2025 Task 11: Adversarial Domain Adaptation for Text-based Emotion Recognition" by Mikhail Lepekhin, Serge Sharoff, https://aclanthology.org/2025.semeval-1.8/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Domain_adaptation à SemEval-2025 Tâche 11 : Adaptation de domaine adverse pour la reconnaissance d'émotions basée sur le texte

Mikhail Lepekhin, Serge Sharoff

**Affiliations**  
Mikhail Lepekhin  
Serge Sharoff  
MIPT / Moscow  
University of Leeds / UK  
  


## Résumé

Nous rapportons notre participation à la tâche partagée SemEval-2025 sur la classification des émotions et décrivons nos solutions utilisant des modèles basés sur BERT et leurs modifications. Nous participons aux pistes A et B. Nous appliquons et comparons le modèle XLM-RoBERTa de base, l'adaptation de domaine adverse (ADA) sur le XLM-RoBERTa avec la longueur du texte comme caractéristique adverse. Comme base de référence simple, nous utilisons également une régression logistique basée sur les caractéristiques tf-idf. Nous montrons que l'utilisation d'ADA augmente le score macro f1 dans les langues à faibles ressources et dans les textes plus courts. En outre, nous décrivons notre approche de la piste A où nous utilisons ADA avec la langue du texte comme facteur de confusion. Nous montrons que pour certaines langues cela aide à améliorer le score f1. Dans toutes les pistes, nous travaillons avec les langues suivantes : russe, amharique, arabe algérien, allemand, anglais, espagnol, haoussa, portugais brésilien, roumain, ukrainien.

## 1 Introduction

La classification de textes non thématiques inclut une large gamme de tâches visant à prédire une propriété de texte qui n'est pas directement connectée à un sujet de texte. Par exemple, prédire un style de texte, la politesse, le niveau de difficulté, l'âge ou la langue maternelle de son auteur, etc. Il est appliqué dans de nombreux domaines tels que la recherche d'informations, l'enseignement des langues ou la recherche linguistique. (Devlin et al., 2018) ont introduit BERT – (Bidirectional Encoder Representations from Transformers), un modèle de représentation du langage efficace basé sur l'architecture Transformer (Vaswani et al., 2017). Il obtient des résultats de pointe pour diverses tâches de NLP, y compris la classification de texte. XLM-RoBERTa (Conneau et al., 2019) est une variante améliorée de BERT. Il a une architecture similaire mais utilise un corpus plus grand et plus diversifié en termes de genres basé sur Common Crawl (au lieu de Wikipédia pour le BERT multilingue). Par conséquent, nous choisissons XLM-RoBERTa comme classificateur pour les expériences de notre recherche.

L'un des problèmes les plus importants dans la classification des textes est les changements de distribution, tels que les changements thématiques, les changements dans la longueur du texte, ou la distribution des langues. Par exemple, (Petrenz et Webber, 2010) montrent l'effet des changements thématiques pour la classification des genres. Si un sujet est plus fréquent dans le corpus d'entraînement pour une classe cible donnée, alors un classificateur tend à prédire la classe cible par les mots-clés du sujet. Cela provoque de nombreuses erreurs irraisonnables en classification de textes.

L'un des algorithmes qui pourrait être utile pour atténuer les décalages thématiques est l'adaptation de domaine adverse (ADA) (Ganin et al., 2016). Il utilise une perte adverse pour rendre les caractéristiques de classification moins dépendantes du domaine des données d'entraînement. Il suppose l'entraînement d'un extracteur de caractéristiques, d'un discriminateur de domaine et d'un classificateur cible. L'extracteur de caractéristiques et le classifieur cible sont entraînés pour atteindre une exactitude élevée pour la classification de la classe cible et en même temps tromper le discriminateur de domaine pour rendre impossible la différenciation de deux domaines. En revanche, le discriminateur de domaine a pour but de classer correctement le domaine textuel.

Il y a eu beaucoup de recherches sur la classification des émotions basée sur le texte ces dernières années. Certaines d'entre elles utilisent des approches ML classiques. Par exemple, (Liu et al., 2023) ajustent le classifieur K-Nearest Neighbors multi-étiquettes (MLkNN) pour permettre des corrections itératives de la classification d'émotions multi-étiquettes.

Dans cette étude, nous rapportons notre participation à la tâche 11 de SemEval 2025 (Muhammad et al., 2025b). Nous entraînons le modèle XLM-RoBERTa de base et essayons d'améliorer ses performances avec l'ajout de l'adaptation de domaine adverse (Ganin et al., 2016).

## 2 Travaux connexes

La classification de texte non thématique n'est pas une tâche nouvelle. Par exemple, de nombreuses tentatives sont apparues pour construire un classificateur précis des genres basé sur diverses architectures allant de la discrimination linéaire (Karlgren et Cutting, 1994) aux SVM (Sharoff et al., 2010) et aux réseaux de neurones récurrents (Kunilovskaya et Sharoff, 2019).

p02-01.png

Tableau 1 : Pistes A et C. Pourcentage d'exemples positifs pour chaque émotion dans les données d'entraînement

La plupart des résultats de l'état de l'art dans le domaine du TALN ont été obtenus avec des architectures basées sur des transformateurs. (Sun et al., 2019a) donnent des conseils importants sur la manière d'appliquer l'architecture BERT à la tâche de classification de textes. Nous utilisons les valeurs recommandées du taux d'apprentissage et du nombre d'époques dans notre étude.

La tâche de classification des émotions est également bien connue et largement étudiée. Par exemple, dans (Rasouli et Kiani, 2023), les auteurs appliquent une approche d'apprentissage par transfert basée sur BERT pour obtenir une haute exactitude sur les courts textes persans. Cependant, leur étude n'inclut pas l'utilisation et l'analyse des méthodes adverses contrairement à la nôtre.

(Zou et al., 2021) modifient l'Adaptation de Domaine Adverse (ADA) et présentent une nouvelle approche pour l'adaptation de domaine. Les méthodes sont appliquées et comparées sur les tâches d'analyse des sentiments et de réponse binaire oui-non. Bien que leurs résultats surpassent les autres techniques comparées dans leur étude, les auteurs travaillent principalement avec des textes beaucoup plus longs que ceux de notre étude. En ce qui concerne la brièveté des textes fournis dans la tâche partagée SemEval 2025 11, il n'est pas garanti que les nouvelles méthodes soient capables de surpasser significativement les plus simples.

## 3 Analyse des données

Avant de réaliser des expériences, nous examinons les données fournies pour mentionner certains motifs qui pourraient être utiles pour construire des classifieurs robustes.

Toutes les données que nous utilisons dans notre étude sont fournies par les organisateurs de la tâche partagée 11 de SemEval 2025 (Muhammad et al., 2025a). Les données de développement et de test contiennent une large gamme de langues, y compris les langues rares. Par exemple, on y trouve les langues éthiopiennes (amharique, oromo, somali et tigrigna) (Belay et al., 2025).

p02-02.png

Tableau 2 : Piste B. Distribution de l’intensité de chaque émotion dans les données d’entraînement

p02-03.png

Tableau 3 : Piste A. Nombre de mots par texte, par langue : moyenne, médiane (ou 50e percentile), 25e et 75e percentiles.

Le tableau 1 représente la distribution des émotions dans les ensembles de données d'entraînement pour toutes les langues. On peut voir que le jeu de données d'entraînement est épars car il contient moins de 20 % d'exemples positifs pour la plupart des paires (langue, émotion). De plus, le tableau 1 montre que les langues sont assez différentes en termes des émotions fournies pour elles dans le jeu de données d'entraînement.

Le tableau 2 montre que la répartition des catégories dans les données d'entraînement pour la piste B est encore plus éparse que celle pour les pistes A et C.

Dans le tableau 3, nous comparons les langues en termes de distribution de la longueur. On peut voir que la longueur du texte dépend de manière cruciale de la langue dont il provient. En outre, on peut conclure que les textes dans les ensembles de données d'entraînement et de test sont assez courts et contiennent rarement plus de 1 à 3 phrases. Cela pose un défi supplémentaire de créer un classificateur fiable basé sur du texte.

Le tableau 3 montre que les distributions des longueurs pour l'entraînement et le test diffèrent de manière statistiquement notable. Nous effectuons un test t et obtenons que pour l'espagnol cette différence est statistiquement significative. De plus, les langues diffèrent en termes de distribution des longueurs. Cela pourrait potentiellement forcer les classifieurs à apprendre des relations fallacieuses entre la longueur du texte et l'étiquette d'émotion.

## 4 Expériences

## 4.1 Méthodologie

La méthode ADA appartient à l'adaptation de domaine non supervisée (Ramponi et Plank, 2020). Elle montre des performances prometteuses dans de nombreuses tâches de TAL ces dernières années (Ganin et al., 2016).

Il se compose généralement d'un extracteur de caractéristiques partagé f = G<sub>f</sub> (x), d'un prédicteur d'étiquettes y = G<sub>y</sub>(x) et d'un discriminateur de domaine d = G<sub>d</sub>(x). En plus du processus d'apprentissage standard à supervision complète dans le domaine source, un jeu minimax est conçu entre l'extracteur de caractéristiques f et le discriminateur de domaine d. Le discriminateur de domaine d vise à distinguer l'étiquette de domaine entre la source et la cible, tandis que l'extracteur de caractéristiques f est entraîné pour tromper le discriminateur de caractéristiques d. Ce processus d'entraînement antagoniste peut être formulé comme

p03-01.png

où L<sub>y</sub> est la perte d'entropie croisée pour la classification de l'étiquette cible (dans notre étude, il s'agit du sexe de l'auteur du texte). L<sub>f</sub> est la perte de l'extracteur de caractéristiques. Elle désigne l'entropie croisée de la classification de la source de texte. L<sub>y</sub> et L<sub>f</sub> sont tous deux calculés et optimisés avec le gel des poids du discriminateur de domaine. L<sub>d</sub> est semblable à L<sub>f</sub>. Cependant, lorsqu'il est calculé et optimisé, les poids de l'extracteur de caractéristiques et du prédicteur d'étiquettes sont gelés.

Dans notre étude, nous utilisons des discriminateurs et des extracteurs de caractéristiques simples constitués de couches linéaires uniques avec une activation.

## 4.2 Description

Nous entraînons 3 classifieurs : la régression logistique, XLM-RoBERTa, XLM-RoBERTa avec adaptation de domaine adverse (ADA). Toutes les expériences ont été réalisées sur Google Colab.

Nous utilisons XLM-RoBERTa avec la configuration de base (12 couches, taille cachée de 768, 12 têtes, 125M paramètres, xlm-roberta-base dans HuggingFace) comme référence pour toutes les expériences. Dans toutes nos expériences, nous entraînons les modèles XLM-RoBERTa pendant 3 époques avec un taux d'apprentissage=10<sup>−5</sup>, puisque ces valeurs sont proposées dans (Sun et al., 2019b).

La régression logistique est utilisée comme base de référence simple. Nous l'entraînons sur les caractéristiques tf-idf correspondant aux 1-3 grammes. Nous prenons les 16000 n-grammes les plus pertinents selon les statistiques du chi2 (sklearn.feature_selection.SelectKBest).

p03-02.png

Tableau 4 : Piste A. Le score macro f1 du XLM-R, XLM-R + ADA sur les ensembles de données de développement et de test

p03-03.png

Tableau 5 : Piste B. Le score macro f1 du XLM-R sur les ensembles de données de développement et de test

Puisque les ensembles de données d'entraînement sont petits pour chaque langue, nous entraînons chaque modèle sur toutes les langues disponibles dans l'ensemble de données d'entraînement simultanément.

De plus, étant donné la rareté des données, nous faisons un suréchantillonnage pour chaque classifieur de régression logistique que nous entraînons. Le suréchantillonnage n'est pas une solution parfaite. Cependant, la régression logistique a tendance à se dégrader en un classifieur prédisant constamment zéro sans elle. De plus, nous entraînons une régression logistique séparée pour chaque émotion.

## 4.3 Résultats

Le tableau 4 montre les résultats de nos expériences. Nous pouvons voir que pour la plupart des grandes langues (anglais, russe, chinois, ukrainien, allemand, espagnol, portugais), XLM-R sans adaptation de domaine obtient un score macro f1 plus élevé. Cependant, la technique d'adaptation de domaine adverse avec la longueur du texte comme facteur de confusion permet d'obtenir de bien meilleures métriques pour les petites langues. Par exemple, cela peut être observé pour l'amharique et le haoussa.

p04-01.png

Figure 1: Dépendance du score macro f1 du XLM-RoBERTa de base et du XLM-RoBERTa avec ADA sur la longueur du texte.

Après la date limite officielle pour le concours, nous essayons également d'utiliser la langue comme un facteur de confusion. Notre intuition est que cela aide à rendre le processus d'entraînement plus indépendant de la langue. Le tableau 4 montre que cette approche réussit à battre le modèle XLM-RoBERTa de base sur la plupart des langues pour lesquelles les données d'entraînement sont disponibles. Pour la piste B du tableau 5, nous appliquons un modèle XLM-RoBERTa de base et une régression logistique basée sur les caractéristiques tf-idf. Nous montrons que la régression logistique fonctionne mieux sur la plupart des langues du jeu de données de développement, tandis que XLM-RoBERTa atteint un score f1 plus élevé pour la plupart des langues du jeu de données de test. Nous supposons que cela est causé par une sorte de changement de distribution entre les ensembles de données de développement et de test.

De plus, l'approche antagoniste montre une augmentation significative du score f1 macro sur les textes de longueur inférieure, comme le montre la Figure 1. Cela montre l'utilisabilité de l'approche adverse et sa robustesse en cas de changements de distribution de longueur.

## 5 Conclusions et recherches futures

Nous montrons que:

L'utilisation de la perte adverse améliore significativement le score macro F1 pour les langues peu dotées

2. La perte adverse aide à améliorer le score f1 sur les textes de longueur inférieure.

3. Les métriques pour la régression logistique sont comparables à celles des modèles XLM-RoBERTa.

Les méthodes adverses pourraient potentiellement aider à obtenir une meilleure qualité dans une large gamme de tâches et à lutter contre divers décalages de distribution, y compris la classification des émotions. Cependant, afin d'exploiter pleinement la capacité des méthodes adverses, il serait utile d'utiliser des modèles avec un nombre plus élevé de paramètres. Par exemple, les meilleurs résultats dans la compétition SemEval-2025 Task11 (Muhammad et coll., 2025b) ont été obtenus en utilisant des LLM. Cependant, en raison des ressources informatiques limitées, nous n'avons pas eu l'occasion d'affiner les grands modèles de langage en utilisant les méthodes antagonistes.

Par conséquent, il y a encore place à l'amélioration. À l'avenir, l'utilisation d'ADA en conjonction avec de grands modèles de langage pourrait permettre d'obtenir des classificateurs beaucoup plus précis et fiables. En outre, il pourrait être utile d'essayer des méthodes d'adaptation de domaine plus modernes et compétitives, telles que l'adaptation de domaine adverse basée sur l'énergie (EADA).

## Références

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Chaudhary Vishrav, Guillaume Wenzek, Edouard Grave Francisco Guzman´, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. arXiv, arXiv: 1911.02116.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805.

Yaroslav Ganin, Evgeniya Ustinova, Hana Ajakan, Pascal Germain, Hugo Larochelle, François Laviolette, Mario Marchand, and Victor Lempitsky. 2016. Domain-adversarial training of neural networks. Journal of Machine Learning Research 17 (2016) 1-35.

Jussi Karlgren and Douglass Cutting. 1994. Recognizing text genres with simple metrics using discriminant analysis. In COLING '94: Proc. of the 15th. International Conference on Computational Linguistics, pages 1071 – 1075, Kyoto, Japan.

Maria Kunilovskaya and Serge Sharoff. 2019. Building functionally similar corpus resources for translation studies. In Proc RANLP, Varna.

Xuan Liu, Tianyi Shi, Guohui Zhou, and Mingzhe Liu. 2023. Emotion classification for short texts: an improved multi-label method. Humanities and Social Sciences Communications.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Philipp Petrenz and Bonnie Webber. 2010. Stable classification of text genres. Computational Linguistics, 34(4):285–293.

Alan Ramponi and Barbara Plank. 2020. Neural unsupervised domain adaptation in nlp—a survey. Coling.

Mahdi Rasouli and Vahid Kiani. 2023. Investigating shallow and deep learning techniques for emotion classification in short persian texts. Journal of AI and Data Mining.

Serge Sharoff, Zhili Wu, and Katja Markert. 2010. The Web library of Babel: evaluating genre collections. In Proc Seventh Language Resources and Evaluation Conference, LREC, Malta.

Chi Sun, Xipeng Qiu, Yige Xu, and Xuanjing Huang. 2019a. How to fine-tune BERT for text classification? arXiv preprint arXiv:1905.05583.

Chi Sun, Xipeng Qiu, Yige Xu, and Xuanjing Huang. 2019b. How to fine-tune bert for text classification? arXiv preprint arXiv:1905.05583.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. arXiv preprint arXiv:1706.03762.

Han Zou, Jianfei Yang, and Xiaojian Wu. 2021. Unsupervised energy-based adversarial domain adaptation for cross-domain text classification. ACL 2021.
