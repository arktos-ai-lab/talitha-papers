> Machine translation (fr) of "AfriSUD: A Dependency Treebank Collection for Evaluating Models on African Languages" by Happy Buzaaba, Cheikh Mouhamadou Bamba Dione, David Ifeoluwa Adelani, Sylvain Kahane, Bruno Guillaume, Kim Gerdes, Shamsuddeen Hassan Muhammad, Kevin Guan, Anuoluwapo Aremu, Naome A Etori, Utitofon Inyang, Peter Nabende, David Sabiiti Bamutura, Andiswa Bukula, Idris Akinade, Chinedu Uchechukwu, Rooweither Mabuya, Christiane Fellbaum, https://aclanthology.org/2026.emnlp-main.1896/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriSUD : une collection de banques de données d'arbres de dépendance pour évaluer les modèles sur les langues africaines

Happy Buzaaba, Cheikh Mouhamadou Bamba Dione, David Ifeoluwa Adelani, Sylvain Kahane, Bruno Guillaume, Kim Gerdes, Shamsuddeen Hassan Muhammad, Kevin Guan, Anuoluwapo Aremu, Naome A Etori, Utitofon Inyang, Peter Nabende, David Sabiiti Bamutura, Andiswa Bukula, Idris Akinade, Chinedu Uchechukwu, Rooweither Mabuya, Christiane Fellbaum

**Affiliations**  
Happy Buzaaba1,2, Cheikh Mouhamadou Bamba Dione3, David Ifeoluwa Adelani4,  
Sylvain Kahane5, Kim Gerdes6, Bruno Guillaume7, Shamsuddeen Hassan Muhammad8,  
Kevin Guan1, Aremu Anuoluwapo9, Naome A. Etori10, Utitofon Inyang11, Peter Nabende12,  
David Sabiiti Bamutura14, Andiswa Bukula13, Chinedu Uchechukwu16,  
Rooweither Mabuya17, Idris Akinade15, Christiane Fellbaum1  
1Princeton University  
2Princeton Language and Intelligence  
3Gaston Berger University  
4Mila, McGill University & Canada CIFAR AI Chair  
5Paris Nanterre University  
6Paris-Saclay University  
7CNRS, Inria, LORIA & Université de Lorraine  
8Imperial College London, UK  
9University of Trento  
10University of Minnesota–Twin Cities  
11Binghamton University  
12Makerere University  
13Penn State University  
14Mbarara University of Science and Technology & Chalmers University of Technology  
15University of Ibadan  
16Nnamdi Azikiwe University  
17South African Centre for Digital Language Resources  
Correspondence: 

## Résumé

Malgré leur diversité linguistique et leur importance mondiale, les langues africaines restent sous-représentées dans la recherche et les ressources destinées au TAL. Nous visons à combler cette lacune en présentant AfriSUD, la première collection multilingue de banques d'arbres annotées syntaxiquement pour neuf langues africaines diverses couvrant les principales familles de langues et régions de l'Afrique subsaharienne. En utilisant le cadre Surface-Syntactic Universal Dependencies (SUD), notre effort communautaire fournit des données de haute qualité, vérifiées par des locuteurs natifs, qui capturent des caractéristiques typologiques clés telles que l'agglutination et le ton. Nous évaluons une gamme de modèles sur AfriSUD pour l'étiquetage morpho-syntaxique et l'analyse en dépendances, y compris des références non-transformer, des encodeurs multilingues pré-entraînés et des LLMs. Nos résultats révèlent un écart syntaxique important, où les modèles présentent encore des limites claires dans les neuf langues, ce qui suggère que les architectures existantes peuvent ne pas capturer pleinement la diversité structurelle de la syntaxe des langues africaines.

## 1 Introduction

Les langues africaines représentent près d'un tiers de la diversité linguistique mondiale, mais elles restent disproportionnellement sous-représentées dans la recherche sur le TALN. Malgré le rôle fondamental de l'analyse en dépendances dans des tâches telles que la traduction automatique (Duan et al., 2023; Li et al., 2023) et l'extraction d'information (Joshi and Rekik, 2025; Fei et al., 2023), la plupart des langues africaines manquent des banques d'arbres de référence nécessaires au développement et à l'évaluation de modèles syntaxiques. Alors que des efforts à grande échelle comme Universal Dependencies (UD) (Nivre et al., 2016) ont fait des progrès significatifs, leur couverture des langues africaines reste limitée. Sur les 186 langues documentées dans UD v2.17 (Nivre et al., 2020), moins de 15 sont des langues africaines ou à base africaine. Cette couverture syntaxique limitée constitue un obstacle à la construction d'outils sensibles à la grammaire, à la réalisation de transferts interlingues et à l'évaluation de modèles multilingues état de l'art dans des contextes peu dotés.

Le développement de ressources syntaxiques pour les langues africaines pose des défis significatifs, car de nombreuses langues des familles nigéro-congolaise et afro-asiatique présentent des caractéristiques morphologiques et phonologiques complexes, notamment l'agglutination (concaténation de racines et de morphèmes grammaticaux), des systèmes de classes nominales étendus, et des distinctions tonales affectant l'appartenance aux catégories grammaticales, qui sont mal prises en charge par les pipelines TAL standards et sous-représentées dans les corpus annotés existants (Alabi et al., 2025). Bien que des initiatives récentes pilotées par la communauté aient établi des bancs d'essai pour la traduction automatique (Adelani et al., 2022a), la reconnaissance d'entités nommées (Adelani et al., 2022b), et l'étiquetage morpho-syntaxique (Dione et al., 2023), des ressources syntaxiques complètes pour les langues africaines restent largement absentes.

Dans ce travail, nous présentons AfriSUD, le premier effort coordonné et piloté par la communauté visant à combler cette lacune. Nous présentons une collection de banques d'arbres annotées syntaxiquement pour neuf langues africaines diverses couvrant de multiples régions géographiques et familles de langues, servant de lingua francas pour des millions de locuteurs de langue première et de langue seconde. Notre travail est fondé sur le cadre des dépendances universelles syntaxiques de surface (SUD) (Gerdes et al., 2018, 2021), que nous estimons particulièrement adapté à de nombreuses langues africaines. En particulier, SUD diffère de UD dans la manière dont il représente les marqueurs grammaticaux, UD les attachant généralement aux têtes lexicales, tandis que SUD les représente plus souvent comme des têtes syntaxiques. Cette distinction est particulièrement pertinente pour les marqueurs indépendants de Temps–Aspect–Mode (TAM) dans de nombreuses langues bantoues, dont le rôle structurel peut être représenté directement dans SUD. Il est important de noter que SUD peut être converti de manière déterministe vers et depuis UD, assurant ainsi l'interopérabilité entre les deux schémas. Pour évaluer AfriSUD comme banc d'essai pour le traitement automatique des langues (TAL) syntaxique des langues africaines, nous comparons un ensemble diversifié de modèles, y compris des analyseurs syntaxiques supervisés, des modèles multilingues pré-entraînés, des encodeurs centrés sur l'Afrique et des grands modèles de langage (LLMs) sur l'étiquetage morpho-syntaxique et l'analyse en dépendances à travers neuf langues africaines. Nos résultats révèlent un écart persistant entre la structure et l'étiquetage : les modèles sont meilleurs pour identifier les attaches de dépendance (comme entre un déterminant et une tête nominale) que les relations de dépendance (comme entre un verbe et un objet), surtout pour les relations spécifiques à la langue.

Pour résumer, nous présentons AfriSUD, une collection multilingue de banques d'arbres SUD pour les langues africaines, annotée et vérifiée par des linguistes de langue maternelle. Nous documentons également les principaux défis d’annotation dans le cadre SUD (Gerdes et al., 2018), y compris le traitement des clitiques et des morphèmes liés, l’ambiguïté syntaxique et lexicale et les choix de relations spécifiques à la langue. Nous évaluons une gamme de modèles, y compris des analyseurs syntaxiques supervisés, des encodeurs multilingues et centrés sur l'Afrique, ainsi que des LLM, constatant un écart constant entre la prédiction de tête et l'étiquetage des relations. Enfin, nous fournissons une analyse au niveau de la construction montrant que les erreurs d'étiquetage se concentrent souvent dans les constructions de verbes sériels, les auxiliaires de temps-aspect-mode (TAM) et les possessifs. Nous publions AfriSUD et les guides d'annotation sous licence académique ou CC BY-NC 4.0 sur HuggingFace. Efik est exclu de la diffusion publique en raison de restrictions sur ses données sources (voir l'annexe A).

## 2 Travaux connexes

Des efforts récents ont élargi les ressources de TALN en langue africaine, mais l’annotation syntaxique reste relativement faible. Les banques d’arbres de dépendance existantes ont généralement produit des ressources linguistiques individuelles, comme pour le bambara (Aplonova et Tyers, 2017), l’amharique (Seyoum et al., 2018), le naija (pidgin nigérian) (Caron et al., 2019), le wolof (Dione, 2019), le yorùbá (Ishola et Zeman, 2020), le beja (Kahane et al., 2021), le khoekhoe (Tulchynska et al., 2025) et le gbaya (Roulon-Doko et al., 2025). La couverture résultante est limitée et inégale, ce qui rend difficile l'évaluation systématique des analyseurs syntaxiques à travers les langues africaines. En parallèle, des initiatives communautaires qui ont produit des bancs d'essai de jeux de données pour des tâches de TAL telles que la reconnaissance d'entités nommées, l'étiquetage morpho-syntaxique et la compréhension du langage, incluent MasakhaNER (Adelani et al., 2021a), MasakhaPOS (Dione et al., 2023), IrokoBench (Adelani et al., 2025), et INJONG (Yu et al., 2025). Les modèles récents centrés sur l'Afrique tels que AfriBERTa (Ogueji et al., 2021) et AfroXLMR (Alabi et al., 2022; Adelani et al., 2024), Lugha-Llama (Buzaaba et al., 2025), et AfriqueLLM (Yu et al., 2026) montrent davantage la valeur de l'adaptation des modèles aux données des langues africaines. AfriSUD complète ces efforts en fournissant une collection coordonnée de banques d'arbres de dépendance conçue pour l'évaluation syntaxique à travers des langues africaines typologiquement diverses.

## 3 Ensemble de données AfriSUD

Le jeu de données AfriSUD contient des treebanks pour neuf langues africaines couvrant l'Afrique de l'Ouest, l'Afrique de l'Est et l'Afrique australe et représentant trois familles linguistiques : les langues nigéro-congolaises, les langues afro-asiatiques et les créoles à base d'anglais. Au sein du Niger-Congo, quatre langues (swahili, kinyarwanda, runyankore et isiXhosa) appartiennent au sous-groupe bantou, le wolof est membre du sous-groupe sénégambien, tandis que le yorùbá et l'efik appartiennent aux sous-groupes Volta-Niger et Cross River, respectivement (Nurse et Philippson, 2003). Le haoussa appartient à la branche tchadienne de la famille afro-asiatique, tandis que le naija est un créole à base anglaise. Cette couverture géographique, généalogique et typologique reflète la diversité linguistique du continent africain et s'inscrit dans la lignée des efforts récents pour construire des bancs d'essai multilingues pour les langues africaines (Adelani et al., 2021a ; Dione et al., 2023 ; Adelani et al., 2025).

Les langues de l'ensemble de données diffèrent considérablement en ce qui concerne la morphosyntax. La plupart d'entre elles sont agglutinantes, en particulier les langues bantoues, où la morphologie verbale complexe peut encoder plusieurs catégories grammaticales dans un seul mot. En revanche, des langues comme le Yorùbá et le Naija sont isolantes, s'appuyant principalement sur l'ordre des mots et les particules pour exprimer les relations grammaticales, tandis que le hausa présente une morphologie fusionnelle, où les racines et les morphèmes ne sont pas clairement séparés comme dans les langues agglutinantes. Ces différences affectent la manière dont les informations syntaxiques sont réparties sur les tokens et posent des défis connus pour l'analyse en dépendances et la modélisation multilingue (Ogueji et al., 2021; Adebara et Abdul-Mageed, 2022). Le haoussa, le yorùbá, l'efik, le kinyarwanda et l'isiXhosa utilisent des tons lexicaux pour différencier les sens sur une forme par ailleurs identique, et cela peut affecter l'attribution de la catégorie grammaticale. Les langues bantoues distinguent entre dix et vingt classes nominales différentes, qui régissent l'accord entre têtes et dépendants (Katamba et al., 2003 ; Babou et Loporcaro, 2016) et interagissent avec la morphologie verbale et nominale (Dione et al., 2023), affectant la structure syntaxique. Ensemble, ces propriétés font des langues AfriSUD un terrain d'essai utile pour évaluer les modèles syntaxiques à travers des langues africaines typologiquement diverses.

p03-01.png

Tableau 1 : Statistiques linguistiques et de corpus d'AfriSUD. Nous rapportons la source du corpus, le genre, le type morphologique (Iso = isolant, Agg = agglutinant, Fus = fusionnel), le ton, et les statistiques du treebank après assurance qualité, y compris les phrases annotées (Ann. Sents.) et les tokens. Les tokens font référence aux tokens de mots orthographiques utilisés pour l'annotation syntaxique. Un exemple complet d'annotation CoNLL-U/SUD pour le wolof est fourni dans le Tableau 6 de l'annexe.

Le tableau 1 présente les statistiques de la banque d’arbres AfriSUD après l’assurance qualité, y compris la source et le genre du corpus. Tous les corpus sont constitués de texte écrit. Sept langues contiennent des données de MasakhaPOS (Dione et al., 2023), un banc d'essai largement utilisé pour les langues africaines couvrant les actualités et les textes de domaine général. Yorùbá inclut des données supplémentaires de Menyo-20k (Adelani et al., 2021b), un corpus de traduction automatique de domaine général. Le corpus Efik provient de manuels scolaires écrits, tandis que le corpus Runyankore provient de texte traduit de SALT-MT (Akera et al., 2022). Au-delà de la taille du corpus, les banques d'arbres varient également dans leurs propriétés structurelles. Le nombre de relations de dépendance distinctes varie de 29 en wolof à 69 en isiXhosa, tandis que la proportion d'arcs non projectifs varie de 0,01 % en haoussa à 3,63 % en isiXhosa. Les constructions distinctives de SUD sont très spécifiques à la langue : comp:poss se produit principalement en Kinyarwanda, tandis que comp:cleft est largement restreint à l'IsiXhosa. La relation udep sous-spécifiée varie de 0,0 à 186,9 occurrences pour 1 000 tokens. Plus de statistiques sur les distributions de relations, les étiquettes rares, la profondeur des arbres, la longueur des dépendances, la non-projectivité et les fréquences de constructions sont rapportées dans l'Appendice C.

## 3.1 Méthodologie d'annotation

L'annotation AfriSUD suit le cadre des dépendances universelles syntaxiques de surface (SUD) (Gerdes et al., 2018), qui représente les relations syntaxiques proches de la structure de surface. Cela s'avère utile pour les langues cibles où les auxiliaires et autres éléments fonctionnels encodent souvent des informations sur le temps, l'aspect, le mode et l'accord. Le pipeline d'annotation comprend la lemmatisation, l'étiquetage de la catégorie grammaticale universelle (UPOS), l'annotation de la tête de dépendance et l'étiquetage de la relation de dépendance, comme illustré par un exemple en wolof dans la figure 1. Nous utilisons les 17 étiquettes UPOS standard (Petrov et al., 2012) et un ensemble de relations SUD couvrant les relations principales telles que les sujets, les compléments et les modificateurs, ainsi que les constructions telles que les compléments auxiliaires (comp:aux), les compléments prédicatifs (comp:pred) et les constructions à verbes sériels (compound:svc). Le tableau 11 de l'annexe fournit l'ensemble complet des étiquettes POS et des relations de dépendance utilisées dans notre annotation, ainsi que leurs définitions.

L'annotation a été réalisée à l'aide d'ArboratorGrew (Guibon et al., 2020) et des langues AfriSUD avec des treebanks existants pour Naija, Wolof et Yorùbá. Nous avons utilisé l'interface d'analyseur syntaxique intégrée dans ArboratorGrew, basée sur BertForDeprel (Guiller, 2020) pour générer des pré-annotations initiales à partir des données disponibles. Les pré-annotations ont été revues et corrigées manuellement par les annoteurs, tandis que les langues restantes ont été annotées à partir de zéro. Dans toutes les langues, l'annotation suit les conventions SUD : les auxiliaires sont traités comme des têtes syntaxiques, les informations de classe nominale sont codées comme des UFeats, les constructions de verbes en série sont annotées avec compound:svc, et les relations sous-spécifiées sont marquées avec udep si nécessaire.

p04-01.png

Figure 1 : Exemple d'annotation d'une phrase en wolof dans AfriSUD (« Les gens doivent exiger que Karaa soit appelé avant que l'équipe ne sombre. »), chaque token montre la forme du mot, le lemme en italique, la glose morphémique en rouge, et les étiquettes POS dans une boîte colorée. Les arcs indiquent les têtes de dépendance et les étiquettes de relation.

## 3.2 Contrôle de la qualité

Chaque langue a été annotée par trois locuteurs natifs : un coordonnateur et deux annoteurs. Tous les annotateurs ont suivi des sessions de formation sur la grammaire de dépendance, le cadre SUD, les directives spécifiques à la langue et un exercice pilote d'annotation de dix phrases par langue. Puisque l'annotation de dépendance nécessite des décisions interdépendantes concernant la tokenisation, les têtes, et les étiquettes de relation, les métriques standard de concordance inter-juges telles que le Kappa de Fleiss n'ont pas pu être calculées ou interprétées de manière simple. Conformément aux travaux antérieurs sur l'annotation des langues africaines (Dione et al., 2023), nous adoptons une procédure d'arbitrage basée sur le consensus pour résoudre les désaccords. Néanmoins, dans le Tableau 2, nous rapportons la concordance inter-juges pour l'Efik, le Runyankore, le Kinyarwanda, et le Yorùbá pour lesquels un ensemble suffisamment grand de phrases a été annoté indépendamment par les deux annotateurs. Le chevauchement était trop limité pour des estimations fiables dans les langues restantes. Comme le montre le tableau 2, l'accord est élevé dans les quatre langues, avec κ<sub>UPOS</sub> allant de 0,88 en kinyarwanda à 0,96 en runyankore, ce qui est cohérent avec l'ambiguïté verbe-morphologie discutée au §3.3.2. LAS est systématiquement inférieur à UAS, cohérent avec l'écart entre l'attachement de tête et l'étiquetage de relation observé dans les prédictions de modèle (§5,§6) et suggérant que l'étiquetage de relation est plus difficile que l'identification de la tête correcte.

p04-02.png

Tableau 2 : Concordance inter-juges pour les langues avec un chevauchement suffisant des annotations. Sents et Tok. désignent le nombre de phrases et de tokens annotés indépendamment par les deux annotateurs. UPOS est l'accord brut, κ<sub>U</sub> le kappa de Cohen pour UPOS, UAS/LAS l'accord d'attachement, et κ<sub>d</sub> le kappa de Cohen pour les étiquettes de dépendance.

Les coordinateurs de langues ont supervisé l'annotation et ont tenu des discussions régulières avec les annotateurs pour résoudre les cas ambigus et les désaccords afin d'assurer la cohérence avec les directives SUD à travers les langues. Après arbitrage, chaque phrase a reçu une seule annotation finale convenue par l'équipe linguistique. Nous avons ensuite appliqué des vérifications de validation automatiques pour détecter les structures de dépendance mal formées, y compris les valeurs de partie du discours ou de relation de dépendance manquantes, les racines absentes ou multiples, les incohérences racine-étiquette/tête et les cycles dans le graphe de dépendance. Les annoteurs et les coordonnateurs ont été rémunérés pour leur travail.

## 3.3 Défis liés aux annotations

Cette section analyse les défis d'annotation rencontrés lors de l'application du formalisme SUD à nos langues africaines. L'analyse est structurée autour de trois grands problèmes : (i) les clitiques et la liaison morphologique, (ii) la résolution de l'ambiguïté, (iii) les défis spécifiques à la langue et les relations SUD.

## 3.3.1 Clitiques et liaison morphologique

Une difficulté centrale provient de la structure morphologique riche où les informations grammaticales sont encodées dans des affixes ou des éléments de type clitique qui sont étroitement liés aux radicaux lexicaux. L'agglutination est identifiée à plusieurs reprises comme un problème critique dans la plupart des langues. Deux méthodologies distinctes ont émergé des données : la décomposition morphologique (considérant les racines et les morphèmes attachés séparément) vs. la préservation en un seul token. Les équipes Efik, Yorùbá et Kinyarwanda ont choisi de segmenter les mots orthographiques en composantes syntaxiques. L'Efik, par exemple, est une langue agglutinante, reflétant une correspondance biunivoque entre morphème et sens, avec ces morphèmes souvent disposés dans un ordre linéaire spécifique. Par exemple, le verbe emetem ("Tu avais cuisiné") est décomposé en le pronom de la deuxième personne e-, le marqueur de temps passé me-, et la racine verbale tem. De même, en Yoruba, les constructions prépositionnelles fusionnées telles que 'sílé' et 'níta' ont été restaurées à leurs formes de base 'sí ilé' (dans la maison) et 'ní ìta' (à l'extérieur).

Inversement, l'isiXhosa, le swahili et le haoussa ont maintenu l'intégrité lexicale. En isiXhosa, les verbes complexes contenant des marqueurs de sujet (ndi-, u-) et des marqueurs de temps (ya-) sont traités comme des tokens uniques. L'équipe haoussa a traité les noms dérivés, tels que ma'aurata, "couple marié" (de aure, "épouser"), comme une seule unité plutôt que de séparer le préfixe nominalisant ma-. Cette décision s’aligne sur l’approche orientée vers la surface de SUD. En pratique, les informations morphologiques sont encodées par des traits plutôt que par des dépendances syntaxiques, préservant ainsi la cohérence structurelle tout en évitant une sur-segmentation.

## 3.3.2 Ambiguïtés syntaxiques et lexicales

L'ambiguïté est un problème omniprésent dans l'ensemble de données à plusieurs niveaux, y compris l'ambiguïté lexicale, morphologique et syntaxique. La stratégie dominante pour la résolution de l'ambiguïté reposait fortement sur une analyse pilotée par le contexte et des conventions d'annotation établies au niveau de l'équipe. Les annotateurs favorisent de manière constante les interprétations qui sont sémantiquement plausibles et structurellement cohérentes.

Par exemple, en Yorùbá, le morphème ní est multifonctionnel (copule, verbe principal ou conjonction). Si ní suit un sujet, il est annoté comme un verbe ; s'il est en tête d'une proposition subordonnée, il est traité comme une conjonction de subordination. En Kinyarwanda, l'ambiguïté est particulièrement marquée dans la morphologie verbale, où une seule forme peut encoder plusieurs fonctions grammaticales. Des mots comme gukora peuvent être un verbe ("faire") ou un nom ("l'acte de faire"), nécessitant l'examen des marqueurs de temps environnants pour déterminer la partie du discours correcte. En efik, l'ambiguïté apparaît dans les structures de phrases complexes impliquant des propositions modificatrices, des phrases clivées et de multiples sujets et objets enchâssés. Ayant reconnu les schémas pertinents, l'annotation exigeait souvent d'identifier la présence de caractéristiques similaires dans chaque phrase successive et d'annoter en conséquence. Les annotateurs ici se sont appuyés sur des lignes directrices partagées pour assurer la cohérence et un schéma d'annotation uniforme à travers le corpus.

## 3.3.3 Défis spécifiques à la langue et relations SUD

Au-delà des défis partagés, chaque langue présente des difficultés uniques qui impactent le processus d'annotation. En outre, plusieurs relations SUD se révèlent difficiles à appliquer de manière cohérente entre les langues, en particulier dans les contextes impliquant une syntaxe complexe ou une morphologie riche.

Certains des problèmes peuvent être décrits comme suit. La sélection de la tête (ou de la racine) dans une langue comme le Yorùbá n'est pas toujours facile, car la langue emploie plusieurs auxiliaires (par exemple, les marqueurs aspectuels ti et ǹ, ou les marqueurs futurs yóò). La convention parmi les annotateurs était d'établir une hiérarchie pour les auxiliaires et de sélectionner celui qui précède les autres comme tête légitime. Dans une langue isolante comme le Yorùbá, où la pluralisation n'est pas dérivée par flexion, le marqueur àwọn est ajouté avant un nom pour marquer le pluriel. L'annotation de cette relation syntaxique dans SUD n'était pas simple. Les annotateurs ont décidé d'utiliser la relation "compound:prt" qui semble être étroitement liée à la relation syntaxique trouvée entre les noms et le marqueur pluriel. De plus, des problèmes sont apparus avec la relation udep sous-spécifiée, qui couvre à la fois comp et mod dans les cas où un dépendant ne peut pas être clairement classé comme un argument ou un modificateur, ou être spécifié comme comp ou mod. Certaines langues montrent des constructions copulaires sans verbe copule explicite comme le verbe anglais "to be". Par exemple, en IsiXhosa, l'absence de constructions copulaires a conduit au traitement du prédicat comme tête et du marqueur comme copule.

En résumé, bien que le cadre SUD offre une référence utile pour l'annotation interlingue, son application aux langues africaines riches sur le plan morphologique et sous-dotées nécessite une adaptation minutieuse. Les défis communs incluent le traitement des morphèmes liés, l'ambiguïté omniprésente et les décalages structurels entre les phénomènes linguistiques et les schémas d'annotation formelle. Relever ces défis nécessite une combinaison de flexibilité théorique, d’observation empirique et de pratiques d’annotation collaborative. Les annotateurs doivent adopter une combinaison de procédures de normalisation et d'adaptations spécifiques à la langue des directives SUD. Des cycles d'annotation et de validation itératifs ont été fréquemment utilisés pour affiner les décisions. Dans certains cas, les annotateurs ont explicitement reconnu la nécessité de s'écarter légèrement des directives standard pour mieux refléter la réalité linguistique de la langue.

## 4 Configuration des expériences

## 4.1 Modèles de référence

Stanza Nous utilisons Stanza (Qi et al., 2020), un pipeline d'analyse en dépendances neuronale, comme référence solide sans transformeur. Nous initialisons l'analyseur syntaxique avec des plongements fastText pré-entraînés (Grave et al., 2018) lorsqu'ils sont disponibles. Pour le Runyankore (nyn) et l’Efik (efi), qui ne sont pas couverts par les embeddings pré-entraînés, nous entraînons de nouveaux embeddings à partir de corpus disponibles publiquement en utilisant SALT (Akera et al., 2022) pour nyn et MT560 (Gowda et al., 2021) ainsi que SIB-200 Ibom (Kalejaiye et al., 2025) pour efi.

Encodeurs multilingues Pour les références de transformeur, nous effectuons le réglage fin d'un analyseur syntaxique de dépendance biaffine de bout en bout (Dozat et Manning, 2016) avec des encodeurs pré-entraînés : (1) modèles multilingues généraux mBERT (Devlin et al., 2019) et XLM-RoBERTa Large (Conneau et al., 2020) et (2) modèles centrés sur l'Afrique AfriBERTa-large (Ogueji et al., 2021), AfroXLMR-large (Alabi et al., 2022) et AfroXLMR-large-76L (Adelani et al., 2024). Dans les expériences, chaque treebank est divisé en 70/10/20 pour les partitions train/dev/test. Nous rapportons le score d'attachement non étiqueté (UAS) et le score d'attachement étiqueté (LAS), qui mesurent respectivement l'assignation correcte de tête et la prédiction correcte de tête-plus-étiquette. Tous les modèles basés sur le transformeur sont réglés finement avec HuggingFace Transformers (Wolf et al., 2020), en utilisant une longueur de séquence maximale de 512, une taille de lot de 16, une accumulation de gradient de 2, un taux d'apprentissage de 5 × 10<sup>−5</sup>, et 50 époques sur un seul GPU NVIDIA A100.

## 4.2 Sollicitation des LLM

Nous évaluons les LLM largement utilisés : Gemini-3.1-Pro (Gemini Team, Google DeepMind, 2026), GPT-5.2, GPT-4o (Hurst et al., 2024) et Gemma-3-12B-IT/27B-IT (Team et al., 2025). Tous les modèles sont évalués avec un décodage déterministe en fixant la température à τ = 0. Pour les modèles à poids ouverts, nous utilisons le décodage glouton et fixons le nombre maximal de tokens générés à 2 048. Dans nos expériences, la tâche est formulée comme une génération structurée : étant donné le texte brut de la phrase et les tokens pré-segmentés (identifiant et forme de surface), le modèle prédit le lemme de chaque token, l'étiquette UPOS, la tête syntaxique et la relation de dépendance. Un seul modèle de prompt est utilisé pour tous les modèles et toutes les langues afin d'assurer une comparaison équitable. Le prompt complet et le schéma de sortie sont fournis dans la Figure 7. Nous effectuons des invites zero-shot et few-shot avec K ∈ {0, 1, 5} démonstrations. Les exemples few-shot sont échantillonnés à partir d'un pool réservé comprenant 10 % des données de chaque langue, qui est réservé exclusivement pour les démonstrations et exclu de l'évaluation. Pour les réglages 1-shot et 5-shot, nous utilisons cinq ensembles de démonstration différents échantillonnés avec les graines 13–17 et rapportons la moyenne et l'écart-type entre les exécutions.

En outre, nous avons effectué un réglage fin supervisé à l'aide de gemma-3-12B pour 5 époques en utilisant un taux d'apprentissage de 1 × 10<sup>−5</sup>. Le jeu de données SFT a été obtenu en agrégeant des échantillons d'entraînement des neuf langues AfriSUD. Chaque exemple est formaté comme une paire de prompt–complétion, associant une phrase brute à son annotation CoNLL-U/SUD de référence. Nous utilisons une graine aléatoire fixe (42) pour assigner un modèle d'instruction à chaque phrase d'entraînement. Tous les modèles d'instruction utilisés sont fournis en Annexe 12.

## 4.3 Transfert interlinguistique

Le transfert interlingue dépend de plusieurs facteurs, notamment le choix du modèle, la stratégie de transfert et la sélection d'une langue source appropriée. Les travaux antérieurs sur l'analyse en dépendances interlingue montrent que dans le cadre zero-shot, le choix de la langue source est important, surtout lorsque les langues source et cible sont typologiquement éloignées (Tran et Bisazza, 2019; Agić, 2017). Bien que l'anglais soit couramment utilisé comme source de transfert en raison de la disponibilité des ressources, les preuves issues du transfert syntaxique interlingue indiquent qu'un meilleur transfert peut souvent être obtenu à partir de sources qui sont structurellement plus proches de la langue cible (Duong et al., 2015). En outre, des études sur la syntaxe interlinguale indiquent que la performance du transfert dépend en partie de la relation entre les langues source et cible, y compris de leur similarité typologique et de leur proximité structurelle plus large (Litschko et al., 2020; Fisch et al., 2019).

Nous considérons sept langues sources pour le transfert interlingue syntaxique : l'anglais (eng), le français (fra), l'afrikaans (afr), l'arabe (ara), le roumain (ron), le naija (pcm) et le wolof (wol). Ces langues sources ont été sélectionnées en fonction de la disponibilité de treebanks SUD supervisés et de la diversité typologique, y compris la variation de l'ordre des mots et l'ordre relatif des têtes syntaxiques et de leurs dépendants, qui sont connus pour affecter l'analyse en dépendances interlingue (Scholivet et al., 2019; Liu et al., 2020). Pour le wolof et le naija, nous évaluons en outre les variantes augmentées, notées +wtb et +nsc, respectivement. Dans ces configurations, les données d'entraînement en langue source sont complétées par des banques de données SUD préexistantes de la version SUD :  et . Le roumain est inclus à la lumière de travaux antérieurs montrant que le choix de la langue source peut substantiellement affecter les performances de transfert interlingue en analyse en dépendances (Agić, 2017; Dione et al., 2023).

## 5 Résultats

## 5.1 Résultats de référence

Le tableau 3 montre que les encodeurs basés sur les transformateurs améliorent l'étiquetage morpho-syntaxique, AfroXLMR-large-76L obtenant la meilleure exactitude moyenne macro de 90,6 contre 88,4 pour Stanza. Cependant, pour l'analyse en dépendances, Stanza reste une référence compétitive avec le score UAS moyen le plus élevé de 84,4 et le score LAS moyen le plus élevé de 77,5. Parmi les modèles basés sur des encodeurs, les modèles centrés sur l'Afrique surpassent les encodeurs multilingues généraux dans l'ensemble, AfroXLMR-large-76L atteignant 83,1 UAS et 73,9 LAS tout en obtenant les meilleurs scores LAS pour plusieurs langues, dont le haoussa et le yorùbá.

À travers tous les modèles, LAS est systématiquement inférieur à UAS, indiquant que l'étiquetage des relations reste plus difficile que l'identification des têtes de dépendance. Globalement, les encodeurs centrés sur l'Afrique fournissent les meilleurs résultats basés sur les transformateurs, en particulier pour l'étiquetage morpho-syntaxique, mais Stanza obtient toujours la meilleure performance moyenne en analyse en dépendances, y compris le LAS le plus élevé, reflétant possiblement la stabilité des architectures spécifiques aux analyseurs syntaxiques pour l'étiquetage des relations dans un contexte peu doté.

## 5.2 Résultats du prompting des LLM

Le tableau 4 présente les scores moyens pour UPOS, UAS et LAS dans les neuf langues. Les démonstrations en contexte améliorent systématiquement les performances de tous les modèles et de toutes les métriques, avec les gains les plus importants observés pour LAS. Les gains sont particulièrement nets pour les modèles avec une faible LAS zero-shot, c'est-à-dire que GPT-5.2 passe de 16,5 à 52,5 LAS, tandis que Gemma-3-12B augmente de 2,9 à 33,9. Les gains vont au-delà de LAS, les démonstrations supplémentaires améliorent également l'exactitude de UAS et UPOS à travers les modèles. Les résultats montrent un écart de performance entre les modèles fermés et ouverts. Dans le cadre de 5-shot, Gemini-3.1-Pro obtient les meilleures performances globales, atteignant 86,7 UPOS, 73,0 UAS et 59,2 LAS, suivi par GPT-5.2, tandis que GPT-4o et les modèles open-weight Gemma obtiennent des performances plus faibles, particulièrement sur LAS. D'un modèle à l'autre, l'écart constant UAS–LAS indique que les modèles identifient les têtes syntaxiques de manière plus fiable qu'ils n'attribuent les étiquettes de relation SUD.

Une tendance similaire est observée dans la répartition par langue, Gemini-3.1-Pro atteint la meilleure performance en 5-shot pour toutes les langues, avec le wolof, le nyankore, le swahili et le yoruba parmi les langues les plus performantes, tandis que l'efik et le xhosa restent les plus difficiles. Globalement, l'étiquetage morpho-syntaxique obtient des scores plus élevés que l'analyse en dépendances, tandis que l'étiquetage des relations SUD reste plus difficile. Les résultats détaillés par langue sont fournis dans le Tableau 10 de l'Appendice.

Comparaison entre le few-shot prompting et l'ajustement fin supervisé (SFT) pour l'analyse en dépendances : Bien que les LLMs s'améliorent généralement avec des shots supplémentaires, un écart important persiste entre le few-shot prompting et le SFT. Comparé à un modèle Gemma-3-12B avec 5 shots, le SFT améliore les performances de +14.3 UPOS, +18.7 UAS, +24.1 LAS. Malgré le fait d'être basé sur un modèle beaucoup plus petit, le SFT Gemma-3-12B réduit l'écart avec le modèle Gemini-3.1-Pro avec 5 shots, avec une différence restante de 1.2 points LAS. Nous présentons les résultats complets par langue dans le Tableau 10 de l'Appendice.

## 5.3 Résultats de transfert interlingue

La figure 2 résume le transfert 0-shot avec AfroXLMR-large-76L sur les paires source-cible. pcm+nsc performe le mieux globalement, tandis que ron est le meilleur parmi les sources non africaines. Parmi les cibles, swa est toujours plus facile, tandis que xho et efi restent plus difficiles. Les résultats pour les paramètres utilisant tous les exemples sont inclus à l'annexe D. La figure 4 ventile les résultats par relation, et l'annexe D.1 montre les confusions de relation et les effets typologiques dans la figure 6 et le tableau 9 respectivement.

p08-01.png

Tableau 3 : Performance d'étiquetage UPOS et d'analyse en dépendances sur AfriSUD. Les scores sont moyennés sur cinq exécutions ; Avg indique la moyenne macro à travers les langues avec l'écart-type moyen par langue. Le texte en gras indique le meilleur résultat pour chaque langue et chaque métrique.

p08-02.png

Figure 2 : Performance de transfert interlingue zero-shot d'AfroXLMR-large-76L sur AfriSUD. Les lignes désignent la langue source utilisée pour le transfert et les colonnes désignent la langue cible.

p08-03.png

Figure 3 : Répartition des erreurs pour Gemini-3.1 Pro (0-shot) sur quatre relations distinctives de SUD. Les barres séparent les prédictions entièrement correctes, les erreurs d'étiquette uniquement et les erreurs de tête-plus-étiquette.

## 6 Analyse

Où les modèles échouent-ils? Bien que Gemini-3.1 Pro obtienne les meilleures notes globales de prompting, les métriques agrégées ne montrent pas quelles constructions restent difficiles. Pour mieux caractériser ces erreurs, nous avons agrégé ses prédictions 0-shot à travers les neuf langues africaines d'AfriSUD et analysé quatre relations distinctives de SUD : les constructions à verbe sériel (comp:svc), les constructions possessives (comp:poss), les dépendances sous-spécifiées (udep), et les auxiliaires de Temps-Aspect-Mode (TAM) (comp:aux). Ces quatre relations sont également les plus inégalement réparties dans la collection (Tableau 7) : comp:poss atteint 63,0 arcs par 1K tokens en Kinyarwanda et moins de 4 ailleurs, et comp:svc est concentré en Kinyarwanda, Runyankore et Efik, donc un modèle est peu susceptible de les récupérer par généralisation interlingue. La figure 3 révèle un décalage clair entre la tête et l'étiquette ; Gemini obtient 0 % de LAS pour comp:svc et comp:poss, mais prédit la tête correcte (UAS) dans 46 % et 65 % des cas respectivement. Pour l’udep, les scores LAS restent faibles malgré les 49% d’UAS de la tête. Le modèle ne produit pas comp:svc ou comp:poss dans ces cas, mais assigne plutôt des étiquettes plus larges telles que mod et comp:obj. mod représente 45% des erreurs comp:svc et 14% des erreurs comp:poss, tandis que comp:obj représente respectivement 23% et 42%. D'autre part, les erreurs comp:aux sont plus structurelles, l'exactitude de la tête chute à 39 %, et les chaînes TAM multi-tokens sont souvent aplaties. Par exemple, les chaînes auxiliaires de Naija telles que don . . . dey . . . fit . . . go sont prédites comme des attaches plates comp:obj plutôt que des dépendances comp:aux en cascade. Les constructions Yoruba impliquant le marqueur de focus ni montrent un schéma similaire : le modèle promeut le verbe principal en racine plutôt que de l'attacher à ni en tant que comp:aux. Ces erreurs indiquent une difficulté avec les constructions TAM au-delà de la seule sélection d'étiquettes SUD. Le prompting few-shot réduit certaines erreurs d'étiquetage : l'exactitude LAS de comp:poss passe de 0 % à 6,8 % avec un exemple et 7,5 % avec cinq, tandis que udep s'améliore de 4,0 % à 11,3 % et 18,2 %. Cependant, les relations structurellement complexes telles que comp:aux restent plus difficiles.

p09-01.png

Tableau 4 : Exactitude moyenne POS, UAS et LAS pour les langues de l'AfriSUD. Les scores sont des pourcentages moyens sur cinq exécutions, le meilleur résultat pour chaque métrique est indiqué en gras.

Un écart similaire apparaît dans le transfert interlingual. L'écart UAS–LAS observé avec la sollicitation de LLM apparaît également dans le transfert interlingue supervisé Figure 4. Les relations telles que root, subj et comp:obj montrent des UAS et des LAS comparables, alors que plusieurs relations spécifiques aux SUD présentent un écart beaucoup plus grand. Par exemple, comp:poss et compound:prt dépassent 70% UAS mais obtiennent 0% LAS, avec un comportement similaire pour comp:svc et compound. Cela suggère que la principale difficulté est de transférer les étiquettes de relation plutôt que d'identifier les têtes.

p09-02.png

Figure 4 : Exactitude UAS versus LAS d'AfroXLMR-large-76L pour chaque relation SUD à travers des paires source→cible interlingues à 0-shot. La taille des points indique le nombre de tokens de référence, les relations loin en dessous de la diagonale montrent un grand écart UAS - LAS, indiquant que l'attachement correct est souvent identifié mais que la relation de dépendance est mal étiquetée.

## 7 Conclusion

Nous avons introduit AfriSUD, une ressource SUD coordonnée pour neuf langues africaines, et fournissons des analyseurs syntaxiques de référence utilisant Stanza et des modèles de langage multilingues pré-entraînés réglés finement. Les résultats montrent que les analyseurs syntaxiques supervisés restent performants : Stanza obtient la meilleure LAS globale, tandis que les PLM centrés sur l'Afrique comme AfroXLMR sont compétitifs avec les encodeurs multilingues généraux. Les LLM s'améliorent avec des exemples en contexte, mais leur performance reste inférieure à celle des analyseurs syntaxiques supervisés, en particulier sur la LAS. L'écart persistant UAS–LAS montre que les LLMs récupèrent les têtes syntaxiques plus fiablement que les étiquettes de relations SUD. Dans l'ensemble, AfriSUD fournit une base pour une évaluation et une modélisation syntaxique plus ancrées linguistiquement des langues africaines. Les travaux futurs devraient augmenter la couverture de l'annotation, élargir l'ensemble des langues, constructions et modèles évalués, et étendre l'annotation double indépendante à toutes les langues AfriSUD.

## Limites

Notre travail illustre certains des défis importants de la tâche d'annotation, et les données couvrent un nombre limité d'exemples pour certaines relations de dépendance. Les lignes directrices d'annotation doivent être affinées, en particulier à la lumière de certaines relations sous-spécifiées. Nos expériences avec les LLM sont limitées à des modèles et des paramètres de prompting sélectionnés ; les modèles fermés peuvent changer avec le temps, rendant la reproductibilité exacte difficile. Enfin, l'analyse des erreurs se concentre sur des relations particulières à SUD et le modèle de prompting le plus performant.

## Déclaration d'éthique ou impact plus large

Notre travail vise à soutenir la recherche en TAL syntaxique pour les langues africaines grâce aux nouvelles banques d'arbres AfriSUD. La plupart des données proviennent de sources accessibles au public, à l'exception des données Efik qui proviennent d'une source fermée et sont donc exclues de la publication. Nous n'anticipons pas de risques significatifs pour la vie privée, puisque les matériaux publiés sont basés sur des textes publics. Les LLMs évalués sont utilisés uniquement à des fins de recherche, et les ressources que nous publions visent à soutenir la recherche en TAL reproductible et inclusive.

## Utilisation d’assistants d’IA

Nous avons utilisé Claude Code (Anthropic) pour le débogage et le développement de parties de la base de code expérimentale. Toutes les affirmations scientifiques, la conception expérimentale, les résultats et les conclusions ont été produits et vérifiés par les auteurs.

## Remerciements

Ce travail a été soutenu par le Princeton Language and Intelligence (PLI) Seed Grant Program. Les auteurs remercient le Princeton Center for Digital Humanities pour son soutien dans la préparation de la demande de subvention, et le Princeton Laboratory for Artificial Intelligence pour la mise à disposition des ressources de calcul. Nous remercions également la Masakhane Research Foundation pour la gestion des paiements aux annotateurs basés dans différentes parties du monde. Nous sommes reconnaissants envers Joakim Nivre et Dan Zeman pour avoir dirigé la session initiale de type atelier sur les relations de dépendance, ce qui a aidé à lancer le processus de formation à l'annotation et envers Khensa Amani Daoudi pour son soutien étendu dans la résolution des problèmes avec l'outil d'annotation. Happy Buzaaba est soutenu par le Program in African Studies et l'Africa World Initiative à Princeton. David Adelani reconnaît le soutien du Conseil de recherches en sciences naturelles et en génie (CRSNG) du Canada, d'IVADO et du Fonds d'excellence en recherche Apogée Canada, et en partie du programme AI2050 chez Schmidt Sciences.

## Notes

1 https://huggingface.co/datasets/Lugha-Models/AfriSUD

2 https://arborator.grew.fr

3 Chaque annoteur a été payé 750 $US.

4 Il convient de noter que SUD repose sur des critères distributionnels et traite les mots fonctionnels comme des têtes, contrairement à UD. Par exemple, les adpositions (ADP) sont des têtes de syntagmes adpositionnels, les auxiliaires (AUX) sont des têtes de formes verbales complexes, et les conjonctions de subordination (SCONJ) sont des têtes de propositions subordonnées.

5 https://developers.openai.com/api/docs/models/gpt-5.2

6 https://surfacesyntacticud.org/data/

p14-01.png

Tableau 5 : État de publication d'AfriSUD. Licence et état de publication publique pour chaque banque d'arbres, voir Tableau 1 pour la source du corpus. L'Efik est exclu de la publication publique en raison de restrictions de source fermée.

## Références

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric NLP for African languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814–3841, Dublin, Ireland. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, and 42 others. 2021a. MasakhaNER: Named entity recognition for African languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, and 26 others. 2022a. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba O. Alabi, Yanke Mao, Haonan Gao, and En-Shiun Annie Lee. 2024. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O. Alabi, Shamsuddeen H. Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, and 26 others. 2022b. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

David Ifeoluwa Adelani, Dana Ruiter, Jesujoba O. Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Esther Awokoya, and Cristina España-Bonet. 2021b. The effect of domain and diacritics in Yoruba–English neural machine translation. In Proceedings of Machine Translation Summit XVIII: Research Track, pages 61–75, Virtual. Association for Machine Translation in the Americas.

Željko Agić. 2017. Cross-lingual parser selection for low-resource languages. In Proceedings of the NoDaLiDa 2017 Workshop on Universal Dependencies (UDW 2017), pages 1–10, Gothenburg, Sweden. Association for Computational Linguistics.

Benjamin Akera, Jonathan Mukiibi, Lydia Sanyu Naggayi, Claire Babirye, Isaac Owomugisha, Solomon Nsumba, Joyce Nakatumba-Nabende, Engineer Bainomugisha, Ernest Mwebaze, and John Quinn. 2022. Machine translation for african languages: Community creation of datasets and models in uganda. In 3rd Workshop on African Natural Language Processing.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Jesujoba Oluwadara Alabi, Michael A. Hedderich, David Ifeoluwa Adelani, and Dietrich Klakow. 2025. Charting the landscape of African NLP: Mapping progress and shaping the road ahead. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27807–27841, Suzhou, China. Association for Computational Linguistics.

Ekaterina Aplonova and Francis M. Tyers. 2017. Towards a dependency-annotated treebank for Bambara.

In Proceedings of the 16th International Workshop on Treebanks and Linguistic Theories, pages 138–145, Prague, Czech Republic.

Cheikh Anta Babou and Michele Loporcaro. 2016. Noun classes and grammatical gender in wolof. Journal of African Languages and Linguistics, 37(1):1–57.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025. Lugha-llama: Adapting large language models for african languages. ArXiv, abs/2504.06536.

Bernard Caron, Marine Courtin, Kim Gerdes, and Sylvain Kahane. 2019. A surface-syntactic ud treebank for naija. In Proceedings of the 18th International Workshop on Treebanks and Linguistic Theories (TLT, SyntaxFest 2019), pages 13–24.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Cheikh M Bamba Dione. 2019. Developing universal dependencies for wolof. In Proceedings of the Third Workshop on Universal Dependencies (UDW, SyntaxFest 2019), pages 12–23.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, and 25 others. 2023. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900, Toronto, Canada. Association for Computational Linguistics.

Timothy Dozat and Christopher D. Manning. 2016. Deep biaffine attention for neural dependency parsing. ArXiv, abs/1611.01734.

Sufeng Duan, Hai Zhao, and Dongdong Zhang. 2023. Syntax-aware data augmentation for neural machine translation. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 31:2988–2999.

Long Duong, Trevor Cohn, Steven Bird, and Paul Cook. 2015. Cross-lingual transfer for unsupervised dependency parsing without parallel data. In Proceedings of the Nineteenth Conference on Computational Natural Language Learning, pages 113–122, Beijing, China. Association for Computational Linguistics.

Hao Fei, Meishan Zhang, Min Zhang, and Tat-Seng Chua. 2023. Constructing code-mixed Universal Dependency forest for unbiased cross-lingual relation extraction. In Findings of the Association for Computational Linguistics: ACL 2023, pages 9395–9408, Toronto, Canada. Association for Computational Linguistics.

Adam Fisch, Jiang Guo, and Regina Barzilay. 2019. Working hard or hardly working: Challenges of integrating typology into neural dependency parsers. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 5714–5720, Hong Kong, China. Association for Computational Linguistics.

Gemini Team, Google DeepMind. 2026. Gemini 3.1 pro: Technical report and model card. Technical report, Google DeepMind. Accessed: 2026-05-16.

Kim Gerdes, Bruno Guillaume, Sylvain Kahane, and Guy Perrier. 2018. SUD or surface-syntactic Universal Dependencies: An annotation scheme near-isomorphic to UD. In Proceedings of the Second Workshop on Universal Dependencies (UDW 2018), pages 66–74, Brussels, Belgium. Association for Computational Linguistics.

Kim Gerdes, Bruno Guillaume, Sylvain Kahane, and Guy Perrier. 2021. Starting a new treebank? go sud! In Proceedings of the sixth international conference on dependency linguistics (depling, syntaxfest 2021), pages 35–46.

Thamme Gowda, Zhao Zhang, Chris Mattmann, and Jonathan May. 2021. Many-to-English machine translation tools, data, and pretrained models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing: System Demonstrations, pages 306–316, Online. Association for Computational Linguistics.

Edouard Grave, Piotr Bojanowski, Prakhar Gupta, Armand Joulin, and Tomas Mikolov. 2018. Learning word vectors for 157 languages. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Gaël Guibon, Marine Courtin, Kim Gerdes, and Bruno Guillaume. 2020. When collaborative treebank curation meets graph grammars. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 5291–5300, Marseille, France. European Language Resources Association.

Kirian Guiller. 2020. Analyse syntaxique automatique du pidgin-créole du nigeria à l'aide d'un transformer (BERT) : Méthodes et résultats. Master's thesis, Sorbonne Nouvelle.

OpenAI Aaron Hurst, Adam Lerer, Adam P. Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, Aleksander Mkadry, Alex Baker-Whitcomb, Alex Beutel, Alex Borzunov, Alex Carney, Alex Chow, Alexander Kirillov, Alex Nichol, Alex Paino, and 397 others. 2024. GPT-4o System Card.

Olájídé Ishola and Daniel Zeman. 2020. Yorùbá dependency treebank (YTB). In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 5178–5186, Marseille, France. European Language Resources Association.

Devvrat Joshi and Islem Rekik. 2025. Dependency parsing-based syntactic enhancement of relation extraction in scientific texts. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 24888–24897, Suzhou, China. Association for Computational Linguistics.

Sylvain Kahane, Martine Vanhove, Rayan Ziane, and Bruno Guillaume. 2021. A morph-based and a word-based treebank for beja. In Proceedings of the 20th International Workshop on Treebanks and Linguistic Theories (TLT, SyntaxFest), pages 48–60.

Oluwadara Kalejaiye, Luel Hagos Beyene, David Ifeoluwa Adelani, Mmekut-mfon Gabriel Edet, Aniefon Daniel Akpan, Eno-Abasi Urua, and Anietie Andy. 2025. Ibom NLP: A step toward inclusive natural language processing for Nigeria's minority languages. In Proceedings of the 14th International Joint Conference on Natural Language Processing and the 4th Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics, pages 372–382, Mumbai, India. The Asian Federation of Natural Language Processing and The Association for Computational Linguistics.

Francis Katamba and 1 others. 2003. Bantu nominal morphology. The bantu languages, 103:120.

Lei Li, Kai Fan, Ling Yang, Hongjian Li, and Chun Yuan. 2023. Neural machine translation with dynamic graph convolutional decoder. ArXiv, abs/2305.17698.

Robert Litschko, Ivan Vulić, Željko Agić, and Goran Glavaš. 2020. Towards instance-level parser selection for cross-lingual transfer of dependency parsers. In Proceedings of the 28th International Conference on Computational Linguistics, pages 3886–3898, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Lu Liu, Yi Zhou, Jianhan Xu, Xiaoqing Zheng, Kai-Wei Chang, and Xuanjing Huang. 2020. Cross-lingual dependency parsing by POS-guided word reordering. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2938–2948, Online. Association for Computational Linguistics.

Joakim Nivre, Marie-Catherine de Marneffe, Filip Ginter, Yoav Goldberg, Jan Hajič, Christopher D. Manning, Ryan McDonald, Slav Petrov, Sampo Pyysalo, Natalia Silveira, Reut Tsarfaty, and Daniel Zeman. 2016. Universal Dependencies v1: A multilingual treebank collection. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 1659–1666, Portorož, Slovenia. European Language Resources Association (ELRA).

Joakim Nivre, Marie-Catherine de Marneffe, Filip Ginter, Jan Hajič, Christopher D. Manning, Sampo Pyysalo, Sebastian Schuster, Francis Tyers, and Daniel Zeman. 2020. Universal Dependencies v2: An evergrowing multilingual treebank collection. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4034–4043, Marseille, France. European Language Resources Association.

Derek Nurse and Gérard Philippson. 2003. Towards a historical classification of the bantu languages. The Bantu Languages, pages 164–181.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Slav Petrov, Dipanjan Das, and Ryan McDonald. 2012. A universal part-of-speech tagset. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC'12), pages 2089–2096, Istanbul, Turkey. European Language Resources Association (ELRA).

Peng Qi, Yuhao Zhang, Yuhui Zhang, Jason Bolton, and Christopher D. Manning. 2020. Stanza: A python natural language processing toolkit for many human languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations, pages 101–108, Online. Association for Computational Linguistics.

Paulette Roulon-Doko, Sylvain Kahane, and Bruno Guillaume. 2025. A morpheme-based treebank for gbaya, an ubanguian language of central africa. In Proceedings of the Eighth International Conference on Dependency Linguistics (Depling, SyntaxFest), pages 93–102.

Manon Scholivet, Franck Dary, Alexis Nasr, Benoit Favre, and Carlos Ramisch. 2019. Typological features for multilingual delexicalised dependency parsing. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 3919–3930, Minneapolis, Minnesota. Association for Computational Linguistics.

Binyam Ephrem Seyoum, Yusuke Miyao, and Baye Yimam Mekonnen. 2018. Universal Dependencies for Amharic. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, Louis Rouillard, Thomas Mesnard, Geoffrey Cideron, Jean bastien Grill, Sabela Ramos, Edouard Yvinec, Michelle Casbon, Etienne Pot, Ivo Penchev, and 197 others. 2025. Gemma 3 technical report. Preprint, arXiv:2503.19786.

Ke Tran and Arianna Bisazza. 2019. Zero-shot dependency parsing with pre-trained multilingual sentence representations. In Proceedings of the 2nd Workshop on Deep Learning Approaches for Low-Resource NLP (DeepLo 2019), pages 281–288, Hong Kong, China. Association for Computational Linguistics.

Kira Tulchynska, Sylvanus Job, and Alena Witzlack-Makarevich. 2025. Universal Dependencies treebank for Khoekhoe (KDT). In Proceedings of the Eighth Workshop on Universal Dependencies (UDW, SyntaxFest 2025), pages 119–128, Ljubljana, Slovenia. Association for Computational Linguistics.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, and 3 others. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38–45, Online. Association for Computational Linguistics.

Hao Yu, Jesujoba Oluwadara Alabi, Andiswa Bukula, Jian Yun Zhuang, En-Shiun Annie Lee, Tadesse Kebede Guge, Israel Abebe Azime, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, and 2 others. 2025. INJONGO: A multicultural intent detection and slot-filling dataset for 16 African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 9429–9452, Vienna, Austria. Association for Computational Linguistics.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. AfriqueLLM: How data mixing and model architecture impact continued pre-training for African languages. In Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5909–5928, San Diego, California, United States. Association for Computational Linguistics.

## 8 Annexe

## A Informations sur la publication et l'octroi de licences des banques d'arbres AfriSUD

Le tableau 5 résume les informations de publication et de licence pour les banques d'arbres AfriSUD. Toutes les banques d'arbres, à l'exception de celle de l'Efik, sont disponibles publiquement avec les guides d'annotation et le code du banc d'essai. Efik est inclus dans nos expériences mais ne peut pas être redistribué en raison de restrictions sur ses données sources. Les chercheurs peuvent contacter les auteurs pour un accès à des fins de recherche non commerciale.

## B Exemple d'annotation CoNLL-U SUD

Le tableau 6 montre le format CoNLL-U de la phrase annotée en wolof. Les comptes de tokens dans le tableau 1 incluent uniquement les tokens syntaxiques réguliers CoNLL-U, c'est-à-dire les lignes avec des identifiants entiers dans le tableau 6 de l'annexe. Les lignes multimots, les nœuds vides, les commentaires et les lignes vides sont exclus. Ainsi, les comptes reflètent les jetons décomposés utilisés pour l'annotation de dépendance plutôt que les formes de surface non décomposées.

## C Structure de dépendance et distributions de relations

Plusieurs sources de variation non capturées par la taille du corpus sont mises en évidence dans le Tableau 7, l'IsiXhosa compte 69 étiquettes de relation sur 7,9K tokens, comparé à 29 sur 19,4K tokens en wolof et 51 sur 33,3K tokens en kinyarwanda. Plus important encore, 46 étiquettes IsiXhosa et 38 étiquettes Naija apparaissent au maximum dix fois, alors que seulement 9 étiquettes Wolof entrent dans cette gamme. Cette longue traîne d'étiquettes peu fréquentes peut rendre la prédiction de relations plus difficile, en particulier pour l'IsiXhosa et l'Efik, qui présentent les LAS les plus faibles parmi les modèles du Tableau 3.

La proportion d'arcs non projectifs varie de 0,01 % en haoussa à 3,63 % en isiXhosa. L'isiXhosa possède également la longueur moyenne de dépendance la plus élevée (3,36 tokens) et la plus forte proportion d'arcs longs, avec 16,0 % s'étendant sur au moins sept tokens. En revanche, le Kinyarwanda a les arbres les plus profonds (12.9), mais des dépendances relativement courtes (2.11 jetons) et presque pas de non-projectivité. Ces différences montrent que la profondeur et la longueur de dépendance des arbres capturent des aspects distincts de la complexité structurelle.

Suite aux différences structurelles ci-dessus, les relations SUD sélectionnées montrent également de fortes tendances spécifiques à la langue. Les relations de verbes sériels apparaissent à 64,6 arcs pour 1 000 tokens en Kinyarwanda mais seulement 0,2 en Wolof. De même, comp:poss apparaît à 63,0 en kinyarwanda et en dessous de 4,0 ailleurs, tandis que comp:cleft atteint 108,9 en isiXhosa et reste en dessous de 3,5 dans les autres banques d'arbres, conformément aux constructions sans copule discutées dans §3.3.3. Certaines variations reflètent également les conventions d'annotation. Par exemple, en swahili, udep apparaît à 186,9 pour 1 000 tokens, alors qu'il n'apparaît pas en Yorùbá, et la détermination est représentée avec mod et udep plutôt que det. Un analyseur syntaxique transféré peut donc retrouver les têtes correctes en swahili tout en recevant une LAS plus faible parce que ses étiquettes de relation ne correspondent pas au schéma d'annotation cible.

## D Transfert interlingue à travers toutes les paires source–cible

Le tableau 8 étend les résultats 0-shot de la figure 2 avec le transfert 1- et 5-shot pour AfroXLMR-large-76L sur toutes les paires source-cible. pcm+nsc obtient la moyenne UAS la plus élevée à tous les niveaux d'exemples (63.3/65.4/70.8 UAS à 0/1/5-shot), tandis que les exemples few-shot améliorent les paires typologiquement distantes, par exemple le LAS passe de 26.8 à 0-shot à 60.4 à 5-shot pour la paire wol→nyn. swa reste la langue cible la plus facile et efi la plus difficile dans toutes les configurations. La figure 5 montre la moyenne UAS et LAS correspondante par langue source à travers les configurations d'exemples.

p15-01.png

Tableau 6: Annotation CoNLL-U/SUD pour la phrase wolof "Askan wi dañoo war a sàkku ñu woo Karaa bala ñoo diig" ('Les gens doivent exiger que Karaa soit appelé avant que l'équipe ne s'effondre.') Les couleurs des balises UPOS sont cohérentes avec les visualisations de l'arbre de dépendance tout au long de l'article.

## D.1 Confusions de relations et effets typologiques

Les erreurs d'étiquetage interlingues sont concentrées dans un petit ensemble de relations plutôt que d'être uniformément réparties. Comme le montre la Figure 6, comp:aux et comp:svc sont fréquemment prédits comme comp:obj (29 % et 53 %, respectivement), tandis que compound est souvent confondu avec mod (32 %).

Le tableau 9 montre que les sources de langues africaines aident certaines relations mais pas d'autres. Ils améliorent comp:aux (+9,7) et comp:obj (+5,5), mais réduisent considérablement l'exactitude sur udep (−20,6), dont la fréquence est plus étroitement liée aux conventions d'annotation de la langue cible.

## E score POS, UAS et LAS pour LLMS dans toutes les langues

Le tableau 10 présente la répartition complète par langue. Gemini-3.1-Pro se comporte mieux à chaque nombre d'exemples et dans presque toutes les langues. Malgré sa taille bien plus petite, le Gemma-3-12B finement ajusté atteint les meilleures UAS et LAS dans quatre des neuf langues (efi, hau, kin, xho).

## F étiquettes POS et relations de dépendance

Le tableau 11 montre les étiquettes des parties du discours et les relations de dépendance utilisées dans l'annotation.

## G Protocole d'évaluation LLM

Nous formulons l'annotation SUD (Surface-Syntactic Universal Dependencies) comme une tâche de génération JSON contrainte. Étant donné une phrase en langue cible et sa liste de tokens de référence (identifiant de token et forme de surface uniquement), le modèle produit un seul objet JSON contenant LEMMA, UPOS, HEAD et DEPREL pour chaque token. Aucune traduction en anglais ni glose interlinéaire n'est fournie. La figure 7 montre les invites exactes utilisées pour l'analyse syntaxique par LLM.

p16-01.png

Tableau 7 : Profil structurel des treebanks AfriSUD. Le panneau supérieur résume les inventaires de relations et les statistiques de structure de dépendance, le panneau inférieur rapporte les fréquences sélectionnées des relations SUD mesurées en arcs de dépendance par 1 000 tokens. |R| : étiquettes de dépendance distinctes, R<sub>≤10</sub> : étiquettes apparaissant au plus 10 fois, Dep : profondeur moyenne de l'arbre, MDL : longueur moyenne de dépendance, % ≥ 7 : pourcentage d'arcs couvrant au moins sept tokens, %NP<sub>arcs</sub> et %NP<sub>trees</sub> : arcs et arbres non projectifs. Les en-têtes de colonne dans le panneau inférieur abrègent les étiquettes de relations SUD correspondantes : aux (comp:aux), poss (comp:poss), cleft (comp:cleft), udep, det, et pred (comp:pred). La colonne svc combine comp:svc et compound:svc, reflétant les différences de choix d'annotation entre les équipes linguistiques.

p17-01.png

Tableau 8 : UAS et LAS pour le transfert interlingue sur toutes les paires source–langue cible en utilisant le modèle de base. Les scores sont des pourcentages. Avg indique la moyenne macro sur les langues avec l'écart-type moyen par langue. Le texte en gras indique le meilleur résultat par métrique et langue cible.

p18-01.png

Figure 5 : Transfert interlingue selon les configurations de few-shot. Moyenne des UAS et LAS d'AfroXLMR-large-76L dans les langues sources en transfert 0-, 1- et 5-shot.

p18-02.png

Figure 6 : Matrice de confusion des relations, transfert interlingue 0-shot, normalisée par ligne.

p18-03.png

Tableau 9 : LAS par relation, transfert à partir de sources africaines vs. non africaines, 0-shot AfroXLMR-large-76L. ∆ = Africain − non africain.

p19-01.png

Tableau 10 : Performance de l'étiquetage POS et de l'analyse en dépendances en few-shot des LLM à travers les langues de l'AfriSUD. L'exactitude de l'étiquetage POS, l'UAS et le LAS sont rapportés pour les modèles utilisés avec des invites (0/1/5-shot) et un modèle ajusté finement de manière supervisée (FT). Chaque cellule issue d'une invite est la moyenne sur 5 exécutions, les résultats FT sont la moyenne sur 5 modèles d'invite. Le texte en gras indique le meilleur résultat par langue et par métrique.

p20-01.png

Tableau 11 : Étiquettes d'annotation utilisées dans AfriSUD, y compris les balises UPOS et les relations de dépendance SUD.

System Prompt

You are an expert linguist producing Surface-Syntactic Universal Dependencies (SUD) annotations. Return strict JSON only. Do not use markdown. Do not add extra text.

p21-01.png

Figure 7 : Modèle de requête utilisé pour l'annotation SUD basée sur LLM.

p22-01.png

Tableau 12 : Modèles d'instructions utilisés pour l'entraînement SFT. Tous les modèles demandent une sortie CoNLL-U au niveau des jetons sans métadonnée.
