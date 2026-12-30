> Machine translation (fr) of "AfrIFact: Cultural Information Retrieval, Evidence Extraction And Fact Checking for African Languages" by Israel Abebe Azime, Jesujoba Oluwadara Alabi, Crystina Zhang, Iffat Maab, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Folasade Peace Alabi, Salomey Osei, Saminu Mohammad Aliyu, Nkechinyere Faith Aguobi, Bontu Fufa Balcha, Blessing Kudzaishe Sibanda, Davis David, Mouhamadane Mboup, Daud Abolade, Neo Putini, Philipp Slusallek, David Ifeoluwa Adelani, Dietrich Klakow, https://aclanthology.org/2026.emnlp-main.133/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfrIFact: Recherche d'informations culturelles, extraction de preuves et vérification des faits pour les langues africaines

Israel Abebe Azime, Jesujoba Oluwadara Alabi, Crystina Zhang, Iffat Maab, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Folasade Peace Alabi, Salomey Osei, Saminu Mohammad Aliyu, Nkechinyere Faith Aguobi, Bontu Fufa Balcha, Blessing Kudzaishe Sibanda, Davis David, Mouhamadane Mboup, Daud Abolade, Neo Putini, Philipp Slusallek, David Ifeoluwa Adelani, Dietrich Klakow

**Affiliations**  
Israel Abebe Azime1,†, Jesujoba O. Alabi1,†, Crystina Zhang2, Iffat Maab3,  
Atnafu Lambebo Tonja4,†, Tadesse Destaw Belay5,†, Folasade Alabi6,†, Salomey osei7,†,  
Saminu Muhammad Aliyu8, Nkechinyere Faith Aguobi9,†, Bontu Fufa Balcha11,†,  
Blessing Sibanda†, Davis David10, Mouhamadane Mboup12,†, Daud Abolade†,  
Neo Putini†, Philipp Slusallek1, David Ifeoluwa Adelani13, Dietrich Klakow1  
†Masakhane NLP,1 Saarland University, Saarland Informatic Campus, Germany2 University of Waterloo, Canada  
3National Institute of Informatics, Japan4 University College London, UK5 Instituto Politécnico Nacional, Maxico,  
6University of Ilorin, Nigeria7 Universidad de Deusto, Spain,8 Bayero University, Nigeria9 University of Lagos, Nigeria  
10Black Swan,11 Addis Ababa University, Ethiopia12 Universite Alioune Diop, Senegal  
13McGill University, Mila-Quebec AI Institute & Canada CIFAR AI Chair  
Corresponding author: []

## Résumé

Évaluer la véracité d'une affirmation faite en ligne est une tâche complexe et importante qui a des répercussions dans le monde réel. Lorsque ces affirmations s'adressent à des communautés ayant un accès limité à l'information et que le contenu concerne des sujets tels que la santé et la culture, les conséquences s'intensifient, surtout dans les langues peu dotées. Dans ce travail, nous introduisons AfrIFact, un jeu de données qui couvre les étapes nécessaires pour la vérification automatique des faits (c'est-à-dire la recherche d'information, l'extraction de preuves et la vérification des faits), dans dix langues africaines et en anglais. Nos résultats d'évaluation montrent que même les meilleurs modèles de plongement manquent de capacités de recherche interlingue, et que les documents culturels et d'actualité sont plus faciles à retrouver que les documents du domaine de la santé, tant dans les grands corpus que dans les documents uniques. Nous montrons que les LLMs manquent de capacités robustes de vérification de faits multilingues dans les langues africaines, tandis que le few-shot prompting améliore les performances de jusqu'à 43% dans AfriqueQwen-14B, et le réglage fin spécifique à la tâche améliore davantage l'exactitude de vérification des faits de jusqu'à 26%. Ces résultats, ainsi que la publication de notre jeu de données AfrIFact, encouragent les travaux sur la recherche d'information, la recherche de preuves et la vérification des faits dans les langues peu dotées.

## 1 Introduction

La pauvreté informationnelle, définie comme le manque d'accès équitable à l'information, représente un défi mondial significatif qui impacte de manière disproportionnée les communautés marginalisées et les régions où sont parlées des langues peu dotées (Gebremichael et Jackson, 2006). Avec l'avènement des grands modèles de langage (LLM) capables de générer, de réécrire et de résumer l'information, assurer la validité et l'exactitude de leurs résultats reste une préoccupation critique. Ce problème est particulièrement aigu dans les contextes linguistiquement divers, car la plupart des systèmes actuels sont principalement conçus pour les populations anglophones (Liu et al., 2025). Par conséquent, traiter efficacement l'accès à une information fiable et factuelle nécessite non seulement d'améliorer l'accès, mais aussi de développer des technologies linguistiques précises et équitables, y compris l'extraction d'informations précieuses à partir de sources en ligne, l'identification de preuves valides à partir de documents donnés et la vérification des affirmations avec des preuves à l'appui (Bender et al., 2021).

p01-01.png

Figure 1 : Trois étapes pour vérifier les affirmations factuelles couvertes par notre jeu de données. (A) recherche d'information pour trouver des documents liés à une affirmation, (B) extraction de preuves au niveau des phrases soutenant ou réfutant l'affirmation, et (C) vérification des faits en utilisant l'affirmation, le document récupéré et les preuves extraites avec les LLMs.

La vérification des faits et la récupération des preuves (Thorne et al., 2018 ; Schlichtkrull et al., 2023) visent à vérifier la véracité des affirmations en utilisant des sources fiables. En pratique, les affirmations faites par des individus ou des organisations ne peuvent pas être classées comme vraies ou fausses sans preuve à l'appui. Par conséquent, la vérification des faits dans la vie réelle comporte généralement trois étapes : identifier les documents ou les ressources Web pertinents liés à une affirmation, extraire des sections spécifiques qui appuient ou réfutent l'affirmation, et classer l'affirmation comme soutenue ou réfutée par la preuve.

p02-01.png

Tableau 1 : Comparaison des jeux de données de vérification de faits multilingues. Nous indiquons le nombre de langues prises en charge, le nombre de langues africaines, la couverture des domaines et les types de tâches. AfrIFact se concentre sur les langues africaines et introduit la recherche d'information multilingue, l'extraction de preuves et la vérification de déclarations dans des domaines culturellement ancrés.

Dans des contextes réels, les affirmations diffusées par le biais des réseaux sociaux peuvent influencer de manière significative les décisions de santé publique, les comportements sociaux et les perspectives culturelles. Par conséquent, la capacité d'évaluer et de vérifier de manière fiable la véracité de telles affirmations est de plus en plus essentielle. De plus, les systèmes actuels sont rarement évalués dans des contextes culturels et linguistiques divers, comme ceux en Afrique, ce qui peut compromettre l'accès fiable à l'information en permettant à l'information non fiable de se propager.

Dans ce travail, inspiré du processus de vérification des faits présenté dans la Figure 1, nous introduisons AfrIFact, un banc d'essai multilingue contenant plus de 18 000 affirmations dans 10 langues africaines et en anglais pour évaluer la capacité des modèles de plongement et des LLM à répondre aux questions de recherche suivantes : Tout d'abord, pour étudier la capacité d'extraction de documents pertinents à partir de ressources à grande échelle, nous posons (RQ1) Quelle est l'efficacité des modèles de plongement dans la réalisation de la recherche d'information pour les langues africaines sous-dotées ? Ensuite, pour identifier et sélectionner les phrases ou passages spécifiques qui soutiennent ou réfutent une affirmation, évaluant la qualité et la fiabilité de leur extraction de preuves, nous explorons (RQ2) Avec quelle précision les modèles de plongement peuvent-ils identifier et extraire des preuves pertinentes d'un seul document pour la vérification des affirmations ? Enfin, nous demandons (RQ3) Dans quelle mesure les LLM actuels peuvent-ils vérifier correctement la factualité des affirmations ? en demandant aux LLM de classer les affirmations comme SUPPORTED, REFUTED, ou, lorsque les preuves disponibles sont insuffisantes pour tirer une conclusion fiable, NOT_ENOUGH_INFORMATION. Pour répondre à cette question, ce travail apporte les contributions suivantes :

Nous introduisons AfrIFact, un banc d'essai multilingue de recherche d'information, de récupération de preuves et de vérification des faits couvrant la santé, des contenus culturellement ancrés, dans le but de créer une évaluation à grande échelle.

Nous étudions les performances de recherche d'information à la fois monolingue et multilingue en utilisant des modèles de plongement multilingue.

Nous évaluons les capacités d'extraction de preuves au niveau du document des modèles de plongement dans des contextes monolingues, culturellement ancrés, de documents uniques.

Nous évaluons les capacités de vérification des faits des LLM dans 10 langues africaines par le biais de la classification d'affirmations, avec et sans segments de preuves étiquetés, et examinons des méthodes d'amélioration, telles que l'invite few-shot et l'ajustement fin.

## 2 Travaux connexes

La Vérification Automatique des Faits (AFC) est devenue un domaine de recherche important dont le but est de lutter contre la désinformation en vérifiant les affirmations factuelles à l'aide de méthodes computationnelles (Vlachos et Riedel, 2014; Thorne et al., 2018; Schlichtkrull et al., 2023). Les recherches existantes modélisent généralement l'AFC comme un pipeline multi-étapes qui inclut la détection des affirmations, la récupération des preuves et la vérification des affirmations (Guo et al., 2022). Les travaux antérieurs ont exploré l'identification des affirmations dignes d'être vérifiées dans plusieurs discours (Hassan et al., 2015), ainsi que la récupération de preuves à partir de grandes sources de connaissances telles que Wikipedia (Thorne et al., 2018; Augenstein et al., 2019) et le raisonnement sur celles-ci pour vérifier les affirmations (Nakashole et Mitchell, 2014; Thorne et al., 2018; Potthast et al., 2018).

Le tableau 1 résume les bancs d'essai de vérification des faits largement utilisés, leur couverture linguistique, leurs domaines et les tâches pour lesquelles ils peuvent être utilisés. Cependant, la plupart des ensembles de données et des approches existants se concentrent principalement sur l’anglais, et relativement peu de travaux ont exploré l’AFC pour les langues africaines. MultiClaim (Panchendrarajan et al., 2025) est multilingue à grande échelle, mais inclut une couverture limitée des langues africaines avec une seule langue, à savoir principalement le soudanais. En revanche, AfrIFact se concentre explicitement sur les langues africaines et prend en charge les domaines fondés sur la culture, permettant la vérification multilingue des faits avec extraction et récupération de preuves.

Recherche d'information (RI). La récupération de preuves (ER) classique dans l'AFC porte sur la récupération de preuves qui réfutent directement une affirmation spécifique (Zheng et al., 2024a). En revanche, la RI est une tâche plus large qui vise à récupérer des documents pertinents pour les applications en aval, sans se limiter à la vérification d'affirmations. Pour les langues africaines, plusieurs efforts de recherche se sont concentrés sur la recherche d'information, y compris le développement de jeux de données de RI tels que CLIRMatrix (Sun et Duh, 2020), AfriCLIRMatrix (Ogundepo et al., 2022), MIRACL (Zhang et al., 2023), CIRAL (Adeyemi et al., 2024) ; cependant, ces jeux de données sont souvent limités en échelle ou en couverture de domaine, et non conçus à des fins de vérification des faits. Dans ce travail, nous réutilisons AfrIFact pour la RI, permettant le benchmarking des modèles de plongement en RI monolingue et multilingue.

## 3 Jeu de données AfrIFact

AfrIFact couvre deux domaines, la santé et la culture-actualités, couvrant dix langues africaines. Ces domaines ont été sélectionnés en raison de leur impact sociétal élevé, de leur susceptibilité à la désinformation et de la disponibilité de données de départ pour la curation du jeu de données.

Couverture linguistique: Les langues incluses sont l'amharique, le hausa, l'igbo, l'oromo, le shona, le swahili, le twi, le wolof, le yorùbá et l'isiZulu. La sélection de ces langues a été influencée par le nombre de locuteurs, la disponibilité des ressources Web, la diversité typologique, la diversité géographique (Afrique occidentale, orientale et australe), la couverture dans les jeux de données précédents et la disponibilité des annotateurs. Pour chaque langue sélectionnée, des annotateurs locuteurs natifs ont été recrutés via une communauté africaine d'IA. Des coordonnateurs linguistiques, qui sont aussi des locuteurs natifs, ont été recrutés pour superviser les annoteurs. Les linguistes ont été prioritaires et, en leur absence, les annotateurs ayant une expérience préalable dans des projets similaires ont été prioritaires. De plus amples détails sur les langues et les annotateurs sont fournis à l'annexe A.

p03-01.png

Figure 2 : Illustration du processus de construction des données pour AfrIFact-Health sur l'approche partagée des données de santé en raison du manque de documents de santé structurés natifs et AfrIFact-Culture-News sur l'approche de données culturellement ancrées et sources natives

La figure 2 montre le pipeline de curation des données pour les deux domaines dans AfrIFact. Dans les sections suivantes, nous décrivons les étapes en détail.

## 3.1 AfrIFact-Health

Pour créer AfrIFact-Health, qui met l'accent sur la factualité de l'information en matière de soins de santé, en particulier les maladies courantes, les épidémies récurrentes et les problèmes de santé publique, nous nous appuyons sur la partition santé d'AfriDocMT (Alabi et al., 2025). Ce jeu de données est un corpus de traduction automatique (TA) au niveau du document, traduit par des humains, contenant 334 articles du site Web de l'Organisation mondiale de la santé (OMS). Les articles sont traduits de l'anglais vers cinq langues africaines, toutes incluses dans ce projet. Dans AfrIFact-Health, la génération des affirmations, l'extraction des preuves et l'étiquetage de la factualité sont effectués en anglais. Ces annotations sont ensuite projetées sur les données correspondantes des langues africaines par un processus de traduction et d'alignement.

Filtrage manuel: Nous avons filtré manuellement 93 documents d'AfriDocMT pour les utiliser dans ce travail. Le processus de sélection a été guidé par trois critères : la pertinence culturelle et la validité temporelle. Pour soutenir la validité temporelle, nous avons exclu les matériaux dépendants du temps, tels que les rapports à court terme, et n'avons retenu que les documents dont le contenu est censé rester pertinent sur de longues périodes. Ces 93 documents, totalisant 2 600 phrases, sont traduits en cinq langues africaines supplémentaires non couvertes par AfriDocMT. Les traductions sont effectuées par des traducteurs experts humains en utilisant les mêmes lignes directrices que dans l'ensemble de données AfriDocMT.

p04-01.png

Tableau 2 : Statistiques des jeux de données (entraînement, validation, test) pour AfrIFact-Health et AfrIFact-Culture-News à travers 11 langues. Détails de la distribution des données dans l'annexe A.

Génération d'affirmations et extraction de preuves : En suivant le cadre AVeriTeC (Schlichtkrull et al., 2023), qui guide la génération d'affirmations via des systèmes de questions-réponses, et en considérant qu'AfrIFact-Health est un jeu de données multiparallèles traduit de l'anglais, ainsi que la forte performance des récents LLMs sur des tâches en anglais, nous avons d'abord généré des questions pour orienter le processus de génération d'affirmations en utilisant GPT-4.1. Étant donné les questions générées, les annotateurs, sous la supervision des coordinateurs linguistiques, ont créé trois affirmations soutenant, trois affirmations réfutant et trois affirmations non liées (informations insuffisantes) par document. Les questions les ont aidés à se concentrer sur des sujets importants et à s'assurer que chaque affirmation était pertinente et cohérente. Pour appuyer ou réfuter les affirmations, les annotateurs ont également identifié des plages de preuves dans les documents sources, où la preuve est limitée au niveau de la phrase et consiste en une ou plusieurs phrases complètes contiguës. Au total, ce processus a produit 848 affirmations.

Étiquetage des affirmations : Trois annotateurs ont suivi le schéma d'annotation à trois classes (Thorne et al., 2018) pour l'AFC afin d'étiqueter les affirmations générées et de vérifier les segments de preuve associés.

Traduction manuelle des affirmations : À ce stade, nous avons les documents en anglais, les affirmations générées et leurs étiquettes, les plages de preuves correspondantes. Pour construire les affirmations à travers les langues africaines, nous avons effectué une traduction manuelle avec des locuteurs natifs pour chacune des dix langues cibles.

Qualité de traduction : Pour vérifier la qualité des traductions humaines de documents et d'affirmations de l'anglais vers les dix langues cibles, nous avons utilisé SSA-COMET (Li et al., 2025). En suivant les travaux antérieurs (Azime et al., 2025 ; Alabi et al., 2025), nous avons filtré les traductions dont les scores étaient inférieurs à 0,6 et avons fait appel aux coordinateurs de langues et aux traducteurs pour les réviser ou les signaler comme étant de faible qualité. Bien que SSA-COMET ait occasionnellement produit des faux positifs identifiés par les coordonnateurs linguistiques, nous avons constaté que la métrique servait d'outil d'aide à la qualité utile pour identifier et améliorer les traductions sous-optimales.

Alignement des preuves : Grâce au parallélisme au niveau des phrases fourni dans AfriDocMT, nous avons exploité les segments de preuves annotés et vérifiés en anglais pour construire des preuves multilingues pour la partition AfrIFact-Health. Cette approche heuristique permet un transfert fiable des preuves, car toutes les plages de preuves sont définies au niveau de la phrase. Par la suite, nous avons impliqué des coordinateurs linguistiques pour vérifier les preuves extraites dans chaque langue cible et pour assurer l'alignement avec les preuves anglaises correspondantes.

## 3.2 AfrIFact-Culture-News

Pour AfrIFact-Culture-News, qui se concentre sur la factualité des informations liées aux connaissances culturelles et aux articles de presse, nous avons manuellement sélectionné des articles de Wikipédia couvrant des sujets centrés sur l'Afrique, inspirés par Thorne et al. (2018) ; Chang et al. (2023). Nous avons collecté des articles de Wikipédia dans les dix langues cibles couvrant des sujets localement pertinents, y compris les dirigeants politiques, la nourriture, les régions, les langues, les événements historiques, les sports, la religion, les devises et le tourisme. Pour élargir davantage le contenu régionalement pertinent, nous avons ajouté le jeu de données du domaine News, qui comprend des articles de presse écrits dans les langues de l'étude et rapportant des événements régionaux. Nous avons obtenu ces articles à partir de XL-Sum (Hasan et al., 2021), un jeu de données de résumé automatique de grande envergure, et avons conservé les documents après filtrage en fonction de la longueur des documents et des considérations de sécurité.

Filtrage manuel : Nous avons donné la priorité aux articles de Wikipédia axés sur la culture et les avons complétés par des documents d’actualité où la couverture culturelle était limitée, ce qui a donné 200 documents par langue, chacun contenant plus de 400 phrases et des documents culturellement et linguistiquement authentiques.

Génération d'affirmations et extraction des éléments de preuve : Pour tenir compte de la diversité des documents, les annotateurs ont été chargés de générer deux affirmations SUPPORTS, deux affirmations REFUTES et deux affirmations NOT_ENOUGH_INFORMATION pour chaque document en fonction des éléments de preuve sélectionnés, chacune accompagnée de phrases de preuve annotées. Les annotateurs étaient également chargés de vérifier la qualité et la validité des documents ; si un document contenait des informations manquantes ou ne répondait pas aux critères de pertinence régionale, ils avaient pour instruction de l'ignorer sans générer d'affirmations.

p05-01.png

Tableau 3 : Scores d'accord pour AfrIFact-Health en anglais et moyenne par langue pour la partition AfrIFact-Culture-News. Résultat détaillé à l'annexe A.

Étiquetage des affirmations et validation des segments de preuve : Suivant la même procédure d'étiquetage des affirmations utilisée dans la collecte de données sur la santé, les annotateurs ont travaillé avec des affirmations en langue autochtone, des segments de preuve et des documents sources pour attribuer l'une des trois étiquettes : SUPPORTS, REFUTES ou NOT_ENOUGH_INFORMATION.

Scores d'accord Pour les deux partitions AfrIFact-Health et AfrIFact-Culture-News, chaque affirmation a été indépendamment étiquetée comme SUPPORTS, REFUTES ou NOT_ENOUGH_INFORMATION en utilisant trois annotateurs. Pour évaluer la fiabilité des annotations, nous avons calculé le kappa de Cohen (Cohen, 1960), le kappa de Fleiss (Fleiss, 1971), l'alpha de Krippendorff (Krippendorff, 2011) comme mesures de concordance inter-juges. Comme le montre le tableau 3, le jeu de données atteint un accord substantiel sur toutes les métriques, indiquant une qualité d'annotation élevée et soutenant sa fiabilité pour évaluer la factualité des grands modèles de langage.

## 4 Méthodologie

Étant donné AfrIFact, nous abordons nos questions de recherche et détaillons la configuration expérimentale utilisée dans cette étude.

Documents de recherche d'information : Notre principal cadre d'évaluation utilise un corpus multilingue universel multi-domaines pour tous les types de requêtes, qui couvre la santé, l'actualité et les articles de Wikipédia dans toutes les langues. Cette conception vise à simplifier la comparaison des résultats interlingues et inter-tâches sur notre banc d'essai.

Comme les données sur AfrIFact-Health sont parallèles entre les langues, nous les évaluons à la fois sur des configurations monolingues et multilingues : où la configuration monolingue évalue les résultats de récupération uniquement sur les documents pertinents de la langue de la requête, et la configuration multilingue évalue les résultats de récupération en utilisant des documents pertinents dans toutes les langues.

Évaluation de la recherche d'information et de l'extraction de preuves : Dans les deux tâches d'extraction, nous identifions le sous-ensemble d'unités textuelles au sein d'un document ou d'une collection de documents qui fournissent des preuves à l'appui ou à l'encontre d'une affirmation donnée. Dans notre configuration, le système récupère les segments classés top-k comme preuves candidates. Ces segments de preuves extraits sont ensuite utilisés par un modèle de vérification de faits en aval pour déterminer si l'affirmation est SUPPORTS, REFUTES ou NOT_ENOUGH_INFORMATION.

Pour la recherche d'information suivant la littérature antérieure (Enevoldsen et al., 2025; Uemura et al., 2025), nous utilisons nDCG@10 comme métrique principale et nous rapportons également Recall@100 en Annexe à titre de référence. De même, pour l'extraction de preuves, nous avons rapporté nDCG@3 comme métrique principale et nous avons également rapporté Recall@3 en Annexe, étant donné l'espace de recherche réduit pour cette tâche.

Évaluation de l'étiquetage des affirmations : La tâche d'étiquetage des affirmations demande aux LLM d'étiqueter chaque paire de documents et ses affirmations associées comme SUPPORTS, REFUTES ou NOT_ENOUGH_INFORMATION. Dans ce travail, cette évaluation est étendue en présentant des preuves étiquetées ou des exemples few-shot équilibrés. Pour les évaluations basées sur des preuves, nous avons modifié un prompt pour guider le LLM à se concentrer sur le texte de preuve extrait du document, et pour les exemples few-shot, nous présentons trois exemples distincts avec différentes étiquettes. Les détails de l'évaluation et la reproductibilité sont expliqués à l'annexe G.

Modèles de langage : dans ce travail, nous évaluons un ensemble diversifié de modèles de récupération à la fois basés sur les plongements et lexicaux. Pour l'extraction d'informations et de preuves, nous utilisons des modèles qui génèrent des plongements de phrases sémantiquement significatifs. Ces plongements peuvent être comparés à l'aide de mesures de similarité, telles que la similarité cosinus, pour classer les phrases candidates par rapport à une affirmation donnée (Reimers et Gurevych, 2019).

Pour la récupération basée sur les plongements, nous évaluons plusieurs modèles multilingues et ajustés par instructions, y compris les modèles Qwen3-Embedding ({0.6B, 4B, 8B}) (Zhang et al., 2025b), multilingual-e5-large (Wang et al., 2024), et AfriE5-Large-instruct (Uemura et al., 2025).

p06-01.png

Figure 3 : scores nDCG@10 sur le domaine Santé lors de la récupération à partir de différents corpus et évalués sur des documents pertinents monolingues ou multilingues. « A. Avg » montre la moyenne des scores sur les langues africaines. Les scores avec l'étiquette « mono » indiquent que nous ne considérons que les documents pertinents de la même langue que la requête lors de l'évaluation.

p06-02.png

Tableau 4 : nDCG@10 des scores de recherche d'information sur un corpus multilingue ; la colonne A-Moy. montre la moyenne des scores sur les langues africaines (c'est-à-dire à l'exclusion de l'anglais) ; la colonne ∆ montre l'écart de score entre les scores A-Moy. et ceux de l'anglais. les marques grises indiquent les meilleurs scores A-Moy.

Pour la tâche de classification des revendications, nous évaluons plusieurs LLM de plusieurs familles de modèles, dont Gemma (Team, 2025a) (Gemma-3-12B & 27B-it), Qwen (Team, 2025b) (Qwen-3-14B), Cohere(Command R v01, Tiny-Aya-Global (Salamanca et al., 2026)), et AfriqueLLM (Yu et al., 2026) (AfriqueGemma-12B, AfriqueQwen-14B). Presque tous les modèles dans le travail principal, à l'exception de Tiny-Aya-Global, ont une longueur de contexte de plus de 128k pour éliminer l'effet de la taille du contexte sur les performances. Des modèles supplémentaires sont inclus dans l'Appendice avec des tailles de contexte plus faibles. De plus, nous incluons le modèle à source fermée GPT-5.2 pour comparaison. L'annexe comprend une couverture de modèles plus étendue, tandis que l'article se concentre sur un petit sous-ensemble.

Configurations few-shot et d'ajustement fin : Pour les configurations zero-shot, nous avons évalué les LLMs ouverts en utilisant 3 prompts différents, comme le montre l'annexe, et avons rapporté les scores moyens. Pour GPT-5.2, nous avons utilisé un seul prompt pour réduire les coûts.

Pour une expérience few-shot, nous avons sélectionné 3 exemples aléatoires à partir de l'ensemble de validation, chacun avec une étiquette de classe équilibrée. Nous avons limité le nombre d'exemples à 3, compte tenu de la taille de l'évaluation et de la longueur du contexte.

Pour l'expérience d'ajustement fin, nous avons créé une version de style Alpaca (Taori et al., 2023) de notre jeu de données d'entraînement en le convertissant en un format d'entrée-sortie d'instructions, et nous avons des versions avec et sans preuves pour doubler la taille de notre jeu de données. Nous avons travaillé sur LoRA (Hu et al., 2022), QLoRA (Dettmers et al., 2023) et des paramètres de réglage complet sur AfriqueQwen-14B pour des raisons discutées dans la section des résultats. Les détails de reproductibilité sont explorés dans l'annexe G.

## 5 Résultats et analyse

## 5.1 Capacité de recherche d'information

## 5.1.1 Analyse sur AfrIFact-Health

La figure 3 présente les résultats des requêtes AfrIFact-Health, sous différentes configurations de construction et d'évaluation du corpus. Comme AfrIFact-Health fournit des revendications parallèles dans tous les sens (c.-à-d., requête), des preuves (c.-à-d., document) et un corpus entre les langues, il permet une comparaison contrôlée entre les langues de requête et les langues de preuves cibles.

p07-01.png

Tableau 5 : Performances d'extraction de preuves nDCG@3 selon les langues et les domaines dans AfrIFact. La colonne A-Moy. montre la note moyenne sur les langues africaines (c'est-à-dire à l'exclusion de l'anglais) ; la colonne ∆ montre l'écart de score entre les notes A-Moy. et les notes en anglais. Le gris indique les meilleures notes A-Moy.

Langues des requêtes: Dans la figure 3, les barres vertes désignent les résultats en anglais, tandis que les barres oranges désignent la moyenne des 10 langues africaines. Bien que les sous-figures diffèrent par les paramètres de récupération que nous allons aborder bientôt, un écart substantiel entre l'anglais et les langues africaines est constamment observé sur tous les modèles de plongement. Cela suggère une marge de progression considérable pour améliorer l'efficacité de la récupération pour les langues africaines.

Langues des documents : La sous-figure (a) sert de scénario de récupération de base, où chaque requête récupère uniquement des documents dans la même langue, c'est-à-dire une récupération monolingue ; Dans la sous-figure (b), nous élargissons le corpus pour inclure des documents de toutes les langues, ce qui donne un cadre de récupération multilingue. La sous-figure (c) élargit encore le corpus multilingue en ajoutant des documents du domaine Culture-News.

Comme tous les documents sont parallèles, chaque requête a des documents pertinents disponibles dans toutes les langues lors de la récupération à partir du corpus multilingue. D'une part, cela permet d'évaluer la capacité de "fort alignement" des modèles (Roy et al., 2020), à savoir, s'ils peuvent classer les documents pertinents dans d'autres langues au-dessus des documents non pertinents dans la langue de la requête. D'autre part, cela est confondu avec l'impact de la taille du corpus, et comment la récupération est affectée par l'élargissement du corpus avec des documents non pertinents.

Pour démêler ces deux facteurs, nous rapportons deux variantes d'évaluation sur les sous-figures (b) et (c), les barres pleines correspondent au paramétrage multilingue standard, qui nécessite de récupérer des documents pertinents dans toutes les langues. Les barres ombragées affichent les scores en excluant les documents pertinents qui ne sont pas dans la même langue que la requête (labellisée « mono »), ce qui maintient la taille du corpus presque inchangée mais réduit de fait le critère d'évaluation à une évaluation monolingue.

En comparant la configuration « mono » à travers trois sous-figures, nous observons que l'augmentation de la taille du corpus avec des documents non pertinents entraîne effectivement certains niveaux de dégradation de l'efficacité, surtout en passant de la sous-figure (a) à (b), où le corpus augmente de 11 fois. Cela indique que les modèles de plongement ne sont pas particulièrement robustes face à une grande quantité d'informations bruyantes. Cependant, leur limitation pour retrouver des documents pertinents entre les langues est encore plus sévère, comme le reflète l'écart important entre les barres ombrées et les barres pleines : la performance chute brutalement d'environ 50–70% selon les langues de requête.

## 5.1.2 Banc d'essai principal

Bien que l'analyse ci-dessus montre que les modèles de plongement sont vulnérables dans les configurations de récupération multilingue, nous constatons également que leur classement relatif reste globalement cohérent à travers les constructions de corpus et les conditions d'évaluation. Sur la base de cette observation, nous adoptons un corpus de banc d'essai unifié qui fusionne des documents de toutes les langues et de tous les domaines, ce qui non seulement augmente la difficulté de la tâche, mais fournit également une configuration d'évaluation plus simple et plus holistique.

Le tableau 4 présente nos principaux résultats en recherche d'information, AfrIFact-Health est évalué dans des configurations multilingues, et AfrIFact-Culture-News est évalué dans des configurations monolingues car il n'est pas parallèle entre les langues. En comparant les scores, nous avons constaté que les modèles de plongement ont des comportements différents selon les domaines. où les plongements basés sur e5 (c'est-à-dire, les 3 premières lignes) sont meilleurs sur AfrIFact-Culture-News, et les plongements basés sur Qwen3 (3 dernières lignes) sont meilleurs sur AfrIFact-Health.

p08-01.png

Figure 4 : Scores moyens d'exactitude sur les langues africaines de différents modèles de langage pour la tâche de vérification des faits AfrIFact en configuration zero-shot et trois-shot, avec et sans preuve. Gauche : AfrIFact-Santé Droite : AfrIFact-Culture-Actualités

## 5.2 Capacité d'extraction de preuves

Dans le tableau 5, nous présentons les scores d'extraction de preuves et les scores nDCG en utilisant les 3 meilleures preuves extraites d'un seul document présenté. Nous observons un grand écart entre l'anglais et les langues africaines, à l'exception du shona, pour le domaine de la santé, avec des scores nDCG@3 d'environ 0,76.

L'écart de récupération de preuves entre l'anglais et les langues africaines est plus important dans le domaine de la santé que dans celui de la culture et de l'actualité. L’écart d’extraction des données probantes entre l’anglais et les langues africaines est particulièrement prononcé dans le domaine de la santé par rapport aux domaines de la culture et de l’actualité. Dans AfrIFact-Health, le score en anglais le plus performant atteint 0,79, tandis que la langue africaine la plus performante, le swahili, n’atteint que 0,52, ce qui indique une disparité substantielle. En revanche, l'écart se réduit dans AfrIFact-Culture-News, où l'anglais atteint 0,76, et le shona atteint 0,80, dépassant même légèrement l'anglais. Cela peut être attribué non seulement à la disponibilité de Wikipédia et des domaines culturels sur le Web, mais aussi à un manque de données culturelles (c'est-à-dire la motivation derrière nos différentes stratégies de création d'ensembles de données). Les tâches d'extraction de preuves obtiennent de meilleures performances dans AfrIFact-Culture-News (0,52-0,56 nDCG@3) par rapport aux résultats dans AfrIFact-Health (0,39-0,44 nDCG@3).

Augmenter la taille du modèle de plongement n'est pas aussi important que la couverture linguistique. Malgré les différences substantielles de paramètres entre les modèles tels que Qwen3-Embedding-0.6B et Qwen3-Embedding-8B, les scores d'extraction des preuves restent très similaires. En revanche, AfriE5-Large-instruct se comporte bien sur AfrIFact-Health, tandis que BM25 obtient la moyenne la plus élevée en langue africaine sur AfrIFact-Culture-News (0.542), surpassant tous les modèles de plongement. Cela met en évidence l'efficacité de l'appariement lexical pour l'extraction de preuves culturellement ancrées. Les performances varient seulement de 0,39 à 0,41 dans le domaine de la santé et de 0,52 à 0,53 dans le domaine de la culture. Cela suggère qu'augmenter la taille du modèle seule apporte des gains limités, et que les différences de performance sont plus probablement dues aux caractéristiques des jeux de données qu'à la capacité du modèle.

## 5.3 Capacité de vérification des faits

Dans la Figure 4, nous rapportons les scores moyens des langues africaines pour les modèles couverts. Nous présentons des évaluations document + affirmation, ou document + affirmation + preuve. De plus, nous montrons des variantes des deux évaluations en fournissant 3 exemples équilibrés few-shot alignés avec les évaluations. Enfin, nous incluons le modèle à source fermée GPT-5.2 comme comparaison à source fermée. Les détails des scores des langues sont présentés dans l'Appendice E.

La vérification de faits en zero-shot reste extrêmement difficile d'une langue à l'autre. Les modèles open source de taille moyenne montrent une capacité de vérification de faits proche du hasard. Alors que des modèles plus grands comme Gemma-3-27B-it obtiennent des scores proches de 60% d'exactitude, la plupart des modèles atteignent environ 33% d'exactitude moyenne sur les langues africaines dans les évaluations zero-shot. Les grands modèles tels que Gemma-3-27B-it et Llama-3-70B-instruct obtiennent de solides scores moyens parmi les modèles open source. Cependant, les améliorations dues à l'augmentation de la taille des modèles sont souvent modestes comparées aux gains obtenus grâce au few-shot prompting.

p09-01.png

Tableau 6 : Expériences d'ajustement fin sur AfrIFact-Culture-News et AfrIFact-Culture-News sans-preuve/avec-preuve avec la référence (AfriqueQwen-14B) ajustée pour des données mixtes de culture et de santé traitées pour les configurations avec et sans preuve. Les approches d'entraînement incluent LoRA, QLoRA et l'ajustement fin complet.

Le few-shot domine les effets des preuves. À travers les domaines de la santé et de la culture et de l'actualité, les exemples few-shot aident à améliorer la capacité de vérification des faits des modèles. Les modèles comme AfriqueQwen-14B, Command R v01 et Tiny-Aya-Global montrent des résultats améliorés en few-shot par rapport au zero-shot. Nous observons une amélioration significative avec les exemples few-shot, la plus importante étant de 43%, passant de 34% à 77% d'exactitude pour AfriqueQwen-14B.

Fournir des preuves n'améliore pas systématiquement l'exactitude de la vérification des faits. Pour de nombreux modèles, la différence entre les configurations avec preuves et sans preuves est faible ou incohérente, ce qui suggère que les modèles s'appuient souvent davantage sur leurs connaissances internes que sur les preuves fournies explicitement.

En examinant les scores de référence d'AfriqueQwen-14B dans le Tableau 6, nous constatons que le modèle a une performance de vérification de faits proche du hasard. Cette performance quasi aléatoire, qui est améliorée par trois exemples few-shot comme indiqué à l'annexe E.

Un jeu de données à petite échelle, couplé à un réglage fin économe en paramètres, peut aider à améliorer les performances des modèles. Le Tableau 6 montre l'utilisation de notre jeu de données d'entraînement multilingue sur un modèle prometteur (AfriqueQwen-14B), compte tenu de ses performances en few-shot, et nous voulions améliorer ses performances en utilisant notre jeu de données à petite échelle. Toutes les configurations d'entraînement, à l'exception du réglage fin complet, semblent stimuler la classification de la vérification des faits. Plus précisément, l'ajustement fin QLoRA 8-bit montre la plus grande amélioration pour le domaine AfrIFact-Health, avec une amélioration moyenne de l'exactitude de 26% à travers les langues africaines.

Les modèles ajustés à faible rang apprennent à utiliser les preuves, comme le montrent tous les modèles LoRA et QLoRA avec preuves qui surpassent ceux sans preuves. Dans nos expériences de benchmarking, nous montrons que les scores moyens des langues africaines avec et sans preuve sont soit très similaires, soit que la preuve réduit les performances, mais tous les ajustements de LoRA et QLoRA montrent que les modèles apprennent à utiliser la plage de preuves fournie et à améliorer les scores avec des preuves présentes. La quantification 8-bit de QLoRA montre la meilleure amélioration, avec une preuve d'amélioration de 12,84 % dans le modèle. Fournir des preuves améliore substantiellement la vérification des faits dans le domaine de la Santé, mais a des effets mitigés dans la culture–actualité, tandis que QLoRA-8 surpasse systématiquement les autres stratégies d'adaptation, atteignant 58,77 % dans le domaine de la culture-actualité et 65,57 % dans le domaine de la santé pour certaines langues. Compte tenu des tendances de performance cohérentes dans toutes les langues dans l'entraînement du modèle avec une configuration fixe à 3 époques et des hyperparamètres similaires, cela démontre l'efficacité de nos données multilingues.

## 6 Conclusion et travaux futurs

Dans ce travail, nous introduisons AfrIFact, un jeu de données pour la recherche d'information, la recherche de preuves et la vérification des faits, comprenant plus de 18 000 affirmations générées par des humains, ainsi que des documents sources annotés et des segments de preuves dans 10 langues africaines. Nos résultats montrent un grand écart entre les scores de recherche d'information et d'extraction de preuves, même lorsque des preuves pertinentes sont trouvées dans d'autres langues (c'est-à-dire l'expérience multilingue AfrIFact-Health), et les travaux réalisés pour créer des modèles Afri-centriques montrent des résultats prometteurs. De plus, nous montrons que les modèles ouverts manquent de capacités de vérification des faits en 0-shot, qui peuvent être améliorées avec des exemples few-shot ou un ajustement fin dédié.

Nous pensons que ce banc d'essai révèle des lacunes et des défis systématiques dans la recherche d'information spécifique à la culture, la recherche de preuves et la vérification des faits, et encourage les chercheurs à aborder chacun des trois problèmes en élargissant la couverture du jeu de données et en créant des systèmes robustes qui visent à éliminer la désinformation.

## Limites

L’inclusion des langues dans cet ensemble de données a été guidée par plusieurs facteurs, notamment le nombre de locuteurs, la disponibilité des ressources Web, la diversité typologique et géographique, la couverture dans les ensembles de données précédents et la disponibilité des annoteurs.

AfrIFact se concentre sur les domaines de la santé et de la culture et actualités en raison de leur importance sociétale et de leur exposition à la désinformation. Cependant, le besoin de vérification des faits s'étend bien au-delà de ces domaines, l'extension d'AfrIFact pour couvrir d'autres domaines supplémentaires offrirait une évaluation plus complète des capacités de vérification des faits multilingues.

Bien que l'article discute d'un pipeline complet pour vérifier des affirmations en recherchant des documents, en extrayant des segments de preuve et en classant la véracité, nous traitons chaque étape comme une section autonome et l'évaluons sur notre jeu de données. Cette conception nous permet d'isoler les défis de chaque tâche, qui sont souvent étudiés comme des problèmes de recherche séparés. Les travaux futurs peuvent explorer des pipelines de bout en bout qui intègrent toutes les étapes et évaluent leur performance conjointe.

L'objectif de ce travail est de créer un ensemble de test considérablement plus grand pour soutenir une évaluation robuste, de haute qualité, générée par l'homme et interlingue, et pour accueillir des jeux de données d'entraînement pour la vérification automatique des faits. Ce choix de conception nous a obligés à créer un ensemble d'entraînement et de validation plus petit. Nous avons intentionnellement fait ce choix en raison de contraintes de ressources et pour laisser une lacune de recherche concernant l'ajustement fin de meilleurs modèles de vérification des faits et d'extraction pour d'autres travaux.

Les expériences de réglage fin dans ce travail négligent des étapes cruciales telles que l'optimisation des hyperparamètres, l'augmentation des données et l'analyse approfondie des modèles entraînés, car la portée de cet article est limitée à l'introduction de la création d'ensembles de données et de l'analyse comparative.

## 7 Considération éthique

Tous les annotateurs, les coordinateurs linguistiques et les méta-annotateurs ont été rémunérés équitablement conformément à l'accord (Appendice B). Les annotateurs ont signé des contrats spécifiant le but de la collecte de données et leur rémunération. Nous avons veillé à ce que les conditions de travail soient équitables et que les annotateurs puissent sauter les documents qu'ils jugeaient inappropriés sans pénalité.

Les données sources pour AfrIFact sont collectées à partir de ressources accessibles au public: AfriDocMT (documents de santé), Wikipedia (contenu culturel) et XL-Sum (articles de presse). Aucune information privée ou personnellement identifiable n'a été collectée. Les affirmations ont été générées par des annotateurs à partir de données publiques.

## Remerciements

Cet ensemble de données a été créé avec le soutien de Lacuna Fund et Google.org. Les opinions exprimées ici ne reflètent pas nécessairement celles de Lacuna Fund, de son Comité de pilotage, de ses financeurs, de Meridian Institute ou de CENIA.

Israel Abebe Azime est financé par le ministère fédéral allemand de l'Éducation et de la Recherche et les Länder allemands (http://www.nhr-verein.de/en/our-partners) dans le cadre du programme de financement conjoint National High-Performance Computing (NHR).

En outre, nous tenons à exprimer notre gratitude aux annoteurs et aux traducteurs énumérés ci-dessous:

Amharic : Hana Mekonen, Biniam Asmelash, Bereket Tilahun

Twi : Bernard Opoku, Richmond Opoku, Stephen Arthur

Hausa : Ruqayya Nasir Iro, Maryam Abubakar, Muhammad Abubakar Yaro

Igbo : Kelvin Francis Obitube, Onyinyechi Favour Chibueze, Onyinyechukwu Jane Anowi

Oromo : Dibora Taye, Diribe Kenea, Tadesse Kebede

Shona : Ester Chimhenga, Brian Mupini, Hazel Chamboko

Swahili : Mohamed Mwinyimkuu, Baraka Karuli, Nancy Shao

Wolof : Maimouna Diallo, Sidi Moctar Ndao, Rokhaya Diagne

Yoruba : Simbiat Ajao, Babátúndé Pópóòłá, Omolade Dorcas

isiZulu : Busisiwe Pakade, Esther Ntuli, Rooweither Mabuya

## Notes

1 Jeu de données: https://huggingface.co/collections/masakhane/afrifact Référentiel: https://github.com/IsraelAbebe/AfriFact

2 En détail, nous incluons des documents provenant d'AfriDocMT, XL-Sum news, et des articles Wikipedia collectés manuellement et spécifiques à la langue. De plus, nous créons des collections de récupération spécifiques à la langue en utilisant des documents exclusivement tirés de chaque langue correspondante.

3 documents pertinents qui ne sont pas dans la même langue que la requête sont retirés à la fois des résultats de récupération et des étiquettes lors de l'évaluation.

4 Parallèlement, l'annexe C fournit davantage de résultats d'évaluation lors de la recherche dans un corpus contenant des documents d'une seule langue ou d'un seul domaine.

5 correspondant à la configuration non-mono de la Figure 3-(c).

## Références

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A New Benchmark for African Languages in the Age of Large Language Models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Mofetoluwa Adeyemi, Akintunde Oladipo, Xinyu Zhang, David Alfonso-Hermelo, Mehdi Rezagholizadeh, Boxing Chen, and Jimmy Lin. 2024. CIRAL at FIRE 2023: Cross-Lingual Information Retrieval for African Languages. In Proceedings of the 15th Annual Meeting of the Forum for Information Retrieval Evaluation, FIRE '23, page 4–6, New York, NY, USA. Association for Computing Machinery.

Jesujoba Oluwadara Alabi, Israel Abebe Azime, Miaoran Zhang, Cristina España-Bonet, Rachel Bawden, Dawei Zhu, David Ifeoluwa Adelani, Clement Oyeleke Odoje, Idris Akinade, Iffat Maab, Davis David, Shamsuddeen Hassan Muhammad, Neo Putini, David O. Ademuyiwa, Andrew Caines, and Dietrich Klakow. 2025. AFRIDOC-MT: Document-level MT corpus for African languages. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27770–27806, Suzhou, China.

Isabelle Augenstein, Christina Lioma, Dongsheng Wang, Lucas Chaves Lima, Casper Hansen, Christian Hansen, and Jakob Grue Simonsen. 2019. MultiFC: A real-world multi-domain dataset for evidence-based fact checking of claims. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 4685–4697, Hong Kong, China.

Israel Abebe Azime, Tadesse Destaw Belay, Dietrich Klakow, Philipp Slusallek, and Anshuman Chhabra. 2025. Bridging the Culture Gap: A Framework for LLM-Driven Socio-Cultural Localization of Math Word Problems in Low-Resource Languages. arXiv preprint arXiv:2508.14913.

Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell. 2021. On the dangers of stochastic parrots: Can language models be too big? In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, FAccT '21, page 610–623, New York, NY, USA. Association for Computing Machinery.

Yi-Chen Chang, Canasai Kruengkrai, and Junichi Yamagishi. 2023. XFEVER: Exploring fact verification across languages. In Proceedings of the 35th Conference on Computational Linguistics and Speech Processing (ROCLING 2023), pages 1–11, Taipei City, Taiwan. The Association for Computational Linguistics and Chinese Language Processing (ACLCLP).

Jacob Cohen. 1960. A coefficient of agreement for nominal scales. Educational and psychological measurement, 20(1):37–46.

Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, and Luke Zettlemoyer. 2023. Qlora: Efficient finetuning of quantized llms. Advances in neural information processing systems, 36:10088–10115.

Kenneth Enevoldsen, Isaac Chung, Imene Kerboua, Márton Kardos, Ashwin Mathur, David Stap, Jay Gala, Wissam Siblini, Dominik Krzemiński, Genta Indra Winata, Saba Sturua, Saiteja Utpala, Mathieu Ciancone, Marion Schaeffer, Diganta Misra, Shreeya Dhakal, Jonathan Rystrøm, Roman Solomatin, Ömer Veysel Çağatan, and 63 others. 2025. MMTEB: Massive multilingual text embedding benchmark. In The Thirteenth International Conference on Learning Representations.

Joseph L Fleiss. 1971. Measuring nominal scale agreement among many raters. Psychological bulletin, 76(5):378.

Leo Gao, Jonathan Tow, Baber Abbasi, Stella Biderman, Sid Black, Anthony DiPofi, Charles Foster, Laurence Golding, Jeffrey Hsu, Alain Le Noac'h, Haonan Li, Kyle McDonell, Niklas Muennighoff, Chris Ociepa, Jason Phang, Laria Reynolds, Hailey Schoelkopf, Aviya Skowron, Lintang Sutawika, and 5 others. 2024. The language model evaluation harness.

Meseret D. Gebremichael and Jason W. Jackson. 2006. Bridging the gap in Sub-Saharan Africa: A holistic look at information poverty and the region's digital divide. Government Information Quarterly, 23(2):267–280.

Zhijiang Guo, Michael Schlichtkrull, and Andreas Vlachos. 2022. A survey on automated fact-checking. Transactions of the Association for Computational Linguistics, 10:178–206.

Ashim Gupta and Vivek Srikumar. 2021. X-fact: A new benchmark dataset for multilingual fact checking. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 2: Short Papers), pages 675–682, Online.

Tahmid Hasan, Abhik Bhattacharjee, Md. Saiful Islam, Kazi Mubasshir, Yuan-Fang Li, Yong-Bin Kang, M. Sohel Rahman, and Rifat Shahriyar. 2021. XL-sum: Large-scale multilingual abstractive summarization for 44 languages. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 4693–4703, Online.

Naeemul Hassan, Chengkai Li, and Mark Tremayne. 2015. Detecting check-worthy factual claims in presidential debates. Proceedings of the 24th ACM International on Conference on Information and Knowledge Management.

Edward J Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Liang Wang, Weizhu Chen, and 1 others. 2022. Lora: Low-rank adaptation of large language models. Iclr, 1(2):3.

Klaus Krippendorff. 2011. Computing Krippendorff's alpha-reliability.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 12979–12998, Suzhou, China.

Shuliang Liu, Hongyi Liu, Aiwei Liu, Duan Bingchen, Zheng Qi, Yibo Yan, He Geng, Peijie Jiang, Jia Liu, and Xuming Hu. 2025. A survey on proactive defense strategies against misinformation in large language models. In Findings of the Association for Computational Linguistics: ACL 2025, pages 18144–18155, Vienna, Austria. Association for Computational Linguistics.

Ndapandula Nakashole and Tom M. Mitchell. 2014. Language-aware truth assessment of fact candidates. In Proceedings of the 52nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1009–1019, Baltimore, Maryland.

Odunayo Ogundepo, Xinyu Zhang, Shuo Sun, Kevin Duh, and Jimmy Lin. 2022. AfriCLIRMatrix: Enabling cross-lingual information retrieval for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 8721–8728, Abu Dhabi, United Arab Emirates.

Rrubaa Panchendrarajan, Rubén Míguez Pérez, and Arkaitz Zubiaga. 2025. MultiClaimNet: A massively multilingual dataset of fact-checked claim clusters. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 11203–11215, Suzhou, China.

Martin Potthast, Johannes Kiesel, Kevin Reinartz, Janek Bevendorff, and Benno Stein. 2018. A stylometric inquiry into hyperpartisan and fake news. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 231–240, Melbourne, Australia.

Nils Reimers and Iryna Gurevych. 2019. Sentence-BERT: Sentence embeddings using Siamese BERT-networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 3982–3992, Hong Kong, China.

Uma Roy, Noah Constant, Rami Al-Rfou, Aditya Barua, Aaron Phillips, and Yinfei Yang. 2020. LAReQA: Language-agnostic answer retrieval from a multilingual pool. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 5919–5930, Online.

Alejandro R Salamanca, Diana Abagyan, Daniel D'souza, Ammar Khairi, David Mora, Saurabh Dash, Viraat Aryabumi, Sara Rajaee, Mehrnaz Mofakhami, Ananya Sahu, and 1 others. 2026. Tiny aya: Bridging scale and multilingual depth. arXiv preprint arXiv:2603.11510.

Michael Sejr Schlichtkrull, Zhijiang Guo, and Andreas Vlachos. 2023. AVeriTeC: A Dataset for Real-world Claim Verification with Evidence from the Web. In Thirty-seventh Conference on Neural Information Processing Systems Datasets and Benchmarks Track.

Shuo Sun and Kevin Duh. 2020. CLIRMatrix: A massively large collection of bilingual and multilingual datasets for cross-lingual information retrieval. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 4160–4170, Online.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B. Hashimoto. 2023. Stanford alpaca: An instruction-following llama model. https://github.com/tatsu-lab/stanford_alpaca.

Gemma Team. 2025a. Gemma 3.

Qwen Team. 2025b. Qwen3 Technical Report. Preprint, arXiv:2505.09388.

James Thorne, Andreas Vlachos, Christos Christodoulopoulos, and Arpit Mittal. 2018. FEVER: a large-scale dataset for fact extraction and VERification. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pages 809–819, New Orleans, Louisiana.

Kosei Uemura, Miaoran Zhang, and David Ifeoluwa Adelani. 2025. Afrimteb and afrie5: Benchmarking and adapting text embedding models for african languages. arXiv preprint arXiv:2510.23896.

Andreas Vlachos and Sebastian Riedel. 2014. Fact checking: Task definition and dataset construction. In Proceedings of the ACL 2014 Workshop on Language Technologies and Computational Social Science, pages 18–22, Baltimore, MD, USA.

Liang Wang, Nan Yang, Xiaolong Huang, Linjun Yang, Rangan Majumder, and Furu Wei. 2024. Multilingual e5 text embeddings: A technical report. arXiv preprint arXiv:2402.05672.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. Afriquellm: How data mixing and model architecture impact continued pre-training for african languages. Preprint, arXiv:2601.06395.

Hanzhi Zhang, Sumera Anjum, Heng Fan, Weijian Zheng, Yan Huang, and Yunhe Feng. 2025a. Polyfever: a multilingual fact verification benchmark for hallucination detection in large language models. arXiv preprint arXiv:2503.16541.

Xinyu Zhang, Nandan Thakur, Odunayo Ogundepo, Ehsan Kamalloo, David Alfonso-Hermelo, Xiaoguang Li, Qun Liu, Mehdi Rezagholizadeh, and Jimmy Lin. 2023. MIRACL: A multilingual retrieval dataset covering 18 diverse languages. Transactions of the Association for Computational Linguistics, 11:1114–1131.

Yanzhao Zhang, Mingxin Li, Dingkun Long, Xin Zhang, Huan Lin, Baosong Yang, Pengjun Xie, An Yang, Dayiheng Liu, Junyang Lin, Fei Huang, and Jingren Zhou. 2025b. Qwen3 embedding: Advancing text embedding and reranking through foundation models. arXiv preprint arXiv:2506.05176.

Liwen Zheng, Chaozhuo Li, Xi Zhang, Yu-Ming Shang, Feiran Huang, and Haoran Jia. 2024a. Evidence retrieval is almost all you need for fact verification. In Findings of the Association for Computational Linguistics: ACL 2024, pages 9274–9281, Bangkok, Thailand.

Yaowei Zheng, Richong Zhang, Junhao Zhang, Yanhan Ye, and Zheyan Luo. 2024b. Llamafactory: Unified efficient fine-tuning of 100+ language models. In Proceedings of the 62nd annual meeting of the association for computational linguistics (volume 3: system demonstrations), pages 400–410.

## Des statistiques de données

AfrIFact maintient des tailles d'entraînement et de validation équilibrées par langue, tandis que la partition de test est considérablement plus grande pour soutenir une évaluation robuste, de haute qualité, générée par des humains et interlingue, et pour accueillir des jeux de données d'entraînement de vérification automatique des faits. Les langues incluses sont l'amharique (Éthiopie), le twi (Ghana), le haoussa (Nigeria, Niger, Tchad, Cameroun et Bénin), l'igbo (Nigeria), l'oromo (Éthiopie et Kenya), le shona (Zimbabwe et Mozambique), le swahili (Afrique de l'Est et la République démocratique du Congo), le wolof (Sénégal, Gambie et Mauritanie), le yoruba (Nigeria, Bénin et Togo), et le zoulou (Afrique du Sud, Lesotho et Eswatini).

## B Annotateurs, structure, recrutement et rémunération

L’équipe d’annotation est composée de 30 annoteurs, 10 coordonnateurs linguistiques, 3 méta-annoteurs et 2 assistants administratifs. Pour chaque langue, trois locuteurs natifs servent d'annotateurs sous la supervision d'un coordinateur linguistique dédié. Les coordinateurs linguistiques ont une expérience préalable en annotation de données et en recherche et sont responsables de la guidance du processus d'annotation et de l'assurance de l'alignement et de la cohérence des résultats. Le processus de recrutement a impliqué la nomination de coordinateurs linguistiques sur la base d'une expérience préalable dans des projets similaires. Les annotateurs ont signé des contrats spécifiant le but de la collecte de données et la rémunération fournie. Toutes les personnes impliquées dans le travail ont reçu une formation en vérification des faits, ainsi que des lignes directrices vidéo et textuelles sur l’utilisation des outils à chaque étape du processus d’annotation des données. Avant une participation complète, les annotateurs ont complété des tâches d'essai qui ont été examinées et vérifiées par les coordinateurs linguistiques pour assurer la qualité. Une rémunération appropriée a été fournie à tous les contributeurs impliqués dans le projet, conformément aux normes salariales internationales.

## C Résultats de la recherche d'information

Le tableau 11 présente des résultats d'évaluation supplémentaires sur l'ensemble de données AfrIFact-Health en complément du tableau 4. Plus précisément:

1. Corpus monolingue sur la santé : les requêtes de chaque langue ne sont confrontées qu'aux documents pertinents de la même langue dans le domaine de la santé, par exemple, les requêtes en amharique ne sont confrontées qu'aux documents en amharique.

2. Corpus multilingue sur la santé : les requêtes dans chaque langue sont confrontées aux documents dans les 11 langues. Comme les documents sont parallèles entre les langues, chaque requête dispose désormais de 11 copies de documents pertinents, qui contribuent toutes à l'évaluation des résultats de recherche. Tous les documents proviennent toujours du domaine de la santé.

3. Corpus multilingue sur la santé et les actualités culturelles : [dans le tableau principal] Les requêtes dans chaque langue sont également confrontées aux documents dans toutes les langues des domaines des actualités culturelles. Les évaluations restent les mêmes que pour le Corpus multilingue sur la santé.

4. Corpus multilingue sur la santé et les actualités culturelles (évaluation sur la vérité terrain monolingue : [dans le tableau principal] Identique au corpus ci-dessus, mais exclure les documents pertinents des autres langues que celle de la requête des résultats de recherche et de la vérité terrain lors de l'évaluation.

Dans les configurations ci-dessus, le corpus de récupération est progressivement passé du mono-domaine monolingue au multi-domaine multilingue, où les configurations 3 et 4 sont utilisées comme évaluation principale rapportée dans le tableau 4 afin d'obtenir un corpus unifié avec les domaines culture-news.

En comparant les résultats des 4 configurations précédentes, nous faisons deux observations majeures : Premièrement, les modèles de plongement peinent à placer les documents pertinents provenant d'autres langues que celle de la requête au-dessus des documents non pertinents de la langue de la requête : En passant de la configuration 1 à la 2, c'est-à-dire de monolingual-health à multilingual-health, les scores des modèles sont au moins réduits de moitié, voire moins, et ce n'est pas mieux en utilisant des requêtes en anglais.

Ensuite, les modèles de plongement sont globalement robustes aux documents non pertinents supplémentaires issus d'autres langues ou domaines. En passant de 1 à 4 (le corpus inclut davantage de documents non pertinents issus d'autres langues et domaines), bien que certains plongements soient fortement impactés (par exemple, multilingual-e5-large), l'ampleur est plus faible que lors de l'introduction de documents pertinents issus d'autres langues, comme mentionné ci-dessus. De plus, certains modèles de plongement sont à peine affectés par le document « bruit » — multilingual-e5-large-inst. conserve la même efficacité globale à la fois en anglais et en langues africaines (c'est-à-dire 0.629 contre 0.614 en anglais, 0.424 contre 0.421 en moyenne sur les langues africaines). La même observation est faite en passant de 2 à 3 (un corpus multilingue inclut plus de documents non pertinents issus d'autres domaines), où les scores globaux ne sont pas impactés.

p15-01.png

Tableau 7 : Répartition détaillée des exemples annotés dans le jeu de données AfrIFact selon les langues, les domaines et les étiquettes de vérification. Le tableau indique le nombre d'instances étiquetées comme SUPPORTS, REFUTES et NOT_ENOUGH_INFORMATION (Informations insuffisantes) pour chaque langue dans les domaines AfrIFact-Health et AfrIFact-Culture-News.

p15-02.png

Tableau 8 : Mesures de la concordance inter-juges par langue et catégorie pour AfrIFact-Culture-News, montrant des scores de concordance substantiels à élevés.

## D Métriques détaillées de l'extraction des preuves

Le tableau 13 montre les scores de métriques alternatives recall@3 pour la récupération de preuves à partir d'un seul document.

p16-01.png

Tableau 9 : Langues représentées dans le jeu de données AfrIFact. Le tableau indique la famille de langues et la branche, la région géographique, les pays où la langue est largement parlée, et le nombre approximatif de locuteurs.

p16-02.png

Tableau 10: Résumé des équipes d'annotateurs impliquées dans la création de l'ensemble de données AfriFact. Pour chaque langue, nous rapportons le contexte du pays, le sexe du coordinateur linguistique (LC), la répartition par sexe des trois annotateurs, un résumé des qualifications des annotateurs et si les annotateurs résident dans la région linguistique correspondante.

## E Scores Détaillés de la Classification des faits

Dans le tableau 15, nous observons que fournir des preuves étiquetées n'améliore pas systématiquement l'exactitude de la vérification des faits. De nombreux modèles s'effondrent à des performances proches du hasard dans le cadre zero-shot, indiquant une difficulté à comprendre la tâche sans démonstrations. Les exemples few-shot produisent souvent des améliorations spectaculaires allant jusqu'à 43 points pour des modèles tels qu'AfriqueQwen-14B. L'augmentation de la taille du modèle améliore généralement les performances, mais les gains se stabilisent au-delà des modèles de taille moyenne. L'anglais obtient systématiquement des scores plus élevés que les langues africaines, soulignant un écart persistant de performance multilingue. Les langues telles que le wolof, le twi et le yoruba affichent des scores inférieurs dans la plupart des modèles, tandis que GPT-5.2 affiche des performances nettement supérieures dans toutes les configurations d'évaluation.

## F Tâches de vérification de la traduction

Dans AfrIFact-Health, toute la génération d'affirmations, l'extraction de preuves et l'étiquetage sont effectués en anglais. Ce choix de conception offre trois avantages principaux. Premièrement, il garantit que les nouveaux annotateurs peuvent plus facilement comprendre et accomplir la tâche. Deuxièmement, étant donné la disponibilité de traductions au niveau des phrases dans AfriDocMT, les étendues de preuves annotées en anglais peuvent être directement traduites dans d’autres langues, ce qui réduit considérablement l’effort humain requis pour transférer les preuves entre les langues et nous aide à couvrir le domaine de la santé, qui manque de ressources natives suffisantes. La figure 7 montre les qualités de traduction et les modifications et corrections apportées par les traducteurs.

## G Configuration et Reproductibilité

## G.1 Évaluation

Nous avons mené toutes les évaluations en utilisant le Language Model Evaluation Harness (lm-eval) open source d'EleutherAI (Gao et al., 2024). Le cadre prend en charge plusieurs stratégies d'évaluation, y compris la log-vraisemblance, avec des expériences configurées et gérées via des fichiers de configuration. Pour les modèles open source, nous avons utilisé l'évaluation basée sur la log-vraisemblance et la génération pour les tâches à choix multiples comme indiqué dans (Adelani et al., 2025). Dans les tâches à choix multiple, chaque option candidate est ajoutée à l'invite de question correspondante, après quoi la log-vraisemblance est calculée. L'exactitude du modèle est ensuite indiquée en fonction de l'option ayant le score de log-vraisemblance le plus élevé. Pour le modèle GPT-5.2, nous avons créé les mêmes invites et utilisé la génération API par lots pour réduire les coûts en sélectionnant uniquement la meilleure invite. Les coûts d'évaluation sont proches de 400 USD pour les modèles GPT dans toutes les variantes. Toutes les expériences utilisent temperature=0, top_p=1.

Figure 5 : Pourquoi la preuve n'aide-t-elle pas à améliorer l'exactitude ? La preuve introduit un décalage conservateur dans les prédictions du modèle : dans le domaine de la Santé, elle réduit les SUPPORTS hallucinés mais augmente les prédictions NOT_ENOUGH_INFORMATION, tandis que dans le domaine de la Culture, elle améliore significativement la détection de NEI en réduisant les classifications erronées de SUPPORTS. Dans le domaine de la Santé, NOT_ENOUGH_INFORMATION et SUPPORTS s'améliorent, tandis que dans le domaine de la Culture, le modèle tend à bien identifier NOT_ENOUGH_INFORMATION lorsque la preuve est fournie. Dans les deux domaines, la confusion du modèle entre SUPPORTS et REFUTES s'améliore avec la preuve fournie.

p17-01.png

Figure 6 : Distribution des scores COMET pour les traductions d'affirmations et de documents à travers les langues africaines. La grille supérieure montre des histogrammes des scores COMET pour les traductions d'affirmations dans dix langues, tandis que la grille inférieure présente les distributions de scores pour les traductions de documents dans cinq langues (Igbo, Oromo, Shona, Twi et Wolof). Ces pourcentages fixes ou de fausses alarmes concernent les éléments ayant des scores COMET inférieurs à 0,6, colorés en rouge et traités par les annotateurs.

p17-02.png

p18-01.png

Tableau 11 : Scores nDCG@10 d'AfrIFact-Health lors de la récupération de requêtes à partir de différents corpus et évalués sur les qrels correspondants.

Figure 7 : Distribution des scores COMET pour les traductions de documents dans les langues africaines. Ce pourcentage fixe ou de fausses alarmes concerne les éléments ayant des scores COMET inférieurs à 0,6, colorés en rouge et traités par les annotateurs.

p18-02.png

## G.2 Réglage fin

Pour affiner les LLLM, nous avons tiré parti de LLaMA-Factory (Zheng et al., 2024b), un cadre open source qui prend en charge un réglage fin efficace grâce à des méthodes efficaces en termes de paramètres et à des pipelines d'entraînement évolutifs. Nous avons effectué un réglage fin supervisé basé sur LoRA sur notre ensemble de données en utilisant un GPU H100. Notre partition d'entraînement a été convertie au format d'instruction Alpaca et sera partagée dans le cadre de nos ressources publiées. L'entraînement a été effectué pendant trois époques avec un rang LoRA de 8 et une taille de lot effective de 8 via l'accumulation de gradients. Pour les entraînements QLoRA que nous avons effectués, nous avons conservé les mêmes hyperparamètres que LoRA et l'avons modifié pour avoir une quantification 8 et 4 bits avec bitsandbytes. Pour un réglage complet, nous avons utilisé LLaMA-Factory, des configurations avec les mêmes 3 époques sur 4 GPU H100. La configuration d'entraînement détaillée sera publiée dans nos exemples de code d'entraînement GitHub. Une exploration et une optimisation systématiques des hyperparamètres, y compris la configuration LoRA et la dynamique d'entraînement, sont laissées pour les travaux futurs.

p19-01.png

Tableau 12 : Scores nDCG@10 d'AfrIFact-Health lors de la récupération de requêtes à partir de différents corpus et évalués sur les qrels correspondants. Le tableau 11 rapporte les résultats par langue.

## H Exemples d'invites Sans Preuve et Avec Preuve

Nous avons travaillé sur des invites qui se concentrent sur document + affirmation pour le cas sans preuve et document + preuve + affirmation pour le cas avec segment de preuve. Étant donné l'évaluation de log-vraisemblance que nous avons utilisée pour les modèles ouverts, nous rapprochons l'affirmation et la preuve l'une de l'autre.

p19-patch02.png

p19-patch01.png

p19-02.png

p20-01.png

p20-05.png

p21-patch03.png

Tableau 13 : Scores de rappel@3 d'extraction de preuves d'AfrIFact.

p20-02.png

Tableau 14 : Scores d'exactitude de AfrIFact-Health en 0-shot/3-shot. Les meilleurs modèles open source sont en gras, et les meilleurs modèles au global sont grisés.

p20-03.png

Tableau 15 : Scores d'exactitude de AfrIFact-Culture-News en 0-shot/3-shot. Les meilleurs modèles open source sont en gras, et les meilleurs modèles au global sont grisés.

p20-04.png

p21-01.png

Tableau 16 : Scores de sensibilité à l'invite de l'exactitude de la vérification de faits zero-shot pour des modèles sélectionnés pour les expériences avec et sans preuve à travers les langues africaines dans AfrIFact-Culture-News et AfrIFact-Health. Les valeurs sont rapportées comme moyenne ± écart-type.

p21-patch02.png

p21-patch01.png

p22-02.png

p22-01.png

Figure 8 : Exemple d'interface de l'outil personnalisé utilisé pour la génération d'affirmations, montrant un exemple en amharique.

## I Exemples d'outils d'annotation

Les figures 8 et 9 montrent des captures d'écran des outils utilisés pour les tâches de génération et d'étiquetage d'affirmations.

p22-03.png

Figure 9 : Exemple de l'interface d'annotation personnalisée utilisée pour étiqueter les affirmations dans l'étiquetage des affirmations, montrant un exemple en anglais.

## J Guide d'annotation

En raison des multiples tâches et des multiples plateformes utilisées dans notre étude, nous nous sommes appuyés sur plusieurs guides, incluant des vidéos, des textes, et des pratiques similaires sur la manière d'effectuer les tâches, suivis de tests et d'échanges avec les coordinateurs linguistiques pour vérifier la validité des tâches.

## Guide d'annotation d'AfriFact

## Tâche 1 : Génération d'affirmations

Définition de l'affirmation : Une affirmation est une phrase unique exprimant des informations sur une entité cible.

## Exigences

Doit faire référence à l'entité principale directement (pas de pronoms).

Évitez les expressions vagues (p. ex., « peut-être », « il est rapporté »).

Les affirmations doivent pouvoir être déduites de la phrase source et du dictionnaire.

Inclure le contexte temporel lorsque les faits peuvent changer.

## Étiquettes de preuve

SUPPORTED : Les preuves concordent avec l'affirmation.

REFUTED : Les preuves contredisent l'affirmation.

NOT ENOUGH INFO : Les preuves sont insuffisantes pour déterminer la vérité.

## Tâche 2 : Étiquetage des affirmations

Objectif : Étiqueter les affirmations et sélectionner le minimum de preuves nécessaires.

## Procédure

1. Lire l'affirmation et les phrases candidates de preuve.

2. Déterminer si les éléments de preuve appuient ou réfutent l'affirmation.

3. Combiner plusieurs phrases si nécessaire.

4. S'il n'existe pas de preuves suffisantes, étiqueter NOT ENOUGH INFO.

## Règle empirique

Si seule la preuve sélectionnée est donnée, l'affirmation peut-elle être vérifiée comme vraie ou fausse ? Si ce n'est pas le cas, étiquetez NOT ENOUGH INFO.

## Règles des cas limites

Évitez les affirmations ambiguës (p. ex., beaucoup, plusieurs, populaire).

Distinguer entre les acteurs et les personnages de fiction.

Les filmographies et les listes ne constituent pas des preuves exhaustives.

Soyez attentif aux dates lors de la vérification des rôles ou des titres.

## Règles d'exclusion

L'affirmation ne peut pas être vérifiée à partir de Wikipédia.

L'affirmation est vague ou personnelle.

L'affirmation contient des erreurs grammaticales majeures.
