> Machine translation (fr) of "FFR V1.0: Fon-French Neural Machine Translation" by Bonaventure F. P. Dossou, Chris C. Emezue, https://arxiv.org/abs/2003.12111, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## FFR V1.0 : TRADUCTION AUTOMATIQUE NEURONALE FON-FRANÇAIS

Bonaventure F. P. Dossou, Chris C. Emezue

**Affiliations**  
Bonaventure F. P. Dossou & Chris C. Emezue  
Department of Theories of Functions and Approximations  
Kazan (Volga) Federal University  
Kazan, Russian Federation  


## 1 INTRODUCTION

L’Afrique a la plus grande diversité linguistique au monde (Bendor-Samuel, J., 2017). En raison de l'importance de la langue pour la communication, et de l'importance des modèles de traduction automatique fiables, puissants et précis dans la communication interculturelle moderne, il y a eu (et il y a encore) des efforts pour créer des modèles de traduction de pointe pour les nombreuses langues africaines. Cependant, les faibles ressources, les complexités diacritiques et tonales des langues africaines sont des problèmes majeurs auxquels le TALN africain est confronté aujourd'hui. Le FFR est une étape majeure vers la création d’un modèle de traduction robuste du fon, une langue tonale à très faibles ressources, vers le français, pour la recherche et l’usage public. Dans cet article, nous décrivons notre projet pilote : la création d'un grand corpus en croissance pour les traductions fon-français et notre modèle FFR v1.0, entraîné sur ce jeu de données. L'ensemble de données et le modèle sont mis à la disposition du public.

## 2 MOTIVATION

La sélection de la langue Fon pour ce projet pilote est guidée par le fait que non seulement le Fon est l'une des principales langues parlées par les autochtones du Bénin, mais qu'il appartient également au groupe des langues nigéro-congolaises, avec lesquelles il partage des similitudes tonales et analytiques, le plus grand groupe de langues africaines comprenant des langues largement parlées comme l'Igbo, le Hausa, le Yoruba et le Swahili (Greenberg, 1948). Le français a été choisi parce que c'est la langue européenne parlée officiellement par les natifs de Fon et les deux langues contiennent des diacritiques. Par conséquent, un modèle de traduction automatique qui réussit pour le fon-français peut être entraîné (avec apprentissage par transfert) sur l’autre grand groupe de langues africaines du Niger-Congo et les langues européennes.

## 3 TRAVAUX CONNEXES

Il est important de noter que le mouvement visant à promouvoir le TAL africain dure depuis un certain temps, avec l'émergence d'organisations et de communautés en ligne comme Deep Learning Indaba, BlackinAI et, la plus inspirante pour cet article, Masakhane, une communauté en ligne axée sur la mise en relation et le développement de chercheurs en traduction automatique (TA) sur les langues africaines qui ont tous apporté des contributions significatives à la TA sur certaines langues africaines. Kevin Degila, un membre de la communauté, a travaillé sur un modèle de traduction anglais-fon.

## 4 PROJET FFR V1.0

## 4.1 Jeu de données FFR

Nous avons créé le FFR Dataset comme un projet visant à compiler un corpus important et croissant de phrases Fon-françaises nettoyées pour la traduction automatique et d'autres projets de recherche liés au TALN. Comme les données d'entraînement sont cruciales pour les hautes performances d'un modèle d'apprentissage automatique, nous espérons faciliter les recherches futures sur la langue Fon en rendant nos données disponibles à des fins de recherche. Les principales sources pour la création de FFR Dataset étaient:

1. JW300 - http://opus.nlpl.eu/JW300.php (24,60 % du jeu de données FFR)

2. BeninLanguages - https://beninlangues.com/ (75,40 % du jeu de données FFR)

JW300 est un corpus parallèle de plus de 300 langues avec environ 100 mille phrases parallèles par paire de langues en moyenne. BeninLanguages contient (en français et fon) des mots de vocabulaire, des expressions courtes, de petites phrases, des phrases complexes, des proverbes et des versets bibliques: Genèse 1 - Psaume 79.

L'analyse tabulaire présentée dans le tableau 1 ci-dessous permet de se faire une idée de la gamme de longueurs de mots pour les phrases de l'ensemble de données FFR. Le nombre maximal de mots pour les phrases en fon, max−fon, est de 109, tandis que celui des phrases en français, max −fr, est de 111. Cela montre que le jeu de données FFR est principalement constitué de phrases très courtes contenant 1 à 5 mots, mais contient en même temps certaines phrases de longueur moyenne à longue, atteignant ainsi la variété souhaitée du jeu de données.

Tableau 1 : Analyse des phrases dans le jeu de données FFR

p02-01.png

Le jeu de données FFR et la documentation officielle, avec plus d'informations sur l'ensemble de données, qui n'ont pas pu être détaillées ici en raison de la limite de page, peuvent être trouvés à l'adresse https://github.com/bonaventuredossou/ffr-v1/tree/master/FFR-Dataset. Le jeu de données FFR contient actuellement 117 029 mots et phrases parallèles Fon-français, que nous avons utilisés pour entraîner le modèle FFR v1.0.

## 4.2 MODÈLE FFR V1.0

## 4.2.1 PRÉPARATION DES DONNÉES

Notre effort antérieur d'analyse préalable des phrases en fon, qui a révélé que différents accents sur les mêmes mots affectaient leurs significations comme le montrent les phrases #2 et #3 du Tableau 4, a rendu nécessaire la conception de notre propre stratégie pour encoder les diacritiques des langues fon ainsi : nous avons encodé les mots avec leurs différents accents, au lieu de la norme par défaut, qui supprimait tous les accents.

Tableau 2 : Nombre d'échantillons (phrases) pour l'entraînement FFR

p02-02.png

## 4.2.2 STRUCTURE DU MODÈLE

En résumé, le modèle FFR repose sur la configuration encodeur-décodeur (Brownlee, 2017 ; Tensorflow, 2020). Nos encodeurs et décodeurs sont constitués de couches récurrentes d'unités rectifiées à grille (GRU) de 128 dimensions, avec une couche de plongement lexical de dimension 512. L'encodeur transforme une phrase source en un vecteur de contexte de longueur fixe et le décodeur apprend à interpréter la sortie du vecteur encodé en maximisant la probabilité d'une traduction correcte donnée une phrase source. Nous avons également appliqué un modèle d'attention de 30 dimensions (Sutskever, Ilya et al., 2014 ; Bahdanau et al., 2015 ; Lamba, 2020) afin d'aider le modèle à apprendre sur quels mots porter attention et faire des traductions contextuelles et correctes. Le code du modèle a été mis en open source sur GitHub.

## 4.2.3 PREMIERS RÉSULTATS ET DÉCOUVERTES

Tableau 3 : Scores globaux BLEU et GLUE sur les échantillons de test FFR v1.0

p03-01.png

Nous avons entraîné le modèle avec et sans encodage diacritique. Comme le montre le Tableau 3, notre encodage diacritique a grandement amélioré les performances du modèle FFR sur les métriques BLEU et GLUE (une modification de la métrique BLEU introduite par Google). Cela montre vraiment l'importance des diacritiques dans nos structures et significations de langues africaines et donc la nécessité de construire des modèles qui peuvent les interpréter très bien.

Tableau 4 : Prédictions et scores des phrases

p03-02.png

Le tableau 4 montre des traductions d'intérêt issues du modèle FFR, illustrant la difficulté de prédire les mots Fon qui portent des significations différentes avec des accents différents. Alors que notre modèle a bien prédit pour #0 et #1, il a mal placé les significations pour #2 et #3.

CMS(similarité de contexte et de sens) : Nous avons découvert que le modèle FFR v1.0 était capable de fournir des prédictions qui, bien que différentes de la cible, étaient similaires en contexte à la cible, comme on peut le voir dans la phrase #4. Cela nous a amenés à développer la métrique CMS : nous avons envoyé les phrases source et cible à cinq locuteurs natifs Fon-français, et leur avons demandé de noter de 0 à 1 la similarité de sens contextuel des prédictions avec les phrases source et cible. Ensuite, nous avons pris la moyenne de leurs évaluations comme score CMS pour chacune des prédictions du modèle telles qu'indiquées dans la phrase #4 du Tableau 4.

Nous avons également découvert qu'il existait des cas, par exemple la phrase #5, où la cible était incorrecte, mais où le modèle était capable de prédire une traduction correcte.

Bien que la métrique CMS soit brute pour le moment, nous pensons qu'il y a un potentiel à l'explorer davantage: cela pourrait éclairer davantage la mesure de la performance d'un modèle de traduction pour ces langues africaines tonales, ainsi que la performance de traduction hors vocabulaire.

Le modèle FFR est un projet pilote et il y a une marge de progression à explorer avec l'ajustement de différentes architectures, schémas d'apprentissage et l'apprentissage par transfert pour la version 2.0 du modèle FFR.

## RÉFÉRENCES

Bahdanau, D., Cho, K. and Bengio, Y. Neural machine translation by jointly learning to align and translate In Proc. of ICLR, 2015.

Bendor-Samuel, J. Art and Life in Africa Project - Niger-Congo Languages. Britannica. 2017.

Brownlee, Jason. Deep Learning for Natural Language Processing. Machine Learning Mastery, 2017.

Greenberg, J. The Classification of African Languages American Anthropologist, 1948, pp. 24.

Lamba, H. Intuitive Understanding of Attention Mechanism in Deep Learning. Medium, 9 May 2019. Date Accessed: January 20th, 2020.

Sutskever, Ilya, Vinyals, Oriol and Le, Quoc V. Sequence to Sequence Learning with Neural Networks Advances in Neural Information Processing Systems 27 Curran Associates, Inc., 2014.

Tensorflow Core. Neural machine translation with attention. Date accessed: January 26th, 2020.
