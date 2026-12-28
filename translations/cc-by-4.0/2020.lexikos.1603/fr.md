> Machine translation (fr) of "Exploring the Documentation and Preservation of African Indigenous Knowledge in a Digital Lexical Database" by Sonja E. Bosch, Marissa Griesel, https://lexikos.journals.ac.za/pub/article/view/1603, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Exploration de la documentation et de la préservation du savoir autochtone africain dans une base de données lexicale numérique

Sonja E. Bosch, Marissa Griesel

**Affiliations**  
Sonja E. Bosch, Department of African Languages,  
University of South Africa, Pretoria, South Africa ()  
and  
Marissa Griesel, Department of African Languages,  
University of South Africa, Pretoria, South Africa ()

## Résumé

Le dépassement des limites des ressources lexicographiques imprimées devient de plus en plus facile à l'ère numérique, les ressources électroniques facilitant les restrictions sur la taille et le type d'informations pouvant être incluses. Dans cet article, nous explorons des façons innovantes de documenter et de préserver les savoirs autochtones africains, souvent sous-représentés dans les dictionnaires traditionnels, dans une base de données numérique lexicale existante. Notre approche est basée sur l’extension de l’African Wordnet, une base de données lexicale en construction pour neuf langues africaines, dans ce cas appliquée à isiZulu. Cet article aborde le défi de consolider les connaissances autochtones dispersées recueillies à partir d'une variété de sources telles que les dictionnaires conventionnels, les publications interdisciplinaires et une base de données en ligne à structure plate, dans une structure wordnet hiérarchique numérisée. Un échantillon représentatif d'ustensiles domestiques traditionnels dans la culture zouloue est utilisé pour démontrer la conversion en un ensemble de relations sémantiques typiques dans une structure wordnet. En se concentrant sur le comblement des lacunes lexicales entre isiZulu et l'anglais comme on le trouve dans le Princeton WordNet, avec des synsets culturellement pertinents, l'African Wordnet devient également une ressource utile pour le traitement du langage naturel. Enfin, il est montré comment la classification hiérarchique des ustensiles ménagers sélectionnés est présentée visuellement dans des graphes wordnet dans l'interface WordnetLoom.

## Mots-clés

AFRICAN WORDNET, BASE DE DONNÉES LEXICALE NUMÉRIQUE, SAVOIR INDIGÈNE, ISIZULU, Ustensiles domestiques traditionnels, RELATIONS SÉMANTIQUES, LACUNES LEXICALES, LEXICALISATION

Opsomming: Ondersoek na die dokumentasie en bewaring van inheemse kennis uit Afrika in 'n digitale leksikale databasis. Die digitale era maak dit toenemend moontlik om die grense wat gedrukte leksikografiese hulpbronne stel te oorskry deurdat e-hulpbronne die beperkings op grootte en tipe inligting wat ingesluit kan word, fasiliteer. In hierdie artikel ondersoek ons innoverende maniere om inheemse kennis uit Afrika, wat dikwels onderverteenwoordig is in tradisionele woordeboeke, in 'n bestaande digitale leksikale databasis te dokumenteer en te preserveer. Ons aanslag word op die uitbreiding van die African Wordnet, 'n leksikale databasis wat tans vir nege Afrika-tale ontwikkel word, gebaseer en in hierdie geval op Zoeloe van toepassing gemaak. Die artikel spreek die uitdagings wat die konsolidasie van inheemse kennis uit 'n verskeidenheid bronne soos konvensionele woordeboeke, interdissiplinêre publikasies en 'n aanlyn databasis met 'n plat struktuur in 'n digitale, hiërargiese woordnetstruktuur inhou. 'n Verteenwoordigende uittreksel van tradisionele huishoudelike gereedskap in die Zoeloe kultuur word as voorbeeld gebruik om te demonstreer hoe konsepte tot 'n stel semantiese verhoudings in 'n woordnetstruktuur omgeskakel kan word. Deur daarop te fokus om die leksikale gapings tussen Zoeloe en Engels soos dit in die Princeton WordNet vervat is, met relevante kulturele konsepte te vul, word die African Wordnet ook 'n nuttige hulpbron vir natuurliketaalprosessering. Laastens word aangedui hoe die hiërargiese klassifikasie van geselekteerde huishoudelike gereedskap visueel in woordnetgrafieke in die WordnetLoom koppelvlak voorgestel kan word.

Sleutelwoorde: AFRICAN WORDNET, DIGITALE LEKSIKALE DATABASIS, INHEEMSE KENNIS, ZOELOE, TRADISIONELE HUISHOUDELIKE GEREEDSKAP, SEMANTIESE VERHOUDINGS, LEKSIKALE GAPINGS, LEKSIKALISERING

## 1. Introduction

Dans un article sur la lexicographie à grande échelle à l'ère numérique, Fellbaum (2014 : 378) déclare :

On peut dire à juste titre que la révolution numérique a changé le paradigme de la lexicologie et de la lexicographie. Elle a ouvert de nouvelles voies pour explorer et représenter la structure du lexique, tester diverses théories de la sémantique du mot, et compiler, à la fois manuellement et automatiquement, des ressources de plus en plus grandes et riches qui reflètent de multiples dimensions de la signification et de l'organisation lexicale basées sur des données empiriques solides …

Fellbaum (2014) poursuit en décrivant l'impact que la révolution numérique a eu sur la construction de ressources lexicales contenant des informations étendues sur des aspects du sens des mots qui ne sont pas facilement couverts dans les dictionnaires imprimés traditionnels. Gouws et al. (2014: 12) soutiennent cette affirmation : « Les corpus accessibles en ligne et les banques de données, les éditions de textes numérisés et les éditions électroniques de dictionnaires anciens et nouveaux offrent aujourd'hui au lexicographe qui dépend de documentation solide et complète une base de travail idéale. »

Les limitations les plus importantes qui ont influencé négativement les dictionnaires papier traditionnels sont identifiées comme la taille des bases de données, l'accès aux bases de données et les méthodes selon lesquelles les ressources sont compilées. Lors de la compilation de dictionnaires papier traditionnels, les lexicographes sont souvent contraints d'exclure les concepts rarement utilisés et de se concentrer sur l'usage du langage moderne, généralement déterminé en examinant les listes de fréquences extraites de grands corpus. Cela est principalement dû aux restrictions qui leur sont imposées par les éditeurs soucieux des coûts d'impression et de la praticité. Puisque les bases de données électroniques ou numériques ne sont généralement pas négativement affectées par les contraintes d'espace ou de taille comme c'est le cas pour les matières imprimées, elles se prêtent idéalement à l'inclusion de données supplémentaires, telles que les connaissances indigènes (IK) qui sont souvent sous-représentées dans les dictionnaires conventionnels. Les initiatives du gouvernement sud-africain et du ministère de la Science et de l’Innovation visant à renforcer le développement des ressources linguistiques numériques sous des licences moins restrictives telles que la création du Centre sud-africain des ressources linguistiques numériques (SADiLaR) 1, favorisent davantage l’accessibilité des données. Les limitations peuvent donc être mises de côté ou surmontées à l'ère numérique.

La question est maintenant de savoir si des cadres existants ou des structures de bases de données numériques peuvent être utilisés efficacement dans ce passage à une base de travail lexicographique plus accessible numériquement. Un tel cadre devrait offrir la capacité d'inclure des données (numériques) provenant de dictionnaires imprimés et, en outre, être facilement extensible avec des concepts moins fréquemment utilisés et sous-représentés, amenant le traditionnel à l'ère numérique. Il doit également être facilement accessible pour la recherche qualitative et quantitative ou le développement tout en étant une référence facile à utiliser pour les apprenants ou les étudiants en langues. Trouver une telle solution permettra également de résoudre le problème d'archivage des différentes formes de connaissances indigènes manquantes ou dispersées dans une base de données plus durable. Souza et al. (2020: 946) soulignent que la collecte des connaissances traditionnelles dans des archives papier et, plus récemment, dans des bases de données numériques est impérative pour préserver non seulement la langue, mais aussi les coutumes traditionnelles pour la postérité.

Dans cet article exploratoire, nous décrivons une nouvelle application et l'expansion ultérieure d'une ressource lexicale existante pour l'isiZulu qui améliore et complète les connaissances lexicales issues des dictionnaires conventionnels et d'autres sources interdisciplinaires. Nous présentons le Wordnet africain (AfWN), une base de données lexicale prototype composée de mots regroupés en ensembles de synonymes appelés synsets, comme cadre pour la documentation numérique et la préservation des connaissances autochtones ou culturelles. Les possibilités qu'une telle base de données lexicale numérique non limitée par la taille et l'accès peut offrir en ce qui concerne la documentation numérique et la préservation des connaissances autochtones ou culturelles sont abordées.

Afin de contextualiser notre étude, nous commençons par expliquer en général ce qu'est un wordNet, y compris la macrostructure et la microstructure d'un wordNet tel que le Princeton WordNet anglais (PWN). Ceci est suivi d'un aperçu de l'African Wordnet (AfWN), actuellement en cours de développement actif, et d'une description de l'éditeur de wordnet mis en œuvre pour fournir des fonctionnalités de visualisation des wordnets. Ensuite, nous décrivons notre approche de la conception de l'AfWN, en mettant l'accent sur les défis tels que la lexicalisation et les lacunes lexicales, en particulier dans le contexte des langues africaines. Cela est suivi d'une démonstration de la manière dont un échantillon représentatif d'ustensiles domestiques traditionnels zoulous, recueillis à partir d'une variété interdisciplinaire de sources, peut être transformé en un ensemble de relations dans une ressource lexicale électronique. Nous concluons ensuite et fournissons des indications pour les travaux futurs.

## 2. Aspects des wordNets

## 2.1 Qu'est-ce qu'un wordnet?

McCrae et al. (2020 : 37) affirment que les wordnets se sont avérés être l'un des types de dictionnaires les plus populaires utilisés en traitement automatique des langues (TAL) et dans d'autres domaines des technologies linguistiques. Cela peut être attribué principalement à leur "structure sous forme de graphe de mots, beaucoup plus facile à comprendre pour les ordinateurs que la forme traditionnelle d'un dictionnaire". Les Wordnets sont principalement conçus pour être utilisés par les machines dans des tâches telles que l'analyse automatique de texte et pour des applications d'intelligence artificielle. La désambiguïsation du sens des mots (WSD) et la recherche d'information (RI), par exemple, sont réalisées beaucoup plus efficacement lorsque les relations sémantiques dans un wordnet sont utilisées pour distinguer les différents sens d'un mot dans un contexte. Il n'est donc pas surprenant que, selon Calzolari (2018), les wordnets pour diverses langues figuraient parmi les ressources les plus citées lors de la Conférence sur les Ressources Linguistiques et l'Évaluation (LREC) en 2018. Les wordnets offrent une richesse d'informations, contenues dans une base de données lexicales lisibles par machine où les mots sont regroupés en synsets et liés par des relations conceptuelles-sémantiques et lexicales (Miller 1995). Une base de données lexicales en ligne pour une langue spécifique est, de plus, une ressource de référence inestimable pour de nombreux projets de recherche et d'application dans les domaines de la linguistique et de la lexicographie. Kotzé (2008 : 20) déclare : « [un wordNet est] extrêmement utile pour son accessibilité, sa consultation rapide et son potentiel pour servir de base ou de support à d'autres applications technologiques du langage et lexicographiques ».

Chaque synset dans un wordNet est enrichi d'informations lexicales telles que la catégorie grammaticale des lemmes, une définition et un ou des exemples d'utilisation du concept. De plus, en plus de la relation synonymique reliant différents sens dans un synset, d'autres relations sémantiques entre synsets sont également indiquées. Ces relations incluent la relation super-subordonnée ou la relation d'hyperonymie, d'hyponymie, la relation partie-tout ou méronymie, ainsi que l'antonymie. Fellbaum (1998: 7) explique: "WordNet est un dictionnaire sémantique qui a été conçu comme un réseau, en partie parce que la représentation des mots et des concepts comme un système interrelié semble être compatible avec les preuves de la façon dont les locuteurs organisent leurs lexiques mentaux".

Le premier grand projet visant à développer un wordNet monolingue a été lancé dans les années 1990 avec le Princeton University WordNet (PWN) pour l'anglais (américain) (Fellbaum 1998) et contient environ 250 000 synsets pour les noms, les verbes, les adjectifs et les adverbes. Un exemple de synset du PWN peut être vu dans la Figure 1. Notez l’organisation hiérarchique des synsets en utilisant la classification SUMO/MILO (cf. SUMO 2002; ainsi que Niles et Pease 2001) et comment cela est facilement visualisé dans l’interface WordnetLoom (Naskręt et al. 2018). Cela rend le PWN et tout wordnet développé selon la même structure ontologique facile à naviguer, à la fois manuellement et automatiquement dans différentes applications de Digital Humanities (DH).

p05-01.png

Figure 1 : Le synset nominal 'bowl' dans PWN 2 tel que visualisé dans WordnetLoom

Le PWN sert de modèle pour de nombreux projets de développement, tels que le wordnet hongrois (Vincze et Almási 2014), le wordnet japonais (Bond et al. 2008) et les wordnets BalkaNet (Tufis et al. 2004). La structure hiérarchique et les relations sémantiques sont conservées largement inchangées et seul le contenu de chaque synset, c'est-à-dire les lemmes, l'exemple d'utilisation et la définition, est traduit dans la langue cible. Ceci, bien sûr, suppose que la langue cible partage une structure sémantique sous-jacente avec l'anglais telle qu'elle est capturée dans le PWN. Ordan et Wintner (2007) et Vossen et al. (2016) désignent cette méthode par l'approche d'expansion et la recommandent pour les projets avec des ressources lexicales limitées. Si ces ressources existent, l'approche dite de fusion est souvent suivie. Le wordNet PolNet (Vetulani et al. 2010) a par exemple été dérivé d'un lexique polonais monolingue de haute qualité comme base, puis aligné avec le PWN. De même, les wordnets sont également alignés avec le Multilingual Open Wordnet (Bond et Paik 2012) ou le Global WordNet Grid (Vossen et al. 2016).

## 2.2 Concepts de base

La méthode permettant de développer un wordNet pour une nouvelle langue ne consiste pas seulement à choisir entre l'approche d'expansion et celle de fusion telles que décrites ci-dessus. Une autre considération très importante est également celle des concepts à inclure, surtout dans les premières étapes de développement, afin d'assurer une bonne couverture dans le wordNet. À cette fin, les projets EuroWordNet et BalkaNet ont créé la liste dite des "concepts de base centraux" (CBC) — une liste de termes de départ extraits de corpus pour diverses langues européennes impliquées dans les deux projets afin de lancer le développement du wordNet 3. Les CBC visent à inclure en premier lieu ces concepts de haut niveau qui ont de nombreuses relations sémantiques avec d'autres synsets, guidant ainsi l'inclusion manuelle de synsets supplémentaires selon une approche descendante. Le AfWN a également initialement suivi cette méthode internationalement acceptée en incluant la plupart des CBC dans la première version des wordNets.

Cependant, étant donné que la CBC intègre de nombreux concepts qui ne sont pas lexicalisés dans les langues africaines, Anderson et al. (2010: 3763) soulignent le principal inconvénient de cette approche particulière, à savoir que "la base fondamentale de WordNet sera biaisée vers les concepts qui ne sont pas nécessairement au cœur de la nouvelle langue cible". Ils proposent une approche hybride pour la construction de wordNets pour les langues africaines, en accord avec la focalisation mondiale qui a « toujours été axée sur l'hyponymie conceptuelle basée sur la compréhension des locuteurs de langue maternelle » (Anderson et al. 2010 : 3763).

Par conséquent, l'AfWN a eu recours à l'incorporation de synsets d'une liste de référence plus localisée — la SIL Comparative African Wordlist (SILCAWL), qui a été compilée en 2006 par Keith Snider (SIL International et Institut canadien de linguistique) et James Roberts (SIL Tchad et Université de N'Djaména). Cette liste, couvrant 12 catégories sémantiques, est une liste bilingue anglais-français de données lexicales composée de 1 700 mots avec des gloses, résultant de la recherche linguistique en Afrique. L'inclusion de termes de départ de cette liste a déjà permis l'inclusion de nombreux concepts lexicalisés tels que les termes de parenté élaborés en isiZulu et Sesotho sa Leboa dans l'AfWN de manière organisée (cf. Griesel et al. 2019).

## 2.3 Wordnet africain

L'African Wordnet (AfWN), qui est toujours en développement actif (voir Bosch et Griesel 2017 ; et Griesel et Bosch 2020), vise à accroître régulièrement le nombre de synsets dans les wordNets pour neuf langues sud-africaines indigènes. Au cours des 10 dernières années de développement, l'AfWN a progressé lentement mais régulièrement, en se concentrant sur des données vérifiées manuellement, culturellement appropriées et répondant aux normes internationales. Actuellement, l'AfWN comprend environ 63 000 synsets dans les neuf langues avec 27 000 définitions et 37 000 exemples d'utilisation ajoutés à ces synsets. Les langues actuellement incluses dans le projet sont l'isiZulu (ZUL), l'isiXhosa (XHO), le Setswana (TSN), le Sesotho sa Leboa (NSO), le Tshivenḓa (VEN), le Siswati (SSW), le Sesotho (SOT), l'isiNdebele (NDE) et le Xitsonga (TSO). Le projet de wordNet multilingue est une première pour ces langues sud-africaines.

Bien qu'il y ait eu une augmentation du nombre et de la qualité des ressources textuelles librement disponibles pour les langues sud-africaines, un audit récent a encore montré de grandes zones où peu ou pas de développement a été fait et les langues impliquées dans l'AfWN peuvent encore toutes être considérées comme pauvres en ressources. Comme le concluent Moors et al. (2018 : 2) dans leur rapport sur l'audit le plus récent des ressources disponibles : « Bien que des progrès significatifs aient été réalisés depuis 2009 pour développer des ressources supplémentaires dans un plus grand nombre de langues, pour développer des ressources de pointe et pour développer des ressources indépendantes de la langue, les langues autochtones les plus marginalisées (en particulier le Xitsonga, le Tshivenḓa, le Sesotho, le siSwati et l'isiNdebele) restent gravement sous-dotées en ressources ». Cette rareté de ressources a été l'un des principaux défis dans le développement des wordNets et la raison pour laquelle l'approche d'expansion a été suivie, comme décrit dans la section précédente. Neale (2018) décrit l'approche d'expansion comme point de départ pour la construction de wordnet lorsque peu de ressources supplémentaires existent et décrit diverses méthodes par lesquelles l'extraction automatique des informations de base nécessaires pour former un synset peut accélérer le développement. Cependant, les ressources linguistiques et lexicographiques de base qu'il décrit, telles qu'un dictionnaire bilingue électronique, ou même un lexique monolingue dans la langue cible, ne sont pas encore librement disponibles pour la plupart des langues sud-africaines de l'AfWN. Cela rend non seulement l'extraction automatique de synsets impossible, mais nécessite un processus manuel plus intensif en main-d'œuvre (voir Griesel et Bosch (2020) pour une discussion des diverses méthodes employées pour tirer le meilleur parti des ressources limitées qui existent pour certaines langues).

L'équipe de développement d'AfWN continuera d'ajouter plus de synsets à cette base, mais nous sommes maintenant prêts à approfondir les questions spécifiques à la langue concernant des groupes plus petits de synsets afin d'élargir la couverture et de rendre l'AfWN utile non seulement pour les applications de traitement de la langue, mais aussi pour l'interprétation humaine dans le processus lexicographique, par exemple. Une première expérience d'utilisation des données d'AfWN dans une application ultérieure a vu les données de l'AfWN utilisées pour commencer à alimenter Kamusi GOLD 4, un dictionnaire en ligne multilingue. De plus, une application de dictionnaire mobile gratuite et ouverte avec une structure de données sous-jacente qui n'est pas seulement ouverte pour les dictionnaires, mais qui prend également en charge la connexion à des ressources externes comme l'AfWN, est également en développement (Eckart et al. 2020).

## 2.4 Outil d'édition

Un wordnet par nature dépend des relations interconnectées entre les concepts tels que formalisés dans les synsets. Visualiser les relations et ajouter sans effort au réseau de connexions est un aspect crucial du développement manuel, encore plus dans le cadre d'un projet multilingue. Au début de la phase de développement actuelle, l'AfWN a été porté sur WordnetLoom (Naskręt et al. 2018), un éditeur de wordNet librement disponible, personnalisable, avec des fonctionnalités avancées de visualisation de wordNet. L'éditeur a la capacité d'organiser de grands réseaux de relations sémantiques et sert de navigateur et d'interface de développement. La nature visuelle de l'interface est facile à utiliser et facilite la visualisation des connexions entre les concepts. Il est envisagé que cet outil servira également de base à une plateforme de navigation pour rendre l'AfWN ouvertement accessible et facilement recherchable en tant que service web, éliminant ainsi le besoin de logiciel spécialisé ou d'installation par un expert.

## 3. Stratégie de conception

Notre approche de la conception de l’AfWN se déroule dans le contexte du wordnet étant une source de référence qui porte le dictionnaire traditionnel à un tout nouveau niveau, comme décrit par Abubakar et al. (2019). Alors qu'un dictionnaire organise les mots dans l'ordre alphabétique et peut offrir des informations telles que la signification, les synonymes, les parties du discours (POS) et ainsi de suite, un wordnet offre la fonctionnalité supplémentaire de synsets, un ensemble de synonymes (synsets) pour les classes de mots ouverts, c'est-à-dire les noms, les verbes, les adjectifs et les adverbes. Le lien avec les synsets est fourni par diverses relations sémantiques telles que les hypernymes, les hyponymes, les méronymes, les troponymes et les antonymes. Dans la description de notre conception dans cet article, nous nous concentrons en particulier sur les noms.

Dans le PWN, qui est le point de référence dans la méthode d'expansion décrite ci-dessus, la relation super-subordonnée (également connue sous le nom d'hyperonymie, d'hyponymie) est la relation la plus fréquemment encodée parmi les synsets. Cette relation relie des synsets universels tels que {utensil} à des synsets progressivement plus spécifiques tels que {ceramic ware; pottery; clayware; funnel; server, kitchen utensil etc.}, comme on peut le déduire de la Figure 2. Il s'agit d'un avantage de la méthode d'expansion puisque les niveaux supérieurs fournissent des directives générales, de sorte que l'ensemble des relations (hyponymes) peut être augmenté pour combler les lacunes lexicales avec des concepts de connaissances indigènes ou culturelles de la langue cible. Le vocabulaire d'une langue peut être divisé en deux catégories selon Batibo (2016 : 135), à savoir le vocabulaire de base et le vocabulaire culturel. Il décrit le vocabulaire de base comme "le stock lexical qui est de base dans toutes les langues humaines. Il désigne des objets et des phénomènes qui sont universellement présents" tandis que le vocabulaire culturel est "le stock lexical qu'une communauté linguistique développe ou adopte à travers ses nombreuses expériences culturelles après avoir interagi avec son environnement physique, son milieu social et le monde surnaturel". Un aspect de l'AfWN qui doit être exploré davantage est l'ajout de tels sens de mot «culturels» qui ne peuvent pas être liés directement au PWN. Les langues africaines et les cultures africaines comprennent de nombreux sens de mots uniques qui ne peuvent pas être facilement associés à l'ensemble de base de significations dans le PWN ou, d'ailleurs, dans d'autres wordNets. De tels concepts ne sont pas seulement ceux qui apparaissent dans les dictionnaires papier, mais aussi ceux qui peuvent être documentés ailleurs et qui seraient perdus pour les générations futures s'ils n'étaient pas préservés numériquement et rendus accessibles, idéalement de manière organisée.

La simple traduction des concepts anglais contenus dans le PWN en isiZulu ne reflète ni ne représente complètement les connaissances et concepts culturels zoulous, surtout pas aux niveaux inférieurs de la hiérarchie. Par conséquent, dans cette étude, nous faisons les premiers pas dans la création d'une base de données lexicale en isiZulu qui aborde les différences de lexicalisation. Les "différences de lexicalisation" sont ici définies comme a) les cas où les langues source et cible, ici l'anglais et l'isiZulu respectivement, lexicalisent le même concept avec un type différent d'unité lexicale, qu'il s'agisse d'un mot, d'un composé ou d'une collocation ; et b) les cas où l'une des deux langues n'a pas de lexicalisation pour un concept du tout et entraîne la traduction d'une unité lexicale dans la langue source ou cible par une description du concept sous forme de phrase. Dans ce dernier cas, nous avons donc ce que l’on appelle une lacune lexicale, que Bentivogli et Pianta (2000: 664) définissent comme suit:

Une lacune lexicale se produit lorsqu’une langue exprime un concept avec une unité lexicale alors que l’autre langue exprime le même concept avec une combinaison libre de mots.

p09-01.png

Figure 2 : Le synset nominal 'utensil' dans PWN tel que visualisé dans WordnetLoom

Pour combler de telles lacunes, le SIL Comparative African Wordlist (SILCAWL) (Snider et Roberts 2006) est utilisé comme banc d'essai. Les éléments sont organisés sémantiquement sur un continuum, des éléments relatifs aux domaines humains à un extrême, via les domaines animés, aux éléments relatifs aux domaines non humains à l'autre extrême, puis des éléments concrets aux éléments plus abstraits. Les douze rubriques principales sont énumérées au tableau 1.

1. L'être physique de l'homme

2. L'être non-physique de l'homme

3. Personnes

4. Interaction personnelle

5. La civilisation humaine

6. Animaux

7. Plantes

8. Environnement

9. Événements et actions

10. Qualité

11. Quantité

12. Éléments grammaticaux

p10-01.png

Tableau 1 : En-têtes dans SILCAWL

Les rubriques du tableau 1 sont ensuite subdivisées en rubriques de deuxième et de troisième niveau. Par exemple, dans le cas de la civilisation humaine, les titres de premier niveau suivants sont distingués : ETABLISSEMENT, VETEMENTS ET PARURE DU CORPS, NOURRITURE ET BOISSON, PREPARATION DES ALIMENTS, USTENSILES DOMESTIQUES ET CONTENANTS, HABITATION, PROFESSIONS ET TRAVAIL, et ainsi de suite. Un troisième niveau, par exemple, dans le cas d'USTENSILES DOMESTIQUES ET MOYENS DE CONTENANCE, inclut des divisions telles que : ustensiles de cuisine, ustensiles de table et contenants, et moyens de contenance. Les parties du discours couvertes dans le SILCAWL sont des noms, des verbes, des adjectifs, des adverbes, des pronoms, des interrogatifs et des conjonctions. Bien que Snider et Roberts (2006: 4), les compilateurs du SILCAWL, admettent qu'ils remarquent encore « des imperfections et des possibilités d'amélioration (par exemple, des mots qui pourraient être supprimés, des mots qui pourraient être ajoutés, des mots qui pourraient être déplacés vers différents domaines sémantiques, etc.) », le SILCAWL s'est avéré être une progression opportune de la liste CBC utilisée dans le passé dans l'élaboration de l'AfWN. L’amélioration la plus significative est observée dans le contexte de la localisation où le contenu (des entrées) serait lexicalisé dans un environnement africain.

Bien que le soi-disant SILCAWL soit utilisé comme guide pour combler les lacunes lexicales dans le wordNet africain, il devient clair, en examinant un fragment de la catégorie USTENSILES DOMESTIQUES ET MOYENS DE CONTENANCE dans le tableau 2, que les détails spécifiques à la langue doivent être pris en compte. Par exemple, dans la culture zouloue, une distinction lexicale et conceptuelle est faite entre une marmite à trois pieds et une petite marmite à fond plat. De même, une distinction lexicale et conceptuelle est faite entre une cuillère en bois pour manger et une pour servir et remuer. Une lacune lexicale typique qui émerge dans le wordNet de la langue source (PWN), et qui peut être comblée par des informations de connaissances autochtones, est illustrée à la Figure 3. Outre les six hyponymes pour "assiette", à savoir assiette à dessert, assiette à dîner, assiette en papier, assiette à salade/bol, assiette à soupe et assiette en acier, l'isiZulu wordnet nécessite un hyponyme supplémentaire, à savoir "assiette en faïence pour enfants", traduit par isikhangezo.

p11-01.png

Tableau 2 : Fragment d'ustensiles domestiques et de contenants dans SILCAWL

p12-01.png

Figure 3: Exemple d'une lacune lexicale dans le PWN 5

## 4. Données et présentation

Cosijn et al. (2002) décrivent les savoirs autochtones comme des connaissances locales propres à chaque culture ou société et enracinées dans les traditions, les relations et les rituels communautaires. Le continent africain est riche en sources de savoirs autochtones et Ossai (2010 : 2) le résume comme « une incarnation de différents modes de pensée et d'épistémologie ». Il souligne également l’importance de la préservation des savoirs autochtones africains et souligne qu’ils font partie du processus de prise de décisions au niveau local pour les communautés rurales, impliquant tous les aspects de la vie humaine – agriculture, soins de santé, préparation des aliments, éducation, gestion des ressources naturelles, etc. Il est donc important que les savoirs autochtones soient préservés de manière à les rendre facilement accessibles à tous, y compris en tirant parti des nouveaux développements à l’ère numérique, et facilement extensibles afin de garantir que les groupes de praticiens des savoirs autochtones puissent ajouter des détails précieux concernant les subtilités qui rendent les savoirs autochtones africains si uniques et expansifs.

Selon Cosijn et al. (2002: 94):

L'utilisation de bases de données pour la représentation des connaissances indigènes peut présenter plusieurs avantages. Plus important encore, l'accès sous l'angle de la recherche est beaucoup plus facile au format base de données électronique que dans les formats texte électronique linéaire ou papier. Ensuite, les IK peuvent être stockées et livrées en plusieurs exemplaires pour ceux qui en ont besoin. De plus, au format base de données, il est possible d'annoter les IK de diverses manières et sous différents angles pour faciliter leur analyse. Cependant, afin de réaliser ces avantages, les IK dans les bases de données doivent être rendues accessibles.

Dans cette section, il sera montré à l'aide d'exemples en isiZulu comment les concepts IK recueillis à partir d'une variété interdisciplinaire de sources peuvent être transformés, dans certains cas à partir d'entrées classées par ordre alphabétique et dans d'autres cas à partir de listes catégorisées, en un ensemble de relations dans le contexte d'une structure hiérarchique de wordNet. Une telle base de connaissances numériques n'a presque pas de restrictions physiques et peut incorporer, en plus des relations conventionnelles du wordnet, à savoir les synonymes, les hypernymes, les méronymes, etc., des caractéristiques typiques du wordnet telles que des définitions, des exemples d'utilisation et même des informations dialectales. Les données ont été recueillies auprès de diverses sources. Étant donné que les dictionnaires sont la ressource la plus couramment utilisée pour la construction de wordnets, nous avons tout d'abord consulté trois dictionnaires monolingues et bilingues d'autorité (ISZ 2006 ; ISN 1992 et ZED 1964). Pour compléter les données recueillies à partir des dictionnaires, deux publications en anthropologie (Krige 1965; et Fowler 2015), diverses publications culturelles (Nyembezi et Nxumalo 1966; et Grossert 1985) et une base de données en ligne, Comparative Bantu Pottery Vocabulary (CBPV) ont également été étudiées.

Aux fins de cette étude, nous nous concentrerons sur les aspects suivants de la taxonomie des ustensiles domestiques traditionnels zoulous, à savoir la fonction, le matériau (à partir duquel l'ustensile est fabriqué), la taille et la forme. Krige (1965), Nyembezi et Nxumalo (1966) et Grossert (1985) détaillent les ustensiles domestiques en fonction du matériau à partir duquel les ustensiles sont fabriqués, tandis que Fowler (2015) classe les ustensiles en faïence ou en poterie en fonction de leur fonction. La taille et la forme des ustensiles sont décrites de manière arbitraire dans les différentes sources. Dans la discussion qui suit, nous comparons les descriptions d'ustensiles domestiques sélectionnés dans les dictionnaires et autres ressources, signalons les entrées manquantes dans les dictionnaires — également les entrées qui ne sont pas des entrées principales (et qui seraient donc difficiles à trouver pour les utilisateurs), et identifions les synonymes et les méronymes le cas échéant.

## 4.1 Ustensiles de cuisine

pot de cuisson (en terre cuite) ikhanzi (pluriel: amakhanzi)

Fonction

Matériau

- cuisine

- poterie

Taille

- grand

Forme à trois pattes, pot sphérique avec une large bouche, environ 23 centimètres de diamètre

Dans les dictionnaires ZED (1964 : 381) et ISN (1992 : 224), ainsi que dans Nyembezi et Nxumalo (1966 : 18), il est indiqué qu'ikhanzi est un pot de cuisine. Seul ZED (1964 : 381) précise le matériau comme étant de la terre cuite. ISN (1992: 224) et ISZ (2006: 554) ajoutent les informations supplémentaires selon lesquelles ikhanzi est grand et à trois pattes. La forme est tirée d'autres ressources, à savoir. Fowler (2015: 97) qui le décrit comme ovale (accompagné d'une illustration), et CBPV comme un pot avec une large bouche. CBPV fournit également des informations détaillées sur la taille — environ 9 pouces (23 centimètres) de diamètre. Cet ustensile ne figure pas dans Grossert (1985).

## isoco (plural: izoco)

Fonction

Matériau

- cuisson (céréales ou légumes)

- poterie

Taille

- petit

Forme

- un bol

Les dictionnaires ISZ (2006 : 936), ISN (1992 : 388) et ZED (1964 : 634) indiquent clairement que l'isoco fonctionne comme un récipient de cuisson en terre cuite, tandis qu'ISZ (2006 : 936) et ZED (1964 : 634) commentent également la taille, la caractérisant comme « petite ». Cela est confirmé par Fowler (2015 : 98) qui ajoute qu'il est utilisé spécifiquement pour la cuisson des céréales ou des légumes, et fournit une illustration. Cet ustensile ne figure pas dans CBPV.

## isiyoco (pluriel: iziyoco)

Fonction

Matériau

- cooking (cereals or vegetables), frying

- poterie

Taille

- petit

Forme

- une casserole

L'ustensile de cuisine isiyoco ne figure dans aucun des dictionnaires consultés (c'est-à-dire ZED, ISN et ISZ), cependant, il apparaît dans Nyembezi et Nxumalo (1966: 20) où il est décrit comme une poêle; tandis que Krige (1957: 397) ajoute les détails de taille "petite casserole utilisée pour la cuisine, plus petite que l'ikhanzi". L’illustration dans Fowler (2015: 98) montre les tailles comparatives de l'isiyoco et de l'isoco, le premier étant le plus petit des deux pots de cuisson. Cet ustensile ne figure ni dans Grossert (1985) ni dans CBPV.

## - louche

## isikhetho (pluriel: izikhetho)

Fonction

Matériau

écumoire à bière

feuilles de palmier ilala

Taille

petite poignée plate et incurvée

Forme

en forme de cuillère

Méronyme :

isibambo poignée plate et courbée

ZED (1964: 391) et ISN (1992: 527) décrivent l’isikhetho comme un ustensile tressé en forme de cuillère utilisé pour écrémer la bière. Le premier dictionnaire ajoute que l'ustensile est tressé à partir de feuilles de palmier. Il est à noter que isikhetho ne figure pas dans ISZ (2006).

Krige (1965: 396) fournit des informations sur la taille de la cuillère, à savoir petite, et précise également la fonction comme étant celle d'écrémer la bière avant de la boire. Grossert (1985: 23) confirme la fonction comme étant "Lorsqu'on sert la bière, l'isikhetho est utilisé pour écumer la mousse à la surface", et elle identifie également les feuilles de palmier comme étant celles du palmier ilala. La forme du manche est décrite par Grossert (1985: 41) comme plate et courbée.

Un méronyme ou partie du tout est observé dans cet ustensile de cuisine, à savoir une poignée isibambo. La poignée est également faite de feuilles de palmier ilala.

## imvokoqo (plural: izimvokoqo)

Fonction

Matériau

- servir

- bois

Taille

- grand

Forme

- creuse, bol profond

Cet ustensile est unanimement décrit par ZED (1964: 837), ISZ (2006: 726) et ISN (1992: 527) comme une louche avec un bol profond. Nyembezi et Nxumalo (1966: 17) sont d’accord et ajoutent qu’il est fait de bois et utilisé pour servir. La fonction de service est confirmée par ISN (1992: 527). Bien que la description de Krige (1965 : 398) semble être similaire à celles ci-dessus, à savoir une cuillère en bois à cuilleron profond, le terme utilisé – umvokoqa - n'est pas le même et ne sera donc pas pris en considération. Cet ustensile n'apparaît pas dans Grossert (1985).

## 4.2 Ustensiles de table

## - un bol

## umcakulo (plural: imicakulo)

Fonction

Matériau

- manger

- poterie

Taille

- petit (15-20 cm de diamètre)

Forme

- petit pot à large ouverture, en forme de bol à pudding ou de bassine

Synonyme : umshengele

Tous les dictionnaires consultés, ainsi que les ressources supplémentaires, décrivent l'umcakulo comme un petit bol en terre cuite utilisé pour manger. ZED (1964 : 100) ajoute des détails sur la forme, à savoir « en forme de bol à pudding » et « à large ouverture ». Grossert (1985 : 36) fournit des détails sur la taille, à savoir un diamètre de 15 à 20 cm. Fowler (2015 : 101) ajoute les plats spécifiques qui sont servis dans ces bols, qui incluent l'uphuthu (bouillie de farine de maïs), l'amahewu (boisson de bouillie de maïs fermentée) et l'umdokwe (bouillie).

Nyembezi et Nxumalo (1966: 19); ZED (1964: 737); ISZ (2006: 1102) et ISN (1992: 463) identifient umshengele comme synonyme de umcakulo. Cet ustensile ne figure pas dans CBPV.

## imbenge (plural: izimbenge)

Fonction

Matériau

- manger

- herbe

Taille

- petit (15-20 cm de diamètre)

Forme

- bol en forme de soucoupe

Synonymes : umhelo unyazi

Selon Krige (1965: 395), l'imbenge est un panier en herbe tressée utilisé pour servir de la nourriture, spécifié par Grossert (1985: 17) comme du maïs cuit, du millet ou des légumineuses, et par ISN (1992: 295) comme du maïs et du sorgho bouillis. Dans ZED (1964: 73) seule la taille (petite) et le matériau de l'imbenge sont décrits, tandis que Nyembezi et Nxumalo (1966: 21) décrivent également la forme du bol, à savoir large et peu profond avec une large bouche. Grossert (1985: 17) accorde plus d'attention à la forme et à la taille exactes, à savoir en forme de soucoupe et d'environ 15 à 20 centimètres de diamètre.

Il est intéressant de noter que ISZ (2006 : 686) n'inclut pas la fonction d'utiliser l'imbenge pour servir la nourriture, mais plutôt la fonction alternative de couvrir la nourriture ou la bière — "isitsha esakhiwe ngotshani sokwemboza ukhamba noma ukudla" (un bol en herbe pour couvrir la nourriture ou la bière).

Nyembezi et Nxumalo (1966 : 21) et Krige (1965 : 395) indiquent ingcazi comme synonyme, bien que trois des dictionnaires décrivent ingcazi comme un type différent d'ustensile. ZED (1964: 550) le définit comme un pot à eau à col étroit et non comme un bol à manger, tandis que ISZ (2006: 1102) et ISN (1992: 330) le définissent comme un grand pot en terre cuite avec une longue petite bouche, également connu sous le nom d'uphiso. Jusqu'à ce que plus de clarté ait été acquise, ingcazi ne sera pas inclus comme synonyme dans le wordnet isiZulu. Cependant, ZED (1964: 73) propose umhelo comme synonyme, même si ce n'est pas une entrée principale. ISZ (2006 : 919) et ISN (1992 : 382) indiquent unyazi comme synonyme de imbenge.

## - assiette

## isikhangezo (pluriel: izikhangezo)

Fonction -

Matériel d'alimentation des enfants aliments mous, liquides

- poterie

Taille

- petit (taille d'une soucoupe)

Forme

- peu profonde, forme d'une soucoupe

Synonyme : umgenqele

La plupart des sources s'accordent à dire que l'isikhangezo est une petite assiette en terre cuite utilisée pour nourrir les enfants avec des aliments mous tels que le lait aigre (ISZ 2006: 552; ZED 1964: 380; ISN 1992: 223; Nyembezi et Nxumalo 1966: 20; et Krige 1965: 397). La forme de l'assiette est spécifiée par Krige (1965: 397) et ZED (1964:380) comme étant celle d'une soucoupe.

Fowler (2015: 100) est la seule source proposant un synonyme umgenqele. Cet ustensile ne figure pas dans CBPV.

## - cuillère (traditionnelle)

## ukhezo (plural: izinkezo)

Fonction

Matériau

Servir

bois

Taille

- longueur moyenne de 30 cm

Forme

cuillère

Méronyme : isibambo, long manche

Toutes les sources, à l'exception de ISZ (2006), affirment que l'ukhezo est une cuillère en bois (Krige 1965: 398; Nyembezi et Nxumalo 1966: 17; ZED 1964: 392; et ISN 1992: 231). Grossert (1985 : 40-41) indique une longueur moyenne de 30 cm et souligne l'équilibre entre la longueur et l'épaisseur du manche par rapport à la taille et à la forme du cuilleron. Nyembezi et Nxumalo (1966: 17) ajoutent des informations supplémentaires sur la fonction, à savoir une cuillère en bois pour manger du lait aigre ou d'autres aliments liquides tels que la bouillie de courge.

Un méronyme ou partie du tout est noté dans cet ustensile, à savoir une poignée isibambo. Il s'agit d'une longue poignée en bois comme décrit par Grossert (1985: 40-41).

## isixembe (pluriel: izixembe)

Fonction

Matériau

Servir et mélanger

bois

Taille

grand

Forme

cuillère à pot (large et plate)

Synonyms: ingxwembe isixwembe ingxembe isixembu

Les dictionnaires ZED (1964 : 860) et ISN (1992 : 231) indiquent le matériau dont est fabriqué l'isixembe comme étant le bois, tandis que ISN (1992 : 231) et ISZ (2006 : 1285) indiquent la taille comme étant grande. ISN (1992 : 231) ajoute la fonction de servir. Nyembezi et Nxumalo (1966: 18) fournissent une description plus complète, à savoir celle d'une cuillère à mélanger en bois avec une large forme plate à l'avant.

Un certain nombre de synonymes sont proposés par les sources consultées. ingxwembe apparaît dans Nyembezi et Nxumalo (1966: 18) et ZED (1964: 860) bien qu’il ne soit pas une entrée principale dans ce dernier dictionnaire; isixwembe apparaît dans Krige (1965: 398), ISZ (2006: 1285) et ISN (1992: 545); ingxembe figure dans ISN (1992: 545) et isixembu apparaît dans ISZ (2006: 1285). Bien que Krige (1965: 398) ne mentionne que isixwembe, elle le décrit comme une "grande cuillère en bois large pour servir la nourriture ou manger ububendi (sang et viande hachée)".

## 4.3 Conteneurs et contenants

## - calebasse

## igula (plural: amagula)

Fonction

- récipient pour lait aigre

Matériau

- calebasse

Taille

- non spécifié

Forme

- court avec corps large et bouche étroite

Toutes les sources consultées (Nyembezi et Nxumalo 1966 : 21 ; Krige 1965 : 397 ; ZED 1964 : 274 ; ISZ 2006 : 404 ; et ISN 1992 : 156) s'accordent à dire que l'igula est un récipient en calebasse utilisé pour le lait aigre ou caillé. Les dictionnaires ZED (1964: 274); ISZ (2006: 404) et ISN (1992: 156) fournissent des informations supplémentaires sur la fonction, à savoir un récipient pour fermenter le lait en lait aigre; et sur la forme, c'est-à-dire court avec un corps large et une bouche étroite.

## iphaphasi (plural: amaphaphasi)

Fonction

Matériau

- conteneur pour aliments

- calebasse

Taille

- non spécifié

Forme côtés plats, large, bouche ouverte

Deux des dictionnaires consultés (ISZ 2006 : 957 et ISN 1992 : 398), ainsi que Nyembezi et Nxumalo (1966 : 21), décrivent tous iphaphasi comme un récipient en calebasse pour la nourriture. En ce qui concerne la forme, ZED (1964: 648) la décrit comme une calebasse large à bouche ouverte, ISN (1992: 398) la décrit comme une calebasse avec des côtés bosselés tandis que Nyembezi et Nxumalo (1966: 21) soulignent qu'elle est bosselée sur les côtés pour former un objet plat. Krige (1965: 397) confirme que l'iphaphasi est une calebasse plate aux côtés plats et au sommet coupé.

Cet ustensile ne figure pas dans Grossert (1985).

## isigubhu (pluriel: izigubhu)

Fonction

Matériau

- récipient pour l'eau, la bière ou la bouillie de maïs fermentée

- calebasse

Taille

- non spécifié

Forme

- non spécifié

Bien que ZED (1964 : 274) ne décrive isigubhu que comme une calebasse ou une courge, les deux autres dictionnaires (ISZ 2006 : 398 et ISN 1992 : 60) ainsi que Nyembezi et Nxumalo (1966 : 21) ajoutent la fonction, à savoir celle d'un récipient pour l'eau, la bière ou l'amahewu (bouillie de maïs fermentée). Ces derniers soulignent spécifiquement qu'il n'est pas utilisé comme récipient pour le lait aigre ou la nourriture. Chez Krige (1965 : 397), l'orthographe diffère légèrement (isigubu) mais fait référence au même type de récipient, à savoir une courge ou une calebasse utilisée comme récipient pour l'eau ou la bière. Grossert (1985: 37) fournit deux illustrations de récipients en calebasse qu'elle appelle à tort isigubo. Aucune description ne les accompagne.

Il est intéressant de noter que la taille et la forme des différentes calebasses ne sont pas spécifiées, possiblement parce que les calebasses sont des objets naturels qui ont des tailles différentes.

## - panier

## isichumo (pluriel : izichumo)

Fonction

Matériau

contenant pour transporter de la bière

feuilles de palmier ilala

Taille

Forme

25-40 cm de diamètre avec un col cylindrique, environ 7 cm de large et 5 cm de haut

globulaire

Méronyme : isimbozo, couvercle ou protection pour un récipient à bière (isichumo) fabriqué à partir de feuilles de palmier ilala, qui se place sur le col comme un capuchon.

Les sources de dictionnaires consultées s'accordent toutes à dire que isichumo représente un récipient pour transporter de la bière, et qu'il est fabriqué à partir de feuilles de palmier ilala (ZED 1964: 116; ISZ 2006: 151 et ISN 1992: 60). ZED (1964: 116) le décrit comme étant en forme de bouteille, tandis que ISZ (2006: 151) et ISN (1992: 60) décrivent l'isichumo comme ayant une longue bouche étroite ("esinomlomo omude omncane"). La forme est exprimée plus précisément par Krige (1965: 395), à savoir globulaire. Grossert (1985: 19-20) ajoute les détails spécifiques que la partie sphérique de l'isichumo est de 25 à 40 cm de diamètre tandis que le col cylindrique est d'environ 7 cm de diamètre et 5 cm de hauteur. ZED (1964: 116) ainsi que ISZ (2006: 151) ajoutent que le matériau dont est fait ce récipient, pourrait aussi être de la calebasse.

Une partie du tout ou un méronyme est observé dans cet ustensile, à savoir un couvercle isimbozo pour couvrir l'ouverture du récipient (Krige 1965: 395) et s'adapter sur le col comme un capuchon Grossert (1985: 21). Le couvercle est également fait de feuilles de palmier ilala.

## isilulu (plural: izilulu)

Fonction

- conteneur pour le stockage du grain

Matériau -

herbe (imbubu) tressée

Taille grande, 1 à 1,5 mètres de diamètre

Forme

- en forme de poire, base large avec petite ouverture Les trois dictionnaires consultés (ZED 1964 : 467 ; ISN 1992 : 398 et ISZ 2006 : 670) s'accordent à dire que l'isilulu est un récipient pour le stockage des céréales. ZED (1964 : 467) et ISN (1992 : 398) ajoutent qu'il est fabriqué en herbe tressée et est de grande taille, tandis que ZED (1964 : 467) donne également des informations sur la forme du récipient, à savoir "dont l'ouverture est petite". Nyembezi et Nxumalo (1966 : 22) s'accordent à dire qu'isilulu est un grand récipient pour le stockage de la récolte, fait d'herbe. Krige (1965 : 395) fournit plus de détails concernant la taille, à savoir très grande, avec un diamètre pouvant atteindre 3 à 4 pieds. La description la plus détaillée est donnée par Grossert (1985 : 21), qui dépeint l'isilulu comme le plus grand des paniers zoulous avec un diamètre de 1 à 1,5 mètres. Elle le décrit comme « en forme de poire plutôt que sphérique, avec une large base … tissée avec des bouquets d'herbe imbubu douce ».

## 4.4 Synsets proposés

Les synsets proposés à inclure dans le wordNet isiZulu, basés sur les informations relatives à divers ustensiles ménagers sélectionnés, extraites de différentes sources et analysées en détail ci-dessus, sont résumés dans le Tableau 3.

p20-01.png

p21-01.png

p22-01.png

Tableau 3 : Entrées de wordnet isiZulu proposées pour un échantillon représentatif d'ustensiles domestiques traditionnels

Lorsqu’elle est ajoutée à WordnetLoom, la classification hiérarchique des ustensiles de cuisine tels que les casseroles et les louches traditionnelles (de cuisson) est présentée visuellement dans les graphiques de wordnet, comme le montre la figure 4. Les attributs du synset particulier sont affichés dans les sous-panneaux à droite du graphe.

p23-01.png

Figure 4: Ustensiles de cuisine représentés dans WordnetLoom

Les flèches de la figure 4 indiquent les relations sémantiques pertinentes, à savoir que ibhodwe (pot) est dans une relation hypernyme avec ikhanzi, isiyoco et isoco qui sont tous des types de pots de cuisson. Imvogoqo et isikhetho sont des types de louches et sont donc des hyponymes de isiphakuluzi (ladle). Dans ces derniers exemples, une relation partie-tout ou méronymie existe à l'égard de isibambo (poignée). Un synonyme d'imvogoqo est indiqué comme imvongoqo dans le sous-panneau des attributs.

p23-02.png

Figure 5 : Conteneurs représentés dans WordnetLoom

Les relations sémantiques dans les synsets de la figure 5 indiquent par exemple que ibhasikidi (panier) est en relation hypernyme avec isichumo et isilulu. Dans le cas de isichumo, une relation de partie-tout ou de méronymie existe avec isibozo (couvercle pour récipient de bière). En ce qui concerne les récipients relevant de isitsha (récipient), il est clair que igula, iphaphasi et isigubhu sont des types de récipients en calebasse et sont donc des hyponymes de ezeselwa (calebasse). Il est à noter que le terme lexicalisé d'un récipient en calebasse est déterminé par la fonction du récipient, c'est-à-dire que igula est un récipient pour le lait aigre, iphaphasi est un récipient pour l'eau, la bière ou l'amahewu (boisson à base de bouillie de maïs fermentée) et isigubhu est un récipient pour la nourriture.

## 5. Conclusion et travaux futurs

Notre contribution principale est double et se rattache aux travaux futurs envisagés:

Tout d'abord, nous décrivons une nouvelle ressource lexicale pour l'isiZulu qui améliore et complète les connaissances lexicales issues des dictionnaires conventionnels et d'autres sources interdisciplinaires, permettant ainsi de remédier au problème des connaissances indigènes manquantes ou dispersées qui pourraient être perdues pour la postérité. La nature de la ressource lexicale choisie, c'est-à-dire le wordnet, se prête en outre parfaitement à relier l'IK aux sens utilisés plus fréquemment dans la société moderne, faisant ainsi entrer le traditionnel dans l'ère numérique. En se concentrant sur le comblement des lacunes lexicales entre la langue africaine isiZulu et le modèle anglais trouvé dans le PWN avec des synsets culturellement pertinents, l'AfWN, à son tour, devient une ressource encore plus utile pour le traitement du langage naturel. La numérisation des anciens manuscrits contenant des IK gagne en ampleur et en incluant les sens traditionnels dans une ressource moderne, ces textes peuvent être automatiquement débloqués via la recherche d'information, la traduction automatique et la catégorisation de documents. En ce qui concerne les travaux futurs, nous envisageons d'étendre l'AfWN à une base de données multimodale comprenant des images et des clips sonores avec synsets. Declerck et al. (2020) décrivent une méthode permettant d'ajouter des données de parole à l'Open English Wordnet afin que des informations de prononciation puissent être ajoutées à différents sens dans chaque synset. En procédant ainsi, ils montrent des améliorations dans la désambiguïsation entre les différentes significations des mots. Cette même méthode pourrait, par exemple, être utilisée pour ajouter des informations tonales à l'AfWN ou, comme niveau supplémentaire, pour préserver et documenter les IK parlés tels que des histoires ou des chansons avec les entrées lexicales associées.

Deuxièmement, nous posons les bases d’une discussion plus approfondie et du développement d’un schéma commun pour le stockage des données lexicales non seulement pour les langues bantoues d’Afrique du Sud, mais pour la famille des langues bantoues dans son ensemble. Schofield (1943), par exemple, donne une description détaillée des types de poterie (avec la terminologie pertinente) des groupes de langues Nguni et Sotho ainsi que du Tshivenḓa, qui pourrait servir de point de départ. De plus, les guides de style et les protocoles créés pour le développement de l'AfWN selon les meilleures pratiques internationales peuvent servir d'exemple pour d'autres langues africaines.

## Notes de fin

1. Voir https://www.sadilar.org

2. Disponible également à http://wordnetweb.princeton.edu/perl/webwn

3. Voir une description de la liste des concepts de base à l'adresse suivante : http://globalwordnet.org/gwa-base-concepts/

4. Voir https://kamusi.org

5. Résultats de recherche originaux disponibles à l'adresse : http://wordnetweb.princeton.edu/perl/webwn?s=search

## Remerciements

Le projet African Wordnet (AfWN) a été rendu possible grâce au soutien du Centre sud-africain pour les ressources linguistiques numériques (SADiLaR). SADiLaR (https://www.sadilar.org) est une infrastructure de recherche établie par le Département de la Science et de l'Innovation du gouvernement sud-africain dans le cadre de la Feuille de route des infrastructures de recherche sud-africaines (SARIR).

Les contributions de Mmes Lindelwa Mahonga et Celimpilo Dladla, membres de l’équipe de développement de l’AfWN en isiZulu, sont reconnues avec gratitude, tandis que la première auteure remercie l’Université d’Afrique du Sud de lui avoir accordé un congé à des fins de recherche.

## Notes

* Une introduction à ce thème a été lue lors de la 24e Conférence internationale de l’Association africaine de lexicographie qui s’est tenue à Windhoek, en Namibie, du 26 au 29 juin 2019. Une première tentative d'inclusion des récipients à bière en poterie dans l'AfWN a été présentée dans Bosch et Griesel (2019).

## Références

## A. Dictionnaires

ISN = Nyembezi, S. 1992.

Isichazimazwi Sanamuhla Nangomuso.

Pietermaritzburg: Reach Out.

ISZ = Mbatha, M.O. (Ed.). 2006. Isichazamazwi SesiZulu. Pietermaritzburg : New Dawn.

ZED = Doke, C.M. et B.W. Vilakazi. 1964. Zulu–English Dictionary. Deuxième édition. Johannesburg : Witwatersrand University Press.

## B. Bases de données en ligne

CBPV = Africa Museum. 2007. Comparative Bantu Pottery Vocabulary. Disponible : https://www.africamuseum.be/en/research/discover/human_sciences/culture_society/cb-pottery/browse_zone

PWN = Université de Princeton. 2020. WordNet — A Lexical Database for English. Disponible : https://wordnet.princeton.edu/

## C. Autres ouvrages

Abubakar, A.I., A. Roko, A.B. Muhammad and I. Saidu. 2019. Hausa WordNet: An Electronic Lexical Resource. Saudi Journal of Engineering and Technology 4(8): 279-285.

Anderson, W., L. Pretorius and A. Kotzé. 2010. Base Concepts in the African Languages Compared to Upper Ontologies and the WordNet Top Ontology. Calzolari, N. et al. (Eds.). 2010. Pro-

Proceedings of the Seventh International Conference on Language Resources and Evaluation (LREC'10), 17–23 May 2010, Valletta, Malta: 3757-3764. Paris : European Language Resources Association (ELRA).

Batibo, H.M. 2016. The Origin and Evolution of Setswana Culture: A Linguistic Account. Botswana Notes and Records 48: 134-149.

Bentivogli, L. and E. Pianta. 2000. Looking for Lexical Gaps. Heid, U. et al. (Eds.). 2000. Proceedings of the Ninth EURALEX International Congress, EURALEX 2000, Stuttgart, Germany, 8-12 August 2000: 8-12. Stuttgart: Institut für Maschinelle Sprachverarbeitung, University of Stuttgart.

Bond, F., H. Isahara, K. Kanzaki and K. Uchimoto. 2008. Boot-strapping a WordNet Using Multiple Existing WordNets. Calzolari, N. et al. (Eds.). 2008. Proceedings of the Sixth International Conference on Language Resources and Evaluation (LREC'08), 28–30 May 2008, Marrakech, Morocco: 1619-1624. Paris: European Language Resources Association (ELRA).

Bond, F. and K. Paik. 2012. A Survey of Wordnets and their Licenses. Fellbaum, C. and P.T.J.M. Vossen (Eds.). 2012. Proceedings of the Sixth Global WordNet Conference 2012 (GWC2012), 9–13 January 2012, Matsue, Japan: 64-71. Brno: Tribun EU.

Bosch, S.E. and M. Griesel. 2017. Strategies for Building Wordnets for Under-resourced Languages: The Case of African Languages. Literator 38(1): 1351-1376. Available: https://doi.org/10.4102/lit.v38i1.1351

Bosch, S.E. and M. Griesel. 2019. Towards the Digital Documentation and Preservation of Indigenous Knowledge in the African Wordnet. Horak, A., K. Osolsobe, A. Rambousek and P. Rychly (Eds.). 2019. Slavonic Natural Language Processing in the 21st Century: 17-27. Brno, Czech Republic: Tribun EU.

Calzolari, N. 2018. Introduction to LREC 2018. Calzolari, N. et al. (Eds.). 2018. Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), 7–12 May 2018, Miyazaki, Japan: 1-6. Paris: European Language Resources Association (ELRA). Available: https://www.aclweb.org/anthology/L18-1088.pdf

Cosijn, E., A. Pirkola, T.J.D. Bothma and K. Järvelin. 2002. Information Access in Indigenous Languages: A Case Study in Zulu. South African Journal of Libraries and Information Science 68(2): 94-103.

Declerck, T., L. Bajcetic and M. Siegel. 2020. Adding Pronunciation Information to Wordnets. Declerck, T. et al. (Eds.). 2020. Proceedings of the Workshop on Multimodal Wordnets (MMWN-2020), 11–16 May 2020, Marseille, France: 39-44. Paris: European Language Resources Association (ELRA).

Eckart, T., S. Bosch, U. Quasthoff, E. Körner, D. Goldhahn and S. Kaleschke. 2020. Usability and Accessibility of Bantu Language Dictionaries in the Digital Age: Mobile Access in an Open Environment. Mabuya, R. et al. (Eds.). 2020. Proceedings of the First Workshop on Resources for African Indigenous Languages 2020 (RAIL2020), 16 May 2020, Marseilles, France: 9-14. Marseilles, France: European Language Resources Association (ELRA). Available: https://www.aclweb.org/anthology/2020.rail-1.8/

Fellbaum, C. (Ed.). 1998. Wordnet: An Electronic Lexical Database. Cambridge, MA : MIT Press.

Fellbaum, C. 2014. Large-scale Lexicography in the Digital Age. International Journal of Lexicography 27(4): 378-395.

Fowler, K.D. 2015. Zulu Pottery Technology and Group Identity in the Phongolo Basin, South Africa. Southern African Humanities 27:81-111.

Gouws, R., U. Heid, W. Schweickard et H. Wiegand (Eds.). 2014. Dictionaries. An International Encyclopedia of Lexicography. Supplementary Volume: Recent Developments with Focus on Electronic and Computational Lexicography. Berlin, Boston : De Gruyter Mouton. Disponible : https://doi.org/10.1515/9783110238136

Griesel, M. and S.E. Bosch. 2020. Navigating Challenges of Multilingual Resource Development for Under-Resourced Languages: The Case of the African Wordnet Project. Mabuya, R. et al. (Eds.). 2020. Proceedings of the First Workshop on Resources for African Indigenous Languages 2020 (RAIL2020), 16 May 2020, Marseilles, France: 45-50. Marseilles, France: European Language Resources Association (ELRA). Available:

https://www.aclweb.org/anthology/2020.rail-1.8/

Griesel, M., S. Bosch and M.L. Mojapelo. 2019. Thinking Globally, Acting Locally — Progress in the African Wordnet Project. Fellbaum, C. et al. (Eds.). 2019. Proceedings of the Tenth Global WordNet Conference 2019 (GWC2019), 23–27 July 2019, Wroclaw University of Science and Technology, Wroclaw, Poland: 191-196. Wroclaw: Oficyna Wydawnicza Politechniki Wroclawskiej.

Grossert, J.W. 1985. Zulu Crafts. Pietermaritzburg: Shuter & Shooter.

Kotzé, G. 2008. Ontwikkeling van 'n Afrikaanse woordnet: Metodologie en integrasie [Development of an Afrikaans wordnet: Methodology and Integration]. Literator 29(1): 163-184. Available: http://dx.doi.org/10.4102/lit.v29i1.105

Krige, E.J. 1965. The Social System of the Zulus. Pietermaritzburg: Shuter & Shooter. McCrae, J.P., E. Rudnicka and F. Bond. 2020. English WordNet: A New Open-source Wordnet for English. K Lexical News 28: 37-44. Available: https://kln.lexicala.com/kln28/mccrae-rudnicka-bond-english-wordnet/

Moors, C., I. Wilken, K. Calteaux and T. Gumede. 2018. Human Language Technology Audit 2018: Analysing the Development Trends in Resource Availability in all South African Languages. Proceedings of the Annual Conference of the South African Institute of Computer Scientists and Information Technologists SAICSIT '18: Technology for Change, 26–28 September 2018, Port Elizabeth, South Africa: 296-304. New York: The Association for Computing Machinery (ACM). Available: https://dl.acm.org/doi/10.1145/3278681.3278716

Miller, G.A. 1995. WordNet: A Lexical Database for English. Communications of the ACM 38(11): 39-41.

Naskręt, T., A. Dziob, M. Piasecki, C. Saedi and A. Branco. 2018. WordnetLoom — A Multilingual Wordnet Editing System Focused on Graph-based Presentation. Bond, F. et al. (Eds.). 2018. Proceedings of Ninth Global WordNet Conference 2018 (GWC2018), 8-12 January 2018, Nanyang Technological University (NTU), Singapore: 191-200. Singapore: Nanyang Technological University (NTU). Available:

http://compling.hss.ntu.edu.sg/events/2018-gwc/pdfs/gwc-2018-proceedings.pdf

Neale, S. 2018. A Survey on Automatically-Constructed WordNets and their Evaluation: Lexical and Word Embedding-based Approaches. Calzolari, N. et al. (Eds.). 2018. Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), 7–12 May 2018, Miyazaki, Japan: 1705-1710. Paris: European Language Resources Association (ELRA). Available: https://www.aclweb.org/anthology/L18-1270.pdf

Niles, I., and A. Pease. 2001. Toward a Standard Upper Ontology. Guarino, N. et al. (Eds.). 2001. Proceedings of the 2nd International Conference on Formal Ontology in Information Systems (FOIS-2001), 17–19 October 2001, Ogunquit, Maine, USA: 2-9. New York: Association for Computing Machinery.

Nyembezi, S. and O.E.H. Nxumalo. 1989. Inqolobane Yesizwe (The Storehouse of the Nation). Pietermaritzburg: Shuter & Shooter.

Ordan, N. and S. Wintner. 2007. Hebrew Wordnet: A Test Case of Aligning Lexical Databases across Languages. International Journal of Translation 19(1): 39-58.

Ossai, N.G. 2010. African Indigenous Knowledge Systems (AIKS). Simbiosis 7(2): 1-13.

Schofield, J.F. 1943. A Preliminary Study of the Pottery of the Bantu Tribes of the Union of South Africa. South African Journal of Science 39: 256-281.

Snider, K. and J. Roberts. 2006. SIL Comparative African Wordlist (SILCAWL). Available: https://www.eva.mpg.de/lingua/tools-at-lingboard/pdf/Snider_silewp2006-005.pdf

SUMO. 2002. Suggested Upper Merged Ontology. Disponible :

http://www.ontologyportal.org

Souza, R.R., A. Dorn, B. Piringer and E. Wandl-Vogt. 2020. Identification of Indigenous Knowledge Concepts through Semantic Networks, Spelling Tools and Word Embeddings. Calzolari, N. et al. (Eds.). 2020. Proceedings of the 12th Conference on Language Resources and Evaluation (LREC 2020), 11–16 May 2020, Marseille, France: 943-947. Paris: European Language Resources Association (ELRA).

Tufis, D., D. Cristea and S. Stamou. 2004. BalkaNet: Aims, Methods, Results and Perspectives. A General Overview. Romanian Journal of Information Science and Technology 7(1–2): 9-43.

Vetulani, Z., M. Kubis and T. Obrębski. 2010. PolNet — Polish WordNet: Data and Tools. Calzolari, N. et al. (Eds.). 2010. Proceedings of the Seventh International Conference on Language Resources and Evaluation (LREC'10), 17–23 May 2010, Valletta, Malta: 3793-3797. Paris: European Language Resources Association (ELRA).

Vincze, V. and A. Almási. 2014. Non-lexicalized Concepts in Wordnets: A Case Study of English and Hungarian. Orav, H., C. Fellbaum and P. Vossen (Eds.). 2014. Proceedings of the 7th Global WordNet Conference 2014 (GWC2014), Demonstration Session, Tartu, Estonia, 25–29 January 2014: 118-126. Tartu: Global WordnNet Association.

Vossen, P., F. Bond and J. McCrae. 2016. Toward a Truly Multilingual GlobalWordnet Grid. Mititelu, V., C. Forǎscu, C. Fellbaum and P. Vossen (Eds.). 2016. Proceedings of the Eighth Global WordNet Conference 2016 (GWC2016), Bucharest, Romania, 27–30 January 2016: 419-426. Bucharest: University of Iasi.
