> Machine translation (fr) of "Multimodal Classification System for Hausa Using LLMs and Vision Transformers" by Ali Mijiyawa, Fatiha Sadat, https://upjournals.up.ac.za/index.php/dhasa/article/view/6737, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Système de classification multimodal pour le Hausa utilisant des LLM et des transformeurs de vision

Ali Mijiyawa, Fatiha Sadat

**Affiliations**  
Ali Mijiyawa1  
Fatiha Sadat1  
1Université du Québec à Montréal (UQAM), Montreal, QC, Canada  
  
|  


## Résumé

Cet article présente un système de Visual Question Answering (VQA) basé sur la classification pour la langue haoussa, intégrant de grands modèles de langage (LLM) et des transformeurs de vision. En peaufinant les LLM sur du texte haoussa monolingue et en fusionnant leurs représentations avec celles d'encodeurs de vision de pointe, notre système prédit les réponses à partir d'un vocabulaire fixe. Les expériences menées sur le jeu de données HaVQA, sous des régimes d'augmentation texte-image hors ligne, adaptés à la spécificité du haoussa en tant que langue peu dotée, montrent que cette stratégie d'augmentation donne les meilleures performances par rapport à la référence, atteignant une exactitude de 35,85 %, une similarité de Wu-Palmer de 35,89 % et un score F1 de 15,32 %.

## 1 Introduction

La tâche de VQA peut être abordée à travers trois paradigmes : la classification ouverte, consistant à sélectionner une réponse parmi un vocabulaire fixe ; le questionnaire à choix multiples (QCM), choisissant parmi des options données ; et la génération, produisant des réponses en texte libre, parfois avec des justifications (Dua et al., 2020). Cette étude adopte une approche basée sur la classification, considérant la VQA comme une tâche multi-classes à vocabulaire fermé où le modèle sélectionne la réponse correcte parmi un ensemble de labels prédéfinis à partir d'une image et d'une question.

Les modèles de langage basés sur les transformeurs tels que BERT (Devlin et al., 2018) ont permis des progrès significatifs en VQA pour les langues bien dotées en ressources. Cependant, de nombreuses langues africaines, y compris le haoussa, restent sous-représentées en raison du manque de grands corpus multimodaux annotés (Kumar et al., 2022; Hedderich et al., 2021), ce qui entrave le développement de systèmes VQA capables de capturer leurs spécificités linguistiques et culturelles. À notre connaissance, aucune étude précédente n'a exploré le fine-tuning des grands modèles de langage (LLMs) combinés avec des transformeurs de vision pour la VQA basée sur la classification dans des contextes africains peu dotés en ressources. De plus, aucun travail antérieur n'a examiné les techniques d'augmentation de données spécifiquement adaptées aux systèmes de VQA dans les langues africaines.

Dans cette étude, nous visons à explorer le potentiel non génératif des LLM dans ce cadre, en nous concentrant sur la langue haoussa. Nous présentons un système Hausa VQA basé sur la classification combinant des LLM affinés avec des transformeurs de vision état de l'art.

En utilisant l'ensemble de données HaVQA (Parida et al., 2023b), nous évaluons les paradigmes d'entraînement pour évaluer l'impact de l'augmentation des données de texte et d'image, en nous concentrant sur l'augmentation hors ligne adaptée au Hausa, où les données sont étendues avant l'entraînement via la réécriture du texte et les perturbations d'image, et nous comparons cela à une ligne de base sans augmentation.

Nos principales contributions sont doubles: (i) Nous réalisons un banc d'essai multimodal complet de neuf LLMs et de quatre transformeurs de vision (36 variantes de modèles au total) dans un cadre d'ajustement fin unifié pour le VQA en haoussa ; et (ii) Nous proposons un cadre d'augmentation de données à faibles ressources et d'amélioration multimodale, combinant des transformations de texte et d'image adaptées aux caractéristiques linguistiques et culturelles du haoussa. Cela étend le jeu de données HaVQA (Parida et al., 2023a) en HaVQA_aug et produit des améliorations mesurables de l'exactitude de la classification, de la similarité Wu-Palmer et du score F1 entre les modèles.

Le reste de l'article est organisé comme suit : la section 2 discute des travaux connexes ; la section 2.4 fournit des informations générales sur la langue haoussa ; la section 3 formalise la tâche de VQA et présente la méthodologie proposée ; la section 4 présente nos expériences et évaluations ; la section 5 discute des résultats ; et la section 6 conclut l'article avec des orientations futures.

## 2 Travaux connexes

## 2.1 VQA pour les langues africaines

Les récentes avancées en VQA exploitent des modèles basés sur les transformeurs tels que BERT (Devlin et al., 2018) et Vision Transformer (Dosovitskiy et al., 2020) pour intégrer les informations visuelles et textuelles (Tan et Bansal, 2019; Lu et al., 2019). En Afrique, seuls trois jeux de données VQA existent : HaVQA pour le haoussa utilisant des modèles non volumineux (Parida et al., 2023a), CVQA couvrant plusieurs langues africaines à l'exception du haoussa avec de grands modèles multimodaux (Romero et al., 2024), et SwahiliVQA avec 10 000 images et 41 448 paires de questions-réponses, atteignant une exactitude de 38,38 % avec des modèles non volumineux (MBWANA et Long Hoang, 2025). L’augmentation des données améliore la diversité des ensembles de données et la généralisation des modèles (Chen et al., 2022; Yang et al., 2022). Des défis persistent, notamment les performances limitées de modèles comme GPT-4o (Olufemi et al., 2025) et les biais culturels mis en évidence par CulturalVQA et WorldCuisines (Nayak et al., 2024; Winata et al.).

## 2.2 LLM pour les langues africaines

Les LLM multilingues tels que mBERT (Devlin et al., 2018) et XLM-R (Conneau et al., 2020) sont souvent sous-performants sur les langues africaines en raison de leur rareté dans les corpus de pré-entraînement (Hedderich et al., 2021; Blasi et al., 2022). L'ajustement fin adaptatif (par exemple, MAFT (Alabi et al., 2022)) et les modèles entraînés à partir de zéro (par exemple, AfriBERTa (Ogueji et al., 2021), AfroLM (Doe et al., 2023)) améliorent l'alignement avec les langues africaines ainsi que la classification de textes et les systèmes de questions-réponses (Yu et al., 2025). Pour Hausa, les défis comprennent des ensembles de données limités, des variations dialectales et une tokenisation sous-optimale (Muhammad et al., 2025). Les ressources communautaires comme HausaNLP, AfroBench (Ojo et al., 2023) et IrokoBench (Adelani et al., 2025) soutiennent le développement du TAL mais mettent en évidence des écarts de performance persistants. L'intégration de ces modèles spécifiques à la langue avec des transformeurs de vision et une augmentation de données culturellement adaptée est essentielle pour un VQA haoussa efficace.

## 2.3 Augmentation des données

Les avancées récentes en matière d'augmentation des données améliorent à la fois le texte et les images. Les techniques textuelles incluent le remplacement de synonymes, EDA (Wei and Zou, 2019), la rétrotraduction (Sennrich et al., 2016) et la paraphrase basée sur les LLM (Ding et al., 2024), tandis que les méthodes d'image utilisent des transformations géométriques et photométriques, MixUp et CutOut (Shorten and Khoshgoftaar, 2019a). Dans le VQA, l'augmentation multimodale combine les perturbations visuelles avec la reformulation des questions, la génération de QA et les exemples adverses (Chen et al., 2022). De telles stratégies, intégrées à des LLM adaptés, sont cruciales pour améliorer la VQA basée sur la classification dans les langues africaines à faibles ressources comme le haoussa.

## 2.4 Langue haoussa

Le haoussa, une langue tchadienne de la famille afro-asiatique, est parlée par plus de 200 millions de personnes en Afrique de l’Ouest et en Afrique centrale (Muhammad et al., 2025). Il fonctionne comme une lingua franca régionale et possède une riche tradition littéraire dans les scripts boko (latin) et ajami (dérivé de l'arabe). Malgré son importance culturelle, le haoussa reste une langue à faibles ressources en TALN, confrontée à des ensembles de données limités, à une tokenisation sous-optimale et à des variations dialectales (Muhammad et al., 2025). Des travaux récents ont fait progresser la classification de textes, l'analyse de sentiments, la traduction automatique, la NER et l'étiquetage POS, tandis que des jeux de données vocaux comme Common Voice et des ressources multimodales telles que HaVQA soutiennent la recherche en VQA. Les modèles pré-entraînés comme AfriBERTa et le catalogue HausaNLP améliorent davantage l'accessibilité et le développement dans ces tâches.

## 3 Méthodologie proposée

La tâche VQA Hausa adapte la réponse aux questions visuelles à Hausa, dans le but de construire des modèles qui comprennent les questions Hausa sur les images et fournissent des réponses précises en combinant la compréhension du langage avec le raisonnement visuel (Parida et al., 2023a; Antol et al., 2015). Ce travail promeut une IA inclusive pour les locuteurs de langues peu dotées en ressources (Nekoto et al., 2020; Hedderich et al., 2021), avec des jeux de données comme HaVQA (Parida et al., 2023a) fournissant des benchmarks pour la recherche multilingue et multimodale.

## 3.1 Architecture système

Notre système proposé se compose d'un encodeur de texte (LLM) qui convertit une question haoussa q en un vecteur dense, d'un encodeur d'image (ViT) produisant des plongements visuels au niveau des patchs, d'une couche de fusion combinant les deux modalités par concaténation ou attention intermodale, et d'une tête de classification mappant la représentation fusionnée à un vocabulaire global de réponses haoussa A. Étant donné une paire question-image (q, I), le modèle prédit une étiquette unique a′ ∈ A. L'espace de réponses A comprend 2 991 étiquettes haoussa de référence, garantissant que chaque paire d'entrée correspond exactement à une étiquette.

Nous adoptons une approche VQA basée sur la classification pour le Hausa, suivant HaVQA (Parida et al., 2023b).

Cela simplifie la modélisation et permet une supervision directe avec un ensemble d'étiquettes fixe, évitant les difficultés de la génération de réponses en texte libre dans les langues peu dotées.

## 3.2 Augmentation hors ligne vs. aucune augmentation

Comme le montre la Figure 1, le modèle de référence (sans augmentation) est ajusté uniquement sur le jeu de données HaVQA original (Parida et al., 2023a), servant de référence de performance. En revanche, l'augmentation hors ligne (Figure 2) étend le jeu de données en dupliquant les images avec des transformations géométriques (par exemple, des retournements et des rotations aléatoires) et en paraphrasant les paires de questions-réponses en anglais à l'aide du remplacement de synonymes (Wei et Zou, 2019), qui sont ensuite traduites en haoussa (Parida et al., 2023a). Ces paires augmentées sont liées aux images transformées, créant ainsi un ensemble de données fixe plus grand. La comparaison de ces deux paramètres permet une évaluation systématique de l'impact de l'augmentation des données sur la précision de la classification, l'alignement sémantique et la robustesse dans les scénarios à faibles ressources.

## 4 Expériences et évaluations

## 4.1 Ensemble de données HaVQA et configuration de l'évaluation

Nous utilisons le jeu de données HaVQA (Parida et al., 2023a), qui contient 6 022 paires de questions-réponses anglais-hausa couvrant 2 991 étiquettes hausa uniques et 1 555 images de Visual Genome (Krishna et al., 2017). Le haoussa étant une langue à faibles ressources, nous avons fusionné l'ensemble de développement et l'ensemble de test d'origine en un seul ensemble d'évaluation (Kann et al., 2019) afin de maximiser les données d'entraînement. Cette pratique, courante en TAL pour les langues peu dotées, augmente la robustesse de l'entraînement tout en maintenant une évaluation complète.

## 4.2 Détails de l'entraînement (Hyperparamètres)

Tous les modèles ont été entraînés pendant 10 à 20 époques à l'aide du Trainer de HuggingFace (exécutions finales: 17 époques) avec une graine fixe de 12345. L'entraînement et l'évaluation ont utilisé une taille de lot de 32 par appareil. Nous avons utilisé AdamW avec learning_rate = 1 × 10⁻⁵ et weight_decay = 1 × 10⁻⁴. La précision a été définie sur bfloat16, et l'évaluation, la journalisation et la sauvegarde des points de contrôle ont eu lieu toutes les 100 étapes, en conservant les trois derniers points de contrôle. Le meilleur modèle a été sélectionné en fonction de WUPS. Le chargement des données a utilisé 8 workers de chargement et a conservé toutes les colonnes. L'entraînement a été effectué sur un seul GPU NVIDIA A100 ou L4.

p03-01.png

Figure 1 : Système de base : modèle de VQA en haoussa combinant un grand modèle de langage (LLM), inspiré par Parida et al. (2023b).

p03-02.png

Figure 2: Augmentation hors ligne: modèle VQA Hausa entraîné sur des données pré-augmentées avant la fusion multimodale (Zhang et al., 2015; Wei et Zou, 2019; Parida et al., 2023b).

## 4.3 Signification des métriques

Nous évaluons Hausa VQA en utilisant l'exactitude, le score F1 (Pedregosa et al., 2011) et la similarité Wu-Palmer (WUP) (Wu et Palmer, 1994). L'exactitude mesure la proportion de prédictions correctes, tandis que le score F1 équilibre la précision et le rappel pour tenir compte du déséquilibre des classes. La similarité WUP, calculée via wup_similarity dans NLTK WordNet, évalue la relation sémantique entre les réponses prédites et de référence. Ensemble, ces mesures fournissent une évaluation complète, résumée dans le tableau 1.

## 4.4 Formation sur les modèles de tâches Hausa VQA

Les tableaux 2 et 3 énumèrent les neuf LLM et quatre transformeurs de vision évalués dans notre étude VQA Hausa. Associer chaque LLM avec chaque encodeur visuel donne 36 variantes de modèles, tous entraînés comme des classificateurs multi-classes sur un ensemble fixe d'étiquettes de réponses en Hausa, sans génération de séquence. Chaque paire question-image de HaVQA (Parida et al., 2023a) est encodée par le LLM et le transformeur de vision, les plongements fusionnés étant fournis à un classifieur. Nous comparons les performances en utilisant l'augmentation hors ligne sur le jeu de données élargi par rapport à la ligne de base sans augmentation.

## 4.4.1 Apprentissage sans augmentation

Dans cette configuration, le modèle est entraîné sur la division originale de HaVQA : 4 816 paires d'entraînement, 1 204 paires de test, couvrant 1 555 images au total. Chaque instance d'entraînement est un triplet (q, I, a) : une question en haoussa q, son image associée I, et la réponse de référence a. La question q est tokenisée et plongée à l'aide d'un encodeur de grand modèle de langage (LLM), tandis que l'image I est découpée en patchs et traitée par un transformeur de vision pour obtenir des plongements visuels. L'espace de réponse A est défini comme un ensemble fixe de vecteurs d'étiquettes, chacun encodant une réponse haoussa valide. Les plongements textuels et visuels sont fusionnés, généralement par attention intermodale, en une représentation unifiée. Une tête de classification projette ensuite ce vecteur fusionné sur l'espace d'étiquettes, et l'étiquette la mieux classée est décodée en texte haoussa comme prédiction finale. Cette ligne de base sert de configuration de référence pour évaluer l'impact des stratégies d'augmentation de données.

p04-01.png

Tableau 1 : Comparaison des métriques d'évaluation de VQA. Sources : (Antol et al., 2015 ; Rajpurkar et al., 2016 ; Malinowski et Fritz, 2014).

p04-02.png

Tableau 2: Informations sur le pré-entraînement Hausa, réglage fin, et le nombre de paramètres des différents LLM utilisés pour le système Hausa VQA.

## 4.4.2 Entraînement par augmentation hors ligne

Pour construire le jeu de données augmenté, chaque triplet question-réponse-image en anglais (q<sub>en</sub>, i<sub>en</sub>, a<sub>en</sub>) issu du corpus HaVQA (Parida et al., 2023a) est dupliqué : l'instance originale est conservée, tandis que sa copie est transformée. Pour les composantes textuelles, le remplacement par synonymes (Wei and Zou, 2019) est appliqué exclusivement aux questions anglaises dupliquées q<sub>en</sub> en utilisant le module WordNet de la bibliothèque NLTK. Cela produit un jeu de questions-réponses en anglais parallèle contenant à la fois les questions originales et leurs variantes paraphrasées, chacune associée aux mêmes réponses standard. L’ensemble de données en anglais qui en résulte est ensuite traduit en haoussa (Parida et al., 2023a) à l’aide du module Translator de la bibliothèque googletrans. Pour les composantes visuelles, seules les images dupliquées subissent des transformations géométriques telles que des retournements horizontaux aléatoires et de légères rotations (Shorten et Khoshgoftaar, 2019b).

p04-03.png

Tableau 3: Nombre de paramètres des différents encodeurs d'image utilisés pour le système VQA Hausa.

Tableau 4 : Détails des partitions augmentées hors ligne de l'ensemble de données HaVQA pour l'entraînement et l'évaluation.

p04-04.png

En combinant les triplets originaux avec leurs homologues augmentés, nous obtenons le jeu de données augmenté HaVQA_aug, dont la taille est environ deux fois celle du corpus original HaVQA. Chaque instance d'entraînement est représentée par (q<sub>ha-aug</sub>, iha-aug, aha-aug), où q<sub>ha-aug</sub> désigne la question haoussa paraphrasée et traduite, iha-aug l'image transformée, et a<sub>ha-aug</sub> la réponse haoussa correspondante.

L'architecture d'entraînement reflète la configuration de référence : la question est encodée par un LLM, l'image augmentée est traitée par un transformeur de vision, et la représentation multimodale fusionnée est classée dans un ensemble fixe de catégories de réponses haoussa. L'approche hors ligne enrichit à la fois les modalités textuelle et visuelle avant l'entraînement.

## 5 Résultats et discussion

Les meilleurs scores d'exactitude et de Wu-Palmer obtenus par chaque LLM sous ces régimes sont présentés dans les tableaux 5 et 6.

Sous la référence sans augmentation, llama-3.2-1B + clip-vit-base-patch32 atteint 19,68 % d'exactitude et de WUP, avec le F1 le plus élevé parmi toutes les paires (Tableau 5). Cela reste inférieur au WUP de 30,86% rapporté pour DeiT-Base-P-224 + BERT-Base-Hausa (Parida et al., 2023a). Notamment, llama-3.2-1B fonctionne de manière robuste sur tous les encodeurs d'images malgré l'absence de pré-entraînement spécifique au Hausa. Avec l'augmentation hors ligne, la plupart des paires LLM-image montrent des gains plus importants, en particulier pour les LLM pré-entraînés en Hausa. Gemini + vit-base-patch16-224-in21k atteint un Wu-Palmer de 35,89 %, une exactitude de 35,85 % et un F1 de 15,32 % (Tableau 6). mT0-base/large avec MAE-Base bénéficie également substantiellement (Wu-Palmer 32,19/35,30 %, Exactitude 32,16/35,27 %, F1 9,89/13,45 %). Les modèles non pré-entraînés sur le haoussa, tels que bloomz et llama-3.2-1B, gagnent modestement ; par exemple, llama-3.2-1B + clip-vit-base-patch32 affiche un F1 de 3,11 %, similaire à l'augmentation en ligne, ce qui indique que sa robustesse de référence persiste mais s'améliore peu avec l'augmentation hors ligne. Dans l'ensemble, l'augmentation hors ligne est la plus efficace pour les dorsales pré-entraînées sur le haoussa.

p05-01.png

Tableau 5 : Meilleure exactitude, Wu-Palmer et score F1 par LLM sur HaVQA - configuration de référence.

p05-02.png

Tableau 6 : Meilleure exactitude, Wu-Palmer, et score F1 par LLM sur HaVQA - augmentation hors ligne.

## 5.1 Analyse des systèmes et limitations

Malgré des résultats prometteurs, notre système Hausa VQA a plusieurs limites. Tout d'abord, HaVQA est limité en taille et en diversité, et les textes Hausa augmentés automatiquement peuvent introduire du bruit.bDeuxièmement, le système ne gère que des images statiques, manquant d'entrées multimodales plus riches (par exemple, vidéo, contexte spatial), et la variation dialectale ou orthographique en Hausa est sous-représentée, limitant la généralisation. L'interprétabilité du modèle est également limitée, car les grands modèles restent opaques sans mécanismes d'explicabilité intégrés.

Notre analyse montre que l'augmentation hors ligne bénéficie considérablement aux modèles LLM pré-entraînés en Hausa (mT0, AfriBERTa, Afro-XLM-R, Gemini), tandis que les modèles non-Hausa (BloomZ, LLaMA, DeepSeek) gagnent modestement (tableau 6). Cela suggère que les améliorations ne proviennent pas simplement d'un volume de données accru, mais de paraphrases linguistiquement compatibles exploitées par des tokenizers conscients de Hausa. Cependant, aucun de nos modèles n’est affiné sur le haoussa (tableau 2), de sorte que l’augmentation hors ligne peut agir comme un substitut pour l’adaptation, ce qui pourrait surévaluer les gains. Les travaux futurs comprennent des expériences contrôlées pour séparer les effets de volume et de diversité et un filtrage plus strict des paraphrases synthétiques.

p05-03.png

Tableau 7 : Scores de Wu-Palmer de Bert-Hausa avec quatre encodeurs visuels sur HaVQA (Parida et al., 2023b).

## 6 Conclusion et travaux futurs

Cette recherche présente un système de VQA haoussa basé sur la classification, combinant des LLM affinés avec des transformeurs de vision à l'état de l'art. Les expériences sur HaVQA montrent que l'augmentation multimodale hors ligne, adaptée aux caractéristiques linguistiques et culturelles du haoussa, améliore substantiellement les performances, atteignant 35,85 % d'exactitude, 35,89 % de Wu-Palmer et 15,32 % de F1 — dépassant les bancs d'essai antérieurs de plus de 5 %. Ces résultats soulignent la valeur du pré-entraînement spécifique à la langue et de l'enrichissement multimodal dans les systèmes VQA à ressources limitées. Les travaux futurs incluent l'extension de HaVQA en un benchmark multilingue MT-VQA, l'amélioration de l'interprétabilité via l'analyse de l'attention croisée multimodale, et la généralisation du cadre à d'autres langues africaines. Nous prévoyons également d'améliorer le déploiement grâce à la compression de modèles, à la distillation des connaissances et à des extensions multimodales vers la parole et la vidéo. Nous mettrons également l’accent sur l’alignement éthique, la sensibilité culturelle et l’atténuation des biais pour favoriser une IA multimodale inclusive et équitable pour les langues sous-représentées.

## Notes

1 https://github.com/Alimiji/LLM_QRV_Hausa_HaVQA_aug

2 https://www.nltk.org/api/nltk.corpus.reader.wordnet.html

3 https://github.com/Alimiji/LLM_QRV_Hausa_HaVQA_aug

## Références

David Ifeoluwa Adelani and 1 others. 2025. IrokoBench: A new benchmark for african languages in the age of large language models. https://aclanthology.org/2025.naacl-long.139/.

Jesujoba Olabode Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to african languages via multilingual adaptive fine-tuning. In Findings of ACL, pages 1-17.

Stanislaw Antol, Arjun Agrawal, Jiasen Lu, Margaret Mitchell, Dhruv Batra, C. Lawrence Zitnick, and Devi Parikh. 2015. Vqa: Visual question answering. In Proceedings of the IEEE International Conference on Computer Vision (ICCV).

Damian Blasi, Antonios Anastasopoulos, and Graham Neubig. 2022. Systematic inequalities in language technology performance across the world's languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5486-5505, Dublin, Ireland. Association for Computational Linguistics.

Long Chen, Yuhang Zheng, and Jun Xiao. 2022. Rethinking data augmentation for robust visual question answering. In European Conference on Computer Vision (ECCV).

Alexis Conneau, Karthik Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Felipe Guzmän, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of ACL, pages 8440-8451.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805.

Bosheng Ding, Chengwei Qin, Ruochen Zhao, Tianze Luo, Xinze Li, Guizhen Chen, Wenhan Xia, Junjie Hu, Luu Anh Tuan, and Shafiq Joty. 2024. Data augmentation using llms: Data perspectives, learning paradigms and challenges. In Findings of the Association for Computational Linguistics ACL 2024, pages 1679-1705.

John Doe, Alice Smith, and Rahman Mohammed. 2023. Afrolm: A self-active learning-based multilingual pre-trained language model for 23 african languages. arXiv preprint.

Alexey Dosovitskiy, Lucas Beyer, Alexander Kolesnikov, Dirk Weissenborn, Xiaohua Zhai, Thomas Unterthiner, Mostafa Dehghani, Matthias Minderer, Georg Heigold, Sylvain Gelly, Jakob Uszkoreit, and Neil Houlsby. 2020. An image is worth 16x16 words: Transformers for image recognition at scale. arXiv preprint arXiv:2010.11929.

Dheeru Dua, Yizhong Wang, Pradeep Dasigi, Gabriel Stanovsky, Sameer Singh, and Matt Gardner. 2020. Beyond answering: Towards multi-step reasoning in machine reading comprehension. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics (ACL), pages 8849-8863.

Michael A Hedderich, Lukas Lange, Heike Adel, Jannik Strötgen, and Dietrich Klakow. 2021. A survey on recent approaches for natural language processing in low-resource scenarios. Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 2545-2568.

Katharina Kann, Kyunghyun Cho, and Samuel R. Bowman. 2019. Towards realistic practices in low-resource natural language processing: The development set. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 3342-3349, Hong Kong, China. Association for Computational Linguistics.

Ranjay Krishna, Yuke Zhu, Oliver Groth, Justin Johnson, Kenji Hata, Joshua Kravitz, Stephanie Chen, Yannis Kalantidis, Li-Jia Li, David A. Shamma, Michael S. Bernstein, and Li Fei-Fei. 2017. Visual genome: Connecting language and vision using crowdsourced dense image annotations. In International Journal of Computer Vision (IJCV), volume 123, pages 32-73. Springer.

Raghavendra Kumar, Michael Hedderich, Bonaventure F Dossou, Chris C Emezue, Krešimir Šojat, Heike Adel, and Iryna Gurevych. 2022. Towards data and benchmarking for african languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (ACL), pages 3554-3573.

Jiasen Lu, Dhruv Batra, Devi Parikh, and Stefan Lee. 2019. Vilbert: Pre-training task-agnostic visiolinguistic representations for vision-and-language tasks. In Advances in Neural Information Processing Systems (NeurIPS), volume 32. Curran Associates, Inc.

Mateusz Malinowski and Mario Fritz. 2014. A multiworld approach to question answering about realworld scenes based on uncertain input. Advances in Neural Information Processing Systems, 27.

Francis Stephen MBWANA and Dang Long Hoang. 2025. Swahilivqa: A dataset for visual question answering in swahili language. In 2025 International Conference on Multimedia Analysis and Pattern Recognition (MAPR), pages 1-6.

Shamsuddeen Hassan Muhammad, Ibrahim Said Ahmad, Idris Abdulmumin, Falalu Ibrahim Lawan, Sukairaj Hafiz Imam, Yusuf Aliyu, Sani Abdullahi Sani, Ali Usman Umar, Tajuddeen Gwadabe, Kenneth Church, and Vukosi Marivate. 2025. HausaNLP: Current status, challenges and future directions for Hausa natural language processing. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 176-191, Vienna, Austria. Association for Computational Linguistics.

Shravan Nayak, Kanishk Jain, Rabiul Awal, Siva Reddy, Sjoerd Van Steenkiste, Lisa Anne Hendricks, Aishwarya Agrawal, and 1 others. 2024. Benchmarking vision language models for cultural understanding. arXiv preprint arXiv:2407.10920.

Wilhelmina Nekoto, Vukosi Marivate, Taiwo Fagbohungbe, and et al. 2020. Participatory research for low-resourced machine translation: A case study in african languages. Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144-2160.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pre-trained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 1-11.

Jessica Ojo, Kelechi Ogueji, Pontus Stenetorp, and David Ifeoluwa Adelani. 2023. How good are large language models on african languages? arXiv preprint arXiv:2311.07978.

Victor Tolulope Olufemi, Oreoluwa Boluwatife Babatunde, Emmanuel Bolarinwa, and Kausar Yetunde Moshood. 2025. Challenging multimodal LLMs with african standardized exams: A document VQA evaluation. In CVPR 2025 Workshop Vision Language Models For All.

Shantipriya Parida, Idris Abdulmumin, Shamsuddeen H. Muhammad, Aneesh Bose, Guneet S. Kohli, Ibrahim S. Ahmad, Ketan Kotwal, Sayan D. Sarkar, Ondrej Bojar, and Habeebah A. Kakudi. 2023a. Havqa: A dataset for visual question answering and multimodal research in hausa language. In Findings of the Association for Computational Linguistics: ACL 2023, pages 10162-10183.

Shantipriya Parida, Idris Abdulmumin, Shamsuddeen Hassan Muhammad, Aneesh Bose, Guneet Singh Kohli, Ibrahim Said Ahmad, Ketan Kotwal, Sayan Deb Sarkar, Ondřej Bojar, and Habeebah Kakudi. 2023b. HaVQA: A dataset for visual question answering and multimodal research in Hausa language. In Findings of the Association for Computational Linguistics: ACL 2023, pages 10162-10183, Toronto, Canada. Association for Computational Linguistics.

Fabian Pedregosa, Gaël Varoquaux, Alexandre Gramfort, Vincent Michel, Bertrand Thirion, Olivier Grisel, Mathieu Blondel, Peter Prettenhofer, Ron Weiss, Vincent Dubourg, Jake Vanderplas, Alexandre Passos, David Cournapeau, Matthieu Brucher, Matthieu Perrot, and Édouard Duchesnay. 2011. Scikit-learn: Machine learning in python. Journal of Machine Learning Research, 12(85):2825-2830.

Pranav Rajpurkar, Jian Zhang, Konstantin Lopyrev, and Percy Liang. 2016. Squad: 100,000+ questions for machine comprehension of text. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pages 2383-2392.

David Romero, Chenyang Lyu, Haryo Akbarianto Wibowo, Teresa Lynn, Injy Hamed, Aditya Nanda Kishore, Aishik Mandal, Alina Dragonetti, Artem Abzaliev, Atnafu Lambebo Tonja, Bontu Fufa Balcha, Chenxi Whitehouse, Christian Salamea, Dan John Velasco, David Ifeoluwa Adelani, David Le Meur, Emilio Villa-Cueva, Fajri Koto, Fauzan Farooqui, and 57 others. 2024. Cvqa: Culturally-diverse multilingual visual question answering benchmark. Preprint, arXiv:2406.05967.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016. Neural machine translation of rare words with subword units. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (ACL), pages 1715-1725.

Connor Shorten and Taghi M. Khoshgoftaar. 2019a. A survey on image data augmentation for deep learning. Journal of Big Data, 6(1):60.

Connor Shorten and Taghi M. Khoshgoftaar. 2019b. A survey on image data augmentation for deep learning. Journal of Big Data, 6(1):60.

Hao Tan and Mohit Bansal. 2019. Lxmert: Learning cross-modality encoder representations from transformers. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 5100-5111, Hong Kong, China. Association for Computational Linguistics.

Jason Wei and Kai Zou. 2019. Eda: Easy data augmentation techniques for boosting performance on text classification tasks. arXiv preprint arXiv:1901.11196.

Genta Indra Winata, Frederikus Hudi, Patrick Amadeus Irawan, David Anugraha, Rifki Afina Putri, Wang Yutong, Adam Nohejl, Ubaidillah Ariq Prathama, Nedjma Ousidhoum, Afifa Amriani, Anar Rzayev, Anirban Das, Ashmari Pramodya, Aulia Adila, Bryan Wilie, Candy Olivia Mawalim, Cheng Ching Lam, Daud Abolade, Emmanuele Chersoni, and 8 others. WorldCuisines: A massive-scale benchmark for multilingual and multicultural visual question answering on global cuisines.

Zhibiao Wu and Martha Palmer. 1994. Verbs semantics and lexical selection. ACL '94, page 133-138, USA. Association for Computational Linguistics.

Suorong Yang, Weikang Xiao, Mengchen Zhang, Suhan Guo, Jian Zhao, and Furao Shen. 2022. Image data augmentation for deep learning: A survey. arXiv preprint arXiv:2204.08610.

Hao Yu, Jesujoba Oluwadara Alabi, Andiswa Bukula, Jian Yun othersZhuang, and 1 others. 2025. INJONGO: A multicultural intent detection and slotfilling dataset for 16 African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 9429-9452, Vienna, Austria. Association for Computational Linguistics.

Xiang Zhang, Junbo Zhao, and Yann LeCun. 2015. Character-level convolutional networks for text classification. In Advances in Neural Information Processing Systems (NeurIPS), pages 649-657.
