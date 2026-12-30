> Machine translation (fr) of "LGSE: Lexically Grounded Subword Embedding Initialization for Low-Resource Language Adaptation" by Hailay Kidu Teklehaymanot, Dren Fazlija, Wolfgang Nejdl, https://aclanthology.org/2026.lrec-1.812/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## LGSE : Initialisation des plongements de sous-mots ancrés lexicalement pour l'adaptation linguistique des langues peu dotées

Hailay Kidu Teklehaymanot, Dren Fazlija, Wolfgang Nejdl

**Affiliations**  
Hailay Kidu Teklehaymanot, Dren Fazlija, Wolfgang Nejdl  
L3S Research Center  
Hannover, Germany  


## Résumé

L'adaptation de modèles de langage pré-entraînés à des langues peu dotées et morphologiquement riches reste un défi important. Les méthodes d'expansion de vocabulaire existantes reposent généralement sur des unités de sous-mots segmentées arbitrairement, ce qui entraîne des représentations lexicales fragmentées et la perte d'informations morphologiques critiques. Pour remédier à cette limitation, nous proposons le cadre Lexically Grounded Subword Embedding Initialization (LGSE), qui introduit une segmentation informée sur le plan morphologique pour initialiser les plongements des nouveaux tokens. Au lieu d'utiliser des vecteurs aléatoires ou des sous-mots arbitraires, LGSE décompose les mots en leurs morphèmes constitutifs et construit des plongements sémantiquement cohérents en faisant la moyenne des représentations de sous-mots préentraînés ou de morphèmes basées sur FastText. Lorsqu'un token ne peut pas être segmenté en morphèmes significatifs, son plongement est construit en utilisant des représentations de n-grammes de caractères pour capturer les informations structurelles. Pendant le pré-entraînement adaptatif à la langue, nous appliquons un terme de régularisation qui pénalise les grandes déviations des plongements nouvellement introduits par rapport à leurs valeurs initialisées, préservant l'alignement avec l'espace de plongement pré-entraîné original tout en permettant l'adaptation à la langue cible. Pour isoler l'effet de l'initialisation, nous conservons le vocabulaire et le tokeniseur du modèle pré-entraîné original et mettons à jour uniquement les nouveaux plongements pendant l'adaptation. Nous évaluons LGSE sur trois tâches de traitement automatique des langues : les systèmes de questions-réponses, la reconnaissance d'entités nommées et la classification de textes, dans deux langues morphologiquement riches et peu dotées : l'amharique et le tigrigna, pour lesquelles des ressources de segmentation morphologique sont disponibles. Les résultats expérimentaux montrent que LGSE surpasse systématiquement les méthodes de référence sur toutes les tâches, démontrant l'efficacité de l'initialisation de plongement fondée sur la morphologie pour améliorer la qualité des représentations dans les langues sous-représentées. Les ressources du projet sont disponibles.

## Mots-clés

Langues peu dotées, tokenisation sensible à la morphologie, TAL multilingue

## 1. Introduction

Les modèles de langage multilingues pré-entraînés (PLM) sont devenus fondamentaux dans le traitement automatique des langues (TAL) moderne, exploitant les séquences de tokens générées à partir d'unités au niveau des mots ou des sous-mots (Liu et al., 2024). Un exemple représentatif est XLM-R (Conneau et al., 2020), un modèle basé sur un transformeur entraîné sur plus de 100 langues en utilisant l'algorithme SentencePiece pour la segmentation en sous-mots. Bien que XLM-R utilise un vocabulaire partagé de 250K unités de sous-mots, la couverture effective moyenne des tokens par langue est relativement limitée, environ 2,5K sous-mots comparé aux modèles monolingues tels que GPT, qui utilisent typiquement des vocabulaires de l'ordre de 40K tokens (Wang et al., 2019).

Malgré leur large couverture linguistique, les PLM ont tendance à favoriser les langues riches en ressources, en particulier celles qui sont typologiquement ou orthographiquement plus proches de l'anglais (par exemple, le français, l'espagnol). En revanche, les langues morphologiquement riches comme l'allemand sont confrontées à des défis accrus de hors vocabulaire (OOV) en raison de leurs systèmes flexionnels et dérivationnels complexes (Ataman et Federico, 2018; Lample et al., 2018; Wang et al., 2019). Ces problèmes sont considérablement exacerbés pour les langues peu dotées, en particulier celles écrites dans des systèmes d'écriture non latins. Les langues basées sur le système d'écriture Ge'ez, comme l'amharique et le tigrigna, souffrent d'une couverture lexicale insuffisante et de représentations de tokens peu fiables en raison d'une combinaison de complexité orthographique spécifique au système d'écriture et de données d'entraînement minimales. Pour atténuer les problèmes de hors vocabulaire (OOV), les techniques de tokenisation sous-mot telles que l'encodage par paires d'octets (BPE), introduites par Sennrich et al. (2016), sont devenues fondamentales dans la traduction automatique neuronale (NMT) et les pipelines plus larges de TAL (Hiraoka et al., 2019; Bostrom et Durrett, 2020). Cependant, le BPE fonctionne uniquement sur la fréquence de co-occurrence des caractères et ignore la structure linguistique, fragmentant souvent des mots riches en morphologie en unités sous-mot arbitraires. Cette segmentation mine la cohérence sémantique, en particulier dans les langues agglutinantes ou templatiques. Le problème est particulièrement prononcé dans les langues sous-représentées utilisant le système d'écriture Ge'ez, telles que l'amharique et le tigrigna, où BPE brise fréquemment des unités lexicales complètes, y compris des noms complets, en fragments sans signification sémantique.

p01-patch01.png

Figure 1 : Comparaison des stratégies d'initialisation des plongements : divisions de sous-mots BPE standard vs. morphèmes fondés sur la linguistique.

Comme illustré dans la Figure 1, le mot amharique እንቁላል ('Iənqulāl', signifiant « œuf ») est décomposé en une série de sous-mots qui ne parviennent pas à préserver son intégrité morphémique. Cette fragmentation affecte négativement l'initialisation des plongements sous-mots en associant ces segments bruyants à des représentations vectorielles mal fondées ou diluées, produisant des plongements qui capturent mal le sens du mot. Par conséquent, la tokenisation morphologiquement consciente est essentielle non seulement pour une meilleure segmentation, mais comme condition préalable à une initialisation fiable et linguistiquement ancrée dans des langues morphologiquement complexes et à faibles ressources.

Les modèles multilingues comme mBERT et XLM-R, qui s'appuient sur des vocabulaires et des espaces de plongement partagés entre les langues, échouent souvent à encoder les nuances morphosyntaxiques de ces langues (Ahia et al., 2023; Wang et al., 2019). Bien que le préentraînement adaptatif à la langue (LAPT) (Chau et al., 2020) et des techniques d'apprentissage par transfert similaires visent à combler ce fossé de représentation, elles ont encore du mal lorsqu'elles sont appliquées à des systèmes d'écriture typologiquement distincts. En particulier, l'expansion du vocabulaire ou le réentraînement de la matrice de plongement avec de nouveaux tokens introduits perturbe l'alignement avec la distribution pré-entraînée, compliquant l'intégration de tokeniseurs informés linguistiquement (Dobler et de Melo, 2023; de Vries et Nissim, 2021).

Bien que des méthodes comme l'expansion de vocabulaire et l'initialisation aléatoire ou moyenne des plongements apportent un soulagement partiel, elles ne parviennent pas à restaurer l'ancrage structurel que fournissent les unités au niveau des morphèmes. Cela est particulièrement critique pour les langues morphologiquement riches, où les décisions de tokenisation et de plongement sont étroitement couplées. Comme le soulignent Mofijul Islam et al. (2022) et Limisiewicz et al. (2023), les modèles basés sur les sous-mots produisent souvent des représentations sémantiquement fragmentées et instables à travers les langues, en particulier dans les contextes peu dotés.

Pour remédier à ces limitations, nous prônons des stratégies de plongement qui s'alignent sur une tokenisation consciente de la morphologie. En respectant la structure linguistique lors de la tokenisation et de l'initialisation du plongement, de telles méthodes promettent non seulement une meilleure qualité de représentation, mais aussi une inclusion plus juste et plus efficace des langues sous-représentées dans les systèmes de TAL (Hangya et al., 2023; Teklehaymanot et al., 2025b). Nos contributions sont :

(1) Nous révélons que les plongements basés sur les sous-mots utilisés dans les modèles multilingues pré-entraînés actuels ne parviennent pas à capturer la structure morphologique des langues peu dotées et morphologiquement riches, ce qui conduit à des représentations fragmentées et sémantiquement faibles ;

(2) Nous proposons Lexically Grounded Subword Embedding Initialization (LGSE), une nouvelle stratégie qui respecte les frontières linguistiques en tirant parti de la segmentation consciente des morphèmes pour l'initialisation des plongements. Contrairement aux méthodes conventionnelles qui reposent sur des fragments de sous-mots arbitraires, LGSE crée des représentations sémantiquement cohérentes, permettant un apprentissage de représentation plus précis et robuste pour les langues sous-représentées et morphologiquement riches telles que l'amharique et le tigrigna.

(3) Nous présentons le premier banc d'essai de jeu de données annoté par des humains pour l'évaluation des tâches en aval de TAL et l'analyse de la performance des modèles dans l'identification de contenus éducatifs de haute qualité pour deux langues morphologiquement riches et sous-représentées, l'amharique et le tigrigna. Cette ressource publiquement disponible comble une lacune critique pour les langues peu dotées et fournit une base pour les recherches futures sur le transfert interlingue, la modélisation morphologique et l'IA éducative.

(4) Nous évaluons rigoureusement LGSE sur trois tâches en aval de TAL : les systèmes de questions-réponses, la reconnaissance d'entités nommées et la classification de textes, en utilisant deux langues peu dotées et morphologiquement complexes, l'amharique et le tigrigna. Comparé à des références multilingues solides, LGSE réalise des améliorations substantielles et constantes par rapport aux méthodes de plongement conventionnelles basées sur des sous-mots, démontrant l'efficacité de l'initialisation fondée sur la linguistique dans des contextes linguistiques difficiles.

## 2. Travaux connexes

## 2.1. Tokenisation basée sur les sous-mots dans les langues à faibles ressources

Les méthodes de tokenisation sous-mot telles que l'encodage par paires d'octets (BPE) et SentencePiece sont largement utilisées dans les modèles de langage multilingues pré-entraînés. Cependant, ces approches entraînent souvent une fragmentation excessive lorsqu’elles sont appliquées à des langues morphologiquement riches et à faibles ressources (Rust et al., 2021; Muller et al., 2021; Teklehaymanot et Nejdl, 2025). Cette sur-segmentation entraîne des séquences de tokens plus longues, ce qui augmente le temps d'inférence (Hofmann et al., 2022; Sun et al., 2023), élève les coûts des API (Ahia et al., 2023; Petrov et al., 2023), et dégrade les performances des tâches en aval (Bostrom et Durrett, 2020; Fujii et al., 2023). Les tokeniseurs entraînés sur des langues bien dotées produisent souvent des désaccords de segmentation dans les langues peu dotées en raison de leur manque de conscience morphologique (Sun et al., 2023).

## 2.2. Tokenisation consciente de la morphologie

La tokenisation morphologiquement consciente aborde les limites des méthodes conventionnelles de sous-mots, qui ignorent souvent les frontières des morphèmes, gonflant le nombre de tokens et dégradant les performances sur les langues richement fléchies. Des approches telles que MorphBPE (Asgari et al., 2025) et MorphPiece (Jabbar, 2023) intègrent la structure linguistique avec BPE, préservant les morphèmes et améliorant l'exactitude en aval sur plusieurs langues. Les tokeniseurs coréens conscients des morphèmes améliorent les performances syntaxiques (Park et al., 2020), tandis que MORSED (Goot et al., 2025) et les tokeniseurs hybrides turcs (Bayram et al., 2025) surpassent BPE sans sacrifier la compression ou la fidélité sémantique. MoVoC (Teklehaymanot et al., 2025a) démontre des gains pour les langues à écriture ge'ez à faibles ressources. Les analyses de fertilité des tokens révèlent une "taxe de tokens" systématique sur les langues morphologiquement complexes, soulignant les avantages d'efficacité et d'équité de la tokenisation consciente de la morphologie.

## 2.3. Expansion du vocabulaire et initialisation du plongement

L'expansion du vocabulaire est une stratégie courante pour adapter des modèles pré-entraînés à des langues sous-représentées, en particulier lorsque le vocabulaire de base manque de couverture pour les systèmes d'écriture non latins ou les structures spécifiques à la langue (Conneau et al., 2020; Downey et al., 2024; Pfeiffer et al., 2020). Les modèles pré-entraînés utilisent généralement un vocabulaire fixe d'environ 50K tokens (Ushio et al., 2023), qui ne parvient souvent pas à représenter adéquatement les langues morphologiquement riches ou les langues peu dotées.

Pour traiter les problèmes de hors vocabulaire (OOV), les méthodes d'initialisation de plongement visent à exploiter les représentations pré-entraînées. Liu et al. (2021) proposent de synthétiser les plongements OOV en utilisant les informations sous-mot et hypermot. UniBridge aligne les tokens non chevauchants entre les langues via les plongements syntaxique et sémantique afin d'améliorer le transfert interlingue (Pham et al., 2024). EVALM atténue le surapprentissage en initialisant les nouveaux tokens avec des traductions de langues bien dotées (InitHRL) et en appliquant une régularisation lors de l'ajustement fin (Nag et al., 2023).

Des travaux récents ont également exploré l'expansion du vocabulaire dans les modèles de type décodeur uniquement tels que LLaMA 2 et 3 afin d'améliorer les performances génératives dans un contexte peu doté (Balachandran, 2023; Larcher et al., 2023; Lin et al., 2024; Cui et al., 2023; Fujii et al., 2024; Choi et al., 2024b; Nag et al., 2025). Ces approches ajoutent généralement des sous-mots en fonction de la fréquence et continuent le pré-entraînement ou le réglage fin avec des données d'instruction. Bien qu'efficaces pour réduire la surcharge des tokens et améliorer la fluidité, elles reposent souvent sur des méthodes d'ajout et d'initialisation de sous-mots naïves qui ne tiennent pas compte de la structure linguistique. Par exemple, Balachandran (2023) et Cui et al. (2023) introduisent des tokens supplémentaires pour le tamoul et le chinois en utilisant une initialisation simple, tandis que Fujii et al. (2024) adaptent LLaMA 2 pour le japonais par le biais d'un pré-entraînement interlingue. De même, Choi et al. (2024a) et Nguyen et al. (2024) étendent la couverture au coréen et aux langues d'Asie du Sud-Est. Cependant, ces méthodes n'abordent pas explicitement la fragmentation ou n'intègrent pas l'alignement morphologique dans leurs stratégies de tokenisation.

## 2.4. Alignement des plongements linguistiquement éclairé

Plusieurs études ont exploré les stratégies de réinitialisation et d'alignement des plongements qui intègrent la sémantique interlingue. WECHSEL (Minixhofer et al., 2022) associe de nouveaux sous-mots à des mots sémantiquement similaires en utilisant un alignement vectoriel multilingue. Bien qu'il améliore le transfert zero-shot, il traite les sous-mots comme des unités atomiques et néglige la structure morphologique. OFA (Liu et al., 2024) introduit la factorisation de matrice pour compresser l'espace de plongement pour une adaptation évolutive, mais il ignore également les motifs internes aux langues. Il a été démontré que l'augmentation du vocabulaire spécifique à la langue améliore les tâches syntaxiques dans les langues peu dotées (Chau et al., 2020), et Mundra et al. (2024) fournissent une analyse comparative des méthodes d'initialisation des plongements. Néanmoins, les approches existantes négligent largement la segmentation basée sur les morphèmes et n'exploitent pas la composition morphologique pour l'initialisation des plongements.

## 3. Énoncé du problème

Les modèles multilingues pré-entraînés tels que mBERT et XLM-R utilisent un vocabulaire de sous-mots V partagé entre plusieurs langues L = {L<sub>1</sub>, L<sub>2</sub>,..., L<sub>m</sub>}. Pour un mot w ∈ L<sub>i</sub>, un tokeniseur T le segmente en sous-mots T (w) = [s<sub>1</sub>, s<sub>2</sub>, . . . , s<sub>n</sub>], où chaque sous-mot s<sub>i</sub> ∈ V est associé à un plongement pré-entraîné e<sub>i</sub> ∈ R<sup>d</sup>. Cependant, cette segmentation des sous-mots ne s'aligne souvent pas avec la véritable structure morphémique du mot M(w) = [m<sub>1</sub>, m<sub>2</sub>,..., m<sub>k</sub>], où chaque m<sub>j</sub> représente un morphème linguistiquement significatif.

Ce désalignement est particulièrement problématique pour les langues morphologiquement riches et peu dotées, conduisant à des représentations sémantiques sous-optimales et à une généralisation plus faible sur les tokens jamais vus ou peu fréquents.

## 4. Expansion et initialisation du vocabulaire

Cette section introduit deux approches clés pour améliorer l'initialisation des plongements pour les langues morphologiquement riches et peu dotées. La section 4.1 présente le cadre Lexically Grounded Subword Embedding Initialization Framework (LGSE) qui exploite les représentations sémantiques au niveau des sous-mots de fastText (Bojanowski et al., 2017) pour initialiser les plongements des tokens alignés sur les morphèmes. Cette méthode garantit que les vecteurs initialisés capturent des motifs morphologiques et sémantiques significatifs, en s'alignant sur la structure interne de la langue. Dans la section 4.2, nous décrivons l'initialisation des plongements pour les nouveaux tokens morphologiquement ancrés, qui traite les scénarios hors vocabulaire (OOV) en générant des plongements pour les nouvelles unités basées sur les morphèmes en utilisant des stratégies de composition informées par la structure morphologique et la sémantique distributionnelle. Ensemble, ces stratégies visent à améliorer la couverture du vocabulaire, la cohérence sémantique et la qualité de la représentation dans les langues morphologiquement complexes à faibles ressources.

## 4.1. Initialisation du plongement de sous-mots ancré lexicalement (LGSE)

Disposant d'un tokeniseur morphologiquement sensible et de plongements FastText pré-entraînés, nous représentons un nouveau token t segmenté en morphèmes M(t) = [m<sub>1</sub>, m<sub>2</sub>, . . . , m<sub>k</sub>]. Chaque morphème m<sub>j</sub> est ensuite représenté par un ensemble de n-grammes de caractères

p04-01.png

Chaque n-gramme g possède un plongement FastText associé f<sub>g</sub> ∈ R<sup>d</sup>. Le plongement pour le morphème m<sub>j</sub> est calculé comme la moyenne de ses plongements de n-grammes constitutifs.

p04-02.png

tandis que le plongement initial du token e<sub>t</sub> est obtenu en faisant la moyenne de tous les plongements de morphèmes, c'est-à-dire,

p04-03.png

Pour aligner l'espace de plongement FastText avec l'espace de plongement du modèle pré-entraîné, une projection linéaire apprise W ∈ R<sup>d×d</sup> est appliquée, c'est-à-dire,

p04-04.png

## 4.2. Initialisation des plongements pour les nouveaux tokens sous-mots lexicalement ancrés

Nous initialisons le plongement pour un nouveau token comme la moyenne de ses plongements de morphèmes calculés via un pooling basé sur FastText :

p04-05.png

où m<sub>j</sub><sup>aligned</sup> sont les plongements de morphèmes après projection. Pour les tokens sans segmentation morphémique ou plongements connus, nous initialisons par échantillonnage à partir d'une distribution normale multivariée estimée à partir de plongements pré-entraînés existants :

p04-06.png

où µ et Σ sont la moyenne et la matrice de covariance des plongements pré-entraînés. Pour éviter une déviation excessive des nouveaux plongements par rapport à leur initialisation lors d'un pré-entraînement continu ou d'un ajustement fin, nous appliquons la perte de régularisation

p04-07.png

où µ est le vecteur de plongement initial (par exemple, issu de la projection fastText), et λ contrôle la force de la régularisation, en équilibrant stabilité et adaptabilité.

## 5. Pré-entraînement adaptatif aux langues (LAPT)

Pour améliorer les performances du modèle XLM-R sur des langues morphologiquement complexes et peu dotées telles que le tigrigna et l'amharique, nous nous éloignons des approches basées sur les sous-mots qui utilisent des vocabulaires BPE, tels que FOCUS (Dobler et de Melo, 2023). À la place, nous initialisons la couche de plongement avec des représentations ancrées lexicalement, dérivées d'un tokeniseur sensible à la morphologie, entraîné sur des corpus annotés linguistiquement. Ce tokeniseur segmente le texte en morphèmes, préservant les structures lexicales et grammaticales significatives de la langue, contrairement aux unités de sous-mots arbitraires.

Nous employons le pré-entraînement adaptatif aux langues (LAPT) avec un objectif de modélisation de langage masqué (MLM) au niveau des morphèmes, en initialisant la couche de plongement avec des représentations sensibles aux morphèmes issues de corpus annotés afin de préserver l'intégrité linguistique des langues cibles. Pour l'amharique, nous utilisons le corpus CC100 (133M tokens), précédemment utilisé dans le pré-entraînement de XLM-R (Conneau et al., 2020), tandis que pour le tigrigna, nous nous appuyons sur les données de (Gaim et al., 2021), totalisant environ 0,5 Go. Les hyperparamètres pour les deux langues sont cohérents, comme détaillé dans le tableau 1.

Nous conservons les paramètres de l'encodeur XLM-R pré-entraîné {L<sub>1</sub>, L<sub>2</sub>, . . . , L<sub>n</sub>} et adaptons uniquement la couche de plongement E, en l'initialisant avec un vocabulaire spécifique à la langue V<sub>morph</sub> adapté à chaque langue cible. Le pré-entraînement est effectué sur des corpus monolingues de tigrigna et d'amharique, en appliquant une probabilité de masquage dynamique de 15 % à des séquences qui sont soit tronquées, soit complétées pour une longueur maximale de 256 tokens.

## 6. Configuration expérimentale

Nos expériences sont menées en utilisant le modèle encodeur multilingue XLM-R (Conneau et al., 2020) comme architecture de base. XLM-R est sélectionné pour ses performances de transfert interlingue éprouvées et son utilisation étendue dans la recherche en TAL multilingue. Son tokeniseur SentencePiece découplé permet une intégration simple de tokens au niveau des morphèmes sans modifier l'architecture sous-jacente du modèle. Pour garantir une comparaison équitable et la reproductibilité, toutes les expériences utilisent la version de base de XLM-R et maintiennent des hyperparamètres cohérents à la fois pour les modèles de référence et ceux améliorés par LGSE.

Le modèle contient environ 125 millions de paramètres. L'entraînement a été effectué sur un seul GPU avec 4 cœurs CPU et 46 Go de RAM, chaque exécution se voyant allouer jusqu'à 24 heures GPU sur un GPU d'architecture Ampere. L'environnement de calcul a été géré à l'aide d'Anaconda pour assurer la cohérence et la reproductibilité.

## 6.1. Tokenisation hybride informée par la linguistique

Nous adoptons une stratégie de tokenisation morphologiquement informée proposée dans MoVoC (Teklehaymanot et al., 2025a) pour segmenter les mots en morphèmes lexicalement fondés en utilisant une analyse morphologique supervisée appliquée aux corpus monolingues P<sub>am</sub> (amharique) et P<sub>ti</sub> (tigrigna). Contrairement aux tokeniseurs conventionnels qui s'appuient uniquement sur une segmentation de sous-mots basée sur la fréquence, l'approche respecte les limites linguistiques pour préserver l'intégrité morphologique. Pour construire un vocabulaire à la fois linguistiquement significatif et computationnellement efficace, nous combinons des tokens de morphèmes à haute fréquence avec des unités de sous-mots apprises via l'encodage par paires d'octets (BPE). Un hyperparamètre r ∈ [0, 1] contrôle le ratio de tokens de morphèmes, donnant un vocabulaire hybride :

p05-02.png

Tableau 1: Réglages des hyperparamètres utilisés pour le pré-entraînement ultérieur avec la tokenisation et le réglage fin sensibles aux morphèmes.

p05-01.png

La tokenisation se déroule en deux étapes : (i) les mots sont d'abord segmentés en morphèmes; (ii) BPE est ensuite appliqué à l'intérieur de chaque morphème, empêchant les fusions à travers les limites du morphème.

Formellement, pour un mot w = m<sub>1</sub>m<sub>2</sub> · · · m<sub>k</sub>, la sortie du tokeniseur est :

p05-03.png

Ce BPE conscient de la morphologie constitue le socle de notre cadre Lexically Grounded Subword Embedding Initialization (LGSE). En alignant les plongements avec des morphèmes et des sous-mots interprétables linguistiquement, LGSE atténue la fragmentation sémantique et le bruit introduits par des divisions de sous-mots arbitraires, produisant ainsi des représentations qui capturent mieux la richesse morphologique des langues sous-représentées. Pour une efficacité pratique, nous appliquons le tokeniseur pré-entraîné MoVoC (Teklehaymanot et al., 2025a) à nos corpus parallèles et monolingues du projet No Language Left Behind (NLLB) (Fan et al., 2021) pour l'amharique et le tigrigna, générant des séquences tokenisées avec des unités de sous-mots informées morphologiquement.

## 6.2. Systèmes de référence

Pour évaluer l'efficacité de notre approche LGSE proposée, nous la comparons à plusieurs bases de référence solides. Dans tous les cas, les couches de l'encodeur XLM-R d'origine restent figées pendant l'initialisation afin d'isoler l'effet des stratégies de plongement. Tous les modèles subissent ensuite un préentraînement adaptatif linguistique (LAPT) dans des paramètres identiques pour plus d'équité.

XLM-R prêt à l'emploi : le modèle XLM-R non modifié est utilisé dans un cadre zero-shot sans aucun entraînement supplémentaire. Cette référence fournit un point de comparaison pour évaluer les capacités de transfert inhérentes du modèle pré-entraîné dans nos langues cibles.

XLM-R + LAPT : le vocabulaire et les plongements d'origine de XLM-R sont conservés, et le modèle est ensuite adapté en utilisant le pré-entraînement adaptatif à la langue sur des données monolingues de la langue cible. Ceci mesure les gains de LAPT seul sans modifier le tokeniseur ou les plongements.

Initialisation aléatoire pour les tokens nouvellement ajoutés + LAPT : Lors de l'expansion du vocabulaire avec des tokens morphologiquement fondés, seuls les plongements de ces nouveaux tokens sont initialisés aléatoirement, tandis que les plongements pré-entraînés et les paramètres de l'encodeur restent inchangés. Chaque nouveau vecteur de plongement est échantillonné à partir d'une distribution gaussienne estimée à partir de la matrice de plongement d'origine :

p06-01.png

où µ et Σ sont la moyenne empirique et la covariance des plongements d'origine. Cette référence isole la contribution de l'initialisation linguistiquement informée en la comparant à une stratégie d'initialisation purement aléatoire et statistiquement cohérente.

Initialisation basée sur les sous-mots (FOCUS) + LAPT : Nous adoptons FOCUS (Dobler et de Melo, 2023), une méthode de raffinement de plongement au niveau des sous-mots qui calcule des combinaisons pondérées de tokens de sous-mots pré-entraînés et chevauchants en utilisant Sparsemax. Cela améliore les représentations pour les tokens rares ou non vus sans modifier le tokeniseur ou le vocabulaire d'origine.

Lexically Grounded Subword Embedding Initialization (LGSE) + LAPT : Notre approche proposée combine une tokenisation sensible à la morphologie avec une initialisation de plongement basée sur des plongements de morphèmes dérivés de FastText, alignés via une couche de projection apprise. Cette stratégie linguistiquement informée atténue la surfragmentation et améliore la couverture des mots morphologiquement riches, améliorant ainsi la qualité de la représentation pour les langues à faibles ressources.

## 7. Évaluation

Nous évaluons notre tokenisation sensible à la morphologie en comparant l'efficacité de la tokenisation, la fertilité des tokens et la latence d'inférence avec le BPE standard pour l'amharique et le tigrigna. De plus, nous évaluons nos modèles proposés sur une gamme de tâches de TAL en aval à travers ces deux langues morphologiquement riches et peu dotées qui utilisent le système d'écriture Ge'ez : l'amharique et le tigrigna. Ces langues ont été sélectionnées en raison de la disponibilité de données supervisées, annotées morphologiquement, ainsi que de jeux de données d'évaluation soigneusement sélectionnés. Nous menons des expériences sur trois tâches clés : la classification de textes, les systèmes de questions-réponses et la reconnaissance d'entités nommées. Les hyperparamètres utilisés pour toutes les tâches d'évaluation sont présentés dans le tableau 1.

Classification de textes : Nous nous attaquons à la tâche d'assigner des étiquettes prédéfinies à des textes d'entrée, avec un focus spécifique sur l'évaluation de la qualité du contenu éducatif.

Jeu de données de classification de la qualité éducative : Pour soutenir cette tâche, nous introduisons un nouveau banc d'essai comprenant 2 500 échantillons annotés par des humains en amharique et en tigrinya. L’ensemble de données a été élaboré en étroite collaboration avec les communautés linguistiques locales afin d’en assurer la pertinence culturelle et linguistique. La collecte de données s'est déroulée en deux étapes : au départ, un ensemble diversifié de textes a été tiré de matériels éducatifs accessibles au public, y compris des manuels et des billets de blog ; par la suite, chaque texte a été annoté sur une échelle de 1 à 6 reflétant la qualité éducative perçue. Des statistiques complètes sur le jeu de données et des exemples illustratifs seront fournis dans les annexes dans la version finale. Pour l'apprentissage et l'évaluation des modèles, l'ensemble de données a été soigneusement sélectionné et divisé en 80 % pour l'apprentissage, 10 % pour le développement et 10 % pour les tests.

Reconnaissance d'entités nommées (NER) : Nous réalisons des expériences de NER en utilisant les partitions équilibrées train-dev-test du jeu de données MasakhaNER (Adelani et al., 2021) pour l'amharique et pour le jeu de données NER du tigrigna (Yohannes et Amagasa, 2022), où aucune partition officielle n'est fournie, nous créons une partition cohérente en divisant aléatoirement les données en 80 % pour l'entraînement, 10 % pour l'ensemble de développement et 10 % pour l'ensemble de test. La sélection du modèle est basée sur les performances de l'ensemble de développement, et les résultats finaux sont rapportés sur l'ensemble de test.

Systèmes de questions-réponses (QA) : la performance des systèmes de questions-réponses est évaluée sur le jeu de données équilibré TIGQA avec partitions train-dev-test (Teklehaymanot et al., 2024), qui contient des paires de questions-réponses annotées par des experts en tigrigna. Pour l'amharique, nous utilisons le jeu de données AmQA, partitions train-dev-test (Taffa et al., 2024), développé pour le benchmarking de QA en contexte de faible ressource. Les résultats finaux sont rapportés sur l'ensemble de test pour les jeux de données QA amharique et tigrigna. Nous rapportons les scores F1 pour la NER, la QA et la classification de textes. Chaque expérience est répétée cinq fois avec différentes graines aléatoires. Nous rapportons la moyenne et l'écart-type des résultats. Les configurations d'entraînement complètes et les hyperparamètres sont présentés dans le Tableau 1.

Tableau 2 : Performance de XLM-R sur trois tâches de TAL en tigrigna et en amharique. Le score F1 est utilisé pour QA et NER ; l'exactitude est utilisée pour TC. Tous les résultats sont rapportés comme moyenne ± écart-type sur cinq exécutions. La meilleure performance par tâche est mise en évidence en gras.

p07-01.png

Nous comparons notre approche aux références mentionnées à la section 6.2.

Contrairement à ces références, notre méthode (LGSE) intègre explicitement la structure au niveau des morphèmes, que nous estimons essentielle pour capturer la sémantique profonde des langues morphologiquement complexes telles que l'amharique et le tigrigna.

## 8. Résultats et discussion

Les résultats du tableau 2 démontrent une amélioration claire et cohérente des performances lors de l'application de nos méthodes proposées dans les trois tâches au modèle XLM-R.

## 8.1. Performance de référence

Le modèle XLM-R prêt à l'emploi donne les performances les plus faibles sur toutes les tâches. Ceci est attendu, car le modèle n'a pas été adapté aux langues ou domaines spécifiques impliqués. Par exemple, il obtient un score F1 moyen de QA de 66.35 et un score F1 de NER de 68.30, indiquant une capacité limitée à généraliser au tigrigna et à l'amharique sans adaptation supplémentaire.

## 8.2. Impact du pré-entraînement adaptatif aux langues (LAPT)

L'application du préentraînement adaptatif à la langue (LAPT) améliore considérablement les performances dans toutes les tâches. Les scores QA et NER augmentent d'environ 6 à 7 points de pourcentage en moyenne, ce qui confirme l'avantage d'un préentraînement continu sur des données propres à la langue pour les scénarios à faibles ressources.

## 8.3. Effet des méthodes d'initialisation de plongement

Au-delà de LAPT, nous examinons l'impact de différentes méthodes d'initialisation des plongements sous-mot : Aléatoire, FOCUS et notre méthode proposée d'initialisation des plongements sous-mot ancrée lexicalement (LGSE). La configuration FOCUS + LAPT surpasse la configuration aléatoire + LAPT de référence, atteignant un score QA F1 de 76,65 et un score NER F1 de 77,80. Cela indique que des représentations de sous-mots plus informées peuvent conduire à une meilleure convergence et à des performances améliorées.

## 8.4. Efficacité de la LGSE et impact entre les langues

La méthode proposée, LGSE + LAPT, qui intègre le pré-entraînement adaptatif à la langue avec l'initialisation des plongements de sous-mots ancrés lexicalement (LGSE), obtient les meilleures performances globales, avec un score F1 QA de 78,25, une exactitude TC de 76,50 et un score F1 NER de 79,20. LGSE utilise un tokeniseur sensible aux morphèmes qui capture des unités linguistiquement significatives, offrant des représentations améliorées pour les langues riches en morphologie et peu dotées telles que l'amharique et le tigrigna. Contrairement aux approches conventionnelles basées sur les sous-mots, cette méthode s'aligne sur la structure morphologique sous-jacente de ces langues, améliorant ainsi la fidélité sémantique et réduisant les erreurs de segmentation.

Notre analyse révèle en outre que le chevauchement du vocabulaire joue un rôle non négligeable dans le transfert de plongements interlingues. Malgré l'absence du tigrigna dans les corpus de pré-entraînement, nous observons environ 1 280 morphèmes partagés avec l'amharique, largement motivés par l'alternance codique plutôt que par une similarité linguistique stricte. Bien que ce chevauchement facilite le transfert partiel, il introduit également une dérive sémantique potentielle. Pour traiter les morphèmes rares et hors vocabulaire, LGSE exploite les plongements de n-grammes de caractères basés sur FastText, permettant des représentations compositionnelles et une initialisation robuste, essentielles pour améliorer la généralisation dans les contextes peu dotés.

Impact interlinguistique. Bien que l'amharique bénéficie de ressources relativement plus importantes, LGSE réduit considérablement l'écart de performance avec le tigrigna. Cette amélioration souligne l'efficacité des stratégies de tokenisation et de plongement informées linguistiquement pour soutenir la généralisation interlingue dans des conditions de contraintes de ressources sévères, en particulier pour les langues morphologiquement complexes.

## 8.5. Métriques et efficacité de la tokenisation

Comme mentionné dans la Section 6.1, pour évaluer l'utilité pratique de notre approche de tokenisation, nous adoptons le tokeniseur pré-entraîné MoVoC (Teklehaymanot et al., 2025a) pour les corpus amharique et tigrigna du projet No Language Left Behind (NLLB) (Fan et al., 2021). Pour mettre en évidence les avantages de notre approche, nous fournissons des exemples illustratifs de tokenisation comparant notre méthode morphologique avec le BPE conventionnel. Par exemple, la phrase tigrigna : « ሰላም ንኩሉ ፍጡር » (selam nəkulufət'ur) est tokenisée en 21 tokens en utilisant la BPE standard, tandis que notre approche consciente de la morphologie produit seulement 6 tokens, préservant les morphèmes et réduisant la sur-segmentation. Nous définissons la Fertilité des Tokens (TF) comme

p08-01.png

Un TF plus faible indique moins de tokens redondants par mot.

De plus, nous mesurons la latence d'inférence (IL) sur différents budgets de calcul pour évaluer les compromis d'efficacité. Notre analyse montre systématiquement que la tokenisation sensible à la morphologie réduit les longueurs de séquence, diminue le TF et diminue l'IL, démontrant à la fois l'efficacité computationnelle et l'utilité pratique dans les langues peu dotées riches en morphologie.

## 9. Conclusion

Nous proposons un cadre d'initialisation des plongements sous-mots ancrés lexicalement (LGSE) pour les langues morphologiquement riches et peu dotées, en nous concentrant sur l'amharique et le tigrigna. En combinant la tokenisation sensible aux morphèmes avec des plongements compositionnels basés sur FastText et le pré-entraînement adaptatif à la langue (LAPT), LGSE améliore constamment les performances sur plusieurs tâches en aval. Ces résultats soulignent les avantages de l'incorporation de la structure lexicale et morphologique dans les modèles multilingues de TAL.

## 10. Considérations éthiques et limites

Limites et travaux futurs. Bien que le cadre proposé démontre des améliorations prometteuses, il présente plusieurs limitations. Premièrement, il dépend de ressources annotées morphologiquement, qui restent rares pour de nombreuses langues à faibles ressources, ce qui limite son applicabilité dans des contextes véritablement multilingues. Deuxièmement, la conception actuelle cible les architectures à base d'encodeurs telles que XLM-R, limitant l'intégration directe avec des modèles à base de décodeurs ou de séquence à séquence largement utilisés en traduction automatique et dans d'autres tâches génératives. Troisièmement, l'incorporation de l'initialisation des plongements sous-mot ancrés lexicalement introduit un surcoût computationnel par rapport aux méthodes de segmentation sous-mot basées sur la fréquence, ce qui peut impacter la scalabilité pour des vocabulaires très volumineux ou des environnements de déploiement peu dotés.

Comme travail futur, nous prévoyons d'étendre le cadre aux architectures basées sur le décodeur et sur l'encodeur–décodeur, permettant son utilisation dans la traduction automatique et la modélisation générative. De plus, nous avons l'intention d'étudier les stratégies de remplacement versus d'expansion du vocabulaire dans ces configurations afin de mieux comprendre leurs compromis en termes d'efficacité et de performance à travers diverses familles de langues.

Considérations éthiques. Ce travail utilise uniquement des ensembles de données accessibles au public, toutes les sources étant correctement citées pour assurer la transparence. ChatGPT n'a été utilisé que pour le paraphrasage et la clarté du langage, aucun contenu scientifique n'a été généré. Les jeux de données annotés, les modèles et le code en amharique et en tigrigna seront publiés sous une licence de libre accès pour soutenir l'équité et l'inclusivité de la recherche. Aucune information personnellement identifiable (PII) ou contenu sensible n'est impliqué. Toutes les activités de recherche respectent les lignes directrices éthiques établies pour le TAL, en tenant compte de la sensibilité linguistique et culturelle dans les communautés linguistiques sous-représentées. Notre objectif est de promouvoir le développement responsable et inclusif du TAL interlingue.

## 11. Remerciements

Cette recherche a été soutenue par le Service allemand d'échanges universitaires (DAAD) par le biais du programme Hilde Domin (financement n ° 57615863).

## Notes

1 https://hailaykidu.github.io/LGSE-Project-/

## 12. Références bibliographiques

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, et al. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

Orevaoghene Ahia, Sachin Kumar, Hila Gonen, Jungo Kasai, David Mortensen, Noah Smith, and Yulia Tsvetkov. 2023. Do all languages cost the same? tokenization in the era of commercial language models. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 9904–9923, Singapore. Association for Computational Linguistics.

Ehsaneddin Asgari, Yassine El Kheir, and Mohammad Ali Sadraei Javaheri. 2025. Morphbpe: A morpho-aware tokenizer bridging linguistic complexity for efficient llm training across morphologies. arXiv preprint arXiv:2502.00894.

Duygu Ataman and Marcello Federico. 2018. Compositional representation of morphologically-rich input for neural machine translation. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 305–311, Melbourne, Australia. Association for Computational Linguistics.

Abhinand Balachandran. 2023. Tamil-llama: A new tamil language model based on llama 2. arXiv preprint arXiv:2311.05845.

M Ali Bayram, Ali Arda Fincan, Ahmet Semih Gümüş, Sercan Karakaş, Banu Diri, Savaş Yıldırım, and Demircan Çelik. 2025. Tokens with meaning: A hybrid tokenization approach for nlp. arXiv preprint arXiv:2508.14292.

Piotr Bojanowski, Edouard Grave, Armand Joulin, and Tomas Mikolov. 2017. Enriching word vectors with subword information. Transactions of the association for computational linguistics, 5:135–146.

Kaj Bostrom and Greg Durrett. 2020. Byte pair encoding is suboptimal for language model pretraining. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 4617–4624, Online. Association for Computational Linguistics.

Ethan C. Chau, Lucy H. Lin, and Noah A. Smith. 2020. Parsing with multilingual BERT, a small corpus, and a small treebank. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 1324–1334, Online. Association for Computational Linguistics.

ChangSu Choi, Yongbin Jeong, Seoyoon Park, Inho Won, HyeonSeok Lim, SangMin Kim, Yejee Kang, Chanhyuk Yoon, Jaewan Park, Yiseul Lee, HyeJin Lee, Younggyun Hahm, Hansaem Kim, and KyungTae Lim. 2024a. Optimizing language augmentation for multilingual large language models: A case study on Korean. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 12514–12526, Torino, Italia. ELRA and ICCL.

ChangSu Choi, Yongbin Jeong, Seoyoon Park, Inho Won, HyeonSeok Lim, SangMin Kim, Yejee Kang, Chanhyuk Yoon, Jaewan Park, Yiseul Lee, et al. 2024b. Optimizing language augmentation for multilingual large language models: A case study on korean. arXiv preprint arXiv:2403.10882.

Kartikay Conneau, Alexis Workshop Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Yiming Cui, Ziqing Yang, and Xin Yao. 2023. Efficient and effective text encoding for chinese llama and alpaca. arXiv preprint arXiv:2304.08177.

Wietse de Vries and Malvina Nissim. 2021. As good as new. how to successfully recycle English GPT-2 to make models for other languages. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 836–846, Online. Association for Computational Linguistics.

Konstantin Dobler and Gerard de Melo. 2023. FOCUS: Effective embedding initialization for monolingual specialization of multilingual models. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13440–13454, Singapore. Association for Computational Linguistics.

C. M. Downey, Terra Blevins, Dhwani Serai, Dwija Parikh, and Shane Steinert-Threlkeld. 2024. Targeted multilingual adaptation for low-resource language families. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 15647–15663, Miami, Florida, USA. Association for Computational Linguistics.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, et al. 2021. Beyond english-centric multilingual machine translation. Journal of Machine Learning Research, 22(107):1–48.

Kazuki Fujii, Taishi Nakamura, Mengsay Loem, Hiroki Iida, Masanari Ohi, Kakeru Hattori, Hirai Shota, Sakae Mizuki, Rio Yokota, and Naoaki Okazaki. 2024. Continual pre-training for cross-lingual llm adaptation: Enhancing japanese language capabilities. arXiv preprint arXiv:2404.17790.

Takuro Fujii, Koki Shibata, Atsuki Yamaguchi, Terufumi Morishita, and Yasuhiro Sogawa. 2023. How do different tokenizers perform on downstream tasks in scriptio continua languages?: A case study in Japanese. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 4: Student Research Workshop), pages 39–49, Toronto, Canada. Association for Computational Linguistics.

Fitsum Gaim, Wonsuk Yang, and Jong C. Park. 2021. Tlmd: Tigrinya language modeling dataset. [Dataset].

Rob van der Goot, Anette Jensen, Emil Allerslev Schledermann, Mikkel Wildner Kildeberg, Nicolaj Larsen, Mike Zhang, and Elisa Bassignana. 2025. MorSeD: Morphological segmentation of Danish and its effect on language modeling. In Proceedings of the Joint 25th Nordic Conference on Computational Linguistics and 11th Baltic Conference on Human Language Technologies (NoDaLiDa/Baltic-HLT 2025), pages 223–229, Tallinn, Estonia. University of Tartu Library.

Viktor Hangya, Silvia Severini, Radoslav Ralev, Alexander Fraser, and Hinrich Schütze. 2023. Multilingual word embeddings for low-resource languages using anchors and a chain of related languages. In Proceedings of the 3rd Workshop on Multi-lingual Representation Learning (MRL), pages 95–105, Singapore. Association for Computational Linguistics.

Tatsuya Hiraoka, Hiroyuki Shindo, and Yuji Matsumoto. 2019. Stochastic tokenization with a language model for neural text classification. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 1620–1629.

Valentin Hofmann, Hinrich Schuetze, and Janet Pierrehumbert. 2022. An embarrassingly simple method to mitigate undesirable properties of pretrained language model tokenizers. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 385–393, Dublin, Ireland. Association for Computational Linguistics.

Haris Jabbar. 2023. Morphpiece: A linguistic tokenizer for large language models. arXiv preprint arXiv:2307.07262.

Guillaume Lample, Myle Ott, Alexis Conneau, Ludovic Denoyer, and Marc'Aurelio Ranzato. 2018. Phrase-based & neural unsupervised machine translation. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 5039–5049, Brussels, Belgium. Association for Computational Linguistics.

Celio Larcher, Marcos Piau, Paulo Finardi, Pedro Gengo, Piero Esposito, and Vinicius Caridá. 2023. Cabrita: closing the gap for foreign languages. arXiv preprint arXiv:2308.11878.

Tomasz Limisiewicz, Jiří Balhar, and David Mareček. 2023. Tokenization impacts multilingual language modeling: Assessing vocabulary allocation and overlap across languages. In Findings of the Association for Computational Linguistics: ACL 2023, pages 5661–5681, Toronto, Canada. Association for Computational Linguistics.

Peiqin Lin, Shaoxiong Ji, Jörg Tiedemann, André FT Martins, and Hinrich Schütze. 2024. Mala-500: Massive language adaptation of large language models. arXiv preprint arXiv:2401.13303.

Xin Liu, Baosong Yang, Dayiheng Liu, Haibo Zhang, Weihua Luo, Min Zhang, Haiying Zhang, and Jinsong Su. 2021. Bridging subword gaps in pretrain-finetune paradigm for natural language generation. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 6001–6011, Online. Association for Computational Linguistics.

Yihong Liu, Peiqin Lin, Mingyang Wang, and Hinrich Schuetze. 2024. OFA: A framework of initializing unseen subword embeddings for efficient large-scale multilingual continued pretraining. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 1067–1097, Mexico City, Mexico. Association for Computational Linguistics.

Benjamin Minixhofer, Fabian Paischer, and Navid Rekabsaz. 2022. WECHSEL: Effective initialization of subword embeddings for cross-lingual transfer of monolingual language models. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3992–4006, Seattle, United States. Association for Computational Linguistics.

Md Mofijul Islam, Gustavo Aguilar, Pragaash Ponnusamy, Clint Solomon Mathialagan, Chengyuan Ma, and Chenlei Guo. 2022. A vocabulary-free multilingual neural tokenizer for end-to-end task learning. In Proceedings of the 7th Workshop on Representation Learning for NLP, pages 91–99, Dublin, Ireland. Association for Computational Linguistics.

Benjamin Muller, Antonios Anastasopoulos, Benoît Sagot, and Djamé Seddah. 2021. When being unseen from mBERT is just the beginning: Handling new languages with multilingual language models. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 448–462, Online. Association for Computational Linguistics.

Nandini Mundra, Aditya Nanda Kishore Khandavally, Raj Dabre, Ratish Puduppully, Anoop Kunchukuttan, and Mitesh M Khapra. 2024. An empirical comparison of vocabulary expansion and initialization approaches for language models. In Proceedings of the 28th Conference on Computational Natural Language Learning, pages 84–104, Miami, FL, USA. Association for Computational Linguistics.

Arijit Nag, Soumen Chakrabarti, Animesh Mukherjee, and Niloy Ganguly. 2025. Efficient continual pre-training of LLMs for low-resource languages. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 3: Industry Track), pages 304–317, Albuquerque, New Mexico. Association for Computational Linguistics.

Arijit Nag, Bidisha Samanta, Animesh Mukherjee, Niloy Ganguly, and Soumen Chakrabarti. 2023. Entropy-guided vocabulary augmentation of multilingual language models for low-resource tasks. In Findings of the Association for Computational Linguistics: ACL 2023, pages 8619–8629, Toronto, Canada. Association for Computational Linguistics.

Xuan-Phi Nguyen, Wenxuan Zhang, Xin Li, Mahani Aljunied, Zhiqiang Hu, Chenhui Shen, Yew Ken Chia, Xingxuan Li, Jianyu Wang, Qingyu Tan, Liying Cheng, Guanzheng Chen, Yue Deng, Sen Yang, Chaoqun Liu, Hang Zhang, and Lidong Bing. 2024. SeaLLMs - large language models for Southeast Asia. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 3: System Demonstrations), pages 294–304, Bangkok, Thailand. Association for Computational Linguistics.

Kyubyong Park, Joohong Lee, Seongbo Jang, and Dawoon Jung. 2020. An empirical study of tokenization strategies for various Korean NLP tasks. In Proceedings of the 1st Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 10th International Joint Conference on Natural Language Processing, pages 133–142, Suzhou, China. Association for Computational Linguistics.

Aleksandar Petrov, Emanuele La Malfa, Philip Torr, and Adel Bibi. 2023. Language model tokenizers introduce unfairness between languages. Advances in neural information processing systems, 36:36963–36990.

Jonas Pfeiffer, Ivan Vulić, Iryna Gurevych, and Sebastian Ruder. 2020. Mad-x: An adapter-based framework for multi-task cross-lingual transfer. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 7654–7673.

Trinh Pham, Khoi Le, and Anh Tuan Luu. 2024. UniBridge: A unified approach to cross-lingual transfer learning for low-resource languages. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3168–3184, Bangkok, Thailand. Association for Computational Linguistics.

Phillip Rust, Jonas Pfeiffer, Ivan Vulić, Sebastian Ruder, and Iryna Gurevych. 2021. How good is your tokenizer? on the monolingual performance of multilingual language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 3118–3135, Online. Association for Computational Linguistics.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016. Neural machine translation of rare words with subword units. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1715–1725, Berlin, Germany. Association for Computational Linguistics.

Jimin Sun, Patrick Fernandes, Xinyi Wang, and Graham Neubig. 2023. A multi-dimensional evaluation of tokenizer-free multilingual pretrained models. In Findings of the Association for Computational Linguistics: EACL 2023, pages 1725–1735, Dubrovnik, Croatia. Association for Computational Linguistics.

Tilahun Abedissa Taffa, Ricardo Usbeck, and Yaregal Assabie. 2024. Low resource question answering: An Amharic benchmarking dataset. In Proceedings of the Fifth Workshop on Resources for African Indigenous Languages @ LREC-COLING 2024, pages 124–132, Torino, Italia. ELRA and ICCL.

Hailay Kidu Teklehaymanot, Dren Fazlija, Niloy Ganguly, Gourab Kumar Patro, and Wolfgang Nejdl. 2024. TIGQA: An expert-annotated question-answering dataset in Tigrinya. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 16142–16161, Torino, Italia. ELRA and ICCL.

Hailay Kidu Teklehaymanot, Dren Fazlija, and Wolfgang Nejdl. 2025a. Movoc: Morphology-aware subword construction for ge'ez script languages. arXiv preprint arXiv:2509.08812.

Hailay Kidu Teklehaymanot, Gebrearegawi Gebremariam Gidey, and Wolfgang Nejdl. 2025b. Low-resource english–tigrinya mt: Leveraging multilingual models, custom tokenizers, and clean evaluation benchmarks. In 2025 3rd International Conference on Foundation and Large Language Models (FLLM), pages 121–128.

Hailay Kidu Teklehaymanot and Wolfgang Nejdl. 2025. Tokenization disparities as infrastructure bias: How subword systems create inequities in llm access and efficiency. In 2025 3rd International Conference on Foundation and Large Language Models (FLLM), pages 822–828.

Asahi Ushio, Yi Zhou, and Jose Camacho-Collados. 2023. Efficient multilingual language model compression through vocabulary trimming. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 14725–14739, Singapore. Association for Computational Linguistics.

Hai Wang, Dian Yu, Kai Sun, Jianshu Chen, and Dong Yu. 2019. Hai wang, dian yu, kai sun, janshu chen, and 791 dong yu. 2019. improving pretrained multilingual 792 models with vocabulary expansion. arxiv preprint 793 arxiv:1909.12440. In Proceedings of the 23rd Conference on Computational Natural Language Learning (CoNLL), pages 316–327, Hong Kong, China. Association for Computational Linguistics.

Hailemariam Mehari Yohannes and Toshiyuki Amagasa. 2022. A method of named entity recognition for tigrinya. ACM SIGAPP Applied Computing Review, 22(3):56–68.
