> Machine translation (fr) of "An exploration of the computational identification of English loan words in Sesotho" by Mmasibidi Setaka, Menno Van Zaanen, https://upjournals.up.ac.za/index.php/dhasa/article/view/6743, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Une exploration de l’identification computationnelle des mots d’emprunt anglais en sesotho

Mmasibidi Setaka, Menno Van Zaanen

**Affiliations**  
Mmasibidi Setaka  
South African Centre  
for Digital Language Resources  
North-West University  
Potchefstroom  
South Africa  
Menno van Zaanen  
South African Centre  
for Digital Language Resources  
North-West University  
Potchefstroom  
South Africa  
  


## Résumé

L'Afrique du Sud, avec ses douze langues officielles, est un pays intrinsèquement multilingue. Ainsi, les locuteurs de nombreuses langues ont été en contact direct. Cela a conduit à un croisement de mots et de phrases entre les langues. Dans cet article, nous proposons une méthodologie pour identifier les mots qui sont (potentiellement) empruntés à une autre langue. Nous testons notre approche en essayant d'identifier les mots qui sont passés de l'anglais au sesotho (ou potentiellement dans l'autre sens). Pour ce faire, nous commençons par un dictionnaire bilingue sesotho-anglais (Bukantswe). Nous développons ensuite une méthode de comparaison lexicographique qui prend une paire d'éléments lexicaux (anglais et sesotho) et calcule une gamme de métriques de distance. Ces métriques de distance sont appliquées aux mots bruts (c'est-à-dire en comparant l'orthographe), mais en utilisant l'algorithme Soundex, une comparaison phonologique approximative peut également être effectuée. Malheureusement, Bukantswe ne contient pas d'annotation complète des mots empruntés, donc une évaluation quantitative n'est pas actuellement possible. Nous fournissons une analyse qualitative des résultats, qui montre que de nombreux mots d'emprunt peuvent être trouvés, mais dans certains cas des éléments lexicaux qui ont une grande similitude ne sont pas des mots d'emprunt. Nous discutons de différentes situations liées à l'influence de l'orthographe, de la phonologie, de la structure des syllabes et de la morphologie. L'approche elle-même est indépendante de la langue, elle peut donc également être appliquée à d'autres paires de langues, par exemple, l'afrikaans et le sesotho, ou à des langues plus apparentées, telles que l'isiXhosa et l'isiZulu.

## 1 Introduction

Dans les environnements multilingues, les locuteurs de différentes langues sont régulièrement en contact direct les uns avec les autres, ce qui influence souvent leurs langues. Dans un pays multilingue comme l’Afrique du Sud, où l’on compte douze langues officielles (afrikaans, anglais, Sepedi, Sesotho, Setswana, Siswati, Tshivenḓa, Xitsonga, isiNdebele, isiXhosa, isiZulu et, récemment ajoutée, la langue des signes sud-africaine) et plusieurs autres langues non officielles, le changement linguistique par un processus d’emprunt est inévitable (Campbell, 2013).

Le contact linguistique peut avoir un large éventail d'influences sur les langues. Par exemple, l'emprunt de divers aspects tels que les éléments lexicaux, les aspects morphologiques ou phonologiques (Hock, 1991), mais aussi l'alternance codique ou le mélange codique sont des possibilités. Parmi ces aspects, l'emprunt d'items lexicaux se produit généralement le plus facilement (Bergerson, 2011). Le degré auquel les items lexicaux d'une langue peuvent être adaptés est influencé par divers facteurs, tels que le statut social de la langue et l'utilisabilité dans la vie quotidienne (entre autres).

Étant donné que l'emprunt d'éléments lexicaux se produit le plus souvent, il sera utile d'avoir un moyen automatique et objectif d'identifier les éléments qui peuvent avoir été empruntés. Bien qu'il puisse être impossible de décider de manière automatisée si des éléments lexicaux sont empruntés ou non, ou de quelle langue les éléments sont empruntés, disposer d'un moyen automatisé pour identifier les éléments lexicaux potentiellement empruntés aidera grandement à l'identification de ces éléments.

Comme les éléments lexicaux empruntés présentent des similitudes au niveau orthographique ou phonémique, il peut être possible de les identifier en utilisant une mesure de similarité computationnelle. Nous adoptons une approche similaire à celle du calcul de similarité de texte. Alors que les mesures de similarité de texte calculent la similarité entre les textes (voir, par exemple, Majumdar (2025)) en considérant le chevauchement lexical entre deux textes, nous nous intéressons au chevauchement entre les éléments lexicaux. En d'autres termes, nous utiliserons des mesures de similarité pour calculer le chevauchement des lettres entre deux items lexicaux.

Si nous voulons identifier l'étendue de l'emprunt lexical entre deux langues, nous devons comparer les lexiques des langues. Idéalement, nous voudrions savoir quels éléments lexicaux dans les deux langues sont liés l'un à l'autre (très probablement sémantiquement car les mots d'emprunt ont généralement une signification très similaire). Pour cela, un dictionnaire bilingue est utile, car les items lexicaux des deux langues sont liés en fonction de leur sens. Dans cette recherche, nous utilisons le dictionnaire en ligne Bukantswe sesotho-anglais (Olivier, 2016), qui contient plus de 10 000 entrées. La similarité lexicale entre les paires d'items lexicaux sesotho-anglais peut ensuite être calculée à l'aide d'une gamme de mesures de similarité.

L'objectif de cet article est d'étudier la faisabilité de l'identification des mots empruntés de l'anglais au sesotho à l'aide de moyens informatiques. Même si nous ne nous attendons pas à ce que l'approche computationnelle fournisse des décisions finales sur la question de savoir si les éléments lexicaux sont des mots d'emprunt (car cela nécessite probablement une enquête linguistique plus approfondie), l'approche devrait aider à identifier les mots d'emprunt potentiels, ce qui permettra une approche plus efficace pour une enquête plus complète sur les mots d'emprunt de l'anglais au sesotho.

Cette recherche se déroule dans le contexte des langues sud-africaines, qui, étant donné l'interaction intense entre les locuteurs des différentes langues, forment un environnement parfait pour l'investigation du contact des langues et du changement linguistique. Avoir des moyens automatisés pour aider à identifier le changement linguistique, tels que l'emprunt lexical ou les mots empruntés, permettra une recherche plus ciblée et plus efficace en termes de temps sur ces questions. Par exemple, Zulu (2013) mentionne que peu de travaux ont été réalisés sur les mesures de distance et que cela est encore plus pressant pour les langues sud-africaines. Bien que l'accent soit mis ici sur l'interaction sesotho-anglais, ce travail peut également être appliqué à d'autres paires de langues (sud-africaines).

L’article est structuré comme suit. Nous commençons par une brève introduction sur le contact linguistique et la similitude lexicale. Ensuite, nous présentons la méthodologie où nous discutons de la collecte des données utilisée ainsi que des métriques proposées pour calculer la similarité lexicale. Nous appliquons ensuite ces métriques à la collecte de données et fournissons un aperçu des résultats. Ceci est suivi par une discussion des résultats et enfin nous fournissons une conclusion.

## 2 Contexte

Dans cet article, nous nous pencherons sur l’identification des mots empruntés au sesotho à partir de l’anglais. Le sesotho est l'une des langues officielles d'Afrique du Sud, du Lesotho, du Zimbabwe, de Zambie et du Botswana et est étroitement lié au sepédi (sotho du Nord) et au setswana. En revanche, l'anglais, qui fait partie du groupe des langues germaniques (Gmc), est une langue officielle dans de nombreux pays, dont l'Afrique du Sud, le Lesotho, et bien d'autres. L'anglais est considéré comme une langue mondiale (Eventhough, 2012; El Garras, 2025; Mnguni, 2021; Kamwangamalu et Moyo, 2003; Kula et Marten, 2008).

Le sesotho et l'anglais ont été en contact étroit en Afrique du Sud pendant un certain temps. En Afrique du Sud, l'anglais a été introduit au cours du 19e siècle, et à la fin du siècle, il était utilisé dans de nombreuses communautés noires également (Silva, 1997). Dans ce contexte, le contact linguistique entre l'anglais et le sesotho était inévitable. En raison de la dynamique de pouvoir entre les deux langues, les Basotho (communautés parlant le sesotho) ont dû apprendre l'anglais, ce qui a conduit le sesotho à emprunter des mots à l'anglais. En outre, des modifications (phonologiques, morphologiques, grammaticales) des mots empruntés à l'anglais ont eu lieu pour adapter correctement les mots empruntés à l'anglais en sesotho (Kunene, 1963). En raison de la nature de la relation entre l'anglais et le sesotho, c'était principalement le sesotho qui empruntait à l'anglais (et non l'inverse). Notez que des processus similaires ont eu lieu pour l'afrikaans (Majola et Lemeko, 2024).

Dans Southern Sotho Words of English and Afrikaans Origin, Kunene (1963) étudie, compare et discute des méthodes d'adaptation des mots d'origine anglaise et afrikaans aux structures grammaticales et phonémiques de Southern Sotho (Sesotho). Un certain nombre d'exemples sont fournis qui illustrent l'influence de l'anglais (et de l'afrikaans) sur le lexique Sesotho. Cela montre l'emprunt lexical étendu entre les langues même si les langues sont très différentes.

Les exemples dans Kunene (1963) sont choisis à la main pour illustrer les différents types d'adaptations de mots d'emprunt en sesotho. Une telle approche convient pour décrire la variété des mots empruntés et leurs modifications, mais elle ne permet pas une analyse plus quantitative des mots empruntés. Pour cela, un moyen plus automatisé d'identifier les mots d'emprunt possibles est nécessaire.

## 2.1 Contact linguistique

Le contact des langues est un phénomène qui se produit lorsque des locuteurs de langues différentes interagissent et que leurs langues s'influencent mutuellement (Matras, 2020). Il peut conduire à un changement de langue, par exemple, par l'emprunt de mots, mais il peut même conduire à de nouvelles langues. En général, les interactions ont la capacité d'influencer les langues telles que nous les connaissons, entraînant des ajouts, des soustractions, des changements et des similitudes observables dans leurs lexiques. Ainsi, les informations sur la manière dont l'interaction entre les langues a eu lieu peuvent également nous apprendre l'histoire de ces langues.

Historiquement, en Afrique, en Asie du Sud-Est et en Océanie, les langues germaniques sont entrées en contact avec d'autres langues, notamment à la suite de la colonisation et des activités commerciales. Riehl (2025) a observé de nombreuses langues s'adapter et adopter certaines sections d'une langue, puis les assimiler dans leur propre langue. Dans le contexte de l'influence des langues germaniques sur les langues sud-africaines, il est utile de disposer d'outils qui peuvent aider à identifier ces influences (semi-)automatiquement.

## 2.2 Similitude linguistique

Il existe plusieurs façons de mesurer l’impact du contact linguistique sur les différentes langues. Le contact linguistique s'accompagne de différents types de similarités et de mesures, qui peuvent être appliqués aux langues, telles que les similarités lexicales, la dialectométrie, la lexicostatistique, et bien d'autres. Pour les besoins de cet article, nous en partagerons brièvement quelques-unes.

La similitude lexicale est un concept de traitement du langage naturel qui se concentre sur les similitudes qui existent entre les mots et les textes de différentes langues. Selon Ethnologue, c'est le pourcentage de similarité lexicale entre deux variétés linguistiques, qui est déterminé en comparant un ensemble de listes de mots normalisées et en comptant les formes qui présentent une similarité de forme et de sens. Ceci est particulièrement intéressant pour de nombreuses langues à faibles ressources (comme le sesotho) qui partagent certaines similitudes lexicales avec certaines langues à ressources élevées (comme l’anglais) (Maurya et al., 2023).

De nombreux systèmes ont été proposés pour construire des ressources automatiquement sur la base de la similarité lexicale (Jadi et al., 2016). Pour donner quelques exemples de recherches antérieures dans le domaine des similitudes lexicales, nous mentionnons les travaux comparant l'allemand et l'afrikaans (Bergerson, 2011), les langues khelobedu, tshivenḓa et sepedi (Tebogo et Mandende, 2023), l'anglais, le sesotho et l'afrikaans (Kunene, 1963), l'anglais et le portugais (Günther et al., 2019), ainsi que l'anglais et l'allemand (García et de Souza, 2014).

Des travaux connexes peuvent également être trouvés dans le domaine de la dialectométrie (qui vise à mesurer la distance entre les dialectes d'une langue). Les dialectes d'une langue sont souvent mutuellement intelligibles, ce qui signifie que les locuteurs d'un dialecte peuvent comprendre les locuteurs de l'autre dialecte (Gooskens et Van Heuven, 2022). Cela signifie que les recherches dans ce domaine peuvent se concentrer sur les variations linguistiques entre les dialectes. La variation lexicale est souvent claire entre les dialectes et peut être mesurée. En tant que tel, il y a eu un large éventail de travaux dans ce domaine, voir par exemple, Heeringa et Nerbonne (2001); Nerbonne et Kretzschmar (2003); Nerbonne et Kretzschmar Jr (2013); Wieling et Nerbonne (2015) pour un aperçu du domaine. Si nous examinons de telles recherches sur les langues officielles sud-africaines, nous constatons que certains travaux ont été effectués en comparant isiZulu et isiXhosa (Zulu, 2013).

Les similarités phrasales vérifient dans quelle mesure les phrases dans différentes langues sont similaires. Divers modèles de données ont été élaborés, comme le graphe d'index de documents (Document Index Graph), qui indexe les documents Web en fonction de phrases plutôt que de termes uniques (Hammouda et Kamel, 2002). Par conséquent, cette mesure calcule les similitudes en fonction du rapport de chevauchement et récompense les phrases ayant une fréquence, un niveau de signification et une longueur élevés (Momin et al., 2006).

La similarité sémantique est une relation entre des concepts au niveau de la signification (Kolb, 2009). En similarité sémantique, la probabilité d'occurrence d'un concept est déterminée par sa fréquence dans un corpus (Li et al., 2003). Bien qu'elle fasse partie des discussions sur le traitement automatique des langues et la recherche d'information depuis de nombreuses années, elle a été un problème pour de nombreuses applications de la linguistique informatique et de l'intelligence artificielle (Li et al., 2003).

À un niveau plus général, le domaine de la lexicostatistique mesure la similarité ou la différence entre les langues, ce qui montre un degré de parenté, et cela fournit une valeur qui décrit la distance entre les langues. Sur la base de ces distances, des familles de langues peuvent être construites, qui indiquent la parenté entre les langues et peuvent même être utilisées pour créer des proto-langues, qui indiquent des relations historiques (Dyen, 1964).

Tout au long des recherches précédentes décrites dans cette section, plusieurs techniques de calcul sont utilisées régulièrement. En particulier, on utilise des mesures qui décrivent la similarité ou la distance entre des éléments lexicaux, comme la distance d'édition ou la distance de Levenshtein (Wagner et Fischer, 1974) ou la distance de Damerau (Damerau, 1964). Ici, nous utilisons également la distance de Levenshtein, mais nous considérons également un certain nombre de métriques supplémentaires issues du domaine de la recherche d'information, où de telles mesures sont utilisées pour évaluer l'ensemble des documents trouvés par le système de recherche d'information.

## 3 Méthodologie

Pour identifier quels mots anglais ont pu influencer ou sont incorporés dans le sesotho, nous avons besoin d'accéder aux items lexicaux dans les deux langues. Idéalement, les éléments lexicaux devraient être des traductions les uns des autres. Les dictionnaires bilingues offrent exactement cela: les éléments lexicaux dans le dictionnaire sont appariés en fonction de leur signification. Étant donné les paires d'éléments lexicaux, nous pouvons alors examiner si les éléments lexicaux dans les deux langues sont assez semblables.

En commençant par une paire d'éléments lexicaux, nous devons décider si les mots sont assez similaires pour qu'ils puissent être liés. Pour décider si un mot peut être un mot d'emprunt, nous supposons que, dans un tel cas, les mots doivent être orthographiquement ou phonologiquement similaires (et en même temps que les mots qui ne sont pas des mots d'emprunt sont orthographiquement et phonologiquement différents). Nous mettons en œuvre une gamme de mesures de distance et de similitude pour aider à identifier les paires de mots empruntés.

Même si la méthodologie proposée est indépendante de la langue, dans cet article, nous nous concentrerons sur les paires de mots sesotho-anglais. Nous savons déjà que le sesotho a emprunté à l’anglais puisque plusieurs éléments lexicaux sont marqués comme tels dans la collection de données que nous utilisons (voir ci-dessous). Notez que dans cet article, nous supposons qu'il existe des mots qui ont été incorporés dans le sesotho à partir de l'anglais, mais il peut aussi arriver que certains mots sesotho aient été repris dans l'anglais (sud-africain). Cette méthode n'identifie pas la direction.

## 3.1 Collecte des données

Pour étudier quels mots sont (potentiellement) des mots empruntés, nous avons besoin d'éléments lexicaux dans les deux langues. Ces éléments lexicaux pourraient être extraits de (gros) corpus dans les langues, qui peuvent fournir des listes d'éléments lexicaux. Cependant, dans un tel cas, il n'est pas clair quels mots dans les deux langues ont une signification similaire. (Nous supposons que les mots empruntés ont une signification similaire.) Aligner des mots ayant une signification similaire dans deux langues est un défi. Cependant, les dictionnaires bilingues fournissent des éléments lexicaux dans deux langues où les éléments lexicaux sont directement liés les uns aux autres en fonction de leur signification.

Ici, nous utilisons le Dictionnaire Bilingue Bukantswe Sesotho-English, qui est développé par Olivier, Masilo et Thejane et est accessible au public. Dans cette collecte de données, chaque ligne contient une paire d'éléments lexicaux (séparés par une tabulation) avec l'élément lexical Sesotho dans la première colonne et l'anglais correspondant dans la seconde. La colonne anglaise contient parfois des informations supplémentaires entre parenthèses, telles que la partie du discours (par exemple, adj. v., n.) et si l'élément lexical sesotho est emprunté à l'anglais (<Eng) ou à l'afrikaans (<Afr). Au total, le dictionnaire contient 10 084 entrées, mais certaines des entrées contiennent plusieurs éléments lexicaux (séparés par des virgules). Après avoir divisé ces éléments et supprimé les entrées en double, la collection de données contient 12 958 entrées.

## 3.2 Mesures

Pour comparer la similarité de deux items lexicaux, nous calculons leur distance. Il existe de nombreuses métriques qui peuvent être utilisées à cette fin. Le tableau 1 donne un aperçu des métriques utilisées dans cet article. Notez que les métriques utilisées ici se concentrent sur l'orthographe (et à travers Soundex sur la prononciation). Par exemple, les métriques qui prennent en compte les contextes d'utilisation de l'élément lexical, tels que les modèles vectoriels de mots (Turney et Pantel, 2010), ne sont pas utilisées ici. Plusieurs des métriques utilisées proviennent du domaine de la recherche d'information (Manning et al., 2008) pour comparer les résultats de recherche de différents systèmes de recherche. Dans le tableau 1, nous fournissons le nom de la métrique, l'implémentation, si la métrique est une métrique de distance ou de similarité, si la métrique prend en compte l'ordre des lettres dans un mot, et la plage des valeurs de la métrique.

Pour calculer la similarité des mots ou la distance, nous comparons les mots en regardant leurs lettres individuelles. Une métrique relativement simple pour calculer le chevauchement des lettres est la métrique Jaccard. Cette métrique ne prend pas en compte l'ordre des lettres. La formule est appliquée après que les éléments lexicaux sont convertis en un sac (qui permet aux lettres d'apparaître plusieurs fois), ce qui est légèrement différent de la définition régulière de la métrique de Jaccard, qui fonctionne sur des ensembles. De même, les métriques euclidienne et cosinus sont calculées à partir de vecteurs qui décrivent le sac de lettres des éléments lexicaux. Cela compare essentiellement le nombre d'occurrences des lettres dans les items lexicaux un par un. La distance de Hamming, la distance de Levenshtein, le ratio de Levenshtein et la métrique de Jaro prennent en compte l'ordre des lettres des mots. La distance de Hamming nécessite des éléments lexicaux de même longueur, ce qui est obtenu en complétant l'élément lexical le plus court. Pour la distance et le ratio de Levenshtein, nous utilisons les pondérations standard pour les opérations d'édition (un pour l'insertion, la suppression et la substitution).

Plusieurs autres métriques pourraient également être implémentées et expérimentées, telles que la distance de Damerau-Levenshtein (Damerau, 1964) ou la métrique de Jaro-Winkler (Winkler, 1990), tout comme un certain nombre de variations des métriques actuelles (par exemple, la métrique de Jaccard standard basée sur les ensembles, différentes pondérations pour la distance de Levenshtein). Cependant, en raison des contraintes d'espace, nous nous concentrerons sur les métriques du tableau 1 uniquement ici.

Les métriques décrites jusqu'à présent sont appliquées à la représentation orthographique des items lexicaux. Cependant, certains mots peuvent avoir une prononciation similaire même si leur représentation orthographique est différente. L'algorithme Soundex (Knuth, 1998) mappe des lettres orthographiques phonétiquement similaires sur des symboles communs. (Notez, cependant, que Soundex est développé pour l'anglais.) Les métriques décrites dans le Tableau 1 peuvent être appliquées aux séquences converties en Soundex également.

Les différentes métriques et conversions Soundex sont implémentées en Python. Nous avons utilisé le package Levenshtein pour la plupart des différentes métriques, et le package Soundex pour mapper l'orthographe aux séquences Soundex.

## 4 Résultats

Pour tous les éléments lexicaux que nous trouvons dans le dictionnaire bilingue Bukantswe, nous calculons les mesures de distance comme mentionné dans le tableau 1. Nous examinons d'abord les corrélations entre les différentes métriques pour comprendre le comportement général des différentes métriques les unes par rapport aux autres.

Ensuite, nous examinons un échantillon des items lexicaux dans le dictionnaire. Nous pouvons essayer d'identifier les mots empruntés en triant les items en fonction des valeurs de distance calculées. L'hypothèse est que les éléments lexicaux qui ont une faible distance sont très similaires (en orthographe ou en représentation phonétique dans le cas Soundex). Ces mots sont possiblement des items lexicaux qui sont passés d'une langue à l'autre. Nous fournissons des exemples où des mots empruntés sont effectivement identifiés, mais aussi des cas où les métriques ne fournissent pas les bonnes informations. Malheureusement, l'information à Bukantswe sur si les éléments lexicaux viennent de l'anglais n'est pas complète, donc une évaluation entièrement automatisée n'est actuellement pas possible.

## 4.1 Corrélations

Pour étudier le comportement des différentes métriques, nous étudions d’abord les corrélations entre les valeurs calculées. Au total, nous avons mis en œuvre sept métriques (Jaccard, Euclidienne, Cosinus, Levenshtein, Levenshtein ratio, Hamming et Jaro), mais celles-ci sont également appliquées à la représentation Soundex, donc au total nous avons quatorze variantes à comparer.

La création d'une matrice de corrélation montre que toutes les corrélations sont significatives (α = .05), à l'exception des métriques de Levenshtein et Cosine (p = .058) et Hamming et Jaro (p = .072). La matrice de corrélation (présentée dans le Tableau 2) illustre qu'il existe une variation assez importante entre les résultats des différentes métriques. Selon les métriques, la corrélation peut varier de très faible (par exemple, Levenshtein versus Cosine avec r = -.02) à très forte (par exemple, Levenshtein versus Hamming avec r = .97 et r = .94 avec Soundex, Jaccard versus Cosine avec r = .92 et r = .93 avec Soundex, ou Jaccard versus Levenshtein ratio avec r = .92 et r = .95 avec Soundex). Cela signifie que nous devrions considérer l'efficacité des différentes métriques séparément.

## 4.2 Analyse des items lexicaux

Comme mentionné précédemment, les informations sur les emprunts à l'anglais en sesotho telles qu'indiquées dans Bukantswe ne sont pas complètes. En tant que tel, nous ne pouvons pas effectuer une évaluation computationnelle de l'ensemble de la collecte de données. Ici, nous examinerons un échantillon des éléments lexicaux qui montrent une faible distance (basé sur quelques métriques).

Les mots qui sont très différents, par exemple, « bonolo » versus « ease » obtiennent la valeur la plus basse pour les métriques de similarité (0), et des valeurs élevées (par exemple, 4,24 pour Euclidienne, 6 pour Hamming et Levenshtein) pour les métriques de distance. Des valeurs similaires sont trouvées pour les versions Soundex des métriques (2,24 pour la distance Euclidienne, 3 pour Hamming et Levenshtein Soundex). En revanche, les mots qui sont exactement les mêmes, par exemple, "radar" ont la valeur la plus élevée pour les métriques de similarité (1) et la valeur la plus basse pour les métriques de distance (0). Les versions Soundex sont exactement les mêmes pour ceux-ci.

Tableau 1 : Aperçu des métriques pour calculer la distance lexicale. Où A et B sont des sacs de lettres des éléments lexicaux, tandis que ⃗A et ⃗B décrivent des séquences de lettres. Nous fournissons l'implémentation, le type (distance ou similarité), si l'ordre des lettres est pris en compte et la plage des valeurs.

p06-01.png

Pour des mots comme "diesel" (anglais) et "disele" (sesotho), qui ont les mêmes lettres, mais dans un ordre différent, nous voyons que pour les métriques non ordonnées, les valeurs sont optimales, mais, comme prévu, les métriques ordonnées montrent une légère variation (4 pour Hamming, 2 pour Levenshtein, 0,83 pour Levenshtein ratio, et 0,89 pour Jaro).

L'algorithme Soundex est efficace dans des mots tels que "afrika" (Sesotho) versus "africa" (anglais). L'orthographe est très similaire (par exemple, Jaccard 0,71, Euclidienne 1,41, Cosinus 0,88, Levenshtein 1, ratio de Levenshtein 0,83, Hamming 1), nous avons des scores optimaux pour les versions Soundex des métriques puisque le « k » et le « c » sont mappés au même symbole. Dans des situations comme celles-ci, l'algorithme Soundex a un impact majeur sur l'identification de mots similaires. Des situations similaires se produisent pour des mots comme "leaforikanere" versus "afrikaner", "disetatemente" versus "statement", "faele" versus "file", et "yunifomo" versus "uniform" (tous des mots sesotho versus anglais).

Compte tenu de ces résultats, il semble que les métriques fonctionnent bien, le Soundex ayant des avantages où l'orthographe est légèrement différente. Cependant, il y a aussi des situations où l'approche peut ne pas fonctionner. Par exemple, selon le dictionnaire Bukantswe, "sekete" ou "dikete" (Sesotho) vient de "circuit" (anglais). Si nous regardons les métriques, nous trouvons des scores faibles pour la similitude (0,08 Jaccard, 0,09 Cosine, 0,15 Levenshtein ratio, et 0,44 Jaro) et des valeurs élevées pour la distance (4,58 Euclidean, 7 Hamming et Levenshtein) avec des scores un peu meilleurs pour les variantes Soundex (0,4 Jaccard, 0,58 Cosine, 0,57 Levenshtein ratio, et 0,72 Jaro, 1,73 Euclidean, 4 Hamming et 2 Levenshtein) avec des valeurs légèrement plus élevées pour "dikete".

En examinant les mots qui présentent une grande similarité (ou une faible distance), notamment en utilisant les métriques Soundex, nous pouvons identifier un certain nombre de raisons expliquant les différences entre les mots. Tout d'abord, il existe des différences orthographiques relativement simples. Par exemple, "histori" (sesotho) versus "history" (anglais), ou "mengo" (sesotho) versus "mango" (anglais). Deuxièmement, il y a des mots avec des changements orthographiques basés sur la phonologie ou la structure des syllabes du Sesotho dans des mots tels que "boroto" (Sesotho) versus "board" (anglais), "keresemese" (Sesotho) versus "christmas" (anglais), ou "potefoliyo" (Sesotho) versus "portfolio" (anglais). Troisièmement, il y a des influences morphologiques dans des cas comme "dibanana" (Sesotho) versus "banana" (anglais), ou "ditonki" (Sesotho) versus "donkey" (anglais). (Notez que certains mots peuvent présenter une combinaison de ces éléments, comme "okesejene" (Sesotho) issu de "oxygene" (anglais) car le Sesotho n'utilise pas la lettre "x" dans son orthographe et le "kese" est ajouté en raison de la structure des syllabes.)

Alors que de nombreux mots "modernes" (comme "visa", "radio", "bikini", "sms") sont empruntés à l'anglais ainsi que des noms de pays (par exemple, "Zambie", "Zimbabwe"), nous voyons aussi des noms qui peuvent avoir été empruntés par l'anglais (par exemple, "Kgalahadi" (sesotho) et "Kalahari" (anglais).

Malheureusement, il y a aussi un certain nombre de mots qui ont une grande similitude (ou une faible distance) même si les mots sesotho ne viennent pas des mots anglais. Par exemple, « ba batle » (sesotho) versus « beautiful » avec (toutes les métriques Soundex) une valeur Jaccard et Cosinus de 1, une valeur Levenshtein de 2, un ratio Levenshtein de 0,75 et Jaro de 0,92. De même, il est peu probable que "nko" (Sesotho) provienne du mot anglais "nose" (anglais), de même pour "amohetse" (Sesotho) versus "accommodated" (anglais).

p07-01.png

Tableau 2 : Matrice de corrélation (r) de toutes les métriques.

Nous observons également un certain nombre de mots qui présentent une grande similarité et une faible distance et qui proviennent très probablement de l'afrikaans, bien que le mot anglais soit également similaire. Des exemples de ceux-ci sont « tanki » (sesotho) versus « thanks » (anglais) et « dankie » (afrikaans), ou « sekere » (sesotho), « shears » (anglais) et « skêr » (afrikaans).

## 5 Discussions

Cet article fournit un moyen automatique d'identifier les mots similaires dans les listes de mots bilingues. L'hypothèse sous-jacente est que de tels mots sont susceptibles de représenter des mots qui sont empruntés d'une langue à l'autre. Différentes métriques ont été proposées qui reposent sur des similitudes orthographiques ou (via Soundex) phonologiques. Ces métriques ont été appliquées et étudiées sur Bukantswe, un dictionnaire sesotho-anglais.

Cette approche a illustré que de nombreux mots empruntés peuvent être identifiés automatiquement. La collection de données contient un certain nombre de paires de mots où les mots sont exactement les mêmes, mais aussi de nombreux mots qui sont similaires dans le sens que les différences orthographiques, phonologiques ou morphologiques peuvent être filtrées.

Cette recherche étend le travail de Kunene (1963) dans le sens où l'approche proposée peut identifier (semi-)automatiquement les mots qui sont empruntés à une autre langue. Alors que Kunene (1963) s'est concentré sur les mots sesotho provenant soit de l'anglais soit de l'afrikaans, nous nous sommes concentrés sur l'anglais uniquement, bien que (comme illustré dans la section 4.2) certains mots empruntés d'origine afrikaans aient également été identifiés. Puisque certains mots afrikaans et anglais sont assez similaires (en raison du fait que l'afrikaans et l'anglais sont membres du groupe des langues germaniques), il n'est pas toujours clair quelle est la langue d'origine.

Le travail de Kunene (1963) montre également qu'une analyse humaine et manuelle des résultats est encore nécessaire. Même si les techniques proposées identifient des mots similaires, elles n'indiquent pas explicitement les emprunts. En outre, même dans le cas des emprunts, il n'indique pas la direction de l'emprunt. Alors que pour le cas Sesotho-anglais (en particulier pour les mots «modernes»), c'est souvent clair, lors de l'application de ces techniques à d'autres paires de langues (par exemple, isiZulu-isiXhosa), l'image peut être beaucoup plus difficile.

Les résultats ont également indiqué qu'il existe certaines différences structurelles, car le sesotho possède des structures morphologiques plus complexes lorsqu'on les compare aux mots anglais. Par exemple, l'information de classe nominale du sesotho est encodée sous forme de préfixes sur les noms (Moloi et Thetso, 2014), ce qui n'a pas d'équivalent clair en anglais. Ces différences structurelles peuvent potentiellement être gérées de manière cohérente. Les métriques actuelles ne prennent pas cela explicitement en compte. Une telle approche rendrait cependant la méthode dépendante de la langue.

## 6 Conclusion

Dans cet article, nous avons décrit une approche computationnelle pour identifier les éléments lexicaux qui sont similaires dans deux langues. Nous avons appliqué cela à des items lexicaux provenant d'un dictionnaire bilingue sesotho-anglais en partant de l'hypothèse que de tels mots similaires sont très probablement des mots qui ont été incorporés en sesotho à partir de l'anglais.

Nous avons implémenté sept métriques de distance avec différentes propriétés (comme la prise en compte ou non de l'ordre des lettres dans le mot) et nous avons appliqué les mêmes métriques à une représentation Soundex des items lexicaux. La représentation Soundex est une représentation phonologique approximative, contrastant avec les entrées du dictionnaire orthographique. Les mesures ont montré des corrélations variées, ce qui indique qu'elles décrivent des distances alternatives.

Malheureusement, nous n'avons pas trouvé de collection de données fournissant des informations sur les mots effectivement incorporés de l'anglais au sesotho, de sorte qu'une analyse structurelle et computationnelle des différentes métriques n'a pas été possible. Cependant, les métriques ont aidé à identifier les mots qui sont assez similaires, ce qui peut potentiellement gagner beaucoup de temps lors de la recherche de mots empruntés. Des recherches supplémentaires (linguistiques, historiques) doivent être menées pour identifier correctement les mots incorporés au sesotho depuis l'anglais.

L'approche computationnelle décrite dans cet article montre des résultats prometteurs, mais une évaluation plus contrôlée est nécessaire. Ceci, cependant, exige des données annotées (par exemple, contenant des paires de mots en plus d'une étiquette qui indique si les éléments lexicaux sont liés).

Les métriques actuellement étudiées ne prennent en compte aucune information morphologique. Les éléments lexicaux du sesotho présentent une structure morphologique différente, par exemple, incluant des morphèmes qui décrivent la classe nominale. La structure morphologique de l'anglais et du sesotho est différente, ce qui conduit à des différences (presque) régulières qui pourraient être mises en œuvre dans le cadre des mesures de distance.

## Limites

La recherche présentée dans cet article comporte un certain nombre de limites. Premièrement, la collecte de données utilisée (le dictionnaire bilingue sesotho-anglais de Bukantswe) contient non seulement des mots, mais aussi des expressions multi-mots. Même si ces éléments sont intéressants à étudier, les comparer en tant qu'éléments lexicaux est difficile car certains mots peuvent être des mots d'emprunt, mais l'expression entière ne doit pas nécessairement l'être.

Deuxièmement, Bukantswe n'a pas de marquage complet des emprunts à l'anglais. Même si certains éléments lexicaux ont une étiquette l'indiquant, il y a beaucoup d'éléments lexicaux qui sont des mots empruntés de l'anglais sans l'étiquette. Une information complète permet une évaluation plus robuste de la méthodologie utilisée.

Troisièmement, nous supposons que si les éléments lexicaux sont suffisamment similaires (selon une métrique particulière), il existe une relation entre les mots. Comme les items lexicaux sont orthographiquement similaires (ou potentiellement similaires sur le plan phonologique lorsque l'on utilise Soundex), cela ne signifie pas nécessairement que ces mots sont des emprunts. Même s'ils le sont, la direction de la relation n'est pas identifiée. Bien que dans ce cas il soit plus probable que les mots soient empruntés à l'anglais et incorporés en sesotho, il peut y avoir des mots empruntés au sesotho et incorporés dans l'anglais sud-africain.

## Notes

1 Voir https://www.ethnologue.com/methodology/.

2 Cette ressource peut être téléchargée à partir du dépôt de SADiLaR : https://hdl.handle.net/20.500.12185/419.

3 Les mesures de similarité ont des valeurs élevées lorsque les mots sont similaires et des valeurs faibles lorsque les mots sont dissemblables, tandis que les mesures de distance ont des valeurs faibles lorsque les mots sont similaires et vice versa.

4 Voir https://pypi.org/project/python-Levenshtein/.

5 Voir https://pypi.org/project/soundex/.

## Références

Jeremy Bergerson. 2011. Apperception and linguistic contact between German and Afrikaans. Ph.D. thesis, University of California, Berkeley.

Lyle Campbell. 2013. Historical linguistics, 3rd edition. Edinburgh University Press.

Fred J Damerau. 1964. A technique for computer detection and correction of spelling errors. Communications of the ACM, 7(3):171-176.

Isidore Dyen. 1964. Lexicostatistics in comparative linguistics. Lingua, 13:230-239.

Hassan El Garras. 2025. English, the global language: Its strength, status, and future. International Journal of Linguistics, Literature and Translation, 8:122-130.

Ndlovu Eventhough. 2012. Mother tongue education in the official minority languages in zimbabwe. South African Journal of African Languages, 31:229-242.

Maria Isabel Maldonado García and Ana Maria Borges de Souza. 2014. Lexical similarity level between english and portuguese. Elia, 0(14):145.

Charlotte Gooskens and Vincent Van Heuven. 2022. Mutual intelligibility, pages 51-95. Cambridge University Press.

Fritz Günther, Eva Smolka, and Marco Marelli. 2019. 'understanding' differs between english and german: Capturing systematic language differences of complex words. Cortex, 116:168-175.

Richard W Hamming. 1950. Error detecting and error correcting codes. The Bell system technical journal, 29(2):147-160.

Khaled M Hammouda and Mohamed S Kamel. 2002. Phrase-based document similarity based on an index graph model. In 2002 IEEE International Conference on Data Mining, 2002. Proceedings, pages 203-210. IEEE.

Wilbert Heeringa and John Nerbonne. 2001. Dialect areas and dialect continua. Language variation and change, 13(3):375-400.

Hans Henrich Hock. 1991. Principles of historical linguistics, 2nd edition. Mouton de Gruyter.

Grégoire Jadi, Vincent Claveau, Béatrice Daille, and Laura Monceaux-Cachard. 2016. Evaluating lexical similarity to build sentiment similarity. In Language and Resource Conference, LREC.

Matthew A Jaro. 1989. Advances in record-linkage methodology as applied to matching the 1985 census of tampa, florida. Journal of the American Statistical association, 84(406):414-420.

Nkonko Kamwangamalu and Themba Moyo. 2003. Some characteristic features of englishes in lesotho, malawi and swaziland. Per Linguam: a Journal of Language Learning= Per Linguam: Tydskrif vir Taalaanleer, 19(1_2):39-54.

Donald E. Knuth. 1998. The Art of Computer Programming-Sorting and Searching, 2nd edition, volume 3. Addison-Wesley Publishing Company, Reading, MA, USA.

Peter Kolb. 2009. Experiments on the difference between semantic similarity and relatedness. In Proceedings of the 17th Nordic conference of computational linguistics (NODALIDA 2009), pages 81-88.

Nancy Kula and Lutz Marten. 2008. Central, East and Southern African Languages, chapter 4. University of California Press.

DP Kunene. 1963. Southern Sotho words of English and Afrikaans origin. Word, 19(3):347-375.

Yuhua Li, Zuhair A Bandar, and David McLean. 2003. An approach for measuring semantic similarity between words using multiple information sources. IEEE Transactions on knowledge and data engineering, 15(4):871-882.

Yanga L. P. Majola and Papi Lemeko. 2024. The influence of afrikaans on naming among the basotho of south africa. Southern African Linguistics and Applied Language Studies, 42(3):357-365.

Dattatreya Majumdar. 2025. Text analysis and distant reading using r. Https://ladal.edu.au/tutorials/lexsim/lexsim.html.

Christopher D. Manning, Prabhakar Raghavan, and Hinrich Schütze. 2008. Introduction to Infomation Retrieval. Cambridge University Press, New York.

Yaron Matras. 2020. Language contact. Cambridge University Press.

Kaushal Kumar Maurya, Rahul Kejriwal, Maunendra Sankar Desarkar, and Anoop Kunchukuttan. 2023. Charspan: Utilizing lexical similarity to enable zero-shot machine translation for extremely low-resource languages. arXiv preprint arXiv:2305.05214.

Aaron Mnguni. 2021. Dreams and realities for south africa: Use of official languages act, 2012. Studies in Media and Communication, 9:1.

Francina L Moloi and Madira L Thetso. 2014. The morphology of the sesotho form/bo-: An exploratory study. Journal of Linguistics and Language in Education, 8(1):65-79.

BF Momin, PJ Kulkarni, and Amol Chaudhari. 2006. Web document clustering using document index graph. In 2006 International Conference on Advanced Computing and Communications, pages 32-37. IEEE.

John Nerbonne and William Kretzschmar. 2003. Introducing computational techniques in dialectometry. Computers and the Humanities, 37(3):245-255.

John Nerbonne and William A Kretzschmar Jr. 2013. Dialectometry++. Literary and Linguistic Computing, 28(1):2-12.

J. A. K. Olivier. 2016. Bukantswe Sesotho-English bilingual dictionary. SADiLaR Language Resource Repository, License: Creative Commons Attribution 3.0 South Africa (CC BY 3.0 ZA): https://creativecommons.org/licenses/by/3.0/za/.

Claudia Maria Riehl. 2025. Germanic Languages in Contact in Africa, Asia, and Oceania. Oxford University Press.

Penny Silva. 1997. South African English: oppressor or liberator. The major varieties of English, 97:1-8.

Rakgogo J Tebogo and Itani P Mandende. 2023. Lexical similarities between Khelobedu dialect and Tshivenda and sepedi languages. Literator-Journal of Literary Criticism, Comparative Linguistics and Literary Studies, 44(1):1910.

Peter D. Turney and Patrick Pantel. 2010. From frequency to meaning: Vector space models of semantics. Journal of artificial intelligence research, 37:141-188.

Robert A. Wagner and Michael J. Fischer. 1974. The string-to-string correction problem. Journal of the Association for Computing Machinery, 21(1):168-173.

Martijn Wieling and John Nerbonne. 2015. Advances in dialectometry. Annu. Rev. Linguist., 1(1):243-264.

William E Winkler. 1990. String comparator metrics and enhanced decision rules in the fellegi-sunter model of record linkage. In Proceedings of the Section on Survey Research Methods. American Statistical Association, pages 354--359.

Peleira Nicholas Zulu. 2013. Classification of south african languages using text and acoustic based methods: A case of six selected languages. In Proceedings of the 2013 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 280-287.
