> Machine translation (fr) of "Building a Functional Machine Translation Corpus for Kpelle" by Kweku Andoh Yamoah, Jackson Weako, Emmanuel Dorley, https://aclanthology.org/2025.africanlp-1.8/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Construire un corpus fonctionnel de traduction automatique pour le Kpelle

Kweku Andoh Yamoah, Jackson Weako, Emmanuel Dorley

**Affiliations**  
Kweku Andoh Yamoah1  
Jackson Weako2  
Emmanuel J. Dorley1  
1University of Florida  
2Liberia Language Institute  
, , 

## Résumé

Dans cet article, nous présentons le premier ensemble de données anglais-Kpelle accessible au public pour la traduction automatique, comprenant plus de 2 000 paires de phrases tirées de la communication quotidienne, de textes religieux et de matériel éducatif. En affinant le modèle No Language Left Behind (NLLB) de Meta sur deux versions de l'ensemble de données, nous avons obtenu des scores BLEU allant jusqu'à 30 dans la direction du Kpelle vers l'anglais, ce qui démontre les avantages de l'augmentation des données. Nos résultats s'alignent sur les benchmarks NLLB-200 sur d'autres langues africaines, soulignant le potentiel de Kpelle en matière de performance concurrentielle malgré son faible niveau de ressources. Au-delà de la traduction automatique, cet ensemble de données permet des tâches NLP plus larges, y compris la reconnaissance vocale et la modélisation du langage. Nous concluons par une feuille de route pour l'expansion future de l'ensemble de données, insistant sur la cohérence orthographique, la validation communautaire et la collaboration interdisciplinaire pour faire progresser le développement de technologies linguistiques inclusives pour le kpelle et d'autres langues mandées peu dotées en ressources.

## 1 Introduction

Plusieurs initiatives notables ont cherché à relever les défis des langues à faibles ressources, en particulier en Afrique. Des projets collaboratifs comme Masakhane (Nekoto et al., 2020; Orife et al., 2020) ont créé et rendu publics plusieurs jeux de données de traduction automatique et des modèles de base pour les langues africaines (Nekoto et al., 2020; Orife et al., 2020; Nakatumba-Nabende et al., 2024). Le Fonds Lacuna a également joué un rôle essentiel dans l’accélération de la création d’ensembles de données textuelles et vocales ouvertement accessibles pour diverses langues africaines (Nakatumba-Nabende et al., 2024; Asamoah Owusu et al., 2022; Vydrin et al., 2022; Asmelash Teka Hadgu et al., 2022; Wanjawa et al., 2024; Adelani et al., 2022). De plus, il y a le projet "No Language Left Behind" (NLLB) de Meta visant à développer des systèmes de traduction automatique de haute qualité pour plus de 200 langues, y compris de nombreuses langues à ressources limitées en Afrique (Team et al., 2022). Malgré ces efforts, des langues comme le Kpelle n’ont pas été explorées, laissant la langue marginalisée dans la recherche sur le traitement du langage naturel (TLN).

Le Kpelle est une langue principalement parlée au Libéria et en Guinée, avec plus d’un million de locuteurs dans ces deux pays (Vydrin, 2018). Il est classé comme un macro-langage en raison de variantes distinctes – Liberian Kpelle et Guinean Kpelle – qui, bien que étroitement liées, constituent des entités linguistiques distinctes (Vydrin, 2018). Appartenant au sous-groupe sud-ouest de la grande famille des langues mandéennes, Kpelle fait partie d’une famille linguistique plus large qui comprend environ 70 langues parlées par au moins 25 millions de locuteurs natifs et 30 millions de locuteurs de langues secondes dans toute l’Afrique de l’Ouest (Konoshenko, 2008; Vydrin, 2018). Au Libéria en particulier, le Kpelle représente la plus grande langue autochtone, parlée par environ 20% de la population (Vydrin, 2018).

Bien que le Kpelle compte un nombre considérable de locuteurs, il reste largement absent des plateformes numériques, y compris des outils d'IA. Le Kpelle est une langue peu dotée en ressources, ce qui signifie que la langue manque de ressources numériques suffisantes pour soutenir le développement d'applications de TALN. Par conséquent, par extension, le Kpelle fait face aux mêmes défis qui sont uniques aux langues peu dotées en ressources. Ces défis comprennent la rareté des données (Kusampudi et al., 2021; Maillard et al., 2023; Nakatumba-Nabende et al., 2024; Nguyen et al., 2022), la qualité des données (données limitées à des domaines spécifiques comme les textes religieux) (Nakatumba-Nabende et al., 2024; Maillard et al., 2023; Kusampudi et al., 2021; Team et al., 2022), le multilinguisme et les variations dialectales (difficulté à déterminer les frontières au sein des dialectes) (Konoshenko, 2024).

Pour combler cette lacune importante, nous présentons le tout premier ensemble de données pour Kpelle. Cet ensemble de données est conçu pour la traduction automatique et l'apprentissage des langues de Kpelle et de l'anglais et vice versa. Notre travail vise à jeter les bases d’une recherche intensive sur le Kpelle et d’autres langues libériennes à faibles ressources, permettant le développement d’applications et de solutions de TALN susceptibles d’améliorer la façon dont les locuteurs de la langue interagissent avec les technologies du quotidien. Cet article commence par une introduction mettant en avant les fondements et les motivations de notre travail. Les sections suivantes présentent les travaux connexes sur la traduction automatique pour les langues africaines. Nous présentons ensuite l'histoire de la langue Kpelle, en examinant ses caractéristiques linguistiques uniques. Ensuite, nous discutons du processus de création de l'ensemble de données et du benchmarking du corpus à l'aide du modèle NLLB et des résultats obtenus. Nos contributions sont les suivantes : (a) Création d'un corpus bilingue anglais-Kpelle qui contient 3234 paires de traductions. (b) L’approche méthodologique de collecte, de nettoyage et d’alignement des données offre un cadre reproductible pour d’autres chercheurs travaillant avec des langues à faibles ressources. (c) Comparaison de l'ensemble de données sur NLLB avec un BLEU de ≈ 30 pour la traduction kpe_Latn → eng_Latn et un BLEU de ≈ 24 pour la traduction eng_Latn → kpe_Latn.

## 2 Travaux connexes

## 2.1 Examen des efforts déployés dans les ensembles de données linguistiques à faibles ressources

Le développement d'outils robustes de TAL pour les langues sous-dotées est limité par la rareté des données, posant des défis significatifs pour des tâches comme la traduction automatique. Pour relever ce défi, diverses initiatives ont été prises pour élargir la couverture linguistique et améliorer la qualité des traductions. Des projets menés par la communauté comme Masakhane ont joué un rôle pivot dans la construction de jeux de données et de modèles pour les langues africaines grâce à une approche collaborative impliquant des chercheurs et des locuteurs natifs (Nakatumba-Nabende et al., 2024; Akinfaderin, 2020). Le Lacuna Fund a soutenu davantage ces efforts en finançant la création de ressources textuelles et vocales open-source pour les langues africaines (Akinfaderin, 2020; Nakatumba-Nabende et al., 2024; Asamoah Owusu et al., 2022; Vydrin et al., 2022; Asmelash Teka Hadgu et al., 2022; Wanjawa et al., 2024; Adelani et al., 2022). L'ambitieux projet « No Language Left Behind » (NLLB) de Meta a fait des progrès significatifs dans la construction de systèmes de traduction automatique pour plus de 200 langues, dont beaucoup sont peu dotées (Team et al., 2022). L'équipe NLLB (Team et al., 2022) a utilisé l'exploration de données pour transformer d'énormes jeux de données monolingues en nouvelles données d'entraînement pour les langues sous-dotées et a employé de nouvelles approches de modélisation, comme le Sparsely Gated Mixture of Experts, pour améliorer la qualité de la traduction (Team et al., 2022). Cependant, NLLB (Team et al., 2022), comme de nombreuses autres initiatives, se concentre principalement sur les langues ayant des normes écrites établies, laissant de côté les langues ayant des traditions écrites limitées ou inexistantes.

Au-delà des projets à grande échelle, la création de corpus spécialisés s’est avérée vitale pour répondre aux besoins de diversité des données et d’adaptation des domaines de langues et de régions spécifiques (Agyei et al., 2024; Maillard et al., 2023). Le corpus Twi-2-ENG de (Agyei et al., 2024) est un exemple récent, fournissant une ressource complète pour la langue twi, englobant un large éventail de genres pertinents pour les communautés twi-parlantes ghanéennes. Ce corpus vise à soutenir les applications de TAL comme la traduction automatique et la recherche linguistique en offrant une plateforme de recherche pour des traductions précises et une meilleure compréhension de la linguistique Twi (Agyei et al., 2024; George et al., 2024; Williams et al., 2018). Un autre exemple est le programme LORELEI, initié par DARPA, qui cible la recherche et le développement de technologies linguistiques visant à réduire la dépendance aux corpus manuellement transcrits et traduits (Nguyen et al., 2022; Agyei et al., 2024; Goyal et al., 2021). Ce programme a facilité la collecte d'échantillons linguistiques et de données pour plusieurs langues africaines, y compris le haoussa, le zoulou, le yoruba, le twi, le somali, le swahili et le wolof, contribuant à l'essor des ressources linguistiques pour ces langues (Agyei et al., 2024; Goyal et al., 2021; Team et al., 2022).

## 2.2 Travaux antérieurs sur la famille des langues du Mande

Les recherches existantes en TAL sur les langues mandées se concentrent principalement sur des langues individuelles, avec peu d'études croisées ou de jeux de données complets représentant la famille plus large (Vydrin, 2018). Quelques études ont examiné des phénomènes linguistiques spécifiques, tels que l'origine de l'ordre des mots S-O-V-X (Vydrin, 2018), les événements de mouvement en bambara (Vydrin, 2018), et l'évolution des systèmes tonaux (Konoshenko, 2008 ; Vydrin, 2018). Des efforts de documentation linguistique et de création de corpus pour les langues mandéennes ont également été entrepris (George et al., 2024; Nakatumba-Nabende et al., 2024; Akinfaderin, 2020; Team et al., 2022). Par exemple, une esquisse grammaticale du Beng, une langue mande du sud, a été développée (Paperno, 2014). De plus, la recherche sur la langue kakabe, une langue mande occidentale, s’est concentrée sur la prosodie dans la grammaire (Vydrina, 2017). Cependant, ces efforts se concentrent généralement sur des langues individuelles ou des phénomènes linguistiques spécifiques, et ne fournissent donc pas de ressources ou de jeux de données complets nécessaires aux applications de TAL multilingues à travers la famille linguistique plus large du Mande.

## 2.3 Lacunes comblées par le jeu de données Kpelle

L’ensemble de données Kpelle vise à combler une lacune critique dans la recherche actuelle en fournissant le premier ensemble de données bilingues accessible au public pour la langue Kpelle. Malgré être l'une des langues les plus parlées au Liberia et en Guinée, le Kpelle reste sévèrement sous-représenté dans la recherche en TALN, manquant de tout jeu de données publiquement disponibles existant. Cette absence découle de plusieurs facteurs, notamment le statut du Kpelle en tant que langue à faibles ressources avec une présence numérique limitée, les complexités découlant de ses variations dialectales en Guinée et au Libéria (Konoshenko, 2008; Vydrin, 2018) et l'absence d'orthographe standardisée (Konoshenko, 2024). L'ensemble de données de ce travail fournira une ressource indispensable pour développer et évaluer des outils de TALN pour le Kpelle, permettant des avancées dans des tâches telles que la traduction automatique, la modélisation linguistique et la reconnaissance vocale. En rendant ce jeu de données publiquement disponible, le projet contribue à l'objectif plus large de promotion de la diversité linguistique et de l'inclusion pour les langues africaines.

## 3 Vue d'ensemble de Kpelle

Comme mentionné précédemment, le Kpelle appartient à la branche sud-ouest de la famille des langues mandées. La figure 1 illustre comment Kpelle s'inscrit dans ce contexte linguistique plus large, démontrant sa relation avec d'autres langues parlées à travers le Libéria.

Kpelle se vante d'une riche tradition orale, avec des contes, des proverbes et des chansons jouant un rôle central dans la préservation de l'histoire et des valeurs culturelles du peuple (Thach, 1981). La tradition orale a été essentielle pour maintenir la langue à travers les générations, surtout puisque le texte écrit est limité (Thach, 1981). En outre, le Kpelle est confronté à des défis en matière de représentation et de recherche linguistique extensive en raison de son statut de faibles ressources.

De plus, des influences externes ont impacté la langue Kpelle. Aux 19e et 20e siècles, les interactions avec les colonisateurs européens et les groupes ethniques voisins ont introduit de nouveaux vocabulaires dans la langue (Thach, 1981). Cependant, le Kpelle a conservé sa structure linguistique de base et continue de prospérer comme moyen de communication et d'identité culturelle pour ses locuteurs (Thach, 1981).

## 3.1 Caractéristiques linguistiques

Dans cet article, nous nous concentrons sur le Kpelle libérien qui présente des caractéristiques linguistiques distinctes qui le distinguent au sein de la famille des langues mande.

## 3.1.1 Phonétique

Le Kpelle utilise un système de sons avec un riche éventail de consonnes et de voyelles (Thach, 1981; Vydrin, 2018; Konoshenko, 2024; Thach et al., 1981). Notamment, il comprend des consonnes occlusives labiovélaires telles que /ɡb/ et /kp/, qui sont dites simultanément aux lieux d'articulation vélaire et bilabiale et représentent des consonnes simples (Thach, 1981; Thach et al., 1981; Vydrin, 2018). Ces sons sont relativement rares dans les langues mondiales et contribuent au profil phonologique unique de Kpelle. Le système de voyelles de Kpelle comporte sept voyelles orales et leurs homologues nasales, ce qui constitue un inventaire vocal complexe (Vydrin, 2018). Les variations dialectales influencent la prononciation, en particulier avec le son /s/ (Thach, 1981). Dans certaines régions, le /s/ peut ressembler au /s/ anglais ; dans d'autres, il peut ressembler à /ʃ/ (comme dans « ship ») ou /h/ (Thach, 1981). Ces formes de variations peuvent poser des difficultés pour les apprenants de la langue.

## 3.1.2 Syntaxe

Le Kpelle suit une structure de phrase Sujet-Verbe-Objet (SVO), qui s’aligne sur les modèles syntaxiques de nombreuses langues du monde, y compris l’anglais (Thach, 1981; Vydrin, 2018; Konoshenko, 2008). Cette structure syntaxique facilite dans une certaine mesure la traduction du kpellé en anglais. Le Kpelle distingue également entre les noms dépendants et indépendants, s’apparentant à l’idée de possession inaliénable et aliénable observée dans d’autres langues (Thach, 1981 ; Vydrin, 2018). Par exemple, les parties du corps et les termes de parenté sont traités différemment grammaticalement par rapport aux autres noms, affectant les constructions possessives (Thach, 1981 ; Vydrin, 2018).

Les modificateurs en Kpelle suivent généralement les noms qu’ils décrivent (Thach, 1981), et la langue emploie des postpositions plutôt que des prépositions (Vydrin, 2018). La sérialisation des verbes est également une caractéristique de Kpelle (Heine et Reh, 1984), où plusieurs verbes sont utilisés séquentiellement pour transmettre des actions ou des événements complexes sans conjonctions.

p04-01.png

Figure 1 : Aperçu de la famille des langues libériennes sous la branche Niger-Congo.

## 3.1.3 Grammaire

La grammaire Kpelle a un système complexe de pronoms qui reflètent des distinctions de personne, de nombre et parfois de genre (Thach, 1981; Vydrin, 2018). Le système verbal marque le temps, l'aspect et le mode à travers les affixes et les particules (Thach, 1981; Thach et al., 1981). Par exemple, il existe des marqueurs spécifiques pour les temps passé, présent et futur ainsi que pour les actions accomplies et en cours (Thach et al., 1981).

Les classes nominales en Kpelle sont moins marquées que dans certaines autres langues africaines mais existent et peuvent affecter l'accord au sein de la phrase (Vydrin, 2018). Le kpelle emploie des particules emphatiques comme « bé » pour exprimer l'emphase ou la focalisation dans une phrase (Thach, 1981). Puisque le ton et le stress sont principalement utilisés pour transmettre une signification lexicale et grammaticale (Thach, 1981; Thach et al., 1981; Vydrin, 2018) - ces particules jouent un rôle important dans l'ajout de nuances et d'accentuation sans altérer la structure tonale.

## 3.1.4 Tonalité

Le Kpelle libérien est une langue tonale, ce qui signifie que le ton auquel une syllabe est prononcée peut changer entièrement le sens du mot (Thach, 1981; Thach et al., 1981; Vydrin, 2018; Konoshenko, 2024, 2008). Le Kpelle présente trois niveaux de tons : haut, moyen et bas (Thach, 1981; Vydrin, 2018; Konoshenko, 2008). Les tons peuvent être de niveau (restant les mêmes tout au long de la syllabe) ou de contour (changement de hauteur au sein de la syllabe) (Thach, 1981; Thach et al., 1981; Konoshenko, 2008). Ce système tonal est essentiel pour distinguer des mots qui sont par ailleurs phonétiquement identiques (Konoshenko, 2008). Par exemple, (Konoshenko, 2008) présente que «les mots simples dans Kpelle forment plusieurs groupes selon les modèles tonaux qui sont attribués à ces mots lexicalement», et les groupes peuvent être regroupés en catégories connues sous le nom de classes tonales (Konoshenko, 2008). De plus, une seule syllabe prononcée avec un ton haut peut signifier une chose (lá, signifiant bouche); avec un ton moyen, cette même syllabe communique (la, signifiant cela), tandis que la même syllabe avec un ton bas signifie quelque chose de complètement différent (là, signifiant si) (Thach, 1981).

Le ton joue également un rôle grammatical en Kpelle, influençant les temps et les aspects des verbes (Konoshenko, 2008). Les motifs de tonalité indiquent si une action est terminée, en cours ou habituelle. Cette dépendance au ton ajoute une couche de complexité à l'apprentissage et au traitement informatique de Kpelle, car une représentation tonale précise est essentielle, en particulier pour ce travail. Le tableau 1 présente les tons observés en Kpelle avec des exemples.

Tableau 1: Niveaux tonaux dans Kpelle adapté de (Thach, 1981; Weako, 2024)

p04-02.png

## 3.1.5 Système d'écriture

Historiquement, Kpelle a été principalement une langue orale, mais les gens ont travaillé à développer des systèmes d'écriture qui favorisent l'alphabétisation et la documentation. Un exemple est le syllabaire Kpelle créé par le chef Gbili dans les années 1930, une écriture autochtone conçue pour représenter les sons du Kpelle (African 671, 2019). Cependant, peu de personnes utilisent ce script aujourd'hui (African 671, 2019).

Plus communément, le Kpelle est écrit en utilisant une orthographe basée sur le latin (Vydrin, 2018). Ce système a été influencé par divers érudits et linguistes, tels que William E. Welmers, qui a travaillé sur le développement d'orthographes pratiques pour les langues africaines au milieu du 20e siècle (Konoshenko, 2008). L'orthographe basée sur l'alphabet latin comporte souvent des signes diacritiques pour indiquer les variations tonales (Konoshenko, 2024; Thach, 1981); de plus, l'absence de standardisation entraîne des incohérences dans les documents écrits (Konoshenko, 2024; Thach, 1981).

Le dictionnaire Kpelle de (Leidenfrost et McKay, 2005) intègre des marques tonales et fournit des ressources précieuses pour les apprenants et les chercheurs en linguistique (Thach, 1981 ; Konoshenko, 2008). Les matériaux du Kpelle Literacy Center à Totota utilisent également l'alphabet latin pour promouvoir la littératie écrite parmi les locuteurs natifs du Kpelle (Thach, 1981). L'absence d'une orthographe universellement acceptée reste un défi, compte tenu des variations entre le Kpelle libérien et le Kpelle guinéen (Thach, 1981 ; Konoshenko, 2008).

## 4 Création d'un ensemble de données

La création de l'ensemble de données English-Kpelle impliquait la planification et l'exécution pour assurer la pertinence, l'exactitude et la pertinence culturelle des données. Notre objectif principal était de compiler un corpus facilitant une communication efficace pour les individus qui peuvent ne pas parler Kpelle, en particulier dans les interactions sociales quotidiennes et les services essentiels. Cette section décrit les sources et les méthodes de collecte de données, les étapes de prétraitement et les processus d'alignement de la traduction utilisés pour construire l'ensemble de données.

## 4.1 Collecte des données

## 4.1.1 Sources

Les sources utilisées dans la construction de l'ensemble de données ont couvert une combinaison de scénarios pratiques et culturellement pertinents:

Phrases de voyage et de tourisme. Nous avons identifié des phrases et des questions courantes fréquemment posées par les touristes et les voyageurs lorsqu'ils visitent un nouvel endroit. Habituellement, en raison de leur disposition inconnue à l'endroit, nous nous sommes concentrés sur les phrases qui couvraient les salutations, les demandes de renseignements sur les emplacements, les coûts, les conditions météorologiques et d'autres interactions essentielles. Les phrases ont été tirées des sites web de voyage et d'enseignement des langues suivants : les Phrases de voyage de Business Insider (Abadi, 2018), les Phrases essentielles d'EF Education First (B, 2018), l'Anglais pour le tourisme et les voyages d'Online Teachers UK (Writer, 2017), les Phrases de langue avant de voyager de Go Overseas (Perez, 2022), le Phrasebook de voyage accessible de Premiki (Limited, 2018), et le Phrasebook afrikaans de Wikivoyage (Wikivoyage, 2005).

Textes religieux. La littérature religieuse, comme la Bible, contient souvent une richesse de matériel traduit qui peut être précieux pour les ensembles de données linguistiques. Nous avons ajouté quelques extraits de textes religieux accessibles au public qui ont été traduits en Kpelle.

Matériel éducatif. Des portions significatives du jeu de données proviennent du livre A Learner Directed Approach to Kpelle de Sharon V. Thach (Thach, 1981), English-Kpelle Dictionary, with a Grammar Sketch and English-Kpelle Finder List (Leidenfrost et McKay, 2005), We Have Come To Learn Kpelle (Ricks, 2009). Ces ressources contenaient du contenu bilingue, y compris des paires de phrases anglais-kpelle correspondantes, des paragraphes anglais autonomes et des paragraphes kpelle autonomes.

## 4.1.2 Méthodes

Extraction de données. Nous avons rassemblé une liste d'expressions et de phrases essentielles à la communication quotidienne sur les sites Web de voyages et de tourisme. Ces phrases ont été sélectionnées en fonction de leur fréquence d'utilisation et de leur utilité pour faciliter l'interaction introductive.

Traduction. Pour les paragraphes en anglais ou en Kpelle qui n’avaient pas de traduction correspondante, nous avons engagé un locuteur natif Kpelle avec une expertise linguistique pour fournir des traductions précises.

Segmentation des paragraphes. Dans les cas où le matériel source fournissait des paragraphes plutôt que des phrases individuelles, nous avons segmenté le texte en paires de phrases. Cette approche a augmenté la granularité de l'ensemble de données, le rendant adapté aux tâches de traduction automatique.

Vérification experte. Toutes les phrases traduites ont été examinées par des experts de la langue Kpelle pour vérifier l'exactitude des traductions, la correction du ton et de la grammaire, ainsi que l'adéquation du contexte.

## 4.2 Prétraitement des données

## 4.2.1 Nettoyage

Les données brutes collectées contenaient des incohérences telles que des erreurs typographiques, un langage informel et un contenu non pertinent. Nous avons effectué un processus de nettoyage approfondi pour éliminer ces anomalies. Cela comprenait la vérification orthographique, la correction des erreurs grammaticales et l'élimination des entrées en double. Une attention particulière a été accordée à la résolution des incohérences de traduction, en particulier lorsque plusieurs traductions existaient pour une seule phrase anglaise. La traduction la plus exacte et la plus appropriée au contexte a été choisie en fonction des conseils d’experts.

## 4.2.2 Normalisation

Étant donné l'absence d'un système d'écriture universellement accepté par Kpelle, nous avons adopté l'orthographe latine couramment utilisée dans le matériel éducatif et les programmes d'alphabétisation. Les marques diacritiques ont été standardisées pour représenter avec précision les variations tonales. Toutes les données textuelles ont été encodées en utilisant UTF-8 Unicode pour assurer la compatibilité entre différentes plateformes et outils. Cela était essentiel pour préserver les caractères spéciaux et les marqueurs tonaux uniques au Kpelle. Pour maintenir la cohérence, tout le texte a été converti en un format de casse standard, sauf lorsque la capitalisation était nécessaire pour les noms propres et le début des phrases.

## 4.2.3 Segmentation

Le texte a été segmenté en phrases individuelles à l'aide d'indices de ponctuation et de règles linguistiques spécifiques au Kpelle. Ce processus a été vérifié manuellement en raison du potentiel de mauvaise interprétation par les tokeniseurs automatisés non adaptés au Kpelle. Dans les phrases, les mots ont été tokenisés sur la base d'espaces blancs et de modèles morphologiques. Cela a facilité les tâches de traitement ultérieures telles que l'alignement et l'analyse statistique. Kpelle utilise souvent des contractions et des mots composés. Ceux-ci ont été soigneusement identifiés et traités selon les directives linguistiques pour assurer une tokenisation précise.

## 5 Statistiques et analyse des ensembles de données

## 5.1 Aperçu quantitatif

L'ensemble de données contient 3234 entrées correspondant à des paires de traduction Kpelle-anglais uniques. Typiquement, chaque entrée a une phrase de Kpelle jumelée avec son équivalent en anglais; Cependant, certaines entrées contiennent des phrases sous une seule unité de traduction (par exemple, des phrases composées ou complexes conservées intactes pour préserver le contexte). Au total, l’ensemble de données contient 30 021 mots (14 790 en Kpelle et 15 231 en anglais) et 4 369 phrases (2 202 en Kpelle et 2 167 en anglais). Les phrases les plus longues contiennent 70 mots en Kpelle et 49 mots en anglais, les plus courtes étant un seul mot dans l'une ou l'autre langue. De plus, il y a 4 702 mots uniques en Kpelle et 3 579 mots uniques en anglais, résultant en un vocabulaire global de 8 281 entrées. Ces statistiques en font la plus grande ressource bilingue anglais-kpelle accessible au public à ce jour.

## 5.2 Longueur de phrase

Après notre analyse de distribution, nous avons observé que la plupart des phrases en anglais variaient de 3 à 15 mots, avec une longueur moyenne d'environ 8 mots par phrase. Les phrases de Kpelle varient davantage en raison de la présence (ou de l'absence) de certains mots fonctionnels et de la possibilité d'encoder plusieurs concepts en une seule phrase. Cependant, la longueur moyenne des phrases de Kpelle est d'environ 7 mots, la plupart des phrases se situant entre 3 et 12.

p06-01.png

Figure 2 : Distributions de longueur de phrase pour l'anglais (haut) et le kpellé (bas), illustrant la variabilité inhérente du corpus. (b) Distribution de longueur de phrase en kpellé

Le large éventail de longueurs de phrases reflète l'inclusion dans l'ensemble de données d'énoncés simples et plus complexes. Les phrases courtes d'un seul mot correspondent souvent à des exclamations, des salutations ou de courtes invites, tandis que les phrases plus longues proviennent de documents religieux ou éducatifs qui contiennent des clauses intégrées et un texte descriptif.

## 5.3 Fréquence du vocabulaire

En termes de vocabulaire, les dix mots anglais les plus fréquents étaient man (116), good (93), town (93), want (83), go (75), going (65), one (61), house (59), baby (54), went (53). De même, les dix mots Kpelle les plus fréquents étaient su (177), pâi (143), la (123), kaa (123), kɛ̀ (112), mɛ (108)ni, pɔ̂ri (104), li (101), kɛ (99), kɛ̂i (82).

Même si nous supprimons les mots vides courants, les mots anglais fréquents indiquent une forte présence d'articles, de pronoms et de verbes couramment utilisés, reflétant l'usage conversationnel quotidien. Du côté du Kpelle, l'utilisation répétée de mots fonctionnels comme a, da, et e souligne des nécessités syntaxiques similaires. Ces observations ont conduit à un Hapax Legomena anglais (mots qui apparaissent une fois) de 1732 et un Kpelle Hapax Legomena de 2714.

Un nombre élevé d'hapax legomena suggère un vocabulaire riche et diversifié, mais il indique également que de nombreux mots apparaissent dans l'ensemble de données avec une fréquence minimale. Cette rareté pourrait poser des défis pour certains modèles de TALN, car les mots à faible fréquence entraînent souvent des embeddings moins robustes et des taux plus élevés de jetons hors vocabulaire (OOV).

## 5.4 Couverture du domaine

Nous avons effectué une classification basée sur les mots-clés dans les catégories courantes pour comprendre l'étendue thématique de l'ensemble de données. Le tableau 2 montre que les catégories Conversation Quotidienne (664) et Ménage (214) prédominent, tandis que les catégories sous-représentées étaient Religion (27), Santé (21) et Éducation (14). Il convient de noter qu'environ 30% de l'ensemble de données reste non classé, reflétant des expressions idiomatiques et un contenu difficilement mappé à des catégories prédéfinies. Cependant, la large couverture de l'ensemble de données, compte tenu du nombre d'entrées, garantit que l'ensemble de données peut servir une variété de cas d'utilisation.

## 5.5 Observations et défis

Même si nous adoptons un script standardisé basé sur le latin, la nature dynamique et évolutive de l'orthographe de Kpelle continue d'introduire des variations d'orthographe et de marquage de ton tout au long de l'ensemble de données. Ces incohérences soulignent les défis plus larges de la documentation d'une langue avec des traditions écrites limitées et mettent en évidence l'importance d'un affinement continu des conventions orthographiques. De plus, la faible représentation de domaines tels que la Religion, la Santé et l'Éducation met en lumière des pistes pour de futures collectes de données afin d'atteindre une couverture plus équilibrée. La distribution des sujets montre également que des domaines clés, tels que Religion, Santé et Éducation, restent sous-représentés, soulignant les domaines potentiels pour la collecte de données et l'expansion du corpus à venir afin d'obtenir une couverture plus équilibrée.

p07-01.png

Tableau 2 : Distribution des phrases par domaine

## 6 Expérimentations et Benchmarking

Cette section présente nos expériences de traduction automatique et de benchmarking utilisant le modèle NLLB par (Team et al., 2022). Nous décrivons nos modèles de base, esquissons le processus de réglage fin, rapportons les résultats quantitatifs en utilisant des métriques d'évaluation standard, et fournissons une analyse comparant nos résultats avec les performances précédemment rapportées de NLLB-200 dans d'autres langues africaines. La figure 3 résume visuellement ce processus.

## 6.1 Modèles de base et configuration expérimentale

Compte tenu de sa forte performance dans les langues africaines à faibles ressources, nous avons utilisé le modèle NLLB de Meta comme base de référence. Nos expériences se concentrent sur deux versions de l'ensemble de données Kpelle: La version 1 (V1) contient 1 667 phrases Kpelle et 1 638 phrases anglaises (3 852 et 2 952 mots uniques). La Version 2 (V2) bénéficie des efforts d'augmentation des données, produisant 2 202 phrases en Kpelle et 2 167 en anglais (4 702 et 3 579 mots uniques). Nous avons cherché à évaluer comment l'expansion du corpus (de 1 518 à 2 005 paires de traductions) affecte la qualité de la traduction en anglais → Kpelle (eng_Latn → kpe_Latn) et Kpelle → anglais (kpe_Latn → eng_Latn). Nous divisons chaque jeu de données en deux ensembles, entraînement et test, selon un rapport de 9:1 et mettons de côté l'ensemble de test. Ensuite, ces ensembles ont été ajustés pour 10k, 30k et 60k pas au-dessus de NLLB en utilisant Adafactor comme optimiseur avec une taille de lot de 8, contraint par les exigences de mémoire du GPU Quadro RTX 6000, les temps d'entraînement variaient entre 30 minutes et 6 heures, en fonction du nombre de pas et de la version de l'ensemble de données. Nous avons entraîné un tokenizer spécifique au Kpelle (un modèle SentencePiece (Kudo et Richardson, 2018)) sur les données de Penedo et al (2024) pour gérer les jetons hors vocabulaire, puis enrichi le tokenizer NLLB standard avec les jetons manquants, assurant ainsi la compatibilité avec le vocabulaire des sous-mots du modèle. Enfin, nous avons utilisé sacreBLEU (Post, 2018) pour mesurer le BLEU, la précision des 1-4-grammes, la pénalité de brièveté (BP), les longueurs des hypothèses/références, et chrF2++ pour évaluer le modèle affiné.

p08-01.png

Figure 3 : Affinement de NLLB-200 avec le Kpelle : (a) Adaptation du modèle pour la traduction bidirectionnelle, et (b) un exemple de traduction. (a) Affinement de NLLB-200 avec le Kpelle. (b) Exemple de traduction utilisant le modèle affiné.

## 6.2 Résultats

p08-02.png

p08-03.png

Tableau 3 : Performance de NLLB lorsqu'il est ajusté sur deux versions du jeu de données anglais-Kpelle (V1 et V2) à 10k, 30k et 60k étapes. Les métriques (BLEU, chrF2++, précision des 1-4-grammes et BP) sont rapportées pour eng_Latn→kpe_Latn et kpe_Latn→eng_Latn. Les scores en gras indiquent la meilleure performance.

Le tableau 3 résume les résultats pour NLLB affiné sur V1 et V2 de l'ensemble de données Kpelle sur 10k, 30k et 60k étapes d'entraînement.

Nous observons que le passage de V1 (1 518 entrées) à V2 (2 005 entrées) a amélioré les scores BLEU dans certains scénarios, en particulier pour la traduction kpe_Latn → eng_Latn à des nombres d'étapes plus élevés (par exemple, 30k, 60k). Ce résultat s'aligne sur l'attente plus large selon laquelle des données supplémentaires dans le domaine peuvent améliorer les performances du modèle dans des contextes à faibles ressources. De plus, nous avons également observé que l'augmentation des étapes de fine-tuning de 10k à 30k et 60k a généralement donné des gains incrémentiels pour les deux versions. Cependant, les améliorations étaient à nouveau plus marquées lors de la traduction du Kpelle vers l'anglais. En revanche, la traduction eng_Latn → kpe_Latn a montré des gains modestes, ce qui suggère qu'une optimisation supplémentaire peut être nécessaire pour obtenir des résultats comparables en termes de qualité de traduction pour le Kpelle.

## 6.3 Analyse et comparaison avec les benchmarks NLLB-200

Les rapports de Team et al. (2022) soulignent la performance de NLLB-200 dans plusieurs langues africaines (par exemple, Hausa, Igbo, Swahili, Yoruba). Comme le montre le tableau 4, M2M-100, MMTAfrica et NLLB-200 donnent des scores BLEU et chrF2++ variables pour ces langues. Étant donné les différences de structure linguistique, de taille des jeux de données et de couverture des domaines, les comparaisons croisées entre langues doivent être faites avec prudence. Cependant, les scores que nous observons pour le Kpelle (BLEU dans la gamme de 20-30 selon la direction et les étapes d'entraînement) sont généralement cohérents avec la gamme de NLLB-200 pour les autres langues africaines.

p08-04.png

Tableau 4: Performance de BLEU/chrF2++ sur certaines langues africaines (eng_Latn ↔ xx) pour MMTAfrica, M2M-100* et NLLB-200 (Team et al., 2022).

Notre meilleur BLEU de 30,28 à 60k pas surpasse les performances de la limite inférieure de NLLB-200 (22,4 BLEU sur Wolof), les résultats moyens (24,5 BLEU sur Luo, 26,6 BLEU sur Youruba, 27,4 BLEU sur Luganada), bien qu'il reste inférieur aux performances élevées du modèle (48,1 BLEU sur Swahili). La traduction eng_Latn → kpe_Latn est légèrement en retard, atteignant environ 24,46 BLEU avec V1 à 30k étapes. Ce résultat est comparable et supérieur aux résultats de NLLB-200 (≈ 25,8 BLEU dans certaines langues) mais inférieur à ses valeurs les plus élevées observées (37,9 BLEU en swahili). Les traductions de Kpelle ont le potentiel d'atteindre les niveaux de performance les plus élevés de NLLB-200 avec une augmentation et un ajustement supplémentaires des données. Cependant, les nuances spécifiques à la langue, telles que les variations orthographiques du Kpelle, la standardisation limitée et la taille relativement petite du corpus, limitent actuellement les performances du modèle.

## 7 Conclusion

Cet article présente le premier ensemble de données anglais-Kpelle accessible au public pour la traduction automatique. Notre corpus compte plus de 2 000 paires de traductions de divers domaines, tels que la conversation quotidienne, les activités domestiques et les textes religieux. Nous avons démontré l'utilisabilité de l'ensemble de données en affinant le modèle NLLB de Meta sur deux versions de corpus. Nos expériences ont révélé que l'augmentation de données améliore considérablement les performances de traduction, en particulier dans la direction du kpelle vers l'anglais à un nombre d'étapes d'ajustement fin plus élevé. Ces résultats soulignent l'importance de l'expansion des données spécifiques au domaine pour améliorer la qualité de la traduction pour les langues à faibles ressources. En outre, l'analyse comparative des résultats NLLB-200 signalés met en évidence le potentiel des systèmes Kpelle NLP pour atteindre des niveaux de performance compétitifs, compte tenu de la conservation continue des données et de la mise au point itérative.

## 8 Limites

1. Expansion de l'ensemble de données et couverture du domaine : Bien que nous ayons progressé dans la construction d'un ensemble de données représentatif anglais-kpelle, certains écarts persistent. Les efforts futurs pourraient se concentrer sur la collecte de matériaux spécifiques à un domaine à partir de catégories sous-représentées telles que la nature, l'environnement et les domaines techniques spécialisés afin d'améliorer davantage la couverture du domaine de l'ensemble de données. L'ajout de données dialectales plus variées est également essentiel pour saisir la richesse linguistique du Kpelle de manière plus complète.

2. Applications NLP plus larges: Au-delà de la traduction automatique, l'ensemble de données peut être une base pour d'autres tâches NLP, y compris la reconnaissance vocale, la modélisation du langage et l'analyse des sentiments. Nous avons l'intention d'explorer ces

avenues, s'appuyant sur les bases établies ici pour développer des outils robustes et sensibles au contexte pour la langue Kpelle.

3. Évaluation transversale limitée : Notre évaluation actuelle repose exclusivement sur l'ajustement fin du modèle NLLB de Meta. Bien que NLLB fournisse une base solide pour la traduction à faibles ressources, cela limite notre compréhension de la façon dont l'ensemble de données fonctionne sur diverses architectures. En tant que travaux futurs, nous prévoyons de comparer une version étendue de l'ensemble de données sur des modèles supplémentaires, y compris M2M-100 et BLOOMZ, afin de mieux évaluer la transférabilité et la généralisation. Nous avons également l'intention d'intégrer des métriques d'évaluation complémentaires, telles que TER et METEOR, pour fournir une analyse plus complète de la performance des modèles.

4. Manque d'analyse qualitative des erreurs: La portée actuelle de ce travail visait à présenter le premier jeu de données anglais-Kpelle et à comprendre le potentiel de Kpelle en comparant sur une base de référence solide comme le modèle NLLB de Meta. Compte tenu de cela, nous n'avons pas effectué d'analyse qualitative des erreurs de traduction générées pour l'ensemble de tests retenus. Dans les travaux futurs, nous prévoyons d'introduire des boucles d'évaluation humaine où des locuteurs natifs du kpelle évalueront la qualité des traductions et identifieront les erreurs systématiques. Cette rétroaction guidera les améliorations ciblées du modèle et favorisera une compréhension plus fine des défis linguistiques de l'ensemble de données.

## 8.1 Appel à l'action

Nous invitons les chercheurs, les linguistes et les passionnés de technologies du langage à collaborer à l’élargissement et au perfectionnement de cet ensemble de données. En contribuant avec des ressources textuelles supplémentaires en Kpelle, en validant des traductions ou en développant de nouvelles techniques de TAL, la communauté de recherche peut aider à combler le fossé numérique auquel sont confrontées les langues peu dotées en ressources. Nous espérons que le travail présenté ici suscitera un nouvel intérêt pour le Kpelle et les autres langues mandées sous-représentées, stimulant ainsi l'innovation et l'inclusivité dans le TAL multilingue.

## 9 Remerciements

Nous reconnaissons les contributions de M. Aaron D. Y. Pope, de l'Université de Cuttington, et de M. Better Jallah, de l'Université de Liberia, qui nous ont servi d'experts en traduction Kpelle, fournissant des paires de traduction en Kpelle pour des phrases et des mots anglais recueillis.

## Notes

1 Dataset est disponible sur https://huggingface.co/datasets/IARG-UF/English-Kpelle-Corpus

2 Ce décompte fait spécifiquement référence à la Version 2 de notre jeu de données, qui étend les 1 518 paires de phrases initiales à 2 005 et augmente les entrées de mots de 1 181 à 1 229.

## Références

Mark Abadi. 2018. I've been to 25 countries and i can tell you there are only 11 phrases you need to get by anywhere.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Chinenye Emezue, Colin Leong, Michael Beukman, Shamsuddeen Hassan Muhammad, Guyo Dub Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ayoade Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Koffi Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A Few Thousand Translations Go a Long Way! Leveraging Pre-trained Models for African News Translation. arXiv preprint. ArXiv:2205.02022.

University of Wisconsin-Madison Students in African 671. 2019. Kpellehistory and brief intro. Lesson on syllabary and alphabet. Publisher: Pressbooks.

Emmanuel Agyei, Xiaoling Zhang, Stephen Bannerman, Ama Bonuah Quaye, Sophyani Banaamwini Yussi, and Victor Kwaku Agbesi. 2024. Low resource twienglish parallel corpus for machine translation in multiple domains (twi-2-eng). Deleted Journal, 27.

Adewale Akinfaderin. 2020. HausaMT v1.0: Towards English-Hausa neural machine translation. In Proceedings of the Fourth Widening Natural Language Processing Workshop, pages 144-147, Seattle, USA. Association for Computational Linguistics.

D. Asamoah Owusu, A. Korsah, B. Quartey, S. Nwolley Jnr., D. Sampah, D. Adjepon-Yamoah, and L. Omane Boateng. 2022. Github - ashesi-org/financial-inclusion-speech-dataset: A speech dataset to support financial inclusion created by ashesi university and nokwary technologies with funding from lacuna fund. https://github.com/Ashesi-Org/Financial-Inclusion-Speech-Dataset. [online] GitHub.

Asmelash Teka Hadgu, Gebrekirstos G. Gebremeskel, and Abel Aregawi. 2022. Machine Translation Benchmark Dataset for Languages in the Horn of Africa. Original-date: 2021-12-05T14:04:38Z.

Sara B. 2018. 13 important phrases to know in your second language.

Gideon George, Olubayo Adekanmbi, and Anthony Soronnadi. 2024. TangaleNLP: Building po tangle to english parallel corpora and machine translation of the tangle (tangale) language. In 5th Workshop on African Natural Language Processing.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, PengJen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzman, and Angela Fan. 2021. The flores-101 evaluation benchmark for low-resource and multilingual machine translation. Preprint, arXiv:2106.03193.

B. Heine and M. Reh. 1984. Grammaticalization and Reanalysis in African Languages. H. Buske.

Maria Konoshenko. 2024. Quotatives in guinean and liberian kpelle: A study of parallel bible corpora and non-biblical texts. Acta Linguistica Petropolitana, 19(3):558-583.

Maria Yu Konoshenko. 2008. Tonal systems in three dialects of the kpelle language. Mandenkan.

Taku Kudo and John Richardson. 2018. Sentencepiece: A simple and language independent subword tokenizer and detokenizer for neural text processing. CoRR, abs/1808.06226.

Siva Subrahamanyam Varma Kusampudi, Anudeep Chaluvadi, and Radhika Mamidi. 2021. Corpus creation and language identification in low-resource code-mixed Telugu-English text. In Proceedings of the International Conference on Recent Advances in Natural Language Processing (RANLP 2021), pages 744-752, Held Online. INCOMA Ltd.

Theodore E. Leidenfrost and John S. McKay. 2005. Kpelle-English Dictionary, with a Grammar Sketch and English-Kpelle Finder List. Language-LiteracyLiterature and Bible Translation Center- Lutheran Church in Liberia, Totota.

Lonely Planet Global Limited. 2018. 35 languages covered accessible travel phrasebook.

Jean Maillard, Cynthia Gao, Elahe Kalbassi, Kaushik Ram Sadagopan, Vedanuj Goswami, Philipp Koehn, Angela Fan, and Francisco Guzman. 2023. Small data, big impact: Leveraging minimal data for effective machine translation. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2740-2756, Toronto, Canada. Association for Computational Linguistics.

Joyce Nakatumba-Nabende, Claire Babirye, Peter Nabende, Jeremy Francis Tusubira, Jonathan Mukiibi, Eric Peter Wairagala, Chodrine Mutebi, Tobius Saul Bateesa, Alvin Nahabwe, Hewitt Tusiime, and Andrew Katumba. 2024. Building text and speech benchmark datasets and models for low-resourced east african languages: Experiences and lessons. Applied AI Letters, 5(2):e92.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144-2160, Online. Association for Computational Linguistics.

Vinh Van Nguyen, Ha Nguyen, Huong Thanh Le, Thai Phuong Nguyen, Tan Van Bui, Luan Nghia Pham, Anh Tuan Phan, Cong Hoang-Minh Nguyen, Viet Hong Tran, and Anh Huu Tran. 2022. KC4MT: A high-quality corpus for multilingual machine translation. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 5494-5502, Marseille, France. European Language Resources Association.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. 2020. Masakhane - machine translation for africa. Preprint, arXiv:2003.11529.

Denis Paperno. 2014. Sample texts in beng. Mandenkan, pages 106-111.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Martin Jaggi, Leandro von Werra, and Thomas Wolf. 2024. Fineweb2: A sparkling update with 1000s of languages.

Olivia Christine Perez. 2022. Helpful language phrases to learn before you travel | go overseas.

Matt Post. 2018. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 186-191, Belgium, Brussels. Association for Computational Linguistics.

Paul Kanmu Ricks. 2009. Kwaa Pa Kpelee-Woo Maa Kori(We Have Come to Learn Kpelle), first edition. Cuttington University.

NLLB Team, Marta R. Costa-jussà, James Cross, OnurÇelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Sharon V Thach. 1981. A Learner Directed Approach to Kpelle. A Handbook on Communication and Culture with Dialogs, Texts, Cultural Notes, Exercises, Drills and Instructions [microform] / Sharon V. Thach and Others. Distributed by ERIC Clearinghouse. Also contributed by Michigan State Univ., East Lansing. African Studies Center. Accessed: 20 February 2025 via National Library of Australia.

S.V. Thach, D.J. Dwyer, and Michigan State University. African Studies Center. 1981. Kpelle, a Reference Handbook of Phonetics, Grammar, Lexicon and Learning Procedures. [Prepared] for the United States Peace Corps at the African Studies Center of Michigan State University.

Valentin Vydrin. 2018. Mande languages.

Valentin Vydrin, Jean-Jacques Meric, Kirill Maslinsky, Andrij Rovenchak, Allashera Auguste Tapo, Sebastien Diarra, Christopher Homan, Marco Zampieri, and Michael Leventhal. 2022. Machine learning dataset development for manding languages. urlhttps://github.com/robotsmali-ai/datasets.

Alexandra Vydrina. 2017. A corpus-based description of Kakabe, a Western Mande language: prosody in grammar. Theses, Institut National des Langues et Civilisations Orientales.

Barack Wanjawa, Lilian D. A. Wanzare, Florence Indede, Owen McOnyango, Edward Ombui, and Lawrence Muchemi. 2024. Kencorpus: Kenyan Languages Corpus.

Jackson Weako. 2024. Libtralo kpelle keyboard help. Keyman.com.

Contributors Wikivoyage. 2005. West germanic language, spoken in south africa and namibia.

Adina Williams, Nikita Nangia, and Samuel Bowman. 2018. A broad-coverage challenge corpus for sentence understanding through inference. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pages 1112-1122, New Orleans, Louisiana. Association for Computational Linguistics.

Liam G.-Staff Writer. 2017. English for tourism: Essential uk travel phrases with examples.
