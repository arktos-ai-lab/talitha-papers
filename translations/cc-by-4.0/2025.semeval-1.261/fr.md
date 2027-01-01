> Machine translation (fr) of "HausaNLP at SemEval-2025 Task 11: Advancing Hausa Text-based Emotion Detection" by Sani Abdullahi Sani, Salim Abubakar, Falalu Ibrahim Lawan, Abdulhamid Abubakar, Maryam Bala, https://aclanthology.org/2025.semeval-1.261/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## HausaNLP à SemEval-2025 Tâche 11 : Faire progresser la détection d'émotions basée sur le texte haoussa

Sani Abdullahi Sani, Salim Abubakar, Falalu Ibrahim Lawan, Abdulhamid Abubakar, Maryam Bala

**Affiliations**  
Sani Abdullahi Sani1,2, Salim Abubakar1,3, Falalu Ibrahim Lawan1,4,  
Abdulhamid Abubakar1, Maryam Bala1  
1HausaNLP, 2University of the Witwatersrand, 3Federal Polytechnic Daura, 4Kaduna State University  
correspondence: 

## Résumé

Cet article présente notre approche de détection d'émotions multi-étiquettes en haoussa, une langue peu dotée d'Afrique, dans le cadre de la piste A de SemEval. Nous avons ajusté finement AfriBERTa, un modèle basé sur un transformeur pré-entraîné sur des langues africaines, pour classer le texte haoussa en six émotions : colère, dégoût, peur, joie, tristesse et surprise. Notre méthodologie impliquait le prétraitement des données, la tokenisation et le réglage fin du modèle à l'aide de l'API Hugging Face Trainer. Le système a atteint une exactitude de validation de 74,00 %, avec un score F1 de 73,50 %, démontrant l'efficacité des modèles basés sur des transformeurs pour la détection d'émotions dans les langues peu dotées.

## 1 Introduction

La détection des émotions dans le texte est une tâche fondamentale du traitement automatique des langues (TAL) avec des applications de grande portée dans l'analyse de sentiments, la surveillance des réseaux sociaux et le soutien en santé mentale. Bien que des progrès significatifs aient été réalisés dans les langues bien dotées, les langues peu dotées comme le haoussa restent sous-représentées dans le paysage du TAL. L'un des principaux défis est la disponibilité limitée de jeux de données haoussa annotés pour la détection des émotions, ce qui entrave le développement de modèles robustes. Ce travail vise à combler cette lacune en tirant parti d'un ensemble de données nouvellement disponible appelé BRIGHTER (Muhammad et al., 2025a) et en affinant un modèle basé sur un transformateur pour la détection d'émotions multi-étiquettes en haoussa.

La rareté des lexiques complets des émotions et des corpus annotés rend difficile le développement et l’évaluation de systèmes de détection des émotions pour les langues à faibles ressources (Kabir et al., 2023; Al-Wesabi et al., 2023; Raychawdhary et al., 2023a). De plus, ces langues présentent des variations morphologiques riches, des différences de syntaxe et de sémantique qui ne sont pas bien capturées par les modèles entraînés sur des langues bien dotées (Marreddy et al., 2022; V R et al., 2023). Le phénomène de mélange codique, où plusieurs langues sont utilisées dans le même texte, ajoute une autre couche de complexité à la détection des émotions dans des contextes linguistiquement divers (Raychawdhary et al., 2023a; Sonu et al., 2022).

Notre approche s'appuie sur AfriBERTa, un modèle transformeur spécifiquement entraîné sur les langues africaines, affiné pour la classification d'émotions multi-classes. Les données textuelles sont pré-traitées, tokenisées à l'aide du tokeniseur AfriBERTa, et le modèle est affiné sur le jeu de données BRIGHTER Hausa. Ce travail contribue au corpus croissant de recherches sur la détection d'émotions dans les langues peu dotées en démontrant des méthodes efficaces pour adapter les modèles transformeurs au haoussa. Nos résultats mettent en lumière le potentiel de l'utilisation de modèles pré-entraînés comme AfriBERTa (Ogueji et al., 2021) pour les tâches de détection d'émotions dans les langues africaines peu dotées.

## 2 Contexte

## 2.1 Configuration de la tâche

La piste A de SemEval-2024, qui est la tâche de détection d'émotions multi-étiquettes dans le cadre de la Tâche 11 : Bridging the Gap in Text-Based Emotion Detection (Muhammad et al., 2025b), se concentre sur la classification de textes provenant de plusieurs langues en six catégories d'émotions : colère, dégoût, peur, joie, tristesse et surprise. Bien que la tâche englobe un large éventail de langues, notre équipe (HausaNLP) a choisi de se concentrer sur le haoussa, une langue tchadique largement parlée à travers l'Afrique de l'Ouest et l'Afrique centrale par environ 88 millions de personnes, dont 54 millions de locuteurs natifs et 34 millions d'utilisateurs de langue seconde principalement au Nigeria, au Niger et dans les pays voisins (Wolff, 2024; Eberhard et al., 2024). L'entrée du système est un échantillon de texte en haoussa, et la sortie est un vecteur encodé en one-hot indiquant la présence ou l'absence de chaque émotion. Cette tâche est particulièrement difficile en raison des nuances de l'expression des émotions en haoussa, ainsi que de la disponibilité limitée de données annotées pour les langues à faibles ressources.

## 2.2 Jeux de données

Le jeu de données haoussa est divisé en trois partitions : entraînement, validation et test. L'ensemble d'entraînement contient environ 2 145 échantillons, l'ensemble de validation contient 356 échantillons et l'ensemble de test contient 1 080 échantillons. La distribution complète de l'ensemble de données est illustrée à la figure 1. Chaque échantillon est annoté avec une ou plusieurs étiquettes d'émotion, représentées par un vecteur encodé en one-hot comme le montre 1. L'ensemble de données présente un certain déséquilibre de classe, certaines émotions (par exemple, la joie et la tristesse) étant plus répandues que d'autres (par exemple, la peur et le dégoût). Ce déséquilibre a posé un défi lors de l'entraînement et de l'évaluation du modèle.

## 3 Travaux connexes

Plusieurs chercheurs ont proposé des approches innovantes pour relever les défis de la détection des émotions dans des contextes peu dotés. Les efforts pour créer et annoter des jeux de données pour les langues à faibles ressources comprennent la tâche partagée AfriSenti-SemEval 2023, qui a fourni des jeux de données annotés pour des langues comme le haoussa et l'igbo (Raychawdhary et al., 2023a). Des techniques telles que l'apprentissage few-shot et zero-shot ont été employées pour augmenter les jeux de données et améliorer les performances des modèles dans des environnements pauvres en données (Agarwal et Abbas, 2025; Hasan et al., 2024).

Des modèles pré-entraînés comme mBERT, XLM-R et BanglaBERT ont été adaptés pour des langues peu dotées spécifiques, montrant une amélioration des performances dans les tâches de détection d'émotions (Raychawdhary et al., 2023b; Kabir et al., 2023; Raychawdhary et al., 2024). Des modèles hybrides combinant des caractéristiques de lexique avec des transformeurs ont également été explorés pour améliorer l'exactitude de la classification des émotions (Kabir et al., 2023). Des méthodes avancées telles que l'utilisation de modèles d'apprentissage profond (par exemple, les CNN, les DNN) et des approches hybrides (par exemple, TCSO-DGNN) ont été proposées pour mieux capturer les nuances émotionnelles dans le texte (Jadon et Kumar, 2023; Bao et Su, 0).

AfriBERTa, un modèle transformeur pré-entraîné sur un corpus diversifié de langues africaines, a montré des résultats prometteurs pour des tâches comme la classification de textes et la reconnaissance d'entités nommées en haoussa et dans d'autres langues africaines (Ogueji et al., 2021). Notre travail s'appuie sur ces avancées en effectuant un ajustement fin d'AfriBERTa pour la détection des émotions en haoussa, en répondant aux défis uniques du traitement des langues peu dotées.

Les orientations futures dans ce domaine incluent la détection d'émotions multimodales qui intègre des modalités de données supplémentaires (par exemple, audio, vidéo) pour compléter l'analyse textuelle (Sarbazi-Azad et al., 2021; Wang et Zhang, 2025), le développement de modèles interlingues et multilingues capables de généraliser à travers plusieurs langues peu dotées (Raychawdhary et al., 2023b, 2024), et l'examen des considérations éthiques liées à la vie privée des données, aux biais et au déploiement des systèmes de détection d'émotions dans divers contextes culturels (Agarwal et Abbas, 2025).

p02-01.png

Figure 1 : Distribution des émotions dans le jeu de données haoussa

## 4 Méthodologie - Configuration expérimentale

## 4.1 Préparation et prétraitement des données

Pour préparer les données pour l'entraînement, un pipeline de prétraitement a été mis en œuvre. Tout d'abord, les données de texte ont été nettoyées en les convertissant en minuscules et en supprimant les espaces supplémentaires. Cette étape a assuré la cohérence du format du texte et amélioré la tokenisation. Ensuite, les étiquettes encodées en one-hot ont été mappées à une seule étiquette entière représentant l'émotion dominante pour chaque échantillon de texte. Cette transformation a simplifié la tâche de classification en un problème multi-classes avec six classes.

## 4.2 Tokenisation et formatage du jeu de données

Les données textuelles prétraitées ont été tokenisées à l'aide du tokenizer AfriBERTa, un tokenizer pré-entraîné spécialement conçu pour les langues africaines, y compris le haoussa. Le tokeniseur a été configuré pour tronquer les séquences plus longues que 128 tokens et remplir les séquences plus courtes afin de garantir des tailles d'entrée uniformes. Le jeu de données tokenisé a ensuite été formaté en tenseurs PyTorch, contenant les colonnes input_ids, attention_mask et label. Cette étape a préparé les données pour l'entrée dans le modèle transformeur.

Tableau 1 : Exemples d'entrées du jeu de données de détection d'émotions en haoussa

p03-01.png

p03-02.png

Figure 2 : Aperçu du système de détection d'émotions multi-étiquettes

## 4.3 Sélection du modèle et ajustement fin

Le modèle AfriBERTa Small, une version compacte de l'architecture AfriBERTa, a été sélectionné pour cette tâche principalement en raison des limitations de calcul. Le modèle a été affiné pour la classification des séquences avec six étiquettes de sortie correspondant aux six émotions.

Le processus de réglage fin a été effectué à l'aide de l'API Hugging Face Trainer. Les arguments d'entraînement ont été configurés avec un taux d'apprentissage de 2e-5, une taille de lot de 8, et 5 époques. Pour optimiser l'entraînement, la précision mixte (fp16) a été activée, et un programme d'échauffement avec 500 étapes a été appliqué pour augmenter progressivement le taux d'apprentissage au début de l'entraînement.

Le modèle a été évalué sur l'ensemble de validation après chaque époque, et le meilleur modèle a été sauvegardé en fonction de l'exactitude de validation.

## 4.4 Métriques d'évaluation

Pendant l'entraînement, la performance du modèle a été évaluée à l'aide de métriques de classification standard : exactitude, précision, rappel et score F1. Ces métriques ont été calculées à l'aide de la fonction classification_report de la bibliothèque sklearn.metrics. L'évaluation a été réalisée sur l'ensemble de validation après chaque époque pour surveiller la progression du modèle et s'assurer qu'il apprenait efficacement.

## 4.5 Sauvegarde du modèle et inférence

Après ajustement fin, le modèle le mieux performant a été sauvegardé sur disque pour une utilisation ultérieure. Le modèle et le tokeniseur ont été sauvegardés. Pour l'inférence, le modèle a été chargé en utilisant l'API de pipeline de Hugging Face, ce qui a simplifié le processus de prédiction sur de nouveaux échantillons de texte. Le modèle a été testé sur un échantillon de texte haoussa, et l'émotion prédite a été affichée.

## 4.6 Prédictions des ensembles de tests

Pour évaluer la performance du modèle sur des données non vues et soumettre à la tâche 11 de SemEval 2025, des prédictions ont été faites sur l'ensemble de test. L'ensemble de test a été chargé à partir d'un fichier CSV, et le modèle a prédit l'émotion dominante pour chaque échantillon de texte. Les prédictions ont été converties en étiquettes encodées en one-hot et enregistrées dans un nouveau fichier CSV. Ce fichier contenait les échantillons de texte d'origine ainsi que les étiquettes d'émotion prédites, permettant une analyse et une évaluation plus poussées.

Tableau 2 : Métriques d'entraînement et de validation pour le modèle AfriBERTa finement ajusté

p04-01.png

p04-02.png

Figure 3 : Comparaison de la perte d'entraînement et de validation au fil des époques : Le graphique illustre la progression de la perte d'entraînement et de validation sur cinq époques. La perte d'entraînement diminue régulièrement, indiquant que le modèle apprend à partir des données. Cependant, la perte de validation diminue initialement mais fluctue par la suite, suggérant un éventuel surapprentissage ou des variations dans la performance de généralisation.

## 5 Résultats et discussion

Le modèle AfriBERTa affiné a démontré une amélioration constante au cours des époques d'entraînement, comme le montre le Tableau 2. Le modèle a atteint ses meilleures performances lors de la cinquième époque, avec une exactitude d'entraînement de 74,16 % et un score F1 de 73,93 %. Les scores de précision et de rappel étaient également élevés, à 75,15 % et 73,48 %, respectivement. Ces résultats indiquent que le modèle a appris efficacement à classer les émotions dans le texte en haoussa, malgré les défis posés par le déséquilibre des classes et les données bruitées.

De plus, le modèle a montré une progression régulière, la perte d'entraînement diminuant de 1,5168 à la première époque à 0,3385 à la cinquième époque. La perte de validation a également diminué initialement, mais s'est stabilisée autour de 0,8393 dans l'époque finale, ce qui suggère que le modèle a atteint un point de convergence. La performance du modèle sur l'ensemble de validation était cohérente avec les résultats d'entraînement, atteignant une exactitude de 74.00% et un score F1 de 73.50%, démontrant sa capacité à généraliser à des données non vues.

Le modèle a particulièrement bien performé sur des émotions comme la joie et la tristesse, qui étaient plus répandues dans l’ensemble de données. Cependant, il a eu quelques difficultés avec les émotions sous-représentées telles que la peur et le dégoût, probablement en raison de leur représentation limitée dans les données d'entraînement. Cela met en évidence l'importance de traiter le déséquilibre de classe dans les travaux futurs, potentiellement par des techniques telles que l'augmentation des données ou les fonctions de perte pondérée. Globalement, les résultats soulignent l'efficacité d'AfriBERTa pour la détection des émotions dans les langues peu dotées et fournissent une référence solide pour les recherches futures dans ce domaine.

## 6 Conclusion

Dans ce travail, nous avons affiné AfriBERTa pour la détection multi-étiquettes d'émotions dans des textes en haoussa, obtenant une exactitude de 74,00 % et un score F1 de 73,50 %. Le modèle a bien performé sur les émotions courantes comme la joie et la tristesse, mais a eu des difficultés avec les émotions sous-représentées telles que la peur et le dégoût, soulignant le défi du déséquilibre de classe. Notre approche démontre l'efficacité des modèles basés sur des transformateurs pour les tâches linguistiques à faibles ressources. Les travaux futurs pourraient aborder le déséquilibre de classe par l'augmentation des données ou des fonctions de perte pondérée et étendre ce travail à d'autres langues africaines. Cette étude fournit une référence solide pour la détection d'émotions en haoussa et contribue au développement de systèmes de TAL inclusifs.

## 7 Limitation

Une limitation majeure de ce travail est la variabilité dans les dialectes haoussa. L’ensemble de données représente principalement le haoussa standard, qui peut ne pas bien se généraliser aux dialectes régionaux ou aux variations informelles couramment utilisées dans les médias sociaux et les contextes conversationnels. Cela pourrait entraîner une mauvaise classification des émotions lors du traitement de textes provenant de dialectes sous-représentés.

Un autre défi est la généralité de l'ensemble de données. Bien que l'ensemble de données soit soigneusement organisé, il peut ne pas saisir pleinement la diversité des émotions exprimées dans différents contextes, comme le sarcasme, le mélange de codes avec l'anglais ou l'arabe et les expressions spécifiques à la culture. Cela limite la robustesse du modèle lorsqu'il est appliqué à des données réelles non vues.

De plus, les contraintes computationnelles ont influencé le choix du modèle AfriBERTa-small plutôt que des transformeurs de plus grande taille. Bien que cela garantisse l'efficacité, cela peut se faire au détriment d'une exactitude inférieure par rapport aux modèles de plus grande capacité. Le compromis entre l'efficacité de calcul et la performance du modèle est une considération clé pour le déploiement pratique.

Enfin, les modèles d’apprentissage profond manquent souvent d’interprétabilité, ce qui rend difficile d’expliquer pourquoi une émotion particulière a été prédite. Cela pourrait poser des défis dans les applications à enjeux élevés, telles que le suivi de la santé mentale ou la détection de crises, où la transparence est cruciale.

## Remerciements

Les auteurs remercient Google DeepMind pour une bourse d'étude.

## Références

Ritika Agarwal and Noorhan Abbas. 2025. Emotion detection in hindi language using gpt and bert. In Artificial Intelligence XLI, pages 105–118, Cham. Springer Nature Switzerland.

Fahd N. Al-Wesabi, Hala J. Alshahrani, Azza Elneil Osman, and Elmouez Samir Abd Elhameed. 2023. Low-resource language processing using improved deep learning with hunter–prey optimization algorithm. Mathematics, 11(21).

Dianqing Bao and Wen Su. 0. Optimizing deep learning-based natural language processing for sentiment analysis. International Journal of High Speed Electronics and Systems, 0(0):2540304.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2024. Ethnologue: Languages of the World, twenty-seventh edition. SIL International, Dallas, Texas. Online version: http://www.ethnologue.com.

Md. Arid Hasan, Shudipta Das, Afiyat Anjum, Firoj Alam, Anika Anjum, Avijit Sarker, and Sheak Rashed Haider Noori. 2024. Zero- and few-shot prompting with LLMs: A comparative study with fine-tuned models for Bangla sentiment analysis. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 17808–17818, Torino, Italia. ELRA and ICCL.

Anil Kumar Jadon and Suresh Kumar. 2023. A comparative study of cnns and dnns for emotion detection from text using tf-idf. In 2023 International Conference on Advances in Computation, Communication and Information Technology (ICAICCIT), pages 1329–1334.

Ahasan Kabir, Animesh Roy, and Zaima Taheri. 2023. BEmoLexBERT: A hybrid model for multilabel textual emotion classification in Bangla by combining transformers with lexicon features. In Proceedings of the First Workshop on Bangla Language Processing (BLP-2023), pages 56–61, Singapore. Association for Computational Linguistics.

Mounika Marreddy, Subba Reddy Oota, Lakshmi Sireesha Vakada, Venkata Charan Chinni, and Radhika Mamidi. 2022. Am i a resource-poor language? data sets, embeddings, models and analysis for four different nlp tasks in telugu language. ACM Trans. Asian Low-Resour. Lang. Inf. Process., 22(1).

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Nilanjana Raychawdhary, Amit Das, Sutanu Bhattacharya, Gerry Dozier, and Cheryl D. Seals. 2024. Optimizing multilingual sentiment analysis in low-resource languages with adaptive pretraining and strategic language selection. In 2024 IEEE 3rd International Conference on Computing and Machine Intelligence (ICMI), pages 1–5.

Nilanjana Raychawdhary, Amit Das, Gerry Dozier, and Cheryl D. Seals. 2023a. Seals_Lab at SemEval-2023 task 12: Sentiment analysis for low-resource African languages, Hausa and Igbo. In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), pages 1508–1517, Toronto, Canada. Association for Computational Linguistics.

Nilanjana Raychawdhary, Nathaniel Hughes, Sutanu Bhattacharya, Gerry Dozier, and Cheryl D. Seals. 2023b. A transformer-based language model for sentiment classification and cross-linguistic generalization: Empowering low-resource african languages. In 2023 IEEE International Conference on Artificial Intelligence, Blockchain, and Internet of Things (AIBThings), pages 1–5.

Saeed Sarbazi-Azad, Ahmad Akbari, and Mohsen Khazeni. 2021. Exaaec: A new multi-label emotion classification corpus in arabic tweets. In 2021 11th International Conference on Computer Engineering and Knowledge (ICCKE), pages 465–470.

Sanket Sonu, Rejwanul Haque, Mohammed Hasanuzzaman, Paul Stynes, and Pramod Pathak. 2022. Identifying emotions in code mixed Hindi-English tweets. In Proceedings of the WILDRE-6 Workshop within the 13th Language Resources and Evaluation Conference, pages 35–41, Marseille, France. European Language Resources Association.

Girija V R, Sudha T, and Riboy Cheriyan. 2023. Analysis of sentiments in low resource languages: Challenges and solutions. In 2023 IEEE International Conference on Recent Advances in Systems Science and Engineering (RASSE), pages 1–6.

Jing Wang and Ci Zhang. 2025. Cross-modality fusion with eeg and text for enhanced emotion detection in english writing. Frontiers in Neurorobotics, 18.

H. Ekkehard Wolff. 2024. Hausa language. Encyclopedia Britannica. Accessed: 2024-10-13.
