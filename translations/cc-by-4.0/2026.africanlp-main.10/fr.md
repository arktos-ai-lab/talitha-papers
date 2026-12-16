> Machine translation (fr) of "The Token Tax: Systematic Bias in Multilingual Tokenization" by Jessica M. Lundin, Ada Zhang, Nihal Karim, Hamza Louzan, Guohao Wei, David Ifeoluwa Adelani, Cody Carroll, https://aclanthology.org/2026.africanlp-main.10/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## L'Impôt sur les Tokens : Biais Systématique dans la Tokenisation Multilingue

Jessica M. Lundin, Ada Zhang, Nihal Karim, Hamza Louzan, Guohao Wei, David Ifeoluwa Adelani, Cody Carroll

**Affiliations**  
Jessica M. Lundin1, Ada Zhang2, Nihal Karim2, Hamza Louzan2,  
Victor Wei2, David Ifeoluwa Adelani3, Cody Carroll2,4  
1Institute for Disease Modeling, Gates Foundation,  
2Data Institute, University of San Francisco,  
3Mila - Quebec AI Institute, McGill University, and Canada CIFAR AI Chair,  
4Department of Mathematics and Statistics, University of San Francisco  
Correspondence: 

## Résumé

L'inefficacité de la tokenisation est associée à des désavantages structurels pour les langues morphologiquement complexes et peu dotées en ressources, augmentant les ressources de calcul et réduisant la précision. Nous évaluons 10 grands modèles linguistiques (LLM) sur AfriMMLU (5 sujets; 16 langues africaines) et montrons que la fertilité des jetons prédit de manière fiable la précision. Une fertilité plus élevée prédit systématiquement une exactitude plus faible pour tous les modèles et sujets. Nous constatons en outre que les modèles de raisonnement (par exemple, DeepSeek, o1) surpassent systématiquement leurs homologues non raisonnants, tant pour les langues bien dotées en ressources que pour les langues peu dotées en ressources, dans le cadre du jeu de données AfriMMLU, réduisant ainsi les écarts d'exactitude observés dans les générations précédentes. Sur le plan économique, un doublement des tokens entraîne un quadruplement du coût et du temps d'entraînement, soulignant la « taxe des tokens » à laquelle sont confrontées de nombreuses langues. Ces résultats motivent une tokenisation morphologiquement consciente, une tarification équitable et des benchmarks multilingues pour un traitement équitable du langage naturel (NLP).

## 1 Introduction

La tokenisation constitue la couche fondamentale des systèmes de TALN modernes, mais elle est associée à des inégalités systématiques qui affectent de manière disproportionnée les langues morphologiquement complexes et à faibles ressources. Les travaux antérieurs établissent de manière décisive la tokenisation comme une source d'inégalité computationnelle et économique (Ahia et al., 2023), avec des impacts quantifiés allant des comptages de jetons gonflés à une dégradation substantielle de la performance en points BLEU (Petrov et al., 2023 ; Ali et al., 2024). Comme l'attention des transformeurs évolue de manière quadratique avec la longueur de la séquence, même des augmentations modestes des comptages de jetons peuvent augmenter de manière significative les exigences de calcul et réduire la capacité de contexte effective (Keles et al., 2022). En conséquence, les langues morphologiquement complexes avec des valeurs de fertilité élevées souffrent d'inconvénients composés qui sont difficiles à surmonter pleinement dans les architectures de transformateur largement déployées (Sreedhar et al., 2023). Des travaux récents sur les stratégies de tokenisation adaptatives et flexibles (par exemple, MAGNET ; FlexiTokens) suggèrent des directions prometteuses pour atténuer ces inefficacités, mais ces approches ne sont pas encore standard dans l'entraînement à grande échelle des LLM multilingues et restent principalement non évaluées sur les langues africaines peu dotées (Ahia et al., 2024 ; Owodunni et al., 2025).

Ces disparités affectent particulièrement les langues riches morphologiquement, où la morphologie agglutinante et fusionnelle conduit à une inefficacité systématique de la tokenisation. Les disparités techniques se traduisent directement par une exclusion économique à travers ce que nous appelons la « taxe des tokens », des coûts d'entraînement et d'inférence prohibitifs mesurés en dollars et en tonnes de CO<sub>2</sub>, et une sous-représentation systématique dans les capacités des modèles qui affecte des milliards de locuteurs dans le monde.

Un coût raisonnable pour entraîner un petit-moyen modèle ou un grand modèle de pointe est facilement de 1 million de dollars (1 mois) à 100 millions de dollars (environ 3 mois) avec principalement des jetons en anglais (voir l'Appendice C pour la dérivation des estimations à partir des exigences publiquement rapportées en petaFLOP-jour et des prix standard des calculs cloud). Si nous entraînons plutôt sur une langue avec 2× ou 5× plus de tokens pour le même contenu, les coûts de calcul quadratiques O(n2 ) du transformeur entraînent une augmentation de 4× ou 25× de la consommation d'énergie, du coût en dollars, du temps d'entraînement et des émissions de CO<sub>2</sub> par rapport à l'anglais. Dans cet exemple, le coût devient $4-25M (4 mois-2 ans) ou $400M-2.5B (1-6 ans), respectivement.

Nos contributions sont les suivantes :

Nous étendons l'analyse antérieure de la fertilité et de l'exactitude à 10 modèles et 16 langues, confirmant la fertilité comme un prédicteur fiable de l'exactitude des MCQA.

Nous réalisons la première comparaison à grande échelle des effets de la tokenisation pour les LLMs de raisonnement par rapport aux LLMs non de raisonnement sur AfriMMLU, montrant que les capacités de raisonnement réduisent considérablement, mais n'éliminent pas, le biais de tokenisation.

Nous quantifions l'impact économique de l'inefficacité de la tokenisation, démontrant comment la « taxe des tokens » crée des obstacles au développement du TAL multilingue.

Nous publions des ensembles de données publics contenant: (i) résultats du modèle du banc d'essai AfriMMLU incluant les modèles de raisonnement, (ii) métriques complètes de tokenisation.

## 2 Travaux connexes

L'impact de la tokenisation sur la performance des modèles multilingues a reçu une attention croissante. Petrov et al. (2023) ont démontré que les tokeniseurs désavantagent les langues autres que l'anglais, la longueur du texte dépassant 15 fois pour certaines paires de langues. Rust et al. (2021) ont montré que la qualité du tokeniseur a un impact significatif sur les performances en aval, constatant que les langues morphologiquement complexes souffrent à la fois de sous-représentation du vocabulaire et de stratégies de segmentation sous-optimales. Ali et al. (2024) ont mené des expériences d'ablation approfondies montrant que le choix du tokeniseur peut impacter les performances en aval et augmenter les coûts d'entraînement de 68 %. Leur analyse concerne les langues européennes qui ont des distributions de fécondité différentes de celles des langues africaines, objet de ce travail.

Joshi et al. (2020) ont classé les langues en six niveaux de ressources, montrant que 88% des langues du monde tombent dans la catégorie la plus basse. Ces inégalités systémiques corrèlent fortement avec l'efficacité de la tokenisation, suggérant que l'amélioration de la tokenisation pourrait substantiellement améliorer l'équité des technologies linguistiques.

Des benchmarks récents ont commencé à combler l'écart d'évaluation pour les langues africaines (Adelani et al., 2025; Singh et al., 2025; Alhanai et al., 2024; Adebara et al., 2025; Beyene et al., 2025; Team et al., 2022). Bien que ces benchmarks évaluent divers aspects de la performance multilingue, des questions de connaissances culturellement pertinentes aux tâches de parole, ils se concentrent principalement sur la documentation des écarts de performance sans analyser systématiquement les disparités de tokenisation sous-jacentes. Notre travail complète ces efforts en reliant explicitement l'efficacité de la tokenisation à la dégradation des performances, révélant qu'une grande partie de l'écart de performance observé peut être attribuée à un biais de tokenisation systématique plutôt qu'à des limitations de capacité du modèle.

Bien que la complexité computationnelle des transformeurs soit bien établie (Vaswani et al., 2017), les implications économiques de l'inefficacité de la tokenisation restent peu explorées. Notre travail comble cette lacune en quantifiant à la fois la dégradation des performances et les coûts financiers, démontrant comment les choix techniques créent des obstacles économiques au développement équitable du TALN.

## 3 Configuration expérimentale

## 3.1 Ensemble de données et langues

AfriMMLU (Adelani et al., 2025) comprend 9 000 questions à choix multiples dans 5 matières: mathématiques élémentaires, faits mondiaux, géographie du secondaire, macroéconomie du secondaire et droit international. Le benchmark couvre 16 langues africaines issues de plusieurs familles linguistiques, dont le Niger-Congo (par exemple, le swahili, le yoruba, le zoulou), l'Afro-Asiatique (par exemple, l'amharique, le haoussa) et le Nilo-Saharien, offrant ainsi une diversité typologique substantielle. Chaque matière contient entre 1 500 et 2 000 questions, traduites professionnellement par des locuteurs natifs avec vérification de la qualité.

## 3.2 Sélection du modèle

Nous évaluons 10 modèles couvrant trois catégories pour permettre une comparaison, y compris les LLMs généraux (Llama 3.1 405B, Gemini 1.5 Pro, Claude Sonnet 3.5, DeepSeek V3, GPT-4o, Qwen 2.5 32B) et ceux axés sur le multilingue (Aya 23 35B, Pixtral 12B). Nous incluons également des modèles de raisonnement (DeepSeek R1, OpenAI o1) pour tester si des capacités de raisonnement améliorées atténuent la baisse de performance liée à la tokenisation. Si les modèles de raisonnement montrent des écarts réduits malgré une inefficacité similaire de tokenisation, cela suggérerait que les avancées architecturales peuvent partiellement atténuer les limitations des tokenizers.

## 3.3 Mesures et Analyse

Notre métrique principale est la Fertilité (F = T / W), le nombre moyen de jetons par mot, quantifiant l'efficacité de la tokenisation. Une fertilité inférieure indique une tokenisation plus efficace pour une langue donnée. Notre analyse inclut également la précision en zéro-shot des tâches MCQA en utilisant le modèle de prompt détaillé dans l'Appendice.

Les écarts de performance sont calculés comme la différence entre la précision en anglais et en français et la précision moyenne sur les 16 langues africaines pour chaque combinaison modèle-sujet. L'anglais et le français fournissent ici des lignes de base proches de l'efficacité optimale de la tokenisation. La ligne de base "aléatoire" de 25% représente la probabilité de deviner une réponse correcte par hasard pour les questions à choix multiples avec 4 options.

## 3.4 Méthodologie statistique

Le pipeline pour l'analyse est le suivant :

p03-01.png

Nous effectuons une analyse de régression linéaire pour chaque combinaison modèle-sujet, en traitant la fertilité comme prédicteur et la précision comme variable de résultat. Pour chaque régression, nous rapportons l'ordonnée à l'origine, la pente (effet de la fertilité sur l'exactitude), l'erreur standard, la statistique t et la valeur p. Nous calculons les coefficients de corrélation de Pearson (ρ) pour quantifier la force et la direction de la relation linéaire, et les coefficients de détermination (R2) pour mesurer la proportion de variance de l'exactitude expliquée par la fertilité. Les valeurs de R2 ajustées corrigent la taille de l'échantillon et le nombre de prédicteurs. La signification statistique est évaluée à p < 0,05 avec la correction du taux de fausse découverte (FDR) de Benjamini-Hochberg pour tenir compte des comparaisons multiples sur 50 paires modèle-sujet. Nous considérons R2 ≥ 0,25 comme des effets importants et |ρ| ≥ 0,50 comme des corrélations fortes suivant les conventions standard.

## 4 Résultats

## 4.1 Écarts de performance entre les langues

La figure 1 montre des disparités de performance substantielles entre les langues. Les langues africaines suivent l’anglais de 30 points de pourcentage et le français de 24 points de pourcentage en moyenne dans les résultats du modèle. Cet écart varie selon les disciplines, avec la Géographie et l'Économie présentant les plus grandes disparités, tandis que les Mathématiques Élémentaires et les Faits Mondiaux affichent des écarts relativement plus faibles.

Les modèles de raisonnement DeepSeek R1 et o1 réduisent les écarts de performance entre les sujets. Ces modèles surpassent leurs homologues non-raisonnants tout en maintenant de fortes performances en anglais, ce qui suggère que des capacités de raisonnement améliorées offrent des avantages particuliers pour les contextes à faibles ressources.

## 4.2 Tokenisation comme prédicteur de performance

La figure 2 démontre la forte relation négative entre la fertilité et l'exactitude pour Llama 3.1 405B comme modèle d'exemple (les résultats pour tous les modèles sont affichés à la figure 3). Sur l’ensemble des 10 modèles et des cinq sujets, une fertilité plus élevée prédit systématiquement une précision plus faible. Les analyses de régression quantifient cette relation avec des pentes allant de -0,08 à -0,18, ce qui signifie que chaque token supplémentaire par mot réduit l'exactitude de 8 à 18 points de pourcentage en moyenne.

Nous notons que la fertilité n'est pas indépendante du niveau de ressources linguistiques, c'est-à-dire que les langues sous-représentées dans les corpus d'entraînement ont tendance à avoir une fertilité plus élevée en raison de moins de fusions de sous-mots pendant l'entraînement du tokenizer. La relation observée entre fertilité et exactitude reflète probablement à la fois les effets directs de la tokenisation et les effets indirects médiés par la disponibilité des données d'entraînement.

Le tableau 1 présente des résultats de régression détaillés. Plusieurs effets sont à la fois importants et statistiquement significatifs après correction de FDR, notamment Llama-3.1-405B sur Microéconomie (pente = -0,185, p = 0,002) et Qwen-2.5-32B sur Géographie (pente = -0,155, p = 0,006). Entre 20 et 50 % de la variance de l'exactitude est expliquée par la variation de la fécondité, avec des effets particulièrement forts dans les sujets techniques nécessitant une terminologie précise.

## 5 Analyse

## 5.1 Impact économique de l'inflation des tokens

Les inefficacités de tokenisation documentées ci-dessus se traduisent directement par des obstacles économiques. Comme l'entraînement des transformeurs évolue de manière quadratique avec la longueur de la séquence, une augmentation de 2× de la fertilité produit une augmentation de 4× du temps et du coût d'entraînement. Le tableau 2 quantifie ces impacts pour la famille de modèles Llama.

Les coûts d'inférence montrent des tendances similaires. La génération de 1 million de jetons équivalents en anglais coûte 5 à 20 dollars avec GPT-4o, mais 10 à 40 dollars pour une langue avec une fertilité en jetons deux fois plus élevée. La latence double en conséquence, créant une dégradation de l'expérience utilisateur parallèlement à l'inflation des coûts.

p04-01.png

Figure 1 : La performance de référence montre l'exactitude de l'anglais (a) et du français (b) (en points de pourcentage). L'exactitude moyenne dans les 16 langues africaines est indiquée dans les graphiques intermédiaires des (a) et (b). Les graphiques inférieurs des (a) et (b) montrent les écarts de performance entre les langues africaines et les langues à ressources plus élevées, bien que les modèles axés sur le raisonnement réduisent cet écart. (a) Agrégation de l'exactitude (anglais) (b) Agrégation de l'exactitude (français)

p04-02.png

Figure 2 : Fertilité et exactitude pour Llama 3.1 405B selon les sujets. De fortes corrélations négatives (ρ) démontrent une dégradation systématique des performances avec l'inefficacité de la tokenisation. La fertilité n'est pas indépendante de la représentation des données d'entraînement ; la fertilité capture l'inefficacité de la tokenisation qui covarie avec les performances, mais n'isole pas les effets causaux indépendamment de la disponibilité ou de la qualité des données de pré-entraînement.

p05-01.png

Tableau 1 : Fertilité et Exactitude par Modèle et Sujet. Résultats de modèles linéaires régressant l'exactitude sur la fertilité à travers 16 langues pour chaque combinaison modèle-sujet. Le tableau rapporte les ordonnées à l'origine, les pentes (les valeurs négatives indiquent qu'une fertilité plus élevée est corrélée avec une exactitude plus faible), les erreurs types, les statistiques t et les valeurs p pour chaque régression. Les coefficients de corrélation de Pearson (ρ) quantifient la force de la relation linéaire. Les valeurs R2 montrent la proportion de variance de l'exactitude expliquée par la fertilité, et les valeurs R2 ajustées tiennent compte de la taille de l'échantillon. Les valeurs p en gras indiquent une signification statistique (p < 0,05). Les astérisques (*) indiquent des résultats qui restent significatifs après la correction FDR de Benjamini-Hochberg (FDR < 0,05). Les valeurs ρ en gras indiquent des corrélations fortes (|ρ| ≥ 0,50), et les valeurs R2 en gras indiquent des effets importants (R2 ≥ 0,25). Les régressions pour o1 ne sont pas incluses car OpenAI n'a pas publié de détails sur le tokeniseur pour ce modèle.

Ces projections de coûts supposent des objectifs d'entraînement équivalents dans toutes les langues. En pratique, la relation entre la fertilité et le coût interagit avec la disponibilité des données : les langues à haute fertilité manquent de données d'entraînement pour réaliser les coûts d'entraînement théoriques, ce qui constitue une barrière supplémentaire et aggravante au développement.

## 5.2 Facteurs linguistiques influant sur la fertilité

Les disparités de fertilité corrèlent fortement avec la typologie morphologique. Les langues agglutinantes de notre jeu de données (swahili : F = 2,8, zoulou : F = 2,6) présentent systématiquement une fertilité plus élevée que les langues plus analytiques. Les langues fusionnelles comme l'amharique occupent des positions intermédiaires. Ce schéma suggère que les tokeniseurs actuels basés sur BPE, principalement entraînés sur des textes en anglais et en langues européennes, échouent systématiquement à capturer les processus morphologiques. Les schémas d'affixation qui constitueraient des unités sémantiques uniques sont divisés entre les tokens, fragmentant le sens et augmentant la longueur de la séquence.

Par exemple, les formes verbales swahilies qui encodent le sujet, le temps, l'objet et le mode dans un seul mot sont souvent divisées en plusieurs tokens, tandis que les constructions anglaises équivalentes utilisant des verbes auxiliaires et des pronoms peuvent utiliser moins de tokens bien qu'elles contiennent plus de mots. Ce désaccord fondamental entre les données d'entraînement du tokeniseur et la morphologie de la langue cible entraîne les inefficacités observées.

## 6 Conclusion

Cette étude démontre que l'inefficacité de la tokenisation prédit des désavantages systématiques pour les langues morphologiquement complexes. Sur 10 grands modèles de langage et 16 langues africaines, la fertilité explique jusqu'à 50 % de la variance de l'exactitude du modèle. Dans les cas les plus forts, chaque token supplémentaire par mot est associé à des baisses d'exactitude allant jusqu'à 18 points de pourcentage.

Alors que les modèles de raisonnement comme DeepSeek et o1 réduisent les écarts d'exactitude - améliorant les performances des langues africaines de 8 à 12 points en moyenne - des disparités substantielles persistent. Les implications économiques sont graves : doubler la fertilité quadruple les coûts d'entraînement, créant une « taxe de token » qui transforme la diversité linguistique en passif computationnel.

Remédier à ces inégalités nécessite une intervention coordonnée : des avancées techniques en tokenisation sensible à la morphologie, des réformes économiques des structures de tarification, et une infrastructure d'évaluation multilingue élargie. Sans de tels efforts, des milliards de locuteurs resteront exclus des avantages de la technologie des langues, perpétuant les fractures numériques le long des lignes linguistiques.

## 7 Limites

Notre analyse établit une corrélation entre la fertilité et l'exactitude, mais ne peut établir la causalité. La fertilité des tokens corrèle avec la disponibilité des données d'entraînement, où les langues ayant moins de représentation dans les corpus de pré-entraînement reçoivent moins de fusions de sous-mots pendant l'entraînement du tokeniseur, et ont par conséquent une fertilité plus élevée. La dégradation des performances observée peut refléter une inefficacité du tokeniseur, des données insuffisantes, ou un effet combiné. De plus, bien que nous rapportions les performances globales de ces modèles lorsque cela est possible, les analyses de fertilité à grain fin ne peuvent pas être effectuées sans transparence du tokeniseur.

En ce qui concerne l'accès aux composants du modèle, nous n'avons pas pu analyser le tokeniseur de modèle o1 d'OpenAI, car les détails de mise en œuvre restent exclusifs, ce qui limite notre capacité à caractériser pleinement les stratégies de tokenisation des modèles de raisonnement. Notre analyse se concentre sur les langues africaines, ce qui limite la généralisation aux autres familles linguistiques. Il est possible que des modèles similaires soient présents pour des langues morphologiquement complexes et à faibles ressources, mais cela n'a pas été testé. Bien que nous analysions 16 langues africaines, cela représente moins de 1 % des 2 000+ langues d'Afrique. Nos résultats peuvent ne pas se généraliser aux langues ayant des propriétés morphologiques différentes ou des scripts non latins. Nous évaluons uniquement les réponses aux questions à choix multiples, les tâches MCQA. Les modèles de dégradation des performances peuvent différer pour les tâches génératives où l'inflation des jetons affecte à la fois l'entrée et la sortie, ce qui pourrait aggraver les effets que nous observons, mais cela reste une spéculation. Nos calculs de coûts utilisent les prix disponibles publiquement et peuvent ne pas refléter les tarifs négociés ou les améliorations futures du matériel. Nous nous concentrons sur les coûts computationnels directs sans quantifier les impacts environnementaux plus larges.

En quantifiant les écarts de performance, nous risquons de renforcer les perceptions selon lesquelles certaines langues sont moins importantes pour les applications de traitement automatique du langage naturel. Nous soulignons que ces disparités reflètent les limitations technologiques, et non les propriétés intrinsèques des langues. Documenter la « taxe des tokens » pourrait décourager l'investissement dans les technologies pour les langues peu dotées si les parties prenantes se concentrent uniquement sur les coûts plutôt que sur l'équité. Ce document vise à motiver des solutions. Pour atténuer ces risques, nous suggérons de développer des normes de tokenisation inclusives par la participation communautaire; de plaider pour des ressources de calcul subventionnées pour la recherche sur les langues peu dotées en ressources; et de créer des métriques d'évaluation qui pénalisent explicitement l'inefficacité de la tokenisation.

## Références

Ife Adebara, Hawau Olamide Toyin, Nahom Tesfu Ghebremichael, AbdelRahim A. Elmadany, and Muhammad Abdul-Mageed. 2025. Where are we? evaluating LLM performance on African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 32704-32731, Vienna, Austria. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732-2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Orevaoghene Ahia, Sachin Kumar, Hila Gonen, Valentin Hofmann, Tomasz Limisiewicz, Yulia Tsvetkov, and Noah A Smith. 2024. Magnet: Improving the multilingual fairness of language models with adaptive gradient-based tokenization. Advances in Neural Information Processing Systems, 37:47790-47814.

Orevaoghene Ahia, Sachin Kumar, Hila Gonen, Jungo Kasai, David Mortensen, Noah Smith, and Yulia Tsvetkov. 2023. Do all languages cost the same? tokenization in the era of commercial language models. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 9904-9923, Singapore. Association for Computational Linguistics.

Tuka Alhanai, Adam Kasumovic, Mohammad Ghassemi, Aven Zitzelberger, Jessica Lundin, and Guillaume Chabot-Couture. 2024. Bridging the gap: Enhancing llm performance for low-resource african languages with new benchmarks, fine-tuning, and cultural adjustments. Preprint, arXiv:2412.12417.

Mehdi Ali, Michael Fromm, Klaudia Thellmann, Richard Rutmann, Max Lübbering, Johannes Leveling, Katrin Klug, Jan Ebert, Niclas Doll, Jasper Buschhoff, Charvi Jain, Alexander Weber, Lena Jurkschat, Hammam Abdelwahab, Chelsea John, Pedro Ortiz Suarez, Malte Ostendorff, Samuel Weinbach, Rafet Sifa, and 2 others. 2024. Tokenizer choice for LLM training: Negligible or crucial? In Findings of the Association for Computational Linguistics: NAACL 2024, pages 3907-3924, Mexico City, Mexico. Association for Computational Linguistics.

Luel Hagos Beyene, Vivek Verma, Min Ma, Jesujoba O. Alabi, Fabian David Schmidt, Joyce NakatumbaNabende, and David Ifeoluwa Adelani. 2025. msteb: Massively multilingual evaluation of llms on speech and text tasks. Preprint, arXiv:2506.08400.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics.

Feyza Duman Keles, Pruthuvi Mahesakya Wijewardena, and Chinmay Hegde. 2022. On the computational complexity of self-attention. Preprint, arXiv:2209.04881.

Abraham Toluwase Owodunni, Orevaoghene Ahia, and Sachin Kumar. 2025. Flexitokens: Flexible tokenization for evolving language models. arXiv preprint arXiv:2507.12720.

Aleksandar Petrov, Emanuele La Malfa, Philip H. S. Torr, and Adel Bibi. 2023. Language model tokenizers introduce unfairness between languages. Preprint, arXiv:2305.15425.

Phillip Rust, Jonas Pfeiffer, Ivan Vulić, Sebastian Ruder, and Iryna Gurevych. 2021. How good is your tokenizer? on the monolingual performance of multilingual language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 3118-3135, Online. Association for Computational Linguistics.

Shivalika Singh, Angelika Romanou, Clémentine Fourrier, David I. Adelani, Jian Gang Ngui, Daniel Vila-Suero, Peerat Limkonchotiwat, Kelly Marchisio, Wei Qi Leong, Yosephine Susanto, Raymond Ng, Shayne Longpre, Wei-Yin Ko, Sebastian Ruder, Madeline Smith, Antoine Bosselut, Alice Oh, Andre F. T. Martins, Leshem Choshen, and 5 others. 2025. Global mmlu: Understanding and addressing cultural and linguistic biases in multilingual evaluation. Preprint, arXiv:2412.03304.

Makesh Narsimhan Sreedhar, Xiangpeng Wan, Yu Cheng, and Junjie Hu. 2023. Local byte fusion for neural machine translation. Preprint, arXiv:2205.11490.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. Preprint, arXiv:1706.03762.

## Annexe

## A Résultats de régression par sujet

Le Tableau 1 et la Figure 3 présentent les résultats des régressions de l'exactitude sur la fertilité pour les 10 modèles sur 5 sujets.

## B Fertilité

La fertilité mesure le nombre moyen de tokens requis pour représenter un mot dans un corpus :

p08-01.png

pour T et W les nombres de tokens et de mots. Un F plus élevé augmente la longueur des séquences, affectant la capacité d'un modèle à apprendre les dépendances à long terme et les coûts de calcul (Ali et al., 2024).

## C Inférence

## C.1 Comparaison des coûts d'entraînement et d'inférence : anglais vs. langue X

Ceci est un exercice de réflexion sur les coûts d'entraînement et d'inférence pour les LLMs appliqués à l'anglais et à la langue X. L'analyse suppose la même architecture de modèle et le même tokeniseur à travers les langues, les différences de coûts étant dues aux inefficacités de tokenisation et à l'échelle d'entraînement quadratique O(n2) (Vaswani et al., 2017) des modèles de transformeur.

Nous supposons que la langue X a une augmentation fixe de 2× du nombre de tokens selon les tokeniseurs (bien qu'il existe des variations non incluses ici). Nous supposons que l'anglais a 1 000 000 de jetons (valeur de référence) et la langue X : environ 2 000 000 de jetons pour un contenu équivalent. Il y a une augmentation de 22 = 4x du coût d'entraînement.

En plus du coût, l'inflation des tokens impacte le temps. Les modèles Transformer évoluent de manière quadratique avec la longueur de la séquence. Avec une augmentation de 2× du nombre de tokens, la langue X nécessite 4× plus de calcul. Cela signifie qu'un entraînement qui prend 90 jours pour l'anglais prendrait environ 360 jours pour la langue X sur le même matériel. Pour le temps d'inférence, le décodage évolue approximativement de manière linéaire avec le nombre de tokens. Une complétion de requête qui prend 2 secondes en anglais peut prendre environ 4 secondes en langue X.

Ces multiplicateurs s'appliquent que les jetons supplémentaires apparaissent dans l'entrée (invite) ou la sortie (complétion), et ils exacerbent les disparités de coûts pour les langues sous-dotées.

En utilisant les chiffres petaFLOP-jour publiés et en supposant un coût de calcul de 240 $ par petaFLOP-jour, le tableau 3 affiche des estimations d'ordre de grandeur du calcul et du coût pour l'entraînement, tandis que le tableau 4 affiche des estimations d'ordre de grandeur pour l'inférence.

## C.2 Invite

p08-02.png

## D Reproductibilité : code et données

Les sorties brutes des LLM, les tokens, les mesures de fertilité et de parité pour chaque modèle, ainsi que les scripts pour reproduire notre analyse sont disponibles à l'adresse :

p09-01.png

Tableau 2 : Les coûts d'entraînement évoluent de manière quadratique avec la fertilité

p09-02.png

Tableau 3 : Estimation des coûts de calcul et d'entraînement pour les modèles LLaMA (dollars É.-U.).

p09-03.png

Tableau 4 : Coût d'inférence par 1M de tokens équivalents en anglais (USD) incluant les modèles de raisonnement. Les coûts sont indiqués pour l'entrée/sortie.

https://github.com/jessicalundin/multilingual_token_tax.

p10-01.png

Figure 3 : Compromis entre fertilité et exactitude pour les 10 modèles à travers cinq sujets MMLU. Notez que ces associations sont corrélationnelles : la fertilité capture l'inefficacité de la tokenisation qui covarie avec la performance, mais n'isole pas les effets causaux indépendamment de la disponibilité ou de la qualité des données de pré-entraînement.
