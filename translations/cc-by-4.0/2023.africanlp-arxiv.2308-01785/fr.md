> Machine translation (fr) of "Lexicon and Rule-based Word Lemmatization Approach for the Somali Language" by Shafie Abdi Mohamed, Muhidin Abdullahi Mohamed, https://arxiv.org/abs/2308.01785, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## LEXIQUE ET LEMMATISATION DES MOTS À BASE DE RÈGLES POUR LA LANGUE SOMALI

Shafie Abdi Mohamed, Muhidin Abdullahi Mohamed

**Affiliations**  
Shafie Abdi Mohamed⋄, Muhidin Abdullahi Mohamed⋆,⋄  
⋄ Center for Graduate Studies, Jamhuriya University, Mogadishu, Somalia  
⋆ Operations and Information Management, Aston University, Birmingham, UK  
, 

## RÉSUMÉ

La lemmatisation est une technique de traitement automatique des langues (TAL) utilisée pour normaliser le texte en changeant les dérivations morphologiques des mots en leurs formes racines. Elle est utilisée comme une étape de pré-traitement centrale dans de nombreuses tâches de TALN, y compris l'indexation de texte, la recherche d'information, et l'apprentissage automatique pour le TALN, entre autres. Cet article est pionnier dans le développement de la lemmatisation de textes pour la langue somali, une langue peu dotée avec une adoption antérieure très limitée, voire inexistante, de méthodes et de jeux de données de TAL. Nous développons en particulier un lexique et un lemmatiseur basé sur des règles pour le texte somalien, qui est un point de départ pour un système de lemmatisation somali à part entière pour diverses tâches de TALN. En tenant compte des règles morphologiques de la langue, nous avons développé un lexique initial de 1247 mots-racines et de 7173 termes dérivationnellement apparentés enrichi de règles de lemmatisation des mots non présents dans le lexique. Nous avons testé l’algorithme sur 120 documents de différentes longueurs, y compris des articles de presse, des publications sur les médias sociaux et des messages texte. Nos premiers résultats montrent que l'algorithme atteint une exactitude de 57 % pour des documents relativement longs (par exemple des articles de presse complets), 60,57 % pour des extraits d'articles de presse et une exactitude élevée de 95,87 % pour des textes courts tels que des messages de médias sociaux.

## 1 INTRODUCTION

Une population estimée à plus de 22 millions, principalement en Somalie, à Djibouti, au Kenya, en Éthiopie, au Royaume-Uni, aux États-Unis et en Europe parle la langue somali. Il est bien connu qu'il n'y a pas de meilleure façon de comprendre et d'accéder à l'information que d'utiliser sa propre langue, cependant, il existe des limitations numériques significatives associées à la langue somalie qui l'empêchent de participer pleinement au monde numérique d'aujourd'hui. Par exemple, le somali est une langue peu dotée, ce qui signifie qu'il n'y a pas ou très peu de jeux de données disponibles pour la recherche en IA et les applications telles que la traduction, la transcription, la classification, la modélisation linguistique et bien d'autres. Cela désavantage les personnes de langue somalienne et les empêche d’utiliser ces technologies essentielles de l’IA et du TALN. En tant que tel, la recherche initiale dans cet article sera un point de départ pour répondre à ces limites en faisant œuvre de pionnier dans le développement de la lemmatisation pour la langue somalie et la construction d'un lexique dédié à cette tâche.

La lemmatisation est une méthode de TALN consistant à transformer les mots de même racine en leur forme de base. Il existe différentes méthodes qui peuvent être utilisées pour trouver les mots racines, par exemple, en utilisant des règles, une méthode de recherche de type dictionnaire, ou une combinaison des méthodes mentionnées ci-dessus. Différentes méthodes de TAL et techniques de lemmatisation ont été proposées et des jeux de données créés pour de nombreuses langues principales développées, telles que l'anglais et le français, mais de telles ressources ne sont pas disponibles pour de nombreuses langues sous-équipées, y compris le somali, et c'est là que réside l'importance de cette étude.

Dans ce travail, nous étudions le problème de la lemmatisation dans la langue somali pour développer une approche de normalisation des mots dérivés des mêmes racines. L'étude se concentre principalement sur la lemmatisation du "MAXAA TIRI", qui est le dialecte principal et écrit de la langue somalie. L'objectif principal du lemmatiseur est d'extraire des mots racines significatifs de leurs formes infléchies en appliquant des méthodes de recherche et basées sur des règles. En d'autres termes, nous avons élaboré deux méthodes pour trouver les mots de base : une méthode basée sur un lexique ou un dictionnaire (c'est-à-dire en recherchant les mots dans le dictionnaire) et une méthode basée sur des règles (en examinant le début du terme et en déterminant la racine du mot donné). Pour l'approche basée sur le lexique, nous avons construit un dictionnaire initial fondé sur l'association morphologique des lemmes de mots et de leurs formes fléchies. Enfin, les méthodes combinées de lexique et à base de règles sont appliquées à un jeu de données de test, atteignant une exactitude moyenne de lemmatisation de plus de 95 % pour les documents courts. Cette performance montre qu'il existe un potentiel pour développer un lemmatiseur somali complet en élargissant le lexique et en consolidant les règles. Les mots 'dictionnaire' et 'lexique' sont utilisés de manière interchangeable dans le contexte de cet article.

Les contributions de ce travail sont triples:

1. Tout d'abord, nous avons élaboré un premier lexique somalien pour la lemmatisation des mots en tenant compte des règles morphologiques de la langue.

2. Deuxièmement, nous avons conçu un ensemble de règles pour normaliser les mots qui ne sont pas couverts par le dictionnaire et nous avons mis au point un algorithme de lemmatisation des mots en somali qui repose sur le lexique et les règles.

3. Troisièmement, nous avons testé l'algorithme sur 120 documents de longueurs variées, y compris des articles de presse et des publications sur les réseaux sociaux, afin d'estimer les performances de l'algorithme proposé.

## 2 TRAVAUX CONNEXES

La lemmatisation est une tâche bien étudiée en TALN pour les langues bien dotées en ressources, y compris l'anglais, le français et le chinois, mais reste un problème de recherche ouvert pour les langues sous-dotées en ressources telles que le somali [11, 5, 6]. En outre, le lexique et les approches basées sur des règles sont quelques-unes des méthodes les plus courantes utilisées pour la lemmatisation des mots, en particulier pour les langues avec des ressources limitées. Par exemple, les auteurs de [10] ont étudié le développement d'algorithmes de lemmatisation basés sur des règles si-alors pour le slovène. De même, Prathibha et Padma [12] ont proposé un algorithme de lemmatisation basé sur des règles pour la langue kannada en combinant des règles linguistiques et des mots racines significatifs. D'autre part, le travail d'Eger et al. al. [4] a mené une étude comparative des approches basées sur le lexique pour le latin et a constaté qu'une lemmatisation basée sur le lexique peut atteindre une exactitude élevée compte tenu de l'existence d'un jeu de données de taille considérable.

Très peu d'études ont été menées sur l'application des méthodes de TAL à la langue somali ou la construction de jeux de données connexes. Dans l'une des très rares études connexes, Mohammed [7] étudie le problème du marquage des parties du discours (POS) pour la langue somalienne en utilisant des approches statistiques et d'apprentissage automatique. Le travail rapporte que l'étiqueteur morphosyntaxique somalien introduit a atteint une exactitude élevée de 87,51% sur des expériences de validation croisée décuplées. En outre, les travaux de Abdillahi, et. al. [1] présente une étude sur la transcription automatique de la langue somalie. Leur travail construit un corpus à partir de la parole audio d'environ 10 heures atteignant un taux d'erreur de mots (WER) d'environ 21 %.

Dans une autre étude récente pertinente s'appuyant sur des modèles pré-entraînés existants, Adelani, et. al. [2] a étudié la possibilité de développer des modèles de traduction automatique (MT) pour 16 langues africaines à faibles ressources, y compris le somali. Les résultats de l'étude suggèrent qu'un corpus de traduction d'environ deux mille paires de phrases est suffisant pour développer des modèles de TA pour les langues à faibles ressources avec une performance raisonnable en affinant les modèles pré-entraînés. Il existe également plusieurs autres travaux connexes qui ont étudié des approches pour atténuer la rareté des données et l'adoption de modèles pré-entraînés tels que BERT pour les langues peu dotées en ressources, y compris le somali [13, 3, 8, 9].

À notre connaissance, il n'y a pas eu de travaux antérieurs sur le sujet de la lemmatisation pour la langue somalienne, ce qui fait de ce travail le premier du genre pour la normalisation du texte écrit en somali. Il ouvre donc la voie à des recherches supplémentaires sur la création de ressources et de techniques de TAL pour la langue somalie.

## 3 APPROCHE DE LEMMATISATION PROPOSÉE

La figure 1 fournit une illustration de haut niveau du lemmatiseur de mots proposé pour la langue somalienne. Comme indiqué, la construction du lexique est la première étape de la méthode dans laquelle les critères d'appariement des mots racines et dérivés ont été développés avant de commencer la compilation réelle du lexique. Le lexique est organisé en paires clé-valeur avec les clés représentant les mots racines et les valeurs constituant les formes dérivées des racines. En raison de la taille limitée du lexique créé dans ce travail initial, nous avons également développé des règles simples pour la manipulation des mots qui ne se trouvent pas dans le lexique afin d'améliorer l'exactitude du lemmatiseur. En d'autres termes, la lemmatisation proposée est un processus en deux étapes (indiquées par l'étape 1 et l'étape 2 sur la figure 1). Dans la première étape, l'algorithme tente de lemmatiser un mot donné en le recherchant dans le lexique construit et applique les règles écrites dans l'étape 2 si le mot racine n'est pas trouvé dans le dictionnaire.

p03-01.png

Figure 1: Lexique proposé et lemmatiseur de mots somaliens basé sur des règles

La lemmatisation proposée dans ce travail est particulièrement destinée au principal dialecte somalien, "MAXAA TIRI". Pour effectuer la lemmatisation, nous lisons d'abord la base de données lexicale préparée. Les données chargées sont ensuite converties au format JSON pour nous permettre de poursuivre le traitement du lexique et de récupérer les mots-racine. Avant d'extraire les lemmes, nous avons appliqué certains prétraitements des données tels que la suppression des signes de ponctuation et des mots vides, car la cible du lemmatiseur est les mots-clés. Enfin, nous recherchons les mots racines dans le lexique formaté en JSON. Si la forme de base d'un mot donné est trouvée dans le lexique, elle est renvoyée en tant que racine. Pour les mots sans entrées dans le dictionnaire, la composante basée sur les règles de l'algorithme est appliquée pour lemmatiser le mot. Si le mot n'est toujours pas normalisé à ce stade, il est reconnu comme non résolu, c'est-à-dire que l'algorithme n'a pas pu le lemmatiser.

## 3.1 LE LEXIQUE

Les auteurs, qui sont des locuteurs natifs somaliens, ont compilé une première collection des mots les plus fréquemment utilisés dans plusieurs domaines tels que l'actualité, le sport et les médias sociaux. Ensuite, nous avons mené des consultations avec des experts en langues à l'Académie de la langue somalie, un organisme de régulation pour le développement et la promotion de la langue somalie. À partir de ces consultations avec les experts de l'académie, une méthode systématique de construction de paires de mots racines et dérivés a été mise en place, en tenant compte de la grammaire et de la morphologie de la langue. Le corpus de mots recueilli était principalement composé de deux parties: les verbes et les noms. En se basant sur la morphologie de la langue somalienne, la plupart des verbes peuvent être ramenés à leur mot racine en les remettant à l'impératif du verbe ; par exemple, les termes « cabay » (ivre, passé), « cabaya » (en train de boire, continu), « cabid » (boisson, nom) peuvent tous être convertis en le mot racine « cab » (bois maintenant, impératif). D'autres racines similaires telles que "cun" (manger maintenant), "laq" (avaler maintenant), peuvent être obtenues de la même manière. Avec la catégorie des noms, l'origine du nom est la forme singulière, par exemple, les mots "dowladda" (le gouvernement), "dowladdeena" (notre gouvernement) peuvent être réduits au lemme "dowlad" (gouvernement). Chaque mot peut avoir différentes formes avec des significations distinctes différentes du mot racine, par exemple, voyons les entrées du lexique pour les mots racines, "cab" et "bariis" avec leurs dérivés:

Exemple 1 : entrée pour la racine du verbe « cab » (boire) :

cab:["caba","cabay","cabeen","caba","cab"]

Exemple 2 : entrée pour le nom racine « bariis » (riz) :

bariis:["bariis","bariiska"]

Vous remarquerez que les dérivations de mots sont reflétées par des changements dans les suffixes. Nous avons construit le lexique sous la forme d'une clé et de valeurs comme illustré dans les exemples ci-dessus (cf. l'extrait de la figure 2). Cette structure aide à la recherche des mots racines, c'est-à-dire que si la clé est trouvée dans l'entrée, elle est renvoyée en tant que racine réduisant la complexité temporelle de l'algorithme. Construit dans ces paires de mots racine et dérivé, l'ensemble de données de lexique est stocké dans un dictionnaire lisible par machine, qui est facilement consultable et extensible si de nouveaux termes et leurs dérivés doivent être ajoutés. Au moment de la rédaction de cet article, le lexique final comprenait un total de 8420 jetons, dont 1247 mots-racine et 7173 dérivés. Comme illustration de l'organisation globale du lexique, la Figure 2 montre un extrait de notre lexique de lemmatisation comprenant les mots : « laq » (avaler), « fur » (ouvrir), « ceel » (puits), « geel » (chameau), et leurs dérivations morphologiques.

p04-01.png

Figure 2 : Extrait d'exemple du lexique de lemmatisation du somali

## 3.2 LES RÈGLES

Pour élargir les vocabulaires lemmatisés, nous avons adopté une méthode basée sur des règles dans laquelle la racine est déterminée à partir des débuts de mots. Si différentes formes fléchies du même mot de base commencent par une séquence spécifiée suivie de plusieurs suffixes possibles, alors une règle peut être construite autour de cela pour retourner le mot racine. Par exemple, l'expression régulière "jil(c|ic|eec)\w∗" (ou règle équivalente "if-then-else") est utilisée pour lemmatiser les formes fléchies du mot "jilci" (qui signifie 'clarifier' ou 'adoucir' en somali). L'algorithme 1 résume le processus d'identification du mot de base tel que proposé dans ce travail.

Algorithme 1: Obtenir les mots racine à partir du lexique ou des règles fournies

p04-02.png

Le pseudocode dans l'algorithme 1 est complémentaire à la figure 1 en résumant comment le mot racine recherche et l'application des règles de lemmatisation fonctionnent dans cette proposition. Les textes d'entrée sont d'abord pré-traités (par exemple, la tokenisation, la suppression des signes de ponctuation et des mots vides, etc.) avant de rechercher les mots dans le lexique ou avec les règles. Les mots qui ne peuvent être ni trouvés dans le lexique ni normalisés avec les règles conçues sont classés comme des mots non résolus.

## 4 ÉVALUATION EXPERIMENTALE

Comme mentionné précédemment, la méthode de lemmatisation proposée est construite sur le lexique créé de 1247 mots racines et 7173 formes flexionnelles connexes, et un ensemble de règles enrichissantes. Le nombre de mots dérivés associés à chaque racine dans le lexique allait de 2 à plus de 20 mots dérivés. Certains des principaux défis rencontrés en relation avec la construction du lexique incluent l'absence de toute donnée morphologique existante pour la langue somalie et la difficulté de juger objectivement de la qualité des lemmes et de leurs dérivés.

Empiriquement parlant, pour trouver la racine d'un mot donné dans un texte, une simple recherche par lexique est appliquée en premier lieu. Si le mot n'est pas trouvé dans le dictionnaire, l'étape suivante consiste à le rechercher dans la liste des règles de lemmatisation conçues. Un utilisateur de cet algorithme fournira normalement un texte à passer à l'algorithme, après quoi le texte sera prétraité et normalisé avec le lemmatiseur. La principale métrique utilisée pour évaluer l'efficacité du lemmatiseur proposé est l'exactitude. La mesure est calculée comme le rapport entre les mots lemmatisés avec succès et tous les différents mots infléchis en entrée. L'équation suivante montre le calcul de l'exactitude de la lemmatisation dans ce travail.

p05-01.png

Ensuite, nous présentons des séries de tests pour évaluer l'efficacité de la méthode de lemmatisation proposée en termes de mesure d'exactitude susmentionnée. Lors de cette évaluation initiale, nous avons collecté 120 documents de test de différentes tailles, principalement issus des domaines de l'actualité et des médias sociaux. Le jeu de données de test est ensuite pré-traité en le tokenisant, et en supprimant les signes de ponctuation, les mots vides et les doublons. Utilisons une phrase d'exemple pour illustrer le fonctionnement du lemmatiseur proposé (la numérotation de l'exemple se poursuit à partir des exemples précédents utilisés dans le document).

Example 3 (Somali): Waxaan kula taliyey inuu casriyeeyo xirfadihiisa shaqo.

J'ai conseillé de mettre à jour ses compétences professionnelles.

p05-02.png

Figure 3: Lemmatisation des mots dans l'exemple illustratif (Exemple 3)

La figure 3 démontre le processus de normalisation des mots dans l'exemple 3. La première étape de l'application du lemmatiseur pour tester les données, comme cet exemple, est de prétraiter le texte (voir la figure 1). Dans le cadre de ce prétraitement, les termes "waxan", "kula", "inuu" sont reconnus comme des mots vides et supprimés. De même, le point (".") est identifié comme un caractère spécial et éliminé. Les mots codés en bleu ("tali", "casriyee", "xirfad") sont les mots racines obtenus à partir du lexique pour les termes correspondants tandis que le mot "xirfad" (vert) n'a pas été trouvé dans le lexique mais résolu avec la composante basée sur des règles de l'algorithme.

Tableau 1 : Statistiques récapitulatives de la lemmatisation de l'exemple 3

p05-03.png

Les statistiques résumées de la lemmatisation de la phrase de l'exemple 3 sont également fournies dans le tableau 1. Dans ce cas, le pourcentage de mots normalisés pour l'exemple a atteint 100 %, ce qui signifie que tous les mots de contenu (à l'exclusion des mots vides et des caractères spéciaux) sont lemmatisés. Cela peut être dû au fait qu'il s'agit d'un document court, une phrase de 8 mots. Contrairement aux statistiques de lemmatisation de cet exemple, une proportion de mots dans tout document textuel typique (c'est-à-dire plus long qu'une phrase) restera normalement non résolue - des mots que l'algorithme ne parvient pas à lemmatiser aux deux étapes.

Dans le cadre de l’évaluation de la méthode proposée, nous avons testé l’algorithme sur 120 documents de différentes longueurs, y compris des articles d’actualité et des publications sur les médias sociaux. Pour les articles de presse, nous avons utilisé des extraits (c'est-à-dire le titre et les 1 à 2 premiers paragraphes) ainsi que les articles complets pour voir l'effet de la longueur du document. Les résultats que nous avons trouvés pour ces différentes catégories de documents sont résumés dans le tableau 2. Les notations #Docs, Avg Doc Len, et Avg Acc. dans le tableau représentent respectivement le nombre de documents, la longueur moyenne des documents en mots et l'exactitude moyenne de la lemmatisation. Comme indiqué, les résultats démontrent que l'algorithme atteint une exactitude relativement bonne de 57 % pour les documents de longueur modérée (par exemple, les articles de presse), 60,57 % pour les extraits d'articles de presse, et une exactitude élevée de 95,87 % pour les textes courts tels que les messages de médias sociaux. Ce résultat initial est prometteur pour une langue avec des ressources extrêmement limitées ou inexistantes en TALN.

Tableau 2: Résultats des tests de l'algorithme de lemmatisation

p06-01.png

À partir de ces résultats, on peut penser que le lexique développé et l’approche de lemmatisation basée sur des règles fonctionnent mieux pour les documents courts tels que les messages des médias sociaux. D’après les résultats (cf. tableau 1), nous pouvons également remarquer que la plupart des mots sont normalisés au niveau de recherche du dictionnaire, en particulier lorsqu’il s’agit de textes courts et de taille moyenne. Enfin, les détails de mise en œuvre, y compris le code source, le lexique et la collection des jeux de données de test utilisés, sont mis à disposition du public pour la communauté de recherche sur cette page GitHub.

## 5 CONCLUSION ET TRAVAUX FUTURS

Ce travail est le premier du genre à étudier la lemmatisation des textes pour la langue somalienne. Il propose un lexique et un lemmatiseur basé sur des règles pour les textes écrits somaliens, qui peut être considéré comme un point de départ pour un système de lemmatisation somali à part entière et une composante indispensable d'autres tâches de TALN. En tenant compte de la morphologie de la langue somalie, nous avons manuellement créé un lexique initial de 1247 racines et 7173 mots dérivés pour servir de base de données de consultation de dictionnaire pour la tâche de lemmatisation des mots. De plus, nous avons mis au point deux méthodes pour trouver les mots racines : une méthode de consultation basée sur le lexique (réalisée en recherchant dans le dictionnaire), et une méthode basée sur des règles (identifiant les racines en fonction des correspondances des débuts de mots). Enfin, nous avons effectué une évaluation initiale de l'algorithme et obtenu des résultats prometteurs, notamment une exactitude moyenne de lemmatisation supérieure à 95 % pour les documents courts. Cela signifie que l'étude a atteint un niveau d'exactitude raisonnable, ouvrant la voie à de futures recherches pour doter la langue somalie de techniques de TAL.

Puisque cette recherche est encore en cours et représente un point de départ pour une tâche importante de TAL et le développement de ressources sous-jacentes, elle a ses propres limitations. Par conséquent, notre plan futur immédiat est d'améliorer encore l'approche de lemmatisation proposée en augmentant la taille de la base de données de lexique et en élargissant les règles appliquées. Nous étudierons également la possibilité de concevoir une méthodologie pour construire automatiquement le lexique de lemmatisation à partir d'un corpus somali collecté.

## Notes

1 https://www.worlddata.info/languages

2 https://aga.so/so/

3 correspond à la séquence 'jil' suivie de 'c', 'ic' ou 'eec', puis d'autres lettres

4 https://github.com/ShafieAbdi/SomaliLemmatizer

## RÉFÉRENCES

[1] Nimaan Abdillahi, Nocera Pascal, and Bonastre Jean-François. "Towards automatic transcription of somali language". In: les actes de Language Resource and Evaluation Conference (LREC). 2006, pp. 131–134.

[2] David Adelani et al. "A Few Thousand Translations Go a Long Way! Leveraging Pre-trained Models for African News Translation". In: Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies. Seattle, United States: Association for Computational Linguistics, July 2022, pp. 3053–3070.

[3] Jesujoba O Alabi et al. "Adapting Pre-trained Language Models to African Languages via Multilingual Adaptive Fine-Tuning". In: Proceedings of the 29th International Conference on Computational Linguistics. 2022, pp. 4336–4349.

[4] Steffen Eger, Tim vor der Brück, and Alexander Mehler. "Lexicon-assisted tagging and lemmatization in Latin: A comparison of six taggers and two lemmatization methods". In: Proceedings of the 9th SIGHUM Workshop on Language Technology for Cultural Heritage, Social Sciences, and Humanities (LaTeCH). 2015, pp. 105–113.

[5] Michael A Hedderich et al. "A survey on recent approaches for natural language processing in low-resource scenarios". In: arXiv preprint arXiv:2010.12309 (2020).

[6] Enrique Manjavacas, Ákos Kádár, and Mike Kestemont. "Improving lemmatization of non-standard languages with joint learning". In: arXiv preprint arXiv:1903.06939 (2019).

[7] Siraj Mohammed. "Using machine learning to build POS tagger for under-resourced language: the case of Somali". In: International Journal of Information Technology 12.3 (2020), pp. 717–729.

[8] Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. "Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages". In: Proceedings of the 1st Workshop on Multilingual Representation Learning. 2021, pp. 116–126.

[9] Odunayo Jude Ogundepo et al. "AfriTeVA: Extending? Small Data? Pretraining Approaches to Sequence-to-Sequence Models". In: Proceedings of the Third Workshop on Deep Learning for Low-Resource Natural Language Processing. 2022, pp. 126–135.

[10] Joël Plisson, Nada Lavrac, Dunja Mladenic, et al. "A rule based approach to word lemmatization". In: Proceedings of IS. Vol. 3. 2004, pp. 83–86.

[11] Martin F Porter. "An algorithm for suffix stripping". In: Program 14.3 (1980), pp. 130–137.

[12] RJ Prathibha and MC Padma. "Design of rule based lemmatizer for kannada inflectional words". In: 2015 International Conference on Emerging Research in Electronics, Computer Science and Technology (ICERECT). IEEE. 2015, pp. 264–269.

[13] Zihan Wang, Stephen Mayhew, Dan Roth, et al. "Extending multilingual BERT to low-resource languages". In: arXiv preprint arXiv:2004.13640 (2020).
