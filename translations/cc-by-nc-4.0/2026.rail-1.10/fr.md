> Machine translation (fr) of "Reclaiming African Voices: Surveying Indigenous Writing Systems for Inclusive NLP" by Mamady Traore, Ngoc Tan Le, Fatiha Sadat, https://aclanthology.org/2026.rail-1.10/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Réclamer les voix africaines : Enquête sur les systèmes d'écriture indigènes pour une NLP inclusive

Mamady Traore, Ngoc Tan Le, Fatiha Sadat

**Affiliations**  
Mamady Traore, Ngoc Tan Le, Fatiha Sadat  
Université du Québec à Montréal (UQAM)  
Montréal, QC, Canada  
, , 

## Résumé

Le TAL multilingue s'est rapidement développé grâce au pré-entraînement à grande échelle et au transfert interlingue, mais ces progrès restent structurellement inégaux selon les systèmes d'écriture. Cette étude recadre le TAL multilingue autour des systèmes d'écriture plutôt que des langues, affirmant que les systèmes d'écriture constituent un axe critique et sous-théorisé d'inégalité computationnelle. En nous concentrant sur les systèmes d'écriture africains — autochtones (Vai, Ge'ez, Tifinagh), modernes (ADLaM, N'Ko) et adaptés de l'arabe (Ajami) — nous analysons comment les propriétés des systèmes d'écriture interagissent avec l'infrastructure numérique, la tokenisation et la performance des tâches en aval. Nous organisons la littérature à travers quatre couches analytiques : infrastructurelle (Unicode et systèmes d'entrée), représentationnelle (efficacité de segmentation et allocation de vocabulaire), fonctionnelle (disparités au niveau des tâches), et épistémique (biais d'évaluation et le cadre "faible ressource"). En synthétisant les preuves de 47 études, nous montrons que les écarts de performance entre les scripts proviennent principalement de choix de conception d’ingénierie plutôt que de la complexité linguistique intrinsèque. Nous concluons en esquissant un programme de recherche pour les modèles de fondation multi‑écritures natifs, incluant des lois d'échelle sensibles aux écritures, des métriques d'équité des tokeniseurs et une réforme de l'évaluation. Nous soutenons que l'équité multi‑script n'est pas une préoccupation périphérique mais une condition préalable structurelle pour une véritable inclusion multilingue.

## Mots-clés

Scripts africains, systèmes d'écriture, décolonisation du TAL, biais de tokenisation, modélisation multilingue

## 1. Introduction

Le traitement automatique des langues (TAL) a réalisé des avancées multilingues substantielles grâce au pré-entraînement à grande échelle et au transfert interlingue. Pourtant, ces gains sont inégaux entre les systèmes d'écriture. La performance des modèles varie systématiquement avec la représentation des scripts, les conventions de formatage et le comportement de tokenisation, indiquant que la couverture multilingue ne se traduit pas automatiquement en équité au niveau des scripts (Reddy et al., 2026; Kanjirangat et al., 2025; Asprovska et Hunter, 2024).

Les infrastructures NLP actuelles restent implicitement latinocentriques. Les travaux antérieurs situent ce déséquilibre dans des dynamiques historiques et structurelles plus larges. Yan et Xu (2024) soutiennent que le développement du TAL africain reflète les hiérarchies linguistiques de l'ère coloniale et la dépendance technologique, présentant le défi comme infrastructurel plutôt que purement technique. Adebara (2024) affirme en outre que les paradigmes d'évaluation dominants reproduisent les normes occidentales, tandis que Ògúnrmí et coll. (2023) soutiennent que l'étiquette « faibles ressources » reflète elle-même une marginalisation structurelle plutôt qu'une limitation purement technique.

Le travail empirique confirme que les propriétés du script influencent directement le comportement du modèle. Reddy et al. (2026) montrent que l'exactitude arithmétique des grands modèles de langage (LLM) diminue considérablement lorsque les chiffres sont présentés dans des systèmes d'écriture sous-représentés tels que l'ADLaM et le N'Ko, démontrant une sensibilité à la distribution des systèmes d'écriture lors du pré-entraînement. Plus généralement, Shani et al. (2026) attribuent les écarts de performance interlingues à des choix architecturaux et de conception des données (en particulier la fragmentation de la tokenisation, le déséquilibre de l'encodage et l'échantillonnage biaisé) plutôt qu'à la complexité linguistique. En complément, Liu et al. (2025) démontrent que l'incorporation explicite de données de script pendant le pré-entraînement multilingue améliore les performances en aval, établissant la structure du script comme une variable de modélisation significative.

Les effets de script apparaissent également dans l'alignement interlingue et la numérisation. Le post-entraînement basé sur la translittération peut réduire partiellement les disparités de performance entre les scripts (Xhelili et al., 2024), ce qui indique que l'alignement de l'espace de représentation est sensible aux scripts. Au niveau infrastructurel, la normalisation limitée, les contraintes d'encodage et l'absence d'outils spécifiques aux systèmes d'écriture continuent de restreindre la faisabilité du TAL pour des traditions telles que le Wolofal (Le et al., 2025 ; Zaugg, 2020 ; Zaugg et al., 2022).

Collectivement, ces résultats indiquent que le problème n'est pas uniquement une rareté linguistique, mais un déséquilibre structurel entre les systèmes d'écriture. Les modèles multilingues peuvent inclure de nombreuses langues mais allouer une capacité de représentation disproportionnée aux scripts dominants (Liu et al., 2025 ; Teklehaymanot et Nejdl, 2025), certains nécessitant jusqu'à treize fois plus de tokens pour un contenu équivalent (Petrov et al., 2023 ; Asprovska et Hunter, 2024).

Cette étude apporte quatre contributions principales : (1) nous introduisons un cadre analytique centré sur les systèmes d'écriture pour le TAL multilingue, positionnant les systèmes d'écriture au même titre que la langue comme unité fondamentale d'analyse ; (2) nous proposons un modèle à quatre couches pour diagnostiquer systématiquement les inégalités induites par les systèmes d'écriture ; (3) nous synthétisons des preuves empiriques démontrant que les disparités de performance entre les systèmes d'écriture africains proviennent principalement de choix de conception technique, et non de la complexité linguistique ; (4) nous formulons un programme de recherche visant à développer des modèles de fondation multiscripts natifs, incluant la mise à l'échelle sensible aux systèmes d'écriture, des métriques d'équité des tokeniseurs et une réforme de l'évaluation.

## 2. Méthodologie

Cette étude adopte une méthodologie multidimensionnelle qui intègre l'analyse technique avec une critique sociotechnique. Nous avons mené une revue de littérature structurée dans les principaux forums de linguistique informatique de l'ACL Anthology, y compris les ateliers ACL, EMNLP, NAACL et AfricaNLP, ainsi que les preprints récents (2024–2026) sur arXiv. Des sources supplémentaires ont été identifiées via IEEE Access, la bibliothèque numérique ACM, SpringerLink, Google Scholar, les dépôts institutionnels de thèses, et des revues spécialisées telles que l'International Journal of Writing Systems ont également été consultées.

## 2.1. Mots-clés et Critères de Sélection

Les termes de recherche ont été regroupés en trois clusters booléens : (1) Système d'écriture/Identité : « African scripts », « Indigenous writing systems », « ADLaM », « Tifinagh », « N'Ko », « Ge'ez », « Ajami/Wolofal », « Vai » ; (2) Mécanique computationnelle : « Tokenization bias », « subword segmentation », « BPE fragmentation », « Unicode integration » ; (3) Cadres critiques : « Digital sovereignty », « data colonialism », « epistemic bias », « decolonial NLP ».

Les études ont été incluses si elles (a) présentaient des preuves empiriques de variation de performance associée aux scripts africains, (b) proposaient des interventions techniques pour la représentation numérique des systèmes d'écriture autochtones africains, ou (c) examinaient le développement historique ou l'infrastructure numérique soutenant ces scripts. La revue donne la priorité à la recherche contemporaine (2020–2026), tout en conservant les travaux fondamentaux sur la taxonomie des systèmes d'écriture et l'histoire de l'encodage pour l'ancrage contextuel. Après l'élimination des doublons et le criblage basé sur ces critères, un corpus final de N = 47 études a été sélectionné pour l'analyse en texte intégral.

## 2.2 Principales constatations et catégorisation

Chaque étude sélectionnée a été systématiquement codée à l'aide d'une matrice d'extraction structurée capturant les questions de recherche, les scripts ciblés, l'approche méthodologique et les contributions à la décolonisation des pipelines de traitement automatique du langage naturel.

Les résultats ont été organisés selon quatre couches analytiques : (1) Infrastructurelle : allocation Unicode, dispositions de clavier, disponibilité des polices et contraintes de rendu ; (2) Représentationnelle : efficacité de la tokenisation et distribution du vocabulaire ; (3) Fonctionnelle : performance des tâches en aval, y compris le raisonnement arithmétique, la reconnaissance d'entités nommées, la traduction automatique et l'analyse de sentiment ; et (4) Épistémique : souveraineté des données, hiérarchies coloniales et équité de l'évaluation.

La figure 1 illustre la répartition des études à travers ces couches, et le tableau 1 résume les travaux représentatifs, les scripts examinés et le focus thématique au sein de chaque catégorie.

p02-01.png

Figure 1 : Répartition des études étudiées dans le cadre analytique à quatre couches. Les études peuvent s'étendre sur plusieurs couches, de sorte que les dénombrements ne sont pas exclusifs.

p02-02.png

Tableau 1 : Résumé de la littérature étudiée par couche analytique, avec des études représentatives et un focus thématique

## 2.3. Limites

Le nombre d'études explicitement centrées sur les écritures africaines indigènes reste limité, et dans de nombreux cas, les écritures n'apparaissent que comme des variables secondaires, limitant la comparaison directe entre les écritures. La revue s’appuie également principalement sur les lieux de publication anglophones, qui peuvent négliger les travaux pertinents publiés dans les langues autochtones ou régionales qui ne sont pas indexés dans les principales bases de données.

## 3. Taxonomie des systèmes d'écriture africains et viabilité computationnelle

Les systèmes d'écriture africains couvrent un paysage diversifié de familles typologiques et de trajectoires historiques, incluant des systèmes d'écriture autochtones de longue date, des systèmes modernes inventés localement (néo-traditionnels) et des traditions adaptées — notamment le latin et l'arabe (Ajami) — intégrées dans les communautés linguistiques africaines au fil des siècles (Kelly, 2018; Voogt, 2014). Cette diversité entraîne des conséquences informatiques directes: la typologie de script influence le rendu des polices, la conception du clavier, l’inclusion Unicode et les couches de représentation des pipelines NLP (Asprovska et Hunter, 2024; Kanjirangat et al., 2025; Simpson, 2025).

## 3.1. Classification typologique et implications pour le NLP

Les études historiques et comparatives situent les écritures indigènes comme le Vai et le Bamum, ainsi que les inventions modernes comme l'ADLaM, dans un schéma d'innovation continue des écritures africaines (Kelly, 2018; Voogt, 2014; Simpson, 2025). Voogt (2014) identifie un changement chronologique du design syllabique au design alphabétique après les années 1930, motivé par les schémas de transmission régionaux et la standardisation missionnaire plutôt que par une nécessité linguistique.

La recherche empirique démontre que ces scripts ne se contentent pas de stocker des informations : ils façonnent la façon dont les modèles raisonnent. Le passage des chiffres hindo-arabes standard aux scripts sous-représentés comme Osmanya ou N'Ko entraîne une "taxe script" mesurable, où les LLM subissent des baisses significatives de la précision arithmétique et logique malgré une sémantique sous-jacente identique (Reddy et al., 2026; Shani et al., 2026). Cette dégradation est amplifiée par les écarts de parité de tokenisation : la segmentation en sous-mots entraînée sur des corpus dominés par le latin fragmente le texte en scripts africains en un nombre disproportionné de tokens, augmentant les coûts de calcul et réduisant la densité de représentation (Ahia et al., 2024 ; Teklehaymanot et Nejdl, 2025 ; Asprovska et Hunter, 2024).

## 3.2 Contraintes infrastructurales et survie numérique

Les écritures indigènes et néo-traditionnelles font face à une marginalisation infrastructurelle. La survie numérique dépend de l'intégration dans les normes d'encodage mondiales, mais le chemin de l'invention de l'écriture à l'inclusion dans Unicode est long et institutionnellement médiatisé (Waddell, 2016; Simpson, 2025). Même après un encodage formel, l'absence de dispositions de clavier standardisées et de moteurs de rendu de polices rend souvent ces écritures invisibles aux principaux jeux de données (Zaugg, 2020; Zaugg et al., 2022).

Le cas de Wolofal (Wolof Ajami) illustre les défis de la digraphie, où plusieurs scripts se disputent la même langue. L'ajami a fonctionné comme un système d'alphabétisation répandu au Sénégal bien avant le colonialisme (Sall, 2020), mais son absence des orthographes numériques normalisées et le manque d'OCR spécifique à l'ajami signifient que de nombreux documents historiques restent inaccessibles sur le plan computationnel (Le et al., 2025 ; Yousuf et al., 2026).

## 3.3 Les propriétés orthographiques en tant que goulets d'étranglement informatiques

Les propriétés structurelles d’une écriture (composition des graphèmes, signes diacritiques et densité de segmentation) dictent l’efficacité avec laquelle un tokenizer peut traiter le texte (Kasonde, 2025). Des ratios caractères-par-token élevés dans des systèmes d'écriture comme l'éthiopique ou le tifinagh entraînent un déséquilibre de tokenisation, qui propage des biais dans les tâches en aval telles que la traduction et le résumé automatique (Teklehaymanot et al., 2025). Remédier à ces lacunes nécessite une tokenisation sensible aux scripts calibrée aux propriétés de segmentation de chaque système d’écriture (Teklehaymanot et Nejdl, 2025; Teklehaymanot et al., 2025).

## 4. Écologie des données et provenance des corpus

Les disparités de performance observées à travers les systèmes d'écriture africains sont fondamentalement enracinées dans l'écologie des données. La disponibilité, la provenance et la maturité de la numérisation des corpus déterminent si un système d'écriture est central ou marginal dans les pipelines mondiaux de TAL (Yan et Xu, 2024 ; Alabi et al., 2025 ; Hussen et al., 2025).

## 4.1 Fondements historiques et lacunes en matière de numérisation

Les corpus numériques pour les langues africaines sont souvent limités par l’héritage colonial. Les traditions de littératie autochtones de longue date, telles que l'Ajami, restent sévèrement peu numérisées en raison de la suppression historique au profit des systèmes basés sur l'alphabet latin, ce qui entraîne des lacunes significatives dans les ressources textuelles disponibles (Sall, 2020). Ces lacunes sont aggravées par le soutien limité de l'Unicode et l'infrastructure de rendu de polices, qui restreignent la visibilité des scripts dans les dépôts en ligne (Zaugg, 2020). Là où la numérisation a été tentée, les systèmes OCR existants entraînés en arabe ne parviennent pas à gérer les conventions orthographiques ouest-africaines, produisant des erreurs significatives dans le traitement des manuscrits (Yousuf et al., 2026).

## 4.2. Concentration des domaines et asymétrie du corpus

Les jeux de données de TAL africains présentent une concentration thématique significative, avec une forte dépendance aux textes religieux, aux actualités et aux traductions institutionnelles (Alabi et al., 2025 ; Yan et Xu, 2024). Cette distorsion réduit la diversité lexicale et renforce les orthographes standardisées au détriment des variantes spécifiques aux communautés. L’augmentation des données basée sur la translittération aggrave le problème en médiant la diversité des écritures à travers des représentations latines, réduisant ainsi le caractère distinctif structurel des systèmes d’écriture d’origine dans les données d’apprentissage (Xhelili et al., 2024).

## 4.3. Inéquité de représentation

La capacité de représentation dans les LLM multilingues est implicitement répartie entre les scripts par la taille du vocabulaire, la fréquence des jetons et la granularité de la segmentation. Cela crée un déséquilibre structurel analogue à l'allocation de bande passante dans le système de communication. Les scripts non latins sont sur-segmentés, nécessitant jusqu'à sept fois plus de jetons pour un contenu sémantique équivalent (Teklehaymanot et Nejdl, 2025; Kanjirangat et al., 2025; Petrov et al., 2023).

Ce déséquilibre a des conséquences fonctionnelles mesurables. L'inflation des tokens dégrade les performances de raisonnement et de numératie dans des scripts comme le N'Ko et l'ADLaM (Reddy et al., 2026), et réduit les fenêtres de contexte efficaces pour les textes en scripts africains (Ahia et al., 2024). Ces disparités remontent à l'allocation des données et à la conception de la segmentation en sous-mots plutôt qu'aux propriétés des langues elles-mêmes (Shani et al., 2026; Emezue, 2026).

## 4.4 Quantification du déséquilibre de segmentation

Plusieurs indicateurs empiriques ont été proposés pour quantifier les disparités de tokenisation au niveau des scripts, notamment les ratios caractères-par-token, les ratios tokens-par-mot, et les taux de fragmentation entre les scripts (Teklehaymanot et Nejdl, 2025).

Le tableau 2 présente une synthèse inter-études des disparités de tokenisation à travers les familles de scripts. Les métriques rapportées incluent les Tokens par Phrase (TPS), les Caractères par Token (CPT), et le surcoût relatif en tokens par rapport à l'anglais. Le codage couleur dénote des niveaux d'efficacité allant de optimaux à sévèrement désavantagés, avec le gris indiquant des cas non mesurés.

Les valeurs de TPS sont calculées en utilisant le tokeniseur cl100kbase sur FLORES-200 (Teklehaymanot et Nejdl, 2025). CPT capture les ratios moyens caractère-par-jeton, tandis que Token Premium reflète l'inflation relative des jetons selon les types de tokeniseurs par rapport à l'anglais (Petrov et al., 2023 ; Asprovska et Hunter, 2024). Le comportement de segmentation résume les modèles de granularité du BPE documentés (Ahia et al., 2024; Kanjirangat et al., 2025). Les études antérieures rapportent des ratios d'inflation allant jusqu'à 13 fois à travers 108 langues, avec des disparités persistantes même sous les modèles de niveau byte (Asprovska et Hunter, 2024; Petrov et al., 2023).

La synthèse de ces métriques à travers les familles de systèmes d'écriture révèle un gradient d'efficacité marqué, allant des systèmes d'écriture basés sur le latin relativement compressés à la sursegmentation en éthiopien et en devanagari. Notamment, les scripts africains indigènes tels que ADLaM, N'Ko et Tifinagh sont absents des benchmarks comparatifs. Cette omission constitue plus qu'une couverture incomplète: elle reflète un angle mort diagnostique, où les scripts qui ont le plus besoin d'une évaluation systématique sont exclus des cadres de mesure utilisés pour évaluer l'inégalité.

Ces distorsions sont inégalement réparties: les scripts avec des structures de graphèmes complexes ou des systèmes diacritiques étendus sont particulièrement sujets à la fragmentation sous des schémas de tokenisation de sous-mots entraînés sur des corpus à dominante latine (Teklehaymanot et Nejdl, 2025). Dans les contextes digraphiques, tels que l'Ajami, la variation orthographique et l'utilisation parallèle des scripts destabilisent davantage la segmentation (Le et al., 2025). Des conceptions de tokenizer adaptées à des scripts spécifiques ont démontré leur potentiel pour atténuer ces effets, améliorant à la fois l'efficacité de la tokenisation et la stabilité de l'évaluation dans des langues morphologiquement riches comme le Tigrinya (Teklehaymanot et al., 2025).

## 4.5 Conséquences de la modélisation

L'allocation de vocabulaire basée sur la fréquence amplifie davantage les écarts de représentation décrits ci-dessus. Les fusions de sous-mots optimisées sur des corpus à dominante latine allouent systématiquement une capacité insuffisante aux systèmes d'écriture de faible fréquence, ce qui entraîne une sursegmentation persistante qui gonfle la longueur des séquences et augmente les coûts d'attention par jeton (Kanjirangat et al., 2025; Asprovska and Hunter, 2024; Petrov et al., 2023). Les scripts dotés d'inventaires de graphemes denses et de structures morphologiques riches, comme l'éthiopien, sont particulièrement vulnérables : les schémas de segmentation génériques ne parviennent pas à capturer leurs motifs structurels, et les modèles actuels ne prennent en charge qu'environ 42 langues africaines malgré plus de 2 000 langues parlées (Hussen et al., 2025). L’incorporation de métadonnées spécifiques aux scripts dans les pipelines de pré-entraînement multilingues a montré des avantages mesurables en aval, soulignant l’importance de traiter les propriétés des scripts comme des signaux d’entraînement explicites (Liu et al., 2025).

p05-01.png

Tableau 2 : Synthèse transversale des disparités de tokenisation entre les familles de systèmes d'écriture. Les métriques incluent les Tokens par Phrase (TPS), les Caractères par Token (CPT) et la Prime de Token relative par rapport à l'anglais. Le code couleur indique les niveaux d'efficacité (d'optimal à sévèrement désavantagé), le gris désignant les cas non mesurés.

## 5. Infrastructure numérique et normalisation

La vitalité numérique des systèmes d'écriture africains dépend d'un écosystème technique complet, couvrant les normes d'encodage, les outils d'entrée et les corpus accessibles. Les preuves indiquent que cette infrastructure influence quels scripts atteignent une utilisabilité fonctionnelle dans les environnements numériques et lesquels restent marginalisés (Zaugg et al., 2022; Yan et Xu, 2024). Simpson (2025) montre en outre que Unicode fonctionne comme un mécanisme de contrôle d'accès, conférant une légitimité technologique par des processus qui sont aussi institutionnels et politiques que techniques.

## 5.1. Intégration Unicode et contraintes d'encodage

L'inclusion dans Unicode marque une première étape critique vers la reconnaissance numérique, mais l'obtention de l'encodage est un processus prolongé. Par exemple, ADLaM a été inventé en 1989, mais n’a pas été inclus dans Unicode avant la version 9.0 en 2016, une trajectoire qui a nécessité des décennies de plaidoyer local (Waddell, 2016; Simpson, 2025). L'adoption ultérieure par les plateformes illustre davantage l'ampleur des efforts post-encodage : Microsoft a investi dans le développement de polices et l'intégration des claviers pour soutenir l'ADLaM ainsi que plusieurs autres scripts africains, présentant l'infrastructure numérique comme un véhicule de revitalisation des scripts et de préservation culturelle (Bach, 2019). Néanmoins, l'inclusion formelle à elle seule ne garantit pas une utilité pratique, car les inégalités numériques persistent lorsque la mise en œuvre au niveau des plateformes accuse un retard par rapport à la normalisation (Zaugg, 2020; Zaugg et al., 2022).

Au-delà de l'encodage, l'inconsistance orthographique présente un défi supplémentaire. Même les langues disposant d'un support Unicode établi, comme l'icibemba, connaissent des correspondances graphème-phonème non standardisées qui compliquent le traitement automatique (Kasonde, 2025). Les traditions Ajami sont confrontées à une version amplifiée de ce problème, où l'absence de conventions orthographiques unifiées entre les régions introduit une variation qui destabilise la création de corpus (Le et al., 2025). Plus largement, Graaf (2025) soutient que les modèles actuels d'encodage de texte, y compris Unicode, reposent sur des présupposés — tels que la linéarité, le texte brut et l'indépendance du formatage — qui ne parviennent pas à saisir la complexité structurelle de nombreux systèmes d'écriture.

## 5.2. Systèmes d'entrée et médiation numérique

Même après l'encodage des scripts, l'écriture quotidienne dépend d'outils d'entrée accessibles. La prévalence des systèmes compatibles ASCII et des claviers QWERTY rend la saisie native lourde, ce qui incite de nombreux utilisateurs à adopter la translittération latine (Zaugg et al., 2022; Yan et Xu, 2024). En Éthiopie, la faible convivialité des outils d'entrée en éthiopien a conduit à une translittération latine fréquente, affectant la représentation du script dans les corpus numériques (Zaugg, 2020). Les chercheurs travaillant avec des manuscrits africains développent souvent des claviers personnalisés et des outils spécialisés pour accueillir des diacritiques étendus et des caractères spécifiques au script, en particulier pour les textes Ajami (Yousuf et al., 2026). Le développement de la prise en charge de l'ADLaM dans Microsoft Windows — y compris la police Ebrima et les dispositions de clavier dédiées — illustre l'ampleur de l'intégration de plateforme nécessaire pour combler le fossé entre l'encodage Unicode et l'utilisabilité quotidienne (Bach, 2019). Cette dépendance à l'égard d'un plaidoyer soutenu et de solutions ad hoc met en lumière la distance persistante entre l'encodage formel et l'accessibilité pratique, renforçant les déséquilibres des corpus.

## 6. Tâches de TAL à travers les systèmes d'écriture africains

Les tâches NLP servent de lentilles de diagnostic, révélant les contraintes spécifiques au script. Les études empiriques indiquent que les différences de performance entre les langues africaines sont fréquemment motivées par la structure orthographique et la conception de la tokenisation plutôt que par la complexité linguistique intrinsèque (Reddy et al., 2026; Shani et al., 2026). Les benchmarks à grande échelle montrent en outre que les LLMs actuels sous-performent systématiquement sur les langues africaines pour plusieurs tâches, et que le simple fait d'augmenter la taille du modèle n'élimine pas ces disparités (Ojo et al., 2025).

## 6.1. Traitement morphologique et traduction automatique

Les langues morphologiquement riches sont particulièrement sensibles à la conception du tokeniseur. La tokenisation basée sur les syllabes améliore la qualité de la représentation dans les langues riches en syllabes comme le swahili, surpassant les méthodes de sous-mots dérivées statistiquement qui échouent à capturer les structures agglutinatives (Atuhurra et al., 2024). Dans les langues bantoues d'Afrique australe, la taille du vocabulaire BPE et l'implémentation du tokeniseur influencent fortement la qualité de traduction, SentencePiece surpassant subword-nmt dans les contextes agglutinants (Rajab, 2022). Les tokenizers spécifiques à la langue pour le swahili, le haoussa et le yoruba démontrent en outre que les tokenizers monolingues ou régionaux surpassent les alternatives multilingues mondiales (Erasmo Ndomba et al., 2025). Pour les langues Nguni, l'apprentissage de la segmentation des sous-mots pendant l'entraînement plutôt que de s'appuyer sur un prétraitement fixe donne de meilleurs résultats dans des conditions de faibles ressources (Meyer, 2025).

Cette découverte suggère que les modèles multilingues actuels «taille unique» souffrent d'un goulot d'étranglement représentationnel, où les vocabulaires mondiaux ne parviennent pas à capturer la densité morphologique des scripts africains. Cela implique que pour qu'un système multilingue soit vraiment équitable, il doit intégrer des couches de représentation décentralisées et spécifiques aux scripts plutôt que de s'appuyer sur un vocabulaire unique partagé.

En traduction automatique, l'inadéquation des scripts représente une barrière de modélisation supplémentaire au-delà de la divergence lexicale. Le post-entraînement basé sur la translittération améliore l’alignement des scripts (Xhelili et al., 2024), tandis que la tokenisation sensible aux scripts et le réglage fin adaptatif au domaine sont essentiels pour les cibles morphologiquement complexes telles que le tigrinya (Teklehaymanot et al., 2025; Gaim et Park, 2025).

## 6.2. Classification, NER et analyse des sentiments

Les benchmarks d'analyse de sentiment et de reconnaissance des émotions révèlent des écarts de performance persistants pour les langues africaines. L’ensemble de données AfriSenti, couvrant 14 langues, montre que le pré-entraînement spécifique à la langue améliore considérablement la précision de la classification par rapport aux modèles multilingues génériques (Muhammad et al., 2023). De même, l’ensemble de données BRIGHTER démontre que les LLM actuels ont du mal à reconnaître les émotions dans 28 langues, mettant en évidence des limites importantes pour les contextes à faibles ressources (Muhammad et al., 2025). Dans les applications de santé, les erreurs de MT et de NER dans les langues africaines posent des risques pertinents pour la sécurité, avec l'inefficacité de la tokenisation et le déséquilibre des jeux de données identifiés comme contributeurs clés (Okafor, 2025).

De petits modèles de langue ciblés, entraînés sur des corpus régionaux soigneusement sélectionnés, peuvent surpasser des LLM généralistes beaucoup plus grands dans des tâches de classification et de génération pour les langues africaines peu dotées, indiquant que la qualité des données et l'alignement architectural sont plus déterminants que la taille du modèle (Otoibhi et al., 2025).

## 6.3. Évaluation au niveau du script

Les benchmarks d'évaluation intègrent de plus en plus des diagnostics au niveau des scripts. Le benchmark EXECUTE évalue les manipulations de jetons au niveau des caractères et des mots dans divers scripts, montrant que la difficulté de la tâche est davantage façonnée par la structure du système d'écriture et la segmentation de la tokenisation que par le seul nombre de caractères (Edman et al., 2025). Pour les traditions digraphiques et manuscrites, la reconnaissance OCR et manuscrite nécessite des ensembles de données spécialisés et des pipelines de prétraitement adaptés aux conventions orthographiques régionales (Yousuf et al., 2026).

Tableau 3 formalise ce que Reddy et al. (2026) décrivent comme la "taxe de script" : une pénalité de performance systématique résultant de la représentation de script plutôt que de la complexité de la tâche, avec des preuves convergentes issues de tâches de numératie, de benchmarks multi-tâches, de décompositions de performance et d'évaluations de manipulation de jetons.

## 7. Vers des modèles de langage multi-scripts natifs

Les résultats de cette enquête mettent en lumière trois stratégies interdépendantes pour atteindre l'équité au niveau des scripts dans le TAL multilingue : la réforme de la tokenisation, le pré-entraînement équilibré et la redéfinition de l'évaluation.

## 7.1. Tokenisation sensible aux scripts

Atténuer les déséquilibres de segmentation nécessite de dépasser les méthodes de sous-mots basées sur la fréquence. Ahia et al. (2024) introduisent une compression adaptative spécifique aux scripts qui égalise les taux de segmentation entre les scripts sans compromettre la qualité du modèle, montrant que l'équité peut être explicitement incorporée comme un paramètre de tokenisation. De même, apprendre la segmentation pendant l'entraînement plutôt que de recourir à un prétraitement fixe améliore les performances pour les langues morphologiquement complexes (Meyer, 2025), et les tokeniseurs spécifiques à une région surpassent systématiquement les alternatives multilingues globales.

p07-01.png

Tableau 3 : La "taxe de script" : dégradation des performances au niveau de la tâche attribuable à la représentation des scripts. Données arithmétiques de Reddy et al. (2026), qui ont forgé le terme ; benchmarks multi-tâches et de connaissances d'AfroBench (Ojo et al., 2025) ; manipulation de tokens d'EXECUTE (Edman et al., 2025) ; décomposition de la disparité de Shani et al. (2026). ∆ = écart de performance par rapport à la ligne de base. pp = points de pourcentage. HA = indo-arabe. CWT = ratio caractère-mot-token. La convergence des études indépendantes confirme que ces pénalités de performance sont imputables à la conception du pipeline (tokenisation, allocation des données et construction du vocabulaire) plutôt qu'à la difficulté inhérente de la tâche.

## 7.2. Préentraînement multi-écritures équilibré

La modélisation équitable nécessite un contrôle minutieux de l'allocation du vocabulaire et des distributions d'échantillonnage pendant le pré-entraînement (Emezue, 2026; Teklehaymanot et Nejdl, 2025). Les modèles de base spécifiques à une région, entraînés sur des corpus soigneusement sélectionnés, offrent une alternative pratique à l'expansion à grande échelle des paramètres, avec des preuves que l'alignement architectural et la qualité des données peuvent surpasser la simple taille du modèle pour les tâches liées aux langues africaines (Otoibhi et al., 2025). Plus largement, les appels à une réforme infrastructurelle soulignent l'importance de corpus diversifiés, d'écosystèmes d'outils robustes et de gouvernance des données dirigée par la communauté comme fondements essentiels pour un progrès durable (Yan et Xu, 2024; Adebara, 2024; Ògúnrmí et al., 2023).

## 7.3. Réforme de l'évaluation et refonte épistémique

Les cadres d'évaluation actuels peuvent renforcer le biais de script en supposant des normes orthographiques compatibles avec le latin ou en s'appuyant sur des benchmarks insensibles à la variation graphémique et à l'instabilité de la segmentation (Reddy et al., 2026; Edman et al., 2025). L'utilisation persistante de l'étiquette «faibles ressources» risque de normaliser la rareté qui découle de l'inégalité des infrastructures, de la normalisation historique et de la négligence des politiques (Zaugg et al., 2022; Ògúnrmí et al., 2023; Minhas et Salawu, 2024). L'évaluation robuste des scripts devrait intégrer des métriques sensibles aux variations de formatage et à la stabilité de la segmentation, ainsi que des benchmarks en script natif pour les traditions manuscrites et les systèmes d'écriture non latins (Yousuf et al., 2026 ; Ojo et al., 2025). Relever ces défis nécessite non seulement une innovation technique, mais aussi une réorientation de la conception de l’évaluation vers les réalités linguistiques et orthographiques des communautés africaines (Adebara, 2024; Emezue, 2026).

L'étiquette « peu dotée » normalise la rareté en présentant les écarts de performance comme une conséquence inévitable du volume de données, ce qui occulte le rôle mécanique des choix d'ingénierie — comme l'inflation de tokens d'un facteur 13 observée dans certains systèmes d'écriture africains. Ce cadrage décourage le développement d'architectures sensibles aux scripts en traitant l'échec technique comme une limitation de données.

## 8. Lacunes de la recherche et problèmes ouverts

Malgré une prise de conscience croissante des disparités au niveau des scripts, plusieurs lacunes structurelles subsistent. Premièrement, les interventions sensibles aux systèmes d'écriture — telles que les tokeniseurs personnalisés, la segmentation adaptative et le pré-entraînement tenant compte du système d'écriture — sont en grande partie des expériences isolées plutôt qu'intégrées dans des modèles multilingues généralistes (Teklehaymanot et al., 2025; Liu et al., 2025; Ahia et al., 2024). L'interaction entre la conception de la segmentation et la richesse morphologique n'a pas encore été examinée systématiquement à travers les familles d'écritures (Teklehaymanot et Nejdl, 2025; Meyer, 2025).

Deuxièmement, le comportement de mise à l'échelle sensible aux scripts est mal compris. Bien que la variation représentationnelle affecte clairement les performances, des lois d'échelle exhaustives qui tiennent compte de la diversité des écritures n'ont pas été établies (Reddy et al., 2026 ; Shani et al., 2026). Il reste une question ouverte de savoir si l'augmentation de l'échelle du modèle ou des données réduit ou exacerbe les disparités au niveau des écritures (Ojo et al., 2025 ; Xuan et al., 2025).

Troisièmement, les langues numériquement désavantagées entrent souvent dans les pipelines de TAL par translittération ou par des outils partiels plutôt que par des voies de script entièrement natives (Yan et Xu, 2024 ; Zaugg et al., 2022). Des efforts coordonnés pour développer des corpus multiscripts, des architectures sensibles à la segmentation et des cadres d'évaluation sensibles aux systèmes d'écriture sont essentiels pour réaliser des progrès structurels.

## 9. Conclusion

Cette étude a soutenu que les systèmes d'écriture, plutôt que les langues seules, représentent un axe clé d'inégalité dans le TAL multilingue. À travers les quatre couches analytiques considérées — infrastructurelle, représentationnelle, fonctionnelle et épistémique — un schéma clair se dégage : les systèmes d'écriture africains sont systématiquement désavantagés par des choix inscrits dans les normes d'encodage, les algorithmes de tokenisation, la construction de corpus et les cadres d'évaluation — plutôt que par les propriétés inhérentes des langues ou des systèmes d'écriture eux-mêmes.

Présenter les langues africaines comme « peu dotées » occulte les conditions infrastructurelles et historiques — telles que l'exclusion de l'encodage, le déséquilibre des corpus et le biais d'évaluation — qui engendrent la rareté (Ògúnrmí et al., 2023 ; Zaugg et al., 2022). Un progrès durable nécessite de repenser la gouvernance, la propriété des données et les hypothèses de modélisation en s'éloignant des paradigmes extractifs (Adebara, 2024; Yan et Xu, 2024), un principe qui s'étend directement aux environnements numériques où l'exclusion des scripts perpétue la marginalisation historique.

Remédier à ces disparités nécessite une réforme structurelle coordonnée: intégrer la tokenisation sensible au script dans les modèles à usage général, imposer des contraintes délibérées sur l'allocation du vocabulaire pendant le pré-entraînement et développer des cadres d'évaluation capables de détecter les asymétries au niveau du script. Sans traiter les systèmes d'écriture comme des variables de calcul explicites, les modèles multilingues risquent de reproduire les hiérarchies numériques dont ils héritent.

L'avenir du TAL multilingue ne dépend pas seulement de l'ajout de plus de langues, mais de la réflexion sur la manière dont les systèmes d'écriture sont représentés, attribués et évalués au sein des architectures fondamentales. Atteindre l'équité multi‑scripturale n'est pas une extension facultative du TAL multilingue — c'en est la condition préalable fondatrice.

En fin de compte, la réaffirmation des voix africaines à l'ère numérique nécessite de traiter les systèmes d'écriture comme des variables computationnelles explicites ; il ne s'agit pas simplement d'un ajustement technique, mais d'une condition structurelle préalable pour une NLP multilingue véritablement inclusive et décolonisée.

## 10. Déclaration éthique

Cette étude examine les inégalités structurelles dans la manière dont les systèmes de TAL représentent les systèmes d'écriture africains. Plusieurs considérations éthiques justifient une reconnaissance explicite, comme souligné ci-dessous.

Positionnalité et cadrage. Nous adoptons un cadre décolonial qui met en avant les asymétries de pouvoir dans les technologies du langage. Alors que nous soutenons que le label «faible ressource» peut refléter une marginalisation structurelle autant qu'une condition technique, nous reconnaissons que les choix de cadrage ont des conséquences épistémiques. Notre analyse est menée depuis une perspective institutionnelle académique, avec des efforts pour centrer les priorités et les perspectives articulées par les chercheurs et les communautés de TAL africains tout au long de la littérature étudiée.

Agentivité communautaire et souveraineté des données. Les systèmes d'écriture africains sont désavantagés par des choix de conception intégrés dans les normes de codage, les algorithmes de tokenisation et les pratiques de construction de corpus. Pour remédier à ces disparités, il faut impliquer les communautés touchées en tant que décideurs, et pas seulement en tant que fournisseurs de données. Le développement de corpus, la standardisation orthographique et la conception d'infrastructures numériques pour les écritures indigènes doivent être guidés par les communautés elles-mêmes, conformément aux principes de souveraineté des données et d'autodétermination soulignés dans la littérature examinée.

Les risques du cadrage réducteur. L'analyse au niveau de l'enquête nécessite une généralisation à travers divers scripts, langues et communautés. Nous mettons en garde contre le traitement des systèmes d'écriture africains comme monolithiques ; les scripts examinés (ADLaM, N'Ko, Vai, Ge'ez, Tifinagh, Ajami, et autres) diffèrent par leur typologie, leur histoire, leur maturité numérique et leur contexte communautaire. Notre cadre analytique en quatre couches est destiné à être un outil de diagnostic, et non une solution prescriptive ou uniforme.

Possibilité de mauvaise utilisation. Bien que ce travail vise à promouvoir l'équité en TAL, documenter les vulnérabilités au niveau des écritures — telles que les disparités de tokenisation ou les lacunes de l'infrastructure numérique — pourrait théoriquement être détourné pour justifier l'exclusion ou la négligence. Nous encourageons la communauté TAL à interpréter ces résultats comme une motivation pour l'investissement structurel plutôt que comme une preuve d'une intractabilité technique inhérente.

Pas de sujets humains. Cette étude est une revue de la littérature et n'implique pas de participants humains, de collecte de données personnelles ou d'expérimentation sur des individus ou des communautés.

## 11. Références bibliographiques

Ifeoluwanimi Adebara. 2024. Towards Afrocentric natural language processing. Ph.D. thesis, University of British Columbia.

Orevaoghene Ahia, Sachin Kumar, Hila Gonen, Valentin Hofmann, Tomasz Limisiewicz, Yulia Tsvetkov, and Noah A. Smith. 2024. MAGNET: Improving the Multilingual Fairness of Language Models with Adaptive Gradient-Based Tokenization. Advances in Neural Information Processing Systems, 37:47790–47814.

Jesujoba Oluwadara Alabi, Michael A. Hedderich, David Ifeoluwa Adelani, and Dietrich Klakow. 2025. Charting the Landscape of African NLP: Mapping Progress and Shaping the Road Ahead. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27807–27841, Suzhou, China. Association for Computational Linguistics.

Marijana Asprovska and Nathan Hunter. 2024. The Tokenization Problem: Understanding Generative AI's Computational Language Bias. Ubiquity Proceedings, 4(1).

Jesse Atuhurra, Hiroyuki Shindo, Hidetaka Kamigaito, and Taro Watanabe. 2024. Introducing Syllable Tokenization for Low-resource Languages: A Case Study with Swahili. ArXiv:2406.15358 [cs].

Deborah Bach. 2019. Ibrahima & Abdoulaye Barry: How a new alphabet is helping an ancient people write its own future. Microsoft New Zealand News Centre.

Lukas Edman, Helmut Schmid, and Alexander Fraser. 2025. EXECUTE: A Multilingual Benchmark for LLM Token Understanding. ArXiv:2505.17784 [cs] version: 1.

Chris Chinenye Emezue. 2026. Improving language models for underserved languages and communities. Ph.D. thesis, Université de Montréal.

Goodwill Erasmo Ndomba, Medard Edmund Mswahili, and Young-Seob Jeong. 2025. Tokenizers for African Languages. IEEE Access, 13:1046–1054.

Fitsum Gaim and Jong C. Park. 2025. Natural Language Processing for Tigrinya: Current State and Future Directions. ArXiv:2507.17974 [cs].

Kevin Graaf. 2025. Carving Text at Its Joints: A New Perspective on Writing and Computers. In Proceedings of the 2025 ACM SIGPLAN International Symposium on New Ideas, New Paradigms, and Reflections on Programming and Software, Onward! '25, pages 194–203, New York, NY, USA. Association for Computing Machinery.

Kedir Yassin Hussen, Walelign Tewabe Sewunetie, Abinew Ali Ayele, Sukairaj Hafiz Imam, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. The State of Large Language Models for African Languages: Progress and Challenges. ArXiv:2506.02280 [cs].

Vani Kanjirangat, Tanja Samardzic, Ljiljana Dolamic, and Fabio Rinaldi. 2025. Tokenization and Representation Biases in Multilingual Models on Dialectal NLP Tasks. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 23992–24010, Suzhou, China. Association for Computational Linguistics.

Alex Kasonde. 2025. The long march to Unicode: a digital approach to variability in Icibemba orthography. Cogent Arts & Humanities, 12(1):2477347. _eprint: https://doi.org/10.1080/23311983.2025.2477347.

Piers Kelly. 2018. The invention, transmission and evolution of writing: Insights from the new scripts of West Africa. Paths into Script Formation in the Ancient Mediterranean. ISBN: 9788871408989.

Ngoc Tan Le, Ali Mijiyawa, Abdoulahat Leye, and Fatiha Sadat. 2025. The Best of Both Worlds: Exploring Wolofal in the Context of NLP. In Proceedings of the 1st Workshop on NLP for Languages Using Arabic Script, pages 1–6, Abu Dhabi, UAE. Association for Computational Linguistics.

Yihong Liu, Haotian Ye, Chunlan Ma, Mingyang Wang, and Hinrich Schuetze. 2025. LangSAMP: Language-Script Aware Multilingual Pretraining. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1743–1770, Vienna, Austria. Association for Computational Linguistics.

Francois Rolihlahla Meyer. 2025. Subword segmental neural language generation for Nguni languages. Ph.D. thesis, University of Cape Town.

Shahid Minhas and Abiodun Salawu. 2024. Strategic Frameworks for the Empowerment of African Languages: Policy, Practice and Prospects. Forum for Linguistic Studies, 6(6):753–766.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Alipio Jorge, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Stephen Arthur. 2023. AfriSenti: A Twitter Sentiment Analysis Benchmark for African Languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968–13981, Singapore. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufiño, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Alexander Panchenko, Andrew Piper, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025. BRIGHTER: BRIdging the Gap in Human-Annotated Textual Emotion Recognition Datasets for 28 Languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 8895–8916, Vienna, Austria. Association for Computational Linguistics.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How Good are Large Language Models on African Languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Ugochi Okafor. 2025. Multilingual NLP for African Healthcare: Bias, Translation, and Explainability Challenges. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 221–229, Vienna, Austria. Association for Computational Linguistics.

Jeffrey Otoibhi, Oduguwa Damilola, and Okpare David. 2025. SabiYarn: Advancing Low Resource Languages with Multitask NLP Pretraining. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 95–107, Vienna, Austria. Association for Computational Linguistics.

Aleksandar Petrov, Emanuele La Malfa, Philip Torr, and Adel Bibi. 2023. Language Model Tokenizers Introduce Unfairness Between Languages. Advances in Neural Information Processing Systems, 36:36963–36990.

Jenalea Rajab. 2022. Effect of Tokenisation Strategies for Low-Resourced Southern African Languages. In 3rd Workshop on African Natural Language Processing.

Varshini Reddy, Craig W. Schmidt, Seth Ebner, Adam Wiemerslage, Yuval Pinter, and Chris Tanner. 2026. The Effect of Scripts and Formats on LLM Numeracy. ArXiv:2601.15251 [cs].

Mamadou Youry Sall. 2020. African Ajami: The Case of Senegal. In Jamaine M. Abidogun and Toyin Falola, editors, The Palgrave Handbook of African Education and Indigenous Knowledge, pages 545–557. Springer International Publishing, Cham.

Chen Shani, Yuval Reif, Nathan Roll, Dan Jurafsky, and Ekaterina Shutova. 2026. The Roots of Performance Disparity in Multilingual Language Models: Intrinsic Modeling Difficulty or Design Choices? ArXiv:2601.07220 [cs].

Logan David Simpson. 2025. Modern Indigenous writing systems: From inception to Unicode. Ph.D. thesis, Queen Mary University of London.

Hailay Kidu Teklehaymanot, Gebrearegawi Gidey, and Wolfgang Nejdl. 2025. Low-Resource English-Tigrinya MT: Leveraging Multilingual Models, Custom Tokenizers, and Clean Evaluation Benchmarks. ArXiv:2509.20209 [cs].

Hailay Kidu Teklehaymanot and Wolfgang Nejdl. 2025. Tokenization Disparities as Infrastructure Bias: How Subword Systems Create Inequities in LLM Access and Efficiency. ArXiv:2510.12389 [cs].

Alex de Voogt. 2014. The Cultural Transmission of Script in Africa: the presence of syllabaries. International Journal of Writing Systems: SCRIPTA.

Kaveh Waddell. 2016. The Alphabet That Will Save a People From Disappearing. The Atlantic. Section: Technology.

Orgest Xhelili, Yihong Liu, and Hinrich Schuetze. 2024. Breaking the Script Barrier in Multilingual Pre-Trained Language Models with Transliteration-Based Post-Training Alignment. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 11283–11296, Miami, Florida, USA. Association for Computational Linguistics.

Weihao Xuan, Rui Yang, Heli Qi, Qingcheng Zeng, Yunze Xiao, Aosong Feng, Dairui Liu, Yun Xing, Junjue Wang, Fan Gao, Jinghui Lu, Yuang Jiang, Huitao Li, Xin Li, Kunyu Yu, Ruihai Dong, Shangding Gu, Yuekang Li, Xiaofei Xie, Felix Juefei-Xu, Foutse Khomh, Osamu Yoshie, Qingyu Chen, Douglas Teodoro, Nan Liu, Randy Goebel, Lei Ma, Edison Marrese-Taylor, Shijian Lu, Yusuke Iwasawa, Yutaka Matsuo, and Irene Li. 2025. MMLU-ProX: A Multilingual Benchmark for Advanced Large Language Model Evaluation. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 1513–1532, Suzhou, China. Association for Computational Linguistics.

Nan Yan and Cheng Xu. 2024. Decolonizing African NLP: A Survey on Power Dynamics and Data Colonialism in Tech Development. In 5th Workshop on African Natural Language Processing.

Oreen Yousuf, Abdulmalik Aminu, Musa Salih Muhammad, Bashir Usman, Mustapha Kurfi Hashim, Joakim Nivre, Beáta Megyesi, and Christian Høgel. 2026. A Handwritten Text Recognition Dataset for Ajami Manuscripts in Fulfulde and Hausa. In Document Analysis and Recognition – ICDAR 2025, pages 620–637, Cham. Springer Nature Switzerland.

Isabelle A. Zaugg. 2020. Digital Inequality and Language Diversity: An Ethiopic Case Study. In Massimo Ragnedda and Anna Gladkova, editors, Digital Inequalities in the Global South, pages 247–267. Springer International Publishing, Cham.

Isabelle A. Zaugg, Anushah Hossain, and Brendan Molloy. 2022. Digitally-disadvantaged languages. Internet Policy Review, 11(2):1–11.

Tolúlp Ògúnrmí, Wilhelmina Onyothi Nekoto, and Saron Samuel. 2023. Decolonizing NLP for "Low-resource Languages": Applying Abebe Birhane's Relational Ethics. GRACE: Global Review of AI Community Ethics, 1(1).
