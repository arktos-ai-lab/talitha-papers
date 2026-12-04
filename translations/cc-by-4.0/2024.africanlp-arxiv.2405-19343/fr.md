> Machine translation (fr) of "Luganda Speech Intent Recognition for IoT Applications" by John Trevor Kasule, Elvis Mugume, Sudi Murindanyi, Andrew Katumba, https://arxiv.org/abs/2405.19343, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Reconnaissance d'intention de parole en luganda pour les applications IoT

John Trevor Kasule, Elvis Mugume, Sudi Murindanyi, Andrew Katumba

**Affiliations**  
John Trevor Kasule & Elvis Mugume  
Department of Electrical and Computer Engineering  
Makerere University  
Kampala, Uganda  
  
Sudi Murindanyi  
Department of Computer Science,  
Makerere University  
Kampala, Uganda  
  
Andrew Katumba∗  
Department of Electrical and Computer Engineering  
Makerere University  
Kampala, Uganda  


## RÉSUMÉ

L'avènement de la technologie de l'Internet des objets (IoT) a suscité un intérêt massif pour les maisons intelligentes à commande vocale. Alors que de nombreux systèmes de maison intelligente à commande vocale sont conçus pour comprendre et prendre en charge des langues largement parlées comme l’anglais, les locuteurs de langues à faibles ressources comme le luganda peuvent avoir besoin de plus de soutien. Ce projet de recherche visait à développer un système de classification d'intention de parole en luganda pour des applications IoT afin d'intégrer les langues locales dans les environnements de maisons intelligentes. Le projet utilise des composants matériels tels que Raspberry Pi, Wio Terminal et les nœuds ESP32 comme microcontrôleurs. Le Raspberry Pi traite les commandes vocales en luganda, le Wio Terminal est un dispositif d'affichage et les nœuds ESP32 contrôlent les appareils IoT. L'objectif ultime de ce travail était de permettre le contrôle vocal en utilisant Luganda, ce qui a été accompli grâce à un modèle de traitement du langage naturel (NLP) déployé sur le Raspberry Pi. Le modèle NLP a utilisé les coefficients cepstraux de fréquence de Mel (MFCC) comme caractéristiques acoustiques et une architecture de réseau de neurones convolutifs (Conv2D) pour la classification de l'intention de parole. Un ensemble de données de commandes vocales en luganda a été constitué à cette fin et celui-ci a été rendu open-source. Ce travail aborde les défis de localisation et la diversité linguistique dans les applications IoT en intégrant des commandes vocales en luganda, permettant aux utilisateurs d'interagir avec des appareils domestiques intelligents sans maîtrise de l'anglais, en particulier dans les régions où les langues locales sont prédominantes.

## 1 INTRODUCTION

Les avancées technologiques rapides ont conduit à la prolifération des appareils intelligents et de l'Internet des objets (IoT) dans divers domaines. Les maisons intelligentes, en particulier, ont gagné en popularité significative, offrant commodité, efficacité et un contrôle accru des appareils et systèmes domestiques (Dinushika et al., 2019). Les systèmes de maisons intelligentes à commande vocale sont apparus comme un moyen pratique et intuitif d'interagir avec ces appareils à l'aide de commandes vocales (McTear et al., 2016). Ces systèmes répondent aux commandes vocales et doivent extraire l'intention de l'utilisateur de la commande pour être efficace, connue sous le nom de reconnaissance d'intention. L'intention est quelque chose que l'utilisateur veut faire, ce qui peut être quelque chose comme allumer les lumières, diminuer le volume ou augmenter la vitesse du ventilateur. La reconnaissance d'intention, une sous-tâche de la compréhension du langage parlé, vise à extraire le but de l'utilisateur dans une commande vocale (Desot et al., 2019). Cependant, la plupart des systèmes domestiques intelligents à commande vocale existants sont principalement conçus pour prendre en charge des langues notables telles que l'anglais, ce qui désavantage les utilisateurs de langues à faibles ressources. Dans des pays comme l'Ouganda, où l'anglais n'est pas largement parlé, les systèmes existants ne parviennent pas à répondre aux besoins et aux préférences de la population locale (Babirye et al., 2022), (Murindanyi et al., 2023). Ce travail aborde cette barrière linguistique en développant un système de classification de l'intention du discours pour le luganda, une langue bantoue importante et la langue maternelle du plus grand groupe ethnique de l'Ouganda, les Baganda (Kobusingye et al., 2023). De plus, il exploite la puissance de l'intelligence artificielle et des techniques d'apprentissage automatique pour permettre aux utilisateurs ougandais d'interagir avec des appareils domestiques intelligents en utilisant une langue locale, améliorant ainsi l'expérience utilisateur et l'accessibilité. Nous reconnaissons l'importance de la collecte de données, du prétraitement et du développement de modèles pour obtenir une classification précise et fiable de l'intention vocale. En collectant une quantité substantielle de données auprès de participants divers et en employant des techniques telles que l'utilisation de réseaux de neurones convolutifs (CNN), le travail vise à développer un modèle robuste et efficace capable de classer avec précision les commandes vocales liées à divers appareils et fonctions domestiques intelligents. Le travail explore les techniques de quantification de modèle post-formation pour choisir une taille de modèle appropriée pour le déploiement sur des appareils périphériques. En outre, le travail étend son champ d'application pour inclure l'intégration d'appareils IoT, permettant aux intentions de parole classées d'être traduites en commandes actionnables qui contrôlent les appareils intelligents correspondants. Cette intégration implique l'utilisation du protocole MQTT (Message Queuing Telemetry Transport), qui permet une communication fluide entre le Raspberry Pi et d'autres appareils IoT, tels que le Wio Terminal et les cartes ESP32. En permettant aux utilisateurs d'interagir avec leurs appareils intelligents dans leur langue maternelle, le travail vise à améliorer l'accessibilité, l'utilisabilité et la satisfaction globale de l'utilisateur dans l'automatisation domestique intelligente.

Les sections restantes sont organisées comme suit : la section deux discute des travaux connexes présentés dans des ressources privées, la section trois discute des contributions de l'article, et la section quatre décrit les méthodologies et les approches utilisées. La section cinq présente les résultats et les discussions, et la section six conclut l'article et suggère des travaux futurs.

## 2 TRAVAUX CONNEXES

Cette section explore la reconnaissance d'intention vocale dans les applications IoT, en se concentrant sur deux méthodologies clés : la parole directe vers l'intention et la parole vers texte vers intention. La méthode directe, mise en avant par le travail de Buddhika et al. (Buddhika et al., 2018), utilise les coefficients cepstraux de fréquence de Mel (MFCC) et les spectrogrammes de Mel pour classer avec précision l'intention vocale en Sinhala à l'aide d'un réseau de neurones, démontrant l'importance de l'ingénierie des caractéristiques audio. Des recherches complémentaires de Yang et al. (Yang et al., 2020) montrent que les CNN excellent dans la classification des commandes vocales, surpassant les modèles de réseaux de neurones traditionnels en traitant efficacement diverses commandes vocales. Alternativement, l'approche parole vers texte vers intention, améliorée par plusieurs modèles de reconnaissance automatique de la parole (ASR) pré-entraînés présentés dans différentes publications, par exemple, le travail réalisé par Mohamed & Thayasivam (Mohamed & Thayasivam, 2022), transcrit la parole en texte avant l'extraction de l'intention, relevant le défi de la propagation des erreurs de l'ASR à la compréhension du langage naturel (NLU). Cette méthode améliore la reconnaissance dans des environnements à ressources limitées, mettant en avant les avancées technologiques de la reconnaissance d'intention vocale qui répondent à diverses applications IoT. La méthode de bout en bout, proposée par Lugosch et al. (Lugosch et al., 2019), vise une cartographie directe de la parole vers l'intention, nécessitant des données spécifiques au domaine importantes mais offrant une solution unifiée qui contourne les inexactitudes de l'ASR. Le choix entre ces approches dépend de l'application spécifique et des ressources disponibles.

Plusieurs ressources précieuses sont apparues dans le paysage des ensembles de données sur la compréhension de la langue parlée (SLU), chacune contribuant au développement et à l'évaluation des systèmes SLU. Parmi celles-ci, on trouve le système d'information sur les voyages aériens (ATIS) Hemphill et al. (1990), un jeu de données audio avec 17 intentions liées à la planification de voyages aériens. Le jeu de données Snips SLU est une autre ressource accessible au public englobant les langues anglaise et française avec seulement environ 7 intentions. Des efforts récents ont été déployés pour constituer des jeux de données plus étendus pour les tâches de compréhension de la langue parlée de bout en bout, tels que les jeux de données Fluent Speech Commands (FSC) de Lugosch et al. (2019) avec 31 intentions, A Spoken Language Understanding Resource Package (SLURP) de Bastianelli et al. (2020) avec environ 18 domaines, et Spoken Task Oriented Semantic Parsing (STOP) de Tomasello et al. (2022). Ces ensembles de données ont contribué de manière significative à l'avancement de la technologie SLU, en particulier dans le domaine des assistants personnels.

Des travaux ont également été réalisés dans le domaine de la reconnaissance des intentions vocales pour les maisons intelligentes. Dans M.K.M et coll. (2018), M.K.M et coll. présentent un prototype de domotique intelligente qui utilise le traitement du langage naturel et l’apprentissage automatique, permettant le fonctionnement d’appareils à commande vocale, y compris les lumières, les portes et les ventilateurs, par le biais d’une unité centrale de traitement humanoïde interactive. Kumar et al. Kumar et al. (2019) présentent un système d'automatisation domestique intelligente employant le traitement du langage naturel (NLP) et des solutions cloud IoT pour le contrôle à distance et sécurisé de la maison intelligente. Cette infrastructure utilise des protocoles de communication pour intégrer les commandes sonores ou vocales de l'utilisateur transmises à divers appareils. L'article propose un prototype illustrant les appareils et capteurs commandés par la voix, offrant une approche efficace et sécurisée pour le contrôle de la maison intelligente grâce aux solutions NLP et cloud IoT. Dans Reshamwala et al. (2021), Reshamwala et al. proposent un système d'automatisation domestique basé sur l'IoT utilisant 2 dispositifs matériels, des capteurs et des applications logicielles comme Google Firebase pour le contrôle complet de la maison intelligente. Ce système permet le contrôle à distance des appareils via une application mobile depuis n'importe où dans le monde et intègre des commandes vocales via le système Voice Assistant de Google.

## 3 CONTRIBUTION DE L'ARTICLE

Notre travail aborde les lacunes dans la classification des intentions en luganda pour le contrôle des appareils IoT, y compris l'absence d'un ensemble de données de commandes vocales en luganda et d'un modèle de classification préliminaire. Nous développons une application IoT qui reconnaît avec précision les commandes vocales en luganda, en nous concentrant sur les régions où le luganda est largement parlé. Contrairement aux articles existants qui se concentrent souvent sur des solutions IoT basées sur le cloud, notre approche est localisée, déployant des modèles de NLP sur des nœuds Raspberry Pi et Wio Terminal pour une automatisation intelligente de la maison efficace, même dans les zones à connectivité Internet limitée. De plus, notre travail offre une mise en œuvre IoT complète, couvrant la conception du modèle, le déploiement et l'intégration avec les appareils IoT, comblant les lacunes de la littérature antérieure. Nous avons constitué un ensemble de données de commandes vocales en luganda avec 20 intentions distinctes, et cet ensemble de données a été rendu open source et peut être consulté à ce DOI. Notre intégration des technologies NLP et IoT sur les nœuds Raspberry Pi et ESP32 fournit un moyen intuitif de contrôler les appareils à l'aide de commandes en langage local. Tout en offrant des performances de pointe dans les tâches de compréhension de la langue parlée, la méthodologie de conversion parole-texte-intention utilise des modèles de reconnaissance automatique de la parole (ASR) qui exigent des ressources de calcul importantes malgré leur disponibilité immédiate. Cette exigence peut poser des défis significatifs lors du déploiement de tels modèles sur des appareils à ressources limitées comme le Raspberry Pi et le Wio Terminal. Cette limitation souligne la nécessité d'une approche sur mesure qui prend en compte à la fois les contraintes de calcul du matériel et les exigences spécifiques du domaine de la langue luganda. De plus, les performances de ces modèles ASR pourraient ne pas être optimales pour les applications dans le domaine des intentions vocales de Luganda, en particulier dans le contexte de la domotique intelligente. Par conséquent, inspirés par des travaux précédents, nous nous sommes concentrés sur l'approche de la parole à l'intention, en utilisant les MFCC comme caractéristiques acoustiques et les CNN pour améliorer les performances du modèle dans les environnements IoT en temps réel. Les techniques d'augmentation améliorent la robustesse du modèle, et les techniques de quantification du modèle optimisent l'utilisation de la mémoire pour un déploiement réussi sur les appareils périphériques, en accord avec les objectifs de notre travail.

## 4 MÉTHODOLOGIE

## 4.1 COLLECTE DES DONNÉES

Le processus de collecte de données pour ce projet de recherche impliquait deux étapes principales. Tout d'abord, une liste d'énoncés pour chaque intention a été rassemblée. Ensuite, l’ensemble de données a été recueilli par le biais du crowd-sourcing, qui impliquait le recrutement de plusieurs personnes pour enregistrer les énoncés. Les intentions ont été identifiées sur 2 emplacements : action, appareil. Les appareils domestiques intelligents et leurs intentions associées pris en compte lors de la collecte de l’ensemble de données sont présentés dans le tableau 1.

Chacun des 20 objectifs peut avoir plusieurs transcriptions pour tenir compte des variations dans les expressions du langage naturel. Par exemple, l'intention "allumer les lumières" en Luganda pourrait inclure des transcriptions comme "saako ettaala", "ntelaako ettaala", "ettaala gyitekeeko", et bien d'autres. Les données ont été recueillies à l’aide de smartphones, capturant des enregistrements audio dans divers formats tels que.wav,.aac et.m4a. Tous les fichiers audio ont été convertis au format .wav 16KHz pour assurer la cohérence en utilisant ffmpeg, un outil de traitement audio. Au total, 10 200 fichiers audio ont été recueillis auprès de 81 participants (43 hommes et 38 femmes, âgés de 20 à 25 ans), répartis en trois ensembles : 8 127 pour la formation, 1 068 pour les tests et 1 005 pour la validation. Une attention particulière a été accordée à l'ensemble de test, en s'assurant que les fichiers audio utilisés pour cet ensemble ont été enregistrés à partir de 7 locuteurs (4 hommes et 3 femmes), et qu'aucun d'entre eux n'est apparu dans l'ensemble d'entraînement. Cela a été fait pour simuler des scénarios du monde réel où le modèle pourrait rencontrer des locuteurs inconnus lors du déploiement, évaluant ainsi la robustesse du modèle. Ce jeu de données a été rendu public sur Harvard Dataverse à ce DOI en tant que Luganda Voice Commands Dataset.

Tableau 1: Intentions et actions pour les appareils domotiques

p04-01.png

## 4.2 PRÉPARATION DES DONNÉES

Le prétraitement des données impliquait le traitement du signal audio, l’augmentation des données et l’extraction des fonctionnalités, avec des expériences distinctes menées pour le Wio Terminal et le Raspberry Pi. Le processus d'augmentation des données a été mis en œuvre pour élargir l'ensemble de données d'entraînement, en fournissant de nouvelles variations et des scénarios réalistes à partir desquels le modèle peut apprendre. Cette fonction prenait le signal original en entrée et renvoyait le signal original avec deux versions augmentées : l'une avec du bruit blanc ajouté et l'autre avec une mise à l'échelle de la hauteur tonale appliquée. Les caractéristiques MFCC ont ensuite été extraites de l'audio brut. Les expériences impliquaient l'extraction de caractéristiques à partir des données audio augmentées et non augmentées. Pour le Wio Terminal, 10 caractéristiques ont été extraites pour évaluer l'impact de la dimensionnalité des caractéristiques, tandis que pour le Raspberry Pi, deux ensembles de caractéristiques ont été utilisés : 10 MFCC et 13 MFCC.

## 4.3 DÉVELOPPEMENT DU MODÈLE

Cette étude a utilisé des CNNs pour développer le modèle de classification d'intention de parole en Luganda en utilisant les caractéristiques MFCC extraites. L'architecture du modèle, les hyperparamètres et le processus d'entraînement ont été ajustés pour maximiser la précision de validation en utilisant un rappel EarlyCallback avec une patience de 20. L'architecture du modèle était telle qu'indiquée à la figure 1.

Deux variations d'architectures de modèles CNN ont été utilisées. Le premier incluait plusieurs couches Conv2D suivies de couches BatchNormalization et Max-Pooling. Il incluait un Global Max Pooling, des couches de dropout et denses. Une fonction d'activation softmax a été appliquée à la couche de classification, transformant la sortie de la couche dense précédente en une distribution de probabilité sur les différentes classes. Dans une architecture modifiée, la couche de Flattening a remplacé la couche de Global Max Pooling, remodelant la sortie en un vecteur à 1 dimension avant de l'alimenter dans les couches suivantes. Les deux architectures ont été entraînées et évaluées en utilisant les ensembles respectifs de caractéristiques audio. Le choix des modèles pour le terminal Wio et le Raspberry Pi était basé sur des expériences détaillées dans la sous-section suivante (4.4).

p04-02.png

Figure 1 : Architecture du modèle

## 4.4 EXPÉRIENCES

Nous avons mené des expériences pour identifier la meilleure architecture de modèle et les meilleures techniques d'augmentation de données pour le déploiement sur le terminal Wio et le Raspberry Pi. Quatre expériences (A-D) ont été réalisées pour le Wio Terminal et huit (1-8) pour le Raspberry Pi. Les expériences A et B pour le Wio Terminal et 1 et 2 pour le Raspberry Pi ont évalué des modèles entraînés avec et sans augmentation de données, en utilisant 10 MFCC avec une couche Global Max Pooling. Les expériences C et D pour le Wio Terminal et 3 et 4 pour le Raspberry Pi les ont reproduites, mais ont utilisé une couche d'aplatissement au lieu de Global Max Pooling. Les expériences 5 et 6 pour le Raspberry Pi ont été explorées en utilisant 13 MFCC, avec et sans augmentation des données. Enfin, les expériences 7 et 8 ont été examinées à l'aide d'une couche d'aplatissement avec 13 MFCC, toujours avec et sans augmentation de données. Le modèle optimal a été choisi pour la quantification pour chaque mode de déploiement.

## 4.5 DÉPLOIEMENT DU MODÈLE

Les meilleurs modèles du processus de quantification pour le déploiement sur le terminal Wio et le Raspberry Pi ont été déployés sur les périphériques correspondants.

## 4.5.1 DÉPLOIEMENT SUR LE WIO TERMINAL

Le modèle a été converti au format TensorFlow Lite avec quantification int8 et transformé en fichier.h pour les sketches Arduino. Le microphone du Wio Terminal a capturé l'audio, et le calcul des MFCC a été appliqué pour extraire les caractéristiques pertinentes. L'inférence a été effectuée sur les caractéristiques et les résultats ont été affichés à l'écran. Cependant, en raison des limitations de traitement de la carte, elle ne pouvait pas supporter à la fois le modèle et les capacités WiFi, nous avons donc opté pour le Raspberry Pi pour poursuivre les objectifs d'intégration IoT.

## 4.5.2 DÉPLOIEMENT DE LA RASPBERRY PI

Nous avons déployé le modèle de classification d'intention sur un Raspberry Pi pour l'inférence en temps réel et l'intégration dans le système de maison intelligente. Des extraits audio ont été capturés à 16000KHz à l'aide de reSpeaker 2-Mics Pi HAT, suivis de l'extraction des caractéristiques pour la classification de l'intention de la parole. Lors de la classification, les commandes ont été diffusées aux appareils IoT, permettant le fonctionnement des appareils à commande vocale en Luganda.

## 4.6 INTÉGRATION IOT

Le système de classification de l’intention de la parole de Luganda a été intégré aux appareils IoT dans l’environnement de la maison intelligente. Le processus impliquait la connexion de plusieurs appareils via une connexion Wi-Fi fournie par un smartphone. Le Raspberry Pi était le hub central pour le traitement et la distribution des commandes inférées aux appareils IoT respectifs. Le protocole MQTT a été utilisé pour une transmission de messages efficace et fiable. Après avoir inféré l'intention de parole, le Raspberry Pi a envoyé la commande correspondante aux appareils IoT en utilisant le protocole MQTT. Il a publié la commande dans le topic appelé rpi/broadcast, auquel les cartes ESP32 et le Wio Terminal sont abonnés. Le Raspberry Pi a également déduit le niveau de confiance avec lequel la prédiction a été faite. Si le niveau de confiance est inférieur à 75%, il utilise un identifiant de client unique pour s'identifier sur le réseau et utilise des callbacks pour recevoir les messages MQTT. Lors de la réception d'une commande, la carte respective interprète le message et exécute des commandes sur son écran, fournissant un retour en temps réel à l'utilisateur. Chaque carte ESP32 utilise un identifiant de client unique pour s'identifier sur le réseau et utilise des callbacks pour recevoir les messages MQTT. À la réception d'une commande, la carte respective interprète le message et exécute l'action correspondante sur le dispositif IoT. Lors de la démonstration de la maison intelligente, nous avons utilisé des appareils simples pour mettre en valeur tous les éléments de la maison. Ces dispositifs comprenaient une alarme: buzzer, une porte: servomoteur, ventilateur: moteur à courant continu, lumières: ampoules solaires, caméra: LED bleue, télévision: LED jaune et réfrigérateur: LED rouge.

p05-01.png

Figure 2 : Affichage de l'inférence sur le Wio Terminal

Une évaluation a été effectuée pour évaluer le rendement du système de classification de l'intention vocale de Luganda. Le système a bien fonctionné dans des environnements à faible bruit, avec des prédictions précises du modèle et des niveaux de confiance plus élevés. Il a fait preuve d'équité dans l'exactitude entre les genres des différents locuteurs. Cependant, il a rencontré des difficultés avec les locuteurs non-fluents en raison des variations de prononciation et d'accents.

## 5 RÉSULTATS

## 5.1 WIO TERMINAL

La méthodologie a consisté à entraîner le modèle pour le déployer sur le terminal Wio, ce qui a impliqué 4 expériences telles que présentées dans la section 4.4. Les résultats de cette phase d'entraînement sont présentés dans le Tableau 2, qui met en évidence les résultats des expériences A à D. Le Tableau 3 montre les résultats obtenus après quantification du modèle pour le déploiement sur le Wio Terminal.

Tableau 2 : Résultats des expériences d'extraction de données et de développement de modèles pour le Wio Terminal

p06-01.png

Tableau 3 : Résultats de la quantification du modèle : Wio Terminal

p06-02.png

L'expérience B, qui a utilisé l'augmentation avec 10 MFCC et l'architecture Global Max Pooling, a atteint l'exactitude la plus élevée de 87,08 % et une faible valeur de perte de 0,5252. Ces résultats ont démontré que cette configuration capturait et généralisait efficacement les modèles de données, ce qui la rendait adaptée aux scénarios du monde réel. Par conséquent, nous avons sélectionné le modèle de l'expérience B pour la quantification, en nous attendant à ce qu'il maintienne une exactitude élevée tout en réduisant la taille du modèle et les exigences de calcul. Les expériences de quantification sur le Wio Terminal ont révélé un compromis prometteur entre la taille du modèle et l'exactitude. La méthode de quantification int8 s'est révélée particulièrement efficace, réduisant la taille du modèle de 90,954 % tout en maintenant une exactitude raisonnable à 84,55 %. Cette méthode a permis une gestion efficace des ressources, ce qui en fait un choix approprié pour le déploiement sur le Wio Terminal.

## 5.2 RASPBERRY PI

Les résultats d'entraînement du modèle Raspberry Pi, comprenant les expériences 1 à 8, sont résumés dans le tableau 4. De plus, le Tableau 5 illustre les effets de diverses techniques de quantification sur la taille du modèle et la précision.

Les résultats montrent que les modèles avec Global Max Pooling ont systématiquement surpassé ceux avec des couches d'aplatissement, l'Expérience 2 atteignant une exactitude de 87,08 % contre 80,43 % pour l'Expérience 4 avec le même nombre de caractéristiques. L'augmentation des données a également systématiquement amélioré la précision. Par exemple, l'expérience 2 avec augmentation a atteint une exactitude de 87,08 %, tandis que l'expérience 1 sans augmentation a atteint 84,64 % sur le même ensemble de caractéristiques. Il est également observé que les modèles avec 13 MFCC ont généralement surpassé ceux avec 10. L'expérience 6, avec 13 MFCC et augmentation, a obtenu un score de 87,36%, tandis que l'expérience 2, avec 10 MFCC et augmentation, a atteint 87,08%. On peut donc conclure que les modèles avec Global Max Pooling, augmentation de données et 13 MFCCs donnent la meilleure configuration pour une bonne performance.

Ces informations ont guidé notre approche du remplissage des slots, où la couche Global Max Pooling et 13 MFCC avec augmentation des données ont été utilisés pour classer les performances du modèle en fonction des slots d’action et d’objet. Le modèle a atteint une exactitude de 94,29 % pour le champ Action et de 91,85 % pour le champ Objet, démontrant une exactitude élevée dans la classification des actions et des objets.

Tableau 4 : Résultats des expériences d'extraction de données et de développement de modèle : Raspberry Pi

p07-01.png

p07-02.png

Figure 3 : Matrice de confusion pour l'expérience 6

Par conséquent, le modèle de l'expérience 6 et le modèle de remplissage de slots ont été sélectionnés pour une analyse plus approfondie. En temps réel, le remplissage de slots peut créer de nouvelles combinaisons d'intentions, telles que "lights decrease" à partir des sorties d'objet et de slot, "lights" et "decrease", respectivement, qui peuvent ne pas exister dans le jeu de données original ou être prises en charge dans l'intégration matérielle. L'expérience 6, en revanche, a utilisé une approche à sortie unique, atteignant une exactitude de 87,36 % et une faible valeur de perte de 0,6486. Elle a permis un suivi efficace des niveaux de confiance, assurant la cohérence et la fiabilité dans les applications en temps réel, et a empêché la création de nouvelles intentions lors du déploiement. Compte tenu de sa forte performance et de ses avantages, l'expérience 6 a été choisie pour une analyse plus approfondie dans le contexte de la quantification du modèle, et les résultats sont présentés dans le tableau 5. La technique de quantification par défaut a réduit la taille du modèle à 183,859 Ko, en maintenant une exactitude de 87,36 %. La technique Float16 a encore réduit la taille à 99,211 Ko sans perte d'exactitude. La technique d'optimisation de la taille a produit le modèle le plus petit, d'une taille de 58,805 Ko, soit une réduction de 90,91 %, et a légèrement amélioré l'exactitude pour atteindre 87,73 %. Compte tenu des contraintes de ressources et de mémoire du Raspberry Pi, le modèle optimisé en taille a été choisi pour le déploiement en raison de son équilibre entre la réduction de taille et l'amélioration de l'exactitude. Ce modèle a été déployé pour l'inférence en temps réel sur le Raspberry Pi, assurant des prédictions efficaces et fiables avec une précision raisonnable.

Tableau 5 : Résultats de l'optimisation du modèle

p08-01.png

## CONCLUSION

Cette recherche fait significativement progresser la reconnaissance d'intention de parole en luganda pour les applications IoT. Il introduit un jeu de données crucial de commandes vocales Luganda et utilise les MFCC pour une extraction efficace de caractéristiques. Diverses architectures CNN et techniques d'augmentation de données améliorent l'exactitude du modèle. De plus, le modèle a été optimisé pour un déploiement sur des appareils à ressources limitées grâce à la quantification, garantissant une exactitude et une fiabilité élevées pour une intégration transparente avec les appareils IoT. Cependant, nos efforts continus sont axés sur le développement d'un système de détection de mot d'activation en temps réel. Cette addition améliorera les interactions utilisateur en permettant des commandes vocales mains libres, rendant les appareils IoT encore plus accessibles et conviviaux. Ce travail contribue à l'expérience IoT pour les utilisateurs parlant luganda, améliorant les expériences utilisateur et l'accessibilité dans les maisons intelligentes. Il comble les barrières linguistiques, permettant un IoT intégré dans divers contextes. Nous avons rendu notre ensemble de données de commandes vocales en luganda open source, ce qui pourrait contribuer de manière significative au développement de technologies similaires et assurer la reproductibilité des résultats. Les travaux futurs peuvent explorer le support multilingue et les techniques avancées d'apprentissage automatique pour d'autres améliorations. Nous prévoyons également d'intégrer notre travail à des cadres établis pour la compréhension de la langue parlée en contexte de langues peu dotées, comme le cadre ESPNet, afin que notre recherche sur le luganda ne reste pas une entreprise isolée mais s'inscrive dans une initiative plus large, pilotée par la communauté.

## REMERCIEMENTS

Nous exprimons notre plus profonde gratitude au laboratoire de recherche et d'innovation Marconi de l'université Makerere pour leur généreux financement et la mise à disposition des ressources pour notre projet.

## Notes

∗ Auteur correspondant

1 https://mqtt.org/

2 https://www.seeedstudio.com/Wio-Terminal-p-4509.html

3 https://ffmpeg.org/

4 https://dataverse.harvard.edu/

5 https://marconilab.org/

## RÉFÉRENCES

Claire Babirye, Joyce Nakatumba-Nabende, Andrew Katumba, Ronald Ogwang, Jeremy Tusubira Francis, Jonathan Mukiibi, Medadi Ssentanda, Lilian D Wanzare, and Davis David. Building text and speech datasets for low resourced languages: A case of languages in east africa. In 3rd Workshop on African Natural Language Processing, 2022. URL https://openreview.net/forum?id=SO-U99z4U-q.

Emanuele Bastianelli, Andrea Vanzo, Pawel Swietojanski, and Verena Rieser. Slurp: A spoken language understanding resource package, 2020.

D. Buddhika, R. Liyadipita, S. Nadeeshan, H. Witharana, S. Javasena, and U. Thayasivam. Domain specific intent classification of sinhala speech data. In 2018 International Conference on Asian Language Processing (IALP), pp. 197–202, Nov. 2018. doi: 10.1109/IALP.2018.8629103.

T. Desot, F. Portet, and M. Vacher. Towards end-to-end spoken intent recognition in smart home. In 2019 International Conference on Speech Technology and Human-Computer Dialogue (SpeD), pp. 1–8, 2019. doi: 10.1109/SPED.2019.8906584.

T. Dinushika, L. Kavmini, P. Abeyawardhana, U. Thayasivam, and S. Jayasena. Speech command classification system for sinhala language based on automatic speech recognition. In 2019 International Conference on Asian Language Processing (IALP), pp. 205–210, 2019. doi: 10.1109/IALP48816.2019.9037648.

Charles T. Hemphill, John J. Godfrey, and George R. Doddington. The ATIS spoken language systems pilot corpus. In Speech and Natural Language: Proceedings of a Workshop Held at Hidden Valley, Pennsylvania, June 24-27,1990, 1990. URL https://aclanthology.org/H90-1021.

Belinda Marion Kobusingye, Ankunda Dorothy, Joyce Nakatumba-Nabende, and Ggaliwango Marvin. Explainable machine translation for intelligent e-learning of social studies. In 2023 7th International Conference on Trends in Electronics and Informatics (ICOEI), pp. 1066–1072, 2023. doi: 10.1109/ICOEI56765.2023.10125599.

S. Kumar, S. Benedict, and S. Ajith. Application of natural language processing and iotcloud in smart homes. In 2019 2nd International Conference on Intelligent Communication and Computational Techniques (ICCT), pp. 20–25, 2019. doi: 10.1109/ICCT46177.2019.8969066.

Loren Lugosch, Mirco Ravanelli, Patrick Ignoto, Vikrant Singh Tomar, and Yoshua Bengio. Speech model pre-training for end-to-end spoken language understanding, 2019. URL https://arxiv.org/abs/1904.03670.

Michael McTear, Zoraida Callejas, and David Griol. The conversational interface: Talking to smart devices. Springer International Publishing, January 2016. ISBN 9783319329659. doi: 10.1007/978-3-319-32967-3.

M.K.M, K.B. Mukesh Kumar, L. Sharma, M.Z. Sayeed Pasha, and K.H.D. An interactive voice controlled humanoid smart home prototype using concepts of natural language processing and machine learning. In 2018 3rd IEEE International Conference on Recent Trends in Electronics, Information & Communication Technology (RTEICT), pp. 1537–1546, 2018. doi: 10.1109/RTEICT42901.2018.9012359.

Isham Mohamed and Uthayasanker Thayasivam. Low resource multi-asr speech command recognition. In 2022 Moratuwa Engineering Research Conference (MERCon), pp. 1–6, 2022. doi: 10.1109/MERCon55799.2022.9906230.

Sudi Murindanyi, Brian Afedra Yiiki, Andrew Katumba, and Joyce Nakatumba-Nabende. Explainable machine learning models for swahili news classification. In Proceedings of the 2023 7th International Conference on Natural Language Processing and Information Retrieval, pp. 12–18, 2023.

T. Reshamwala, C. Shah, and S. Naik. Computerization in home: Change in way of life. In 2021 Second International Conference on Smart Technologies in Computing, Electrical and Electronics (ICSTCEE), pp. 1–6, 2021. doi: 10.1109/ICSTCEE54422.2021.9708568.

Paden Tomasello, Akshat Shrivastava, Daniel Lazar, Po-Chun Hsu, Duc Le, Adithya Sagar, Ali Elkahky, Jade Copet, Wei-Ning Hsu, Yossi Adi, Robin Algayres, Tu Ahn Nguyen, Emmanuel Dupoux, Luke Zettlemoyer, and Abdelrahman Mohamed. Stop: A dataset for spoken task oriented semantic parsing, 2022.

Xuebin Yang, Hongzhi Yu, and Lei Jia. Speech recognition of command words based on convolutional neural network. In 2020 International Conference on Computer Information and Big Data Applications (CIBDA), pp. 465–469, 2020. doi: 10.1109/CIBDA50819.2020.00110.
