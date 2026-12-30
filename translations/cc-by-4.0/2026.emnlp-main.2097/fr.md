> Machine translation (fr) of "The Geometry of Low-Resource Language Representations" by Francois Meyer, Jan Buys, https://aclanthology.org/2026.emnlp-main.2097/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Géométrie des représentations pour les langues peu dotées

Francois Meyer, Jan Buys

**Affiliations**  
Francois Meyer and Jan Buys  
Department of Computer Science  
University of Cape Town  
, 

## Résumé

L'écart de performance entre les langues peu dotées et les langues bien dotées dans les LLM est largement connu, mais il reste difficile de déterminer quels facteurs internes du modèle sont à l'origine de ces disparités. Dans cet article, nous caractérisons cet écart à travers le prisme de la géométrie des représentations. La comparaison des propriétés géométriques des représentations cachées à travers 30 langues révèle que la géométrie des LLMs est systématiquement liée à la disponibilité des données linguistiques. L'effet le plus constant se situe dans les couches finales, où les langues peu dotées présentent une dégénérescence des représentations. Pour contrer cela, nous étudions l'efficacité des termes de régularisation pour pénaliser la dégénérescence pendant le pré-entraînement continu (CPT). Les expériences d'adaptation monolingue de 9 LLMs de base à 10 langues africaines montrent que la régularisation géométrique réduit avec succès la dégénérescence des représentations pendant le CPT. Pour les modèles plus grands, la régularisation basée sur la similarité cosinus améliore marginalement les performances par rapport au CPT classique, avec des gains plus constants sur les tâches les plus difficiles. Nous établissons que la géométrie de représentation des langues à faibles et à hautes ressources dans les LLM est mesurablement distincte, et que l'intervention géométrique ciblée est une stratégie viable pour améliorer la CPT pour les langues à faibles ressources.

## 1 Introduction

Les capacités des LLM se sont développées de manière inégale entre les langues, les performances dans les langues peu dotées étant loin derrière celles des langues bien dotées (Adelani et al., 2025). Cela est principalement attribué à la rareté des données (Joshi et al., 2020), les langues peu dotées manquant de données de pré-entraînement suffisantes pour permettre une généralisation à travers les tâches. Du point de vue de l'interprétabilité, on ignore quels facteurs internes du modèle contribuent à la dégradation des performances pour les langues peu dotées. Une façon d'étudier cela est de comparer la manière dont les LLM multilingues représentent et traitent les langues peu dotées par rapport aux langues bien dotées, dans le but d'identifier les causes sous-jacentes des disparités de performance interlingues.

p01-01.png

Figure 1 : Propriétés géométriques des représentations de tokens de la couche finale dans Llama 3.1 8B (voir les Figures 4 et 5 en annexe pour tous les modèles). Les langues à ressources limitées présentent une dégénérescence représentationnelle plus importante.

Dans ce travail, nous étudions le rôle de la géométrie LLM. Nous analysons comment les propriétés géométriques des espaces vectoriels de langues (plongements de tokens à travers les couches du modèle) se rapportent à la taille des données. Notre hypothèse est que les espaces vectoriels des langues peu dotées sont géométriquement dégénérés, c'est-à-dire qu'ils échouent à utiliser la pleine capacité de représentation. Pour tester cela, nous utilisons deux métriques qui caractérisent la géométrie de la représentation à partir de perspectives complémentaires : (1) la similarité cosinus mesure à quel point les vecteurs individuels sont directionnellement distincts, avec des similarités élevées indiquant un effondrement de la représentation (Gao et al., 2019). (2) L'isotropie mesure à quel point les dimensions sont utilisées de manière uniforme – les espaces anisotropes ont une dimensionalité effective réduite, ce qui agit comme un goulot d'étranglement de représentation (Rudman et al., 2022). La similarité cosinusienne est une métrique relationnelle locale, tandis que l'isotropie mesure l'utilisation globale de l'espace.

Tout d'abord, nous effectuons une analyse multilingue de la géométrie LLM. En utilisant la similarité cosinus et l'isotropie, nous comparons la manière dont les LLM représentent les langues peu dotées et les langues bien dotées. Sur 30 langues et 9 modèles ouverts, nous observons une relation claire entre le niveau de ressources et la géométrie par couche. La tendance la plus constante parmi les métriques se trouve dans les représentations de la couche finale : les langues peu dotées présentent une similarité cosinus et une anisotropie plus élevées (comme le montre la Figure 1), deux éléments qui reflètent une dégénérescence de la représentation. Cela montre que les LLM ne parviennent pas à apprendre des représentations géométriquement riches pour les langues peu dotées, limitant ainsi leur capacité à exploiter pleinement leur capacité de représentation.

Ensuite, nous utilisons ces résultats pour augmenter le pré-entraînement continu (CPT), dans lequel un LLM de base est adapté pour une langue peu dotée. Nous employons deux termes de régularisation qui augmentent l'objectif d'entraînement pour orienter explicitement les représentations du LLM vers des propriétés géométriques souhaitées : CosReg (Gao et al., 2019), qui réduit la similarité cosinus par paires pour encourager des représentations plus séparables, et I-STAR (Rudman et Eickhoff, 2024), qui augmente l'isotropie pour encourager une utilisation plus uniforme de l'espace de plongement. Ces techniques de régularisation n'ont pas été appliquées précédemment au CPT.

Nous adaptons 9 LLMs de base par CPT monolingue pour 10 langues africaines, comparant le CPT classique au CPT à régularisation géométrique. La régularisation géométrique réduit efficacement la dégénérescence de la représentation, offrant une méthode simple pour une intervention géométrique ciblée. Lors de l'évaluation sur IrokoBench (Adelani et al., 2025), CosReg améliore marginalement le CPT pour les modèles plus grands (Llama 3.1 8B, Qwen 3 8B et Gemma 3 4/12B), produisant ses gains les plus importants sur AfriMGSM, une tâche très difficile pour les langues sous-dotées. CosReg surpasse I-STAR, ce qui suggère que la séparabilité locale est un facteur plus influent dans la modélisation des langues peu dotées que le dépassement des goulots d'étranglement de représentation globaux.

En résumé : nous analysons comment la géométrie des LLM diffère entre les langues peu dotées et les langues bien dotées, observons des différences claires dans les représentations de la dernière couche, et utilisons le CPT géométriquement régularisé pour réduire ces différences. Nos résultats mettent en évidence la dégénérescence des représentations comme un facteur de la sous-performance des langues peu dotées, et présentent le CPT géométriquement régularisé comme une option pratique pour y remédier.

## 2 Travaux connexes

Les études antérieures sur la géométrie des modèles ont identifié à plusieurs reprises une dégénérescence de la représentation : les plongements ne parviennent pas à exploiter pleinement la capacité de l'espace. La métrique la plus courante pour quantifier ce phénomène est la similarité cosinus, les similarités élevées reflétant des plongements regroupés dans une région étroite (Gao et al., 2019 ; Godey et al., 2024). Il a également été démontré que les espaces de représentation LM sont anisotropes: la variance est dominée par quelques axes et les dimensions disponibles ne sont pas utilisées uniformément (Rajaee et Pilehvar, 2022; Rudman et al., 2022). Godey et coll. (2024) ont étudié le lien entre la dégénérescence représentationnelle et la capacité du modèle, montrant que les représentations de couche finale des LM plus petits s'effondrent sur un sous-espace de dimension inférieure qui agit comme un goulot d'étranglement représentationnel.

Plusieurs méthodes ont été proposées pour traiter l'effondrement de la représentation. Une stratégie courante consiste à pénaliser la dégénérescence pendant l'entraînement avec des termes de régularisation, basés sur la similarité cosinus (Gao et al., 2019), des métriques d'isotropie (Zhang et al., 2022; Ji et al., 2023; Rudman et Eickhoff, 2024), ou l'apprentissage contrastif (Zhang et al., 2022; Xiao et al., 2023). Les résultats ont été mitigés et il n'y a pas de consensus clair sur la relation entre les propriétés géométriques et la performance en aval. La réduction de la dégénérescence de la représentation a amélioré la performance dans certains contextes (Gao et al., 2019; Rajaee et Pilehvar, 2022; Zhang et al., 2022; Hämmerl et al., 2023; Ji et al., 2023), mais dans d'autres, elle n'a eu aucun effet ou l'a même dégradée (Rajaee et Pilehvar, 2021; Kovaleva et al., 2021; Zhang et al., 2022; Ding et al., 2022; Rudman et Eickhoff, 2024).

Certains des travaux décrits ci-dessus ont étudié des modèles multilingues (Rajaee et Pilehvar, 2022; Hämmerl et al., 2023; Ji et al., 2023) et conçu des méthodes pour contrer l’effondrement représentatif dans des contextes multilingues, comme l’entraînement sur des corpus parallèles (Hämmerl et al., 2023) ou des données à commutation de code (Ji et al., 2023). Cependant, ces études se sont concentrées sur les LM masqués et les tâches sémantiques au niveau de la phrase. Dans les LLM modernes uniquement décodeurs, la relation entre la rareté des données et la géométrie de représentation n'a pas été étudiée. La question de savoir si les langues peu dotées ont une géométrie de représentation systématiquement différente de celle des langues bien dotées, et si cela peut être résolu par une régularisation géométrique, reste inexplorée. Dans ce travail, nous étudions les deux.

## 3 Méthodologie

Cet article présente deux études complémentaires. Premièrement, nous comparons systématiquement la géométrie des espaces de représentation des LLM à travers des langues peu dotées et des langues bien dotées (Section 4). Deuxièmement, sur la base de ces résultats, nous testons des termes de régularisation qui contrecarrent les déficiences géométriques observées pour les langues peu dotées (Section 5). Notre approche globale suit le paradigme de l'interprétabilité actionnable (Mosbach et al., 2024 ; Orgad et al., 2026) : utiliser les enseignements de l'analyse d'interprétabilité pour orienter les décisions de modélisation. Dans cette section, nous décrivons la configuration expérimentale de notre analyse géométrique (section 3.1) et de nos expériences CPT avec régularisation géométrique (sections 3.2-3.3).

## 3.1 Analyse géométrique

Notre point de départ est de comparer les propriétés géométriques des espaces de représentation à travers différentes langues, modèles et couches. Nous étudions 30 langues, sélectionnées pour couvrir une large gamme de disponibilité des données. Pour quantifier la rareté des données par langue, nous utilisons la taille du corpus dans l’ensemble de données MADLAD-400 (Kudugunta et al., 2023) comme indicateur. MADLAD est un corpus multilingue de pré-entraînement populaire basé sur CommonCrawl. Bien qu’il ne reflète pas les mélanges d’entraînement exacts des modèles que nous analysons (leurs corpus de pré-entraînement ne sont pas divulgués publiquement), il fournit une approximation raisonnable de la disponibilité relative des données à l’échelle du Web dans les différentes langues. En nous basant sur la taille des données MADLAD, nous regroupons les langues en cinq niveaux de « dotation en ressources » :

Très élevé (>200B caractères): anglais, espagnol, français, italien, néerlandais

Haute (> 5B caractères): estonien, turc, suédois, finnois, danois, norvégien, lituanien, letton

Moyen (caractères 500M–5B): Afrikaans, Kiswahili, Kinyarwanda, Hausa, Amharic

Faible (100M–500M caractères) : isiXhosa, chiShona, isiZulu, Igbo, Yorùbá, Sesotho

Très faible (<100M caractères): Oromo, Luganda, Ewe, Twi, Lingala, Wolof

Nous comparons les espaces de représentation de ces langues à travers 9 modèles ouverts : Llama 3.2 (1B, 3B), 3.1 (8B) (Llama Team, 2024), Gemma 3 (1B, 4B, 12B) (Gemma Team, 2025), et Qwen 3 (1.7B, 4B, 8B) (Qwen Team, 2025). Notre configuration couvre des langues avec des niveaux variables de disponibilité des données, des modèles avec des niveaux variables de compétence multilingue, et des modèles allant de 1 milliard à 12 milliards de paramètres.

Nous utilisons deux métriques pour quantifier la géométrie de l'espace vectoriel : la similarité cosinus et l'isotropie. Pour chaque langue, nous faisons passer des phrases de FLORES (Goyal et al., 2022) à travers un modèle et calculons les deux métriques sur la base des plongements de tokens de chaque couche.

## 3.1.1 Similarité cosinus

Pour la couche l, nous calculons la similarité cosinus moyenne par paires comme

p03-01.png

où i, j correspondent à des paires de tokens échantillonnées aléatoirement à partir de phrases FLORES, et h<sub>i</sub>, h<sub>j</sub> sont des représentations cachées de ces tokens dans la couche l. Nous échantillonnons N = 1000 paires de tokens par couche.

La similarité cosinus est une métrique locale et relationnelle, quantifiant à quel point des vecteurs distincts sont directionnellement différents. Moyennée sur un échantillon de plongements, elle estime dans quelle mesure les représentations d'une langue sont géométriquement concentrées ou dispersées. Pour les représentations LLM, la similarité cosinus varie généralement de 0 à 1. Les valeurs faibles indiquent des plongements bien séparés, tandis que les valeurs élevées indiquent des plongements regroupés sur un cône étroit et de haute dimension.

## 3.1.2 Isotropie

La similarité cosinus moyenne par paires est souvent utilisée comme mesure d'isotropie. Cependant, Rudman et al. (2022) soutiennent qu'elle ne parvient pas à capturer la véritable définition de l'isotropie : la manière dont la variance est uniformément répartie à travers les dimensions d'un espace vectoriel.

Ils proposent IsoScore, une métrique qui quantifie le degré auquel la variance d'un ensemble de plongements est uniformément répartie sur toutes les dimensions. Basé sur les valeurs propres de la matrice de covariance, il quantifie la répartition uniforme de la variance entre les dimensions. Contrairement à la similarité cosinus, il est invariant aux transformations qui ne changent pas l'isotropie (par exemple, le décalage basé sur la moyenne). IsoScore mesure l'utilisation globale de l'espace, tandis que la similarité cosinus capture la séparabilité locale entre les vecteurs individuels.

Suivant Rudman et al. (2022), nous calculons IsoScore pour la couche l, sur un nuage de points X de N = 5000 plongements de tokens échantillonnés aléatoirement à partir de phrases FLORES, comme

p03-02.png

où d est la dimension du plongement et δ(X) ∈ [0, 1] est le défaut d'isotropie, mesurant dans quelle mesure la distribution de variance de X s'écarte de l'uniformité (nous renvoyons le lecteur à Rudman et al. (2022) pour une présentation plus détaillée de la métrique IsoScore). Un score de 1 indique des représentations parfaitement isotropes (toutes les dimensions utilisées uniformément), tandis que des valeurs inférieures reflètent une anisotropie croissante.

## 3.2 CPT avec régularisation géométrique

Notre analyse géométrique, décrite ci-dessus, est une étude d'interprétabilité visant à mettre en évidence les différences de géométrie des LLM selon les langues. Ensuite, nous considérons une application pratique où ces différences pourraient fournir des informations exploitables : le pré-entraînement continu (CPT). En CPT, un point de contrôle pré-entraîné est ensuite entraîné sur un corpus de langue cible sous l'objectif de pré-entraînement original du modèle. Il est utilisé pour adapter les modèles pré-entraînés à une langue spécifique ou à un ensemble limité de langues.

CPT est l'approche standard pour développer des modèles de langage de haute qualité pour les langues peu dotées, en particulier dans les contextes où l'entraînement à partir de zéro est irréalisable sur le plan computationnel. Pour les langues africaines, la CPT a produit des résultats de pointe dans différentes architectures, des modèles de langage masqués (Alabi et al., 2022), aux modèles encodeur-décodeur (Oladipo et al., 2023), et plus récemment aux LLM basés sur des décodeurs (Buzaaba et al., 2025; Yu et al., 2026).

Nous appliquons le CPT monolingue aux 9 LLM de notre analyse géométrique, sur des corpus de 10 langues africaines : le kinyarwanda, le hausa, l'amharique, l'isiXhosa, le chiShona, l'isiZulu, l'igbo, le yorùbá, le sesotho et l'oromo. Pour CPT, nous utilisons le corpus WURA (Oladipo et al., 2023), un sous-ensemble filtré de haute qualité de mC4. Nous sélectionnons des langues dans WURA qui se situent dans nos niveaux de ressources très faibles, faibles et moyennes, car c’est là que le CPT offre le plus d’avantages (voir le tableau 4 de l’annexe pour les statistiques sur les corpus). Pour chaque modèle et langue, nous continuons à pré-entraîner le LLM de base pendant 1 époque sur le corpus de la langue cible. Nos modèles de référence sont adaptés avec le CPT classique, dans lequel la perte LM standard est minimisée sur le corpus de la langue cible. Notre processus de réglage des hyperparamètres et la configuration finale du CPT sont détaillés à l'annexe A.1.

Le CPT classique est une référence solide pour l'adaptation linguistique des langues peu dotées. Parce que le CPT met à jour les paramètres du modèle sur les données de la langue cible, il offre une occasion de corriger les déficiences géométriques héritées du pré-entraînement. Nous encourageons explicitement cela en augmentant l'objectif du CPT avec des termes de régularisation qui pénalisent la dégénérescence des représentations. Nous testons deux stratégies de régularisation, chacune ciblant l'une des métriques géométriques de notre analyse. Nous ajustons les hyperparamètres pour les deux régularisateurs, comme détaillé dans l'Appendice A.2.

CosReg Suivant Gao et al. (2019), nous augmentons l'objectif d'entraînement avec une pénalité basée sur la similarité cosinus moyenne par paires de toutes les représentations de M tokens à la couche l dans un lot :

p04-01.png

où h<sub>1</sub>, . . . , h<sub>M</sub> sont des représentations de tokens à la couche l dans un mini-lot d'entraînement. Nous fixons λ = 1 pour pénaliser une similarité cosinus élevée par paires et encourager des représentations plus séparables.

I-STAR Rudman et Eickhoff (2024) proposent I-STAR, un terme de régularisation qui estime l'isotropie à partir des représentations d'un lot. Il est basé sur IsoScore⋆, une variante différentiable d'IsoScore qui peut être optimisée pendant l'entraînement. Ils l'appliquent lors de l'ajustement fin du LM masqué, mais suggèrent son utilisation en pré-entraînement comme une direction prometteuse pour les travaux futurs. Nous adoptons I-STAR pour CPT de décodeurs LLM.

À chaque étape d'entraînement, nous calculons IsoScore⋆ pour un sous-ensemble de lot échantillonné aléatoirement de M′ = 1 000 plongements de tokens à la couche l, et augmentons l'objectif d'entraînement comme suit :

p04-02.png

Nous avons fixé λ = 1 pour pénaliser l'anisotropie et encourager une utilisation plus uniforme des dimensions. Rudman et Eickhoff (2024) ont constaté que l'encouragement de l'anisotropie avec I-STAR (λ < 0) produisait de meilleurs résultats dans le contexte du réglage fin de modèles de langue masqués. Nous avons testé des valeurs négatives de λ lors de l'ajustement des hyperparamètres (Appendice A.2), mais n'avons constaté aucun bénéfice pour CPT.

## 3.3 Évaluation

Pour tester l'impact de l'intervention géométrique, nous comparons les performances en langue cible après un CPT classique et un CPT géométriquement régularisé. Nous évaluons les modèles adaptés sur des jeux de données de langues cibles dans IrokoBench (Adelani et al., 2025), un banc d'essai traduit par des humains pour les langues africaines qui comprend l'inférence en langage naturel (AfriXNLI), la QA à choix multiples basée sur les connaissances (AfriMMLU), et le raisonnement mathématique (AfriMGSM). Nous évaluons avec LM Evaluation Harness (Gao et al., 2024) dans des configurations zero-shot et few-shot (5-shot pour AfriMMLU et AfriXNLI, 8-shot pour AfriMGSM), en utilisant des modèles de prompts de Adelani et al. (2025).

p05-01.png

Figure 2 : Similarité cosinus par paires des représentations à travers les couches du modèle, calculée comme spécifié dans la section 3.1.1 et moyennée à travers les langues au sein de chaque niveau de disponibilité des données.

## 4 Analyse géométrique multilingue

Nous présentons notre analyse géométrique (Section 3.1) de neuf modèles à travers 30 langues.

## 4.1 Géométrie à travers les langues et les couches

Nous observons des différences claires entre les propriétés géométriques des langues bien dotées et des langues peu dotées. La figure 2 représente la similarité cosinus moyenne, regroupée par niveau de données. Les langues à faible ressource présentent une similarité cosinus plus élevée dans la plupart des couches, tandis que les représentations des langues à plus haute ressource sont plus dispersées, ce qui indique une meilleure séparabilité locale.

Cette tendance n’est pas seulement une distinction binaire entre les langues à faibles ressources et les langues à ressources élevées. Dans de nombreuses couches, la taille des données de langue et la similarité cosinus sont fortement corrélées: plus une langue est faible en ressources, plus sa similarité cosinus est élevée. Cette relation peut être observée dans les graphiques Llama et Qwen de la figure 2, où la similarité cosinus diminue de manière monotone avec le niveau de données pour de nombreuses couches (de très faibles ressources à très hautes ressources). Pour quantifier cette relation, nous calculons les coefficients de corrélation de Spearman ρ entre la taille des données MADLAD et la similarité cosinus pour chaque couche. Le Tableau 1 rapporte ρ pour des couches espacées de manière uniforme dans tous les modèles. Les couches plus profondes présentent de fortes corrélations négatives (la similarité diminue à mesure que la « dotation » linguistique augmente).

Nous observons également des différences claires entre l'isotropie des langues à hautes et à basses ressources dans certaines couches. Les espaces de représentation linguistique à faibles ressources ont tendance à être plus anisotropes. Cela est difficile à visualiser car les différences d'IsoScore sont faibles (voir Figure 3 en annexe), mais l'analyse de corrélation entre la taille des données et l'IsoScore dans le Tableau 1 montre un schéma clair. Les couches d'entrée présentent de faibles corrélations positives, les couches intermédiaires des corrélations incohérentes et les couches finales les corrélations positives les plus fortes (IsoScore augmente à mesure que la « dotation » de la langue augmente).

Une langue s’est révélée aberrante : l’amharique s’écarte constamment de ce que la disponibilité de ses données permettrait de prédire (comme le montre la figure 1). Les profils géométriques par couche de l'amharique étaient également nettement différents de ceux des autres langues de son niveau de ressources. Nous attribuons cela à l'utilisation par l'amharique du système d'écriture Ge'ez, qui le distingue des autres langues, lesquelles utilisent toutes le système d'écriture latin. L'amharique ne partage aucun token de sous-mot avec nos autres langues. Ses représentations proviennent d'un ensemble isolé géométriquement de plongements d'entrée et restent géométriquement distincts tout au long des couches du modèle. Cela souligne que le niveau de ressources n'est pas le seul facteur influençant la géométrie LLM et que la typologie linguistique peut également jouer un rôle.

p06-01.png

Tableau 1 : ρ de Spearman entre la taille de MADLAD et les métriques géométriques à travers les couches (0 % = plongements d'entrée, 100 % = couche finale, les colonnes restantes sont des couches cachées régulièrement espacées). Nous mettons en gras ρ < −0,5 pour la similarité cosinus et ρ > 0,5 pour IsoScore.

## 4.2 Dégénérescence de la couche finale

La tendance la plus constante à travers les métriques et les modèles concerne les représentations de la couche finale, où les langues peu dotées présentent systématiquement une dégénérescence représentationnelle plus importante que les langues bien dotées. Comme le montre la Figure 1 pour Llama 3.1 8B (et les Figures 4 et 5 en annexe pour tous les modèles), la dégénérescence de la couche finale s'aggrave à mesure que les données linguistiques diminuent. Bien que les mesures absolues de dégénérescence s'améliorent effectivement pour certains modèles/langues dans les couches finales (par exemple, la similarité cosinus des modèles Gemma dans la Figure 2, l'IsoScore de la plupart des modèles dans la Figure 3), les différences géométriques interlingues persistent et, dans de nombreux cas, deviennent plus prononcées. La dernière colonne du Tableau 1 montre que la couche finale est la seule couche où la dégénérescence représentationnelle corrèle avec la rareté des données à travers tous les modèles et les deux métriques (ρ est systématiquement négatif pour la similarité cosinus et positif pour l'IsoScore).

p06-02.png

Tableau 2 : Changement de la géométrie de la couche finale des modèles de base à CPT et CPT régularisé (+CR : régularisation cosinus, +IS : I-STAR), moyenné sur 10 langues CPT.

## 4.3 Géométrie à travers les modèles

Les figures 2 et 3 montrent également les différences géométriques entre les familles de modèles. Yu et al. (2026) ont montré que Gemma 3 possède de fortes capacités multilingues, suivie de Qwen 3 et Llama 3. Cela se reflète dans la géométrie de LLM – les différences entre les langues à ressources inférieures et supérieures diminuent à mesure que la couverture multilingue s’étend de Llama à Qwen et Gemma. Le tableau 1 montre également que la corrélation entre la taille des données et la dégénérescence de la couche finale est la plus forte dans Llama, plus faible dans Qwen, et la plus faible dans Gemma (cela s'applique à la fois à la similarité cosinus et à l'IsoScore). Cependant, une couverture multilingue plus large n'élimine pas complètement les disparités interlingues. Même dans Gemma, où les différences géométriques sont difficiles à discerner dans nos graphiques, la rareté des données corrèle encore systématiquement avec la dégénérescence de la représentation dans les couches plus profondes.

Une caractéristique notable de nos graphiques est le profil géométrique distinct de Gemma par rapport à Llama et Qwen. Dans la Figure 2, Gemma présente une similarité cosinus élevée sur la plupart des couches et une chute spectaculaire dans la couche finale. Cela reflète probablement les différences d'architecture et de pré-entraînement entre les familles de modèles. Par exemple, contrairement à Llama et Qwen, Gemma applique la normalisation des couches avant et après chaque sous-couche, ce qui peut contraindre la variation angulaire entre les couches. Gemma utilise également un vocabulaire plus large, ce qui nécessite des représentations de couche finale plus discriminatives pour prédire les tokens suivants. D'autres facteurs dans le pré-entraînement de Gemma, tels que la distillation des connaissances et le pré-entraînement multimodal, pourraient également influencer la géométrie du modèle. Étant donné les différences architecturales et les choix variables de pré-entraînement, il n'est pas surprenant que les modèles aient des profils géométriques distincts. Une investigation détaillée de ces effets est en dehors du champ de ce travail. À la place, nous nous concentrons sur ce qui est cohérent à travers tous les modèles : les langues peu dotées présentent une plus grande dégénérescence de représentation, indépendamment de l'architecture.

p07-01.png

Tableau 3 : Performance moyenne (%) sur les langues CPT (Base = modèle pré-entraîné, CPT = prétraînement continu standard, +CosReg / +I-STAR = CPT régularisé). Les scores AfriMGSM sont les moyennes des évaluations directes et en chaîne de pensée. Nous mettons en gras la variante la plus performante par modèle. ∆ et ∆% montrent, respectivement, les gains de performance absolus et relatifs par rapport aux modèles de base.

## 5 CPT avec Régularisation Géométrique

Dans la section précédente, nous avons trouvé que la dégénérescence de la couche finale s'aggrave de manière fiable avec la rareté des données. Nous appliquons donc une régularisation (équations 3 et 4) aux représentations de tokens de la couche finale pendant le CPT. Nous présentons nos expériences CPT (Sections 3.2–3.3), comparant l'impact de la CPT classique et de la CPT géométriquement régularisée sur la géométrie des LLM et les performances en aval à travers 10 langues africaines.

## 5.1 CPT et dégénérescence représentationnelle

Tout d'abord, nous testons si la régularisation géométrique modifie avec succès la géométrie LLM comme prévu. Le tableau 2 le confirme. CosReg diminue systématiquement la similarité cosinus moyenne par paires dans la couche finale, de sorte que les représentations de tokens deviennent plus localement séparables. I-STAR augmente systématiquement IsoScore dans la couche finale, de sorte que les espaces de représentation utilisent les dimensions disponibles de manière plus uniforme. L'effet de la régularisation basée sur la similarité du cosinus sur l'isotropie, et vice versa, est négligeable. Cela réaffirme que les deux métriques mesurent différents aspects de la géométrie LLM et que l'intervention sur l'un n'affecte pas l'autre. L'effet de la régularisation de la couche finale sur les autres couches est également négligeable (voir les figures 6 et 7 en annexe), donc notre intervention est localisée. Nous modifions la géométrie d'une couche spécifique comme prévu, sans perturber la géométrie de représentation des autres couches.

Sans régularisation, le CPT classique réduit déjà la dégénérescence de la couche finale, mais seulement de façon marginale. Le tableau 2 montre que la similarité cosinus de la couche finale diminue après le CPT classique pour la plupart des modèles, davantage pour les modèles moins multilingues (Llama et Qwen) que pour Gemma. Les modèles apprennent des représentations plus localement séparables pour les langues peu dotées, ce qui pourrait partiellement expliquer le succès du CPT. Ensuite, nous étudions si le fait d'encourager explicitement ce décalage géométrique par régularisation peut améliorer les performances en aval par rapport au CPT classique.

## 5.2 Résultats IrokoBench

Le tableau 3 résume les performances de nos modèles CPT sur IrokoBench, tandis que les tableaux 5 et 6 en annexe rapportent l'ensemble complet des résultats. Les résultats varient selon les tâches et les langues, mais une tendance plus claire apparaît lorsque les résultats sont examinés en fonction de la taille du modèle, c'est pourquoi le tableau 3 classe les modèles du plus petit au plus grand. Les trois dernières colonnes du tableau 3 rapportent le niveau de performance moyen et les gains moyens par rapport aux modèles de base (en termes absolus et relatifs), à travers toutes les tâches et langues.

Les performances de CPT et de régularisation géométrique évoluent avec la taille du modèle. Pour les modèles plus petits (3B et inférieurs), le CPT géométriquement régularisé n'offre pas de gains au-delà du CPT classique. Cependant, à cette échelle, toutes les formes de CPT n'obtiennent que des améliorations marginales, voire inexistantes, par rapport aux modèles de base. Avec des modèles plus petits et des données de prétraînement limitées, CPT est généralement moins efficace pour l'adaptation linguistique, et la régularisation géométrique ne parvient pas à surmonter cela.

Pour les modèles plus grands (4B et plus), le CPT s'améliore de manière plus fiable par rapport aux modèles de base, et CosReg améliore légèrement les performances moyennes par rapport au CPT classique. Bien que les gains moyens soient faibles, CosReg obtient des améliorations notables par rapport au CPT classique dans plusieurs cas : AfriXNLI 5-shot pour Llama 3.1 8B (35.3 → 36.1), et AfriXNLI et AfriMMLU 0-shot pour Gemma 3 4B (36.1 → 36.9 et 31.9 → 32.7). Sur AfriMGSM, la tâche la plus difficile de IrokoBench, CosReg surpasse CPT classique pour presque tous les modèles plus grands, avec des gains notables dans certains cas (9,0 → 9,6 pour Qwen3 8B et 15,6 → 16,5 pour Gemma 3 12B). À ces niveaux de performance absolue faibles, de telles améliorations sont proportionnellement substantielles et reflètent le gain moyen sur 10 langues.

CosReg surpasse I-STAR. Parmi les modèles et les tâches, CosReg a tendance à mieux performer que I-STAR. Nous ne pouvons pas exclure qu'I-STAR puisse s'avérer efficace pour le CPT dans des conditions différentes, telles que des corpus de langue cible plus grands ou son application à travers plusieurs couches (ce dernier cas nécessiterait de réduire la charge computationnelle d'I-STAR). Toutefois, la comparaison entre CosReg et I-STAR est instructive car, comme le montre le tableau 2, les deux régularisateurs modifient la géométrie du modèle comme prévu. Nos résultats montrent que la diminution de la similarité cosinus de la couche finale est une méthode plus fiable pour améliorer la performance en aval que l'augmentation de l'isotropie de la couche finale. Cela suggère que, pour l'adaptation linguistique des langues peu dotées, la séparabilité locale entre les représentations de tokens est plus influente que l'utilisation globale de l'espace de plongement.

## 6 Conclusion

Ce travail mène une analyse systématique de la géométrie des LLM, mettant en évidence des différences claires dans la manière dont les modèles construisent des espaces de représentation pour les langues peu dotées et bien dotées. Nos résultats révèlent un lien direct entre la rareté des données et la géométrie des LLM : les langues moins dotées présentent une dégénérescence représentationnelle progressivement pire, surtout dans les couches finales. Sur la base de ces résultats, nous adoptons des techniques de régularisation géométrique et les appliquons pendant le CPT, où elles réduisent avec succès la dégénérescence de la couche finale pour les langues cibles. La régularisation basée sur la similarité du cosinus améliore fréquemment les performances en aval pour les modèles plus grands, offrant une technique simple pour améliorer le CPT.

Notre approche repose sur l'interprétabilité actionnable (Mosbach et al., 2024 ; Orgad et al., 2026), qui vise à utiliser les enseignements des expériences d'interprétabilité pour éclairer les décisions de modélisation. Notre travail montre comment la perspective de la géométrie LLM est adaptée à ce paradigme: les analyses géométriques peuvent révéler des lacunes internes, tandis que l'intervention géométrique ciblée peut déplacer la géométrie de représentation vers des propriétés souhaitables. Plus largement, nos travaux montrent que l’interprétabilité actionnable offre une approche prometteuse pour le TALN à faibles ressources. En comprenant d'abord pourquoi les modèles sous-performent dans les contextes peu dotés, nous pouvons passer de l'essai-erreur à des décisions de modélisation fondées pour les langues peu dotées.

## 7 Limites

Notre analyse géométrique se concentre sur la relation entre le niveau de ressources linguistiques et la dégénérescence représentationnelle. Bien que nos résultats mettent en évidence l'impact d'autres facteurs sur la géométrie LLM, tels que la typographie amharique (section 4.1) et l'architecture du modèle (section 4.3), nous n'étudions pas ces effets en détail. Le rôle de la typologie linguistique et des choix architecturaux dans la formation de la géométrie des LLM mérite une étude plus approfondie, car de telles informations pourraient également éclairer les stratégies d'amélioration des représentations des langues peu dotées. Nous ne prétendons pas que la disponibilité des données est le principal déterminant de la géométrie de la représentation, seulement qu'elle est forte et cohérente. Notre principale conclusion – à savoir que les disparités géométriques interlingues évoluent avec la disponibilité des données – s'applique à l'ensemble des 9 modèles et reste robuste lorsque l'on se limite aux langues utilisant le système d'écriture latin dans notre ensemble, où les effets de système d'écriture sont contrôlés.

Portée de l'entraînement La principale limitation pratique est que nous nous concentrons sur une seule phase de l'entraînement des LLM, à savoir CPT. Nous ne pouvons pas garantir que la régularisation géométrique orientera effectivement la géométrie des LLM dans d'autres phases, telles que l'entraînement à partir de zéro ou l'ajustement par instructions. Nous avons initialement appliqué la régularisation géométrique lors de l'ajustement par instructions des modèles de base, mais aucune forme d'ajustement par instructions n'a permis d'améliorer de manière fiable les performances d'IrokoBench. Compte tenu du manque de données de qualité supérieure pour le suivi des instructions dans les langues africaines, cela reste un défi pour nos langues cibles. Nous nous concentrons donc sur le CPT, une méthode fiable pour améliorer les performances linguistiques à faibles ressources et un cadre naturel pour évaluer l'intervention géométrique.

Les gains de performance L'impact de la régularisation géométrique sur la performance est incohérent selon les tâches, et la plupart des gains sont faibles en termes absolus. CosReg améliore marginalement les performances moyennes par rapport au CPT classique, mais uniquement pour les modèles plus grands. Notre principale contribution pratique n’est pas une nouvelle méthode de CPT à la pointe de la technologie. Plutôt, nous démontrons que la géométrie de la représentation est un facteur mesurable et actionnable dans la modélisation de langues peu dotées. Notre approche ne nécessite pas de données supplémentaires. Pourtant, il déplace de manière fiable la géométrie de la couche finale comme prévu, sans dégrader les performances, et dans certains cas conduit à des gains significatifs sur des tâches difficiles comme AfriMGSM. Cela suffit pour établir la régularisation géométrique comme une direction prometteuse pour l'adaptation linguistique de langues peu dotées.

## 8 Remerciements

Cette recherche a été soutenue par Google.org et le programme Google Cloud Research Credits pour le programme académique Gemma. Les calculs ont également été effectués en utilisant les installations fournies par l'équipe ICTS High Performance Computing de l'Université du Cap: hpc.uct.ac.za. Ce travail est également basé sur des recherches soutenues en partie par la Fondation nationale de recherche d'Afrique du Sud (numéro de subvention: 151601).

## Notes

1 Le code pour notre analyse géométrique et CPT régularisée est disponible sur github.com/francois-meyer/cpt-geometry.

2 Nous utilisons des modèles de base, plutôt que des versions ajustées par instruction, dans toutes nos expériences. CPT étend le pré-entraînement, donc il est plus naturellement appliqué aux modèles de base qui n'ont pas subi de post-entraînement supplémentaire.

## Références

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Salomey Osei, Shamsuddeen Hassan Muhammad, Sokhar Samb, Tadesse Kebede Guge, Tombekai Vangoni Sherman, and Pontus Stenetorp. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025. Lughallama: Adapting large language models for african languages. Preprint, arXiv:2504.06536.

Yue Ding, Karolis Martinkus, Damian Pascual, Simon Clematide, and Roger Wattenhofer. 2022. On isotropy calibration of transformer models. In Proceedings of the Third Workshop on Insights from Negative Results in NLP, pages 1–9, Dublin, Ireland. Association for Computational Linguistics.

Jun Gao, Di He, Xu Tan, Tao Qin, Liwei Wang, and Tieyan Liu. 2019. Representation degeneration problem in training natural language generation models. In International Conference on Learning Representations.

Leo Gao, Jonathan Tow, Baber Abbasi, Stella Biderman, Sid Black, Anthony DiPofi, Charles Foster, Laurence Golding, Jeffrey Hsu, Alain Le Noac'h, Haonan Li, Kyle McDonell, Niklas Muennighoff, Chris Ociepa, Jason Phang, Laria Reynolds, Hailey Schoelkopf, Aviya Skowron, Lintang Sutawika, Eric Tang, Anish Thite, Ben Wang, Kevin Wang, and Andy Zou. 2024. The language model evaluation harness.

Google Gemma Team. 2025. Gemma 3.

Nathan Godey, Éric Villemonte de la Clergerie, and Benoît Sagot. 2024. Why do small language models underperform? studying language model saturation via the softmax bottleneck. In First Conference on Language Modeling.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Katharina Hämmerl, Alina Fastowski, Jindřich Libovický, and Alexander Fraser. 2023. Exploring anisotropy and outliers in multilingual language models for cross-lingual semantic sentence similarity. In Findings of the Association for Computational Linguistics: ACL 2023, pages 7023–7037, Toronto, Canada. Association for Computational Linguistics.

Yixin Ji, Jikai Wang, Juntao Li, Hai Ye, and Min Zhang. 2023. Isotropic representation can improve zero-shot cross-lingual transfer on multilingual language models. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 8104–8118, Singapore. Association for Computational Linguistics.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Olga Kovaleva, Saurabh Kulshreshtha, Anna Rogers, and Anna Rumshisky. 2021. BERT busters: Outlier dimensions that disrupt transformers. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 3392–3405, Online. Association for Computational Linguistics.

Sneha Kudugunta, Isaac Rayburn Caswell, Biao Zhang, Xavier Garcia, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. MADLAD-400: A multilingual and document-level large audited dataset. In Thirty-seventh Conference on Neural Information Processing Systems Datasets and Benchmarks Track.

AI @ Meta Llama Team. 2024. The llama 3 herd of models. Preprint, arXiv:2407.21783.

Marius Mosbach, Vagrant Gautam, Tomás Vergara Browne, Dietrich Klakow, and Mor Geva. 2024. From insights to actions: The impact of interpretability and analysis research on NLP. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 3078–3105, Miami, Florida, USA. Association for Computational Linguistics.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Toluwalase Owodunni, Odunayo Ogundepo, David Ifeoluwa Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168, Singapore. Association for Computational Linguistics.

Hadas Orgad, Fazl Barez, Tal Haklay, Isabelle Lee, Marius Mosbach, Anja Reusch, Naomi Saphra, Byron Wallace, Sarah Wiegreffe, Eric Wong, Ian Tenney, and Mor Geva. 2026. Interpretability can be actionable. Preprint, arXiv:2605.11161.

Alibaba Group Qwen Team. 2025. Qwen3 technical report. Preprint, arXiv:2505.09388.

Sara Rajaee and Mohammad Taher Pilehvar. 2021. How does fine-tuning affect the geometry of embedding space: A case study on isotropy. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 3042–3049, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Sara Rajaee and Mohammad Taher Pilehvar. 2022. An isotropy analysis in the multilingual BERT embedding space. In Findings of the Association for Computational Linguistics: ACL 2022, pages 1309–1316, Dublin, Ireland. Association for Computational Linguistics.

William Rudman and Carsten Eickhoff. 2024. Stable anisotropic regularization. In The Twelfth International Conference on Learning Representations.

William Rudman, Nate Gillman, Taylor Rayne, and Carsten Eickhoff. 2022. IsoScore: Measuring the uniformity of embedding space utilization. In Findings of the Association for Computational Linguistics: ACL 2022, pages 3325–3339, Dublin, Ireland. Association for Computational Linguistics.

Chenghao Xiao, Yang Long, and Noura Al Moubayed. 2023. On isotropy, contextualization and learning dynamics of contrastive-based sentence representation learning. In Findings of the Association for Computational Linguistics: ACL 2023, pages 12266–12283, Toronto, Canada. Association for Computational Linguistics.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. Afriquellm: How data mixing and model architecture impact continued pre-training for african languages. Preprint, arXiv:2601.06395.

Haode Zhang, Haowen Liang, Yuwei Zhang, Liming Zhan, Xiaolei Lu, Albert Lam, and Xiao-Ming Wu. 2022. Fine-tuning pre-trained language models for few-shot intent detection: Supervised pre-training and isotropization. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 532–542, Seattle, United States. Association for Computational Linguistics.

## A Hyperparamètres

## A.1 CPT classique

Nous réglons les hyperparamètres pour le CPT classique en nous basant sur trois langues pilotes (Oromo, isiXhosa, isiZulu) en utilisant Llama 3.1 8B et Gemma 3 4B comme modèles représentatifs, en sélectionnant les paramètres finaux en fonction des performances de validation AfriXNLI. Nous testons deux taux d'apprentissage, 1 × 10<sup>−5</sup> et 1 × 10<sup>−4</sup>. Le taux plus élevé a donné de moins bons résultats, donc nous adoptons 1 × 10<sup>−5</sup> avec une décroissance cosinus à 1 × 10<sup>−6</sup>. Nous entraînons les modèles pour 1, 2 et 3 époques et constatons que les performances se stabilisent après 1 époque, nous entraînons donc tous les modèles suivants pour 1 époque seulement. Nous utilisons une longueur de séquence maximale de 512 tokens. Ces paramètres sont transférés inchangés au CPT géométriquement régularisé.

## A.2 Régularisation géométrique

Pour les deux régularisateurs, nous ajustons les paramètres sur les mêmes trois langues pilotes, en reprenant les réglages CPT ci-dessus. Nous sélectionnons les valeurs finales des hyperparamètres en fonction de la performance de validation d'AfriXNLI et les appliquons uniformément à toutes les autres langues et modèles.

CosReg. Nous ajustons le coefficient de régularisation λ ∈ {−10, −1, 0.1, 1, 10}, où les valeurs positives pénalisent une similarité cosinus élevée (encourageant la séparation) et les valeurs négatives font l'inverse. Nous trouvons que λ = 1 fonctionne le mieux, ce qui s'aligne avec notre attente que pénaliser la dégénérescence représentationnelle est bénéfique. Nous comparons également l'application de CosReg à la couche finale uniquement, à toutes les couches et à des sous-ensembles des 3 et 5 couches finales, constatant que la régularisation de plus de couches ne parvient pas à améliorer la couche finale uniquement. Nous utilisons λ = 1 appliqué à la couche finale pour toutes les expériences CosReg.

I-STAR. I-STAR introduit plusieurs hyperparamètres supplémentaires, que nous décrivons avant de détailler notre procédure de réglage.

Rudman et Eickhoff (2024) proposent I-STAR, un terme de régularisation basé sur IsoScore⋆, qui est une variante différentiable de IsoScore (Rudman et al., 2022). Estimer la covariance à partir d'un seul lot sous-estime le véritable IsoScore d'un espace de représentation, ce qu'I-STAR résout par la réduction : interpoler la covariance du lot avec une covariance de référence stable. À intervalles réguliers, nous calculons une matrice de covariance de référence C<sub>0</sub> à partir d'un échantillon de N plongements de token à la couche l tiré des données d'entraînement WURA. À chaque étape d'entraînement, nous calculons la covariance empirique C sur un sous-ensemble de lot échantillonné aléatoirement de M′ = 1 000 plongements de tokens à la couche l, et formons l'estimation par rétrécissement :

p11-02.png

p11-01.png

Tableau 4 : Tailles des corpus pour CPT (les comptes de mots sont basés sur les tokens séparés par des espaces dans le texte brut).

où ζ ∈ [0, 1] contrôle l'équilibre entre l'estimation par lot et l'estimation de référence globale. IsoScore⋆ est calculé à partir de Σ, donnant l'objectif d'entraînement :

p11-03.png

Le signe de λ détermine la direction de l'intervention : les valeurs positives encouragent une plus grande isotropie, tandis que les valeurs négatives encouragent une plus grande anisotropie. Comme pour CosReg, la régularisation peut être appliquée à une seule couche ou à toutes les couches simultanément.

Dans toutes nos expériences, nous appliquons la régularisation I-STAR aux représentations de la couche finale. Appliquer I-STAR à toutes les couches nécessite de calculer IsoScore⋆ à chaque couche à chaque étape d'entraînement, ce qui est prohibitivement lent pour l'échelle de nos expériences. Le choix de la couche finale est également motivé par notre analyse montrant que l'effet de dégénérescence représentationnelle le plus fort, en termes d'IsoScore, est trouvé dans la couche finale (Tableau 1).

Nous réglons le coefficient de régularisation λ ∈ {−10, −1, 1, 10}, en testant les deux signes pour évaluer si encourager ou décourager l'isotropie est plus bénéfique. Nous ajustons également le paramètre de rétrécissement ζ ∈ {0.1, 0.2, 0.5, 0.8}, qui contrôle à quel point la covariance par lot est régularisée vers la référence globale. Enfin, nous ajustons la taille de l'échantillon de référence N ∈ {10 000, 50 000, 100 000, 250 000}, qui détermine combien de plongements de tokens sont utilisés pour calculer la covariance de référence stable C<sub>0</sub>.

p12-01.png

Figure 3 : Isotropie (IsoScore) des représentations à travers les couches du modèle, calculée comme spécifié dans la section 3.1.2 et moyennée à travers les langues au sein de chaque niveau de disponibilité des données.

Nous trouvons que λ = 1, ζ = 0,2, et N = 250 000 donnent les meilleurs résultats et utilisons ces valeurs pour tous les modèles et toutes les langues.

p13-01.png

Figure 4 : La relation entre la disponibilité des données de pré-entraînement et la similarité cosinus moyenne des représentations de la couche finale. Chaque point représente une seule langue.

p13-02.png

Figure 5 : La relation entre la disponibilité des données de pré-entraînement et l'isotropie (IsoScore) des représentations de la couche finale. Chaque point représente une seule langue.

p14-01.png

Figure 6 : Comment le CPT et la régularisation géométrique modifient-ils la similarité cosinus ? Nous traçons la similarité cosinus par couche, en moyenne sur les 10 langues de nos expériences CPT, en comparant les modèles de base aux modèles CPT classiques (qui n'affectent que marginalement la similarité cosinus), et aux modèles CPT à régularisation géométrique (CosReg réduit avec succès la similarité cosinus de la couche finale, tout en laissant les autres couches inchangées).

p14-02.png

Figure 7 : Comment la CPT et la régularisation géométrique modifient-elles l'isotropie ? Nous traçons l'IsoScore par couche, moyenné sur les 10 langues de nos expériences de CPT, en comparant les modèles de base aux modèles CPT classiques (qui n'affectent que marginalement l'isotropie) et aux modèles CPT géométriquement régularisés (I-STAR augmente avec succès l'IsoScore de la couche finale, tout en laissant les autres couches inchangées).

p15-01.png

Tableau 5 : Performances (%) d'AfriXNLI et d'AfriMMLU à travers les langues CPT. Les meilleures variantes en gras.

p16-01.png

Tableau 6 : Performance directe et en chaîne de pensée d'AfriMGSM (%) à travers les langues CPT. Les meilleures variantes en gras.
