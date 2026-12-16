> Machine translation (fr) of "Advancing African NLP: UDMorph and flexiPipe" by Maarten Janssen, https://aclanthology.org/2026.africanlp-main.13/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Faire avancer le NLP en Afrique: UDMorph et flexiPipe

Maarten Janssen

**Affiliations**  
Maarten Janssen  
UFAL, Faculty of Mathematics and Physics  
Charles University, Czechia  


## Résumé

Dans cet article, nous présentons certaines de nos récentes initiatives visant à fournir des pipelines de traitement automatique du langage naturel (NLP) de référence pour les langues africaines. Il s'agit notamment d'une infrastructure appelée UDMorph pour rendre les données d'entraînement compatibles UD disponibles pour les ressources qui n'ont pas de relations de dépendance, et d'un package Python appelé flexiPipe pour exécuter facilement un pipeline NLP dans divers outils NLP à l'aide d'un front-end uniforme, y compris les modèles fournis par UDMorph. flexiPipe fournit également une normalisation Unicode, une fonctionnalité souvent négligée qui a un impact significatif sur le NLP africain. flexiPipe fournit actuellement un pipeline NLP pour 33 langues africaines, une augmentation significative par rapport à la poignée de modèles actuellement facilement accessibles. Et UDMorph est conçu pour faciliter la fourniture de données d'entraînement pour plus de langues.

## 1 Introduction

Dans cet article, nous décrivons un ensemble de nos initiatives récentes visant à élargir l'ensemble des langues pour lesquelles des techniques de TALN sont disponibles. L'accent est mis sur les pipelines traditionnels de TALN tels que le balisage, l'analyse, la lemmatisation, le NER, l'analyse des sentiments, etc., et non sur la création de modèles LLM pour un large éventail de langues. Ces initiatives ne visent pas spécifiquement les langues africaines, mais les langues du monde entier. Cependant, avec environ 30% de toutes les langues vivantes étant africaines, alors que seulement un petit pourcentage d'entre elles ont un quelconque type de soutien de TALN, les langues africaines jouent naturellement un rôle important dans ces initiatives.

Les ressources NLP sont organisées autour de l'initiative Universal Dependencies (UD), l'initiative derrière probablement la plus grande avancée dans la fourniture de données NLP pour plus de langues, en tandem avec des projets informatiques qui utilisent ces données pour créer des outils NLP. Le statut de la prise en charge du TAL pour les langues africaines est exemplifié par UD : parmi les 339 banques d'arbres incluses dans la version 2.17 de UD, seules 16 concernent les langues africaines, dont 2 pour des langues historiques (égyptien et copte), et 4 pour le haoussa, ce qui signifie que seules 12 langues africaines actuelles sont représentées. De plus, la majorité de celles-ci ne sont pas encore assez grandes ou assez achevées pour être utilisées pour l'entraînement en TAL, et sur les 169 modèles pour 92 langues fournis par UDPipe, seulement 2 concernent des langues africaines : l'afrikaans et le wolof. Avec plus de 2000 langues vivantes en Afrique, cela signifie qu'actuellement, un pipeline de TAL existe pour seulement 0,1 % des langues africaines.

Dans cet article, nous nous concentrons sur deux initiatives qui apportent certaines avancées dans le soutien aux langues africaines en TALN : UDMorph, une infrastructure pour les ressources TALN, et flexiPipe, un package Python pour faciliter le traitement TALN pour de nombreuses langues que nous avons récemment développé. flexiPipe fournit actuellement 33 langues africaines (voir tableau 2, indiquant soit le support UD complet, soit le POS uniquement), en s’appuyant principalement sur les ressources fournies par Masakhane (Dione et al., 2023) et SADilaR (Mabuya et al., 2020). Après avoir présenté ces deux projets, nous discutons de certains problèmes avec les modèles actuels en termes de précision, et d'une perspective sur la façon d'améliorer potentiellement cela à l'avenir. Et nous démontrons comment ces outils ensemble peuvent aider à créer une augmentation rapide du nombre de langues africaines pour lesquelles un soutien TALN est disponible.

## 2 Ressources multilingues

Nous avons travaillé sur diverses initiatives pour fournir des ressources de TAL pour autant de langues que possible. L'objectif de ceci est triple : fournir des données d'apprentissage de TAL, des outils, et des données annotées et recherchables. Comme mentionné dans l'introduction, ces initiatives ne visent pas spécifiquement les langues africaines, mais en raison du soutien actuel en TAL et du grand nombre de langues en Afrique, les langues africaines jouent naturellement un rôle important. Ces trois objectifs sont interdépendants : nous visons à localiser et à créer des données d'entraînement pour le TAL, principalement dans le but de fournir des modèles de TAL dans autant de langues que possible. Et un objectif principal de ces modèles de TAL est d'annoter des ressources massivement multilingues, afin de fournir des ressources pour des études linguistiques ainsi que des services de TAL orientés vers la communauté.

Un objectif actuel est de fournir des versions annotées de tous les textes de StoryWeaver, un site web de l'éditeur indien Pratham Books, qui propose 68 000 histoires pour enfants dans 382 langues. StoryWeaver a un fort accent sur les langues indiennes, mais l'une des ressources utilisées pour lancer le projet était le projet African StoryBook, qui contient environ 14 000 histoires dans 270 langues, principalement, mais pas exclusivement, des langues africaines.

## 2.1 UDMorph

UDMorph (Janssen, 2024) est une initiative visant à fournir une infrastructure qui suit la configuration des Universal Dependencies, mais pour des ressources sans relations de dépendance, qui respectent cependant les directives UD pour la lemmatisation et l'étiquetage. Comme UD, il fournit des référentiels avec des données d'entraînement au format CoNLL-U. Mais elle offre également un environnement pour aider à construire des données d'entraînement pour de nouvelles langues de manière guidée, et fournit des modèles entraînés sur les données d'entraînement qui peuvent être téléchargés ou utilisés comme un service REST.

La première source majeure de données marquées POS compatibles avec UD provient de diverses initiatives de la communauté Masakhane, telles que KenPos (Indede et al., 2022) et MasakhaPOS. Toutes ces ressources ont été converties au format utilisé par UDMorph, et peuvent être utilisées comme corpus annotés recherchables, comme données d'entraînement téléchargeables au format UD, ou comme modèles entraînés dans l'interface graphique en ligne ou le service REST. Les données Masakhane ne fournissent que des étiquettes POS, donc les modèles entraînés sur ces données ne fournissent pas de lemmatisation.

La deuxième source majeure est le service Web CTexT NCHLT qui fournit divers pipelines de traitement automatique du langage naturel pour toutes les langues officielles d'Afrique du Sud. Ce service ne produit pas nativement les données dans un format compatible avec UD, mais UDMorph assure une traduction à la volée entre le jeu d'étiquettes utilisé par CTexT et UD, pour produire des résultats presque entièrement compatibles avec UD.

La troisième source majeure sont les treebanks UD officiels qui ne sont pas actuellement inclus dans l'entraînement de UDPipe ou Stanza (Qi et al., 2020), puisque les données ne sont soit pas encore assez volumineuses pour atteindre un analyseur syntaxique fiable, soit pas encore entièrement divisées en parties entraînables. Puisque l'étiquetage est une tâche moins coûteuse en calcul que l'analyse syntaxique, de nombreux treebanks exclus peuvent être utilisés pour produire des étiqueteurs et des lemmatiseurs adéquats.

## 2.2 flexiPipe

flexiPipe est un paquet Python open-source que nous avons récemment publié, destiné à faciliter l'utilisation de divers taggers, analyseurs et autres pipelines NLP existants en fournissant un front-end uniforme qui peut exécuter des processus à travers un certain nombre de backends différents d'une manière uniforme. Cela inclut des services REST comme UDPipe2 et UDMorph, des packages Python comme Stanza, fasttext, les modèles transformeur HuggingFace et SpaCy, et des outils en ligne de commande (anciens) comme TreeTagger (Schmid, 1994) et UDPipe1. Et il contient un tagger basé sur Viterbi appelé flexitag, qui est une réimplémentation de NeoTag (Janssen, 2012). Le package a une conception modulaire qui facilite l'ajout de backends supplémentaires, qui peuvent également être créés en tant que packages indépendants. Par exemple, il existe un backend pour Flair, mais comme flair ne fournit actuellement pas de modèles pour autre chose que l'anglais et est relativement lourd, il ne fait pas partie du dépôt flexiPipe, mais est fourni en tant que package indépendant qui peut installer un backend supplémentaire pour flexiPipe. Cela facilite l'inclusion de nouveaux outils de TALN dans un monde où les algorithmes changent rapidement.

flexiPipe est conçu pour une utilisation facile, afin que vous puissiez simplement utiliser une commande simple comme :

$ flexipipe 'This is a short test of a short English sentence.'

et le système détectera automatiquement la langue comme étant l'anglais, cherchera un pipeline TAL pour l'anglais et produira la sortie étiquetée au format CoNLL-U. Mais vous pouvez également contrôler le comportement en sélectionnant explicitement un backend et/ou un modèle, en fournissant manuellement la langue pour vous assurer que la bonne langue est utilisée, et en spécifiant les tâches à effectuer (lemmatisation, étiquetage, analyse syntaxique, reconnaissance d'entités nommées) et le format de sortie. Lorsque demandé, le système téléchargera automatiquement les modèles s'il existe un modèle disponible pour la langue/backend. Entre les différents backends, flexiPipe fournit actuellement un pipeline NLP pour 154 langues différentes, qui comprend 33 langues africaines modernes comme indiqué dans le tableau 2. Comme on peut le voir, en raison des sources de données, la plupart de ces modèles ne fournissent qu'une étiquette POS. La liste des modèles disponibles pour chaque backend est fournie via un dépôt Git, qui peut également héberger des modèles entraînés dans flexiPipe, ou dans l'un des backends qu'il fournit. flexiPipe extrait les données de ce référentiel, pour s'assurer que la liste des modèles disponibles reste toujours à jour.

En plus du traitement NLP, flexiPipe fournit également une commande d'étiquetage uniforme pour divers backends, y compris UDPipe1, SpaCy, fasttext et Stanza. Il suffit de fournir le chemin vers le dossier contenant les données d'entraînement, et de spécifier la langue et le nom du modèle, ainsi que le backend à utiliser, et le système entraînera un modèle dans ce backend. Vous pouvez donc entraîner un modèle dans différents backends avec exactement la même commande :

$ flexipipe train -backend fasttext -train-data /path/to/conllu -name my-swahili -language swa

Une fois entraîné, le modèle sera directement disponible pour une utilisation locale. Cela rend très facile d'entraîner de nouveaux modèles et de les essayer dans plusieurs backends pour voir quelle méthode fonctionne le mieux pour les données d'entraînement. Le système vérifiera automatiquement quelles données sont fournies dans l'ensemble de données et entraînera les tâches appropriées dans le modèle (étiquetage, lemmatisation, analyse).

Enfin, flexiPipe dispose d'un testeur de banc d'essai intégré, ce qui permet d'essayer facilement d'entraîner différents backends sur les mêmes données et d'obtenir une comparaison de la façon dont chaque backend fonctionne pour une langue et un jeu de données spécifiques. Bien que les commandes soient faciles, l'entraînement peut bien sûr prendre beaucoup de temps en fonction du backend et du matériel disponible.

flexiPipe est intégré dans la plate-forme de corpus TEITOK (Janssen, 2016), qui est utilisée pour divers projets portant sur des langues moins dotées en ressources et constitue le backend d'UDMorph (où flexiPipe lui-même est le backend TAL utilisé par UDMorph). flexiPipe peut directement annoter des fichiers TEI/XML tels qu'utilisés dans TEITOK, et de nouveaux modèles peuvent être entraînés sur des corpus TEITOK, de sorte qu'un modèle peut être utilisé en interne qui a été spécifiquement entraîné sur le corpus local, ce qui, pour les langues à ressources limitées ou les langues historiques, surpasse souvent les modèles prêts à l'emploi. Les modèles formés localement peuvent être facilement mis à disposition via le référentiel flexipipe-models. Cela signifie que flexiPipe fournit non seulement un pipeline NLP pour un grand nombre de langues, mais fournit également une infrastructure pour ajouter facilement des modèles pour de nouvelles langues.

## 3 Chute de l'exactitude et normalisation

UDPipe2 est actuellement le tagger et l'analyseur les plus performants pour de nombreuses langues. Selon les mesures officielles, le meilleur modèle entraîné sur UD2.17 (Latin-LLCT) obtient une exactitude de 99,78 %, et sur les 169 modèles, 18 modèles obtiennent plus de 99 %, 67 plus de 98 %, et seulement 12 modèles obtiennent moins de 90 %, le pire obtenant 83,82 %. Les deux seules langues africaines de la liste obtiennent les scores attendus dans cette liste : le wolof (95,29 %) et l'afrikaans (98,73 %).

Toutefois, ces exactitudes ne sont pas nécessairement des indicateurs de performance réels : elles sont mesurées en prenant un treebank uniforme, comme le treebank anglais EWT, qui est divisé en trois parties : 80 % pour l'entraînement, 10 % pour l'ajustement fin du modèle une fois qu'il est entraîné (dev), et 10 % pour tester l'exactitude finale du modèle. Puisque toutes les parties sont des parties équilibrées prises à partir du même projet, elles ont le même style, le même genre, les mêmes normes de transcription, etc. Cependant, si nous voulons utiliser l'étiqueteur sur un texte de style potentiellement différent, il y a une baisse d'exactitude : si nous testons le modèle entraîné sur le corpus arboré EWT pour l'anglais sur lui-même, nous obtenons une exactitude de 97,5 %, mais si nous le testons sur les autres corpus arborés anglais, les résultats sont plus bas, comme le montre le tableau 1, les colonnes indiquant le modèle utilisé, et les lignes le corpus arboré sur lequel il est testé. Comme vous pouvez le voir, la baisse d'exactitude entre les différents corpus arborés est notable, mais relativement modeste — le score le plus bas est obtenu lorsque le modèle entraîné sur les données orales d'apprenants est utilisé sur le petit corpus arboré ATIS, avec seulement 90,2 % d'exactitude — mais un modèle plus grand et plus équilibré comme EWT obtient au moins 94,8 % lorsqu'il est testé sur n'importe quel corpus arboré, y compris les données orales ESL. Cela signifie qu'un modèle comme english_ewt-ud-2.17-251125 peut être attendu pour étiqueter avec précision tout type de texte en anglais.

Cependant, pour d'autres langues, y compris de nombreuses langues africaines, le déclin est considérablement plus prononcé. Pour le yoruba, il existe deux ensembles d'entraînement : d'une part, les données d'entraînement fournies par le projet KenPos, qui fournit des UPOS pour un total de 43 598 jetons, et d'autre part, le treebank Yoruba-YTB de UD, qui fournit un treebank complet pour 8 243 jetons. Lorsqu'ils sont testés sur le corpus arboré sur lequel ils ont été entraînés, les deux modèles fonctionnent de manière adéquate : 98,1 % pour le plus petit modèle yor-ytb, et 98,5 % pour le modèle KenPos. Cependant, si nous testons directement le modèle KenPos sur le corpus arboré YTB, il n'obtient que 60,3 % ; et si nous testons le modèle YTB sur le jeu de données KenPos, il obtient un score encore plus bas : 46,2 %. Il existe divers facteurs qui peuvent être mis en avant comme causes possibles de cette grande baisse de précision. La première est que le YTB est la langue liturgique de la Bible, tandis que les données KenPos sont le yoruba moderne en grande partie à partir du Web. Le second est une différence d'orthographe : le YTB utilise toujours les tons, tandis que KenPos les utilise souvent mais pas toujours. Une troisième différence est une différence d'interprétation de la grammaire : le mot àwọn (le/cela) est décrit dans les grammaires traditionnelles comme un déterminant pluriel, et le corpus arboré YTB suit cette norme. Mais comme àwọn peut aussi être utilisé indépendamment, KenPos le traite comme un pronom. Ces différences de style, de dialecte, d'orthographe et de stratégie d'étiquetage ne peuvent pas être facilement résolues, et entraînent une baisse de précision beaucoup plus marquée. Prises ensemble, ces différences de style, de dialecte, d'orthographe et de stratégie d'étiquetage constituent une analyse qualitative des erreurs qui indique que les données et les incohérences d'annotation, plutôt que les limites purement modèles, sont la principale cause de la chute prononcée de l'exactitude.

p04-01.png

Tableau 1: Exactitude intermodèle des UPOS des modèles anglais

## 3.1 Normalisation Unicode

Cependant, il existe une différence entre les deux jeux de données yoruba qui est souvent négligée car elle n'apparaît pas en anglais : dans le corpus arboré YTB, les signes diacritiques sont stockés en tant que caractères UTF combinés (NFC), tandis que dans les données KenPos, ils sont stockés en tant que caractères séparés (NFD). Et cela n'est pas spécifique au yoruba, mais se produit dans de nombreuses langues avec des signes diacritiques, en particulier lorsque tous les caractères combinés n'existent pas en UTF - ce qui est le cas pour de nombreuses langues africaines. Cette différence dans la normalisation UTF signifie qu'en exécutant naïvement un benchmark, certaines choses sont comptées comme incorrectes alors qu'elles ne devraient pas l'être, puisque le résultat n'est qu'une différence dans la normalisation. Mais cela signifie également que les mots qui sont en principe connus à partir des données d'apprentissage sont néanmoins traités comme OOV lorsqu'ils sont envoyés dans le mauvais format au backend, ce qui affecte non seulement ces jetons, mais aussi leur contexte. C'est pourquoi flexiPipe garde la trace de la normalisation UTF utilisée dans chaque modèle, et envoie le texte dans ce format, et produit ensuite toujours le même format dans la sortie, en utilisant par défaut NFC, pour assurer la cohérence dans les tâches en aval. Si nous normalisons les données d'entraînement KenPos en NFC avant d'entraîner le modèle, puis normalisons également dans la comparaison de banc d'essai, le test du modèle KenPos contre le treebank YTB donne un taux d'exactitude de 66,2 % (contre 60,3 %), et le test inverse atteint 60,0 % (contre 46,2 %), ce qui entraîne une augmentation de 30 % de l'exactitude en normalisant simplement les diacritiques. Et il convient de noter que les erreurs incluent donc les cas où àwọn est marqué comme un PRON ou un DET, ce qui n'est pas réellement une erreur dans le résultat mais plutôt une différence de marquage intentionnelle, ce qui signifie que la performance réelle dans le monde réel est supérieure à cela (mais pas facilement quantifiable).

## 4 Conclusion

Les différents projets énumérés dans cet article, et en particulier UDMorph et flexiPipe, offrent un accès facile aux pipelines NLP pour beaucoup plus de langues que celles disponibles. Ce travail s'appuie sur et amplifie les contributions fondamentales de la communauté de traitement automatique du langage naturel (TALN) africaine, en particulier Masakhane et SADilaR, d'où proviennent toutes les données d'entraînement et les modèles, en fournissant l'infrastructure pour rendre leurs modèles facilement accessibles et utilisables. Il intègre les modèles entraînés sur ces données dans un pipeline facile à utiliser, rendant le traitement automatique des langues pour les langues africaines beaucoup plus accessible. Non seulement cela, mais il fournit également un cadre facile à utiliser pour créer de nouvelles données d'entraînement pour plus de langues (africaines), entraîner des modèles sur celles-ci dans un choix de différents backends, et avoir un endroit pour rendre ces modèles disponibles afin qu'ils puissent être utilisés aux côtés des nombreux modèles déjà disponibles. Ensemble, UDMorph et flexiPipe ont déjà permis le traitement NLP pour 33 langues africaines, soit 10 fois plus que les 3 langues fournies par UDPipe et Stanza ensemble.

Bien sûr, à l'ère actuelle où les grands modèles de langage dominent le paysage du TALN, le rôle des pipelines traditionnels de TALN pour la lemmatisation, l'étiquetage, l'analyse syntaxique, la reconnaissance d'entités nommées, etc. est moins important qu'auparavant, mais les pipelines traditionnels jouent encore un rôle important dans la création de ressources linguistiques recherchables, qui peuvent à leur tour aider non seulement pour la recherche linguistique, mais aussi pour l'enseignement des langues, et l'amélioration de l'accessibilité des ressources linguistiques en général.

L'augmentation de 3 à 33 modèles pour les langues africaines (disponibles via des outils facilement accessibles) est une augmentation significative, mais ne représente encore qu'un peu plus de 1 % des langues africaines. Pour atteindre un pourcentage plus significatif, un travail important sur la construction de données d'entraînement est nécessaire de la part de la communauté de TAL africaine, mais nous espérons que les ressources et outils présentés dans cet article faciliteront ce processus, ainsi que permettront de convertir directement toute donnée d'entraînement supplémentaire en outils de TAL accessibles.

## Limites

Bien que flexiPipe offre un support NLP pour de nombreuses nouvelles langues dans un environnement facile à utiliser, les informations fournies sont limitées pour beaucoup d'entre elles lorsqu'on les compare aux modèles UD : la plupart des modèles Masakhane ne fournissent qu'un UPOS et n'offrent pas d'analyse morphosyntaxique détaillée, de lemmatisation ou de relations de dépendance. Les modèles entraînés sur les treebanks UD qui ne sont pas inclus dans UDPipe ont une précision moindre puisque la quantité de données d'entraînement est encore limitée.

Bien sûr, de nos jours, où les grands modèles de langage dominent le paysage du TALN, le rôle des pipelines traditionnels de TALN pour la lemmatisation, l'étiquetage, l'analyse syntaxique, la reconnaissance d'entités nommées, etc. est moins important qu'auparavant, mais les pipelines traditionnels jouent toujours un rôle important dans la création de ressources linguistiques recherchables, qui à leur tour peuvent aider non seulement pour la recherche linguistique, mais aussi pour l'enseignement des langues et pour améliorer l'accessibilité des ressources linguistiques en général. Et les pipelines NLP traditionnels sont moins exigeants en termes de calcul et donc plus rapides, déterministes et donc plus prévisibles, et même actuellement le plus souvent plus précis que les modèles génératifs pour ces tâches. De plus, UDMorph et flexiPipe peuvent compléter les approches basées sur les LLM pour les langues africaines en fournissant des corpus étiquetés et analysés de haute qualité pour le réglage fin ou l'évaluation, en fournissant une entrée enrichie linguistiquement aux systèmes de LLM augmentés par récupération ou par outils, et en permettant des vérifications automatiques des sorties des LLM par rapport aux analyses de type UD.

Pour les modèles sous-performants, une analyse approfondie des erreurs pour voir si elles sont probablement dues à la rareté des données, aux désaccords des schémas d'annotation, ou aux limitations de l'architecture serait très utile, mais devra rester à faire pour les travaux futurs impliquant des locuteurs natifs des langues sous analyse.

## Remerciements

Les modèles pour les langues africaines présentés dans cet article n’auraient bien sûr pas été possibles sans le travail des gens de Masakhane, de SADiLaR et des différentes banques d’arbres UD, ainsi que des chercheurs derrière UDPipe, SpaCy et Stanza. Ce travail a été développé dans le cadre de l'infrastructure de recherche LINDAT/CLARIAH-CZ (https://lindat.cz), soutenue par le ministère de l'Éducation, de la Jeunesse et des Sports de la République tchèque (projet no. LM2023062).

## Notes

1 https://universaldependencies.org/

2 https://storyweaver.org.in/

3 https://github.com/masakhane-io/masakhane-pos

4 https://hlt.nwu.ac.za/

5 https://github.com/ufal/flexipipe

6 https://lindat.mff.cuni.cz/services/udpipe/

7 https://stanfordnlp.github.io/stanza/

8 https://fasttext.cc/

9 https://spacy.io/

10 https://flairnlp.github.io/

11 https://github.com/ufal/flexipipe-models

12 https://ufal.mff.cuni.cz/udpipe/2/models

13 Une comparaison aussi large ne peut être donnée que pour quelques langues avec divers modèles comparables - même une langue bien soutenue comme l'allemand n'a que 2 modèles UDPIPE, et la plupart des langues n'en ont qu'1.

## Références

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, and 25 others. 2023. MasakhaPOS: Part-of-speech tagging for typo-logically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883-10900, Toronto, Canada. Association for Computational Linguistics.

Florence Indede, Owen McOnyango, Lilian D.A. Wanzare, Barack Wanjawa, Edward Ombui, and Lawrence Muchemi. 2022. KenPos: Kenyan Languages Part of Speech Tagged dataset.

Maarten Janssen. 2012. NeoTag: a POS tagger for grammatical neologism detection. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC'12), pages 2118-2124, Istanbul, Turkey. European Language Resources Association (ELRA).

Maarten Janssen. 2016. TEITOK: Text-faithful annotated corpora. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 4037-4043, Portorož, Slovenia. European Language Resources Association (ELRA).

Maarten Janssen. 2024. UDMorph: Morphosyntactically tagged UD corpora. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 16933-16940, Torino, Italia. ELRA and ICCL.

Rooweither Mabuya, Dimakatso Mathe, Mmasibidi Setaka, and Menno Zaanen. 2020. Digitizing humanities in south africa: Computational linguistic resources, training, and community building. Pop! Public Open Participatory, 02.

Peng Qi, Yuhao Zhang, Yuhui Zhang, Jason Bolton, and Christopher D. Manning. 2020. Stanza: A Python natural language processing toolkit for many human languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations.

Helmut Schmid. 1994. Probabilistic part-of-speech tagging using decision trees.

Tableau 2 : Langues africaines dans Flexipipe

p07-01.png
