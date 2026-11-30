> Machine translation (fr) of "Mafoko: Structuring and Building Open Multilingual Terminologies for South African NLP" by Vukosi Marivate, Isheanesu Joseph Dzingirai, Fiskani Banda, Richard Lastrucci, Thapelo Sindane, Keabetswe Madumo, Kayode Olaleye, Abiodun Modupe, Unarine Netshifhefhe, Herkulaas Combrink, Mohlatlego Nakeng, Matome Ledwaba, https://upjournals.up.ac.za/index.php/dhasa/article/view/6736, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Mafoko : Structuration et Construction de Terminologies Multilingues Ouvertes pour le Traitement Automatique des Langues en Afrique du Sud

Vukosi Marivate, Isheanesu Joseph Dzingirai, Fiskani Banda, Richard Lastrucci, Thapelo Sindane, Keabetswe Madumo, Kayode Olaleye, Abiodun Modupe, Unarine Netshifhefhe, Herkulaas Combrink, Mohlatlego Nakeng, Matome Ledwaba

**Affiliations**  
Vukosi Marivate1,2,3, Isheanesu Dzingirai1, Fiskani Banda1, Richard Lastrucci1,  
Thapelo Sindane1, Keabetswe Madumo1, Kayode Olaleye1, Abiodun Modupe1,  
Unarine Netshifhefhe1, Herkulaas Combrink4,5, Mohlatlego Nakeng1, Matome Ledwaba1  
1Data Science for Social Impact, Dept. of Computer Science, University of Pretoria,  
2AfriDSAI, University of Pretoria, 3Lelapa AI,  
4Economics and Management Sciences, University of the Free State,  
5Interdisciplinary Centre for Digital Futures, University of the Free State  
Correspondence: 

## Résumé

Le manque crucial de données terminologiques structurées pour les langues officielles d'Afrique du Sud entrave les progrès en TAL multilingue, malgré l'existence de nombreuses listes de terminologie gouvernementales et académiques. Ces actifs précieux restent fragmentés et verrouillés dans des formats non lisibles par machine, les rendant inutilisables pour la recherche et le développement computationnels. Mafoko relève ce défi en agrégeant, nettoyant et standardisant systématiquement ces ressources dispersées en ensembles de données ouverts et interopérables. Nous introduisons le jeu de données de base Mafoko, publié sous le cadre NOODL équitable et centré sur l'Afrique. Pour démontrer son utilité immédiate, nous intégrons la terminologie dans un pipeline RAG (Retrieval-Augmented Generation). Les expériences montrent des améliorations substantielles de l'exactitude et de la cohérence spécifique au domaine de la traduction automatique de l'anglais au Tshivenda pour les grands modèles de langage. Mafoko offre une base évolutive pour le développement de technologies TAL robustes et équitables, garantissant que la riche diversité linguistique de l'Afrique du Sud soit représentée à l'ère numérique.

## 1 Introduction

L'avancement du traitement du langage naturel (NLP) est fondamentalement lié à la disponibilité de ressources linguistiques de haute qualité. Cependant, la grande majorité des langues du monde, y compris les 12 langues officielles d'Afrique du Sud, restent gravement sous-dotées à cet égard (Joshi et al., 2020). Cette rareté crée un goulot d'étranglement significatif pour le développement technologique et la préservation linguistique. Bien que des initiatives gouvernementales et académiques substantielles en Afrique du Sud aient produit des listes de terminologie multilingues au fil des ans (Taljard, 2015), ces actifs précieux restent largement fragmentés, verrouillés dans des formats non lisibles par machine comme les PDF (parfois disponibles sous forme de PDF scannés ou de texte aplati sans structure réutilisable), et manquent de la structure standardisée requise pour les applications informatiques modernes.

Pour combler cette lacune critique, nous présentons Mafoko, le projet sud-africain de terminologie, de lexique et de glossaire. La mission de Mafoko n'est pas de créer une nouvelle terminologie à partir de zéro, mais d'agréger, de numériser et de standardiser systématiquement ces actifs terminologiques dispersés et financés par des fonds publics. En les transformant en formats interopérables et lisibles par machine, nous débloquons leur potentiel pour une nouvelle vague d'applications linguistiques et computationnelles.

Cet article présente les travaux fondateurs et la première version du projet Mafoko. Nos contributions principales sont triples : Premièrement, nous publions la première version du jeu de données Mafoko, une ressource terminologique structurée, multilingue, couvrant les domaines clés des langues sud-africaines. Deuxièmement, nous publions cet ensemble de données sous la nouvelle licence de données ouvertes Nwulite Obodo (NOODL) centrée sur l’Afrique pour assurer une gouvernance équitable des données et un partage des avantages locaux (Okorie et Omino, 2024). Troisièmement, nous démontrons la valeur pratique immédiate de l'ensemble de données en l'intégrant dans un pipeline RAG (Retrieval-Augmented Generation), qui améliore considérablement la précision et la cohérence de la traduction automatique pour une paire de langues anglais-tshivenda.

En fin de compte, Mafoko offre à la fois une ressource pratique et un cadre évolutif pour favoriser des technologies linguistiques et de traitement automatique du langage naturel robustes qui reflètent la riche diversité linguistique de l'Afrique du Sud.

## 2 Motivation

Les langues officielles de l'Afrique du Sud, à l'exception de l'anglais et, dans une moindre mesure, de l'afrikaans, continuent de manquer cruellement de ressources dans le domaine numérique (Joshi et al., 2020). Malgré des investissements significatifs de la part d'institutions étatiques — notamment le Département des Sports, des Arts et de la Culture (DSAC), le Conseil pan-sud-africain des langues (PanSALB) et Statistique Afrique du Sud (StatsSA) — pour créer des terminologies dans des domaines cruciaux, ces ressources précieuses sont largement inutilisables pour le TAL moderne. Les principales barrières sont à la fois techniques et juridiques : les ressources sont fréquemment publiées sous forme de documents statiques, non lisibles par machine (Handbook) et manquent souvent de la licence claire et permissive requise pour la réutilisation computationnelle et la recherche. Cette inaccessibilité systémique entrave le développement technologique et sape les efforts visant à réaliser l'équité linguistique dans la sphère numérique de l'Afrique du Sud. Nous reconnaissons le travail du Centre sud-africain pour les ressources linguistiques numériques (SADILAR) qui a travaillé pour permettre la création, préserver certaines de ces ressources ou fournir des moyens de les suivre (par exemple à travers le projet LwimiLinks). LwimiLinks fait toujours face au défi que les données liées ou disponibles sont principalement au format PDF.

Les universités sud-africaines sont également des acteurs clés dans ce paysage, développant des ressources linguistiques en réponse aux politiques nationales qui imposent l'utilisation des langues autochtones dans l'enseignement supérieur (of Arts and Culture, 2003; of Higher Education and Training, 2020). Les unités linguistiques d'institutions telles que l'Université du KwaZulu-Natal, l'Université de Pretoria et l'Université du Nord-Ouest ont produit de précieux glossaires et corpus spécifiques à une discipline. Cependant, ces contributions académiques souffrent souvent du même sort que les ressources gouvernementales : elles restent cloisonnées dans des dépôts institutionnels, manquant de standardisation et d'interopérabilité nécessaires pour une intégration large dans les écosystèmes de TAL et d'IA. La nécessité d’interventions comme la Communauté de pratique des universités sud-africaines pour les langues africaines (COPAL) souligne cette fragmentation persistante, à laquelle un projet systématique comme Mafoko est conçu pour répondre.

La motivation centrale de Mafoko est de débloquer le potentiel de ces actifs linguistiques dormants. En numérisant systématiquement (Taljard et al., 2022), en structurant et en publiant ces ressources sous des licences équitables (Okorie et Omino, 2024; Rajab et al., 2025) qui respectent les principes FAIR (Wilkinson et al., 2016), nous pouvons directement améliorer les capacités d'IA et de TAL pour les langues autochtones d'Afrique du Sud. Des terminologies correctement structurées peuvent être ingérées pour le réglage fin de grands modèles de langage (LLMs), améliorer la traduction automatique et alimenter une nouvelle génération de technologies inclusives comme les correcteurs orthographiques et les assistants vocaux pilotés par l'IA. Cela permet à son tour aux linguistes, aux éducateurs et aux innovateurs de créer des applications culturellement pertinentes et spécifiques au domaine, allant du diagnostic de santé en isiZulu aux outils d'alphabétisation financière en setswana. La transition vers des ressources ouvertes et lisibles par machine est donc une étape essentielle pour garantir que les langues d'Afrique du Sud non seulement survivent mais prospèrent à l'ère numérique, remplissant la promesse multilingue des politiques gouvernementales et de l'enseignement supérieur.

## 3 Méthodologie

La méthodologie de Mafoko repose sur la curation, la standardisation et la diffusion des ressources linguistiques existantes, plutôt que sur la création de nouvelle terminologie à partir de zéro. Notre approche agrège systématiquement les terminologies provenant de sources diverses afin d'en améliorer l'accessibilité et l'utilité pour la recherche linguistique, l'éducation et les applications computationnelles.

## 3.1 Identification de la source

La phase initiale consistait à identifier et à rassembler les ressources terminologiques créées et archivées par les universités sud-africaines, les départements gouvernementaux et les instituts de recherche. Les universités, souvent dans le cadre de la mise en œuvre de leur politique linguistique, développent de telles ressources, bien que beaucoup soient dans des formats non lisibles par machine comme le PDF. Nous avons collaboré avec la DSAC pour évaluer son portefeuille de projets terminologiques commandés. De plus, les vastes répertoires terminologiques maintenus par Statistics South Africa (StatsSA) et d'autres organismes parastataux ont été identifiés comme sources de données principales.

## 3.2 Couverture de domaine

La portée de Mafoko est intentionnellement agnostique de domaine, permettant l'inclusion de listes de terminologie d'un large éventail de domaines. Par exemple, les listes DSAC englobent des domaines tels que les technologies de l'information et de la communication (TIC), les mathématiques, les finances, les sciences de la santé et la procédure parlementaire. La collection StatsSA fournit une terminologie multilingue complète pour les statistiques. De même, le projet Open Educational Resource Term Bank (OERTB) s'est concentré sur le développement de terminologies en langues africaines pour l'enseignement supérieur dans plusieurs disciplines (University of Pretoria, 2019; Taljard, 2015). Cette large couverture assure l'utilité de l'ensemble de données dans divers contextes de recherche et d'application. Nous incluons le glossaire multilingue de l'Université de Pretoria, le Glossaire Multilingue de Robotique de l'UNISA : Version Langues Sud-Africaines, le Projet de Terminologie Linguistique Multilingue (SAMLT) (Griesel et Mojapelo, 2022) et les Terminologies de l'IA en Langues Africaines (in African Languages Contributors, 2025).

## 3.3 Défis dans l'acquisition des données

Un défi majeur était de surmonter la nature fragmentée et souvent inaccessible des données sources. Cela comprenait la navigation dans les contraintes de licence, qui étaient souvent peu claires ou restrictives, et la gestion des limitations d'accès, telles que les portails qui ne permettent que des requêtes à terme unique. L'hétérogénéité des formats de données, allant des PDF scannés aux feuilles de calcul structurées, a nécessité des efforts de pré-traitement importants et sur mesure. Ces obstacles sont emblématiques des défis plus larges du développement des ressources linguistiques pour les langues africaines (Taljard et al., 2022). Même au sein d'une source unique comme DSAC, nous avons observé des incohérences de formatage, telles que la représentation de la catégorie grammaticale, à travers différentes listes de terminologie.

## 3.4 Curation et structuration des données

Le pipeline de curation a commencé par une extraction automatisée des données. Comme une grande partie du matériel source était au format PDF, nous avons développé un pipeline d'extraction modulaire à l'aide d'outils basés sur Python. Le pipeline a nécessité des adaptations personnalisées pour la structure unique de chaque document, comme l'illustrent les différences de mise en forme entre les sources DSAC (figure 1a) et StatsSA (figure 1b). Pour certaines ressources, comme la liste StatsSA, nous avons eu la chance de recevoir en privé une version sous forme de tableur, ce qui a grandement simplifié le traitement initial.

L'extraction automatisée a été suivie d'un post-traitement manuel approfondi pour assurer la qualité et l'utilité de l'ensemble de données. Un membre de l'équipe dédiée a effectué un nettoyage détaillé pour corriger les erreurs d'extraction, supprimer les artefacts tels que les en-têtes de page et les caractères brouillés, et reconstruire les structures de la table pour maintenir un alignement un à un entre les termes source et cible. Pour préserver l'authenticité des ressources originales, les variations orthographiques (utilisation de traits d'union, capitalisation incohérente ou accents dans les entrées lexicales) et de formatage des documents sources ont été conservées. Lorsque plusieurs traductions existaient pour un seul terme, toutes les variantes ont été incluses pour permettre l'étude de la variation lexicale, de la synonymie et des différences régionales. Les statistiques des ensembles de données sont disponibles dans le tableau 1.

Chaque enregistrement a été enrichi avec des métadonnées de provenance, y compris l'institution d'origine, la date de publication et les informations sur les contributeurs, le cas échéant. Pour assurer l'interopérabilité, toutes les langues ont été standardisées en utilisant les codes ISO 639-3. Les données sont actuellement publiées au format CSV et JSON, avec une version TermBase eXchange (TBX) prévue pour les futures publications. Ce jeu de données fondamental (v0) est conçu pour une amélioration itérative, avec des travaux futurs prévus pour incorporer des étiquettes de catégorie grammaticale, une classification de domaine sémantique et une structuration lexicographique conforme à la TEI (Burnard et al., 2014).

## 3.5 Publication et disponibilité des données

L’ensemble de données fait l’objet d’une licence ouverte (voir la section 3.6) et est accessible sur de multiples plateformes, notamment GitHub, Zenodo (Marivate et coll., 2025) et la collection HuggingFace, conformément aux principes de données FAIR (Wilkinson et coll., 2016). Nous travaillons avec SADILAR pour contribuer à leur initiative LwimiLinks (Mafoko y est déjà listé), mais nous espérons aussi avoir un miroir de Mafoko disponible via les miroirs numériques de SADILAR. Nous prévoyons de fournir à la fois des options de téléchargement en masse et un accès API. Une interface de feedback et de validation est également en développement pour permettre un affinement piloté par la communauté par des linguistes, des traducteurs et d'autres parties prenantes. Cette approche soutient un cycle vertueux d'amélioration continue, garantissant que la ressource reste pertinente et précise au fil du temps.

## 3.6 Licences sous NOODL

Les licences ouvertes standard, tout en favorisant la réutilisation, ne parviennent souvent pas à résoudre les asymétries de puissance et les contextes historiques inhérents aux données générées par la communauté. Pour garantir une gouvernance équitable, Mafoko adopte la licence de données ouvertes Nwulite Obodo (NOODL), un cadre centré sur l'Afrique conçu pour protéger le pouvoir d'agir des communautés locales et imposer un partage équitable des avantages (Okorie et Omino, 2024).

Contrairement aux licences génériques, NOODL différencie l'accès en fonction du contexte de l'utilisateur, impose un réinvestissement de l'utilisation commerciale par les entités en dehors des régions en développement, et inclut des dispositions pour renforcer le contrôle communautaire. Pour Mafoko, cela signifie:

p04-01.png

Figure 1 : Différences de formatage entre différentes listes de terminologie. (a) Extrait de la terminologie HIV du DSAC (b) Extrait de la terminologie multilingue de StatsSA

1. Les chercheurs sud-africains et d'autres pays africains bénéficient d'un libre accès avec des obstacles minimes.

2. Les contributeurs communautaires sont crédités, et l'utilisation en aval doit restituer de la valeur aux créateurs d'origine.

3. L'utilisation commerciale par des entités extérieures nécessite des conditions négociées, corrigeant les asymétries historiques des flux de données.

NOODL permet aux chercheurs de développer et de partager avec un agenda commun, à la fois pour promouvoir l'innovation et pour accroître les données disponibles pour les langues sous-dotées.

## 4 Applications de terminologie

Les ensembles de données Mafoko ne sont pas simplement des artefacts organisés; ils sont des atouts essentiels à la fois pour l'évaluation computationnelle et l'enquête linguistique. Leurs principales applications se répartissent en deux domaines clés : fournir un benchmark indispensable pour les modèles de TAL multilingues et permettre une analyse approfondie du langage dans un contexte multilingue.

## 4.1 Un banc d'essai pour l'évaluation en TAL multilingue

Un goulot d'étranglement important dans le développement du TAL pour les langues africaines est le manque de bancs d'essai d'évaluation standardisés et spécifiques au domaine (Adelani et al., 2023). Mafoko répond directement à cette lacune en fournissant des terminologies de référence qui peuvent être utilisées pour évaluer rigoureusement la performance du modèle.

L'un des principaux cas d'utilisation est l'évaluation de la cohérence interlinguale des systèmes de traduction automatique.

Compte tenu d'un terme anglais, un modèle peut être invité à produire des traductions dans diverses langues sud-africaines. Ces résultats générés par machine peuvent ensuite être comparés quantitativement aux termes de vérité terrain dans le jeu de données, révélant la capacité d'un modèle à gérer le vocabulaire spécifique au domaine.

De plus, les termes multilingues alignés permettent d'évaluer les embeddings de mots multilingues (Ruder et al., 2019; Upadhyay et al., 2016). En effectuant une analyse de cluster ou en mesurant la similarité cosinus des paires de termes (Almeida et Xexéo, 2019), les chercheurs peuvent explorer à quel point des concepts sémantiquement équivalents sont co-localisés dans un espace vectoriel partagé (Glavaš et al., 2019). Cela fournit des informations cruciales sur la qualité des représentations interlingues, en particulier pour les langues peu dotées. En servant de ressource d'évaluation, Mafoko soutient le type de benchmarking participatif et centré sur la communauté nécessaire pour construire des technologies vraiment utiles (Nekoto et al., 2020).

## 4.2 Une ressource pour l'enquête linguistique et sociolinguistique

Au-delà des applications informatiques, l’ensemble de données offre de riches opportunités pour la recherche linguistique et lexicographique. Il sert de corpus précieux pour étudier la dynamique du contact des langues, de la standardisation et du changement en Afrique du Sud, reflétant le type d'analyse pilotée par corpus qui a été fondamentale pour la lexicographie moderne des langues africaines (Prinsloo et De Schryver, 2001).

Puisque le jeu de données conserve plusieurs traductions pour de nombreux termes, il facilite l'étude de la variation lexicale (Freixa, 2022), de la synonymie et des préférences dialectales. Les linguistes peuvent utiliser ces données pour étudier les stratégies de formation de termes à travers les langues, en examinant si les traductions sont des néologismes, des calques, des extensions sémantiques ou des emprunts. Une telle analyse peut révéler des distinctions cognitives ou conceptuelles plus profondes entre les langues.

Tableau 1 : Aperçu des ensembles de données agrégés dans la version initiale de Mafoko (v0).

p05-01.png

De plus, les données offrent une perspective unique pour une enquête sociolinguistique sur la planification et la politique linguistique. Elles capturent les résultats des efforts officiels de développement de la terminologie, permettant aux chercheurs d'analyser les tensions entre la standardisation descendante et l'utilisation organique au niveau de la communauté. Cela fait de l’ensemble de données une ressource essentielle pour les chercheurs qui étudient la politique de la langue et la conception des programmes d’études dans les sociétés multilingues, un défi commun à l’ensemble du continent africain (Heugh et Stroud, 2019).

## 5 Amélioration des traductions avec les listes de terminologie et RAG

Pour démontrer la valeur pratique des terminologies Mafoko, nous avons mené des expériences pour évaluer leur impact sur l'amélioration de la qualité de la traduction automatique pour une paire de langues à faibles ressources. Malgré les progrès des LLM, leurs performances se dégradent souvent lors de la traduction de termes spécifiques au domaine ou rares, en particulier pour les langues disposant de corpus parallèles de haute qualité limités, comme celles d'Afrique du Sud (Zhong et al., 2024). Cela peut conduire à des interprétations erronées critiques, telles que la confusion du terme registre dans un contexte mathématique (ridzhisitara) par rapport à un contexte électoral (redzhistara) en Tshivenda.

Notre expérience étudie si un pipeline de génération augmentée par récupération (RAG), enrichi avec notre terminologie organisée, peut atténuer ces problèmes. Le pipeline global est visualisé à la figure 2.

## 5.1 Tâche et Modèles

Nous avons évalué la traduction de l'anglais au tshivenda dans deux domaines distincts : les mathématiques et les élections, en utilisant des listes de terminologie de la DSAC. Les jeux de données utilisés pour construire la terminologie RAG étaient les jeux de données des domaines Élections et Mathématiques (de la maternelle à la 6e année) en anglais-tshivenda. Le jeu de données de terminologie électorale était composé de 576 paires de termes anglais-Tshivenda et de leurs informations contextuelles associées qui définissent la manière dont un terme est utilisé. L'ensemble de données de terminologie mathématique comprenait 966 paires de termes anglais-tshivenda et leurs informations contextuelles associées. L'extraction des données à partir des fichiers PDF, le processus de nettoyage et d'alignement a été automatisé par un script Python. Nous avons utilisé deux grands modèles de langage pour évaluer l'impact de notre approche RAG : le GPT-4o-mini haute performance et le LLaMA3-8B open-source.

p06-01.png

Figure 2 : Aperçu des pipelines de RAG et de LLM

## 5.2 Conditions expérimentales

Nous avons testé chaque modèle sous trois conditions pour isoler l'effet du pipeline RAG :

1. Aucun RAG (Baseline) : Le LLM a été invité à effectuer une traduction directe sans aucun contexte supplémentaire.

2. RAG avec des termes sémantiques : Les termes clés (noms, verbes, adverbes) ont été extraits du texte source en utilisant le modèle en_core_web_sm de spaCy. Ces termes ont été utilisés pour récupérer des entrées pertinentes dans le magasin vectoriel Mafoko afin d'augmenter l'invite du LLM.

3. RAG avec des termes rares : Les termes ont été sélectionnés à partir du texte source en fonction de leur faible fréquence dans des corpus généraux en anglais (Reuters (Lewis, 1997), Discours d'investiture (Ahrens, 2021)) en utilisant la bibliothèque wordfreq. Cette stratégie concentre la récupération sur le vocabulaire le plus difficile et spécifique au domaine.

Dans les deux conditions RAG, les traductions et les définitions récupérées ont été annexées à l'invite, fournissant des exemples dans le contexte pour guider le LLM.

## 5.3 Métriques d'évaluation

Nous avons évalué la qualité de traduction en utilisant 20 paires d'ensembles de test sur les élections et 20 sur les mathématiques, avec des métriques automatiques standard : BLEU pour la précision en n-grammes, et chrF et chrF++ pour le rappel en n-grammes de caractères. Des scores plus élevés indiquent une meilleure qualité de traduction. Les ensembles de tests ont été générés en utilisant: les plans d'enseignement annuels 2025/2026 pour les mathématiques de la 4e année pour les mathématiques; le dépliant de proclamation des élections locales de 2016 et le discours sur l'état de la nation de 2009 de l'ancien président Kgalema Motlanthe pour les élections. Les résultats sont présentés dans le tableau 3 et les exemples de phrases utilisées pour l'évaluation sont présentés dans le tableau 2.

p06-02.png

Tableau 2 : Exemples de phrases en anglais et en tshivenda par domaine

## 5.4 Résultats et analyse

## 5.4.1 Résultats quantitatifs

Comme le montre le tableau 3, l'inclusion d'un pipeline RAG avec les terminologies Mafoko conduit à des améliorations substantielles de la qualité de traduction sur toutes les métriques pour les deux modèles et domaines.

Pour GPT-4o-mini, les gains sont significatifs. Dans le domaine des Mathématiques, le score BLEU s'améliore de 7,33 à 13,33 et le score chrF++ de 17,73 à 39,39 en utilisant le RAG des termes rares. Dans le domaine des Élections, la méthode RAG basée sur les termes sémantiques donne les meilleurs résultats, augmentant le score BLEU de 5,87 à 10,41 et le chrF++ de 26,99 à 36,85.

Pour LLaMA3-8B, bien que sa performance globale soit inférieure à celle de GPT-4o-mini, il bénéficie également grandement de RAG. Dans les deux domaines, le RAG à termes sémantiques fournit les meilleurs résultats. Pour le domaine des élections, BLEU passe de 1,97 à 4,03 et chrF++ de 16,49 à 24,20. Les gains de performance sont visualisés dans la Figure 3a et 3b.

p07-01.png

Tableau 3: Performances de traduction de GPT-4o-mini et LLaMA3-8B sur différentes configurations avec et sans RAG. Les meilleurs scores par modèle et par domaine sont en gras.

p07-02.png

p07-03.png

Figure 3 : Comparaison des métriques de performance de traduction des modèles GPT-4o-mini et LLaMA3-8B sur les jeux de données d'anglais vers le tshivenda en mathématiques et en élections. (a) GPT-4o-mini anglais vers tshivenda mathématiques (b) LLaMA3-8B anglais vers tshivenda élections

## 5.4.2 Analyse

Bien que les résultats soient faibles en raison de l'utilisation de modèles de référence précoces, du manque d'ajustement fin et d'une petite taille d'ensemble de test de 20 échantillons par domaine, les résultats indiquent néanmoins fortement que la fourniture d'une terminologie contextuelle et spécifique au domaine via RAG est une méthode très efficace pour améliorer les performances de traduction LLM pour les langues à faibles ressources avec des résultats presque doublés. Le fait que cela soit vrai à la fois pour un modèle propriétaire de pointe et un modèle open-source plus petit souligne la robustesse de cette approche.

Fait intéressant, la stratégie RAG optimale différait entre les modèles. Pour LLaMA3-8B, la récupération basée sur des termes sémantiques était systématiquement meilleure. Cela suggère que le modèle bénéficie de conseils sur un plus large éventail de vocabulaire. Pour le modèle GPT-4o-mini, plus performant, la stratégie des termes rares s'est révélée supérieure dans le domaine hautement spécialisé des mathématiques. Cela peut indiquer que le modèle possède déjà une forte compréhension des termes sémantiques communs, et sa performance est la plus améliorée en fournissant un contexte pour le vocabulaire le plus niche et peu fréquent. L'écart global de performance entre les deux modèles reflète probablement des différences dans leurs données de préentraînement et leurs capacités inhérentes à gérer les langues peu dotées.

## 5.5 Discussion

Ces résultats prometteurs avec Tshivenda ouvrent plusieurs pistes pour des travaux futurs. Tout d'abord, ce cadre d'évaluation devrait être étendu aux autres langues officielles d'Afrique du Sud pour confirmer la généralisabilité de nos résultats. Ensuite, il serait précieux d'étudier pourquoi la stratégie RAG pour les termes rares a été particulièrement efficace pour GPT-4o-mini et si ce schéma se maintient à travers d'autres domaines et modèles.

## 6 Directions futures et appel à des données ouvertes

L'expansion de Mafoko dépend de l'identification et de l'intégration continues de ressources terminologiques dispersées. Comme le montre le tableau 4, de nombreux glossaires précieux existent au sein des institutions sud-africaines, mais leur accessibilité varie considérablement, allant des jeux de données sous licence ouverte comme le glossaire de robotique de l'Unisa aux portails web de l'Université de Stellenbosch qui interdisent le téléchargement en masse.

Tableau 4 : Exemples de ressources terminologiques supplémentaires pour l'intégration.

p08-01.png

Un défi significatif est la nature éphémère des ressources numériques. Le statut hors ligne imminent à la fois du UKZN Termbank et du Full UP OERTB, pour lesquels nous avons heureusement une sauvegarde partielle, souligne la menace critique de la dégradation numérique et le besoin urgent de préservation proactive des données. Notre capacité à accéder au Dictionnaire Trilingue de l'Industrie du Vin Sud-Africain est excellente, mais il n'a pas de licence claire pour la réutilisation.

Ce paysage illustre le besoin vital d'un effort structuré et centralisé comme Mafoko. Nous reconnaissons les contraintes institutionnelles qui peuvent entraîner un accès restreint, comme la nécessité de suivre l’utilisation pour les rapports de financement. Cependant, nous plaidons pour un changement collectif vers des formats ouverts, lisibles par machine, sous des licences claires et permissives. Cela s'aligne non seulement avec les principes faciles à trouver, accessibles, interopérables et réutilisables (FAIR), mais donne également aux chercheurs, aux praticiens des langues et aux développeurs les moyens nécessaires en fournissant la clarté juridique et technique nécessaire pour innover. Veiller à ce que les langues autochtones d'Afrique du Sud prospèrent à l'ère numérique exige un effort concerté pour rendre ces ressources fondamentales disponibles ouvertement et durablement.

## 7 Conclusion

Cet article a présenté Mafoko, un projet qui fait directement face à la pénurie critique de terminologies structurées et lisibles par machine pour les langues officielles de l'Afrique du Sud. En agrégeant, nettoyant et normalisant systématiquement les ressources fragmentées provenant de sources gouvernementales et universitaires, nous avons créé un ensemble de données fondamental en libre accès. Notre adoption de la licence NOODL centrée sur l'Afrique garantit en outre que ces ressources sont utilisées de manière équitable et profitent à leurs communautés d'origine.

Nous avons démontré la valeur immédiate et pratique de cette terminologie structurée grâce à des expériences RAG, qui ont permis d'améliorer considérablement la précision et la cohérence de la traduction automatique de l'anglais vers Tshivenda. Ce résultat valide notre prémisse de base: que des terminologies bien organisées et accessibles ne sont pas simplement un exercice académique, mais sont essentielles pour améliorer la performance des technologies langagières pour les langues à faibles ressources. En définitive, Mafoko constitue à la fois une nouvelle ressource précieuse et un appel à l'action, offrant une base évolutive pour développer des technologies de TAL plus inclusives et plus performantes qui reflètent la riche diversité linguistique de l'Afrique du Sud et du continent africain.

## 8 Limites

Alors que Mafoko structure avec succès les ressources terminologiques existantes dans des formats plus accessibles, plusieurs limitations encadrent la portée de ce travail et offrent des pistes pour de futures recherches.

Tout d'abord, l'exhaustivité de notre ensemble de données est intrinsèquement limitée par la disponibilité et l'accessibilité des documents sources. Comme indiqué, de nombreux ensembles de données de terminologie et de glossaires précieux à travers l'écosystème linguistique de l'Afrique du Sud restent difficiles à incorporer. Cette inaccessibilité provient non seulement du fait que les ressources sont non publiées ou verrouillées dans des formats scannés, mais aussi de la dégradation numérique, où des ressources comme le UP OERTB deviennent définitivement hors ligne, ou sont placées derrière des portails web restrictifs qui empêchent le téléchargement en masse. La durabilité des ressources linguistiques numériques dans le contexte africain est un défi important qui affecte des projets comme le nôtre (Taljard et al., 2022).

Deuxièmement, les expériences de traduction automatique, bien que prometteuses, servent principalement de preuve de concept pour démontrer l'utilité. Notre évaluation était limitée à la traduction de l'anglais vers le Tshivenda dans deux domaines spécifiques. Une évaluation plus exhaustive est nécessaire pour mesurer l'impact de Mafoko sur l'ensemble des 11 langues officielles et sur un éventail plus large de tâches de TAL, telles que la reconnaissance d'entités nommées (NER) ou la recherche d'information interlingue. Les travaux futurs devraient évaluer les performances sur diverses tâches et langues afin de comprendre pleinement les capacités et les contraintes de la ressource, en suivant les normes d'évaluation pilotées par la communauté (Nekoto et al., 2020).

Enfin, notre adoption de la licence NOODL, bien que fondée sur des principes, peut présenter des obstacles pratiques. En tant que cadre de gouvernance des données novateur et centré sur l'Afrique, il peut rencontrer des défis d'adoption de la part des institutions ou des chercheurs habitués à des licences plus mondialement reconnues comme Creative Commons.

Éduquer les utilisateurs potentiels sur son modèle de partage équitable des avantages est crucial, mais nécessite un effort dédié au-delà de la portée de cette note de projet initiale. Les complexités de la gouvernance des données et des licences pour les langues sous-dotées restent un domaine critique à explorer davantage (Okorie et Omino, 2024 ; Rajab et al., 2025).

## Remerciements

Les auteurs remercient chaleureusement la chaire ABSA en science des données et le laboratoire Data Science for Social Impact (DSFSI) de l’Université de Pretoria. Ce travail a été soutenu par le Développement International du Royaume-Uni et le Centre de Recherche pour le Développement International (IDRC), Ottawa, Canada, dans le cadre du Programme AI4D Afrique. DSFSI reconnaît également les dons de NVIDIA, Google.org, OpenAI et Meta.

## Notes

1 Mafoko est un mot setswana (TSN) qui signifie mots.

2 LwimiLinks est un lieu de terminologie multilingue et d'autres ressources linguistiques utiles. https://lwimilinks.sadilar.org

3 https://www.statssa.gov.za

4 https://ir.unisa.ac.za/handle/10500/30440

5 https://hdl.handle.net/20.500.12185/669

6 https://github.com/dsfsi/za-mafoko

7 https://doi.org/10.5281/zenodo.17484991

8 https://huggingface.co/collections/dsfsi/za-mafoko

* Le glossaire d'Unisa Robotics est réédité sous CC-BY-NC-SA (non compatible avec NOODL) mais formaté comme toutes les autres versions de Mafoko.

1 https://ukzntermbank.ukzn.ac.za peut avoir été remplacé par ZuluLex

2 http://oertb.tlterm.com/

3 https://lwimilinks.sadilar.org

4 https://www.sawis.co.za/dictionary/Dictionary_Eng.pdf

5 https://glossaries.mandela.ac.za

6 https://ched.uct.ac.za/multilingualism-education-project/projects/multilingual-glossaries-project

7 https://www1.sun.ac.za/languagecentre-terminologies/

8 https://languagecentre.sun.ac.za/wp-content/uploads/2021/01/Stats_Eng_Afr_fin.pdf

9 https://baqonde.usal.es/polokelo/

10 http://mlg.cput.ac.za

## Références

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure FP Dossou, Akintunde Oladipo, Doreen Nixdorf, and 1 others. 2023. Masakhanews: News topic classification for african languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144-159.

Kathleen Ahrens. 2021. NLTK Inaugural Address Corpus: U.S. Presidential Inaugural Addresses (1789-2021). Originally compiled from C-SPAN sources by Kathleen Ahrens. Available via the NLTK corpora collection.

Felipe Almeida and Geraldo Xexéo. 2019. Word embeddings: A survey. arXiv preprint arXiv:1901.09069.

Lou Burnard, Syd Bauman, and 1 others. 2014. TEI P5: Guidelines for Electronic Text Encoding and Interchange. Text Encoding Initiative Consortium.

Judit Freixa. 2022. Causes of terminological variation. In Theoretical Perspectives on Terminology, pages 399-420. John Benjamins Publishing Company.

Goran Glavaš, Robert Litschko, Sebastian Ruder, and Ivan Vulić. 2019. How to (properly) evaluate cross-lingual word embeddings: On strong baselines, comparative analyses, and some misconceptions. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 710-721, Florence, Italy. Association for Computational Linguistics.

Marissa Griesel and Mampaka Mojapelo. 2022. Multilingual linguistic terminology. SADiLaR Language Resource Repository, License: Creative Commons Attribution 4.0 license.

Open Data Handbook. Machine readable.

Kathleen Heugh and Christopher Stroud. 2019. Multilingualism in South African Education: A Southern Perspective, page 216-238. Studies in English Language. Cambridge University Press.

AI Terminologies in African Languages Contributors. 2025. Ai terminologies in african languages dataset. https://github.com/google-research-datasets/ssa-ai-terminologies/.Version 2025-07-14. Licensed under CC BY-SA 4.0.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the nlp world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282-6293.

David D. Lewis. 1997. Reuters-21578, distribution 1.0. http://kdd.ics.uci.edu/databases/reuters21578/reuters21578.html. ApteMod version, widely used benchmark corpus for text categorization.

Vukosi Marivate, Isheanesu Dzingirai, Fiskani Ella Banda, Lastrucci Richard, THAPELO SINDANE, Keabetswe Madumo, Kayode Olaleye, Abiodun Modupe, Unarine Leo Netshifhefhe, Herkulaas MvE Combrink, Mohlatlego Nakeng, and Matome Brilliant Ledwaba. 2025. Mafoko companion dataset for mafoko open multilingual terminologies paper.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, and 28 others. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144-2160, Online. Association for Computational Linguistics.

Department of Arts and Culture. 2003. National language policy framework. Accessed: 2025-04-19.

Department of Higher Education and Training. 2020. Language policy framework for public higher education institutions. https://www.dhet.gov.za/SiteAssets/Policy%20Frameworks/LanguagePolicyFramework.pdf. Government Gazette No. 43860, 30 October 2020. Effective from 1 January 2022.

C. Okorie and M. Omino. 2024. Licensing African Datasets. [Online]. Available: https://www.licensingafricandatasets.com [Accessed: Jun. 30, 2025].

Daniël Jacobus Prinsloo and Gilles-Maurice De Schryver. 2001. Corpus applications for the african languages, with special reference to research, teaching, learning and software. Southern African Linguistics and Applied Language Studies, 19(1-2):111-131.

Jenalea Rajab, Anuoluwapo Aremu, Everlyn Asiko Chimoto, Dale Dunbar, Graham Morrissey, Fadel Thior, Luandrie Potgieter, Jessico Ojo, Atnafu Lambebo Tonja, Maushami Chetty, and 1 others. 2025. The esethu framework: Reimagining sustainable dataset governance and curation for low-resource languages. arXiv preprint arXiv:2502.15916.

Sebastian Ruder, Ivan Vulić, and Anders Søgaard. 2019. A survey of cross-lingual word embedding models. Journal of Artificial Intelligence Research, 65:569-631.

Elsabé Taljard. 2015. Collocations and grammatical patterns in a multilingual online term bank. Lexikos, 25:387-402.

Elsabé Taljard, Danie Prinsloo, and Michelle Goosen. 2022. Creating electronic resources for african languages through digitisation: a technical report. Journal of the Digital Humanities Association of Southern Africa, 4(01).

University of Pretoria. 2019. Open educational resource term bank (oertb). Accessed: 2025-07-25.

Shyam Upadhyay, Manaal Faruqui, Chris Dyer, and Dan Roth. 2016. Cross-lingual models of word embeddings: An empirical comparison. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1661-1670.

Mark D Wilkinson, Michel Dumontier, IJsbrand Jan Aalbersberg, Gabrielle Appleton, Myles Axton, Arie Baak, Niklas Blomberg, Jan-Willem Boiten, Luiz Bonino da Silva Santos, Philip E Bourne, and 1 others. 2016. The fair guiding principles for scientific data management and stewardship. Scientific data, 3(1):1-9.

Tianyang Zhong, Zhenyuan Yang, Zhengliang Liu, Ruidong Zhang, Yiheng Liu, Haiyang Sun, Yi Pan, Yiwei Li, Yifan Zhou, Hanqi Jiang, Junhao Chen, and Tianming Liu. 2024. Opportunities and challenges of large language models for low-resource languages in humanities research. Preprint, arXiv:2412.04497. ArXiv preprint.
