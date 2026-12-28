> Machine translation (fr) of "Morphology-based investigation of differences between spoken and written isiZulu" by Marais Laurette, Ilana Wilken, https://upjournals.up.ac.za/index.php/dhasa/article/view/3860, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Étude morphologique des différences entre isiZulu parlé et écrit

Marais Laurette, Ilana Wilken

**Affiliations**  
Marais, Laurette  
CSIR  
  
Wilken, Ilana  
CSIR  


## Résumé

Des recherches visant à décrire et quantifier les différences entre la langue parlée et la langue écrite ont été réalisées pour des langues telles que l'anglais, mais pas pour l'isiZulu. Dans cet article, nous présentons une investigation quantitative de ces différences en considérant la morphologie des tokens dans un corpus d'isiZulu transcrit à l'oral et un corpus d'isiZulu écrit. Nous utilisons des étiquettes de morphèmes comme proxy pour des caractéristiques qui diffèrent typiquement entre la langue parlée et la langue écrite, et calculons les différences relatives de l'occurrence d'étiquettes de morphèmes spécifiques à partir d'analyses produites par ZulMorph, un analyseur morphologique à états finis pour l'isiZulu. Cette analyse présente des informations qui pourraient éclairer le développement d'applications informatiques à commande vocale pour isiZulu.

## Mots-clés

langue parlée, langue écrite, informatique vocale, isiZulu

## 1 Introduction

Des études visant à examiner les différences entre la parole et l'écriture ont été menées par des chercheurs de divers domaines pour diverses raisons. D'un point de vue anthropologique, la compréhension de ces différences contribue à l'étude de l'évolution culturelle et du rôle que jouent l'écriture et la littératie dans la culture humaine. Les éducateurs et les psychologues ont étudié les différences afin de comprendre les facteurs cognitifs affectant l'acquisition des deux modalités, tandis qu'une compréhension des différences lexicales et grammaticales des deux modalités a été le focus des linguistes et des enseignants de langues (Akinnaso 1982, Olson 1996, Hung 2017).

Dans ce travail, nous étudions les différences entre les modalités orales et écrites avec un objectif différent: informer les choix de conception dans le développement d'applications de langage parlé pour isiZulu, en particulier compte tenu de son contexte de ressources rares.

Lors du développement d'applications informatiques à commande vocale pour une langue donnée, il est important de comprendre les caractéristiques typiques de la forme parlée de la langue. De plus, comme les corpus utilisés pour la modélisation des langues sont souvent basés sur du texte écrit, il est utile de comprendre les différences entre les formes parlée et écrite de la langue. Les caractéristiques qui sont connues pour se produire plus fréquemment dans la langue parlée pourraient être prises en compte lors du développement, soit en concevant des règles pour les traiter de manière appropriée, soit en veillant à ce que les systèmes soient entraînés sur des corpus qui présentent les caractéristiques souhaitées de manière équilibrée. Ceci est particulièrement important dans un contexte de rareté des ressources, où les données existantes peuvent ne pas correspondre parfaitement au cas d'utilisation prévu et où des décisions éclairées doivent être prises afin d'utiliser les données le plus efficacement possible.

Des recherches visant à décrire et quantifier les différences entre la langue parlée et la langue écrite ont été réalisées pour des langues telles que l'anglais, mais pas pour l'isiZulu. Dans cet article, nous présentons une investigation quantitative de ces différences en considérant la morphologie des tokens dans un corpus d'isiZulu transcrit à l'oral et un corpus d'isiZulu écrit. Nous utilisons les marqueurs morphémiques comme un substitut pour les caractéristiques qui diffèrent typiquement entre la langue parlée et la langue écrite, et calculons les différences relatives de l'occurrence de marqueurs morphémiques spécifiques à partir d'analyses produites par ZulMorph (Pretorius & Bosch 2003), un analyseur morphologique à états finis de pointe pour l'isiZulu.

## 2 Langue parlée et écrite

L'un des principaux thèmes des études sur les différences entre le langage parlé et le langage écrit a été de « démêler les nombreux facteurs qui codéterminent les différences entre le langage parlé et le langage écrit » (Redeker 1984), dont les plus importants sont « la quantité de planification, le niveau de formalité habituellement attendu dans la situation, la nature et la taille de l'auditoire et le sujet ». Afin d'étudier des différences spécifiques, les chercheurs ont souvent choisi de contrôler ces facteurs codéterminants de diverses manières: par exemple, une étude des différences lexicales en néerlandais par Drieman (1962) était basée sur l'hypothèse que le sujet, les participants et les circonstances d'obtention des données des participants ne devraient pas varier (Akinnaso 1982), tandis que Redeker (1984) a étudié les différences dans le degré d'implication / détachement ainsi que la fragmentation / intégration en gardant la planification, la formalité et le public constants.

Dans ce travail, notre objectif n'est pas d'étudier les caractéristiques qui diffèrent entre l'isiZulu écrit et parlé de manière générale, mais de comprendre la nature des différences entre le type de données linguistiques pour l'isiZulu qui est facilement disponible (à savoir les corpus écrits) et le type d'isiZulu que les applications activées par la voix seraient censées modéliser. Cela réduit la nécessité de contrôler divers facteurs codéterminants, puisque l'objectif de ce travail n'est pas principalement un résultat linguistique ou analytique du discours, mais une caractérisation des ressources requises en relation avec les ressources disponibles.

Quelles ressources de modélisation linguistique seraient idéales pour le développement d'applications vocales pour isiZulu? Pour répondre à cette question, nous devons comprendre les cas d'utilisation typiques pour de telles applications.

Bien qu’il soit presque impossible de prédire les façons dont la technologie peut être appliquée pour améliorer la vie des gens, un point de départ utile est d’examiner où le langage écrit et parlé sont généralement utilisés. Comme le note Akinnaso (1982), les deux modalités se retrouvent souvent dans la "distribution complémentaire" dans la société: "les conversations naturelles sont toujours menées dans la langue parlée, alors que, dans les sociétés industrielles modernes, la parole est inappropriée pour beaucoup de communications bureaucratiques telles que postuler à un emploi, demander des services sociaux, remplir des formulaires de demande d'impôt et de crédit, et ainsi de suite." À partir de cette description, il est clair que les "sociétés industrielles modernes" en question sont supposées avoir des niveaux élevés d'alphabétisation dans la langue en question. En Afrique du Sud, cependant, les taux d'alphabétisation sont faibles et les taux d'alphabétisation dans la langue maternelle le sont encore plus (Posel 2011), ce qui semble indiquer que la parole en isiZulu est utilisée au-delà des "conversations naturelles" mentionnées par Akinnaso. Par conséquent, présumément, les applications activées par la voix pour l'isiZulu pourraient se révéler utiles dans une plus grande variété de domaines que ce pourrait être le cas pour les langues des sociétés ayant des niveaux élevés d'alphabétisation. Cette conclusion n'indique pas la nécessité d'une ressource de modélisation de la langue parlée d'un type très spécifique, et donc, présumément, toute donnée comprenant de l'isiZulu parlé spontané, et peut-être surtout du dialogue parlé, serait appropriée.

## 3 Ressources et méthodologie

Les exigences de base pour effectuer une enquête sur la différence entre isiZulu parlé et écrit sont, en premier lieu, des corpus appropriés qui présentent les caractéristiques des deux modalités, et d'autre part, dans le cas où les corpus identifiés ne sont pas annotés d'une certaine manière, un outil de traitement du langage naturel qui pourrait permettre une forme d'analyse quantitative. Pour une langue morphologiquement riche, comme isiZulu, où de nombreuses caractéristiques grammaticales sont marquées dans la morphologie, un analyseur morphologique fournit un exemple approprié de ce dernier. Le projet sud-africain NCHLT a fourni à la fois des corpus écrits (Eiselen & Puttkammer 2014) et parlés (De Vries et al. 2014) pour l'isiZulu, bien que les corpus parlés ne présentent pas de parole spontanée. Il a été compilé en enregistrant des invites écrites et ne peut donc pas être considéré comme présentant des caractéristiques typiques de l'isiZulu parlé. En revanche, van der Westhuizen & Niesler (2018) ont compilé un corpus à partir de données de feuilletons sud-africains transcrites, principalement dans le but d'étudier l'alternance codique entre diverses langues sud-africaines. Le corpus complet contient cinq langues, à savoir l'anglais, l'isiXhosa, l'isiZulu, le setswana et le sesotho, et comprend de nombreux segments à alternance codique, ainsi que quelques milliers d'énoncés monolingues en isiZulu. Les auteurs notent qu'une comparaison des transcriptions avec les scripts originaux des épisodes montre "une forte tendance chez les acteurs à improviser", et ils concluent donc que le corpus peut être considéré comme de la parole spontanée.

Ayant identifié des corpus appropriés, notre méthodologie peut être résumée comme suit :

1. À partir de la littérature disponible, compiler une liste de caractéristiques qui caractérisent la différence entre l'anglais parlé et écrit.

2. Identifier, dans la mesure du possible, les mesures concrètes de ces caractéristiques (ou des caractéristiques connexes) pour isiZulu qui peuvent être réalisées par l'analyse des formes de surface du texte ou l'analyse morphologique.

3. Effectuez l'analyse sur les corpus parlés et écrits et comparez les résultats.

## 3.1 Caractéristiques à étudier

Le tableau 1 énumère un certain nombre de caractéristiques compilées à partir de la littérature sur l'anglais parlé et écrit (Akinnaso 1982, Redeker 1984, Cornbleet & Carter 2001, Zhang 2019, Tottie 1991) et le néerlandais dans une moindre mesure (Drieman 1962). Pour chaque caractéristique, nous indiquons quel type d'analyse a été effectué, à savoir soit une analyse textuelle simple des formes de surface, soit une analyse des étiquettes de morphèmes. Pour un certain nombre de caractéristiques, telles que les faux départs, il a été déterminé que cette méthode ne suffirait pas à éclairer la caractéristique - des informations syntaxiques ou même sémantiques seraient nécessaires - et par conséquent ces caractéristiques n'ont pas été étudiées.

## 3.2 Préparation du corpus

Le corpus parlé a été extrait de transcriptions d’épisodes de feuilletons sud-africains (van der Westhuizen & Niesler 2018). Au total, 4 362 énoncés entièrement monolingues en isiZulu ont été extraits, et cela a servi de corpus oral en isiZulu. Le nombre de tokens contenus dans le corpus monolingue en isiZulu était de 13 929.

Le corpus écrit a été extrait du corpus de texte isiZulu du NCHLT (Eiselen & Puttkammer 2014), qui se compose principalement de textes liés au gouvernement. Un corpus "équivalent" en taille au corpus parlé pourrait être composé d'au moins deux façons: soit en incluant un nombre égal d'énoncés, soit un nombre égal de jetons. Comme nous l’avons expliqué à la section 4, l’analyse a été effectuée au niveau des jetons, de sorte que l’extraction d’un sous-ensemble du corpus NCHLT a été effectuée en sélectionnant au hasard des phrases complètes du corpus jusqu’à ce que le même nombre de jetons soit atteint que dans le corpus parlé. En fin de compte, le corpus écrit contenait 712 énoncés et 13 943 tokens.

Aux fins de ce travail, ces deux corpus ont été supposés représenter les deux modalités de l’isiZulu en ce qui concerne, dans le cas du corpus écrit, ce qui est généralement disponible pour les développeurs d’applications de traitement du langage naturel, et dans le cas du corpus parlé, le dialogue spontané en isiZulu, qui est le type de langage que les applications vocales en isiZulu devraient généralement modéliser.

## 4 Analyse basée sur la morphologie

L'analyseur ZulMorph représente l'état de l'art en matière d'analyse morphologique en isiZulu. Il possède également un lexique substantiel avec plus de 20 000 racines et radicaux (Pretorius & Bosch 2009). Un effet connu de l'analyse morphologique est la possibilité d'avoir plusieurs analyses par token, et c'est aussi le cas avec ZulMorph, qui peut produire jusqu'à 20 analyses possibles pour certains tokens. L'analyse applicable pour un token se produisant dans le contexte d'un énoncé spécifique serait généralement déterminée via un processus de désambiguïsation, peut-être via une grammaire de contraintes. En l'absence d'une telle ressource, il n'est pas simple de déterminer laquelle des analyses possibles pour un token donné est la bonne. L'utilisation de toute autre heuristique pour effectuer une désambiguïsation est susceptible d'introduire des erreurs et des biais imprévisibles, surtout si l'objectif est de compter les occurrences de balises de morphèmes spécifiques.

Une façon de surmonter ce problème consiste simplement à considérer toutes les analyses. Certes, les comptages absolus de morphèmes spécifiques dans de tels ensembles ne seraient pas révélateurs de quoi que ce soit. Cependant, les comptes relatifs de toutes les analyses possibles des deux corpus seraient toujours significatifs. Par exemple, supposons que nous voulions étudier l'occurrence de la négation dans deux corpus distincts de 100 tokens chacun, et supposons que l'analyseur ait retourné environ 500 analyses au total pour les deux corpus. Cela signifierait que la "surgénération" des analyses sur les deux corpus était plus ou moins égale, ce qui implique des modèles similaires de surgénération dans les deux corpus. Si nous trouvions ensuite que le premier ensemble d'analyses contenait 81 tokens avec des morphèmes de préfixe négatif et que le second ensemble d'analyses en contenait seulement 43, nous ne pourrions pas conclure que environ 16 % des tokens dans le premier corpus présentaient une négation en comparaison d'environ 8 % dans le second corpus, car nous ne savons pas quels types de tokens ont contribué relativement plus d'analyses possibles. Cependant, nous pourrions raisonnablement conclure que le premier corpus présente environ deux fois plus de négation que le second corpus.

Tableau 1: Caractéristiques typiquement différentes de l'anglais parlé et écrit

p04-01.png

En l'occurrence, l'effet de l'application de l'analyseur ZulMorph aux corpus isiZulu parlés et écrits a donné lieu à des ensembles d'analyses de taille similaire. Plus précisément, sur les 13 929 tokens du corpus parlé, l'analyseur a produit des analyses pour 12 073 des tokens, tandis que pour le corpus écrit de 13 943 tokens, l'analyseur a produit des analyses pour 12 129 des tokens. Au total, l'analyseur a produit 67 199 analyses pour le corpus parlé et 70 345 analyses pour le corpus écrit, donnant un ratio de 1 à 1.05. Nous estimons que cela est suffisamment similaire pour supposer que les nombres relatifs dans les deux corpus sont indicatifs des occurrences relatives de marqueurs morphémiques spécifiques. En essence, notre hypothèse est que le contexte fourni par les résultats existants pour l'anglais, combiné à une mesure relative raisonnable pour l'isiZulu, donne une indication utile des différences entre les deux corpus isiZulu en question.

Des étiquettes de morphèmes spécifiques ont été identifiées comme représentant ou se rapportant à des caractéristiques spécifiques, telles que les préfixes négatifs représentant la négation. L'annexe A contient un tableau qui montre la correspondance entre les caractéristiques et les étiquettes dans les deux premières colonnes, suivie des dénombrements absolus et de leur différence relative dans les colonnes suivantes. Les caractéristiques qui pouvaient être investiguées par des moyens plus simples ont été abordées de la manière suivante :

Longueur du texte Le texte en langue parlée présentait des énoncés plus courts que le texte écrit, ce qui est contraire à ce qui a été trouvé dans certaines publications (Drieman 1962). Nous nous attendons à ce que cela soit dû à la nature du corpus parlé, qui est généralement un dialogue, et peut donc présenter un degré d'interruptions non inclus dans les données de Drieman.

Longueur des mots Pour cette caractéristique, nous avons calculé la longueur moyenne des mots dans les corpus. Nous avons trouvé une longueur moyenne de 6,5 caractères par mot pour le corpus parlé comparé à 8,2 caractères par mot dans le corpus écrit, ce qui est cohérent avec la littérature.

Les mots monosyllabiques Une définition naïve des mots monosyllabiques a été utilisée pour effectuer cette comparaison, à savoir qu'ils sont constitués soit d'une voyelle, soit d'une voyelle précédée et/ou suivie uniquement de consonnes. Cela a donné 138 mots de ce type dans le corpus écrit par rapport à 949 dans le corpus parlé, ce qui est cohérent avec la littérature.

Variété du vocabulaire Pour cette caractéristique, nous avons d'abord considéré le nombre de tokens uniques. Dans le corpus parlé, 4 670 jetons uniques apparaissent dans l’ensemble des 13 929 jetons, tandis que dans le corpus écrit, 7 920 jetons uniques apparaissent dans l’ensemble des 13 943 jetons, ce qui donne un ratio de 1 à 1,6. Ensuite, nous avons compté les racines de verbes uniques et les radicaux de noms, le corpus oral contenant 1194 et le corpus écrit contenant 1586, donnant un ratio de 1 à 1,33. Par conséquent, cette caractéristique est également cohérente avec la littérature, et les résultats suggèrent en outre que le corpus écrit contient plus de variété morphologique.

## 5 Discussion

Afin d'améliorer la lisibilité de cette section, tous les chiffres mentionnés se réfèrent à la fréquence d'une balise de morphème dans le corpus parlé par rapport au corpus écrit. Par exemple, une fréquence relative de 10 signifie que le tag en question est apparu 10 fois plus fréquemment dans le corpus oral que dans le corpus écrit.

Le premier résultat à noter est celui des verbes et des copulatifs. Alors que le corpus parlé contient 4 362 énoncés, le corpus écrit en contient 712, soit un rapport d’environ 6 énoncés parlés pour chaque phrase écrite. Cependant, deux types typiques de syntagmes verbaux, à savoir les syntagmes verbaux basés sur le verbe et les syntagmes verbaux basés sur le copulatif, ne se produisent que 2 et 3 fois plus souvent dans le corpus parlé. Ceci est étonnamment faible et semble indiquer que les énoncés dans le corpus parlé ont tendance à manquer de syntagmes verbaux. Cela peut être dû aux interruptions qui se produisent au cours d'un dialogue, ou il peut s'agir d'une forme d'ellipse.

Une caractéristique qui se démarque, cependant, est l'impératif, comme le suggèrent les fréquences relatives du préfixe impératif (environ 10) et du suffixe impératif (près de 7). Ceci est cohérent avec le résumé fourni par Akinnaso (1982), qui mentionne les impératifs aux côtés des interrogatifs. Dans notre expérience, les deux étiquettes interrogatives du jeu d'étiquettes ZulMorph avaient une fréquence relative d'environ 4. Cela est particulièrement intuitif compte tenu de la nature du corpus parlé, qui prend généralement la forme d'un dialogue entre les personnages d'un feuilleton. Il n'est donc pas surprenant que la fréquence relative de l'étiquette de morphème singulier de la première personne soit de 7,5, alors que l'étiquette de morphème singulier de la deuxième personne a une fréquence relative de près de 3. Nous notons que les étiquettes de la première et de la deuxième personne du pluriel ont des fréquences relatives significativement plus faibles, à savoir 1,5 et 0,9, respectivement. En fait, la deuxième personne du pluriel est l'une des deux seules caractéristiques à avoir des fréquences relatives inférieures à 1, indiquant que la caractéristique se produit plus fréquemment dans le corpus écrit. Cependant, dans ce cas, le nombre est très proche de 1, et donc plutôt indique que la caractéristique se produit également fréquemment dans les deux corpus.

L’autre caractéristique qui apparaît plus fréquemment dans le corpus écrit est la voix passive, qui est également en accord avec la littérature pour l’anglais. Ici, la voix passive est presque deux fois plus fréquente dans le corpus écrit que dans le corpus parlé.

Nous notons que le préfixe négatif a une fréquence relative d'environ 2,5, cohérente avec la littérature pour l'anglais. isiZulu n'a pas d'article explicite défini ou indéfini, mais les démonstratifs ont une fréquence relative d'environ 2. Cornbleet & Carter (2001) affirment que des "différences diverses" peuvent être trouvées entre l'anglais écrit et parlé en ce qui concerne les relations temporelles, et dans ce travail nous constatons que l'utilisation du futur est plus fréquente dans le corpus parlé, bien que le passé soit également légèrement plus fréquent.

Un cas où une confirmation claire n'a pas été trouvée concerne les gérondifs, que nous avons approximés pour l'isiZulu en comptant les radicaux de noms de la classe 15, la classe des noms infinitifs (Poulos & Msimang 1998). Contrairement aux gérondifs en anglais, le corpus oral d'isiZulu n'a pas présenté moins de noms infinitifs que le corpus écrit. Cela est probablement dû au fait que les noms à l'infinitif en isiZulu ne sont pas suffisamment équivalents aux gérondifs en anglais: en effet, les noms à l'infinitif ont une "nature double" (Poulos & Msimang 1998), et une enquête plus syntaxiquement informée serait nécessaire pour différencier leur usage nominal et verbal dans les deux modalités.

Notre investigation a révélé une similarité fondamentale entre l'isiZulu et des langues plus étudiées, telles que l'anglais, pour des caractéristiques pouvant être identifiées morphologiquement. Les similitudes trouvées au niveau morphologique suggèrent que d'autres différences relatives entre la langue parlée et la langue écrite aux niveaux syntaxique et sémantique peuvent également être présentées par l'isiZulu.

## 6 Conclusion et travaux futurs

Dans cette étude, nous avons effectué une comparaison quantitative entre un corpus d'isiZulu écrit et un corpus d'isiZulu parlé spontané. La comparaison a été principalement réalisée sur des analyses morphologiques des corpus obtenues via un analyseur morphologique à états finis, et la méthodologie suivie a permis d'estimer les occurrences relatives des étiquettes de morphèmes dans les corpus. Les balises de morphème ont été choisies pour représenter ou se rapporter à des caractéristiques qui sont connues pour différer entre l'anglais écrit et parlé. D'une manière générale, il a été constaté que isiZulu présente de nombreuses différences dans ses modalités orales et écrites que des langues telles que l'anglais (et le néerlandais) présentent. Nos résultats fournissent également une caractérisation quantitative de ces différences, ce qui pourrait éclairer le développement d’applications vocales pour isiZulu dans un contexte de rareté des ressources.

Un aspect de la rareté des ressources de l'isiZulu est les outils disponibles pour analyser les corpus. Bien que l'analyseur ZulMorph ait pu fournir des analyses morphologiques fiables des tokens dans les corpus, aucun outil de désambiguïsation n'existe actuellement, et cela a eu un impact significatif sur la méthodologie et les types de conclusions qui pouvaient être tirées, à savoir que nous avons dû exprimer les différences entre les corpus en termes relatifs plutôt qu'absolus. De plus, comme le montrent les résultats obtenus par l'approximation des gérondifs en anglais par des noms infinitifs en isiZulu, une approche purement morphologique n'est pas suffisante pour étudier certaines caractéristiques grammaticales, et donc un outil informé syntaxiquement, tel qu'un analyseur syntaxique, permettrait d'obtenir des résultats plus complets et précis.

Actuellement, cependant, des analyseurs morphologiques existent pour certaines des autres langues ngounies, y compris l'isiXhosa (Pretorius & Bosch 2009), ainsi que le Setswana (Pretorius et al. 2005), qui sont également inclus dans le corpus de soap opera multilingue, et donc des investigations similaires basées sur la morphologie pourraient également être réalisées pour ces langues.

Une autre possibilité serait d’étudier le texte des médias sociaux en isiZulu, afin de le comparer à la fois au corpus écrit et au corpus spontané parlé utilisé dans ce travail. Dans sa thèse de doctorat, Wikström (2017) étudie le "talk-like tweeting" en anglais dans le cadre d'une étude des "pratiques linguistiques et métalinguistiques dans le discours quotidien de Twitter en relation avec des aspects de la parole et de l'écriture". Une comparaison des textes des médias sociaux avec des corpus qui représentent les modalités de parole et d’écriture d’une manière plus traditionnelle pourrait éclairer la mesure dans laquelle les corpus de textes des médias sociaux pourraient fournir des données utiles pour la modélisation linguistique dans les applications vocales pour les langues à ressources rares d’Afrique du Sud.

## Références

Akinnaso, F. N. (1982), 'On the differences between spoken and written language', Language and speech 25(2), 97–125.

Cornbleet, S. & Carter, R. (2001), The language of speech and writing, Routledge London.

De Vries, N. J., Davel, M. H., Badenhorst, J., Basson, W. D., De Wet, F., Barnard, E. & De Waal, A. (2014), 'A smartphone-based asr data collection tool for under-resourced languages', Speech communication 56,119–131.

Drieman, G. H. (1962), 'Differences between written and spoken language: An exploratory study', Acta Psychologica 20, 36–57.

Eiselen, R. & Puttkammer, M. J. (2014), Developing text resources for ten south african languages., in 'LREC', pp. 3698–3703.

Hung, R. (2017), Education between speech and writing: Crossing the boundaries of Dao and Deconstruction, Routledge.

Olson, D. (1996), 'Towards a psychology of literacy: on the relations between speech and writing', Cognition 60(1), 83–104.

Posel, D. (2011), 'Adult literacy rates in south africa: A comparison of different measures', Language Matters 42(1), 39–49. URL: https://doi.org/10.1080/10228195.2011.571703

Poulos, G. & Msimang, C. (1998), A linguistic analysis of Zulu, Vol. 1, Via Afrika, Pretoria.

Pretorius, L. & Bosch, S. (2009), Exploiting cross-linguistic similarities in zulu and xhosa computational morphology, in 'EACL Workshop on Language Technologies for African Languages', Association for Computational Linguistics.

Pretorius, L. & Bosch, S. E. (2003), 'Finite-state computational morphology: An analyzer prototype for zulu', Machine Translation 18(3), 195–216.

Pretorius, R., Viljoen, B. & Pretorius, L. (2005), 'A finite-state morphological analysis of tswana nouns', South African Journal of African Languages 25(1), 48–58. URL: https://doi.org/10.1080/02572117.2005.10587248

Redeker, G. (1984), 'On differences between spoken and written language', Discourse processes 7(1), 43–55.

Tottie, G. (1991), Negation in English speech and writing: A study in variation, San Diego: Academic Press.

van der Westhuizen, E. & Niesler, T. (2018), A first south african corpus of multilingual code-switched soap opera speech., in 'LREC'.

Wikström, P. (2017), I tweet like I talk: Aspects of speech and writing on Twitter, PhD thesis, Karlstads universitet.

Zhang, M. (2019), 'Exploring personal metadiscourse markers across speech and writing using cluster analysis', Journal of Quantitative Linguistics 26(4), 267–286. URL: https://doi.org/10.1080/09296174.2018.1480856

## Annexe A : Comptages de caractéristiques

p08-01.png
