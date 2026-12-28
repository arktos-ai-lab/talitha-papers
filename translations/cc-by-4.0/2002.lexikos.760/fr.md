> Machine translation (fr) of "Semi-automatic Term Extraction for the African Languages, with Special Reference to Northern Sotho" by Elsabé Taljard, Gilles-Maurice de Schryver, https://lexikos.journals.ac.za/pub/article/view/760, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Extraction semi-automatique de termes pour les langues africaines, avec une référence spéciale au sotho du Nord

Elsabé Taljard, Gilles-Maurice de Schryver

**Affiliations**  
Elsabé Taljard, Department of African Languages, University of Pretoria,  
Pretoria, Republic of South Africa (), and  
Gilles-Maurice de Schryver, Research Assistant of the Fund for Scientific  
Research — Flanders (Belgium) and Department of African Languages,  
University of Pretoria, Pretoria, Republic of South Africa  
()

## Résumé

Dans le monde entier, l'extraction semi-automatique de termes à partir de corpus devient la norme pour la compilation de listes terminologiques, de banques de termes ou de dictionnaires à des fins spéciales. Si les terminologues de langue africaine sont prêts à prendre la place qui leur revient dans le nouveau millénaire, ils doivent non seulement prendre conscience de cette tendance, mais aussi être prêts à mettre en œuvre la nouvelle technologie. Dans cet article, il est plaidé que la meilleure façon de faire les deux dernières choses à ce stade est d'opter pour des alternatives computationnellement simples (c'est-à-dire utiliser des 'corpus bruts') et d'utiliser des outils logiciels largement disponibles (par exemple, WordSmith Tools). L'objectif principal est donc de découvrir si l'extraction semi-automatique de la terminologie à partir de textes courants non balisés et non marqués au moyen de logiciels d'interrogation de corpus de base est réalisable pour les langues africaines. Afin de répondre à cette question, une étude de cas complète axée sur des textes linguistiques du sotho du Nord est discutée en grand détail. Les résultats computationnels sont comparés tout au long avec le résultat d'une excerption manuelle, et vice versa. L'attention est portée sur les concepts de 'rappel' et de 'précision'; différentes approches sont suggérées pour le traitement des termes à mot unique par rapport aux termes multi-mots; et les diverses conclusions sont résumées dans un lexique de terminologie linguistique présenté en annexe.

## Mots-clés

TERMINOLOGIE, TERMINOGRAPHIE, EXCERPTION MANUELLE, LECTURE ET MARQUAGE, EXTRACTION SEMI-AUTOMATIQUE DE TERMES, RÉCUPÉRATION, LANGUES AFRICAINES, SOTHO DU NORD (SEPEDI), CORPUS BRUTS, CORPUS DE SEPEDI DE PRETORIA (PSC), WordSmith Tools, RAPPORT D'ÉTRANGETÉ, MOT CLÉ, LOG-VRAISEMBLANCE, RAPPEL, PRÉCISION, TERME MÈRE, TERME À MOT UNIQUE, TERME À PLUSIEURS MOTS, RADICAL, RACINE, MOT CLÉ DANS SON CONTEXTE (KWIC), COLLOCATION, COLLOCATIF, LACUNE LEXICALE, CLUSTER, LEXIQUE DE TERMINOLOGIE LINGUISTIQUE

Senaganwa: Go ntšhwa ga mareo ka tirišo ya seripa sa semotšhene malebana le maleme a Afrika, šedi ye kgolo e lego Sesotho sa Leboa (Sepedi). Go ntšhwa ga mareo ka tirišo ya seripa sa semotšhene go tšwa ka gare ga dikhophase go thomile go ba setlwaedi go hlangweng ga mananeo a mareo, dipanka tša mareo goba dipukuntšu mererong yeo e itšego lefaseng ka bophara. Ge e le gore boramareo ba maleme a Afrika ba ikemišeditše go tšea madulo a bona mo mileneamong wo mofsa, ga ba swanela go hlokomela fela tsela ye, eupša ba swanetše gape ke go ikemišetša go diriša theknolotši ye mphsa. Mo taodišwaneng ye go hlalošwa gore mo nakong ye, tsela ye kaone ya go dira dilo tše pedi tše go boletšwego ka tšona ke go kgetha ditlhamolo tša thwii tšeo di dirišago khomphutha (se se ra gore tšhomišo ya khophase) le go šomiša ditlabakelo tša software (bj.k. WordSmith Tools) tšeo di lego gona gohle. Ka fao maikemišetšo a magolo ke go humana ge e ka ba go ntšhwa ga mareo ka seripa sa semotšhene go tšwa ka gare ga khophase yeo e se nago ditlaleletšo tšeo di tseneletšego ka mašakaneng, tša go hlahla, go ka dirišwa malemeng a Afrika goba aowa. Gore re kgone go araba potšišo ye, go hlalošitšwe ka tsinkelo mohlala wa taba ya go nyakišišwa yeo e amanego le diteng tša thutapolelo tša Sesotho sa Leboa. Dipoelo tšeo di humanwego ka go diriša khomphutha di bapetšwa ka gohle le dipoelo tšeo di humanwego ge go dirišwa kgetho ya mantšu ka matsogo. Šedi e fiwa dikgopolo tša kgakologelo (recall) le nepagalo (precision); mekgwa yeo e fapafapanego e a akanywa gore e kgone go hlatholla mareo a lentšu le tee ge a bapetšwa le mareo a mantšu a mantši; gomme dikhumano tšeo di fapanego di akaretšwa ka gare ga pukuntšu ya Mareo a Thutapolelo yeo e tšweletšwago bjalo ka Mamatletšo.

Mantšu a bohlokwa: MAREO, MONGWALO WA MAREO, KGETHO YA MANTŠU KA MATSOGO, GO BALA LE GO SWAYA, GO NTŠHWA GA MAREO KA SERIPA SA SEMOTŠHENE, GO HWETŠA GAPE, MALEME A AFRIKA, SESOTHO SA LEBOA (SEPEDI), DIŠEGONTŠU (DIKHOPHASE), KHOPHASE YA SESOTHO SA LEBOA YA TSHWANE (KST), WORDSMITH TOOLS, WEIRDNESS RATIO, LENTŠU LA BOHLOKWA, LOG-LIKELIHOOD, KGAKOLOGELO, NEPAGALO, LEREO LA MOTHEO, LEREO LA LENTŠU LE TEE, LEREO LA MANTŠU A MANTŠI, KUTU, MODU, LENTŠU LA BOHLOKWA KA GARE GA KAMANO (LBGK), PEAKANYO, BEAKANYA, TLHOKEGO YA LEREO, SEHLOPHA, PUKUNTŠU YA MAREO A THUTAPOLELO

## 1. Extraction semi-automatique de termes — Un bref aperçu théorique

Sur le plan international, l'utilisation de corpus électroniques à des fins lexicographiques générales est devenue, au cours des deux dernières décennies, une procédure solidement ancrée. Selon Ahmad et Rogers (2001: 729) « il est courant de nos jours dans de nombreux types de dictionnaires d'utiliser la preuve systématique des corpus plutôt que la sélection plus ad hoc des citations par des lecteurs plus traditionnellement utilisés en lexicographie ». De Schryver et Prinsloo (2000: 292) affirment que "[l]'exploitation systématique intensifiée des corpora électroniques à des fins lexicographiques a indéniablement révolutionné la fabrication des dictionnaires" et soulignent par exemple que lors de la compilation de tous les récents dictionnaires d'apprenants d'anglais britannique "les corpora électroniques ont été utilisés très activement afin de produire des ouvrages de référence d'un niveau jusqu'ici tout simplement inimaginable".

L'utilisation de corpus électroniques à des fins terminologiques a cependant été acceptée beaucoup plus lentement tant sur le plan théorique que pratique. L'approche onomasiologique de la terminologie par opposition au biais sémasiologique de la lexicographie générale est proposée par Ahmad et Rogers (2001: 729) comme l'une des raisons possibles du manque d'utilisation des corpus dans la gestion de la terminologie. La terminologie en tant que discipline scientifique est axée sur le concept, les objectifs fondamentaux du travail terminologique étant: a) en délimitant ou en identifiant les concepts d'un champ ou d'un domaine, b) en nommant ces concepts au moyen de termes et c) en fixant la portée référentielle de chaque terme au moyen d'une définition. Ainsi, sur un plan strictement théorique, la nature conceptuelle de la terminologie exclut logiquement l'utilisation possible des corpus de texte, car un concept est une entité abstraite, qui ne se trouve pas dans le matériel textuel. Si, cependant, il est admis que la terminologie comprend également une dimension terminographique, qui a la compilation et/ou la publication d'une liste terminologique, d'une banque de termes ou d'un dictionnaire à des fins spéciales comme objectif final, l'utilisation de corpus et la gestion informatique ultérieure de la terminologie devient un enjeu pertinent. À cet égard, Ahmad et Rogers (2001 : 730) indiquent qu'« il y a des signes évidents que la gestion terminologique fondée sur le corpus, y compris l'identification des termes et de la terminologie axée sur la traduction, ainsi que toute la notion de gestion terminologique, est maintenant discutée ». Sager (1990 : 130) est encore plus emphatique en affirmant que la compilation systématique de termes est fermement basée sur corpus, ce qui implique que les termes ne sont plus extraits manuellement de listes précédentes ou par des recherches individuelles, mais à partir d'un corpus de matériel.

Le processus par lequel un logiciel informatique est utilisé pour détecter et extraire automatiquement les termes potentiels des corpus électroniques est connu sous le nom d'extraction (semi-)automatique du terme. Dans la grande majorité des approches actuelles, les caractéristiques d'un corpus de langue spéciale sont comparées à celles d'un corpus de langue générale. Dans toutes les approches, les humains restent les arbitres finaux, et doivent décider si oui ou non les termes suggérés par le logiciel ont effectivement le statut de terme. En termes généraux, les approches elles-mêmes sont soit purement statistiques, soit purement linguistiques, soit hybrides, c'est-à-dire qu'elles combinent des caractéristiques des deux extrêmes. De plus, différentes méthodes sont souvent utilisées pour extraire des termes à mot unique par rapport à l'extraction de termes multi-mots.

## 2. Corpus électroniques spéciaux pour les langues africaines et logiciel de requête

En ce qui concerne l’utilisation de corpora électroniques pour la gestion informatique de la terminologie des langues africaines parlées en Afrique du Sud 1, aucun progrès n’a été réalisé jusqu’à présent, et ce pour des raisons évidentes. Un corpus est basé sur les textes écrits disponibles dans une langue spécifique. En tant que tel, cela ne pose pas de problème pour ces langues, puisqu'elles ont toutes une tradition écrite. Certes, certaines de ces langues n'ont été réduites à l'écriture que durant la dernière décennie (par exemple, le ndébélé), mais d'autres langues comme le zoulou ou le sotho du Nord ont une tradition littéraire relativement longue. La compilation d'un corpus électronique à des fins lexicographiques générales n'est donc pas problématique, à condition bien sûr que le soutien technologique nécessaire soit disponible. 2 Toutefois, la constitution d’une base de données électronique à des fins terminologiques suppose la disponibilité de textes portant sur des domaines spécifiques. En raison de la situation historiquement défavorisée des langues africaines, il n'existe encore aujourd'hui pratiquement aucun texte spécifique à un sujet qui pourrait être utilisé pour construire une base de données électronique. En raison du système politique et éducatif d'avant 1994, la grande majorité des documents spécifiques à un sujet sont écrits en anglais ou en afrikaans, les manuels de littérature et de grammaire des langues africaines étant une possible exception. Le terminologue de langue africaine a donc très peu, voire pas du tout, accès aux textes spécialisés qui peuvent être utilisés pour compiler un corpus électronique spécialisé. Cela n'a pas seulement des implications pour la compilation des corpus, mais détermine également la méthodologie qui a été utilisée jusqu'à présent par les terminologues de langue africaine. En raison du manque de textes spécialisés, les terminologues qui établissent des listes terminologiques utilisent des textes rédigés en anglais et/ou en afrikaans pour sélectionner les termes pertinents. Après avoir isolé les termes qui caractérisent un domaine spécifique, ces termes seraient ensuite traduits dans les langues africaines, aboutissant à une liste terminologique multilingue. Alberts (2000: 236-237) se réfère à cet égard à la compilation de dictionnaires techniques pour les langues africaines par des terminologues du Service linguistique national (NLS) du Département des arts, de la culture, de la science et de la technologie (DACST) sur une variété de sujets spécialisés.

Néanmoins, la dépendance des locuteurs de langues africaines et des terminologues vis-à-vis des manuels scolaires et autres sources spécifiques produites en anglais et/ou en afrikaans devrait diminuer dans les temps à venir, vu que les langues africaines commencent à prendre la place qui leur revient dans le paysage éducatif sud-africain. En fait, les auteurs pensent que des textes de langue spécialisée seront bientôt produits à grande échelle dans les langues africaines. L'évolution sur Internet en est un bon exemple. En effet, de plus en plus de textes de nature technique apparaissent déjà en langues africaines en ligne. C’est cette prise de conscience qui a motivé la recherche actuelle. Puisque la tendance mondiale est de plus en plus orientée vers l'extraction semi-automatique de terminologie à partir de corpus, les terminologues des langues africaines doivent non seulement être conscients de cette évolution, mais ils doivent aussi être pleinement préparés. L'objectif principal de cet article est donc d'étudier la faisabilité de l'extraction semi-automatique de termes pour les langues africaines.

Nous avons délibérément opté pour des alternatives computationnellement simples et insisté sur l'utilisation d'outils logiciels largement disponibles. La raison derrière cela est simplement que nous souhaitons atteindre autant de collègues que possible. Au niveau du corpus, cela implique que nous avons choisi de travailler avec des corpus bruts, c'est-à-dire simplement du texte courant sans aucune balise ou marqueur. En ce qui concerne le logiciel, nous avons choisi WordSmith Tools (WST), "une suite intégrée de programmes permettant d'observer le comportement des mots dans les textes" (Scott 1999: WST help). 3 WST est peu coûteux, facile à acquérir, convivial, et déjà utilisé dans plusieurs Unités Nationales de Lexicographie (voir par exemple De Schryver et Lepota 2001 : 3).

## 3. Étude de cas : Terminologie linguistique Sotho du Nord

Afin d'évaluer le taux de réussite et l'utilité de l'approche suggérée (c'est-à-dire l'analyse des corpus bruts avec WST, dans le but d'extraire de manière semi-automatique la terminologie), le résultat informatique doit être comparé à l'issue de la méthode actuelle d'excerption manuelle de termes (c'est-à-dire la lecture physique des textes et le marquage des termes pertinents). Une liste de termes extraits manuellement servira donc de banc d'essai terminologique contre lequel le taux de réussite de l'extraction informatique des termes sera mesuré. Inversement, puisque l'excerption manuelle de termes est nécessairement sujette à l'erreur humaine, les résultats du traitement informatique seront également comparés aux résultats de l'excerption manuelle afin de déterminer si le traitement semi-automatique a pu réussir à identifier des termes qui ont été négligés lors du processus d'excerption manuelle.

Aux fins de cette recherche, un certain nombre de textes sur la linguistique du sotho du nord ont été pris comme matériel textuel à partir duquel les termes doivent être extraits. Ces textes ont été aimablement fournis en format électronique par le professeur L.J. Louwrens et font partie intégrante du matériel d'étude utilisé à l'Université d'Afrique du Sud (UNISA). Après la conversion au format texte uniquement, un simple comptage avec l'outil WordList de WST a révélé que ce corpus de champs spéciaux contient 74 251 jetons (mots courants) et 4 744 types (mots uniques).

## 4. Lecture et annotation — Une étude de cas

L'extraction de termes en tant qu'activité consciente faisant partie de la gestion terminologique est influencée par un certain nombre d'aspects, par exemple les utilisateurs cibles et leurs besoins spécifiques, le but exact pour lequel le corpus de spécialité doit être créé, les niveaux de littératie des participants au discours, etc. Ces aspects ne forment cependant pas le centre d'intérêt de l'investigation actuelle. Les textes linguistiques à partir desquels les termes doivent être extraits font partie du matériel d'étude rédigé pour les étudiants de premier cycle dont le sotho du Nord est la langue maternelle. Pour les besoins de l'argument, on peut supposer que ces étudiants seraient également les utilisateurs cibles d'une liste terminologique de base contenant tous les termes linguistiques pertinents apparaissant dans les textes, et leurs équivalents en anglais.

La phase initiale de l'enquête a consisté en une excerption manuelle de termes à partir des textes linguistiques. L'excerption manuelle implique un examen minutieux d'un texte afin d'identifier les termes qui sont pertinents pour un domaine de sujet spécifique ; dans ce cas, la linguistique. Cette lecture et ce marquage manuels ont été effectués par un terminologue professionnel, et les termes ont été saisis dans une liste de termes préliminaire. Les noms locativisés (c'est-à-dire les noms affichant le suffixe locatif -ng), ainsi que les verbes relatifs (c'est-à-dire les verbes contenant les suffixes relatifs -go/-ng), ont été exclus de cette liste. Cette décision est fondée sur le fait que la signification de ces dérivations peut régulièrement être déduite des formes de base inscrites dans la liste. En outre, les termes étaient énumérés tels qu'ils apparaissaient dans le texte, de sorte que si un terme par exemple apparaissait sous sa forme plurielle, il était répertorié comme tel.

Le processus d'extraction manuelle des termes a abouti à une liste de termes contenant 350 termes « bruts » (c'est-à-dire « non lemmatisés »). Parmi ces termes, 309 sont des termes monolexémiques, le reste étant composé de 41 termes à plusieurs mots. La lemmatisation de la liste initiale a produit une liste de termes contenant 285 termes, lemmatisés sous leur forme singulière dans le cas des noms, suivie d'une indication de l'appartenance au genre. Les verbes dotés d'extensions verbales ont été lemmatisés en tant que tels, et non selon le radical du verbe. Chaque terme a ensuite été assorti d'un équivalent de traduction en anglais. Le résultat de cette entreprise peut être trouvé en Annexe, où tous les articles précédés de 📄 et ☯ constituent les 285 termes extraits manuellement après lemmatisation.

## 5. Extraction semi-automatique de termes — Une étude de cas

Comme cela a été souligné au par. 2, notre objectif est d'étudier la performance d'un programme simple mais puissant et polyvalent tel que WST dans l'extraction semi-automatique de termes lorsque ce logiciel est alimenté par des corpus non étiquetés et non marqués. Cette procédure est donc par définition indépendante de la langue et purement statistique. Par conséquent, la liste non lemmatisée de 350 termes extraits manuellement doit être utilisée comme banc d'essai, car WST traite également des données brutes. Comme c’est généralement le cas dans le domaine de l’extraction semi-automatique de termes, nous nous pencherons d’abord sur les différentes manières d’extraire computationnellement des termes monomots, et ensuite seulement sur l’extraction de termes multimots, pour lesquels les benchmarks sont respectivement de 309 et 41 termes.

## 5.1. Extraction semi-automatique de termes à un mot

Ironiquement, la seule tentative publiée pour extraire automatiquement la terminologie des langues africaines des corpus est le rapport de Sewangi (2000, 2001) pour le swahili. Il (Sewangi 2000 : 67-68) déclare :

[L]'identification des termes à un seul mot dans un corpus de texte est difficile parce qu'il n'y a pas de critères structurels qui peuvent être utilisés pour séparer les termes-mots des non-termes-mots dans le texte. [...] l'identification des termes composés d'un seul mot devrait faire intervenir des spécialistes de la matière et des experts linguistiques. [...] Cela devrait être fait manuellement sur la base de la connaissance du domaine et de la langue.

Bien que Sewangi puisse utiliser librement les outils informatiques développés depuis plus d’une décennie par Hurskainen (1992, 1995, 1996, 1999, Hurskainen et Halme 2001), et bien qu’il ait ainsi accès à des corpus avec des descriptions complètes des modèles et contraintes morphologiques du swahili, il marque néanmoins manuellement les termes à un seul mot, ce qui, compte tenu des annotations de corpus hautement techniques à sa disposition, est décevant.

Jusqu'à ce jour, le swahili reste la seule langue africaine pour laquelle un analyseur morphologique efficace a été construit. Plusieurs projets de technologies des langues humaines sont en cours cependant — à Pretoria pour le zoulou et le sotho du Nord, à Harare pour le shona et le ndébélé du Zimbabwe — et on s'attend à ce que, dans moins d'une décennie, il y ait une poignée d'analyseurs morphologiques de langues africaines. Comme ce n'est pas encore le cas, étudier la possibilité d'analyser des corpus bruts à ce stade est défendable.

## 5.1.1. Meilleurs rangs dans une liste de fréquence

Une opération peu exigeante dans le traitement informatique d'un corpus est un simple comptage de fréquences, dans lequel chaque type dans le corpus peut être répertorié en fonction de son rang, ou dans l'ordre de sa fréquence. Évidemment, puisque un décompte de fréquence liste tous les types, c'est-à-dire les mots (orthographiques) uniques, qui apparaissent dans le texte selon leur fréquence d'apparition, une telle procédure produira beaucoup de 'bruit', dans la mesure où la plupart des éléments apparaissant parmi, par exemple, les 100 mots les plus fréquents, ne sont pas des termes du tout, mais d'autres éléments lexicaux tels que les accords, les conjonctions, etc. et le vocabulaire général non lié au domaine d'étude.

Les textes linguistiques ont été sélectionnés dans WST et en comparant la liste de fréquence créée par WordList avec la liste des termes extraits manuellement, il a été constaté que seuls 20 éléments apparaissant dans le top 100, apparaissaient sur la liste des termes extraits manuellement et pouvaient ainsi être considérés comme des termes. Le balayage de la liste de fréquence jusqu'au rang 500 a révélé seulement une moyenne de 18 termes par 100 éléments (à savoir pour les 100 premiers, 20; les 100 suivants, 20; les 100 suivants, 18; les 100 suivants, 14; et les 100 suivants, 17).

## 5.1.2. Classements supérieurs restreints par liste d'arrêt dans une liste de fréquences

Une grande partie du « bruit » produit par un simple décompte de fréquence peut être réduite considérablement en filtrant tous les éléments généralement connus sous le nom de mots fonctionnels et mots à classe fermée. Dans WST, ce filtrage peut être effectué automatiquement en utilisant des listes d'arrêts (également appelées « listes d'exclusion »). Pour le sotho du nord, les éléments suivants peuvent être considérés comme des mots fonctionnels, c'est-à-dire des éléments lexicaux avec peu ou pas de contenu lexical : tous les morphèmes d'accord, les démonstratifs, les particules, les conjonctions, les radicaux de verbes copulatifs et les radicaux de verbes auxiliaires. Le deuxième groupe d'éléments lexicaux qui peuvent également être inclus dans une liste d'arrêt sont les éléments qui appartiennent à des classes dites fermées, c'est-à-dire des classes qui contiennent un nombre très limité d'éléments. Les classes fermées suivantes peuvent être identifiées pour le sotho du nord : les adverbes, les mots interrogatifs, les adjectifs (préfixe de classe + radical d'adjectif, qui ne comptent que quelques unités dans le sotho du nord), les noms locatifs, les pronoms et les nombres ordinaux.

Même si, en outre, les noms locativisés, les verbes relatifs et les noms avec des suffixes diminutifs sont également ignorés, les 100 premiers éléments de la liste de fréquence « épurée » contiennent encore seulement 39 éléments (contre 20 au par. 5.1.1) qui apparaissent également sur la liste de termes extraits manuellement. Même avec une liste d'arrêt, il est clair qu'une liste de fréquence simple tend à sur-générer, c'est-à-dire à identifier des éléments qui ne sont pas des termes pertinents pour le domaine spécifique. De plus, même si les listes d'arrêt ont l'avantage de pouvoir être créées une fois et ensuite utilisées pour de nombreuses extractions, elles présentent, inversement, le risque que des données intéressantes soient néanmoins éliminées.

## 5.1.3. Ratios de bizarrerie, mots clés et rappel et précision

## Taux d'étrangeté

Lire les mots de fréquence élevée, peu importe s'ils ont été extraits automatiquement avec ou sans listes de mots vides à partir de texte courant, est évidemment une procédure non raffinée. Ahmad et Rogers (2001 : 744-745) suggèrent que la comparaison de la distribution de fréquence des éléments dans les textes de langue spécialisée à celle des éléments dans les textes de langue générale pourrait être une option suivante à investiguer. Lorsque la fréquence relative de chaque élément dans les textes de langue spécialisée est divisée par la fréquence relative du même élément dans les textes de langue générale, le « ratio de bizarrerie » de ces éléments, et donc leur potentiel en tant que candidats termes, peut être mesuré.

## Mots clés — Comment ils peuvent être extraits de manière semi-automatique

Une approche beaucoup plus sophistiquée et statistiquement plus solide des ratios d'étrangeté est offerte par l'outil KeyWord de WST. Depuis 1997, Mike Scott, le créateur de WST, a beaucoup étudié – et largement publié sur – le traitement informatique des mots clés et des concepts connexes (par exemple Scott 1997, 1997a, 2000, 2000a, 2001). Il note à juste titre que le terme « mot clé » est resté non défini en linguistique, malgré son usage courant par les non-linguistes, et malgré le fait que la notion elle-même soit fortement présente dans des domaines tels que l'analyse de contenu, la recherche d'information, et la linguistique de corpus en général (Scott 2000: 51).

Dans son travail sur les schémas textuels et les stéréotypes, Scott (1997: 236) définit le terme « mot clé » comme « un mot qui apparaît avec une fréquence inhabituelle dans un texte donné ». La fréquence inhabituelle peut être liée à l'exceptionnalité et implique qu'un mot a une fréquence inhabituellement élevée (ou inhabituellement faible) dans un texte (ou sous-corpus), par rapport à son occurrence dans un corpus de référence d'un certain type. Dans cette étude spécifique, l'objectif de Scott était de faire certaines inférences culturellement significatives sur les schémas, c'est-à-dire les réseaux de liens entre les idées socialement déterminés, en identifiant les mots clés qui apparaissent dans les reportages tirés du journal Guardian.

La procédure de base pour identifier les mots clés dans un ou plusieurs textes consiste à comparer la fréquence de chaque type de mot distinct dans ces textes avec la fréquence du même type de mot dans un corpus de référence, le corpus de référence étant le plus grand des deux corpus. Dans un premier temps, une liste de mots est compilée du corpus de référence en utilisant l'outil WordList. La liste de mots contient tous les différents types dans le corpus de référence et les répertorie en fonction de leur fréquence d'occurrence. Deuxièmement, une liste de mots similaire, mais beaucoup plus petite, est établie pour le(s) texte(s) spécifique(s) dont les mots clés doivent être identifiés. La troisième étape, qui est réalisée au moyen de l'outil KeyWord, consiste à comparer la fréquence de chaque élément dans la plus petite des deux listes de mots avec la fréquence du même élément dans la liste de mots de référence. Les éléments qui présentent une grande disparité de fréquence sont identifiés comme des mots-clés, puisque la disparité impliquerait que cet élément spécifique apparaît avec une fréquence inhabituelle dans le corpus plus petit. Notez que KeyWord met en avant les éléments avec des fréquences remarquables et non les 'fréquences les plus élevées'. Ainsi, même si un élément donné apparaît avec, par exemple, une fréquence extrêmement élevée de 5 % dans le corpus plus petit, et si cet élément avait un pourcentage similaire dans le corpus de référence, un tel élément ne se révélera pas être « clé », même s'il pourrait peut-être être l'élément « le plus fréquent ». Chaque mot qui apparaît dans le petit corpus est pris en compte lors du calcul de la 'keyness', sauf s'il a été exclu en l'insérant dans une liste d'arrêt. 4 Pour le calcul effectif de keyness, WST propose deux tests statistiques, à savoir le test classique de signification χ 2 (chi carré) avec la correction de Yates pour un tableau 2 x 2, et le test de log-vraisemblance de Dunning (1993) « qui donne une meilleure estimation de keyness, en particulier lorsque l'on compare de longs textes ou un genre entier à [un] corpus de référence » (Scott 1999 : aide de WST). Nous avons opté pour le test de log-vraisemblance, un choix généralement fait par les linguistes de corpus aujourd'hui (comparer Scott 1997a: 238). Deux autres paramètres sont importants lors du calcul des mots clés et doivent être définis : a) la fréquence minimale, et b) le niveau d’exceptionnalité. Le premier paramètre spécifie la fréquence minimale avec laquelle un mot-clé potentiel doit apparaître dans le(s) texte(s) à partir duquel les mots-clés doivent être extraits. La valeur a été fixée à 3, mais des valeurs de 2 et 1 ont donné des résultats presque identiques. Le second paramètre, également connu sous le nom de valeur p, établit une probabilité minimale. La norme p ≤ 0,000001 a été utilisée, ce qui signifie que l'apparition de chaque mot-clé a un risque de seulement 1 sur un million de ne pas être statistiquement significative. Reformulé, dans notre étude, un élément est dit être un 'mot clé' si : (a) il apparaît dans le ou les textes au moins 3 fois, et (b) sa fréquence dans le ou les textes, comparée à sa fréquence dans un corpus de référence, est telle que la probabilité statistique telle que calculée par la procédure du log-vraisemblance est inférieure ou égale à une chance sur un million.

## Mots clés — Une illustration de la manière dont ils peuvent être extraits de manière semi-automatique

Il est clair que l'identification des mots clés est un processus purement mécanique, basé sur une comparaison des modèles de fréquence. Pour illustrer la procédure, un texte en sotho du nord sur les nouvelles armoiries sud-africaines, tiré d’Internet 5, a été choisi au hasard pour servir d’exemple d’un texte spécifique pour lequel des mots clés doivent être identifiés. Ce texte, désormais CoA, contient 1 038 tokens et 356 types. Comme corpus de référence, une sélection du Pretoria Sepedi Corpus (PSC), composé de 5 175 686 jetons et de 136 567 types, a été utilisée. En ce qui concerne le corpus de référence, Scott (1997 : 244, note de fin 9) observe que « tant que le corpus de référence est assez volumineux » — et il suggère au moins un million de mots — « les résultats sont assez similaires même si le corpus de référence est modifié » (voir aussi Scott 2000a : 115). Cette observation s'est avérée être vraie. 6 Scott (2001 : 126, note de fin 2) suggère en outre que le(s) texte(s) à partir duquel(s) les mots clés doivent être extraits peuvent même constituer un sous-ensemble minuscule du corpus de référence. C'est aussi ce qui a été fait, c'est-à-dire que CoA fait partie du PSC. Des listes de mots ont été établies pour CoA et PSC avec l'outil WordList, et ces listes ont été introduites dans l'outil KeyWord. Tous les mots clés suggérés par KeyWord sont présentés en (1).

(1) Extraction semi-automatique de mots-clés à partir d'un texte sur le nouveau blason de l'Afrique du Sud

p10-01.png

Les colonnes 2 et 3 dans (1) énumèrent les mots clés que l'outil KeyWord a extraits entièrement de manière automatique. Comme souligné au début, les êtres humains restent l'arbitre final, c'est pourquoi la colonne 3 a été ajoutée ici. Les colonnes 4 et 5 montrent l'occurrence (sous forme de nombre et de pourcentage respectivement) des mots clés suggérés dans CoA. Le nombre et le pourcentage de ces mêmes éléments dans PSC, le corpus de référence, sont indiqués dans les colonnes 6 et 7. La dernière colonne, Colonne 8, répertorie les valeurs de keyness.

D'après (1), il est clair que le mot sefoka « armoiries » apparaît 10 fois dans le CoA, comparativement à une occurrence de 231 fois dans le plus grand corpus de référence, mais proportionnellement sa fréquence est beaucoup plus élevée dans le plus petit corpus que dans le corpus de référence de 5,2 millions de mots. Sefoka est, en raison de cette grande disparité de fréquence, l'élément avec la valeur de keyness la plus élevée. Dans (1), tous les mots clés suggérés sont « positivement clés », à l'exception du dernier élément (en italiques), un « accord sujet de classe 6 ; accord possessif de classe 6 ; … », qui est « négativement clé ». Cela signifie simplement qu'il apparaît moins souvent que ce à quoi on pourrait s'attendre par hasard en comparaison avec le corpus de référence. En faisant simplement défiler les mots clés dans (1), on peut déduire que le texte en question doit fournir des informations concernant les nouvelles armoiries sud-africaines. Il semble également que les concepteurs visaient à montrer des symboles tels qu'un oiseau secrétaire et des défenses pour représenter la tentative du gouvernement de fournir de nouveaux services aux habitants / utilisateurs de la nation. Notez que les 8 mots clés pertinents ont été utilisés dans la description précédente, suggérant clairement que les mots clés — qui, rappelons-le, sont proposés entièrement automatiquement par l'outil KeyWord — pointent en effet le « sujet » (Scott 2000a : 107-109) d'un texte.

## Mots-clés — Extraction semi-automatique de la terminologie à un seul mot

Dans sa discussion des applications possibles de l'outil KeyWord, Scott (1997: 243) ne fait aucune mention de sa valeur potentielle à des fins terminologiques. Cependant, Ahmad et Rogers (2001: 744) affirment que "[l]e calcul du 'ratio' des formes de mots dans les textes en langage spécial et en langage général permet également de faire une distinction provisoire entre les mots de classe ouverte en langage général d'une part, et les mots de classe ouverte en langage spécial d'autre part, c'est-à-dire les candidats à termes". C'est exactement ce que fait KeyWord, bien que d'une manière plus sophistiquée. En termes de la procédure KeyWord de Scott, cela implique que la fréquence des éléments apparaissant dans les textes linguistiques (étant des 'textes' de langage spécial) soit comparée à leur fréquence dans le corpus de référence (étant des 'textes' de langage général), afin d'identifier les termes candidats. Encore une fois, le résultat d'une telle investigation sera comparé au résultat de l'excerptation manuelle des termes afin d'évaluer l'efficacité de la procédure informatique.

En effectuant la procédure KeyWord telle que décrite ci-dessus, 654 mots clés sont suggérés par KeyWord. À partir de l'élément 586, cependant, on passe à la keyness négative, où il n'y a évidemment aucun terme linguistique à trouver. En lisant les 585 termes qui sont positivement clés, on découvre rapidement qu'un nombre incroyable de 189 d'entre eux apparaissent également sur la liste manuelle. 61% des termes à un seul mot extraits manuellement (189 sur 309) sont ainsi proposés entièrement automatiquement par le logiciel. La seule intervention humaine requise est de lire la liste suggérée et de décider du statut des termes.

De plus, en procédant ainsi, 18 termes supplémentaires qui avaient été omis lors de l'excerption manuelle, sont révélés. Outre l'avantage intrinsèque d'une approche computationnelle avec laquelle un grand pourcentage de la terminologie peut être extrait automatiquement, le fait qu'une approche computationnelle révèle également des éléments qui sont manqués lors d'une passe manuelle, pourrait même être d'une plus grande valeur. En réalité, suite aux diverses approches semi-automatiques pour l'extraction de termes à mot unique (voir aussi par. 5.1.4 ci-dessous), un total de 33 nouveaux termes à mot unique ont été révélés. Le banc d'essai qui sera donc utilisé pour les comparaisons sera de 309 + 33 = 342 termes à mot unique.

## Rappel et précision

Deux concepts doivent maintenant être introduits qui sont centraux à la recherche d'information, à savoir. 'rappel' et 'précision'. Nous listons deux ensembles de définitions – d’abord celle de Strehlow (2001: 428-429) d’un point de vue de récupération de documents, puis celle d’Ahmad et Rogers (2001: 748) d’un point de vue de récupération de terminologie – pour montrer leur large application :

L'efficacité de la récupération est généralement décrite par la précision et le rappel qui sont associés à une opération de récupération. Le rappel est la fraction des documents pertinents récupérés dans une collection, et la précision est la fraction des documents qui sont pertinents dans un ensemble de documents récupérés. [...] En général, le rappel et la précision sont inversement liés, c’est-à-dire qu’une augmentation de l’un entraîne une diminution de l’autre [...]

Le « rappel » est la proportion de documents pertinents extraits d'une collection de textes pour un ensemble de termes donné. La « précision » est la proportion de documents récupérés qui sont pertinents.

En d'autres termes, étant donné un texte ou un sous-corpus dans lequel il y a un certain nombre de termes, le rappel est le pourcentage de termes effectivement récupérés par rapport au nombre total de termes dans ce texte ou sous-corpus. Lorsque l'ensemble des éléments récupérés, c'est-à-dire à la fois les termes récupérés et le « bruit » (c'est-à-dire les non-termes récupérés) sont pris en compte, le pourcentage réel de termes dans ce corps d'éléments récupérés est appelé précision.

Le rappel et la précision seront désormais calculés pour l'extraction semi-automatique de termes à un mot réalisée avec l'outil KeyWord ci-dessus. Dans la liste des 100 premiers mots-clés de KeyWord, 51 mots-clés supposés sont effectivement des termes, dont 1 est nouveau par rapport à l'excerption manuelle, c'est-à-dire 50 + 1. De manière analogue, dans les 100 suivants, il y a 36 + 4 termes ; dans les 100 suivants, 36 + 3 ; dans les 100 suivants, 31 + 5 ; dans les 100 suivants, 19 + 2 ; et dans la dernière partie jusqu'à 585, 17 + 3. À mesure que l'on avance dans la liste KeyWord, le rappel et la précision, exprimés en %, sont donc tels qu'indiqués dans (2).

(2) Rappel et précision pour l'extraction semi-automatique de termes linguistiques à mot unique avec KeyWord

p12-01.png

Avec un banc d'essai de 342, le rappel pour les 100 premiers est de 51 divisé par 342 soit 15 % ; lorsque les 100 suivants sont ajoutés, il est de 51 + 40 divisé par 342 soit 27 % ; etc. En progressant dans la liste KeyWord, le rappel augmente ainsi. La précision pour les 100 premiers est de 51 sur 100 éléments, soit ainsi 51 % ; lorsque les 100 suivants sont ajoutés, elle est de 51 + 40 sur 200 éléments, soit ainsi 46 % ; etc. En progressant dans la liste KeyWord, la précision diminue ainsi. À partir du graphique dans (2), on peut voir que la relation inverse revendiquée entre le rappel et la précision tient plutôt bien pour notre étude de cas.

Il devrait être clair, d'après la discussion jusqu'à présent, que la procédure KeyWord peut être utilisée avec succès pour l'extraction semi-automatique d'une grande proportion (ici plus de 60 %) des termes à un mot dans un texte courant. Lorsqu'on la compare à l'utilisation des rangs supérieurs (contraints par une liste d'arrêt) dans une liste de fréquences, l'analyse KeyWord représente une augmentation substantielle en ce qui concerne le taux de réussite du traitement informatique. La question reste cependant de savoir comment le reste des termes peut être extrait de manière semi-automatique.

## 5.1.4. Termes Mères et la Génération de Termes Monolexèmes (Composés) — Radicaux / Racines

Lorsque l'on étudie les 25 premiers termes uniques de la liste KeyWord, on constate que la terminologie de base du domaine spécialisé en question a été identifiée. En utilisant la terminologie d'Ahmad et Rogers (2001 : 742), on pourrait dire que ces termes sont les "termes 'mères' d'une spécialité donnée ou les termes signature d'une discipline spécialisée". Comme les mères, ils peuvent générer d'autres termes par composition, ou tout autre processus de formation de termes valable pour la langue en question.

En utilisant l'outil Concord de WST, les termes à un seul mot (composés) construits autour du radical ou de la racine de tout terme mère peuvent être rapidement identifiés. Par exemple, si le radical du mot-clé tlhalošo 'sens', c'est-à-dire tlhaloš-, est utilisé comme nœud de recherche dans les lignes de concordance, les termes présentés en (3) ne sont que quelques-uns des termes générés par le terme mère.

(3) Un échantillon des termes composés de mots uniques générés par le radical du terme mère tlhalošo

p13-01.png

Les deux premiers termes dans (3), à savoir tlhalošokamanyi « sens associatif » et tlhalošokatološo « sens étendu », ont également été marqués manuellement, mais le troisième terme tlhalošokelello « sens cognitif » n'a été trouvé que de manière computationnelle. En effectuant une recherche avec le radical et/ou la racine de chacun des 25 premiers termes mères comme élément de recherche, tous les termes (composés) contenant ces radicaux et/ou racines peuvent être identifiés. La fonction de recherche permet en outre l'exclusion automatique de certains éléments, affinant ainsi davantage la procédure de recherche. Bien que cette procédure soit moins automatique que l'outil KeyWord, elle reste un moyen plutôt rapide de détecter les termes qui n'étaient pas inclus dans la liste KeyWord. La colonne 5 dans (4) énumère le nombre de ces termes (nouveaux et supplémentaires) d'un seul mot que chaque terme mère a généré.

(4) Génération de nouveaux termes (composés) et de termes supplémentaires à partir des 25 premiers termes mères uniques de la liste KeyWord (nouveaux = non listés par KeyWord ; supplémentaires = manquants lors de l'excerption manuelle et non listés par KeyWord)

p14-01.png

En tout, les 25 premiers termes-mères dans (4) ont généré 31 nouveaux termes monomots (c.-à-d. des termes qui n'étaient pas répertoriés par KeyWord) et 15 termes monomots supplémentaires (c.-à-d. des termes qui ont été manqués lors de l'extraction manuelle et qui n'ont pas non plus été retenus par KeyWord). Par exemple, la racine -tlem- du terme mère matlema « prépositions » a généré 1 nouveau terme (tlemagano « cohésion ») et 2 termes supplémentaires (tlemagantšha « lier, connecter » et tlemaganya « lier, connecter »), comme indiqué dans (5).

(5) Termes à un mot nouveaux et supplémentaires générés par la racine du terme mère matlema

p14-02.png

En ce qui concerne les termes monolexémiques, l'outil KeyWord suivi de l'outil Concord pour les 25 premiers termes uniques de KeyWord, donne respectivement 189 + 18 et 31 + 15 termes monolexémiques, soit 253 termes au total. Avec un benchmark de 342 items, cela signifie donc que 74% des termes monomots ont été extraits de manière semi-automatique.

## 5.2. Extraction semi-automatique de termes multi-mots

Jusqu'à présent, l'enquête s'est concentrée uniquement sur les termes à mot unique. Les termes consistent souvent en unités multi-mots — dans la liste des termes extraits manuellement, 41 étaient des unités multi-mots — et tout processus d'extraction de termes computationnel devrait également être capable d'isoler les termes multi-mots. Pour le Sotho du Nord, comme pour toute autre langue, l'identification computationnelle des termes multi-mots est beaucoup plus complexe que l'identification des termes mono-mots. Étant donné que nous travaillons avec des corpus bruts, l'extraction restera purement statistique, mais la linguistique devra intervenir pour prendre des décisions plus éclairées concernant le statut de terme des suggestions computationnelles. La nécessité de ce soutien linguistique, et donc dépendant de la langue, sera évidente dans la discussion ci-dessous.

## 5.2.1. Meilleurs rangs dans une liste de fréquence

Avec l'outil WordList, il est possible de faire des listes de mots multi-mots, c'est-à-dire des listes de mots de 2 mots, des listes de mots de 3 mots, des listes de mots de 4 mots, etc. jusqu'à des listes de mots de 8 mots. À partir de l'excerption manuelle, on sait qu'au moins trois termes de 2 mots, trente-cinq termes de 3 mots, deux termes de 4 mots et un terme de 5 mots — totalisant 41 termes multi-mots au total — doivent être extraits de manière semi-automatique. La lecture des quelques centaines de premiers éléments de chacune de ces listes de séquences de plusieurs mots indique rapidement que ce processus ne produit pas de résultats très significatifs. Il a donc été décidé de passer immédiatement au processus KeyWord.

## 5.2.2 Mots clefs

L'utilisation de l'outil KeyWord au niveau des mots multiples est analogue à son utilisation au niveau des mots simples. Les listes de mots multi-mots pour les textes linguistiques étaient déjà compilées au cours de la phase précédente (par. 5.2.1), de sorte que seules les listes de mots de référence multi-mots (basées sur le corpus de référence de 5,2 millions de mots) devaient être compilées en plus. Une fois cela fait, KeyWord a été sollicité pour calculer les mots-clés de 2 mots, les mots-clés de 3 mots, etc.

Les deux termes de 2 mots identifiés manuellement étaient listés dans la liste KeyWord de 2 mots, tandis qu'aucun terme supplémentaire n'a été trouvé. Le rappel est donc de 100% pour les termes à 2 mots. 18 des 35 termes de 3 mots extraits manuellement étaient listés dans la liste KeyWord de 3 mots (rappel = 51%), ainsi que 5 termes de 3 mots supplémentaires. Les deux termes de 4 mots étaient listés dans la liste KeyWord de 4 mots (rappel = 100%), ainsi qu'1 terme de 4 mots supplémentaire. Enfin, le seul terme de 5 mots identifié manuellement n'était pas listé dans la liste KeyWord de 5 mots (rappel = 0%), mais 2 termes de 5 mots supplémentaires ont été identifiés à la place. Les valeurs de précision sont extrêmement faibles dans tous les cas.

Ensemble, 22 termes multi-mots (sur 41, rappel = 54%) ont été identifiés de manière semi-automatique, et un nombre surprenant de 8 termes multi-mots supplémentaires ont été découverts. Avec les termes supplémentaires qui ont été extraits en plus avec les méthodes décrites ci-dessous (dans la dernière section du par. 5.2.3 et dans le par. 5.2.4), le banc d'essai pour les termes multi-mots atteint 72. Cela signifie simplement que plus de 40 % (31 sur 72) des termes multi-mots ont été manqués lors du passage manuel — confirmant non seulement la valeur d'une approche computationnelle, mais pointant également la difficulté d'une excerption manuelle de termes multi-mots, en particulier, à partir de texte courant.

## 5.2.3. Termes-mères et génération de termes à plusieurs mots (composés) — lignes KWIC

## Recherches de mots-clés dans leur contexte (KWIC)

Une méthode simple qui pourrait être utilisée pour isoler les termes multi-mots qui ont été manqués avec KeyWord, est d'utiliser des termes mères mono-mot dans les recherches de mot-clé dans le contexte (KWIC). De telles recherches révéleront les collocations dans lesquelles ces termes sont impliqués, qui se révèlent souvent être des termes multi-mots. Lorsqu'elle est utilisée à des fins terminologiques, cette procédure n'est cependant pas sans ses problèmes. Le but d'une concordance est principalement d'identifier les collocations, c'est-à-dire — pour utiliser la métaphore de Scott (1999 : aide WST) — de fournir des 'informations sur la compagnie que les mots gardent'. On ne peut pas simplement supposer que toutes les collocations apparaissant dans les lignes de concordance sont des termes multi-mots. D'un point de vue multi-mots, les lignes KWIC ont tendance à sur-générer, produisant des faux positifs ainsi que des vrais positifs. À cet égard, Heid (2001: 791) affirme que "[l]a relation et la frontière entre les collocations […] et les 'termes à plusieurs mots' n'est pas facile à décrire". La combinaison d'un terme et de son/ses collocatif(s) semble être une question linguistique plutôt qu'une question terminologique. À partir de la littérature existante, il semblerait qu'il existe deux principes de base qui fournissent des orientations quant à la distinction entre les collocations et les termes multi-mots.

## Combinaisons terme : collocatif(s) et La dénomination de nouveaux concepts

Dans un premier temps, le statut terminologique de la combinaison terme : collocatif(s) dépend du fait que la combinaison d'un terme et de son/ses collocatif(s) peut être considérée comme la dénomination d'un nouveau concept en soi. Si tel est le cas, une telle combinaison collocationnelle se qualifiera comme un terme multi-mots; sinon, il serait décrit comme un faux positif. Dans certains cas, les faux positifs dans une concordance sont assez évidents et facilement identifiables, tandis que d'autres semblent être à la frontière entre les termes multi-mots d'une part, et les simples collocations de l'autre. La concordance pour le mot lediri'verbe' sert d'exemple. Il y a 391 cas de lediri dans les textes linguistiques. Avec la fonction de concordance de WST, Concord, une ligne de concordance peut être établie pour chacun, et on trouve 15 occurrences de lethuši le lediri'verbe auxiliaire et verbe'. Cette collocation est évidemment un faux positif et ne peut être considérée comme un terme multi-mots, puisqu'elle ne répond pas à l'exigence de base pour le statut de terme multi-mots, c'est-à-dire que la combinaison du terme lediri 'verbe' et de son collocatif lethuši (le) 'verbe auxiliaire (et)' ne fait pas référence à un concept unique et/ou nouveau. D'autres cas sont, cependant, plus problématiques : 26 incidences de la combinaison modirišo wa lediri 'mode du verbe' ont été trouvées — le collocatif modirišo (wa) 'mode (de)' ayant la fréquence de co-occurrence la plus élevée avec le terme lediri. Même en suivant le principe de la « dénomination d'un nouveau concept », il est difficile de décider si modirišo wa lediri doit être considéré comme un terme à plusieurs mots, ou s'il indique simplement la compagnie que le lediri garde généralement.

## Terme : Combinaisons de collocatifs et lacunes lexicales entre les langues

Un second principe qui pourrait être utile pour le terminologue cherchant à décider du statut terminologique des collocations, est de vérifier si la combinaison d'un terme et de son/ses collocatif(s) dans une langue comble un vide lexical par rapport à une langue dominante telle que l'anglais ; en d'autres termes, le terme et son/ses collocatif(s) ont-ils un terme comme équivalent de traduction dans une autre langue ? Cela pourrait amener le terminologue à décider que modirišo wa lediri « mode du verbe » ne devrait pas être considéré comme un terme multi-mots, puisque son équivalent en anglais ne représente pas un terme. D'autre part, une collocation telle que tatelano ya mantšu « ordre des mots » (où tatelano (ya) « ordre (de) » a été trouvé comme collocatif pour le terme mantšu « mots ») peut alors être considérée comme un terme multi-mots, car c'est bien le cas : (a) se réfère à une notion en soi, et (b) a un terme, c'est-à-dire « ordre des mots », comme équivalent en anglais. L'inconvénient de ce principe est bien sûr que dans certains cas, il déplace simplement la décision concernant le statut terminologique d'une unité multi-mots d'une langue à une autre.

## Lignes directrices spécifiques à la langue

Il est clair que les deux principes tels que formulés ci-dessus ne sont pas suffisants en ce qui concerne la distinction entre collocations et termes multi-mots. Il est donc compréhensible que Heid (2001) reconnaisse la nécessité d'établir une directive interne concernant la distinction entre collocations et termes multi-mots dans une langue donnée. Il le fait en identifiant d’abord des modèles collocationnels fréquents apparaissant dans les langues indo-européennes, et en classant ces modèles selon la catégorie de partie du discours à laquelle appartiennent les deux éléments lexicaux composant la collocation. En utilisant la structure de ces modèles de collocation récurrents comme base, il tente de formuler une ligne directrice interne et spécifique à la langue afin de faire la distinction entre de simples modèles de collocation et de véritables termes multi-mots. Les catégories syntaxiques qu'il distingue pour les langues indo-européennes sont les suivantes : (a) nom + verbe, (b) nom + adjectif, (c) nom + nom, (d) verbe + adverbe, et (e) adjectif + adverbe. À des fins terminologiques, seules les trois premières catégories (a)–(c) semblent être d'importance, puisqu'elles sont beaucoup plus fréquentes dans les langues de domaine spécialisé que (d) et (e).

En se référant spécifiquement à l'allemand, Heid (2001: 791) évoque la possibilité de classer les collocations nom-adjectif désignant des sous-types comme des termes multi-mots, et les collocations nom-verbe simplement comme des propriétés combinatoires du terme nominal. Il utilise les collocations de type nom-adjectif suivantes tirées de la littérature d'entretien pour les automobiles comme exemples illustratifs:

(a) pneumatische Leuchtweitenregulierung, (b) elektrische Leuchtweitenregulierung, and (c) automatische Leuchtweitenregulierung.

Ces combinaisons sont considérées comme des collocations adjectif-nom désignant des sous-types et chacune devrait donc être considérée comme un terme à plusieurs mots. Les adjectifs pneumatische 'pneumatique', elektrische 'électrique' et automatische 'automatique' désignent des sous-types de Leuchtweitenregulierung 'régulation de la portée lumineuse' en ce sens qu'ils définissent ou décrivent différents types de régulation de la portée lumineuse. Une collocation nom-verbe telle que Parameter festlegen 'fixer un paramètre' (Heid 2001: 790) ne serait alors pas considérée comme un terme multi-mots — festlegen 'fixer' serait simplement considéré comme une propriété combinatoire du terme Parameter 'paramètre'.

## Lignes directrices internes pour le Sotho du Nord

Le point qui doit être souligné à ce stade est qu'aucune tentative n'a été faite jusqu'à présent pour formuler des directives internes pour le Sotho du Nord qui permettraient aux terminologues de distinguer les simples collocations des termes multi-mots. Étant donné que ces lignes directrices internes dépendent de la structure des collocations fréquentes, une enquête préliminaire a été effectuée en utilisant Concord afin d'identifier les modèles de collocations typiques que l'on trouve dans les lignes de concordance du sotho du Nord. (Notez que c'est seulement à ce niveau que Sewangi (2000, 2001), voir par. 5.1, commence à utiliser la puissance des corpus swahili balisés qu’il avait à sa disposition. Dans son approche, un "programme de correspondance de modèles" extrait semi-automatiquement des termes multi-mots potentiels, en utilisant des modèles de formation de termes prédéfinis.)

Au sein de WST, une concordance peut être établie à partir d'une liste KeyWord ou d'une liste WordList. Le résultat d'une telle requête peut ensuite être trié de multiples façons afin de faire émerger différents schémas de collocation. Dans le cas de l'anglais, le tri du résultat à gauche met en évidence des schémas modificateur-tête où le terme mère est la tête, par exemple verbe à l'infinitif, verbe singulier, verbe transitif, etc., tandis que le tri à droite donne des schémas modificateur-tête dans lesquels le terme mère est le modificateur, par exemple syntagme verbal, racine verbale, etc. Ces modèles sont spécifiques à la langue et devront être formulés pour toute langue particulière dans laquelle une telle enquête doit être effectuée.

Aux fins de la discussion actuelle, le terme mantšu « mots », qui figure en haut à la fois dans la liste KeyWord ordonnée par keyness et dans la liste WordList ordonnée par fréquence, peut être utilisé comme terme de recherche. Concord affiche 392 lignes de concordance pour mantšu. En triant vers la gauche (tri primaire sur L1, c'est-à-dire première position à gauche de l'élément recherché, et tri secondaire sur L2, c'est-à-dire deuxième position à gauche), deux modèles typiques peuvent être identifiés. Le modèle qui se produit le plus fréquemment est le modèle nom-déterminant, dans lequel l'élément de recherche mantšu est le noyau du déterminant. Comparez les exemples présentés en (6), tirés de Concord.

(6) Modèle nom-déterminant, l'élément de recherche étant le noyau du déterminant

p19-01.png

Le deuxième modèle le plus fréquent est le modèle verbe-nom dans lequel l'élément de recherche apparaît généralement comme l'objet d'un verbe. Des exemples sont présentés en (7).

(7) Modèle verbe-nom, avec l'élément recherché typiquement comme objet d'un verbe

p19-02.png

Lorsque le tri a lieu à droite du mot de recherche, le schéma typique qui émerge est à nouveau un schéma nom-déterminant, mais dans ce cas, l'élément de recherche forme le noyau de la partie nominale de la combinaison. Cela peut être vu à partir des exemples en (8).

(8) Modèle nom-déterminant, l'élément de recherche étant le noyau de la partie nominale

p19-03.png

Un modèle qui se produit également fréquemment est le modèle nom-verbe, mais dans ce cas, le terme de recherche apparaît comme le sujet du verbe. Comparez (9) à cet égard.

(9) Modèle substantif-verbe, avec l'élément recherché typiquement comme sujet d'un verbe

p19-04.png

En ce qui concerne le Northern Sotho, les principes concernant le statut de terme de certaines combinaisons collocationnelles tels que formulés par Heid, impliqueraient par exemple que les collocations lediri la modirišopego 'verbe indicatif', lediri la modirišopegotlhaodi 'verbe participial / situatif' et lediri la modirišogore 'verbe subjonctif' devraient toutes être considérées comme des termes multi-mots, puisque la fonction des déterminants la modirišopego, la modirišopegotlhaodi, etc. est similaire à celle des adjectifs cités dans l'exemple de Heid, c'est-à-dire de désigner des sous-types de lediri. Un principe général pour le sotho du nord pourrait donc être de considérer les collocations nom-déterminant désignant un sous-type comme des termes à plusieurs mots, à condition bien sûr que ces collocations répondent également à l'exigence de se référer à un concept indépendant. Une telle approche semble avoir du sens d'un point de vue théorique, mais les implications pratiques qu'elle aurait pour la compilation à grande échelle d'une liste de terminologie et/ou d'un dictionnaire de LSP restent à voir.

Si le principe de considérer les collocations nom-verbe comme des propriétés combinatoires du nom est appliqué à l'une des collocations trouvées pour lediri, à savoir lediri le tšwelela … 'un/le verbe génère...', cela impliquerait que cette combinaison ne devrait donc pas être considérée comme un terme multi-mots, ce qui semble raisonnable. On pourrait cependant supposer que dans un dictionnaire sur les termes linguistiques, la combinaison fréquente de lediri'verbe' et tšwelela 'générer' devrait d'une manière ou d'une autre se refléter dans l'article de lediri. Cet argument est davantage étayé par l'analyse statistique des collocatifs, qui peut être effectuée de manière computationnelle à partir de la concordance donnée pour tout terme de recherche. L'analyse statistique des collocatifs donne une indication de la signification de certains éléments apparaissant dans un intervalle ou horizon spécifié du terme nodal. Un calcul des collocatifs de lediri 'verbe' indique que le verbe tšwelela 'générer' est le verbe qui apparaît le plus souvent (26 fois) comme collocatif du nom lediri. Par conséquent, même si la combinaison lediri le tšwelela … 'un/le verbe génère...' ne peut pas être considérée comme un terme multi-mots, il est clair qu'elle devrait être traitée dans une liste terminologique plus détaillée et/ou un dictionnaire LSP, soit comme une propriété combinatoire du nom, soit, alternativement, utilisée dans un exemple explicatif dans le traitement microstructural du nom spécifique.

Il convient toutefois de garder à l'esprit que les deux lignes directrices formulées ci-dessus, à savoir de considérer les collocations nom-déterminant désignant un sous-type comme des termes multi-mots potentiels et les collocations nom-verbe comme des propriétés combinatoires du nom en sotho du nord, doivent à ce stade être considérées comme des suggestions, puisque la formulation de telles lignes directrices présuppose une étude approfondie de la structure linguistique des collocations en sotho du nord — une entreprise qui dépasse le cadre du présent article.

## Génération semi-automatique de termes multi-mots (composés)

Les résultats de la discussion ci-dessus peuvent maintenant être utilisés pour générer semi-automatiquement des termes multi-mots au moyen de lignes KWIC où le nœud est un terme mono-mot. Rappelons que pour la génération de termes à mot unique (composés) (par. 5.1.4), les radicaux / racines des 25 termes mères KeyWord uniques les plus élevés ont été utilisés. Ces mêmes 25 termes mères peuvent maintenant fonctionner comme termes nœuds pour les lignes KWIC. À des fins de comparaison, les résultats sont également présentés en (4) ci-dessus.

De (4), on voit que, comparé aux divers termes multi-mots générés par les listes de mots-clés KeyWord, les 25 termes mères ont généré 7 termes multi-mots qui avaient également été marqués manuellement, mais en plus également 16 termes multi-mots qui avaient été manqués manuellement (et qui n'avaient pas été repérés par KeyWord non plus). Ensemble, KeyWord et Concord pour les 25 principaux termes mères uniques à un mot, génèrent ainsi respectivement 22 + 8 et 7 + 16 termes multi-mots, soit 53 termes en tout. Avec un benchmark de 41 + 8 + 16 = 65, cela signifie que 82% des termes multi-mots (connus à ce jour) ont été extraits semi-automatiquement.

## 5.2.4. Groupes

Si l'on garde à l'esprit que les mots multi-termes sont les plus difficiles à retrouver, un rappel de 82% semble exceptionnel. Néanmoins, outre l'étude infructueuse des rangs supérieurs multi-mots d'une part, et l'étude très réussie de KeyWord et Concord d'autre part, une quatrième approche pour extraire encore plus de multi-mots a été expérimentée, à savoir la fonction Cluster. Dans les mots de Scott (1999: WST help):

Les clusters sont des mots qui se retrouvent à plusieurs reprises les uns en compagnie des autres. Ils représentent une relation plus étroite que les collocatifs, plus comme des groupes ou des phrases (mais je les appelle clusters car ces termes ont déjà des usages en grammaire).

Les clusters peuvent être identifiés à partir d'une liste de mots ou d'une concordance, la différence étant que Concord ne traite que les lignes de concordance, alors que WordList traite des textes entiers. Comme nous nous intéressons principalement aux clusters contenant l'élément de recherche lui-même, nous avons opté pour les clusters dans Concord. Les groupes de 2, 3, 4 et 5 mots pour chacun des 25 premiers mots-clés uniques ont été calculés. Le résultat de cette procédure de regroupement a été vraiment surprenant, car 7 termes multi-mots supplémentaires, présentés en (10), ont été extraits.

(10) Generation of extra multi-word linguistic terms with the Cluster function (extra = not marked manually, and not found with KeyWord nor KWIC lines) mmoledišwa ka botee second person singular peakanyo ya mantšu arrangement of words, word arrangement popego ya lediri morphology of the verb, verbal morphology tlhalošo ya lefoko sentence meaning tlhalošo ya lentšu word meaning tlhalošotheo ya lefoko basic sentence meaning tumanoši ya mafelelo ya lediri verbal ending (lit. final vowel of the verb)

Aucun des termes multi-mots listés dans (10) n'avait été marqué lors du passage manuel, ni n'avait été repéré avec KeyWord ou l'étude des lignes KWIC. Avec ces 7 extras, le rappel pour les termes multi-mots devient 60 sur 72, ce qui signifie donc que pas moins de 83% des termes multi-mots ont été extraits semi-automatiquement!

6. Perspectives: Extraction manuelle versus extraction semi-automatique de la terminologie

Un résultat très significatif de la recherche présentée ci-dessus est le fait que plus de la moitié des termes multi-mots identifiés par des moyens computationnels (8 + 16 + 7 = 31, sur 60) ont été négligés lors du processus d'excerption manuelle. L'excerption manuelle des termes multi-mots mérite donc une discussion plus approfondie. L'identification des termes composés de plusieurs mots est une question problématique pour les terminologues, car le statut terminologique des unités composées de plusieurs mots n'est pas toujours clair. 9 Le processus d’extraction manuelle des termes est soumis à l’influence d’un certain nombre de facteurs, et à juste titre. Selon les principes de bonne pratique terminologique, l'excerption de termes ne peut se faire sans tenir compte des questions pratiques telles que, entre autres, l'utilisateur cible potentiel et les connaissances encyclopédiques de cet utilisateur concernant le domaine spécifique. En tenant compte de l'utilisateur cible, le terminologue pourrait arguer que la signification conceptuelle d'une unité multi-mots peut être dérivée de la signification de ses parties constitutives et qu'il est donc inutile de lister l'unité particulière comme un terme. Pour un utilisateur cible différent, le terminologue peut juger nécessaire d'énumérer l'unité multi-mots comme un terme. Une valeur inattendue, et certainement sous-estimée, de l'extraction computationnelle de termes semble donc résider dans sa capacité à identifier des candidats termes. En tenant compte de toutes les informations pertinentes concernant l'utilisateur cible, etc., le terminologue peut alors prendre une décision éclairée quant à savoir si une unité multi-mots particulière doit être incluse comme un terme multi-mots ou non.

En dehors des recherches rapportées ci-dessus, des expériences ont également été menées avec d'autres concepts introduits par Scott (1997), à savoir les mots clés clés (c'est-à-dire des éléments qui sont clés dans de nombreux textes), les associés (c'est-à-dire des éléments qui sont clés dans les mêmes textes qu'un mot clé clé donné), et les amas (c'est-à-dire des associés co-occurrents). Avec ces concepts (et leurs implémentations computationnelles) nous espérions pouvoir regrouper automatiquement des termes en sous-domaines. Jusqu'à présent, toutefois, les résultats de ces tentatives n'ont pas été satisfaisants.

7. Conclusion

L’objectif principal de cet article était de découvrir si l’extraction semi-automatique de la terminologie à partir de textes courants non balisés et non marqués au moyen de logiciels de requête de corpus de base serait réalisable pour les langues africaines. Afin de répondre à cette question, une étude de cas complète a été entreprise autour des textes linguistiques du Sotho du Nord. Après comparaison du résultat manuel avec les résultats informatiques, il a été constaté que 74% des termes linguistiques à un seul mot, et un étonnant 83% des termes linguistiques à plusieurs mots pouvaient en effet être extraits semi-automatiquement. Ces chiffres élevés ont été obtenus essentiellement avec seulement trois outils logiciels: WordList, KeyWord et Concord, tous faisant partie de WordSmith Tools (Scott 1999). Sur la base de cette étude de cas, on est donc tenu de conclure que l'extraction semi-automatique des termes pour les langues africaines est en effet une entreprise viable.

Il a également été souligné que les êtres humains resteront toujours les juges finaux dans toute activité terminologique, que cette démarche soit manuelle ou computationnelle. Les termes proposés par le logiciel devront toujours être examinés par le terminologue. Inversement, cependant, la recherche a révélé, de manière plutôt surprenante, que le logiciel peut isoler des termes potentiels et obliger le terminologue à examiner le statut des termes de façons moins évidentes lorsqu'il parcourt manuellement le texte courant. Cela s'est avéré particulièrement valable pour les termes multi-mots, car plus de 40 % des termes linguistiques multi-mots ont apparemment été manqués lors de l'excerption manuelle. Vu sous cet angle, l’extraction semi-automatique de termes pour les langues africaines est non seulement viable, mais même cruciale pour contrer les inévitables erreurs humaines.

Enfin, au début de cet article, nous avons souligné qu'une approche terminographique de la terminologie permettrait la gestion informatique de la terminologie. La terminographie, qu'elle soit menée manuellement ou de manière computationnelle, a toujours pour objectif final la création d'une liste de terminologie, d'une banque de termes ou d'un dictionnaire à des fins spécialisées. Les différents résultats de la recherche présentée dans cet article sont donc résumés dans un petit lexique de domaine spécialisé. Ce lexique est la Terminologie de linguistique présentée en annexe, dans laquelle tous les termes qui ont été récupérés dans l'étude actuelle sont répertoriés par ordre alphabétique et sous leur forme lemmatisée. En outre, les termes linguistiques qui ont été extraits uniquement manuellement sont précédés de 📄, ceux qui ont été extraits uniquement de manière computationnelle sont précédés de 💻, et ceux qui ont été récupérés à la fois manuellement et de manière computationnelle sont marqués de ☯. Il y en a respectivement 98, 50 et 187. Cela signifie que, sur les 335 termes lemmatisés, 285, soit 85 %, ont été extraits manuellement, et 237, soit 71 %, ont été extraits par voie computationnelle. La différence entre les deux approches (14 %) est inférieure au nombre d'éléments non récupérés dans l'une ou l'autre approche. On peut donc affirmer sans aucun doute que, lorsqu'on examine le produit final, l'extraction semi-automatique de la terminologie pour et dans les langues africaines constitue bel et bien une entreprise qui vaut la peine d'être entreprise.

## Notes de fin

1. Étant donné que cet article est soumis pour publication dans une revue sud-africaine, la sensibilité nécessaire en ce qui concerne le terme « langues bantoues » est exercée dans notre choix d'utiliser le terme langues africaines. Gardez à l'esprit, cependant, que ce dernier inclut plus que la seule « famille de langues bantoues ».

2. Des corpus de langues générales pour toutes les langues sud-africaines ont en effet été construits au Département des langues africaines de l'Université de Pretoria. Les tailles de ces corpus sont en constante évolution. Pour les derniers développements, nous aimerions donc renvoyer le lecteur à la page d'accueil d'ELC for ALL (Electronic Corpora for African-Language Linguistics): http://www.up.ac.za/academic/libarts/afrilang/elcforall.htm

3. Pour plus d'informations sur WordSmith Tools, nous renvoyons le lecteur à la page d'accueil de Mike Scott, créateur du logiciel: http://www.lexically.net (ou bien: http://www.liv.ac.uk/~ms2928).

4. Le terme 'keyness' reste lui aussi indéfini. Scott et Thompson (2001a : 109) déclarent plutôt vaguement que « [l]a keyness se rapporte à la fréquence de certains éléments lexicaux au sein d'un texte par rapport à leur fréquence dans un corpus de référence ». Malheureusement, même sous la tête-

En ce qui concerne la «définition de la keyness» dans la section d'aide de WST (Scott 1999), ce sont les «mots clés» qui sont discutés et non la «keyness».

5. Le texte sur le nouveau blason sud-africain peut être trouvé à l'adresse : http://www.gov.za/symbols/coa_sepedi.htm

6. À cet égard, comparer Prinsloo et De Schryver (2001) qui traite longuement des questions de stabilité du corpus, en faisant particulièrement référence au sotho du Nord et au tsonga.

7. L'orthographe de l'adjectif seswa est incorrecte dans le texte CoA. L'orthographe correcte est sefsa, mais nous avons choisi de conserver l'orthographe telle qu'elle apparaît sur la page web citée. Il en va de même pour leswa qui devrait être lefsa.

8. En raison de la morphologie du sotho du Nord, l'accord du sujet et/ou le démonstratif se, qui se réfère à sefoka « armoiries », est également extrait par KeyWord mais n'apparaît bien sûr pas tel quel dans la paraphrase en anglais.

9. Cela est bien sûr également vrai pour les termes composés d'un seul mot, mais dans ce cas particulier, la correspondance relativement élevée entre les termes composés d'un seul mot extraits manuellement et ceux extraits par des moyens semi-automatiques, indique que l'identification manuelle des termes composés d'un seul mot est moins problématique pour les terminologues.

## Notes

* Une version antérieure de cet article a été présentée à la septième Conférence internationale de l'Association africaine de lexicographie, organisée par l'Unité de dictionnaire pour l'anglais sud-africain, Université Rhodes, Grahamstown, 8-10 juillet 2002.

## Références

Ahmad, Khurshid and Margaret Rogers. 2001. Corpus Linguistics and Terminology Extraction. Wright, Sue Ellen and Gerhard Budin (Eds.). 2001: 725-760.

Alberts, Mariëtta. 2000. Terminology Management at the National Language Service. Lexikos 10: 234-251.

De Schryver, Gilles-Maurice and B. Lepota. 2001. The Lexicographic Treatment of Days in Sepedi, or When Mother-Tongue Intuition Fails. Lexikos 11: 1-37.

De Schryver, Gilles-Maurice and D.J. Prinsloo. 2000. Electronic Corpora as a Basis for the Compilation of African-language Dictionaries, Part 1: The Macrostructure. South African Journal of African Languages 20(4): 291-309.

Dunning, Ted. 1993. Accurate Methods for the Statistics of Surprise and Coincidence. Computational Linguistics 19(1): 61-74.

Heid, Ulrich. 2001. Collocations in Sublanguage Texts: Extraction from Corpora. Wright, Sue Ellen and Gerhard Budin (Eds.). 2001: 788-808.

Hurskainen, Arvi. 1992. A Two-Level Computer Formalism for the Analysis of Bantu Morphology. An Application to Swahili. Nordic Journal of African Studies 1(1): 87-122.

Hurskainen, Arvi. 1995. Information Retrieval and Two-directional Word Formation. Nordic Journal of African Studies 4(2): 81-92.

Hurskainen, Arvi. 1996. Disambiguation of Morphological Analysis in Bantu Languages. COLING-96. The 16th International Conference on Computational Linguistics, Center for Sprogteknologi, Copenhagen, Denmark, August 5–9, 1996. Proceedings, Volume 1: 568-573.

Hurskainen, Arvi. 1999. SALAMA. Swahili Language Manager. Nordic Journal of African Studies 8(2): 139-157.

Hurskainen, Arvi and Riikka Halme. 2001. Mapping between Disjoining and Conjoining Writing Systems in Bantu Languages: Implementation on Kwanyama. Nordic Journal of African Studies 10(3): 399-414.

Prinsloo, D.J. and Gilles-Maurice de Schryver. 2001. Monitoring the Stability of a Growing Organic Corpus, with Special Reference to Sepedi and Xitsonga. Dictionaries: Journal of the Dictionary Society of North America 22: 85-129.

Sager, Juan C. 1990. A Practical Course in Terminology Processing. Amsterdam: John Benjamins.

Scott, Mike. 1997. PC Analysis of Key Words — and Key Key Words. System 25(1): 233-245.

Scott, Mike. 1997a. The Right Word in the Right Place: Key Word Associates in Two Languages. AAA — Arbeiten aus Anglistik und Amerikanistik 22(2): 235-248.

Scott, Mike. 1999. WordSmith Tools version 3. Oxford: Oxford University Press. See for this software also: http://www.lexically.net/wordsmith/index.html.

Scott, Mike. 2000. Reverberations of an Echo. Lewandowska-Tomaszczyk, Barbara and Patrick J. Melia (Eds.). 2000. PALC'99: Practical Applications in Language Corpora. Papers from the International Conference at the University of Lodz, 15–18 April 1999: 49-65. Lodz Studies in Language 1. Frankfurt am Main: Peter Lang.

Scott, Mike. 2000a. Focusing on the Text and its Key Words. Burnard, Lou and Tony McEnery (Eds.). 2000. Rethinking Language Pedagogy from a Corpus Perspective. Papers from the Third International Conference on Teaching and Language Corpora: 103-121. Lodz Studies in Language 2. Frankfurt am Main: Peter Lang.

Scott, Mike. 2001 Mapping Key Words to problem and solution. Scott, Mike and Geoff Thompson (Eds.). 2001: 109-127.

Scott, Mike and Geoff Thompson (Eds.). 2001. Patterns of Text: In Honour of Michael Hoey. Amsterdam: John Benjamins.

Scott, Mike and Geoff Thompson. 2001a. Editors' Introduction. Scott, Mike and Geoff Thompson (Eds.). 2001: 109-110.

Sewangi, Seleman S. 2000. Tapping the Neglected Resource in Kiswahili Terminology: Automatic Compilation of the Domain-Specific Terms from Corpus. Nordic Journal of African Studies 9(2): 60-84.

Sewangi, Seleman S. 2001. Computer-assisted Extraction of Terms in Specific Domains: The Case of Swahili. Academic Dissertation, December 2001. Helsinki: University of Helsinki, Faculty of Arts, Institute of Asian and African Studies. Also available at: http://ethesis.helsinki.fi/julkaisut/hum/aasia/vk/sewangi/.

Strehlow, Richard A. 2001. The Role of Terminology in Retrieving Information. Wright, Sue Ellen and Gerhard Budin (Eds.). 2001: 426-441.

Wright, Sue Ellen and Gerhard Budin (Eds.). 2001. Handbook of Terminology Management. Volume 2. Application-Oriented Terminology Management. Amsterdam: John Benjamins.

## Annexe: Terminologie linguistique extraite manuellement et/ou semi-automatiquement

p26-01.png

p26-02.png

☯ = récupéré à la fois manuellement et par calcul
x/y = genre (classe singulier et pluriel) du nom
v. = verbe

Ö = référence croisée à un ou plusieurs synonyme(s) et/ou variante(s)

## A

p26-03.png

☯ amana v. se rapporter

B

☯ position 14/6 boemo

p26-04.png

☯ boemotheo 14/6 basic position Öboemo bja motheo

p26-05.png

☯ boinaganelo 14/6 conscience, imagination, pré-connaissance

p26-06.png

p26-07.png

D

☯ deiktiki 9/- déictique

F

☯ fonetiki 9/- phonétique

☯ fonolotši 9/- phonologie

G

p26-08.png

H

p26-09.png

p26-10.png

☯ hlogoina 9/10 préfixe nominal, préfixe de nom Öhlogo ya leina

p26-11.png

K

p26-12.png

☯ kamano 9/10 (inter)relation

☯ kamanotlhalošo 9/10 relation sémantique

p26-13.png

☯ karolofoko 9/10 sentence part Ökarolo ya lefoko

p26-14.png

☯ kganetšo 9/10 negation, negative

☯ kgatelelo 9/10 accentuation

p26-15.png

p26-16.png

☯ kgokagano 9/10 discours

☯ kgokagano ka go ngwala 9/10 written discourse

☯ kgokagano ka molomo 9/10 spoken / oral discourse

p26-17.png

p26-18.png

p26-19.png

p26-20.png

p26-21.png

p26-22.png

p26-23.png

p26-24.png

p26-25.png

p26-26.png

☯ kutudiri 9/10 radical du verbe Ökutu ya lediri

☯ kwagatšo 9/10 production sonore

☯ kwana v. s'accorder

p26-27.png

p26-28.png

p27-01.png

p28-01.png

p29-01.png

p30-01.png

p31-01.png
