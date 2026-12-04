> Machine translation (fr) of "What Happens When Small Is Made Smaller? Exploring the Impact of Compression on Small Data Pretrained Language Models" by Busayo Awobade, Mardiyyah Oduwole, Steven Kolawole, https://arxiv.org/abs/2404.04759, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## QUE SE PASSE-T-IL QUAND LE PETIT EST RENDU PLUS PETIT ? EXPLORATION DE L'IMPACT DE LA COMPRESSION SUR LES MODÈLES DE LANGAGE PRÉ-ENTRAÎNÉS SUR DE PETITES DONNÉES

Busayo Awobade, Mardiyyah Oduwole, Steven Kolawole

**Affiliations**  
Busayo Awobade ∗,  
Mardiyyah Oduwole ∗,  
Steven Kolawole∗  
ML Collective  


## RÉSUMÉ

Les techniques de compression ont été cruciales pour faire avancer l'apprentissage automatique en permettant un entraînement et un déploiement efficaces de modèles de langage à grande échelle. Cependant, ces techniques ont reçu une attention limitée dans le contexte des modèles de langage pour langues peu dotées, qui sont entraînés sur des quantités de données encore plus petites et sous des contraintes computationnelles, un scénario connu sous le nom de « low-resource double-bind ». Cet article étudie l'efficacité de l'élagage, de la distillation des connaissances et de la quantification sur un modèle de langage à faibles ressources et à petites données, AfriBERTa. Grâce à une batterie d'expériences, nous évaluons les effets de la compression sur les performances à travers plusieurs métriques au-delà de l'exactitude. Notre étude fournit des preuves que les techniques de compression améliorent significativement l'efficacité et l'efficience des modèles de langage entraînés sur de petits volumes de données, confirmant que les croyances dominantes concernant les effets de la compression sur les grands modèles fortement paramétrés s'appliquent également aux modèles moins paramétrés entraînés sur de petits volumes de données.

## 1 INTRODUCTION

L’un des aspects les plus difficiles du travail avec les grands modèles de langage (LLM) est leur complexité computationnelle (Zhang et al., 2021). Avec 340M de paramètres, même le modèle BERT-large est peu pratique pour le déploiement sur des appareils bas de gamme avec une puissance de calcul insuffisante (Treviso et al., 2022). Plusieurs modifications architecturales ont été apportées pour rendre le modèle BERT plus efficace (Jiao et al., 2019; Sanh et al., 2019; Lan et al., 2019). Cependant, pour obtenir des performances adéquates sur les tâches en aval, les LLMs nécessitent de vastes corpus d'apprentissage (des milliards de jetons), qui sont indisponibles pour la plupart des langues africaines (Nekoto et al., 2020). L'omission des langues africaines de la phase de pré-entraînement des LLM entraîne de faibles performances dans ces langues, rendant les tâches de TAL difficiles à réaliser de manière participative (Kreutzer et al., 2022). Ahia et al. (2021) ont qualifié cette situation de "double contrainte de faible ressource" pour décrire la coexistence de limitations de données et de calcul sur les ressources. Il s’agit d’un paramètre NLP populaire pour les langues à faibles ressources, bien que les compromis de performance soient sous-étudiés.

L'une des tentatives les plus prometteuses pour atténuer la présence éparse des langues africaines peu dotées en ressources dans l'entraînement des modèles est la création d'AfriBERTa, le premier modèle de langage multilingue entraîné uniquement et à partir de zéro sur des langues africaines avec < 1GB de données. AfriBERTa (Ogueji et al., 2021) bat des modèles concurrents comme mBERT (Devlin et al., 2019) et XLM-R (Conneau et al., 2020) sur les tâches de catégorisation de texte et de NER. Au lieu de dépendre de langues bien dotées en ressources pour l'apprentissage par transfert, AfriBERTa tire parti des similitudes linguistiques entre les langues de milieux peu dotés en ressources pour obtenir des résultats prometteurs, ce qui est crucial pour déterminer la durabilité des modèles de langage entraînés sur de petits jeux de données. Cependant, avec 126M de paramètres, le modèle AfriBERTa-large reste encore impracticable pour un déploiement sur des appareils bas de gamme avec une puissance de calcul insuffisante. De plus, on sait peu de choses sur la capacité d'un modèle axé sur les petites données et les faibles ressources comme AfriBERTa à se généraliser aux langues invisibles, compte tenu de sa petite taille et de sa capacité à devenir "plus petit" pour une utilisation efficace par les utilisateurs aux ressources limitées.

Cette recherche tente de combler le fossé entre un modèle de langage multilingue à faible consommation de ressources, à faible volume de données et à hautes performances et un modèle ultra-efficace et déployable pour les utilisateurs à double liaison. Nos résultats expérimentaux démontrent que l'élagage permet une réduction de ≈ 60% de la taille du modèle avec une baisse minimale des performances. En outre, les tests de généralisation révèlent des résultats variés, certaines langues surpassant les modèles denses, même avec un élagage extrême. La distillation permet des taux de compression compris entre 22 % et 33 % avec des performances comparables. De plus, la quantification réduit la taille du modèle de 64,08%, le temps d’inférence de 52,3 % et surpasse même le modèle de base dans le score F1 pour certaines langues. Nos contributions répondent aux questions suivantes :

1. Dans quelle mesure peut-on construire un modèle de petites données en utilisant le cadre de distillation des connaissances?

2. Quelles sont les limites d'efficacité et de généralisation de l'élagage sur un modèle à petites données ?

3. Quelles sont les réductions optimales que nous pouvons réaliser en taille et en latence en utilisant la quantification?

Travaux connexes. Introduits pour la première fois par Hinton et al. (2015), Sanh et al. (2019) ont démontré des performances similaires sur des tâches en aval avec des modèles de langage plus petits pré-entraînés en utilisant la distillation, qui est plus rapide à l'inférence et adaptée aux appareils périphériques. Jiao et al. (2019) ont proposé une méthode de distillation spécifique aux transformeurs, employant un cadre d'apprentissage en deux étapes avec une distillation générale et spécifique à la tâche utilisant BERT. Han et al. (2015) ont réintroduit l'élagage moderne sous le nom de « network pruning » et l'attention s'est intensifiée avec Frankle & Carbin (2019) suggérant l'existence de sous-réseaux au sein d'un réseau de neurones artificiels dense qui égalent ou dépassent les performances du modèle dense — appelés « winning tickets ». Yu et al. (2019) et Renda et al. (2020) ont également trouvé des "winning tickets" tôt dans l'entraînement pour les Transformeurs et les LSTMs. Chen et al. (2020) et Prasanna et al. (2020) ont également exploré les sous-réseaux entraînables dans les modèles BERT pré-entraînés, localisant des sous-réseaux correspondants à une sparsité de 40 % à 90 % dans diverses applications. Li et al. (2020) ont démontré qu'une forte compression des grands modèles permettait d'obtenir une exactitude plus élevée qu'une légère compression des petits modèles. Bai et al. (2022) ont également introduit la quantification post-entraînement pour les modèles de langage, minimisant le temps d'entraînement, la mémoire et la consommation de données, tandis que Wang et al. (2022) ont obtenu une compression de 16× en quantifiant les dorsales de transformeur à 4 bits et en appliquant une rareté structurelle à grain fin de 50%. De plus, Xiao et al. (2022) ont permis une quantification des poids en 8 bits, des activations en 8 bits pour les grands modèles de langage, traitant les valeurs aberrantes des activations, et Dettmers et al. (2022) ont utilisé LLM.int8() sur les transformeurs avec des poids de 16 ou 32 bits pour une inférence immédiate en utilisant une quantification vectorielle et une décomposition en précision mixte. Pour autant que nous le sachions, notre travail est le premier à explorer l'efficacité de ces techniques dans un contexte de double liaison à faibles ressources.

## 2 APPROCHE

Cette section détaille nos paramètres expérimentaux pour les techniques de compression que nous avons utilisées pour évaluer l'efficacité de notre modèle pré-entraîné de choix pour les petits jeux de données. Des détails supplémentaires sur notre configuration d'entraînement peuvent être trouvés en Annexe A, et tous les paramètres restent cohérents pour toutes nos expériences.

Données Nous utilisons le corpus AfriBERTa pour la distillation; il comprend 11 langues africaines. Nous utilisons le jeu de données MasakhaNER (Adelani et al., 2021), un jeu de données de reconnaissance d'entités nommées qui couvre 10 langues africaines, pour l'évaluation de la compression spécifique à la tâche.

Entraînement du modèle Cette étude utilise les modèles AfriBERTa, Base et Large, qui sont basés sur l'architecture XLM-R. Pour les différentes stratégies de compression que nous explorons, nous utilisons soit la variante large, soit la variante de base, soit les deux pour notre étude. La moyenne des résultats finaux a été calculée sur trois cycles d'entraînement avec différentes semences d'entraînement pour tous les résultats rapportés. Nous remarquons un écart-type et une distribution insignifiants entre les résultats des différentes graines.

Évaluation des tâches L'évaluation des modèles compressés dans cette étude se concentre sur la tâche NER en raison de son importance significative dans les applications en aval telles que la réponse aux questions et l'extraction d'informations (Tjong Kim Sang & De Meulder, 2003). Nous adoptons le score F1 comme principale mesure d'évaluation, et le jeu de données d'évaluation est le jeu de données MasakhaNER (Adelani et al., 2021).

Tableau 1: Résultats moyens pour les modèles distillés sur la tâche NER dans 10 langues.La meilleure variante de l'élève pour chaque enseignant est mise en évidence, et la meilleure variante pour chaque stratégie est soulignée.

p03-01.png

## 2.1 ÉVALUATION DE L'EFFICACITÉ

Distillation Nous appliquons les approches de distillation à la fois agnostiques de tâche et spécifiques à la tâche sur les variantes de base et grandes du modèle AfriBERTa. Nous distillons les connaissances du modèle AfriBERTa pré-entraîné dans des modèles relativement plus petits pour la distillation agnostique à la tâche et les évaluons pour la tâche en aval NER. Pour la distillation spécifique à la tâche, nous distillons les connaissances d'un modèle ajusté pour la tâche en aval de NER dans des modèles plus petits.

Élagage Nos expériences d'élagage à différents niveaux de parcimonie vont de 10% à 95%. Nous élaguons le modèle avant, après et pendant le réglage fin pour examiner l'impact de l'élagage à chaque phase du processus d'entraînement. Nous examinons également l'efficacité computationnelle des modèles élagués en mesurant leur temps d'inférence sur les données de test à tous les niveaux de parcimonie. De plus, nous évaluons les capacités de généralisation des modèles élagués en les affinant et en les testant sur des données hors distribution (OOD). Nous comparons les performances des modèles élagués au modèle dense original afin d'évaluer toute influence de l'élagage sur le transfert de connaissances interlingues et le niveau de généralisabilité du modèle, en utilisant les jeux de données MasakhaNER 2.0 (Adelani et al., 2022) et MSRA NER (Feng et al., 2006).

Quantification Nous examinons les effets de la quantification sur le grand modèle AfriBERTa, qui a été affiné pour les tâches de reconnaissance d'entités nommées (NER). Notre étude utilise deux approches de quantification. Le premier est la méthode LLM.int8(), qui convertit uniformément les poids, les activations et les mécanismes d'attention du modèle en un format entier à 8 bits (int8). La deuxième approche est la quantification dynamique, qui convertit dynamiquement les poids des couches linéaires des types de données à virgule flottante en entiers au moment de l'exécution et quantifie les couches d'activation lors de l'inférence basée sur le processeur.

Tableau 2: Comparaison des résultats NER entre les enseignants et les meilleurs élèves. Les scores soulignés sont des cas où le modèle distillé a surpassé l'un des modèles d'enseignant.

p03-02.png

## 3 RÉSULTATS ET DISCUSSION

## 3.1 À QUELLE TAILLE POUVONS-NOUS RÉALISER CES MODÈLES DE LANGUE?

En utilisant nos méthodes de distillation, nous obtenons jusqu’à 31 % de compression tout en maintenant des résultats compétitifs, avec seulement 7 % de baisse de performance pour notre modèle le moins performant et seulement 1,9 % de baisse par rapport au modèle AfriBERTa le plus performant avec 22 % de compression, comme le montre le tableau 2. Nous ne remarquons que des différences marginales entre les performances des enseignants et des élèves dans certaines langues. Nous constatons également que le modèle d'élève entraîné par le grand enseignant surpasse l'enseignant de base dans des langues spécifiques. De plus, nos modèles agnostiques de tâche surpassent les modèles spécifiques à la tâche en termes de score F1, mais avec des différences relativement minimes.

p04-01.png

p04-02.png

Figure 1 : Élagage avant vs après ajustement fin : score F1 des modèles sparsifiés, moyenné sur les langues. (a) Élagage avant ajustement fin (b) Élagage après ajustement fin

## 3.2 QUEL EST LE MEILLEUR ENSEIGNANT: BASE VS LARGE?

Bien qu'il y ait une baisse de performance d'environ 1,9 % par rapport à la référence AfriBERTa-large, nous découvrons que le modèle AfriBERTa-large a produit l'élève avec la meilleure note. Cependant, le meilleur élève produit par le modèle de base n'a montré qu'une baisse de performance de 1,3 % entre les scores originaux du modèle de base et les scores de l'élève (voir Tableau 2). Selon les résultats, le modèle de base est comparativement meilleur pour transmettre la plupart de ses connaissances à ses élèves, même si le modèle plus grand crée le meilleur élève global. De plus, à mesure que le rapport entre têtes d'attention et couches diminue, les élèves enseignés à l'aide du modèle de base rattrapent ceux enseignés par le modèle plus grand sans différence discernable de performance, comme le montre le Tableau 1. Nos résultats suggèrent que le modèle enseignant sélectionné influence de manière significative la performance des modèles élèves.

## 3.3 COMMENT L'ÉLAGAGE AVANT ET APRÈS L'AJUSTEMENT FIN AFFECTE-T-IL LES PERFORMANCES DU MODÈLE ?

Comme le montre la Figure 1, nos résultats indiquent que l'élagage avant l'ajustement fin produit des performances assez cohérentes avec le modèle dense jusqu'à un niveau de parcimonie de 60 %. Cependant, au-delà de ce seuil, la performance du modèle diminue progressivement. Pourtant, il reste compétitif même à 80% de parcimonie, avec un score F1 moyen de plus de 70% (tableaux et graphiques détaillés à l'annexe D.1). Lorsque le réglage fin est effectué avant l'élagage, nos résultats démontrent que les performances du modèle restent fermement à parité avec, et même dépassent, les performances du modèle dense jusqu'à 50 % de parcimonie. Cependant, lorsque le niveau de parcimonie augmente, en particulier à partir de la parcimonie de 70%, nous constatons une détérioration spectaculaire des performances. Il convient de mentionner que les deux méthodes présentent des avantages et des inconvénients. L'élagage avant l'ajustement fin entraîne des performances plus stables et prévisibles à des niveaux de parcimonie plus élevés, ce qui en fait une alternative réalisable pour les applications nécessitant des niveaux élevés de parcimonie. D'autre part, l'élagage après le réglage fin peut grandement améliorer les performances du modèle à des niveaux de parcimonie plus faibles, ce qui en fait une meilleure technique pour les applications qui privilégient une grande précision.

## 3.4 EXPLORATION DES LIMITES DE L'ÉLAGAGE POUR LES MODÈLES PRÉ-ENTRAÎNÉS SUR PETITES DONNÉES

Dans nos résultats (voir Annexe D.1), nous remarquons que malgré les limites des données d'entraînement et de l'architecture d'AfriBERTa, nous trouvons des performances constantes allant jusqu'à 50% et 60% de parcimonie. Notamment, certaines langues maintiennent un degré modéré de performance même à 95 % de parcimonie, suggérant que le modèle pourrait avoir un certain niveau de robustesse à l'élagage. Néanmoins, nous constatons des baisses spectaculaires des performances pour plusieurs langues, comme le yoruba et le luganda, à ce niveau. Cela pourrait être attribuable aux caractéristiques particulières de ces langues, telles que leur grande complexité flexionnelle et la nature éparse de leurs ensembles de données, qui peuvent les rendre plus sujettes à la dégénérescence induite par l'élagage. Pour confirmer la robustesse de nos résultats, nous avons également exploré le transfert interlingue sur AfriBERTa en utilisant l'élagage, comme détaillé dans l'Annexe D.2. Bien que nos résultats montrent que l'élagage agressif est possible pour les modèles pré-entraînés de petites données, il est également essentiel de prendre en compte les qualités uniques de chaque langue et de chaque ensemble de données lors du calcul du niveau de parcimonie idéal pour l'élagage.

Tableau 3 : Scores F1 par langue et méthodes de quantification.

p05-01.png

Tableau 4: Comparaison du temps d'inférence (ms) pour les méthodes de quantification et le modèle de référence.

p05-02.png

## 3.5 Comment l’élagage affecte-t-il la généralisation hors domaine?

Nos résultats (Figure 7) révèlent que l'élagage peut avoir un impact positif sur la généralisation OOD pour certaines langues, tandis que pour d'autres, les avantages sont limités. De manière surprenante, pour de nombreuses langues, y compris le swahili, les performances des modèles élagués restent cohérentes avec ou dépassent celles du modèle dense original jusqu'à un niveau de parcimonie de 60 %, avec ≈ 90 % pour le swahili. Cependant, pour les langues comme le yoruba, qui présentent un niveau de complexité linguistique plus élevé, la performance est plus faible même pour le modèle dense, avec un score F1 d'environ 60%, soulignant le défi de comprimer les modèles avec des structures linguistiques complexes.

## 3.6 EFFICACITÉ DE LA QUANTIFICATION SUR L'EFFICIENCE DU MODÈLE

Nos résultats, comme le montre le tableau 3, montrent que la méthode de quantification LLM.int8() surpasse généralement la méthode de quantification dynamique pour toutes les langues, avec une diminution moyenne du score F1 de seulement 4,7 %. De plus, nos résultats suggèrent que pour certaines langues, telles que le swahili, le luganda et le haoussa, LLM.int8() peut être préférable au modèle dense original.

La taille du modèle a diminué de manière variable selon les langues, la quantification dynamique entraînant une réduction de 42,44% et LLM.int8() entraînant une réduction de 64,08%. Il n'existe pas de solution universelle en matière de quantification. La performance des modèles quantifiés dépend de divers facteurs, tels que la langue, le type de données traitées et la technique de quantification adaptée.

Le tableau 4 montre que la quantification peut réduire considérablement le temps d'inférence pour toutes les langues. Par exemple, dans le cas de l'amharique, la quantification entraîne une réduction de 50 % du temps d'inférence par rapport au modèle de référence. De même, pour Hausa et Swahili, la quantification a entraîné une réduction de 35% et 40% du temps d'inférence, respectivement. Une réduction moyenne de 40,9 % pour la quantification dynamique et de 52,3 % pour LLM.int8() a été observée. Ces résultats suggèrent que la quantification optimise efficacement les petits modèles pré-entraînés sur données pour le déploiement sur des appareils aux ressources limitées.

## 4 CONCLUSION ET TRAVAUX FUTURS

Cette étude examine l'efficacité de l'élagage, de la distillation des connaissances et de la quantification sur un modèle de langage à petites données, AfriBERTa, entraîné sur des langues peu dotées. Nos résultats indiquent que les techniques de compression peuvent améliorer considérablement l'efficacité et l'efficience des modèles de langage de petites données. En outre, nous identifions l'importance d'équilibrer la tête d'attention et les couches cachées lors de l'utilisation de la distillation des connaissances pour compresser les modèles de langage de petites données. De plus, des expériences supplémentaires avec différentes variations de stratégies de quantification donnent des résultats comparables aux modèles originaux. Notre étude équilibre le compromis efficacité-exactitude et les capacités de généralisation des modèles de langage à petites données compressées.

Cependant, la nouveauté de notre travail réside dans l'application de techniques de compression existantes à un contexte de faible ressource. Nous n'introduisons pas de nouvelles techniques ou approches, mais adaptons et évaluons des méthodes existantes. De plus, bien que le NER soit une tâche cruciale du TALN, un objectif pour les travaux futurs est d'explorer l'applicabilité de nos résultats à d'autres tâches du TALN.

## REMERCIEMENTS

Nous remercions la communauté ML Collective pour le soutien informatique généreux, ainsi que les discussions utiles, les idées et les retours sur les expériences.

## Notes

∗ Ces auteurs ont contribué de manière égale à ce travail.

1 https://www.bbc.co.uk/ws/languages (scraped up to January 17, 2021)

## RÉFÉRENCES

D. Adelani, Jade Abbott, Graham Neubig, Daniel D'Souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, S. Muhammad, Chris C. Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, J. Alabi, Seid Muhie Yimam, Tajuddeen R. Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, V. Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin P. Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, C. Chukwuneke, N. Odu, Eric Peter Wairagala, S. Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane Mboup, D. Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima Diop, A. Diallo, Adewale Akinfaderin, T. Marengereke, and Salomey Osei. Masakhaner: Named entity recognition for african languages. ArXiv, abs/2103.11811, 2021.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O Alabi, Shamsuddeen H Muhammad, Peter Nabende, et al. Masakhaner 2.0: Africa-centric transfer learning for named entity recognition. arXiv preprint arXiv:2210.12391, 2022.

Orevaoghene Ahia, Julia Kreutzer, and Sara Hooker. The low-resource double bind: An empirical study of pruning for low-resource machine translation. In Findings of the Association for Computational Linguistics: EMNLP 2021, pp. 3316–3333, 2021.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. Adapting Pre-trained Language Models to African Languages via Multilingual Adaptive Fine-Tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pp. 4336–4349, Gyeongju, Republic of Korea, October 2022. International Committee on Computational Linguistics. URL https://aclanthology.org/2022.coling-1.382.

Haoli Bai, Lu Hou, Lifeng Shang, Xin Jiang, Irwin King, and Michael R Lyu. Towards efficient post-training quantization of pre-trained language models. Advances in Neural Information Processing Systems, 35:1405–1418, 2022.

Tianlong Chen, Jonathan Frankle, Shiyu Chang, Sijia Liu, Yang Zhang, Zhangyang Wang, and Michael Carbin. The lottery ticket hypothesis for pre-trained bert networks. In Advances in Neural Information Processing Systems, volume 33, pp. 15834–15846, 2020. URL https://proceedings.neurips.cc/paper/2020/hash/b6af2c9703f203a2794be03d443af2e3-Abstract.html.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Édouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 8440–8451, 2020.

Tim Dettmers, Mike Lewis, Younes Belkada, and Luke Zettlemoyer. Llm. int8 (): 8-bit matrix multiplication for transformers at scale. arXiv preprint arXiv:2208.07339, 2022.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pp. 4171–4186, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-1423. URL https://aclanthology.org/N19-1423.

David M Eberhard, Gary F Simons, and Charles D Fennig. Ethnologue: languages of the world. dallas, texas: Sil international. Online version: http://www. ethnologue. com, 22, 2019.

Yuanyong Feng, Le Sun, and Yuanhua Lv. Chinese word segmentation and named entity recognition based on conditional random fields models. In Proceedings of the Fifth SIGHAN Workshop on Chinese Language Processing, pp. 181–184, 2006.

Jonathan Frankle and Michael Carbin. The lottery ticket hypothesis: Finding sparse, trainable neural networks. In International Conference on Learning Representations, 2019.

Song Han, Huizi Mao, and William J. Dally. Deep compression: Compressing deep neural network with pruning, trained quantization and huffman coding. arXiv: Computer Vision and Pattern Recognition, 2015.

Geoffrey E. Hinton, Oriol Vinyals, and Jeffrey Dean. Distilling the knowledge in a neural network. ArXiv, abs/1503.02531, 2015.

Xiaoqi Jiao, Yichun Yin, Lifeng Shang, Xin Jiang, Xiao Chen, Linlin Li, Fang Wang, and Qun Liu. Tinybert: Distilling bert for natural language understanding. In Findings, 2019.

Diederik P. Kingma and Jimmy Ba. Adam: A method for stochastic optimization. CoRR, abs/1412.6980, 2014.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ballı, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, and Mofetoluwa Adeyemi. Quality at a Glance: An Audit of Web-Crawled Multilingual Datasets. Transactions of the Association for Computational Linguistics, 10:50–72, January 2022. ISSN 2307-387X. doi: 10.1162/tacl_a_00447. URL https://direct.mit.edu/tacl/article/doi/10.1162/tacl_a_00447/109285/Quality-at-a-Glance-An-Audit-of-Web-Crawled.

Zhenzhong Lan, Mingda Chen, Sebastian Goodman, Kevin Gimpel, Piyush Sharma, and Radu Soricut. ALBERT: A Lite BERT for Self-supervised Learning of Language Representations. April 2019. URL https://openreview.net/forum?id=H1eA7AEtvS&utm_campaign=The%20Batch&utm_source=hs_email&utm_medium=email&_hsenc=p2ANqtz-_QwAkpWYd5cbmMTX5gb9_GYEBsWkI_vi0WyIti1i3vzXI7Qw0zTGiLe6VfcuW-v15PRAlZ.

Zhuohan Li, Eric Wallace, Sheng Shen, Kevin Lin, Kurt Keutzer, Dan Klein, and Joey Gonzalez. Train big, then compress: Rethinking model size for efficient training and inference of transformers. In International Conference on machine learning, pp. 5958–5968. PMLR, 2020.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, et al. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pp. 2144–2160, 2020.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pp. 116–126, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. URL https://aclanthology.org/2021.mrl-1.11.

Sumanth Prasanna, Anna Rogers, and Anna Rumshisky. When bert plays the lottery, all tickets are winning. arXiv preprint arXiv:2005.00561v2, May 2020. URL https://arxiv.org/abs/2005.00561v2.

Alaa Renda, Jonathan Frankle, and Michael Carbin. Comparing rewinding and fine-tuning in neural network pruning. arXiv preprint arXiv:2003.02389v1, 2020.

Victor Sanh, Lysandre Debut, Julien Chaumond, and Thomas Wolf. Distilbert, a distilled version of bert: smaller, faster, cheaper and lighter. ArXiv, abs/1910.01108, 2019.

Erik F Tjong Kim Sang and Fien De Meulder. Introduction to the conll-2003 shared task: language-independent named entity recognition. In Proceedings of the seventh conference on Natural language learning at HLT-NAACL 2003-Volume 4, pp. 142–147, 2003.

Marcelo Treviso, Tao Ji, Jung-uk Lee, Betty van Aken, Qingyun Cao, Marius R Ciosici, Meni Hassid, Kenneth Heafield, Simon Hooker, Pedro Henrique Martins, André FT Martins, Peter Milder, Colin Raffel, Edmund Simpson, Noam Slonim, Niranjan Balasubramanian, Leon Derczynski, and Roy Schwartz. Efficient methods for natural language processing: A survey. arXiv preprint arXiv:2209.00099, 2022. doi: 10.48550/arXiv.2209.00099.

Naigang Wang, Chi-Chun Charlie Liu, Swagath Venkataramani, Sanchari Sen, Chia-Yu Chen, Kaoutar El Maghraoui, Vijayalakshmi Viji Srinivasan, and Leland Chang. Deep compression of pre-trained transformer models. Advances in Neural Information Processing Systems, 35:14140–14154, 2022.

Guangxuan Xiao, Ji Lin, Mickael Seznec, Julien Demouth, and Song Han. Smoothquant: Accurate and efficient post-training quantization for large language models. arXiv preprint arXiv:2211.10438, 2022.

Haonan Yu, Sergey Edunov, Yuandong Tian, and Ari S Morcos. Playing the lottery with rewards and multiple languages: lottery tickets in rl and nlp. arXiv preprint arXiv:1906.02768, 2019.

Yian Zhang, Alex Warstadt, Xiaocheng Li, and Samuel R. Bowman. When Do You Need Billions of Words of Pretraining Data? In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pp. 1112–1125, Online, 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.acl-long.90. URL https://aclanthology.org/2021.acl-long.90.

## UNE CONFIGURATION D'APPRENTISSAGE

## A.1 DONNÉES

Le corpus AfriBERTa est un ensemble de données multilingues comprenant 11 langues africaines. Les données ont été principalement extraites des actualités de la BBC et du Common Crawl Corpus (Conneau et al., 2020). Bien que relativement petit avec 0.91 GB, il a été spécifiquement conçu pour présenter une première tentative d'entraînement d'un modèle de langage multilingue exclusivement sur des langues sous-dotées. Le tableau 5 présente des informations spécifiques au langage et des détails sur les jetons.

Le jeu de données MasakhaNER (Adelani et al., 2021) est utilisé pour la compression et l'évaluation spécifiques à la tâche. Il s'agit d'un ensemble de données d'écognition d'entités nommées comprenant des entités PER, ORG, LOC et DATE annotées pour les 10 langues africaines. Il a été utilisé pour évaluer le modèle AfriBERTa original. Les langues contenues dans le jeu de données sont l'amharique, le haoussa, l'igbo, le kinyarwanda, le luganda, le luo, le pidgin nigérian, le swahili, le wolof et le yorùbá. Le tableau 7 résume les détails de l'ensemble de données, y compris les langues incluses dans l'ensemble de données.

Tableau 5: AfriBERTa corpus (Ogueji et al., 2021): Taille de chaque langue dans l’ensemble de données couvrant le nombre de phrases, de jetons et la taille du disque non compressé.

p09-01.png

Tableau 6 : Détails de l'architecture du modèle pour AfriBERTa-base et AfriBERTa-large.

p09-02.png

## A.2 PRÉPARATION DES DONNÉES

Semblable à l’étape de prétraitement originale pour le modèle AfriBERTa (Ogueji et al., 2021), nous utilisons le tokenizer AfriBERTa. Nous supprimons également les lignes qui sont vides ou ne contiennent que des ponctuations afin de garantir que le jeu de données est propre et contient du texte significatif. Nous appliquons également une restriction de longueur minimale en conservant les phrases contenant plus de 11 tokens. Cette étape aide à filtrer les phrases concises qui peuvent ne pas fournir suffisamment de contexte pour que le modèle apprenne efficacement. De plus, nous prenons des étapes de prétraitement importantes pour la performance du modèle AfriBERTa et de DistilBERT (Sanh et al., 2019). Nous utilisons l'intégralité du corpus de pré-entraînement puisqu'il s'agit déjà d'une petite quantité de données d'une taille de 1 Go.

## A.3 NER

Adapté de la configuration expérimentale d'AfriBERTa taux d'apprentissage : 5e-5 longueur maximale de séquence : 164 taille de lot : 16 nombre d'époques : 50

Tokenizer: 'afriberta original tokenizer' (Ogueji et al., 2021) optimizer: Adam (Kingma & Ba, 2014) training seeds: [1, 3, 5]

## B DISTILLATION

Nous expérimentons en utilisant des approches de distillation à la fois agnostiques de la tâche et spécifiques à la tâche sur les variantes de base et significatives du modèle AfriBERTa.

La distillation agnostique de tâche La distillation agnostique de tâche consiste à distiller un grand modèle de langage pré-entraîné en un modèle plus petit qui n'est pas optimisé pour une tâche en aval spécifique. Les connaissances du modèle enseignant ont été utilisées pour pré-entraîner le modèle élève, qui est ensuite affiné sur une tâche en aval, dans notre cas, la tâche en aval de NER.

Distillation spécifique à la tâche Le modèle enseignant déjà ajusté finement a été utilisé pour enseigner le modèle étudiant déjà distillé sur une tâche en aval. La distillation spécifique à la tâche consiste à effectuer un ajustement fin du modèle pré-entraîné sur la tâche cible et à distiller les connaissances du modèle ajusté dans le modèle étudiant pré-entraîné déjà distillé.

Tableau 7: Statistiques des ensembles de données MasakhaNER Adelani et al. (2021), y compris leur source, le nombre de phrases dans chaque division, le nombre d’annotateurs et le nombre d’entités de chaque type d’étiquette, combinées avec des informations sur la langue, la famille, le nombre de locuteurs (Eberhard et al., 2019) et les régions africaines. Adapté de (Adelani et al., 2021)

p10-01.png

## B.0.1 TÂCHE AGNOSTIQUE

Adapté de HuggingFace distillation température : [2, 3, 6]

## B.0.2 TÂCHE SPÉCIFIQUE

Adapté de TextBrewer.

température : 8

## RÉSULTATS SUPPLÉMENTAIRES RÉFÉRENCES POUR LA DISTILLATION

Voir le tableau 1 et les figures 3 et 4 pour les références.

## D TAILLAGE

L'élagage de magnitude non structuré implique la définition d'un masque binaire, M, qui détermine quels poids dans le réseau sont élagués en fonction de leur magnitude par rapport à un seuil d'élagage, t. Plus précisément, nous définissons le masque M comme suit :

p10-02.png

où W<sub>i,j</sub> est le poids à la position (i, j) dans la matrice de poids, et t est un seuil déterminé par le niveau de parcimonie souhaité.

## D.1 PERFORMANCES MOYENNES AVANT ET APRÈS RÉGLAGE

Cette section détaille les scores de performance de toutes les tâches linguistiques sur tous les niveaux de parcimonie, avant et après l'ajustement fin. Voir les tableaux 8 et 9 et les figures 5 et 6 pour les références.

## D.2 L'IMPACT DE L'ÉLAGAGE SUR LE TRANSFERT INTERLINGUE

Cette section analyse l'impact de l'élagage sur les capacités d'apprentissage par transfert interlingue du modèle AfriBERTa.

Apprentissage few-shot Pour évaluer l'efficacité du modèle AfriBERTa à saisir les subtilités linguistiques des langues « inconnues », nous avons procédé à son ajustement fin sur deux langues africaines à faibles ressources — le fon et le bambara — issues de MasakhaNER 2.0. Les résultats montrent que les performances lors de l'élagage après l'ajustement fin étaient comparables aux performances des langues connues. Cependant, nous avons observé que le temps d'inférence augmentait de 2 à 3 fois le temps d'inférence habituel et que les performances se détérioraient rapidement, passant de 70% de parcimonie vers le bas. Ces observations suggèrent que le modèle AfriBERTa pourrait avoir tiré parti des similitudes linguistiques et des relations inhérentes aux langues partageant des régions géographiques.

Tableau 8 : Élagage avant ajustement fin : Métriques de performance de chaque langue à tous les niveaux de parcimonie

p11-01.png

p12-01.png

Tableau 9 : Élagage après affinage : Métriques de performance de chaque langue à tous les niveaux de parcimonie

p13-01.png

p14-01.png

Figure 2 : Un graphique des scores F1 pour les modèles étudiants les mieux performants et les modèles enseignants à travers chaque langue dans la tâche NER.

p15-01.png

Figure 3 : Performance (score F1) pendant la distillation indépendante de la tâche et la distillation spécifique à la tâche à travers différentes langues dans la tâche NER. (a) Indépendante de la tâche (b) Spécifique à la tâche

p15-02.png

Transfert de connaissances des langues peu dotées vers les langues à fortes ressources Nos résultats montrent qu'AfriBERTa exploite les similitudes et les relations linguistiques inhérentes aux langues qui partagent des régions géographiques (Ogueji et al., 2021). Pour tester cette hypothèse, nous avons effectué des tests en aval sur une langue à forte ressource, le chinois, à partir du jeu de données MSRA NER (Feng et al., 2006). Étonnamment, AfriBERTa a obtenu des résultats très solides, ce qui implique que le transfert interlingue est possible même entre des langues sans affiliation connue. Cependant, le temps d'inférence est environ quatre fois (5–7 sec) le temps habituel nécessaire pour effectuer une inférence sur des données en langue familière.

p16-01.png

p16-02.png

Figure 4 : Comparaison des performances entre étudiants et enseignants (distillation). (c) Enseignant de base vs Étudiants (d) Grand enseignant vs Étudiants

p16-03.png

Figure 5 : Élagage avant vs après l'ajustement fin : scores F1 moyennés sur les performances de chaque langue. (a) Élagage avant l'ajustement fin (b) Élagage après l'ajustement fin

p16-04.png

p16-05.png

Figure 6 : Comparaison de la façon dont le niveau de parcimonie et les groupes de langues affectent le temps d'inférence. (a) Temps d'inférence par rapport au niveau de parcimonie (b) Temps d'inférence par rapport aux groupes de langues

Apprentissage zero-shot Nous avons ensuite exploré la transférabilité zero-shot d'AfriBERTa sur une langue jamais vue auparavant à différents niveaux de parcimonie. Nos résultats révèlent que les scores F1 compris entre 40 % et 60 % restent compétitifs par rapport aux expériences zero-shot de MasakhaNER 2.0 sur Afro-XLMR(Alabi et al., 2022), même à 50 % de parcimonie. Prédire sur une nouvelle langue à partir de modèles entraînés sur des langues de la même région géographique semble effectuer un transfert zero-shot plus confiant, cohérent avec les résultats des expériences de MasakhaNER 2.0 (Adelani et al., 2022). Cependant, nous avons observé une baisse considérable des performances à 70 % de parcimonie, indiquant que l'élagage pourrait ne pas convenir à l'apprentissage zéro-shot dans des contextes à ressources limitées au-delà d'un certain seuil.

p17-01.png

p17-02.png

Figure 7 : Généralisation OOD : Les performances restent cohérentes avec les modèles denses jusqu'à 50 % de parcimonie. (a) Scores F1 moyens des langues sur les niveaux de parcimonie (b) Distribution des scores F1 des langues sur les niveaux de parcimonie

## D.3 IMPACT DE L'ÉLAGAGE SUR LE TEMPS D'INFÉRENCE

L'effet de l'élagage sur le temps d'inférence est un composant significatif de notre recherche, et nous avons découvert que lorsque le niveau de parcimonie augmente, le temps d'inférence diminue notablement. Cependant, notre investigation dans la Figure 6 a indiqué une large gamme de disparités de temps d'inférence, qui pourraient être liées à des variables autres que le taux d'élagage lui-même. Nos résultats indiquent que les caractéristiques spécifiques à la langue peuvent avoir un impact considérable sur le temps d'inférence, car les indicateurs de performance n'ont montré aucune véritable relation avec le temps d'inférence. Une investigation plus approfondie est nécessaire pour étudier les aspects spécifiques à la langue influençant le temps d'inférence et pour établir les valeurs de parcimonie idéales pour chaque langue, en tenant compte à la fois des métriques de performance et du temps d'inférence.
