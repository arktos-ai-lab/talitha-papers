> Machine translation (fr) of "YNWA_PZ at SemEval-2025 Task 11: Multilingual Multi-Label Emotion Classification" by Mohammad Sadegh Poulaei, Mohammad Erfan Zare, Mohammad Reza Mohammadi, Sauleh Eetemadi, https://aclanthology.org/2025.semeval-1.71/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## YNWA_PZ à SemEval-2025 Tâche 11: Classification multilingue multi-étiquettes des émotions

Mohammad Sadegh Poulaei, Mohammad Erfan Zare, Mohammad Reza Mohammadi, Sauleh Eetemadi

**Affiliations**  
Mohammad Sadegh Poulaei<sup>1</sup>, Erfan Zare<sup>1</sup>,  
Mohammad Reza Mohammadi<sup>1</sup>, Sauleh Etemadi<sup>2</sup>,  
<sup>1</sup>Iran University of Science and Technology, <sup>2</sup>University of Birmingham,  
, ,  
, 

## Résumé

Cet article examine la classification des émotions multilingue à travers trois tâches : la classification binaire, l'estimation de l'intensité et la détection interlingue des émotions. Pour relever les défis posés par la diversité linguistique et les données annotées limitées, nous explorons une gamme d'approches d'apprentissage profond, y compris les plongements basés sur les transformateurs et les classifieurs traditionnels. Après des expérimentations approfondies, les modèles de plongement spécifiques à la langue ont été sélectionnés comme approche finale en raison de leur capacité supérieure à capturer les nuances linguistiques et culturelles. Les évaluations sur les langues à ressources élevées comme faibles démontrent que cette méthode donne de bonnes performances, atteignant des scores F1 macro-moyens compétitifs à travers les tâches. Notamment, dans la tâche de détection interlingue, notre approche a obtenu les premières places en oromo, tigrigna et kinyarwanda, grâce à l'intégration de techniques avancées de prétraitement et de modélisation linguistique adaptée. Malgré ces avancées, des défis persistent en raison de la rareté des données dans les langues sous-représentées et de la complexité inhérente de l'expression émotionnelle. Cette étude souligne l'importance de développer des systèmes de reconnaissance des émotions robustes et sensibles à la langue et met en évidence les orientations futures, y compris l'expansion des jeux de données multilingues et le raffinement continu des techniques de modélisation.

## 1 Introduction

L'analyse et le traitement des émotions à partir de données textuelles sont devenus cruciaux pour comprendre la communication humaine dans différentes langues et cultures. Cette étude se concentre sur la détection et la classification des émotions dans divers contextes linguistiques, couvrant des régions allant de l'Amérique du Sud à l'Asie de l'Est. Notre objectif est de catégoriser les émotions en dimensions clés, à savoir la tristesse, la colère, la peur, le dégoût, la joie et la surprise, tout en tenant compte des variations interlingues et des complexités linguistiques.

Pour relever ces défis, nous structurons notre étude en trois pistes distinctes : (1) la Piste A implique une classification binaire des émotions, déterminant si un texte donné exprime une émotion particulière ; (2) la Piste B mesure l'intensité des émotions sur une échelle de 0 à 3, permettant une compréhension plus granulaire des expressions émotionnelles ; et (3) la Piste C explore la détection interlingue des émotions, facilitant des éclairages sur les schémas émotionnels à travers différentes langues.

Comprendre les émotions à partir de données textuelles joue un rôle central dans diverses applications, notamment l'analyse des réseaux sociaux, la recherche comportementale et l'étude de l'influence des émotions sur les interactions sociales. Notre travail contribue au développement de systèmes robustes de reconnaissance des émotions, permettant une meilleure compréhension des expressions émotionnelles multilingues et de leurs implications en linguistique computationnelle.

Malgré les avancées significatives dans la classification des émotions, plusieurs défis persistent. Certaines langues présentent des structures grammaticales hautement complexes, rendant difficile l'entraînement de modèles efficaces. De plus, la classification des émotions dans les langues à faibles ressources est entravée par la rareté des données et les complexités syntaxiques. Par ailleurs, certains modèles d'apprentissage automatique démontrent des performances sous-optimales lorsqu'ils sont appliqués à la classification multilingue des émotions, nécessitant le développement de nouvelles techniques pour améliorer l'adaptabilité et la généralisation des modèles.

Pour remédier à ces limitations, nous présentons une analyse exhaustive des méthodologies état de l'art et évaluons leur efficacité à travers plusieurs langues. Nos résultats mettent en évidence le rôle crucial des techniques innovantes de prétraitement, des stratégies d'adaptation de domaine et de l'apprentissage par transfert pour améliorer la classification multilingue des émotions.

Toutes les implémentations de code, y compris les modèles et les configurations expérimentales utilisés dans cette étude, sont disponibles publiquement sur GitHub:<sup>1</sup>. Ce dépôt fournit une documentation complète de nos méthodologies, des résultats expérimentaux et des architectures finales des modèles.

## 2 Travaux connexes

La détection d'émotions multi-étiquettes s'est imposée comme une tâche significative en TAL, particulièrement pour les langues peu dotées. La tâche est structurée en deux principaux formats de sortie : (1) un format binaire, qui indique si une émotion est présente dans le texte, et (2) une échelle d'intensité allant de 0 à 3, qui représente la force de l'émotion dans le texte.

Étant donné que cette tâche suit un paradigme de classification de textes, divers modèles ont été explorés pour identifier les architectures les plus efficaces. Une quantité considérable de recherches s'est concentrée sur l'évaluation de différentes structures afin de déterminer l'approche optimale. Dans (Wang et al., 2016), une combinaison de réseaux LSTM et de CNNs a été explorée, où diverses configurations de modèles ont été comparées en fonction de leurs performances en termes de score F1. Ces connaissances ont été exploitées pour identifier des structures de modèle appropriées pour développer un modèle personnalisé adapté aux exigences spécifiques de cette tâche.

Pour les langues peu dotées, le prétraitement du texte joue un rôle crucial dans l'amélioration des performances des modèles. Le travail présenté dans (Muhammad et al., 2023) a mis en évidence l'efficacité de plusieurs algorithmes de prétraitement spécialement conçus pour les langues africaines. L'étude a démontré que des pipelines de prétraitement bien structurés conduisent à de meilleures représentations textuelles, améliorant ainsi l'exactitude de la classification.

De plus, des ensembles de données spécialement conçus pour la détection des émotions dans les langues sous-représentées ont été explorés. Les jeux de données présentés dans (Muhammad et al., 2025a) et (Belay et al., 2025) servent de ressources essentielles pour l'entraînement des modèles et l'évaluation des performances dans des contextes réels. Ces jeux de données permettent l'entraînement de modèles robustes capables de gérer la diversité linguistique.

Pour améliorer les performances du modèle, des modifications aux architectures existantes ont été proposées. Sur la base des résultats de (Wang et al., 2016), des couches supplémentaires ont été incorporées dans des modèles personnalisés afin d’améliorer la représentation des langues à faibles ressources. Cela garantit que les modèles peuvent capturer des schémas linguistiques complexes qui pourraient autrement être négligés.

## 3 Aperçu du système

Dans cette section, nous présentons une vue d'ensemble complète de notre système de classification de textes multi-étiquettes, qui intègre diverses architectures d'apprentissage profond et des classifieurs d'apprentissage automatique. Le système suit un pipeline qui comprend le prétraitement des textes, l'extraction de caractéristiques à l'aide de modèles de réseaux de neurones artificiels, et la classification par différents algorithmes d'apprentissage automatique.

## 3.1 Prétraitement

Le pipeline de prétraitement implique plusieurs étapes pour nettoyer et standardiser les données textuelles. Celles-ci incluent la conversion du texte en minuscules, la suppression des espaces blancs inutiles, le filtrage des caractères spéciaux, des URL et des emojis en les remplaçant par leur description textuelle, la normalisation des tokens, la réalisation d'une tokenisation spécifique à la langue et la suppression des mots vides. Ces étapes garantissent que les données sont cohérentes et adaptées aux tâches de TAL.

## 3.2 Extraction des caractéristiques

Pour extraire des caractéristiques, nous avons utilisé une gamme variée de modèles, y compris les réseaux LSTM, les MLM et les LLM. Les LLMs ont été affinés en utilisant LoRA (Hu et al., 2021), une méthode d'affinage efficace en paramètres qui facilite l'adaptation spécifique à la tâche tout en maintenant l'efficacité computationnelle.

Les vecteurs de caractéristiques extraits ont été obtenus à l'aide de deux approches distinctes. La première approche a utilisé la sortie de la couche de plongement des modèles, qui capture les représentations contextuelles des mots dans un espace vectoriel de dimension inférieure. La deuxième approche consistait à extraire l'état caché final du réseau neuronal, qui encapsule des informations sémantiques de haut niveau du texte.

## 3.3 Approche de classification

Après l'extraction des caractéristiques, nous avons appliqué plusieurs algorithmes de classification pour effectuer la tâche de classification multi-étiquettes. L'un des classifieurs utilisés était le MLP, un réseau de neurones artificiels à propagation avant capable de modéliser des relations complexes entre les caractéristiques extraites et les étiquettes cibles. De plus, le système a utilisé XGBoost, un cadre de boosting de gradient réputé pour son efficacité dans la classification de données structurées (Chen et Guestrin, 2016). Par ailleurs, les SVM ont été utilisés comme méthode de classification en raison de leur capacité à fonctionner efficacement dans des espaces de caractéristiques de haute dimension en identifiant des hyperplans optimaux pour la classification (Cortes et Vapnik, 1995).

Pour les langues disposant de suffisamment de modèles pré-entraînés disponibles via MTEB (Muennighoff et al., 2022), nous avons identifié le modèle de plongement le plus performant et l'avons principalement associé à un SVM en tant que classifieur. Cette approche exploite les forces des modèles de plongement pré-entraînés pour capturer les nuances spécifiques à la langue, tandis que le classifieur SVM garantit une performance robuste pour la classification multi-étiquettes. D'autre part, pour les langues avec des ressources pré-entraînées limitées, nous avons utilisé le modèle de plongement multilingue "Multilingual E5 large instruct" (Wang et al., 2024) en combinaison avec XGBoost en tant que classifieur. Le modèle, conçu pour généraliser à travers diverses langues, a permis au système de maintenir des performances élevées, même dans des contextes limités en ressources.

## 4 Configuration expérimentale

Cette section décrit la configuration expérimentale, y compris le fractionnement des données, le prétraitement, le réglage des hyperparamètres, les ressources de calcul et les outils et bibliothèques utilisés, dans un souci de reproductibilité et de transparence. Toutes les expériences et protocoles d'évaluation présentés dans ce travail sont réalisés conformément aux directives spécifiées dans SemEval-2025 Task 11 (Muhammad et al., 2025b), qui établit le cadre pour la détection des émotions basée sur le texte.

## 4.1 Partitions et utilisation des données

Le jeu de données (Muhammad et al., 2025a) a été divisé en trois sous-ensembles : entraînement, développement (validation) et test. Plus précisément, 80 % de l’ensemble de données d’entraînement ont été alloués à l’entraînement, tandis que les 20 % restants ont été réservés à la validation pour faciliter la sélection des modèles. Une fois le modèle le plus performant identifié lors de la phase de validation, l'intégralité des données d'entraînement et de développement a été combinée pour réentraîner le modèle final. Ce modèle final a ensuite été évalué sur le jeu de données de test, qui a été mis à l'écart pendant tout le processus d'entraînement afin d'assurer une évaluation impartiale de la performance de généralisation du modèle. Cette approche respecte les pratiques standard dans la recherche en apprentissage automatique pour prévenir les fuites de données et assurer une évaluation robuste (Goodfellow et al., 2016).

## 4.2 Prétraitement

Le prétraitement du jeu de données a été effectué à l'aide de la bibliothèque clean-text. Le pipeline de prétraitement impliquait plusieurs étapes pour nettoyer et standardiser les données textuelles. Initialement, tout le texte a été converti en minuscules, et les espaces inutiles ont été supprimés pour éliminer la redondance. Les caractères spéciaux, les URL et les emojis ont été filtrés à l'aide d'expressions régulières. Les emojis ont été remplacés par leurs descriptions textuelles correspondantes (par exemple, ☺→ "visage souriant"). La ponctuation a également été supprimée, et la tokenisation a été effectuée à l'aide de tokeniseurs spécifiques à la langue pour assurer une segmentation optimale, et les mots vides ont été supprimés pour réduire davantage le bruit. Ces étapes ont permis de garantir que les données étaient propres et cohérentes dans tous les sous-ensembles. Le prétraitement a été appliqué uniformément aux ensembles de données d'entraînement, de validation et de test pour éviter d'introduire des biais ou des incohérences. Il a été démontré que de telles étapes de prétraitement améliorent les performances des modèles de TALN en réduisant le bruit et en simplifiant les représentations d’entrée (Zhang et Wang, 2020).

## 4.3 Réglage hyperparamétrique

Le réglage des hyperparamètres a utilisé Optuna (Akiba et al., 2019) pour optimiser les hyperparamètres SVM et XGBoost. L'optimisation bayésienne a équilibré l'exploration et l'exploitation, avec des configurations évaluées sur l'ensemble de validation. La meilleure configuration a été sélectionnée en fonction de la métrique de performance.

## 4.4 Entraînement et optimisation des modèles

L'ajustement du modèle avec LoRA et l'entraînement des modèles MLP et XGBoost ont utilisé l'entropie croisée binaire (BCE) comme fonction de perte pour les pistes A et C, et l'entropie croisée pour la piste B, en raison de sa pertinence pour les tâches de classification. Par ailleurs, l'entraînement du modèle SVM a employé la perte hinge. En utilisant LoRA, nous avons ajusté finement les matrices Q, K, et V pour les modèles transformeurs d'extraction de caractéristiques, comme le montre le Tableau 3. Compte tenu de l'ensemble de données non équilibré, une approche de perte pondérée a été utilisée pour s'assurer que le modèle apprenait adéquatement de toutes les classes. L'optimisation pour l'ajustement fin des modèles d'apprentissage profond a été effectuée à l'aide de l'optimiseur AdamW, qui améliore l'optimiseur Adam standard en découplant la décroissance des poids et les mises à jour du taux d'apprentissage (Loshchilov et Hutter, 2019). Pour améliorer encore la stabilité et la convergence de l'apprentissage, un planificateur de taux d'apprentissage à recuit cosinus avec redémarrages (Loshchilov et Hutter, 2017) a été utilisé. Cette approche d’ordonnancement a permis de réduire de manière adaptative le taux d’apprentissage au fil du temps, facilitant une meilleure exploration du paysage des pertes et améliorant la généralisation. Le modèle a été entraîné pendant un nombre fixe d'époques, et l'arrêt précoce a été utilisé pour terminer l'entraînement si la performance de validation stagnait, évitant ainsi le surapprentissage.

p04-01.png

Tableau 1 : Résultats sur les pistes A, B et C montrant les scores F1 macro-moyens de Notre modèle, les scores du meilleur modèle des participants, le meilleur modèle du jeu de données de la tâche avec sa référence (Muhammad et al., 2025a) et les classements.

BP*=résultat du rang 1 BDP**=meilleur résultat de l’article sur l’ensemble de données (Muhammad et coll., 2025a) pt***=portugais Le meilleur résultat de l’article sur l’ensemble de données pour la piste A est identique à celui de la piste C.

p04-02.png

Figure 1 : Matrices de confusion pour chaque langue à travers les pistes A, B et C.

## 4.5 Outils et bibliothèques

La mise en œuvre des expériences a utilisé plusieurs outils et bibliothèques de pointe. Les modèles d'apprentissage profond ont été mis en œuvre et entraînés en utilisant PyTorch (Paszke et al., 2019). Pour la manipulation des données et les métriques d'évaluation, Scikit-Learn a été employé (Pedregosa et al., 2011). Les modèles de boosting de gradient ont été évalués à l'aide de XGBoost (Chen and Guestrin, 2016). Les modèles transformeurs pré-entraînés ont été affinés en utilisant Hugging Face Transformers (Wolf et al., 2020). De plus, la bibliothèque Sentence Transformers a été utilisée pour charger les modèles de plongement (Reimers and Gurevych, 2019)(Reimers and Gurevych, 2020a). Ces outils et bibliothèques sont réputés dans la communauté du machine learning et ont été choisis pour leur fiabilité et leurs performances.

## 4.6 Ressources informatiques

Les expériences ont utilisé un GPU Kaggle Tesla P100 pour un entraînement efficace du modèle, une évaluation et un réglage des hyperparamètres, assurant la reproductibilité avec un matériel comparable.

## 5 Résultats

Des expériences approfondies ont été menées sur plusieurs modèles pour déterminer l'approche la plus efficace pour la détection d'émotions multi-étiquettes dans diverses langues. Le modèle sélectionné a été entraîné sur des ensembles de données correspondant à chaque langue, et ses performances ont été analysées à l'aide de l'ensemble de données de test. Les résultats de l'évaluation sont présentés au tableau 1. Des résultats plus détaillés et une analyse supplémentaire peuvent être trouvés dans l'Appendice A.

Notamment, notre approche a obtenu la première place dans les langues oromo, tigrigna et kinyarwanda dans la piste C du concours. Cette performance solide met en évidence l'efficacité de l'utilisation de plongements de modèles spécifiques à la langue adaptés aux caractéristiques linguistiques de chaque langue.

Une comparaison de nos résultats avec les études de référence (Muhammad et al., 2025a) met en évidence l'efficacité de notre approche. En exploitant les plongements de modèles spécifiques au domaine, nos modèles ont pu combler l'écart dans la classification des émotions pour les langues peu dotées.

Le tableau 2 met en évidence les principales limitations de la compréhension contextuelle du modèle. Par exemple, le modèle a confondu la peur avec la tristesse dans « I'm just numb », en raison d'un lien trop simplifié entre l'engourdissement et la peur, montrant une mauvaise interprétation lexicale sans contexte. Un autre exemple montre l'incapacité du modèle à reconnaître le contraste temporel dans « at the time », passant à côté de la tristesse actuelle impliquée par l'indifférence passée, ce qui indique un besoin de traitement sémantique plus approfondi. Dans le troisième exemple, le modèle a détecté la tristesse et la peur dans la révélation de la maladie terminale d'un père, mais n'a pas détecté la colère et la surprise intégrées contextuellement, en particulier la colère implicite envers « she » qui connaissait le cancer et la surprise de recevoir des nouvelles qui changent la vie avant un événement important, révélant des lacunes dans l'extraction des implications émotionnelles des récits complexes.

La figure 1 présente les matrices de confusion regroupées pour les pistes A, B et C, mettant en évidence les performances de classification et les classifications erronées à travers différents niveaux d'intensité et langues.

p05-01.png

Tableau 2 : Tableau d'analyse des erreurs pour la langue anglaise de la piste A

## 6 Conclusion

Cette étude a présenté un examen complet de la détection d'émotions multilingue multi-étiquettes, abordant les tâches de classification binaire, d'estimation de l'intensité et de détection interlingue. Nos résultats indiquent que les modèles de plongement spécifiques à la langue, lorsqu'ils sont associés à des classifieurs tels que SVM et XGBoost, offrent une approche robuste pour capturer les caractéristiques linguistiques et culturelles subtiles inhérentes aux données textuelles diverses. Les résultats expérimentaux, mesurés en scores F1 macro-moyen compétitifs, soulignent le potentiel de ces modèles sur mesure pour combler les écarts de performance, en particulier dans les langues à faibles ressources où la rareté des données et les structures grammaticales complexes présentent des défis importants.

L'importance de cette recherche réside dans sa démonstration que l'intégration de techniques de prétraitement innovantes avec des modèles de plongement de pointe peut conduire à des améliorations substantielles des performances de reconnaissance des émotions. Cela a de larges implications pour les applications dans l'analyse des réseaux sociaux, la recherche comportementale et d'autres domaines où la compréhension des expressions émotionnelles nuancées est cruciale.

Néanmoins, les limitations actuelles de l'analyse des émotions multilingue comprennent le manque de données annotées pour les langues peu dotées et les défis liés à la capture des expressions émotionnelles nuancées, deux facteurs qui entravent les performances des modèles. Les recherches futures devraient donner la priorité à l’expansion des ensembles de données multilingues, à l’amélioration des techniques de prétraitement et au développement de nouvelles architectures pour stimuler la généralisation et l’adaptabilité des modèles. L'ajustement fin des modèles pour les langues peu dotées pourrait également améliorer l'exactitude de la détection des émotions, faisant avancer le domaine et créant des systèmes de reconnaissance des émotions plus efficaces et sensibles à la langue.

## Notes

1 https://github.com/YNWA-PZ/SemEval2025-task11

2 Traitement du langage naturel

3 Longue mémoire à court terme

4 réseaux neuronaux convolutifs

5 Modèles de langage multilingues

6 Grands modèles de langage

7 Adaptation de faible rang

8 Perceptron multicouche

9 Benchmark massif de plongement de texte

## Références

Amine Abdaoui, Mohamed Berrimi, Mourad Oussalah, and Abdelouahab Moussaoui. 2021. Dziribert: a pre-trained language model for the algerian dialect. arXiv preprint arXiv:2109.12346.

Marah Abdin, Jyoti Aneja, Hany Awadalla, Ahmed Awadallah, Ammar Ahmad Awan, Nguyen Bach, Amit Bahree, Arash Bakhtiari, Jianmin Bao, Harkirat Behl, Alon Benhaim, Misha Bilenko, Johan Bjorck, Sébastien Bubeck, Martin Cai, Qin Cai, Vishrav Chaudhary, Dong Chen, Dongdong Chen, and 110 others. 2024. Phi-3 technical report: A highly capable language model locally on your phone. Preprint, arXiv:2404.14219.

David Adelani. 2023a. bert-base-multilingual-cased-finetuned-kinyarwanda. https://huggingface.co/Davlan/bert-base-multilingual-cased-finetuned-kinyarwanda.

David Adelani. 2023b. xlm-roberta-large-finetuned-kinyarwanda. https://huggingface.co/Davlan/xlm-roberta-large-finetuned-kinyarwanda.

Meta AI. 2025. Llama 3.2 1b instruct model. https://github.com/meta/llama.A fine-tuned version of the Llama 3.2 model optimized for instruction-following tasks.

Takuya Akiba, Shotaro Sano, Toshihiko Yanase, Takeru Ohta, and Masanori Koyama. 2019. Optuna: A next-generation hyperparameter optimization framework. Proceedings of the 25th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining, pages 2623–2631.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Zakaria Benmounah, Abdennour Boulesnane, Abdeladim Fadheli, and Mustapha Khial. 2023. Sentiment analysis on algerian dialect with transformers. Applied Sciences, 13(20):11157.

José Cañete, Gabriel Chaperon, Rodrigo Fuentes, JouHui Ho, Hojin Kang, and Jorge Pérez. 2020. Spanish pre-trained bert model and evaluation data. In PML4DC at ICLR 2020.

Branden Chan, Stefan Schweter, and Timo Möller. 2020. German's next language model. Preprint, arXiv:2010.10906.

Tianqi Chen and Carlos Guestrin. 2016. Xgboost: A scalable tree boosting system. In Proceedings of the 22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining, pages 785–794. ACM.

Aaron Chibb. 2023. German_semantic_sts_v2. https://huggingface.co/aari1995/German_Semantic_STS_V2.

Kevin Clark, Minh-Thang Luong, Quoc V Le, and Christopher D Manning. 2020. Electra: Pre-training text encoders as discriminators rather than generators. In International Conference on Learning Representations (ICLR).

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116.

Corinna Cortes and Vladimir Vapnik. 1995. Supportvector networks. Machine Learning, 20(3):273–297.

Zihang Dai, Guokun Lai, Yiming Yang, and Quoc V. Le. 2020. Funnel-transformer: Filtering out sequential redundancy for efficient language processing. Preprint, arXiv:2006.03236.

Davlan. 2025. Bert base multilingual cased fine-tuned on amharic. https://huggingface.co/Davlan/bert-base-multilingual-cased-finetuned-amharic. Accessed: 2025-02-24.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. BERT: pre-training of deep bidirectional transformers for language understanding. CoRR, abs/1810.04805.

Konstantin Dobler and Gerard de Melo. 2023. Focus: Effective embedding initialization for monolingual specialization of multilingual models. Preprint, arXiv:2305.14481.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2020. Languageagnostic bert sentence embedding. Preprint, arXiv:2007.01852.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2022. Languageagnostic bert sentence embedding. Preprint, arXiv:2007.01852.

Ricardo Filho. 2023. bert-base-portuguese-cased-nli-assin-2. https://huggingface.co/ricardo-filho/bert-base-portuguese-cased-nli-assin-2.

Kamel Gaanoun, Abdou Mohamed Naira, Anass Allak, and Imade Benelallam. 2023. Darijabert: a step forward in nlp for the written moroccan dialect.

Ian Goodfellow, Yoshua Bengio, and Aaron Courville. 2016. Deep Learning. MIT Press.

Daniel Heinz. 2023. e5-base-sts-en-de: A bilingual text embedding model for english and german. Hugging Face Model Hub. Accessed: 2025-02-25.

Edward J Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, and Weizhu Chen. 2021. Lora: Low-rank adaptation of large language models. arXiv preprint arXiv:2106.09685. iampanda. 2024. zpoint-large-embedding-zh. https://huggingface.co/iampanda/zpoint_large_embedding_zh.

Ananya Joshi, Aditi Kajale, Janhavi Gadre, Samruddhi Deode, and Raviraj Joshi. 2022. L3cube-mahasbert and hindsbert: Sentence bert models and benchmarking bert sentence representations for hindi and marathi. arXiv preprint arXiv:2211.11187.

Per E Kummervold, Javier De la Rosa, Freddy Wetjen, and Svein Arne Brygfjeld. 2021. Operationalizing a national digital library: The case for a norwegian transformer model. In Proceedings of the 23rd Nordic Conference on Computational Linguistics (NoDaLiDa), pages 20–29, Reykjavik, Iceland (Online). Linköping University Electronic Press, Sweden.

Yurii Laba, Volodymyr Mudryi, Dmytro Chaplynskyi, Mariana Romanyshyn, and Oles Dobosevych. 2023. Contextual embeddings for Ukrainian: A large language model approach to word sense disambiguation. In Proceedings of the Second Ukrainian Natural Language Processing Workshop (UNLP), pages 11–19, Dubrovnik, Croatia. Association for Computational Linguistics.

Chankyu Lee, Rajarshi Roy, Mengyao Xu, Jonathan Raiman, Mohammad Shoeybi, Bryan Catanzaro, and Wei Ping. 2024. Nv-embed: Improved techniques for training llms as generalist embedding models. arXiv preprint arXiv:2405.17428.

Mike Lewis, Yinhan Liu, Naman Goyal, Marjan Ghazvininejad, Abdelrahman Mohamed, Omer Levy, Veselin Stoyanov, and Luke Zettlemoyer. 2019. BART: denoising sequence-to-sequence pre-training for natural language generation, translation, and comprehension. CoRR, abs/1910.13461.

Shiyu Li, Yang Tang, Shizhe Chen, and Xi Chen. 2024. Conan-embedding: General text embedding with more and better negative samples. Preprint, arXiv:2408.15710. lier007. 2023. xiaobu-embedding-v2: A text embedding model. Hugging Face Model Hub. Accessed: 2025-02-25.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Roberta: A robustly optimized BERT pretraining approach. CoRR, abs/1907.11692.

Ilya Loshchilov and Frank Hutter. 2017. Sgdr: Stochastic gradient descent with warm restarts. Preprint, arXiv:1608.03983.

Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization. International Conference on Learning Representations.

Rui Melo. 2023. bert-large-portuguese-cased-sts. https://huggingface.co/rufimelo/bert-large-portuguese-cased-sts.

Benjamin Minixhofer. 2023. roberta-large-wechsel-ukrainian. https://huggingface.co/benjamin/roberta-large-wechsel-ukrainian.

Isabelle Mohr, Markus Krimmel, Saba Sturua, Mohammad Kalim Akram, Andreas Koukounas, Michael Günther, Georgios Mastrapas, Vinit Ravishankar, Joan Fontanals Martínez, Feng Wang, and 1 others. 2024. Multi-task contrastive learning for 8192-token bilingual text embeddings. arXiv preprint arXiv:2402.17016.

Niklas Muennighoff, Nouamane Tazi, Loïc Magne, and Nils Reimers. 2022. Mteb: Massive text embedding benchmark. arXiv preprint arXiv:2210.07316.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Nedjma Ousidhoum, Abinew Ayele, Saif M Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023. Semeval-2023 task 12: sentiment analysis for african languages (afrisenti-semeval). arXiv preprint arXiv:2304.06845.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, and 29 others. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, and 2 others. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Jianmo Ni, Gustavo Hernández Ábrego, Noah Constant, Ji Ma, Keith B. Hall, Daniel Cer, and Yinfei Yang. 2021. Sentence-t5: Scalable sentence encoders from pre-trained text-to-text models. Preprint, arXiv:2108.08877.

Rodrigo Nogueira, Wei Yang, Jimmy Lin, and Kyunghyun Cho. 2019. Document expansion by query prediction. Preprint, arXiv:1904.08375.

Finbarrs Oketunji. 2024a. pmmlv2-fine-tuned-hausa. https://huggingface.co/0xnu/pmmlv2-fine-tuned-hausa.

Finbarrs Oketunji. 2024b. pmmlv2-fine-tuned-igbo. https://huggingface.co/0xnu/pmmlv2-fine-tuned-igbo.

Serry Taiseer Sibaee Omer Nacar, Anis Koubaa and Lahouari Ghouti. 2025. Gate: General arabic text embedding for enhanced semantic textual similarity with hybrid loss training. Submitted to COLING 2025.

Adam Paszke, Sam Gross, Francisco Massa, Adam Lerer, James Bradbury, Gregory Chanan, Trevor Killeen, Zeming Lin, Natalia Gimelshein, Luca Antiga, and 1 others. 2019. Pytorch: An imperative style, high-performance deep learning library. Advances in Neural Information Processing Systems, 32.

Fabian Pedregosa, Gaël Varoquaux, Alexandre Gramfort, Vincent Michel, Bertrand Thirion, Olivier Grisel, Mathieu Blondel, Peter Prettenhofer, Ron Weiss, Vincent Dubourg, and 1 others. 2011. Scikit-learn: Machine learning in python. Journal of Machine Learning Research, 12:2825–2830.

Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, Ilya Sutskever, and 1 others. 2019. Language models are unsupervised multitask learners. OpenAI blog, 1(8):9.

Rasyosef. 2025a. Llama 3.2 1b fine-tuned on amharic. https://huggingface.co/rasyosef/Llama-3.2-1B-Amharic. Accessed: 2025-02-24.

Rasyosef. 2025b. Roberta amharic text embedding (medium). https://huggingface.co/rasyosef/roberta-amharic-text-embedding-medium. Accessed: 2025-02-24.

Nils Reimers and Iryna Gurevych. 2019. Sentence-bert: Sentence embeddings using siamese bert-networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Nils Reimers and Iryna Gurevych. 2020a. Making monolingual sentence embeddings multilingual using knowledge distillation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Nils Reimers and Iryna Gurevych. 2020b. Making monolingual sentence embeddings multilingual using knowledge distillation. Preprint, arXiv:2004.09813.

Manuel Romero. 2023. multilingual-e5-large-ft-sts-spanish-matryoshka-768-64-5e. https://huggingface.co/mrm8488/multilingual-e5-large-ft-sts-spanish-matryoshka-768-64-5e.

Ali Safaya, Moutasem Abdullatif, and Deniz Yuret. 2020. KUISAIL at SemEval-2020 task 12: BERTCNN for offensive speech identification in social media. In Proceedings of the Fourteenth Workshop on Semantic Evaluation, pages 2054–2059, Barcelona (online). International Committee for Computational Linguistics.

Stefan Schweter. 2020. electra-base-ukrainian-cased-discriminator. https://huggingface.co/lang-uk/electra-base-ukrainian-cased-discriminator. sentence transformers. 2024. all-minilm-l12-v2. https://huggingface.co/sentence-transformers/all-MiniLM-L12-v2.

Artem Snegirev, Maria Tikhonova, Anna Maksimova, Alena Fenogenova, and Alexander Abramov. 2025. The russian-focused embedders' exploration: rumteb benchmark and russian embedding model design. Preprint, arXiv:2408.12503.

Fábio Souza, Rodrigo Nogueira, and Roberto Lotufo. 2020. BERTimbau: pretrained BERT models for Brazilian Portuguese. In 9th Brazilian Conference on Intelligent Systems, BRACIS, Rio Grande do Sul, Brazil, October 20-23 (to appear).

Saba Sturua, Isabelle Mohr, Mohammad Kalim Akram, Michael Günther, Bo Wang, Markus Krimmel, Feng Wang, Georgios Mastrapas, Andreas Koukounas, Andreas Koukounas, Nan Wang, and Han Xiao. 2024. jina-embeddings-v3: Multilingual embeddings with task lora. Preprint, arXiv:2409.10173.

Akshita Sukhlecha. 2024. Bhasha-embed-v0. Hugging Face.

Gemma Team. 2024a. Gemma.

Qwen Team. 2024b. Qwen2.5: A party of foundation models.

Jin Wang, Liang-Chih Yu, K Robert Lai, and Xuejie Zhang. 2016. Dimensional sentiment analysis using a regional cnn-lstm model. In Proceedings of the 54th annual meeting of the association for computational linguistics (volume 2: Short papers), pages 225–230.

Liang Wang, Nan Yang, Xiaolong Huang, Linjun Yang, Rangan Majumder, and Furu Wei. 2023. Improving text embeddings with large language models. arXiv preprint arXiv:2401.00368.

Liang Wang, Nan Yang, Xiaolong Huang, Linjun Yang, Rangan Majumder, and Furu Wei. 2024. Multilingual e5 text embeddings: A technical report. arXiv preprint arXiv:2402.05672.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, and 1 others. 2020. Transformers: State-of-the-art natural language processing. Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38–45.

Rasy Yosef. 2025. Bert amharic text embedding (medium). https://huggingface.co/rasyosef/bert-amharic-text-embedding-medium. Accessed: 2025-02-24.

Dun Zhang, Jiacheng Li, Ziyang Zeng, and Fulong Wang. 2025. Jasper and stella: distillation of sota embedding models. Preprint, arXiv:2412.19048.

Li Zhang and Jun Wang. 2020. A comprehensive guide to text data preprocessing. Journal of Data Science, 12:45–67.

Xin Zhang, Yanzhao Zhang, Wen Xie, Mingxin Li, Ziqi Dai, Dingkun Long, Pengjun Xie, Meishan Zhang, Wenjie Li, and Min Zhang. 2024. Gme: Improving universal multimodal retrieval by multimodal llms. Preprint, arXiv:2412.16855.

## A Sélection du modèle

Le jeu de données d'entraînement de la piste A a été utilisé pour la sélection du modèle, où il a été divisé selon un rapport 80/20 pour créer un ensemble d'entraînement et un ensemble de validation. Plusieurs modèles ont été évalués sur cette division pour identifier le modèle optimal en fonction des métriques de performance telles que le rappel, la précision et le score F1. Le modèle qui a atteint le meilleur équilibre entre ces métriques a été choisi comme modèle final et appliqué de manière cohérente sur les trois pistes – A, B et C. Une analyse comparative détaillée des performances des différents modèles pour chaque langue est présentée dans le tableau 3, où chaque ligne correspond à une langue spécifique et inclut les résultats pour plusieurs modèles, avec des colonnes rapportant le rappel, la précision et le score F1 pour chacune.

Le tableau 3 fournit une comparaison complète des performances des modèles pour chaque langue, aidant à la sélection du modèle final appliqué aux pistes A, B et C.

Tableau 3: Comparaison des performances des modèles pour différentes langues

p10-01.png

Suite de la page précédente

p11-01.png

Suite de la page précédente

p12-01.png

Suite de la page précédente

p13-01.png

Suite de la page précédente

p14-01.png
