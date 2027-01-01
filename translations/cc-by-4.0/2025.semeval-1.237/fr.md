> Machine translation (fr) of "NTA at SemEval-2025 Task 11: Enhanced Multilingual Textual Multi-label Emotion Detection via Integrated Augmentation Learning" by Nguyen Pham Hoang Le, An Nguyen Tran Khuong, Tram Nguyen Thi Ngoc, Thin Dang Van, https://aclanthology.org/2025.semeval-1.237/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## NTA à SemEval-2025 Tâche 11: Détection multilingue améliorée des émotions textuelles multi-étiquettes via l'apprentissage par augmentation intégrée

Nguyen Pham Hoang Le, An Nguyen Tran Khuong, Tram Nguyen Thi Ngoc, Thin Dang Van

**Affiliations**  
Nguyen Pham Hoang Le1,2, An Nguyen Tran Khuong1,2, Tram Nguyen Thi Ngoc1,2  
Thin Dang Van1,2  
1University of Information Technology, Ho Chi Minh City, Vietnam  
2Vietnam National University, Ho Chi Minh City, Vietnam  
, 

## Résumé

La détection des émotions dans le texte est cruciale pour diverses applications, mais les progrès, notamment dans les scénarios multi-étiquettes, sont souvent freinés par la rareté des données, en particulier pour les langues peu dotées comme l'emakhuwa et le tigrinya. Ce manque de données limite les performances et la généralisabilité du modèle. Pour répondre à cela, l'équipe NTA a développé un système pour la tâche 11 de SemEval-2025, exploitant des techniques d'augmentation de données : permutation, suppression, suréchantillonnage, insertion de synonymes axée sur l'émotion et remplacement de synonymes pour améliorer les modèles de référence pour la détection multilingue d'émotions multi-étiquettes textuelles. Notre système proposé a obtenu des scores macro F1 significativement plus élevés par rapport à la référence dans plusieurs langues, démontrant une approche robuste pour lutter contre la rareté des données. Cela a abouti à une 17e place au classement général privé, et de manière remarquable, nous avons obtenu le score le plus élevé et sommes devenus les gagnants en tigrinya, démontrant l'efficacité de notre approche dans un contexte peu doté.

## 1 Introduction

Les émotions sont influentes dans les interactions humaines car elles affectent la façon dont les gens se rapportent les uns aux autres, communiquent, prennent des décisions et même maintiennent la santé mentale. Être capable de remarquer et de comprendre les émotions exprimées dans la langue est particulièrement important pour le développement d'interfaces homme-machine adaptatives, de systèmes d'IA dotés d'intelligence émotionnelle et de soins de santé mentale ciblés en luttant contre la dépression. Bien qu'il y ait eu des progrès dans la reconnaissance des émotions, elle reste déficiente dans la plupart des langues comme l'anglais, qui domine le monde. Laisser de côté la majeure partie de la diversité ethnolinguistique du monde crée des lacunes qui ne peuvent pas être automatiquement comblées par la compréhension émotionnelle occidentale. La tâche 11 de SemEval 2025 « Bridging the Gap In Text-Based Emotion Detection » (Muhammad et al., 2025b) tente de résoudre ce problème en utilisant la reconnaissance multilingue des émotions pour 32 langues africaines, asiatiques et européennes telles que l'emakhuwa, l'amharique, le haoussa et le swahili. La tâche se concentre principalement sur la reconnaissance des émotions d'insight, c'est-à-dire l'émotion qu'un auditeur infère des mots du locuteur et prend en considération les interactions qui l'entourent. Les participants travaillent sur trois pistes. Piste A : Émotions multi-étiquettes, piste B : Intensité émotionnelle, piste C : Détection interlingue des émotions. Nous nous concentrons sur la piste A, Émotions multi-étiquettes. Nous identifions la ou les émotions dépeintes par le locuteur dans l'extrait de texte cible donné en utilisant des modèles transformeurs tels que DeBERTa, RoBERTa et mXLM-R, car ce sont des modèles puissants de différentes familles linguistiques. Pour atténuer le manque de données d'entraînement, nous mettons en œuvre des stratégies d'augmentation telles que le remplacement par des synonymes, la suppression de mots aléatoires et le suréchantillonnage pour les classes d'émotions minoritaires. Ces techniques améliorent les performances du modèle pour les langues dont les ressources sont moins disponibles. L'analyse montre des changements positifs dans les scores macro-F1, démontrant l'avantage des grands modèles de langage en combinaison avec des données avancées pour la détection interculturelle des émotions. Cela résout non seulement le problème de la diversité linguistique, mais améliore également la disponibilité des technologies sensibles aux émotions dans le monde entier.

## 2 Travaux connexes

La détection des émotions a évolué rapidement, portée par les modèles transformeurs (BERT, RoBERTa) qui capturent mieux le contexte que les anciens outils basés sur des lexiques ou des caractéristiques artisanales (Mohammad et Turney, 2013). Les efforts multilingues, comme XLM-R (Conneau et al., 2020), peinent avec les langues peu dotées – les langues africaines, par exemple, sont toujours à la traîne malgré des adaptations comme Afro-XLM-R (Alabi et al., 2022a). S'ajoutant au chaos, les tâches d'émotion multi-étiquettes nécessitent des modèles ajustés pour gérer les sentiments qui se chevauchent. La rareté des données reste un obstacle.

Alors que des méthodes comme EDA (Wei and Zou, 2019) échangent ou suppriment aléatoirement des mots, notre approche hybride combine un enrichissement sur mesure avec des ajustements de modèle, visant à préserver les particularités culturelles et linguistiques souvent perdues dans la traduction.

## 3 Description de la tâche partagée

La tâche 11 de SemEval-2025 se concentre sur la détection d’émotions par texte, en identifiant spécifiquement l’émotion perçue d’un locuteur sur la base d’un court extrait de texte. Elle comprend trois pistes, cependant, nous nous concentrons uniquement sur la Piste A : Détection d'émotions multi-étiquettes : Étant donné un extrait de texte cible, prédire l'émotion ou les émotions perçues du locuteur. Plus précisément, sélectionnez si chacune des émotions suivantes s'applique : joie, tristesse, peur, colère, surprise ou dégoût. En d'autres termes, étiquetez l'extrait de texte avec: joie (1) ou pas de joie (0), tristesse (1) ou pas de tristesse (0), colère (1) ou pas de colère (0), surprise (1) ou pas de surprise (0) et dégoût (1) ou pas de dégoût (0). Notez que pour certaines langues comme l'anglais, l'ensemble des émotions perçues comprend 5 émotions : joie, tristesse, peur, colère ou surprise et n'inclut pas le dégoût. Un jeu de données d'entraînement avec des étiquettes d'émotions de référence sera fourni pour cette piste. Le jeu de données pour cette tâche partagée (Muhammad et al., 2025a ; Belay et al., 2025) est tiré de cinq sources multilingues : des publications sur les médias sociaux, des récits personnels, des discours/paroles, des textes littéraires et des données d'actualité, y compris à la fois du contenu écrit par des humains et généré par des machines. Cette piste comprend 28 langues de différents pays d'Afrique, d'Asie et d'Europe, y compris : afrikaans (afr), arabe algérien (arq), amharique (amh), chinois (chn), emakhuwa (vmw), anglais (eng), allemand (deu), haoussa (hau), hindi (hin), igbo (ibo), kinyarwanda (kin), marathi (mar), arabe marocain (ary), pidgin nigérian (pcm), oromo (orm), portugais brésilien (ptbr), portugais mozambicain (ptmz), roumain (ron), russe (rus), somali (som), espagnol latino-américain (esp), sundanais (sun), swahili (swa), suédois (swe), tatar (tat), tigrinya (tir), ukrainien (ukr) et yoruba (yor).

## 4 Aperçu du système

L'architecture de notre système est illustrée à la figure 1. Le pipeline est divisé en cinq étapes principales: prétraitement, augmentation des données, réglage fin, schéma de vote et optimisation du seuil. La structure détaillée du pipeline est décrite dans les sous-sections ci-dessous.

## 4.1 Prétraitement

Le processus de préparation des données avant l'entraînement améliore les résultats du modèle en standardisant et en nettoyant les données d'entrée. Cette recherche implique l'exécution de la série suivante d'étapes de prétraitement :

1. Mise en minuscules : Le processus de normalisation du texte convertit chaque caractère en minuscules dans toutes les langues pour maintenir la cohérence et simplifier la complexité des données. Par exemple : The Brown Fox devient the brown fox. En convertissant tous les mots en minuscules, le modèle apprend à reconnaître les mots en fonction de leur signification plutôt que de leur casse.

2. Suppression des espaces blancs: Nous éliminons tous les espaces inutiles pour maintenir un espacement uniforme dans tout le texte. Le processus supprime les espaces blancs avant et arrière du texte et fusionne plusieurs espaces entre les mots en un seul espace. La suppression des espaces blancs excédentaires garantit un espacement constant dans tout le texte, ce qui empêche les variations indésirables, comme en témoigne la transformation de « Hello world! » en « Hello world! ».

3. Normalisation lexicale : dans le traitement de l'anglais, nous appliquons la normalisation lexicale comme une approche supplémentaire de prétraitement. Le processus convertit les variations de mots non standards en leurs formes standards. Le processus de normalisation lexicale étend les contractions anglaises standard à leurs formes complètes, de sorte que you'll devient you will, they're devient they are et can't se transforme en cannot. Le processus de conversion de texte remplace les termes d'argot et les codes abrégés par leurs équivalents complets en langue standard, comme transformer ASAP en As Soon As Possible.

## 4.2 Augmentation de données

Dans les tentatives d'entraîner des modèles puissants sur des langues aux ressources rares, nous rencontrons des problèmes de qualité générale des données du modèle et de paraphrase des émotions intégrées au contexte. Notre modèle intègre et généralise quatre techniques fondamentales: l'échange, la suppression, le sur-échantillonnage et la substitution de synonymes spécifiques aux émotions. De plus, notre modèle utilise une substitution de synonymes ciblée par phrase pour l'anglais. Nous expliquerons chaque technique et sa motivation en détail au fur et à mesure.

p03-01.png

Figure 1 : L'architecture du système de l'équipe NTA

## 4.2.1 Augmentation par permutation

Pour résoudre le problème de la dépendance excessive aux pièges à ordre de mots fixes, nous mettons en œuvre des permutations stochastiques, qui consistent en un positionnement aléatoire de deux mots dans une phrase. Cette technique aide le modèle à apprendre comment capturer le contenu émotionnel invariant, indépendamment de l'ordre des mots. Par exemple, la phrase « I love this beautiful place » peut être transformée en « I beautiful this love place », testant ainsi la capacité du modèle à discerner les indices émotionnels par rapport aux biais positionnels.

## 4.2.2 Augmentation par suppression

Dans la plupart des cas, les données textuelles du monde réel sont remplies de bruit ou d'informations manquantes. Afin de recréer de telles conditions, nous supprimons les groupes de mots dans les phrases qui contiennent plus de trois mots et c'est là que nous laissons le modèle étiqueter les émotions par lui-même. Un exemple serait « The weather is beautiful and sunny today » réduit à « The is beautiful and today, » et cela vérifie la capacité du modèle à classer correctement lorsque des mots importants sont absents.

## 4.2.3 Augmentation par suréchantillonnage

L'augmentation par suréchantillonnage est la façon dont nous traitons le déséquilibre de classe tout en motivant la reconnaissance conjointe des émotions en créant de nouveaux échantillons à partir de ceux existants. L'étiquette pour les échantillons générés est définie comme l'union des ensembles originaux d'émotions présentes. Par exemple, la combinaison de "This news makes me surprised" (surprise) et "What a wonderful day!" (joie) génère la phrase "This news makes me surprised. What a wonderful day!" avec une étiquette composite de surprise + joie. Cette technique améliore la capacité du modèle à gérer les émotions mélangées simultanément.

## 4.2.4 Insertion synonymique axée sur l'émotion

Pour amplifier la saillance émotionnelle, nous utilisons le lexique émotionnel NRC (Mohammad et Turney, 2013) pour injecter des synonymes spécifiques aux émotions dans les phrases. Pour un échantillon étiqueté colère contenant le mot "annoyed", nous insérons des termes tels que "furious" ou "enraged" du lexique. Cela enrichit la densité émotionnelle sans déformer le sentiment original, renforçant la compréhension du vocabulaire spécifique au domaine par le modèle.

## 4.2.5 Remplacement par des synonymes

Le processus de changement de synonyme effectué en anglais est en outre aidé par WordNet (Miller, 1994) permettant plus de remplacement tout en étant également lié par des vérifications de cohérence émotionnelle via le lexique NRC. Considérez, par exemple, "I felt ecstatic after the celebration." Ce texte est transformé en « I felt elated after the celebration. » La signification et l'intensité émotionnelle sont toutes deux conservées. Une telle technique ne peut être réalisée qu'en anglais en raison de la grande disponibilité de synonymes nuancés dans WordNet qui permettent une généralisation sans perdre d'exactitude dans les étiquettes. En conclusion, ces méthodes élargissent le corpus d'entraînement effectif, favorisent la robustesse face à la variation syntaxique, et aiguisent la sensibilité du modèle aux signaux émotionnels interlingues – des avantages critiques pour le traitement des langues peu dotées.

## 4.3 Modèles

Notre approche utilise DeBERTa-v3, XLNet et RoBERTa pour le traitement des données en anglais. Pour les langues non-anglaises, nous assemblons un ensemble de modèles multilingues: mBERT, mXLM-R (pour toutes les langues non-anglaises), et AfroXLMR-large (Alabi et al., 2022b) (pour les langues africaines). La sélection du modèle a privilégié la capacité de traiter diverses données linguistiques et de fournir des performances robustes dans une gamme de tâches linguistiques.

## 4.3.1 DeBERTa

DeBERTa (He et al., 2021) (Decoding-enhanced BERT with Disentangled Attention) est une opportunité de modèle qui améliore la prorogation BERT et RoBERTa. En outre, il utilise un mécanisme d'attention démêlée dans lequel le contenu et l'ajout de position sont effectués séparément. Ainsi, DeBERTa est supérieur car il a réussi à clarifier l'interaction entre la position et le contenu des tokens dans plusieurs tâches de TAL.

## 4.3.2 RoBERTa

RoBERTa (Robustly Optimized BERT Approach) affine l'architecture de BERT en s'entraînant plus largement sur un ensemble de données plus important et en supprimant le mécanisme de prédiction de la phrase suivante, en se concentrant uniquement sur des tâches de modélisation de langage plus robustes. Ce modèle s'est révélé efficace grâce à son approche d'entraînement optimisée et à son corpus d'entraînement plus grand.

## 4.3.3 XLNet

XLNet (Yang et al., 2020) intègre les principes de Transformer-XL dans une méthode de pré-entraînement autoregressive généralisée. Il surpasse BERT en apprenant sur toutes les permutations possibles des mots de la séquence d'entrée, capturant ainsi un contexte plus large et comprenant les dépendances étendues dans le texte.

## 4.3.4 Modèles multilingues

Pour les tâches impliquant des langues autres que l'anglais, nous exploitons la puissance des modèles multilingues:

mBERT (Pires et al., 2019) (Multilingual BERT) est pré-entraîné sur un large corpus comprenant du texte de 104 langues, ce qui soutient sa capacité à comprendre et à traiter efficacement plusieurs langues.

mXLM-R (XLM-RoBERTa) étend les capacités des modèles XLM en s'entraînant sur un jeu de données multilingue encore plus étendu, améliorant ainsi davantage son efficacité dans les contextes interlingues.

AfroXLMR-large a été créé par adaptation MLM du modèle XLM-R-large sur 17 langues africaines (afrikaans, amharique, haoussa, igbo, malgache, chichewa, oromo, pidgin nigérian, kinyarwanda, kirundi, shona, somali, sesotho, swahili, isiXhosa, yoruba, et isiZulu) couvrant les principales familles de langues africaines et 3 langues bien dotées (arabe, français, et anglais).

Ces modèles sont essentiels pour garantir que nos solutions de TAL soient non seulement efficaces, mais aussi universellement applicables à différents contextes linguistiques.

## 4.4 Modèle d'ensemble

Nous expérimentons avec deux méthodes d'ensemble:

Soft-Voting : Fait la moyenne des probabilités de prédiction de chaque modèle composant et sélectionne l'étiquette avec la probabilité moyenne la plus élevée comme sortie finale.

Hard-Voting : Choisit l'étiquette la plus fréquemment prédite par les modèles composants comme sortie finale, en appliquant une règle de vote majoritaire.

Nous utilisons le Hard-Voting pour l'anglais et les langues africaines et le Soft-Voting pour toutes les autres langues car le Hard-Voting nécessite au moins trois modèles.

## 4.5 Optimisation des seuils

Les logits de sortie des modèles sont convertis en probabilités en utilisant la fonction sigmoïde. Nous ajustons le seuil t pour la classification :

1. Parcourir les valeurs de seuil potentielles de 0,40 à 0,60.

2. Calculer la perte d'entropie croisée binaire pour chaque seuil sur l'ensemble de validation.

3. Sélectionnez le seuil t qui minimise la perte, optimisant l'exactitude prédictive du modèle.

Cette approche permet d'affiner les modèles pour obtenir des performances optimales dans divers ensembles de données et tâches linguistiques.

## 5 Configuration expérimentale

Données et pré-traitement: Dans nos expériences, nous utilisons le jeu de données d'entraînement fourni par les organisateurs. Nous mélangeons les données avec une graine aléatoire fixe (42) et les divisons en sous-ensembles d'entraînement et de validation dans un rapport de 80:20. Cela garantit une manière cohérente et reproductible d'évaluer la performance du modèle tout au long du processus de développement.

Paramètres de configuration : Nous avons implémenté nos modèles en utilisant l'API Trainer de la bibliothèque Hugging Face (Wolf et al., 2020) avec les réglages d'hyperparamètres suivants :

Taux d'apprentissage: 2e-5

Optimiseur : AdamW avec planificateur de taux d'apprentissage cosinus

Nombre d'époques : 20

Arrêt précoce : EarlyStoppingCallback avec une patience de 3

## 6 Résultats

Nous présentons nos résultats en deux sous-sections. La première sous-section compare les résultats avec et sans augmentation, et la seconde compare les résultats officiels et la référence SemEval.

## 6.1 Comparaison des résultats augmentés et non augmentés

La comparaison des résultats globaux augmentés et non augmentés est présentée dans le tableau 1 (pour les résultats détaillés dans chaque langue, voir l'annexe A). Les résultats augmentés obtiennent un meilleur score F1 dans 21 des 28 langues, et dans les résultats globaux, par rapport aux résultats non augmentés. Ces résultats prouvent que l'augmentation aide à améliorer les performances du système, surtout dans les langues peu dotées.

Tableau 1 : Comparaison des résultats globaux augmentés et non augmentés

p05-01.png

## 6.2 Comparaison des résultats officiels et de la référence SemEval

Les résultats officiels sont présentés dans le tableau 2. Notre système obtient de meilleurs résultats pour les langues suivantes : afr, amh, arq, chn, eng, hau, orm, som, sun, swe, tat, tir, vmw et yor, comparé à la référence SemEval. Malheureusement, pour les langues restantes, la performance de notre système n'a pas été aussi efficace. Nous avons réalisé que cette différence de performance est probablement due à la disponibilité des ressources. Pour les langues sous-dotées, notre apprentissage par augmentation a aidé le système à améliorer les performances, dépassant la référence, remarquablement, nous avons obtenu le score le plus élevé et sommes devenus les gagnants dans la langue tigrinya, démontrant l'efficacité de notre approche dans un contexte peu doté. Cependant, pour les langues riches en ressources, notre apprentissage par augmentation n'a pas amélioré de manière significative les performances, et les performances de notre modèle n'étaient pas aussi fortes que celles de la base de référence. Par conséquent, nos résultats étaient inférieurs aux résultats de référence.

Tableau 2 : Performance de notre système sur des ensembles de test privés

p05-02.png

## 7 Conclusion

Cette étude aborde la détection d'émotions multi-étiquettes dans des langues sous-dotées en utilisant une approche hybride qui combine une augmentation de données ciblée (normalisation lexicale, expansion de synonymes) avec des ensembles de modèles spécifiques à la langue. Le système a démontré des performances robustes, empêchant efficacement le biais des données et surpassant les références en général. Malgré ce succès, des améliorations sont encore nécessaires pour certaines langues. Les travaux futurs seront axés sur l'expérimentation de modèles et de techniques d'augmentation supplémentaires afin d'améliorer encore les performances.

## Remerciements

Cette recherche a été soutenue par le Fonds de soutien à la recherche scientifique du VNUHCM-Université des technologies de l'information.

## Références

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022a. Adapting pre-trained language models to african languages via multilingual adaptive fine-tuning. Preprint, arXiv:2204.06487.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022b. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Pengcheng He, Xiaodong Liu, Jianfeng Gao, and Weizhu Chen. 2021. Deberta: Decoding-enhanced bert with disentangled attention. Preprint, arXiv:2006.03654.

George A. Miller. 1994. WordNet: A lexical database for English. In Human Language Technology: Proceedings of a Workshop held at Plainsboro, New Jersey, March 8-11, 1994.

Saif M. Mohammad and Peter D. Turney. 2013. Crowdsourcing a word-emotion association lexicon. Preprint, arXiv:1308.6297.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Telmo Pires, Eva Schlinger, and Dan Garrette. 2019. How multilingual is multilingual BERT? In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4996–5001, Florence, Italy. Association for Computational Linguistics.

Jason Wei and Kai Zou. 2019. EDA: Easy data augmentation techniques for boosting performance on text classification tasks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 6382–6388, Hong Kong, China. Association for Computational Linguistics.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander Rush. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38–45, Online. Association for Computational Linguistics.

Zhilin Yang, Zihang Dai, Yiming Yang, Jaime Carbonell, Ruslan Salakhutdinov, and Quoc V. Le. 2020. Xlnet: Generalized autoregressive pretraining for language understanding. Preprint, arXiv:1906.08237.

## A Comparaison détaillée des résultats augmentés et non augmentés

Dans notre étude préliminaire, nous examinons la performance des approches non augmentées et augmentées dans chaque langue. Une comparaison détaillée des résultats augmentés et non augmentés pour chaque langue et des résultats globaux est présentée au tableau 3.

Tableau 3 : Comparaison détaillée des résultats augmentés et non augmentés

p07-01.png
