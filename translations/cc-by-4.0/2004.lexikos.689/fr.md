> Machine translation (fr) of "Semi-Automatic Retrieval of Definitional Information: A Northern Sotho Case Study" by Elsabé Taljard, https://lexikos.journals.ac.za/pub/article/view/689, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Récupération semi-automatique d'informations définitionnelles : une étude de cas en sotho du Nord

Elsabé Taljard

**Affiliations**  
Elsabé Taljard, Department of African Languages, University of Pretoria,  
Pretoria, Republic of South Africa ()

## Résumé

La terminologie basée sur Corpus gagne actuellement du terrain sur le front international. Il est donc important que les terminologues travaillant sur les langues bantoues sud-africaines ne se contentent pas de prendre note de cette évolution, mais qu'ils suivent également cette tendance, même s'ils n'ont pas le même niveau d'accès à des logiciels hautement sophistiqués. L'objectif de cet article est donc de déterminer s'il est possible de récupérer des informations définitionnelles sur des concepts clés à partir de texte courant non balisé en utilisant des logiciels abordables et facilement accessibles tels que WordSmith Tools. Afin de répondre à cette question, une étude de cas est réalisée en sotho du Nord, en utilisant du matériel textuel sur la linguistique comme base pour un corpus de domaine spécialisé. Les modèles syntaxiques et lexicaux servant de marqueurs textuels de l'information définitionnelle sont identifiés et le taux de réussite de la récupération computationnelle de l'information définitionnelle est analysé et évalué. On accorde également une attention particulière à la récupération d'informations conceptuelles spécifiques, qui s'est avérée être un heureux sous-produit de la récupération semi-automatique d'informations définitionnelles. Enfin, il est illustré comment les informations définitionnelles récupérées peuvent être utilisées dans la rédaction d'une définition terminologique formelle.

## Mots-clés

TERMINOLOGIE, LANGUES BANTOUES SUD-AFRICAINES, INFORMATION DÉFINITIONNELLE, RECHERCHE D'INFORMATION SEMI-AUTOMATIQUE, DÉFINITIONS TERMINOLOGIQUES, RELATIONS CONCEPTUELLES, MOTIFS LEXICAUX, MOTIFS SYNTAXIQUES, MARQUEURS TEXTUELS, MOT-CLÉ DANS SON CONTEXTE (KWIC), WordSmith Tools

Opsomming: Semi-outomatiese herwinning van definisie-inligting: 'n NoordSothogevallestudie. Korpus-gebaseerde terminologie is tans besig om veld te wen op die internasionale front. Dit is daarom belangrik dat terminoloë wat binne die Suid-Afrikaanse Bantoetale werk, nie net sal kennis neem van hierdie ontwikkeling nie, maar dat hulle ook hierdie neiging sal volg, selfs al het hulle nie dieselfde mate van toegang tot gesofistikeerde rekenaarprogrammatuur nie. Die doel van hierdie artikel is daarom om vas te stel of dit moontlik is om definisie-inligting oor sleutelkonsepte uit ongemerkte, lopende teks te herwin deur bekostigbare en toeganklike sagteware soos WordSmith Tools te gebruik. Ten einde hierdie vraag te beantwoord, is 'n gevallestudie in Noord-Sotho gedoen, met gebruikmaking van teksmateriaal oor die linguistiek as basis vir 'n gespesialiseerde korpus. Sintaktiese en leksikale patrone wat as tekstuele merkers van definisie-inligting dien, word geïdentifiseer en die suksesratio van rekenaarmatige herwinning van definisie-inligting word ontleed en beoordeel. Aandag word ook gegee aan die herwinning van spesifiek konseptuele inligting, wat 'n onverwagse byproduk van die semi-outomatiese herwinning van definisie-inligting is. Ten slotte word geïllustreer hoe definisie-inligting aangewend kan word by die skryf van 'n formele terminologiese definisie.

Mots-clés : TERMINOLOGIE, LANGUES BANTOUES D'AFRIQUE DU SUD, INFORMATIONS DÉFINITIONNELLES, RECHERCHE D'INFORMATION SEMI-AUTOMATIQUE, DÉFINITIONS TERMINOLOGIQUES, RELATIONS CONCEPTUELLES, MOTIFS LEXICAUX, MOTIFS SYNTAXIQUES, MARQUEURS TEXTUELS,

## Mots-clés

IN-CONTEXT (KWIC), WORDSMITH TOOLS

## 1. Corpus électroniques et terminologie — aperçu de la situation actuelle aux niveaux international et national

L'utilisation de corpus électroniques ou lisibles par machine en lexicographie générale est une pratique bien établie, non seulement sur la scène internationale, mais aussi dans le cadre sud-africain, où les neuf Unités nationales de lexicographie pour les langues bantoues sud-africaines 1 utilisent toutes, à divers degrés, une approche basée sur le corpus pour la compilation de leurs divers dictionnaires. Selon Ahmad et Rogers (2001: 728), cependant, l'utilisation de corpus à des fins terminologiques ou de LSP a été acceptée beaucoup plus lentement, l'utilisation de corpus étant largement restreinte à la lexicographie générale, une raison étant l'orientation plus prescriptive de la terminologie, et l'autre son orientation onomasiologique, c'est-à-dire l'approche basée sur le concept. En se référant à la scène internationale, Pearson (1998: 1) identifie trois raisons possibles à la réticence apparente des terminologues et des terminographes à reconnaître le rôle vital que les corpus électroniques peuvent et devraient jouer dans le travail terminologique.

Dans un premier temps, elle souligne que dans le passé, il était en effet difficile de se procurer les corpus spécialisés nécessaires à des fins terminologiques. Cependant, la disponibilité croissante de textes, en particulier électroniques, a maintenant permis aux terminologues de construire leurs propres corpus spécialisés avec relativement peu d'effort. L'indisponibilité de textes appropriés pouvant être utilisés dans la compilation de corpus électroniques est en effet également pertinente pour le contexte sud-africain, et plus particulièrement pour les langues bantoues d'Afrique du Sud. En raison de la situation politique et éducative des deux dernières décennies, très peu de choses ont été produites dans les langues bantoues sud-africaines en matière de textes de domaines spécialisés. Le matériel est rédigé principalement en anglais et/ou en afrikaans, ce qui prive les terminologues de la possibilité de fonder leur travail terminologique sur des textes authentiques de domaines spécialisés. Heureusement, au cours des dernières années, de plus en plus de matériel technique écrit dans les langues bantoues sud-africaines a été mis à disposition, principalement sur Internet, souvent sous forme de traductions de textes sources majoritairement anglais. En outre, bien que le système d'«éducation bantoue» tel qu'il était mis en œuvre par le régime précédent n'ait certainement pas de qualités rédemptrices, l'un des sous-produits de ce système était en effet la publication de manuels scolaires sur des domaines particuliers dans au moins certaines des langues bantoues. Étant donné que la langue d'enseignement dans les anciennes écoles noires est principalement l'anglais, ces manuels ne sont plus utilisés, mais peuvent être obtenus avec un peu d'effort dans les entrepôts des écoles et les archives des bibliothèques. Malgré leur bagage politique, ces manuels peuvent être d'une grande valeur pour la construction de corpus de domaines spécialisés. Les terminologues sud-africains, en particulier ceux travaillant dans les langues bantoues, devraient donc être encouragés à utiliser ce matériel pour compiler leurs propres corpus spécialisés.

Une deuxième raison pour laquelle les corpus n'ont pas été utilisés pour la lexicographie spécialisée et / ou la terminologie est la perception que les termes sont indépendants du contexte - une notion qui domine le travail terminologique depuis un certain temps. Cette question est soulevée à la fois par Pearson (1998 : 1) et Sager (2001 : 761), qui soulignent qu'il n'est que récemment que l'accent a été mis sur l'étude des termes dans leur contexte communicatif, c'est-à-dire linguistique. Dans l'approche « traditionnelle », les termes sont considérés comme des éléments distincts, « faisant partie d'un langage semi-artificiel, délibérément dépourvu de toute fonction d'autres éléments lexicaux » (Sager 2001: 761). Dans l'approche moderne, basée sur les corpus, les termes sont considérés comme des éléments lexicaux auxquels on accorde un statut de terme en fonction du contexte communicatif dans lequel ils apparaissent. Les textes réels sont donc désormais considérés comme des sources primaires de données terminologiques, fournissant des informations sur la signification, l'utilisation et la pertinence d'un terme, tel que conditionné par l'environnement textuel dans lequel il apparaît. De plus, comme l’indique Shreve (2001: 773), lorsque des termes coexistent dans un texte, ils établissent des relations conceptuelles. Ainsi, en analysant le texte, des informations importantes sur la structure conceptuelle plus large d'un domaine de connaissances spécifique peuvent être récupérées. En Afrique du Sud, il semble y avoir encore une certaine réticence de la part des terminologues à se fier au texte authentique pour les données terminologiques. Actuellement, les travaux terminologiques réalisés par les terminologues travaillant dans les langues bantoues relèvent principalement de la traduction, consistant à trouver des équivalents de traduction pour les termes anglais/afrikaans, basés principalement sur l'intuition de la langue maternelle et la consultation avec des spécialistes du domaine. Même ainsi, cela ne devrait pas exclure la possibilité d'utiliser des corpus — comme le soulignent Bowker et Pearson (2002 : 14, 20), les corpus sont des compléments utiles à tous les autres types de ressources et ne doivent pas être considérés comme des remplaçants de ceux-ci. L'utilisation de corpus particulièrement comparables et parallèles dans cet environnement terminologique particulier pourrait grandement contribuer à la qualité de l'effort terminologique.

Dans le troisième cas, il est généralement admis que l'apport d'experts de domaines spécialisés est indispensable pour l'identification et la définition des termes. La prémisse de base ici est la «conviction que les termes sont différents des mots et ne peuvent être définis que par des spécialistes dûment qualifiés» (Pearson 1998: 1). Les terminologues 'traditionnels' s'appuient donc dans une large mesure sur les experts de la matière pour l'identification et la définition des termes. Là encore, le fait d'avoir accès aux corpus électroniques n'implique pas de ne pas tenir compte de la contribution des experts - les informations glanées dans les corpus peuvent être utilisées pour compléter, soutenir et valider le jugement des experts, qui représente souvent en pratique l'opinion d'une personne. Dans le contexte sud-africain, la consultation d'experts reste la méthodologie privilégiée pour le travail terminologique. Malheureusement, il semble y avoir un manque d'engagement de la part des experts de domaines spécialisés qui sont locuteurs natifs des langues bantoues d'Afrique du Sud pour développer la terminologie dans ces langues, l'hypothèse de base étant que l'anglais est la langue des domaines spécialisés. En outre, la consultation continue des spécialistes du domaine tout au long du processus terminologique est un exercice qui demande beaucoup de temps et de main-d'œuvre, ce qui rend la réticence apparente des spécialistes du domaine à coopérer compréhensible, bien que non défendable.

Si les terminologues sud-africains, surtout ceux qui se spécialisent dans les langues bantoues, souhaitent se tenir au courant des développements terminologiques sur la scène internationale, la terminologie basée sur corpus n'est plus une option, mais un impératif. Comme il a été souligné plus haut, la disponibilité croissante de textes thématiques écrits dans ces langues — dont beaucoup en format électronique — permet désormais aux terminologues de construire leurs propres corpus à des fins spéciales. De plus, l'accès à des logiciels conviviaux et abordables tels que WordSmith Tools ouvre la porte aux terminologues pour interroger et analyser ces corpus automatiquement ou au moins de manière semi-automatique 2. Il a déjà été illustré par Taljard et De Schryver (2002) qu'il est effectivement possible d'extraire des termes de manière semi-automatique à partir de corpus basés sur des textes de domaines spécialisés, réduisant ainsi (mais bien sûr sans l'éliminer) la dépendance du terminologue à la coopération du spécialiste du domaine.

## 2. Justification

Dans cette étude, la faisabilité de la récupération semi-automatique d'informations définitionnelles à partir de corpus de domaine spécialisé est examinée. Aux fins de cette étude, le terme « information définitionnelle » est utilisé pour désigner toute information contenue dans un corpus électronique spécialisé concernant la signification et l'utilisation d'un terme, ainsi que les relations conceptuelles qu'il entretient avec d'autres termes. À cet égard, deux problèmes seront abordés. Dans le premier cas, Pearson (1998: 5) déclare que les auteurs qui écrivent dans certains contextes de communication spécifiés sont susceptibles de fournir des explications sur au moins certains des termes qu'ils utilisent. Cette hypothèse est testée en ce qui concerne le Sotho du Nord, en utilisant un corpus à usage spécial composé d'un ensemble de textes sur la linguistique comme données authentiques. Deuxièmement, la possibilité de récupérer des informations définitionnelles de manière semi-automatique à partir du corpus est étudiée. En guise de conclusion, un exemple sera donné sur la façon dont l'information de définition extraite du corpus peut être utilisée pour la rédaction d'une définition terminologique. Cependant, avant que ces problèmes ne soient abordés, les options méthodologiques actuelles ouvertes aux terminologues des langues bantoues sud-africaines en ce qui concerne la génération d'informations définitionnelles sont examinées.

## 3. Génération d'informations définitionnelles : le scénario sud-africain actuel

Il a déjà été souligné qu'il est effectivement possible pour les terminologues sud-africains de compiler leurs propres corpus de domaine spécialisé, et, en suivant la méthodologie suggérée par Taljard et De Schryver (2002), d'extraire de manière semi-automatique des termes de textes électroniques. Si le terminologue souhaite maintenant ajouter des définitions aux termes extraits, il/elle se retrouve actuellement avec deux options : (a) de formuler des définitions avec l'aide d'un expert en la matière, ou (b) de fournir des équivalents de traduction pour les termes en anglais / afrikaans, puis de rechercher des définitions dans un dictionnaire LSP ou des listes de termes existants, et comme dernière étape, traduire les définitions de l'anglais / afrikaans dans la langue bantoue appropriée. Ces deux options présentent des écueils inhérents qui impactent souvent négativement la qualité de l'activité terminologique, et méritent donc une discussion.

Un certain nombre de problèmes potentiels concernant le processus de consultation avec les experts ont déjà été abordés: il prend du temps, nécessite beaucoup de main-d'œuvre et les résultats ne représentent souvent que l'opinion d'une seule personne. L'idéal est bien sûr que plusieurs experts soient impliqués, mais dans la pratique, ce n'est pas toujours un objectif réaliste. De plus, les terminologues ont besoin d'une compétence très spécifique pour obtenir les informations correctes et appropriées auprès des spécialistes du domaine. Comme le soulignent Bowker et Pearson (2002 : 17), les terminologues doivent veiller à ne pas poser de questions tendancieuses, ce qui entraînerait l'obtention d'informations déformées. De plus, n'étant pas un expert du domaine, le terminologue n'est souvent pas équipé pour distinguer les informations pertinentes des informations non pertinentes, ou pour juger si les informations proposées ne sont qu'une opinion personnelle exprimée par l'expert. Il est donc clair que les terminologues devraient recevoir au moins une certaine formation pour mener des entretiens avec des spécialistes du domaine. Étant donné que la formation en terminologie en est à ses débuts en Afrique du Sud, on ne peut pas prendre pour acquis que les terminologues reçoivent effectivement ce type de formation.

La deuxième option n'est pas non plus sans ses inconvénients. Selon Bowker et Pearson (2002: 15), l'un des problèmes inhérents aux dictionnaires LSP est leur caractère incomplet. Les dictionnaires imprimés ont tendance à devenir obsolètes assez rapidement, en particulier dans les domaines de la science et de la technologie, qui se caractérisent par un développement rapide. La consultation d'un dictionnaire LSP ne garantit donc pas la récupération de l'état actuel des connaissances dans un domaine particulier. En outre, les dictionnaires LSP ne fournissent souvent pas d’information contextuelle ou d’utilisation adéquate – un autre point soulevé par Bowker et Pearson (2002: 16). Même si le terminologue parvient à trouver des définitions dans les dictionnaires LSP existants, il y a toujours un risque d’incompatibilité entre le groupe cible desservi par le dictionnaire et le groupe cible que le terminologue a en tête. Une définition provenant d'un dictionnaire LSP avec des étudiants en chimie de troisième cycle et des experts en chimie comme utilisateurs cibles ne sera par exemple pas appropriée si le public cible pour lequel le terminologue compile une source de référence terminologique est les apprenants du secondaire supérieur. Une traduction mécaniste des définitions terminologiques ne servirait à rien dans ce cas. La traduction des définitions est un autre domaine semé d'embûches. La traduction technique nécessite un niveau élevé de compétences en traduction. C'est un fait bien connu qu'il y a une pénurie de traducteurs bien formés et qualifiés pour les langues bantoues d'Afrique du Sud, une pénurie qui est encore plus grave quand il s'agit de traducteurs spécialisés dans la traduction technique. L'utilisation d'un traducteur qui n'a pas la formation nécessaire en traduction technique se traduira sans aucun doute par des définitions terminologiques de mauvaise qualité.

Utiliser un corpus de domaine spécialisé électronique comme source d'informations définitionnelles n'est pas la solution à tous les problèmes identifiés ci-dessus, mais cela présente des avantages distincts. En premier lieu, étant en format électronique, les corpora peuvent être mis à jour beaucoup plus facilement que, par exemple, un dictionnaire LSP papier. En interrogeant un corpus qui est régulièrement mis à jour, le terminologue est plus susceptible de trouver les informations les plus récentes sur un terme particulier. Deuxièmement, le corpus fournit au terminologue une mine d’informations textuelles et d’usage. Si le terminologue souhaite inclure des exemples d'utilisation dans la définition d'un terme, des exemples authentiques peuvent être tirés directement du corpus. Troisièmement, le terminologue peut obtenir un degré plus élevé de compatibilité entre l’utilisateur cible du matériel textuel incorporé dans le corpus électronique et le lecteur cible du produit terminologique final. Cela peut être fait en s'assurant que les textes sélectionnés pour être inclus dans le corpus de domaine spécialisé ont le même utilisateur cible que le produit terminologique final. Enfin, puisque le matériel textuel utilisé pour la compilation du corpus est déjà dans la langue cible, l'intervention d'un traducteur technique n'est plus nécessaire. De plus, moins de temps doit être consacré à la consultation avec des experts de domaine spécialisé, puisqu'ils ne sont requis que pour vérifier, compléter ou rejeter les informations tirées du corpus.

## 4. Récupération semi-automatique d'informations définitionnelles — une étude de cas

## 4.1 Compilation d'un corpus spécialisé électronique

Aux fins de cette enquête, un corpus de domaine spécialisé a été compilé, à partir d'un certain nombre de textes sur la linguistique du sotho du nord, qui ont été aimablement fournis au format électronique par le professeur L.J. Louwrens du Département des langues africaines de l'Université d'Afrique du Sud (UNISA). Ces textes ont été convertis en format texte seul afin de les rendre compatibles avec le logiciel WordSmith Tools (WST), qui devait être utilisé comme outil d'interrogation de corpus. Après un simple décompte effectué à l'aide de la fonction WordList de WST, il a été révélé que ce corpus de domaine spécialisé contient 74 251 tokens (occurrences) et 4 744 types (mots uniques). Il faut garder à l’esprit que ce corpus particulier n’est ni marqué ni étiqueté, comme tous les corpus actuellement disponibles pour le sotho du nord. Même ainsi, l'utilisation de corpus bruts, c'est-à-dire de textes courants, présente certains avantages, comme l'a indiqué Sager (2001: 764,765). En premier lieu, il souligne que « la terminologie extraite du texte courant ou du discours offre une plus grande garantie d’exhaustivité et de cohérence thématique ». Le comportement linguistique des termes peut être déduit de contextes convenablement sélectionnés. Deuxièmement, la terminologie est dynamique, dans la mesure où de nouveaux termes sont continuellement créés et ajoutés au corpus de connaissances d'un domaine particulier, remplaçant parfois même les termes existants. Les termes deviennent également obsolètes. Le texte courant donne donc une bonne indication de l'existence réelle et de l'actualité des termes. Troisièmement, le texte courant peut aider le terminologue à vérifier la correction de la terminologie précédemment saisie et à mettre à jour la base de données terminologiques si nécessaire. Cependant, même si l’utilisation du texte courant est un exercice fructueux, l’idéal devrait toujours être de travailler à la mise en place d’un outil plus sophistiqué sous la forme d’un corpus marqué et étiqueté.

## 4.2 Identification de 50 termes de test à mot unique

Dans une étape suivante, l'outil KeyWord a été utilisé pour identifier les 50 termes de mots uniques bruts, c'est-à-dire non lemmatisés, qui ont la fréquence la plus élevée dans le corpus. Cela se fait en comparant la fréquence de chaque élément dans la WordList du corpus à usage spécifique avec sa fréquence dans un deuxième corpus de référence, beaucoup plus grand. En tant que corpus de référence, le Pretoria Sepedi Corpus (PSC) de l'Université de Pretoria a été utilisé. Le PSC est un corpus organique et la version utilisée pour cette étude contient environ 5,9 millions de mots. Tous les éléments qui affichent une grande disparité de fréquence sont identifiés comme des mots clés, car la disparité impliquerait que cet élément spécifique se produit avec une fréquence inhabituelle dans le corpus plus petit. Tout ce processus d'identification des mots-clés se fait automatiquement; la seule intervention humaine requise étant de lire la liste de mots-clés suggérés et de décider du statut du terme. Les 50 termes de test identifiés de cette manière sont listés dans (1).

(1) 50 termes de test non lemmatisés, extraits de manière semi-automatique du corpus du domaine spécialisé

p07-01.png

p08-01.png

## 4.3 Récupération semi-automatique d'informations définitionnelles — une étude de cas

## 4.3.1 Isolation des lignes de concordance pour les 50 termes de test

Comme il a été dit précédemment, le premier objectif de cette enquête est d'établir si des informations définitionnelles sont effectivement fournies dans le texte. A cet effet, l'outil Concord de WST est utilisé. Lorsque le terme sélectionné est entré en tant que nœud de recherche, une liste de lignes de concordance ou de lignes KWIC (mots-clés dans le contexte) dans lesquelles ce terme spécifique apparaît est automatiquement affichée, plaçant ainsi le terme dans son contexte textuel. Comparez l'exemple de (2) où le terme lediri 'verbe' a été utilisé comme nœud de recherche.

(2) Lignes de concordance (lignes KWIC) pour le terme lediri 'verbe'

p08-02.png

Le nombre de lignes de concordance varie d'un terme à l'autre, en fonction du nombre de fois que le terme spécifique apparaît dans le texte. En étudiant les lignes KWIC émises pour chaque terme, on peut ensuite déterminer si des informations de définition sont fournies dans le texte pour ce terme spécifique. Pour ces 50 termes de test, le nombre total de lignes KWIC qui ont dû être examinées est de 4 246. Des informations définitionnelles ont été trouvées dans 292 de ces lignes KWIC, couvrant 45 des 50 termes sélectionnés. Ces résultats appuient donc l'hypothèse de Pearson selon laquelle l'information définitionnelle est fournie par les rédacteurs de textes techniques. Les auteurs de ces textes techniques spécifiques fournissent en effet, de manière intentionnelle ou non, des informations définitionnelles sur les termes qu'ils utilisent.

En ce qui concerne les termes pour lesquels aucune information n'a été trouvée, quelques remarques peuvent être faites. Le premier terme pour lequel aucune information n'a été trouvée est baboledišani. Bien que ce terme ait une signification spécialisée de 'interlocuteurs' dans le contexte linguistique, sa signification est dans une large mesure évidente, possiblement à cause de sa structure morphologique. Il s'agit d'un nom déverbal, dérivé de la racine verbale bolel- 'parler', affixé avec un suffixe causatif -iš- et un réciproque -an-. Le préfixe ba-indique bien sûr que les référents de ce terme sont des êtres humains. En raison de sa composition morphologique, il est donc assez facile de déduire le sens de ce terme, ce qui explique pourquoi l'auteur de ce texte particulier n'a pas jugé nécessaire de fournir des informations de définition sur le terme. Les deux termes suivants sur lesquels aucune information n'a été trouvée sont modiro 'fonction' et lereo 'terme'. Ces items lexicaux appartiennent à une catégorie connue sous le nom de vocabulaire non spécifique à un sujet spécialisé ou termes subtechniques. Pearson (1998: 19) décrit les mots subtechniques comme des mots de langue générale qui ont pris des significations spécialisées dans plus d'un domaine, et en raison de leur fréquence d'utilisation concomitante élevée, pourraient être considérés comme connus. En ce qui concerne le terme mabopi « morphèmes » pour lequel aucune information n'a pu être trouvée, on pourrait faire valoir qu'il s'agit d'un concept si fondamental dans le domaine de la linguistique, qu'il n'est pas surprenant qu'aucune information définitionnelle n'ait été fournie, surtout lorsqu'on garde à l'esprit que les textes utilisés dans cette étude particulière ciblent les étudiants universitaires de niveau supérieur. Le dernier terme pour lequel aucune information définitionnelle n'a pu être récupérée est tswalane 'être lié à'. Ce fut le seul verbe qui a été trouvé parmi les 50 termes de test. Dans l'étude réalisée par Taljard et De Schryver (2002), un total de 350 termes ont été extraits des mêmes textes sur lesquels repose l'étude actuelle. Parmi ceux-ci, seulement 14, soit 4% étaient des verbes, dont tswalane était l'un. Une recherche de concordance sur les 13 autres verbes a révélé que des informations définitionnelles ne sont fournies pour aucun de ces termes. Il semble donc que la récupération d'informations définitionnelles sur des termes verbaux pose un problème.

## 4.3.2 Identification des marqueurs textuels d'information définitionnelle

Étudier les lignes KWIC à la recherche d'informations définitionnelles représente évidemment une amélioration par rapport à la méthode plus traditionnelle consistant à lire physiquement tout le matériel textuel à la recherche d'informations définitionnelles. Ahmad et Rogers (2001: 740) soulignent que la lecture d'un texte pour extraire tout type de données terminologiques est intensive en main-d'œuvre et potentiellement répétitive, en raison de la nécessité de récupérer différents types de données terminologiques. Ils indiquent en outre que le traitement informatique de quantités relativement importantes de texte peut permettre l'émergence de modèles qui sont peu susceptibles d'être détectés par balayage manuel. La référence à l'existence possible de modèles suggère immédiatement la possibilité d'une reconnaissance semi-automatique de l'information de définition. Pearson (1998 : 103) indique que l'information de définition peut être signalée par des dispositifs syntaxiques ou lexicaux. Il s'ensuit donc que si les stratégies ou schémas utilisés pour signaler les informations définitionnelles dans les textes peuvent être identifiés, cela permettrait au terminologue de récupérer de manière semi-automatique au moins certaines informations définitionnelles à partir de ces textes. Il convient de garder à l’esprit que le corpus utilisé aux fins de cette étude de cas est un corpus non balisé. L’objectif initial était simplement d’identifier les marqueurs lexicaux de l’information définitionnelle, de la même manière que Pearson (1998: 136 et suiv.) identifie les remplisseurs pour les emplacements X, Y et =, dans ce qu’elle appelle une définition terminologique formelle. Elle identifie deux formules variantes qui caractérisent une définition formelle :

(3) Formule 1: X = Y + caractéristique distinctive, où X est subordonné à Y Exemple: un adverbe (X) est (=) un mot linguistique (Y) qui qualifie un verbe (caractéristique distinctive). ['Adverbe' étant un subordonné du superordonné 'mot linguistique'.]

Formule 2 : Y + caractéristique distinctive = X, où X est subordonné à Y

Exemple: un mot linguistique (Y) qui qualifie un verbe (caractéristique distinctive) est (appelé) (=) un adverbe (X). ['Adverbe' étant un subordonné au superordonné 'mot linguistique'.]

Dans ces formules, X est évidemment le terme identifié, Y le superordonné, et = le dispositif linguistique qui lie le terme à son superordonné. Elle procède ensuite en identifiant, pour l'anglais, les remplisseurs lexicaux typiques pour les emplacements Y et =. Elle indique que Y doit soit faire référence à un terme (ce qui est le cas dans l'exemple illustratif ci-dessus) soit à un mot de classe. Les mots de classe typiques qui se trouvent dans cet emplacement sont : « technique, method, process, function, property, system, class, device », tandis que l'emplacement = est rempli par des connecteurs tels que « comprise(s), consist(s) of, define(s), denote(s), is/are, is/are called, is/are known as », etc. Dans son étude, Pearson se concentre principalement sur l'information définitionnelle qui est fournie dans le format de ces définitions formelles. Cependant, en ce qui concerne l'étude de cas du sotho du Nord, l'objectif est de récupérer autant d'informations définitionnelles que possible sur chaque terme, et pas seulement les informations fournies sous la forme d'une définition formelle. De plus, bien que l'objectif initial ait été d'identifier les marqueurs lexicaux qui signalent les informations définitionnelles, il est rapidement devenu clair que même dans un corpus non balisé, certaines structures syntaxiques peuvent être identifiées comme des stratégies au moyen desquelles les informations définitionnelles sont marquées. Ces deux stratégies sont précieuses pour le terminologue, l'avantage principal des marqueurs lexicaux étant que les informations définitionnelles signalées par ces éléments peuvent être récupérées en utilisant un outil de traitement de texte de base tel que MSWord ou WordPerfect, simplement en utilisant la fonction Rechercher. Cela rend inutile le balayage manuel de tout le matériel textuel, puisque le terminologue peut automatiquement identifier toutes les occurrences du terme particulier dans le texte où des informations de définition sont fournies à ce sujet. Les modèles syntaxiques qui signalent l'information définitionnelle, d'autre part, seront d'une grande valeur quand, espérons-le, dans un proche avenir, le Sotho du Nord aura un corpus étiqueté, permettant au terminologue de rechercher automatiquement ces modèles.

## 4.3.3 Marqueurs lexicaux et syntaxiques de l'information définitionnelle en sotho du Nord

Les items lexicaux ainsi que les schémas syntaxiques identifiés comme marqueurs d'informations définitionnelles dans le corpus spécialisé sur la linguistique du sotho du Nord sont présentés en (4) :

(4) Tableau 1 (Voir la feuille de calcul jointe)

La procédure suivie pour arriver à ces résultats peut être brièvement expliquée : les 292 lignes KWIC dans lesquelles des informations définitionnelles ont été trouvées, ont été examinées afin d'identifier tout marqueur textuel qui signalait la présence d'informations définitionnelles sur l'un des 45 termes. Ces marqueurs d'information définitionnelle fonctionnent à un niveau très non théorique. Ils indiquent simplement qu'une certaine forme d'information définitionnelle sur un terme spécifique se trouve dans le voisinage textuel signalé par ces marqueurs. Les informations de définition peuvent précéder ou suivre le terme et son marqueur, et peuvent même être réparties à travers les limites de la phrase. Après l'identification des marqueurs, ceux-ci ont ensuite été indiqués sur une feuille de calcul au moyen d'une croix à côté du terme sur lequel il a fourni des informations. À partir des informations fournies sous B (colonne de gauche), par exemple, il est clair que pour 22 des 45 termes, l'information définitionnelle est marquée textuellement par la présence de la particule copulative identificatrice ke, qui suit le terme (T) en question. Les marqueurs qui ne sont apparus qu'une seule fois n'ont pas été pris en compte. L'analyse des stratégies de marquage a mis en évidence que deux types distincts de stratégies pourraient être identifiés, à savoir les stratégies générales et les stratégies qui sont soupçonnées d'être spécifiques à un sujet. Les stratégies dans les colonnes B, C, D, E, G, H, J et K, ainsi que celles dans les colonnes non ombrées sous F, représentent des stratégies générales. Cela signifie que, indépendamment du domaine, ces stratégies fonctionneraient très probablement comme des marqueurs d'informations définitionnelles dans les textes en sotho du nord. Les stratégies listées dans les colonnes ombrées sous F et celle dans la colonne I sont de nature légèrement différente. Leur fonction en tant que stratégies de marquage est probablement directement liée aux éléments lexicaux qui se trouvent dans ces modèles et à la relation de ces éléments avec le domaine particulier. Des verbes tels que ganetšwa « est/sont nié(s) », šuthišwa « est/sont déplacé(s) », tlogelwa « est/sont supprimé(s) », etc. constituent une partie inhérente du domaine de la linguistique du sotho du nord, de sorte qu'il est très improbable que ces stratégies soient utiles pour identifier des informations définitionnelles sur des termes apparaissant dans un corpus basé sur, par exemple, des textes de chimie ou de musique.

p12-01.png

Cela implique que les stratégies T (+dem) + s.c. (+ka) + PASS V et T + s.c. + V fonctionneraient probablement comme marqueurs d'informations définitionnelles dans tout texte, mais contenant dans l'emplacement du verbe (V), des verbes qui sont pertinents pour le domaine d'étude particulier. Cela impliquerait que ces verbes devraient être identifiés à nouveau pour chaque domaine dans lequel l'activité terminologique a lieu.

## 4.3.4 Analyse des résultats

En ce qui concerne l'analyse statistique du tableau, deux séries de chiffres sont pertinentes. Tout d'abord, au bas de chaque colonne, le nombre total d'occurrences pour chaque stratégie est donné, de sorte que la stratégie Terme + Copule d'identification dans la colonne B apparaît dans un total de 64 des 292 lignes possibles de KWIC. Le nombre total de lignes de KWIC dans lesquelles apparaissent les stratégies générales est de 189. Cela implique qu'en utilisant les modèles apparaissant dans ces stratégies générales comme un nœud de recherche dans l'outil Concord de WST, environ 65% de toutes les lignes de concordance dans lesquelles des informations définitionnelles apparaissent peuvent être récupérées automatiquement à partir du corpus. Pour illustrer cela: en utilisant le motif Terme + ke comme nœud de recherche, un total de 40 lignes de concordance, fournissant des informations de définition sur 22 termes différents, peuvent être sélectionnées à partir du corpus. Comparez à cet égard l'exemple (5), où un extrait de 10 lignes de concordance est donné à titre d'illustration. Des traductions des lignes de concordance pertinentes ont été ajoutées afin d'illustrer les informations de définition qui se trouvent dans ces lignes.

p13-01.png

p14-01.png

Lorsque l'occurrence des modèles spécifiques au sujet est ajoutée à celles des stratégies générales, le taux de récupération passe de 189 lignes de concordance sur 292 possibles, à 212, donc de 65% à 73%. Ces chiffres sont représentés respectivement dans (6) et (7) :

(6) Taux de récupération des lignes de concordance en utilisant uniquement des stratégies générales

p14-02.png

p14-03.png

(7) Taux de récupération des lignes de concordance en utilisant à la fois des stratégies générales et spécifiques au sujet

p15-01.png

p15-02.png

Bien qu'une augmentation de 8% semble presque négligeable, il a été constaté que l'information définitionnelle identifiée au moyen de ces stratégies spécifiques à la matière, a fourni au terminologue des informations très pertinentes, ce qui contribuerait beaucoup à la formulation d'une bonne définition terminologique du terme particulier. Certes, d'un point de vue statistique, 73% de récupération ne semble pas beaucoup, mais il faut souligner qu'il y a une grande quantité de répétitions dans les lignes de concordance, peut-être en raison de la nature pédagogique du texte. Comparez (8) ci-dessous, dans lequel cinq lignes KWIC différentes fournissent des informations définitionnelles sur le terme mantšu « mots linguistiques », mais les informations définitionnelles fournies dans ces lignes sont exactement les mêmes, indiquant toutes que les sons sont combinés pour former des mots.

(8) Information définitoire sur le terme mantšu 'mots linguistiques'

p15-03.png

p16-01.png

Lorsque les sons sont combinés, les mots sont formés. La section de grammaire qui examine …

Le second ensemble de chiffres qui est pertinent pour le tableau, concerne la relation entre une stratégie donnée et le nombre de termes pour lesquels elle fournit des informations définitionnelles. Dans (9), le taux de récupération des informations définitionnelles pour chacune des stratégies générales est donné, tandis que (10) reflète le taux de récupération pour les stratégies générales et spécifiques à un sujet.

(9) Taux de récupération: stratégies générales (%)

p16-02.png

p16-03.png

(10) Taux de récupération : stratégies générales et spécifiques à un domaine (%)

p16-04.png

p16-05.png

La stratégie Terme + Copule d'identification fournit des informations sur 27 des 45 termes; ainsi, en employant cette stratégie comme nœud de recherche dans une ligne KWIC, on peut récupérer des informations sur 60% du nombre total de termes. Lorsque le motif Copule d'identification + Terme est utilisé, des informations définitionnelles sur 8 termes supplémentaires peuvent être récupérées, portant le taux de récupération à 78%. Puisqu'il s'agit de deux stratégies générales, on peut s'attendre à ce que l'utilisation de ces modèles comme nœuds de recherche dans l'outil Concord de WST se traduise par un taux élevé de récupération de l'information définitionnelle, quel que soit le domaine dans lequel le terminologue travaille. Cette hypothèse devra bien sûr être testée au moyen de recherches ultérieures, faisant usage de corpus spécialisés basés sur une variété de domaines spécialisés.

## 5. Récupération d'informations sur les relations conceptuelles

Il a déjà été souligné qu'une analyse d'un texte de domaine spécialisé ne fournit pas seulement des informations définitionnelles générales, mais qu'elle peut également révéler les relations conceptuelles dans lesquelles les termes apparaissent. Les informations sur ces relations sont particulièrement importantes lorsque le but de la récupération des informations définitionnelles est la rédaction d'une définition terminologique. Une analyse des informations définitionnelles qui ont été récupérées à partir du corpus a révélé que des informations conceptuelles sur un certain nombre de termes avaient également été mises en évidence lors du processus de récupération définitionnelle. Bien que Sager (1990: 29) indique que la "vision simpliste du passé selon laquelle les concepts sont adéquatement représentés par trois types de relations (générique, partitive, autre) a été généralement abandonnée", il indique néanmoins que ces relations sont encore fréquemment utilisées en terminologie, en plus d'une quatrième catégorie, étiquetée 'relations complexes'. Par conséquent, les relations conceptuelles qui ont été étudiées aux fins de la présente étude sont les suivantes :

Les relations génériques, qui traitent principalement des concepts «superordonnés» et «subordonnés» et qui établissent un ordre hiérarchique des concepts;

Les relations partitives, aussi appelées relations partie-ensemble, qui indiquent la connexion entre des concepts composés de plus d’une partie et leurs parties constituantes ;

Les relations polyvalentes, qui comprennent les relations polyhiérarchiques, qui se produisent lorsqu'un concept est placé dans plus d'une hiérarchie au sein d'un domaine donné; et

Les relations complexes, qui comprennent un large éventail de relations telles que les relations causales, les relations instrumentales, les relations de production, les relations fonctionnelles, etc.

Une analyse des 292 lignes KWIC qui ont fourni des informations de définition sur les 45 termes de test, a révélé que les informations de définition découvertes pour ces termes incluent également des informations sur les relations conceptuelles entre le terme particulier et d'autres termes connexes. Pour 24 des 45 termes, c'est-à-dire 53 %, des informations conceptuelles ont pu être extraites du texte. Les termes ainsi que les stratégies qui ont conduit à la récupération des relations conceptuelles ont été marqués au moyen du symbole √ dans le tableau en (4). Un résumé des stratégies et du nombre de termes pour lesquels des informations conceptuelles sont fournies par chaque stratégie est donné en (10):

(10) Récupération d'informations conceptuelles

p18-01.png

De ce qui précède, il est clair que la stratégie T + COP, qui est responsable du taux de récupération le plus élevé d'informations définitionnelles, est également liée à la récupération d'informations conceptuelles pour le plus grand nombre de termes. Le fait qu'aucune des stratégies spécifiques à un sujet ne semble fonctionner comme un marqueur de l'information conceptuelle est également remarquable. Quelques exemples d'informations conceptuelles qui ont été récupérées à partir du corpus apparaissent dans (11)-(14):

(11) Generic relationship

… go kgethollwa mehuta ye mebedi ye bohlokwa ya kgokagano, e lego (i) kgokagano ka molomo; le (ii) kgokagano ka go ngwala.

'… deux types importants de discours sont distingués, qui sont (i) le discours parlé; et (ii) le discours écrit.

(kgokagano 'discourse' = superordinate; kgokagano ka molomo 'spoken discourse' and kgokagano ka go ngwala 'written discourse' = subordinates)

Ka fao lekgokedi le le bitšwa lekgokasediri.

Par conséquent, ce morphème d'accord est appelé accord du sujet.

(lekgokedi 'agreement morpheme' = superordinate; lekgokasediri 'subject concord' = subordinate)

(12) Partitive relationship

Dikarolo tše pedi tše bohlokwa tšeo di hlolago lefoko ke sekafokoina le sekafokodiri.

'Les deux sections importantes qui forment une phrase sont le groupe nominal et le groupe verbal.'

(lefoko 'sentence' = whole; sekafokoina 'noun phrase' and sekafokodiri 'verb phrase' = parts)

Ngwana o thoma go tswalanya medumo ye e itšego go bopa mantšu.

Un enfant commence à combiner certains sons pour former des mots. (mantšu 'mots' = tout ; medumo 'sons' = partie)

(13) Polyvalent relationship

… lentšu la mathomo mo lefokong e tla ba lehlathi.

'… le premier mot (linguistique) de la phrase sera l'adverbe.'

Tlaleletšatiro ya mohuta wo e bitšwa lehlathi.

'Ce type de complément verbal est appelé un adverbe.'

(Le terme lehlathi s'inscrit dans deux hiérarchies : d'une part, il s'agit d'un mot (linguistique), ce qui — dans le cadre structuraliste — implique que les adverbes constituent une classe de mots en sotho du Nord. Ensuite, il est indiqué que les adverbes sont également des compléments verbaux.)

(14) Complex relationships

Causal relationship

Togaganyo ka tlhalošo e hlolwa ke tswalano ye e bonalago gare ga tlhalošo ya mantšu a a fapanego.

'La cohésion sémantique est causée/établie par la relation qui existe entre les significations des différents mots.'

(tswalano 'relationship' = cause; togaganyo (ka tlhalošo) '(semantic) cohesion' = effect)

Instrumental relationship

Malebiša a … phetlekokgokagano … ke go nyakišiša le go hlatholla ka fao polelo e dirišwago ka gona go hlola kgokagano gare ga batho.

'Le but de … l'analyse du discours … est d'étudier et d'expliquer comment le langage est utilisé pour établir une communication/un discours entre les gens.'

(polelo 'language' = instrument; kgokagano 'communication' = process)

La même sorte d'investigation qui a été menée afin d'identifier les marqueurs textuels d'informations définitionnelles dans les corpus devrait être menée en ce qui concerne l'identification des marqueurs d'informations conceptuelles. Il semble toutefois très improbable que les stratégies de marquage de l'information conceptuelle diffèrent radicalement de celles utilisées pour marquer l'information définitionnelle, puisque l'information conceptuelle n'est rien d'autre qu'un type spécifique d'information définitionnelle.

## 6. Utilisation des informations de définition récupérées semi-automatiquement pour la rédaction d'une définition formelle - une étude de cas

Les informations définitionnelles extraites d'un corpus peuvent être utilisées soit comme un outil pratique par les traducteurs techniques pour les aider dans le décodage du texte à traduire, soit elles peuvent être utilisées pour la rédaction d'une définition terminologique formelle. Le contenu réel de la définition sera naturellement déterminé par les facteurs habituels qui doivent être pris en compte lors de la compilation de toute définition, c'est-à-dire l'utilisateur cible, l'espace disponible (dans le cas des dictionnaires papier), etc. Ce qui suit est une brève illustration de la manière dont les informations définitionnelles extraites du texte peuvent être utilisées dans la formulation d'une définition terminologique. Le terme choisi à des fins illustratives est lehlathi 'adverbe'.

Dans (15), les informations définitionnelles sur lehlathi, telles qu'elles sont tirées du texte, sont citées.

(15) Definitional information on the term lehlathi

Ka ge boemotheo bja lehlathi e le mafelelong a lefoko, le swanetše go šutišwa gore le eme mathomong ge go nyakega gore le tšwelele ka tsela ya kgatelelo.

« Puisque la position de base d'un adverbe se situe à la fin d'une phrase, il doit être déplacé au début s'il doit être mis en évidence. »

Lehlathi ke karolofoko yeo e hlathago ka moo modiro o phethagalago ka gona.

'Un adverbe est une partie de phrase qui distingue/explique la manière dont une action est effectuée.'

Tlaleletšatiro ya mohuta wo e bitšwa lehlathi ka gobane lehlathi le hlatholla modiro wo o bolelwago ke tiro.

'Un complément verbal de ce type est appelé un adverbe puisque un adverbe qualifie l'action exprimée par le prédicat.'

Ge a nyaka go gatelela lehlathi (ke gore maabane), lentšu la mathomo mo mafokong e tla ba lehlathi.

'S'il veut mettre l'accent sur l'adverbe (qui est hier), le premier mot de la phrase sera l'adverbe.'

Sur la base des informations fournies en (15), la définition terminologique suivante peut être formulée:

(16) Formal definition of lehlathi

lehlathi: tlaleletšatiro yeo e hlathollago modiro wo o bolelwago ke tiro. Boemotheo bja lehlathi ke mafelelong a lefoko, eupša ge go nyakega gore le tšwelele ka tsela ya kgatelelo, le swanetše go šutišwa gore le eme mathomong. Mohlala: maabane.

'adverbe : un complément verbal qui qualifie l'action exprimée par le prédicat.' Sa position syntaxique de base est à la fin de la phrase, mais il peut être déplacé au début de la phrase à des fins d'emphase. Exemple : maabane 'hier'.

Il faut encore une fois préciser très clairement que le processus de récupération semi-automatique de l'information sur les définitions ne rend pas superflue la participation de l'expert en la matière. Il n'y a aucune garantie que ce processus réussira par exemple à récupérer les caractéristiques les plus saillantes d'un concept particulier à partir du texte, simplement parce qu'elles ne sont marquées par aucun des marqueurs textuels identifiés, ou parce qu'elles ne sont pas mentionnées dans le texte. Un exemple est l'information définitionnelle récupérée pour le terme leina 'nom'. Les informations définitionnelles suivantes ont été récupérées pour ce terme :

(17) Definitional information on the term leina

Sediri mo lefokong e ka ba leina go swana le Moithuti o a bala.

'Le sujet dans une phrase peut être un nom comme dans L'étudiant lit/étudie.'

Mo sekafokoineng, lentšu le bohlokwa ke leina mola lentšu le bohlokwa mo sekafokodiring e le lediri.

Dans un syntagme nominal, le mot important est le nom, tandis que le mot important dans le syntagme verbal est le verbe. baithuti ke leina la Legoro 2 « étudiants est un nom de classe 2 » dipuku ke leina la Legoro 10

'livres est un nom de la classe 10'

Leina le ka hlaolwa ke ditlaleletšo tše di fapanego.

Un nom peut être déterminé par différents compléments.

… re lemoga ge lešala gagwe le laolwa ke leina le Makena.

… nous comprenons que le pronom gagwe est déterminé par le nom Makena.'

Seuls les experts en la matière pourront indiquer que la caractéristique la plus saillante des noms en sotho du Nord n'apparaît pas parmi les informations récupérées, à savoir que les noms sont caractérisés morphologiquement par un préfixe de classe qui est ajouté à un radical. Il n'est également pas possible de déduire le superordonné correct, à savoir lentšu 'mot linguistique' à partir des informations récupérées. Bien qu’il ne soit pas infaillible, le processus de récupération semi-automatique des informations définitionnelles réduit néanmoins le temps qu’il faut consacrer à la consultation d’experts spécialisés dans le domaine, ce qui, à son tour, pourrait les rendre plus disposés à participer à des projets terminologiques.

## 7. Conclusion

L'objectif principal de cet article était d'étudier si les auteurs fournissent des informations de définition pour les termes à haute fréquence dans les textes techniques, et si oui, s'il serait possible de récupérer cette information d'une manière semi-automatique. À cette fin, une étude de cas a été réalisée pour le sotho du Nord, en utilisant un corpus de domaine spécialisé sur la linguistique. Il a été constaté que les informations définitionnelles sur les termes de haute fréquence sont effectivement fournies dans ces textes : des informations définitionnelles ont pu être identifiées pour 45 des 50 termes tests, c'est-à-dire 90 %. Il a été souligné que la récupération semi-automatique de ces informations pourrait réduire considérablement la dépendance du terminologue à l'égard de l'apport de l'expert du domaine spécialisé. Par conséquent, un certain nombre de modèles lexicaux et syntaxiques qui fonctionnent comme des marqueurs textuels de l'information définitionnelle ont été identifiés. Lorsque ces modèles sont entrés en tant que nœuds de recherche dans l'outil Concord de WST, ou d'ailleurs dans la boîte de recherche d'un document MSWord ordinaire, le besoin de lire physiquement à travers le matériel textuel à la recherche d'informations de définition est éliminé. Les patrons T + copule identificatrice et copule identificatrice + T se sont distingués comme des marqueurs très efficaces de l'information définitionnelle. En utilisant ces schémas comme nœuds de recherche, des informations définitionnelles ont pu être récupérées pour 78 % des termes tests, ce qui est surprenant.

Une lecture attentive des lignes de concordance contenant des informations de définition a révélé que des informations importantes concernant les relations conceptuelles existant entre les termes pouvaient également être récupérées. Ces informations sont particulièrement pertinentes dans les cas où l'objectif de la recherche d'informations est la rédaction d'une définition terminologique.

Enfin, il a été déclaré que les experts spécialisés du domaine resteraient toujours les arbitres finaux pour évaluer la justesse et l'applicabilité des informations définitionnelles extraites des textes. La valeur de la récupération semi-automatique des informations définitionnelles réside dans le fait que les exigences envers l'apport de ces experts sont considérablement réduites, puisque le logiciel peut isoler les informations, qui pourraient potentiellement être utilisées dans des définitions terminologiques, laissant à l'expert la tâche d'évaluer, et si nécessaire, de compléter les informations proposées par le logiciel.

Actuellement, pour le sotho du Nord, les terminologues n’ont pas accès à des corpus balisés et marqués, ils n’ont pas d’analyseurs morphologiques leur permettant de récupérer toutes sortes d’informations à partir des corpus en appuyant sur un bouton, ils n’ont pas de logiciels sophistiqués, mais ils ont des outils de base. Cette étude sert, on l'espère, à illustrer que, en faisant un usage innovant des outils de base disponibles, on est effectivement en mesure de réaliser un travail terminologique de haute qualité.

## Notes de fin

1. Dans cet article, le terme « langues bantoues (sud-africaines) » est employé dans son acception internationale, c'est-à-dire comme un terme purement linguistique désignant une famille spécifique de langues.

2. Pour plus d'informations sur WordSmith Tools, voir la page d'accueil de Mike Scott, le créateur du logiciel : <http://www.lexically.net> (ou bien : <http://www. liv.ac.uk/~ms2928>).

3. Pour une discussion détaillée de cette procédure, voir Taljard et De Schryver (2002 : 51-56).

## Notes

* Une version antérieure de cet article a été présentée à la huitième Conférence internationale de l'Association africaine de lexicographie, organisée par le Département des langues germaniques et romanes, Université de Namibie, Windhoek, Namibie, 7-9 juillet 2003.

## Bibliographie

Ahmad, Khurshid and Margaret Rogers. 2001. Corpus Linguistics and Terminology Extraction. Wright, Sue Ellen and Gerhard Budin (Eds.). 2001: 725-760.

Bowker, Lynne and Jennifer Pearson. 2002. Working with Specialized Language: A Practical Guide to Using Corpora. London: Routledge.

Pearson, Jennifer. 1998. Terms in Context. Amsterdam: John Benjamins.

Sager, Juan C. 1990. A Practical Course in Terminology Processing. Amsterdam: John Benjamins.

Sager, Juan C. 2001. Terminology Compilation: Consequences and Aspects of Automation. Wright, Sue Ellen and Gerhard Budin (Eds.). 2001: 761-771.

Shreve, Gregory M. 2001. Terminological Aspects of Text Production. Wright, Sue Ellen and Gerhard Budin (Eds.). 2001: 772-787.

Taljard, Elsabé and Gilles-Maurice de Schryver. 2002. Semi-Automatic Term Extraction for the African Languages, with Special Reference to Northern Sotho. Lexikos 12: 44-74.

Wright, Sue Ellen and Gerhard Budin (Eds.). 2001. Handbook of Terminology Management. Volume 2. Application-Oriented Terminology Management. Amsterdam: John Benjamins.
