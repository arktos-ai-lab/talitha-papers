> Machine translation (fr) of "Pseudo2Real: Task Arithmetic for Pseudo-Label Correction in Automatic Speech Recognition" by Yi-Cheng Lin, Yu-Hsuan Li Liang, Hsuan Su, Tzu-Quan Lin, Shang-Tse Chen, Yun-Nung Chen, Hung-yi Lee, https://aclanthology.org/2026.findings-acl.59/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Pseudo2Real: Arithmétique de tâches pour la correction de pseudo-étiquettes dans la reconnaissance automatique de la parole

Yi-Cheng Lin, Yu-Hsuan Li Liang, Hsuan Su, Tzu-Quan Lin, Shang-Tse Chen, Yun-Nung Chen, Hung-yi Lee

**Affiliations**  
Yi-Cheng Lin*  
Yu-Hsuan Li Liang∗  
Hsuan Su  
Tzu-Quan Lin  
Shang-Tse Chen  
Yun-Nung Chen  
Hung-yi Lee†  
National Taiwan University, Taipei, Taiwan  
†NTU Artificial Intelligence Center of Research Excellence, Taipei, Taiwan  


## Résumé

Un ASR robuste sous changement de domaine est crucial car les systèmes du monde réel rencontrent des accents inédits et des domaines avec des données étiquetées limitées. Bien que le pseudo-étiquetage offre une solution de contournement pratique, il introduit souvent des erreurs systématiques spécifiques à l'accent que le filtrage ne parvient pas à corriger. Nous demandons : Comment pouvons-nous corriger ces biais récurrents sans vérité terrain cible? Nous proposons une correction simple dans l'espace des paramètres : dans un domaine source contenant à la fois des données réelles et pseudo-étiquetées, deux modèles ASR sont affinés à partir de la même initialisation, l'un sur des étiquettes de vérité terrain et l'autre sur des pseudo-étiquettes, et leur différence de poids forme un vecteur de correction qui capture les biais des pseudo-étiquettes. Lorsqu'il est appliqué à un modèle cible pseudo-étiqueté, ce vecteur améliore la reconnaissance, atteignant jusqu'à une réduction relative de 35 % du taux d'erreur de mots (WER) sur AFRISPEECH-200 à travers dix accents africains avec le modèle Whisper TINY.

## 1 Introduction

Les technologies ASR sont de plus en plus déployées dans divers domaines, y compris les assistants intelligents, la transcription médicale et les accents ou langues émergents à faibles ressources (Zhang et al., 2023). Cependant, lorsque les modèles rencontrent de la parole provenant de nouveaux domaines, les données d'entraînement étiquetées sont souvent rares ou complètement indisponibles (Mai et Carson-Berndsen, 2022; Damianos et al., 2025). La collecte de transcriptions de haute qualité dans ces contextes est coûteuse, chronophage et parfois impossible en raison de contraintes de confidentialité ou légales (Bäckström, 2025; Shoemate et al., 2022).

Une approche courante consiste à générer des pseudo-étiquettes à l'aide de modèles ASR existants (Likhomanenko et al., 2023; Moritz et al., 2021). Cependant, les pseudo-étiquettes héritent des biais systématiques du modèle enseignant, tels que la sous-reconnaissance des mots rares, les substitutions dues à l'accent ou les erreurs de segmentation spécifiques au domaine (Higuchi et al., 2022). Lorsque ces erreurs sont utilisées pour l'adaptation, elles peuvent s'accumuler et dégrader les performances en conditions réelles (Prakash et al., 2025), révélant la nécessité de méthodes permettant d'identifier et de corriger automatiquement les erreurs structurées des pseudo-étiquettes sans s'appuyer sur la vérité terrain du domaine cible.

p01-01.png

Figure 1 : Aperçu de Pseudo2Real. a) Dans le domaine source, deux modèles ASR sont ajustés finement à partir de la même initialisation pré-entraînée : l'un utilisant des transcriptions de vérité terrain et l'autre utilisant des pseudo-étiquettes. Leur différence de paramètres définit un vecteur de correction qui capture les biais systématiques de pseudo-étiquetage. b) Dans un nouveau domaine cible, ce vecteur de correction est ajouté à un modèle ajusté finement par pseudo-étiquetage pour produire un ASR corrigé qui s'aligne mieux avec les performances des étiquettes réelles. Sémantique des couleurs : vert = connaissance du domaine source (vérité terrain), orange = bruit des pseudo-étiquettes, et violet = connaissance du domaine cible.

Dans ce travail, nous nous demandons : Comment pouvons-nous atténuer les motifs d'erreurs systématiques dans le pseudo-étiquetage des ASR lorsque aucune annotation de vérité terrain n'est disponible dans le domaine cible ? Les efforts antérieurs abordent ce défi indirectement. L'auto-apprentissage enseignant-élève s'améliore avec le filtrage de confiance et les vérifications d'accord (Flynn et Ragni, 2024 ; Kim et Lee, 2025), mais ces stratégies suppriment le bruit sans corriger les biais structurés de l'enseignant. Les calendriers itératifs tels que Noisy Student (Chen et al., 2023) et les mises à jour de l'enseignant par moyenne mobile (Zhang et al., 2024) améliorent les pseudo-étiquettes mais nécessitent plusieurs passages et un réglage minutieux, et ils propagent toujours les erreurs récurrentes de l'enseignant.

Nous proposons Pseudo2Real, une correction dans l'espace des paramètres qui fonctionne sans étiquettes cibles, comme représenté sur la figure 1. Dans les domaines sources qui fournissent à la fois des transcriptions réelles et des pseudo-étiquettes, nous ajustons deux modèles à partir du même backbone et formons un vecteur de correction comme leur différence. Ce vecteur capture les écarts systématiques introduits par le pseudo-étiquetage. Lors de l'adaptation à un nouveau domaine cible, le modèle ajusté finement sur l'audio pseudo-étiqueté est ajusté en ajoutant une version mise à l'échelle de ce vecteur, ce qui donne un système ASR corrigé qui s'aligne mieux avec les performances des étiquettes réelles. Nos expériences approfondies sur l'ensemble de données AfriSpeech-200 démontrent que Pseudo2Real réalise des gains constants sur dix accents africains et plusieurs tailles de modèle Whisper, y compris une réduction de WER relative allant jusqu'à 35% sur Whisper TINY. Nos principales contributions comprennent :

1. Nous introduisons Pseudo2Real, une correction efficace dans l'espace des paramètres qui atténue les erreurs systématiques de pseudo-étiquetage.

2. Nous l'étendons à Pseudo2Real-SC, qui exploite le clustering de locuteurs pour calculer des vecteurs de correction spécifiques à un sous-groupe, améliorant ainsi davantage la robustesse.

3. Nous démontrons des améliorations substantielles des performances à travers les accents et les échelles de modèles, analysons l'effet des facteurs d'échelle et du nombre de clusters, et fournissons des éclairages sur la manière dont les biais de pseudo-étiquettes structurés peuvent être corrigés directement dans l'espace des paramètres.

## 2 Travaux connexes

## 2.1 Pseudo-étiquetage pour l'adaptation de domaine non supervisée ASR

Le travail dans le domaine de la reconnaissance automatique de la parole (ASR) adopte largement l'auto-apprentissage enseignant-élève pour exploiter l'audio cible non étiqueté (Flynn et Ragni, 2024). Une première ligne de recherche utilise un enseignant fort pour générer des pseudo-étiquettes, puis forme un étudiant sur ces étiquettes. La qualité des pseudo-étiquettes peut être améliorée grâce à des approches itératives d'auto-apprentissage telles que Noisy Student (Park et al., 2020; Singh et al., 2023; Ahmad et al., 2024), où l'enseignant est mis à jour à plusieurs reprises sur ses propres pseudo-étiquettes avec injection et augmentation de bruit, ce qui donne de grands gains relatifs en WER dans l'adaptation ASR. Une deuxième ligne se concentre sur le contrôle de la qualité des étiquettes. Le filtrage de confiance et les vérifications d'accord entre les modèles sont utilisés pour sous-pondérer ou écarter les segments non fiables avant l'entraînement des étudiants, ce qui empêche l'amplification des erreurs dans le domaine cible (Kim et Lee, 2025; Zhu et al., 2023; Likhomanenko et al., 2023). Une troisième ligne affine l’enseignant lui-même lors de l’adaptation (Rao et al., 2023). Par exemple, KAIZEN met à jour l'enseignant comme une moyenne mobile exponentielle de l'élève, ce qui donne des pseudo-étiquettes plus fortes et une adaptation non supervisée améliorée (Manohar et al., 2021).

Notre travail diffère en objectif et en mécanisme. Au lieu de filtrer ou d'itérer sur des pseudo-étiquettes bruyantes, nous apprenons une correction réutilisable dans l'espace des paramètres. Nous construisons un vecteur qui capture la divergence entre les modèles entraînés sur la parole synthétique et réelle dans les domaines auxiliaires, puis ajoutons ce vecteur à un modèle adapté aux pseudo-étiquettes dans un nouveau domaine pour atténuer les schémas d'erreur systématiques sans aucune étiquette cible. Cela complète les pipelines de pseudo-étiquettes antérieurs et peut être combiné avec un filtrage de confiance ou un auto-apprentissage itératif.

## 2.2 Arithmétique des tâches dans la parole

Des travaux récents ont exploré les vecteurs de tâche (arithmétique des tâches) (Ilharco et al., 2023) comme moyen de transférer des capacités entre modèles (Li et al., 2025; Lin et al., 2025a; Huang et al., 2024; Ritter-Gutierrez et al., 2025a,b). En ASR, l'algèbre vectorielle des tâches montre que les vecteurs de différence entre les modèles entraînés sur des contextes connexes peuvent permettre une adaptation de domaine zero-shot et une analogie de tâches pour des scénarios à faibles ressources (Ramesh et al., 2024). En élargissant cette idée, Kang et al. (2024) démontrent que l'ASR multilingue peut être contrôlé ou composé à travers les langues via une simple addition ou négation de vecteurs, tandis que Nagasawa et al. (2025) montrent que la combinaison de vecteurs de tâches à partir de langues apparentées à ressources élevées améliore l'ASR à faibles ressources par le transfert interlinguistique. LoRS-Merging (Zhao et al., 2025) fusionne des deltas spécifiques à une langue ou à une tâche en utilisant une décomposition de rang faible et parcimonieuse pour améliorer l'ASR multilingue sans réentraînement. En s'appuyant sur ce paradigme, SYN2REAL (Su et al., 2024) définit un vecteur entre des modèles ASR affinés sur de la parole authentique versus synthétique et l'applique pour combler l'écart dans les distributions de signaux acoustiques.

Notre travail adopte l'arithmétique des tâches mais cible un problème différent : atténuer les erreurs systématiques de pseudo-étiquettes dans l'adaptation de domaine non supervisée de l'ASR, plutôt que de transférer des capacités générales entre langues, modalités ou domaines textuels. La méthode la plus proche est SYN2REAL (Su et al., 2024) : elle construit un vecteur de tâche entre des modèles ASR entraînés sur des audios réels vs. synthétiques pour combler l'écart acoustique entre la parole générée par synthèse vocale de texte et la parole humaine, généralement utilisée pour s'adapter à de nouveaux domaines textuels. En revanche, Pseudo2Real construit un vecteur de correction entre des modèles entraînés sur des étiquettes réelles et des pseudo-étiquettes du même audio réel pour atténuer les biais systématiques de bruit d'étiquetage, et l'applique à de nouveaux domaines acoustiques tels que la parole accentuée. De plus, alors que SYN2REAL s'appuie sur des étiquettes de domaine pour combiner des vecteurs de tâche à travers plusieurs domaines textuels, notre variante Pseudo2Real-SC utilise un regroupement automatique de locuteurs pour former plusieurs vecteurs de correction, ne nécessitant aucune étiquette de domaine dans les données sources.

## 3 Méthodologie

## 3.1 Formulation du problème

Nous étudions l'adaptation de domaine acoustique pour l'ASR, en nous concentrant sur l'accent comme axe principal de variation de domaine. Le domaine source D<sub>s</sub> est constitué de parole et de texte appariés (S<sub>s</sub>, T<sub>s</sub>), tandis que le domaine cible D<sub>t</sub> ne fournit que de la parole non étiquetée S<sub>t</sub>. Les transcriptions de vérité terrain T<sub>t</sub> sont indisponibles en raison du coût de l'annotation. Une stratégie courante consiste à entraîner un modèle enseignant ASR sur D<sub>s</sub>, à générer des pseudo-étiquettes T̂<sub>t</sub> pour S<sub>t</sub>, puis à entraîner un modèle étudiant ASR sur (S<sub>t</sub>, T̂<sub>t</sub>).

Cette approche est efficace mais souffre d'une propagation d'erreurs systématiques: si l'enseignant méconnaît constamment des mots rares ou des schémas spécifiques à l'accent, ces biais sont hérités par l'élève. Le filtrage de confiance ou la repondération des pseudo-étiquettes peut réduire le bruit, mais ne peut pas corriger les schémas d'erreur structurés qui découlent des biais du modèle enseignant. Notre objectif est donc de détecter et d'atténuer automatiquement les erreurs systématiques de pseudo-étiquetage sans annotations de vérité terrain dans D<sub>t</sub>.

## 3.2 Pseudo2Real

Nous nous appuyons sur l'arithmétique des tâches pour concevoir une correction dans l'espace des paramètres transférable entre les domaines. Une observation habilitante clé est la connectivité en mode linéaire (Frankle et al., 2020; Neyshabur et al., 2020): les modèles affinés à partir de la même initialisation pré-entraînée ont tendance à rester dans une région partagée à faible perte d'espace de paramètres, de sorte que leurs différences de poids peuvent être interprétées comme des directions significatives plutôt que du bruit arbitraire. Cette interprétation sous-tend le cadre des vecteurs de tâche (Ilharco et al., 2023) et a été davantage soutenue par des analyses théoriques montrant que l'ajustement fin induit des directions désentrelacées des poids dans l'espace des paramètres, chacune gouvernant une région localisée de l'espace de fonction (Ortiz-Jimenez et al., 2023). Notre observation clé est que, dans un domaine source où à la fois des étiquettes réelles et des pseudo-étiquettes sont disponibles, on peut apprendre une telle direction entre des modèles entraînés sur les deux types d'étiquettes ; cette direction capture les biais systématiques induits par les pseudo-étiquettes dans ce domaine. L'ajout d'une version mise à l'échelle de celui-ci à un modèle de domaine cible entraîné par pseudo-étiquettes déplace les paramètres le long de l'axe pseudo-à-réel identifié dans la source. De plus, comme chacune de ces directions est définie entre des points finaux affinés à partir de la même initialisation, l'arithmétique des tâches montre que plusieurs directions peuvent être combinées linéairement pour composer leurs effets (Ilharco et al., 2023), motivant l'agrégation des vecteurs de correction dans les sous-groupes de locuteurs. Ces propriétés motivent les deux variantes de notre méthode introduites ci-dessous.

p03-01.png

Figure 2 : Apprentissage et application de vecteurs de correction dans l'espace des paramètres. a) Un vecteur de tâche est obtenu en prenant la différence entre un modèle pré-entraîné θ<sup>pre</sup> et sa version ajustée finement θ<sub>s</sub><sup>real</sup> (ou θ<sub>s</sub><sup>pseudo</sup>). b) Dans le domaine source, deux modèles sont ajustés finement à partir de la même initialisation pré-entraînée θ<sup>pre</sup> : l'un avec des transcriptions réelles (θ<sub>s</sub><sup>real</sup>) et l'autre avec des pseudo-étiquettes (θ<sub>s</sub><sup>pseudo</sup>). Leur différence définit le vecteur de correction τ. Dans un nouveau domaine cible, nous obtenons d'abord θ<sub>t</sub><sup>pseudo</sup> en ajustant finement sur des pseudo-étiquettes, puis appliquons le vecteur de correction pour obtenir le modèle final θ<sub>t</sub><sup>corrected</sup>.

Pseudo2Real: Vecteur de correction unique. En partant du même backbone pré-entraîné θ<sup>pre</sup>, nous réglons finement deux modèles étudiants ASR sur le domaine source : θ<sub>s</sub><sup>real</sup>, entraîné sur (S<sub>s</sub>, T<sub>s</sub>), et θ<sub>s</sub><sup>pseudo</sup>, entraîné sur (S<sub>s</sub>, T̂<sub>s</sub>) où T̂<sub>s</sub> sont des pseudo-étiquettes générées par un enseignant pour S<sub>s</sub>. La différence entre ces deux modèles étudiants définit un vecteur de correction :

p03-02.png

Pour s'adapter au domaine cible, on affine un modèle étudiant sur (S<sub>t</sub>, T̂<sub>t</sub>) pour obtenir θ<sub>t</sub><sup>pseudo</sup>, puis on applique le vecteur de correction:

p04-01.png

où λ est un facteur d'échelle contrôlant la force de correction. Cette méthode applique un seul vecteur de correction dérivé du domaine source directement au modèle cible.

Pseudo2Real-SC: Vecteurs de correction de sous-groupe. La deuxième variante étend cette idée en reconnaissant que les erreurs systématiques de pseudo-étiquetage peuvent ne pas être homogènes chez tous les locuteurs du domaine source. En pratique, la qualité du pseudo-étiquetage peut varier considérablement en raison de l'accent, du style de prononciation ou des conditions d'enregistrement. Par exemple, un modèle enseignant peut systématiquement substituer certaines consonnes pour les locuteurs ayant un accent spécifique, tout en produisant des transcriptions relativement précises pour les locuteurs d'un autre sous-groupe. Si tous les locuteurs sont regroupés lors de la construction du vecteur de correction, ces biais à grain fin peuvent ne pas être pris en compte, affaiblissant le signal de correction.

Pour remédier à cela, nous proposons de partitionner le domaine source en sous-groupes de locuteurs plus cohérents et de calculer des vecteurs de correction spécifiques à chaque sous-groupe. Inspirés par Lin et al. (2025b), nous affinons la correction en exploitant la diversité des locuteurs au sein du domaine source. Nous utilisons les plongements ECAPA-TDNN (Desplanques et al., 2020) pour extraire des représentations de locuteurs pour chaque énoncé, et appliquons le clustering k-means (MacQueen, 1967) pour partitionner les données sources en sous-groupes de locuteurs. Pour chaque sous-groupe c, nous effectuons un réglage fin de deux modèles à partir de θ<sup>pre</sup> : θ<sub>s,c</sub><sup>real</sup>, entraîné sur des transcriptions réelles du sous-groupe, et θ<sub>s,c</sub><sup>pseudo</sup>, entraîné sur des pseudo-étiquettes du sous-groupe. Nous calculons ensuite un vecteur de correction spécifique au sous-groupe:

p04-02.png

La correction finale est obtenue en faisant la moyenne sur tous les C clusters et en l'appliquant au modèle cible :

p04-03.png

Ce vecteur agrégé capture les biais de pseudo-étiquettes systématiques partagés entre les locuteurs tout en préservant les corrections spécifiques aux accents ou aux sous-groupes.

## 3.3 Systèmes de référence

Nous comparons Pseudo2Real à six références et une borne supérieure. En tant que références sans adaptation, θ<sup>pre</sup> applique le modèle Whisper pré-entraîné directement au domaine cible, et θ<sub>s</sub><sup>real</sup> ajuste finement l'étudiant sur les étiquettes de vérité terrain du domaine source; ensemble, ils montrent jusqu'où un modèle peut aller sans supervision du domaine cible. En tant que référence de pseudo-étiquetage, θ<sub>t</sub><sup>pseudo</sup> effectue un réglage fin de l'étudiant sur les pseudo-étiquettes du domaine cible; il s'agit de la référence directe que Pseudo2Real vise à améliorer. Les méthodes de l'art antérieur pour le bruit de pseudo-étiquette se divisent en deux groupes. Les méthodes d'espace d'étiquetage agissent sur les pseudo-étiquettes: le filtrage de confiance (Conf.) conserve les pseudo-étiquettes dont la log-probabilité moyenne au niveau des mots dépasse un seuil de l'ensemble de développement, et la correction d'erreurs (EC) utilise un modèle T5 entraîné sur des paires (hypothèse, vérité terrain) du domaine source pour réécrire les pseudo-étiquettes du domaine cible avant l'ajustement fin de l'étudiant. Les méthodes d'espace de poids modifient les paramètres de l'élève: la moyenne mobile exponentielle (EMA) maintient une moyenne courante des poids de l'élève pendant l'entraînement et l'utilise lors de l'évaluation. Pseudo2Real est également une méthode d'espace des poids, mais utilise un vecteur de correction dérivé de la source plutôt qu'une moyenne de trajectoire d'entraînement. Enfin, la borne supérieure affine l'étudiant sur les étiquettes de vérité terrain du domaine cible en tant que référence supérieure. Les détails de mise en œuvre de EC et EMA se trouvent dans l'annexe F.

## 4 Configuration expérimentale

Jeu de données. Nous évaluons notre méthode sur le banc d'essai AFRISPEECH-200 (Olatunji et al., 2023), un corpus de 200 heures de parole anglaise transcrite provenant de locuteurs représentant 120 accents africains, avec des annotations d'accent explicites. La parole accentuée reste un défi persistant pour les systèmes ASR car les fortes variations d'accent tombent souvent en dehors de la distribution des corpus de pré-entraînement à grande échelle. AFRISPEECH-200 fournit donc un banc d'essai rigoureux pour les méthodes d'adaptation de domaine. Pour nos expériences, nous filtrons le corpus par accent et sélectionnons les dix accents avec le plus grand nombre d'échantillons. Tous les accents n'incluent pas de partitions complètes d'entraînement, de développement et de test, nous restreignons donc notre sélection aux accents où les trois partitions sont disponibles et préservons la partition officielle pour éviter les fuites de données. Tous les énoncés de ces sous-ensembles sont de la parole anglaise ; chaque étiquette d'accent fait référence à l'arrière-plan linguistique natif des locuteurs plutôt que la langue de la transcription (par exemple, "Igbo" désigne l'anglais accentué Igbo parlé par des locuteurs natifs Igbo, et non des transcriptions dans la langue Igbo).

Validation croisée. Pour évaluer la capacité de généralisation de notre méthode à travers divers accents, nous construisons un cadre de validation croisée basé sur les dix accents les plus représentés dans AFRISPEECH-200. Nous regroupons ces accents en deux plis avec un nombre comparable d'énoncés et de locuteurs, de sorte qu'aucune direction d'adaptation ne bénéficie de données d'entraînement substantiellement plus nombreuses: le pli 1 se compose de {Igbo, Swahili, Hausa, Zulu, Twi}, et le pli 2 se compose de {Yoruba, Ijaw, Afrikaans, Idoma, Setswana}. Bien que les dix accents proviennent tous de régions africaines, ils couvrent plusieurs familles linguistiques largement non apparentées (Niger–Congo, Afro-Asiatique et Indo-Européenne), et diffèrent considérablement dans leurs systèmes tonaux, structures de syllabes, inventaires de consonnes et morphologie ; l'adaptation entre accents à travers ces familles est donc hautement non triviale. Nous listons la famille linguistique de chaque accent à l'annexe D. Dans chaque expérience, un pli sert de domaine source et l'autre de cible. Le pli source fournit des paires de parole et de transcriptions utilisées pour dériver des vecteurs de correction, tandis que le pli cible fournit uniquement de la parole pour le pseudo-étiquetage. Nous échangeons ensuite les rôles des plis pour former le deuxième tour de validation. Cette conception garantit que l'évaluation couvre des accents avec des caractéristiques phonologiques et prosodiques différentes.

Modèle. Nous utilisons la famille de modèles Whisper (Radford et al., 2023), qui couvrent une large gamme de capacités. Plus précisément, nous expérimentons avec Whisper TINY, BASE, SMALL, MEDIUM et LARGE-V2. Ces modèles partagent la même architecture transformeur encodeur–décodeur mais diffèrent par leur échelle, allant de 39M à 1,55B paramètres, détaillés dans le Tableau 6. Tous les modèles sont pré-entraînés sur environ 680k heures de parole faiblement supervisée et sont largement adoptés dans la recherche et les applications du monde réel (Yang et al., 2024; Wu et al., 2024; Luo et al., 2025; Lin et al., 2024). Malgré son échelle et sa couverture multilingue, des travaux antérieurs ont montré que sa performance se dégrade encore sensiblement face à de fortes variations d'accent ou à des changements spécifiques au domaine (Graham et Roll, 2024). Évaluer l'ensemble de la série de modèles nous permet d'évaluer l'efficacité de notre méthode de correction à la fois dans les régimes de faible capacité et de haute capacité.

Entraînement. Dans nos expériences, nous ajustons entièrement les modèles Whisper SMALL et TINY en tant que modèles étudiants à l'aide de l'optimiseur AdamW (Loshchilov et Hutter, 2019) avec un taux d'apprentissage de 3 × 10<sup>−5</sup> et une décroissance des poids de 0,1. L'entraînement est effectué pour un maximum de 40K étapes de mise à jour avec un échauffement linéaire de 500 étapes. Chaque modèle est entraîné avec une taille de lot de 16, en utilisant la précision mixte (FP16) pour réduire la consommation de mémoire. L'évaluation est réalisée toutes les 50 étapes en utilisant la métrique taux d'erreur de mots (WER) avec un décodage glouton. Pour l'arithmétique des tâches, nous utilisons le paramètre de modèle entier pour calculer le vecteur de correction. Le facteur de mise à l'échelle λ est sélectionné en utilisant les ensembles de développement du domaine source: nous effectuons une simple recherche en grille sur λ ∈ {0.1, 0.2, 0.3,..., 1.0} et choisissons la valeur qui minimise WER sur l'ensemble de développement source retenu. Toutes les expériences sont menées sur un seul GPU NVIDIA V100, totalisant environ 500 heures GPU.

## 5 Résultat

## 5.1 Pseudo2Real peut-il améliorer les performances ASR?

Nous commençons par examiner si l'application de Pseudo2Real peut améliorer les performances de l'ASR dans le cadre de la validation croisée, par rapport aux références introduites dans §3.3.

Dans nos expériences principales, nous évaluons le cas où le modèle de l'enseignant et le modèle de l'étudiant sont identiques. Les résultats du tableau 1 montrent que les deux méthodes de référence sous-performent significativement dans tous les domaines d'accent. Les modèles pré-entraînés θ<sup>pre</sup> fonctionnent mal, surtout sur les accents peu dotés comme le haoussa, l'ijaw et l'idoma, avec des WER moyens de 106,5 et 54,9 pour Whisper TINY et SMALL, respectivement. L'ajustement fin sur des données pseudo-étiquetées θ<sub>t</sub><sup>pseudo</sup> permet des gains notables, réduisant le WER moyen de 17,2 points pour TINY et de 7,7 points pour SMALL, mais de grands taux d'erreur persistent en raison de biais systématiques dans les pseudo-étiquettes.

En revanche, Pseudo2Real obtient des améliorations substantielles sur tous les accents, démontrant l'efficacité de la correction de l'espace des paramètres. Pour Whisper TINY, Pseudo2Real réduit le WER moyen de 89,3 à 57,7, représentant une amélioration relative de 35 % par rapport à l'ajustement fin par pseudo-étiquetage. Pour Whisper SMALL, le WER moyen diminue de 47,2 à 45,0, rapprochant ainsi les performances de la borne supérieure entraînée sur des données cibles étiquetées.

p06-01.png

Tableau 1 : WER (%) sur dix domaines cibles anglais accentués. Les résultats sont présentés pour Whisper TINY et Whisper SMALL sous huit configurations d'adaptation. Plus c'est bas, mieux c'est. La meilleure performance est en gras.

Pseudo2Real montre des gains particulièrement marqués sur des accents difficiles tels que Ijaw, Idoma et Yoruba, où le WER est réduit de jusqu'à 50 points par rapport à l'ajustement fin par pseudo-étiquetage. Ces améliorations indiquent que le vecteur de correction capture efficacement les schémas de prononciation spécifiques à l'accent et atténue les erreurs systématiques de pseudo-étiquetage que l'ajustement fin standard ne parvient pas à résoudre.

Fait intéressant, Pseudo2Real dépasse parfois la borne supérieure entraînée sur des données cibles étiquetées. Par exemple, Whisper TINY dépasse la borne supérieure sur Igbo, Twi et Idoma, tandis que Whisper SMALL le fait sur Igbo. Ce comportement suggère que la correction de l'espace des paramètres compense non seulement le bruit des pseudo-étiquettes mais transfère également des régularités bénéfiques apprises dans d'autres domaines, telles qu'une meilleure normalisation acoustique et une meilleure cohérence de prononciation. Dans ces cas, le vecteur de correction sert de forme de régularisation inter-domaines, permettant au modèle adapté de généraliser plus efficacement que les modèles entraînés uniquement sur des données cibles étiquetées limitées.

Pourquoi Pseudo2Real dépasse-t-il parfois la borne supérieure? Nous comparons les types d'erreur sur les deux accents où Pseudo2Real bat la borne supérieure dans le réglage tiny→tiny, Twi et Igbo (Tableau 3). Sur les deux accents, Pseudo2Real fait moins d'erreurs d'insertion que la borne supérieure (le plus frappant, 262 vs 670 sur le twi), tandis que les substitutions et les suppressions sont comparables. Puisque les insertions sont des schémas d'hallucination courants que l'ajustement fin du petit domaine cible supprime rarement complètement, cette réduction suggère que le vecteur de correction transfère une régularisation anti-hallucination supplémentaire du domaine source.

## 5.2 Comment fonctionne Pseudo2Real dans différentes tailles de modèles d'enseignants?

Une question importante est de savoir si Pseudo2Real peut généraliser à différentes tailles de modèles ASR plutôt que d'être lié à un backbone spécifique. Pour examiner cela, nous considérons des configurations où l'étudiant et l'enseignant peuvent différer en capacité. Dans le tableau 2, nous rapportons les résultats sur cinq accents dans le pli 1.

Pour l'élève de Whisper TINY, les gains moyens les plus forts se produisent avec les enseignants BASE et LARGE, avec des améliorations relatives de +21,7% et +21,6%, respectivement. L'enseignant BASE produit des réductions cohérentes à travers les accents, y compris Igbo (+29,0 %) et Twi (+31,3 %), tandis que l'enseignant LARGE atteint le gain le plus important sur un seul accent pour le Hausa (+45,8 %). L'utilisation d'enseignants SMALL ou MEDIUM conduit à des gains moyens plus faibles (+8,4 % et +4,4 %), avec des résultats mitigés tels qu'une dégradation sur Igbo pour un enseignant MEDIUM (-11,5 %) mais une forte amélioration sur Zulu pour un enseignant SMALL (+26,3 %).

Pour l'étudiant Whisper SMALL, les améliorations sont plus modestes dans l'ensemble. L'association avec un enseignant MEDIUM donne une amélioration relative moyenne de +5,2 %, avec des gains réguliers sur presque tous les accents. L'enseignant LARGE donne des performances presque identiques à la référence en moyenne (environ +0,1 %), montrant des résultats mitigés selon les accents. Il s'améliore sur l'Igbo (+14,0 %) et le Setswana (+5,6 %) mais se dégrade notablement sur le Hausa (-18,8 %).

Dans l'ensemble, Pseudo2Real est efficace sur une gamme de tailles d'enseignants, mais l'ampleur de l'amélioration dépend de l'appariement enseignant–élève et de l'accent cible.

p07-01.png

Tableau 2 : WER (%) sur cinq domaines cibles anglais accentués de AFRISPEECH-200, sous différentes tailles de modèles enseignants. Chaque ligne Amélioration rapporte l'amélioration relative (%) de notre méthode Pseudo2Real par rapport à l'ajustement fin pseudo-étiqueté. Le vert indique des gains (WER plus faible) ; le rouge indique une dégradation.

p07-02.png

Tableau 3 : Répartition des erreurs (substitutions, insertions, suppressions) pour le réglage tiny→tiny sur deux accents où Pseudo2Real dépasse la borne supérieure. Pseudo2Real réduit constamment les erreurs d'insertion, tandis que le nombre de substitutions et de suppressions reste comparable.

## 5.3 Quel est l'impact du facteur d'échelle λ ?

Nous examinons ensuite comment le facteur d'échelle λ affecte l'ampleur du vecteur de correction appliqué. Comme décrit au § 3.2, λ contrôle la force avec laquelle le vecteur Pseudo2Real influence les paramètres du modèle cible. La figure 3 présente la relation entre le WER et λ pour cinq configurations de transfert impliquant différentes combinaisons enseignant–élève, avec λ allant de 0,0 (aucune correction) à 0,5 (correction forte). Les valeurs WER déclarées sont moyennées sur les mêmes cinq accents utilisés dans le tableau 2.

Dans toutes les configurations de transfert, nous observons une tendance en forme de U. Comme λ augmente à partir de 0, WER diminue d'abord, atteignant son minimum autour de λ = 0,2-0,3, puis augmente fortement pour les valeurs λ plus grandes. Ce schéma suggère que de petits facteurs d'échelle donnent le meilleur équilibre entre la force de correction et la stabilité, tandis que des valeurs de λ excessivement grandes peuvent entraîner une surcorrection et une exactitude dégradée. Par exemple, TINY→TINY et TINY→SMALL fonctionnent mieux à λ = 0,3, tandis qu'une mise à l'échelle excessive au-delà de ce point entraîne une dégradation des performances. Un comportement similaire est observé dans les configurations BASE→TINY et MEDIUM→TINY. Cependant, le cas LARGE→TINY montre une plus grande instabilité à λ élevé, probablement parce que le signal de correction fort d'un grand enseignant est difficile pour un petit étudiant à absorber.

Fait important, même de petits facteurs d'échelle (λ = 0,1–0,2) améliorent constamment les performances par rapport au cas non corrigé (λ = 0,0). Cela démontre que l'application d'une légère correction de l'espace des paramètres est généralement bénéfique et robuste dans différentes configurations de modèles. Dans l'ensemble, les résultats confirment que le facteur d'échelle λ joue un rôle critique dans l'équilibrage de la force de correction et de la stabilité du modèle.

p08-01.png

Tableau 4: Comparaison entre Pseudo2Real et sa variante de regroupement de sous-groupes (SC). La ligne Amélioration rapporte le changement relatif (%) de +SC par rapport à Pseudo2Real. Le vert indique des gains (WER inférieur), le rouge indique une dégradation.

p08-02.png

Figure 3 : WER en fonction du facteur d'échelle (λ). Chaque courbe correspond à un appariement différent enseignant–élève. Ici, la flèche (→) indique que les pseudo-étiquettes sont générées par le modèle ASR enseignant à gauche et utilisées pour le réglage fin du modèle élève à droite (par exemple, LARGE→TINY signifie que les pseudo-étiquettes sont produites par l'enseignant LARGE, et les paramètres de l'élève TINY sont ensuite ajustés à l'aide du vecteur de correction Pseudo2Real). Les valeurs de WER sont moyennées sur les cinq accents fold-1 (Igbo, Swahili, Hausa, Zulu, Twi). Un WER plus bas indique une meilleure performance.

## 6 Pseudo2Real-SC

## 6.1 Comment le Pseudo2Real-SC se compare-t-il au vecteur de correction simple?

Nous étudions maintenant si la combinaison de plusieurs vecteurs de correction donne des améliorations supplémentaires par rapport à un seul vecteur de correction. Nous évaluons deux tailles de modèle enseignant Whisper (LARGE, MEDIUM) associées à l'étudiant Whisper SMALL, en comparant Pseudo2Real avec sa variante en ensemble dans le Tableau 4. Nous nous concentrons sur ces associations car l'étudiant ne tire qu'un bénéfice modeste d'un seul vecteur de correction lorsqu'il est associé à des enseignants de grande capacité (+5,2 % pour MEDIUM et +0,1 % pour LARGE en moyenne ; Tableau 2), avec une variation marquée par accent. Cela suggère que les biais des pseudo-étiquettes dans ces configurations sont plus hétérogènes entre les locuteurs, ce qui en fait les cas les plus informatifs pour tester si le regroupement des sous-groupes apporte un bénéfice supplémentaire. Nous utilisons 8 clusters pour k-means.

Les résultats montrent que Pseudo2Real-SC maintient généralement ou améliore les performances par rapport au vecteur de correction unique, l'ampleur des gains dépendant de la taille de l'enseignant et de l'accent cible. Pour l'enseignant MEDIUM, Pseudo2Real-SC réalise une amélioration relative moyenne de 4,0 %, tirée principalement par des gains importants sur Hausa (+21,8 %), tandis que les autres accents restent stables. Avec l'enseignant LARGE, la variante de l'ensemble produit un gain moyen plus fort de 6,1 %, incluant des améliorations notables sur le haussa (+17,5 %) et le swahili (+9,9 %). Ces résultats indiquent que la moyenne des vecteurs de correction spécifiques aux sous-groupes peut améliorer la robustesse en capturant des modèles de correction complémentaires provenant de divers groupes de locuteurs.

Toutefois, les améliorations ne sont pas universelles. Igbo montre une légère dégradation avec les enseignants LARGE et MEDIUM, indiquant qu'une moyenne excessive peut affaiblir les corrections spécifiques à l'accent. Globalement, Pseudo2Real-SC améliore généralement le vecteur de correction unique, surtout lorsque l'enseignant a une capacité suffisante pour modéliser les variations de locuteurs hétérogènes.

## 6.2 Ablation sur le nombre de clusters

Nous analysons en outre comment le nombre de clusters k-means utilisés dans Pseudo2Real-SC affecte les performances d'adaptation. La figure 4 présente les résultats pour le paramétrage de transfert LARGE→SMALL, où le nombre de clusters k varie de 1 (aucun regroupement) à 8. Les valeurs WER sont moyennées sur les mêmes cinq accents utilisés dans les expériences précédentes.

À mesure que le nombre de clusters augmente, le WER diminue. L'utilisation d'un seul cluster correspond au paramétrage standard Pseudo2Real, donnant un WER de 45.36. À mesure que k augmente à 2 et 4, le WER diminue progressivement à 44,34 et 43,68, respectivement, et atteint la valeur la plus basse de 41,94 à k = 8. Cette tendance suggère qu'un regroupement plus fin permet au modèle de capturer des modèles de correction plus localisés spécifiques au locuteur ou à l'accent, ce qui améliore la généralisation à la parole du domaine cible.

p09-01.png

Figure 4 : WER en fonction du nombre de clusters K-means pour le paramétrage LARGE→SMALL. Les valeurs de WER sont calculées en moyenne sur les cinq accents de fold-1 (Igbo, Swahili, Hausa, Zulu, Twi). L'augmentation du nombre de clusters améliore la qualité d'adaptation (WER plus faible).

p09-02.png

Tableau 5 : Exemples qualitatifs montrant comment Pseudo2Real corrige les erreurs systématiques de pseudo-étiquetage. Les erreurs de l'enseignant (en haut) se propagent à l'étudiant entraîné sur les pseudo-étiquettes, tandis que Pseudo2Real supprime efficacement ces schémas et restaure le sens prévu. Rouge = erreur ; vert = token corrigé.

Cependant, l'augmentation du nombre de clusters augmente le coût de calcul, puisque deux modèles ASR (réel et pseudo) doivent être entraînés par cluster. En pratique, des valeurs modérées telles que k = 4-8 offrent un bon équilibre entre performance et efficacité. Dans l'ensemble, l'ablation montre que l'exploitation de la diversité des locuteurs via le clustering améliore l'efficacité de la correction de l'espace des paramètres dans Pseudo2Real.

## 7 Étude de cas

Pour mieux comprendre comment Pseudo2Real corrige les erreurs systématiques de pseudo-étiquetage, nous présentons un exemple qualitatif dans le Tableau 5 qui compare les transcriptions des modèles enseignant, étudiant et corrigé avec la vérité terrain. D'autres études de cas peuvent être trouvées dans le Tableau 8.

L'enseignant produit une sortie insensée ("as a vif"), et l'étudiant ajusté finement hérite d'une partie de cette confusion lexicale ("is a vice"). Pseudo2Real remplace le token incorrect par le verbe correct "survives", récupérant le sens voulu tout en gardant le reste de la phrase intacte. Cela indique que le vecteur de correction ajuste les représentations internes du modèle pour réduire les erreurs de substitution systématiques couramment trouvées dans le pseudo-étiquetage.

## 8 Conclusion

Ce travail a proposé Pseudo2Real, une méthode de correction dans l'espace des paramètres qui atténue les erreurs systématiques de pseudo-étiquetage dans l'adaptation de domaine de l'ASR sans nécessiter d'étiquettes de domaine cible. Des expériences sur AFRISPEECH-200 à travers dix accents africains et plusieurs tailles de Whisper montrent des gains constants, atteignant jusqu'à 35% de réduction relative des WER sur Whisper TINY et dépassant parfois les modèles de borne supérieure entraînés avec de vraies étiquettes. Nous avons également introduit Pseudo2Real-SC, qui apporte des améliorations supplémentaires dans plusieurs configurations enseignant-élève. Les travaux futurs incluent l'extension de Pseudo2Real aux configurations multilingues et de parole spontanée, l'exploration de l'échelle dynamique de la force de correction, l'analyse de l'interprétabilité des vecteurs de correction appris, le développement de vecteurs de correction conditionnels par cluster qui peuvent être sélectionnés ou mélangés de manière adaptative au moment de l'inférence en fonction des caractéristiques du locuteur, et le passage à l'échelle de Pseudo2Real-SC à un plus grand nombre de clusters (k > 8) pour étudier si un partitionnement de sous-groupes plus fin permet d'obtenir des gains supplémentaires.

## 9 Limitation

## Supervision du domaine source

Notre approche suppose l'accès à au moins un domaine source avec de la parole appariée à des transcriptions de vérité terrain afin de construire le(s) vecteur(s) de correction. Si la supervision source disponible est trop petite, non représentative ou recueillie dans des conditions nettement différentes, le vecteur estimé peut être sous-ajusté ou encoder des biais inadaptés, ce qui peut limiter le transfert vers les accents cibles.

## Hypothèse de la pseudo-étiquette

La méthode repose sur une hypothèse implicite de stationnarité : les biais systématiques qui apparaissent dans les pseudo-étiquettes pour le domaine source sont supposés se reproduire dans le domaine cible. Lorsque les erreurs de l'enseignant sont fortement spécifiques à l'accent ou entraînées par des conditions de canal et d'enregistrement qui ne se chevauchent pas avec la source, la correction peut être faible ou même contre-productive. De même, nous avons observé que le facteur d'échelle λ doit être ajusté, et une échelle excessive peut dégrader le WER. Bien que nous ajustions λ uniquement sur les données de développement de source retenues, cela introduit toujours un hyperparamètre qui peut ne pas être parfaitement transféré vers de nouveaux déploiements.

Composition de la source. Nos expériences reposent sur une division fixe en deux parties, donc la robustesse à des compositions alternatives du domaine source (par exemple, plus de plis, différents mélanges d'accents ou de familles de langues) n'est pas directement caractérisée. Cela est en partie limité par la disponibilité des données : la plupart des corpus ASR publics (par exemple, Common Voice) manquent d'annotations d'accent cohérentes ou fiables, ce qui rend les expériences inter-accents contrôlées difficiles. AFRISPEECH-200 est l'un des rares jeux de données qui fournit des étiquettes d'accent soigneusement sélectionnées avec des divisions complètes d'entraînement/développement/test, ce qui a guidé notre sélection. Étudier la sensibilité du vecteur de correction à la composition source-pli, et étendre le protocole à plus de partitions sources, est une direction importante pour les travaux futurs.

## Langue

Nos expériences se concentrent sur les accents anglais au sein d'AFRISPEECH-200. La généralisation à d'autres langues et domaines au-delà de la parole lue ou de la parole conversationnelle n'est pas validée ici et reste un travail futur.

## Représentation de l'accent

Nos expériences se concentrent sur les accents anglais au sein d'AFRISPEECH-200. Nous avons filtré les accents qui fournissent des divisions complètes d'entraînement, de développement et de test afin d'assurer un protocole équitable, mais ce choix peut introduire un biais en faveur des accents mieux représentés et ne couvre pas les variétés sous-représentées ou les scénarios d'alternance codique. La généralisation à d'autres langues, à des domaines au-delà de la parole lue ou conversationnelle, ou à des conditions de champ lointain n'est pas validée ici et reste un travail futur.

## 10 Considérations éthiques

Ce travail se concentre sur l'amélioration de la robustesse de l'ASR grâce à la correction dans l'espace des paramètres des erreurs de pseudo-étiquetage. La recherche est principalement méthodologique et n'implique pas la collecte de nouvelles données de parole ni le déploiement de systèmes réels. Néanmoins, plusieurs risques potentiels et considérations éthiques méritent d'être discutés.

Biais et équité. Les systèmes ASR présentent souvent des disparités d'exactitude entre les accents, les dialectes et les groupes démographiques (Jahan et al., 2025; Ngueajio et Washington, 2022; Fuckner et al., 2023). Bien que notre méthode vise à atténuer de telles disparités en améliorant l'adaptation aux accents sous-représentés, elle peut aussi amplifier les biais présents dans les modèles enseignants ou les données de domaine source. Nous encourageons les praticiens à évaluer soigneusement l'équité du modèle à travers les sous-groupes linguistiques et démographiques lors de l'application de cette technique, et à accompagner l'adaptation de jeux de données de validation représentatifs.

Confidentialité et utilisation des données. Nos expériences reposent sur des corpus publiés avec des enregistrements de parole consentis. Aucune information personnellement identifiable ou donnée privée n'est utilisée. Cependant, les méthodes d’adaptation en général pourraient être mal appliquées aux données vocales collectées sans consentement. Les chercheurs et les praticiens doivent s'assurer de respecter les réglementations de protection des données et obtenir les autorisations appropriées avant d'appliquer l'adaptation de domaine à des données de parole sensibles.

Double usage et usage abusif. La correction proposée de l'espace des paramètres pourrait, en principe, être utilisée pour améliorer les systèmes ASR déployés dans des contextes de surveillance ou de suivi. Notre intention est de soutenir les technologies de la parole pour les langues peu dotées et axées sur l'accessibilité, plutôt que de permettre des applications intrusives.

## Remerciements

Ce travail a été soutenu par le Ministère de l'Éducation (MOE) de Taïwan dans le cadre du projet Taiwan Centers of Excellence in Artificial Intelligence, par l'intermédiaire du NTU Artificial Intelligence Center of Research Excellence (NTU AI-CoRE). Nous remercions également le National Center for High-performance Computing (NCHC) des National Applied Research Laboratories (NARLabs) à Taïwan pour la mise à disposition des ressources de calcul et de stockage. Nous remercions sincèrement Dianna Yee, Colin Lea et Ting-Yao Hu pour leurs précieux retours et leurs suggestions perspicaces sur ce travail.

## Notes

* Ces auteurs ont contribué de manière égale.

1 https://huggingface.co/speechbrain/spkrec-ecapa-voxceleb

2 https://huggingface.co/datasets/intronhealth/afrispeech-200

## Références

Rehan Ahmad, Muhammad Umar Farooq, and Thomas Hain. 2024. Progressive unsupervised domain adaptation for asr using ensemble models and multi-stage training. In ICASSP 2024 - 2024 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 11466–11470.

Tom Bäckström. 2025. Privacy in speech technology. Preprint, arXiv:2305.05227.

Yu Chen, Wen Ding, and Junjie Lai. 2023. Improving noisy student training on non-target domain data for automatic speech recognition. In ICASSP 2023 - 2023 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5.

Dimitrios Damianos, Georgios Paraskevopoulos, and Alexandros Potamianos. 2025. MSDA: Combining Pseudo-labeling and Self-Supervision for Unsupervised Domain Adaptation in ASR. In Interspeech 2025, pages 3863–3867.

Brecht Desplanques, Jenthe Thienpondt, and Kris Demuynck. 2020. Ecapa-tdnn: Emphasized channel attention, propagation and aggregation in tdnn based speaker verification. In Interspeech 2020, pages 3830–3834.

Robert Flynn and Anton Ragni. 2024. Self-Train Before You Transcribe. In Interspeech 2024, pages 2840-2844.

Jonathan Frankle, Gintare Karolina Dziugaite, Daniel M. Roy, and Michael Carbin. 2020. Linear mode connectivity and the lottery ticket hypothesis. In Proceedings of the 37th International Conference on Machine Learning, ICML'20. JMLR.org.

Marcio Fuckner, Sophie Horsman, Pascal Wiggers, and Iskaj Janssen. 2023. Uncovering bias in asr systems: Evaluating wav2vec2 and whisper for dutch speakers. In 2023 International Conference on Speech Technology and Human-Computer Dialogue (SpeD), pages 146–151.

Calbert Graham and Nathan Roll. 2024. Evaluating openai's whisper asr: Performance analysis across diverse accents and speaker traits. JASA Express Letters, 4(2):025206.

Yosuke Higuchi, Niko Moritz, Jonathan Le Roux, and Takaaki Hori. 2022. Momentum pseudo-labeling: Semi-supervised asr with continuously improving pseudo-labels. IEEE Journal of Selected Topics in Signal Processing, 16(6):1424–1438.

Brandon Huang, Chancharik Mitra, Leonid Karlinsky, Assaf Arbelle, Trevor Darrell, and Roei Herzig. 2024. Multimodal task vectors enable many-shot multimodal in-context learning. In The Thirty-eighth Annual Conference on Neural Information Processing Systems.

Gabriel Ilharco, Marco Tulio Ribeiro, Mitchell Wortsman, Ludwig Schmidt, Hannaneh Hajishirzi, and Ali Farhadi. 2023. Editing models with task arithmetic. In The Eleventh International Conference on Learning Representations.

Maliha Jahan, Priyam Mazumdar, Thomas Thebaud, Mark Hasegawa-Johnson, Jesús Villalba, Najim Dehak, and Laureano Moro-Velazquez. 2025. Unveiling performance bias in asr systems: A study on gender, age, accent, and more. In ICASSP 2025 - 2025 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5.

Ji-Hun Kang, Jae-Hong Lee, Mun-Hak Lee, and JoonHyuk Chang. 2024. Whisper Multilingual Downstream Task Tuning Using Task Vectors. In Interspeech 2024, pages 2385–2389.

Eungbeom Kim and Kyogu Lee. 2025. Uncertaintyaware self-training for ctc-based automatic speech recognition. Proceedings of the AAAI Conference on Artificial Intelligence, 39(23):24330–24338.

Hongkang Li, Yihua Zhang, Shuai Zhang, Pin-Yu Chen, Sijia Liu, and Meng Wang. 2025. When is task vector provably effective for model editing? a generalization analysis of nonlinear transformers. In The Thirteenth International Conference on Learning Representations.

Tatiana Likhomanenko, Ronan Collobert, Navdeep Jaitly, and Samy Bengio. 2023. Continuous soft pseudo-labeling in asr. In Proceedings on "I Can't Believe It's Not Better! - Understanding Deep Learning Through Empirical Falsification" at NeurIPS 2022 Workshops, volume 187 of Proceedings of Machine Learning Research, pages 66–84. PMLR.

Tzu-Quan Lin, Wei-Ping Huang, Hao Tang, and Hung yi Lee. 2025a. Speech-ft: Merging pre-trained and fine-tuned speech representation models for cross-task generalization. Preprint, arXiv:2502.12672.

Yi-Cheng Lin, Huang-Cheng Chou, and Hung yi Lee. 2025b. Mitigating Subgroup Disparities in Multi-Label Speech Emotion Recognition: A Pseudo-Labeling and Unsupervised Learning Approach. In Interspeech 2025, pages 2053–2057.

Yi-Cheng Lin, Tzu-Quan Lin, Chih-Kai Yang, Ke-Han Lu, Wei-Chih Chen, Chun-Yi Kuan, and Hung-Yi Lee. 2024. Listen and speak fairly: a study on semantic gender bias in speech integrated large language models. In 2024 IEEE Spoken Language Technology Workshop (SLT), pages 439–446.

Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization. In International Conference on Learning Representations.

Yu-Xiang Luo, Yi-Cheng Lin, Ming-To Chuang, JiaHung Chen, I-Ning Tsai, Pei Xing Kiew, Yueh-Hsuan Huang, Chien-Feng Liu, Yu-Chen Chen, Bo-Han Feng, Wenze Ren, and Hung yi Lee. 2025. ToxicTone: A Mandarin Audio Dataset Annotated for Toxicity and Toxic Utterance Tonality. In Interspeech 2025, pages 4008–4012.

J MacQueen. 1967. Multivariate observations. In Proceedings ofthe 5th Berkeley Symposium on Mathematical Statisticsand Probability, volume 1, pages 281–297.

Long Mai and Julie Carson-Berndsen. 2022. Unsupervised domain adaptation for speech recognition with unsupervised error correction. In Interspeech 2022, pages 5120–5124.

Vimal Manohar, Tatiana Likhomanenko, Qiantong Xu, Wei-Ning Hsu, Ronan Collobert, Yatharth Saraf, Geoffrey Zweig, and Abdelrahman Mohamed. 2021. Kaizen: Continuously improving teacher using exponential moving average for semi-supervised speech recognition. In 2021 IEEE Automatic Speech Recognition and Understanding Workshop (ASRU), pages 518–525.

Niko Moritz, Takaaki Hori, and Jonathan Le Roux. 2021. Semi-supervised speech recognition via graph-based temporal classification. In ICASSP 2021 - 2021 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 6548–6552.

Haruki Nagasawa, Shinta Otake, and Shinji Iwata. 2025. Task vector arithmetic for low-resource asr. In ICASSP 2025 - 2025 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5.

Behnam Neyshabur, Hanie Sedghi, and Chiyuan Zhang. 2020. What is being transferred in transfer learning? In Proceedings of the 34th International Conference on Neural Information Processing Systems, NIPS '20, Red Hook, NY, USA. Curran Associates Inc.

Mikel K. Ngueajio and Gloria Washington. 2022. Hey asr system! why aren't you more inclusive? In HCI International 2022 – Late Breaking Papers: Interacting with eXtended Reality and Artificial Intelligence, pages 421–440, Cham. Springer Nature Switzerland.

Tobi Olatunji, Tejumade Afonja, Aditya Yadavalli, Chris Chinenye Emezue, Sahib Singh, Bonaventure F. P. Dossou, Joanne Osuchukwu, Salomey Osei, Atnafu Lambebo Tonja, Naome Etori, and Clinton Mbataku. 2023. Afrispeech-200: Pan-african accented speech dataset for clinical and general domain asr. Transactions of the Association for Computational Linguistics, 11:1669–1685.

Guillermo Ortiz-Jimenez, Alessandro Favero, and Pascal Frossard. 2023. Task arithmetic in the tangent space: Improved editing of pre-trained models. In Thirty-seventh Conference on Neural Information Processing Systems.

Daniel S. Park, Yu Zhang, Ye Jia, Wei Han, Chung-Cheng Chiu, Bo Li, Yonghui Wu, and Quoc V. Le. 2020. Improved noisy student training for automatic speech recognition. In Interspeech 2020, pages 2817–2821.

Fabian Pedregosa, Gaël Varoquaux, Alexandre Gramfort, Vincent Michel, Bertrand Thirion, Olivier Grisel, Mathieu Blondel, Peter Prettenhofer, Ron Weiss, Vincent Dubourg, Jake Vanderplas, Alexandre Passos, David Cournapeau, Matthieu Brucher, Matthieu Perrot, and Édouard Duchesnay. 2011. Scikit-learn: Machine learning in python. J. Mach. Learn. Res., 12(null):2825–2830.

Jeena Prakash, Blessingh Kumar, Kadri Hacioglu, Bidisha Sharma, Sindhuja Gopalan, Malolan Chetlur, Shankar Venkatesan, and Andreas Stolcke. 2025. Better pseudo-labeling with multi-asr fusion and error correction by speechllm. Preprint, arXiv:2506.11089.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine Mcleavey, and Ilya Sutskever. 2023. Robust speech recognition via large-scale weak supervision. In Proceedings of the 40th International Conference on Machine Learning, volume 202 of Proceedings of Machine Learning Research, pages 28492–28518. PMLR.

Gowtham Ramesh, Kartik Audhkhasi, and Bhuvana Ramabhadran. 2024. Task vector algebra for asr models. In ICASSP 2024 - 2024 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 12256–12260.

Milind Rao, Gopinath Chennupati, Gautam Tiwari, Anit Kumar Sahu, Anirudh Raju, Ariya Rastrow, and Jasha Droppo. 2023. Federated self-learning with weak supervision for speech recognition. In ICASSP 2023 - 2023 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5.

Fabian Ritter-Gutierrez, Yi-Cheng Lin, Jui-Chiang Wei, Jeremy H.M Wong, Eng Siong Chng, Nancy F. Chen, and Hung yi Lee. 2025a. Distilling a speech and music encoder with task arithmetic. In Interspeech 2025, pages 3858–3862.

Fabian Ritter-Gutierrez, Yi-Cheng Lin, Jeremy H. M Wong, Hung yi Lee, Eng Siong Chng, and Nancy F. Chen. 2025b. A correlation-permutation approach for speech-music encoders model merging. Preprint, arXiv:2506.11403.

Michael Shoemate, Kevin Jett, Ethan Cowan, Sean Colbath, James Honaker, and Prasanna Muthukumar. 2022. Sotto voce: Federated speech recognition with differential privacy guarantees. arXiv preprint arXiv:2207.07816.

Satwinder Singh, Feng Hou, and Ruili Wang. 2023. A novel self-training approach for low-resource speech recognition. In Interspeech 2023, pages 1588–1592.

Hsuan Su, Hua Farn, Fan-Yun Sun, Shang-Tse Chen, and Hung-yi Lee. 2024. Task arithmetic can mitigate synthetic-to-real gap in automatic speech recognition. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 8905–8915, Miami, Florida, USA. Association for Computational Linguistics.

Haibin Wu, Ho-Lam Chung, Yi-Cheng Lin, Yuan-Kuei Wu, Xuanjun Chen, Yu-Chi Pai, Hsiu-Hsuan Wang, Kai-Wei Chang, Alexander Liu, and Hung-yi Lee. 2024. Codec-SUPERB: An in-depth analysis of sound codec models. In Findings of the Association for Computational Linguistics: ACL 2024, pages 10330–10348, Bangkok, Thailand. Association for Computational Linguistics.

Chih-Kai Yang, Yu-Kuan Fu, Chen-An Li, Yi-Cheng Lin, Yu-Xiang Lin, Wei-Chih Chen, Ho Lam Chung, Chun-Yi Kuan, Wei-Ping Huang, Ke-Han Lu, Tzu-Quan Lin, Hsiu-Hsuan Wang, En-Pei Hu, Chan-Jan Hsu, Liang-Hsuan Tseng, I-Hsiang Chiu, Ulin Sanga, Xuanjun Chen, Po chun Hsu, and 2 others. 2024. Building a taiwanese mandarin spoken language model: A first attempt. Preprint, arXiv:2411.07111.

Jun Zhang, Jingyue Wu, Yiyi Qiu, Aiguo Song, Weifeng Li, Xin Li, and Yecheng Liu. 2023. Intelligent speech technologies for transcription, disease diagnosis, and medical equipment interactive control in smart hospitals: A review. Computers in Biology and Medicine, 153:106517.

Kevin Zhang, Luka Chkhetiani, Francis McCann Ramirez, Yash Khare, Andrea Vanzo, Michael Liang, Sergio Ramirez Martin, Gabriel Oexle, Ruben Bousbib, Taufiquzzaman Peyash, Michael Nguyen, Dillon Pulliam, and Domenic Donato. 2024. Conformer-1: Robust asr via large-scale semisupervised bootstrapping. Preprint, arXiv:2404.07341.

Qiuming Zhao, Guangzhi Sun, and Chao Zhang. 2025. Low-rank and sparse model merging for multilingual speech recognition and translation. Preprint, arXiv:2502.17380.

Han Zhu, Dongji Gao, Gaofeng Cheng, Daniel Povey, Pengyuan Zhang, and Yonghong Yan. 2023. Alternative pseudo-labeling for semi-supervised automatic speech recognition. IEEE/ACM Trans. Audio, Speech and Lang. Proc., 31:3320–3330.

## A Caractéristique du modèle

Le tableau 6 résume les principales caractéristiques des modèles de Whisper utilisés dans nos expériences. Les nombres de paramètres sont des valeurs approximatives rapportées par la version officielle.

p13-01.png

Tableau 6 : Modèles Whisper utilisés dans nos expériences. Tous les modèles partagent la même architecture transformeur encodeur–décodeur mais diffèrent par leur échelle. Les nombres de paramètres sont rapportés en millions. Encoder et Decoder sont le nombre de couches transformeur dans l'encodeur et le décodeur, respectivement.

## B Données, artefacts et licences

## Statistiques des ensembles de données

Le tableau 7 résume le nombre d'échantillons pour chaque langue à travers les divisions d'entraînement, de développement et de test.

Licences et conditions d'utilisation. Tous les ensembles de données et les modèles pré-entraînés utilisés dans ce travail sont accessibles au public à des fins de recherche sous des licences ouvertes. Nous utilisons le corpus AFRISPEECH-200 (Olatunji et al., 2023), qui est distribué sous une licence Creative Commons Attribution NonCommercial ShareAlike v4.0 (CC BY-NC-SA 4.0). Les modèles Whisper (Radford et al., 2023) sont publiés par OpenAI sous la licence MIT. Notre utilisation de ces ressources respecte pleinement leurs conditions énoncées et leur usage prévu pour la recherche académique non commerciale. Aucun moissonnage de données supplémentaire ni collecte de données privées n'a été effectué. Tous les artefacts associés à ce travail, y compris le code source, les vecteurs de correction entraînés, les points de contrôle des modèles ajustés finement et la documentation, seront publiés sous la licence CC BY-NC-SA 4.0 après acceptation.

Usage prévu et compatibilité. Tous les artefacts sont utilisés dans le cadre de leur objectif de recherche initial, à savoir la reconnaissance vocale et les études d'adaptation de domaine. Nous ne déployons ni ne perfectionnons aucun modèle pour des applications commerciales, de surveillance ou d'identification. Les modèles et résultats dérivés sont destinés uniquement à l'analyse académique et au benchmarking. Tous les artefacts dérivés que nous publierons incluront une documentation claire de l'utilisation prévue et des conditions de licence pour empêcher toute utilisation abusive en dehors des contextes de recherche.

p14-01.png

Tableau 7 : Nombre d'échantillons par division pour chaque accent que nous avons utilisés pour notre expérience.

Anonymisation et protection de la vie privée. Le jeu de données AFRISPEECH-200 contient des enregistrements de parole anonymisés collectés avec le consentement des participants. Aucune information personnellement identifiable (PII) ou métadonnée qui pourrait révéler l'identité du locuteur n'est utilisée ou diffusée. Nous avons effectué une vérification manuelle ponctuelle et confirmé qu'aucun fichier audio ni transcriptions ne contiennent d'informations sensibles, offensantes ou privées. Tous les modèles ont été entraînés et évalués localement sur des données anonymisées, sans connexion à des données d'utilisateurs externes ou des APIs.

## C Utilisation d’assistants IA

Ce manuscrit a été affiné avec l'aide de grands modèles de langage, qui ont été utilisés pour améliorer la clarté, la grammaire et la lisibilité du texte. Tout le développement conceptuel, la conception expérimentale, l'analyse des données et l'interprétation ont été réalisés entièrement par les auteurs. Les assistants d'IA n'ont pas été impliqués dans la génération d'idées de recherche ou la rédaction de contenu scientifique original.

## D Familles linguistiques des dix accents

Bien que les dix accents utilisés dans nos expériences proviennent de régions africaines, ils appartiennent à des familles linguistiques distinctes et souvent non apparentées, chacune ayant des caractéristiques phonologiques et prosodiques différentes. Le tableau 9 énumère chaque accent avec sa famille linguistique et sa sous-famille/branche. Ces groupes diffèrent considérablement dans leurs systèmes tonaux, leurs structures de syllabes, leurs inventaires de consonnes et leur morphologie. Par conséquent, bien que les accents soient géographiquement africains, ils ne sont pas linguistiquement homogènes, et l'adaptation entre ces familles reste très non triviale.

## E Mise en œuvre de K-Means

Pour la procédure de clustering de locuteurs utilisée dans la variante Pseudo2Real-SC, nous employons l'algorithme standard K-means de la bibliothèque scikit-learn (Pedregosa et al., 2011) avec une configuration par défaut. La méthode d'initialisation est définie sur k-means++ pour améliorer la vitesse et la stabilité de la convergence. Le nombre maximal d'itérations par exécution est fixé à 300, et la tolérance de convergence est définie à 10<sup>−4</sup>. L'algorithme standard de Lloyd est utilisé comme méthode de regroupement.

## F Détails de la mise en œuvre des références

Correction d'erreur (EC). Nous réglons finement un modèle T5-base pour effectuer une correction post-hoc des hypothèses ASR. Pour préserver le cadre d'adaptation de domaine non supervisée (UDA), dans lequel aucune étiquette de vérité terrain du domaine cible n'est disponible, toute la supervision de T5 est tirée exclusivement du domaine source. Concrètement, nous construisons des paires d'entraînement (hypothèse, vérité terrain) en exécutant le modèle enseignant Whisper sur la parole du domaine source (les cinq accents sources de chaque division croisée) et en associant les hypothèses résultantes aux transcriptions humaines correspondantes. Le modèle T5 est ainsi entraîné à mapper des hypothèses bruyantes, produites par l'enseignant, vers leurs transcriptions de référence ; dans la mesure où l'enseignant fait des erreurs similaires sur la parole source et cible, le mappage appris se transfère au nettoyage des pseudo-étiquettes du domaine cible lors de l'inférence. Les séquences d'entrée et de cible sont tronquées ou remplies jusqu'à 256 tokens. Nous utilisons une taille de lot par périphérique de 4 avec une accumulation de gradient en 4 étapes (taille de lot effective 16), un taux d'apprentissage de 3 × 10<sup>−4</sup> et 500 étapes d'échauffement. Le modèle est entraîné jusqu'à 20 000 étapes d'optimisation avec une évaluation toutes les 1 000 étapes en utilisant la perte d'entropie croisée sur les tokens cibles, et le point de contrôle avec la plus faible perte de validation est sélectionné.

À l'inférence, le modèle T5 entraîné est appliqué aux pseudo-étiquettes générées par l'enseignant sur la parole du domaine cible, produisant un ensemble de pseudo-étiquettes corrigées. L'étudiant Whisper est ensuite ajusté finement sur les données du domaine cible corrigées (parole cible, pseudo-étiquette corrigée par T5), suivant la même recette que θ<sub>t</sub><sup>pseudo</sup> mais avec les pseudo-étiquettes brutes remplacées par leurs homologues corrigées par T5. EC isole donc l'effet du nettoyage des pseudo-étiquettes au niveau du texte, et puisque T5 est entraîné uniquement sur la supervision du domaine source et appliqué aux pseudo-étiquettes du domaine cible sans accès à aucune vérité terrain cible, cette référence reste dans le cadre de l'UDA.

p15-patch01.png

Tableau 8 : Exemples montrant comment Pseudo2Real corrige les erreurs systématiques de pseudo-étiquetage, y compris la confusion induite par les accents (Exemple 1) et les tokens hallucinés (Exemple 2). Rouge = erreur ; vert = token correct.

p15-01.png

Tableau 9 : Famille de langues et sous-famille/branche pour chacun des dix accents utilisés dans nos expériences. Les dix accents couvrent trois grandes familles de langues (Niger–Congo, Afro-Asiatique, Indo-Européenne) et de nombreuses sous-familles, soulignant que l'évaluation n'est pas linguistiquement homogène malgré l'origine géographique partagée.

Moyenne mobile exponentielle (EMA). EMA est appliqué en plus de la référence θ<sub>t</sub><sup>pseudo</sup>, qui effectue un réglage fin de l'étudiant Whisper sur des pseudo-étiquettes du domaine cible. Soit θ<sup>(k)</sup> les paramètres de l'étudiant à l'étape d'entraînement k et θ̂<sup>(k)</sup> les paramètres EMA, initialisés comme θ̂<sup>(0)</sup> = θ<sup>(0)</sup>. Après chaque mise à jour de l'optimiseur, les poids EMA sont mis à jour

p15-02.png

avec un facteur de décroissance β = 0,999, ce qui a donné la meilleure performance moyenne de validation parmi les valeurs que nous avons essayées. Les paramètres EMA sont maintenus séparément des poids d'entraînement et ne participent pas au calcul du gradient. Pendant l'évaluation et la sauvegarde des points de contrôle, les poids d'entraînement sont temporairement échangés avec les poids EMA et restaurés immédiatement après pour continuer l'optimisation. Tous les autres détails d'entraînement sont identiques à la référence θ<sub>t</sub><sup>pseudo</sup> ; en particulier, aucune étiquette de vérité terrain du domaine cible n'est utilisée, préservant le cadre UDA.

## G Étude de cas supplémentaire

Pour illustrer davantage comment Pseudo2Real atténue les erreurs systématiques de pseudo-étiquette, nous fournissons d'autres exemples qualitatifs dans le tableau 8. Ces cas mettent en évidence deux types d'erreurs courantes dans les pseudo-étiquettes générées par l'enseignant et montrent comment Pseudo2Real les résout efficacement.

L'exemple 1 illustre une confusion lexicale induite par l'accent. Ici, le modèle enseignant confond "said" avec "side" en raison d'une forte variation d'accent dans les données d'entraînement, produisant des pseudo-étiquettes sémantiquement incohérentes. Cette erreur se propage au modèle étudiant, qui reproduit le "side" erroné dans l'exemple de test, conduisant à une transcription incorrecte. Pseudo2Real corrige avec succès cette erreur induite par l'accent en restaurant le token "said" prévu, alignant la transcription avec la vérité terrain.

L'exemple 2 montre que le modèle enseignant introduit un token parasite ("full stop") qui n'existe pas dans la transcription de vérité terrain. De tels tokens hallucinés découlent souvent d'un comportement de modélisation du langage trop confiant et peuvent se propager dans le modèle étudiant entraîné sur ces pseudo-étiquettes. Lorsque le même type d'erreur apparaît dans l'exemple de test, le modèle étudiant reproduit ce schéma, ajoutant à nouveau un faux «full stop» à la fin.

En revanche, Pseudo2Real supprime complètement le motif halluciné "full stop", démontrant que la séquence de tokens erronée n'apparaît plus dans la sortie. De plus, il restaure le contenu lexical correct ("May Day") qui s'aligne avec la transcription de vérité terrain. Cela indique que la correction de l'espace de paramètres dans Pseudo2Real ne supprime pas seulement les hallucinations héritées, mais renforce également l'alignement acoustique-texte significatif, conduisant à des transcriptions plus fidèles et sémantiquement précises que l'ajustement fin direct par pseudo-étiquetage.
