> Machine translation (fr) of "Stop words in Khoekhoe" by Menno Van Zaanen, Alena Witzlack-Makarevich, https://upjournals.up.ac.za/index.php/dhasa/article/view/6746, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Mots vides en khoekhoe

Menno Van Zaanen, Alena Witzlack-Makarevich

**Affiliations**  
Menno van Zaanen  
South African Centre for Digital Language Resources  
North-West University  
Potchefstroom, South Africa  
  
Alena Witzlack-Makarevich  
University of Bremen  
Bremen, Germany  


## Résumé

Les listes de mots vides sont des ressources utiles qui permettent le filtrage des mots dans des textes qui ne contiennent généralement pas (beaucoup) de contenu. Le filtrage des mots vides peut améliorer l'efficacité et la précision du traitement des données. Les mots vides sont généralement courts et apparaissent très fréquemment dans les textes. Les listes de mots vides dépendent de la langue et de nombreuses langues peu dotées n'ont actuellement pas de listes de mots vides (précises). Dans cet article, nous examinons comment nous pouvons créer, en fonction de la fréquence des mots, une liste de mots vides pour le khoekhoe, qui est une langue peu dotée parlée en Afrique australe. Étant donné que les mots vides ne portent pas beaucoup de contenu, on peut s'attendre à ce qu'ils se produisent de manière cohérente à travers différents textes. Nous comparons les listes de mots les plus fréquents entre les textes de différents genres et quels mots apparaissent dans ces listes de manière cohérente. Nous examinons le chevauchement des mots fréquents dans les textes anglais et les comparons également à une liste de mots vides connue en anglais, et comparons les résultats avec le chevauchement des mots fréquents dans les textes khoekhoe. Les résultats montrent qu'il y a un chevauchement élevé entre les genres pour l'anglais, mais que le chevauchement entre les genres khoekhoe est plus faible. Cela peut être dû à un profil typologique différent de Khoekhoe. Cela signifie que la création d'une liste de mots vides pour Khoekhoe est plus compliquée et nécessite probablement d'autres techniques pour produire une liste de mots vides utile.

## 1 Introduction

Le terme «langue à faibles ressources» fait référence aux langues qui ont des ressources numériques limitées ou inexistantes. Les langues à faibles ressources présentent des défis distincts dans le domaine du traitement du langage naturel en raison de la qualité et de la quantité des ensembles de données annotées et non annotées et d’autres ressources linguistiques nécessaires au développement d’applications de TALN (voir Pakray et coll., 2025; Pava et coll., 2025 pour des aperçus récents). Bien que certaines de ces langues soient souvent d'un intérêt commercial limité ou nul, cela ne signifie pas qu'elles sont moins importantes ou même qu'elles ont moins de locuteurs que les langues bien dotées (par exemple, le persan avec plus de 90 millions de locuteurs selon Eberhard et al. 2025 est parmi les langues sous-dotées). D'autre part, le développement d'applications pratiques de TAL pour les langues à ressources limitées est central pour préserver la diversité linguistique, favoriser l'inclusion dans le monde numérique, et fournir une base solide pour élargir notre compréhension de la capacité linguistique humaine et de la diversité linguistique (Pakray et al., 2025).

Beaucoup de langues parlées en Afrique, en particulier en Afrique australe, sont considérées comme des langues à faibles ressources. L'une de ces langues est le khoekhoe, qui manque également de nombreuses ressources. Le khoekhoe n'a pas une forte présence en ligne (par exemple, sur les sites web ou les médias sociaux), et (en partie à cause du manque de matériel d'entraînement en linguistique informatique disponible) il n'y a pas de prise en charge dans de nombreux outils, comme dans les traitements de texte, bien qu'un dictionnaire en ligne participatif soit actuellement en cours de compilation et qu'un treebank Universal Dependencies de 27 000 tokens ait été récemment publié (Tulchynska et al., 2025b,a).

L'une des ressources de base du TAL pour une langue est une liste de mots vides. Une telle liste fournit les mots qui, en général, ne portent pas (beaucoup) de sens (voir par exemple, Luhn 1957; Lo et al. 2005; Manning et al. 2008). Nous discutons des spécificités des mots vides en détail dans la Section 2.1. Pour remédier à la rareté des ressources numériques pour le khoekhoe, dans cet article, nous étudions la compilation d'une liste de mots vides en khoekhoe. Pour identifier les mots vides khoekhoe, nous nous appuyons sur l'idée que les mots vides apparaissent fréquemment dans les textes (Fox, 1989). Si, toutefois, nous utilisons des textes sur un sujet particulier, ces textes auront une distribution différente des fréquences des mots par rapport aux textes sur un autre sujet (voir, par exemple, Kilgarriff 1997). Pour identifier les mots vides, nous pouvons comparer les listes de fréquences de textes de différents genres. Les mots qui apparaissent fréquemment même si les sujets des textes sont différents sont probablement des mots vides.

Pour tester l'idée de fréquences élevées cohérentes d'un ensemble de mots entre des textes de différents genres, nous étudions d'abord la cohérence des mots à haute fréquence dans les textes anglais à travers différents genres. Nous pouvons comparer ces mots à une liste de mots vides connue pour l'anglais. Ensuite, nous appliquons la même approche aux textes de Khoekhoe dans différents genres.

Cet article est structuré comme suit. Nous fournissons d'abord quelques éléments de contexte sur les mots vides ainsi que sur la langue khoekhoe dans la Section 2. Ensuite (section 3), nous présentons la méthodologie utilisée, qui comprend une brève description des corpus utilisés et l'approche pratique adoptée. Après avoir appliqué l'approche aux textes des corpus, nous présentons les résultats dans la section 4 et nous en discutons dans la section 5. Enfin, dans la section 6, nous concluons.

## 2 Contexte

## 2.1 Mots vides

Les listes de mots vides sont des listes de mots qui n'ont pas (beaucoup) de sens et ont donc un faible pouvoir de discrimination, par exemple, lors de l'indexation de documents ou du traitement de requêtes (voir par exemple Luhn 1957 ; Lo et al. 2005 ; Manning et al. 2008) et peuvent donc être de peu d'aide pour la recherche d'information. Ces mots apparaissent généralement très fréquemment (Fox, 1989) dans tous types de textes et sont également généralement très courts, comme the, of, and, et to.

Les listes de mots vides ont traditionnellement été développées dans le contexte du domaine de la recherche d'information (van Rijsbergen, 1979; Baeza-Yates et Ribeiro-Neto, 1999). Pour rechercher des documents dans une grande collection de documents basée sur une requête de recherche, on s'appuie sur des indices qui identifient efficacement les documents contenant des termes de requête. L'inclusion de mots dans l'index qui ne décrivent pas le contenu n'aide pas à identifier les documents pertinents, ne fait que prendre de la mémoire et ralentir la recherche. En particulier, cela s'applique aux mots fréquemment utilisés qui ne contribuent pas à l'identification des documents pertinents. Par conséquent, on s’attendait à ce que l’élimination des mots qui ne décrivent pas habituellement le contenu profite à l’ensemble du processus (Huston et Croft, 2010).

Inspiré par le travail de Luhn (1957), plusieurs listes de mots vides précompilées ont été générées. La plus ancienne est la liste de mots vides de Van Rijsbergen (ou "liste Van", (van Rijsbergen, 1979)), qui comprend 250 mots vides basés sur la fréquence des mots. La liste de mots vides de Brown (Fox, 1989), que nous utilisons dans cette étude, est composée de 421 mots vides et est également partiellement basée sur la fréquence des mots. Les mots les plus fréquents incluent the, and, a, that, et was. Certains des mots fréquents ont été retirés de la liste car ils étaient considérés comme trop importants en tant que termes d'index potentiels (donc trop utiles pour la recherche). Ils comprennent business, family et house. De plus, 26 mots ont été ajoutés manuellement à la liste car on s’attendait à ce qu’ils soient fréquents dans certains genres. Ils incluent sure, behind et whether. Ces listes sont connues sous le nom de listes de mots vides classiques ou standard. Ces listes classiques de mots vides ont été critiquées pour être trop génériques et dépassées, et diverses alternatives à la compilation et à la gestion des listes de mots vides ont été proposées, y compris, par exemple, celles basées sur la technique TF-IDF (Term Frequency-Inverse Document Frequency), voir par exemple (Saif et al., 2014) pour un aperçu et Chavan et al. (2024) pour un exemple de son application dans la langue à ressources limitées Marathi.

Plusieurs listes de mots vides existent pour l'anglais. Il peut s'agir de listes relativement génériques qui se concentrent sur des mots qui ne sont pas utiles en général pour identifier des documents pertinents, mais, en outre, selon la tâche, certaines listes peuvent également contenir des mots porteurs de sens qui ne sont pas utiles pour l'identification de documents pertinents dans un domaine particulier (Hvitfeldt et Silge, 2021).

Une liste de mots vides est une ressource numérique importante qui a une fonction habilitante et en tant que telle est essentielle pour de nombreuses autres ressources numériques. Par exemple, les mots vides sont utiles dans des situations pratiques, telles que la recherche d'information (van Rijsbergen, 1979; Baeza-Yates et Ribeiro-Neto, 1999), la classification de texte (Uysal et Gunal, 2014), l'analyse de sentiment (Saif et al., 2014), et même l'attribution d'auteurs (Zhao et Zobel, 2005). Bien que dans les systèmes modernes de recherche d'information, l'utilisation de listes de mots vides soit moins courante (Jurafsky et Martin, 2025), la suppression des mots vides reste utile dans diverses tâches de TAL.

## 2.2 La langue Khoekhoe

Le khoekhoe, également connu sous le nom de nama-damara (ISO 639-3: naq; Glottocode: nama1264), est une langue khoe de la famille khoe-kwadi (Güldemann, 2014). Khoekhoe représente un continuum dialectal (Haacke, 2018). Il comprend deux variétés septentrionales (Hai Şom et } Ākhoe) qui diffèrent considérablement des variétés centrales et méridionales, lesquelles sont plus proches de ce qui est considéré comme le khoekhoe standardisé. Cet article est basé sur un corpus qui contient des textes écrits en khoekhoe standardisé et inclut des données orales uniquement pour ces dernières variétés.

Khoekhoe est parlé principalement dans le centre et le sud de la Namibie. Avec environ 245 000 locuteurs (11,8 % de la population totale de la Namibie), le khoekhoe est la deuxième langue la plus parlée dans le pays après l'oshiwambo (Namibia Statistics Agency, 2011). Bien que le khoekhoe soit bien documenté et reçoive une reconnaissance officielle en tant que langue d'enseignement dans le système éducatif namibien (Brenzinger, 2013), et bien qu'il s'agisse de la plus grande langue clic non bantoue en Afrique, Haacke et Eiseb (2002) la considèrent comme une « langue en voie de disparition ». Le khoekhoe possède une tradition littéraire limitée, historiquement confinée aux lecteurs scolaires et aux textes religieux compilés par des missionnaires.

Les autres langues khoïsan, y compris les treize autres langues khoé-kwadi, ont encore moins de ressources numériques que le khoekhoe. À notre connaissance, aucun corpus numérique accessible de taille substantielle n'existe pour ces langues, pas même une traduction de la Bible, l'une des œuvres les plus largement traduites pour les langues sous-dotées (Pava et al., 2025).

L'inventaire phonémique du khoekhoe comprend 20 phonèmes de clic, avec quatre articulations primaires de clic (dentale, alvéolaire, palatale et latérale) et cinq articulations secondaires (Haacke, 2013, pp. 54–55). Comme dans d'autres langues khoïsanes (cf. Nakagawa et al. (2023)), les racines khoekhoe sont soumises aux restrictions phonotaxiques suivantes: La forme canonique de la racine est C<sub>1</sub>V1C2V2 (par exemple, }khoro 'bouteille'), où seulement quatre consonnes peuvent apparaître en C2: w, r, m et n. Les deux autres formes possibles de racines sont C<sub>1</sub>V1V2 et C<sub>1</sub>V1N (par exemple, xai 'kudu' et xam 'lion' respectivement). Ces structures résultent historiquement de l'élision de la consonne intervocalique C2. N dans cette dernière structure représente les consonnes nasales m ou n. Lorsque V 1 et V 2 sont identiques, il en résulte une longue voyelle orale ou nasale. Les voyelles longues orales sont représentées par le caractère vocalique avec un macron, par exemple, <ā>. Les voyelles nasales longues sont représentées par le caractère de voyelle avec un symbole de circonflexe, par exemple, <â>. Le corpus utilisé dans cette étude suit l'orthographe standard du khoekhoe telle qu'exposée dans Curriculum Committee for Khoekhoegowab (2003). Bien que le khoekhoe soit une langue tonale, présentant quatre tons de registre distinctifs (Haacke, 1999), les tons ne sont pas marqués dans l'orthographe standard et sont également absents dans le corpus khoekhoe présenté ici.

## 3 Méthodologie

En général, comme mentionné dans la Section 2, les mots vides sont très fréquents et ne sont pas des mots de contenu. Cela nous donne un moyen de les identifier automatiquement. Tout d'abord, tout comme Fox (1989), nous pouvons prendre les mots les plus fréquents de la langue (basés sur un corpus) comme notre liste de mots vides. Deuxièmement, sur la base de la notion de contexte mentionnée par Hvitfeldt et Silge (2021), nous pouvons améliorer l’approche basée uniquement sur la fréquence en prenant en compte l’utilisation des mots dans différents genres de textes.

Pour identifier des mots vides potentiels, nous examinons quels mots sont à la fois très fréquents et, en même temps, indépendants du genre, en adoptant une approche fondée sur les données. En partant d'un corpus contenant des textes de différents genres, nous pouvons facilement classer les mots en fonction de leur fréquence par genre. Les mots vides sont alors ceux qui sont bien classés et qui se chevauchent entre les différents genres.

Nous appliquons cette approche à un corpus Khoekhoe composé de textes avec des informations de genre correspondantes. Nous comparons ensuite les résultats de Khoekhoe à ceux d'un corpus anglais (avec des informations de genre). Pour l'anglais, nous pouvons également comparer les mots indépendants du genre les plus fréquents avec une liste de mots vides connue.

Nous décrivons d'abord les corpus et la liste de mots vides que nous utilisons (Section 3.1), suivie d'une description de l'approche adoptée (Section 3.2).

## 3.1 Collectes de données

Dans l'étude actuelle, nous avons utilisé deux corpus. Le premier est un corpus de textes de Khoekhoe, qui est le centre principal de la recherche. Le second est le corpus Brown, que nous utilisons comme corpus de référence en anglais, ce qui nous permet d'étudier si l'approche appliquée au khoekhoegowab se comporte de manière similaire à celle appliquée à l'anglais. En outre, nous pouvons comparer le comportement des mots anglais les plus fréquents par rapport à une liste de mots vides connue. Ces ressources sont décrites ici plus en détail.

Le corpus de Khoekhoe utilisé dans cette étude a été compilé à partir de diverses sources. Il comprend des textes de six genres tels que décrits dans le tableau 3. Le genre parlé (Conversation) comprend principalement des conversations dyadiques entre amis, parents et collègues et a été collecté à Windhoek en 2023. Les conversations ont été transcrites en Khoekhoe par des étudiants de l'Université de Namibie. Les genres écrits comprennent plusieurs livres de fiction (Fiction), des manuels scolaires (Apprentissage), des articles de journaux de l'édition khoekhoe du journal namibien New Era (Presse), une traduction de la Bible en khoekhoe (Religion), ainsi que quelques autres types de textes regroupés sous Divers (par exemple, plusieurs textes procéduraux et des traductions de sous-titres de films). Le corpus est traité en R et tokenisé en utilisant unnest_tokens() du paquet tidytext (Silge et Robinson, 2016).

Le corpus Brown (Kučera et Francis, 1967) est une collection d'échantillons de texte (500 échantillons d'anglais américain avec chacun un peu plus de 2000 jetons). Les échantillons de texte sont divisés en différents genres : Belles-Lettres, Fiction (avec subdivisions : général, mystère, science, aventure, romance), Humour, Apprentissage, Divers : publications gouvernementales et d'entreprise (Divers), Savoir populaire, Presse (avec subdivisions : reportage, éditorial et critiques), Religion, et Compétences et loisirs. Un aperçu des genres du corpus Brown peut être trouvé dans le Tableau 4.

En annexe (dans les tableaux 3 et 4), nous fournissons un aperçu des distributions des mots pour les deux corpus où nous combinons les subdivisions. Pour l'analyse, cependant, dans cet article, nous nous concentrons uniquement sur les cinq genres que l'on peut trouver dans les deux corpus. La distribution des mots dans ces genres des deux corpus peut être trouvée dans le tableau 1. Notez que les deux corpus sont d'environ la même taille et que l'échantillon utilisé dans les expériences est également de taille similaire, bien que la distribution des jetons soit un peu différente.

Tableau 1 : Distribution des mots par genre utilisés dans l'approche des corpus Khoekhoe et Brown.

p04-01.png

Afin de pouvoir comparer les mots les plus fréquents dans les différents genres anglais, nous prenons la liste de mots vides pour l'anglais du NLTK Stopwords Corpus (Bird et al., 2009). Cette liste de mots vides se compose de 198 mots anglais.

## 3.2 Méthode

Pour étudier si nous pouvons utiliser les N premiers mots en khoekhoe pour identifier les mots vides, nous prenons le corpus tel que décrit dans la section 3.1. Nous subdivisons le corpus dans les différents genres et utilisons les genres comme décrit dans le tableau 1. Pour chaque genre, nous classons ensuite les mots en fonction de la fréquence et prenons les N premiers mots. Ensuite, nous mesurons le chevauchement des N premiers mots par paires pour tous les genres du corpus. Nous appliquons également la même approche au corpus Brown. Cela nous permet de comparer le comportement des mots les plus fréquents à travers les genres entre le khoekhoe et l’anglais.

Nous nous attendons à ce que les mots vides apparaissent parmi les N premiers mots, mais le classement de ces mots (dans le top N) est sans importance. Nous sommes simplement intéressés par le fait que les mêmes mots apparaissent en haut des listes de fréquences. Une métrique qui mesure le chevauchement d'éléments entre deux ensembles est le coefficient Jaccard. L'application de cette métrique à nos listes de fréquences calcule la proportion du nombre de mots de l'intersection des deux ensembles sur le nombre de mots de l'union des deux ensembles. Les coefficients de Jaccard varient entre 1 (chevauchement complet) et 0 (aucun chevauchement). Lorsque A et B sont les ensembles des N mots les plus fréquents dans deux genres, le coefficient Jaccard peut être calculé comme suit.

p04-02.png

Bien que nous ne sachions pas combien de mots doivent être contenus dans une liste de mots vides, la liste de mots vides en anglais du NLTK nous donne une estimation approximative. Bien que différentes listes de mots vides puissent avoir des longueurs différentes, étant donné que la liste de mots vides en anglais de NLTK contient environ 200 mots, nous étudions les coefficients de Jaccard en faisant varier N de 1 à 200.

Notez que pour que nous puissions comparer la liste de mots vides en anglais avec les genres anglais, nous devons nous assurer que nous avons un classement de fréquence pour les mots dans la liste de mots vides NLTK aussi. Malheureusement, la liste de mots vides NLTK est classée par ordre alphabétique. Nous calculons le classement de ces mots vides en fonction de la fréquence d'apparition dans le corpus Brown complet.

En résumé, pour chacun des genres, nous classons d'abord tous les mots en fonction de leur fréquence. Ensuite, nous sélectionnons les N premiers mots (où N va de 1 à 200) et calculons les coefficients de Jaccard en comparant les genres par paires. Pour obtenir une vue d'ensemble de ces coefficients, ils peuvent être tracés. Notons qu'en plus des comparaisons par paires entre les genres, pour l'anglais nous calculons également les coefficients de Jaccard entre les genres et la liste de mots vides NLTK (Stop words) ainsi que l'ensemble du corpus (Total).

## 4 Résultats

Pour chaque paire de genres, nous comparons le chevauchement des N premiers mots en utilisant les coefficients de Jaccard. Nous pouvons maintenant examiner la signification statistique de l'effet de la paire de genres considérée et de la source (soit Khoekhoe ou Brown) sur les coefficients de Jaccard. Nous constatons que les deux variables ont un impact statistiquement significatif sur les coefficients de Jaccard (p < .0001). La variable indépendante paire de genres représentait 15 % de la variance dans le chevauchement des N mots les plus fréquents (η2 p = .15), tandis que la variable corpus représente 26 % (η2 p = .26) de la variation. L'exécution d'une analyse TukeyHSD sur le modèle statistique indique qu'il existe des différences statistiquement significatives entre les deux corpus (p < .0001) et qu'il existe des différences significatives (p < .05) entre la plupart des paires de genres. Nous fournissons un aperçu des comparaisons entre les paires de genres qui ne sont pas statistiquement significatives (avec α = .05 dans le Tableau 2). Lorsque les comparaisons entre les paires sont insignifiantes, cela correspond aux graphiques de la figure 1 dont les formes sont les mêmes.

Une exploration plus approfondie peut être faite en visualisant les coefficients Jaccard à la fois pour les corpus et les paires de genres, comme dans la figure 1. Chaque tracé individuel représente les coefficients de Jaccard (représentés sur l'axe des y) pour les N premiers mots (représentés sur l'axe des x). Tous les graphiques contiennent des informations sur les corpus Khoekhoe (ligne pointillée) et Brown (ligne continue). Les coefficients Jaccard élevés indiquent un grand chevauchement et les coefficients faibles un petit chevauchement. En outre, la ligne du bas représente les coefficients Jaccard pour les différents genres du corpus Brown et la liste de mots vides classés en anglais de la NLTK. Une comparaison similaire n'est pas possible pour le khoekhoe car nous ne disposons pas d'une liste de mots vides en khoekhoe.

La figure 1 suggère un certain nombre d'observations. Tout d'abord, nous voyons qu'avec l'augmentation de N (c'est-à-dire les mots les plus fréquents utilisés pour la comparaison), les coefficients Jaccard diminuent, mais se stabilisent à environ 100 mots pour l'anglais et à moins de 50 mots pour Khoekhoe. Cela indique que lorsque N est très petit, de nombreux mots les plus fréquents entre les genres sont les mêmes. L'augmentation du nombre de mots considérés conduit à des différences plus grandes entre les genres.

Deuxièmement, globalement, les coefficients de Jaccard Khoekhoe sont généralement plus bas (sauf pour la comparaison entre les genres Fiction et Apprentissage et avec un faible N pour Fiction et Religion). Cela indique que la plupart des genres comparés ne partagent pas beaucoup de mots parmi les N mots les plus fréquents.

Troisièmement, les coefficients de Jaccard de Khoekhoe ne montrent généralement pas un pic cohérent avec un faible N. Ce n'est pas ce à quoi nous nous attendions. Cela signifie que même si nous considérons uniquement les mots vraiment les plus fréquents (en prenant N très petit), le chevauchement entre les mots des différents genres est très faible. En d'autres termes, le Khoekhoe ne semble pas avoir de mots fréquents ou de mots vides cohérents comme l'anglais.

Quatrièmement, en regardant les coefficients de Jaccard de la liste de mots vides en anglais et les différents genres, nous voyons que les coefficients (pour la plupart des genres) diminuent après environ 75 mots, mais restent globalement relativement élevés (entre 0,5 et 0,25). Cela indique qu'il y a relativement beaucoup de mots vides dans les mots anglais les plus fréquents dans les différents genres. Les coefficients de Jaccard plus faibles avec un N plus élevé indiquent qu'à ce stade, des mots fréquents sont trouvés qui ne sont pas contenus dans la liste des mots vides.

Cinquièmement, nous voyons que lorsque nous comparons la liste de mots vides avec l'ensemble du corpus Brown, jusqu'à environ N = 75 les coefficients de Jaccard sont extrêmement élevés. Après cela, les coefficients de Jaccard diminuent, ce qui indique que les mots non-vides sont présents parmi les mots les plus fréquents du corpus.

## 5 Discussion

L'idée derrière l'étude décrite ici est que les mots vides sont des mots fréquents qui se produisent (souvent) dans tous les types de texte. En tant que tels, une comparaison entre les mots les plus fréquemment utilisés dans différents genres devrait permettre d'identifier ces mots vides. Pour étudier cela, nous avons comparé les mots les plus fréquents entre les paires de genres en utilisant le coefficient de Jaccard et nous l'avons fait pour les corpus khoekhoe et anglais.

Les résultats montrent que l'approche donne des résultats différents pour les corpus Khoekhoe et anglais. Non seulement les coefficients de Jaccard pour Khoekhoe sont généralement inférieurs à ceux de l'anglais, mais les (petits) pics que l'on peut voir dans les résultats anglais ne sont pas présents dans les résultats de Khoekhoe.

p06-01.png

Figure 1 : Vue d'ensemble des comparaisons par paires entre les genres dans les corpus Brown (ligne continue) et Khoekhoe (ligne pointillée). Les coefficients Jaccard (représentés sur les axes y) sont calculés pour les N premiers mots où N varie de 1 à 200 (représentés sur les axes x). Notez que les données des mots vides ne sont disponibles que pour les données Brown.

Tableau 2 : Aperçu des comparaisons par paires qui ne sont pas significativement différentes des autres comparaisons par paires.

p07-01.png

Ces résultats sont quelque peu inattendus ; nous nous attendions à ce que les mots vides khoekhoé se comportent comme les mots vides anglais. Les propriétés linguistiques de Khoekhoe, cependant, peuvent fournir une réponse à cela. Bien que le khoekhoe soit comparable à l'anglais en termes de complexité morphologique, ses mots grammaticaux fréquents (particules et auxiliaires, par exemple) n'ont qu'occasionnellement plus d'une forme de mot, tandis qu'en anglais de nombreux mots non lexicaux fréquents possèdent des formes de mot fréquentes, qui constituent ensemble une proportion substantielle de la liste des 200 premiers. Par exemple, il n'y a que deux tokens de marqueur de négation en khoekhoe (le très fréquent tama au présent et au passé et le moins fréquent tide au futur). Dans la liste de mots vides NLTK pour l'anglais, d'autre part, il y a environ 30 éléments avec le marqueur négatif, y compris des formes orthographiques telles que aren, aren't, didn, didn't, etc. (qui sont essentiellement liées à la variation dans la tokenisation). Une abondance similaire de formes de mot se trouve avec les pronoms, par exemple, en plus de you, la liste comprend you'd, you'll, you're et you've, ainsi que your et yours. Aucune variation comparable dans les formes pronominales fréquentes n'existe en khoekhoe, bien qu'il y ait beaucoup plus de types de pronoms personnels, y compris des très peu fréquents, tels que sāse pour la première personne inclusive plurielle féminine (c'est-à-dire « nous » au sens de la locutrice et des auditrices incluant).

Essentiellement, alors que la gamme des mots grammaticaux à haute fréquence est couverte d'environ 50 mots dans Khoekhoe, après cela divers mots de contenu (noms, verbes, adverbe) commencent à apparaître dans la liste des 200 premiers. Ils varient à leur tour de manière plus substantielle entre les genres. D'autre part, en anglais, il y a beaucoup plus de formes de mots à haute fréquence de certains des mots grammaticaux les plus omniprésents, qui sont plus uniformément répartis entre les genres.

Si nous examinons les coefficients de Jaccard entre les mots vides anglais de la liste de mots vides et les différents genres, nous voyons également que les coefficients se stabilisent relativement rapidement. Selon (un peu) le genre considéré, les coefficients sont relativement élevés jusqu'à environ N = 75. Après cela, les coefficients de Jaccard diminuent. Cela indique qu'à partir de ce point, les mots de contenu deviennent plus fréquents. Cela correspond au fait que les mots vides ne sont pas toujours dans le top des mots les plus fréquents. De cela, nous pouvons apprendre que le développement d'une liste de mots vides ne peut pas seulement s'appuyer sur la fréquence des mots. Une analyse approfondie des mots vides est nécessaire.

## 6 Conclusion

Les listes de mots vides sont des ressources utiles pour un large éventail de tâches de traitement automatique des langues. Pour de nombreuses langues à faibles ressources, cependant, ces listes ne sont pas disponibles. Dans cet article, nous examinons si nous pouvons développer des listes de mots vides basées sur des informations de fréquence de mots provenant de corpus dans différents genres.

Les travaux antérieurs sur l'identification des listes de mots vides reposaient sur l'hypothèse que les mots vides sont très fréquents et constamment très fréquents à travers les documents. Cela signifie qu'en examinant le chevauchement des mots très fréquents entre documents (ou entre documents de genres différents), nous devrions être en mesure d'identifier les mots vides. Ici, nous appliquons cette approche à un corpus anglais (Brown) et Khoekhoe qui contient des documents classés dans différents genres. Nous utilisons le coefficient Jaccard pour mesurer le chevauchement entre les mots dans les différents genres.

Les résultats montrent que le corpus anglais présente des coefficients de Jaccard relativement élevés pour la comparaison de différents genres, ce qui indique que les mots vides (pris à partir d'une liste de mots vides connue) sont effectivement souvent présents en haut des listes de mots classés par fréquence. Cependant, pour le khoekhoe, les coefficients de Jaccard sont beaucoup plus faibles, ce qui signifie qu'il y a plus de variation dans les mots qui apparaissent fréquemment dans différents genres.

## Limites

La recherche présentée dans cet article présente un certain nombre de limitations. Premièrement, le choix des genres et (la quantité de) textes peuvent avoir une influence sur les résultats. Cependant, étant donné que les deux corpus contiennent environ 1 million de tokens, cette influence peut être limitée. D'autre part, il convient de noter que dans l'ensemble, moins de textes ont été inclus dans le corpus de Khoekhoe (par exemple, seulement quelques longs textes en fiction) et certains genres (Religion) étaient massivement surreprésentés, ce qui aurait pu fausser les similitudes et les différences entre certains genres et entre les genres spécifiques et les fréquences totales.

Deuxièmement, selon la tâche, une liste de mots vides légèrement différente peut être requise. Alors que pour certaines tâches, par exemple, les verbes modaux ou les adverbes fréquents ne sont pas pertinents, pour d'autres ils peuvent l'être. Cela signifie qu'une liste de mots vides générique n'est pas toujours utile.

Enfin, pour des raisons pratiques, nous avons choisi d'utiliser la liste de mots vides existante pour l'anglais comme référence, cependant, comme nous le discutons ci-dessus, la liste de mots vides en anglais contient un grand nombre de formes de mots et de variantes d'orthographe (par exemple, liées aux décisions de tokenisation) pour de nombreux éléments non informatifs. Une comparaison des éléments à haute fréquence du khoekhoe avec d'autres langues pourrait donner une image plus similaire.

## Notes

1 Voir https://lexikhoe.com/.

2 Le corpus Brown peut être téléchargé depuis https://raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/corpora/brown.zip.

3 Voir https://raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/corpora/stopwords.zip.

## Références

Ricardo Baeza-Yates and Berthier Ribeiro-Neto. 1999. Modern information retrieval. Addison-Wesley Publishing Company, Reading, MA, USA.

Steven Bird, Ewan Klein, and Edward Loper. 2009. NLTK: The natural language toolkit. In Proceedings of the ACL 2009 Interactive Demonstrations, pages 66–71. Association for Computational Linguistics.

Matthias Brenzinger. 2013. The twelve modern Khoisan languages. In Alena Witzlack-Makarevich and Martina Ernszt, editors, Khoisan languages and linguistics: Proceedings of the 3rd International Symposium, July 6-10, 2008, Riezlern/Kleinwalsertal, Research in Khoisan Studies. Cologne: Rüdiger Köppe.

Rohan Chavan, Vishal Madle, Gaurav Patil, and Raviraj Joshi. 2024. Curating stopwords in Marathi - A TF-IDF approach. In 2024 IEEE 9th International Conference for Convergence in Technology (I2CT), page 1–6. IEEE.

Curriculum Committee for Khoekhoegowab. 2003. Khoekhoegowab: 3||î Xoaigaub. Gamsberg Macmillan, Windhoek.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2025. Ethnologue: Languages of the World, 28 edition. SIL International, Dallas, TX, USA.

Christopher Fox. 1989. A stop list for general text. ACM SIGIR Forum, 24(1-2):19–35.

Tom Güldemann. 2014. 'Khoisan' linguistic classification today. In Tom Güldemann and Anne-Maria Fehn, editors, Beyond 'Khoisan': Historical relations in the Kalahari Basin, pages 1–41. John Benjamins, Amsterdam.

Wilfrid H. G. Haacke. 1999. The tonology of Khoekhoe (Nama/Damara). Rüdiger Köppe, Cologne.

Wilfrid H. G. Haacke. 2018. Khoekhoegowab (Nama/Damara). In The social and political history of Southern Africa's languages, pages 133–158. Palgrave Macmillan, London.

Wilfrid H. G. Haacke and Eliphas Eiseb. 2002. A Khoekhoegowab dictionary with an English–Khoekhoegowab index. Gamsberg Macmillan, Windhoek.

Wilfrid H.G. Haacke. 2013. Phonetics and phonology: Namibian Khoekhoe (Nama/Damara). In Rainer Vossen, editor, The Khoesan languages, pages 51–56. Routledge, London.

Samuel Huston and W. Bruce Croft. 2010. Evaluating verbose query processing techniques. In Proceedings of the 33rd International ACM SIGIR Conference on Research and Development in Information Retrieval, pages 291–298, New York, NY, USA. Association for Computing Machinery.

Emil Hvitfeldt and Julia Silge. 2021. Supervised Machine Learning for Text Analysis in R. Chapman and Hall/CRC.

Daniel Jurafsky and James H. Martin. 2025. Speech and Language Processing: An Introduction to Natural Language Processing, Computational Linguistics, and Speech Recognition with Language Models, 3rd edition. Online manuscript released August 24, 2025.

Adam Kilgarriff. 1997. Putting frequencies in the dictionary. International Journal of Lexicography, 10(2):135–155.

Henry Kučera and W. Nelson Francis. 1967. Computational analysis of present-day American English. Brown University Press, Providence.

Rachel T.-W. Lo, Ben He, and Iadh Ounis. 2005. Automatically building a stopword list for an information retrieval system. Journal of Digital Information Management: Special Issue on the 5th Dutch-Belgian Information Retrieval Workshop (DIR '05), 3(1):3–8.

Hans Peter Luhn. 1957. A statistical approach to mechanized encoding and searching of literary information. IBM Journal of Research and Development, 1(4):309–317.

Christopher D. Manning, Prabhakar Raghavan, and Hinrich Schütze. 2008. Introduction to information retrieval. Cambridge University Press, Cambridge.

Hirosi Nakagawa, Alena Witzlack-Makarevich, Daniel Auer, Anne-Maria Fehn, Linda Ammann Gerlach, Tom Güldemann, Sylvanus Job, Florian Lionnet, Christfried Naumann, Hitomi Ono, and Lee J. Pratchett. 2023. Towards a phonological typology of the Kalahari Basin Area languages. Linguistic Typology, 27(2):509–535.

Namibia Statistics Agency. 2011. Namibia household income & expenditure survey 2009/2010. Technical report, Namibia Statistics Agency, Windhoek.

Partha Pakray, Alexander Gelbukh, and Sivaji Bandyopadhyay. 2025. Natural language processing applications for low-resource languages. Natural Language Processing, 31(2):183–197.

Juan N. Pava, Caroline Meinhardt, Haifa Badi Uz Zaman, Toni Friedman, Sang T. Truong, Daniel Zhang, Elena Cryst, Vukosi Marivate, and Sanmi Koyejo. 2025. Mind the (language) gap: Mapping the challenges of LLM development in low-resource language contexts. White paper, Stanford Institute for Human-Centered AI (HAI) / The Asia Foundation / University of Pretoria. Available online.

Hassan Saif, Miriam Fernandez, Yulan He, and Harith Alani. 2014. On stopwords, filtering and data sparsity for sentiment analysis of Twitter. In Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC'14), pages 810–817, Reykjavik, Iceland. European Language Resources Association (ELRA).

Julia Silge and David Robinson. 2016. Tidytext: Text mining and analysis using tidy data principles in R. Journal of Open Source Software, 1(3):37.

Kira Tulchynska, Sylvanus Job, and Alena Witzlack-Makarevich. 2025a. Universal Dependencies treebank for Khoekhoe (KDT). In Proceedings of the Eighth Workshop on Universal Dependencies (UDW, SyntaxFest 2025), pages 119–128, Ljubljana, Slovenia. Association for Computational Linguistics.

Kira Tulchynska, Alena Witzlack-Makarevich, Sylvanus Job, and Michael Hahn. 2025b. Universal dependencies treebank for khoekhoe (KDT). In Daniel Zeman and et al., editors, Universal Dependencies 2.16. Universal Dependencies Consortium.

Alper Kursat Uysal and Serkan Gunal. 2014. The impact of preprocessing on text classification. Information processing & management, 50(1):104–112.

C. J. van Rijsbergen. 1979. Information Retrieval, 2nd edition. University of Glasgow, Glasgow, UK. Printout.

Ying Zhao and Justin Zobel. 2005. Effective and scalable authorship attribution using function words. In Asia Information Retrieval Symposium, pages 174–189. Springer.

## A Visualisation de collections de données complètes

Dans l'article, nous avons sélectionné uniquement les genres des corpus Khoekhoe et Brown qui apparaissent dans les deux corpus. Ici, nous fournissons des informations similaires au tableau 1, mais maintenant pour le corpus Khoekhoe complet dans le tableau 3 et le corpus Brown complet (après suppression des jetons non-mots) dans le tableau 4. Des graphiques similaires à celui de la figure 1 peuvent être trouvés dans la figure 2 pour tous les genres Khoekhoe et dans la figure 3 pour tous les genres Brown.

Tableau 3 : Répartition des mots par genre dans le corpus Khoekhoe complet.

p10-01.png

Tableau 4 : Distribution des mots par genre dans le corpus Brown complet. Les genres Presse et Fiction sont combinés à ce niveau. Tous les tokens non-mots sont supprimés.

p10-02.png

p11-01.png

Figure 2 : Aperçu des comparaisons par paires entre les genres dans le corpus complet Khoekhoe. Les coefficients de Jaccard (représentés sur les axes des y) sont calculés pour les N mots principaux où N varie de 1 à 200 (représentés sur les axes des x).

p12-01.png

Figure 3 : Aperçu des comparaisons par paires entre les genres dans le corpus Brown complet. Les coefficients de Jaccard (représentés sur les axes des y) sont calculés pour les N mots principaux où N varie de 1 à 200 (représentés sur les axes des x). De plus, les données des mots vides sont fournies.
