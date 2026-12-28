> Machine translation (fr) of "Applied Corpus Linguistics for Lexicography: Sepedi Negation as a Case in Point" by Gertrud Faaß, https://lexikos.journals.ac.za/pub/article/view/1698, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Linguistique de corpus appliquée à la lexicographie : le cas de la négation en Sepedi

Gertrud Faaß

**Affiliations**  
Gertrud Faaß, Department of Information Science and Natural Language  
Processing, University of Hildesheim, Germany  
()

## Résumé

Jusqu'à présent, les négations en Sepedi ont été considérées davantage du point de vue du traitement lexicographique. Les travaux théoriques sur le Sepedi ont été utilisés à cette fin, en se fixant comme objectif une description soignée de ces négations dans un dictionnaire (papier). Cet article adopte une perspective différente : au lieu de travaux théoriques, des méthodes de linguistique de corpus sont utilisées : (1) un corpus Sepedi est examiné sur la base des descriptions existantes des occurrences d'un verbe pertinent, en considérant ses formes négatives d'un point de vue purement prescriptif ; (2) une stratégie guidée par le corpus est employée, en recherchant uniquement des séquences de particules de négation (ou morphèmes) afin d'énumérer les constructions qui se produisent, sans tenir compte des verbes qui y apparaissent, à l'exception de leurs terminaisons. L'approche en (2) vise uniquement à montrer une méthodologie possible pour étendre les théories existantes sur les négations qui se produisent. Nous aimerions également essayer d'aider les lexicographes à établir un ordre de fréquence des entrées des formes de négation possibles dans leurs dictionnaires en leur montrant le nombre d'occurrences respectives. Comme pour tout travail de linguistique de corpus, cependant, nous devons considérer les preuves de corpus non comme représentatives, mais comme des tendances d'utilisation de la langue qui peuvent être détectées et décrites. Cela est particulièrement vrai pour le Sepedi, pour lequel seuls quelques corpus de petite taille existent. Cet article décrit également les ressources et les outils utilisés pour créer le corpus nécessaire et comment il a été annoté avec des parties du discours et des lemmes. Explorer la qualité des étiqueteurs de catégories grammaticales Sepedi disponibles concernant les verbes, les morphèmes de négation et les accords de sujet peut être un résultat positif secondaire.

## Mots-clés

Dictionnaires de langues africaines, linguistique de corpus, négation, sépédi, sotho du Nord, lexicographie, étiquetage morpho-syntaxique, traitement de requêtes de corpus

Zusammenfassung: Eine korpuslinguistische Untersuchung der SepediNegation für die Lexikographie. Bisher wurden Sepedi Negationen eher aus der Sicht der lexikographischen Behandlung betrachtet. Hierfür wurden theoretische Werke über Sepedi verwendet, wobei als Zielsetzung eine saubere Beschreibung dieser Negationen in einem (Papier-)Wörterbuch gesetzt wurde. Dieser Beitrag ist aus einer anderen Perspektive: statt theoretischer Werke werden korpuslinguistische Methoden eingesetzt: (1) ein Sepedi Korpus wird auf Basis bestehender Beschreibungen zu den Vorkommen eines einschlägigen Verbs untersucht und dabei seine negierten Formen aus rein präskriptiver Sicht betrachtet; (2) wird eine "corpus-driven"-Strategie eingesetzt, bei dem nur nach Sequenzen von Negationspartikeln (oder Morphemen) gesucht wird, um vorkommende Konstruktionen auflisten zu können, ohne dabei die dabei vorkommenden Verben -

Lexikos 32(2) — Huldeblyk aan / Tribute to D.J. Prinsloo: 2022: 82-104 abgesehen von ihrer Endung — zu berücksichtigen. Der Ansatz in (2) soll dabei nur eine mögliche Methodik aufzeigen, um bestehende Theorien über vorkommende Negationen erweitern zu können. Wir möchten auch versuchen, Lexikographen darin zu unterstützen, eine frequenzbasierte Reihenfolge der Einträge möglicher Negationsformen in ihren Wörterbüchern aufzustellen, in dem wir ihnen die Anzahl der jeweiligen Okkurrenzen aufzeigen. Wie bei allen korpuslinguistischen Arbeiten müssen wir jedoch Korpusevidenz nicht als repräsentativ ansehen, sondern als Tendenzen des Sprachgebrauchs, die festgestellt und beschrieben werden können. Dies gilt insbesondere für Sepedi, für das nur wenige und kleine Korpora existieren. Dieser Beitrag beschreibt außerdem die Ressourcen und Werkzeuge, die verwendet wurden, um das nötige Korpus zu erstellen und auch, wie dieses mit Wortart und Grundformen der Wörter angereichert wurde. Ein Nebenergebnis ist dabei die Untersuchung der Qualität von verfügbaren Taggern bzgl. Verben, Negationsmorphemen und Kongruenzpartikel Stichwörter: WÖRTERBÜCHER AFRIKANISCHER SPRACHEN, KORPUSLINGUISTIK, NEGATIONEN, SEPEDI, NORD-SOTHO, LEXIKOGRAPHIE, TAGGING, BEARBEITUNG VON KORPUSANFRAGEN

## 1. Introduction

La négation est une question importante dans la description du langage en raison des multiples formes dans lesquelles elle peut se produire. Des tentatives ont été faites pour catégoriser la négation aux côtés des domaines linguistiques traditionnels comme la morphologie (niveau mot) et la syntaxe (niveau phrase). Dahl (1979: 81), par exemple, distingue initialement la négation morphologique et la négation syntaxique, décrivant la négation syntaxique comme utilisant des "particules simples et doubles, des auxiliaires négatifs et des particules + auxiliaires fictifs" tandis qu'il voit la négation à un niveau morphologique comme faisant partie de la flexion. Pourtant, il ajoute plus tard (ibid: 83) que "dans la plupart des cas" une telle description nette n'est pas possible et que la distinction ne peut être faite qu'entre les morphèmes de négation en tant qu'affixes (morphèmes liés) ou en tant que particules (morphèmes libres).

Cette contribution examine la négation dans la langue sotho du nord (code ISO : NSO), également appelée Sepedi. Le travail est basé sur Prinsloo (2020), qui décrit le "traitement lexicographique des négations en Sepedi" du point de vue de la lexicographie. Dans son article, il énumère un certain nombre de formes que prend la négation, en utilisant des travaux théoriques sur le Sepedi comme base de connaissances dans le but de décrire correctement la négation en Sepedi dans un dictionnaire papier. Ici, nous tenterons d’explorer les données de corpus de manière semi-automatisée, en utilisant les outils de traitement du langage naturel (NLP) existants.

Il existe deux approches pour examiner les corpus : l’approche fondée sur le corpus et l’approche axée sur le corpus (Tognini-Bonelli 2001). La première part d'hypothèses théoriques sur une langue et examine si celles-ci sont vraies, tandis que la seconde explore des phénomènes significatifs d'un point de vue quantitatif (par exemple, des séquences de mots apparaissant fréquemment) pour découvrir de nouvelles perspectives sur l'utilisation d'une langue. Dans cet article, nous commençons par une approche basée sur un corpus en interrogeant un corpus de formations verbales négatives prédéfinies. Fait intéressant, nous rencontrons également de nouvelles formations non définies dans la littérature.

Le traitement NLP commence habituellement avec des jetons correspondant à des unités de langage. Comme la plupart des outils TAL ont été initialement développés pour les langues européennes, on suppose généralement qu'un token doit être identifié soit comme un symbole (comme la ponctuation) soit comme équivalent à un mot (ce qui signifie : un morphème libre). Pour les langues autochtones sud-africaines, cette hypothèse est cependant souvent fausse. Le sepédi, par exemple, utilise le système d'écriture dit "disjonctif", c'est-à-dire que les morphèmes liés sont souvent écrits séparément du morphème auquel ils appartiennent, donc les affixes de négation (morphèmes liés) et les particules de négation (morphèmes libres) ne peuvent pas être distingués lors de la tokenisation. Les outils traitent donc les deux comme s'il s'agissait de particules.

Notre approche consiste à travailler avec la langue en usage, il est donc nécessaire de compiler un corpus contenant autant de phrases librement disponibles que possible. Avant que ce corpus puisse être étudié correctement, cependant, ses jetons devraient être annotés avec leurs parties du discours respectives (POS), de sorte que les requêtes puissent être effectuées à ce niveau (par exemple pour trouver tous les verbes). Une annotation des lemmes (dans le sens d'une forme de base de chaque mot) pourrait également s'avérer utile, en particulier pour les langues ayant une morphologie riche.

Pour la collecte de phrases, nous utilisons les données disponibles auprès du Centre sud-africain pour les ressources linguistiques numériques (SADiLaR 1) et les corpus de Sepedi collectés par la machine de collecte web CURL située à l'Université de Leipzig (Goldhahn et al. 2016). Pour l'annotation du corpus, des outils de TALN fournis par SADiLaR et un fichier de paramètres de balisage Sepedi (Faaß et al. 2009), développé pour le TreeTagger (Schmid 1994; Schmid 1995), sont utilisés. Le corpus est encodé dans le système librement disponible IMS Open Corpus Query Workbench (OCWB) (Evert et Hardie 2011), et les requêtes respectives pour le corpus sont écrites sous forme de macros pour les deux objectifs d'une meilleure documentation et reproductibilité.

## 2. Objectifs

La linguistique de corpus n'est pas seulement une science à part entière ; elle peut également être considérée par d'autres domaines de recherche comme une méthode utile qui peut être appliquée pour leurs recherches empiriques. En lexicographie, l’utilisation de données de corpus est essentielle (voir par exemple Faaß 2018).

En linguistique de corpus, la langue en usage doit être décrite et les ressources utilisées doivent contenir des énoncés du plus grand nombre possible de locuteurs, pour au moins avoir une idée de la façon dont certains phénomènes linguistiques apparaissent dans la langue vivante. Les fréquences d'occurrences trouvées dans les corpus aident à décider quels phénomènes linguistiques et/ou formes de mots devraient de préférence être inclus dans un dictionnaire car un utilisateur d'un dictionnaire — souvent un apprenant de la langue — devrait trouver au moins les formes de mots les plus fréquentes.

Concernant le Sepedi, il existe souvent plusieurs façons de nier un verbe, donc le premier objectif de cette contribution est de trouver les stratégies de négation les plus fréquentes d'un verbe sélectionné 2 comme exemple, dans le but de les montrer dans le bon ordre dans une entrée de dictionnaire. Deuxièmement, Prinsloo (2020) décrit les fréquences d'occurrences de morphèmes de négation unique; cet article ajoutera des séquences de morphèmes (ou de particules) apparaissant dans le corpus, élargissant ainsi la question à une description morpho-syntaxique des stratégies de négation utilisées. Bien que Prinsloo (ibid.) consacre également un chapitre aux copulatifs, cette contribution se concentre sur les verbes pleins.

## 3. Les ressources et leur utilisation

En partant de la collecte d'un corpus de phrases en Sepedi, nous procédons à la tokenisation des textes et à la détection des limites de phrases. Ensuite, les tokens sont étiquetés (annotés) avec des POS en utilisant deux étiqueteurs disponibles gratuitement. Un lemmatiseur Sepedi est ensuite utilisé pour ajouter des lemmes en tant qu'étiquettes supplémentaires aux tokens. Le corpus résultant est encodé dans l'IMS Open CorpusWorkBench (OCWB, version 3.4.32) pour faciliter son exploration. Enfin, le corpus est interrogé à l'aide de macros écrites pour assurer la reproductibilité des résultats.

## 3.1 Le corpus SEPEDI2021

La première tâche lors de la collecte d'un corpus est de trouver autant d'énoncés de la langue que possible. Souvent, de telles ressources linguistiques sont mises à disposition par des dépôts. L’observatoire virtuel des langues hébergé par l’infrastructure commune des ressources linguistiques et des technologies, CLARIN 3, montre qu’il existe des données disponibles de SADiLaR 4 et de l’Université de Leipzig. De plus, Leipzig propose CURL (Goldhahn et al. 2016), un outil de web crawler en ligne dans lequel des URLs de pages web contenant du texte en Sepedi peuvent être introduites. Après que le crawling et le pré-traitement entièrement automatisés soient terminés, le corpus résultant est mis à disposition pour téléchargement. CURL a déjà été traité en 2017 générant un petit corpus Sepedi, et à nouveau, avec de nouvelles URLs collectées par l'auteur de cette contribution en 2021.

Nous avons construit notre corpus en utilisant ces ressources disponibles : le corpus de textes en Sepedi de SADiLaR constitue la plus grande partie de notre corpus (Eiselen et Puttkammer 2014). Dans le corpus oral Sepedi (De Vries et al. 2014), nous remplaçons la marque de délimitation <orth> par <s>, c'est-à-dire que nous comptons les énoncés comme des phrases, conformément aux autres parties de notre corpus. En ajoutant les deux corpus CURL, nous compilons un corpus de 154 204 phrases (2,7 millions de tokens), comme le montre le tableau 1.

p05-01.png

Tableau 1: Parties du corpus SEPEDI2021

Cependant, lors de l'utilisation de données textuelles provenant de différentes sources, des doublons doivent être attendus. Par conséquent, nous trions toutes les phrases de manière unique avant tout traitement ultérieur. Nous supprimons également manuellement les phrases qui ont été collectées bien qu'elles contiennent plusieurs mots d'autres langues. Le corpus SEPEDI-2021 résultant se compose de 69 439 phrases uniques (les quasi-doublons n'ont pas été supprimés). Enfin, nous exécutons un tokeniseur local (son résultat est un format d'un token par ligne) qui ajoute un certain nombre de frontières de phrases (certaines lignes des corpus de texte fournis contenaient plusieurs phrases). Nous remplaçons également toutes les occurrences de plus de trois points par "…" (c'est-à-dire un token). En comptant la sortie, nous constatons que notre corpus SEPEDI2021 final contient au total 2 327 390 tokens dans 81 274 phrases.

## 3.2 Étiquetage du corpus avec les catégories grammaticales (POS)

Malheureusement, le fichier de paramètres du POS-tagger (Taljard et al. 2008, et Faaß et al. 2009) produit en 2009 pour le rft-tagger (Schmid et Laws 2008) ne peut être utilisé que sur des machines 32 bits qui ont été remplacées au cours de la dernière décennie par des machines 64 bits. En utilisant ce fichier de paramètres, le RFT-Tagger a atteint une précision de 94,16 % (Faaß et al., 2009). Le matériel d'entraînement n'étant plus disponible, nous devons donc utiliser le fichier de paramètres alternatif et toujours utilisable de TreeTagger, qui atteint une précision de 92,46 % (ibid.), en utilisant l'étiquette « tpos ». L'étiqueteur SADiLaR (NCHLT) d'Eiselen et Puttkammer (2014) revendique une précision d'étiquetage de 96 %, nous ajoutons donc aussi son annotation au corpus sous le nom « npos » 7.

## 3.3 Lemmatisation du corpus

Eiselen et Puttkammer (2014) fournissent également un lemmatiseur NCHLT 8, un outil générant des formes de base pour les formes de mots fléchies. Cependant, l'application de cet outil diffère des outils similaires : au lieu de l'utiliser directement sur un texte continu, il faut fournir à l'outil une liste de mots en minuscules contenant les mots du corpus (pour économiser du temps d'exécution, la liste doit être triée de manière unique au préalable). Cette méthode de traitement est inhabituelle — la lemmatisation, comme l'étiquetage, est généralement un processus consistant à examiner les mots dans leur contexte (en voyant que de nombreux mots sont ambigus et peuvent donc avoir plusieurs lemmata parmi lesquels choisir). Pour annoter les lemmata qui ont été identifiés dans le corpus, il est nécessaire d'écrire un outil utilisant la sortie du lemmatiseur comme inventaire. En examinant les résultats du lemmatiseur, nous notons que de nombreux mots fléchis (en particulier les verbes) de la liste de mots du corpus n'ont pas été lemmatisés mais sont restés dans leur forme originale. Il semble que partout où un lemme est inconnu, l'outil utilise le mot lui-même. Avant d'ajouter ces formes de mots, nous changeons tous les caractères en minuscules pour avoir au moins une entrée dans le champ du lemme et pour faciliter la formulation de requêtes à une étape ultérieure.

## 3.4 Aperçu de l'annotation de corpus/Encodage

Le corpus résultant, prêt à être encodé avec le IMS Open CorpusWorkBench (Evert et Hardie 2011), a un format de table, contenant les colonnes "word" pour le jeton original, "tpos" (pour tree-tagger POS), "npos" (pour NCHLT POS et lemma (qui pourrait être la version en minuscules du jeton). Notez que les titres des colonnes du tableau 2 seront utilisés comme attributs dans les requêtes décrites à partir de la section 4.

Le tableau 2 montre un petit extrait du corpus, démontrant l'ambiguïté de a, qui selon les étiqueteurs dans sa première apparition est soit une particule soit un accord de classe nominale 1 (l'annotation npos est correcte). Les deux étiqueteurs l'annotent comme morphème (du temps présent) dans sa deuxième apparition (un tableau listant les étiquettes utilisées par les deux étiqueteurs peut être trouvé en Annexe).

p06-01.png

Tableau 2 : Un exemple de phrase SEPEDI2021 prête pour le codage

## 4. Utilisation du Corpus Query Processor

## 4.1 Informations générales

Avec IMS Open CorpusWorkBench (Evert et Hardie 2011), l'outil Corpus Query Processor (CQP) est fourni. Cet outil peut facilement être utilisé pour interroger des données de corpus non seulement au niveau des mots, mais aussi sur chacun des niveaux d'annotation fournis par l'encodeur au moyen de contraintes attribut-valeur. Les requêtes fonctionnent sur des positions de corpus (chacune contenant un jeton et ses annotations). Une requête pour une telle position est délimitée par "[]" (si non remplie, tous les tokens du corpus sont trouvés avec cette requête). La requête [word="a"] trouve toutes les occurrences du token a, tandis qu'une combinaison avec l'attribut npos [(lemma="a") & (npos="CS01")] trouve toutes les occurrences en majuscules et minuscules de a étant annotées par l'étiqueteur NCHLT comme un accord de sujet de classe 1.

Dans notre corpus, la requête générale recherchant le lemme a sans aucune autre contrainte trouve 67 623 occurrences. a est un morphème hautement ambigu (voir aussi Faaß et al. 2009). Le tableau 3 montre les annotations et leurs fréquences telles qu'identifiées par les deux étiqueteurs dans le corpus SEPEDI2021.

p07-01.png

Tableau 3 : Occurrences de a dans le corpus Sepedi2021 avec ses annotations npos- et tpos

CQP permet également d'interroger des séquences de tokens, nous pouvons ainsi, par exemple, interroger les séquences de morphèmes de négation sur tous les niveaux d'annotation disponibles. Le marquage des annotations structurelles comme les frontières de phrases dans nos requêtes garantit que nous restons dans une phrase lors de l'interrogation de séquences. Comme avantage important de cet outil, nous pouvons utiliser des expressions régulières (RegEx) lors de la description des valeurs à faire correspondre. L'utilisation de RegEx raccourcit considérablement le temps de traitement nécessaire. Nous pouvons donc décrire l'ensemble des accords de sujet réguliers ke, re, le, se, e, bo, go, o, ba, a, di, dans l'expression régulière compacte '([klrs]?e|[bg]?o|b?a|di)'.

Nous formulons d'abord nos requêtes au niveau du lemme pour être sûrs que les éléments incorrectement étiquetés seront toujours trouvés. Cependant, comme nous aimerions explorer la qualité de marquage des morphèmes apparaissant dans nos structures, nous allons répéter les requêtes au niveau npos et tpos.

## 4.2 Développement de macros pour interroger SEPEDI2021

Dans le tableau 1, Prinsloo (2020: 323) décrit des séquences de morphèmes et des conditions pour un certain nombre de formes de négation. Nous répétons ici des parties de ce tableau sous forme de Tableau 4 qui montre une perspective productive, en d'autres termes, comment un mode, un temps et une polarité spécifiques doivent-ils être formulés ? En travaillant avec des requêtes de corpus, nous devons passer à la perspective réceptive : comment une séquence apparaissant dans un corpus doit-elle être interprétée ?

p08-01.png

Tableau 4 : Stratégies de modalité et de négation (Prinsloo 2020 : 323)

Nous utilisons les descriptions du tableau 4 pour effectuer des requêtes de corpus, mais il y a des défis:

1. Il y a plusieurs séquences identiques apparaissant dans des modes différents (il y a syncrétisme), voir par exemple la négation du futur de l’indicatif (3.1.2) et du situationnel (3.2.2) ou du subjonctif (3.4) et de l’habituel (3.5).

2. L’infinitif (3.7) contient le préfixe de classe très ambigu go. Il dépasserait le cadre de ce travail de distinguer tous les préfixes de classe infinitive des accords de sujet de la classe 15 et des classes locatives. Par conséquent, nous compterons les cas syncrétiques où go apparaît séparément.

3. Les terminaisons des radicaux verbaux ne sont pas décrites dans un certain nombre de catégories, nous devons donc utiliser d'autres descriptions plus détaillées des formes de négation en plus pour pouvoir formuler précisément nos requêtes.

4. Les étiqueteurs disponibles ne font pas la distinction entre les différents ensembles d'accords de sujet et d'accords alternatifs ; nous devons donc également chercher dans notre corpus au niveau du lemme ou du token, respectivement, même lorsque nous essayons de trouver des tokens au niveau « npos » ou « tpos ». Pourtant, nous ne pourrons pas attribuer certains de nos résultats à un mode spécifique (sans qu'un expert linguistique lise et interprète toutes les phrases respectives).

5. Enfin, nous devons être plus précis dans nos descriptions, car nous voulons prendre en compte les verbes transitifs qui pourraient être précédés d'un accord d'objet.

Pour résoudre les problèmes 3 et 5, nous nous appuyons sur les séquences de morphèmes décrites dans la thèse de doctorat de Faaß (2010), qui a été supervisée par D.J. Prinsloo. Celles-ci sont basées sur les descriptions théoriques de Lombard et al. (1985), Louwrens (1991) et Poulos et Louwrens (1994) et identifient ainsi plus de façons de nier. En explorant par exemple le futur négatif du relatif, Prinsloo (2020) fournit une possibilité : (1) accord du sujet + ka + se + radical du verbe (nous présumons qu'il se termine par -a) ; en utilisant Faaß (2010) pour comparaison, il existe deux stratégies supplémentaires : (2) accord du sujet + ka + se + tla/tlo + radical du verbe se terminant par -a + -go/-ng et (3) accord du sujet + ka + se + tlago/tlogo + radical du verbe se terminant par -a. Pour trouver toutes les formes possibles, nous rechercherons toutes les séquences décrites, cependant, dans nos résultats, nous les numéroterons en fonction des définitions de Prinsloo (2020) comme le montre le Tableau 4, afin d'établir un lien avec son article.

Une séquence typique de tokens décrivant les stratégies de négation pour le présent de l'indicatif (ibid.), avec les requêtes respectives ajoutées, est décrite dans le tableau 5.

p09-01.png

Tableau 5: Transférer une description de négation dans les requêtes CQP

Nous devons être réalistes : SEPEDI2021 est plutôt petit et loin d'être représentatif de la langue. Nous décidons donc d'explorer seulement le verbe le plus fréquent dans ce corpus comme un cas d'espèce, mais de manière reproductible afin que cette exploration puisse être répétée sur d'autres corpus encodés OCWB et avec d'autres verbes.

Tout d'abord, nous produisons une liste de classement de tous les tokens étiquetés comme V et trouvons feta ((to) « pass »/« exceed » 9 ) à une position bien classée en tant que forme verbale non ambiguë la plus fréquente avec 2 025 (npos)/2 026 (tpos) occurrences. D'autres verbes sont plus fréquents, mais en même temps ambigus en termes de leur POS, il y a donc un risque qu'ils soient incorrectement étiquetés. En prenant toutes les formes flexionnelles et dérivationnelles de feta apparaissant dans le corpus, nous comptons leurs occurrences dans tous les modes et temps afin d'obtenir une vue d'ensemble des formes que le verbe prend. Un résultat intermédiaire positif est que tous ceux-ci sont annotés comme "V" par les deux étiqueteurs.

La forme passée de l’Indicatif, par exemple, est décrite par quatre stratégies de négation différentes dans notre tableau 4 (tableau 1 de Prinsloo 2020: 323). Par conséquent, il pourrait être intéressant pour les lexicographes de savoir quelles stratégies de négation sont suivies pour ce verbe ou pour tout autre verbe. Comme de telles requêtes sont stockées dans des fichiers texte sous forme de "macros", elles peuvent être librement échangées entre chercheurs et réutilisées à tout moment.

Des investigations futures concernant d'autres verbes sont rendues possibles grâce au fait que nos requêtes sont munies d'une variable ($0 dans les requêtes présentées ci-dessous) qui sera remplacée par le processeur de requêtes par une expression régulière décrivant le radical de n'importe quel verbe fourni au moment de la requête.

p10-01.png

Le tableau 6 montre comment une expression régulière (RegEx) est construite pour les formes fet existantes pour des raisons d'exemplification.

Tableau 6 : Génération d'expressions régulières pour les formes de mots de fet-

Nous devons encore traiter le problème du syncrétisme : 3.2.2 (futur du situatif) dans le tableau de Prinsloo (2020 : 323) est identique à 3.1.2 (futur de l'indicatif). Cela montre que nous ne pouvons pas distinguer les deux modes en nous basant uniquement sur les séquences de tokens décrites. Comme le situatif est souvent précédé de la conjonction ge (« quand »), nous explorons d'abord la distance typique entre ge et un verbe suivant et trouvons un maximum de 3 tokens apparaissant, aucun ne pouvant être un signe de ponctuation. Nous ajoutons donc la condition que le token ge pour la forme négative du futur de l'indicatif ne peut pas apparaître dans les 3 tokens précédents la séquence décrite (alors que, pour le situatif, une telle occurrence de ge est définie comme obligatoire). Nous sommes toutefois conscients du fait que le problème ne peut être résolu que partiellement.

Un exemple de macro est IND-FUT-NEG(1) dans la figure 1. Il décrit le temps futur négatif de l'indicatif au niveau du lemme (toutes les formes de l'indicatif sont résumées dans le Tableau 3.19 de Faaß (2010)). La variable $0 sera remplacée par une forme verbale (sans terminaison) au démarrage de la macro (où la terminaison est prédéfinie). Les résultats de la requête seront d'abord écrits dans un sous-corpus appelé _IND-FUT-NEG. Ces correspondances sont ensuite comptées au niveau du lemme et le tableau résultant est écrit dans un fichier appelé ind-fut-neg.csv (voir Figure 2).

p11-01.png

Figure 1: Macro IND-FUT-NEG(1) trouvant toutes les formes négées du futur indicatif d’une racine verbale spécifique

Le résultat de la macro IND-FUT-NEG(1), traitée avec l'expression régulière "fetw?" (le point d'interrogation représente l'optionnalité du caractère précédent, décrivant ainsi la forme active et passive du temps futur) est présenté dans le Tableau 7. Il est à noter que le fichier .csv original contient des correspondances avec jusqu'à trois tokens précédant le verbe (décrits par [lemma!="ge"]{0,3}). Nous trouvons 5 séquences différentes (types), une forme verbale dans un total de 11 occurrences.

p12-01.png

Tableau 7 : Résultats résumés de la macro "IND-FUT-NEG", exécutée avec le radical du verbe exprimé comme "fet(il)?w?"

## 5. Résultats pour feta

## 5.1 Résultats des macros

Dans la section 4 ci-dessus, nous avons développé une expression régulière décrivant toutes les formes indicatives du verbe fet-apparaissant dans le corpus SEPEDI2021: fet(il|an)?w?[ae]. Cependant, nous devons supprimer les terminaisons verbales [ae], car elles sont déjà décrites par la macro (voir Tableau 1). La forme réciproque active fetana n'apparaît pas dans le corpus avec d'autres terminaisons, elle est donc uniquement interrogée dans les modes, les temps et les polarités respectifs qui affichent des verbes se terminant par -a.

Le tableau 8 présente nos résultats. Comme mentionné ci-dessus, les occurrences de go dans les phrases verbales indicatives peuvent être des infinitifs, donc elles sont comptées séparément. Il en va de même pour se au subjonctif/habituel qui a été interrogé simultanément. Le morphème « se » pourrait être un morphème de négation plutôt qu'un accord de sujet ou d'objet. Pour éviter de compter deux fois des formes identiques pour le subjonctif/habituel, tous les cas où se apparaît sont comptés comme des formes négatives du verbe.

p12-02.png

p13-01.png

Tableau 8 : Résultats résumés des occurrences des formes de fet-in dans le corpus

## 5.2 Données de corpus pour l’élaboration d’entrées de dictionnaire

Pour trouver des données utilisables pour un article de dictionnaire théorique pour feta basé sur nos données de corpus (non représentatives), nous explorons plus en détail les formes trouvées et les sous-corpus générés par les macros. Comme ces données sont trop vastes pour être présentées complètement dans une contribution de ce genre, nous essayons de les résumer ici. Encore une fois, il faut souligner que toute interprétation doit être consciente du syncrétisme Sepedi et de la non-représentativité du corpus.

## 5.2.1 Données générales sur les formes verbales

fet-n'est pas très fréquemment passivé (59 formes de voix passive contre 2 968 formes actives) et une seule dérivation, à savoir fetana (« passer, dépasser l'autre ») apparaît dans le corpus. Lors de la formation du relatif, la terminaison -go est clairement préférée (764 occurrences) tandis que sa terminaison alternative, -ng, ne se produit que 12 fois.

## 5.2.2 Données sur les occurrences de fet-in dans les différents modes

Comme c'est typique pour la plupart des verbes, l'utilisation de l'indicatif semble être nettement préférée (2 175 occurrences), tandis que le nombre d'occurrences du relatif (240) est significativement plus élevé que celui du situatif (43). Le situatif/habituel apparaît quelques fois, mais aucun des autres modes ne peut être trouvé dans le corpus.

Concernant les stratégies de négation, nous trouvons les données suivantes:

1. L'indicatif au temps parfait (3.1.3 dans le tableau 4) permet quatre manières de négation ; dans les 8 occurrences de ce mode nié, feta utilise ga + accord sujet alternatif + radical verbal.

2. Le passé négatif du situatif a été décrit par Prinsloo comme accord sujet + sa + radical verbal. Faaß (2010), sur la base de Lombard et al. (1985 : 149), décrit trois façons possibles, dont une apparaît dans le corpus : a se a fetwa (accord du sujet + se + accord du sujet alternatif + verbe se terminant par -a).

## 5.2.3 Données sur les occurrences de fet-in dans les différents temps

Le temps présent domine les occurrences (2 289) de fet-, tandis que le temps passé/parfait apparaît beaucoup moins fréquemment (154). Le futur semble être peu pertinent dans ce corpus (26).

## 5.2.4 Données sur la polarité de fet-

Comme c'est le cas pour la plupart des verbes, sa forme positive apparaît de loin plus fréquemment : 2 352 séquences positives apparaissent contre 170 séquences négatives. Cependant, pour le relatif, 86 séquences négatives s'opposent à 154 positives. Sans compter le fait que le corpus est plutôt petit, de telles données pourraient laisser soupçonner une sémantique spécifique du verbe dans le relatif — un aspect qui pourrait être davantage exploré.

## 5.2.5 Données sur la transitivité de fet-

Nous n'avons pas une vue d'ensemble complète de la transitivité du verbe fet-parce que nous vérifions uniquement les occurrences de l'accord de l'objet qui représente un objet connu dans le discours. L'objet vient généralement après la structure verbale. Cependant, les accords d'objet qui se produisent donnent une indication claire que le verbe peut apparaître dans une lecture transitive.

fet-apparaît dans le corpus avec et sans accords d'objet. À l'indicatif positif du temps présent, par exemple, on trouve 1 713 occurrences sans accord d'objet, parmi lesquelles 1 535 montrent un go précédent (indiquant un possible infinitif). On trouve 7 occurrences où un accord de sujet est suivi d'un a avant que le verbe à sa forme de base (active et passive) n'apparaisse. Ce a, comme indiqué ci-dessus, peut soit être interprété comme un morphème de temps (forme longue du temps présent), soit comme un accord d'objet. On trouve 13 occurrences supplémentaires de go comme premier élément de la séquence, suivi d'un morphème qui pourrait être un accord d'objet. Enfin, il nous reste 276 séquences dans lesquelles le verbe suit indubitablement une séquence d'accord de sujet et d'objet.

## 5.3 Questions ouvertes pour fet-

Au total, 3 033 formes du mot feta auraient dû apparaître dans les séquences prédéfinies, mais seulement 2 522 ont été trouvées. Alors que le syncrétisme conduit certainement à trouver des doublons, il y a aussi quelques séquences trouvées qui n'apparaissent pas telles que définies dans les livres écrits pour les apprenants de langues.

Selon ces ouvrages, le relatif, par exemple, ne devrait apparaître que sous la forme *fetilego*, c'est-à-dire avec la terminaison verbale *-ego* lorsqu'il est précédé du morphème négatif *sa* au temps parfait négatif de l'indicatif. Précédé par sa, il n'apparaît pas du tout dans notre corpus, avec ka se, nous ne trouvons également aucune occurrence dans SEPEDI 2021. Par conséquent, toutes les 539 occurrences de fetilw?ego font partie d'autres séquences que nous ne pouvons pas définir sur la base de la littérature donnée. Il dépasserait la portée de cette contribution de tenter d’interpréter ces cas. Cependant, pour d'éventuels travaux futurs en collaboration avec des linguistes, le tableau 9 montre les formes et leurs éléments précédents tels qu'ils apparaissent dans le corpus.

p15-01.png

p16-01.png

Tableau 9 : Occurrences du fetilw?ego dans le corpus

## 6. Résultats pour les séquences de parties du discours

Les macros sont exécutées dans deux versions modifiées supplémentaires où les séquences étaient interrogées sur la base de npos et tpos. Chaque fois que la catégorie POS-set comprend plus d'un élément bien qu'il soit explicitement spécifié dans les définitions données, l'élément est nommé au niveau du lemme dans ces macros. Par exemple, lorsqu'une forme négative doit contenir le morphème négatif ga, la contrainte est formulée [npos="MORPHNEG" & lemma="ga"] ou [tpos="MORPH" & lemma="ga"], parce que d'autres éléments comme se sont aussi classés comme MORPH(NEG). Si la catégorie POS ne contient qu'un seul membre, par exemple le morphème de temps présent a, la contrainte est définie au niveau POS uniquement ([npos="MORPHPRES"]).

p16-02.png

p17-01.png

Tableau 10: Recherche de fet-in dans le corpus au niveau npos et tpos

Afin d'évaluer les étiqueteurs, lors d'une première passe, les formes verbales respectives de fetwere ont également été interrogées. Le tableau 10, reprenant les totaux du tableau 8 des requêtes au niveau du lemme (pour des raisons de comparaison) montre les résultats. Notez que dans le cas du situatif, toutes les conjonctions étaient autorisées à apparaître ([n/tpos="CONJ"]). Il y avait plus de correspondances (ge, gore, ebile, etc.) que celles trouvées pour le situatif interrogé au niveau lemme (seulement ge).

En comparant le nombre d'occurrences trouvées avec et sans une contrainte POS, il est tout à fait clair que la qualité de l'étiquetage, surtout des morphèmes ambigus, est encore un problème. Ici, les définitions "MORPH" finement granulées du tagger NCHLT semblent particulièrement problématiques: distinguer MORPHNEG, MORPHPRES et TENSE réduit le nombre de cas et conduit à des problèmes lors de l'entraînement d'un tagger heuristique. Pour le TreeTagger, l'étiquette "MORPH" a été choisie pour tous les morphèmes susmentionnés parce qu'ils apparaissent tous dans des positions similaires, c'est-à-dire dans un contexte similaire. En raison de l'étiquette plus grossière, l'outil peut trouver plus d'occurrences de ce type de token lors de la phase d'entraînement et ainsi sa précision est améliorée.

En tant que linguiste computationnel, il faudrait approfondir cette évaluation, mais pour les besoins de cet article, nous pouvons résumer que la requête au niveau du lemme sans utiliser de contraintes POS pourrait être la meilleure option - jusqu'à ce que la qualité du balisage des éléments ambigus soit améliorée.

Enfin, nous avons essayé les mêmes macros à nouveau, maintenant sans contrainte sur la racine du verbe. Le tableau 11 (colonnes "npos" et "tpos") montre les nombres d'occurrences de toutes les séquences finalisées avec des tokens annotés comme verbes (avec leurs terminaisons verbales telles que définies ci-dessus pour chaque mode, temps et polarité). Encore une fois, nous devons supposer un certain nombre de doublons (voir par exemple le nombre élevé de subjonctifs/habituels identifiés), causés par le syncrétisme expliqué ci-dessus. D’autres seront mal étiquetés — dans l’ensemble, nous pouvons cependant obtenir une indication générale des modes, des temps et des polarités qui apparaissent plus fréquemment dans le corpus que d’autres. Nous savons que les résultats ne semblent pas suffisants pour les éléments hautement ambigus, donc en dernier lieu, les macros ont été à nouveau définies au niveau du lemme — cependant maintenant en utilisant [npos="V"] comme seule contrainte sur leur élément final (en ajoutant les terminaisons nécessaires comme ci-dessus). Les résultats sont présentés dans la colonne "lemma+npos".

Comme les résultats de balisage ne semblent pas suffisants pour les éléments très ambigus, enfin, les macros ont été définies à nouveau au niveau du lemme — mais maintenant en utilisant [npos="V"] comme contrainte sur leur élément final.

p18-01.png

Tableau 11 : Recherche au niveau des npos et tpos pour tous les tokens annotés comme des verbes dans le corpus

## 6.1 Données sur les occurrences des verbes dans différents modes

Comme dans le cas de fet-, l'indicatif domine le champ avec (lecture colonne lemme+npos) 167 816 occurrences. Le relatif se produit avec 52 358 occurrences, tandis que le situatif est à nouveau au troisième rang avec 8 573 occurrences.

## 6.2 Données sur les occurrences des verbes à différents temps

174 905 séquences de temps présent sont trouvées (dont certaines pourraient toutefois être des infinitifs), suivies du passé/parfait avec 42 280 occurrences. Le troisième rang est réservé pour le temps futur (11 562).

## 6.3 Données sur la polarité des verbes en général

259 485 de tous les modes sont apparus au positif, tandis que 10 179 séquences étaient négatives. La relation dans le mode relatif entre la polarité positive et la polarité négative ne semble pas significative.

## 7. Résumé et travaux futurs possibles

Dans cette contribution, nous avons tenté de comprendre comment un corpus de Sepedi peut être compilé et annoté, et comment il peut aider un lexicographe à explorer un verbe spécifique tel qu'il est utilisé dans la langue. Les données du corpus aideront également à trier les négations des verbes Sepedi dans un dictionnaire selon les fréquences auxquelles elles apparaissent.

Nous avons choisi le verbe fet- comme exemple pertinent car il s'agit d'un verbe non ambigu qui apparaît fréquemment dans notre corpus. La majorité de ses occurrences ont pu être attribuées à des modes, des temps et des polarités pré-définis. Nous avons constaté que ce verbe a des usages intransitifs et transitifs, qu'il apparaît à la forme passive, mais seule une des nombreuses dérivations possibles est apparue dans notre corpus. Dans le cas du relatif, les locuteurs de la langue semblent préférer la terminaison -go au lieu de -ng qui serait également disponible.

Étant donné un corpus plus grand et plus représentatif, on pourrait entre autres explorer les dérivations de ce verbe et d'autres verbes, cependant ce corpus est au moins un point de départ.

En plus du manque de ressources, nous trouvons trois principaux défis lors du passage d'une perspective prescriptive à une perspective réceptive :

1. Le syncrétisme est certainement le plus gros problème lors de l'analyse de la morphologie et / ou de la syntaxe des phrases Sepedi. Les experts en langues ainsi que les linguistes informatiques pourraient à l'avenir travailler en étroite collaboration pour explorer ces constellations en plus grand détail dans une tentative de trouver plus d'indicateurs dans les textes aidant à désambiguïser. À plus long terme, nous pourrions même essayer de redéfinir

le système modal car il est toujours problématique – pas seulement pour les apprenants de la langue – de distinguer sémantiquement les séquences de jetons quand elles sont identiques à 100%.

2. Pour les morphèmes liés très ambigus, l'annotation des corpus avec des étiquettes POS devrait aider à la désambiguïsation, mais la qualité de l'annotation ne semble toujours pas suffisante pour de tels éléments (peut-être cela est-il également causé par des jeux d'étiquettes inappropriés). Ici, des technologies plus récentes, possiblement l'apprentissage profond comme déjà implémenté par exemple par Schmid (2019) pourraient être d'une aide précieuse.

3. En comparant les livres de grammaire et les données de corpus, nous trouvons des constellations qui n'ont pas été expliquées ou décrites dans les grammaires standard. Il est donc nécessaire d'explorer davantage la langue vivante et d'adapter les livres de grammaire en suivant une approche descriptive.

Tous les résultats de ce travail sont reproductibles puisque le corpus SEPEDI2021 est constitué de données librement disponibles, et puisque ce corpus est annoté avec des outils librement disponibles. Compte tenu du fait qu'il est compilé à partir de sources générées par d'autres, il ne peut pas être transmis à d'autres chercheurs pour des raisons juridiques. Les requêtes de corpus décrites ici sont stockées dans des macros que l'auteur partage librement à la demande d'autres chercheurs non commerciaux.

## 8. Notes de fin

1. URL : https://sadilar.org

2. Il dépasserait le cadre de cet article de montrer les stratégies de négation pour tous les verbes (le corpus est trop petit pour cela), cependant les requêtes de corpus développées ici sont écrites de manière à ce qu'elles soient utilisables pour d'autres verbes également.

3. Voir https://vlo.clarin.eu. Le CLARIN VLO collecte des métadonnées sur les ressources et outils disponibles pour la recherche linguistique.

4. Voir https://sadilar.org. SADiLaR propose son propre référentiel, mais rapporte également ses ressources à CLARIN.

5. Voir https://repo.sadilar.org/handle/20.500.12185/270?show=full pour plus de détails.

6. Voir https://repo.sadilar.org/handle/20.500.12185/330?show=full pour plus de détails.

7. Le fichier de paramètre MBT tagger utilisé pour un tagger de démonstration sur les pages AFLAT de De Pauw et De Schryver (https://aflat.org/sothotag) n'est pas disponible pour téléchargement, et nous n'avons trouvé aucun autre tagger disponible pour Sepedi.

8. Disponible à https://repo.sadilar.org/handle/20.500.12185/326 bien qu'il ne soit pas mentionné dans la liste des outils Sepedi fournis par le dépôt SADiLaR.

9. Toutes les traductions utilisées dans le présent document sont tirées de l'Oxford School Dictionary: Northern Sotho and English. Oxford University Press. 2007.

## Notes

* Une description complète du jeu d'étiquettes NCHLT n'a pas pu être trouvée, donc seules les catégories apparaissant dans le corpus sont décrites par l'auteur dans ce tableau.

## 9. Bibliographie

Dahl, Ö. 1979. Typology of Sentence Negation. Linguistics 17: 79-106.

De Vries, N., M. Davel, J. Badenhorst and W. Basson. 2014. A Smartphone-based ASR Data Collection Tool for Under-resourced Languages. Speech Communication 56(1): 119-131.

Eiselen, E. and M. Puttkammer. 2014. Developing Text Resources for Ten South African Languages. Proceedings of the Workshop on Collaboration and Computing for Under-Resourced Languages in the Linked Open Data Era. LREC, 9th International Conference on Language Resources and Evaluation, Reykjavik, Iceland, May 26-31, 2014: 3698-3703.

Evert, S. and A. Hardie. 2011. Twenty-first Century Corpus Workbench: Updating a Query Architecture for the New Millennium. Proceedings of the Corpus Linguistics 2011 Conference, ICC Birmingham, 20–22 July 2011. Birmingham: University of Birmingham.

Faaß, G. 2010. A Morphosyntactic Description of Northern Sotho as a Basis for an Automated Translation from Northen Sotho to English. Ph.D. Dissertation. Pretoria, South Africa: University of Pretoria.

Faaß, G. 2018. Lexicography and Corpus Linguistics.

Fuertes-Olivera, P. (Ed.). 2018. The Routledge Handbook of Lexicography: 123-137. Oxon, UK: Routledge.

Faaß, G., U. Heid, E. Taljard and D. Prinsloo. 2009. Part-of-Speech Tagging of Northern Sotho: Disambiguating Polysemous Function Words. Proceedings of the EACL2009 Workshop on Language Technologies for African Languages (AfLaT 2009), Athens, Greece, 31 March 2009: 38-45.

Goldhahn, D., M. Sumalvico and U. Quasthoff. 2016. Corpus Collection for Under-resourced Languages with More than One Million Speakers.

Soria, C. et al. 2016: LREC 2016 Workshop: Collaboration and Computing for Under-resourced Languages: Towards an Alliance for Digital Language Diversity (CCURL 2016), Portorož, Slovenia, 23 May 2016: 67-73.

Lombard, D., E. van Wyk and P. Mokgokong. 1985. Introduction to the Grammar of Northern Sotho. Pretoria: J.L. van Schaik.

Louwrens, L. 1991. Aspects of Northern Sotho Grammar. Pretoria: Via Afrika.

Poulos, G. and L. Louwrens. 1994. A Linguistic Analysis of Northern Sotho. Pretoria: Via Afrika.

Prinsloo, D.J. 2020. Lexicographic Treatment of Negation in Sepedi Paper Dictionaries. Lexikos 30: 321-345. doi: https://doi.org/10.5788/30-1-1610

Schmid, H. 1994. Probabilistic Part-of-Speech Tagging Using Decision Trees. Proceedings of International Conference on New Methods in Language Processing. Manchester, UK.

Schmid, H. 1995. Improvements in Part-of-Speech Tagging with an Application to German. Proceedings of the ACL SIGDAT-Workshop, Dublin, Ireland: 47-50.

Schmid, H. 2019. Deep Learning-based Morphological Taggers and Lemmatizers for Annotating Historical Texts. Proceedings of DATeCH, May 2019, Brussels, Belgium.

Schmidt, H. and F. Laws. 2008. Estimation of Conditional Probabilities with Decision Trees and an Application to Fine-grained POS Tagging.

Scott, D. and H. Uszkoreit (Eds.). 2008. Proceedings of the 22nd International Conference on Computational Linguistics (Coling 2008), 18–22 August 2008, Manchester, UK. Vol. 1: 777-784. Manchester: COLING.

Tognini-Bonelli, E. 2001. Corpus Linguistics at Work. Studies in Corpus Linguistics. Amsterdam/ Philadelphia: John Benjamins.

p22-01.png

p23-01.png
