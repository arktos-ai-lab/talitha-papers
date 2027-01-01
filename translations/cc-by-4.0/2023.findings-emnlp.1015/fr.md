> Machine translation (fr) of "T-Projection: High Quality Annotation Projection for Sequence Labeling Tasks" by Iker García-Ferrero, Rodrigo Agerri, German Rigau, https://aclanthology.org/2023.findings-emnlp.1015/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## T-Projection: Projection d'annotation de haute qualité pour les tâches d'étiquetage de séquence

Iker García-Ferrero, Rodrigo Agerri, German Rigau

**Affiliations**  
Iker García-Ferrero  
Rodrigo Agerri  
German Rigau  
HiTZ Center - Ixa, University of the Basque Country UPV/EHU  


## Résumé

En l'absence de données étiquetées facilement disponibles pour une tâche donnée d'étiquetage de séquences et une langue, la projection d'annotation a été proposée comme l'une des stratégies possibles pour générer automatiquement des données annotées. La projection d'annotation a souvent été formulée comme la tâche de transporter, sur des corpus parallèles, les étiquettes appartenant à un segment donné dans la langue source vers son segment correspondant dans la langue cible. Dans cet article, nous présentons T-Projection, une nouvelle approche pour la projection d'annotations qui tire parti de grands modèles de langage texte-à-texte pré-entraînés et d'une technologie de traduction automatique de pointe. T-Projection décompose la tâche de projection d'étiquettes en deux sous-tâches : (i) Une étape de génération de candidats, dans laquelle un ensemble de candidats de projection utilisant un modèle T5 multilingue est généré et, (ii) une étape de sélection de candidats, dans laquelle les candidats générés sont classés en fonction des probabilités de traduction. Nous avons mené des expériences sur les tâches intrinsèques et extrinsèques dans 5 langues indo-européennes et 8 langues africaines à faibles ressources. Nous démontrons que T-projection surpasse largement les méthodes de projection d'annotation précédentes. Nous pensons que T-Projection peut aider à atténuer automatiquement le manque de données d'entraînement de haute qualité pour les tâches d'étiquetage de séquences. Le code et les données sont disponibles publiquement.

## 1 Introduction

La performance des méthodes d’apprentissage automatique supervisé pour le traitement du langage naturel, y compris les modèles avancés de neurones profonds (Devlin et al., 2019; Conneau et al., 2020; Xue et al., 2021; Zhang et al., 2022), dépend fortement de la disponibilité de données d’entraînement annotées manuellement. En outre, les modèles supervisés montrent une diminution significative des performances lorsqu'ils sont évalués dans des contextes hors domaine (Liu et al., 2021). Cela signifie que pour obtenir des résultats optimaux, il faudrait générer manuellement des données annotées pour chaque domaine d'application et chaque langue, une tâche irréalisable en termes de coût monétaire et d'effort humain. En conséquence, pour la majorité des langues dans le monde, la quantité de données annotées manuellement pour de nombreuses tâches en aval est tout simplement inexistante (Joshi et al., 2020).

p01-01.png

Figure 1: Méthode en deux étapes de T-Projection pour projeter des annotations d'étiquetage de séquence dans plusieurs langues.

L'émergence des modèles de langage multilingues (Devlin et al., 2019; Conneau et al., 2020) permet un transfert interlingue zero-shot. Un modèle affiné sur une langue, généralement l'anglais, peut être directement appliqué à d'autres langues cibles. Cependant, de meilleurs résultats peuvent être obtenus soit en traduisant par machine les données d’apprentissage de l’anglais dans les langues cibles, soit, à l’inverse, en traduisant les données de test de la langue cible en anglais (Hu et al., 2020; Artetxe et al., 2023).

Les tâches d'étiquetage de séquences, qui impliquent des annotations au niveau des segments, nécessitent une étape supplémentaire appelée projection d'annotation. Cette étape consiste à identifier, dans la phrase traduite, la séquence de mots qui correspond aux segments étiquetés dans le texte source (Yarowsky et al., 2001; Ehrmann et al., 2011). La majorité des travaux antérieurs publiés sur cette ligne de recherche explore l'application des alignements de mots (Ehrmann et al., 2011). Cependant, les méthodes de projection basées sur les alignements de mots ont donné des résultats mitigés, car elles produisent souvent des projections d'annotation partielles, incorrectes ou manquantes (García-Ferrero et al., 2022). Cela est dû au fait que les alignements de mots sont calculés sur une base mot par mot en s'appuyant sur les co-occurrences de mots ou la similarité entre les représentations vectorielles de mots. C'est-à-dire, sans prendre en considération les segments étiquetés ou les catégories à projeter. D'autres techniques ont également été proposées, telles que l'ajustement fin des modèles de langage dans la tâche de projection de segments (Li et al., 2021), la traduction des segments étiquetés indépendamment de la phrase (Zhou et al., 2022) ou l'inclusion de marqueurs lors de l'étape de traduction automatique (Chen et al., 2023). Cependant, la projection automatique des annotations reste un défi ouvert et difficile.

Dans cet article, nous présentons T-Projection, une nouvelle approche pour projeter automatiquement des annotations d'étiquetage de séquences à travers les langues. Notre méthode est illustrée par la figure 1. Nous divisons la tâche de projection des annotations en deux étapes. Tout d'abord, nous utilisons le modèle texte-à-texte mT5 (Xue et al., 2021) pour générer un ensemble de candidats de projection dans la phrase cible pour chaque catégorie étiquetée dans la phrase source. Cette étape exploite les catégories étiquetées ainsi que les capacités interlingues des grands modèles de langage multilingues pré-entraînés. Deuxièmement, nous classons les candidats en fonction de la probabilité d'être générés comme une traduction des segments sources. Nous utilisons les modèles de TA de pointe M2M100 (Fan et al., 2021) et NLLB200 (Costa-jussà et al., 2022) pour calculer les probabilités de traduction (Vamvas et Sennrich, 2022).

Nous réalisons une évaluation intrinsèque sur trois tâches différentes, l'Extraction de Cibles d'Opinion (OTE), la reconnaissance d'entités nommées (NER) et l'extraction d'arguments (AM), et cinq langues cibles différentes (français, allemand, italien, russe et espagnol). Dans cette évaluation, nous comparons les projections d'étiquettes générées par divers systèmes avec des annotations projetées manuellement. En moyenne, T-Projection améliore les méthodes actuelles de projection d'annotation de l'état de l'art de plus de 8 points en score F1, ce qui constitue un bond en avant significatif en termes de qualité par rapport aux approches précédentes de projection d'étiquettes. En outre, nous avons effectué une évaluation des tâches NER dans le monde réel impliquant huit langues africaines à faibles ressources. Dans cette évaluation en aval, T-Projection a surpassé les autres méthodes de projection d'annotation de 3,6 points en score F1.

## 2 Contexte

Alors que la plupart des approches précédentes pour l'annotation par projection sont basées sur l'application d'alignements de mots, d'autres techniques ont également été explorées.

## 2.1 Méthodes d'alignement des mots

Ehrmann et al. (2011) utilisent l'alignement statistique des phrases pour projeter les étiquettes anglaises d'un corpus multi-parallèle dans les langues cibles. Au lieu d'utiliser des étiquettes discrètes, Wang et Manning (2014) projettent les espérances du modèle dans le but de faciliter le transfert de l'incertitude du modèle entre les langues. Ni et al. (2017) visent à filtrer les données de bonne qualité marquées par projection à partir de données bruyantes en proposant un ensemble d’heuristiques. D'autres travaux ont proposé d'utiliser les alignements de mots générés par Giza++ (Och et Ney, 2003) pour projeter des données étiquetées parallèles de plusieurs langues dans une seule langue cible (Agerri et al., 2018). Fei et al. (2020) utilisent les probabilités d'alignement de mots calculées avec FastAlign (Dyer et al., 2013) et les distributions de tags POS des mots source et cible pour projeter à partir du corpus source dans un corpus traduit automatiquement en langue cible. Enfin, García-Ferrero et al. (2022) proposent une méthode de projection d'annotation basée sur la traduction automatique et AWESOME (Dou et Neubig, 2021), des alignements de mots basés sur Transformer pour projeter automatiquement des jeux de données de l'anglais vers d'autres langues.

## 2.2 Autres méthodes de projection

En ce qui concerne les méthodes de projection qui n'utilisent pas les alignements de mots, Jain et al. (2019) génèrent d'abord une liste de candidats de projection par similarité orthographique et phonétique. Ils choisissent le meilleur candidat correspondant en fonction des statistiques de distribution dérivées de l'ensemble de données. Xie et al. (2018) proposent une méthode pour trouver des traductions de mots basées sur des plongements lexicaux bilingues. Li et al. (2021) utilisent un modèle XLM-RoBERTa (Conneau et al., 2020) entraîné avec la partie étiquetée source d'un corpus parallèle pour étiqueter la partie cible du corpus. Ensuite, ils entraînent un nouveau modèle amélioré avec les deux parties étiquetées. Zhou et al. (2022) remplacent d'abord les séquences étiquetées par un token de substitution dans la phrase source. Deuxièmement, ils traduisent séparément la phrase avec les espaces réservés et les segments étiquetés dans les phrases cibles. Enfin, ils remplacent les placeholders dans la phrase traduite par la traduction des séquences étiquetées. Chen et al. (2023) effectuent conjointement la traduction et la projection en insérant des marqueurs spéciaux autour des segments étiquetés dans la phrase source. Pour améliorer l'exactitude de la traduction et réduire les artefacts de traduction, ils ajustent finement le modèle de traduction avec un jeu de données synthétique de protection des étiquettes.

Pour résumer, les travaux précédents ne tirent pas parti de toutes les informations disponibles lors de l'exécution de la projection d'annotation. Par exemple, les modèles d'alignement de mots ne prennent pas en compte les segments étiquetés et leurs catégories lors de la génération de l'alignement. Au lieu de cela, ils s'appuient simplement sur des informations concernant les co-occurrences de mots ou la similarité entre les représentations de mots. Ces techniques basées sur MT pour générer la partie cible du corpus parallèle ignorent les connaissances supplémentaires que le modèle MT code. De plus, les méthodes qui utilisent les modèles de TA pour la traduction et la projection introduisent souvent des artefacts de traduction, ce qui peut affecter la qualité et l'exactitude des projections. En revanche, notre méthode T-Projection exploite à la fois les segments étiquetés et leurs catégories ainsi que les probabilités de traduction pour produire des projections d'annotation de haute qualité.

## 3 T-Projection

Étant donnée une phrase source dans laquelle nous avons des séquences de mots étiquetées avec une classe, et sa phrase parallèle dans une langue cible, nous voulons projeter les étiquettes de la source vers la cible. Comme illustré dans la Figure 1, T-Projection met en œuvre deux étapes principales. Tout d'abord, un ensemble de candidats de projection dans la phrase cible sont générés pour chaque séquence étiquetée dans la phrase source. Deuxièmement, chaque candidat de projection est classé à l'aide d'un modèle de traduction automatique. Plus précisément, les candidats sont notés en fonction de la probabilité d'être générés comme une traduction des séquences étiquetées de la source. Alors que l'étape de génération de candidats exploite les segments étiquetés et leurs catégories dans la phrase source ainsi que les capacités zero-shot interlingues des grands modèles de langage multilingues pré-entraînés, l'étape de sélection de candidats applique la technologie TA état de l'art pour trouver les candidats de projection qui constituent la meilleure traduction pour chaque segment étiqueté source. Comme le démontre notre évaluation empirique dans les Sections 5 et 6, nous pensons que ces deux techniques tirent parti à la fois des informations et des connaissances disponibles dans le texte annoté et les modèles de langage, nous permettant ainsi d'obtenir de meilleures projections d'annotation. Ces deux étapes sont décrites en détail dans les deux sous-sections suivantes.

p03-01.png

Figure 2 : Illustration de l'étape de génération de candidats. Pour chaque étiquette, nous générons un ensemble de candidats probables.

## 3.1 Génération de candidats

Lorsque nous essayons de projeter des séquences étiquetées à partir de certaines données sources dans son ensemble de données cible parallèle, nous nous attendons à ce que la source et la cible contiennent le même nombre de séquences étiquetées avec la même catégorie. Par exemple, étant donné la phrase source anglaise "<Person>Obama</Person> went to <Location>New York</Location>" et sa phrase cible espagnole parallèle non étiquetée "Obama fue a Nueva York", nous nous attendrions à trouver les mêmes deux entités (personne et lieu) dans la phrase cible. Pour résoudre la tâche de génération de candidats, nous effectuons l'ajustement fin du modèle texte-à-texte mT5 (Xue et al., 2021) en utilisant un gabarit d'invite de style balise HTML (Huang et al., 2022). Comme l'illustre la Figure 2, l'entrée consiste à concaténer la phrase non étiquetée suivie d'une liste de balises (« <Category>None</Category> ») avec la catégorie de chaque segment étiqueté que nous nous attendons à trouver dans la phrase. Si deux segments ou plus partagent la même catégorie, alors nous ajoutons la balise autant de fois que des segments sont attendus avec cette catégorie.

Contrairement à Huang et al. (2022), nous n'encodons pas les balises de chaque catégorie comme des tokens spéciaux. À la place, nous verbalisons les catégories (c'est-à-dire PER->Person) et utilisons les représentations de tokens déjà existantes dans le modèle. Nous nous attendons à ce que, grâce au pré-entraînement à la modélisation du langage, T5 ait une bonne représentation sémantique de catégories telles que Personne, Lieu, Affirmation, etc.

p04-01.png

Figure 3 : Sélection des candidats : les candidats sont notés en fonction de la probabilité d'être générés comme traduction des séquences initialement étiquetées.

Comme l'illustre la figure 2, nous ajustons mT5 avec l'ensemble de données source étiqueté. Nous entraînons le modèle à remplacer le token None par la séquence de mots de la phrase d'entrée qui correspond à cette catégorie. Nous utilisons la perte d'Entropie Croisée pour l'entraînement.

Lors de l'inférence, nous étiquetons les phrases cibles qui sont des traductions parallèles des phrases sources. Comme la source nous indique combien de segments étiquetés nous devrions obtenir dans la cible, nous utilisons les étiquettes de la phrase source correspondante pour construire les invites. En d'autres termes, notre objectif est d'étiqueter les traductions parallèles des phrases que nous avons utilisées pour l'entraînement. Nous tirons parti des capacités zero-shot interlingues de mT5 pour projeter les étiquettes de la source vers la phrase cible. Les tokens de sortie sont générés de manière autorégressive. Nous utilisons le décodage par recherche de faisceaux avec 100 faisceaux pour générer 100 candidats pour chaque balise d'entrée.

## 3.2 Sélection des candidats

Comme le montre la Figure 3, tous les candidats générés sont regroupés par catégorie. En d'autres termes, si l'étape précédente a généré plusieurs séquences avec la même catégorie (c'est-à-dire deux lieux dans une phrase) alors tous les candidats sont inclus dans un seul ensemble. De plus, tous les candidats qui ne sont pas une sous-séquence de la phrase d'entrée sont filtrés.

Pour chaque segment étiqueté dans la phrase source, nous classons tous les candidats de projection qui partagent la même catégorie que le segment source en utilisant leurs probabilités de traduction (également connues sous le nom d'équivalence de traduction) qui ont été obtenues en appliquant les modèles de TA pré-entraînés M2M100 (Fan et al., 2021) ou NLLB200 (Costa-jussà et al., 2022) et la bibliothèque NMTScore (Vamvas et Sennrich, 2022). Ainsi, étant donné le segment source A et le candidat B, la probabilité de traduction est calculée comme suit (Vamvas et Sennrich, 2022) :

p04-02.png

La probabilité de traduction est normalisée :

p04-03.png

Comme la probabilité de traduction varie en fonction de la direction de la traduction, les scores sont symétrisés en calculant les scores des deux directions de traduction et en en faisant la moyenne:

p04-04.png

Enfin, pour chaque segment étiqueté dans la phrase source, nous choisissons le candidat dans la phrase cible avec la plus grande probabilité de traduction. Une fois qu'un candidat a été sélectionné, ce candidat, et tout autre qui se chevauche avec lui, est retiré de l'ensemble des candidats possibles. De cette façon, nous évitons d'assigner le même candidat dans la cible à deux segments différents dans la source.

## 4 Configuration expérimentale

Afin d'évaluer notre méthode, nous réalisons des évaluations intrinsèques et extrinsèques.

Évaluation intrinsèque : Nous sélectionnons un certain nombre d’ensembles de données qui ont été projetés manuellement de l’anglais vers différentes langues cibles. Les annotations manuelles sont utilisées pour évaluer et comparer T-Projection par rapport aux modèles de projection d'annotations précédents de l'état de l'art. Les résultats sont rapportés en calculant le score F1 habituel utilisé pour l'étiquetage de séquences (Tjong Kim Sang, 2002) dans le but d'évaluer la qualité des projections générées automatiquement par rapport aux projections manuelles.

Évaluation extrinsèque : Dans cette évaluation, nous évaluons la capacité de T-Projection à générer automatiquement des données d'entraînement pour des tâches d'étiquetage de séquences, le NER dans ce cas particulier. Le processus commence par l'utilisation du système de traduction automatique NLLB200 (Costa-jussà et al., 2022) pour traduire des données de l'anglais vers 8 langues africaines peu dotées. Nous projetons ensuite les étiquettes de l'anglais sur les langues cibles respectives. Les jeux de données générés automatiquement sont ensuite utilisés pour entraîner des modèles de NER, qui sont évalués à l'aide d'un ensemble de test relativement petit annoté manuellement. La même procédure est effectuée avec d'autres modèles de projection d'étiquettes de pointe. La comparaison des résultats obtenus est rapportée en termes de score F1.

p05-01.png

Figure 4 : Tâches d'étiquetage de séquences dans nos expériences

## 4.1 Jeux de données

Les jeux de données utilisés correspondent à trois tâches d'étiquetage de séquences qui sont illustrées par la Figure 4.

Opinion Target Extraction (OTE) Étant donné un avis, la tâche consiste à détecter l'expression linguistique utilisée pour faire référence à l'entité évaluée. Nous utilisons les ensembles de données anglais SemEval 2016 Aspect Based Sentiment Analysis (ABSA) (Pontiki et al., 2014). De plus, pour l'évaluation, nous avons également utilisé les versions parallèles pour l'espagnol, le français et le russe générées par traduction automatique et projection manuelle des étiquettes (García-Ferrero et al., 2022).

Reconnaissance d'entités nommées (NER) La tâche NER consiste à détecter les entités nommées et à les classer selon certaines catégories prédéfinies. Nous utilisons un ensemble de données NER parallèles en anglais, espagnol, allemand et italien (Agerri et al., 2018) basé sur les données Europarl (Koehn, 2005). L'annotation manuelle pour les 4 langues a été fournie suivant les lignes directrices du CoNLL 2003 (Tjong Kim Sang, 2002). Dans l’évaluation extrinsèque, nous utilisons MasakhaNER 2.0 (Adelani et al., 2022), un ensemble de données NER annotées par des humains pour 20 langues africaines.

Extraction d'arguments (AM) Dans le jeu de données AbstRCT en anglais, deux types de composants d'argument, les Affirmations et les Prémisses, sont annotés sur des textes médicaux et scientifiques collectés à partir de la base de données MEDLINE (Mayer et al., 2020). Pour l'évaluation, nous avons utilisé son équivalent parallèle en espagnol, qui a été généré en suivant une version adaptée de la méthode décrite ci-dessus pour OTE (Yeginbergenova et Agerri, 2023). Contrairement à la NER et à l'OTE, les séquences dans la tâche AM consistent en de très longues séquences de mots, souvent englobant des phrases entières. Nous utilisons la partition Neoplasm.

## 4.2 Systèmes de référence

Nous expérimentons avec 4 systèmes d'alignement de mots différents. Deux systèmes statistiques, Giza++ (Och et Ney, 2003) et FastAlign (Dyer et al., 2013), sont largement utilisés dans le domaine. Nous évaluons également deux systèmes basés sur Transformer, SimAlign (Jalili Sabet et al., 2020) et AWESOME (Dou et Neubig, 2021), qui s'appuient sur des modèles de langage multilingues pré-entraînés pour générer des alignements. Comme le recommandent les auteurs, nous utilisons BERT multilingue (mBERT) (Devlin et al., 2019) comme ossature. Nous avons testé différents modèles en tant qu'ossature sans amélioration des performances (voir Annexe C). Nous utilisons ces quatre systèmes pour calculer les alignements de mots entre les phrases source et cible et générer les projections d'étiquettes en appliquant l'algorithme publié par García-Ferrero et al (2022).

Nous expérimentons également avec EasyProject (Chen et al., 2023), un système qui effectue conjointement la traduction et la projection en insérant des marqueurs spéciaux autour des segments étiquetés dans la phrase source. Comme ce modèle génère ses propres traductions, il ne convient donc pas à l'évaluation intrinsèque, c'est pourquoi nous ne l'avons utilisé que pour l'évaluation extrinsèque.

Nous avons mis en œuvre deux systèmes de référence supplémentaires à des fins de comparaison. Dans la première base de référence, inspirée de Li et al. (2021), nous utilisons le modèle XLM-RoBERTa (Conneau et al., 2020) de 3 milliards de paramètres (même nombre de paramètres que le modèle mT5 que nous utilisons dans T-Projection) avec une couche de classification de jetons (couche linéaire) au-dessus de chaque représentation de jeton. Nous entraînons le modèle sur le jeu de données source étiqueté et nous prédisons les entités dans les phrases cibles traduites. Le deuxième système de référence adopte une approche de traduction de segments inspirée par Zhou et al. (2022). Nous traduisons les segments étiquetés dans la phrase source en utilisant le modèle pré-entraîné M2M100 à 12 milliards de paramètres et nous les faisons correspondre au segment correspondant dans la phrase cible. Par exemple, étant donné la phrase source étiquetée « I love <Location> New York </Location>. » et la phrase cible « Me encanta Nueva York », nous traduisons le segment New York dans la langue cible, ce qui donne le segment traduit Nueva York qui est ensuite apparié dans la phrase cible. Nous employons la recherche par faisceau pour générer 100 traductions possibles, et nous sélectionnons la plus probable qui correspond à la phrase cible.

## 4.3 Configuration des modèles

Nous utilisons le modèle mT5 pré-entraîné de 3 milliards de paramètres (Xue et al., 2021) pour l'étape de génération de candidats, tandis que les candidats sont sélectionnés à l'aide du modèle de traduction automatique M2M100 de 12 milliards de paramètres (Fan et al., 2021). Dans le cas de MasakhaNER, puisque toutes les langues ne sont pas incluses dans M2M100, nous avons eu recours au modèle NLLB200 de 3 milliards de paramètres (Costa-jussà et al., 2022) à la place, qui a également été utilisé par la méthode EasyProject (Chen et al., 2023). Les deux modèles MT affichent des performances comparables. Pour les réglages détaillés des hyperparamètres, la comparaison des performances de T-Projection en utilisant des modèles de différentes tailles et une comparaison entre les performances de T-Projection en utilisant M2M100 et NLLB200, veuillez vous référer à l'annexe.

## 5 Évaluation intrinsèque

Dans cette section, nous présentons un ensemble d'expériences pour évaluer T-Projection par rapport aux approches état de l'art actuelles pour la projection d'annotation. Nous analysons également séparément les performances des étapes de génération de candidats et de sélection de candidats.

Pour la tâche OTE, nous entraînons T-Projection et XLM-RoBERTa avec l'ensemble d'entraînement anglais ABSA 2016. Nous entraînons également les quatre systèmes d'alignement de mots (à l'exclusion de SimAlign, qui est une méthode non supervisée) en utilisant l'ensemble d'entraînement anglais ainsi que les traductions respectives en tant que corpus parallèles. Nous augmentons les données parallèles avec 50 000 phrases parallèles aléatoires de ParaCrawl v8 (Esplà et al., 2019). Les modèles sont évalués par rapport aux projections manuelles d'étiquettes générées par García-Ferrero et al. (2022). Comme le jeu de données NER basé sur Europarl (Agerri et al., 2018) ne fournit que des données de test pour chaque langue, T-Projection et XLM-RoBERTa sont entraînés en utilisant l'ensemble complet du jeu de données anglais CoNLL 2003 (Tjong Kim Sang, 2002) ainsi que les données de test anglais étiquetées Europarl. Les modèles d'alignement de mots sont à leur tour entraînés avec les phrases parallèles des données NER basées sur Europarl plus 50 000 phrases parallèles extraites d'Europarl v8 (Koehn, 2005). Nous évaluons le modèle par rapport aux annotations manuelles fournies par Agerri et al. (2018). En ce qui concerne l'extraction d'arguments, nous utilisons l'ensemble d'entraînement Neoplasm du jeu de données AbstRCT pour entraîner T-Projection et XLM-RoBERTa, en ajoutant sa traduction espagnole comme corpus parallèles pour les systèmes d'alignement de mots. Comme il s'agit d'un corpus de texte médical, les corpus parallèles sont complétés par 50 000 phrases parallèles issues de la tâche de traduction biomédicale WMT19 (Bawden et al., 2019). Nous évaluons les modèles par rapport aux étiquettes projetées manuellement par Yeginbergenova et Agerri (2023).

## 5.1 Qualité de projection des annotations

Le tableau 1 présente les résultats des jeux de données projetés automatiquement générés par chaque méthode de projection par rapport aux versions projetées par des humains de ces jeux de données. Les systèmes basés sur les alignements de mots obtiennent de bons résultats dans l'ensemble, en particulier ceux utilisant des modèles de langage, à savoir SimAlign et AWESOME. En particulier, AWESOME obtient de bons résultats pour OTE et NER mais très mauvais en AM. L'inspection manuelle des projections a révélé qu'AWESOME a du mal à aligner les articles et les prépositions qui sont inclus dans de longues séquences.

XLM-RoBERTa-xl montre une forte performance interlingue zero-shot. Cependant, les ensembles de données générés sont de qualité inférieure à ceux générés par les systèmes d'alignement de mots. Les résultats de l'approche Span Translation sont assez décevants, surtout lorsqu'il s'agit de traiter les longues séquences de la tâche AM. La traduction des segments étiquetés indépendamment produit des traductions qui, dans de nombreux cas, ne peuvent pas être localisées dans la phrase cible.

Notre méthode T-Projection obtient les meilleurs résultats pour chaque tâche et langue. Dans OTE, elle surpasse chaque autre méthode de plus de 2 points en score F1 moyen sur les trois langues. Cela suggère que T-Projection projette de manière robuste des segments étiquetés dans des données traduites automatiquement. L'évaluation NER est légèrement différente car les données parallèles ont été traduites par des experts humains. Dans ce contexte, T-Projection améliore clairement les résultats d'AWESOME de 4,7 points, ce qui constitue un bond significatif dans la qualité des ensembles de données générés.

Malgré le fait que les systèmes d'alignement de mots aient été entraînés à l'aide de données spécifiques au domaine Europarl, et que la plupart des données d'entraînement utilisées pour T-Projection proviennent du jeu de données CoNLL-2003 (domaine de l'actualité) plus très peu de phrases annotées (699) d'Europarl, T-Projection obtient encore clairement les meilleurs résultats en projection d'étiquettes NER. Cela suggère que notre système peut également être appliqué dans des contextes hors domaine.

Enfin, T-Projection obtient les scores globaux les plus élevés pour l'extraction d'arguments, ce qui signifie que notre approche est particulièrement bonne pour projeter de longues séquences. Ainsi, T-Projection surpasse le deuxième meilleur modèle de 9,4 points dans le score F1. En fait, le résultat de 96,0 F1 obtenu indique que T-Projection projette presque correctement tous les exemples de l'ensemble de données.

p07-01.png

Tableau 1 : Scores F1 pour la projection d'annotation dans les tâches OTE, NER et extraction d'arguments.

Si nous regardons la moyenne sur les trois tâches et les 5 langues, T-Projection améliore de 8,6 points en score F1 les résultats du deuxième meilleur système, SimAlign. Ces résultats constituent une amélioration considérable par rapport à toutes les approches de projection d'annotation précédentes. À notre connaissance, ce sont de loin les meilleurs résultats de projection d'annotation publiés pour l'étiquetage des séquences.

## 5.2 Le rôle des candidats

p07-02.png

Tableau 2 : Scores F1 pour différentes méthodes de génération et de sélection de candidats.

Nous réalisons une série d'expériences pour mesurer la pertinence et les performances des tâches de génération de candidats et de sélection de candidats. Tout d'abord, nous remplaçons mT5 par une approche de génération de candidats basée sur les n-grammes. Nous considérons comme segments candidats tous les n-grammes possibles de taille 1..sentence_length (c.-à-d. « Serves », « really », « good », « sushi », « Serves really »...). Le tableau 2 montre que cette approche se traduit par des performances inférieures par rapport à notre technique utilisant mT5. Les n-grammes sont beaucoup plus bruyants que les candidats générés par mT5, la plupart d'entre eux sont très similaires les uns aux autres, ce qui rend la sélection du bon candidat plus difficile. Ainsi, cette expérience prouve que notre approche de génération de candidats mT5 est cruciale pour obtenir de bonnes performances.

Nous remplaçons également la méthode de sélection des candidats par le candidat le plus probable. En d'autres termes, nous n'utilisons que le faisceau le plus probable généré par mT5 pour étiqueter la phrase cible. Utilisé seul, mT5 obtient des résultats compétitifs, proches de ceux des systèmes d'alignement de mots du tableau 1. Pourtant, la performance moyenne baisse de 9,2 points. Cela confirme en outre que les étapes de génération et de sélection des candidats sont cruciales pour la méthode T-Projection.

Dans une expérience finale, nous définissons une limite supérieure pour la sélection des candidats consistant à supposer que notre modèle sélectionnera toujours la projection correcte contenue parmi les candidats générés. La limite supérieure atteint un score F1 moyen de 98. Ce résultat confirme avec une très grande probabilité que le bon candidat se trouve presque toujours parmi les 100 candidats générés par mT5.

## 6 Évaluation extrinsèque

Dans cette section, nous évaluons la T-projection dans un scénario réel à faibles ressources, à savoir, la reconnaissance d'entités nommées dans les langues africaines. Nous comparons les résultats obtenus par l'entraînement sur des ensembles de données NER générés automatiquement par T-Projection par rapport à ceux projetés automatiquement à l'aide de deux systèmes de projection d'étiquettes de pointe: AWESOME (le deuxième meilleur système NER dans le tableau 1) et EasyProject. Nous utilisons exactement les mêmes paramètres que Chen et al. (2023). Pour chaque langue cible dans MasakhaNER2.0, nous traduisons d'abord le jeu de données CoNLL anglais en utilisant le modèle NLLB-200 à 3 milliards de paramètres. Ensuite, nous projetons les étiquettes anglaises dans la langue cible. Il convient de noter qu'EasyProject effectue ces deux processus en une seule étape. Par la suite, nous entraînons un modèle mDebertaV3 (He et al., 2021) en utilisant les ensembles de données générés automatiquement pour chaque langue cible. Enfin, ce modèle est évalué sur les données de test de référence de MasakhaNER2.0. Nous n'évaluons que les 8 langues de MasakhaNER2.0 prises en charge par mT5. Nous nous concentrons sur les entités nommées faisant référence à la personne, au lieu et à l'organisation.

p08-01.png

Tableau 3: Scores F1 sur MasakhaNER2.0 pour mDebertaV3 entraîné avec des annotations projetées de différents systèmes. "+EN" désigne la concaténation de l'ensemble de données de la langue cible généré automatiquement avec l'ensemble de données source en anglais.

Le tableau 3 présente les résultats des modèles évalués sur les ensembles de test de référence MasakhaNER2.0. Pour la projection T, nous présentons les résultats de l'apprentissage avec les données générées automatiquement pour la langue cible uniquement, et aussi en ajoutant les données CoNLL originales en anglais concaténées avec les données générées automatiquement pour chaque langue cible. Concernant les autres systèmes, nous ne montrons que les premiers résultats, car c'était la seule métrique rapportée par les travaux précédents. Afin d'entraîner et d'évaluer les modèles NER, nous appliquons les mêmes réglages d'hyperparamètres et le même code que les auteurs d'EasyProject.

Les résultats montrent que T-projection obtient des performances supérieures pour sept des huit langues. Notre modèle démontre une différence de performance plus marquée dans les langues agglutinantes telles que l'Igbo et le Shona. Comme décrit dans la Section 5, notre modèle produit des alignements supérieurs par rapport à AWESOME. De l'autre côté, nous avons constaté qu'EasyProject, qui utilise des marqueurs pour la traduction et la projection simultanées, introduit des artefacts de traduction qui entravent les performances du modèle en aval. Ces artefacts sont particulièrement visibles dans les langues agglutinantes, car EasyProject tend à séparer les mots. Par exemple, dans le cas du Shona, considérez la phrase anglaise "[Germany]'s representative to the [European Union]'s veterinary committee [Werner Zwingmann]". Notre système produit la phrase Shona "Mumiriri [weGermany] kukomiti yemhuka [yeEuropean Union] [Werner Zwingmann]", tandis qu'EasyProject produit "Mumiriri we [Germany] ku [European Union] komiti yezvokurapa mhuka [Werner Zwingmann]". Lors de l'entraînement de mDebertaV3 avec des données générées par T-projection, qui préserve les mots agglutinés, nous obtenons de meilleurs résultats par rapport à EasyProject qui introduit des artefacts en séparant les mots agglutinés lors de la traduction et de la projection. Notre système n'est inférieur que dans la langue zouloue; cependant, en moyenne, nous améliorons les résultats de 3,6 points F1. Contrairement aux travaux précédents, nos expériences ont révélé que la concaténation des données anglaises et traduites n'a pas donné de meilleurs résultats, potentiellement en raison de la qualité supérieure des données générées par T-Projection.

À notre connaissance, ce sont les meilleurs résultats zero-shot obtenus pour MasakhaNER2.0, soulignant les avantages significatifs de T-projection pour les tâches de TAL dans les langues peu dotées.

## 7 Remarques conclusives

Dans cet article, nous introduisons T-Projection, une nouvelle méthode de projection d'annotation qui exploite de grands modèles de langage texte-à-texte multilingues pré-entraînés et des systèmes de traduction automatique état de l'art. Nous avons mené des expériences sur des tâches intrinsèques et extrinsèques dans 5 langues indo-européennes et 8 langues africaines. T-projection surpasse clairement les approches de projection d'annotation précédentes, obtenant un nouveau résultat de pointe pour cette tâche.

Une analyse complète montre que les étapes de génération de candidats et de sélection des candidats contribuent de manière cruciale à la performance finale de T-Projection. Les travaux futurs incluent l'ajout de plus de tâches et de langues, notamment celles avec une segmentation différente comme le japonais ou le chinois. Contrairement aux systèmes d'alignement de mots, T-Projection n'a pas besoin de segmenter les mots pour faire la projection, c'est pourquoi nous pensons que notre modèle peut également être compétitif pour projeter des annotations pour de nombreuses paires de langues.

## Limites

Nous évaluons les performances de T-Projection pour projeter des étiquettes dans des tâches d'étiquetage de séquences de l'anglais vers un ensemble de 5 langues indo-européennes et 8 langues africaines. Il serait intéressant d'évaluer les performances pour d'autres familles de langues, ce que nous laissons pour des travaux futurs. Notre modèle nécessite l'entraînement d'un modèle mT5 de 3 milliards de paramètres. Bien que l'entraînement d'un modèle de 3 milliards de paramètres soit coûteux en calcul et nécessite un GPU avec au moins 48 Go de VRAM, la génération automatique d'un jeu de données est une démarche ponctuelle qui aboutit à un jeu de données utilisable pour de nombreuses occasions et applications, et bien moins chère que l'annotation manuelle. De plus, nous pensons que les énormes gains obtenus par la T-Projection justifient les exigences de calcul. Dans tous les cas, nous nous attendons à ce que, grâce au développement rapide des matériels informatiques, le coût de T-Projection soit réduit dans un avenir proche. D'un point de vue logiciel, les récentes avancées comme la quantification en 4 bits / 8 bits (Dettmers et al., 2022b,a ; Frantar et al., 2022) et l'adaptation de rang faible (Hu et al., 2022) ont le potentiel de réduire les exigences matérielles de T-Projection.

## Remerciements

Ce travail a été partiellement soutenu par le centre HiTZ et le Gouvernement Basque (financement du groupe de recherche IT-1805-22). Nous reconnaissons également le financement des projets suivants: (i) DeepKnowledge (PID2021-127777OB-C21) MCIN/AEI/10.13039/501100011033 et ERDF A way of making Europe ; (ii) Disargue (TED2021-130810B-C21), MCIN/AEI/10.13039/501100011033 et NextGenerationEU/PRTR de l'Union européenne ; (iii) Antidote (PCI2020-120717-2), MCIN/AEI/10.13039/501100011033 et NextGenerationEU/PRTR de l'Union européenne ; (iv) DeepR3 (TED2021-130295B-C31) par MCIN/AEI/10.13039/501100011033 et le programme NextGeneration de l'UE EU/PRTR. Rodrigo Agerri est actuellement titulaire de la bourse RYC-2017-23647 (MCIN/AEI/10.13039/501100011033 et par ESF Investing in your future). Iker García-Ferrero est soutenu par une bourse de doctorat du Gouvernement basque (PRE_2022_2_0208).

## Notes

1 https://github.com/ikergarcia1996/T-Projection

2 https://github.com/ZurichNLP/nmtscore

3 https://github.com/ikergarcia1996/Easy-Label-Projection

4 https://huggingface.co/google/mt5-xl

5 https://huggingface.co/facebook/m2m100-12B-last-ckpt

6 https://github.com/masakhane-io/masakhane-ner/blob/main/MasakhaNER2.0/scripts/mdeberta.sh

## Références

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Rodrigo Agerri, Yiling Chung, Itziar Aldabe, Nora Aranberri, Gorka Labaka, and German Rigau. 2018. Building named entity recognition taggers via parallel corpora. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Mikel Artetxe, Vedanuj Goswami, Shruti Bhosale, Angela Fan, and Luke Zettlemoyer. 2023. Revisiting machine translation for cross-lingual classification. CoRR, abs/2305.14240.

Mikel Artetxe and Holger Schwenk. 2019. Massively multilingual sentence embeddings for zero-shot cross-lingual transfer and beyond. Transactions of the Association for Computational Linguistics, 7:597–610.

Rachel Bawden, Kevin Bretonnel Cohen, Cristian Grozea, Antonio Jimeno Yepes, Madeleine Kittner, Martin Krallinger, Nancy Mah, Aurelie Neveol, Mariana Neves, Felipe Soares, Amy Siu, Karin Verspoor, and Maika Vicente Navarro. 2019. Findings of the WMT 2019 biomedical translation shared task: Evaluation for MEDLINE abstracts and biomedical terminologies. In Proceedings of the Fourth Conference on Machine Translation (Volume 3: Shared Task Papers, Day 2), pages 29–53, Florence, Italy. Association for Computational Linguistics.

Yang Chen, Chao Jiang, Alan Ritter, and Wei Xu. 2023. Frustratingly easy label projection for cross-lingual transfer. In Findings of the Association for Computational Linguistics: ACL 2023, Toronto, Canada, July 9-14, 2023, pages 5775–5796. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loïc Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation. CoRR, abs/2207.04672.

Tim Dettmers, Mike Lewis, Younes Belkada, and Luke Zettlemoyer. 2022a. Llm.int8(): 8-bit matrix multiplication for transformers at scale. CoRR, abs/2208.07339.

Tim Dettmers, Mike Lewis, Sam Shleifer, and Luke Zettlemoyer. 2022b. 8-bit optimizers via block-wise quantization. In The Tenth International Conference on Learning Representations, ICLR 2022, Virtual Event, April 25-29, 2022. OpenReview.net.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Zi-Yi Dou and Graham Neubig. 2021. Word alignment by fine-tuning embeddings on parallel corpora. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 2112–2128, Online. Association for Computational Linguistics.

Chris Dyer, Victor Chahuneau, and Noah A. Smith. 2013. A simple, fast, and effective reparameterization of IBM model 2. In Proceedings of the 2013 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 644–648, Atlanta, Georgia. Association for Computational Linguistics.

Maud Ehrmann, Marco Turchi, and Ralf Steinberger. 2011. Building a multilingual named entity-annotated corpus using annotation projection. In Proceedings of the International Conference Recent Advances in Natural Language Processing 2011, pages 118–124, Hissar, Bulgaria. Association for Computational Linguistics.

Miquel Esplà, Mikel Forcada, Gema Ramírez-Sánchez, and Hieu Hoang. 2019. ParaCrawl: Web-scale parallel corpora for the languages of the EU. In Proceedings of Machine Translation Summit XVII: Translator, Project and User Tracks, pages 118–119, Dublin, Ireland. European Association for Machine Translation.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Michael Auli, and Armand Joulin. 2021. Beyond english-centric multilingual machine translation. J. Mach. Learn. Res., 22:107:1–107:48.

Hao Fei, Meishan Zhang, and Donghong Ji. 2020. Cross-lingual semantic role labeling with high-quality translated training corpus. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 7014–7026, Online. Association for Computational Linguistics.

Elias Frantar, Saleh Ashkboos, Torsten Hoefler, and Dan Alistarh. 2022. GPTQ: accurate post-training quantization for generative pre-trained transformers. CoRR, abs/2210.17323.

Iker García-Ferrero, Rodrigo Agerri, and German Rigau. 2022. Model and data transfer for cross-lingual sequence labelling in zero-resource settings. In Findings of the Association for Computational Linguistics: EMNLP 2022, pages 6403—-6416, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Pengcheng He, Xiaodong Liu, Jianfeng Gao, and Weizhu Chen. 2021. Deberta: decoding-enhanced bert with disentangled attention. In 9th International Conference on Learning Representations, ICLR 2021, Virtual Event, Austria, May 3-7, 2021. OpenReview.net.

Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. 2022. Lora: Low-rank adaptation of large language models. In The Tenth International Conference on Learning Representations, ICLR 2022, Virtual Event, April 25-29, 2022. OpenReview.net.

Junjie Hu, Sebastian Ruder, Aditya Siddhant, Graham Neubig, Orhan Firat, and Melvin Johnson. 2020. XTREME: A massively multilingual multitask benchmark for evaluating cross-lingual generalisation. In Proceedings of the 37th International Conference on Machine Learning, ICML 2020, 13-18 July 2020, Virtual Event, volume 119 of Proceedings of Machine Learning Research, pages 4411–4421. PMLR.

Kuan-Hao Huang, I-Hung Hsu, Prem Natarajan, Kai-Wei Chang, and Nanyun Peng. 2022. Multilingual generative language models for zero-shot cross-lingual event argument extraction. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 4633–4646, Dublin, Ireland. Association for Computational Linguistics.

Alankar Jain, Bhargavi Paranjape, and Zachary C. Lipton. 2019. Entity projection via machine translation for cross-lingual NER. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 1083–1092, Hong Kong, China. Association for Computational Linguistics.

Masoud Jalili Sabet, Philipp Dufter, François Yvon, and Hinrich Schütze. 2020. SimAlign: High quality word alignments without parallel training data using static and contextualized embeddings. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 1627–1643, Online. Association for Computational Linguistics.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Philipp Koehn. 2005. Europarl: A parallel corpus for statistical machine translation. In Proceedings of Machine Translation Summit X: Papers, pages 79–86, Phuket, Thailand.

Bing Li, Yujie He, and Wenjin Xu. 2021. Cross-lingual named entity recognition using parallel corpus: A new approach using xlm-roberta alignment. ArXiv preprint, abs/2101.11112.

Zihan Liu, Yan Xu, Tiezheng Yu, Wenliang Dai, Ziwei Ji, Samuel Cahyawijaya, Andrea Madotto, and Pascale Fung. 2021. Crossner: Evaluating cross-domain named entity recognition. In Thirty-Fifth AAAI Conference on Artificial Intelligence, AAAI 2021, Thirty-Third Conference on Innovative Applications of Artificial Intelligence, IAAI 2021, The Eleventh Symposium on Educational Advances in Artificial Intelligence, EAAI 2021, Virtual Event, February 2-9, 2021, pages 13452–13460. AAAI Press.

Tobias Mayer, Elena Cabrio, and Serena Villata. 2020. Transformer-based argument mining for healthcare applications. In ECAI 2020 - 24th European Conference on Artificial Intelligence, 29 August-8 September 2020, Santiago de Compostela, Spain, August 29 - September 8, 2020 - Including 10th Conference on Prestigious Applications of Artificial Intelligence (PAIS 2020), volume 325 of Frontiers in Artificial Intelligence and Applications, pages 2108–2115. IOS Press.

Jian Ni, Georgiana Dinu, and Radu Florian. 2017. Weakly supervised cross-lingual named entity recognition via effective annotation and representation projection. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1470–1480, Vancouver, Canada. Association for Computational Linguistics.

Franz Josef Och and Hermann Ney. 2003. A systematic comparison of various statistical alignment models. Computational Linguistics, 29(1):19–51.

Maria Pontiki, Dimitris Galanis, John Pavlopoulos, Harris Papageorgiou, Ion Androutsopoulos, and Suresh Manandhar. 2014. SemEval-2014 task 4: Aspect based sentiment analysis. In Proceedings of the 8th International Workshop on Semantic Evaluation (SemEval 2014), pages 27–35, Dublin, Ireland. Association for Computational Linguistics.

Noam Shazeer and Mitchell Stern. 2018. Adafactor: Adaptive learning rates with sublinear memory cost. In Proceedings of the 35th International Conference on Machine Learning, ICML 2018, Stockholmsmässan, Stockholm, Sweden, July 10-15, 2018, volume 80 of Proceedings of Machine Learning Research, pages 4603–4611. PMLR.

Brian Thompson and Matt Post. 2020. Automatic machine translation evaluation in many languages via zero-shot paraphrasing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 90–121, Online. Association for Computational Linguistics.

Erik F. Tjong Kim Sang. 2002. Introduction to the CoNLL-2002 shared task: Language-independent named entity recognition. In COLING-02: The 6th Conference on Natural Language Learning 2002 (CoNLL-2002).

Jannis Vamvas and Rico Sennrich. 2022. NMTScore: A multilingual analysis of translation-based text similarity measures. In Findings of the Association for Computational Linguistics: EMNLP 2022, pages 198–213, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Mengqiu Wang and Christopher D. Manning. 2014. Cross-lingual projected expectation regularization for weakly supervised learning. Transactions of the Association for Computational Linguistics, 2:55–66.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Rémi Louf, Morgan Funtowicz, and Jamie Brew. 2019. Huggingface's transformers: State-of-the-art natural language processing. ArXiv preprint, abs/1910.03771.

Jiateng Xie, Zhilin Yang, Graham Neubig, Noah A. Smith, and Jaime Carbonell. 2018. Neural cross-lingual named entity recognition with minimal resources. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 369–379, Brussels, Belgium. Association for Computational Linguistics.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

David Yarowsky, Grace Ngai, and Richard Wicentowski. 2001. Inducing multilingual text analysis tools via robust projection across aligned corpora. In Proceedings of the First International Conference on Human Language Technology Research.

Anar Yeginbergenova and Rodrigo Agerri. 2023. Cross-lingual argument mining in the medical domain. CoRR, abs/2301.10527.

Susan Zhang, Stephen Roller, Naman Goyal, Mikel Artetxe, Moya Chen, Shuohui Chen, Christopher Dewan, Mona T. Diab, Xian Li, Xi Victoria Lin, Todor Mihaylov, Myle Ott, Sam Shleifer, Kurt Shuster, Daniel Simig, Punit Singh Koura, Anjali Sridhar, Tianlu Wang, and Luke Zettlemoyer. 2022. OPT: open pre-trained transformer language models. CoRR, abs/2205.01068.

Ran Zhou, Xin Li, Lidong Bing, Erik Cambria, Luo Si, and Chunyan Miao. 2022. Conner: Consistency training for cross-lingual named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, EMNLP 2022, Abu Dhabi, United Arab Emirates, December 7-11, 2022, pages 8438–8449. Association for Computational Linguistics.

## Combien de candidats avons-nous besoin?

Générer des candidats coûte cher. Le nombre de flops et l'utilisation de la mémoire augmentent linéairement avec le nombre de faisceaux calculés. Générer 20 candidats est deux fois plus cher que de générer 10 candidats. Nous devons également ajouter la charge de travail supplémentaire du calcul de la similarité entre plus de candidats. La figure 5 montre le score F1 moyen pour chaque tâche lors de la génération d'un nombre différent de candidats. Pour OTE et NER de petites améliorations sont obtenues en générant plus de 25 candidats. Cependant, en extraction d'arguments, l'utilisation d'un grand nombre de candidats nuit aux performances de T-Projection, qui fonctionne de manière optimale avec seulement 10 candidats. Bien que les résultats rapportés aient été obtenus en générant 100 candidats, ce qui est très coûteux en termes de calcul, cette analyse montre que nous pouvons utiliser un nombre beaucoup plus faible de candidats et obtenir des résultats similaires, voire meilleurs.

p13-01.png

Figure 5 : score F1 lorsque l'on génère un nombre différent de candidats.

## B Taille du modèle vs Performance

p13-02.png

Tableau 4 : Scores F1 de T-Projection lors de l'utilisation des modèles de traduction et mT5 de différentes tailles

Nous analysons les performances de T-Projection lors de l'utilisation d'un modèle mT5 et d'un système de traduction avec un nombre différent de paramètres. Le tableau 4 montre la performance moyenne F1 sur toutes les tâches et langues. Tout d'abord, nous expérimentons avec des modèles M2M100 de différentes tailles. Les résultats montrent que la taille du modèle de traduction n'a pas d'impact significatif sur les performances de T-Projection.

Cependant, la taille du modèle mT5 utilisé a un impact important sur la performance finale du système. Bien que pour OTE et NER le passage d'un modèle mT5 de 3 milliards de paramètres à 738 millions produise des résultats compétitifs, ce n'est pas le cas lorsqu'il est appliqué à AM. La tendance générale est que lorsque le nombre de paramètres diminue, les résultats continuent de diminuer. En résumé, afin d'obtenir des performances compétitives pour chaque tâche, T-Projection nécessite un modèle mT5 de 3B paramètres, bien qu'un modèle de 738M paramètres soit encore compétitif pour OTE et NER.

## C Réglage des systèmes d'alignement des mots

Pour valider nos résultats et démontrer davantage la performance de T-Projection, nous menons un ensemble d'expériences qui évaluent la performance des systèmes d'alignement de mots sous différents paramètres. Nous comparons d'abord les performances de projection d'annotation en utilisant et en n'utilisant pas 50 000 phrases parallèles comme augmentation de données pour l'entraînement des aligneurs de mots. Notez que dans la section 5, tous les résultats que nous présentons correspondent à l'utilisation de 50 000 phrases parallèles supplémentaires pour l'entraînement des systèmes d'alignement de mots. Comme le montre le tableau 5, l'utilisation de l'ensemble de données augmenté permet d'obtenir les meilleures performances. SimAlign (Dou et Neubig, 2021) et AWESOME (Dou et Neubig, 2021) recommandent d'utiliser leurs systèmes avec multilingual-bert-cased (Devlin et al., 2019) comme ossature. Cependant, nous testons également le modèle de 3 milliards de paramètres XLM-RoBERTa-xl (Conneau et al., 2020) avec SimAlign et le modèle XLM-RoBERTa-large (355M paramètres) avec AWESOME (le code AWESOME publié au moment de la rédaction de cet article ne prend pas en charge XLM-RoBERTa-xl). L'utilisation de XLM-RoBERTa produit de pires résultats que l'utilisation de mBERT. Ces expériences montrent que nous utilisons les systèmes d'alignement de mots dans leurs configurations les plus performantes.

## D Modèles TA vs Laser

Nous avons mené des expériences en utilisant M2M100-12B (Fan et al., 2021), NLLB200-3B (Costa-jussà et al., 2022) et prism (Thompson et Post, 2020) comme modèle pour calculer les probabilités de traduction. Nous expérimentons également l’utilisation de représentations de phrases LASER 2.0 (Artetxe et Schwenk, 2019) au lieu des probabilités de traduction de NMTscore. Nous encodons le segment source ainsi que tous les candidats de projection à l'aide d'un encodeur LASER. Nous les classons ensuite en utilisant la similarité cosinus. Le tableau 6 présente les résultats. LASER2.0 est compétitif lorsqu'il s'agit de traiter les séquences étiquetées courtes dans les tâches OTE et NER. Mais la performance diminue lorsqu'il s'agit de traiter les grandes séquences dans la tâche AM. M2M100, NLLB200 et Prism présentent des performances comparables, certains d'entre eux atteignant les meilleurs résultats dans des langues spécifiques, mais dans l'ensemble, leur performance moyenne est très similaire.

p14-01.png

Tableau 5 : Résultats des différents systèmes d'alignement de mots lorsque nous entraînons avec et sans un corpus d'augmentation de données et différents modèles d'ossature

p14-02.png

Tableau 6: Résultats de T-Projection lors de la sélection des candidats en utilisant des scores de probabilité de traduction avec différents systèmes de MT vs en utilisant la similarité cosinus des représentations vectorielles multilingues des candidats calculées en utilisant LASER 2.0

## E. Détails de l'entraînement

Nous entraînons l'implémentation par HuggingFace (Wolf et al., 2019) de mT5 (modèle de 3 milliards de paramètres) lors de l'étape de génération de candidats en utilisant les hyper-paramètres suivants : une taille de lot de 8, un taux d'apprentissage de 0,0001, une longueur de séquence de 256 tokens, un planificateur cosinus avec 500 étapes d'échauffement et sans décroissance de poids. Nous utilisons l'optimiseur AdaFactor (Shazeer et Stern, 2018). Nous entraînons le modèle pendant 10 époques dans la tâche OTE, et 4 époques pour les tâches NER et AM. Dans l'étape de sélection des candidats, nous utilisons également l'implémentation de HuggingFace de M2M100, et nous utilisons le point de contrôle m2m100-12B-last-ckpt de M2M100 publié par les auteurs. Nous utilisons la fonction de traduction directe de la bibliothèque NMTscore pour calculer les probabilités de traduction. Pour MasakhaNER2.0, nous utilisons le script d'entraînement et le script d'évaluation développés par les auteurs et la même configuration d'hyper-paramètres que Chen et al (2023).

## F Détails du jeu de données

Nous listons la taille (nombre de phrases) de l'ensemble de données que nous utilisons dans le tableau 7. Notez que tous les ensembles de données que nous utilisons sont parallèles dans toutes les langues, et que le nombre de phrases est le même pour toutes les langues.

p15-01.png

Tableau 7 : Taille (nombre de phrases) de l’ensemble de données que nous utilisons pour entraîner et évaluer nos systèmes.

Pour l’OTE, nous utilisons l’ensemble de données de SemEval-2016 Task 5 Aspect-Based Sentiment Analysis (ABSA) (Pontiki et al., 2014). Nous entraînons T-Projection avec la concaténation de la partition d'entraînement anglaise et de la partition de test. Nous évaluons tous les systèmes en projetant la partition d'entraînement. Pour le NER, nous utilisons le jeu de données parallèle europarl anglais, espagnol, allemand et italien de (Agerri et al., 2018). Nous entraînons T-Projection avec la concaténation du jeu de données europarl anglais avec les partitions d'entraînement, de développement et de test du jeu de données CoNLL 2003 anglais (Tjong Kim Sang, 2002). Nous évaluons les systèmes en projetant les partitions de test europarl NER anglais. Pour l'extraction d'arguments, nous utilisons le jeu de données AbstRCT Neoplasm en anglais (Mayer et al., 2020) et le corpus AbsRCT en espagnol généré en traduisant par machine le corpus AbstRCT en anglais avec DeepL et en projetant manuellement les étiquettes. Nous entraînons T-Projection sur la concaténation des partitions d'entraînement, de développement et de test du corpus anglais Neoplasm. Nous évaluons les systèmes en projetant la partition d'entraînement English Neoplasm.

## G Matériel utilisé

Nous effectuons toutes nos expériences en utilisant un seul GPU NVIDIA A100 avec 80 Go de mémoire. La machine utilisée dispose de deux processeurs AMD EPYC 7513 32-Core et de 512 Go de RAM.
