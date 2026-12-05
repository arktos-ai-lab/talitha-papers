> Machine translation (fr) of "Pretraining Strategies using Monolingual and Parallel Data for Low-Resource Machine Translation" by Idriss Nguepi Nguefack, Mara Finkelstein, Toadoum Sari Sakayo, https://aclanthology.org/2025.africanlp-1.6/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Stratégies de pré-entraînement utilisant des données monolingues et parallèles pour la traduction automatique en langues peu dotées

Idriss Nguepi Nguefack, Mara Finkelstein, Toadoum Sari Sakayo

**Affiliations**  
Idriss Nguepi Nguefack  
Mara Finkelstein  
Toadoum Sari Sakayo  
AIMS Senegal  
Google  
AIMS Senegal  
  
  


## Résumé

Cet article de recherche examine l'efficacité de diverses stratégies de pré-entraînement pour le développement de modèles de traduction automatique adaptés aux langues peu dotées. Bien que ce travail considère plusieurs langues peu dotées, y compris l'afrikaans, le swahili et le zoulou, le modèle de traduction est spécifiquement développé pour le lingala, une langue africaine sous-dotée en ressources, s'appuyant sur l'approche de pré-entraînement introduite par Reid et Artetxe (2021), initialement conçue pour les langues bien dotées. À travers une série d'expériences exhaustives, nous explorons différentes méthodologies de pré-entraînement, y compris l'intégration de plusieurs langues et l'utilisation de données à la fois monolingues et parallèles pendant la phase de pré-entraînement. Nos résultats indiquent que le pré-entraînement sur plusieurs langues et l'exploitation de données à la fois monolingues et parallèles améliorent significativement la qualité de traduction. Cette étude offre des perspectives précieuses sur les stratégies de pré-entraînement efficaces pour la traduction automatique de langues peu dotées, aidant à combler l'écart de performance entre les langues bien dotées et les langues peu dotées. Les résultats contribuent à l'objectif plus large de développer des modèles de TALN plus inclusifs et précis pour les communautés marginalisées et les populations sous-représentées. Le code et les ensembles de données utilisés dans cette étude sont accessibles au public pour faciliter la poursuite de la recherche et assurer la reproductibilité, à l’exception de certaines données qui peuvent ne plus être accessibles en raison de changements dans la disponibilité publique.

## 1 Introduction

Ces dernières années, les techniques de pré-entraînement ont gagné une popularité considérable et transformé le domaine du traitement automatique des langues (TAL). Le pré-entraînement consiste à entraîner un modèle de langage sur un grand corpus de données textuelles, ce qui lui permet d'apprendre des motifs linguistiques généraux et des représentations. Le modèle pré-entraîné peut ensuite être affiné pour des tâches en aval spécifiques, telles que l'analyse de sentiments, la reconnaissance d'entités nommées ou la traduction automatique, conduisant à des améliorations de performance substantielles. Alors que le pré-entraînement a montré un succès remarquable dans les langues bien dotées comme l'anglais, l'espagnol et le chinois, l'application de ces techniques aux langues peu dotées pose des défis importants. Ces langues manquent souvent des vastes jeux de données nécessaires à un pré-entraînement efficace, limitant les performances des modèles de TAL.

Malgré ces défis, les chercheurs ont activement exploré diverses techniques de pré-entraînement adaptées aux langues peu dotées (Costa-Jussà et al., 2022). Ces approches incluent l'apprentissage non supervisé et semi-supervisé, l'apprentissage par transfert et le pré-entraînement interlingue (Khoboko et al., 2025). Les méthodes non supervisées exploitent de grandes quantités de données non étiquetées pour apprendre des représentations significatives, tandis que les techniques semi-supervisées améliorent les performances du modèle en combinant des données étiquetées limitées avec des données non étiquetées abondantes. L'apprentissage par transfert implique le préentraînement d'un modèle sur une langue bien dotée et son ajustement fin sur une langue peu dotée, en exploitant les similitudes linguistiques (Zheng et al., 2021). Le pré-entraînement interlingue étend ce concept en entraînant des modèles sur plusieurs langues simultanément, leur permettant d'apprendre des représentations partagées.

Ces techniques sont très prometteuses pour faire progresser le TALN dans les langues à faibles ressources, qui sont souvent parlées par des communautés marginalisées et sous-représentées. Le développement de stratégies de pré-entraînement plus efficaces peut aider à atténuer la rareté des données et contribuer à des modèles de TAL plus précis, inclusifs et culturellement sensibles (Adebara et al., 2024). Garantir que les technologies de TAL bénéficient à toutes les langues et communautés, indépendamment des ressources disponibles, est une étape cruciale vers l'inclusivité linguistique (Okolo et Tano, 2024).

Dans ce travail, nous évaluons l'efficacité de diverses techniques de pré-entraînement pour les langues peu dotées, avec un accent particulier sur le lingala, une langue africaine sous-dotée en ressources. À cette fin, nous avons combiné des données monolingues et parallèles, en émettant l'hypothèse que cette approche donnerait les meilleurs résultats. Nous avons pré-entraîné plusieurs modèles en utilisant les méthodes décrites dans Reid et al. (2021) et Reid et Artetxe (2021), qui diffèrent par les types de données utilisées pour le pré-entraînement. Plus précisément, nous examinons l'impact de l'incorporation de plusieurs langues et de l'exploitation de données à la fois monolingues et parallèles pendant le pré-entraînement. Enfin, nous avons évalué ces modèles pré-entraînés en les ajustant finement sur une tâche de traduction automatique séquence à séquence anglais-lingala. Nos résultats offrent des informations précieuses sur les stratégies de pré-entraînement efficaces pour la traduction automatique en langues peu dotées et contribuent à l'objectif plus large de développer des technologies de TAL plus inclusives.

## 2 Travaux connexes

La plupart des études antérieures sur le pré-entraînement multilingue se sont principalement appuyées sur des données monolingues (Reid et al., 2021; Pires et al., 2019; Song et al., 2019; Liu et al., 2020). Bien que fondamentale, cette approche n'exploite pas pleinement le potentiel des données parallèles. Plusieurs propositions ont tenté d'incorporer des données parallèles dans des modèles uniquement encodeurs en entraînant simultanément deux modèles : un modèle uniquement encodeur entraîné sur la langue source et un modèle uniquement décodeur entraîné sur la langue cible. Pendant l'entraînement, le modèle uniquement encodeur génère des représentations cachées des phrases sources, qui sont ensuite utilisées pour entraîner le modèle uniquement décodeur à générer des phrases cibles (Lample et Conneau, 2019; Hu et al., 2020). Certaines approches remplacent des mots en se basant sur un dictionnaire bilingue, similaire à l'objectif de dénoisage par dictionnaire (Wu et al., 2019), tandis que d'autres utilisent des dictionnaires multilingues mais se concentrent uniquement sur les langues bien dotées en ressources (Reid et Artetxe, 2021).

Cependant, ces méthodes ne parviennent souvent pas à exploiter efficacement les informations riches en données parallèles, en particulier pour les langues à faibles ressources. En revanche, les modèles séquence-à-séquence offrent une manière plus flexible et naturelle d'intégrer les données parallèles. En nous appuyant sur les travaux de Reid et Artetxe (2021), nous avons incorporé des corpus parallèles dans le pré-entraînement séquence à séquence en fournissant des phrases parallèles concaténées à l'encodeur et en appliquant différentes stratégies de masquage. Contrairement à Reid et Artetxe (2021), notre approche cible spécifiquement les langues à faibles ressources tout en conservant une méthodologie similaire.

Les récentes avancées en pré-entraînement multilingue ont encore amélioré les performances des modèles de TAL pour les langues peu dotées. Par exemple, (Pires et al., 2019) ont démontré que le BERT multilingue (mBERT) capte efficacement les représentations interlinguistiques, bien que leur étude se soit principalement concentrée sur les langues à ressources élevées. De même, (Song et al., 2019) ont introduit le cadre MASS, qui utilise un objectif de pré-entraînement masqué de séquence à séquence pour améliorer les modèles de traduction automatique. Cependant, ces études n'ont pas exploré de manière approfondie l'intégration de données parallèles pour les langues à faibles ressources.

De plus, (Liu et al., 2020) ont proposé un pré-entraînement multilingue de débruitage pour la traduction automatique neuronale, soulignant les avantages de l'entraînement sur plusieurs langues. Leur travail a mis en évidence l'importance de tirer parti à la fois des données monolingues et parallèles pour améliorer la qualité de la traduction. En nous appuyant sur ces observations, notre étude étend ces stratégies de pré-entraînement aux langues peu dotées.

En intégrant à la fois des données monolingues et des données parallèles lors du pré-entraînement, nous visons à surmonter les limites des approches existantes et à développer des stratégies plus efficaces pour la traduction automatique des langues peu dotées. Notre travail contribue à l'ensemble croissant de recherches sur le pré-entraînement multilingue et fournit des informations précieuses sur le développement de modèles de TAL inclusifs et précis pour les langues sous-représentées.

## 3 Problème

Malgré les avancées significatives dans le traitement du langage naturel (NLP) et la traduction automatique, les avantages de ces technologies ne sont pas uniformément répartis entre toutes les langues. Les langues bien dotées en ressources, telles que l'anglais, l'espagnol et le chinois, ont vu des améliorations substantielles en qualité de traduction et en applications de TALN grâce à la disponibilité de grands jeux de données et à des recherches approfondies. Cependant, les langues à faibles ressources, qui sont souvent parlées par les communautés marginalisées et les populations sous-représentées, restent à la traîne (Costa-Jussà et al., 2022). Cette disparité pose des défis significatifs dans divers domaines, y compris l'éducation, la santé et la communication numérique.

Dans le contexte de l’éducation, le manque d’outils de traduction automatique efficaces pour les langues à faibles ressources crée un obstacle à l’accès au matériel et aux ressources pédagogiques. Les étudiants et les éducateurs dans les régions où ces langues sont parlées s'appuient souvent sur des documents dans des langues à ressources élevées, ce qui peut entraver la compréhension et les résultats d'apprentissage. L’amélioration de la traduction automatique pour les langues à faibles ressources peut faciliter la création et la diffusion de contenu éducatif dans les langues maternelles (Steigerwald et al., 2022), améliorant ainsi l’accessibilité et l’efficacité de l’éducation.

De plus, dans les établissements de santé (Al Shamsi et al., 2020), une communication précise est cruciale pour le diagnostic et le traitement des patients. Les barrières linguistiques peuvent entraîner une mauvaise communication, un diagnostic erroné et un traitement inadéquat. Des outils de traduction automatique adaptés aux langues à faibles ressources peuvent aider à combler ces lacunes, en veillant à ce que les prestataires de soins de santé puissent communiquer efficacement avec les patients qui parlent ces langues.

De plus, la fracture numérique est exacerbée par le manque de soutien pour les langues peu dotées dans les applications et les technologies centrées sur le Web (Kreienbrinck et al., 2024). Les utilisateurs qui parlent ces langues rencontrent souvent des difficultés pour accéder et interagir avec le contenu numérique, ce qui limite leur participation à l'économie numérique mondiale. En améliorant la traduction automatique pour les langues à faibles ressources, nous pouvons rendre les plateformes numériques plus inclusives et accessibles à un plus large éventail d’utilisateurs (Bella et al., 2023).

Cette recherche vise à relever ces défis en explorant des stratégies de pré-entraînement efficaces pour les modèles de traduction automatique adaptés aux langues à faibles ressources. Plus précisément, nous nous concentrons sur le lingala, une langue africaine sous-dotée en ressources, et nous étudions l'impact de l'incorporation de plusieurs langues ainsi que de données monolingues et parallèles pendant la phase de pré-entraînement. Notre objectif est de développer des modèles de TALN plus précis et inclusifs qui peuvent améliorer la communication, l'éducation et l'accessibilité numérique pour les locuteurs de langues peu dotées en ressources. En procédant ainsi, nous espérons contribuer à l'objectif plus large de réduire les disparités linguistiques et de promouvoir un accès équitable à l'information et aux services.

## 4 Jeu de données

Nous avons utilisé divers jeux de données dans notre processus de pré-entraînement pour différents modèles, y compris des jeux de données monolingues (anglais, lingala, afrikaans, swahili et zoulou), ainsi que des jeux de données parallèles pour l'ajustement fin. Pour obtenir un résumé complet des données utilisées pour chaque langue, veuillez consulter le tableau 1 ci-dessous. Il convient de noter que nous utilisons à la fois des données monolingues et parallèles pour le pré-entraînement, tandis que pour l'ajustement fin, seules des données parallèles sont utilisées.

## 4.1 Source des données

Nous avons utilisé à la fois des jeux de données parallèles et monolingues dans notre étude. Plus précisément, les ensembles de données parallèles ont été obtenus à partir d’AfroMT (Reid et al., 2021), un référentiel complet pour la traduction des langues africaines. Les jeux de données monolingues afrikaans, anglais, lingala, swahili et zoulou proviennent du jeu de données open source CC-100, qui fournit une collection diversifiée de corpus monolingues pour diverses langues. Il convient de noter que certaines de ces données peuvent ne plus être accessibles au public. Les ensembles de données proviennent de différentes sources et varient en taille et en nombre de phrases par langue, comme détaillé dans le tableau 1.

## 4.2 Qualité des données et prétraitement

Pour assurer la robustesse de nos modèles, nous avons appliqué plusieurs étapes de prétraitement pour nettoyer et augmenter les données. Ces étapes comprenaient la tokenisation, la normalisation et la suppression des doublons. De plus, nous avons traité le déséquilibre des données, en particulier pour les langues peu dotées en ressources comme le lingala, en employant des techniques telles que l'augmentation des données et le suréchantillonnage. Ces étapes de prétraitement étaient essentielles pour améliorer la qualité et la cohérence des ensembles de données utilisés dans nos expériences.

## 4.3 Division des données

En nous basant sur le nombre de phrases par langue indiqué dans le Tableau 1, nous avons alloué 3 000 phrases chacune pour le test et la validation dans les données parallèles, les phrases restantes étant utilisées pour l'entraînement durant à la fois le pré-entraînement et l'ajustement fin. Pour les données monolingues, nous avons désigné 10 % pour les tests, 10 % pour la validation et les 80 % restants pour l'entraînement dans chaque langue, mais uniquement durant la phase de pré-entraînement. Cette stratégie de division des données a permis d'assurer un jeu de données équilibré et représentatif pour les phases de pré-entraînement et d'ajustement fin.

## 5 Modèles et méthodes

Cette section présente les modèles et les méthodologies utilisés dans notre étude, en mettant l'accent sur les processus de pré-entraînement et d'ajustement fin (voir la figure 1). Notre objectif est d'évaluer l'efficacité de différentes techniques de pré-entraînement et de comparer leur impact sur la performance des modèles de traduction automatique pour les langues peu dotées. Plus spécifiquement, nous pré-entraînons nos modèles sur quatre langues africaines (lingala, afrikaans, swahili, zoulou) et les évaluons sur des tâches de traduction automatique anglais-lingala.

p04-01.png

Tableau 1 : Description du jeu de données

p04-02.png

Figure 1 : Organigramme du pré-entraînement à l'affinage

## 5.1 Architectures de modèles

## 5.1.1 Architecture de mBART

Le modèle mBART (Liu et al., 2020) est un autoencodeur de débruitage séquence à séquence pré-entraîné sur des corpus monolingues à grande échelle couvrant 25 langues. Il utilise une architecture Transformer standard avec 12 couches d'encodeurs et 12 couches de décodeurs, chacune ayant une dimension cachée de 1024 et 16 têtes d'attention. Le modèle est entraîné en utilisant un objectif de débruitage, dans lequel l'entrée est corrompue par masquage, suppression ou permutation de tokens, et le modèle apprend à reconstruire la séquence originale. mBART a démontré de fortes performances dans les tâches de traduction automatique multilingue, en particulier dans les scénarios zero-shot et few-shot.

## 5.1.2 Architecture d'AfroBART

Le modèle AfroBART (Reid et al., 2021) est une variante du modèle BART conçue spécifiquement pour les langues africaines. Il est pré-entraîné sur une combinaison de données monolingues et parallèles de huit langues africaines, dont le lingala. AfroBART emploie une architecture Transformer similaire à mBART mais adaptée aux caractéristiques uniques et aux contraintes de données des langues africaines. Le modèle cherche à relever les défis des langues peu dotées en exploitant les techniques de pré-entraînement multilingue et d'apprentissage par transfert.

## 6 Matériel et calendrier

Nous avons pré-entraîné nos modèles sur une seule machine équipée de deux GPU NVIDIA T4, de 32 vCPU et de 120 Go de RAM, chaque exécution de pré-entraînement prenant environ quatre jours. Le réglage fin a été effectué sur une machine avec un GPU NVIDIA T4, 32 vCPUs et 60 Go de RAM, nécessitant environ un jour pour être complété.

Les ressources informatiques utilisées dans cette étude étaient suffisantes pour gérer efficacement à la fois le pré-entraînement et l'ajustement fin. Les GPU NVIDIA T4 ont accéléré les processus d'apprentissage, nous permettant d'exécuter plusieurs expériences dans un délai raisonnable. En outre, la RAM et les vCPU abondants ont facilité une exécution fluide, nous permettant de traiter de grands ensembles de données et d'entraîner des modèles complexes sans goulets d'étranglement importants.

Le pré-entraînement a été la phase la plus intensive en temps, nécessitant jusqu'à cinq jours pour certaines expériences, en particulier celles impliquant plusieurs langues et de grands jeux de données. En revanche, le réglage fin a été relativement plus rapide, prenant environ un jour à compléter. Cette utilisation efficace des ressources de calcul et une gestion rigoureuse du temps ont permis une évaluation approfondie de diverses stratégies de pré-entraînement et de leur impact sur les performances de traduction automatique pour les langues peu dotées.

## 6.1 Pré-entraînement

Pour mieux comprendre l'impact de différents types de données sur la stratégie de pré-entraînement, nous avons mené plusieurs sessions de pré-entraînement, en y apportant des modifications mineures telles que le changement du type de données ou de la tâche de débruitage utilisée. Les détails de ces approches de pré-entraînement sont fournis dans les sections suivantes.

## 6.1.1 Premier pré-entraînement

Pour la première expérience, nous n’avons utilisé que des données lingala monolingues provenant du référentiel AfroMT (Reid et al., 2021) (voir la description de l’ensemble de données dans le tableau 1). Nous avons tokenisé toutes les données en utilisant SentencePiece (Kudo et Richardson, 2018), en employant un vocabulaire multilingue de 80k sous-mots.

Nous avons utilisé l'implémentation de mBART et la tâche de dénoisage simple de la bibliothèque fairseq (Ott et al., 2019) pour entraîner nos modèles. Notre configuration comprenait une architecture Transformer-base avec une dimension cachée de 768, une taille de couche feed forward de 3072, et 6 couches tant pour l'encodeur que pour le décodeur. La longueur maximale de séquence a été fixée à 1024, et nous avons entraîné nos modèles avec une taille de lot de 1024 pendant 100k itérations sur un seul GPU NVIDIA T4, avec 32 vCPUs et 60 Go de RAM. Le processus d'entraînement a duré environ 24 heures.

## 6.1.2 Deuxième pré-entraînement

Pour cette expérience, nous avons utilisé à la fois les données monolingues de toutes les langues, sauf l'anglais, pour la tâche de dénoisage et les données parallèles de toutes les langues pour la tâche de traduction. Cette approche combinait deux tâches (débruitage et traduction) sur deux types de données différents. Bien que cette méthode ait été proposée dans (Reid et Artetxe, 2021), elle se concentrait principalement sur les langues à ressources élevées; nous avons appliqué la même approche mais nous nous sommes concentrés sur les langues à faibles ressources.

Concernant les hyper-paramètres, nous avons utilisé SentencePiece (Kudo et Richardson, 2018) pour tokeniser toutes les données, en employant un vocabulaire multilingue de 80K sous-mots. Nous avons également utilisé l'implémentation de mBART de la bibliothèque fairseq2 (Ott et al., 2019) pour entraîner notre modèle. Notre configuration reposait sur une architecture Transformer avec une dimension cachée de 768, une taille de couche feed-forward de 3072 et 6 couches tant pour l'encodeur que pour le décodeur. La longueur maximale de séquence a été fixée à 1024, et nous avons entraîné notre modèle avec une taille de batch de 1024 pendant 100K itérations. Le modèle contenait environ 162 millions de paramètres et l'entraînement a duré 4 jours.

## 6.1.3 Troisième pré-entraînement

Pour cette expérience, nous avons utilisé des données monolingues de toutes les langues (afrikaans, anglais, lingala, swahili et zoulou) pour la tâche de débruitage, ainsi que des données parallèles de toutes les langues (anglais-lingala, anglais-afrikaans, anglais-swahili et anglais-zoulou) pour la tâche de traduction. Cette expérience a combiné deux tâches de pré-entraînement (débruitage et traduction) en utilisant deux types de données différents (monolingues et parallèles). Il est à noter que nous avons sélectionné un échantillon aléatoire de 10 Mo de données monolingues de la langue anglaise. En intégrant toutes les langues dans cette phase, nous avons visé à obtenir un modèle plus permanent.

Concernant les hyper-paramètres, nous avons utilisé la même configuration que dans l'expérience précédente. Le modèle comptait environ 162 millions de paramètres, et l'entraînement a duré 5 jours. Nous avons plus tard repris cette expérience avec la même configuration, mais nous avons augmenté les données en anglais de 10 Mo à 112 Mo.

## 6.1.4 Quatrième pré-entraînement

Nous avons mené une quatrième expérience dans laquelle nous avons utilisé uniquement les données parallèles et monolingues de deux langues, l'anglais et le lingala. Il convient de noter que nous avons utilisé les mêmes tâches et hyper-paramètres que dans l'expérience précédente. En ce qui concerne le temps de pré-entraînement, il a fallu environ deux jours.

## 6.2 Réglage fin

Cette section résume les diverses expériences de réglage fin que nous avons menées sur les modèles existants, y compris ceux que nous avons pré-entraînés nous-mêmes. Nous avons utilisé les données parallèles décrites dans le Tableau 1 pour ajuster tous les modèles pré-entraînés, en nous concentrant principalement sur la traduction automatique entre l'anglais et le lingala.

Comme référence, nous avons commencé par l'ajustement fin du modèle mBART (Liu et al., 2020), qui est pré-entraîné sur 25 langues bien dotées mais n'inclut pas le lingala. Ensuite, nous avons affiné le modèle AfroBART (Reid et al., 2021), qui est pré-entraîné uniquement sur des données monolingues à faibles ressources, y compris le lingala. Enfin, nous avons procédé au réglage fin de nos propres modèles pré-entraînés.

Nous avons évalué les sorties du système en utilisant deux métriques d'évaluation automatiques : BLEU détokenisé (Papineni et al., 2002) et chrF (Popović, 2015). Alors que BLEU est une métrique standard pour la traduction automatique, nous utilisons chrF pour mesurer les performances au niveau des caractères, étant donné la richesse morphologique des langues dans le benchmark AfroMT. Les deux métriques ont été calculées à l'aide de la bibliothèque SacreBLEU.

## 7 Résultats et discussion

Comme le montre le Tableau 2, nous avons effectué un ajustement fin sur cinq modèles pré-entraînés aux structures très variées. Nous avons utilisé les modèles mBART et AfroBART comme points de départ pour entraîner un modèle de traduction automatique de l'anglais au lingala. L'évaluation de ce modèle a montré qu'AfroBART surpasse mBART en termes de scores BLEU et chrF. Cela peut s'expliquer par le fait que les données monolingues utilisées pour pré-entraîner AfroBART incluent le lingala, la langue cible de la traduction, alors que mBART n'est pré-entraîné que sur des langues bien dotées.

Les scores BLEU et chrF de l'expérience 1 sont significativement inférieurs à ceux de mBART et AfroBART. Cela peut être attribué au fait que les données utilisées pour pré-entraîner notre modèle expérimental étaient constituées uniquement de données monolingues d'une seule langue (le lingala), tandis que mBART est pré-entraîné sur 25 langues et AfroBART est entraîné sur 8 langues africaines, dont le lingala. Par conséquent, nous pouvons raisonnablement conclure que le pré-entraînement sur plusieurs langues a un impact positif sur les performances du modèle de traduction qui en résulte.

Les scores obtenus à partir de l'évaluation du modèle dans l'expérience 1 nous ont amenés à envisager une autre approche qui impliquait l'utilisation de données à la fois monolingues et parallèles pendant la phase de pré-entraînement. Cette approche a donné lieu à un gain de 2 points BLEU et de 2 points chrF par rapport à l'expérience 1. Par conséquent, nous pouvons affirmer en toute confiance que la stratégie utilisée dans cette expérience est plus bénéfique en termes de scores BLEU et chrF par rapport à l'expérience 1.

Nous avons mené une expérience supplémentaire dans laquelle nous avons introduit un échantillon aléatoire de 10 Mo de données monolingues en anglais. Cela a donné lieu à des scores notablement bas, comme le montre le Tableau 2. Par la suite, nous avons augmenté la taille des données monolingues anglaises à 112 Mo, ce qui a entraîné un gain de 4 points BLEU et de 3 points chrF.

Enfin, nous avons mené une dernière expérience en utilisant uniquement les données parallèles et monolingues de l'anglais et du lingala. Nous avons observé une diminution significative des scores BLEU et chrF, comme le montre le tableau 2. À partir de cela, nous pouvons affirmer que le pré-entraînement d'un modèle incluant d'autres langues africaines est plus efficace que le pré-entraînement d'un modèle uniquement sur les langues source et cible.

## 8 Conclusion

En conclusion, notre étude visait à examiner les stratégies de pré-entraînement pour les modèles de traduction automatique utilisant des langues peu dotées. Nous avons mené une série d'expériences, en introduisant progressivement des données monolingues et parallèles aux modèles pré-entraînés.

Nous avons d'abord affiné un modèle pré-entraîné en utilisant uniquement des données parallèles provenant des langues source et cible. Ensuite, nous avons ajouté des données monolingues au processus de pré-entraînement, ce qui a entraîné une amélioration significative des scores BLEU et chrF du modèle.

Ensuite, nous avons introduit un échantillon aléatoire de données monolingues en anglais, ce qui a conduit à des scores très bas. Cependant, lorsque nous avons augmenté la taille des données monolingues en anglais, nous avons observé une amélioration notable de la performance de traduction du modèle.

Enfin, nous avons mené une expérience utilisant des données parallèles et monolingues à la fois en anglais et en lingala. Nous avons observé une diminution des scores BLEU et chrF. Cependant, lorsque nous avons pré-entraîné le modèle en utilisant plusieurs langues africaines, y compris la langue peu dotée, nous avons observé un impact positif sur les performances de traduction. Notre étude souligne l'importance de prendre en compte les stratégies de pré-entraînement pour les langues peu dotées en traduction automatique.

Il convient de noter que l'approche de pré-entraînement que nous avons utilisée a été introduite par Reid et Artetxe (2021), mais elle se concentrait à l'origine exclusivement sur les langues bien dotées. Notre étude démontre que cette approche peut également être bénéfique pour les langues à faibles ressources. Fait intéressant, mBART, qui n'a été pré-entraîné sur aucune langue africaine, a tout de même surpassé notre configuration de pré-entraînement multilingue dans certains cas. Alors que les scores étaient proches, mBART a légèrement mieux performé, ce qui peut être attribué à sa plus grande taille de modèle, à un pré-entraînement plus approfondi sur des données de haute qualité ou à des avantages architecturaux. Cela suggère que le pré-entraînement sur des langues bien dotées peut encore offrir des avantages transférables aux scénarios à faibles ressources. Les recherches futures dans ce domaine pourront explorer différentes techniques de pré-entraînement et incorporer davantage de connaissances linguistiques afin d'améliorer encore les performances des modèles de traduction automatique pour les langues peu dotées.

p07-01.png

Tableau 2 : Réglage fin en plus de l'anglais et du lingala

## Limites

Malgré les précieux enseignements tirés de cette étude, il y a plusieurs limites à considérer. La disponibilité et la qualité des données pour les langues peu dotées, telles que le lingala, influencent significativement l'efficacité des stratégies de pré-entraînement. En outre, les résultats peuvent ne pas se généraliser à toutes les langues à faibles ressources en raison de différences linguistiques. Les ressources informatiques nécessaires à l'entraînement préalable et à l'ajustement fin peuvent également être prohibitives, et le recours aux scores BLEU et chrF peut ne pas saisir pleinement la qualité de traduction, en particulier pour les langues morphologiquement riches. Les travaux futurs devraient explorer des sources de données et des méthodes d'évaluation plus diverses, comme l'évaluation humaine, afin de mieux relever ces défis.

## 9 Remerciements

Nous tenons à exprimer notre sincère gratitude à l'Institut Africain des Sciences Mathématiques (AIMS) et au programme African Master's of Machine Intelligence (AMMI). Leur soutien indéfectible et la mise à disposition d'un entraînement de pointe en apprentissage automatique ont été déterminants pour la réussite de notre projet. Nous sommes sincèrement reconnaissants pour leur orientation et leur assistance tout au long de cette entreprise.

De plus, nous tenons à exprimer notre profonde gratitude à Google pour nous avoir généreusement accordé l'accès à la plateforme Google Cloud (GCP). Cette ressource inestimable nous a permis de mener nos expériences avec la plus grande efficience et efficacité. Nous reconnaissons la contribution significative que cette subvention a apportée à nos recherches.

De plus, nous aimerions exprimer une reconnaissance particulière au personnel dévoué d'AMMI. Leur assistance exceptionnelle et leur soutien inébranlable nous ont été d'une valeur inestimable. Leur expertise et leur engagement ont joué un rôle crucial dans le développement et la mise en œuvre de notre projet.

## Notes

1 https://github.com/nguepigit2020/Project1.git

2 https://github.com/facebookresearch/fairseq

## Références

Ife Adebara, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 african languages. arXiv preprint arXiv:2401.01053.

Hilal Al Shamsi, Abdullah G Almutairi, Sulaiman Al Mashrafi, and Talib Al Kalbani. 2020. Implications of language barriers for healthcare: a systematic review. Oman medical journal, 35(2):e122.

Gábor Bella, Paula Helm, Gertraud Koch, and Fausto Giunchiglia. 2023. Towards bridging the digital language divide. arXiv preprint arXiv:2307.13405.

Marta R Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Junjie Hu, Melvin Johnson, Orhan Firat, Aditya Siddhant, and Graham Neubig. 2020. Explicit alignment objectives for multilingual bidirectional encoders. arXiv preprint arXiv:2010.07972.

Pitso Walter Khoboko, Vukosi Marivate, and Joseph Sefara. 2025. Optimizing translation for low-resource languages: Efficient fine-tuning with custom prompt engineering in large language models. Machine Learning with Applications, page 100649.

Annika Kreienbrinck, Saskia Hanft-Robert, and Mike Mösko. 2024. Usability of technological tools to overcome language barriers in health care: a scoping review protocol. BMJ open, 14(3):e079814.

Taku Kudo and John Richardson. 2018. Sentencepiece: A simple and language independent subword tokenizer and detokenizer for neural text processing. arXiv preprint arXiv:1808.06226.

Guillaume Lample and Alexis Conneau. 2019. Cross-lingual language model pretraining. arXiv preprint arXiv:1901.07291.

Yinhan Liu, Jiatao Gu, Naman Goyal, Xian Li, Sergey Edunov, Marjan Ghazvininejad, Mike Lewis, and Luke Zettlemoyer. 2020. Multilingual denoising pretraining for neural machine translation. Transactions of the Association for Computational Linguistics, 8:726–742.

Chinasa T Okolo and Marie Tano. 2024. Closing the gap: A call for more inclusive language technologies.

Myle Ott, Sergey Edunov, Alexei Baevski, Angela Fan, Sam Gross, Nathan Ng, David Grangier, and Michael Auli. 2019. fairseq: A fast, extensible toolkit for sequence modeling. arXiv preprint arXiv:1904.01038.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting of the Association for Computational Linguistics, pages 311–318.

Telmo Pires, Eva Schlinger, and Dan Garrette. 2019. How multilingual is multilingual bert? arXiv preprint arXiv:1906.01502.

Maja Popović. 2015. chrf: character n-gram f-score for automatic mt evaluation. In Proceedings of the tenth workshop on statistical machine translation, pages 392–395.

Machel Reid and Mikel Artetxe. 2021. Paradise: Exploiting parallel data for multilingual sequence-to-sequence pretraining. arXiv preprint arXiv:2108.01887.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021. Afromt: Pretraining strategies and reproducible benchmarks for translation of 8 african languages. arXiv preprint arXiv:2109.04715.

Kaitao Song, Xu Tan, Tao Qin, Jianfeng Lu, and Tie-Yan Liu. 2019. Mass: Masked sequence to sequence pre-training for language generation. arXiv preprint arXiv:1905.02450.

Emma Steigerwald, Valeria Ramírez-Castañeda, Débora YC Brandt, András Báldi, Julie Teresa Shapiro, Lynne Bowker, and Rebecca D Tarvin. 2022. Overcoming language barriers in academia: Machine translation tools and a vision for a multilingual future. BioScience, 72(10):988–998.

Shijie Wu, Alexis Conneau, Haoran Li, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Emerging cross-lingual structure in pretrained language models. arXiv preprint arXiv:1911.01464.

Francis Zheng, Machel Reid, Edison Marrese-Taylor, and Yutaka Matsuo. 2021. Low-resource machine translation using cross-lingual language model pretraining. In Proceedings of the First Workshop on Natural Language Processing for Indigenous Languages of the Americas, pages 234–240.
