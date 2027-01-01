> Machine translation (fr) of "COVID-19 Vaccine Misinformation in Middle Income Countries" by Jongin Kim, Byeo Rhee Bak, Aditya Agrawal, Jiaxi Wu, Veronika Wirtz, Traci Hong, Derry Wijaya, https://aclanthology.org/2023.emnlp-main.237/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Désinformation sur le vaccin COVID-19 dans les pays à revenu intermédiaire

Jongin Kim, Byeo Rhee Bak, Aditya Agrawal, Jiaxi Wu, Veronika Wirtz, Traci Hong, Derry Wijaya

**Affiliations**  
Jongin Kim1, Byeo Rhee Bak2, Aditya Agrawal1, Jiaxi Wu3,  
Veronika J. Wirtz4,5, Traci Hong3,5, Derry Wijaya1,6  
1Dept. of Computer Science, Boston University  
2Dept. of Economics, Boston University  
3College of Communication, Boston University  
4School of Public Health, Boston University  
5Center for Emerging Infectious Diseases Policy & Research, Boston University  
6Monash University Indonesia  


## Résumé

Cet article présente un ensemble de données multilingues de désinformation sur le vaccin COVID-19, composé de tweets annotés provenant de trois pays à revenu intermédiaire: le Brésil, l’Indonésie et le Nigeria. Le jeu de données expertement sélectionné comprend des annotations pour 5 952 tweets, évaluant leur pertinence par rapport aux vaccins contre la COVID-19, la présence de désinformation et les thèmes de la désinformation. Pour relever les défis posés par la spécificité du domaine, le contexte peu doté et le déséquilibre des données, nous adoptons deux approches pour développer des modèles de détection de la désinformation concernant les vaccins contre la COVID-19 : le pré-entraînement spécifique au domaine et l'augmentation de texte à l'aide d'un grand modèle de langage. Nos meilleurs modèles de détection de la désinformation démontrent des améliorations allant de 2,7 à 15,9 points de pourcentage en score F1 macro par rapport aux modèles de référence. De plus, nous appliquons nos modèles de détection de la désinformation dans une étude à grande échelle de 19 millions de tweets non étiquetés provenant des trois pays entre 2020 et 2022, illustrant l'application pratique de notre jeu de données et de nos modèles pour détecter et analyser la désinformation sur les vaccins dans plusieurs pays et langues. Notre analyse indique que les variations en pourcentage du nombre de nouveaux cas de COVID-19 sont positivement associées aux taux de désinformation concernant les vaccins contre la COVID-19 de manière échelonnée pour le Brésil et l'Indonésie, et qu'il existe des associations positives significatives entre les taux de désinformation à travers les trois pays.

## 1 Introduction

Les pays aisés ont bénéficié d'une offre abondante de vaccins contre la COVID-19, mais la distribution aux pays à revenu faible et intermédiaire a été lente. Le vide créé par un déploiement lent du vaccin peut créer un espace pour que la désinformation s’épanouisse davantage. La désinformation sur les réseaux sociaux est déjà documentée comme contribuant à l'hésitation vaccinale dans les pays développés (Puri et al., 2020), mais relativement peu d'études se sont concentrées au-delà des pays à revenu élevé (Hagg et al., 2018). Étant donné que les pays à revenu intermédiaire (PRI) représentent 75 % de la population mondiale et 62 % des pauvres du monde (Banque mondiale, 2022), il est important d'étudier la désinformation sur les vaccins dans les PRI pour se préparer aux futures pandémies, en particulier parce que l'adoption mondiale des vaccins est nécessaire pour mettre fin aux pandémies (Asundi et al., 2021). Il est important de noter que l'impact de la désinformation sur l'hésitation vaccinale dépasse le cadre de la COVID-19, dans la mesure où il y a eu une baisse brutale des taux de vaccination infantile dans les PRI (Guglielmi, 2022). Les effets résiduels de la désinformation sur les vaccins sur l'hésitation vaccinale posent un problème de santé mondiale pour la maîtrise des maladies infectieuses.

Dans cette étude, nous nous concentrons sur trois pays à revenu intermédiaire : le Brésil, l'Indonésie et le Nigeria, dont la majorité de la population utilise les réseaux sociaux (Schumacher et Kent, 2020) et où la confiance dans les vaccins s'est érodée ces dernières années (De Figueiredo et al., 2020). De plus, chacun de ces trois pays est un centre de population de trois régions distinctes dans le monde. Bien que la majorité de la population de ces pays utilise les médias sociaux (Guglielmi, 2022), l’utilisation des médias sociaux devrait encore augmenter dans ces pays à revenu intermédiaire, tandis que l’utilisation a stagné dans les pays à revenu élevé (Poushter et al., 2018). Cela représente une occasion unique d'étudier l'impact des réseaux sociaux sur la désinformation sur les vaccins dans les PRI.

Le développement d'un système automatisé capable de détecter les fausses informations sur les vaccins permettra une surveillance épidémiologique dans trois pays très peuplés situés dans des parties distinctes du monde. Cela permettra aux organismes gouvernementaux, aux organismes de santé et aux chercheurs de surveiller la désinformation et de coordonner les stratégies d'intervention pour dissuader les maladies infectieuses émergentes. De plus, le système automatique de détection des fausses informations permet d'identifier des thèmes de fausses informations partagés à travers trois pays/régions distincts, ce qui permettrait aux organisations de santé d'adapter leurs messages de santé.

Dans ce travail, nous apportons deux contributions principales. Premièrement, nous avons constitué un nouveau jeu de données multilingue sur la désinformation concernant les vaccins contre la COVID-19 provenant de PRI, où la désinformation sur les réseaux sociaux est peu étudiée. Cet ensemble de données est le premier du genre à plusieurs égards : il est géolocalisé, en plusieurs langues, soigneusement organisé, couvre une large période allant de 2020 à 2022, et comprend non seulement des annotations d’experts du domaine sur la désinformation, mais également les thèmes identifiés sur la base d’une étude précédente des informations sur le vaccin COVID-19 circulant dans le monde sur les plateformes en ligne (Islam et al., 2021). Deuxièmement, en utilisant ce jeu de données, nous avons entraîné des modèles qui détectent efficacement la désinformation et ses thèmes associés, surpassant des références compétitives, y compris les modèles GPT-3. Nous appliquons nos meilleurs modèles dans une étude à grande échelle pour analyser la tendance de la désinformation dans les trois PRI entre 2020 et 2022. Notre analyse révèle des résultats intéressants concernant la relation entre les cas de COVID-19, les taux de désinformation sur les vaccins et les variations entre les trois pays.

## 2 Travaux connexes

Bien qu'il y ait eu des études sur la désinformation concernant les vaccins, aucune étude antérieure n'a examiné la désinformation à travers les pays ni étudié les thèmes de désinformation partagés entre les PRI. Les études sur la désinformation concernant les vaccins utilisant des données Twitter ont tendance à être spécifiques à un pays, principalement axées sur les États-Unis (Pierri et al., 2022), limitées à la langue anglaise uniquement (Featherstone et al., 2020), ou manquent de géolocalisations spécifiées (Argyris et al., 2022). De plus, ces études sont menées pendant des périodes limitées en 2021 (Pierri et al., 2022 ; Argyris et al., 2022), ou en 2020 (Featherstone et al., 2020). De même, la plupart des travaux précédents introduisant de nouveaux ensembles de données liés à la désinformation sur la COVID-19 se concentrent principalement sur le contenu en anglais provenant de lieux cibles spécifiques (Hayawi et al., 2022; Muric et al., 2021; DeVerna et al., 2021; Weinzierl et Harabagiu, 2022b, 2021, 2022a; Hong et al., 2023), tandis que Mubarak et al. (2022) ont publié un ensemble de données de tweets en arabe couvrant les pays de la région arabe.

Les études sur la désinformation concernant les vaccins sont importantes, car l'exposition à la désinformation contribue à une augmentation de l'hésitation vaccinale et à une réduction de l'intention comportementale de se faire vacciner (Lee et al., 2022; Dubé et al., 2013). Les médias jouent un rôle important dans la diffusion de la désinformation. Par exemple, une étude longitudinale sur les attitudes des mères à l'égard des vaccins ROR révèle un lien entre la désinformation publiée dans les médias, leur perception de la sécurité des vaccins et les taux de vaccination chez les enfants au Royaume-Uni (Smith et al., 2007). De même, la presse négative dans les médias locaux au Royaume-Uni a été associée à une baisse des vaccinations ROR (Mason et Donnelly, 2000). L'impact de la désinformation sur la couverture vaccinale n'est pas limité à l'Europe; il est observé à l'échelle mondiale. Un cas bien documenté est celui de la polio en Afrique centrale et de l'Ouest, où à la fin des années 1990 et au début des années 2000, la désinformation concernant le vaccin contre la polio s'est répandue au sein des communautés musulmanes du nord du Nigeria, du Bénin, du Burkina Faso, du Cameroun, de la République centrafricaine et d'autres pays voisins (Jegede, 2007), conduisant les dirigeants à refuser la vaccination et à des épidémies ultérieures de la maladie (OMS, 2006).

## 3 Jeu de données

Nous collectons tous les messages Twitter publics disponibles au Brésil, en Indonésie et au Nigeria contenant des termes liés aux vaccins de janvier 2020 à décembre 2022 (N = 18 809 231). Nous utilisons le processus d'hydratation (Arafat et al., 2021) où nous utilisons l'API Brandwatch pour collecter les identifiants des tweets contenant des termes prédéfinis liés aux vaccins, puis appliquons l'API Twitter pour récupérer le contenu des tweets.

Brandwatch nous permet de collecter des tweets spécifiques à des géolocalisations associées aux trois pays focaux. Il n'y a pas d'exclusions linguistiques. De plus, nous incluons "shot" comme terme de recherche car il est souvent utilisé pour décrire un vaccin, mais nous fixons des limites pour réduire le bruit des données, en particulier les références aux fêtes et à l'alcool qui sont synonymes du terme "shot". Notre liste complète de requêtes de recherche est présentée dans l'annexe A.1. De plus, nous incluons des termes spécifiques aux pays, notamment "vacina", "injecao" et "Zé Gotinha" pour le Brésil ; et "vaksin" et "suntik" pour l'Indonésie selon le Oxford Languages Word for Vax (Oxford Languages, 2021).

Pour l'annotation des données, nous employons l'analyse quantitative de contenu (QCA) dans la recherche en communication (Krippendorff, 2018) où un échantillon représentatif des données est tiré et sur lequel deux ou plusieurs codeurs formés (c'est-à-dire des annotateurs) appliquent un protocole de livre de codes qui contient toutes les variables pour l'annotation et leurs définitions. Comme chez (Liu et al., 2019; Guo et al., 2021), avant de coder l'échantillon entier de manière indépendante, les codeurs sont formés sur le livre de codes et leur accord sur la façon d'appliquer les codes est mesuré avec la fiabilité inter-codeurs (ICR), où des valeurs élevées impliquent que les codeurs annotent systématiquement les données et signalent la haute validité des annotations. Une fois qu'ils atteignent une ICR acceptable, les codeurs codent le reste de l'échantillon indépendamment. Nous utilisons les mesures ICR de GWET (Gwet, 2008) où les accords sont considérés comme substantiels (entre 0,61–0,8) ou quasi-parfaits (entre 0,81–0,99) (Landis et Koch, 1977).

p03-01.png

Tableau 1 : Les statistiques des tweets annotés pour chaque question. Q1 : pertinence par rapport aux vaccins ; Q2 : mentions de vaccins spécifiques non-COVID ; Q3 : présence de désinformation ; et thèmes de désinformation : Q4a : développement, disponibilité ou accès au vaccin ; Q4b : sécurité, efficacité ou acceptation ; Q4c : infertilité ; Q4d : motifs politiques/économiques ; Q4e : vaccin obligatoire et éthique ; Q4f : réactifs du vaccin ; Q4g : morbidité ou mortalité du vaccin ; et Q4h : alternatives au vaccin.

Pour appliquer l'analyse QCA, nous échantillonnons aléatoirement 5 500 tweets, stratifiés selon la distribution des tweets collectés dans chacun des trois pays cibles. Deux étudiants diplômés en communication sont formés comme codeurs pour examiner les tweets concernant : (Q1) la pertinence par rapport au vaccin (oui/non), (Q2) les mentions de vaccins spécifiques non-COVID (comme le vaccin ROR) (oui/non), (Q3) la présence de désinformation (oui/non/incertain). Le contenu jugé comme étant de la désinformation est étiqueté davantage pour ses thèmes en fonction d'une liste pré-identifiée de thèmes de désinformation sur le vaccin contre la COVID-19 (Islam et al., 2021), qui incluait la désinformation relative à (Q4a) le développement, la disponibilité ou l'accès au vaccin ; (Q4b) la sécurité, l'efficacité ou l'acceptation ; (Q4c) l'infertilité ; (Q4d) les motifs politiques/économiques ; (Q4e) le vaccin obligatoire et l'éthique ; (Q4f) les réactifs du vaccin ; (Q4g) la morbidité ou la mortalité du vaccin ; (Q4h) les alternatives au vaccin.

Pour évaluer la fiabilité inter-codeurs, 550 messages sont sélectionnés au hasard parmi les données (N = 5 500) et les deux codeurs formés codent indépendamment les messages sélectionnés. La fiabilité moyenne pour les variables de notre étude est de 0,88, avec les scores suivants : (Q1) pertinence (0,98) ; (Q2) vaccin non-COVID (0,97) ; (Q3) désinformation (0,72). Pour les thèmes de désinformation : (Q4a) développement, disponibilité ou accès au vaccin (0.88) ; (Q4b) sécurité, efficacité ou acceptation (0.88) ; (Q4c) infertilité (0.89) ; (Q4d) motifs politiques/économiques (0.87) ; (Q4e) vaccin obligatoire et éthique (0.88) ; (Q4f) réactifs du vaccin (0.87) ; (Q4g) morbidité ou mortalité du vaccin (0.88) ; et (Q4h) alternatives au vaccin (0.89). Après avoir déterminé que le codage humain est fiable, les codeurs formés codent indépendamment les messages restants. Enfin, les tweets annotés « incertains » pour désinformation sont examinés par notre groupe d’experts en santé publique qui prend la décision finale.

Pour équilibrer les données sur la désinformation, nous identifions davantage de tweets contenant de la désinformation, ce qui aboutit au jeu de données annoté final de N=5,952. Le tableau 1 présente les statistiques de l'ensemble de données annotées.

## 4 Modèles de désinformation sur le vaccin COVID-19

Dans cette section, nous décrivons comment nous développons nos modèles de désinformation sur les vaccins contre la COVID-19 et présentons les résultats des expériences.

## 4.1 Modèles de classification

Pour mener une étude sur les tweets à grande échelle que nous avons collectés en utilisant nos termes de requête liés aux vaccins (§3), nous entraînons d’abord un modèle de pertinence des vaccins pour distinguer les tweets qui sont vraiment pertinents pour les vaccins de l’ensemble de données. Ce modèle est entraîné en utilisant les annotations pour Q1 (tableau 1). Ensuite, nous entraînons un modèle de pertinence des vaccins contre la COVID-19 pour identifier, parmi les tweets pertinents pour les vaccins, les tweets qui sont spécifiques aux vaccins contre la COVID-19. Ce modèle est entraîné en utilisant les annotations pour Q2. Ensuite, nous entraînons un modèle pour détecter les tweets contenant de la désinformation sur le vaccin COVID-19. L'entraînement de ce modèle était basé sur les annotations pour Q3. Les tweets qui ont été annotés comme contenant de la désinformation (Q3) ont été davantage annotés pour savoir s'ils sont liés à un thème spécifique (Q4a à Q4h). Nous développons 8 modèles de classification binaire pour identifier les thèmes de désinformation en utilisant les annotations correspondantes.

## 4.2 Prétraitement des tweets

Le jeu de données étiqueté a été prétraité avant d'être utilisé pour entraîner les modèles. Toutes les mentions de nom d'utilisateur ont été remplacées par "@user" et toutes les URLs ont été remplacées par "http".

## 4.3 Modèle pré-entraîné et pré-entraînement spécifique au domaine

Dans notre expérience, nous utilisons XLM-RoBERTa (Conneau et al., 2020, XLM-R), qui est un modèle de langage multilingue basé sur Transformer pré-entraîné sur un grand corpus multilingue, comme encodeur de base pour tous nos modèles de classification. Ce modèle est choisi car notre jeu de données contient des tweets écrits dans différentes langues, y compris l'anglais, le portugais et l'indonésien. L'anglais est la langue officielle et la plus parlée au Nigeria et est également largement utilisé au Brésil et en Indonésie. Le portugais et l'indonésien sont respectivement la langue officielle et nationale du Brésil et de l'Indonésie.

Étant donné que notre expérience se concentre sur des données spécifiques au domaine, plus précisément des textes de tweets liés au vaccin contre la COVID-19, nous reconnaissons l'importance d'utiliser un modèle pré-entraîné optimisé pour ce type de données. Par conséquent, nous pré-entraînons davantage le XLM-R sur l'ensemble des tweets que nous collectons à l'aide de nos termes de requête liés au vaccin et l'utilisons comme un autre encodeur de base pour nos expériences. Nous nous référons aux modèles de classification qui sont affinés sur cet encodeur comme XLM-R+. En pré-entraînant le modèle sur l’ensemble de données spécifique au domaine, nous visons à améliorer ses performances et sa capacité à classer avec précision les tweets liés au vaccin COVID-19. Cette approche a été démontrée comme étant efficace pour améliorer les performances des modèles de traitement automatique des langues sur des textes spécifiques au domaine (Gururangan et al., 2020).

## 4.4 Augmentation de texte

Pour atténuer le problème de déséquilibre du jeu de données lors de l'entraînement de modèles pour classer la désinformation (Q3) et les thèmes (Q4a à Q4h), nous utilisons GPT-3 (Brown et al., 2020), un grand modèle de langage, pour augmenter les données d'entraînement de chaque modèle. En particulier, compte tenu de la disponibilité limitée des exemples positifs étiquetés, c'est-à-dire des tweets contenant de la désinformation et des tweets associés à des thèmes spécifiques de désinformation (Tableau 1), nous employons une technique d'augmentation pour amplifier les exemples positifs. En nous inspirant des travaux de Sahu et al. (2022), nous utilisons une approche simple basée sur des invites pour générer des données supplémentaires. Comme illustré à la Figure 1, nous interrogeons GPT-3 avec un ensemble de 10 tweets d'exemple appartenant à la même catégorie et ajoutons une nouvelle ligne d'exemple pour que GPT-3 génère un tweet aligné avec la catégorie cible et les exemples fournis. Pour chaque génération, les exemples de tweets sont choisis au hasard parmi des exemples positifs de l'ensemble d'entraînement. Nous nous référons au modèle qui est basé sur XLM-R+ affiné sur les données annotées et augmentées comme XLM-R+_AUG.

p04-01.png

Figure 1 : Processus d'augmentation des données utilisant GPT-3 avec exemple d'entrée et sortie générée. Étant donné une catégorie et 10 exemples de tweets, l'invite est construite en suivant le modèle ci-dessus. L'invite est ensuite introduite dans GPT-3 pour obtenir le tweet généré afin d'augmenter notre ensemble de données.

## 4.5 Configuration d'évaluation

Afin d'entraîner et d'évaluer notre modèle, nous utilisons une validation croisée en 5 plis. Pour la recherche hyperparamétrique, nous expérimentons sur les combinaisons de taille de lot {8, 16, 32}, taux d'apprentissage {1e-5, 2e-5, 3e-5, 4e-5, 5e-5}, et époques d'apprentissage allant de 1 à 10. Les modèles finaux utilisés dans notre étude à grande échelle sont entraînés sur l'ensemble des données annotées avec les meilleurs hyperparamètres déterminés lors du processus de validation croisée. Lors de l'application de l'augmentation de texte (décrite dans §4.4), nous combinons les données augmentées de chaque pli avec les données annotées pour entraîner les modèles finaux.

Nous utilisons le score macro F-1 (moyenné sur les 5 plis) comme mesure de performance pour évaluer nos modèles, car l'exactitude de la classification n'est pas une mesure fiable pour évaluer la performance du modèle lorsque la distribution des étiquettes de classe dans le jeu de données est fortement biaisée, comme dans notre jeu de données (Tableau 1).

## 4.6 Résultats des expériences

Le tableau 2 présente les performances des modèles de pertinence des vaccins (Q1) et de pertinence des vaccins contre la COVID-19 (Q2). Les deux modèles ont obtenu des scores macro F-1 élevés (c'est-à-dire un score de 97,8 et 92,9 pour Q1 et Q2 respectivement, lors de l'ajustement fin de XLM-R+). En raison de la haute performance du modèle de référence XLM-R et de la taille relativement plus grande du jeu de données par rapport au jeu de données lié à la désinformation (c'est-à-dire Q3 et Q4a à Q4h), le gain de performance provenant du pré-entraînement spécifique au domaine (c'est-à-dire XLM-R+) est plus faible par rapport aux résultats liés à la désinformation présentés dans le tableau 3.

p05-01.png

Tableau 2 : Score F-1 macro pour les modèles de pertinence des vaccins (Q1) et de pertinence des vaccins contre la COVID-19 (Q2). La meilleure performance pour chaque question est en gras.

Comme le montre le tableau 3, les modèles combinant une stratégie de pré-entraînement spécifique au domaine et une stratégie d'enrichissement de texte (c.-à-d. XLM-R+_AUG) surpassent considérablement les modèles de référence (XLM-R), avec un gain de performance allant de 2,7 à 15,9 points de pourcentage. En particulier, nous observons que le gain de performance de l'augmentation de texte est plus prononcé lorsque les données annotées originales sont extrêmement déséquilibrées (i.e., Q4c et Q4h). Cela met en évidence l'efficacité de l'augmentation de texte utilisant des grands modèles de langage pour relever les défis posés par les jeux de données déséquilibrés.

p05-02.png

Tableau 3 : Score Macro F-1 pour GPT-3 Zero-Shot (GPT-3 ZS) et Few-Shot (GPT-3 FS), XLM-R, XLM-R+, et XLM-R+_AUG pour Q3 et Q4a à Q4h. La meilleure performance pour chaque question est en gras.

Nous évaluons également les performances de classification zero-shot et few-shot de GPT-3 sur notre jeu de données, en faisant la moyenne sur les mêmes 5 plis (§4.5). Dans le cadre few-shot, nous utilisons K (=5) exemples de tweets et de paires d'étiquettes pour construire une invite d'entrée. Pour s'assurer que les exemples positifs et négatifs sont inclus uniformément dans l'invite d'entrée, trois (ou deux) exemples positifs et deux (ou trois) exemples négatifs sont choisis au hasard dans l'ensemble d'entraînement. Les exemples et les détails des invites de saisie sont décrits à l'annexe A.2. Le tableau 3, colonnes de gauche, montre les résultats des performances de classification zero-shot (GPT-3 ZS) et few-shot (GPT-3 FS) de GPT-3. Nos modèles affinés (XLM-R+_AUG) surpassent les performances du modèle GPT-3 sur l'ensemble de données.

p05-03.png

Tableau 4 : Score F-1 macro du modèle le plus performant sur l'ensemble du jeu de données (avec intervalle de confiance à 95 %) et sur chaque jeu de données spécifique à un pays. Pour Q1 et Q2, le modèle le plus performant est XLM-R+, et pour le reste, il s'agit de XLM-R+_AUG. Pour chaque question, le pays ayant les performances les plus élevées est en gras.

Comme nous menons une analyse approfondie des tweets collectés dans trois pays à revenu intermédiaire (§5), nous présentons également des évaluations par pays, en nous concentrant sur le modèle le plus performant pour chaque question: XLM-R+ pour Q1 et Q2, et XLM-R+_AUG pour Q3 et Q4a à Q4h. Comme le montre le Tableau 4, la performance varie selon les pays. Notamment, la plupart des modèles obtiennent les meilleurs résultats sur les tweets du Nigeria, suivis du Brésil et de l’Indonésie. Une analyse plus poussée suggère que cette performance est étroitement liée à la distribution linguistique des tweets au sein de chaque pays. Plus précisément, pour le Nigeria, 99.37% des tweets étaient en anglais, suivi du Brésil à 77.16%, et de l'Indonésie à 45.59%. La performance améliorée, corrélée avec un ratio plus élevé de tweets en anglais, peut être attribuée à la proportion significative d'anglais dans 1) le corpus utilisé pour le pré-entraînement de XLM-R, 2) les tweets employés lors du pré-entraînement supplémentaire de XLM-R+, et 3) les tweets annotés utilisés pour l'ajustement fin des encodeurs de base.

p06-01.png

Tableau 5 : Résumé des résultats de prédiction sur le total des tweets collectés.

## 5 Analyse

Pour les modèles finaux, le modèle le plus performant pour chaque question, découvert au cours du processus de validation croisée (Tableau 2 et Tableau 3), est entraîné sur l'ensemble des données étiquetées. Les modèles finaux pour Q3 et Q4a à Q4h sont entraînés sur la combinaison des données étiquetées et des données augmentées de tous les plis (comme décrit dans §4.4 et §4.5).

Ensuite, ces modèles finaux sont appliqués étape par étape de Q1 à Q4 à environ 19 millions de tweets collectés. Tout d'abord, nous prédisons si un tweet est pertinent pour les vaccins en utilisant notre modèle de classification de pertinence des vaccins (Q1) et nous filtrons les tweets qui ne sont pas pertinents pour les vaccins. Ensuite, nous avons filtré les tweets prédits comme mentionnant les vaccins non-COVID (Q2). Ensuite, nous utilisons notre modèle de classification de la désinformation sur le vaccin COVID-19 (Q3) pour prédire si les tweets contiennent de la désinformation. Grâce à ces prédictions séquentielles, nous extrayons la désinformation sur le vaccin COVID-19 des tweets collectés et effectuons une analyse sur ceux-ci.

## 5.1 Statistiques des résultats des prédictions

Le tableau 5 présente le résumé des résultats de prédiction utilisant nos modèles finaux. Au Nigeria, parmi les tweets collectés, seulement 22,0% des tweets ont été prédits comme pertinents pour les vaccins. Après un examen plus approfondi, en octobre 2020 en particulier, nous constatons que la plupart des tweets contenant le terme "shots" sont liés à la manifestation EndSARS, qui était une protestation contre la violence illégale de la Special Anti-Robbery Squad (SARS) qui s'est répandue dans tout le Nigeria. Cela montre que le fait de s'appuyer uniquement sur les termes de requête de recherche pour identifier les tweets liés aux vaccins présente des limites, notamment l'inclusion de publications qui ne sont pas réellement pertinentes pour le sujet ; soulignant la nécessité d'un système de classification basé sur l'apprentissage automatique.

En outre, par rapport aux deux autres pays, le Nigeria a une proportion relativement plus faible de tweets liés au vaccin COVID-19: 90,6% des tweets liés au vaccin. Les tweets liés aux vaccins non-COVID mentionnent des vaccins contre le VIH, l'hépatite B, le VPH, la variole du singe, etc. Cela montre que le Nigeria est confronté à des défis importants de santé publique au-delà de la COVID-19, avec des maladies telles que le VIH et l'hépatite B qui posent des risques pour le public.

## 5.2 Pourcentages de variation des nouveaux cas de COVID-19 et de la désinformation sur les vaccins contre la COVID-19

Cette section vise à examiner l'impact des variations quotidiennes en pourcentage des nouveaux cas de COVID-19 sur le taux quotidien de désinformation sur le vaccin COVID-19 au Brésil, en Indonésie et au Nigeria. Notre analyse implique une interprétation causale des résultats, conditionnelle à la vérification des hypothèses standard inhérentes à un modèle à retards échelonnés, y compris l'exogénéité des taux quotidiens (contemporains et retardés) de désinformation. L'absence de ces hypothèses implique que les résultats doivent être interprétés simplement comme indicatifs d'une association. Le modèle est le suivant :

p06-02.png

Le modèle ci-dessus a été exécuté séparément pour chaque pays. L'indice t représente la date, et y<sub>t</sub> est le taux de désinformation sur le vaccin COVID-19, défini comme le nombre de tweets contenant de la désinformation sur le vaccin / le nombre de tweets contenant des informations sur le vaccin à la date t. x<sub>t</sub> est défini comme 100 ∗ #nouveaux cas à la date t / #nouveaux cas à la date t-1, et u<sub>t</sub> est un terme d'erreur. En plus de considérer le nombre immédiat de personnes nouvellement infectées, le nombre historique de cas peut également contribuer à la propagation de la désinformation. Ainsi, nous avons incorporé les variations en pourcentage retardées jusqu'au 15e jour (ou 14e retard) pour chaque pays. Le nombre de nouveaux cas est tiré des données COVID-19 de l'OMS (OWID).

Nous excluons les premières périodes pendant lesquelles le nombre total de cas de COVID-19 dans chaque pays n'avait pas encore dépassé 1 000. Cette exclusion est nécessaire en raison de l'absence d'un pourcentage bien défini de changement dans les nouveaux cas pendant ces périodes avec de nombreuses instances de zéro nouveau cas. De plus, pour cette analyse, nous tronquons les données après le premier trimestre de 2022, car les tendances à la hausse des taux de désinformation suggèrent des changements structurels potentiels qui minent l'hypothèse de stationnarité du modèle à retards échelonnés. Cependant, il est important de noter que l'inclusion de ces périodes ultérieures n'altère pas significativement les résultats qualitatifs, et le test de Dickey-Fuller augmenté a confirmé que les six séries temporelles représentées sur la Figure 2 sont stationnaires à un niveau de signification de 0,01. Des erreurs standard robustes à l'hétéroscédasticité et à l'autocorrélation (HAC) sont utilisées pour l'inférence.

p07-01.png

p07-02.png

p07-03.png

Figure 2 : Série chronologique hebdomadaire du taux de désinformation et de la variation en pourcentage des nouveaux cas

p07-04.png

p07-05.png

p07-06.png

Figure 3 : Effet dynamique d'une augmentation de 1 % du nombre de nouveaux cas de COVID-19

La figure 3a illustre l'effet dynamique au Brésil avec un intervalle de confiance de 95 % pour chaque retard. Les changements en pourcentage dans les nouveaux cas prennent plus d'une semaine pour affecter le taux de désinformation au Brésil, et l'effet diminue. Pour les premiers retards jusqu'au 7ème retard, nous ne pouvons pas rejeter que les coefficients de régression sont conjointement égaux à 0 (p=0,3896). Cependant, les coefficients pour les retards 8 à 14 sont conjointement différents de 0 (p-=0,0248). Plus précisément, le 10e retard a un coefficient d'environ 0,0001, et il s'interprète comme suit : une augmentation de 1 % du nombre de nouveaux cas aujourd'hui augmente le taux de désinformation de 0,0001 après 10 jours. Le coefficient est statistiquement significatif mais pas effectivement grand en magnitude, considérant que la moyenne et l'écart-type du taux de désinformation au Brésil pendant la période d'échantillonnage sont 0,2655 et 0,1101, respectivement.

La figure 3b indique que les variations en pourcentage des nouveaux cas contribuent à la désinformation en Indonésie à un rythme plus rapide qu'au Brésil. L'ampleur de l'effet dynamique augmente jusqu'au 2ème retard et diminue pour perdre sa signification statistique à partir du 6ème retard. L'effet est beaucoup plus grand en ampleur, même lorsque nous ne considérons que les premiers retards avec une signification statistique. Le modèle estime que l'augmentation de 1% du nombre de nouveaux cas aujourd'hui augmente le taux de désinformation de 0,0029 au cours des 6 premiers jours. Cela est considérable comparé à la moyenne et à l'écart-type du taux de désinformation de l'Indonésie, qui sont respectivement de 0,1996 et 0,0936, où une augmentation de 32% des nouveaux cas équivaut à presque une augmentation d'un écart-type dans le taux de désinformation. Le coefficient augmente à nouveau à partir du 8ème retard et diminue après le 11ème retard, mais nous ne pouvons pas rejeter que les coefficients pour les retards 8 à 14 soient conjointement 0 (p=.2951).

La figure 3c montre certains coefficients ayant une signification statistique, mais ils sont de petite ampleur et leurs signes sont alternés. Cette constatation incohérente est probablement attribuée à l'interdiction de Twitter par le gouvernement nigérian de 2021 à 2022, qui a limité l'accès des Nigérians à Twitter. L’interdiction du gouvernement était due à des facteurs politiques et économiques et a été levée lorsque Twitter a accepté des conditions juridiques et financières (BBC News, 2022).

p07-07.png

Tableau 6 : Coefficients des régressions MCO utilisant les ratios de désinformation sur les vaccins contre la COVID-19

Note: BRA, IND et NGA indiquent le taux de désinformation du Brésil, de l'Indonésie et du Nigeria, respectivement. Les variables de colonne sont des variables dépendantes, et les variables de ligne sont des variables indépendantes. Chaque colonne représente une régression différente. Erreurs standard HAC entre parenthèses. * 0,10 ** 0,05 *** 0,01.

p08-01.png

Figure 4 : Tendances des thèmes de désinformation sur le vaccin contre la COVID-19 par pays (nombre)

p08-02.png

Figure 5 : Tendances des thèmes de désinformation sur les vaccins contre la COVID-19 par pays (Proportion)

## 5.3 Association de la désinformation sur le vaccin contre la COVID-19 entre les pays

Nous émettons l'hypothèse d'une association positive des taux de désinformation sur les vaccins entre les trois pays. Nous avons utilisé un modèle de régression linéaire simple avec des erreurs standard HAC. La même troncature des données est appliquée que dans la section 5.2, ce qui donne un nombre différent d'observations selon les spécifications du tableau 6. La troncature des observations qui sont du deuxième trimestre de 2022 ou plus tard devrait diminuer les coefficients en raison des tendances co-croissantes dans la période illustrée à la figure 2. Néanmoins, les taux de désinformation sont positivement associés au moins au niveau de signification de 0,05 dans la période tronquée.

## 5.4 Analyse qualitative des tweets

La figure 4 montre le nombre de tweets contenant de la désinformation sur le vaccin COVID-19 sur une base mensuelle, ainsi que les cas confirmés mensuels de COVID-19. Les mois de pointe pour le nombre de tweets contenant des informations erronées varient selon les pays et coïncident souvent avec différentes périodes d'augmentation rapide des cas confirmés de COVID-19, suggérant que la prévalence des informations erronées peut être corrélée au nombre de cas. Cette observation s’aligne sur des études antérieures qui ont observé comment la désinformation prospère là où les gens ont peu de contrôle sur leurs menaces environnementales, notamment la pandémie mondiale (Nyilasy, 2019); ou comment la désinformation tend à être plus répandue en temps de crise lorsqu’il y a un manque d’informations nécessaires pour prendre des décisions d’urgence (Muhammed T et Mathew, 2022). Il convient également de noter qu’une étude qualitative de la désinformation sur la COVID-19 en Indonésie a observé que la désinformation était répandue au début de la pandémie, où il y avait beaucoup d’incertitude sur la maladie et plus tard, au pic de la crise de la variante Delta qui a entraîné beaucoup de cas et de décès (Sodikin, 2022). La compréhension de ce phénomène peut potentiellement éclairer des modèles efficaces pour atténuer la désinformation.

La figure 5 illustre la proportion mensuelle de chaque thème de désinformation. Dans les trois pays, la proportion du thème développement, disponibilité et accès des vaccins augmente et diminue au fil du temps. Cela peut être attribué à la prévalence d'information non vérifiée concernant le développement de vaccins, les essais, les participants aux essais et l'approvisionnement avant l'introduction des vaccins (janvier - mars 2021). De plus, le thème sécurité, efficacité et acceptation a été le plus dominant dans les trois pays. Cela peut refléter les préoccupations entourant le développement rapide des vaccins COVID-19 et leur autorisation d'utilisation d'urgence.

De plus, nous analysons les tweets appartenant à différents thèmes et examinons les variations entre les pays. L'analyse a révélé que même au sein du même thème, il existe des différences culturelles et politiques entre les pays qui contribuent aux variations des tweets. Cela souligne la nécessité de mesures personnalisées adaptées aux circonstances locales pour lutter efficacement contre la désinformation sur les vaccins.

Les tweets relevant de motifs politiques et économiques mentionnaient souvent des entreprises pharmaceutiques développant des vaccins dans un but lucratif, malgré l'existence de traitements potentiels contre la COVID-19. Certains tweets ont également suggéré une propagation intentionnelle du virus par certains pays pour renforcer leur pouvoir de négociation. En Indonésie, un nombre significatif de tweets attribuait la source de la désinformation à des individus ou régions nationaux, indiquant une quantité non négligeable de désinformation produite et diffusée au sein du pays. Cela a des implications pour les organismes publics, en soulignant l'importance non seulement de lutter contre la désinformation provenant de sources externes, mais aussi de s'adresser à des sources internes. D'autre part, au Nigeria, de nombreux tweets exprimaient une méfiance envers le gouvernement ou les élites politiques, suggérant que le gouvernement utiliserait les vaccins à des fins personnelles ou liées à son parti. Ceci est contraire à l'accent mis sur la désinformation concernant les pays étrangers ou les sociétés pharmaceutiques dans les deux autres pays. Cela sert d'exemple important démontrant comment différents contenus au sein du thème de la désinformation peuvent attirer l'attention en raison de facteurs politiques locaux.

Par ailleurs, nous découvrons des variations distinctes dans le contenu des tweets appartenant au thème de la désinformation sur les réactifs/ingrédients des vaccins d'un pays à l'autre. Au Brésil et au Nigeria, un nombre considérable de tweets ont abordé le sujet des micro-puces intégrées dans les vaccins pour lire l'esprit des gens ou suivre les individus. En revanche, en Indonésie, une tendance unique a été observée où les tweets mentionnaient l'utilisation d'ingrédients de vaccins interdits par la religion (non halal). Une telle désinformation reflète des angoisses spécifiques dans le contexte indonésien, où la certification halal revêt une grande importance pour la population musulmane. Cela sert à rappeler que la lutte contre la désinformation sur les vaccins nécessite des approches adaptées et culturellement sensibles.

## 6 Conclusion

Dans ce travail, nous présentons un jeu de données multilingue de tweets provenant de trois pays à revenu intermédiaire, annotés avec leur pertinence par rapport aux vaccins contre la COVID-19, la présence de désinformation, et les thèmes de la désinformation. Notre méthode tirant parti du pré-entraînement spécifique au domaine et de l'augmentation du texte démontre une amélioration des performances pour la détection de la désinformation et de ses thèmes. Nous montrons également les applications de notre système de détection de la désinformation sur le vaccin COVID-19 en menant une analyse approfondie sur un large corpus de tweets de 2020 à 2022. Le modèle à retards échelonnés indique que les variations en pourcentage du nombre de nouveaux cas de COVID-19 augmentent le taux de désinformation au fil du temps pour le Brésil et l'Indonésie. Nous constatons une association positive dans les taux de désinformation entre le Brésil, l'Indonésie et le Nigeria. De plus, notre analyse qualitative du contenu des tweets montre que la désinformation sur les vaccins peut dépendre de facteurs locaux. Nous croyons que notre ensemble de données permettrait aux communicateurs et aux chercheurs en santé publique de discerner les types de désinformation qui prévalent dans chaque pays et de faciliter des stratégies de communication ciblées qui sont spécifiquement adaptées aux circonstances locales.

## Limites

## Interdiction de Twitter au Nigeria

Nous reconnaissons qu'il peut y avoir des inexactitudes dans l'analyse des données du Nigeria pour la période de 2021 à 2022 en raison de l'interdiction de Twitter imposée par le gouvernement nigérian (§5.2). Par conséquent, nous prévoyons de collecter des données supplémentaires sur les pays de la région africaine qui sont géographiquement, économiquement et culturellement similaires au Nigeria (par exemple, le Ghana) à l'avenir. Cela permettra une analyse comparative de la manière dont la communication sur les réseaux sociaux concernant la désinformation diffère entre le Nigeria, où il y a eu une intervention externe dans l'utilisation de Twitter, et les pays où une telle intervention n'a pas eu lieu.

## Modèle sous-optimal

De plus, bien que nos modèles aient surpassé les modèles de référence concurrents, y compris les modèles GPT-3, et bien que nous ayons examiné qualitativement un grand nombre de prédictions de notre modèle dans notre analyse qualitative (§ 5.4), nous reconnaissons que le rendement du modèle peut encore être sous-optimal. Cela est probablement dû au fait que notre méthodologie actuelle repose uniquement sur les caractéristiques linguistiques et sémantiques des tweets. Par conséquent, nous prévoyons à l’avenir de comparer des méthodologies qui exploitent des connaissances externes (Hu et al., 2021) ou qui prennent en compte le contexte externe entourant les tweets (Sheng et al., 2022), en plus de leurs propriétés inhérentes, sur nos données.

## Modifications des données pour l'analyse dans §5.2 et §5.3

26 observations sont interpolées pour générer un pourcentage de changement dans la variable des nouveaux cas de COVID-19 et pour estimer les erreurs standard HAC. Il s’agit de 25 observations avec zéro nouveau cas (2 du Brésil et 23 du Nigeria) et 1 observation manquante (du Brésil). Nous avons utilisé le nombre lissé de nouveaux cas pour remplacer les zéros, et avons pris une moyenne des nombres voisins de nouveaux cas pour remplacer la valeur manquante. Cependant, nous pensons que l'influence de ce schéma de modification devrait être marginale au mieux. Les observations du Nigeria souffrent plus sévèrement du problème des nouveaux cas nuls après le premier trimestre de 2022, mais celles-ci n'ont pas été utilisées pour l'analyse.

## Interprétation causale pour l'analyse §5.2 et §5.3

Les coefficients dans la section 5.2 peuvent être interprétés comme des effets (retardés) dans un sens causal, étant donné que les hypothèses standards pour le modèle sont satisfaites. Nous avons fait des efforts pour nous assurer que certaines des hypothèses sont satisfaites en tronquant les périodes d'analyse et en effectuant des tests pertinents. Nous n'avons pas l'intention que le résultat dans la section 5.3 soit interprété comme causal, car l'existence de facteurs de confusion ne peut être exclue.

## Déclaration éthique

Le protocole de l'étude a été examiné par le comité d'examen institutionnel des auteurs, qui a déterminé qu'il ne concernait pas la recherche sur des sujets humains. Pour se conformer à la politique de redistribution de contenu de Twitter, nous ne publierons que les identifiants de Tweet/URL et leurs annotations dans notre ensemble de données. Aucune autre information personnelle ou identifiable ne sera partagée ou publiée. Toutes les données ont été anonymisées et dé-identifiées avant l'analyse afin de protéger la vie privée des personnes ayant publié les tweets. L'objectif principal de cette recherche est de contribuer à la compréhension de la désinformation sur les vaccins contre la COVID-19, et d'informer les stratégies de communication en santé publique.

## Remerciements

Nous remercions les réviseurs anonymes pour leurs commentaires utiles sur ce travail. Cette recherche a été soutenue par le Center for Emerging Infectious Diseases Policy & Research (CEID) de l'Université de Boston, la subvention NSF CCF-2200052, et la subvention NSF 1838193. Les opinions, résultats, conclusions ou recommandations exprimés ici sont ceux des auteurs et ne reflètent pas nécessairement la position du sponsor.

## Notes

1 Le jeu de données et le livre de codes d'annotation, qui contient les définitions opérationnelles et des exemples de variables d'annotation, y compris les thèmes de désinformation, sont disponibles à l'adresse https://github.com/zzoliman/covid-vaccine-misinfo-MIC

2 L’hypothèse était que les tweets qui ne mentionnent pas un vaccin non-COVID spécifique sont des tweets liés au vaccin COVID-19. Cette hypothèse tient compte du fait que les tweets ont été recueillis pendant la pandémie de COVID-19.

3 Le modèle est initialisé avec les poids de xlm-roberta-base de HuggingFace

4 Nous utilisons GPT-3 text-davinci-003 avec une température de 0,5 pour générer des tokens.

## Références

Mahmoud Arafat, Syed A Morshed, Md Sultan Ali, and Md Asif Raihan. 2021. Hydrating large-scale coronavirus pandemic tweets: A review of software for transportation research. In International Conference on Transportation and Development 2021, pages 353–363.

Young Anna Argyris, Nan Zhang, Bidhan Bashyal, and Pang-Ning Tan. 2022. Using deep learning to identify linguistic features that facilitate or inhibit the propagation of anti-and pro-vaccine content on social media. In 2022 IEEE International Conference on Digital Health (ICDH), pages 107–116. IEEE.

Archana Asundi, Colin O'Leary, and Nahid Bhadelia. 2021. Global covid-19 vaccine inequity: The scope, the impact, and the challenges. Cell host & microbe, 29(7):1036–1039.

BBC News. 2022. Twitter agrees to Nigeria's demands to end seven-month ban. BBC News.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, et al. 2020. Language models are few-shot learners. Advances in neural information processing systems, 33:1877–1901.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Alexandre De Figueiredo, Clarissa Simas, Emilie Karafillakis, Pauline Paterson, and Heidi J Larson. 2020. Mapping global trends in vaccine confidence and investigating barriers to vaccine uptake: a large-scale retrospective temporal modelling study. The Lancet, 396(10255):898–908.

Matthew R DeVerna, Francesco Pierri, Bao Tran Truong, John Bollenbacher, David Axelrod, Niklas Loynes, Christopher Torres-Lugo, Kai-Cheng Yang, Filippo Menczer, and John Bryden. 2021. Covaxxy: A collection of english-language twitter posts about covid-19 vaccines. In Proceedings of the International AAAI Conference on Web and Social Media, volume 15, pages 992–999.

Eve Dubé, Caroline Laberge, Maryse Guay, Paul Bramadat, Réal Roy, and Julie A Bettinger. 2013. Vaccine hesitancy: an overview. Human vaccines & immunotherapeutics, 9(8):1763–1773.

Jieyu D Featherstone, George A Barnett, Jeanette B Ruiz, Yurong Zhuang, and Benjamin J Millam. 2020. Exploring childhood anti-vaccine and pro-vaccine communities on twitter–a perspective from influential users. Online Social Networks and Media, 20:100105.

Giorgia Guglielmi. 2022. Pandemic drives huge drop in child vaccinations.

Lei Guo, Kate Mays, Yiyan Zhang, Derry Wijaya, and Margrit Betke. 2021. What makes gun violence a (less) prominent issue? a computational analysis of compelling arguments and selective agenda setting. Mass communication and society, 24(5):651–675.

Suchin Gururangan, Ana Marasović, Swabha Swayamdipta, Kyle Lo, Iz Beltagy, Doug Downey, and Noah A. Smith. 2020. Don't stop pretraining: Adapt language models to domains and tasks. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8342–8360, Online. Association for Computational Linguistics.

Kilem Li Gwet. 2008. Computing inter-rater reliability and its variance in the presence of high agreement. British Journal of Mathematical and Statistical Psychology, 61(1):29–48.

Emily Hagg, V Susan Dahinten, and Leanne M Currie. 2018. The emerging use of social media for health-related purposes in low and middle-income countries: A scoping review. International journal of medical informatics, 115:92–105.

Kadhim Hayawi, Sakib Shahriar, Mohamed Adel Serhani, Ikbal Taleb, and Sujith Samuel Mathew. 2022. Anti-vax: a novel twitter dataset for covid-19 vaccine misinformation detection. Public health, 203:23–30.

Traci Hong, Zilu Tang, Manyuan Lu, Yunwen Wang, Jiaxi Wu, and Derry Wijaya. 2023. Effects of# coronavirus content moderation on misinformation and anti-asian hate on instagram. New Media & Society, page 14614448231187529.

Linmei Hu, Tianchi Yang, Luhao Zhang, Wanjun Zhong, Duyu Tang, Chuan Shi, Nan Duan, and Ming Zhou. 2021. Compare to the knowledge: Graph neural fake news detection with external knowledge. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 754–763, Online. Association for Computational Linguistics.

Md Saiful Islam, Abu-Hena Mostofa Kamal, Alamgir Kabir, Dorothy L Southern, Sazzad Hossain Khan, SM Murshid Hasan, Tonmoy Sarkar, Shayla Sharmin, Shiuli Das, Tuhin Roy, et al. 2021. Covid-19 vaccine rumors and conspiracy theories: The need for cognitive inoculation against misinformation to improve vaccine adherence. PloS one, 16(5):e0251605.

Ayodele Samuel Jegede. 2007. What led to the nigerian boycott of the polio vaccination campaign? PLoS medicine, 4(3):e73.

Klaus Krippendorff. 2018. Content analysis: An introduction to its methodology. Sage publications.

J Richard Landis and Gary G Koch. 1977. The measurement of observer agreement for categorical data. biometrics, pages 159–174.

Sun Kyong Lee, Juhyung Sun, Seulki Jang, and Shane Connelly. 2022. Misinformation of covid-19 vaccines and vaccine hesitancy. Scientific Reports, 12(1):13681.

Siyi Liu, Lei Guo, Kate Mays, Margrit Betke, and Derry Tanti Wijaya. 2019. Detecting frames in news headlines and its application to analyzing news framing trends surrounding us gun violence. In Proceedings of the 23rd conference on computational natural language learning (CoNLL), pages 504–514.

Brendan W Mason and Peter D Donnelly. 2000. Impact of a local newspaper campaign on the uptake of the measles mumps and rubella vaccine. Journal of Epidemiology & Community Health, 54(6):473–474.

Hamdy Mubarak, Sabit Hassan, Shammur Absar Chowdhury, and Firoj Alam. 2022. Arcovidvac: Analyzing arabic tweets about covid-19 vaccination. arXiv preprint arXiv:2201.06496.

Sadiq Muhammed T and Saji K Mathew. 2022. The disaster of misinformation: a review of research in social media. International journal of data science and analytics, 13(4):271–285.

Goran Muric, Yusong Wu, and Emilio Ferrara. 2021. Covid-19 vaccine hesitancy on social media: building a public twitter data set of antivaccine content, vaccine misinformation, and conspiracies. JMIR public health and surveillance, 7(11):e30642.

Dr Greg Nyilasy. Fake news in the age of covid-19.

Greg Nyilasy. 2019. Fake news: When the dark side of persuasion takes over. International Journal of Advertising, 38(2):336–342.

OWID. Data on covid-19 by our world in data.

Oxford Languages. 2021. Oxford Word of the Year 2021 | Oxford Languages.

Francesco Pierri, Brea L Perry, Matthew R DeVerna, Kai-Cheng Yang, Alessandro Flammini, Filippo Menczer, and John Bryden. 2022. Online misinformation is linked to early covid-19 vaccination hesitancy and refusal. Scientific reports, 12(1):5966.

Jacob Poushter, Caldwell Bishop, and Hanyu Chwe. 2018. Social media use continues to rise in developing countries but plateaus across developed ones. Pew research center, 22:2–19.

Neha Puri, Eric A Coomes, Hourmazd Haghbayan, and Keith Gunaratne. 2020. Social media and vaccine hesitancy: new updates for the era of covid-19 and globalized infectious diseases. Human vaccines & immunotherapeutics, 16(11):2586–2593.

Gaurav Sahu, Pau Rodriguez, Issam Laradji, Parmida Atighehchian, David Vazquez, and Dzmitry Bahdanau. 2022. Data augmentation for intent classification with off-the-shelf large language models. In Proceedings of the 4th Workshop on NLP for Conversational AI, pages 47–57, Dublin, Ireland. Association for Computational Linguistics.

Shannon Schumacher and Nicholas Kent. 2020. 8 charts on internet use around the world as countries grapple with covid-19.

Qiang Sheng, Juan Cao, Xueyao Zhang, Rundong Li, Danding Wang, and Yongchun Zhu. 2022. Zoom out and observe: News environment perception for fake news detection. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 4543–4556, Dublin, Ireland. Association for Computational Linguistics.

Alan Smith, Joanne Yarwood, and David M Salisbury. 2007. Tracking mothers' attitudes to mmr immunisation 1996–2006. Vaccine, 25(20):3996–4002.

Amir Sodikin. 2022. When mass media creates information disaster, an analysis of twitter conversations regarding rumors surrounding the effects of the covid-19 vaccine. Master's thesis, Paramadina University.

Maxwell Weinzierl and Sanda Harabagiu. 2022a. Identifying the adoption or rejection of misinformation targeting covid-19 vaccines in twitter discourse. In Proceedings of the ACM Web Conference 2022, pages 3196–3205.

Maxwell Weinzierl and Sanda Harabagiu. 2022b. Vaccinelies: A natural language resource for learning to recognize misinformation about the covid-19 and hpv vaccines. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6967–6975.

Maxwell A Weinzierl and Sanda M Harabagiu. 2021. Automatic detection of covid-19 vaccine misinformation with graph link prediction. Journal of biomedical informatics, 124:103955.

WHO. 2006. Polio eradication in the african region: Progress report.

World Bank. 2022. Middle income countries overview: Development news, research, data | world bank.

## A Annexe

## A.1 Termes de requête liés au vaccin

Nous avons utilisé la requête de recherche suivante :

"vaccine OR vaccines OR vaccination OR vaccinate OR vaccinated OR jab OR jabs OR vax OR vaxxed OR anti-vax OR anti-vaxxer OR antivax OR antivaxxer OR inoculate OR vaxes OR vaxing OR vaxxes OR vaxxing OR vaxxie OR (shot NOT (party OR parties OR drinking OR drunk OR booze OR vodka OR tequila OR whisky OR alcohol OR wine OR beer OR hangover OR wasted OR hungover OR cocktail))OR (shots NOT (party OR parties OR drinking OR drunk OR booze OR vodka OR tequila OR whisky OR alcohol OR wine OR beer OR hangover OR wasted OR hungover OR cocktail))"

Nous avons également inclus des termes spécifiques aux pays, notamment "vacina", "injecao" et "Zé Gotinha" pour le Brésil ; et "vaksin" et "suntik" pour l'Indonésie selon le Oxford Languages Word for Vax (Oxford Languages, 2021).

## A.2 Invites d'entrée pour la classification zero-shot et few-shot de GPT-3

Les figures 6 et 7 montrent des exemples d’invites de saisie pour la détection de la désinformation et des thèmes de désinformation, respectivement. Pour des raisons de concision, les exemples few-shot et les étiquettes correspondantes sont remplacés par des marqueurs.

p13-01.png

Figure 6 : Invites d'entrée pour la classification de la désinformation

p13-02.png

Figure 7 : Invites de saisie pour la classification des thèmes de désinformation
