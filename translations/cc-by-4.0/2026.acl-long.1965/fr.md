> Machine translation (fr) of "The African Languages Lab: A Collaborative Approach to Advancing Low-Resource African NLP" by Sheriff Issaka, Keyi Wang, Yinka Ajibola, Oluwatumininu Samuel-Ipaye, Zhaoyi Zhang, Nicte Aguillon Jimenez, Evans Kofi Agyei, Abraham Lin, Rohan Ramachandran, Sadick Abdul Mumin, Faith Nchifor, Mohammed Shuraim Issah, Erick Rosas Gonzalez, Lieqi Liu, Sylvester Kpei, Jemimah Kusi Osei, Carlene Ajeneza, Persis Boateng, Prisca Adwoa Dufie Yeboah, Saadia Gabriel, https://aclanthology.org/2026.acl-long.1965/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Le laboratoire des langues africaines : une approche collaborative pour faire progresser le TAL des langues africaines peu dotées

Sheriff Issaka, Keyi Wang, Yinka Ajibola, Oluwatumininu Samuel-Ipaye, Zhaoyi Zhang, Nicte Aguillon Jimenez, Evans Kofi Agyei, Abraham Lin, Rohan Ramachandran, Sadick Abdul Mumin, Faith Nchifor, Mohammed Shuraim Issah, Erick Rosas Gonzalez, Lieqi Liu, Sylvester Kpei, Jemimah Kusi Osei, Carlene Ajeneza, Persis Boateng, Prisca Adwoa Dufie Yeboah, Saadia Gabriel

**Affiliations**  
Sheriff Issaka1  
Keyi Wang2  
Yinka Ajibola3  
Oluwatumininu Samuel-Ipaye3  
Zhaoyi Zhang3  
Nicte Aguillon Jimenez3  
Evans Kofi Agyei4  
Abraham Lin5  
Rohan Ramachandran3  
Sadick Abdul Mumin7  
Faith Nchifor3  
Mohammed Shuraim6  
Erick Rosas Gonzalez1  
Lieqi Liu1  
Sylvester Kpei8  
Jemimah Osei8  
Carlene Ajeneza3  
Persis Boateng9  
Prisca Adwoa Dufie Yeboah10  
Saadia Gabriel1  
1University of California, Los Angeles  
2Georgia Institute of Technology  
3University of Wisconsin - Madison  
4University of Cape Coast  
5Carleton University  
6Stetson University  
7Northwestern University in Qatar  
8Cornell University  
9Soka University of America  
10Columbia University  


## Résumé

Malgré le fait qu'elles représentent près d'un tiers des langues du monde, les langues africaines restent gravement sous-représentées par les technologies modernes de TAL, avec 88% classées comme sévèrement sous-représentées ou complètement ignorées en linguistique informatique. Nous présentons l'African Languages Lab (All Lab), une initiative de recherche complète qui comble ce fossé technologique par une collecte de données systématique, un développement de modèles et une analyse empirique. Nos contributions incluent : (1) un pipeline de collecte de données contrôlé en qualité, produisant le plus grand jeu de données africain multimodal validé, couvrant 40 langues avec 19 milliards de tokens textuels et 12 628 heures de données de parole alignées ; (2) une validation expérimentale approfondie démontrant que même des modèles de modeste échelle, lorsqu'ils sont finement ajustés sur des données ciblées de langues, réalisent des améliorations substantielles par rapport aux références non entraînées, avec une moyenne de +23,69 points ChrF++, +0,33 COMET, et +15,34 BLEU sur 31 langues évaluées ; et (3) une analyse comparative avec Google Translate dans laquelle un modèle de 1 milliard de paramètres a égalé ou dépassé le système commercial dans plusieurs langues, y compris le Yoruba et le Twi, révélant que la rareté des données, plutôt que l'échelle du modèle, constitue le principal goulot d'étranglement pour le TAL de langues peu dotées, et suggérant que le développement systématique de jeux de données produit des rendements disproportionnés pour les langues peu dotées.

## 1 Introduction

La promesse de l’intelligence artificielle (IA) et du traitement du langage naturel (NLP) de démocratiser l’accès à l’information reste non tenue pour des milliards de locuteurs dans le monde. Parmi les quelque 7 000 langues parlées dans le monde, moins de 20 reçoivent une attention substantielle dans la recherche en TAL (Magueresse et al., 2020). Cette marginalisation technologique affecte particulièrement les langues peu dotées (LRL). Sans définition clairement établie, les LRL sont des langues qui existent à la périphérie de la transformation numérique, caractérisées par trois déficits critiques : (1) une rareté de corpus lisibles par machine, (2) des technologies de calcul personnalisées et des modèles de langage entraînés limités, et (3) une représentation insuffisante dans les communautés de recherche mondiales (Magueresse et al., 2020 ; Nigatu et al., 2024 ; Issaka et al., 2026). Bien qu'elles servent souvent des populations de locuteurs substantielles, ces langues font face à des défis significatifs pour participer pleinement à l'économie de l'information pilotée par l'IA.

Pour l'Afrique, l'ampleur de cette crise est impressionnante : plus de 2 000 langues sont parlées à travers l'Afrique (près d'un tiers de toutes les langues mondiales). Pourtant, 88% des langues africaines sont «sévèrement sous-représentées» ou «complètement ignorées» en linguistique computationnelle (Joshi et al., 2020). Comme l'illustre la Figure 1, environ 814 langues africaines sont en danger d'extinction. Des pays comme le Nigeria, le Cameroun et la Côte d'Ivoire comptent 171, 75 et 65 langues confrontées aux menaces les plus graves, respectivement. Cette exclusion a des conséquences de grande portée, allant des résultats médiocres en matière d'éducation et de santé à l'empêchement de participer pleinement à l'économie numérique (Laitin et al., 2019 ; Gessler et von der Wense, 2024).

Ce problème est aggravé par une sous-représentation sévère au sein de la communauté mondiale de recherche en TAL. Notre analyse des mentions des 10 langues les plus parlées dans le monde par rapport aux 10 langues africaines les plus parlées à travers les principales bases de données académiques révèle un déséquilibre frappant. En moyenne, pour chaque article traitant des langues africaines dans des contextes multilingues de LLM, il y a 20 articles sur les langues mondiales dans Google Scholar (GS), 23 dans COnnecting REpositories (CORE), 34 dans arXiv et 70 dans The Institute of Electrical and Electronics Engineers (IEEE) (tableau 1 et tableau 4 en annexe). Cet écart de représentation 20-70x renforce un cycle auto-perpétuant de marginalisation où l'attention limitée de la recherche conduit à un soutien technologique médiocre, ce qui décourage à son tour d'investir davantage dans la recherche.

Dans le cadre des efforts plus larges visant à combler ce fossé technologique systémique, grâce à une collecte de données systématique, au développement de modèles et à une analyse empirique rigoureuse, nous présentons l'African Languages Lab (All Lab), une initiative de recherche qui démontre que la marginalisation technologique des langues africaines, bien qu'importante, n'est pas insurmontable. Notre travail apporte trois contributions fondamentales :

1. Un pipeline de curation de données contrôlé en termes de qualité produisant le plus grand ensemble de données multimodales africaines validées à ce jour, couvrant 40 langues avec 19 milliards de jetons de texte et 12 628 heures de données vocales alignées. Construit sur notre plateforme "All Voices", la seule solution mobile-first conçue spécifiquement pour la collecte directe de données de langues peu dotées sans intermédiaire en anglais. Cette infrastructure établit une base reproductible pour les LRL à grande échelle.

2. Preuve empirique que le développement de jeux de données ciblés entraîne des gains de traduction substantiels, avec des modèles affinés réalisant des améliorations moyennes de +23,69 ChrF++, +0,33 COMET et +15,34 points BLEU dans 31 langues évaluées. De manière cruciale, même les langues sévèrement sous-dotées, sans capacité de traduction préalable, bénéficient considérablement de cette approche, démontrant que la méthodologie se généralise à travers le paysage linguistique diversifié de l'Afrique.

3. Une analyse comparative entre nos modèles et Google Translate qui révèle que la rareté des données, plutôt que l'échelle du modèle, constitue le principal goulot d'étranglement pour le TAL de langues peu dotées. Un modèle à 1 milliard de paramètres égale ou dépasse le système commercial dans plusieurs langues, dont le yoruba et le twi, ce qui suggère que le développement systématique de jeux de données produit des rendements disproportionnés précisément là où le besoin est le plus grand.

p02-01.png

Figure 1 : Nombre de langues en voie de disparition dans chaque pays africain, où une teinte plus foncée indique un nombre plus élevé de langues en voie de disparition.

## 2 Travaux connexes

Le paysage de la recherche en TAL africain a évolué à travers trois courants interconnectés : les initiatives pilotées par la communauté, les avancées dans la modélisation multilingue et le développement de cadres d'évaluation. Nous examinons comment ces efforts ont façonné les capacités actuelles et identifions les lacunes que nos travaux comblent.

## 2.1 Initiatives de recherche pilotées par la communauté

Le développement du TAL africain a été façonné par des efforts complémentaires de la communauté et des institutions. Masakhane, une organisation comprenant plus de 3 000 membres Slack, illustre la réussite de la recherche pilotée par la communauté et démontre que les approches participatives peuvent produire des jeux de données et des modèles de haute qualité (Orife et al., 2020). Complémentant ce travail, le projet "Breaking the Unwritten Language Barrier" aborde les défis spécifiques aux langues non écrites et sous-documentées (Adda et al., 2016). Leur travail sur des langues comme le Basaa, le Myene et l'Embosi a établi des approches méthodologiques pour la reconnaissance automatique de la parole dans les LRL.

p03-01.png

Tableau 1 : Analyse du volume de publications comparant les 10 premières langues mondiales aux 10 premières langues africaines à travers les principales bases de données académiques (2020-2024). La disparité révèle une sous-représentation de 20 à 70 fois des langues africaines dans la recherche en linguistique informatique.

Ces efforts communautaires ont été soutenus par des initiatives institutionnelles fournissant des infrastructures essentielles. Le Lacuna Fund a permis le développement d'ensembles de données (Rathi et al., 2023), tandis que le projet No Language Left Behind de Meta a contribué à des innovations architecturales pour des modèles massivement multilingues (Team et al., 2022). Un soutien supplémentaire en matière d'infrastructure est venu du projet Common Voice de Mozilla (Ardila et al., 2020) pour les ressources de parole et du programme AI4D African Language (Siminyu et al., 2021) pour le développement de bancs d'essai. Le Deep Learning Indaba a contribué au renforcement des capacités de recherche grâce à ses réunions, tandis que des plateformes comme Lanfrica ont amélioré la découvrabilité des ressources et le partage de la recherche à travers le continent (Emezue et Dossou, 2020).

## 2.2 Avancées en TAL multilingue africain

L'évolution des LLM multilingues a montré des progrès constants dans la couverture linguistique et les capacités. Les premières approches comme mBERT (Muller et al., 2021) et XLM-R (Conneau et al., 2020) ont établi des bancs d'essai initiaux, prenant en charge environ 100 langues chacune. Les développements ultérieurs ont inclus des modèles plus ciblés comme mBART (Liu et al., 2020), mT5 (Xue et al., 2021), et XGLM (Ersoy et al., 2023), qui ont sacrifié une couverture linguistique plus large pour une performance améliorée sur des ensembles de langues spécifiques. L'avènement des LLMs massifs a encore élargi ces capacités, avec des modèles comme GPT-3, mGPT (Shliazhko et al., 2024) et BLOOM (Workshop et al., 2022) prenant en charge un nombre variable de langues africaines. En outre, Glot500-m (Imani et al., 2023) étend le support à 511 langues et les modèles SERENGETI et Cheetah prennent en charge environ 517 langues africaines (Adebara et al., 2023, 2024). Des progrès supplémentaires sont venus du modèle Aya, qui démontre des capacités de suivi d'instructions à travers 101 langues (Üstün et al., 2024), et des modèles spécialisés comme AfroLM, qui se concentre sur 23 langues africaines (Dossou et al., 2022).

Bien que non spécifiquement entraînés sur les langues africaines, les LLMs centrés sur l'anglais tels que GPT-4 (Achiam et al., 2023), Gemini (Team et al., 2023), et Llama (Wendler et al., 2024) ont démontré une capacité à gérer certaines langues africaines (Robinson et al., 2023; Ojo et al., 2024; Zhu et al., 2024; Dong et al., 2024), bien que leurs performances ne correspondent généralement pas à celles des modèles spécialisés, soulignant la nécessité de ressources et d'architectures dédiées.

## 2.3 Référentiels et cadres d'évaluation

Le développement de cadres d'évaluation a permis la mesure systématique des progrès en TAL des langues africaines dans divers domaines de tâches. MasakhaNER fournit des ensembles de données NER pour 10 langues (Adelani et al., 2021), AfriSenti offre des benchmarks d’analyse des sentiments dans 14 langues (Muhammad et al., 2023), et AFROMT établit des benchmarks de traduction standardisés pour 8 langues (Reid et al., 2021). IrokoBench unifie l'évaluation à travers l'inférence en langage naturel, le raisonnement mathématique et le QA à choix multiples dans 17 langues africaines (Adelani et al., 2025).

Des ressources d'évaluation plus ciblées incluent NaijaSenti pour les langues nigérianes (Muhammad et al., 2022) et Kencorpus pour les langues kényanes (Wanjawa et al., 2023). Ces cadres axés sur l’Afrique complètent des initiatives plus larges comme FLORES200 (Team et al., 2022), l’ensemble de données Aya (Singh et al., 2024b) et Global-MMLU (Singh et al., 2024a).

Malgré ces développements et ces avancées, des défis importants subsistent dans le TAL des langues africaines (Adebara et Abdul-Mageed, 2022; Issaka et al., 2024). Notre travail s'appuie sur ces fondations tout en abordant plusieurs limitations clés des approches existantes, telles que la coordination robuste des équipes, le transfert de connaissances inter-initiatives, la déduplication des efforts et le développement intentionnel des compétences.

## 3 Méthodologie

## 3.1 Jeux de données

All Voices Platform. Pour relever le défi fondamental de la rareté des données dans les langues africaines, nous avons développé All Voices, une plateforme mobile-first qui constitue la seule solution spécifiquement conçue pour la collecte de données dans toute LRL (pas seulement les langues africaines). L'approche innovante de la plateforme permet la traduction directe entre les LRL sans nécessiter l'anglais comme langue intermédiaire, comblant ainsi une lacune critique dans l'infrastructure existante de collecte de données. En outre, All Voices se distingue par ses capacités multimodales, qui prennent en charge la collecte et la validation des données textuelles et audio. La plate-forme dispose d'une interface intuitive et conviviale qui encourage une large participation, complétée par des éléments de gamification, y compris un système de classement mondial qui favorise l'engagement des utilisateurs. Il est important de noter qu'All Voices est ouvert et gratuit pour tous, en accord avec notre mission de démocratiser le développement des technologies du langage. Les contributeurs d'All Voices donnent leur consentement libre et éclairé pour que leurs contributions soient utilisées à des fins de recherche, y compris la création de jeux de données, l'entraînement de modèles et la distribution open source, avec une transparence totale concernant l'utilisation des données et le droit de retirer leur consentement à tout moment.

L'architecture de la plateforme, construite avec ReactNative et Firebase, intègre des composants d'authentification et d'analyse des utilisateurs, de gestion du corpus de traduction et de contrôle de la qualité. Notre système d'authentification offre un profilage complet des utilisateurs, suivant les données démographiques et l'expertise des contributeurs grâce à des métriques quantifiables, y compris les traductions réussies et les scores de validation communautaire. Ce système met en œuvre l'authentification OAuth 2.0 et le contrôle d'accès basé sur les rôles pour garantir l'intégrité des données et la confidentialité des utilisateurs. Le système de gestion du corpus de traduction stocke de manière centralisée les traductions textuelles et audio ainsi que leurs métadonnées, et protège toutes les données en utilisant le chiffrement AES-256 au repos et TLS 1.3 pendant la transmission. Les traductions sont soumises à une revue par les pairs exigeant à la fois un seuil minimum de validation positive (>5 votes positifs) et une marge d'erreur acceptable (<3 votes négatifs) pour atteindre le statut vérifié. Une innovation clé est notre pipeline de traduction récursive : les traductions vérifiées deviennent du matériel source éligible pour les traductions ultérieures, créant un effet multiplicateur dans la collecte de données.

p04-01.png

Figure 2 : L'interface de la plateforme All Voices démontrant sa double fonctionnalité : la traduction directe de texte de l'anglais au yoruba (panneau de gauche) et le système de validation de traduction piloté par la communauté (panneau de droite). La conception mobile-first permet la participation des utilisateurs disposant de ressources techniques limitées.

Collecte de données et traitement. Notre méthodologie de développement d’ensembles de données combine des traductions réalisées par crowdsourcing via All Voices (Figure 2) avec des corpus open source soigneusement sélectionnés. Nous intégrons les traductions validées de notre plateforme avec des ensembles de données établis, notamment NLLB (Team et al., 2022), CCMatrix (Wenzek et al., 2019), OpenSubtitles (Tiedemann, 2016), MultiCCAligned (El-Kishky et al., 2020), ParaCrawl (Bañón et al., 2020), XLEnt (El-Kishky et al., 2021), MultiParaCrawl (Bañón et al., 2020), LinguaTools-WikiTitles (Tiedemann, 2012) et CCAligned (El-Kishky et al., 2020). De plus, nous recueillons de nouveaux ensembles de données par l’intermédiaire de nos partenaires communautaires.

p05-01.png

Figure 3 : Pipeline de traitement de bout en bout montrant l'intégration multi-sources, le prétraitement spécifique à la langue et la validation statistique assurant la qualité de l'ensemble de données.

Notre traitement des données met en œuvre une approche robuste à deux niveaux combinant la normalisation générale avec un traitement spécifique à la langue. La phase de normalisation générale traite des artefacts textuels universels par le biais de la normalisation Unicode, de la standardisation de l'encodage des caractères et du nettoyage structurel, y compris la suppression de HTML et la standardisation des symboles. La phase de traitement spécifique à la langue met en œuvre une gestion spécialisée des caractéristiques des langues africaines, y compris l'analyse morphologique, la normalisation des variantes de système d'écriture, la standardisation des marques de ton et l'identification de la langue, avec des ensembles de règles personnalisés développés pour des familles de langues spécifiques.

Ensuite, notre méthodologie de validation de la traduction met en œuvre un cadre statistique robuste pour évaluer la qualité de la traduction grâce à une analyse quantitative des distributions au niveau des caractères. La métrique de validation utilise une analyse du ratio de caractères entre les textes source et cible, calculée comme le ratio de la longueur du texte cible à la longueur du texte source. Nous analysons ces ratios en utilisant une normalisation par score z au sein de la distribution spécifique à la langue, permettant la détection des valeurs aberrantes statistiques tout en tenant compte des variations naturelles de la longueur des textes entre différentes paires de langues. Cette approche est augmentée d'une détection de chevauchement de caractères pour identifier les artefacts potentiels ou la préservation inappropriée du texte, particulièrement cruciale pour les langues partageant des caractéristiques orthographiques similaires.

De plus, le processus de détermination du seuil met en œuvre une méthodologie d'échantillonnage adaptative. Pour chaque paire de langues, nous établissons des distributions de base par l'échantillonnage initial de 10 000 paires de traduction, en utilisant l'estimation de la densité du noyau pour une modélisation robuste de la distribution. Cette approche capture efficacement les caractéristiques non gaussiennes fréquemment observées dans les distributions de caractères interlingues. Les seuils sont calculés dynamiquement à l'aide d'une méthode Tukey modifiée avec un multiplicateur adaptatif. Ce mécanisme de seuil adaptatif étalonne automatiquement les caractéristiques spécifiques à la langue, mettant en œuvre un filtrage plus strict pour les paires de langues qui présentent des ratios cohérents tout en permettant une flexibilité appropriée pour les paires avec une variabilité intrinsèquement plus élevée. Le cadre de validation résultant identifie et filtre efficacement les traductions anormales tout en maintenant la sensibilité aux variations linguistiques légitimes à travers diverses familles de langues africaines. Les ensembles de données traités sont structurés selon les spécifications HuggingFace Dataset, ce qui permet une intégration transparente des API.

## 3.2 Développement du modèle

Pour évaluer l’utilité de notre ensemble de données et établir des lignes de base pour nos langues, nous avons expérimenté avec Llama-3.2-1B (Grattafiori et al., 2024). Nous avons choisi ce modèle comme base en raison de ses capacités multilingues démontrées et de la mise à l'échelle efficace des paramètres, ce qui le rend adapté aux LRL. De manière critique, bien que capable de tokeniser, ce modèle n’a pas été explicitement entraîné sur une langue africaine dans notre ensemble de données. Cela fournit une base de référence plus propre pour mesurer l'utilité de notre ensemble de données pendant le réglage fin sans risque de contamination des données.

Nous avons utilisé un ajustement fin complet plutôt que des méthodes économes en paramètres, car des expériences préliminaires avec Quantization-aware Low-Rank Adaptation (QLoRA) (Üstün et al., 2024) n'ont pas donné de gains de performance suffisants pour nos langues cibles. Notre pipeline d'entraînement utilise l'apprentissage supervisé avec un modèle d'instruction standardisé: "Translate the following English text to X:", où X désigne la langue africaine cible.

L'entraînement a utilisé des GPU NVIDIA H100 avec les paramètres suivants : une taille de lot de 64 avec une accumulation de gradient de 4 étapes, une longueur de séquence maximale de 1024 tokens pour les entrées et les sorties, un entraînement sur une seule époque utilisant toutes les données parallèles disponibles par langue, un taux d'apprentissage de 5.0 × 10<sup>−5</sup> avec un planning cosinus et un ratio de préchauffage de 0.15, et une précision mixte BF16 pour l'efficacité de la mémoire. Lors de l'inférence, nous avons maintenu la cohérence avec une taille de lot de 64 tout en utilisant une température de 0.1, top-p 0.95, top-k 50, et une longueur maximale de sortie de 1024 tokens pour équilibrer la diversité avec la qualité et la reproductibilité.

## 3.3 Métriques d'évaluation

La performance du modèle a été évaluée à l'aide d'un ensemble complémentaire de métriques : BiLingual Evaluation Understudy (BLEU) (Wieting et al., 2019), qui mesure la précision des n-grammes ; METEOR (Banerjee et Lavie, 2005), qui prend en compte les radicaux et les synonymes des mots ; COMET (Rei et al., 2020), qui utilise des plongements multilingues pour évaluer la similarité sémantique ; et ChrF++ (Wang et al., 2025), qui fonctionne sur les n-grammes de caractères pour mieux capturer les variations morphologiques courantes dans les langues africaines. De plus, nous avons utilisé le Translation Edit Rate (TER) (Snover et al., 2006), qui quantifie le nombre minimal d'éditions nécessaires pour transformer l'hypothèse en traduction de référence (où les scores plus bas indiquent une meilleure qualité), et AfriCOMET (Wang et al., 2024), une métrique neuronale spécifiquement entraînée sur des paires de langues africaines pour mieux capturer les nuances de qualité spécifiques à la langue.

Ensemble, ces métriques évaluent de manière exhaustive la qualité de traduction selon différents aspects linguistiques, des correspondances de n-grammes de surface à la préservation sémantique et à l'effort de post-édition. Nous avons utilisé le jeu de données FLORES-200 (Team et al., 2022) comme ensemble de test standardisé, garantissant la cohérence entre toutes les langues et permettant une comparaison directe avec d'autres systèmes multilingues.

## 4 Résultats

Notre collecte de données exhaustive a donné 19 milliards de jetons de texte monolingue et 12 628 heures d’audio aligné dans 40 langues africaines (tableau 2). Notre analyse révèle des schémas de stratification distincts mettant en évidence le fossé numérique au sein même des langues africaines.

D'un point de vue textuel (mesuré en tokens), nous observons quatre niveaux de mise à l'échelle distincts :

1. Langues à ressources primaires (>2B jetons) : Ce niveau comprend l'amharique (2.94B), l'arabe (2.40B), le yoruba (2.36B) et l'afrikaans (2.30B), reflétant les efforts soutenus de numérisation et le fort soutien institutionnel.

2. Langues numériques établies (∼1–2G tokens) : Des langues comme le haoussa (1,54G) et le tigrigna (0,92G) démontrent une présence numérique robuste, probablement grâce à des initiatives de documentation et de préservation cohérentes.

3. Langues numériques émergentes (250M–1B tokens) : Un groupe substantiel incluant le Malgache (839,12M), le Somali (751,13M), le Swahili (700,39M) et le Xhosa (563,07M), montrent des empreintes numériques croissantes mais restent encore à la traîne par rapport aux meilleurs niveaux.

4. Langues à ressources limitées (<250M tokens) : La majorité des langues de notre jeu de données entrent dans cette catégorie, y compris des langues largement parlées comme le Bambara (109,49M) et le Luganda (121,17M). Ce niveau reflète des lacunes substantielles dans la disponibilité des données textuelles.

Pour les ressources audio (mesurées en heures), la stratification suit un modèle différent, mettant en évidence un ensemble distinct de langues principales:

1. Les langues audio à ressources élevées (>1 000 heures) : le kinyarwanda (3 839,00 h), le luganda (1 727,80 h), le swahili (1 115,00 h) et l'arabe (2 721,52 h) dominent en termes de disponibilité audio, souvent en raison de grands corpus de parole ou d'archives de diffusion.

2. Langues audio établies (500–1 000 heures) : Ce niveau est particulièrement peu fourni, soulignant la rareté des jeux de données de parole de taille moyenne en langues africaines.

3. Langues audio modérées (100–500 heures) : Inclut le malgache (325,14 h), le twi (227,03 h), le bemba (230,30 h) et l'ewe (147,00 h), représentant un mélange de langues largement parlées et celles faisant l'objet d'efforts ciblés de collecte de parole.

4. Langues audio à faible ressource (<100 heures) : De nombreuses langues, dont le Kikongo, le Rundi, le Kanuri, l'Umbundu et le Fang, disposent de données audio minimales ou inexistantes.

Globalement, notre analyse met en évidence deux fractures numériques parallèles : une fracture textuelle, où un petit ensemble de langues capte la majorité des tokens, et une fracture audio, où un ensemble différent mais tout aussi restreint de langues domine. Notamment, les trois premières langues en termes de volume de texte représentent une part disproportionnée des jetons, tandis que les trois premières langues en termes d’heures audio capturent également la majeure partie de la parole enregistrée. Ce déséquilibre souligne la nécessité urgente d'un développement ciblé des ressources textuelles et audio, en particulier pour les langues ayant des populations de locuteurs substantielles mais une présence numérique limitée.

p07-01.png

Tableau 2 : Composition du jeu de données à travers nos 40 langues africaines triées par nombre de tokens, montrant la distribution des tokens (en millions) et des heures de données audio. Les tirets (-) indiquent qu'aucune donnée audio n'est disponible.

## 4.1 Analyse des performances de traduction

Notre évaluation expérimentale à travers 31 langues africaines révèle des améliorations substantielles et systématiques grâce à un ajustement fin, avec des schémas distincts émergeant à travers les familles de langues et les niveaux de ressources (Tableau 3). Neuf langues ont été exclues de l'évaluation en raison de données d'apprentissage insuffisantes ou de l'absence du référentiel FLORES-200.

Performance de référence. Le modèle de base Llama-3.2-1B démontre une capacité limitée mais non triviale pour les langues africaines, révélant des schémas intéressants de transfert interlingue. Les scores de ChrF++ varient de 2,00 (Wolof) à 44,76 (Afrikaans), avec une moyenne de 8,10, indiquant une compréhension minimale au niveau des caractères pour la plupart des langues. Les scores COMET se regroupent entre 0,16 et 0,68 (moyenne : 0,32), suggérant une certaine compréhension sémantique malgré une mauvaise réalisation de surface. Notamment, l'afrikaans affiche des performances de base exceptionnelles (ChrF++ 44.76, BLEU 32.98), tirant parti de ses racines germaniques et de son écriture latine. Les scores BLEU de référence extrêmement bas (moyenne : 2,27) à travers la plupart des langues confirment l'incapacité du modèle à produire des séquences de n-grammes précises sans entraînement spécifique à la langue.

Impact de l'ajustement fin. Notre jeu de données permet des améliorations de performance notables, avec des gains moyens de +23,69 points ChrF++, +0,33 points COMET et +15,34 points BLEU. L'ampleur de l'amélioration est inversement corrélée à la performance de référence, suggérant un apprentissage par transfert efficace plutôt qu'une simple mémorisation. Le swahili affiche la plus grande amélioration absolue de ChrF++ (+63,27 points), atteignant une quasi-parité avec Google Translate (72,27 vs 75,81). Le sesotho montre des gains remarquables sur toutes les métriques (+61,79 ChrF++, +51,16 BLEU), tout en maintenant une performance compétitive face à Google Translate. Les langues avec des références minimales, y compris le fulfuldé, le wolof et le kikongo, démontrent que même les langues extrêmement sous-dotées bénéficient substantiellement d'un ajustement fin ciblé, atteignant une capacité de traduction fonctionnelle là où il n'en existait aucune auparavant.

La rareté des données comme principal goulot d’étranglement. La comparaison avec Google Translate révèle une constatation qui a des implications notables pour le domaine. Un modèle de 1 milliard de paramètres, bien plus petit que le système commercial auquel il est comparé, atteint ou dépasse les performances de Google Translate en Yoruba (30,88 contre 21,05 ChrF++), Twi (46,80 contre 31,48), Arabe (31,52 contre 28,46), et Luganda (24,91 contre 23,55), malgré les ressources computationnelles et l'échelle d'entraînement bien supérieures de Google Translate. Ce schéma n’est pas accidentel. Dans les langues où Google Translate présente des avantages clairs, le kinyarwanda (24,65 contre 70,27) et l'igbo (33,42 contre 45,92), nos résultats suggèrent que le facteur décisif n'est pas la sophistication architecturale mais le volume des données d'entraînement. À l’inverse, nos gains en yoruba et en twi sont obtenus précisément parce que le développement ciblé d’ensembles de données compense l’échelle. En outre, il convient de noter que nous nous entraînons sur un modèle multilingue relativement faible sans aucune optimisation étendue des performances, comme expliqué dans la section 3.2. Pris ensemble, ces résultats constituent une suggestion empirique que pour les LRL, le plafond de performance est fixé par la disponibilité des données et non par la capacité du modèle. Mettre à l'échelle des modèles sans d'abord mettre à l'échelle les données est donc une mauvaise allocation des ressources pour ce groupe de langues.

p08-01.png

Tableau 3 : Comparaison des performances entre le modèle de base Llama-3.2-1B (Llama1B), nos modèles affinés Llama-3.2-1B (Ours) et Google Translate (GT) selon différentes métriques (ChrF++, COMET, BLEU, Africomet, METEOR et TER).Des scores plus élevés indiquent de meilleures performances (sauf pour TER, où des scores plus bas sont meilleurs).

Schémas spécifiques à la langue. Trois profils de réponse émergent de notre analyse. Les langues à haut taux de réponse (swahili, sesotho, haoussa) montrent des améliorations spectaculaires dépassant 40 points ChrF++, ce qui suggère un alignement optimal entre les caractéristiques de notre ensemble de données et l'architecture du modèle. Les langues à amélioration régulière (Igbo, Shona, Somali) démontrent des gains constants de 25 à 30 points à travers les mesures, indiquant une adaptation robuste mais pas exceptionnelle. Les cas difficiles (Fon, Wolof, Bambara) montrent des améliorations limitées malgré le réglage fin, nécessitant probablement une tokenisation spécialisée ou des modifications architecturales pour répondre à leurs caractéristiques linguistiques uniques.

Analyse du taux d'édition de traduction. Les réductions spectaculaires du TER, avec une baisse moyenne de 580,13 points après réglage fin, fournissent des informations pratiques cruciales. Des langues comme le swahili obtiennent des scores TER comparables à ceux de Google Translate (23,77), indiquant une qualité prête pour la production nécessitant une post-édition minimale. Même les langues avec des améliorations modestes de BLEU montrent des réductions substantielles de TER, suggérant une amélioration de la fluidité et de la cohérence que les métriques traditionnelles peuvent ne pas capturer pleinement. Ce schéma revêt une importance particulière pour les scénarios où le coût de la post-édition détermine la viabilité pratique.

Corrélations inter-mesures. Alors que les métriques de surface (BLEU, ChrF++) montrent une forte corrélation, la divergence entre ces métriques et les métriques neuronales (COMET, AfriCOMET) révèle des dimensions de qualité importantes. Des langues comme l'Ewe montrent une amélioration minimale de COMET (0,04) malgré des gains substantiels de ChrF++ (30,43 points), ce qui suggère des améliorations au niveau des caractères sans l'amélioration sémantique correspondante. En revanche, l'arabe montre de fortes gains de COMET (0.33) avec une amélioration modeste en ChrF++, indiquant une préservation sémantique malgré les défis au niveau de la surface. Ces schémas soulignent l'importance de l'évaluation multimétrique pour les langues africaines morphologiquement diverses.

## 5 Conclusion

Nous démontrons que la sous-performance persistante des systèmes de TALN pour les langues à faibles ressources n'est pas une conséquence inévitable de la complexité linguistique ou des limites des modèles, mais principalement un reflet de la rareté systémique des données. Grâce à l’African Languages Lab, nous montrons que le développement d’ensembles de données ciblés et de haute qualité, associé à une collecte et à une validation rigoureuses, peut combler considérablement cet écart. Sur 40 langues, des gains de performance constants et souvent importants confirment que même des modèles de modeste échelle peuvent atteindre une qualité de traduction compétitive lorsqu'ils sont dotés de données appropriées, dans certains cas égalant ou dépassant les systèmes commerciaux.

Nos résultats remettent en question une hypothèse prédominante dans le TALN multilingue: que la mise à l'échelle de la taille du modèle est la voie dominante vers l'amélioration des performances. Au contraire, nos résultats suggèrent que pour les langues à faibles ressources, la disponibilité des données est le principal goulet d’étranglement et que les investissements dans la création d’ensembles de données donnent des rendements disproportionnellement élevés. Cela réoriente le paysage de l'optimisation pour le domaine, suggérant que les progrès pour les langues sous-représentées dépendent moins de l'innovation architecturale seule et plus du développement délibéré et à grande échelle des infrastructures de données.

Au-delà des contributions techniques, ce travail établit un cadre reproductible qui intègre la collecte de données, la validation et le développement de modèles au sein d'un pipeline unifié. Notre plateforme ouverte All Voices et les méthodologies associées démontrent que des approches évolutives et centrées sur la communauté peuvent générer des ressources de haute qualité dans divers contextes linguistiques. De manière cruciale, cette approche ne produit pas seulement des jeux de données, mais construit également des capacités locales, positionnant les locuteurs et les chercheurs comme des participants actifs dans la définition de leurs futurs technologiques.

Ensemble, nos résultats montrent, à la fois par les données et par la démonstration, que la marginalisation technologique des langues africaines n'est pas une condition fixe du monde. C’est le produit d’un sous-investissement, et il répond, de manière mesurable et substantielle, à un effort systématique. Pour y remédier, il faut une coordination soutenue entre les données, les infrastructures et l'engagement communautaire. En montrant ce qui est réalisable avec un effort ciblé, ce travail fournit à la fois un banc d'essai et un plan directeur pour le développement équitable des technologies du langage, applicable au-delà de l'Afrique aux langues peu dotées dans le monde.

## 6 Limites

## 6.1 Architecture du modèle et contraintes d'échelle

Nos expériences utilisent Llama-3.2-1B comme seul modèle de base, ce qui, tout en démontrant l'utilité de notre ensemble de données, peut sous-estimer les gains potentiels réalisables avec des architectures à plus grande échelle. La variance de performance entre les familles de langues, allant d'une amélioration de 63.27 ChrF++ pour le swahili à des gains minimaux pour le fon (-1.10), suggère que la sélection optimale du modèle varie probablement selon la typologie linguistique. De plus, notre évaluation de 31 des 40 langues collectées reflète les limitations de couverture de FLORES-200, ce qui peut potentiellement masquer les enseignements des langues les plus gravement sous-dotées dans notre jeu de données.

## 6.2 Déséquilibre et couverture des ensembles de données

Malgré la collecte de 19 milliards de tokens, notre jeu de données présente une disparité de 147 000× entre les langues les plus dotées en ressources (Amharique : 2 944,95M tokens) et les moins dotées en ressources (Fang : 0,02M tokens). Ce déséquilibre corrèle directement avec les résultats de performance : les langues avec >1B de tokens obtiennent des scores moyens de ChrF++ de 45,66, tandis que celles avec <100M de tokens ont une moyenne de 24,31. De plus, 13 langues manquent totalement de données audio, ce qui limite le développement de modèles multimodaux. Notre pipeline de validation, bien que statistiquement fondé, fonctionne sans vérification par des locuteurs natifs pour 73 % des langues, risquant ainsi de manquer des variations dialectales qui affectent 28 % des traductions évaluées présentant une divergence de COMET-ChrF++ dépassant 0,3.

## 6.3 Plateforme et infrastructure

La plateforme All Voices, bien qu'innovante, fonctionne actuellement principalement par le biais d'interfaces mobiles, ce qui peut limiter la participation des communautés ayant des préférences ou des schémas d'accès technologiques différents. Les mécanismes de contrôle de la qualité de la plateforme, bien que systématiques, peuvent favoriser involontairement certaines variétés linguistiques par rapport à d'autres.

Dans l'ensemble, ces contraintes délimitent plusieurs voies claires pour l'avancement. Une direction consiste à explorer des optimisations spécifiques à l'architecture pour les langues morphologiquement complexes. Une autre consiste à mettre en œuvre des stratégies d'apprentissage actif qui aident à résoudre les déséquilibres de données. Il est également important de développer des métriques d'évaluation plus sensibles aux typologies des langues africaines. Ces limitations éclairent notre travail en cours et mettent en évidence des domaines clés pour la recherche future en TAL africain.

## 7 Déclaration d'éthique et impacts plus larges

Le développement de technologies NLP pour les LRL exige un engagement éthique rigoureux, en particulier dans des contextes marqués par l’exclusion historique, les inégalités infrastructurelles et la marginalisation linguistique. Notre travail au All Lab est fondé sur un engagement de principe envers le bien public, la responsabilité communautaire et le développement technologique équitable.

## 7.1 Éthique de la collecte de données

Notre collecte de données par le biais de la plate-forme All Voices fonctionne sur les principes de la participation volontaire, basée sur le consentement avec des droits de révocabilité totale. Les contributeurs sont informés de leurs droits, avec un consentement explicite obtenu à des fins de recherche, y compris la création de jeux de données, l'entraînement de modèles et la distribution open source. La plateforme met en œuvre des mécanismes de signalement intégrés pour repérer le contenu offensant ou culturellement inapproprié, avec des modérateurs entraînés examinant les soumissions pour maintenir la qualité et la sensibilité culturelle. Nous reconnaissons que les procédures de validation automatisées peuvent manquer de détecter des nuances dialectales ou des significations culturellement spécifiques, nécessitant notre collaboration continue avec des locuteurs natifs et des experts communautaires pour élargir la couverture linguistique et la sensibilité culturelle.

## 7.2 Gouvernance des données.

Notre gestion des ensembles de données respecte les principes d’une gestion responsable des données et un engagement envers l’ouverture. La majorité de notre jeu de données sera publiée publiquement et rendue librement accessible à tous les chercheurs, développeurs et membres de la communauté, en alignement direct avec notre mission de démocratiser le développement des technologies du langage. Nous croyons que le libre accès est un prérequis pour un progrès équitable en TAL : des ressources inutilement fermées ou verrouillées reproduisent les mêmes barrières structurelles que notre travail cherche à démanteler. Cependant, certaines composantes des données restent soumises à des accords avec les communautés contributrices qui empêchent une publication publique complète. Pour ces composantes, nous maintenons un cadre d’accès fermé afin de respecter les droits de la communauté et les accords des contributeurs. Toutes les données publiées sont accompagnées d'une documentation transparente de leur provenance, de leur méthodologie de collecte et de leurs procédures de validation, permettant aux utilisateurs en aval de s'y engager de manière responsable. Nous restons engagés à élargir la partie du jeu de données disponible en libre accès au fil du temps, en consultation continue avec les communautés dont les langues et les voix sont représentées.

## 7.3 Renforcement des capacités et développement de la recherche

Notre programme structuré de développement de la recherche a encadré quinze chercheurs en début de carrière dans quatre établissements grâce à un mentorat individuel, à un soutien au développement de projets et à des transitions vers des rôles de recherche élargis. Cet investissement dans le leadership de la recherche locale établit une capacité durable pour le développement du TAL en Afrique, garantissant que l'avancement technique s'aligne avec l'expertise culturelle et linguistique. En donnant la priorité au développement des compétences parallèlement à l'innovation technique, nous contribuons à un pipeline de talents durable qui permet aux chercheurs africains de diriger les développements futurs dans leurs langues.

## 7.4 Impact sociétal et durabilité

Notre travail fait directement progresser les objectifs de développement durable des Nations Unies en matière d’éducation et de réduction des inégalités grâce à une représentation numérique accrue des langues marginalisées. La plateforme permet la création de contenu dirigée par la communauté et facilite le transfert ouvert de connaissances, démocratisant l'accès aux outils numériques tout en préservant le patrimoine linguistique et culturel. Avec 88 % des langues africaines sévèrement sous-représentées ou complètement ignorées en linguistique informatique, et 814 langues confrontées à un risque d'extinction, notre cadre fournit une infrastructure critique pour la préservation des langues.

## 7.5 Cadre philosophique et vision d'avenir

Guidés par la philosophie Ubuntu, mettant l'accent sur l'inclusivité, l'interdépendance et l'ouverture, nous établissons un cadre pour un développement équitable en TAL. Notre feuille de route englobe l'expansion de la couverture linguistique, l'optimisation des architectures de modèles pour les langues à faibles ressources et l'approfondissement des collaborations de recherche. Nous reconnaissons les défis persistants, notamment la viabilité commerciale limitée pour certaines technologies des LRL et les contraintes infrastructurelles, mais nos résultats démontrent que l'engagement systématique de la communauté peut efficacement remédier à la marginalisation technologique. Grâce à cette approche complète intégrant l'innovation technique, la préservation culturelle, l'autonomisation éducative et l'inclusion économique, nous fournissons des modèles reproductibles pour le développement équitable des technologies du langage qui peuvent bénéficier à des millions de locuteurs de langues africaines tout en contribuant à la diversité linguistique mondiale.

## Notes

1 Pour promouvoir l'accessibilité, nous fournissons des traductions de ce résumé en 10 langues africaines dans l'Appendice C, générées à l'aide de nos modèles finement ajustés.

2 Le jeu de données et les modèles entraînés sont disponibles publiquement à https://the-african-languages-lab.github.io/.

3 https://www.ethnologue.com/

4 https://deeplearningindaba.com/

5 Un lien vers All Voices sera fourni ici après la désanonymisation

6 https://reactnative.dev/

7 https://firebase.google.com/

8 https://huggingface.co/

## Références

Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, et al. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

Gilles Adda, Sebastian Stüker, Martine Adda-Decker, Odette Ambouroue, Laurent Besacier, David Blachon, Hélène Bonneau-Maynard, Pierre Godard, Fatima Hamlaoui, Dmitry Idiatov, Guy-Noël Kouarata, Lori Lamel, Emmanuel-Moselly Makasso, Annie Rialland, Mark Van de Velde, François Yvon, and Sabine Zerbian. 2016. Breaking the unwritten language barrier: The bulb project. Procedia Computer Science, 81:8–14. SLTU-2016 5th Workshop on Spoken Language Technologies for Under-resourced languages 09-12 May 2016 Yogyakarta, Indonesia.

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric nlp for african languages: Where we are and where we can go. Preprint, arXiv:2203.08351.

Ife Adebara, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 african languages. Preprint, arXiv:2401.01053.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2023. SERENGETI: Massively multilingual language models for Africa. In Findings of the Association for Computational Linguistics: ACL 2023, pages 1498–1537, Toronto, Canada. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba O. Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Chukwuneke, Happy Buzaaba, Blessing Sibanda, Godson Kalipe, Jonathan Mukiibi, Salomon Kabongo, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, Tadesse Kebede Guge, Tombekai Vangoni Sherman, and Pontus Stenetorp. 2025. Irokobench: A new benchmark for african languages in the age of large language models. Preprint, arXiv:2406.03368.

Cynthia Jayne Amol, Everlyn Asiko Chimoto, Rose Delilah Gesicho, Antony M. Gitau, Naome A. Etori, Caringtone Kinyanjui, Steven Ndung'u, Lawrence Moruye, Samson Otieno Ooko, Kavengi Kitonga, Brian Muhia, Catherine Gitau, Antony Ndolo, Lilian D. A. Wanzare, Albert Njoroge Kahira, and Ronald Tombe. 2024. State of nlp in kenya: A survey. Preprint, arXiv:2410.09948.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common voice: A massively-multilingual speech corpus. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4218–4222, Marseille, France. European Language Resources Association.

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65–72, Ann Arbor, Michigan. Association for Computational Linguistics.

Marta Bañón, Pinzhen Chen, Barry Haddow, Kenneth Heafield, Hieu Hoang, Miquel Esplà-Gomis, Mikel L. Forcada, Amir Kamran, Faheem Kirefu, Philipp Koehn, Sergio Ortiz Rojas, Leopoldo Pla Sempere, Gema Ramírez-Sánchez, Elsa Sarrías, Marek Strelec, Brian Thompson, William Waites, Dion Wiggins, and Jaume Zaragoza. 2020. ParaCrawl: Web-scale acquisition of parallel corpora. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4555–4567, Online. Association for Computational Linguistics.

Andrew Caines. 2015. The geographic diversity of nlp conferences. MAREK REI, arXiv:1503.06733. Version 2.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Qingxiu Dong, Lei Li, Damai Dai, Ce Zheng, Jingyuan Ma, Rui Li, Heming Xia, Jingjing Xu, Zhiyong Wu, Tianyu Liu, Baobao Chang, Xu Sun, Lei Li, and Zhifang Sui. 2024. A survey on in-context learning. Preprint, arXiv:2301.00234.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. 2022. AfroLM: A self-active learning-based multilingual pretrained language model for 23 African languages. In Proceedings of The Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pages 52–64, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco GuzmÃ¡n, and Philipp Koehn. 2020. CCAligned: A massive collection of cross-lingual web-document pairs. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP 2020), pages 5960–5969, Online. Association for Computational Linguistics.

Ahmed El-Kishky, Adithya Renduchintala, James Cross, Francisco Guzmán, and Philipp Koehn. 2021. XLEnt: Mining a large cross-lingual entity dataset with lexical-semantic-phonetic word alignment. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 10424–10430, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Chris C. Emezue and Bonaventure F. P. Dossou. 2020. Lanfrica: A participatory approach to documenting machine translation research on african languages. ArXiv, abs/2008.07302.

Chris Chinenye Emezue, Sanchit Gandhi, Lewis Tunstall, Abubakar Abid, Josh Meyer, Quentin Lhoest, Pete Allen, Patrick Von Platen, Douwe Kiela, Yacine Jernite, Julien Chaumond, Merve Noyan, and Omar Sanseviero. 2023. Afrodigits: A community-driven spoken digit dataset for african languages. Preprint, arXiv:2303.12582.

Asım Ersoy, Gerson Vizcarra, Tahsin Mayeesha, and Benjamin Muller. 2023. In what languages are generative language models the most formal? analyzing formality distribution across languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 2650–2666, Singapore. Association for Computational Linguistics.

Luke Gessler and Katharina von der Wense. 2024. NLP for language documentation: Two reasons for the gap between theory and practice. In Proceedings of the 4th Workshop on Natural Language Processing for Indigenous Languages of the Americas (AmericasNLP 2024), pages 1–6, Mexico City, Mexico. Association for Computational Linguistics.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Ayyoob Imani, Peiqin Lin, Amir Hossein Kargaran, Silvia Severini, Masoud Jalili Sabet, Nora Kassner, Chunlan Ma, Helmut Schmid, André Martins, François Yvon, and Hinrich Schütze. 2023. Glot500: Scaling multilingual corpora and language models to 500 languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1082–1117, Toronto, Canada. Association for Computational Linguistics.

Sheriff Issaka, Erick Rosas Gonzalez, Lieqi Liu, Evans Kofi Agyei, Lucas Bandarkar, Nanyun Peng, David Ifeoluwa Adelani, Francisco Guzmán, and Saadia Gabriel. 2026. Translation as a scalable proxy for multilingual evaluation. Preprint, arXiv:2601.11778.

Sheriff Issaka, Zhaoyi Zhang, Mihir Heda, Keyi Wang, Yinka Ajibola, Ryan DeMar, and Xuefeng Du. 2024. The ghanaian nlp landscape: A first look. Preprint, arXiv:2405.06818.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

David D. Laitin, Rajesh Ramachandran, and Stephen L. Walter. 2019. The legacy of colonial language policies and their impact on student learning: Evidence from an experimental program in cameroon. Economic Development and Cultural Change, 68(1):239–272.

Yinhan Liu, Jiatao Gu, Naman Goyal, Xian Li, Sergey Edunov, Marjan Ghazvininejad, Mike Lewis, and Luke Zettlemoyer. 2020. Multilingual denoising pretraining for neural machine translation. Transactions of the Association for Computational Linguistics, 8:726–742.

Alexandre Magueresse, Vincent Carles, and Evan Heetderks. 2020. Low-resource languages: A review of past work and future challenges. Preprint, arXiv:2006.07264.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Steven Arthur. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages. Preprint, arXiv:2302.08956.

Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Idris Abdulmumin, Bello Shehu Bello, Monojit Choudhury, Chris C. Emezue, Anuoluwapo Aremu, Saheed Abdul, and Pavel Brazdil. 2022. Naijasenti: A nigerian twitter sentiment corpus for multilingual sentiment analysis. In International Conference on Language Resources and Evaluation.

Benjamin Muller, Antonios Anastasopoulos, Benoît Sagot, and Djamé Seddah. 2021. When being unseen from mBERT is just the beginning: Handling new languages with multilingual language models. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 448–462, Online. Association for Computational Linguistics.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

Hellina Hailu Nigatu, Atnafu Lambebo Tonja, Benjamin Rosman, Thamar Solorio, and Monojit Choudhury. 2024. The zeno's paradox of 'low-resource' languages. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 17753–17774, Miami, Florida, USA. Association for Computational Linguistics.

Jessica Ojo, Kelechi Ogueji, Pontus Stenetorp, and David Ifeoluwa Adelani. 2024. How good are large language models on african languages? Preprint, arXiv:2311.07978.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. 2020. Masakhane – machine translation for africa. Preprint, arXiv:2003.11529.

Surangika Ranathunga, En-Shiun Annie Lee, Marjana Prifti Skenduli, Ravi Shekhar, Mehreen Alam, and Rishemjit Kaur. 2023. Neural machine translation for low-resource languages: A survey. ACM Comput. Surv., 55(11).

Shashank Rathi, Siddhesh Pande, Harshwardhan Atkare, Rahul Tangsali, Aditya Vyawahare, and Dipali Kadam. 2023. Trinity at SemEval-2023 task 12: Sentiment analysis for low-resource African languages using Twitter dataset. In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), pages 1161–1165, Toronto, Canada. Association for Computational Linguistics.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. Comet: A neural framework for mt evaluation. Preprint, arXiv:2009.09025.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021. AfroMT: Pretraining strategies and reproducible benchmarks for translation of 8 African languages. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 1306–1320, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Nathaniel R. Robinson, Perez Ogayo, David R. Mortensen, and Graham Neubig. 2023. Chatgpt mt: Competitive for high- (but not low-) resource languages. Preprint, arXiv:2309.07423.

Oleh Shliazhko, Alena Fenogenova, Maria Tikhonova, Anastasia Kozlova, Vladislav Mikhailov, and Tatiana Shavrina. 2024. mGPT: Few-shot learners go multilingual. Transactions of the Association for Computational Linguistics, 12:58–79.

Kathleen Siminyu, Godson Kalipe, Davor Orlic, Jade Abbott, Vukosi Marivate, Sackey Freshia, Prateek Sibal, Bhanu Neupane, David I. Adelani, Amelia Taylor, Jamiil Toure ALI, Kevin Degila, Momboladji Balogoun, Thierno Ibrahima DIOP, Davis David, Chayma Fourati, Hatem Haddad, and Malek Naski. 2021. Ai4d – african language program. Preprint, arXiv:2104.02516.

Shivalika Singh, Angelika Romanou, Clémentine Fourrier, David I. Adelani, Jian Gang Ngui, Daniel Vila-Suero, Peerat Limkonchotiwat, Kelly Marchisio, Wei Qi Leong, Yosephine Susanto, Raymond Ng, Shayne Longpre, Wei-Yin Ko, Madeline Smith, Antoine Bosselut, Alice Oh, Andre F. T. Martins, Leshem Choshen, Daphne Ippolito, Enzo Ferrante, Marzieh Fadaee, Beyza Ermis, and Sara Hooker. 2024a. Global mmlu: Understanding and addressing cultural and linguistic biases in multilingual evaluation. Preprint, arXiv:2412.03304.

Shivalika Singh, Freddie Vargus, Daniel Dsouza, Börje F. Karlsson, Abinaya Mahendiran, Wei-Yin Ko, Herumb Shandilya, Jay Patel, Deividas Mataciunas, Laura OMahony, Mike Zhang, Ramith Hettiarachchi, Joseph Wilson, Marina Machado, Luisa Souza Moura, Dominik Krzemiński, Hakimeh Fadaei, Irem Ergün, Ifeoma Okoh, Aisha Alaagib, Oshan Mudannayake, Zaid Alyafeai, Vu Minh Chien, Sebastian Ruder, Surya Guthikonda, Emad A. Alghamdi, Sebastian Gehrmann, Niklas Muennighoff, Max Bartolo, Julia Kreutzer, Ahmet Üstün, Marzieh Fadaee, and Sara Hooker. 2024b. Aya dataset: An open-access collection for multilingual instruction tuning. Preprint, arXiv:2402.06619.

Matthew Snover, Bonnie Dorr, Rich Schwartz, Linnea Micciulla, and John Makhoul. 2006. A study of translation edit rate with targeted human annotation. In Proceedings of the 7th Conference of the Association for Machine Translation in the Americas: Technical Papers, pages 223–231, Cambridge, Massachusetts, USA. Association for Machine Translation in the Americas.

Gemini Team, Rohan Anil, Sebastian Borgeaud, Jean-Baptiste Alayrac, Jiahui Yu, Radu Soricut, Johan Schalkwyk, Andrew M Dai, Anja Hauth, Katie Millican, et al. 2023. Gemini: a family of highly capable multimodal models. arXiv preprint arXiv:2312.11805.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Jörg Tiedemann. 2016. Finding alternative translations in a large corpus of movie subtitle. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 3518–3522, Portorož, Slovenia. European Language Resources Association (ELRA).

Jörg Tiedemann. 2012. Parallel data, tools and interfaces in opus. In Proceedings of the Eight International Conference on Language Resources and Evaluation (LREC'12), Istanbul, Turkey. European Language Resources Association (ELRA).

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, Muhidin Mohamed, Temitayo Olatoye, Tosin Adewumi, Hamam Mokayed, Christine Mwase, Wangui Kimotho, Foutse Yuehgoh, Anuoluwapo Aremu, Jessica Ojo, Shamsuddeen Hassan Muhammad, Salomey Osei, Abdul-Hakeem Omotayo, Chiamaka Chukwuneke, Perez Ogayo, Oumaima Hourrane, Salma El Anigri, Lolwethu Ndolela, Thabiso Mangwana, Shafie Abdi Mohamed, Ayinde Hassan, Oluwabusayo Olufunke Awoyomi, Lama Alkhaled, Sana Al-Azzawi, Naome A. Etori, Millicent Ochieng, Clemencia Siro, Samuel Njoroge, Eric Muchiri, Wangari Kimotho, Lyse Naomi Wamba Momo, Daud Abolade, Simbiat Ajao, Iyanuoluwa Shode, Ricky Macharm, Ruqayya Nasir Iro, Saheed S. Abdullahi, Stephen E. Moore, Bernard Opoku, Zainab Akinjobi, Abeeb Afolabi, Nnaemeka Obiefuna, Onyekachi Raphael Ogbu, Sam Brian, Verrah Akinyi Otiende, Chinedu Emmanuel Mbonu, Sakayo Toadoum Sari, Yao Lu, and Pontus Stenetorp. 2024. Afrimte and africomet: Enhancing comet to embrace under-resourced african languages. Preprint, arXiv:2311.09828.

Ruiqi Wang, Jiyu Guo, Cuiyun Gao, Guodong Fan, Chun Yong Chong, and Xin Xia. 2025. Can llms replace human evaluators? an empirical study of llm-as-a-judge in software engineering. Preprint, arXiv:2502.06193.

Barack Wanjawa, Lilian Wanzare, Florence Indede, Owen McOnyango, Edward Ombui, and Lawrence Muchemi. 2023. Kencorpus: A kenyan language corpus of swahili, dholuo and luhya for natural language processing tasks. Journal for Language Technology and Computational Linguistics, 36(2):1–27.

Chris Wendler, Veniamin Veselovsky, Giovanni Monea, and Robert West. 2024. Do llamas work in English? on the latent language of multilingual transformers. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15366–15394, Bangkok, Thailand. Association for Computational Linguistics.

Guillaume Wenzek, Marie-Anne Lachaux, Alexis Conneau, Vishrav Chaudhary, Francisco Guzmán, Armand Joulin, and Edouard Grave. 2019. Ccnet: Extracting high quality monolingual datasets from web crawl data. Preprint, arXiv:1911.00359.

John Wieting, Taylor Berg-Kirkpatrick, Kevin Gimpel, and Graham Neubig. 2019. Beyond BLEU: Training neural machine translation with semantic similarity. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4344–4355, Florence, Italy. Association for Computational Linguistics.

BigScience Workshop, Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, et al. 2022. Bloom: A 176b-parameter open-access multilingual language model. arXiv preprint arXiv:2211.05100.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Wenhao Zhu, Hongyi Liu, Qingxiu Dong, Jingjing Xu, Shujian Huang, Lingpeng Kong, Jiajun Chen, and Lei Li. 2024. Multilingual machine translation with large language models: Empirical results and analysis. Preprint, arXiv:2304.04675.

Ahmet Üstün, Viraat Aryabumi, Zheng-Xin Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, Freddie Vargus, Phil Blunsom, Shayne Longpre, Niklas Muennighoff, Marzieh Fadaee, Julia Kreutzer, and Sara Hooker. 2024. Aya model: An instruction finetuned open-access multilingual language model. Preprint, arXiv:2402.07827.

## A Approche de comptage agrégé des articles

p15-01.png

Tableau 4 : Nombre total d'articles et ratios entre les langues à ressources élevées (HR) et les langues africaines (2020-2024). Le ratio montre la disparité de la visibilité de la recherche, des nombres plus élevés indiquant une plus grande inégalité de représentation. Terme de recherche : "multilingue" "X" "grands modèles de langage"

## B Métriques d'évaluation détaillées

Cette annexe fournit une comparaison d'évaluation ChrF++ plus détaillée par langue. Le tableau 5 compare notre modèle affiné par rapport à la ligne de base Llama-3.2-1B, Google Translate (GT) et les modèles de traduction de pointe (NLLB-Dist-600M et NLLB-1.3B) dans 31 langues africaines.

p16-01.png

Tableau 5 : Scores d'évaluation détaillés de ChrF++ dans 31 langues africaines. Le tableau compare le modèle de référence Llama-1B, notre modèle affiné (Le nôtre), Google Translate (GT) et deux tailles du modèle No Language Left Behind (NLLB-Dist-600M et NLLB-1.3B). Les tirets (–) indiquent les langues que nous n'avons pas supportées.

## C Résumés

Ten spyte daarvan dat Afrika-tale byna een derde van die wêreld se tale verteenwoordig, word hulle steeds krities onderbedien deur moderne NLP-tegnologieë, met 88 persent wat as erg onderverteenwoordig of heeltemal geïgnoreer word in rekenaarlinguistiek.

Ons bied die Afrika-tale Lab (All Lab), 'n omvattende navorsingsinisiatief wat hierdie tegnologiese gaping aanspreek deur sistematiese data-insameling, modelontwikkeling en empiriese analise.

Ons bydraes sluit in: (1) 'n kwaliteit-beheerde datainsamelingspyplyn, wat die grootste gevalideerde Afrika-multimodale spraak- en teksdatastel lewer wat strek oor 40 tale met 19 miljard tekstekens en 12,628 uur se belynde spraakdata; 2.

(2) uitgebreide eksperimentele validering wat toon dat selfs beskeie skaalmodelle, wanneer dit op geteikende taaldata ingestel is, aansienlike verbeterings oor onopgeleide basislyne behaal, gemiddeld +23.69 ChrF ++, +0.33 COMET en +15.34 BLEU punte oor 31 geëvalueerde tale;

en (3) 'n vergelykende analise teen Google Translate waarin 'n 1B-parametermodel die kommersiële stelsel in verskeie tale, insluitend Yoruba en Twi, ooreenstem of oortref, wat onthul dat dataskort, eerder as modelskaal, die primêre knelpunt vir NLP met lae hulpbronne vorm, en wat daarop dui dat sistematiese datastelontwikkeling buitensporige opbrengste vir tale met lae hulpbronne lewer.

Figure 4 : Traduction en Afrikaans

ምንም እንኳን አንድ ሦስተኛ የሚሆኑት የዓለም ቋንቋዎች ቢወክሉም ፣ የአፍሪካ ቋንቋዎች በዘመናዊ የኤን.

የአፍሪካ ቋንቋዎች ላብራቶሪ (ሁሉም ላብ) ፣ በስልታዊ የመረጃ አሰባሰብ ፣ በሞዴል ልማት እና በተግባራዊ ትንተና ይህንን የቴክኖሎጂ ክፍተት የሚፈታ አጠቃላይ የምርምር ተነሳሽነት እናቀርባለን ።

የእኛ አስተዋፅዖዎች የሚከተሉትን ያካትታሉ- (1) በጥራት ቁጥጥር የሚደረግ የመረጃ አሰባሰብ መስመር ፣ ትልቁን የተረጋገጠ የአፍሪካ ብዝሃ-ሞዳል ንግግርን እና የጽሑፍ የውሂብ ስብስብን በ 40 ቋንቋዎች በ 19 ቢሊዮን የጽሑፍ ምልክቶች እና በ 12,628 ሰዓታት የተስተካከለ የንግግር መረጃ ያሰራጫል ።

(2) ሰፊ የሙከራ ማረጋገጫ በተቀነባበረ ቋንቋ መረጃ ላይ በተቀነባበረ ቋንቋ ሲቀናበሩ መጠነኛ ሞዴሎች እንኳን በተሻሻሉ የባህርይ መለኪያዎች ላይ ከፍተኛ ማሻሻያዎችን እንደሚያገኙ ያሳያል, በአማካይ + 23.69 ChrF ++, + 0.33 COMET እና + 15.34 BLEU በ 31 ቋንቋዎች የተገመገሙ ቋንቋዎች;

እና (3) በ Google ላይ የተነጻጸረ ትንታኔ ትርጉም በዮሩባ እና በትዊ ጨምሮ በበርካታ ቋንቋዎች የንግድ ስርዓቱን የሚያሟላ ወይም የሚበልጥ ሲሆን ይህም የመረጃ እጥረት ከሞዴል ሚዛን ይልቅ የዝቅተኛ ሀብት ኤንፒኤል ዋና ችግር መሆኑን በመግለጽ እና ስልታዊ የውሂብ ስብስብ ልማት ለዝቅተኛ ሀብት ቋንቋዎች ያልተመጣጠነ ውጤት ያስገኛል ።

Figure 5: Traduction en amharique

Nangona imele phantse isinye kwisithathu seelwimi zehlabathi, iilwimi zesiNtu zisaxhatshazwa kakhulu zizixhobo zale mihla ze-NLP, kunye ne-88 pesenti echazwa njengezixhaphake kakhulu okanye ezingahoywanga kwaphela kwiilwimi zekhompyutha.

Sibonisa iLebhu yeeLwimi zaseAfrika (Zonke iiLabhu), inyathelo elibanzi lophando elijongana nesi sithuba sobuchwephesha ngokuqokelelwa kwedatha ngokucwangcisiweyo, uphuhliso lwemodeli, kunye nohlalutyo lobungqina.

Igalelo lethu libandakanya: (1) umbhobho wokuqokelela idatha elawulwa ngumgangatho, ovelisa eyona ntetho inkulu yase-Afrika yentetho yeendlela ezininzi kunye nedatha yokubhaliweyo eqala kwiilwimi ezingama-40 ezinamathelwano angama-19 ezigidi kunye neeyure ezili-12,628 zedatha yentetho ehambelanayo;

(2) ukuqinisekiswa okubanzi kokuvavanywa okubonisa ukuba nakwiimodeli ezinomgangatho othobekileyo, xa zilungiswe kakuhle kwidatha yolwimi ekujoliswe kuyo, zifezekisa ukuphuculwa okukhulu ngaphezulu kweziseko ezingafundiswanga, umyinge + 23.69 ChrF++, + 0.33 COMET, kunye + 15.34 amanqaku e-BLEU kwiilwimi ezingama-31 ezivavanyiweyo;

kunye (3) uhlalutyo oluthelekisayo ngokuchasene ne-Google Translate apho imodeli ye-1B-parameter ifaniswe okanye idlule kwinkqubo yorhwebo kwiilwimi ezininzi kubandakanya iYoruba kunye neTwi, ityhila ukuba ukunqongophala kwedatha, endaweni yesikali semodeli, yeyona nto iphambili kwi-NLP yezixhobo eziphantsi, kwaye iphakamisa ukuba uphuhliso lwedatha olucwangcisiweyo luneengxelo ezingalinganiyo kwiilwimi ezisezantsi.

Figure 6: Traduction en Xhosa

Licha ya kuwakilisha karibu theluthi moja ya lugha za ulimwengu, lugha za Kiafrika zinabaki bila kuhudumiwa na teknolojia za kisasa za NLP, na 88 zinawekwa kama zisizowakilishwa sana au kupuuzwa kabisa katika lugha za hesabu.

Tunawasilisha Maabara ya Lugha za Kiafrika (Maabara Yote), mpango kamili wa utafiti ambao unashughulikia pengo hili la kiteknolojia kupitia ukusanyaji wa data, ukuzaji wa modeli, na uchambuzi wa kisayansi.

Michango yetu ni pamoja na: (1) bomba la ukusanyaji wa data linalodhibitiwa na ubora, kutoa hotuba kubwa zaidi iliyohakikishwa ya Kiafrika na dataset ya maandishi inayozunguka lugha 40 na ishara za maandishi bilioni 19 na masaa 12,628 ya data ya hotuba iliyolingana;

(2) uthibitisho wa majaribio ya kina unaonyesha kuwa hata mifano ya kiwango cha chini, wakati imefungwa vizuri kwenye data ya lugha inayolengwa, inafikia maboresho makubwa juu ya msingi usio na mafunzo, wastani + 23.69 ChrF + + 0.33 COMET, na + 15.34 BLEU inaonyesha lugha 31 zilizopimwa;

na (3) uchambuzi wa kulinganisha dhidi ya Google Tafsiri ambayo 1B-kigezo mfano kuendana au kuzidi mfumo wa kibiashara katika lugha kadhaa ikiwa ni pamoja na Yoruba na Twi, akifafanua kuwa data uhaba, badala ya mfano wadogo, hufanya kikwazo kikuu kwa NLP chini rasilimali, na kupendekeza kwamba utaratibu wa maendeleo ya dataset mavuno kubwa anarudi kwa ajili ya lugha chini rasilimali.

Figure 7: Traduction en swahili

Kunyangwe ichimiririra chikamu chimwe muzvitatu chemitauro yepasirese, mitauro yeAfrica inoramba isina kunyatsochengetedzwa nehunyanzvi hweNLP hwazvino, iine 88 muzana inoratidzwa zvakanyanya kusarongeka kana kuregeredzwa zvachose mumitauro yekomputa.

Isu tinopa iyo African Languages Lab (All Lab), yakazara yekutsvagisa chirongwa chinotarisana neiyi tekinoroji gwanza kuburikidza nekuunganidzwa kwedata, kusimudzira modhi, uye kuongorora kwesimba.

Mipiro yedu inosanganisira: (1) yepamusoro-yakatarwa data yekuunganidza pombi, ichipa yakakura yakasimbiswa yeAfrica yakawanda-modhi kutaura uye zvinyorwa dhatabhesi inotora mitauro makumi mana ine 19 bhiriyoni zvinyorwa zviratidzo uye maawa gumi nemaviri e data rekutaura data;

(2) yakakura experimental validation ichiratidza kuti kunyange mwero-pamwero yokutevedzera, kana wakanyatsorongwa pamusoro zvakanangwa mutauro Data, vabudirire zvikuru kuvandudzika pamusoro untrained baselines, avhareji + 23.69 ChrF ++, + 0.33 COMET, uye + 15.34 BLEU pfungwa mhiri 31 dzinoongororwa mitauro;

uye (3) kuongorora kuenzanisa kunopesana neGoogle Dudziro umo 1B-paramende modhi yakaenzaniswa kana kupfuura iyo yekutengesa sisitimu mumitauro yakati wandei kusanganisira Yoruba neTwi, ichiratidza kuti kushomeka kwedata, panzvimbo pechimiro chesekondi, kunopa mukana wekutanga wekuburitsa mari yepasi-NLP, uye kuratidza kuti dhizaini dhizaini yekuvandudza inopa zvisingaenzaniswi kudzoka kune yakaderera-sosi mitauro.

Figure 8: Traduction en Shona

Na dia manakaiky ny ampahatelon'ny fiteny manerantany aza ny fiteny Afrikana, dia mbola tsy voatsinjovin'ny teknolojia NLP maoderina izy ireo, izay 88 isan-jato no sokajiana ho tena tsy voaresaka na tsy noraharahiana tanteraka tamin'ny fiteny kajy.

Manolotra ny African Languages Lab (Lab) izahay, fandraisana andraikitra fikarohana feno izay miresaka ity hantsana ara-teknolojia ity amin'ny alàlan'ny fanangonana angon-drakitra, ny fampandrosoana modely ary ny fanadihadiana momba ny fitiliana.

Ny fandraisana anjara ataonay dia ahitana: (1) fantsona fanangonana tahiry mifehy kalitao, manome ny angon-drakitra afrikanina maro karazana sy lahatsoratra maro izay maharitra amin'ny fiteny 40 miaraka amin'ny famantarana an-tsoratra 19 miliara sy 12,628 ora amin'ny angon-drakitra mifanaraka amin'izany;

(2) fanandramana fanandramana goavana manaporofo fa na dia ny modely maotina aza, rehefa mifanaraka tsara amin'ny angon-drakitra voafaritra, dia mahatratra fanatsarana goavana amin'ny tsy fahampian-tsakafo, averina + 23.69 ChrF ++, + 0.33 COMET, ary + 15.34 BLEU manondro ny 31 amin'ny fiteny valo;

ary (3) fampitahana ny fandikana teny amin'ny Google izay ahitana ny maodely 1B-parametre mifanaraka na mihoatra ny rafitra ara-barotra amin'ny fiteny maro, anisan'izany ny Yoruba sy ny Twi, izay mampiseho fa ny tsy fahampian'ny angon-drakitra, fa tsy ny ambaratongan'ny maodely, no tena fototry ny olana ho an'ny NLP ambany loharano, ary manolo-kevitra fa ny fampandrosoana ny angon-drakitra miverimberina dia miteraka fiverenana tsy mifandanja ho an'ny fiteny ambany loharano.

Figure 9 : Traduction en malgache

N'agbanyeghị na ọ na-anọchite ihe fọrọ nke nta ka ọ bụrụ otu ụzọ n'ụzọ atọ nke asụsụ ụwa, asụsụ ndị Africa ka na-enweghị nkwado teknụzụ NLP nke oge a, na 88 percent nkewa dị ka ndị na-anọchite anya ma ọ bụ na-eleghara anya kpamkpam na asụsụ kọmputa.

Anyị na-ewetara Lab Lab (All Lab), atụmatụ nyocha zuru oke nke na-edozi ọdịiche nkà na ụzụ a site na nchịkọta data, mmepe ihe nlereanya, na nyocha nyocha. Onyinye anyị gụnyere: (1) pipeline nchịkọta data naachịkwa nke ọma, na-enye nkwupụta okwu na ederede ederede nke Africa kachasị ukwuu na ederede ederede 40 na ijeri ederede ederede 19 na oge 12,628 nke data okwu jikọtara;

(2) nkwado nnwale sara mbara nke na-egosi na ọbụna ụdị ndị dị ala, mgbe a na-ege ntị nke ọma na data asụsụ ezubere iche, na-enweta ọganihu dị ukwuu karịa ntọala ndị na-enweghị ọzụzụ, nkezi +23.69 ChrF +, +0.33 COMET, na +15.34 BLEU isi gafee asụsụ 31 a nyochara; na (3) nyocha ntụnyere megide Google Translate nke ụdị 1B-parameter dabara ma ọ bụ karịa usoro azụmahịa n'ọtụtụ asụsụ gụnyere Yoruba na Twi, na-ekpughe na ụkọ data, kama ịbụ ọnụ ọgụgụ nlereanya, bụ isi ihe na-akpata NLP dị ala, ma na-atụ aro na mmepe dataset na-eweta nloghachi na-enweghị atụ maka asụsụ ndị dị ala.

Figure 10: Traduction en igbo

Duk da wakiltar kusan kashi aya bisa uku na harsunan duniya, harsunan Afirka sun kasance masu matukar damuwa da fasahar NLP ta zamani, tare da kashi 88 cikin ari da aka ƙayyade a matsayin masu tsananin rauni ko kuma ba a kula da su gaba aya a cikin ilimin harshe na lissafi.

Muna gabatar da Labaran Harsunan Afirka (All Lab), cikakken shirin bincike wanda ke magance wannan gibin fasaha ta hanyar tattara bayanai na yau da kullun, haaka samfur, da kuma bincike mai zurfi.

Gudummawarmu sun haa da: (1) bututun tattara bayanai mai sarrafa inganci, wanda ke samar da mafi girman ingantaccen magana da rubutu na Afirka da yare 40 tare da alamomin rubutu biliyan 19 da awanni 12,628 na bayanan magana masu daidaitawa;

(2) cikakken ingantaccen gwaji wanda ke nuna cewa ko da ƙananan samfura, idan aka gyara su akan bayanan harshe da aka yi niyya, suna samun ci gaba mai yawa akan tushen da ba a horar da su ba, matsakaicin maki +23.69 ChrF++, +0.33 COMET, da +15.34 BLEU a cikin harsuna 31 da aka kimanta;

da (3) wani bincike na kwatanta da Google Translate wanda a cikinsa 1B-siga model ya dace ko ya zarce tsarin kasuwanci a cikin harsuna da yawa ciki har da Yarbanci da Twi, yana nuna cewa ƙarancin bayanai, maimakon ma'auni na ƙira, ya zama babban abin toshewa don ƙarancin albarkatu NLP, kuma yana ba da shawarar cewa haakar bayanan tsarin yana haifar da dawowar da ba ta dace ba ga harsunan ƙarancin albarkatu.

Figure 11 : Traduction en haoussa

p18-patch01.png

Figure 12: Traduction en arabe

In kasta oo ay matalayaan ku dhowaad saddex-meelood meel ka mid ah luqadaha adduunka, haddana luqadaha Afrika waxay weli yihiin kuwo aan si dhab ah loo adeegsan teknoolojiyadda casriga ah ee NLP, iyada oo 88 boqolkiiba lagu tilmaamay inay yihiin kuwo si aad ah looga maarmay ama gebi ahaanba loo iska indho-tiray luqadaha xisaabta.

Waxaan soo bandhigeynaa Luqadaha Afrika Lab (Dhammaan Lab), oo ah hindise cilmi baaris oo dhameystiran oo wax ka qabanaya farqiga farsamo ee ku yimid xogta nidaamsan, horumarinta moodalka, iyo falanqaynta wax ku oolka ah.

Waxqabadkayagu waxaa ka mid ah: (1) dhuun xog ururin tayo leh oo la xakameeyay, oo soo saaraysa hadalka ugu badan ee la xaqiijiyay ee Afrikaanka ah ee qaabab badan leh iyo xogta qoraalka oo ku baahsan 40 luqadood oo leh astaamaha qoraalka 19 bilyan iyo 12,628 saacadood oo xogta hadalka isku toosan;

(2) ansaxinta tijaabo ballaaran oo muujinaya in xitaa moodooyinka yaryar, marka si wanaagsan loo habeeyo xogta luqadda la beegsaday, ay gaaraan horumarin la taaban karo oo ku saabsan xariiqyada aan la tababbarin, celcelis ahaan + 23.69 ChrF ++, + 0.33 COMET, iyo + 15.34 BLEU dhibcood oo dhan 31 luqadood oo la qiimeeyay;

iyo (3) falanqayn isbarbar dhig ah oo ka dhan ah Google Translate oo ah qaabka 1B-ga oo la jaanqaaday ama ka sarreeyay nidaamka ganacsiga ee luqado dhowr ah oo ay ka mid yihiin Yoruba iyo Twi, iyagoo muujinaya in xogta yaraanta, halkii ay ka ahaan lahayd cabbirka moodalka, ay ka dhigan tahay godadka hoose ee NLP, waxayna soo jeedinayaan in horumarinta xogta nidaamsan ay soo saarto soo celinta aan habboonayn ee luqadaha hoose ee kheyraadka yar.

Figure 13: Traduction en somali
