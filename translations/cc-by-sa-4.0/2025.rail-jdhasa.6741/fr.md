> Machine translation (fr) of "Using the isiZulu GF Resource Grammar for morphological annotation" by Laurette Marais, Laurette Pretorius, https://upjournals.up.ac.za/index.php/dhasa/article/view/6741, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Utilisation de la grammaire de ressources GF isiZulu pour l'annotation morphologique

Laurette Marais, Laurette Pretorius

**Affiliations**  
Laurette Marais  
Natural Language Processing  
CSIR  
Pretoria, South Africa  
Laurette Pretorius  
Dept of Mathematical Sciences  
Stellenbosch University  
Stellenbosch, South Africa  
  


## Résumé

La grammaire isiZulu GF Resource Grammar (ZRG) permet l'analyse syntaxique en utilisant le système d'exécution GF. Pour effectuer cette tâche, le ZRG encode implicitement des informations morphosyntaxiques riches sur isiZulu. Dans cet article, nous montrons comment une telle information peut être rendue explicite en adaptant la manière dont la grammaire linéarise les arbres de syntaxe abstraite GF. Le résultat est un texte annoté, qui peut être utilisé de différentes manières pour soutenir le traitement automatique des langues d'une langue peu dotée et morphologiquement complexe comme l'isiZulu.

## 1 Introduction

De grandes quantités de données de haute qualité sont essentielles pour construire des technologies linguistiques (TL) utiles. Ce manque de données est souvent l'un des facteurs les plus limitants dans le développement de telles technologies pour des langues comme l'isiZulu, l'une des langues bantoues officielles d'Afrique du Sud.

La forme la plus basique de données peut être considérée comme des textes linguistiques sous forme numérique, traitables par machine, issus de n'importe quelle source ou genre et souvent collectés en numérisant des textes écrits existants. À une époque où les LLM sont souvent perçus comme le but ultime de la LT, le développement de modèles LLM pour les langues bantoues reste un défi ouvert en raison du manque de données suffisantes. De plus, la situation est exacerbée par la complexité morphosyntaxique des langues, ce qui augmente les exigences de taille pour les ensembles de données (Hussen et al., 2025). Une façon d'extraire le maximum des ensembles de données disponibles est via l'annotation.

En termes généraux, l'annotation linguistique implique l'association de notations descriptives ou analytiques avec des données linguistiques (Ide et Pustejovsky, 2017, p.2). En plus de fournir des données plus riches sur lesquelles entraîner les TL, les données linguistiquement annotées fournissent également une ressource pour la linguistique des corpus, un domaine d’étude croissant au sein des langues bantoues (Prinsloo et de Schryver, 2001; Taljard et de Schryver, 2016).

Il existe de nombreux types d'annotation linguistique. Des exemples bien connus sont l'étiquetage morphosyntaxique (par ex. la lemmatisation, l'étiquetage morpho-syntaxique et l'étiquetage morphologique), les analyses syntaxiques, une gamme d'analyses sémantiques (par ex. les rôles sémantiques, les entités nommées, le sentiment et l'opinion), les analyses temporelles, événementielles et spatiales, ainsi que les analyses au niveau du discours, y compris la structure du discours, la coréférence, etc.

Les deux composants essentiels d'un projet d'annotation linguistique sont, premièrement, le schéma d'annotation qui définit les étiquettes ou les balises, et deuxièmement, un outil d'annotation qui permet une annotation précise et rapide (Ide et Pustejovsky, 2017, p.3).

Dans cet article, nous montrons comment l'annotation morphologique de l'isiZulu, fondée sur le jeu d'étiquettes ZulMorph, est réalisée de manière précise et efficace en adaptant la grammaire de ressources GF existante pour l'isiZulu (ZRG) (Marais et Pretorius, 2023) comme outil.

Pour l'annotation morphologique, deux approches pourraient être envisagées, à savoir l'annotation de forme de surface (morphe) et l'annotation canonique (morphème). Cette distinction a été notée notamment en ce qui concerne la segmentation morphologique de l'isiZulu et des autres langues du groupe des langues Nguni (von der Wense et al., 2016; Moeng et al., 2021).

Nous commençons par une discussion sur l'isiZulu dans la Section 2, suivie d'un bref aperçu de Grammatical Framework (GF) en tant qu'outil d'annotation dans la Section 3. Dans la section 4, nous mettons en évidence les aspects les plus pertinents de la grammaire de ressources GF isiZulu (ZRG), avant de discuter de notre adaptation de celui-ci pour l'annotation morphologique dans la section 5. Enfin, dans la section 6, nous comparons le ZRG adapté avec deux outils de pointe pour l'annotation morphologique isiZulu.

## 2 Caractéristiques morphosyntaxiques de l'isiZulu

La morphosyntaxe de l'isiZulu repose essentiellement sur deux principes, à savoir la classification nominale (le système des classes nominales) et l'accord (le système des accords). IsiZulu a une morphologie agglutinative complexe (Poulos et Msimang, 1998, p.6). De plus, isiZulu présente un degré élevé d'alternance morphophonologique (Poulos et Msimang, 1998, pp.515-534). La langue possède une orthographe conjonctive.

Système de classes de noms. Le nom en isiZulu se compose de deux parties principales, à savoir un préfixe nominal (pré-préfixe et préfixe de base) et un radical nominal. De plus, chaque nom appartient à une soi-disant classe nominale en raison de la forme de son préfixe, également appelée son genre de classe. Cette notion de genre de classe est significative car elle génère un accord grammatical au moyen de ces préfixes de classe. Les classes nominales sont numérotées. L'isiZulu possède 18 classes nominales. De manière générale, les noms apparaissent en paires singulier/pluriel. Des paires couramment trouvées sont 1/2; 1a/2a; 3/4; 5/6; 7/8; 9/10; 11/10; 14/6. Les noms des classes 15, 16, 17 et 18 n'ont généralement pas de forme plurielle. Les classes nominales 16, 17 et 18 sont des classes dites locatives (Poulos et Msimang, 1998, chapitre 1).

Système d'accords. Un accord est un élément structurel (marqueur d'accord/morphème) qui marque formellement la relation entre un nom et d'autres mots dans une phrase. Cet accord selon le genre de classe (voir ci-dessus) doit être observé dans toutes les parties de l'énoncé qui sont liées au nom. Par conséquent, nous disons que des catégories de mots telles que les verbes, les pronoms, les adjectifs, les relatifs, les possessifs, etc. sont mises en accord concordial (c'est-à-dire grammatical) au moyen de ces accords (Kosch, 2006, p.90).

Le verbe. C'est la catégorie de mots la plus complexe sur le plan morphologique, composée de plusieurs morphèmes, à savoir une racine, le morphème qui porte la signification de base du verbe, et des affixes (préfixes et suffixes), des morphèmes ajoutés à la racine pour donner au verbe sa valeur fonctionnelle requise, exprimant une variété de modes, de formes, de temps, d'aspects et de polarité. Les préfixes qui peuvent apparaître sont, dans l'ordre, un morphème négatif, un accord sujet, un morphème négatif, un morphème temporel, un morphème aspectuel, un accord objet et un morphème réfléchi. Les suffixes possibles incluent les extensions verbales, un terminatif verbal, un suffixe relatif et un suffixe impératif. Le remplissage de ces différentes cases pour les affixes dépend de la valeur fonctionnelle requise du verbe, avec la racine comme seul morphème obligatoire.

Le besoin d'une analyse morphologique computationnelle comme première étape dans le TAL pour l'isiZulu est illustré au moyen de la phrase izalukazi azizukuziphekela imifino (les femmes ne cuisineront pas de légumes pour elles-mêmes) dans la Figure 1, analysée au moyen de ZulMorph (Pretorius et Bosch), un analyseur morphologique de pointe à états finis pour l'isiZulu (Pretorius et Bosch, 2010).

Le verbe azizukuziphekela se compose de sept morphèmes qui doivent être identifiés et annotés afin de comprendre pleinement sa signification. Il est également lié au sujet de la phrase (le nom de classe 8) au moyen de l'accord sujet (de classe 8), zi. De notre exemple il est clair qu'une fois que la phrase a été annotée morphologiquement comme dans (1), toute son information morphosyntaxique essentielle est connue. En particulier, il englobe d'autres types d'annotation tels que les étiquettes de partie du discours (par exemple NOUN et VERB resp.) et la lemmatisation (sous forme de radicaux) (alukazi, pheka et fino).

## 3 Utilisation de GF pour l'annotation

Une grammaire de ressources est une grammaire computationnelle qui modélise la morphologie et la syntaxe d'un langage via un ensemble de règles. Elle est spécifiquement conçue pour être précise et complète dans sa couverture de la structure linguistique d'une langue, et est utilisée pour l'analyse syntaxique et la génération.

Grammatical Framework (GF) (Ranta, 2011) est un formalisme grammatical pour les grammaires multilingues. Il fournit un langage de programmation fonctionnel pour définir des mappages réversibles d'interlinguas à des langages concrets. GF a été utilisé pour construire des grammaires ressources complètes pour plus de 40 langues. Il est considéré comme l'état de l'art en ingénierie de grammaires multilingues.

GF distingue entre la syntaxe abstraite (indépendante de la langue) et la syntaxe concrète (spécifique à la langue). Une syntaxe abstraite est définie par un ensemble de catégories et un ensemble de fonctions au moyen desquels des arbres de syntaxe abstraite sont construits. Une syntaxe concrète, d'autre part, linéarise ces concepts et relations dans un langage particulier en fonction des exigences linguistiques du langage spécifique et donne lieu à des arbres d'analyse. Pour chaque catégorie abstraite (cat) et fonction (fun), il existe une définition de type de linéarisation (lincat) et une règle de linéarisation (lin) correspondantes, respectivement, dans la syntaxe concrète. Une grammaire GF multilingue se compose d'une seule syntaxe abstraite et d'une syntaxe concrète pour chaque langue prise en charge.

p03-01.png

Figure 1 : Illustration de la complexité morphologique d'une phrase isiZulu

En tant que langage de programmation, GF possède, outre son compilateur, également un système d'exécution pour effectuer l'analyse syntaxique et la linéarisation. La traduction peut être réalisée en analysant une phrase en utilisant la syntaxe concrète d'une langue, puis en linéarisant l'arbre syntaxique abstrait résultant en utilisant la syntaxe concrète d'une langue différente. L'annotation à l'aide du système d'exécution GF peut être réalisée en analysant des phrases à l'aide d'une RG et en linéarisant les arbres de syntaxe abstraite résultants à l'aide d'une version adaptée de la RG qui insère l'annotation. Le ZRG a été utilisé de cette manière pour la segmentation morphologique de surface (Mkhwanazi et Marais, 2024).

Puisqu'un RG est conçu pour modéliser une structure linguistique profonde, il encode l'information morphosyntaxique complète d'une phrase. La structure profonde est encodée explicitement dans l'arbre de syntaxe abstraite, tandis que la structure de surface est implicitement encodée dans la syntaxe concrète et utilisée pour réaliser la forme de surface correcte de l'arbre. Adapter un RG pour l'annotation morphologique implique d'adapter les chaînes de la grammaire pour rendre la structure linguistique explicite dans la linéarisation.

Un avantage que cette approche a sur l'analyse morphologique classique à états finis est la capacité à effectuer une désambiguïsation morphologique interne à la phrase. Dans l'analyse morphologique classique à états finis, la désambiguïsation entre plusieurs analyses possibles est considérée comme une étape suivante dans le pipeline de TAL. La raison en est que l'analyse morphologique (à états finis) est effectuée sur des mots linguistiques et peut donc produire plusieurs analyses plausibles qui ne peuvent être désambiguïsées que dans le contexte dans lequel le mot apparaît. Lors de l'utilisation de la RG pour annoter une phrase, l'arbre de syntaxe abstraite fournit un contexte syntaxique. Bien entendu, lors de l'analyse syntaxique d'une phrase, la désambiguïsation syntaxique reste nécessaire, car une phrase peut avoir plusieurs analyses syntaxiques possibles. L'analyseur syntaxique GF peut être utilisé de manière probabiliste pour aider à la désambiguïsation à ce niveau.

Une fois l'annotation morphosyntaxique effectuée, des formes superficielles d'annotation telles que l'étiquetage morpho-syntaxique et la lemmatisation peuvent en être dérivées facilement et avec précision en écartant certains aspects de l'annotation détaillée.

## 4 La grammaire de ressource isiZulu

Le ZRG est une implémentation de la morphosyntaxe de l'isiZulu utilisant GF (Marais et Pretorius, 2023). Outre les cats, funs, lincats et lins, deux constructions fondamentales de GF que nous abordons brièvement au moyen de l'exemple de la Figure 4 sont les types paramètre (param) et table (table).

En linguistique, les paramètres sont des caractéristiques à valeurs multiples qui représentent les propriétés grammaticales fondamentales d'une langue. Dans GF, de tels paramètres font partie de la syntaxe concrète puisqu'ils sont spécifiques à une langue. En effet, "la conception du système de paramètres... est l'une des principales tâches dans l'écriture de grammaires GF" (Ranta et al., 2020, p.8). Le système de paramètres de la ZRG se compose de 25 définitions de type de paramètre.

Les tables opèrent sur des types de paramètres et sont utilisées, entre autres, pour héberger la variation morphologique et l'inflexion. Par exemple, dans le ZRG, le paramètre RInit, qui différencie entre différentes lettres initiales possibles (une voyelle ou n'importe quelle consonne) d'une racine, est défini en listant ses valeurs possibles séparées par '|' :

param RInit = RA | RE | RI | RO | RU | RC ; La figure 4 montre un tableau opérant sur RInit en assignant à chaque valeur de RInit, la variante requise (de type Str) du préfixe instrumental nga-, garantissant ainsi l'alternance morphophonologique correcte entre le préfixe et la racine à laquelle il est préfixé.

Lors du développement d'une RG GF, il est possible soit d'inclure toutes les formes complètes des mots en tant que chaînes dans la grammaire, et de combiner ces mots en syntagmes et phrases au moment de l'exécution, soit d'inclure des sous-mots significatifs et utiles, c'est-à-dire des morphes, en tant que chaînes qui sont liées ensemble au moment de l'exécution en mots, lesquels sont à leur tour combinés en syntagmes et phrases. En raison de la réduction significative de la taille de la grammaire compilée, cette dernière approche est devenue une pratique standard dans le développement de GF RG pour les langues morphologiquement complexes.

## 5 Adaptation du ZRG

Dans cette section, nous discutons de l'approche d'annotation choisie pour le travail décrit dans ce document, puis nous examinons d'un point de vue pratique comment la mise en œuvre d'une adaptation morphologique du ZRG (MZRG) serait faite, et enfin nous discutons de l'adaptation elle-même en termes de principes et de décisions de conception impliqués.

## 5.1 Approche d'annotation morphologique

Dans l'annotation de forme de surface, la tâche est d'identifier où les limites des morphèmes se produisent et d'insérer l'étiquette morphologique correcte à ces limites. Pour les langues présentant un degré élevé d'alternance morphophonologique, ce n'est pas une tâche triviale. En fait, dans le cas de la fusion des morphèmes dans isiZulu, la question de savoir où marquer la frontière n'a souvent pas de réponse claire et correcte d'un point de vue linguistique ou computationnel. Cependant, une stratégie cohérente et systématique est essentielle. Dans l'annotation canonique, la tâche consiste à identifier les morphèmes qui ont donné lieu à une forme de surface spécifique et à reproduire les morphèmes sous leur forme canonique, accompagnés des marqueurs appropriés.

Comme cela a été noté pour le cas de la segmentation morphologique de l'isiZulu (Mkhwanazi et Marais, 2024), l'annotation morphologique de forme de surface et l'annotation morphologique canonique servent généralement des cas d'usage différents. En particulier, les étiquettes de partie du discours peuvent être dérivées de manière triviale de l'annotation de forme de surface, tandis que la lemmatisation peut être dérivée de l'annotation canonique.

Dans cet article, nous nous concentrons sur l'annotation des formes de surface. Considérons l'arbre syntaxique de la Figure 2 qui linéarise la phrase en isiZulu umfazi uyapheka ('la femme cuisine') en utilisant le ZRG standard. Notez que l'arbre montre comment la grammaire utilise les chaînes de sous-mots. Ces chaînes, représentant des morphes, se lient ensemble de manière spécifiée au moment de l'exécution pour produire les formes de surface correctes.

Notre objectif en adaptant le ZRG pour l'annotation morphologique des formes de surface est de générer un arbre syntaxique comme celui montré dans la Figure 3.

p04-01.png

Figure 2 : Arbre syntaxique d'une phrase isiZulu.

p04-02.png

Figure 3 : Arbre syntaxique d'une phrase isiZulu annotée.

## 5.2 Mise en œuvre du MZRG

Puisque toutes les chaînes contenues dans le ZRG sont définies dans le module de ressource ResZul, d'un point de vue pratique, l'adaptation de la grammaire implique de faire des changements à un seul module. En nous basant sur le jeu d'étiquettes ZulMorph, ce module a été systématiquement modifié en insérant les étiquettes appropriées dans les éléments de chaîne. La figure 4 montre un tel changement, qui consistait à insérer l'étiquette de morpheme à la fin de chaque élément de chaîne. En effet, les morphes qui constituent les chaînes de la grammaire sont simplement décorés des étiquettes appropriées. La Figure 5 montre à quoi l'adaptation de la même opération aurait ressemblé, si une annotation canonique était envisagée. Ici, la dimensionnalité du tableau est réduite pour éliminer le mécanisme de gestion de l'alternance morphophonologique. Notez que bien que cela représente un changement plus substantiel, il est simple à mettre en œuvre, puisqu'il consiste à simplifier la grammaire de manière systématique et prévisible.

Les autres modifications nécessaires pour l'annotation de surface étaient plus complexes, comme celle illustrée par la comparaison dans la Figure 6. Dans le ZRG original, l'opération prefix_nasal effectue une correspondance de motifs sur la chaîne racine dans une déclaration de cas et génère la sous-chaîne requise, à savoir une racine préfixée avec la forme appropriée du son nasal associé aux morphèmes pour les classes 9 et 10. Par exemple, la première branche de l'instruction case modélise le cas des racines qui commencent par « ph », auxquelles le son nasal est préfixé comme « m », tandis que le « h » est supprimé de la racine. Dans le MZRG, la balise [NPre] est insérée, ainsi qu'une balise qui indique la classe associée au préfixe. Cela est généré par une opération auxiliaire appelée noun_prefix_tag, à laquelle la valeur de genre de classe et le nombre sont fournis en arguments. Celles-ci doivent à leur tour être fournies à prefix_nasal. Étant donné que cette information fait toujours partie du contexte syntaxique dans lequel prefix_nasal est appelé, ce changement est facilement intégré dans la grammaire.

Dans un petit nombre de cas, des distinctions plus fines ont dû être mises en œuvre afin de différencier les cas où différents morphèmes aboutissent à la même chaîne de surface. Cela a impliqué l'ajout de branches conditionnelles aux opérations existantes.

## 5.3 Conception d'un jeu d'étiquettes et d'une stratégie d'annotation

Afin de maintenir la cohérence avec les travaux antérieurs, le jeu d'étiquettes et l'analyseur ZulMorph ont servi de point de départ, en tenant compte du fait qu'il produit des annotations morphologiques canoniques, tandis que notre adaptation vise l'annotation morphologique de forme de surface.

La principale différence dans l'annotation morphologique de forme de surface réside dans l'identification des limites de morphèmes. En raison du degré élevé d'alternance morphophonologique, et particulièrement de la fusion de morphèmes, qu'exhibe l'isiZulu, une stratégie pour identifier systématiquement de telles limites était nécessaire.

Comme ils fournissent le contenu sémantique principal, les racines et les radicaux sont prioritaires. Si la racine reste intacte pendant la fusion des morphèmes, le morphème adjacent est considéré comme ayant absorbé le changement. Par exemple, lorsque la classe 9 de l'accord relatif (avec la forme canonique e- est préfixée à la racine verbale eq, tandis que l'annotation ZulMorph est e[RC][9]eq[VRoot]a[VT], l'annotation ZRG est [RC][9]eq[VRoot]a[VT]. Comme dans ce cas, cela conduit parfois à des morphèmes "vides". Les balises sont néanmoins insérées, puisque l'annotation doit encore indiquer quels morphèmes contribuent à la forme de surface finale. Mis à part les cas où il existe des différences entre les jeux d'étiquettes de ZulMorph et du MZRG (discutés plus loin dans cette section), cela garantit que les séquences d'étiquettes de morphèmes sont identiques entre les deux systèmes pour tout mot donné. Le tableau 1 énumère les exemples discutés dans cette section, avec l'annotation ZulMorph à côté de l'annotation MZRG en bleu.

Parfois, la racine/le radical et un morphème adjacent subissent tous deux des changements, comme dans le cas de la palatalisation locative qui se produit dans les noms lors de l'ajout du suffixe locatif. Par exemple, pour le radical nominal -chopho (« pôle (terrestre/magnétique) »), sa forme locative singulière est echosheni. Nous annotons cela comme indiqué dans l'exemple 2 du tableau 1, où -eni est considéré comme le suffixe locatif, bien que sa forme canonique soit -ini. La chaîne de processus phonétiques qui provoque ce genre de changement a été documentée par Poulos et Msimang (1998), montrant que le i initial du suffixe -ini subit un abaissement vocalique pour devenir un e, ce qui déclenche ensuite d'autres processus au sein du radical du nom. Dans les cas de racines se terminant par e, le suffixe est considéré comme étant -ni. Par conséquent, l'annotation pour ezweni (« dans/vers le pays ») serait e[LocPre]zwe[NStem][5-6]ni[LocSuf] (voir exemple 3 dans le tableau 1).

Pour les autres morphèmes, toute partie d'un morphème qui est conservée après un changement de son est considérée comme faisant partie du morphème. Par exemple, le locatif pour le nom de classe 1a kudadewenu ('vers ta sœur') est annoté comme montré dans l'exemple 4 du Tableau 1.

Généralement, si aucun autre principe ne peut être appliqué, les limites des syllabes guident l'identification des limites des morphèmes dans les cas de fusion des morphèmes.

Une différence majeure entre ZulMorph et le MZRG réside dans la manière dont les préfixes nominaux sont traités. ZulMorph distingue systématiquement le pré-préfixe (avec la balise [NPrePre]) et le préfixe de base (avec la balise [BPre]) qui constituent ensemble le préfixe de nom. En raison de la fréquence à laquelle au moins l'un de ces morphèmes devient "vide" en raison de l'alternance morphophonologique, MZRG étiquette le préfixe nominal comme un seul morphème avec l'étiquette [NPre].

p06-01.png

Figure 4 : Extraits de code originaux et adaptés pour générer des variantes du préfixe instrumental.

p06-02.png

Figure 5 : Code adapté pour l'annotation canonique.

Une autre différence significative est l'absence d'annotation pour les extensions de racine de verbe. Il s'agissait d'une décision de conception du ZRG, dans lequel de telles extensions étaient supposées faire partie des racines verbales étendues dans un lexique, plutôt que d'être traitées de manière productive dans la mise en œuvre morphosyntaxique du ZRG. En conséquence, ushisa est annoté par ZulMorph comme u[SC][3]sh[VRoot]is[CausExt]a[VT], tandis que l'annotation MZRG est u[SC][3]shis[VRoot]a[VT] (voir l'exemple 5 du Tableau 1).

## 6 Application du MZRG

Le but de cette section est de montrer le MZRG en action comme un analyseur morphologique, et de le contextualiser comme un outil parmi d'autres analyseurs morphologiques de pointe pour isiZulu. Nous contrastons donc le MZRG avec ZulMorph (en tant qu'autre outil basé sur des règles) et les CTexT Core Technologies (un outil basé sur des données).

Le corpus utilisé comme base est une banque d'arbres de 100 phrases tirées d'un manuel isiZulu (Taljaard et Bosch, 1988). Les phrases ont été choisies pour représenter un ensemble linguistiquement diversifié de phrases, utilisées à l'origine pour démontrer et enseigner une variété de constructions linguistiques en isiZulu. Il représente donc un ensemble de phrases approprié pour comparer l'analyse de ZulMorph avec celle du MZRG. Les 100 phrases comprennent 243 jetons, dont 184 sont uniques, bien qu'ils apparaissent dans des contextes syntaxiques différents (et peuvent donc avoir des analyses différentes).

Un arbre-banc GF peut être obtenu par ingénierie directe ou par analyse syntaxique d'un corpus de phrases à l'aide de la fonctionnalité d'analyse syntaxique probabiliste du runtime GF. Ce corpus de 100 phrases a été obtenu en utilisant une combinaison des deux (Marais et Pretorius, 2023). On savait donc que les phrases tombaient sous la définition du ZRG original.

## 6.1 MZRG comparé à un outil basé sur des règles

Lorsque l'on compare deux outils basés sur des règles, il existe des hypothèses similaires sur la performance des outils, à savoir que les outils basés sur des règles sont conçus pour être corrects et peuvent échouer entièrement sur une entrée non grammaticale ou une entrée qui sort de sa définition. En comparant le MZRG à ZulMorph, l'objectif n'est pas d'évaluer la précision, mais plutôt de discuter des effets des différentes conceptions des deux systèmes sur un ensemble de phrases bien formées.

Bien que notre corpus ait été choisi pour être linguistiquement diversifié, il ne peut pas servir de base adéquate pour tirer des conclusions statistiques sur les différences que ZulMorph et le MZRG produiraient sur un texte typique en isiZulu. Néanmoins, il est encore possible d’obtenir un aperçu en quantifiant les différences au sein de cet ensemble.

Pour notre comparaison, nous utilisons à la fois le ZRG original et le MZRG pour linéariser les 100 phrases. Nous utilisons ensuite ZulMorph pour obtenir des analyses pour chaque jeton dans les linéarisations ZRG, qui sont ensuite désambiguës manuellement. Nous effectuons également une simplification des analyses ZulMorph afin d'écarter les principales différences connues entre les deux ensembles, à savoir la consolidation du pré-préfixe nominal et du préfixe de base, ainsi que les extensions de racine verbale.

Nous avons donc une liste parallèle de 243 jetons analysés à partir d'un corpus de 100 phrases, ce qui donne une longueur moyenne de phrase de 2,4 jetons. Nous déterminons d'abord les analyses uniques dans chaque liste : la liste ZulMorph contient 187 analyses uniques, tandis que la liste MZRG en contient 188. La divergence est due au fait que le mot ukudla est utilisé à la fois comme un nom signifiant 'nourriture' et comme un infinitif signifiant 'manger' dans différents arbres. Sous forme simplifiée, ZulMorph fournit toujours l'analyse déverbative, à savoir uku[NPre][15]dl[VRoot]a[VT], tandis que dans différents contextes syntaxiques, selon la composition de l'arbre de syntaxe abstraite, le MZRG fournit uku[NPre][15]dl[VRoot]a[VT] (dans la phrase signifiant 'Manger est bon') et uku[NPre][15]dla[NStem][15] (dans la phrase signifiant 'La femme cuisine la nourriture.').

p07-patch01.png

Figure 6: Fragments de code originaux et adaptés pour les racines préfixées par le son nasal avec les classes 9 et 10.

p07-01.png

Tableau 1 : Une comparaison des annotations par ZulMorph et MZRG (bleu)

Parmi les 243 jetons de chaque liste, 127 analyses (52,2 %) sont identiques, dont 101 sont uniques. Ces mots représentent ceux qui n'ont subi aucune alternance morphophonologique, et donc non seulement la séquence d'étiquettes, mais aussi les formes de surface sont les mêmes. D'autre part, 208 analyses (85,6 %) partagent des séquences d'étiquettes identiques, dont 159 sont uniques. Dans de tels cas, ZulMorph et le MZRG produisent la même séquence d'étiquettes (à part la simplification mentionnée ci-dessus), bien que la forme de surface du jeton présente une alternance morphophonologique.

Les différences dans les séquences d'étiquettes pour les jetons restants sont le résultat de différentes décisions de conception prises lors du développement des deux systèmes, telles que les différences dans la manière dont l'accord du sujet est étiqueté dans différents contextes, les cas où les noms n'appartiennent qu'à une seule classe et non à une paire de classes (ce qui n'est pas codé dans le ZRG), une distinction dans le ZRG entre les noms locatifs et les autres adverbes, et de légères différences dans la manière dont les informations de classe sont associées à certaines étiquettes, telles que le préfixe copulatif. Toutefois, les deux séries d'analyses sont tout à fait exactes en ce qui concerne ces décisions de conception.

## 6.2 MZRG comparé à un outil axé sur les données

Après avoir montré comment le MZRG se compare à ZulMorph, nous le comparons maintenant à un outil axé sur les données. L'analyseur morphologique piloté par les données de pointe disponible gratuitement pour isiZulu est sans doute l'outil CTexT Core Technologies (CTT) fourni avec le paquet ctextcore Python (Centre for Text Technology). Il produit une analyse pour n'importe quelle entrée, contrairement à ZRG et ZulMorph. En général, les outils basés sur des règles privilégient la précision à la couverture, tandis que les outils basés sur des données privilégient la couverture, ce qui entraîne souvent une précision moindre. C'est particulièrement le cas dans les environnements où les ressources sont rares.

p08-01.png

Tableau 2 : Comparaison préliminaire de la précision

Notre objectif dans cette comparaison (tableau 2) est de donner une indication de la différence de précision de l'analyseur CTT par rapport au MZRG. Nous exécutons donc l'analyseur CTT sur le même ensemble de phrases linguistiquement diverses. Les résultats sont évalués manuellement et les succès et erreurs sont catégorisés : pour chaque analyse d'un token, nous indiquons si elle est correcte, si le radical ou la racine du token est correctement identifié, et si la séquence de morphèmes est au moins plausible. Notez que la dernière catégorie ne considère pas si l'analyse de n'importe quel token donné est plausible pour ce mot, mais seulement si la séquence d'étiquettes est une qui pourrait exister en isiZulu. Les erreurs typiques sont des cas où deux racines ou radicaux sont présents dans l'analyse, où des préfixes verbaux et un radical nominal ou des préfixes nominaux (incorrects) et une racine verbale sont présents, ou bien où des préfixes apparaissent à la fin d'une séquence.

Une préoccupation concernant l'analyseur CTT est son incohérence en ce qui concerne la forme de surface ou l'annotation canonique. Les données sur lesquelles il a été entraîné comprennent des annotations canoniques (Gaustad et McKellar, 2024), mais dans de nombreux cas, le CTT n'a pas réussi à fournir les formes canoniques des morphèmes. Notre analyse dans le Tableau 2 n'a pas pénalisé le CTT pour cela, mais cela pourrait poser problème pour l'utilisation du CTT au sein d'un pipeline NLP plus large.

Les trois mesures ont révélé des sous-ensembles au sein des analyses : l'ensemble des tokens correctement analysés est un sous-ensemble de ceux pour lesquels le radical ou la racine est correctement identifié, qui à son tour est un sous-ensemble des analyses qui représentent une séquence de morphèmes plausible. Du point de vue de l'utilisateur, sur un ensemble de phrases bien comportées d'une longueur moyenne de 2,4 tokens par phrase, un utilisateur peut s'attendre à ce qu'environ un tiers des analyses soient invraisemblables, la racine ou le radical étant mal identifié. De plus, un utilisateur peut s'attendre à ce qu'un peu moins de la moitié des analyses identifient incorrectement la racine ou le radical et à ce qu'un peu moins de 60 % des analyses soient erronées d'une manière ou d'une autre.

Une comparaison complète de l'exactitude et de la couverture, en ce qui concerne la précision et le rappel, du MZRG et du CTT sur un corpus plus vaste, moins organisé et plus naturel dépasse le cadre de cet article et fait partie de travaux futurs. La comparaison présentée ici doit être considérée comme un résultat préliminaire indiquant qu'une évaluation comparative plus approfondie peut être utile.

## 6.3 Obtenir des annotations précises

Nous terminons cette section en esquissant brièvement les flux de travail requis pour l'utilisation de l'analyseur MZRG, ZulMorph et CTT afin d'obtenir des annotations morphologiques précises pour un corpus isiZulu.

ZulMorph est très précis (Bosch, 2020) et avec un lexique de plusieurs milliers d'éléments, offre une excellente couverture de la langue isiZulu. Cependant, un effort manuel supplémentaire est nécessaire pour désambiguïser toutes les analyses possibles pour chaque jeton. Cette approche a été suivie lors du développement des corpus annotés sur lesquels l'analyseur CTT a été entraîné (Gaustad et McKellar, 2024).

L'analyseur CTT produira une sortie sur n'importe quelle entrée, mais nécessite un effort manuel supplémentaire pour corriger les analyses erronées. Notre analyse montre qu'environ 60 % des tokens peuvent nécessiter une correction de cette manière, ou environ 50 % si seule l'identification correcte des radicaux ou des racines est requise.

MZRG dépend de la disponibilité d'un treebank GF. Le moteur d'exécution GF, en conjonction avec le ZRG original, fournit un analyseur syntaxique probabiliste, ce qui atténue l'effort requis, à savoir celui de désambiguïser manuellement entre les arbres possibles. Une fois la banque d'arbres obtenue, des annotations contextualisées de manière syntaxique et hautement fiables peuvent être générées via le MZRG.

## 7 Conclusion

Nous avons présenté une version adaptée du ZRG pour l'annotation morphologique (MZRG). Les éléments de chaîne du ZRG ont été décorés de balises morphologiques, aboutissant à des analyses morphologiques contextuellement appropriées. L'adaptation rend explicite le modèle morphosyntaxique du ZRG pendant le processus de linéarisation. Nous avons comparé le MZRG à deux autres outils de pointe pour montrer comment il pourrait être utilisé sur un ensemble linguistiquement diversifié de phrases en isiZulu.

## Notes

1 https://portal.sadilar.org/FiniteState/demo/zulmorph

2 Un morphème est la plus petite unité significative dans la grammaire d'une langue et un morphe est la réalisation phonétique d'un morphème.

3 Les suffixes optionnels incluent le diminutif, l'augmentatif, le deverbatif, le féminatif etc. Ils ne sont pas discutés plus loin.

4 Le système de numérotation de Meinhof

5 Au maximum, un seul des morphèmes négatifs peut apparaître. Ils proviennent de différentes constructions verbales.

## Références

Sonja Bosch. 2020. Computational morphology systems for Zulu-a comparison. Nordic Journal of African Studies, 29(3):28-28.

Centre for Text Technology. CTexT Core Technologies for South African languages.

Tanja Gaustad and Cindy A McKellar. 2024. Updated morphologically annotated corpora for 9 south african languages. Journal of Open Humanities Data, 10(1).

Kedir Yassin Hussen, Walelign Tewabe Sewunetie, Abinew Ali Ayele, Sukairaj Hafiz Imam, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. The state of Large Language Models for African languages: Progress and challenges.

Nancy Ide and James Pustejovsky. 2017. Handbook of Linguistic Annotation, 1st edition. Springer Publishing Company, Incorporated.

Inge M. Kosch. 2006. Topics in morphology in the African language context. Unisa Press.

Laurette Marais and Laurette Pretorius. 2023. Parsing IsiZulu Text Using Grammatical Framework. In Distributed Computing and Artificial Intelligence, Special Sessions I, 20th International Conference, pages 167-177, Cham. Springer Nature Switzerland.

Sthembiso Mkhwanazi and Laurette Marais. 2024. Generation of segmented isiZulu text. Journal of the Digital Humanities Association of Southern Africa, 5(1).

Tumi Moeng, Sheldon Reay, Aaron Daniels, and Jan Buys. 2021. Canonical and surface morphological segmentation for Nguni languages. In Southern African Conference for Artificial Intelligence Research, pages 125-139. Springer.

George Poulos and Christian T. Msimang. 1998. A linguistic analysis of Zulu. Via Afrika Ltd.

Laurette Pretorius and Sonja Bosch. ZulMorph: Finite state morphological analyser for Zulu (Version 20190103).

Laurette Pretorius and Sonja Bosch. 2010. Finite State Morphology of the Nguni Language Cluster: Modelling and Implementation Issues. In Finite-State Methods and Natural Language Processing, pages 123-130, Berlin, Heidelberg. Springer Berlin Heidelberg.

DJ Prinsloo and Gilles-Maurice de Schryver. 2001. Corpus applications for the African languages, with special reference to research, teaching, learning and software. Southern African Linguistics and Applied Language Studies, 19(1-2):111-131.

Aarne Ranta. 2011. Grammatical Framework: Programming with multilingual grammars. CSLI Publications, Stanford, California.

Aarne Ranta, Krasimir Angelov, Normunds Gruzitis, and Prasanth Kolachina. 2020. Abstract syntax as interlingua: Scaling up the Grammatical Framework from controlled languages to robust pipelines. Computational Linguistics, 46(2):425-486.

P.C. Taljaard and S.E. Bosch. 1988. Handbook of IsiZulu. J.L. Van Schaik.

Elsabé Taljard and Gilles-Maurice de Schryver. 2016. A corpus-driven account of the noun classes and genders in Northern Sotho. Southern African Linguistics and Applied Language Studies, 34(2):169-185.

Katharina von der Wense, Ryan Cotterell, and Hinrich Schütze. 2016. Neural morphological analysis: Encoding-decoding canonical segments. In Proceedings of the 2016 conference on empirical methods in natural language processing, pages 961-967.
