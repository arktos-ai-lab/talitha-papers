> Machine translation (fr) of "Less can be More: Towards a Parameter-Efficient Fine-Tuning of Wav2Vec2 XLSR for Low-Resource Cape Verdean Creole ASR" by Mateus Neves Andrade, Mouhamadou Lamine Ba, Idy Diop, Arlindo Oliveira da Veiga, https://aclanthology.org/2026.rail-1.7/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Moins peut être plus : vers un ajustement fin efficace en paramètres de Wav2Vec 2.0 XLSR pour la reconnaissance automatique de la parole en créole capverdien, une langue peu dotée

Mateus Neves Andrade, Mouhamadou Lamine Ba, Idy Diop, Arlindo Oliveira da Veiga

**Affiliations**  
Mateus N. Andrade1, Mouhamadou Lamine Ba2, Idy Diop2, Arlindo O. da Veiga1  
1University of Cape Verde, Cabo Verde  
2Université Cheikh Anta Diop, Sénégal  
,   
, 

## Résumé

La reconnaissance automatique de la parole (ASR) pour les langues à faibles ressources reste un défi en raison des données annotées limitées et de la forte variabilité linguistique. Dans ce travail, nous étudions des stratégies d'ajustement fin efficace en paramètres pour la reconnaissance automatique de la parole en créole capverdien à l'aide du modèle Wav2Vec 2.0 XLSR. Nous évaluons l'impact du gel des couches structurées sur les performances du modèle, la stabilité de l'apprentissage et l'efficacité du calcul. Des expériences menées sur un ensemble de données du dialecte de Santiago nouvellement organisé montrent que le réglage fin complet permet d'obtenir les meilleures performances absolues (WER 0,212, CER 0,120). Cependant, plusieurs configurations de congélation atteignent des performances de reconnaissance comparables tout en réduisant considérablement le nombre de paramètres entraînables et en présentant une convergence plus stable. Ces résultats mettent en évidence un compromis entre adaptabilité et efficacité, montrant que le gel sélectif peut servir de stratégie de régularisation efficace dans des contextes peu dotés en ressources. Ce travail fournit des informations pratiques sur l'adaptation paramétrique efficace pour les langues créoles sous-dotées en ressources.

## Mots-clés

ASR, Wav2Vec 2.0, XLSR, créole capverdien, langues à faibles ressources, congélation des couches, efficacité informatique

## 1. Introduction

Les technologies de reconnaissance automatique de la parole (ASR) ont réalisé des progrès remarquables ces dernières années, en grande partie grâce à l’apprentissage profond et aux modèles pré-entraînés auto-supervisés à grande échelle (Sikasote et Anastasopoulos, 2022; Zhao et Zhang, 2022; Pindoh et Yonta, 2025). Cependant, ces progrès ont bénéficié de manière disproportionnée aux langues à ressources élevées (Grosman, 2021), tandis que les langues à faibles ressources et sous-documentées continuent de faire face à des écarts de performance importants (Dione, 2021; Yi et al., 2021). Cette disparité est particulièrement marquée pour les langues créoles (Macaire et al., 2022), qui sont souvent caractérisées par des données annotées limitées, une grande variabilité dialectale et l'absence de conventions orthographiques standardisées.

Le créole capverdien illustre ces défis. Parlée à travers plusieurs îles, elle présente une variation phonétique, lexicale et orthographique substantielle entre les dialectes. De plus, le manque de grands corpus de parole accessibles au public complique à la fois la modélisation acoustique et linguistique (Valdman et al., 2015), rendant l'entraînement direct des systèmes ASR de bout en bout impraticable et souvent inefficace. Dans ce contexte, l'apprentissage par transfert à partir de modèles de parole multilingues pré-entraînés a émergé (Caubrière et Gauthier, 2024) comme une stratégie prometteuse pour permettre l'ASR dans de tels contextes à faibles ressources.

Les modèles auto-supervisés récents, tels que Wav2Vec 2.0 (Anidjar et al., 2024) et ses extensions multilingues (par exemple, XLSR) (Grosman, 2021 ; Gulli et al., 2024 ; Dat et al., 2025), ont démontré de fortes capacités de transfert interlingue en apprenant des représentations acoustiques universelles à partir de grands volumes de parole non étiquetée. Néanmoins, adapter efficacement ces modèles aux langues à faibles ressources reste un problème de recherche ouvert. Un ajustement fin excessif peut conduire à un surapprentissage et à une convergence instable, tandis qu'une adaptation trop restrictive peut limiter la capacité du modèle à saisir les caractéristiques phonétiques et orthographiques spécifiques à la langue.

Une solution de plus en plus explorée est le gel sélectif des couches (Eberhard et al., 2021; Pasula, 2025), dans lequel des sous-ensembles de couches de modèles pré-entraînés sont maintenus fixes pendant le réglage fin. Des études antérieures suggèrent que les couches inférieures encodent des représentations acoustico-phonétiques générales qui peuvent être transférées entre les langues, tandis que les couches supérieures capturent des informations plus spécifiques à la langue (Yosinski et al., 2014 ; Peters et al., 2019). Le gel des couches inférieures peut donc agir comme un mécanisme de régularisation implicite, améliorant la stabilité de l’entraînement et aidant à atténuer les surajustements dans les scénarios à faibles ressources. Cependant, la profondeur et l'étendue optimales du gel, en particulier pour les langues créoles, restent insuffisamment explorées.

Compte tenu des liens historiques et linguistiques forts entre le portugais et le créole cap-verdien, les modèles pré-entraînés offrent une base prometteuse pour le développement de systèmes de reconnaissance automatique de la parole pour cette langue à ressources limitées. S'appuyant sur cela, nous étudions les stratégies d'apprentissage par transfert pour l'ASR créole capverdien en utilisant un modèle Wav2Vec2-large-XLSR pré-entraîné. Notre travail se concentre spécifiquement sur le gel des couches structurées comme mécanisme pour améliorer la stabilité de l'apprentissage et l'efficacité computationnelle, en analysant son impact sur la convergence et la précision de la reconnaissance finale. À cette fin, nous avons mené des expériences sur un nouveau jeu de données de 1 787 enregistrements vocaux qui capturent plusieurs variations dialectales du créole cap-verdien. Contrairement aux travaux antérieurs qui reposent souvent uniquement sur le taux d'erreur de mots (WER), notre cadre d'évaluation intègre à la fois le WER et le taux d'erreur de caractères (CER). Cette approche à double métrique permet une analyse plus fine des erreurs orthographiques et des erreurs au niveau des sous-mots, une considération cruciale pour les langues dont l'orthographe n'est pas standardisée. Nous faisons varier systématiquement la profondeur des couches gelées pour identifier des stratégies d'adaptation pratiques qui équilibrent performance et stabilité.

Ce document fait deux contributions principales. Tout d’abord, nous présentons un nouvel ensemble de données de parole organisé pour le créole du Cap-Vert, ajoutant à l’ensemble croissant de ressources pour les langues d’influence africaine. Deuxièmement, nous proposons une stratégie d'adaptation empiriquement validée, efficace en termes de paramètres, pour de grands modèles de parole auto-supervisés dans un contexte de faible ressource.

Le reste du document est structuré comme suit. La section 2 passe en revue les travaux connexes sur les modèles de parole auto-supervisés et les stratégies d'adaptation paramétrique efficaces pour les ASR à faibles ressources. La section 3 présente l'ensemble de données créoles du Cap-Vert, notre modèle ASR de base et la stratégie hiérarchique de congélation des couches adoptée dans cette étude. Section 4 présente et discute les résultats expérimentaux, couvrant les métriques de performance (WER, CER), l'analyse de convergence, l'analyse des erreurs et les compromis computationnels. La section 5 conclut le document et décrit les orientations des travaux futurs.

## 2. Travaux connexes

Les progrès récents dans l'apprentissage auto-supervisé, en particulier Wav2Vec 2.0, ont considérablement amélioré les performances de l'ASR dans des scénarios limités en ressources. L'apprentissage auto-supervisé de la représentation de la parole a fondamentalement remodelé le paysage de la reconnaissance automatique de la parole (ASR). En particulier, des modèles tels que Wav2Vec 2.0 sont capables d'apprendre des représentations acoustiques latentes de haut niveau à partir de grands corpus de parole non étiquetée, qui peuvent ensuite être affinés à l'aide de quantités relativement limitées de données étiquetées. Ce paradigme auto-supervisé a conduit à des améliorations substantielles des performances de la RAP en permettant un apprentissage par transfert robuste à travers diverses langues et domaines d'application (Baevski et al., 2020; Caubrière et Gauthier, 2024). S'appuyant sur cette base, les extensions interlingues telles que XLSR-53 et son successeur XLS-R ont en outre démontré de fortes capacités de généralisation, en particulier dans les contextes de langues peu dotées, en tirant parti d'un pré-entraînement multilingue pour apprendre des représentations acoustiques indépendantes de la langue (Conneau et al., 2021). Ces avancées motivent fortement l'exploration de stratégies d'adaptation ciblées des modèles de parole auto-supervisés aux langues sous-dotées, ce qui constitue l'objet de la méthodologie présentée dans ce travail.

Malgré ces avancées, l'ajustement fin des grands modèles pré-entraînés sur des jeux de données étiquetés limités introduit des défis significatifs, notamment le surapprentissage, la convergence instable et l'oubli catastrophique des représentations pré-entraînées, en particulier lorsque la langue cible présente une grande variabilité phonétique ou orthographique. Des études récentes ont souligné l'importance de stratégies d'ajustement fin contrôlées — telles que le gel sélectif de couches (Pasula, 2025) — pour atténuer ces effets et contribuer à réduire le surapprentissage dans les scénarios de reconnaissance automatique de la parole en langues peu dotées (Kunze et al., 2022). Eberhard et Zesch (Eberhard et al., 2021) ont mené une analyse systématique du gel de couches lors du transfert de modèles ASR vers des langues sous-dotées, montrant que le gel des couches inférieures préserve les représentations acoustico-phonétiques universelles et contribue à atténuer le surapprentissage. Les travaux antérieurs suggèrent que les couches inférieures du Transformer capturent des représentations acoustiques générales, tandis que les couches supérieures sont plus spécifiques à la tâche. Des résultats similaires sont rapportés par Pasula (Pasula, 2025), qui démontre que le gel sélectif améliore la vitesse de convergence et réduit les taux d'erreur dans les expériences multilingues ASR utilisant l'ensemble de données MuST-C.

En parallèle, plusieurs travaux, comme (Severini, 2023), soulignent l'importance de l'évaluation au niveau des caractères pour les langues peu dotées en ressources. Bien que le taux d'erreur de mots (WER) reste la métrique dominante en ASR, le taux d'erreur de caractères (CER) offre une vision plus fine des erreurs orthographiques et au niveau des sous-mots, en particulier pour les langues ayant des systèmes d'orthographe non standardisés (Kumar et al., 2025). Ceci est particulièrement pertinent pour les langues créoles, où la variation orthographique peut gonfler le WER sans nécessairement refléter des erreurs de reconnaissance phonétique.

Les recherches sur l'ASR pour les langues créoles restent limitées. Les études existantes se concentrent souvent sur le créole haïtien (Havard et al., 2025) ou les créoles mauricien et guadeloupéen (Macaire et al., 2022), avec beaucoup moins de contributions abordant le créole cap-verdien. Les approches rapportées reposent généralement sur de petits ensembles de données et n’explorent pas systématiquement les stratégies d’adaptation telles que le gel des couches ou la normalisation phonétique. Par conséquent, il y a un manque d'orientation empirique sur la meilleure façon d'adapter de grands modèles ASR pré-entraînés aux langues créoles.

En contraste avec les travaux antérieurs, la présente étude combine le gel sélectif de couches, l'augmentation de données et la normalisation phonétique douce au sein d'un cadre expérimental unifié. En outre, il fournit une analyse conjointe du WER et du CER, permettant une évaluation plus complète de la performance de l'ASR dans un contexte linguistiquement complexe et à faibles ressources.

## 3. Méthodologie

Nous détaillons ici la méthodologie utilisée pour étudier les stratégies d'adaptation efficaces des paramètres pour l'ASR créole capverdien. Nous décrivons d'abord le corpus oral et les étapes de prétraitement appliquées aux données audio et textuelles (Section 3.1). Nous présentons ensuite l'architecture du modèle de base et notre stratégie de congélation structurée proposée (section 3.2). Enfin, nous décrivons la configuration expérimentale, y compris les configurations d'entraînement, les métriques d'évaluation et les ressources informatiques (Section 3.3).

## 3.1. Jeu de données et Pré-traitement

Cette section décrit le corpus oral utilisé dans notre étude et les étapes de prétraitement appliquées aux données audio et textuelles pour les préparer à l'entraînement du modèle.

## 3.1.1. Le Corpus créole capverdien

Le créole capverdien existe en tant que continuum dialectal dans tout l'archipel du Cap-Vert, largement catégorisé dans les groupes Sotavento (sud) et Barlavento (nord) (Veiga, 1995; Baptista, 2002). Bien que partageant un lexique largement dérivé du portugais, ces variétés diffèrent dans la réalisation phonétique, les schémas morphosyntaxiques et les pratiques orthographiques. L'absence d'une norme orthographique entièrement unifiée contribue davantage à la variation inter-dialectale (Veiga, 2004).

L'ensemble de données pour cette étude est tiré exclusivement du dialecte de Santiago, une variété importante du groupe Sotavento. Ce choix est motivé par le fait qu’il s’agit de l’une des variétés les plus parlées et les plus influentes sur le plan linguistique, fréquemment utilisée dans les médias et l’éducation, ce qui en fait un point de départ logique pour le développement de l’ASR. Le corpus comprend 1 787 enregistrements vocaux, totalisant environ 2 heures d'audio. Bien que centré sur un seul dialecte, il présente une variabilité intradialectale substantielle dans le contexte des locuteurs, la prononciation et les pratiques de transcription. Par conséquent, il constitue un banc d'essai exigeant et réaliste pour développer des modèles ASR robustes, capturant les incohérences phonétiques et orthographiques représentatives des conditions réelles du créole capverdien.

## 3.1.2. Normalisation phonétique

Dans les langues à forte variabilité orthographique, comme dans notre scénario, des stratégies de normalisation légère sont couramment adoptées pour améliorer la cohérence du tokenizer et la stabilité de l'ASR, en particulier dans les scénarios à faibles ressources (Besacier et al., 2014; Lippmann, 1997). Par conséquent, nous avons mis en œuvre une étape de normalisation phonétique pour améliorer la cohérence des données avant l'entraînement. Un dictionnaire personnalisé a été créé pour mapper les variations d'orthographe courantes et les diacritiques à une forme phonétique canonique (par exemple, normaliser les mots avec différentes marques d'accent ou des orthographes alternatives en une seule représentation). Ce processus de normalisation légère réduit la variance au niveau des caractères, ce qui est particulièrement bénéfique pour la stabilité du décodeur basé sur CTC et pour l'obtention d'un taux d'erreur de caractère plus significatif (CER) en empêchant le modèle d'être pénalisé pour les orthographes incohérentes mais phonétiquement équivalentes.

## 3.1.3. Augmentation des données

Pour atténuer la rareté des données et améliorer la robustesse du modèle contre les variations acoustiques, nous avons appliqué l'augmentation des données en ligne pendant l'entraînement, en suivant les méthodes décrites par (Huh et al., 2023). Les augmentations comprenaient des perturbations temporelles, telles que la variation du taux de parole, et l'ajout de bruit de fond pour simuler différents environnements acoustiques. Cela est particulièrement important pour la reconnaissance automatique de la parole (ASR) en créole, où les enregistrements disponibles reflètent souvent une diversité acoustique limitée, et facilite une meilleure généralisation aux conditions non vues.

## 3.2. Modèle et stratégie d'adaptation

Cette section détaille l'architecture du modèle ASR de base et présente notre stratégie de congélation structurée pour une adaptation efficace des paramètres.

## 3.2.1. Architecture du modèle de base

Notre système ASR de base est construit sur l'architecture Wav2Vec 2.0 large-XLSR, un modèle basé sur Transformer conçu pour l'apprentissage auto-supervisé multilingue (voir Figure 1). Le modèle traite la forme d'onde audio brute à travers un extracteur de caractéristiques convolutionnelles, qui génère des représentations acoustiques latentes. Ces représentations sont ensuite introduites dans un encodeur Transformer de 24 couches qui modélise les dépendances temporelles à long terme à l'aide de mécanismes d'auto-attention. Enfin, une couche linéaire suivie d'une tête de Classification Temporelle Connectionniste (CTC) projette les états cachés contextualisés vers le vocabulaire cible pour la prédiction de séquence.

Sur la base d'une étude préliminaire visant à sélectionner l'initialisation de modèle la plus appropriée (voir le tableau 1), toutes les expériences ultérieures ont été initialisées à partir du point de contrôle XLSR-CORAA. Ce modèle, ajusté finement sur le portugais à partir de l'architecture de base multilingue XLSR-53, a démontré des performances compétitives immédiates sur le créole capverdien.

p04-01.png

Figure 1 : L'approche Wav2Vec 2.0 (Baevski et al., 2020)

Pour assurer une comparaison équitable entre les configurations, l'architecture de base a été conservée identique dans toutes les expériences.

L'évaluation préliminaire a été réalisée à l'aide de deux ensembles de test de tailles et de caractéristiques différentes :

Configuration de test (TC) 1 : 132 fichiers audio en créole au format .mp3 (9 minutes et 38 secondes, 13,1 Mo).

Configuration du test (TC) 2 : 366 fichiers audio créoles aux formats .mp3 et .wav (22 minutes et 43 secondes, 32,6 Mo).

Nous évaluons quatre modèles pré-entraînés Wav2Vec2.0 : W2V2-PT/EN/FR, un ensemble de modèles monolingues pour le portugais, l'anglais et le français (Jonatasgrosman/wav2vec2-large-xlsr-53*) ; XLSR-CORAA, un modèle multilingue affiné sur le jeu de données portugais CORAA (Edresson/wav2vec2-large-xlsr-coraa-portuguese) ; W2V2-960h, un grand modèle pré-entraîné et affiné sur 960 heures de LibriSpeech (facebook/wav2vec2-large-960h) ; et W2V2-LV60, un grand modèle pré-entraîné sur 60k heures de parole (facebook/wav2vec2-large-lv60).

Ces expériences ont servi de base à la sélection du modèle de base et à l'établissement de la configuration d'évaluation utilisée dans l'analyse ultérieure. Les résultats préliminaires ont montré des valeurs de CER élevées, attribuées par la suite à l'absence de normalisation de texte standardisée et à un décodage incorrect des étiquettes masquées, comme discuté dans la Section 4.

p04-02.png

Tableau 1 : Comparaison des performances des modèles Wav2Vec 2.0 pré-entraînés (monolingues et multilingues) pour la sélection du modèle de référence.

p04-03.png

Figure 2: Représentation conceptuelle de l'abstraction linguistique à travers les couches Wav2Vec 2.0 et ses implications pour le gel sélectif des couches dans l'ASR créole

## 3.2.2. Stratégie de congélation structurée

Notre méthodologie d'adaptation est motivée par la nature hiérarchique de l'architecture Wav2Vec 2.0 (voir Figure 2). Basé sur les résultats d’Eberhard et al (2021) selon lesquels les couches inférieures du Transformer capturent des caractéristiques acoustiques-phonétiques universelles, nous adoptons une stratégie de congélation hiérarchique qui priorise la congélation progressive des couches supérieures. Pour tester cela, nous employons une stratégie de congélation structurée qui varie systématiquement la profondeur d'adaptation pour analyser le compromis entre la préservation de représentations pré-entraînées robustes et une adaptation suffisante au créole du Cap-Vert.

Comme indiqué dans le tableau 2, nous définissons plusieurs configurations expérimentales:

OF (Full Fine-Tuning) : La ligne de base où tous les paramètres du modèle (extracteur de caractéristiques et Transformer) sont entraînables.

FEF (Extracteur de Caractéristiques Gelé) : Seul l'extracteur de caractéristiques convolutionnel est gelé ; les 24 couches Transformer sont toutes entraînées.

F > N (Gel sélectif) : Les couches de Transformer de 0 à N sont entraînables, tandis que les couches N+1 à 23 sont gelées.

Cette approche structurée permet une analyse contrôlée de la manière dont la profondeur d'adaptation influence non seulement l'exactitude de la reconnaissance, mais aussi l'efficacité computationnelle et la stabilité de convergence — des considérations critiques pour le développement de l'ASR en milieu sous-doté.

p05-01.png

Tableau 2 : Configurations de congélation sélective, proportion de paramètres entraînables et temps d'entraînement.

OF : Aucun gel ; FEF : Extracteur de caractéristiques gelé ; F>N : Couches du transformeur au-dessus de N gelées ; TL : Couches entraînables.

## 3.3. Configuration expérimentale

Cette section décrit les configurations d'entraînement, les métriques d'évaluation et les ressources informatiques utilisées pour mener nos expériences.

## 3.3.1 Configurations d'entraînement

Le jeu de données a été partitionné en ensembles d'entraînement et de test en utilisant une répartition 80/20 avec une graine aléatoire fixe (seed=42) pour garantir la reproductibilité. L'ensemble de test a été strictement mis de côté et n'a pas été utilisé pendant l'entraînement ou le développement du modèle, et aucun chevauchement n'existe entre les échantillons d'entraînement et de test. Étant donné la taille limitée de l'ensemble de données, aucun ensemble de validation distinct n'a été utilisé.

Le prétraitement a été appliqué séparément à chaque partition. Des techniques d'augmentation des données ont été appliquées exclusivement à l'ensemble d'entraînement pour améliorer la robustesse du modèle, tandis que l'ensemble de test a été traité sans augmentation pour assurer une évaluation équitable et impartiale. Tous les résultats WER et CER rapportés sont calculés sur cet ensemble de test non vu.

Pour assurer une comparaison équitable, tous les modèles ont été ajustés sous des conditions expérimentales identiques. Les modèles ont été entraînés pour un total de 35 époques en utilisant l'optimiseur AdamW avec un taux d'apprentissage de 5e-5 et une taille de lot de 8. La sélection des modèles était basée sur la dynamique d'apprentissage en raison de la taille limitée du jeu de données. Tous les autres hyperparamètres ont été maintenus à leurs valeurs par défaut comme spécifié dans l'implémentation originale de Wav2Vec 2.0.

## 3.3.2. Métriques d'évaluation (WER, CER)

Nous évaluons les performances du modèle à l'aide de deux métriques standard de l'ASR : le taux d'erreur de mots (WER) et le taux d'erreur de caractères (CER). Le WER mesure le nombre de substitutions, suppressions et insertions au niveau des mots nécessaires pour faire correspondre l'hypothèse à la transcription de référence. Alors que le WER est la principale mesure de l'ASR, le CER fournit une analyse complémentaire et plus fine en opérant au niveau des caractères.

Compte tenu de la grande variabilité orthographique et de l'absence d'un système d'écriture normalisé pour le créole capverdien, la CER est particulièrement importante. Elle nous permet d'évaluer la capacité du modèle à apprendre les régularités phonétiques et sous-mot, même lorsque les transcriptions au niveau du mot sont incohérentes. Cette approche à double métrique permet une évaluation plus complète de la façon dont nos stratégies d'adaptation influencent à la fois l'exactitude lexicale et la robustesse au niveau des caractères.

## 3.3.3. Ressources informatiques

Toutes les expériences ont été menées en utilisant Google Colab comme plate-forme de calcul. L'environnement matériel se composait de 53 Go de RAM système, 22,5 Go de mémoire GPU et 235,7 Go d'espace disque disponible. Cette configuration a fourni des ressources suffisantes pour le réglage fin des modèles de parole pré-entraînés à grande échelle tout en maintenant des conditions expérimentales cohérentes pour toutes les configurations de gel.

## 4. Résultats et discussion

Les résultats expérimentaux présentés dans cette section reflètent directement les hypothèses architecturales introduites dans la section 3.2.2. En figeant progressivement les couches Transformer inférieures tout en maintenant l'extracteur de caractéristiques figé dans toutes les configurations, nous isolons l'effet de l'adaptation au niveau Transformer et évaluons son influence sur la dynamique d'entraînement et les performances de reconnaissance.

Comme l'illustre la figure 3, le pipeline expérimental combine des stratégies d'augmentation des données, une analyse de similarité et une inspection détaillée des erreurs. Bien que l'augmentation soit utilisée pour améliorer la robustesse, elle n'introduit pas de diversité au niveau du domaine ou du locuteur en termes de variabilité du domaine ou du locuteur. L'ensemble de données reste limité à cet égard, car il provient d'un seul domaine et d'un seul éditeur, comme indiqué à la section 6. Cette approche structurée prend en charge une évaluation multi-niveaux de la performance de l'ASR, intégrant WER, CER et les distributions de type d'erreur, ce qui est particulièrement pertinent pour les langues avec une grande variabilité orthographique et phonétique.

L'évaluation se concentre sur la dynamique d'entraînement, l'exactitude de reconnaissance et la stabilité, en utilisant la perte de validation, le taux d'erreur de mots (WER) et le taux d'erreur de caractères (CER) comme principales métriques.

p06-01.png

Figure 3: Stratégies expérimentales d'amélioration du modèle Wav2Vec2-large-XLSR

p06-02.png

Figure 4 : Évolution de la perte de validation

## 4.1. Dynamique d'apprentissage et perte de validation

La figure 4 illustre l'évolution de la perte de validation dans toutes les configurations de congélation. Les modèles sans couches gelées présentent une diminution rapide de la perte durant les premières époques d'entraînement, atteignant des valeurs compétitives dans l'ensemble. Cependant, ce comportement s'accompagne d'oscillations notables dans les époques ultérieures, indiquant une stabilité d'entraînement réduite et une susceptibilité accrue au surapprentissage.

En revanche, les modèles avec un gel sélectif des couches démontrent des trajectoires de perte plus douces et des motifs de convergence plus stables. Les configurations avec une congélation modérée (environ 5–11 couches gelées) atteignent des valeurs de perte de validation comparables à la référence non gelée tout en présentant une variance sensiblement plus faible. Un gel étendu (>12 couches), bien que bénéfique pour une convergence stable, entraîne une perte de validation légèrement plus élevée, suggérant une capacité d'adaptation réduite.

Ces résultats soutiennent l'hypothèse selon laquelle le gel des couches inférieures préserve les représentations acoustiques pré-entraînées tout en limitant les mises à jour excessives des paramètres qui peuvent déstabiliser l'entraînement dans des contextes peu dotés.

p06-03.png

Figure 5 : Evolution WER par configuration

## 4.2. Performance du taux d'erreur de mots (WER)

La figure 5 présente l'évolution de WER à travers les époques d'entraînement pour toutes les configurations de congélation. La ligne de base entièrement entrainable (0F) converge rapidement et atteint le WER absolu le plus bas (0,212). Cependant, sa trajectoire présente une plus grande oscillation dans les époques ultérieures par rapport à plusieurs configurations sélectivement gelées.

Les modèles utilisant des profondeurs de congélation modérées à étendues (F>14–F>15) atteignent des valeurs finales de WER presque identiques (0,213), ne différant de la référence que de 0,001. Les configurations telles que F>12 et F>13 restent compétitives (0,219–0,222), tandis qu'un gel plus agressif (F>3–F>6) entraîne une nette dégradation des performances.

Ces résultats indiquent que le gel hiérarchique sélectif ne surpasse pas l'ajustement fin complet en termes de WER absolu. Au lieu de cela, il atteint une exactitude de reconnaissance comparable tout en réduisant considérablement le nombre de paramètres entraînables et présente une convergence plus stable. L'écart de performance minimal entre 0F et F>14–F>15 suggère que l'adaptation complète de toutes les couches du transformeur n'est pas strictement nécessaire pour une reconnaissance compétitive au niveau des mots dans ce contexte peu doté.

La divergence entre la perte de validation et le WER illustre en outre que de petites différences dans les valeurs objectives d'optimisation ne se traduisent pas toujours par des améliorations significatives de la précision de reconnaissance, en particulier dans les langues linguistiquement variables et orthographiquement non standardisées.

## 4.3. Performance du Taux d'Erreur de Caractère (CER)

L'évaluation au niveau des caractères fournit un aperçu complémentaire du comportement de modélisation des sous-mots. Comme le montre le Tableau 3, le modèle de référence entièrement entraînable (0F) atteint un CER absolu compétitif (0,120). Néanmoins, les configurations avec des profondeurs de congélation modérées à prolongées maintiennent des performances hautement compétitives, avec des valeurs de CER allant de 0,123 (F > 20) à 0,127 (F > 15).

p07-01.png

Figure 6 : Évolution de la CER par configuration

Bien que le gel sélectif ne surpasse pas la ligne de base en termes de CER absolue, plusieurs configurations gelées présentent une convergence plus stable. En particulier, les modèles avec un gel au-delà de 12 couches démontrent une fluctuation réduite du CER à travers les époques par rapport au modèle entièrement entraînable.

Le gel agressif (F>3–F>6) augmente considérablement le CER (0,159–0,182), confirmant que la contrainte excessive de l'adaptation du transformeur limite la capacité de modélisation des sous-mots.

Dans l'ensemble, les configurations gelées présentent une convergence plus stable par rapport au réglage fin complet.

## 4.4 Vitesse de convergence et stabilité d’entraînement

Les améliorations de stabilité observées avec des profondeurs de gel modérées sont cohérentes avec les observations antérieures selon lesquelles le réglage fin partiel peut atténuer le surapprentissage dans les régimes de faible quantité de données (Peters et al., 2019). Les modèles utilisant le gel des couches atteignent systématiquement des valeurs stables de WER et de CER plus rapidement que le modèle non gelé. Cet effet est le plus prononcé dans les configurations avec 11-15 couches gelées, où une convergence précoce est obtenue avec une fluctuation réduite.

## 4.5. Compromis entre adaptabilité et généralisation

Les résultats mettent en évidence un compromis clair entre la pleine adaptabilité et la régularisation contrôlée. Alors que le réglage fin complet permet d'obtenir les meilleures performances absolues, le gel sélectif des couches permet un régime d'adaptation plus efficace avec une qualité de reconnaissance comparable.

D'un point de vue de la régularisation, le gel hiérarchique contraint l'adaptation du modèle de manière structurée, réduisant le surapprentissage. Configurations figées présentent une convergence plus stable dans des conditions de faible ressource. Cela suggère qu'une performance concurrentielle peut être atteinte sans mettre à jour complètement tous les paramètres du modèle, en équilibrant exactitude, efficacité et robustesse.

## 4.6 Implications pour les ASR à faibles ressources et les ASR créoles

Les résultats expérimentaux ont plusieurs implications pour la reconnaissance automatique de la parole dans des contextes de langues à ressources limitées et de langues créoles :

1. Le gel de couches devrait être considéré comme une stratégie d'adaptation standard dans les contextes à ressources limitées, en particulier lorsque l'efficacité computationnelle et la stabilité de l'apprentissage sont cruciales.

2. Bien que le WER et le CER soient fortement corrélés dans nos expériences, le CER apporte un éclairage supplémentaire sur les erreurs au niveau des caractères, ce qui est particulièrement pertinent pour les langues à orthographe variable.

3. La stabilité de l'entraînement et le comportement de convergence sont des dimensions d'évaluation critiques dans l'ASR à faibles ressources, au-delà des mesures d'exactitude finale.

En analysant systématiquement ces facteurs, cette étude fournit des conseils pratiques pour le déploiement de systèmes ASR robustes dans des environnements linguistiquement complexes et à faibles ressources.

## 4.7. Analyse des erreurs par configuration de congélation

La profondeur de congélation sélective module directement la précision et l'efficacité de calcul. Les configurations avec une proportion élevée de paramètres entraînables (0F, FEF) présentent des schémas de substitution et de fusion instables malgré des taux d'omission plus faibles, suggérant un surapprentissage dans les couches supérieures du Transformer. Inversement, le gel agressif (F>3–F>6), qui réduit drastiquement le pourcentage de paramètres entraînables, augmente les omissions et les fusions de mots, conduisant aux valeurs WER et CER les plus élevées.

Les configurations intermédiaires (F>11–F>15), correspondant à une proportion modérée de couches entraînables, réalisent le compromis compétitif entre performance et efficacité. Ces réglages minimisent les erreurs structurellement perturbatrices tout en stabilisant les taux d'insertion, produisant ainsi le WER compétitif. Une congélation plus profonde (F>20) maintient un CER compétitif tout en réduisant considérablement le nombre de paramètres entraînables.

Comme l'illustre la Figure 5 (WER × % de paramètres entraînables × temps d'entraînement), la performance suit une tendance non linéaire : ni l'ajustement fin complet ni un gel excessif ne sont optimaux. Au lieu de cela, un gel modéré des couches maximise l'exactitude tout en réduisant substantiellement le coût computationnel, ce qui indique un effet de régularisation qui atténue le surapprentissage lexical sans sacrifier la généralisation.

## 5. Conclusion

Ce travail a étudié les stratégies de réglage fin et efficace des paramètres pour l’ASR créole capverdien à faibles ressources en utilisant Wav2Vec 2.0 XLSR. Les résultats démontrent que le gel sélectif des couches peut maintenir une performance comparable à l'ajustement fin complet tout en réduisant les exigences computationnelles et en améliorant la stabilité de l'entraînement.

Ces résultats mettent en évidence le potentiel du gel structuré en tant que stratégie d’adaptation pratique pour les ASR à faibles ressources. Cependant, les conclusions sont limitées par la taille et la portée de l'ensemble de données, et les travaux futurs devraient explorer des corpus plus grands et plus diversifiés, ainsi que des approches alternatives efficaces en termes de paramètres telles que les adaptateurs et LoRA.

## 6. Considérations éthiques et limites

## 6.1. Considérations éthiques

Les données de parole utilisées dans cette étude ont été collectées à partir de matériels audio accessibles au public disponibles sur le site officiel des Témoins de Jéhovah. Aucune donnée privée ou sensible n'a été collectée, et aucune interaction directe avec les locuteurs n'a eu lieu. Cependant, les enregistrements n'ont pas été produits à l'origine à des fins de recherche ASR, et le consentement explicite pour la réutilisation informatique n'a pas été officiellement documenté. Le développement futur du corpus devrait donner la priorité à des procédures de consentement libre et éclairé adaptées à la recherche en technologies du langage.

L’ensemble de données reflète un seul domaine religieux et communicatif, ce qui peut introduire des biais lexicaux et stylistiques. Le développement durable de l’ASR pour le créole du Cap-Vert devrait impliquer les institutions locales et les parties prenantes de la communauté pour assurer un déploiement technologique responsable et inclusif.

Cette recherche n'implique pas d'identification biométrique, de surveillance ou d'expérimentation sur des sujets humains.

## 6.2. Limites

Le corpus comprend environ 2 heures de parole (1 787 enregistrements), ce qui limite la généralisation par rapport aux grands ensembles de données ASR. Seule la variété de Santiago (groupe Sotavento) du créole capverdien est représentée ; par conséquent, les résultats ne peuvent pas être généralisés à d'autres dialectes.

Tous les enregistrements proviennent d'un seul domaine, ce qui affecte potentiellement la robustesse dans les contextes de parole spontanée. Bien que la normalisation phonétique ait été appliquée, l'absence d'une orthographe standardisée peut influencer l'évaluation du WER. Enfin, l'étude se concentre exclusivement sur le gel sélectif des couches appliqué à un modèle pré-entraîné Wav2Vec2-large-XLSR de Facebook AI Research ; d'autres stratégies d'adaptation efficaces en paramètres n'ont pas été explorées.

## 7. Remerciements

Les auteurs souhaitent exprimer leur sincère gratitude au Responsible Artificial Intelligence Lab de l'Université des sciences et technologies Kwame Nkrumah (RAIL–KNUST, Kumasi, Ghana), au Centre de recherches pour le développement international (IDRC, Ottawa, Canada) et à UK International Development (Londres, Royaume-Uni), par l'intermédiaire du réseau AI4PEP, pour le soutien financier apporté à cette recherche. Les auteurs reconnaissent également le soutien de l'Université Cheikh Anta Diop (UCAD, Dakar, Sénégal) et du projet DiCentre4AI, une initiative soutenue par l'IDRC et le Foreign, Commonwealth & Development Office (FCDO). Une appréciation supplémentaire est adressée au RS2Lab de l'Uni-CV ainsi qu'aux collègues avec lesquels le laboratoire est partagé au quotidien. Les auteurs remercient également les professeurs de linguistique de l'Uni-CV pour leur soutien continu tout au long de ce travail.

p09-01.png

Tableau 3 : Analyse des performances et des erreurs de l'ASR dans différentes configurations de gel.

## 8. Références bibliographiques

Anidjar, O. H., Marbel, R., and Yozevitch, R. (2024). Whisper turns stronger: Augmenting Wav2Vec 2.0 for Superior ASR in Low-Resource Languages. ArXiv, abs/2501.00425.

Baevski, A., Zhou, Y., Mohamed, A., and Auli, M. (2020). Wav2vec 2.0: A Framework for Self-Supervised Learning of Speech Representations. In Advances in Neural Information Processing Systems.

Baptista, M. (2002). The Syntax of Cape Verdean Creole: The Sotavento Varieties. Linguistik Aktuell/Linguistics Today. John Benjamins Publishing Company, Amsterdam/Philadelphia.

Besacier, L., Barnard, E., Karpov, A., and Schultz, T. (2014). Automatic Speech Recognition for Under- Resourced Languages: A Survey. In Speech Communication, pages 85–100.

Caubrière, A. and Gauthier, E. (2024). Africa-Centric Self-Supervised Pre-Training for Multilingual Speech Representation in a Sub-Saharan Context. ArXiv, abs/2404.02000.

Conneau, A., Baevski, A., Collobert, R., Mohamed, A., and Auli, M. (2021). Unsupervised Cross-lingual Representation Learning for Speech Recognition. In Proceedings of Interspeech, pages 2426–2430.

Dat, P. T., Dat, T. H., et al. (2025). Xlsr-Kanformer: A KAN-Intergrated model for Synthetic Speech Detection. In 2025 IEEE International Conference on Advanced Visual and Signal-Based Systems (AVSS), page 1–6. IEEE.

Dione, C. M. B. (2021). Multilingual Dependency Parsing for Low-Resource African Languages: Case Studies on Bambara, Wolof, and Yoruba. In Oepen, S., Sagae, K., Tsarfaty, R., Bouma, G., Seddah, D., and Zeman, D., editors, Proceedings of the 17th International Conference on Parsing Technologies and the IWPT 2021 Shared Task on Parsing into Enhanced Universal Dependencies (IWPT 2021), pages 84–92, Online. Association for Computational Linguistics.

Eberhard, O. et al. (2021). Effects of Layer Freezing on Transferring a Speech Recognition System to Under-resourced Languages. In Evang, K., Kallmeyer, L., Osswald, R., Waszczuk, J., and Zesch, T., editors, Proceedings of the 17th Conference on Natural Language Processing (KONVENS 2021), pages 208–212, Düsseldorf, Germany. KONVENS 2021 Organizers.

Grosman, J. (2021). Fine-tuned XLSR-53 large model for speech recognition in English. https://huggingface.co/jonatasgrosman/wav2vec2-large-xlsr-53-english.

Gulli, A., Costantini, F., Sidraschi, D., and Li Destri, E. (2024). Fine-Tuning a Pre-Trained Wav2Vec2 model for Automatic Speech Recognition - Experiments with de Zahrar Sproche. In Calzolari, N., Kan, M. -Y., Hoste, V., Lenci, A., Sakti, S., and Xue, N., editors, Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 7336–7342, Torino, Italia. ELRA and ICCL.

Havard, W. N., Govain, R., Lecouteux, B., and Schang, E. (2025). Self-Supervised Models of Speech Processing for Haitian Creole. BABEL, 1091(547):544.

Huh, M., Ray, R., and Karnei, C. (2023). A Comparison of Speech Data Augmentation Methods Using S3PRL Toolkit. arXiv preprint arXiv:2303.00510.

Kumar, T. D., James, J., Gopinath, D. P., and Krishnan, M. A. (2025). Advocating Character Error Rate for Multilingual ASR Evaluation. In Chiruzzo, L., Ritter, A., and Wang, L., editors, Findings of the Association for Computational Linguistics: NAACL 2025, pages 4941–4950, Albuquerque, New Mexico. Association for Computational Linguistics.

Kunze, J., Kirsch, L., and Schütze, H. (2022). Transfer Learning for Low-Resource Speech Recognition. In Proceedings of the International Conference on Speech and Computer. Springer.

Lippmann, R. P. (1997). Speech Recognition by Machines and Humans. Speech Communication, 22(1):1–15.

Macaire, C., Schwab, D., Lecouteux, B., and Schang, E. (2022). Automatic Speech Recognition and Query By Example for Creole Languages Documentation. In Muresan, S., Nakov, P., and Villavicencio, A., editors, Findings of the Association for Computational Linguistics: ACL 2022, pages 2512–2520, Dublin, Ireland. Association for Computational Linguistics.

Pasula, R. (2025). Optimizing Speech Models with Freezing. International Journal of Innovative Science and Research Technology, pages 69–73.

Peters, M. E., Ruder, S., and Smith, N. A. (2019). To Tune or Not to Tune? Adapting Pretrained Representations to Diverse Tasks. In Proceedings of the 4th Workshop on Representation Learning for NLP, pages 7–14.

Pindoh, P. D. and Yonta, P. M. (2025). Self-supervised and multilingual learning applied to the wolof, swahili and fongbe. Revue Africaine de Recherche en Informatique et Mathématiques Appliquées, Volume 42 - Special issue CRI 2023 - 2024/2025.

Severini, S. (2023). Character-Level and SyntaxLevel Models for Low-Resource and Multilingual Natural Language Processing. PhD thesis, lmu.

Sikasote, C. and Anastasopoulos, A. (2022). BembaSpeech: A Speech Recognition Corpus for the Bemba Language. In Calzolari, N., Béchet, F., Blache, P., Choukri, K., Cieri, C., Declerck, T., Goggi, S., Isahara, H., Maegaard, B., Mariani, J., Mazo, H., Odijk, J., and Piperidis, S., editors, Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 7277–7283, Marseille, France. European Language Resources Association.

Valdman, A., Villeneuve, A. -J., and Siegel, J. (2015). On the influence of the standard norm of Haitian Creole on the Haïtien dialect: Evidence from sociolinguistic variation in the third person singular pronoun. Journal of Pidgin and Creole Languages, 30:1–43.

Veiga, M. (1995). O Crioulo de Cabo Verde: Introdução à Gramática. Instituto Caboverdiano do Livro.

Veiga, M. (2004). A Construção do Bilinguismo. Instituto da Biblioteca Nacional.

Yi, C., Wang, J., Cheng, N., Zhou, S., and Xu, B. (2021). Transfer Ability of Monolingual Wav2Vec2.0 for Low-resource Speech Recognition. In 2021 International Joint Conference on Neural Networks (IJCNN), pages 1–6.

Yosinski, J., Clune, J., Bengio, Y., and Lipson, H. (2014). How Transferable Are Features in Deep Neural Networks? Advances in Neural Information Processing Systems, pages 3320–3328.

Zhao, J. and Zhang, W. -Q. (2022). Improving Automatic Speech Recognition Performance for Low-Resource Languages with Self-Supervised Models. IEEE Journal of Selected Topics in Signal Processing, 16(6):1227–1241.
