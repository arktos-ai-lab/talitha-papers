> Machine translation (fr) of "Geo-parsing and Geo-Visualization of Road Traffic Crash Incident Locations from Print Media for Emergency Response and Planning" by Patricia Ojonoka Idakwo, Olubayo Adekanmbi, Anthony Soronnadi, Amos David, https://openreview.net/forum?id=3eKM1dQzKW, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## GEO-PARSING ET GEO-VISUALISATION DES LOCALISATIONS DES ACCIDENTS DE LA CIRCULATION ROUTIÈRE À PARTIR DES MÉDIAS IMPRIMÉS POUR LES INTERVENTIONS D'URGENCE ET LA PLANIFICATION

Patricia Ojonoka Idakwo, Olubayo Adekanmbi, Anthony Soronnadi, Amos David

**Affiliations**  
Patricia Ojonoka Idakwo ∗, Olubayo Adekanmbi & Anthony Soronnadi  
Data Science Nigeria  
AI Hub, 33 Queens Street, Alagomeji  
Yaba, Lagos, Nigeria  
  
Amos David  
School of Computing and Information Technology  
African University of Science and Technology  
Abuja, Nigeria  


## RÉSUMÉ

Les accidents de la route (RTC) sont une préoccupation majeure de santé publique à l'échelle mondiale, particulièrement au Nigeria où le transport routier est le mode de transport le plus courant. Dans cet article, nous présentons une approche pour la récupération et la visualisation d'informations géographiques liées au RTC à partir d'articles de presse utilisant la technique de traitement du langage naturel de géo-analyse pour les interventions d'urgence et la planification. Pour capturer les détails RTC avec un haut degré d'exactitude et de précision, nous avons créé un jeu de données à partir d'articles de presse nigérians liés aux RTC, et développé les modèles de reconnaissance d'entités nommées (NER) RTC-NER de référence et RTC-NER personnalisés basés sur spaCy en utilisant le jeu de données RTC. Nous avons évalué et comparé leurs performances en utilisant les métriques standard de précision, de rappel, et de score f1. Le RTC-NER a mieux performé que le modèle de base RTC-NER pour les trois métriques avec une précision de 93,63, un rappel de 93,61, et un score f1 de 93,62. Nous avons ensuite utilisé les modèles pour la reconnaissance de toponymes afin d'extraire les détails de localisation des RTC, la résolution de toponymes pour récupérer les coordonnées géographiques correspondantes, et enfin, la géovisualisation des données pour afficher l'environnement des incidents de RTC pour la réponse et la planification d'urgence. Notre étude met en lumière le potentiel des données non structurées pour la prise de décision dans les réponses d'urgence et la planification des RTC au Nigeria.

## 1 INTRODUCTION

Les accidents de la route (RTC) sont un défi développemental et une préoccupation majeure de santé publique. En 2016, les blessures dues aux RTC étaient la neuvième cause de décès parmi les personnes de tous âges et la première cause de décès parmi les enfants et les jeunes adultes, avec environ 1,2 million de décès dans le monde (WHO, 2015). Il y a eu un nombre croissant de décès dus aux blessures liées aux RTC chez les jeunes dans les pays à revenu faible et intermédiaire au fil des ans, environ 44 % de ces décès étant survenus dans des pays à revenu intermédiaire inférieur tels que le Nigeria Ahmed et al. (2023); Awoniyi et al. (2022).

Le Nigeria a la plus forte proportion de blessures et de décès dus aux RTC en Afrique, les RTC étant la principale cause de décès liés à des traumatismes, la troisième cause de décès et la cause la plus fréquente d'invalidité Onyemaechi & Ofoma (2016). Il y a eu un afflux de véhicules au Nigéria au fil des ans, ce qui a entraîné une augmentation de la circulation routière et des RTC Audu et al. (2021); Rembalovich et al. (2020). Pour que le Nigéria atteigne l'objectif de la Décennie d'action pour la sécurité routière 2021-2030 des Nations Unies consistant à réduire de moitié le nombre de décès dus à des blessures RTC d'ici 2030 grâce à des interventions rapides après les accidents Rosen et al (2022), il est impératif que les technologies émergentes telles que l'apprentissage automatique soient appliquées aux données RTC pour des interventions d'urgence et une planification basées sur les données.

Les incidents RTC sur les routes du Nigeria sont rapportés en détail dans les médias imprimés; par conséquent, les informations extraites des données textuelles dans les articles de presse conviennent aux interventions d'urgence et à la planification des RTC Shivakoti (2016). Les détails de localisation RTC peuvent être extraits de ces rapports en utilisant une technique de traitement du langage naturel (NLP) appelée Geo-parsing, qui est une composante essentielle de la récupération d'informations géographiques (GIR) et de l'extraction d'informations géographiques (GIE) pour l'analyse et la visualisation géospatiales Wang et al. (2022).

Le géo-parsing est le processus d'extraction des toponymes (noms de lieux ou entités de localisation) du texte, et de les relier aux coordonnées géographiques correspondantes en deux étapes clés: la résolution des toponymes et la reconnaissance des toponymes Liu et al. (2022). La reconnaissance toponymique (reconnaissance d'entité de localisation) est un sous-ensemble de la reconnaissance d'entité nommée (NER) impliquant l'identification des toponymes dans le texte tels que les articles de presse, les publications sur les médias sociaux et d'autres formes de littérature Ma et al. (2023). La résolution des toponymes (géocodage) consiste à lier les toponymes avec les coordonnées géographiques correspondantes telles que la latitude et la longitude.

Dans cette étude, nous avons employé une approche intégrée pour le géo-parsing via un NER personnalisé afin de mettre en œuvre un modèle NER spécifique au domaine pour les articles de presse RTC, avons géocodé les informations géographiques extraites et avons effectué une géo-visualisation. Nous avons développé les modèles RTC-NER Baseline et RTC-NER, et comparé leurs performances dans la reconnaissance des toponymes dans les articles de presse liés au RTC.

La contribution de cette étude à la recherche implique la création d'un ensemble de données RTC, de modèles RTC NER pour la reconnaissance toponyme dans une approche intégrée de géo-analyse et de géo-visualisation des lieux d'incident RTC pour une intervention et une planification d'urgence rapides.

## 2 MÉTHODOLOGIE

Le cadre méthodologique de la figure 1 utilisé pour l'étude. Il comprend 4 étapes clés à savoir : la collecte de données ; le pré-traitement des données et l'entraînement personnalisé du modèle NER ; le géo-parsing ; et la géo-visualisation.

p02-01.png

Figure 1: Cadre méthodologique

## 2.1 COLLECTE DES DONNÉES

Pour assembler un ensemble de données complet sur les accidents de la route au Nigeria, une requête combinant les termes RTC "Accidents de la route + accident" a été utilisée pour rechercher les médias imprimés en ligne nigérians: DailyPost, The Sun et Punch. La requête a permis d'obtenir 856 articles de presse publiés sur une période de sept ans, entre le 2 octobre 2015 et le 9 octobre 2023.

Tableau 1 : Distribution des mots du jeu de données

p03-01.png

Cette approche de constitution de jeux de données à partir de la couverture médiatique des RTC est sujette à des biais qui pourraient conduire à des jeux de données non représentatifs (Tim et al., 2015) et éventuellement réduire l'exactitude de nos modèles. Certains de ces biais sont les suivants : le biais de la victime (les accidents de la circulation impliquant des célébrités, des politiciens ou des entités de premier plan reçoivent plus de couverture que les accidents impliquant des particuliers); le biais de la gravité (couverture médiatique axée sur les accidents avec un nombre élevé de victimes); le biais du lieu (rapport médiatique des accidents de la circulation dans les centres urbains par opposition aux zones rurales en raison de la concentration de journalistes et de la forte population dans les centres urbains); le biais du type de véhicule (rapport médiatique des accidents de la circulation impliquant des autobus et des voitures par opposition à ceux impliquant des piétons et des motocyclettes); et le biais temporel (les rapports médiatiques portent habituellement sur des incidents plus récents, négligeant ainsi les accidents de la circulation plus anciens).

## 2.2 PRÉTRAITEMENT DES DONNÉES ET ENTRAÎNEMENT DES MODÈLES

Les données ont été nettoyées en utilisant des expressions régulières Python pour supprimer les caractères non ASCII, les espaces superflus, les guillemets et d'autres signes de ponctuation tels que les points d'interrogation de chaque article de presse. Pour accroître les détails et la précision, un prétraitement supplémentaire des données a été effectué selon une approche en deux étapes illustrée à la figure 2.

Dans la phase 1, un ensemble de données plus petit et gérable de 212 articles de presse a été sélectionné au hasard à partir du corpus RTC. L'ensemble de données a été divisé en données d'entraînement (171) et de test (41) en utilisant la règle 80-20 pour l'annotation.

La phase 2 impliquait la mise à l’échelle de l’ensemble des données de 856 articles de presse. La tokenisation des phrases a ensuite été réalisée à l'aide de la bibliothèque python nlp pour diviser l'ensemble du corpus en 9584 phrases. Basé sur la structure des phrases des reportages d'actualité routières (RTC) nigérians, les phrases qui ne contenaient pas de mots tels que 'route', 'autoroute', 'voie express', 'village', 'ville', 'communauté', 'zone de gouvernement local', 'zgl', 'état', 'centre', 'centre', 'hôpital' ou 'clinique' ont été filtrées, laissant 4218 phrases. L'ensemble de données a été divisé en données d'entraînement (3374) et de test (844) en utilisant la règle 80-20 pour l'annotation.

## 2.2.1 DISTRIBUTION DES MOTS DANS LES ENSEMBLE DE DONNÉES

Pour développer un NER robuste et efficace et le dé-biaiser afin d'éviter l'apprentissage par raccourci dans le modèle RTC-NER, la distribution des mots qui se traduisent en entités dans le RTC-NER a été examinée Ma et al. (2023). Les mots qui représentent les routes, les lieux et les hôpitaux ont été regroupés en conséquence pour les jeux de données d'entraînement et de test à chaque itération, comme suit : Routes [Route, Autoroute, Voie express] ; Lieu [Village, Ville, Communauté, Zone de gouvernement local (ZGL), État] ; et Hôpital [centre, centre, hôpital, clinique]. La répartition en pourcentage des occurrences de mots liés aux RTC dans le tableau 1 montre une répartition presque égale des groupes de mots dans les jeux de données d'entraînement et de test dans les deux itérations, l'entraînement représentant environ 80 pour cent et le test environ 20 pour cent, conformément à la règle 80-20 pour la division des données en données d'entraînement et de test. La performance équilibrée des deux modèles RTC-NER est donc assurée.

## 2.2.2 ANNOTATION DE CORPUS AVEC SPACY NER ANNOTATOR

Un outil d'annotation appelé « NER-Annotator », une interface Web conviviale pour l'annotation manuelle d'entités pour l'entraînement du modèle spaCy, a été utilisé (Kapan et al., 2022). Nous avons défini un ensemble d'étiquettes/balises personnalisées pertinentes pour les incidents RTC, comme le montre le tableau 2. Les données d'entraînement et de test ont été converties en fichiers .txt individuels en entrée et les fichiers JSON ont été produits en sortie du NER-Annotator. Trouvez une capture d'écran de l'interface web NER-annotator dans la Figure 3.

p04-01.png

Figure 2 : Approche en deux phases pour le prétraitement des données et l'entraînement du modèle

p04-02.png

Figure 3 : Interface NER-Annotateur SpaCy

## 2.2.3 ENTRAÎNEMENT NER AVEC SPACY 3.61

SpaCy 3.61 est une bibliothèque open-source basée sur Python pour le TAL avec plusieurs modèles pré-entraînés multilingues tels que 'en core web sm' qui peut identifier jusqu'à 18 entités allant des personnes, des dates, des villes aux organisations Satheesh et al. (2020) ; Kapan et al. (2022). En outre, spaCy fournit des fonctionnalités pour le développement et le réentraînement de modèles NER personnalisés sur des entités spécifiques au domaine, car ses modèles pré-entraînés ne parviennent pas à identifier ces entités dans le texte Berragan et al. (2022); Sharma & Mohania (2022). Le choix de SpaCy 3.61 pour l'entraînement du modèle NER reposait donc sur sa facilité d'utilisation, son coût-efficacité, sa flexibilité et son efficacité, nous permettant de nous concentrer sur la préparation des données et le développement du modèle, compte tenu de la complexité du corpus RTC.

Tableau 2 : Étiquettes personnalisées utilisées pour notre corpus RTC

p05-01.png

Le pipeline d'entraînement impliquait l'ajustement fin du modèle SpaCy NER vierge avec nos jeux de données d'entraînement annotés pour développer les modèles RTC-NER Baseline et RTC-NER. Le modèle RTC-NER Baseline a été entraîné en 4200 étapes (époques) tandis que le modèle RTC-NER a été entraîné en 4600 étapes (époques). Les deux ont été entraînés sur un seul GPU A100 de Google Colab en utilisant l'architecture "spacy.TransitionBasedParser.v2" pour la reconnaissance d'entités nommées (NER) ; les pipelines "tok2vec" et "ner" ; les tokeniseurs "spacy.Tokenizer.v1" ; l'optimiseur "Adam.v1" ; une taille de lot de 1000 ; un taux de dropout de 0,1 ; un taux d'apprentissage de 0,001 et une fréquence d'évaluation de 200.

## 2.3 GEO-PARSING

La reconnaissance des toponymes a été réalisée à l'aide de la référence RTC-NER et des modèles RTC-NER pour le GIR, tandis que la résolution des toponymes a été effectuée avec l'API Google Geocoding. Le choix de l'API Google pour le géocodage reposait sur son rapport coût-efficacité, sa grande exactitude, sa facilité d'utilisation et sa vaste couverture mondiale pour un géocodage précis Lemke D (2015). La sortie du géoparsage sur un échantillon d'articles d'actualités RTC de test est affichée dans la Figure 4.

## 2.4 GEOVISUALISATION

Les résultats de l'analyse géographique des toponymes de l'échantillon présenté à la figure 4 ont été affichés sur une carte interactive Leaflet, comme le montre la figure 5. Cela a été fait en utilisant Folium, une bibliothèque Python pour la visualisation des données géographiques dans Jupyter notebook Kurada et al. (2021); Aghav et al. (2022).

## 3 RÉSULTATS ET DISCUSSION

Les résultats de l'étude sont regroupés en métriques de performance pour le modèle de base RTC-NER et les modèles RTC-NER, ainsi que pour les entités de chaque modèle. Les résultats de la recherche sous la forme des informations géographiques et des cartes extraites des étapes de géo-analyse et de géo-visualisation sont également discutés ci-dessous.

Tableau 3 : Comparaison des modèles RTCNER de référence et RTCNER

p06-01.png

## 3.1 ÉVALUATION DES PERFORMANCES

La performance des modèles NER personnalisés a été mesurée à l'aide de métriques standard telles que la précision, le score F1 et le rappel (Kapan et al., 2022). Les données d'essai utilisées pour l'évaluation du modèle étaient de 44 articles de presse pour le modèle RTC-NER Baseline et de 844 phrases pour le modèle RTC-NER.

Le tableau 3 montre que le modèle RTC-NER est globalement plus performant que le modèle de référence RTC-NER pour les trois métriques, avec une précision de 93,63, un rappel de 93,61 et un F-Score de 93,62. En s'appuyant sur les valeurs de précision et de rappel, le modèle RTC-NER produit moins de prédictions faussement positives (identifier des non-entités comme des entités) et manque moins de prédictions vraies positives (ne pas réussir à identifier les entités réelles).

Le rendement des modèles au niveau des entités présenté au tableau 4 confirme que le modèle RTC-NER avec un plus grand nombre de données d’entraînement a obtenu un meilleur rendement global que le modèle RTC-NER de référence. Toutes les entités RTC-NER ont obtenu de meilleures performances que celles du RTC-NER Baseline, avec ROADS ayant le score F1 le plus élevé de 97,71 et LANDMARK ayant le score F1 le plus bas de 88,82.

Pour le rappel et la précision, LANDMARK a obtenu la plus faible cote de rappel de 85,56; SUBURB a obtenu la plus faible cote de précision de 86,84 parmi les entités du modèle RTC-NER. Ainsi, la probabilité que le modèle RTC-NER ne parvienne pas à identifier les entités « LANDMARK » réelles est la plus élevée, tandis que la probabilité d'identifier des non-entités comme des entités « SUBURB » est la plus élevée. Cela est probablement dû au fait que les entités 'LANDMARK' et 'SUBURB' sont apparues le moins de fois dans les jeux de données d'entraînement, car les points de repère ne sont pas souvent utilisés pour décrire les lieux d'incidents RTC dans les articles de presse, tandis que les incidents RTC dans les banlieues ne sont pas souvent signalés dans les articles de presse en raison d'un biais de lieu.

Tableau 4 : Comparaison des modèles RTC-NER de référence et RTC-NER à l’échelle de l’entité

p06-02.png

## 3.2 GEO-PARSING ET GEO-VISUALISATION

La phase de géoparsage a produit des toponymes à partir de l'article d'actualité RTC échantillonné, ainsi que leur latitude et longitude correspondantes, comme le montre la Figure 4. Celles-ci sont ensuite visualisées sur une carte interactive, comme le montrent les figures 5 et 6.

Après avoir détecté trois latitudes et longitudes uniques dans l'article d'actualité RTC, la carte Web interactive affiche les points représentant ces ensembles uniques de coordonnées. Le nom de la route: 'Lagos-Ibadan Expressway', peut être vu sur la ligne rouge de la carte à la figure 5, tandis que les trois points distincts peuvent être vus comme des marqueurs bleus à la figure 6.

Dans la figure 5, les coordonnées pointent vers le centre de la route identifiée, et pas nécessairement à l'endroit exact sur la route où le RTC s'est produit. Selon Wang et al. (2022), les points situés au centre des villes, des villages ou des caractéristiques géospatiales polygonales/linéaires sont la sortie habituelle de la géo-analyse des toponymes à partir du texte, ce qui entraîne un décalage de distance entre les lieux réels des événements et les lieux géo-analysés. Dans notre étude, les écarts de distance peuvent réduire de manière drastique la précision et l'efficacité des modèles RTC-NER, entraînant un retard dans les soins post-accident des victimes, des pertes de vies, une baisse de confiance des premiers intervenants dans la réponse d'urgence, ainsi qu'introduire du bruit dans les données de localisation RTC, les rendant peu fiables pour une analyse spatiale ultérieure telle que l'identification des points chauds RTC.

p07-01.png

Figure 4 : Latitude et longitude de certains toponymes RTC extraits

Pour surmonter le défi des décalages de distance, nous avons identifié des entités telles que « LANDMARK » et « HOSPITAL » qui représentent des points sur la surface terrestre pour déterminer les sites réels des incidents RTC. Dans notre échantillon d'article de presse sur les accidents de la route, les toponymes reconnus qui sont des points sur la surface de la Terre sont : Victory Hospital, Ogbere (HOSPITAL) et près du camp Foursquare, Ajebo (LANDMARK).

Au Nigéria, le choix de l'hôpital par les équipes de sauvetage RTC est fondé sur la disponibilité du personnel médical, de l'équipement ou de l'espace dans le service des urgences, et pas nécessairement sur la proximité du lieu de l'incident RTC. En tant que tels, les hôpitaux ne sont pas aptes à être utilisés comme déterminants des lieux d'incidents RTC. Les points de repère, en revanche, ont des relations spatiales avec les sites réels des RTC et donnent un aperçu plus précis des lieux des incidents RTC ; par conséquent, ils sont plus pertinents pour notre étude. À la figure 5, le point réel sur la route où l'incident RTC s'est produit se trouve à l'intérieur d'une zone tampon du repère (c'est-à-dire la zone couverte par le cercle bleu clair).

p07-02.png

Figure 5: Carte montrant l'emplacement de la route RTC (autoroute Lagos-Ibadan)

## 4 CONCLUSION ET TRAVAUX FUTURS

Dans cet article, nous avons développé un cadre méthodologique étendu pour les modèles NER spécifiques au domaine RTC, à savoir RTC-NER Baseline et RTC-NER, qui ont tous deux des scores d'exactitude et de précision très élevés et des performances globales élevées. Avec un ajustement fin sur un corpus plus grand, le modèle RTC-NER a surpassé le modèle RTC-NER Baseline pour atteindre l'objectif initial de GIR des entités RTC à partir d'articles de presse liés aux RTC. Les coordonnées géographiques des toponymes ont ensuite été extraites pour la géo-visualisation de l'environnement de l'incident RTC.

p08-01.png

Figure 6 : Carte des toponymes liés au RTC

Une limitation de l'étude est la non-représentation de l'ensemble de données en raison de biais dans les reportages médiatiques de RTC qui pourraient affecter l'exactitude de nos modèles. Une autre est la distance de décalage entre l'emplacement réel de l'incident RTC et l'emplacement géo-analysé, ce qui pourrait avoir une incidence sur les décisions d'intervention d'urgence et de planification. Dans notre étude, ce défi de décalage de distance a été surmonté en identifiant l'entité 'LANDMARK' pour une géo-visualisation plus précise et fiable des emplacements des incidents RTC.

Les résultats de cette étude, y compris l'ensemble de données RTC personnalisé et les modèles RTC-NER pour le géo-analyse des emplacements d'incidents RTC, peuvent être rendus disponibles ouvertement pour des recherches supplémentaires dans les interventions d'urgence et la planification. Ils constituent également une référence pour les travaux futurs visant à réduire les biais dans le jeu de données en incluant d'autres sources de données telles que les médias sociaux et les rapports officiels d'accidents de la route (RTC), ainsi qu'à réduire les distances de décalage entre les lieux des accidents RTC et les lieux géo-parsés. De plus, le modèle RTC-NER peut être optimisé pour une meilleure performance grâce à l'ajustement des hyperparamètres.

## Notes

∗ Additional Affiliation: School of Computing and Information Technology, African University of Science and Technology, Abuja, Nigeria 

## RÉFÉRENCES

Shubham Aghav, Prashant Solanki, and Sushila Palwe. Gis for disaster management: A system to aid users with relevant information. In Proceedings of the Third International Conference on Information Management and Machine Intelligence: ICIMMI 2021, pp. 159–165. Springer, 2022.

Sirwan K Ahmed, Mona G Mohammed, Salar O Abdulqadir, Rabab G Abd El-Kader, Nahed A ElShall, Deepak Chandran, Mohammad E Ur Rehman, and Kuldeep Dhama. Road traffic accidental injuries and deaths: A neglected global health issue. Health science reports, 6(5):e1240, 2023.

Akeem A Audu, Olufemi F Iyiola, Ayobami A Popoola, Bamiji M Adeleye, Samuel Medayese, Choene Mosima, and Nunyi Blamah. The application of geographic information system as an intelligent system towards emergency responses in road traffic accident in ibadan. Journal of transport and supply chain management, 15:17, 2021.

Oluwafunbi Awoniyi, Alexander Hart, Killiam Argote-Aramendiz, Amalia Voskanyan, Ritu Sarin, Michael S Molloy, and Gregory R Ciottone. Trend analysis on road traffic collision occurrence in nigeria. Disaster medicine and public health preparedness, 16(4):1517–1523, 2022.

Cillian Berragan, Alex Singleton, Alessia Calafiore, and Jeremy Morley. Transformer based named entity recognition for place name extraction from unstructured text. International Journal of Geographical Information Science, pp. 1–20, 2022. ISSN 1365-8816.

Almazhan Kapan, Suphan Kirmizialtin, Rhythm Kukreja, and David Joseph Wrisley. Fine-tuning ner with spacy for transliterated entities found in digital collections from the multilingual persian gulf. volume 3232, pp. 288–296. CEUR Workshop Proceedings, 2022.

Ramachandra Rao Kurada, Y Ramu, and Sunil Pattem. Lessoning geospatial visualizations on real-time data. In 2021 IEEE International Conference on Computation System and Information Technology for Sustainable Solutions (CSITSS), pp. 1–6. IEEE, 2021.

Heidinger O Hense HW Lemke D, Mattauch V. Who hits the mark? a comparative study of the free geocoding services of google and openstreetmap. Proceedings of the 2022 International Conference on Multimodal Interaction, 77(8-9), 2015.

Zilong Liu, Krzysztof Janowicz, Ling Cai, Rui Zhu, Gengchen Mai, and Meilin Shi. Geoparsing: Solved or biased? an evaluation of geographic biases in geoparsing. AGILE: GIScience Series, 3: 9, 2022.

Ruotian Ma, Xiaolei Wang, Xin Zhou, Qi Zhang, and Xuan-Jing Huang. Towards building more robust ner datasets: An empirical study on ner dataset bias from a dataset difficulty view. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pp. 4616–4630, 2023.

NOC Onyemaechi and Uchenna R Ofoma. The public health threat of road traffic accidents in nigeria: A call to action. Annals of medical and health sciences research, 6(4):199–204, 2016.

Georgy Rembalovich, Vyacheslav Terentyev, Konstantin Andreev, Nikolay Anikin, and Vladimir Teterin. Improving the emergency system for a traffic accident. In IOP Conference Series: Materials Science and Engineering, volume 918, pp. 012072. IOP Publishing, 2020.

Heather E Rosen, Imran Bari, Nino Paichadze, Margaret Peden, Meleckidzedeck Khayesi, Jesús Monclús, and Adnan A Hyder. Global road safety 2010–18: an analysis of global status reports. Injury, 2022.

K Satheesh, A Jahnavi, L Iswarya, K Ayesha, G Bhanusekhar, and K Hanisha. Resume ranking based on job description using spacy ner model. International Research Journal of Engineering and Technology, 7(05):74–77, 2020.

Shreya Sharma and Mukesh K. Mohania. Comparative analysis of entity identification and classification of indian epics. pp. 404–413, 2022. doi: 10.1145/3536221.3556573.

Dinesh Shivakoti. Automatic detection and extraction of event locations in news report to locate in map. Master's thesis, University of Stavanger, Norway, 2016.

De Ceunynck Tim, De Smedt Julie, Daniels Stijn, Wouters Ruud, and Baets Michèle. "crashing the gates" - selection criteria for television news reporting of traffic crashes. volume 80, pp. 142–152. Elsevier, 2015.

Shu Wang, Xinrong Yan, Yunqiang Zhu, Jia Song, Kai Sun, Weirong Li, Lei Hu, Yanmin Qi, and Huiyao Xu. New era for geo-parsing to obtain actual locations: A novel toponym correction method based on remote sensing images. Remote Sensing, 14(19):4725, 2022.

World Health Organization WHO. Global status report on road safety 2015. World Health Organization, 2015.
