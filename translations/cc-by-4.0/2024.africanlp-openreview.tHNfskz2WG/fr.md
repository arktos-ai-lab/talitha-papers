> Machine translation (fr) of "AGE: Amharic, Ge'ez and English Parallel Dataset" by Henok Biadglign Ademtew, Mikiyas Girma Birbo, https://openreview.net/forum?id=tHNfskz2WG, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AGE : Jeu de données parallèle Amharique, Guèze et Anglais

Henok Biadglign Ademtew, Mikiyas Girma Birbo

**Affiliations**  
Henok Biadglign Ademtew  
Ethiopian AI Institute  
EthioNLP  
  
Mikiyas Girma Birbo  
Maharishi International University  
EthioNLP  


## RÉSUMÉ

Les langues africaines ne sont pas bien représentées dans le traitement automatique des langues (TAL). La raison principale est un manque de ressources pour l'entraînement des modèles. Les langues peu dotées, telles que l'amharique et le ge'ez, ne peuvent pas bénéficier des méthodes modernes de TAL en raison du manque de jeux de données de haute qualité. Cet article présente AGE, un alignement tripartite open source de jeux de données parallèles amhariques, ge'ez et anglais. De plus, nous avons introduit une nouvelle série de 1 000 phrases centrées sur le guèze, issues de domaines tels que l'actualité et les romans. Par ailleurs, nous avons développé un modèle à partir d'un modèle de langage pré-entraîné multilingue, qui obtient 12,29 et 30,66 pour l'anglais-guèze et le guèze-anglais, respectivement, et 9,39 et 12,29 pour l'amharique-guèze et le guèze-amharique, respectivement. Notre jeu de données et nos modèles sont disponibles dans le référentiel AGE Dataset.

## 1 INTRODUCTION

La langue est le fondement sur lequel repose la communication, ce qui nous permet de partager des idées et d’interagir les uns avec les autres (Adebara & Abdul-Mageed, 2022). L'une des applications du TALN est la traduction automatique (TA), qui facilite les communications homme-machine et homme-homme (Abate et al., 2019). La disponibilité des données est l’un des critères pour classer une langue en tant que langue à ressources élevées ou faibles (Ranathunga et al., 2021). Récemment, l'intérêt pour la TA à faibles ressources a augmenté à la fois au sein de la communauté de recherche en TA (Haddow et al., 2022), ainsi que dans les communautés de locuteurs natifs (Nekoto et al., 2020). Cependant, les technologies modernes du TALN ont principalement été développées dans les sociétés occidentales (Adebara & Abdul-Mageed, 2022). Les modèles de traduction automatique de pointe actuels (SOTA) ont été entraînés sur d'énormes jeux de données, incluant des phrases dans une langue source et leurs traductions correspondantes dans une langue cible, ce qui est le plus efficace de ces systèmes (Tonja et al., 2023).

À ce jour, il n'existe aucun système de TA public pour la langue ge'ez et celle-ci n'est pas représentée dans les systèmes de TA commerciaux tels que Lesan, Google Translate, Microsoft Translator et Yandex Translate. Il n'est pas non plus inclus dans les modèles multilingues pré-entraînés à grande échelle tels que NLLB (Team et al., 2022), MT5 (Xue et al., 2021), ByT5 (elalliance, 2022) et M2M-100 (Fan et al., 2020). Cela rend plus difficile pour les gens d'apprendre et d'utiliser la langue. Ainsi, en se concentrant sur le ge'ez, une langue ancienne ayant une signification culturelle et religieuse profonde en Éthiopie, aux côtés de l'amharique, la langue de travail officielle du pays, et de l'anglais, une lingua franca mondiale, ce jeu de données vise à combler le fossé entre les trésors linguistiques historiques et les avancées technologiques modernes. Grâce à ce travail, nous visons à fournir un jeu de données pour les chercheurs et les technologues visant à faire progresser les capacités de traduction automatique, les études linguistiques et les efforts de préservation culturelle. De plus, en enrichissant les ressources disponibles pour Ge'ez, nous contribuons à l'objectif plus large de faire progresser les langues à faibles ressources.

## 2 TRAVAUX CONNEXES

L'un des principaux défis dans le développement de modèles de TA pour le guèze est le manque de données publiques. Il y a eu des tentatives de compiler des corpus parallèles pour les tâches de TA du ge'ez vers l'anglais et du ge'ez vers l'amharique, mais le développement n'a pas été satisfaisant. (Mulugeta, 2015) a étudié la TA ge'ez-amharique en utilisant la SMT. Il a utilisé IRSTLM pour la modélisation du langage. La recherche a été menée sur un jeu de données comprenant 12 840 phrases parallèles amharique-ge'ez, atteignant une exactitude de traduction moyenne avec un score BLEU de 8,26 basé sur une validation croisée de 10 fois. (Abate et al., 2019) est le seul jeu de données accessible au public qui faisait partie d'un effort d'entraînement de la traduction automatique statistique (SMT) pour les langues anglais-éthiopiennes et a produit 11 663 phrases parallèles ge'ez-anglaises. Ils ont réalisé des traductions anglais-guèze et guèze-anglais avec un score BLEU de 6,67 et 18,01, respectivement. En utilisant des approches d'apprentissage profond, (Getachew & Yayeh, 2023) ont exploré la NMT bidirectionnelle du ge'ez à l'anglais. L'expérience a été menée en tirant parti de 16 569 phrases parallèles de la Sainte Bible et de la Bataille des Saints et en préparant manuellement des phrases conversationnelles quotidiennes. Les résultats indiquent que le modèle de transformeur (Vaswani et al., 2023) a obtenu des scores BLEU de 27,19 pour la traduction de l'anglais vers le ge'ez et de 29,39 pour la traduction du ge'ez vers l'anglais. Un autre travail de (Tegenaw et al., 2023) a utilisé la NMT et des transformeurs et a tenté trois expériences qui utilisaient un modèle de langage masqué pré-entraîné (MLM) utilisant un jeu de données monolingue de 33 004 phrases pour chaque langue. Les expériences impliquaient un corpus parallèle pour l'apprentissage supervisé sans modèle pré-entraîné et l'ajustement fin d'un MLM pré-entraîné avec un jeu de données bilingue. Les résultats ont été évalués en utilisant le score BLEU, atteignant 31,65 dans la deuxième et 33,02 dans la troisième expérience. Un autre travail récent de (Wassie, 2023) a amélioré la traduction par 4 BLEU en utilisant un nouveau modèle, mais a fait face à des défis avec NLLB-200 pour Ge'ez en raison de données insuffisantes. Ils ont également expérimenté l'essai du GPT-3.5, qui a abouti à un score de 9,2 BLEU, sous-performant par rapport au 15,2 de leur modèle. Ils ont également souligné les difficultés d'entraînement des modèles de MT ge'ez.

Un problème récurrent noté dans ces expériences est l'absence de partage de données avec le domaine public. Comme le montre le tableau 1, il existe un manque de données et de modèles libres, ce qui constitue un obstacle important à la représentation du ge'ez dans le TALN. Cela indique également que malgré les recherches approfondies dans diverses études, il est important d'avoir un effort unifié parmi les chercheurs pour créer et distribuer des ressources ouvertes au public. L'effort collaboratif soutiendrait une progression supplémentaire dans l'expansion des ressources pour la langue guèze.

Tableau 1 : Résumé des travaux connexes pour le ge'ez, Phrases indique le nombre de phrases utilisées au cours de l'expérience. Jeu de données et Modèle indiquent la disponibilité des jeux de données et des modèles dans des référentiels accessibles au public, et Technique indique la méthode utilisée pour construire des modèles.

p02-01.png

## 3 GE'EZ LANGUAGE

Le ge'ez (gez), également connu sous le nom d'éthiopien, est l'une des plus anciennes langues sémitiques (Tareke et al., 2002) et son alphabet est parmi les plus anciens alphabets encore en usage dans le monde d'aujourd'hui. De plus, la langue gé'ez fait partie des quatre langues (sabéenne, grecque et arabe) qui ont été et continuent d'être utilisées pour les arts d'inscription anciens. Ge'ez n'est actuellement pas une langue parlée activement ni une langue maternelle d'aucun peuple. Son utilisation est limitée à la langue liturgique des chrétiens orthodoxes éthiopiens Tewahedo, orthodoxes érythréens Tewahedo, catholiques éthiopiens et catholiques érythréens (Molla & Tabor, 2018). Il est également utilisé pendant la prière et lors des célébrations publiques de fêtes religieuses régulièrement programmées. La Bible domine la littérature et comprend les livres deutérocanoniques. Selon (Molla & Tabor, 2018), cette langue possède également de nombreux textes originaux médiévaux et modernes. La majorité des œuvres essentielles sont en conséquence la littérature de l'Église orthodoxe éthiopienne Tewahedo. Ces œuvres comprennent la liturgie orthodoxe chrétienne (livres de service, prières, hymnes), des hagiographies et une gamme de littérature patristique. Environ 200 textes ont été écrits sur les saints éthiopiens autochtones du quatorzième au dix-neuvième siècle. L'alignement religieux de la littérature gé'ez était dû au fait que l'éducation traditionnelle était l'obligation des prêtres et des moines. Plus d'informations sur l'alphabet en ge'ez peuvent être trouvées dans la section annexe.

## 4 CRÉATION DU JEU DE DONNÉES

Nous présentons notre nouveau jeu de données parallèle centré sur le guèze ; AGE — amharique, guèze, anglais pour la traduction automatique.

## 4.1 COLLECTE DES DONNÉES

La traduction automatique (MT) nécessite l'utilisation de phrases parallèles provenant des langues source et cible. Nous avons commencé par créer un nouveau jeu de données parallèles comprenant 1 000 paires de phrases. Après le nettoyage, nous avons extrait 17 585 et 18 676 paires de phrases pour l'amharique-guèze et le guèze-anglais, respectivement. La raison derrière l'incohérence des nombres est que certaines sources ont soit l'amharique-guèze, soit l'anglais-guèze. Par exemple, avec « Kufale » (Le Livre des Jubilés), notre jeu de données ne comprenait que des paires de phrases en ge'ez et en anglais. Les paires extraites ont été collectées à partir de The Open Siddur Project, YouVersion, Ethiopic Bible, et Awde Mehret.

## 4.2 PRÉTRAITEMENT DES DONNÉES

Notre jeu de données, issu de sources diverses, présentait des incohérences textuelles significatives. Nous avons trouvé des parties du jeu de données excessivement désordonnées et les avons retirées de notre collection. La Figure 1 montre le cadre général du processus de développement du jeu de données. Il avait deux tâches principales. La première tâche a été la collecte de données, qui a impliqué l'identification des sources à partir desquelles les phrases tripartites parallèles en amharique, en ge'ez et en anglais ont été collectées. La deuxième tâche consistait à traduire quelques phrases recueillies en ge'ez. Cette tâche impliquait des traducteurs et des réviseurs. Trois traducteurs et trois évaluateurs ont été désignés pour gérer un ensemble de 1 000 phrases. Nous avons créé un outil interne pour faciliter le processus de traduction et d'évaluation, ce qui a considérablement rationalisé l'ensemble du flux de travail. Nous avons effectué plusieurs actions préparatoires pour standardiser tous les tokens en amharique et en anglais recueillis auprès de sources multiples. Ces actions comprenaient le nettoyage des données (élimination des URL, des hashtags et des phrases répétées), la normalisation des caractères homophones amhariques et la conversion des caractères anglais en minuscules.

Figure 1 : Pipelines de collecte et de prétraitement des données

p03-01.png

Tableau 2 : Aperçu de la taille et des caractéristiques des jeux de données

p04-01.png

## 5 EXPÉRIENCES DE BASE

Comme le montre le tableau 1, les recherches antérieures ont principalement utilisé le SMT (Josef & Ney, 2001), et très peu de NMT utilisant des transformeurs (Vaswani et al., 2023). Pour étendre ces études, nous avons intégré une approche en nous appuyant sur le NLLB-200 (Team et al., 2022), un modèle de langage pré-entraîné.

NLLB-200 : un modèle Mixture-of-Experts (MoE) de 54 milliards de paramètres à activation parcimonieuse. Il a démontré des résultats de pointe (SOTA) sur de nombreuses paires de langues, améliorant les scores BLEU du modèle précédent de 44 %. Le modèle final distillé conserve le support complet de la traduction pour les 202 langues. Team et al. (2022)

L'accès au grand modèle NLLB-200 nécessite un minimum de quatre GPU de 32GB rien que pour l'inférence, illustrant le besoin de ressources informatiques importantes. Nous avons donc utilisé la variante de paramètres NLLB-200 600M, un modèle de transformeur dense distillé de NLLB-200 en raison de ses besoins en ressources beaucoup plus faibles, ce qui en fait une option plus pratique pour nos contraintes de calcul.

Le travail de (Adelani et al., 2022) pour s'adapter efficacement aux modèles pré-entraînés à grande échelle et obtenir des performances améliorées suggère que ces modèles ont une meilleure capacité pour des jeux de données relativement plus petits. Nous avons donc divisé notre jeu de données en TRAIN (80 %), DEV (10 %) et TEST (10 %). Nous avons affiné le modèle en utilisant l'outil transformer de HuggingFace (Wolf et al., 2020) avec un taux d'apprentissage de 5e-5, une taille de lot de 4 par appareil, une longueur source maximale et une longueur cible maximale de 128, et une taille de faisceau de 10. Toutes les expériences ont été réalisées sur Google Colab Pro. Ensuite, la qualité de la traduction est évaluée à l’aide du score BLEU (Papineni et al., 2002), une norme dans le domaine pour son objectivité et sa corrélation avec le jugement humain. Nos expériences de référence se sont concentrées sur les tâches de traduction bidirectionnelle, les traductions amharique-guèze et anglais-guèze, visant à établir une compréhension fondamentale des capacités du modèle NLLB-200 600M dans le contexte de notre jeu de données. Puisque notre objectif principal était de développer la traduction automatique pour le ge'ez, nous avons omis d'entraîner le modèle sur la traduction bidirectionnelle anglais-amharique.

Tableau 3 : Résultats de base de NLLB-200 600M

p04-02.png

## 6 RÉSULTATS ET DISCUSSION

Dans ce travail, nous avons adapté le modèle NLLB-200 600M pour évaluer ses performances dans la langue ge'ez. Nos résultats, tels que présentés dans le tableau 3, révèlent un gradient clair dans le rendement du score BLEU dans diverses paires de langues. Pour les traductions de l'amharique vers le guèze et vice versa, le modèle a obtenu des scores BLEU de 9,03 et 12,26 pour l'évaluation, avec une légère augmentation lors de la phase de prédiction à 9,39 et 12,87, respectivement. Nos scores BLEU ont montré une augmentation spectaculaire des scores pour la paire de langue Ge'ez à l'anglais. Notamment, les traductions en anglais ont démontré une performance supérieure, avec la paire Ge'ez à Anglais obtenant les scores les plus élevés de 30,35 en évaluation et 30,66 en prédiction, indiquant une capacité robuste du modèle dans cette direction linguistique.

Les scores plus élevés enregistrés dans les traductions impliquant l'anglais peuvent être dus à une combinaison de facteurs, notamment les ressources linguistiques plus riches disponibles pour l'anglais et le pré-entraînement de NLLB-200, qui inclut 21,5 milliards de phrases en anglais (Team et al., 2022). La différence de scores entre les paires de langues impliquant l'amharique et celles impliquant l'anglais souligne les défis associés à la faiblesse des ressources. Les scores BLEU inférieurs pour l'amharique à Ge'ez suggèrent des difficultés inhérentes à la capture des nuances de Ge'ez, une langue sémitique avec une morphologie complexe. (Tran et al., 2014) ont déclaré que la traduction dans les langues morphologiquement riches est un problème particulièrement difficile dans la traduction automatique en raison du haut degré d'ambiguïté flexionnelle dans la langue cible, souvent mal capturé par les modèles de traduction de mots existants. D'autre part, de meilleures performances ont été enregistrées pour la traduction du ge'ez vers l'anglais, ce qui est un signe encourageant de l'adaptabilité du modèle, surtout si l'on considère que les données en ge'ez n'étaient pas incluses dans les données de pré-entraînement de NLLB-200. Le succès du modèle dans ce domaine démontre le potentiel de tels systèmes lorsqu'ils sont ajustés de manière appropriée, même lorsqu'ils travaillent avec des langues traditionnellement mal desservies par les technologies de TALN. Enfin, nous publierons nos modèles et ensembles de données pour que le public puisse les utiliser et développer notre travail.

## 7 CONCLUSION ET TRAVAUX FUTURS

Cet article présente une tentative de préparation d'un corpus parallèle standard pour Ge'ez. Mille phrases nouvellement traduites ont été recueillies à partir de domaines non religieux, et le reste des données textuelles ont été recueillies à partir de domaines religieux sur Internet. Ensuite, les données sont davantage pré-traitées et normalisées pour préparer un jeu de données parallèles pour la tâche d'entraînement du modèle. En utilisant notre ensemble de données, nous avons affiné le modèle NLLB-200. Les résultats expérimentaux montrent que la traduction vers et depuis l'anglais a donné un score BLEU meilleur que l'anglais vers le guèze et l'amharique vers le guèze et vice versa. L'abondance des données en anglais dans le modèle pré-entraîné et la richesse morphologique des langues éthiopiennes ont un impact significatif sur les performances du modèle lors d'un entraînement bidirectionnel impliquant le guèze et l'amharique et lorsque ces langues sont des langues cibles. À notre connaissance, il s'agit du premier jeu de données tripartite amharique, guèze et anglais prêt à l'emploi. Notre initiative de rendre le jeu de données et les modèles open source ouvrira des portes à de nombreux chercheurs et développeurs. Les travaux futurs incluent l'augmentation à la fois de la quantité et de la diversité du jeu de données. Nous avons également l'intention d'intégrer les différentes sources de données Ge'ez qui sont maintenant absentes de ce jeu de données.

## Notes

1 https://lesan.ai

2 http://translate.google.com/

3 https://www.microsoft.com/en-us/translator/

4 https://translate.yandex.com

5 https://opensiddur.org/

6 https://www.bible.com/

7 https://www.ethiopicbible.com/

8 https://awdemehret.org/

## RÉFÉRENCES

Solomon Teferra Abate, Michael Melese, Martha Yifiru Tachbelie, Million Meshesha, Solomon Atinafu, Wondwossen Mulugeta, Yaregal Assabie, Hafte Abera, Biniyam Ephrem, Tewodros Gebreselassie, et al. English-ethiopian languages statistical machine translation. In Proceedings of the 2019 Workshop on Widening NLP, pp. 27–30, 2019.

Biruk Abel. Geez to amharic machine translation, 2018. URL https://etd.aau.edu.et/items/300f79a0-2ea3-4884-9e1b-70edf141c902.

Ife Adebara and Muhammad Abdul-Mageed. Towards afrocentric nlp for african languages: Where we are and where we can go, 2022.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Marine Carpuat, Marie-Catherine de Marneffe, and Ivan Vladimir Meza Ruiz (eds.), Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 3053–3070, Seattle, United States, July 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.naacl-main.223. URL https://aclanthology.org/2022.naacl-main.223.

elalliance. Byt5: Towards a token-free future with pre-trained byte-to-byte models, 2022.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. Beyond english-centric multilingual machine translation, 2020.

Sefineh Getachew and Yirga Yayeh. Gex'ez-english bi-directional neural machine translation using transformer. In 2023 International Conference on Information and Communication Technology for Development for Africa (ICT4DA), pp. 160–164, 2023. doi: 10.1109/ICT4DA59526.2023.10302254.

Barry Haddow, Rachel Bawden, Antonio Valerio Miceli Barone, Jindřich Helcl, and Alexandra Birch. Survey of low-resource machine translation, 2022.

Franz Josef and Hermann Ney. Statistical machine translation. 06 2001.

Tadesse Kassa. Morpheme-based bi-directional ge'ez -amharic machine translation, 2018. URL https://etd.aau.edu.et/items/913a60ec-95ef-4033-adb9-e89f4a1debe0.

Ertiban Demewoz Molla and Debre Tabor. An analysis of ge'ez language heritage potential: traditional church schools and the practices of ethiopian orthodox tewahido churches. 2018.

Dawit Mulugeta. Geez to amharic automatic machine translation: A statistical approach, 2015. URL https://etd.aau.edu.et/items/473d6ec9-06bb-4b66-9852-b2200e402992.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. Participatory research for low-resourced machine translation: A case study in African languages. In Trevor Cohn, Yulan He, and Yang Liu (eds.), Findings of the Association for Computational Linguistics: EMNLP 2020, pp. 2144–2160, Online, November 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.findings-emnlp.195.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. Bleu: a method for automatic evaluation of machine translation. In Pierre Isabelle, Eugene Charniak, and Dekang Lin (eds.), Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pp. 311–318, Philadelphia, Pennsylvania, USA, July 2002. Association for Computational Linguistics. doi: 10.3115/1073083.1073135. URL https://aclanthology.org/P02-1040.

Surangika Ranathunga, En-Shiun Annie Lee, Marjana Prifti Skenduli, Ravi Shekhar, Mehreen Alam, and Rishemjit Kaur. Neural machine translation for low-resource languages: A survey. ACM Computing Surveys, 2021.

Gebru Tareke, Bahru Zewde, and David Pool. A history of modern ethiopia 1855-1991. The International Journal of African Historical Studies, 35:587, 01 2002. doi: 10.2307/3097685.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. No language left behind: Scaling human-centered machine translation, 2022.

Ermias Tegenaw, Kris Calpotura, and Ashebir Dereje. Ge'ez to amharic translation with neural network-based technique, 2023. URL https://repository.ju.edu.et//handle/123456789/8128.

Atnafu Lambebo Tonja, Tadesse Destaw Belay, Olga Kolesnikova, Seid Muhie Yimam, Abinew Ali Ayele, Grigori Sidorov, and Alexander Gelbukh. Amhen: Amharic-english large parallel corpus for machine translation, 2023.

Ke M. Tran, Arianna Bisazza, and Christof Monz. Word translation prediction for morphologically rich languages with bilingual neural networks. In Conference on Empirical Methods in Natural Language Processing, 2014. URL https://api.semanticscholar.org/CorpusID:6992433.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. Attention is all you need, 2023.

Aman Kassahun Wassie. Machine translation for ge'ez language, 2023.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Rémi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander M. Rush. Huggingface's transformers: State-of-the-art natural language processing, 2020.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. mt5: A massively multilingual pre-trained text-to-text transformer, 2021.

## A ANNEXE

## A.1 GRAPHIQUE DES PERTES

Courbes de perte d'entraînement pour le modèle NLLB200 600M entre l'amharique, le guèze et l'anglais, montrant la progression de l'apprentissage du modèle sur 10 000 étapes. À la fin des 10 000 étapes, la perte d'entraînement pour tous les modèles semble converger, ce qui signifie qu'ils peuvent approcher leur performance optimale.

Figure 2 : Graphique des pertes NLLB-200

p08-01.png

## A.2 INTERFACE WEB DE L'OUTIL INTERNE

Capture d'écran d'une interface de révision de traduction multilingue montrant des paires de phrases en amharique, en geez et en anglais, ainsi que des options d'interaction utilisateur pour approuver ou commenter les traductions à des fins d'assurance qualité et de conservation des données.

Figure 3 : Interface des réviseurs de notre système interne.

p08-02.png

Figure 4 : Interface de notre système interne recevant toutes les données.

p09-01.png
