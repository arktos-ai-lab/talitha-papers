> Machine translation (fr) of "LATE-GIL-NLP at SemEval-2025 Task 11: Multi-Language Emotion Detection and Intensity Classification Using Transformer Models with Optimized Loss Functions for Imbalanced Data" by Jesús Vázquez-Osorio, Helena Gómez-Adorno, Gerardo Sierra, Vladimir Sierra-Casiano, Diana Canchola-Hernández, José Tovar-Cortés, Roberto Solís-Vilchis, Gabriel Salazar, https://aclanthology.org/2025.semeval-1.93/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## LATE-GIL-NLP à la tâche 11 de SemEval-2025 : Détection d'émotions multilingues et classification d'intensité à l'aide de modèles transformeurs avec des fonctions de perte optimisées pour les données déséquilibrées

Jesús Vázquez-Osorio, Helena Gómez-Adorno, Gerardo Sierra, Vladimir Sierra-Casiano, Diana Canchola-Hernández, José Tovar-Cortés, Roberto Solís-Vilchis, Gabriel Salazar

**Affiliations**  
Jesus Vázquez-Osorio1,2, Helena Gómez-Adorno1,3, Gerardo Sierra1,4,  
Vladimir Sierra-Casiano1,5, Diana Canchola-Hernández1,5, José Tovar-Cortés 1,5,  
Roberto Solís-Vilchis1,6, Gabriel Salazar1,5,  
1Universidad Nacional Autónoma de México, 2Posgrado en Ciencia e Ingeniería de la Computación,  
3Instituto de Investigaciones en Matemáticas Aplicadas y en Sistemas, 4Instituto de Ingeniería,  
5Facultad de Ciencias, 6Facultad de Estudios Superiores Acatlán  
Correspondence: 

## Résumé

Cet article présente notre approche pour la Tâche 11 : Combler le fossé dans la détection des émotions basées sur le texte à SemEval-2025, qui se concentre sur le défi de la détection multilingue des émotions dans le texte, en identifiant spécifiquement les émotions perçues. La tâche est divisée en pistes, nous avons participé à deux pistes : la piste A, impliquant la détection d'émotions multi-étiquette, et la piste B, qui étend cela à la prédiction de l'intensité des émotions sur une échelle ordinale. Pour relever les défis des données déséquilibrées et de la diversité linguistique, nous proposons une approche robuste utilisant des modèles de langage pré-entraînés, affinés avec des techniques telles que l'optimisation extensive et approfondie des hyperparamètres ainsi que des combinaisons de fonctions de perte pour améliorer les performances sur les jeux de données déséquilibrés et les langues peu dotées. Nos résultats démontrent une forte performance sur la Piste A, en particulier dans les langues peu dotées telles que le tigrinya (classé 2e), l'igbo (classé 3e) et l'oromo (classé 4e). Ce travail offre un cadre évolutif pour la détection des émotions avec des applications dans la communication interculturelle et l'interaction homme-ordinateur.

## 1 Introduction

Les émotions sont au cœur de la communication humaine, mais elles sont intrinsèquement complexes et souvent difficiles à exprimer ou à interpréter avec précision par le texte, (Mohammad et al., 2018). Alors que nous communiquons régulièrement nos émotions, la façon dont les gens perçoivent les émotions dans un texte peut être très subjective, influencée par les expériences individuelles, les origines culturelles et le contexte (Mohammad et Kiritchenko, 2018).

La Tâche 11 : Combler le fossé dans la détection d'émotions textuelles, (Muhammad et al., 2025b), se concentre sur ce défi, en le divisant en deux pistes : la piste A, qui implique la détection d'émotions multi-étiquette, et la piste B, qui étend cela à la prédiction de l'intensité des émotions sur une échelle ordinale (niveaux 0 à 3). La tâche est particulièrement difficile en raison du déséquilibre des données et de la diversité des langues (28 pour la piste A et 11 pour la piste B), chacune avec des nuances linguistiques et culturelles uniques (Muhammad et al., 2025a; Belay et al., 2025a).

Ce travail aborde ces défis en tirant parti des modèles de langage pré-entraînés de HuggingFace, affinés grâce à une recherche approfondie d'hyperparamètres optimaux et de fonctions de perte personnalisées adaptées à la détection des émotions. Notre approche combine des modèles avec des techniques avancées telles que la perte d'entropie croisée, la perte focale et le lissage des étiquettes, améliorant le score F1 et les métriques de corrélation de Pearson, en particulier pour les langues sous-représentées et les jeux de données déséquilibrés. Les contributions clés incluent :

1. Sélection systématique du modèle, réglage hyperparamétrique et combinaison de fonctions de perte dans 28 et 11 langues pour les pistes A et B, respectivement.

2. Fonctions de perte personnalisées pour remédier au déséquilibre des classes et améliorer les performances.

3. Résultats solides dans les langues peu dotées, telles que le tigrinya (classé 2/35), l'igbo (classé 3/35) et l'oromo (classé 4/37) pour la piste A.

Notre méthode offre un cadre robuste pour la détection multilingue des émotions. Elle a des applications potentielles dans la communication interculturelle et l'interaction homme-ordinateur. Les principaux codes utilisés pour aborder cette tâche sont disponibles dans le dépôt GitHub de notre groupe de recherche.

## 2 Travaux connexes

La détection et la classification des émotions ont été largement étudiées en traitement automatique des langues (TAL), avec des progrès significatifs grâce aux architectures d'apprentissage profond, à l'apprentissage par transfert et aux approches multimodales (Mohammad and Bravo-Marquez, 2017). Les premières méthodes reposaient sur des techniques basées sur le lexique et des modèles traditionnels d'apprentissage automatique, mais les progrès récents tirent parti de modèles pré-entraînés à grande échelle et d'architectures neuronales hybrides pour capturer plus efficacement des schémas linguistiques complexes.

Le domaine de la détection des émotions a évolué des approches basées sur le lexique aux modèles modernes d'apprentissage profond capables de capturer les nuances contextuelles. L'adoption de l'apprentissage profond a considérablement amélioré les performances en permettant aux modèles d'apprendre des représentations directement à partir des données. Les premières architectures de réseaux neuronaux, en particulier les modèles récurrents tels que les réseaux à mémoire longue à court terme (LSTM), ont amélioré la capacité de capturer les dépendances séquentielles dans le texte. Cependant, ces modèles nécessitaient de grandes quantités de données étiquetées et des ressources de calcul. L'introduction de modèles basés sur les transformateurs, tels que BERT, RoBERTa et XLM-R, a davantage fait progresser la détection des émotions en exploitant les mécanismes d'auto-attention pour modéliser des structures linguistiques complexes, (Devlin et al., 2018). Pré-entraînés sur des corpus à grande échelle, ces modèles établissent de nouvelles références en matière de détection des émotions, surpassant les architectures précédentes. Plus récemment, les modèles ajustés par instructions, tels que GPT-4 et T5, se sont montrés prometteurs dans la classification des émotions dans des textes ambigus ou complexes sur le plan contextuel, (Longpre et al., 2023). Alors que les approches multimodales intégrant des données textuelles, auditives et visuelles ont gagné du terrain, les modèles textuels restent largement utilisés en raison de leur efficacité et de leur accessibilité.

Alors que la détection des émotions se concentre sur l'identification de la présence d'une émotion dans un texte donné, un défi tout aussi important consiste à déterminer son intensité. La classification de l'intensité des émotions a suscité une attention croissante en TAL, avec des avancées notables dans les architectures d'apprentissage profond et l'apprentissage par transfert. L'avènement des grands transformeurs pré-entraînés a encore fait progresser la classification de l'intensité des émotions. Des modèles tels que BERT et ses dérivés ont été affinés sur des ensembles de données étiquetées par émotion, atteignant des résultats de pointe (Qin et al., 2023). Plus récemment, des cadres tels que DeepEmotex ont démontré l'efficacité des modèles à base de transformeurs affinés pour la classification des émotions multi-classes, surpassant significativement les modèles conventionnels d'apprentissage profond, (Hasan et al., 2022).

Un défi majeur dans la classification des émotions est le déséquilibre de classe, où certaines émotions sont significativement sous-représentées dans les ensembles de données. Pour remédier à ce déséquilibre, des travaux récents ont exploré la classification hiérarchique et les fonctions de perte pondérées afin d'améliorer les performances des modèles dans des contextes multilingues. Dans la tâche partagée WASSA 2024, Vázquez-Osorio et al. (Vázquez-Osorio et al., 2024) ont proposé une approche de classification hiérarchique en deux étapes. La première étape a classé les tweets en quatre catégories larges, tandis que la deuxième étape a davantage distingué entre les émotions sous-représentées. De plus, ils ont utilisé FocalLoss et CrossEntropyLoss pondérée pour mettre l'accent sur les classes minoritaires pendant l'entraînement. Leur approche, mise en œuvre avec un modèle DeBERTa-v3-large finement ajusté, a abouti à une amélioration des performances, se classant parmi les 15 meilleures soumissions. Ces résultats soulignent l'efficacité de la classification hiérarchique et des fonctions de perte adaptatives dans le traitement des jeux de données d'émotions déséquilibrés.

Des travaux récents sur la détection multilingue des émotions (Belay et al., 2025a,b) mettent en évidence des défis tels que le déséquilibre des classes et les langues peu dotées. Par conséquent, notre approche introduit des fonctions de perte personnalisées pour les données déséquilibrées, ce qui est crucial pour certaines langues dont les données sont sous-représentées.

## 3 Aperçu du système

Notre système repose sur l'ajustement fin de modèles transformeurs pré-entraînés pour la reconnaissance multilingue des émotions et la prédiction de leur intensité. Nous avons conçu un pipeline en deux étapes adapté aux exigences de la tâche de la Piste A et de la Piste B. Dans la Piste A, nous nous sommes concentrés sur la détection de la présence d'émotions dans le texte par classification multi-étiquette. Dans la piste B, nous avons étendu cette configuration en incorporant une étape supplémentaire pour prédire l'intensité de chaque émotion détectée. Tous les modèles étaient spécifiques à la langue et sélectionnés en fonction des performances empiriques.

Pour la piste A, nous avons effectué un réglage fin d'un modèle de classification binaire multi-étiquette pour chaque langue afin de déterminer si chaque émotion était présente dans le texte.

La piste B a élargi le processus de la piste A, en incorporant une approche en deux étapes pour prédire l'intensité des émotions. L'étape initiale, la même que dans la piste A, a utilisé le modèle de classification multi-étiquette pour identifier les émotions. Dans la phase suivante, si une émotion a été détectée (étiquette 1), un modèle séparé a estimé son intensité sur une échelle de 1 à 3.

Tous nos modèles étaient basés sur des modèles de transformeur pré-entraînés, qui ont été sélectionnés comme les plus adaptés pour chaque langue.

## 3.1 Processus de réglage fin

Le réglage fin est le processus d'adaptation des poids du réseau neuronal pour optimiser les performances pour une tâche spécifique.

Notre approche a impliqué deux étapes séquentielles de réglage fin:

1. Détection d'émotion binaire : Nous avons d'abord effectué un réglage fin d'un modèle de classification multi-étiquette pour déterminer si chaque émotion était présente dans un texte donné. La variante de modèle la plus performante pour chaque langue a été sélectionnée sur la base de cette étape.

2. Classification de l'intensité des émotions: Une fois le meilleur modèle de classification binaire identifié, nous avons affiné des modèles distincts, un pour chaque prédiction de l'intensité des émotions. Ces modèles ont classé les niveaux d’intensité en trois catégories (1, 2 et 3).

Nous avons effectué une optimisation des hyperparamètres sur tous les modèles affinés. Pour la piste A, seule la première étape était nécessaire. Pour la Piste B, les deux étapes étaient requises. La Figure 1 montre le flux de travail de la génération de prédictions de modèle pour les deux pistes.

p04-01.png

Figure 1 : Flux de travail du système pour les prévisions

## 3.2 Optimisation de la fonction de perte

Nous avons expérimenté plusieurs fonctions de perte, y compris la perte d'entropie croisée standard, la perte BCE avec logits, la perte focale, la perte de lissage des étiquettes, la perte MSE, et une fonction de perte personnalisée qui a fait la moyenne de la perte focale avec réduction de somme, la perte d'entropie croisée pondérée et la perte d'entropie croisée lisse pondérée. Cette approche s’est avérée efficace dans le traitement des ensembles de données déséquilibrés, comme proposé dans (Shi et al., 2024)

Pour optimiser les performances dans la piste A, nous avons expérimenté avec différentes fonctions de perte et testé une implémentation de code qui combinait différentes pertes mentionnées précédemment. Les résultats du tableau 4 ont montré que BCE With Logits Loss et Cross Entropy Loss étaient les plus fréquemment sélectionnés dans les combinaisons testées, conduisant à une meilleure performance sur les ensembles de données déséquilibrés.

Pour la piste B, pour chaque combinaison langue-émotion, nous avons entraîné des modèles à la fois avec la perte d'entropie croisée et la fonction de perte personnalisée et sélectionné celle qui a donné les meilleures performances. En conséquence, certains modèles ont utilisé l'entropie croisée, tandis que d'autres ont bénéficié de la fonction de perte personnalisée. Dans certains cas où l'ensemble de données d'entraînement était fortement déséquilibré, la fonction de perte personnalisée a généralement fourni de meilleurs résultats.

## 4 Configuration expérimentale

## 4.1 Données

Le jeu de données fourni pour toutes les langues des tâches a été livré dans des corpus séparés et divisé en trois partitions standard : entraînement, développement et test. Les ensembles d'entraînement et de développement contenaient des étiquettes de référence, tandis que l'ensemble de test ne contenait aucune étiquette. Les données ont été réparties comme suit :

Phase de développement : 80 % de l'ensemble d'entraînement ont été utilisés pour l'entraînement des modèles, et les 20 % restants ont été réservés à la validation pendant la phase de développement. Cela a été fait pour toutes les étapes de notre solution, c'est-à-dire la sélection du modèle, le réglage hyperparamétrique et la combinaison de fonctions de perte personnalisées. La division des données a été effectuée de manière stratifiée pour les classes d'émotion. L'ensemble de développement a été utilisé exclusivement pour tester les modèles entraînés et évaluer leurs performances, avec un accent particulier sur le score F1 macro, qui était la métrique d'évaluation principale pour la piste A.

Phase de test : Après avoir finalisé le modèle le plus performant et les hyperparamètres, le modèle a été réentraîné en utilisant l'ensemble complet des données d'entraînement et de développement (combinées) pour faire des prédictions sur l'ensemble de test non étiqueté sans étape de validation explicite dans l'entraînement.

Pour la piste B, la même stratégie de fractionnement des données a été appliquée, mais la tâche a été étendue pour prédire l'intensité des émotions pour chaque classe d'émotions dans les langues fournies. Dans cette piste, chaque jeu de données contient des textes annotés avec l'une des six émotions (cinq pour l'anglais), avec des niveaux d'intensité allant de 0 (moins d'émotion / pas d'émotion détectée) à 3 (niveau d'intensité plus élevé). Cependant, un fort déséquilibre de classe a été observé dans tous les ensembles de données. La plupart des cas ont été étiquetés avec une intensité de 0, indiquant l'absence d'émotion. Une plus petite proportion de cas avait une intensité de 1, tandis que le niveau d'intensité 2 était encore moins fréquent. Les cas étiquetés avec l'intensité la plus élevée, 3, étaient extrêmement rares et presque inexistants dans certains ensembles de données. Ce déséquilibre était constant dans toutes les langues, ce qui posait un défi pour l’apprentissage et l’évaluation des modèles.

## 4.2 Méthodes

## 4.2.1 Prétraitement et ajustement des paramètres

Le processus de prétraitement et de réglage des paramètres a comporté les étapes suivantes :

1. Sélection de modèle : Un script Python a été développé pour évaluer plusieurs modèles pré-entraînés disponibles sur HuggingFace qui prenaient en charge les langues cibles. Les modèles ont été filtrés en fonction de la compatibilité linguistique, et les 5 modèles les plus téléchargés pour chaque langue ont été sélectionnés pour les tests initiaux. Chaque modèle a été ajusté finement pendant 1 époque sur l'ensemble d'entraînement pour identifier le modèle le plus performant pour chaque langue.

2.Ajustement des hyperparamètres: Une recherche en grille a été menée pour optimiser les hyperparamètres en utilisant le modèle le plus performant identifié dans l'étape précédente, tous les modèles ont été entraînés avec l'optimiseur AdamW. Les hyperparamètres et leurs plages de recherche respectives étaient tels qu'indiqués dans le Tableau 1 :

p04-02.png

Tableau 1 : Hyperparamètres proposés pour la recherche en grille

3. Combinaison de fonctions de perte personnalisées: Pour améliorer davantage les performances, un processus de sélection de fonction de perte personnalisé a été appliqué. Les fonctions de perte suivantes ont été évaluées dans toutes les combinaisons possibles : BCEWithLogitsLoss, MSELoss, CrossEntropyLoss, FocalLoss avec alpha=0,25, gamma=2,0, LabelSmoothingLoss avec smoothing=0,1.

4. Entraînement du modèle final : Après avoir identifié la meilleure combinaison de modèle, d'hyperparamètres et de fonction de perte, le modèle final a été entraîné sur les ensembles d'entraînement et de développement combinés pour une soumission sur l'ensemble de test.

## 4.3 Outils et bibliothèques externes

Les outils et bibliothèques suivants ont été utilisés pour le prétraitement, l'entraînement et l'évaluation :

HuggingFace transformers : pour accéder et ajuster finement des modèles de langage pré-entraînés.

PyTorch : Pour implémenter des fonctions de perte personnalisées et des pipelines d'entraînement.

Scikit-learn : pour évaluer les performances du modèle à l'aide de métriques telles que le score F1 macro.

Pandas et NumPy: Pour la manipulation et le prétraitement des données.

## 4.4 Soumissions de la phase de test

Pour la phase de test dans la Piste A, trois tentatives de soumission ont été effectuées :

1. Première soumission : Les prédictions ont été générées à l'aide de modèles entraînés avec les meilleurs hyperparamètres et des fonctions de perte personnalisées.

2. Deuxième soumission : Les prédictions ont été générées à l'aide de modèles entraînés uniquement avec les meilleurs hyperparamètres (sans fonctions de perte personnalisées).

3. Troisième soumission : Les prédictions les plus performantes des deux premières soumissions ont été sélectionnées en fonction de leurs scores F1 macro et soumises comme résultats finaux.

## 4.5 Extension de la piste B

Pour la piste B, l'approche a été étendue pour prédire l'intensité de chaque classe d'émotion. Des modèles séparés ont été entraînés pour chaque émotion et chaque langue, suivant le même pipeline que la piste A mais adapté pour la tâche de classification d'intensité ordinale. Cependant, il est important de mentionner que, en raison d'un manque de ressources et de temps, nous n'avons fait qu'une seule soumission lors de cette phase finale/test pour cette piste.

## 5 Résultats

Le score Macro F1 était la mesure officielle de la piste A, et le tableau 2 ne montre que les résultats de la troisième soumission avec son classement non officiel. Notre meilleur score était de 0,8731 en hindi, ce qui nous a classés 14ᵉ, tandis que pour le tigrinya, nous nous sommes classés 2ᵉ avec une performance de 0,5874.

p05-01.png

Tableau 2 : Résultats pour chaque langue dans la Piste A

Le tableau 3 présente les résultats pour chaque langue de la piste B. La corrélation de Pearson a été utilisée comme métrique d'évaluation officielle pour la piste B. Elle évalue le degré d'association linéaire entre les étiquettes prédites et les étiquettes de référence. Notre score le plus élevé était en russe avec une valeur de 0,7793.

Comme nous pouvons le constater, pour les deux pistes, le score F1 macro et la corrélation de Pearson varient significativement d'une langue à l'autre. Étant donné que pour chaque langue, nous avons affiné un modèle spécifique à la langue, nous pouvons observer que les résultats dépendent fortement du modèle de base. Pour le hindi, l'anglais, le russe et l'espagnol, les scores sont considérablement plus élevés comparés à des langues comme l'amharique, l'arabe algérien ou l'ukrainien.

p05-02.png

Tableau 3 : Résultat pour chaque langue dans la piste B. Remarque : Les résultats de la corrélation de Pearson indiqués en gras dépassent la référence des organisateurs.

D'autres facteurs à prendre en considération qui peuvent influer sur la performance des modèles de classification incluent la taille du jeu de données et le déséquilibre des classes (voir l'annexe B pour plus de détails sur la répartition des classes pour la piste A).

Contrairement aux meilleures équipes rapportées dans l'article de la tâche (Muhammad et al., 2025b), telles que Pai et Chinchunmei, qui s'appuient sur de grands ensembles de LLM, l'apprentissage contrastif et l'ingénierie des invites, notre approche se concentre sur un ajustement fin robuste de modèles pré-entraînés en utilisant l'optimisation des hyperparamètres et des fonctions de perte adaptées aux données déséquilibrées et à faibles ressources. Sans augmentation externe ni ajustement par instructions, notre méthode a obtenu des résultats compétitifs, se classant dans le top 10 dans plusieurs langues et surpassant significativement les références dans 17 langues, soulignant la force de notre stratégie basée sur l'optimisation (voir Tableau 4). De plus, notre système privilégie la reproductibilité, avec une architecture simplifiée et des paramètres d'entraînement entièrement documentés, le rendant pratique et facile à reproduire avec des résultats prometteurs.

## 6 Considérations éthiques

La prédiction des émotions perçues et de leur intensité est intrinsèquement subjective et influencée par les différences culturelles et individuelles. Les biais peuvent provenir de l'ensemble de données, du processus d'annotation ou du modèle lui-même. Comme indiqué dans (Muhammad et al., 2025a), l’ensemble de données se concentre sur les émotions perçues (ce que la plupart des annotateurs pensent que le locuteur peut avoir ressenti et leur intensité) plutôt que de déterminer le véritable état émotionnel du locuteur. Par conséquent, nos modèles de prédiction ne doivent pas être utilisés pour des décisions à enjeux élevés, et leurs résultats ne doivent pas être interprétés comme des évaluations définitives des émotions ou de l'intensité réelles du locuteur. Pour plus de considérations éthiques et de détails sur le processus d'annotation des données, voir (Muhammad et al., 2025a).

## 7 Conclusion

Dans cet article, nous avons présenté notre approche de la tâche de détection des émotions et de classification de leur intensité lors de SemEval-2025. Notre approche s'est appuyée sur des modèles affinés basés sur des transformeurs pré-entraînés. Nous avons obtenu nos meilleurs résultats en intégrant certaines fonctions de perte personnalisées pour certaines langues et émotions, démontrant leur efficacité dans la gestion des données déséquilibrées. Cependant, les performances ont varié de manière significative selon les langues, soulignant l'importance d'analyser davantage et d'explorer des techniques et architectures supplémentaires.

## Remerciements

Ce travail a été partiellement soutenu par les projets UNAM PAPIIT IG400725, IN104424, IG400325 et par le gouvernement mexicain par le biais du projet SECIHTI Proyect FC-2023-G-64.

## Notes

1 https://github.com/PLN-disca-iimas/Semeval2025-task11

2 https://pytorch.org/docs/stable/generated/torch.optim.AdamW.html

3 https://huggingface.co/

4 https://pypi.org/project/torch/

5 https://pypi.org/project/scikit-learn/

6 https://pypi.org/project/pandas/

7 https://pypi.org/project/numpy/

## Références

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025a. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Tadesse Destaw Belay, Dawit Ketema Gete, Abinew Ali Ayele, Olga Kolesnikova, Grigori Sidorov, and Seid Muhie Yimam. 2025b. Enhancing multi-label emotion analysis and corresponding intensities for ethiopian languages.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805.

Maryam Hasan, Elke Rundensteiner, and Emmanuel Agu. 2022. Deepemotex: Classifying emotion in text messages using deep transfer learning. Preprint, arXiv:2206.06775.

Shayne Longpre, Le Hou, Albert Webson, et al. 2023. Scaling instruction-finetuned language models. Preprint, arXiv:2303.08774.

Saif Mohammad, Felipe Bravo-Marquez, Mohammad Salameh, and Svetlana Kiritchenko. 2018. SemEval-2018 task 1: Affect in tweets. In Proceedings of the 12th International Workshop on Semantic Evaluation, pages 1–17, New Orleans, Louisiana. Association for Computational Linguistics.

Saif Mohammad and Svetlana Kiritchenko. 2018. Understanding emotions: A dataset of tweets to study interactions between affect categories. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Saif M. Mohammad and Felipe Bravo-Marquez. 2017. Wassa-2017 shared task on emotion intensity. Preprint, arXiv:1708.03700.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. arXiv preprint arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval-2025 task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Xiangyu Qin, Zhiyu Wu, Jinshi Cui, Tingting Zhang, Yanran Li, Jian Luan, Bin Wang, and Li Wang. 2023. Bert-erc: Fine-tuning bert is enough for emotion recognition in conversation. Preprint, arXiv:2301.06745.

Ning Shi, Senyu Li, Guoqing Luo, Amirreza Mirzaei, Ali Rafiei, Jai Riley, Hadi Sheikhi, Mahvash Siavashpour, Mohammad Tavakoli, Bradley Hauer, and Grzegorz Kondrak. 2024. UAlberta at SemEval-2024 task 1: A potpourri of methods for quantifying multilingual semantic textual relatedness and similarity. In Proceedings of the 18th International Workshop on Semantic Evaluation (SemEval-2024), pages 1798–1805, Mexico City, Mexico. Association for Computational Linguistics.

Jesús Vázquez-Osorio, Gerardo Sierra, Helena Gómez-Adorno, and Gemma Bel-Enguix. 2024. PCICUNAM at WASSA 2024: Cross-lingual emotion detection task with hierarchical classification and weighted loss functions. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 490–494, Bangkok, Thailand. Association for Computational Linguistics.

## A Annexe 1 : Configuration expérimentale finale d'entraînement

Le tableau 4 résume les configurations et les résultats de l'entraînement final des modèles dans la piste A, couvrant les 28 langues. Pour chaque langue, nous rapportons la meilleure configuration de l'architecture du modèle, le taux d'apprentissage, la décroissance de poids, la probabilité d'abandon, et la combinaison de fonctions de perte personnalisées, qui ont été utilisées pendant l'entraînement du modèle final utilisé dans la phase de compétition. Si aucune fonction de perte n'est trouvée dans la ligne de la langue, cela indique que la meilleure configuration obtenue omet l'utilisation de l'une des fonctions de perte personnalisées. Les fonctions de perte personnalisées sont codées comme suit: BCEWithLogitsLoss (1), CrossEntropyLoss (2), FocalLoss (3) et LabelSmoothingLoss (4). Le tableau comprend également le classement non officiel obtenu par notre soumission finale, avec des résultats dépassant la base de référence des organisateurs mis en évidence en gras. Les soumissions marquées d'un astérisque (*) représentent la configuration la plus performante combinant des hyperparamètres et des fonctions de perte personnalisées, tandis que les doubles astérisques (**) indiquent les soumissions en utilisant uniquement les meilleurs hyperparamètres (sans fonctions de perte personnalisées). Pour certaines langues (marquées avec ***), le modèle a été entraîné différemment en raison de la structure unique du modèle pré-entraîné utilisé. Ce tableau met en évidence l'efficacité de notre approche systématique, en particulier dans les langues peu dotées telles que le tigrinya, l'igbo, le pidgin nigérian et le yoruba, où notre méthode a obtenu des classements compétitifs.

p08-01.png

Tableau 4 : Configuration de l'entraînement final pour la piste A. La meilleure combinaison de fonctions de perte personnalisées utilisées pour la phase de compétition dans chaque langue est codée comme suit : BCEWithLogitsLoss=1, CrossEntropyLoss=2, FocalLoss=3, LabelSmoothingLoss=4.

*Soumission finale avec la meilleure combinaison d'hyperparamètres et de fonctions de perte personnalisées.

**Soumission finale uniquement avec les meilleurs hyperparamètres (sans combinaison de fonctions de perte personnalisées).

*** Le modèle a été entraîné différemment en raison de la structure du modèle pré-entraîné utilisé.

Note : Les résultats du classement non officiel indiqués en caractères gras dépassaient la base de référence des organisateurs.

## B Annexe 2 : Carte thermique de la distribution des émotions par langue

La figure 2 montre une carte thermique de la distribution des émotions à travers les langues. On peut observer que l'anglais (ENG) présente un déséquilibre notable dans sa distribution émotionnelle, la peur constituant une grande partie à 58,2%, suivie de la tristesse à 31,7%. De même, le chinois (CHN) et le portugais brésilien (PTBR) se distinguent par leurs niveaux inhabituellement élevés de colère, à 44,6% et 32,3%, respectivement. Le cas le plus frappant est le sundanais (SUN), où la joie domine, représentant 72,7 % des textes. D'autre part, certaines langues montrent un manque évident de certaines émotions. Par exemple, l'afrikaans (AFR) et l'ukrainien (UKR) ont des niveaux étonnamment bas de colère, à seulement 3,6% et 4,0%, respectivement. Pendant ce temps, l'oromo (ORM) et le yoruba (YOR) sous-représentent respectivement la Tristesse (8,7 %) et la Joie (9,1 %).

p09-01.png

Figure 2 : Carte thermique de la distribution des émotions par langue dans le jeu de données d'entraînement de la Piste A. Les couleurs plus chaudes indiquent une prévalence plus élevée.

Note : l'anglais ne comporte pas l'émotion de dégoût, et l'afrikaans ne comporte pas l'émotion de surprise, ainsi les cellules correspondantes de la carte thermique affichent 0,0 %
