> Machine translation (fr) of "A Corpus-based Survey of Four Electronic Swahili–English Bilingual Dictionaries" by Guy De Pauw, Gilles-Maurice de Schryver, Peter Waiganjo Wagacha, https://lexikos.journals.ac.za/pub/article/view/443, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Une étude, fondée sur corpus, de quatre dictionnaires bilingues électroniques swahili–anglais

Guy De Pauw, Gilles-Maurice de Schryver, Peter Waiganjo Wagacha

**Affiliations**  
Guy De Pauw, CLiPS — Language Technology Group, University of  
Antwerp, Antwerp, Belgium; and School of Computing and Informatics,  
University of Nairobi, Nairobi, Kenya (),  
Gilles-Maurice de Schryver, Department of African Languages and  
Cultures, Ghent University, Ghent, Belgium; Xhosa Department, University  
of the Western Cape, Bellville, Republic of South Africa; and TshwaneDJe  
HLT, Pretoria, Republic of South Africa (),  
and  
Peter Waiganjo Wagacha, School of Computing and Informatics, University  
of Nairobi, Nairobi, Kenya ()

## Résumé

Dans cet article, nous examinons quatre différents dictionnaires électroniques bilingues pour la paire de langues swahili–anglais. Aidé par un analyseur morphologique et un étiqueteur de catégorie grammaticale basés sur des données, nous quantifions la couverture des dictionnaires sur de grands corpus monolingues de swahili. Dans une deuxième série d'expériences, nous étudions l'applicabilité des dictionnaires en tant qu'outil dans le développement d'un système de traduction automatique, en évaluant la couverture bilingue du corpus SAWA parallèle. En même temps, nous tentons de consolider les dictionnaires en une base de données lexicographiques unifiée et de comparer la couverture à celle de ses parties composantes.

## Mots-clés

LEXICOGRAPHIE, ÉVALUATION, MORPHOLOGIE, LEMMATISATION, CORPUS PARALLÈLES, APPRENTISSAGE AUTOMATIQUE, TRADUCTION AUTOMATIQUE, SWAHILI (KISWAHILI), ANGLAIS

Samenvatting: Een corpusgebaseerde evaluatie van vier bilinguale elektronische woordenboeken Swahili–Engels. In dit artikel evalueren we vier verschillende elektronische woordenboeken voor het talenpaar Swahili–Engels. Met behulp van automatische morfosyntactische analyse, kwantificeren we de dekking van de woordenboeken op basis van grote monolinguale corpora voor het Swahili. In een tweede reeks experimenten onderzoeken we de toepasbaarheid van de woordenboeken als hulpmiddel bij de ontwikkeling van automatische vertaalsystemen, door hun bilinguale dekking te meten op basis van het parallelle SAWA corpus. Tegelijkertijd proberen we de woordenboeken te integreren in een overkoepelende lexicografische databank en vergelijken we de dekking ervan met die van de samenstellende delen.

Sleutelwoorden: LEXICOGRAFIE, EVALUATIE, MORFOLOGIE, LEMMATISERING, PARALLELLE CORPORA, AUTOMATISCHE LEERTECHNIEKEN, AUTOMATISCH VERTALEN, SWAHILI (KISWAHILI), ENGELS

## 1. Introduction

Les dictionnaires bilingues sont généralement utilisés comme outils linguistiques, fournissant un soutien aux traducteurs, aux voyageurs, aux étudiants en langues étrangères et aux linguistes comparatifs. Ces dernières années, les dictionnaires bilingues sont également devenus des composants essentiels dans le domaine de la traduction automatique, en particulier pour les approches axées sur les données. Les dictionnaires bilingues aident à établir des modèles d'alignement corrects entre les mots de la langue source et de la langue cible, ce qui permet la création automatisée de systèmes de traduction automatique sur la base de techniques indépendantes de la langue. Pour ce genre d’objectif technologique linguistique, le dictionnaire bilingue doit non seulement être disponible en format électronique, mais plus important encore, il doit avoir une couverture suffisante de la paire de langues en question.

Malheureusement, les efforts de recherche ne sont pas assez nombreux pour passer en revue et comparer quantitativement les dictionnaires pour ce type de tâche. Dans le cadre des recherches en cours sur la traduction automatique anglais ↔ swahili (De Pauw et al. 2009), nous nous sommes attachés à comparer et évaluer les dictionnaires bilingues électroniquement disponibles pour cette paire de langues. Cela nous permettra non seulement de choisir le ou les meilleurs candidats pour le travail en cours, mais aussi de consolider les sources d'information en une base de données lexicographiques uniforme qui pourra servir d'aide à la traduction automatique.

Nous commençons cet article en passant en revue une enquête précédente sur les dictionnaires swahili dans la section 2. Nous fournissons ensuite une brève description et évaluation des dictionnaires électroniques Swahili–Anglais actuellement disponibles dans la Section 3. Le lemmatizer utilisé pour effectuer les procédures de recherche dans l'évaluation basée sur le corpus est décrit dans la section 4. Une évaluation quantitative de la couverture des dictionnaires est ensuite donnée dans la section 5, après quoi nous concluons cet article avec une discussion des résultats dans la section 6.

## 2. Travaux antérieurs

Cet article met à jour et complète une tentative précédente d'enquête sur les dictionnaires swahilis en utilisant une méthode computationnelle. Hurskainen (2004) considère cinq dictionnaires différents, qui sont convertis en analyseurs morphologiques à états finis aggravés. Leur puissance générative est ensuite évaluée sur trois corpus différents et leur couverture est comparée à celle de SWATWOL (Hurskainen 1992), un analyseur syntaxique complet du swahili.

La publication, cependant, ne précise pas comment les dictionnaires ont été obtenus ou convertis en format numérique, ni ne donne un aperçu de la façon dont l'information morphologique qu'ils contiennent est traduite dans un analyseur morphologique. Cela dit, il semble contre-intuitif d'évaluer un dictionnaire comme une description morphologique d'une langue, plutôt que comme une description lexicale.

Notre enquête utilise une technique d'évaluation alternative basée sur le calcul et le corpus, qui peut facilement être reproduite et qui aborde certains des problèmes apparents dans Hurskainen (2004). Nous nous concentrons sur des dictionnaires numériques facilement disponibles, des dictionnaires qui peuvent facilement être convertis en un format de base de données unifié. Ainsi, un seul dictionnaire est couvert à la fois par Hurskainen (2004) et notre enquête. Nous ajoutons à notre comparaison trois dictionnaires récemment publiés, y compris le vaste Internet Living Swahili Dictionary, qui était étrangement absent de Hurskainen (2004).

Notre méthode d'évaluation utilise un lemmatiseur swahili unique et complet, qui est utilisé pour récupérer les lemmas pour les formes de mots dans un grand corpus swahili. Le lemmatiseur utilisé dans nos expériences nous permet d'évaluer simplement les dictionnaires en termes de nombre de lemmes dans le corpus qu'ils couvrent, indépendamment des informations morphologiques qu'ils encodent. Contrairement à Hurskainen (2004), notre évaluation des dictionnaires bilingues se concentre également sur leur potentiel en tant qu’outils de traduction automatique, en comparant leur couverture sur un corpus parallèle.

## 3. Dictionnaires bilingues swahili–anglais disponibles numériquement

Un nombre non négligeable de dictionnaires bilingues swahili–anglais ont été publiés au fil des ans. Ils vont des premières tentatives coloniales de lexicographie swahilie, aux simples guides de phrases pour touristes, aux dictionnaires de traduction complets. Alors que les fichiers sources de la plupart de ces dictionnaires ne sont généralement pas disponibles numériquement, les principaux dictionnaires actuels sont accessibles électroniquement et peuvent donc être inclus dans notre enquête. Dans cette section, nous décrivons brièvement les dictionnaires disponibles électroniquement en termes d'histoire de développement et de caractéristiques, et fournissons une première évaluation qualitative.

## 3.1 Le dictionnaire Internet Living Swahili [ILSD]

L’un des plus célèbres dictionnaires swahili-anglais est non seulement disponible en ligne, mais il y est aussi largement développé : l’Internet Living Swahili Dictionary sur KamusiProject.org. Le développement de ce dictionnaire a commencé au début des années 1990. Mis à part l'inclusion de Rechenbach (1967), ce dictionnaire est conçu comme un effort communautaire, permettant aux utilisateurs non experts de créer et de mettre à jour des entrées de dictionnaire, qui sont examinées par une équipe éditoriale. Le dictionnaire n'est pas disponible en format imprimé, mais - comme le dictionnaire Freedict (cf. Section 3.2) - l'Internet Living Swahili Dictionary (désormais ILSD), a une architecture de développement ouverte et les données sont facilement disponibles pour téléchargement.

La mise en forme des entrées dans les fichiers téléchargeables est illustrée à la figure 1. Un mot swahili est associé à un équivalent de traduction en anglais, une étiquette de catégorie grammaticale, et des flexions et dérivations possibles. Certaines entrées incluent également des champs de terminologie et de taxonomie. De nombreuses entrées de dictionnaire comportent également des phrases exemples. Même si ce format n'exclut pas les références croisées en tant que telles, il ne s'agit pas actuellement d'une fonctionnalité active dans ILSD.

[Swahili Word] -anguka

[English Word] fall [Part of Speech] verb [Derived Word] angika V [Swahili Example] Theluji ikianguka, hatutakwenda baharini.

[English Example] If snow falls, we won't go to the beach.

Figure 1 : Entrée de dictionnaire pour anguka dans ILSD

Grâce à l'effort communautaire, qui rassemble des locuteurs swahilis du monde entier contribuant des entrées lexicales, l'ILSD est de loin le plus grand dictionnaire swahili-anglais disponible avec plus de 60 000 entrées. Ces entrées ne sont cependant pas comparables à des 'articles' de dictionnaire, car chaque sens de chaque lemme est donné sous une 'entrée' distincte — dont beaucoup, malheureusement, se chevauchent. En outre, un certain nombre d'incohérences et d'entrées désordonnées peuvent être observées dans le dictionnaire. Il s'agit notamment de certaines entrées d'essai évidentes restant dans la base de données, d'une définition bâclée du champ "Mot dérivé" (indiquant les dérivations et les inflexions, tout en faisant parfois référence à la taxonomie ou aux caractéristiques dialectales), et d'une attribution inexacte des caractéristiques dialectales aux mots. En outre, les équivalents de traduction sont souvent paraphrasés, ce qui pourrait entraver l'utilisation de ces entrées comme aide à l'alignement des mots dans le contexte de la traduction automatique.

## 3.2 Le dictionnaire Freedict swahili–anglais [Freedict]

Le Freedict Swahili–English Dictionary est une tentative d’unifier et d’homogénéiser les dictionnaires bilingues existants (Bański et Wójtowicz 2009). Il est basé sur un dictionnaire électronique précédemment publié (Dict 2009) et comprend également des entrées d'un dictionnaire Freedict (Freedict 2009), et un dictionnaire swahili-esperanto-anglais (Ergane 2009). Il utilise l'architecture open-source Freedict pour le développement et la diffusion et les sources sont donc librement téléchargeables.

La dernière version comprend 2 600 entrées, associées à une traduction équivalente en anglais et à une étiquette de partie du discours. La figure 2 illustre la disposition typique des entrées. Alors que le dictionnaire lui-même est très petit et que les informations fournies sont rares, les développeurs semblent avoir essayé autant que possible de fournir des équivalents de traduction en un seul mot qui sont de bon augure dans un environnement de traduction automatique.

p04-01.png

Figure 2 : Entrée de dictionnaire pour anguka dans Freedict

## 3.3 Le dictionnaire TshwaneDJe swahili–anglais [TeDJe-SED]

Le dictionnaire TshwaneDJe Swahili–Anglais (Hillewaert, Joffe et De Schryver 2009), en abrégé TeDJe-SED, est l'œuvre la plus récemment publiée dans notre enquête. Il comprend environ 16 000 entrées et présente une décomposition morphologique, des phrases exemples basées sur des corpus, ainsi qu'un système complexe de références croisées. Il comprend également un outil qui fournit des équivalents de traduction dans Microsoft Word, ce qui indique que les développeurs avaient à l'esprit la traduction automatique (aidée par l'homme) lors du développement.

Le dictionnaire a été créé à l'aide de l'outil de lexicographie interne de TshwaneDJe, TshwaneLex (Joffe et al. 2009). Il peut être consulté en ligne via une interface web et est également disponible en téléchargement autonome. Les fichiers sources réels ne sont accessibles que via TshwaneLex. Même s'il comporte un nombre assez limité de lemmes, il fournit de loin l'information lexicographique la plus détaillée de tous les dictionnaires de cette enquête, comme l'illustre la figure 3.

p05-01.png

Figure 3: Entrée de dictionnaire pour anguka dans TeDJe-SED

## 3.4 Le dictionnaire swahili–anglais TUKI [TUKI]

Le dictionnaire bilingue Kamusi ya Kiswahili-Kiingereza/Swahili-English (TUKI 2006 2) a été développé à l'Institut de recherche sur le kiswahili de l'Université de Dar es Salaam, en Tanzanie, au cours de trois ans et a été publié pour la première fois en version imprimée en 2001. Il s'agit actuellement du dictionnaire bilingue Swahili–Anglais en version papier le plus vendu. Il comprend des lemmes, des étiquettes de parties du discours, des équivalents de traduction, des exemples de phrases sporadiques et des dérivations.

En 2003, une version numérique du dictionnaire est devenue disponible sur CD-ROM. Il se compose de fichiers HTML formatés avec le même contenu que la copie papier. En principe, les balises de mise en forme HTML devraient nous permettre d'extraire les informations requises aux fins de nos expériences, comme illustré à la figure 4. Malheureusement, un grand nombre de problèmes de mise en forme incohérents, qui ne sont pas présents dans la version papier, peuvent être observés dans la version numérique.

p06-01.png

Figure 4 : Entrée de dictionnaire pour anguka dans TUKI

[NB ! Article de dictionnaire : virgules ou points-virgules pour séparer les sous-entrées, comme dans l'original.]

Comme aucune copie mise à jour n'était disponible, nous avons décidé de nettoyer semi-automatiquement les fichiers HTML. Une série de scripts a parcouru le formatage HTML à la recherche de motifs inhabituels. Ceux-ci ont été automatiquement convertis et par la suite relus par un annotateur humain. Cela a abouti à un dictionnaire électronique plus propre et plus uniformément formaté, qui peut être converti dans le format de base de données requis pour nos expériences.

## 3.5 Consolidation des sources

Pour réaliser une enquête quantitative, nous avons dû convertir les quatre sources lexicographiques différentes en un format de base de données uniforme. Pour cela, nous proposons le format illustré dans le tableau 1. Le champ principal est le lemme, duquel nous avons retiré les indications de racine (par exemple les traits d'union dans ILSD et TeDJe-SED ; les points dans TUKI). Nous ajoutons des informations d'étiquetage de catégorie grammaticale et d'information de classe nominale lorsque cela est applicable. Nous incluons un champ avec différentes traductions anglaises du lemme en question. Si les flexions d'un lemme sont listées, elles sont incluses dans le champ "Mots apparentés". Enfin, chaque enregistrement de la base de données est associé à sa source. Notez que les expressions à plusieurs mots ne sont pas incluses dans la base de données consolidée.

Tableau 1: Base de données lexicale consolidée pour quatre dictionnaires

p06-02.png

Le tableau 2 montre quelques informations quantitatives sur les dictionnaires convertis.

Tableau 2 : Informations quantitatives pour quatre dictionnaires et base de données consolidée (nombres approximatifs)

p07-01.png

La première ligne affiche le nombre d'entrées de dictionnaire telles que présentées par les développeurs. La deuxième ligne indique le nombre de lemma orthographiquement distincts par dictionnaire (sans tenir compte des homographes ayant des caractéristiques morphosyntaxiques ou sémantiques différentes). La dernière ligne montre combien de lemmes sont exclusifs (c'est-à-dire uniques) à ce dictionnaire. Les deux grands dictionnaires ainsi que TeDJe-SED et Freedict incluent un bon nombre de lemmes uniques, de sorte que l'unification des différentes sources peut conduire à une base de données lexicographique riche.

## 4. Analyseur morphologique de swahili

Dans la section 5, nous calculerons la couverture des dictionnaires sur la base de grands corpus. Étant donné les riches caractéristiques morphologiques du swahili, cependant, nous devons d'abord lemmatiser les formes de mots dans le corpus pour pouvoir les faire correspondre aux lemmes dans la base de données (comme illustré dans le tableau 1). Dans De Pauw et De Schryver (2008), nous avons présenté le premier analyseur morphologique basé sur des données pour une langue bantoue. Nous avons décrit comment le corpus lemmatisé Helsinki de Swahili (Hurskainen 2004a) peut être utilisé comme source d'information qui alimente un lemmatiseur en utilisant la technique d'apprentissage automatique de l'apprentissage basé sur la mémoire. Nous avons ensuite montré, dans un certain nombre d'expériences différentes, que l'analyseur surpasse significativement une approche à base de règles méticuleusement conçue.

Depuis lors, nous avons poursuivi le développement du système et apporté quelques modifications importantes, y compris l'introduction de la classification basée sur les trigrammes, qui s'est déjà révélée bénéfique pour le traitement morphologique (Van den Bosch et Daelemans 2005). La base de données consolidée décrite à la section 3.5 a également produit des paires « forme de mot — lemme » supplémentaires qui ont complété davantage les données d'entraînement. Enfin, nous avons remplacé la technique d'apprentissage automatique de l'apprentissage basé sur la mémoire par celle de l'apprentissage à entropie maximale. Toutes les modifications ci-dessus permettent d'améliorer davantage l'exactitude du lemmatiseur, passant de 88 % (De Pauw et De Schryver 2008 : 312) à 91 % pour les mots morphologiquement complexes.

## 5. Calcul de la couverture

Dans cette section, nous essayons de quantifier la couverture des dictionnaires respectifs sur la base d'un grand corpus monolingue swahili (Section 5.1). Nous examinons également l'utilisabilité des dictionnaires comme outil de traduction automatique, en étudiant leur couverture sur un corpus parallèle anglais–swahili (Section 5.2).

## 5.1 Corpus monolingue

Nous avons utilisé plusieurs sources textuelles pour calculer la couverture des dictionnaires. Celles-ci incluent :

L’Helsinki Corpus of Swahili, HCS (Hurskainen 2004a) composé de plus de 9 millions de mots.

Le TshwaneDJe Kiswahili Internet Corpus, TeDJe-KIC (De Schryver et Joffe 2009) de plus de 20 millions de mots.

La partie swahili du corpus parallèle SAWA (De Pauw et al., 2009), contenant ± 0,5 million de mots.

Wikipédia en swahili : près de 12 000 pages Internet, soit plus d’un million de mots.

Nous avons pré-traité les textes en les convertissant uniformément en UTF-8, en tokenisant les données et en les lemmatisant à l'aide de l'analyseur morphologique automatique décrit dans la Section 4. Les données ont également été étiquetées selon les parties du discours à l’aide de la méthode décrite dans De Pauw et coll., 2006. L’Helsinki Corpus of Swahili contient déjà des informations sur la lemmatisation et les parties du discours. Nous avons néanmoins choisi de le traiter à nouveau en utilisant nos propres techniques, pour des raisons d'exactitude et de cohérence des annotations à travers les jeux de données.

Nous avons ensuite procédé au calcul de la couverture. Nous avons utilisé une approche purement quantitative pour cela, qui vérifie pour chaque mot dans le corpus si son lemme (pour la partie du discours donnée) peut être récupéré dans les dictionnaires. Le tableau 3 affiche les scores pour les différents dictionnaires et corpus.

Tableau 3: Scores de couverture sur les corpus monolingues (en %)

p08-01.png

L'ILSD présente la couverture la plus élevée dans l'ensemble, mais perd beaucoup de couverture pour les textes les plus récents dans les pages Wikipédia récemment développées et plus bruitées. TUKI suit la même tendance, tandis que le dictionnaire TeDJe-SED ne perd guère de couverture. Son ensemble plus petit de lemmes couvre de manière constante les mots les plus fréquents dans le corpus et n'est donc pas aussi vulnérable aux changements de registre et de date de publication. La base de données complète du dictionnaire consolidé fonctionne assez bien avec une couverture globale d'environ 90,2%.

Pour étudier l'effet de la date de publication, nous avons calculé la couverture par année des périodiques inclus dans le Helsinki Corpus of Swahili (1990 → 2002, pas de données pour 1995, 1996, 1997). La tendance à la baisse de la couverture est visible pour les quatre dictionnaires; voir la Figure 5. Les éléments les plus fréquents non couverts par les dictionnaires sont les entités nommées, les mots étrangers et la terminologie informatique. Le besoin de mettre à jour les dictionnaires de manière cohérente est donc élevé. Les architectures ouvertes des projets Freedict et ILSD sont en ce sens des solutions adaptées.

p09-01.png

Figure 5 : Décalage de couverture dans le temps

Fait intéressant, les scores rapportés ici diffèrent significativement de ceux de Hurskainen (2004). Globalement, les scores de couverture sont plus bas que ceux rapportés dans l'enquête précédente, ce qui peut être dû à des différences dans les métriques d'évaluation. Il est cependant étrange que Hurskainen (2004) observe des scores de rappel plus élevés pour les documents plus récents, alors que la figure 5 montre une tendance à la baisse nette au fil du temps. Ces divergences justifient une enquête plus approfondie.

Nous avons également calculé la couverture des dictionnaires sans tenir compte de la fréquence du lemme. Dans ce calcul, la couverture d'un mot très fréquent comme lakini 'mais; cependant; néanmoins' compte autant que celle d'un hapax. Le tableau 4 montre que dans cette expérience, ILSD est à la traîne de TUKI, ce qui indique que même si ILSD contient beaucoup plus d'entrées, TUKI semble répondre à un plus large éventail de mots.

Une dernière expérience compte combien de lemmes dans les dictionnaires respectifs peuvent être trouvés dans le corpus. La dernière ligne du tableau 4 montre que TeDJe-SED a tous les lemmes couverts par des données du monde réel. Environ 30% des entrées dans TUKI ne se trouvent pas dans les données, tandis que seulement les deux tiers de ILSD sont couverts par le corpus. En comparant les données des Tableaux 3 et 4, on constate que, bien que TUKI soit à la traîne par rapport à ILSD en termes de couverture brute (Tableau 3), il semble offrir un meilleur équilibre en termes de richesse lexicale et de preuves empiriques (Tableau 4).

Tableau 4 : Scores de couverture pour les lemmes uniques et la couverture inverse (en %)

p10-01.png

En raison de la quantité massive de données, il est impossible de vérifier si le lemme récupéré dans le dictionnaire est bien celui prévu dans le texte. Il se peut en effet qu'une combinaison lemma-tag particulière récupérée dans le dictionnaire ne décrive pas la signification correcte dans son contexte réel. Nous avons vérifié manuellement une petite section du corpus (±2 000 mots) et n'avons trouvé que deux occasions de ce type d'erreur. Nous sommes donc convaincus que nos scores sont fiables dans le cadre de la comparaison entre les dictionnaires.

Dans De Pauw et De Schryver (2008), nous avons présenté notre analyseur morphologique comme un moyen de déterrer des lemmas non découverts dans les données du corpus. Notre approche a en effet l'avantage distinct de ne pas dépendre d'une liste prédéfinie de racines ou de lemmes, et est ainsi capable de lemmatiser des formes de mots pour des lemmes inédits. Les expériences décrites dans cette section ont encore souligné cette propriété, car nous disposons désormais d'une liste de formes de mots et de lemmes candidats associés (environ 10 % non couverts par le dictionnaire consolidé) qui doivent être décrits lexicographiquement.

## 5.2 Corpus parallèle

Jusqu'à présent, nous n'avons évalué les dictionnaires que dans un contexte monolingue. Nous avons calculé la couverture brute des dictionnaires, mais cela ne donne aucune idée de l'adéquation du dictionnaire en tant que source d'information bilingue à des fins de traduction (machine). Pour estimer correctement cela, nous avons utilisé le corpus parallèle SAWA (De Pauw et al. 2009).

Le corpus SAWA est un corpus bilingue d'un million de mots, composé de documents politiques, de textes religieux, de sous-titres de films, de rapports d'investissement et d'autres documents en anglais et en swahili. Ils ont été semi-automatiquement alignés phrase par phrase et une petite partie a été manuellement alignée mot par mot.

La troisième ligne du tableau 3 nous donne un aperçu du nombre de lemmas couverts dans la partie swahilie du corpus. Nous avons ensuite compté combien de fois la traduction réelle fournie par le dictionnaire peut être trouvée dans la partie anglaise associée. Cela nous donne un aperçu de l'utilité du dictionnaire bilingue dans le contexte de la traduction automatique et de la pertinence des équivalents de traduction fournis par les dictionnaires respectifs d'un point de vue empirique.

La première ligne du tableau 5 montre que le petit dictionnaire TeDJe-SED surpasse les autres dictionnaires en termes d'exactitude. L'ILSD a un score surprenamment bas. Bien qu'il couvre plus de 85 % des lemmes dans le corpus SAWA (cf. Tableau 3), cela n'est utile que 59 % du temps dans le contexte de la traduction automatique. Même les équivalents de traduction de TUKI semblent mieux adaptés à la tâche. Les dictionnaires plus petits ont un score plus élevé, car ils tendent à couvrir des mots plus fréquents, qu'ils décrivent mieux.

Dans une autre expérience, nous prenons le sous-ensemble de lemmes qui est partagé par tous les dictionnaires et étudions leur couverture bilingue dans le corpus SAWA. Ainsi, nous nivelons le terrain de jeu en termes de taille du dictionnaire et calculons uniquement l'utilisabilité des dictionnaires bilingues respectifs en tant qu'outil de traduction automatique. Les résultats peuvent être trouvés sur la dernière ligne du Tableau 5. Bien que les différences soient définitivement plus étroites, Freedict et TeDJe-SED conservent surprenamment l'avantage sur les dictionnaires plus grands, indiquant qu'ils fournissent réellement des équivalents de traduction plus utiles.

Tableau 5 : Scores de couverture bilingue

p11-01.png

Cette expérience montre que l'évaluation de la couverture des dictionnaires bilingues doit être effectuée sur différents fronts. La notation brute de la couverture sur des données monolingues nous donne effectivement un aperçu de la portée du dictionnaire et, à ce titre, TUKI et ILSD obtiennent de très bons résultats. En termes d'utilité du dictionnaire en tant qu'outil de traduction automatique, le calcul de la couverture des documents bilingues offre un aperçu intéressant et alternatif de la question, et ici Freedict et surtout TeDJe-SED obtiennent des résultats admirables.

## 6. Discussion

Dans cet article, nous avons comparé quatre dictionnaires électroniques différents pour le swahili : un porté à partir d'un dictionnaire standard en version papier (TUKI), deux développés et distribués électroniquement dans le cadre d'un effort communautaire (Freedict et ILSD), et un petit mais précis dictionnaire électronique développé par une entreprise lexicographique (TeDJe-SED). À partir des différentes analyses présentées, il est clair qu’aucun des dictionnaires n’offre à lui seul une solution unique pour le travail de traduction automatique.

Bien sûr, il est important de garder à l'esprit qu'aucun de ces quatre dictionnaires n'a été conçu dans le but de fonctionner comme un composant dans un système de traduction automatisé. Les quatre dictionnaires de cette étude ont principalement des objectifs et des groupes d'utilisateurs cibles différents en tête, en plus d'avoir été compilés de manières assez différentes. Par conséquent, les comparer sous un angle très spécifique, un angle qui n'était pas prévu par les compilateurs, ne rend vraiment justice à aucun d'entre eux. En tant que tel, le fait que la couverture inverse de TUKI soit de 'seulement' 70% par exemple (cf. Tableau 4) peut être vu comme un aspect positif, car les compilateurs ont sûrement tenté de couvrir une gamme aussi large que possible de vocabulaire, et peuvent même avoir inclus des termes obsolètes intentionnellement. Inversement, la couverture inverse de 100% pour TeDJe-SED est exactement une caractéristique de conception, étant donné que la compilation de ce dictionnaire est directement inspirée par des faits de corpus (cf. De Schryver et al. 2006).

Nous avons néanmoins fait plusieurs tentatives pour unifier les différents dictionnaires dans une base de données lexicographique consolidée. Cela a effectivement amélioré la couverture monolingue à plus de 90 %. Pour calculer la couverture du corpus bilingue de la base de données consolidée, nous devions d'abord résoudre les conflits entre les champs de la base de données pour des lemmes similaires. Nos expériences ont montré que l'ordre de préférence TeDJe-SED → Freedict → TUKI → ILSD donnait les meilleurs résultats, avec environ 70% des paires de mots récupérées.

Nous pensons que la base de données consolidée sera d'une grande valeur pour notre système de traduction automatique, car elle aide à relier les mots anglais aux mots swahili associés dans les paires de traduction. Inversement, le corpus parallèle contribue également à la découverte de nouvelles paires de traduction, non enregistrées auparavant. Les recherches futures examineront comment cette procédure itérative peut être exploitée au maximum dans un contexte lexicographique, ainsi que technologique linguistique.

Le plus grand défi cependant reste le développement d'un système de traduction automatique de grande couverture et efficace pour le swahili. Même le système de traduction Google récemment publié pour le swahili semble souffrir de certaines lacunes apparentes dans le vocabulaire. Nous sommes confiants qu'un système de traduction automatique construit en utilisant la base de données consolidée décrite dans cet article peut significativement atténuer ce problème.

Il est en fait intéressant de noter que le swahili, la langue bantoue la plus parlée, ne dispose toujours pas d'un dictionnaire bilingue entièrement fonctionnel applicable dans le contexte de la traduction automatique. La vaste couverture de l'ILSD est quelque peu entravée par le bruit dans les champs de la base de données et les équivalents de traduction souvent peu pratiques. TeDJe-SED semble très précis et lexicographiquement solide, mais manque jusqu'à présent en termes de couverture brute. Freedict est un dictionnaire simple et efficace, mais souffre de sa portée limitée. Enfin, TUKI atteint un bel équilibre entre taille et portée lexicographique, mais semble en arrêt de développement, ce qui est regrettable à la lumière des graphiques affichés dans la Figure 5. Nous sommes cependant confiants que la disponibilité électronique de ces dictionnaires et notre évaluation de ceux-ci pourraient aider à ouvrir la voie aux lexicographes pour développer un nouveau dictionnaire bilingue swahili–anglais, précis et à grande couverture, qui ne sert pas seulement d'aide à la traduction humaine, mais qui avance distinctement vers la traduction automatique également.

## Remerciements

Guy De Pauw est financé en tant que chercheur postdoctoral de la Fondation pour la recherche scientifique — Flandre (FWO). Gilles-Maurice de Schryver aimerait remercier l'Université de Gand pour son soutien continu de ses expéditions sur le terrain en Afrique.

## Notes

## Références

Bański, P. and B. Wójtowicz. 2009. A Repository of Free Lexical Resources for African Languages: The Project and the Method.

De Pauw, G. et al. (Eds.). 2009: 89-95.

De Pauw, G. and G.-M. de Schryver. 2008. Improving the Computational Morphological Analysis of a Swahili Corpus for Lexicographic Purposes. Lexikos 18: 303-318.

De Pauw, G., G.-M. de Schryver and L. Levin (Eds.). 2009. Proceedings of the EACL 2009 Workshop on Language Technologies for African Languages. Athens: Association for Computational Linguistics.

De Pauw, G., G.-M. de Schryver and P.W. Wagacha. 2006. Data-Driven Part-of-Speech Tagging of Kiswahili. Lecture Notes in Artificial Intelligence 4188: 197-204.

De Pauw, G., P.W. Wagacha and G.-M. de Schryver. 2009. The SAWA Corpus: A Parallel Corpus English–Swahili.

De Pauw, G. et al. (Eds.). 2009: 9-16. [SAWA corpus]

De Schryver, G.-M. and D. Joffe. 2009. TshwaneDJe Kiswahili Internet Corpus. Pretoria: TshwaneDJe HLT. [TeDJe-KIC]

De Schryver, G.-M., D. Joffe, P. Joffe and S. Hillewaert. 2006. Do Dictionary Users Really Look Up Frequent Words? — On the Overestimation of the Value of Corpus-based Lexicography. Lexikos 16: 67-83.

Dict. 2009. The DICT Development Group [online]. http://dict.org

Ergane. 2009. A Multilingual Translation Dictionary for Windows [online]. http://download.travlang.com/ErganeFreedict. 2009. Free Bilingual Dictionaries [online]. http://freedict.org [Freedict]

Google Translate. 2009. Google's free online language translation service instantly translates text and web pages [online]. http://translate.google.com [Google]

Hillewaert, S., P. Joffe and G.-M. de Schryver. 2009. Kamusi ya Kiswahili–Kiingereza Katika Mtandao/Online Swahili–English Dictionary [online]. http://africanlanguages.com/swahili/ [TeDJe-SED]

Hurskainen, A. 1992. A Two-Level Computer Formalism for the Analysis of Bantu Morphology: An Application to Swahili. Nordic Journal of African Studies 1: 87-119.

Hurskainen, A. 2004. Computational Testing of Five Swahili Dictionaries.

Karlsson, F. (Ed.). 2004. Proceedings of the 20th Scandinavian Conference of Linguistics, Helsinki, January 7–9, 2004. Department of General Linguistics Publications No. 36 [online]. Helsinki: University of Helsinki. http://www.ling.helsinki.fi/kielitiede/20scl/proceedings.shtml

Hurskainen, A. 2004a. HCS 2004 — Helsinki Corpus of Swahili. Compilers: Institute for Asian and African Studies (University of Helsinki) and CSC. [HCS]

Joffe, D. et al. 2009. TshwaneLex Suite [online]. http://tshwanedje.com/tshwanelex/

Kamusi Project. 2009. The Internet Living Swahili Dictionary [online]. http://kamusiproject.org [ILSD]

Rechenbach, C.W. 1967. Swahili–English Dictionary. Washington: Catholic University of America Press.

TUKI. 2006 2. Kamusi ya Kiswahili-Kiingereza/Swahili-English Dictionary. Dar es Salaam: Taasisi ya Uchunguzi wa Kiswahili, Chuo Kikuu cha Dar es Salaam. [TUKI]

Van den Bosch, A. and W. Daelemans. 2005. Improving Sequence Segmentation Learning by Predicting Trigrams. Proceedings of the Ninth Conference on Natural Language Learning: 80-87. Ann Arbor: Association for Computational Linguistics.

Wikipedia. 2009. Wikipedia in Swahili [online]. http://sw.wikipedia.org [Wikipedia]
