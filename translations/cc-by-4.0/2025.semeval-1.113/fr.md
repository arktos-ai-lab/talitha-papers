> Machine translation (fr) of "Tue-JMS at SemEval-2025 Task 11: KReLax: An Ensemble-Based Approach for Multilingual Emotion Detection and Addressing Data Imbalance" by Jingyu Han, Megan Horikawa, Suvi Lehtosalo, https://aclanthology.org/2025.semeval-1.113/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Tue-JMS à SemEval-2025 Task 11 : KReLax : Une approche basée sur des ensembles pour la détection d'émotions multilingue et la gestion du déséquilibre des données

Jingyu Han, Megan Horikawa, Suvi Lehtosalo

**Affiliations**  
Jingyu Han  
Megan Horikawa  
Suvi Lehtosalo  
Universität Tübingen  
Universität Tübingen  
Universität Tübingen  


## Résumé

La recherche sur la détection des émotions s’est principalement concentrée sur l’anglais, laissant une lacune pour les langues à faibles ressources. Pour y remédier, nous présentons KReLaX, un modèle d'ensemble multilingue pour la détection d'émotions multi-étiquettes, combinant trois encodeurs à base de BERT avec une couche de vote pondérée. Dans le cadre de la tâche partagée, notre système a bien performé en classification multi-étiquettes, se classant 2e en tatar et obtenant de bons résultats en hindi, russe, marathi et espagnol. En classification d'intensité émotionnelle, nous avons obtenu la 4e place en haoussa et la 5e pour l'amharique. Bien que notre système ait eu du mal dans la piste zero-shot, il a obtenu la 7ème place en indonésien. Ces résultats soulignent à la fois le potentiel et les défis de la détection d'émotions multilingue, insistant sur la nécessité d'une meilleure généralisation dans les contextes peu dotés.

## 1 Introduction

La détection des émotions va au-delà de l'analyse de sentiments traditionnelle en interprétant le ton émotionnel, l'humeur ou l'état psychologique véhiculé dans un énoncé. Les émotions sont multidimensionnelles, dépendantes du contexte et diffèrent selon les cultures et les individus (Mohammad et Kiritchenko, 2018), ce qui rend leur interprétation dans la langue difficile.

La tâche 11 de SemEval-2025 (Muhammad et coll., 2025b) est axée sur les émotions perçues, c’est-à-dire sur la détermination des émotions que la plupart des gens attribueraient à un locuteur en présence d’un court texte. Bien que des progrès significatifs aient été réalisés dans la détection des émotions dans les langues bien dotées, en particulier l'anglais (De Bruyne, 2023), il reste un manque de ressources et de systèmes pour les langues peu dotées.

Pour y remédier, la tâche encourage le développement de systèmes de détection d'émotions multi-étiquettes pour les langues sous-représentées, en couvrant trois pistes:

1. Piste A : Détection d'émotions multi-étiquettes - prédire plusieurs émotions par texte.

2. Piste B : Classification de l'intensité des émotions - prédire l'intensité de chaque émotion.

3. Piste C : Détection interlingue d'émotions multi-étiquettes, testant la généralisation à des langues non vues.

Dans cet article, nous présentons notre système d'ensemble multilingue, KReLaX, développé pour les trois pistes. Notre approche exploite l'apprentissage par transfert interlingue (Lin et al., 2019) pour améliorer la détection des émotions dans les langues peu dotées et applique l'augmentation de données pour améliorer la robustesse (Wei et Zou, 2019; Dai et al., 2023). Notre système est un modèle d'ensemble à base de transformateur qui combine plusieurs variantes multilingues BERT avec une couche de prédiction pondérée. Les travaux antérieurs ont montré que les architectures d'ensemble peuvent aider à atténuer le biais et à améliorer la généralisation dans les tâches de classification de textes (Krishnan, 2023; Kumar et al., 2020).

Nous évaluons notre système sur toutes les pistes, en analysant l'impact du multilinguisme, de l'augmentation de données et de l'apprentissage par ensemble sur les performances. Nos résultats montrent de fortes performances en classification multi-étiquettes (classement 3e en tatar) et en classification de l'intensité des émotions (6e en amharique et en haoussa). Cependant, la performance zero-shot dans la Piste C était difficile, soulignant la nécessité d'une meilleure généralisation interlingue.

## 2 Description de la tâche

Le focus de la tâche porte sur les émotions perçues : déterminer quelles émotions la plupart des gens associeraient à un locuteur en se basant sur une phrase ou un court texte.

La collection BRIGHTER de jeux de données sur la reconnaissance des émotions a été créée aux fins de la tâche; elle contient des jeux de données pour 28 langues, y compris de nombreuses langues à faibles ressources (Muhammad et al., 2025a). Quatre langues supplémentaires ont été tirées du jeu de données EthioEmo (Belay et al., 2025). Le tableau 4 présente une ventilation des langues et des ensembles de données fournis.

Les données d'entraînement pour la tâche consistent en de petits textes provenant de diverses sources dans 28 langues pour la piste A, et 11 langues pour la piste B ; comme la piste C concerne la détection interlingue des émotions, aucune donnée d'entraînement n'est fournie pour cette piste. Chaque texte est annoté comme suit, en fonction de la tâche :

Piste A et piste C (détection d'émotions à étiquettes multiples) : Chaque émotion — colère, dégoût, peur, joie, tristesse et surprise — est étiquetée comme étant présente (« 1 ») ou absente (« 0 »).

Piste B (Classification de l'intensité des émotions) : Chaque émotion est marquée d'un score d'intensité, allant de 0 à 3.

Chaque texte peut avoir plusieurs étiquettes d'émotion, ce qui entraîne un déséquilibre des étiquettes où certaines émotions sont sous-représentées. Pour remédier à cela, nous supposons l'indépendance entre les étiquettes d'émotion et abordons la tâche comme une série de problèmes de classification binaire.

## 2.1 Métrique d'évaluation

La piste A et la piste C sont évaluées à l'aide du score macro F1 basé sur nos étiquettes prédites et les étiquettes de référence. Le score F1 est la moyenne harmonique de la précision et du rappel pour une classe donnée et garantit que la performance du modèle est évaluée de manière équitable pour tous les labels.

Pour la piste B, le score de corrélation Pearson est utilisé, car il mesure la relation linéaire entre le score d'intensité émotionnelle prédite et les scores de l'étalon-or. Cela garantit que les modèles sont évalués en fonction de leur capacité à capturer les variations d'intensité plutôt que l'exactitude absolue.

## 2.2 Modèle de référence

Les organisateurs de la tâche ont fourni un modèle RemBERT (Chung et al., 2021) entièrement ajusté comme référence. Pour les pistes A et B, le modèle a été entraîné et évalué individuellement pour chaque langue. La pondération de classe a été utilisée dans l'entraînement pour les pistes A et C. Pour la piste C (détection interlingue zero-shot des émotions), une approche leave-one-out par famille a été utilisée : la langue cible (c'est-à-dire la langue évaluée) a été exclue des données d'entraînement tout en conservant les autres langues de la même famille. Les résultats de référence sont présentés dans les tableaux 1, 2 et 3.

## 3 Aperçu du système

Notre système met en œuvre une approche d'apprentissage d'ensemble, où plusieurs modèles font des prédictions, et les prédictions finales sont déterminées via une couche de vote souple pondérée pour déterminer la classification finale. Le diagramme de l'architecture du modèle est présenté dans la Figure 1.

Nous avons affiné trois modèles multilingues de la famille BERT - XLM-RoBERTa (Conneau et al., 2019), LaBSE (Wang et al., 2022), et RemBERT (Chung et al., 2021) sur la classification de séquences. Chaque modèle a été entraîné sur toutes les langues incluses dans les données d'entraînement de la piste A, à l'exclusion de l'afrikaans en raison de la difficulté de gérer l'alignement des étiquettes (l'ensemble de données afrikaans ne comprenait que 5 des 6 émotions - la même chose était vraie pour l'anglais, mais nous avons choisi d'utiliser les données anglaises car il s'agissait de l'un des plus grands ensembles de données fournis).

## 3.1 Validation croisée stratifiée

Nous utilisons une validation croisée stratifiée en K-fold (3 plis) pour nous assurer que chaque pli maintient une distribution égale des étiquettes. Le modèle qui a obtenu les meilleurs résultats sur les données de validation a ensuite été sélectionné pour l'évaluation finale.

## 3.2 Pondération des classes

Pour remédier au déséquilibre des classes, des poids de classe w<sub>j</sub> ont été calculés en fonction de la fréquence inverse des classes. Tout d'abord, un facteur d'échelle f<sub>j</sub> est obtenu en divisant le nombre total d'échantillons N par le produit du nombre d'étiquettes L et du nombre d'échantillons pour la classe j, s<sub>j</sub>, avec un petit terme de lissage ϵ pour éviter l'instabilité numérique :

p02-01.png

Ensuite, une opération d'écrêtage est appliquée à f<sub>j</sub> pour s'assurer que les poids de classe calculés restent dans une plage prédéfinie, empêchant des valeurs trop grandes ou trop petites qui pourraient déstabiliser l'entraînement. Plus précisément, le poids de classe final w<sub>j</sub> est contraint dans les limites définies par les facteurs d'échelle inférieur et supérieur l<sub>b</sub> et u<sub>b</sub>:

p02-02.png

Cette approche équilibre l'impact des différentes classes tout en maintenant la stabilité numérique, améliorant ainsi la robustesse et la généralisation du modèle pendant l'entraînement.

p03-01.png

Figure 1 : Diagramme de l'architecture du modèle.

## 3.3 Tête de classification pour la piste B

Pour la piste B, un ajustement fin supplémentaire a été effectué en utilisant une tête de classification multi-étiquettes multi-classes. Le modèle prédit plusieurs étiquettes d'émotion par entrée, où chaque étiquette possède plusieurs classes discrètes.

## 3.4 SF1-voting

La couche de prédiction utilise un système de vote pondéré pour permettre aux modèles les plus performants d'avoir plus d'influence sur la classification finale. Le poids de chaque modèle est déterminé en élevant au carré le score F1 moyen et en l'utilisant pour mettre à l'échelle ses prédictions. En élevant au carré le score F1, nous amplifions la différence entre les modèles afin de donner plus de poids aux modèles les plus performants et de réduire l'influence des modèles les moins performants. Les prédictions finales sont obtenues en faisant la somme des probabilités pondérées et en les normalisant par la somme des scores F1 au carré comme le montre l'équation ci-dessous :

p03-02.png

p03-03.png

La moyenne du score F1 pour chaque modèle individuel est présentée dans le Tableau 5 en annexe.

## 4 Configuration expérimentale

Notre système a été affiné sur les données combinées d'entraînement et de développement pour la piste A, à l'exclusion de l'afrikaans. Les échantillons des données augmentées ont été choisis au hasard pour être inclus dans les données d'entraînement et de validation afin d'équilibrer les classes via un échantillonnage stratifié, tout en maintenant la proportion de données augmentées en dessous de 20%. Plus d'informations sur nos techniques d'augmentation de données sont incluses dans la section ci-dessous. Les jeux de données d'entraînement et de développement ont été combinés et divisés en 3 plis proportionnels pour la validation croisée.

Nous avons utilisé l'optimiseur AdamW (Loshchilov et Hutter, 2019) avec un taux d'apprentissage de 1e-5, une taille de lot de 16 et une longueur de séquence maximale de 128. Globalement, 19,1 % des textes fournis pour la tâche étaient plus longs que cela, avec une variance minimale entre les ensembles d'entraînement, de développement et de test, mais avec de grandes différences entre les langues (de 0,2 % en espagnol à 57,5 % en allemand). La longueur du texte semblait avoir peu d'effet sur l'exactitude. Le modèle a été entraîné sur 20 époques en utilisant une validation croisée triple avec un arrêt précoce et une décroissance des poids de 0,01.

Nous avons choisi de ne pas utiliser de données augmentées pour la piste B. Cela est dû au fait que la substitution et la reformulation peuvent affecter de manière involontaire l'intensité émotionnelle, et nous n'avions aucun moyen objectif de tester cet effet.

## 4.1 Augmentation de données

Nous avons effectué une augmentation de données en utilisant des méthodes telles que le remplacement par des synonymes, l'échange aléatoire, la rétrotraduction et la suppression aléatoire, comme utilisé par Wei et Zou (2019). Dans le contexte de cette tâche, la suppression aléatoire peut modifier l'émotion détectée dans la phrase, et les tests initiaux sur la rétrotraduction n'ont pas conduit à des améliorations mesurables, nous nous sommes donc concentrés sur le remplacement de synonymes et l'échange aléatoire.

Nous avons utilisé un LLM multilingue pour générer des reformulations des textes d'entraînement, comme cela a été fait dans Dai et al. (2023). Suzume-8b (Devine, 2024), un modèle multilingue affiné basé sur Llama 3 (Grattafiori et al., 2024), a été sollicité à l'aide d'un prompting à 3 exemples, dont un exemple peut être trouvé en A.1. Les textes générés par le LLM ont été en outre vérifiés pour leur similarité avec le texte original à l'aide de la métrique BERT score (Zhang et al., 2020). Seules les phrases générées ayant obtenu un score BERT supérieur à 70 % ont été utilisées. Des données augmentées pour l'amharique, le portugais brésilien, l'anglais, l'allemand, le russe, le somali, le soudanais et le tigrinya ont été générées par le LLM.

## 5 Résultats

Les sections suivantes détaillent nos résultats dans chaque piste. Chaque modèle a été affiné sur la base des données d'entraînement rassemblées pour la piste A, qui comprenait les langues énumérées dans le tableau 4, à l'exclusion de l'afrikaans.

## 5.1 Piste A

Notre système a obtenu un score F1 moyen de 0,636 sur les 24 langues de la Piste A pour lesquelles nous avons fait une soumission, comme le montre le Tableau 1. Une analyse plus détaillée des scores par émotion peut être consultée en annexe, dans le Tableau 7.

La meilleure performance globale a été observée en hindi, russe, marathi, tatar et espagnol. À l'exception du tatar, où une baisse de performance a été observée pour le dégoût, notre système a montré une performance équilibrée dans la classification de chaque émotion. Le plus haut rang atteint dans la tâche était la 2ème place en tatar.

Dans toutes les langues, notre système a été en mesure de détecter systématiquement la joie et la tristesse, peut-être en raison de la plus grande présence de ces émotions à travers l’ensemble de données. La Peur, le Dégoût et la Surprise étaient fréquemment sous-représentés à travers le jeu de données, ce qui soutiendrait nos observations selon lesquelles ces émotions étaient difficiles à détecter. Ces émotions peuvent également dépendre du contexte et de signes subtils qui peuvent varier selon les cultures ou les langues, rendant difficile la généralisation interlingue pour les modèles.

## 5.2 Piste B

Pour la classification de l'intensité émotionnelle, notre système a atteint une moyenne globale du score de corrélation de Pearson de 0,6724. Comme le montre le tableau 2, notre modèle a obtenu les meilleurs résultats en matière de classification du russe, de l’espagnol et de l’amharique, obtenant la 5e place en amharique, la 4e place en haoussa et la 6e place en russe. Les scores détaillés pour chaque émotion sont présentés dans le tableau 8 en annexe.

La performance la plus cohérente à travers les émotions a été vue en russe. Parmi les émotions, la Joie était la plus constamment détectée, avec des scores de corrélation élevés à travers plusieurs langues. En revanche, notre modèle a eu du mal à prédire avec précision l’intensité de Surprise, probablement en raison de sa faible représentation dans l’ensemble de données.

p04-01.png

Tableau 1 : Le score macro F1 par langue pour la piste A. Les 5 langues principales sont en gras. La colonne de gauche montre notre classement parmi les autres participants à la tâche.

p05-01.png

Tableau 2 : scores de Pearson r par langue dans la classification de l'intensité des émotions de la piste B.

## 5.3 Piste C

Seules cinq des langues incluses dans la tâche n'ont pas été utilisées pour l'entraînement de notre modèle ; par conséquent, dans la piste C, nous n'avons soumis des résultats que pour ces cinq langues, présentés dans le Tableau 3. Notre système a rencontré des difficultés en classification zero-shot pour les langues peu dotées ; la langue la plus performante était l'indonésien, avec un score F1 macro de 0,5077, se classant 7e. Les résultats détaillés sont présentés en annexe dans le Tableau 9.

Les performances inférieures en zoulou et en xhosa pourraient être attribuées à leurs différences typologiques par rapport aux langues incluses dans les données d'entraînement. En revanche, l'indonésien et le javanais ont peut-être bénéficié de l'inclusion du sundanais dans les données d'entraînement, et l'afrikaans avec l'allemand, car ils sont classés dans des familles de langues typologiques similaires. La classification indonésienne peut également avoir bénéficié du grand nombre de mots empruntés à des langues telles que l’hindi, le portugais et l’anglais (Tadmor, 2009). Cependant, des investigations supplémentaires sont nécessaires pour déterminer l'ampleur des effets de similarité linguistique sur la performance du modèle.

## 6 Conclusion

En utilisant une méthode d'ensemble et une augmentation de données, nous avons développé un système de classification des émotions qui fonctionne bien dans plusieurs langues. Notre système a obtenu de bons résultats dans la piste A, en particulier en hindi, en russe, en marathi, en espagnol et en tatar, et a montré des performances compétitives dans la piste B pour l'amharique, le haoussa et le russe. Cependant, la piste B a posé de plus grands défis, car les méthodes d'augmentation de données que nous avons utilisées dans la piste A n'étaient pas directement applicables à la classification de l'intensité des émotions. Les travaux futurs pourraient explorer des stratégies d'augmentation alternatives pour préserver les informations d'intensité.

p05-02.png

Tableau 3 : Le score F1 macro par langue pour la classification des émotions en zero-shot. La langue la mieux classée est en gras.

Nos résultats dans la piste C mettent en évidence les difficultés de la classification zero-shot, en particulier pour les langues à faibles ressources et les langues avec des différences typologiques par rapport aux données d'entraînement. La performance sur les langues non vues semble être influencée par la similarité linguistique avec les langues d'entraînement, suggérant que des techniques supplémentaires de généralisation interlingue pourraient améliorer la robustesse.

Les améliorations futures potentielles incluent la correction du désalignement des étiquettes, l'expérimentation avec des architectures basées sur le décodeur et l'affinement des techniques d'augmentation de données pour améliorer à la fois les prédictions d'intensité émotionnelle et la généralisation aux langues non vues.

## 7 Considérations éthiques

Avec tout système de détection des émotions, il existe un risque qu'il soit utilisé à des fins nuisibles, comme des gouvernements surveillant les médias sociaux pour détecter des attitudes négatives afin de cibler les dissidents, ou le marketing prédateur ciblant les personnes dans un état émotionnel vulnérable (Mohammad, 2022).

Le biais dans la classification des émotions est un autre défi, car les émotions varient selon les cultures et les langues. Les modèles entraînés sur des ensembles de données biaisés risquent de mal classer ou de marginaliser les groupes sous-représentés (Janyce Wiebe et Cardie, 2005; Mohammad, 2023; Woensel et Nevil, 2019; De Bruyne, 2023). Pour atténuer cela, la transparence des sources de données, des biais et des limitations est essentielle pour garantir un déploiement responsable et équitable.

## Remerciements

Nous remercions les organisateurs de la tâche 11 de SemEval-2025 pour leur temps et leurs efforts dans la préparation des données et l'organisation de l'événement afin qu'il puisse se dérouler sans heurts.

Nous aimerions également remercier Çağrı Çöltekin pour son encouragement et ses conseils tout au long de toutes les étapes de la tâche.

## Notes

1 dépôt Github situé à https://github.com/HJYnoDebug/KReLaX

## Références

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Hyung Won Chung, Thibault Févry, Henry Tsai, Melvin Johnson, and Sebastian Ruder. 2021. Rethinking embedding coupling in pre-trained language models. In 9th International Conference on Learning Representations, ICLR 2021, Virtual Event, Austria, May 3-7, 2021. OpenReview.net.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116.

Haixing Dai, Zhengliang Liu, Wenxiong Liao, Xiaoke Huang, Yihan Cao, Zihao Wu, Lin Zhao, Shaochen Xu, Wei Liu, Ninghao Liu, Sheng Li, Dajiang Zhu, Hongmin Cai, Lichao Sun, Quanzheng Li, Dinggang Shen, Tianming Liu, and Xiang Li. 2023. AugGPT: leveraging ChatGPT for text data augmentation. Preprint, arXiv:2302.13007.

Luna De Bruyne. 2023. The paradox of multilingual emotion detection. In Proceedings of the 13th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 458–466, Toronto, Canada. Association for Computational Linguistics.

Peter Devine. 2024. Tagengo: A multilingual chat dataset. arXiv preprint arXiv:2405.12612.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, Amy Yang, Angela Fan, Anirudh Goyal, Anthony Hartshorn, Aobo Yang, Archi Mitra, Archie Sravankumar, Artem Korenev, Arthur Hinsvark, Arun Rao, Aston Zhang, Aurelien Rodriguez, Austen Gregerson, Ava Spataru, Baptiste Roziere, Bethany Biron, Binh Tang, Bobbie Chern, Charlotte Caucheteux, Chaya Nayak, Chloe Bi, Chris Marra, Chris McConnell, Christian Keller, Christophe Touret, Chunyang Wu, Corinne Wong, Cristian Canton Ferrer, Cyrus Nikolaidis, Damien Allonsius, Daniel Song, Danielle Pintz, Danny Livshits, Danny Wyatt, David Esiobu, Dhruv Choudhary, Dhruv Mahajan, Diego Garcia-Olano, Diego Perino, Dieuwke Hupkes, Egor Lakomkin, Ehab AlBadawy, Elina Lobanova, Emily Dinan, Eric Michael Smith, Filip Radenovic, Francisco Guzmán, Frank Zhang, Gabriel Synnaeve, Gabrielle Lee, Georgia Lewis Anderson, Govind Thattai, Graeme Nail, Gregoire Mialon, Guan Pang, Guillem Cucurell, Hailey Nguyen, Hannah Korevaar, Hu Xu, Hugo Touvron, Iliyan Zarov, Imanol Arrieta Ibarra, Isabel Kloumann, Ishan Misra, Ivan Evtimov, Jack Zhang, Jade Copet, Jaewon Lee, Jan Geffert, Jana Vranes, Jason Park, Jay Mahadeokar, Jeet Shah, Jelmer van der Linde, Jennifer Billock, Jenny Hong, Jenya Lee, Jeremy Fu, Jianfeng Chi, Jianyu Huang, Jiawen Liu, Jie Wang, Jiecao Yu, Joanna Bitton, Joe Spisak, Jongsoo Park, Joseph Rocca, Joshua Johnstun, Joshua Saxe, Junteng Jia, Kalyan Vasuden Alwala, Karthik Prasad, Kartikeya Upasani, Kate Plawiak, Ke Li, Kenneth Heafield, Kevin Stone, Khalid El-Arini, Krithika Iyer, Kshitiz Malik, Kuenley Chiu, Kunal Bhalla, Kushal Lakhotia, Lauren Rantala-Yeary, Laurens van der Maaten, Lawrence Chen, Liang Tan, Liz Jenkins, Louis Martin, Lovish Madaan, Lubo Malo, Lukas Blecher, Lukas Landzaat, Luke de Oliveira, Madeline Muzzi, Mahesh Pasupuleti, Mannat Singh, Manohar Paluri, Marcin Kardas, Maria Tsimpoukelli, Mathew Oldham, Mathieu Rita, Maya Pavlova, Melanie Kambadur, Mike Lewis, Min Si, Mitesh Kumar Singh, Mona Hassan, Naman Goyal, Narjes Torabi, Nikolay Bashlykov, Nikolay Bogoychev, Niladri Chatterji, Ning Zhang, Olivier Duchenne, Onur Çelebi, Patrick Alrassy, Pengchuan Zhang, Pengwei Li, Petar Vasic, Peter Weng, Prajjwal Bhargava, Pratik Dubal, Praveen Krishnan, Punit Singh Koura, Puxin Xu, Qing He, Qingxiao Dong, Ragavan Srinivasan, Raj Ganapathy, Ramon Calderer, Ricardo Silveira Cabral, Robert Stojnic, Roberta Raileanu, Rohan Maheswari, Rohit Girdhar, Rohit Patel, Romain Sauvestre, Ronnie Polidoro, Roshan Sumbaly, Ross Taylor, Ruan Silva, Rui Hou, Rui Wang, Saghar Hosseini, Sahana Chennabasappa, Sanjay Singh, Sean Bell, Seohyun Sonia Kim, Sergey Edunov, Shaoliang Nie, Sharan Narang, Sharath Raparthy, Sheng Shen, Shengye Wan, Shruti Bhosale, Shun Zhang, Simon Vandenhende, Soumya Batra, Spencer Whitman, Sten Sootla, Stephane Collot, Suchin Gururangan, Sydney Borodinsky, Tamar Herman, Tara Fowler, Tarek Sheasha, Thomas Georgiou, Thomas Scialom, Tobias Speckbacher, Todor Mihaylov, Tong Xiao, Ujjwal Karn, Vedanuj Goswami, Vibhor Gupta, Vignesh Ramanathan, Viktor Kerkez, Vincent Gonguet, Virginie Do, Vish Vogeti, Vítor Albiero, Vladan Petrovic, Weiwei Chu, Wenhan Xiong, Wenyin Fu, Whitney Meers, Xavier Martinet, Xiaodong Wang, Xiaofang Wang, Xiaoqing Ellen Tan, Xide Xia, Xinfeng Xie, Xuchao Jia, Xuewei Wang, Yaelle Goldschlag, Yashesh Gaur, Yasmine Babaei, Yi Wen, Yiwen Song, Yuchen Zhang, Yue Li, Yuning Mao, Zacharie Delpierre Coudert, Zheng Yan, Zhengxing Chen, Zoe Papakipos, Aaditya Singh, Aayushi Srivastava, Abha Jain, Adam Kelsey, Adam Shajnfeld, Adithya Gangidi, Adolfo Victoria, Ahuva Goldstand, Ajay Menon, Ajay Sharma, Alex Boesenberg, Alexei Baevski, Allie Feinstein, Amanda Kallet, Amit Sangani, Amos Teo, Anam Yunus, Andrei Lupu, Andres Alvarado, Andrew Caples, Andrew Gu, Andrew Ho, Andrew Poulton, Andrew Ryan, Ankit Ramchandani, Annie Dong, Annie Franco, Anuj Goyal, Aparajita Saraf, Arkabandhu Chowdhury, Ashley Gabriel, Ashwin Bharambe, Assaf Eisenman, Azadeh Yazdan, Beau James, Ben Maurer, Benjamin Leonhardi, Bernie Huang, Beth Loyd, Beto De Paola, Bhargavi Paranjape, Bing Liu, Bo Wu, Boyu Ni, Braden Hancock, Bram Wasti, Brandon Spence, Brani Stojkovic, Brian Gamido, Britt Montalvo, Carl Parker, Carly Burton, Catalina Mejia, Ce Liu, Changhan Wang, Changkyu Kim, Chao Zhou, Chester Hu, Ching-Hsiang Chu, Chris Cai, Chris Tindal, Christoph Feichtenhofer, Cynthia Gao, Damon Civin, Dana Beaty, Daniel Kreymer, Daniel Li, David Adkins, David Xu, Davide Testuggine, Delia David, Devi Parikh, Diana Liskovich, Didem Foss, Dingkang Wang, Duc Le, Dustin Holland, Edward Dowling, Eissa Jamil, Elaine Montgomery, Eleonora Presani, Emily Hahn, Emily Wood, Eric-Tuan Le, Erik Brinkman, Esteban Arcaute, Evan Dunbar, Evan Smothers, Fei Sun, Felix Kreuk, Feng Tian, Filippos Kokkinos, Firat Ozgenel, Francesco Caggioni, Frank Kanayet, Frank Seide, Gabriela Medina Florez, Gabriella Schwarz, Gada Badeer, Georgia Swee, Gil Halpern, Grant Herman, Grigory Sizov, Guangyi, Zhang, Guna Lakshminarayanan, Hakan Inan, Hamid Shojanazeri, Han Zou, Hannah Wang, Hanwen Zha, Haroun Habeeb, Harrison Rudolph, Helen Suk, Henry Aspegren, Hunter Goldman, Hongyuan Zhan, Ibrahim Damlaj, Igor Molybog, Igor Tufanov, Ilias Leontiadis, Irina-Elena Veliche, Itai Gat, Jake Weissman, James Geboski, James Kohli, Janice Lam, Japhet Asher, Jean-Baptiste Gaya, Jeff Marcus, Jeff Tang, Jennifer Chan, Jenny Zhen, Jeremy Reizenstein, Jeremy Teboul, Jessica Zhong, Jian Jin, Jingyi Yang, Joe Cummings, Jon Carvill, Jon Shepard, Jonathan McPhie, Jonathan Torres, Josh Ginsburg, Junjie Wang, Kai Wu, Kam Hou U, Karan Saxena, Kartikay Khandelwal, Katayoun Zand, Kathy Matosich, Kaushik Veeraraghavan, Kelly Michelena, Keqian Li, Kiran Jagadeesh, Kun Huang, Kunal Chawla, Kyle Huang, Lailin Chen, Lakshya Garg, Lavender A, Leandro Silva, Lee Bell, Lei Zhang, Liangpeng Guo, Licheng Yu, Liron Moshkovich, Luca Wehrstedt, Madian Khabsa, Manav Avalani, Manish Bhatt, Martynas Mankus, Matan Hasson, Matthew Lennie, Matthias Reso, Maxim Groshev, Maxim Naumov, Maya Lathi, Meghan Keneally, Miao Liu, Michael L. Seltzer, Michal Valko, Michelle Restrepo, Mihir Patel, Mik Vyatskov, Mikayel Samvelyan, Mike Clark, Mike Macey, Mike Wang, Miquel Jubert Hermoso, Mo Metanat, Mohammad Rastegari, Munish Bansal, Nandhini Santhanam, Natascha Parks, Natasha White, Navyata Bawa, Nayan Singhal, Nick Egebo, Nicolas Usunier, Nikhil Mehta, Nikolay Pavlovich Laptev, Ning Dong, Norman Cheng, Oleg Chernoguz, Olivia Hart, Omkar Salpekar, Ozlem Kalinli, Parkin Kent, Parth Parekh, Paul Saab, Pavan Balaji, Pedro Rittner, Philip Bontrager, Pierre Roux, Piotr Dollar, Polina Zvyagina, Prashant Ratanchandani, Pritish Yuvraj, Qian Liang, Rachad Alao, Rachel Rodriguez, Rafi Ayub, Raghotham Murthy, Raghu Nayani, Rahul Mitra, Rangaprabhu Parthasarathy, Raymond Li, Rebekkah Hogan, Robin Battey, Rocky Wang, Russ Howes, Ruty Rinott, Sachin Mehta, Sachin Siby, Sai Jayesh Bondu, Samyak Datta, Sara Chugh, Sara Hunt, Sargun Dhillon, Sasha Sidorov, Satadru Pan, Saurabh Mahajan, Saurabh Verma, Seiji Yamamoto, Sharadh Ramaswamy, Shaun Lindsay, Shaun Lindsay, Sheng Feng, Shenghao Lin, Shengxin Cindy Zha, Shishir Patil, Shiva Shankar, Shuqiang Zhang, Shuqiang Zhang, Sinong Wang, Sneha Agarwal, Soji Sajuyigbe, Soumith Chintala, Stephanie Max, Stephen Chen, Steve Kehoe, Steve Satterfield, Sudarshan Govindaprasad, Sumit Gupta, Summer Deng, Sungmin Cho, Sunny Virk, Suraj Subramanian, Sy Choudhury, Sydney Goldman, Tal Remez, Tamar Glaser, Tamara Best, Thilo Koehler, Thomas Robinson, Tianhe Li, Tianjun Zhang, Tim Matthews, Timothy Chou, Tzook Shaked, Varun Vontimitta, Victoria Ajayi, Victoria Montanez, Vijai Mohan, Vinay Satish Kumar, Vishal Mangla, Vlad Ionescu, Vlad Poenaru, Vlad Tiberiu Mihailescu, Vladimir Ivanov, Wei Li, Wenchen Wang, Wenwen Jiang, Wes Bouaziz, Will Constable, Xiaocheng Tang, Xiaojian Wu, Xiaolan Wang, Xilun Wu, Xinbo Gao, Yaniv Kleinman, Yanjun Chen, Ye Hu, Ye Jia, Ye Qi, Yenda Li, Yilin Zhang, Ying Zhang, Yossi Adi, Youngjin Nam, Yu, Wang, Yu Zhao, Yuchen Hao, Yundi Qian, Yunlu Li, Yuzi He, Zach Rait, Zachary DeVito, Zef Rosnbrick, Zhaoduo Wen, Zhenyu Yang, Zhiwei Zhao, and Zhiyu Ma. 2024. The llama 3 herd of models. Preprint, arXiv:2407.21783.

Theresa Wilson Janyce Wiebe and Claire Cardie. 2005. Annotating expressions of opinions and emotions in language. Language resources and evaluation 39.

Anusuya Krishnan. 2023. Optimizing multi-class text classification: A diverse stacking ensemble framework utilizing transformers. Preprint, arXiv:2308.11519.

Ayush Kumar, Harsh Agarwal, Keshav Bansal, and Ashutosh Modi. 2020. BAKSA at SemEval-2020 task 9: Bolstering CNN with self-attention for sentiment analysis of code mixed text. In Proceedings of the Fourteenth Workshop on Semantic Evaluation, pages 1221–1226, Barcelona (online). International Committee for Computational Linguistics.

Yu-Hsiang Lin, Chian-Yu Chen, Jean Lee, Zirui Li, Yuyan Zhang, Mengzhou Xia, Shruti Rijhwani, Junxian He, Zhisong Zhang, Xuezhe Ma, Antonios Anastasopoulos, Patrick Littell, and Graham Neubig. 2019. Choosing transfer languages for cross-lingual learning. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3125–3135, Florence, Italy. Association for Computational Linguistics.

Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization. In International Conference on Learning Representations.

Saif Mohammad. 2023. Best practices in the creation and use of emotion lexicons. In Findings of the Association for Computational Linguistics: EACL 2023, pages 1825–1836, Dubrovnik, Croatia. Association for Computational Linguistics.

Saif Mohammad and Svetlana Kiritchenko. 2018. Understanding emotions: A dataset of tweets to study interactions between affect categories. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Saif M. Mohammad. 2022. Ethics Sheet for Automatic Emotion Recognition and Sentiment Analysis. Computational Linguistics, 48(2):239–278. Place: Cambridge, MA Publisher: MIT Press.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhangand Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Uri Tadmor. 2009. 27. Loanwords in Indonesian, pages 686–716. De Gruyter Mouton, Berlin, New York.

Weikang Wang, Guanhua Chen, Hanqing Wang, Yue Han, and Yun Chen. 2022. Multilingual sentence transformer as a multilingual word aligner. In Findings of the Association for Computational Linguistics: EMNLP 2022, pages 2952–2963, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Jason Wei and Kai Zou. 2019. EDA: Easy data augmentation techniques for boosting performance on text classification tasks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 6382–6388, Hong Kong, China. Association for Computational Linguistics.

Lieve Van Woensel and Nissy Nevil. 2019. What if your emotions were tracked to spy on you? European Parliamentary Research Service, PE 634.415.

Tianyi Zhang, Varsha Kishore, Felix Wu, Kilian Q. Weinberger, and Yoav Artzi. 2020. BERTScore: evaluating text generation with BERT. Preprint, arXiv:1904.09675.

## A Annexe

## A.1 Prompt d'augmentation de données

You are a helpful assistant that rephrases text while preserving its original meaning, tone, and style. Ensure the rephrased version is also in the same language and accurately reflects the given emotions. Adjust language to enhance clarity and flow as needed, without altering the message's intent or emphasis. Please output {k} unique rephrased sentences in JSON format. Here are some examples:

{examples}

Now it is your turn. Here is all the information you need:

Emotion(s): {emotion_label}

Language: {lang}

Text to rephrase: {text}

## A.2 Tableaux supplémentaires

p09-01.png

Tableau 4 : Taille de chaque jeu de données fourni. Les langues incluses dans la piste B sont en gras ; les jeux de données de la piste B étaient identiques en taille aux ensembles des pistes A/C, sauf pour le russe, où la taille de l'ensemble de la piste B est indiquée après la barre oblique.

p09-02.png

Tableau 5 : Le score F1 macro moyen (moyenne ± écart-type) des modèles individuels après entraînement.

p10-01.png

Tableau 6 : Distribution des étiquettes d'émotion dans les données d'entraînement fournies.

p10-02.png

Tableau 7 : Répartition des scores macro F1 et de la classification des émotions pour chaque langue de la piste A. Les 5 premières langues sont en gras.

p11-01.png

Tableau 8 : Coefficients r de Pearson par langue et émotion pour la piste B.

p11-02.png

Tableau 9 : Les scores Macro F1 et émotion pour chaque langue dans la piste C. La langue la mieux classée pour Macro F1 est en gras.
