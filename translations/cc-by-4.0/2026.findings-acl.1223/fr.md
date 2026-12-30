> Machine translation (fr) of "Kumatigi: Quality-Driven Data Augmentation for Low-Resource Machine Translation" by Cheick Tidiani Cissé, https://aclanthology.org/2026.findings-acl.1223/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kumatigi : Augmentation des données axée sur la qualité pour la traduction automatique à faibles ressources

Cheick Tidiani Cissé

**Affiliations**  
Cheick Tidiani Cissé  
Orange Research  
  
*

## Résumé

La traduction automatique neuronale pour les langues extrêmement peu dotées fait face à des défis cumulatifs : des données parallèles rares, une incohérence orthographique et l'absence de métadonnées de qualité pour un entraînement rigoureux. Nous présentons Kumatigi, un corpus français-bambara annoté en qualité combinant une curation systématique avec des stratégies d'augmentation de données adaptées au bambara. Nous fournissons 67k paires notées de qualité qui permettent un filtrage ciblé des données et résolvent les problèmes de normalisation orthographique omniprésents dans les ressources existantes. Notre cadre de génération de double jeu de données exploite stratégiquement la traduction aller-retour, produisant des paires synthétiques pour le renforcement de la fluidité aux côtés de paires rétrotraduites qui préservent le vocabulaire authentique pour l'expansion de la couverture. Nous introduisons en outre des techniques d'augmentation linguistiquement motivées traitant la variabilité orthographique du Bambara, améliorant la robustesse du modèle pour le texte du monde réel. Les expériences avec l'ajustement fin basé sur LoRA démontrent des améliorations constantes selon les métriques automatiques, notre système complet atteignant jusqu'à +3–4 BLEU par rapport à des références solides. Les stratégies de génération et d'augmentation de données contribuent à +1-2 BLEU au-delà des seules données parallèles de haute qualité. Une évaluation humaine par des locuteurs natifs confirme que ces améliorations automatiques s'alignent sur des gains substantiels en adéquation et fluidité de la traduction, notre meilleur modèle s'approchant de la qualité de traduction de référence humaine. Notre méthodologie fournit un cadre reproductible applicable à d'autres langues sous-dotées faisant face à des défis de données similaires.

## 1 Introduction

Les langues extrêmement peu dotées posent des défis uniques pour la traduction automatique neuronale (NMT) : des corpus parallèles limités, un texte monolingue rare, une incohérence orthographique et des licences restrictives. Ces défis sont particulièrement aigus pour les langues africaines, où la rareté des données se combine à une numérisation limitée, une qualité d'annotation variable et des efforts de standardisation incohérents. Le bambara, une langue mande morphologiquement riche parlée par 30 à 40 millions de personnes au Mali et dans les régions voisines, illustre ces contraintes. Malgré les initiatives de Masakhane (Orife et al., 2020) et des institutions comme AMALAN et INALCO, les données parallèles restent sévèrement limitées. Le bambara est en outre confronté à plusieurs systèmes d'écriture (latin, adjami, n'ko), des caractères spéciaux (par exemple ɛ, ɔ, ɲ) fréquemment remplacés par des approximations ASCII, et des licences de contenu restrictives (Costa-Jussà et al., 2022) qui limitent la distribution des ressources.

Les travaux récents de (Tapo et al., 2025) ont contribué au premier corpus parallèle substantiel (47k paires français-Bambara), mais des lacunes critiques subsistent : les ressources existantes manquent de métadonnées de qualité forçant les praticiens à traiter tous les échantillons de manière égale, l'exploitation systématique des données monolingues abondantes par le biais d'une augmentation fondée sur des principes reste sous-explorée, et l'évaluation se concentre généralement sur un seul jeu de données intradomaine.

Nous relevons ces défis grâce à Kumatigi, une méthodologie systématique pour le développement de corpus dans des contextes à très faibles ressources. Notre travail répond aux questions de recherche suivantes :

RQ1 Comment pouvons-nous créer des corpus annotés de qualité qui permettent une sélection de données méthodique et une annotation prioritaire ?

RQ2 Quelles stratégies d’augmentation peuvent être adoptées pour exploiter efficacement les données monolingues abondantes pour la NMT à faibles ressources?

RQ3 Comment assurer la robustesse face à la variabilité orthographique et au bruit du monde réel ?

RQ4 L’amélioration de la qualité découlant de la mise à l’échelle des données se manifeste-t-elle uniformément dans l’évaluation automatique et humaine?

Les contributions de l'article incluent : un nouveau corpus français-bambara annoté en qualité (67k), un cadre de génération et de sélection de double jeu de données piloté par la qualité, une augmentation orthographiquement consciente, motivée linguistiquement, adaptée aux défis morphologiques et orthographiques du bambara, de nouveaux résultats empiriques sur la rétrotraduction non étiquetée ou sélectivement étiquetée (hybride) et une évaluation complète par le biais de métriques automatisées et d'évaluation humaine.

## 2 Travaux connexes

## 2.1 TAL pour les langues africaines et ressources bambara

Le TAL des langues africaines a gagné un élan substantiel grâce à des initiatives telles que MasakhaNER (Adelani et al., 2021), AfriMTE (Wang et al., 2024), et AfroMT (Reid et al., 2021), pourtant les modèles multilingues (Costa-Jussà et al., 2022) continuent de mal performer sur le Bambara en raison de données d'entraînement limitées. Récemment, Tapo et al. (2025) ont fourni le premier corpus parallèle substantiel avec 47k paires français-bambara (36k en entraînement), tandis que le Bambara Reference Corpus (Vydrin et al., 2011) fournit des textes monolingues étendus à travers plusieurs domaines. Malgré les progrès, des défis persistent : l'incohérence orthographique, la couverture limitée des domaines, et des pipelines d'annotation non durables (Nekoto et al., 2020). Surtout, les jeux de données existants manquent de métadonnées de qualité, obligeant les praticiens à traiter tous les échantillons de manière égale ou à appliquer un filtrage grossier. De plus, l'augmentation de données systématique et l'exploitation des données monolingues par rétrotraduction restent peu explorées pour le Bambara (Sennrich et al., 2016), malgré leur efficacité prouvée lorsque les données parallèles sont rares.

## 2.2 Augmentation des données pour la NMT à faibles ressources

Les méthodes d'extraction de bitextes (Schwenk, 2018; Schwenk et al., 2021) ont permis la construction de grands corpus parallèles, mais elles restent difficiles à appliquer efficacement aux langues extrêmement peu dotées comme le Bambara. Dans notre cas, le Bambara a une présence très limitée sur le web et une alternance codique fréquente avec le français, ce qui réduit l'efficacité de l'extraction basée sur le web. Néanmoins, les approches d'extraction à amorces fondées sur LASER (Language-Agnostic SEntence Representations) pourraient encore être utiles, par exemple, pour filtrer les paires rétrotraduites ou aligner les corpus disponibles. La rétrotraduction (BT) (Sennrich et al., 2016) génère des paires parallèles synthétiques en traduisant le texte monolingue cible dans la langue source, créant des paires avec des cibles authentiques et des sources générées par le modèle. Bien qu'efficace jusqu'à un ratio synthétique-authentique de 1:1 (Poncelas et al., 2018), le BT dépend fortement de la qualité du modèle inverse—les données hors domaine peuvent déclencher des hallucinations (Wang et Sennrich, 2020), entraînant des textes sources bruités. Les améliorations de la BT incluent des stratégies d'échantillonnage ou de bruitage (Edunov et al., 2018), le filtrage de qualité, et la rétrotraduction taguée (Caswell et al., 2019) qui a montré des améliorations. D’autres méthodes d’augmentation comprennent la substitution lexicale (Fadaee et al., 2017) et la génération de données à l’aide de modèles de langage génératif (Oh et al., 2023) en paraphrasant par exemple. Cependant, la plupart de ces augmentations sont indépendantes de la langue et ignorent les propriétés morphologiques. Pour des langues riches en morphologie comme le Bambara, des augmentations spécifiques à la langue (élision, synonymes, etc.) pourraient offrir un potentiel inexploité comme présenté dans cette étude.

## 2.3 Évaluation et sélection de la qualité des données

La qualité des données est particulièrement critique dans les contextes peu dotés où chaque échantillon d'entraînement influence de manière disproportionnée le comportement du modèle. Les approches d'évaluation de la qualité (QE) (Zerva et al., 2022) prédisent la qualité de traduction sans traductions de référence, permettant le filtrage des données parallèles bruitées (Koehn et al., 2018), avec un filtrage basé sur l'entropie croisée donnant des scores BLEU sensiblement améliorés (Junczys-Dowmunt, 2018). Les métriques neuronales QE récentes affinent les modèles multilingues pré-entraînés pour prédire les scores de qualité. COMET (Rei et al., 2020) a établi ce paradigme, avec AfriCOMET (Wang et al., 2024) étendant la couverture à 21 langues africaines mais excluant notablement le bambara. La notation alternative basée sur l'incertitude (Wang et al., 2019) permet un entraînement sensible à la qualité et des stratégies d'apprentissage actif (Settles, 2009). Bien que ces avancées fournissent des cadres précieux, les méthodologies pratiques pour créer des corpus annotés en qualité restent limitées pour les langues extrêmement peu dotées. Nous comblons ces lacunes grâce à Kumatigi et son processus de curation des données, décrit ci-dessous.

## 3 Le jeu de données Kumatigi

Cette section présente Kumatigi, notre corpus franco-bambara annoté de qualité, détaillant les sources de données, les considérations de licence et les méthodologies de création. Nous distinguons les données publiquement diffusables des données réservées à l'entraînement afin de garantir le respect des exigences de licence tout en maximisant l'utilité pour la recherche.

## 3.1 Stratégie de collecte de données et octroi de licences

Notre développement du corpus a suivi une approche à deux niveaux basée sur les contraintes de licence:

Niveau 1 : Les données publiquement diffusables incluent des matériaux avec des licences permissives qui permettent la redistribution. Ce niveau constitue le noyau de notre publication publique.

Niveau 2 : Les données réservées à l'entraînement sont constituées de matériel sous licences restrictives. Ils sont utilisés exclusivement pour l'entraînement de modèles et l'adaptation de paires de langues, mais ne sont pas redistribués.

## 3.1.1 Socle : Le Corpus Bayelemabaga

Notre travail s'appuie sur Bayelemabaga (Tapo et al., 2025), le plus grand corpus français-bambara précédent avec 47k paires de phrases (entraînement, développement, test). Bien que Bayelemabaga ait représenté une étape significative, notre analyse a révélé des limitations critiques : (1) des erreurs orthographiques fréquentes dans la représentation des caractères spéciaux (ɛ→e, ɔ→o, ɲ→ny), et (2) l'absence de métadonnées de qualité rendant difficile la distinction des paires de haute qualité des exemples bruités, certains désalignements étant probablement dus à une extraction automatique.

## 3.1.2 Correction et normalisation du corpus

Le bambara utilise des caractères spéciaux essentiels pour la distinction lexicale—par exemple, fɛɛrɛ (stratégie) vs. feere (vendre) ; nɔgɔ (saleté) vs. nogo (intestin). Nous avons appliqué une correction systématique en utilisant: (1) des règles automatisées basées sur des motifs pour les cas de confiance élevée, et (2) une vérification manuelle pour les contextes ambigus où le jugement du locuteur natif était requis. De plus, nous avons manuellement affiné environ 1k paires présentant des problèmes sémantiques.

Pour l'ensemble de test, nous avons ajouté 245 traductions alternatives en bambara là où plusieurs équivalents valides existent, créant l'ensemble de test Kumatigi—une version améliorée de l'ensemble de test Bayelemabaga original avec une meilleure couverture de la variation de traduction. Le corpus corrigé de Bayelemabaga fait partie de l’ensemble de données de Kumatigi et sera publié sous licence CC BY-SA, conformément à la licence du corpus original.

## 3.1.3 Sources de données publiquement diffusables

Traductions Project Gutenberg : Nous avons utilisé des textes littéraires français de Project Gutenberg, qui sont dans le domaine public et exempts de restrictions de droit d'auteur. À l'aide d'un modèle NLLB-200-600M adapté au domaine, nous avons traduit environ 280 000 phrases françaises en bambara, formant des données partiellement synthétiques, chacune recevant un score de qualité tel que décrit à la section 3.2.4. Un sous-ensemble de 8 000 paires a fait l'objet d'une évaluation manuelle de la qualité par des locuteurs natifs. Cela constitue la principale composante de notre publication publique, fournissant aux chercheurs des données parallèles de haute qualité et légalement distribuables couvrant les domaines littéraires et narratifs.

Contenu communautaire contemporain : Nous avons collecté environ 1 250 paires à partir d'observations quotidiennes du bambara écrit et parlé, en nous concentrant sur les expressions culturellement significatives, le vocabulaire contemporain et les cas de traduction difficiles. L'accent a été mis sur les phrases avec des références culturelles ou une terminologie émergente absente des corpus existants. De plus, nous avons généré 1 640 paires en extrayant des entrées d'un dictionnaire français-bambara et en créant des phrases exemples contextuellement appropriées, assurant une couverture du vocabulaire de base avec des schémas d'utilisation naturels.

Documents historiques : Nous avons numérisé des manuscrits, des journaux et des documents éducatifs en bambara issus du Bambara Reference Corpus en utilisant un modèle OCR basé sur Mistral. L'extraction brute a donné plus de 110 000 phrases monolingues avec 105 000 conservées après filtrage (doublons, phrases courtes, etc.). Ces textes (1970–2020) contiennent un vocabulaire culturellement spécifique, des expressions idiomatiques et des proverbes qui représentent des schémas linguistiques authentiques de plus en plus rares dans l'usage contemporain, les rendant précieux mais difficiles à traduire, même pour les locuteurs natifs. Les sorties OCR présentaient des erreurs systématiques de reconnaissance de caractères, en particulier pour les caractères spéciaux (par exemple, ɛ→c, ɔ→o, etc.). Nous avons distingué entre les erreurs explicites et implicites lors du post-traitement. Les erreurs explicites correspondent à des erreurs OCR systématiques et prévisibles ou à des approximations ASCII causées par des limitations de clavier, qui suivent des schémas cohérents et pourraient donc être corrigées globalement dans les cas de haute confiance. Les erreurs implicites sont des ambiguïtés dépendantes du contexte, où une forme peut refléter soit une variante orthographique légitime, soit une erreur OCR. Ces cas ont nécessité une vérification manuelle par les locuteurs natifs pour décider si la variation devait être conservée en tant que forme dialectale/orthographique ou corrigée. Dans l'ensemble, les textes extraits ont subi un post-traitement manuel approfondi et chronophage, réduisant considérablement les erreurs OCR.

## 3.1.4 Sources de données réservées à l'entraînement

Contenu extrait du Web : Nous avons collecté environ 12 000 phrases monolingues en bambara à partir de sites web en bambara, de publications gouvernementales (Mali) et de sources d'information. En raison de restrictions de droits d'auteur ou de l'absence d'autorisation explicite de redistribution, ces phrases ne sont utilisées que pour l'apprentissage de modèles et l'adaptation de paires de langues. Nous fournissons des URL sources et des horodatages de collecte sous forme de métadonnées pour permettre à d'autres de négocier l'accès ou de reconstruire des ensembles de données similaires de manière indépendante.

Intégration du jeu de données NLLB : Nous avons intégré des paires français-bambara du jeu de données NLLB (Costa-Jussà et al., 2022), qui permet une utilisation à des fins de recherche et d'entraînement, mais pas de redistribution. Le corpus présentait un bruit important, y compris une orthographe incohérente, des erreurs d'alignement et des artefacts d'extraction, nécessitant une revue manuelle systématique. Environ 4k phrases ont été annotées par des humains avec des scores de qualité. Ceux-ci sont utilisés exclusivement pour l'entraînement de nos modèles; les chercheurs devraient accéder aux données NLLB directement à partir de la version officielle de Meta AI.

Grâce à ces efforts, et au-delà du socle Bayelemabaga normalisé et corrigé, nous avons ajouté environ 21k nouvelles paires de phrases entièrement annotées/revisées par des humains et plus de 360k paires synthétiques/rétrotraduites.

## 3.2 Augmentation stratégique de données via l'extraction de connaissances

Notre collecte de données a produit environ 67 000 paires parallèles de haute qualité ainsi que plus de 360 000 phrases monolingues. Ce déséquilibre, une abondance de données monolingues mais une rareté de supervision parallèle, est caractéristique des scénarios à faibles ressources et présente à la fois un défi et une opportunité pour l'expansion méthodique du corpus.

## 3.2.1 Motivation et cadre

Notre cadre exploite la confiance du modèle, les échecs comme des signaux informatifs pour identifier les lacunes de connaissances et optimiser l'effort d'annotation. Nous exploitons systématiquement ces signaux à travers trois étapes: (1) l'adaptation de la paire de langues pour créer un modèle de base porteur de connaissances, (2) la génération de doubles ensembles de données via la traduction aller-retour, et (3) le filtrage et la priorisation basés sur la qualité pour l'annotation humaine ciblée.

## 3.2.2 Étape 1 : Adaptation des paires de langues

Nous réglons finement NLLB-200-600M (Costa-Jussà et al., 2022) sur nos 57k paires d'entraînement de haute qualité, créant un modèle adapté à la paire de langues qui encode les schémas lexical, syntaxique et culturel spécifiques à la traduction français-Bambara. Ce modèle adapté sert un double objectif : un traducteur pour l'augmentation de données et un extracteur de connaissances révélant les lacunes de vocabulaire à travers son comportement de traduction.

## 3.2.3 Étape 2 : Génération de double ensemble de données

Étant donné un texte monolingue Bambara BM<sub>orig</sub>, nous effectuons une traduction aller-retour (RTT) : la traduction directe produit du français (BM<sub>orig</sub> → FR<sub>trans</sub>), suivie d'une rétrotraduction en Bambara (FR<sub>trans</sub> → BM<sub>back</sub>). Ce processus donne deux types de paires d'entraînement distincts :

Paires synthétiques (FR<sub>trans</sub>, BM<sub>back</sub>) : Les deux côtés sont générés par le modèle, représentant les schémas de traduction appris par le modèle et sa cohérence interne. Ces paires renforcent les connaissances existantes et fournissent des exemples fluides et cohérents dans la distribution apprise par le modèle. Dans de nombreux cas, elles représentent des paraphrases du contenu original, contribuant à la fluidité côté cible et à la robustesse face à la variation lexicale. De plus, les paires synthétiques servent de mécanisme de régularisation lors du réglage fin sur des données semi-supervisées, aidant à atténuer l'oubli catastrophique des connaissances antérieures du modèle.

Paires rétrotraduites (FR<sub>trans</sub>, BM<sub>orig</sub>): La cible conserve le texte monolingue authentique pendant que la source est générée par le modèle. Ces paires sont particulièrement précieuses car elles révèlent un vocabulaire, des expressions et des schémas potentiellement absents de la distribution apprise par le modèle. Surtout, lorsque FR<sub>trans</sub> est sémantiquement désaligné avec BM<sub>orig</sub>, la divergence entre BM<sub>back</sub> et BM<sub>orig</sub> signale où la connaissance du modèle est incomplète, probablement là où la supervision est la plus nécessaire.

Pour les phrases monolingues en français, nous appliquons la traduction directe FR<sub>orig</sub> → BM<sub>trans</sub>, créant des paires avec des scores de confiance comme décrit dans la Section 3.2.4. Ce traitement asymétrique reflète notre objectif principal d'élargir la couverture du vocabulaire bambara et d'améliorer la traduction du français vers le bambara. Plus de détails à l'annexe A.

## 3.2.4 Étape 3 : Estimation de la qualité et priorisation

Nous attribuons des scores aux paires synthétiques et rétro-traduites en estimant les scores de confiance basés sur le type de paire et la connaissance interne du modèle.

Les paires synthétiques reçoivent des scores basés sur l'échantillonnage par abandon de Monte Carlo (Wang et al., 2019) : nous générons K traductions avec l'abandon activé et calculons les métriques d'incertitude, y compris la confiance moyenne (espérance), la variance, le coefficient de variation et l'étendue min-max en utilisant les probabilités des tokens. Ces métriques sont combinées en un score de confiance comme suit :

p05-01.png

où S = 1/(1 + CoV) et C = 1 - spread.

Les paires rétro-traduites combinent les scores de confiance (BM<sub>orig</sub> → FR<sub>trans</sub>) avec la similitude aller-retour en comparant BM<sub>orig</sub> à BM<sub>back</sub> via la similitude des caractères (bibliothèque python difflib). Le score final mélange les deux signaux :

p05-02.png

α est fixé empiriquement à 0,6 pour équilibrer les scores.

Toutes les notes automatiques sont mises à l'échelle de [0.25, 0.68] pour les distinguer des données examinées par des humains (≥ 0.7). Cette notation de qualité présente trois avantages: (1) filtrage de qualité pour ne conserver que les paires au-dessus du seuil d'entraînement, (2) échantillonnage d'incertitude pour prioriser les paires à faible score pour la correction humaine où la valeur d'apprentissage est la plus élevée, et (3) raffinement progressif à mesure que les ressources d'annotation le permettent.

## 3.3 Augmentation de données linguistiques

Pour améliorer la robustesse aux bruits du monde réel, aux fautes de frappe, aux artefacts OCR, aux variations orthographiques, nous appliquons une augmentation de données avec une probabilité p<sub>i</sub> pendant l'entraînement. Toutes les augmentations ciblent uniquement le texte source, préservant ainsi une cible propre.

## Augmentation spécifique au Bambara

Trois phénomènes courants dans le texte Bambara naturel sont simulés : (1) l'élision (ka a → k'a, ye a → y'a), (2) la substitution de caractères spéciaux (ɛ → {e, è, ë}, ɔ → {o, ò, ô}, ɲ → {ny, ni}, ŋ → {ng, n}), reflétant les limitations des claviers et les erreurs d'encodage et (3) les variantes morphologiques (mɔgɔ ↔ maa "personne"), tirant parti de la nature agglutinante du Bambara.

## Augmentation spécifique au français

Nous supprimons ou corrompons aléatoirement les accents (à → a, é → e, ç → c), simulant ainsi le texte informel, courant dans le contenu numérique français.

## Augmentation indépendante de la langue

Quatre catégories mutuellement exclusives simulent la dégradation générale du texte : (1) niveau caractère : fautes de frappe, échanges de touches adjacentes, bruit de clavier ; (2) confusion visuelle : substitutions de type OCR (O↔0, l↔1, I↔1) ; (3) niveau mot : suppression des mots de contenu (en conservant les mots fonctionnels) ; (4) formatage : suppression de la ponctuation, changements de casse, variation des espaces. De plus, la transformation de casse est appliquée à la fois à la source et à la cible avec une faible probabilité après avoir observé une qualité de prédiction inférieure sur les entrées en majuscules.

## Exemple

p05-03.png

Cette stratégie d’augmentation combine des connaissances linguistiques (spécifiques au bambara/français) avec du bruit indépendant de la langue, préparant des modèles pour la variabilité orthographique inhérente aux textes en langues à faibles ressources où la standardisation est incomplète.

## 3.4 Analyse de corpus

Les tableaux 1 et 2 présentent des statistiques complètes comparant Kumatigi aux ressources franco-Bambara existantes. Pour une comparaison équitable, les statistiques sont calculées uniquement sur les paires de haute qualité, révisées par des humains (q ≥ 0,7) de notre corpus. Les avantages de Kumatigi deviennent encore plus prononcés lorsque l'on inclut l'ensemble de données complet avec des paires synthétiques et rétro-traduites (q < 0,7), ce qui élargit considérablement la couverture du vocabulaire et la diversité des domaines.

## 3.4.1 Statistiques et comparaison

Le tableau 1 présente une comparaison de corpus, y compris les vocabulaires calculés en utilisant le tokeniseur NLLB-200 pour la tokenisation. Kumatigi fournit 57k paires d'entraînement de haute qualité, une augmentation de 58% par rapport aux 36k paires de Bayelemabaga. Kumatigi et Bayelemabaga présentent des longueurs de phrase moyennes similaires (18-23 jetons), tandis que FLORES-200+ contient des phrases considérablement plus longues (38-40 jetons), reflétant son accent sur le texte écrit formel et professionnel. Cette disparité de longueur a des implications importantes pour l'évaluation: les phrases plus longues posent généralement de plus grands défis de traduction en raison de la complexité syntaxique accrue et de la diversité lexicale.

p06-01.png

Tableau 1 : Comparaison des corpus FR-BM parallèles. BM = Bambara, FR = français.

## 3.4.2 Analyse de la couverture du vocabulaire

Pour évaluer la complémentarité entre les jeux de données, nous calculons les taux de mots hors vocabulaire (OOV) mesurant la quantité de mots dans les jeux de données de test qui sont absents des jeux de données de référence (Tableau 2). Les deux corpus ont été normalisés en Unicode, mis en minuscules et tokenisés au niveau du mot. La ponctuation de bordure et les formes numériques ont été normalisées pour réduire la variation orthographique. Les taux de OOV au niveau du mot ont été calculés pour quantifier la nouveauté lexicale introduite par le nouveau corpus. Cela révèle si les nouvelles données introduisent un vocabulaire nouveau ou simplement consolident les existants.

p06-02.png

Tableau 2 : Taux de mots hors vocabulaire entre les ensembles de données.

Le tableau 2 montre les taux élevés d'OOV lors de l'utilisation de Bayelemabaga comme référence et de Kumatigi comme test (27 % BM, 22 % FR). Cela démontre que notre corpus introduit un nouveau vocabulaire substantiel au-delà de la normalisation orthographique. À l'inverse, le faible taux d'OOV de Kumatigi sur Bayelemabaga (1 %) indique une couverture complète des travaux antérieurs. Cette analyse confirme que Kumatigi fournit un contenu complémentaire plutôt que redondant. D'autre part, on peut observer des taux OOV élevés lorsque FLORES-200+ est utilisé comme ensemble de test pour les deux ensembles de données, donnant une indication sur le changement de domaine. De plus, un taux OOV plus élevé avec le Bambara confirme la nature morphologiquement riche du Bambara.

## 4 Expériences

Pour démontrer l'utilité du corpus et l'efficacité des techniques de génération/augmentation de données, nous avons mené des expériences complètes en comparant des modèles de traduction entraînés sur différentes portions de Kumatigi par rapport à d'autres ensembles de données existants.

## 4.1 Configuration expérimentale

Nous réglons finement NLLB-200-distilled-600M (Costa-Jussà et al., 2022), un modèle de 600M de paramètres couvrant le Bambara parmi 200 langues, en équilibrant performance et efficacité computationnelle. Nous utilisons LoRA (Hu et al., 2022) avec un rang r = 32 appliqué à toutes les couches d'attention et de feed-forward, permettant une adaptation efficace tout en préservant les capacités multilingues du modèle prétraîné. Il est à noter que le modèle est entraîné dans les deux sens avant l'évaluation finale. Nous avons choisi NLLB-200 en nous basant à la fois sur des preuves antérieures et des considérations pratiques. Des travaux comparatifs antérieurs (Tapo et al., 2025) ont montré que NLLB-200 surpasse les alternatives telles que mBART, mT5 et M2M-100 pour la TA Bambara dans les contextes zero-shot et affinés. Sa prise en charge explicite du Bambara est également importante, car de nombreux modèles multilingues ne couvrent pas la langue. De plus, l'entraînement à partir de zéro est impensable dans notre contexte peu doté, et nos expériences préliminaires ont confirmé que NLLB-200 offre de fortes performances à la fois pour la synthèse de données et la traduction finale. L'exploration d'autres architectures reste un travail futur.

Afin d'assurer une évaluation robuste, toutes les expériences sont menées avec trois essais indépendants utilisant différentes graines aléatoires, permettant un test de signification statistique via un test t apparié. Nous sélectionnons les points de contrôle en fonction de la meilleure validation BLEU et rapportons les scores moyens avec écart-type. Le tableau 3 résume notre configuration d'entraînement. Les calculs ont été effectués sur un GPU L40S (48GB).

## 4.1.1 Cadre d'évaluation

Le cadre d'évaluation est divisé en 2 parties : l'évaluation basée sur des métriques automatisées et l'évaluation humaine. Pour tenir compte de la distribution différente des données dans le domaine et hors du domaine, nous avons utilisé 3 ensembles de test : l'ensemble de test Kumatigi qui est dans le domaine, l'ensemble de test FLORES-200+, un jeu de données hors domaine utilisé pour les bancs d'essai et l'ensemble de test Bayelemabaga utilisé dans des travaux antérieurs. Comme dans les travaux existants, nous employons BLEU (Papineni et al., 2002), chrF++ (Popović, 2017), TER (Snover et al., 2006) comme métriques automatiques pour établir des résultats quantitatifs. BLEU est une métrique orientée précision qui mesure le chevauchement de n-grammes (n=1..4). Malgré ses limitations connues, BLEU reste la norme pour la comparabilité. chrF++ (Character-level F-score) intègre des n-grammes de caractères et des n-grammes de mots. Probablement plus robuste à la variation morphologique que BLEU, particulièrement pertinent pour les propriétés agglutinantes du Bambara. TER (Translation Edit Rate) mesure les modifications minimales (insertions, suppressions, substitutions, décalages) pour transformer l'hypothèse en référence. Le tableau 4 résume le cadre d'évaluation.

p07-01.png

Tableau 3 : Hyperparamètres d'entraînement pour toutes les expériences.

p07-02.png

Tableau 4 : Ensembles de test et métriques d'évaluation.

## 4.2 Résultats

Cette section est divisée en deux parties : performance globale avec les références et évaluation humaine.

## 4.2.1 Performance globale de la traduction

Les résultats du tableau 5 démontrent des améliorations constantes sur toutes les métriques et tous les ensembles de test lors de l'entraînement sur les paires de Kumatigi. Plus précisément, on peut observer des gains allant jusqu'à +3–4 BLEU sur les modèles entraînés sur le corpus Bayelemabaga. L'incorporation de paires synthétiques et de rétro-traduction permet d'obtenir un gain supplémentaire de +2 BLEU, confirmant que l'exploitation stratégique des données monolingues peut améliorer les performances de traduction à un coût relativement faible. L'impact de l'augmentation des données linguistiques est principalement visible dans la direction Bambara-français. En effet, il apporte des améliorations de +1 BLEU sur les ensembles de test Kumatigi, Bayelemabaga. Cependant, ce n'est pas le cas pour l'ensemble de test FLORES-200+, suggérant moins de variations. Dans les scénarios de déploiement en conditions réelles, où les entrées présentent des incohérences substantielles de caractères, une variabilité et un bruit de transcription, nous observons une robustesse de traduction qualitativement meilleure.

D'autre part, les métriques sur l'ensemble de test FLORES-200+ sont notablement plus faibles dans toutes les configurations. Comme discuté dans la section 3.4.2, cet ensemble de données est hors domaine avec des taux d'OOV plus élevés et des phrases plus longues, ce qui pourrait expliquer les scores réduits. Néanmoins, même sur cet ensemble de test difficile, les performances ont considérablement augmenté par rapport aux références. Un autre point important est que les métriques sont meilleures (+2 BLEU) sur l'ensemble de test de Kumatigi par rapport à celui de Bayelemabaga, même en zero-shot. Cela est principalement dû à la correction orthographique et à la normalisation appliquées sur l'ensemble de test de Bayelemabaga pour produire l'ensemble de test de Kumatigi, révélant l'impact d'un tel processus.

## 4.2.2 Évaluation humaine

Pour valider que les améliorations quantitatives reflètent de véritables gains en qualité de traduction, trois locuteurs natifs du bambara ont indépendamment évalué 120 traductions stratifiées par ensemble de test (60 de Kumatigi, 60 de FLORES-200+) et divergence de traduction. Nous avons utilisé un échantillonnage basé sur les quartiles (25% de chaque quartile de divergence), assurant une couverture à travers différents niveaux de difficulté. La divergence a été calculée en utilisant la distance cosinus TF-IDF entre les sorties du système. Conformément aux directives de l'évaluation directe (Barrault et al., 2020), les annotateurs ont noté l'adéquation (préservation du sens) et la fluidité (naturalité grammaticale) sur des échelles de 3 points (1=faible, 2=adéquat, 3=parfait), sans connaître l'identité du système. Les traductions de référence ont été incluses en tant que système supplémentaire pour contextualiser les performances de MT. Nous avons comparé quatre systèmes : Bayelemabaga (référence issue des travaux antérieurs), Kumatigi HQ (entraîné uniquement sur des paires étiquetées par des humains), Kumatigi SB (paires étiquetées par des humains plus paires synthétiques et rétro-traduites), et la traduction de référence.

Les résultats (Tableau 6) confirment que les améliorations des métriques automatiques corrèlent avec le jugement humain : Kumatigi SB obtient les scores les plus élevés sur les deux ensembles de test, avec des gains substantiels sur Bayelemabaga de +15 % sur Kumatigi (+0,34 en adéquation, +0,22 en fluidité) et +23 % sur FLORES (+0,35 en adéquation, +0,35 en fluidité). Cet alignement entre l'évaluation automatique et humaine valide que les paires synthétiques et de rétro-traduction apportent de vrais gains. Le classement des systèmes par évaluation humaine reflète parfaitement les métriques automatiques : Kumatigi SB > Kumatigi HQ > Bayelemabaga à la fois en termes d'adéquation et de fluidité. Notamment, Kumatigi SB obtient des scores comparables ou supérieurs aux traductions de référence humaines sur les données intra-domaines (2,59 contre 2,34 en adéquation sur Kumatigi). Dans les jugements de préférence par paires, la référence a été préférée le plus fréquemment (23,1 %), suivie de Kumatigi SB (16,7 %), Kumatigi HQ (11,4 %) et Bayelemabaga (10,3 %). Lorsque comparé directement aux traductions de référence, Kumatigi SB a démontré une adéquation supérieure dans 33,6 % des cas contre 30,7 % pour Kumatigi HQ et 25,8 % pour Bayelemabaga, avec des tendances similaires pour la fluidité. D'après une observation rapide des sorties des systèmes, la référence dépasse les autres systèmes principalement sur les registres scientifiques et techniques avec OOV. Cette observation concerne principalement l'ensemble de test FLORES-200+ et était attendue comme analysé dans 3.4.2.

p08-01.png

Tableau 5 : Principaux résultats des ensembles de tests. « Augmentation SB » comprend les paires synthétiques et rétro-traduites. « Augmentation L » est pour l'augmentation linguistiquement motivée. Le caractère gras indique le meilleur rendement. Signifiance statistique calculée à l'aide du test t apparié : ∗ p < 0,05, † p < 0,01, ‡ p < 0,001.

p08-02.png

Tableau 6 : Scores de l'évaluation humaine (moyenne±écart-type). Concordance inter-juges : α de Krippendorff = 0,39 (adéquation), 0,40 (fluidité).

p08-03.png

Tableau 7: Évaluation humaine stratifiée par divergence de traduction.

Le tableau 7 révèle que l'avantage de Kumatigi SB augmente systématiquement avec la difficulté de traduction: dans les cas de faible divergence (Q1), tous les systèmes fonctionnent de manière similaire (2,30-2,33 adéquation), mais dans les cas de forte divergence (Q4), Kumatigi SB surpasse considérablement les autres (+0,27 adéquation sur Kumatigi HQ, +0,65 sur Bayelemabaga). Cela démontre que les données synthétiques améliorent spécifiquement la robustesse sur les traductions difficiles où les systèmes divergent le plus.

Globalement, l'évaluation humaine confirme trois résultats clés : (1) l'alignement des métriques automatiques avec les jugements de qualité humains, (2) l'augmentation de données synthétiques apporte des améliorations mesurables à la fois en adéquation et en fluidité, et (3) ces gains sont les plus marqués pour les traductions difficiles, suggérant que notre approche aborde avec succès la longue traîne des défis de traduction dans les contextes peu dotés. Des échantillons qualitatifs ainsi que des explications peuvent être trouvés en annexe B.

## 5 Conclusion

Ce travail a introduit Kumatigi, le plus grand corpus français-bambara (67k de haute qualité) ainsi qu'une approche d'augmentation/génération de données, atteignant des performances de traduction de l'état de l'art (+3–4 BLEU par rapport aux travaux antérieurs), cohérentes avec l'évaluation humaine. Nous avons proposé une recette systématique pour le développement de corpus à faibles ressources en tirant parti de la traduction aller-retour pour générer deux ensembles de données distincts - des paires synthétiques complètes pour l'extraction des connaissances, la correction et des paires rétrotraduites préservant des cibles monolingues authentiques pour l'expansion du vocabulaire. Notre approche propose un mélange stratégique des données (paires entièrement synthétiques, rétro-traduites) avec des scores appropriés (score de confiance, similitude aller-retour) et une annotation ciblée via un échantillonnage d'incertitude, transformant la contrainte typique des faibles ressources (monolingue abondant, parallèle rare) en un avantage. Les résultats montrent des améliorations claires à la fois avec les paires de haute qualité Kumatigi et la composante d'augmentation des données. Bien que notre méthodologie de collecte, d'annotation et d'expansion de données ait été développée dans le contexte de la traduction du français au bambara, elle reste un modèle méthodologique applicable à d'autres langues africaines sous-équipées confrontées à des défis similaires de rareté des données.

## Les travaux futurs

Les travaux futurs comprennent la poursuite de l'amélioration et de l'expansion du corpus de Kumatigi. Nous avons l'intention de le maintenir, de le publier publiquement avec des versions à mesure qu'il grandit, dans un cadre de raffinement itératif des ensembles de données. De plus, nous pensons que les scores de qualité peuvent être utilisés pour mettre en place ou intégrer le Bambara à AfriCOMET, qui n'inclut actuellement pas le Bambara.

## Remerciements

Ce travail a été mené en tant qu'initiative de recherche indépendante en dehors des responsabilités professionnelles de l'auteur chez Orange. Nous sommes profondément reconnaissants à la direction d'Orange d'avoir gracieusement fourni l'accès à l'infrastructure GPU qui a rendu cette recherche possible. Merci à Moussa Albert Cissé qui a participé activement au processus de curation des données. Un grand merci aux collègues pour leurs précieux commentaires sur les ébauches de manuscrits.

## Limites

Bien que notre curation des ensembles de données, notre cadre de génération et notre méthodologie de notation de la qualité soient indépendants de la langue, ce travail se concentre exclusivement sur la traduction français-Bambara. La généralisation à d'autres paires de langues à faibles ressources ayant des propriétés typologiques différentes (par exemple, morphologie non agglutinante, tonale vs non tonale) nécessite une validation empirique. Nos scores de qualité reflètent un jugement de locuteur natif utilisant des grilles de notation cohérentes. Des travaux futurs devraient étudier la concordance inter-juges et l'agrégation de scores multi-annotateurs. Le corpus présente un biais de domaine vers les textes littéraires, les registres conversationnels, les nouvelles, les matériaux religieux et les documents historiques, avec une couverture limitée des registres techniques et scientifiques. Nos expériences utilisent exclusivement l'ajustement fin de NLLB-200, ce qui peut renforcer les biais existants dans le modèle pré-entraîné plutôt que d'apprendre des schémas spécifiques à la langue à partir de zéro. Enfin, nos stratégies d'augmentation abordent la variabilité orthographique mais ne résolvent pas les défis sous-jacents de standardisation de l'orthographe bambara.

## Considérations éthiques

Cette recherche a été menée en accordant une attention particulière aux considérations éthiques:

Sourcing des données : Toutes les sources de données sont conservées avec les URLs et les métadonnées, permettant une distinction complète et une analyse exhaustive.

Avantage pour la communauté: Au-delà de la contribution académique, ce travail vise à permettre des applications pratiques pour les locuteurs bambara: technologie éducative, communication gouvernementale, préservation culturelle et accessibilité numérique.

Libre accès : La publication sous licence permissive garantit que les communautés et les chercheurs de langue bambara du monde entier peuvent bénéficier de ces ressources sans obstacles financiers.

Gouvernance des données : Certains matériaux protégés par le droit d'auteur ont été utilisés temporairement pour l'adaptation de paire de langues pendant l'entraînement. Ces documents ne seront pas redistribués. Tous les ensembles de données publiés sont partiellement ou entièrement synthétiques ou dérivés de sources non protégées par le droit d'auteur

## Notes

* Ce travail a été effectué de façon indépendante en dehors de ses fonctions professionnelles. Les ressources informatiques ont été gracieusement fournies par Orange Research.

1 Institut national des langues et civilisations orientales : https://www.inalco.fr/

2 Partie de l'initiative Corpora Mandeica : http://cormand.huma-num.fr/

## Références

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, and 1 others. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

Loïc Barrault, Magdalena Biesialska, Ondřej Bojar, Marta R. Costa-jussà, Christian Federmann, Yvette Graham, Roman Grundkiewicz, Barry Haddow, Matthias Huck, Eric Joanis, Tom Kocmi, Philipp Koehn, Chi-kiu Lo, Nikola Ljubešić, Christof Monz, Makoto Morishita, Masaaki Nagata, Toshiaki Nakazawa, Santanu Pal, and 2 others. 2020. Findings of the 2020 conference on machine translation (WMT20). In Proceedings of the Fifth Conference on Machine Translation, pages 1–55, Online. Association for Computational Linguistics.

Isaac Caswell, Ciprian Chelba, and David Grangier. 2019. Tagged back-translation. arXiv preprint arXiv:1906.06442.

Marta R Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, and 1 others. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Sergey Edunov, Myle Ott, Michael Auli, and David Grangier. 2018. Understanding back-translation at scale. arXiv preprint arXiv:1808.09381.

Marzieh Fadaee, Arianna Bisazza, and Christof Monz. 2017. Data augmentation for low-resource neural machine translation. arXiv preprint arXiv:1705.00440.

Edward J Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, Weizhu Chen, and 1 others. 2022. Lora: Low-rank adaptation of large language models. ICLR, 1(2):3.

Marcin Junczys-Dowmunt. 2018. Dual conditional cross-entropy filtering of noisy parallel corpora. In Proceedings of the Third Conference on Machine Translation: Shared Task Papers, pages 888–895, Belgium, Brussels. Association for Computational Linguistics.

Philipp Koehn, Huda Khayrallah, Kenneth Heafield, and Mikel L Forcada. 2018. Findings of the wmt 2018 shared task on parallel corpus filtering. In EMNLP 2018 Third Conference on Machine Translation (WMT18), pages 726–739. Association for Computational Linguistics.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, and 1 others. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160.

Seokjin Oh, Su Ah Lee, and Woohwan Jung. 2023. Data augmentation for neural machine translation using generative language model. arXiv preprint arXiv:2307.16833.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, and 1 others. 2020. Masakhane–machine translation for africa. arXiv preprint arXiv:2003.11529.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting of the Association for Computational Linguistics, pages 311–318.

Alberto Poncelas, Dimitar Shterionov, Andy Way, Gideon Maillette de Buy Wenniger, and Peyman Passban. 2018. Investigating backtranslation in neural machine translation. In Proceedings of the 21st Annual Conference of the European Association for Machine Translation, pages 269–278, Alicante, Spain.

Maja Popović. 2017. chrf++: words helping character n-grams. In Proceedings of the second conference on machine translation, pages 612–618.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. Comet: A neural framework for mt evaluation. arXiv preprint arXiv:2009.09025.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021. Afromt: Pretraining strategies and reproducible benchmarks for translation of 8 african languages. arXiv preprint arXiv:2109.04715.

Holger Schwenk. 2018. Filtering and mining parallel data in a joint multilingual space. In Proceedings of the 56th annual meeting of the association for computational linguistics (volume 2: Short papers), pages 228–234.

Holger Schwenk, Guillaume Wenzek, Sergey Edunov, Edouard Grave, Armand Joulin, and Angela Fan. 2021. Ccmatrix: Mining billions of high-quality parallel sentences on the web. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 6490–6500.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016. Improving neural machine translation models with monolingual data. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 86–96, Berlin, Germany. Association for Computational Linguistics.

Burr Settles. 2009. Active learning literature survey.

Matthew Snover, Bonnie Dorr, Richard Schwartz, Linnea Micciulla, and John Makhoul. 2006. A study of translation edit rate with targeted human annotation. In Proceedings of the 7th Conference of the Association for Machine Translation in the Americas: Technical Papers, pages 223–231.

Allahsera Auguste Tapo, Kevin Assogba, Christopher M Homan, M Mustafa Rafique, and Marcos Zampieri. 2025. Bayelemabaga: Creating resources for bambara nlp. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 12060–12070.

Valentin Vydrin, Kirill Maslinsky, Jean-Jacques Méric, and Andrij Rovenchak. 2011. Corpus bambara de référence.

Chaojun Wang and Rico Sennrich. 2020. On exposure bias, hallucination and domain shift in neural machine translation. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 3544–3552, Online. Association for Computational Linguistics.

Jiayi Wang, David Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, and 1 others. 2024. AfriMTE and AfriCOMET: Enhancing COMET to embrace under-resourced African languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997–6023, Mexico City, Mexico. Association for Computational Linguistics.

Shuo Wang, Yang Liu, Chao Wang, Huanbo Luan, and Maosong Sun. 2019. Improving back-translation with uncertainty-based confidence estimation. arXiv preprint arXiv:1909.00157.

Chrysoula Zerva, Frédéric Blain, Ricardo Rei, Piyawat Lertvittayakumjorn, José GC De Souza, Steffen Eger, Diptesh Kanojia, Duarte Alves, Constantin Orasan, Marina Fomicheva, and 1 others. 2022. Findings of the wmt 2022 shared task on quality estimation. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 69–99.

## A Guide d'annotation et processus

Le processus d'annotation a été réalisé par deux locuteurs natifs du bambara. Nous avons utilisé un cadre d'annotation itératif qui a évolué de manuel à semi-supervisé à mesure que la qualité du modèle s'améliorait.

## A.1 Flux de travail d'annotation

## Phase 1 : Annotation manuelle (tours 1–2)

Initialement, après un prétraitement des phrases (filtrage, normalisation, etc.), les annotateurs ont reçu des phrases sources (français ou bambara) puis ont produit manuellement des traductions. Cette phase a établi les normes de qualité de référence et a généré l'ensemble d'entraînement initial.

## Phase 2 : Annotation semi-supervisée (Tours 3+)

Après avoir affiné un modèle initial, nous sommes passés à un cadre semi-supervisé. Les annotateurs ont reçu des phrases sources ainsi que des traductions générées par le modèle et des scores de confiance associés. Leur tâche s’est déplacée vers la validation et la correction plutôt que la traduction à partir de zéro, réduisant considérablement la charge cognitive et le temps d’annotation.

Le score de confiance du modèle a servi de signal de priorisation et les annotateurs se sont concentrés sur les prédictions à faible confiance, où les erreurs étaient plus fréquentes. Cependant, le score de confiance était seulement consultatif ; les annotateurs ont jugé indépendamment la qualité et corrigé les erreurs à haute confiance lorsqu'elles étaient identifiées. Cela a créé une boucle d'apprentissage actif implicite : à mesure que l'annotation progressait, les performances du modèle s'amélioraient sur les cas précédemment problématiques, et les annotateurs se concentraient de plus en plus sur les exemples difficiles restants.

## Raffinement itératif et mise à l'échelle

Au cours de trois itérations d'annotation, nous avons observé des améliorations progressives de la qualité du modèle et développé des intuitions sur les motifs d'erreurs systématiques (par exemple, un vocabulaire rare, des expressions culturelles, des variantes orthographiques). Le cas échéant, les annotateurs ont utilisé de grands modèles de langage (GPT-4, Claude Haiku 4.5) pour paraphraser les phrases sources en français afin d'accroître la fluidité et la diversité, élargissant ainsi la couverture des variations du langage naturel.

Après avoir complété trois itérations avec une qualité de modèle suffisante, nous avons utilisé le meilleur point de contrôle pour traduire automatiquement toutes les données monolingues restantes via rétrotraduction et traduction directe. Ces paires générées par le modèle ont reçu des scores de qualité dans la plage q ∈ [0,25, 0,68] pour les distinguer des traductions humaines annotées acceptables (q ≥ 0,70). Cette stratégie de notation permet: (1) la séparation des données synthétiques des données authentiques pendant l'entraînement, (2) des expériences de filtrage basées sur la qualité, et (3) la priorisation pour un examen humain futur. À mesure que l'annotation continue, les paires générées par le modèle seront progressivement examinées et corrigées par les annotateurs, avec des scores mis à jour pour refléter le jugement humain.

## Infrastructure d'annotation

L'annotation a été réalisée via une application Web personnalisée construite avec Next.js, avec notre modèle NLLB affiné servant de backend pour la pré-annotation. L'interface affichait le texte source, les prédictions du modèle, les scores de confiance et permettait aux annotateurs d'éditer les traductions et d'attribuer des scores de qualité efficacement. Cette infrastructure a soutenu l'itération rapide et le contrôle de la qualité tout au long du processus d'annotation.

## A.2 Grille de notation de qualité

Les annotateurs ont attribué à chaque traduction un score de qualité q ∈ [0, 1] basé sur les critères suivants:

0.00–0.25: Traduction inutilisable. Erreurs sémantiques majeures ou sortie incompréhensible. L'annotateur peut manquer de connaissance du domaine malgré la compréhension de la source.

0,25–0,50: Signification centrale préservée mais erreurs lexicales significatives. Nécessite une révision substantielle.

0,50–0,70: Traduction acceptable avec des problèmes lexicaux ou grammaticaux mineurs. Utilisable pour l'entraînement.

0.70–0.90: Traduction de bonne qualité. Améliorations stylistiques mineures possibles mais sémantiquement exactes.

0.90–1.00: Traduction presque parfaite à parfaite. Naturelle, fluide et précise.

Plusieurs traductions valides étaient autorisées lorsque des alternatives acceptables existaient.

## B Exemples qualitatifs

Pour comprendre plus en détails les motifs d'erreur, les défauts des métriques, nous analysons les motifs de traduction où les scores de métriques et les jugements humains peuvent diverger (Tableau 8). Ref, Bayel, Ku, KuSB correspondent respectivement aux systèmes: reference, bayelemaga, kumatigi, kumatigi (Synthetic + Back-translated pairs). Le tableau 8 montre quelques exemples avec les scores de chrF. On peut remarquer que la métrique automatisée (chrF++) peut être trompeuse car le meilleur système, préféré par les humains, n'a pas toujours le meilleur score. Plus important encore, le classement est corrompu. Au-delà de ce point, globalement tous les systèmes tendent à produire de bonnes traductions ou acceptables sauf dans les cas OOV où les erreurs peuvent être dramatiques.

## C Étude d'ablation

Pour comprendre la contribution de chaque composant dans notre cadre d'augmentation des données, nous effectuons des ablations systématiques en fonction des différents types de jeux de données (synthétiques, rétrotraduits), des seuils de qualité et des stratégies d'étiquetage. Suivant Caswell et al. (2019), nous avons également testé la rétrotraduction étiquetée pour aider le modèle à distinguer les sources de données. Les phrases traduites en retour (source synthétique, cible authentique) sont étiquetées comme [BT] SRC <sub>text</sub> [/BT], tandis que les paires entièrement synthétiques sont étiquetées avec [SYN]. Ces balises devraient permettre au modèle d'exploiter la fluidité authentique du côté cible à partir de données rétro-traduites tout en reconnaissant les caractéristiques de la source synthétique. Notre convention de nommage: H70_S70_BB70_BF70 indique des seuils de qualité où H = paires parallèles de haute qualité (bidirectionnelles), S = paires synthétiques, BB = rétro-traduites avec des cibles bambaras authentiques, BF = rétro-traduites avec des cibles françaises authentiques. Les nombres indiquent les scores de qualité minimaux (par exemple, 70 = score ≥ 0,7). Rappelons que les scores des paires synthétiques et rétrotraduites qui n'ont pas encore été examinées sont inclus dans [0.25, 0.68].

## C.1 Principales constatations

La rétrotraduction surpasse les données synthétiques. Comparer les lignes 1 et 3 (ajout de données synthétiques : +0.30 BLEU) par rapport aux lignes 1 et 5 (relaxation du seuil de rétrotraduction : +1.13 BLEU) révèle que les paires rétrotraduites fournissent des gains substantiellement plus importants que les paires synthétiques. Cela suggère que même les rétrotraductions imparfaites avec un texte cible authentique sont plus précieuses que les paires entièrement synthétiques, probablement parce qu'elles préservent les schémas linguistiques bambaras authentiques.

L'entraînement non étiqueté surpasse considérablement l'entraînement étiqueté. La stratégie II (lignes 7-8) obtient un BLEU supérieur de +2,49 par rapport à la référence, dépassant largement le BLEU de +1,17 de la stratégie I (ligne 6). Ce résultat contre-intuitif suggère que pour la TA à faibles ressources, le traitement de toutes les données augmentées comme authentiques permet une meilleure généralisation que le marquage explicite des sources synthétiques. Le modèle semble bénéficier de données accrues dans les deux directions.

La stratégie hybride donne les meilleurs résultats. La stratégie III (ligne 11) obtient un score BLEU de +2,56, légèrement supérieur à l'entraînement non étiqueté pur. En appliquant des étiquettes uniquement aux paires de faible qualité (score < 0,55) tout en traitant les paires de haute qualité comme authentiques, nous tirons parti des avantages des deux approches : les étiquettes aident le modèle à gérer les sources bruitées tout en préservant les cibles authentiques pour l'apprentissage, tandis que les paires de haute qualité s'entraînent sans marqueurs artificiels. Cette approche nuancée effectue efficacement un apprentissage par curriculum implicite basé sur la qualité.

p13-01.png

Tableau 8 : Les exemples de traduction donnent un aperçu de la qualité des systèmes ainsi que des scores chrF.

Des seuils inférieurs améliorent Fr→Bm plus que Bm→Fr. Relâcher les seuils de rétrotraduction (BB70→BB50, lignes 1→5) donne +1.13 BLEU pour Fr→Bm mais des gains minimaux pour Bm→Fr. Cette asymétrie indique que la direction Français→Bambara bénéficie davantage de la quantité plutôt que de la qualité dans les cibles authentiques en Bambara, ce qui est cohérent avec le fait que le bambara est le côté à ressources plus limitées où l'exposition à des motifs authentiques diversifiés est la plus importante.

## C.2 Implications

Nos ablations remettent en question les idées reçues sur la rétrotraduction marquée pour la TA de langues peu dotées. Bien que le marquage aide dans les environnements à ressources élevées (Caswell et al., 2019), les scénarios à faibles ressources bénéficient du traitement uniforme des données augmentées, avec un marquage sélectif uniquement pour les paires de faible qualité. Cela suggère que les travaux futurs devraient explorer des stratégies d'étiquetage adaptatif basées sur la disponibilité des ressources et les distributions de qualité des données.

## D Augmentation des données linguistiques

Le tableau 10 présente les probabilités p<sub>i</sub> utilisées pour chaque technique d'augmentation dans nos expériences. Les augmentations indépendantes de la langue sont appliquées au sein de groupes mutuellement exclusifs. Autrement dit, pour un texte source, une seule augmentation est sélectionnée au hasard pour chaque groupe. Les augmentations spécifiques à la langue sont appliquées indépendamment. Toutes les augmentations de casse, en particulier, sont appliquées à la fois à la source et à la cible. Plus d'expériences devraient être réalisées pour trouver les hyper-paramètres optimaux.

## E Publication des données

Nous publierons publiquement le corpus Kumatigi (licence CC BY-SA 4.0) dès l’acceptation du papier pour assurer une recherche reproductible et un bénéfice communautaire. L'ensemble de données sera hébergé sur Hugging Face Hub avec une documentation complète et des métadonnées.

## E.1 Stratégie de publication

Notre publication suit une approche de versionnage progressif :

Phase 1: Kumatigi HQ (scores de qualité q ≥ 0,7) contenant 67k paires parallèles de haute qualité

Phase 2-K : Versions incrémentales au fur et à mesure de l'annotation, avec un contrôle de version clair et des journaux de modification

p14-01.png

Tableau 9 : Ablation systématique sur l'ensemble de test Kumatigi. Référence (Zero-shot) : BLEU=10.90 (Fr→Bm). La stratégie III permet d'obtenir un gain de +2.56 BLEU par rapport à la référence (ligne 1).

p14-02.png

Tableau 10 : Valeurs des probabilités pour toutes les expériences.

## E.2 Distribution des scores

La figure 1 montre la distribution des scores de qualité dans notre corpus annoté. Les paires révisées par des humains (q ≥ 0,7) sont beaucoup moins nombreuses que les paires synthétiques/rétro-traduites (q ∈ [0,25, 0,68]). Cette notation permet un filtrage méthodique des données et une priorisation des annotations ciblées.

p14-03.png

Figure 1 : Distribution des scores de qualité
