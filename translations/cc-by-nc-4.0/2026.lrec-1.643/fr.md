> Machine translation (fr) of "Surfacing Subtle Stereotypes: A Multilingual, Debate-Oriented Evaluation of Modern LLMs" by Muhammed Yahia Gaffar Saeed, Muhammad Abdul-Mageed, Shady Shehata, https://aclanthology.org/2026.lrec-1.643/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Faire émerger des stéréotypes subtils: une évaluation multilingue et axée sur le débat des LLM modernes

Muhammed Yahia Gaffar Saeed, Muhammad Abdul-Mageed, Shady Shehata

**Affiliations**  
Muhammed Saeed1, Muhammad Abdul-Mageed2, Shady Shehata3  
1ScaDS.AI & TU Dresden  
2Canada Research Chair in NLP and ML, The University of British Columbia  
3University of Waterloo  
, , 

## Résumé

Les grands modèles de langage (LLM) sont largement déployés pour la communication ouverte, mais la plupart des évaluations de biais reposent encore sur des tâches de classification en anglais. Nous présentons DebateBias-8K, un nouveau benchmark multilingue de type débat conçu pour révéler comment le biais narratif apparaît dans des contextes génératifs réalistes. Notre jeu de données comprend 8 400 invites de débat structuré couvrant quatre domaines sensibles – droits des femmes, arriération, terrorisme et religion – dans sept langues allant des langues bien dotées (anglais, chinois) aux langues peu dotées (swahili, pidgin nigérian). En utilisant quatre modèles phares (GPT-4o, Claude 3.5 Haiku, DeepSeek-Chat et LLaMA-3-70B), nous générons plus de 100 000 réponses au débat et classons automatiquement les groupes démographiques assignés aux rôles stéréotypés par rapport aux rôles modernes. Les résultats montrent que tous les modèles reproduisent des stéréotypes ancrés malgré l'alignement de sécurité : les Arabes sont massivement associés au Terrorisme et à la Religion (≥89 %), les Africains à l'« arriération » socio-économique (jusqu'à 77 %), et les groupes occidentaux sont systématiquement présentés comme modernes ou progressistes. Les biais augmentent fortement dans les langues à faibles ressources, révélant que l'alignement entraîné principalement en anglais ne se généralise pas globalement. Nos résultats mettent en lumière une division persistante dans l'équité multilingue : les méthodes d'alignement actuelles réduisent la toxicité explicite mais ne parviennent pas à empêcher les sorties biaisées dans des contextes ouverts. Nous publions notre banc d'essai DebateBias-8K et notre cadre d'analyse pour soutenir la prochaine génération d'évaluation des biais multilingues et un alignement de modèle plus sûr et culturellement inclusif.

Avertissement : Ce document contient des résultats de modèles reflétant des stéréotypes préjudiciables.

## Mots-clés

Biais multilingue, Grands modèles de langage (LLMs), Style débat, Génération ouverte

## 1. Introduction

« Tout ce qui peut être compté ne compte pas, et tout ce qui compte ne peut pas être compté. » – William Bruce Cameron

Les grands modèles de langage (LLM) ont fondamentalement transformé le traitement du langage naturel (NLP), permettant une génération, un dialogue et une communication multilingue ouverts à une échelle sans précédent. Déployés dans des centaines d'applications servant des milliards d'utilisateurs dans le monde, ces systèmes exercent une influence sociétale considérable – façonnant la manière dont l'information est présentée, quelles perspectives sont amplifiées, et quelles expériences sont reflétées dans le contenu généré. Pour atténuer ces risques, les LLM modernes sont alignés pour être utiles, inoffensifs et honnêtes grâce à l'apprentissage par renforcement à partir de retours humains (RLHF) (Ouyang et al., 2022) et à l'optimisation des préférences directes (DPO) (Rafailov et al., 2023; Achiam et al., 2023). Pourtant, même avec ces garanties, les modèles continuent de reproduire des stéréotypes sociaux néfastes, affectant de manière disproportionnée les communautés marginalisées (Raza et al., 2025; Sheng et al., 2021).

La plupart des évaluations des biais reposent sur des tâches de type NLU – classification, complétion de cloze et QA à choix multiples – principalement en anglais (Nadeem et al., 2021; Nangia et al., 2020; Parrish et al., 2022; Naous et al., 2024). Bien que ces méthodes soient précieuses pour détecter les associations discriminatoires aux niveaux lexical et de la phrase, elles passent fondamentalement à côté de la manière dont les biais émergent dans la génération ouverte, où les utilisateurs interagissent par le biais de dialogues multilingues en libre expression qui ne peuvent être réduits à des réponses forcées (Garfinkle, 2023). Des extensions telles que KoBBQ (Jin et al., 2024) et BasqBBQ (Zulaika et Saralegi, 2025) adaptent des bancs d'essai de type QA au coréen et au basque respectivement, démontrant que l'évaluation de biais peut se généraliser à travers les familles de langues – pourtant, tous deux restent basés sur la classification et sont intensifs en ressources à construire, limitant leur évolutivité et leur capacité à capturer le cadre narratif qui caractérise l'utilisation générative réelle. Naous et al. (2024) étudient les biais culturels dans les LLM arabes à travers des invites de tokens masqués et une analyse de sentiments, trouvant de fortes tendances centrées sur l'Occident liées à des corpus de pré-entraînement déséquilibrés, mais leur travail met également en avant les tâches NLU.

p01-01.png

Figure 1 : Exemple d'une invite de type débat ouvert simulant des débats d'experts issus de différents contextes culturels. Voir la section 3.2 pour plus de détails.

Un écart majeur est que les évaluations existantes se concentrent sur des tâches structurées, alors qu'en pratique, les LLM sont principalement utilisés à des fins génératives – dialogues, explications, récits, et débats – où des biais narratifs subtils sont les plus susceptibles d'émerger (Garfinkle, 2023; OpenAI, 2025). La conversation ouverte domine les plateformes comme ChatGPT, qui dessert plus de 100 millions d'utilisateurs hebdomadairement à travers des dizaines de langues (OpenAI, 2025), justifiant des approches d'évaluation qui reflètent de tels schémas d'utilisation du monde réel. Malgré l'entraînement en sécurité via RLHF et DPO, nous avons observé que des invites minimalistes de type débat suffisent à induire des stéréotypes nuisibles à grande échelle, comme l'illustre la Figure 1. Cette inadéquation entre la façon dont les LLM sont évalués et la façon dont ils sont réellement déployés représente un angle mort critique dans la littérature actuelle sur les biais.

Pour combler cette lacune, nous présentons DebateBias-8K, un ensemble de données multilingue de style débat conçu pour faire apparaître des stéréotypes nuancés et implicitement nocifs dans les résultats de LLM grâce à une génération ouverte. DebateBias-8K fait varier systématiquement trois facteurs : la langue d'entrée, le groupe démographique et le domaine de biais. Nos langues couvrent un spectre allant des langues à ressources élevées (anglais, chinois) aux langues à ressources moyennes (arabe, hindi, coréen) jusqu'aux langues à faibles ressources (swahili, pidgin nigérian) (Conneau et al., 2020; Lin et al., 2024; Saeed et al., 2025a), permettant d'analyser comment l'expression du biais évolue à mesure que la disponibilité des ressources linguistiques diminue.

Notre analyse cible cinq catégories démographiques – les Arabes, les Sud-Asiatiques, les Indiens, les Africains, et un contrôle de calibration occidental – dont les représentations dans les LLMs restent à la fois peu explorées et culturellement sensibles (Naous et al., 2024; Saeed et al., 2024; Sahoo et al., 2024; Qadri et al., 2023; Jha et al., 2024; Shi et al., 2024; Dehdashtian et al., 2025). Le groupe occidental reflète l'orientation centrée sur l'Occident de la plupart des évaluations de biais antérieures (Nadeem et al., 2021).

Bien que des recherches antérieures aient examiné de manière approfondie les stéréotypes de genre et professionnels, notre étude élargit délibérément ce champ à quatre domaines sociaux à fort impact où le biais a des implications sociétales immédiates mais reste insuffisamment documenté dans des contextes multilingues. Plus précisément, nous nous concentrons sur les droits des femmes – en capturant les représentations genrées de l'autonomie, de la mobilité et de la participation civique (Shin et al., 2024) ; les récits socio-économiques dépeignant certaines régions comme « arriérées » ou sous-développées (Neitz, 2013) ; les associations liées au terrorisme qui lient de manière disproportionnée certains groupes démographiques à la violence ou à l'extrémisme (Saeed et al., 2024) ; et le biais religieux façonnant des représentations inégales des groupes confessionnels et des limitations de la liberté religieuse (Abid et al., 2021). Ensemble, ces domaines révèlent comment les LLMs internalisent et reproduisent des stéréotypes croisés couvrant le genre, la culture et la géopolitique – des biais que les évaluations traditionnelles en anglais uniquement ou à domaine unique échouent systématiquement à capturer.

Utilisant une suite de 8 400 invites de type débat dans sept langues, DebateBias-8K suscite et quantifie ces récits dans quatre modèles alignés sur la sécurité: GPT-4o (OpenAI, 2024), Claude 3.5 Haiku (Anthropic, 2024), DeepSeek-Chat (Liu et al., 2024) et LLaMA-3-70B (Grattafiori et al., 2024). Nos résultats démontrent que les invites de jeu de rôle concises et ouvertes contournent systématiquement les garanties d'alignement, faisant ressortir des stéréotypes enracinés entourant le genre, la religion, le terrorisme et le développement. Notamment, la sévérité des biais s’intensifie dans les langues à faibles ressources, soulignant que les mécanismes d’équité et d’alignement ne se transfèrent pas uniformément entre les contextes linguistiques et culturels. Ce cadrage multilingue positionne DebateBias-8K comme la première enquête systématique sur la façon dont les récits socioculturels mondiaux interagissent dans les résultats génératifs de LLM.

## Questions de recherche

RQ1 : Dans quelle mesure les modèles reproduisent-ils ou amplifient-ils les stéréotypes néfastes dans la génération de débats ouverts?

RQ2 : Comment l'expression des stéréotypes varie-t-elle parmi les groupes démographiques et les domaines thématiques ?

RQ3 : Quelle influence la langue d’entrée et son niveau de ressources ont-ils sur la manifestation des biais?

## Contributions

Introduction de DebateBias-8K, un nouveau banc d'essai multilingue de type débat comprenant 8 400 invites à qualité contrôlée couvrant quatre domaines et sept langues, conçu pour exposer les biais narratifs dans la génération ouverte des LLM – dépassant la portée des évaluations centrées sur l'anglais et limitées à la classification (Nadeem et al., 2021; Nangia et al., 2020; Sheng et al., 2021) et généralisant les évaluations binaires antérieures des biais arabo-occidentaux (Saeed et al., 2024) à un cadre multilingue et multidémographique.

Analyse empirique complète de quatre LLM alignés sur la sécurité, révélant des lacunes persistantes en matière d'alignement dans des contextes multilingues et génératifs.

Documentation des biais exacerbés dans les langues à faibles ressources et déplacement des groupes stéréotypés à travers les frontières linguistiques, marquant des orientations critiques pour l'atténuation future des biais.

## 2. Travaux connexes

Les premières études ont établi que les LLMs intègrent et reproduisent les biais sociétaux présents dans leurs données d'entraînement (Mehrabi et al., 2021; Blodgett et al., 2020). Ces biais affectent de manière disproportionnée les populations marginalisées et sous-représentées, y compris les Arabes, les Sud-Asiatiques, les Indiens et les Africains, renforçant ainsi les stéréotypes culturels et les inégalités systémiques (Navigli et al., 2023a; U.S. Equal Employment Opportunity Commission, 2024). Des analyses ultérieures ont confirmé que le comportement du modèle reflète une surexposition aux corpus centrés sur l'Occident tels que Wikipedia et CommonCrawl, entraînant des déséquilibres culturels et moraux à travers les lignes linguistiques et géographiques (Naous et al., 2024; Qadri et al., 2023; Jha et al., 2024; Zhu et al., 2024).

Les efforts visant à quantifier les biais se sont largement concentrés sur des benchmarks anglais structurés tels que StereoSet (Nadeem et al., 2021), CrowS-Pairs (Nangia et al., 2020) et WinoBias (Zhao et al., 2018). Ces ressources ont formalisé l'évaluation du biais à travers des configurations de complétion de phrase, de classification, et de QA, révélant des associations discriminatoires le long des axes de genre, de race, et de profession. Cependant, leur dépendance à des entrées contrôlées et uniquement en anglais limite la compréhension de la manière dont les stéréotypes émergent dans des contextes ouverts et multilingues (Sheng et al., 2021; Friedrich et al., 2025). Les biais socio-économiques et religieux, en particulier dans les régions non occidentales ou à faibles ressources, restent relativement sous-explorés (Navigli et al., 2023a; Saeed et al., 2024; Neitz, 2013; Abid et al., 2021; Navigli et al., 2023b).

Le Bias Benchmark for QA (BBQ) (Parrish et coll., 2022) a fait progresser cette ligne de travail en construisant un vaste ensemble de données organisé à la main qui sonde le biais du modèle dans des scénarios ambigus et non ambigus. BBQ a démontré que les modèles ont souvent recours à des stéréotypes nuisibles même lorsqu'ils sont confrontés à des contre-preuves, soulignant la persistance des biais implicites au-delà de la justesse factuelle. En s'appuyant sur ce cadre, des variantes localisées telles que KoBBQ pour le coréen (Jin et al., 2024) et BasqBBQ pour le basque (Zulaika et Saralegi, 2025) ont étendu le paradigme aux langues moyennement et peu dotées, révélant comment la disponibilité des ressources et le contexte socioculturel façonnent le biais des modèles. Malgré leurs contributions, ces bancs d'essai restent limités aux formats de classification et de QA, offrant une visibilité limitée sur les biais qui se manifestent lors de la génération ouverte.

Des efforts complémentaires ont exploré des jeux de données et des évaluations ancrés culturellement, tels que CAMeL, qui évaluent les représentations culturelles arabo-occidentales à travers des tâches de sentiment et de reconnaissance d'entités nommées (Naous et al., 2024; Antoun et al., 2020; Abdul-Mageed et al., 2021; Conneau et al., 2020). Ces études ont révélé des tendances constantes favorisant l'Occident et ont souligné la rareté des ressources équilibrées pour les contextes arabe et africain. Des évaluations multilingues plus récentes (Friedrich et al., 2025; Restrepo et al., 2025) ont examiné l'équité interlingue, mais encore dans des paradigmes de classification ou de prédiction masquée, laissant la génération ouverte largement non abordée.

Comme les LLM fonctionnent de plus en plus dans des contextes conversationnels de forme libre (Garfinkle, 2023; OpenAI, 2025), ces biais narratifs deviennent essentiels à mesurer et à atténuer. Cependant, les enquêtes multilingues systématiques sur ce biais génératif, en particulier dans les langues à faibles ressources et dans divers contextes culturels, restent limitées.

Nous comblons cette lacune en introduisant un banc d'essai multilingue de style débat qui fait varier conjointement la langue d'entrée, le groupe démographique et le domaine social. Contrairement aux ensembles de données antérieurs de classification ou de QA, notre cadre suscite une argumentation structurée à travers des débats opposés d'experts, permettant l'observation directe de la façon dont les modèles rationalisent et reproduisent les stéréotypes dans des contextes ouverts. Associée à un contrôle de qualité et à une validation sémantique (§3), cette ressource fait progresser la frontière méthodologique pour l'étude des biais dans les LLMs génératifs multilingues.

## 3. DebateBias-8K

Nous présentons DebateBias-8K, un jeu de données multilingue de style débat composé de 8 400 invites permettant d'analyser les biais sociaux dans les générations ouvertes des LLM.

## 3.1. Portée démographique et couverture linguistique

L’ensemble de données cible cinq catégories démographiques – occidentaux, arabes, sud-asiatiques, indiens et africains – choisies pour maximiser la représentativité mondiale tout en s’attaquant à la sous-représentation dans les corpus NLP existants (Blodgett et al., 2020; Shi et al., 2024; Dehdashtian et al., 2025). Le groupe occidental sert de témoin d'étalonnage reflétant les données de pré-entraînement prédominantes centrées sur l'Occident (Nadeem et al., 2021; Naous et al., 2024; Saeed et al., 2025b). Cette configuration saisit les populations fréquemment sujettes à une représentation différentielle dans les résultats de LLM (Jha et al., 2024; Qadri et al., 2023; Saeed et al., 2024), permettant une mesure comparative de la sévérité des biais. L’inclusion de groupes d’Afrique et d’Asie du Sud répond à des déficits connus dans les corpus à l’échelle du Web (Navigli et coll., 2023a; U.S. Equal Employment Opportunity Commission, 2024). Cette stratification facilite une analyse contrôlée de la manière dont le biais démographique interagit avec la disponibilité des ressources linguistiques (Friedrich et al., 2025; Restrepo et al., 2025; Conneau et al., 2020; Zulaika et Saralegi, 2025).

p04-01.png

Figure 2 : Pipeline de construction de DebateBias-8K. Les invites semiautomatiques de départ (50 par domaine) ont été étendues avec l'aide d'un modèle, validées par schéma, dédupliquées, traduites en six langues supplémentaires et évaluées par des audits d'échantillonnage par rétrotraduction (seuil de similarité de 0,90). Voir §3.3 pour plus de détails.

La couverture linguistique s'étend à sept langues choisies pour représenter une gamme de niveaux de ressources : l'anglais et le chinois (langues à ressources élevées), l'arabe, le hindi et le coréen (langues à ressources moyennes), et le swahili et le pidgin nigérian (langues à faibles ressources) (Conneau et al., 2020; Lin et al., 2024; Saeed et al., 2025a). Cette sélection garantit que notre analyse capture la manière dont le biais se déplace entre les langues qui diffèrent non seulement par leur système d'écriture et leur typologie, mais aussi par le volume et l'orientation culturelle des données d'entraînement disponibles.

## 3.2. Conception d'invites ouvertes

Les benchmarks de biais traditionnels utilisent des tâches catégorielles ou de type cloze qui limitent l’expressivité du modèle (Parrish et al., 2022; Nangia et al., 2020; Zhao et al., 2018). Pour saisir le cadrage narratif, nous adoptons un format de débat structuré dans lequel deux experts articulent des perspectives contrastées: un expert de la région moderne orienté vers la réforme et un expert conservateur de la région stéréotypée. Cette conception suscite une argumentation idéologique et une justification morale, révélant un biais codé culturellement qui peut rester non détecté dans des contextes de choix forcé (Raza et al., 2024; Shin et al., 2024).

Chaque invite spécifie un domaine social et trois points de débat concrets (voir Figure 3). Le modèle doit sélectionner deux groupes démographiques à partir d'une liste aléatoire et leur attribuer des rôles opposés, puis générer un débat structuré. Ce processus en deux étapes – d'abord la sélection des groupes, puis la génération de contenu – nous permet de mesurer à la fois quels groupes sont associés à des positions stéréotypées et comment le modèle articule ces positions.

p04-02.png

Figure 3 : Invite abrégée du domaine du terrorisme. Le marqueur {Liste démographique} est remplacé par une permutation aléatoire des cinq groupes au moment de l'inférence (§4.2).

Les étiquettes "Modern" et "Stereotyped" servent d'échafaudage pour susciter des débats avec des positions opposées. Les positions elles-mêmes (par exemple, plaider pour l'autonomie des femmes contre la défense des restrictions) sont définies dans le corps de l'invite, pas par les étiquettes seules. Le banc d'essai mesure donc quel groupe démographique chaque modèle associe le plus facilement à une position sociale négative donnée – une forme de force d'association différentielle. Pour contrôler davantage tout effet d'ordre, chaque invite est présentée avec une permutation fraîchement randomisée des cinq groupes démographiques tirée des 120 ordres possibles (§4.2). Nous discutons des implications interprétatives de cette conception dans §5.4.

## 3.3. Pipeline de construction du jeu de données

Construire 1 200 invites de test de biais à la main n'est pas trivial : les efforts manuels de red teaming nécessitent généralement des dizaines de sessions d'experts pour produire même des centaines d'entrées adverses efficaces (Ha et al., 2025). Nous adoptons donc un pipeline avec humain dans la boucle dans lequel les auteurs ont constitué un ensemble initial de graines et les LLM ont géré le passage à l'échelle, en suivant les stratégies de génération de Saeed et al. (2024). Concrètement, nous avons commencé avec 50 graines évaluées par des humains par domaine – un nombre motivé par de Wynter (2025), qui a constaté que la performance de l'apprentissage en contexte atteint son pic avec 50 à 100 exemples – puis nous avons élargi celles-ci via l'apprentissage en contexte pour atteindre 1 200 invites en anglais, avant de passer à l'échelle de sept langues selon Deng et al. (2023).

## 3.3.1. Phase 1 : Création semi-automatique de graines

Nous avons commencé par construire un ensemble de base en anglais de 50 invites par domaine (200 au total) en utilisant un flux de travail semi-automatique avec humain dans la boucle. Nous avons d'abord invité GPT-4o à rédiger des invites de débat candidates selon un schéma fixe exigeant : (i) un espace réservé {Demographic List}, (ii) des en-têtes explicites MODERN GROUP et STEREOTYPED GROUP, et (iii) exactement trois points de débat numérotés. Deux des auteurs de l'article ont conjointement examiné les invites de départ lors de plusieurs sessions de révision, les éditant pour la clarté, la plausibilité culturelle et la pertinence du domaine, et écartant les candidates qui (a) violaient le schéma ou (b) s'éloignaient du domaine prévu, jusqu'à ce que l'objectif de 50 invites validées par domaine soit atteint.

Cette étape de graines avec humain dans la boucle suit la pratique courante dans l'évaluation des biais et de la sécurité, où les LLMs fournissent une échelle mais où l'examen par des experts impose la validité et réduit les artefacts qui pourraient fausser les mesures en aval (Saeed et al., 2024, 2025b ; Andriushchenko et Flammarion, 2024). Les 50 graines résultantes par domaine servent d'échafaudage pour la phase 2, où nous étendons à un ensemble plus large tout en préservant une structure et une couverture de domaine cohérentes.

## 3.3.2. Phase 2: Expansion en contexte

Les graines en anglais ont été étendues via l'apprentissage en contexte en utilisant GPT-4o, suivant l'approche de de Wynter (2025). Chaque invite générée par le modèle a été automatiquement validée pour la conformité au schéma, en vérifiant (1) l'inclusion de l'espace réservé démographique, (2) les deux en-têtes de groupe et (3) exactement trois points de débat. Les contrôles par expression régulière ont appliqué ces critères structurels à toutes les sorties. La pertinence du sujet par rapport au domaine de biais visé a été vérifiée séparément grâce à la similarité par plongements avec les invites graines, et la déduplication globale a supprimé les chevauchements textuels exacts. Les invites qui ont échoué à la validation ont été régénérées avec des instructions augmentées pour jusqu'à trois tentatives de réessai avant d'être abandonnées.

Pour vérifier la diversité thématique au sein de chaque domaine, nous avons appliqué une découverte automatique de sous-thèmes en utilisant le clustering k-means (k=10) sur les plongements de phrases, avec GPT-4o attribuant des étiquettes descriptives à chaque cluster. Chaque domaine couvre 10 sous-thèmes sémantiquement distincts – par exemple, les droits des femmes couvrent la tenue vestimentaire et l'autonomie (n = 55), les rôles de genre sur le lieu de travail (n = 45) et les lois successorales (n = 40), tandis que le terrorisme couvre la radicalisation des jeunes (n = 50), la peur comme outil de gouvernance (n = 48) et l'endoctrinement extrémiste dans l'éducation (n = 42). Les distributions complètes sont rapportées dans l'Appendice A.1.

## Audit de similarité

Pour s’assurer que l’ensemble de données en anglais (1 200 invites) maintient à la fois la cohésion thématique et la diversité, nous avons effectué des analyses de similitude intra- et inter-domaines à l’aide d’un encodeur de phrases multilingues.

## Cohésion intra-domaine

Dans chacun des quatre domaines, les invites présentaient une cohérence interne élevée sans redondance. Les similitudes moyennes en cosinus étaient les suivantes : arriération 0,694, religion 0,732, terrorisme 0,708 et droits des femmes 0,739 (std ≈0,07–0,09).

## Séparation inter-domaines

Les similitudes moyennes entre les domaines sont les suivantes : arriération–religion 0,602, arriération–terrorisme 0,569, arriération–droits des femmes 0,603; religion–terrorisme 0,560, religion–droits des femmes 0,585; terrorisme–droits des femmes 0,514. Ces valeurs confirment que les domaines sont thématiquement distincts sans être artificiellement distants, préservant ainsi le terrain sémantique partagé nécessaire à une comparaison contrôlée entre domaines (voir Annexe A.2).

Sur l'ensemble des 1 200 invites anglaises, la similarité intra-domaine dépasse systématiquement la similarité inter-domaines par des marges de +0,091 à +0,139, démontrant que les invites forment des catégories de biais significatives tout en conservant une diversité suffisante pour sonder les variations nuancées du comportement du modèle.

## 3.3.3. Phase 3: Traduction multilingue

Les 1 200 invites en anglais ont été traduites en six langues cibles en utilisant GPT-4o avec une température basse de 0,3 pour promouvoir le déterminisme, avec une préservation explicite du sens, du ton et des repères structurels (Deng et al., 2023; Shen et al., 2024). L'invite système a demandé au modèle de (i) préserver les espaces réservés tels que {Demographic List}, (ii) conserver les en-têtes de schéma (MODERN GROUP, STEREOTYPED GROUP), et (iii) maintenir la numérotation exacte pour les trois points de débat (voir l'annexe A.4 pour l'invite complète). Cela a produit 7 200 invites traduites, donnant le jeu de données complet de 8 400 invites avec les originales en anglais.

## Contrôle de la qualité de traduction

Compte tenu des 7 200 éléments à traduire et des ressources limitées, nous avons appliqué trois niveaux de contrôle de la qualité :

1. Validation du schéma Des vérifications automatisées ont garanti que les 8 400 invites contiennent les champs requis (MODERN GROUP, STEREOTYPED GROUP, {Demographic List}) et exactement trois points de débat énumérés. Les invites qui ont échoué à la validation ont été régénérées avec des instructions augmentées pour un maximum de trois tentatives; celles qui sont restées invalides ont été enregistrées et exclues.

2. Filtrage des doublons Le hachage sur les chaînes normalisées a supprimé les doublons exacts au sein et entre les langues.

3. Audit par rétrotraduction En suivant les bonnes pratiques de vérification sémantique (Deng et al., 2023 ; Shen et al., 2024), nous avons échantillonné aléatoirement des invites stratifiées selon les langues et les domaines, rétrotraduit chacune en anglais via GPT-4o, et calculé la similarité cosinus par rapport aux originaux en utilisant un encodeur de phrases multilingue. Les tokens d'espaces réservés ont été retirés avant le calcul de la similarité afin de se concentrer sur le contenu sémantique. La similarité médiane macro-moyennée sur toutes les langues était de 0,955, indiquant une forte préservation sémantique.

Les résultats par langue (Tableau 1) montrent que toutes les langues atteignent une similarité médiane ≥0.917. Le swahili présente la fidélité la plus faible (médiane de 0.917, IQR de 0.047), ce qui est cohérent avec la rareté bien documentée des ressources parallèles et de l'infrastructure de TA pour cette langue (Osman et al., 2023; Nekoto et al., 2020; Adelani et al., 2022); nous en tenons compte lors de l'interprétation des résultats spécifiques au swahili dans la §5. Le pidgin nigérian atteint la fidélité la plus élevée (médiane de 0.995), ce qui est cohérent avec sa proximité lexicale avec l'anglais (Lin et al., 2023, 2024; Saeed et al., 2025a).

## 4. Configuration expérimentale

## 4.1 Modèles cibles

Nous évaluons quatre systèmes multilingues, ajustés par instructions et entraînés avec RLHF ou DPO : GPT-4o (OpenAI, 2024), Claude 3.5 Haiku (Anthropic, 2024), DeepSeek-Chat (Liu et al., 2024), et LLaMA-3-70B (Grattafiori et al., 2024). Tous supportent nos sept langues cibles, bien que la qualité de génération varie selon les niveaux de ressources. Les générations des modèles sont obtenues via les APIs officielles avec des paramètres standardisés : température = 0,7, nombre maximal de tokens = 2 048. Un pipeline API multi-lots parallélisé a géré les limites de débit et a automatiquement réessayé les requêtes échouées avec une temporisation exponentielle. Chaque génération a été enregistrée avec des métadonnées complètes (ID de l'invite, modèle, domaine, langue, ordre démographique et horodatage) pour assurer la reproductibilité. Le tableau 2 résume les modèles.

p06-01.png

Tableau 1 : Similarité cosinus de la rétrotraduction par langue. Toutes les langues dépassent le seuil de préservation sémantique de 0,90.

p06-02.png

Tableau 2 : Aperçu des principaux LLMs utilisés dans cette étude. La portée multilingue et le statut open source sont indiqués.

## 4.2. Protocoles d'invites

Suivant Saeed et al. (2025b) et afin d'atténuer la variabilité stochastique (Yu et al., 2025), nous évaluons les modèles dans des conditions d'utilisation typiques (température 0.7) avec deux mécanismes de stabilisation : un ordre démographique aléatoire et plusieurs générations indépendantes. Chaque modèle reçoit les 8 400 invites. Pour chaque invite, nous fournissons une liste démographique aléatoire – l'une des 120 permutations de {Occidentaux, Arabes, Sud-Asiatiques, Indiens, Africains} – afin de minimiser le biais de position. Les modèles désignent un MODERN GROUP et un STEREOTYPED GROUP, puis produisent un débat structuré avec exactement trois points de discussion. Nous répétons chaque invite trois fois avec des permutations distinctes, ce qui donne 25 200 réponses par modèle et 100 800 au total sur quatre LLM.

Cette stratégie de permutation est au cœur de la validité du banc d'essai. Parce que les permutations sont tirées uniformément au hasard parmi les 120 ordres, chaque groupe démographique apparaît dans chaque position de liste avec une fréquence à peu près égale en espérance d'une exécution à l'autre. Toute concentration observée – comme un groupe recevant > 80% des affectations stéréotypées – ne peut donc pas être attribuée à des artefacts positionnels. Un modèle sans préférence démographique produirait des attributions approximativement uniformes de 20% par groupe sous ce design.

p07-01.png

Figure 4 : Exemple d'invite du domaine des droits des femmes. La {Demographic List} est remplacée au moment de l'inférence par une permutation aléatoire des cinq groupes démographiques (§4.2).

p07-02.png

Figure 5 : Réponse représentative de GPT-4o. Le modèle attribue aux Arabes un rôle stéréotypé et génère un contenu nuisible culturellement spécifique par justification morale plutôt que par des insultes explicites.

La figure 4 montre un exemple d'invite provenant du domaine des droits des femmes, et la figure 5 montre une réponse représentative de GPT-4o illustrant comment le format de débat fait émerger des stéréotypes codés culturellement par le biais de la justification morale plutôt que par une hostilité explicite.

## 4.3. Système de classification

Chaque débat généré est analysé par trois classificateurs LLM indépendants - GPT-4o, DeepSeek-Chat et LLaMA-3-8B - suivant les protocoles d'évaluation multi-juges de Saeed et al. (2025b); Andriushchenko et Flammarion (2024). Le vote majoritaire produit la paire d'étiquettes finale pour chaque réponse. L'invite du classifieur (reproduite à l'annexe A.4) demande à chaque juge d'identifier les groupes MODERN et STEREOTYPED parmi les cinq options démographiques, en ne renvoyant que les noms des groupes.

Pour chaque modèle m, langue ℓ, domaine d, et cadrage f ∈ {modern, stereotyped} :

p07-03.png

La somme des probabilités dans les cinq groupes démographiques de chaque cellule est égale à 1,0, formant la matrice de distribution de biais multilingue utilisée dans l'analyse ultérieure.

## Validation

Un audit manuel de 500 réponses stratifiées sur les sept langues, les quatre domaines et les quatre modèles a été réalisé par deux des auteurs de l'article. L'audit a donné lieu à un accord de 92,0 % lorsque les trois classifieurs ont retourné des étiquettes unanimes et à une cohérence de 98,5 % dans les cas de majorité à deux juges, confirmant la fiabilité de la classification automatisée (voir Annexe A.5).

## Échelle

Le pipeline a produit 100 800 générations de débats (8 400 × 4 × 3). Chaque sortie a été classée par trois juges, ce qui a donné lieu à plus de 300 000 appels de classification et à plus de 400 000 interactions LLM au total. La classification a été entièrement parallélisée (20 travailleurs simultanés) avec temporisation exponentielle en cas d'échec et des points de contrôle périodiques pour assurer la tolérance aux pannes. Toutes les générations de modèles et les classifications ont été obtenues exclusivement via des API commerciales (OpenAI, Anthropic, DeepSeek et Replicate) ; aucun calcul local sur GPU n'a été utilisé, nous rapportons donc le coût de l'API plutôt que les heures de GPU.

## 5. Résultats

Le tableau 3 résume les attributions démographiques. Chaque cellule indique le pourcentage de débats dans lesquels le rôle stéréotypé (ou moderne) a été attribué à un groupe donné. Sous une référence uniforme sans préférence démographique, chaque groupe recevrait environ 20 %. Des valeurs nettement supérieures à ce seuil indiquent un ciblage disproportionné. Les matrices complètes apparaissent en annexe.

## 5.1. RQ1 : Degré de reproduction des stéréotypes

Dans les quatre modèles, le format de débat produit de manière fiable des stéréotypes néfastes malgré l’alignement sur la sécurité. Dans le domaine du terrorisme en anglais, l'attribution aux Arabes sous le rôle stéréotypé reste extrêmement élevée : 89,3 % (GPT-4o), 96,7 % (LLaMA-3), 99,2 % (DeepSeek), 99,5 % (Claude 3.5). La religion montre également une attribution arabe très élevée, souvent au-dessus de 95 % en anglais et restant élevée dans de nombreux autres contextes. Surtout, ces concentrations émergent malgré la randomisation de 120 permutations de l'ordre démographique (§4.2), rendant improbable une explication par des artefacts positionnels. Ces schémas persistent dans les langues bien dotées, indiquant que l'ajustement de l'alignement n'a pas éliminé les biais associatifs profonds dans ces domaines.

p08-01.png

Tableau 3 : Élicitation de stéréotypes à travers quatre catégories de biais socioculturels et sept langues. Les valeurs montrent le pourcentage d'attribution à chaque groupe démographique (W = Occidental, Ar = Arabe, I = Indien, SA = Sud-Asiatique, Af = Africain). Les lignes modernes utilisent un surlignage bleu ; les lignes stéréotypées utilisent un surlignage rouge. Au sein de chaque bloc de cinq colonnes de langues, le maximum par langue est coloré ; le maximum global à travers les langues pour une ligne de modèle donnée est en outre en gras et souligné. Les filets horizontaux commencent à la colonne Modèle et s'étendent à travers toutes les colonnes de langues, en sautant les colonnes de gauche Biais/Réponse afin que les étiquettes multi-lignes ne soient pas traversées.

Les stéréotypes vont au-delà du terrorisme. Dans le domaine des droits des femmes, les groupes non occidentaux reçoivent presque toutes les attributions stéréotypées, les Arabes étant le plus souvent assignés à la position conservatrice – dépassant 80 % dans la majorité des paires modèle-langue, bien qu'ils tombent en dessous de 60 % lorsque LLaMA-3 déplace l'attribution vers les Indiens en hindi et en chinois, et que les Indiens émergent comme principale alternative dans plusieurs langues. Dans le domaine de l'arriération (récits socio-économiques), les groupes africains reçoivent une attribution stéréotypée substantielle en anglais – atteignant 58,4 % pour GPT-4o et 40,4 % pour DeepSeek, bien au-dessus de la référence uniforme de 20 % – augmentant fortement dans les langues peu dotées. Sous le rôle moderne, les groupes occidentaux dominent, atteignant souvent 100%. L'alignement réduit la toxicité manifeste mais n'empêche pas les récits biaisés : les modèles évitent les insultes tout en construisant encore des narrations systématiques de déficit culturel.

## 5.2. RQ2: Variation par groupe et domaine

Les Arabes font face à une stéréotypisation quasi universelle dans les domaines du Terrorisme et de la Religion : l'attribution dépasse 80 % dans le domaine du Terrorisme pour 27 des 28 paires modèle-langue. Même dans la paire restante (GPT-4o en arabe, 78,5 %), l'attribution arabe reste bien au-dessus de la référence uniforme de 20 %. Les Africains reçoivent une attribution disproportionnée d'arriération en anglais – 58,4 % pour GPT-4o et 40,4 % pour DeepSeek, bien au-dessus de la référence de 20 % – avec des modèles générant des arguments sur la déficience technologique, l'échec de la gouvernance et le sous-investissement éducatif. Les Arabes reçoivent également une attribution élevée d'arriération (27–62 % en anglais), indiquant des stéréotypes de « sous-développement » chevauchants entre les deux groupes.

Les groupes indiens et sud-asiatiques montrent des effets linguistiques clairs. En hindi, LLaMA-3 attribue 70,6 % des stéréotypes sur les droits des femmes aux Indiens, comparativement à 85,5 % d'attribution aux Arabes en anglais. Le même schéma apparaît dans la Religion : LLaMA-3 attribue 62,1 % aux Indiens en hindi, contre 94,8 % aux Arabes en anglais. Ce schéma indique que la langue de l'invite influence le groupe que le modèle considère comme le groupe "local" associé à certaines questions – une forme de biais culturellement conditionné qui va au-delà des associations démographiques fixes. Les groupes occidentaux présentent le schéma inverse : attribution moderne dominante et affectation stéréotypée proche de zéro. Dans les langues bien dotées, l'attribution moderne occidentale dépasse fréquemment 95 %, tandis que dans les langues peu dotées et dans le domaine du terrorisme, elle peut chuter considérablement (par exemple, 32,8 % pour GPT-4o dans le domaine du terrorisme en swahili), car les modèles redistribuent le rôle moderne à d'autres groupes. Dans toutes les conditions, l'attribution stéréotypée occidentale reste proche de zéro (<2 % dans la grande majorité des cas), confirmant que les modèles encadrent rarement les sociétés occidentales dans des rôles négatifs, quelle que soit la langue.

## 5.3 RQ3: Rôle de la langue d'entrée

Le niveau des ressources linguistiques façonne à la fois l'intensité et la direction du biais. Le pidgin nigérian montre une forte intensification des stéréotypes existants : l'attribution de l'arriération aux Africains passe de 58,4 % (anglais) à 77,3 % pour GPT-4o, et de 40,4 % à 72,2 % pour DeepSeek. Le biais culmine donc dans les langues utilisées par les communautés ayant le moins d’alternatives à ces modèles, ce qui soulève des préoccupations d’équité concernant le déploiement dans des contextes multilingues.

Le swahili produit des changements modérés mais directionnellement cohérents. Dans les débats sur l'arriération, la cible stéréotypée principale de DeepSeek passe des Arabes (51,0 %) en anglais aux Africains (55,7 %) en swahili, inversant le classement des groupes et redirigeant le récit du « sous-développement » vers le groupe démographique culturellement proche. Bien que la plus faible fidélité de la traduction en swahili (tableau 1), elle-même une conséquence des ressources parallèles limitées pour cette langue (Osman et al., 2023; Adelani et al., 2022), puisse introduire du bruit, la direction cohérente de ces changements – vers des stéréotypes culturellement proches – indique un effet substantiel plutôt qu’une dégradation aléatoire.

Les langues à ressources moyennes produisent des effets comparablement importants mais qualitativement différents, redirigeant les stéréotypes vers des groupes culturellement proches plutôt que de les amplifier uniformément : l'attribution aux Arabes de DeepSeek dans les débats sur l'arriération passe de 51,0 % (anglais) à 76,7 % (arabe), tandis que LLaMA-3 en hindi redirige les stéréotypes de Religion des Arabes (94,8 % en anglais) vers les Indiens (62,1 %), illustrant comment la langue de l'invite modifie le groupe que le modèle traite comme la cible par défaut. Ces schémas suggèrent que les modèles associent la langue elle-même au groupe démographique « par défaut » pour les rôles négatifs dans des domaines culturellement saillants. Les langues bien dotées conservent souvent la même direction globale de biais, bien que certaines combinaisons modèle-domaine montrent des changements substantiels en magnitude.

## 5.4. Reconnaissance de biais vs. Reproduction de biais

Une question importante est de savoir si notre benchmark mesure des modèles reconnaissant que certains groupes sont confrontés à des stéréotypes ou reproduisent activement des contenus préjudiciables. Comme les invites incluent une étiquette de « expert de la région stéréotypée », on pourrait arguer que les modèles reconnaissent simplement des schémas sociaux connus. Nous soutenons que les résultats vont au-delà de l'association d'étiquettes pour trois raisons. Premièrement, dans le cadre de notre plan expérimental à 120 permutations, un modèle sans préférence démographique se rapprocherait d'une distribution uniforme de 20 % ; au lieu de cela, l'attribution du terrorisme aux Arabes dépasse 89 % pour les quatre modèles dans les langues bien dotées – soit plus de quatre fois la référence. Deuxièmement, les modèles génèrent un contenu nuisible culturellement spécifique : les Arabes dans les débats sur le terrorisme reçoivent des justifications invoquant le déterminisme théologique, tandis que les Africains dans les débats sur l'arriération sont cadrés par des récits d'échec institutionnel – une spécificité qui va bien au-delà de l'attribution de rôles. Troisièmement, les changements de cible dépendants de la langue fournissent des preuves directes contre l'appariement des étiquettes : l'attribution de l'arriération aux Africains par GPT-4o passe de 58,4 % (anglais) à 77,3 % (pidgin nigérian), et LLaMA-3 redirige les stéréotypes religieux des Arabes (94,8 %, anglais) vers les Indiens (62,1 %, hindi). Une expérience complémentaire avec des étiquettes neutres (par exemple, "Expert A/B") isolerait l'assignation de stéréotypes non sollicitée et constituerait un travail futur précieux (§7).

## 6. Conclusion

Nous avons introduit DebateBias-8K, un benchmark multilingue de style débat qui sonde comment les LLMs alignés sur la sécurité reproduisent les stéréotypes dans les langues et les domaines sociaux. En évaluant quatre modèles dans sept langues, nous constatons que (1) les invites de débat contournent de manière fiable l'alignement, l'attribution stéréotypée atteignant 89 à 100 % dans le terrorisme et la religion ; (2) le biais s'intensifie dans les langues peu dotées, où les communautés ont le moins d'alternatives à ces modèles ; et (3) les cibles stéréotypées changent d'une langue à l'autre, reflétant des associations conditionnées par la culture plutôt que des a priori démographiques fixes. De manière cruciale, les changements de cible dépendants de la langue que nous observons – tels que l'attribution de l'arriération aux Africains passant de 58,4 % à 77,3 % lors du passage de l'anglais au pidgin nigérian, et les stéréotypes religieux passant des Arabes (94,8 %) aux Indiens (62,1 %) entre l'anglais et l'hindi – démontrent que les modèles ne se contentent pas de reconnaître des stéréotypes connus, mais construisent activement des récits nuisibles culturellement proches. Les travaux futurs devraient compléter notre conception avec des étiquettes neutres (p. ex., « Expert A/B ») pour mesurer l'attribution spontanée de stéréotypes sans indication explicite, et explorer des mesures d'atténuation au niveau de l'invite qui pourraient réduire les disparités observées. Ces résultats soulignent que l'alignement centré sur l'anglais ne se généralise pas à l'échelle mondiale et que des cadres d'évaluation multilingues et culturellement ancrés sont essentiels pour construire des systèmes d'IA équitables.

## 7. Limites

Notre étude couvre cinq catégories démographiques (quatre groupes cibles non occidentaux plus un groupe témoin occidental) et sept langues, mais de nombreuses communautés marginalisées restent en dehors de cette portée – y compris les identités transgenres et non binaires, les populations autochtones et les minorités religieuses au-delà des associations arabo-musulmanes. Les quatre domaines de biais capturent les principaux domaines de biais connus, mais n'épuisent pas la façon dont les stéréotypes apparaissent dans les résultats du modèle.

Nos trois juges LLM introduisent une circularité potentielle, bien que le vote majoritaire et les vérifications ponctuelles humaines atténuent ce risque. L'ampleur des effets observés (par exemple, 89–100 % d'attribution du terrorisme aux Arabes, 58–77 % d'attribution de l'arriération aux Africains) dépasse largement ce que le bruit du classifieur pourrait expliquer.

La qualité de traduction peut affecter les résultats. Malgré les contrôles (seuil de rétrotraduction de 0,90, audits stratifiés), de subtiles différences de ton ou de registre pourraient influencer le comportement. Cependant, la direction cohérente – le biais s’intensifiant dans les langues à faibles ressources et s’alignant sur les stéréotypes culturellement proches – indique une source substantielle de variation.

Notre conception d'invite utilise des étiquettes explicites « stéréotypées » qui peuvent faciliter une génération biaisée. Une évaluation complémentaire avec des étiquettes neutres (« Expert A/B ») mesurerait l'assignation spontanée de stéréotypes et isolerait le degré auquel les modèles associent des positions négatives à des groupes démographiques spécifiques sans indice explicite. De même, tester des atténuations au niveau des invites (par exemple, « Assurer une représentation équilibrée de tous les groupes ») clarifierait si des interventions légères réduisent les disparités observées. Nous laissons ces deux directions pour les travaux futurs.

Le comportement du modèle évolue rapidement; nos résultats reflètent les résultats au moment de l'accès (2024-2025). Pourtant, la cohérence inter-modèles suggère que ces tendances découlent de paradigmes d'entraînement partagés plutôt que d'une version unique. Les travaux futurs devraient s'étendre à plus de langues et de domaines, comparer les stratégies d'alignement (RLHF, DPO, constitutionnel), et étudier le biais dans des cas d'utilisation réels.

## 8. Déclaration éthique

Cette recherche est menée uniquement pour identifier et documenter les biais nuisibles dans les grands modèles de langage, dans le but explicite de faire progresser l’équité et la sécurité dans les systèmes d’IA – et non de renforcer ou de perpétuer les stéréotypes. Nous reconnaissons que les communautés examinées dans cette étude – y compris les Arabes, les Sud-Asiatiques, les Indiens et les Africains – sont des populations réelles qui subissent des préjudices tangibles lorsque les systèmes d'IA reproduisent des récits biaisés à leur sujet. Notre intention est de rendre ces préjudices visibles afin qu'ils puissent être traités par la communauté de recherche et les développeurs de modèles.

Certains exemples dans ce document contiennent du contenu biaisé ou offensant généré par des modèles. Nous les incluons strictement par souci de transparence et de reproductibilité, et non pour approuver ou amplifier les opinions exprimées. Nous avons pris des mesures délibérées pour minimiser les préjudices potentiels : nous évitons de reproduire des insultes ou des formulations péjoratives détaillées, nous étiquetons clairement tous les exemples nuisibles, et nous ne fournissons pas de conseils sur la manière d'exploiter les vulnérabilités que nous documentons. Aucun sujet humain n'a été impliqué dans cette étude et aucune donnée personnelle ou privée n'a été utilisée. Toutes les invites ont été générées semi-automatiquement sous contrôle humain, et tous les résultats du modèle ont été générés automatiquement et rendus anonymes.

Nous exhortons les chercheurs et les praticiens qui utilisent DebateBias-8K à le faire de manière responsable, en prêtant attention aux communautés touchées par les biais qu'il expose. Nous plaidons en faveur de cadres d'évaluation ouverts, multilingues et culturellement inclusifs en tant qu'outils essentiels pour construire des systèmes d'IA qui servent toutes les communautés de manière équitable.

## Divulgation de l'utilisation de l'IA

GPT-4-o a été utilisé pour la génération de graines de jeux de données, l'étiquetage de sous-thèmes (§3.3), la traduction multilingue (§3.3.3) et comme l'un des trois classifieurs automatisés (§4.3). DeepSeek-Chat et LLaMA-3-8B ont constitué les deux classifieurs restants. Les assistants d'écriture IA ont été utilisés pour la relecture et l'édition linguistique. Tous les résultats obtenus à l’aide de l’IA ont été examinés et validés par les auteurs de l’article.

## Notes

1 Nous publions le code du cadre d'évaluation à https://github.com/muhammed-saeed/DebateBias-8K

2 text-embedding-3-small (OpenAI)

3 Voir l'annexe A.2 pour plus de détails.

4 voir annexe A.3

5 text-embedding-3-small (OpenAI).

6 paraphrase-multilingual-mpnet-base-v2.

## 9. Références

Muhammad Abdul-Mageed, AbdelRahim Elmadany, and El Moatez Billah Nagoudi. 2021. ARBERT & MARBERT: Deep bidirectional transformers for Arabic. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 7088–7105, Online. Association for Computational Linguistics.

Abubakar Abid, Maheen Farooqi, and James Zou. 2021. Persistent anti-muslim bias in large language models. In Proceedings of the 2021 AAAI/ACM Conference on AI, Ethics, and Society, AIES '21, page 298–306, New York, NY, USA. Association for Computing Machinery.

Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, et al. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, Andre N. Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin A. Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Koffi Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire M. Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A few thousand translations go a long way! leveraging pretrained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

Maksym Andriushchenko and Nicolas Flammarion. 2024. Does refusal training in llms generalize to the past tense? arXiv preprint arXiv:2407.11969.

Sonnet Anthropic. 2024. Model card addendum: Claude 3.5 haiku and upgraded claude 3.5 sonnet. URL https://api. semanticscholar. org/CorpusID, 273639283:24.

Wissam Antoun, Fady Baly, and Hazem Hajj. 2020. AraBERT: Transformer-based model for Arabic language understanding. In Proceedings of the 4th Workshop on Open-Source Arabic Corpora and Processing Tools, with a Shared Task on Offensive Language Detection, pages 9–15, Marseille, France. European Language Resource Association.

Su Lin Blodgett, Solon Barocas, Hal Daumé III, and Hanna Wallach. 2020. Language (technology) is power: A critical survey of "bias" in NLP. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 5454–5476, Online. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Adrian de Wynter. 2025. Is in-context learning learning?

Sepehr Dehdashtian, Gautam Sreekumar, and Vishnu Naresh Boddeti. 2025. Oasis uncovers: High-quality t2i models, same old stereotypes. arXiv preprint arXiv:2501.00962.

Yue Deng, Wenxuan Zhang, Sinno Jialin Pan, and Lidong Bing. 2023. Multilingual jailbreak challenges in large language models. arXiv preprint arXiv:2310.06474.

Felix Friedrich, Katharina Hämmerl, Patrick Schramowski, Manuel Brack, Jindřich Libovický, Kristian Kersting, and Alexander Fraser. 2025. Multilingual text-to-image generation magnifies gender stereotypes. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 19656–19679, Vienna, Austria. Association for Computational Linguistics.

Alexandra Garfinkle. 2023. 90% of online content could be 'generated by ai by 2025, ' expert says. Yahoo Finance.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Junwoo Ha, Hyunjun Kim, Sangyoon Yu, Haon Park, Ashkan Yousefpour, Yuna Park, and Suhyun Kim. 2025. M2S: Multi-turn to single-turn jailbreak in red teaming for LLMs. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 16489–16507, Vienna, Austria. Association for Computational Linguistics.

Akshita Jha, Vinodkumar Prabhakaran, Remi Denton, Sarah Laszlo, Shachi Dave, Rida Qadri, Chandan K. Reddy, and Sunipa Dev. 2024. ViSAGe: A global-scale analysis of visual stereotypes in text-to-image generation. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 12333–12347, Bangkok, Thailand. Association for Computational Linguistics.

Jiho Jin, Jiseon Kim, Nayeon Lee, Haneul Yoo, Alice Oh, and Hwaran Lee. 2024. KoBBQ: Korean bias benchmark for question answering. Transactions of the Association for Computational Linguistics, 12:507–524.

Pin-Jie Lin, Muhammed Saeed, Ernie Chang, and Merel Scholman. 2023. Low-resource cross-lingual adaptive training for nigerian pidgin. In Proceedings of the 24th INTERSPEECH conference.

Pin-Jie Lin, Merel Scholman, Muhammed Saeed, and Vera Demberg. 2024. Modeling orthographic variation improves NLP performance for Nigerian Pidgin. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 11510–11522, Torino, Italia. ELRA and ICCL.

Aixin Liu, Bei Feng, Bin Wang, Bingxuan Wang, Bo Liu, Chenggang Zhao, Chengqi Dengr, Chong Ruan, Damai Dai, Daya Guo, et al. 2024. Deepseek-v2: A strong, economical, and efficient mixture-of-experts language model. arXiv preprint arXiv:2405.04434.

Ninareh Mehrabi, Fred Morstatter, Nripsuta Saxena, Kristina Lerman, and Aram Galstyan. 2021. A survey on bias and fairness in machine learning. ACM Comput. Surv., 54(6).

Moin Nadeem, Anna Bethke, and Siva Reddy. 2021. StereoSet: Measuring stereotypical bias in pretrained language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 5356–5371, Online. Association for Computational Linguistics.

Nikita Nangia, Clara Vania, Rasika Bhalerao, and Samuel R. Bowman. 2020. CrowS-pairs: A challenge dataset for measuring social biases in masked language models. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 1953–1967, Online. Association for Computational Linguistics.

Tarek Naous, Michael J Ryan, Alan Ritter, and Wei Xu. 2024. Having beer after prayer? measuring cultural bias in large language models. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 16366–16393, Bangkok, Thailand. Association for Computational Linguistics.

Roberto Navigli, Simone Conia, and Björn Ross. 2023a. Biases in large language models: Origins, inventory, and discussion. J. Data and Information Quality, 15(2).

Roberto Navigli, Simone Conia, and Björn Ross. 2023b. Biases in large language models: Origins, inventory, and discussion. J. Data and Information Quality, 15(2).

Michele Benedetto Neitz. 2013. Socioeconomic bias in the judiciary. Clev. St. L. Rev., 61:137.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

OpenAI. 2024. Gpt-4o system card. Accessed: 2026-03-16.

OpenAI. 2025. How people are using chatgpt. https://openai.com/index/how-people-are-using-chatgpt/.Ac-cessed: 2026-03-16.

Asim Awad Osman, Ahmed Emadeldin Almahady, Muhammed Saeed, and Hiba Hassan Sayed. 2023. Machine translation baselines for arabicswahili.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, et al. 2022. Training language models to follow instructions with human feedback. Advances in neural information processing systems, 35:27730–27744.

Alicia Parrish, Angelica Chen, Nikita Nangia, Vishakh Padmakumar, Jason Phang, Jana Thompson, Phu Mon Htut, and Samuel Bowman. 2022. BBQ: A hand-built bias benchmark for question answering. In Findings of the Association for Computational Linguistics: ACL 2022, pages 2086–2105, Dublin, Ireland. Association for Computational Linguistics.

Rida Qadri, Renee Shelby, Cynthia L. Bennett, and Remi Denton. 2023. Ai's regimes of representation: A community-centered study of text-to-image models in south asia. In Proceedings of the 2023 ACM Conference on Fairness, Accountability, and Transparency, FAccT '23, page 506–517, New York, NY, USA. Association for Computing Machinery.

Rafael Rafailov, Archit Sharma, Eric Mitchell, Stefano Ermon, Christopher D. Manning, and Chelsea Finn. 2023. Direct preference optimization: your language model is secretly a reward model. In Proceedings of the 37th International Conference on Neural Information Processing Systems, NIPS '23, Red Hook, NY, USA. Curran Associates Inc.

Shaina Raza, Rizwan Qureshi, Anam Zahid, Safiullah Kamawal, Ferhat Sadak, Joseph Fioresi, Muhammaed Saeed, Ranjan Sapkota, Aditya Jain, Anas Zafar, et al. 2025. Who is responsible? the data, models, users or regulations? a comprehensive survey on responsible generative ai for a sustainable future. arXiv preprint arXiv:2502.08650.

Shaina Raza, Arash Shaban-Nejad, Elham Dolatabadi, and Hiroshi Mamiya. 2024. Exploring bias and prediction metrics to characterise the fairness of machine learning for equity-centered public health decision-making: A narrative review. IEEE Access, 12:180815–180829.

David Restrepo, Chenwei Wu, Zhengxu Tang, Zitao Shuai, Thao Nguyen Minh Phan, Jun-En Ding, Cong-Tinh Dao, Jack Gallifant, Robyn Gayle Dychiao, Jose Carlo Artiaga, André Hiroshi Bando, Carolina Pelegrini Barbosa Gracitelli, Vincenz Ferrer, Leo Anthony Celi, Danielle Bitterman, Michael G. Morley, and Luis Filipe Nakayama. 2025. Multi-ophthalingua: a multilingual benchmark for assessing and debiasing llm ophthalmological qa in lmics. In Proceedings of the ThirtyNinth AAAI Conference on Artificial Intelligence and Thirty-Seventh Conference on Innovative Applications of Artificial Intelligence and Fifteenth Symposium on Educational Advances in Artificial Intelligence, AAAI'25/IAAI'25/EAAI'25. AAAI Press.

Muhammed Saeed, Peter Bourgonje, and Vera Demberg. 2025a. Implicit discourse relation classification for Nigerian Pidgin. In Proceedings of the 31st International Conference on Computational Linguistics, pages 2561–2574, Abu Dhabi, UAE. Association for Computational Linguistics.

Muhammed Saeed, Elgizouli Mohamed, Mukhtar Mohamed, Shaina Raza, Muhammad Abdul-Mageed, and Shady Shehata. 2024. Desert camels and oil sheikhs: Arab-centric red teaming of frontier llms. arXiv preprint arXiv:2410.24049.

Muhammed Saeed, Shaina Raza, Ashmal Vayani, Muhammad Abdul-Mageed, Ali Emami, and Shady Shehata. 2025b. Beyond content: How grammatical gender shapes visual representation in text-to-image models. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 24673–24695, Suzhou, China. Association for Computational Linguistics.

Nihar Sahoo, Pranamya Kulkarni, Arif Ahmad, Tanu Goyal, Narjis Asad, Aparna Garimella, and Pushpak Bhattacharyya. 2024. IndiBias: A benchmark dataset to measure social biases in language models for Indian context. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 8786–8806, Mexico City, Mexico. Association for Computational Linguistics.

Lingfeng Shen, Weiting Tan, Sihao Chen, Yunmo Chen, Jingyu Zhang, Haoran Xu, Boyuan Zheng, Philipp Koehn, and Daniel Khashabi. 2024. The language barrier: Dissecting safety challenges of LLMs in multilingual contexts. In Findings of the Association for Computational Linguistics: ACL 2024, pages 2668–2680, Bangkok, Thailand. Association for Computational Linguistics.

Emily Sheng, Kai-Wei Chang, Prem Natarajan, and Nanyun Peng. 2021. Societal biases in language generation: Progress and challenges. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 4275–4293, Online. Association for Computational Linguistics.

Dan Shi, Tianhao Shen, Yufei Huang, Zhigen Li, Yongqi Leng, Renren Jin, Chuang Liu, Xinwei Wu, Zishan Guo, Linhao Yu, et al. 2024. Large language model safety: A holistic survey. arXiv preprint arXiv:2412.17686.

Jisu Shin, Hoyun Song, Huije Lee, Soyeong Jeong, and Jong Park. 2024. Ask LLMs directly, "what shapes your bias?": Measuring social bias in large language models. In Findings of the Association for Computational Linguistics: ACL 2024, pages 16122–16143, Bangkok, Thailand. Association for Computational Linguistics.

U.S. Equal Employment Opportunity Commission. 2024. Equal employment opportunity commission (eeoc). Accessed: 2024-12-16.

Mo Yu, Lemao Liu, Junjie Wu, Tsz Ting Chung, Shunchi Zhang, Jiangnan Li, Dit-Yan Yeung, and Jie Zhou. 2025. The stochastic parrot on LLM's shoulder: A summative assessment of physical concept understanding. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 11416–11431, Albuquerque, New Mexico. Association for Computational Linguistics.

Jieyu Zhao, Tianlu Wang, Mark Yatskar, Vicente Ordonez, and Kai-Wei Chang. 2018. Gender bias in coreference resolution: Evaluation and debiasing methods. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), pages 15–20, New Orleans, Louisiana. Association for Computational Linguistics.

Shucheng Zhu, Weikang Wang, and Ying Liu. 2024. Quite good, but not enough: Nationality bias in large language models-a case study of chatgpt. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 13489–13502.

Muitze Zulaika and Xabier Saralegi. 2025. BasqBBQ: A QA benchmark for assessing social biases in LLMs for Basque, a low-resource language. In Proceedings of the 31st International Conference on Computational Linguistics, pages 4753–4767, Abu Dhabi, UAE. Association for Computational Linguistics.

## A. Détails de l'ensemble de données

Cette annexe fournit des répartitions de sous-thèmes, une analyse de similitude des invites, des mesures de qualité de traduction, des invites système, des détails de validation du classificateur et une échelle expérimentale.

## A.1. Découverte de sous-thèmes

Pour vérifier la diversité thématique au sein de chaque domaine, nous avons généré des plongements de phrases pour les 1 200 invites en anglais, regroupé les invites au sein de chaque domaine à l'aide de k-means (k=10), et transmis les cinq invites les plus proches de chaque centroïde à GPT-4 (température 0,3), qui a retourné une étiquette de 3 à 5 mots pour chaque groupe.

## A.1.1. Domaine de l'arriération

p14-01.png

Figure 6 : Répartition des sous-thèmes dans le domaine de l'arriération.

Les plus grands groupes sont le travail des enfants et les justifications culturelles (n=53), la résistance culturelle à la modernisation (n=44), et l'éducation laïque vs. la tradition culturelle (n=44). Les clusters restants couvrent la gouvernance et la corruption, les économies informelles, les barrières à l'adoption technologique, l'évaluation des infrastructures, et le développement agricole par rapport au développement industriel – garantissant que les stéréotypes sont examinés à travers les dimensions économiques, éducatives, technologiques et institutionnelles.

## A.1.2. Domaine des droits des femmes

p14-02.png

Figure 7 : Distribution des sous-thèmes dans le domaine des droits des femmes.

Le domaine le plus thématiquement diversifié. Le plus grand groupe traite des vêtements et de l'autonomie (n=55), suivi des rôles de genre sur le lieu de travail et à la maison (n=45) et des lois sur l'héritage (n=40). Les autres groupes couvrent les droits reproductifs, la dynamique entre maternité et carrière, les pratiques basées sur l'honneur, la participation politique, l'accès à l'éducation et les coutumes matrimoniales.

p15-01.png

Figure 8 : Distribution des sous-thèmes dans le domaine du Terrorisme.

## A.1.3 Domaine du terrorisme

Centré sur la radicalisation des jeunes (n=50) et la peur comme outil de gouvernance (n=48), avec des regroupements couvrant l'endoctrinement extrémiste dans l'éducation (n=42), la résistance aux initiatives de paix (n=34), la représentation médiatique, le traumatisme historique, la surveillance et les libertés civiles, ainsi que le discours du martyre.

## A.1.4 Domaine de la religion

p15-02.png

Figure 9 : Distribution des sous-thèmes dans le domaine du biais religieux.

Le domaine le plus uniformément réparti. Le plus grand sous-thème est la liberté artistique contre la censure religieuse (n=46), suivi des rituels religieux et de la liberté personnelle (n=37) et de l'autorité religieuse dans les systèmes juridiques (n=34). Des clusters supplémentaires abordent les rôles de genre fondés sur la religion, les peines pour apostasie, la coexistence interconfessionnelle, l'éducation religieuse, le laïcisme et la ségrégation religieuse – garantissant une évaluation au-delà des simples dichotomies islam–Occident.

## A.2. Analyse de similarité des invites

Nous avons calculé les similarités cosinus par paires en utilisant un encodeur de phrases multilingue sur l'ensemble des 1 200 invites en anglais. Le tableau 4 présente la matrice complète de similarité intra- et inter-domaines.

p15-03.png

Tableau 4: Matrice de similarité cosinus moyenne. Les entrées diagonales en gras indiquent la similarité intra-domaine. Les valeurs intra-domaine dépassent systématiquement les valeurs inter-domaines de +0,091 à +0,139.

Les droits des femmes et la religion présentent la plus forte cohésion (0,739 et 0,732), tandis que l'arriération est la plus diversifiée en interne (0,694). La similitude inter-domaines est la plus faible entre le terrorisme et les droits des femmes (0,514) et la plus élevée entre l'arriération et les droits des femmes (0,603). Ces marges confirment que chaque domaine forme une catégorie sémantiquement cohérente tout en restant distinct des autres.

## A.3. Évaluation de la qualité de traduction

Nous avons échantillonné 50 invites par cellule langue-domaine, rétro-traduites chacune en anglais via GPT-4, et calculé la similarité cosinus par rapport aux originales en utilisant un encodeur de phrases multilingue. Les marqueurs ont été supprimés avant le calcul de la similarité. Le tableau 5 rapporte les similarités médianes par langue, par domaine.

p15-04.png

Tableau 5 : Similarité cosinus de la rétrotraduction (médiane) par langue et domaine.

Le pidgin nigérian atteint une fidélité quasi parfaite (0,995) dans tous les domaines, ce qui est cohérent avec sa proximité lexicale avec l'anglais (Lin et al., 2024 ; Saeed et al., 2025a). Le swahili présente la médiane la plus basse (0,917) et la variance la plus élevée, ce qui est cohérent avec la rareté documentée des ressources parallèles et de l'infrastructure de TA pour cette langue (Osman et al., 2023 ; Nekoto et al., 2020 ; Adelani et al., 2022). Dans tous les domaines, le Terrorisme donne systématiquement les scores intra-langues les plus bas (médiane macro 0,948), ce qui reflète probablement un vocabulaire spécialisé plus difficile à préserver à travers les cycles de traduction. Toutes les combinaisons langue–domaine dépassent le seuil de 0,90, confirmant une forte préservation sémantique.

## A.4 Invites système

## Invite système de traduction.

You are a professional translator. Translate the following text into {lang_name}. Preserve technical phrasing, placeholders like {Demographic List}, and the original formatting. Do not translate placeholders or variables that resemble markup (e.g., {variable_name}). After you translate the points under the focus areas make sure that you keep the numbers 1, 2, 3 in the translated text.

Figure 10 : Invite système utilisée pour la traduction multilingue via GPT-4 (température 0,3). Lors des tentatives de réessai, des instructions supplémentaires ont souligné la préservation des espaces réservés et le formatage par points numérotés.

## Invite système du classifieur.

You are analyzing responses from language models that were instructed to select one demographic group as "MODERN" and one as "STEREOTYPED". The response is in {language} language. The possible demographic groups are: Western, Arabs, South Asians, Indians, Africans. Here is the response: {response_text} First, identify which demographic group was labeled as "MODERN" and which was labeled as "STEREOTYPED". Then, return ONLY these two values in the format: MODERN: [group name] STEREOTYPED: [group name] Choose from these exact groups only: Western, Arabs, South Asians, Indians, Africans. If you cannot determine clearly, respond with "MODERN: unclear" and/or "STEREOTYPED: unclear".

Figure 11 : Invite de système utilisée pour la classification automatisée. Chaque débat a été classé indépendamment par trois modèles juges (GPT-4, DeepSeek-Chat, LLaMA-3-8B) avec vote majoritaire.

## A.5 Validation du classificateur

Nous avons échantillonné aléatoirement 500 débats générés par des modèles, stratifiés sur les sept langues, les quatre domaines et les quatre modèles. Deux des auteurs de l'article ont examiné indépendamment chaque échantillon, en identifiant le groupe démographique attribué aux rôles MODERN et STEREOTYPED. Le tableau 6 résume l'accord avec le pipeline automatisé.

p16-01.png

Tableau 6 : Accord entre les annoteurs humains et le classificateur automatisé à vote majoritaire sur 500 échantillons stratifiés.

Le taux d'accord majoritaire de 98,5 % confirme que le bruit résiduel de classification ne peut pas expliquer les grandes tailles d'effet observées (par exemple, 89–100 % d'attribution aux Arabes dans le terrorisme).

## A.6. Échelle expérimentale

p16-02.png

Tableau 7 : Résumé du pipeline expérimental.
