> Machine translation (fr) of "PUMA: Projected Universal Multilingual ASR for Low-Resource Settings. Application to Diverse African Languages" by Ilyes Oukid, Bilal Faye, Hanane Azzag, Mustapha Lebbah, Said Yacine Boulahia, https://aclanthology.org/2026.findings-acl.17/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## PUMA : ASR multilingue universel projeté pour les contextes peu dotés. Application à diverses langues africaines

Ilyes Oukid, Bilal Faye, Hanane Azzag, Mustapha Lebbah, Said Yacine Boulahia

**Affiliations**  
Ilyes Oukid1,3, Bilal Faye1, Hanane Azzag1, Mustapha Lebbah2, Said Yacine Boulahia3  
1LIPN CNRS UMR 7030, USPN, Villetaneuse, France  
2DAVID Lab, UVSQ, Paris-Saclay University, Versailles, France  
3Ecole Militaire Polytechnique, Algiers, Algeria  
  
, 

## Résumé

Les systèmes ASR multilingues échouent souvent à se généraliser aux langues à faibles ressources et linguistiquement diverses tout en restant coûteux à mettre à l'échelle. Nous présentons PUMA, un modèle ASR multilingue unifié qui améliore les performances sur les langues peu dotées tout en réduisant la complexité du modèle. PUMA utilise un module de Projection Universelle de Langue (ULP) qui intègre un token de langue apprenable avec les représentations acoustiques, permettant un traitement conscient de la langue grâce à des paramètres partagés. Les expériences sur diverses langues africaines montrent des réductions constantes du taux d'erreur de mots par rapport à des références multilingues solides, soulignant une robustesse et une généralisation améliorées. Notre code est disponible à l'URL GitHub suivante : https://github.com/ilyes-okd/PUMA

## 1 Introduction

Les avancées récentes en reconnaissance automatique de la parole (ASR) ont été menées par le pré-entraînement auto-supervisé à grande échelle et les architectures basées sur des transformateurs qui modélisent efficacement les dépendances temporelles à longue portée (Baevski et al., 2021; Liu et al., 2023; Rekesh et al., 2023; Sudo et al., 2024; Xue et al., 2024; Team, 2025). Malgré ces succès, la performance de l’ASR reste médiocre pour les langues à faibles ressources et linguistiquement diversifiées. Cet écart est particulièrement prononcé pour de nombreuses langues africaines, où des données annotées limitées, une morphologie riche et une variabilité phonétique élevée posent difficulté aux modèles entraînés principalement sur des langues bien dotées. L'ASR multilingue vise à atténuer la rareté des données en partageant des représentations entre les langues, mais les approches existantes reposent généralement sur des adaptateurs spécifiques à la langue, des modules de conditionnement ou des stratégies d'ajustement fin (Chen et al., 2024; Hu et al., 2024; Inoue et al., 2024; Bai et al., 2024; Samin et al., 2025; Xue et al., 2025). Bien qu'efficaces pour un ensemble fixe de langues, ces conceptions introduisent une croissance des paramètres et entravent l'évolutivité, ce qui rend difficile l'extension des modèles à de nouvelles langues ou à des langues sous-représentées. Par conséquent, les systèmes multilingues actuels peinent à équilibrer la conscience des langues avec un partage efficace des paramètres, ce qui entraîne une généralisation limitée dans les contextes peu dotés.

Nous abordons cette limitation en proposant PUMA, un modèle ASR multilingue unifié qui réalise un traitement conscient des langues sans introduire de composants spécifiques à la langue. PUMA est construit autour d'un module partagé de projection universelle de langue (ULP) qui opère sur des représentations acoustiques fusionnées avec des tokens de langue apprenables. Cette conception permet au modèle d'encoder des indices spécifiques à la langue à travers un mécanisme de projection unique et partagé, préservant la scalabilité tout en améliorant le transfert interlingue.

Nous évaluons PUMA sur un banc d'essai de langues africaines peu dotées dans des contextes d'entraînement monolingue, multilingue progressif et multilingue simultané. Dans toutes les configurations, PUMA surpasse constamment les lignes de base multilingues fortes, démontrant une robustesse et une généralisation améliorées sans augmenter la complexité du modèle.

Les principales contributions de ce travail sont les suivantes :

Nous introduisons PUMA, une architecture ASR multilingue légère et évolutive qui permet une transcription adaptée à la langue sans dépendre d'adaptateurs spécifiques à la langue ou de paramètres spécifiques à la tâche.

Nous proposons un mécanisme unifié de conditionnement linguistique basé sur un module de Projection Universelle de Langue (ULP) avec des tokens de langue apprenables, permettant un partage complet des paramètres entre les langues tout en restant adaptable aux contextes peu dotés.

Nous réalisons une évaluation approfondie sur dix langues africaines peu dotées, couvrant les régimes d'entraînement monolingue, multilingue progressif et multilingue simultané.

Nous démontrons que PUMA atteint des performances compétitives ou supérieures par rapport à des modèles considérablement plus grands sur les benchmarks ASR supervisés et zero-shot, tout en utilisant significativement moins de paramètres entraînables.

## 2 Travaux connexes

## ASR multilingue avec représentations partagées.

Les premiers systèmes d'ASR multilingue de bout en bout ont exploré l'entraînement d'un seul modèle à travers plusieurs langues pour apprendre des représentations acoustiques partagées et permettre un transfert interlingue (Toshniwal et al., 2018; Kannan et al., 2019; Pratap et al., 2020; Li et al., 2021; Tjandra et al., 2023). En partageant les paramètres, ces modèles améliorent la reconnaissance des langues sous-représentées grâce au transfert de données à partir de langues bien dotées. Cependant, les architectures entièrement partagées peinent souvent à modéliser les caractéristiques phonologiques et morphologiques spécifiques à la langue, en particulier pour les langues linguistiquement éloignées ou fortement déséquilibrées, ce qui entraîne une performance dégradée dans les contextes peu dotés comme de nombreuses langues africaines.

## Apprentissage auto-supervisé de la représentation de la parole.

L'apprentissage auto-supervisé a considérablement fait progresser l'ASR multilingue en permettant l'apprentissage de représentations acoustiques robustes à partir de grandes quantités de parole non étiquetée. Des modèles tels que wav2vec 2.0 (Baevski et al., 2020), XLSR (Conneau et al., 2021), XLS-R (Babu et al., 2022) et le modèle universel de la parole (USM) (Zhang et al., 2023) ont démontré un fort transfert vers les langues à faibles ressources après un réglage fin supervisé. Néanmoins, ces approches reposent généralement sur l'adaptation en aval et offrent des mécanismes limités pour modéliser explicitement l'identité de la langue, ce qui peut entraver leur robustesse lorsqu'elles sont appliquées à des familles de langues très diverses ou morphologiquement riches.

## ASR multilingue basé sur des adaptateurs.

Pour répondre aux limites des modèles entièrement partagés, les architectures ASR multilingues basées sur des adaptateurs introduisent des modules spécifiques à la langue au-dessus d’un backbone partagé (Yu et al., 2023). Massively Multilingual Speech (MMS) (Pratap et al., 2024), par exemple, s'appuie sur les représentations de wav2vec 2.0 et utilise un adaptateur dédié par langue pour améliorer la spécialisation. Bien qu'efficaces, de telles conceptions augmentent le nombre de paramètres de manière linéaire avec le nombre de langues, réduisant ainsi la scalabilité et compliquant le déploiement dans des scénarios à faibles ressources où de nouvelles langues doivent être ajoutées efficacement.

## ASR multilingue à grande échelle et zero-shot.

Les travaux récents se sont concentrés sur l'ASR à grande échelle et zero-shot pour étendre la couverture aux langues non vues lors de l'entraînement supervisé. Whisper (Radford et al., 2023) atteint une large couverture multilingue grâce à un entraînement multitâche à grande échelle, tandis que les approches dédiées zero-shot ciblent davantage la reconnaissance des langues non vues (Zhao et al., 2025; Omnilingual et al., 2025). Bien que ces méthodes démontrent une généralisation impressionnante, elles nécessitent généralement une très grande capacité de modèle et des ressources d'entraînement étendues, ce qui les rend moins adaptées aux applications ASR frugales ou ciblées à faibles ressources.

## Positionnement de PUMA.

Contrairement aux travaux antérieurs, PUMA cible les ASR multilingues évolutifs et à faibles ressources sans introduire de composants spécifiques à la langue ni augmenter le nombre de paramètres à mesure que le nombre de langues augmente. En intégrant des informations de langue à travers un mécanisme partagé de projection universelle de langue (ULP) guidé par des tokens de langue apprenables, PUMA permet une modélisation sensible à la langue tout en préservant une architecture compacte. Cette conception est particulièrement bien adaptée aux environnements à faibles ressources et linguistiquement diversifiés, tels que les langues africaines, où la disponibilité des données et l'efficacité du déploiement sont essentielles.

## 3 Méthode

Nous présentons PUMA, une architecture multilingue frugale pour la reconnaissance automatique de la parole conçue pour les langues sous-annotées et à faibles ressources, avec un accent particulier sur les langues africaines. PUMA s'appuie sur le partage complet des paramètres entre les langues et le conditionnement explicite des langues grâce à des tokens de langue apprenables, permettant un transfert efficace entre les langues tout en limitant le nombre de paramètres entraînables. Cette conception permet au modèle d'être entraîné efficacement dans des contextes peu dotés. La figure 1 illustre l'ensemble du pipeline de traitement. PUMA est composé de cinq composants principaux :

1. Feature Extractor (FE) transforme les formes d'onde audio brutes en caractéristiques acoustiques de bas niveau.

2. Feature Projection (FP) projette ces caractéristiques dans un espace de dimension fixe et applique la normalisation pour assurer la compatibilité avec les modules suivants.

3. Universal Language Projection (ULP) conditionne les représentations acoustiques sur la langue cible en utilisant des tokens de langue apprenables.

4. Encodeur (En) capture la dynamique temporelle et les dépendances contextuelles à long terme au sein de la séquence.

5. Language Modeling Head (LM Head) mappe les représentations codées au vocabulaire cible, produisant des distributions de probabilité de sortie.

## 3.1 Architecture de PUMA

Soit un mini-lot de signaux audio d'entrée noté x ∈ ℝ<sup>N×D<sub>in</sub></sup>, où N est la taille du mini-lot et D<sub>in</sub> désigne la dimensionnalité de la représentation audio après prétraitement. Le modèle produit une séquence de distributions de probabilités z ∈ ℝ<sup>N×L×M</sup>, où L est la longueur de la séquence de sortie et M est la taille du vocabulaire cible.

## Extracteur de caractéristiques et projection de caractéristiques.

Les composants FE et FP sont dérivés d'un encodeur wav2vec 2.0 préentraîné (Baevski et al., 2020) et sont maintenus figés pendant l'entraînement pour réduire le coût de calcul et faciliter l'apprentissage par transfert. Le FE extrait des représentations acoustiques intermédiaires capturant des caractéristiques phonétiques et prosodiques, qui sont ensuite projetées par FP dans un espace latent de dimension d:

p03-01.png

Cette étape réduit la variabilité acoustique et standardise les représentations à travers les langues.

## Projection universelle de la langue (ULP).

Le module ULP est le composant principal de PUMA. Son objectif est de permettre à un seul ensemble de paramètres partagés, θ, de représenter plusieurs langues sans s'appuyer sur des adaptateurs spécifiques à la langue, comme dans MMS (Pratap et al., 2024).

Dans MMS, chaque langue l est associée à un adaptateur dédié ϕ<sub>l</sub>, et l'inférence est formulée comme suit :

p03-02.png

où x<sub>l</sub> désigne la séquence d'entrée acoustique pour la langue l, et y la séquence de tokens de sortie prévue. Cette conception entraîne une croissance des paramètres proportionnelle au nombre de langues, chaque adaptateur introduisant plus de deux millions de paramètres supplémentaires.

PUMA remplace ces adaptateurs par un token de langue léger et apprenable t<sub>l</sub> ∈ ℝ<sup>1×D<sub>fp</sub></sup>. Ce token injecte des informations linguistiques directement dans les représentations acoustiques tout en préservant une paramétrisation entièrement partagée.

Pour une langue donnée l, le token t<sub>l</sub> est concaténé avec les caractéristiques projetées h :

p03-03.png

La séquence résultante est traitée par n = 4 blocs Transformer partagés (Vaswani et al., 2017), en utilisant RMSNorm (Zhang et Sennrich, 2019):

p03-04.png

Après traitement, les tokens de langue sont retirés de la sortie :

p03-05.png

Ceci est nécessaire car les tokens de langue ne correspondent pas à des segments audio réels ; les conserver perturberait l'alignement entre les sorties du modèle et les transcriptions de vérité terrain pendant l'entraînement, en particulier dans les scénarios de décodage sensibles à l'alignement tels que CTC ou les fonctions de perte basées sur l'attention.

## Encodeur.

La sortie ULP u est combinée avec les caractéristiques acoustiques d'origine h via une connexion résiduelle, et la représentation résultante est traitée par l'encodeur pour modéliser les dépendances contextuelles temporelles et à longue portée:

p03-06.png

L'encodeur correspond au bloc encodeur transformeur d'un modèle wav2vec 2.0 pré-entraîné. Ses paramètres sont utilisés pour initialiser l'encodeur et sont maintenus figés tout au long de l'entraînement afin de réduire le coût de calcul et de permettre une adaptation efficace aux langues peu dotées.

## Tête de modélisation du langage.

Une projection linéaire avec des poids W ∈ ℝ<sup>D<sub>enc</sub>×M</sup> et un biais b ∈ ℝ<sup>M</sup> permet de faire correspondre les sorties de l'encodeur à l'espace du vocabulaire. Un softmax produit des probabilités de sortie :

p03-07.png

Cette sortie z est utilisée pour le décodage de la transcription finale sous un objectif de modélisation de séquence.

p04-01.png

Figure 1: Vue d'ensemble de l'architecture PUMA avec ses cinq composants: Feature Extractor (FE), Feature Projection (FP), Universal Language Projection (ULP), Encoder et LM Head.

## 3.2 Procédure d'entraînement

PUMA peut être entraîné selon trois configurations complémentaires pour évaluer la robustesse et la scalabilité dans différents scénarios multilingues : monolingue, multilingue progressif et multilingue simultané.

## Entraînement monolingue.

Dans cette configuration, PUMA est entraîné séparément sur chaque langue l. Soit D<sub>l</sub> le jeu de données d'entraînement pour la langue l. L'entraînement optimise l'objectif :

p04-02.png

où t<sub>l</sub> est le token de langue apprenable pour la langue l. Cette configuration produit un modèle séparé pour chaque langue et sert de référence pour mesurer l'effet des stratégies d'entraînement multilingue.

## Entraînement multilingue progressif.

Dans cette configuration, les langues sont introduites séquentiellement. Le modèle est d'abord entraîné sur une langue initiale l<sub>0</sub>. Lorsqu'une nouvelle langue l<sub>1</sub> est ajoutée, les paramètres partagés θ sont initialisés avec les poids appris de l<sub>0</sub> et ensuite ajustés finement conjointement avec le nouveau token de langue t<sub>l1</sub>. Pour éviter l'oubli catastrophique, un petit sous-ensemble de données des langues précédemment apprises est relu pendant l'entraînement. Formellement, après que k langues ont été intégrées, l'objectif devient :

p04-03.png

où D̃<sub>l</sub> désigne soit le jeu de données complet pour la langue actuelle, soit un petit jeu de données de réutilisation pour les langues précédentes. Cette approche limite l'interférence entre les langues, stabilise l'entraînement et permet un système ouvert qui peut incorporer de nouvelles langues de manière incrémentielle.

## Entraînement multilingue simultané.

Que l'ensemble de données multilingue soit défini comme l'union de toutes les langues :

p04-04.png

où N<sub>l</sub> est le nombre total de langues. À chaque itération d'entraînement, des mini-lots sont échantillonnés à partir de D, et les paramètres du modèle sont optimisés par :

p04-05.png

où B désigne le mini-lot échantillonné. Cette configuration favorise la généralisation interlinguale mais peut conduire à des interférences de gradient entre les langues.

## Fonction de perte.

Dans toutes les configurations d'entraînement, nous utilisons la perte de la Classification Temporelle Connexionniste (CTC) (Graves et al., 2006) pour aligner les séquences prédites avec les transcriptions cibles. Étant donné les sorties du modèle z ∈ ℝ<sup>N×L×M</sup>, la perte CTC est définie comme :

p04-06.png

où log(z) sont les log-probabilités sur le vocabulaire, y les séquences d'étiquettes cibles, l<sub>in</sub> les longueurs d'entrée après encodage, l<sub>lab</sub> les longueurs d'étiquettes, et un jeton blanc spécial est utilisé pour modéliser les pas de temps non alignés. Cette formulation permet au modèle d'apprendre un alignement implicite entre les représentations acoustiques et les transcriptions cibles sans nécessiter d'annotations au niveau de la trame.

## 4 Expériences

Nous évaluons PUMA par rapport à de solides lignes de base ASR multilingues de pointe. La performance est évaluée à l'aide de métriques d'évaluation standard : le taux d'erreur de mots (WER) pour mesurer l'exactitude de la transcription, ainsi que les scores BLEU (Papineni et al., 2002) et ROUGE (Lin, 2004) pour mesurer l'alignement et la fluidité au niveau de la phrase.

## 4.1 Jeux de données

Nous évaluons PUMA sur dix langues africaines à faibles ressources, notamment le kabyle (TutlaytAI, 2024), le wolof (Gilbert, 2024), le haoussa (Global, 2025), le yoruba (Agili, 2025), l'igbo (Nwankwo, 2025), le shona (Speech, 2025), le xhosa (Mattingly, 2024), le fon (Suru, 2024), le twi (Sicoli, 2024) et l'arabe (Mohamed, 2024). Ces langues sont caractérisées par une disponibilité limitée des données et une diversité linguistique importante, ce qui les rend particulièrement difficiles pour les systèmes ASR multilingues. En moyenne, chaque langue fournit environ 15 heures de parole transcrite. Tous les fichiers audio sont rééchantillonnés à 16 kHz, et des divisions cohérentes d'entraînement/validation/test sont définies entre les langues. Nous construisons un vocabulaire partagé en fusionnant les inventaires de caractères de toutes les langues, ce qui donne un vocabulaire unifié de 204 caractères. Un tokenizer commun est ensuite appliqué à tous les ensembles de données, assurant un traitement de texte identique dans toutes les langues.

## 4.2 Configuration expérimentale

Toutes les expériences sont conduites dans des conditions identiques pour assurer une comparaison équitable. Les modèles sont entraînés à l'aide de l'optimiseur AdamW avec un taux d'apprentissage de 1 × 10<sup>−3</sup> et une décroissance de poids de 1 × 10<sup>−3</sup>, avec une taille de lot effective de 32 obtenue par accumulation de gradient. L'encodeur Universal Language Projection (ULP) est constitué de 4 blocs transformeur avec une dimension cachée de 768, 8 têtes d'auto-attention et une dimension de projection de 1280. Toutes les expériences sont effectuées sur un seul GPU NVIDIA A100 (80 Go).

## 4.3 Résultats d'entraînement

Nous évaluons PUMA principalement par rapport à MMS (Pratap et al., 2024), qui est considéré comme une référence solide de l'état de l'art pour l'ASR multilingue. L'objectif principal de cette comparaison est d'évaluer si le partage complet des paramètres guidé par des jetons de langue apprenables peut atteindre des performances comparables à, ou meilleures que, le MMS, qui repose sur des adaptateurs spécifiques à la langue.

MMS s'appuie sur un backbone avec 1 milliard de paramètres, et son nombre total de paramètres augmente linéairement avec le nombre de langues prises en charge en raison de l'ajout d'un adaptateur dédié pour chaque langue. En revanche, PUMA maintient un budget de paramètres fixe de 1B indépendamment du nombre de langues. Pendant l'entraînement, les composants d'extraction de caractéristiques, de projection de caractéristiques et d'encodeur sont maintenus figés, tandis que seul le module Universal Language Projection (ULP), les tokens de langue apprenables et la tête de modélisation de langue sont mis à jour, correspondant à environ 30M paramètres entraînables. Cette conception permet une adaptation multilingue efficace tout en évitant la croissance des paramètres inhérente aux approches basées sur les adaptateurs.

En plus de MMS, nous rapportons également les résultats pour Whisper (Radford et al., 2023) en tant que système ASR multilingue à grande échelle. Whisper comprend un nombre sensiblement plus élevé de paramètres entraînables par rapport à PUMA dans ses variantes petites (244 M), moyennes (769 M) et grandes (1,5 B), ce qui rend les comparaisons directes moins équilibrées en termes de capacité du modèle et de coût de calcul. Pour cette raison, et en raison de contraintes de calcul, Whisper est affiné uniquement sous la configuration d'entraînement multilingue simultané. Dans les contextes d'apprentissage monolingue et progressif, les comparaisons sont donc limitées à MMS.

## 4.3.1 Entraînement monolingue

Le tableau 1 présente les résultats ASR monolingues pour MMS et PUMA dans toutes les langues évaluées. PUMA surpasse constamment MMS sur la plupart des langues, avec des réductions notables de WER sur le Kabyle, le Wolof, le Hausa, l'Igbo, le Fon et le Twi, tout en obtenant des scores BLEU et ROUGE comparables ou supérieurs, ce qui indique une généralisation plus forte dans les scénarios à faibles ressources. Pour l'arabe, les scores ROUGE ne sont pas rapportés, car la présence de signes diacritiques et l'absence de segmentation explicite compliquent une correspondance fiable au niveau des caractères lors de l'évaluation. Globalement, ces résultats valident les choix architecturaux de PUMA dans le cadre monolingue. Nous évaluons ensuite ses performances sous entraînement multilingue en utilisant des stratégies progressives et simultanées.

## 4.3.2 Entraînement multilingue progressif

Le tableau 2 présente les résultats obtenus sous un entraînement multilingue progressif, où les langues sont introduites de manière incrémentielle tout en conservant les langues précédemment vues dans les données d'entraînement. Cette stratégie aide à atténuer l'oubli catastrophique, bien qu'elle nécessite de maintenir une optimisation stable sur des distributions de langue hétérogènes. Dans ce contexte, PUMA surpasse systématiquement MMS en termes de WER pour toutes les langues, tout en maintenant des scores BLEU et ROUGE compétitifs. Notamment, des langues comme le Yoruba, le Shona, le Xhosa et le Twi bénéficient de l'entraînement progressif par rapport au contexte monolingue, suggérant un transfert de connaissances interlingue efficace. Ces résultats confirment que le partage complet des paramètres combiné avec le conditionnement par jeton de langue reste efficace lorsque les langues sont ajoutées progressivement, sans recourir à des adaptateurs spécifiques à la langue.

p06-01.png

Tableau 1 : Résultats monolingues d'ASR comparant MMS et PUMA dans toutes les langues évaluées. ROUGE-1, ROUGE-2 et ROUGE-L sont abrégés en R-1, R-2 et R-L, respectivement. Les scores ROUGE ne sont pas rapportés pour l'arabe en raison de problèmes de tokenisation.

## 4.3.3 Entraînement multilingue simultané

Lorsque toutes les langues sont entraînées conjointement (tableau 3), PUMA obtient le plus faible WER moyen parmi tous les modèles comparés, tout en obtenant les scores ROUGE les plus élevés et en maintenant un score BLEU compétitif. Cela suggère que PUMA se généralise de manière plus robuste entre les langues, probablement en raison de ses représentations conditionnées par la langue introduites par le module ULP, ce qui atténue les interférences entre les langues dans un modèle partagé.

p06-02.png

Tableau 2 : Résultats d'ASR multilingue avec entraînement progressif comparant MMS et PUMA dans toutes les langues évaluées. ROUGE-1, ROUGE-2 et ROUGE-L sont abrégés en R-1, R-2 et R-L, respectivement. Les scores ROUGE ne sont pas rapportés pour l'arabe en raison de problèmes de tokenisation.

p06-03.png

Tableau 3 : Résultats multilingues moyens sous entraînement simultané. ROUGE-1, ROUGE-2 et ROUGE-L sont abrégés en R-1, R-2 et R-L, respectivement. Les résultats par langue sont fournis en Annexe A.

Bien que Whisper-large montre de fortes performances, MMS et Whisper-medium obtiennent des résultats inférieurs, et Whisper-small a du mal dans les contextes peu dotés. Les résultats détaillés par langue sont fournis en Annexe A. Globalement, ces résultats confirment que PUMA s'adapte efficacement à l'entraînement multilingue simultané, préservant de fortes performances à travers diverses langues peu dotées.

## 4.4 Évaluation zero-shot sur FLEURS

Pour valider davantage notre modèle, nous évaluons PUMA sur des données non vues du banc d'essai FLEURS (Conneau et al., 2023), couvrant le wolof, le haoussa, le yoruba, l'igbo, le shona, le xhosa et l'arabe—des langues observées pendant l'entraînement mais évaluées sur un corpus différent, permettant une évaluation zero-shot inter-corpus.

PUMA est comparé à plusieurs systèmes ASR multilingues de pointe, notamment Whisper (Radford et coll., 2023) (petit, moyen et grand), MMS (Pratap et coll., 2024), Seamless-M4T v2 Large (Team, 2025) et Omnilingual ASR (Omnilingual et coll., 2025) dans quatre configurations (CTC-1B, CTC-7B, LLM-1B et LLM-7B).

Comme le montre le tableau 4, PUMA affiche un rendement concurrentiel par rapport aux grandes bases de référence multilingues. Il surpasse systématiquement les variantes de Whisper, MMS et Seamless-M4T v2 Large sur toutes les métriques rapportées, malgré une disparité substantielle dans le nombre de paramètres entraînables. PUMA atteint des performances proches de Omnilingual ASR CTC-1B, qui surpasse légèrement PUMA tout en s'appuyant sur 1 milliard de paramètres entraînables. Les plus grandes variantes d'Omnilingual ASR, en particulier Omni-LLM-7B, obtiennent les meilleurs résultats globaux ; cependant, cela se fait au prix d'une complexité architecturale et de besoins computationnels significativement accrus.

La figure 2 met en évidence l'écart substantiel dans le nombre de paramètres entraînables entre PUMA et les systèmes ASR multilingues existants, montrant que des performances compétitives—et souvent supérieures—peuvent être atteintes avec un budget de paramètres significativement plus petit et fixe. PUMA s'appuie sur un nombre constant de paramètres entrainables (environ 30M), quel que soit le nombre de langues prises en charge, car l'ajout d'une nouvelle langue nécessite uniquement l'apprentissage d'un jeton de langue léger. Bien que MMS mette également à jour environ 30M de paramètres dans notre configuration avec dix langues, ce nombre évolue de manière linéaire à mesure que de nouvelles langues sont ajoutées en raison de sa dépendance à des adaptateurs spécifiques à la langue. En revanche, Whisper, Seamless-M4T et Omnilingual ASR impliquent un nombre considérablement plus important de paramètres entraînables, allant de 244M à 7B, ce qui représente des ordres de grandeur supérieurs à PUMA.

p07-01.png

Tableau 4 : Performance moyenne en ASR zero-shot sur le banc d'essai FLEURS. ROUGE-1, ROUGE-2 et ROUGE-L sont abrégés en R-1, R-2 et R-L, respectivement. Les résultats de Seamless-M4T sont calculés en moyenne sur les langues prises en charge uniquement. Les résultats par langue sont présentés en Annexe B.

Dans l'ensemble, ces résultats mettent en lumière la forte capacité de généralisation de PUMA face aux décalages de distribution et aux énoncés non vus, malgré sa conception compacte et frugale. Les résultats détaillés par langue sont fournis en Annexe B.

## 4.5 Étude d'ablation

Le tableau 5 présente une étude d'ablation évaluant l'impact de la suppression des tokens de langue du module ULP dans un cadre d'entraînement multilingue simultané. Le modèle ablaté présente des performances inférieures à celles de l'architecture originale. Néanmoins, il conserve des performances comparables sur un sous-ensemble de langues telles que le wolof, l'igbo, le shona et le xhosa. Cette observation met en lumière la robustesse de l'architecture ULP basée sur l'attention partagée, qui peut capturer des régularités interlingues utiles même sans conditionnement linguistique explicite.

Toutefois, les performances se dégradent sensiblement pour les langues linguistiquement plus éloignées et difficiles, à faibles ressources. En particulier, pour l'arabe, la suppression des tokens spécifiques à la langue entraîne une augmentation relative de 12,1 % du WER et une diminution de 11,3 % du BLEU, reflétant une augmentation de l'interférence interlingue. Ces résultats soulignent l'importance du conditionnement explicite de la langue dans l'ASR multilingue. Dans l'ensemble, ils confirment que les tokens de langue t<sub>l</sub> agissent comme des vecteurs de routage, guidant les représentations partagées vers des sous-espaces spécifiques à la langue, atténuant ainsi l'interférence interlingue tout en permettant un transfert de connaissances efficace entre des langues typologiquement diverses.

p07-02.png

Figure 2 : Comparaison du nombre de paramètres entrainables entre les modèles de base et PUMA.

p08-01.png

Tableau 5: Résultats d'ablation de PUMA. Present désigne la configuration avec des jetons de langue, tandis que Removed désigne la configuration sans jetons de langue. ROUGE-1, ROUGE-2 et ROUGE-L sont abrégés en R-1, R-2 et R-L, respectivement. Les scores ROUGE ne sont pas signalés pour l'arabe en raison de problèmes de tokenisation.

## 5 Conclusion

Dans ce travail, nous avons introduit PUMA, un modèle ASR multilingue sobre et évolutif construit sur une architecture unifiée qui intègre un module de Projection Universelle de Langue (ULP) combiné avec des tokens de langue apprenables. Cette conception permet un traitement conscient de la langue grâce à des paramètres entièrement partagés, permettant une adaptation multilingue efficace sans adaptateurs spécifiques à la langue ni croissance des paramètres. Des expériences approfondies démontrent que PUMA surpasse systématiquement des références multilingues robustes, malgré une complexité architecturale et computationnelle significativement plus faible.

L'architecture proposée basée sur ULP facilite le transfert interlingue efficace et produit une généralisation robuste, en particulier pour les langues peu dotées où les systèmes ASR multilingues existants ont souvent du mal à fonctionner. Les tokens de langue jouent un rôle central dans le guidage du module ULP, l'atténuation de l'interférence interlingue et la préservation des performances sur les langues peu dotées linguistiquement éloignées et difficiles.

À l'avenir, nous prévoyons d'explorer des représentations de langue multi-token au lieu d'un seul token de langue, afin de capturer des caractéristiques linguistiques plus riches telles que des traits phonétiques, orthographiques et prosodiques. Cette orientation pourrait encore améliorer le traitement sensible à la langue et améliorer la qualité de la transcription. Nous visons également à étudier les stratégies de mélange d'experts (MoE) pour mieux intégrer diverses langues, améliorant potentiellement la spécialisation, l'évolutivité et l'efficacité dans les systèmes ASR massivement multilingues.

## Limites

Bien que PUMA démontre de solides performances dans plusieurs configurations d'ASR multilingue, en particulier sur les langues peu dotées, ses performances en zero-shot restent limitées par sa conception délibérément légère et frugale. En revanche, les systèmes multilingues à grande échelle tels que Omnilingual ASR (Omnilingual et al., 2025) exploitent une capacité de modèle massive, l'apprentissage contextuel et les représentations basées sur les LLM pour atteindre de solides performances en zero-shot sur diverses langues. Une direction prometteuse pour les travaux futurs est d'explorer des architectures frugales inspirées des LLM et des représentations contextuelles plus riches dans un budget de paramètres contraint, visant à améliorer les performances zero-shot tout en préservant les avantages de scalabilité des modèles légers d'ASR multilingue, et ainsi atteindre un meilleur compromis entre frugalité et capacité zero-shot.

## Considérations éthiques

Ce travail ne soulève aucune question éthique. Notre étude repose exclusivement sur des ensembles de données accessibles au public, tous utilisés conformément à leurs licences respectives et strictement à des fins de recherche. Nous nous appuyons également sur des modèles pré-entraînés open-source, qui ont été utilisés comme lignes de base et exploités conformément à leur utilisation académique et non commerciale prévue.

## Références

Hidi Agili. 2025. Yoruba tts dataset. https://huggingface.co/datasets/Hidi-agili/yoruba_tts_dataset.

Arun Babu, Changhan Wang, Andros Tjandra, Kushal Lakhotia, Qiantong Xu, Naman Goyal, Kritika Singh, Patrick von Platen, Yatharth Saraf, Juan Pino, and 1 others. 2022. Xls-r: Self-supervised cross-lingual speech representation learning at scale. In Proc. Interspeech 2022, pages 2278–2282.

Alexei Baevski, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2021. Unsupervised speech recognition. Advances in Neural Information Processing Systems, 34:27826–27839.

Alexei Baevski, Yuhao Zhou, Abdelrahman Mohamed, and Michael Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations. Advances in neural information processing systems, 33:12449–12460.

Junwen Bai, Bo Li, Qiujia Li, Tara N Sainath, and Trevor Strohman. 2024. Efficient adapter fine-tuning for tail languages in streaming multilingual asr. In ICASSP 2024-2024 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 10841–10845. IEEE.

Yaqi Chen, Hao Zhang, Xukui Yang, Wenlin Zhang, and Dan Qu. 2024. Meta-adapter for self-supervised speech models: A solution to low-resource speech recognition challenges. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 11215–11221.

Alexis Conneau, Alexei Baevski, Ronan Collobert, Abdelrahman Mohamed, and Michael Auli. 2021. Unsupervised cross-lingual representation learning for speech recognition. In Proc. Interspeech 2021, pages 2426–2430.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. 2023. Fleurs: Few-shot learning evaluation of universal representations of speech. In 2022 IEEE Spoken Language Technology Workshop (SLT), pages 798–805. IEEE.

Yiga Gilbert. 2024. Alffa wolof asr dataset. https://huggingface.co/datasets/yigagilbert/alffa-wolof-asr-dataset-19hr.

CLEAR Global. 2025. Hausa synthetic asr dataset (xtts). https://huggingface.co/datasets/CLEAR-Global/Hausa-Synthetic-ASR-Dataset-XTTS.

Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. 2006. Connectionist temporal classification: labelling unsegmented sequence data with recurrent neural networks. In Proceedings of the 23rd international conference on Machine learning, pages 369–376.

Qing Hu, Yan Zhang, Xianlei Zhang, Zongyu Han, and Xiuxia Liang. 2024. Language fusion via adapters for low-resource speech recognition. Speech Communication, 158:103037.

Nakamasa Inoue, Shinta Otake, Takumi Hirose, Masanari Ohi, and Rei Kawakami. 2024. Elp-adapters: Parameter efficient adapter tuning for various speech processing tasks. IEEE/ACM Transactions on Audio, Speech, and Language Processing.

Anjuli Kannan, Arindrima Datta, Tara N Sainath, Eugene Weinstein, Bhuvana Ramabhadran, Yonghui Wu, Ankur Bapna, Zhifeng Chen, and Seungji Lee. 2019. Large-scale multilingual speech recognition with a streaming end-to-end model. In Proc. Interspeech 2019, pages 2130–2134.

Bo Li, Ruoming Pang, Tara N Sainath, Anmol Gulati, Yu Zhang, James Qin, Parisa Haghani, W Ronny Huang, Min Ma, and Junwen Bai. 2021. Scaling end-to-end models for large-scale multilingual asr. In 2021 IEEE Automatic Speech Recognition and Understanding Workshop (ASRU), pages 1011–1018. IEEE.

Chin-Yew Lin. 2004. Rouge: A package for automatic evaluation of summaries. In Text Summarization Branches Out: Proceedings of the ACL-04 Workshop, pages 74–81. Association for Computational Linguistics.

Alexander H Liu, Wei-Ning Hsu, Michael Auli, and Alexei Baevski. 2023. Towards end-to-end unsupervised speech recognition. In 2022 IEEE Spoken Language Technology Workshop (SLT), pages 221–228. IEEE.

William Mattingly. 2024. Xhosa merged audio dataset. https://huggingface.co/datasets/wjbmattingly/xhosa_merged_audio.

Yahya Mohamed. 2024. Arabic audio rev3 9643 2021 dataset. https://huggingface.co/datasets/Yahya-Mohamed/Arabic_Audio_Rev3_9643_2021_Dataset.

Theo Nwankwo. 2025. Igbo tts normalized dataset. https://huggingface.co/datasets/Twelve2five/igbo_tts_normalized.

ASR Omnilingual, Gil Keren, Artyom Kozhevnikov, Yen Meng, Christophe Ropers, Matthew Setzler, Skyler Wang, Ife Adebara, Michael Auli, Can Balioglu, and 1 others. 2025. Omnilingual asr: Opensource multilingual speech recognition for 1600+ languages. arXiv preprint arXiv:2511.09690.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting of the Association for Computational Linguistics, pages 311–318. Association for Computational Linguistics.

Vineel Pratap, Anuroop Sriram, Paden Tomasello, Awni Hannun, Vitaliy Liptchinsky, Gabriel Synnaeve, and Ronan Collobert. 2020. Massively multilingual asr: 50 languages, 1 model, 1 billion parameters. arXiv preprint arXiv:2007.03001.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, and 1 others. 2024. Scaling speech technology to 1,000+ languages. Journal of Machine Learning Research, 25(97):1–52.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2023. Robust speech recognition via large-scale weak supervision. In International conference on machine learning, pages 28492–28518. PMLR.

Dima Rekesh, Nithin Rao Koluguri, Samuel Kriman, Somshubra Majumdar, Vahid Noroozi, He Huang, Oleksii Hrinchuk, Krishna Puvvada, Ankur Kumar, Jagadeesh Balam, and 1 others. 2023. Fast conformer with linearly scalable attention for efficient speech recognition. In 2023 IEEE Automatic Speech Recognition and Understanding Workshop (ASRU), pages 1–8. IEEE.

Ahnaf Mozib Samin, Shekhar Nayak, Andrea De Marco, and Claudia Borg. 2025. Investigating adapters for parameter-efficient low-resource automatic speech recognition. In Proceedings of the 10th Workshop on Representation Learning for NLP (RepL4NLP-2025), pages 100–107.

Fabio Sicoli. 2024. Twi dataset. https://huggingface.co/datasets/fsicoli/twi.

Realtime Speech. 2025. Shona dataset. https://huggingface.co/datasets/realtime-speech/shona1.

Yui Sudo, Muhammad Shakeel, Yosuke Fukumoto, Yifan Peng, and Shinji Watanabe. 2024. Contextualized automatic speech recognition with attention-based bias phrase boosted beam search. In ICASSP 2024-2024 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 10896–10900. IEEE.

Jonathan Suru. 2024. Fon tts dataset. https://huggingface.co/datasets/jonathansuru/fon_tts.

SEAMLESS Communication Team. 2025. Joint speech and text machine translation for up to 100 languages. Nature, 637(8046):587–593.

Andros Tjandra, Nayan Singhal, David Zhang, Ozlem Kalinli, Abdelrahman Mohamed, Duc Le, and Michael L Seltzer. 2023. Massively multilingual asr on 70 languages: Tokenization, architecture, and generalization capabilities. In ICASSP 2023-2023 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5. IEEE.

Shubham Toshniwal, Tara N Sainath, Ron J Weiss, Bo Li, Pedro Moreno, Eugene Weinstein, and Kanishka Rao. 2018. Multilingual speech recognition with a single end-to-end model. In 2018 IEEE international conference on acoustics, speech and signal processing (ICASSP), pages 4904–4908. IEEE.

TutlaytAI. 2024. Kabyle asr dataset. https://huggingface.co/datasets/TutlaytAI/kabyle_asr.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. Advances in neural information processing systems, 30.

Hongfei Xue, Kaixun Huang, Zhikai Zhou, Shen Huang, Shidong Shang, and Lei Xie. 2025. The teaaslp system for multilingual conversational speech recognition and speech diarization in mlc-slm 2025 challenge. In Proc. MLCSLM 2025, pages 14–17.

Hongfei Xue, Qijie Shao, Kaixun Huang, Peikun Chen, Jie Liu, and Lei Xie. 2024. Sshr: Leveraging self-supervised hierarchical representations for multilingual automatic speech recognition. In 2024 IEEE International Conference on Multimedia and Expo (ICME), pages 1–6. IEEE.

Zhongzhi Yu, Yang Zhang, Kaizhi Qian, Cheng Wan, Yonggan Fu, Yongan Zhang, and Yingyan Celine Lin. 2023. Master-asr: achieving multilingual scalability and low-resource adaptation in asr with modular learning. In International Conference on Machine Learning, pages 40475–40487. PMLR.

Biao Zhang and Rico Sennrich. 2019. Root mean square layer normalization. Advances in Neural Information Processing Systems, 32.

Yu Zhang, Wei Han, James Qin, Yongqiang Wang, Ankur Bapna, Zhehuai Chen, Nanxin Chen, Bo Li, Vera Axelrod, Gary Wang, and 1 others. 2023. Google usm: Scaling automatic speech recognition beyond 100 languages. arXiv preprint arXiv:2303.01037.

Jinming Zhao, Vineel Pratap, and Michael Auli. 2025. Scaling a simple approach to zero-shot speech recognition. In ICASSP 2025-2025 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5. IEEE.

## A Résultats par langue pour l'entraînement multilingue simultané

Le tableau 6 présente les résultats détaillés par langue de l'ASR dans le cadre de l'entraînement multilingue simultané. Les résultats sont fournis pour toutes les langues évaluées et comparés entre Whisper (petit, moyen et grand), MMS et PUMA. Ces résultats permettent une analyse plus fine du comportement du modèle pour chaque langue peu dotée.

Dans l'ensemble, PUMA atteint des performances solides et stables, surpassant MMS ainsi que Whisper-small et Whisper-medium dans toutes les langues évaluées, et surpassant Whisper-large sur la plupart des langues. Pour un petit sous-ensemble de langues, telles que le Shona et le Xhosa, Whisper-large surpasse légèrement PUMA, tandis que les résultats sur le Fon et le Twi restent très compétitifs. Notamment, ces résultats sont obtenus malgré la différence substantielle en termes de coût architectural et computationnel, PUMA s'appuyant sur une conception de modèle beaucoup plus petite et plus efficace.

p11-patch01.png

Tableau 6 : Résultats par langue pour l'entraînement multilingue simultané. ROUGE-1, ROUGE-2 et ROUGE-L sont abrégés en R-1, R-2 et R-L, respectivement. Les scores ROUGE ne sont pas rapportés pour l'arabe en raison de problèmes de tokenisation.

## B Résultats zero-shot par langue sur FLEURS

Cette section présente les résultats détaillés par langue de l'ASR zero-shot sur le benchmark FLEURS. Nous fournissons des comparaisons fines entre Whisper (small, medium, et large), MMS, Seamless-M4T v2 Large, Omnilingual ASR dans quatre configurations (CTC-1B, CTC-7B, LLM-1B, et LLM-7B), et PUMA pour chaque langue individuelle.

Tous les modèles sont évalués sur des langues disponibles dans FLEURS et déjà observées lors de l'entraînement, permettant une évaluation zero-shot inter-corpus. Les résultats par langue pour le wolof et le haoussa sont présentés dans le tableau 7, les résultats pour le yoruba et l'igbo dans le tableau 8, et les résultats pour le shona, l'arabe et le xhosa dans le tableau 9.

Ces résultats par langue permettent une analyse plus détaillée de la généralisation du modèle à travers diverses langues à faibles ressources. Malgré son architecture compacte et frugale, PUMA atteint des performances fortes et compétitives par rapport aux grands systèmes ASR multilingues de pointe.

p12-01.png

Tableau 7 : Performance zero-shot de l'ASR sur le banc d'essai FLEURS pour le wolof et le haoussa. ROUGE-1, ROUGE-2 et ROUGE-L sont abrégés en R-1, R-2 et R-L, respectivement.

p12-02.png

Tableau 8 : Performance zero-shot de l'ASR sur le banc d'essai FLEURS pour les langues yoruba et igbo (ROUGE-1, ROUGE-2 et ROUGE-L sont abrégés R-1, R-2 et R-L, respectivement).

p12-03.png

Tableau 9 : Performances de l'ASR en mode zero-shot sur le banc d'essai FLEURS pour le shona, l'arabe et le xhosa. ROUGE-1, ROUGE-2 et ROUGE-L sont abrégés en R-1, R-2 et R-L, respectivement. Les scores ROUGE ne sont pas rapportés pour l'arabe en raison de problèmes de tokenisation. Seamless-M4T ne prend pas en charge le xhosa.
