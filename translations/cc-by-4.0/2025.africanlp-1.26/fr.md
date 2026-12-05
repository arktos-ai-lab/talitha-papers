> Machine translation (fr) of "In-Domain African Languages Translation Using LLMs and Multi-armed Bandits" by Pratik Rakesh Singh, Kritarth Prasad, Mohammadi Zaki, Pankaj Wasnik, https://aclanthology.org/2025.africanlp-1.26/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Traduction en langues africaines intra-domaine utilisant des LLMs et des bandits à plusieurs bras

Pratik Rakesh Singh, Kritarth Prasad, Mohammadi Zaki, Pankaj Wasnik

**Affiliations**  
Pratik Rakesh Singh, Kritarth Prasad, Mohammadi Zaki and Pankaj Wasnik  
Media Analysis Group, Sony Research India  


## Résumé

Les systèmes de traduction automatique neuronale (NMT) sont confrontés à des défis importants lorsqu'ils travaillent avec des langues à faibles ressources, en particulier dans les tâches d'adaptation de domaine. Ces difficultés sont dues à des données d'entraînement limitées et à une généralisation de modèle sous-optimale. Par conséquent, la sélection d'un modèle optimal pour la traduction est cruciale pour obtenir de bonnes performances sur les données du domaine, en particulier dans les scénarios où le réglage fin n'est pas faisable ou pratique. Dans cet article, nous étudions des stratégies pour sélectionner le modèle NMT le plus approprié pour un domaine donné en utilisant des algorithmes basés sur des bandits, y compris Upper Confidence Bound, Linear UCB, Neural Linear Bandit et Thompson Sampling. Notre méthode répond efficacement aux contraintes de ressources en facilitant la sélection optimale des modèles avec une grande confiance. Nous évaluons l'approche sur trois langues africaines et domaines, démontrant sa robustesse et son efficacité dans les deux scénarios où les données cibles sont disponibles et où elles sont absentes.

## 1 Introduction

Les progrès dans les modèles de traduction automatique multilingue ont considérablement élargi la couverture linguistique, permettant des traductions même pour les langues à faibles ressources. Ces modèles ont également démontré de solides performances dans des domaines généraux, tels que l'Actualité, le Cinéma, et bien d'autres (Barrault et al., 2020) (Saunders, 2022a). De plus, avec l'essor des grands modèles de langage, des méthodes comme l'apprentissage avec peu d'exemples et l'apprentissage en contexte ont montré des améliorations notables dans les tâches d'adaptation de domaine (Garcia et al., 2023) (Aycock et Bawden, 2024). Malgré ces avancées, la performance de ces modèles reste fortement dépendante de la qualité et de la portée des données de pré-entraînement ainsi que de la taille du modèle, en particulier pour les langues à faibles ressources. Il est fréquent qu'un modèle soit performant dans un domaine mais ait des difficultés dans un autre, ce qui présente un défi important dans la sélection du système de NMT le plus approprié pour une tâche donnée.

p01-01.png

Figure 1 : Motivation pour l'apprentissage par renforcement pour la sélection de modèles en traduction automatique : (a) utiliser un grand jeu de données pour l'entraînement peut être inefficace ou impraticable dans les configurations peu dotées, (b) les scores BLEU varient considérablement d'un domaine à l'autre, ce qui rend la sélection de modèles peu fiable, (c) l'apprentissage par renforcement permet une sélection de modèles efficace avec moins de données et une signification statistique.

Une approche couramment utilisée pour l’adaptation de domaine dans les tâches de traduction automatique neuronale (NMT) consiste à affiner les modèles NMT sur des données dans le domaine en utilisant diverses stratégies (Chu et Wang, 2018). Comme le montre la figure 1 (a), cette approche se heurte à des défis importants, en particulier dans les contextes à faibles ressources où les données dans le domaine sont rares. De plus, l'ajustement fin entraîne souvent une dégradation des performances sur les données de domaine général en raison du problème de l'oubli catastrophique (Thompson et al., 2019), compliquant davantage la tâche de maintien de performances robustes du modèle à travers différents domaines.

Les approches basées sur la sélection ont gagné une attention significative dans les systèmes récents de traduction automatique neuronale (NMT), où la tâche est d'identifier le meilleur modèle possible à partir d'un ensemble donné. Une méthode largement adoptée pour cela est l'utilisation d'un bloc de sélection (SB) (Salazar et al., 2020) (Liu et Liu, 2021), qui reclasse les modèles en fonction de la tâche spécifique en question. Ces dernières années, les approches basées sur l'apprentissage par renforcement (RL) ont émergé comme des techniques prometteuses pour optimiser la sélection de ces modèles (Prasad et al., 2025). Cependant, une limitation de beaucoup de ces approches est leur dépendance sur de grandes quantités de données pour démontrer des gains de performance par rapport aux systèmes NMT individuels.

Une approche potentielle consiste à sélectionner le meilleur modèle, qui est entraîné sur un ensemble de données de domaine général, et à supposer qu'il fonctionnera bien sur l'ensemble de données de domaine spécifique sans besoin d'ajustement fin. Typiquement, on évaluerait les modèles sur l'ensemble de données de test en utilisant des métriques de traduction automatique communes, telles que BLEU, pour déterminer le modèle le plus performant. Cependant, dans les contextes de ressources limitées, ces mesures peuvent présenter une variance élevée, et il y a souvent un contrôle limité sur la signification statistique des différences observées. Cette question est illustrée à la figure 1 (b), où la moyenne de ces métriques pourrait donner une impression trompeuse du meilleur système de NMT. Dans de tels cas, quelques exemples aberrants pourraient fausser le score BLEU, conduisant à la mauvaise sélection du modèle. De plus, une seule évaluation ne tient pas compte de toute la variabilité des performances du système, en particulier lorsque l'on travaille avec un petit ensemble de validation. Cela souligne la nécessité de méthodes de sélection de modèles qui non seulement choisissent les meilleurs systèmes de NMT, mais fournissent également une base statistique pour le processus de sélection, atténuant ainsi les risques de conclusions trompeuses basées sur des données limitées.

Pour relever les défis susmentionnés de la sélection de modèles pour l'adaptation de domaine dans des contextes de ressources limitées, une approche possible pourrait être d'estimer le système NMT le plus optimal en utilisant moins d'échantillons de données, réduisant ainsi la dépendance à l'égard de grands ensembles de données. Cela peut être réalisé grâce à l'utilisation d'algorithmes basés sur les bandits (Zhou, 2016) (Bouneffouf et al., 2020), qui permettent une exploration et une exploitation efficaces des performances des modèles, facilitant l'identification du système le plus performant pour le domaine donné avec des données minimales. Comme le montre la Figure 1 (c), en tirant parti de ces techniques, il est possible de prendre des décisions plus éclairées concernant la sélection de modèles, même lorsque la disponibilité des données du domaine est limitée, garantissant ainsi une performance efficace dans des scénarios à faibles ressources. Nos contributions clés sont résumées comme suit :

Nous proposons une approche basée sur les bandits pour estimer les systèmes optimaux pour un domaine dans un contexte de contraintes de ressources.

Nous évaluons notre approche sur l'anglais vers plusieurs langues africaines dans plusieurs domaines et rapportons les performances des algorithmes de bandit populaires lorsqu'ils sont appliqués à la tâche de sélection de modèles spécifiques au domaine.

## 2 Travaux connexes et motivation

L'adaptation de domaine dans la traduction automatique neuronale (NMT) désigne les méthodes visant à ajuster les modèles de traduction entraînés sur des données de domaine général afin de fonctionner efficacement dans des domaines cibles spécifiques présentant des caractéristiques distinctives (Saunders, 2022b). L'adaptation de domaine efficace traite généralement des problèmes de rareté des données et de désalignement de domaine (Pang et al., 2024) par des approches centrées sur les données et centrées sur le modèle. Les stratégies centrées sur les données comprennent la rétrotraduction à l’aide de données cibles monolingues (Poncelas et al., 2019; Jin et al., 2020), la traduction directe et l’auto-apprentissage (Chinea-Ríos et al., 2017) et la génération de données synthétiques via l’introduction de bruit ou des méthodes basées sur le lexique (Vaibhav et al., 2019; Hu et al., 2019; Peng et al., 2020; Zhang et al., 2022). Les approches centrées sur le modèle introduisent des paramètres ou modules spécifiques au domaine comme l'étiquetage de domaine, la manipulation d'embeddings, les méthodes basées sur des adaptateurs, et les générateurs pointeurs utilisant des dictionnaires (Kobus et al., 2017; Stergiadis et al., 2021; Pham et al., 2019; Bapna et Firat, 2019; Chen et al., 2021).

Dans des scénarios à faibles ressources, des approches telles que l'augmentation de données par des remplacements basés sur des lexiques bilingues, l'apprentissage par transfert et les modèles multilingues pré-entraînés ont été employées (Nag et al., 2020; Liu et al., 2021). Cependant, malgré des progrès significatifs à la fois dans le DA et le NMT à faibles ressources, les techniques d’adaptation de domaine restent sous-explorées et difficiles spécifiquement pour les langues à faibles ressources, où les seules données parallèles disponibles sont souvent très limitées (Siddhant et al., 2022; Ranathunga et al., 2023).

Approche basée sur la sélection. Récemment, diverses méthodes de sélection ont été introduites avant l'étape de fusion dans la sélection de candidats multi-agents. Des recherches significatives se sont concentrées sur les tâches de résumé, y compris l'entraînement de modèles de rerankage basés sur des métriques d'évaluation (Ravaut et al., 2023), l'utilisation de l'apprentissage contrastif pour un classement efficace des candidats (Liu et Liu, 2021), et l'utilisation de méthodes de classement par paires pour comparer directement les résumés candidats (Jiang et al., 2023). Dans le domaine de la traduction automatique neuronale (NMT), des études récentes de (Prasad et al., 2025) ont exploré les stratégies de sélection de modèles en utilisant une approche basée sur DQN. Cependant, toutes ces méthodes de sélection nécessitent des quantités substantielles de données parallèles pour un entraînement efficace. Notamment, des recherches limitées ont étudié les approches de bandit contextuel (Lu et al., 2010), qui nécessitent beaucoup moins de données, pour généraliser la sélection des agents en fonction du contexte fourni dans des scénarios de traduction automatique à faibles ressources.

p03-01.png

Figure 2 : Diagramme en blocs de la stratégie de sélection de modèles basée sur les bandits proposée.

Motivation pour l'approche basée sur les bandits Un défi majeur dans la traduction automatique peu dotée (LRMT) est la rareté des jeux de données d'entraînement de haute qualité. Cette question est encore aggravée dans la traduction spécifique au domaine, où les données deviennent encore plus limitées. Alors que les systèmes NMT de domaine général présentent des performances raisonnables dans un large éventail de tâches, leur efficacité fluctue considérablement dans différents domaines et langues. Pour atténuer cette variabilité et identifier le modèle NMT le plus efficace pour une tâche donnée avec des données limitées, une stratégie de sélection optimale est essentielle. Cette stratégie doit non seulement prendre en compte les données d'entraînement disponibles, mais aussi fournir une confiance statistiquement confirmée dans la sélection du modèle.

Les approches basées sur Bandit ont été largement explorées dans les systèmes de recommandation, où les recommandations sont générées en fonction des interactions passées avec les utilisateurs (Silva et al., 2022). Cette méthodologie est bien adaptée pour sélectionner des systèmes NMT optimaux dans des scénarios où seul un petit ensemble de données dans le domaine est disponible, en utilisant une fonction de récompense appropriée pour la performance NMT (Boursier et Perchet, 2024) (Nguyen et al., 2017). En outre, les mécanismes de récompense sans référence offrent une voie prometteuse pour appliquer ces méthodes basées sur des bandits dans des tâches de traduction automatique spécifiques au domaine sans cible, comme le démontrent des travaux récents (Obuchowski et al., 2024).

## 3 Méthodologie

Comme discuté précédemment, la sélection du meilleur modèle à partir d'un pool en évaluant un sous-ensemble de données, puis en l'appliquant à l'ensemble du jeu de tests est à la fois coûteuse en calcul et peu fiable. Déterminer la taille de l'échantillon nécessaire pour garantir l'optimalité du modèle choisi devient extrêmement important dans de tels cas. Nous adoptons donc une approche plus rigoureuse pour choisir dynamiquement le modèle de traduction automatique en temps réel en traitant le processus de sélection de modèle comme un problème de bandit à plusieurs bras. Nous explorons des algorithmes de bandits populaires conçus pour minimiser les regrets, qui, sous des hypothèses théoriques modérées, sont prouvés pour atteindre des récompenses cumulatives (quasi-)optimales au fil du temps. Ci-dessous, nous donnons un bref aperçu de notre méthodologie, comme illustré à la figure 2.

Chaque phrase source x est passée à travers un encodeur de phrases BERT indépendant de la langue (LaBSE) pour obtenir un vecteur de caractéristiques que nous notons par surcharge x ∈ ℝ<sup>d</sup>. Ce vecteur x agit comme vecteur de contexte dans les algorithmes de bandits contextuels considérés dans ce travail. Le pool de systèmes TA agit comme les bras {M<sub>1</sub>, M<sub>2</sub>, . . . , M<sub>n</sub>} dans notre configuration de bandit à plusieurs bras. Une fois que le bras est choisi par l'algorithme MAB, le système de traduction automatique correspondant est choisi pour traduire la phrase source x afin d'obtenir y dans la langue cible. Ensuite, une récompense est générée en fonction de x, y et de la disponibilité d'une traduction de référence (voir la section suivante pour plus de détails sur la 'récompense') afin d'obtenir un scalaire r.

Ensuite, nous fournissons une brève explication de la stratégie de sélection des bras et des règles de mise à jour pour chacun des algorithmes de bandits que nous explorons.

Upper Confidence Bound (UCB) : UCB (Auer et al., 2002) repose sur le principe de l'optimisme face à l'incertitude (OFU). Il sélectionne le bras qui maximise une 'limite de confiance supérieure' de sa récompense estimée.

Sélectionnez le bras:

p03-02.png

Mettre à jour les moyennes empiriques de tous les bras.

où µ̂<sub>a</sub>(t) est la récompense empirique obtenue en tirant le bras a jusqu'au tour t, N<sub>a</sub>(t) est le nombre de fois où le bras a est tiré jusqu'au tour t, et α est un paramètre de confiance.

Échantillonnage Thompson (TS) : L'échantillonnage Thompson (Thompson, 1933) est une approche bayésienne dans laquelle nous maintenons une distribution a posteriori sur la récompense attendue de chaque bras et en prélevons un échantillon. En particulier, dans notre cas, nous maintenons une distribution Beta sur la récompense de chaque bras qui a deux paramètres α, β qui sont initialement fixés à 0. Les règles de sélection de bras et de mise à jour des paramètres sont les suivantes :

Sélectionnez le bras:

p04-01.png

Mise à jour :

p04-02.png

UCB linéaire (LinUCB) : LinUCB (Li et al., 2010 ; Abbasi-yadkori et al., 2011) étend UCB aux bandits contextuels, en supposant que les récompenses suivent une fonction linéaire du vecteur de contexte/caractéristiques x<sub>t</sub> ∈ ℝ<sup>d</sup> comme expliqué précédemment. En particulier, nous faisons l'hypothèse suivante sur la fonction de récompense : ∀t ≥ 1, r := x<sup>T</sup> θ<sub>a</sub> + bruit pour tous les bras a.

Sélectionnez le bras:

p04-03.png

p04-04.png

Estimation par moindres carrés du paramètre vrai θ<sub>a</sub> du bras a.

Neural LinUCB (NL) : Neural LinUCB (Xu et al., 2020) est une extension par apprentissage profond de LinUCB, remplaçant le modèle linéaire par un réseau de neurones qui mappe les caractéristiques à une représentation latente avant d'appliquer LinUCB. En particulier nous remplaçons le vecteur de contexte x par un réseau de neurones f(x : w) paramétré par w. La stratégie de sélection des bras et la règle de mise à jour restent les mêmes que dans LinUCB avec x remplacé par f(x; w).

Récompenses: Les récompenses servent de signal principal dans les paramètres basés sur les bandits, guidant à la fois le processus d'apprentissage et la prise de décision des algorithmes. L'objectif principal d'un problème de bandit à plusieurs bras (MAB) est de maximiser les récompenses en équilibrant exploration et exploitation.

En traduction automatique neuronale (NMT), la performance du modèle est généralement évaluée à l'aide de métriques standard telles que BLEU et COMET. Ces mesures sont particulièrement cruciales pour évaluer dans quelle mesure un modèle se traduit dans un domaine spécifique. BLEU mesure la précision avec laquelle le modèle traduit le vocabulaire spécifique au domaine, tandis que COMET évalue la similarité sémantique de la sortie du modèle avec la traduction de référence dans le domaine donné. En utilisant ces métriques, nous considérons deux types de signaux de récompense comme suit :

Lorsque des données parallèles sont présentes : Lorsque nous disposons de la source ainsi que de la traduction de référence, nous considérons une combinaison de BLEU (Post, 2018) et d'un COMET basé sur la référence comme indiqué ci-dessous. Notez que les scores BLEU et comet ont été normalisés pour se situer entre [0,1].

p04-05.png

Ici λ est un hyperparamètre dans [0,1]. Dans nos expériences, nous trouvons que λ = 0,4 obtient les meilleurs résultats dans notre cas.

Scénario sans cible : lorsque seule la phrase source est présente et que la cible est absente, ce qui est généralement le cas dans les langues à faibles ressources, en particulier dans les tâches de traduction de domaine, nous utilisons une métrique MT sans référence comme CometKiwi (Rei, 2022) (normalisée entre [0,1]), comme signal de récompense.

Le λ est un paramètre de contrôlabilité qui nous permet de contrôler l'influence des métriques sur la récompense, et reward_norm est la valeur de normalisation pour normaliser les métriques.

## 4 Configuration expérimentale

Jeux de données et métriques d'évaluation : Pour nos expériences, nous utilisons des jeux de données parallèles pour la traduction de l'anglais vers les langues africaines, en nous concentrant sur trois langues africaines : l'anglais vers le yoruba (en-yo), l'anglais vers le swahili (en-sw) et l'anglais vers l'igbo (en-ig). Nous échantillonnons 1 000 échantillons parallèles pour la validation (données de départ pour la convergence du modèle) et le test. Les ensembles de données couvrent trois domaines : Actualités, Films, et Textes religieux.

Domaine de l'actualité : Nous utilisons le jeu de données Lafand-MT (Adelani et al., 2022), qui contient des données parallèles pour l'anglais vers 16 langues africaines, recueillies à partir de divers corpus d'actualités.

p05-01.png

Tableau 1 : Performances sur les métriques BLEU lorsque des données parallèles sont présentes.

p05-02.png

Tableau 2 : Performance sur les métriques BLEU dans le scénario sans cible

Domaine des films : Nous nous appuyons sur le jeu de données OpenSubtitles (Lison et Tiedemann, 2016), qui comprend des traductions parallèles de dialogues issus de divers films et émissions de télévision. Ce domaine est essentiel pour capturer l'utilisation informelle de la langue et les nuances conversationnelles dans les traductions.

Domaine des textes religieux: Nous compilons un ensemble de données à partir de diverses sources, y compris CCAligned (El-Kishky et al., 2020) et Tanzil (disponible à https://tanzil.net/), qui contient des traductions du Coran en plusieurs langues. Ce domaine est particulièrement précieux pour la traduction de contenus formels et religieux.

Pour évaluer les performances des modèles, nous nous appuyons sur BLEU (Papineni et al., 2002), une métrique largement acceptée en traduction automatique. BLEU mesure efficacement le degré de chevauchement entre les traductions générées par le modèle et les traductions de référence, capturant l'adéquation de la traduction du vocabulaire spécifique au domaine, ce qui est spécifiquement efficace pour les Traductions Intra-Domaine

Modèles : Nous testons l'efficacité de notre approche en utilisant des modèles de référence, qui servent également de bras pour les bandits. Les modèles utilisés sont un mélange de LLMs et de modèles de base comme Aya101 (Üstün et al., 2024), NLLB200 3.3B (NLLB) (Team, 2022), Madlad400 10B (Madlad) (Kudugunta et al., 2023), Gemma2 9B (et al., 2024b) et Llama3.1 8B (et al., 2024a). Tous les modèles utilisés pour les expériences sont dans leur état de base ou pré-entraîné.

Choix des hyperparamètres : Pour l'évaluation de nos stratégies basées sur les bandits proposées, nous utilisons quatre algorithmes populaires de bandit à sélection de bras qui sont UCB, LinUCB, Neural Bandit, Thompson Sampling, comme discuté en détail dans la section 3. Les valeurs des hyperparamètres spécifiques à chaque stratégie de bandit sont données dans le tableau 3. La sélection des hyper-paramètres a été effectuée selon une méthode par essais et erreurs, où quelques phrases initiales de validation ont été utilisées pour la convergence de l'algorithme, et l'algorithme a été testé sur le reste des phrases.

p05-03.png

Tableau 3 : Valeurs des hyperparamètres utilisés dans nos expériences.

## 5 Résultats

Lorsque des données parallèles sont présentes : Les hyper-paramètres sont ajustés sur l'ensemble de validation et figés pour tous les algorithmes. Les modèles basés sur le bandit ont exploré la récompense qui est une somme pondérée de BLEU et de Comet basé sur la référence sur l'ensemble d'exploration (Section 3 Récompenses), la performance est évaluée à l'aide de 1000 échantillons de test par domaine et langue. Comme le montre le Tableau 1, la plupart des approches basées sur les bandits, lors de la sélection du bras optimal, fonctionnent à égalité ou dépassent le meilleur modèle NMT possible, ce qui démontre l'efficacité de notre méthode proposée. En moyenne, UCB (Upper Confidence Bound) obtient des performances supérieures dans toutes les langues et tous les domaines, dépassant le meilleur modèle, NLLB, par une amélioration moyenne de 2,68% du score BLEU. De plus, dans des cas spécifiques — tels que Neural Linear Bandit (NL) dans le domaine Movies pour le yoruba, UCB dans le domaine News pour l'igbo et le swahili, et Thompson Sampling (TS) dans le domaine News pour le yoruba, Religious et le swahili — les algorithmes basés sur Bandit surpassent les performances du meilleur modèle NMT possible. Cela suggère que ces algorithmes peuvent parfois sélectionner des systèmes NMT alternatifs, ce qui entraîne des améliorations légères mais notables de la qualité de la traduction. En résumé, les résultats indiquent que les approches basées sur Bandit peuvent efficacement identifier les modèles NMT les plus performants, même avec de très petits ensembles d'entraînement, soulignant la robustesse et l'utilité de notre stratégie d'entraînement proposée.

Résultats sur le scénario sans cible : Dans cette expérience, nous explorons le scénario où les traductions cibles pour le jeu de données dans le domaine ne sont pas disponibles, un défi courant dans les configurations de langues peu dotées. De tels cas peuvent être traités en utilisant des récompenses sans référence (Section 3 Récompenses), en utilisant spécifiquement les mesures basées sur CometKiwi pour l'évaluation NMT. L'exploration des modèles basés sur Bandit suit la même configuration que celle discutée précédemment, avec des tests effectués sur 1000 échantillons. Comme le montre le tableau 2, les approches basées sur Bandit identifient avec succès les meilleurs bras pour les traductions même en l'absence de traductions cibles pour la génération de récompenses. Parmi les différents algorithmes Bandit, UCB performe le mieux, suivi de LinUCB et NL. Notamment, dans certains cas, la sélection basée sur Bandit surpasse légèrement les meilleurs modèles individuels, soulignant la flexibilité de notre approche. Cela démontre que notre méthode peut être appliquée efficacement à la sélection de modèles dans les tâches de traduction de domaine sans cible où les traductions de référence ne sont pas disponibles.

## 6 Conclusion

Dans cet article, nous avons présenté une approche basée sur les bandits pour sélectionner le modèle NMT le plus approprié pour l'adaptation de domaine, en particulier dans les contextes peu dotés. Notre méthode équilibre efficacement l'exploration et l'exploitation en s'appuyant sur des stratégies telles que Upper Confidence Bound, Linear UCB, Neural Linear Bandit et Thompson Sampling, permettant une sélection optimale de modèle avec une grande confiance. Les résultats expérimentaux sur plusieurs langues et domaines africains confirment la robustesse de notre approche, démontrant son efficacité tant en présence qu'en l'absence de données du domaine cible. Nos résultats mettent en évidence le potentiel des méthodes basées sur les bandits pour améliorer les performances de la NMT dans les environnements à ressources limitées, ouvrant la voie à un processus de sélection de modèles plus efficace et adaptatif.

## Références

Yasin Abbasi-yadkori, Dávid Pál, and Csaba Szepesvári. 2011. Improved algorithms for linear stochastic bandits. In Advances in Neural Information Processing Systems, volume 24. Curran Associates, Inc.

David Adelani et al. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

Peter Auer, Nicolò Cesa-Bianchi, and Paul Fischer. 2002. Finite-time analysis of the multiarmed bandit problem. Machine Learning, 47(2):235–256.

Seth Aycock and Rachel Bawden. 2024. Topic-guided example selection for domain adaptation in LLM-based machine translation. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics: Student Research Workshop, pages 175–195, St. Julian's, Malta. Association for Computational Linguistics.

Ankur Bapna and Orhan Firat. 2019. Simple, scalable adaptation for neural machine translation. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 1538–1548, Hong Kong, China. Association for Computational Linguistics.

Loïc Barrault, Magdalena Biesialska, Marta R. Costajussà, Fethi Bougares, and Olivier Galibert. 2020. Findings of the first shared task on lifelong learning machine translation. In Proceedings of the Fifth Conference on Machine Translation, pages 56–64, Online. Association for Computational Linguistics.

Djallel Bouneffouf, Irina Rish, and Charu Aggarwal. 2020. Survey on applications of multi-armed and contextual bandits. In 2020 IEEE Congress on Evolutionary Computation (CEC), pages 1–8.

Etienne Boursier and Vianney Perchet. 2024. A survey on multi-player bandits. Preprint, arXiv:2211.16275.

Guanhua Chen, Yun Chen, Yong Wang, and Victor O. K. Li. 2021. Lexical-constraint-aware neural machine translation via data augmentation. In Proceedings of the Twenty-Ninth International Joint Conference on Artificial Intelligence, IJCAI'20.

Mara Chinea-Ríos, Álvaro Peris, and Francisco Casacuberta. 2017. Adapting neural machine translation with parallel synthetic data. In Proceedings of the Second Conference on Machine Translation, pages 138–147, Copenhagen, Denmark. Association for Computational Linguistics.

Chenhui Chu and Rui Wang. 2018. A survey of domain adaptation for neural machine translation. In Proceedings of the 27th International Conference on Computational Linguistics, pages 1304–1319, Santa Fe, New Mexico, USA. Association for Computational Linguistics.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzman, and Philipp Koehn. 2020. Ccaligned: A massive collection of cross-lingual web-document pairs. Preprint, arXiv:1911.06154.

Xavier Garcia, Yamini Bansal, Colin Cherry, George Foster, Maxim Krikun, Fangxiaoyu Feng, Melvin Johnson, and Orhan Firat. 2023. The unreasonable effectiveness of few-shot learning for machine translation. Preprint, arXiv:2302.01398.

Junjie Hu, Mengzhou Xia, Graham Neubig, and Jaime Carbonell. 2019. Domain adaptation of neural machine translation by lexicon induction. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 2989–3001, Florence, Italy. Association for Computational Linguistics.

Dongfu Jiang, Xiang Ren, and Bill Yuchen Lin. 2023. LLM-blender: Ensembling large language models with pairwise ranking and generative fusion. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 14165–14178, Toronto, Canada. Association for Computational Linguistics.

Di Jin, Zhijing Jin, Joey Tianyi Zhou, and Peter Szolovits. 2020. A simple baseline to semi-supervised domain adaptation for machine translation. Preprint, arXiv:2001.08140.

Catherine Kobus, Josep Crego, and Jean Senellart. 2017. Domain control for neural machine translation. Preprint, arXiv:1612.06140.

Sneha Kudugunta, Isaac Caswell, Biao Zhang, Xavier Garcia, Christopher A. Choquette-Choo, Katherine Lee, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. Madlad-400: A multilingual and document-level large audited dataset. Preprint, arXiv:2309.04662.

Lihong Li, Wei Chu, John Langford, and Robert E. Schapire. 2010. A contextual-bandit approach to personalized news article recommendation. In Proceedings of the 19th International Conference on World Wide Web, WWW '10, page 661–670, New York, NY, USA. Association for Computing Machinery.

Pierre Lison and Jörg Tiedemann. 2016. OpenSubtitles2016: Extracting large parallel corpora from movie and TV subtitles. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 923–929, Portorož, Slovenia. European Language Resources Association (ELRA).

Yixin Liu and Pengfei Liu. 2021. SimCLS: A simple framework for contrastive learning of abstractive summarization. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 2: Short Papers), pages 1065–1072, Online. Association for Computational Linguistics.

Zihan Liu, Genta Indra Winata, and Pascale Fung. 2021. Continual mixed-language pre-training for extremely low-resource neural machine translation. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 2706–2718, Online. Association for Computational Linguistics.

Tyler Lu, David Pal, and Martin Pal. 2010. Contextual multi-armed bandits. In Proceedings of the Thirteenth International Conference on Artificial Intelligence and Statistics, volume 9 of Proceedings of Machine Learning Research, pages 485–492, Chia Laguna Resort, Sardinia, Italy. PMLR.

Sreyashi Nag, Mihir Kale, Varun Lakshminarasimhan, and Swapnil Singhavi. 2020. Incorporating bilingual dictionaries for low resource semi-supervised neural machine translation. Preprint, arXiv:2004.02071.

Khanh Nguyen, Hal Daumé III, and Jordan Boyd-Graber. 2017. Reinforcement learning for bandit neural machine translation with simulated human feedback. Preprint, arXiv:1707.07402.

Aleksander Obuchowski, Barbara Klaudel, Piotr Frąckowski, Sebastian Krajna, Wasyl Badyra, Michał Czubenko, and Zdzisław Kowalczuk. 2024. Target-free domain adaptation through cross-adaptation (student abstract). Proceedings of the AAAI Conference on Artificial Intelligence, 38(21):23602–23603.

Jianhui Pang, Fanghua Ye, Longyue Wang, Dian Yu, Derek F. Wong, Shuming Shi, and Zhaopeng Tu. 2024. Salute the classic: Revisiting challenges of machine translation in the age of large language models. Preprint, arXiv:2401.08350.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting on Association for Computational Linguistics, ACL '02, page 311–318, USA. Association for Computational Linguistics.

Wei Peng, Chongxuan Huang, Tianhao Li, Yun Chen, and Qun Liu. 2020. Dictionary-based data augmentation for cross-domain neural machine translation. Preprint, arXiv:2004.02577.

MinhQuang Pham, Josep Crego, François Yvon, and Jean Senellart. 2019. Generic and specialized word embeddings for multi-domain machine translation. In Proceedings of the 16th International Conference on Spoken Language Translation, Hong Kong. Association for Computational Linguistics.

Alberto Poncelas, Gideon Maillette de Buy Wenniger, and Andy Way. 2019. Adaptation of machine translation models with back-translated data using transductive data selection methods. Preprint, arXiv:1906.07808.

Matt Post. 2018. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 186–191, Brussels, Belgium. Association for Computational Linguistics.

Kritarth Prasad, Mohammadi Zaki, Pratik Singh, and Pankaj Wasnik. 2025. Faster machine translation ensembling with reinforcement learning and competitive correction. Preprint, arXiv:2501.15219.

Surangika Ranathunga, En-Shiun Annie Lee, Marjana Prifti Skenduli, Ravi Shekhar, Mehreen Alam, and Rishemjit Kaur. 2023. Neural machine translation for low-resource languages: A survey. ACM Comput. Surv., 55(11).

Mathieu Ravaut, Shafiq Joty, and Nancy F. Chen. 2023. Summareranker: A multi-task mixture-of-experts reranking framework for abstractive summarization. Preprint, arXiv:2203.06569.

Ricardo et al. Rei. 2022. CometKiwi: IST-unbabel 2022 submission for the quality estimation shared task. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 634–645, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Julian Salazar, Davis Liang, Toan Q. Nguyen, and Katrin Kirchhoff. 2020. Masked language model scoring. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 2699–2712, Online. Association for Computational Linguistics.

Danielle Saunders. 2022a. Domain adaptation and multi-domain adaptation for neural machine translation: A survey. Preprint, arXiv:2104.06951.

Danielle Saunders. 2022b. Domain adaptation and multi-domain adaptation for neural machine translation: A survey. Preprint, arXiv:2104.06951.

Aditya Siddhant, Ankur Bapna, Orhan Firat, Yuan Cao, Mia Xu Chen, Isaac Caswell, and Xavier Garcia. 2022. Towards the next 1000 languages in multilingual machine translation: Exploring the synergy between supervised and self-supervised learning. Preprint, arXiv:2201.03110.

Nícollas Silva, Heitor Werneck, Thiago Silva, Adriano C.M. Pereira, and Leonardo Rocha. 2022. Multi-armed bandits in recommendation systems: A survey of the state-of-the-art and future directions. Expert Systems with Applications, 197:116669.

Emmanouil Stergiadis, Satendra Kumar, Fedor Kovalev, and Pavel Levin. 2021. Multi-domain adaptation in neural machine translation through multidimensional tagging. In Proceedings of Machine Translation Summit XVIII: Users and Providers Track, pages 396–420, Virtual. Association for Machine Translation in the Americas.

NLLB Team. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Aaron Grattafiori et al. 2024a. The llama 3 herd of models. Preprint, arXiv:2407.21783.

Gemma Team et al. 2024b. Gemma 2: Improving open language models at a practical size. Preprint, arXiv:2408.00118.

Brian Thompson, Jeremy Gwinnup, Huda Khayrallah, Kevin Duh, and Philipp Koehn. 2019. Overcoming catastrophic forgetting during domain adaptation of neural machine translation. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 2062–2068, Minneapolis, Minnesota. Association for Computational Linguistics.

William R Thompson. 1933. On the likelihood that one unknown probability exceeds another in view of the evidence of two samples. Biometrika, 25(3-4):285–294.

Vaibhav Vaibhav, Sumeet Singh, Craig Stewart, and Graham Neubig. 2019. Improving robustness of machine translation with synthetic noise. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 1916–1920, Minneapolis, Minnesota. Association for Computational Linguistics.

Pan Xu, Zheng Wen, Handong Zhao, and Quanquan Gu. 2020. Neural contextual bandits with deep representation and shallow exploration. CoRR, abs/2012.01780.

Hongxiao Zhang, Hui Huang, Jiale Gao, Yufeng Chen, Jinan Xu, and Jian Liu. 2022. Iterative constrained back-translation for unsupervised domain adaptation of machine translation. In Proceedings of the 29th International Conference on Computational Linguistics, pages 5054–5065, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Li Zhou. 2016. A survey on contextual multi-armed bandits. Preprint, arXiv:1508.03326.

Ahmet Üstün, Viraat Aryabumi, Zheng-Xin Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, Freddie Vargus, Phil Blunsom, Shayne Longpre, Niklas Muennighoff, Marzieh Fadaee, Julia Kreutzer, and Sara Hooker. 2024. Aya model: An instruction finetuned open-access multilingual language model. Preprint, arXiv:2402.07827.
