> Machine translation (fr) of "Evaluating the Robustness of Machine Reading Comprehension Models to Low Resource Entity Renaming" by Clemencia Siro, Tunde Oluwaseyi Ajayi, https://arxiv.org/abs/2304.03145, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## ÉVALUATION DE LA ROBUSTESSE DES MODÈLES DE COMPRÉHENSION DE LECTURE AUTOMATIQUE AU RENOMMEMENT D'ENTITÉS À FAIBLES RESSOURCES

Clemencia Siro, Tunde Oluwaseyi Ajayi

**Affiliations**  
Clemencia Siro  
University of Amsterdam  
Amsterdam, The Netherlands  
  
Tunde Oluwaseyi Ajayi  
Insight Centre for Data Analytics  
University of Galway  
Galway, Ireland  


## RÉSUMÉ

Les modèles de questions-réponses (QA) ont montré des résultats convaincants dans la tâche de compréhension automatique de lecture (MRC). Récemment, ces systèmes ont prouvé qu'ils performaient mieux que les humains sur des ensembles de test réservés de jeux de données, par exemple SQuAD, mais leur robustesse n'est pas garantie. La fragilité du modèle de QA est révélée lors de l'évaluation sur des exemples générés de manière adverse par une baisse de performance. Dans cette étude, nous explorons la robustesse des modèles MRC au renommage d'entités, avec des entités provenant de régions à faibles ressources telles que l'Afrique. Nous proposons EntSwap, une méthode de perturbation au moment du test, pour créer un ensemble de test dont les entités ont été renommées. En particulier, nous renommons les entités de type : pays, personne, nationalité, lieu, organisation et ville, pour créer AfriSQuAD2. En utilisant l'ensemble de test perturbé, nous évaluons la robustesse de trois modèles MRC populaires. Nous constatons que par rapport aux modèles de base, les grands modèles fonctionnent bien comparativement sur des entités nouvelles. De plus, notre analyse indique que le type d'entité personne met fortement à l'épreuve les performances du modèle.

## 1 INTRODUCTION

La compréhension automatique de lecture (MRC) est une tâche de systèmes de questions-réponses sur un texte non structuré dans le but d'examiner la capacité de compréhension et de raisonnement d'un modèle. Au cours des dernières années, il y a eu un intérêt croissant pour cette tâche en raison de la disponibilité de grands ensembles de données tels que SQuAD (Rajpurkar et al., 2016), MS MARCO (Nguyen et al., 2016). De plus, l'avènement des techniques et des cadres de l'apprentissage profond (Sukhbaatar et al., 2015 ; Vaswani et al., 2017 ; Devlin et al., 2019) a amélioré les performances des modèles MRC comme le montre certaines performances de modèles sur certaines tâches spécifiques par rapport aux humains (Rajpurkar et al., 2016).

Malgré leurs performances impressionnantes, ces modèles montrent une mauvaise performance face aux attaques adverses comparées aux humains. Compte tenu des résultats de travaux récents, les modèles MRC ne sont toujours pas robustes aux attaques adverses sur toutes les tâches de compréhension du langage naturel (NLU) (Jia & Liang, 2017; Belinkov & Bisk, 2018) et aux exemples hors distribution (Talmor & Berant, 2019; McCoy et al., 2020). Plusieurs travaux ont proposé d'étudier la robustesse des modèles de compréhension de lecture (MRC) face aux perturbations en temps de test en créant des exemples adverses (Jia & Liang, 2017). L'un des premiers travaux de (Jia & Liang, 2017) a ajouté au contexte des phrases sémantiquement non pertinentes contenant une fausse réponse qui ressemble syntaxiquement à la question pour tromper le modèle. Les auteurs montrent à quel point les modèles SQuAD sont fragiles avec l'introduction de phénomènes hors-distribution par lesquels la perturbation de l'ensemble de test entraîne une baisse de près de 50% des performances de généralisation.

La notion de robustesse de la MRC a été étudiée dans plusieurs contextes différents (Jin et al., 2020; Si et al., 2021; Liu et al., 2022). Récemment, Yan et al. (2022) ont créé des exemples adverses en renommant des noms d'entités dans plusieurs jeux de données avec des entités nouvelles. Les auteurs ont prouvé qu'il existe une divergence dans la performance du modèle entre les entités dans les réponses observées pendant l'entraînement et les réponses nouvelles. Notre travail s’appuie sur cette idée pour étudier la robustesse des modèles MRC dans le changement de nom des entités anglaises avec des entités basées en Afrique. Nous tirons parti de la méthode d'échange d'entités pour créer un jeu de données de test. En particulier, nous étudions le changement de distribution au moment du test causé par des entités (par exemple, pays et ville) avec des noms de la région africaine. En utilisant des jeux de données MRC existants, SQuAD2.0 (Rajpurkar et al., 2018), nous créons des exemples adverses pour évaluer la robustesse des modèles MRC basés sur l'empan aux perturbations au moment du test.

Un modèle robuste, même s'il n'a observé qu'un petit sous-ensemble de tous les noms d'entités possibles disponibles, devrait être capable de généraliser à de nouvelles entités. Bien que simple et peu étudié, l'échange d'entités teste la capacité du modèle à généraliser à de nouvelles entités en raison d'un grand nombre d'entités possibles. De plus, des connaissances du monde sont associées à un nom d'entité et elles peuvent changer à tout moment. Ainsi, les modèles MRC ne devraient pas trop s'appuyer sur des entités spécifiques, car cela conduirait à une mauvaise généralisation sur les entités nouvelles. Par conséquent, dans cette étude, nous investiguons d'abord la distribution des noms d'entités à partir des ensembles d'entraînement et de développement de SQuAD2.0. Nous montrons que les noms d'entités les plus courants proviennent de régions à ressources élevées (par exemple, l'Europe, l'Amérique, etc.) par rapport à l'Afrique. Par conséquent, nous investiguons la robustesse des modèles MRC dans la réponse aux questions et l'extraction de réponses avec des noms d'entités provenant d'Afrique.

Nos contributions clés sont les suivantes : 1) Nous proposons une méthode pour créer des exemples adverses avec des entités de régions à faibles ressources telles que l'Afrique. Étant donné que la plupart de ces régions ont moins d'articles numérisés sur Wikipédia, cette méthode peut être utilisée pour assurer une représentation équitable des régions lors de la création d'un ensemble de données. 2) Nous fournissons une analyse détaillée sur la robustesse des modèles MRC aux noms d'entités d'Afrique. Nous montrons que bien que les grands modèles se généralisent relativement bien aux entités nouvelles, il y a toujours une baisse de performance. 3) Dans notre analyse des erreurs, nous mettons en évidence les facteurs affectant la performance du modèle, limitant ainsi sa robustesse au changement de nom des entités, ce qui, selon nous, favorisera les recherches futures vers des modèles MRC plus robustes.

## 2 TRAVAUX CONNEXES

L'utilisation d'exemples adverses pour évaluer et améliorer la robustesse des modèles d'apprentissage automatique a une longue histoire (Holmstrom et al., 1992 ; Wager et al., 2013). Dans le domaine du TALN, l'un des premiers travaux de Jia & Liang (2017) a montré que malgré le succès des systèmes de QA basés sur des réseaux de neurones lorsqu'ils sont évalués sur des métriques standard, ils performent mal lorsqu'ils sont évalués sur des exemples adverses. Dans leur travail, ils proposent la création d'exemples adverses pour SQuAD v1.1 en utilisant les algorithmes AddSent et AddAny. Dans AddSent, une phrase de distraction est ajoutée à la fin de chaque contexte. Pour l'algorithme AddAny, une séquence aléatoire de mots grammaticaux et non grammaticaux est ajoutée à chaque contexte. Ils ont réentraîné le modèle BIDAF (Seo et al., 2017) sur ces exemples adverses générés pour tester sa robustesse. L'algorithme AddSent échange les entités nommées et les nombres dans la question avec le mot le plus proche dans l'espace vectoriel de mots GloVe (Manning et al., 2014). Notre méthode, EntSwap, diffère légèrement de AddSent. Nous remplaçons les entités nommées, tout en laissant les nombres inchangés. Contrairement à AddSent, qui remplace les entités dans la question, ajoute des phrases distractrices au contexte et laisse les réponses inchangées, EntSwap remplace toutes les entités nommées détectées pour les questions, le contexte et les réponses afin de créer un ensemble de développement SQuAD2.0 modifié.

Bien que le modèle BIDAF (Seo et al., 2017) ait été retraîné sur des exemples adverses, il n'y a aucune garantie de sa robustesse lorsqu'il est évalué sur des exemples adverses générés différemment. Wang et Bansal (Wang & Bansal, 2018) ont généré des exemples adverses légèrement différents pour SQuAD en utilisant l'algorithme AddSentMod en préfixant les phrases distractrices au contexte au lieu de les ajouter et ont également utilisé un ensemble différent de fausses réponses de ADD-SENT. Les auteurs montrent que le modèle BiDAF pré-entraîné (Seo et al., 2017) n'est pas robuste à cet ensemble d'exemples adverses car le score F1 du modèle chute de 30%. Bien que les deux travaux utilisent des phrases distractrices pour créer des exemples adverses, notre étude échange aléatoirement les entités nommées en anglais avec des noms d'entités d'origine africaine.

Similaire à notre travail, Yan et al. (2022) crée des exemples adverses en renommant les noms d'entités dans plusieurs jeux de données, y compris SQuAD, avec de nouvelles entités. La perturbation des auteurs consistait à détecter une entité dans l'empan de réponse, puis à échanger toutes les occurrences de cette entité dans le passage pour les catégories : noms de personnes, organisations et entités géopolitiques. Notre travail diffère de (Yan et al., 2022) de la manière suivante : nous échangeons six catégories de types d'entités : personne, ville, pays, organisation, nationalité et lieu. Chaque entité remplacée dans le contexte est également remplacée dans la question, la réponse et le titre de l'article afin de créer un ensemble de test composé de noms d'entités d'origine africaine.

## 3 MÉTHODES

## 3.1 DONNÉES

Nous tirons parti des ensembles de données MRC extractives existants, SQuAD2.0 (Rajpurkar et al., 2018), où nous appliquons notre méthode de perturbation sur l’ensemble de développement pour créer un ensemble de développement perturbé que nous appelons AfriSQuAD2. Nous choisissons de réaliser notre évaluation sur SQuAD2.0 car 1) SQuAD2.0 est un jeu de données QA extractif, c'est-à-dire que les réponses sont courtes et sont des segments du passage. 2) Les questions ou les réponses sont composées d'entités nommées. Cela nous permet de tester la capacité du modèle à répondre à une question sur une entité nouvelle ou à extraire une entité nouvelle comme réponse.

## 3.2 À QUEL POINT LES NOMS D'ENTITÉS DANS LES JEUX DE DONNÉES MRC SONT-ILS REPRÉSENTATIFS ?

Pour comprendre à quel point les noms d'entités dans les jeux de données MRC tels que SQuAD sont représentatifs, nous analysons les types d'entités ville et pays dans SQuAD2.0. Nous sélectionnons les 14 entités les plus fréquentes dans les ensembles d'entraînement et de développement et les mettons en correspondance avec leurs relations dans Wikidata, en particulier leur représentation géopolitique. La figure 1 montre les 14 entités les plus importantes dans les ensembles d'entraînement et de développement pour le type d'entité ville dans les figures 1a et 1b respectivement, et le type d'entité pays dans les figures 1c et 1d.

Nous notons que 90% des noms d'entités proviennent d'Europe ou du continent américain, ce qui montre que la plupart des articles de la SQuAD2.0 et des autres ensembles de données MRC en général ne sont pas représentatifs des régions à faibles ressources. Pour créer des ensembles de données, les chercheurs s’appuient principalement sur Wikipédia comme source de données. Les données collectées sont également influencées par le nombre d'articles disponibles dans une région particulière. De plus, les régions à faibles ressources ont souvent une plus faible proportion de ressources numériques par rapport aux régions à ressources élevées. Cela implique qu'il y a moins de données textuelles disponibles pour l'entraînement des modèles MRC pour ces régions à faibles ressources. Il peut en résulter des modèles et des ensembles de données moins robustes qui ne reflètent pas la diversité du monde. En général, nous notons qu’il y a une représentation biaisée des entités nommées vers les régions à ressources élevées par rapport à l’Afrique dans l’ensemble de données SQuAD. Motivés par cela, nous proposons donc d'étudier la robustesse des modèles MRC au renommage d'entités en temps de test. Plus précisément, nous nous concentrons sur les noms d'entités d'origine africaine. Dans la section 4, nous décrivons la création de l'ensemble de développement perturbé (AfriSQuAD2) et les expériences menées.

## 3.3 MODÈLES MRC

Nous expérimentons avec trois modèles de langage pré-entraînés, qui ont montré des performances comparables sur le banc d'essai populaire SQuAD2.0 avec les variantes de base et large des modèles. BERT (Devlin et al., 2019), un encodeur directionnel profond pré-entraîné sur Wikipédia en anglais et BookCorpus, avec la modélisation de langage masqué (MLM) et la prédiction de la phrase suivante (NSP) comme objectif de pré-entraînement. Contrairement à BERT, RoBERTa (Liu et al., 2019) a montré de meilleures performances en utilisant uniquement l'objectif d'entraînement MLM et le pré-entraînement sur un large corpus diversifié. Comparé à BERT et RoBERTa, DeBERTa (He et al., 2021) utilise une taille de modèle et un corpus d’entraînement beaucoup plus importants, ce qui lui permet de capturer des relations plus complexes entre les mots et les phrases dans une langue.

Pour l'évaluation des modèles, nous utilisons les modèles ajustés finement sur les données d'entraînement originales de SQuAD2.0 de Deepset, disponibles publiquement sur Huggingface (Wolf et al., 2020). Pour BERT et RoBERTa, nous utilisons respectivement les versions insensibles à la casse (uncased) et distillées.

p04-01.png

Figure 1 : Répartition des 14 principales entités nommées apparaissant pour la catégorie de ville dans (a) l'ensemble d'entraînement et (b) l'ensemble de développement, et pour la catégorie de pays dans (c) l'ensemble d'entraînement et (d) l'ensemble de développement.

## 4 ÉCHANGER LES NOMS DES ENTITÉS

Dans cette section, nous décrivons EntSwap, notre méthode pour perturber un ensemble de développement MRC, en renommant les entités avec des entités nommées d'origine africaine. Nous décrivons également comment nous générons des collections de noms d'entités pour substituer les six catégories, dans le but d'étudier la robustesse du modèle.

## 4.1 MÉTHODE DE PERTURBATION

Des travaux antérieurs créent des exemples adverses en utilisant différentes techniques telles que la perturbation par paraphrase du texte (Iyyer et al., 2018), l'insertion de fautes de frappe au niveau des caractères (Belinkov & Bisk, 2018), l'ajout de distracteurs à l'entrée Jia & Liang (2017) et le remplacement de l'occurrence de certains mots dans le texte par des mots correspondants (Alzantot et al., 2018). Dans notre travail, nous créons des exemples adverses pour SQuAD2.0 en échangeant aléatoirement des entités spécifiques. Nous utilisons l'algorithme EntSwap pour créer un ensemble de développement SQuAD2.0 modifié, avec un grand pourcentage d'entités d'origine africaine. Figure 2, montre les étapes de perturbation.

Étape 1 : Reconnaissance d'entités nommées. Afin d'identifier les entités à échanger, nous exécutons un outil de reconnaissance d'entités nommées avec la version Stanza de l'outil Stanford CoreNLP (Qi et al., 2020) sur le contexte, les questions, les réponses et les titres. La reconnaissance d'entités nommées (NER) s'est avérée être un composant central dans les tâches de systèmes de questions-réponses, en particulier les systèmes de questions-réponses extractifs. Nous utilisons l'outil Stanford CoreNLP en raison de sa capacité à identifier séparément les entités GPE (pays et ville), contrairement à d'autres outils qui regroupent pays et ville sous l'étiquette GPE. Dans ce travail, nous identifions six types d'entités : Personne, Pays, Ville, Lieu, Organisation et Nationalité. Nous nous concentrons principalement sur ces types d'entités en raison de leurs apparitions fréquentes dans la question ou la réponse et de la possibilité élevée de contenir des noms valides.

p05-01.png

Figure 2: La méthode de perturbation pour échanger les noms d'entités dans un jeu de données MRC. Per, Cty et Ctry représentent respectivement la personne, la ville et le pays.

p05-02.png

Tableau 1 : Distribution des entités nommées par catégories dans les ensembles d'entraînement et de développement du jeu de données expérimental

Étape 2 : Identification de l'empan. L'empan d'une réponse dans le jeu de données SQuAD2.0 a une position de début et de fin. Pour identifier l'empan d'un nom d'entité à échanger, nous attribuons les positions de début et de fin de l'entité identifiée. Avec ces positions, nous nous assurons que l'entité est échangée avec une autre entité de longueur égale. Le nombre de segments perturbables est présenté dans le Tableau 1, pour les ensembles d'entraînement et de développement. Nous échangeons uniquement des entités dans l'ensemble de développement.

Étape 3 : Échantillonnage et permutation d'entités. Après que l'outil NER a identifié l'empan de l'entité à permuter, nous obtenons le nom de l'entité à permuter à partir d'une collection d'entités du même type d'entité. Le nom de l'entité est échantillonné aléatoirement à partir d'un ensemble de noms d'entités de la collection du même type d'entité.

Étant donné un nom d'entité candidat pour chaque empan perturbable, nous effectuons une correspondance de chaîne sur le contexte, la question, la réponse et le titre. Si une entité se produit plus d'une fois dans le même contexte, elle est remplacée par le même nom d'entité dans tous les cas. Un nom d'entité apparaissant dans plus d'un contexte peut ou ne peut pas être remplacé par le même nom d'entité. Pour prendre en compte les entités qui sont des inflexions d'une autre entité, nous faisons correspondre la chaîne de l'entité principale et maintenons l'inflexion. Par exemple, normans est une inflexion de norman, donc nous substituons norman avec aremu et normans avec aremus.

Pour une personne, afin de garantir que la plupart des noms sélectionnés sont d'origine africaine, nous choisissons le deuxième nom ou les deuxième et troisième noms. Cela s'explique par le fait que nous visons à évaluer nos modèles choisis sur des entités nouvelles (africaines). La plupart des prénoms sont des noms anglais, ce qui les rend inadaptés pour la sélection.

## 4.2 COLLECTE DES NOMS D'ENTITÉ

En utilisant les catégories pré-définies dans la sous-section 4.1, nous avons sélectionné des entités nommées à partir du graphe de connaissances Wikidata (Vrandecic & Krötzsch, 2014) d'origine africaine. Nous créons les collections en extrayant les noms canoniques (par exemple Kenya, Abidemi, Tripoli) de six entités nommées différentes. Nous utilisons des requêtes SPARQL pour rechercher dans Wikidata les entités nommées de chaque type de catégorie en utilisant des relations telles que : « COUNTRIES IN AFRICA », « CITY OF A COUNTRY, A COUNTRY IN AFRICA » et « PERSON BORN IN A CITY, A CITY IN A COUNTRY, A COUNTRY IN AFRICA ».

Pour s'assurer qu'il n'y a pas d'entrées en double, nous avons supprimé toutes les entités avec le même Qid se produisant plus d'une fois. Toutes les entités représentées avec Qids au lieu d'un nom d'entité sont également supprimées manuellement. Nous avons rassemblé un total de six catégories et enregistré chaque type d'entité dans un fichier csv distinct.

## 4.3 QUALITÉ DE L'ÉCHANGE D'ENTITÉS

La performance des modèles MRC dépend de la qualité de notre méthode de perturbation. Nous échantillonnons donc aléatoirement 50 contextes de l'ensemble de développement et vérifions manuellement la qualité des empans perturbés. Nous évaluons l'exactitude des étapes 2 et 3, c'est-à-dire l'identification de l'empan perturbable et l'échange de l'empan avec la nouvelle entité pour les catégories Personne, Pays et Ville. Les résultats rapportés dans le tableau 2 montrent que notre méthode obtient une précision acceptable, confirmant ainsi la qualité de l'exemple perturbé.

p06-01.png

Tableau 2 : Exactitude des deux étapes clés de notre méthode de perturbation sur 50 contextes échantillonnés aléatoirement à partir d’AfriSQuAD2.

## 5 RÉSULTATS ET ANALYSE

Dans cette section, nous présentons les résultats de nos expériences et fournissons une analyse approfondie pour comprendre quels types d'entités posent un défi à la robustesse des modèles MRC. Nous rapportons les métriques automatiques de notre évaluation, c'est-à-dire le score F1 et la correspondance exacte (EM).

## 5.1 À QUEL DEGRÉ LES MODÈLES MRC SONT-ILS RÉSISTANTS AU RÉNOMMAGE DES ENTITÉS?

Nous effectuons des évaluations sur les ensembles de développement SQuAD2.0 et AfriSQUAD2.

p06-02.png

Tableau 3 : Comparaison des performances de plusieurs modèles MRC sur les ensembles de développement SQuAD2.0 et AfriSQuAD2. Nous rapportons le score F1 et la correspondance exacte pour les deux ensembles de données. Nous représentons la différence entre les performances des modèles sur les deux ensembles de données avec △. Nous mettons en gras les modèles avec la plus grande baisse de performance.

Nous rapportons les performances de plusieurs modèles sur les ensembles de développement d'AfriSQuAD2 et de SQuAD2.0 dans les tableaux 3 et 4. À partir des résultats, nous notons que : 1) Tous les modèles montrent une baisse de performance sur AfriSQuAD2 par rapport à l'ensemble de développement original de SQuAD2.0. 2) BERT-base est le modèle le plus vulnérable à AfriSQuAD2 en ce qui concerne les deux métriques. Cela indique que les modèles qui ont une performance élevée sur l'ensemble de développement original ont également tendance à mieux performer sur les exemples adverses. 3) Les grands modèles souffrent moins des attaques adverses comparé aux modèles de base. Cela est dû à leur taille et capacité accrues. Ainsi, ils ont la capacité de capturer des motifs et des relations plus complexes dans une donnée, comme l'identification d'un empan de réponse avec un nouveau nom d'entité, ce qui améliore en retour leur exactitude.

p07-01.png

Tableau 4 : Comparaison des performances des différentes tailles de modèles MRC : scores EM pour les variantes LARGE/BASE des modèles sur SQuAD2.0 et AfriSQuAD2.

p07-02.png

Tableau 5 : Comparaison des performances de BERT-large sur différents types d'entités dans l'ensemble de développement AfriSQuAD2.

## 5.2 QUELS TYPES D'ENTITÉS POSENT UN DÉFI AUX MODÈLES MRC ?

Bien que les modèles BERT ne donnent pas de bons résultats dans la tâche MRC comparés à leurs homologues, ils montrent une baisse de performance minimale lorsqu'ils sont évalués sur AfriSQuAD2. Dans le Tableau 5, nous présentons la performance du modèle BERT-large sur une combinaison différente de types d'entités. AfriSQuAD2-w/o-L, où L représente le type d'entité, implique que nous avons remplacé les cinq autres types d'entités sauf le type d'entité L. Par exemple, AfriSQuAD2-w/o-city signifie que nous avons permuté tous les autres types d'entités sauf ville. L'échange des types d'entités Per, Org et Loc s'avère être un défi pour les performances de robustesse des modèles MRC. Nous notons que lorsque ces types d'entités ne sont pas présents dans l'ensemble de développement d'AfriSQuAD2, le modèle fonctionne aussi bien que l'ensemble de données AfriSQuAD2. Cela indique que renommer ces types d'entités pose un défi à la robustesse des modèles MRC. Cela est probablement dû au fait que pour les noms de personnes, nous sélectionnons un nom d'entité à partir de sa deuxième entité et évitons la première entité puisqu'il s'agit, dans la plupart des cas, d'un nom anglais. De cette manière, nous nous assurons que la plupart des noms sont d'origine africaine et que les modèles n'y ont peut-être pas été exposés pendant l'entraînement. Cela s'applique également aux types d'entités Organisation et Lieu, la plupart des organisations de la collection sont de petites organisations locales au sein des pays individuels, auxquelles le modèle n'a pas eu accès pendant l'entraînement. Dans les ensembles d'entraînement et de développement de SQuAD2.0, nous notons que ces types d'entités sont les plus fréquents dans l'ensemble de données avec 50k noms de personnes, 27k noms d'organisations et 22k noms de lieux. Ainsi, beaucoup de ces entités sont échangées dans l'ensemble de données par rapport aux types d'entités CITY, COUNTRY et NATIONALITY.

## 5.3 ANALYSE

Nous effectuons une analyse basée sur le modèle BERT pour comprendre les performances du modèle vis-à-vis des exemples AfriSQuAD2. Nous nous concentrons sur des exemples où les modèles ont initialement prédit l'empan de réponse correct, mais ont échoué sur les exemples modifiés. Nous nous concentrons également sur les cas où le modèle avait un score de confiance faible par rapport au jeu de données d'origine, même lorsque le modèle extrait l'empan de réponse correcte.

p08-01.png

Tableau 6 : Score EM de BERT-large sur les questions avec réponses (HasAns) et les questions sans réponse (NoAns).

Analyse des erreurs. Le tableau 6 montre le score EM de BERT-large sur les questions HasAns et NoAns. Comparé à SQuAD2.0, la performance de BERT sur AfriSQuAD2 pour HasAns est faible en comparaison de NoAns (baisse de 15.56 %). Cela montre que le modèle est capable de prédire avec une grande précision lorsqu'une question est sans réponse, contrairement à une question avec des réponses. Par conséquent, nous cherchons à comprendre pourquoi la performance de BERT baisse sur les questions HasAns sur AfriSQuAD2. Nous échantillonnons aléatoirement 100 questions et les classons en HasAns (56 %) et NoAns (44 %) en fonction de la vérité terrain. Nous notons que 40% des questions HasAns ont été prédites à tort comme des questions NoAns. C'est surtout le cas lorsque soit la question, soit la réponse concernait une entité nouvelle. En particulier pour le type d'entité personne, un nom d'entité entièrement d'origine africaine explique la majeure partie de la baisse de performance du modèle.

Réussites et échecs du modèle. Les modèles de langage tels que BERT sont pré-entraînés sur de grands corpus de textes non structurés avec diverses entités nommées. Ils tirent parti du fait d’être exposés à un ensemble diversifié d’entités nommées. C'est pourquoi la performance de BERT sur AfriSQuAD2 ne chute pas drastiquement. Nous ne pouvons pas garantir la même performance pour les modèles non basés sur les transformateurs, surtout ceux qui ne sont pas entraînés sur de grands corpus avec des entités nommées diverses.

Bien que nous rapportions une exactitude supérieure à 80 % dans la détection de l'empan et le remplacement d'une entité dans l'ensemble de développement, nous ne pouvons pas quantifier le rôle de la qualité des données dans la performance du modèle, et une partie des baisses de performance peut donc être attribuée à la qualité des données.

## 6 CONCLUSION

Dans ce travail, nous étudions la robustesse des modèles MRC lorsque les entités sont échangées pour créer des exemples adverses en temps de test. En particulier, nous proposons EntSwap, une méthode pour échanger les noms d'entités à partir du jeu de données original ainsi que des collections d'entités de six catégories différentes d'origine africaine. Avec cette méthode, nous créons AfriSQuAD2, en renommant les noms d'entités dans le jeu de données de développement original SQuAD2.0 avec ceux de nos collections. Nous expérimentons avec trois modèles MRC populaires en utilisant l'ensemble de développement de SQuAD2.0 et AfriSQuAD2. Bien que le format SQuAD original ait été conservé, nous constatons que les exemples AfriSQuAD2 remettent en question la capacité des modèles MRC à extraire l'empan de réponse correct lorsque la question porte sur une entité nouvelle. Le remplacement des types d'entités : personne, organisation et lieu pose le plus grand défi aux modèles MRC. La baisse des performances des modèles peut être attribuée à la dépendance excessive des modèles MRC sur la connaissance des entités du monde réel. De plus, nous observons que la plupart des noms d'entités proviennent de régions à ressources élevées, ainsi, ces modèles n'ont peut-être pas été exposés à un sous-échantillon d'entités dans nos collections.

Pour les travaux futurs, nous aimerions étendre cette étude à d’autres ensembles de données créés à partir de différentes sources. Par exemple, nous aimerions voir comment ces modèles fonctionneront sur un ensemble de tests perturbés d'un ensemble de données créé via une supervision distante par rapport à un ensemble de données créé par l'homme comme SQuAD2.0.

## REMERCIEMENTS

Nous remercions nos relecteurs pour leurs précieux retours. Cette recherche a été partiellement soutenue par le Dreams Lab, une collaboration entre Huawei, l'Université d'Amsterdam et la Vrije Universiteit Amsterdam, ainsi que par la Science Foundation Ireland (SFI) dans le cadre de la subvention numéro SFI/12/RC/2289 P2, cofinancée par le Fonds européen de développement régional.

Tout le contenu représente l'opinion des auteurs, qui ne sont pas nécessairement partagées ou approuvées par leurs employeurs respectifs et/ou sponsors.

## Notes

1 https://github.com/

2 https://www.deepset.ai/

3 https://www.sfi.ie/

## RÉFÉRENCES

Moustafa Alzantot, Yash Sharma, Ahmed Elgohary, Bo-Jhang Ho, Mani Srivastava, and Kai-Wei Chang. Generating natural language adversarial examples. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pp. 2890–2896, Brussels, Belgium, October-November 2018. Association for Computational Linguistics. doi: 10.18653/v1/ D18-1316. URL https://www.aclweb.org/anthology/D18-1316.

Yonatan Belinkov and Yonatan Bisk. Synthetic and natural noise both break neural machine translation. In 6th International Conference on Learning Representations, ICLR 2018, Vancouver, BC, Canada, April 30 - May 3, 2018, Conference Track Proceedings. OpenReview.net, 2018. URL https://openreview.net/forum?id=BJ8vJebC-.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pp. 4171–4186, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-1423. URL https://www.aclweb.org/anthology/N19-1423.

Pengcheng He, Xiaodong Liu, Jianfeng Gao, and Weizhu Chen. Deberta: decoding-enhanced bert with disentangled attention. In 9th International Conference on Learning Representations, ICLR 2021, Virtual Event, Austria, May 3-7, 2021. OpenReview.net, 2021. URL https://openreview.net/forum?id=XPZIaotutsD.

Lasse Holmstrom, Petri Koistinen, et al. Using additive noise in back-propagation training. IEEE transactions on neural networks, 3(1):24–38, 1992.

Mohit Iyyer, John Wieting, Kevin Gimpel, and Luke Zettlemoyer. Adversarial example generation with syntactically controlled paraphrase networks. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pp. 1875–1885, New Orleans, Louisiana, June 2018. Association for Computational Linguistics. doi: 10.18653/v1/N18-1170. URL https://www.aclweb.org/anthology/N18-1170.

Robin Jia and Percy Liang. Adversarial examples for evaluating reading comprehension systems. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pp. 2021–2031, Copenhagen, Denmark, September 2017. Association for Computational Linguistics. doi: 10.18653/v1/D17-1215. URL https://www.aclweb.org/anthology/D17-1215.

Di Jin, Zhijing Jin, Joey Tianyi Zhou, and Peter Szolovits. Is BERT really robust? A strong baseline for natural language attack on text classification and entailment. In The Thirty-Fourth AAAI Conference on Artificial Intelligence, AAAI 2020, The Thirty-Second Innovative Applications of Artificial Intelligence Conference, IAAI 2020, The Tenth AAAI Symposium on Educational Advances in Artificial Intelligence, EAAI 2020, New York, NY, USA, February 7-12, 2020, pp. 8018–8025. AAAI Press, 2020. URL https://ojs.aaai.org/index.php/AAAI/article/view/6311.

Linqing Liu, Patrick S. H. Lewis, Sebastian Riedel, and Pontus Stenetorp. Challenges in generalization in open domain question answering. In Marine Carpuat, Marie-Catherine de Marneffe, and Iván Vladimir Meza Ruíz (eds.), Findings of the Association for Computational Linguistics: NAACL 2022, Seattle, WA, United States, July 10-15, 2022, pp. 2014–2029. Association for Computational Linguistics, 2022. doi: 10.18653/v1/2022.findings-naacl.155. URL https://doi.org/10.18653/v1/2022.findings-naacl.155.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. Roberta: A robustly optimized BERT pretraining approach. CoRR, abs/1907.11692, 2019. URL http://arxiv.org/abs/1907.11692.

Christopher D Manning, Mihai Surdeanu, John Bauer, Jenny Finkel, Steven J Bethard, and David McClosky. The {Stanford} {CoreNLP} Natural Language Processing Toolkit. In Association for Computational Linguistics (ACL) System Demonstrations, pp. 55–60, 2014. URL http://www.aclweb.org/anthology/P/P14/P14-5010.

R. Thomas McCoy, Junghyun Min, and Tal Linzen. Berts of a feather do not generalize together: Large variability in generalization across models with similar test set performance. In Afra Alishahi, Yonatan Belinkov, Grzegorz Chrupala, Dieuwke Hupkes, Yuval Pinter, and Hassan Sajjad (eds.), Proceedings of the Third BlackboxNLP Workshop on Analyzing and Interpreting Neural Networks for NLP, BlackboxNLP@EMNLP 2020, Online, November 2020, pp. 217–227. Association for Computational Linguistics, 2020. doi: 10.18653/v1/2020.blackboxnlp-1.21. URL https://doi.org/10.18653/v1/2020.blackboxnlp-1.21.

Tri Nguyen, Mir Rosenberg, Xia Song, Jianfeng Gao, Saurabh Tiwary, Rangan Majumder, and Li Deng. MS MARCO: A human generated machine reading comprehension dataset. In Tarek Richard Besold, Antoine Bordes, Artur S. d'Avila Garcez, and Greg Wayne (eds.), Proceedings of the Workshop on Cognitive Computation: Integrating neural and symbolic approaches 2016 co-located with the 30th Annual Conference on Neural Information Processing Systems (NIPS 2016), Barcelona, Spain, December 9, 2016, volume 1773 of CEUR Workshop Proceedings. CEUR-WS.org, 2016. URL http://ceur-ws.org/Vol-1773/CoCoNIPS_2016_paper9.pdf.

Peng Qi, Yuhao Zhang, Yuhui Zhang, Jason Bolton, and Christopher D. Manning. Stanza: A python natural language processing toolkit for many human languages. In Asli Celikyilmaz and Tsung-Hsien Wen (eds.), Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations, ACL 2020, Online, July 5-10, 2020, pp. 101–108. Association for Computational Linguistics, 2020. doi: 10.18653/v1/2020.acl-demos.14. URL https://doi.org/10.18653/v1/2020.acl-demos.14.

Pranav Rajpurkar, Jian Zhang, Konstantin Lopyrev, and Percy Liang. SQuAD: 100,000+ questions for machine comprehension of text. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pp. 2383–2392, Austin, Texas, November 2016. Association for Computational Linguistics. doi: 10.18653/v1/D16-1264. URL https://www.aclweb.org/anthology/D16-1264.

Pranav Rajpurkar, Robin Jia, and Percy Liang. Know what you don't know: Unanswerable questions for SQuAD. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pp. 784–789, Melbourne, Australia, July 2018. Association for Computational Linguistics. doi: 10.18653/v1/P18-2124. URL https://aclanthology.org/P18-2124.

Min Joon Seo, Aniruddha Kembhavi, Ali Farhadi, and Hannaneh Hajishirzi. Bidirectional attention flow for machine comprehension. In 5th International Conference on Learning Representations, ICLR 2017, Toulon, France, April 24-26, 2017, Conference Track Proceedings. OpenReview.net, 2017. URL https://openreview.net/forum?id=HJ0UKP9ge.

Chenglei Si, Ziqing Yang, Yiming Cui, Wentao Ma, Ting Liu, and Shijin Wang. Benchmarking robustness of machine reading comprehension models. In Chengqing Zong, Fei Xia, Wenjie Li, and Roberto Navigli (eds.), Findings of the Association for Computational Linguistics: ACL/IJCNLP 2021, Online Event, August 1-6, 2021, volume ACL/IJCNLP 2021 of Findings of ACL, pp. 634–644. Association for Computational Linguistics, 2021. doi: 10.18653/v1/2021.findings-acl.56. URL https://doi.org/10.18653/v1/2021.findings-acl.56.

Sainbayar Sukhbaatar, arthur szlam, Jason Weston, and Rob Fergus. End-to-end memory networks. In C. Cortes, N. Lawrence, D. Lee, M. Sugiyama, and R. Garnett (eds.), Advances in Neural Information Processing Systems, volume 28, pp. 2440–2448. Curran Associates, Inc., 2015. URL https://proceedings.neurips.cc/paper/2015/file/8fb21ee7a2207526da55a679f0332de2-Paper.pdf.

Alon Talmor and Jonathan Berant. Multiqa: An empirical investigation of generalization and transfer in reading comprehension. In Anna Korhonen, David R. Traum, and Lluís Màrquez (eds.), Proceedings of the 57th Conference of the Association for Computational Linguistics,

ACL 2019, Florence, Italy, July 28- August 2, 2019, Volume 1: Long Papers, pp. 4911–4921. Association for Computational Linguistics, 2019. doi: 10.18653/v1/p19-1485. URL https://doi.org/10.18653/v1/p19-1485.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. Attention is all you need. In Isabelle Guyon, Ulrike von Luxburg, Samy Bengio, Hanna M. Wallach, Rob Fergus, S. V. N. Vishwanathan, and Roman Garnett (eds.), Advances in Neural Information Processing Systems 30: Annual Conference on Neural Information Processing Systems 2017, December 4-9, 2017, Long Beach, CA, USA, pp. 5998–6008, 2017. URL https://proceedings.neurips.cc/paper/2017/hash/3f5ee243547dee91fbd053c1c4a845aa-Abstract.html.

Denny Vrandecic and Markus Krötzsch. Wikidata: a free collaborative knowledgebase. Commun. ACM, 57(10):78–85, 2014. doi: 10.1145/2629489. URL https://doi.org/10.1145/2629489.

Stefan Wager, Sida Wang, and Percy Liang. Dropout training as adaptive regularization. In Christopher J. C. Burges, Léon Bottou, Zoubin Ghahramani, and Kilian Q. Weinberger (eds.), Advances in Neural Information Processing Systems 26: 27th Annual Conference on Neural Information Processing Systems 2013. Proceedings of a meeting held December 5-8, 2013, Lake Tahoe, Nevada, United States, pp. 351–359, 2013. URL https://proceedings.neurips.cc/paper/2013/hash/38db3aed920cf82ab059bfccbd02be6a-Abstract.html.

Yicheng Wang and Mohit Bansal. Robust machine comprehension models via adversarial training. In Marilyn A. Walker, Heng Ji, and Amanda Stent (eds.), Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL-HLT, New Orleans, Louisiana, USA, June 1-6, 2018, Volume 2 (Short Papers), pp. 575–581. Association for Computational Linguistics, 2018. doi: 10.18653/v1/n18-2091. URL https://doi.org/10.18653/v1/n18-2091.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Rémi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander M. Rush. Huggingface's transformers: State-of-the-art natural language processing, 2020.

Jun Yan, Yang Xiao, Sagnik Mukherjee, Bill Yuchen Lin, Robin Jia, and Xiang Ren. On the robustness of reading comprehension models to entity renaming. In Marine Carpuat, Marie-Catherine de Marneffe, and Iván Vladimir Meza Ruíz (eds.), Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL 2022, Seattle, WA, United States, July 10-15, 2022, pp. 508–520. Association for Computational Linguistics, 2022. doi: 10.18653/v1/2022.naacl-main.37. URL https://doi.org/10.18653/v1/2022.naacl-main.37.
