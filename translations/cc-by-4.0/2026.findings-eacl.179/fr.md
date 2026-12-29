> Machine translation (fr) of "AfriMMT-EA: Multi-domain Machine Translation for Low-Resource East African Languages" by Naome A Etori, Kelechi Ezema, Nathaniel Romney Robinson, Davis David, Alfred Malengo Kondoro, Elisha Ondieki Makori, Michael Samwel Mollel, Maria Gini, https://aclanthology.org/2026.findings-eacl.179/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriMMT-EA: Traduction automatique multi-domaines pour les langues d'Afrique de l'Est à faibles ressources

Naome A Etori, Kelechi Ezema, Nathaniel Romney Robinson, Davis David, Alfred Malengo Kondoro, Elisha Ondieki Makori, Michael Samwel Mollel, Maria Gini

**Affiliations**  
Naome A. Etori1∗†, Kelechi Ezema2, Nathaniel R. Robinson3, Davis David4,  
Alfred Malengo Kondoro5, Elisha Ondieki Makori6, Michael S. Mollel7∗, Maria L. Gini1†  
1University of Minnesota – Twin Cities, USA; 2University of Colorado Boulder, USA;  
3Johns Hopkins University, USA; 4Black Swan, Tanzania; 5Hanyang University, South Korea;  
6University of Nairobi, Kenya; 7Sartify Company Limited, Tanzania  


## Résumé

Malgré les performances impressionnantes et la couverture linguistique étendue des systèmes de traduction automatique multilingue (MMT) récents, la plupart des langues africaines, et en particulier celles d'Afrique de l'Est, restent gravement sous-représentées dans les bancs d'essai, les corpus et les modèles de traitement automatique des langues (TAL) de pointe (SOTA). Avec plus de 2 000 langues parlées à travers l'Afrique, les ressources actuelles de TA ne ciblent qu'une petite fraction, laissant de nombreuses langues mal desservies. Afin de combler cette lacune, nous présentons AfriMMT-EA, le premier ensemble de données de TA multilingue à grande échelle couvrant 53 langues d’Afrique de l’Est dans divers domaines. Nous élargissons la couverture des langues peu dotées en fournissant des données parallèles de haute qualité pour de nombreuses langues sans présence numérique antérieure, y compris 23 nouvelles paires de langues kenyanes et tanzaniennes. Nous ajustons Gemma-3-270M et Gemma-3-1B pour créer nos modèles adaptés régionalement Safari-270M et Safari-1B, en observant des améliorations constantes de la qualité de traduction par rapport aux lignes de base standard, le modèle 1B surpassant constamment la variante 270M dans la plupart des langues. Nous publions le jeu de données, les modèles entraînés et les outils pour réduire les obstacles pour les chercheurs et les communautés, en soutenant une recherche en TA plus inclusive, robuste et culturellement ancrée. Tous les artefacts sont disponibles publiquement à¹

## 1 Introduction

La poursuite de l'élimination des barrières linguistiques mondiales a placé la traduction automatique (TA) à l'avant-garde de la recherche en TALN. Les récents progrès en TA multilingue ont été stimulés par des grands modèles de langage tels que GPT-4 (Hurst et al., 2024; Achiam et al., 2023; OpenAI, 2023), o1 (Jaech et al., 2024) LLaMA (Touvron et al., 2023; Dubey et al., 2024), Mistral (Chaplot, 2023), Qwen3 (Yang et al., 2025), Gemma (Team et al., 2025), BLOOM (Le Scao et al., 2023), et l'expansion de corpus multilingues pour les langues peu dotées (LRLs) (Adelani et al., 2022b; Etori et al., 2025). Ces modèles démontrent de fortes capacités interlingues et sont désormais largement adaptés pour les tâches de traduction (Guo et al., 2024; Li et al., 2024). Cependant, les bénéfices de ces avancées restent inégalement répartis (Emezue et Dossou, 2022a; Orife et al., 2020a; Adebara et al., 2023). Malgré l'intérêt croissant pour la TA des langues africaines, la plupart des systèmes existants privilégient encore les langues bien dotées (Costa-Jussà et al., 2022), offrant un soutien limité aux langues d'Afrique de l'Est (Akera et al., 2022a; Martinus and Abbott, 2019). Voir le tableau 1.

p01-01.png

Figure 1 : Safari : TA multilingue pour 53 langues d'Afrique de l'Est ajustée sur AfriMMT-EA²

Au cours de la dernière décennie, la recherche sur la TA africaine a progressé grâce à de nouveaux modèles (Elmadany et al., 2024a; Costa-Jussà et al., 2022; Üstün et al., 2024; Conneau, 2019; Adelani et al., 2021; Tonja et al., 2024a; Buzaaba et al., 2025), des bancs d'essai (Adelani et al., 2022b; Goyal et al., 2022; Reid et al., 2021a), et des cadres d'évaluation tels que AfriCOMET (Wang et al., 2024). À ce jour, l'Afrique de l'Est continue d'avoir une couverture linguistique limitée, et les bancs d'essai panafricains existants renforcent cette lacune en s'appuyant sur un sous-ensemble de langues couramment utilisées, laissant de nombreuses autres, comme les dialectes de Tanzanie, entièrement ignorées.

Des recherches récentes ont exploré l'approche de modèle axé sur les régions comme une alternative à la couverture multilingue mondiale. SEA-LION (Ng et al., 2025), SeaLLM (Nguyen et al., 2023), Sailor (Dou et al., 2024) démontrent l'efficacité de tels modèles pour les langues d'Asie du Sud-Est (SEA) en étendant les modèles ouverts multilingues LLaMA (Touvron et al., 2023) et Qwen (Bai et al., 2023). En Afrique, InkubaLM (Tonja et al., 2024a) et Sunflower (Akera et al., 2025) étendent cette approche, démontrant le potentiel de la modélisation localisée.

p02-01.png

Tableau 1 : Comparaison de la couverture de l'Afrique de l'Est dans les jeux de données et les modèles TA existants.

Pour combler cette lacune, nous adoptons une approche de modélisation localisée axée sur la région pour les langues africaines d'Afrique de l'Est; nous introduisons AfriMMT-EA, un banc d'essai de traduction automatique multilingue à grande échelle, multi-domaines couvrant 53 langues au Kenya, en Ouganda, en Tanzanie, au Rwanda et en Éthiopie. Nous réglons finement Gemma-3-(270M et 1B) (Team, 2025a) sur les 714 490 paires de traduction dans 66 directions de traduction (43M+ tokens). Nos modèles atteignent des performances SOTA par rapport au modèle de base. Nous évaluons nos modèles par rapport au Open LLM Leaderboard³ Nous résumons la contribution de notre article comme suit :

Nous introduisons AfriMMT-EA, le premier jeu de données axé sur la région, multi-domaines de TA à grande échelle pour l'Afrique de l'Est. Couvrant 53 langues locales sélectionnées à partir de diverses sources et partiellement traduites par des locuteurs natifs. Répartition détaillée de nos contributions en termes de nombre de jetons, de paires de traductions et de couverture de domaine, dans le tableau 9

Nous élargissons la couverture linguistique de la recherche en TA en introduisant 11 langues locales kenyanes et 12 tanzaniennes dans le paysage général de la TA, y compris une langue en voie de disparition, une langue éteinte et une langue sans support TAL numérique préalable.

Nous réglons finement Gemma-3-270M et Gemma-3-1B, publions nos modèles, surnommés Safari-270M et Safari-1B, sur AfriMMT-EA et fournissons une évaluation complète dans les 53 langues, où nos modèles Safari adaptés au niveau régional surpassent constamment leurs modèles de base Gemma et leurs solides références multilingues ouvertes prêtes à l'emploi.

## 2 Travaux connexes

## 2.1 TA multilingue pour les langues africaines

La recherche en TA a historiquement privilégié les langues bien dotées (Reid et al., 2021a; Robinson et al., 2024; Workshop et al., 2022), laissant les langues africaines sous-représentées en raison de données limitées d'entraînement et d'évaluation (Adelani et al., 2022a; Etori and Gini, 2024; Ojo et al., 2023), beaucoup n'ayant toujours pas de systèmes de TA fiables (Akera et al., 2022a). Malgré des efforts de couverture plus large (Nekoto et al., 2020; Bayes et al., 2024), des lacunes importantes en matière de ressources persistent. Les outils existants tels que Google Translate, Masakhane MT (Orife et al., 2020b) et les précédents corpus multilingues (Agic et Vulic, 2019) n'offrent qu'un soutien partiel, le swahili restant la langue d'Afrique de l'Est la plus développée pour la TA (De Pauw et al., 2009). Les LLM multilingues récents (Achiam et al., 2023; Team et al., 2023; Cui et al., 2025) desservent encore mal de nombreuses langues d'Afrique de l'Est (par exemple, Bena, Hehe, Suba). Cette lacune a motivé des bancs d'essai et des modèles centrés sur l'Afrique tels que IrokoBench (Adelani et al., 2024), AfroBench (Ojo et al., 2023), AfriMTE et AfriCOMET (Wang et al., 2023), InkubaLM (Tonja et al., 2024a), SALT (Akera et al., 2022b), Sunflower (Akera et al., 2025), Lugha-Llama (Buzaaba et al., 2025), Toucan (Elmadany et al., 2024a; Reid et al., 2021b), AfroLingu-MT (Elmadany et al., 2024b), AfroXLM-R (Alabi et al., 2022) et AfroXLMR-Social. Les tendances axées sur les régions, y compris Sunflower (Akera et al., 2025), SEA-LION (Ng et al., 2025), et SeaLLM (Nguyen et al., 2023), soulignent davantage la modélisation localisée. Notre travail fait progresser cette direction en ciblant explicitement les langues d'Afrique de l'Est telles que les dialectes tanzaniens, qui restent absents des recherches antérieures en TA.

p03-01.png

Figure 2 : Répartition des tokens au sein d'AfriMMT-EA. Les barres bleues affichent le nombre total de tokens par langue sur une échelle logarithmique, en utilisant des codes ISO. La ligne orange indique la part cumulée des tokens sur l'ensemble des langues.

p03-02.png

Figure 3 : Catégories de domaines dans notre ensemble de données et leurs distributions.

## 3 Méthodologie et ensemble de données

Notre pipeline de curation met l'accent sur la qualité des données (Oladipo et al., 2023) grâce à un examen et une sélection minutieux de sources existantes.

## 3.1 Critères de sélection des langues

Nous avons sélectionné des langues issues de cinq pays d'Afrique de l'Est, comme décrit dans la section §1, guidés par quatre motivations. Premièrement, notre équipe comprend cinq locuteurs natifs de la région, spécifiquement trois de Tanzanie et deux du Kenya, dont l'expertise linguistique a guidé la sélection. Deuxièmement, comme indiqué au paragraphe 2, la collecte, l’annotation et l’alignement des données LRL sont gourmands en ressources, et l’entraînement de modèles gourmands en données est coûteux. Nous avons donc priorisé les langues pour lesquelles des jeux de données sont disponibles, les collecteurs utilisant leur meilleur jugement dans la collecte des sources. Troisièmement, les LLM et bancs d'essai actuels n'incluent que quelques langues africaines telles que le swahili, le haoussa, le yoruba, et l'amharique (Akera et al., 2025). AfriMMT-EA suit plutôt une stratégie centrée sur la région et les langues, qui place les langues d'Afrique de l'Est au cœur de la recherche. Quatrièmement, les cinq pays partagent l'anglais, le swahili, et de nombreuses langues autochtones, ce qui s'aligne avec notre configuration de traduction unidirectionnelle. Parce que notre banc d'essai inclut des données limitées anglais→local mais bien plus de paires swahili→local, le swahili sert de pivot solide pour le transfert interlingue.

## 3.2 Caractéristiques des langues

La plupart des langues dans AfriMMT-EA utilisent des orthographes basées sur le latin, allant de l'écriture latine standard comme le kikuyu, le suba, le luganda au latin étendu et aux écritures latines modifiées avec des voyelles longues, des consonnes prénasalisées, des signes diacritiques et des marques glottales comme le tharaka, le marakwet, le borana, le samburu, le massaï. Le tigrinya est écrit en écriture éthiopienne Ge'ez et notre jeu de données conserve cela.

## 3.3 Sources des données et composition

Sources de données régionales : Nous avons sélectionné des données provenant de sources multiples. Au départ, nous avons classé nos données en cinq catégories principales : (i) des corpus numériques existants, (ii) des documents physiques ou imprimés numérisés, (iii) des ressources linguistiques spécialisées telles que des dictionnaires, des récits culturels (dictionnaires, glossaires et récits culturels) ; (iv) des documents communautaires et élaborés localement, tels que des traductions de textes existants par des locuteurs natifs ; et (v) des jeux de données directement constitués, collectés et annotés par le biais de notre plateforme de curation des données illustrée à la figure 6.

## 3.4 Composition et distribution des domaines

Notre corpus couvre plusieurs domaines, comme le résument la figure 3, le tableau 2 et le tableau 7. Le Kenya contribue à la couverture la plus large de domaines, y compris la politique, la religion, les nouvelles, les récits culturels, l'agriculture, le folklore, la littérature africaine, les ressources lexicales, l'éducation et la santé. Une partie substantielle est tirée de corpus religieux, provenant principalement de Bible Translation & Literacy (BTL) et Bible.com. Les données sont complétées par des livres numérisés, des PDF et des archives culturelles traités par un Gemini-GUI, ainsi que par des publications et des corpus de recherche accessibles au public (Mbogho et al., 2025; Wanjawa et al., 2022a; Adelani et al., 2022b; Team et al., 2022; Tiedemann, 2012). Tanzanie. Comme le montre le tableau 2, les données tanzaniennes constituent 14,4 % du corpus et sont tirées principalement de sources religieuses, lexicales et participatives. La partie participative a été collectée via une interface de traduction Web contrôlée, où les locuteurs natifs ont soumis et validé les traductions, comme le montre la figure 6.

## 3.5 Collecte des données

Nous avons divisé notre méthodologie de collecte de données en trois étapes principales : la recherche et la collecte, l'extraction et l'alignement. Nous avons ensuite suivi une procédure structurée de collecte de données. (i) Tout d'abord, nous avons trouvé des ressources existantes en interrogeant des bases de données de recherche et des moteurs de recherche. Spécifiquement, nous avons recherché le nom de la langue dans l'ACL Anthology et utilisé des combinaisons de mots-clés tels que "[language name] machine translation", "[language name] NLP", "[language name] Translation", et "[language name] African MT" sur Google Scholar. Nous élargissons la recherche de corpus parallèles en utilisant la base de données Lanfrica et le moteur de recherche général Google. Compte tenu du grand nombre de résultats de requête, nous nous sommes concentrés sur les entrées les plus pertinentes. (ii) Deuxièmement, nous avons cherché en ligne des livres, des PDF offrant des traductions ou des ressources linguistiques supplémentaires, y compris Internet Archive. (iii) Troisièmement, nous avons contacté des chercheurs et des membres de la communauté des langues pour identifier des sources de données potentielles telles que BTL⁷. Bien que les taux de réponse aient été faibles, ces contacts nous ont permis d'obtenir certains jeux de données autrement indisponibles. (iv) Quatrièmement, nous avons mobilisé des locuteurs natifs en publiant des appels à contribution pour des tâches de traduction sur les médias sociaux tels que Facebook et LinkedIn. Cela a donné quelques données supplémentaires, bien que de nombreux participants n'aient pas pu terminer entièrement les traductions. (v) Cinquièmement, nous avons mis en place une plateforme web, Argilla, qui permet aux locuteurs natifs d'Afrique de l'Est de contribuer volontairement aux données de TA pour leurs propres langues¹⁷. Comme le montrent la Figure 6 et la Figure 8. Les URL complètes pour toutes les ressources externes mentionnées dans cette section sont répertoriées à l'annexe J.

Extraction des données: Après la collecte des données, nous avons classé les ressources en sept types: (i) jeux de données parallèles précédemment publiés, (ii) sources web avec des phrases parallèles pré-alignées, (iii) sources web contenant des articles complets accompagnés de traductions, (iv) PDF avec des phrases parallèles alignées, (v) données traduites par des humains générées via la plateforme Argilla ou des contributeurs locuteurs natifs, (vi) traductions parallèles de la Bible, et (vii) autres sources PDF. Les jeux de données parallèles précédemment publiés ont été combinés au début du processus d'extraction, y compris des ressources monolingues telles que KenTrans (Wanzare et al., 2022), Kencorpus (Wanjawa et al., 2022b), Lumasaba (Nabende et al., 2023), (Mbogho et al., 2025) et (Wanjawa et al., 2022a). Nous avons personnalisé les procédures d'extraction pour les fichiers PDF, les sites Web et d'autres sources, en tirant parti de Gemini 2.5 Flash (Comanici et al., 2025)¹⁰, avec des flux de travail axés sur les invites suivis d'une assurance qualité humaine (voir fig. 4). L'équipe d'extraction et d'annotation comprenait deux locuteurs natifs kényans, trois locuteurs natifs tanzaniens et un collaborateur nigérian ayant une familiarité linguistique avec les langues ougandaises. Bien que cela n'ait pas couvert toutes les langues incluses, la connaissance des annotateurs des langues régionales connexes a assuré l'exactitude, soutenue par un contrôle de qualité minutieux.

Alignement des données : Le processus d'alignement a été crucial pour transformer les données bilingues brutes en données parallèles structurées adaptées à notre tâche de TA en aval. Pour les sources basées sur le web et les documents contenant du texte non segmenté et leurs traductions, nous avons utilisé une segmentation et un alignement assistés par LLM avec vérification humaine. Tout d'abord, nous avons copié le texte des langues cibles directement à partir de la paire de textes source originale dans l'interface utilisateur de Gemini 2.5 Flash (Comanici et al., 2025), l'incitant à identifier et aligner les limites de phrase correspondantes entre les langues source et cible. Le modèle a segmenté le texte en fonction de la ponctuation, des limites de paragraphe et des indices de traduction tels que la répétition ou les marqueurs de discours. Ensuite est venue notre phase de validation humaine. Les annotateurs ont inspecté manuellement les segments alignés pour corriger les discordances, les phrases manquantes ou les alignements partiels. Après vérification, toutes les paires de phrases alignées ont été organisées et nettoyées à l'aide d'Excel ou de Google Sheets et stockées au format valeurs séparées par des virgules (CSV).

## 3.6 Pipeline de prétraitement des données

Notre pipeline de prétraitement a été développé pour construire un ensemble de données de traduction multilingue parallèle de haute qualité. Le pipeline suit une séquence systématique d'étapes : (i) l'ingestion de données à partir de sources CSV hétérogènes avec détection automatique de l'encodage, (ii) le nettoyage complet du texte pour supprimer les artefacts d'encodage, normaliser les espaces blancs et la ponctuation, et filtrer les entrées vides ou invalides, (iii) la déduplication des paires de traduction exactes, (iv) la tokenisation et l'enrichissement des métadonnées, (v) le traitement simultané pour une gestion efficace de plusieurs langues, (vi) la division entraînement-test déterministe par paire de langues, (vii) l'assurance qualité et la validation statistique, et (viii) l'exportation et la publication de l'ensemble de données, y compris un fichier README complet avec des statistiques et une couverture linguistique pour la reproductibilité.

Organisation et ingestion des données : L’ensemble de données brutes a été organisé hiérarchiquement par pays et par langue, chaque paire de langues étant stockée dans des fichiers CSV distincts. Nous avons utilisé la détection automatique de l'encodage pour gérer les fichiers avec différents encodages de caractères UTF-8, UTF-8-BOM, Latin-1, CP1252, ISO-8859-1, assurant une extraction correcte du texte quel que soit le format de fichier d'origine. Ce support multi-encodage était crucial compte tenu de la diversité des sources et de la nature historique de certains textes. Les fichiers avec des contenus manquants ont été enregistrés pour inspection.

Nettoyage du texte : Pour résoudre les problèmes courants de qualité des données dans nos corpus, chaque phrase a été traitée dans une procédure de nettoyage en plusieurs étapes. Le processus de nettoyage a commencé par l'élimination systématique des artefacts d'encodage/symboles UTF-8 erronés (par exemple, √, ¬, ó), des marques d'ordre des octets, des espaces insécables et des artefacts de caractères de largeur nulle issus des conversions de formats de fichiers et des processus de numérisation. Des expressions régulières ont été utilisées pour identifier et supprimer des motifs tels que des caractères accentués uniques, des artefacts de négation et des séquences Unicode mal formées. Ensuite, nous avons normalisé les espaces blancs et la ponctuation, supprimé les accents isolés, converti en ASCII et supprimé les paires de traduction plus courtes que 3 caractères ou constituées uniquement de signes de ponctuation. Nous avons compté les tokens à l'aide du tokeniseur Gemma-3 pour suivre les comptes de tokens source et de traduction pour chaque paire, permettant l'analyse des ratios de longueur de traduction et éclairant les décisions d'entraînement du modèle.

p05-01.png

Tableau 2 : Répartition géographique des paires de traduction par pays. Le Kenya et l'Ouganda dominent le jeu de données, représentant ensemble plus de 80 % des données totales.

Déduplication et fractionnement des ensembles de données : Pour prévenir les fuites de données et assurer la généralisation du modèle, nous avons mis en œuvre une déduplication rigoureuse. Nous avons supprimé les paires de traduction avec des textes identiques en langue source et en traduction, et enregistré les entrées en double pour inspection. Le processus de déduplication a été appliqué globalement dans toutes les langues pour éliminer la contamination croisée entre les paires de langues. Pour le fractionnement des ensembles de données, nous avons utilisé une approche stratifiée qui maintient la distribution des paires de langues dans les ensembles d'entraînement et de test. Chaque paire de langues a été indépendamment mélangée en utilisant une graine aléatoire fixe (42) pour la reproductibilité, puis divisée en utilisant un ratio de 80/20. Une approche similaire qui maximise la couverture des données a été utilisée pour les langues avec moins de paires. Cette division stratifiée assure que chaque paire de langues est adéquatement représentée dans les deux divisions tout en maintenant l'intégrité de l'évaluation. La structure finale du jeu de données comprend la langue source, la langue cible, le pays d'origine, le nombre de tokens, l'horodatage de traitement et la version du processeur pour la traçabilité. La validation statistique a confirmé l'absence de doublons restants post-traitement et vérifié le ratio de division de 80/20 à travers toutes les paires de langues.

## 4 Configuration expérimentale

Nous utilisons des modèles de langage pré-entraînés et ajustés par instructions comme point de départ, en émettant l'hypothèse que leurs capacités inhérentes de suivi des instructions faciliteront un apprentissage par transfert efficace pour les tâches de traduction automatique. Notre stratégie de sélection de modèles privilégie l'efficacité de l'inférence adaptée au déploiement en périphérie et les capacités multilingues inhérentes au tokeniseur. Par conséquent, nous nous sommes concentrés sur les modèles légers, ciblant principalement la gamme de paramètres inférieurs à 1B tout en incluant des modèles compacts sélectionnés à des fins de comparaison. Les modèles candidats comprennent les modèles Gemma (270M et 1B) (Team, 2025a), Llama 3.2 (1B) (Grattafiori et al., 2024), Qwen 2.5 (0,5B) (Team, 2024; Yang et al., 2024), Phi-4-mini (3.8B) (Xu et al., 2025) et SmolLM2-Instruct (1.7B) (Allal et al., 2025). Étant donné que notre méthodologie repose strictement sur l'ajustement fin supervisé (SFT) plutôt que sur le pré-entraînement, nous avons évalué l'efficacité de la tokenisation des modèles à l'aide de deux métriques : la fertilité (nombre moyen de tokens par mot) et la proportion de mots fragmentés (taux de fragmentation) (Penedo et al., 2025). Comme le montre le Tableau 4, ces métriques ont guidé notre sélection finale. En raison de contraintes informatiques empêchant un entraînement/évaluation complet de tous les candidats, nous avons procédé avec la famille Gemma car elle offrait l'équilibre optimal entre l'efficacité du tokeniseur et la taille du modèle.

p06-01.png

Tableau 3: Codes ISO des langues, noms, familles linguistiques, régions (où les langues sont parlées en Afrique), estimations des locuteurs, vitalité et soutien linguistique numérique, selon Ethnologue (https://www.ethnologue.com).

p07-01.png

Figure 4 : Pipeline de collecte de données. Notre cadre intègre la recherche de ressources, l'extraction de texte et un alignement double (participatif + assisté par Gemini) pour produire des données multilingues validées d'Afrique de l'Est.

p07-02.png

Tableau 4 : Comparaison des mesures d’efficacité des tokeniseurs (Fertilité et PCW) entre les modèles de base candidats, agrégés dans toutes les langues cibles.

## 4.1 Aperçu des tâches

Nous formulons AfriMMT–EA comme une tâche de TA supervisée, où le modèle apprend à partir de paires de phrases parallèles (x, y) tirées des directions de traduction Swahili→local et Anglais→local. Chaque exemple d'entraînement est converti en une conversation structurée en trois tours suivant le modèle de chat Gemma-3 : (1) une instruction système décrivant la tâche de traduction, (2) un message utilisateur spécifiant la direction de traduction et le texte source, et (3) une réponse de l'assistant contenant la traduction cible, voir stratégie d'instructions génératives à l'Appendice I. Comme chaque instance inclut des champs explicites source_language et translated_language, le modèle n'a jamais besoin d'inférer la langue cible. Pendant l'ajustement fin, nous utilisons un entraînement uniquement sur la réponse, en appliquant la perte exclusivement au tour de l'assistant et en masquant tous les tokens système et utilisateur. Au moment de l'inférence, le modèle reçoit le même prompt en deux tours (système + utilisateur) et doit produire la traduction cible sans accès à la référence.

## 4.2 Modèles de référence et d'évaluation

Nous utilisons Gemma-3-(270M et 1B) (Team, 2025a) comme modèles de base, choisis pour leur forte capacité multilingue, leur vocabulaire et leur conception légère, ce qui permet un réglage fin complet et un déploiement dans des environnements à faibles ressources. Pour contextualiser la performance de nos modèles ajustés finement, nous évaluons par rapport aux LLM ouverts, y compris Meta-Llama-3.3 1B (Dubey et al., 2024), la famille Qwen3 (0.6B et 1.7B) (Team, 2025b). Tous les modèles sont de type décodeur seul et ont démontré de fortes performances multilingues.

## 4.3 Métriques d'évaluation

L'évaluation utilise la division de test du même jeu de données, filtrée pour correspondre à la direction de traduction entraînée. Nous calculons trois métriques complémentaires : BLEU (Papineni et al., 2001), chrF++ (Popović, 2017) et TER (Snover et al., 2006), suivant la pratique courante de la TA. Toutes les métriques sont calculées en utilisant la bibliothèque sacrebleu (Post et al., 2025) avec une tokenisation internationale. Les résultats sont agrégés au niveau des paires de langues individuelles, et pondérés par le nombre d'exemples de test pour calculer les moyennes globales. Nous enregistrons les décompositions de précision, la pénalité de brièveté, et les longueurs moyennes système versus référence.

## 4.4 Stratégie d'incitation

Comme expliqué dans le §4.1. Nous utilisons un gabarit ChatML fixe composé de : (i) une instruction de système définissant la tâche, (ii) un message utilisateur contenant la langue source et la langue cible, la phrase d'entrée, (iii) la traduction de l'assistant. (Voir §I).

## 4.5 Optimisation des hyperparamètres

Le modèle a été configuré avec une longueur de séquence maximale de 2 048 tokens pour accueillir des traductions plus longues. L'optimisation des hyperparamètres a été réalisée à l'aide de balayages Weights & Biases pour identifier les configurations d'entraînement optimales. Le processus d'entraînement a utilisé l'optimiseur 8 bits AdamW pour l'efficacité de la mémoire, avec des tailles de lot et des étapes d'accumulation de gradient variées entre les expériences. Nous avons utilisé un calendrier linéaire de taux d'apprentissage avec 5 étapes d'échauffement. Le taux d'apprentissage, la décroissance des poids, le nombre d'époques d'entraînement et la taille de lot effective (produit de la taille de lot par appareil et des étapes d'accumulation de gradient) ont été traités comme des hyperparamètres soumis à optimisation. Toutes les expériences ont utilisé les points de contrôle de gradient via le cadre Unsloth (Han et al., 2023) pour réduire la consommation de mémoire pendant l'entraînement. Les traductions ont été générées en utilisant le décodage glouton (température = 0,0) avec une longueur maximale de 128 tokens. Nous avons utilisé l'inférence par lot avec une taille de lot de 256 pour accélérer l'évaluation, traitant l'ensemble de test de manière efficace.

## 4.6 Réglage fin supervisé

Nous effectuons un ajustement fin supervisé (SFT) sur deux modèles de base, Gemma-3-270M et Gemma-3-1B (Team, 2025a) décrits au §4.2, afin de les spécialiser pour les langues d'AfriMMT-EA dans 66 directions linguistiques. Chaque modèle est entraîné à l'aide d'un corpus parallèle au format chat avec alignement des phrases.

## 4.7 Paramétrage de l'inférence

Au moment de l'évaluation, le modèle est basculé en mode évaluation et interrogé en utilisant le même schéma de sollicitation de type chat que lors de l'entraînement. Pour chaque instance de test, nous construisons une instruction générative qui spécifie la direction de traduction ainsi que le texte source. Les traductions sont générées en utilisant un décodage glouton (température = 0,0) avec un maximum de 128 nouveaux tokens. Pour améliorer le débit, nous effectuons une inférence par lots : les instructions génératives sont regroupées en mini-lots de taille 16, tokenisées et décodées sur l'appareil. Pour chaque sortie, les tokens générés suivant le segment de l'instruction sont extraits et détokenisés pour obtenir l'hypothèse de traduction.

## 4.8 Journalisation et reproductibilité d'artefacts

Tous les scores sont enregistrés sur le disque et consignés dans Weights & Biases. Les prédictions et les métriques agrégées par paire de langues sont stockées en tant qu'artefacts W&B pour la reproductibilité.

## 5 Résultats et discussion

## 5.1 Impact de l'ajustement fin régional

La figure 5 résume les performances de chrF++ et de BLEU dans 66 directions de traduction anglais→local et swahili→local, en comparant les modèles Gemma de base avec leurs variantes Safari ajustées régionalement et d'autres lignes de base open source. L'ajustement fin régional permet d'obtenir de grandes améliorations par rapport aux modèles de base Gemma sur presque toutes les paires de langues. Safari-270M et Safari-1B surpassent considérablement leurs homologues de base, Safari-1B atteignant la meilleure performance et une amélioration constante dans l'ensemble. En particulier, pour la traduction Swahili→local, Safari-1B obtient des scores chrF++ supérieurs à 35 pour la majorité des paires de langues, et dépasse 50 chrF++ pour plusieurs directions performantes telles que Swahili→Luganda, Swahili→Giriama, Swahili→anglais et Swahili→Kakwa. En revanche, les modèles de base Gemma obtiennent des scores chrF++ inférieurs à 20 pour plus de 80 % des directions swahili→local, avec une fraction substantielle restant dans la fourchette des valeurs à un seul chiffre.

## 5.2 Asymétrie directionnelle linguistique

La figure 5 montre une asymétrie directionnelle claire et cohérente entre la traduction anglais→local et swahili→local, la traduction swahili→local surpassant substantiellement la traduction anglais→local à travers les langues. Ce schéma doit être interprété à la lumière de la distribution des données d'entraînement : les modèles sont exposés à substantiellement plus de données parallèles swahili→local qu'anglais→local, biaisant l'apprentissage vers le swahili comme pivot source plus efficace. Même sous cette contrainte, l'ampleur de l'asymétrie est prononcée. Par exemple, Swahili→Anglais atteint 55,26 chrF++ / 33,14 BLEU (Safari-1B), alors qu'Anglais→Swahili reste beaucoup plus faible à 15,28 / 0,50, ce qui indique que le modèle est significativement meilleur pour générer de l'anglais à partir du swahili que l'inverse. Le luhya affiche des performances proches de zéro dans la direction à partir de l'anglais (En→Luy: 2.43 chrF++, 0.03 BLEU) mais affiche de meilleures performances à partir du swahili (Sw→Luy: 37.40 / 14.66). Des disparités directionnelles similaires apparaissent pour le Giriama (25.84 / 3.44 vs. 53.95 / 28.25) et le Luo (32.84 / 10.03 vs. 42.04 / 18.94). Parmi les directions En→local, les langues avec une meilleure couverture d'entraînement (par exemple, En→Lug, En→Kik) obtiennent des scores comparativement plus élevés.

p09-01.png

Figure 5 : scores chrF++ et BLEU des modèles pour anglais→local et swahili→local dans 66 directions linguistiques.

## 5.3 Comparaison de la taille des modèles

Dans les 66 directions de traduction de la Figure 10 et de la Figure 11, le modèle Safari-1B affiche les meilleures performances, suivi du modèle Gemma-3-270M-FT, les deux dépassant largement les lignes de base de Qwen en BLEU et en chrF++. Plus précisément, Safari-1B atteint un chrF++ moyen de 33,65 comparativement à 26,17 pour Safari-270M, et le même ordre s’applique pour BLEU (moyenne 12,06 vs. 6,44). Llama-3-1B dépasse constamment Qwen3-0.6B et Qwen3-1.7B, avec les plus grands écarts apparaissant sur les langues bien dotées. Par exemple, dans En↔Sw, Llama-3-1B produit des scores BLEU et chrF++ substantiellement plus élevés que les deux modèles Qwen, et le même schéma s'applique à d'autres directions à échantillon de test plus élevé telles que Kikuyu↔anglais et Swahili→Giriama. Qwen3-1.7B s'améliore de manière fiable par rapport à Qwen3-0.6B, mais ces gains restent modestes et ne comblent pas le grand écart de qualité par rapport à Llama-3-1B.

## 6 Conclusion

Malgré la grande population et la riche diversité linguistique de l'Afrique, les modèles multilingues continuent d'offrir une couverture limitée et un soutien inégal pour de nombreuses langues africaines. Dans ce travail, nous avons présenté AfriMMT-EA, un ensemble de données de TA multidomaine à grande échelle couvrant 53 langues d’Afrique de l’Est dans 66 directions de traduction. En utilisant AfriMMT-EA, nous avons ajusté finement les modèles GEMMA 3-270M et 3-1B pour produire des modèles axés sur la région d'Afrique de l'Est, que nous publions sous les noms de Safari-270M et Safari-1B, établissant ainsi des références solides pour la traduction automatique des langues d'Afrique de l'Est. Nos résultats démontrent que la curation de données spécifiques à une région et l'ajustement fin améliorent substantiellement la qualité de traduction par rapport aux modèles multilingues de base, en particulier pour les directions Swahili→local et les dialectes régionaux courants. Nos modèles et ensembles de données Safari sont rendus publics pour soutenir la recherche en traduction automatique pour les langues à faibles ressources. Nous soulignons la nécessité d'élargir les données LRL pour les jeux de données axés sur les régions, à la fois comme bancs d'essai d'évaluation et comme ressources de réglage fin pour les systèmes de TA culturellement inclusifs.

## Limites et travaux futurs

1. Notre étude couvre 53 langues de cinq pays d'Afrique de l'Est (Kenya, Ouganda, Tanzanie, Éthiopie et Rwanda). L'extension à des pays supplémentaires a été limitée par la disponibilité des données et les ressources de curation, positionnant AfriMMT-EA comme une étape fondatrice pour les futures extensions régionales de TA.

2. L'entraînement des modèles était limité par les ressources informatiques et financières. Par conséquent, nous avons effectué un réglage fin de seulement deux modèles Gemma-3 et évalué les systèmes open source, ce qui signifie que les écarts de performance observés peuvent ne pas capturer l'ensemble du paysage multilingue de la TA. Des comparaisons et des ablations de modèles plus larges demeurent des orientations clés pour l'avenir.

Bien que nous nous appuyions sur des jeux de données publiés sous licences CC BY avec une attribution appropriée, AfriMMT-EA comprend plus de données Swahili→local que de données English→local, ce qui entraîne des asymétries de performance directionnelles. Les travaux futurs élargiront la couverture anglais→local pour réduire ce déséquilibre.

4. Nous reconnaissons que le BLEU et le chrF peuvent être peu fiables pour les langues d'Afrique de l'Est à morphologie riche, et ainsi peuvent sous-représenter la véritable qualité de traduction. Les travaux futurs devraient intégrer des évaluations humaines et des métriques sémantiques pour fournir une évaluation plus précise.

## Considérations éthiques

Les langues d'Afrique de l'Est ont longtemps été marginalisées dans la recherche linguistique et les technologies numériques. Notre travail vise à promouvoir une représentation équitable dans le TAL multilingue tout en reconnaissant les histoires socioculturelles complexes qui façonnent l'utilisation des langues dans la région. Nous reconnaissons que certaines communautés peuvent avoir des points de vue divergents sur la valeur de la TA et de la modélisation du langage. Alors que certains peuvent accueillir favorablement ces outils pour l'éducation, l'accès numérique et la préservation des langues, d'autres peuvent s'inquiéter de la mauvaise utilisation des données, de la marchandisation culturelle ou de la dilution de l'identité linguistique. Nous croyons que les bénéfices sociaux potentiels l'emportent sur ces risques, en particulier pour le développement des LRL.

Notre ensemble de données comprend des textes culturels, religieux et historiques qui peuvent refléter des points de vue dépassés ou sensibles. Nous ne cautionnons pas ces perspectives, mais nous les conservons pour maintenir l'authenticité linguistique. Toutes les données étaient soit accessibles au public, soit partagées avec consentement. Bien que notre collection représente de nombreuses langues, elle peut ne pas capturer toute la variation dialectale ou communautaire, introduisant potentiellement un biais.

Nous encourageons une évaluation continue à travers les dialectes et les domaines et soulignons que ces ressources ne doivent pas être utilisées à des fins nuisibles. Enfin, des outils d'IA tels que ChatGPT, Gemini ont été utilisés pour aider à la documentation; toutes les sorties ont été examinées pour assurer l'exactitude, le respect culturel et la conformité au code de déontologie de l'ACL.

## Remerciements

Nous aimerions remercier la société Sartify Company Limited et PAWA-AI pour leur soutien logistique pour la collecte de données et l'accès aux ressources informatiques. Nous remercions également tous les bénévoles, les contributeurs de données, les annotateurs et les éditeurs pour leur soutien et pour avoir accordé l'accès aux matériaux utilisés dans cette recherche.

## Notes

1 Dépôt du projet : https://github.com/NEtori21/Multilingual-Machine-Translation-for-East-Africa

3 https://github.com/hiyouga/LlamaFactory.

4 Les informations sur la classification et la vitalité des langues ont été obtenues de https://www.ethnologue.com/.

5 https://translate.google.com

6 https://www.masakhane.io/

7 URL des sources: btlkenya.org, bible.com, hf.co/datasets/allandclive/UgandaLex2

8 URL des sources: https://aclanthology.org, https://scholar.google.com, https://lanfrica.com/

9 https://archive.org/

10 https://wandb.ai/site/

11 https://github.com/AAUThematic4LT

## Références

Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, et al. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

Ife Adebara, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 african languages. arXiv preprint arXiv:2401.01053.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2023. SERENGETI: Massively Multilingual Language Models for Africa. ArXiv:2212.10785 [cs].

David I Adelani, Dana Ruiter, Jesujoba O Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Awokoya, and Cristina España-Bonet. 2021. The effect of domain and diacritics in yor\ub\'a-english neural machine translation. arXiv preprint arXiv:2103.08647.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Chinenye Emezue, Colin Leong, Michael Beukman, Shamsuddeen Hassan Muhammad, Guyo Dub Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ayoade Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Koffi Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022a. A Few Thousand Translations Go a Long Way! Leveraging Pre-trained Models for African News Translation. ArXiv:2205.02022 [cs].

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, et al. 2022b. A few thousand translations go a long way! leveraging pre-trained models for african news translation. arXiv preprint arXiv:2205.02022.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba O Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, et al. 2024. Irokobench: A new benchmark for african languages in the age of large language models. arXiv preprint arXiv:2406.03368.

Zeljko Agic and Ivan Vulic. 2019. Jw300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics. Association for Computational Linguistics. Available at: https://scholar.google.com/scholar?cluster=8239399398272024687&hl=en&as_sdt=0,24.

Kabir Ahuja, Harshita Diddee, Rishav Hada, Millicent Ochieng, Krithika Ramesh, Prachi Jain, Akshay Nambi, Tanuja Ganu, Sameer Segal, Maxamed Axmed, et al. 2023. Mega: Multilingual evaluation of generative ai. arXiv preprint arXiv:2303.12528.

Benjamin Akera, Jonathan Mukiibi, Lydia Sanyu Naggayi, Claire Babirye, Isaac Owomugisha, Solomon Nsumba, Joyce Nakatumba-Nabende, Engineer Bainomugisha, Ernest Mwebaze, and John Quinn. 2022a. Machine Translation For African Languages: Community Creation Of Datasets And Models In Uganda.

Benjamin Akera, Jonathan Mukiibi, Lydia Sanyu Naggayi, Claire Babirye, Isaac Owomugisha, Solomon Nsumba, Joyce Nakatumba-Nabende, Engineer Bainomugisha, Ernest Mwebaze, and John Quinn. 2022b. Machine translation for african languages: Community creation of datasets and models in uganda. In 3rd Workshop on African Natural Language Processing.

Benjamin Akera, Evelyn Nafula Ouma, Gilbert Yiga, Patrick Walukagga, Phionah Natukunda, Trevor Saaka, Solomon Nsumba, Lilian Teddy Nabukeera, Joel Muhanguzi, Imran Sekalala, et al. 2025. Sunflower: A new approach to expanding coverage of african languages in large language models. arXiv preprint arXiv:2510.07203.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Loubna Ben Allal, Anton Lozhkov, Elie Bakouch, Gabriel Martín Blázquez, Guilherme Penedo, Lewis Tunstall, Andrés Marafioti, Hynek Kydlíček, Agustín Piqueres Lajarín, Vaibhav Srivastav, Joshua Lochner, Caleb Fahlgren, Xuan-Son Nguyen, Clémentine Fourrier, Ben Burtenshaw, Hugo Larcher, Haojun Zhao, Cyril Zakka, Mathieu Morlon, Colin Raffel, Leandro von Werra, and Thomas Wolf. 2025. Smollm2: When smol goes big – data-centric training of a small language model.

Jinze Bai, Shuai Bai, Yunfei Chu, Zeyu Cui, Kai Dang, Xiaodong Deng, Yang Fan, Wenbin Ge, Yu Han, Fei Huang, et al. 2023. Qwen technical report. arXiv preprint arXiv:2309.16609.

Edward Bayes, Israel Abebe Azime, Jesujoba O Alabi, Jonas Kgomo, Tyna Eloundou, Elizabeth Proehl, Kai Chen, Imaan Khadir, Naome A Etori, Shamsuddeen Hassan Muhammad, et al. 2024. Uhura: A benchmark for evaluating scientific question answering and truthfulness in low-resource african languages. arXiv preprint arXiv:2412.00948.

Peter F Brown, John Cocke, Stephen A Della Pietra, Vincent J Della Pietra, Frederick Jelinek, John D Lafferty, Robert L Mercer, and Paul S Roossin. 1990. A statistical approach to machine translation. Computational Linguistics, 16(2):79–85.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025. Lugha-llama: Adapting large language models for african languages. arXiv preprint arXiv:2504.06536.

Devendra Singh Chaplot. 2023. Albert q. jiang, alexandre sablayrolles, arthur mensch, chris bamford, devendra singh chaplot, diego de las casas, florian bressand, gianna lengyel, guillaume lample, lucile saulnier, lélio renard lavaud, marie-anne lachaux, pierre stock, teven le scao, thibaut lavril, thomas wang, timothée lacroix, william el sayed. arXiv preprint arXiv:2310.06825, 3.

Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, et al. 2025. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. arXiv preprint arXiv:2507.06261.

A Conneau. 2019. Unsupervised cross-lingual representation learning at scale. arXiv preprint arXiv:1911.02116.

Marta R Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Menglong Cui, Pengzhi Gao, Wei Liu, Jian Luan, and Bin Wang. 2025. Multilingual machine translation with open large language models at practical scale: An empirical study. arXiv preprint arXiv:2502.02481.

Guy De Pauw, Peter Waiganjo Wagacha, and Gilles-Maurice de Schryver. 2009. The sawa corpus: a parallel corpus english-swahili. In Proceedings of the First Workshop on Language Technologies for African Languages, pages 9–16.

Longxu Dou, Qian Liu, Guangtao Zeng, Jia Guo, Jiahui Zhou, Wei Lu, and Min Lin. 2024. Sailor: Open language models for south-east asia. arXiv preprint arXiv:2404.03608.

Abhimanyu Dubey and et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.12345.

Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Amy Yang, Angela Fan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Kevin Duh, Paul McNamee, Matt Post, and Brian Thompson. 2020. Benchmarking neural and statistical machine translation on low-resource african languages. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 2667–2675.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzmán, and Philipp Koehn. 2020. Ccaligned: A massive collection of cross-lingual web-document pairs. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 5960–5969.

AbdelRahim Elmadany, Ife Adebara, and Muhammad Abdul-Mageed. 2024a. Toucan: Many-to-many translation for 150 african language pairs. arXiv preprint arXiv:2407.04796.

AbdelRahim Elmadany, Ife Adebara, and Muhammad Abdul-Mageed. 2024b. Toucan: Many-to-Many Translation for 150 African Language Pairs. In Findings of the Association for Computational Linguistics: ACL 2024, pages 13189–13206, Bangkok, Thailand. Association for Computational Linguistics.

Chris C. Emezue and Bonaventure F. P. Dossou. 2022a. MMTAfrica: Multilingual Machine Translation for African Languages. ArXiv:2204.04306 [cs].

Chris C Emezue and Bonaventure FP Dossou. 2022b. Mmtafrica: Multilingual machine translation for african languages. arXiv preprint arXiv:2204.04306.

Naome Etori and Maria Gini. 2024. Rideke: Leveraging low-resource twitter user-generated content for sentiment and emotion detection on code-switched rhs dataset. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 234–249.

Naome A Etori, Kevin Lu, Randu Karisa, and Arturs Kanepajs. 2025. Lag-mmlu: Benchmarking frontier llm understanding in latvian and giriama. arXiv preprint arXiv:2503.11911.

Thamme Gowda, Zhao Zhang, Chris Mattmann, and Jonathan May. 2021. Many-to-english machine translation tools, data, and pretrained models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing: System Demonstrations, pages 306–316.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Jiaxin Guo, Hao Yang, Zongyao Li, Daimeng Wei, Hengchao Shang, and Xiaoyu Chen. 2024. A novel paradigm boosting translation capabilities of large language models. arXiv preprint arXiv:2403.11430.

Mandy Guo, Qinlan Shen, Yinfei Yang, Heming Ge, Daniel Cer, Gustavo Hernandez Abrego, Keith Stevens, Noah Constant, Yun-Hsuan Sung, Brian Strope, et al. 2018. Effective parallel corpus mining using bilingual sentence embeddings. arXiv preprint arXiv:1807.11906.

Daniel Han, Michael Han, and Unsloth team. 2023. Unsloth.

Junjie Hu, Sebastian Ruder, Aditya Siddhant, Graham Neubig, Orhan Firat, and Melvin Johnson. 2020. Xtreme: A massively multilingual multi-task benchmark for evaluating cross-lingual generalisation. In International conference on machine learning, pages 4411–4421. PMLR.

Aaron Hurst, Adam Lerer, Adam P Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, et al. 2024. Gpt-4o system card. arXiv preprint arXiv:2410.21276.

Aaron Jaech, Adam Kalai, Adam Lerer, Adam Richardson, Ahmed El-Kishky, Aiden Low, Alec Helyar, Aleksander Madry, Alex Beutel, Alex Carney, et al. 2024. Openai o1 system card. arXiv preprint arXiv:2412.16720.

Huda Khayrallah and Philipp Koehn. 2018. On the impact of various types of noise on neural machine translation. arXiv preprint arXiv:1805.12282.

Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagnè, Alexandra Sasha Luccioni, François Yvon, and Matthias Gallé. 2023. Bloom: A 176b-parameter open-access multilingual language model. Preprint. Available at https://inria.hal.science/hal-03850124/.

Jiahuan Li, Hao Zhou, Shujian Huang, Shanbo Cheng, and Jiajun Chen. 2024. Eliciting the translation ability of large language models via multilingual finetuning with translation instructions. Transactions of the Association for Computational Linguistics, 12:576-592.

Edwin A. Locke and Gary P. Latham. 2002. Building a practically useful theory of goal setting and task motivation: A 35-year odyssey. American Psychologist, 57(9):705–717.

Laura Martinus and Jade Z. Abbott. 2019. A Focus on Neural Machine Translation for African Languages. ArXiv:1906.05685 [cs].

Audrey Mbogho, Quin Awuor, Andrew Kipkebut, Lilian Wanzare, and Vivian Oloo. 2025. Building low-resource african language corpora: A case study of kidawida, kalenjin and dholuo. arXiv preprint arXiv:2501.11003.

Niklas Muennighoff, Thomas Wang, Lintang Sutawika, Adam Roberts, Stella Biderman, Teven Le Scao, M Saiful Bari, Sheng Shen, Zheng-Xin Yong, Hailey Schoelkopf, et al. 2022. Crosslingual generalization through multitask finetuning. arXiv preprint arXiv:2211.01786.

Peter Nabende, Naomi Muzaki, Claire Babirye, Jonathan Mukiibi, Jeremy Tusubira, Joyce Nakatumba-Nabende, and Andrew Katumba. 2023. Lumasaba Monolingual Corpus.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Hassan Muhammad, Salomon Kabongo, Salomey Osei, Sackey Freshia, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa, Mofe Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Jane Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkabir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Espoir Murhabazi, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Emezue, Bonaventure Dossou, Blessing Sibanda, Blessing Itoro Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory Research for Low-resourced Machine Translation: A Case Study in African Languages. ArXiv:2010.02353 [cs].

Raymond Ng, Thanh Ngan Nguyen, Yuli Huang, Ngee Chia Tai, Wai Yi Leong, Wei Qi Leong, Xianbin Yong, Jian Gang Ngui, Yosephine Susanto, Nicholas Cheng, et al. 2025. Sea-lion: Southeast asian languages in one network. arXiv preprint arXiv:2504.05747.

Xuan-Phi Nguyen, Wenxuan Zhang, Xin Li, Mahani Aljunied, Zhiqiang Hu, Chenhui Shen, Yew Ken Chia, Xingxuan Li, Jianyu Wang, Qingyu Tan, et al. 2023. Seallms–large language models for southeast asia. arXiv preprint arXiv:2312.00738.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2023. Afrobench: How good are large language models on african languages. In 18th International Workshop on Semantic Evaluation (SemEval-2024), pages 1963–1978.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. Afrobench: how good are large language models on african languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Owodunni, Odunayo Ogundepo, David Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168.

OpenAI. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. 2020a. Masakhane – Machine Translation For Africa. ArXiv:2003.11529 [cs].

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, et al. 2020b. Masakhane–machine translation for africa. arXiv preprint arXiv:2003.11529.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2001. BLEU: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting on Association for Computational Linguistics - ACL '02, page 311, Philadelphia, Pennsylvania. Association for Computational Linguistics.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, and Thomas Wolf. 2025. Fineweb2: One pipeline to scale them all–adapting pre-training data processing to every language. arXiv preprint arXiv:2506.20920.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612–618, Copenhagen, Denmark. Association for Computational Linguistics.

Matt Post, Martin Popel, and Ozan Caglayan. 2025. Sacrebleu. Version 2.5.1.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. Comet: A neural framework for mt evaluation. arXiv preprint arXiv:2009.09025.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021a. AfroMT: Pretraining strategies and reproducible benchmarks for translation of 8 african languages. arXiv preprint arXiv:2109.04715.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021b. AfroMT: Pretraining Strategies and Reproducible Benchmarks for Translation of 8 African Languages. ArXiv:2109.04715 [cs].

Nathaniel R Robinson, Raj Dabre, Ammon Shurtz, Rasul Dent, Onenamiyi Onesi, Claire Bizon Monroc, Loïc Grobol, Hasan Muhammad, Ashi Garg, Naome A Etori, et al. 2024. Krey\ol-mt: Building mt for latin american, caribbean and colonial african creole languages. arXiv preprint arXiv:2405.05376.

Sebastian Ruder, Noah Constant, Jan Botha, Aditya Siddhant, Orhan Firat, Jinlan Fu, Pengfei Liu, Junjie Hu, Dan Garrette, Graham Neubig, et al. 2021. Xtreme-r: Towards more challenging and nuanced multilingual evaluation. arXiv preprint arXiv:2104.07412.

Felipe Sánchez-Martínez, Víctor M Sánchez-Cartagena, Juan Antonio Pérez-Ortiz, Mikel L Forcada, Miquel Espla-Gomis, Andrew Secker, Susie Coleman, and Julie Wall. 2020. An english-swahili parallel corpus and its use for neural machine translation in the news domain. In Proceedings of the 22nd Annual Conference of the European Association for Machine Translation, pages 299–308.

Edoardo Signoroni and Pavel Rychlỳ. 2023. Evaluating sentence alignment methods in a low-resource setting: An english-yorùbá study case. In Proceedings of the Sixth Workshop on Technologies for Machine Translation of Low-Resource Languages (LoResMT 2023), pages 123–129.

Steve Sloto, Brian Thompson, Huda Khayrallah, Tobias Domhan, Thamme Gowda, and Philipp Koehn. 2023. Findings of the wmt 2023 shared task on parallel data curation. In Proceedings of the Eighth Conference on Machine Translation, pages 95–102.

Matthew Snover, Bonnie Dorr, Rich Schwartz, Linnea Micciulla, and John Makhoul. 2006. A study of translation edit rate with targeted human annotation. In Proceedings of the 7th Conference of the Association for Machine Translation in the Americas: Technical Papers, pages 223–231, Cambridge, Massachusetts, USA. Association for Machine Translation in the Americas.

Yuqing Tang, Chau Tran, Xian Li, Peng-Jen Chen, Naman Goyal, Vishrav Chaudhary, Jiatao Gu, and Angela Fan. 2020. Multilingual translation with extensible multilingual pretraining and finetuning. arXiv preprint arXiv:2008.00401.

Gemini Team, Rohan Anil, Sebastian Borgeaud, Jean-Baptiste Alayrac, Jiahui Yu, Radu Soricut, Johan Schalkwyk, Andrew M Dai, Anja Hauth, Katie Millican, et al. 2023. Gemini: a family of highly capable multimodal models. arXiv preprint arXiv:2312.11805.

Gemma Team. 2025a. Gemma 3.

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, et al. 2025. Gemma 3 technical report. arXiv preprint arXiv:2503.19786.

NLLB Team, Marta R. Costa-jussà, James Cross andOnur Çelebiand Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang anf Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

Qwen Team. 2024. Qwen2.5: A party of foundation models.

Qwen Team. 2025b. Qwen3 technical report.

Jörg Tiedemann. 2012. OPUS – an open source parallel corpus. In Proceedings of LREC 2012, pages 2214–2218.

Atnafu Lambebo Tonja, Bonaventure FP Dossou, Jessica Ojo, Jenalea Rajab, Fadel Thior, Eric Peter Wairagala, Anuoluwapo Aremu, Pelonomi Moiloa, Jade Abbott, Vukosi Marivate, et al. 2024a. Inkubalm: A small language model for low-resource african languages. arXiv preprint arXiv:2408.17024.

Atnafu Lambebo Tonja, Olga Kolesnikova, Alexander Gelbukh, and Jugal Kalita. 2024b. Ethiomt: Parallel corpus for low-resource ethiopian languages. arXiv preprint arXiv:2403.19365.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, et al. 2023. Llama: Open and efficient foundation language models. arXiv preprint arXiv:2302.13971.

Ahmet Üstün, Viraat Aryabumi, Zheng Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, et al. 2024. Aya model: An instruction finetuned open-access multilingual language model. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15894–15939.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, et al. 2023. Afrimte and africomet: Enhancing comet to embrace under-resourced african languages. arXiv preprint arXiv:2311.09828.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, et al. 2024. Afrimte and africomet: Enhancing comet to embrace under-resourced african languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997–6023.

Barack Wanjawa, Lilian D.A. Wanzare, Florence Indede, Owen McOnyango, Edward Ombui, and Lawrence Muchemi. 2022a. Kencorpus: Kenyan languages corpus.

Barack Wanjawa, Lilian D.A. Wanzare, Florence Indede, Owen McOnyango, Edward Ombui, and Lawrence Muchemi. 2022b. Kencorpus: Kenyan Languages Corpus.

Lilian D.A Wanzare, Florence Indede, Owen McOnyango, Edward Ombui, Barack Wanjawa, and Lawrence Muchemi. 2022. KenTrans: A Parallel Corpora for Swahili and local Kenyan Languages.

BigScience Workshop, Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, et al. 2022. Bloom: A 176b-parameter open-access multilingual language model. arXiv preprint arXiv:2211.05100.

Haoran Xu, Baolin Peng, Hany Awadalla, Dongdong Chen, Yen-Chun Chen, Mei Gao, Young Jin Kim, Yunsheng Li, Liliang Ren, Yelong Shen, et al. 2025. Phi-4-mini-reasoning: Exploring the limits of small reasoning language models in math. arXiv preprint arXiv:2504.21233.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Chenxu Lv, et al. 2025. Qwen3 technical report. arXiv preprint arXiv:2505.09388.

An Yang, Baosong Yang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Zhou, Chengpeng Li, Chengyuan Li, Dayiheng Liu, Fei Huang, Guanting Dong, Haoran Wei, Huan Lin, Jialong Tang, Jialin Wang, Jian Yang, Jianhong Tu, Jianwei Zhang, Jianxin Ma, Jin Xu, Jingren Zhou, Jinze Bai, Jinzheng He, Junyang Lin, Kai Dang, Keming Lu, Keqin Chen, Kexin Yang, Mei Li, Mingfeng Xue, Na Ni, Pei Zhang, Peng Wang, Ru Peng, Rui Men, Ruize Gao, Runji Lin, Shijie Wang, Shuai Bai, Sinan Tan, Tianhang Zhu, Tianhao Li, Tianyu Liu, Wenbin Ge, Xiaodong Deng, Xiaohuan Zhou, Xingzhang Ren, Xinyu Zhang, Xipin Wei, Xuancheng Ren, Yang Fan, Yang Yao, Yichang Zhang, Yu Wan, Yunfei Chu, Yuqiong Liu, Zeyu Cui, Zhenru Zhang, and Zhihao Fan. 2024. Qwen2 technical report. arXiv preprint arXiv:2407.10671.

## A Revue de la littérature

## B Bancs d'essai d'évaluation, création de jeux de données et ressources TA

Les bancs d'essai multilingues tels que MEGA (Ahuja et al., 2023), XTREME (Hu et al., 2020), FLORES-101 (Goyal et al., 2022), FLORES-200 (Team et al., 2022), XTREME-R (Ruder et al., 2021), et COMET (Rei et al., 2020) couvrent seulement un petit ensemble de langues africaines, limitant leur utilité pour évaluer la qualité de la TA dans un contexte peu doté. Cependant, un système de TA n'est aussi bon que ses données d'entraînement (Sloto et al., 2023) : des corpus parallèles de haute qualité restent la référence, fournissant le signal bilingue aligné nécessaire à un apprentissage robuste de la traduction (Signoroni et Rychlỳ, 2023; Sánchez-Martínez et al., 2020; Duh et al., 2020; Locke et Latham, 2002; Brown et al., 1990). L'acquisition de bitextes propres, cependant, est l'un des défis les plus persistants de la TA, surtout pour les LRL (Guo et al., 2018), où le bruit dû à un mauvais alignement, des segments non traduits ou des traductions incorrectes peut dégrader significativement les performances (Khayrallah et Koehn, 2018). Les données parallèles sont généralement créées par alignement de documents, alignement de phrases ou extraction de corpus comparables (Sloto et al., 2023), et nous tirons parti de toutes ces approches pour produire des bitextes propres (Signoroni et Rychlỳ, 2023). Plusieurs initiatives ont fait progresser la traduction automatique africaine, notamment Masakhane (Orife et al., 2020b), MAFAND-MT (Adelani et al., 2022b), AfroBench (Ojo et al., 2025), Cheetah (Adebara et al., 2024), MMTAfrica (Emezue et Dossou, 2022b) et EthioMT (Tonja et al., 2024b). AfriMMT-EA prolonge ce travail en introduisant des corpus parallèles à grande échelle, multi-domaines, pour 53 langues d'Afrique de l'Est.

## C Composition des domaines

## C.1 Ouganda

Ouganda. Les langues ougandaises constituent la deuxième plus grande part du corpus (35,5 %; tableau 2). La plupart des données proviennent de UgandaLex2⁷, un jeu de données parallèle basé sur la Bible pour 24 langues, complété par de plus petites contributions web et communautaires. Nous élargissons davantage la couverture des domaines en utilisant des ressources en luganda, telles que Luganda010224, Luganda_Sci-Math-Bio_Translations, Crowd-Validated-Paths et luganda_test_select—couvrant les domaines éducatifs, scientifiques et communautaires (Annexe J).

## C.2 Éthiopie et Rwanda

Les régions d'Éthiopie et du Rwanda contribuent respectivement à 0,5 % et 0,9 % du corpus, comme le montre le Tableau 2, principalement issues de matériaux publiés disponibles au public, composés de domaines mixtes et religieux. Le Tableau 7 détaille la distribution des paires de traduction, des comptages de tokens et de la représentation des langues, tandis que le Tableau 3 fournit les codes ISO, les familles de langues, les régions où chaque langue est parlée.

## D Langues et directions de traduction

AfriMMT-EA couvre 53 langues issues de cinq pays d'Afrique de l'Est : 24 au Kenya, 15 en Ouganda, 11 en Tanzanie, 1 au Rwanda et 2 en Éthiopie. Ces langues appartiennent aux familles nigéro-congolaise, nilo-saharienne et afro-asiatique. Le banc d'essai comprend 11 langues tanzaniennes et 12 langues kenyanes qui n'étaient pas couvertes auparavant par la TA. Le swahili et l'anglais servent de langues pivots (Tableau 2). Nous fournissons 66 directions de traduction: 19 Anglais→local et 47 Swahili→local. Parmi celles-ci, 13 langues incluent à la fois l'anglais→X et le swahili→X (26 directions). Les 6 directions restantes en anglais uniquement et les 34 en swahili uniquement montrent les données disponibles (Tableau 11).

## E Format des données

Le tableau 6 présente le schéma CSV utilisé pour l'ensemble de données alignées. La collection contient un total de 714 490 paires de traductions, chacune stockée sous forme de ligne structurée spécifiant les langues source et cible, le texte original, sa représentation tokenisée, le segment traduit et le token de traduction correspondant. Le schéma comprend également des informations sur les pays pour soutenir l'attribution géographique et l'analyse sensible au dialecte. Les champs de métadonnées tels que l'horodatage du traitement et la version du pipeline fournissent une traçabilité complète de la création des données et permettent la reproductibilité à travers les étapes de prétraitement et d'alignement.

Les mesures de qualité calculées sur l'ensemble des données montrent que la longueur moyenne du texte source est de 86,1 caractères et que la longueur moyenne de la traduction est de 90,5 caractères, ce qui reflète l'équilibre et la cohérence globaux des segments alignés. Ce format standardisé facilite une analyse syntaxique fiable, des analyses multilingues, et une intégration transparente avec les pipelines d'entraînement et d'évaluation en aval.

## F Interface de traduction web Argilla

p17-01.png

Figure 6 : Interface de traduction web Argilla. Chaque contributeur se voit attribuer un nom d'utilisateur et un mot de passe uniques pour la langue spécifique à laquelle il souhaite contribuer, permettant un accès contrôlé pour soumettre des données de traduction.

## G Instructions aux bénévoles

## H Interface d'extraction de données Gemini

p17-02.png

Figure 9 : Interface d'extraction de données Gemini. Interface interne utilisée pour segmenter automatiquement les données textuelles ou le texte des chapitres de la Bible en unités alignées sur les versets ou parallèles, valider l'ordre et la cohérence, et exporter des données structurées pour les pipelines d'annotation et de TA en aval.

## I Instruction générative pour chaque modèle

p18-01.png

Figure 7 : Interface d'annotation pour les données parallèles en Kihehe montrant la phrase source en swahili et le flux de travail de saisie de la traduction cible. C'est ce qu'un traducteur voit après s'être connecté à l'interface web Argilla présentée dans la Figure 6.

Liste 1 : Gabarit de requête ChatML utilisé pour l'entraînement et l'évaluation.

p18-02.png

## J Ressources externes et URL d'ensembles de données

## K Format des données

Format des données : Nos ensembles de données alignés ont été stockés en format CSV à l'aide d'un schéma présenté dans le tableau 6 ci-dessous. Chaque enregistrement représente une seule paire de traduction avec des métadonnées décrivant sa source, son étape de traitement et son origine.

p19-01.png

Figure 8 : Publication d'engagement communautaire annonçant l'initiative AfriMMT-EA. La campagne a invité des bénévoles, des chercheurs et des institutions d'Afrique de l'Est à fournir des données de traduction pour les langues peu dotées, promouvant une participation inclusive et la création de jeux de données par la base.

## L Distribution linguistique

Comme le montre le tableau 7, nos jeux de données comprennent des paires de traduction dans 53 langues d'Afrique de l'Est issues de cinq pays : l'Ouganda, le Kenya, la Tanzanie, le Rwanda et l'Éthiopie. Le tableau 7 présente la répartition des paires de traduction, des comptes de tokens et de la représentation linguistique dans le jeu de données. La répartition des langues dans l’ensemble de données est inégale. Le luganda (Ouganda) domine, représentant 22,7 % du corpus avec 162 446 paires de traduction et plus de 8 millions de tokens. Le kikuyu (Kenya) est la deuxième langue la plus représentée avec 14,0%, suivi du taita (Kenya) avec 8,2% et de l'anglais (Kenya) avec 7,6%. Collectivement, ces quatre langues constituent plus de la moitié de l’ensemble de données.

La majorité des langues (37 sur 52) représentent moins de 1 % de l’ensemble de données chacune, ce qui met en évidence la distribution à longue queue typique des collections de langues à faibles ressources. Le Kenya apporte le plus de langues à l’ensemble de données (21 langues), suivi de l’Ouganda (17 langues) et de la Tanzanie (11 langues). Le Rwanda et l'Éthiopie contribuent respectivement une et deux langues. Les comptages de tokens varient considérablement d'une langue à l'autre, les tokens sources allant de 408 (Tigrinya) à 3 079 301 (Luganda), et les tokens de traduction allant de 90 (Tigrinya) à 5 061 186 (Luganda). Cette variation reflète à la fois les différentes tailles des ensembles de données et les caractéristiques morphologiques de chaque langue.

p20-01.png

Tableau 5 : Ressources externes et URLs des jeux de données référencés dans ce travail.

p20-02.png

Tableau 6 : Schéma de l'ensemble de données aligné stocké au format CSV.

## M Résultats des expériences

## N Analyse de la fertilité et distribution de la longueur des séquences

Pour caractériser la variation structurelle entre les langues dans notre corpus, nous calculons deux statistiques standard au niveau du corpus utilisées dans la traduction automatique: la longueur de séquence moyenne et la fertilité. Pour chaque langue ℓ, étant donné Nℓ paires de traduction avec Sℓ tokens sources au total et Tℓ tokens cibles au total, nous définissons :

p20-patch01.png

Les longueurs de séquence moyennes quantifient la longueur typique de phrase ou de segment associée à chaque langue, tandis que la fertilité capture le degré d'expansion de la longueur de traduction. Des valeurs de fertilité élevées (> 1) indiquent que les traductions cibles ont tendance à être plus longues que leurs sources correspondantes, reflétant souvent une morphologie flexionnelle ou agglutinative plus riche. Des valeurs de fertilité inférieures (< 1) suggèrent des structures plus analytiques ou des formes de surface plus compactes.

À travers le corpus, nous observons une variation substantielle dans les deux métriques. De nombreuses langues bantoues (par exemple, le luganda, le kikuyu, le suba, le zanaki) présentent des valeurs de fertilité dans la plage de 1,2 à 1,6 et des séquences cibles moyennes plus longues, ce qui est cohérent avec leur morphologie d'accord complexe et leurs systèmes de classes nominales. Les langues nilotiques telles que le luo, le pokot et les paires avec l'anglais présentent une fertilité proche de 1,0 ou inférieure, reflétant une morphologie plus analytique. Les langues bantoues tanzaniennes telles que le Gogo, le Makonde et le Zanaki présentent certaines des séquences les plus longues de l'ensemble de données (40–60 tokens en moyenne), tandis que des langues comme le Taita, le Samburu et le Chonyi présentent des longueurs moyennes beaucoup plus courtes (< 15 tokens). Les résultats mettent en évidence la diversité typologique significative des langues d'Afrique de l'Est et soulignent l'importance d'adapter les modèles de TA pour gérer la grande variation de richesse morphologique, de longueur de séquence et de divergence de longueur de traduction, comme le montre le tableau 12.

Tableau 7: Statistiques linguistiques par pays

p21-01.png

p22-01.png

Figure 10 : scores chrF++ et BLEU pour l'anglais→local et le swahili→local sur 66 paires de langues pour les modèles

## O Analyse des modèles ouverts

## P Instruction aux traducteurs utilisant la plate-forme Argilla

p23-01.png

Figure 11 : scores chrF++ et BLEU pour les modèles anglais→local et swahili→local sur 66 paires de langues.

p24-patch01.png

Tableau 8 : Contributions spécifiques des tokens et des paires de traduction pour les 53 langues d'Afrique de l'Est considérées

p25-01.png

Tableau 9 : Contributions spécifiques des tokens et des paires de traduction pour les 53 langues d'Afrique de l'Est considérées. La colonne New Tokens met en évidence, en gras, nos nouveaux jeux de données collectés et organisés apportés par cet article, tandis que la colonne Old Tokens reflète les ressources précédemment disponibles.

p26-01.png

Tableau 10 : scores chrF++, BLEU et TER pour les modèles affinés dans 66 paires de langues d'Afrique de l'Est à travers différentes tailles de modèle. Une valeur plus élevée est meilleure pour BLEU/chrF++; une valeur plus basse est meilleure pour TER.

p27-01.png

Tableau 11 : Scores zero-shot chrF++, BLEU et TER pour les modèles de base Gemma-3-270M et Gemma-3-1B (avant tout ajustement fin) sur 66 directions de langues d'Afrique de l'Est. Pour chaque direction et métrique, le meilleur score est en gras (une valeur plus élevée est meilleure pour BLEU et chrF++; une valeur plus basse est meilleure pour TER).

p28-01.png

Tableau 12 : Statistiques de fertilité au niveau des jetons à travers 53 langues d'Afrique de l'Est, catégorisées en fertilité élevée (>1,5), moyenne (1,0–<1,5) et faible (<1,0). Nous calculons la fertilité comme un ratio au niveau des jetons qui mesure dans quelle mesure une traduction en langue cible étend ou comprime le contenu de la phrase source.

p29-01.png

Tableau 13 : Statistiques de longueur de séquence et de fertilité pour toutes les langues.

p30-01.png

Tableau 14 : Scores BLEU et chrF++ bidirectionnels pour Llama-3-1B, Qwen-3-0.6B et Qwen-3-1.7B sur les paires de langues AfriMMT–EA. X→Y et Y→X désignent les directions de traduction source et inverse pour chaque paire de langues.

p31-01.png

Tableau 15 : BLEU et chrF++ pour Llama-3-1B sur les paires de langues bidirectionnelles AfriMMT-EA. L<sub>1</sub> → L<sub>2</sub> et L<sub>2</sub> → L<sub>1</sub> partagent le même nombre d'échantillons au sein de chaque paire.

p32-01.png

Tableau 16 : BLEU et chrF++ pour Qwen-3-0.6B sur les paires de langues bidirectionnelles AfriMMT-EA.

p33-01.png

Tableau 17: BLEU et ChrF++ pour Qwen-3-1.7B sur les paires de langues AfriMMT-EA bidirectionnelles.

## Lignes directrices sur les annotations de traduction

## Description de la tâche

Les volontaires traduisent du texte entre le swahili (source) et le kihehe (cible).

## Instructions

1. Lisez attentivement le texte source en swahili.

2. Fournissez une traduction exacte et complète en kihehe.

3. Cliquez en dehors de la zone de traduction ou appuyez sur Tab pour enregistrer votre entrée.

4. Évaluez la qualité de traduction en utilisant l'échelle fournie.

## Remarques importantes

Votre traduction se synchronise automatiquement avec le champ Traduction finale.

L'indicateur de synchronisation montre si les deux champs correspondent.

Si vous modifiez la Traduction Finale directement, cliquez sur Synchroniser pour mettre à jour votre traduction.

## Lignes directrices sur la qualité

Conservez la signification du texte source.

Utilisez un kihehe naturel et fluide.

Maintenir le ton et le style lorsque cela est approprié.

Gardez une terminologie cohérente entre les traductions.

Figure 12 : Exemple de guide d'annotation pour la traduction bénévole de Swahili–Kihehe. Ces guides se trouvent dans l'interface web Argilla présentée à la Figure 7.
