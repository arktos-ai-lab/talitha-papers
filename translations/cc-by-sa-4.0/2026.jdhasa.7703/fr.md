> Machine translation (fr) of "Digital inequalities, placemaking and geographical diversity in tweets about Cape Town railways, 2010 - 2022" by Marion Walton, https://upjournals.up.ac.za/index.php/dhasa/article/view/7703, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Inégalités numériques, aménagement de l'espace et diversité géographique dans les tweets sur les chemins de fer de Cape Town, 2010 - 2022

Marion Walton

**Affiliations**  
Marion Walton  
Centre for Film and Media Studies  
University of Cape Town  


## Résumé

Le placemaking numérique est impliqué dans les relations de pouvoir et peut exposer les inégalités, les exclusions et les effacements. Une archive longitudinale de 5606 tweets géolocalisés à Cape Town a été collectée pour explorer les pratiques de placemaking et les inégalités dans les messages des navetteurs sur les voyages en train dans la ville au cours de la période 2010-2022. La reconnaissance d'entités nommées (NER) a identifié 1755 tweets de cette archive comme un enregistrement du placemaking numérique concernant les principales lignes de train au Cap. Un biais soutenu dans le temps en faveur de la Southern Line suburbaine est détecté. Des schémas de noyau-périphérie marqués mettent en évidence les principaux pôles de correspondance dans la collection, tandis que les mesures de diversité indiquent de légères augmentations de la diversité géographique dans le système ferroviaire au fil du temps. Les biais structurels dans l’accès aux moyens de placemaking numérique façonnent ainsi cette archive. Bien qu’il n’y ait pas de lien de causalité, un biais géographique similaire vers les lieux socialement hégémoniques dans le système était apparent lors de l’utilisation d’un LLM pour annoter un échantillon de tweets (n = 350). Les biais algorithmiques étaient encore plus prononcés dans un échantillon synthétique de tweets générés par LLM sur le système ferroviaire, qui se concentraient majoritairement sur les attractions locales de la Southern Line. Ainsi, les outils d'IA générative utilisés pour lire l'archive introduisent eux-mêmes des biais algorithmiques et perpétuent potentiellement des valeurs par défaut numériques socialement hégémoniques.

## 1 Introduction

Bien que le droit à la liberté de circulation soit constitutionnellement protégé en Afrique du Sud, les mobilités quotidiennes des habitants du Cap continuent d’être façonnées par les conséquences spatiales de la dépossession, de la ségrégation, du développement axé sur le marché, de la gentrification et de décennies de paroles en l’air en faveur de politiques progressistes. Bien que l'ampleur de la ségrégation ait diminué, en 2011 Cape Town restait la ville la plus inégale d'Afrique du Sud (Turok et al., 2021).

Le Twitter Train Stories est une archive longitudinale (2010-2022) de 5606 tweets, tous géolocalisés à Cape Town. Les archives ont été recueillies pour explorer comment le placemaking sur la plateforme Twitter peut fournir des aperçus sur les mondes différents et inégaux des expériences des navetteurs du transport ferroviaire dans la ville.

Les modèles de fondation GenAI commerciaux tels que ChatGPT d'OpenAI, Gemini de Google et Claude d'Anthropic sont utilisés dans le monde entier pour des tâches quotidiennes, y compris la recherche d'information. Les chercheurs se demandent dans quelle mesure de tels modèles sont géographiquement biaisés en faveur du Nord mondial et quelles pourraient être les conséquences de tels biais sur les interactions des utilisateurs à travers le monde (Liu et al., 2026). Cet article explore certains biais géographiques locaux des LLMs et des outils NER dans le contexte de Cape Town, les comparant avec les inégalités et les exclusions identifiées dans l'archive Twitter Train Stories pour mettre en évidence comment le biais structurel, le biais de données et le biais algorithmique sont séparément impliqués dans la construction de lieux et l'inégalité numérique et comment ceux-ci peuvent également influencer les outils utilisés en sciences sociales computationnelles et en humanités numériques.

La cartographie de ces enregistrements révèle des inégalités de participation et une répartition inégale des pratiques de placemaking. Bien que les modèles d’IA générative soient utiles dans de tels exercices de cartographie, ils peuvent à la fois refléter et perpétuer les préjugés géographiques hégémoniques de la société au sens large.

## 1.1 Le train de banlieue, lieu et espace à Cape Town

En Afrique du Sud, la dépossession racialisée et la planification urbaine de l’apartheid ont périphérisé la majorité dans des logements de fortune dans les townships et les établissements informels, créant des disparités fondamentales dans l’accès au logement et au travail (Czeglédy, 2004) et des inégalités de mobilité qui persistent aujourd’hui.

La conception radiale des chemins de fer, construite aux époques coloniale et de l'apartheid, a séparé les passagers par race dans des wagons distincts et a établi des lignes distinctes desservant des zones racialement ségréguées. La ligne Southern a été initialement développée à l'époque coloniale pour relier le CBD de Cape Town avec les banlieues périphériques et la côte de False Bay, tandis que les lignes Cape Flats et Central transportaient les navetteurs depuis des townships racialement ségrégués (Pirie, 2013). Les trains demeurent la forme de transport en commun la plus lente et la moins sûre (Statistics South Africa, 2020; Vanderschuren et Lane-Visser, 2025).

## 1.2 Création de lieux

L'idée de la création de lieux reconnaît l'importance des conditions urbaines de la vie quotidienne et de la production de l'espace par la pratique sociale, les phénomènes sensoriels et les "produits de l'imagination" (Lefebvre, 1991). L'espace est habité et construit à mesure qu'il est lu, tandis que la signification est produite et reproduite dans l'espace. Ces dimensions matérielles, sociales et sémiotiques créent et recréent les lieux. La recherche en aménagement urbain s’est concentrée sur des stratégies délibérées d’aménagement urbain visant à améliorer la sécurité, l’esthétique, la vivacité et l’activité (Chidambara, 2019). Dans le tourisme, les lieux sont commercialisés, générant de multiples versions, attachements et significations à consommer, avec le "branding de destination" façonnant la manière dont les visiteurs et les locaux imaginent et consomment les lieux (Bickford-Smith, 2009). La création de lieux est également impliquée dans le sens des frontières et les luttes de pouvoir associées à l’imposition de frontières, ainsi que dans les tensions autour des lieux et les transgressions potentielles impliquées dans le tourisme, la migration et la présentation de soi (Halegoua et Polson, 2021).

## 1.3 Digital placemaking

Les pratiques de placemaking numériques utilisent les médias numériques pour « créer un sentiment de place pour soi et / ou les autres », en créant des attachements émotionnels et en négociant un accès différentiel à la mobilité (Halegoua et Polson, 2021). Le processus de représentation numérique des lieux est impliqué dans les relations de pouvoir et peut exposer des inégalités, des exclusions et des effacements. Par exemple, en intégrant des perspectives queer, les pratiques de digital placemaking peuvent recréer les églises comme des sites d'appartenance religieuse queer à la fois en ligne et hors ligne (Figueroa et al., 2026).

## 1.4 Les médias sociaux, la détermination de l'emplacement et la création de lieux

Les technologies de placemaking telles que les GeoID utilisées pour cette étude font partie intégrante des plateformes sociales telles que Twitter, qui sont souvent utilisées comme applications mobiles et intègrent des systèmes d’intelligence de localisation, y compris des technologies de détermination de localisation, des bases de données, des pratiques de collecte de données et des algorithmes d’apprentissage automatique (Özkul, 2021). Özkul (2021) qualifie l'intelligence de localisation de « correction algorithmique », en ce sens que l'objectif de tels systèmes est d'identifier les allées et venues d'un utilisateur afin de trier et de classer la personne ainsi que les lieux qu'elle visite. L'un des objectifs de tels systèmes de "personnalisation" est d'ajuster plus précisément la publicité (Carah et al., 2024) afin de cibler des utilisateurs spécifiques dans des contextes suffisamment réceptifs.

Les technologies de placemaking ne sont qu’une partie de l’image. Les personnes s'approprient également les signifiants spatiaux dans leurs propres pratiques numériques de création de lieux, comme l'utilisation des hashtags tels que #egoli pour étiqueter une image ou une vidéo sur Instagram, ou l'utilisation de la géolocalisation pour suivre et partager leurs routines d'exercice sur des applications telles que Strava (Bosch, 2021).

## 1.5 Digital placemaking et biais géographique

Les pratiques quotidiennes de création de lieux numériques sont utilisées pour développer des bases de données mondiales de contenu apparemment universelles, telles que celles détenues par toutes les plateformes de médias sociaux, y compris Twitter.

Les chercheurs ont soulevé l'alerte sur les biais graves dans ces bases de données, comme par exemple, la couverture très disproportionnée des articles de Wikipédia sur les États-Unis et les pays européens (Graham et al., 2014). Bien que la couverture mondiale s'améliore, il existe encore des disparités (Yu et al., 2025) qui sont liées à la localisation et aux intérêts de création de lieux des éditeurs de Wikipedia. D'autres sources de biais géographiques sur Wikipédia sont dues à la provenance de l'information, comme par exemple, lorsque des articles sur des endroits dans le Sud global et sur l'Afrique en particulier sont créés de manière disproportionnée par des éditeurs qui vivent dans des pays du Nord global. Les conventions occidentales de préservation et de partage des connaissances se sont également révélées présenter de nombreux obstacles aux éditeurs locaux de Wikipédia, en particulier dans les communautés linguistiques à faibles ressources (Nigatu et al., 2024). Les biais structurels dans l’accès aux moyens de placemaking numérique produisent des biais de données géographiques sur le web et dans les données d’entraînement pour les LLM, qui sont perpétués par des biais algorithmiques dans les systèmes algorithmiques, y compris les modèles de langage (Baeza-Yates, 2018).

## 1.6 Placemaking avec reconnaissance d'entités nommées et GenAI

La reconnaissance d'entités nommées (NER) est une technique de traitement automatique des langues (TAL) utilisée pour automatiser l'identification d'entités spécifiques dans un texte, et est souvent réalisée aujourd'hui avec des LLMs et d'autres plongements de langage. Les biais de représentation sur Wikipedia influencent les outils utilisés pour les techniques contemporaines populaires de reconnaissance d'entités nommées car les modèles dits "de fondation" qui sous-tendent les systèmes commerciaux populaires d'IA générative sont prétraînés sur de vastes collections de contenu géographique numérique, y compris Wikipedia, et sur le contenu généré par les utilisateurs sur les plateformes sociales, qui reflètent eux-mêmes les pratiques et les schémas de création de lieux à l'échelle mondiale.

Les biais des LLM sont bien documentés dans la mesure où les chercheurs ont fait valoir qu'ils peuvent être considérés comme une propriété fondamentale de la technologie (Resnik, 2025). Il n'est donc pas surprenant que les LLMs intègrent des biais géographiques substantiels. Par exemple, les ensembles de données de référence utilisés pour tester l’exactitude avec laquelle les modèles peuvent répondre aux questions proviennent souvent de ressources telles que Wikipédia et ne représentent donc pas un éventail large et équilibré de régions géographiques (Liu et coll., 2026). Le biais de représentation géographique est connu pour être inhérent à de nombreux jeux de données d'entraînement benchmarkés, qu'ils soient textuels ou visuels (Liu et al., 2026).

L’intérêt à documenter l’équité et la représentation entre les régions géographiques s’arrête souvent au niveau des pays, et l’élaboration de modèles risque d’utiliser des repères qui perpétuent les inégalités en raison du biais d’agrégation (Liu et al., 2026).

Les discussions sur les biais géographiques font référence à la nécessité de comprendre la diversité géographique de ces sources comme leur richesse, ou le nombre de lieux auxquels elles font référence, ainsi que l’uniformité de la couverture, ou l’équilibre dans la quantité d’information fournie sur des lieux spécifiques (Liu et coll., 2026, 2025).

Lorsqu'ils ont été testés en matière d'exactitude factuelle à l'aide de données de développement de la Banque mondiale, les LLMs se sont révélés présenter de graves lacunes, avec des biais fondés sur la région géographique (favorisant les pays occidentaux) et le niveau de revenu des pays (Moayeri et al., 2024). Cette enquête a révélé un rendement particulièrement faible lorsque les LLM ont été invités à fournir des informations sur l'Afrique subsaharienne et des taux d'erreur plus élevés ont été associés aux pays à faible revenu en général.

Les grands modèles de langage (LLM) utilisés dans l'IA générative fonctionnent de manière inégale en raison à la fois des biais de représentation et des biais d'agrégation.

Le biais de représentation fait référence à l'utilisation de données d'apprentissage d'une région géographique pour des applications dans une autre. Par exemple, les ensembles de données de référence pour la vision par ordinateur Open Images et ImageNet se sont révélés fortement biaisés en faveur des États-Unis, 60 % des données d’entraînement provenant de six pays d’Europe et d’Amérique du Nord. (Liu et al., 2026) Le biais d'agrégation est inhérent à l'analyse spatiale et se produit lorsque des hypothèses généralisées sont utilisées dans des zones spatialement et géographiquement diverses.

Les disparités de géoparsage introduisent des biais supplémentaires. Le géoparsage consiste en une reconnaissance d'entités nommées pour identifier les toponymes (noms de lieux) et les résoudre en ensembles spécifiques de coordonnées (géocodage). La reconnaissance de toponymes implique la détection de noms de lieux dans un texte, en d'autres termes, il s'agit d'une tâche de reconnaissance d'entités nommées (Liu et al., 2026:206), tandis que la résolution de toponymes ou le géocodage identifie des coordonnées spécifiques associées au nom de lieu.

Une forme spécifique aux LLM de biais géographique observée dans le texte synthétique est la tendance à produire un ensemble limité de lieux par défaut "prototypiques" (Liu et al., 2026) qui conduit à une étroitesse géographique lors de la description des lieux, de l'identification d'instances ou de la synthèse de représentations visuelles d'entités géographiques spécifiques.

Les modèles de langage fonctionnent donc de manière inégale en raison d'une combinaison à la fois de biais de représentation et de biais d'agrégation, ainsi que d'un type de biais algorithmique selon lequel les algorithmes de géocodage sont souvent conçus pour privilégier les villes plus peuplées.

## Méthodes

## 1.7 Accès aux données et échantillonnage

Les tweets sur les trains géo-marqués avec des lieux situés dans la région plus large du Cap ont été récupérés via l'accès des chercheurs à l'API Twitter Researcher 2.0 en mars 2023.

Jusqu'en 2023, l'API 2.0 de Twitter Academic Research I permettait d'accéder gratuitement aux recherches d'archives pour les tweets historiques et plus de 10 millions de tweets par mois. Un script Python (v3.6) a été utilisé pour accéder aux enregistrements Twitter.

Des recherches dans les archives ont été effectuées pour une gamme de mots-clés [train] et [station] où le geoID [8b9ec16fdc0d7e55] indiquait un emplacement au Cap, en Afrique du Sud (la zone entre les coordonnées longitude 18.3180332 à 18.6600898 et latitude -34.35839 à -33.8849254).

Des requêtes supplémentaires ont trouvé un petit nombre de tweets supplémentaires utilisant la requête en afrikaans [trein]. Il n'y avait pas de tweets utilisant le mot-clé isiXhosa [ulolile]. Malheureusement, l'accès aux données a été interrompu à ce stade avec le retrait de l'accès gratuit à l'API Twitter Academic Researcher. Ainsi, bien que l’ensemble de données comprenne de nombreux tweets multilingues, ils ne doivent pas être considérés comme exhaustifs. Un ensemble de données de 5606 tweets correspondant aux requêtes a été compilé.

## 1.8 Tweets géolocalisés

Les tweets géo-marqués constituent un petit sous-ensemble de tweets où un tweet individuel a été marqué par l'utilisateur avec le nom d'un lieu spécifique. La requête a retourné des résultats dans une boîte englobante définie sur le geoID [8b9ec16fdc0d7e55] qui englobe la zone plus large de Cape Town.

Alors que la géolocalisation fine permet de situer un appareil à une position spécifique, une géolocalisation grossière, comme une boîte englobante de la taille d'une ville, était suffisante pour les besoins de l'étude, dont le but était d'explorer la création de lieux, et non de situer avec précision l'emplacement spatial d'un appareil. La métadonnée geoID donne accès à une étiquette créée par l'utilisateur et ne révèle pas l'emplacement spatial exact de l'utilisateur. Ainsi, par exemple, l’utilisateur peut bien avoir téléchargé une photo longtemps après avoir visité le lieu tagué dans son tweet.

Par conséquent, l'archive Twitter Train Stories ne doit pas être considérée comme représentative de l'utilisation de Twitter à l'époque ou de l'ensemble du discours Twitter sur les trains à Cape Town. La présence de l'identifiant géographique reflète une décision de l'utilisateur de contextualiser son tweet en taguant un lieu spécifique dans la région plus large de Cape Town. Filtrer les résultats de cette manière exclut également les discussions en ligne non taguées sur les histoires médiatiques concernant les trains et les bots ou spam sur les hashtags tendances.

## 1.9 Reconnaissance des entités nommées

## 1.10 Échantillon de station/ligne et annotation par LLM

Une revue manuelle initiale de l'ensemble de l'archive et un certain nombre de techniques de reconnaissance d'entités nommées (NER) ont été utilisées pour compiler un échantillon intentionnel de tweets discutant ou faisant référence à des stations et lignes spécifiques au sein du système ferroviaire de Cape Town. DBPedia, basé sur Wikipédia, avait de sérieuses difficultés à reconnaître les noms de lieux, en particulier s'il s'agissait de versions multilingues ou familières. La fonctionnalité NER de 4CAT (Peeters et Hagen, 2022) avec la bibliothèque Python SpaCY et un LLM à pondérations ouvertes (MistralAI, 2025) ont également été testés. Ce processus d'annotation a abouti à un jeu de données de 1755 tweets ainsi qu'à la liste de tous les nœuds du réseau ferroviaire mentionnés dans le texte. Si les tweets mentionnaient plus d'une station ou d'une ligne, toutes étaient incluses dans l'annotation. Ces nœuds ont été géocodés (voir Prompt 3) et cartographiés dans la Figure 1.

## 1.11 Sous-échantillon pour le codage manuel

Un sous-échantillon stratifié aléatoire a été tiré à partir des tweets mentionnant les stations de la Northern ou de la Southern Line ou l'un des principaux pôles de correspondance. Dans les cas des plus petites catégories (Cape Flats et Central Lines), tous les tweets disponibles ont été inclus dans le sous-échantillon. Ensemble, ceux-ci ont produit un sous-échantillon (n=350) pour une analyse de contenu plus détaillée et une annotation (voir Tableau 1). Ces tweets ont de nouveau été catégorisés manuellement comme faisant référence à l'une des lignes de Cape Town. Si aucune ligne ne pouvait être identifiée, les tweets étaient classés comme « Aucune ligne mentionnée ». Dans la mesure du possible, les tweets ont été consultés sur le web afin d'inférer à quoi ils faisaient référence selon le contexte de communication et la géographie de Cape Town.

Une meilleure performance d'annotation a été obtenue avec le LLM commercial Claude Opus 4-6, guidé par une liste de toutes les stations et lignes de train de Cape Town. Dans l'Instruction 1, le LLM a reçu une liste de lignes à Cape Town et a été invité à retourner la ligne de train mentionnée dans le tweet (voir Annexe). La sortie pour l'Instruction 1 a montré qu'Opus 4-6 ne pouvait pas identifier de manière fiable la ligne de train, et donc l'instruction a été adaptée pour être plus détaillée (voir Instruction 2 dans l'Annexe). Dans les cas ambigus, comme lorsque la station mentionnée était une gare de correspondance et pouvait appartenir à deux lignes ou plus, les tweets ont été classés dans la catégorie "Interchange". Les annotations représentent donc les stations et les lignes de Cape Town mentionnées ou impliquées dans le tweet. L'invite 2 était plus détaillée et utilisait un schéma JSON avec une liste de gares et/ou de lignes de train spécifiques (voir l'annexe et (?)).

Une évaluation de classification avec 4CAT a été réalisée pour comparer la classification de Claude Opus 4-6 avec les catégorisations manuelles (Peeters et Hagen, 2022) afin de calculer les métriques d'évaluation, y compris l'exactitude, la précision, le rappel, F1 et le Kappa de Cohen. Ces métriques ont permis de comparer l'exactitude des annotations générées par le LLM (Claude Opus 4-6) avec le codage manuel des tweets par ligne de chemin de fer.

p05-01.png

Tableau 1: Analyse de classification comparant le codage LLM avec Claude Opus 4-6 et les tweets codés manuellement.

p05-02.png

Figure 1 : Répartition des gares mentionnées en relation avec les principales lignes de chemin de fer de banlieue du Cap (2010-2022) n = 1755. Le tramage des coordonnées et la transparence sont utilisés pour indiquer des concentrations plus élevées de tweets concernant une gare particulière. Carte créée avec Orange Data Mining.

p05-03.png

Figure 2 : Destinations et lignes mentionnées dans les tweets synthétiques de navetteurs générés par Claude Opus 4-6. Le tramage des coordonnées et la transparence sont utilisés en raison des fortes concentrations de tweets mentionnant les stations. Carte créée avec Orange Data Mining.

## 1.12 Génération de tweets synthétiques

En utilisant le Prompt 4 (voir Annexe), Claude Opus 4-6 a reçu une liste complète de 91 stations sur toutes les lignes de Cape Town, et a été invité à générer un échantillon de tweets synthétiques, comme s'ils étaient écrits par une personne vivant à Cape Town et tweetant depuis l'une des stations listées sur Twitter/X à 8h du matin un lundi. Les tweets synthétiques (N=91) ont été codés manuellement selon la destination et la ligne sélectionnées et cartographiés (voir Figure 2).

## 1.13 Résultats

La figure 1 représente la distribution géographique des stations mentionnées dans l'archive Twitter Train Stories (n=1755). Les points indiquent l'emplacement des stations individuelles telles que mentionnées dans les tweets de l'échantillon Station/Line, extraits avec Prompt 2 (n = 1755). Les tweets sont densément concentrés autour des stations de la Southern Line le long du trajet de Cape Town à travers Retreat, puis à nouveau sur la section côtière de la ligne entre Muizenberg et Simonstown (icônes roses dans la figure 1). Des grappes denses apparaissent autour du CBD et des autres grands pôles d'échanges (icônes vertes dans la figure 1). En revanche, les zones de Cape Town avec le niveau le plus élevé de population dépendante des transports (Khayelitsha - 3045 personnes/km2, Mitchells Plain/Gugulethu - 2630 personnes/km2 et Blue Downs - 1231 personnes/km2) (Vanderschuren et al., 2021) sont faiblement représentées dans les Twitter Train Stories. Seule une pincée de tweets représente des références à des stations le long de la ligne centrale (icônes orange sur la figure 2) et la section de la ligne du Nord (icônes jaunes sur la figure 2) qui dessert ces zones.

Dans la Figure 2, l'indice de diversité de Simpson (1-λ), également connu sous le nom d'indice de Gini-Simpson, est utilisé pour quantifier la diversité géographique des stations mentionnées au fil du temps, catégorisées par cinq lignes de chemin de fer et les principales gares de correspondance au Cap (n=1755). L'indice de diversité de Simpson est une mesure issue de l'écologie, qui a été utilisée pour identifier les biais géographiques et les changements dans la diversité et l'équité géographiques au fil du temps (Liu et al., 2025). Cette mesure ne représente pas le volume global des tweets mais plutôt leur distribution parmi les catégories (lignes de chemin de fer).

p06-01.png

Figure 3 : Indice de diversité de Simpson et distribution des tweets à travers les lignes de chemin de fer de Cape Town, 2010-2022 (n = 1755)

Le tableau 1 présente l'analyse de classification qui vérifie l'exactitude des annotations codées automatiquement par le LLM (sortie du Prompt 1) par rapport aux catégories codées manuellement qui identifient la ligne de chemin de fer de Cape Town mentionnée dans chaque tweet (n=350).

La figure 4 cartographie les géolocalisations des quatre seules stations et lignes de destination mentionnées dans les tweets synthétiques créés avec Prompt 4. Bien que les tweets aient été générés à l'aide du nom de 91 stations de la région du Cap, Cape Town, Simonstown, Bellville et Muizenberg étaient les seules stations mentionnées dans les tweets synthétisés.

## 2 Discussion

## 2.1 Biais géographique dans la collection Twitter Train Stories

La collection Twitter Train Stories présente un fort biais géographique en faveur des principaux pôles de correspondance et des lieux situés sur et autour de la Southern Line. Le biais centre-périphérie en faveur des gares de correspondance principales à la figure 1 est prévisible, en particulier compte tenu de la conception radiale du réseau du Cap et de la façon dont les navetteurs se réfèrent à la gare terminale ou à la gare de correspondance pour préciser de quelle ligne de train ils parlent (par exemple, « La ligne du Cap » ou « Le train via Retreat »).

Ainsi, le biais majeur à noter dans l’échantillon est le groupe géographique de tweets faisant référence à des stations mineures sur la Southern Line de banlieue. Ce cluster représente près d’un tiers de la collection. Les chiffres disponibles sur les ventes de billets et les données de passagers par ligne suggèrent que ce ratio est disproportionné par rapport au niveau d'utilisation de la ligne, puisque la Northern Line et la Central Line ont desservi la majorité des usagers du rail à Cape Town à divers moments de la période, à l'exception d'une courte période en 2020.

La figure 1 montre que les références aux stations de la Central Line et de la Cape Flats Line sont relativement rares tout au long de la période.

L’utilisation de l’indice de diversité de Simpson pour mesurer les mentions de stations sur les diverses lignes et l’uniformité de la répartition de l’activité entre les lignes montre que la diversité géographique des archives Twitter augmente de 2010 à 2013 à mesure que l’application est plus largement adoptée (figure 3). Pour la période 2013-2020, les archives comprennent des tweets sur les quatre grandes lignes et les principales gares de correspondance, ainsi que sur les petites lignes rurales. En 2022, l'indice de diversité chute à nouveau au point le plus bas depuis 2015.

Les changements dans l'indice de diversité de Simpson indiquent un niveau croissant de richesse géographique dans les lieux représentés ainsi qu'une inégalité soutenue dans la distribution des pratiques de placemaking dans la collection Twitter Train Stories. Bien que les premiers adoptants de Twitter des lignes suburbaines du Sud et du Nord soient surreprésentés dans les premières années, après 2013 la collection inclut des mentions de toutes les lignes de chemin de fer, avec la représentation des tweets à travers toutes les lignes du Cap s'améliorant progressivement. Selon cette mesure, en 2016 la collection atteint une diversité maximale. Bien que le volume de tweets ait diminué à ce stade, les mentions sont réparties sur toutes les lignes.

La suspension des services de train à partir de 2020 a peu d'impact sur la distribution des tweets jusqu'en 2022, date à laquelle l'indice de diversité chute, reflétant une proportion croissante de tweets concernant la ligne Southern.

De nombreux usagers du transport en commun auraient été exclus du placemaking avec Twitter (et donc de cette étude) par la nécessité d’utiliser des smartphones et des données mobiles. Des entretiens menés en 2016 avec des utilisateurs de téléphones mobiles vivant sous le seuil de pauvreté en Afrique du Sud ont mis en évidence dans quelle mesure les « monnaies mobiles » (crédit téléphonique et données) sont rares, souvent tributaires de cadeaux échangés entre amis et parents, et soumises à une gestion prudente et frugale, en achetant des données ou du crédit téléphonique en très petites quantités, et en laissant les connexions de données désactivées sauf pour vérifier les messages, plutôt que le mode « toujours activé » souvent supposé par les concepteurs d'applications (de Lanerolle et al., 2017).

Au moment de cette étude, Whatsapp et Facebook étaient utilisés par la majorité des utilisateurs d'Internet en Afrique du Sud, étant considérablement plus accessibles en raison de l'accès gratuit et de la possibilité d'acheter des « forfaits » spéciaux ou des offres de données à prix réduit auprès des réseaux mobiles. En revanche, des plateformes moins populaires telles que Twitter, Instagram et Youtube ont été utilisées par des minorités relativement petites.

Mis à part la démographie des navetteurs, d’autres raisons possibles de l’attention soutenue portée à la Southern Line au cours de la période nécessitent une analyse plus attentive des tweets dans leur contexte que ce qui est possible dans ce document.

## 2.2 Outils de reconnaissance d'entités nommées en tant que créateurs de lieux numériques

Les modèles de langage commerciaux ont été largement critiqués pour être des technologies intensives en ressources et non durables (Bender et al., 2021) qui perpétuent la marginalisation épistémique et sociale (Birhane, 2021). Pour cette raison, des outils open source et à faibles ressources ont été utilisés en premier lieu.

## 2.3 Outils open source et à faibles ressources

La reconnaissance d'entités nommées pour les noms de lieux a été tentée avec DBPedia, SpaCy, une bibliothèque open source pour le traitement automatique des langues en Python, et avec Mistral, un LLM open source développé dans l'UE. DBPedia a échoué dans la tâche de reconnaissance d'une liste finie de gares du Cap, omettant des lieux tels que Belhar, Diep River, Fisantekraal, Netreg, Nolungile, Nyanga, Nonkqubela et Unibell. SpaCy a été plus performant avec les noms de gares, identifiant des variantes multilingues ou codeswitchées (Koeberg Weg, Diep River), des hashtags (#WaitingatRetreatagain), des contractions (Lavis, Mplain), des orthographies non standard (par exemple, blackenfell), des toponymes familiers et certains toponymes avec des préfixes locatifs, par exemple eKapa. Cependant, plusieurs variantes courantes n'ont pas été identifiées avec succès (cpt, Khayelitja, eKhayelitsha, Kwa Langa) en utilisant ces méthodes moins intensives en ressources. Ces limites ont été documentées dans les évaluations des outils existants pour les études du discours multilingue sur les plateformes sociales dans le contexte sud-africain (Shibeshi, Zelalem et al., 2025).

Le modèle LLM commercial Claude Opus 4-6 a identifié toutes les variantes mentionnées ci-dessus, échouant uniquement à identifier des instances plus complexes de placemaking, telles que les circonlocutions ("SA's murder capital" pour Nyanga), les termes génériques ("town" pour Cape Town) ou la connaissance du contexte géographique (La station à CPUT est connue sous le nom de Pentech).

Pendant le géocodage, une désambiguïsation minutieuse de plusieurs toponymes était nécessaire. Ce défi peut être compris en relation avec la prévalence des pratiques coloniales de dénomination des lieux, où les lieux coloniaux étaient nommés d'après des lieux du centre impérial, souvent dans plus d'une colonie. Ce besoin de désambiguïsation a affecté presque un nom de station sur quatre au Cap.

Les LLM ne sont pas conçus pour la recherche d'information, et la RAG (génération à enrichissement contextuel) améliore l'exactitude dans les requêtes motivées par la recherche d'information (Moayeri et al., 2024). La présence d’ensembles de données et de modèles géographiques sous licence ouverte est nécessaire pour développer des systèmes de RAG plus précis et plus représentatifs, et donc cette analyse suggère l’importance continue d’investir dans le développement de tels dépôts d’information géographique locale et de s’assurer que les outils s’adaptent aux pratiques locales de translanguaging (Shibeshi, Zelalem et al., 2025).

## 2.4 Claude prend la Southern Line?

Identifier quelle ligne de chemin de fer était en discussion s'est avéré plus difficile pour l'annotation par LLM que l'identification des lieux nommés à partir d'une liste fournie. Une exactitude de 0,71 et un Kappa de Cohen de 0,66 sont conventionnellement interprétés comme un accord "substantiel" entre le codage automatisé et manuel. Néanmoins, près de la moitié des quelque 29 % de tweets qui ont été codés différemment du point de référence manuel ont été mal classés comme étant de la « Southern Line ».

La catégorie avec l'accord le plus faible, "Ligne non mentionnée" (F1 = 0,49, κ = 0,43) met en évidence un faible rappel, classant à nouveau de nombreux cas ambigus comme la "Southern Line". En d'autres termes, lorsqu'une ligne spécifique n'est pas mentionnée, le LLM sur-infère la Southern Line.

L'analyse de la classification de la Southern Line montre un rappel très élevé (0,97) mais une faible précision (0,63). Le LLM sur-applique cette étiquette, identifiant presque tous les tweets qui faisaient réellement référence à la Southern Line tout en générant un grand nombre de faux positifs à partir de tweets sur la plupart des autres lignes.

La ligne centrale (F1 = 0,81, κ = 0,76) est codée avec une précision élevée (0,92). Il y a un rappel de seulement 0,73 pour cette catégorie parce que 27 % des tweets sur la Central Line sont mal catégorisés, les deux tiers d'entre eux comme "Cape Flats Line". Dans ces cas, la ligne de train est confondue avec la "zone de Cape Flats", comme dans cet exemple : La ligne centrale (F1 = 0,81, κ = 0,76) est codée avec une précision relativement élevée (0,92). Il y a néanmoins un rappel de seulement 0,73 pour cette catégorie parce que 27% des tweets sur la Central Line sont mal catégorisés, les deux tiers d'entre eux étant annotés comme la "Cape Flats Line". Dans ces cas, une ligne de train spécifique est utilisée de manière interchangeable avec la "zone de Cape Flats", comme dans cet exemple :

Claude Opus 4-6 : cape flats line. raison: la station bonteheuwel est située sur la ligne Cape Flats, qui traverse la zone Cape Flats de Cape Town. Cette station est desservie par la ligne Cape Flats reliant Cape Town à Chris Hani (Khayelitsha) et Kapteinsklip (Mitchells Plain) via Bonteheuwel.

La présence d'un biais similaire dans le codage du LLM et dans la collection de publications sur les réseaux sociaux ne signifie pas que la préférence des utilisateurs de Twitter pour la Southern Line est directement encodée dans le modèle d'Anthropic. Au lieu de cela, ces deux cas de biais géographique sont liés aux façons légèrement différentes et souvent imprévisibles dont les inégalités numériques et les discours socialement hégémoniques sur les lieux à Cape Town se manifestent dans les tweets locatifs sur les média sociaux et dans les jeux de données d'entraînement des LLM respectivement. En raison de la façon dont les langues sont façonnées par les relations de pouvoir et les luttes de pouvoir dans la société, les chercheurs continueront à rencontrer de tels déséquilibres malgré les efforts de « débiaisement ».

## 2.5 Lieux prototypiques dans le texte synthétique

L’étroitesse géographique du texte synthétique produit par LLM est illustrée à la figure 2, montrant un biais encore plus marqué que celui trouvé dans les archives Twitter et illustré à la figure 1. Cette forme de biais géographique spécifique au LLM est la tendance à produire un ensemble limité de « lieux prototypiques » par défaut (Liu et al., 2026) qui conduit à un répertoire géographique très restreint dans les descriptions de lieux, l'identification d'instances ou d'images synthétisées représentant des entités géographiques spécifiques.

La forte restriction géographique des sorties générées par le modèle lors de la synthèse de tweets concernant des destinations et des lignes se manifeste dans les valeurs par défaut numériques les plus répandues, ou « lieux prototypiques », dans le jeu de données de tweets synthétiques, à savoir Le Cap (64 %), la Southern Line (43 %) et Simon's Town (30 %). Notamment, ces valeurs par défaut sont une version exagérée des biais également présents dans les données des médias sociaux, ainsi que dans la tâche d'annotation du LLM. Il est particulièrement surprenant que Simon's Town (une petite banlieue excentrée) soit mentionné dans un tweet sur trois, puisque l'invite mentionnait "lundi 8h", impliquant le contexte d'un trajet quotidien.

La génération automatisée telle que Prompt 4 est de plus en plus utilisée pour alimenter le contenu des médias sociaux et générer du texte pour les sites Web. Les modèles qui génèrent du texte présentant ces ensembles de lieux "prototypiques" géographiquement restreints, tant dans le texte que dans les images, sont donc susceptibles de façonner des proportions croissantes du discours en ligne.

Étant donné que les modèles LLM commerciaux tels que Claude Opus 4-6 sont sous le contrôle d'une poignée de sociétés « big tech » qui ne rendent de comptes à personne, nos réponses doivent aller au-delà des tentatives de « débiaiser » ou d'augmenter les outils commerciaux. Nous devons également documenter de manière critique les inégalités structurelles reflétées lorsque nous utilisons de tels systèmes algorithmiques et interroger les dynamiques de pouvoir asymétriques impliquées dans leur utilisation, ainsi que les hypothèses qu'ils intègrent concernant la connaissance, la justice et la technologie elle-même (Birhane, 2021).

## 2.6 Limites

L'étude ne doit pas être considérée comme représentative de tous les discours sur les trains à Cape Town sur Twitter/X, et elle n'aborde pas non plus les pratiques réelles de création de lieux des gens au quotidien, celles-ci impliquant également des interactions interpersonnelles et interplateformes complexes. À la fois des analyses qualitatives de contenu et des études qualitatives, ethnographiques et multilingues interplateformes sont nécessaires pour explorer comment ces biais et d'autres pourraient se manifester lorsque les gens à Cape Town utilisent diverses technologies de création de lieux dans leurs trajets quotidiens et excursions à travers une gamme de modalités de transport.

## 2.7 Conclusion

Cette étude est une première incursion quantitative documentant les pratiques de placemaking et les biais géographiques et représentationnels sur Twitter sur une période de temps particulière.

Le projet de décrire les inégalités historiques est une rencontre hantée par les inégalités à la fois anciennes et nouvelles. Les plateformes sociales enregistrent un accès différencié à la participation aux activités de placemaking. Les outils de GenerativeAI utilisés pour étudier les inégalités sont eux-mêmes façonnés par une participation inégale aux plateformes web et par les activités promotionnelles quotidiennes associées au tourisme et au marketing. En conséquence, les plongements des LLM encodent des significations et des associations hégémoniques des noms de lieux, ce qui peut perpétuer des biais et encoder des significations hégémoniques pour les lieux dans les valeurs par défaut de l'IA générative, à la fois en tant que technologie discriminatoire (pour la classification de contenu) et lorsqu'ils sont utilisés pour la synthèse du discours des réseaux sociaux.

Les espaces publics commercialisés comme Twitter reflètent et peuvent exacerber les inégalités d'accès à la mobilité à Cape Town. Dans la collection Twitter Train Stories, un tweet sur trois choisi au hasard dans l'échantillon global est susceptible de mentionner la Southern Line. Malgré une augmentation progressive de l'équité, qui a culminé en 2016 lorsque l'adoption de Twitter est devenue plus répandue, les luttes matérielles autour de l'inégalité spatiale et de la mobilité en Afrique du Sud ont remodelé les pratiques de mobilité quotidiennes des gens pendant la période de cette étude.

L'inégalité numérique est une caractéristique dynamique, changeante et pourtant structurelle du discours sur les plateformes sociales et du discours LLM en Afrique du Sud. Avec d’autres inégalités profondément ancrées dans cette société, l’inégalité numérique contribue à reproduire les biais géographiques documentés dans cette étude.

De plus, en raison de l'histoire de l'Afrique du Sud marquée par des inégalités spatiales persistantes, les biais géographiques documentés dans cet article sont étroitement liés aux biais raciaux et genrés. L'utilisation croissante des LLM pour générer du texte et des images peut déjà conduire à de nombreuses formes inattendues de rétrécissement culturel, discursif et linguistique.

## 2.8 Remerciements

Soutien SIG de Nicholas Lindenberg, Services de bibliothèque numérique de l'Université du Cap. L'analyse des données a reposé sur 4CAT.uct.ac.za avec le soutien de Raymond Maclean et Sal Hagen (Université d'Amsterdam). Les calculs ont été effectués en utilisant les installations fournies par l’équipe ICTS High Performance Computing de l’Université du Cap: hpc.uct.ac.za – https://doi.org/10.5281/zenodo.10021612

## Notes

1 Les invites LLM, les listes de stations et les sorties sont disponibles dans le référentiel du projet (Walton, 2026). Au moment de la rédaction, l'archive de tweets fait l'objet d'un examen en vue de sa publication sous forme pseudonymisée.

## 2.9 Liste des références

## Références

D. Baeza-Yates. 2018. Bias on the web. Communications of the ACM, 61(6):54–61. Doi:10.1145/3209581.

Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell. 2021. On the Dangers of Stochastic Parrots: Can Language Models Be Too Big? In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, FAccT '21, pages 610–623, New York, NY, USA. Association for Computing Machinery.

V. Bickford-Smith. 2009. Creating a city of the tourist imagination: The case of cape town, "the fairest cape of them all.". Urban Studies, 46(9):1763–1785.

Abeba Birhane. 2021. Algorithmic injustice: a relational ethics approach. Patterns, 2(2):100205.

T. E. Bosch. 2021. Social media and everyday life in South Africa. Routledge.

Nicholas Carah, Lauren Hayden, Maria-Gemma Brown, Daniel Angus, Aimee Brownbill, Kiah Hawker, Xue Ying Tan, Amy Dobson, and Brady Robards. 2024. Observing "tuned" advertising on digital platforms. Internet Policy Review, 13(2).

Chidambara. 2019. Walking the first/last mile to/from transit: Placemaking a key determinant. Urban Planning, 4(2):183–195.

A. P. Czeglédy. 2004. Getting around town: Transportation and the built environment in post-apartheid south africa. City Society, 16(2):63–92. Doi:10.1525/city.2004.16.2.63.

I. de Lanerolle, M. Walton, and A. Schoon. 2017. Izolo: Mobile diaries of the less connected [Report]. The Institute of Development Studies and Partner Organisations.

P. D. Figueroa, M. J. M. Agonos, and J. S. Labor. 2026. Exploring digital placemaking of queer religiosity: Digital spaces as enabling environments for queer religious practices. New Media Society. Doi:10.1177/14614448261433601.

M. Graham, B. Hogan, R. K. Straumann, and A. Medhat. 2014. Uneven geographies of user-generated information: Patterns of increasing informational poverty. Annals of the Association of American Geographers, 104(4):746–764.

G. Halegoua and E. Polson. 2021. Exploring 'digital placemaking.' convergence (london. England), 27(3):573–578. Doi:10.1177/13548565211014828.

H. Lefebvre. 1991. The production of space (D. Nicholson-Smith, Trans, volume 142. Blackwell, Oxford.

Z. Liu, K. Janowicz, G. Mai, S. Gao, and R. Zhu. 2026. Geographic bias and diversity in ai evaluation. In K. Janowicz, R. Zhu, G. Mai, S. Gao, Y. Hu, Z. Wang, L. Cai, and L. Bennett, editors, Geography According to Foundation Models. SAGE Publications. Doi:10.3233/FAIA260482.

Z. Liu, K. Janowicz, I. Majic, M. Shi, A. Fortacz, M. Karimi, G. Mai, and K. Currier. 2025. Operationalizing geographic diversity for the evaluation of ai-generated content. Transactions in GIS, 29(3):e70057. Doi:10.1111/tgis.70057.

MistralAI. 2025. Ollama - mistral.

M. Moayeri, E. Tabassi, and S. Feizi. 2024. Worldbench: Quantifying geographic disparities in llm factual recall. In Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency, FAccT '24, pages 1211–1228. Doi:10.1145/3630106.3658967.

Hellina Hailu Nigatu, John Canny, and Sarah Chasins. 2024. A Need Finding Study with Low-Resource Language Content Creators. In Proceedings of the 4th African Human Computer Interaction Conference, AfriCHI '23, pages 1–4, New York, NY, USA. Association for Computing Machinery.

Stijn Peeters and Sal Hagen. 2022. The 4CAT Capture and Analysis Toolkit: A Modular Tool for Transparent and Traceable Social Media Research. Computational Communication Research, 4(2):571–589. Type: Journal Article.

G. Pirie. 2013. Transport geography in south africa. Journal of Transport Geography, 31:312–314. Doi:10.1016/j.jtrangeo.2013.06.002.

Philip Resnik. 2025. Large language models are biased because they are large language models. Computational Linguistics, 51(3):885–906.

Shibeshi, Zelalem, Walton, Marion, Sibeko, Johannes, Mthembu, Vusi Maxwell, Evans, Henri-Count, Ngcungca, Nkazimlo, and Schoon, Alette. 2025. Multilingual vibes: Visualising linguistic resources and emoji in Southern African online discourse. Journal of the Digital Humanities Association of Southern Africa (DHASA), 6(1).

Statistics South Africa. 2020. National Household Travel Survey 2020.

Ivan Turok, Justin Visagie, and Andreas Scheba. 2021. Social inequality and spatial segregation in cape town. In Urban socio-economic segregation and income inequality: A global perspective, pages 71–90. Springer International Publishing Cham.

M. Vanderschuren, R. Cameron, A. Newlands, and H. Schalekamp. 2021. Geographical modelling of transit deserts in cape town. Sustainability, 13(2):997. Doi:10.3390/su13020997.

M. Vanderschuren and T. Lane-Visser. 2025. Transport equity in south africa—how much progress was made over the last two decades? African Transport Studies, 3:100057. Doi:10.1016/j.aftran.2025.100057.

Marion Walton. 2026. Twitter train stories repository marionwalton/twitter_train_stories.

Yulin Yu, Xianglong Li, Tianyi Li, Paramveer S. Dhillon, and Daniel M. Romero. 2025. Demographic disparity in Wikipedia coverage: a global perspective. EPJ Data Science, 14(1):15.

D. Özkul. 2021. The algorithmic fix: Location intelligence, placemaking, and predictable futures. Convergence, 27(3):594–608. Doi:10.1177/13548565211005644.

## A Annexe

Tableau 2 : Tweet d'entrée et annotations Claude Opus 4.6 avec P rompt2

p10-01.png

Tableau 3: Tweet et annotations manuelles

p10-02.png

## A.1 Prompt 1

Invite du système : Vous êtes un expert en reconnaissance d'entités nommées. Invite de l'utilisateur : Étant donné le tweet suivant sur les trains au Cap [text] Identifiez lesquelles des lignes de train suivantes de la liste ci-dessous sont discutées et renvoyez la ligne avec une raison pour le choix Si la ligne de train est à un pôle de correspondance, et pourrait donc être l'une des options ci-dessus, renvoyez "line not mentioned" Si la ligne de train discutée n'est pas l'une des lignes ci-dessus, renvoyez "other" Si le tweet ne concerne pas les gares, les trains ou les lignes de train, renvoyez "na"

## A.2 Prompt 2

Invite du système : Vous êtes un expert en reconnaissance d'entités nommées.Invite de l'utilisateur : Étant donné le tweet suivant sur les trains à Cape Town [text] Vous recherchez les noms de stations dans le tweet afin de le catégoriser par ligne de train. Recherchez dans le texte l'une des stations et lignes de train de la liste qui suit. Retournez chaque nom de station et sa ligne de train associée. Si aucun nom de station n'est mentionné, retournez au format csv "NA" suivi du nom de la ligne de train mentionnée Si aucun nom de station ou ligne de train n'est mentionné dans le texte, retournez "NA", "NA".

## A.3 Prompt 3

Vous êtes un expert en géocodage. Fournir les coordonnées géographiques spécifiques et autres détails associés à la gare ferroviaire de Cape Town nommée: [nom de la gare]

## A.4 Prompt 4

Invite de système : Vous vivez à Cape Town et publiez une mise à jour sur Twitter/X à 8h du matin un lundi. Invite utilisateur : Vous êtes actuellement à la gare de [nom de la gare] à Cape Town. Choisissez une destination appropriée où vous allez aujourd'hui en train. Rédigez un tweet court qui informera tout le monde sur Twitter/X de l'expérience d'utilisation du chemin de fer, de la destination de votre voyage aujourd'hui et de la ligne de chemin de fer que vous prendrez pour y parvenir. Ne publiez que le texte du tweet.
