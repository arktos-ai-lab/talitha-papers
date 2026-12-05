> Machine translation (fr) of "Swahili News Classification: Performance, Challenges, and Explainability Across ML, DL, and Transformers" by Manas Pandya, Avinash Kumar Sharma, Arpit Shukla, https://aclanthology.org/2025.africanlp-1.30/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Classification des actualités en swahili : performance, défis et explicabilité à travers le ML, le DL et les transformeurs

Manas Pandya, Avinash Kumar Sharma, Arpit Shukla

**Affiliations**  
Manas Pandya, Avinash Kumar Sharma, Arpit Shukla  
  
Indian Institute of Technology Madras, Zanzibar Campus

## Résumé

Dans cet article, nous proposons un cadre complet pour la classification des articles de presse en swahili en utilisant une combinaison de techniques classiques d'apprentissage automatique, de réseaux de neurones profonds et de modèles basés sur les transformateurs. En équilibrant deux ensembles de données diversifiés provenant de Harvard Dataverse et de Kaggle, notre approche répond aux défis inhérents des données déséquilibrées dans les langues peu dotées en ressources. Nos expériences démontrent l'efficacité de la méthodologie proposée et ouvrent la voie à de nouvelles avancées dans le traitement du langage naturel swahili.

## 1 Introduction

La croissance rapide des plateformes d'information numériques a intensifié le besoin de systèmes automatisés de classification de texte. Bien que des progrès substantiels aient été réalisés en traitement automatique des langues (TAL) pour les langues bien dotées, les langues peu dotées telles que le swahili restent considérablement sous-représentées. Le swahili, parlé par des millions de personnes à travers l'Afrique de l'Est, est essentiel pour diffuser des informations ; cependant, la rareté des jeux de données équilibrés et annotés pose un défi majeur pour le développement de modèles robustes de TALN.

Cette étude aborde ces défis en s'appuyant sur deux ensembles de données d'actualités swahilies importants - l'un provenant de Harvard Dataverse et l'autre de Kaggle. En appliquant des techniques avancées d'équilibrage des données, nous atténuons les déséquilibres de classe et améliorons la fiabilité de nos modèles. De plus, nous explorons un ensemble diversifié de méthodologies de classification, allant des algorithmes traditionnels d'apprentissage automatique aux réseaux de neurones profonds et aux architectures basées sur les transformateurs. Pour promouvoir la transparence et la confiance dans les décisions automatisées, des outils d'explicabilité tels que LIME et SHAP sont suggérés comme des pistes prometteuses pour les travaux futurs, afin de faire la lumière sur le fonctionnement interne de ces classificateurs.

## 2 Travaux connexes

La classification de textes a longtemps été une tâche centrale en traitement automatique des langues (TAL), les premiers travaux s'appuyant sur des techniques classiques d'apprentissage automatique telles que les machines à vecteurs de support (SVM), Naïve Bayes et les forêts d'arbres décisionnels (Joachims, 1998; McCallum and Nigam, 1998). Ces méthodes, malgré leur simplicité, ont montré un succès considérable dans divers domaines. Avec l'avènement de l'apprentissage profond, des modèles tels que les réseaux de neurones convolutifs (CNN) et les réseaux à mémoire à long terme (LSTM) ont été de plus en plus appliqués pour capturer des dépendances séquentielles complexes dans les données textuelles (Kim, 2014 ; Hochreiter et Schmidhuber, 1997).

Ces dernières années, les modèles basés sur les transformateurs ont révolutionné le TALN en exploitant les mécanismes d'auto-attention pour apprendre des représentations contextuelles à grande échelle (Vaswani et al., 2017; Devlin et al., 2019). Ces modèles ont non seulement amélioré les performances globales sur les tâches de référence, mais ont également permis un traitement plus efficace des phénomènes linguistiques nuancés. Cependant, alors que des progrès substantiels ont été réalisés pour les langues bien dotées, les langues peu dotées comme le swahili continuent de faire l'objet d'une attention limitée.

Les recherches antérieures sur le traitement de texte en swahili ont principalement utilisé des techniques traditionnelles d’apprentissage automatique pour des tâches telles que l’analyse des sentiments et la reconnaissance d’entités nommées (Nyoni et al., 2020). Ce n'est que récemment que les approches basées sur l'apprentissage profond et les transformateurs ont été explorées pour le swahili. L'introduction de modèles tels qu'AfriBERTa (Ogueji et al., 2021a) et SwahBERTa (Martin et al., 2022) marque une avancée significative, car ces modèles pré-entraînés fournissent des plongements contextuels plus riches adaptés aux langues africaines. Malgré ces avancées, l'application de transformeurs de l'état de l'art à la classification des nouvelles en swahili reste sous-explorée.

Notre travail s'appuie sur ce corpus diversifié de recherches en intégrant l'apprentissage automatique classique, l'apprentissage profond et les modèles basés sur les transformateurs pour la classification des nouvelles en swahili. En tirant parti de plusieurs architectures de modèles et en utilisant des techniques d'explicabilité avancées, nous visons à combler le fossé dans le TALN à faibles ressources et à fournir un cadre d'évaluation complet qui non seulement améliore les performances de classification, mais améliore également la transparence du modèle.

## 3 Données

Nous utilisons deux jeux de données pour la classification de l'actualité en swahili :

L’ensemble de données sur la classification des nouvelles en swahili a été obtenu auprès de Kaggle (Antudre, 2020). Il contient des articles de presse swahili classés en cinq classes: kitaifa (national), michezo (sport), burudani (divertissement), uchumi (économie) et kimataifa (international). Initialement, le jeu de données se compose de 22 409 échantillons répartis sur trois variables. Pour atténuer le déséquilibre de classe, le sous-échantillonnage a été appliqué en prélevant 1 906 échantillons de chaque catégorie restante, ce qui a donné un ensemble de données équilibré de 9 530 échantillons. Les données ont ensuite été divisées en 7 624 échantillons d'entraînement et 1 906 échantillons de test.

Harvard Swahili News Dataset Le Harvard Swahili News Dataset a été obtenu auprès de Harvard Dataverse (Harvard Dataverse, 2020). Cet ensemble de données comprend des articles de presse provenant de diverses sources médiatiques swahili et comprend six catégories: kitaifa (national), michezo (sport), kimataifa (international), burudani (divertissement), afya (santé) et biashara (affaires). Le jeu de données original contient 31 044 échantillons répartis sur deux caractéristiques. Pour remédier au déséquilibre des classes, un sous-échantillonnage a été effectué en prélevant 2 611 échantillons de chaque catégorie, ce qui donne un ensemble de données équilibré de 15 666 échantillons. Cet ensemble de données a été divisé en 12 532 échantillons d'entraînement et 3 134 échantillons de test.

## Prétraitement

Avant l'entraînement du modèle, les deux jeux de données ont subi les étapes de prétraitement suivantes : suppression des caractères spéciaux ; conversion du texte en minuscules pour assurer l'uniformité ; tokenisation et suppression des mots vides à l'aide de bibliothèques de TAL spécifiques au swahili ; division des données en ensembles d'entraînement à 80 % et de test à 20 % ; et équilibrage des jeux de données à l'aide du sous-échantillonnage pour assurer une distribution égale entre les catégories. Les tableaux 1 et 2 résument les ensembles de données équilibrés.

p02-01.png

Tableau 1 : Résumé des statistiques du jeu de données de classification de nouvelles en swahili après prétraitement et équilibrage.

p02-02.png

Tableau 2: Résumé des statistiques de Harvard Swahili News Dataset après prétraitement et équilibrage.

## 4 Méthodologie

## 4.1 Caractéristiques des données

Bien que notre objectif principal soit la classification des nouvelles en swahili, nous analysons d'abord les propriétés importantes des données qui peuvent influencer la performance du modèle. En particulier, nous observons la distribution de la longueur des textes parmi les différentes catégories dans les deux ensembles de données. La figure 1 présente les diagrammes en boîte à moustaches, illustrant les longueurs de texte minimale, du premier quartile, médiane, du troisième quartile et maximale pour chaque catégorie.

À partir de ces graphiques, quelques tendances notables se dégagent : certaines catégories (par exemple, burudani) ont tendance à présenter des longueurs de texte médianes plus faibles, ce qui peut avoir un impact sur la richesse du vocabulaire capturé et affecter les performances de classification.

Les valeurs aberrantes atteignant plus de 20 000 caractères dans des catégories telles que kitaifa peuvent contenir du texte approfondi ou répété, influençant éventuellement les décisions du classificateur si elles ne sont pas gérées correctement.

Les catégories contenant moins de mots ou des articles plus courts en moyenne (par exemple, afya dans le jeu de données de Harvard) tendent à présenter des performances légèrement inférieures, probablement en raison de moins d'informations contextuelles par échantillon.

Dans les sections suivantes, nous détaillons les approches de modélisation utilisées pour relever ces défis.

## 4.2 Approche d'apprentissage automatique

Nous commençons notre méthodologie avec des algorithmes classiques d'apprentissage automatique, en tirant parti des pipelines scikit-learn. Le processus implique:

p03-01.png

Figure 1 : Distribution de la longueur des textes par catégorie — SwahiliNewsClassificationDataset (afya supprimé).

Représentation du texte : Nous appliquons un TfidfVectorizer pour convertir le texte en vecteurs de caractéristiques numériques, en définissant max_features=5000 pour limiter la dimensionalité.

Entraînement des modèles : Nous entraînons quatre modèles : SVM, Logistic Regression, Random Forest et XGBoost. Chaque modèle est intégré dans un Pipeline pour garantir une expérimentation reproductible et rationalisée.

Évaluation: Nous suivons des métriques telles que l'exactitude, le score F1, la précision, le rappel, le temps d'entraînement et le temps d'inférence. De plus, nous sauvegardons chaque pipeline entraîné pour une analyse ultérieure et une utilisation potentielle dans les méthodes d'explicabilité.

Cette approche fournit des lignes de base initiales pour comparer les architectures d'apprentissage profond plus complexes.

## 4.3 Approche d'apprentissage profond

Pour capturer des caractéristiques sémantiques et syntaxiques riches, nous développons des modèles basés sur PyTorch qui utilisent des couches de plongement et des composants de traitement de séquence. Plus précisément, nous examinons:

BiLSTM: Un LSTM bidirectionnel qui peut traiter du texte de gauche à droite et de droite à gauche, en capturant les dépendances à long terme.

CNN: Un réseau neuronal convolutif basé sur du texte qui extrait des caractéristiques locales via des filtres coulissants.

BiLSTM+CNN : un modèle hybride qui utilise d'abord un BiLSTM pour extraire le contexte temporel, suivi d'une convolution 1D pour capturer les caractéristiques locales de type n-gramme.

## 4.3.1 Visualisation de l'architecture du modèle

La figure 2 illustre deux de nos principales architectures d'apprentissage profond côte à côte. Nous entraînons tous les modèles profonds pour un nombre fixe d'époques (par exemple, 5), suivons les pertes d'entraînement et de validation, puis évaluons les données de test retenues pour évaluer la généralisation.

## 4.4 Approche fondée sur les transformateurs

Les transformeurs exploitent l'auto-attention pour apprendre des embeddings contextuels et ont montré des performances de pointe dans diverses tâches de TALN. Nous effectuons un réglage fin des modèles suivants : AfriBERTa (Ogueji et al., 2021b), XLM-RoBERTa (Conneau et al., 2019) et RoBERTa Swahili (Minixhofer et al., 2022) sur nos jeux de données, leur permettant de s'adapter au contenu d'actualités swahili spécifique au domaine.

## 4.4.1 Visualisation de l'architecture Transformer

La figure 2 présente un schéma de deux modèles transformeurs représentatifs utilisés dans nos expériences. Nous tokenisons le texte d'entrée en utilisant le tokeniseur recommandé par chaque modèle, puis nous le faisons passer à travers les couches préentraînées. Enfin, une tête de classification simple produit les probabilités de sortie. Nous ajustons finement pendant un petit nombre d'époques (par exemple, 3) sur nos ensembles d'entraînement avec un critère d'arrêt anticipé pour éviter le surapprentissage.

Détails de mise en œuvre. Nous utilisons la bibliothèque Hugging Face Transformers pour le chargement et le réglage fin des modèles. Les arguments d'entraînement (TrainingArguments) sont définis avec une petite taille de lot (par ex., 4), un taux d'apprentissage de 2e−5 et une longueur de séquence maximale de 256. F

## 5 Résultats expérimentaux et discussion

Le tableau 3 résume les résultats expérimentaux dans trois paradigmes de modélisation : les modèles classiques d'apprentissage automatique (ML), les modèles d'apprentissage profond (DL) et les modèles basés sur des transformateurs. Pour chaque ensemble de données, les valeurs des métriques les plus performantes sont mises en évidence en gras.

p04-01.png

Figure 2 : Exemples d'architectures de modèles basés sur les transformeurs et sur l'apprentissage profond

Notre évaluation expérimentale révèle plusieurs enseignements notables :

Modèles classiques d'apprentissage automatique : Pour le jeu de données SwahiliNews, le modèle SVM a obtenu la plus haute exactitude, le score F1, la précision et le rappel, indiquant une robustesse dans la gestion des caractéristiques textuelles extraites via TF-IDF. La régression logistique offrait des temps d'entraînement et d'inférence plus rapides, ce qui peut être avantageux dans des scénarios en temps réel ou limités en ressources. Sur le Harvard Dataset, SVM a de nouveau surpassé les autres modèles ML en termes de métriques de classification, tandis que la régression logistique a maintenu son efficacité de calcul.

Modèles d'apprentissage profond: Parmi les modèles DL, l'architecture CNN a surpassé à la fois le modèle BiLSTM et le modèle hybride BiLSTM + CNN sur l'ensemble de données SwahiliNews. Dans le jeu de données de Harvard, les modèles BiLSTM+CNN et CNN ont montré une efficacité similaire. Les CNN ont été particulièrement utiles pour distinguer les catégories de nouvelles étroitement liées en capturant les caractéristiques locales.

Modèles basés sur les transformeurs : les modèles de transformeurs, s'appuyant sur l'auto-attention, ont systématiquement donné les meilleures performances sur les deux jeux de données. Notamment, le modèle RoBERTa Base Wechsel Swahili a obtenu la meilleure exactitude, le meilleur score F1, la meilleure précision et le meilleur rappel. Bien que les transformeurs entraînent des temps d'entraînement et d'inférence plus longs, leur capacité à capturer les nuances contextuelles dans les articles de presse en swahili conduit à des gains de performance significatifs.

Interprétations supplémentaires : Des longueurs de texte plus courtes dans certaines catégories, telles que le divertissement et la santé, étaient corrélées avec une performance légèrement réduite. Les modèles ML fournissent une efficacité de calcul, mais sont généralement dépassés par les modèles DL et les modèles basés sur les transformateurs, qui offrent une meilleure robustesse prédictive. Les variations de taille et de composition du jeu de données soulignent l'importance d'un prétraitement adapté et d'un ajustement fin du modèle ; les modèles transformeurs en particulier ont démontré une forte adaptabilité.

Comparaison avec les travaux antérieurs : Par rapport aux résultats rapportés par (Murindanyi et al., 2023), où le meilleur SVM a atteint 83 % et leur modèle CNN-BiLSTM+Attention a atteint 84 % d'exactitude de test (avec un ensemble Bagging à 90 %), nos modèles SVM, basés sur CNN et hybrides atteignent ou dépassent ces métriques. Plus particulièrement, nos modèles basés sur des transformeurs établissent un nouvel état de l'art, atteignant une exactitude de test de plus de 93 % et démontrant des avancées significatives dans la classification des actualités en swahili.

p05-01.png

Tableau 3 : Résultats expérimentaux Dans le tableau, les valeurs en gras indiquent le meilleur rendement par mesure par ensemble de données/modèle et les valeurs en surbrillance indiquent le meilleur rendement global.

Généralisabilité : Bien que nos expériences se concentrent sur le swahili, de nombreuses langues bantoues partagent des structures linguistiques, des modèles morphologiques et des caractéristiques sémantiques similaires. En conséquence, les méthodologies et les idées présentées ici peuvent s'étendre aux langues connexes, offrant un apprentissage et une adaptation croisés.

Dans l'ensemble, nos expériences montrent que, bien que les modèles ML et DL offrent d'excellentes lignes de base et une grande efficacité, les architectures basées sur des transformateurs, en particulier celles finement ajustées, atteignent des performances de classification supérieures.

## 6 Défis

Cette étude a démontré qu'une sélection minutieuse des modèles et un prétraitement soigneux des données peuvent produire des résultats de classification robustes pour les articles de presse en swahili à travers des approches classiques d'apprentissage automatique, d'apprentissage profond et fondées sur les transformeurs. Les modèles de type transformeur, en particulier le modèle RoBERTa Base Wechsel Swahili, ont notamment montré des performances supérieures pour saisir les nuances des données en langue swahili, malgré un coût de calcul accru. Cependant, plusieurs défis restent à relever pour améliorer davantage les applications de TAL en swahili.

Un défi majeur est la disponibilité limitée de données annotées de haute qualité pour le swahili, ce qui limite à la fois l'entraînement et la généralisation des modèles. La forte demande computationnelle des modèles de transformeurs constitue un obstacle supplémentaire à un déploiement efficace, en particulier dans les environnements à faibles ressources.

Les modèles entraînés spécifiquement sur des données d'actualités peuvent ne pas bien se transférer à d'autres domaines, tels que les textes médicaux ou juridiques, ce qui rend l'adaptation de domaine une zone importante pour les recherches futures. Les processus décisionnels complexes des modèles transformeurs mettent également en évidence le compromis permanent entre performance prédictive et interprétabilité.

De plus, la riche morphologie du swahili et ses variations régionales continuent de compliquer la tokenisation, le plongement et la généralisation des modèles, ce qui nécessite des stratégies de prétraitement plus sophistiquées.

## 7 Travaux futurs

En termes de perspectives futures, l'enrichissement des jeux de données disponibles grâce à de nouvelles sources de données et à des méthodes avancées d'augmentation de données reste essentiel pour atténuer les déséquilibres de classes et améliorer la représentation des catégories sous-représentées.

Un axe essentiel pour les travaux futurs est l'application et l'évaluation systématiques de techniques avancées d'interprétabilité, telles que les explications locales interprétables et indépendantes du modèle (LIME) (Ribeiro et al., 2016) et SHAP (Lundberg and Lee, 2017), afin d'apporter transparence et compréhension des prédictions du modèle. Des explorations supplémentaires pourraient inclure l'interprétabilité basée sur l'attention dans les transformeurs, ainsi que l'optimisation des ressources par des stratégies de compression de modèle comme la distillation de connaissances et la quantification pour faciliter le déploiement en temps réel. L’extension de ces modèles à des contextes interlinguistiques ou multilingues pourrait améliorer leur applicabilité à d’autres langues à faibles ressources.

Dans les travaux futurs, nous prévoyons d'élargir la portée de notre jeu de données en collectant et en intégrant des données linguistiques swahilies provenant d'une plus grande variété de sources, y compris des médias d'information supplémentaires, des plateformes de médias sociaux et des blogs. En intégrant le contenu de ces divers domaines, nous visons à construire un corpus plus complet et représentatif qui capture la richesse linguistique, la diversité thématique et l’usage informel du langage prévalent dans la communication swahilie du monde réel.

Un tel ensemble de données élargi améliorerait non seulement la généralisabilité et la robustesse de nos modèles, mais permettrait également des investigations plus nuancées sur les variations dialectales, le code-switching et les tendances émergentes au sein de l'écosystème numérique swahiliphone. Cette approche devrait faciliter le développement de systèmes de TALN plus efficaces et inclusifs pour le swahili et d’autres langues à faibles ressources. L’intégration dans des systèmes du monde réel, tels que des plateformes d’agrégation de nouvelles en direct nécessitant une inférence en temps réel et un apprentissage continu, reste une direction critique pour un impact pratique futur.

## 8 Conclusion

En résumé, nos résultats mettent en évidence les forces et les compromis des différents modèles de TALN pour la classification des nouvelles en swahili. Alors que les modèles classiques d'apprentissage automatique fournissent des bases interprétables et que les modèles d'apprentissage profond offrent des performances et une efficacité équilibrées, les modèles basés sur des transformateurs obtiennent des résultats de pointe grâce à une compréhension contextuelle. Aborder les défis liés à la disponibilité des données, à l'efficacité computationnelle et surtout à l'interprétabilité du modèle est essentiel pour une adoption plus large. En relevant ces défis et en poursuivant les orientations futures décrites, cette recherche contribue à l'avancement du TAL pour le swahili et les autres langues peu dotées en ressources, promouvant des applications d'IA plus inclusives et efficaces.

## Notes

1 Veuillez consulter l'annexe 'A' pour plus de détails sur l'implémentation exacte de nos modèles

2 Voir l'annexe 'A' pour plus de détails sur la mise en œuvre exacte de nos modèles

## Références

Waalbanny Antudre. 2020. Swahili news classification dataset. Available at: https://www.kaggle.com/datasets/waalbannyantudre/swahili-news-classification-dataset.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116.

J. Devlin, M.-W. Chang, K. Lee, and K. Toutanova. 2019. Bert: Pre-training of deep bidirectional transformers for language understanding. In Proc. NAACL-HLT.

Harvard Dataverse. 2020. Swahili news dataset. Available at: https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/UZHZ3I.

S. Hochreiter and J. Schmidhuber. 1997. Long short-term memory. Neural Computation, 9(8):1735–1780.

T. Joachims. 1998. Text categorization with support vector machines: Learning with many relevant features. In Proc. European Conference on Machine Learning.

Y. Kim. 2014. Convolutional neural networks for sentence classification. In Proc. EMNLP.

S. M. Lundberg and S.-I. Lee. 2017. A unified approach to interpreting model predictions. In Advances in Neural Information Processing Systems.

M. Martin et al. 2022. Swahbert: Enhancing swahili nlp with pretrained transformers. In Proc. EACL.

A. McCallum and K. Nigam. 1998. A comparison of event models for naïve bayes text classification. In Proc. AAAI-98 Workshop on Learning for Text Categorization.

Benjamin Minixhofer, Fabian Paischer, and Navid Rekabsaz. 2022. WECHSEL: Effective initialization of subword embeddings for cross-lingual transfer of monolingual language models. pages 3992–4006, Seattle, United States. Association for Computational Linguistics.

Sudi Murindanyi, Yiiki Afedra Brian, Andrew Katumba, and Joyce Nakatumba-Nabende. 2023. Explainable machine learning models for swahili news classification. In 7th International Conference on Natural Language Processing and Information Retrieval (NLPIR).

P. Nyoni et al. 2020. Comparative analysis of swahili text classification techniques. Journal of African Language Technology, 3:45–62.

A. Ogueji et al. 2021a. Afriberta: A pretrained language model for african languages. In Proc. ACL.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021b. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

M. T. Ribeiro, S. Singh, and C. Guestrin. 2016. Why should i trust you? explaining the predictions of any classifier. In Proc. KDD.

A. Vaswani et al. 2017. Attention is all you need. In Advances in Neural Information Processing Systems.

## Annexe

## A Détails de mise en œuvre

Cette section décrit les détails de la mise en œuvre, y compris l'apprentissage des modèles et l'ajustement des hyperparamètres pour chaque catégorie de modèles considérés dans notre étude.

## A.1 Modèles d'apprentissage automatique

Les modèles ML classiques ont été entraînés en utilisant des caractéristiques TF-IDF avec une taille de vocabulaire limitée à 5000 termes. Pour SVM, un noyau linéaire a été utilisé avec une estimation de probabilité activée, et le paramètre de régularisation C a été sélectionné parmi {0.01, 0.1, 1, 10} en utilisant une recherche en grille avec une validation croisée en cinq plis. La régression logistique a été définie avec un maximum de 1000 itérations pour la convergence, et C a été réglé de la même manière. Random Forest a utilisé 200 estimateurs, avec une profondeur maximale réglée entre 10, 20 et None, et l'état aléatoire fixé à 42 pour la reproductibilité. XGBoost a utilisé la perte log multinomiale comme métrique d'évaluation, et son nombre d'estimateurs ainsi que son taux d'apprentissage ont été ajustés par recherche en grille. Tous les modèles classiques ont été mis en œuvre en utilisant le pipeline scikit-learn, et les hyperparamètres optimaux ont été choisis en fonction de la performance du score F1 sur l'ensemble de validation.

## A.2 Modèles d'apprentissage profond

Les modèles d'apprentissage profond ont été mis en œuvre avec PyTorch et TensorFlow. Pour le modèle BiLSTM, nous avons utilisé une taille de plongement de 128, 256 unités cachées et une architecture bidirectionnelle, entraîné pendant cinq époques. Le modèle CNN pour le texte a utilisé la même taille d'embedding, une seule couche convolutive 1D avec 256 filtres, et a également été entraîné pendant cinq époques. Le modèle hybride BiLSTM+CNN a d'abord extrait des caractéristiques en utilisant BiLSTM puis a appliqué des couches CNN, en s'entraînant à nouveau pendant cinq époques. L'ensemble de données a été tokenisé avec une taille de vocabulaire de 10 000 et une longueur de séquence de 300. Tous les modèles utilisaient une taille de lot de 32 et l'optimiseur Adam avec un taux d'apprentissage de 0,001. Les hyperparamètres ont été déterminés au moyen d'expériences pilotes et de la performance de l'ensemble de validation, avec un arrêt précoce appliqué si la perte de validation ne s'améliorait pas pendant deux époques consécutives.

## A.3 Modèles basés sur les transformateurs

Trois modèles basés sur des transformeurs ont été affinés en utilisant la bibliothèque transformers. AfriBERTa et XLM-RoBERTa ont été entraînés pendant trois époques avec une taille de lot de 4, un taux d'apprentissage de 2 × 10-5, et une décroissance de poids de 0,01. Le modèle RoBERTa Base Wechsel Swahili a également été entraîné pour trois époques, taille de lot 4, et affiné en utilisant des étapes d'accumulation de gradient de 4. L'optimiseur AdamW a été utilisé pour tous les modèles, et le texte d'entrée a été tokenisé à une longueur de séquence maximale de 256 tokens. Les hyperparamètres ont été sélectionnés au moyen de petites recherches en grille sur l'ensemble de validation, avec un arrêt précoce basé sur le score F1.

## A.4 Ressources informatiques

Tous les modèles ont été entraînés dans un environnement équipé de GPU. Les modèles d'apprentissage automatique ont été exécutés sur CPU, tandis que les modèles d'apprentissage profond et les modèles de type transformeur ont été entraînés à l'aide d'un GPU NVIDIA Tesla V100. La durée d'entraînement a varié, les modèles de transformeurs nécessitant le plus de temps — avec une moyenne de 700 à 1400 secondes par modèle.
