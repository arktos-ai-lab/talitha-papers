> Machine translation (fr) of "Amado at SemEval-2025 Task 11: Multi-label Emotion Detection in Amharic and English Data" by Girma Yohannis Bade, Olga Kolesnikova, José Luis Oropeza, Grigori Sidorov, Mesay Gemeda Yigezu, https://aclanthology.org/2025.semeval-1.185/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Amado à SemEval-2025 Tâche 11: Détection d'émotions multi-étiquettes dans les données amhariques et anglaises

Girma Yohannis Bade, Olga Kolesnikova, José Luis Oropeza, Grigori Sidorov, Mesay Gemeda Yigezu

**Affiliations**  
Girma Yohannis Bade 1,a, Olga Kolesnikova2,a, José Luis Oropeza3,a,  
Grigori Sidorov4,a, Mesay Gemeda Yigezu5,a  
aCentro de Investigaciones en Computación(CIC),  
Instituto Politécnico Nacional(IPN), Miguel Othon de Mendizabal,  
Ciudad de México, 07320, México.

## Résumé

Récemment, les médias sociaux sont devenus une plateforme pour différentes émotions humaines. Bien que la plupart des travaux existants traitent les opinions de l'utilisateur comme une seule émotion, la réalité est qu'un utilisateur peut avoir plus d'une émotion à la fois, représentant plusieurs émotions en même temps. La détection d'émotions multi-étiquettes est une approche plus avancée et réaliste, car elle reconnaît la complexité des émotions humaines et leur tendance à se chevaucher. Cet article présente la détection d'émotions multi-étiquettes dans des données en amharique et en anglais. Le travail fait partie de la tâche partagée 11 de SemEval2025, où les tâches et les ensembles de données sont proposés par les organisateurs des tâches. Pour accomplir l'objectif de la tâche donnée, nous affinons le modèle de base BERT des transformeurs, en passant par tous les différents flux de travail. Sur des données de test non vues, l'évaluation du modèle a atteint 0,6300 et 0,7025 en moyenne pour le score F1 macro pour l'amharique et l'anglais, respectivement.

## Mots-clés

Réseaux sociaux, Émotion, Multi-étiquettes, BERT

## 1 Introduction

À l’ère numérique actuelle, les gens peuvent partager ouvertement leurs pensées, leurs sentiments, leurs désaccords, leurs opinions et leurs attitudes sur les sites Web, les microblogs et les plateformes de médias sociaux. Pour diverses raisons, notamment la prise de décision, l'analyse de produits, l'analyse des retours clients, les promotions politiques, les recherches marketing et la surveillance des médias sociaux, il y a un intérêt croissant pour l'obtention de ces attitudes et émotions des utilisateurs à travers le monde (Belay et al., 2025). Cependant, tous ces retours proviennent de différents sentiments et pensées, devenant ainsi complexes et nécessitant que ces émotions soient organisées selon une certaine sorte de corrélations (Bade et al., 2024b).

La détection des émotions est un domaine de recherche critique dans le traitement du langage naturel (NLP) qui se concentre sur l'identification et la compréhension des états émotionnels exprimés dans le texte. Les émotions jouent un rôle essentiel dans la communication humaine, influençant la façon dont les messages sont interprétés et comment les individus réagissent les uns aux autres. La détection automatique des émotions à partir du texte a des applications importantes dans divers domaines, tels que l'analyse de la santé mentale, l'évaluation des commentaires des clients, la surveillance des médias sociaux et l'interaction homme-ordinateur. En comprenant les émotions, les systèmes peuvent fournir des réponses plus personnalisées et empathiques, améliorant ainsi l'expérience utilisateur et les processus de prise de décision.

Dans la détection des émotions, une émotion unique fait référence à l'identification d'une émotion dominante dans un texte donné. Par exemple, une phrase comme "Je suis si heureux aujourd'hui!" serait classée comme exprimant l'émotion "joie". Cette approche suppose que chaque texte ne transmet qu'une seule émotion principale, ce qui simplifie la tâche mais ne capture peut-être pas pleinement la complexité de l'expression humaine. En réalité, les gens expriment souvent plusieurs émotions simultanément, car les émotions sont rarement isolées et peuvent coexister de manière nuancée.

C’est là que la détection d’émotions multi-étiquettes entre en jeu. Contrairement à la classification à une seule émotion, la détection d'émotions multi-étiquettes reconnaît qu'un seul texte peut exprimer plusieurs émotions à la fois. Par exemple, une phrase comme « Je me sens excité mais aussi un peu nerveux à propos de l'événement à venir » pourrait être étiquetée à la fois « joie » et « peur ». La détection d'émotions multi-étiquettes est une approche plus avancée et plus réaliste, car elle reconnaît la complexité des émotions humaines et leur tendance à se chevaucher. Elle permet une représentation plus riche et plus précise du contenu émotionnel dans le texte, la rendant particulièrement précieuse pour les applications nécessitant une compréhension plus approfondie du sentiment humain.

Cet article présente notre contribution à la tâche partagée 11 de SemEval 2025 (Muhammad et al., 2025b), où les tâches et l'ensemble de données de référence ont été fournis par les organisateurs. La tâche partagée se compose de trois pistes; Cependant, notre équipe a participé exclusivement à Track_A, qui se concentre sur la détection de multiples émotions à partir d'entrées textuelles dans diverses langues (Belay et al., 2025; Muhammad et al., 2025a). Grâce à cette participation, nous visons à faire progresser le développement de systèmes de détection d'émotions plus inclusifs et précis pour les données en amharique et en anglais dans des contextes détaillés.

## 2 Travaux connexes

Les recherches récentes sur la détection des émotions ont exploité diverses approches. Serrano-Guerrero et al. (2022) ont proposé une architecture d'apprentissage profond basée sur une unité récurrente bidirectionnelle à portes avec une couche de réseau de neurones artificiels convolutionnel multicanaux pour traiter le problème d'identification de nombreuses émotions à partir de rapports de patients, collectant un grand nombre de points de vue de patients à partir d'un site web, et ont identifié plusieurs émotions à partir de ces évaluations, atteignant une exactitude moyenne de 95,82 %. Deng et Ren (2020) abordent la détection de multiples émotions dans les réseaux sociaux en ligne d'un point de vue utilisateur, trouvant des corrélations de labels d'émotions, des corrélations sociales et des corrélations temporelles à partir d'un jeu de données Twitter annoté. Ils utilisent un modèle de reconnaissance des émotions basé sur un graphe de facteurs pour détecter ces émotions multiples, et finalement il a surpassé les références. Pour la classification d'émotions multi-étiquettes, Ameer et al. (2023) ont examiné l'application des LSTMs ainsi que l'affinement des Réseaux de Transformeurs en utilisant l'apprentissage par transfert en conjonction avec un réseau à mécanisme d'attention unique et un réseau à mécanismes d'attention multiples. Selon les résultats expérimentaux, leurs modèles innovants d'apprentissage par transfert qui ont utilisé des transformeurs pré-entraînés avec et sans mécanismes d'attention multiples ont pu atteindre une exactitude de 62,4 %, dépassant l'état de l'art sur RoBERTaMA (RoBERTa-Multi-attention).

Rathnayaka et al. (2019) proposent une approche unique basée sur le réseau d'attention pyramidale (PAN) pour l'identification des émotions dans les microblogs, soulignant l'avantage de l'approche pour capturer plusieurs émotions présentes dans un seul texte en évaluant les mots sous plusieurs angles, avec une exactitude de 58,9%.

Pour aider à la détection d’émotions multi-tâches multi-étiquettes basée sur le contexte, Bendjoudi et al. (2021) suggèrent une nouvelle architecture d’apprentissage profond qui met l’accent sur trois modules clés: l’extraction des caractéristiques du corps, l’extraction des caractéristiques de la scène et la décision de fusion. De plus, une nouvelle fonction de perte appelée multi-label focal loss (MFL) a été choisie pour traiter les données déséquilibrées après avoir comparé trois fonctions de perte continues et trois fonctions de perte catégorielles afin de souligner l'importance de la synergie entre les fonctions de perte dans l'apprentissage multi-tâches. Il a surpassé l'état de l'art sur les étiquettes moins fréquentes et a produit de meilleurs résultats que toute autre combinaison. De même, Zhang et al (2020) montrent les méthodes qui ont trois parties: le module de représentation générale, le module de représentation des émotions et le classificateur adversatif. Après avoir incorporé le lien entre diverses émotions à l'aide de descripteurs d'émotions, le modèle utilise un entraînement adversaire pour éviter de sur-injecter des données pertinentes pour les émotions dans la couche partagée, atteignant un score F1 moyen de 50,21%, 41,33% et 40,24% sur les ensembles de données chinois, anglais et indonésien, respectivement.

Belay et al. (2025) ont présenté EthioEmo, un jeu de données de classification d'émotions multi-étiquettes pour quatre langues éthiopiennes—l'amharique (amh), l'afan oromo (orm), le somali (som) et le tigrinya (tir)—ainsi que le jeu de données en anglais acquis à partir de la tâche 1 de SemEval 2018 pour évaluer les modèles de langage de type encodeur-seul, encodeur-décodeur et décodeur-seul en utilisant les approches zero-shot et few-shot des LLMs pour le réglage fin de plus petits modèles de langage, concluant que la classification d'émotions multi-étiquettes précise est encore insuffisante, même pour les langues bien dotées comme l'anglais, et qu'il existe un écart de performance significatif entre les langues bien dotées et les langues peu dotées.

Muhammad et al. (2025a) présentent BRIGHTER – un ensemble de jeux de données avec des annotations d'émotions multi-étiquettes dans 28 langues. Avec des exemples provenant d'une variété de domaines annotés par des locuteurs parlant couramment, BRIGHTER couvre principalement les langues à faibles ressources d'Afrique, d'Asie, d'Europe de l'Est et d'Amérique latine. Il décrit également les processus impliqués dans la collecte de données et l'annotation, ainsi que les difficultés de création de ces jeux de données. Il rapporte divers résultats expérimentaux pour la reconnaissance des émotions par niveau d'intensité et l'identification des émotions multi-étiquetées monolingues et interlingues, et il conclut que les résultats de l'enquête, tant avec que sans l'utilisation de LLMs, ont montré une variabilité significative des performances entre les langues et les domaines textuels.

## 3 Descriptions des tâches et des ensembles de données

Nous avons utilisé des ensembles de données spécialement destinés à ce travail afin de détecter les émotions multi-étiquettes en amharique et en anglais (Muhammad et al., 2025a; Belay et al., 2025). L'étiquette de classe contient de multiples étiquettes, y compris la colère, la peur, la joie, la tristesse et la surprise, sauf que l'étiquette «dégoût» n'appartient qu'aux données amhariques. La tâche vise à catégoriser le texte d'entrée donné dans l'une de ces étiquettes de classe, le texte d'entrée pouvant tomber dans plus d'une étiquette.

p03-01.png

Tableau 1 : Quatre exemples de textes d'entrée avec leurs classes multi-étiquettes correspondantes, où 1 indique l'existence de l'émotion dans cette étiquette particulière et 0 non.

Alors que le tableau 1 présente l'aperçu des tâches, le tableau 2 montre les statistiques des jeux de données, y compris les données d'entraînement, de validation et de test avec des distributions complètes.

## 4 Méthodologie

Dans cette section, un ensemble complet de méthodes et de méthodologies est décrit. Notre approche optimise et affine les modèles de BERT-base basés sur des transformateurs pour améliorer les performances de détection des émotions. La figure 1 montre le flux de travail de la méthodologie.

p03-02.png

Figure 1: Processus abstrait de détection d'émotions multi-étiquettes dans des données en amharique et en anglais.

## 4.1 Prétraitement et extraction de caractéristiques

Afin de standardiser les données d'entrée et d'établir les circonstances nécessaires à un entraînement réussi du modèle, nous avons employé un certain nombre d'approches de prétraitement. Pour maintenir l'uniformité (Bade et Seid, 2018), l'étape de traitement a consisté à convertir toutes les données textuelles en minuscules et à éliminer les balises, la ponctuation et les nombres (Bade et al., 2024d). De plus, la tokenisation des textes et le padding des morceaux tokenisés en longueur égale (max-length = 128) sont pris en compte dans le prétraitement.

p03-03.png

Tableau 2 : Statistiques par classe du jeu de données d'entraînement, de développement et de test, où '*' désigne les émotions qui se chevauchent et '+' désigne le jeu de données réel (ligne par ligne). '–' indique que les données en anglais ne contiennent pas d'étiquette 'dégoût'.

## 4.2 Modèle de base Transformers

L'utilisation d'un modèle basé sur un transformeur, connu pour son efficacité et sa résilience dans la gestion de diverses tâches de TAL, pour identifier des émotions multi-étiquettes dans deux langues était le point central de notre méthodologie (Bade et al., 2024c, 2025). Nous avons utilisé la bibliothèque transformers pour tokeniser les données textuelles, intégré l'arrêt précoce et effectué des ajustements dynamiques du taux d'apprentissage pour prévenir le surapprentissage et accélérer la convergence vers un état idéal du modèle afin d'affiner le modèle BERT-base basé sur un transformeur sur le jeu de données. En utilisant l'API Trainer de Hugging Face, l'entraînement a été soigneusement effectué, en utilisant des techniques incluant le réglage basé sur la validation et l'optimisation de la taille de lot pour garantir l'efficacité du modèle (Mersha et al., 2024). Avec des évaluations régulières pour modifier les paramètres d'entraînement en fonction des données de performance en temps réel, les modèles ont été entraînés pendant un maximum de cinq époques. Pour garantir une meilleure généralisation et fiabilité sur des données inconnues, le modèle a été vérifié à l'aide d'un jeu de données de validation distinct (Bade et al., 2024a).

## 4.3 Résultat et discussion

Nous avons observé la capacité du modèle ajusté finement sur la base de BERT à détecter l'émotion multi-étiquettes à la fois en amharique et en anglais. La mesure de la performance a inclus la moyenne macro de l'exactitude (Acc), du rappel (Rec), de la précision (Pre) et du score F1.

Exactitude : Mesure la proportion des étiquettes prédites correctement sur toutes les étiquettes.

Rappel : Mesure la proportion d'étiquettes positives correctement prédites parmi toutes les étiquettes positives réelles.

Précision : Mesure la proportion des étiquettes positives correctement prédites parmi toutes les étiquettes positives prédites.

F1-score: La moyenne harmonique de la précision et du rappel, fournissant un équilibre entre les deux.

Cependant, à titre de convention et à des fins de classement, le score moyen de la macro F1 a été utilisé pour mesurer la performance du modèle. La macro-moyenne calcule les métriques pour chaque étiquette, puis prend la moyenne non pondérée. Ainsi, notre modèle de base BERT développé a atteint le score F1-macro moyen de 0,6300 pour l'amharique et 0,7025 pour l'anglais, respectivement. Le Tableau 3 donne les détails des résultats.

p04-01.png

Tableau 3 : Performance du classifieur sur le jeu de données de test.

D'après le tableau 3, il est évident que le modèle sélectionné présente une meilleure performance sur les données anglaises par rapport à l'amharique. Alors que le modèle atteint une exactitude de 0,4405 et un score F1 macro de 0,7025 pour l'anglais, il démontre également des résultats raisonnablement bons pour l'amharique, avec une exactitude de 0,4696 et un score F1 macro de 0,6300. Cela suggère que le modèle est plus biaisé en faveur de l'anglais, probablement en raison de facteurs tels que la disponibilité de plus de données d'entraînement, une meilleure représentation de la langue ou des complexités linguistiques inhérentes à l'amharique. Néanmoins, la performance du modèle sur l'amharique est encore remarquable, indiquant son potentiel pour des applications multilingues avec une optimisation et un ajustement fin supplémentaires.

## 5 Analyse des erreurs et limites

L'enquête démontre que la tâche de classification des émotions est difficile et même complexe pour la compétence humaine. Cela démontre l'importance de cette tâche dans l'évaluation des modèles actuels et note que, même pour les langues à ressources élevées comme l'anglais, la catégorisation des émotions multi-étiquettes nécessite des recherches plus approfondies. L'incapacité à identifier les émotions précises des écrivains - ce qui nécessite un contexte - et le chevauchement entre certaines classes d'émotions, comme la colère et le dégoût (par exemple, la colère et le dégoût peuvent apparaître ensemble, et la joie et la surprise peuvent également présenter des similitudes) sont quelques-uns des défis. Malgré de nombreuses contraintes, notre modèle a démontré une performance comparable dans la détection des émotions multi-étiquettes. Le tableau 4 compare la performance de notre modèle par rapport au modèle de base de SemEval qui utilisait RemBERT, en utilisant le score macro F1.

p04-02.png

Tableau 4: Comparaison des performances de notre modèle par rapport au modèle de base de SemEval, reflétant l'existence de différences non significatives, indiquant que BERT a obtenu des performances presque égales au modèle de base.

## 6 Conclusion et travaux futurs

Cette étude a examiné l'utilisation d'un modèle basé sur un transformeur pour la reconnaissance d'émotions multi-étiquettes en amharique et en anglais. Selon l'étude, le modèle BERT basé sur le transformateur a produit les meilleurs scores F1 pour les ensembles de données en anglais et en amharique, ce qui indique un résultat efficace. Les résultats de l'étude soutiennent l'idée que les modèles transformeurs sont très capables de classer du texte en émotions multi-étiquettes. Pour améliorer le taux d’exactitude, la prochaine étape devrait se concentrer sur l’utilisation de grands ensembles de données, l’amélioration des techniques de réglage fin et les facteurs contextuels.

## Remerciements

Le travail a été réalisé avec le soutien partiel du gouvernement mexicain grâce à la subvention A1-S-47854 de CONACYT, Mexique, les subventions 20241816, 20241819 et 20240951 de la Secretaría de Investigación y Posgrado de l'Instituto Politécnico Nacional, Mexique. Les auteurs remercient le CONACYT pour les ressources informatiques mises à leur disposition par le biais de la Plataforma de Aprendizaje Profundo para Tecnologías del Lenguaje du Laboratorio de Supercómputo de l'INAOE, Mexique, et reconnaissent le soutien de Microsoft par le biais du Microsoft Latin America PhD Award.

## Références

Iqra Ameer, Necva Bölücü, Muhammad Hammad Fahim Siddiqui, Burcu Can, Grigori Sidorov, and Alexander Gelbukh. 2023. Multi-label emotion classification in texts using transfer learning. Expert Systems with Applications, 213:118534.

Girma Bade, Olga Kolesnikova, Grigori Sidorov, and José Oropeza. 2024a. Social media hate and offensive speech detection using machine learning method. In Proceedings of the Fourth Workshop on Speech, Vision, and Language Technologies for Dravidian Languages, pages 240–244.

Girma Yohannis Bade, O Koleniskova, José Luis Oropeza, Grigori Sidorov, and Kidist Feleke Bergene. 2024b. Hope speech in social media texts using transformer. In Proceedings of the Iberian Languages Evaluation Forum (IberLEF 2024), co-located with the 40th Conference of the Spanish Society for Natural Language Processing (SEPLN 2024), CEURWS. org.

Girma Yohannis Bade, Olga Kolesnikova, and Jose Luis Oropeza. 2024c. Evaluating the quality of data: Case of sarcasm dataset.

Girma Yohannis Bade, Olga Kolesnikova, José Luis Oropeza, and Grigori Sidorov. 2024d. Lexicon-based language relatedness analysis. Procedia Computer Science, 244:268–277.

Girma Yohannis Bade and Hussien Seid. 2018. Development of longest-match based stemmer for texts of wolaita language. International Journal on Data Science and Technology, 4(3):79–83.

Girma Yohannis Bade, Muhammad Tayyab Zamir, Olga Kolesnikova, José Luis Oropeza, Grigori Sidorov, and Alexander Gelbukh. 2025. Girma@ dravidianlangtech 2025: Detecting ai generated product reviews. In Proceedings of the Fifth Workshop on Speech, Vision, and Language Technologies for Dravidian Languages, pages 133–138.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Ilyes Bendjoudi, Frederic Vanderhaegen, Denis Hamad, and Fadi Dornaika. 2021. Multi-label, multi-task cnn approach for context-based emotion recognition. Information Fusion, 76:422–428.

Jiawen Deng and Fuji Ren. 2020. Multi-label emotion detection via emotion-specified feature extraction and emotion correlation learning. IEEE Transactions on Affective Computing, 14(1):475–486.

Melkamu Abay Mersha, Girma Yohannis Bade, Jugal Kalita, Olga Kolesnikova, Alexander Gelbukh, and 1 others. 2024. Ethio-fake: Cutting-edge approaches to combat fake news in under-resourced languages using explainable ai. Procedia Computer Science, 244:133–142.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, and 1 others. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. arXiv preprint arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, and 2 others. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Prabod Rathnayaka, Supun Abeysinghe, Chamod Samarajeewa, Isura Manchanayake, Malaka J Walpola, Rashmika Nawaratne, Tharindu Bandaragoda, and Damminda Alahakoon. 2019. Gated recurrent neural network approach for multilabel emotion detection in microblogs. arXiv preprint arXiv:1907.07653.

Jesus Serrano-Guerrero, Mohammad Bani-Doumi, Francisco P Romero, and Jose A Olivas. 2022. Understanding what patients think about hospitals: A deep learning approach for detecting emotions in patient opinions. Artificial Intelligence in Medicine, 128:102298.

Dong Zhang, Xincheng Ju, Junhui Li, Shoushan Li, Qiaoming Zhu, and Guodong Zhou. 2020. Multimodal multi-label emotion detection with modality and label dependence. In Proceedings of the 2020 conference on empirical methods in natural language processing (EMNLP), pages 3584–3593.
