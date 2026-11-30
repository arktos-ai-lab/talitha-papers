> Machine translation (fr) of "Distant Supervision and Noisy Label Learning for Low Resource Named Entity Recognition: A Study on Hausa and Yorùbá" by David Ifeoluwa Adelani, Michael A. Hedderich, Dawei Zhu, Esther van den Berg, Dietrich Klakow, https://arxiv.org/abs/2003.08370, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## SUPERVISION DISTANTE ET APPRENTISSAGE DE LABELS BRUYANTS POUR LA RECONNAISSANCE D'ENTITÉS NOMMÉES EN LANGUES PEU DOTÉES : UNE ÉTUDE SUR LE HAUSA ET LE YORÙBÁ

David Ifeoluwa Adelani, Michael A. Hedderich, Dawei Zhu, Esther van den Berg, Dietrich Klakow

**Affiliations**  
David I. Adelani1 ∗, Michael A. Hedderich1 ∗, Dawei Zhu1 ∗, Esther van den Berg2, Dietrich Klakow1  
1Spoken Language Systems (LSV), Saarland University, Saarland Informatics Campus, Germany  
2Institute for Computational Linguistics, Heidelberg University, Germany  


## RÉSUMÉ

Le manque de données d'apprentissage étiquetées a limité le développement d'outils de traitement du langage naturel, tels que la reconnaissance d'entités nommées, pour de nombreuses langues parlées dans les pays en développement. Des techniques telles que la supervision à distance et la supervision faible peuvent être utilisées pour créer des données étiquetées de manière (semi-)automatique. De plus, pour atténuer certains des effets négatifs des erreurs dans l'annotation automatique, des méthodes de traitement du bruit peuvent être intégrées. Les plongements lexicaux pré-entraînés sont un autre composant clé de la plupart des classifieurs neuronaux d'entités nommées. Avec l'avènement d'embeddings de mots contextuels plus complexes, un compromis intéressant entre la taille du modèle et les performances apparaît. Bien que ces techniques aient montré qu'elles fonctionnaient bien dans des environnements à ressources élevées, nous voulons étudier comment elles fonctionnent dans des scénarios à faibles ressources. Dans ce travail, nous effectuons une reconnaissance d'entités nommées pour le Hausa et le Yorùbá, deux langues largement parlées dans plusieurs pays en développement. Nous évaluons différentes approches d'embedding et montrons que la supervision à distance peut être utilisée avec succès dans un scénario réaliste à ressources limitées où elle peut plus que doubler la performance d'un classificateur.

## 1 INTRODUCTION

La reconnaissance d'entités nommées (NER) est une tâche de classification qui identifie les mots dans un texte qui font référence à des entités (telles que les dates, les noms de personnes, d'organisations et de lieux). C'est une tâche centrale du traitement du langage naturel et un composant de nombreuses applications en aval telles que les moteurs de recherche, les graphes de connaissances et les assistants personnels. Pour les langues bien dotées en ressources comme l'anglais, il s'agit d'un problème bien étudié avec des systèmes complexes de pointe atteignant des scores F1 proches ou supérieurs à 90 % sur les jeux de données standard CoNLL03 (Baevski et al., 2019) et Ontonotes (Akbik et al., 2018). Ces dernières années, la recherche s'est étendue à un plus grand nombre de langues, y compris celles des pays en développement (Christianson et al., 2018 ; Zhang et al., 2018 ; Mayhew et al., 2019 ; Cao et al., 2019). Souvent, pour ces langues (comme le Hausa et le Yorùbá étudiés ici), il existe une grande population ayant accès aux appareils numériques et à Internet (et donc au texte numérique), mais les outils de traitement du langage naturel (NLP) ne les supportent pas.

Une raison clé est l'absence de données d'entraînement étiquetées nécessaires pour entraîner ces systèmes. Alors que les données de référence étiquetées manuellement ne sont souvent disponibles qu'en petites quantités, il est généralement beaucoup plus facile d'obtenir de grandes quantités de texte non étiqueté. Des méthodes de supervision distantes et faibles peuvent ensuite être utilisées pour créer des données étiquetées de manière (semi-) automatique. En utilisant le contexte (Mahajan et al., 2018; Wang et al., 2019), les connaissances et ressources externes (Li et al., 2017; Pan et al., 2017), les règles d'experts (Ratner et al., 2016; 2019) ou l'auto-apprentissage (Chen et al., 2018; Paul et al., 2019), un corpus ou un ensemble de données peut être étiqueté rapidement et à moindre coût. En outre, une variété de méthodes de traitement du bruit ont été proposées pour contourner les effets négatifs que les erreurs dans cette annotation automatique pourraient avoir sur la performance d'un classificateur d'apprentissage automatique.

Dans ce travail, nous étudions deux méthodes de supervision à distance pour NER: les règles d'annotation automatique et la correspondance des listes d'entités à partir d'une source de connaissances externe. Bien que la supervision à distance ait été utilisée avec succès pour les langues à ressources élevées, il n'est pas évident que celles-ci fonctionnent également dans des environnements à faibles ressources où la quantité d'informations externes disponibles pourrait être beaucoup plus faible. Le graphe de connaissances de Wikidata, par exemple, contient 4 millions de noms de personnes en anglais, tandis que seulement 32 mille noms de ce type sont disponibles en Yorùbá, dont beaucoup sont des noms occidentaux.

Orthogonalement à la supervision à distance, le pré-entraînement des plongements lexicaux est un composant clé pour l'entraînement de nombreux modèles neuronaux de TAL. Une représentation vectorielle pour les mots est construite de manière non supervisée, c'est-à-dire sur du texte non étiqueté. Les techniques d'embedding standards incluent Word2Vec (Mikolov et al., 2013), GloVe (Pennington et al., 2014) et FastText (Bojanowski et al., 2016). Au cours des deux dernières années, des embeddings de mots contextuels ont été proposés (Peters et al., 2018; Radford et al., 2019; Devlin et al., 2019). Au prix d'une taille de modèle beaucoup plus grande, ces représentations vectorielles prennent en compte le contexte des mots et ont démontré leur supériorité par rapport à d'autres embeddings dans de nombreuses tâches. Dans cette étude, nous évaluons les deux types de représentations.

Les questions clés qui nous intéressent dans cet article sont: Comment les modèles NER fonctionnent-ils pour Hausa et Yorùbá, deux langues de pays en développement? Les techniques de supervision à distance reposant sur des informations externes sont-elles également utiles dans des contextes à faibles ressources? Comment les embeddings de mots simples et contextuels font-ils un compromis entre la taille du modèle et les performances ?

## 2 CONTEXTE ET MÉTHODES

## 2.1 LANGUES

La langue Hausa est la deuxième langue autochtone la plus parlée en Afrique avec plus de 40 millions de locuteurs natifs (Eberhard et al., 2019), et l’une des trois langues principales du Nigeria, avec l’Igbo et le Yorùbá. La langue est native de la partie Nord du Nigeria et de la partie Sud du Niger, et elle est largement parlée en Afrique de l'Ouest et centrale comme langue de commerce dans huit autres pays : Bénin, Ghana, Cameroun, Togo, Côte d'Ivoire, Tchad, Burkina Faso et Soudan. Hausa a plusieurs dialectes, mais celui considéré comme standard Hausa est le Kananci parlé dans l'ancienne ville de Kano au Nigeria. Kananci est le dialecte populairement utilisé dans de nombreux médias d'information locaux (par exemple VON news ) et internationaux tels que BBC, VOA, DW et Radio France Internationale. Le haoussa est une langue tonale mais les tons sont souvent ignorés dans les écrits, la langue est écrite dans un alphabet latin modifié. Malgré la popularité du haoussa en tant que langue régionale importante en Afrique et sa popularité dans les médias d'information, il dispose de très peu, voire d'aucune donnée étiquetée pour des tâches courantes de TAL telles que la classification de textes, la reconnaissance d'entités nommées et les systèmes de questions-réponses.

La langue Yorùbá est la troisième langue autochtone la plus parlée en Afrique après le swahili et le haoussa avec plus de 35 millions de locuteurs natifs (Eberhard et al., 2019). La langue est native de la partie Sud-Ouest du Nigeria et de la partie Sud du Bénin, et elle est également parlée dans d'autres pays comme la République du Togo, le Ghana, la Côte d'Ivoire, la Sierra Leone, Cuba et le Brésil. Le yorùbá possède plusieurs dialectes, mais la langue écrite a été standardisée par le Comité consultatif conjoint sur l'éducation de 1974 (Asahiah et al., 2017). Elle compte 25 lettres, sans les caractères latins (c, q, v, x et z) et avec des caractères supplémentaires (ẹ, gb, ṣ, ọ). Le yorùbá est une langue tonale et les tons sont représentés par des diacritiques dans le texte écrit. Il existe trois tons en yorùbá, à savoir le ton bas ( \ ), le ton moyen ("-") et le ton haut (/). Le ton moyen est généralement ignoré dans les écrits. Souvent, les articles écrits en ligne, y compris les articles de presse comme BBC et VON ignorent les diacritiques. Ignorer les signes diacritiques rend difficile l'identification ou la prononciation des mots à moins qu'ils ne soient dans un contexte. Par exemple, owó (argent), ọwọ̀ (balai), òwò (affaires), ọ̀wọ̀ (honneur), ọwọ́ (main) et ọ̀wọ́ (groupe) seront mappés à owo sans signes diacritiques. Similaire à la langue haoussa, il existe peu ou pas de jeux de données étiquetés pour les tâches de traitement automatique du langage naturel.

## 2.2 JEUX DE DONNÉES ET EMBEDDINGS

Les données Hausa utilisées dans cet article font partie du pack de langue LORELEI. Il se compose de données BOLT (Broad Operational Language Translation) recueillies à partir de sites d'actualités, de forums, de blogs, d'articles Wikipédia et de messages Twitter. Nous utilisons un split de 10k d'entraînement et 1k d'instances de test. En raison de l'indisponibilité publique des données hausas au moment de la rédaction, nous n'avons pu effectuer qu'un ensemble limité d'expériences sur celles-ci.

Les données Yorùbá NER utilisées dans ce travail sont le corpus annoté d'articles d'actualités de Global Voices récemment publié par Alabi et al. (2020). Le jeu de données est constitué de 1 101 phrases (26k jetons) divisées en 709 phrases d'entraînement, 113 phrases de validation et 279 phrases de test selon un ratio de division de 65 % / 10 % / 25 %. Les entités nommées dans le jeu de données sont les noms de personnes (PER), l'organisation (ORG), le lieu (LOC) et la date et l'heure (DATE). Tous les autres jetons se voient attribuer une étiquette "O".

Pour l'entraînement de la reconnaissance d'entités nommées (NER) en Yorùbá, nous utilisons les embeddings FastText en Yorùbá (Alabi et al., 2020) et le multilingual-BERT qui a été entraîné sur 104 langues, dont le Yorùbá. Au lieu des plongements fastText originaux de Bojanowski et al. (2016), nous avons choisi les plongements fastText entraînés sur un jeu de données multidomaine et de haute qualité (Alabi et al., 2020) car il donnait de meilleurs scores de similarité de mots.

## 2.3 SUPERVISION DISTANTE ET FAIBLE

Dans ce travail, nous nous appuyons sur deux sources de supervision distante choisies pour sa facilité d’application :

Les règles permettent d'appliquer les connaissances des experts du domaine sans l'effort manuel d'étiqueter chaque instance. Ils sont particulièrement adaptés aux entités qui suivent des motifs spécifiques, comme les expressions temporelles dans le texte (voir aussi Strötgen et al., 2018). Nous les utilisons pour l'entité DATE. En Yoruba, les expressions de date sont écrites avec les mots-clés "ọjọ́" (jour), "oṣù" (mois), et "ọdụ́n" (année). De même, les expressions de temps sont écrites avec des mots-clés tels que "wákàt" (heure), "ìṣẹ́jú" (minute) et "ìṣẹ́jú-aaya" (secondes). Les expressions relatives de date et d'heure sont aussi écrites avec les mots-clés "ḷodụ́n" (dans l'année), "loṣù" (dans le mois), "lọsẹ̀" (dans la semaine), "lọjọ́" (dans le jour). Un exemple d'expression de date est :

« 8 décembre 2018 » en yorùbá se traduit par « ọjọ́ 8 oṣù Ọpẹ̀, ọdún 2018 »

Les listes d'entités peuvent être obtenues à partir de diverses sources comme les annuaires, les dictionnaires, les annuaires téléphoniques, les données de recensement et les catégories de Wikipédia (Ratinov & Roth, 2009). Ces dernières années, les bases de connaissances comme Freebase et Wikidata sont devenues une autre option pour récupérer des listes d'entités de manière structurée. Une liste d'entités est créée en extrayant tous les noms de ce type d'une source de connaissance (par exemple tous les noms de personnes de Wikidata). Si un mot ou un jeton du texte non étiqueté correspond à une entrée dans une liste d'entités, l'étiquette correspondante lui est attribuée. Les experts peuvent ajouter des heuristiques à cet étiquetage automatique qui améliorent le jumelage (Dembowski et al., 2017). Celles-ci incluent par exemple la normalisation de la forme grammaticale des mots ou le filtrage des faux positifs courants.

Une autre méthode populaire pour le NER à faibles ressources est l’utilisation de l’information interlinguistique (Rahimi et al., 2019). Les alternatives à la supervision à distance sont le crowdsourcing (Rehbein & Ruppenhofer, 2017) et les annotations par non-experts (Mayhew & Roth, 2018).

## 2.4 Apprendre avec des étiquettes bruyantes

Les étiquettes obtenues par des méthodes de supervision à distance et de supervision faible ont tendance à contenir une grande quantité d'erreurs. Dans le jeu de données Food101N (Lee et al., 2018), environ 20 % des étiquettes obtenues automatiquement sont incorrectes, tandis que pour Clothing1M (Xiao et al., 2015), le taux de bruit est de plus de 60 %. Apprentissage avec ces données supplémentaires, bruyamment étiquetées, peut entraîner une performance de classification inférieure par rapport à un simple entraînement sur un petit ensemble d'étiquettes propres (cf. par exemple Fang & Cohn (2016)). Une variété de techniques ont été proposées pour gérer le bruit des étiquettes, comme la modélisation du processus de bruit sous-jacent (Lange et al., 2019) et le filtrage des instances bruitées (Yang et al., 2018; Nguyen et al., 2020). Frenay & Verleysen (2014) donne une introduction approfondie à ce domaine et Algan & Ulusoy (2019) passe en revue les approches plus récentes, en se concentrant sur le domaine de la vision.

Dans ce travail, nous expérimentons trois techniques de traitement du bruit. L'approche de Bekker & Goldberger (2016) estime un canal de bruit en utilisant l'algorithme EM. Il traite toutes les étiquettes comme potentiellement bruitées et ne fait pas de distinction entre une partie propre et une partie bruitée des données. En revanche, la méthode de Hedderich & Klakow (2018) exploite l'existence d'un petit ensemble d'étiquettes de référence, quelque chose qui - selon notre expérience - est souvent disponible même dans des contextes de faible ressource. Avoir un si petit ensemble d'étiquettes propres est bénéfique à la fois pour le modèle principal lui-même ainsi que pour la technique de traitement du bruit.

(a) Performance du Bi-LSTM sur le haoussa (PER uniquement) (b) Qualité de la supervision distante (sur le test) (c) Supervision distante : Couverture de Wikidata pour les noms de personnes (sur l'entraînement)

p04-01.png

Les deux approches modélisent la relation entre les étiquettes propres et bruyantes à l'aide d'une matrice de confusion. Cela permet d'adapter la distribution des étiquettes bruyantes à celle des étiquettes propres pendant l'entraînement. Pour un cadre avec 5 étiquettes, cela ne nécessite que 5² = 25 paramètres supplémentaires à estimer, ce qui peut être bénéfique lorsque peu de données d'entraînement sont disponibles. La technique de Veit et al. (2017) (adaptée au NER par Hedderich & Klakow (2018)) entraîne un réseau de neurones artificiels plus complexe pour nettoyer les étiquettes bruitées avant de s'entraîner avec elles. Il prend également en compte les caractéristiques lors du nettoyage du bruit et il pourrait, par conséquent, être en mesure de modéliser des processus de bruit plus complexes. Les trois techniques peuvent être facilement ajoutées aux architectures de réseaux de neurones standards existantes pour la NER.

## 3 MODÈLES & PARAMÈTRES EXPÉRIMENTAUX

Hausa La supervision à distance sur Hausa a été effectuée en utilisant des listes de noms de personnes extraites des données de Wikipedia. Étant donné que nous avions un accès limité aux données, nous avons testé un paramètre binaire simplifié NER-tagging (PERSON-tags seulement). Comme modèle de base, nous avons utilisé un modèle Bi-LSTM développé pour le marquage des parties du discours (Plank et al., 2016). Pour le traitement du bruit, nous appliquons le modèle Noise Channel de Bekker & Goldberger (2016).

Pour le Yorùbá, les listes d'entités ont été créées en extrayant les entités de personnes, de lieux et d'organisations de Wikidata en anglais et en Yorùbá. En outre, une liste de noms de personnes au Nigeria a été obtenue à partir d’un site Web Yorùbá Name 6 (8 365 noms) et d’une liste de personnes populaires Hausa, Igbo, Fulani et Yorùbá sur Wikipedia (9 241 noms au total). Comme heuristique manuelle, une longueur minimale de nom de 2 a été fixée pour l'extraction de PER (sauf pour les noms nigérians), LOC et ORG. Les noms nigérians ont été définis pour inclure des noms d'une longueur minimale de 3. Pour l'étiquette DATE, un locuteur natif du Yorùbá a écrit certaines règles d'annotation en utilisant 11 "mots-clés de date" ("ọjọ́", "ọsẹ̀", "osụ̀", "ọdụ́n", "wákàt", "ḷodụ́n", "ḷodụ́n-un", "ọdụ́n-un", "lọsẹ̀", "lọjọ́", "aago") suivant ces deux critères : (1) Un jeton est un mot-clé de date ou suit un mot-clé de date dans une séquence. (2) Un jeton est un chiffre. Pour le Yorùbá, nous évaluons quatre configurations avec différentes quantités de données propres, à savoir 1k, 2k, 4k et le jeu de données complet. En tant que données supervisées à distance avec des étiquettes bruitées, le jeu de données complet est utilisé. De plus, 19 559 mots de 18 articles du Global News Corpus (différents des articles du corpus d'apprentissage) ont été automatiquement annotés.

Le modèle Bi-LSTM se compose d'une couche Bi-LSTM suivie d'une couche linéaire pour extraire les caractéristiques d'entrée. La couche Bi-LSTM possède un état caché de 300 dimensions pour chaque direction. Pour la classification finale, une couche linéaire supplémentaire est ajoutée pour produire en sortie les distributions de classe prédites. Pour la gestion du bruit, nous expérimentons le modèle Confusion Matrix de Hedderich & Klakow (2018) et le modèle Cleaning de Veit et al. (2017). Nous répétons toutes les expériences Bi-LSTM 20 fois et rapportons le score F1 moyen (suivant l'approche de Tjong Kim Sang & De Meulder (2003)) et l'erreur standard.

Le modèle BERT est obtenu en ajustant finement les embeddings BERT pré-entraînés sur des données NER avec un classificateur CRF supplémentaire non entraîné. Nous avons ajusté finement tous les paramètres de BERT, y compris ceux du CRF, de manière end-to-end. Il a été démontré que cela donne de meilleures performances que l'utilisation de caractéristiques de mots extraites de BERT pour entraîner un classificateur (Devlin et al., 2019). Le résultat de l'évaluation est obtenu comme une moyenne de 5 runs, nous rapportons le score F1 et l'erreur standard dans la section des résultats.

p05-01.png

Figure 1 : Scores F1 et erreur standard pour le Yorùbá.

## 4 RÉSULTATS

Les résultats pour Hausa sont donnés dans le tableau 1a. L'entraînement avec un mélange de 50 % de données propres et 50 % de données supervisées à distance obtient un score F1 inférieur de 15 points par rapport à l'utilisation de l'intégralité des données 100 % propres, ce qui est attendu en raison de la qualité inférieure des étiquettes supervisées à distance. L'utilisation du canal de bruit comble la moitié de cet écart. En raison de la disponibilité limitée de l'ensemble de données, nous n'avons malheureusement pas pu étudier cela plus avant, mais il montre déjà les avantages qui sont possibles grâce à la manipulation du bruit.

Une évaluation de la supervision à distance pour Yorùbá est donnée dans le tableau 1b. La qualité des étiquettes annotées automatiquement diffère entre les classes. Les lieux fonctionnent mieux que les noms de personnes et d'organisations, probablement parce que les lieux sont moins divers et mieux couverts dans Wikidata. Avec des règles de date simples, nous obtenons déjà un score F1 de 48%. Cela montre l'importance de tirer parti des connaissances des locuteurs natifs dans les annotations automatiques. Dans l'ensemble, une annotation décente peut être obtenue par la supervision à distance et elle surpasse même certains des modèles d'apprentissage automatique réels dans le contexte de faibles ressources. Le tableau 1c compare l'utilisation de Wikidata uniquement comme source de données par rapport à l'ajout de listes supplémentaires de noms de personnes obtenues manuellement. Alors que l'ajout d'une liste de noms Yorùbá n'améliore que légèrement le rappel, l'intégration de noms nigérians aide à stimuler le rappel de 13 points.

Les résultats expérimentaux pour Yorùbá sont donnés dans la Figure 1. Le paramétrage diffère des expériences avec le Hausa en ce sens qu'il y a un petit ensemble d'entraînement propre et des données supplémentaires, supervisées à distance. Pour le modèle Bi-LSTM, l'ajout d'étiquettes supervisées à distance aide toujours. Dans les contextes peu dotés avec 1k et 2k données étiquetées, cela fait plus que doubler les performances. La gestion du bruit dans la supervision à distance peut entraîner de légères améliorations. L'approche de nettoyage du bruit a quelques difficultés tandis que l'architecture de matrice de confusion donne de meilleurs résultats dans la majorité des scénarios. En s'entraînant sur des données étiquetées de 5k avec des données supervisées à distance et un traitement du bruit, on peut obtenir des performances proches de celles obtenues en utilisant le jeton complet de 17k étiqueté manuellement.

Le modèle Bi-LSTM possède 1,50 million de paramètres (1,53 million pour le modèle de nettoyage), tandis que BERT en possède 110 millions. Il existe un compromis évident entre la taille du modèle et ses performances. Le modèle BERT est 70 fois plus grand et obtient constamment de meilleurs résultats grâce à ses plongements contextuels plus complexes, pré-entraînés sur davantage de données. Néanmoins, le score F1 diminue également de près de la moitié pour le modèle BERT dans le paramètre 1k par rapport à l'ensemble de données complet. Pour 1k et 2k données étiquetées, la supervision à distance aide à améliorer les performances du modèle. Cependant, une fois que le modèle entraîné uniquement sur des données propres atteint un score F1 plus élevé que la technique de supervision à distance, le modèle entraîné sur des données propres et supervisées à distance se détériore. Cela suggère que le modèle BERT sur-ajuste trop sur le bruit dans la supervision distante.

## 5 CONCLUSION

Dans cette étude, nous avons analysé les techniques de supervision à distance et le traitement du bruit d'étiquette pour NER en Hausa et Yorùbá, deux langues de pays en développement. Nous avons montré qu'ils peuvent être exploités avec succès dans un scénario réaliste à faibles ressources pour doubler la performance d'un classificateur. Si la taille du modèle n'est pas une contrainte, le modèle BERT plus complexe surpasse clairement l'architecture Bi-LSTM plus petite. Néanmoins, il existe encore un grand écart entre le modèle le plus performant sur Yorùbá avec un score F1 de 66 et l'état de l'art en anglais autour de 90.

Nous constatons plusieurs suivis intéressants de ces évaluations. À l'avenir, nous voulons évaluer si les méthodes de traitement du bruit peuvent également permettre au modèle BERT plus complexe de bénéficier d'une supervision à distance. En ce qui concerne la complexité du modèle, il serait intéressant d'expérimenter avec des modèles plus compacts comme DistilBERT (Sanh et al., 2019) qui atteignent une performance similaire avec une taille de modèle plus petite pour les configurations riches en ressources. En général, nous voulons étudier plus en profondeur les compromis entre la complexité du modèle et l'entrainabilité dans des scénarios à faibles ressources.

## REMERCIEMENTS

Les expériences sur Hausa ont été possibles grâce à la collaboration avec Florian Metze et CMU dans le cadre du projet LORELEI. Financé par la Deutsche Forschungsgemeinschaft (DFG, Fondation allemande pour la recherche) projet-id 232722074 SFB 1102, les projets Horizon 2020 financés par l'UE ROXANNE sous l'accord de subvention n° 833635 et COMPRISE (http://www.compriseh2020.eu/) sous l'accord de subvention n° 3081705.

## Notes

∗ Contribution égale.

1 https://www.von.gov.ng/hausa/

2 https://www.von.gov.ng/yoruba/, and https://www.bbc.com/yoruba

3 https://www.darpa.mil/program/low-resource-languages-for-emergent-incidents

4 https://yo.globalvoices.org/

5 https://github.com/google-research/bert/blob/master/multilingual.md

6 http://www.yorubaname.com/

## RÉFÉRENCES

Alan Akbik, Duncan Blythe, and Roland Vollgraf. Contextual string embeddings for sequence labeling. In Proceedings of the 27th International Conference on Computational Linguistics, pp. 1638–1649, Santa Fe, New Mexico, USA, August 2018. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/C18-1139.

Jesujoba O Alabi, Kwabena Amponsah-Kaakyire, David I Adelani, and Cristina España-Bonet. Massive vs. curated word embeddings for low-resourced languages. the case of Yor\ub\'a and Twi. In LREC, 2020.

Görkem Algan and Ilkay Ulusoy. Image classification with deep learning in the presence of noisy labels: A survey. CoRR, abs/1912.05170, 2019.

F. O. Asahiah, O. A. Odejobi, and E. R. Adagunodo. Restoring tone-marks in standard yoruba electronic text: Improved model. Computer Science, 18(3):301–315, 2017.

Alexei Baevski, Sergey Edunov, Yinhan Liu, Luke Zettlemoyer, and Michael Auli. Cloze-driven pretraining of self-attention networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing, EMNLP-IJCNLP 2019, Hong Kong, China, November 3-7, 2019, pp. 5359–5368, 2019. doi: 10.18653/v1/D19-1539. URL https://doi.org/10.18653/v1/D19-1539.

Alan Joseph Bekker and Jacob Goldberger. Training deep neural-networks based on unreliable labels. In 2016 IEEE International Conference on Acoustics, Speech and Signal Processing, ICASSP 2016, Shanghai, China, March 20-25, 2016, pp. 2682–2686, 2016. doi: 10.1109/ICASSP.2016.7472164. URL https://doi.org/10.1109/ICASSP.2016.7472164.

Piotr Bojanowski, Edouard Grave, Armand Joulin, and Tomas Mikolov. Enriching word vectors with subword information. arXiv preprint arXiv:1607.04606, 2016.

Yixin Cao, Zikun Hu, Tat-Seng Chua, Zhiyuan Liu, and Heng Ji. Low-resource name tagging learned with weakly labeled data. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing, EMNLP-IJCNLP 2019, Hong Kong, China, November 3-7, 2019, pp. 261–270, 2019. doi: 10.18653/v1/D19-1025. URL https://doi.org/10.18653/v1/D19-1025.

Chenhua Chen, Yue Zhang, and Yuze Gao. Learning how to self-learn: Enhancing self-training using neural reinforcement learning. In 2018 International Conference on Asian Language Processing, IALP 2018, Bandung, Indonesia, November 15-17, 2018, pp. 25–30, 2018. doi: 10.1109/IALP. 2018.8629107. URL https://doi.org/10.1109/IALP.2018.8629107.

Caitlin Christianson, Jason Duncan, and Boyan A. Onyshkevych. Overview of the DARPA LORELEI program. Machine Translation, 32(1-2):3–9, 2018. doi: 10.1007/s10590-017-9212-4. URL https://doi.org/10.1007/s10590-017-9212-4.

Julia Dembowski, Michael Wiegand, and Dietrich Klakow. Language independent named entity recognition using distant supervision. In Proceedings of Language and Technology Conference, 2017.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. BERT: pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL-HLT 2019, Minneapolis, MN, USA, June 2-7, 2019, Volume 1 (Long and Short Papers), pp. 4171–4186, 2019. doi: 10.18653/v1/n19-1423. URL https://doi.org/10.18653/v1/n19-1423.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig (eds.). Ethnologue: Languages of the world. twenty-second edition., 2019. URL http://www.ethnologue.com.

Meng Fang and Trevor Cohn. Learning when to trust distant supervision: An application to low-resource pos tagging using cross-lingual projection. In Proceedings of the 20th SIGNLL Conference on Computational Natural Language Learning, 2016. doi: 10.18653/v1/K16-1018.

B. Frenay and M. Verleysen. Classification in the presence of label noise: A survey. IEEE Transactions on Neural Networks and Learning Systems, 25(5):845–869, 2014. doi: 10.1109/TNNLS. 2013.2292894.

Michael A. Hedderich and Dietrich Klakow. Training a neural network in a low-resource setting on automatically annotated noisy data. In Proceedings of the Workshop on Deep Learning Approaches for Low-Resource NLP. Association for Computational Linguistics, July 2018.

Lukas Lange, Michael A. Hedderich, and Dietrich Klakow. Feature-dependent confusion matrices for low-resource ner labeling with noisy labels. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pp. 3545–3550. Association for Computational Linguistics, 2019. doi: 10.18653/v1/D19-1362.

Kuang-Huei Lee, Xiaodong He, Lei Zhang, and Linjun Yang. Cleannet: Transfer learning for scalable image classifier training with label noise. In 2018 IEEE Conference on Computer Vision and Pattern Recognition, CVPR 2018, Salt Lake City, UT, USA, June 18-22, 2018, pp. 5447–5456, 2018. doi: 10.1109/CVPR.2018.00571.

Wen Li, Limin Wang, Wei Li, Eirikur Agustsson, and Luc Van Gool. Webvision database: Visual learning and understanding from web data. CoRR, abs/1708.02862, 2017.

Dhruv Mahajan, Ross Girshick, Vignesh Ramanathan, Kaiming He, Manohar Paluri, Yixuan Li, Ashwin Bharambe, and Laurens van der Maaten. Exploring the limits of weakly supervised pretraining. In Vittorio Ferrari, Martial Hebert, Cristian Sminchisescu, and Yair Weiss (eds.), Computer Vision – ECCV 2018, pp. 185–201. Springer International Publishing, 2018.

Stephen Mayhew and Dan Roth. Talen: Tool for annotation of low-resource entities. In Proceedings of ACL 2018: System Demonstrations, 2018. URL http://aclweb.org/anthology/P18-4014.

Stephen Mayhew, Snigdha Chaturvedi, Chen-Tse Tsai, and Dan Roth. Named entity recognition with partially annotated training data. In Proceedings of the 23rd Conference on Computational Natural Language Learning (CoNLL), pp. 645–655, Hong Kong, China, November 2019. Association for Computational Linguistics. doi: 10.18653/v1/K19-1060. URL https://www.aclweb.org/anthology/K19-1060.

Tomas Mikolov, Kai Chen, Greg Corrado, and Jeffrey Dean. Efficient estimation of word representations in vector space. In 1st International Conference on Learning Representations, ICLR 2013, Scottsdale, Arizona, USA, May 2-4, 2013, Workshop Track Proceedings, 2013. URL http://arxiv.org/abs/1301.3781.

T. Nguyen, C. K. Mummadi, T. P. N. Ngo, T. H. P. Nguyen, L. Beggel, and T. Brox. Self: learning to filter noisy labels with self-ensembling. In International Conference on Learning Representations (ICLR), 2020.

Xiaoman Pan, Boliang Zhang, Jonathan May, Joel Nothman, Kevin Knight, and Heng Ji. Cross-lingual name tagging and linking for 282 languages. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 1946–1958, Vancouver, Canada, July 2017. Association for Computational Linguistics. doi: 10.18653/v1/P17-1178. URL https://www.aclweb.org/anthology/P17-1178.

Debjit Paul, Mittul Singh, Michael A. Hedderich, and Dietrich Klakow. Handling noisy labels for robustly learning from self-training data for low-resource sequence labeling. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Student Research Workshop, pp. 29–34, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-3005.

Jeffrey Pennington, Richard Socher, and Christopher D. Manning. Glove: Global vectors for word representation. In Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing, EMNLP 2014, October 25-29, 2014, Doha, Qatar, A meeting of SIGDAT, a Special Interest Group of the ACL, pp. 1532–1543, 2014. doi: 10.3115/v1/d14-1162. URL https://doi.org/10.3115/v1/d14-1162.

Matthew E. Peters, Mark Neumann, Mohit Iyyer, Matt Gardner, Christopher Clark, Kenton Lee, and Luke Zettlemoyer. Deep contextualized word representations. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL-HLT 2018, New Orleans, Louisiana, USA, June 1-6, 2018, Volume 1 (Long Papers), pp. 2227–2237, 2018. doi: 10.18653/v1/n18-1202. URL https://doi.org/10.18653/v1/n18-1202.

Barbara Plank, Anders Søgaard, and Yoav Goldberg. Multilingual part-of-speech tagging with bidirectional long short-term memory models and auxiliary loss. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pp. 412–418, Berlin, Germany, August 2016. Association for Computational Linguistics. doi: 10.18653/v1/P16-2067. URL https://www.aclweb.org/anthology/P16-2067.

Alec Radford, Jeff Wu, Rewon Child, David Luan, Dario Amodei, and Ilya Sutskever. Language models are unsupervised multitask learners. 2019.

Afshin Rahimi, Yuan Li, and Trevor Cohn. Massively multilingual transfer for NER. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pp. 151–164, Florence, Italy, July 2019. Association for Computational Linguistics. doi: 10.18653/v1/P19-1015. URL https://www.aclweb.org/anthology/P19-1015.

Lev Ratinov and Dan Roth. Design challenges and misconceptions in named entity recognition. In Proceedings of the SIGNLL Conference on Computational Natural Language Learning (CoNLL 2009), 2009.

Alexander Ratner, Stephen H. Bach, Henry Ehrenberg, Jason Fries, Sen Wu, and Christopher Ré. Snorkel: rapid training data creation with weak supervision. The VLDB Journal, Jul 2019. ISSN 0949-877X. doi: 10.1007/s00778-019-00552-1. URL https://doi.org/10.1007/s00778-019-00552-1.

Alexander J Ratner, Christopher M De Sa, Sen Wu, Daniel Selsam, and Christopher Ré. Data programming: Creating large training sets, quickly. In D. D. Lee, M. Sugiyama, U. V. Luxburg, I. Guyon, and R. Garnett (eds.), Advances in Neural Information Processing Systems 29, pp. 3567–3575. Curran Associates, Inc., 2016.

Ines Rehbein and Josef Ruppenhofer. Detecting annotation noise in automatically labelled data. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 1160–1170, Vancouver, Canada, July 2017. Association for Computational Linguistics. doi: 10.18653/v1/P17-1107. URL https://www.aclweb.org/anthology/P17-1107.

Victor Sanh, Lysandre Debut, Julien Chaumond, and Thomas Wolf. Distilbert, a distilled version of BERT: smaller, faster, cheaper and lighter. CoRR, abs/1910.01108, 2019. URL http://arxiv.org/abs/1910.01108.

Jannik Strötgen, Michael Gertz, Graeme Hirst, and Ruihong Huang. Domain-sensitive temporal tagging. Computational Linguistics, 44(2), 2018.

Erik F. Tjong Kim Sang and Fien De Meulder. Introduction to the CoNLL-2003 shared task: Language-independent named entity recognition. In Proceedings of the Seventh Conference on Natural Language Learning at HLT-NAACL 2003, pp. 142–147, 2003.

Andreas Veit, Neil Alldrin, Gal Chechik, Ivan Krasin, Abhinav Gupta, and Serge J. Belongie. Learning from noisy large-scale datasets with minimal supervision. In Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR), 2017. doi: 10.1109/CVPR.2015. 7298885.

Hao Wang, Bing Liu, Chaozhuo Li, Yan Yang, and Tianrui Li. Learning with noisy labels for sentence-level sentiment classification. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing, EMNLP-IJCNLP 2019, pp. 6285–6291, 2019. doi: 10.18653/v1/ D19-1655.

Tong Xiao, Tian Xia, Yi Yang, Chang Huang, and Xiaogang Wang. Learning from massive noisy labeled data for image classification. In Proceedings of the IEEE conference on computer vision and pattern recognition, pp. 2691–2699, 2015. doi: 10.1109/CVPR.2015.7298885.

Yaosheng Yang, Wenliang Chen, Zhenghua Li, Zhengqiu He, and Min Zhang. Distantly supervised ner with partial annotation learning and reinforcement learning. In Proceedings of COLING 2018, 2018. URL https://www.aclweb.org/anthology/C18-1183.

Boliang Zhang, Ying Lin, Xiaoman Pan, Di Lu, Jonathan May, Kevin Knight, and Heng Ji. Elisa-edl: A cross-lingual entity extraction, linking and localization system. In Proceedings of NAACL-HLT 2018: Demonstrations, 2018. doi: 10.18653/v1/N18-5009. URL http://aclweb.org/anthology/N18-5009.
