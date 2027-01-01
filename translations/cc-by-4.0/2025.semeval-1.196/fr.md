> Machine translation (fr) of "Tewodros at SemEval-2025 Task 11: Multilingual Emotion Intensity Detection using Small Language Models" by Mikiyas Eyasu, Wendmnew Sitot Abebaw, Nida Hafeez, Fatima Uroosa, Tewodros Achamaleh Bizuneh, Grigori Sidorov, Alexander Gelbukh, https://aclanthology.org/2025.semeval-1.196/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Tewodros à la tâche 11 de SemEval-2025 : Détection multilingue de l'intensité émotionnelle à l'aide de petits modèles de langage

Mikiyas Eyasu, Wendmnew Sitot Abebaw, Nida Hafeez, Fatima Uroosa, Tewodros Achamaleh Bizuneh, Grigori Sidorov, Alexander Gelbukh

**Affiliations**  
Mikiyas Mebiratu2,*, Wendmnew Sitot Abebaw2,*, Nida Hafeez1, Fatima Uroosa1  
Tewodros Achamaleh1, Grigori Sidorov1, Alexander Gelbukh1,  
1Instituto Politécnico Nacional, Centro de Investigación en Computación, Mexico City, Mexico  
2Wolkite University, Department of Information Technology, Wolkite, Ethiopia  
2Woldia University, Woldia, Ethiopia  
*Equal contribution. Corr. email: 

## Résumé

Les émotions jouent un rôle fondamental dans le processus de prise de décision, façonnant les actions humaines dans diverses disciplines. L'utilisation extensive des approches de détection de l'intensité des émotions a généré un intérêt de recherche substantiel au cours des dernières années. La détection multi-étiquettes de l'intensité émotionnelle efficace reste insatisfaisante même pour les langues bien dotées, avec un écart de performance substantiel entre les langues bien dotées et les langues sous-dotées. L’équipe Tewodros a participé à la tâche 11 de SemEval-2025, piste B, en se concentrant sur la détection de l’intensité des émotions à base de texte. Notre travail a impliqué la détection d'intensité d'émotion multi-label dans trois langues: l'amharique, l'anglais et l'espagnol, en utilisant les modèles (afro-xlmr-large-76L), (DeBERTa-v3-base) et (BERT-base-Spanish-wwm-uncased). Les modèles ont obtenu un score F1 moyen de 0,6503 pour l'amharique, 0,5943 pour l'anglais et un score d'exactitude de 0,6228 pour l'espagnol. Ces résultats démontrent l'efficacité de nos modèles à capturer l'intensité émotionnelle à travers plusieurs langues.

## 1 Introduction

L’ère numérique moderne permet aux utilisateurs d’exprimer librement leurs sentiments, leurs attitudes et leurs opinions par le biais de sites Web, de microblogs et de plateformes de médias sociaux (Wiebe et coll., 2005; Mohammad et Kiritchenko, 2018; Mohammad et coll., 2018a; Acheampong et coll., 2020; Andalibi et Buss, 2020; Rodríguez-Ibánez et coll., 2023). Cela a accru l’intérêt pour l’extraction des sentiments et des émotions des utilisateurs envers les événements à différentes fins, notamment la surveillance des médias sociaux, l’analyse des produits, les promotions politiques, l’analyse des commentaires des clients et la recherche marketing (Nandwani et Verma, 2021; Naidoo et al., 2022; Shehu, 2023; Kusal et al., 2023a; Achamaleh et al., 2025). Le langage n'est pas seulement un moyen de communication, mais aussi un moyen d'exprimer les émotions, les sentiments et leur intensité (Richards, 2022).

La tâche de classification des émotions dans le cadre du TAL constitue un défi complexe qui consiste à attribuer des étiquettes émotionnelles à des textes afin de révéler l'état mental précis des auteurs/utilisateurs (Alswaidan et Menai, 2020; Tao et Fang, 2020; Mohammad, 2022; Saffar et al., 2023). Le défi de la détection des émotions dépasse l'analyse de sentiments (Birjali et al., 2021) car les émotions couvrent un large spectre et un seul texte peut contenir plusieurs sentiments, tandis que les différences culturelles et linguistiques influencent l'interprétation et la transférabilité (Yu, 2022; Kusal et al., 2023b; Wang et al., 2024b).

La classification multi-étiquettes des émotions (MLEC) (Ameer et al., 2020; Deng and Ren, 2020; Liu et al., 2023) consiste à analyser des expressions émotionnelles complètes dans le contenu écrit, démontrant ainsi sa valeur en tant que tâche complexe mais fondamentale de traitement automatique des langues (TAL) car un texte peut transmettre diverses émotions simultanées. La classification multi-étiquettes diffère de la classification à étiquette unique en permettant aux instances de posséder différents niveaux de mélange d'émotions de l'ensemble complet des émotions (Belay et al., 2024). Différents algorithmes d’apprentissage automatique (ML) (Azari et al., 2020; Alslaity et Orji, 2024) tels que Naive Bayes (NB), k-nearest neighbors et Support Vector Machines (SVM) ont été appliqués pour résoudre les problèmes de classification des émotions, incorporant souvent des caractéristiques linguistiques et contextuelles pour de meilleures performances.

La méthode de détection des émotions dans les systèmes à grains grossiers n'identifie que les émotions et ignore leur niveau d'intensité. Les approches traditionnelles de classification des émotions peuvent déterminer si une phrase exprime de la joie ou de la tristesse, mais ne quantifient pas l'intensité de l'émotion (Setiawan et Chowanda, 2023). La détection fine de l'intensité des émotions vise à capturer ces variations, ce qui est crucial pour distinguer les phrases avec la même émotion mais des intensités différentes. La détection de l'intensité émotionnelle nécessite d'identifier les mots d'intensité et d'autres facteurs linguistiques qui influencent le degré d'émotion exprimé dans le texte (Mashal et Asnani, 2017; Chutia et Baruah, 2024).

Malgré la recherche croissante dans ce domaine, la plupart des études se concentrent sur les langues riches en données en raison de l’indisponibilité d’ensembles de données pour les langues à données rares (Magueresse et al., 2020; Abiola et al., 2025b,a). Cet écart a conduit à des avancées limitées dans la détection de l'intensité émotionnelle pour les langues parlées dans des régions linguistiquement diverses telles que l'Afrique et l'Asie, qui comptent ensemble plus de 4 000 langues (Irwin, 2020; Welmers, 2024).

Les organisateurs de l'atelier ont lancé SemEval-2025 Task 11: Bridging the Gap in Text-Based Emotion Detection (Track B) en réponse à la lacune actuelle de la recherche. La tâche sert de plate-forme de recherche qui permet aux scientifiques et aux chercheurs de construire et d'évaluer des méthodes de détection de l'intensité des émotions multi-étiquettes tout en ciblant l'écart entre les langues avec des ressources linguistiques variables.

## 2 Revue de la littérature

Le processus de classification des émotions (EC) analyse les indicateurs verbaux et non verbaux, y compris le texte et les expressions faciales, ainsi que le langage corporel et la parole, pour déterminer l'état émotionnel d'un sujet (Dadebayev et al., 2022; A.V. et al., 2024). L'objectif principal de l'EC consiste à détecter les émotions par la catégorisation à travers les expressions textuelles, y compris la colère, le dégoût et la peur, ainsi que le bonheur, la tristesse et la surprise. Les psychologues débattent des émotions essentielles, mais différents cadres psychologiques proposent entre six et vingt émotions comme noyau (Plutchik, 1980; Frijda, 1988; Parrot, 2001; Russell, 2003).

Plusieurs modèles dimensionnels de l'émotion ont été développés, mais seul un nombre limité persiste comme cadres dominants. Le modèle Circumplex (Russell, 2005) présente huit groupes émotionnels établis à travers 28 mots émotionnels, et le modèle Positive-and Negative-Activation (PANA) démontre une émotion allant d'une activation positive élevée à une activation positive faible (Watson et Tellegen, 1985). La plupart des chercheurs en recherche basée sur l'émotion continuent d'utiliser le modèle d'Ekman (Ekman, 1992) pour diviser les émotions en six catégories principales qui incluent la joie, la surprise, le bonheur, la colère, la tristesse, le dégoût, et aussi la peur (Hoemann et al., 2020).

La communauté de recherche a créé des solutions de text mining pour analyser les émotions sur les média sociaux (Goldenberg et Willer, 2023), notamment Twitter, par le biais de stratégies d'apprentissage automatique Naïve Bayes (Wikarsa et Thahir, 2015; Mohammad et Bravo-Marquez, 2017). Le marquage des émotions dans les actualités en ligne à travers des systèmes multi-sources est abordé par des chercheurs qui introduisent un modèle de régression logistique à deux couches dans leur approche (Yu et al., 2015; Bostan et Klinger, 2019). La recherche en classification des émotions a connu plusieurs développements en intégrant des n-grammes de mots et de caractères (Mohammad, 2012) avec des lexiques de sentiments et d'émotions (Mohammad et al., 2015) ainsi que des modèles de réseaux de neurones artificiels (Felbo et al., 2017; Köper et al., 2017).

Il y a eu une accentuation accrue dans la recherche en TAL (Graterol et al., 2021) qui intègre les grands modèles de langage (LLMs) pour l'identification des émotions, principalement au sein des langues riches en données et des langues pauvres en données (Belay et al., 2024; Muhammad et al., 2025c; Tonja et al., 2024). EmoBench représente une nouvelle méthode d'évaluation qui teste les LLM pour détecter les origines émotionnelles dans les langues anglaise et chinoise, comme décrit par (Sabour et al., 2024). (Liu et al., 2024) ont proposé des EmoLLMs, en ajustant finement des LLM open source pour l'analyse affective et la prédiction des émotions. Les chercheurs (Cageggi et al., 2023) ont appliqué un ajustement fin du modèle MT5 avant de procéder à des évaluations de FLAN et de ChatGPT par le biais d'instructions few-shot pour la classification multi-étiquettes des émotions.

Les jeux de données de classification d'émotions les plus utilisés existent, notamment : (Wang et al., 2024a) SemEval-2024 Task 3, (Muhammad et al., 2025c) SemEval Task 11, (Muhammad et al., 2025b,a) BRIGHTER, (Bianchi et al., 2022) Multilingual Emotion Prediction (XLM-EMO), (Ameer et al., 2023) WASSA 2023 Shared Task 2, (Ciobotaru et al., 2022) Romanian Emotion Dataset (REDv2), (Demszky et al., 2020) GoEmotions, et Balanced Multi-Label Emotional Tweets (BMET) (Huang et al., 2021).

La détection de l'intensité émotionnelle dans le texte (Zad et al., 2021) est devenue une capacité centrale du processus de classification émotionnelle multi-étiquettes (MLEC) pour identifier les niveaux émotionnels (Ameer et al., 2020). Le SemEval-2018 Task 1 (Mohammad et al., 2018b) ainsi que le Multimodal Multi-label Emotion, Intensity, and Sentiment Dialogue Dataset (MEISD) (Firdaus et al., 2020) et EmoInHindi (Singh et al., 2022) illustrent des exemples de classification des émotions.

Le développement de l'analyse des émotions par des techniques d'apprentissage profond signifie une préférence croissante pour des méthodes sophistiquées de détection des émotions. Distinguer les phrases de la même catégorie d'émotion nécessite d'examiner leur force émotionnelle car l'intensité joue un rôle vital dans ces cas (Htait et al., 2016; Refaee et Rieser, 2016; Lenc et al., 2016). L'intensité des mots individuels sert d'approche pour mesurer l'intensité au niveau de la phrase puisque les mots qui partagent des significations apparentées poussent la force émotionnelle soit vers le haut, soit vers le bas (Alejo et al., 2020).

La détection de l’intensité émotionnelle dans les documents textuels demeure un sujet que les chercheurs ont étudié comparativement moins que l’intensité des sentiments (Alm et coll., 2005; Aman et Szpakowicz, 2007; Bollen et coll., 2009; Neviarouskaya et coll., 2009; Brooks et coll., 2013). Cette lacune dans la recherche a été comblée par plusieurs études notables. L'approche semi-supervisée définit une échelle d'intensité des adjectifs par l'analyse contextuelle de mots à haute intensité (Sharma et al., 2015). Les sciences ont étudié des approches automatisées pour le marquage de l'intensité émotionnelle dans les phrases avec WordNet Affect parallèlement à la désambiguïsation du sens des mots (de Albornoz et al., 2010). Ces techniques de recherche visent à établir des méthodes quantitatives qui identifient les niveaux d'intensité émotionnelle dans un contenu textuel donné.

La première tentative majeure pour introduire l'annotation de l'intensité émotionnelle s'est produite lorsque (Strapparava et Mihalcea, 2007) ont participé aux compétitions de tâches partagées de SemEval-2007. L'étude a utilisé une échelle continue de 0 à 100 grâce à laquelle les annotateurs ont évalué les émotions présentes dans les titres de journaux. Le développement de l'évaluation de l'intensité émotionnelle à un niveau granulaire rencontre encore des difficultés de collecte spécifiques. Le processus fait face à des problèmes majeurs car différents annotateurs ont tendance à évaluer le même texte avec des scores sensiblement différents (une personne a attribué 79 tandis qu'une autre n'a donné que 62).

Les chercheurs ont réalisé des progrès importants en matière de classification des émotions, mais leurs travaux se concentrent principalement sur les langues bien dotées (Strapparava et Mihalcea, 2007 ; Seyeditabari et al., 2018 ; Chatterjee et al., 2019 ; Kumar et al., 2022), tandis que l'investigation de la détection des émotions au sein des langues éthiopiennes ainsi que d'autres langues peu dotées reste rare (Muhammad et al., 2025b). Les jeux de données de référence apparaissent principalement pour l'anglais ainsi que pour les langues populaires, ce qui entrave une généralisation appropriée des résultats de la recherche dans divers contextes linguistiques (Yimam et al., 2020 ; Tela et al., 2020 ; Muhammad et al., 2023). Les ensembles de données actuels sur les émotions proviennent de corpus de textes à source unique, ce qui affecte leur représentativité, tandis que les LLM de pointe pour la classification des émotions multi-étiquettes et multilingues restent des domaines sous-explorés (Yimam et al., 2021). Notre équipe étend cette recherche sur la piste B de SemEval 2025 Task 11 pour combler les lacunes existantes dans la détection de l'intensité des émotions. La tâche d'évaluation nécessite une annotation des émotions avec des niveaux perçus d'intensité, qui vont de 0 pour aucune émotion à 3 pour une intensité élevée selon la tristesse, la peur, etc. Pour détecter l’intensité des émotions dans les langues à ressources élevées et faibles, ce travail examine des méthodes et des ensembles de données et démontre les résultats. En nous appuyant sur la littérature existante, il est de notre intention de contribuer par des approches culturellement informées pour améliorer l'efficacité de cette tâche.

## 3 Méthodologie

La méthodologie de recherche comprenait des procédures de prétraitement des données, d'extraction des caractéristiques et de classification des textes sur des données textuelles collectées à partir de diverses sources en anglais, en espagnol et en amharique. Les données ont été divisées en trois ensembles distincts : entraînement, développement et test. Chaque échantillon a été étiqueté avec l'un des six états émotionnels : surprise, colère, joie, peur, dégoût, joie et tristesse. Nous avons chargé les données via Pandas pour examiner sa structure tout en confirmant l'existence d'attributs essentiels. Nous avons déterminé les fréquences d'émotion à travers les fonctions value_count.

Le processus d'ingénierie des caractéristiques a impliqué la technique de tokenisation par bigrammes de CountVectorizer, ainsi qu'une sélection des 90 meilleurs bigrammes par langue pour améliorer la représentation de l'entrée. La conception du modèle incluait des dispositions qui lui permettaient de détecter des motifs linguistiques importants, indépendamment de la langue du texte.

L'architecture du modèle incorporait Afro-XLMR-Large-76L pour l'amharique, DeBERTa-v3-Base pour l'anglais et BERT-Base-Spanish-WWM-Uncased pour l'espagnol. Différentes méthodes de tokenisation appliquées aux données textuelles par le biais de tokeniseurs spécifiques au modèle ont abouti à des jeux de données Hugging Face à des fins d'entraînement. La vitesse d'apprentissage a été accélérée en utilisant fp16=True pendant les opérations de précision mixte. Le processus d'entraînement a employé 16 échantillons par lot et a fixé le taux d'apprentissage à 2e-5. Une classe Trainer et un module CrossEntropyLoss ont permis le calcul des poids de classe pour équilibrer la distribution des classes dans le processus d'entraînement. Le processus d'entraînement a duré 20 époques grâce à l'arrêt précoce pour éviter le surapprentissage. Plusieurs métriques de performance, y compris l'exactitude, le score F1 macro et le score F1 par étiquette, ont servi à évaluer la performance du modèle lors de l'évaluation.

p04-01.png

Figure 1 : Comparaison des scores F1 des langues anglaise, espagnole et amharique à partir de l'ensemble de développement

## 4 Analyse des ensembles de données

L’ensemble de données SemEval 2025 Task 11, Track B (Détection de l’intensité émotionnelle), provient de l’article (Belay et al., 2024). L'ensemble de données fournit des scores d'intensité étiquetés pour la joie, la tristesse, la peur, la colère, la surprise et le dégoût. Notre analyse se concentre sur l'examen de trois langues: l'anglais, l'espagnol et l'amharique, qui représentent un mélange de contextes linguistiques à ressources élevées et à faibles ressources. L'ensemble de données est compilé à partir de diverses sources, y compris les portails d'information X (anciennement Twitter), YouTube et Facebook, capturant un mélange d'expressions émotionnelles formelles et informelles. Les données des médias sociaux posent des défis distincts, tels que l'utilisation d'abréviations, de formulations informelles et de variations extrêmes de l'intensité émotionnelle, tandis que les articles de presse présentent généralement des tons émotionnels structurés et neutres. Le Tableau 1 démontre la distribution des émotions à travers les jeux de données (Train et Dev) pour l'espagnol, l'anglais et l'amharique, illustrant l'intensité variable de toutes les 6 statistiques émotionnelles. Grâce à cette analyse, nous cherchons à combler l'écart dans la détection de l'intensité émotionnelle pour les langues riches en données et les langues pauvres en données, en veillant à ce que les modèles traitent efficacement les diverses structures grammaticales et les nuances culturelles dans l'expression émotionnelle.

## 5 Configuration expérimentale

Notre expérience a utilisé une séparation d'entraînement-validation sur l'ensemble de données pour assurer une distribution équilibrée des étiquettes d'intensité émotionnelle pour les six émotions perçues: joie, tristesse, peur, colère, surprise et dégoût. Des techniques de prétraitement spécifiques à la langue ont été appliquées pour traiter les variations spécifiques à la plateforme et les modèles ont été entraînés dans un environnement de calcul haute performance pour un entraînement efficace. Pour l'entraînement des modèles, nous avons affiné Afro-XLMR-Large-76L, DeBERTa-v3-Base et BERT-Base-Spanish-WWM-Uncased, exploitant leurs capacités en détection d'émotions multilingues et spécifiques à la langue. Chaque modèle a été initialisé avec des poids pré-entraînés et affiné sur le jeu de données pour capturer des schémas émotionnels nuancés dans les six catégories d'émotions. Pour évaluer la performance des modèles, nous avons développé un pipeline d'évaluation complet, utilisant l'exactitude, le score F1 et la corrélation de Pearson comme métriques clés pour évaluer l'efficacité de la détection de l'intensité émotionnelle. La généralisation a été testée sur des données de test non vues provenant de différentes plateformes et contextes. De plus, nous avons également intégré des plongements indépendants de la langue pour améliorer la robustesse dans plusieurs langues. Les hyperparamètres des modèles ont été optimisés par ajustement expérimental pour équilibrer la précision et l'efficacité computationnelle dans la détection de la joie, de la tristesse, de la peur, de la colère, de la surprise et du dégoût dans divers contextes textuels.

p04-02.png

Figure 2 : Comparaison des scores de précision et de rappel des langues amharique, anglaise et espagnole à partir de l'ensemble de développement

## 6 Résultats

Notre évaluation se concentre sur la mesure de l'efficacité du modèle pour détecter l'intensité des émotions dans les trois langues : anglais, espagnol et amharique. Nous avons utilisé la corrélation de Pearson (r) comme métrique clé pour évaluer l'alignement entre les scores d'intensité émotionnelle prédits et les annotations de référence. Le tableau 2 résume les performances du modèle pour les six émotions : joie, surprise, peur, colère, dégoût et tristesse, sur la base de l'ensemble de test fourni par les organisateurs de l'atelier. Dans l'ensemble, le modèle a obtenu ses meilleures performances en amharique, suivi de l'espagnol et de l'anglais, ce qui suggère sa capacité à capturer les variations d'intensité émotionnelle même dans une langue à faibles ressources. Ces résultats soulignent la capacité du modèle à généraliser à travers différentes langues, malgré les variations dans les ressources linguistiques et la disponibilité des données. Les figures 1 et 2 présentent les scores F1, précision et rappel pour les trois langues, tandis que le tableau 3 présente le score F1 pour chaque langue.

p05-01.png

Tableau 1 : Répartition des émotions à travers les jeux de données (Entraînement et Développement) pour l'espagnol, l'anglais et l'amharique.

p05-02.png

Tableau 2 : Scores d'émotion selon différentes langues

p05-03.png

Tableau 3: Résultats obtenus à partir de l'ensemble de tests pour l'intensité des émotions.

## 7 Discussion

Les scores F1 d'AfroXLMR-Base ont atteint leurs plus hauts niveaux dans toutes les langues, en particulier l'amharique et l'espagnol, ce qui prouve ses puissantes capacités multilingues. DeBERTa a réussi dans les ensembles de données en anglais, mais a rencontré des difficultés avec les langues disposant de moins de ressources disponibles. Le modèle basé sur BERT pour l'espagnol a bien fonctionné pour les tâches en espagnol mais a affiché une faible capacité de traduction entre les langues. La performance des modèles a surtout souffert en raison du déséquilibre des classes lors de l'identification des émotions rares, y compris le dégoût et la surprise. Les modèles Transformer ont démontré des performances supérieures aux approches traditionnelles d’apprentissage profond, car AfroXLMR a obtenu les meilleurs résultats en termes de précision et de mesures de rappel. Le programme de recherche devrait englober le pré-entraînement basé sur les émotions et les approches pour traiter les classes déséquilibrées. Le tableau 3 résume les résultats du modèle.

## 7.1 Analyse des erreurs

La plupart des erreurs de classification se sont produites en amharique, indiquant des difficultés avec les langues à faibles ressources et des problèmes de déséquilibre de classe. Le meilleur score F1 d’AfroXLMR ne pouvait pas l’empêcher de confondre des émotions avec des niveaux d’intensité similaires, en particulier entre la tristesse et la peur. DeBERTa a fait des erreurs fréquentes en anglais en étiquetant des émotions fortes comme modérées puisqu'elles étaient écrites avec des indicateurs subtils. Les prédictions espagnoles affichaient des interprétations erronées entre les catégories de joie et de surprise en raison de schémas similaires dans la langue. L'exactitude de la détection a besoin d'un meilleur ajustement fin des modèles ainsi que de caractéristiques émotionnelles supplémentaires et de jeux de données d'entraînement équilibrés pour atteindre des résultats supérieurs dans la détection multilingue de l'inscription émotionnelle.

## 8 Conclusion

Ce travail de recherche a utilisé des modèles transformeurs qui ont été spécifiquement affinés pour l'amharique, l'anglais et l'espagnol afin de comprendre l'intensité émotionnelle à travers les trois langues. Le processus de recherche a inclus le prétraitement du texte ainsi que l'ingénierie des caractéristiques avant l'entraînement des modèles Afro-XLMR-Large-76L, DeBERTa-v3-Base et BERT-Base-Spanish-WWM-Uncased. Les modèles testés ont montré une performance supérieure pour la détection des variations d'intensité émotionnelle en amharique avec un score F1 de 0,6503, suivie de l'espagnol avec un score F1 de 0,6228, et de l'anglais avec un score F1 de 0,5943. Bien que nos modèles fonctionnent bien dans plusieurs langues, la détection des émotions sous-représentées et des langues à faibles ressources reste un défi. Les travaux futurs devraient se concentrer sur l'exploration des techniques d'augmentation des données et le développement de cadres d'adaptation pour obtenir de meilleurs résultats avec des approches de fusion multilingue. Ces avancées permettront de renforcer davantage la détection de l'intensité émotionnelle, assurant des prédictions plus robustes et précises dans divers contextes linguistiques et culturels.

## Remerciements

Le travail a été réalisé avec le soutien partiel du gouvernement mexicain grâce à la subvention A1-S-47854 de CONACYT, Mexique, les subventions 20241816, 20241819 et 20240951 de la Secretaría de Investigación y Posgrado de l'Instituto Politécnico Nacional, Mexique. Les auteurs remercient le CONACYT pour les ressources informatiques mises à leur disposition par le biais de la Plataforma de Aprendizaje Profundo para Tecnologías del Lenguaje du Laboratorio de Supercómputo de l'INAOE, Mexique, et reconnaissent le soutien de Microsoft par le biais du Microsoft Latin America PhD Award.

## Références

Tolulope Olalekan Abiola, Tewodros Achamaleh Bizuneh, Oluwatobi Joseph Abiola, Temitope Olasunkanmi Oladepo, Olumide Ebenezer Ojo, Grigori Sidorov, and Olga Kolesnikova. 2025a. CIC-NLP at GenAI detection task 1: Leveraging DistilBERT for detecting machine-generated text in English. In Proceedings of the 1stWorkshop on GenAI Content Detection (GenAIDetect), pages 271–277, Abu Dhabi, UAE. International Conference on Computational Linguistics.

Tolulope Olalekan Abiola, Tewodros Achamaleh Bizuneh, Fatima Uroosa, Nida Hafeez, Grigori Sidorov, Olga Kolesnikova, and Olumide Ebenezer Ojo. 2025b. CIC-NLP at GenAI detection task 1: Advancing multilingual machine-generated text detection. In Proceedings of the 1stWorkshop on GenAI Content Detection (GenAIDetect), pages 262–270, Abu Dhabi, UAE. International Conference on Computational Linguistics.

Tewodros Achamaleh, Nida Hafeez, Mikiyas Mebraihtu, Fatima Uroosa, and Grigori Sidorov. 2025. CIC-NLP@DravidianLangTech-2025: Fake News Detection in Dravidian Languages. In Proceedings of the Fifth Workshop on Speech, Vision, and Language Technologies for Dravidian Languages (DravidianLangTech-2025) at NAACL 2025. Association for Computational Linguistics. To appear.

Francisca Adoma Acheampong, Chen Wenyu, and Henry Nunoo-Mensah. 2020. Text-based emotion detection: Advances, challenges, and opportunities. Engineering Reports, 2(7):e12189.

Irean Navas Alejo, Toni Badia, and Jeremy Barnes. 2020. Cross-lingual emotion intensity prediction. arXiv preprint arXiv:2004.04103.

Cecilia Ovesdotter Alm, Dan Roth, and Richard Sproat. 2005. Emotions from text: Machine learning for text-based emotion prediction. In Proceedings of the Joint Conference on HLT–EMNLP, Vancouver, Canada.

Alaa Alslaity and Rita Orji. 2024. Machine learning techniques for emotion detection and sentiment analysis: Current state, challenges, and future directions. Behaviour Information Technology, 43(1):139–164.

Nourah Alswaidan and Mohamed El Bachir Menai. 2020. A survey of state-of-the-art approaches for emotion recognition in text. Knowledge and Information Systems, 62(8):2937–2987.

Saima Aman and Stan Szpakowicz. 2007. Identifying expressions of emotion in text. In Text, Speech and Dialogue, volume 4629 of Lecture Notes in Computer Science, pages 196–205. Springer.

Iqra Ameer, Noman Ashraf, Grigori Sidorov, and Helena Gómez Adorno. 2020. Multi-label emotion classification using content-based features in twitter. Computación y Sistemas, 24(3):1159–1164.

Iqra Ameer, Necva Bölücü, Hua Xu, and Ali Al Bataineh. 2023. Findings of wassa 2023 shared task: Multi-label and multi-class emotion classification on code-mixed text messages. In Proceedings of the 13th Workshop on Computational Approaches to Subjectivity, Sentiment & Social Media Analysis, pages 587–595, Toronto, Canada.

Nazanin Andalibi and Justin Buss. 2020. The human in emotion recognition on social media: Attitudes, outcomes, risks. In Proceedings of the 2020 CHI Conference on Human Factors in Computing Systems, pages 1–16. ACM.

Geetha A.V., Mala T., Priyanka D., and Uma E. 2024. Multimodal emotion recognition with deep learning: Advancements, challenges, and future directions. Information Fusion, 105:102218.

Bahar Azari, Christiana Westlin, Ajay B. Satpute, J. Benjamin Hutchinson, Philip A. Kragel, Katie Hoemann, Zulqarnain Khan, et al. 2020. Comparing supervised and unsupervised approaches to emotion categorization in the human brain, body, and subjective experience. Scientific Reports, 10(1):20284.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philipp Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2024. Evaluating the capabilities of large language models for multi-label emotion understanding. arXiv preprint.

Federico Bianchi, Debora Nozza, and Dirk Hovy. 2022. Xlm-emo: Multilingual emotion prediction in social media text. In Proceedings of the 12th Workshop on Computational Approaches to Subjectivity, Sentiment & Social Media Analysis, pages 195–203, Dublin, Ireland.

Marouane Birjali, Mohammed Kasri, and Abderrahim Beni-Hssane. 2021. A comprehensive survey on sentiment analysis: Approaches, challenges and trends. Knowledge-Based Systems, 226:107134.

Johan Bollen, Huina Mao, and Alberto Pepe. 2009. Modeling public mood and emotion: Twitter sentiment and socio-economic phenomena. In Proceedings of the Fifth International Conference on Weblogs and Social Media, pages 450–453.

Laura Ana Maria Bostan and Roman Klinger. 2019. Exploring fine-tuned embeddings that model intensifiers for emotion analysis. In Proceedings of the Tenth Workshop on Computational Approaches to Subjectivity, Sentiment and Social Media Analysis, pages 25–34, Minneapolis, USA. Association for Computational Linguistics.

Michael Brooks, Katie Kuksenok, Megan K. Torkildson, Daniel Perry, John J. Robinson, Taylor J. Scott, Ona Anicello, Ariana Zukowski, and Harris. 2013. Statistical affect detection in collaborative chat. In Proceedings of the 2013 Conference on Computer Supported Cooperative Work, pages 317–328, San Antonio, Texas, USA.

Gioele Cageggi, Emanuele Di Rosa, and Asia Uboldi. 2023. App2check at emit: Large language models for multilabel emotion classification. In Proceedings of the Eighth Evaluation Campaign of Natural Language Processing and Speech Tools for Italian. Final Workshop, Parma, Italy.

Ankush Chatterjee, Kedhar Nath Narahari, Meghana Joshi, and Puneet Agrawal. 2019. Semeval-2019 task 3: Emocontext contextual emotion detection in text. In Proceedings of the 13th International Workshop on Semantic Evaluation, pages 39–48, Minneapolis, Minnesota, USA. Association for Computational Linguistics.

Tulika Chutia and Nomi Baruah. 2024. Text-based emotion detection: A review. International Journal of Digital Technologies, 3(I).

Alexandra Ciobotaru, Mihai Vlad Constantinescu, Liviu P. Dinu, and Stefan Dumitrescu. 2022. Red v2: Enhancing red dataset for multi-label emotion detection. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 1392–1399, Marseille, France.

Didar Dadebayev, Wei Wei Goh, and Ee Xion Tan. 2022. Eeg-based emotion recognition: Review of commercial eeg devices and machine learning techniques. Journal of King Saud University - Computer and Information Sciences, 34(7):4385–4401.

Jorge Carrillo de Albornoz, Laura Plaza, and Pablo Gervás. 2010. Improving emotional intensity classification using word sense disambiguation. Research in Computing Science, 46:131–142. Special Issue: Natural Language Processing and its Applications.

Dorottya Demszky, Dana Movshovitz-Attias, Jeongwoo Ko, Alan Cowen, Gaurav Nemade, and Sujith Ravi. 2020. Goemotions: A dataset of fine-grained emotions. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4040–4054, Online.

Jiawen Deng and Fuji Ren. 2020. Multi-label emotion detection via emotion-specified feature extraction and emotion correlation learning. IEEE Transactions on Affective Computing, 14(1):475–486.

Paul Ekman. 1992. An argument for basic emotions. Cognition and Emotion, 6(3):169–200.

Bjarke Felbo, Alan Mislove, Anders Søgaard, Iyad Rahwan, and Sune Lehmann. 2017. Using millions of emoji occurrences to learn any-domain representations for detecting sentiment, emotion and sarcasm. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pages 1615–1625, Copenhagen, Denmark. Association for Computational Linguistics.

Mauajama Firdaus, Hardik Chauhan, Asif Ekbal, and Pushpak Bhattacharyya. 2020. Meisd: A multimodal multi-label emotion, intensity and sentiment dialogue dataset for emotion recognition and sentiment analysis in conversations. In Proceedings of the 28th International Conference on Computational Linguistics, pages 4441–4453, Barcelona, Spain.

Nico H. Frijda. 1988. The laws of emotion. American Psychologist, 43(5):349.

Amit Goldenberg and Robb Willer. 2023. Amplification of emotion on social media. Nature Human Behaviour, 7(6):845–846.

Wilfredo Graterol, Jose Diaz-Amado, Yudith Cardinale, Irvin Dongo, Edmundo Lopes-Silva, and Cleia Santos-Libarino. 2021. Emotion detection for social robots based on nlp transformers and an emotion ontology. Sensors, 21(4):1322.

Katie Hoemann, Rachel Wu, Vanessa LoBue, Lisa M. Oakes, Fei Xu, and Lisa Feldman Barrett. 2020. Developing an understanding of emotion categories: Lessons from objects. Trends in Cognitive Sciences, 24(1):39–51.

Amal Htait, Sebastien Fournier, and Patrice Bellot. 2016. Lsis at semeval-2016 task 7: Using web search engines for english and arabic unsupervised sentiment intensity prediction. In Proceedings of SemEval-2016, pages 469–473, San Diego, California.

Chenyang Huang, Amine Trabelsi, Xuebin Qin, Nawshad Farruque, Lili Mou, and Osmar Zaïane. 2021.

Seq2emo: A sequence to multi-label emotion classification model. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 4717–4724, Online.

Harry Irwin. 2020. Communicating with Asia: Understanding People and Customs. Routledge.

Shivani Kumar, Anubhav Shrimal, Md Shad Akhtar, and Tanmoy Chakraborty. 2022. Discovering emotion and reasoning its flip in multi-party conversations using masked memory network and transformer. Knowledge-Based Systems, 240:108112.

Sheetal Kusal, Shruti Patil, Jyoti Choudrie, Ketan Kotecha, Deepali Vora, and Ilias Pappas. 2023a. A systematic review of applications of natural language processing and future challenges with special emphasis in text-based emotion detection. Artificial Intelligence Review, 56(12):15129–15215.

Sheetal Kusal, Shruti Patil, Jyoti Choudrie, Ketan Kotecha, Deepali Vora, and Ilias Pappas. 2023b. A systematic review of applications of natural language processing and future challenges with special emphasis in text-based emotion detection. Artificial Intelligence Review, 56(12):15129–15215.

Maximilian Köper, Evgeny Kim, and Roman Klinger. 2017. Ims at emoint-2017: Emotion intensity prediction with affective norms, automatically extended resources and deep learning. In Proceedings of the 8th Workshop on Computational Approaches to Subjectivity, Sentiment and Social Media Analysis, pages 50–57, Copenhagen, Denmark.

Ladislav Lenc, Pavel Král, and Václav Rajtmajer. 2016. Uwb at semeval-2016 task 7: Novel method for automatic sentiment intensity determination. In Proceedings of SemEval-2016, pages 481–485, San Diego, California.

Xuan Liu, Tianyi Shi, Guohui Zhou, Mingzhe Liu, Zhengtong Yin, Lirong Yin, and Wenfeng Zheng. 2023. Emotion classification for short texts: An improved multi-label method. Humanities and Social Sciences Communications, 10(1):1–9.

Zhiwei Liu, Kailai Yang, Tianlin Zhang, Qianqian Xie, and Sophia Ananiadou. 2024. Emollms: A series of emotional large language models and annotation tools for comprehensive affective analysis. arXiv preprint.

Alexandre Magueresse, Vincent Carles, and Evan Heetderks. 2020. Low-resource languages: A review of past work and future challenges. arXiv preprint arXiv:2006.07264.

Sonia Xylina Mashal and Kavita Asnani. 2017. Emotion intensity detection for social media data. In Proceedings of the IEEE 2017 International Conference on Computing Methodologies and Communication.

Saif Mohammad. 2012. emotional tweets. In *SEM 2012: The First Joint Conference on Lexical and Computational Semantics – Volume 1: Proceedings of the Main Conference and the Shared Task, and Volume 2: Proceedings of the Sixth International Workshop on Semantic Evaluation (SemEval 2012), pages 246–255, Montréal, Canada. Association for Computational Linguistics.

Saif Mohammad, Felipe Bravo-Marquez, Mohammad Salameh, and Svetlana Kiritchenko. 2018a. Semeval-2018 task 1: Affect in tweets. In Proceedings of the 12th International Workshop on Semantic Evaluation, pages 1–17, New Orleans, Louisiana. Association for Computational Linguistics.

Saif Mohammad, Felipe Bravo-Marquez, Mohammad Salameh, and Svetlana Kiritchenko. 2018b. Semeval-2018 task 1: Affect in tweets. In Proceedings of the 12th International Workshop on Semantic Evaluation, pages 1–17, New Orleans, LA, USA.

Saif Mohammad and Svetlana Kiritchenko. 2018. Understanding emotions: A dataset of tweets to study interactions between affect categories. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Saif M. Mohammad. 2022. Ethics sheet for automatic emotion recognition and sentiment analysis. Preprint, arXiv:2109.08256.

Saif M. Mohammad and Felipe Bravo-Marquez. 2017. Emotion intensities in tweets. arXiv preprint.

Saif M. Mohammad, Xiaodan Zhu, Svetlana Kiritchenko, and Joel Martin. 2015. Sentiment, emotion, purpose, and style in electoral tweets. Information Processing & Management, 51(4):480–499.

Shamsuddeen Muhammad, Idris Abdulmumin, Abinew Ayele, Nedjma Ousidhoum, David Adelani, Seid Yimam, Ibrahim Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, Oumaima Hourrane, Alipio Jorge, Pavel Brazdil, Felermino Ali, Davis David, Salomey Osei, Bello Shehu-Bello, Falalu Lawan, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Destaw Belay, Wendimu Messelle, Hailu Balcha, Sisay Chala, Hagos Gebremichael, Bernard Opoku, and Stephen Arthur. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968–13981, Singapore.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhangand Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, et al. 2025b. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. arXiv preprint arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025c. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Shaldon Wade Naidoo, Nalindren Naicker, Sulaiman Saleem Patel, and Prinavin Govender. 2022. Computer vision: the effectiveness of deep learning for emotion detection in marketing campaigns. International Journal of Advanced Computer Science and Applications, 13(5).

Pansy Nandwani and Rupali Verma. 2021. A review on sentiment analysis and emotion detection from text. Social Network Analysis and Mining, 11(1):81.

Alena Neviarouskaya, Helmut Prendinger, and Mitsuru Ishizuka. 2009. Compositionality principle in recognition of fine-grained emotions from text. In Proceedings of the Third International Conference on Weblogs and Social Media (ICWSM-09), pages 278-281, San Jose, California.

W. Parrot. 2001. Emotions in Social Psychology. Psychology Press.

Robert Plutchik. 1980. A general psychoevolutionary theory of emotion. Emotion: Theory, Research, and Experience, 1(3):3–33.

Eshrag Refaee and Verena Rieser. 2016. ilab-edinburgh at semeval-2016 task 7: A hybrid approach for determining sentiment intensity of arabic twitter phrases.

In Proceedings of SemEval-2016, pages 474–480, San Diego, California.

Jack C. Richards. 2022. Exploring emotions in language teaching. RELC Journal, 53(1):225–239.

Margarita Rodríguez-Ibánez, Antonio Casánez-Ventura, Félix Castejón-Mateos, and Pedro-Manuel CuencaJiménez. 2023. A review on sentiment analysis from social media platforms. Expert Systems with Applications, 223:119862.

James A. Russell. 2003. Core affect and the psychological construction of emotion. Psychological Review, 110(1):1–145.

James A. Russell. 2005. Emotion in human consciousness is built on core affect. Journal of Consciousness Studies, 12(8-10):26–42.

Sahand Sabour, Siyang Liu, Zheyuan Zhang, June M. Liu, Jinfeng Zhou, Alvionna S. Sunaryo, Juanzi Li, Tatia M. C. Lee, Rada Mihalcea, and Minlie Huang. 2024. Emobench: Evaluating the emotional intelligence of large language models.

Alieh Hajizadeh Saffar, Tiffany Katharine Mann, and Bahadorreza Ofoghi. 2023. Textual emotion detection in health: Advances and applications. Journal of Biomedical Informatics, 137:104258.

Rindy Claudia Setiawan and Andry Chowanda. 2023. Emotion intensity value prediction with machine learning approach on twitter. CommIT (Communication and Information Technology) Journal, 17(2):235–243.

Armin Seyeditabari, Narges Tabari, and Wlodek Zadrozny. 2018. Emotion detection in text: A review. arXiv preprint.

Raksha Sharma, Mohit Gupta, Astha Agarwal, and Pushpak Bhattacharyya. 2015. Adjective intensity and sentiment analysis. In Proceedings of the 2015 Conference on Empirical Methods in Natural Language Processing, pages 2520–2526.

Harisu Abdullahi Shehu. 2023. Emotion Detection and its Effect on Decision-making. Phd dissertation, Te Herenga Waka-Victoria University of Wellington.

Gopendra Vikram Singh, Priyanshu Priya, Mauajama Firdaus, Asif Ekbal, and Pushpak Bhattacharyya. 2022. Emoinhindi: A multi-label emotion and intensity annotated dataset in hindi for emotion recognition in dialogues. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 5829–5837, Marseille, France.

Carlo Strapparava and Rada Mihalcea. 2007. Semeval-2007 task 14: Affective text. In Proceedings of SemEval-2007, pages 70–74, Prague, Czech Republic.

Jie Tao and Xing Fang. 2020. Toward multi-label sentiment analysis: A transfer learning based approach. Journal of Big Data, 7(1):1–26.

Abrhalei Tela, Abraham Woubie, and Ville Hautamaki. 2020. Transferring monolingual model to low-resource language: The case of tigrinya. arXiv preprint arXiv:2006.07698.

Atnafu Lambebo Tonja, Israel Abebe Azime, Tadesse Destaw Belay, Mesay Gemeda Yigezu, Moges Ahmed Mehamed, Abinew Ali Ayele, Ebrahim Chekol Jibril, Michael Melese Woldeyohannis, Olga Kolesnikova, Philipp Slusallek, et al. 2024. Ethiollm: Multilingual large language models for ethiopian languages with task evaluation. arXiv preprint arXiv:2403.13737.

Fanfan Wang, Heqing Ma, Rui Xia, Jianfei Yu, and Erik Cambria. 2024a. Semeval-2024 task 3: Multimodal emotion cause analysis in conversations. In Proceedings of the 18th International Workshop on Semantic Evaluation (SemEval-2024), pages 2039–2050, Mexico City, Mexico.

Kaipeng Wang, Zhi Jing, Yongye Su, and Yikun Han. 2024b. Large language models on fine-grained emotion detection dataset with data augmentation and transfer learning. Preprint, arXiv:2403.06108.

David Watson and Auke Tellegen. 1985. Towards a consensual structure of mood. Psychological Bulletin, 98(2):219–235.

Wm E. Welmers. 2024. African Language Structures. University of California Press.

Janyce Wiebe, Theresa Wilson, and Claire Cardie. 2005. Annotating expressions of opinions and emotions in language. Language Resources and Evaluation, 39:165–210.

Liza Wikarsa and Sherly Novianti Thahir. 2015. A text mining application of emotion classification of twitter users using naïve bayes method. In IEEE Conference.

Seid Muhie Yimam, Hizkiel Mitiku Alemayehu, Abinew Ayele, and Chris Biemann. 2020. Exploring amharic sentiment analysis from social media texts: Building annotation tools and classification models. In Proceedings of the 28th International Conference on Computational Linguistics, pages 1048–1060, Barcelona, Spain.

Seid Muhie Yimam, Abinew Ali Ayele, Gopalakrishnan Venkatesh, Ibrahim Gashaw, and Chris Biemann. 2021. Introducing various semantic models for amharic: Experimentation and evaluation with multiple tasks and datasets. Future Internet, 13(11).

Li Yu, Zhifan Yang, Peng Nie, Xue Zhao, and Ying Zhang. 2015. Multi-source emotion tagging for online news. In 12th Web Information System and Application Conference.

Qiangfu Yu. 2022. A review of foreign language learners' emotions. Frontiers in Psychology, 12:827104.

Samira Zad, Maryam Heidari, H. James Jr, and Ozlem Uzuner. 2021. Emotion detection of textual data: An interdisciplinary survey. In 2021 IEEE World AI IoT Congress (AIIoT), pages 0255–0261. IEEE.
