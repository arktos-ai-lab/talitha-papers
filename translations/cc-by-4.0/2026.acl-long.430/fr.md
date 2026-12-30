> Machine translation (fr) of "Automatic Correction of Writing Anomalies in Hausa Texts" by Ahmad Mustapha Wali, Sergiu Nisioi, https://aclanthology.org/2026.acl-long.430/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Correction automatique des anomalies d'écriture dans les textes en haoussa

Ahmad Mustapha Wali, Sergiu Nisioi

**Affiliations**  
Ahmad Mustapha Wali and Sergiu Nisioi∗  
Human Language Technologies Research Center  
Faculty of Mathematics and Computer Science  
University of Bucharest  
  


## Résumé

Les textes en haoussa sont souvent caractérisés par des anomalies d'écriture telles que des substitutions de caractères incorrectes et des erreurs d'espacement, qui entravent parfois les applications de traitement du langage naturel (TAL). Cet article présente une approche pour corriger automatiquement les anomalies par ajustement fin des modèles basés sur des transformateurs. En utilisant un corpus rassemblé à partir de plusieurs sources publiques, nous créons un jeu de données parallèle à grande échelle de plus de 400 000 paires de phrases en haoussa bruitées-nettoyées en introduisant du bruit généré synthétiquement pour imiter des erreurs d'écriture réalistes. De plus, nous ajustons finement plusieurs modèles multilingues et pour langues africaines, y compris M2M100, AfriTeVA, NCAIR1/N-ATLaS, UBC-NLP/cheetah-base, et d'autres variantes de BART et T5 pour cette tâche de correction. Nos résultats expérimentaux démontrent que des modèles tels que M2M100 obtiennent des résultats à l'état de l'art malgré leur taille plus petite et leur pré-entraînement distinct, et que la correction des erreurs peut avoir un impact significatif sur l'amélioration des tâches en aval telles que la classification de textes, la traduction automatique, les systèmes de questions-réponses, et les invites données aux LLM en général. Cette recherche fournit une méthodologie, un ensemble de données accessible au public et une comparaison de modèles pour améliorer la qualité du texte haoussa, faisant ainsi progresser les capacités de TALN pour la langue et offrant des idées transférables pour d'autres langues à faibles ressources.

## 1 Introduction

Le haoussa (ha, ISO 639-1) appartient à la branche tchadique de la famille de langues afro-asiatiques et est largement parlé en Afrique de l'Ouest. La langue a des racines historiques profondes et est liée à d'autres grandes langues afro-asiatiques (des familles sémitique, couchitique et berbère) qui s'étendent sur des régions d'Afrique et d'Asie de l'Ouest (Newman, 2000). En tant que langue régionale majeure, le haoussa compte une large base de locuteurs d'environ 80 millions de personnes, principalement résidant en Afrique de l'Ouest (Eberhard et al., 2023). La majorité des locuteurs haoussa au Nigeria et au Niger sont des utilisateurs de langue maternelle (Eberhard et al., 2023). Au-delà de ces zones, le haoussa fonctionne comme une lingua franca dans les régions où il n'est pas la langue native (Eberhard et al., 2023; Blench, 2012), étant une langue clé pour la communication intergroupes et l'intégration régionale à travers la Middle Belt du Nigeria, le nord du Ghana et la République du Bénin.

L'utilisation accrue de la langue haoussa dans la communication numérique, en particulier sur les médias sociaux, a soulevé de nouvelles préoccupations concernant les variations orthographiques et l'utilisation des langues informelles (Zakari et al., 2021). La prévalence des erreurs d'écriture dans les textes disponibles numériquement exacerbe encore le manque de données de haute qualité pour le TAL du haoussa. Ces irrégularités peuvent être caractérisées comme des substitutions de caractères, où certains caractères haoussa (ɓ, ɗ, ƙ et ƴ) sont remplacés par des consonnes de l'anglais standard, ou des problèmes d'espacement, qui impliquent à la fois la suppression et l'ajout d'espaces entre les mots. Bien que ces anomalies d'écriture soient facilement désambiguïsées par les humains, elles posent des défis significatifs aux modèles de TAL.

Par exemple, la phrase “abincin ba shi da daɗi” (Angl. la nourriture n’est pas délicieuse) est communément écrite comme “abincin bashi da daɗi,” (Angl. la nourriture achetée à crédit est délicieuse) un changement de sémantique qui affecte complètement le sens de la phrase. Les inversions de caractères, telles que « Wannan ƴa ta ce » (Ang. c'est ma fille) devenant « Wannan ya ta ce » (Ang. c'est ma sœur aînée), introduisent de la confusion et du bruit dans les données. Bien que l'architecture du modèle et les méthodes d'entraînement soient importantes, les performances des systèmes de TAL dépendent également de la qualité des données d'entraînement (Hedderich et al., 2021). Ce facteur est particulièrement pertinent pour les langues peu dotées comme le haoussa, où la disponibilité des données est limitée.

Notre travail comble plusieurs lacunes pour le TAL en haoussa, d'abord en construisant un grand jeu de données synthétiques d'anomalies d'écriture à partir d'un petit échantillon de données de média social, ensuite en construisant le premier ensemble d'outils pour corriger les anomalies d'écriture dans les textes en haoussa basés sur des architectures de transformeur (Hedderich et al., 2021; Shode et al., 2023), et enfin en évaluant l'impact de la correction de telles erreurs dans les tâches en aval. Pour résumer nos contributions, nous fournissons:

Une analyse et une catégorisation des anomalies d'écriture communes qui prévalent dans les textes haoussa numériques.

Un nouveau jeu de données comprenant plus de 400 000 échantillons, construit en générant synthétiquement du bruit, imitant les erreurs d'écriture courantes en haoussa, créant ainsi des paires parallèles bruitées-nettoyées adaptées aux tâches de correction de texte et à la recherche plus large en TAL haoussa.

Nous entraînons et évaluons plusieurs modèles basés sur Transformer pour la détection et la correction automatiques de ces anomalies d'écriture haoussa identifiées.

Nous présentons une évaluation quantitative des améliorations de la qualité du texte réalisées par nos modèles de correction, mesurées à l'aide de métriques d'évaluation textuelle standard et évaluées par leur impact sur les tâches en aval.

## 2 Travaux connexes

## Défis dans le traitement des langues peu dotées

La rareté des données est un défi majeur dans le TALN à faibles ressources, et les langues à faibles ressources ont un désavantage distinct car elles manquent généralement du texte numérisé, des corpus annotés et des données parallèles requises pour la traduction automatique (Lusito et al., 2023). Ce manque de données d'entraînement réduit directement la capacité d'un modèle de TAL à apprendre les motifs linguistiques et à généraliser efficacement, ce qui diminue les performances globales (Hedderich et al., 2021; Haddow et al., 2022). En outre, la réduction des taux de littératie numérique, ainsi que les fortes traditions orales associées à certaines langues à faibles ressources, limitent davantage la génération de corpus et la représentativité de ces données (Joshi et al., 2020; Adelani et al., 2025a).

De nombreuses langues à faibles ressources ont une morphologie complexe et des systèmes de lexiques complexes, ce qui pose d’autres défis (Wiemerslage et al., 2022; Oncevay et al., 2022). En particulier, le haoussa est une langue agglutinante, ce qui crée des défis moins courants dans les contextes très dotés tels que l'anglais ou les langues romanes (Nirenburg, 2009; Uwaezuoke et Anachunam, 2023).

Par ailleurs, les langues peu dotées disposent de peu d'outils et de ressources accessibles, contrairement aux langues bien dotées, qui bénéficient d'écosystèmes étendus de modèles de langage pré-entraînés, de bibliothèques complètes de TAL et d'une infrastructure facilement accessible, y compris des claviers standard et des techniques de codage. Dans les langues à faibles ressources, les chercheurs doivent souvent allouer du temps et des fonds judicieusement pour établir des outils et des ressources à partir de zéro (Joshi et al., 2020).

Les variations orthographiques et l'utilisation de la langue informelle, surtout dans les textes numériques issus de milieux peu dotés (Nekoto et al., 2020), exacerbent encore ces problèmes. Par conséquent, ces divers défis ont un impact direct sur l'efficacité des tâches de TALN pour les langues à faibles ressources. Pour la traduction automatique, par exemple, l’absence de corpus parallèles entraîne une qualité de traduction inférieure par rapport aux paires de langues riches en ressources (Imankulova et al., 2019). De même, le manque de données annotées et la complexité de la langue naturelle restreignent les opérations telles que l'étiquetage morpho-syntaxique, l'analyse syntaxique et la reconnaissance d'entités nommées, diminuant la précision et la robustesse (Imankulova et al., 2019; Karakanta et al., 2017).

## Traitement du langage naturel haoussa : statut et défis spécifiques

Les outils de TAL pour le haoussa ont récemment connu une croissance considérable (Bashir et al., 2017; Abubakar et al., 2019; Akinfaderin, 2020; Rakhmanov et Schlippe, 2022; Parida et al., 2023; Ahmad et al., 2024; Alabi et al., 2025; Sani et al., 2025; Uemura et al., 2026) en partie grâce à la récente série d'ateliers AfricaNLP (Lignos et al., 2025; Chimoto et al., 2026) et aux efforts soutenus de la communauté Masakhane (Adelani et al., 2021; Dione et al., 2023; Muhammad et al., 2025). Malgré la croissance récente des ressources, des défis subsistent. Le système morphologique du haoussa pose des problèmes de calcul spécifiques en combinant des processus concaténatifs et non concaténatifs (Crysmann, 2016). Cette complexité est notable dans son système verbal, où la dérivation à partir d'une seule racine peut créer plusieurs formes qui nécessitent des méthodes analytiques morphologiques robustes. Par exemple, le mot racine "karya" (casser) a plusieurs formes, y compris karyawa (en train de casser), karye (cassé), kakkarye (cassé plusieurs fois), kari (casser sous forme de nom), karyayye (un objet cassé(m)) et ainsi de suite. L'interaction du ton et du sens en haoussa ajoute encore un autre niveau de complexité que les systèmes TAL existants sont parfois incapables de comprendre (Crysmann, 2016; Zakari et al., 2021), comme la façon dont le mot "baba" peut signifier père, mère ou ami selon l'intonation utilisée.

p03-01.png

Figure 1 : Les caractéristiques de notre jeu de données sont calibrées de sorte que la distribution de la distance de Levenshtein normalisée ressemble à celle du jeu de données naturellement bruité Twitter. Ce processus aboutit à un corpus parallèle de paires de phrases bruitées à propres. Distribution de la distance de Levenshtein normalisée entre le jeu de données Twitter et le jeu de données bruité synthétiquement calibré avec les paramètres du Tableau 2.

Les modèles basés sur les transformateurs ont ouvert de nouvelles voies pour le TAL en haoussa, avec des expériences utilisant des modèles africains multilingues (Belay et al., 2025) démontrant des applications potentielles en reconnaissance d'entités nommées et en analyse de sentiments, entre autres (Muhammad et al., 2022; Shode et al., 2023; Rakhmanov et Schlippe, 2022). Cependant, en raison d'une représentation inadéquate dans les données de pré-entraînement, leurs performances en haoussa sont systématiquement inférieures à celles des langues bien dotées (Zakari et al., 2021). Les limitations des ressources informatiques et le manque de données d'entraînement de haute qualité (Salahudeen et al., 2023) exacerbent les défis de l'ajustement fin de ces modèles.

Ces difficultés techniques sont aggravées par des contraintes infrastructurelles et institutionnelles plus larges. Alors que de nombreuses institutions nigérianes et nigériennes dispensent des cours d'informatique et de linguistique, l'enseignement spécialisé dans le traitement informatique de la langue haoussa est encore rare (Zakari et al., 2021). Certains de ces problèmes commencent à être abordés par des projets coopératifs multinationaux récents menés par la communauté. HausaNLP (Emezue et al., 2023; Ahmad et al., 2025; Hussen et al., 2025) fournit une plateforme pour coordonner la recherche, développer des modèles et des jeux de données, et partager des ressources entre les institutions axées sur le haoussa et d'autres langues africaines.

## 3 Collecte de données et préparation

La base de notre travail est un grand corpus haoussa agrégé à partir de multiples jeux de données accessibles au public. Les ensembles de données spécifiques incorporés comprennent Hausa Wikipedia (une exploration des données existantes), Wikimedia Hausa, et une collection d'autres textes haoussa divers. De plus, plusieurs textes de différents genres du projet MultiplEYE (Kasperė et al., 2026; Nisioi et al., 2026) ont été traduits en haoussa en suivant les directives officielles du projet (Hollenstein et al., 2026). Ces textes sont inclus en tant que données supplémentaires hors domaine (OOD), car ils n'ont pas été précédemment publiés en ligne et peuvent être utilisés pour une comparaison équitable des modèles. Les textes sont multi-genres, et couvrent deux textes argumentatifs du Programme international pour le suivi des acquis des élèves (PISA), deux textes institutionnels (Déclaration des droits de l'homme et un texte de la Commission européenne), sept textes littéraires, et deux textes de vulgarisation scientifique. Au total, nous incluons 10 000 mots de textes traduits en haoussa de haute qualité.

Après avoir fusionné ces sources, le texte est nettoyé en supprimant les artefacts numériques courants tels que les hashtags, les marqueurs d'espaces insécables (« NBSP ») et les schémas de citation. Le texte fusionné et nettoyé a ensuite été segmenté en phrases. Ce processus a donné plus de 400 000 phrases propres en haoussa, réparties comme suit: Wikipédia en haoussa (160k), Wikimedia Hausa (214k), Autres textes (29k). Les ensembles de validation et d'entraînement contiennent chacun 5000 phrases.

Parce qu'il n'y a pas de données facilement disponibles annotées avec des erreurs pour le haoussa, nous sommes confrontés à un problème de la poule et de l'œuf. Ainsi, la majorité des erreurs de haoussa ne se trouvent pas dans des sources quasi officielles telles que notre jeu de données, mais dans des textes plus informels publiés sur les réseaux sociaux.

Nous utilisons le jeu de données NaijaSenti d'environ 10 000 tweets haoussa (Muhammad et al., 2022, 2023), qui contiennent généralement les types de problèmes que nous cherchons à résoudre. Les potentielles fautes d'orthographe sont d'abord identifiées à l'aide d'une approche basée sur un lexique : les tokens absents d'une liste de mots standardisés en haoussa sont signalés comme hors vocabulaire (OOV). Pour chaque token OOV, nous calculons sa similarité avec les éléments du vocabulaire à l'aide d'une distance de Levenshtein normalisée. Les tokens de plus de deux caractères sont regroupés dans des compartiments basés sur la longueur [len(x) −1, len(x) + 1], et dans chaque compartiment, les distances de Levenshtein normalisées sont calculées pour toutes les paires de mots. En utilisant DBSCAN (eps=0.4, min_samples=2) avec la matrice de distance précalculée, les clusters de fautes d'orthographe similaires sont identifiés tout en ignorant les singletons (bruit). À partir de ces résultats, nous recueillons des distributions de distances d'édition normalisées et de tailles de clusters, qui sont visualisées sous forme d'histogrammes pour les deux ensembles de données (voir la figure 1). Nous dérivons une distribution des types d'erreurs, distinguant entre les substitutions de caractères, les insertions, les suppressions et les erreurs d'espacement. Les types de bruit introduits incluent : la substitution incorrecte de caractères en remplaçant les lettres crochues spécifiques au haoussa (ɓ, ɗ, ƙ, ƴ et leurs équivalents majuscules) par leurs équivalents de l'alphabet anglais simple (b, d, k, y). Erreurs d'espacement aléatoires et erreurs de suppression d'espace, p. ex., fusion de mots adjacents en supprimant l'espace intermédiaire. La suppression aléatoire de caractères, la duplication aléatoire de caractères, la substitution aléatoire de certains caractères par d'autres caractères. Suppression et insertion de morceaux, opérant sur des morceaux de 2 caractères à partir de mots. Ces changements sont irréversibles avec un système basé sur des règles. Les probabilités de ces opérations sont d'abord sélectionnées aléatoirement, avant d'être ensuite visualisées par rapport aux distances normalisées de l'ensemble de données Twitter. Le processus est répété jusqu'à ce que les distances normalisées de l'ensemble de données synthétiques correspondent à celles de l'ensemble de données Twitter. Pour évaluer la fiabilité du bruit généré synthétiquement, un locuteur natif inspecte manuellement le contenu généré dans différents genres de textes de manière superficielle et non exhaustive. Les probabilités dérivées de ces erreurs sont présentées dans le tableau 1 et sont utilisées pour générer des altérations synthétiques de l'ensemble de données original afin de refléter des anomalies de type humain. De plus, nous comparons la distribution des erreurs d’écriture dans l’ensemble de données synthétiques en utilisant la distance de Jensen–Shannon (JS) entre deux distributions discrètes T (twitter) et O (originals), définies comme

p04-02.png

où M = ½(T + O) et D<sub>KL</sub> désigne la divergence de Kullback–Leibler. La distance JS calculée de 0,14 indique une bonne correspondance entre les distributions de distance empiriques et synthétiques.

p04-01.png

Tableau 1: Configuration du bruit au niveau des caractères.

## 4 Modèles de Correction Automatique

La tâche de correction automatique consiste à traduire des phrases haoussa bruitées (séquence d'entrée) dans leur forme standard corrigée (séquence cible). Nous étudions une variété de modèles transformeurs multilingues et africains en les ajustant finement sur le jeu de données haoussa bruitées-nettoyées parallèles synthétiquement générées. Nous adoptons les modèles pré-entraînés suivants qui ont été exposés au haoussa.

M2M100 (Fan et al., 2020) est un modèle seq2seq massivement multilingue, nous utilisons la version avec 418M de paramètres. Ces modèles sont conçus pour des traductions multilingues plusieurs à plusieurs et peuvent être adaptés à des tâches de correction monolingues.

AfriTeVA : nous utilisons les versions "base", "small" et "large" d'AfriTeVA (Jude Ogundepo et al., 2022), un modèle seq2seq préentraîné sur un ensemble diversifié de langues africaines, y compris le haoussa;

mT5 (Xue et al., 2021) est un transformeur T5 multilingue incluant le haoussa parmi ses 101 langues de pré-entraînement.

AfriMBART (Adelani et al., 2022) un modèle BART multilingue (Tang et al., 2020) entraîné pour la traduction automatique de 16 langues africaines

UBC-NLP/cheetah-base (Adebara et al., 2024) un modèle de langage T5 massivement multilingue pour 517 langues africaines et variétés linguistiques.

NCAIR1/N-ATLaS (Technologies et al., 2025) est un modèle de langage multilingue affiné basé sur Llama-3 8B conçu pour prendre en charge les langues africaines, y compris le haoussa, l'igbo et le yoruba, ainsi que l'anglais.

p05-01.png

Tableau 2 : Performance de divers modèles transformeurs sur l'ensemble de test de correction de texte en haoussa. Les modèles les plus performants sont mis en évidence en gris. Plus les valeurs sont basses pour le WER et le CER, mieux c'est ; plus elles sont élevées pour les autres, mieux c'est. Le M2M100 adapté à la tâche de normalisation de texte obtient de bons résultats, meilleurs que les modèles adaptés de manière multilingue aux langues africaines. Le seul modèle qui est marginalement meilleur est un modèle de 8B réglé finement. GPT-5.1 sous-performe pour la normalisation de texte en haoussa et est comparable à la référence consistant à ne faire aucune transformation des données (première ligne).

Ces modèles sont affinés en utilisant les phrases bruitées en haoussa comme entrée et les phrases correspondantes propres comme sortie cible. Le modèle N-ATLaS est finement ajusté pendant deux époques en utilisant le framework Axolotl (Axolotl maintainers and contributors, 2023) et une instruction de base copiée mot à mot dans l'annexe D. De plus, nous utilisons trois autres références : 1. une référence de copie qui copie simplement les textes bruités sans opération; 2. un modèle séquence-à-séquence basé sur LSTM; et 3. GPT-5.1 a été interrogé trois fois (voir Annexe C) avec les paramètres par défaut, les scores moyens sont rapportés ±0.001. Les détails sur les hyperparamètres pour tous les autres modèles sont disponibles dans l'annexe A et dans le code publié.

## 4.1 Métriques d'évaluation automatique

Le taux d'erreur de caractères (CER) (Wigington et al., 2017; James et al., 2024) mesure le nombre minimal d'opérations de modification (insertions, suppressions, substitutions) nécessaires pour transformer la sortie prédite en texte de référence, divisé par la longueur du texte de référence. Le taux d'erreur de mots (WER) calcule le nombre de modifications au niveau des mots nécessaires pour transformer la phrase corrigée en phrase de référence, divisé par le nombre de mots dans la phrase de référence. La mesure est utile lorsque les erreurs affectent principalement les limites des mots ou le choix des mots (NithyaKalyani et Jothilakshmi, 2019). BLEU de SacreBleu (Post, 2018) mesure le chevauchement de précision des n-grammes entre le texte généré et la référence. METEOR - Metric for Evaluation of Translation with Explicit ORdering évalue les traductions en alignant les unigrammes entre l'hypothèse et la référence, en calculant un score basé sur la précision, le rappel et une pénalité de fragmentation. Token F1-Score calcule le score en fonction du chevauchement des tokens entre les phrases prédites et de référence. Il fournit une mesure équilibrée de la précision et du rappel au niveau des tokens.

## 5 Résultats

La performance du modèle est présentée dans le tableau 2, pour BLEU, METEOR et F1, des scores plus élevés sont meilleurs, tandis que pour WER et CER, des scores plus faibles indiquent une meilleure performance. Les résultats démontrent que la correction du texte haoussa est une tâche réalisable, le modèle M2M100 (418M) obtenant les meilleurs scores dans toutes les métriques, rétablissant de manière significative la qualité originale du texte bruité.

De manière surprenante, M2M100 surpasse des modèles tels que AfriTeVA, UBC-NLP/cheetah-base et d'autres modèles exposés aux langues africaines. Le modèle est à égalité avec un modèle beaucoup plus grand et plus puissant basé sur LLaMa 3 8B qui a été ajusté par instructions sur plus de 400 millions de tokens de données d'instructions multilingues pour les langues africaines – NCAIR1/N-ATLaS. Ce dernier obtient les meilleures notes globales (±0.001 lors de plusieurs exécutions), cependant, étant donné les besoins en calcul beaucoup plus importants de ce modèle, nous considérons que le modèle le plus performant est le plus petit et plus efficace M2M100.

p06-01.png

Tableau 3 : Résultats d'évaluation de la correction du bruit en haoussa pour les données hors domaine. Les valeurs sont globalement plus petites que celles des données du domaine du Tableau 2, cependant la hiérarchie des modèles est préservée - M2M étant le modèle le plus performant suivi de Cheetah.

Nos expériences indiquent que la stratégie de pré-entraînement et l'architecture sont importantes. AfriTeVA est une architecture générique de type T5 pré-entraînée sur 10 langues africaines dont trois langues dominent le corpus : swahili, tigrinya et haoussa, des langues qui appartiennent à différentes familles linguistiques : bantoue, couchitique, tchadienne. Cheetah est également un modèle de type T5, tandis que M2M100 est un modèle encodeur–décodeur préentraîné sur une tâche beaucoup plus similaire à la nôtre : traductions plusieurs à plusieurs dans 100 langues, dont 18 langues africaines.

De plus, il existe également la possibilité de contamination des données. Le M2M100 est pré-entraîné sur des données qui ne sont pas publiques, dont la majorité, selon Fan et al. (2020), provient de Common Crawl et de traductions synthétiques. L'entraînement de AfriTeVA est le corpus AfriBERTa (Ogueji et al., 2021) qui est également basé sur Common Crawl avec un accent plus marqué sur la qualité. Pour tester l'hypothèse de contamination des données, toutes nos évaluations excluent les chevauchements approximatifs MinHashLSH (Zhu et al., 2024) entre AfriBERTa et notre ensemble de test. Nous n'avons pu trouver que 56 de ces chevauchements à un seuil de coefficient de Jaccard de 0,5 et leur impact se traduit par des changements inférieurs à 0,001 dans les métriques finales. De plus, nous évaluons les modèles exclusivement sur le jeu de données OOD privé (voir le tableau 3), ce qui révèle une hiérarchie de performance identique parmi les modèles, bien qu'avec des scores globaux inférieurs.

Sans surprise, les modèles ne bénéficiant pas d'un pré-entraînement explicite en haoussa, tels que mT5 et mBART, ont des performances inférieures à celles de tous les modèles pré-entraînés sur le haoussa et les langues africaines, avec des scores similaires à ceux de GPT-5.1 et proches de la référence Copy.

## 5.1 Évaluation humaine

Nous effectuons une évaluation humaine des prédictions du meilleur modèle à l'aide d'un ensemble de 500 échantillons choisis au hasard. Un locuteur natif de haoussa est invité à fournir des évaluations binaires de l'exactitude des textes corrigés automatiquement. L'évaluation révèle que 358 prédictions (71,6 %) sont correctes selon la référence. Parmi ces prédictions correctes, 57 échantillons (12,5 %) contiennent au moins une instance où les caractères haoussa crochetés (ɓ, ɗ, ƙ, ƴ) sont échangés avec leurs homologues ressemblant à des caractères latins. De plus, 135 échantillons (27 %) sont étiquetés comme étant incorrects. Cette étiquette incorrecte comprend les cas où la sortie du modèle ne correspondait pas exactement mot pour mot à la référence, mais où la signification fondamentale restait largement intacte. Seule une petite fraction de 7 phrases (1,4 %) sur les 500 au total a été jugée comme ayant des prédictions pires que l'entrée originale.

Une comparaison manuelle entre les modèles M2M et le modèle N-ATLaS révèle une très forte égalité, par conséquent, l'évaluation humaine s'est davantage concentrée sur AfriTeVA. Ces modèles, en raison de leur tâche de pré-entraînement, tendent à reconstruire les erreurs avec des paraphrases et des mots différents de la référence. Par exemple, le modèle prédit "... wasannin gudun mita 100" (compétitions de course à pied de 100m) au lieu du vrai "... tseren gudun mita 100" (course de 100m). Sémantiquement, les phrases peuvent être similaires, mais ce comportement est une source d'erreurs en aval.

L'annexe B contient plusieurs exemples de textes prédits à partir du modèle le plus performant. Le modèle tend à préserver la cohérence globale de la phrase. Ainsi, les fautes de frappe ou d'orthographe qui n'affectent pas la cohérence (c.-à-d., un changement de temps / personne), mais qui altèrent le sens original ne sont pas modifiées. De plus, comme le modèle de base est multilingue, nous observons plusieurs cas où les entités nommées sont contaminées par d'autres langues — celles-ci ne sont pas corrigées ou transcrites en utilisant les normes pour le haoussa (par exemple, Pridnestrovie), mais en utilisant des orthographes alternatives qui sont valides dans d'autres langues (par exemple, Pridnistria).

## 6 Impact sur les tâches en aval

Pour évaluer l'impact pratique de la correction de texte, nous menons des évaluations en aval sur plusieurs tâches : détection de genre de texte, traduction automatique et réponse aux invites LLM. Ces évaluations sont conçues pour identifier dans quelle mesure les données bruitées dégradent les performances des tâches par rapport aux données originales, et pour déterminer si la correction automatique peut retrouver les niveaux de performance originaux.

## 6.1 Détection de genre

Pour cette tâche, nous utilisons les 750 morceaux existants de l'ensemble de données hors domaine MultiplEYE, traduits et édités en haoussa par un traducteur professionnel.

p07-01.png

Figure 2 : Distribution des genres dans les données.

Les données contiennent deux textes argumentatifs du Programme international pour le suivi des acquis des élèves (PISA), un texte de Wikipédia, une partie de la Déclaration universelle des droits de l'homme, un texte de la Commission européenne, sept textes littéraires et deux textes de vulgarisation scientifique. La classe majoritaire se compose du genre littéraire, comme le montre la figure 2, et nous procédons à une répartition aléatoire stratifiée pour l'évaluation du modèle.

Nous entraînons un classifieur de détection de genre au niveau de la phrase basé sur le modèle AfriBERTa-base (Ogueji et al., 2021) et évaluons le modèle à l'aide d'une validation croisée stratifiée à 5 plis. Les résultats de l'évaluation comparative entre les classificateurs entraînés sur des données induites par le bruit et les données nettoyées automatiquement sont présentés dans le tableau 4. L'original représente un texte de référence propre et édité par un humain (soit à partir de corpus propres existants, soit à partir d'une traduction professionnelle). Noisy représente les textes obtenus en injectant du bruit synthétique dans le texte original. Les textes nettoyés sont automatiquement corrigés par le modèle de normalisation lorsqu'il est appliqué à l'entrée bruitée.

p07-02.png

Tableau 4 : Comparaison des performances de détection de genre entre les modèles entraînés sur des données bruitées et des données nettoyées. L'exactitude est légèrement diminuée sur les données bruitées tandis que la correction automatique rétablit la performance originale.

Le bruit dans les données réduit la capacité des classificateurs à prédire correctement le genre, tandis que le nettoyage automatique restaure la capacité des modèles à apprendre et à faire des prédictions à partir des données, bien qu'avec une légère augmentation de l'écart-type.

Nous avons également expérimenté sur le jeu de données mteb/NaijaSenti de sentiment, sans observer de différence statistiquement significative entre le modèle sur les données bruitées et le modèle sur le jeu de données corrigé (78% d'exactitude dans les deux cas). L'impact du bruit sur la classification de textes est moins sévère que pour d'autres tâches, comme nous le verrons plus loin.

## 6.2 Tâche de traduction automatique haoussa-anglais

La qualité de traduction est évaluée à l'aide d'un sous-ensemble du banc d'essai FLORES+ (NLLB Team et al., 2024; Abdulmumin et al., 2024) composé de 997 paires de phrases traduites par des humains de l'anglais au haoussa. Le bruit a été ajouté en utilisant la même procédure que pour le reste des données en utilisant les paramètres du tableau 1.

Pour traduire, nous utilisons deux modèles propriétaires : Google Translate et GPT-5.1, et deux modèles open source : NLLB-200 (NLLB Team et al., 2024) et Tencent Hunyuan 7B (Zheng et al., 2025). Ce dernier a obtenu les meilleures notes d'évaluation dans 30 des 31 langues lors de la récente WMT2025 (Kocmi et al., 2025). Pour la traduction basée sur LLM, les invites utilisées pour les systèmes de traduction basés sur LLM sont fournies en Annexe E. L'évaluation est réalisée à l'aide de la métrique basée sur les chaînes BLEU et MetricX-24-Hybrid-XL (Juraska et al., 2024) et les résultats sont présentés dans le Tableau 5.

p08-01.png

Tableau 5 : Comparaison de la qualité de traduction sur des textes haoussa originaux, bruités et nettoyés à travers quatre systèmes de traduction sur le jeu de données FLORES+. Les textes corrigés automatiquement obtiennent systématiquement de meilleures traductions que les textes bruités.

Le meilleur modèle de traduction, ou plutôt celui qui correspond le mieux à l'ensemble FLORES+ est Google Translate, suivi de l'open source NLLB-200, de GPT-5.1 zero-shot prompting, et de Hunyuan MT. Ce dernier n'a pas été exposé à la langue haoussa, donc il est attendu qu'il performe moins bien.

Une analyse manuelle des traductions basée sur leur similitude indique que les traductions à partir de textes nettoyés sont généralement très similaires à celles des textes originaux, plutôt que plus proches de la référence. On s'attend à observer des scores d'évaluation plus faibles des phrases nettoyées parce que le texte nettoyé est produit automatiquement et, bien qu'il élimine le bruit orthographique, il peut introduire des changements involontaires (voir les exemples à l'annexe B). Il y a également des artefacts dans le jeu de données FLORES+ où les références ne sont pas une traduction littérale ou des cas où il n'y a pas assez de contexte pour traduire correctement l'original (par exemple, les lignes 226, 334, 495 dans la partition de développement).

Pour la traduction automatique, contrairement à la tâche de classification de texte, la récupération automatique des erreurs n'est pas parfaite et les phrases peuvent perdre leur sens initial, donc être mal traduites en anglais.

## 6.3 Suivi des instructions

Cette tâche est testée à l'aide d'un ensemble de données de référence pour le haoussa qui évaluent plusieurs tâches telles que la reconnaissance d'entités nommées (MasakhaNER) (Adelani et al., 2021) et les jeux de données IrokoBench récemment publiés par Adelani et al. (2025b) comprenant le raisonnement mathématique (AfriMGSM), l'inférence en langage naturel (AfriXNLI) et les questions à choix multiple (AfriMMLU). Celui-ci est divisé par sujet, comme les mathématiques élémentaires, les faits mondiaux, la géographie de niveau lycée, la microéconomie de niveau lycée et le droit international.

p08-02.png

Tableau 6 : Comparaison des performances entre les entrées Originales, Bruitées et Nettoyées. La reconnaissance d'entités nommées est évaluée à l'aide du score F1 tandis que toutes les autres le sont à l'aide de l'exactitude. La NER est la tâche la plus impactée car elle dépend de l'identification de la limite exacte du mot des entités.

Nous utilisons le modèle propriétaire GPT-5.4 et évaluons la performance zero-shot sur les données originales, bruitées et nettoyées, en reconnaissant que les modèles propriétaires peuvent probablement être contaminés par les données, surtout puisque les bancs d'essai sont des traductions de variantes anglaises. Nous évaluons la NER en utilisant le score F1 et toutes les autres tâches en utilisant l'exactitude simple.

Le tableau 6 montre que les grands modèles de langage propriétaires sont sensibles au bruit introduit dans les invites et qu'une étape de pré-traitement de nettoyage et de normalisation des données peut conduire à de meilleures capacités de suivi des instructions. La tâche de reconnaissance d'entités nommées (NER) est la plus affectée (baisse de 0,64 score F1 original à 0,19 avec bruit et 0,37 nettoyé) car les limites des mots ne sont pas parfaitement préservées après le nettoyage du bruit. Malgré cette baisse, les améliorations par rapport aux données bruitées sont presque doubles.

Pour les questions à réponses multiples, c'est-à-dire Measuring Massive Multitask Language Understanding (MMLU), chaque sujet comporte 100 questions et nous pouvons observer des variations entre les sujets ; par exemple, la géographie et les faits sont plus impactés que le droit ou l'économie. Certains des résultats sont fortuits, comme le droit, où la version nettoyée obtient des scores plus élevés que tous les autres, un résultat qui soulève certaines limites de ce type de comparaison évaluative. De même, la baisse de performance pour la compréhension du langage naturel (NLI) (73 → 64 → 66) montre que la normalisation de texte n'est pas capable de restaurer la qualité afin que les modèles commerciaux prédisent l'implication textuelle correcte et qu'il existe un écart étonnamment faible entre les textes bruités et corrigés.

Le banc d'essai mathématique scolaire multilingue africain (MGSM) présente une baisse de performance substantielle dans des conditions bruitées, qui n'est pas récupérée après le nettoyage.

Dans l'ensemble, les résultats indiquent que la robustesse au bruit varie considérablement selon la tâche, les tâches de prédiction structurée étant les plus vulnérables, et que les méthodes de nettoyage simples offrent des gains inégaux selon la nature de la tâche.

## 7 Conclusions

Ce document traite du problème courant des anomalies orthographiques dans les textes numériques en haoussa, ce qui entrave le développement d'outils robustes de TAL.

Nous comparons plusieurs solutions centrées sur l'ajustement fin de modèles transformeurs en utilisant un corpus parallèle nouveau, généré synthétiquement, de plus de 400 000 paires de phrases propres-bruitées en haoussa. Le jeu de données est conçu pour refléter des schémas d'erreur réalistes.

Nos expériences démontrent qu'un modèle séquence-à-séquence M2M100 (418M) atteint une performance comparable aux modèles 8B supervisés et affinés sur le haoussa et d'autres langues africaines. Une évaluation humaine et automatique des méthodes révèle également les limites de la normalisation et que les modèles peuvent ne pas être en mesure de retrouver entièrement les données originales, ce qui invite à explorer de futures pistes pour le haoussa.

Globalement, ces résultats montrent que des modèles plus petits, finement ajustés et entraînés sur des données synthétiquement bruitées, peuvent considérablement améliorer la qualité des textes en haoussa et des tâches en aval de TAL, y compris la traduction automatique, la classification de textes et le suivi des instructions des LLM. Cela a des implications importantes pour Hausa NLP, car des ressources textuelles plus propres sont essentielles pour développer des applications en aval plus précises et plus fiables telles que la traduction automatique et l’analyse des sentiments, améliorant ainsi les ressources numériques pour la communauté haoussa. Ce travail constitue une étape vers l'amélioration des ressources linguistiques du haoussa et offre une méthodologie reproductible pour relever des défis similaires dans d'autres langues peu dotées.

Afin de garantir une reproductibilité complète et de faciliter les recherches ultérieures, le jeu de données parallèle synthétique bruité-propre, ainsi que le code de nos modèles, ont été rendus publics.

## Limites

Les limitations actuelles de notre travail que nous avons identifiées consistent en

1. l’utilisation des données issues des réseaux sociaux comme source de bruit et d’anomalies générées par les utilisateurs ; ce bruit est ensuite projeté sur des textes édités de bonne qualité

2. les textes édités proviennent de différents genres et le bruit synthétique pourrait ne pas se produire naturellement dans de tels documents

3. l’évaluation des tâches en aval n’utilise que des métriques automatiques qui pourraient introduire des biais particuliers vers certaines langues, une analyse plus approfondie est nécessaire pour comprendre quelles parties du texte sont irréparables et si cela est un problème réel dans les textes en ligne

## Remerciements

Nous tenons à exprimer notre gratitude à Habib Sani Yahaya pour sa contribution dans la traduction et la révision des textes MultiplEYE.

Cette recherche est soutenue par InstRead : Instruments de recherche pour l'évaluation de la complexité, de la simplification et de la lisibilité des textes, projet CNCS - UEFISCDI numéro PN-IV-P2-2.1-TE-2023-2007 et par le projet "Romanian Hub for Artificial Intelligence - HRIA", Programme Croissance intelligente, Numérisation et Instruments financiers, 2021-2027, MySMIS no. 351416.

## Notes

∗ Auteur correspondant.

1 Publié sous licence CC-BY-4.0.

2 Signature : nrefs:1|case:mixed|eff:no|tok:13a| smooth:exp|version:2.4.3

3 https://huggingface.co/castorini/afriberta_base

4 https://huggingface.co/datasets/openlanguagedata/flores_plus

5 https://github.com/ahmadmwali/HausaSeq2Seq

## Références

Idris Abdulmumin, Sthembiso Mkhwanazi, Mahlatse S. Mbooi, Shamsuddeen Hassan Muhammad, Ibrahim Said Ahmad, Neo N. Putini, Miehleketo Mathebula, Matimba Shingange, Tajuddeen Gwadabe, and Vukosi Marivate. 2024. Correcting FLORES evaluation dataset for four African languages. In Proceedings of the Ninth Conference on Machine Translation, Miami, USA. Association for Computational Linguistics.

Amina Imam Abubakar, Abubakar Roko, AB Muhammad, and Ibrahim Saidu. 2019. Hausa wordnet: An electronic lexical resource. Saudi Journal of Engineering and Technology, 4(8):279–285.

Ife Adebara, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 African languages. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 12798–12823, Bangkok, Thailand and virtual meeting. Association for Computational Linguistics.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, and 26 others. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, and 42 others. 2021. MasakhaNER: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, A. Seza Doğruöz, Iyanuoluwa Shode, and Anuoluwapo Aremu. 2025a. Does generative AI speak Nigerian-Pidgin?: Issues about representativeness and bias for multilingualism in LLMs. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 1571–1583, Albuquerque, New Mexico. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025b. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Ibrahim Ahmad, Shiran Dudy, Resmi Ramachandranpillai, and Kenneth Church. 2024. Are generative language models multicultural? a study on Hausa culture and emotions using ChatGPT. In Proceedings of the 2nd Workshop on Cross-Cultural Considerations in NLP, pages 98–106, Bangkok, Thailand. Association for Computational Linguistics.

Ibrahim Said Ahmad, Shiran Dudy, Tadesse Destaw Belay, Idris Abdulmumin, Seid Muhie Yimam, Shamsuddeen Hassan Muhammad, and Kenneth Church. 2025. Exploring cultural nuances in emotion perception across 15 african languages. Preprint, arXiv:2503.19642.

Adewale Akinfaderin. 2020. HausaMT v1.0: Towards English-Hausa neural machine translation. In Proceedings of the Fourth Widening Natural Language Processing Workshop, pages 144–147, Seattle, USA. Association for Computational Linguistics.

Jesujoba Oluwadara Alabi, Israel Abebe Azime, Miaoran Zhang, Cristina España-Bonet, Rachel Bawden, Dawei Zhu, David Ifeoluwa Adelani, Clement Oyeleke Odoje, Idris Akinade, Iffat Maab, Davis David, Shamsuddeen Hassan Muhammad, Neo Putini, David O. Ademuyiwa, Andrew Caines, and Dietrich Klakow. 2025. AFRIDOC-MT: Documentlevel MT corpus for African languages. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27770–27806, Suzhou, China. Association for Computational Linguistics.

Axolotl maintainers and contributors. 2023. Axolotl: Open source llm post-training.

Muazzam Bashir, Azilawati Rozaimee, and Wan Malini Wan Isa. 2017. Automatic hausa language-text summarization based on feature extraction using naïve bayes model. World Applied Science Journal, 35(9):2074–2080.

Tadesse Destaw Belay, Israel Abebe Azime, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Idris Abdulmumin, Abinew Ali Ayele, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. AfroXLMR-social: Adapting pre-trained language models for African languages social media text. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 15570–15587, Suzhou, China. Association for Computational Linguistics.

Roger Blench. 2012. An atlas of Nigerian languages. Kay Williamson Educational Foundation Oxford.

Everlyn Asiko Chimoto, Constantine Lignos, Shamsuddeen Muhammad, Idris Abdulmumin, Clemencia Siro, and David Ifeoluwa Adelani, editors. 2026. Proceedings of the 7th Workshop on African Natural Language Processing (AfricaNLP 2026). Association for Computational Linguistics, Rabat, Morocco.

Berthold Crysmann. 2016. Representing morphological tone in a computational grammar of hausa. Journal of Language Modelling, 3(2).

Cheikh M Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, and 1 others. 2023. Masakhapos: Part-of-speech tagging for typologically diverse african languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2023. Ethnologue: Languages of the world.

Chris Emezue, Hellina Nigatu, Cynthia Thinwa, Helper Zhou, Shamsuddeen Muhammad, Lerato Louis, Idris Abdulmumin, Samuel Oyerinde, Benjamin Ajibade, Olanrewaju Samuel, Oviawe Joshua, Emeka Onwuegbuzia, Handel Emezue, Ifeoluwatayo A. Ige, Atnafu Lambebo Tonja, Chiamaka Chukwuneke, Bonaventure F. P. Dossou, Naome A. Etori, Mbonu Chinedu Emmanuel, and 3 others. 2023. The african stopwords project: curating stopwords for african languages. Preprint, arXiv:2304.12155.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. 2020. Beyond english-centric multilingual machine translation. Preprint, arXiv:2010.11125.

Barry Haddow, Rachel Bawden, Antonio Valerio Miceli Barone, Jindřich Helcl, and Alexandra Birch. 2022. Survey of low-resource machine translation. Computational Linguistics, 48(3):673–732.

Michael A. Hedderich, Lukas Lange, Heike Adel, Jannik Strötgen, and Dietrich Klakow. 2021. A survey on recent approaches for natural language processing in low-resource scenarios. Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies.

Nora Hollenstein, Marie-Luise Müller, Deborah N. Jakobi, Cui Ding, Maja Stegenwallner-Schütz, Ana Matić, Eva Pavlinušić Vilus, Ramunė Kasperė, Anna Bondar, Maroš Filip, Stefan Frank, Jana Hofmann, Thyra Krosness, Kaidi Lõo, Johanne Nedergaard, Chiara Tschirner, and Lena A. Jäger. 2026. MultiplEYE Data Collection Guidelines.

Kedir Yassin Hussen, Walelign Tewabe Sewunetie, Abinew Ali Ayele, Sukairaj Hafiz Imam, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. The state of large language models for african languages: Progress and challenges. Preprint, arXiv:2506.02280.

Aizhan Imankulova, Takayuki Sato, and Mamoru Komachi. 2019. Filtered pseudo-parallel corpus improves low-resource neural machine translation. ACM Transactions on Asian and Low-Resource Language Information Processing, 19(2):1–16.

Jesin James, Deepa P Gopinath, and 1 others. 2024. Advocating character error rate for multilingual asr evaluation. arXiv preprint arXiv:2410.07400.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the nlp world.

Odunayo Jude Ogundepo, Akintunde Oladipo, Mofetoluwa Adeyemi, Kelechi Ogueji, and Jimmy Lin. 2022. AfriTeVA: Extending ?small data? pretraining approaches to sequence-to-sequence models. In Proceedings of the Third Workshop on Deep Learning for Low-Resource Natural Language Processing, pages 126–135, Hybrid. Association for Computational Linguistics.

Juraj Juraska, Daniel Deutsch, Mara Finkelstein, and Markus Freitag. 2024. MetricX-24: The Google submission to the WMT 2024 metrics shared task. In Proceedings of the Ninth Conference on Machine Translation, pages 492–504, Miami, Florida, USA. Association for Computational Linguistics.

Alina Karakanta, Jon Dehdari, and Josef Van Genabith. 2017. Neural machine translation for low-resource languages without parallel corpora. Machine Translation, 32(1-2):167-189.

Ramunė Kasperė, Anna Bondar, Sergiu Nisioi, Maja Stegenwallner-Schütz, Hanne B. Søndergaard Knudsen, Ana Matić, Eva Pavlinušić Vilus, Dorota KlimekJankowska, Chiara Tschirner, Not Battesta Soliva, Deborah N. Jakobi, Cui Ding, Dima Abu Romi, Cengiz Acarturk, Matilda Agdler, Anton Marius Alexandru, Mohd Faizan Ansari, Annalisa Arcidiacono, Elizabete Ausma Velta Barisa, and 87 others. 2026. The multipleye text corpus: Towards a diverse and ever-expanding multilingual text corpus. In Proceedings of the 2026 International Conference on Language Resources and Evaluation (LREC 2026), Rabat, Morocco. European Language Resources Association and International Committee on Computational Linguistics.

Tom Kocmi, Eleftherios Avramidis, Rachel Bawden, Ondřej Bojar, Konstantin Dranch, Anton Dvorkovich, Sergey Dukanov, Natalia Fedorova, Mark Fishel, Markus Freitag, Thamme Gowda, Roman Grundkiewicz, Barry Haddow, Marzena Karpinska, Philipp Koehn, Howard Lakougna, Jessica Lundin, Kenton Murray, Masaaki Nagata, and 9 others. 2025. Preliminary ranking of wmt25 general machine translation systems. Preprint, arXiv:2508.14909.

Constantine Lignos, Idris Abdulmumin, and David Adelani, editors. 2025. Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025). Association for Computational Linguistics, Vienna, Austria.

Stefano Lusito, Edoardo Ferrante, and Jean Maillard. 2023. Text normalization for low-resource languages: the case of ligurian. In Proceedings of the sixth workshop on the use of computational methods in the study of endangered languages, pages 98–103.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino D'ario M'ario Ant'onio Ali, Davis Davis, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, and 7 others. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages.

Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Sebastian Ruder, Ibrahim Sa'id Ahmad, Idris Abdulmumin, Bello Shehu Bello, Monojit Choudhury, Chris Chinenye Emezue, Saheed Salahudeen Abdullahi, Anuoluwapo Aremu, Alípio Jorge, and Pavel Brazdil. 2022. NaijaSenti: A Nigerian Twitter sentiment corpus for multilingual sentiment analysis. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 590–602, Marseille, France. European Language Resources Association.

Shamsuddeen Hassan Muhammad, Ibrahim Said Ahmad, Idris Abdulmumin, Falalu Ibrahim Lawan, Sukairaj Hafiz Imam, Yusuf Aliyu, Sani Abdullahi Sani, Ali Usman Umar, Tajuddeen Gwadabe, Kenneth Church, and Vukosi Marivate. 2025. HausaNLP: Current status, challenges and future directions for Hausa natural language processing. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 176–191, Vienna, Austria. Association for Computational Linguistics.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Hassan Muhammad, Salomon Kabongo, Salomey Osei, Sackey Freshia, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa, Mofe Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, and 29 others. 2020. Participatory research for low-resourced machine translation: A case study in african languages. arXiv (Cornell University).

Paul Newman. 2000. The Hausa Language: An Encyclopedic Reference Grammar. Yale University Press, New Haven.

S. Nirenburg. 2009. Language Engineering for LesserStudied Languages. IOS Press.

Sergiu Nisioi, Anna Bondar, Ramunė Kasperė, and Maja Stegenwallner-Schütz. 2026. The multipleye text corpus data and materials.

A. NithyaKalyani and S. Jothilakshmi. 2019. Speech Summarization for Tamil Language, pages 113–138. Academic Press.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2024. Scaling neural machine translation to 200 languages. Nature, 630(8018):841–846.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Arturo Oncevay, Gerardo Cardoso, Carlo Alva, César Lara Ávila, Jovita Vásquez Balarezo, Saúl Escobar Rodríguez, Delio Siticonatzi Camaiteri, Esaú Zumaeta Rojas, Didier López Francis, Juan López Bautista, Nimia Acho Rios, Remigio Zapata Cesareo, Héctor Erasmo Gómez Montoya, and Roberto Zariquiey. 2022. SchAman: Spell-checking resources and benchmark for endangered languages from amazonia. In Proceedings of the 2nd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 12th International Joint Conference on Natural Language Processing (Volume 2: Short Papers), pages 411–417, Online only. Association for Computational Linguistics.

Shantipriya Parida, Idris Abdulmumin, Shamsuddeen Hassan Muhammad, Aneesh Bose, Guneet Singh Kohli, Ibrahim Said Ahmad, Ketan Kotwal, Sayan Deb Sarkar, Ondřej Bojar, and Habeebah Kakudi. 2023. HaVQA: A dataset for visual question answering and multimodal research in Hausa language. In Findings of the Association for Computational Linguistics: ACL 2023, pages 10162–10183, Toronto, Canada. Association for Computational Linguistics.

Matt Post. 2018. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 186–191, Belgium, Brussels. Association for Computational Linguistics.

Ochilbek Rakhmanov and Tim Schlippe. 2022. Sentiment analysis for Hausa: Classifying students' comments. In Proceedings of the 1st Annual Meeting of the ELRA/ISCA Special Interest Group on Under-Resourced Languages, pages 98–105, Marseille, France. European Language Resources Association.

Saheed Abdullahi Salahudeen, Falalu Ibrahim Lawan, Ahmad Wali, Amina Abubakar Imam, Aliyu Rabiu Shuaibu, Aliyu Yusuf, Nur Bala Rabiu, Musa Bello, Shamsuddeen Umaru Adamu, and Saminu Mohammad Aliyu. 2023. Hausanlp at semeval-2023 task 12: Leveraging african low resource tweetdata for sentiment analysis. In Proceedings of the 16th International Workshop on Semantic Evaluation (SemEval-2022), pages 50–57.

Sani Abdullahi Sani, Shamsuddeen Hassan Muhammad, and Devon Jarvis. 2025. Investigating the impact of language-adaptive fine-tuning on sentiment analysis in Hausa language using AfriBERTa. In Proceedings of the First Workshop on Language Models for Low-Resource Languages, pages 101–111, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Iyanuoluwa Shode, David Ifeoluwa Adelani, Jing Peng, and Anna Feldman. 2023. Nollysenti: Leveraging transfer learning and machine translation for nigerian movie sentiment classification. arXiv (Cornell University).

Yuqing Tang, Chau Tran, Xian Li, Peng-Jen Chen, Naman Goyal, Vishrav Chaudhary, Jiatao Gu, and Angela Fan. 2020. Multilingual translation with extensible multilingual pretraining and finetuning.

Awarri Technologies, National Information Technology, and Development Agency. 2025. N-atlas-llm: A multilingual african language model. Fine-tuned Llama-3 8B model for African languages developed in collaboration with the Federal Government of Nigeria.

Kosei Uemura, Miaoran Zhang, and David Ifeoluwa Adelani. 2026. AfriMTEB and AfriE5: Benchmarking and adapting text embedding models for African languages. In Proceedings of the 19th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3697–3717, Rabat, Morocco. Association for Computational Linguistics.

Aghaegbuna Uwaezuoke and Gift Anachunam. 2023. A contrastive study of reduplication in the igbo and hausa languages. Journal of The Linguistic Association of Nigeria, 26(1):82–105.

Adam Wiemerslage, Miikka Silfverberg, Changbing Yang, Arya McCarthy, Garrett Nicolai, Eliana Colunga, and Katharina Kann. 2022. Morphological processing of low-resource languages: Where we are and what's next. Findings of the Association for Computational Linguistics: ACL 2022, pages 988–1007.

Curtis Wigington, Seth Stewart, Brian Davis, Bill Barrett, Brian Price, and Scott Cohen. 2017. Data augmentation for recognition of handwritten words and lines using a cnn-lstm network. In 2017 14th IAPR International Conference on Document Analysis and Recognition (ICDAR), pages 639–645.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Rufai Yusuf Zakari, Zaharaddeen Karami Lawal, and Idris Abdulmumin. 2021. A systematic literature review of hausa natural language processing. International Journal of Computer and Information Technology, 10(4).

Mao Zheng, Zheng Li, Bingxin Qu, Mingyang Song, Yang Du, Mingrui Sun, and Di Wang. 2025. Hunyuan-mt technical report. Preprint, arXiv:2509.05209.

Eric Zhu, Vadim Markovtsev, Aleksey Astafiev, Arham Khan, Chris Ha, Wojciech Łukasiewicz, Adam Foster, Sinusoidal36, Spandan Thakur, Stefano Ortolani, Titusz, Vojtech Letal, Zac Bentley, fpug, hguhlich, long2ice, oisincar, Ron Assa, Senad Ibraimoski, and 8 others. 2024. ekzhu/datasketch: v1.6.5.

## A. Paramètres d'entraînement

## Hyperparamètres pour les modèles T5, BART et M2M.

Les hyperparamètres d'apprentissage par défaut comprennent un taux d'apprentissage de 2e-5, une taille de lot d'apprentissage de 4 par appareil, une taille de lot d'évaluation de 8 par appareil, 3 époques d'entraînement, des étapes d'accumulation de gradient de 4 et une décroissance de poids de 1e-3. La longueur maximale de séquence pour la tokenisation a été fixée à 256 tokens, et la génération lors de l'évaluation a été configurée avec un maximum de 256 nouveaux tokens et 4 faisceaux pour la recherche de faisceau. Des configurations spécifiques de LoRA impliquaient un rang (r) de 16, alpha de 32, et un dropout de 0,05. L'entraînement a été effectué sur des GPU NVIDIA L4 et H100 avec la bibliothèque accelerate.

## Hyperparamètres pour l'ajustement fin des LLM

Les expériences utilisent le framework Axolotl initialisé à partir du NCAIR1/N-ATLaS. L'entraînement utilise un corpus haoussa formaté en instruction dérivé de la tâche de correction bruité-à-propre, en réservant 5% du fichier d'entraînement pour la validation. Les mises à jour de modèle sont effectuées avec une taille de micro-lot de 1 et des étapes d'accumulation de gradient de 32. L'optimiseur est un AdamW 8 bits de BitsAndBytes, configuré avec β<sub>1</sub> = 0,9, β<sub>2</sub> = 0,999, ϵ = 1 × 10<sup>−8</sup>, et une décroissance des poids de 0,001. Le taux d'apprentissage a été fixé à 2 × 10<sup>−5</sup> en utilisant un planificateur de taux d'apprentissage cosinus avec 100 étapes d'échauffement. Les modèles ont été entraînés pendant deux époques, avec une évaluation réalisée à l'aide de lots de 8 échantillons et des métriques typiques de LM causal (perplexité).

## B Échantillons de données

Ci-dessous, nous fournissons plusieurs exemples de phrases qui sont automatiquement standardisées en utilisant notre meilleur modèle. Nous avons sélectionné à la fois des reconstructions parfaites et des phrases avec différents types d'erreurs. Avec les caractères gras, nous mettons en évidence les principales erreurs qui rendent la prédiction différente de la véritable référence.

1. Input (Noisy): AnhaifiAbubakar Malami ,musulmin fulani, a ranar 17 gaAfrilunshekara ta 1967 a Birnin Kebbi, babban birnin JiharKebbi, Arewacin Najeria y.

Prediction: An haifi Abubakar Malami, musulmin fulani, a ranar 17 ga Afrilun shekara ta 1967 a Birnin Kebbi, babban birnin Jihar Kebbi, Arewacin Najeriya.

Reference: An haifi Abubakar Malami, musulmin fulani, a ranar 17 ga Afrilun shekara ta 1967 a Birnin Kebbi, babban birnin Jihar Kebbi, Arewacin Najeriya.

Traduction française. Abubakar Malami, un musulman peul, est né le 17 avril 1967, à Birnin Kebbi, la capitale de l'État de Kebbi, dans le nord du Nigeria.

Obs: La prédiction est identique à la référence, le sens original est préservé.

2. Input (Noisy): Transnistria ( Prid nsetrovie ), kuma anafurta Transdniestria, shi ne wani ɓangare na Moldova gabashin koginDniesterr kuma ( tun 1990 )a ka-ayyanadakuma fiyeko ƙasa da aiki zaman kanta a jihar ba ta re dda wani kasada kasa fitarwa da ga duk wanisarki jihar.

Prediction: Transnistria ( Pridnistria ), kuma ana furta Transnistria, shi ne wani ɓangare na Moldova gabashin kogin Dniester kuma ( tun 1990 ) aka-yayya da kuma fiye ko ƙasa da aiki zaman kanta a jihar ba tare da wani kasa da kasa fitarwa daga duk wani sarki jihar.

Reference: Transnistria ( Pridnestrovie ), kuma ana furta Transdniestria, shi ne wani ɓangare na Moldova gabashin kogin Dniester kuma ( tun 1990 ) a ka-ayyana da kuma fiye ko ƙasa da aiki zaman kanta a jihar ba tare da wani kasa da kasa fitarwa daga duk wani sarki jihar.

Traduction française. La Transnistrie (Pridnestrovie), aussi prononcée Transdniestria, est une partie de la Moldavie à l'est du fleuve Dniestr et (depuis 1990) a été déclarée comme, plus ou moins, un État indépendant sans aucune reconnaissance internationale de la part d'un État souverain.

Obs : Les modèles font des erreurs au niveau des entités nommées, ils utilisent un remplacement multilingue (valide) (Pridnistria du macédonien) au lieu de la variante spécifique au haoussa (Pridnestrovie).

3. Input (Noisy): Kwararrunna'ura nadan adam (HMI) shine tsarin sarrafa allo nadijital ( ta mafahii da fasahar Ha ptic ) wanda kuma a karaba tare ad SF90Stradale.

Prediction: Kwararrun na 'ura na dan adam ( HMI ) shine tsarin sarrafa allo na dijital ( ta mafi fiye da fasahar Hapttic ) wanda kuma aka karaba tare da SF90 Stradale.

Reference: Kwararrun na'ura na dan adam (HMI) shine tsarin sarrafa allo na dijital (ta amfani da fasahar Haptic ) wanda kuma aka raba tare da SF90 Stradale.

Traduction française. L'interface homme-machine (HMI) est un système de contrôle d'affichage numérique (utilisant la technologie haptique) qui est également partagé avec la SF90 Stradale.

Obs : Le sens original est préservé, le modèle introduit un changement de temps et une expression superlative.

4. Input (Noisy): Dukena Courland ya kaf a sansaninSt.Andrea indaya sayi bayi kum aya say da kayan Ingilishi ,amma a ciki n Fabrairu 1660 ya sayar da wurin ga Dutch.

Prediction: Duk ne na Courland ya kafa sansanin St. Andrea inda ya sayi bayi kuma ya sayar da kayan Ingilishi, amma a cikin Fabrairu 1660 ya sayar da wurin ga Dutch.

Reference: Duke na Courland ya kafa sansanin St. Andrea inda ya sayi bayi kuma ya sayar da kayan Ingilishi, amma a cikin Fabrairu 1660 ya sayar da wurin ga Dutch.

Traduction française: Le duc de Courlande a établi le fort St. Andrea où il a acheté des esclaves et vendu des marchandises anglaises, mais en Février 1660 il a vendu le lieu aux Néerlandais.

Obs : Le modèle modifie le sujet de la phrase (« Duke of Courland » par « All of Courland », confondant « Duke » avec le mot haoussa « duk » qui se traduit par « tout »), rendant la phrase agrammaticale et difficile à lire.

5. Input (Noisy): Hydrogen chloride, acetic acid, da mai yawansauran Brønsted-Lowry aci d ba zasu iya samar da haɗin kai tare da nau 'in electron ba, duk da haka, don haka ba Lewis acid ba ne.

Prediction: Hy ( Sin, acetic acid, da mai yawan wasa na (n ƙungiya-L purposery aci da ba za su iya samar da haɗin kai tare da nau 'in, duk da haka, don ba haka ba acid ba ne.

Reference: Hydrogen chloride, acetic acid, da mafi yawan sauran Brønsted-Lowry acid ba za su iya samar da haɗin kai tare da nau 'in electron ba, duk da haka, don haka ba Lewis acid ba ne.

Traduction française. Le chlorure d'hydrogène, l'acide acétique et la plupart des autres acides de Brønsted-Lowry ne peuvent pas former de liaisons de coordination avec des paires d'électrons, par conséquent, ils ne sont pas des acides de Lewis.

Obs: Le sens a changé par rapport à l'original. Bien que l'entrée soit tout à fait compréhensible, la prédiction du modèle devient complètement incohérente (la prédiction du modèle se traduit approximativement par «Hy (Chine, acide acétique, et le très ludique de la (n L-équipe but de manger avec la possibilité de fournir une coopération avec le type, même si, par conséquent, ce n'est pas un acide).

## C GPT Invite de correction Zero Shot

You will be given a sentence in Hausa and your task is to automatically correct it. Please respect the following indications:

1. Read the sentence carefully, analyze it to understand it's context.

2. Correct any grammatical, spelling, or punctuation errors in the sentence.

3. Ensure that the corrected sentence maintains the original meaning and context.

4. Provide the corrected sentence as your output without any additional explanations or comments.

5. Do not change the structure of the sentence more than necessary to correct the errors.

## D Instruction SFT LLM

### Instruction:

Correct the noisy Hausa text below into a clean, grammatically correct version. Do not change the structure of the sentence.

### Input:

{noisy}

### Response:

## E Invite de traduction LLM

You are a professional translator specializing in Hausa to English translation. You will receive text in Hausa that may contain informal language, colloquialisms, and errors.

Your task:

1. Translate the provided Hausa text to English accurately

2. Preserve the meaning and tone of the original text

3. For "noisy input": Translate as-is, maintaining any informal language or errors in meaning but translate them to English

4. For "clean input": Translate the clean, corrected version naturally Guidelines:

Maintain natural English flow while staying faithful to the Hausa original

Keep cultural context and idioms where possible

If text contains code-switching, translate only the Hausa portions

Do not add explanations or notes, only provide the translation

Preserve any numbers, names, or specific terms as they appear
