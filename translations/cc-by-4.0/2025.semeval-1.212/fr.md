> Machine translation (fr) of "CIC-IPN at SemEval-2025 Task 11: Transformer-Based Approach to Multi-Class Emotion Detection" by Tolulope Abiola, Olumide Ebenezer Ojo, Grigori Sidorov, Olga Kolesnikova, Hiram Calvo, https://aclanthology.org/2025.semeval-1.212/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## CIC-IPN à SemEval-2025 Tâche 11: Approche basée sur transformateur pour la détection d'émotions multi-classes

Tolulope Abiola, Olumide Ebenezer Ojo, Grigori Sidorov, Olga Kolesnikova, Hiram Calvo

**Affiliations**  
Abiola O.J.2, Abiola T.O.1, Ojo O.E.1, Kolesnikova O.1, Sidorov G.1, H. Calvo1,  
1Instituto Politécnico Nacional, Centro de Investigación en Computación, CDMX, Mexico.  
2Federal University Oye-Ekiti, Ekiti, Nigeria.  
Correspondence: 

## Résumé

Cet article présente une approche en plusieurs étapes pour la classification des émotions multi-étiquettes comme notre document de description du système pour la tâche A de l'atelier SEMEVAL-2025 en utilisant des modèles d'apprentissage automatique et d'apprentissage profond. Nous testons notre méthodologie sur des ensembles de données en anglais, en espagnol et en yoruba à faibles ressources, chaque ensemble de données étant étiqueté avec cinq catégories d’émotions: colère, peur, joie, tristesse et surprise. Notre prétraitement implique le nettoyage de texte et l'extraction de caractéristiques à l'aide de bigrammes et de TF-IDF. Nous utilisons la régression logistique pour la classification de référence et le réglage fin des modèles transformeurs, tels que BERT et XLM-RoBERTa, pour améliorer les performances. Les modèles basés sur Transformer ont surpassé le modèle de régression logistique, atteignant des scores micro-F1 de 0,7061, 0,7321 et 0,2825 pour l'anglais, l'espagnol et le yoruba, respectivement. Notamment, notre modèle Yoruba affiné a surpassé le modèle de référence des organisateurs de la tâche avec un score micro-F1 de 0,092, démontrant l'efficacité des modèles transformeurs dans le traitement des tâches de classification des émotions dans diverses langues.

## 1 Introduction

Les émotions jouent un rôle crucial dans la communication humaine, façonnant nos interactions, nos décisions et notre bien-être psychologique. Selon l'Oxford English Dictionary, l'émotion est définie comme "un sentiment fort découlant de ses circonstances, de son humeur ou de ses relations avec les autres." Dans les interactions sociales, les émotions sont fréquemment invoquées et aident les individus à naviguer dans des relations complexes et à donner un sens à leur environnement Hwang et Matsumoto, 2016. Dans le texte, les émotions peuvent être véhiculées explicitement ou implicitement à travers des schémas linguistiques, permettant aux auteurs de communiquer leurs états mentaux. Par conséquent, la classification des émotions – identifier et étiqueter les émotions intégrées dans le texte – est devenue un domaine de recherche clé dans le traitement du langage naturel (NLP), avec des applications dans divers domaines tels que le marketing, la santé et l’éducation.

Alors que l'analyse de sentiments se concentre sur la détermination du ton émotionnel global (positif, négatif ou neutre) d'un texte, la classification des émotions va plus loin en identifiant des émotions spécifiques telles que la colère, la joie, la peur ou la tristesse. Cette tâche est particulièrement difficile lorsque plusieurs émotions sont présentes simultanément dans un seul texte, un problème connu sous le nom de classification des émotions multi-étiquettes. Contrairement à la classification traditionnelle des émotions à étiquette unique, où une seule étiquette d'émotion est associée à un énoncé donné, la classification multi-étiquettes attribue plusieurs étiquettes d'émotion à un texte, reflétant la nature complexe de l'expression émotionnelle humaine.

La classification d'émotions multi-étiquettes fait face à de nombreux défis, en particulier dans le domaine des réseaux sociaux, où le langage évolue rapidement et le contexte est souvent ambigu. Pour relever ces défis, les chercheurs se sont tournés vers des modèles d'apprentissage profond, notamment les Réseaux de Neurones Artificiels Récurrents (RNNs), les réseaux Long Short-Term Memory (LSTM), et les mécanismes d'attention, qui ont montré des résultats prometteurs ces dernières années. Ces modèles peuvent capturer des expressions émotionnelles nuancées en apprenant à partir de jeux de données à grande échelle, tels que SemEval-2018 Task-1 et le Blog Emotion Corpus, qui contiennent des annotations émotionnelles pour une variété de textes de médias sociaux.

Cependant, malgré les avancées de l'apprentissage profond, les modèles existants font encore face à des limitations pour capturer l'ensemble des nuances émotionnelles dans les tâches de classification multi-étiquettes. De plus, les méthodes traditionnelles d'apprentissage automatique peinent souvent avec l'ingénierie des caractéristiques, ce qui les rend moins adaptables au langage en évolution rapide utilisé sur des plateformes comme Twitter. À la lumière de ces défis, cet article explore les approches Transformer pour la détection d'émotions multi-étiquettes en tirant parti de l'apprentissage par transfert et des mécanismes de multi-attention. En affinant des modèles pré-entraînés tels que BERT et XLMRoBERTa, ainsi qu'en intégrant l'ingénierie des caractéristiques pour capturer des caractéristiques spécifiques aux émotions, nous visons à améliorer la précision et la robustesse des systèmes de classification des émotions.

Dans les sections suivantes, nous passons d'abord en revue les travaux connexes sur la classification des émotions, en particulier dans les contextes multi-étiquettes. Ensuite, nous décrivons notre méthodologie, qui comprend le prétraitement des données, l'architecture du modèle et la configuration expérimentale. Enfin, nous présentons nos résultats expérimentaux, démontrant l'efficacité de notre approche dans les tâches de classification des émotions en anglais, espagnol et yoruba.

## 2 Littérature récente

La détection et la classification du texte ont pris plusieurs formes et ont attiré l’attention des chercheurs au cours des dernières années dans le domaine du TALN, avec l’application de différents classificateurs et modèles, ainsi que de modèles plus précis développés par des chercheurs, jouant un rôle important dans la série d’expériences qui ont été entreprises dans des travaux récents Abiola et al., 2025b; Kolesnikova et Gelbukh, 2020; Ojo et al., 2024; Adebanji et al., 2022; Abiola et al., 2025a. Une variété de méthodes traditionnelles de ML Ojo et al., 2021, 2020; Sidorov et al., 2013 et modèles DL Aroyehun et Gelbukh, 2018; Ashraf et al., 2020; Han et al., 2021; Hoang et al., 2022; Poria et al., 2015; Muhammad et al., 2025a ont été appliquées au cours des dernières années pour la prédiction de texte sur divers domaines.

La plupart des travaux précédents sur la détection des émotions se sont concentrés sur les réseaux de neurones profonds tels que les réseaux de neurones convolutionnels (CNN) et les réseaux de neurones récurrents (RNN) comme les réseaux de mémoire longue à court terme (LSTM). Cependant, ces modèles n'ont pas utilisé de multiples mécanismes d'attention ou des réseaux basés sur les Transformers tels que XLNet, DistilBERT et RoBERTa pour la classification des émotions multi-étiquettes. Ameer et al., 2023 ont proposé des mécanismes d'attention multiples pour révéler la contribution de chaque mot à chaque émotion, ce qui n'avait pas été étudié auparavant. Leur modèle RoBERTa-Multi-Attention (RoBERTa-MA) a atteint une exactitude de 62,4 %, dépassant l'exactitude précédente de l'état de l'art de 58,8 % sur le jeu de données SemEval-2018 Task-1C. De même, leur modèle XLNet-MA a atteint une exactitude de 45,6 % sur le jeu de données Ren-CECps pour le chinois, démontrant l'efficacité des modèles basés sur les Transformers dans la classification des émotions multi-étiquettes.

Shahiki et al., 2024 ont mené une analyse psycholinguistique et émotionnelle des discussions sur les cryptomonnaies dans les réseaux sociaux, en se concentrant sur neuf actifs numériques majeurs, dont le Bitcoin, l'Ethereum et le Dogecoin. En utilisant des techniques avancées d'analyse de texte, l'étude a examiné les schémas linguistiques et les expressions émotionnelles au sein des différentes communautés de cryptomonnaies. Les auteurs ont également analysé les co-mentions entre les cryptomonnaies pour comprendre leurs interrelations. Un jeu de données de 832 559 tweets a été collecté et affiné à 115 899 pour analyse, fournissant un aperçu du discours distinct entourant chaque monnaie et des tendances émotionnelles qui façonnent les discussions en ligne sur la crypto-monnaie.

La reconnaissance des émotions de la parole (SER) joue un rôle crucial dans l'amélioration de l'interaction homme-machine (HCI) en permettant aux machines de comprendre les émotions humaines à partir des signaux acoustiques. Cependant, le manque d’ensembles de données à grande échelle reste un défi majeur dans ce domaine. BanSpEmo: A Bangla Audio Dataset for Speech Emotion Recognition and Its Baseline Evaluation Kusal et al., 2025 aborde ce problème en introduisant BANSpEmo, un jeu de données d'émotions dans la parole bangla comprenant 792 enregistrements de 22 locuteurs natifs, couvrant six émotions : dégoût, bonheur, colère, tristesse, surprise et peur. L'étude évalue les modèles de référence, y compris la machine à vecteurs de support (SVM), la régression logistique (LR) et le Naïve Bayes multinomial, et trouve que la SVM atteint la plus haute exactitude de 87,18 %. Inspirés par ce travail, les modèles basés sur les transformeurs offrent une approche avancée de la SER en exploitant des représentations contextuelles profondes pour une meilleure détection multi-classes des émotions à travers les langues. Cette étude s'appuie sur de tels jeux de données pour améliorer la classification interlingue des émotions en utilisant des architectures de transformeurs.

La détection des émotions dans la communication en ligne a été largement étudiée, mais de nombreuses approches se concentrent uniquement sur les indices textuels, négligeant le rôle des emojis dans la transmission des émotions. Multimodal Text-Emoji Fusion Using Deep Neural Networks for Text-Based Emotion Detection in Online Communication Kusal et al., 2025 met en évidence l'importance d'intégrer l'analyse des emojis pour améliorer l'interprétation des sentiments, en particulier dans les cas où le texte seul ne peut pas pleinement capturer l'intention émotionnelle. L’étude propose un cadre hybride d’apprentissage profond sensible aux emojis qui exploite les réseaux neuronaux convolutifs et récurrents pour la détection des émotions multimodales. Inspirés par cela, les modèles basés sur les transformateurs offrent une approche prometteuse pour la détection interlingue d'émotions multi-classes, car ils peuvent capturer des relations contextuelles profondes dans les données multimodales. Cette étude s'appuie sur de telles perspectives en intégrant les architectures de transformeurs pour une meilleure classification des émotions dans divers contextes linguistiques.

## 3 Méthodologie

Notre méthodologie implique une approche en plusieurs étapes pour le prétraitement de texte, l'extraction de caractéristiques et la classification d'émotions multi-étiquettes en utilisant des modèles d'apprentissage automatique et d'apprentissage profond. Des expériences ont été menées sur des ensembles de données en anglais et en espagnol pour tester notre méthode dans différentes langues, y compris le yoruba, une langue à faibles ressources.

## 3.1 Prétraitement des ensembles de données

Nous avons chargé nos jeux de données dans des DataFrames Pandas à partir de trois fichiers distincts pour les jeux de données d'entraînement, de développement (validation) et de test, tels que fournis par les organisateurs de la tâche partagée Muhammad et al., 2025b. Les ensembles de données contiennent des échantillons de texte étiquetés avec cinq catégories d'émotions: colère, peur, joie, tristesse et surprise. La classe 0 représente l'absence d'émotion pour chaque classe, et la classe 1 représente la présence d'émotion pour chaque classe. Les tableaux 1, 2 et 3 donnent un aperçu des ensembles de données en anglais, en espagnol et en yoruba, respectivement.

Tableau 1 : Distribution des étiquettes d'émotion binaires dans le jeu de données

p03-01.png

Tableau 2 : Distribution des étiquettes d'émotions binaires dans le jeu de données espagnol

p03-02.png

Notre prétraitement impliquait la suppression de caractères spéciaux, de jetons non-mots, d'espaces blancs supplémentaires et la mise en minuscules du texte avec des expressions regex. La suppression des mots vides n'a pas été appliquée au départ, car certains mots indiquant des émotions pourraient être filtrés par inadvertance. La distribution de fréquence des émotions a été analysée pour comprendre les déséquilibres de classe. Cette analyse a été réalisée à l'aide de Pandas.

Tableau 3: Distribution binaire des étiquettes d’émotions dans l’ensemble de données yoruba

p03-03.png

## 3.2 Augmentation des caractéristiques de bigrammes

Pour améliorer les représentations textuelles, nous avons extrait les bigrammes les plus fréquents en utilisant le module CountVectorizer de sklearn. Le processus d'extraction de bigrammes impliquait de transformer le texte en un modèle de sac de mots avec des tokens bigrammes, puis nous avons calculé leurs fréquences à travers le jeu de données et sélectionné les bigrammes les plus fréquents. Ces bigrammes ont ensuite été ajoutés au texte original, améliorant les informations contextuelles tout en préservant les structures séquentielles.

Nous avons créé une fonction auxiliaire qui itérait sur chaque entrée textuelle et ajoutait des tokens bigrammes qui apparaissaient dans l'échantillon, en fonction de leurs fréquences. Notre ingénierie des caractéristiques supplémentaire a amélioré la capacité du modèle à capturer les motifs de co-occurrence qui signalent l'expression émotionnelle.

## 3.3 Extraction de caractéristiques TF-IDF et modèle de régression logistique

Nous avons converti les données textuelles pré-traitées en caractéristiques numériques en utilisant la vectorisation Term Frequency-Inverse Document Frequency (TF-IDF) via TfidfVectorizer de Scikit-learn. Cette transformation a permis de quantifier l'importance des mots par rapport à l'ensemble du corpus.

Notre approche de classification multi-étiquettes a été adoptée en utilisant OneVsRestClassifier, qui entraîne des classificateurs de régression logistique distincts pour chaque étiquette d'émotion. Le modèle a été entraîné avec max_iter=1000 pour assurer la convergence. Les prédictions ont été évaluées à l'aide des mesures de précision, de rappel et de score F1 de sklearn.metrics.

## 3.4 Ajustement fin des modèles transformeurs pour la classification des émotions

Au-delà de l'apprentissage automatique traditionnel, nous avons mis en œuvre une approche d'apprentissage profond en utilisant le modèle BERT de base (bert-base-uncased) pour l'ensemble de données anglais et (xlm-roberta-base) pour les ensembles de données Yoruba et espagnol de la bibliothèque Hugging Face Transformers. Le texte a été tokenisé à l'aide de BertTokenizer, tronquant les textes plus longs à un maximum de 512 tokens.

Nous avons affiné les modèles pour la classification sur l'ensemble de données avec le type de problème défini sur la classification multi-étiquettes, en utilisant une fonction de perte d'entropie croisée binaire (BCEWithLogitsLoss). Le déséquilibre de classe a été atténué en utilisant la perte pondérée, calculée en fonction de la proportion d'instances positives et négatives pour chaque étiquette d'émotion.

Le jeu de données a été converti au format Hugging Face Dataset et tokenisé pour une mise en lots efficace. L'entraînement a été effectué en utilisant l'API Trainer de Hugging Face, avec une taille de lot de 16, 20 époques, et une décroissance des poids de 0,01. Le modèle a été évalué en fonction du score macro-F1 et affiné sur un GPU Nvidia RTX 3080 16GB.

## 3.5 Métriques d'évaluation et analyse des performances

La performance du modèle a été évaluée en utilisant la précision, le rappel et le score F1. Les prédictions du modèle BERT ont été converties en probabilités en utilisant la fonction sigmoïde avec un seuil pour l'attribution des étiquettes.

## 4 Résultats

## 4.1 Performance de la régression logistique

Les mesures de performance du modèle de régression logistique sur l'ensemble de données de développement donnent un score micro F1 de 0,50. Le modèle a obtenu un score F1 raisonnable sur la détection de la peur sur le jeu de données anglais, car elle représente la majorité de la classe d'émotions présente dans le jeu de données, mais a eu du mal avec les classes d'émotions minoritaires en raison du déséquilibre des données.

## 4.2 Performance du modèle BERT finement ajusté

Nous avons effectué les prédictions finales des ensembles de test sur les modèles transformeurs, car ils ont surpassé le modèle de régression logistique sur le jeu de données de développement pour les trois langues sur lesquelles nous avons travaillé. Pour l'évaluation à l'aveugle demandée par les organisateurs de l'atelier, les étiquettes prédites des modèles transformeurs ont été stockées dans un fichier CSV, où chaque ligne contenait un ID et des étiquettes d'émotions binaires prédites. Le post-traitement a permis de s'assurer qu'il n'y avait pas de valeurs manquantes, et les étiquettes ont été converties en binaire (0 ou 1) pour s'aligner sur le format de l'ensemble de données.

p04-01.png

Figure 1: Matrice de confusion de la prédiction de l'ensemble de données anglais

Le modèle a un score micro-F1 de 0,7061, 0,7321 et 0,2825 pour les ensembles de données en anglais, en espagnol et en yoruba, respectivement; nos modèles anglais et espagnols ont été légèrement moins performants que le modèle de référence SEMEVAL qui a un score micro-F1 de 0,7083 et 0,7744, mais notre modèle Yoruba affiné a surpassé le modèle de référence qui a un score micro-F1 de 0,0922. L'analyse des résultats pour la prédiction des modèles Transformer sur l'ensemble de données de test dans ces langues est présentée dans les figures 1 à 6.

Le faible score micro-F1 observé pour l'ensemble de données yoruba dans la tâche de détection d'émotions multiclasses peut être attribué à plusieurs défis associés aux langues à faibles ressources. Principalement, la disponibilité limitée de données d'entraînement annotées en yoruba a probablement entravé la capacité du modèle à bien se généraliser dans différentes classes d'émotions. De plus, l'exposition des modèles transformeurs pré-entraînés à la langue Yoruba pendant le pré-entraînement, entraîne des représentations linguistiques plus faibles. Les nuances culturelles et linguistiques dans l'expression des émotions, qui sont souvent dépendantes du contexte et idiomatiques en yoruba, contribuent également à la difficulté de détecter avec précision les émotions. Ces facteurs combinés ont probablement entraîné une baisse des performances du modèle par rapport à l'anglais et à l'espagnol.

## 5 Conclusion

L'expérience a démontré l'efficacité des modèles Transformer par rapport à l'apprentissage automatique traditionnel pour la classification des émotions multi-étiquettes. L'ajout de caractéristiques bigrammes a amélioré la représentation des caractéristiques pour la régression logistique et le modèle d'apprentissage profond utilisé, comme nous l'avons découvert lors de la phase de développement avec le jeu de données de développement, car cela améliore le résultat de chacun des modèles entre +3 et +10 %, mais l'apprentissage profond a fourni une approche plus robuste pour capturer le sens contextuel. Les travaux futurs exploreront la classification interlingue des émotions et l'ajustement fin spécifique au domaine pour une performance améliorée.

p05-01.png

Figure 2: ROC de la prédiction de l'ensemble de données anglais

p05-02.png

Figure 3 : Matrice de confusion de la prédiction du jeu de données espagnol

p05-03.png

Figure 4 : ROC de la prédiction du jeu de données espagnol

p05-04.png

Figure 5 : Matrice de confusion de la prédiction de l'ensemble de données Yoruba

p05-05.png

Figure 6: ROC de la prédiction de l'ensemble de données Yoruba

## 6 Limites

Malgré les résultats prometteurs de notre approche de classification des émotions multilingue, plusieurs limitations doivent être reconnues. Le déséquilibre des données, en particulier dans les langues à faibles ressources comme le yoruba, affecte les performances du modèle, conduisant à des prédictions biaisées où les émotions sous-représentées sont plus difficiles à détecter. Bien que des fonctions de perte pondérées et des techniques d'augmentation de données aient été appliquées, les défis de l'équilibrage des distributions de classes persistent. Enfin, les variations linguistiques et culturelles entre l'anglais, l'espagnol et le yoruba affectent la représentation des émotions. Les recherches futures devraient explorer les stratégies d'adaptation interlingue, l'amélioration de l'augmentation de données pour les langues peu dotées, et les mécanismes de seuillage adaptatif pour améliorer les performances de classification.

## Remerciements

Le travail a été réalisé avec le soutien partiel du gouvernement mexicain grâce à la subvention A1-S-47854 de CONACYT, Mexique, les subventions 20241816, 20241819 et 20240951 de la Secretaría de Investigación y Posgrado de l'Instituto Politécnico Nacional, Mexique. Les auteurs remercient le CONACYT pour les ressources informatiques mises à leur disposition par le biais de la Plataforma de Aprendizaje Profundo para Tecnologías del Lenguaje du Laboratorio de Supercómputo de l'INAOE, Mexique, et reconnaissent le soutien de Microsoft par le biais du Microsoft Latin America PhD Award.

## Références

Tolulope O. Abiola, Tewodros A. Bizuneh, Oluwatobi J. Abiola, Temitope O. Oladepo, Olumide E. Ojo, Adebanji O. O., Grigori Sidorov, and Olga Kolesnikova. 2025a. Cic-nlp at genai detection task 1: Leveraging distilbert for detecting machine-generated text in english. In Proceedings of the 31st International Conference on Computational Linguistics (COLING), Abu Dhabi, UAE. Association for Computational Linguistics.

Tolulope O. Abiola, Tewodros A. Bizuneh, Fatima Uroosa, Nida Hafeez, Grigori Sidorov, Olga Kolesnikova, and Olumide E. Ojo. 2025b. Cic-nlp at genai detection task 1: Advancing multilingual machine-generated text detection. In Proceedings of the 31st International Conference on Computational Linguistics (COLING), Abu Dhabi, UAE. Association for Computational Linguistics.

Olaronke Oluwayemisi Adebanji, Irina Gelbukh, Hiram Calvo, and Olumide Ebenezer Ojo. 2022. Sequential models for sentiment analysis: A comparative study. In Advances in Computational Intelligence, 21st Mexican International Conference on Artificial Intelligence, MICAI 2022, Proceedings, Part II, Monterrey, Mexico. Springer.

Iqra Ameer, Necva Bölücü, Muhammad Hammad Fahim Siddiqui, Burcu Can, Grigori Sidorov, and Alexander Gelbukh. 2023. Multi-label emotion classification in texts using transfer learning. Expert Systems with Applications, 213:118534.

S.T. Aroyehun and A. Gelbukh. 2018. Aggression detection in social media: using deep neural networks, data augmentation, and pseudo labeling. In Proceedings of the First Workshop on Trolling, Aggression and Cyberbullying (TRAC-2018), pages 90–97, Santa Fe, New Mexico, USA. Association for Computational Linguistics.

N. Ashraf, R. Mustafa, G. Sidorov, and A.F. Gelbukh. 2020. Individual vs. group violent threats classification in online discussions. In Companion of The 2020 Web Conference, pages 629–633, Taipei, Taiwan.

W. Han, H. Chen, A. Gelbukh, A. Zadeh, L.P. Morency, and S. Poria. 2021. Bi-bimodal modality fusion for correlation-controlled multimodal sentiment analysis. In Proceedings of the 2021 International Conference on Multimodal Interaction, pages 6–15, New York, NY, USA. Association for Computing Machinery.

Thang Ta Hoang, Olumide Ebenezer Ojo, Olaronke Oluwayemisi Adebanji, Hiram Calvo, and Alexander Gelbukh. 2022. The combination of bert and data oversampling for answer type prediction. In Proceedings of the Central Europe Workshop, volume 3119.

H. C. Hwang and D. Matsumoto. 2016. Emotional expression. In C. Abell and J. Smith, editors, The Expression of Emotion: Philosophical, Psychological and Legal Perspectives, pages 137–156. Cambridge University Press, Cambridge.

O. Kolesnikova and A. Gelbukh. 2020. A study of lexical function detection with word2vec and supervised machine learning. J. Intell. Fuzzy Syst., 39.

Sheetal Kusal, Shruti Patil, and Ketan Kotecha. 2025. Multimodal text-emoji fusion using deep neural networks for text-based emotion detection in online communication. Journal of Big Data, 12.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

OE Ojo, A Gelbukh, H Calvo, and OO Adebanji. 2021. Performance study of n-grams in the analysis of sentiments. Journal of the Nigerian Society of Physical Sciences, pages 477–483.

O.E. Ojo, A. Gelbukh, H. Calvo, O.O. Adebanji, and G. Sidorov. 2020. Sentiment detection in economics texts. In Advances in Computational Intelligence: 19th Mexican International Conference on Artificial Intelligence, MICAI 2020, Mexico City, Mexico, 12–17 October 2020, Proceedings, Part II, pages 271–281, Berlin, Heidelberg. Springer-Verlag.

Olumide E Ojo, Olaronke O Adebanji, Hiram Calvo, Alexander Gelbukh, Anna Feldman, and Ofir Ben Shoham. 2024. Doctor or ai? efficient neural network for response classification in health consultations. IEEE Access.

S. Poria, E. Cambria, and A. Gelbukh. 2015. Deep convolutional neural network textual features and multiple kernel learning for utterance-level multimodal sentiment analysis. In EMNLP.

Tash Shahiki and et al. 2024. Psycholinguistic and emotional analysis of cryptocurrency discussions on social media: Focusing on nine major digital assets. Journal of Computational Linguistics and Social Media, 14:2703.

G. Sidorov et al. 2013. Empirical study of machine learning based approach for opinion mining in tweets. In MICAI 2012. LNCS (LNAI), volume 7629, pages 1–14, Heidelberg. Springer.
