> Machine translation (fr) of "Leveraging Geo-NLP for Enhanced Antiretroviral Drug Distribution in Nigeria: Insights from Social Media and News Data" by Bashirudeen Opeyemi Ibrahim, Anthony Soronnadi, Olubayo Adekanmbi, Ahmad Ibrahim Ismail, David Akanji, https://openreview.net/forum?id=PLmuA9o9CL, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## UTILISATION DE LA GÉO-TAL POUR AMÉLIORER LA DISTRIBUTION DES MÉDICAMENTS ANTIRÉTROVIRAUX AU NIGÉRIA : PERSPECTIVES TIRÉES DES MÉDIAS SOCIAUX ET DES DONNÉES D'ACTUALITÉ

Bashirudeen Opeyemi Ibrahim, Anthony Soronnadi, Olubayo Adekanmbi, Ahmad Ibrahim Ismail, David Akanji

**Affiliations**  
Bashirudeen Opeyemi Ibrahim, Anthony Soronnadi, Olubayo Adekanmbi,  
Ahmad Ibrahim Ismail & David Akanji  
Research and Innovation Department  
Data Scientist Networks  
33, Queens Street, Yaba, Lagos, Nigeria  


## RÉSUMÉ

Face à plus de 1,9 million de cas de VIH/sida, le besoin pour le Nigeria d'une distribution efficace de la thérapie antirétrovirale (TAR) est crucial. Les méthodes d'évaluation conventionnelles, limitées par des problèmes logistiques et la rareté des données, nécessitent des solutions innovantes. Cette étude utilise le Geographic Natural Language Processing (Geo-NLP) pour analyser le contenu des réseaux sociaux et des actualités, offrant de nouvelles perspectives sur le discours public concernant le VIH/sida et la TAR à travers le Nigeria. En utilisant un modèle de reconnaissance d'entités nommées (NER) personnalisé pour traiter les données de NairaLand et des principaux journaux, la recherche révèle des schémas géographiques dans les conversations liées au VIH/sida, atteignant une performance significative du modèle avec un score F1 global de 83,27 %. Les résultats mettent en évidence des zones avec des discussions intenses sur le VIH/sida, suggérant des centres urbains comme Bauchi, Jos et Ibadan comme sites prioritaires pour des interventions ciblées de la TAR. Cette approche promet d'affiner les stratégies de distribution de la TAR et établit un précédent pour l'utilisation du Geo-NLP dans la planification de la santé publique. Malgré sa brièveté, l'étude souligne le potentiel de l'intégration du Geo-NLP avec les données traditionnelles pour améliorer la prestation de soins de santé au Nigeria, ouvrant la voie à des interventions de santé publique plus efficaces contre l'épidémie de VIH/sida.

## 1 INTRODUCTION

Alors que le Nigeria est confronté au défi persistant du VIH/sida dans son espace de santé publique, le besoin de solutions innovantes et novatrices pour améliorer la distribution des médicaments antirétroviraux n'a jamais été aussi crucial. Avec plus de 1,9 million de personnes vivant avec le VIH au Nigeria (NACA, 2021), la livraison efficace de la thérapie antirétrovirale (ART) constitue un pilier essentiel dans la lutte contre cette épidémie. Les approches conventionnelles utilisées pour évaluer les besoins en distribution de médicaments ont souvent échoué, limitées par des complexités logistiques et le manque de données localisées sur la prévalence du VIH/sida et les besoins en traitement. Olutuase et al., (2022) Cette recherche présente une approche pionnière en employant le Geographic Natural Language Processing (Geo-NLP) pour analyser les conversations sur les réseaux sociaux et dans les publications d'actualité, visant à découvrir des informations sur la perception du public et la distribution spatiale des discussions liées au VIH/sida et aux médicaments antirétroviraux à travers le Nigeria. La prévalence des plateformes numériques et la prolifération des médias d’information offrent une réserve inexploitée de données, réflétant les préoccupations, les besoins et les lacunes dans le système actuel de prestation de soins de santé. En développant un modèle spécialisé de reconnaissance d'entités nommées (NER), cette étude analyse de grandes quantités de données textuelles non structurées provenant de NairaLand, le plus grand forum en ligne du Nigeria, et de divers journaux de premier plan. La capacité du modèle à identifier et à catégoriser les entités pertinentes permet une compréhension nuancée des variations géographiques dans les discussions et les mentions de médicaments liés au VIH/sida. Cette innovation méthodologique améliore la granularité des données disponibles pour les parties prenantes du secteur de la santé et ouvre de nouvelles voies pour des interventions ciblées. Le résultat attendu de cette recherche est une carte complète qui met en évidence les régions où les discussions sur le VIH/sida et les médicaments antirétroviraux sont prononcées, indiquant des points chauds potentiels pour l’intervention. Une telle approche axée sur les données promet de révolutionner la planification et la mise en œuvre des stratégies de distribution des médicaments antirétroviraux, en les rendant plus réceptives aux besoins réels et aux conversations qui se déroulent au sein des communautés à travers le Nigeria. Ce faisant, cette recherche s'aligne sur l'effort mondial visant à mettre fin à l'épidémie de VIH/sida, apportant des informations précieuses pour atteindre l'objectif de développement durable des Nations Unies d'une bonne santé et d'un bien-être pour tous.

## 2 TRAVAUX CONNEXES

## 2.1 GEO-NLP DANS LES INTERVENTIONS EN SANTÉ

Geo-NLP fusionne les capacités du traitement du langage naturel (NLP) et des systèmes d'information géographique (SIG) pour extraire et examiner des données géographiquement ancrées à partir de sources textuelles. Cette intersection de disciplines a montré une valeur croissante dans les spécialisations liées à la santé, permettant une amélioration de la pharmacovigilance, de la surveillance de la santé publique et de l'optimisation des services de santé. Dans une étude illustrative de Nikfarjam et coll. (2015), l’importance du NLP pour l’identification des réactions indésirables aux médicaments dans les récits des médias sociaux a été mise en évidence, soulignant l’importance de tirer parti du contenu généré par les utilisateurs pour les objectifs de pharmacovigilance. De même, la recherche menée par Gammino et al. (2014) a utilisé les technologies SIG pour analyser l'efficacité des campagnes de vaccination dans le nord du Nigeria, montrant l'impact profond de l'analyse géospatiale dans l'amélioration de la gestion et de la prestation des services de santé.

## 2.2 LES MÉDIAS SOCIAUX COMME SOURCE DE DONNÉES POUR LA SANTÉ PUBLIQUE

Conway et al. (2019) examinent l'utilisation du TALN dans l'analyse des médias sociaux pour la recherche en santé publique, soulignant son rôle dans la détection des tendances et croyances liées à la santé. Cet examen met l'accent sur le passage de la surveillance des maladies infectieuses à la santé mentale et à la toxicomanie, ce qui indique l'élargissement de la portée des applications de géo-NLP en santé publique. Calvo et al. (2017) explorent l'utilisation du TALN pour inférer des états mentaux à partir de publications sur les médias sociaux, offrant une voie pour utiliser le Geo-TALN afin de comprendre et traiter les problèmes de santé mentale à l'échelle de la population.

## 3 MÉTHODOLOGIE DE RECHERCHE

## 3.1 COLLECTE ET PRÉPARATION DES DONNÉES

## 3.1.1 SOURCE DES DONNÉES

Notre recherche a utilisé un ensemble de données complet provenant de NairaLand, un forum en ligne populaire au Nigeria. Nous nous sommes spécifiquement concentrés sur les discussions et les publications concernant les médicaments antirétroviraux (ARV), tels qu'ils sont listés dans la 7e Édition de la Liste des Médicaments Essentiels du Nigeria publiée par le Ministère Fédéral de la Santé (2020). Nous avons également inclus des articles pertinents de journaux nigérians de premier plan, ThisDay et Punch, pour capturer une perspective plus large sur le discours du VIH / SIDA dans le pays.

## 3.1.2 NETTOYAGE ET INTÉGRITÉ DES DONNÉES

L'ensemble de données, qui comprend environ 160 000 mots, a fait l'objet d'un nettoyage rigoureux afin d'assurer la qualité et l'intégrité de l'information. Ce processus impliquait la suppression des caractères spéciaux et l’anonymisation des informations personnellement identifiables afin de maintenir les normes de confidentialité et la fiabilité de l’ensemble de données. Les procédures de nettoyage ont été méticuleusement conçues pour préserver l'exactitude contextuelle et la pertinence des données.

## 3.1.3 UTILISATION DES DONNÉES

L'ensemble de données initial de 52 858 mots a été soigneusement sélectionné pour l'étiquetage et le développement du modèle de reconnaissance d'entités nommées (NER). Cette sélection a été basée sur des critères visant à optimiser la qualité et la pertinence des données pour nos objectifs analytiques spécifiques.

## 3.2 ÉTIQUETAGE DES DONNÉES

## 3.2.1 OUTIL D'ÉTIQUETAGE

Nous avons utilisé l'annotateur de texte NER, un outil gratuit, basé sur le web, conçu spécifiquement pour catégoriser les données textuelles en balises d'entités prédéfinies pour le processus d'étiquetage. L'interface conviviale de cet outil et sa compatibilité avec SpaCy ont facilité un étiquetage efficace et précis.

## 3.2.2 ÉTIQUETTES D'ENTITÉS

Les données ont été catégorisées en six étiquettes d'entités principales:

Tableau 1 : Étiquettes et descriptions des entités

p03-01.png

## 3.3 FORMATION POUR LA RECONNAISSANCE D'ENTITÉS NOMMÉES

## 3.3.1 DÉVELOPPEMENT DES MODÈLES

Nous avons utilisé SpaCy2, une bibliothèque de traitement du langage naturel sophistiquée et open-source, pour construire un modèle de reconnaissance d'entités nommées (NER). Les puissantes capacités de SpaCy2 ont été déterminantes dans le développement d'un modèle capable d'identifier et de classer avec précision les balises d'entités spécifiées. L'ensemble de données JSON d'origine a été divisé en trois sous-ensembles à des fins d'entraînement, de test et d'évaluation, comprenant 70 %, 20 % et 10 % des données. Cette approche structurée a permis de faciliter un processus d'entraînement efficace et une évaluation approfondie des performances du modèle NER.

## 3.3.2 SÉLECTION ET ÉVALUATION DU MODÈLE

## Formation du modèle

Le modèle a été entraîné à l'aide d'un fichier JSON annoté sur 172 époques. Nous avons méticuleusement surveillé et évalué les performances du modèle tout au long de ce processus, permettant un affinement et une optimisation continus. La nature itérative de cette approche a assuré le développement d'une approche précise et efficace.

L'entraînement a été effectué dans un environnement GPU, ce qui a considérablement amélioré la vitesse de calcul et l'efficacité du processus d'entraînement de notre modèle.

Notre pipeline d'entraînement comprenait deux composants clés : « tok2vec », responsable de la conversion des tokens (mots) en vecteurs significatifs (représentations numériques), et « ner », le composant chargé de reconnaître et de catégoriser les entités nommées au sein du texte. Nous avons initié notre entraînement avec un taux d'apprentissage de 0,001, un paramètre critique influençant la vitesse à laquelle notre modèle apprend à partir des données d'entraînement.

Nous avons rigoureusement surveillé plusieurs indicateurs de performance tout au long de l'entraînement afin d'évaluer l'efficacité et l'exactitude de notre modèle. Ceux-ci comprenaient :

Pertes : Nous avons suivi le LOSS TOK2VEC et le LOSS NER pour évaluer l'erreur de prédiction du modèle. Des ajustements continus ont été effectués pour minimiser ces valeurs, améliorant ainsi la précision prédictive du modèle.

Score F1 (ENTS_F) : Servant de mesure harmonisée de la précision et du rappel, le score F1 est devenu un indicateur crucial de l'exactitude de notre modèle dans l'identification correcte des entités nommées.

Précision (ENTS_P) : Cette métrique nous a aidés à comprendre l'exactitude des prédictions positives du modèle, en garantissant que les entités identifiées étaient vraiment pertinentes.

Rappel (ENTS_R) : En mesurant la capacité du modèle à capturer toutes les entités pertinentes, le rappel a assuré l'exhaustivité de notre modèle en reconnaissance d'entités.

Tout au long de l'entraînement du modèle, qui comprenait plusieurs époques, nous avons observé une amélioration constante de la performance de notre modèle. Parallèlement, le score F1, la précision et le rappel ont affiché une croissance substantielle, reflétant la capacité accrue du modèle à identifier avec précision les entités nommées. L'entraînement a abouti à un modèle atteignant un score F1 de 87,01%, avec des taux de précision et de rappel correspondants qui ont souligné son haut niveau d'exactitude et de fiabilité pour nos tâches NER.

## Sélection de modèle

Après la phase d'entraînement complète, nous avons sélectionné le modèle le plus performant en nous basant sur son score F1 supérieur, ainsi que sur ses métriques de précision et de rappel. Ce modèle s'est distingué par son équilibre exceptionnel entre l'identification précise des entités nommées et la minimisation des faux positifs, ce qui en fait le candidat idéal pour le déploiement dans notre analyse ultérieure.

## Évaluation du modèle

Le modèle le mieux performant a fait l'objet d'une évaluation sur un sous-ensemble de 20 % désigné de l'ensemble de données d'évaluation, atteignant un score F1 de 83,27 %. Cette métrique souligne la robustesse du modèle dans l'identification précise des entités nommées, reflétant une précision et un rappel bien équilibrés.

## Déploiement et analyse

Le modèle le plus performant a été déployé pour analyser un sous-ensemble auparavant intact de notre ensemble de données, comprenant environ 105 000 mots. L'application de notre modèle à de nouvelles données nous a permis d'obtenir de nouvelles perspectives et de valider l'efficacité du modèle dans des scénarios du monde réel. L'analyse menée avec ces données étiquetées a fourni une nouvelle perspective, améliorant notre compréhension de l'ensemble de données et démontrant l'utilité pratique du modèle dans l'extraction d'information significative à partir de textes en langage naturel.

## 3.4 ANALYSE EXPLORATOIRE DES DONNÉES

## 3.4.1 TECHNIQUES DE VISUALISATION ET D'ANALYSE DES DONNÉES

Nous avons utilisé différentes techniques pour analyser et représenter visuellement les données étiquetées :

Diagrammes à barres : Ils ont été utilisés pour illustrer la fréquence et la répartition des principales entités au sein de chaque étiquette.

Nuages de mots : Des nuages de mots personnalisés ont été générés pour chaque étiquette, représentant visuellement la prévalence de chaque entité, les termes plus fréquents apparaissant plus grands.

## 3.4.2 FOCUS ANALYTIQUE SPÉCIFIQUE

Nous avons mené des analyses détaillées pour les catégories de 'LOCALISATION GÉOGRAPHIQUE', 'ORGANISATIONS', 'MÉDICAMENTS ANTIRÉTROVIRAUX', et 'TERMES LIÉS AU VIH/SIDA'. Cela a inclus la génération de nuages de mots et de graphiques en barres spécifiques pour représenter les données visuellement et quantitativement au sein de ces catégories.

## 3.4.3 ACCENT GEOGRAPHIQUE

Une emphase a été mise sur l'analyse de la catégorie 'LOCALISATION GÉOGRAPHIQUE', en se concentrant sur l'identification et la liste des lieux spécifiques au Nigeria. Cette analyse visait à comprendre la répartition géographique et l'impact du VIH/sida dans le pays.

p05-01.png

Figure 1 : Organigramme de la méthodologie de recherche

## 4 RÉSULTATS

## 4.0.1 ÉVALUATION DU MODÈLE

Le tableau ci-dessous montre les métriques d'évaluation basées sur le modèle NER entraîné à l'aide du framework spaCy. Nous avons obtenu un score F1 global de 83,27.

p05-02.png

Tableau 2 : Métriques de performance du modèle NER

## 4.1 ANALYSE EXPLORATOIRE DES DONNÉES

## 4.1.1 DISTRIBUTION DE FRÉQUENCE DES ÉTIQUETTES

Le graphique de gauche affiche la distribution de fréquence des différentes étiquettes de l'ensemble de données. Les étiquettes représentent des catégories ou des classifications attribuées à diverses entités au sein de l'ensemble de données. La catégorie « HIV/AIDS-RELATED TERMS » a le nombre le plus élevé, ce qui indique qu'il s'agit de la classification la plus courante parmi les entités fournies. Cela suggère une attention significative portée aux termes liés au VIH/SIDA au sein du jeu de données. La deuxième étiquette la plus courante est « MÉDICAMENTS ANTIRÉTROVIRAUX », suivie de « ORGANISATION » et « LOCALISATION GÉOGRAPHIQUE ». Cela montre de nombreuses entités liées aux médicaments pour le traitement du VIH/SIDA, aux références organisationnelles et aux entités géographiques.

## 4.1.2 TOP 20 ENTITÉS

Le graphique de droite met en évidence les 20 premières entités dans toutes les catégories, triées par fréquence par ordre décroissant. 'HIV' est l'entité la plus fréquemment mentionnée, ce qui s'aligne avec l'observation du premier graphique selon laquelle 'HIV/AIDS-RELATED TERMS' est une étiquette dominante dans le jeu de données. Après 'HIV', des entités comme 'World Health Organisation' et 'Nigeria' font partie des plus courantes. Celles-ci sont probablement liées à la déclaration et à la discussion du VIH/sida dans les contextes de la santé mondiale et de la focalisation géographique (Nigeria). La présence d'entités telles que 'PEP' (prophylaxie post-exposition), 'tenofovir', 'lamivudine', 'efavirenz', 'lopinavir', et 'DTG' (dolutégravir) indique des médicaments ou traitements antirétroviraux spécifiques qui sont fréquemment référencés, ce qui correspond à la haute fréquence d'étiquetage de 'ANTIRETROVIRAL DRUGS'. D'autres entités comme 'ARV' (antirétroviraux), 'HIV', 'ritonavir', 'UK', 'ARV', 'charge virale' et 'dolutegravir' mettent davantage l'accent sur les aspects médicaux et géographiques du VIH/SIDA en tant que points focaux.

p06-01.png

Figure 2: Vue de prédiction du NER sur les données textuelles invisibles

p06-02.png

Figure 3 : Diagramme à barres montrant la répartition de la fréquence des étiquettes et des 20 principales entitésn

Les ARV les plus notables dans le nuage de mots sont le lopinavir, le ritonavir, le ténofovir et l’éfavirenz. Ce sont quelques-uns des médicaments les plus utilisés et les plus efficaces de cette catégorie. Ils appartiennent à différentes classes d’ARV, comme les inhibiteurs de la protéase, les inhibiteurs nucléosidiques de la transcriptase inverse et les inhibiteurs non nucléosidiques de la transcriptase inverse. Le régime d’ARV le plus courant au Nigeria était le Ténofovir/Lamivudine/Dolutégravir, utilisé par 77,4 % des personnes recevant un traitement antirétroviral soutenu par PEPFAR. Dirlikov et al., (2021). D'autres expressions dans le nuage de mots, comme « inhibiteurs de la transcriptase inverse » et « nucléoside », suggèrent les classes ou les mécanismes d'action de ces médicaments. Les inhibiteurs de la transcriptase inverse bloquent une enzyme dont le VIH a besoin pour faire des copies de lui-même, tandis que les analogues nucléosidiques sont des blocs de construction de l’ADN qui s’immiscent dans le processus de réplication virale. Ces termes indiquent la diversité et la complexité des médicaments ARV et leurs modes d'action.

p07-01.png

Figure 4 : Nuage de mots pour les entités étiquetées « MÉDICAMENTS ANTIRÉTROVIRAUX »

p07-02.png

Figure 5 : Carte de chaleur montrant l’occurrence des lieux où les conversations autour du VIH/sida et du traitement antirétroviral ont été les plus fréquentes au Nigeria

La carte thermique fournie, qui était superposée à la carte géographique du Nigeria, a été interprétée pour révéler plusieurs points critiques d'intérêt. Il a été noté qu'il y avait des concentrations significatives de points de données dans le centre du Nigeria, en particulier autour de Bauchi et Jos. Cela a été interprété comme indiquant une occurrence ou une densité plus élevée du sujet étudié, qui pouvait être des facteurs tels que les chiffres de cas de VIH/sida, la distribution des installations de santé, ou la distribution de l'ART. D'autres observations ont été faites concernant des concentrations discernables dans la région du sud-ouest près d'Ibadan, au nord de Lagos et en direction du sud-est près d'Enugu. Il a été suggéré que ces zones représentent les centres urbains ou d'autres zones d'intérêt accru pertinentes pour l'objet de l'étude. Inversement, il a été souligné que les régions du nord du Nigeria montraient relativement moins d'activité selon la carte thermique, suggérant soit une pertinence moindre pour l'étude, soit un manque de points de données de ces zones. La carte thermique a été décrite comme une représentation visuelle pouvant significativement améliorer la compréhension des distributions et des schémas géographiques. Il a été jugé particulièrement utile pour identifier les points chauds potentiels pour des interventions ciblées ou une étude plus approfondie dans le contexte de la santé publique et de la distribution des ressources. La nécessité de corrélation de telles données visuelles avec les réalités sur le terrain et des sources de données supplémentaires a également été soulignée pour assurer une analyse précise et complète.

## 5 DISCUSSION

## 5.1 PERFORMANCE DU MODÈLE ET SES IMPLICATIONS

Le score global F1-Score 83.27 atteint par le modèle NER indique de solides performances dans l'identification et la classification précises des entités dans les catégories prédéfinies. La précision et le rappel des métriques à travers des catégories spécifiques, telles que 'LIEU GÉOGRAPHIQUE', 'ORGANISATIONS', 'TERMES LIÉS AU VIH/SIDA', et 'MÉDICAMENTS ANTIRÉTROVIRAUX', reflètent la capacité du modèle à gérer les nuances du langage naturel dans divers contextes. Ce haut niveau de précision est essentiel pour assurer la fiabilité des données extraites, qui constituent la base de l'analyse et des informations ultérieures.

## 5.1.1 IMPLICATIONS DE LA DISTRIBUTION DE LA FRÉQUENCE DES ÉTIQUETTES

La prédominance des « termes liés au VIH/sida » et des « médicaments antirétroviraux » dans la distribution de la fréquence des étiquettes indique un niveau élevé d'attention du public à ces sujets sur les médias sociaux et dans les publications d'information. Cet engagement montre une préoccupation et une sensibilisation générales concernant le VIH/sida et les médicaments utilisés, indiquant une éventuelle disposition de la population à participer à et soutenir des programmes d'intervention sanitaire.

## 5.1.2 IMPORTANCE DES 20 PREMIÈRES ENTITÉS

La prédominance d'entités telles que 'VIH', 'OMS (Organisation mondiale de la santé)', 'Nigéria' et divers médicaments antirétroviraux souligne les dimensions internationales et locales du discours sur le VIH/sida au Nigeria. La présence d'entités internationales comme l'Organisation mondiale de la santé dans le discours souligne l'influence des politiques et des lignes directrices internationales en matière de santé sur les pratiques et les perceptions régionales. La mention fréquente de médicaments antirétroviraux spécifiques indique une base de connaissances publiques qui pourrait être exploitée pour améliorer l'observance des régimes thérapeutiques antirétroviraux et assurer un accès adéquat à ces médicaments.

## 5.2 APERÇUS DE LA RÉPARTITION GÉOGRAPHIQUE

L'analyse de la carte thermique révèle des informations critiques sur les nuances géographiques du discours sur le VIH/sida au Nigeria. La concentration des discussions dans le centre et le sud-ouest du Nigeria, en particulier autour des centres urbains comme Bauchi, Jos, Ibadan et Enugu, suggère que ces zones sont des points focaux pour la sensibilisation au VIH/sida et possiblement des taux plus élevés de prévalence du VIH ou des défis de distribution de la TARV. L'activité moindre dans les zones du nord pourrait suggérer un niveau plus faible de discours public sur le VIH/sida, potentiellement en raison de raisons culturelles, sociales ou logistiques, ou cela pourrait refléter une lacune dans la collecte de données dans ces zones.

## 5.2.1 ESSENCES STRATÉGIQUES POUR LA DISTRIBUTION DE MÉDICAMENTS ANTIRÉTROVIRAUX

Les informations géographiques que la carte thermique fournit sont précieuses pour concevoir des schémas de distribution de médicaments antirétroviraux. Les régions ayant une forte intensité de discussion pourraient être prioritaires pour les interventions visant à exploiter l’engagement public existant et à répondre au besoin ou à la sensibilisation élevés. À l'inverse, les zones avec une faible intensité de discussion, en particulier dans les régions du nord, peuvent nécessiter des campagnes de sensibilisation ciblées et des investigations supplémentaires pour comprendre les raisons sous-jacentes du discours limité et des besoins potentiellement non satisfaits.

## 5.2.2 LIMITATIONS ET ORIENTATIONS FUTURES

Bien que l'étude utilise des approches innovantes de Geo-NLP pour extraire des informations précieuses de données textuelles non structurées, il existe des limitations inhérentes. Le recours aux médias sociaux et aux données d’actualité peut ne pas saisir pleinement les points de vue et les besoins des populations ayant un accès limité à Internet ou de celles qui ne participent pas au discours public en raison de la stigmatisation ou d’autres obstacles. Les recherches futures pourraient intégrer des sources de données supplémentaires, telles que l'engagement communautaire direct et les données des établissements de santé, afin de fournir une image plus complète du paysage de la distribution des médicaments antirétroviraux au Nigéria. Les résultats de l'étude soulignent également le potentiel d'intégration des connaissances du Géo-NLP avec d'autres flux de données, telles que les données épidémiologiques et d'infrastructure de soins de santé, afin de développer une approche multidimensionnelle de la planification et de la mise en œuvre des interventions de santé.

## 6 CONCLUSION

Cette étude a introduit une méthode révolutionnaire pour améliorer la distribution des médicaments antirétroviraux au Nigeria en employant le Geographic Natural Language Processing (Geo-NLP) pour analyser les données des réseaux sociaux et des actualités. Un modèle spécialisé de reconnaissance d'entités nommées (NER) a été créé pour trier les textes non structurés, révélant des schémas dans le discours public liés au VIH/sida et à la thérapie antirétrovirale. Les principales conclusions comprenaient l'identification des zones avec des discussions accrues et l'identification des sites potentiels pour des interventions de santé ciblées. L’étude a mis en évidence l’utilité de Geo-NLP dans l’élaboration des stratégies de santé publique et a souligné la richesse des médias sociaux et des nouvelles en tant que réservoirs de données. Malgré ses innovations, l'étude a également reconnu ses limites, en particulier le risque de négliger les démographies moins représentées. Elle a souligné la nécessité de combiner ces informations avec d'autres formes de données pour obtenir une image plus complète du paysage sanitaire, contribuant ainsi à la lutte mondiale contre l'épidémie de VIH/sida et faisant progresser la recherche en santé publique grâce à la coopération interdisciplinaire.

## RÉFÉRENCES

Conway, M., Hu, M., & Chapman, W. W. (2019). Recent Advances in Using Natural Language Processing to Address Public Health Research Questions Using Social Media and ConsumerGenerated Data. Yearbook of Medical Informatics, 28(01), 208–217. https://doi.org/10.1055/s-0039-1677918

Dirlikov, E., Jahun, I., Odafe, S. F., et al. (2021). Rapid Scale-up of an Antiretroviral Therapy Program Before and During the COVID-19 Pandemic — Nine States, Nigeria, March 31, 2019–September 30, 2020. MMWR. Morbidity and Mortality Weekly Report, 70(12), 421–426. https://doi.org/10.15585/mmwr.mm7012a3

Federal Ministry of Health. (2020). Nigeria Essential Medicines List 2020 7th Edition.

Gammino, V. M., Nuhu, A., Chenoweth, P., et al. (2014). Using Geographic Information Systems to Track Polio Vaccination Team Performance: Pilot Project Report. Journal of Infectious Diseases, 210(suppl 1), S98–S101. https://doi.org/10.1093/infdis/jit285

National Agency for the Control of AIDS (NACA). (2021). NATIONAL HIV AND AIDS STRATEGIC FRAMEWORK 2021-2025. https://www.naca.gov.ng/wp-content/uploads/2022/03/National-HIV-and-AIDS-Strategic-Framework-2021-2025-Final.pdf

Nikfarjam, A., Sarker, A., O'Connor, K., Ginn, R., & Gonzalez, G. (2015). Pharmacovigilance from social media: mining adverse drug reaction mentions using sequence labelling with word embedding cluster features. Journal of the American Medical Informatics Association, 22(3), 671–681. https://doi.org/10.1093/jamia/ocu041

Olutuase, V. O., Iwu-Jaja, C. J., Akuoko, C. P., Adewuyi, E. O., & Khanal, V. (2022). Medicines and vaccines supply chains challenges in Nigeria: a scoping review. BMC Public Health, 22(1), 11. https://doi.org/10.1186/s12889-021-12361-9
