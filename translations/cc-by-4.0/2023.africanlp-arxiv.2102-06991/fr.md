> Machine translation (fr) of "The first large scale collection of diverse Hausa language datasets" by Isa Inuwa-Dutse, https://arxiv.org/abs/2102.06991, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## La première collection à grande échelle de divers ensembles de données en langue haoussa

Isa Inuwa-Dutse

**Affiliations**  
Isa Inuwa-Dutse  
School of Computer Science  
University of St Andrews, UK  


## Résumé

La langue haoussa appartient au phylum afro-asiatique, et compte plus de locuteurs de langue maternelle que toute autre langue d'Afrique subsaharienne. Avec une majorité de ses locuteurs résidant dans les zones Nord et Sud du Nigeria et de la République du Niger, respectivement, on estime que plus de 100 millions de personnes parlent la langue. Ce qui en fait l'une des langues tchadiques les plus parlées. Bien que le haoussa soit considéré comme une langue bien étudiée et documentée parmi les langues africaines subsahariennes, il est considéré comme une langue peu dotée du point de vue du traitement automatique des langues (TAL) en raison des ressources limitées à utiliser dans les tâches liées au TAL. C'est courant pour la plupart des langues en Afrique ; il est donc crucial d'enrichir ces langues avec des ressources qui soutiendront et accéléreront le rythme de la réalisation de diverses tâches en aval pour répondre aux besoins de la société moderne. Bien qu'il existe des jeux de données utiles, notamment issus de sites d'information et de textes religieux, une plus grande diversité est nécessaire dans le corpus.

Nous fournissons une vaste collection d'ensembles de données organisées composées de formes formelles et informelles de la langue provenant de sites Web réfutables et de réseaux de médias sociaux en ligne, respectivement. La collection est grande et plus diversifiée que les corpus existants en fournissant le premier et le plus grand ensemble de publications de données de médias sociaux haoussa pour capturer les particularités de la langue. La collection se compose également d'un ensemble de données parallèles, qui peut être utilisé pour des tâches telles que la traduction automatique avec des applications dans des domaines tels que la détection de contenus en ligne fallacieux ou incitatifs. Nous décrivons le processus de curation – de la collecte, du prétraitement et de la manière d'obtenir les données – et proposons quelques problèmes de recherche qui pourraient être abordés à l'aide des données.

## Mots-clés

Langue haoussa, Langue africaine, Ensemble de données haoussa, Langue à faibles ressources, Traitement du langage naturel

## 1. Introduction

La langue Hausa est l'une des langues tchadiques les plus parlées, qui fait partie du phylum afro-asiatique. Avec ses locuteurs majoritairement résidant dans les zones Nord et Sud du Nigeria et de la République du Niger, respectivement, on estime que plus de 100 millions de personnes parlent la langue. De nombreux pays d'Afrique de l'Ouest et des pays d'Afrique subsaharienne adoptent le haoussa comme lingua franca, ce qui en fait l'une des langues tchadiques dominantes parlées à travers le continent [1]. Les principales régions haoussas au Nigeria comprennent Kano, Sokoto, Jigawa, Zaria et Katsina. La figure 1 montre une représentation visuelle de l'évolution phylogénétique de la langue Hausa. La figure montre la famille linguistique et l'origine orthographique de la langue. La langue haoussa s'appuie sur les alphabets arabe et latin (à la fois les consonnes et les voyelles). L'ajami est la version arabe du haoussa écrit qui a largement existé dans le pays haoussa pré-colonial, et le système d'écriture boko est basé sur l'alphabet latin, qui a été popularisé depuis le début de la colonisation dans le pays haoussa.

p02-01.png

Figure 1 : Famille linguistique et origine orthographique de la langue haoussa. L'ajami est une forme de texte haoussa écrit basée sur les alphabets arabes et le script boko est basé sur les alphabets latins.

Motivation. Dans la quête de rendre les ordinateurs plus sensibles au langage naturel grâce à des outils informatiques utiles, des ensembles de données pertinents sont collectés pour soutenir diverses tâches en aval. Comme indiqué précédemment, le haoussa est considéré comme une langue bien étudiée et documentée parmi les langues d'Afrique subsaharienne [1], mais une langue peu dotée du point de vue du TAL en raison de ressources limitées pour entreprendre des tâches liées au TAL. Parce que cela est commun à la plupart des langues en Afrique [2], il est crucial d'enrichir de telles langues avec des ressources qui les soutiendront et accéléreront le rythme de la réalisation de diverses tâches en aval pour répondre aux exigences de la société moderne. Bien que Google LLC ait accès à des tonnes de données diverses, des preuves anecdotiques suggèrent que son système de transcription intégré dans la vidéocommunication (Meet) fonctionne mal pour reconnaître la parole en haoussa.

Pour une évaluation de base de l'efficacité du moteur de traduction de Google sur la langue Hausa, les Figures 2 et 3 montrent quelques exemples de textes Hausa traduits en utilisant le système de traduction. Les divergences dans les figures (2 et 3) peuvent être attribuées au manque de données suffisantes et appropriées pour entraîner des modèles linguistiques pertinents. Certains des termes informels ou quotidiens utilisés dans la langue ne peuvent être obtenus que via les médias sociaux en ligne, pas les sites d'information ou les textes religieux. Parmi les implications de la traduction incorrecte figure la mauvaise interprétation ou l'interprétation hors contexte des événements. L’une des raisons des défis ci-dessus est le manque de divers ensembles de données provenant de diverses sources en plus grandes quantités qui permettront le développement de ressources et d’outils pertinents avec un large éventail d’applications pour découvrir des significations dans les données. Ce qui suit constitue les motivations pour la réalisation de cette étude :

les ressources TAL existantes pour les tâches en aval en langue haoussa reposent principalement sur des collections de textes formels, notamment issues de sites d'actualités, tels que le service BBC Hausa et le service VOA Hausa. D'autres incluent des jeux de données parallèles issus de textes religieux tels que [3] et Tanzil pour des tâches telles que la reconnaissance automatique de la parole, la reconnaissance d'entités nommées (NER) et l'étiquetage des parties du discours. Ainsi, les corpus haoussa existants souffrent d’une diversité et d’une disponibilité limitées de données de terrain organisées pour des tâches en aval à grande échelle.

p03-01.png

Figure 2 : Quelques exemples de textes en haoussa traduits avec le moteur de traduction de Google. Les textes des panneaux A, B, C et D ont été traduits de manière incorrecte. L'utilisation d'un point d'exclamation (!), motsin rai en haoussa, dans le panneau D a radicalement changé le message.

p03-02.png

Figure 3 : D'autres exemples de textes en haoussa qui ont été mal traduits. Les textes, pour la plupart des proverbes, dans les panneaux A, B, C et D sont des exemples de situations de conversation courantes.

Aucune collection existante connue d'ensembles de données haoussas organisés à partir de plates-formes de médias sociaux, d'où la nécessité de divers ensembles de données pour soutenir diverses tâches liées au TALN.

D'autres langues ont reçu des contributions substantielles lorsqu'on les compare à la langue tchadique la plus dominante (le haoussa). Par exemple, le HLT pour les langues africaines [4] se concentre notamment sur le yoruba et l’igbo.

Ce document vise à combler l'écart mentionné en mettant à disposition des jeux de données pertinents qui faciliteront les tâches en aval.

Contributions. L'objectif principal de cette étude est de contribuer à divers jeux de données pour soutenir la recherche en TAL qui repose sur la langue haoussa. Notant les questions ci-dessus, l'étude propose les contributions suivantes:

Afin d'enrichir la langue avec des ressources utiles qui faciliteront les tâches en aval, nous fournissons une vaste collection d'ensembles de données composés de formes formelles et informelles de la langue provenant de sites Web réfutables et de réseaux de médias sociaux en ligne, respectivement. Basé sur les sources de collecte, le corpus se compose de deux grandes catégories: catégorie de flux sociaux (section 3.1) et site Web et catégorie de blog (section 3.2). La catégorie Social Stream se compose de données Twitter provenant d'utilisateurs interagissant en langue haoussa, et la catégorie Site Web et Blog est obtenue par la suppression de sites Web et de blogs pertinents. La collection se compose également de données parallèles, qui peuvent être utilisées pour le traitement du langage naturel et les tâches de traduction automatique avec un large éventail d'applications.

parce que les données proviennent de diverses sources – sites Web d'actualités et gouvernementaux, billets de blogue et plateformes de média social – la collection couvre de nombreux aspects de la vie sociale. De plus, l'inclusion des données des médias sociaux aidera à capturer les particularités de la langue et la manière dont les expressions familières se manifestent dans la langue.

Nous mettons à disposition un jeu de données parallèle supplémentaire pour soutenir des tâches en aval telles que les systèmes de traduction automatique et de reconnaissance automatique de la parole.

Nous présentons un processus pour simplifier l'obtention de jeux de données plus diversifiés en haoussa à partir de plateformes de médias sociaux. Nous décrivons comment récupérer la version hydratée des données et proposons quelques problèmes de recherche qui pourraient être abordés en utilisant les données.

Le reste du présent document est structuré comme suit. La section 2 présente un résumé des études pertinentes et la section 3 présente une description détaillée de la collecte et du traitement des données. La section 4 conclut l'étude et discute de certains travaux futurs.

## 2. Travaux connexes

En tant que principale langue parlée parmi les langues africaines subsahariennes, le haoussa compterait plus de 100 millions de locuteurs. Géographiquement, les principaux dialectes de la langue comprennent le haoussa oriental (par exemple Kano), le haoussa occidental (par exemple Sokoto) et les dialectes Aderanci du Niger. Le haoussa est considéré comme une langue bien étudiée et documentée parmi les langues d'Afrique subsaharienne [1], cependant, du point de vue du TALN, il est considéré comme une langue à faibles ressources en raison des ressources limitées pour la linguistique computationnelle. Cela est courant pour la plupart des langues en Afrique. Il y a un nombre croissant d'études explorant divers aspects de la langue. L'intérêt de cette étude réside dans les efforts en cours pour enrichir la langue selon les dimensions suivantes.

Corpus existant. Du point de vue de la linguistique computationnelle, le haoussa est classé dans la catégorie des langues à faibles ressources en raison des ressources limitées pour l'analyse computationnelle de la langue et le soutien des tâches en aval. D'autres langues ont reçu une contribution substantielle par rapport à la langue tchadique la plus dominante (haoussa) largement parlée en Afrique. En général, les ressources linguistiques sont limitées pour soutenir les tâches de TAL impliquant des langues africaines. Les ensembles de données parallèles couramment utilisés pour les tâches de TAL, tels que la traduction automatique, incluent (1) le dataset Tanzil, qui est une traduction du Saint Coran dans diverses langues, y compris le haoussa. (2) Jeu de données JW300 [3] composé de phrases parallèles multilingues, et utilisé dans le projet Masakhane [2] comme jeu de données par défaut pour une implémentation ouverte. Jusqu'à présent, le projet Masakhane est l'une des plus grandes tentatives collaboratives pour soutenir le développement des langues africaines par le biais du développement et du soutien des ressources et outils linguistiques open-source pour les langues africaines [2]. Le travail de [5] a noté le manque d'ensemble de données parallèles et diversifiées adéquates pour la traduction linguistique. Cela a conduit les auteurs à se lancer dans un projet visant à améliorer la capacité de traduction automatique pour les langues à faibles ressources. Les données sont constituées d'un corpus parallèle haoussa–anglais, utile pour la traduction et comme banc d'essai d'évaluation pour la traduction automatique neuronale (NMT) anglais–haoussa.

Modèles de langage. Les travaux de [6] proposent un modèle de plongement de mots basé sur le haoussa, entraîné sur des textes formalisés provenant de sites d'actualités et de textes religieux pour soutenir les tâches en aval. Constatant l'insuffisance des modèles entraînés sur des langues bien dotées (comme l'anglais) à être transférés pour l'entraînement de langues peu dotées (comme le haoussa), le travail de [7] s'appuie sur des modèles de langage multilingues à base de transformeurs pour améliorer l'exactitude et l'efficacité des modèles de langage pour les langues peu dotées. L'utilisation d'ensembles de données plus diversifiés provenant de diverses sources telles que les réseaux sociaux aidera à capturer les particularités de la langue, améliorant ainsi les modèles de langue.

Tâches en aval dans les langues à ressources limitées. Des ensembles de données parallèles pertinents sont en place pour soutenir les tâches en aval telles que la traduction automatique et les systèmes de reconnaissance automatique de la parole (RAS). Constatant le peu de ressources disponibles pour faciliter les technologies du langage humain (HLT), le travail de [4] se concentre sur les technologies de la parole pour certaines langues autochtones dominantes au Nigeria [4]. De même, le travail de [8] présente une base de données de texte et de parole, transcrite ressources vocales, en langue haoussa. La collection de parole est basée sur le projet GlobalPhone ([9]), et la partie textuelle recueillie à partir de sites en haoussa, principalement des sites d'information. En utilisant les ensembles de données collectées, les auteurs développent un système ASR pour améliorer la prononciation et la modélisation acoustique en langue Hausa.

Compte tenu des ressources susmentionnées, la diversité des ensembles de données utilisés peut être améliorée en incorporant diverses sources qui capturent plus de dialectes et de textes de données de médias sociaux. Ainsi, les jeux de données de cette étude peuvent être utilisés pour développer et améliorer les ressources pertinentes pour les tâches en aval.

## 3. Jeux de données

Dans la quête de rendre les ordinateurs plus réceptifs au langage naturel grâce à des outils informatiques utiles, de nombreuses collections de divers ensembles de données sont collectées. Selon les sources de collecte, le corpus est catégorisé comme suit : les catégories Social Stream, Website et Blog. En conséquence, la collection se compose de deux sous-catégories de données Twitter, provenant d’utilisateurs interagissant en langue haoussa, et de deux sous-catégories de données de web scraping provenant de divers sites en langue haoussa et de fichiers historiques en ligne. La collection se compose également de données parallèles, qui peuvent être utilisées pour des tâches en aval telles que la traduction automatique. La figure 4 montre un résumé du pipeline de collecte de données.

p06-01.png

Figure 4 : Un résumé du pipeline de collecte de données.

## 3.1. Catégorie de flux social

La prolifération de diverses informations en ligne sur des plateformes de médias sociaux telles que Twitter et Facebook permet de récolter des publications pertinentes. Avec la nature évolutive de la communication dans laquelle la majorité de la population obtient des informations utiles à partir du Web et des plateformes de médias sociaux, il est pertinent de récupérer autant que possible des ensembles de données en ligne pertinentes sur les langues à faibles ressources. En vue de cela, la collection Social Stream contient des objets tweet récupérés depuis Twitter en utilisant l'interface de programmation d'applications (API) de la plateforme. L'activité de collecte commence le 11/12/20 à ce jour (13/02/21) et se compose des sous-catégories suivantes.

collecte basée sur les comptes : cette méthode repose sur des noms d'utilisateurs spécifiques, principalement de chaînes d'information, pour collecter des données publiées en langue haoussa. En raison de la présence de chaînes d’actualités, la catégorie se compose généralement de publications formelles sur des articles d’actualité qui attirent d’autres utilisateurs à s’engager par le biais de commentaires, de réponses, de retweets ou de likes. Cela permet de récupérer davantage de données sur les engagements des utilisateurs utilisant l'argot, les mèmes et d'autres styles de publication colloquiales ou informelles dans la langue locale.

collecte diverse : l'ensemble divers se compose principalement d'utilisateurs qui interagissent avec le contenu publié par les utilisateurs dans la collection basée sur le compte. Pour un ensemble de données plus diversifié, l’ensemble divers comprend également des publications collectées à l’aide de hashtags et de mots clés pertinents (voir tableau 1). L’utilisation de hashtags et de mots-clés offre une collection générique de tweets quotidiens couvrant de nombreux sujets publiés en langue Hausa.

Nous définissons le tweet principal comme un message ou un tweet qui attire les engagements des autres utilisateurs via des réponses. À des fins d’annotation et de partage, chaque tweet principal (préfixé par MT) est suivi de sa réponse correspondante, préfixée par MTR. Avec ce paramètre, le tweet principal n'est pas unique, mais la réponse l'est.

Obtenir les tweets hydratés. La version complète de la catégorie flux sociaux ne peut pas être rendue disponible en raison de la politique de Twitter sur la redistribution de contenu. À la place, nous fournissons les identifiants pertinents de l'objet tweet à utiliser pour récupérer les données complètes, y compris les méta-informations sur chaque tweet. De plus, nous incluons un court notebook Jupyter avec une description de la manière de récupérer les données, en particulier les données hydratées, et de les rendre utilisables. Alternativement, les utilisateurs intéressés peuvent utiliser le package hydrator [11].

Tableau 1 : Résumé des sources de collecte de données et descriptions correspondantes

p07-01.png

## 3.2. Site Web et catégorie de blog

Cette catégorie comprend des données provenant de sources d'information basées sur Hausa, de billets de blog et de fichiers historiques provenant de diverses sources. En utilisant un crawler de scraping web personnalisé, nous extrayons des données utiles des sites web pertinents ; voir le Tableau 1 pour certains des sites visités et l'Appendice 4 pour plus de détails. Comme le contenu de cette catégorie se compose principalement de textes bien rédigés, il est possible d'examiner et de comparer la forme écrite formelle de la langue avec sa contrepartie informelle des plateformes de médias sociaux.

## 3.3. Données parallèles

Comme première étape dans la création d'un corpus parallèle (en anglais) pour le corpus (en haoussa), nous utilisons l'API de traduction de Google, Googletrans, pour créer efficacement un corpus anglais parallèle pour le corpus haoussa collecté (en utilisant la catégorie Social Stream). Nous prélevons des échantillons de la catégorie Social Stream pour la traduction, et un sous-ensemble des segments ou des phrases traduits est validé manuellement pour en vérifier l’exactitude. Similaire à la catégorie Social Stream, la collection parallèle se compose du tweet principal en haoussa (HMT), de la réponse au tweet principal en haoussa (HMTR), du tweet principal en anglais (EMT) pour le HMT traduit et de la réponse au tweet principal en anglais (EMTR) pour le HMTR traduit.

## 3.4. Prétraitement et méta-analyse

En raison de la nature multiforme des ensembles de données, nous avons appliqué la transformation suivante afin que toutes les collections se conforment à un format unifié pour la redistribution. Il s'agit d'améliorer l'utilisabilité et l'aptitude au partage et à l'analyse ultérieure.

Tableau 2 : Résumé des statistiques de base dans les ensembles de données recueillies. #DS et #TS indiquent la taille de l'ensemble de données et les jetons la taille de la collection, respectivement. µ<sub>sent.</sub> se rapporte à la longueur moyenne des phrases dans chaque catégorie de données.

p08-01.png

p08-02.png

p08-03.png

Figure 5: Quelques termes communs dans la collection de tweets.

Prétraitement. Notant à quel point la catégorie Social Stream pouvait être désordonnée et difficile à utiliser directement sans nettoyage [12], nous avons appliqué le processus de nettoyage rudimentaire suivant impliquant la tokenisation, la suppression des mots vides et la mise en forme du texte. Pour la normalisation, nous supprimons les urls, les mentions utilisateur, les emojis et les messages non-Hausa de la collection. La version brute et la version nettoyée des jeux de données applicables sont mises à disposition car certains des tweets ou réponses bruts ne contiennent que des mentions d'utilisateur ou des emojis, que nous désignons comme mots vides dans la version nettoyée des données. Après la suppression des espaces et des symboles spéciaux dans la catégorie Site Web et Blog, chaque paragraphe ou morceau de texte est divisé en une unité plus petite ponctuée d'un point.

Méta-analyse. Étant donné que les ensembles de données du corpus ont été recueillis au fil du temps, nous avons mené des analyses longitudinales et exploratoires pour une meilleure compréhension. Le tableau 2 présente des statistiques de base sur les données recueillies, y compris le nombre de tweets principaux uniques, les réponses, la taille moyenne des jetons et la longueur moyenne des phrases dans chaque catégorie. Pour la catégorie Social Stream, nous déterminons les termes les plus courants grâce à une visualisation de haut niveau d'échantillons de la collection de tweets. En conséquence, nous fournissons un résumé des thèmes pertinents dans la figure 5 en utilisant le nuage de mots.

## 3.5 Utilité des ensembles de données

Comme il s’agit de la première collection diversifiée à grande échelle d’ensembles de données en langue haoussa, de nombreuses études pertinentes peuvent être menées en utilisant le corpus pour compléter les ressources existantes. Ainsi, nous identifions les domaines pertinents et les problèmes de recherche qui pourraient exploiter les ensembles de données organisés.

détection de contenu fallacieux en ligne : l'augmentation du nombre de publications non censurées pose de nombreux défis à la socialisation en ligne, notamment le problème d'identification des informations authentiques dans un écosystème encombré de contenu fallacieux. Malgré les mesures de prévention prises par les plateformes de médias sociaux, de nombreuses sources d'informations trompeuses et de rumeurs existent encore, notamment dans les langues peu dotées telles que le haoussa. Le corpus collecté, en particulier la catégorie Social Stream, pourrait être utilisé pour développer un système de prédiction afin de déterminer la véracité du contenu.

propagation des fausses informations : notant la prévalence des fausses informations en ligne, il sera crucial de comprendre comment de telles fausses informations et allégations non fondées se propagent dans les langues peu dotées en ressources, surtout puisque les méthodes existantes sont basées sur les langues bien dotées en ressources. Les ensembles de données fournis seront utiles pour étudier le problème.

Modèle de langage à faibles ressources : la nature diversifiée du corpus permettra d’améliorer l’entraînement de modèles de langage utiles à l’état de l’art, tels que BERT [13]. Bien que des variantes de ces modèles aient été utilisées pour le contexte multilingue, la collecte de données utilisée pour l'entraînement est superficielle et manque de diversité. Parmi d'autres applications, le corpus peut être utilisé pour des tâches en aval telles que la traduction automatique, le système de reconnaissance automatique de la parole et l'analyse de sentiments dans la langue peu dotée.

Dans l'ensemble, la contribution de cette étude aidera de manière significative à réduire la quantité de temps ou d'efforts nécessaires pour construire des boîtes à outils pour les tâches en aval dans les langues à ressources limitées.

## 4. Conclusion

La langue haoussa est l'une des langues tchadiques dominantes largement parlée en Afrique. Du point de vue de la linguistique computationnelle, le haoussa, parmi d'autres langues africaines, est classé comme langue peu dotée en raison des ressources limitées pour gérer diverses tâches liées au TAL. Cette limitation ralentit le rythme de développement du langage en termes de linguistique computationnelle et pour les tâches en aval. Conformément aux études existantes, l'étude contribue un corpus haoussa diversifié qui aidera de manière significative à réduire le temps nécessaire pour construire des boîtes à outils pour diverses tâches en aval du TAL dans la langue. Nous avons constitué la première collection complète de jeux de données organisés pour soutenir diverses tâches liées au TAL en langue haoussa. Essentiellement, le corpus se compose de deux catégories selon les sources de collecte : les réseaux sociaux en ligne et les sites web et blogs. En raison des sources de collecte, les thèmes des ensembles de données couvrent de nombreux aspects de la vie sociale. De plus, l'inclusion des données des médias sociaux aidera à capturer les particularités de la langue et la manière dont les expressions familières se manifestent dans la langue. Nous fournissons une analyse de base mais utile des ensembles de données et recommandons quelques problèmes pertinents qui pourraient tirer parti du corpus. Nous avons également présenté un processus pour rationaliser l’activité d’obtention d’ensembles de données plus diversifiés en haoussa à partir des plateformes de médias sociaux, et comment récupérer la version hydratée des données.

Travaux futurs. Il est pertinent de disposer d'une collection complète et de rationaliser le processus pour exploiter l'enrichissement de la langue avec les ressources pertinentes. Pour les études futures, nous espérons que cela attirera la curiosité de la recherche pour explorer davantage la langue en profondeur afin de soutenir les tâches en aval. Les travaux futurs se concentreront sur le développement d'un modèle de langage utilisant les jeux de données contribués et d'autres existants. La nature diverse du corpus améliorera l'entraînement de modèles linguistiques de pointe utiles, tels que BERT [13]. Comme indiqué précédemment dans la section 3.5, le corpus peut être utilisé pour des tâches en aval telles que la traduction automatique, le système de reconnaissance automatique de la parole et l'analyse des sentiments dans la langue à faibles ressources. Il sera donc utile de développer un système de traduction plus diversifié, équipé pour supporter le contenu informel en haoussa couramment trouvé sur les plateformes de médias sociaux en ligne telles que Facebook et Twitter.

## Annexe

Des détails sur les urls visitées utilisées dans la catégorie Site Web et Blog (Section 3.2) peuvent être trouvés dans le dépôt Github du projet disponible à l'adresse https://github.com/ijdutse/hausa-corpus/tree/master/data/web-sites. D'autres ressources pertinentes incluent les suivantes :

HugginFace : https://huggingface.co/datasets/hausa_voa_ner#curation-rationale

Corpus Hausa publiés : https://github.com/besacier/ALFFA_PUBLIC/tree/master/ASR/HAUSA

Bibliothèque du Congrès : https://www.loc.gov/rr/pdf/requestingmaterials.pdf

## Notes

1 https://www.google.com/

2 https://meet.google.com/

3 Voir https://translate.google.co.uk/

4 https://www.bbc.com/hausa/

5 https://www.voahausa.com/

6 http://tanzil.net/docs/tanzil_project

7 Voir https://github.com/ijdutse/hausa-corpus pour plus de détails.

8 http://tanzil.net/docs/tanzil_project

9 https://www.masakhane.io/

10 la figure est utilisée pour la première fois dans [10]

11 un objet tweet est un objet de données complexe composé de nombreux champs descriptifs, qui permet l'extraction de diverses caractéristiques liées à un post

12 voir https://developer.twitter.com/en/developer-terms/agreement-and-policy

13 Les données présentées dans cet article sont disponibles à l’adresse https://github.com/ijdutse/hausa-corpus

14 en utilisant le package BeautifulSoup, disponible à l'adresse www.crummy.com/software/BeautifulSoup

15 https://translate.google.co.uk/

16 la visualisation en nuage de mots est basée sur l'implémentation disponible à l'adresse suivante : https://github.com/amueller/word_cloud

## Références

[1] Philip J Jaggar. Hausa, volume 7. John Benjamins Publishing, 2001.

[2] Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, et al. Masakhane–machine translation for africa. arXiv preprint arXiv:2003.11529, 2020.

[3] Željko Agic and Ivan Vulic. Jw300: A wide-coverage parallel corpus for low-resource languages. 2020.

[4] Tunde Adegbola. Building capacities in human language technology for african languages. In Proceedings of the First Workshop on Language Technologies for African Languages, pages 53–58, 2009.

[5] Adewale Akinfaderin. Hausamt v1. 0: Towards english-hausa neural machine translation. arXiv preprint arXiv:2006.05014, 2020.

[6] Idris Abdulmumin and Bashir Shehu Galadanci. hauwe: Hausa words embedding for natural language processing. In 2019 2nd International Conference of the IEEE Nigeria Computer Chapter (NigeriaComputConf), pages 1–6. IEEE, 2019.

[7] Michael A Hedderich, David Adelani, Dawei Zhu, Jesujoba Alabi, Udia Markus, and Dietrich Klakow. Transfer learning and distant supervision for multilingual transformer models: A study on african languages. arXiv preprint arXiv:2010.03179, 2020.

[8] Tim Schlippe, Edy Guevara Komgang Djomgang, Ngoc Thang Vu, Sebastian Ochs, and Tanja Schultz. Hausa large vocabulary continuous speech recognition. In Spoken Language Technologies for Under-Resourced Languages, 2012.

[9] Tanja Schultz. Globalphone: a multilingual speech and text database developed at karlsruhe university. In Seventh International Conference on Spoken Language Processing, 2002.

[10] Isa Inuwa-Dutse. Towards combating pandemic-related misinformation in social media. arXiv preprint arXiv:2011.14146, 2020.

[11] Hydrator [Computer Software]. Documenting the now. https://github.com/docnow/hydrator, 2020.

[12] Isa Inuwa-Dutse, Mark Liptrott, and Ioannis Korkontzelos. Detection of spam-posting accounts on twitter. Neurocomputing, 315:496–511, 2018.

[13] Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805, 2018.
