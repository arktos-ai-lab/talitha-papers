> Machine translation (fr) of "MzansiText and MzansiLM: An Open Corpus and Decoder-Only Language Model for South African Languages" by Anri M. Lombard, Simbarashe Mawere, Temi Aina, Ethan Wolff, Sbonelo Gumede, Elan Novick, Francois Meyer, Jan Buys, https://aclanthology.org/2026.lrec-1.109/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## MzansiText et MzansiLM : un corpus ouvert et un modèle de langage de type décodeur uniquement pour les langues sud-africaines

Anri M. Lombard, Simbarashe Mawere, Temi Aina, Ethan Wolff, Sbonelo Gumede, Elan Novick, Francois Meyer, Jan Buys

**Affiliations**  
Anri Lombard, Simbarashe Mawere, Temi Aina, Ethan Wolff, Sbonelo  
Gumede, Elan Novick, Francois Meyer, and Jan Buys  
University of Cape Town  
Cape Town, South Africa  
  


## Résumé

Les modèles de langage uniquement décodeurs peuvent être adaptés à diverses tâches grâce à l'ajustement par instructions, mais la mesure dans laquelle cela se généralise à petite échelle pour les langues peu dotées reste incertaine. Nous nous concentrons sur les langues de l'Afrique du Sud, où nous ne connaissons pas de modèle accessible au public uniquement décodeur qui cible explicitement les onze langues officielles écrites, dont neuf sont à faibles ressources. Nous présentons MzansiText, un corpus de pré-entraînement multilingue organisé avec un pipeline de filtrage reproductible, et MzansiLM, un modèle de langage de 125 millions de paramètres entraîné à partir de zéro. Nous évaluons MzansiLM en compréhension du langage naturel et en génération de langage en utilisant trois régimes d'adaptation : ajustement fin spécifique à la tâche monolingue, ajustement fin spécifique à la tâche multilingue et ajustement fin par instruction multi-tâche général. Le réglage fin monolingue spécifique à la tâche permet d'obtenir de solides performances en génération de texte à partir de données, atteignant 20,65 BLEU sur isiXhosa et rivalisant avec des références encodeur-décodeur plus de dix fois plus grandes. Le réglage fin multilingue spécifique à la tâche bénéficie aux langues étroitement liées sur la classification des sujets, atteignant 78,5% macro-F1 sur la classification des nouvelles en isiXhosa. Bien que MzansiLM s'adapte efficacement aux tâches supervisées NLU et NLG, le raisonnement few-shot reste difficile à cette taille de modèle, avec des performances proches du hasard même pour des modèles décodeur uniquement beaucoup plus grands. Nous publions MzansiText et MzansiLM pour fournir une référence reproductible uniquement décodeur et des conseils clairs sur les stratégies d'adaptation aux langues sud-africaines à petite échelle.

## Mots-clés

création de corpus, modélisation linguistique, modèles de représentation linguistique, langues à faibles ressources, multilinguisme, génération de langage naturel, réglage fin, reconnaissance d'entités nommées, classification de textes, langues sud-africaines

## 1. Introduction

L'application des grands modèles de langage (LLM) aux tâches de traitement automatique des langues a progressé à travers trois phases : les modèles pré-entraînés ajustés pour des tâches spécifiques (BERT, T5) (Devlin et al., 2019; Raffel et al., 2020), l'apprentissage en contexte au moment de l'inférence (GPT-3) (Brown et al., 2020), et l'ajustement par instructions pour une généralisation plus large (Wei et al., 2022; Wang et al., 2023). Chaque phase a reposé sur des modèles de plus en plus grands et plus de données de pré-entraînement, limitant l'applicabilité directe aux contextes peu dotés.

Pour les langues africaines, la recherche sur les modèles de langage a historiquement été menée par des approches uniquement encodeur et encodeur–décodeur (Ogueji et al., 2021; Alabi et al., 2022; Ogundepo et al., 2022; Adelani et al., 2022a), bien que les travaux uniquement décodeur aient récemment augmenté (Tonja et al., 2024a; Uemura et al., 2024; Buzaaba et al., 2025). Malgré cela, la recherche sur le décodeur seul pour les langues africaines en est encore à un stade relativement précoce, et bon nombre des références les plus solides établies sont encore des modèles d'encodeur seul ou d'encodeur-décodeur. Dans cet article, nous nous concentrons sur les langues d'Afrique du Sud, un pays avec une diversité linguistique particulièrement élevée.

L'Afrique du Sud reconnaît onze langues officielles écrites: Sepedi (Sotho du Nord), Sesotho, Setswana, SiSwati, Tshivenda, Xitsonga, Afrikaans, Anglais, isiNdebele, isiXhosa et isiZulu. L'afrikaans et l'anglais sont des langues indo-européennes dans la branche germanique occidentale, tandis que les neuf autres sont des langues bantoues. Les Langues bantoues sont agglutinantes et présentent des systèmes de classes nominales riches (Nurse et Philippson, 2004). Le tableau 1 résume l'usage des langues parlées à la maison et montre que seulement 8,7 % des Sud-Africains parlent l'anglais à la maison (Statistics South Africa, 2024), ce qui souligne la valeur des technologies linguistiques qui fonctionnent sur l'ensemble des langues officielles.

Cet article présente MzansiText et MzansiLM, un corpus de pré-entraînement multilingue soigneusement sélectionné et un modèle de 125 millions de paramètres de type décodeur uniquement, entraîné à partir de zéro avec une couverture de pré-entraînement sur les onze langues sud-africaines officielles écrites. Le jeu de données est disponible sur HuggingFace à anrilombard/mzansi-text et le modèle à anrilombard/mzansilm-125m.

Nous évaluons systématiquement trois régimes d'adaptation : l'ajustement fin monolingue spécifique à la tâche, l'ajustement fin multilingue spécifique à la tâche et l'ajustement par instructions multitâche général. MzansiLM obtient des performances compétitives sur certaines tâches de génération et d'étiquetage de séquences malgré son nombre modeste de paramètres, surpassant dans certains cas des modèles de type décodeur uniquement plus de dix fois plus grands, bien que les architectures basées sur des encodeurs conservent des avantages sur les tâches de classification et d'autres tâches de prédiction structurée et que le raisonnement few-shot reste difficile à cette échelle. En résumé, le présent document apporte les contributions suivantes :

p02-01.png

Tableau 1 : Le nombre de locuteurs L1 pour les onze langues écrites officielles d'Afrique du Sud (Statistics South Africa, 2024).

Nous publions également notre code pour la préparation des données, le pré-entraînement et l'évaluation.

MzansiText, un corpus de préentraînement soigneusement sélectionné avec un pipeline de préparation reproductible et une couverture de préentraînement sur les onze langues sud-africaines officielles écrites.

MzansiLM, un modèle de décodeur à 125M de paramètres entraîné à partir de zéro sur MzansiText.

Une comparaison systématique des différentes approches d'ajustement par instructions à travers les tâches disponibles pour les langues sud-africaines, révélant où les modèles uniquement décodeurs excellent et où ils sont encore insuffisants.

## 2. Travaux connexes

Les recherches actuelles en TAL africain explorent de plus en plus les architectures de type décodeur uniquement, bien que les références à poids ouverts solides soient encore principalement des modèles de type encodeur uniquement et encodeur–décodeur. AfriBERTa (Ogueji et al., 2021) fournit des références encodeur uniquement entraînées à partir de zéro pour plusieurs langues africaines. AfroXLMR (Alabi et al., 2022) adapte XLM-R (Conneau et al., 2020) aux langues africaines grâce à un pré-entraînement continu. Côté encodeur-décodeur, AfriTeVa (Ogundepo et al., 2022; Oladipo et al., 2023) construit des modèles séquence-à-séquence par pré-entraînement sur le corpus WURA, ce qui améliore la qualité pour les langues africaines. Afri-mT5 (Adelani et al., 2022a) adapte mT5 (Xue et al., 2021) pour les langues africaines grâce à un pré-entraînement continu. Aya-101 (Üstün et al., 2024) est un modèle encodeur–décodeur ajusté par instructions couvrant 101 langues, fournissant un point de référence multilingue large.

Un ensemble de travaux restreint mais croissant étudie les modèles de décodeurs uniquement pour les langues africaines. InkubaLM (Tonja et al., 2024a) est un LM de 0,4 milliard de paramètres entraîné à partir de zéro sur un corpus qui comprend l'isiZulu, l'isiXhosa, le Yoruba, le Hausa et le Swahili, obtenant des résultats compétitifs sur AfriXNLI et AfriMMLU, surpassant SmolLM-1.7B (Allal et al., 2024) et égalant ou dépassant LLaMA 3-8B (Dubey et al., 2024) sur ces tâches malgré un nombre beaucoup moins élevé de paramètres. AfroLlama-V1 Jacaranda Health et al. (2024) applique le pré-entraînement continu et l'ajustement par instructions à Llama-3-8B pour le swahili, l'isiXhosa, l'isiZulu, le yoruba, le hausa et l'anglais. AfriInstruct (Uemura et al., 2024) poursuit le pré-entraînement de LLaMA-2-7B sur les langues africaines, puis procède à un ajustement par instructions sur diverses tâches africaines. Lugha-Llama (Buzaaba et al., 2025) adapte Llama-3.1-8B (Buzaaba et al., 2025) grâce à un préentraînement continu pour les langues africaines.

Notre travail aborde trois lacunes. Premièrement, les modèles précédents de type décodeur uniquement ne couvrent que des sous-ensembles de langues sud-africaines (principalement l'afrikaans, l'isiXhosa, l'isiZulu), jamais les onze. Deuxièmement, les stratégies d'adaptation sont rarement comparées : certaines se concentrent sur le pré-entraînement continu (Alabi et al., 2022 ; Ogundepo et al., 2022 ; Buzaaba et al., 2025), d'autres sur l'ajustement par instructions (Uemura et al., 2024), mais des comparaisons systématiques entre l'ajustement par instructions monolingue et multilingue spécifique à la tâche et l'ajustement par instructions multitâche restent absentes. Troisièmement, l'évaluation se concentre sur des bancs d'essai larges qui excluent souvent les langues situées à l'extrémité inférieure du spectre de disponibilité des ressources (IrokoBench (Adelani et al., 2025), AfriQA (Ogundepo et al., 2023)) plutôt que sur des jeux de données spécifiques aux langues sud-africaines couvrant à la fois la compréhension et la génération.

## 3. Jeu de données de pré-entraînement (MzansiText)

L'entraînement d'un modèle de langage de type décodeur uniquement à partir de zéro nécessite d'abord un corpus de prétraînement approprié. Nous construisons donc MzansiText, un corpus multilingue soigneusement sélectionné pour les onze langues sud-africaines officielles écrites, en agrégeant des sources publiques et en appliquant un pipeline de préparation reproductible basé sur les meilleures pratiques établies pour les corpus web et multilingues à grande échelle. Cette section présente les sources de données, le pipeline de préparation et la distribution des tokens résultante.

## Sources

Nous nous appuyons sur les ressources linguistiques publiques ayant une couverture substantielle ou une pertinence pour les langues sud-africaines.

mC4 (Raffel et al., 2020) consiste en du texte web de Common Crawl couvrant 101 langues avec filtrage et déduplication.

CulturaX (Nguyen et al., 2024) est un grand jeu de données multilingue qui applique un processus d'identification de la langue et de nettoyage en plusieurs étapes.

WURA (Oladipo et al., 2023) nettoie mC4 pour les langues africaines et le combine avec des crawls ciblés de sites d’actualités locaux.

Glot500-c (Imani et al., 2023) couvre 511 langues, agrégeant plusieurs sources et appliquant un nettoyage et une déduplication.

NCHLT Text (Eiselen et Puttkammer, 2014) fournit des corpus monolingues pour les langues sud-africaines développés à travers des initiatives nationales. Le matériau est plus petit, mais plus propre, que les autres corpus collectés sur le Web.

CC100 (Wenzek et al., 2020) comprend des données monolingues extraites de Common Crawl. Il offre une couverture large mais une qualité inégale, donc un filtrage supplémentaire est appliqué pour nos cibles.

ParaCrawl (Projet ParaCrawl, 2020) est un texte parallèle aligné au niveau des phrases extrait du web. Il est utile comme indicateur de contenu et de terminologie dans la langue visée, bien que le bruit d'alignement et le biais de domaine soient des défis connus et soient atténués par un filtrage strict et une déduplication. Nous utilisons les données monolingues des langues africaines tirées de ParaCrawl pour WMT2022.

Inkuba-Mono (Lelapa AI - Fundamental Research Team, 2024) fournit des corpus monolingues utilisés pour la famille des LM Inkuba (Tonja et al., 2024b). Il inclut l'isiZulu et l'isiXhosa parmi cinq langues africaines, et est basé sur des textes web publics et des sources d'actualités pour des langues spécifiques.

## Équilibre linguistique

Nous avons divisé les données de pré-entraînement en 80%/10%/10% d'entraînement, de validation et de test. Cependant, pour empêcher les langues bien dotées de dominer l'arrêt précoce et la sélection du modèle, les ensembles de validation et de test sont limités à deux millions de tokens par langue. Sauf indication contraire, tous les comptages de tokens sont calculés avec le tokeniseur de 65 536 tokens décrit dans la section 4. Le tableau 2 rapporte les comptages de tokens par langue et les parts au sein de chaque ensemble. Notez que nous utilisons les données en anglais uniquement à partir de WURA, Glot500 et NCHLT Text.

En raison du déséquilibre des ressources entre les langues, la distribution résultante est fortement biaisée vers l'afrikaans et l'anglais (environ 84% combinés). Nous avons expérimenté un mélange de pré-entraînement plus équilibré en limitant l'anglais et l'afrikaans à 25 % chacun dans les données d'entraînement. Toutefois, cette version équilibrée a entraîné une dégradation mesurable des tâches en aval (voir l'annexe A). Nous avons donc conservé la distribution naturelle pour maximiser le volume de données de haute qualité utilisables dans ce contexte peu doté, tout en assurant une couverture de pré-entraînement pour chaque langue officielle.

## Pipeline de préparation

Nous mettons en œuvre un pipeline déterministe à plusieurs étapes avec Datatrove pour standardiser la qualité à travers les sources et les langues (Hugging Face DataTrove Team, 2024). La conception suit les meilleures pratiques signalées pour les grands corpus Web tels que C4/T5 (Raffel et al., 2020), Gopher (Rae et al., 2021), CulturaX (Nguyen et al., 2024) et FineWeb (Penedo et al., 2024):

1. Appliquer l'identification de la langue au niveau du document et de la ligne, en conservant les segments dont la langue dominante est l'une des onze cibles.

2. Normaliser et supprimer le texte passe-partout, y compris la suppression du HTML, la normalisation Unicode, les caractères de contrôle et l'excès d'espace blanc.

3. Imposer des contraintes structurelles sur la longueur, le système d'écriture, et signaler les distributions de caractères inattendues.

4. Supprimer le contenu exact et quasi-dupliqué à l'aide du hachage et des signatures de style MinHash, à la fois à l'intérieur et entre les sources.

5. Appliquer le contrôle de sécurité pour filtrer les informations personnellement identifiables et d'autres contenus sensibles en utilisant des heuristiques conservatrices.

6. Appliquer des filtres de qualité heuristiques pour éliminer les textes standardisés, les textes passe-partout et les textes contenant peu d'informations.

7. Regrouper de courts fragments de haute qualité dans des enregistrements d'entraînement d'environ mille tokens tout en préservant les limites des phrases.

Le tableau 3 présente les comptages de tokens avant et après la déduplication et le filtrage. À travers les langues, la déduplication supprime 4,0 pour cent du nombre de mots d'origine, tandis que le filtrage ultérieur supprime 22,9 pour cent du texte dédupliqué, les réductions absolues les plus importantes étant observées pour l'afrikaans, l'isiZulu et l'isiXhosa.

## 4. Pré-entraînement du modèle

MzansiLM est un modèle compact à décodeur uniquement entraîné sur MzansiText. Nous utilisons la configuration d'architecture de MobileLLM à 125M paramètres (Liu et al., 2024), qui utilise des hyperparamètres optimisés pour les modèles à petite échelle grâce à des études d'ablation systématique, et adoptons une pile de décodeur de style LLaMA avec une auto-attention causale (Touvron et al., 2023). La longueur de contexte maximale est de 2 048. Nous entraînons un tokeniseur BPE (Sennrich et al., 2015) avec une taille de vocabulaire de 65 536 sur notre partition de pré-entraînement (tous les comptes de tokens des jeux de données rapportés dans cet article sont calculés avec ce tokeniseur).

p04-01.png

Tableau 2 : Nombre de tokens par langue et par partition après identification de la langue et filtrage à l'aide de notre tokeniseur de 65 536 tokens. Les pourcentages indiquent la part de chaque langue au sein d'une partition. Les partitions de validation et de test appliquent une limite de deux millions de tokens par langue.

p04-02.png

Tableau 3 : Nombre de mots par source à trois étapes du pipeline, agrégés par langues.

L'optimisation et la planification suivent la recette MobileLLM à l'échelle 125M. Nous entraînons pendant cinq époques sur la partie d'entraînement et surveillons la perte d'entropie croisée et l'exactitude moyenne des tokens sur les ensembles d'entraînement et de validation. Pour éviter que les langues à plus grandes ressources ne dominent la perte sur les données de validation, nous faisons la moyenne des pertes sur les données de validation à travers les langues. Tous les runs utilisent quatre accélérateurs NVIDIA A100 avec 80 Go de mémoire chacun. Le pré-entraînement de bout en bout s'achève en environ 27 heures.

## 5. Ajustement par instructions

Nous adaptons le modèle de base MzansiLM à plusieurs tâches. Dans nos expériences, nous testons trois régimes d'adaptation qui diffèrent par leur niveau de généralisation : l'ajustement fin spécifique à la tâche monolingue représente le champ d'application le plus étroit, l'ajustement fin spécifique à la tâche multilingue regroupe les langues apparentées sous une structure de tâche partagée, et l'ajustement par instructions multitâche combine toutes les tâches et les langues dans un seul mélange d'entraînement. Il reste flou dans la littérature actuelle quel régime est le plus efficace à cette échelle de modèle et comment cela diffère selon les langues et les tâches. Les travaux antérieurs montrent que l'efficacité de l'ajustement fin monolingue par rapport à l'ajustement fin multilingue varie selon la tâche et la paire de langues (Eisenschlos et al., 2019 ; Tang et al., 2021), tandis que l'ajustement par instructions multi-tâches introduit des compromis supplémentaires entre la couverture des tâches et la performance spécifique à la tâche (Uemura et al., 2024).

## 5.1. Jeux de données

Nous avons identifié des jeux de données de compréhension et de génération de langage naturel couvrant plusieurs langues sud-africaines qui conviennent à l'ajustement fin par instruction. Le tableau 4 indique les comptes d'entraînement, de validation et de test pour les jeux de données supervisés dans notre mélange principal d'ajustement par instructions. Nous utilisons les répartitions existantes lorsqu'elles sont fournies; sinon, nous créons une répartition de validation stratifiée à partir des données d'entraînement pour l'arrêt précoce.

## Classification des documents

MasakhaNEWS (Adelani et al., 2023) et SIB-200 (Adelani et al., 2024) fournissent une classification de sujets au niveau document. MasakhaNEWS contient des articles de presse répartis sur sept catégories d'actualités, tandis que SIB-200 contient des phrases étiquetées dans sept catégories. INJONGO Intent (Yu et al., 2025) vise la classification d'intention avec 40 classes d'intention réparties sur cinq domaines.

p05-01.png

Tableau 4 : Données supervisées utilisées pour l'ajustement par instructions, rapportées par tâche et par langue. Les comptes incluent à la fois les tokens d'invite et de complétion.

## Etiquetage des séquences

Pour l'étiquetage de séquences, nous utilisons MasakhaPOS (Dione et al., 2023) pour l'étiquetage morpho-syntaxique et MasakhaNER 2.0 (Adelani et al., 2022b) pour la reconnaissance d'entités nommées.

## Génération

AfriHG (Ogunremi et al., 2024) évalue le résumé automatique via la génération de titres pour l'isiXhosa et l'isiZulu, tandis que T2X (Meyer et Buys, 2024) évalue la génération de texte à partir de données (mappage de triplets à des phrases descriptives) en isiXhosa. La disponibilité d'ensembles de données de génération appropriés pour la plupart des langues cibles reste très limitée.

## Compréhension de lecture et compréhension few-shot

Belebele (Bandarkar et al., 2024) évalue la compréhension en lecture à choix multiples. IrokoBench (Adelani et al., 2025) est une suite de bancs d'essai pour évaluer le raisonnement few-shot sur les langues africaines, comprenant trois tâches : AfriXNLI pour l'inférence en langage naturel, AfriMMLU pour les questions à choix multiples basées sur les connaissances, et AfriMGSM pour les problèmes mathématiques à énoncé. Ces tâches sont difficiles même pour les LM à grande échelle, dont beaucoup présentent une performance au niveau du hasard (Adelani et al., 2025).

## 5.2. Configuration du réglage fin

Nous formatons toutes les tâches supervisées comme une prédiction du prochain token, préservant l'architecture sans encodeur en n'introduisant ni composants encodeurs ni têtes spécifiques à la tâche. Les entrées utilisent une longueur maximale de 2 048 tokens pour la classification et l'étiquetage et de 1 024 tokens pour la génération. Nous appliquons un arrêt précoce sur chaque ensemble de validation de tâche et sélectionnons les points de contrôle par la métrique de validation principale de la tâche, en utilisant l'exactitude des tokens pour l'étiquetage de séquences et les métriques standard de la tâche ailleurs. Lorsque plusieurs modèles d'instructions sont disponibles, l'entraînement les parcourt pour couvrir les formats rencontrés dans les invites à zéro, un et trois exemples.

Pour la plupart des tâches, nous utilisons les modèles d'invite de LM Evaluation Harness (EleutherAI, 2024) afin de garantir la cohérence entre les formats d'entraînement et d'évaluation. Pour T2X et AfriHG, nous utilisons des modèles standard qui invitent le modèle avec une entrée et demandent la sortie correspondante.

Nous utilisons LoRA pour le réglage fin efficace en paramètres avec un rang de 128, un facteur d'échelle α = 256, et un dropout de 0,1, appliqué aux projections d'attention et feed-forward. La plupart des tâches ont des données d'entraînement limitées et les modèles surapprennent sans adaptation efficace en paramètres telle que LoRA. Nous avons effectué un réglage bayésien des hyperparamètres et utilisé des paramètres adaptés du pré-entraînement à moins qu'une tâche ne nécessite un horizon d'entraînement plus court. Nous avons fixé le nombre d'époques de réglage fin pour chaque tâche : MasakhaNEWS, INJONGO Intent, et MasakhaPOS s'entraînent pendant 20 époques, SIB-200 pendant 15 époques, MasakhaNER 2.0 pendant 50 époques, AfriHG pendant 3 époques, et T2X pendant 4 époques.

Nous comparons les approches d'adaptation suivantes de notre modèle de base MzansiLM :

Base 0-shot : pas d'ajustement fin et pas d'exemples en contexte lors de l'évaluation.

Base few-shot : pas d’affinage mais 1 ou 3 exemples en contexte à l’évaluation.

Réglage fin spécifique à la tâche et monolingue : régler finement un modèle séparé pour chaque paire tâche-langue en utilisant uniquement des exemples de cette langue et de cette tâche.

Réglage fin multilingue spécifique à la tâche : régler finement un modèle par tâche en regroupant toutes les langues avec des exemples pour cette tâche, permettant un transfert interlingue dans un espace d'étiquettes fixe.

Ajustement par instructions multi-tâches : ajuster finement un seul modèle sur toutes les tâches et toutes les langues conjointement en utilisant un mélange d'échantillonnage pondéré.

p06-01.png

Tableau 5 : Résultats combinés pour l'isiXhosa et l'isiZulu à travers T2X (génération de texte à partir de données) et AfriHG (génération de titres). Le texte en gras indique la meilleure performance ; le soulignement indique la deuxième meilleure.

Dans le régime multi-tâches, nous utilisons des poids d'échantillonnage fixes par ensemble de données pour équilibrer la supervision entre les types de tâches. Dans tous les régimes, nous réutilisons le tokeniseur décrit dans la Section 4. Le décodage au moment du test suit les paramètres appropriés à la tâche. Les résultats des tableaux 5 à 11 proviennent directement des trois régimes définis ici.

p06-02.png

Tableau 6 : Scores Macro-F1 pour la classification de sujets MasakhaNEWS. Le gras indique la meilleure performance, tandis que le soulignement indique la deuxième meilleure.

p06-03.png

Tableau 7 : Scores Macro-F1 pour la reconnaissance d'entités nommées MasakhaNER 2.0. Le texte en gras indique la meilleure performance, tandis que le soulignement indique la deuxième meilleure.

## 6. Résultats

Nous évaluons MzansiLM et ses variantes affinées dans toutes les tâches énumérées dans la section 5.1. Les résultats sont présentés dans les tableaux 5 à 11. Cette section aborde deux questions de recherche. Premièrement, comment les trois stratégies d'ajustement fin — monolingue spécifique à la tâche, multilingue spécifique à la tâche et multitâche général par instructions — se comparent-elles les unes aux autres ? Deuxièmement, dans quelle mesure MzansiLM est-il compétitif à l'échelle 125M par rapport aux modèles de référence plus grands ?

p07-01.png

Tableau 8 : Exactitude par token pour l'étiquetage morpho-syntaxique MasakhaPOS. Le texte en gras indique la meilleure performance, tandis que le soulignement indique la deuxième meilleure.

## 6.1. Comparaison des stratégies de réglage fin

Tous les régimes de réglage fin augmentent les performances bien au-dessus du modèle de base pour la classification des documents. Sur MasakhaNEWS (Tableau 6), le réglage fin spécifique à la tâche multilingue atteint le macro-F1 le plus élevé en isiXhosa, bénéficiant d'un signal partagé entre les langues bantoues étroitement apparentées, tandis que le réglage fin spécifique à la tâche monolingue est compétitif en anglais. Sur SIB-200 (Tableau 9), le réglage fin spécifique à la tâche monolingue et multilingue améliore l'exactitude par rapport à l'invite de base, mais la variante leader varie selon la langue et aucun régime unique ne domine. La performance d'INJONGO Intent (Tableau 9) reste proche du hasard (2,5 %) pour tous les régimes de réglage fin à cette taille de modèle. Pour l'étiquetage des séquences (tableaux 7 et 8), l'invite du modèle de base ne produit pas de résultats utilisables. Le réglage fin spécifique à la tâche monolingue est le régime d'adaptation le plus efficace, tandis que le réglage fin spécifique à la tâche multilingue et le réglage fin multitâche général sont moins performants à cette échelle de modèle.

Le réglage fin monolingue spécifique à la tâche est nettement plus performant que l'invite de base et le réglage fin multitâche général pour la génération de texte à partir de données en isiXhosa (Tableau 5), les gains indiquant qu'une supervision ciblée est essentielle à cette échelle. La génération de titres en isiXhosa et en isiZulu reste problématique, le modèle de base étant proche de zéro. Parmi les variantes ajustées, l’ajustement multilingue spécifique à la tâche est le plus fort pour l’isiXhosa, tandis que l’ajustement monolingue spécifique à la tâche domine en isiZulu (tableau 5).

L'exactitude normalisée sur la compréhension de la lecture de Belebele (tableau 10) se regroupe près du hasard pour les langues sud-africaines sous invite de base. Le réglage fin multi-tâche général améliore l'exactitude en anglais et en afrikaans, mais pas dans les langues cible. Sur la suite d'évaluation IrokoBench pour le raisonnement few-shot (Tableau 11), le réglage fin général multitâche n'améliore pas les performances par rapport à l'invite de base à cette échelle.

## 6.2. Comparaison avec les modèles de référence

MzansiLM démontre des performances compétitives face à des modèles plus grands sur plusieurs tâches spécifiques. Le réglage fin spécifique à la tâche monolingue sur les données T2X de génération de texte à partir de données atteint 20,65 BLEU en isiXhosa, dépassant mT5-base et rivalisant avec les références encodeur–décodeur plus de dix fois plus grandes (Tableau 5). En reconnaissance d'entités nommées, le réglage fin spécifique à la tâche monolingue surpasse substantiellement toutes les autres références basées uniquement sur le décodeur, y compris InkubaLM avec 0,4 milliard de paramètres, AfroLlama-V1 avec 8 milliards de paramètres, et même Llama-3.1-70B-Instruct, démontrant que la supervision spécifique à la tâche à petite échelle peut dépasser les invites few-shot de modèles beaucoup plus grands (Tableau 7). Le réglage fin multilingue spécifique à la tâche atteint 78,5% de macro-F1 en isiXhosa sur la classification des sujets MasakhaNEWS, surpassant à la fois InkubaLM et AfroLlama-V1 (tableau 6). Cependant, MzansiLM reste moins compétitif en étiquetage morpho-syntaxique et en reconnaissance d'entités nommées, avec des gains significatifs uniquement grâce au réglage fin spécifique à la tâche monolingue et une performance substantiellement plus forte des références plus grandes basées sur les invites ou l'encodeur (Tableaux 8 et 7).

Sur les tâches où MzansiLM atteint des performances proches du hasard, il égale ou dépasse d'autres modèles de décodeur seul à des échelles comparables ou plus grandes, ce qui indique que ces tâches sont fondamentalement difficiles pour les architectures de décodeur seul en dessous de 70 milliards de paramètres. Sur INJONGO Intent, les performances de MzansiLM sont comparables à celles d'InkubaLM à 0,4B et d'AfroLlama-V1 à 8B, seul Llama-3.1-70B-Instruct montrant une amélioration substantielle (tableau 9). De même, l'exactitude normalisée de MzansiLM sur Belebele en compréhension de lecture correspond à celle d'InkubaLM et d'AfroLlama-V1 dans les langues sud-africaines, tous les modèles de type décodeur seul en dessous de 70 milliards de paramètres restant proches du hasard (Tableau 10). Sur AfriXNLI, AfriMMLU et AfriMGSM, le schéma se répète : les performances de MzansiLM s'alignent sur celles des modèles uniquement décodeurs jusqu'à 8 milliards de paramètres, et des gains substantiels nécessitent un passage à l'échelle à 70 milliards (tableau 11).

Les modèles à encodeur seul conservent un net avantage sur les tâches de classification et d'étiquetage de séquences de haute précision. AfroXLMR-large obtient systématiquement des scores macro-F1 supérieurs à 89 sur MasakhaNEWS et MasakhaNER 2.0, nettement supérieurs aux variantes affinées de MzansiLM (tableaux 6 et 7). Sur SIB-200 et INJONGO Intent, les références uniquement encodeurs atteignent une exactitude dans la fourchette de 80-90 tandis que tous les modèles uniquement décodeurs restent bien en dessous, avec INJONGO Intent particulièrement difficile pour les architectures uniquement décodeurs à toute échelle en dessous de 70B (Tableau 9). Les modèles encodeur–décodeur dominent la compréhension de lecture et la génération de titres. Aya-101 avec 13 milliards de paramètres atteint une exactitude normalisée de 65,9 sur Belebele isiXhosa, dépassant largement tous les modèles uniquement décodeurs, y compris ceux à l'échelle de 70 milliards (Tableau 10). De même, AfriTeVa V2 et Aya-101 surpassent considérablement MzansiLM sur la génération de titres AfriHG (tableau 5).

p08-01.png

Tableau 9 : Exactitude pour SIB-200 (classification de sujets) et INJONGO Intent (classification d'intentions). Le texte en gras indique la meilleure performance, tandis que le soulignement indique la deuxième meilleure.

p08-02.png

Tableau 10 : Exactitude normalisée pour la compréhension de la lecture de Belebele. Le caractère gras indique la meilleure performance, tandis que le caractère souligné indique la deuxième meilleure performance.

Dans l'ensemble, ces résultats montrent que la supervision spécifique à la tâche est la plus efficace pour la génération et l'étiquetage de séquences à 125 millions de paramètres, que le réglage fin multilingue spécifique à la tâche peut aider les langues bantoues étroitement apparentées sur la classification de sujets, et que les modèles à base d'encodeurs restent préférables pour les tâches de prédiction plus structurées. Le raisonnement à choix multiple few-shot, la compréhension en lecture et la classification d'intention sont difficiles pour les modèles décodeur uniquement en dessous de 70 milliards de paramètres, ce qui indique que ces tâches nécessitent une mise à l'échelle supplémentaire. Pour certaines langues, cela n'est pas possible, auquel cas les architectures basées uniquement sur l'encodeur et encodeur–décodeur restent les choix les plus viables et efficaces en termes de données.

p09-01.png

Tableau 11 : Exactitude pour les tâches de suivi d'instructions d'IrokoBench : AfriXNLI, AfriMMLU et AfriMGSM. Le texte en gras indique la meilleure performance, tandis que le soulignement indique la deuxième meilleure.

## 7. Conclusion

Cet article a présenté MzansiText et MzansiLM, établissant un LM ouvert, reproductible et de type décodeur uniquement pour les onze langues sud-africaines écrites. Les évaluations de trois régimes d'adaptation montrent que la supervision spécifique à la tâche est la plus efficace à cette échelle, tandis que le raisonnement few-shot et la compréhension de la lecture restent difficiles en dessous de 70 milliards de paramètres. Nos résultats clarifient le rôle des LM décodeur uniquement à petite échelle pour les langues peu dotées. Plutôt que de remplacer les modèles uniquement encodeur et encodeur–décodeur sur des tâches où ces architectures restent plus performantes, telles que la classification et la prédiction structurée, MzansiLM sert de référence reproductible uniquement décodeur qui aide à identifier où le réglage fin spécifique à la tâche est efficace et où les architectures alternatives sont encore préférables. En même temps, nos résultats montrent que des modèles plus petits entraînés à partir de zéro avec des choix de conception solides et une couverture linguistique spécifique à la région peuvent encore égaler ou même surpasser des modèles beaucoup plus grands sur des tâches de génération structurée. MzansiText, MzansiLM et notre ensemble complet de résultats fournissent un banc d'essai pour les recherches futures sur la modélisation du langage pour les langues sud-africaines.

## Limites

Nous entraînons un modèle de 125M de paramètres, qui s'aligne sur les attentes de la loi d'échelle étant donné notre volume de données de pré-entraînement et notre budget de calcul. Cette échelle permet la reproductibilité et l'itération rapide, mais limite notre capacité à évaluer les capacités émergentes telles que le raisonnement few-shot et la modélisation des dépendances à long terme. Le budget de tokens du modèle limite la conception des invites pour les entrées multi-exemples, et la performance sur les tâches nécessitant une capacité de raisonnement substantielle reste proche du hasard. Ces contraintes sont cohérentes avec le comportement de mise à l'échelle observé dans les modèles de décodeur uniquement à ce nombre de paramètres et reflètent notre objectif d'établir une base de référence reproductible plutôt que d'atteindre des performances de pointe sur toutes les tâches.

La composition des données est une deuxième limitation. Le mélange de pré-entraînement est fortement biaisé vers l'afrikaans et l'anglais. Comme détaillé dans la Section 3, nous avons expérimenté avec un corpus plus équilibré mais avons observé une dégradation mesurable sur les tâches en aval et avons donc conservé la distribution naturelle.

Bien que MzansiText offre une couverture de pré-entraînement pour les onze langues officielles, notre évaluation en aval se concentre sur les huit langues pour lesquelles nous avons identifié la couverture de banc d'essai publique la plus directement comparable pour les tâches considérées dans cet article. Des ressources d'évaluation publiques existent pour l'isiNdebele, le Tshivenda et le Xitsonga, mais leur couverture est plus fragmentée à travers les tâches et ne s'aligne pas aussi proprement avec la suite de bancs d'essai utilisée ici.

Le mélange général d'ajustement par instructions introduit des compromis : la combinaison des tâches et des langues améliore la couverture mais dilue le signal spécifique à la tâche, en particulier pour les tâches génératives à faibles ressources. La portée de l'évaluation est une autre contrainte. Nous nous concentrons sur des tâches non liées à la traduction et adoptons des métriques automatisées, qui offrent une comparabilité mais ne capturent pas pleinement la fluidité, la gravité des erreurs ou la qualité de la sortie.

## Considérations éthiques

Tous les ensembles de données utilisés dans cette étude sont accessibles au public et ont été recueillis à partir de ressources multilingues ouvertes. Aucune donnée privée ou générée par l'utilisateur n'a été incluse. Le modèle publié est de petite taille, entraîné à des fins de recherche, et peu susceptible de causer des dommages ou un usage abusif. Nous encourageons une utilisation responsable et une citation claire des ensembles de données et des modèles.

## Remerciements

Ce travail repose sur des recherches soutenues en partie par la National Research Foundation d'Afrique du Sud (Numéro de Subvention 151601) et le programme Telkom–National Research Foundation (TelkomNRF) Future Technologies. Les calculs ont été effectués à l'aide des installations fournies par l'équipe de calcul haute performance d'ICTS de l'Université de Cape Town : https://hpc.uct.ac.za

## Notes

1 https://github.com/Anri-Lombard/sallm

## 8. Références

David Ifeoluwa Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, and Andiswa Bukula. 2022a. A few thousand translations go a long way! Leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba O. Alabi, Yanke Mao, Haonan Gao, and En-Shiun Annie Lee. 2024. Sib-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Kanda Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. Masakhanews: News topic classification for african languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O. Alabi, Shamsuddeen H. Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Elvis Mboning, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo L. Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Adeyemi, Gilles Q. Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu Ngoli, and Dietrich Klakow. 2022b. Masakhaner 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Salomey Osei, Shamsuddeen Hassan Muhammad, Sokhar Samb, Tadesse Kebede Guge, Tombekai Vangoni Sherman, and Pontus Stenetorp. 2025. Irokobench: A new benchmark for african languages in the age of large language models. In Proceedings of the 2025 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to african languages via multilingual adaptive fine-tuning. In Proceedings of the AfricaNLP Workshop at ICLR.

Loubna Ben Allal, Anton Lozhkov, Elie Bakouch, Leandro von Werra, and Thomas Wolf. 2024. Smollm - blazingly fast and remarkably powerful.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024. The belebele benchmark: a parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 749–775, Bangkok, Thailand. Association for Computational Linguistics.

Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D. Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel M. Ziegler, Jeffrey Wu, Clemens Winter, Christopher Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877–1901. Curran Associates, Inc.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025.

Lugha-llama: Adapting large language models for african languages. CoRR, abs/2504.06536. DBLP entry for the arXiv version.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. Bert: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of NAACL-HLT.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Fatoumata Ouoba Kabore, Amelia Taylor, Godson Kalipe, Tebogo Macucwa, Vukosi Marivate, Tajuddeen Gwadabe, Mboning Tchiaze Elvis, Ikechukwu Onyenwe, Gratien Atindogbe, Tolulope Adelani, Idris Akinade, Olanrewaju Samuel, Marien Nahimana, Théogène Musabeyezu, Emile Niyomutabazi, Ester Chimhenga, Kudzai Gotosa, Patrick Mizha, Apelete Agbolo, Seydou Traore, Chinedu Uchechukwu, Aliyu Yusuf, Muhammad Abdullahi, and Dietrich Klakow. 2023. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900, Toronto, Canada. Association for Computational Linguistics.

Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Amy Yang, Angela Fan, Anirudh Goyal, Anthony Hartshorn, Aobo Yang, Archi Mitra, Archie Sravankumar, Artem Korenev, Arthur Hinsvark, Arun Rao, Aston Zhang, Aurelien Rodriguez, Austen Gregerson, Ava Spataru, Baptiste Roziere, Bethany Biron, Binh Tang, Bobbie Chern, Charlotte Caucheteux, Chaya Nayak, Chloe Bi, Chris Marra, Chris McConnell, Christian Keller, Christophe Touret, Chunyang Wu, Corinne Wong, Cristian Canton Ferrer, Cyrus Nikolaidis, Damien Allonsius, Daniel Song, Danielle Pintz, Danny Livshits, David Esiobu, Dhruv Choudhary, Dhruv Mahajan, Diego Garcia-Olano, Diego Perino, Dieuwke Hupkes, Egor Lakomkin, Ehab AlBadawy, Elina Lobanova, Emily Dinan, Eric Michael Smith, Filip Radenovic, Frank Zhang, Gabriel Synnaeve, Gabrielle Lee, Georgia Lewis Anderson, Graeme Nail, Gregoire Mialon, Guan Pang, Guillem Cucurull, Hailey Nguyen, Hannah Korevaar, Hu Xu, Hugo Touvron, Iliyan Zarov, Imanol Arrieta Ibarra, Isabel M. Kloumann, Ishan Misra, Ivan Evtimov, Jade Copet, Jaewon Lee, Jan Geffert, Jana Vranes, Jason Park, Jay Mahadeokar, Jeet Shah, Jelmer van der Linde, Jennifer Billock, Jenny Hong, Jenya Lee, Jeremy Fu, Jianfeng Chi, Jianyu Huang, Jiawen Liu, Jie Wang, Jiecao Yu, Joanna Bitton, Joe Spisak, Jongsoo Park, Joseph Rocca, Joshua Johnstun, Joshua Saxe, Junteng Jia, Kalyan Vasuden Alwala, Kartikeya Upasani, Kate Plawiak, Ke Li, Kenneth Heafield, Kevin Stone, Khalid El-Arini, Krithika Iyer, Kshitiz Malik, Kuenley Chiu, Kunal Bhalla, Lauren Rantala-Yeary, Laurens van der Maaten, Lawrence Chen, et al. 2024. The llama 3 herd of models.

Julian Eisenschlos, Sebastian Ruder, Piotr Czapla, Marcin Kadras, Sylvain Gugger, and Jeremy Howard. 2019. MultiFiT: Efficient multi-lingual language model fine-tuning. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 5702–5707, Hong Kong, China. Association for Computational Linguistics.

EleutherAI. 2024. lm-evaluation-harness (v0.4.3).

Hugging Face DataTrove Team. 2024. Datatrove: Large-scale data processing for llm training. Open-source library for processing, filtering, and deduplicating web-scale text.

Zechun Liu, Changsheng Zhao, Forrest Iandola, Chen Lai, Yuandong Tian, Igor Fedorov, Yunyang Xiong, Ernie Chang, Yangyang Shi, Raghuraman Krishnamoorthi, Liangzhen Lai, and Vikas Chandra. 2024. Mobilellm: Optimizing sub-billion parameter language models for on-device use cases.

Francois Meyer and Jan Buys. 2024. Triples-toisixhosa (t2x): Addressing the challenges of low-resource agglutinative data-to-text generation. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 16841–16854, Torino, Italia. ELRA and ICCL.

Thuat Nguyen, Chien Van Nguyen, Viet Dac Lai, Hieu Man, Nghia Trung Ngo, Franck Dernoncourt, Ryan A. Rossi, and Thien Huu Nguyen. 2024. Culturax: A cleaned, enormous, and multilingual dataset for large language models in 167 languages. In Proceedings of the Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 4226–4237, Torino, Italy. ELRA and ICCL.

Derek Nurse and Gérard Philippson, editors. 2004. The Bantu Languages. Routledge. Overview of Bantu typology, including noun-class systems.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Odunayo Ogundepo, Tajuddeen R. Gwadabe, Clara E. Rivera, Jonathan H. Clark, Sebastian Ruder, David Ifeoluwa Adelani, Bonaventure F. P. Dossou, Abdou Aziz Diop, Claytone Sikasote, Gilles Hacheme, Happy Buzaaba, Ignatius Ezeani, Rooweither Mabuya, Salomey Osei, Chris Emezue, Albert Njoroge Kahira, Shamsuddeen Hassan Muhammad, Akintunde Oladipo, Abraham Toluwase Owodunni, Atnafu Lambebo Tonja, Iyanuoluwa Shode, Akari Asai, Tunde Oluwaseyi Ajayi, Clemencia Siro, Steven Arthur, Mofetoluwa Adeyemi, Orevaoghene Ahia, Anuoluwapo Aremu, Oyinkansola Awosan, Chiamaka Chukwuneke, Bernard Opoku, Awokoya Ayodele, Verrah Otiende, Christine Mwase, Boyd Sinkala, Andre Niyongabo Rubungo, Daniel A. Ajisafe, Emeka Felix Onwuegbuzia, Habib Mbow, Emile Niyomutabazi, Eunice Mukonde, Falalu Ibrahim Lawan, Ibrahim Said Ahmad, Jesujoba O. Alabi, Martin Namukombo, Mbonu Chinedu, Mofya Phiri, Neo Putini, Ndumiso Mngoma, Priscilla A. Amouk, Ruqayya Nasir Iro, and Sonia Adhiambo. 2023. AfriQA: Cross-lingual open-retrieval question answering for African languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 14957–14972, Singapore. Association for Computational Linguistics.

Odunayo Ogundepo, Akintunde Oladipo, Mofetoluwa Adeyemi, Kelechi Ogueji, and Jimmy Lin. 2022. Afriteva: Extending "small data" pretraining approaches to sequence-to-sequence models. In Proceedings of the Third Workshop on Deep Learning for Low-Resource Natural Language Processing, pages 126–135, Dublin, Ireland. Association for Computational Linguistics.

Toyib Ogunremi, Serah Akojenu, Anthony Soronnadi, Olubayo Adekanmbi, and David Ifeoluwa Adelani. 2024. Afrihg: News headline generation for african languages. OpenReview.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Toluwalase Owodunni, Odunayo Ogundepo, David Ifeoluwa Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing (EMNLP 2023), pages 158–168, Singapore. Association for Computational Linguistics.

Guilherme Penedo, Hynek Kydlíček, Loubna Ben Allal, Anton Lozhkov, Margaret Mitchell, Colin Raffel, Leandro von Werra, and Thomas Wolf. 2024. The fineweb datasets: Decanting the web for the finest text data at scale. arXiv preprint arXiv:2406.17557.

Jack W. Rae et al. 2021. Scaling language models: Methods, analysis & insights from training gopher. arXiv preprint arXiv:2112.11446.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J. Liu. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of Machine Learning Research, 21(140):1–67.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2015. Improving neural machine translation models with monolingual data. CoRR, abs/1511.06709.

Statistics South Africa. 2024. Census 2022 in brief. Technical report, Stats SA. Table 3.8 & Figure 3.9.

Yuqing Tang, Chau Tran, Xian Li, Peng-Jen Chen, Naman Goyal, Vishrav Chaudhary, Jiatao Gu, and Angela Fan. 2021. Multilingual translation from denoising pre-training. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 3450–3466, Online. Association for Computational Linguistics.

Atnafu Lambebo Tonja, Bonaventure F. P. Dossou, Jessica Ojo, Jenalea Rajab, Fadel Thior, Eric Peter Wairagala, Aremu Anuoluwapo, Pelonomi Moiloa, Jade Abbott, Vukosi Marivate, and Benjamin Rosman. 2024a. InkubaLM: A small language model for low-resource african languages. arXiv preprint arXiv:2408.17024.

Atnafu Lambebo Tonja, Bonaventure F. P. Dossou, Jessica Ojo, Jenalea Rajab, Fadel Thior, Eric Peter Wairagala, Anuoluwapo Aremu, Pelonomi Moiloa, Jade Abbott, Vukosi Marivate, and Benjamin Rosman. 2024b. Inkubalm: A small language model for low-resource african languages. arXiv.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, Aurelien Rodriguez, Armand Joulin, Edouard Grave, and Guillaume Lample. 2023. Llama: Open and efficient foundation language models. arXiv preprint arXiv:2302.13971.

Kosei Uemura, Mahe Chen, Alex Pejovic, Chika Maduabuchi, Yifei Sun, and En-Shiun Annie Lee. 2024. AfriInstruct: Instruction tuning of african languages for diverse tasks. In Findings of EMNLP, pages 13571–13585.

Ahmet Üstün, Viraat Aryabumi, Zheng Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, Freddie Vargus, Phil Blunsom, Shayne Longpre, Niklas Muennighoff, Marzieh Fadaee, Julia Kreutzer, and Sara Hooker. 2024. Aya Model: An instruction finetuned open-access multilingual language model. In Proceedings of ACL, pages 15894–15939.

Yizhong Wang, Yeganeh Kordi, Swaroop Mishra, Alisa Liu, Noah A. Smith, Daniel Khashabi, and Hannaneh Hajishirzi. 2023. Self-instruct: Aligning language models with self-generated instructions. In Proceedings of ACL, pages 13484–13508.

Jason Wei, Maarten Bosma, Vincent Y. Zhao, Kelvin Guu, Adams Wei Yu, Brian Lester, Nan Du, Andrew M. Dai, and Quoc V. Le. 2022. Finetuned language models are zero-shot learners. In Proceedings of the Tenth International Conference on Learning Representations (ICLR), Virtual Conference.

Guillaume Wenzek, Marie-Anne Lachaux, Alexis Conneau, Vishrav Chaudhary, Francisco Guzmán, Armand Joulin, and Édouard Grave. 2020. Ccnet: Extracting high quality monolingual datasets from web crawl data. In Proceedings of the 12th Language Resources and Evaluation Conference (LREC 2020), pages 4003–4012, Marseille, France. European Language Resources Association.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mt5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Hao Yu, Jesujoba Oluwadara Alabi, Andiswa Bukula, Jian Yun Zhuang, En-Shiun Annie Lee, Tadesse Kebede Guge, Israel Abebe Azime, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, Dietrich Klakow, and David Ifeoluwa Adelani. 2025. Injongo: A multicultural intent detection and slot-filling dataset for 16 african languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 9429–9452, Vienna, Austria. Association for Computational Linguistics.

## 9. Références des ressources linguistiques

Eiselen, Roald and Puttkammer, Martin. 2014. SADiLaR NCHLT Text Corpora. SADiLaR Language Resource Management Agency. SADiLaR. PID https://hdl.handle.net/20.500.12185/1.

Imani, Ayyoob and Lin, Peiqin and Kargaran, Amir Hossein and Severini, Silvia and Jalili Sabet, Masoud and Kassner, Nora and Ma, Chunlan and Schmid, Helmut and Martins, André and Yvon, François and Schütze, Hinrich. 2023. Glot500-c. CIS, LMU Munich. Hugging Face. PID https://huggingface.co/datasets/cis-lmu/Glot500.

Jacaranda Health and Stanslaus, Mwongela and Jay, Patel and Rajasekharan, Lusiji Sathy and Lyvia and Francesco, Piccino and Mfoniso, Ukwak and Ellen, Sebastian. 2024. AfroLlama V1: An instruction-tuned Llama model for African languages. Hugging Face. PID https://huggingface.co/Jacaranda/AfroLlama_V1.

Lelapa AI - Fundamental Research Team. 2024. Inkuba-Mono: Monolingual Corpora for African Languages. Lelapa AI. Hugging Face. PID https://huggingface.co/datasets/lelapa/Inkuba-Mono. Dataset accompanying InkubaLM.

Nguyen, Thuat and Nguyen, Chien Van and Lai, Viet Dac and Man, Hieu and Ngo, Nghia Trung and Dernoncourt, Franck and Rossi, Ryan A. and Nguyen, Thien Huu. 2024. CulturaX. UONLP. Hugging Face. PID https://huggingface.co/datasets/uonlp/CulturaX.

Oladipo, Akintunde and Adeyemi, Mofetoluwa and Ahia, Orevaoghene and Owodunni, Abraham Toluwalase and Ogundepo, Odunayo and Adelani, David Ifeoluwa and Lin, Jimmy. 2023. WURA. Castorini. Hugging Face. PID https://huggingface.co/datasets/castorini/wura.

ParaCrawl Project. 2020. ParaCrawl Release v7.1. ParaCrawl Project. ParaCrawl. PID https://paracrawl.eu/v7-1.

## A. Mélange équilibré de pré-entraînement

Comme indiqué dans la Section 3, nous avons également expérimenté avec un mélange de prétraînement plus équilibré qui a réduit la dominance de l'afrikaans et de l'anglais et redistribué plus de capacité aux neuf langues bantoues. Nous avons évalué cette variante de pré-entraînement équilibré sur un sous-ensemble de tâches en aval pour tester si un corpus moins biaisé améliorerait l'adaptation pour les langues à faibles ressources.

Les résultats n'ont pas soutenu cette hypothèse. Sur MasakhaNEWS et MasakhaNER 2.0, la variante de pré-entraînement équilibré a généralement sous-performé le modèle principal entraîné sur la distribution naturelle des données. Sur SIB-200, INJONGO Intent, Belebele, AfriXNLI, AfriMMLU et AfriMGSM, les performances sont restées proches du hasard et ne différaient pas sensiblement du modèle principal. Nous n'avons pas évalué la variante de pré-entraînement équilibré sur les tâches de génération à ce stade, donc nous ne tirons pas de conclusions pour AfriHG ou T2X.

Ces résultats exploratoires sont cohérents avec notre décision de conserver la distribution naturelle pour les expériences principales : dans ce contexte peu doté, le maintien de l'accès au plus grand volume disponible de texte de meilleure qualité s'est avéré plus bénéfique que l'imposition d'un mélange linguistique plus équilibré.

p15-01.png

Tableau 12 : Résultats exploratoires en aval pour la variante de pré-entraînement équilibré de MzansiLM. Le modèle a été évalué sur un sous-ensemble de tâches en aval uniquement ; les tâches de génération n'ont pas été incluses pour cette variante.
