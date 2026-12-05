> Machine translation (fr) of "On the Tolerance of Repetition Before Performance Degradation in Kiswahili Automatic Speech Recognition" by Kathleen Siminyu, Kathy Reid, Rebecca Ryakitimbo, Britone Mwasaru, Chenai Chair, https://aclanthology.org/2025.africanlp-1.3/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Sur la tolérance de la répétition avant la dégradation des performances dans la reconnaissance automatique de la parole en Kiswahili

Kathleen Siminyu, Kathy Reid, Rebecca Ryakitimbo, Britone Mwasaru, Chenai Chair

**Affiliations**  
Kathleen Siminyu† Kathy Reid‡ Rebecca Ryakitimbo#  
Britone Mwasaru⋆ Chenai Chair⋆  
†The Distributed AI Research Institute  
‡School of Cybernetics, Australia National University  
# Kuza STEAM Generation ⋆ Independent

## Résumé

Les modèles de pointe de reconnaissance automatique de la parole (ASR) de bout en bout nécessitent de grands ensembles de données vocales pour l'entraînement. Le projet Mozilla Common Voice collecte de la parole lue auprès d'une foule de contributeurs pour répondre à ce besoin. Cependant, cette approche entraîne souvent l’enregistrement de plusieurs énoncés audio pour chaque phrase écrite.

En utilisant des données de parole en Kiswahili, cet article explore d'abord la quantité de répétition audio dans les énoncés qui est permise dans un ensemble d'entraînement avant que la dégradation du modèle ne se produise, puis examine dans quelle mesure les techniques d'augmentation audio peuvent être utilisées pour augmenter la diversité des caractéristiques de la parole et améliorer la précision.

Nous constatons que la répétition jusqu'à un ratio de 1 phrase pour 8 enregistrements audio améliore les performances, mais les performances se dégradent à un ratio de 1:16. Nous constatons également de légères améliorations grâce au masquage de fréquence, au masquage temporel et à l'augmentation de tempo. Nos résultats fournissent des conseils sur la construction d'ensembles d'entraînement pour les praticiens de l'ASR, en particulier ceux qui travaillent dans des langues sous-desservies.

## 1 Introduction

La reconnaissance automatique de la parole (ASR) est le processus de conversion de la parole acoustique en texte (Washani et Sharma, 2015). Cette tâche a gagné en importance avec l'utilisation accrue des systèmes informatiques par les humains via des commandes vocales. Les modèles de reconnaissance de la parole de bout en bout (E2E) comportent plusieurs composants qui contribuent au développement du système global. Cela inclut un modèle acoustique qui donne l'unité acoustique (phone) la plus probable en fonction des propriétés acoustiques du signal d'entrée, un modèle de langage qui peut représenter la forme linguistique d'une langue, et définit ainsi les mots de cette langue et la probabilité qu'ils se produisent ensemble, et un lexique qui explique le vocabulaire au niveau du phone (Leino et al., 2015). Ces modèles nécessitent de grands volumes de données de parole pour l'entraînement.

L'exactitude des modèles E2E ASR est généralement évaluée à l'aide de deux métriques : le taux d'erreur de mots (WER) et le taux d'erreur de caractères (CER). Le WER et le CER sont définis comme le nombre d'insertions, d'omissions et de substitutions de mots ou de caractères dans une transcription, divisé par le nombre de mots ou de caractères correspondants respectivement (Kamath et al., 2019). WER mesure la précision du modèle de langage tandis que CER mesure la précision du modèle acoustique. Nous reconnaissons que l'adéquation de ces métriques est contestée selon Aksënova et al. (2021).

Dans une tentative de réduire les taux d'erreur, la communauté ASR continue de demander de plus grandes quantités de données pour entraîner les systèmes, passant de 50 à 500 à 500 heures de parole (Moore, 2003). Les ensembles de données de reconnaissance vocale sont composés d'enregistrements de parole accompagnés de textes ou de transcriptions correspondants. Ils peuvent être obtenus en prenant des enregistrements audio existants, en les faisant transcrire, en les divisant en segments audio plus courts et en alignant les enregistrements sur leurs transcriptions. Ce processus décrit la création d'un jeu de données de parole spontanée, qui est la parole produite par un locuteur d'une manière informelle, dynamique, non préparée, décontractée (Tucker et Mukai, 2023). Des jeux de données tels que le FAU Aibo Emotion Corpus (Batliner et al., 2008) contiennent de la parole spontanée. Dans certains cas, le script ou la transcription vient en premier, puis des enregistrements audio sont créés en demandant aux locuteurs de lire le script tout en s'enregistrant, ce qui donne un jeu de données de parole sollicitée ou lue. Les ensembles de données tels que Multilingual LibriSpeech (Pratap et al., 2020) et Mozilla Common Voice (Ardila et al., 2019) sont des exemples d’ensembles de données de parole lue. Le jeu de données Mozilla Common Voice (MCV) est un corpus oral multilingue développé à des fins de reconnaissance automatique de la parole (Ardila et al., 2019). Les efforts de collecte de données sont entièrement issus du crowdsourcing en organisant et en engageant des communautés linguistiques.

Cet article documente les travaux qui se sont concentrés sur l'ensemble de données de la langue Kiswahili disponible sur MCV. Le kiswahili est une langue bantoue parlée à l'origine par le peuple swahili d'Afrique de l'Est. C'est l'une des langues officielles de la Communauté d'Afrique de l'Est en plus d'être une langue nationale en Tanzanie, au Kenya, en République démocratique du Congo et en Ouganda. Le kiswahili compte plus de 200 millions de locuteurs. C'est la langue africaine la plus largement parlée.

Les efforts de construction du jeu de données Kiswahili sur MCV sont décrits plus en détail dans la section §3.1. Ce jeu de données contient un corpus textuel sous-jacent de 134 653 phrases en kiswahili et, à partir de celui-ci, plus de 700 000 extraits audio ont été enregistrés, totalisant 1 081 heures de données audio. Il y a plus de 1 454 locuteurs individuels qui ont contribué leurs voix pour créer le jeu de données. Bien que ces efforts soient louables, l'ensemble de données résultant pour le Kiswahili, MCV 16 dans certains cas a jusqu'à 16 enregistrements audio correspondant à une seule phrase. Ce sont des cas où différents locuteurs se sont enregistrés en train de lire la même phrase à haute voix.

Ce travail vise à nous aider à déterminer la meilleure façon d'utiliser notre ensemble de données dans l'entraînement d'un modèle neuronal pour la reconnaissance de la parole qui est capable de bien généraliser. Cette série d'expériences examine : 1) quelle quantité de répétition audio, en relation avec une phrase, peut être incluse dans un jeu de données d'entraînement, avant que cela ne conduise à une dégradation des performances du modèle de sortie, et 2) si les techniques d'augmentation audio peuvent être employées pour réduire la répétition et augmenter la diversité (vitesse de parole, bruit de fond et interférence, hauteur tonale) au sein de notre jeu de données.

Nous constatons que la répétition jusqu'à un ratio de 1 phrase pour 8 enregistrements audio améliore les performances, mais les performances se dégradent à un ratio de 1:16. En outre, diverses techniques d'augmentation conduisent à des améliorations; l'augmentation du masque de temps a conduit à une amélioration de jusqu'à 4,2%, l'augmentation du tempo a conduit à une augmentation de jusqu'à 3,36% et l'augmentation du masque de fréquence a conduit à une augmentation de jusqu'à 2,4%.

## 2 Travaux antérieurs

Nous déduisons de la littérature sur la reconnaissance vocale, spécifiquement des descriptions de la création de jeux de données de discours sollicités, comparables à MCV, tels que Librispeech (Panayotov et al., 2015) et Multilingual Librispeech (Pratap et al., 2020), que dans un cadre de données idéal, nous nous attendons à un ratio de 1:1 entre l'audio et la transcription pour assurer une variété adéquate de contenu dans le jeu de données. Dans ces ensembles de données, les données sont dérivées de livres audio lus et chaque livre ne contient qu'un seul enregistrement audio d'accompagnement.

Bien que la littérature sur l'apprentissage automatique suggère que plus il y a de données disponibles pour entraîner un modèle, meilleur sera le système de sortie (Halevy et al., 2009; Brill, 2003), il existe également une littérature indiquant que, en particulier dans les scénarios d'apprentissage supervisé, un nombre insuffisant d'échantillons pour l'apprentissage ou la répétition au sein d'un jeu de données conduirait à un surajustement du modèle pendant l'entraînement (Ying, 2019). Le surapprentissage est un problème dans l'apprentissage automatique supervisé où un modèle est incapable de généraliser sur des données non vues, ce qui entraîne de mauvaises performances, malgré une apparence de généralisation sur les données observées disponibles dans l'ensemble d'entraînement (Russell et Norvig, 2010).

L'augmentation des données est une autre stratégie qui peut être utilisée pour prévenir le surapprentissage. L’augmentation de données est la génération de données synthétiques à partir de données déjà existantes (Ko et al., 2015). Rebai et coll. (2017) ont montré que les techniques d’augmentation des données peuvent être utilisées dans les cas où des données limitées sont disponibles avec l’intention de modifier des instances des données afin d’augmenter la quantité de données d’entraînement. Ces techniques sont également utilisées pour améliorer les performances des systèmes résultants, car elles servent à introduire de la variété dans les données d'entraînement ; les masques de fréquence et de hauteur peuvent aider à rendre le modèle plus robuste face au bruit de fond et aux interférences dans les enregistrements audio, l'augmentation de la hauteur et du tempo peuvent servir à ajouter plus de 'locuteurs' à un ensemble de données en ajoutant des locuteurs avec les mêmes schémas d'articulation ou en créant des locuteurs avec de nouveaux schémas d'articulation, respectivement (Zhang et al., 2023 ; Zevallos et al., 2022 ; Ying, 2019).

## 3 Méthodologie

## 3.1 Collecte des données

Il existe plusieurs étapes dans le processus de collecte de données sur MCV.

## 3.1.1 Création et recueil des phrases

Les textes existants peuvent être ajoutés sur la plate-forme à condition qu'ils soient dans le domaine public. C'est une exigence parce que l'intégralité de l'ensemble de données MCV est sous licence CC Zero (CC0). Il s'agit d'une licence Creative Commons qui permet aux créateurs de renoncer à leurs droits d'auteur et de placer leurs œuvres dans le domaine public mondial. CC0 permet aux ré-utilisateurs de distribuer, remixer, adapter et construire sur le matériel dans n'importe quel support ou format, sans conditions. Lorsqu’il existe un texte existant dont la propriété est attribuée à un individu ou à une organisation, et qu’ils sont prêts à renoncer à ces droits afin que le contenu soit ajouté à la plateforme, ils doivent signer une renonciation donnant la permission à MCV. Dans notre travail, des initiatives et des événements communautaires ont été organisés pour soutenir la création de textes originaux en kiswahili à ajouter à la plate-forme. Un exemple est un partenariat avec Hekaya Arts Initiative, un collectif d'écrivains basé à Mombasa au Kenya, qui nous a permis d'organiser une série de concours d'écriture. Les soumissions aux concours ont été ajoutées sur la plateforme MCV et les gagnants de chaque édition ont reçu des prix.

p03-01.png

Figure 1 : L’axe des y montre le nombre de phrases et l’axe des x montre les enregistrements audio d’accompagnement enregistrés pour les instances de l’ensemble validé.

p03-02.png

Figure 2 : Similaire à la figure 1, l'axe des y montre le nombre de phrases et l'axe des x montre les audios enregistrés pour les phrases. Dans ce cas, en plus du nombre de clips qui ont été validés, nous incluons ceux qui ont été invalidés et ceux qui doivent encore être validés.

p03-03.png

Figure 3 : Le diagramme circulaire montre le pourcentage d'audios qui ont été validés, invalidés - ont reçu deux ou plusieurs votes négatifs - ou qui n'ont pas encore été validés (c'est-à-dire non validés) dans la version 16 de l'ensemble de données MCV Kiswahili.

## 3.1.2 Validation des phrases

Ces phrases doivent ensuite passer par un processus de validation. Chaque langue peut avoir des exigences légèrement différentes pour la validation des phrases. Certains critères de révision généraux incluent la vérification que l'orthographe et la grammaire d'une phrase sont correctes, qu'elles sont naturelles et conversationnelles (la phrase doit être facile à lire), qu'il n'y a pas d'utilisation d'abréviations ou d'acronymes et qu'il n'y a pas de chiffres dans le texte source. Ceux-ci devraient tous être écrits dans leur intégralité et sous forme de texte pour éviter toute ambiguïté lors de la lecture à haute voix. Chaque phrase nécessite au moins 2 votes positifs pour être ajoutée sur la plateforme MCV pour les contributions vocales.

## 3.1.3 Collection d'enregistrements audio

Les contributeurs peuvent choisir la fonction « Parler » sur la plate-forme MCV, où une seule phrase à la fois est affichée et le contributeur est invité à s'enregistrer en la lisant à voix haute. Les nouvelles phrases, celles qui n’ont pas encore d’enregistrement associé, sont prioritaires sur la plateforme. Une fois que chaque phrase a au moins un enregistrement associé, les phrases commencent alors à être relues en boucle. Si les contributions vocales arrivent plus rapidement que les contributions textuelles, certaines phrases auront plus d'un accompagnement audio. La plate-forme suit les phrases pour lesquelles un contributeur individuel a déjà enregistré un audio, à condition qu'il soit connecté. Ils ne contribueront donc idéalement qu’à un seul enregistrement audio par phrase. Dans le cas où un contributeur « super » fournit un audio pour l'ensemble du corpus de texte sous-jacent, on commencera alors à lui présenter des phrases pour l'élicitation de la parole pour lesquelles il a déjà enregistré un audio. Il est donc possible qu'une seule phrase ait plus d'un audio accompagnant, fourni par différents locuteurs. Il est également possible, bien que rare, qu'il y ait des doublons d'un locuteur individuel contribuant plus d'un audio à une seule phrase. Ces caractéristiques de la plateforme ont un impact sur les caractéristiques de l’ensemble de données, en termes de création d’opportunités de répétition. Dans notre travail de collecte de données pour le Kiswahili, nous avons rencontré des difficultés importantes pour accéder aux données textuelles au début du projet. Nos efforts de collecte de texte se déroulaient simultanément avec les efforts de la communauté pour contribuer et valider les audios. Nous nous sommes rapidement retrouvés avec jusqu'à 30 audios par phrase pour les textes qui ont été ensemencés sur la plate-forme au tout début comme en témoigne la figure 2, qui montre le nombre de répétitions dans toutes les phrases disponibles et leurs audios d'accompagnement et la figure 1, qui montre le nombre de répétitions dans le sous-ensemble validé de l'ensemble de données.

## 3.1.4 Validation des enregistrements audio

Les contributeurs peuvent choisir la fonction « Écouter » où ils seront invités à écouter des audios déjà enregistrés et à les valider, en leur donnant un pouce vers le haut, ou les invalider, en leur donnant un pouce vers le bas, selon que les audios correspondent ou non aux critères de révision fournis. Cela comprend l'écoute pour s'assurer que le contenu de l'audio s'aligne avec le texte d'accompagnement, que le locuteur est suffisamment audible et qu'il n'hésite pas ou ne bégaie pas. Cette validation est importante lors de la production d'un corpus de reconnaissance automatique de la parole, car elle aura un impact direct sur la qualité des modèles produits. Si la transcription et l'enregistrement audio ne sont pas exacts, le modèle devient moins susceptible d'être précis. Ce travail de validation est basé sur le crowdsourcing et se déroule dans le cadre d’événements communautaires. Les participants ne sont donc pas des linguistes formés ou des professionnels de la langue pour la plupart, ils sont des locuteurs natifs de la langue. Compte tenu de la diversité des locuteurs de Kiswahili et des différents accents disponibles, il est important d'organiser un groupe diversifié de validateurs pour s'assurer que cette diversité est maintenue dans l'ensemble de données organisé pour l'apprentissage automatique. Nous avons constaté que la validation vocale n’est pas aussi populaire que les contributions vocales dans nos activités communautaires. Cela a abouti à seulement 48,2 % de notre jeu de données ayant subi une validation (37 % validés et 11,2 % invalidés), selon la version MCV 16. Il s'agit d'environ 400 heures de données considérées comme aptes à l'utilisation, c'est-à-dire validées, par rapport aux 1081 heures disponibles. En raison des préoccupations concernant la qualité des données non validées, nous n'utilisons que les données validées et plus de la moitié des données disponibles est laissée inutilisée. La figure 3 montre le taux de validation des données en kiswahili dans la version 16 du MCV.

## 3.2 Prétraitement des données

Le jeu de données en Kiswahili sur MCV 16 est fourni avec sept fichiers :

validated.tsv - contient des informations sur les audios qui ont été validés, c'est-à-dire qui ont reçu au moins 2 votes positifs

reported.tsv - contient des informations sur les phrases qui ont été signalées comme ayant une erreur grammaticale ou d'orthographe, ayant un langage offensant, ayant une langue différente ou étant difficile à prononcer

invalidated.tsv - contient des informations sur les audios ayant reçu au moins 2 votes négatifs, et moins de deux votes positifs

other.tsv — contient des informations sur les audios qui n'ont été ni validés ni invalidés

train.tsv - contient la liste des audios inclus dans les données d'entraînement

dev.tsv - contient la liste des audios inclus dans les données de développement utilisées pour valider l'apprentissage du modèle pendant l'entraînement

test.tsv - contient la liste des audios inclus dans les données de test

Dans ce travail, nous créons nos propres partitions expérimentales au lieu d'utiliser les partitions d'entraînement, de développement et de test fournies avec MCV. Nous prenons la décision d'utiliser uniquement les instances qui ont été validées, c'est-à-dire celles qui sont répertoriées dans le fichier validated.tsv comme ayant été examinées et vérifiées par des locuteurs du kiswahili. Il y a environ 400 heures de données validées dans l'ensemble de données Kiswahili.

Nous filtrons plusieurs sous-ensembles qui ont été créés spécifiquement aux fins de l'évaluation de certains groupes démographiques. Ce sont des données pour les dialectes et les variantes qui sont étroitement liés au Kiswahili: Kiunguja, Kibajuni, Kimakunduchi, Kimvita, Kipemba, Kitumbatu et Kiswahili cha Bara ya Tanzania (Kiswahili de la Tanzanie intérieure). Ces sous-ensembles ont été développés en travaillant avec des linguistes et des experts en langues, des travaux qui ont été documentés (Siminyu et al., 2022).

Nous avons examiné le dépôt CorporaCreator existant, un outil en ligne de commande pour créer des corpus Mozilla Common Voice à utiliser dans ce travail, cependant il n'offrait pas la flexibilité nécessaire pour constituer nos propres ensembles d'évaluation, en particulier pour déterminer leur taille. Nous avons constaté que bien qu'il soit utile de pouvoir sélectionner le nombre de répétitions audio incluses dans l'ensemble d'entraînement, cela change la composition des ensembles de développement et de test dans chaque cas, un comportement qui rend le premier ensemble d'expériences de ce travail incomparable. Nous avons donc choisi de créer nos propres systèmes d'écriture pour le prétraitement des données.

Nous avons divisé nos données en 3 ensembles, un ensemble d'entraînement, un ensemble de développement et un ensemble de test, dans le ratio 60:20:20.

Dans la constitution de nos ensembles d'entraînement, de développement et de test, nous prenons en compte plusieurs facteurs :

Que tous les audios correspondant à une seule phrase ne doivent apparaître que dans un seul ensemble

Que tous les audios fournis par un seul locuteur se trouvent également tous dans un seul ensemble

Là où un seul locuteur peut avoir contribué à une phrase individuelle plus d'une fois, nous supprimons les instances dupliquées

## 4 Expériences

## 4.1 Expérience 1 : Compromis entre plus de données et moins de répétitions

Dans la première série d'expériences, nous considérons un compromis dans la constitution de l'ensemble d'entraînement. D'une part, une augmentation de la répétition audio, en relation avec une seule phrase, crée plus de données d'apprentissage. D'autre part, la répétition des enregistrements audio relative à une phrase individuelle peut diminuer les performances du modèle de sortie en raison d'un surapprentissage. Nous augmentons le rapport texte à audio selon une progression géométrique jusqu'au nombre maximal de répétitions disponibles, dans ce cas 16, dans l'intention de tracer une courbe qui peut visualiser les résultats et déterminer s'il existe un point où plus de données et plus de répétitions entraînent une dégradation des performances des modèles de sortie. Les données sont constituées dans les paramètres suivants;

1:1 - chaque phrase avec 1 enregistrement audio accompagnant

1:2 - chaque phrase avec 2 enregistrements audio accompagnants

1:4 - chaque phrase avec 4 enregistrements audio accompagnants

1:8 - chaque phrase avec 8 enregistrements audio accompagnants

1:16 - chaque phrase avec 16 enregistrements audio accompagnants

Nous utilisons la boîte à outils Coqui AI Speech-to-Text (STT) pour ces expériences. L'architecture STT de Coqui consiste en un réseau de neurones artificiels récurrent (RNN) avec 5 couches cachées, où les trois premières et la cinquième couches sont non récurrentes et utilisent une fonction d'activation rectifiée linéaire (ReLu) tronquée, tandis que la quatrième couche est une couche récurrente bidirectionnelle. La fonction de perte CTC est utilisée par le réseau. Le système est intégré avec un modèle de langage N-gramme. Pour identifier les réglages des hyperparamètres idéaux, nous exécutons plusieurs itérations de l'expérience avec une correspondance 1:1 des données avec les réglages suivants :

-n_hidden: 1024, 2048, 5024

-reduce_lr_on_plateau: true

-plateau_epochs: 10

-plateau_reduction: 0.025, 0.05, 0.1

-early_stop: true

-es_epochs: 25

-es_min_delta: 0.01, 0.02, 0.05

-dropout_rate: 0.3

-époques : 60 (pour notre recherche d'hyper-paramètres)

Une fois que nous avons sélectionné les hyperparamètres idéaux pour notre expérience, nous effectuons des sessions d'entraînement avec les différents réglages de ratio phrase à audio ; 1:1, 1:2, 1:4, 1:8 et 1:16. Nous utilisons ensuite le meilleur score comme base de référence pour notre deuxième série d'expériences.

## 4.2 Expérience 2 : Augmentation de données pour plus de données

Dans cet ensemble d'expériences, nous souhaitons en outre explorer des méthodes qui nous permettent d'utiliser au maximum les données disponibles, malgré la répétition. Nous explorons l'utilisation de méthodes de synthèse de données audio pour augmenter les répétitions ultérieures d'enregistrements audio par rapport à une phrase individuelle. Les augmentations suivantes sont appliquées aux répétitions de l’enregistrement audio :

L'augmentation de la hauteur tonale décale la hauteur tonale d'une forme d'onde en la mettant à l'échelle sur l'axe des fréquences. En modifiant la hauteur, nous tentons d'ajouter à la variété des "locuteurs" dans le jeu de données, (Bellettini et Mazzini, 2008) en particulier en ce qui concerne l'âge étant donné la tendance des données disponibles vers des locuteurs plus jeunes (Shahnawazuddin et al., 2020).

L'augmentation de tempo modifie la vitesse de lecture en mettant à l'échelle la forme d'onde le long de l'axe temporel. Cela aidera nos modèles à devenir robustes aux locuteurs ayant des taux d'élocution variables (Ko et al., 2015).

L'augmentation par masquage de fréquence met à zéro (silence) des intervalles de fréquence au sein des échantillons augmentés à des fréquences aléatoires. Cela aide le modèle à être robuste lorsqu'il rencontre du bruit de fond et d'autres interférences dans les audios (Park et al., 2019)

L'augmentation par masquage temporel met à zéro (silence) des intervalles de temps au sein des échantillons augmentés à des positions aléatoires. Cela ajoute de la variété de manière similaire au masquage de fréquence, en rendant les modèles robustes aux bruits de fond et aux interférences (Park et al., 2019).

Pour cette expérience, nous utilisons les données du paramétrage "1:4" (1 phrase avec 4 enregistrements audio accompagnants) et les résultats de la première expérience comme référence, car ce paramétrage représente une quantité acceptable de répétition avant que les données supplémentaires ne deviennent bruyantes.

p06-01.png

Figure 4 : Les taux d'erreur de caractères et les taux d'erreur de mots pour les différents réglages du rapport entre les phrases et les enregistrements audio. Ceux-ci diminuent régulièrement avec l'augmentation de la répétition jusqu'à ce que vous atteigniez le réglage 1:8, après quoi il y a une augmentation.

Dans ce montage expérimental, étant donné 4 enregistrements audio relatifs à une phrase, nous faisons varier le ratio des enregistrements audio originaux aux enregistrements audio augmentés comme suit :

3:1 - 3 audios sous leur forme originale et l'enregistrement audio final est augmenté. Dans ce cas, 25 % des données sont augmentées.

2:2 - 2 audios sous leur forme originale et 2 de leurs répétitions ultérieures sont augmentés. Dans ce cas, 50 % des données sont augmentées.

1:3 - 1 audio est sous sa forme originale et 3 des répétitions suivantes sont augmentées. Dans ce cas, 75 % des données sont augmentées.

La boîte à outils STT de Coqui IA a mis en œuvre un pipeline de prétraitement avec diverses techniques d'augmentation. Cette fonctionnalité nous permet de définir une valeur de probabilité pour chaque augmentation utilisée. Nous utilisons donc les valeurs 0,25 pour atteindre le réglage "3:1", 0,5 pour atteindre le réglage "2:2" et 0,75 pour atteindre le "1:3"

Nous utilisons les hyperparamètres idéaux sélectionnés dans l'expérience 1 pour exécuter nos expériences.

## 5 Résultats

La figure 4 montre les résultats de la première série d'expériences dans la section 4.1. Il montre les WER et les CER pour les différents paramètres expérimentaux du ratio 'phrase à audio', c'est-à-dire 1:1, 1:2, 1:4, 1:8 et 1:16. On observe une diminution régulière des WER et des CER, ce qui est conforme à notre attente selon laquelle, avec plus de données, la performance globale des modèles s'améliore. Ceci est vrai jusqu'au réglage 1:8, lorsque nous arrivons au réglage 1:16, les performances se détériorent. Cette dégradation de la performance peut indiquer la quantité de répétition acceptable, démontrant que 16 instances audio de la même phrase sont trop nombreuses malgré la variabilité supplémentaire introduite par chaque audio ultérieur lu par un locuteur différent. L'interrogation de la quantité de données dans chaque réglage révèle que la différence entre les réglages 1:4 et 1:8 est de 19 heures, tandis que celle entre les réglages 1:8 et 1:16 est de 0,6 heure, comme le montre la figure 5. En examinant les instances en double, nous avons trouvé des preuves de bruit. Les audios inclus comme dupliqués au-delà de la quatrième et de la huitième instance étaient susceptibles d'avoir reçu à la fois des votes positifs et négatifs lors du processus de validation, par exemple 2 votes positifs et 1 vote négatif, 4 votes positifs et 3 votes négatifs.

Tableau 1 : Le CER obtenu ainsi que le changement en pourcentage (indiqué par ∆) par rapport à la référence lorsque 25 %, 50 % et 75 % des données sont augmentées à l'aide d'augmentations du masque de fréquence, du masque temporel, du tempo et de la hauteur tonale.

p07-01.png

p07-02.png

Figure 5 : La quantité de données, en termes d'heures, contenue dans chacun des paramètres de « ratio phrase à audio » dans les expériences de la section 4.1

Nous avons ensuite utilisé les résultats du paramétrage expérimental 1:4 comme score de référence pour la comparaison dans le second ensemble d'expériences afin d'exclure ces instances controversées.

Les résultats de la deuxième expérience sont présentés dans le tableau 1. Nous constatons que l'augmentation du masque de fréquence a systématiquement conduit à une amélioration de jusqu'à 2,4% de la CER par rapport au score de base obtenu dans la première expérience. Cela est probablement dû à la grande variation des paramètres acoustiques représentés dans les données, étant donné que cet ensemble de données est collecté par les communautés. Il est probable que l'augmentation par masquage de fréquence conduit à l'annulation du bruit dans les échantillons audio, permettant au modèle d'apprendre davantage à partir de la parole à transcrire.

L'augmentation du masque temporel a conduit à une amélioration des performances lorsque 25 % et 75 % du jeu de données sont augmentés, jusqu'à 4,2 %, mais une diminution des performances lorsque 50 % du jeu de données est augmenté. Similaire au masque de fréquence, le masque de temps conduit à la mise à zéro des pas de temps qui contiennent éventuellement du bruit.

L'augmentation du tempo n'a conduit à une amélioration que lorsque 50 % du jeu de données est augmenté et l'augmentation de la hauteur n'a conduit à aucune augmentation des performances, mais a montré une diminution spectaculaire de -224,42 % lorsque 25 % du jeu de données est augmenté. L'axe des fréquences a été mis à l'échelle par un facteur de hauteur de 0,1 à 0,3, ce qui implique un abaissement significatif de la hauteur bien en dessous de l'original, produisant des audios à la tonalité grave et probablement inintelligibles. Une meilleure approche aurait été de modifier progressivement la hauteur par octave, c'est-à-dire 0,5 pour la faire baisser d'une octave, 0,25 pour la faire baisser de deux octaves et 2,0 pour relever la hauteur d'une octave.

Il n'y a pas de gains de performance cohérents dans l'un des paramètres d'augmentation des données (25 %, 50 % ou 75 %), ce qui nous amène à conclure une fois de plus que le choix du bon type d'augmentation en fonction des données en question est plus pertinent. Globalement, nous avons déterminé que disposer de plus de données, malgré les répétitions, peut être utile et que le choix d'une technique d'augmentation des données appropriée peut ajouter une plus grande variation dans le jeu de données, le rendant plus utile.

## 6 Travaux futurs

Compte tenu de la difficulté à identifier les sources de données textuelles en kiswahili, les travaux futurs pourraient explorer des méthodes de sélection des données pour les énoncés vocaux et/ou les données textuelles. Cela pourrait aider à éliminer les redondances dans les données et permettre une collecte de données textuelles mieux ciblée, puis une collecte de données vocales pour les langues à faibles ressources. De plus, comme il existe beaucoup de données disponibles que nous n'avons pas pu utiliser en raison du manque de validation, nous encourageons les efforts continus de la communauté pour valider ces données. Une limite de ce travail est que les expériences ont été réalisées sur un seul jeu de données et une seule langue, le travail bénéficierait d'une extension à des langues et jeux de données supplémentaires comme preuve de généralisabilité à des contextes supplémentaires. Enfin, étant donné la disponibilité de données pour les dialectes et les variantes étroitement liés au swahili, il serait intéressant de voir comment le système développé fonctionne lorsqu'il est évalué sur la parole de ces dialectes et variantes.

## 7 Conclusions

Dans cet article, nous avons articulé la méthode de collecte de données pour la parole lue dans MCV et mis en évidence la contrainte d'avoir de nombreux énoncés audio enregistrés à partir d'une seule phrase écrite lors de la construction d'un ensemble d'entraînement ASR.

Pour évaluer combien de répétition de phrase est permise, nous avons entraîné plusieurs modèles ASR sur des données Kiswahili en utilisant différents rapports de phrase à l'enregistrement audio, constatant qu'un rapport de 1:8 est optimal, avec une performance décroissante à 1:16. En outre, nous avons effectué plusieurs formes d'augmentation audio, démontrant quelques petites améliorations dans le CER pour l'augmentation du masque temporel (amélioration de 4,20%) à une augmentation de 25% et l'augmentation du tempo (amélioration de 3,36%) à une augmentation de 50%.

Le point clé à retenir pour les praticiens de la reconnaissance automatique de la parole, en particulier ceux travaillant avec des langues sous-dotées ayant des données de parole limitées, est qu'il est utile d'inclure des phrases répétées dans l'ensemble d'entraînement, cependant le choix de l'optimum d'augmentation audio est probablement dépendant du contexte.

## Remerciements

## Notes

1 Cette recherche a été menée alors que les auteurs - Kathleen Siminyu, Rebecca Ryakitimbo, Britone Mwasaru et Chenai Chair - étaient affiliés à la Mozilla Foundation.

2 Le swahili gagne en popularité dans le monde https://africarenewal.un.org/en/magazine/swahili-gaining-popularity-globally

3 Ensemble de données Mozilla Common Voice Kiswahili https://commonvoice.mozilla.org/sw/datasets

4 Licences Creative Commons https://creativecommons.org/about/cclicenses/

5 Accord de contribution Common Voice pour les œuvres préexistantes https://drive.google.com/file/d/1Afxtf0L5Xumn8OCG3G1-EDJ9iFLByICs/view?usp=sharing

6 Common Voice, Hekaya Arts Initiative annoncent les gagnants du concours d'écriture kiswahili https://foundation.mozilla.org/en/blog/common-voice-hekaya-arts-initiative-announce-kiswahili-writing-competition-winners/

7 Le festival Common Voice Kiswahili rassemble la communauté pour développer un ensemble de données https://foundation.mozilla.org/en/blog/common-voice-kiswahili-festival-brings-community-together-to-grow-dataset/

8 CorporaCreator Référentiel Github https://github.com/common-voice/CorporaCreator

9 Dépôt Github de Coqui STT https://github.com/coqui-ai/STT

## Références

Alëna Aksënova, Daan van Esch, James Flynn, and Pavel Golik. 2021. How might we create better benchmarks for speech recognition? In Proceedings of the 1st Workshop on Benchmarking: Past, Present and Future, pages 22–34.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Henretty, Michael Kohler, Josh Meyer, Reuben Morais, Lindsay Saunders, Francis M Tyers, and Gregor Weber. 2019. Common voice: A massively-multilingual speech corpus. arXiv preprint arXiv:1912.06670.

Anton Batliner, Stefan Steidl, and Elmar Nöth. 2008. Releasing a thoroughly annotated and processed spontaneous emotional database: the fau aibo emotion corpus.

Carlo Bellettini and Gianluca Mazzini. 2008. Reliable automatic recognition for pitch-shifted audio. In 2008 Proceedings of 17th International Conference on Computer Communications and Networks, pages 1–6. IEEE.

Eric Brill. 2003. Processing natural language without natural language processing. In International Conference on Intelligent Text Processing and Computational Linguistics, pages 360–369. Springer.

Alon Halevy, Peter Norvig, and Fernando Pereira. 2009. The unreasonable effectiveness of data. IEEE intelligent systems, 24(2):8–12.

Uday Kamath, John Liu, James Whitaker, Uday Kamath, John Liu, and James Whitaker. 2019. Automatic speech recognition. In Deep Learning for NLP and Speech Recognition, pages 369–404. Springer.

Tom Ko, Vijayaditya Peddinti, Daniel Povey, and Sanjeev Khudanpur. 2015. Audio augmentation for speech recognition. In Proc. Interspeech 2015, pages 3586–3589.

Katri Leino et al. 2015. Maximum a posteriori for acoustic model adaptation in automatic speech recognition. Master's thesis.

Roger K Moore. 2003. A comparison of the data requirements of automatic speech recognition systems and human listeners. In INTERSPEECH, pages 2581–2584.

Vassil Panayotov, Guoguo Chen, Daniel Povey, and Sanjeev Khudanpur. 2015. Librispeech: an asr corpus based on public domain audio books. In 2015 IEEE international conference on acoustics, speech and signal processing (ICASSP), pages 5206–5210. IEEE.

Daniel S Park, William Chan, Yu Zhang, Chung-Cheng Chiu, Barret Zoph, Ekin D Cubuk, and Quoc V Le. 2019. Specaugment: A simple data augmentation method for automatic speech recognition. arXiv preprint arXiv:1904.08779.

Vineel Pratap, Qiantong Xu, Anuroop Sriram, Gabriel Synnaeve, and Ronan Collobert. 2020. Mls: A large-scale multilingual dataset for speech research. arXiv preprint arXiv:2012.03411.

Ilyes Rebai, Yessine BenAyed, Walid Mahdi, and Jean-Pierre Lorré. 2017. Improving speech recognition using data augmentation and acoustic model fusion. Procedia Computer Science, 112:316–322.

Stuart J Russell and Peter Norvig. 2010. Artificial intelligence a modern approach. London.

S Shahnawazuddin, Nagaraj Adiga, Hemant Kumar Kathania, and B Tarun Sai. 2020. Creating speaker independent asr system through prosody modification based data augmentation. Pattern Recognition Letters, 131:213–218.

Kathleen Siminyu, Kibibi Mohamed Amran, Abdulrahman Ndegwa Karatu, Mnata Resani, Mwimbi Makobo Junior, Rebecca Ryakitimbo, and Britone Mwasaru. 2022. Corpus development of kiswahili speech recognition test and evaluation sets, preemptively mitigating demographic bias through collaboration with linguists. In Proceedings of the Fifth Workshop on the Use of Computational Methods in the Study of Endangered Languages, pages 13–19.

Benjamin V Tucker and Yoichi Mukai. 2023. Spontaneous Speech. Cambridge University Press.

Nitin Washani and Sandeep Sharma. 2015. Speech recognition system: A review. International Journal of Computer Applications, 115(18).

Xue Ying. 2019. An overview of overfitting and its solutions. In Journal of physics: Conference series, volume 1168, page 022022. IOP Publishing.

Rodolfo Zevallos, Nuria Bel, Guillermo Cámbara, Mireia Farrús, and Jordi Luque. 2022. Data augmentation for low-resource quechua asr improvement. arXiv preprint arXiv:2207.06872.

Yuanyuan Zhang, Aaricia Herygers, Tanvina Patel, Zhengjun Yue, and Odette Scharenborg. 2023. Exploring data augmentation in bias mitigation against non-native-accented speech. In 2023 IEEE Automatic Speech Recognition and Understanding Workshop (ASRU), pages 1–8. IEEE.
