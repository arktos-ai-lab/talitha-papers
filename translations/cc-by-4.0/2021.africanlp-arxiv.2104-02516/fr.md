> Machine translation (fr) of "AI4D -- African Language Program" by Kathleen Siminyu, Godson Kalipe, Davor Orlic, Jade Abbott, Vukosi Marivate, Sackey Freshia, Prateek Sibal, Bhanu Neupane, David I. Adelani, Amelia Taylor, Jamiil Toure Ali, Kevin Degila, Momboladji Balogoun, Thierno Ibrahima Diop, Davis David, Chayma Fourati, Hatem Haddad, Malek Naski, https://arxiv.org/abs/2104.02516, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AI4D - Programme de langues africaines

Kathleen Siminyu, Godson Kalipe, Davor Orlic, Jade Abbott, Vukosi Marivate, Sackey Freshia, Prateek Sibal, Bhanu Neupane, David I. Adelani, Amelia Taylor, Jamiil Toure Ali, Kevin Degila, Momboladji Balogoun, Thierno Ibrahima Diop, Davis David, Chayma Fourati, Hatem Haddad, Malek Naski

**Affiliations**  
Kathleen Siminyu1, Godson Kalipe2, Davor Orlic3, Jade Abbott4, Vukosi Marivate5,  
Sackey Freshia6, Prateek Sibal7, Bhanu Neupane7, David I. Adelani8, Amelia Taylor9,  
Jamiil Toure ALI2, Kevin Degila2, Momboladji Balogoun2, Thierno Ibrahima DIOP10,  
Davis David11, Chayma Fourati12, Hatem Haddad12, Malek Naski12  
1AI4D Africa, 2Takwimu Lab, 3Knowledge for All Foundation, 4Retro Rabbit,  
5University of Pretoria, 6Jomo Kenyatta University of Agriculture and Technology,  
7UNESCO, 8Saarland University, 9The University of Malawi,  
10Baamtu Datamation, 11TAVODET Youth Development, 12iCompass,

## Résumé

Les progrès des technologies de la parole et du langage permettent des outils tels que la recherche vocale, la synthèse vocale, la reconnaissance vocale et la traduction automatique. Ceux-ci ne sont cependant disponibles que pour les langues bien dotées en ressources comme l'anglais, le français ou le chinois. Sans ressources numériques de base pour les langues africaines, considérées comme faibles en ressources dans le contexte numérique, ces outils avancés restent hors de portée. Ce travail détaille l'AI4D - African Language Program, un projet en 3 parties qui 1) a encouragé le crowd-sourcing, la collecte et la conservation d'ensembles de données linguistiques à travers un défi quantitatif et qualitatif en ligne, 2) a soutenu des chercheurs pendant une période de 3-4 mois pour créer des ensembles de données annotés pour des tâches de TALN, et 3) a accueilli des défis compétitifs d'apprentissage automatique sur la base de ces ensembles de données. Les principaux résultats de ce travail jusqu'à présent incluent 1) la création de 9+ jeux de données open source de langues africaines annotés pour diverses tâches d'ML, et 2) la création de modèles de référence pour ces jeux de données grâce à l'organisation de défis compétitifs d'apprentissage automatique.

## 1 Motivation

Les langues, avec leurs implications complexes pour l'identité, la diversité culturelle, la spiritualité, la communication, l'intégration sociale, l'éducation et le développement, sont d'une importance cruciale pour les personnes, la prospérité et la planète. Les personnes n'intègrent pas seulement dans les langues leur histoire, leurs traditions, leur mémoire, leurs connaissances traditionnelles, leurs modes de pensée, de signification et d'expression uniques, mais plus important encore, elles construisent également leur avenir à travers elles.

Dans ce contexte, les Technologies du Langage (TL) contribuent grandement à la promotion de la diversité linguistique et du multilinguisme. Ces technologies se déplacent en dehors des laboratoires de recherche vers de nombreuses applications dans de nombreux domaines différents. La Conférence internationale de l'UNESCO sur les technologies langagières pour tous (LT4All): Favoriser la diversité linguistique et le multilinguisme dans le monde, organisée en décembre 2019, a souligné que les vérificateurs d'orthographe et de grammaire, la reconnaissance de la parole et des locuteurs, la traduction automatique pour le texte et l'audio, la synthèse vocale et le dialogue parlé entre autres étaient des domaines importants pour favoriser la diversité linguistique et le multilinguisme. En outre, la Déclaration de Los Pinos sur la Décennie des langues autochtones (2022 – 2032) 2 appelle à la conception et à l'accès à des technologies linguistiques durables, accessibles, praticables et abordables et place les peuples autochtones au centre de ses recommandations sous le slogan « Rien pour nous sans nous ».

## 1.1 L'écart technologique croissant

Outre les applications en traduction automatique qui ont révolutionné la communication entre les gens du monde entier, le TALN a entraîné des changements significatifs dont les locuteurs de langues africaines sont souvent laissés pour compte, car leurs langues ne sont pas encore prises en compte dans la recherche sur le TALN. Certains d'entre eux incluent l'utilisation de chatbots pour un meilleur service client et une meilleure expérience utilisateur, ainsi que d'autres outils tels que des solutions d'analyse des sentiments qui aident les entreprises à mieux comprendre leur marché et à traiter efficacement d'énormes quantités de commentaires sur leurs services.

Le manque de jeux de données pour les langues africaines décourage de nombreux praticiens du TAL de commencer à partir de zéro et cette tâche devra être entreprise par les chercheurs africains en raison du faible intérêt économique que nos langues représentent pour les grandes entreprises qui impulsent les changements en TAL. En fait, Quartz Africa explique que ces géants sont directement concernés par le retour sur investissement tout en investissant dans de nouvelles langues. Il est apparu que les 100 premières langues en NLP couvrent 96 pour cent du PIB du monde bien qu'elles équivalent à moins de 60 pour cent de la population. Sans action, le fossé numérique entre l’Afrique et le reste du monde ne cessera de se creuser en ce qui concerne les solutions NLP qui sont à l’origine de changements dans les domaines de la santé, de la finance ou de l’éducation.

## 1.2 Solutions de TAL dans les langues africaines comme moteur de changement socio-économique

Le rapport de l'UNESCO intitulé «Steering AI and Advanced ICTs for Knowledge Societies» note que l'accès aux données est un déterminant important pour le développement de l'IA. Par exemple, l'accès aux données est essentiel pour l'entraînement des algorithmes et pour leur utilité dans des applications à grande échelle. Il note que « en l'absence d'accès aux données, les nouvelles entreprises se heurtent à des obstacles potentiels à l'entrée pour défier les acteurs établis sur le marché ». De plus, même les institutions académiques font face à des barrières pour accéder aux données, ce qui devient un obstacle à la recherche et à l'innovation (Hu et al., 2019).

En réponse à l'enquête sur les besoins en intelligence artificielle de l'UNESCO et de l'AI4D en Afrique (Figure 1), neuf des trente pays d'Afrique ont souligné la disponibilité de jeux de données pour entraîner des systèmes d'IA mais un manque de ressources humaines pour développer des jeux de données. 16 autres ne disposent pas de jeux de données pour entraîner des systèmes d'IA ni des capacités pour développer de nouveaux jeux de données.

Des initiatives ont été lancées sur le continent pour expérimenter l'utilisation des langues indigènes comme moyen d'éducation ces dernières années. Des études menées par l'Institut de l'UNESCO pour l'apprentissage tout au long de la vie ont montré que l'éducation multilingue dans les pays africains donne en réalité de meilleurs résultats que son alternative monolingue et est plus bénéfique pour le développement socioéconomique (Ouane et Glanz, 2010). Mais, de nouveaux outils technologiques sont nécessaires pour soutenir des initiatives comme celle-ci. Dans un sens plus large, de nombreuses initiatives visant à revitaliser les langues africaines ont souffert d'un manque de financement, de documentation et d'approches innovantes, même lorsque les politiques nationales sont favorables à leur utilisation (Sands et Sands, 2018). Les solutions technologiques basées sur le TALN ont la capacité de réduire les coûts des programmes de revitalisation linguistique en les aidant à atteindre des objectifs plus ambitieux, plus rapidement et avec moins de ressources humaines.

En général, le TALN en Afrique a un énorme potentiel, car les progrès du TALN pour les langues africaines constitueront une victoire non seulement pour les locuteurs de ces langues, mais aussi pour les entreprises offrant des services sur le continent. Les gouvernements sont un autre grand bénéficiaire potentiel des percées dans le domaine, car ils pourraient les exploiter pour rapprocher les informations et les solutions modernes à l'échelle nationale des habitants du continent qui ont peu ou pas de maîtrise des langues étrangères.

## 2 Revue de la littérature

Peu d'entreprises dans le domaine de l'Intelligence Artificielle ont travaillé à faciliter la collecte de données et à faciliter les efforts de recherche en Traitement Automatique des Langues sur le continent africain.

Masakhane (Orife et al., 2020b) est l'un des efforts récents les plus marquants en matière de recherche en traduction automatique en Afrique et offre une plus grande visibilité de la communauté sur les plateformes mondiales. Ils offrent publiquement des outils pratiques faciles à saisir pour intégrer les nouveaux venus dans le domaine et leur permettre d’entraîner des modèles de référence pour un large éventail de langues africaines à l’aide de l’ensemble de données JW300 (Agic et Vulic, 2020). Ils ont aidé à construire des modèles de base pour plus de 35 langues africaines à ce jour. Malgré le travail considérable que Masakhane a accompli, il reste encore besoin de données plus diverses, car les données JW300 sont fortement biaisées par le contenu religieux. C'est l'une des motivations du programme de langue africaine. Une autre préoccupation est le manque de documentation écrite pour les langues africaines les plus largement parlées. Des initiatives telles que le projet BULB (Adda et al., 2016) visent à faciliter la collecte directe de données audio pour les langues africaines et leur annotation au niveau du phonème et des mots.

Des efforts bien antérieurs comprenaient le numéro spécial du Language Resources and Evaluations Journal sur les technologies du langage pour les langues africaines (De Pauw et al., 2011), qui présentait un échantillon représentatif de l'état de l'art dans le domaine ainsi qu'un aperçu des travaux de recherche les plus marquants en technologies du langage pour les langues africaines. En 2016, Interspeech a organisé une session spéciale intitulée « Langues d'Afrique subsaharienne : des fondamentaux de la parole aux applications » en reconnaissance du fait que les langues d'Afrique subsaharienne tendent à rester sous-dotées, sous-documentées et souvent aussi non écrites.

p03-01.png

Figure 1 : Réponses des États membres africains concernant leurs capacités de développement de données. Celles-ci ont été recueillies dans le cadre d'une enquête d'évaluation des besoins en IA facilitée par l'UNESCO et AI4D

## 3 Description du programme

AI4D - Intelligence Artificielle pour le Développement, est une initiative visant à améliorer la qualité de vie de tous en Afrique et au-delà en s'associant aux communautés scientifiques et politiques africaines pour tirer parti de l'IA grâce à la recherche de haute qualité, à l'innovation responsable et au renforcement des talents. Le programme AI4D - African Language Program a été conçu dans le cadre d'une feuille de route pour œuvrer à une meilleure intégration des langues africaines sur les plateformes numériques, afin d'aider à abaisser la barrière d'entrée pour la participation africaine à l'économie numérique. Il a été organisé en 3 phases clés;

## 3.1 Défis liés aux ensembles de données linguistiques

Les défis du jeu de données linguistiques AI4D ont été conçus pour se concentrer sur la collecte de données, en réponse aux défis de la faible disponibilité des données d'entrée pour les langues africaines et la mauvaise découvrabilité des ressources qui existent, entravant ainsi la capacité des chercheurs à effectuer des traductions automatiques (Martinus et al., 2020), et d'autres tâches de TALN. Nous avons formé un jury et effectué des évaluations qualitatives et quantitatives, basées sur les fiches de données (Gebru et coll., 2018) soumises avec chaque ensemble de données et les ensembles de données eux-mêmes, afin d’identifier les soumissions exceptionnelles. Les deux tours de ce défi ont donné lieu à 52 soumissions de jeux de données à travers 15 langues africaines, dont 13 ont remporté des prix.

Parmi les principales observations identifiées lors de cette phase du projet, on peut citer (Siminyu et al., 2020) :

Des équipes composées d'individus issus de disciplines multidisciplinaires pertinentes, y compris des informaticiens, des traducteurs professionnels et des linguistes, ont pu créer et annoter des jeux de données qui capturent les nuances lexicales et sémantiques fondamentales des langues.

Le cadrage du défi permettait à n’importe qui de participer. Bien qu’il s’agisse d’un exercice utile pour évaluer l’intérêt suscité par un tel défi, les soumissions de grande qualité provenaient d’équipes qui avaient été exposées à des travaux de recherche sur le TALN.

Depuis que le défi était évalué mensuellement, nous recevions souvent des soumissions disparates de la part des mêmes équipes. Au lieu de cela, un grand ensemble de données construit sur quelques mois aurait été le résultat idéal.

Ces observations ont motivé la conception d'une phase ultérieure du projet, le Fellowship.

## 3.2 Bourses pour ensembles de données linguistiques

Parmi les meilleures équipes qui ont participé aux défis, nous avons invité neuf à participer à une phase ultérieure du programme, un programme de bourses de 3 à 4 mois. Cela a permis aux équipes d’obtenir des subventions de recherche pour investir dans des ressources, a donné suffisamment de temps pour des consultations collaboratives afin de déterminer la taille des ensembles de données attendus, les tâches de TALN en aval pour lesquelles ils seraient annotés, ainsi que les exigences en matière de mentorat et de conseils.

Les ensembles de données développés grâce à ce processus couvrent une variété de langues et de tâches de TALN; ensembles de données de traduction automatique (Ewe, Fonge, Yorùbá, Luganda, Twi et les 11 langues officielles de l'Afrique du Sud), un ensemble de données de synthèse vocale (Wolof), un ensemble de données d'analyse des sentiments (Arabizi tunisien), un ensemble de données de repérage de mots clés (Luganda) et des ensembles de données de classification de documents (Chichewa et Kiswahili).

La bourse a également présenté une plate-forme pour aborder certaines opportunités identifiées pour soutenir les travaux futurs dans la création d’ensembles de données linguistiques africaines et à faibles ressources, y compris la recherche et l’analyse des implications juridiques de l’obtention de données textuelles, visuelles et audio à partir d’une variété de sources en ligne, et l’élaboration de lignes directrices sur les droits d’auteur, la propriété intellectuelle et la protection des données pour les chercheurs en TALN.

Ces lignes directrices seront publiées en plus des documents de recherche des boursiers individuels sur leurs travaux particuliers de développement d'ensembles de données.

## 3.2.1 Sources de données

Les équipes ont utilisé différentes méthodes pour collecter les données. Certains des principaux étaient :

## Collecte de données à partir de sources en ligne

Bien qu'il soit une tendance générale que les langues africaines soient de moins en moins écrites, il existe encore des contenus médiatiques en ligne dans les langues locales. Certaines puissances médiatiques internationales telles que la BBC et Voice Of America ont des versions de leurs sites destinées à un public africain avec le contenu exclusivement en langues africaines. En outre, les médias sociaux restent un lieu où la collecte de données peut être exploitée à condition que des mesures appropriées (automatiques ou manuelles) pour vérifier l'exactitude puissent être mises en place. D'autres sources en ligne intéressantes qui ont été exploitées incluent les transcriptions de conférences TED/films, les transcriptions radio et les textes de localisation de logiciels (Adelani et al., 2021).

## Traducteurs

La manière la plus courante de générer des données lors de la première phase du programme a été d'utiliser l'aide de traducteurs locaux ayant une vaste expérience de la traduction de documents couvrant une large gamme de thèmes et de sujets. Cette approche a surtout été suivie par les équipes créant des ensembles de données pour la traduction automatique neuronale. Les données ont d’abord été générées (phrases créées à partir de zéro sur des thèmes donnés) ou collectées auprès des médias en ligne et des blogs, puis partagées avec les traducteurs pour traduction.

## Enregistrements audio

Les équipes qui ont créé des jeux de données text-to-speech ont recruté des acteurs pour enregistrer des phrases à partir des jeux de données textuels nettoyés à l’aide de Common Voice.

## 3.2.2 Difficultés liées à la collecte des données

Il y a des défis qui sont spécifiques à la construction d'ensembles de données pour les langues à faibles ressources et qui doivent être attendus lors de la tentative de construire des ensembles de données de référence. Certains de ceux que les boursiers ont rencontrés avaient à voir avec :

## Le manque de standard dans les scripts écrits des langues

Pour beaucoup de langues africaines, il n'y a pas de règles grammaticales ou orthographiques normalisées. Pire, ces langues étant de moins en moins écrites (Sands, 2017), de nouvelles orthographes ont été données aux mots en fonction du pays ou du besoin du moment. Le défi ici est que de nombreuses ressources sont rencontrées, chacune ayant des orthographes différentes pour les mêmes mots et des traductions différentes pour les mêmes types de phrases. Pour y remédier, les chercheurs ont contacté et travaillé en collaboration avec les départements de langues des universités nationales et des organisations nationales telles que l'Académie Ewe au Togo afin de rendre les corpus uniformes.

## La rareté des ressources existantes

C’est l’essence même de la classification de ces langues comme langues à faibles ressources. Bien qu'il y ait beaucoup de travail effectué notamment par les traducteurs, il n'est pas sauvegardé et il n'y a pas d'historique du travail qui peut être consulté, ce qui rend des années de travail volatiles.

## Questions de propriété intellectuelle

Au-delà des aspects juridiques et commerciaux de la propriété intellectuelle tels qu'ils peuvent exister en relation avec tout type de travail, ce qui peut rendre les choses particulièrement difficiles dans un contexte africain est le fait que la plupart des auteurs ou organisations qui publient du contenu dans les langues africaines ont peu, voire aucune présence en ligne permettant de les contacter et de leur demander l'autorisation d'utiliser leur travail. Dans les cas où des informations de contact adéquates étaient disponibles, il était difficile d'obtenir l'autorisation nécessaire. Nous devions donc soit renoncer à utiliser ces sources de données au pire, soit encourir des retards dans le travail en raison des formalités nécessaires pour accéder aux données.

p05-01.png

Tableau 1 : Liste des défis et des métriques de participation pour lesquels certaines données sont déjà disponibles. Les cellules grises indiquent que les métriques listées sont finales car le défi est terminé.

## La rareté des professionnels linguistiques experts

Comme la plupart des langues africaines sont de moins en moins écrites (Sands, 2017), il y a une perte générale d'intérêt académique de la part des étudiants en langues. Cela rend particulièrement difficile de rencontrer des linguistes, des traducteurs, des enseignants de langues ou d'autres professionnels de la langue qui sont à jour avec les derniers développements de la langue. De nombreuses tentatives peuvent être nécessaires afin de trouver des professionnels de la langue appropriés avec lesquels travailler. Nous avons également remarqué que c’est une bonne pratique de travailler avec plusieurs professionnels afin de valider leur travail avant de l’accepter.

## La réticence des détenteurs de données à y renoncer

Les données sont le nouvel or et même pour ceux qui ne l’avaient peut-être pas compris auparavant, l’intérêt soudain manifesté pour la collecte de données peut susciter des soupçons car les concepts de recherche ouverte ne sont pas toujours clairs pour certains de ces détenteurs de données qui ne sont pas familiers avec le monde académique.

## Manque d’engagement de la part des partenaires

Un défi majeur concernant la construction de jeux de données Text-To-Speech (TTS) consistait en la difficulté de trouver des acteurs engagés pour enregistrer les éléments des jeux de données textuels. La nature de la TTS exige que le même acteur fasse tous les enregistrements. Par conséquent, parfois, les enregistrements devaient être recommencés en raison de l'indisponibilité des acteurs initiaux qui avaient commencé. Les retours ont indiqué que cela avait beaucoup à voir avec notre incapacité à fournir des taux de rémunération satisfaisants pour la quantité de travail nécessaire pour générer des jeux de données suffisamment grands.

## 3.2.3 Qualité des données

En ce qui concerne la qualité des données, faire des efforts supplémentaires pour garantir que les diacritiques étaient correctement écrits a été un défi majeur, car cela nécessitait une expertise spécialisée, était chronophage et a donc exigé que plus de fonds soient alloués à la rémunération de ceux qui travaillaient avec nous ou au développement de modèles d'application automatique de diacritiques (Orife, 2018) (Orife et al., 2020a). En outre, la plupart des langues africaines sont désormais couramment parlées avec l'intervention de nombreux mots empruntés aux langues officielles respectives des pays (français, anglais). Le nettoyage était donc nécessaire pour garder le texte aussi pur que possible. Cela a été fait en utilisant des détecteurs de langue et des expressions régulières avant de finaliser avec un nettoyage manuel.

Une autre vérification de qualité majeure concernait l'équilibre des données. Certains jeux de données contenaient une énorme quantité de données d'un type ou d'une source particulière, les rendant déséquilibrés et susceptibles d'introduire des biais dans les modèles construits à partir de ceux-ci. Il s’agit d’une considération qui n’est pas spécifique aux ensembles de données en langue africaine et que différents boursiers ont essayé de garder à l’esprit tout en choisissant leurs sources de données afin de maintenir un bon équilibre dans chaque ensemble de données.

De plus, afin d'assurer des catégories de classification appropriées, les professionnels de la langue ont été impliqués même dans l'annotation des données pour les ensembles de données de classification. Cela concernait les cas où seules les traductions des titres d'articles de presse étaient disponibles, mais ne fournissaient pas suffisamment d'informations pour associer avec précision une catégorie au texte.

## 3.3 Compétitions d'apprentissage automatique

Cette phase finale a impliqué la conception et la division des jeux de données en ensembles d'entraînement, de développement et de test ; la préparation de feuilles de données pour documenter la motivation, la composition, le processus de collecte et les utilisations recommandées des jeux de données et l'organisation de compétitions de ML sur Zindi, une plateforme de compétition en science des données africaine, afin d'engager la communauté plus large du TAL.

Six compétitions et un hackathon ont été organisés sur Zindi comme suit :

AI4D iCompass Analyse du sentiment sur les réseaux sociaux pour Tunisian Arabizi

Défi de traduction automatique Yorùbá AI4D

AI4D Takwimu Lab - Défi de Traduction Automatique : Français vers Fongbe et Ewe

Défi de classification de nouvelles en Chichewa AI4D

AI4D Baamtu Datamation - Reconnaissance automatique de la parole en WOLOF

Défi de classification AI4D Swahili News

GIZ NLP Agricultural Keyword Spotter pour Luganda

D’autres défis sont à venir à mesure que la préparation des données sera achevée. L'objectif de ces compétitions est de :

Générer des modèles de référence qui peuvent être construits par d'autres chercheurs et qui peuvent aider les professionnels des langues locales dans leurs tâches.

Aider à créer des outils qui peuvent être utilisés dans les compagnies d'assurance, les banques ou l'exploration des médias sociaux pour mieux comprendre les sentiments des utilisateurs.

Aider à la création de matériel pour l'éducation en langues africaines, rapprocher les services tels que les services bancaires ou de santé des locuteurs des langues locales, parmi de nombreux autres cas d'utilisation possibles.

## 4 Portée future du projet

## 4.1 Réalisations du programme

Le programme a réussi à créer un mouvement de base de chercheurs et de professionnels interdisciplinaires à travers l'Afrique pour collaborer à relever le défi du manque d'accès aux données dans les langues africaines qui peut inhiber la participation des personnes parlant ces langues à l'économie numérique. Le programme a été mis en avant lors du lancement de l'Alliance Open for Good, une initiative visant à soutenir le développement de données d'entraînement localisées pour l'innovation pilotée par l'IA. L'Alliance a été lancée en novembre 2020 par le Centre de recherches pour le développement international, FAIR Forward / GIZ, Mozilla Foundation, Radiant Earth Foundation, <A+>Alliance for Inclusive Algorithms, African Institute for Mathematical Sciences, Kwame Nkrumah University of Science and Technology, Makerere University et l'UNESCO avec trois objectifs :

Rendre les jeux de données d'entraînement ouvertement disponibles, aider à la découverte des jeux de données d'entraînement ouverts existants et soutenir leur maintenance.

Faciliter la coordination et l’échange de bonnes pratiques et d’idées grâce à des discussions avec les membres de la communauté autour de la collecte d’ensembles de données et des applications de l’IA, en soutenant l’élaboration de normes si nécessaire, et en partageant des exemples réussis.

Augmenter la sensibilisation du public aux avantages des données d'entraînement ouvertes, non biaisées et localisées.

Ce programme sera également utilisé comme cas modèle pour éclairer l'élaboration de politiques fondées sur des données probantes concernant l'intelligence artificielle et sera inclus dans l'Essentiel des décideurs de l'UNESCO en matière d'IA pour informer les décideurs. Les jeux de données générés ont été hébergés sur Zenodo dans une communauté créée pour le Traitement Automatique du Langage Naturel (TALN) en Afrique, où nous espérons encourager d'autres passionnés à les utiliser pour la Traduction Automatique, la Classification de Texte, la Reconnaissance d'Entités Nommées, la détection de termes surchargés ou de mots empruntés de l'anglais, ainsi que l'analyse comparative de vocabulaire.

Cette bourse a été l'occasion pour les boursiers de construire des réseaux de professionnels de la langue et d'institutions avec lesquels la collaboration se poursuivra afin de produire de meilleurs ensembles de données en termes de taille, de qualité, d'annotations, de propreté et de diversité, entre autres critères. Plus de financement serait nécessaire pour faire progresser le travail, car l'expertise professionnelle dans les langues africaines devient une compétence rare. En outre, en raison de la nature chronophage de tâches telles que la traduction, qui peuvent devenir encore plus complexes lorsqu'il s'agit de langues utilisant des signes diacritiques, une grammaire floue et des normes orthographiques, travailler avec les langues africaines coûte cher.

## 4.2 Défis futurs

Un défi majeur à venir sera la création de jeux de données et de solutions qui capturent la nature intrinsèquement multilingue de la communication africaine moderne et le fait que le code-switching est très courant dans la communication quotidienne. Une NLP efficace pour les langues africaines pourrait ressembler à des outils de traitement de langues mixtes qui peuvent suivre la démocratisation de l'anglais et du swahili se rejoignant dans le Sheng du Kenya, le mélange du français avec l'arabe ou le berbère en Algérie, ou même la romanisation de l'amharique.

Un autre défi demeure la façon dont l'élan généré par le(s) projet(s) peut être mis à profit pour intensifier le travail, les réseaux et l'impact du programme. Les voies possibles pour atteindre l'échelle nécessitent d'organiser le réseau autour de cadres qui peuvent guider la communauté dans le développement et le maintien de data commons.

## 4.2.1 Cadres de données communes

À cet égard, un cadre de données communes serait un modèle pertinent autour duquel organiser les travaux futurs. Divers cadres ont été proposés, tels que le cadre Data Commons Version 1.0 proposé par le Berkman Klein Centre, qui vise à construire une IA au service du bien.

Élargir l'accès aux données est crucial pour le développement de l'apprentissage automatique et de l'IA. Pourtant, même si les communs de données se développent, d'autres préoccupations liées à la représentativité des données, à la discrimination et à l'ouverture doivent être abordées.

## 4.2.2 Cadre pour le développement participatif des ensembles de données linguistiques

Afin de réussir à s'étendre, le programme doit élargir sa portée parmi les différents acteurs engagés dans le développement linguistique pour exploiter les connaissances et les ressources interdisciplinaires. En tant qu’outil de développement participatif de la technologie du langage, la communauté de recherche Masakhane de (Nekoto et al., 2020) détaille un cadre qu’elle a développé avec des points d’entrée pour les créateurs de contenu, les traducteurs, les conservateurs, les technologues en langues et les évaluateurs pour travailler ensemble à relever certains des défis du développement du langage. Un tel cadre permettrait au programme de se concentrer sur les efforts visant à élargir la portée de ses recherches en termes de qualité, de quantité et d'impact, ainsi qu'à impliquer d'autres parties prenantes dans l'écosystème linguistique dans les étapes de développement des outils linguistiques de l'IA.

## 4.2.3 Besoins à court terme du programme

Les exigences à court terme pour une période de 1 à 2 ans comprennent :

Soutien financier pour maintenir les bourses et élargir le travail sur les ensembles de données afin de permettre le développement de produits minimaux viables basés sur ces ensembles de données

Financement pour développer l'infrastructure technique d'hébergement des données communes, y compris pour garantir que les données sont Trouvables, Accessibles, Interopérables et Réutilisables conformément aux principes FAIR

Recherche sur les questions juridiques et politiques concernant la protection des données, le partage et le transfert de données dans différentes juridictions afin de renforcer le travail collaboratif dans le cadre du programme

Élargir le réseau des parties prenantes impliquées dans le projet pour faciliter une plus grande coopération multipartite

Encadrement et implication des jeunes chercheurs à travers des hackathons, ateliers, formations et conférences à l'échelle du continent

Plaidoyer auprès des gouvernements et des décideurs politiques pour obtenir leur soutien au programme aux niveaux national, régional et mondial.

## Remerciements

Ce travail a été sponsorisé grâce à un partenariat entre plusieurs organisations, listées ci-dessous par ordre alphabétique ;

L’Initiative AI4D Afrique

Centre de la propriété intellectuelle et des technologies de l'information (CIPIT), Université Strathmore

Groupe de recherche sur la science des données pour l'impact social, Université de Pretoria

Deutsche Gesellschaft für Internationale Zusammenarbeit(GIZ)

Centre de recherches pour le développement international (CRDI)

La Fondation Knowledge 4 All (K4All)

Masakhane

L’Agence suédoise de coopération internationale au développement (Sida)

Organisation des Nations Unies pour l'éducation, la science et la culture (UNESCO)

Zindi Africa

## Notes

1 Conférence internationale Technologies linguistiques pour tous (LT4All) https://en.unesco.org/LT4All

2 La prochaine Décennie des langues autochtones (2022 – 2032) mettra l'accent sur les droits humains des utilisateurs de langues autochtones

3 La couverture linguistique du PIB a été calculée en multipliant le nombre de locuteurs d’une langue par le PIB par habitant

4 langues africaines sont laissées de côté en ce qui concerne l'innovation en matière de reconnaissance vocale

6 Botswana, Cabo Verde, Cameroun, Côte d'Ivoire, Guinée équatoriale, Madagascar, Sénégal, Seychelles, Togo

7 Bénin, Tchad, Comores, République démocratique du Congo, Eswatini, Gambie, Guinée, Lesotho, Malawi, Nigeria, Sao Tomé-et-Principe, Sierra Leone, Somalie, Ouganda, Zambie, Zimbabwe

8 Interspeech 2016 Session spéciale https://www.aflat.org/content/cfp-interspeech-2016-special-session-sub-saharan-african-languages-speech-fundamentals-appli

9 Défi AI4D sur les Langues Africaines https://zindi.africa/competitions/ai4d-african-language-dataset-challenge

10 Briser la barrière linguistique pour une Afrique multilingue https://www.k4all.org/project/language-dataset-fellowship/

11 Le consentement pour utiliser les articles concernés a toujours été recherché et obtenu avant de procéder à la collecte des données

12 Common Voice https://commonvoice.mozilla.org/

13 Analyse du sentiment des médias sociaux pour Tunisian Arabizi https://zindi.africa/competitions/ai4d-icompass-social-media-sentiment-analysis-for-tunisian-arabizi

14 Défi de Traduction Automatique Yorùbá

15 Traduction automatique du français au Fongbe et à l'Ewe https://zindi.africa/competitions/ai4d-takwimu-lab-machine-translation-challenge

16 Classification de nouvelles en Chichewa https://zindi.africa/competitions/ai4d-malawi-news-classification-challenge

17 Reconnaissance automatique de la parole en WOLOF https://zindi.africa/competitions/ai4d-baamtu-datamation-automatic-speech-recognition-in-wolof

18 Défi de classification des nouvelles en swahili https://zindi.africa/hackathons/ai4d-swahili-news-classification-challenge

19 Agricultural Keyword Spotter pour Luganda https://zindi.africa/competitions/giz-nlp-agricultural-keyword-spotter

20 L’UNESCO organise un atelier sur le renforcement du multilinguisme à travers des ensembles de données en langues à faibles ressources à l’IGF 2020 https://en.unesco.org/news/unesco-organises-workshop-strengthening-multilingualism-through-datasets-low-resourced

21 Traitement du langage naturel africain (AfricaNLP) https://zenodo.org/communities/africanlp

22 Les langues africaines sont à la traîne en matière d'innovation en matière de reconnaissance vocale https://qz.com/africa/1475763/african-languages-are-lagging-behind-when-it-comes-to-voice-recognition-innovations/

23 Data Commons Version 1.0 : un cadre pour construire en direction de l'IA pour le bien https://medium.com/berkman-klein-center/data-commons-version-1-0- a-framework-to-build-toward-ai-for-good-73414d7e72be

24 Principes FAIR https://www.go-fair.org/fair-principles/

## Références

Gilles Adda, Sebastian Stüker, Martine Adda-Decker, Odette Ambouroue, Laurent Besacier, David Blachon, Hélene Bonneau-Maynard, Pierre Godard, Fatima Hamlaoui, Dmitry Idiatov, et al. 2016. Breaking the unwritten language barrier: The bulb project. Procedia Computer Science, 81:8–14.

David I. Adelani, Dana Ruiter, Jesujoba O. Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Awokoya, and Cristina España-Bonet. 2021. MENYO-20k: A Multi-domain English-Yorùbá Corpus for Machine Translation and Domain Adaptation.

Željko Agic and Ivan Vulic. 2020. Jw300: A wide-coverage parallel corpus for low-resource languages.

Guy De Pauw, Gilles-Maurice De Schryver, Laurette Pretorius, and Lori Levin. 2011. Introduction to the special issue on african language technology. Language Resources and Evaluation, 45(3):263–269.

Timnit Gebru, Jamie Morgenstern, Briana Vecchione, Jennifer Wortman Vaughan, Hanna Wallach, Hal Daumé III, and Kate Crawford. 2018. Datasheets for datasets. arXiv preprint arXiv:1803.09010.

Xianhong Hu, Bhanu Neupane, Lucia Flores Echaiz, Prateek Sibal, and Macarena Rivera Lam. 2019. Steering AI and advanced ICTs for knowledge societies: a Rights, Openness, Access, and Multistakeholder Perspective. UNESCO Publishing.

Laura Martinus, Jason Webster, Joanne Moonsamy, Moses Shaba Jnr, Ridha Moosa, and Robert Fairon. 2020. Neural machine translation for south africa's official languages. arXiv preprint arXiv:2005.06609.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, et al. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: Findings, pages 2144–2160.

Iroro Orife, David I. Adelani, Timi Fasubaa, Victor Williamson, Wuraola Fisayo Oyewusi, Olamilekan Wahab, and Kola Tubosun. 2020a. Improving Yorùbá Diacritic Restoration.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, et al. 2020b. Masakhane–machine translation for africa. arXiv preprint arXiv:2003.11529.

Iroro Fred Ọ̀nọ̀mẹ̀ Orife. 2018. Sequence-to-Sequence Learning for Automatic Yorùbá Diacritic Restoration. In Proceedings of the Interspeech, pages 27–35.

Adama Ouane and Christine Glanz. 2010. How and why Africa should invest in African languages and multilingual education: an evidence-and practice-based policy advocacy brief. UNESCO Institute for Lifelong Learning.

Bonny Sands. 2017. The challenge of documenting africa's least known languages. Africa's endangered languages: Documentary and theoretical approaches, pages 11–38.

Bonny Sands and B Sands. 2018. Language revitalization in africa. The Oxford Handbook of Endangered Languages, pages 613–636.

Kathleen Siminyu, Sackey Freshia, Jade Abbott, and Vukosi Marivate. 2020. Ai4d–african language dataset challenge. arXiv preprint arXiv:2007.11865.
