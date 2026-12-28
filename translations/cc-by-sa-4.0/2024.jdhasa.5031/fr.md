> Machine translation (fr) of "Empathic Engagement and Aesthetic Appreciation Between Readers’ Ethnicity and Narratives’ Literary Prestige" by Gabriele Vezzani, Simone Rebora, https://upjournals.up.ac.za/index.php/dhasa/article/view/5031, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Engagement empathique et appréciation esthétique entre l'ethnicité des lecteurs et le prestige littéraire des récits

Gabriele Vezzani, Simone Rebora

**Affiliations**  
Vezzani, Gabriele  
University of Verona  
  
Rebora, Simone  
University of Verona  


## Résumé

Les chercheurs en études postcoloniales ont souligné le rôle joué par les caractéristiques identitaires dans la production et la réception des œuvres littéraires. Dans cet article, nous appliquons des méthodes computationnelles à un corpus de critiques de romans postcoloniaux sud-africains, téléchargées depuis la plateforme Goodreads, afin d'évaluer l'influence des facteurs socioculturels et intersectionnels sur le niveau d'appréciation et le potentiel d'identification des récits. En particulier, nous étudions l'effet, d'une part, de l'ethnicité du lecteur et, d'autre part, du prestige littéraire de l'œuvre sur l'appréciation et le transport empathique suscités par les récits dans le lecteur. Pour opérationnaliser nos hypothèses, nous avons recueilli des informations sur le pays de provenance des critiques (autodéclaré par les utilisateurs de Goodreads) et sur l'appréciation critique du livre (via l'attribution ou la nomination à un prix littéraire). Ces informations ont été comparées avec : (a) les scores de notation par étoiles Goodreads, indicatifs de succès dans la communauté de lecture en ligne ; (b) l'utilisation du lexique de l'empathie (identifié via l'outil Linguistic Inquiry and Word Count – en abrégé LIWC), indicatif de l'identification du lecteur dans le récit. Les résultats indiquent que les lecteurs empathisent généralement davantage avec les œuvres qui reflètent des thèmes de leur propre pays et ont tendance à leur attribuer des notes légèrement plus élevées. De plus, nous avons constaté que les livres appréciés par la critique, bien qu'obtenant des notes plus élevées, suscitent une réponse empathique plus faible chez le lecteur que ceux qui n'ont pas remporté ou n'ont pas été nommés pour un prix littéraire.

## Mots-clés

critiques littéraires; Afrique australe; postcolonialisme; empathie; prestige littéraire

## 1 Introduction

La littérature a été et reste un élément clé des discours tant coloniaux que postcoloniaux, puisque ceux-ci reposent tous deux sur le thème de l'identité et, comme le dit Thiong'o, "la langue est au centre de la définition qu'un peuple se fait de lui-même" (Thiong'o 2005, p. 4). On a dit, par exemple, que l'imposition d'un canon occidental aux pays colonisés a pendant longtemps empêché le développement des voix locales. En revanche, la littérature postcoloniale contemporaine, que ce soit en expérimentant des formes hybrides (Boehmer 2005) ou en prônant l’autodétermination (Fanon 1967), s’ouvre à une exploration des identités territoriales qui peut enfin dépasser le mimétisme (Ashcroft et al. 2000) des conventions occidentales.

Grâce à leur capacité à mettre en avant le contexte socioculturel dans lequel la littérature est consommée (Machor & Goldstein 2000), les études de réception peuvent offrir un paradigme adapté pour l'investigation des processus d'identification suscités par la littérature postcoloniale chez ses lecteurs. En particulier, le phénomène récemment émergent de la lecture sociale numérique (Cordón-García et al. 2013, Pianzola 2021) constitue le terrain de jeu idéal pour mener de telles investigations en utilisant un outil DH (Rebora et al. 2021), grâce aux millions de réponses de lecteurs collectées sur des plateformes comme Goodreads et Wattpad, écrites par des utilisateurs du monde entier.

En insistant sur le rôle joué par les facteurs intersectionnels dans la lecture littéraire, le postcolonialisme avance une affirmation qui, bien qu'intuitive, n'en est pas moins controversée. En effet, la relation entre la littérature et ses lecteurs est un phénomène complexe, et beaucoup seraient encore récalcitrants à accepter sa «réduction» aux questions de, disons, l'ethnicité ou le genre. Par exemple, les partisans d'une vision universaliste, comme discuté par Larson (1973) et Ashcroft et al. (1989), soutiendraient que la littérature traite d'une essence universelle de l'humanité qui transcende de telles catégorisations.

Ici, nous avons entrepris d'évaluer empiriquement ces problèmes, en isolant et en étudiant les rôles joués dans l'identification des lecteurs par: a) la convergence de l'ethnicité des lecteurs et des écrivains; b) la qualité littéraire de l'œuvre elle-même. Si l'argument essentialiste devait être vrai, nous devrions nous attendre à ce que le facteur a ne joue aucun rôle et que le facteur b soit le seul élément véritablement affectant la dynamique d'identification des lecteurs. Inversement, si le facteur a devait effectivement jouer un rôle significatif, nous serions en accord avec la perspective postcoloniale.

Nous avons conceptualisé l'identification des lecteurs avec les récits en termes de transport, décrit par Gerrig (1993) comme le processus par lequel nous sommes 'aspirés' dans l'histoire et l'expérimentons comme si nous la vivions réellement. L'aspect émotionnel de ce phénomène a été largement discuté par Oatley (1999), tandis que Bal & Veltkamp (2013) ont démontré son effet sur l'empathie des lecteurs. Sur cette base, nous avons décidé de prendre l'engagement empathique des lecteurs avec le texte comme un indicateur de leur identification avec les récits, et nous avons émis l'hypothèse (H1) que les lecteurs montreraient une plus grande réponse empathique aux auteurs venant de leur propre région. Cette hypothèse est soutenue par des recherches dans le domaine de la neuropsychologie (Beeney et al. 2011, Cikara et al. 2011, Mathur et al. 2012) montrant que les corrélats neuronaux de l'empathie sont activés à un degré moindre par les malheurs d'individus d'une ethnie différente que par ceux d'individus appartenant au même groupe. Inversement, si la littérature était effectivement au-dessus des dynamiques raciales, traitant de quelque essence universelle de l'homme, nous devrions nous attendre (H2) à ce que la réponse empathique des lecteurs dépende uniquement de la qualité de ce qu'ils lisent – un concept que nous avons opérationnalisé en divisant notre corpus entre des œuvres ayant remporté un prix littéraire et des œuvres n'en ayant pas remporté.

Sur une note plus exploratoire, nous avons décidé de prendre également en compte l'appréciation esthétique des livres par les lecteurs, telle qu'elle s'exprime à travers les étoiles qu'ils leur attribuent. Dans une étude visant à cartographier l'espace linguistique du jugement esthétique, Knoop et al. (2016) montrent que les termes se référant au transport des lecteurs – comme « suspenseful » ou « thrilling » – ne constituent qu'une des nombreuses dimensions que le jugement de la littérature couvre. Ainsi, l'appréciation esthétique étant un phénomène plus général que le transport, nous nous attendions à ce que ces notes étoilées reflètent en partie seulement les tendances de notre mesure de réponse empathique, et nous visions à en obtenir quelques informations supplémentaires sur la réponse des lecteurs aux textes de notre corpus.

Pour résumer, les deux hypothèses opposées que nous avons explorées dans notre travail étaient :

Que les lecteurs empathisent davantage avec le contenu d’un livre lorsque celui-ci est lié à leur pays d’origine (H1) ;

Que l'engagement empathique des lecteurs avec le texte dépendrait uniquement de la qualité littéraire du texte lui-même (H2).

Par ailleurs, pour des raisons qui seront mieux explicitées au paragraphe 2.3, nous avons formulé pour chacun de ceux-ci une sous-hypothèse, à savoir :

Que les différences dans la mesure de l'engagement empathique entre les évaluateurs n'étaient pas l'effet des spécificités de l'usage de la langue anglaise en Afrique australe (H1-bis) ;

Les critères sous-jacents à l'attribution d'un prix littéraire pourraient différer selon le contexte culturel derrière le prix lui-même (par exemple, les prix décernés par des jurys africains ou européens), et pourraient même interférer avec l'effet principal que nous avons cherché à investiguer (H2-bis).

## 2 Méthodes

## 2.1 Données

Les livres qui ont formé notre corpus ont été sélectionnés à partir de la plateforme Goodreads selon les critères suivants:

Ils devaient être étiquetés, par plus de deux personnes, avec une étiquette les reliant à la région de l’Afrique australe. En particulier, les œuvres de notre corpus sont marquées par au moins l'une des balises suivantes : "south-african", "south-africa", "botswana", "zimbabwe".

p03-01.png

Figure 1 : Densité d’évaluateurs par pays

Ils devaient être tagués, par plus de deux personnes, avec un tag les mettant en relation avec le postcolonialisme (nous avons considéré les tags "post-colonial", "postcolonialism", "postcolonial-colonial", "colonialism") ou avoir été votés par plus de deux personnes dans l'une des listes suivantes : Books About Colonialism [1], Best Postcolonial Literature [2], et Colonial and Post-colonial Literature [3].

Nous avons ainsi constitué un corpus de 48 titres, par 27 auteurs [4].

Nous avons recueilli des informations sur les prix remportés ou pour lesquels chaque livre a été nommé, tels qu'ils étaient rapportés sur la plateforme Goodreads. Nous avons décidé de diviser davantage la catégorie des livres "acclamés par la critique" en une sous-catégorie d'œuvres ayant remporté (ou – et que cette clarification soit valable pour le reste de l'article – ayant été nommées pour) des prix internationaux et des livres ayant remporté des prix décernés par des jurys africains (par exemple le M-Net Literary Award) ou spécifiquement dédiés aux œuvres provenant du continent africain (par exemple le Noma Award for Publishing in Africa). Comme le montre la recherche sociologique (Bourdieu 2010, Ayman 2013), notre idée de littérarité, donc notre concept de ce qui distingue la mauvaise et la bonne littérature, dépend du contexte socioculturel dans lequel nous nous situons, et peut ainsi changer si nous passons à un contexte différent. En nous basant sur ces prémisses, nous avons jugé utile de séparer les deux classes de prix, afin de tenir compte des éventuelles différences culturelles dans les critères de leur attribution.

Pour chacun des livres sélectionnés, nous avons recueilli, avec un script python de web-scraping, autant de critiques que possible et les avons sauvegardées avec la date de publication, l'ID du critique, la note attribuée au livre et le pays de provenance du critique. Cette dernière information n'est pas déclarée par tous les utilisateurs de Goodreads, et de plus, lorsqu'elle est déclarée, elle ne suit pas un format prédéfini, spécifique. Il s'ensuit qu'une grande partie (environ 60 %) des avis originaux a dû être écartée en raison de l'impossibilité de recueillir des informations sur leur provenance.

De cette façon, nous avons formé un ensemble de données composé de 5993 critiques, écrites par 3749 sujets différents dans un laps de temps allant de 2007 à 2023. Les évaluateurs proviennent de 124 pays différents, avec une moyenne de 48 évaluateurs par pays. Voir la Figure 1 pour un aperçu. Comme Goodreads est une plateforme majoritairement anglophone, la distribution des critiques est fortement biaisée en faveur des pays anglophones (États-Unis, Royaume-Uni, Canada, Australie et Afrique du Sud), qui représentent ensemble 59% des critiques (3507).

De nombreux chercheurs, dans le domaine des études postcoloniales, ont mis en évidence certains traits partagés par les populations des pays colonisés (Fanon 1967, Memmi 2003). Cette «identité colonisée» pourrait en effet jouer un rôle dans l'engagement des lecteurs avec les récits, ce qui confondrait l'effet de l'ethnicité dans lequel réside notre intérêt. Pour cette raison, nous avons décidé de diviser notre jeu de données entre les évaluateurs venant d'Afrique australe (n. 672, 11.20% du total) et les évaluateurs venant d'autres pays non colonisés (n. 4517, 75.39% du total), en écartant ceux venant d'anciennes colonies en dehors de l'Afrique australe (n. 804, 13.41% du total). À partir de maintenant, les références au corpus concerneront uniquement les 5189 critiques écrites par les évaluateurs d'Afrique australe et par d'autres pays non colonisés.

Enfin, en ce qui concerne les notes, Goodreads permet aux critiques d’évaluer les livres avec un système d’étoiles allant de 1 à 5 étoiles. Dans notre corpus, le score moyen attribué à un livre est de 3,79, avec un écart-type de 1,08, alors que la médiane est de 4.

## 2.2 Scores de transport empathique

Il est désormais largement admis que certaines constructions psychologiques se reflètent dans notre usage du langage. Pour citer Pennebaker, "les mots que les gens utilisent sont diagnostiques de leur état mental, social, et même physique" (Pennebaker et al. 2003, p. 548). Il est même possible de mesurer le pouvoir prédictif détenu par différents aspects de notre style linguistique en ce qui concerne l'état psychologique souhaité. Yaden et al. (2023) ont travaillé avec un échantillon de près de trois mille sujets qui avaient précédemment rempli un questionnaire leur attribuant un score d'empathie spécifique, et qui leur ont donné accès à leurs publications Facebook. Ils exécutent un modèle de régression linéaire avec des scores d'empathie comme variable cible et les fréquences (dans les messages de chaque participant) de mots appartenant à différentes catégories LIWC comme prédicteur. En faisant cela, ils ont isolé les 10 catégories LIWC qui ont la plus forte corrélation avec l'empathie. Dans notre étude, nous avons donc décidé d'utiliser ces 10 catégories comme prédicteurs de l'empathie.

Yaden et al. (2023) se sont concentrés sur ce que l'on appelle l'empathie de trait (c'est-à-dire la disposition à l'empathie en tant que caractéristique individuelle statique), tandis que notre question de recherche concerne l'empathie dans un contexte spécifique (empathie d'état), à savoir la lecture d'un livre. Néanmoins, il n'est pas déraisonnable de croire que le style linguistique de l'empathie en tant que trait caractériserait également son équivalent situationnel. Très simplement, notre hypothèse était que plus la réponse empathique suscitée par le contexte chez un sujet serait grande, plus le style linguistique de ce dernier ressemblerait à celui employé par des individus hautement empathiques. De plus, puisque nous avons mis en œuvre un plan entre sujets, nous nous attendions à ce que les différences individuelles (variation en termes d'empathie de trait) se compensent, et que la différence éventuelle dans les scores d'empathie, par exemple, des lecteurs d'Afrique australe et des lecteurs étrangers reflète une différence en termes d'engagement empathique avec le texte.

Pour ces raisons, nous avons calculé [5] pour chaque avis un score d'empathie avec une somme pondérée des fréquences de chacune des 10 catégories LIWC, multipliées par le coefficient β qui, dans l'étude de Yaden et al. (2023), a quantifié la force de la corrélation entre l'empathie et la catégorie donnée (tous les coefficients peuvent être trouvés dans la Figure 2).

Dans notre ensemble de données, les scores d’empathie vont de 0 à 5,4, avec une moyenne de 0,64, une médiane de 0,663 et un écart-type de 0,38.

p04-01.png

Figure 2 : Catégories LIWC les plus fortement corrélées avec l'empathie selon Yaden et al. (2023)

## 2.3 Analyse statistique

Tout d'abord, nous avons testé la normalité des évaluations et des scores d'empathie, en utilisant le test de Shapiro-Wilk. Puisque les deux variables se sont révélées non normales (valeur p < 0,001), nous avons procédé avec des tests non paramétriques. Pour estimer toute interaction possible entre les deux variables, nous avons également calculé les coefficients de corrélation de Spearman.

Pour tester H1, nous avons effectué deux tests de Mann-Whitney avec l'ethnicité des évaluateurs (personnes d'Afrique australe contre étrangers) comme variables de regroupement et les scores d'empathie et les notes comme variables cibles. Les tailles d'effet ont été calculées en déterminant les coefficients de corrélation bisérielle ponctuelle.

Puisque nous avons mesuré l'engagement empathique par le biais du langage et que nous avons regroupé nos participants en fonction de leur origine ethnique, il y avait la possibilité que l'effet que nous avons détecté soit en réalité attribuable à des facteurs liés au langage découlant de l'origine nationale. Pour réfuter cette sous-hypothèse (présentée ci-dessus comme H1-bis), nous avons tout d’abord effectué une analyse qualitative des caractéristiques les plus distinctives du LIWC, afin de déterminer dans quelle mesure les différences étaient causées par l’utilisation de mots de fonction, qui pourraient être plus dépendants des préférences du groupe et des facteurs identitaires – mais remarquez, encore, comment les traits psychologiques peuvent également être identifiés par leur utilisation, cf. Chung et Pennebaker (2007). En outre, après avoir vérifié si une différence statistiquement significative émergeait en faveur des critiques rédigées par des personnes d'Afrique australe ou par des étrangers, nous avons tenté d'identifier un sous-groupe d'auteurs pour lequel un tel résultat pourrait être inversé. L'existence même de ce facteur de regroupement (c'est-à-dire les auteurs de romans qui stimulent une réaction empathique opposée à celle enregistrée pour l'ensemble de l'échantillon) constituerait un argument fort contre la possibilité que les caractéristiques distinctives soient inhérentes aux groupes ethniques eux-mêmes.

Pour évaluer l'effet du prestige littéraire des œuvres (H2), nous avons effectué un autre test de Mann-Whitney, en divisant les critiques selon que le livre avait ou non remporté un prix et en gardant les scores d'empathie et les évaluations comme cibles. Dans ce cas également, nous avons défini une sous-hypothèse (H2-bis), dérivée de la catégorisation fine de nos données, ce qui a permis d'examiner les différences entre les prix spécifiques à l'Afrique et les prix internationaux. Pour vérifier une éventuelle interaction entre l'ethnicité des évaluateurs et les racines ethniques du prestige des œuvres, nous effectuons deux ANOVA avec des scores d'empathie et des notes comme cible, en utilisant comme variables de regroupement les informations sur l'ethnicité des évaluateurs (personnes d'Afrique australe vs étrangers) et le pays de récompense (spécifique à l'Afrique vs International vs pas de prix).

## 3 Résultats

La distribution des scores d'empathie s'est révélée être asymétrique à droite (asymétrie = 1.57) tandis que celle des évaluations était asymétrique à gauche (asymétrie = -0.73). Une corrélation statistiquement significative, mais négligeable en magnitude a été trouvée entre les deux variables (Spearman's r = 0.03, p = 0.005).

En référence à H1, une différence significative a été trouvée entre les scores d'empathie des évaluateurs d'Afrique australe et ceux des évaluateurs étrangers (u = 1146510.5, p < 0.001, r<sub>pbi</sub> = -0.14), favorisant le premier groupe, dont la moyenne était de 0.15 points plus élevée. Les notes attribuées par les lecteurs d'Afrique australe étaient plus élevées de 0.19 points (u = 1360606, p < 0.001, r<sub>pbi</sub> = -0.05).

Pour examiner H1-bis, nous avons commencé par calculer les tailles d'effet des 10 catégories LIWC utilisées pour déterminer les scores d'empathie. Une vue d'ensemble des résultats est offerte par la Figure 3.

Il convient de noter comment, alors que la taille d'effet la plus élevée est atteinte par la catégorie "pronom" (inévitablement remplie par les mots de fonction), les catégories plus orientées vers le contenu de "posemo" (c'est-à-dire les émotions positives) et "affect" suivent en deuxième et troisième position. En répétant la même analyse pour les mots individuels (voir la Figure 4 pour les 15 mots avec les plus grandes tailles d'effet) il devient évident comment, alors que les plus grandes différences sont produites par les pronoms, des mots de contenu comme "good", "relate*", "sad" et "love" contribuent fortement à la distinction entre les deux groupes. Et tandis qu'un terme comme "relate" témoigne fortement d'une possible implication empathique des évaluateurs, des pronoms comme "my" et "i" confirment également une telle tendance possible, en mettant en évidence une implication à la première personne des évaluateurs.

p06-01.png

Figure 3 : Taille de l'effet pour les catégories LIWC

p06-02.png

Figure 4 : Taille de l’effet pour les mots simples (top 15)

Un tel résultat est renforcé par l'issue de notre deuxième analyse, réalisée en suivant la logique décrite ci-dessus. Comme les scores d'empathie les plus élevés ont été atteints par les évaluateurs d'Afrique australe, nous avons limité le jeu de données aux auteurs qui ne viennent pas des pays de la région d'Afrique australe (leurs œuvres ont été marquées comme relevant de celle-ci uniquement en raison de leur contenu). Ces auteurs étaient: Norman Rush, James A. Michener et Jennifer McVeigh. Ce partitionnement a conduit à une différence significative en termes de scores d'empathie, opposée à celle enregistrée sur l'ensemble du jeu de données (u = 4563.5, p = 0.03, r<sub>pbi</sub> = 0.08), où les critiques étrangères ont obtenu 0.12 points de plus.

En ce qui concerne H2, les livres qui ont remporté des prix littéraires ont obtenu des scores plus faibles en termes d'empathie (u = 3749895, p < 0,001, r<sub>pbi</sub> = -0,08), mais ont obtenu des cotes plus élevées (u = 4316160, p = 0,002, r<sub>pbi</sub> = 0,03).

Enfin, en référence à H2-bis, les deux modèles ANOVA ont montré des effets significatifs de nos deux variables de regroupement. Cependant, seul celui avec les scores d'empathie comme cible a révélé une interaction significative entre elles (F(2, 5183) = 4, 45, p = 0,001). Comme on peut le voir dans le graphique des moyennes marginales (Figure 5), dans le groupe des lecteurs étrangers, les scores d'empathie sont légèrement plus bas pour les livres ayant remporté des prix spécifiques à l'Afrique que pour les livres ayant remporté des prix internationaux, mais augmentent de manière significative pour les livres n'ayant remporté aucun prix. En ce qui concerne les critiques d'Afrique australe, cependant, les livres ayant remporté des prix spécifiques à l'Afrique ont obtenu des scores légèrement inférieurs à ceux des livres n'ayant remporté aucun prix, tandis que le score chute de manière significative pour les livres ayant remporté des prix internationaux.

p07-01.png

Figure 5 : Effets de l'ethnicité des évaluateurs et du prestige littéraire des livres sur les scores d'empathie

## 4 Discussion

Le fait que nous ayons pu détecter une différence significative entre les scores d'empathie et les évaluations des réviseurs d'Afrique australe et des réviseurs étrangers, le premier groupe obtenant les scores les plus élevés dans les deux mesures, confirme notre hypothèse (H1) selon laquelle l'ethnicité joue un rôle important dans l'engagement des lecteurs avec les récits. En particulier, il semble que le partage de la région de provenance de l'auteur amène les lecteurs à apprécier davantage le livre et à avoir une réponse empathique plus élevée à son égard.

Comme mentionné ci-dessus, il était possible que l'effet que nous avons observé avec notre mesure d'empathie soit en réalité dû à la nationalité des évaluateurs plutôt qu'à leur transport empathique (H1-bis). Cependant, une analyse plus approfondie des scores LIWC ne fournit aucune preuve solide à l'appui d'une telle hypothèse. En outre, si tel était le cas, un tel effet devrait rester constant indépendamment des livres sur lesquels les critiques sont basées. Le fait qu'il soit possible de trouver une sous-partie de notre jeu de données où la différence entre les scores d'empathie des évaluateurs d'Afrique australe et étrangers est l'opposé de celle mesurée sur l'ensemble du jeu de données plaide contre une telle possibilité. Par ailleurs, le fait qu'une telle sous-partie puisse être formée en fonction de l'ethnicité des auteurs apporte un soutien supplémentaire à la confirmation de notre hypothèse principale.

Il a été constaté que le prestige littéraire influence à la fois l'appréciation des livres et la réponse empathique qu'ils ont suscitée. Cependant, contrairement à ce qui pourrait être hypothétisé à partir du point de vue d'une vision essentialiste de la littérature (H2), les livres qui ont remporté des prix littéraires tendent à susciter une réponse empathique plus faible que ceux qui n'en ont pas remporté. Nous croyons que ce résultat parle des critères socioculturels derrière l'attribution d'un prix littéraire, à savoir du fait que les critiques peuvent associer la qualité littéraire à des récits plus réfléchis et moins émotionnellement bouleversants, et ainsi récompenser les livres qui reflètent une telle qualité. Cela expliquerait pourquoi, dans notre ensemble de données, les scores d’empathie sont plus faibles pour les livres primés, tandis que le nombre d’étoiles – une mesure plus générale de l’appréciation esthétique, qui devrait être conforme aux critères socioculturels de la qualité littéraire – est plus élevé.

En outre, nos résultats sont en ligne avec les recherches dans le domaine de la poétique neurocognitive (Jacobs 2015), qui conceptualise les textes littéraires comme composés par: a) éléments de mise en arrière-plan, qui activent les schémas cognitifs familiers des lecteurs et, en facilitant l'immersion dans le monde de l'histoire, peuvent augmenter leur réponse empathique (Bal & Veltkamp 2013, Walkington et al. 2020) ; et b) éléments de mise en avant-plan, qui, en présentant aux lecteurs des stratégies stylistiques inhabituelles et inattendues, provoquent chez eux une réponse esthétique. En acceptant cette théorie, et en supposant que les réponses empathiques et esthétiques sont suscitées par des ensembles distincts de caractéristiques, nous pouvons nous attendre à ce que les livres récompensés par des prix littéraires constituent un échantillon caractérisé par un objectif plus esthétique, et qu’ils s’appuient donc davantage sur des éléments de premier plan que sur des éléments de fond, induisant l’empathie. Cela expliquerait l’effet négatif que le prestige littéraire a dans notre corpus sur l’engagement empathique.

Lorsque l'on opère avec des concepts tels que 'littérarité' ou 'qualité littéraire', il faut toujours être conscient de leur nature historique et culturelle. Il n'existe pas de norme universelle de littérarité (Salgaro 2015). Même la polarité dont nous avons discuté, opposant la qualité littéraire à la capacité d'évoquer des réponses empathiques, est probablement le produit d'une idée très spécifique de la qualité littéraire, qui peut être retracée jusqu'au modernisme européen. En effet, les données de notre étude – en particulier l'interaction entre les deux variables de regroupement observées dans le modèle ANOVA – plaident en faveur d'une telle vision historiciste. Un tel effet pourrait en effet montrer une fois de plus le rôle joué dans l’acte de lecture par l’appartenance ethnique (H2-bis). Tous les prix que nous avons classés comme « internationaux » proviennent du monde anglo-saxon, que nous avons vu être surreprésenté dans notre échantillon. Il se pourrait très bien que les livres récompensés par ces prix soient tout simplement plus proches de la sensibilité des lecteurs anglo-saxons. Cela, malgré l'effet négatif du prestige littéraire, pourrait encore abaisser les scores d'empathie de ces livres pour les lecteurs d'Afrique australe, tout en les augmentant (de manière moins prononcée, puisque les critiques dans cette catégorie sont principalement, mais pas exclusivement, originaires de pays anglo-saxons) pour les lecteurs étrangers, ce qui est exactement ce que nous avons observé.

En conclusion, nos données montrent que l'ethnicité joue un rôle important dans la réception des œuvres littéraires, soutenant l'argument postcolonial contre toute vision essentialiste de la littérature.

## 5 Conclusion

Pour conclure, nous jugeons utile de mentionner certaines limites potentielles de l'étude actuelle. Tout d'abord, il convient de noter que les informations sur les plateformes sociales telles que Goodreads ne sont soumises à aucun contrôle, il est donc possible que certaines des données que nous avons collectées sur l'ethnicité des évaluateurs ou même sur les évaluations elles-mêmes ne correspondent pas à la vérité. De telles erreurs sont inévitables et entraîneront toujours une certaine quantité de bruit dont il faut tenir compte, par exemple, lors de l'interprétation de l'ampleur des effets ou, plus généralement, lors de l'analyse des données. D'autre part, des expériences sur des sujets réels peuvent permettre un degré plus élevé de contrôle et des données "plus propres". Cependant, elles nécessitent beaucoup plus de ressources et aboutissent à des échantillons beaucoup plus petits qui pourraient difficilement se prêter à une analyse computationnelle.

Ensuite, notre mesure de l'engagement empathique, bien qu'elle soit basée sur le travail rigoureux de Yaden et al. (2023) et qu'elle donne des résultats cohérents, pourrait être rendue plus robuste, par exemple en la testant contre un corpus de critiques annotées à la main. De telles données pourraient également être utilisées, à leur tour, pour entraîner un modèle d'apprentissage automatique, ou pour le réglage fin de l'un des modèles de transformeurs existants qui prédisent les scores d'empathie à partir de texte [6]. Comme le démontrent Sharma et al (2020), lorsqu’ils sont soutenus par un travail d’annotation robuste (et laborieux), les modèles Transformers peuvent en effet atteindre de grandes performances dans une telle tâche.

Dans l'ensemble, on peut affirmer que notre étude, tout en obtenant des résultats qui peuvent contribuer aux débats sur le postcolonialisme, l'intersectionnalité et le prestige littéraire, a également posé les bases d'une investigation computationnelle de l'empathie dans le contexte de la lecture sociale qui peut et doit être davantage développée par des recherches supplémentaires.

Enfin, il convient de noter que, à l'exception de Pardey (2023), aucune étude empirique n'a encore exploré le thème du postcolonialisme dans les critiques de livres en ligne. Nous espérons que nos recherches montreront comment, grâce à leur nature intrinsèquement démocratique, les plateformes de lecture sociale peuvent révéler les préférences d'un public ethniquement diversifié et ainsi promouvoir la formation d'un paysage littéraire plus large et plus riche.

## Notes

[1] https://www.goodreads.com/list/show/3514.Books_About_Colonialism

[2] https://www.goodreads.com/list/show/8821.Best_Postcolonial_Literature_fiction_and_nonfiction_

[3] https://www.goodreads.com/list/show/12118.Colonial_and_Post_colonial_Literature

[4] En raison de problèmes de droits d’auteur et de confidentialité, nous ne pouvons pas publier le corpus complet. Tous les scripts utilisés pour l'analyse sont disponibles dans le dépôt GitHub du projet: https://github.com/SimoneRebora/Goodreads_postcolonial.

[5] Pour des raisons de transparence et afin de permettre une analyse plus approfondie des caractéristiques lexicales, nous avons décidé d'utiliser une version open source de LIWC, implémentée dans le package Python liwcanalysis, et adaptée pour améliorer son efficacité. Plus de détails peuvent être trouvés dans le dépôt GitHub du projet.

[6] https://huggingface.co/models?search=empathy

## Références

Ashcroft, B., Griffiths, G. & Tiffin, H. (1989), The empire writes back: theory and practice in post-colonial literatures, New accents, Routledge, London; New York.

Ashcroft, B., Griffiths, G., Tiffin, H. & Ashcroft, B. (2000), Post-colonial studies: the key concepts, 2nd ed edn, Routledge, London; New York.

Ayman, M. A.-S. (2013), 'The Apparatus of Ideology: A post-Colonial Reading of English Literature; Considerations from 'Institutional Literatures", International Journal of Comparative Literature and Translation Studies 1(2). URL: http://journals.aiac.org.au/index.php/IJCLTS/article/view/130/126

Bal, P. M. & Veltkamp, M. (2013), 'How Does Fiction Reading Influence Empathy? An Experimental Investigation on the Role of Emotional Transportation', PLoS ONE 8(1), e55341. URL: https://dx.plos.org/10.1371/journal.pone.0055341

Beeney, J. E., Franklin, R. G., Levy, K. N. & Adams, R. B. (2011), 'I feel your pain: Emotional closeness modulates neural responses to empathically experienced rejection', Social Neuroscience 6(4), 369–376. URL: http://www.tandfonline.com/doi/abs/10.1080/17470919.2011.557245

Boehmer, E. (2005), Colonial and postcolonial literature: migrant metaphors, 2nd ed edn, Oxford University Press, Oxford; New York. OCLC: ocm60839383.

Bourdieu, P. (2010), Les règles de l'art: genèse et structure du champ littéraire, number 370 in 'Points Essais', nouv. éd., revue et corrigée, [nachdr.] edn, Éd. du Seuil, Paris.

Chung, C. & Pennebaker, J. (2007), The Psychological Functions of Function Words, in 'Social communication', Frontiers of social psychology, Psychology Press, New York, NY, US, pp. 343–359.

Cikara, M., Bruneau, E. G. & Saxe, R. R. (2011), 'Us and Them: Intergroup Failures of Empathy', Current Directions in Psychological Science 20(3), 149–153. URL: http://journals.sagepub.com/doi/10.1177/0963721411408713

Cordón-García, J.-A., Alonso-Arévalo, J., GómezDíaz, R. & Linder, D. (2013), Social Reading, Chandos, Oxford.

Fanon, F. (1967), Peau noire, masques blancs, Éditions du Seuil, Paris. OCLC: 993085069.

Gerrig, R. J. (1993), Experiencing narrative worlds: on the psychological activities of reading, Yale University Press, New Haven.

Jacobs, A. M. (2015), 'Neurocognitive poetics: methods and models for investigating the neuronal and cognitive-affective bases of literature reception', Frontiers in Human Neuroscience 9. URL: https://www.frontiersin.org/articles/10.3389/fnhum.2015.00186

Knoop, C. A., Wagner, V., Jacobsen, T. & Menninghaus, W. (2016), 'Mapping the aesthetic space of literature "from below"', Poetics 56, 35–49.

Larson, C. R. (1973), 'Heroic Ethnocentrism: The Idea of Universality in Literature.', The American Scholar 2(3), 463–75.

Machor, J. L. & Goldstein, P., eds (2000), Reception study: from literary theory to cultural studies, Routledge, New York.

Mathur, V. A., Harada, T. & Chiao, J. Y. (2012), 'Racial identification modulates default network activity for same and other races', Human Brain Mapping 33(8), 1883–1893. URL: https://onlinelibrary.wiley.com/doi/10.1002/hbm.21330

Memmi, A. (2003), The colonizer and the colonized, 3rd ed. edn, Earthscan, London.

Oatley, K. (1999), 'Why Fiction May be Twice as True as Fact: Fiction as Cognitive and Emotional Simulation', Review of General Psychology 3(2), 101–117. URL: http://journals.sagepub.com/doi/10.1037/1089-2680.3.2.101

Pardey, H. (2023), 'Investigating postcolonial affective online communities: A computational analysis of reader reviews for contemporary nigerian fiction', ariel: A Review of International English Literature 54(3–4), 157–187.

Pennebaker, J. W., Mehl, M. R. & Niederhoffer, K. G. (2003), 'Psychological Aspects of Natural Language Use: Our Words, Our Selves', Annual Review of Psychology 54(1), 547–577. URL: https://www.annualreviews.org/doi/10.1146/annurev.psych.54.101601.145041

Pianzola, F. (2021), Digital Social Reading: Sharing Fiction in the 21st Century., MIT Press, Cambridge. URL: https://wip.mitpress.mit.edu/digital-social-reading

Rebora, S., Boot, P., Pianzola, F., Gasser, B., Herrmann, J. B., Kraxenberger, M., Kuijpers, M. M., Lauer, G., Lendvai, P., Messerli, T. C. & Sorrentino, P. (2021), 'Digital humanities and digital social reading', Digital Scholarship in the Humanities 36(Supplement 2), ii230–ii250. URL: https://academic.oup.com/dsh/article/36/Supplement_2/ii230/6421802

Salgaro, M. (2015), 'How literary can literariness be?: Methodological problems in the study of foregrounding', Scientific Study of Literature 5(2), 229–249.

Sharma, A., Miner, A. S., Atkins, D. C. & Althoff, T. (2020), 'A computational approach to understanding empathy expressed in text-based mental health support'. URL: https://arxiv.org/abs/2009.08441

Thiong'o, N. w. (2005), Decolonising the mind: the politics of language in African literature, Studies in African literature, reprint., transferred to digital print edn, Currey [u.a.], Oxford.

Walkington, Z., Wigman, S. A. & Bowles, D. (2020), 'The impact of narratives and transportation on empathic responding', Poetics 80, 101425.

Yaden, D. B., Giorgi, S., Jordan, M., Buffone, A., Eichstaedt, J. C., Schwartz, H. A., Ungar, L. & Bloom, P. (2023), 'Characterizing empathy and compassion using computational linguistic analysis.', Emotion. URL: http://doi.apa.org/getdoi.cfm?doi=10.1037/emo0001205
