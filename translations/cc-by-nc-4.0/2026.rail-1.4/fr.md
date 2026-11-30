> Machine translation (fr) of "Comparing Source Language Selection Strategies for Multi-Source Cross-Lingual Transfer to African Languages" by Tewodros Kederalah Idris, Roald Eiselen, Prasenjit Mitra, https://aclanthology.org/2026.rail-1.4/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Comparaison des stratégies de sélection de la langue source pour le transfert interlingue multi-source vers les langues africaines

Tewodros Kederalah Idris, Roald Eiselen, Prasenjit Mitra

**Affiliations**  
Tewodros Kederalah Idris1, Roald Eiselen2, Prasenjit Mitra1  
1Carnegie Mellon University Africa, Kigali, Rwanda  
2Centre for Text Technology, North-West University, Potchefstroom, South Africa  
, , 

## Résumé

L'apprentissage par transfert interlingue permet de construire des systèmes de TAL pour les langues peu dotées en exploitant des données provenant de langues mieux dotées. Une question critique mais peu étudiée pour les langues africaines est la suivante : quelles langues sources devraient être sélectionnées pour le transfert multi-sources? Nous présentons une comparaison systématique de quatre stratégies de sélection de langues sources : sélection aléatoire (ligne de base), distance génétique basée sur les arbres de familles de langues, distance géographique basée sur les emplacements des locuteurs, et similarité d'embedding à partir de modèles multilingues. Nous évaluons ces stratégies sur la reconnaissance d'entités nommées, l'étiquetage morpho-syntaxique et l'analyse de sentiments à travers cinq langues cibles africaines typologiquement diverses (hausa, yoruba, swahili, igbo, kinyarwanda) en utilisant trois modèles multilingues. Nous étudions en outre comment le nombre de langues sources affecte la performance du transfert. Nos expériences révèlent qu'aucune stratégie ne domine à travers les tâches : la distance géographique est en tête sur les tâches d'étiquetage de séquence tandis que la similarité d'embedding est la plus efficace pour l'analyse de sentiment, et toutes les stratégies informées surpassent systématiquement la sélection aléatoire.

## Mots-clés

transfert interlingue, sélection de la langue source, langues africaines, TAL multilingue, langues sous-dotées

## 1. Introduction

La construction de systèmes de traitement du langage naturel pour les langues à faibles ressources reste un défi important, en particulier pour les plus de 2 000 langues parlées en Afrique (Eberhard et al., 2024). Ces langues présentent une grande diversité typologique à travers de multiples familles linguistiques (Niger-Congo, Afro-asiatique, Nilo-saharienne, Khoisan), avec de nombreuses langues ayant une proximité linguistique limitée avec des langues à ressources plus élevées (Ogueji et al., 2021; de Vries et al., 2022). Cette diversité fait des langues africaines un banc d'essai idéal pour évaluer les stratégies de sélection de source, car le transfert nécessite souvent de franchir les frontières des familles de langues là où les caractéristiques typologiques traditionnelles fournissent une orientation limitée. L'apprentissage par transfert interlingue offre une solution prometteuse : exploiter des données étiquetées provenant de langues mieux dotées pour construire des systèmes pour des langues disposant de peu ou pas de données d'entraînement (Pires et al., 2019 ; Wu and Dredze, 2019). Des travaux récents ont démontré l'efficacité des modèles multilingues pré-entraînés tels que mBERT (Devlin et al., 2019), XLM-R (Conneau et al., 2020b), et des modèles axés sur l'Afrique comme AfriBERTa (Ogueji et al., 2021) et AfroXLMR (Alabi et al., 2022) pour transférer des connaissances entre les langues. Ces modèles apprennent des représentations indépendantes de la langue qui permettent un transfert même entre des langues typologiquement éloignées (Conneau et al., 2020a; de Souza et al., 2024).

Bien qu'une grande attention ait été portée à l'amélioration des architectures de modèles multilingues, une question pratique fondamentale reste peu étudiée : quelles langues sources les praticiens devraient-ils sélectionner pour le transfert interlingue ? Cette question devient particulièrement importante dans les paramètres de transfert multi-sources, où la combinaison de données provenant de plusieurs langues sources peut surpasser le transfert mono-source (Lim et al., 2024; Ansell et al., 2021). Pour les praticiens travaillant avec des langues africaines, les décisions de sélection des sources ont des implications directes sur les efforts de collecte de données, les coûts d'annotation et les performances des systèmes en aval.

Les travaux antérieurs sur la sélection de la langue source ont exploré diverses stratégies. Les approches typologiques exploitent des caractéristiques linguistiques telles que la famille de langues, l'ordre des mots et la morphologie (de Vries et al., 2022 ; Rice et al., 2025), souvent en utilisant des bases de données comme URIEL/lang2vec (Littell et al., 2017). Plus récemment, les méthodes basées sur les embeddings ont montré des promesses en calculant la similarité directement à partir des représentations de modèles multilingues (Idris et al., 2026b ; Ebrahimi et al., 2025), bien que leur efficacité varie selon la tâche et la paire de langues (Rice et al., 2025). Les approches multi-sources combinent des données de plusieurs langues (Lim et al., 2024 ; Ansell et al., 2021), bien que les combinaisons de sources optimales restent peu explorées.

Cependant, la plupart des recherches sur la sélection de sources se sont concentrées sur les langues européennes et asiatiques. Les travaux récents sur le traitement automatique des langues africaines ont développé des modèles spécialisés (Ogueji et al., 2021) et des benchmarks (Adelani et al., 2022; Dione et al., 2023), démontrant que le choix de la langue source peut améliorer les performances de 14 points F1 par rapport au transfert par défaut en anglais (Adelani et al., 2022). Pourtant, une comparaison systématique des stratégies de sélection des sources spécifiquement pour les langues africaines fait encore défaut. Les études existantes transfèrent souvent à partir de l'anglais par défaut (Thangaraj et al., 2024; Ogundepo et al., 2023), laissant ouverte la question de savoir si des langues sources alternatives ou des combinaisons pourraient être plus efficaces.

Dans cet article, nous présentons une comparaison systématique de quatre stratégies de sélection de la langue source pour les langues africaines : la sélection aléatoire (référence), la distance génétique basée sur les relations de familles de langues (Littell et al., 2017), la distance géographique basée sur la localisation des locuteurs, et la similarité de plongements calculée à partir de modèles multilingues. Nous évaluons ces stratégies sur trois tâches (reconnaissance d'entités nommées, étiquetage morpho-syntaxique et analyse de sentiments), cinq langues cibles typologiquement diverses (haoussa, yoruba, swahili, igbo et kinyarwanda) et trois modèles multilingues (AfriBERTa, AfroXLMR et Serengeti (Adebara et al., 2023)). Nous étudions en outre comment le nombre de langues sources affecte la performance du transfert.

Nos contributions sont triples. Nous fournissons d'abord la première comparaison systématique des stratégies de sélection de sources spécifiquement pour les langues africaines, évaluant comment les approches génétiques, géographiques et basées sur les embeddings se comportent dans divers scénarios typologiques. Deuxièmement, nous étudions l'effet du nombre de langues sources dans des configurations zero-shot, fournissant des conseils sur le nombre de jeux de données annotés existants à partir desquels les praticiens devraient appliquer l'apprentissage par transfert lorsqu'aucune donnée d'entraînement de la langue cible n'est disponible. Troisièmement, nous analysons l'efficacité des stratégies de sélection à travers différentes tâches et architectures de modèles, révélant que la stratégie optimale dépend du type de tâche, fournissant des conseils pratiques pour les praticiens construisant des systèmes de TAL pour les langues africaines à ressources limitées.

## 2. Travaux connexes

## 2.1. Stratégies de sélection de la langue source

Le transfert interlingue repose sur la sélection de langues sources appropriées pour maximiser le transfert de connaissances. Les travaux antérieurs ont exploré trois principales stratégies de sélection. La distance génétique, fondée sur les relations de famille de langues, a été largement utilisée à travers des bases de données typologiques comme URIEL (Littell et al., 2017). Des études à grande échelle montrent que la distance généalogique prédit de manière fiable les performances de transfert (de Vries et al., 2022; Rice et al., 2025), avec des approches de classement apprises comme LangRank (Lin et al., 2019) incorporant des caractéristiques génétiques aux côtés des propriétés des ensembles de données. La distance géographique a été proposée comme une alternative qui capture le contact des langues et l'emprunt régional (Nasir et Mchechesi, 2022 ; Winata et al., 2022). Nasir et Mchechesi (2022) ont démontré que la proximité géographique peut prédire les langues sources optimales pour la traduction des langues africaines, tandis que Winata et al. (2022) ont constaté que les langues géographiquement similaires améliorent l'adaptation interlingue. La similarité de plongement, calculée directement à partir des représentations de modèles multilingues, est apparue comme une alternative fondée sur les modèles. Lin et al. (2023) ont montré que la similarité induite par les modèles pré-entraînés surpasse les caractéristiques linguistiques de 1 à 2 % en transfert zero-shot, et Ebrahimi et al. (2025) ont démontré que le classement fondé sur les représentations bat les références fondées sur les caractéristiques de 35,56 points en Normalized Discounted Cumulative Gain (NDCG), une métrique de qualité de classement qui mesure dans quelle mesure les éléments pertinents sont placés près du sommet d'une liste classée (Järvelin et Kekäläinen, 2002).

Pour les langues africaines en particulier, Idris et al. (2026b) ont évalué des métriques de similarité de plongement pour prédire le transfert interlingue à travers la NER, l'étiquetage POS et l'analyse de sentiments, les mêmes tâches examinées dans ce travail, constatant que l'écart cosinus et les métriques fondées sur la récupération prédisent modérément le succès du transfert (ρ = 0,4–0,6).

## 2.2. Transfert interlinguistique multi-sources

Les travaux récents démontrent les avantages de la combinaison de plusieurs langues sources. Lim et al. (2024) ont montré que le transfert multi-source surpasse de manière constante les approches à source unique et ont étudié les nombres optimaux de langues sources, constatant que la combinaison de sources diverses conduit à un mélange accru des espaces d'embedding entre les langues. Ansell et coll. (2021) ont développé MADG, qui génère des adaptateurs spécifiques à la langue en combinant des informations provenant de multiples sources pondérées par similitude typologique. Cependant, Lim et al. se sont concentrés sur les langues européennes et asiatiques, tandis que MAD-G a utilisé des méthodes basées sur les adapteurs plutôt qu'un ajustement fin direct. Aucune des deux études n’a systématiquement comparé les stratégies de sélection pour les langues africaines ou examiné si les résultats sur le nombre optimal de sources se généralisent aux familles de langues typologiquement distinctes.

## 2.3. Traitement automatique des langues africaines

La communauté NLP africaine a développé des ressources dédiées pour remédier à la sous-représentation des langues (Joshi et al., 2020). Des bancs d'essai tels que MasakhaNER (Adelani et al., 2022), MasakhaPOS (Dione et al., 2023) et AfriSenti (Muhammad et al., 2023) permettent une évaluation systématique du transfert interlingue. Des modèles multilingues comme AfriBERTa (Ogueji et al., 2021), AfroXLMR (Alabi et al., 2022) et Serengeti (Adebara et al., 2023) ont été développés spécifiquement pour les langues africaines. Des études utilisant ces ressources montrent que le choix de la langue source a une incidence importante sur le rendement, Adelani et coll. (2022) ayant constaté une amélioration de 14 points F1 par rapport à l’anglais pour le NER. Toutefois, ces études ont examiné la sélection des sources a posteriori plutôt que de comparer systématiquement les stratégies de sélection. Notre travail comble cette lacune en fournissant la première comparaison contrôlée des stratégies de sélection génétique, géographique et basée sur les embeddings pour les langues africaines à travers plusieurs tâches, langues cibles et architectures de modèles, tout en investiguant également comment le nombre de langues sources affecte la performance de transfert.

## 3. Méthodologie

## 3.1. Stratégies de sélection de la langue source

Nous comparons quatre stratégies de sélection des langues sources dans le transfert interlingue multi-source :

Sélection aléatoire. Nous échantillonnons au hasard K langues à partir du pool de sources disponibles, servant de base de référence non informée. Nous utilisons une graine fixe pour assurer la reproductibilité, ce qui rend cette ligne de base déterministe dans toutes les expériences.

Distance génétique. Nous sélectionnons les langues K avec la plus petite distance génétique à la cible, calculée à l'aide de la base de données typologique URIEL (Littell et al., 2017) via lang2vec. La distance génétique capture les relations de famille de langues, les langues d'une même famille ayant des distances plus petites.

Distance géographique. Nous sélectionnons les K langues avec la plus petite distance géographique à la cible, également calculée via URIEL. La distance géographique capture la proximité spatiale entre les populations de locuteurs, ce qui peut refléter les similitudes induites par le contact.

Similarité de plongements. Nous sélectionnons les K langues ayant la plus grande similarité de plongements avec la cible. Nous extrayons des plongements de phrases à regroupement moyen de la couche finale de chaque modèle en utilisant 2 000 phrases parallèles de FLORES-200 (NLLB Team, 2024). Nous calculons ensuite le score d'écart cosinus, défini comme la différence entre la similarité cosinus moyenne des paires de traductions correctes et celle des paires incorrectes. Cette métrique traite le problème d'anisotropie dans les plongements multilingues, où la similarité cosinus brute ne parvient pas à discriminer les langues en raison du regroupement des plongements dans des cônes étroits. La similarité cosinus brute entre plongements multilingues tend à produire des scores uniformément élevés pour toutes les paires de langues en raison de ce regroupement, ce qui rend difficile la distinction entre les langues véritablement alignées et celles qui ne le sont que superficiellement. L'écart cosinus résout ce problème en mesurant si un modèle peut distinguer les paires de traduction correctes des paires incorrectes : pour une paire de langues bien alignée, les traductions correctes devraient obtenir un score sensiblement plus élevé que les appariements interlingues aléatoires, produisant un grand écart. Un petit écart indique que le modèle traite les appariements corrects et incorrects de la même manière, suggérant un faible alignement fonctionnel quel que soit le score de cosinus brut. Nous sélectionnons les sources K avec les scores d'écart cosinus les plus élevés par rapport à la cible. Les valeurs spécifiques de K testées sont détaillées dans la section 3.5.

## 3.2. Tâches et ensembles de données

Nous évaluons sur trois tâches d'étiquetage de séquence et de classification du projet Masakhane :

Reconnaissance d'entités nommées (NER). Nous utilisons MasakhaNER 2.0 (Adelani et al., 2022), qui fournit des données NER annotées manuellement pour 20 langues africaines avec quatre types d'entités (PER, ORG, LOC, DATE). Nous rapportons les scores F1 au niveau des entités conformément à la pratique standard.

Étiquetage des parties du discours (POS). Nous utilisons MasakhaPOS (Dione et al., 2023), qui fournit des annotations POS pour 20 langues africaines en utilisant le jeu d'étiquettes Universal Dependencies. Nous rapportons la précision au niveau des tokens en suivant les conventions d'Universal Dependencies.

Analyse des sentiments. Nous utilisons AfriSenti (Muhammad et al., 2023), qui fournit des tweets annotés en sentiment pour 14 langues africaines avec trois classes (positive, négative, neutre). Nous rapportons le score F1 pondéré pour tenir compte du déséquilibre des classes dans les données de média social.

Le Tableau 1 montre les tailles des ensembles d'entraînement par langue et par tâche. La taille des ensembles de données varie considérablement pour le NER (3 384 à 7 825 phrases) et le sentiment (1 810 à 14 172 phrases), tandis que les ensembles de données POS sont plus uniformes (693 à 893 phrases). Pour NER et POS, le pool de sources contient 19 langues par cible. Pour l'analyse des sentiments, seules 8 langues disposent de données disponibles dans AfriSenti, ce qui donne 7 langues sources candidates par cible.

## 3.3. Modèles

Nous évaluons trois modèles multilingues conçus pour les langues africaines :

AfroXLMR (Alabi et al., 2022) : Un modèle XLM-R adapté par pré-entraînement continu sur des données en langues africaines.

AfriBERTa (Ogueji et al., 2021) : Un modèle transformeur pré-entraîné à partir de zéro sur 11 langues africaines.

Serengeti (Adebara et al., 2023) : Un modèle multilingue couvrant 517 langues africaines et variétés de langues.

## 3.4. Langues

Nous sélectionnons cinq langues cibles typologiquement diverses: Hausa (hau), Yoruba (yor), Swahili (swa), Igbo (ibo) et Kinyarwanda (kin). Celles-ci couvrent deux grandes familles de langues : l'afro-asiatique (hausa) et les langues nigéro-congolaises, cette dernière incluant à la fois les branches bantoue (swahili, kinyarwanda) et volta-niger (yoruba, igbo). Pour chaque cible, le pool de sources se compose de toutes les autres langues disponibles dans les ensembles de données respectifs, ce qui donne 19 sources candidates pour NER et POS, et 7 pour l'analyse des sentiments.

p04-01.png

Tableau 1 : Tailles de l'ensemble d'entraînement (phrases) par langue et par tâche. †Langues cibles. ∗Source uniquement (non utilisée comme cible). Sources de données : MasakhaNER 2.0 (NER), MasakhaPOS (POS), AfriSenti (Sentiment).

## 3.5. Conception expérimentale

Phase 1 : Comparaison des stratégies. Nous fixons K = 3 langues sources suivant Lim et al (2024), qui ont trouvé que cela était efficace pour le transfert multi-source. Pour chaque combinaison de tâche, de modèle et de langue cible, nous sélectionnons les sources en utilisant chacune des quatre stratégies, effectuons un réglage fin sur les données sources combinées, et évaluons sur l'ensemble de test cible. Les cinq langues cibles apparaissent dans les trois ensembles de données, ce qui donne 3 tâches × 3 modèles × 5 cibles × 4 stratégies = 180 configurations expérimentales.

Phase 2 : Dénombrement optimal des sources. En utilisant la sélection basée sur les embeddings (qui obtient la moyenne globale la plus élevée lors de la Phase 1), nous faisons varier le nombre de langues sources K ∈ {1, 2, 3, 5} pour étudier si le choix de K = 3 se généralise aux langues africaines. Nous testons toutes les combinaisons de tâche, de modèle et de langue cible pour chaque valeur de K, ce qui donne 3 tâches × 3 modèles × 5 cibles × 4 valeurs de K = 180 configurations supplémentaires.

p04-02.png

Tableau 2 : Résultats de la phase 1 : Performance moyenne par stratégie de sélection (K=3). Meilleurs résultats par tâche en gras. NER et sentiment rapportent le F1 ; POS rapporte l'exactitude.

## 3.6. Détails de l'entraînement

Nous effectuons un réglage fin de tous les modèles jusqu'à 10 époques en utilisant l'optimiseur AdamW avec un taux d'apprentissage de 2 × 10^−5, une taille de lot de 16, une décroissance du poids de 0,01 et un ratio de préchauffage de 0,1. La longueur maximale de séquence est fixée à 256 tokens pour NER et POS, et à 128 tokens pour l'analyse de sentiment. Nous utilisons une évaluation au niveau de l'époque et sélectionnons le meilleur point de contrôle sur la base du F1 de validation sur la langue source (ou de l'exactitude pour POS), tout en maintenant une évaluation zero-shot sur les langues cibles. Pour l'entraînement multi-source, nous concaténons les données d'entraînement de toutes les langues sources sélectionnées sans rééchantillonnage, permettant une variation naturelle de la taille du jeu de données. Nous utilisons les divisions standard d'entraînement/validation/test fournies par chaque benchmark.

## 4. Résultats

## 4.1 Phase 1: Comparaison des stratégies

Le tableau 2 présente les performances de chaque stratégie de sélection de langue source pour les trois tâches, sur une moyenne de 3 modèles et de 5 langues cibles par tâche.

Les résultats révèlent qu'aucune stratégie de sélection unique ne domine sur toutes les tâches. La distance géographique obtient la meilleure performance à la fois sur NER (.673) et POS (.711), tandis que la sélection basée sur les plongements est en tête sur le sentiment (.505). Les trois stratégies informées surpassent la sélection aléatoire, avec des gains de 3 à 8 points de pourcentage en moyenne globale.

Plusieurs motifs spécifiques à la tâche émergent. Pour les deux tâches d'étiquetage de séquence (NER et POS), la distance géographique fournit le signal de transfert le plus fort. Cela peut refléter le fait que les langues africaines géographiquement proches partagent des caractéristiques structurelles pertinentes pour la prédiction au niveau des jetons, telles que des modèles morphologiques similaires ou des emprunts communs, même lorsqu'elles appartiennent à des familles linguistiques différentes. Pour l'analyse des sentiments, la sélection basée sur les embeddings fournit les meilleures performances, tandis que la distance géographique a la pire performance (.427), même en dessous de la sélection aléatoire (.451). Cette divergence reflète probablement une inadéquation de domaine : la proximité géographique capture des similarités structurelles pertinentes pour l'étiquetage de séquences, mais les motifs d'expression de sentiment dans les médias sociaux peuvent dépendre davantage de l'alignement interlingue capturé par la similarité des plongements.

p05-01.png

Tableau 3 : Résultats de la phase 1 par modèle, moyennés sur cinq langues cibles (K=3). Meilleurs résultats par modèle et tâche en gras.

Pour toutes les tâches, les trois stratégies informées surpassent substantiellement la sélection aléatoire, confirmant qu'une sélection raisonnée de la langue source apporte des bénéfices significatifs pour le transfert interlingue vers les langues africaines.

Performance par modèle. Le tableau 3 rapporte la performance moyenne pour chaque modèle individuellement. Les classements des stratégies sont largement cohérents entre les modèles : la distance géographique est en tête sur NER pour les trois modèles et sur POS pour AfroXLMR et Serengeti, tandis que la similarité des plongements est en tête sur le sentiment pour les trois. Cependant, les modèles individuels montrent des divergences notables. AfriBERTa présente des scores nettement inférieurs en distance génétique pour la NER (moyenne de ,542 contre ,707 pour AfroXLMR), en particulier pour le haoussa (,382) où les sources sélectionnées (bambara, ghomala, éwé) ne partagent ni famille ni données de pré-entraînement avec la cible. AfroXLMR atteint les scores les plus élevés sur NER et POS, tandis que Serengeti est légèrement en tête sur le sentiment.

Performance par langue. Le Tableau 4 montre les performances en NER détaillées par langue cible, moyennées sur trois modèles. La distance géographique atteint les scores les plus élevés pour trois des cinq cibles (Hausa, Igbo, Kinyarwanda). Pour le swahili, la distance génétique donne les meilleurs résultats, en identifiant correctement les langues bantoues apparentées (luganda, chichewa, kinyarwanda). Pour le yoruba, la distance génétique mène également en identifiant l'Igbo, étroitement apparenté. Ces résultats démontrent que l'efficacité de chaque stratégie dépend des relations typologiques disponibles dans le pool de sources.

Schémas de sélection des sources. Le tableau 5 montre les langues sources sélectionnées par chaque stratégie pour les cinq cibles. Les stratégies présentent des comportements de sélection distincts reflétant leurs hypothèses sous-jacentes.

p05-02.png

Tableau 4 : Scores NER F1 par langue cible, moyenne des trois modèles (K = 3) Les meilleurs résultats par langue sont indiqués en gras.

La distance génétique est choisie en fonction des relations familiales linguistiques. Pour les cibles bantoues (swahili, kinyarwanda), elle identifie correctement les langues bantoues apparentées : le luganda, le chichewa et l'autre cible bantoue (le kinyarwanda pour le swahili, le swahili pour le kinyarwanda). Pour Yoruba, il identifie Igbo (les deux Volta-Niger). Cependant, pour le haoussa (afro-asiatique), aucune parente proche n'existe dans le groupe source, et la stratégie se rabattra sur des langues nigéro-congolaises éloignées.

La distance géographique sélectionne en fonction de la proximité des locuteurs. Les cibles est-africaines (Swahili, Kinyarwanda) reçoivent des sources est-africaines (Kinyarwanda/Swahili, Luganda, Luo), tandis que les cibles ouest-africaines (Hausa, Yoruba, Igbo) reçoivent des sources ouest-africaines dont le Nigérian Pidgin, Ghomala, Yoruba et Fon. Notamment, la sélection géographique place le yoruba comme source à la fois pour le hausa et l'igbo, capturant le regroupement régional des langues nigérianes.

La sélection fondée sur les plongements montre un schéma distinct : elle sélectionne systématiquement le haoussa, le swahili et les langues bantoues méridionales (zoulou, xhosa) à travers les cibles, indépendamment de la proximité génétique ou géographique. Notamment, les trois modèles sélectionnent des sources identiques malgré des compositions de pré-entraînement très différentes : AfriBERTa a été pré-entraîné sur 11 langues (n'incluant ni le zoulou ni le xhosa), AfroXLMR a été adapté sur 17 langues (incluant le zoulou et le xhosa), et Serengeti couvre 517 langues. Le fait qu'AfriBERTa sélectionne le zoulou et le xhosa bien qu'il n'ait jamais été pré-entraîné sur ces langues suggère que les langues bantoues forment un groupe typologique serré dans l'espace de plongement : une fois qu'un modèle apprend des représentations pour certaines langues bantoues (par exemple, le swahili, le kinyarwanda), il développe des représentations qui s'alignent bien avec d'autres langues bantoues même sans exposition directe. Cela reflète probablement la profonde similarité structurelle parmi les langues bantoues, y compris les systèmes de classes nominales partagés, la morphologie verbale et un vocabulaire cognat large. Bien que le volume de données de pré-entraînement puisse renforcer ce regroupement pour les langues bien dotées en ressources, les données probantes d'AfriBERTa indiquent que la similitude typologique est un moteur principal.

p06-01.png

Tableau 5 : Langues sources sélectionnées par chaque stratégie pour la reconnaissance d'entités nommées (K=3).

p06-02.png

Figure 1 : Performance de transfert en fonction du nombre de langues sources (K) en utilisant la sélection basée sur les plongements. La NER et le POS s'améliorent de façon monotone jusqu'à K=5, tandis que le sentiment atteint un plateau à K=3. Les points montrent la performance moyenne sur trois modèles et cinq langues cibles ; les barres d'erreur indiquent l'écart-type sur ces 15 configurations.

## 4.2 Phase 2: Nombre optimal de sources

En utilisant la sélection basée sur les embeddings (qui obtient la moyenne globale la plus élevée dans la Phase 1), nous faisons varier le nombre de langues sources pour déterminer le K optimal. La Figure 1 présente les résultats moyennés sur trois modèles et cinq cibles.

Les résultats révèlent que plus de langues sources améliorent généralement les performances de transfert. Pour NER et POS, le rendement augmente de façon monotone de K=1 à K=5, K=5 dépassant K=3 de 4,1 et 2,5 points de pourcentage respectivement. Cela contraste avec les résultats antérieurs sur les langues européennes, où Lim et al. (2024) ont observé des rendements décroissants au-delà de K=3. L'amélioration continue avec K=5 pour les langues africaines peut refléter une plus grande diversité typologique dans notre pool de sources, où même la cinquième meilleure source fournit des informations complémentaires non capturées par les trois premières.

L'analyse des sentiments présente un comportement différent, avec des performances qui se stabilisent à K=3. Cela peut refléter le plus petit réservoir de sources pour le sentiment (8 langues contre 19 pour NER/POS) ou une inadéquation de domaine entre les données de sentiment basées sur Twitter et les phrases de FLORES-200 du domaine journalistique utilisées pour calculer la similarité des plongements.

## 4.3. Analyse

Pourquoi la distance géographique fonctionne-t-elle bien sur l'étiquetage des séquences? La forte performance de la distance géographique sur NER et POS suggère que la proximité régionale capture des caractéristiques linguistiquement pertinentes pour les tâches au niveau des jetons. Les langues africaines géographiquement proches partagent souvent des emprunts lexicaux, des stratégies morphologiques similaires et des conventions d'entités nommées chevauchantes en raison de contextes culturels et politiques partagés. Par exemple, la sélection géographique place le pidgin nigérian, le ghomala et le yoruba comme sources pour le haoussa, tous partageant la zone linguistique de l'Afrique de l'Ouest où le contact linguistique intensif a produit des caractéristiques convergentes dans le vocabulaire, la phonologie et la morphosyntaxe. Pour les cibles d'Afrique de l'Est, elle identifie des langues des régions des Grands Lacs et des côtes d'Afrique de l'Est, où les langues bantoues ont subi une convergence induite par le contact, distincte de celle de leurs apparentées bantoues du Sud. Cela aide aussi à expliquer pourquoi la distance géographique surpasse la similarité des plongements sur l'étiquetage de séquences malgré l'utilisation de moins de données d'entraînement au total (Tableau 6) : la sélection géographique produit des sources régionales structurellement diverses, tandis que la similarité des plongements se concentre sur le groupe bantou, fournissant un signal structurel redondant provenant de langues typologiquement similaires.

Pourquoi la similarité de plongement est-elle en tête sur le sentiment ? La sélection basée sur les plongements surpasse toutes les autres stratégies en analyse de sentiments tout en performant de manière comparable sur les tâches d'étiquetage de séquences. Pour le sentiment, la représentation de séquence regroupée utilisée pour la classification peut bénéficier davantage d'espaces de plongement alignés que de la similarité structurelle au niveau du jeton. La similarité de plongement, calculée à partir des phrases parallèles de FLORES-200, capture dans quelle mesure deux langues partagent un espace de représentation commun dans un modèle donné, ce qui est directement lié à la façon dont les caractéristiques porteuses de sentiment se transfèrent. En revanche, la proximité géographique et génétique peut sélectionner des langues structurellement similaires qui expriment néanmoins un sentiment différent dans le domaine des médias sociaux.

Quand les distances linguistiques aident-elles? La distance génétique est plus efficace lorsque la cible a des parents proches dans le pool source. Pour le swahili, la distance génétique sélectionne des langues bantoues apparentées (luganda, chichewa, kinyarwanda) et atteint le F1 NER le plus élevé (.777). Pour Yoruba, sélectionner Igbo (les deux Volta-Niger) s’avère également efficace. Cependant, pour le haoussa (afro-asiatique), aucune parente proche n'existe dans le bassin de sources, et la distance génétique retombe par défaut sur des langues nigéro-congolaises éloignées, produisant le F1 NER le plus bas (.535) parmi toutes les combinaisons stratégie-cible.

Différences de tâches. Les trois tâches montrent différents classements de stratégie, que nous attribuons à la distinction entre la prédiction au niveau du jeton et celle au niveau de la séquence. NER et POS sont des tâches d'étiquetage de séquence où la représentation de chaque jeton détermine directement son étiquette. Ces tâches bénéficient de similitudes structurelles capturées par la proximité géographique. L'analyse de sentiments repose sur une représentation de séquence agrégée pour la classification, ce qui la rend plus sensible à l'alignement global de l'espace de plongement qu'aux caractéristiques structurelles au niveau du jeton. Cette distinction suggère que les praticiens devraient considérer le type de tâche lors du choix d'une stratégie de sélection.

Analyse de la quantité de données d'entraînement. Étant donné que les langues sources ont des tailles d'ensembles de données variables (tableau 1), différentes stratégies produisent des données d'apprentissage totales différentes. Pour évaluer si les différences de performance reflètent simplement la quantité de données, le Tableau 6 rapporte le nombre moyen total de phrases d'entraînement ainsi que la performance pour chaque stratégie et tâche. Puisque les trois modèles sélectionnent les mêmes sources pour chaque stratégie (les distances génétiques et géographiques sont indépendantes du modèle, et la similarité d'embedding produit les mêmes classements à travers les modèles), ces totaux de données d'entraînement s'appliquent également à tous les modèles ; la performance par modèle peut être croisée avec le Tableau 3. Les classements de quantité de données ne correspondent pas aux classements de performance sur aucune des trois tâches. Pour la NER, la distance géographique atteint le F1 le plus élevé (.673) tout en utilisant la quantité moyenne de données d'entraînement la plus faible (15 986 phrases), comparé à 18 378 pour la similarité d'embedding. Au niveau par cible, la stratégie avec le plus de données d'entraînement est la meilleure performeuse dans seulement 1 des 5 cas. Pour la POS, toutes les stratégies utilisent des totaux presque identiques (2 211 à 2 302 phrases) en raison des tailles uniformes des jeux de données dans MasakhaPOS, fournissant ainsi un contrôle naturel efficace pour la quantité de données ; la distance géographique reste en tête. Pour le sentiment, la distance géographique utilise le plus de données (23 320 phrases) mais a la pire performance (.427), tandis que la similarité d'embedding atteint la meilleure performance (.505) avec un total plus petit (20 062). Ces tendances indiquent que les différences de stratégie observées reflètent de véritables effets de sélection de la langue plutôt que des artefacts de quantité de données.

p07-01.png

Tableau 6 : Nombre moyen total de phrases d'apprentissage (Données) et performance (Score) par stratégie et tâche. La stratégie la mieux performante (en gras) n'utilise pas le plus de données pour aucune tâche.

## 5. Conclusion

Nous avons présenté une comparaison systématique des stratégies de sélection de langue source pour le transfert interlingue multi-source vers les langues africaines. Nos expériences menées sur trois tâches, cinq langues cibles et trois modèles multilingues donnent plusieurs résultats clés.

Premièrement, aucune stratégie unique ne domine toutes les tâches. La distance géographique obtient les meilleures performances sur les deux tâches d'étiquetage de séquences (NER et POS), tandis que la similarité de plongement est en tête sur l'analyse de sentiments. Cette dépendance à la tâche n'avait pas été documentée auparavant pour les langues africaines et contraste avec les travaux antérieurs sur les langues européennes suggérant que les méthodes basées sur les plongements surpassent systématiquement les mesures de distance linguistique (Lin et al., 2023 ; Ebrahimi et al., 2025).

Deuxièmement, toutes les stratégies de sélection informée surpassent la sélection aléatoire, avec des gains de 3 à 8 points de pourcentage globalement. Cela confirme que la sélection de la langue source selon des principes fournit des avantages significatifs, quelle que soit la stratégie choisie, et que la pratique courante de transférer de l'anglais par défaut laisse des performances substantielles sur la table.

Troisièmement, plus de langues sources améliorent généralement les performances de transfert. Contrairement aux résultats précédents sur les langues européennes montrant des rendements décroissants au-delà de K = 3 (Lim et al., 2024), nous observons une amélioration continue jusqu'à K = 5 pour NER et POS, ce qui suggère que les pools de sources typologiquement diversifiés bénéficient de langues supplémentaires.

Ces résultats ont des implications pratiques pour les praticiens qui construisent des systèmes de TAL pour les langues africaines à faibles ressources. Pour les tâches au niveau du jeton comme l'étiquetage NER et POS, la distance géographique fournit un critère de sélection simple et efficace. Pour les tâches de classification au niveau de la séquence comme l'analyse des sentiments, les praticiens devraient calculer la similarité des embeddings (par exemple, en utilisant l'écart cosinus sur les phrases parallèles FLORES-200) à partir du modèle multilingue cible. Lorsque les ressources le permettent, inclure plus de langues sources (K = 5) donne de meilleurs résultats que le K = 3 couramment utilisé.

## 6. Limites

Notre étude présente plusieurs limitations. Tout d'abord, notre comparaison de stratégies ne contrôle pas la quantité totale de données d'entraînement. Étant donné que les langues sources ont des tailles d'ensembles de données variables (tableau 1), différentes stratégies donnent des exemples d'apprentissage totaux différents. Notre analyse dans le tableau 6 montre que les classements de quantité de données ne correspondent pas aux classements de performance pour aucune tâche, ce qui indique que les différences observées ne sont pas simplement des artefacts de quantité de données. Néanmoins, une comparaison entièrement contrôlée en maintenant constantes les données d'entraînement totales permettrait d'isoler plus rigoureusement les effets de la stratégie des effets de la quantité de données. Dans un travail concurrent, nous abordons cela directement par le biais d'un cadre contraint par budget qui maintient constante la quantité totale de données d'entraînement entre les stratégies, constatant que, une fois la quantité de données contrôlée, le transfert multi-sources reste fortement bénéfique tandis que les différences entre les stratégies d'allocation spécifiques sont modestes (Idris et al., 2026a).

Deuxièmement, nous rapportons les résultats d'une seule graine aléatoire pour les comparaisons de stratégies génétiques et géographiques en raison des contraintes de calcul du GPU. Bien que les motifs cohérents à travers 15 configurations par tâche (3 modèles × 5 cibles) et l'analyse par modèle dans le Tableau 3 fournissent des preuves raisonnables, des expériences multi-graines renforceraient la confiance. Nos expériences variant le nombre de langues sources (Section 3.5) et la sélection basée sur les embeddings incluent toutes deux plusieurs graines et montrent des tendances cohérentes.

Troisièmement, nous n'évaluons que trois modèles ; bien que ceux-ci représentent diverses stratégies de pré-entraînement, les résultats peuvent différer pour d'autres architectures. Quatrièmement, notre métrique de similarité de plongement repose sur FLORES-200, qui peut ne pas capturer la similarité spécifique au domaine pour des tâches comme l'analyse de sentiments basée sur des textes de média social.

## 7. Déclaration éthique

Ce travail utilise des jeux de données disponibles publiquement et des modèles pré-entraînés. Nous n'anticipons pas d'impacts sociétaux négatifs issus de cette recherche. Tous les ensembles de données utilisés (MasakhaNER 2.0, MasakhaPOS, AfriSenti) ont été créés avec le consentement et les pratiques d’annotation appropriés, comme décrit dans leurs publications respectives.

## 8. Remerciements

Cette publication a été développée dans le cadre du Center for Inclusive Digital Transformation of Africa (CIDTA), ainsi que du réseau Afretec, qui est géré par Carnegie Mellon University Africa et reçoit un soutien financier de la Mastercard Foundation. Les opinions exprimées dans ce document sont celles des auteurs uniquement et ne reflètent pas nécessairement celles de l'Université Carnegie Mellon ou de la Mastercard Foundation.

## 9. Références bibliographiques

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Inciarte. 2023. Serengeti: Massively multilingual language models for Africa. In Findings of the Association for Computational Linguistics: ACL 2023, pages 75–94, Toronto, Canada. Association for Computational Linguistics.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Oluwadara Alabi, Shamsuddeen Hassan Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing K. Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Elvis Mboning, Tajuddeen Gwadabe, Tosin P. Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius M Ezeani, Chiamaka Chukwuneke, Mofetoluwa Adeyemi, Gilles Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu Ngoli, and Dietrich Klakow. 2022. Masakhaner 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Jesujoba Alabi, Kwabena Amponsah-Kaakyire, David Adelani, and Cristina Brasil. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Alan Ansell, Edoardo Maria Ponti, Jonas Pfeiffer, Sebastian Ruder, Goran Glavaš, Ivan Vulić, and Anna Korhonen. 2021. MAD-G: Multilingual adapter generation for efficient cross-lingual transfer. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 4762–4781, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020a. Emerging cross-lingual structure in pretrained language models. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8615–8631, Online. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020b. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Leandro Rodrigues de Souza, Thiago Almeida, Roberto A. Lotufo, and Rodrigo Nogueira. 2024. Measuring cross-lingual transfer in bytes. arXiv preprint arXiv:2404.08191.

Wietse de Vries, Martijn Wieling, and Malvina Nissim. 2022. Make the best of cross-lingual transfer: Evidence from POS tagging with over 100 languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 7231–7246, Dublin, Ireland. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics, pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Kathleen Siminyu, Andiswa Bukula, Rooweither Mabuya, Happy Buzaaba, Godson Kalipe, Jonathan Mukiibi, Victoire Auguste Memdjokam Koagne, Blessing K. Sibanda, Tatiana Moteu Ngoli, Tosin Adewumi, Fatoumata Kabore, Chris Chinenye Emezue, Catherine Gitau, Edwin Munkoh-Buabeng, Oreen Yousuf, Tajuddeen Gwadabe, Shamsuddeen Hassan Siminyu, Vukosi Marivate, and Dietrich Klakow. 2023. Masakhapos: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 11504–11522, Singapore. Association for Computational Linguistics.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2024. Ethnologue: Languages of the world.

Abteen Ebrahimi, Adam Wiemerslage, and Katharina von der Wense. 2025. Model-based ranking of source languages for zero-shot cross-lingual transfer. arXiv preprint arXiv:2510.03202.

Tewodros Kederalah Idris, Roald Eiselen, and Prasenjit Mitra. 2026a. Budget-xfer: Budget-constrained source language selection for cross-lingual transfer to african languages. arXiv preprint arXiv:2603.27651.

Tewodros Kederalah Idris, Prasenjit Mitra, and Roald Eiselen. 2026b. Can embedding similarity predict cross-lingual transfer? a systematic study on african languages.

Kalervo Järvelin and Jaana Kekäläinen. 2002. Cumulated gain-based evaluation of IR techniques. ACM Transactions on Information Systems, 20(4):422–446.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293.

Seong Hoon Lim, Taejun Yun, Jinhyeon Kim, Jihun Choi, and Taeuk Kim. 2024. Analysis of multi-source language training in cross-lingual transfer. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics, St. Julian's, Malta. Association for Computational Linguistics.

Peiqin Lin, Chengzhi Hu, Zheyu Zhang, André F. T. Martins, and Hinrich Schütze. 2023. mPLM-sim: Better cross-lingual similarity and transfer in multilingual pretrained language models. In Proceedings of ACL.

Yu-Hsiang Lin, Chian-Yu Chen, Jean Lee, Zirui Li, Yuyan Zhang, Mengzhou Xia, Shruti Rijhwani, Junxian He, Zhisong Zhang, Xuezhe Ma, Antonios Anastasopoulos, Patrick Littell, and Graham Neubig. 2019. Choosing transfer languages for cross-lingual learning. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3125–3135, Florence, Italy. Association for Computational Linguistics.

Patrick Littell, David Mortensen, Ke Lin, Katherine Kairis, Carlisle Turner, and Lori Levin. 2017. URIEL and lang2vec: Representing languages as typological, geographical, and phylogenetic vectors. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 8–14, Valencia, Spain. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Belber, Saif Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Alípio Jorge, Felermino Ali, Chester Davis, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Yamusi, Hailu Bekele, Emran Gebremichael, Nathnaiel Yohannes, and Aster Setotaw. 2023. AfriSenti: A Twitter sentiment analysis benchmark for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 5319–5336, Singapore. Association for Computational Linguistics.

Muhammad Umair Nasir and Innocent Amos Mchechesi. 2022. Geographical distance is the new hyperparameter: A case study of finding the optimal pre-trained language for English-isiZulu machine translation. In Proceedings of EMNLP.

NLLB Team. 2024. Scaling neural machine translation to 200 languages. Nature, 630:841–846.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Odunayo Ogundepo, David Ifeoluwa Adelani, Akintunde Oladipo, Dietrich Klakow, and Jimmy Lin. 2023. AfriQA: Cross-lingual open-retrieval question answering for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 11867–11882, Singapore. Association for Computational Linguistics.

Telmo Pires, Eva Schlinger, and Dan Garrette. 2019. How multilingual is multilingual BERT? In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4996–5001, Florence, Italy. Association for Computational Linguistics.

Enora Rice, Ali Marashian, Hannah Haynie, Katharina von der Wense, and Alexis Palmer. 2025. Untangling the influence of typology, data and model architecture on ranking transfer languages for cross-lingual pos tagging. arXiv preprint arXiv:2503.19979.

Harish Thangaraj, Ananya Chenat, Jivat Walia, and Vukosi Marivate. 2024. Cross-lingual transfer of multilingual models on low resource African languages. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Genta Indra Winata, Shijie Wu, Mayank Kulkarni, Thamar Solorio, and Daniel Preotiuc-Pietro. 2022. Cross-lingual few-shot learning on unseen languages. In Proceedings of AACL-IJCNLP.

Shijie Wu and Mark Dredze. 2019. Beto, bentz, becas: The surprising cross-lingual effectiveness of BERT. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing, pages 833–844, Hong Kong, China. Association for Computational Linguistics.
