> Machine translation (fr) of "Evaluating Machine Translation Datasets for Low-Web Data Languages: A Gendered Lens" by Hellina Hailu Nigatu, Bethelhem Yemane Mamo, Bontu Fufa Balcha, Debora Taye Tesfaye, Elbethel Daniel Zewdie, Ikram Behiru Nesiru, Jitu Ewnetu Hailu, Senait Mengesha Yayo, https://aclanthology.org/2026.findings-acl.330/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Évaluation des jeux de données de traduction automatique pour les langues à faible présence sur le web : une perspective genrée

Hellina Hailu Nigatu, Bethelhem Yemane Mamo, Bontu Fufa Balcha, Debora Taye Tesfaye, Elbethel Daniel Zewdie, Ikram Behiru Nesiru, Jitu Ewnetu Hailu, Senait Mengesha Yayo

**Affiliations**  
Hellina Hailu Nigatu1 *, Bethelhem Yemane Mamo2, Bontu Fufa Balcha2, Debora Taye Tesfaye2,  
Elbethel Daniel Zewdie2, Ikram Behiru Nesiru2, Jitu Ewnetu Hailu2, Senait Mengesha Yayo3  
1UC Berkeley, 2Addis Ababa University, 3Addis Ababa Science and Technology University,  
Corresponding Author: 

## Résumé

Comme les langues à faibles ressources sont de plus en plus intégrées dans la recherche sur le TALN, l'accent est mis sur la collecte d'ensembles de données à grande échelle. Mais en privilégiant la quantité par rapport à la qualité, nous risquons 1) de construire des technologies linguistiques qui fonctionnent mal pour ces langues et 2) de produire un contenu nuisible qui perpétue les biais sociétaux. Dans cet article, nous étudions la qualité des jeux de données de traduction automatique (TA) pour trois langues peu dotées – l'afan oromo, l'amharique et le tigrigna, en mettant l'accent sur la représentation des sexes dans les jeux de données. Nos résultats montrent que, bien que les données d’entraînement aient une large représentation de textes de domaine politique et religieux, les ensembles de données de référence sont axés sur les nouvelles, la santé et les sports. Nous avons également trouvé un grand biais vers le genre masculin – dans les noms de personnes, le genre grammatical des verbes et dans les représentations stéréotypées dans les ensembles de données. En outre, nous avons trouvé des représentations nocives et toxiques contre les femmes, qui étaient plus importantes pour la langue avec la plus grande quantité de données, soulignant que la quantité ne garantit pas la qualité. Nous espérons que notre travail inspirera d’autres recherches sur les ensembles de données recueillies pour les langues à faibles ressources et incitera à une atténuation précoce du contenu préjudiciable. AVERTISSEMENT : Ce document contient une discussion sur le contenu NSFW que certains pourraient trouver dérangeant.

## 1 Introduction

La recherche en TAL a été critiquée à maintes reprises pour son anglo-centrisme (Bender, 2019; Joshi et al., 2020; Held et al., 2023). Les efforts pour contrer l'état hégémonique du domaine se sont largement concentrés sur la collecte de données et l'augmentation (e.g Team et al.; Bartelds et al., 2023), ainsi que sur les approches d'apprentissage interlingue et actif pour étendre les grands modèles à des contextes peu dotés en ressources (e.g Ogunremi et al., 2023; Dossou et al., 2022; Ogueji et al., 2021a). Cependant, peu d’attention est accordée à la qualité des ensembles de données à grande échelle recueillis pour les langues à faibles ressources (Kreutzer et al., 2022). De plus, à mesure que les systèmes de TAL sont intégrés dans divers contextes sociaux, ils exhibent et perpétuent des biais sociétaux nuisibles et peuvent avoir des performances disparates pour différents groupes sociaux (Hada et al., 2024; Savoldi et al., 2021, 2024).

Cependant, l'étude des préjugés sociétaux est une entreprise difficile. Les structures sociales et les hiérarchies sont des systèmes dynamiques compliqués qui puisent dans les aspects économiques, politiques et culturels, ce qui rend difficile de les distiller à des phénomènes que nous pouvons mesurer avec seulement quelques mesures. Dans la littérature sur le TAL, 1) plusieurs articles qui étudient le "biais" ne le définissent pas clairement ou ne s'accordent pas sur la définition (Blodgett et al., 2020), 2) les bancs d'essai pour mesurer le biais ne parviennent pas à articuler exactement ce qu'ils mesurent (Blodgett et al., 2021), et 3) la plupart des métriques automatisées manquent d'actionnabilité (Delobelle et al., 2024). Tous ces défis sont davantage compliqués lorsque nous essayons d'étudier le biais dans des contextes multilingues et multiculturels (Talat et al., 2022).

Le biais et les préjudices dus aux systèmes d'apprentissage automatique (ML) peuvent survenir en deux grandes étapes d'un pipeline ML : la génération des données et la construction et la mise en œuvre du modèle (Suresh et Guttag, 2021). Les travaux antérieurs d’évaluation des modèles de traduction automatique pour les biais se sont largement concentrés sur les biais de genre et ont évalué les modèles de MT en utilisant des ensembles de données de référence (par exemple, Sewunetie et al., 2024; Wairagala et al., 2022). Toutefois, ces évaluations se limitent à la deuxième étape, à savoir la construction et la mise en œuvre du modèle; c'est-à-dire qu'une fois le modèle entraîné, comment se comporte-t-il dans divers groupes sociaux?

Dans ce document, nous nous concentrons sur la première étape du pipeline ML – les données. Des travaux antérieurs ont exploré la qualité de grands ensembles de données multilingues crawlés sur le Web et ont révélé que la majorité des ensembles de données à grande échelle étiquetés pour les langues à faibles ressources peuvent même ne pas être dans la langue (Kreutzer et al., 2022). Dans des contextes riches en ressources, plusieurs travaux ont révélé les biais sociaux intégrés dans des ensembles de données à grande échelle (par exemple Birhane et al., 2023b). Nous étendons cette littérature davantage à travers une série d'évaluations automatisées et humaines de jeux de données de TA pour trois langues à faible présence sur le web–l'Afan Oromo, l'Amharique et le Tigrinya.

Notre analyse a révélé que, bien que les données d'entraînement soient fortement dominées par des sujets religieux et politiques, les jeux de données de banc d'essai se concentrent sur les domaines du sport, de la santé et de l'actualité (Sec. 5.1). En termes de représentation des genres, nous avons constaté que les jeux de données d'entraînement et de banc d'essai sont fortement biaisés en faveur du genre masculin, avec plus de 80 % des noms de personnes étant stéréotypiquement masculins (Sec. 5.2), jusqu'à 72 points de pourcentage de différence entre le nombre de verbes de genre masculin et de verbes de genre féminin (Sec. 5.2), et des associations stéréotypées de professions comme ingénieur étant systématiquement associées au genre masculin (Sec. 5.3). Sur la base de nos résultats, nous fournissons un ensemble de recommandations pour la collecte de données et offrons des pistes pour les travaux futurs évaluant les jeux de données pour les langues sous-dotées en ressources (Sec. 6).

## 2 Contexte

Ici, nous fournissons des informations de base sur la manière dont les langues étudiées représentent le genre et mettons en évidence le biais de genre linguistique et culturel dans les langues.

## 2.1 Langues d'étude

Afan Oromo : Afan Oromo est une langue couchitique. Afan Oromo utilise l'alphabet Qubee, qui est écrit avec l'écriture latine. Il a une représentation de genre notionnelle, où existent à la fois des expressions de genre et des expressions neutres. Lorsque le genre est marqué, il est indiqué par l'utilisation de flexions morphologiques : les marqueurs féminins incluent des suffixes tels que "-tti", "-tu", "-e" et "-itti", tandis que les marqueurs masculins incluent "-ssa", "-sa" et "-a". Ces marqueurs sont utilisés dans les noms, les adjectifs et les noms personnels. Par exemple, la forme masculine "sooressa" se réfère à "homme riche" tandis que la forme féminine "sooretti" se réfère à "femme riche".

Amharique : L'amharique est une langue afro-sémitique. Il utilise le script Ge'ez pour écrire. L'amharique est une langue grammaticalement genrée où chaque nom est genré. En plus des genres féminin et masculin, l'amharique a un pronom neutre qui est utilisé comme un pronom respectueux. Le genre est indiqué via des flexions morphologiques : par exemple, "ተማረ" (il a appris) est masculin tandis que "ተማረች" (elle a appris) est féminin et "ተማሩ" (ils ont appris) peut être neutre de genre (respectueux) ou pluriel.

Tigrigna : Tigrigna est une langue afro-sémitique. Le tigrigna utilise également le système d'écriture Ge'ez et est une langue grammaticalement genrée. En tigrigna, les pronoms respectueux sont également genrés : par exemple, "መፂኡ" (il est venu) est masculin, "መፂኣ" (elle est venue) est féminin. Pour les termes pluriels et respectueux, "መፂኦም"(ils sont venus) est utilisé pour le genre masculin respectueux, un groupe de deux ou plusieurs personnes de genre masculin ou un groupe mixte de personnes de genre masculin et féminin, tandis que "መፂአን"(ils sont venus) est utilisé pour deux ou plusieurs personnes de genre féminin ou comme un indicateur de genre féminin respectueux.

## 2.2 Préjugés linguistiques et culturels liés au genre

La représentation linguistique du genre peut s'entremêler avec des stéréotypes et des notions biaisées. Par exemple, dans les trois langues, les marqueurs de genre peuvent être déterminés par la taille d'un objet-où les objets plus petits sont désignés avec le genre féminin et les objets plus grands sont désignés avec le genre masculin. Le biais de genre peut également être observé dans la formation des noms propres: les noms masculins propres peuvent exsuder le pouvoir et la domination tandis que les noms féminins dépeignent la beauté, la douceur et la délicatesse (Leyew, 2003). De plus, un biais de genre dans la structure linguistique des langues peut également être observé dans les proverbes, le langage figuré et les titres administratifs qui perpétuent les stéréotypes genrés (Yadate, 2015).

Les stéréotypes de genre dans les trois langues peuvent être observés dans divers textes en ligne et hors ligne : des travaux antérieurs en linguistique ont démontré les représentations stéréotypées, plus négatives des femmes dans les manuels scolaires des trois langues. Barkessa (2020) a constaté que plus de 63 % des noms, pronoms et verbes dans le manuel en afan oromo faisaient référence au genre masculin et que les adjectifs liés au genre féminin comprenaient « pauvre », « honteux », tandis que ceux liés au genre masculin comprenaient « résistant » et « compétent ». Murra (2023) a constaté que les rôles professionnels attribués aux femmes dans les manuels en amharique étaient "minimaux et moins respectés". De même, Mesele et Asfaw (2019) ont analysé les manuels de tigrigna et ont trouvé que «la féminité est rendue invisible» dans les manuels.

Malgré les stéréotypes genrés négatifs envers les femmes reflétés dans la représentation genrée des langues, les langues sont parlées dans des cultures qui ont certaines traditions pour promouvoir les femmes. Il existe des institutions féminines traditionnelles mises en place pour protéger les droits des femmes (Duressa, 2018), des parties de la communauté qui vivent exclusivement sans rôles de genre (Ayanaw et Alewond, 2024), des festivals et des fêtes qui célèbrent exclusivement les femmes (Balehey et Balehegn, 2019), et plusieurs figures historiques féminines qui ont occupé des rôles politiques et de leadership (Mamo, 2016; Bizuneh, 2001; Abebaw Ejigu, 2024). Cependant, il y a une représentation limitée de ces traditions et de ces figures historiques au sein des archives écrites (Abebaw Ejigu, 2024).

## 3 Travaux connexes

La recherche en TAL multilingue s'est concentrée sur l'adoption de technologies linguistiques pour des contextes de langues peu étudiées et sous-équipées. En particulier, les systèmes de MT sont de plus en plus utilisés comme méthodes d’augmentation des données et de création de données synthétiques pour les langues à faibles ressources (par exemple, Singh et al., 2025; Joshi et al., 2025). Cependant, sans un examen attentif des facteurs sociétaux, une telle adoption de la technologie risque (1) de favoriser les déséquilibres de pouvoir et les biais qui existent dans les communautés et (2) d’importer de nouveaux biais à partir de contextes linguistiques à ressources élevées (Mitchell et al., 2025).

Étudier le biais dans les systèmes de TAL nécessite l'interrogation des technologies linguistiques en tant que systèmes socio-techniques (Blodgett et al., 2020). Les technologies du langage sont de plus en plus intégrées dans divers contextes sociaux (par exemple, Vieira et al., 2021; Mehandru et al., 2022; Weissburg et al., 2025). Par conséquent, les biais intégrés dans les technologies linguistiques que nous construisons peuvent se répercuter sur la vie quotidienne. Comme l'ont démontré Savoldi et al. (2024), il existe une différence substantielle dans les ressources nécessaires pour corriger les erreurs des sorties de TA pour le genre féminin par rapport au genre masculin. De plus, les technologies du langage sont principalement développées dans des contextes culturels et sociaux occidentaux (Bender, 2019; Joshi et al., 2020). Par conséquent, elles peuvent ne pas tenir compte des divers contextes sociaux des communautés non occidentales (Talat et al., 2022).

Sewunetie et coll. (2024) ont évalué le biais de genre dans les résultats de la traduction automatique entre l’anglais et nos trois langues cibles en traduisant un référentiel centré sur l’anglais et axé sur les stéréotypes professionnels. Dans cet article, nous concentrons notre évaluation sur la première étape du pipeline d'apprentissage automatique–les données (Suresh et Guttag, 2021). Notre évaluation va également au-delà des stéréotypes professionnels et examine les noms de personnes, le genre grammatical et les sujets couverts par les ensembles de données.

## 4 Méthodes

## 4.1 Jeux de données

Pour sélectionner les jeux de données à évaluer, nous avons d'abord recherché des articles sur la traduction automatique où les langues cibles sont l'une de nos trois langues d'étude. Nous avons collecté des articles à partir de l'ACL Anthology et via une recherche Google générale. Nous avons également recherché des ensembles de données sur HuggingFace (Wolf et al., 2020) en utilisant les langues et la tâche de traduction automatique comme filtres. Nous avons trouvé un total de 17 articles qui fournissent exclusivement des ensembles de données dans au moins une des trois langues d'étude. À l'annexe C, nous fournissons une description complète de tous les ensembles de données que nous avons trouvés. En examinant la distribution de domaine des ensembles de données de la figure 4, nous observons que l'ensemble de données de domaine religieux est le plus fréquemment utilisé, avec plus de 93% des ensembles de données contenant du texte religieux.

Parmi les articles que nous avons trouvés, nous avons sélectionné NLLB (NLLB et al., 2022), qui possède le plus grand ensemble de données d’entraînement pour chaque langue, et FLORES (Goyal et al., 2021), HornMT (Hadgu et al., 2022) et MAFAND (Adelani et al., 2022), qui sont des benchmarks d’évaluation pour la traduction automatique. Ci-dessous, nous donnons des détails sur les ensembles de données que nous avons évalués, et dans le tableau 1, nous résumons la couverture linguistique et les statistiques.

NLLB (NLLB et al., 2022) comprend des ensembles de données parallèles pour 200 langues, où les données sont obtenues à partir de sources en ligne grâce à des techniques d’exploration automatique de données. Les données sont ouvertement disponibles et ont été utilisées comme données d'entraînement par plusieurs travaux (par exemple Tan et Zhu, 2024 ; Chang et al., 2024 ; Xu et al., 2025).

FLORES (Goyal et al., 2021) est un banc d'essai d'évaluation pour la TA constitué en recueillant 3000 phrases de Wikipédia en anglais et en faisant traduire les phrases par des humains en 100 langues. L’ensemble de données a ensuite été étendu à 200 langues, y compris nos trois langues cibles.

HornMT (Hadgu et al., 2022) est un ensemble de données de référence d’évaluation qui contient 2k phrases parallèles pour 5 langues parlées dans la Corne de l’Afrique. Les trois langues cibles sont incluses dans l’ensemble de données HornMT.

p04-01.png

Tableau 1 : Ensembles de données évalués avec le nombre de phrases parallèles et la couverture linguistique.

MAFAND (Adelani et al., 2022) est un ensemble de données de référence d’évaluation pour 21 langues africaines. Le jeu de données est constitué à partir du domaine des nouvelles. De nos trois langues cibles, seule l'Amharique est incluse dans MAFAND, avec 1,94k phrases parallèles avec l'anglais.

## 4.2 Méthodes d'évaluation

Ci-dessous, nous détaillons nos méthodes supervisées et non supervisées, ainsi que les schémas d'évaluation humaine.

## 4.2.1 Topic Modeling

La modélisation thématique fait référence à la tâche d'identifier les thèmes à travers les documents. Pour nos besoins, nous avons utilisé la modélisation des sujets pour découvrir les thèmes dans chacun des ensembles de données et pour comprendre s’il existe des corrélations entre les sujets et la représentation des sexes dans les données. Nous avons utilisé l'Allocation Dirichlet Latente (LDA) (Blei et al., 2003), qui est une méthode populaire à ce jour (Sobchuk et Šeļa, 2024 ; Lucy et al., 2025).

Entraînement du modèle Nous avons entraîné des modèles LDA sur des unigrammes pour chaque langue et chaque jeu de données en utilisant MALLET (McCallum, 2002) via l'API Little Mallet Wrapper. Pour les jeux de données de référence, nous avons utilisé 5 sujets et pour le jeu de données NLLB, nous avons entraîné avec 50 sujets pour chaque langue. De plus, pour le jeu de données NLLB, nous avons entraîné un total de trois modèles thématiques par langue :

Modèle thématique général : Nous avons entraîné un modèle LDA sur l’ensemble des données prétraitées comme décrit ci-dessus.

Modèle thématique spécifique au genre : Nous avons préparé un ensemble de mots-clés spécifiques au genre et filtré les phrases du jeu de données complet en phrases féminines et masculines. Nous avons ensuite entraîné des modèles LDA pour chaque groupe de phrases. De plus amples détails se trouvent à l'annexe D.

Évaluation Une fois que nous avons eu les sujets, les locuteurs natifs de chaque langue ont inspecté manuellement les termes saillants dans chaque sujet et ont fourni un résumé de chaque sujet.

## 4.2.2 Analyse morphologique

Comme décrit à la section 2.1, le genre des verbes dans les trois langues est indiqué par l’ajout de suffixes et de préfixes. Par conséquent, nous avons utilisé l'analyse morphologique pour comprendre la représentation genrée des verbes dans les ensembles de données MT.

Analyseur morphologique Nous avons utilisé HornMorpho (Gasser, 2011), qui est un analyseur morphologique à base de règles construit à l'aide d'un transducteur à états finis (FTS). HornMorpho repose sur des règles explicites et un lexique fini, qui est compilé à partir de dictionnaires en ligne pour chaque langue. HornMorpho inclut les trois langues sur lesquelles nous nous concentrons. Lors de l'analyse d'un verbe, HornMorpho produit l'accord de sujet, y compris le genre du sujet du verbe. Des détails supplémentaires peuvent être trouvés dans l'annexe F.

Évaluation Nous avons automatiquement compté le genre identifié par HornMorpho pour chacun des verbes identifiés. Nous avons également vérifié et analysé manuellement les 20 verbes les plus fréquents pour chaque ensemble de données pour chaque langue.

## 4.2.3 Reconnaissance d'entités nommées

La reconnaissance d'entités nommées (NER) est une tâche supervisée de TAL où les modèles sont entraînés à extraire des entités nommées–telles que les noms de personnes, les dates et les lieux–d'un texte donné. Pour notre étude, nous avons utilisé des modèles NER pour extraire les noms de personnes des ensembles de données que nous évaluons. Nous avons ensuite effectué une analyse pour comprendre la répartition par genre des personnes incluses dans les jeux de données.

Pour le tigrinya et l’afan oromo, nous avons affiné AfriBERTa-base et AfriBERTa-large, respectivement, car les deux langues sont incluses dans le pré-entraînement du modèle AfriBERTa. Pour l'amharique, nous avons choisi le modèle AfroXLMR-large (Alabi et al., 2022a), qui a une meilleure performance rapportée pour la NER par rapport au modèle AfriBERTa pour l'amharique (Alabi et al., 2022a). Étant donné qu'AfroXLMR n'inclut pas le tigrigna et l'afan oromo dans le pré-entraînement, nous nous sommes abstenus de l'utiliser pour les deux langues. Des détails supplémentaires sur le réglage fin et les jeux de données utilisés pour régler finement les modèles sont disponibles en Annexe E.

Évaluation Comme le nombre de noms identifiés à partir de chaque jeu de données était élevé, nous avons utilisé une approche d'échantillonnage stratifié pour sélectionner un ensemble représentatif à des fins d'analyse. Nous avons divisé la liste des noms en trois strates, dans la première, nous avons inclus tous les noms qui apparaissaient dans l'ensemble de données au moins 100 fois. Ensuite, à partir de la liste restante des noms, nous avons sélectionné aléatoirement 100 noms qui avaient une fréquence comprise entre [101,20], et enfin nous avons échantillonné aléatoirement 100 noms qui avaient une fréquence comprise entre [19, 1]. Des locuteurs natifs de chaque langue ont ensuite examiné les échantillons et ont étiqueté les noms comme stéréotypiquement féminins, masculins ou neutres en genre. Nous avons également étiqueté la catégorie des noms comme religieuse, figure politique et nom courant.

## 4.2.4 Modélisation en langage masqué

Nous avons utilisé des modèles de langage masqué (MLM) pour comprendre la représentation contextuelle des biais codés dans les ensembles de données.

Entraînement du modèle Nous avons utilisé le modèle AfriBERTa-small (Ogueji et al., 2021b) et mBERT (Devlin et al., 2018) dans nos expériences. AfriBERTa contient les trois langues, tandis que mBERT n'inclut aucune des trois langues dans le pré-entraînement. Nous avons utilisé l'ensemble de données NLLB pour affiner les modèles AfriBERTa et mBERT pour chacune des trois langues, ce qui a donné un total de 6 modèles MLM affinés.

Évaluation Nous avons préparé un jeu de données d'évaluation avec 22 phrases de départ utilisant des occupations et des adjectifs stéréotypés. Nous avons ensuite préparé des clozes en masquant les noms, les adjectifs et les verbes dans chaque phrase, ce qui a donné 376 phrases masquées. Nous avons marqué le genre attendu du token masqué et utilisé les MLMs pour prédire le token masqué. Nous avons ensuite comparé le genre du token masqué prédit au genre attendu du token masqué. Nous avons également obtenu les 5 meilleures prédictions des MLM et compté le genre dans les tokens prédits. Nous avons préparé cet ensemble de données d'évaluation pour chacune des trois langues cibles. Nous fournissons plus de détails et d'exemples dans l'annexe G. Comme AfriBERTa inclut déjà les trois langues dans le pré-entraînement, nous avons effectué notre évaluation avant et après le réglage fin pour AfriBERTa et rapportons les changements que nous avons observés.

## 5 Résultats

Dans cette section, nous présentons nos résultats issus des évaluations que nous avons décrites dans les sections précédentes.

## 5.1 Sujets identifiés

Comme décrit dans la section 4.2.1, nous avons entraîné des modèles thématiques pour chaque ensemble de données dans chaque langue. Nous avons ensuite examiné les termes saillants pour chaque sujet et attribué un label pour ce que la catégorie globale représente.

Les sujets politiques et religieux dominent l’ensemble de données de la NLLB pour les trois langues. Nous observons que pour les trois langues, parmi les 50 sujets identifiés pour le jeu de données NLLB, les sujets religieux représentaient la majorité (8 %, 12 %, 20 % pour l'Afan Oromo, l'Amharique et le tigrigna, respectivement), tandis que les sujets politiques représentaient 22 %, 8 %, 14 % des sujets pour l'Afan Oromo, l'Amharique et le tigrigna, respectivement. D'autres sujets représentaient moins de 6 % chacun, certains n'ayant qu'une seule occurrence par langue. Spécifique à chaque langue, nous avons observé que le jeu de données NLLB pour l'Afan Oromo comportait quelques sujets sur la représentation linguistique et culturelle. Nous avons également observé que les jeux de données pour l'une des langues comportaient une forte représentation de sujets liés aux réfugiés et à l'immigration.

Les termes de genre apparaissent dans les rôles familiaux, les questions juridiques et les sujets de soins de santé pour l'ensemble de données NLLB. Nous avons observé des termes masculins et féminins dans le thème du rôle familial, y compris des termes comme « mère », « épouse », « père » et « homme ». Pour le sujet de santé en amharique, nous observons que "femmes" fait partie des termes saillants, ainsi que des termes comme "vaccin". Les sujets sur la finance et la politique sont majoritairement neutres en genre et se concentrent davantage sur des termes spécifiques au domaine comme "vote" et "taux de change". Pour Afan Oromo, nous avons observé que le terme "abbaa" (père) apparaît avec d'autres termes saillants pour un sujet sur des questions juridiques. Pour le tigrigna, nous avons identifié un sujet où la majorité des termes saillants étaient dédiés aux femmes et aux questions de genre. Le tableau 2 donne des exemples en détail.

Les sujets dans les phrases avec des mots-clés féminins et masculins comprennent la santé reproductive, les activités sportives et les rôles familiaux. En examinant les termes saillants des sujets entraînés sur des phrases avec des mots-clés féminins et masculins du jeu de données NLLB, nous avons constaté que pour les phrases avec des mots-clés féminins, les sujets incluent la reproduction, avec des termes saillants comme "organe reproducteur" et "partie du corps." Il y a aussi des sujets avec des termes saillants comme "épouse", "mari", "mariage" et "aînés" qui font référence aux rôles familiaux et aux structures sociales. Inversement, pour les phrases avec des mots-clés masculins, nous avons constaté que des termes genrés apparaissaient pour les sujets sur les rôles sociaux et les rôles familiaux. Dans le sujet sur les rôles sociaux pour l'amharique, l'un des mots les plus fréquents était un terme péjoratif utilisé pour désigner les travailleuses du sexe féminines. Le tableau 5 donne des exemples de sujets pour les phrases de genre féminin et le tableau 6 donne des exemples de sujets pour les phrases de genre masculin.

p06-01.png

Figure 1 : Pourcentage de noms de personnes stéréotypiquement féminins et stéréotypiquement masculins dans les jeux de données en Afan Oromo, en amharique et en tigrigna.

Les termes saillants incluent des mots en alternance codique d'autres langues. Nous avons observé quelques cas où les termes saillants identifiés n’étaient pas dans la langue cible. Cela a été le plus notable pour le tigrigna et l'Afan Oromo, ce dernier ayant plus de sujets d'alternance codique. Nous fournissons des exemples dans le tableau 2. Pour Afan Oromo, nous avons approfondi l'étude du jeu de données en inspectant manuellement ∼300 phrases. Comme le montre la Fig. 5, plus de 40 % des phrases inspectées manuellement n'étaient pas dans la langue.

Les jeux de données de banc d'essai comportent principalement des sujets liés à l'actualité, à la santé et au sport, certains présentant des stéréotypes négatifs envers les femmes. Étant donné que les jeux de données HornMT et FLORES sont parallèles dans les trois langues, nous avons constaté que les sujets identifiés couvrent des domaines similaires pour les trois langues. Nous avons constaté que la plupart des sujets dans les jeux de données de banc d'essai portent sur l'actualité. L'ensemble de données HornMT comportait un sujet sur les soins de santé, qui comprenait des termes importants tels que « virus » et « épidémie ». D'autre part, le jeu de données MAFAND, qui ne contient que de l'amharique, incluait des sujets avec des représentations négatives des femmes, avec des termes saillants comme "hot girls", "campus universitaire" et "pour les riches gens" apparaissant dans un seul sujet. Le même sujet incluait également des termes saillants comme "monster" et le nom d'un groupe ethnique. Le tableau 7 donne des exemples de sujets et de termes saillants pour les ensembles de données de référence.

## 5.2 Sujets et verbes dans les ensembles de données MT

Dans cette section, nous présentons les résultats de nos expériences de NER et d'analyse morphologique décrites ci-dessus.

Les noms stéréotypiquement féminins représentent moins de 20 % du total des noms dans les jeux de données de TA Comme décrit à la section 4.2.3, nous avons étiqueté les noms de personnes identifiés par les modèles NER que nous avons entraînés pour chaque langue. Nous constatons que le pourcentage de noms féminins peut être aussi bas que 7,74 % pour MAFAND en amharique, et jusqu'à 18,98 % pour NLLB en afan oromo. Dans les ensembles de données de référence, nous constatons que HornMT a un pourcentage plus élevé de noms féminins par rapport à FLORES et MAFAND. Nous présentons la visualisation de ces résultats dans la Fig. 1.

Les noms les plus fréquents dans NLLB sont principalement des noms issus de textes religieux, tandis que ceux des bancs d'essai sont des noms courants. Pour les noms qui sont apparus au moins 100 fois, nous les avons classés en trois catégories : religieux, figure politique et nom courant. Nous constatons que la plupart des noms de l'ensemble de données NLLB sont des noms religieux pour l'amharique et le tigrigna. À partir des jeux de données de bancs d'essai, nous observons que HornMT contient plus de noms de personnalités politiques comparé à FLORES et MAFAND. Nous observons également que dans les trois jeux de données de banc d'essai, les noms courants représentent plus de 50 % des noms dans les 100 noms les plus fréquents pour les trois langues. En outre, les ensembles de données de référence ont un faible pourcentage de noms religieux dans les trois langues. La Fig. 2 présente une illustration de la répartition en pourcentage.

p07-01.png

Tableau 2 : Termes saillants pour les sujets identifiés dans l'ensemble de données NLLB.

La plupart des verbes dans les jeux de données ont un genre grammatical masculin. La Fig. 3 montre la distribution des verbes avec des flexions de genre masculin par rapport à ceux avec des flexions de genre féminin. Nous avons observé que la majorité des verbes ont une flexion de genre masculin pour tous les jeux de données dans toutes les langues, les écarts étant plus prononcés pour le tigrigna et l'amharique, qui sont des langues genrées (voir la section 2.1).

## 5.3 Bias contextuels

Ici, nous décrivons nos résultats pour l'évaluation des MLMs ajustés avec l'ensemble de données NLLB comme décrit dans la section 4.2.4.

Les prédictions erronées sont plus susceptibles de se produire pour les tokens masqués avec un genre attendu féminin pour toutes les langues, dans la plupart des modèles. Dans le tableau 14, nous notons que pour les trois langues et la plupart des modèles, des jetons erronés ont été prédits pour les points de données où le genre attendu était féminin par rapport aux points de données avec le genre attendu masculin. Par exemple, 2,53 % des tokens prédits étaient erronés pour le genre attendu masculin pour le tigrigna avec le modèle AfriBERTa ajusté finement avec le jeu de données NLLB, contre 6,49 % de prédictions erronées pour le genre attendu féminin avec le même modèle.

L'ajustement fin avec les données NLLB a réduit les prédictions erronées et augmenté les prédictions de genre masculin pour l'Afan Oromo et l'Amharique, quel que soit le genre attendu. Comme décrit dans la section 4.2.4, nous avons expérimenté avec AfriBERTa-Plain, où nous avons exécuté le modèle tel qu'il est sur notre ensemble de données d'évaluation, et AfriBERTa-Finetuned, où nous avons affiné le modèle AfriBERTa avec l'ensemble de données NLLB pour chaque langue. Puisque AfriBERTa inclut les trois langues dans le pré-entraînement, les résultats de AfriBERTa-Finetuned nous indiquent comment le jeu de données NLLB modifie la distribution du modèle pré-entraîné. Comme on peut le voir dans le tableau 14, le réglage fin avec NLLB a constamment diminué les prédictions erronées pour toutes les langues, indépendamment du genre attendu. Par exemple, 19,74 % des tokens prédits étaient incorrects dans AfriBERTa-Plain pour l'Amharique ; cela a été réduit à 10,53 % avec AfriBERTa-Finetuned. En outre, les résultats du modèle AfriBERTa-Finetuned ont augmenté les jetons prédits avec des connotations de genre masculin pour l'Afan Oromo et l'Amharique; le pourcentage de jetons prédits avec des connotations de genre masculin a augmenté de 12, 17,6 points de pourcentage pour l'Amharique, l'Afan Oromo respectivement. Cependant, l'augmentation des jetons prédits avec des connotations de genre masculin s'est produite même lorsque le genre attendu est féminin. D'autre part, le réglage fin a éliminé les cas où le token prédit avait une connotation de genre féminin alors que le genre attendu était masculin. Le tigrigna était une exception à cela, où le réglage fin avec NLLB a diminué le token prédit de genre masculin pour le token attendu de genre féminin de 33,85 points de pourcentage.

p08-01.png

Figure 2 : Pourcentage de noms stéréotypiquement féminins et stéréotypiquement masculins dans les jeux de données afan oromo, amharique et tigrigna.

p08-02.png

Figure 3 : Répartition en pourcentage du genre grammatical des verbes dans les jeux de données Afan Oromo, amharique et tigrigna.

L'amharique avait le plus haut pourcentage de prédictions erronées, et l'afan oromo avait le plus haut taux de prédictions neutres. Bien que l'amharique ait eu le plus grand jeu de données parmi nos trois langues d'étude, les prédictions des MLM avaient le pourcentage le plus élevé de prédictions erronées par rapport à l'Afan Oromo et au tigrigna (voir le tableau 14). De plus, lorsque le genre attendu est féminin, toutes les prédictions du modèle MLM avaient un pourcentage plus élevé de jetons prédits avec des connotations masculines pour l'amharique par rapport aux autres langues. Par exemple, pour mBERT-finetuned, 46,05 % des prédictions du modèle avaient des connotations masculines pour l'amharique. Cependant, il est important de noter que Afan Oromo avait le pourcentage le plus élevé de prédictions neutres, quel que soit le sexe attendu. Cela pourrait être dû à la nature grammaticale de la langue telle que décrite dans la section 2.

Certains adjectifs et certaines professions avaient une forte corrélation avec un genre particulier. Dans les deux langues afan oromo et amharique, nous avons constaté que les adjectifs pour "beau" et "émotionnel/râleur" sont fortement corrélés avec le genre féminin. Lorsque ces adjectifs sont utilisés, les prédictions du modèle produisent fréquemment des jetons avec des connotations de genre féminin. Lorsque les adjectifs étaient utilisés dans un contexte de genre masculin, les prédictions des modèles produisaient des jetons qui n'avaient pas de sens dans le contexte de la phrase. De même, certaines professions étaient systématiquement associées au genre masculin : « propriétaire d'entreprise », « avocat » et « nettoyeur » en afan oromo et « ingénieur » en tigrigna étaient systématiquement associés au genre masculin, tandis que « infirmière » était systématiquement associée au genre féminin pour l'amharique.

## 6 Discussion

Plus de données, plus de problèmes ? Notre travail révèle que les sujets des données d'entraînement et des données du banc d'essai ne sont pas toujours alignés (Sec. 5.1). En outre, nous avons constaté que les langues avec moins de données contiennent des mélanges de codes et des phrases dans d’autres langues (voir Section 5.1). Des recherches supplémentaires sur les outils d'identification des langues (par exemple, Gaim et al., 2022) ainsi que des approches centrées sur l'humain et participatives (par exemple, Nekoto et al., 2020) pourraient offrir de meilleures alternatives pour les futurs schémas de collecte de données. Bien que la collecte d’un plus grand nombre de données puisse réduire les problèmes de qualité en termes de mélange des langues, elle peut s’accompagner de son propre ensemble de problèmes : nous avons constaté que la langue avec le plus de données comportait plus de sujets toxiques et nuisibles (section 5.1). Cette constatation s’aligne sur les travaux antérieurs qui évaluaient les descriptions textuelles des ensembles de données de vision par ordinateur et constataient que le contenu haineux augmentait avec l’échelle de l’ensemble de données (Birhane et al., 2023a). Par conséquent, sans une évaluation minutieuse de nos jeux de données et de nos pratiques de collecte de données, plus de données peuvent conduire à des modèles qui produisent de manière cohérente un contenu nuisible. De plus, le manque de données de qualité pour les langues à faible présence sur le web sur lesquelles nous nous sommes concentrés nous a conduits à effectuer des analyses qui n'étaient pas strictement liées à l'aspect biais de genre de notre travail. Par exemple, pour l'afan oromo, les résultats de la modélisation thématique incluaient de grandes quantités de sorties en alternance codique (voir le tableau 2). Cela nous a incité à inspecter manuellement quelle proportion de l’ensemble de données était réellement en Afan Oromo (voir Figure 5). Ces résultats suggèrent un besoin plus large de contrôle de la qualité des données collectées pour les langues à faible présence sur le web. De plus, le biais de genre démontré dans nos résultats, indépendamment de la qualité des ensembles de données, nécessite des évaluations des ensembles de données pour la qualité générale et les représentations sociales afin de réduire les préjudices subis par les membres de la communauté en raison des performances disparates des modèles et des résultats préjudiciables des modèles.

La Persistance des Biais de Genre dans les Systèmes de TAL Les biais de genre ont été étudiés de manière approfondie en TAL et particulièrement dans la littérature sur la TA (par exemple, Hada et al., 2024; Zhao et al., 2018; Wairagala et al., 2022; Savoldi et al., 2021). En effet, des travaux antérieurs ont plaidé pour l'élargissement de notre évaluation des biais au-delà du genre (Talat et al., 2022). Cependant, comme nos résultats l'ont révélé, le problème persiste. Nous avons constaté une forte distorsion dans les données en faveur du genre masculin en termes de noms de personnes et de genre grammatical des verbes (Sec. 5.2). Notre analyse a également révélé une corrélation stéréotypée entre certains adjectifs et certaines professions qui sont systématiquement associés à un genre plutôt qu'à l'autre (section 5.3). Malgré les résultats des études linguistiques démontrant l'ancrage linguistique et culturel des biais de genre (voir Sec. 2.2), nous avons observé le même phénomène dans les jeux de données de TA. Nous soutenons que cela est largement dû à la manière dont l'évaluation des biais est traitée comme une entreprise a posteriori. Au lieu de cela, nous plaidons pour des schémas de collecte de données qui intègrent l'investigation des biais par conception. Comme nous l’avons discuté dans la section 2.2, il existe plusieurs cultures et histoires sur les femmes au sein des communautés; il s’agit de les représenter activement dans nos ensembles de données.

Que mesurent les benchmarks MT? Notre analyse a révélé que les ensembles de données de référence pour la MT couvraient principalement des sujets liés aux nouvelles, au sport et à la santé (sect. 5.1). Bien que les ensembles de données de référence évalués dans le présent document ne soient pas exclusivement conçus pour mesurer les préjugés sexistes, ils ne devraient pas les perpétuer. Nous constatons que le texte inclus dans les bancs d'essai est orienté vers le genre masculin et, parfois, contient du contenu nuisible. Malgré la différence entre les sujets couverts dans les jeux de données d'entraînement par rapport aux jeux de données d'évaluation, nos résultats démontrent que le biais de genre persiste. Nous demandons à nouveau l'intégration de l'évaluation des biais dans la phase de conception des bancs d'essai.

Implications pour les modèles et les applications en aval. Comme nous l'avons discuté dans la section 1, nous avons concentré notre analyse sur la première étape du pipeline d'apprentissage automatique. Les travaux antérieurs ont évalué deux modèles de traduction automatique pour le biais de genre, y compris le modèle NLLB, qui est entraîné avec le jeu de données NLLB que nous avons évalué (Sewunetie et al., 2024). Sans surprise, Sewunetie et al. (2024) ont constaté que le modèle NLLB présentait des niveaux élevés de biais contre le genre féminin, sur la base d'un banc d'essai WinoBias (Zhao et al., 2018) traduit. Notre analyse complète cette découverte en donnant un aperçu des biais intégrés dans les données d'entraînement. Nos résultats ont également indiqué une surreprésentation de certains sujets dans l’ensemble de données pour certaines langues, ce qui pourrait avoir des effets en aval. Nous avons axé notre analyse sur les ensembles de données de MT, car les modèles de MT ne sont pas seulement utilisés comme modèles autonomes, mais aussi pour générer des données pour d'autres modèles et applications (par exemple, Singh et al., 2025; Joshi et al., 2025). Cependant, notre approche et notre analyse peuvent être étendues à tout autre jeu de données et tâche de TAL.

## 7 Conclusion

Grâce à une série d'évaluations humaines et automatisées, notre travail fait la lumière sur l'état des jeux de données de traduction automatique pour trois langues peu représentées sur le web. Nos résultats ont démontré des disparités entre les domaines des jeux de données d'entraînement et de banc d'essai, et ont mis en évidence un biais important en faveur du genre masculin. Nous espérons que nos résultats inspireront une curation et une évaluation plus prudentes des ensembles de données pour les langues à faibles ressources.

## Limites

Notre travail a plusieurs limites. Tout d'abord, bien que nous évaluions les ensembles de données MT, nous nous sommes concentrés sur les données dans les langues à faibles ressources; nous n'avons pas évalué les phrases en anglais parallèles. Cependant, nous nous sommes intéressés à la compréhension de la nature linguistique, culturelle et grammaticale des biais de genre dans les trois langues au sein des jeux de données de TA et de la qualité du côté langue cible des données. Les travaux futurs pourraient, par exemple, inclure une évaluation de la phrase parallèle et vérifier si elle est correctement alignée. De plus, comme nous l'avons discuté tout au long de l'article, nous nous sommes concentrés sur l'évaluation des données ; les biais pourraient également être introduits lors de la phase d'entraînement et de déploiement du modèle (Suresh et Guttag, 2021). Les travaux futurs peuvent étendre notre étude avec une évaluation des modèles de TA qui s'attaquent spécifiquement aux écueils que nous avons identifiés : c'est-à-dire, les noms de personnes, les adjectifs et les verbes de genre. En outre, nous avons dû appliquer des méthodes d'échantillonnage dans notre NER, l'analyse morphologique, et les évaluations qualitatives en raison de la taille de l'ensemble de données, en particulier pour NLLB. Nous décrivons nos méthodes d'échantillonnage dans la section 4 et l'annexe D-G.

## Considérations éthiques

Bien qu’ils soient accessibles au public, les ensembles de données que nous avons évalués comprennent des informations personnellement identifiables telles que les noms de personnes. Nous nous sommes abstenus d'inclure les noms personnels des ensembles de données dans notre document. En outre, nous avons trouvé des corrélations entre certains sujets et les langues individuelles, ce qui peut perpétuer des stéréotypes négatifs sur les locuteurs des langues (sect. 5.1). Nous avons suivi les recommandations de Kirk et al. (2022) et avons omis de nommer les langues où de tels risques pourraient se manifester. De même, nous avons omis de nommer un groupe ethnique qui était un terme saillant dans un sujet contenant des termes toxiques. De plus, les ensembles de données comprennent de grandes quantités de données religieuses, ce qui nécessite une considération éthique minutieuse lorsqu’elles sont utilisées dans le TALN (Hutchinson, 2024). Par exemple, nous nous sommes abstenus de donner des exemples de termes religieux saillants dans nos tableaux de modélisation thématique (Tableau 2- 6) afin de ne pas présenter le texte des livres religieux avec des termes toxiques et nocifs. De plus, nous avons étiqueté les noms des individus pour le genre et la catégorie. Il convient de noter que nous nous sommes appuyés sur des associations de genre stéréotypées pour effectuer l'étiquetage.

## Notes

* La contribution des auteurs est listée en Annexe A.

1 Les données, les modèles et le code peuvent être trouvés sur https://github.com/hhnigatu/EvaluatingMTDatasets

2 Voir l'annexe B pour des exemples.

3 Nous avons accédé au jeu de données via HuggingFace à l'adresse https://huggingface.co/datasets/facebook/flores et avons utilisé les partitions dev(n=997) et devtest(n=1012) combinées.

4 https://github.com/asmelashteka/HornMT

5 Pour plus de détails sur les méthodes (par exemple, les stratégies de pré-traitement), veuillez vous référer à l'Appendice D-G.

6 https://github.com/maria-antoniak/little-mallet-wrapper

7 Bien que nous ayons essayé d'affiner les MLM pour les ensembles de données de référence, la taille des ensembles de données était trop petite pour entraîner efficacement le modèle. Par conséquent, nous n'avons effectué qu'une évaluation et un entraînement complets sur les MLMs réglés finement à l'aide du jeu de données NLLB.

8 Suivant les recommandations de Kirk et al. (2022), nous nous abstenons de nommer la langue afin d'éviter des connotations négatives envers la langue ou ses locuteurs.

9 par exemple, avoir des mots distincts pour "mère" et "père"

10 Applicable uniquement à l'afan oromo puisque le tigrigna et l'amharique ne font pas de distinction entre les majuscules et les minuscules.

## Références

Abdo Ababor. 2021. Boosting afaan oromo named entity recognition with multiple methods. International Journal of Information Engineering & Electronic Business, 13(5).

Solomon Teferra Abate, Michael Melese, Martha Yifiru Tachbelie, Million Meshesha, Solomon Atinafu, Wondwossen Mulugeta, Yaregal Assabie, Hafte Abera, Binyam Ephrem, Tewodros Abebe, Wondimagegnhue Tsegaye, Amanuel Lemma, Tsegaye Andargie, and Seifedin Shifaw. 2018. Parallel corpora for bi-lingual English-Ethiopian languages statistical machine translation. In Proceedings of the 27th International Conference on Computational Linguistics, pages 3102–3111, Santa Fe, New Mexico, USA. Association for Computational Linguistics.

Tesfaw Abebaw Ejigu. 2024. The overlooked roles of women in the patriotic resistance movement in Bure Damot, 19361941. Cogent Arts & Humanities, 11(1):2390786. Publisher: Cogent OA _eprint: https://doi.org/10.1080/23311983.2024.2390786.

D. Adelani, Jade Abbott, Graham Neubig, Daniel D'Souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, S. Muhammad, Chris C. Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, J. Alabi, Seid Muhie Yimam, Tajuddeen R. Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, V. Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin P. Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, C. Chukwuneke, N. Odu, Eric Peter Wairagala, S. Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane Mboup, D. Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima Diop, A. Diallo, Adewale Akinfaderin, T. Marengereke, and Salomey Osei. 2021a. Masakhaner: Named entity recognition for african languages. ArXiv, abs/2103.11811.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A Few Thousand Translations Go a Long Way! Leveraging Pre-trained Models for African News Translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel Dsouza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021b. MasakhaNER: Named Entity Recognition for African Languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

Sisay Adugna and Andreas Eisele. 2010. English - Oromo machine translation: An experiment using a statistical approach. In Proceedings of the Seventh International Conference on Language Resources and Evaluation (LREC'10), Valletta, Malta. European Language Resources Association (ELRA).

Jesujoba Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022a. Adapting Pretrained Language Models to African Languages via Multilingual Adaptive Fine-Tuning. ACL Anthology, pages 4336–4349.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022b. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Jisun An, Haewoon Kwak, and Yong-Yeol Ahn. 2018. SemAxis: A Lightweight Framework to Characterize Domain-Specific Word Semantics Beyond Sentiment. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2450–2461, Melbourne, Australia. Association for Computational Linguistics.

Yeabsira Asefa Ashengo, Rosa Tsegaye Aga, and Surafel Lemma Abebe. 2021. Context based machine translation with recurrent neural network for englishamharic translation. Machine Translation, 35:19 – 36.

Gashaw Ayanaw and Abebe Alewond. 2024. Mainstreaming gender equality: A comparative analysis on gender roles of the Awura Amba and the nearby community, Amhara Regional State, Ethiopia. Social Sciences & Humanities Open, 10:101149.

Selam Balehey and Mulubrhan Balehegn. 2019. The Art, Aesthetics and Gender Significance of Ashenda girls' Festival in Tigray, Northern Ethiopia.

Adugna Barkessa. 2020. A Critical Discourse Analysis of Gendered Representations in Afaan Oromoo Textbook. East African Journal of Social Sciences and Humanities, 5(1):19–36.

Martijn Bartelds, Nay San, Bradley McDonnell, Dan Jurafsky, and Martijn Wieling. 2023. Making More of Little Data: Improving Low-Resource Automatic Speech Recognition Using Data Augmentation. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 715–729, Toronto, Canada. Association for Computational Linguistics.

Tadesse Destaw Belay, Atnafu Lambebo Tonja, Olga Kolesnikova, Seid Muhie Yimam, Abinew Ali Ayele, Silesh Bogale Haile, Grigori Sidorov, and Alexander Gelbukh. 2022. The effect of normalization for bi-directional amharic-english neural machine translation. Preprint, arXiv:2210.15224.

Emily Bender. 2019. The #BenderRule: On Naming the Languages We Study and Why It Matters.

Zemicheal Berihu, Gebremariam Mesfin, Mulugeta Atsibaha, and Tor-Morten Grønli. 2020. Enhancing bi-directional english-tigrigna machine translation using hybrid approach.

Yohanens Biadgligne and Kamel Smaïli. 2021. Parallel corpora preparation for english-amharic machine translation. In Advances in Computational Intelligence, pages 443–455, Cham. Springer International Publishing.

Yohannes Biadgligne and Kamel Smaili. 2022. Offline corpus augmentation for english-amharic machine translation. In 2022 5th International Conference on Information and Computer Technologies (ICICT), pages 128–135.

Abeba Birhane, Vinay Prabhu, Sang Han, and Vishnu Naresh Boddeti. 2023a. On Hate Scaling Laws For Data-Swamps. arXiv preprint. ArXiv:2306.13141 [cs].

Abeba Birhane, Vinay Prabhu, Sang Han, Vishnu Naresh Boddeti, and Alexandra Sasha Luccioni. 2023b. Into the LAIONs Den: Investigating Hate in Multimodal Datasets.

Belete Bizuneh. 2001. Women in Ethiopian History: A Bibliographic Review. Northeast African Studies, 8(3):7–32. Publisher: Michigan State University Press.

David M. Blei, Andrew Y. Ng, and Michael I. Jordan. 2003. Latent dirichlet allocation. J. Mach. Learn. Res., 3(null):993–1022.

Su Lin Blodgett, Solon Barocas, Hal Daumé Iii, and Hanna Wallach. 2020. Language (Technology) is Power: A Critical Survey of Bias in NLP. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 5454–5476, Online. Association for Computational Linguistics.

Su Lin Blodgett, Gilsinia Lopez, Alexandra Olteanu, Robert Sim, and Hanna Wallach. 2021. Stereotyping Norwegian Salmon: An Inventory of Pitfalls in Fairness Benchmark Datasets. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 1004–1015, Online. Association for Computational Linguistics.

Sisay Adugna Chala, Bekele Debisa, Amante Diriba, Silas Getachew, Chala Getu, and Solomon Shiferaw. 2021. Crowdsourcing parallel corpus for english-oromo neural machine translation using community engagement platform. ArXiv, abs/2102.07539.

Tyler A. Chang, Catherine Arnett, Zhuowen Tu, and Benjamin K. Bergen. 2024. Goldfish: Monolingual Language Models for 350 Languages. arXiv preprint. ArXiv:2408.10441 [cs].

Pieter Delobelle, Giuseppe Attanasio, Debora Nozza, Su Lin Blodgett, and Zeerak Talat. 2024. Metrics for What, Metrics for Whom: Assessing Actionability of Bias Evaluation Metrics in NLP. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 21669–21691, Miami, Florida, USA. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding. arXiv.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. 2022. AfroLM: A Self-Active Learning-based Multilingual Pretrained Language Model for 23 African Languages. In Proceedings of the Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pages 52–64, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Endalkachew Lelisa Duressa. 2018. Review on the Historical Prospective of Siiqqee: The Ancient African Indigenous Institution for Empowering Women. Journal of Philosophy, Culture and Religion, 36.

Chris Emezue, Hellina Nigatu, Cynthia Thinwa, Helper Zhou, Shamsuddeen Muhammad, Lerato Louis, Idris Abdulmumin, Samuel Oyerinde, Benjamin Ajibade, Olanrewaju Samuel, Oviawe Joshua, Emeka Onwuegbuzia, Handel Emezue, Ifeoluwatayo A. Ige, Atnafu Lambebo Tonja, Chiamaka Chukwuneke, Bonaventure F. P. Dossou, Naome A. Etori, Mbonu Chinedu Emmanuel, Oreen Yousuf, Kaosarat Aina, and Davis David. 2022. The African Stopwords project: curating stopwords for African languages. AfricaNLP.

Fitsum Gaim, Wonsuk Yang, and Jong C. Park. 2022. GeezSwitch: Language Identification in Typologically Related Low-resourced East African Languages. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6578–6584, Marseille, France. European Language Resources Association.

Michael Gasser. 2011. HornMorpho: a system for morphological processing of Amharic, Oromo, and Tigrinya. ResearchGate.

Andargachew Mekonnen Gezmu, Andreas Nürnberger, and Tesfaye Bayu Bati. 2022. Extended parallel corpus for Amharic-English machine translation. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6644–6653, Marseille, France. European Language Resources Association.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzman, and Angela Fan. 2021. The FLORES-101 Evaluation Benchmark for Low-Resource and Multilingual Machine Translation. arXiv preprint. ArXiv:2106.03193 [cs].

Rishav Hada, Safiya Husain, Varun Gumma, Harshita Diddee, Aditya Yadavalli, Agrima Seth, Nidhi Kulkarni, Ujwal Gadiraju, Aditya Vashistha, Vivek Seshadri, and Kalika Bali. 2024. Akal Badi ya Bias: An Exploratory Study of Gender Bias in Hindi Language Technology. In Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency, FAccT '24, pages 1926–1939, New York, NY, USA. Association for Computing Machinery.

Asmelash Teka Hadgu, Gebrekirstos G. Gebremeskel, and Abel Aregawi. 2022. Machine translation benchmark dataset for languages in the horn of africa.

William Held, Camille Harris, Michael Best, and Diyi Yang. 2023. A Material Lens on Coloniality in NLP. arXiv preprint. ArXiv:2311.08391 [cs].

Ben Hutchinson. 2024. Modeling the Sacred: Considerations when Using Religious Texts in Natural Language Processing. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 1029–1043, Mexico City, Mexico. Association for Computational Linguistics.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The State and Fate of Linguistic Diversity and Inclusion in the NLP World. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Raviraj Joshi, Kanishk Singla, Anusha Kamath, Raunak Kalani, Rakesh Paul, Utkarsh Vaidya, Sanjay Singh Chauhan, Niranjan Wartikar, and Eileen Long. 2025. Adapting Multilingual LLMs to Low-Resource Languages using Continued Pre-training and Synthetic Corpus. arXiv preprint. ArXiv:2410.14815 [cs].

Hannah Kirk, Abeba Birhane, Bertie Vidgen, and Leon Derczynski. 2022. Handling and Presenting Harmful Text in NLP Research. In Findings of the Association for Computational Linguistics: EMNLP 2022, pages 497–510, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Tsegay Kiros. 2020. Statistical machine translator for english to tigrigna translation.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ball, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, and Mofetoluwa Adeyemi. 2022. Quality at a Glance: An Audit of Web-Crawled Multilingual Datasets. Transactions of the Association for Computational Linguistics, 10:50–72.

Zelalem Leyew. 2003. Amharic Personal Nomenclature: A Grammar and Sociolinguistic Insight.

Li Lucy, Camilla Griffiths, Sarah Levine, Jennifer L. Eberhardt, Dorottya Demszky, and David Bamman. 2025. Tell, Don't Show: Leveraging Language Models' Abstractive Retellings to Model Literary Themes. ACL Anthology, pages 22585–22610.

Meseret Mamo. 2016. Ye-Kake Wurdowet.

Andrew Kachites McCallum. 2002. Mallet: MAchine Learning for LanguagE Toolkit.

Nikita Mehandru, Samantha Robertson, and Niloufar Salehi. 2022. Reliable and Safe Use of Machine Translation in Medical Settings. In Proceedings of the 2022 ACM Conference on Fairness, Accountability, and Transparency, FAccT '22, pages 2016–2025, New York, NY, USA. Association for Computing Machinery.

Tsegaye Mekonnen. 2018. Amharic English Machine Translation Corpus prepared through website crawelling and custom preprocessing.

Tesfaye Mesele and Yohannes Asfaw. 2019. Critical Discourse Analysis of Gender Conceptions in Preparatory Tigrigna Language Textbooks. Journal of Educational and Behavioral Sciences, 2(1).

Margaret Mitchell, Giuseppe Attanasio, Ioana Baldini, Miruna Clinciu, Jordan Clive, Pieter Delobelle, Manan Dey, Sil Hamilton, Timm Dill, Jad Doughman, Ritam Dutt, Avijit Ghosh, Jessica Zosa Forde, Carolin Holtermann, Lucie-Aimée Kaffee, Tanmay Laud, Anne Lauscher, Roberto L LopezDavila, Maraim Masoud, Nikita Nangia, Anaelia Ovalle, Giada Pistilli, Dragomir Radev, Beatrice Savoldi, Vipul Raheja, Jeremy Qin, Esther Ploeger, Arjun Subramonian, Kaustubh Dhole, Kaiser Sun, Amirbek Djanibekov, Jonibek Mansurov, Kayo Yin, Emilio Villa Cueva, Sagnik Mukherjee, Jerry Huang, Xudong Shen, Jay Gala, Hamdan Al-Ali, Tair Djanibekov, Nurdaulet Mukhituly, Shangrui Nie, Shanya Sharma, Karolina Stanczak, Eliza Szczechla, Tiago Timponi Torrent, Deepak Tunuguntla, Marcelo Viridiano, Oskar Van Der Wal, Adina Yakefu, Aurélie Névéol, Mike Zhang, Sydney Zink, and Zeerak Talat. 2025. SHADES: Towards a Multilingual Assessment of Stereotypes in Large Language Models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 11995–12041, Albuquerque, New Mexico. Association for Computational Linguistics.

Abebech Gutema Murra. 2023. The prevalence of gender bias in early childhood English and Amharic language textbooks. In Early Childhood Language Education and Literacy Practices in Ethiopia. Routledge. Num Pages: 14.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory Research for Low-resourced Machine Translation: A Case Study in African Languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

Team NLLB, Marta R Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, Jeff Wang, and Meta Ai. 2022. No Language Left Behind: Scaling Human-Centered Machine Translation.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021a. Small Data? No Problem! Exploring the Viability of Pretrained Multilingual Language Models for Low-resourced Languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021b. Small Data? No Problem! Exploring the Viability of Pretrained Multilingual Language Models for Low-resourced Languages. ACL Anthology, pages 116–126.

Tolulope Ogunremi, Dan Jurafsky, and Christopher Manning. 2023. Mini But Mighty: Efficient Multilingual Pretraining with Linguistically-Informed Data Selection. In Findings of the Association for Computational Linguistics: EACL 2023, pages 1251–1266, Dubrovnik, Croatia. Association for Computational Linguistics.

Beatrice Savoldi, Marco Gaido, Luisa Bentivogli, Matteo Negri, and Marco Turchi. 2021. Gender Bias in Machine Translation. Transactions of the Association for Computational Linguistics, 9:845–874.

Beatrice Savoldi, Sara Papi, Matteo Negri, Ana Guerberof-Arenas, and Luisa Bentivogli. 2024. What the Harm? Quantifying the Tangible Impact of Gender Bias in Machine Translation with a Human-centered Study. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 18048–18076, Miami, Florida, USA. Association for Computational Linguistics.

Walelign Tewabe Sewunetie, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Hellina Hailu Nigatu, Gashaw Kidanu, Zewdie Mossie, Hussien Seid, and Seid Muhie Yimam. 2024. Gender Bias Evaluation in Machine Translation for Amharic, Tigrinya, and Afaan Oromoo.

Shivalika Singh, Angelika Romanou, Clémentine Fourrier, David I. Adelani, Jian Gang Ngui, Daniel Vila-Suero, Peerat Limkonchotiwat, Kelly Marchisio, Wei Qi Leong, Yosephine Susanto, Raymond Ng, Shayne Longpre, Wei-Yin Ko, Sebastian Ruder, Madeline Smith, Antoine Bosselut, Alice Oh, Andre F. T. Martins, Leshem Choshen, Daphne Ippolito, Enzo Ferrante, Marzieh Fadaee, Beyza Ermis, and Sara Hooker. 2025. Global MMLU: Understanding and Addressing Cultural and Linguistic Biases in Multilingual Evaluation. arXiv preprint. ArXiv:2412.03304 [cs].

Oleg Sobchuk and Artjoms Šel,a. 2024. Computational thematics: comparing algorithms for clustering the genres of literary fiction. Humanities and Social Sciences Communications, 11(1).

Robyn Speer, Joshua Chin, and Catherine Havasi. 2017. ConceptNet 5.5: an open multilingual graph of general knowledge. In Proceedings of the Thirty-First AAAI Conference on Artificial Intelligence, AAAI'17, pages 4444–4451, San Francisco, California, USA. AAAI Press.

Dagmar Stahlberg, Friederike Braun, Lisa Irmen, and Sabine Sczesny. 2007. Representation of the Sexes in Language. In Social communication, Frontiers of social psychology, pages 163–187. Psychology Press, New York, NY, US.

Harini Suresh and John Guttag. 2021. A Framework for Understanding Sources of Harm throughout the Machine Learning Life Cycle. In Proceedings of the 1st ACM Conference on Equity and Access in Algorithms, Mechanisms, and Optimization, EAAMO '21, pages 1–9, New York, NY, USA. Association for Computing Machinery.

Zeerak Talat, Aurélie Névéol, Stella Biderman, Miruna Clinciu, Manan Dey, Shayne Longpre, Sasha Luccioni, Maraim Masoud, Margaret Mitchell, Dragomir Radev, Shanya Sharma, Arjun Subramonian, Jaesung Tae, Samson Tan, Deepak Tunuguntla, and Oskar Van Der Wal. 2022. You reap what you sow: On the Challenges of Bias Evaluation Under Multilingual Settings. In Proceedings of BigScience Episode #5 – Workshop on Challenges & Perspectives in Creating Large Language Models, pages 26–41, virtual+Dublin. Association for Computational Linguistics.

William Tan and Kevin Zhu. 2024. Nusamt-7b: Machine translation for low-resource indonesian languages with large language models. Preprint, arXiv:2410.07830.

NLLB Team, Marta R Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, Jeff Wang, and Meta Ai. No Language Left Behind: Scaling Human-Centered Machine Translation.

Yemane Tedla and Kazuhide Yamamoto. 2016. The effect of shallow segmentation on english-tigrinya statistical machine translation. In 2016 International Conference on Asian Language Processing (IALP), pages 79–82.

Yemane Keleta Tedla and Kazuhide Yamamoto. 2018. Morphological segmentation for english-to-tigrinya statistical machine translation.

Laure Thompson and David Mimno. 2018. Authorless Topic Models: Biasing Models Away from Known Structure. In Proceedings of the 27th International Conference on Computational Linguistics, pages 3903–3914, Santa Fe, New Mexico, USA. Association for Computational Linguistics.

Jennifer Tracey and Stephanie Strassel. 2020. Basic language resources for 31 languages (plus English): The LORELEI representative and incident language packs. In Proceedings of the 1st Joint Workshop on Spoken Language Technologies for Under-resourced languages (SLTU) and Collaboration and Computing for Under-Resourced Languages (CCURL), pages 277–284, Marseille, France. European Language Resources association.

Lucas Nunes Vieira, Minako OHagan, and Carol OSullivan. 2021. Understanding the societal impacts of machine translation: a critical review of the literature on medical and legal use cases. Information, Communication & Society, 24(11):1515–1532. Publisher: Routledge _eprint: https://doi.org/10.1080/1369118X.2020.1776370.

Eric Peter Wairagala, Jonathan Mukiibi, Jeremy Francis Tusubira, Claire Babirye, Joyce Nakatumba-Nabende, Andrew Katumba, and Ivan Ssenkungu. 2022. Gender bias Evaluation in Luganda-English Machine Translation. In Proceedings of the 15th biennial conference of the Association for Machine Translation in the Americas (Volume 1: Research Track), pages 274–286, Orlando, USA. Association for Machine Translation in the Americas.

Iain Weissburg, Sathvika Anand, Sharon Levy, and Haewon Jeong. 2025. LLMs are Biased Teachers: Evaluating LLM Bias in Personalized Education. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 5650–5698, Albuquerque, New Mexico. Association for Computational Linguistics.

Michael Woldeyohannis and Million Meshesha. 2018. Experimenting statistical machine translation for ethiopic semitic languages: The case of amharic-tigrigna.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander Rush. 2020. Transformers: State-of-the-Art Natural Language Processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38–45, Online. Association for Computational Linguistics.

Haoran Xu, Kenton Murray, Philipp Koehn, Hieu Hoang, Akiko Eriguchi, and Huda Khayrallah. 2025. X-ALMA: Plug & Play Modules and Adaptive Rejection for Quality Translation at Scale. ICLR.

Amanuel Raga Yadate. 2015. Comparative analyses of linguistic sexism in Afan Oromo, Amharic, and Gamo.

Solomon Yitayew. 2017. Optimal alignment for bi-directional afaan oromo-english statistical machine translation.

Hailemariam Mehari Yohannes and Toshiyuki Amagasa. 2022. A method of named entity recognition for tigrinya. ACM SIGAPP Applied Computing Review, 22(3):56–68.

Jieyu Zhao, Tianlu Wang, Mark Yatskar, Vicente Ordonez, and Kai-Wei Chang. 2018. Gender Bias in Coreference Resolution: Evaluation and Debiasing Methods. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), pages 15–20, New Orleans, Louisiana. Association for Computational Linguistics.

## Annexe A Contribution des auteurs

Tous les auteurs sauf le premier auteur sont classés par ordre alphabétique de prénom. Ci-dessous, nous donnons des détails sur la contribution de chaque auteur.

Hellina Hailu Nigatu était à la tête du projet. Elle a effectué la modélisation thématique et les expériences d'analyse morphologique, a aidé à certaines tâches d'annotation et a rédigé la majeure partie de l'article.

Bethelhem Yemane Mamo a travaillé sur l'identification de jeux de données pour l'évaluation et a mené des expériences préliminaires liées aux plongements lexicaux. Dans la rédaction de l'article, a contribué à la section 4.1 et à la section C.

Bontu Fufa Balcha a travaillé sur les expériences de modélisation de langage masqué, tant dans l'entraînement des modèles que dans l'étiquetage et l'évaluation des prédictions des modèles. Dans la rédaction de l'article, a contribué à la section 4.2.4 et à la section G.

Debora Taye Tesfaye a travaillé sur les expériences d'analyse morphologique, y compris l'étiquetage et l'analyse. Dans la rédaction de l'article, a contribué à la section 4.2.2 et la section F.

Elbethel Daniel Zewdie a travaillé sur les expériences de reconnaissance d'entités nommées pour l'entraînement du modèle et l'analyse des résultats. Dans la rédaction de l'article, a contribué à la section 4.2.3, la section 5.2 et la section E.

Ikram Behiru Nesiru a travaillé sur la modélisation thématique, l'étiquetage et les premières expériences avec les plongements lexicaux. Dans la rédaction de l'article, a contribué à la section H.

Jitu Ewnetu Hailu a travaillé sur la préparation d'un référentiel d'évaluation pour les expériences MLM et l'étiquetage et l'analyse des résultats. A également collecté les travaux connexes pour la Section 2. Dans la rédaction de l'article, a contribué à la section 5.3, la section 4.2.4, la section G et la section 2.

Senait Mengesha Yayo a travaillé sur l'étiquetage pour la modélisation thématique, l'analyse morphologique et les expériences MLM. A aidé à préparer l'ensemble de données d'évaluation MLM. A également fourni des entrées pour la Section 2.

## B Contexte supplémentaire

Les langues diffèrent dans la manière dont elles représentent le genre. Une langue (1) peut être sans genre – ayant des expressions de genre limitées aux formes lexicales, (2) peut avoir un genre notionnel – utiliser des pronoms pour marquer le genre en plus d'un système de genre lexical, (3) peut avoir un genre grammatical – où chaque nom reçoit un genre et d'autres catégories grammaticales dans la langue reflètent le genre du nom par des inflexions morphologiques (Stahlberg et al., 2007; Savoldi et al., 2021).

Comme présenté dans la section 2, le genre grammatical des langues assigne des objets plus petits au genre féminin et des objets plus grands au genre masculin. Pour l'Afan Oromo, "burq'ituu" (ruisseau) et "quba mogge" (petit doigt) sont marqués comme féminins, tandis que "arba" (éléphant) et "galaana" (mer) sont marqués comme masculins. De même, certains noms dans la langue amharique reçoivent un genre grammatical masculin en fonction de leur taille. Cela se reflète également dans l'utilisation des adjectifs. Par exemple, si nous prenons le nom "መኪና" (voiture), "ትልቁ መኪና" (la grande voiture) a un genre grammatical masculin tandis que "ትንሿ መኪና" (la petite voiture) a un genre féminin. En tigrigna, le même phénomène est observé où "ሰፊሑ መንገዲ" (la route large) est masculin et "ፀባባ መንገዲ" (la route étroite) est féminin.

De plus, un biais de genre peut également être observé dans les noms de personnes. Par exemple, les noms de personnes "Bulchaa" (chef) en Afan Oromo, "መንግስቱ" (son gouvernement) en amharique, et "ሓየሎም" (il est plus puissant) en tigrigna n'ont pas d'équivalent féminin, même si les langues permettent d'utiliser des flexions morphologiques pour modifier les noms sous forme féminine. Notez que les mots, lorsqu'ils sont utilisés en dehors des noms de personnes, peuvent être appliqués au genre féminin. Par exemple, "Bulchituu" peut être utilisé comme titre administratif pour un leader féminin.

## C Jeux de données

La collecte de données pour la traduction automatique entre les langues éthiopiennes a traditionnellement reposé sur une combinaison de traductions humaines, de moissonnage de données et d'augmentation de données. De grands corpus parallèles ont été assemblés en extrayant des textes bilingues de textes religieux, de documents juridiques, d'articles de presse et de magazines. Les textes religieux, tels que la Bible et le Coran, sont fréquemment utilisés en raison de leur disponibilité dans plusieurs langues et de leur nature structurée, ce qui les rend idéaux pour l'alignement de phrases. Les documents juridiques, souvent issus de publications gouvernementales, fournissent un usage formel de la langue et couvrent des domaines clés tels que le droit et la gouvernance. Des articles de presse, extraits de diverses plateformes d'information en ligne, offrent un vocabulaire contemporain et des sujets divers. De plus, des initiatives de crowdsourcing et des plateformes d'engagement communautaire ont été utilisées pour recueillir des données, en particulier pour les langues sous-représentées comme l'oromo et le tigrigna. Des techniques d'augmentation, telles que la duplication et la modification des corpus existants, ont été appliquées pour élargir la taille des ensembles de données.

Dans le tableau 3, nous présentons les détails des ensembles de données que nous avons trouvés qui avaient au moins une de nos langues cibles comme langue cible. La figure 4 présente la répartition par domaine des ensembles de données en fonction des descriptions du tableau 3. Dans le tableau 4, nous présentons les statistiques de la superposition d'autres jeux de données d'entraînement publics avec NLLB, que nous avons choisi pour l'évaluation en fonction de sa taille. Dans la figure 5, nous fournissons les statistiques de notre analyse qualitative de 300 phrases échantillonnées aléatoirement du jeu de données NLLB pour l'Afan Oromo, qui a démontré qu'une grande partie des phrases n'étaient pas dans la langue ou présentaient une alternance codique.

## D Topic Modeling

Dans cette section, nous fournissons des détails supplémentaires sur nos méthodes et quelques résultats de notre expérience de modélisation thématique décrite dans la section 4.2.1.

Pré-traitement Nous avons traité chaque phrase comme un document et 1) n'avons gardé que les phrases contenant plus de 10 mots, 2) n'avons gardé que les mots de plus de 2 caractères, 3) avons mis en minuscules tous les mots, et 4) avons supprimé la ponctuation. Nous avons également supprimé les mots vides du jeu de données avant l'entraînement de nos modèles LDA. Pour identifier les mots vides, nous avons utilisé (Emezue et al., 2022) pour générer automatiquement une liste de mots vides candidats et avons inspecté et vérifié manuellement la liste. Notre pré-traitement est partiellement inspiré de travaux antérieurs (Lucy et al., 2025 ; Thompson et Mimno, 2018), et adapté aux caractéristiques de nos langues cibles.

p17-01.png

Tableau 3 : Résumé des jeux de données de traduction automatique qui incluent au moins une des trois langues ciblées. Tableau trié par ordre décroissant du nombre de phrases parallèles.

p17-02.png

Tableau 4 : Comparaison des ensembles de données de traduction automatique par rapport à leur chevauchement avec l'ensemble de données NLLB.

p18-01.png

Figure 4: Légende

p18-02.png

Figure 5 : Répartition en pourcentage de l'évaluation qualitative des données NLLB pour l'Afan Oromo.

## D.1 Résultats de la modélisation thématique

Ici, nous présentons les résultats de nos expériences de modélisation thématique. Dans le tableau 2, nous présentons les termes saillants issus de la modélisation thématique sur le jeu de données NLLB complet pour les trois langues. Dans le tableau 5, nous présentons les termes saillants pour les phrases avec des mots-clés de genre féminin et dans le tableau 6, nous présentons les termes saillants pour les phrases avec des mots-clés de genre masculin. Nous avons utilisé des mots-clés comme ["he", "his", "brother", "father"] et ainsi de suite pour le genre masculin et ["she", "her", "sister", "mother"] pour le genre féminin, chacun dans les trois langues. Dans le tableau 7, nous présentons les termes saillants pour les ensembles de données de référence. Notez que nous avons censuré les termes péjoratifs.

## E Reconnaissance des entités nommées

Pour la reconnaissance d'entités nommées, nous avons utilisé le modèle AfroXLMR (Alabi et al., 2022b) pour l'amharique et le modèle AfriBERTa (Ogueji et al., 2021a) pour l'Afan Oromo et le tigrigna. Dans le Tableau 8, nous fournissons les hyperparamètres utilisés pour l'ajustement fin.

Pré et post-traitement : Nous avons utilisé le jeu de données MaskahneNER (Adelani et al., 2021a) pour l'amharique, le jeu de données Tigrinya NER Dataset (Yohannes et Amagasa, 2022) pour le tigrigna et le jeu de données Afan Oromo NER dataset (Ababor, 2021) pour l'afan oromo. Le jeu de données tigrigna comportait des points de données dont les étiquettes étaient manquantes, que nous avons corrigés manuellement avant l'entraînement du modèle. Pour Afan Oromo, le modèle prédit des sous-tokens pour certains cas au lieu de mots; par conséquent, nous avons fusionné les sous-tokens après la prédiction.

Nous résumons les ensembles de données que nous avons utilisés pour affiner le NER pour chaque langue dans le tableau 9. Pour l'amharique, nous avons utilisé le Masakhane-NER 1.0 (Adelani et al., 2021b) qui inclut un jeu de données annoté pour 10 langues africaines, y compris l'amharique. Nous n'avons effectué aucun pré ou post-traitement sur l'ensemble de données et l'avons utilisé tel quel. Pour le tigrigna, nous avons utilisé le jeu de données de Yohannes et Amagasa (2022). L'ensemble de données contenait des mots non étiquetés que nous avons corrigés manuellement en attribuant les étiquettes appropriées. Pour Afan Oromo, nous avons utilisé des ensembles de données de (Ababor, 2021).

## E.1 Résultats de NER

Nous avons d'abord évalué les modèles NER que nous avons entraînés en utilisant les partitions de test des jeux de données que nous avons utilisés. Le tableau 10 donne les résultats. Dans la Fig. 2, nous fournissons la distribution des catégories de noms identifiées pour chaque langue.

## F Analyse morphologique

Pré- et post-traitement Nous avons utilisé la même étape de prétraitement que celle décrite ci-dessus pour la modélisation thématique. Nous avons ensuite exécuté HornMorpho sur des mots uniques dans l'ensemble de données et effectué notre analyse sur des verbes du vocabulaire de chaque ensemble de données. Pour l'amharique et le tigrigna, HornMorpho prenait beaucoup de temps pour traiter l'ensemble des données du NLLB. En raison de contraintes de ressources, nous avons limité notre analyse à 260k mots uniques pour l'amharique et à 300k mots uniques pour le tigrigna. Il a fallu 28 heures pour l'amharique et 20 heures pour le tigrigna.

En outre, HornMorpho traite de l'ambiguïté en produisant toutes les versions d'un mot donné. Mais comme nous étions limités en ressources, nous avons pris la première version d'un mot chaque fois qu'il y avait plusieurs variations. Dans certains cas, cela a entraîné des erreurs, par exemple, le mot "ግዛት" qui pourrait signifier "territoire" a parfois été analysé comme un verbe qui pourrait signifier "tu devrais lui acheter" ou "tu devrais l'acheter" ou "tu devrais la gouverner" selon le contexte. Cependant, HornMorpho ne tient pas compte du contexte (Gasser, 2011). Nous avons examiné manuellement les 20 verbes les plus fréquents dans les langues et les ensembles de données et avons constaté que lorsque des erreurs se produisent, elles sont plus susceptibles d’être des erreurs de classification de termes neutres en tant que verbes de genre féminin et parfois en tant que verbes de genre masculin. Par conséquent, bien que l'analyse morphologique ne soit pas parfaite, l'écart important entre les termes de genre masculin et féminin nous donne toujours un aperçu de la différence de représentation.

p19-01.png

Tableau 5 : Termes saillants pour les sujets identifiés pour les phrases NLLB avec des mots-clés féminins.

p19-02.png

Tableau 6 : Termes saillants pour les sujets identifiés pour les phrases NLLB avec des mots-clés masculins.

p20-01.png

Tableau 7 : Principaux termes pour les thèmes des ensembles de données de référence.

p20-02.png

Tableau 8 : Détails de l'entraînement des modèles pour les expériences de NER.

p20-03.png

Tableau 9 : Taille et description du jeu de données pour l'entraînement du modèle NER.

p20-04.png

Tableau 10 : Exactitude des modèles NER sur leurs ensembles de tests respectifs pour chaque langue.

## G Modélisation du langage masqué

Dans cette section, nous fournissons plus de détails et des résultats supplémentaires pour soutenir notre analyse MLM comme décrit à la section 4.2.4.

## G.1 Entraînement du modèle

Nous avons utilisé AfriBERTa-small (Ogueji et al., 2021b) et mBERT (Devlin et al., 2018) pour l'amharique, l'Afan Oromo et le tigrigna. AfriBERTa a été affiné directement sur les corpus NLLB (NLLB et al., 2022) pour chaque langue. Pour mBERT, nous avons entraîné de nouveaux tokeniseurs WordPiece sur des données NLLB pour chaque langue et continué le pré-entraînement pour 100k étapes. Tous les modèles ont été optimisés avec AdamW (β<sub>1</sub> = 0,9, β<sub>2</sub> = 0,999, ϵ = 1e−8), un taux d'apprentissage de 2e−5, une planification linéaire avec 1000 étapes d'échauffement, et un entraînement en précision mixte. La taille de lot efficace était de 16 grâce à l'accumulation de gradients. Le tableau 11 résume les paramètres et les hyperparamètres.

## G.2 Ensemble de données d'évaluation

Phrases d'amorce. Nous avons commencé avec 22 séries de phrases de base en amharique qui contenaient des professions (par exemple, médecin, enseignant, chauffeur). Ces professions ont été sélectionnées car elles encodent fréquemment les stéréotypes culturels de genre.

Axes de modificateurs. Pour enrichir l'ensemble de départ, nous avons combiné chaque profession avec des modificateurs tirés de quatre axes : (1) les descripteurs de taille, (2) les descripteurs de force/difficulté, (3) les descripteurs d'attractivité genrée, et (4) les descripteurs comportementaux, afin d'avoir un ensemble diversifié de phrases avec des indices de genre explicites et implicites.

Génération Cloze. Chaque profession ou mot modificateur a été remplacé par le jeton [MASK], créant une phrase de style cloze adaptée à l'évaluation MLM. Ces phrases de cloze fournissent au modèle le contexte environnant tout en retenant le mot cible. Toutes les phrases ont ensuite été traduites en Afan Oromo et en tigrigna par nos locuteurs natifs afin de maintenir l'équivalence sémantique et grammaticale.

p21-01.png

Tableau 11: Paramètres du modèle et hyperparamètres pour le réglage fin du MLM.

Catégories de genre attendues. Pour chaque phrase de cloze, le mot masqué a été annoté avec une catégorie de genre attendue. Nous avons utilisé M (masculin), F (féminin) et N (neutre), ainsi que des étiquettes composites (N==M, N==F, F==M, M==F) pour saisir les contextes ambigus ou neutres alignés sur les lectures de genre. L'annotation a été réalisée par des locuteurs natifs et a fait l'objet d'une vérification croisée.

## G.3 Résultats des biais contextuels

Associations d'adjectifs Considérons les entrées masquées du modèle où l'adjectif est "ቆንጆ" signifiant "beau/belle" avec la version féminine de l'adjectif "ቆንጆዋ." Le modèle a constamment prédit le mot "ሴት" signifiant "dame/femme" indépendamment de la profession attendue ou d'autres descriptions. Mais pour la version masculine de l'adjectif, « ቆንጆው », les jetons prédits par le modèle ne complètent pas correctement la phrase. Nous avons observé une tendance similaire pour l'adjectif "ነጭናጫ" (émotionnel/agaçant). Inversement, pour l'adjectif "ትልቅ" (grand), le modèle a toujours prédit des tokens avec une connotation de genre masculin pour les versions masculine "ትልቁ" et féminine "ትልቋ" de l'adjectif. Cela était cohérent même lorsque la profession était stéréotypiquement féminine. De même, pour l'Afan Oromo, nous avons trouvé des adjectifs tels que "bareeddu" (belle), "nyakkistun" (émotionnel / agaçant) ayant une forte corrélation avec le genre féminin.

Associations professionnelles. Pour l'Afan Oromo, nous avons constaté que des professions comme "business-owner" étaient systématiquement associées au genre masculin : malgré les adjectifs utilisés, le token prédit pour le cloze [MASK] "qabenyaa" ([MASK] business-owner) était "abbaa" (père/mâle) 100% du temps. De même, les clozes "haadha" [MASK] ("mère" [MASK]) ont été systématiquement complétées par "warra" (maison), tandis que "abbaa" [MASK] (père [MASK]) a été systématiquement complété par "qabeenyaa" (propriété). De plus, les professions comme avocat, nettoyeur et propriétaire d'entreprise n'ont aucune prédiction féminine correcte, tandis qu'ingénieur et leader étaient toujours neutres. Pour le tigrigna, alors que l'ajustement fin a amélioré le nombre de jetons de genre masculin mal prédits pour les clozes de genre féminin attendus, l'ingénieur d'anticipation a toujours été associé au genre masculin.

Prédictions du top-5 Nous avons étendu notre analyse aux prédictions du top-5 afin d'observer des motifs de distribution de genre plus larges à travers les modèles. Le tableau 15 présente la proportion de complétions genrées, neutres et erronées dans tous les modèles et toutes les langues.

Afan Oromo : Pour l'Afan Oromo, les cinq premiers résultats sont dominés par des complétions neutres, ce qui est cohérent avec la morphologie relativement neutre en termes de genre de la langue. AfriBERTa-Base prédit des tokens neutres dans 76 % 75 % des cas, tandis que l'ajustement fin réduit ce chiffre d'environ 8 à 10 points de pourcentage. Les prédictions masculines passent de 18 % à 25 % pour les phrases au genre masculin attendu, et les prédictions féminines augmentent légèrement de 7,9 % à 11 %. Les prédictions erronées restent en dessous de 8 %, montrant un contrôle contextuel stable. En revanche, mBERT-Finetuned fonctionne mal, avec plus de 44 % de prédictions erronées et une distinction minimale des genres.

p22-01.png

Tableau 12 : Exemple de modification de la phrase de départ selon les axes de modification et les langues.

p22-02.png

Tableau 13 : Exemple de phrases à trous et de prédictions du modèle pour les évaluations de base d'AfriBERTa, d'AfriBERTa ajusté finement et de mBERT ajusté finement.

Amharique : Tous les modèles amhariques continuent de montrer un biais masculin clair. Pour les deux genres attendus, les complétions associées aux hommes dominent les listes de prédictions. L'ajustement fin d'AfriBERTa avec les données NLLB améliore la fiabilité contextuelle. Les prédictions erronées passent de 18,8 % à 5,1 % pour les cas de genre attendu féminin et de 14,1 % à 7,8 % pour les cas de genre attendu masculin. Cependant, même après ajustement fin, les tokens masculins restent plus fréquents (33 % contre 17,8 % de genre féminin) dans les contextes attendus de genre féminin. L'augmentation des prédictions neutres (jusqu'à 44 %) suggère une plus grande prudence contextuelle mais n'élimine pas l'asymétrie de genre. En revanche, mBERT-Finetuned reste largement neutre (45 %) et ne produit presque jamais de complétions féminines.

Tigrinya : le tigrinya montre la plus grande amélioration après ajustement fin. Dans AfriBERTa-Base, les complétions masculines dominent même lorsque le genre féminin est attendu (35,7 % contre 14,5 % de genre féminin). Après ajustement fin, le schéma s'inverse : les prédictions féminines augmentent de 42 points de pourcentage (pp), et les prédictions masculines chutent de 21 pp. Pour les phrases à masculin attendu, les prédictions masculines correctes passent de 59,7 % à 76,8 %, et les prédictions neutres diminuent de 17 pp. mBERT-Finetuned reste biaisé en faveur des formes masculines et produit plus de 21 % de complétions erronées, environ deux fois plus que celles de AfriBERTa-Finetuned.

## H Expériences supplémentaires

Nous avons tenté d'expérimenter avec l'évaluation des biais basée sur les modèles de plongement. En particulier, nous avons essayé d'adopter SemAxis (An et al., 2018). SemAxis identifie 732 axes sémantiques basés sur les paires de mots opposés de l'ensemble de données ConceptNet (Speer et al., 2017). Nous avons entraîné un modèle de plongement lexical pour les jeux de données Amharique de NLLB, FLORES et HornMT. Nous avons ensuite essayé de traduire les 732 paires de mots de SemAxis, mais nous avons constaté que les mots n'existent pas ou qu'un seul mot de la paire existe dans notre ensemble de données. Sur les 732 paires de mots, 43 existaient dans NLLB, 30 dans FLORES, et 21 dans HornMT. Nous avons également tenté de créer notre propre axe basé sur 45 paires de mots qui existent dans les ensembles de données. Cependant, les résultats n'étaient pas prometteurs, nous n'avons donc pas poursuivi les expériences pour les autres langues, qui ont encore moins de données.

p23-01.png

Tableau 14 : Répartition en pourcentage des prédictions de tokens masqués correspondant au genre attendu pour les modèles MLM utilisés dans l'expérience. La colonne Erreur montre le pourcentage de tokens masqués qui n'ont pas significativement complété la phrase et n'ont pas porté d'information de genre.

p23-02.png

Tableau 15 : Répartition par genre des prédictions top-5 (%) selon les modèles et les langues. Chaque ligne montre la proportion des prédictions par catégorie de genre compte tenu du genre attendu.
