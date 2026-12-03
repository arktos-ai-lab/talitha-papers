> Machine translation (fr) of "Adapting to the Low-Resource Double-Bind: Investigating Low-Compute Methods on Low-Resource African Languages" by Colin Leong, Herumb Shandilya, Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Joel Mathew, Abdul-Hakeem Omotayo, Oreen Yousuf, Zainab Akinjobi, Chris Chinenye Emezue, Shamsudeen Muhammad, Steven Kolawole, Younwoo Choi, Tosin Adewumi, https://arxiv.org/abs/2303.16985, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## S'ADAPTER À LA DOUBLE CONTRAINTE DES FAIBLES RESSOURCES : ÉTUDE DES MÉTHODES À FAIBLE CALCUL SUR LES LANGUES AFRICAINES PEU DOTÉES

Colin Leong, Herumb Shandilya, Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Joel Mathew, Abdul-Hakeem Omotayo, Oreen Yousuf, Zainab Akinjobi, Chris Chinenye Emezue, Shamsudeen Muhammad, Steven Kolawole, Younwoo Choi, Tosin Adewumi

**Affiliations**  
∀*, Colin Leong1, Herumb Shandilya∗, Bonaventure F. P. Dossou 2,3,4,14, Atnafu Lambebo Tonja5,  
Joel Mathew6, Abdul-Hakeem Omotayo 7, Oreen Yousuf∗, Zainab Akinjobi 8,  
Chris Chinenye Emezue 9,14, Shamsudeen Muhammad 10, Steven Kolawole 11,  
Younwoo Choi 12, Tosin Adewumi13  
∗Masakhane NLP, 1University of Dayton, 2Center for Intelligent Machines, McGill University, 3Mila Quebec AI Institute,  
4Lelapa AI, 5Instituto Polit´ecnico Nacional, 6USC Information Sciences Institute, 7University of California, Davis  
8New Mexico State University,9 Technical University of Munich, 10University of Porto, 11ML Collective,  
12University of Toronto, 13ML Group, Lule˚a University of Technology,14Lanfrica.

## RÉSUMÉ

De nombreuses tâches de traitement automatique des langues (TAL) utilisent des modèles de langage massivement pré-entraînés, qui sont coûteux en calcul. Cependant, l’accès à des ressources informatiques élevées ajouté à la question de la rareté des données des langues africaines constitue une véritable barrière aux expérimentations de recherche sur ces langues. Dans ce travail, nous explorons l'applicabilité des approches à faible coût de calcul, telles que les adaptateurs de langage, dans le contexte de cette double contrainte des faibles ressources. Nous avons l'intention de répondre à la question suivante: les adaptateurs de langue permettent-ils à ceux qui sont doublement liés par les données et le calcul de construire pratiquement des modèles utiles? Grâce à des expériences d'ajustement fin sur des langues africaines, nous évaluons leur efficacité en tant qu'approches rentables pour le TAL africain à faibles ressources. En utilisant uniquement des ressources de calcul gratuites, nos résultats montrent que les adaptateurs de langage atteignent des performances comparables à celles des modèles de langage pré-entraînés massifs qui sont lourds en ressources de calcul. Cela ouvre la porte à d'autres expérimentations et explorations sur la pleine étendue des capacités des adaptateurs de langage.

## 1 INTRODUCTION ET MOTIVATION : S'ADAPTER AU PROBLÈME DE LA DOUBLE CONTRAINTE DES FAIBLES RESSOURCES

Ahia et al. (2021) ont forgé le terme low-resource double-bind pour décrire la co-occurrence de limitations de données et de contraintes de ressources informatiques. Surtout dans le contexte africain, cette double limitation survient souvent car la plupart des gens n'ont pas accès à des ressources informatiques comme les GPUs et les TPUs pour construire différents projets de recherche qui nécessitent de plus en plus de ressources computationnelles. L'autre limite est la disponibilité des jeux de données : les langues africaines représentent une petite fraction des ressources linguistiques disponibles, et la recherche en TAL les prend rarement en compte (Nekoto et al., 2020). Cela a un grand impact sur les chercheurs travaillant sur différentes tâches de TAL pour les langues africaines. Dans cette étude, nous embrassons cette double limitation et investiguons des méthodes computationnellement efficaces sous des conditions de faible quantité de données et de ressources informatiques qui permettront aux chercheurs de travailler sur différentes tâches de TAL pour les langues africaines sans être limités par le jeu de données et les ressources computationnelles. Nous cherchons à répondre à la question de savoir si, et comment, celles-ci peuvent être utilisées pour construire des modèles utiles pour différentes tâches de TAL. Nous nous concentrons spécifiquement sur l'apprentissage des adaptateurs de langage et de tâches Pfeiffer et al (2020) et leur évaluation sur des tâches de reconnaissance d'entités nommées (NER) en aval.

## 1.1 DÉFIS UNIQUES POUR L'ENTRAÎNEMENT DE MODÈLES SOUS DOUBLE CONTRAINTE

L'entraînement dans un scénario de double contrainte introduit un certain nombre de défis uniques. Par exemple, l'utilisation de calculs gratuits limite la taille du modèle et de l'ensemble de données, ce qui augmente la durée de l'entraînement. Les limites des ressources peuvent provoquer des dépassements de temps des sessions d'entraînement, imposant des limites de temps réel sur l'entraînement.

## 1.2 ADAPTATEURS DE LANGUE, ADAPTATEURS DE TÂCHE ET ADAPTERHUB

L'ajustement fin de tout ou d'une majorité d'un modèle pré-entraîné nécessite beaucoup de ressources informatiques et dépend également de la disponibilité du jeu de données pour la tâche spécifique, ce qui pose problème dans le contexte africain. Pfeiffer et al. (2020) ont introduit AdapterHub, qui est un dépôt central pour les modules d'adaptation pré-entraînés. Les adaptateurs font référence à un ensemble de nouveaux poids introduits, typiquement au sein des couches d'un modèle transformeur. Les adaptateurs offrent une alternative à l'ajustement fin complet du modèle pour chaque tâche en aval tout en maintenant les performances. Les adaptateurs ont également l'avantage de nécessiter aussi peu que 1 Mo d'espace de stockage par tâche (Houlsby et al., 2019). Plutôt que de pré-entraîner un grand modèle de langue, un adaptateur de langue peut être pré-entraîné pour chaque langue. Les modules adaptateurs sont efficaces en termes de paramètres, durables et atteignent des résultats proches de SOTA sur des tâches à faibles ressources et multilingues (Houlsby et al., 2019; He et al., 2021). Dans ce travail, nous exploitons l'ajustement basé sur les adaptateurs pour les langues africaines car il a été démontré qu'il atténue mieux les problèmes d'oubli que l'ajustement fin, en produisant des représentations qui s'écartent moins de celles générées par le pré-entraînement original (He et al., 2021). De plus, l'ajustement fin des adaptateurs ne prend pas beaucoup de temps en raison de sa nature légère : nous pensons que ce sera l'un des principaux avantages pour les personnes très limitées en ressources informatiques.

## 2 ÉTAT ACTUEL ET RÉSULTATS : ENTRAÎNEMENT COMMUNAUTAIRE DE MODÈLES À L'AIDE DE RESSOURCES GRATUITES

Nous avons mené un projet collaboratif dans le cadre duquel des bénévoles de la communauté ont utilisé des ressources gratuites (c.-à-d. Google Colab) pour pré-entraîner des adaptateurs linguistiques pour plusieurs langues africaines, puis ont utilisé ces adaptateurs linguistiques pour effectuer l'ajustement fin sur les jeux de données MasakhaNER 1.0 et 2.0 (Adelani et al., 2021; 2022b), afin de déterminer l'avantage que les adaptateurs linguistiques apporteraient. Nous avons utilisé Weights and Biases (Biewald, 2020) pour le suivi et l'analyse des expériences. Les membres de la communauté ont été invités à ne pas utiliser de ressources informatiques qui ne seraient pas disponibles pour un étudiant diplômé en Afrique avec des fonds limités.

## 2.1 EXPÉRIENCES INITIALES : PRÉ-ENTRAÎNEMENT DES ADAPTATEURS DE LANGUE ET AJUSTEMENT FIN SUR LA NER

Pour nos premières expériences, nous nous sommes concentrés sur la création d'une chaîne de traitement pour évaluer les adaptateurs de langue monolingues. Nous avons utilisé les paramètres par défaut pris des exemples d'AdapterHub, et pré-entraîné des modules d'adaptateurs de langue monolingues en utilisant roberta-base comme modèle de base. Chaque adaptateur de langue a ensuite été utilisé pour effectuer des tâches NER en aval sur la langue respective. Chaque adaptateur de langue est pré-entraîné en utilisant le jeu de données MAFAND-MT, le plus grand banc d'essai de TA pour les langues africaines dans le domaine de l'actualité, couvrant 21 langues (Adelani et al., 2022a). Nous avons utilisé des phrases en langue cible pour pré-entraîner des adaptateurs de langue monolingues, et l'ajustement fin sur NER a été effectué en utilisant les deux jeux de données MasakhaNER (1.0 et 2.0). Pour comparer et évaluer les performances en utilisant des adaptateurs de langage dans une tâche en aval, nous avons mené une expérience de référence en ajustant finement le modèle de langage pré-entraîné roberta-base. Des renseignements sur la division des ensembles de données ont été présentés et détaillés dans le tableau 1.

## 3 RÉSULTATS ET TRAVAUX FUTURS

Dans cette section, nous discutons des résultats expérimentaux de notre approche et des travaux futurs.

## 3.1 LES ADAPTATEURS PERMETTENT UNE ITÉRATION RAPIDE

Dans le tableau 2, nous présentons les résultats de deux expériences, à travers 12 langues africaines:

p03-01.png

Tableau 1 : Langues avec code ISO 639-2. Les données d’apprentissage de l’adaptateur linguistique ont été tirées de l’ensemble de données MAFAND, tandis que les données de réglage fin et d’évaluation du NER ont été tirées des ensembles de données MasakhaNER et MasakhaNER 2.0.

p03-02.png

Tableau 2 : Résultats pour les scores F1 moyens d'évaluation et de prédiction par langue.

NER de référence : configuration où roberta-base a été utilisé pour effectuer directement la tâche aval de NER (ajustement fin et évaluation) en utilisant MasakhaNER 1.0 et 2.0.

Adaptateur NER: configuration où nous avons d'abord entraîné un adaptateur de langage basé sur roberta-base, puis utilisé ce dernier pour effectuer une tâche NER en aval.

Nos résultats initiaux (Tableau 2) avec des adaptateurs de langage montrent des performances moyennes comparables à celles de roberta-base ajusté finement sur la tâche en aval de NER : cela démontre qu'il est en effet possible d'entraîner un adaptateur de langage monolingue dans des contextes africains à faibles ressources, uniquement avec des ressources de calcul gratuites tout en atteignant des performances comparables à un modèle de langage pré-entraîné massif qui nécessite beaucoup de ressources de calcul.

Étant donné la rapidité avec laquelle les adaptateurs peuvent être entraînés et réentraînés, il est possible de mener des expériences rapides et itératives. Par conséquent, il existe de nombreuses expériences que nous souhaitons explorer davantage:

Étendre les expériences à d'autres modèles de base : Nous étendrons nos expériences à plusieurs modèles de langage pré-entraînés multilingues massifs comme XLM-R (Conneau et al., 2020), mais aussi à des modèles de langage Afro-centriques comme AfroLM (Dossou et al., 2022), AfriBERTa (Ogueji et al., 2021), et AfroXLMR (Alabi et al., 2022). Cela permettra une comparaison directe avec les précédents bancs d'essai sur les jeux de données MasakhaNER.

Atténuation des problèmes liés aux faibles données avec des méthodes basées sur la phylogénie : Nous analyserons comment l'entraînement d'adaptateurs basé sur la phylogénie affecte les performances. Faisal & Anastasopoulos (2022) ont effectué cette tâche sur d’autres langues non africaines à faibles ressources. Comme l'entraînement d'adaptateurs de langues individuelles s'est avéré efficace en termes de temps, nous espérons que l'entraînement d'adaptateurs sur plusieurs langues, linguistiquement similaires, donne de meilleurs résultats.

Quantifier les compromis d'amélioration des performances par rapport à la taille du jeu de données : Étant donné la rapidité avec laquelle les adaptateurs peuvent être entraînés, nous pouvons déterminer les ratios de taille de données optimales pour maximiser les performances. L'utilisation de l'énergie devrait également être analysée dans ce contexte.

Autres méthodes à faible calcul: En plus du paradigme AdapterHub, nous souhaitons analyser comparativement d'autres méthodes à faible calcul telles que Geiping & Goldstein (2022)

## 4 CONCLUSION

Nous avons construit une chaîne de traitement pour analyser les méthodes à faible calcul sur les langues peu dotées. Les premiers résultats suggèrent que les modules d'adaptation de langage peuvent être rapidement et facilement entraînés sur des ressources entièrement gratuites telles que Google Colab, ouvrant la voie à de nouvelles expérimentations et explorations. Nous espérons mener d'autres séries d'expériences et publier à la fois des modèles entraînés et les meilleures pratiques pour l'entraînement pratique des modèles lorsqu'ils sont contraints par des ressources limitées en données et en calcul.

## Notes

∀Représenter l’ensemble de la communauté Masakhane.

## RÉFÉRENCES

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 3053-3070, Seattle, United States, July 2022a. Association for Computational Linguistics. doi: 10.18653/v1/2022.naacl-main.223. URL https://aclanthology.org/2022.naacl-main.223.

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pp. 4488-4508, Abu Dhabi, United Arab Emirates, December 2022b. Association for Computational Linguistics. URL https://aclanthology.org/2022.emnlp-main.298.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale

Akinfaderin, Tendai Marengereke, and Salomey Osei. MasakhaNER: Named entity recognition for African languages. Transactions of the Association for Computational Linguistics, 9: 1116-1131, 2021. doi: 10.1162/tacl a 00416. URL https://aclanthology.org/2021.tacl-1.66.

Orevaoghene Ahia, Julia Kreutzer, and Sara Hooker. The low-resource double bind: An empirical study of pruning for low-resource machine translation. In Findings of the Association for Computational Linguistics: EMNLP 2021, pp. 3316-3333, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.findings-emnlp.282. URL https://aclanthology.org/2021.findings-emnlp.282.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pp. 4336-4349, Gyeongju, Republic of Korea, October 2022. International Committee on Computational Linguistics. URL https://aclanthology.org/2022.coling-1.382.

Lukas Biewald. Experiment tracking with weights and biases, 2020. URL https://www.wandb.com/. Software available from wandb.com.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 8440-8451, Online, July 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.acl-main.747. URL https://aclanthology.org/2020.acl-main.747.

Bonaventure F. P. Dossou, Atnafu Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. AfroLM: A self-active learning-based multilingual pre-trained language model for 23 African languages. In Proceedings of The Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pp. 52-64, Abu Dhabi, United Arab Emirates (Hybrid), December 2022. Association for Computational Linguistics. URL https://aclanthology.org/2022.sustainlp-1.11.

Fahim Faisal and Antonios Anastasopoulos. Phylogeny-inspired adaptation of multilingual models to new languages. In Proceedings of the 2nd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 12th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pp. 434-452, Online only, November 2022. Association for Computational Linguistics. URL https://aclanthology.org/2022.aacl-main.34.

Jonas Geiping and Tom Goldstein. Cramming: Training a language model on a single gpu in one day, 2022. URL https://arxiv.org/abs/2212.14034.

Ruidan He, Linlin Liu, Hai Ye, Qingyu Tan, Bosheng Ding, Liying Cheng, Jiawei Low, Lidong Bing, and Luo Si. On the effectiveness of adapter-based tuning for pre-trained language model adaptation. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pp. 2208-2222, Online, August 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.acl-long.172. URL https://aclanthology.org/2021.acl-long.172.

Neil Houlsby, Andrei Giurgiu, Stanislaw Jastrzebski, Bruna Morrone, Quentin De Laroussilhe, Andrea Gesmundo, Mona Attariyan, and Sylvain Gelly. Parameter-efficient transfer learning for NLP. In Kamalika Chaudhuri and Ruslan Salakhutdinov (eds.), Proceedings of the 36th International Conference on Machine Learning, volume 97 of Proceedings of Machine Learning Research, pp. 2790-2799. PMLR, 09-15 Jun 2019. URL https://proceedings.mlr.press/v97/houlsby19a.html.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Hassan Muhammad, Salomon Kabongo, Salomey Osei, et al. Participatory research for low-resourced machine translation: A case study in african languages. arXiv preprint arXiv:2010.02353, 2020.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. Small data? no problem! exploring the viability of pre-trained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pp. 116-126, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021. mrl-1.11. URL https://aclanthology.org/2021.mrl-1.11.

Jonas Pfeiffer, Andreas Rücklé, Clifton Poth, Aishwarya Kamath, Ivan Vulić, Sebastian Ruder, Kyunghyun Cho, and Iryna Gurevych. Adapterhub: A framework for adapting transformers. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP 2020): Systems Demonstrations, pp. 46-54, Online, 2020. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/2020.emnlp-demos.7.
