> Machine translation (fr) of "MasakhaNEWS: News Topic Classification for African languages" by David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Sabah al-azzawi, Blessing K. Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Oluwaseyi Ajayi, Tatiana Moteu Ngoli, Brian Odhiambo, Abraham Toluwase Owodunni, Nnaemeka C. Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Salahudeen Abdullahi, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye Bame, Oluwabusayo Olufunke Awoyomi, Iyanuoluwa Shode, Tolulope Anu Adelani, Habiba Abdulganiy Kailani, Abdul-Hakeem Omotayo, Adetola Adeeko, Afolabi Abeeb, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Raphael Ogbu, Chinedu E. Mbonu, Chiamaka I. Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola F. Awosan, Tadesse Kebede Guge, Sakayo Toadoum Sari, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Kanda P. Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Gebre, Abdulmejid Tuni Johar, Shafie Abdi Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, Pontus Stenetorp, https://arxiv.org/abs/2304.09972, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## MasakhaNEWS : Classification de sujets d'actualité pour les langues africaines

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Sabah al-azzawi, Blessing K. Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Oluwaseyi Ajayi, Tatiana Moteu Ngoli, Brian Odhiambo, Abraham Toluwase Owodunni, Nnaemeka C. Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Salahudeen Abdullahi, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye Bame, Oluwabusayo Olufunke Awoyomi, Iyanuoluwa Shode, Tolulope Anu Adelani, Habiba Abdulganiy Kailani, Abdul-Hakeem Omotayo, Adetola Adeeko, Afolabi Abeeb, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Raphael Ogbu, Chinedu E. Mbonu, Chiamaka I. Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola F. Awosan, Tadesse Kebede Guge, Sakayo Toadoum Sari, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Kanda P. Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Gebre, Abdulmejid Tuni Johar, Shafie Abdi Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, Pontus Stenetorp

**Affiliations**  
David Ifeoluwa Adelani1∗, Marek Masiak1 ∗, Israel Abebe Azime2, Jesujoba Oluwadara Alabi2,  
Atnafu Lambebo Tonja3,6, Christine Mwase4, Odunayo Ogundepo5, Bonaventure F. P. Dossou6,7,8,9,  
Akintunde Oladipo5, Doreen Nixdorf, Chris Chinenye Emezue9,10, Sana Sabah al-azzawi11,  
Blessing K. Sibanda, Davis David12, Lolwethu Ndolela, Jonathan Mukiibi13, Tunde Oluwaseyi Ajayi14,  
Tatiana Moteu Ngoli15, Brian Odhiambo, Abraham Toluwase Owodunni, Nnaemeka C. Obiefuna,  
Muhidin Mohamed16, Shamsuddeen Hassan Muhammad17, Teshome Mulugeta Ababu18,  
Saheed Salahudeen Abdullahi19, Mesay Gemeda Yigezu3, Tajuddeen Gwadabe, Idris Abdulmumin20,  
Mahlet Taye Bame, Oluwabusayo Olufunke Awoyomi21, Iyanuoluwa Shode22, Tolulope Anu Adelani,  
Habiba Abdulganiy Kailani, Abdul-Hakeem Omotayo23, Adetola Adeeko, Afolabi Abeeb,  
Anuoluwapo Aremu, Olanrewaju Samuel24, Clemencia Siro25, Wangari Kimotho26,  
Onyekachi Raphael Ogbu, Chinedu E. Mbonu27, Chiamaka I. Chukwuneke27,28, Samuel Fanijo29,  
Jessica Ojo, Oyinkansola F. Awosan, Tadesse Kebede Guge30, Sakayo Toadoum Sari26,31,  
Pamela Nyatsine, Freedmore Sidume32, Oreen Yousuf, Mardiyyah Oduwole33, Kanda P. Tshinu,  
Ussen Kimanuka34, Thina Diko, Siyanda Nxakama, Sinodos Gebre18, Abdulmejid Tuni Johar,  
Shafie Abdi Mohamed34, Fuad Mire Hassan35, Moges Ahmed Mehamed36, Evrard Ngabire37,  
Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp1  
∀ Masakhane NLP, Africa, 1University College London, United Kingdom,2 Saarland University, Germany,  
3Instituto Politécnico Nacional, Mexico, 4Fudan University, China,5 University of Waterloo, Canada,6 Lelapa AI,  
7McGill University, Canada,8 Mila Quebec AI Institute, Canada,9 Lanfrica,10 Technical University of Munich, Germany  
11Luleå University of Technology, Sweden, 12Tanzania Data Lab, Tanzania13 Makerere University, Uganda,  
14Insight Centre for Data Analytics, Ireland, 15Paderborn University, Germany, 16Aston University, UK,  
17University of Porto, Portugal,18 Dire Dawa University, Ethiopia 19Kaduna State University, Nigeria,  
20Ahmadu Bello University, Nigeria, 21The College of Saint Rose, USA 22Montclair State University, USA,  
23University of California, Davis, 24University of Rwanda, Rwanda 25University of Amsterdam, The Netherlands,  
26AIMS, Cameroon, 27Nnamdi Azikiwe University, Nigeria, 28Lancaster University, United Kingdom,  
29Iowa State University, USA, 30Haramaya University, Ethiopia, 31AIMS, Senegal, 32BIUST, Botswana,  
33NOUN, Nigeria,34 PAUSTI, Kenya,34 Jamhuriya University, Somalia, 35Somali National University,  
36Wuhan University of Technology, China, 37Deutschzentrum an der Universität Burundi, Ethiopia  
Correspondence: 

## Résumé

Bien que représentant environ un cinquième de la population mondiale, les langues africaines sont sous-représentées dans la recherche en TALN, en partie en raison d'un manque de jeux de données. Bien qu'il existe des jeux de données spécifiques à certaines langues pour plusieurs tâches, seules quelques tâches (par exemple, la reconnaissance d'entités nommées et la traduction automatique) disposent de jeux de données couvrant des langues africaines géographiquement et typologiquement diverses. Dans cet article, nous développons MasakhaNEWS—le plus grand jeu de données pour la classification de sujets d'actualité couvrant 16 langues largement parlées en Afrique. Nous fournissons et évaluons un ensemble de modèles de référence en entraînant des modèles classiques d'apprentissage automatique et en ajustant finement plusieurs modèles de langage. De plus, nous explorons plusieurs alternatives à l'ajustement fin complet des modèles de langage qui sont mieux adaptées à l'apprentissage zero-shot et few-shot, telles que : l'ajustement fin interlingue efficace en paramètres (MAD-X), l'entraînement par exploitation de motifs (PET), le guidage de modèles de langage (ChatGPT) et l'ajustement fin de transformeurs de phrases sans amorce (SetFit et l'API de plongement co:here). Notre évaluation dans un cadre few-shot montre qu'avec seulement 10 exemples par étiquette, nous atteignons plus de 90% (c'est-à-dire 86,0 points F1) de la performance de l'entraînement entièrement supervisé (92,6 points F1) en utilisant l'approche PET. Notre travail montre que les approches supervisées existantes fonctionnent bien pour toutes les langues africaines et que les modèles de langage avec seulement quelques échantillons supervisés peuvent atteindre des performances compétitives, deux résultats qui démontrent l'applicabilité des techniques de TAL existantes pour les langues africaines.

## 1 Introduction

La classification de sujets d'actualité est une tâche de classification de texte en TALN qui consiste à catégoriser les articles de presse dans différentes catégories telles que le sport, les affaires, le divertissement et la politique. Elle a façonné le développement de plusieurs algorithmes d'apprentissage automatique au fil des ans, tels que la modélisation de sujets (Blei et al., 2001; Dieng et al., 2020) et les modèles d'apprentissage profond (Zhang et al., 2015; Joulin et al., 2017). De même, la classification de sujets d'actualité est une tâche en aval populaire pour évaluer les performances des grands modèles de langage (LLMs) dans les configurations d'ajustement fin et de réglage par invitation (Yang et al., 2019; Sun et al., 2019; Brown et al., 2020; Liu et al., 2023).

Malgré la popularité de la tâche dans l'analyse comparative des LM, la plupart de l'évaluation n'a été effectuée que sur l'anglais et quelques autres langues à ressources élevées. Il n'est pas clair comment cette approche s'étend aux modèles de langage multilingues pré-entraînés pour les langues peu dotées en ressources. Par exemple, BLOOM (Scao et al., 2022) a été pré-entraîné sur 46 langues, dont 22 langues africaines (principalement de la famille Niger-Congo). Cependant, une évaluation approfondie sur cet ensemble de langues africaines n'a pas été réalisée en raison du manque de jeux de données d'évaluation. En général, seulement quelques tâches de TAL comme la traduction automatique (Adelani et al., 2022a; NLLB-Team et al., 2022), la reconnaissance d'entités nommées (Adelani et al., 2021, 2022b), et la classification de sentiments (Muhammad et al., 2023) ont des jeux de données de référence standardisés couvrant plusieurs langues africaines géographiquement et typologiquement diverses. Une autre tâche populaire qui peut être utilisée pour évaluer les performances en aval des modèles de langage est la classification de sujets d'actualité, mais les jeux de données annotés par des humains pour l'évaluation de la classification de sujets à l'aide de modèles de langage pour les langues africaines sont rares.

Dans cet article, nous abordons deux problèmes : le manque d’ensembles de données d’évaluation et le manque d’évaluation approfondie des langues africaines. Nous créons un ensemble de données de classification de sujets d'actualité à grande échelle couvrant 16 langues typologiquement diverses largement parlées en Afrique, y compris l'anglais et le français, avec les mêmes catégories d'étiquettes dans toutes les langues. Notre jeu de données convient également à la tâche de génération de titres d'actualités (Aralikatte et al., 2023) : un type spécial de résumé de texte. Nous fournissons plusieurs modèles de référence utilisant à la fois des approches classiques d'apprentissage automatique et l'ajustement fin de LM. De plus, nous explorons plusieurs alternatives à l'ajustement fin complet des modèles de langage qui sont mieux adaptées à l'apprentissage zero-shot et few-shot (par exemple, 5 exemples par étiquette), telles que l'ajustement fin efficace en paramètres interlingue (MAD-X (Pfeiffer et al., 2020)), l'entraînement par exploitation de motifs (PET) (Schick et Schütze, 2021a), l'amorçage du LLM ChatGPT, l'ajustement fin de transformeur de phrases sans amorce (SetFit) (Tunstall et al., 2022a) et l'API de plongement co:here.

Notre évaluation dans un cadre zero-shot montre le potentiel du guidage de ChatGPT pour la classification des sujets d'actualité pour les langues africaines peu dotées en ressources. Nous avons constaté que GPT-3.5-Turbo a des résultats impressionnants pour les langues qui utilisent l'écriture latine, mais des performances médiocres pour les scripts non latins comme l'amharique et le tigréen. Cependant, GPT-4 a pu surmonter ce défi pour les scripts non latins avec une performance impressionnante correspondant aux résultats des expériences de transfert croisé de langues à partir d'une langue africaine apparentée.

Dans un cadre few-shot, nous montrons qu'avec seulement 10 exemples par étiquette, nous avons atteint plus de 90 % (c.-à-d. 86,0 points F1) de la performance de l'entraînement supervisé complet (92,6 points F1) en utilisant l'approche PET. Nous espérons que cela encouragera la communauté du TALN à évaluer et à benchmarker les LLMs sur plus de langues à ressources limitées. Pour la reproductibilité, nous mettons à disposition nos données et notre code sous licence académique ou CC BY-NC 4.0 sur Github.

## 2 Travaux connexes

La classification de sujets d'actualité, une application de la classification de texte, est une tâche populaire dans le traitement du langage naturel. Il existe divers ensembles de données de classification de sujets d’actualité, notamment BBC News (Greene et Cunningham, 2006), AG News (Zhang et al., 2015) et le multimodal N24News (Wang et al., 2022), qui sont tous des ensembles de données anglais. En outre, il existe l’IndicNLP News (Kunchukuttan et al., 2020) qui est un ensemble de données multilingues pour les langues indiennes. Pour les langues africaines, il n’existe qu’une poignée d’ensembles de données annotées par des humains, tels que l’ensemble de données Hausa & Yorùbá (Hedderich et al., 2020) (ne couvrant que les titres d’actualités), les ensembles de données KINNEWS & KIRNEWS pour le kinyarwanda et le kirundi (Niyongabo et al., 2020), et Tigrinya News (Fesseha et al., 2021). D'autres sont créés de manière semi-automatique à partir de thèmes prédéfinis issus de sites d'actualité, comme le jeu de données Amharic news (Azime and Mohammed, 2021) et le jeu de données ANTC (Alabi et al., 2022)—qui couvrait cinq langues africaines (le lingala, le somali, le naija, le malgache et l'isiZulu). Ces ensembles de données, cependant, ont des limites en raison du fait qu'ils ont été créés avec peu ou pas de supervision humaine et en utilisant différents schémas d'étiquetage. En revanche, dans ce travail, nous présentons des données de classification des sujets d'actualité pour 16 langues africaines typologiquement diverses avec un schéma d'étiquetage cohérent dans toutes les langues.

Le guidage de modèles de langage au moyen d'invites conçues manuellement pour orienter la génération automatique de texte a récemment été appliqué à une myriade de tâches de TAL, y compris la classification de sujets. Des modèles tels que GPT-3 (Brown et al., 2020) et T5 (Raffel et al., 2020; Sanh et al., 2022) sont capables d'apprendre des relations plus structurelles et sémantiques entre les mots et ont montré des résultats impressionnants même dans des scénarios multilingues lorsqu'ils sont ajustés pour différentes tâches (Chung et al., 2022; Muennighoff et al., 2023). Une approche pour adapter un modèle de langage à la classification de sujets consiste à concevoir un "modèle" de classification et à insérer une séquence de texte dans le modèle (Gao et al., 2021; Shin et al., 2020).

Il existe d'autres approches de l'apprentissage few-shot sans guidage. L'une d'entre elles est SetFit (Tunstall et al., 2022a), qui tire parti des transformeurs de phrases pour générer des représentations denses pour les séquences d'entrée. Ces représentations sont ensuite passées par un classifieur pour prédire les étiquettes de classe. Les transformeurs de phrases sont entraînés sur quelques exemples en utilisant un apprentissage contrastif où les paires d'entraînement positives et négatives sont échantillonnées par échantillonnage intra-classe et inter-classe. Une autre approche courante est l’entraînement par exploitation de modèles, également connu sous le nom de PET (Schick et Schütze, 2021a). PET est une approche d'apprentissage semi-supervisé qui utilise des séquences d'entrée restructurées pour conditionner les modèles de langage à mieux comprendre une tâche donnée, tandis que iPET (Schick et Schütze, 2021b) est une variante itérative de PET qui s'est également révélée plus performante.

## 3 Langues parlées

Le tableau 1 présente les langues couvertes ainsi que des informations sur leurs familles linguistiques, leurs principales régions géographiques en Afrique et le nombre de locuteurs. Notre ensemble de données se compose d’un total de 16 langues typologiquement diverses, et elles ont été sélectionnées en fonction de la disponibilité de corpus d’actualités accessibles au public dans chaque langue, de la disponibilité d’annotateurs de langue maternelle, de la diversité géographique et, plus important encore, parce qu’elles sont largement parlées en Afrique. L'anglais et le français sont des langues officielles dans 42 pays africains, le swahili est langue maternelle dans 12 pays, et le haoussa est langue maternelle dans 6 pays. En termes de diversité géographique, nous avons quatre langues parlées en Afrique de l'Ouest, sept langues parlées en Afrique de l'Est, deux langues parlées en Afrique centrale (c'est-à-dire le lingala et le kiswahili), et deux parlées en Afrique australe (c'est-à-dire le chiShona et l'isiXhosa). De plus, nous couvrons quatre familles de langues, les langues nigéro-congolaises (8), afro-asiatiques (5), indo-européennes (2) et le créole anglais (1). La seule langue créole anglaise est le pidgin nigérian, également connu sous le nom de Naija. Chaque langue est parlée par au moins 10 millions de personnes, selon Ehnologue (Eberhard et al., 2021).

## 4 Ensemble de données MasakhaNEWS

## 4.1 Source des données

Les données utilisées dans cette étude de recherche ont été obtenues auprès de plusieurs organes de presse réputés. Le processus de collecte impliquait d'explorer les sites web de la British Broadcasting Corporation (BBC) et de Voice of America (VOA). Nous avons collecté entre 2k et 12k articles selon le nombre d'articles disponibles sur les sites web. Certains des sites web ont déjà des catégories pré-définies, nous utilisons cela pour filtrer en plus les articles qui n'appartiennent pas aux catégories que nous prévoyons d'annoter. Nous nous sommes inspirés de la catégorisation des nouvelles de BBC English avec six (6) catégories pré-définies et bien définies ("business", "divertissement", "santé", "politique", "sport" et "technologie") avec plus de 500 articles dans chaque catégorie. Pour l'anglais, nous n'avons collecté que les articles appartenant à ces catégories, tandis que pour les autres langues, nous avons collecté tous les articles. Notre objectif est d'avoir environ 3 000 articles pour l'annotation, mais trois langues (Lingala, Rundi et Somali) ont moins que cela. Le tableau 2 montre la source des nouvelles par langue et le nombre d'articles collectés.

## 4.2 Annotation des données

Nous avons recruté des volontaires de la communauté Masakhane — une communauté de terrain africaine dédiée à l'avancement du TAL pour les langues africaines. Les annoteurs ont été invités à étiqueter 3k articles dans huit catégories: "affaires", "divertissement", "santé", "politique", "religion", "sports", "technologie" et "non catégorisé". Six des catégories sont basées sur les principales catégories d'actualités de la BBC en anglais, l'étiquette "religion" a été ajoutée puisque de nombreux sites d'actualités africains couvrent fréquemment ce sujet. Les autres articles qui n'appartiennent pas aux sept premières catégories sont attribués à l'étiquette "non catégorisé".

p04-01.png

Tableau 1: Langues couvertes et source de données: y compris la famille de langues, la région, le nombre de locuteurs de L1 et de L2, et le nombre d'articles de chaque source d'informations.

Pour chaque langue, l’annotation a suivi deux étapes. Au cours de la première étape, nous avons mélangé au hasard l’ensemble des données et demandé aux annoteurs d’étiqueter manuellement les 200 premiers articles. Dans la deuxième étape, nous avons eu recours à l'apprentissage actif en combinant les 200 premiers articles annotés avec des articles aux étiquettes prédéfinies lorsque disponibles, et avons entraîné un classifieur (c.-à-d. par ajustement fin d'AfroXLMR-base (Alabi et al., 2022)). Nous avons effectué des prédictions sur le reste des articles, et avons demandé aux annotateurs de corriger les erreurs du classifieur. Cette approche a permis d'accélérer le processus d'annotation.

Outil d'annotation Nous utilisons un outil d'annotation interne pour étiqueter les articles. L'annexe A présente un exemple de l'interface de l'outil. Pour simplifier davantage l'effort de l'annotateur, nous demandons aux annotateurs d'étiqueter les articles en fonction des titres au lieu de l'article entier. Cependant, comme certains titres ne sont pas très descriptifs, nous avons décidé de concaténer le titre et les deux premières phrases du texte d'actualité pour fournir un contexte supplémentaire aux annotateurs.

Nous rapportons le score de Fleiss Kappa (Fleiss et coll., 1971) pour mesurer l'accord de l'annotation. Le tableau 2 montre que toutes les langues ont un score de Fleiss Kappa modéré à parfait (c'est-à-dire 0,55 - 0,85), ce qui montre un fort accord entre les annotateurs recrutés pour chaque langue. Les langues avec un seul annotateur (c.-à-d. le luganda et le rundi) ont été exclues de l'évaluation.

Décider d'une seule étiquette par article Après annotation, nous avons attribué l'étiquette finale à chaque article par vote majoritaire. Chaque étiquette d'un article doit être acceptée par au moins deux annotateurs pour être attribué l'étiquette. Nous n'avons eu d'exceptions que pour le luganda et le rundi, car ils n'avaient qu'un seul annotateur. Notre ensemble de données final pour chaque langue consiste en un minimum de 72 articles par sujet, et un maximum de 500, sauf pour la langue anglaise où les classes sont à peu près équilibrées. Nous avons exclu les étiquettes peu fréquentes afin de ne pas avoir un ensemble de données très déséquilibré. Le choix d'un minimum de 72 articles garantit un minimum de 50 articles dans l'ensemble d'entraînement. Notre objectif est d'avoir au moins quatre sujets par langue avec un minimum de 72 articles. Cette approche a fonctionné sans heurts sauf pour deux langues: Lingala ("politique", "santé" et "sports") et chiShona ("affaires", "santé" et "politique"), où nous n'avions que trois sujets avec plus de 72 articles. Pour nous assurer d'avoir plus d'articles par classe, nous avons dû résoudre le conflit d'annotation entre les annotateurs du lingala pour nous assurer d'avoir plus d'étiquettes pour la catégorie « affaires ». Cette approche aboutit toujours à des classes peu fréquentes pour le chiShona. Nous avons dû extraire des articles supplémentaires sur le "sport" à partir d'un site web local chiShona (Kwayedza), suivi d'un filtrage manuel des nouvelles sportives non pertinentes.

Partition des données Le tableau 2 présente la partition des données par langue. Nous fournissons également la distribution des articles par thèmes. Nous avons divisé les données annotées en TRAIN, DEV et TEST en suivant un ratio de répartition de 70% / 10% / 20%.

## 5 Expériences de référence

Nous avons entraîné des modèles de référence de classification de textes en concaténant le titre et le texte de l'article en utilisant différentes approches.

p05-01.png

Tableau 2 : Ensemble de données MasakhaNEWS. Taille des données annotées, sujets d’actualité et nombre d’annotateurs. Les sujets sont étiquetés par leurs préfixes dans le tableau (thèmes) : affaires, divertissement, santé, politique, religion, sport, technologie.

## 5.1 Modèles de référence

Nous avons entraîné trois modèles classiques de ML: Bayes naïf, perceptron multicouche et XGBoost en utilisant l'outil populaire sklearn (Pedregosa et al., 2011). Nous avons utilisé la méthode "CountVectorizer" pour représenter les données textuelles, qui convertit une collection de documents textuels en une matrice de nombres de jetons. Cette méthode nous permet de convertir les données textuelles en vecteurs de caractéristiques numériques.

En outre, nous ajustons neuf types d’encodeurs de texte multilingues, dont sept sont basés sur BERT/RoBERTa, à savoir XLM-R (base & large) (Conneau et al., 2020), AfriBERTa-large (Ogueji et al., 2021), RemBERT (Chung et al., 2021), AfroXLMR (base & large) (Alabi et al., 2022) et AfroLM (Dossou et al., 2022), les deux autres étant mDeBERTaV3 (He et al., 2021a) et LaBSE (Feng et al., 2022). mDeBERTaV3 a pré-entraîné un modèle de style DeBERTa (He et al., 2021b) avec l'objectif de détection de jetons remplacés proposé dans ELECTRA (Clark et al., 2020). D'autre part, LaBSE est un modèle de transformeur de phrases multilingue couramment utilisé pour l'extraction de corpus parallèles destinés à la traduction automatique.

Enfin, nous avons affiné quatre modèles multilingues Text-to-Text (T2T), mT5-base (Xue et al., 2021), Flan-T5-base (Chung et al., 2022), AfriMT5-base (Adelani et al., 2022a), AfriTeVA-base (Jude Ogundepo et al., 2022). Le réglage fin et l’évaluation des encodeurs de texte multilingues et des modèles T2T ont été effectués à l’aide de HuggingFace Transformers (Wolf et al., 2020) et de PyTorch Lightning. Les modèles ont été affinés sur un GPU Nvidia V100 pendant 20 époques, avec une taille de lot de 32, un taux d'apprentissage de 1e−5/5e−5 et un max. longueur de séquence de 256.

Les LM évalués étaient à la fois massivement multilingues (c'est-à-dire généralement entraînés sur plus de 100 langues à travers le monde) et centrés sur l'Afrique (c'est-à-dire entraînés principalement sur des langues parlées en Afrique). Les encodeurs de texte multilingues centrés sur l'Afrique sont tous modélisés à partir de XLM-R. AfriBERTa a été pré-entraîné de zéro sur 11 langues africaines, AfroXLMR a été adapté aux langues africaines par ajustement fin du modèle XLM-R original sur 17 langues africaines et 3 langues couramment parlées en Afrique, tandis qu'AfroLM a été pré-entraîné sur 23 langues africaines en utilisant l'apprentissage actif. Semblables aux encodeurs de texte multilingues, les modèles T2T utilisés dans cette étude ont été pré-entraînés sur des centaines de langues, et ils sont tous basés sur le modèle T5 (Raffel et al., 2020), qui est un modèle encodeur-décodeur entraîné avec l'objectif de débruitage par masquage de segments. mT5 est une version multilingue de T5, et FlanT5 a été affiné sur plusieurs tâches en utilisant T5 comme base. L'étude a également inclus des adaptations des modèles originaux, telles que AfriMT5-base, ainsi que AfriTeVA-base, un modèle T5 pré-entraîné sur 10 langues africaines.

## 5.2 Résultats de référence

Le tableau 3 montre le résultat de l'entraînement de plusieurs modèles sur la partition TRAIN et l'évaluation sur la partition TEST pour chaque langue. Notre évaluation montre que les modèles ML classiques sont en général moins performants que l'ajustement fin des LMs multilingues en moyenne, cependant, la baisse de performance est parfois comparable à celle des LMs si la langue n'était pas couverte pendant le pré-entraînement. Par exemple, MLP, NaiveBayes et XGBoost ont de meilleures performances que AfriBERTa sur fra et sna puisqu'ils n'ont pas été vus lors du pré-entraînement du LM. De même, AfroLM a obtenu de moins bons résultats pour fra pour la même raison. En moyenne, XLM-R-base, AfroLM, mDeBERTaV3, XLM-R-large ont donné respectivement 83,0 F1, 86,1 F1, 86,0 F1 et 86,1 F1, avec des performances moins bonnes que les autres LM (87,8 − 92,6 F1) parce qu'ils ne couvrent pas certaines des langues africaines pendant le pré-entraînement (voir Tableau 6) ou qu'ils ont été pré-entraînés sur un petit volume de données (par exemple, AfroLM pré-entraîné sur moins de 0,8 Go bien qu'ayant vu 23 langues africaines pendant le pré-entraînement). Les modèles plus grands tels que LABSE et RemBERT qui couvrent plus de langues ont mieux performé que les modèles plus petits, par exemple, LABSE a atteint plus de 2,5 points F1 de plus qu'AfriBERTa.

p06-01.png

Tableau 3 : Résultats de référence sur. Nous comparons plusieurs approches ML utilisant à la fois le ML classique et les LMs. La moyenne est calculée sur 5 exécutions. L'évaluation est basée sur le score F1 pondéré. Les modèles centrés sur l'Afrique sont en gris.

p06-02.png

Figure 1 : Comparaison des types de contenu d'article utilisés pour l'entraînement de modèles de classification de sujets d'actualité. Nous rapportons la moyenne sur toutes les langues lorsque soit le titre, soit le titre+texte est utilisé.

Le meilleur résultat obtenu est obtenu par AfroXLMRbase/large avec une amélioration de plus de 4,0 F1 par rapport à AfriBERTa. La variante plus grande a donné le meilleur résultat global en raison de la taille. Les modèles AfroXLMR ont bénéficié d'être pré-entraînés sur la plupart des langues que nous avons évaluées. Nous avons également essayé les modèles multilingues T2T, mais aucun des modèles n'atteint les performances d'AfroXLMR-large malgré leurs tailles plus grandes. Nous observons la même tendance que le modèle mT5 adapté (c'est-à-dire AfriMT5) a donné de meilleurs résultats par rapport à mT5, de manière similaire à AfroXLMR qui a donné de meilleurs résultats que XLM-R. Nous avons trouvé que FlanT5-base était compétitif à AfriMT5 malgré le peu de langues africaines, cependant, les performances étaient très faibles pour les langues qui utilisent l'écriture Ge'ez comme amh et tir puisque le modèle ne supporte pas Ge'ez.

Entraînement sur le titre uniquement Nous comparons nos résultats utilisant titre+texte (comme présenté dans le Tableau 3) avec un entraînement sur le titre de l'article — avec un contenu plus court, nous constatons que les LM affinés offrent des performances impressionnantes avec les seuls titres, tandis que les méthodes classiques de ML peinent en raison du contenu plus court. La figure 1 montre le résultat de notre comparaison. AfroXLMR-base et AfroXLMR-large s'améliorent respectivement de (2,3) et (1,5) points F1 si nous utilisons titre+texte au lieu de titre. Les modèles classiques de ML s'améliorent le plus lorsque nous utilisons titre+texte au lieu de titre ; MLP, NaiveBayes et XGBoost progressent de plusieurs points de F1 (c.-à-d. 7,4 −9,7). Ainsi, pour le reste de cet article, nous utilisons les titres + texte. L'annexe B fournit le détail des résultats par langue pour la comparaison entre titre et titre+texte.

p07-01.png

Tableau 4 : Apprentissage zero-shot. Nous comparons plusieurs approches telles que l'utilisation de MAD-X, PET et SetFit. Nous avons exclu les langues sources hau et swa de la moyenne (AVGsrc).

## 6 Transfert zero-shot et few-shot

## 6.1 Méthodes

Ici, nous comparons différentes méthodes zero-shot et few-shot :

Réglage fin (réglage fin sur une langue source et évaluation sur une langue cible) à l'aide d'AfroXLMR-base. Ceci n'est utilisé que dans le cadre zero-shot.

MAD-X (Pfeiffer et al., 2020, 2021) - une approche efficace en paramètres pour le transfert interlingue tirant parti de la modularité et de la portabilité des adaptateurs (Houlsby et al., 2019). Nous avons suivi la même configuration zero-shot que Alabi et al (2022), cependant, nous utilisons hau et swa comme langues sources car elles couvrent tous les sujets d’actualité utilisés par toutes les langues. La configuration est la suivante : (1) Nous entraînons des adapteurs linguistiques en utilisant des corpus d'actualités monolingues de nos langues cibles. Nous effectuons une adaptation linguistique sur le corpus d'actualités pour correspondre au domaine de notre ensemble de données, de manière similaire à (Alabi et al., 2022). (2) Nous entraînons un adaptateur de tâche sur les données étiquetées de la langue source à l'aide de l'adaptateur de la langue source. (3) Nous remplaçons l'adaptateur de langue source par la langue cible pour exécuter la prédiction sur l'ensemble de tests de la langue cible, tout en conservant l'adaptateur de tâche.

PET/iPET (Schick et Schütze, 2021a,b), également connu sous le nom d'entraînement (itératif) par exploitation de motifs, est une approche semi-supervisée qui utilise quelques exemples étiquetés et une invite/un motif fournis à un LM pour un apprentissage few-shot. Elle implique trois étapes. (1) la conception d'une invite et d'un motif et d'un verbaliseur (qui associe chaque étiquette à un mot du vocabulaire du LM). (2) entraîner un LM sur chaque motif à partir de quelques exemples étiquetés (3) distiller la connaissance du LM sur des données non étiquetées. Par conséquent, PET exploite des exemples non étiquetés pour améliorer l'apprentissage few-shot. iPET, en revanche, répète de manière itérative les étapes 2 et 3. Nous utilisons le même ensemble de motifs que ceux utilisés pour le jeu de données AGNEWS en anglais (Zhang et al., 2015) fourni par les auteurs de PET/iPET.

The patterns are (1) P1(x) = ____ : a, b (2) P2(x) = a(____)b (3) P3(x) = ____ −ab (4) P4(x) = ab(____) (5) P5(x) = ____News : ab (6) P6x) = [Category : ____]ab, where a is the news headline and b is the news text.

En évaluation, nous prenons la moyenne sur tous les motifs.

SetFit (Tunstall et al., 2022b) est un cadre d'apprentissage few-shot basé sur des modèles de transformeurs de phrases (Reimers and Gurevych, 2019) comme LaBSE, suivant deux étapes. Étape 1 effectue le réglage fin du modèle de transformeur de phrases en utilisant quelques exemples étiquetés avec un apprentissage contrastif — où les exemples positifs sont K-exemples d'une classe c, et les paires d'exemples négatifs sont des exemples étiquetés avec des étiquettes aléatoires provenant d'autres classes. L'approche d'apprentissage contrastif agrandit la taille des données d'entraînement dans les scénarios avec peu d'exemples. Dans l'étape 2, le modèle transformeur de phrases affiné est utilisé pour extraire une représentation riche de la phrase pour chaque exemple étiqueté, suivi d'une régression logistique pour la classification. L'avantage de cette approche est qu'elle est plus rapide et ne nécessite aucun prompt contrairement à PET. Nous l'utilisons à la fois dans les cadres zero-shot et few-shot. Pour le cadre zero-shot, SetFit crée des exemples fictifs N fois (nous définissons N = 8, similaire à l'article SetFit) comme « cette phrase est {} » où {} peut être n'importe quel sujet d'actualité comme « sports ».

Co:here a présenté un modèle de plongement multilingue multilingual-22-12 basé sur un transformeur de phrases multilingue, qui prend en charge plus d'une centaine de langues, y compris la plupart des langues incluses dans. Ceci ne vaut que pour le cadre few-shot.

OpenAI ChatGPT API est un LLM entraîné sur un vaste ensemble de textes pour prédire le mot suivant comme GPT-3 (Brown et al., 2020), suivi d'un ensemble d'instructions dans une invite basée sur des retours humains. Il s’appuie sur l’apprentissage par renforcement à partir de la rétroaction humaine (RLHF), similaire à InstructGPT (Ouyang et al., 2022) pour permettre au LLM d’interagir de manière conversationnelle. Nous demandons à l'API OpenAI basée sur GPT-3.5 Turbo et GPT-4 de catégoriser les articles en sujets d'actualité.

Pour l'inspiration, nous utilisons un modèle simple de Sanh et al. (2022): "Est-ce une nouvelle concernant" les affaires, le divertissement, la santé, la politique, la religion, le sport ou la technologie "-? {{ENTRÉE}}'. Nous utilisons les 100 premiers tokens de titre+texte comme {{INPUT}}.

L'achèvement de la LLM peut être un seul mot, une phrase ou plusieurs phrases. Nous vérifions si un mot descriptif relatif à l'un des sujets d'actualité a été prédit. Par exemple, "économie", "économique", "finance" est mappé à des nouvelles "d'affaires". Nous fournissons plus de détails sur l'évaluation de ChatGPT en Annexe C.

Pour tous les cadres few-shot, nous avons essayé K échantillons (shots) par classe, avec K = 5, 10, 20, 50. Nous utilisons LaBSE comme transformeur de phrases pour SetFit, et AfroXLMR-large comme LM pour PET.

## 6.2 Résultats

## 6.2.1 Évaluation zero-shot

Le tableau 4 montre le résultat de l’évaluation à l’aide de FINE-TUNE, de MAD-X, de PET, de SETFIT et de GPT-3.5-TURBO (version de mars 2023). Nos résultats montrent que le transfert interlingue zero-shot à partir d'une langue source avec le même domaine et la même tâche (c'est-à-dire FINE-TUNE & MAD-X), donne un résultat supérieur (+11 F1) à PET, SetFit et GPT-3.5-TURBO. GPT-3.5-TURBO a donné de meilleurs résultats avec plus de +9,0 points F1 de mieux que SETFIT et PET, montrant ainsi les capacités des LLMs ajustés par instruction par rapport aux plus petits LMs. Cependant, les résultats de CHATGPT étaient médiocres (< 42,0) pour les langues non basées sur l'alphabet latin comme l'amharique et le tigrigna qui utilisent le script Ge'ez. Les langues qui utilisent l'alphabet latin représentent plus de 59,0 %. De manière surprenante, certains résultats de GPT-3.5-TURBO sont comparables à l'approche FINE-TUNE pour certaines langues (anglais, luganda, oromo, naija, somali, isiXhosa et yorùbá), sans recourir à aucune technique supplémentaire en dehors de l'invitation du LLM.

L'évaluation de GPT-3.5-Turbo s'améliore avec les nouvelles versions Nous avons répété l'évaluation de GPT-3.5-TURBO en utilisant une version plus récente (version du 23 mai 2023), nos résultats suggèrent une amélioration significative des résultats pour 14 (sur 16) langues dans notre évaluation. Cela implique que la nouvelle version du modèle semble être meilleure que les anciennes versions pour la tâche de classification des sujets d'actualité.

GPT-4 surmonte les capacités limitées en langues non latines de GPT-3.5-Turbo. Nous avons également évalué GPT-4 sur les 16 langues en configuration zero-shot. Nos résultats montrent une amélioration significative des performances par rapport à GPT-3.5-TURBO de plus de +9 points. De manière surprenante, GPT-4 a pu surmonter la limitation de GPT-3.5-TURBO pour les langues à script non latin (c'est-à-dire l'amharique et le tigrigna) avec une performance impressionnante, égalant la performance de l'expérience de transfert croisé de langues à partir d'une langue africaine apparentée (c'est-à-dire FINE-TUNE hau/swa→ xx et MAX-X hau→ xx).

L'écart de performance important entre GPT-3.5-Turbo et GPT-4 peut être dû soit au fait que le premier est une version distillée d'un modèle plus puissant créé pour réduire le coût d'inférence, ce qui a également affecté de manière significative ses performances sur les scripts non latins. Alternativement, GPT-4 pourrait simplement être un modèle plus grand et meilleur avec plus de capacités multilingues et non latines.

En général, il peut être avantageux d'envisager de tirer parti des connaissances d'autres langues avec les données d'entraînement disponibles lorsqu'aucune donnée étiquetée n'est disponible pour la langue cible. En outre, nous observons que le swahili (swa) obtient un meilleur résultat en tant que langue source que haoussa (hau), en particulier lors du transfert vers fra (+13,8), lug (+9.0) et eng (+3.6). La raison de la performance impressionnante du swahili vers le luganda pourrait être due au fait que les deux langues appartiennent au même sous-groupe de langues bantoues des Grands Lacs, mais il n'est pas clair pourquoi le haoussa a donné de pires résultats que le swahili lors de l'adaptation à l'anglais ou au français. Cependant, avec peu d'exemples, les méthodes PET et SetFit sont puissantes sans exploiter les données et modèles d'entraînement d'autres langues.

p09-01.png

Tableau 5 : Apprentissage few-shot. Nous comparons plusieurs approches d'apprentissage few-shot : PET, SetFit et l'API de plongement Cohere.

## 6.2.2 Évaluation few-shot

Le tableau 5 montre le résultat des approches d'apprentissage à quelques coups. Avec seulement 5-shots, nous constatons que toutes les approches few-shot sont meilleures que les références FINE-TUNE habituelles pour la plupart des langues. Cependant, à mesure que le nombre de shots augmente, elles ont des résultats comparables à SETFIT et CO:HERE API, surtout pour K = 20, 50 shots. Cependant, nous avons constaté que PET a obtenu des résultats très impressionnants avec 5-shots (81,9 en moyenne), égalant les performances de SETFIT/CO:HERE API avec 50-shots. Les résultats sont encore meilleurs avec plus de shots, c'est-à-dire (k = 10, 86,0 F1), (k = 20, 87,9 F1), et (k = 50, 89,9 F1). De manière surprenante, avec 50-shots, PET a donné un résultat compétitif par rapport au paramétrage entièrement supervisé (c'est-à-dire l'ajustement fin de toutes les données TRAIN) qui a obtenu (92,6 F1) (voir Tableau 3). Il est important de noter que PET utilise des données supplémentaires non étiquetées alors que SetFit et Cohere API ne le font pas. D'une manière générale, nos résultats soulignent l'importance d'obtenir quelques exemples étiquetés pour une nouvelle langue à laquelle nous nous adaptons, même s'il s'agit d'aussi peu que 10 exemples par classe — ce qui n'est généralement pas long à annoter (Lauscher et al., 2020; Hedderich et al., 2020).

## 7 Conclusion

Dans cet article, nous avons créé le plus grand ensemble de données de classification des sujets d’actualité pour 16 langues typologiquement diverses parlées en Afrique. Nous fournissons une évaluation approfondie en utilisant à la fois des cadres d'apprentissage entièrement supervisé et few-shot. En outre, nous étudions différentes techniques d'adaptation aux langues africaines des méthodes de réglage par amorce et des méthodes sans amorce pour les LM. Nos résultats expérimentaux montrent que l'amorçage de LLM comme ChatGPT donne de mauvais résultats sur la tâche simple de classification de textes pour plusieurs langues africaines peu dotées, en particulier pour les systèmes d'écriture non latins. En outre, nous avons montré le potentiel des approches d'apprentissage few-shot par invite comme PET (basé sur des LM plus petits) pour les langues africaines. Notre travail montre que les approches supervisées existantes fonctionnent bien pour toutes les langues africaines et que les modèles de langage avec seulement quelques échantillons supervisés peuvent atteindre des performances compétitives, deux résultats qui démontrent l'applicabilité des techniques de TAL existantes pour les langues africaines.

À l’avenir, nous prévoyons d’étendre cet ensemble de données à d’autres langues africaines, d’inclure l’évaluation d’autres LLM multilingues comme BLOOM, mT0 (Muennighoff et al., 2022) et XGLM (Lin et al., 2022), et d’étendre l’analyse à d’autres tâches de classification de texte comme la classification des sentiments (Shode et al., 2022, 2023; Muhammad et al., 2023).

## 8 Limites

Une limitation majeure de notre travail est que nous n'avons pas évalué de manière approfondie les performances de ChatGPT LLM sur plusieurs langues africaines et des tâches telles que répondre à des questions et des tâches de génération de texte. Notre évaluation est limitée uniquement à la classification de texte et peut ne pas se généraliser à de nombreuses tâches. Cependant, nous pensons que s’il fonctionne mal sur la classification de texte, le résultat peut être encore pire sur des tâches de TALN plus difficiles. De plus, il est possible que nos résultats ne soient pas entièrement reproductibles, car nous utilisons l'API ChatGPT dont le LLM sous-jacent est souvent mis à jour ou amélioré au fil du temps. Il se peut que le support pour les scripts non basés sur l'alphabet latin s'améliore significativement dans quelques mois. Cette limitation s'appliquait également à l'API de plongement de co:here.

## 9 Déclaration éthique

Notre travail vise à fournir un jeu de données de référence pour les langues africaines, nous ne voyons aucun préjudice potentiel lors de l'utilisation de nos jeux de données et modèles de classification de sujets d'actualité pour entraîner des modèles ML, le jeu de données annoté est basé sur le domaine de l'actualité, et les articles sont disponibles publiquement, et nous pensons que le jeu de données et l'annotation des sujets d'actualité est peu susceptible de causer des dommages involontaires. En outre, nous ne voyons aucun risque de confidentialité dans l'utilisation de notre ensemble de données et de nos modèles, car ils sont basés sur le domaine de l'actualité.

## Remerciements

Nous tenons à remercier Yuxiang Wu pour les suggestions sur les expériences de quelques coups. Nous sommes reconnaissants pour les commentaires des réviseurs anonymes d’AfricaNLP et IJCNLP-AACL qui ont aidé à améliorer cette ébauche. David Adelani reconnaît le soutien du programme de bourses académiques DeepMind. Ce travail a été soutenu en partie par des crédits Oracle Cloud et des ressources connexes fournis par Oracle. Enfin, nous sommes reconnaissants envers OpenAI pour avoir fourni des crédits API via leur programme Researcher Access API à Masakhane pour l'évaluation des grands modèles de langage GPT-3.5 et GPT-4.

## Notes

∗ Contribution égale

1 https://github.com/masakhane-io/masakhane-news

2 tous les annotateurs ont été inclus comme auteurs de l'article.

3 puisque nous avons besoin de 50 instances par classe ou de 50-shots pour les expériences à quelques exemples dans (§6.2.2)

4 https://pypi.org/project/pytorch-lightning/

5 https://docs.cohere.ai/docs/text-classification-with-classify

6 https://openai.com/blog/chatgpt

7 https://arstechnica.com/information-technology/2023/07/is-chatgpt-getting-worse-over-time-study-claims-yes-but-others-arent-sure/

8 https://platform.openai.com/docs/models/gpt-3-5

## Références

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022a. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021. MasakhaNER: Named entity recognition for African languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O. Alabi, Shamsuddeen H. Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire M. Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Elvis Mboning, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo L. Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Adeyemi, Gilles Q. Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu Ngoli, and Dietrich Klakow. 2022b. MasakhaNER 2.0: Africa-centric Transfer Learning for Named Entity Recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Rahul Aralikatte, Ziling Cheng, Sumanth Doddapaneni, and Jackie Chi Kit Cheung. 2023. Vārta: A large-scale headline-generation dataset for indic languages. ArXiv, abs/2305.05858.

Israel Abebe Azime and Nebil Mohammed. 2021. An amharic news text classification dataset. CoRR, abs/2103.05639.

David Blei, Andrew Ng, and Michael Jordan. 2001. Latent dirichlet allocation. In Advances in Neural Information Processing Systems, volume 14. MIT Press.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, Chris Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877–1901. Curran Associates, Inc.

Hyung Won Chung, Thibault Fevry, Henry Tsai, Melvin Johnson, and Sebastian Ruder. 2021. Rethinking embedding coupling in pre-trained language models. In International Conference on Learning Representations.

Hyung Won Chung, Le Hou, Shayne Longpre, Barret Zoph, Yi Tay, William Fedus, Eric Li, Xuezhi Wang, Mostafa Dehghani, Siddhartha Brahma, Albert Webson, Shixiang Shane Gu, Zhuyun Dai, Mirac Suzgun, Xinyun Chen, Aakanksha Chowdhery, Sharan Narang, Gaurav Mishra, Adams Yu, Vincent Zhao, Yanping Huang, Andrew Dai, Hongkun Yu, Slav Petrov, Ed H. Chi, Jeff Dean, Jacob Devlin, Adam Roberts, Denny Zhou, Quoc V. Le, and Jason Wei. 2022. Scaling instruction-finetuned language models.

Kevin Clark, Minh-Thang Luong, Quoc V. Le, and Christopher D. Manning. 2020. ELECTRA: Pre-training text encoders as discriminators rather than generators. In ICLR.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Adji B. Dieng, Francisco J. R. Ruiz, and David M. Blei. 2020. Topic modeling in embedding spaces. Transactions of the Association for Computational Linguistics, 8:439–453.

Bonaventure FP Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Chinenye Emezue. 2022. Afrolm: A self-active learning-based multilingual pretrained language model for 23 african languages. arXiv preprint arXiv:2211.03263.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2021. Ethnologue: Languages of the world. twenty-third edition.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2022. Language-agnostic BERT sentence embedding. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 878–891, Dublin, Ireland. Association for Computational Linguistics.

Awet Fesseha, Shengwu Xiong, Eshete Derb Emiru, Moussa Diallo, and Abdelghani Dahou. 2021. Text classification based on convolutional neural networks and word embedding for low-resource languages: Tigrinya. Information, 12(2).

J.L. Fleiss et al. 1971. Measuring nominal scale agreement among many raters. Psychological Bulletin, 76(5):378–382.

Tianyu Gao, Adam Fisch, and Danqi Chen. 2021. Making pre-trained language models better few-shot learners. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 3816–3830, Online. Association for Computational Linguistics.

Derek Greene and Pádraig Cunningham. 2006. Practical solutions to the problem of diagonal dominance in kernel document clustering. In Proceedings of the 23rd International Conference on Machine Learning, ICML '06, page 377–384, New York, NY, USA. Association for Computing Machinery.

Pengcheng He, Jianfeng Gao, and Weizhu Chen. 2021a. Debertav3: Improving deberta using electra-style pretraining with gradient-disentangled embedding sharing. ArXiv, abs/2111.09543.

Pengcheng He, Xiaodong Liu, Jianfeng Gao, and Weizhu Chen. 2021b. Deberta: Decoding-enhanced bert with disentangled attention. In International Conference on Learning Representations.

Michael A. Hedderich, David Adelani, Dawei Zhu, Jesujoba Alabi, Udia Markus, and Dietrich Klakow. 2020. Transfer learning and distant supervision for multilingual transformer models: A study on African languages. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2580–2591, Online. Association for Computational Linguistics.

Neil Houlsby, Andrei Giurgiu, Stanislaw Jastrzebski, Bruna Morrone, Quentin de Laroussilhe, Andrea Gesmundo, Mona Attariyan, and Sylvain Gelly. 2019. Parameter-efficient transfer learning for nlp. In International Conference on Machine Learning.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of tricks for efficient text classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427–431, Valencia, Spain. Association for Computational Linguistics.

Odunayo Jude Ogundepo, Akintunde Oladipo, Mofetoluwa Adeyemi, Kelechi Ogueji, and Jimmy Lin. 2022. AfriTeVA: Extending ?small data? pretraining approaches to sequence-to-sequence models. In Proceedings of the Third Workshop on Deep Learning for Low-Resource Natural Language Processing, pages 126–135, Hybrid. Association for Computational Linguistics.

Anoop Kunchukuttan, Divyanshu Kakwani, Satish Golla, Gokul N.C., Avik Bhattacharyya, Mitesh M. Khapra, and Pratyush Kumar. 2020. Ai4bharat-indicnlp corpus: Monolingual corpora and word embeddings for indic languages. arXiv preprint arXiv:2005.00085.

Anne Lauscher, Vinit Ravishankar, Ivan Vulić, and Goran Glavaš. 2020. From zero to hero: On the limitations of zero-shot language transfer with multilingual Transformers. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 4483–4499, Online. Association for Computational Linguistics.

Xi Victoria Lin, Todor Mihaylov, Mikel Artetxe, Tianlu Wang, Shuohui Chen, Daniel Simig, Myle Ott, Naman Goyal, Shruti Bhosale, Jingfei Du, Ramakanth Pasunuru, Sam Shleifer, Punit Singh Koura, Vishrav Chaudhary, Brian O'Horo, Jeff Wang, Luke Zettlemoyer, Zornitsa Kozareva, Mona Diab, Veselin Stoyanov, and Xian Li. 2022. Few-shot learning with multilingual generative language models. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 9019–9052, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Pengfei Liu, Weizhe Yuan, Jinlan Fu, Zhengbao Jiang, Hiroaki Hayashi, and Graham Neubig. 2023. Pre-train, prompt, and predict: A systematic survey of prompting methods in natural language processing. ACM Comput. Surv., 55(9).

Niklas Muennighoff, Thomas Wang, Lintang Sutawika, Adam Roberts, Stella Biderman, Teven Le Scao, M Saiful Bari, Sheng Shen, Zheng Xin Yong, Hailey Schoelkopf, Xiangru Tang, Dragomir Radev, Alham Fikri Aji, Khalid Almubarak, Samuel Albanie, Zaid Alyafeai, Albert Webson, Edward Raff, and Colin Raffel. 2023. Crosslingual generalization through multitask finetuning. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15991–16111, Toronto, Canada. Association for Computational Linguistics.

Niklas Muennighoff, Thomas Wang, Lintang Sutawika, Adam Roberts, Stella Biderman, Teven Le Scao, M Saiful Bari, Sheng Shen, Zheng-Xin Yong, Hailey Schoelkopf, Xiangru Tang, Dragomir Radev, Alham Fikri Aji, Khalid Almubarak, Samuel Albanie, Zaid Alyafeai, Albert Webson, Edward Raff, and Colin Raffel. 2022. Crosslingual generalization through multitask finetuning.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino Dário Mário António Ali, Davis Davis, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Steven Arthur. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages.

Rubungo Andre Niyongabo, Qu Hong, Julia Kreutzer, and Li Huang. 2020. KINNEWS and KIRNEWS: Benchmarking cross-lingual text classification for Kinyarwanda and Kirundi. In Proceedings of the 28th International Conference on Computational Linguistics, pages 5507–5521, Barcelona, Spain (Online). International Committee on Computational Linguistics.

NLLB-Team, Marta Ruiz Costa-jussà, James Cross, Onur cCelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Alison Youngblood, Bapi Akula, Loïc Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon L. Spruit, C. Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan,

Cynthia Gao, Vedanuj Goswami, Francisco Guzm'an, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation. ArXiv, abs/2207.04672.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Long Ouyang, Jeff Wu, Xu Jiang, Diogo Almeida, Carroll L. Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, John Schulman, Jacob Hilton, Fraser Kelton, Luke E. Miller, Maddie Simens, Amanda Askell, Peter Welinder, Paul Francis Christiano, Jan Leike, and Ryan J. Lowe. 2022. Training language models to follow instructions with human feedback. ArXiv, abs/2203.02155.

F. Pedregosa, G. Varoquaux, A. Gramfort, V. Michel, B. Thirion, O. Grisel, M. Blondel, P. Prettenhofer, R. Weiss, V. Dubourg, J. Vanderplas, A. Passos, D. Cournapeau, M. Brucher, M. Perrot, and E. Duchesnay. 2011. Scikit-learn: Machine learning in Python. Journal of Machine Learning Research, 12:2825–2830.

Jonas Pfeiffer, Ivan Vulić, Iryna Gurevych, and Sebastian Ruder. 2020. MAD-X: An Adapter-Based Framework for Multi-Task Cross-Lingual Transfer. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 7654–7673, Online. Association for Computational Linguistics.

Jonas Pfeiffer, Ivan Vulić, Iryna Gurevych, and Sebastian Ruder. 2021. UNKs everywhere: Adapting multilingual language models to new scripts. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 10186–10203, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J. Liu. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of Machine Learning Research, 21(140):1–67.

Nils Reimers and Iryna Gurevych. 2019. Sentence-bert: Sentence embeddings using siamese bert-networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Victor Sanh, Albert Webson, Colin Raffel, Stephen Bach, Lintang Sutawika, Zaid Alyafeai, Antoine Chaffin, Arnaud Stiegler, Arun Raja, Manan Dey, M Saiful Bari, Canwen Xu, Urmish Thakker, Shanya Sharma Sharma, Eliza Szczechla, Taewoon Kim, Gunjan Chhablani, Nihal Nayak, Debajyoti Datta, Jonathan Chang, Mike Tian-Jian Jiang, Han Wang, Matteo Manica, Sheng Shen, Zheng Xin Yong, Harshit Pandey, Rachel Bawden, Thomas Wang, Trishala Neeraj, Jos Rozen, Abheesht Sharma, Andrea Santilli, Thibault Fevry, Jason Alan Fries, Ryan Teehan, Teven Le Scao, Stella Biderman, Leo Gao, Thomas Wolf, and Alexander M Rush. 2022. Multitask prompted training enables zero-shot task generalization. In International Conference on Learning Representations.

Teven Le Scao, Angela Fan, Christopher Akiki, Elizabeth-Jane Pavlick, Suzana Ili'c, Daniel Hesslow, Roman Castagn'e, Alexandra Sasha Luccioni, Franccois Yvon, Matthias Gallé, Jonathan Tow, Alexander M. Rush, Stella Rose Biderman, Albert Webson, Pawan Sasanka Ammanamanchi, Thomas Wang, Benoît Sagot, Niklas Muennighoff, Albert Villanova del Moral, Olatunji Ruwase, Rachel Bawden, Stas Bekman, Angelina McMillan-Major, Iz Beltagy, Huu Nguyen, Lucile Saulnier, Samson Tan, Pedro Ortiz Suarez, Victor Sanh, Hugo Laurenccon, Yacine Jernite, Julien Launay, Margaret Mitchell, Colin Raffel, Aaron Gokaslan, Adi Simhi, Aitor Soroa Etxabe, Alham Fikri Aji, Amit Alfassy, Anna Rogers, Ariel Kreisberg Nitzav, Canwen Xu, Chenghao Mou, Chris C. Emezue, Christopher Klamm, Colin Leong, Daniel Alexander van Strien, David Ifeoluwa Adelani, Dragomir R. Radev, Eduardo G. Ponferrada, Efrat Levkovizh, ..., Younes Belkada, and Thomas Wolf. 2022. Bloom: A 176b-parameter open-access multilingual language model. ArXiv, abs/2211.05100.

Timo Schick and Hinrich Schütze. 2021a. Exploiting cloze-questions for few-shot text classification and natural language inference. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 255–269, Online. Association for Computational Linguistics.

Timo Schick and Hinrich Schütze. 2021b. It's not just size that matters: Small language models are also few-shot learners. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 2339–2352, Online. Association for Computational Linguistics.

Taylor Shin, Yasaman Razeghi, Robert L. Logan IV, Eric Wallace, and Sameer Singh. 2020. AutoPrompt: Eliciting Knowledge from Language Models with Automatically Generated Prompts. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 4222–4235, Online. Association for Computational Linguistics.

Iyanuoluwa Shode, David Ifeoluwa Adelani, and Anna Feldman. 2022. yosm: A new yoruba sentiment corpus for movie reviews.

Iyanuoluwa Shode, David Ifeoluwa Adelani, JIng Peng, and Anna Feldman. 2023. NollySenti: Leveraging transfer learning and machine translation for Nigerian movie sentiment classification. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 986–998, Toronto, Canada. Association for Computational Linguistics.

Chi Sun, Xipeng Qiu, Yige Xu, and Xuanjing Huang. 2019. How to fine-tune bert for text classification? In China National Conference on Chinese Computational Linguistics.

Lewis Tunstall, Nils Reimers, Unso Eun Seo Jo, Luke Bates, Daniel Korat, Moshe Wasserblat, and Oren Pereg. 2022a. Efficient few-shot learning without prompts. ArXiv, abs/2209.11055.

Lewis Tunstall, Nils Reimers, Unso Eun Seo Jo, Luke Bates, Daniel Korat, Moshe Wasserblat, and Oren Pereg. 2022b. Efficient few-shot learning without prompts.

Zhen Wang, Xu Shan, Xiangxie Zhang, and Jie Yang. 2022. N24News: A new dataset for multimodal news classification. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6768–6775, Marseille, France. European Language Resources Association.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander Rush. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38–45, Online. Association for Computational Linguistics.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Zhilin Yang, Zihang Dai, Yiming Yang, Jaime G. Carbonell, Ruslan Salakhutdinov, and Quoc V. Le. 2019. Xlnet: Generalized autoregressive pretraining for language understanding. In Neural Information Processing Systems.

Xiang Zhang, Junbo Zhao, and Yann LeCun. 2015. Character-level convolutional networks for text classification. In Advances in Neural Information Processing Systems, volume 28. Curran Associates, Inc.

## A Outil d'annotation

La figure 2 fournit un exemple de l'interface de notre outil d'annotation interne.

## B Comparaison de différents types de contenu d'article

Le tableau 7 présente la comparaison entre l'utilisation uniquement des titres d'actualité et des titres+textes pour l'entraînement. Nous constatons une amélioration significative en moyenne lorsque nous utilisons les titres+textes pour l'entraînement, et ce pour tous les modèles et toutes les langues, en particulier pour les méthodes d'apprentissage automatique classiques (MLP, NaiveBayes et XGBoost).

## C Évaluation de ChatGPT

Nous avons demandé à ChatGPT de classer les sujets d'actualité en utilisant le modèle suivant : « S'agit-il d'une nouvelle concernant {{"affaires, divertissement, santé, politique, religion, sport ou technologie"}}? {{INPUT}}'. La complétion peut prendre différentes formes, par exemple un seul mot, une phrase ou plusieurs phrases. Exemples de telles prédictions sont:

1. sports

2. This is a piece of news regarding sports.

3. This is a piece of sports news regarding the CHAN 2021 football tournament in Cameroon. It reports that the Mali national football team has advanced to the semi-finals after defeating the Congo national team in a match that ended in a penalty shootout.

4. This is a piece of news regarding sports. It talks about the recent match between Tunisia and Angola in the African Cup of Nations. Both teams scored a goal, and the article mentions some of the details of the game, such as the penalty and missed chances.

5. I'm sorry, but I'm having trouble understanding this piece of news as it appears to be in a language I don't recognize. Can you please provide me with news in English so I can assist you better?

Pour extraire la bonne catégorie, nous utilisons un verbalisateur simple qui associe le sujet de l’actualité à plusieurs mots indicatifs (sans tenir compte des majuscules) pour la catégorie comme:

(a) 'business': {'business', 'finance', 'economy'. 'economics' }

p15-01.png

Figure 2: Interface de notre outil d'annotation interne. Les annotateurs peuvent corriger la catégorie prédéfinie attribuée et également modifier leur annotation

p15-02.png

Quand la bonne catégorie n'est pas évidente, comme (5 : "Je suis désolé, mais j'ai du mal à comprendre cette nouvelle car elle semble être dans une langue que je ne reconnais pas."), nous choisissons une catégorie aléatoire avant de calculer le score F1.

p16-01.png

Tableau 6: Langues couvertes par les différents modèles multilingues et leur taille

p16-02.png

Tableau 7 : Résultats de référence. Nous comparons différents types de contenu d'article (c.-à-d. titre et titre+texte) utilisés pour entraîner des modèles de classification de sujets d'actualité. La moyenne est sur 5 exécutions. L'évaluation est basée sur le score F1 pondéré.
