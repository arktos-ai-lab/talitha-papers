> Machine translation (fr) of "Do “English” Named Entity Recognizers Work Well on Global Englishes?" by Alexander Shan, John Bauer, Riley Carlson, Christopher Manning, https://aclanthology.org/2023.findings-emnlp.788/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Les outils de reconnaissance d'entités nommées « anglais » fonctionnent-ils bien sur les anglais globaux ?

Alexander Shan, John Bauer, Riley Carlson, Christopher Manning

**Affiliations**  
Alexander Shan, John Bauer, Riley Carlson and Christopher D. Manning  
Department of Computer Science  
Stanford University  
Stanford, CA 94305-9030, U.S.A.  


## Résumé

La grande majorité des ensembles de données populaires de reconnaissance d'entités nommées en anglais (NER) contiennent des données en anglais américain ou britannique, malgré l'existence de nombreuses variétés mondiales de l'anglais. Par conséquent, il n'est pas clair s'ils se généralisent pour analyser l'utilisation de l'anglais dans le monde entier. Pour tester cela, nous construisons un jeu de données de dépêches de presse, le Worldwide English NER Dataset, afin d'analyser la performance du modèle NER sur des variantes anglaises « peu dotées » du monde entier. Nous testons des boîtes à outils de NER et des modèles de transformeurs largement utilisés, y compris RoBERTa et ELECTRA, sur trois jeux de données : un jeu de données de dépêches en anglais britannique couramment utilisé, CoNLL 2003, un jeu de données plus axé sur l'anglais américain, OntoNotes, et notre jeu de données mondial. Tous les modèles entraînés sur les jeux de données CoNLL ou OntoNotes ont connu des baisses de performance significatives—plus de 10 % F1 dans certains cas—lorsqu'ils ont été testés sur le jeu de données Worldwide English. Après examen des erreurs spécifiques à la région, nous observons les plus fortes baisses de performance pour l'Océanie et l'Afrique, tandis que l'Asie et le Moyen-Orient ont eu des performances comparativement fortes. Enfin, nous constatons qu’un modèle combiné entraîné sur l’ensemble de données Worldwide et CoNLL ou OntoNotes ne perd que 1 à 2 % de F1 sur les deux ensembles de test.

## 1 Introduction

La majeure partie des travaux de reconnaissance d'entités nommées (NER) en anglais utilise des données en anglais américain ou britannique, avec moins d'attention accordée aux contextes anglais à faibles ressources. Plusieurs problèmes peuvent survenir dans les contextes à faibles ressources en NER ; par exemple, les entités nommées ayant des significations spécifiques à une région peuvent être confondues avec des mots courants. En effet, la Diète japonaise est un organisme gouvernemental, mais les modèles NER axés sur l'anglais américain et britannique peuvent interpréter incorrectement cette entité comme un terme médical.

Parmi les nombreux ensembles de données NER publiés ces dernières années, les plus largement utilisés sont CoNLL 2003 (Tjong Kim Sang et De Meulder, 2003) et OntoNotes (Weischedel et al., 2013), qui se concentrent sur l'anglais britannique et américain, avec une couverture importante du Parlement européen. D'autres jeux de données NER récemment créés étudient le domaine médical, comme les défis n2c2 (Henry et al., 2019), l'anglais historique (Ehrmann et al., 2022), ou la terminologie des recommandations musicales (Epure et Hennequin, 2023), utilisant toujours l'anglais américain et britannique. Le manque de variété régionale dans ces ensembles de données suggère que les modèles entraînés sur ces ensembles de données pourraient ne pas reconnaître avec précision les entités de contextes plus globaux. De plus, le manque de données de test pour d'autres régions rend difficile même la mesure de ce phénomène.

Dans ce travail, nous évaluons la performance d'une variété d'outils NER, y compris Flair et SpaCy sur cet ensemble de données. Nous réentraînons ensuite deux modèles NER couramment utilisés, ceux de Stanza (Qi et al., 2020) et CoreNLP (Manning et al., 2014), pour voir si leurs performances s’améliorent lorsque l’ensemble de données Worldwide English est combiné avec leurs données d’entraînement habituelles. L'utilisation de ces boîtes à outils permet un réentraînement facile tout en comparant les pertes de performance entre les modèles utilisant des caractéristiques catégorielles, des plongements lexicaux et des transformeurs. Lorsque nous utilisons Stanza, afin de comparer la généralisation de différents modèles de langage, nous réentraînons avec chacun des modèles Roberta-Large (Liu et al., 2019) et Electra-Large (Clark et al., 2020), ainsi qu'avec les seuls vecteurs de mots CoNLL 2017 (Ginter et al., 2017).

Nous constatons que, comme prévu, il y a une forte baisse de performance lorsque les modèles sont appliqués à des régions qui ne sont pas bien couvertes par les données d'entraînement dans CoNLL ou OntoNotes. Cela vaut, que le modèle utilise des caractéristiques catégorielles, des vecteurs de mots, ou des modèles de langage transformeurs. En considérant des régions spécifiques à travers le monde, nous constatons que l'Océanie indigène et l'Afrique ont eu les pires performances en raison d'un nombre disproportionnellement élevé de tokens non reconnus. Nous pensons que ces résultats reflètent l'impact de discussions minimales sur le Sud global dans les dépêches d'actualité américaines et britanniques. Dans toutes les régions, les modèles entraînés sur CoNLL ou OntoNotes ont eu du mal à identifier avec précision les noms culturels et les noms de devises. En outre, nous constatons que le réentraînement des modèles en question sur la partition d'entraînement du nouveau jeu de données améliore leurs performances sur ces régions, mais a l'effet inverse de nuire aux performances sur les textes en anglais américain et britannique. Cependant, lorsqu’ils sont réentraînés sur un ensemble de données existant et sur le nouvel ensemble de données en même temps, les modèles conservent leurs performances précédentes sur CoNLL ou OntoNotes tout en améliorant considérablement leurs performances sur d’autres régions du monde. Nous rendons notre nouvel ensemble de données public pour mieux représenter la diversité en anglais écrit à travers le monde.

## 2 Travaux connexes

Le NER a été exploré dans des langues non anglaises avec un grand succès, avec un exemple étant le modèle NER open source Stanza de Stanford NLP (Qi et al., 2020; Zhang et al., 2021), qui couvre de nombreuses langues telles que le chinois et l'arabe, ainsi que plusieurs autres modèles médicaux anglais. Il y a également eu des recherches sur les langues étrangères à faibles ressources avec un succès notable en utilisant des approches basées sur les neurones (Cotterell et Duh, 2017; Adelani et al., 2022). Cependant, les contextes à faibles ressources de l'anglais n'ont pas été examinés récemment. Louis et al. (2006) ont montré que les modèles entraînés sur l'anglais occidental ont mal performé dans les contextes sud-africains de l'anglais en raison de la présence de mots inconnus tels que "Xabanisa", ou des utilisations alternatives de mots comme "Peace", un nom sud-africain courant. Cependant, leur modèle était un simple réseau bayésien, donc leurs résultats ne sont pas indicatifs de la manière dont les modèles neuronaux modernes pourraient performer, surtout avec le pré-entraînement. Ghaddar et al. (2021) ont révélé que le biais de régularité des noms existe toujours dans les modèles neuronaux, même lorsque des indices contextuels sont présents. Par exemple, dans la phrase « Obama est situé dans le sud-ouest de la préfecture de Fukui », les modèles NER de pointe ont étiqueté « Obama » comme une personne plutôt qu'un lieu. Ghaddar et al. n'ont pas examiné les contextes de l'anglais, donc des recherches supplémentaires restent importantes.

En dehors du domaine de la NER, Ziems et al. (2023) ont exploré les différences dialectales en traduction automatique et en systèmes de questions-réponses, mais n'ont pas abordé la NER.

## 3 Collecte et construction des jeux de données

## 3.1 Collecte

Le jeu de données Worldwide NER est composé de 1075 articles contenant 674 000 tokens provenant de pays et régions du monde entier où l'anglais est utilisé. Les articles ont été tirés d’une variété d’organisations de presse par pays, la diversité organisationnelle étant proportionnelle au nombre de textes provenant d’un pays donné. Pour des raisons de tests ultérieurs, nous séparons les textes en catégories régionales, en partitionnant le corpus en articles d'Asie, d'Afrique, d'Amérique latine, du Moyen-Orient et du Commonwealth autochtone (Océanie et Canada autochtones). L'annexe B contient une ventilation des régions et de leur nombre d'articles.

## 3.2 Étiquetage

Nous avons collaboré avec la plateforme de labellisation de données Datasaur ainsi qu'avec une équipe d'annotateurs fournie par le service d'annotation tiers MLTwist. MLTwist a fait appel à un service de labellisation basé au Ghana, Aya Data, pour les annotations. Les annotateurs étaient des locuteurs anglophones fluents et chaque lot d'étiquetage était annoté par un seul annotateur avant une revue par un membre de MLTwist et notre équipe de recherche. Lors de l'examen, MLTwist et l'équipe de recherche se synchronisent pour avoir un consensus sur chaque annotation.

Pour évaluer notre qualité d'étiquetage, nous utilisons les scores Kappa de Cohen tels que rapportés par la plate-forme Datasaur. Le score combiné lors de la comparaison de tous les annotateurs individuels avec le processus de révision décrit ci-dessus est de 77,47. Bien que les échelles pour le Kappa de Cohen soient fortement dépendantes du contexte, nous croyons que cela indique un processus d'étiquetage approfondi.

Notre ensemble de données Worldwide English utilise 9 classes: Date, Personne, Lieu, Installation, Organisation, Divers, Argent, NORP (identité nationale, organisationnelle, religieuse ou politique) et Produit. L'annexe A contient une liste complète des étiquettes de notre ensemble de données, accompagnée de définitions. Nous avons condensé le cadre d'étiquetage de 18 classes d'OntoNotes 5.0 en 9 classes parce que nous voulions isoler les classes qui poseraient des défis dans tous les contextes anglais. Puisque les classes comme Percent, Ordinal et Time sont utilisées statiquement dans les contextes anglais, nous avons omis la plupart des expressions numériques et temporelles. Certaines classes apparaissaient trop rarement pour justifier une nouvelle classe, comme Work of Art et Law qui ont été condensées dans la classe MISC, similaire à CoNLL03.

De plus, les instructions d’étiquetage des données ont été conçues pour s’aligner sur celles de l’ensemble de données OntoNotes 5.0 pour plus de cohérence. La seule exception était Date, où nous n'avons pas étiqueté les expressions temporelles génériques telles que "les trois derniers mois", qui reçoivent une étiquette dans OntoNotes. Contrairement à OntoNotes, nous utilisons des annotations NER imbriquées lorsque cela est pertinent, de sorte qu'une phrase telle que "Coupe du Monde de la FIFA 2022" a tout le texte étiqueté MISC pour représenter l'événement, "2022" étiqueté Date et "FIFA" étiqueté Organisation.

p03-01.png

Tableau 1 : Scores F1 des entités Stanza sur les données de test CoNLL et Worldwide lorsque le modèle est entraîné sur les données d'entraînement CoNLL, Worldwide ou combinées. L'entraînement combiné donne des résultats proches des meilleurs dans tous les cas.

p03-02.png

Tableau 2 : Scores F1 des entités de Stanza lorsque le modèle est entraîné en utilisant Roberta sur Worldwide

## 3.3 Prétraitement

Pour prétraiter les données, nous convertissons les annotations au format BIOES. BIOES marque les tokens avec leur classe et leur position dans une portée d'entité nommée comme début, intermédiaire, fin ou singulier, avec les mots hors entités nommées étiquetés O.

Lors de la comparaison avec des modèles basés sur CoNLL, tels que CoreNLP, Flair et le modèle à 4 classes de Stanza, afin de maintenir la cohérence lors de la construction de modèles combinés et de la comparaison des résultats, nous avons réduit les annotations pour les données Worldwide English avec 9 classes en 4 classes (nom de la personne, emplacement, organisation et MISC). Une explication complète du processus de regroupement est présentée en Annexe D. Pour CoNLL03, nous utilisons la version originale et ses ensembles d'entraînement, de développement et de test définis. Pour OntoNotes, nous utilisons la division train/dev/test de Weischedel et al. (2013). Pour notre propre ensemble de données, nous effectuons une répartition 70/10/20 entraînement/développement/test, randomisée dans chaque région à l'aide d'un échantillonnage stratifié.

## 4 Expériences utilisant Stanza

Nous examinons d'abord les modèles Stanza (Qi et al., 2020) sur CoNLL et notre Worldwide English ; nous considérons d'autres systèmes NER et OntoNotes dans la section 7.

## 4.1 Approche

Nous entraînons et testons le modèle NER de Stanza avec trois configurations de pré-entraînement différentes (plongements lexicaux word2vec et modèle de caractères uniquement, plongements lexicaux RoBERTa, plongements lexicaux ELECTRA). Nous entraînons des modèles sur CoNLL03 et le jeu de données Worldwide English séparément. Nous considérons également un modèle combiné entraîné à la fois sur CoNLL03 et sur notre jeu de données. Au cours des tests, nous comparons les modèles de performance sur les ensembles de données CoNLL03 et Worldwide, en évaluant l'ensemble de test conjoint de toutes les régions ainsi que les résultats spécifiques à chaque région.

Disponibilité Le modèle OntoNotes utilisé dans les expériences suivantes n'est pas idéal pour une diffusion publique, car il perd la granularité des 18 classes fournies par OntoNotes. Au lieu de cela, nous avons utilisé les données mondiales de 9 classes pour affiner les représentations cachées du modèle OntoNotes de 18 classes; le modèle est disponible via Stanza.

Le code source permettant de convertir l’ensemble de données brutes en portions régionales et combinées, d’entraîner un modèle Stanza à l’aide de plusieurs sources de données, de convertir les OntoNotes en 9 classes et nos données en 4 classes, et de reproduire le modèle combiné final est disponible dans la dernière version de Stanza.

Hyperparamètres Nous entraînons en utilisant la descente de gradient stochastique (nombre maximal de pas de descente de gradient = 200 000, avec terminaison anticipée) puis nous évaluons le modèle sur les ensembles de développement et de test de CoNLL03 et du jeu de données Worldwide. Nous utilisons un planificateur de taux d'apprentissage pour diminuer le taux d'apprentissage après un plateau, avec la condition de terminaison anticipée du taux d'apprentissage atteignant 0,0001. Puisque notre objectif était d'examiner les différences entre les modèles entraînés sur les divers jeux de données, et non de maximiser la performance, nous utilisons les hyperparamètres par défaut fournis par Stanza. L'entraînement a pris environ 3 heures pour chaque jeu de données sur un Nvidia 3090, à l'exception du modèle combiné (5 heures). Les valeurs des hyperparamètres sont présentées en Annexe C.

## 4.2 Résultats globaux

Les résultats du tableau 1 pour le modèle Stanza testé sur CoNLL03 sont cohérents avec les autres modèles état de l'art testés sur CoNLL03 (Lim, 2023). Comme prévu, les performances du modèle ont souffert lorsqu'il a été testé sur l'ensemble de données opposé à celui à partir duquel il a été entraîné. Bien que cet effet soit attendu, le degré auquel le modèle confond les balises est significatif étant donné qu'il s'appuyait sur RoBERTa et word2vec, qui comprenaient des sources d'entraînement mondiales telles que Wikipédia. Le modèle basé sur word2vec avec transformeur performe significativement moins bien, 5 F1, que ses homologues transformeurs, suggérant que la compréhension améliorée des mots à partir du contexte et un ensemble de pré-entraînement plus grand font une différence. De plus, le modèle combiné fonctionne bien sur les deux jeux de données ; il est compétitif avec le modèle entraîné uniquement sur Worldwide English sur les ensembles d'évaluation Worldwide English et a surpassé le modèle entraîné sur CoNLL03 sur ses ensembles d'évaluation respectifs. En ce qui concerne les régions linguistiques spécifiques, le modèle entraîné sur CoNLL03 a le moins bien performé dans les contextes de langues autochtones, suivi des contextes africains. Les autres régions (Asie, Amérique latine, Moyen-Orient) ont respectivement partagé des performances similaires entre elles. Comme le montre le tableau 2, nous constatons que le modèle entraîné sur Worldwide performe bien sur PER, y compris sur le jeu de données original CoNLL03. Les autres catégories, en particulier ORG et MISC, montrent une plus grande dégradation. Ci-dessous, nous discutons des cas d'erreur spécifiques à chaque région.

## 5 Analyse

Pour mieux comprendre le comportement du modèle dans les cas d'erreur, nous examinons les phrases avec des prédictions incorrectes, en généralisant les schémas d'erreur dans toutes les régions et en examinant les défis spécifiques à chaque région.

## 5.1 Schémas d'erreur universels

Un grand défi pour le(s) modèle(s) entraîné(s) sur CoNLL03 et testé(s) sur notre ensemble de données Worldwide était celui des devises. CoNLL03 étiquette les devises comme MISC, telles que « A$ », « US$ » et « C$ » pour les devises ; nous trouvons des centaines de cas où d'autres devises ont été incorrectement étiquetées « O » par le modèle entraîné sur CoNLL03. Après inspection de CoNLL03, nous diagnostiquons l'erreur comme étant le résultat de devises telles que le yen, les zlotys, et les lei incorrectement étiquetées "O" lors de l'entraînement. Par conséquent, les monnaies de notre ensemble de données telles que la roupie, le baht, le colon et le riyal ont souvent été manquées en tant que MISC. Une autre erreur dans de nombreuses régions a été l'étiquetage incorrect des noms. Prenons par exemple l'exemple suivant :

President Yoon Suk - yeol ordered on Monday the preparation of a roadmap...

Yoon Suk - yeol est un nom complet, mais le modèle a incorrectement étiqueté Yook et yeol comme S-PER, laissant Suk avec un tag O au lieu de I-PER. Cette erreur est une conséquence des différences dans la structure des noms à travers le monde, comme cela est discuté dans la section 5.2.

## 5.2 Erreurs régionales

Ensuite, nous analysons les schémas d'erreur qui sont fréquemment apparus dans des régions spécifiques. Chaque région a eu sa part de ces erreurs, mais nous mettons en évidence les régions où un type d'erreur était très présent.

Asie Comme décrit dans la section 5.1, l'Asie avait la majorité des erreurs de noms de personnes, qu'il s'agisse de balises I-PER incorrectement étiquetées O, ou de tokens E-PER étiquetés O. Cette erreur est fortement corrélée avec la structure des noms dans certaines parties de l'Asie plutôt que le fait que les tokens soient méconnaissables ; les noms dans CoNLL03 prennent fréquemment la structure {prénom, nom} et non {prénom, deuxième prénom, nom}. Cependant, dans d'autres contextes anglais, les noms avec des traits d'union pour joindre 3 ou plusieurs morphèmes peuvent être courants (par exemple Chen Mei - hsiu). Par conséquent, pour le modèle, ces noms apparaissent sous la forme de plusieurs noms uniques répertoriés dans l'ordre séquentiel, plutôt que d'une seule entité nommée.

Afrique Les textes africains avaient généralement une performance inférieure à la moyenne parmi le corpus mondial, mais présentaient un nombre d'erreurs disproportionné lorsque l'étiquette de référence était MISC et l'étiquette prédite était ORG. Ces erreurs ont été trouvées dans des phrases où certains tokens n'étaient pas reconnus et manquaient de forts indices contextuels. Considérez l'exemple suivant, par exemple :

Directed and produced by Kwabena Gyansah ( Azali ), High Currency also stars Brihanna Kinte ( Ghana Jollof ), Edward Kufuor ( Accra Medic ), Kweku Elliot ( To Have and To Hold ), ...

Chaque entité en gras est une œuvre d'art (correctement MISC), mais a été étiquetée comme ORG. Alors que High Currency semble contextuellement une production cinématographique, les autres entités nommées pourraient être confondues avec des groupes. Certains des tokens sont absents de l'entraînement et du pré-entraînement, laissant le modèle classer des mots inconnus parmi des indices contextuels flous, ce qui conduit à ces erreurs. Les modèles présentent également des erreurs dans des contextes clairs, comme dans ce cas :

The a la carte restaurant run by executive chef Ulric Denis is pricy, in a delightful, luxurious but somewhat impersonal surrounding and can offer some of the island's best examples of modern cooking with a true Seychellois taste.

Seychellois, un NORP (et donc MISC dans le langage CoNLL) décrivant le peuple des Seychelles, est confondu avec un ORG. Malgré de forts indices contextuels suggérant que le token est un MISC, le modèle est confus car Seychellois était un mot inconnu, absent lors de l'entraînement. Par conséquent, nous observons que le signal contextuel au modèle a été dominé par la confusion induite par la présence de ce jeton inconnu. De manière générale, nous constatons que lorsque le contexte de la phrase est peu informatif, les tokens inconnus posent problème aux modèles, pourtant cela n'est pas résolu non plus avec un contexte clair.

Autochtones La région autochtone, composée de nouvelles tribales autochtones océaniques et canadiennes, a posé le plus grand défi au modèle entraîné sur la CoNLL03. Nous constatons que la grande part de tokens inconnus dans ces textes a induit une grande confusion pour les modèles. Similaire au corpus africain, nous observons des tokens non reconnaissables ayant un impact négatif sur la performance des modèles, indépendamment des indices contextuels.

Example: With Prime Minister Anthony Albanese's attendance at Garma, a great sense of elation that maybe, perhaps, something might be about to change has taken hold.

Garma, un festival culturel pour les Australiens du Nord autochtones (MISC) a été incorrectement étiqueté LOC. Des indices contextuels indiquent que Garma est un lieu, étant donné qu'Albanese s'est rendu « at » Garma. En outre, il apparaît généralement dans les données Wikipédia utilisées par Roberta et ELECTRA comme emplacement. Cependant, avec une compréhension plus forte du mot, il serait clair que Garma est désigné comme un événement (MISC) dans cette phrase. En effet, si Garma est remplacé par Thanksgiving, une tradition américaine, le modèle identifie correctement l'entité nommée. Cet exemple montre comment les tokens inconnus amènent les modèles à décider des étiquettes en se basant sur un raisonnement contextuel potentiellement trompeur. Le remède à ce problème est d'avoir des signaux plus forts à partir des significations des mots, ce qui est réalisable grâce à une plus grande inclusion de données d'entraînement provenant de nombreuses sources.

Amérique latine Nos modèles ont eu une performance moyenne sur le corpus de l'Amérique latine par rapport aux autres régions, mais nous observons quelques schémas d'erreur intéressants. Nous observons à nouveau des erreurs associées à des tokens inhabituels, comme les suivants :

Example: Simón * is a FARC ex - combatant living in the Icononzo camp ( ETCR Antonio Nariño ) in the Andean region of Tolima . “ I don ’ t want to live in fear for another four years , ” he said .

Bien que Andean (LOC) fasse référence à la chaîne de montagnes des Andes, il a été étiqueté à tort MISC, probablement parce qu'il a été mal interprété comme un NORP. C'est-à-dire que si l'on remplace Andean par un NORP, comme American, la phrase a du sens. Par conséquent, puisque Andean était un mot inconnu, le modèle s'est tourné vers des indices contextuels peu fiables pour se guider, ce qui a entraîné une erreur. Ensuite, nous observons un cas de biais de reconnaissance de nom dans un deuxième exemple :

Example: Brazilian Amazon deforestation doubled from the 2009-2018 average, with 22 percent more forest lost in 2021 than the previous year.

Bien que l’Amazonie brésilienne soit clairement un emplacement, le modèle a prédit incorrectement MISC. Nous constatons que le modèle a un biais pour Brazilian en tant que NORP (MISC), induisant la prédiction erronée. C'est une erreur unique, car Brazilian apparaît dans l'entraînement et le pré-entraînement, mais pas avec le même sens que dans cette phrase. Par conséquent, nous observons que le manque de diversité contextuelle dans l'entraînement a fait que le signal de contexte de la phrase a été submergé par la signification apprise du modèle pour Brazilian.

p06-01.png

Tableau 3 : Scores F1 pour CoreNLP par type

p06-02.png

Tableau 4 : Scores F1 pour CoreNLP sur Worldwide par région

Moyen-Orient Le corpus moyen-oriental a eu une performance relativement forte parmi les textes mondiaux. Bien sûr, il y avait plusieurs schémas d'erreur notables, tels que des noms de personnes et des noms de devises mal étiquetés. De plus, nous avons trouvé de nombreux cas d'erreurs induits par des tokens inconnus.

Example: Making the remarks in an interview with the state-owned broadcaster, TRT Haber, ...

TRT Haber est une agence de presse turque (ORG). Cependant, il n'apparaît pas en tant qu'entité dans CoNLL ou OntoNotes. En considérant le modèle CRF, le mot interview devrait être un indice fort pour le modèle. Il apparaît dans les jeux de données d'origine dans des contextes proches à la fois de PER et de ORG, mais dans ce cas, le modèle étiquette incorrectement TRT Haber comme PER.

## 6 Explications Alternatives

Bien que notre hypothèse soit que les variations régionales sont le principal facteur contribuant aux écarts de performance entre les modèles, plusieurs autres possibilités pourraient être valides. Nous abordons ici quelques explications possibles.

Domaine du jeu de données Une explication possible des scores serait des domaines différents. Cependant, CoNLL est entraîné entièrement sur des dépêches, et la majorité de OntoNotes est également des dépêches. Par conséquent, mis à part les différences régionales ou temporelles, les domaines des ensembles de données devraient être très similaires. Les différences dans le style d'annotation pourraient également être une cause. Toutefois, sauf indication contraire pour l'étiquette Date et la fusion de Location et GPE, nous avons utilisé CoNLL et OntoNotes comme lignes directrices à suivre par l'équipe d'annotation.

Un problème préoccupant serait la dérive temporelle dans les annotations. Nous utilisons un ensemble de données similaire à CoNLL pour démontrer que la dérive temporelle seule ne tient pas compte des différences observées (Liu et Ritter, 2023). Cet ensemble de données utilise des annotations de style CoNLL, mais avec des articles de presse de 2020. Liu et Ritter ont constaté que les plongements pré-entraînés tels que Roberta ne se dégradent pas en termes de performance lorsqu'ils sont entraînés sur CoNLL et testés sur les données de 2020.

Ici, nous utilisons plutôt les données de 2020 comme données d'entraînement supplémentaires, en utilisant Stanza avec le plongement Roberta. Nous constatons qu'il y a une certaine amélioration du score de test Worldwide en ajoutant les données de 2020, mais les données régionalement appropriées de Worldwide ont un impact sensiblement plus important.

p06-03.png

Données supplémentaires Comme nous l'avons vu, l'ajout d'une certaine quantité de données de 2020 a amélioré les scores sur l'ensemble de test Worldwide, même lorsqu'il n'était pas ciblé régionalement. Nous réalisons une étude d'ablation pour montrer que le fait d'avoir des données d'entraînement appropriées à une région est plus pertinent que de simplement ajouter plus de données d'entraînement.

En particulier, nous choisissons l'une des régions, l'Asie, et nous entraînons Stanza avec les plongements Roberta sur des sous-ensembles de plus en plus grands de CoNLL et Worldwide, à l'exclusion de la partie asiatique des données d'entraînement. Nous constatons que, bien que le jeu de données Asie ne représente qu'une fraction de l'ensemble du jeu de données, l'entraînement sur CoNLL et Asie uniquement est plus précis que les sous-ensembles plus grands. Ces résultats sont résumés au tableau 7.

p07-01.png

Tableau 5 : Scores F1 d'entités pour Flair par région

p07-02.png

Tableau 6: Scores F1 des entités pour Stanza sur OntoNotes

Fuites de données Une autre explication serait celle de fuites de données d'un ensemble d'entraînement régional vers l'ensemble de test, surtout dans le cas d'une actualité ayant une couverture mondiale. Par exemple, si un article d'Amérique latine couvrait un événement concernant une élection présidentielle américaine dans les données d'entraînement, un article d'une source d'information en Asie couvrant le même événement pourrait être assigné au hasard à l'ensemble de test, ce qui donnerait un avantage injuste à un modèle entraîné sur l'ensemble de données mondial. La collecte de données a mis l'accent sur des histoires d'intérêt régional, cependant, et il ne devrait donc pas y avoir de fuites de données d'actualités internationales.

Plongements alternatifs Un plongement avec une couverture mondiale plus étendue pourrait également montrer moins de dégradation. Par exemple, Multilingual Bert (Devlin et al., 2018) et XLM-RoBERTa-Large (Conneau et al., 2019) comprennent tous deux du texte multilingue, peut-être incluant de nombreux termes dans notre ensemble de données mondial. Au lieu de cela, nous constatons qu'ils ne fonctionnent pas mieux que Roberta-Large ou Electra-Large. Pendant ce temps, DeBERTaV3 (He et al., 2023) est plus précis, mais présente encore une dégradation.

p07-03.png

## 7 Expériences utilisant d'autres modèles

## 7.1 CoreNLP sur CoNLL

Nous avons utilisé le package CoreNLP de Stanford (Manning et al., 2014), une distribution logicielle NLP écrite en Java avant que les modèles neuronaux ne soient répandus, pour tester l'efficacité de son modèle sur les données NER mondiales. Nos résultats sont présentés au tableau 3 pour les scores par classe et au tableau 4 pour les scores par région.

CoreNLP inclut un modèle entraîné sur CoNLL, avec la mise en garde qu'il n'utilise pas les balises B- et I-, mais assigne plutôt des étiquettes comme faisant partie d'une classe ou O pour l'extérieur. Il s'agit rarement d'un problème pratique en anglais, avec des exceptions telles que les listes sans virgules. Le modèle est un CRF qui utilise les caractéristiques textuelles des mots et de leurs voisins. Par exemple, le mot "CoreNLP" serait lui-même une caractéristique, ainsi que les préfixes "C", "Co", . . . , et les suffixes "P", "LP", . . . . De même, "CoreNLP" et d'autres caractéristiques catégorielles du mot seraient utilisés pour les caractéristiques des mots voisins. Le modèle de base CoNLL inclus avec CoreNLP a un F1 de 89,27% sur CoNLL03. (Finkel et coll., 2005)

Le test du modèle inclus sur l'ensemble de données Worldwide montre une très forte baisse de performance, 70,47 % F1. La plus grande baisse a été sur Organisation, qui est passée de 85.63% à 58.75% F1.

Nous avons réentraîné le modèle sur l'ensemble de données Worldwide, obtenant un F1 de 82,65 %. Le modèle entraîné sur Worldwide a également subi une très forte baisse lorsqu'il a été testé sur le jeu de données CoNLL, tombant à 63,67% F1. De nouveau, la classe Organisation a connu la plus forte baisse, passant de 75,78 % à 38,28 % de F1.

Une explication probable de la forte baisse de performance est que les caractéristiques catégorielles peuvent fournir un contexte pour des mots anglais courants, comme dans une phrase "(PERSON) travaille pour (ORGANIZATION)", mais les entités nommées elles-mêmes sont complètement différentes. Par exemple, une organisation locale "Nuluujaat Land Guardians" commençant par "Nuluujaat" ne ressemble à aucune organisation dans CoNLL, et donc le modèle entraîné sur CoNLL échoue dans la phrase "Un récent mouvement juridique par les Naluujaat Land Guardians. . . pour poursuivre Baffinland Iron Mines. . . ". Au lieu de cela, les lettres majuscules sont une caractéristique suffisante pour que le modèle entraîné CoNLL l'identifie comme un MISC.

p08-01.png

Tableau 7 : Scores des tests pour l'Asie dans Worldwide NER sur des sous-ensembles de données de plus en plus importants. (Ind. = Autochtone)

Les classes Person et Location, cependant, sont beaucoup plus robustes lorsqu'elles sont testées sur des jeux de données. Pour Person, en particulier, même lorsque les noms de famille sont différents, de nombreuses régions ont des prénoms similaires. Par exemple, Anne, Anthony et Tom sont des prénoms communs dans l’ensemble de tests autochtones.

Enfin, nous avons réentraîné le modèle sur une combinaison des ensembles de données CoNLL et Worldwide. Ce modèle a principalement combiné les forces des deux modèles précédents, atteignant 0,8304 F1 sur l'ensemble de données mondial et 0,8886 sur CoNLL. Le nombre de caractéristiques dans les modèles entraînés est passé de 658K pour le modèle CoNLL et 1M pour le modèle Worldwide à 1,4M pour le modèle combiné ; cela indique qu'il y a très peu de chevauchement entre les caractéristiques des deux modèles, ce qui permet au modèle d'apprendre efficacement les deux jeux de données en parallèle.

Lorsqu'on les compare sur une base régionale, nous constatons que chaque modèle présente la même baisse sur les régions autochtones, le modèle CoreNLP CoNLL original étant particulièrement inexact sur la section Autochtone mondiale. Considérant qu'il y a du texte du Moyen-Orient dans le CoNLL original, le modèle CoreNLP fonctionne aussi étonnamment mal sur la région du Moyen-Orient.

## 7.2 Flair sur CoNLL

Un autre logiciel largement utilisé pour le TAL, en particulier pour la NER, est Flair (Akbik et al., 2019). Le modèle de base de NER en anglais pour Flair utilise de manière extensive des plongements de caractères (Akbik et al., 2019), tandis que le modèle de plus haute exactitude utilise un transformeur. Leurs modèles utilisent également des caractéristiques au niveau du document (Schweter et Akbik, 2020).

Nous avons effectué des expériences sur les modèles Flair accessibles au public, présentés dans le tableau 5. Nous notons que comme il existe différentes versions de CoNLL, il n'est pas surprenant que nos résultats pour Flair sur CoNLL ne soient pas les mêmes que ceux rapportés, tels que 91,71 au lieu de 94,09 pour ner-large.

Comme prévu, le modèle transformeur fonctionne beaucoup mieux que les modèles de base. En fait, le modèle transformeur fonctionne significativement mieux que Stanza avec un transformeur ou CoreNLP. Nous notons toujours une grande baisse de performance sur le texte autochtone, confirmant davantage que c'est la région la plus difficile à traiter. De plus, les résultats de ner-large sur Worldwide ne sont pas aussi exacts que Stanza lorsqu'il est spécifiquement entraîné sur le jeu de données Worldwide, suggérant qu'il y aurait des gains en exactitude sur le jeu de données Worldwide en réentraînant le modèle transformeur Flair sur un jeu de données combiné.

## 7.3 Stanza sur OntoNotes

Nous avons également entraîné le modèle Stanza pour OntoNotes, voir le tableau 6. Alors que pour CoNLL, nous avons condensé les classes Worldwide pour comparer directement Worldwide et CoNLL, pour OntoNotes, nous avons condensé les classes OntoNotes pour correspondre au nouvel ensemble de classes. Voir l'Appendice E pour une explication complète. Ensuite, nous réentraînons le modèle Stanza pour OntoNotes et testons sur Worldwide, puis nous entraînons un modèle en utilisant le jeu de données Worldwide et testons contre OntoNotes, et enfin nous entraînons un modèle combiné et testons sur les deux jeux de données.

La dégradation des performances observée pour un modèle CoNLL étiquetant l'ensemble de données Worldwide se poursuit lors de l'utilisation d'un modèle OntoNotes sur l'ensemble de données Worldwide. Dans le cadre de la configuration expérimentale décrite ci-dessus, le modèle le plus performant, entraîné sur OntoNotes, utilisant Electra-Large comme couche inférieure, a obtenu un score F1 de 92,55 sur les entités. Sur le jeu de données Worldwide, cependant, il a obtenu un score de 77,00. Inversement, le modèle Electra-Large entraîné sur Worldwide a obtenu un score de 88,97 sur l'ensemble de test Worldwide, mais de 77,86 sur OntoNotes. Comme cela a été observé avec à la fois Stanza et CoreNLP sur CoNLL, cependant, un modèle entraîné sur les deux a bien performé sur les deux, obtenant un score de 87,79 sur l'ensemble de test Worldwide et de 91,62 sur OntoNotes.

p09-01.png

Tableau 8 : Scores F1 d'entité pour spaCy sur OntoNotes et Worldwide

Un type d'entité difficile à classer pour les modèles d'OntoNotes était Facility. Le modèle Electra-Large entraîné sur OntoNotes a deviné que 30 % des tokens Facility étaient Organization, par exemple, et 36 % du temps où il a prédit Facility, l'étiquette vraie était Location. Un exemple de cette erreur est "Ras Dashen, la plus haute montagne d'Éthiopie", que le modèle Electra-Large entraîné sur OntoNotes étiquette Facility, malgré le fait qu'une autre montagne, l'Everest, soit étiquetée Location dans OntoNotes.

Encore une fois, ces scores seront différents de ceux de la littérature en raison de certaines des classes laissées de côté. En outre, une certaine perte de performance dans l'ensemble de données combiné est due à des problèmes avec le mot "the" ou à des différences aussi banales dans les schémas d'étiquetage. Dans CoNLL et notre ensemble de données, « the » est rarement étiqueté comme faisant partie d'une entité, alors qu'OntoNotes étiquette fréquemment « the » dans des entités telles que « the White House ».

## 7.4 SpaCy sur OntoNotes

Un autre cadre de TAL couramment utilisé est spaCy, qui possède à la fois un modèle transformeur et un modèle non transformeur (Honnibal et al., 2020). Comme ces modèles sont entraînés sur OntoNotes, nous suivons la même réduction de classes que pour Stanza.

Le modèle spaCy qui n'utilise pas de transformeurs, en_core_web_sm, montre une très grande baisse de performance ; voir Tableau 8. C’est particulièrement vrai pour la partie autochtone de l’ensemble de données, comme nous l’avons observé dans d’autres contextes d’essai, sauf qu’ici, la dégradation est plus sévère. Le modèle en_core_web_trf montre une baisse plus faible, bien qu'il soit encore comparativement moins performant sur l'ensemble de données Worldwide que les modèles Stanza, qui ont été réentraînés avec les données d'entraînement Worldwide. Nous concluons que les modèles spaCy sont également affectés par les variations régionales dans les entités nommées. SpaCy performe relativement mieux en Afrique et est le plus affecté dans les contextes autochtone, latino-américain et moyen-oriental.

## 8 Conclusion

Nous introduisons un jeu de données NER composé de dépêches d'actualité en dehors de la Grande-Bretagne et de l'Amérique, conçu pour servir de jeu de données d'évaluation « antagoniste » pour les modèles NER en anglais uniquement entraînés sur des contextes américains ou britanniques. Nous constatons des limitations dans la NER de Stanza lorsqu'elle est entraînée uniquement sur CoNLL ou OntoNotes et testée dans des contextes mondiaux de l'anglais (baisse de 10 pour cent des scores F1 de test). Le modèle est le plus confus lorsque les indices contextuels, qui souvent désambiguïsent les entités nommées, sont absents. Cependant, les indices contextuels ne sont pas une panacée — nous constatons également que les jetons inconnus des contextes anglais mondiaux peuvent causer de la confusion malgré un contexte de phrase clair. Ces effets persistent avec l'ajout de plongements lexicaux pré-entraînés de word2vec, RoBERTa et ELECTRA, suggérant que les grands modèles ne sont pas une solution universelle au défi de la classification des contextes régionaux. Cela dit, nous constatons que le modèle entraîné sur l'anglais américain et britannique performe mieux sur les textes mondiaux avec l'ajout de plongements BERT que sans eux. Une des leçons à tirer de cette étude est qu’une façon d’atteindre des performances NER plus fortes dans un ensemble diversifié de contextes anglais est de s’entraîner sur des ensembles de données anglais plus diversifiés. En effet, nous constatons que le modèle combiné démontre de solides performances sur les deux ensembles de données. Par conséquent, nous proposons que les modèles de pointe existants feraient bien de combiner leurs données avec des corpus mondiaux anglais de même source.

## Limites

Tout d'abord, la perte de performance semble être liée à un vocabulaire incomplet, ce qui signifie que même si les modèles sont entraînés sur des ensembles de données de plus en plus diversifiés et volumineux, il y aura toujours davantage d'entités nommées issues de nouveaux contextes linguistiques qui seront absentes. Ainsi, nous constatons que les difficultés de NER en anglais dans des contextes en dehors des États-Unis ou du Royaume-Uni sont enracinées dans l'incomplétude des données d'entraînement, ce qui est un problème à échelle infinie. Toutefois, nous croyons que, compte tenu de nos constatations, l’inclusion d’un ensemble de données, même restreint, provenant de sources diverses vaut bien l’effort. Deuxièmement, nous admettons la grande quantité d'expérimentation restante à compléter. Avec des ensembles de données plus importants, nous nous attendons à ce que les performances du modèle sur cet ensemble de données s'améliorent considérablement par rapport à l'entraînement uniquement sur CoNLL03, mais nous n'avons pas tenté de tester des modèles entraînés sur des ensembles de données plus importants dominés par l'anglais américain ou britannique sur l'ensemble de données mondial. Nous prévoyons de mener cette recherche dans les mois à venir pour comprendre si les modèles modernes à grande échelle sont aptes à effectuer du NER dans des contextes linguistiques mondiaux en anglais. Enfin, nous ne pouvons pas dire comment cet effet pourrait se manifester dans d'autres langues, mais il serait intéressant de voir comment le concept que nous investiguons s'applique aux langues ayant une vaste diaspora ou une adoption mondiale élevée. Le français, l'espagnol, le néerlandais ou toute autre langue considérée comme langue principale dans plusieurs pays peuvent avoir des problèmes similaires; En effet, il existe souvent des outils de recherche distincts pour le portugais du Portugal ou du Brésil en raison du type d'effet étudié dans cet article.

## Déclaration éthique

Nous croyons que pour affirmer avec confiance que la NER est une tâche plus ou moins résolue en anglais, les modèles état de l'art devraient être capables d'atteindre de fortes performances dans tous les contextes anglais, pas seulement les plus populaires. Après tout, l'anglais est une langue largement parlée dans le monde entier, pas seulement dans les pays d'où il est originaire. Par conséquent, nous trouvons que les implications éthiques de notre travail sont d'apporter une plus grande équité à la performance des modèles NER anglais. De plus, puisque nous trouvons peu de travaux connexes sur la NER en anglais, il est probable que la NER dans d'autres langues manque également de recherches sur cette idée. Par exemple, les dialectes régionaux ou les contextes de langues telles que le chinois mandarin peuvent utiliser des entités nommées d'une manière différente de ce que nous croyons traditionnellement, ou utiliser des entités nommées entièrement différentes. Nous espérons que ce travail pourra inspirer d'autres à étudier cette question dans d'autres langues et à élargir l'impact éthique de notre travail au-delà de l'anglais.

Une question importante lors de l'utilisation de services d'étiquetage est de savoir si l'annotation est d'origine éthique ou non. Nous notons que notre main-d'œuvre d'étiquetage était composée de locuteurs anglais natifs d'un pays d'outre-mer comme une alternative aux étiqueteurs étudiants. À notre connaissance, après consultation de Datasaur et MLTwist, l'équipe d'annotateurs a reçu un salaire équitable par rapport au marché local. En outre, nous avons contacté directement Aya Data, le sous-traitant au Ghana, et ils ont répondu qu’ils appliquent les règles suivantes qui, selon eux, garantissent que les annoteurs sont traités équitablement:

Verser aux employés de l'annotation un salaire moyen de >5x le salaire minimum au Ghana

Employer tout le personnel à temps plein, avec des pensions payées. Cela signifie la sécurité de l'emploi et pas de travail de projet / contrats zéro heures

N'accepter aucun projet de modération de contenu explicite, ou tout ce qui exposera les employés à un contenu nuisible

Un entraînement régulier dans des compétences non liées à l'annotation, et des parcours de carrière structurés

Nous croyons que cela indique que l’équipe a été traitée équitablement et que l’ensemble de données peut être considéré comme provenant de sources éthiques.

## Remerciements

Christopher Manning est un boursier CIFAR. Nous aimerions remercier l'équipe d'annotation de Datasaur, MLTwist et Aya Data pour leur travail acharné. Nous tenons à remercier Percy Liang, Jeremy Cole, Shikhar Murty et le groupe Stanford NLP pour les discussions utiles que nous avons eues sur ce document. Les évaluateurs anonymes ont chacun donné plusieurs suggestions précieuses qui ont renforcé les arguments présentés ici. Enfin, nous tenons à remercier nos amis et notre famille pour leur soutien à notre travail.

## Notes

1 Une collection de références NER est disponible sur https://github.com/juand-r/entity-recognition-datasets

2 L'ensemble de données est disponible à l'adresse https://github.com/stanfordnlp/en-worldwide-newswire

3 https://stanfordnlp.github.io/stanza/

## Références

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Alan Akbik, Tanja Bergmann, Duncan Blythe, Kashif Rasul, Stefan Schweter, and Roland Vollgraf. 2019. FLAIR: An easy-to-use framework for state-of-the-art NLP. In NAACL 2019, 2019 Annual Conference of the North American Chapter of the Association for Computational Linguistics (Demonstrations), pages 54–59.

Kevin Clark, Minh-Thang Luong, Quoc V. Le, and Christopher D. Manning. 2020. Electra: Pre-training text encoders as discriminators rather than generators. In International Conference on Learning Representations.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116.

Ryan Cotterell and Kevin Duh. 2017. Low-resource named entity recognition with cross-lingual, character-level neural conditional random fields. In Proceedings of the Eighth International Joint Conference on Natural Language Processing (Volume 2: Short Papers), pages 91–96, Taipei, Taiwan. Asian Federation of Natural Language Processing.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. BERT: pre-training of deep bidirectional transformers for language understanding. CoRR, abs/1810.04805.

Maud Ehrmann, Matteo Romanello, Sven NajemMeyer, Antoine Doucet, and Simon Clematide. 2022. Extended overview of HIPE-2022: Named Entity Recognition and Linking in Multilingual Historical Documents. In Proceedings of the Working Notes of CLEF 2022 - Conference and Labs of the Evaluation Forum, volume 3180. CEUR-WS.

Elena Epure and Romain Hennequin. 2023. A human subject study of named entity recognition (NER) in conversational music recommendation queries. In Proceedings of the 17th Conference of the European Chapter of the Association for Computational Linguistics (EACL).

Jenny Rose Finkel, Trond Grenager, and Christopher Manning. 2005. Incorporating non-local information into information extraction systems by Gibbs sampling. In Proceedings of the 43rd Annual Meeting of the Association for Computational Linguistics (ACL'05), pages 363–370, Ann Arbor, Michigan. Association for Computational Linguistics.

Abbas Ghaddar, Philippe Langlais, Ahmad Rashid, and Mehdi Rezagholizadeh. 2021. Context-aware adversarial training for name regularity bias in named entity recognition. Transactions of the Association for Computational Linguistics, 9:586–604.

Filip Ginter, Jan Hajič, Juhani Luotolahti, Milan Straka, and Daniel Zeman. 2017. CoNLL 2017 shared task - automatically annotated raw texts and word embeddings. LINDAT/CLARIAH-CZ digital library at the Institute of Formal and Applied Linguistics (ÚFAL), Faculty of Mathematics and Physics, Charles University.

Pengcheng He, Jianfeng Gao, and Weizhu Chen. 2023. Debertav3: Improving deberta using electra-style pretraining with gradient-disentangled embedding sharing.

Sam Henry, Kevin Buchan, Michele Filannino, Amber Stubbs, and Ozlem Uzuner. 2019. 2018 n2c2 shared task on adverse drug events and medication extraction in electronic health records. Journal of the American Medical Informatics Association, 27(1):3–12.

Matthew Honnibal, Ines Montani, Sofie Van Landeghem, and Adriane Boyd. 2020. spaCy: Industrialstrength Natural Language Processing in Python.

David Lim. 2023. Dslim/bert-base-ner · hugging face.

Shuheng Liu and Alan Ritter. 2023. Do CoNLL-2003 named entity taggers still work well in 2023? In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 8254–8271, Toronto, Canada. Association for Computational Linguistics.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Roberta: A robustly optimized BERT pretraining approach. CoRR, abs/1907.11692.

Anita Louis, Alta De Waal, and Cobus Venter. 2006. Named entity recognition in a South African context. In Proceedings of the 2006 Annual Research Conference of the South African Institute of Computer Scientists and Information Technologists on IT Research in Developing Countries, SAICSIT '06, page 170–179, ZAF. South African Institute for Computer Scientists and Information Technologists.

Christopher D. Manning, Mihai Surdeanu, John Bauer, Jenny Rose Finkel, Steven Bethard, and David McClosky. 2014. The Stanford CoreNLP natural language processing toolkit. In Annual Meeting of the Association for Computational Linguistics.

Peng Qi, Yuhao Zhang, Yuhui Zhang, Jason Bolton, and Christopher D. Manning. 2020. Stanza: A Python natural language processing toolkit for many human languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations.

Stefan Schweter and Alan Akbik. 2020. FLERT: Document-level features for named entity recognition.

Erik F. Tjong Kim Sang and Fien De Meulder. 2003. Introduction to the CoNLL-2003 shared task: Language-independent named entity recognition. In Proceedings of the Seventh Conference on Natural Language Learning at HLT-NAACL 2003, pages 142–147.

Ralph Weischedel, Martha Palmer, Mitchell Marcus, Eduard Hovy, Sameer Pradhan, Lance Ramshaw, Nianwen Xue, Ann Taylor, Jeff Kaufman, Michelle Franchini, Mohammed El-Bachouti, Robert Belvin, and Ann Houston. 2013. OntoNotes Release 5.0.

Yuhao Zhang, Yuhui Zhang, Peng Qi, Christopher D Manning, and Curtis P Langlotz. 2021. Biomedical and clinical English model packages for the Stanza Python NLP library. Journal of the American Medical Informatics Association, 28(9):1892–1899.

Caleb Ziems, William Held, Jingfeng Yang, Jwala Dhamala, Rahul Gupta, and Diyi Yang. 2023. Multivalue: A framework for cross-dialectal English NLP.

## A Classes d'entités nommées

p13-01.png

Tableau 9: Classes d'entités nommées, avec définitions et exemples

## B Statistiques des ensembles de données

p13-02.png

Tableau 10: Statistiques par région. Les pays d'origine sont en outre ventilés à l'adresse https://github.com/stanfordnlp/en-worldwide-newswire

p13-03.png

Tableau 11 : Statistiques par Entraînement/Validation/Test

## C Hyperparamètres de Stanza

p13-04.png

Tableau 12 : Hyperparamètres utilisés pour l'entraînement des modèles Stanza NER

## D Condensation des étiquettes Worldwide

p14-01.png

Tableau 13 : Étiquettes Worldwide condensées en ensemble de 4 classes CoNLL

Un point important de divergence restant entre les jeux de données était notre inclusion des dates, tandis que CoNLL03 étiquette les dates comme O. Pour maintenir la cohérence avec CoNLL03, nous retirons toutes les balises Date.

## E Condensation des étiquettes OntoNotes

p14-02.png

Tableau 14 : Labels OntoNotes condensés dans l'ensemble de classes Worldwide

Nous notons que des étiquettes telles que Cardinal ont été ignorées car elles n'étaient pas annotées dans notre jeu de données Worldwide. De plus, en raison des différences dans la manière dont Date est annotée dans OntoNotes et notre jeu de données, elle est également ignorée. Dans OntoNotes, des durées de temps non nommées sont étiquetées, tandis que Worldwide n'étiquette pas de telles expressions.
