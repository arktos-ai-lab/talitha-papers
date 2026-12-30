> Machine translation (fr) of "SEC: Selective Embedding Correction for Cross-Lingual Transfer in Low-Resource Languages" by Mengting Hu, Wenjie Xue, Peiyu Xu, Xuan Li, Junpeng Huang, Zhiyuan Guang, Xiaoru Zhang, Hang Gao, Sicheng Wei, Bingyang Fan, Tiegang Gao, https://aclanthology.org/2026.findings-emnlp.1033/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## SEC : Correction sélective des plongements pour le transfert interlingue dans les langues peu dotées

Mengting Hu, Wenjie Xue, Peiyu Xu, Xuan Li, Junpeng Huang, Zhiyuan Guang, Xiaoru Zhang, Hang Gao, Sicheng Wei, Bingyang Fan, Tiegang Gao

**Affiliations**  
Mengting Hu1, Wenjie Xue1, Peiyu Xu1, Xuan Li1  
Junpeng Huang1, Zhiyuan Guang1, Xiaoru Zhang1, Hang Gao2*  
Sicheng Wei1, Bingyang Fan1, Tiegang Gao1  
1College of Software, Nankai University  
2College of Artificial Intelligence, Tianjin University of Science and Technology  
Emails: , 

## Résumé

Améliorer le TAL pour les langues peu dotées (LRL) est essentiel pour soutenir la diversité linguistique, mais un défi fondamental réside dans l'écart sémantique interlingue. Pour y remédier, une approche courante consiste à initialiser les plongements lexicaux des LRL avec ceux des langues bien dotées, enrichissant ainsi leur espace sémantique. Cependant, l'adaptation ultérieure des plongements est généralement réalisée par des mises à jour uniformes sur l'ensemble du vocabulaire, ce qui ne permet pas d'allouer de plus grandes corrections aux tokens sémantiquement difficiles ou peu fréquents (par exemple, des termes spécifiques à une culture en amharique ou en somali) qui en ont le plus besoin. Pour y remédier, nous proposons Selective Embedding Correction (SEC), un cadre efficace en paramètres pour la correction sémantique dynamique. SEC modélise les ajustements de plongement sous forme de résidus de rang faible et parcimonieux, régulés par un objectif de lasso de groupe. Cela permet une sélectivité axée sur les données qui affine les tokens mal alignés tout en préservant les représentations bien alignées. Les expériences sur la reconnaissance d'entités nommées, l'étiquetage morpho-syntaxique et l'inférence en langage naturel à travers plusieurs langues peu dotées montrent que SEC obtient des améliorations significatives par rapport aux références avec seulement environ 1 % de paramètres entraînables supplémentaires.

## 1 Introduction

Faire progresser le traitement du langage naturel pour les langues à faibles ressources (LRL) est crucial pour soutenir la diversité linguistique. Un défi fondamental est la rareté des données d'entraînement dans les LRL, ce qui entrave l'apprentissage de représentations de mots de haute qualité et sémantiquement riches (Joshi et al., 2020; van Esch et al., 2022). Pour compenser cette rareté, une approche courante consiste à exploiter les représentations des langues bien dotées, mais cela entraîne un écart sémantique, car ces représentations échouent souvent à capturer la sémantique nuancée et les motifs structurels spécifiques aux LRL. De plus, des problèmes tels que la couverture limitée du vocabulaire et les représentations sous-mot fragmentées affaiblissent également la base sémantique de la couche de plongement (Rust et al., 2021; Petrov et al., 2023).

p01-01.png

Figure 1 : Illustration conceptuelle de la correction sélective des plongements. Les cercles bleus en pointillés désignent les représentations sémantiques idéales, les points gris représentent les plongements de tokens après un entraînement normal. Deux tokens rares issus de langues peu dotées sont présentés : « Doro Wat » (amharique, un plat traditionnel de poulet épicé) et « Soor » (somali, une bouillie traditionnelle à base de farine de maïs). Les deux n'apparaissent que quelques fois dans le corpus d'adaptation. Les flèches rouges désignent les corrections apprises (∆e) qui déplacent sélectivement de tels tokens de longue traîne vers des représentations sémantiques idéales.

Pour améliorer le transfert interlingue pour les LRL, les approches récentes se sont de plus en plus concentrées sur l'enrichissement des plongements de la langue cible en utilisant des informations sémantiques transférées depuis les langues bien dotées. Les méthodes existantes réalisent cela à travers différentes formes d'alignement de plongements interlingues, y compris l'initialisation basée sur la similarité multilingue (Minixhofer et al., 2022; Dobler et de Melo, 2023; Pham et al., 2024), la projection de plongements apprise (Liu et al., 2024; Özeren et al., 2025), et la projection lexicale bilingue (Remy et al., 2024; Sakajo et al., 2025). Malgré leurs différences méthodologiques, ces approches adaptent généralement les plongements par le biais de mécanismes de mise à jour partagés appliqués uniformément à travers le vocabulaire lors du transfert de langue.

Cependant, tous les tokens ne nécessitent pas le même degré d'ajustement sémantique lors de l'adaptation interlingue. Les travaux antérieurs ont observé que la performance du transfert interlingue varie considérablement d'une langue à l'autre et d'une tâche à l'autre (Lauscher et al., 2020; Ebrahimi et al., 2022). Des études récentes suggèrent en outre que les tokens rares ou peu entraînés peuvent rester mal représentés même après les procédures d'entraînement standard, entraînant un comportement en aval instable ou dégradé (Land et Bartolo, 2024; Chizhov et al., 2024). Comme l'illustre la Figure 1, le token amharique "Doro Wat" et le token somali "Soor" peuvent n'apparaître que quelques fois pendant l'entraînement, les rendant difficiles à aligner par des mises à jour uniformes seules. Bien que relativement rares, de tels tokens mal alignés peuvent encore affecter de manière disproportionnée des tâches en aval telles que la reconnaissance d'entités nommées et l'inférence en langage naturel. Ces observations suggèrent que l'adaptation des plongements devrait se concentrer sélectivement sur les tokens difficiles à aligner plutôt que de traiter tous les tokens de manière égale.

Pour remédier à cette limitation, nous proposons Selective Embedding Correction (SEC), qui formule l'adaptation des plongements comme un processus de correction sélective plutôt que des mises à jour uniformes. Plus précisément, nous décomposons la correction en un terme résiduel de faible rang ajouté au plongement de base et imposons une parcimonie au niveau des tokens via un régularisateur group-lasso. Comme le montre la Figure 1, cela permet au modèle d'apprendre des vecteurs de correction ∆e qui tendent à déplacer les tokens mal alignés vers les représentations sémantiques idéales tout en laissant largement les tokens bien alignés inchangés. Cette sélectivité découle d'un compromis induit par l'objectif de parcimonie : seuls les tokens dont les gradients de tâche sont suffisamment forts pour surmonter la pénalité de parcimonie sont plus susceptibles de recevoir des corrections non nulles.

Nos contributions sont résumées comme suit :

Nous proposons SEC, un cadre qui formule l'adaptation des plongements comme un problème de correction sélective au niveau des tokens, répondant à l'observation que la difficulté d'alignement varie selon les tokens.

Nous introduisons une paramétrisation de faible rang régulée par group-lasso qui réalise une sélection de tokens pilotée par la parcimonie avec seulement environ 1% de paramètres supplémentaires.

Des évaluations approfondies sur les tâches NER, POS et NLI démontrent que SEC surpasse des références solides sur plusieurs langues peu dotées.

## 2 Travaux connexes

Pour permettre le transfert de vocabulaire inter-langues, les approches existantes initialisent généralement les plongements sous-mots, puis les affinent par un pré-entraînement adaptatif sur la langue cible.

## 2.1 Élargissement et initialisation du vocabulaire

L'initialisation des plongements est cruciale pour le transfert interlingue (Yamaguchi et al., 2024). Une ligne de travail utilise l'alignement statique, projetant les plongements de sous-mots cibles dans un espace sémantique partagé via des vecteurs de mots statiques multilingues. Des méthodes telles que WECHSEL (Minixhofer et al., 2022), FOCUS (Dobler et de Melo, 2023), UniBridge (Pham et al., 2024), et LGSE (Teklehaymanot et al., 2026) exploitent les signaux morphologiques et de niveau sous-mot sans supervision bilingue. Cependant, ces approches restent intrinsèquement statiques et ne peuvent pas corriger dynamiquement les tokens qui restent mal alignés après l'initialisation.

Une autre classe d'approches prédit dynamiquement les plongements à l'aide d'hyperréseaux entraînés pour mapper des représentations de mots externes dans l'espace de plongement du modèle, comme OFA et HYPEROFA (Liu et al., 2024; Özeren et al., 2025), ainsi que ZeTT (Minixhofer et al., 2024) dans des configurations zero-shot. Bien qu'efficaces, ces méthodes nécessitent généralement des données d'entraînement suffisantes pour apprendre des fonctions de mappage fiables, ce qui limite leur applicabilité dans des conditions de ressources extrêmement limitées.

Une troisième catégorie utilise des dictionnaires bilingues ou des ressources parallèles pour l'alignement sémantique, comme dans Trans-Tokenizer (Remy et al., 2024) et Dictionaries to the Rescue (Sakajo et al., 2025). Bien que de telles méthodes atteignent souvent de fortes performances d'alignement, leur dépendance aux ressources lexicales de haute qualité limite leur utilisation dans de nombreuses langues peu dotées.

Dans ce travail, nous adoptons UniBridge (Pham et al., 2024) comme modèle de base d'initialisation en raison de son bon équilibre entre alignement sémantique et syntaxique sans recourir à des ressources externes, fournissant une base solide pour la correction ultérieure au niveau du plongement.

## 2.2 Transfert interlinguistique efficace en termes de paramètres

Après l'initialisation, le défi consiste à adapter les modèles multilingues pré-entraînés sans surapprentissage sur des données extrêmement limitées de LRL. L'ajustement fin efficace en paramètres (PEFT) évite les mises à jour complètes du modèle en apprenant uniquement un petit nombre de paramètres spécifiques à la tâche ou à la langue (Houlsby et al., 2019). Les premières approches comme MAD-X (Pfeiffer et al., 2020) inséraient des modules adaptateurs pour capturer les connaissances spécifiques à la langue, tandis que LoRA (Hu et al., 2022) introduisait la décomposition matricielle de faible rang pour un transfert efficace.

Les travaux récents ont de plus en plus exploré des stratégies d'adaptation efficaces en paramètres structurées et sélectives. TIPA (Accou et Poelman, 2026) agrège des paramètres basés sur la typologie linguistique pour le transfert zero-shot, mais se concentre sur le partage d'espace de poids plutôt que sur la correction du désalignement au niveau des plongements. SLoRA (Ding et al., 2023) et SLTrain (Han et al., 2024) utilisent des mises à jour de rang faible et éparses, et l'amélioration de sous-réseaux éparses (Gurgurov et al., 2025) identifie des sous-réseaux critiques pour les langues sous-représentées. Bien que ces méthodes améliorent l'efficacité des poids internes, elles ne corrigent pas sélectivement les tokens difficiles à aligner dans l'espace des plongements. L'ajustement fin supervisé ciblé sur circuit (CT-SFT) (Nur'aini et al., 2026) démontre un fort transfert interlingue en mettant à jour sélectivement les têtes d'attention pertinentes pour la tâche. Cependant, sa sélection se fait au niveau du circuit, alors que notre SEC cible le niveau des tokens de plongement.

En revanche, notre travail se concentre sur la correction sélective des plongements, visant à adapter les tokens sémantiquement difficiles ou spécifiques à la langue tout en préservant les représentations déjà bien alignées.

## 3 Méthodologie

## 3.1 Formulation et aperçu

L'objectif de la SEC est d'adapter un modèle multilingue pré-entraîné à une langue cible à faibles ressources (LRL) tout en préservant son alignement interlinguistique. Étant donné un vocabulaire cible V, nous visons à apprendre une matrice de plongement E ∈ R|V |×d (d : dimension du plongement). Nous formulons le plongement e(w) pour le token w ∈ V comme une décomposition additive :

p03-01.png

où e<sub>base</sub>(w) désigne le plongement de base initialisé par une méthode d'alignement de plongements (par exemple, UniBridge (Pham et al., 2024)), et ∆e(w) est une correction apprenable.

Le principe fondamental de conception de notre méthode consiste à garantir que ∆e(w) se concentre sur l'ajustement des plongements lexicaux qui restent désalignés avec leurs positions sémantiques idéales après une adaptation multilingue conventionnelle. À cette fin, SEC combine trois mécanismes principaux : (i) une paramétrisation de faible rang qui contraint les mises à jour des plongements à un sous-espace compact, (ii) une sparsité structurée qui active sélectivement les corrections au niveau du mot, et (iii) une stratégie d'optimisation multi-objectif qui équilibre la performance de la tâche, la stabilité sémantique et la correction sélective. Ces composants sont conçus pour affiner les représentations de tokens par rapport au plongement de base initialisé. Un aperçu du cadre de la SEC est présenté à la figure 2 et ses composantes sont présentées dans les sections suivantes.

## 3.2 Paramétrisation de faible rang

Nous paramétrons la matrice de correction sémantique ∆E ∈ R<sup>|V|×d</sup> en utilisant une structure de faible rang. Ce choix de conception est motivé par le fait que l'apprentissage direct de ∆E double les paramètres de la couche de plongement, risquant un surapprentissage et un surcoût mémoire dans les scénarios à ressources limitées, surtout étant donné que la couche de plongement seule peut constituer une part substantielle des paramètres du modèle (Tavares et al., 2025). LoRA émet l'hypothèse que l'adaptation est intrinsèquement de faible rang (Hu et al., 2022), une propriété récemment validée à travers les tâches (Zhang et al., 2023). Selon le même principe, nous posons que les déplacements sémantiques lors de l'adaptation des plongements interlingues peuvent également être capturés au sein d'un sous-espace de faible dimension.

Nous décomposons la matrice de correction comme:

p03-02.png

où W<sub>A</sub> ∈ R<sup>|V|×r</sup> contient des coefficients spécifiques aux mots qui capturent des ajustements sémantiques spécifiques à la langue (r ≪ d, par exemple r = 8, d = 768), et W<sub>B</sub> ∈ R<sup>r×d</sup> est une matrice de projection partagée qui reprojette les coefficients de faible rang vers la dimension de plongement originale. Cette méthode réduit la complexité des paramètres de O(|V | · d) à O(|V | · r + r · d). Concrètement, le ratio de compression est :

p03-03.png

pour des valeurs typiques (par exemple, |V| ≈ 10<sup>5</sup>, d = 768, r = 8), ce ratio est d'environ 0,0104 + 0,00008 ≈ 1,05%, ce qui signifie que SEC ajoute seulement environ 1% de paramètres supplémentaires par rapport à la matrice de plongement complète. De plus, la contrainte de faible rang régularise implicitement le terme de correction, atténuant le surapprentissage sur les données LRL limitées.

Concernant l'initialisation, nous adoptons une stratégie d'initialisation asymétrique : W<sub>A</sub> = 0, W<sub>B</sub> ∼ N (0, σ<sup>2</sup>). Cela garantit que ∆e(w) = 0 au début de l'entraînement, préservant l'alignement interlingue codé dans le plongement de base e<sub>base</sub>, tout en permettant aux décalages spécifiques aux LRL d'émerger progressivement lors de l'adaptation spécifique à la langue.

p04-01.png

Figure 2 : Aperçu du cadre SEC. Étant donné un plongement de base e<sub>base</sub>, SEC apprend une correction résiduelle de rang faible et parcimonieuse ∆e = WAWB qui ajuste sélectivement les tokens mal alignés tout en préservant les représentations interlingues stables. La régularisation Group-Lasso encourage la parcimonie au niveau des tokens dans W<sub>A</sub>, permettant à SEC de concentrer la capacité de correction sur un petit sous-ensemble de tokens difficiles à aligner lors de l'adaptation.

## 3.3 Régularisation éparse adaptative

Cependant, la paramétrisation de faible rang seule ne permet pas de distinguer les mots nécessitant une correction. Ainsi, nous avons besoin d'activer sélectivement plutôt que d'ajuster tous les mots. Pour activer des tokens plus significatifs spécifiques à la langue, nous imposons une pénalité de lasso de groupe (Yuan et Lin, 2006) sur les lignes de W<sub>A</sub>.

p04-02.png

où W<sub>A</sub>(w) ∈ R<sup>r</sup> désigne la ligne correspondant au token w. Puisque chaque ligne détermine si le token associé participe à l'espace de correction, la pénalité ℓ<sub>2</sub> par ligne encourage une sparsité structurée au niveau du token. Par conséquent, la plupart des tokens restent presque inchangés, tandis que seul un sous-ensemble restreint reçoit des mises à jour substantielles.

Le comportement sélectif peut être compris via la mise à jour du gradient proximal :

p04-03.png

où prox<sub>ηλ∥·∥2</sub>(v) = max(0, 1 − ηλ/∥v∥<sub>2</sub>) v est l'opérateur de seuillage doux par groupe. Cet opérateur pousse les lignes de petite norme vers zéro, de sorte que les tokens avec de faibles gradients reçoivent des mises à jour négligeables, tandis que ceux avec de forts gradients obtiennent des corrections plus importantes. Ce compromis concentre la capacité de correction sur les tokens mal alignés tout en laissant les bien alignés largement inchangés.

## 3.4 Objectif et stratégie d'optimisation

Nous optimisons SEC avec une fonction de perte multi-objectif qui équilibre l'adaptation de la tâche, la stabilité sémantique et la parcimonie :

p04-04.png

où L<sub>MLM</sub> est la perte de modélisation de langage masqué (pré-entraînement continu standard), L<sub>KL</sub> pénalise la divergence KL par rapport à la distribution initiale de plongement pour éviter la dérive de représentation, et λ<sub>KL</sub>, λ<sub>sparse</sub> sont ajustés sur les données de validation.

Nous utilisons également des taux d'apprentissage différentiels : les plongements de base e<sub>base</sub> sont mis à jour avec un taux d'apprentissage réduit d'un facteur γ ∈ (0, 1) par rapport au taux par défaut, tandis que le terme de correction ∆e utilise le taux d'apprentissage complet. Cela ralentit les changements à la base bien alignée tout en permettant une adaptation flexible pour les corrections.

L'algorithme 1 résume la procédure d'entraînement.

## 4 Configuration expérimentale

## 4.1 Modèles de base, ensembles de données et protocole d'évaluation

Nous évaluons la SEC sur mBERT (Pires et al., 2019) et XLM-R (Conneau et al., 2020) dans le même cadre expérimental que UniBridge (Pham et al., 2024). Les langues source sont l'anglais, le chinois, le russe, l'arabe et le japonais. Pour les langues cible, nous évaluons 14 langues peu dotées de WikiANN (Rahimi et al., 2019) pour la reconnaissance d'entités nommées (NER), 9 langues peu dotées de Universal Dependencies (UD) (Nivre et al., 2016) pour l'étiquetage morpho-syntaxique (POS), et 10 langues de AmericasNLI (Ebrahimi et al., 2022) pour l'inférence en langage naturel (NLI). Conformément aux travaux antérieurs, chaque langue cible de WikiANN ne contient que 100 échantillons d'entraînement étiquetés.

Pour l'adaptation linguistique, nous utilisons des corpus monolingues collectés à partir de Wikipedia pour les langues WikiANN et UD. Suivant UniBridge, nous utilisons jusqu'à 10K échantillons monolingues pour les langues cibles en fonction de la disponibilité du corpus, et 50K échantillons pour chaque langue source. Pour les langues AmericasNLI, nous utilisons plutôt le côté monolingue des données de traduction de (Mager et al., 2021). Nous entraînons un tokeniseur SentencePiece pour chaque langue cible en utilisant son corpus monolingue correspondant.

Pour les tâches en aval, les modèles de NER sont entraînés sur les partitions d'entraînement de WikiANN de toutes les langues sources et évalués sur les ensembles de test des langues cibles. Les modèles pour l'étiquetage POS sont entraînés sur les partitions d'entraînement de la langue source UD. Pour la NLI, les modèles sont entraînés sur les partitions d'entraînement de XNLI (Conneau et al., 2018) en anglais, chinois, russe et arabe, et évalués sur les ensembles de test des langues cibles d'AmericasNLI. Nous utilisons le transfert multi-source avec un entraînement combiné des langues sources.

## 4.2 Métriques d'évaluation

Pour la NER sur WikiANN, nous rapportons le score F1 pour mesurer le chevauchement entre les étendues d'entités prédites et les étendues d'entités de référence. Pour l'étiquetage des catégories grammaticales (POS) sur UD et l'inférence en langage naturel (NLI) sur AmericasNLI/XNLI, nous rapportons l'exactitude au niveau des tokens et au niveau des instances, respectivement. Nous utilisons les mêmes partitions et métriques d'évaluation que les travaux antérieurs (Pham et al., 2024).

## 4.3 Systèmes de référence

Nous comparons SEC avec plusieurs références sous le modèle de base mBERT, y compris mBERT, MAD-X, FOCUS et UniBridge.

mBERT (Pires et al., 2019) Le BERT multilingue original sans adaptation multilingue, servant de référence non adaptée.

MAD-X (mBERT) (Pfeiffer et al., 2020) Un cadre économe en paramètres basé sur les adaptateurs qui permet un transfert interlingue au-dessus d'un modèle de base mBERT figé.

FOCUS (mBERT) (Dobler et de Melo, 2023) Une méthode d'initialisation de plongement pour spécialiser les modèles multilingues dans une langue cible.

UniBridge (mBERT) (Pham et al., 2024) Un pipeline d'alignement et d'adaptation de plongements interlingues statiques construit à partir de mBERT.

## 4.4 Détails de la mise en œuvre

Nous suivons largement la configuration d'entraînement de UniBridge pour maintenir la comparabilité. Les taux d'apprentissage et les stratégies de planification sont initialisés à partir des plages recommandées par UniBridge, avec un léger ajustement sur l'ensemble de développement de chaque tâche. Pour SEC, nous choisissons le rang r = 8 dans toutes les expériences, tandis que le poids de parcimonie λ<sub>sparse</sub> et le facteur de décroissance DLR γ sont sélectionnés en utilisant la performance de l'ensemble de développement. Une spécification complète des hyperparamètres et des plages de recherche sont fournies à l'annexe A.

## 5 Résultats et analyse

## 5.1 Résultats des tâches principales

Nous menons des expériences sur NER, l'étiquetage morpho-syntaxique et NLI. Les résultats sont présentés au tableau 1, au tableau 2 et au tableau 3, respectivement.

Globalement, SEC surpasse UniBridge en moyenne sur les trois tâches. L’amélioration la plus importante concerne le NER (tableau 1), où la SEC améliore la moyenne F1 de +9,57 % (de 37,35 % à 46,92 %). Cela met en évidence l'avantage de la correction sélective au niveau des tokens pour la reconnaissance d'entités. Sur la tâche NLI, SEC réalise une amélioration constante de +1,88% en moyenne, ce qui est attendu étant donné que cette tâche repose principalement sur la sémantique au niveau de la phrase plutôt que sur des ajustements lexicaux à grain fin. SEC améliore en outre les performances de l'étiquetage POS de +3,45 % en moyenne.

p06-01.png

Tableau 1 : Scores F1 sur 14 langues cible de WikiANN (modèle de base mBERT). Les meilleurs résultats sont indiqués en gras et les deuxièmes meilleurs résultats sont soulignés.

p06-02.png

Tableau 2 : Exactitude sur 10 langues cibles d'AmericasNLI (modèle de base mBERT). Les meilleurs résultats sont indiqués en gras et les deuxièmes meilleurs résultats sont soulignés.

p06-03.png

Tableau 3 : Exactitude sur 9 langues cibles UD (modèle de base mBERT). Les meilleurs résultats sont indiqués en gras et les deuxièmes meilleurs résultats sont soulignés.

Pour le NER, les plus grands gains sont observés en amharique (amh) et en frison septentrional (frr), où les entités ont des caractéristiques spécifiques à la langue. Le régularisateur parcimonieux corrige efficacement les sous-mots de faible fréquence ou morphologiquement complexes tout en préservant ceux bien alignés.

Bien que SEC améliore les performances moyennes sur les trois tâches, nous observons une variabilité notable des résultats d'étiquetage POS selon les langues individuelles. La SEC produit des gains substantiels pour plusieurs langues, y compris l'amharique (amh), le sindhi (sd) et le cinghalais (si), mais montre des baisses modestes pour le sanskrit (sa), le tagalog (tl) et le tatar (tt), par exemple, le sanskrit passe de 12,86 % à 11,13 %, le tt de 84,16 % à 78,42 %. Une raison est que le sanskrit (fortement fléchi) et le tatar (agglutinant) produisent des représentations sous-mot fragmentées sous les tokeniseurs standards ; avec seulement quelques milliers d'échantillons POS étiquetés, les estimations de gradient éparses peuvent devenir instables, entraînant une dégradation occasionnelle. Une autre raison est que l'interaction entre le gradient de tâche et la pénalité de parcimonie est sensible aux hyperparamètres tels que λ<sub>sparse</sub> et le taux d'apprentissage différentiel. Bien que les valeurs choisies fonctionnent bien en moyenne, les langues avec une complexité morphologique extrême peuvent bénéficier d'un réglage par langue ou d'une régularisation adaptative. Les travaux futurs pourraient explorer des mécanismes à portes ou des seuils par jeton apprenables pour mieux contrôler l'ampleur de la correction. Malgré ces fluctuations, les résultats du NER et du NLI demeurent robustes, et l'amélioration moyenne du POS confirme l'efficacité globale du SEC.

Nous évaluons également sur XLM-R (résultats complets dans l'annexe C.2). Sur XLM-R, SEC améliore modérément l'NER (+1.44%) et marginalement le POS (+0.31%), mais nuit légèrement au NLI (-1.47%). Nous attribuons ce résultat mitigé au pré-entraînement multilingue plus fort et à la tokenisation plus fine de XLM-R, qui réduisent déjà le désalignement de plongement. Ainsi, la correction sélective produit des gains plus petits et peut surrégulariser les tâches au niveau de la phrase (NLI). Au lieu de cela, ces résultats clarifient davantage les scénarios où SEC est le plus efficace : SEC apporte des gains clairs lorsque les plongements de base sont plus faibles (par exemple, mBERT) tout en ayant peu d'effet sur les modèles de base plus robustes.

Pour évaluer davantage la robustesse des améliorations observées, nous menons des analyses statistiques supplémentaires. Des expériences à cinq graines sur POS donnent un écart-type de ±0,50 sur l'exactitude moyenne, tandis que les tests t appariés entre UniBridge et SEC montrent des améliorations statistiquement significatives à la fois sur NER (p = 0,0024) et NLI (p = 0,0019). Les résultats détaillés sont fournis dans l'annexe C.1.

p07-01.png

Tableau 4 : La performance de SEC sur les tâches de NER, NLI et POS pour différentes expériences d'ablation.

## 5.2 Résultats de l'étude d'ablation

Le tableau 4 compare SEC avec ses variantes par ablation (résultats détaillés dans l'annexe C.3). La contrainte structurelle de faible rang est le composant le plus critique : sa suppression (- faible rang) entraîne des baisses de performance substantielles, en particulier sur NER et POS (plus de 5 % en moyenne), tandis que NLI reste plus robuste en raison de sa nature au niveau de la phrase. En revanche, la suppression de l'activation sélective (- L<sub>sparse</sub>) entraîne une dégradation modérée mais constante, ce qui suggère que la parcimonie concentre principalement la capacité de correction plutôt que de déterminer la performance à elle seule. L'ancrage sémantique (- L<sub>KL</sub>) fournit principalement une stabilisation, car sa suppression entraîne une dégradation modeste sur NER et NLI (1–2%), mais une baisse plus importante sur POS (-4,11%). Globalement, l'efficacité de SEC découle de sa parcimonie sélective et de sa conception à faible rang.

## 5.3 Évaluation intrinsèque de plongement

Pour évaluer directement la qualité des plongements appris, nous évaluons l'alignement sémantique interlingue en utilisant des paires de phrases parallèles. Dans les contextes peu dotés, l'évaluation intrinsèque de la qualité des plongements est difficile en raison de l'absence de bancs d'essai lexicaux fiables. Par conséquent, nous adoptons la similarité interlingue au niveau de la phrase comme un substitut pratique : si les plongements sont mieux alignés, les phrases sémantiquement équivalentes entre les langues devraient être mappées à des représentations plus proches dans l'espace de plongement partagé.

Nous effectuons cette analyse sur les mêmes 14 langues à faibles ressources utilisées dans les expériences NER. Pour chaque langue, nous construisons un ensemble de paires de phrases anglaises–langue cible (environ 10–20 paires) basé sur les données d'évaluation.

Étant donnée une phrase s, nous obtenons sa représentation h<sub>s</sub> ∈ R<sup>d</sup> en moyennant les états cachés de la couche finale de l'encodeur Transformer:

p07-02.png

où H ∈ R<sup>L×d</sup> désigne la séquence de représentations contextualisées des tokens. Pour chaque paire de phrases (s<sub>en</sub>, s<sub>target</sub>), nous calculons la similarité cosinus entre h<sub>en</sub> et h<sub>target</sub>.

p07-03.png

Tableau 5 : Similarité interlingue au niveau de la phrase comme proxy de la qualité des plongements.

Comme le montre le tableau 5, SEC améliore la similarité interlingue dans la majorité des langues, avec une augmentation globale de la similarité moyenne. Cela indique que SEC conduit à un meilleur alignement entre les phrases sémantiquement équivalentes à travers les langues, suggérant une amélioration de la qualité des plongements. Notamment, les gains sont plus prononcés dans plusieurs langues typologiquement diverses (par exemple, ang, frr, km, si), tandis que seules des diminutions mineures sont observées dans un petit nombre de cas. Globalement, ces résultats fournissent des preuves supplémentaires que SEC améliore la qualité des représentations interlingues.

## 5.4 Analyse diagnostique au niveau du token

Cette section examine si SEC remplit son objectif de conception consistant à allouer sélectivement la capacité de correction de plongement, c'est-à-dire à concentrer le terme de correction ∆e sur les tokens qui sont plus difficiles à aligner sous une adaptation linguistique uniforme, plutôt que de distribuer les mises à jour de manière uniforme sur l'ensemble du vocabulaire.

Pour identifier les tokens plus susceptibles de nécessiter une correction explicite, nous introduisons un diagnostic au niveau de la représentation qui capture le désaccord entre le plongement statique d'un token et son utilisation contextuelle. Spécifiquement, pour chaque token w, notons e(w) son plongement statique obtenu à partir de la couche de plongement après adaptation spécifique à la langue. Étant donné un contexte d'entrée, e(w) est propagé à travers les couches Transformer pour produire une représentation contextualisée h<sub>ctx</sub>(w) à la couche finale. Nous mesurons leur divergence comme suit:

p08-02.png

p08-01.png

Figure 3 : Taux d'activation de ∆e à travers les tokens regroupés par CtxGap (Faible/Moyen/Élevé) pour cinq langues représentatives (amh, crh, eml, km, so). Les tokens avec une difficulté d'alignement plus élevée (Moyen/Élevé) reçoivent des corrections plus fréquemment que ceux bien alignés (Faible).

Bien que e(w) et h<sub>ctx</sub>(w) résident à différents stades de traitement, leur divergence fournit un indicateur pratique de la difficulté d'adaptation contextuelle. Intuitivement, si un token doit être modifié plus largement dans différents contextes, cela signifie que le token est plus difficile à aligner dans des circonstances normales.

Sur la base de ce score, nous partitionnons les tokens en trois groupes (Low, Mid et High) selon leur difficulté d'alignement, et analysons comment SEC alloue la capacité de correction à travers ces groupes. Plus précisément, nous mesurons le taux d'activation du terme de correction ∆e. Comme le montre la Figure 3, les tokens des groupes Moyen et Élevé présentent systématiquement des taux d'activation plus élevés et des magnitudes de correction plus grandes à travers les langues, tandis que les tokens du groupe Faible sont rarement activés. Des résultats expérimentaux plus détaillés peuvent être trouvés dans l'Appendice C.4. Ces résultats indiquent que SEC concentre les corrections de plongement sur les tokens avec une difficulté d'alignement plus élevée, plutôt que de modifier uniformément l'espace de plongement.

## 5.5 Concentration des corrections de plongements

Pour vérifier si SEC effectue effectivement une correction sélective des plongements, nous analysons comment les vecteurs de décalage appris ∆e sont répartis sur l'ensemble du vocabulaire.

p08-03.png

Figure 4 : Distribution cumulative de la force de correction des plongements. Dans des langues représentatives, les 20 % de tokens les plus forts représentent plus de 70 % de la force de correction totale.

Pour chaque token w, nous calculons la norme ℓ<sub>2</sub> de son vecteur de correction ∆e(w), et utilisons sa norme au carré ∥∆e(w)∥<sup>2</sup><sub>2</sub> comme mesure de la force de correction. Les tokens sont ensuite classés par leur magnitude de correction. Pour plusieurs langues représentatives, nous visualisons la distribution cumulative de la force de correction, où l'axe des x correspond au k% supérieur des tokens et l'axe des y représente la proportion de la force de correction totale apportée par ces tokens. Comme le montre la Figure 4, un schéma de concentration clair apparaît : les 20% de tokens les mieux classés représentent plus de 70% de la force de correction totale à travers les langues.

Ces résultats indiquent que SEC concentre l'essentiel de sa correction sur un sous-ensemble de tokens clés, tout en n'apportant que des ajustements mineurs à la majorité des tokens.

## 5.6 Magnitudes de mise à jour contrôlées

Comme le montrent les sections 5.4 et 5.5, SEC alloue préférentiellement sa puissance de correction aux tokens mal alignés, ce qui entraîne des mises à jour très concentrées. Cependant, la sélectivité seule ne garantit pas que les tokens bien alignés ne sont pas affectés. Par conséquent, une question supplémentaire se pose : SEC évite-t-elle les mises à jour inutiles des tokens déjà bien alignés ? Pour répondre à cette question, nous comparons l'ampleur globale des mises à jour de plongement induites par l'adaptation multilingue standard et SEC sur les tokens bien alignés. Pour chaque token w, nous mesurons son changement de plongement par rapport à la norme ℓ<sub>2</sub> de l'initialisation partagée. Nous rapportons la moyenne et l'écart-type des magnitudes de mise à jour par langue.

p09-01.png

Figure 5 : Distribution des mises à jour de plongement ∥∆e(w)∥<sub>2</sub> pour les tokens bien alignés. Par rapport à l'adaptation standard, les mises à jour SEC sont systématiquement plus petites et plus concentrées.

p09-02.png

Tableau 6 : Norme ℓ<sub>2</sub> moyenne des magnitudes de mise à jour des plongements (∥∆E∥<sub>2</sub>) sur des tokens bien alignés, comparant l'adaptation standard spécifique à la langue (Std. Adapt.) et SEC à travers cinq langues.

À travers les cinq langues représentatives présentées dans le Tableau 6, SEC produit des mises à jour de plongement moyennes plus petites que l'ajustement fin standard, avec des taux de réduction allant de 19,0 % à 38,0 %. Des résultats expérimentaux plus détaillés peuvent être trouvés dans l'Appendice C.6. Au-delà des statistiques agrégées, la Figure 5 visualise la distribution des magnitudes de mise à jour pour les tokens bien alignés. Plus précisément, SEC présente une magnitude médiane plus faible et une distribution plus compacte, indiquant que les mises à jour inutilement grandes sont efficacement supprimées. Cette réduction s'aligne avec le comportement de correction sélective observé dans les Sections 5.4 et 5.5. Ensemble, ces analyses caractérisent la stratégie de mise à jour de SEC : tandis que les tokens difficiles reçoivent des corrections ciblées, les tokens bien alignés sont largement préservés. Contrairement à l'adaptation multilingue standard, qui propage uniformément les mises à jour à travers le vocabulaire, SEC limite explicitement les perturbations redondantes et inutiles, atteignant une adaptation de plongement plus ciblée et disciplinée.

## 6 Conclusion

Dans ce travail, nous avons introduit SEC, un cadre de correction sélective pour le transfert interlinguistique dans les langues à faibles ressources. Grâce à une adaptation parcimonieuse de faible rang au niveau du plongement, SEC affine sélectivement les tokens difficiles à aligner sémantiquement tout en préservant les représentations déjà alignées.

Les résultats expérimentaux sur plusieurs bancs d'essai à faibles ressources montrent que l'adaptation uniforme des plongements est souvent sous-optimale, car la difficulté d'alignement varie considérablement d'un token à l'autre. En concentrant la capacité d'adaptation sur les tokens mal alignés, SEC obtient des améliorations constantes sur diverses tâches et langues avec un faible surcoût en paramètres.

Plus généralement, nos résultats suggèrent que la sélectivité au niveau des tokens est un facteur important mais peu exploré dans l'adaptation des plongements interlingues. Nous espérons que cette perspective encouragera les recherches futures sur des mécanismes de transfert plus adaptatifs et sensibles à l'alignement pour la modélisation multilingue à faibles ressources.

## Limites

Bien que SEC améliore de manière constante le transfert interlingue dans les contextes peu dotés, plusieurs limitations persistent. Tout d'abord, l'efficacité de la correction sélective des plongements varie selon les modèles de base pré-entraînés. En particulier, nous observons des gains plus faibles sur des modèles tels que XLM-R, dont le pré-entraînement multilingue plus robuste et le vocabulaire sous-mot plus vaste peuvent déjà atténuer en partie le problème de désalignement des plongements. Cela suggère que l'avantage de la correction au niveau des tokens dépend en partie du tokeniseur sous-jacent et de la structure de l'espace de plongement.

Deuxièmement, la SEC introduit une interaction supplémentaire entre l'objectif de la tâche et le terme de régularisation de la parcimonie. En pratique, l'équilibre entre ces deux signaux peut être sensible aux hyperparamètres tels que λ<sub>sparse</sub> et le taux d'apprentissage différentiel, surtout pour les langues morphologiquement riches ou fortement fragmentées. Bien qu'une configuration partagée fonctionne bien globalement, certaines langues peuvent bénéficier d'un contrôle de la parcimonie plus adaptatif ou de stratégies d'ajustement spécifiques à la langue.

Des travaux futurs pourraient explorer des mécanismes de porte adaptative ou des seuils apprenables par token pour améliorer davantage la robustesse et la scalabilité de la correction sélective des plongements.

## Remerciements

Ce travail est soutenu par la National Natural Science Foundation of China (No. 62406151, No. 62607054).

## Notes

∗ Auteur correspondant.

1 Le code est disponible sur https://github.com/NLPioneer/SEC-EMNLP26

2 https://huggingface.co/datasets/graelo/wikipedia

## Références

Stef Accou and Wessel Poelman. 2026. TIPA: Typologically informed parameter aggregation. In Findings of the Association for Computational Linguistics: EACL 2026, pages 2253–2267, Rabat, Morocco. Association for Computational Linguistics.

Pavel Chizhov, Catherine Arnett, Elizaveta Korotkova, and Ivan P. Yamshchikov. 2024. BPE gets picky: Efficient vocabulary refinement during tokenizer training. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 16587–16604, Miami, Florida, USA. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Alexis Conneau, Ruty Rinott, Guillaume Lample, Adina Williams, Samuel Bowman, Holger Schwenk, and Veselin Stoyanov. 2018. XNLI: Evaluating cross-lingual sentence representations. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 2475–2485, Brussels, Belgium. Association for Computational Linguistics.

Ning Ding, Xingtai Lv, Qiaosen Wang, Yulin Chen, Bowen Zhou, Zhiyuan Liu, and Maosong Sun. 2023. Sparse low-rank adaptation of pre-trained language models. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 4133–4145, Singapore. Association for Computational Linguistics.

Konstantin Dobler and Gerard de Melo. 2023. FOCUS: Effective embedding initialization for monolingual specialization of multilingual models. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13440–13454, Singapore. Association for Computational Linguistics.

Abteen Ebrahimi, Manuel Mager, Arturo Oncevay, Vishrav Chaudhary, Luis Chiruzzo, Angela Fan, John Ortega, Ricardo Ramos, Annette Rios, Ivan Vladimir Meza Ruiz, Gustavo Giménez-Lugo, Elisabeth Mager, Graham Neubig, Alexis Palmer, Rolando Coto-Solano, Thang Vu, and Katharina Kann. 2022. AmericasNLI: Evaluating zero-shot natural language understanding of pretrained multilingual models in truly low-resource languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 6279–6299, Dublin, Ireland. Association for Computational Linguistics.

Daniil Gurgurov, Tanja Baeumel, Josef van Genabith, and Simon Ostermann. 2025. Sparse subnetwork enhancement for underrepresented languages in large language models. Preprint, arXiv:2510.13580.

Andi Han, Jiaxiang Li, Wei Huang, Mingyi Hong, Akiko Takeda, Pratik Kumar Jawanpuria, and Bamdev Mishra. 2024. Sltrain: a sparse plus low rank approach for parameter and memory efficient pretraining. Advances in Neural Information Processing Systems, 37:118267–118295.

Neil Houlsby, Andrei Giurgiu, Stanislaw Jastrzebski, Bruna Morrone, Quentin De Laroussilhe, Andrea Gesmundo, Mona Attariyan, and Sylvain Gelly. 2019. Parameter-efficient transfer learning for NLP. In Proceedings of the 36th International Conference on Machine Learning, volume 97 of Proceedings of Machine Learning Research, pages 2790–2799. PMLR.

Edward J Hu, yelong shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. 2022. LoRA: Low-rank adaptation of large language models. In International Conference on Learning Representations.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Sander Land and Max Bartolo. 2024. Fishing for magikarp: Automatically detecting under-trained tokens in large language models. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 11631–11646, Miami, Florida, USA. Association for Computational Linguistics.

Anne Lauscher, Vinit Ravishankar, Ivan Vulić, and Goran Glavaš. 2020. From zero to hero: On the limitations of zero-shot language transfer with multilingual Transformers. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 4483–4499, Online. Association for Computational Linguistics.

Yihong Liu, Peiqin Lin, Mingyang Wang, and Hinrich Schuetze. 2024. OFA: A framework of initializing unseen subword embeddings for efficient large-scale multilingual continued pretraining. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 1067–1097, Mexico City, Mexico. Association for Computational Linguistics.

Manuel Mager, Arturo Oncevay, Abteen Ebrahimi, John Ortega, Annette Rios, Angela Fan, Ximena Gutierrez-Vasques, Luis Chiruzzo, Gustavo Giménez-Lugo, Ricardo Ramos, Ivan Vladimir Meza Ruiz, Rolando Coto-Solano, Alexis Palmer, Elisabeth Mager-Hois, Vishrav Chaudhary, Graham Neubig, Ngoc Thang Vu, and Katharina Kann. 2021. Findings of the AmericasNLP 2021 shared task on open machine translation for indigenous languages of the Americas. In Proceedings of the First Workshop on Natural Language Processing for Indigenous Languages of the Americas, pages 202–217, Online. Association for Computational Linguistics.

Benjamin Minixhofer, Fabian Paischer, and Navid Rekabsaz. 2022. WECHSEL: Effective initialization of subword embeddings for cross-lingual transfer of monolingual language models. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3992–4006, Seattle, United States. Association for Computational Linguistics.

Benjamin Minixhofer, Edoardo Maria Ponti, and Ivan Vulić. 2024. Zero-shot tokenizer transfer. Advances in Neural Information Processing Systems, 37:46791–46818.

Joakim Nivre, Marie-Catherine de Marneffe, Filip Ginter, Yoav Goldberg, Jan Hajič, Christopher D. Manning, Ryan McDonald, Slav Petrov, Sampo Pyysalo, Natalia Silveira, Reut Tsarfaty, and Daniel Zeman. 2016. Universal Dependencies v1: A multilingual treebank collection. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 1659–1666, Portorož, Slovenia. European Language Resources Association (ELRA).

Khumaisa Nur'aini, Ayu Purwarianti, Alham Fikri Aji, and Derry Wijaya. 2026. Beyond transfer accuracy: Faithful circuits for controlled low-resource adaptation. Preprint, arXiv:2601.08146.

Enes Özeren, Yihong Liu, and Hinrich Schuetze. 2025. HYPEROFA: Expanding LLM vocabulary to new languages via hypernetwork-based embedding initialization. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 4: Student Research Workshop), pages 79–96, Vienna, Austria. Association for Computational Linguistics.

Aleksandar Petrov, Emanuele La Malfa, Philip Torr, and Adel Bibi. 2023. Language model tokenizers introduce unfairness between languages. In Advances in Neural Information Processing Systems, volume 36, pages 36963–36990. Curran Associates, Inc.

Jonas Pfeiffer, Ivan Vulić, Iryna Gurevych, and Sebastian Ruder. 2020. MAD-X: An Adapter-Based Framework for Multi-Task Cross-Lingual Transfer. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 7654–7673, Online. Association for Computational Linguistics.

Trinh Pham, Khoi Le, and Anh Tuan Luu. 2024. UniBridge: A unified approach to cross-lingual transfer learning for low-resource languages. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3168–3184, Bangkok, Thailand. Association for Computational Linguistics.

Telmo Pires, Eva Schlinger, and Dan Garrette. 2019. How multilingual is multilingual BERT? In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4996–5001, Florence, Italy. Association for Computational Linguistics.

Afshin Rahimi, Yuan Li, and Trevor Cohn. 2019. Massively multilingual transfer for NER. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 151–164, Florence, Italy. Association for Computational Linguistics.

François Remy, Pieter Delobelle, Hayastan Avetisyan, Alfiya Khabibullina, Miryam de Lhoneux, and Thomas Demeester. 2024. Trans-tokenization and cross-lingual vocabulary transfers: Language adaptation of LLMs for low-resource NLP. In First Conference on Language Modeling.

Phillip Rust, Jonas Pfeiffer, Ivan Vulić, Sebastian Ruder, and Iryna Gurevych. 2021. How good is your tokenizer? on the monolingual performance of multilingual language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 3118–3135, Online. Association for Computational Linguistics.

Haruki Sakajo, Yusuke Ide, Justin Vasselli, Yusuke Sakai, Yingtao Tian, Hidetaka Kamigaito, and Taro Watanabe. 2025. Dictionaries to the rescue: Cross-lingual vocabulary transfer for low-resource languages using bilingual dictionaries. In Findings of the Association for Computational Linguistics: ACL 2025, pages 25963–25976, Vienna, Austria. Association for Computational Linguistics.

Diogo Tavares, David Semedo, Alexander Rudnicky, and Joao Magalhaes. 2025. Language models can be efficiently steered via minimal embedding layer transformations. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 22949–22967, Suzhou, China. Association for Computational Linguistics.

Hailay Kidu Teklehaymanot, Dren Fazlija, and Wolfgang Nejdl. 2026. LGSE: Lexically grounded subword embedding initialization for low-resource language adaptation. In Proceedings of the Fifteenth Language Resources and Evaluation Conference, pages 10341–10352, Palma de Mallorca, Spain. ELRA Language Resource Association.

Daan van Esch, Tamar Lucassen, Sebastian Ruder, Isaac Caswell, and Clara Rivera. 2022. Writing system and speaker metadata for 2,800+ language varieties. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 5035–5046, Marseille, France. European Language Resources Association.

Atsuki Yamaguchi, Aline Villavicencio, and Nikolaos Aletras. 2024. An empirical study on cross-lingual vocabulary adaptation for efficient language model inference. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 6760–6785, Miami, Florida, USA. Association for Computational Linguistics.

Ming Yuan and Yi Lin. 2006. Model selection and estimation in regression with grouped variables. Journal of the Royal Statistical Society Series B: Statistical Methodology, 68(1):49–67.

Zhong Zhang, Bang Liu, and Junming Shao. 2023. Fine-tuning happens in tiny subspaces: Exploring intrinsic task-specific subspaces of pre-trained language models. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1701–1713, Toronto, Canada. Association for Computational Linguistics.

## A Hyperparamètres et détails de l'entraînement

Toutes les expériences sont menées sur les GPU NVIDIA RTX A6000. Le temps d'entraînement varie selon les langues et les tâches ; une seule langue prend généralement entre 0,5 et 2 heures. Nous présentons les hyperparamètres pour l'entraînement et l'inférence pour SEC et toutes les configurations des références dans les tableaux 7–11.

p12-01.png

Tableau 7 : L'hyperparamètre pour le processus de recherche de la taille du vocabulaire.

p12-02.png

Tableau 8 : L'hyperparamètre pour l'étape d'initialisation de plongement.

p12-03.png

Tableau 9 : La configuration de l'ajustement fin des LMs pré-entraînés sur la tâche en aval de la langue source et le transfert zero-shot vers la langue cible.

p12-04.png

Tableau 10 : Hyperparamètres pour l'adaptation linguistique. Les dimensions de l'adaptateur sont mises à l'échelle par un facteur de réduction, avec des taux d'apprentissage ajustés individuellement par langue pour tenir compte de la représentation variable dans le LM pré-entraîné.

p12-05.png

Tableau 11 : Hyperparamètres pour l'adaptation à la tâche. Comme les langues sont inégalement représentées dans les LM pré-entraînés, nous utilisons des taux d'apprentissage spécifiques à la langue pour une adaptation optimale.

## B Discussion supplémentaire

## B.1 Pourquoi se concentrer sur les langues à faibles ressources?

Bien que SEC soit techniquement applicable à toute langue, nous le positionnons spécifiquement dans le contexte peu doté car les défis qu'il aborde y sont particulièrement prononcés.

Dans les langues bien dotées, de grandes quantités de données spécifiques à la tâche permettent un ajustement fin standard pour ajuster progressivement les plongements de tokens grâce à des signaux de gradient suffisants. Cependant, dans les langues peu dotées (LRL), deux problèmes se posent :

Les plongements pré-entraînés présentent souvent un désalignement sémantique systématique dû à une exposition limitée au pré-entraînement.

Les données de tâche disponibles sont trop limitées pour effectuer en toute sécurité des mises à jour de plongement non contraintes sans surapprentissage ou distorsion des représentations bien initialisées.

La SEC est conçue précisément pour ce régime. En décomposant les plongements en une composante de base initialisée et un résidu de faible rang apprenable, et en imposant une parcimonie au niveau des tokens via une régularisation de type group-lasso, SEC permet des corrections contrôlées et sélectives. Seuls les tokens présentant une divergence contextuelle substantielle reçoivent des mises à jour, tandis que les plongements stables restent inchangés.

Algorithme 1 Procédure d'entraînement de SEC

p13-01.png

Ce mécanisme de correction est particulièrement bénéfique lorsque les données d'entraînement sont rares, car il empêche les déplacements globaux inutiles dans l'espace de plongement.

## B.2 Choix de la dimension de faible rang

Nous ne supposons pas que r = 8 soit universellement optimal dans les langues ayant des caractéristiques morphologiques ou d'écriture différentes. En fait, le choix du rang est empirique plutôt que théoriquement lié à des propriétés linguistiques spécifiques.

Dans les premières expériences, nous avons initialement introduit un vecteur résiduel de dimension complète (c'est-à-dire de même dimension que le plongement du token original). Bien que cela ait amélioré les performances, il n'était pas clair si les gains provenaient d'une correction sélective ou simplement d'une capacité accrue en paramètres. Pour mieux contrôler la capacité du modèle et isoler l'effet de la correction structurée, nous avons adopté une paramétrisation de faible rang.

Nous avons effectué un balayage hyperparamétrique sur r ∈ {4, 6, 8, 10, 12, 14, 16}. À travers les langues et les tâches, r = 8 a fourni la meilleure performance moyenne, offrant un bon équilibre entre expressivité et régularisation. Des rangs plus petits ont limité la capacité de correction, tandis que des rangs plus grands ont introduit un léger surapprentissage dans les contextes peu dotés. À titre illustratif, le tableau 12 rapporte les résultats sur la tâche NER en utilisant mBERT comme modèle de base ; des balayages analogues sur XLM-R et à travers d'autres tâches (POS, NLI) ont constamment favorisé r = 8 également, que nous adoptons donc uniformément dans toutes les expériences.

Ainsi, r = 8 doit être compris comme une valeur de compromis choisie empiriquement plutôt que comme une constante motivée linguistiquement.

p13-02.png

Tableau 12: Résultats du score F1 sur la tâche NER avec mBERT sur différentes valeurs de r. La meilleure performance est obtenue à r = 8.

## B.3 Contextes extrêmement peu dotés

Pour évaluer la robustesse du SEC avec des corpus d'adaptation plus petits, nous sous-échantillonnons les données monolingues de la langue cible à 1K et 3K phrases pour les langues sélectionnées. Le tableau 13 rend compte de la performance en aval dans ces conditions de données réduites. Les résultats montrent que SEC maintient des améliorations par rapport à la référence même avec des données sévèrement limitées, bien que les gains soient naturellement plus petits comparés à l'utilisation du corpus complet. Cela démontre l'efficacité de la méthode dans les scénarios à faibles ressources.

## C Expériences supplémentaires et étude d'ablation

## C.1 Analyse de la signification statistique

Pour évaluer davantage la robustesse, nous avons relancé les expériences POS avec cinq graines aléatoires après les expériences principales dans une configuration fixe; la moyenne et l'écart-type sont présentés dans le tableau 14 (les valeurs par langue peuvent différer des tableaux principaux). Pour NER et NLI, nous effectuons des tests t appariés entre UniBridge et SEC dans toutes les langues cibles (voir Tableau 15).

## C.2 Performance de la SEC sur XLM-R

Pour évaluer davantage l'efficacité de notre méthode SEC proposée, nous menons des expériences supplémentaires en l'appliquant au modèle de base XLM-R. Nous avons constaté que FOCUS fonctionne mal sur XLM-R et ne l'incluons donc pas dans la comparaison. Les résultats détaillés de la SEC sur XLM-R sont présentés dans les tableaux 16, 17 et 18.

p14-01.png

Tableau 13 : Scores F1 sur 14 langues cible de WikiANN avec différentes quantités de données d'adaptation monolingue en utilisant mBERT comme modèle de base. Les meilleurs résultats sont indiqués en gras.

p14-02.png

Tableau 14 : Évaluation à cinq graines de SEC sur la tâche POS avec mBERT. La moyenne et l'écart-type sont rapportés sur cinq graines aléatoires.

p14-03.png

Tableau 15 : Résultats du test t apparié comparant UniBridge et SEC à travers les langues cibles.

## C.3 Étude détaillée de l'ablation de SEC sur mBERT

Nous effectuons ensuite une étude d'ablation pour analyser les contributions individuelles des composants de SEC lorsqu'ils sont appliqués à mBERT. Les résultats sont présentés dans le tableau 19, le tableau 20 et le tableau 21.

## C.4 Statistiques de difficulté d'alignement au niveau des tokens

Pour étudier si SEC ajuste sélectivement les tokens mal alignés, nous avons analysé les statistiques d'activation de ∆e dans trois groupes mal alignés. Les résultats détaillés pour les 14 langues sont présentés au tableau 22.

## C.5 Statistiques sur la force de correction des tokens principaux

Cette annexe rapporte la contribution des 20 % de tokens les plus importants à la force totale de correction du plongement pour toutes les langues, correspondant à l'analyse de la section 5.5. Les résultats sont résumés au tableau 23.

## C.6 Statistiques de magnitude de mise à jour contrôlée

Cette annexe présente les résultats quantitatifs de l'analyse de l'ampleur de la mise à jour au §5.6. Le tableau 24 rapporte les amplitudes moyennes de mise à jour ∥∆E∥<sub>2</sub> sur les tokens bien alignés à travers toutes les langues, tandis que le tableau 25 fournit les écarts types correspondants. Ensemble, ces résultats montrent que SEC supprime les mises à jour inutiles sur les tokens bien alignés tout en préservant les corrections ciblées pour les tokens difficiles.

## C.7 Évaluation des LLM à décodeur seul

SEC obtient une performance moyenne supérieure à celle de UniBridge et de FOCUS sur Qwen2.5-3B. En particulier, la note moyenne NER passe de 4.75 avec UniBridge à 11.67 avec SEC, tandis que l'exactitude moyenne POS augmente de 22.18 à 30.33 (voir Tableau 26 et Tableau 27). Ces résultats apportent des preuves supplémentaires que la correction sélective des plongements généralise au-delà des PLM multilingues uniquement encodeurs à des architectures uniquement décodeurs.

p15-01.png

Tableau 16 : Scores F1 sur 14 langues cible WikiANN (modèle de base XLM-R). Les meilleurs résultats sont indiqués en gras et les deuxièmes meilleurs résultats sont soulignés.

p15-02.png

Tableau 17 : Exactitude sur 10 langues cibles d'AmericasNLI (modèle de base XLM-R). Les meilleurs résultats sont indiqués en gras et les deuxièmes meilleurs résultats sont soulignés.

p15-03.png

Tableau 18 : Exactitude sur 9 langues cibles UD (modèle de base XLM-R). Les meilleurs résultats sont indiqués en gras et les deuxièmes meilleurs résultats sont soulignés.

p15-04.png

Tableau 19 : Les résultats du score F1 pour SEC et ses variantes par ablation avec mBERT comme modèle de base sont rapportés sur WikiANN dans 14 langues peu dotées. Les meilleurs résultats sont indiqués en gras et les deuxièmes meilleurs résultats sont soulignés.

p15-05.png

Tableau 20 : Les résultats de l'exactitude du SEC et de ses variantes par ablation avec mBERT comme base sont rapportés sur AmericasNLI dans 10 langues peu dotées. Les meilleurs résultats sont indiqués en gras et les deuxièmes meilleurs résultats sont soulignés.

p15-06.png

Tableau 21 : Les résultats d'exactitude pour SEC et ses variantes avec ablation avec mBERT comme modèle de base sont rapportés sur le jeu de données UD à travers 9 langues peu dotées. Les meilleurs résultats sont présentés en gras et les deuxièmes meilleurs résultats sont soulignés.

p16-01.png

Tableau 22 : Taux d'activation de ∆e pour 14 langues peu dotées, avec les tokens regroupés en trois catégories de difficulté d'alignement faible, moyenne et élevée, mesurées par la disparité contextuelle (CtxGap).

p16-02.png

Tableau 23 : Contribution des 20 % de tokens les plus importants à la force totale de correction du plongement à travers toutes les langues.

p16-03.png

Tableau 24 : Norme moyenne ℓ<sub>2</sub> des magnitudes de mise à jour des plongements (∥∆E∥<sub>2</sub>) sur les tokens bien alignés sous l'adaptation standard spécifique à la langue et SEC. La réduction est calculée sur la base des valeurs moyennes ; les valeurs négatives indiquent une augmentation de la magnitude de mise à jour sous SEC.

p16-04.png

Tableau 25 : Écart-type des magnitudes de mise à jour de plongement (∥∆E∥<sub>2</sub>) sur des tokens bien alignés sous adaptation standard spécifique à la langue et SEC à travers les langues.

p16-05.png

Tableau 26: Résultats NER sur Qwen2.5-3B dans 9 langues cibles.

p16-06.png

Tableau 27 : Résultats POS de Qwen2.5-3B sur 8 langues cibles.
