> Machine translation (fr) of "SabiYarn: Advancing Low Resource Languages with Multitask NLP Pretraining" by Jeffrey Otoibhi, Oduguwa Damilola, Okpare David, https://aclanthology.org/2025.africanlp-1.14/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## SabiYarn : Faire progresser les langues peu dotées grâce au pré-entraînement multitâche en TAL

Jeffrey Otoibhi, Oduguwa Damilola, Okpare David

**Affiliations**  
Jeffrey Otoibhi  
  
Oduguwa Damilola  
University of Lagos  
  
Okpare David  


## Résumé

Les progrès rapides des grands modèles de langage (LLM) ont révolutionné le traitement du langage naturel, mais un défi important persiste: la sous-représentation des langues à faibles ressources. Cet article présente SABIYARN, un nouveau modèle de langage de type décodeur uniquement avec 125M de paramètres, spécifiquement conçu pour combler cette lacune pour les langues nigérianes. Notre recherche démontre qu'un modèle de langage relativement petit peut atteindre des performances remarquables dans plusieurs langues, même dans un contexte à ressources limitées, lorsqu'il est entraîné sur des jeux de données spécifiques à la tâche soigneusement sélectionnés. Nous introduisons un cadre d'apprentissage multitâche conçu pour l'efficacité computationnelle, exploitant des techniques telles que le groupement de séquences pour maximiser le débit de tokens par lot. Cela permet à SABIYARN de tirer le meilleur parti d'un budget de calcul limité tout en obtenant de solides performances sur plusieurs tâches NLP.

Cet article ne met pas seulement en évidence l'efficacité de notre approche, mais remet également en question l'idée selon laquelle seuls les modèles massifs peuvent atteindre de hautes performances dans divers contextes linguistiques, surpassant des modèles dont la taille des paramètres est plus de 100 fois supérieure sur des tâches spécifiques telles que la traduction (dans les deux sens), la reconnaissance d'entités nommées, la diacritisation du texte et l'analyse des sentiments dans les langues à faibles ressources sur lesquelles il a été entraîné. SabiYarn-125M représente une étape importante vers la démocratisation des technologies de TALN pour les langues à faibles ressources, offrant un modèle pour le développement de modèles efficaces et performants adaptés à des régions linguistiques spécifiques. Notre travail ouvre la voie à des systèmes d'IA plus inclusifs et culturellement sensibles, transformant potentiellement la manière dont les technologies linguistiques sont développées et déployées dans des zones linguistiquement diverses comme le Nigeria et au-delà.

## 1 Introduction

Le domaine du traitement automatique du langage naturel (TALN) a connu des avancées remarquables ces dernières années, portées par le développement de grands modèles de langage pré-entraînés. Ces modèles puissants ont démontré des capacités impressionnantes pour traiter une variété de tâches liées au langage, allant de la génération de texte à la compréhension du langage, et des capacités de raisonnement émergentes à mesure qu'ils évoluent vers des tailles de modèle de plus en plus importantes (Wei et al., 2022). Malgré les progrès remarquables en TALN, la performance des grands modèles de langage (LLM) dans les langues africaines reste sous-optimale. Des études récentes, telles que l'analyse par (Ojo et al., 2023), soulignent l'écart de performance significatif entre les langues africaines et les langues bien dotées en ressources telles que l'anglais dans les grands modèles de langage de pointe, y compris LLaMa 2 (Touvron et al., 2023), et GPT-4 (Achiam et al., 2023). Leurs résultats révèlent que si GPT-4 obtient des résultats moyens ou impressionnants sur les tâches de classification, il performe mal sur les tâches génératives comme la traduction automatique, tandis que LLaMa 2 a enregistré la pire performance en raison de son pré-entraînement centré sur l'anglais et de ses capacités multilingues limitées. Ces résultats soulignent la nécessité urgente de remédier à la sous-représentation des langues africaines dans les LLM, garantissant qu'elles ne soient pas laissées pour compte alors que ces technologies continuent d'évoluer.

Pour combler cette lacune, nous présentons SABIYARN-125M, un modèle de langage fondamental (pré-entraîné) de type décodeur seul, spécialement conçu pour prendre en charge les principales langues parlées au Nigeria. Notre modèle relève deux défis majeurs dans le développement de solutions de TAL pour les langues nigérianes : les ressources informatiques limitées et la rareté des sources de données de haute qualité. En utilisant un jeu de données d'entraînement diversifié et une approche d'apprentissage multitâche, ce modèle vise à fournir une technologie linguistique polyvalente et inclusive qui peut autonomiser les communautés nigérianes et contribuer au paysage mondial du TAL. Notre modèle est pré-entraîné sur un ensemble de données diversifié couvrant neuf langues nigérianes: Yoruba, Igbo, Hausa, Pidgin English, Fulani, Fulah, Fulfulde, Uhrobo et Efik. Les modèles précédents se sont principalement concentrés sur les quatre principales langues nigérianes, le yoruba, l'igbo, le pidgin et le haoussa. Notre travail s'appuie sur cette base en étendant la couverture linguistique au-delà des quatre principales langues nigérianes, pour inclure plusieurs langues sous-représentées, augmentant ainsi la diversité linguistique et permettant à notre modèle SABIYARN d'effectuer diverses tâches de TAL tout en préservant les nuances culturelles et linguistiques.

Nous adoptons un mélange de stratégies d'entraînement, comprenant une technique appelée Sequence Packing (Krell et al., 2022)) pour le traitement efficace des séquences afin d'accélérer le pré-entraînement et de minimiser le calcul d'attention gaspillé, des invites de conditionnement de tâche inspirées de (Raffel et al., 2020), un objectif d'apprentissage multitâche (Zhang et Yang, 2021) et une stratégie de calcul de perte personnalisée qui tire parti du Sequence Packing, garantissant que le modèle apprend précisément à partir des informations pertinentes pour la tâche. Cette approche hybride nous permet de maximiser le potentiel de chaque paramètre compte tenu des ressources limitées, obtenant des résultats impressionnants sur une gamme de tâches de traitement automatique du langage naturel, y compris la reconnaissance d'entités nommées, la classification de sujets, la traduction, la diacritisation et l'analyse des sentiments, même dans des configurations zero-shot.

Dans les sections suivantes, nous détaillons notre méthodologie, présentons nos résultats et discutons des implications de nos conclusions pour l'avenir du TALN au Nigeria et potentiellement dans d'autres régions linguistiquement diverses. Notre travail contribue à la démocratisation des technologies de TALN mais ouvre également la voie à des solutions d'IA plus inclusives qui respectent et préservent la diversité linguistique.

## 2 Travaux connexes

L'avancée rapide des grands modèles de langage (LLMs) a révolutionné le traitement automatique des langues (TAL), avec des modèles comme GPT (Radford and Narasimhan, 2018) qui démontrent la puissance du passage à l'échelle des architectures à décodeur seul. Ces modèles, pré-entraînés avec des instructions multi-tâches, ont atteint des performances de niveau humain dans des contextes zero-shot et few-shot (Brown et al., 2020), établissant une nouvelle norme pour le TAL. Cependant, une limite critique persiste: la sous-représentation des langues à faibles ressources, en particulier les langues africaines, dans ces avancées. Cette lacune a motivé la recherche sur le développement de modèles spécialisés qui répondent aux défis uniques des contextes linguistiques à faibles ressources.

Les premiers efforts pour combler cette lacune, tels que AFRIBERTA (Ogueji et al., 2021), ont marqué une avancée significative. AfriBERTa, un modèle de type encodeur uniquement de 126M paramètres, a été pré-entraîné sur 11 langues africaines et a surpassé des modèles multilingues plus grands comme XLM-R (Conneau et al., 2020) et MBert (Devlin et al., 2019) sur des benchmarks de langues africaines. Ce succès a mis en lumière le potentiel des modèles plus petits et de haute qualité adaptés aux langues peu dotées en ressources, remettant en question l'hypothèse selon laquelle les modèles plus grands sont toujours supérieurs. Cependant, l'architecture uniquement encodeur d'AfriBERTa a limité son applicabilité aux tâches génératives, laissant un vide pour les modèles basés sur un décodeur qui pourraient mieux gérer des tâches comme la génération de texte et la diacritisation.

D'autres avancées réalisées par (Hedderich et al., 2020) et (Alabi et al., 2022) ont exploré les techniques d'ajustement fin et d'adaptation pour les langues africaines. Alors que (Hedderich et al., 2020) se concentrait sur l'adaptation monolingue, (Alabi et al., 2022) a introduit l'ajustement fin d'adaptation multilingue (MAFT), qui a étendu l'adaptation à plusieurs langues. Leur travail a abouti à Afro-XLM-R, un modèle qui a surpassé AfriBERTa en exploitant des techniques telles que la suppression des tokens de langues non africaines. Malgré ces améliorations, ces modèles sont restés basés sur des encodeurs et reposaient sur un pré-entraînement multilingue à grande échelle, ce qui dilue souvent la représentation des langues peu dotées. Les récentes réussites des Large Language Models (LLMs) ont mis en évidence la supériorité des architectures basées uniquement sur le décodeur dans diverses tâches de TALN, nécessitant une réévaluation des approches de modélisation des langues nigérianes. Des efforts tels que (Buzaaba* et al., 2024) et (Mwongela et al., 2024) ont exploré les architectures de décodeur uniquement pour les langues africaines à faibles ressources. Cependant, ces modèles ont été affinés ou adaptés à partir de modèles de base pré-entraînés. Notre approche envisage le pré-entraînement du modèle entièrement à partir de zéro.

Nous soutenons que les modèles de type décodeur uniquement offrent des avantages uniques, tels que l'apprentissage multi-tâches et les capacités émergentes qui apparaissent avec la mise à l'échelle, (Wei et al., 2022). Ces capacités se reflètent dans notre modèle, SABIYARN, qui excelle dans des tâches pour lesquelles il n'a pas nécessairement été pré-entraîné, comme la traduction inter-langues entre les langues nigérianes. Cela souligne le potentiel des architectures de type décodeur uniquement pour mieux capturer les subtilités linguistiques et l'utilité pratique de ces langues. La tendance à augmenter la taille des paramètres des LLMs a dominé la recherche en TALN, les modèles plus grands démontrant des capacités de raisonnement et de zéro-shot améliorées. Cependant, (Hoffmann et al., 2022) a révélé que de nombreux modèles sont sous-entraînés par rapport à leurs budgets de calcul, soulignant la nécessité de stratégies d'entraînement efficaces. Cette découverte est particulièrement pertinente pour les langues peu dotées en ressources, où la rareté des données et les contraintes computationnelles rendent les entraînements à grande échelle impraticables. Des travaux récents ont également montré que des modèles plus petits, lorsqu'ils sont entraînés sur des ensembles de données soigneusement organisés, peuvent atteindre des performances compétitives (Abdin et al., 2024), remettant en question la nécessité de modèles massifs pour des contextes à faibles ressources. Des efforts notables de collecte de données comme WURA (Oladipo et al., 2023), un ensemble de données de haute qualité et publiquement disponible pour les langues africaines, qui s'appuie sur mC4 et représente 19GB de textes africains sur diverses tâches, visent à résoudre le problème de données africaines de haute qualité.

Malgré ces avancées, les langues nigérianes restent sévèrement sous-représentées dans la recherche en TALN. Les modèles existants échouent souvent à capturer les nuances linguistiques et culturelles de ces langues, limitant leur applicabilité pratique. Cette lacune souligne la nécessité d'une approche ciblée et économe en ressources qui donne la priorité à la conservation de données de haute qualité et à l'utilisation efficace des paramètres. Notre travail, SABIYARN, répond à ce besoin en introduisant un modèle de décodeur de 125M de paramètres spécifiquement entraîné pour les langues nigérianes. En s'appuyant sur un cadre d'apprentissage multi-tâches (Zhang et Yang, 2021) et en respectant les lois d'échelle de Chinchilla, SABIYARN démontre que des modèles plus petits, mais méticuleusement entraînés, peuvent atteindre des performances remarquables dans des contextes peu dotés, offrant une alternative viable à la tendance actuelle qui consiste à augmenter l'échelle de façon massive et indiscriminée.

## 3 Méthodologie

Cette section détaille le développement de SABIYARN-125M, y compris la compilation des ensembles de données, le traitement, l'architecture du modèle et l'entraînement.

## 3.1 Curation et nettoyage des ensembles de données

La préparation de nos ensembles de données impliquait un processus méticuleux de collation, de déduplication, d’étiquetage spécifique aux tâches et de tokenisation. Cette section décrit notre méthodologie pour s'assurer que les ensembles de données ont été structurés de manière optimale pour notre approche d'apprentissage multitâche.

Le jeu de données d'entraînement pour SabiYarn a été constitué grâce à un effort complet qui a impliqué l'agrégation manuelle de jeux de données pertinents provenant de sources telles que Hugging face et le site d'actualités BBC Africa. Le jeu de données résultant comprenait environ 114,7 millions d'échantillons, représentant 10,1 milliards de tokens (voir le tableau 7 et le tableau 8 pour la distribution des données), englobant une gamme diversifiée de données textuelles dans diverses langues nigérianes, y compris la bible, des articles de presse, des publications sur les médias sociaux, des œuvres littéraires et des ressources éducatives pour différentes tâches de TAL. Ces tâches incluent : la génération de texte, la traduction, la classification de sentiment et de sujet, le résumé de texte, la génération de titres, la diacritisation de texte, le nettoyage de texte, le suivi d'instructions et le raisonnement.

Les ensembles de données de diacritisation et de nettoyage du texte ont été générés en introduisant du bruit aléatoire dans une partie des données déjà rassemblées. Pour chaque caractère dans les données originales, il y avait une probabilité de 15% d'appliquer une modification aléatoire. Cette modification consistait soit à insérer un caractère aléatoire, soit à supprimer le caractère original.

Pour assurer la qualité et la pertinence des ensembles de données, un processus rigoureux de nettoyage et de filtrage a été appliqué à tous les ensembles de données recueillis. Cela impliquait les techniques suivantes :

Examen manuel: Les doublons, les échantillons indésirables et les caractères illisibles ont été identifiés et supprimés manuellement.

Normalisation : les formats de texte ont été standardisés pour la cohérence, y compris la conversion des caractères Unicode en leurs équivalents linguistiques.

Amélioration de la qualité : Les problèmes d'intégrité des données ont été résolus. Cela a inclus la suppression des données présentant des biais sociaux, de genre et sexuels (identifiés lors de la sélection manuelle), le filtrage des caractères nonsensiques répétés à l'aide d'expressions régulières, et l'exclusion des échantillons de mauvaise qualité. Toutes les longueurs de phrases et les traductions d'un seul mot ont été prises en compte, tandis que les chaînes vides ont été écartées. Il s'agissait d'une étape chronophage mais cruciale.

Le jeu de données résultant est un corpus riche et diversifié qui capture les nuances linguistiques et intègre des contextes culturels spécifiques aux neuf (9) langues nigérianes cibles, y compris l'anglais. Cependant, l'ensemble complet des données n'a pas encore été rendu public.

## 3.2 Attribution des tâches au jeu de données

Pour chaque ensemble de données décrit dans la section précédente, nous avons entrepris un processus d’examen manuel afin de déterminer s’il convient à des tâches spécifiques de TALN. Cette étape critique a permis de s'assurer que chaque ensemble de données était convenablement associé à des tâches telles que la traduction, la classification de sentiments, la reconnaissance d'entités nommées, la classification de sujets, le suivi d'instructions, etc.

## 3.2.1 Étiquetage spécifique à la tâche

Après avoir établi la pertinence de chaque ensemble de données pour la tâche, nous avons mis en œuvre un système d'étiquetage unique. Ce système implique l'utilisation de paires d'étiquettes spécifiques à la tâche, conçues pour délimiter clairement les segments d'entrée et de sortie de chaque échantillon de données. Le processus d'étiquetage suit cette structure:

Une balise de début unique est préfixée au segment de texte d'entrée.

Une balise de fin correspondante est ajoutée après le texte d'entrée, suivie du texte de sortie.

Par exemple, dans une tâche de classification de sentiment :

<classify>I love rice!<sentiment> positive

Ici, <classify> et <sentiment> sont les balises spécifiques à la tâche, "I love rice!" est le texte d'entrée, et "positive" est le texte de sortie. D'autres tags peuvent être vus dans le tableau 9

## 3.2.2 Justification de l'étiquetage

Cette approche d'étiquetage remplit plusieurs objectifs cruciaux.

1. Identification de la tâche : Elle permet au modèle d'identifier la tâche spécifique de traitement automatique du langage naturel associée à chaque entrée pendant l'entraînement et l'inférence.

2. Délimitation Entrée-Sortie : Elle sépare clairement le texte d'entrée de la sortie attendue, facilitant un apprentissage plus efficace de la relation entrée-sortie grâce à un calcul de perte ciblé.

3. Apprentissage multi-tâches : En utilisant un étiquetage cohérent pour différentes tâches, nous permettons au modèle d'apprendre plusieurs tâches au sein d'un cadre unifié.

## 3.3 Tokenisation

SabiYarn-125M utilise le tokeniseur Bloom, un tokeniseur BPE pré-entraîné sur un jeu de données soigneusement sélectionné pour gérer efficacement les nuances linguistiques et la diacritique de 9 langues nigérianes. Inspirés par les tailles de vocabulaire des tokenizers GPT-2 et Mistral v3, et en tenant compte de la diversité linguistique du corpus d'entraînement, nous avons établi une taille de vocabulaire de 52 050 tokens. Une taille de vocabulaire de 52k a été choisie pour parvenir à un compromis entre une couverture adéquate dans 9 langues et des limitations pratiques de calcul / mémoire. Cette décision est soutenue par les résultats de (Dagan et al., 2024), qui suggèrent que l'augmentation de la taille du vocabulaire, et par conséquent la diminution de la longueur de séquence, peut entraîner une diminution des performances en raison d'une efficacité réduite des FLOPS pendant l'entraînement. Des balises spécifiques à la tâche ont été incorporées comme tokens spéciaux lors de l'entraînement du tokenizer.

Le tokeniseur entraîné a ensuite été utilisé pour tokeniser les données d'entraînement nettoyées en un flux de séquences d'identifiants de tokens, qui ont été stockées dans un fichier binaire au format uint8. Au cours de ce processus, un ensemble de validation comprenant environ 6 millions de tokens a été généré par échantillonnage aléatoire et stocké dans un fichier binaire séparé.

## 3.4 Architecture du modèle

SabiYarn-125M est un modèle de langage de 125 millions de paramètres basé sur l'architecture Generative Pre-trained Transformer J (GPT-J). Afin d'améliorer la généralisation, en particulier dans les contextes peu dotés, nous étendons les vecteurs de sortie du module d'attention avec des informations supplémentaires via un réseau de feedforward dans chaque bloc de transformeur suivant la conception utilisée dans GPT-J (voir comparaison dans la Fig 1). Cependant, nous avons employé une couche de plongement positionnel entraînable contrairement à la couche de plongement rotatif vue dans l'architecture de GPT-J. Ce choix était motivé par l'hypothèse que les plongements entraînables pourraient offrir une plus grande flexibilité dans l'apprentissage des relations positionnelles dans un espace de paramètres plus petit, ce qui pourrait conduire à une convergence plus rapide et à une amélioration des performances par rapport aux plongements rotatifs fixes à cette échelle. Nous pensons que cette conception permet au modèle de gérer un large éventail de tâches NLP avec des données limitées. Voir le tableau 1 pour des détails spécifiques.

Le modèle comporte 12 couches, 12 têtes d'attention, une taille de plongement de 768 et une longueur de contexte de 1024, et utilise des plongements positionnels appris, optimisant sa capacité d'apprentissage. Ces spécifications correspondent au modèle GPT-2 medium.

p05-01.png

Tableau 1: Spécifications du modèle SabiYarn

p05-02.png

Figure 1 : Architecture de GPT-J

## 3.5 Pré-entraînement

SabiYarn-125M a été pré-entraîné en utilisant un modèle de langage causal avec un objectif multitâche sur un corpus nigérian diversifié et multilingue. Cet entraînement conjoint enrichit les représentations linguistiques partagées, améliorant la prédiction du mot suivant et la généralisation à travers les tâches et les langues. En augmentant la taille et la diversité des données d'entraînement effectives (essentielles pour les langues sous-représentées), le modèle développe des représentations de tokens plus robustes, améliorant la compréhension et la prédiction des langues. Ce cadre multitâche produit des représentations transférables et efficaces pour diverses applications de TAL, améliorant ainsi les performances et la polyvalence. Le tableau 8 présente la distribution des tokens par langue et par tâche.

Pendant le pré-entraînement du modèle, nous avons mis en œuvre une stratégie de masquage exhaustive pour empêcher les fuites d'informations et garantir un apprentissage robuste. Notre approche consistait en deux composants clés :

1. Masquage de niveau token dépendant de la tâche : Pendant l'entraînement, lors du traitement des séquences de tokens emballés, un masque personnalisé est appliqué pour la prédiction du token suivant. Si une séquence comprend des étiquettes spécifiques à la tâche (par exemple, pour la traduction ou NER, détaillées dans le tableau 9), tous les tokens entre ces étiquettes appariées (représentant l'entrée typique) sont masqués lors du calcul de la perte d'entropie croisée sur la séquence cible décalée. Cette stratégie entraîne le modèle à prédire non seulement les tokens suivants en général, mais aussi à générer la séquence de sortie correcte conditionnée par la présence d'une tâche en aval et de son entrée correspondante. Ce mécanisme de masquage est illustré à la figure 2).

2. Empaquetage de séquences : Nous avons isolé les calculs d'attention pour empêcher les fuites d'informations entre différents échantillons de données dans un lot, garantissant que le traitement de chaque échantillon restait indépendant.

Comme le montre la figure 2, cette approche de double masquage a créé un environnement d'apprentissage plus difficile qui encourage le modèle à développer une véritable compréhension des régularités linguistiques plutôt que de s'appuyer sur des raccourcis ou la mémorisation. En utilisant cette technique, nous avons considérablement amélioré la capacité du modèle à apprendre des caractéristiques spécifiques à la tâche et à généraliser aux données non vues.

p05-03.png

Figure 2 : Masquage pendant le calcul des pertes

Le modèle a été entraîné sur un seul GPU de 24 Go, des séquences d'ID de token de longueur 1 024 (taille de bloc) ont été échantillonnées aléatoirement à partir du fichier binaire pour former des lots de taille 12. Une étape d'accumulation de gradient de 40 a été utilisée, résultant en une taille de lot de tokens effective de 406 000 tokens, en conjonction avec un planificateur de taux d'apprentissage cosinus avec un taux d'apprentissage maximal de 6 × 10<sup>−4</sup> et un taux d'apprentissage minimal de 6 × 10<sup>−5</sup>. L'entraînement a été réalisé avec la précision bfloat16 pour optimiser l'utilisation de la mémoire et accélérer l'entraînement sans compromettre la qualité.

## 4 Évaluation et résultats

## 4.1 Méthodologie d'évaluation

La performance de SabiYarn-125M a été évaluée sur un éventail de tâches de TALN pertinentes pour le paysage linguistique nigérian. Pour assurer une évaluation complète et reproductible, nous avons adopté les jeux de données de référence et les tâches utilisées par (Ojo et al., 2023), y compris la Traduction, la Classification de Nouvelles, la Reconnaissance d'Entités Nommées (NER), l'Analyse de Sentiment, la Diacritisation de Texte et le Nettoyage de Texte. Ces jeux de données, MASAKHANEWS (Adelani et al., 2023) pour la classification des nouvelles, AFRISENTI (Muhammad et al., 2023) pour l'analyse de sentiments, 6.0 × 10−5 et MASAKHANER (Adelani et al., 2021) pour la reconnaissance d'entités nommées, fournissent un cadre robuste pour évaluer les capacités du modèle à travers diverses langues africaines. En respectant ces benchmarks établis, nous facilitons une comparaison équitable et significative entre SabiYarn-125M et les modèles linguistiques existants de pointe.

## 4.2 Ajustement fin

En plus d'évaluer le modèle pré-entraîné de base, nous avons affiné SabiYarn-125M sur les ensembles d'entraînement des jeux de données de référence mentionnés ci-dessus. Ce processus a donné lieu à plusieurs modèles spécialisés, chacun conçu pour exceller dans des tâches spécifiques de TALN:

SabiYarn-finetune : Affiné sur les ensembles d'entraînement agrégés de tous les jeux de données de banc d'essai, englobant les quatre langues nigérianes (yoruba, igbo, haoussa et pidgin) et incluant des données de rétrotraduction.

SabiYarn-translate: Optimisé pour les tâches de traduction, affiné sur l'ensemble de données de traduction de référence et ses rétro-traductions correspondantes dans toutes les langues.

SabiYarn-topic: Optimisé pour la classification de sujets, affiné sur l'ensemble de données de classification de sujets multilingues combinés.

SabiYarn-sentiment : Optimisé pour l'analyse des sentiments, affiné sur l'ensemble de données de classification des sentiments agrégés dans toutes les langues.

SabiYarn-NER : optimisé pour la reconnaissance d'entités nommées, affiné sur l'ensemble de données NER combiné couvrant toutes les langues.

SabiYarn-diacritics-cleaner : Optimisé pour la diacritisation et le nettoyage de texte dans toutes les langues.

Il convient de noter que notre approche diverge de celle de M2M-100, qui a utilisé des processus de réglage fin distincts pour chaque langue et direction de traduction. Nous avons adopté une stratégie d'ajustement fin unifiée à travers les langues, une méthode employée dans divers modèles multilingues. Pour créer le jeu de données pour les tâches d'ajustement fin de diacritisation de texte et de nettoyage, nous avons utilisé des jeux de données préexistants et appliqué des transformations personnalisées. Pour la diacritisation, nous avons supprimé sélectivement les signes diacritiques avec une probabilité de 50 % – 100 %, créant des paires de texte original et de texte sans signes diacritiques. Pour le nettoyage du texte, nous avons introduit un bruit contrôlé dans le texte, simulant les erreurs et les incohérences courantes trouvées dans les données du monde réel. Les jeux de données résultants ont été divisés en ensembles d'entraînement, de validation et de test, avec respectivement 15 000, 1 000 et 5 000 échantillons pour chaque langue et tâche.

## 5 Résultats et discussion

Les sections suivantes fournissent une analyse détaillée de la performance de SabiYarn-125M à travers les tâches évaluées. Nous présentons des résultats comparatifs par rapport aux modèles existants et discutons des implications de nos résultats pour le traitement des langues à faibles ressources dans le contexte africain.

## 5.1 Performance spécifique à la tâche

Traduction: SabiYarn, malgré sa taille significativement plus petite (125M de paramètres), démontre des performances compétitives dans les tâches de traduction automatique, excellant particulièrement dans la traduction vers l'avant pour l'igbo et le pidgin et la traduction vers l'arrière pour le yoruba. Alors que des modèles plus grands comme le mT0-MT (13B) et le M2M-100 (418M) obtiennent des scores plus élevés dans plusieurs catégories, la performance de SabiYarn est remarquable compte tenu de son efficacité en termes de paramètres. La forte performance du modèle dans la traduction du pidgin nigérian (Pcm), surpassant de nombreux modèles plus grands, met en évidence son efficacité dans la gestion de ce contexte linguistique unique. Cependant, la fiabilité de l'évaluation est quelque peu limitée par le fait que l'ensemble de données de référence n'utilise qu'une seule traduction de référence par phrase source. Ceci est particulièrement limitant pour les langues nigérianes telles que le yoruba, où plusieurs traductions valides sont souvent possibles, sous-estimant potentiellement les véritables capacités des modèles. De plus, la tendance de SabiYarn à éviter la verbosité et ses difficultés occasionnelles de cohérence lors de la traduction présentent des domaines d'amélioration pour l'avenir, suggérant que l'affinement de la capacité du modèle à équilibrer la concision avec la compréhension contextuelle pourrait encore améliorer ses performances.

Analyse des sentiments: SabiYarn, avec seulement 125M de paramètres, démontre des performances impressionnantes dans l'analyse des sentiments dans les langues nigérianes, atteignant des précisions moyennes de 66,0% (SabiYarn-Sentiment) et 65,3% (SabiYarn-Finetune). Bien qu'AfroXLMR-Large (550M paramètres) soit en tête dans la plupart des catégories comme le montre le Tableau 4, SabiYarn surpasse de manière constante des modèles plus grands comme GPT4 et Llama2 (13B paramètres) à travers toutes les langues. Notamment, SabiYarn-Finetune dépasse AfroXLMR-Large en pidgin nigérian (Pcm), soulignant son efficacité dans les langues à ressources limitées. La performance constante du modèle dans diverses langues nigérianes (63,6 % à 66,8 %) met en avant sa robustesse et son efficacité pour traiter les tâches d'analyse de sentiment multilingue avec significativement moins de paramètres.

p07-01.png

Tableau 2 : Résultats de la diacritisation et du nettoyage du texte. Nous présentons le score BLEU de SabiYarn-diacritics-cleaner.

p07-02.png

Tableau 3 : Résultats de la traduction automatique : Comparaison du score ChrF de SABIYARN et des résultats obtenus par Jessica et al. (2023)

Classification des actualités : Dans la classification des actualités (Tableau 5), SabiYarn-Topic démontre une performance remarquable avec une moyenne de score F1 de 87. 03 %. Cela est particulièrement impressionnant lorsqu'on le compare à des modèles beaucoup plus grands comme mT0 (41,6 %) et GPT4 (55,45 %). SabiYarn surpasse même le modèle plus grand AfroXLMR-Large en pidgin nigérian (pcm) avec un score de 96,3%. Cela démontre la forte capacité de SabiYarn à comprendre et à catégoriser le contenu d'actualités en langues nigérianes, malgré sa petite taille.

Reconnaissance d’entités nommées : SabiYarn-Finetune obtient le score F1 le plus élevé de 93,4, surpassant tous les autres modèles, y compris le plus grand AfroXLMR-Large (550 M) et les LLM basés sur des invites comme GPT-4 et Llama2 (tableau 6). En revanche, des modèles plus grands comme mT0 et mT0-MT ne parviennent pas à bien performer dans cette tâche, obtenant un score de 0,0, tandis que GPT-4 et Llama2 obtiennent des résultats modestes de 55,6 et 17,8, respectivement. Cela peut souligner les limites des méthodes basées sur les invites pour les tâches de reconnaissance d'entités nommées par rapport aux modèles spécialisés et ajustés finement comme SabiYarn.

Diacritisation du texte : Les résultats de la diacritisation du texte, comme le montre le tableau 2, démontrent la forte performance du modèle dans cette tâche. Le modèle SabiYarn-diacritics-cleaner a obtenu un score BLEU parfait de 100,0 pour Yoruba et un score élevé de 93,7 pour Igbo. Ces résultats indiquent la capacité exceptionnelle du modèle à restaurer avec précision les marques diacritiques, en particulier dans le texte Yoruba, et sa forte performance en Igbo, suggérant son potentiel pour améliorer le traitement de texte dans ces langues.

Nettoyage du texte : Comme le montre le tableau 2, le modèle obtient le score BLEU le plus élevé de 77,83 pour le yoruba, ce qui indique de bonnes performances dans cette langue. Cependant, les performances varient considérablement d’une langue à l’autre, le haoussa obtenant le score le plus bas (54,67), probablement en raison de l’absence de signes diacritiques dans cette langue, ce qui suggère qu’il est possible d’améliorer la gestion de la diversité et de la complexité linguistiques.

## 6 Conclusion

Bien qu'entraîné à l'origine sur des langues nigérianes, SabiYarn-125M représente une avancée significative dans le domaine du traitement automatique des langues (TAL) pour les langues disposant de peu de données. En englobant un large éventail de langues et en offrant une suite complète de fonctionnalités de TALN, ce modèle établit une base solide pour la transformation potentielle de la technologie du langage non seulement au Nigeria, mais sur tout le continent africain, apportant ainsi une contribution substantielle à la communauté mondiale du TALN.

Le développement de SabiYarn-125M est porté par plusieurs objectifs clés :

1. Autonomisation des chercheurs : Ce modèle sert de base polyvalente pour la recherche et le développement futurs, facilitant la création de technologies langagières plus pertinentes sur le plan culturel et plus percutantes.

2. Prise en charge de la diversité linguistique : En soutenant plusieurs langues nigérianes, SabiYarn-125M relève les défis uniques posés par le paysage linguistique riche de l'Afrique.

p08-01.png

Tableau 4 : Résultats de l'analyse de sentiments : Comparaison du score d'exactitude de SABIYARN et des résultats obtenus par (Ojo et al., 2023)

p08-02.png

Tableau 5 : Résultats de classification des actualités Nous comparons le score F1 de SabiYarn avec celui des modèles SOTA actuels.

p08-03.png

Tableau 6 : Résultats de la reconnaissance d'entités nommées : Nous comparons le score F1 de SABIYARN avec les résultats obtenus par (Ojo et al., 2023).

3. Amélioration des capacités de TALN : La large gamme de fonctionnalités du modèle ouvre la voie à des applications avancées en traduction automatique, analyse des sentiments, reconnaissance d'entités nommées, et bien plus encore.

Pour l’avenir, SabiYarn-125M ouvre de nombreuses voies pour la recherche future :

Élargissement à d'autres langues : Les itérations futures pourraient incorporer plus de langues africaines, ce qui améliorerait encore la polyvalence et l'impact du modèle.

Adaptations spécifiques au domaine : Les chercheurs pourraient adapter les versions plus récentes du modèle à des domaines spécifiques tels que la santé, l'éducation ou les applications juridiques, en le personnalisant pour répondre aux défis spécifiques à chaque secteur.

Apprentissage par transfert interlingue : L'étude de la capacité du modèle à effectuer un ajustement fin interlingue entre des langues africaines apparentées pourrait fournir des informations précieuses pour le traitement des langues à ressources limitées.

En conclusion, SabiYarn-125M représente une étape importante pour combler le fossé dans la recherche et la technologie du TALN pour les langues sous-représentées. En présentant les capacités et les applications potentielles du modèle, nous espérons inspirer et encourager de nouvelles avancées dans ce domaine, contribuant ainsi à la préservation et à l'autonomisation du riche patrimoine linguistique de l'Afrique en cette ère numérique et à un écosystème mondial des technologies linguistiques plus inclusif et équitable.

## Limites

La portée de notre évaluation a été nécessairement limitée aux langues nigérianes susmentionnées en raison de deux contraintes critiques: la pénurie aiguë de jeux de données de haute qualité et diversifiés pour les langues africaines, et la disponibilité limitée de ressources informatiques substantielles. Ces limites soulignent non seulement les défis inhérents à la recherche sur les langues à faibles ressources, mais mettent également en évidence un problème systémique dans le domaine de l’intelligence artificielle en ce qui concerne les régions linguistiquement diverses. La rareté de jeux de données complets et le fossé en ressources de calcul représentent des obstacles majeurs à l'avancement des capacités de TAL à travers le continent africain. Cette situation appelle urgemment une approche multifacette : un investissement accru dans la collecte et la curation de données pour les langues africaines, une allocation renforcée des ressources informatiques pour la recherche dans ces domaines, et un effort concerté pour construire une capacité de recherche en IA locale. Il est essentiel de relever ces défis non seulement pour faire progresser les technologies de TALN dans la région, mais aussi pour s’assurer que les avantages de l’IA sont équitablement répartis entre les diverses communautés linguistiques. Les recherches futures doivent prioriser ces domaines afin de favoriser un paysage plus inclusif et représentatif dans le développement mondial du traitement automatique du langage naturel.

## Remerciements

Nous exprimons notre sincère gratitude à tous ceux qui ont contribué à cette recherche. Tout d'abord, nous remercions nos conseillers académiques pour leurs conseils et leurs retours d'expérience inestimables, ainsi que les experts des langues nigérianes/africaines pour leur expertise dans la curation et la validation des jeux de données de référence. Nous reconnaissons également la communauté open-source, en particulier les développeurs d'outils comme PyTorch et Accelerate, qui ont été essentiels à notre travail. De plus, nous sommes reconnaissants à nos collègues en traitement du langage naturel et en recherche sur les langues africaines d’avoir jeté les bases qui ont inspiré cette étude.

Enfin, nous exprimons notre profonde reconnaissance à nos familles, amis et proches pour leur soutien et leurs encouragements indéfectibles tout au long de ce parcours. Bien que de nombreuses personnes aient contribué à ce travail, les éventuelles erreurs ou omissions restent de notre responsabilité.

## Notes

1 https://huggingface.co/Davlan/afro-xlmr-large

2 urlhttps://paperswithcode.com/dataset/mc4

3 https://www.eleuther.ai/artifacts/gpt-j

## Références

Marah Abdin, Jyoti Aneja, Hany Awadalla, Ahmed Awadallah, Ammar Ahmad Awan, Nguyen Bach, Amit Bahree, Arash Bakhtiari, Jianmin Bao, Harkirat Behl, et al. 2024. Phi-3 technical report: A highly capable language model locally on your phone. arXiv preprint arXiv:2404.14219.

OpenAI Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, Red Avila, Igor Babuschkin, Suchir Balaji, Valerie Balcom, Paul Baltescu, Haim ing Bao, Mo Bavarian, Jeff Belgum, Irwan Bello, Jake Berdine, Gabriel Bernadett-Shapiro, Christopher Berner, Lenny Bogdonoff, Oleg Boiko, Made laine Boyd, Anna-Luisa Brakman, Greg Brockman, Tim Brooks, Miles Brundage, Kevin Button, Trevor Cai, Rosie Campbell, Andrew Cann, Brittany Carey, Chelsea Carlson, Rory Carmichael, Brooke Chan, Che Chang, Fotis Chantzis, Derek Chen, Sully Chen, Ruby Chen, Jason Chen, Mark Chen, Benjamin Chess, Chester Cho, Casey Chu, Hyung Won Chung, Dave Cummings, Jeremiah Currier, Yunxing Dai, Cory Decareaux, Thomas Degry, Noah Deutsch, Damien Deville, Arka Dhar, David Dohan, Steve Dowling, Sheila Dunning, Adrien Ecoffet, Atty Eleti, Tyna Eloundou, David Farhi, Liam Fedus, Niko Felix, Sim'on Posada Fishman, Juston Forte, Is abella Fulford, Leo Gao, Elie Georges, Christian Gibson, Vik Goel, Tarun Gogineni, Gabriel Goh, Raphael Gontijo-Lopes, Jonathan Gordon, Morgan Grafstein, Scott Gray, Ryan Greene, Joshua Gross, Shixiang Shane Gu, Yufei Guo, Chris Hallacy, Jesse Han, Jeff Harris, Yuchen He, Mike Heaton, Jo hannes Heidecke, Chris Hesse, Alan Hickey, Wade Hickey, Peter Hoeschele, Brandon Houghton, Kenny Hsu, Shengli Hu, Xin Hu, Joost Huizinga, Shantanu Jain, Shawn Jain, Joanne Jang, Angela Jiang, Roger Jiang, Haozhun Jin, Denny Jin, Shino Jomoto, Billie Jonn, Heewoo Jun, Tomer Kaftan, Lukasz Kaiser, Ali Kamali, Ingmar Kanitscheider, Nitish Shirish Keskar, Tabarak Khan, Logan Kilpatrick, Jong Wook Kim, Christina Kim, Yongjik Kim, Hendrik Kirchner, Jamie Ryan Kiros, Matthew Knight, Daniel Kokotajlo, Lukasz Kondraciuk, Andrew Kondrich, Aris Konstantinidis, Kyle Kosic, Gretchen Krueger, Vishal Kuo, Michael Lampe, Ikai Lan, Teddy Lee, Jan Leike, Jade Leung, Daniel Levy, Chak Li, Rachel Lim, Molly Lin, Stephanie Lin, Ma teusz Litwin, Theresa Lopez, Ryan Lowe, Patricia Lue, Anna Makanju, Kim Malfacini, Sam Manning, Todor Markov, Yaniv Markovski, Bianca Martin, Katie Mayer, Andrew Mayne, Bob McGrew, Scott Mayer McKinney, Christine McLeavey, Paul McMillan, Jake McNeil, David Medina, Aalok Mehta, Jacob Menick, Luke Metz, Andrey Mishchenko, Pamela Mishkin, Vinnie Monaco, Evan Morikawa, Daniel P. Mossing, Tong Mu, Mira Murati, Oleg Murk, David M'ely, Ashvin Nair, Reiichiro Nakano, Rajeev Nayak, Arvind Neelakantan, Richard Ngo, Hyeonwoo Noh, Ouyang Long, Cullen O'Keefe, Jakub W. Pachocki, Alex Paino, Joe Palermo, Ashley Pantuliano, Giambattista Parascandolo, Joel Parish, Emy Parparita, Alexandre Passos, Mikhail Pavlov, Andrew Peng, Adam Perelman, Filipe de Avila Belbute Peres, Michael Petrov, Henrique Pondé de Oliveira Pinto, Michael Pokorny, Michelle Pokrass, Vitchyr H. Pong, Tolly Powell, Alethea Power, Boris Power, Elizabeth Proehl, Raul Puri, Alec Radford, Jack W. Rae, Aditya Ramesh, Cameron Raymond, Francis Real, Kendra Rimbach, Carl Ross, Bob Rotsted, Henri Roussez, Nick Ryder, Mario D. Saltarelli, Ted Sanders, Shibani Santurkar, Girish Sastry, Heather Schmidt, David Schnurr, John Schulman, Daniel Selsam, Kyla Sheppard, Toki Sherbakov, Jessica Shieh, Sarah Shoker, Pranav Shyam, Szymon Sidor, Eric Sigler, Maddie Simens, Jordan Sitkin, Katarina Slama, Ian Sohl, Benjamin Sokolowsky, Yang Song, Natalie Staudacher, Felipe Petroski Such, Natalie Summers, Ilya Sutskever, Jie Tang, Nikolas A. Tezak, Madeleine Thompson, Phil Tillet, Amin Tootoonchian, Elizabeth Tseng, Preston Tuggle, Nick Turley, Jerry Tworek, Juan Felipe Cer'on Uribe, Andrea Vallone, Arun Vijayvergiya, Chelsea Voss, Carroll L. Wainwright, Justin Jay Wang, Alvin Wang, Ben Wang, Jonathan Ward, Jason Wei, CJ Weinmann, Akila Welihinda, Peter Welinder, Jiayi Weng, Lilian Weng, Matt Wiethoff, Dave Willner, Clemens Winter, Samuel Wolrich, Hannah Wong, Lauren Workman, Sherwin Wu, Jeff Wu, Michael Wu, Kai Xiao, Tao Xu, Sarah Yoo, Kevin Yu, Qim ing Yuan, Wojciech Zaremba, Rowan Zellers, Chong Zhang, Marvin Zhang, Shengjia Zhao, Tianhao Zheng, Juntang Zhuang, William Zhuk, and Barret Zoph. 2023. Gpt-4 technical report.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021. Masakhaner: Named entity recognition for african languages. Preprint, arXiv:2103.11811.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, sana al azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Tshinu Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. Masakhanews: News topic classification for african languages. Preprint, arXiv:2304.09972.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, et al. 2020. Language models are few-shot learners. Advances in neural information processing systems, 33:1877–1901.

Happy Buzaaba*, Alexander Wettig*, David Ifeoluwa Adelani, and Christiane Fellbaum. 2024. Model card for afrollama. https://huggingface.co/Masakhane/afro-llama. Accessed: 2025-03-06.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. Preprint, arXiv:1911.02116.

Gautier Dagan, Gabriel Synnaeve, and Baptiste Rozière. 2024. Getting the most out of your tokenizer for pre-training and domain adaptation. Preprint, arXiv:2402.01035.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. Bert: Pre-training of deep bidirectional transformers for language understanding. Preprint, arXiv:1810.04805.

Michael A. Hedderich, David Adelani, Dawei Zhu, Jesujoba Alabi, Udia Markus, and Dietrich Klakow. 2020. Transfer learning and distant supervision for multilingual transformer models: A study on african languages. Preprint, arXiv:2010.03179.

Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch, Elena Buchatskaya, Trevor Cai, Eliza Rutherford, Diego de Las Casas, Lisa Anne Hendricks, Johannes Welbl, Aidan Clark, et al. 2022. Training compute-optimal large language models. arXiv preprint arXiv:2203.15556.

Mario Michael Krell, Matej Kosec, Sergio P. Perez, Mrinal Iyer, and Andrew W Fitzgibbon. 2022. Efficient sequence packing without cross-contamination: Accelerating large language models without impacting performance.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Steven Arthur. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages. Preprint, arXiv:2302.08956.

Stanslaus Mwongela, Jay Patel, Sathy Rajasekharan, Lyvia Lusiji, Francesco Piccino, Mfoniso Ukwak, and Ellen Sebastian. 2024. Afrollama 3. Accessed: 2025-03-06.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Jessica Ojo, Kelechi Ogueji, Pontus Stenetorp, and David Ifeoluwa Adelani. 2023. How good are large language models on african languages? arXiv preprint arXiv:2311.07978.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Toluwalase Owodunni, Odunayo Ogundepo, David Ifeoluwa Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168, Singapore. Association for Computational Linguistics.

Alec Radford and Karthik Narasimhan. 2018. Improving language understanding by generative pretraining.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J Liu. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of machine learning research, 21(140):1–67.

Hugo Touvron, Louis Martin, Kevin Stone, Peter Albert, Amjad Almahairi, Yasmine Babaei, Nikolay Bashlykov, Soumya Batra, Prajjwal Bhargava, Shruti Bhosale, Dan Bikel, Lukas Blecher, Cristian Canton Ferrer, Moya Chen, Guillem Cucurull, David Esiobu, Jude Fernandes, Jeremy Fu, Wenyin Fu, Brian Fuller, Cynthia Gao, Vedanuj Goswami, Naman Goyal, Anthony Hartshorn, Saghar Hosseini, Rui Hou, Hakan Inan, Marcin Kardas, Viktor Kerkez, Madian Khabsa, Isabel Kloumann, Artem Korenev, Punit Singh Koura, Marie-Anne Lachaux, Thibaut Lavril, Jenya Lee, Diana Liskovich, Yinghai Lu, Yuning Mao, Xavier Martinet, Todor Mihaylov, Pushkar Mishra, Igor Molybog, Yixin Nie, Andrew Poulton, Jeremy Reizenstein, Rashi Rungta, Kalyan Saladi, Alan Schelten, Ruan Silva, Eric Michael Smith, Ranjan Subramanian, Xiaoqing Ellen Tan, Binh Tang, Ross Taylor, Adina Williams, Jian Xiang Kuan, Puxin Xu, Zheng Yan, Iliyan Zarov, Yuchen Zhang, Angela Fan, Melanie Kambadur, Sharan Narang, Aurelien Rodriguez, Robert Stojnic, Sergey Edunov, and Thomas Scialom. 2023. Llama 2: Open foundation and fine-tuned chat models. Preprint, arXiv:2307.09288.

Jason Wei, Yi Tay, Rishi Bommasani, Colin Raffel, Barret Zoph, Sebastian Borgeaud, Dani Yogatama, Maarten Bosma, Denny Zhou, Donald Metzler, Ed H. Chi, Tatsunori Hashimoto, Oriol Vinyals, Percy Liang, Jeff Dean, and William Fedus. 2022. Emergent abilities of large language models. Transactions on Machine Learning Research. Survey Certification.

Yu Zhang and Qiang Yang. 2021. A survey on multitask learning. IEEE transactions on knowledge and data engineering, 34(12):5586–5609.

## A Annexe

## A.1 Ensembles de données HuggingFace utilisés (Liste non exhaustive)

ayymen/Pontoon-Translations

igbo_ner

chymaks/Igbo_ner

yoruba_wordsim353

yoruba_gv_ner

yoruba_bbc_topics

HausaNLP/HausaVG

hausa_voa_ner

Arnold/hausa_common_voice

moro23/hausa_ng

vpetukhov/bible_tts_hausa

mangaphd/hausaBERTdatatrain

masakhane/masakhaner2

masakhane/afriqa

sbmaruf/forai_ml_masakhane_mafand

masakhane/afriqa-gold-passages

HausaNLP/HausaVQA

masakhane/mafand

mozilla-foundation/common_voice_12_0

Tableau 7 : Répartition détaillée du nombre d'échantillons par langue et par tâche

p12-01.png

Tableau 8 : Répartition détaillée du nombre de tokens par langue et par tâche

p12-02.png

mc4

cyanic-selkie/wikianc

HausaNLP/afrisenti-lid-data

HausaNLP/NaijaSenti-Twitter

HausaNLP/Naija-Lex

wikimedia/wikipedia

gsarti/flores_101

opus100

castorini/africlirmatrix

severo/flores_101

graelo/wikipedia

igbo_english_machine_translation

iamwille/igbo-translation

castorini/wura

csebuetnlp/xlsum

cis-lmu/GlotStoryBook

wili_2018

cis-lmu/Glot500

google/fleurs

google/xtreme_s

masakhane/masakhanews

masakhane/afriqa_wiki_en_fr_100

bigscience/xP3all

CohereForAI/aya_collection_language_split

udhr

mtek2000/yoruba_newsclass_topic

mxronga/cultura-x-deduped-yoruba

mxronga/yoruba-proverbs-parallel-corpora

ayymen/Weblate-Translations

article booktabs caption

## B Section précédente

Un peu de texte avant les tableaux. Ceci sert à démontrer l'espacement.

Tableau 9 : Balises spécifiques à la tâche utilisées pour l'apprentissage multi-tâche

p13-01.png

Tableau 10 : Balises linguistiques utilisées pour l'entraînement multilingue

p13-02.png
