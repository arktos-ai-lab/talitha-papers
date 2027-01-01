> Machine translation (fr) of "Trans-Sent at SemEval-2025 Task 11: Text-based Multi-label Emotion Detection using Pre-Trained BERT Transformer Models" by Zafar Sarif, Md Sharib Akhtar, Abhishek Das, Dipankar Das, https://aclanthology.org/2025.semeval-1.121/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Trans-Sent à SemEval-2025 Tâche 11 : Détection Multi-étiquettes d'Émotions Basée sur du Texte en utilisant des Modèles Transformeurs BERT Pré-entraînés

Zafar Sarif, Md Sharib Akhtar, Abhishek Das, Dipankar Das

**Affiliations**  
Zafar Sarif1, Md Sharib Akhtar1, Abhishek Das1, Dipankar Das2  
1Aliah University, Kolkata  
2Jadavpur University, Kolkata  


## Résumé

Cet article présente Trans-Sent, notre système développé pour la piste A : Multi-label Emotion Detection de SemEval-2025 Task 11 : Bridging the Gap in Text-based Emotion Detection. Le but de cette tâche est de prédire les émotions qu'un locuteur peut transmettre, c'est-à-dire les émotions perçues. Un extrait de texte cible est donné et notre objectif est d'étiqueter le texte par 1 et 0 comme 'oui' et 'non' pour différentes classes émotionnelles comme la joie, la tristesse, la peur, la colère, la surprise et/ou le dégoût. Trans-Sent est un modèle d'extraction de sentiment basé sur Transformer. Il utilise divers modèles BERT pré-entraînés pour chaque langue afin de générer des émotions et de classer les étiquettes d'émotions. Nous avons participé à la tâche pour 7 langues différentes et obtenu des résultats compétitifs. Notre système donne le meilleur résultat pour la langue russe, puisqu'il est classé neuvième parmi toutes les équipes classées.

## 1 Introduction

La recherche sur le traitement du langage naturel reçoit beaucoup d'attention ces derniers temps. Néanmoins, la majorité de la recherche est encore limitée à quelques langues avec beaucoup de données d'entraînement disponibles. Les émotions sont à la fois reconnaissables et mystérieuses. Nous exprimons et contrôlons tous nos émotions au quotidien. Cependant, celles-ci sont complexes, subtiles et parfois difficiles à décrire (Wiebe et al., 2005, Mohammad et al., 2018). Certaines émotions de base sont — la joie, la tristesse, la colère, la peur, la surprise et le dégoût, etc. La reconnaissance des émotions est un terme large englobant des tâches comme la détection des émotions d'un locuteur, l'identification des émotions dans un texte, et la reconnaissance des émotions évoquées chez un lecteur. Puisque les gens expriment et perçoivent les émotions de manière complexe et variable, il est impossible de déterminer ses sentiments avec une certitude absolue (Mohammad, 2022). Ici, l'objectif de cette tâche est de déterminer l'émotion perçue, c'est-à-dire quelle émotion la plupart des gens penseront que le locuteur peut ressentir, étant donné une phrase ou un court extrait de texte prononcé par le locuteur.

Deux méthodes populaires de traitement des données catégoriques dans l'apprentissage automatique sont la classification multi-classes et multi-étiquettes. Dans la classification multi-classes, chaque instance est assignée à une seule catégorie parmi un ensemble prédéfini de classes mutuellement exclusives. Un exemple de problème multi-classe est l'analyse des sentiments, qui consiste à classer un texte comme bon, négatif ou neutre. Les étiquettes ne sont pas mutuellement exclusives dans la classification multi-étiquettes, cependant, puisqu'une instance peut faire partie de plus d'une catégorie en même temps (Yen et al., 2016). Ceci est particulièrement utile pour des tâches telles que la reconnaissance des émotions, où un seul texte peut simultanément transmettre plusieurs émotions, comme la surprise et la joie. La classification multi-étiquettes utilise fréquemment l'activation sigmoïde, tandis que la classification multi-classes utilise généralement l'activation softmax.

Dans cet article, nous avons présenté Trans-Sent, un modèle d'extraction de sentiment basé sur Transformer pour extraire des émotions multi-étiquettes à partir de données textuelles. Il utilise divers modèles BERT pré-entraînés pour chaque langue afin de générer des émotions (Acheampong et al., 2021) et de classer les étiquettes d'émotions. Certaines mesures de prétraitement sont utilisées sur les données d'entraînement, puis elles sont suréchantillonnées, car la plupart du temps le jeu de données est déséquilibré pour diverses étiquettes d'émotions. Ensuite, des extractions de caractéristiques et une ingénierie des caractéristiques sont effectuées pour extraire les contextes au niveau des phrases. Enfin, différents modèles BERT pré-entraînés sont utilisés pour extraire les émotions.

## 2 Jeu de données

BRIGHTER (Muhammad et al., 2025) est une collection à grande échelle d’ensembles de données de reconnaissance d’émotions multi-étiquettes couvrant 28 langues, avec un fort accent sur les langues à faibles ressources d’Afrique, d’Asie, d’Europe de l’Est et d’Amérique latine. Contrairement à de nombreux ensembles de données existants qui se concentrent principalement sur les langues à ressources élevées, BRIGHTER a été spécifiquement développé pour combler cette lacune. L'ensemble de données comprend des échantillons de texte provenant de divers domaines, y compris les plateformes de médias sociaux comme Twitter, Reddit et Weibo, ainsi que des articles de presse, des textes littéraires, des récits personnels et des discours. Chaque instance de texte est annotée par des locuteurs parlant couramment et étiquetée avec une ou plusieurs des six émotions de base - joie, tristesse, colère, peur, surprise et dégoût - ainsi qu'une catégorie neutre. L’ensemble de données a été soigneusement sélectionné par prétraitement, mesures de contrôle de la qualité et évaluations de la fiabilité afin d’en assurer l’exactitude. En rendant ce jeu de données accessible au public, les auteurs espèrent encourager la recherche sur la reconnaissance des émotions dans diverses langues et contextes culturels, améliorant ainsi l'inclusivité et l'efficacité des applications de TAL (Muhammad et al., 2025).

EthioEmo (Belay et al., 2025) est un autre ensemble de données de classification des émotions multi-étiquettes spécialement conçu pour quatre langues éthiopiennes: amharique, afan oromo, somali et tigrinya. Il comprend six émotions de base—colère, dégoût, peur, joie, tristesse et surprise—ainsi qu'une classe neutre. L'ensemble de données a été construit à l'aide de textes collectés à partir de plusieurs sources, notamment Twitter (X), les commentaires Facebook, les commentaires YouTube et les titres d'actualité, assurant une gamme variée de contenus émotionnellement expressifs. Pour maintenir une qualité d'annotation élevée, des locuteurs natifs ont été employés pour étiqueter les données.

Dans ce contexte, les organisateurs de la tâche ont proposé un modèle de référence dans le document de description de la tâche (Muhammad et al., 2025) pour toutes les langues. Mais nous avons participé à la tâche pour 7 langues – amharique, allemand, anglais, hindi, marathi, russe, roumain. Dans le jeu de données, il y a des ensembles d'entraînement, de développement et de test de données textuelles. Initialement, les données d'entraînement étaient étiquetées avec les émotions, mais les données de développement et de test n'avaient que des textes non étiquetés. Plus tard, les organisateurs ont également publié la version étiquetée de l'ensemble de développement. Nous avons utilisé à la fois les données d'entraînement et de développement étiquetées pour entraîner notre modèle et testé la performance du modèle avec l'ensemble de test de données.

## 3 Aperçu du système

Trans-Sent, notre système est construit sur BERT (Bidirectional Encoder Representations from Transformers), affiné pour la classification d'émotions multi-étiquettes. Initialement, nous avons expérimenté avec des techniques traditionnelles d'apprentissage automatique (Siam et al., 2022), utilisant des plongements TF-IDF avec des modèles tels que la régression logistique, les arbres décisionnels et la forêt d'arbres décisionnels, etc. Pour gérer la nature multi-étiquettes de la tâche, nous avons appliqué les techniques Label Powerset et Classifier Chaining (Dembczynski et al., 2012), qui, malgré la fourniture de prédictions structurées, se sont avérées inefficaces en raison de leur incapacité à capturer la signification sémantique et le contexte des mots. L'architecture de notre modèle Trans-Sent proposé est présentée sur la Figure 1.

p02-01.png

Figure 1 : L'architecture de l'approche proposée, Trans-Sent

p03-01.png

Figure 2 : Tokenisation, masque d'attention et encodage des étiquettes avec un exemple.

Le problème principal que nous avons rencontré était que les modèles traditionnels s'appuyaient sur des représentations basées sur la fréquence des mots, ce qui posait problème avec les échantillons de texte incomplets ou ambigus. Étant donné que les émotions sont fortement dépendantes du contexte et souvent co-occurrentes, nous avions besoin d'un modèle capable de comprendre les nuances sémantiques et les dépendances bidirectionnelles. Cela nous a conduit à passer à une approche basée sur BERT, en tirant parti des modèles pré-entraînés tels que bert-base-uncased, ai-forever / ruBert-base, etc. et en les ajustant pour notre tâche spécifique. La méthodologie derrière le fonctionnement de Trans-Sent est expliquée ci-dessous.

## 3.1 Prétraitement des données

Quelques techniques de prétraitement des données sont appliquées avant d'alimenter le texte dans le modèle, telles que le nettoyage de données, la tokenisation, le formatage des entrées et le codage de niveau. La suppression des caractères spéciaux, la mise en minuscules, la normalisation de la ponctuation sont utilisées pour le nettoyage du texte et les tokenizers, tels que le tokenizer WordPiece pour le modèle bert-base-uncased, sont utilisés pour la tokenisation. Chaque échantillon de texte ou jeton est converti en 'input_id's' et 'attention-masks'. Les phrases tokenisées sont converties en forme numérique et un masque d'attention est introduit pour indiquer les jetons valides (1) et le remplissage (0). Enfin, un codage one-hot est effectué pour obtenir les émotions multi-étiquettes, c'est-à-dire qu'une seule phrase peut avoir plusieurs 1 et 0 pour différentes émotions. Les différentes étapes du prétraitement des données sont expliquées à la figure 2 avec un exemple.

## 3.2 Suréchantillonnage

Les ensembles de données d'apprentissage pour les différentes langues sont déséquilibrés, c'est-à-dire que certaines étiquettes apparaissent beaucoup plus fréquemment que d'autres. La technique de suréchantillonnage est utilisée pour améliorer les performances et éliminer le biais des modèles entraînés par ces données. À titre d'exemple, l'ensemble de données d'entraînement en anglais (eng) est très déséquilibré et est illustré à la figure 3. L'une des méthodes les plus courantes, la Synthetic Minority Over-sampling Technique (SMOTE) (Chawla et al., 2002), est utilisée par nous pour effectuer le suréchantillonnage. Il se concentre sur la génération d'échantillons synthétiques près de la limite de décision pour améliorer la séparabilité de classe. Cela élimine la possibilité que notre modèle devienne biaisé pour n'importe quelle étiquette.

p03-02.png

Figure 3 : Données d'entraînement déséquilibrées pour l'anglais

## 3.3 Architecture du modèle BERT

BERT est un modèle basé sur un transformeur (Tang et al., 2020) qui utilise l'auto-attention bidirectionnelle, ce qui lui permet de traiter les mots en contexte plutôt qu'isolément. L'architecture de BERT (Devlin et al., 2019) se compose de plusieurs couches de mécanismes d'auto-attention, ce qui la rend très efficace pour les tâches nécessitant une compréhension linguistique approfondie. Notre implémentation utilise le modèle BertForSequenceClassification, qui se compose d'un encodeur BERT, d'une couche Dropout et d'une tête de classifieur, une couche linéaire entièrement connectée qui mappe les plongements BERT de 768 dimensions à cinq/six neurones de sortie, correspondant aux cinq/six étiquettes d'émotion possibles. Différents modèles BERT pré-entraînés utilisés pour sept langues différentes sont mentionnés dans le tableau 1.

p04-01.png

Tableau 1: Liste des modèles BERT pré-entraînés utilisés pour différentes langues.

## 4 Configuration expérimentale

Pour ajuster finement le modèle basé sur BERT pour la classification d'émotions multi-étiquettes, nous avons employé une stratégie d'entraînement structurée conçue pour optimiser les performances tout en empêchant le surapprentissage. Le processus d'optimisation a été réalisé en utilisant l'optimiseur AdamW, une variante améliorée d'Adam qui inclut une correction de décroissance des poids pour atténuer la sur-régularisation des paramètres importants. Le taux d'apprentissage a été fixé à 2e-5, une valeur couramment utilisée pour l'ajustement fin des modèles basés sur des transformeurs, assurant un compromis équilibré entre la vitesse de convergence et la stabilité. Une taille de lot de 8 a été choisie, en tenant compte des contraintes computationnelles de l'entraînement de modèles transformeurs à grande échelle tout en maintenant un nombre suffisant d'échantillons pour chaque mise à jour de gradient.

Pour assurer un apprentissage efficace, le modèle a été entraîné pendant 3 époques, car des expériences préliminaires ont indiqué que les performances se stabilisaient au-delà de ce point, et des époques supplémentaires ont conduit à une amélioration minimale tout en augmentant le risque de surapprentissage. La décroissance des poids a été fixée à 0,01 pour réguler les paramètres du modèle et réduire l'effet des caractéristiques moins significatives, améliorant ainsi la généralisation.

## 5 Résultats et analyse

## 5.1 Métrique d'évaluation

Pour l'évaluation, nous avons mis en œuvre une stratégie d'évaluation par époque, où la performance du modèle était évaluée à la fin de chaque époque à l'aide de métriques de classification standard telles que le score F1 macro et le score F1 micro. Cette approche nous a permis de surveiller la progression de l'apprentissage du modèle, de détecter un éventuel surapprentissage ou sous-apprentissage, et d'ajuster les hyperparamètres si nécessaire. La sélection finale du modèle était basée sur le point de contrôle le mieux performant, garantissant une généralisation optimale aux données non vues.

## 5.2 Résultats

Initialement, l'entraînement est effectué sur les données d'entraînement et les résultats sont vérifiés pour le jeu de données de développement, les résultats sont soumis via le portail et ensuite un score est généré par l'organisateur selon le macro F1 et affiché sur le classement. Une fois cette phase terminée, la version finale étiquetée de l'ensemble de données de développement pour toutes les langues est également publiée. Pour la phase finale, nous avons utilisé des ensembles de données d’entraînement et de développement étiquetés pour entraîner notre modèle et tester ses performances pour les données de test. La performance de Trans-Sent est présentée sous forme de tableau dans le Tableau 2.

p04-02.png

Tableau 2 : Performance de Trans-Sent pour différentes langues sur les données de test

Le résultat montre les performances de notre modèle pour différentes étiquettes, ainsi que le score F1 micro et macro. Les organisateurs ont choisi le score Macro F1 comme score final de n'importe quel modèle. Et sur cette base, le classement final est publié par eux. Trans-Sent a obtenu des résultats raisonnablement bons, avec son meilleur classement pour la langue russe, et s'est classé 9e parmi toutes les équipes classées.

## 5.3 Analyse

À partir des résultats du tableau 2, nous observons que les différentes langues présentent des performances variables dans la classification des émotions multi-étiquettes. Les scores F1 macro indiquent que des langues comme le russe (0,8829), le marathi (0,8029) et le hindi (0,8244) ont de meilleures performances, tandis que des langues comme l'allemand (0,4797) et l'amharique (0,547) sont à la traîne. Plusieurs facteurs contribuent à ces différences:

## A) Complexité morphologique

Certaines langues ont une grammaire et une morphologie complexes, ce qui rend plus difficile la généralisation des modèles. Par exemple, l'allemand a des mots composés et un ordre des mots flexible, ce qui pourrait rendre les structures de phrase plus ambiguës pour les modèles de classification des émotions. D'autre part, le hindi a des modèles syntaxiques plus prévisibles, ce qui a contribué à de meilleurs résultats.

## B) Prise en charge par les modèles pré-entraînés

Les langues disposant de plus de ressources en TAL et de plongements pré-entraînés (comme l'anglais, le russe et le hindi) bénéficient d'une meilleure compréhension contextuelle. Au contraire, pour la langue Marathi, le modèle pré-entraîné manque diverses compréhensions contextuelles, ce qui entraîne une baisse de performance pour cette langue.

## C) Représentation des émotions à travers les cultures

L'expression émotionnelle varie selon la culture. Certaines langues peuvent avoir des distinctions plus claires entre les émotions, tandis que d'autres peuvent utiliser les mêmes mots pour de multiples états émotionnels. Par exemple, en russe et en hindi, les mots chargés d'émotion pourraient être plus explicitement définis, aidant la classification.

## D) Les défis de la tokenisation

Les langues à flexions riches et à systèmes d'écriture complexes (comme l'amharique) rencontrent des difficultés de tokenisation, entraînant des plongements sous-optimaux.

En revanche, les langues avec une tokenisation plus simple (comme le russe et l'hindi) permettent au modèle de capturer le sens plus efficacement.

## 6 Conclusion

Nous avons présenté Trans-Sent, un modèle basé sur Transformer pour la détection d'émotions multi-étiquettes dans la tâche 11 de SemEval-2025, exploitant des modèles BERT pré-entraînés pour classer la joie, la tristesse, la colère, la peur, la surprise et le dégoût dans sept langues. Notre approche a combiné le prétraitement des données, le suréchantillonnage basé sur SMOTE et l'ajustement fin, obtenant des résultats compétitifs, le russe se classant neuvième au classement général. Les performances variaient selon les langues en raison de la complexité morphologique, de la disponibilité des modèles pré-entraînés, des nuances culturelles et des défis de tokenisation. Alors que le russe, le marathi et le hindi ont bien performé, l'allemand et l'amharique ont rencontré des difficultés en raison de la complexité grammaticale et des structures de phrases ambiguës. Nous avons également souligné l'impact du déséquilibre des données, certaines émotions apparaissant plus fréquemment que d'autres, influençant l'exactitude de la classification. Les modèles d'apprentissage automatique traditionnels ont peiné avec les nuances de la classification multi-étiquettes, réaffirmant l'efficacité des architectures basées sur les transformeurs.

Malgré ses points forts, Trans-Sent a des possibilités d’amélioration. Les travaux futurs pourraient explorer une meilleure augmentation de données, l'apprentissage interlingue et les modèles d'ensemble pour affiner la classification. De plus, l'incorporation de modèles contextuels et de données multimodales pourrait améliorer l'exactitude. L'extension aux langues peu dotées par le biais d'un ajustement fin spécifique au domaine est une autre direction prometteuse.

## Notes

1 https://huggingface.co/models

## Références

Wiebe, J., Wilson, T., & Cardie, C. (2005). Annotating expressions of opinions and emotions in language. Language resources and evaluation, 39,165-210.

Mohammad, S., Bravo-Marquez, F., Salameh, M., & Kiritchenko, S. (2018, June). Semeval-2018 task 1: Affect in tweets. In Proceedings of the 12th international workshop on semantic evaluation (pp. 1-17).

Mohammad, S. M. (2022). Best practices in the creation and use of emotion lexicons. arXiv preprint arXiv:2210.07206.

Yen, I. E. H., Huang, X., Ravikumar, P., Zhong, K., & Dhillon, I. (2016, June). Pd-sparse: A primal and dual sparse approach to extreme multiclass and multilabel classification. In International conference on machine learning (pp. 3069-3077). PMLR.

Acheampong, F. A., Nunoo-Mensah, H., & Chen, W. (2021). Transformer models for text-based emotion detection: a review of BERT-based approaches. Artificial Intelligence Review, 54(8), 5789-5829.

Muhammad, S. H., Ousidhoum, N., Abdulmumin, I., Wahle, J. P., Ruas, T., Beloucif, M., de Kock, C., Surange, N., Teodorescu, D., Ahmad, I. S., Adelani, D. I., Aji, A. F., Ali, F. D. M. A., Alimova, I., Araujo, V., Babakov, N., Baes, N., Bucur, A.-M., Bukula, A., … Mohammad, S. M. (2025). BRIGHTER: BRIdging the gap in human-annotated textual emotion recognition datasets for 28 languages. arXiv.

Belay, T. D., Azime, I. A., Ayele, A. A., Sidorov, G., Klakow, D., Slusallek, P., Kolesnikova, O., & Yimam, S. M. (2025). Evaluating the capabilities of large language models for multi-label emotion understanding. Proceedings of the 31st International Conference on Computational Linguistics, 3523–3540. Association for Computational Linguistics.

Muhammad, S. H., Ousidhoum, N., Abdulmumin, I., Yimam, S. M., Wahle, J. P., Ruas, T., Beloucif, M., De Kock, C., Belay, T. D., Ahmad, I. S., Surange, N., Teodorescu, D., Adelani, D. I., Aji, A. F., Ali, F., Araujo, V., Ayele, A. A., Ignat, O., Panchenko, A., Zhou, Y., & Mohammad, S. M. (2025). SemEval Task 11: Bridging the gap in text-based emotion detection. Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025). Association for Computational Linguistics.

Siam, A. I., Soliman, N. F., Algarni, A. D., Abd ElSamie, F. E., & Sedik, A. (2022). Deploying machine learning techniques for human emotion detection. Computational intelligence and neuroscience, 2022(1), 8032673.

Dembczyński, K., Waegeman, W., & Hüllermeier, E. (2012). An analysis of chaining in multi-label classification. In ECAI 2012 (pp. 294-299). IOS Press.

Chawla, N. V., Bowyer, K. W., Hall, L. O., & Kegelmeyer, W. P. (2002). SMOTE: synthetic minority over-sampling technique. Journal of artificial intelligence research, 16,321-357.

Tang, T., Tang, X., & Yuan, T. (2020). Fine-tuning BERT for multi-label sentiment analysis in unbalanced code-switching text. IEEE Access, 8, 193248-193256.

Devlin, J., Chang, M. W., Lee, K., & Toutanova, K. (2019, June). Bert: Pre-training of deep bidirectional transformers for language understanding.

In Proceedings of the 2019 conference of the North American chapter of the association for computational linguistics: human language technologies, volume 1 (long and short papers) (pp. 4171-4186).

## A Annexe

## A.1 Résultat sur l'ensemble de développement

Comme mentionné précédemment, les organisateurs de la tâche ont fourni un jeu de données, qui se compose des ensembles d'entraînement, de développement et de test. Initialement, nous avons entraîné notre modèle sur l'ensemble d'entraînement, puis testé le modèle sur l'ensemble de développement. Il devient finalement étiqueté et génère un fichier .csv. Pour vérifier les performances, c'est-à-dire l'exactitude, le micro F1 et le macro F1, etc., du modèle, ce fichier a été soumis au portail. Enfin, un score a été généré. Sur la base de ces scores, notre modèle a été mis à jour techniquement. Au cours de cela, nous avons obtenu le résultat mentionné dans le tableau 3. Nous avons participé pour 4 langues seulement.

On observe que les résultats sont assez similaires pour l'ensemble de développement et notre résultat final, que nous avons obtenu pour l'ensemble de test. Seulement pour le texte en marathi, une baisse significative des performances est observée, car le score F1 macro diminue. Pour le jeu de test, nous avons obtenu un score macro F1 de 0,8029, mais sur le jeu de développement, il était de 0,9066. Bien qu'il soit très difficile d'analyser cette baisse de performance, nous avons souligné quelques raisons probables à cela dans la section d'analyse. Le manque de prise de conscience contextuelle du modèle pré-réglé sur la langue marathi, les différences culturelles sur les émotions pour diverses personnes parlant marathi sont quelques-unes des raisons que nous pouvons énumérer ici.

p06-01.png

Tableau 3 : Performance de Trans-Sent pour différentes langues sur l'ensemble de développement
