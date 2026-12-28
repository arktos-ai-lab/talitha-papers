> Machine translation (fr) of "Harnessing Google Translations to Develop a Readability Corpus for Sesotho: An Exploratory Study" by Johannes Sibeko, https://upjournals.up.ac.za/index.php/dhasa/article/view/5010, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Exploiter les traductions de Google pour développer un corpus de lisibilité pour le sesotho : une étude exploratoire

Johannes Sibeko

**Affiliations**  
Sibeko, Johannes Nelson Mandela University   
Keywords Sesotho; Examination Texts; Machine Translation; Text Readability; Google Translate

## Résumé

Cet article aborde la rareté des corpus annotés de référence pour l'évaluation de la lisibilité en sesotho, une langue peu dotée. Comme solution, nous proposons d’utiliser des textes traduits pour construire un corpus étiqueté en fonction de la lisibilité. Plus précisément, nous étudions la faisabilité de l'utilisation de Google Translate pour traduire des textes du sesotho vers l'anglais, puis de les post-éditer manuellement. Nous évaluons ensuite l'efficacité des traductions de Google en les comparant aux versions post-éditées par des humains. Nous avons utilisé la démo de lisibilité de l'Université de Gand pour extraire les niveaux de lisibilité des traductions de Google et des traductions post-éditées par des humains. Les traductions sont ensuite évaluées à l'aide de trois métriques d'évaluation, à savoir les scores BLEU, NIST et RIBES. Les résultats de l'évaluation de la traduction révèlent des similitudes substantielles entre les traductions automatiques et les textes correspondants post-édités par des humains. De plus, les résultats de l'évaluation de la lisibilité et de la comparaison des propriétés du texte démontrent un niveau élevé de cohérence entre les traductions automatiques et les textes post-édités par l'homme. Ces résultats suggèrent que les traductions de Google montrent des promesses pour répondre aux défis de développement de jeux de données parallèles étiquetés en lisibilité dans des langues peu dotées comme le sesotho, soulignant le potentiel de l'exploitation des techniques de traduction automatique pour développer des corpus traduits pour de telles langues. L'évaluation des traductions de Google dans le contexte des textes éducatifs en sesotho et la démonstration de la faisabilité et du potentiel de l'utilisation des traductions automatiques pour améliorer la lisibilité en sesotho aideront dans la quête de développement de mesures de lisibilité des textes en sesotho.

## 1 Introduction

L'étude des niveaux de lisibilité des textes a fait l'objet d'examens scientifiques s'étalant sur plus d'un siècle (De Clercq & Hoste 2016, Zamanian & Heydari 2012). Cependant, il reste une pénurie notable de recherches concernant la lisibilité des textes dans les langues autochtones africaines (Sibeko & De Clercq 2023, Sibeko & Van Zaanen 2021). Pour le dire simplement, la lisibilité se rapporte à la facilité avec laquelle un texte donné peut être lu (Dahl 2004).

Les mesures de lisibilité des textes sont des outils précieux pour estimer le niveau de facilité associé à la lecture de textes particuliers. Ces estimations revêtent une importance considérable, en particulier dans l'apprentissage des langues, où les apprenants de langues comptent sur des textes correctement nivelés pour améliorer leurs compétences en lecture (Sibeko 2023). Ainsi, l'exploration des mesures de lisibilité revêt une grande importance (Collins-Thompson 2014), particulièrement dans le contexte des langues autochtones africaines. Ceci est particulièrement pertinent dans les contextes sociaux où les textes sont rares et nécessitent une réutilisation à des fins variées.

Bien que les recherches disponibles se soient principalement concentrées sur les langues mieux dotées en ressources comme l'anglais, des explorations de la lisibilité des textes en sesotho ont été menées (Krige & Reid 2017, Reid et al. 2019, Sibanda 2019, 2014). Cependant, ces études se sont appuyées sur des mesures de lisibilité de textes en anglais, puisqu'il n'existe pas de mesures connues pour évaluer la lisibilité des textes en sesotho (Sibeko & Van Zaanen 2021). Pour remédier au manque de mesures de lisibilité, une solution possible consiste à adapter les mesures traditionnelles de lisibilité existantes aux langues sud-africaines indigènes comme le sesotho (Leopeng 2019).

Un corpus de référence avec des niveaux clairs de difficulté du texte est nécessaire pour développer un modèle de lisibilité automatisé (Van Oosten et al., 2010; François et Fairon, 2012). En effet, des études antérieures ont souligné la nécessité de corpus de référence lors de l'adaptation des mesures de lisibilité textuelle de langues bien dotées comme l'anglais à des langues peu dotées comme le sesotho (Van Oosten & Hoste 2011, François & Fairon 2012, Curto et al. 2014, 2015).

Cet article fait partie d'un projet de recherche plus vaste axé sur le développement de mesures de lisibilité pour le sesotho. Pour atteindre cet objectif, nous avons besoin d'un corpus parallèle anglais-sesotho de référence qui est annoté avec des niveaux de lisibilité du texte pouvant être utilisés pour entraîner des modèles d'apprentissage automatique.

Dans notre recherche pour cet article, nous avons constaté un manque de corpus alignés anglais-sésotho étiquetés pour la lisibilité textuelle, ce qui entrave la création de corpus de référence (Sibeko 2023, p. 120). Par conséquent, un aspect crucial de notre projet de recherche plus large implique le développement d'un corpus de lisibilité de texte anglais-sesotho parallèle.

Malheureusement, bien que les textes traduits et édités par des humains soient idéaux pour créer un corpus parallèle, ils peuvent être coûteux (Serhani et coll., 2011). Compte tenu de cette contrainte, nous proposons une approche alternative : l'utilisation de textes traduits pour évaluer la lisibilité des textes en Sesotho.

Essentiellement, notre suggestion est d'utiliser des textes traduits par machine pour établir un corpus de référence. Nous reconnaissons cependant que l'efficacité de l'utilisation de textes traduits par machine pour entraîner des modèles afin d'adapter les mesures traditionnelles de lisibilité en anglais au sesotho reste incertaine. Il serait souhaitable de corréler les scores de lecture en anglais aux scores de lecture sur des documents sesotho connus, cependant, nous n'avons pas accès à des données de ce genre.

Dans l'ensemble, cet article explore la faisabilité de l'utilisation de textes sources Sesotho traduits par Google et de textes cibles en anglais pour l'entraînement de modèles en vue du développement de mesures traditionnelles de lisibilité en Sesotho. Pour y parvenir, l’article va :

examiner les similarités entre des textes anglais non édités, qui sont traduits par machine depuis le sesotho, et leurs versions anglaises post-éditées par des humains, et

examiner si les textes traduits par machine sélectionnés présentent des niveaux de lisibilité cohérents par rapport aux versions post-éditées par des humains.

## 1.1 Traduction automatique

La traduction automatique (TA) implique la conversion automatisée de textes d'une langue à une autre. Les systèmes de TA s'appuient sur des corpus étendus contenant des paires de traductions entre les langues source et cible (Tsai 2019). Dans cet article, nous avons choisi Google Translate (voir translate.google.com), l’un des fournisseurs de services de traduction automatique les plus utilisés (Latief et al. 2020).

Bien que Google Translate bénéficie d’un vaste corpus de textes, il est encore sujet à des erreurs qui sont peu susceptibles d’être commises par des traducteurs humains (Tsai 2019). Par conséquent, les traductions humaines restent plus exactes (Way & Hearne 2011). Ainsi, bien que Google Translate continue d'améliorer son exactitude grammaticale, son exactitude de traduction, surtout pour les langues africaines, reste une préoccupation (Patil & Davies 2014, Tsai 2019).

Néanmoins, plusieurs études ont démontré l'utilité de Google Translate pour traduire des textes dans divers domaines de recherche, tels que la santé (Patil & Davies 2014), l'apprentissage de l'anglais langue étrangère (Tsai 2019), l'amélioration de la langue académique (Groves & Mundt 2015), et l'enseignement de l'anglais (Medvedev 2016). Dans cet article, nous utilisons Google Translate pour traduire des textes de compréhension de lecture et de résumé (voir (Sibeko & Van Zaanen 2022)) qui ont été extraits de précédentes copies d'examen voir Sibeko & Van Zaanen (2023) pour un aperçu des textes.

## 1.2 Évaluation de la traduction

Cet article porte sur trois algorithmes permettant de comparer les traductions automatiques aux versions post-éditées, à savoir, le score Bilingual Evaluation Understudy (BLEU) (Palotti et al. 2016), le score National Institute of Standards and Technology (NIST) (Doddington 2002), et le score Rank-based Intuitive Bilingual Evaluation Score (RIBES) Isozaki et al. (2010).

Il est important de noter ici que ces algorithmes ) ∗ 0.1579] + 3.6365 n'étaient pas destinés à comparer les traductions automatiques aux traductions humaines post-éditées mais plutôt à comparer les traductions automatiques aux traductions humaines. De cette façon, ils sont les mieux adaptés pour évaluer comparativement la précision de différents systèmes de traduction automatique ou pour comparer les traductions automatiques aux traductions produites par des traducteurs humains professionnels. Par exemple, le principe sous-jacent à la note BLEU est que les traductions automatiques sont censées contenir de nombreux n-grammes similaires aux traductions humaines (Lin & Och 2004, Song et al. 2013). Par conséquent, ces similitudes sont plus facilement observées dans des textes plus longs, tels que des documents complets (Specia et al. 2010). C'est-à-dire que les comparaisons au niveau des phrases peuvent donner des résultats trompeurs. Étant donné que cet article se concentre sur les comparaisons au niveau du document, les mesures devraient produire des résultats optimaux.

p03-01.png

Tableau 1: Mesures et équations pour mesurer la lisibilité du texte

Selon Long et al. (2017), RIBES et BLEU sont populaires dans l'évaluation de la traduction automatique. En effet, le score BLEU est devenu la métrique standard pour l'évaluation depuis son introduction en 2002 (Song et al. 2013, Specia et al. 2010), et continue d'être utilisé largement dans diverses langues autres que l'anglais (Chauhan et al. 2021).

## 1.3 Lisibilité du texte

Cet article examine l'application de sept mesures traditionnelles de lisibilité textuelle : Flesch Reading Ease, Flesch-Kincaid Grade Level, Gunning Fog index, Simple Measure of Gobbledygook, Automatic Readability index, Lasbarhetsindex, Coleman-Liau index, et Dale-Chall index (Barry & Stevenson 1975, Coleman & Liau 1975, Dale & Chall 1948, Flesch 1948, Gunning 1969, 2003, Kincaid et al. 1975, Mc Laughlin 1969, Smith & Senter 1967). Les sept mesures de lisibilité du texte et leurs équations respectives sont présentées au tableau 1. Notez que les mots polysyllabiques dans l'indice SMOG et les mots complexes dans l'indice Gunning Fog font référence aux mots de plus de deux syllabes (Londoner 1967, Mc Laughlin 1969, Hedman 2008, Christanti et al. 2017).

Dans l'indice Dale-Chall, les mots difficiles sont définis comme des mots qui ne figurent pas dans la liste des 3000 mots communs compilés pour la mesure (MacDiarmid et al. 1998, Nyman et al. 1961, Stocker 1971). Les textes utilisés dans cet article sont concis et ont donc éliminé le besoin d'échantillonnage et permis une analyse de textes complets dans des mesures telles que Coleman-Liau qui nécessite un échantillonnage.

p04-01.png

Tableau 2 : Aperçu des textes sources en Sesotho

p04-02.png

Tableau 3: Aperçu des textes traduits

## 1.4 Fondement théorique

Cet article s'appuie sur la théorie du Skopos, qui considère les traductions comme des actions intentionnelles guidées par des intentions spécifiques (Vermeer 1989, Vermeer & Chesterman 2021, Nord 2018, 2016). Selon la théorie, les traductions ne sont considérées comme acceptables que lorsqu’elles correspondent à leurs objectifs (Vermeer 1989, Reiss & Vermeer 2014, Tanrikulu 2017, Vermeer & Chesterman 2021). Dans cette approche, les traducteurs sont liés par le but de la traduction, limitant leur liberté de suivre des impulsions inutiles (Vermeer 1989, Du 2012, Vermeer & Chesterman 2021).

Bien que la théorie du Skopos puisse s'écarter des règles traditionnelles de la traduction (Koller 1995), elle permet des traductions qui remplissent leurs objectifs, la finalité de la traduction étant considérée comme le critère le plus important pour les traducteurs (Reiss & Vermeer 2014), ainsi que l'utilisabilité de celle-ci. Par conséquent, évaluer l'utilité des traductions en fonction de leur adéquation à leur objectif permet des traductions mécaniques qui adhèrent étroitement à la forme et aux propriétés formelles de la langue source, parfois au détriment du sens (Lu & Fang 2012, Tanrikulu 2017, Suzani & Khoub 2019). Inversement, le sens véhiculé dans le texte source peut être moins important que ses propriétés formelles (Tanrikulu 2017, Odinye 2019). Cependant, les traductions automatiques ont été associées à des perceptions négatives, telles que la production de textes sans sens (Läubli & Orrego-Carmona 2017, Latief et al. 2020).

Dans cet article, les traductions automatiques sont comparées à des versions post-éditées afin d'étudier si les traductions automatiques peuvent être utilisées pour développer un corpus de lisibilité pour le sesotho. Ainsi, bien que les traductions automatiques aient été associées à des perceptions négatives, comme la production de textes sans sens (Läubli & Orrego-Carmona 2017, Latief et al. 2020), les traductions automatiques sont considérées comme appropriées si elles produisent les mêmes niveaux de lisibilité que les traductions qui font appel à une intervention humaine, comme notre ensemble de données post-édité.

Le reste de cet article présente la méthode dans la Section 2, les résultats dans la Section 3, et la discussion et les conclusions dans la Section 4.

## 2 Méthode et résultats

## 2.1 Les textes

Cet article utilise les textes de compréhension de lecture et de rédaction de résumés en sesotho du corpus des textes d’examen de douzième année (Sibeko & Van Zaanen 2023). Ces textes sont extraits de la première épreuve qui porte sur la compréhension de lecture, la littératie visuelle et les conventions linguistiques (Department of Basic Education 2011a,b, Van der Walt 2018). Les textes ont été utilisés précédemment dans des études sur la lisibilité des textes (Sibeko & Van Zaanen 2021), ainsi que sur la complexité linguistique (Sibeko 2021).

## 2.2 Traitement des données

Les données recueillies ont été prétraitées par tokenisation et segmentation des phrases à l’aide d’Ucto (version 0.14). Un aperçu des textes en sesotho utilisés dans cet article est présenté dans le tableau 2. Notez que la disparité dans le nombre de mots parmi les textes d'examen à travers différentes années est due à la disponibilité des documents d'examen. C'est-à-dire que certaines années ont offert plusieurs opportunités d'examen, rendant tous les textes accessibles pour l'analyse. Cependant, certaines années, un seul document d'examen a pu être trouvé, ce qui a entraîné un nombre limité de textes pour cette enquête.

Lors de la génération de l'ensemble de données de traduction automatique, les marqueurs de phrase, désignés par <utt>, ont été supprimés des textes. Par la suite, chaque fichier a été traduit en anglais à l'aide de Google Translate 1, ce qui facilite la traduction de fichiers entiers. Un résumé complet des traductions automatiques obtenues est présenté dans le tableau 3. Ces traductions constituent le premier ensemble de données discuté dans cet article.

Pour le jeu de données post-édité, les traductions automatiques ont subi un processus de post-édition pour prendre en compte les nuances culturelles et améliorer la qualité de traduction. Le brief de traduction a explicitement guidé la post-édition, la limitant aux cas où le sens était perdu. Par conséquent, les choix de mots et les constructions grammaticales qui n'affectaient pas le sens ont été délibérément conservés, même si des options alternatives étaient disponibles.

En respectant le brief d'édition et en évitant les modifications inutiles, l'exactitude des traductions est restée intacte, car cette approche privilégiait l'amélioration de la lisibilité plutôt que l'imposition des préférences personnelles des traducteurs. Le résumé de l'ensemble de données post-éditées est présenté au tableau 3. Ces versions post-éditées des traductions automatiques forment le deuxième ensemble de données examiné dans cet article.

Notez que les différences dans les comptages de tokens entre les traductions automatiques et les textes post-édités par des humains, tels que présentés dans le Tableau 3, peuvent être dues à divers facteurs, y compris le translationese (Baroni & Bernardini 2006, Toral 2019), la sur-traduction, et un manque de compréhension contextuelle dans les traductions Google des expressions idiomatiques (Sibeko & Lemeko 2023). Comme on peut le constater dans le tableau 3, le traitement de ces problèmes de traduction influe directement sur les rapports types-jetons finaux et entraîne des rapports types-jetons plus élevés pour les textes post-édités. Cela est principalement dû au fait que la post-édition a introduit un langage idiomatique (Sibeko & Lemeko 2023) qui est absent des textes non édités.

## 2.3 Analyse des données

Deux étapes principales ont été suivies dans l'analyse des données. Les scores d'évaluation pour comparer les ensembles de données ont été calculés à l'aide de Rstudio (version 2023.06.0+421). Les scores BLEU, NIST et RIBES sont comparés pour avoir une idée des similitudes entre les ensembles de données.

Les scores de lisibilité textuelle ont été calculés à l'aide de l'outil de lisibilité en ligne développé par l'équipe Language and Translation Technology de l'Université de Gand 2. Les résultats obtenus grâce à la démonstration de lisibilité LT3 ont ensuite été extraits et organisés dans une feuille de calcul pour une analyse plus approfondie à l'aide de RStudio.

## 3 Résultats

Les conclusions de cette enquête sont présentées en deux étapes. L'évaluation des traductions est présentée, suivie des résultats obtenus à partir de l'évaluation de la lisibilité.

## 3.1 Évaluation de la traduction

La comparaison des ensembles de données a montré un niveau louable de similarité. Plus précisément, comme l'illustre la Figure 1, les scores BLEU étaient généralement élevés, allant de 0,32 à 0,98. Il est important de noter que le score BLEU mesure la similarité sur une échelle de zéro à un, où les scores proches de zéro indiquent une similarité minimale, tandis que les scores proches de un indiquent une ressemblance substantielle entre les jeux de données comparés.

Semblables au score BLEU, les scores RIBES vont de zéro à un. Comme on peut le constater à la figure 1, les scores du RIBES sont principalement regroupés autour de zéro et de 0,3, avec un score maximal de 0,94. Le score moyen de 0,23 indique un niveau de similitude généralement faible entre les traductions automatiques et les versions post-éditées.

D'autre part, les scores du NIST représentent les performances des systèmes de traduction automatique sur une échelle de zéro à dix. La figure 1 montre visuellement que les scores du NIST se regroupent principalement autour de six et sept, avec un minimum de 4,45 et un maximum de 7,27. La note moyenne de 6,2 indique un niveau de qualité globalement louable, ce qui signifie que les traductions automatiques présentent des similitudes favorables avec les versions post-éditées.

p06-01.png

Figure 1: Distribution des scores d’évaluation de la traduction automatique.

De plus, la corrélation de Pearson entre les trois mesures a été examinée, et les résultats sont présentés au tableau 4. Comme on peut l'observer dans le Tableau 4, le coefficient de corrélation entre BLEU et RIBES est de 0,69 (p < .0001), indiquant une corrélation positive modérée. Cela suggère qu'il existe une certaine similitude entre ces deux mesures, bien qu'elles ne soient pas parfaitement alignées. Par conséquent, une augmentation du score BLEU est susceptible d'être accompagnée d'une augmentation du score RIBES.

Tableau 4 : Corrélations de Pearson entre les différents scores pour BLEU, RIBES et NIST.

p06-02.png

De plus, le coefficient de corrélation entre BLEU et NIST est de 0,88 (p < .0001), indiquant une forte corrélation positive. En d'autres termes, cette constatation implique un degré élevé d'association entre les scores de ces deux métriques. Il est important de noter que le coefficient de corrélation de 0,88 indique une relation relativement plus forte par rapport à la corrélation entre BLEU et RIBES. Enfin, le coefficient de corrélation entre NIST et RIBES est de 0,60 (p < .0001), indiquant une corrélation positive modérée.

Globalement, les scores pour BLEU (M = 0,78, ET = 0,16) et NIST (M = 6,3, ET = 0,72) démontrent un indice de similarité élevé entre les deux jeux de données. Inversement, les scores pour RIBES (M = 0,25, ET = 0,28) illustrent un certain niveau de similarité entre les scores RIBES et NIST.

## 3.2 Analyse de lisibilité du texte

Pour avoir une idée de la distribution des données pour chaque ensemble de données, des graphiques de densité ont été utilisés. Des similarités sont observées dans la distribution des données telle qu'observée à la figure 2. De plus, il est clair que les données ont des étendues similaires et atteignent systématiquement un pic autour des mêmes emplacements. De plus, les mesures DCI et ARI montrent des biais directionnels comparables.

Des tests t appariés ont été utilisés pour comparer les valeurs de lisibilité des deux ensembles de données et mieux comprendre leur comportement. Les résultats descriptifs des tests t sont présentés dans le Tableau 5, y compris les moyennes et les écarts-types entre parenthèses. En outre, l'ASL, qui mesure le nombre moyen de mots dans chaque phrase, et l'AWL qui mesure le nombre moyen de lettres dans chaque phrase sont inclus.

Tableau 5 : Résultats des tests t pour les textes traduits par machine et les textes post-édités indiquant les moyennes, les écarts-types et les valeurs p.

p07-01.png

Les ensembles de données post-éditées présentent des moyennes légèrement plus élevées qui sont associées à des textes plus difficiles à lire, bien qu'un certain degré de variabilité soit observé dans les deux ensembles de données. Néanmoins, les résultats indiquent qu'aucune des mesures ne présente de distinctions statistiquement significatives entre les deux jeux de données (p > .05). De cette façon, les résultats suggèrent qu'il n'y a pas de réelles disparités dans la lisibilité du texte entre les deux ensembles de données.

De plus, il y a une proximité étroite entre les valeurs moyennes des longueurs moyennes de phrases (ASL) (M traduit par machine = 15,59, M post-édité = 15,76, p = ,78) et des longueurs moyennes de mots (AWL) (M traduit par machine = 4,39, M post-édité = 4,45, p = ,32). En fait, les différences moyennes entre les deux ensembles de données sont insignifiantes.

## 4 Discussion et conclusions

Cet article visait à étudier la faisabilité d'utiliser des textes traduits du sesotho vers l'anglais à l'aide de la plateforme Google Translate pour la création d'un corpus de lisibilité de texte pour le sesotho annoté avec des niveaux de lisibilité de texte. Pour ce faire, deux ensembles de données ont été compilés, à savoir l'ensemble de données de traduction automatique et la version post-éditée par un humain de l'ensemble de données de traduction automatique.

Tout d’abord, les ensembles de données ont été évalués pour leur similitude en partant de l’hypothèse que l’ensemble de données traduit automatiquement ne serait utilisable que s’il démontrait un certain niveau d’exactitude lorsque nous utilisions l’ensemble de données post-édité comme norme cible. À cette fin, nous avons utilisé trois métriques, à savoir, les scores RIBES, BLEU, et NIST. La comparaison des trois ensembles de résultats d'évaluation de la traduction suggère que les traductions générées par Google Translate des textes d'examen peuvent être utilisées dans le développement d'un corpus de lisibilité pour le sesotho. Cette constatation est basée sur les résultats pour les scores BLEU et NIST qui indiquent une plus grande précision. Notez que la corrélation étroite entre le NIST et le BLEU n'est pas surprenante étant donné que le NIST était basé sur les scores BLEU.

En outre, cet article visait à étudier si les traductions non éditées générées par Google Translate présenteraient des caractéristiques similaires aux versions post-éditées par des humains, justifiant ainsi les niveaux de lisibilité qui sont attachés aux textes de l'ensemble de données proposé pour être utilisé dans le développement d'un corpus de lisibilité pour le sesotho. Pour ce faire, la lisibilité des textes a été évaluée en utilisant sept mesures de lisibilité traditionnelles ainsi que la longueur des phrases et des mots. L'analyse n'a révélé aucune différence significative dans les moyennes des diverses mesures et propriétés textuelles.

p08-01.png

Figure 2: La distribution des scores de lisibilité pour les ensembles de données traduites automatiquement (mt) et post-éditées.

Sur la base des conclusions de cet article, à savoir que les ensembles de données sont très similaires et qu'ils produisent des textes de niveaux de lisibilité similaires, il est justifié d'utiliser les traductions générées par Google Translate du sesotho vers l'anglais dans l'entraînement des modèles de lisibilité traditionnels pour le sesotho. Cette conclusion est soutenue par la théorie du Skopos, qui insiste sur le fait que les traductions doivent servir efficacement le but pour lequel elles ont été conçues. L'utilisation des traductions générées par Google Translate s'aligne sur le principe de la théorie de Skopos. La comparaison effectuée entre les traductions générées par machine et les traductions post-éditées par des humains visait à évaluer les similitudes entre ces deux types de traduction.

Les résultats suggèrent que les traductions automatiques peuvent être considérées comme valides pour le but visé de développer un corpus de lisibilité.

Cependant, il est essentiel de noter que la discussion dans cet article est limitée, car elle ne couvre que la comparaison entre les textes traduits post-édités et les traductions automatiques. Par conséquent, elle ne tient pas compte ou ne discute pas de manière approfondie des problèmes de traduction qui auraient fourni des informations précieuses. En outre, la section n'a pas cherché à savoir si les traductions produites par les textes de First Additional Language (FAL) 3 et les textes de Home Language (HL) présentaient le même niveau d'exactitude ou si les types de texte contenus dans les ensembles de données affectaient l'exactitude des résultats, car les ensembles de données étaient considérés dans leur intégralité.

Enfin, les résultats de cet article soulignent la nécessité de recherches futures. Par exemple, bien que cet article ait démontré la cohérence des niveaux de lisibilité entre les traductions automatiques et les traductions post-éditées par des humains, il n'a pas abordé le développement d'un corpus anglais-sésotho aligné annoté avec des niveaux de lisibilité. Cela représente une voie pour une investigation et une exploration supplémentaires.

## Notes

1 Google Translate est une plateforme de traduction automatique en ligne accessible à l’adresse https://translate.google. com.

2 Cet outil est accessible en ligne à l'adresse suivante: https://lt3.ugent.be/readability-demo/.

3 La matière de première langue supplémentaire est destinée aux élèves dont les compétences linguistiques sont inférieures à celles des élèves des classes de langue maternelle. Notez que des recherches antérieures telles que Sibeko (2021) et Sibeko & Van Zaanen (2021) ont clairement montré des différences significatives en termes de complexité linguistique et de niveaux de lisibilité des textes entre ces matières de langue.

## Disponibilité des données

Toutes les données utilisées dans cette étude ont été obtenues à partir de sources accessibles au public. Aucune information confidentielle ou sensible n'a été utilisée. L'étude a été approuvée sur le plan éthique par l'Université du Nord-Ouest avec le numéro d'approbation éthique : NWU-00729-21-A7. Les données d'examen originales sont disponibles auprès du Centre sud-africain pour les ressources linguistiques numériques à https://repo.sadilar.org/handle/20.500.12185/56.

## Remerciements

Cet article fait partie d'une étude de doctorat à l'Université du Nord-Ouest sous la supervision du professeur Menno van Zaanen du Centre sud-africain des ressources linguistiques numériques. Je remercie donc le professeur Menno pour les retours approfondis qu'il m'a fournis avant la soumission de cet article.

## Références

Baroni, M. & Bernardini, S. (2006), 'A new approach to the study of translationese: Machinelearning the difference between original and translated text', Literary and Linguistic Computing 21(3), 259–274.

Barry, J. G. & Stevenson, T. E. (1975), 'Using a computer to calculate the Dale-Chall Formula', Journal of Reading 19,218–222.

Chauhan, S., Daniel, P., Mishra, A. & Kumar, A. (2021), 'Adableu: A modified bleu score for morphologically rich languages', IETE Journal of Research pp. 1–12.

Christanti, V., Naga, D. S. & Benedicta, C. (2017), 'Measuring reading difficulty using lexile framework and gunning fog index', Jurnal Teknik dan Ilmu Komputer.

Coleman, M. & Liau, T. L. (1975), 'A computer readability formula designed for machine scoring', Journal of Applied Psychology 60(2), 283.

Collins-Thompson, K. (2014), 'Computational assessment of text readability: A survey of current and future research', ITL-International Journal of Applied Linguistics 165(2), 97–135.

Curto, P., Mamede, N. & Baptista, J. (2014), 'Automatic readability classifier for european portuguese', System 5(1), 309–324.

Curto, P., Mamede, N. & Baptista, J. (2015), Automatic text difficulty classifier: Assisting the selection of adequate reading materials for european portuguese teaching, in M.

Helfert, M. T. Restivo, S. Zvacek & J. Uhomoibhi, eds, 'Proceedings of the 7th International Conference on Computer Supported Education (CSEDU-2015)', Vol. 1, Science and Technology Publications, pp. 36–44.

Dahl, O. (2004), The growth and maintenance of linguistic complexity (Studies in Language Companion Series), Vol. 71, John Benjamins Publishing, Amsterdam.

Dale, E. & Chall, J. S. (1948), 'A formula for predicting readability: Instructions', Educational research bulletin pp. 37–54.

De Clercq, O. & Hoste, V. (2016), 'All mixed up? finding the optimal feature set for general readability prediction and its application to English and dutch', Computational Linguistics 42(3), 457–490.

Department of Basic Education (2011a), English First Additional Language, Further Education and Training Phase Grades 10–12: Curriculum and Assessment Policy Statement (CAPS), Government printing works, Pretoria. Policy Document.

Department of Basic Education (2011b), English Home Language, Further Education and Training Phase Grades 10–12: Curriculum and Assessment Policy Statement (CAPS), Government printing works, Pretoria. Policy Document.

Doddington, G. (2002), Automatic evaluation of machine translation quality using n-gram co-occurrence statistics, in 'Proceedings of the second international conference on Human Language Technology Research', pp. 138–145.

Du, X. (2012), 'A brief introduction of Skopos theory', Theory and Practice in Language Studies 2(10), 2189–2193.

Flesch, R. (1948), 'A new readability yardstick', Journal of applied psychology 32(3), 221 – 233.

François, T. & Fairon, C. (2012), An "AI readability" formula for French as a foreign language, in 'Proceedings of the 2012 Joint Conference on Empirical Methods in Natural Language Processing and Computational Natural Language Learning', Association for Computational Linguistics, pp. 466–477.

Groves, M. & Mundt, K. (2015), 'Friend or foe? Google Translate in language for academic purposes', English for Specific Purposes 37,112–121.

Gunning, R. (1969), 'The fog index after twenty years', Journal of Business Communication 6(2), 3–13.

Gunning, T. (2003), 'The role of readability in today's classrooms', Topics in Language Disorders 23(3), 175–189.

Hedman, A. S. (2008), 'Using the SMOG formula to revise a health-related document', American Journal of Health Education 39(1), 61–64.

Isozaki, H., Hirao, T., Duh, K., Sudoh, K. & Tsukada, H. (2010), Automatic evaluation of translation quality for distant language pairs, in 'Proceedings of the 2010 conference on empirical methods in natural language processing', pp. 944–952.

Kincaid, J. P., Fishburne Jr, R. P., Rogers, R. L. & Chissom, B. S. (1975), Derivation of new readability formulas (automated readability index, fog count and Flesch Reading Ease formula) for navy enlisted personnel, Report, Defense Technical Information Center.

Koller, W. (1995), 'The concept of equivalence and the object of translation studies', Target. International Journal of Translation Studies 7(2), 191–222.

Krige, D. & Reid, M. (2017), 'A pilot investigation into the readability of Sesotho health information pamphlets', Communitas 22,113–123.

Latief, M. R. A., Saleh, N. J. & Pammu, A. (2020), 'The effectiveness of machine translation to improve the system of translating language on cultural context', IOP Conference Series: Earth and Environmental Science 575(1), 1–9.

Läubli, S. & Orrego-Carmona, D. (2017), When Google Translate is better than some human colleagues, those people are no longer colleagues, in 'Translating and the Computer', AsLing, London, Zurich Open Repository and Archive, pp. 59–69.

Leopeng, M. T. (2019), Translations of informed consent documents for clinical trials in South Africa: Are they readable?, Thesis, University of Cape Town.

Lin, C.-Y. & Och, F. J. (2004), Automatic evaluation of machine translation quality using longest common subsequence and skip-bigram statistics, in 'Proceedings of the 42nd Annual Meeting of the Association for Computational Linguistics (ACL-04)', pp. 605–612.

Londoner, C. A. (1967), A readability analysis of randomly selected Basic Education and Vocational Education curriculum materials used at the Atterbury Job Corps Center as measured by the Gunning Fog Index, ERIC, United States.

Long, Z., Utsuro, T., Mitsuhashi, T. & Yamamoto, M. (2017), 'Translation of patent sentences with a large vocabulary of technical terms using neural machine translation', arXiv preprint arXiv:1704.04521.

Lu, W. & Fang, H. (2012), 'Reconsidering Peter Newmark's Theory on literal translation', Theory & Practice in Language Studies 2(4).

MacDiarmid, S. A., Goodson, T. C., Holmes, T. M., Martin, P. R. & Doyle, R. B. (1998), 'An assessment of the comprehension of the American Urological Association Symptom Index', The Journal of Urology 159(3), 873–874.

Mc Laughlin, G. H. (1969), 'SMOG grading-a new readability formula', Journal of reading 12(8), 639–646.

Medvedev, G. (2016), 'Google translate in teaching English', Journal of teaching English for specific and academic purposes 4(1), 181–193.

Nord, C. (2016), 'Function+ loyalty: Theology meets skopos', Open Theology 2(1).

Nord, C. (2018), Translating as a purposeful activity: Functionalist approaches explained, Routledge.

Nyman, P., Kearl, B. E. & Powers, R. D. (1961), 'An attempt to shorten the word list with the Dale-Chall readability formula', Educational Research Bulletin 40,150–152.

Odinye, S. I. (2019), 'Translation: The problem of meaning and equivalence', Journal of African Studies and Sustainable Development 2(2).

Palotti, J., Goeuriot, L., Zuccon, G. & Hanbury, A. (2016), Ranking health web pages with relevance and understandability, in 'Proceedings of the 39th International ACM SIGIR conference on Research and Development in Information Retrieval', pp. 965–968.

Patil, S. & Davies, P. (2014), 'Use of Google Translate in medical communication: evaluation of accuracy', Bmj 349.

Reid, M., Nel, M. & Janse Van Rensburg-Bonthuyzen, E. (2019), 'Development of a Sesotho health literacy test in a South African context', African journal of primary health care & family medicine 11(1), 1–13.

Reiss, K. & Vermeer, H. J. (2014), Towards a general theory of translational action: Skopos theory explained, Routledge.

Serhani, M. A., Jaffar, A., Campbell, P. & Atif, Y. (2011), 'Enterprise web services-enabled translation framework', Information Systems and e-Business Management 9,497–517.

Sibanda, L. (2014), 'The readability of two grade 4 natural sciences textbooks for South African schools', South African Journal of Childhood Education 4,154–175.

Sibanda, L. (2019), A case study of the readability of two Grade 4 Natural Sciences textbooks currently used in South African schools, MA thesis, Rhodes University.

Sibeko, J. (2021), 'A comparative analysis of the linguistic complexity of grade 12 English Home Language and English First Additional Language examination papers', Per Linguam, A Journal for Language Teaching 37(2), 50–64.

Sibeko, J. (2023), Using classical readability formulas to measure text readability in sesotho, in T. Erjavec & M. Eskevich, eds, 'Selected papers from the CLARIN Annual Conference 2022', Electronic Conference Proceedings, pp. 120--132.

Sibeko, J. & De Clercq, O. (2023), A corpus-based list of frequently used words in Sesotho, in 'Proceedings of the Fourth workshop on Resources for African Indigenous Language (RAIL 2023)', Association for Computational Linguistics, Dubrovnik, Croatia, pp. 32–41.

Sibeko, J. & Lemeko, P. A. (2023), Developing a text readability corpus using Google Translate for low-resourced South African indigenous languages. Presented at the Sol Plaatje University International Language Conference. 6 - 8 September 2023. Kimberley, Northern Cape, South Africa. [Upublished].

Sibeko, J. & Van Zaanen, M. (2021), 'An analysis of readability metrics on English exam texts', Journal of the Digital Humanities Association of Southern Africa 3(1), 1–11.

Sibeko, J. & Van Zaanen, M. (2022), Final year high school examination texts of South African home and First Additional Language subjects, Southern African Centre for Digital Language Resources. Available at: https://repo.sadilar.org/handle/20.500.12185/568 [Accessed: 29 Mar. 2023].

Sibeko, J. & Van Zaanen, M. (2023), 'A data set of final year high school examination texts of South African home and first additional language subjects', Journal of Open Humanities Data 9(9), 1–6.

Smith, E. A. & Senter, R. (1967), Automated readability index, University of Cincinnati.

Song, X., Cohn, T. & Specia, L. (2013), 'BLEU deconstructed: Designing a better MT evaluation metric.', International Journal of Computational Linguistics and Applications 4(2), 29–44.

Specia, L., Raj, D. & Turchi, M. (2010), 'Machine translation evaluation versus quality estimation', Machine translation 24, 39–50.

Stocker, L. P. (1971), 'Increasing the precision of the Dale-Chall readability formula', Reading Improvement 8(3), 87. URL: https://eric.ed.gov/?id=EJ052421

Suzani, S. M. & Khoub, V. M. A. (2019), 'A study of Nida's (1964) types of equivalence in three English translations of letters 40 to 60 of Nahj-albalagheh', Specialty Journal of Language Studies and Literature 3(4), 161–179.

Tanrikulu, L. (2017), 'Translation theories', Nevşehir Hacı Bektaş Veli Üniversitesi SBE Dergisi 7(1), 97–108.

Toral, A. (2019), Post-editese: An exacerbated translationese, in 'Proceedings of Machine Translation Summit XVII: Research Track', pp. 273–281.

Tsai, S.-C. (2019), 'Using Google Translate in EFL drafts: a preliminary investigation', Computer Assisted Language Learning 32(5-6), 510–526.

Van der Walt, C. (2018), 'The category language structures and conventions in the CAPS for English First Additional Language: A critical analysis', Journal for Language Teaching 52(1), 170–200.

Van Oosten, P. & Hoste, V. (2011), Readability annotation: Replacing the expert by the crowd, in 'Proceedings of the Sixth Workshop on Innovative Use of NLP for Building Educational Applications', pp. 120–129.

Van Oosten, P., Tanghe, D. & Hoste, V. (2010), Towards an improved methodology for automated readability prediction, in 'Proceedings of the 7th Conference on International Language Resources and Evaluation (LREC 2010)', European Language Resources Association (ELRA)., pp. 775–782.

Vermeer, H. J. (1989), Skopos and commission in translational action, in L. Venuti, ed., 'The translation studies reader', Routledge, London and New York, pp. 221–232.

Vermeer, H. J. & Chesterman, A. (2021), Skopos and commission in translational action, in 'The translation studies reader', 4th edn, Routledge, London and New York, pp. 219–230.

Way, A. & Hearne, M. (2011), 'On the role of translations in state-of-the-art statistical machine translation', Language and Linguistics Compass 5(5), 227–248.

Zamanian, M. & Heydari, P. (2012), 'Readability of texts: State of the art', Theory and Practice in Language Studies 2(1), 43–53.
